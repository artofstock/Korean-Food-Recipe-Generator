
import React from 'react';

const LoadingSpinner: React.FC = () => {
  return (
    <div className="flex flex-col items-center justify-center p-8 space-y-4">
      <div className="w-16 h-16 border-4 border-t-4 border-gray-200 border-t-emerald-600 rounded-full animate-spin"></div>
      <p className="text-lg font-semibold text-gray-700 dark:text-gray-300">최고의 레시피를 찾고 있습니다...</p>
      <p className="text-sm text-gray-500 dark:text-gray-400">잠시만 기다려주세요!</p>
    </div>
  );
};

export default LoadingSpinner;
