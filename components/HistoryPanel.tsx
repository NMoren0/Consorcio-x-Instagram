import React from 'react';
import type { SavedSimulation } from '../types';

const IconUpload: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M10 3a.75.75 0 01.75.75v10.638l1.96-2.158a.75.75 0 111.1 1.04l-3.25 3.5a.75.75 0 01-1.1 0l-3.25-3.5a.75.75 0 111.1-1.04l1.96 2.158V3.75A.75.75 0 0110 3zM3.75 16.5a.75.75 0 01.75-.75h10.5a.75.75 0 010 1.5H4.5a.75.75 0 01-.75-.75z" clipRule="evenodd" />
  </svg>
);

const IconTrash: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
    <path fillRule="evenodd" d="M8.75 1A2.75 2.75 0 006 3.75v.443c-.795.077-1.58.22-2.365.468a.75.75 0 10.23 1.482l.149-.046A12.705 12.705 0 018.75 6.002a12.705 12.705 0 017.236-1.348l.149.046a.75.75 0 10.23-1.482A13.456 13.456 0 0014 4.193v-.443A2.75 2.75 0 0011.25 1h-2.5zM10 8a.75.75 0 01.75.75v5.5a.75.75 0 01-1.5 0v-5.5A.75.75 0 0110 8zM8.389 16.25l-.428-.214a.75.75 0 01.428 1.428l.428-.214zM11.611 16.25l.428-.214a.75.75 0 00-.428 1.428l-.428-.214zM6 16.75a.75.75 0 01.75-.75h6.5a.75.75 0 010 1.5h-6.5a.75.75 0 01-.75-.75z" clipRule="evenodd" />
  </svg>
);

interface HistoryPanelProps {
  history: SavedSimulation[];
  onLoad: (simulation: SavedSimulation) => void;
  onDelete: (id: string) => void;
  onSelect: (id: string) => void;
  selectedIds: string[];
}

const HistoryPanel: React.FC<HistoryPanelProps> = ({ history, onLoad, onDelete, onSelect, selectedIds }) => {
    if (history.length === 0) {
        return (
             <div className="mt-12 text-center text-gray-500">
                <p>Nenhuma simulação salva ainda.</p>
                <p className="text-sm">Clique em "Salvar" no simulador para guardar seus resultados aqui.</p>
            </div>
        )
    }

    const formatTimestamp = (timestamp: number) => {
        return new Intl.DateTimeFormat('pt-BR', {
            dateStyle: 'short',
            timeStyle: 'short',
        }).format(new Date(timestamp));
    }

    const formatCurrency = (value: number) => {
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    }

    return (
        <div className="mt-12">
            <h2 className="text-3xl font-bold text-center mb-8 text-gray-200">Histórico de Simulações</h2>
            <div className="space-y-4">
                {history.map(sim => (
                    <div key={sim.id} className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-4 rounded-xl shadow-lg flex flex-col sm:flex-row items-center justify-between gap-4">
                        <div className="flex items-center gap-4 w-full sm:w-auto">
                            <div className="print-hide">
                                <input
                                    type="checkbox"
                                    checked={selectedIds.includes(sim.id)}
                                    onChange={() => onSelect(sim.id)}
                                    disabled={selectedIds.length >= 2 && !selectedIds.includes(sim.id)}
                                    className="h-5 w-5 rounded bg-gray-800 border-gray-600 text-emerald-500 focus:ring-emerald-500 focus:ring-offset-gray-900 disabled:opacity-50 cursor-pointer"
                                    aria-label={`Selecionar ${sim.name} para comparar`}
                                />
                            </div>
                            <div className="flex-1 text-left">
                                <p className="font-bold text-white text-lg">{sim.name}</p>
                                <p className="text-xs text-gray-400">Salvo em: {formatTimestamp(sim.timestamp)}</p>
                            </div>
                        </div>
                        <div className="text-center sm:text-right">
                            <p className="text-sm text-gray-300">Economia</p>
                            <p className={`font-bold text-xl ${sim.results.savings >= 0 ? 'text-green-400' : 'text-yellow-400'}`}>{formatCurrency(Math.abs(sim.results.savings))}</p>
                        </div>
                        <div className="flex items-center gap-2 mt-2 sm:mt-0 print-hide">
                            <button 
                                onClick={() => onLoad(sim)}
                                className="p-2 rounded-full bg-gray-700/80 hover:bg-gray-600 text-white transition-colors"
                                title="Carregar Simulação"
                            >
                                <IconUpload className="h-5 w-5" />
                            </button>
                             <button 
                                onClick={() => onDelete(sim.id)}
                                className="p-2 rounded-full bg-rose-800/60 hover:bg-rose-700/80 text-rose-300 transition-colors"
                                title="Excluir Simulação"
                            >
                                <IconTrash className="h-5 w-5" />
                            </button>
                        </div>
                    </div>
                ))}
            </div>
             {history.length > 0 && selectedIds.length < 2 && (
                 <p className="text-center text-sm text-gray-400 mt-4">
                     Selecione duas simulações para comparar em detalhes.
                 </p>
            )}
        </div>
    );
};

export default HistoryPanel;