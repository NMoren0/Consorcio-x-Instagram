import React from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, ReferenceLine } from 'recharts';
import type { TermImpactDataPoint } from '../types';

interface TermImpactChartProps {
  data: TermImpactDataPoint[];
  currentInstallments: number;
  title?: string;
  subtitle?: string;
}

const formatAxisCurrency = (value: number) => {
    if (value === 0) return 'R$0';
    return `R$${(value / 1000).toFixed(0)}k`;
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};

const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-lg shadow-lg text-white min-w-[250px]">
        <p className="font-bold text-lg text-white mb-2">{`${label} meses`}</p>
        <div className="space-y-1">
          <p className="text-sm text-rose-400 flex justify-between">
            <span>Financiamento:</span>
            <span className="font-medium">{formatCurrency(payload[0].value)}</span>
          </p>
          <p className="text-sm text-green-400 flex justify-between">
            <span>Consórcio:</span>
            <span className="font-medium">{formatCurrency(payload[1].value)}</span>
          </p>
        </div>
      </div>
    );
  }
  return null;
};

const TermImpactChart: React.FC<TermImpactChartProps> = ({ data, currentInstallments, title, subtitle }) => {
  const defaultTitle = "A Bola de Neve dos Juros";
  const defaultSubtitle = "Observe como o custo do financiamento dispara com prazos mais longos.";
  
  return (
    <div className="w-full h-96 bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-6 rounded-xl shadow-2xl flex flex-col">
      <h3 className="text-xl font-bold text-left text-gray-200">{title || defaultTitle}</h3>
      <p className="text-sm text-gray-400 mb-4">{subtitle || defaultSubtitle}</p>
      <ResponsiveContainer width="100%" height="100%">
        <LineChart
          data={data}
          margin={{ top: 20, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
          <XAxis 
            dataKey="installments" 
            stroke="#9ca3af" 
            fontSize={12}
            tickLine={false} 
            axisLine={false}
            label={{ value: 'Prazo (Meses)', position: 'insideBottom', offset: -5, fill: '#9ca3af' }}
          />
          <YAxis 
            stroke="#9ca3af" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false}
            tickFormatter={formatAxisCurrency}
            width={80}
          />
          <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#4b5563', strokeWidth: 1 }} />
          <Legend wrapperStyle={{ top: '-4px' }}/>
          <Line type="monotone" dataKey="financingTotal" name="Financiamento" stroke="#f43f5e" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
          <Line type="monotone" dataKey="consortiumTotal" name="Consórcio" stroke="#34d399" strokeWidth={2} dot={false} activeDot={{ r: 6 }} />
          <ReferenceLine x={currentInstallments} stroke="white" strokeDasharray="3 3" label={{ value: 'Atual', fill: 'white', position: 'insideTopLeft' }} />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default TermImpactChart;
