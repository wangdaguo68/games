import React from 'react';

export const Loading: React.FC<{ message?: string }> = ({ message = "正在魔法生成中..." }) => {
  return (
    <div className="flex flex-col items-center justify-center py-12">
      <div className="animate-bounce text-6xl mb-4">🐱</div>
      <p className="font-cute text-xl text-sky-600 animate-pulse">{message}</p>
    </div>
  );
};