import { useState, useCallback, useMemo } from 'react';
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
import {
  calculateSIP,
  calculateEMI,
  calculateInflation,
  calculateRetirement,
  calculateGoalPlan,
} from '../utils/calculations';

export function useSIPCalculator(initialInput: SIPInput) {
  const [input, setInput] = useState<SIPInput>(initialInput);

  const result = useMemo<SIPResult>(() => calculateSIP(input), [input]);

  const updateInput = useCallback((updates: Partial<SIPInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetInput = useCallback(() => {
    setInput(initialInput);
  }, [initialInput]);

  return { input, result, updateInput, resetInput };
}

export function useLoanCalculator(initialInput: LoanInput) {
  const [input, setInput] = useState<LoanInput>(initialInput);

  const result = useMemo<LoanResult>(() => calculateEMI(input), [input]);

  const updateInput = useCallback((updates: Partial<LoanInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetInput = useCallback(() => {
    setInput(initialInput);
  }, [initialInput]);

  return { input, result, updateInput, resetInput };
}

export function useInflationCalculator(initialInput: InflationInput) {
  const [input, setInput] = useState<InflationInput>(initialInput);

  const result = useMemo<InflationResult>(() => calculateInflation(input), [input]);

  const updateInput = useCallback((updates: Partial<InflationInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetInput = useCallback(() => {
    setInput(initialInput);
  }, [initialInput]);

  return { input, result, updateInput, resetInput };
}

export function useRetirementCalculator(initialInput: RetirementInput) {
  const [input, setInput] = useState<RetirementInput>(initialInput);

  const result = useMemo<RetirementResult>(() => calculateRetirement(input), [input]);

  const updateInput = useCallback((updates: Partial<RetirementInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetInput = useCallback(() => {
    setInput(initialInput);
  }, [initialInput]);

  return { input, result, updateInput, resetInput };
}

export function useGoalCalculator(initialInput: GoalPlannerInput) {
  const [input, setInput] = useState<GoalPlannerInput>(initialInput);

  const result = useMemo<GoalPlannerResult>(() => calculateGoalPlan(input), [input]);

  const updateInput = useCallback((updates: Partial<GoalPlannerInput>) => {
    setInput((prev) => ({ ...prev, ...updates }));
  }, []);

  const resetInput = useCallback(() => {
    setInput(initialInput);
  }, [initialInput]);

  return { input, result, updateInput, resetInput };
}

// What-If Scenario Engine Hook
export function useWhatIfScenarios() {
  const [scenarios, setScenarios] = useState<
    Record<string, SIPInput | LoanInput | InflationInput | RetirementInput>
  >({});

  const saveScenario = useCallback(
    (id: string, input: SIPInput | LoanInput | InflationInput | RetirementInput) => {
      setScenarios((prev) => ({ ...prev, [id]: input }));
    },
    []
  );

  const getScenario = useCallback(
    (id: string) => scenarios[id],
    [scenarios]
  );

  const deleteScenario = useCallback((id: string) => {
    setScenarios((prev) => {
      const { [id]: _, ...rest } = prev;
      return rest;
    });
  }, []);

  const compareScenarios = useCallback(
    (ids: string[]) => {
      return ids.map((id) => ({ id, input: scenarios[id] }));
    },
    [scenarios]
  );

  return {
    scenarios,
    saveScenario,
    getScenario,
    deleteScenario,
    compareScenarios,
  };
}
