import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useMovies } from '../hooks/useMovies';
import { useBooking } from '../context/BookingContext';
import { Showtime } from '../types';
import MovieVibeCheck from '../components/MovieVibeCheck';
import DateSelector from '../components/booking/DateSelector';

const MovieDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const { getMovieById } = useMovies();
  const { selectMovie } = useBooking();
  const [selectedDate, setSelectedDate] = useState(new Date());
  
  if (!id) {
    return <div className="text-center text-red-500">Movie ID is missing.</div>;
  }
  
  const movie = getMovieById(id);

  if (!movie) {
    return <div className="text-center mt-10">Movie not found.</div>;
  }

  const handleShowtimeSelect = (showtime: Showtime) => {
    selectMovie(movie, showtime, selectedDate);
  };

  return (
    <div className="animate-fade-in">
      <div className="flex flex-col md:flex-row gap-8">
        <div className="md:w-1/3">
          <img src={movie.posterUrl} alt={movie.title} className="rounded-lg shadow-xl w-full" />
        </div>
        <div className="md:w-2/3">
          <h1 className="text-4xl md:text-5xl font-bold text-white">{movie.title}</h1>
          <div className="flex items-center space-x-4 my-4 text-gray-300">
            <span className="border border-gray-500 px-2 py-1 rounded text-sm">{movie.rating}</span>
            <span>{movie.duration}</span>
            <span>&bull;</span>
            <span>{movie.genres.join(', ')}</span>
          </div>
          <p className="text-gray-300 leading-relaxed">{movie.description}</p>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-brand-primary mb-4">Select Date</h2>
            <DateSelector selectedDate={selectedDate} onDateSelect={setSelectedDate} />
          </div>

          <div className="mt-8">
            <h2 className="text-2xl font-bold text-brand-primary mb-4">Select Showtime</h2>
            <div className="flex flex-wrap gap-4">
              {movie.showtimes.map((showtime) => (
                <Link
                  key={showtime.time + showtime.theater}
                  to={`/book/${movie.id}/${encodeURIComponent(showtime.time)}`}
                  onClick={() => handleShowtimeSelect(showtime)}
                  className="bg-brand-gray border border-gray-600 text-center rounded-md p-3 hover:bg-brand-primary hover:text-brand-dark hover:border-brand-primary transition-all duration-300"
                >
                  <p className="font-bold text-lg">{showtime.time}</p>
                  <p className="text-sm text-gray-400">{showtime.theater}</p>
                </Link>
              ))}
            </div>
          </div>
          
          <MovieVibeCheck movie={movie} />

        </div>
      </div>
    </div>
  );
};

export default MovieDetailPage;