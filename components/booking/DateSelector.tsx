import React from 'react';

interface DateSelectorProps {
  selectedDate: Date;
  onDateSelect: (date: Date) => void;
}

const DateSelector: React.FC<DateSelectorProps> = ({ selectedDate, onDateSelect }) => {
  const dates = Array.from({ length: 7 }).map((_, i) => {
    const date = new Date();
    date.setDate(date.getDate() + i);
    return date;
  });

  const isSameDay = (d1: Date, d2: Date) => {
    return d1.getFullYear() === d2.getFullYear() &&
           d1.getMonth() === d2.getMonth() &&
           d1.getDate() === d2.getDate();
  };

  return (
    <div className="flex space-x-2 overflow-x-auto pb-2">
      {dates.map((date) => {
        const isSelected = isSameDay(date, selectedDate);
        return (
          <button
            key={date.toISOString()}
            onClick={() => onDateSelect(date)}
            className={`flex-shrink-0 text-center rounded-md p-3 w-20 border transition-all duration-300
              ${isSelected
                ? 'bg-brand-primary text-brand-dark border-brand-primary shadow-lg'
                : 'bg-brand-gray border-gray-600 hover:bg-gray-700 hover:border-gray-500'
              }`}
          >
            <p className="font-bold text-sm uppercase">
              {date.toLocaleDateString('en-US', { weekday: 'short' })}
            </p>
            <p className="text-2xl font-extrabold">
              {date.getDate()}
            </p>
             <p className="text-xs uppercase">
              {date.toLocaleDateString('en-US', { month: 'short' })}
            </p>
          </button>
        );
      })}
    </div>
  );
};

export default DateSelector;