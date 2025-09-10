
import React from 'react';
import { Link } from 'react-router-dom';
import { Movie } from '../types';

interface MovieCardProps {
  movie: Movie;
}

const MovieCard: React.FC<MovieCardProps> = ({ movie }) => {
  return (
    <Link to={`/movie/${movie.id}`} className="group block overflow-hidden rounded-lg shadow-lg hover:shadow-brand-primary/40 transition-shadow duration-300">
      <div className="relative">
        <img
          src={movie.posterUrl}
          alt={movie.title}
          className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
        <div className="absolute bottom-0 left-0 p-4">
          <h3 className="text-white text-lg font-bold group-hover:text-brand-primary transition-colors duration-300">{movie.title}</h3>
          <p className="text-gray-300 text-sm">{movie.genres.join(', ')}</p>
        </div>
      </div>
    </Link>
  );
};

export default MovieCard;
