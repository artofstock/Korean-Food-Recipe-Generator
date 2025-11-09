
import React, { useState, useCallback } from 'react';
import { generateRecipe } from './services/geminiService';
import type { Recipe } from './types';
import Header from './components/Header';
import RecipeCard from './components/RecipeCard';
import LoadingSpinner from './components/LoadingSpinner';
import Footer from './components/Footer';
import Welcome from './components/Welcome';
import ErrorDisplay from './components/ErrorDisplay';

const App: React.FC = () => {
  const [ingredients, setIngredients] = useState<string>('');
  const [recipe, setRecipe] = useState<Recipe | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleGenerateRecipe = useCallback(async () => {
    if (!ingredients.trim()) {
      setError('재료를 입력해주세요.');
      return;
    }
    setIsLoading(true);
    setError(null);
    setRecipe(null);
    try {
      const newRecipe = await generateRecipe(ingredients);
      setRecipe(newRecipe);
    } catch (err) {
      console.error(err);
      setError('레시피를 생성하는 데 실패했습니다. 잠시 후 다시 시도해주세요.');
    } finally {
      setIsLoading(false);
    }
  }, [ingredients]);

  return (
    <div className="flex flex-col min-h-screen bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-gray-200 font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 sm:p-6 lg:p-8 flex flex-col items-center">
        <div className="w-full max-w-2xl bg-white dark:bg-gray-800 rounded-2xl shadow-lg p-6 md:p-8 space-y-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">무엇을 만들어 볼까요?</h2>
            <p className="mt-2 text-gray-600 dark:text-gray-400">가지고 있는 재료를 입력하면 AI가 추천하는 최고의 한식 레시피를 알려드립니다.</p>
          </div>
          
          <div className="flex flex-col space-y-4">
            <textarea
              value={ingredients}
              onChange={(e) => setIngredients(e.target.value)}
              placeholder="예: 돼지고기, 김치, 양파, 두부"
              className="w-full h-28 p-4 border border-gray-300 dark:border-gray-600 rounded-lg shadow-sm focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition duration-150 bg-gray-50 dark:bg-gray-700 text-gray-900 dark:text-white placeholder-gray-400 dark:placeholder-gray-500"
              disabled={isLoading}
            />
            <button
              onClick={handleGenerateRecipe}
              disabled={isLoading || !ingredients.trim()}
              className="w-full flex justify-center items-center gap-2 bg-emerald-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-emerald-700 disabled:bg-gray-400 dark:disabled:bg-gray-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-emerald-500 dark:focus:ring-offset-gray-800"
            >
              {isLoading ? '생성 중...' : '나만의 레시피 찾기'}
              {!isLoading && (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path fillRule="evenodd" d="M8 4a4 4 0 100 8 4 4 0 000-8zM2 8a6 6 0 1110.89 3.476l4.817 4.817a1 1 0 01-1.414 1.414l-4.816-4.816A6 6 0 012 8z" clipRule="evenodd" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className="w-full max-w-2xl mt-8">
          {isLoading && <LoadingSpinner />}
          {error && <ErrorDisplay message={error} />}
          {!isLoading && !error && recipe && <RecipeCard recipe={recipe} />}
          {!isLoading && !error && !recipe && <Welcome />}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
