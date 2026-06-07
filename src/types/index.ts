// Currency types
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'INR' | 'JPY' | 'CAD' | 'AUD';

export interface Currency {
  code: CurrencyCode;
  symbol: string;
  name: string;
  rate: number;
}

// SIP Investment types
export interface SIPInput {
  monthlyInvestment: number;
  expectedReturn: number;
  duration: number;
}

export interface SIPResult {
  totalInvested: number;
  wealthGained: number;
  finalValue: number;
  yearWiseData: YearWiseData[];
}

export interface YearWiseData {
  year: number;
  invested: number;
  value: number;
  gain: number;
}

// Loan types
export interface LoanInput {
  principal: number;
  interestRate: number;
  tenure: number;
}

export interface LoanResult {
  emi: number;
  totalRepayment: number;
  totalInterest: number;
  amortizationSchedule: AmortizationEntry[];
}

export interface AmortizationEntry {
  month: number;
  emi: number;
  principal: number;
  interest: number;
  balance: number;
}

// Inflation types
export interface InflationInput {
  currentAmount: number;
  inflationRate: number;
  years: number;
}

export interface InflationResult {
  futureValue: number;
  purchasingPower: number;
  valueErosion: number;
  yearWiseData: InflationYearData[];
}

export interface InflationYearData {
  year: number;
  value: number;
  purchasingPower: number;
}

// Retirement types
export interface RetirementInput {
  currentAge: number;
  retirementAge: number;
  monthlySavings: number;
  expectedReturn: number;
  currentCorpus?: number;
}

export interface RetirementResult {
  retirementCorpus: number;
  totalInvested: number;
  wealthGained: number;
  yearsToRetirement: number;
  readinessScore: number;
  yearWiseData: RetirementYearData[];
}

export interface RetirementYearData {
  year: number;
  age: number;
  invested: number;
  value: number;
}

// Goal Planner types
export type GoalType = 'house' | 'car' | 'education' | 'vacation' | 'emergency_fund' | 'custom';

export interface FinancialGoal {
  id: string;
  name: string;
  type: GoalType;
  targetAmount: number;
  currentAmount: number;
  targetDate: string;
  expectedReturn: number;
  monthlyContribution: number;
  createdAt: string;
  updatedAt: string;
}

export interface GoalPlannerInput {
  targetAmount: number;
  timeHorizon: number;
  expectedReturn: number;
  currentCorpus?: number;
}

export interface GoalPlannerResult {
  monthlyInvestment: number;
  totalInvested: number;
  wealthGained: number;
  progressPercentage: number;
}

// Theme types
export type Theme = 'light' | 'dark';

// Storage types
export interface StorageData {
  goals: FinancialGoal[];
  preferences: UserPreferences;
}

export interface UserPreferences {
  currency: CurrencyCode;
  theme: Theme;
}
