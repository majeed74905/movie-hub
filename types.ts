export interface Showtime {
  time: string;
  theater: string;
}

export interface Movie {
  id: string;
  title: string;
  posterUrl: string;
  rating: string;
  duration: string;
  genres: string[];
  description: string;
  showtimes: Showtime[];
}

export enum SeatStatus {
  AVAILABLE,
  SELECTED,
  BOOKED,
}

export interface Seat {
  id: string;
  status: SeatStatus;
}

export interface Concession {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
}

export interface CartConcession extends Concession {
  quantity: number;
}

export interface BookingState {
  movie?: Movie;
  showtime?: Showtime;
  date?: Date;
  seats: Seat[];
  concessions: CartConcession[];
  ticketPrice: number;
  concessionPrice: number;
  totalPrice: number;
}

export interface BookingContextType {
  bookingState: BookingState;
  selectMovie: (movie: Movie, showtime: Showtime, date: Date) => void;
  toggleSeat: (seat: Seat) => void;
  updateConcessionQuantity: (concession: Concession, quantity: number) => void;
  clearBooking: () => void;
}

export interface AiRecommendation {
  title: string;
  reason: string;
}