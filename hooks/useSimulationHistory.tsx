import { useState, useEffect, useCallback } from 'react';
import type { SavedSimulation, SimulationInput, CalculationResult } from '../types';

const STORAGE_KEY = 'simulationHistory';
const MAX_HISTORY_ITEMS = 5;

const useSimulationHistory = () => {
    const [history, setHistory] = useState<SavedSimulation[]>([]);

    useEffect(() => {
        try {
            const storedHistory = window.localStorage.getItem(STORAGE_KEY);
            if (storedHistory) {
                setHistory(JSON.parse(storedHistory));
            }
        } catch (error) {
            console.error("Failed to load simulation history from localStorage", error);
        }
    }, []);

    const saveToLocalStorage = (items: SavedSimulation[]) => {
        try {
            window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
        } catch (error) {
            console.error("Failed to save simulation history to localStorage", error);
        }
    };

    const saveSimulation = useCallback((inputs: SimulationInput, results: CalculationResult, customName?: string) => {
        const defaultName = `Simulação de ${new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(inputs.assetValue)}`;
        
        const newSimulation: SavedSimulation = {
            id: Date.now().toString(),
            timestamp: Date.now(),
            name: customName && customName.trim() !== '' ? customName : defaultName,
            inputs,
            results
        };

        setHistory(prevHistory => {
            const updatedHistory = [newSimulation, ...prevHistory];
            if (updatedHistory.length > MAX_HISTORY_ITEMS) {
                updatedHistory.pop();
            }
            saveToLocalStorage(updatedHistory);
            return updatedHistory;
        });
    }, []);

    const deleteSimulation = useCallback((id: string) => {
        setHistory(prevHistory => {
            const updatedHistory = prevHistory.filter(sim => sim.id !== id);
            saveToLocalStorage(updatedHistory);
            return updatedHistory;
        });
    }, []);

    return { history, saveSimulation, deleteSimulation };
};

export default useSimulationHistory;