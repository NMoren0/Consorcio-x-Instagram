
export interface ComparisonData {
  name: string;
  principal: number;
  cost: number;
  total: number;
}

export interface SimulationInput {
  assetValue: number;
  installments: number;
  interestRate: number; // Annual interest rate
  adminFee: number;
  downPayment: number;
  adjustmentRate: number; // Annual adjustment rate (TR, IPCA)
  consortiumReducer: number;
  financingReducer: number;
}

export interface CalculationResult {
  financing: {
    monthlyPayment: number;
    totalPaid: number;
    totalCost: number;
    paymentLabel: string;
  };
  consortium: {
    monthlyPayment: number;
    totalPaid: number;
    totalCost: number;
  };
  savings: number;
}

export interface SavedSimulation {
  id: string;
  timestamp: number;
  name: string;
  inputs: SimulationInput;
  results: CalculationResult;
}

export interface TermImpactDataPoint {
  installments: number;
  financingTotal: number;
  consortiumTotal: number;
}