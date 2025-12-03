import React, { useState, useEffect } from 'react';
import { WordItem } from '../types';
import { generateIllustration } from '../services/geminiService';
import { Button } from './Button';
import { Loading } from './Loading';
import { Home, Star, Frown, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

interface QuizModeProps {
  words: WordItem[];
  onBack: () => void;
}

export const QuizMode: React.FC<QuizModeProps> = ({ words, onBack }) => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [options, setOptions] = useState<WordItem[]>([]);
  const [currentImage, setCurrentImage] = useState<string | undefined>(undefined);
  const [loading, setLoading] = useState(false);
  const [selectedOption, setSelectedOption] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [score, setScore] = useState(0);

  const currentTarget = words[currentQuestionIndex];

  // Helper to shuffle array
  const shuffle = <T,>(array: T[]): T[] => {
    return [...array].sort(() => Math.random() - 0.5);
  };

  useEffect(() => {
    prepareQuestion();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentQuestionIndex]);

  const prepareQuestion = async () => {
    setLoading(true);
    setSelectedOption(null);
    setIsCorrect(null);
    setCurrentImage(undefined);

    // 1. Prepare options (Target + 2 random distractors)
    const distractors = words
      .filter(w => w.character !== currentTarget.character)
      .sort(() => 0.5 - Math.random())
      .slice(0, 3); // 4 options total
    
    setOptions(shuffle([currentTarget, ...distractors]));

    // 2. Load image
    if (currentTarget.imageUrl) {
      setCurrentImage(currentTarget.imageUrl);
    } else {
      const img = await generateIllustration(currentTarget.character, currentTarget.english);
      if (img) {
        currentTarget.imageUrl = img;
        setCurrentImage(img);
      }
    }
    setLoading(false);
  };

  const handleAnswer = (character: string) => {
    if (selectedOption) return; // Prevent double clicking

    setSelectedOption(character);
    const correct = character === currentTarget.character;
    setIsCorrect(correct);

    if (correct) {
      setScore(s => s + 1);
      // Confetti effect
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#38bdf8', '#fb7185', '#4ade80', '#fbbf24']
      });
      
      // Play sound
      const utterance = new SpeechSynthesisUtterance("答对啦！" + currentTarget.character);
      utterance.lang = 'zh-CN';
      window.speechSynthesis.speak(utterance);
    } else {
       const utterance = new SpeechSynthesisUtterance("再试一次");
       utterance.lang = 'zh-CN';
       window.speechSynthesis.speak(utterance);
    }
  };

  const nextQuestion = () => {
    if (currentQuestionIndex < words.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      // End of quiz
      setCurrentQuestionIndex(words.length); 
    }
  };

  if (currentQuestionIndex >= words.length) {
    return (
      <div className="flex flex-col items-center justify-center text-center animate-pop">
        <div className="text-8xl mb-6">🏆</div>
        <h2 className="text-4xl font-cute text-sky-600 mb-4">太棒了！</h2>
        <p className="text-2xl text-gray-600 mb-8">
          你得到了 {score} / {words.length} 颗星星
        </p>
        <div className="flex gap-4">
           <Button onClick={onBack} variant="secondary">返回菜单</Button>
           <Button onClick={() => window.location.reload()} variant="primary">再玩一次</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center w-full max-w-xl mx-auto">
      <div className="w-full flex justify-between items-center mb-4">
        <Button variant="secondary" size="sm" onClick={onBack}>
          <Home className="w-5 h-5" />
        </Button>
        <div className="flex items-center gap-2 bg-yellow-100 px-4 py-2 rounded-full text-yellow-600 font-bold">
          <Star className="w-5 h-5 fill-current" />
          {score}
        </div>
      </div>

      <div className="w-full bg-white rounded-3xl p-6 shadow-xl border-4 border-sky-100 mb-6 relative min-h-[300px] flex items-center justify-center">
        {loading ? (
          <Loading message="准备题目中..." />
        ) : (
          <img 
            src={currentImage} 
            alt="Question" 
            className="rounded-2xl max-h-[280px] object-contain mx-auto"
          />
        )}
        {!loading && (
          <div className="absolute top-4 left-4 bg-sky-100 text-sky-600 px-3 py-1 rounded-full text-sm font-bold">
            这是什么?
          </div>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4 w-full">
        {options.map((option) => {
           let variant: 'secondary' | 'success' | 'danger' = 'secondary';
           if (selectedOption === option.character) {
             variant = isCorrect ? 'success' : 'danger';
           } else if (selectedOption && option.character === currentTarget.character) {
             variant = 'success'; // Show correct answer if wrong one picked
           }

           return (
            <Button
              key={option.character}
              variant={variant}
              size="lg"
              disabled={!!selectedOption || loading}
              onClick={() => handleAnswer(option.character)}
              className="text-4xl py-6 font-serif"
            >
              {option.character}
            </Button>
           );
        })}
      </div>

      {selectedOption && (
        <div className="mt-8 animate-float">
          <Button onClick={nextQuestion} variant="primary" className="w-full">
            {currentQuestionIndex < words.length - 1 ? "下一题" : "看结果"} 
            <RefreshCw className="w-5 h-5 ml-2" />
          </Button>
        </div>
      )}
    </div>
  );
};