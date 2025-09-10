import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import MovieDetailPage from './pages/MovieDetailPage';
import BookingPage from './pages/BookingPage';
import ConfirmationPage from './pages/ConfirmationPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import { BookingProvider } from './context/BookingContext';
import { SearchProvider } from './context/SearchContext';
import MyTicketsPage from './pages/MyTicketsPage';
import ConcessionsPage from './pages/ConcessionsPage';
import PaymentPage from './pages/PaymentPage';

const App: React.FC = () => {
  return (
    <SearchProvider>
      <BookingProvider>
        <HashRouter>
          <div className="flex flex-col min-h-screen">
            <Header />
            <main className="flex-grow container mx-auto px-4 py-8">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/movie/:id" element={<MovieDetailPage />} />
                <Route path="/book/:id/:time" element={<BookingPage />} />
                <Route path="/concessions" element={<ConcessionsPage />} />
                <Route path="/payment" element={<PaymentPage />} />
                <Route path="/confirmation" element={<ConfirmationPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/tickets" element={<MyTicketsPage />} />
              </Routes>
            </main>
            <Footer />
          </div>
        </HashRouter>
      </BookingProvider>
    </SearchProvider>
  );
};

export default App;