
import React, { useState, useEffect, useCallback } from 'react';
import { QUOTES } from '../constants';

const Quote: React.FC = () => {
  const [quote, setQuote] = useState(QUOTES[0]);

  const getNewQuote = useCallback(() => {
    const randomIndex = Math.floor(Math.random() * QUOTES.length);
    setQuote(QUOTES[randomIndex]);
  }, []);

  useEffect(() => {
    getNewQuote();
  }, [getNewQuote]);

  return (
    <div className="relative p-5 bg-white rounded-lg shadow-sm border border-gray-200 w-full">
      <blockquote className="text-center">
        <p className="text-lg italic text-gray-700">"{quote.text}"</p>
        {quote.author && <footer className="mt-2 text-sm text-gray-500">- {quote.author}</footer>}
      </blockquote>
      <button 
        onClick={getNewQuote}
        className="absolute top-2 right-2 p-1 text-gray-400 hover:text-orange-500 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-orange-500 transition-colors"
        aria-label="Nouvelle citation"
      >
         <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 12a9 9 0 0 1-9 9H3.5A2.5 2.5 0 0 1 1 14.5V5.5A2.5 2.5 0 0 1 3.5 3H12a9 9 0 0 1 9 9Z"/><path d="M21 12H9.5"/><path d="m13 8 4 4-4 4"/></svg>
      </button>
    </div>
  );
};

export default Quote;
