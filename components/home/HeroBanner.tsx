import React from 'react';
import { Link } from 'react-router-dom';
import { Movie } from '../../types';

interface HeroBannerProps {
  movie: Movie;
}

const HeroBanner: React.FC<HeroBannerProps> = ({ movie }) => {
  if (!movie) return null;

  return (
    <div className="relative rounded-lg overflow-hidden mb-12 shadow-2xl h-96">
      <img
        src={movie.posterUrl.replace('/400/600', '/1200/800')}
        alt={movie.title}
        className="w-full h-full object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/70 to-transparent"></div>
      <div className="absolute bottom-0 left-0 p-8 md:p-12">
        <span className="text-brand-primary font-semibold tracking-widest text-sm uppercase">Featured Movie</span>
        <h1 className="text-4xl md:text-5xl font-extrabold text-white mt-2 mb-4">{movie.title}</h1>
        <p className="text-gray-300 max-w-2xl mb-6 hidden md:block">
          {movie.description}
        </p>
        <Link
          to={`/movie/${movie.id}`}
          className="bg-brand-primary text-brand-dark font-bold py-3 px-8 rounded-md hover:bg-brand-secondary transition-all duration-300"
        >
          Book Now
        </Link>
      </div>
    </div>
  );
};

export default HeroBanner;
