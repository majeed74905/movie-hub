
import React, { useState } from 'react';
import { Movie } from '../types';
import { getMovieVibeCheck } from '../services/geminiService';
import LoadingSpinner from './LoadingSpinner';

interface MovieVibeCheckProps {
  movie: Movie;
}

const MovieVibeCheck: React.FC<MovieVibeCheckProps> = ({ movie }) => {
  const [vibe, setVibe] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGetVibe = async () => {
    setIsLoading(true);
    setError('');
    setVibe('');
    try {
      const result = await getMovieVibeCheck(movie);
      setVibe(result);
    } catch (err) {
      setError('Failed to get vibe check. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="mt-8 p-6 bg-brand-gray rounded-lg">
      <h3 className="text-2xl font-bold text-brand-primary mb-4">AI Vibe Check ✨</h3>
      <p className="text-gray-300 mb-4">
        Not sure if this movie is for you? Let our AI give you a quick summary of the vibe.
      </p>
      <button
        onClick={handleGetVibe}
        disabled={isLoading}
        className="bg-brand-primary text-brand-dark font-semibold py-2 px-6 rounded-md hover:bg-brand-secondary transition-all duration-300 disabled:bg-gray-500 disabled:cursor-not-allowed"
      >
        {isLoading ? 'Checking the Vibe...' : 'Get Vibe Check'}
      </button>

      {isLoading && <div className="mt-4"><LoadingSpinner text="Analyzing..."/></div>}
      
      {error && <p className="mt-4 text-red-400">{error}</p>}

      {vibe && (
        <div className="mt-4 p-4 bg-brand-dark/50 rounded-md border-l-4 border-brand-primary">
          <p className="text-lg italic text-gray-200">"{vibe}"</p>
        </div>
      )}
    </div>
  );
};

export default MovieVibeCheck;
