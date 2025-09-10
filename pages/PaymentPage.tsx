import React, { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useBooking } from '../context/BookingContext';
import LoadingSpinner from '../components/LoadingSpinner';

interface PaymentGateway {
  id: string;
  name: string;
  className: string;
}

const paymentGateways: PaymentGateway[] = [
  { id: 'gpay', name: 'Google Pay', className: 'bg-black text-white border border-gray-700 hover:bg-gray-800' },
  { id: 'phonepe', name: 'PhonePe', className: 'bg-purple-700 text-white hover:bg-purple-800' },
  { id: 'card', name: 'Credit/Debit Card', className: 'bg-gray-200 text-black hover:bg-gray-300' },
  { id: 'paypal', name: 'PayPal', className: 'bg-blue-800 text-white hover:bg-blue-900' },
];

const PaymentPage: React.FC = () => {
  const { bookingState } = useBooking();
  const navigate = useNavigate();
  const [selectedGateway, setSelectedGateway] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  const { movie, showtime, date, seats, concessions, ticketPrice, concessionPrice, totalPrice } = bookingState;

  if (!movie || seats.length === 0) {
    return <Navigate to="/" replace />;
  }

  const handlePayment = () => {
    if (!selectedGateway) {
      setPaymentError('Please select a payment method.');
      return;
    }

    setIsLoading(true);
    setPaymentError(null);

    // Simulate payment processing with random success/failure
    setTimeout(() => {
      const isSuccess = Math.random() > 0.2; // 80% success rate

      if (isSuccess) {
        console.log(`Payment successful with ${selectedGateway}!`);
        navigate('/confirmation');
      } else {
        setPaymentError('Payment failed. Please try again or use another method.');
      }
      setIsLoading(false);
    }, 2000);
  };

  return (
    <div className="max-w-3xl mx-auto animate-fade-in">
      <h1 className="text-3xl font-bold text-center text-brand-primary mb-8">Complete Your Booking</h1>

      <div className="bg-brand-gray p-8 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold mb-6 border-b border-gray-600 pb-4">Order Summary</h2>

        <div className="mb-6">
            <h3 className="text-xl font-semibold">{movie.title}</h3>
            <p className="text-gray-400">{date?.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })} at {showtime?.time}</p>
        </div>

        <div className="space-y-2">
           <div className="flex justify-between">
                <span className="text-gray-300">Tickets ({seats.length} x ${ (ticketPrice / (seats.length || 1)).toFixed(2) })</span>
                <span className="font-semibold">${ticketPrice.toFixed(2)}</span>
           </div>
           {concessions.length > 0 && (
            <div className="flex justify-between">
                <span className="text-gray-300">Concessions ({concessions.reduce((acc, item) => acc + item.quantity, 0)} items)</span>
                <span className="font-semibold">${concessionPrice.toFixed(2)}</span>
            </div>
           )}
           <div className="flex justify-between text-xl font-bold pt-4 border-t border-gray-600 mt-4">
                <span className="text-brand-primary">Total Amount</span>
                <span className="text-brand-primary">${totalPrice.toFixed(2)}</span>
           </div>
        </div>

        <div className="mt-10">
            <h2 className="text-2xl font-bold mb-4">Select Payment Method</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
                {paymentGateways.map((gateway) => (
                    <button
                        key={gateway.id}
                        onClick={() => {
                          setSelectedGateway(gateway.id);
                          setPaymentError(null);
                        }}
                        className={`w-full font-semibold py-3 px-4 rounded-md transition-all duration-300
                            ${gateway.className}
                            ${selectedGateway === gateway.id ? 'ring-2 ring-offset-2 ring-offset-brand-gray ring-brand-primary' : ''}
                        `}
                        aria-pressed={selectedGateway === gateway.id}
                    >
                        {gateway.name}
                    </button>
                ))}
            </div>

            <div className="mt-8">
              {isLoading ? (
                  <div className="flex justify-center">
                    <LoadingSpinner text="Processing Payment..." />
                  </div>
              ) : (
                <>
                  {paymentError && (
                    <p className="text-red-400 text-center mb-4 animate-fade-in" role="alert">{paymentError}</p>
                  )}
                  <button
                    onClick={handlePayment}
                    disabled={!selectedGateway || isLoading}
                    className="w-full bg-brand-primary text-brand-dark font-bold py-4 px-8 rounded-md hover:bg-brand-secondary transition-all duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed text-lg"
                  >
                   Pay ${totalPrice.toFixed(2)}
                  </button>
                </>
              )}
            </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
