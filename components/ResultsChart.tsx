import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, Cell, CartesianGrid } from 'recharts';
import type { ComparisonData } from '../types';

interface ResultsChartProps {
  data: ComparisonData[];
  title?: string;
  subtitle?: string;
}

const formatCurrency = (value: number) => {
  return new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
  }).format(value);
};

const formatAxisCurrency = (value: number) => {
    if (value === 0) return 'R$0';
    return `R$${(value / 1000).toFixed(0)}k`;
}


const CustomTooltip: React.FC<any> = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const isFinancing = label === 'Financiamento';
    return (
      <div className="p-4 bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-lg shadow-lg text-white min-w-[220px]">
        <p className="font-bold text-lg text-white mb-2">{label}</p>
        <div className="space-y-1">
             <p className="text-sm text-gray-300 flex items-center">
                <span className="inline-block w-3 h-3 rounded-full mr-2 bg-gray-700"></span>
                Valor do Bem: 
                <span className="font-medium ml-auto">{formatCurrency(data.principal)}</span>
            </p>
             <p className={`text-sm ${isFinancing ? 'text-rose-400' : 'text-green-400'} flex items-center`}>
                <span className={`inline-block w-3 h-3 rounded-full mr-2 ${isFinancing ? 'bg-rose-500' : 'bg-green-400'}`}></span>
                Custo Adicional: 
                <span className="font-medium ml-auto">{formatCurrency(data.cost)}</span>
            </p>
        </div>
        <div className="w-full h-px bg-gray-600 my-2"></div>
        <p className="text-sm font-semibold flex justify-between">
            <span>Total Pago:</span>
            <span>{formatCurrency(data.total)}</span>
        </p>
      </div>
    );
  }
  return null;
};

const ResultsChart: React.FC<ResultsChartProps> = ({ data, title, subtitle }) => {
  const chartData = [
    { name: 'Financiamento', ...data.find(d => d.name === 'Financiamento') },
    { name: 'Consórcio', ...data.find(d => d.name === 'Consórcio') },
  ];
  
  return (
    <div className="w-full h-96 bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-6 rounded-xl shadow-2xl flex flex-col">
      <h3 className="text-xl font-bold text-left text-gray-200">{title || 'Comparativo Visual'}</h3>
      <p className="text-sm text-gray-400 mb-4">{subtitle || 'Custo total ao longo do tempo'}</p>
      <ResponsiveContainer width="100%" height="100%">
        <BarChart
          data={chartData}
          margin={{ top: 25, right: 10, left: 10, bottom: 5 }}
          layout="vertical"
          barCategoryGap="35%"
        >
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" horizontal={false} />
          <XAxis 
            type="number" 
            stroke="#6b7280" 
            fontSize={12} 
            tickLine={false} 
            axisLine={false} 
            tickFormatter={formatAxisCurrency}
            orientation="top"
           />
          <YAxis 
            dataKey="name" 
            type="category" 
            stroke="#9ca3af" 
            width={110} 
            tick={{ fill: '#d1d5db', fontSize: 16, fontWeight: '600' }} 
            axisLine={false} 
            tickLine={false} 
          />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(74, 85, 104, 0.3)' }} />
          <Legend 
            verticalAlign="top" 
            align="right" 
            iconSize={12} 
            wrapperStyle={{ top: '8px', right: '16px' }}
          />
          <Bar dataKey="principal" stackId="a" name="Valor do Bem" fill="#1f2937" radius={[8, 0, 0, 8]} />
          <Bar dataKey="cost" stackId="a" name="Custo Adicional (Juros/Taxas)" radius={[0, 8, 8, 0]}>
             {
                chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#f43f5e' : '#34d399'} />
                ))
            }
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default ResultsChart;
