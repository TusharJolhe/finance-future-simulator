import type {
  SIPInput, SIPResult, YearWiseData,
  LoanInput, LoanResult, AmortizationEntry,
  InflationInput, InflationResult, InflationYearData,
  RetirementInput, RetirementResult, RetirementYearData,
  GoalPlannerInput, GoalPlannerResult,
} from '../types';

export function calculateSIP(input: SIPInput): SIPResult {
  const { monthlyInvestment, expectedReturn, duration } = input;
  const monthlyRate = expectedReturn / 12 / 100;
  const months = duration * 12;
  const futureValue = monthlyInvestment * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  const totalInvested = monthlyInvestment * months;
  const wealthGained = futureValue - totalInvested;

  const yearWiseData: YearWiseData[] = [];
  let cumulativeInvested = 0;
  let cumulativeValue = 0;

  for (let year = 1; year <= duration; year++) {
    for (let m = 0; m < 12; m++) {
      cumulativeInvested += monthlyInvestment;
      cumulativeValue = cumulativeValue * (1 + monthlyRate) + monthlyInvestment;
    }
    yearWiseData.push({
      year,
      invested: Math.round(cumulativeInvested),
      value: Math.round(cumulativeValue),
      gain: Math.round(cumulativeValue - cumulativeInvested),
    });
  }

  return {
    totalInvested: Math.round(totalInvested),
    wealthGained: Math.round(wealthGained),
    finalValue: Math.round(futureValue),
    yearWiseData,
  };
}

export function calculateEMI(input: LoanInput): LoanResult {
  const { principal, interestRate, tenure } = input;
  const monthlyRate = interestRate / 12 / 100;
  const emi = principal * monthlyRate * Math.pow(1 + monthlyRate, tenure) / (Math.pow(1 + monthlyRate, tenure) - 1);
  const totalRepayment = emi * tenure;
  const totalInterest = totalRepayment - principal;

  const amortizationSchedule: AmortizationEntry[] = [];
  let balance = principal;

  for (let month = 1; month <= tenure; month++) {
    const interest = balance * monthlyRate;
    const principalPaid = emi - interest;
    balance -= principalPaid;
    amortizationSchedule.push({
      month,
      emi: Math.round(emi),
      principal: Math.round(principalPaid),
      interest: Math.round(interest),
      balance: Math.max(0, Math.round(balance)),
    });
  }

  return {
    emi: Math.round(emi),
    totalRepayment: Math.round(totalRepayment),
    totalInterest: Math.round(totalInterest),
    amortizationSchedule,
  };
}

export function calculateInflation(input: InflationInput): InflationResult {
  const { currentAmount, inflationRate, years } = input;
  const futureValue = currentAmount * Math.pow(1 + inflationRate / 100, years);
  const purchasingPower = currentAmount / Math.pow(1 + inflationRate / 100, years);
  const valueErosion = currentAmount - purchasingPower;

  const yearWiseData: InflationYearData[] = [];
  for (let year = 0; year <= years; year++) {
    yearWiseData.push({
      year,
      value: Math.round(currentAmount * Math.pow(1 + inflationRate / 100, year)),
      purchasingPower: Math.round(currentAmount / Math.pow(1 + inflationRate / 100, year)),
    });
  }

  return {
    futureValue: Math.round(futureValue),
    purchasingPower: Math.round(purchasingPower),
    valueErosion: Math.round(valueErosion),
    yearWiseData,
  };
}

export function calculateRetirement(input: RetirementInput): RetirementResult {
  const { currentAge, retirementAge, monthlySavings, expectedReturn, currentCorpus = 0 } = input;
  const yearsToRetirement = retirementAge - currentAge;
  const months = yearsToRetirement * 12;
  const monthlyRate = expectedReturn / 12 / 100;

  const fvOfSavings = monthlySavings * (((Math.pow(1 + monthlyRate, months) - 1) / monthlyRate) * (1 + monthlyRate));
  const fvOfCorpus = currentCorpus * Math.pow(1 + monthlyRate, months);
  const retirementCorpus = fvOfSavings + fvOfCorpus;
  const totalInvested = monthlySavings * months + currentCorpus;
  const wealthGained = retirementCorpus - totalInvested;
  const readinessScore = Math.min(100, Math.round((retirementCorpus / (retirementCorpus * 0.04 * 25)) * 100));

  const yearWiseData: RetirementYearData[] = [];
  let cumulativeInvested = currentCorpus;
  let cumulativeValue = currentCorpus;

  for (let year = 1; year <= yearsToRetirement; year++) {
    for (let m = 0; m < 12; m++) {
      cumulativeInvested += monthlySavings;
      cumulativeValue = cumulativeValue * (1 + monthlyRate) + monthlySavings;
    }
    yearWiseData.push({
      year: currentAge + year,
      age: currentAge + year,
      invested: Math.round(cumulativeInvested),
      value: Math.round(cumulativeValue),
    });
  }

  return {
    retirementCorpus: Math.round(retirementCorpus),
    totalInvested: Math.round(totalInvested),
    wealthGained: Math.round(wealthGained),
    yearsToRetirement,
    readinessScore,
    yearWiseData,
  };
}

export function calculateGoalPlan(input: GoalPlannerInput): GoalPlannerResult {
  const { targetAmount, timeHorizon, expectedReturn, currentCorpus = 0 } = input;
  const monthlyRate = expectedReturn / 12 / 100;
  const fvOfCurrentCorpus = currentCorpus * Math.pow(1 + monthlyRate, timeHorizon);
  const remainingNeeded = targetAmount - fvOfCurrentCorpus;

  let monthlyInvestment = 0;
  if (remainingNeeded > 0) {
    monthlyInvestment = remainingNeeded / (((Math.pow(1 + monthlyRate, timeHorizon) - 1) / monthlyRate) * (1 + monthlyRate));
  }

  const totalInvested = monthlyInvestment * timeHorizon + currentCorpus;
  const wealthGained = targetAmount - totalInvested;
  const progressPercentage = currentCorpus > 0 ? Math.round((currentCorpus / targetAmount) * 100) : 0;

  return {
    monthlyInvestment: Math.round(monthlyInvestment),
    totalInvested: Math.round(totalInvested),
    wealthGained: Math.round(wealthGained),
    progressPercentage,
  };
}
