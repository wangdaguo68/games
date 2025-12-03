import React, { useState, useEffect } from 'react';
import { WordItem, AppStatus } from '../types';
import { generateIllustration } from '../services/geminiService';
import { Button } from './Button';
import { Loading } from './Loading';
import { ArrowLeft, ArrowRight, Volume2, Home } from 'lucide-react';

interface LearningModeProps {
  words: WordItem[];
  onBack: () => void;
}

export const LearningMode: React.FC<LearningModeProps> = ({ words, onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [currentImage, setCurrentImage] = useState<string | undefined>(undefined);
  const [imageLoading, setImageLoading] = useState(false);
  const [isFlipped, setIsFlipped] = useState(false);

  const currentWord = words[currentIndex];

  useEffect(() => {
    const loadImage = async () => {
      if (currentWord.imageUrl) {
        setCurrentImage(currentWord.imageUrl);
        return;
      }
      
      setImageLoading(true);
      const img = await generateIllustration(currentWord.character, currentWord.english);
      if (img) {
        // Cache it in the original object to avoid re-fetching
        currentWord.imageUrl = img;
        setCurrentImage(img);
      } else {
        setCurrentImage('https://picsum.photos/400/400?blur=2'); // Fallback
      }
      setImageLoading(false);
    };

    loadImage();
    setIsFlipped(false);
  }, [currentIndex, currentWord]);

  const handleNext = () => {
    if (currentIndex < words.length - 1) {
      setCurrentIndex(prev => prev + 1);
    }
  };

  const handlePrev = () => {
    if (currentIndex > 0) {
      setCurrentIndex(prev => prev - 1);
    }
  };

  const playSound = () => {
    // Simple browser TTS
    const utterance = new SpeechSynthesisUtterance(currentWord.character);
    utterance.lang = 'zh-CN';
    utterance.rate = 0.8;
    window.speechSynthesis.speak(utterance);
    
    // Speak sentence after a small delay
    setTimeout(() => {
        const sentenceUtterance = new SpeechSynthesisUtterance(currentWord.sentence);
        sentenceUtterance.lang = 'zh-CN';
        window.speechSynthesis.speak(sentenceUtterance);
    }, 1000);
  };

  return (
    <div className="flex flex-col items-center w-full max-w-2xl mx-auto">
      <div className="w-full flex justify-between items-center mb-6">
        <Button variant="secondary" size="sm" onClick={onBack}>
          <Home className="w-5 h-5" />
        </Button>
        <div className="text-sky-400 font-cute text-xl">
          {currentIndex + 1} / {words.length}
        </div>
      </div>

      <div 
        className="relative w-full aspect-[3/4] sm:aspect-square max-w-md perspective-1000 cursor-pointer group"
        onClick={() => setIsFlipped(!isFlipped)}
      >
        <div className={`relative w-full h-full transition-all duration-500 preserve-3d transform ${isFlipped ? 'rotate-y-180' : ''}`}>
          
          {/* Front of Card */}
          <div className="absolute w-full h-full backface-hidden bg-white rounded-3xl shadow-xl border-4 border-sky-100 flex flex-col items-center justify-between p-6 overflow-hidden">
             <div className="w-full flex-1 flex items-center justify-center relative rounded-2xl overflow-hidden bg-gray-50 mb-4">
                {imageLoading ? (
                  <Loading message="画画中..." />
                ) : (
                  <img 
                    src={currentImage} 
                    alt={currentWord.english} 
                    className="w-full h-full object-cover"
                  />
                )}
                {/* Overlay hint */}
                <div className="absolute bottom-2 right-2 bg-white/80 px-3 py-1 rounded-full text-xs text-gray-500 font-bold pointer-events-none">
                  点击翻转
                </div>
             </div>
             
             <div className="text-center w-full">
               <h2 className="text-8xl font-serif text-gray-800 mb-2">{currentWord.character}</h2>
               <p className="text-2xl text-gray-500 font-cute">{currentWord.pinyin}</p>
             </div>
          </div>

          {/* Back of Card */}
          <div className="absolute w-full h-full backface-hidden bg-sky-50 rounded-3xl shadow-xl border-4 border-sky-200 rotate-y-180 flex flex-col items-center justify-center p-8 text-center">
             <h3 className="text-4xl font-cute text-sky-600 mb-6">{currentWord.english}</h3>
             <div className="bg-white p-6 rounded-2xl shadow-inner w-full mb-8">
               <p className="text-2xl text-gray-700 leading-relaxed font-sans">{currentWord.sentence}</p>
             </div>
             <Button 
               variant="primary" 
               size="lg" 
               onClick={(e) => { e.stopPropagation(); playSound(); }}
               className="mt-auto"
             >
               <Volume2 className="w-6 h-6 mr-2" />
               听一听
             </Button>
          </div>

        </div>
      </div>

      <div className="flex gap-6 mt-8 w-full justify-center max-w-md">
        <Button 
            variant="secondary" 
            onClick={handlePrev} 
            disabled={currentIndex === 0}
            className="flex-1"
        >
          <ArrowLeft className="w-6 h-6" />
        </Button>
        <Button 
            variant="primary" 
            onClick={handleNext} 
            disabled={currentIndex === words.length - 1}
            className="flex-1"
        >
          <ArrowRight className="w-6 h-6" />
        </Button>
      </div>
    </div>
  );
};