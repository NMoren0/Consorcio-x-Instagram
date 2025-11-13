import React from 'react';

interface ComparisonCardProps {
  title: string;
  monthlyPayment: number;
  totalPaid: number;
  totalCost: number;
  costLabel: string;
  paymentLabel: string;
  isConsortium?: boolean;
}

const formatCurrency = (value: number) => {
    if (isNaN(value) || !isFinite(value)) {
        return 'R$ 0,00';
    }
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};

const ComparisonCard: React.FC<ComparisonCardProps> = ({ title, monthlyPayment, totalPaid, totalCost, costLabel, paymentLabel, isConsortium = false }) => {
  const baseClasses = "flex-1 p-6 rounded-xl shadow-2xl transition-all duration-300 hover:-translate-y-1 hover:scale-[1.02]";
  const financingClasses = "bg-gray-900/50 backdrop-blur-lg border border-gray-700 hover:border-gray-600 hover:shadow-lg hover:shadow-emerald-500/20";
  const consortiumClasses = "bg-gradient-to-br from-green-900/50 via-gray-900/30 to-gray-900/40 backdrop-blur-lg border-2 border-green-500/80 hover:border-green-400 hover:shadow-lg hover:shadow-green-400/30";

  return (
    <div className={`relative ${baseClasses} ${isConsortium ? consortiumClasses : financingClasses}`}>
       {isConsortium && (
          <span className="absolute top-0 right-0 -mt-3 mr-3 px-3 py-1 bg-yellow-400 text-yellow-900 text-xs font-bold rounded-full shadow-lg transform rotate-6 z-10">
            RECOMENDADO
          </span>
      )}
      <h3 className={`text-2xl font-bold mb-4 pr-10 ${isConsortium ? 'text-green-300' : 'text-emerald-400'}`}>{title}</h3>
      <div className="space-y-4">
        <div>
          <p className="text-sm text-gray-400">{paymentLabel}</p>
          <p className="text-3xl font-extrabold text-white">{formatCurrency(monthlyPayment)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">Total Pago</p>
          <p className="text-xl font-semibold text-gray-300">{formatCurrency(totalPaid)}</p>
        </div>
        <div>
          <p className="text-sm text-gray-400">{costLabel}</p>
          <p className={`text-xl font-semibold ${isConsortium ? 'text-green-400' : 'text-red-400'}`}>{formatCurrency(totalCost)}</p>
        </div>
      </div>
      {isConsortium && (
          <div className="mt-6 p-3 bg-green-900/50 border border-green-700/80 rounded-lg">
              <p className="text-sm text-green-300 font-semibold flex items-center justify-center">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2 text-green-400" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Sem juros e com poder de compra!
              </p>
          </div>
      )}
    </div>
  );
};

export default ComparisonCard;