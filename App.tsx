import React, { useState, useMemo, useEffect } from 'react';
import InputSlider from './components/InputSlider';
import ComparisonCard from './components/ComparisonCard';
import ResultsChart from './components/ResultsChart';
import HistoryPanel from './components/HistoryPanel';
import TermImpactChart from './components/TermImpactChart';
import AmortizationChart from './components/AmortizationChart';
import ComparisonView from './components/ComparisonView';
import type { ComparisonData, SimulationInput, CalculationResult, SavedSimulation, TermImpactDataPoint } from './types';
import useAnimatedNumber from './hooks/useAnimatedNumber';
import useSimulationHistory from './hooks/useSimulationHistory';


// SVG Icon components defined locally for simplicity
const IconShieldCheck: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-green-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
        <path d="m9 12 2 2 4-4" />
    </svg>
);

const IconAlertTriangle: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-yellow-200" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
        <line x1="12" y1="9" x2="12" y2="13" />
        <line x1="12" y1="17" x2="12.01" y2="17" />
    </svg>
);

const IconNoInterest: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <circle cx="12" cy="12" r="10" />
    <line x1="4.93" y1="4.93" x2="19.07" y2="19.07" />
    <path d="M14.5 9.07a2.5 2.5 0 10-3.54 3.54" />
    <path d="M9.5 14.93a2.5 2.5 0 103.54-3.54" />
  </svg>
);

const IconCash: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <rect x="2" y="6" width="20" height="12" rx="2" />
    <circle cx="12" cy="12" r="3" />
    <line x1="2" y1="10" x2="22" y2="10" />
    <line x1="2" y1="14" x2="22" y2="14" />
  </svg>
);

const IconPiggyBank: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M10 21h4" />
    <path d="M12 17v4" />
    <path d="M14 7h-2.1a2.1 2.1 0 00-1.8 1.1l-1.6 2.9h11.2a2 2 0 001.9-2.6 1.4 1.4 0 00-.3-1.1 2 2 0 00-1.6-1.3H14Z" />
    <path d="M4.3 11.3a2 2 0 01-1-3.5 2 2 0 013.4-1.1 2 2 0 01.4 3.1" />
    <path d="M2 11h2.1" />
    <path d="M12.6 3.1a2 2 0 012.8 2.8" />
  </svg>
);


const IconWand: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" viewBox="0 0 20 20" fill="currentColor" {...props}>
      <path d="M10 3.5a.75.75 0 01.75.75V6h1.75a.75.75 0 010 1.5H10.75V9.25a.75.75 0 01-1.5 0V7.5H7.5a.75.75 0 010-1.5H9.25V4.25A.75.75 0 0110 3.5zM3.5 6.5a.75.75 0 01.75.75V9h1.75a.75.75 0 010 1.5H4.25v1.75a.75.75 0 01-1.5 0V10.5H1a.75.75 0 010-1.5H2.75V7.25A.75.75 0 013.5 6.5zM16.5 6.5a.75.75 0 01.75.75V9h1.75a.75.75 0 010 1.5H17.25v1.75a.75.75 0 01-1.5 0V10.5H14a.75.75 0 010-1.5h1.75V7.25a.75.75 0 01.75-.75zM10 12.5a.75.75 0 01.75.75V15h1.75a.75.75 0 010 1.5H10.75v1.75a.75.75 0 01-1.5 0V16.5H7.5a.75.75 0 010-1.5H9.25v-1.75a.75.75 0 01.75-.75z"/>
    </svg>
);

const IconSave: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" viewBox="0 0 20 20" fill="currentColor" {...props}>
        <path d="M5 4.5A2.5 2.5 0 017.5 2h5A2.5 2.5 0 0115 4.5v10.25a.75.75 0 01-1.21.6_1.21.6 0 01-.6_1.21.75.75 0 01.6-1.21.75.75 0 011.21-.6V4.5a1 1 0 00-1-1h-5a1 1 0 00-1 1v11.5a.75.75 0 01-1.5 0V4.5z" />
        <path d="M5.5 10a.75.75 0 00-1.5 0v5.5a2.5 2.5 0 002.5 2.5h5a2.5 2.5 0 002.5-2.5V10a.75.75 0 00-1.5 0v5.5a1 1 0 01-1 1h-5a1 1 0 01-1-1V10z" />
        <path d="M10 6.5a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0V7.25A.75.75 0 0110 6.5z" />
    </svg>
);

