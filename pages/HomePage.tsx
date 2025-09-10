import React, { useMemo, useState } from 'react';
import { useMovies } from '../hooks/useMovies';
import MovieCard from '../components/MovieCard';
import LoadingSpinner from '../components/LoadingSpinner';
import { useSearch } from '../context/SearchContext';
import HeroBanner from '../components/home/HeroBanner';
import GenreFilter from '../components/home/GenreFilter';
import AiRecommendation from '../components/home/AiRecommendation';

const HomePage: React.FC = () => {
  const { movies, loading } = useMovies();
  const { searchTerm } = useSearch();
  const [selectedGenre, setSelectedGenre] = useState('All');

  const genres = useMemo(() => {
    const allGenres = new Set<string>();
    movies.forEach(movie => movie.genres.forEach(genre => allGenres.add(genre)));
    return Array.from(allGenres).sort();
  }, [movies]);

  const filteredMovies = useMemo(() => {
    return movies.filter(movie => {
      const matchesSearch = searchTerm 
        ? movie.title.toLowerCase().includes(searchTerm.toLowerCase())
        : true;
      const matchesGenre = selectedGenre === 'All'
        ? true
        : movie.genres.includes(selectedGenre);
      return matchesSearch && matchesGenre;
    });
  }, [movies, searchTerm, selectedGenre]);
  
  const handleSelectGenre = (genre: string) => {
    setSelectedGenre(genre);
  }

  if (loading) {
     return (
        <div className="flex justify-center items-center h-96">
          <LoadingSpinner />
        </div>
      );
  }

  return (
    <div className="animate-fade-in">
      <HeroBanner movie={movies[0]} />
      
      <AiRecommendation movies={movies} />

      <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 mt-12 text-brand-primary">Now Showing</h2>
      
      <GenreFilter 
        genres={genres}
        selectedGenre={selectedGenre}
        onSelectGenre={handleSelectGenre}
      />
      
      {filteredMovies.length > 0 ? (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 md:gap-8">
          {filteredMovies.map((movie) => (
            <MovieCard key={movie.id} movie={movie} />
          ))}
        </div>
      ) : (
        <div className="text-center mt-16 text-gray-400">
          <h2 className="text-2xl font-bold">No movies found</h2>
          <p className="mt-2">Try adjusting your search or genre filter.</p>
        </div>
      )}
    </div>
  );
};

export default HomePage;