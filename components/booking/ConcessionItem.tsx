import React from 'react';
import { Concession } from '../../types';

interface ConcessionItemProps {
  item: Concession;
  quantity: number;
  onQuantityChange: (quantity: number) => void;
}

const ConcessionItem: React.FC<ConcessionItemProps> = ({ item, quantity, onQuantityChange }) => {
  const handleDecrement = () => {
    if (quantity > 0) {
      onQuantityChange(quantity - 1);
    }
  };

  const handleIncrement = () => {
    onQuantityChange(quantity + 1);
  };

  return (
    <div className="bg-brand-dark/50 border border-gray-700 rounded-lg p-4 flex flex-col text-center items-center">
      <img src={item.imageUrl} alt={item.name} className="w-32 h-32 object-cover rounded-md mb-4"/>
      <h3 className="text-lg font-bold flex-grow">{item.name}</h3>
      <p className="text-brand-primary font-semibold text-xl my-2">${item.price.toFixed(2)}</p>
      
      <div className="flex items-center space-x-4 mt-2">
        <button
          onClick={handleDecrement}
          className="w-8 h-8 rounded-full bg-brand-gray hover:bg-gray-700 font-bold text-lg transition-colors"
          aria-label={`Decrease quantity of ${item.name}`}
        >
          -
        </button>
        <span className="text-xl font-bold w-8 text-center">{quantity}</span>
        <button
          onClick={handleIncrement}
          className="w-8 h-8 rounded-full bg-brand-primary text-brand-dark hover:bg-brand-secondary font-bold text-lg transition-colors"
          aria-label={`Increase quantity of ${item.name}`}
        >
          +
        </button>
      </div>
    </div>
  );
};

export default ConcessionItem;