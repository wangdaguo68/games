import React, { useState } from 'react';
import { MainMenu } from './components/MainMenu';
import { LearningMode } from './components/LearningMode';
import { QuizMode } from './components/QuizMode';
import { Loading } from './components/Loading';
import { GameView, AppStatus, WordItem, Category } from './types';
import { generateWordsForCategory } from './services/geminiService';
import { INITIAL_WORDS } from './constants';
import { Cat } from 'lucide-react';

export default function App() {
  const [view, setView] = useState<GameView>(GameView.MENU);
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [words, setWords] = useState<WordItem[]>([]);
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(null);

  // Load words (either generate new ones or use fallback if cached/static)
  const loadWords = async (category: Category) => {
    // If we already have words for this category and they aren't the initial dummy ones (unless we want to start with them),
    // we could reuse them. For this demo, let's try to fetch new ones to show off Gemini.
    // If fetching fails, we use INITIAL_WORDS (but filter/adapt if needed).
    
    setStatus(AppStatus.LOADING);
    try {
      const generatedWords = await generateWordsForCategory(category.name);
      setWords(generatedWords);
      setStatus(AppStatus.SUCCESS);
      return true;
    } catch (error) {
      console.error("Failed to generate words, using fallback", error);
      // In a real app, we'd filter INITIAL_WORDS by category.
      // Here we just use the static list for demo stability if API fails.
      setWords(INITIAL_WORDS); 
      setStatus(AppStatus.SUCCESS); // Technically a success for the user workflow
      return true;
    }
  };

  const handleStartLearn = async (category: Category) => {
    if (selectedCategory?.id !== category.id || words.length === 0) {
        const success = await loadWords(category);
        if (!success) return;
    }
    setView(GameView.LEARN);
  };

  const handleStartQuiz = async (category: Category) => {
    if (selectedCategory?.id !== category.id || words.length === 0) {
        const success = await loadWords(category);
        if (!success) return;
    }
    setView(GameView.QUIZ);
  };

  const handleBackToMenu = () => {
    setView(GameView.MENU);
    setStatus(AppStatus.IDLE);
  };

  return (
    <div className="min-h-screen bg-sky-50 text-gray-800 p-4 md:p-8 flex flex-col">
      {/* Header Decoration */}
      <div className="fixed top-0 left-0 w-full h-2 bg-gradient-to-r from-pink-300 via-purple-300 to-sky-300 z-50"></div>
      
      <header className="flex justify-between items-center max-w-4xl mx-auto w-full mb-4">
        <div className="flex items-center gap-2 text-sky-600">
           <div className="bg-white p-2 rounded-full shadow-sm">
             <Cat className="w-6 h-6" />
           </div>
           <span className="font-cute text-lg hidden sm:block">喵喵识字</span>
        </div>
      </header>

      <main className="flex-1 w-full max-w-4xl mx-auto flex flex-col justify-center">
        {status === AppStatus.LOADING && view !== GameView.LEARN && view !== GameView.QUIZ ? (
             <Loading message={`正在寻找${selectedCategory?.name || '卡片'}...`} />
        ) : (
          <>
            {view === GameView.MENU && (
              <MainMenu 
                onStartLearn={handleStartLearn}
                onStartQuiz={handleStartQuiz}
                selectedCategory={selectedCategory}
                setSelectedCategory={setSelectedCategory}
              />
            )}

            {view === GameView.LEARN && (
              <LearningMode words={words} onBack={handleBackToMenu} />
            )}

            {view === GameView.QUIZ && (
              <QuizMode words={words} onBack={handleBackToMenu} />
            )}
          </>
        )}
      </main>

      <footer className="text-center text-sky-300 text-sm py-4 font-cute">
        Made with ❤️ for little learners
      </footer>
    </div>
  );
}