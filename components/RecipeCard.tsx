
import React from 'react';
import type { Recipe } from '../types';

interface RecipeCardProps {
  recipe: Recipe;
}

const RecipeCard: React.FC<RecipeCardProps> = ({ recipe }) => {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-lg overflow-hidden animate-fade-in w-full">
      <div className="p-6 md:p-8">
        <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">{recipe.recipeName}</h2>
        <p className="text-gray-600 dark:text-gray-400 mb-6">{recipe.description}</p>

        <div className="space-y-6">
          <div>
            <h3 className="text-xl font-semibold border-b-2 border-emerald-500 pb-2 mb-4 text-gray-800 dark:text-gray-200">재료</h3>
            <ul className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <li key={index} className="flex justify-between items-center text-gray-700 dark:text-gray-300">
                  <span>{ingredient.name}</span>
                  <span className="font-medium text-gray-500 dark:text-gray-400">{ingredient.amount}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xl font-semibold border-b-2 border-emerald-500 pb-2 mb-4 text-gray-800 dark:text-gray-200">만드는 방법</h3>
            <ol className="list-decimal list-inside space-y-3 text-gray-700 dark:text-gray-300">
              {recipe.instructions.map((step, index) => (
                <li key={index} className="pl-2">{step}</li>
              ))}
            </ol>
          </div>
        </div>
      </div>
       <div className="bg-emerald-50 dark:bg-emerald-900/50 p-4 text-center text-sm text-emerald-800 dark:text-emerald-200">
        <p>맛있게 드세요!</p>
      </div>
    </div>
  );
};

export default RecipeCard;
