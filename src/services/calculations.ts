// Services for future backend API integration
// Currently these use local calculations, but can be swapped for API calls

import * as calculations from './calculations';
import type {
  SIPInput,
  SIPResult,
  LoanInput,
  LoanResult,
  InflationInput,
  InflationResult,
  RetirementInput,
  RetirementResult,
  GoalPlannerInput,
  GoalPlannerResult,
} from '../types';

// Base API URL for future backend integration
const API_BASE_URL = import.meta.env.VITE_API_URL || '/api';

// Generic fetch wrapper for future API calls
async function apiCall<T>(endpoint: string, data: unknown): Promise<T> {
  // For now, use local calculations
  // In the future, this would be:
  // const response = await fetch(`${API_BASE_URL}${endpoint}`, {...});
  // return response.json();

  throw new Error('API not implemented - using local calculations');
}

// SIP Calculator Service
export const sipService = {
  calculate(input: SIPInput): SIPResult {
    return calculations.calculateSIP(input);
  },

  async calculateRemote(input: SIPInput): Promise<SIPResult> {
    try {
      return await apiCall<SIPResult>('/sip/calculate', input);
    } catch {
      return this.calculate(input);
    }
  },
};

// Loan Calculator Service
export const loanService = {
  calculate(input: LoanInput): LoanResult {
    return calculations.calculateEMI(input);
  },

  async calculateRemote(input: LoanInput): Promise<LoanResult> {
    try {
      return await apiCall<LoanResult>('/loan/calculate', input);
    } catch {
      return this.calculate(input);
    }
  },
};

// Inflation Calculator Service
export const inflationService = {
  calculate(input: InflationInput): InflationResult {
    return calculations.calculateInflation(input);
  },

  async calculateRemote(input: InflationInput): Promise<InflationResult> {
    try {
      return await apiCall<InflationResult>('/inflation/calculate', input);
    } catch {
      return this.calculate(input);
    }
  },
};

// Retirement Calculator Service
export const retirementService = {
  calculate(input: RetirementInput): RetirementResult {
    return calculations.calculateRetirement(input);
  },

  async calculateRemote(input: RetirementInput): Promise<RetirementResult> {
    try {
      return await apiCall<RetirementResult>('/retirement/calculate', input);
    } catch {
      return this.calculate(input);
    }
  },
};

// Goal Planner Service
export const goalService = {
  calculate(input: GoalPlannerInput): GoalPlannerResult {
    return calculations.calculateGoalPlan(input);
  },

  async calculateRemote(input: GoalPlannerInput): Promise<GoalPlannerResult> {
    try {
      return await apiCall<GoalPlannerResult>('/goal/calculate', input);
    } catch {
      return this.calculate(input);
    }
  },
};
