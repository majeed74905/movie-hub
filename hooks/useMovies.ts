
import { useState, useEffect } from 'react';
import { Movie } from '../types';

const mockMovies: Movie[] = [
  {
    id: '1',
    title: 'Galaxy Runners',
    posterUrl: 'https://picsum.photos/seed/galaxy/400/600',
    rating: 'PG-13',
    duration: '2h 15m',
    genres: ['Sci-Fi', 'Action', 'Adventure'],
    description: 'In a distant galaxy, a renegade pilot and her quirky robot sidekick must outrun a tyrannical empire to deliver a secret message that could save the universe.',
    showtimes: [
      { time: '12:30 PM', theater: 'IMAX 3D' },
      { time: '03:45 PM', theater: 'Dolby Cinema' },
      { time: '07:00 PM', theater: 'IMAX 3D' },
      { time: '10:15 PM', theater: 'Standard' },
    ],
  },
  {
    id: '2',
    title: 'The Last Alchemist',
    posterUrl: 'https://picsum.photos/seed/alchemist/400/600',
    rating: 'R',
    duration: '2h 45m',
    genres: ['Fantasy', 'Drama', 'Mystery'],
    description: 'A brilliant but disgraced alchemist living in seclusion is sought out by a young queen to stop a magical plague that turns living things to gold.',
    showtimes: [
      { time: '01:00 PM', theater: 'Standard' },
      { time: '04:30 PM', theater: 'Dolby Cinema' },
      { time: '08:00 PM', theater: 'Standard' },
    ],
  },
  {
    id: '3',
    title: 'Echoes of Tomorrow',
    posterUrl: 'https://picsum.photos/seed/echoes/400/600',
    rating: 'PG-13',
    duration: '2h 5m',
    genres: ['Thriller', 'Sci-Fi'],
    description: 'A scientist invents a device that allows her to hear echoes from 24 hours in the future. She uses it to prevent disasters until she hears a murder—her own.',
    showtimes: [
      { time: '11:00 AM', theater: 'Standard' },
      { time: '02:15 PM', theater: 'Standard' },
      { time: '05:30 PM', theater: 'IMAX' },
      { time: '09:00 PM', theater: 'Dolby Cinema' },
    ],
  },
  {
    id: '4',
    title: 'Cherry Blossom Lane',
    posterUrl: 'https://picsum.photos/seed/cherry/400/600',
    rating: 'PG',
    duration: '1h 55m',
    genres: ['Romance', 'Comedy'],
    description: 'Two rival bakery owners in a picturesque small town must work together to win the annual spring festival competition, finding love along the way.',
    showtimes: [
      { time: '12:00 PM', theater: 'Standard' },
      { time: '02:30 PM', theater: 'Standard' },
      { time: '05:00 PM', theater: 'Standard' },
      { time: '07:30 PM', theater: 'Standard' },
    ],
  },
];

export const useMovies = () => {
  const [movies, setMovies] = useState<Movie[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    // Simulate API call
    setTimeout(() => {
      setMovies(mockMovies);
      setLoading(false);
    }, 500);
  }, []);

  const getMovieById = (id: string) => {
    return mockMovies.find((movie) => movie.id === id);
  };

  return { movies, loading, getMovieById };
};
