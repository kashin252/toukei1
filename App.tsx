// App.tsx

import React, { useState } from 'react';
import HomeScreen from './src/screens/HomeScreen';
import FlashcardScreen from './src/screens/FlashcardScreen';
import RandomFlashcardScreen from './src/screens/RandomFlashcardScreen';
import { Category } from './src/types';

type Screen = 'home' | 'flashcard' | 'random';

function App(): React.JSX.Element {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [selectedCategory, setSelectedCategory] = useState<Category | null>(
    null
  );

  const handleSelectCategory = (category: Category) => {
    setSelectedCategory(category);
    setCurrentScreen('flashcard');
  };

  const handleRandomMode = () => {
    setCurrentScreen('random');
  };

  const handleBack = () => {
    setCurrentScreen('home');
    setSelectedCategory(null);
  };

  if (currentScreen === 'flashcard' && selectedCategory) {
    return (
      <FlashcardScreen category={selectedCategory} onBack={handleBack} />
    );
  }

  if (currentScreen === 'random') {
    return <RandomFlashcardScreen onBack={handleBack} />;
  }

  return (
    <HomeScreen
      onSelectCategory={handleSelectCategory}
      onRandomMode={handleRandomMode}
    />
  );
}

export default App;