import React from 'react';
import { CATEGORIES } from '../constants';
import { Category } from '../types';
import { Button } from './Button';
import { Sparkles, BookOpen, BrainCircuit } from 'lucide-react';

interface MainMenuProps {
  onStartLearn: (category: Category) => void;
  onStartQuiz: (category: Category) => void;
  selectedCategory: Category | null;
  setSelectedCategory: (c: Category) => void;
}

export const MainMenu: React.FC<MainMenuProps> = ({ 
  onStartLearn, 
  onStartQuiz, 
  selectedCategory,
  setSelectedCategory 
}) => {
  return (
    <div className="space-y-8 text-center animate-float">
      <div className="mb-8">
        <h1 className="font-cute text-5xl md:text-7xl text-sky-500 drop-shadow-sm mb-2">
          喵喵识字
        </h1>
        <p className="text-gray-500 text-lg">选择一个主题开始冒险吧！</p>
      </div>

      <div className="grid grid-cols-2 gap-4 max-w-md mx-auto">
        {CATEGORIES.map((cat) => (
          <button
            key={cat.id}
            onClick={() => setSelectedCategory(cat)}
            className={`p-4 rounded-3xl border-4 transition-all duration-200 transform hover:scale-105 ${
              selectedCategory?.id === cat.id 
                ? `${cat.color} border-current ring-4 ring-offset-2 ring-sky-200` 
                : 'bg-white border-gray-100 text-gray-400 grayscale hover:grayscale-0 hover:bg-gray-50'
            }`}
          >
            <div className="text-4xl mb-2">{cat.icon}</div>
            <div className="font-cute text-xl">{cat.name}</div>
          </button>
        ))}
      </div>

      {selectedCategory && (
        <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8 animate-pop">
          <Button 
            variant="primary" 
            size="lg" 
            onClick={() => onStartLearn(selectedCategory)}
          >
            <BookOpen className="w-6 h-6" />
            学习卡片
          </Button>
          <Button 
            variant="success" 
            size="lg" 
            onClick={() => onStartQuiz(selectedCategory)}
          >
            <BrainCircuit className="w-6 h-6" />
            猜猜看
          </Button>
        </div>
      )}
      
      {!selectedCategory && (
        <div className="h-20 flex items-center justify-center text-gray-400 text-sm">
          <Sparkles className="w-4 h-4 mr-2" />
          先选一个可爱的分类哦
        </div>
      )}
    </div>
  );
};