const IconRefresh: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-1.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} {...props}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 4v5h5M20 20v-5h-5" />
      <path strokeLinecap="round" strokeLinejoin="round" d="M4 9a9 9 0 0114.13-5.26M20 15a9 9 0 01-14.13 5.26" />
    </svg>
);


const IconCar: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z"/>
    </svg>
);

const IconHouse: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" {...props}>
      <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
);

const IconSpinner: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
    <svg xmlns="http://www.w3.org/2000/svg" className="animate-spin h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" {...props}>
        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
    </svg>
);

const defaultInputs = {
    assetValue: 50000,
    installments: 60,
    adminFee: 15,
    downPayment: 0,
    adjustmentRate: 0,
    annualRate: 20,
    consortiumReducer: 0,
    financingReducer: 0,
};

const App: React.FC = () => {
    const [assetValue, setAssetValue] = useState<number>(defaultInputs.assetValue);
    const [installments, setInstallments] = useState<number>(defaultInputs.installments);
    const [adminFee, setAdminFee] = useState<number>(defaultInputs.adminFee);
    const [downPayment, setDownPayment] = useState<number>(defaultInputs.downPayment);
    const [adjustmentRate, setAdjustmentRate] = useState<number>(defaultInputs.adjustmentRate);
    const [consortiumReducer, setConsortiumReducer] = useState<number>(defaultInputs.consortiumReducer);
    const [financingReducer, setFinancingReducer] = useState<number>(defaultInputs.financingReducer);
    
    const [showDownPayment, setShowDownPayment] = useState<boolean>(false);
    const [showConsortiumReducer, setShowConsortiumReducer] = useState<boolean>(false);
    const [showFinancingReducer, setShowFinancingReducer] = useState<boolean>(false);

    const [animationKey, setAnimationKey] = useState(0);
    const [saveButtonText, setSaveButtonText] = useState('Salvar Simulação');
    const [simsToCompare, setSimsToCompare] = useState<string[]>([]);
    const [isFetchingIndex, setIsFetchingIndex] = useState<string | null>(null);
    const [fetchError, setFetchError] = useState<string | null>(null);

    const annualToMonthly = (annual: number) => (Math.pow(1 + annual / 100, 1 / 12) - 1) * 100;
    const monthlyToAnnual = (monthly: number) => (Math.pow(1 + monthly / 100, 12) - 1) * 100;
    
    const [annualRate, setAnnualRate] = useState<number>(defaultInputs.annualRate);
    const [monthlyRate, setMonthlyRate] = useState<number>(annualToMonthly(defaultInputs.annualRate));
    
    const { history, saveSimulation, deleteSimulation } = useSimulationHistory();

    const formatCurrency = (value: number) => {
        if (isNaN(value) || !isFinite(value)) return 'R$ 0,00';
        return new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(value);
    };

    const handleAnnualRateChange = (value: number) => {
        setAnnualRate(value);
        setMonthlyRate(annualToMonthly(value));
    };

     const fetchIndex = async (index: 'TR' | 'IPCA') => {
        setIsFetchingIndex(index);
        setFetchError(null);
        // Códigos do SGS do Banco Central: 13522 para IPCA acumulado 12m, 226 para TR mensal
        const code = index === 'IPCA' ? '13522' : '226';
        const url = `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${code}/dados/ultimos/1?formato=json`;

        try {
            const response = await fetch(url);
            if (!response.ok) throw new Error('Falha ao buscar dados do BCB.');
            const data = await response.json();
            
            if (!data || data.length === 0 || !data[0].valor) {
                throw new Error('Resposta inesperada do BCB.');
            }

            let value = parseFloat(data[0].valor);
            if (index === 'TR') {
                value = (Math.pow(1 + value / 100, 12) - 1) * 100;
            }

            setAdjustmentRate(parseFloat(value.toFixed(2)));

        } catch (error: any) {
            setFetchError(error.message || 'Ocorreu um erro.');
            setTimeout(() => setFetchError(null), 3000);
        } finally {
            setIsFetchingIndex(null);
        }
    };

    // Effects to manage input state consistency
    useEffect(() => {
        if (downPayment > assetValue) setDownPayment(assetValue);
        if (financingReducer > assetValue - downPayment) setFinancingReducer(assetValue - downPayment);
    }, [assetValue, downPayment]);
    
    useEffect(() => {
        if(consortiumReducer > assetValue) setConsortiumReducer(assetValue);
    }, [assetValue]);

    useEffect(() => { if (!showDownPayment) setDownPayment(0); }, [showDownPayment]);
    useEffect(() => { if (!showConsortiumReducer) setConsortiumReducer(0); }, [showConsortiumReducer]);
    useEffect(() => { if (!showFinancingReducer) setFinancingReducer(0); }, [showFinancingReducer]);

    const handleFetchAverages = () => {
        handleAnnualRateChange(22.5);
        setAdminFee(17.5);
        setAdjustmentRate(6.5);
    };

    const handlePresetCar = () => {
        setAssetValue(100000);
        setInstallments(72);
        handleAnnualRateChange(24);
        setAdminFee(18);
        setAdjustmentRate(0);
        setShowDownPayment(true);
        setDownPayment(20000);
    };
    
    const handlePresetHouse = () => {
        setAssetValue(500000);
        setInstallments(240);
        handleAnnualRateChange(11);
        setAdminFee(22);
        setAdjustmentRate(5);
        setShowDownPayment(true);
        setDownPayment(100000);
    };

    const handleResetSimulation = () => {
        setAssetValue(defaultInputs.assetValue);
        setInstallments(defaultInputs.installments);
        setAdminFee(defaultInputs.adminFee);
        setDownPayment(defaultInputs.downPayment);
        setAdjustmentRate(defaultInputs.adjustmentRate);
        handleAnnualRateChange(defaultInputs.annualRate);
        setConsortiumReducer(defaultInputs.consortiumReducer);
        setFinancingReducer(defaultInputs.financingReducer);
        
        setShowDownPayment(false);
        setShowConsortiumReducer(false);
        setShowFinancingReducer(false);
    };
    
    const calculations: CalculationResult = useMemo(() => {
        const financedAmount = assetValue - downPayment - financingReducer;
        const monthlyInterestRateValue = monthlyRate / 100;

        let monthlyPaymentFinancing: number;
        let totalPaidFinancing: number;
        let totalInterestPaid: number;
        let financingPaymentLabel: string;

        if (adjustmentRate > 0 && financedAmount > 0) {
            financingPaymentLabel = "1ª Parcela (Decrescente)";
            let balance = financedAmount;
            let totalPaidWithCorrection = 0;
            let totalInterestWithCorrection = 0;
            const amortization = financedAmount / installments;
            const monthlyAdjustmentRate = Math.pow(1 + adjustmentRate / 100, 1 / 12) - 1;
            let firstPayment = 0;

            for (let i = 1; i <= installments; i++) {
                const interest = balance * monthlyInterestRateValue;
                const payment = amortization + interest;
                if(i === 1) firstPayment = payment;

                totalPaidWithCorrection += payment;
                totalInterestWithCorrection += interest;
                
                let newBalance = balance - amortization;
                balance = newBalance * (1 + monthlyAdjustmentRate);
            }
            monthlyPaymentFinancing = firstPayment;
            totalPaidFinancing = totalPaidWithCorrection;
            totalInterestPaid = totalInterestWithCorrection;
        } else {
            financingPaymentLabel = "Valor da Parcela";
            if (monthlyInterestRateValue > 0 && financedAmount > 0) {
                monthlyPaymentFinancing = financedAmount * (monthlyInterestRateValue * Math.pow(1 + monthlyInterestRateValue, installments)) / (Math.pow(1 + monthlyInterestRateValue, installments) - 1);
            } else {
                monthlyPaymentFinancing = financedAmount > 0 ? financedAmount / installments : 0;
            }
            totalPaidFinancing = monthlyPaymentFinancing * installments;
            totalInterestPaid = totalPaidFinancing - financedAmount;
        }
        
        const totalPaidConsortium = assetValue * (1 + adminFee / 100);
        const monthlyPaymentConsortium = installments > 0 ? (totalPaidConsortium - consortiumReducer) / installments : 0;
        const totalAdminFeePaid = totalPaidConsortium - assetValue;
        
        const totalOutOfPocketFinancing = totalPaidFinancing + downPayment + financingReducer;
        const savings = totalOutOfPocketFinancing - totalPaidConsortium;

        return {
            financing: { monthlyPayment: monthlyPaymentFinancing, totalPaid: totalPaidFinancing, totalCost: totalInterestPaid, paymentLabel: financingPaymentLabel },
            consortium: { monthlyPayment: monthlyPaymentConsortium, totalPaid: totalPaidConsortium, totalCost: totalAdminFeePaid },
            savings
        };
    }, [assetValue, installments, monthlyRate, adminFee, downPayment, adjustmentRate, consortiumReducer, financingReducer]);

     const amortizationData = useMemo(() => {
        const financedAmount = assetValue - downPayment - financingReducer;
        if (!calculations.financing.monthlyPayment || financedAmount <= 0 || monthlyRate <= 0) {
            return [{ name: 'Juros', value: 0 }, { name: 'Principal', value: 0 }];
        }
        const firstPaymentInterest = financedAmount * (monthlyRate / 100);
        const firstPaymentPrincipal = calculations.financing.monthlyPayment - firstPaymentInterest;
        return [
            { name: 'Juros', value: firstPaymentInterest > 0 ? firstPaymentInterest : 0 },
            { name: 'Principal', value: firstPaymentPrincipal > 0 ? firstPaymentPrincipal : 0 },
        ];
    }, [assetValue, downPayment, financingReducer, monthlyRate, calculations.financing.monthlyPayment]);

    const termImpactData: TermImpactDataPoint[] = useMemo(() => {
        const financedAmount = assetValue - downPayment - financingReducer;
        const dataPoints: TermImpactDataPoint[] = [];
        const minInstallments = 12;
        const maxInstallments = 300;
        const step = Math.max(6, Math.floor((maxInstallments - minInstallments) / 50));

        for (let i = minInstallments; i <= maxInstallments; i += step) {
            const monthlyInterestRateValue = monthlyRate / 100;
            let monthlyPaymentFinancing = 0;
            if (monthlyInterestRateValue > 0) {
                 monthlyPaymentFinancing = financedAmount * (monthlyInterestRateValue * Math.pow(1 + monthlyInterestRateValue, i)) / (Math.pow(1 + monthlyInterestRateValue, i) - 1);
            } else {
                 monthlyPaymentFinancing = financedAmount / i;
            }
            const totalPaidFinancing = monthlyPaymentFinancing * i;
            const totalPaidConsortium = assetValue * (1 + adminFee / 100);

            dataPoints.push({
                installments: i,
                financingTotal: totalPaidFinancing + downPayment + financingReducer,
                consortiumTotal: totalPaidConsortium,
            });
        }
        return dataPoints;
    }, [assetValue, downPayment, financingReducer, monthlyRate, adminFee]);


    const animatedSavings = useAnimatedNumber(calculations.savings);
    const savingsPositive = calculations.savings >= 0;

    useEffect(() => {
        setAnimationKey(prevKey => prevKey + 1);
    }, [calculations.savings]);
    
    const chartData: ComparisonData[] = useMemo(() => {
        const totalOutOfPocketFinancing = calculations.financing.totalPaid + downPayment + financingReducer;
        const financingCost = totalOutOfPocketFinancing - assetValue;
        
        return [
            { name: 'Financiamento', principal: assetValue, cost: financingCost > 0 ? financingCost : 0, total: totalOutOfPocketFinancing },
            { name: 'Consórcio', principal: assetValue, cost: calculations.consortium.totalCost, total: calculations.consortium.totalPaid }
        ];
    }, [assetValue, downPayment, financingReducer, calculations]);


    const currentInputs: SimulationInput = {
        assetValue, installments, interestRate: annualRate, adminFee, downPayment, adjustmentRate, consortiumReducer, financingReducer
    };
    
    const handleSave = () => {
        saveSimulation(currentInputs, calculations);
        setSaveButtonText('Salvo!');
        setTimeout(() => setSaveButtonText('Salvar Simulação'), 2000);
    };
    
    const handleLoadSimulation = (sim: SavedSimulation) => {
        setAssetValue(sim.inputs.assetValue);
        setInstallments(sim.inputs.installments);
        handleAnnualRateChange(sim.inputs.interestRate);
        setAdminFee(sim.inputs.adminFee);
        setAdjustmentRate(sim.inputs.adjustmentRate || 0);
        
        setShowDownPayment(sim.inputs.downPayment > 0);
        setDownPayment(sim.inputs.downPayment || 0);
        
        setShowConsortiumReducer((sim.inputs.consortiumReducer || 0) > 0);
        setConsortiumReducer(sim.inputs.consortiumReducer || 0);
        
        setShowFinancingReducer((sim.inputs.financingReducer || 0) > 0);
        setFinancingReducer(sim.inputs.financingReducer || 0);
    };
    
    const handleSelectForComparison = (id: string) => {
        setSimsToCompare(prev => {
            if (prev.includes(id)) {
                return prev.filter(item => item !== id);
            }
            if (prev.length < 2) {
                return [...prev, id];
            }
            return prev;
        });
    };
    
    const comparisonSims = useMemo(() => {
        if (simsToCompare.length !== 2) return null;
        const sim1 = history.find(h => h.id === simsToCompare[0]);
        const sim2 = history.find(h => h.id === simsToCompare[1]);
        if (!sim1 || !sim2) return null;
        return { sim1, sim2 };
    }, [simsToCompare, history]);

    return (
        <div className="min-h-screen bg-gray-950 text-gray-200 p-4 sm:p-6 lg:p-8">
            <header className="text-center mb-12 animate-fade-in-up">
                <h1 className="text-4xl md:text-5xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-green-300 via-emerald-400 to-teal-500 tracking-tight">
                    Consórcio é Poder de Compra Inteligente
                </h1>
                <p className="mt-4 text-lg text-gray-300 max-w-3xl mx-auto">
                    Abandone os juros abusivos. Descubra com esta ferramenta como o consórcio acelera suas conquistas e protege seu dinheiro.
                </p>
            </header>

            <main className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
                <div className="lg:col-span-1 space-y-8 print-hide">
                    
                     <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-6 rounded-xl shadow-2xl space-y-6">
                        <InputSlider
                          label="Valor do Bem (Crédito)"
                          value={assetValue}
                          onChange={(e) => setAssetValue(Number(e.target.value))}
                          min={10000}
                          max={1000000}
                          step={1000}
                          unit="R$"
                        />
                        <div className="flex gap-2 justify-center">
                            <button onClick={handlePresetCar} className="flex-1 text-sm py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center gap-2"><IconCar className="w-5 h-5"/> Carro</button>
                            <button onClick={handlePresetHouse} className="flex-1 text-sm py-2 px-3 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center gap-2"><IconHouse className="w-5 h-5"/> Imóvel</button>
                        </div>
                    </div>

                    <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-6 rounded-xl shadow-2xl space-y-6">
                        <div className="border-t-2 border-green-500/30 pt-6 space-y-6">
                            <h3 className="text-xl font-bold text-green-300">Simule seu Consórcio</h3>
                            <p className="text-sm text-gray-400 -mt-4">O plano sem juros para sua meta.</p>
                             <InputSlider
                                label="Prazo do Consórcio"
                                value={installments}
                                onChange={(e) => setInstallments(Number(e.target.value))}
                                min={12}
                                max={300}
                                step={1}
                                unit="meses"
                                tooltip="Número total de meses para pagar o consórcio."
                            />
                            <InputSlider
                                label="Taxa de Admin. Total"
                                value={adminFee}
                                onChange={(e) => setAdminFee(Number(e.target.value))}
                                min={5}
                                max={30}
                                step={0.5}
                                unit="%"
                                tooltip="Percentual total pago à administradora sobre o valor do crédito durante todo o plano."
                            />
                            <div>
                               <div className="flex items-center justify-between mb-3">
                                   <label className="text-sm font-medium text-gray-400">Quer reduzir as parcelas?</label>
                                   <button onClick={() => setShowConsortiumReducer(!showConsortiumReducer)} className="text-sm text-emerald-400 hover:text-emerald-300 font-semibold">{showConsortiumReducer ? 'Remover' : 'Adicionar Redutor'}</button>
                               </div>
                                {showConsortiumReducer && (
                                    <InputSlider
                                        label="Valor do Redutor (Lance)"
                                        value={consortiumReducer}
                                        onChange={(e) => setConsortiumReducer(Number(e.target.value))}
                                        min={0}
                                        max={assetValue}
                                        step={500}
                                        unit="R$"
                                        tooltip="Use parte do crédito (lance) ou recursos próprios para diminuir o valor das parcelas mensais."
                                    />
                                )}
                            </div>
                        </div>

                        <div className="border-t-2 border-red-500/30 pt-6 space-y-6">
                             <h3 className="text-xl font-bold text-red-400">Compare com o Financiamento</h3>
                            <p className="text-sm text-gray-400 -mt-4">Entenda o custo real dos juros.</p>
                             <div>
                                <InputSlider
                                    label="Taxa de Juros Anual (CET)"
                                    value={annualRate}
                                    onChange={(e) => handleAnnualRateChange(Number(e.target.value))}
                                    min={5}
                                    max={50}
                                    step={0.1}
                                    unit="%"
                                    tooltip="Custo Efetivo Total (CET) anual do financiamento. Inclui juros, taxas e seguros."
                                />
                                <button onClick={handleFetchAverages} className="mt-3 w-full text-sm py-2 px-3 bg-gray-700/80 hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center">
                                    <IconWand /> Usar Médias de Mercado
                                </button>
                            </div>

                            <div>
                                <InputSlider
                                    label="Taxa de Reajuste Anual (TR/IPCA)"
                                    value={adjustmentRate}
                                    onChange={(e) => setAdjustmentRate(Number(e.target.value))}
                                    min={0}
                                    max={20}
                                    step={0.1}
                                    unit="%"
                                    tooltip="Taxa que corrige o saldo devedor anualmente, comum em financiamentos longos. Aumenta o custo total."
                                />
                                 <div className="mt-3 flex gap-2 justify-center">
                                    <button onClick={() => fetchIndex('TR')} disabled={!!isFetchingIndex} className="flex-1 text-xs py-2 px-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50">
                                        {isFetchingIndex === 'TR' ? <IconSpinner/> : 'Buscar TR Atual'}
                                    </button>
                                    <button onClick={() => fetchIndex('IPCA')} disabled={!!isFetchingIndex} className="flex-1 text-xs py-2 px-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center disabled:opacity-50">
                                        {isFetchingIndex === 'IPCA' ? <IconSpinner/> : 'Buscar IPCA (12m)'}
                                    </button>
                                </div>
                                {fetchError && <p className="text-xs text-red-400 text-center mt-2">{fetchError}</p>}
                            </div>

                             <div>
                               <div className="flex items-center justify-between mb-3">
                                   <label className="text-sm font-medium text-gray-400">Amortizar saldo devedor?</label>
                                   <button onClick={() => setShowFinancingReducer(!showFinancingReducer)} className="text-sm text-emerald-400 hover:text-emerald-300 font-semibold">{showFinancingReducer ? 'Remover' : 'Adicionar Redutor'}</button>
                               </div>
                                {showFinancingReducer && (
                                    <InputSlider
                                        label="Valor do Redutor"
                                        value={financingReducer}
                                        onChange={(e) => setFinancingReducer(Number(e.target.value))}
                                        min={0}
                                        max={assetValue - downPayment}
                                        step={500}
                                        unit="R$"
                                        tooltip="Valor para amortizar o saldo devedor e reduzir o valor das parcelas. Soma-se à entrada."
                                    />
                                )}
                            </div>

                            <div>
                               <div className="flex items-center justify-between mb-3">
                                   <label className="text-sm font-medium text-gray-400">Deseja dar uma entrada?</label>
                                   <button onClick={() => setShowDownPayment(!showDownPayment)} className="text-sm text-emerald-400 hover:text-emerald-300 font-semibold">{showDownPayment ? 'Remover Entrada' : 'Adicionar Entrada'}</button>
                               </div>
                                {showDownPayment && (
                                    <InputSlider
                                        label="Valor da Entrada"
                                        value={downPayment}
                                        onChange={(e) => setDownPayment(Number(e.target.value))}
                                        min={0}
                                        max={assetValue}
                                        step={500}
                                        unit="R$"
                                        tooltip="Valor pago no início do financiamento, que reduz o montante a ser financiado."
                                    />
                                )}
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-4">
                        <button onClick={handleSave} className="flex-1 text-lg font-bold py-3 px-4 bg-emerald-600 hover:bg-emerald-500 rounded-lg transition-all duration-300 shadow-lg hover:shadow-emerald-500/40 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed">
                             <IconSave /> {saveButtonText}
                        </button>
                        <button onClick={handleResetSimulation} className="sm:w-auto text-lg font-bold py-3 px-5 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors flex items-center justify-center" title="Limpar Simulação">
                             <IconRefresh /> Limpar
                        </button>
                    </div>
                     <button onClick={() => window.print()} className="w-full font-semibold py-2 px-4 bg-gray-800/70 hover:bg-gray-700/90 rounded-lg transition-colors print-hide">
                        Imprimir / Salvar PDF
                    </button>

                </div>

                <div className="lg:col-span-2 space-y-8">
                    <div key={animationKey} className={`p-6 rounded-xl shadow-2xl transition-all duration-500 flex items-center space-x-6 ${savingsPositive ? 'bg-gradient-to-br from-green-900/60 to-gray-900/50 border-2 border-green-500/80 shadow-[0_0_30px_rgba(52,211,153,0.4)] animate-pop-in-highlight' : 'bg-gradient-to-br from-yellow-900/60 to-gray-900/50 border-2 border-yellow-500/80'}`}>
                        {savingsPositive ? <IconShieldCheck /> : <IconAlertTriangle />}
                        <div>
                            <h2 className={`text-2xl font-bold ${savingsPositive ? 'text-green-200 animate-text-highlight' : 'text-yellow-200'}`}>
                                Dinheiro que Fica no SEU Bolso
                            </h2>
                            <p className="mt-1 text-4xl sm:text-5xl font-extrabold tracking-tight text-white">
                                {formatCurrency(Math.abs(animatedSavings))}
                            </p>
                            <p className={`mt-2 ${savingsPositive ? 'text-green-300' : 'text-yellow-300'}`}>
                                {savingsPositive ? `Parabéns! Essa é a sua economia ao escolher o consórcio em vez do financiamento.` : `Atenção! Com o financiamento, você pagaria este valor a mais em juros.`}
                            </p>
                        </div>
                    </div>

                    <div className="bg-gray-900/50 backdrop-blur-lg border border-gray-700/60 p-6 rounded-xl shadow-2xl">
                        <h3 className="text-2xl font-bold text-center text-gray-200 mb-6">Por que o Consórcio é a Melhor Escolha?</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
                            <div className="flex flex-col items-center p-4 bg-gray-800/50 rounded-lg">
                                <div className="p-3 bg-emerald-900/50 rounded-full mb-3"><IconNoInterest className="h-8 w-8 text-emerald-300" /></div>
                                <h4 className="font-semibold text-white mb-1">Zero Juros</h4>
                                <p className="text-sm text-gray-400">Seu dinheiro vai direto para a sua conquista, não para o bolso do banco.</p>
                            </div>
                            <div className="flex flex-col items-center p-4 bg-gray-800/50 rounded-lg">
                                <div className="p-3 bg-emerald-900/50 rounded-full mb-3"><IconCash className="h-8 w-8 text-emerald-300" /></div>
                                <h4 className="font-semibold text-white mb-1">Poder de Compra</h4>
                                <p className="text-sm text-gray-400">Com a carta de crédito, você negocia descontos como se pagasse à vista.</p>
                            </div>
                             <div className="flex flex-col items-center p-4 bg-gray-800/50 rounded-lg">
                                <div className="p-3 bg-emerald-900/50 rounded-full mb-3"><IconPiggyBank className="h-8 w-8 text-emerald-300" /></div>
                                <h4 className="font-semibold text-white mb-1">Planejamento Seguro</h4>
                                <p className="text-sm text-gray-400">Uma forma disciplinada de poupar e garantir seu sonho sem dívidas.</p>
                            </div>
                        </div>
                    </div>

                    <div className="flex flex-col md:flex-row gap-8">
                        <ComparisonCard
                            title="Consórcio Planejado: A Escolha Inteligente"
                            monthlyPayment={calculations.consortium.monthlyPayment}
                            totalPaid={calculations.consortium.totalPaid}
                            totalCost={calculations.consortium.totalCost}
                            costLabel="Taxa de Admin. (Seu Investimento)"
                            paymentLabel="Valor da Parcela"
                            isConsortium
                        />
                        <ComparisonCard
                            title="Financiamento: O Custo do Atalho"
                            monthlyPayment={calculations.financing.monthlyPayment}
                            totalPaid={calculations.financing.totalPaid + downPayment + financingReducer}
                            totalCost={calculations.financing.totalCost}
                            costLabel="Total em Juros (Dinheiro Perdido)"
                            paymentLabel={calculations.financing.paymentLabel}
                        />
                    </div>
                    
                     <ResultsChart data={chartData} title="Gráfico da Economia: Veja a Diferença" subtitle="Comparando o valor total pago em cada modalidade."/>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <AmortizationChart data={amortizationData} monthlyPayment={calculations.financing.monthlyPayment} />
                        <TermImpactChart data={termImpactData} currentInstallments={installments} />
                    </div>
                    <div className="mt-12 text-center print-hide">
                         <a href="#" className="inline-block text-xl font-bold py-4 px-8 bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 rounded-lg transition-all duration-300 shadow-lg hover:shadow-emerald-500/40 transform hover:-translate-y-1">
                            Quero Realizar meu Sonho com Consórcio!
                        </a>
                    </div>
                </div>
                
                <div className="lg:col-span-3">
                    {comparisonSims && (
                        <ComparisonView 
                            sim1={comparisonSims.sim1} 
                            sim2={comparisonSims.sim2} 
                            onClose={() => setSimsToCompare([])} 
                        />
                    )}
                    <HistoryPanel 
                        history={history}
                        onLoad={handleLoadSimulation}
                        onDelete={deleteSimulation}
                        onSelect={handleSelectForComparison}
                        selectedIds={simsToCompare}
                    />
                </div>
            </main>
            
            <footer className="text-center mt-12 py-6 border-t border-gray-800 text-gray-500 text-sm print-hide">
                <p>&copy; {new Date().getFullYear()} Comparador Inteligente de Consórcio. Todos os direitos reservados.</p>
                <p className="mt-1">Os valores são apenas uma simulação e podem variar.</p>
            </footer>
        </div>
    );
};

export default App;