import React from 'react';

interface InputSliderProps {
  label: string;
  value: number;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  tooltip?: string;
}

const formatCurrencyDisplay = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
        minimumFractionDigits: 0,
        maximumFractionDigits: 0,
    }).format(value);
};


const InputSlider: React.FC<InputSliderProps> = ({ label, value, onChange, min, max, step, unit, tooltip }) => {
  const isCurrency = unit === 'R$';
  const inputId = `${label.replace(/\s+/g, '-')}-input`;
  const sliderId = `${label.replace(/\s+/g, '-')}-slider`;

  return (
    <div className="flex flex-col space-y-3">
       <div className="flex items-center space-x-2">
        <label htmlFor={isCurrency ? sliderId : inputId} className="text-sm font-medium text-gray-400">
          {label}
        </label>
        {tooltip && (
          <div className="tooltip-container">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 text-gray-500 hover:text-gray-300 transition-colors" viewBox="0 0 20 20" fill="currentColor">
              <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
            </svg>
            <span className="tooltip-text">{tooltip}</span>
          </div>
        )}
      </div>

      {isCurrency ? (
        <div 
          className="text-center bg-gray-800/50 border-2 border-gray-700 rounded-lg py-2 px-4"
          aria-live="polite"
        >
          <span className="text-2xl text-gray-400 font-medium mr-2">R$</span>
          <span className="text-4xl font-bold text-emerald-300 tracking-wider">
            {formatCurrencyDisplay(value)}
          </span>
        </div>
      ) : (
        <div className="relative">
          <input
            id={inputId}
            type="number"
            value={value}
            onChange={onChange}
            min={min}
            max={max}
            step={step}
            aria-label={label}
            className="w-full bg-gray-800/50 border-2 border-gray-700 rounded-lg py-2.5 text-2xl font-bold text-emerald-300 focus:ring-2 focus:ring-emerald-500/80 focus:border-emerald-500 transition-colors duration-300 text-center tracking-wider px-4"
          />
          <span className="absolute inset-y-0 right-0 flex items-center pr-4 text-gray-400 pointer-events-none text-lg">
            {unit}
          </span>
        </div>
      )}
      
      <input
        id={sliderId}
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={onChange}
        aria-label={`${label} slider`}
        className="w-full h-2 bg-gray-700 rounded-lg appearance-none cursor-pointer accent-emerald-500"
      />
    </div>
  );
};

export default InputSlider;