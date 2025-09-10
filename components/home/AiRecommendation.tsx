import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Movie, AiRecommendation as AiRecommendationType } from '../../types';
import { getAiMovieSuggestion } from '../../services/geminiService';
import LoadingSpinner from '../LoadingSpinner';

interface AiRecommendationProps {
  movies: Movie[];
}

const AiRecommendation: React.FC<AiRecommendationProps> = ({ movies }) => {
  const [recommendation, setRecommendation] = useState<AiRecommendationType | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetRecommendation = async () => {
    setIsLoading(true);
    setError('');
    setRecommendation(null);
    try {
      const result = await getAiMovieSuggestion(movies);
      setRecommendation(result);
    } catch (err) {
      setError('Failed to get recommendation. Please try again.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  const recommendedMovie = movies.find(m => m.title === recommendation?.title);

  return (
    <div className="my-12 p-6 bg-gradient-to-br from-brand-gray to-gray-800/80 rounded-lg text-center">
      <h3 className="text-2xl font-bold text-brand-primary mb-2">Can't Decide?</h3>
      <p className="text-gray-300 mb-6 max-w-xl mx-auto">
        Let our movie-loving AI pick a film for you based on what's hot right now!
      </p>
      
      {!recommendation && !isLoading && (
         <button
          onClick={handleGetRecommendation}
          disabled={isLoading}
          className="bg-brand-primary text-brand-dark font-semibold py-2 px-6 rounded-md hover:bg-brand-secondary transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
        >
          ✨ Get an AI Pick
        </button>
      )}

      {isLoading && <div className="mt-4"><LoadingSpinner text="Consulting the AI..."/></div>}
      
      {error && <p className="mt-4 text-red-400">{error}</p>}

      {recommendation && recommendedMovie && (
        <div className="mt-4 p-4 bg-brand-dark/50 rounded-md border-l-4 border-brand-primary animate-fade-in text-left max-w-2xl mx-auto">
          <p className="text-sm text-brand-primary font-bold">AI Recommends:</p>
          <h4 className="text-xl font-bold text-white">{recommendation.title}</h4>
          <p className="text-lg italic text-gray-200 mt-2">"{recommendation.reason}"</p>
          <Link
            to={`/movie/${recommendedMovie.id}`}
            className="inline-block mt-4 bg-brand-secondary text-white font-semibold text-sm py-2 px-4 rounded-md hover:bg-brand-primary hover:text-brand-dark transition-colors duration-300"
          >
            View Details
          </Link>
        </div>
      )}
    </div>
  );
};

export default AiRecommendation;
