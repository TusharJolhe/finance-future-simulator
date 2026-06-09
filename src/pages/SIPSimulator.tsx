import { useState } from 'react';
import { TrendingUp, Table, BarChart3, RotateCcw } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button, Slider } from '../components/ui';
import { GrowthChart } from '../components/charts';
import { useCurrency } from '../hooks';
import { formatCurrency, getCurrencySymbol } from '../utils/currency';
import { calculateSIP } from '../utils/calculations';

export function SIPSimulator() {
  const { currency } = useCurrency();
  const [monthlyInvestment, setMonthlyInvestment] = useState(1000);
  const [expectedReturn, setExpectedReturn] = useState(12);
  const [duration, setDuration] = useState(10);

  const result = calculateSIP({ monthlyInvestment, expectedReturn, duration });

  const handleReset = () => {
    setMonthlyInvestment(1000);
    setExpectedReturn(12);
    setDuration(10);
  };

  const gainPercentage = ((result.wealthGained / result.totalInvested) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
            <TrendingUp className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">SIP Investment Simulator</h1>
            <p className="text-gray-600 dark:text-gray-400">Plan your systematic investment journey</p>
          </div>
        </div>
        <Button variant="outline" onClick={handleReset}>
          <RotateCcw className="w-4 h-4" /> Reset
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Investment Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Slider label="Monthly Investment" value={monthlyInvestment} onChange={setMonthlyInvestment} min={100} max={100000} step={100} formatValue={(v) => formatCurrency(v, currency)} inputPrefix={getCurrencySymbol(currency)} />
            <Slider label="Expected Annual Return" value={expectedReturn} onChange={setExpectedReturn} min={1} max={30} step={0.5} unit="%" inputSuffix="%" decimals={1} />
            <Slider label="Investment Duration" value={duration} onChange={setDuration} min={1} max={40} step={1} unit=" years" inputSuffix="yrs" />
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
              <CardContent className="pt-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Invested</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(result.totalInvested, currency)}</p>
                <p className="text-xs text-gray-500 mt-1">{monthlyInvestment} x {duration * 12} months</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10">
              <CardContent className="pt-4">
                <p className="text-sm text-green-600 dark:text-green-400 mb-1">Wealth Gained</p>
                <p className="text-2xl font-bold text-green-700 dark:text-green-400">{formatCurrency(result.wealthGained, currency)}</p>
                <p className="text-xs text-green-600 dark:text-green-500 mt-1">+{gainPercentage}% returns</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/30 dark:to-blue-900/10">
              <CardContent className="pt-4">
                <p className="text-sm text-blue-600 dark:text-blue-400 mb-1">Final Value</p>
                <p className="text-2xl font-bold text-blue-700 dark:text-blue-400">{formatCurrency(result.finalValue, currency)}</p>
                <p className="text-xs text-blue-600 dark:text-blue-500 mt-1">After {duration} years</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-600" /> Investment Growth</CardTitle>
            </CardHeader>
            <CardContent>
              <GrowthChart data={result.yearWiseData} currency={currency} type="area" />
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Table className="w-5 h-5 text-blue-600" /> Year-wise Breakdown</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-gray-200 dark:border-gray-700">
                      <th className="text-left py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Year</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Invested</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Value</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Gain</th>
                      <th className="text-right py-3 px-4 font-medium text-gray-600 dark:text-gray-400">Return %</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.yearWiseData.map((data) => (
                      <tr key={data.year} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50">
                        <td className="py-3 px-4 font-medium text-gray-900 dark:text-white">Year {data.year}</td>
                        <td className="py-3 px-4 text-right text-gray-600 dark:text-gray-400">{formatCurrency(data.invested, currency)}</td>
                        <td className="py-3 px-4 text-right font-medium text-gray-900 dark:text-white">{formatCurrency(data.value, currency)}</td>
                        <td className="py-3 px-4 text-right text-green-600 dark:text-green-400">+{formatCurrency(data.gain, currency)}</td>
                        <td className="py-3 px-4 text-right text-green-600 dark:text-green-400">+{((data.gain / data.invested) * 100).toFixed(1)}%</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
