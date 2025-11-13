import React from 'react';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

interface AmortizationData {
  name: string;
  value: number;
}

interface AmortizationChartProps {
  data: AmortizationData[];
  monthlyPayment: number;
  title?: string;
  subtitle?: string;
}

const COLORS = ['#f43f5e', '#34d399']; // Red for interest, Green for principal

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    }).format(value);
};

const CustomTooltipContent: React.FC<any> = ({ active, payload }) => {
  if (active && payload && payload.length) {
    return (
      <div className="p-4 bg-gray-900/80 backdrop-blur-sm border border-gray-700 rounded-lg shadow-lg text-white">
        <p className="font-bold">{`${payload[0].name}: ${formatCurrency(payload[0].value)}`}</p>
        <p className="text-sm">{`(${(payload[0].percent * 100).toFixed(1)}% da parcela)`}</p>
      </div>
    );
  }
  return null;
};


const AmortizationChart: React.FC<AmortizationChartProps> = ({ data, monthlyPayment, title, subtitle }) => {
  const hasData = data.some(item => item.value > 0);
  const defaultTitle = "Alerta: A Armadilha da 1ª Parcela";
  const defaultSubtitle = `Financiamento: ${formatCurrency(monthlyPayment)}. Veja como os juros dominam o início.`;

  return (
    <div className="w-full h-96 bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-6 rounded-xl shadow-2xl flex flex-col">
      <h3 className="text-xl font-bold text-left text-gray-200">{title || defaultTitle}</h3>
      <p className="text-sm text-gray-400 mb-2">{subtitle || defaultSubtitle}</p>
      <ResponsiveContainer width="100%" height="100%">
        {hasData ? (
            <PieChart>
            <Pie
                data={data}
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={90}
                fill="#8884d8"
                paddingAngle={5}
                dataKey="value"
                labelLine={false}
                label={({ cx, cy, midAngle, innerRadius, outerRadius, percent, index }) => {
                    const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
                    const x = cx + radius * Math.cos(-midAngle * Math.PI / 180);
                    const y = cy + radius * Math.sin(-midAngle * Math.PI / 180);
                    return (
                    <text x={x} y={y} fill="white" textAnchor={x > cx ? 'start' : 'end'} dominantBaseline="central" fontSize={14} fontWeight="bold">
                        {`${(percent * 100).toFixed(0)}%`}
                    </text>
                    );
                }}
            >
                {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
            </Pie>
            <Tooltip content={<CustomTooltipContent />} />
            <Legend iconSize={12} wrapperStyle={{ bottom: '0px', left: '16px', right: '16px', position: 'relative' }} />
            </PieChart>
        ) : (
            <div className="flex items-center justify-center h-full text-gray-500">
                <p>Insira valores válidos para ver o gráfico.</p>
            </div>
        )}
      </ResponsiveContainer>
    </div>
  );
};

export default AmortizationChart;
