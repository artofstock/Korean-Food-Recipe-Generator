
import React from 'react';

const Welcome: React.FC = () => {
  return (
    <div className="text-center p-8 bg-white dark:bg-gray-800 rounded-2xl shadow-lg">
        <svg xmlns="http://www.w3.org/2000/svg" className="mx-auto h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <h3 className="mt-2 text-lg font-medium text-gray-900 dark:text-white">레시피를 생성할 준비가 되었습니다!</h3>
        <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">냉장고에 있는 재료를 입력하고 버튼을 눌러주세요.</p>
    </div>
  );
};

export default Welcome;
