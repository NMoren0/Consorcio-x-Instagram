import React from 'react';
import type { SavedSimulation } from '../types';

interface ComparisonViewProps {
  sim1: SavedSimulation;
  sim2: SavedSimulation;
  onClose: () => void;
}

const formatCurrency = (value: number | undefined) => {
    if (value === undefined || isNaN(value) || !isFinite(value)) return 'N/A';
    return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
};

const formatNumber = (value: number | undefined, suffix = '') => {
    if (value === undefined || isNaN(value)) return 'N/A';
    return `${value.toLocaleString('pt-BR')}${suffix}`;
};

const ComparisonRow: React.FC<{ label: string; value1: string; value2: string; highlight?: boolean; isBetter1?: boolean }> = ({ label, value1, value2, highlight, isBetter1 }) => {
    const value1Color = isBetter1 === true ? 'text-green-400' : isBetter1 === false ? 'text-red-400' : (highlight ? 'text-emerald-300' : 'text-white');
    const value2Color = isBetter1 === false ? 'text-green-400' : isBetter1 === true ? 'text-red-400' : (highlight ? 'text-sky-300' : 'text-white');

    return (
        <div className={`grid grid-cols-3 gap-4 py-3 border-b border-gray-700/60 ${highlight ? 'font-bold text-lg' : 'text-sm'}`}>
            <div className="text-gray-400 col-span-1">{label}</div>
            <div className={`text-center font-medium ${value1Color}`}>{value1}</div>
            <div className={`text-center font-medium ${value2Color}`}>{value2}</div>
        </div>
    )
};


const ComparisonView: React.FC<ComparisonViewProps> = ({ sim1, sim2, onClose }) => {
    const totalPaidFinancing1 = sim1.results.financing.totalPaid + (sim1.inputs.downPayment || 0) + (sim1.inputs.financingReducer || 0);
    const totalPaidFinancing2 = sim2.results.financing.totalPaid + (sim2.inputs.downPayment || 0) + (sim2.inputs.financingReducer || 0);

    return (
        <div className="mt-12 mb-8 bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-6 rounded-xl shadow-2xl print-hide">
            <div className="flex justify-between items-center mb-6">
                <h2 className="text-3xl font-bold text-gray-200">Comparativo Detalhado</h2>
                <button
                    onClick={onClose}
                    className="p-2 rounded-full bg-gray-700/80 hover:bg-gray-600 text-white transition-colors"
                    title="Fechar Comparativo"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                </button>
            </div>
            
            <div className="grid grid-cols-3 gap-4 py-3 font-semibold text-xl">
                <div className="col-span-1"></div>
                <div className="text-center text-emerald-400 truncate px-2">{sim1.name}</div>
                <div className="text-center text-sky-400 truncate px-2">{sim2.name}</div>
            </div>

            <div className="bg-gray-800/40 p-4 rounded-lg">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Entradas da Simulação</h3>
                <ComparisonRow label="Valor do Bem" value1={formatCurrency(sim1.inputs.assetValue)} value2={formatCurrency(sim2.inputs.assetValue)} />
                <ComparisonRow label="Valor de Entrada" value1={formatCurrency(sim1.inputs.downPayment)} value2={formatCurrency(sim2.inputs.downPayment)} />
                <ComparisonRow label="Redutor Parcela (Financ.)" value1={formatCurrency(sim1.inputs.financingReducer)} value2={formatCurrency(sim2.inputs.financingReducer)} />
                <ComparisonRow label="Redutor Parcela (Consórc.)" value1={formatCurrency(sim1.inputs.consortiumReducer)} value2={formatCurrency(sim2.inputs.consortiumReducer)} />
                <ComparisonRow label="Prazo (meses)" value1={formatNumber(sim1.inputs.installments)} value2={formatNumber(sim2.inputs.installments)} />
                <ComparisonRow label="Taxa de Juros Anual" value1={formatNumber(sim1.inputs.interestRate, '%')} value2={formatNumber(sim2.inputs.interestRate, '%')} />
                <ComparisonRow label="Taxa Reajuste Anual" value1={formatNumber(sim1.inputs.adjustmentRate, '%')} value2={formatNumber(sim2.inputs.adjustmentRate, '%')} />
                <ComparisonRow label="Taxa Total Consórcio" value1={formatNumber(sim1.inputs.adminFee, '%')} value2={formatNumber(sim2.inputs.adminFee, '%')} />
            </div>

            <div className="bg-gray-800/40 p-4 rounded-lg mt-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Resultados (Financiamento)</h3>
                 <ComparisonRow label="Valor Financiado" value1={formatCurrency(sim1.inputs.assetValue - (sim1.inputs.downPayment || 0) - (sim1.inputs.financingReducer || 0))} value2={formatCurrency(sim2.inputs.assetValue - (sim2.inputs.downPayment || 0) - (sim2.inputs.financingReducer || 0))} />
                <ComparisonRow label={sim1.results.financing.paymentLabel} value1={formatCurrency(sim1.results.financing.monthlyPayment)} value2={formatCurrency(sim2.results.financing.monthlyPayment)} />
                <ComparisonRow label="Total de Juros" value1={formatCurrency(sim1.results.financing.totalCost)} value2={formatCurrency(sim2.results.financing.totalCost)} />
                <ComparisonRow label="Total Pago (c/ aportes)" value1={formatCurrency(totalPaidFinancing1)} value2={formatCurrency(totalPaidFinancing2)} />
            </div>

            <div className="bg-gray-800/40 p-4 rounded-lg mt-6">
                <h3 className="text-lg font-semibold text-gray-300 mb-2">Resultados (Consórcio)</h3>
                <ComparisonRow label="Parcela Mensal" value1={formatCurrency(sim1.results.consortium.monthlyPayment)} value2={formatCurrency(sim2.results.consortium.monthlyPayment)} />
                <ComparisonRow label="Total de Taxas" value1={formatCurrency(sim1.results.consortium.totalCost)} value2={formatCurrency(sim2.results.consortium.totalCost)} />
                <ComparisonRow label="Total Pago" value1={formatCurrency(sim1.results.consortium.totalPaid)} value2={formatCurrency(sim2.results.consortium.totalPaid)} />
            </div>

            <div className="mt-6">
                 <ComparisonRow label="Economia Final" value1={formatCurrency(sim1.results.savings)} value2={formatCurrency(sim2.results.savings)} highlight={true} isBetter1={sim1.results.savings > sim2.results.savings} />
            </div>
        </div>
    );
};

export default ComparisonView;