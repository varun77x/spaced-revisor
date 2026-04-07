import { useState, useEffect } from 'react';
import { STORAGE_KEY } from '../utils/dateUtils';

export function useCards() {
  const [cards, setCards] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cards));
  }, [cards]);

  function addCard(card) {
    setCards(prev => [...prev, { ...card, id: Date.now().toString() }]);
  }

  return { cards, addCard };
}
