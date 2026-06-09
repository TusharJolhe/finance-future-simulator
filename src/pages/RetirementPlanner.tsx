import { useState } from 'react';
import { PiggyBank, TrendingUp, AlertCircle, RotateCcw, Calendar, Target } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button, Slider, Input } from '../components/ui';
import { GrowthChart } from '../components/charts';
import { useCurrency } from '../hooks';
import { formatCurrency, getCurrencySymbol } from '../utils/currency';
import { calculateRetirement } from '../utils/calculations';

export function RetirementPlanner() {
  const { currency } = useCurrency();
  const [currentAge, setCurrentAge] = useState(30);
  const [retirementAge, setRetirementAge] = useState(60);
  const [monthlySavings, setMonthlySavings] = useState(500);
  const [expectedReturn, setExpectedReturn] = useState(10);
  const [currentCorpus, setCurrentCorpus] = useState(0);

  const result = calculateRetirement({ currentAge, retirementAge, monthlySavings, expectedReturn, currentCorpus });

  const readinessColor = result.readinessScore >= 70 ? 'text-green-600' : result.readinessScore >= 40 ? 'text-amber-600' : 'text-red-600';
  const readinessBg = result.readinessScore >= 70 ? 'bg-green-100 dark:bg-green-900/30' : result.readinessScore >= 40 ? 'bg-amber-100 dark:bg-amber-900/30' : 'bg-red-100 dark:bg-red-900/30';
  const readinessBar = result.readinessScore >= 70 ? 'bg-green-500' : result.readinessScore >= 40 ? 'bg-amber-500' : 'bg-red-500';

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-purple-100 dark:bg-purple-900/30 rounded-lg text-purple-600 dark:text-purple-400">
            <PiggyBank className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Retirement Planner</h1>
            <p className="text-gray-600 dark:text-gray-400">Plan for a financially secure retirement</p>
          </div>
        </div>
        <Button variant="outline" onClick={() => { setCurrentAge(30); setRetirementAge(60); setMonthlySavings(500); setExpectedReturn(10); setCurrentCorpus(0); }}>
          <RotateCcw className="w-4 h-4" /> Reset
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Retirement Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Slider label="Current Age" value={currentAge} onChange={setCurrentAge} min={18} max={65} step={1} unit=" years" inputSuffix="yrs" />
            <Slider label="Retirement Age" value={retirementAge} onChange={setRetirementAge} min={45} max={75} step={1} unit=" years" inputSuffix="yrs" />
            <Slider label="Monthly Savings" value={monthlySavings} onChange={setMonthlySavings} min={50} max={50000} step={50} formatValue={(v) => formatCurrency(v, currency)} inputPrefix={getCurrencySymbol(currency)} />
            <Slider label="Expected Annual Return" value={expectedReturn} onChange={setExpectedReturn} min={4} max={18} step={0.5} unit="%" inputSuffix="%" decimals={1} />
            <Input label="Current Corpus (Optional)" type="number" value={currentCorpus || ''} onChange={(e) => setCurrentCorpus(Number(e.target.value) || 0)} placeholder="Enter current savings" />
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <div className="flex items-center gap-2 mb-2"><Calendar className="w-4 h-4 text-gray-500" /><span className="text-sm text-gray-600 dark:text-gray-400">Time to Retirement</span></div>
              <p className="text-xl font-bold text-gray-900 dark:text-white">{result.yearsToRetirement} years</p>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gradient-to-r from-purple-600 to-purple-700 dark:from-purple-700 dark:to-purple-800 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/20 rounded-xl"><PiggyBank className="w-8 h-8" /></div>
                <div>
                  <p className="text-purple-100">Projected Retirement Corpus</p>
                  <p className="text-4xl font-bold">{formatCurrency(result.retirementCorpus, currency)}</p>
                  <p className="text-purple-200 mt-1">At age {retirementAge} with {expectedReturn}% annual returns</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className={readinessBg}>
            <CardContent>
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-full ${readinessBg}`}>
                  {result.readinessScore >= 70 ? <Target className="w-6 h-6 text-green-600" /> : <AlertCircle className="w-6 h-6 text-amber-600" />}
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900 dark:text-white">Retirement Readiness Score</h4>
                    <span className={`text-2xl font-bold ${readinessColor}`}>{result.readinessScore}%</span>
                  </div>
                  <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-3">
                    <div className={`h-3 rounded-full transition-all duration-500 ${readinessBar}`} style={{ width: `${Math.min(100, result.readinessScore)}%` }} />
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
                    {result.readinessScore >= 70 ? 'Great progress! You\'re on track for a comfortable retirement.' : result.readinessScore >= 40 ? 'Good start! Consider increasing your monthly savings.' : 'Consider increasing contributions or exploring higher-return investments.'}
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Card>
              <CardContent className="pt-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Invested</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(result.totalInvested, currency)}</p>
                <p className="text-xs text-gray-500 mt-1">{formatCurrency(monthlySavings, currency)}/month for {result.yearsToRetirement} years</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10">
              <CardContent className="pt-4">
                <p className="text-sm text-green-600 dark:text-green-400 mb-1">Wealth Gained</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-400">{formatCurrency(result.wealthGained, currency)}</p>
                <p className="text-xs text-green-600 dark:text-green-500 mt-1">{((result.wealthGained / result.totalInvested) * 100).toFixed(0)}% total returns</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><TrendingUp className="w-5 h-5 text-purple-600" /> Retirement Corpus Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <GrowthChart data={result.yearWiseData.map((d) => ({ year: d.year - currentAge, invested: d.invested, value: d.value, gain: d.value - d.invested }))} currency={currency} type="area" />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
