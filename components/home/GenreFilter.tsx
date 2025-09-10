import React from 'react';

interface GenreFilterProps {
  genres: string[];
  selectedGenre: string;
  onSelectGenre: (genre: string) => void;
}

const GenreFilter: React.FC<GenreFilterProps> = ({ genres, selectedGenre, onSelectGenre }) => {
  const allGenres = ['All', ...genres];

  return (
    <div className="mb-8 flex flex-wrap justify-center gap-2">
      {allGenres.map((genre) => (
        <button
          key={genre}
          onClick={() => onSelectGenre(genre)}
          className={`px-4 py-2 text-sm font-semibold rounded-full border transition-colors duration-300
            ${selectedGenre === genre
              ? 'bg-brand-primary text-brand-dark border-brand-primary'
              : 'bg-transparent text-gray-300 border-gray-600 hover:bg-brand-gray hover:border-gray-500'
            }`}
        >
          {genre}
        </button>
      ))}
    </div>
  );
};

export default GenreFilter;
