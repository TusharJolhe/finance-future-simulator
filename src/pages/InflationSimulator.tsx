import { useState } from 'react';
import { Percent, TrendingDown, AlertTriangle, RotateCcw, ShoppingCart } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button, Slider } from '../components/ui';
import { InflationChart } from '../components/charts';
import { useCurrency } from '../hooks';
import { formatCurrency, getCurrencySymbol } from '../utils/currency';
import { calculateInflation } from '../utils/calculations';

export function InflationSimulator() {
  const { currency } = useCurrency();
  const [currentAmount, setCurrentAmount] = useState(100000);
  const [inflationRate, setInflationRate] = useState(6);
  const [years, setYears] = useState(20);

  const result = calculateInflation({ currentAmount, inflationRate, years });

  const erosionPercent = ((result.valueErosion / currentAmount) * 100).toFixed(1);
  const actualValueRatio = ((result.purchasingPower / currentAmount) * 100).toFixed(1);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-amber-100 dark:bg-amber-900/30 rounded-lg text-amber-600 dark:text-amber-400">
            <Percent className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Inflation Simulator</h1>
            <p className="text-gray-600 dark:text-gray-400">Understand how inflation affects your purchasing power</p>
          </div>
        </div>
        <Button variant="outline" onClick={() => { setCurrentAmount(100000); setInflationRate(6); setYears(20); }}>
          <RotateCcw className="w-4 h-4" /> Reset
        </Button>
      </div>

      <Card className="border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20">
        <CardContent>
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5" />
            <div>
              <h4 className="font-medium text-amber-800 dark:text-amber-300">Understanding Inflation Impact</h4>
              <p className="text-sm text-amber-700 dark:text-amber-400 mt-1">
                At {inflationRate}% annual inflation, {formatCurrency(currentAmount, currency)} today will only have the purchasing power of {formatCurrency(result.purchasingPower, currency)} in {years} years. That's a {erosionPercent}% decline in real value.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Inflation Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Slider label="Current Amount" value={currentAmount} onChange={setCurrentAmount} min={1000} max={100000000} step={1000} formatValue={(v) => formatCurrency(v, currency)} inputPrefix={getCurrencySymbol(currency)} />
            <Slider label="Expected Inflation Rate" value={inflationRate} onChange={setInflationRate} min={1} max={15} step={0.5} unit="%" inputSuffix="%" decimals={1} />
            <Slider label="Time Period" value={years} onChange={setYears} min={1} max={50} step={1} unit=" years" inputSuffix="yrs" />
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg">
              <h4 className="font-medium text-gray-900 dark:text-white mb-3">Historical Inflation Rates</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">US (avg 1913-2023)</span><span className="font-medium">3.2%</span></div>
                <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">India (avg 2010-2023)</span><span className="font-medium">6.5%</span></div>
                <div className="flex justify-between"><span className="text-gray-600 dark:text-gray-400">Eurozone (avg 2010-2023)</span><span className="font-medium">2.1%</span></div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2"><ShoppingCart className="w-4 h-4 text-gray-500" /><p className="text-sm text-gray-600 dark:text-gray-400">Today's Value</p></div>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(currentAmount, currency)}</p>
                <p className="text-xs text-gray-500 mt-1">Current purchasing power</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/30 dark:to-green-900/10">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2"><TrendingDown className="w-4 h-4 text-green-600" /><p className="text-sm text-green-600 dark:text-green-400">Future Value</p></div>
                <p className="text-2xl font-bold text-green-700 dark:text-green-400">{formatCurrency(result.futureValue, currency)}</p>
                <p className="text-xs text-green-600 dark:text-green-500 mt-1">Nominal amount in {years} years</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/30 dark:to-red-900/10">
              <CardContent className="pt-4">
                <div className="flex items-center gap-2 mb-2"><TrendingDown className="w-4 h-4 text-red-600" /><p className="text-sm text-red-600 dark:text-red-400">Real Purchasing Power</p></div>
                <p className="text-2xl font-bold text-red-700 dark:text-red-400">{formatCurrency(result.purchasingPower, currency)}</p>
                <p className="text-xs text-red-600 dark:text-red-500 mt-1">Only {actualValueRatio}% of original value</p>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>Inflation Impact Summary</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-6">
                <div className="text-center p-6 bg-red-50 dark:bg-red-900/20 rounded-xl">
                  <p className="text-sm text-red-600 dark:text-red-400 mb-2">Value Erosion</p>
                  <p className="text-3xl font-bold text-red-700 dark:text-red-400">{formatCurrency(result.valueErosion, currency)}</p>
                  <p className="text-sm text-red-600 dark:text-red-500 mt-1">{erosionPercent}% lost purchasing power</p>
                </div>
                <div className="text-center p-6 bg-amber-50 dark:bg-amber-900/20 rounded-xl">
                  <p className="text-sm text-amber-600 dark:text-amber-400 mb-2">Equivalent Loss</p>
                  <p className="text-3xl font-bold text-amber-700 dark:text-amber-400">{formatCurrency(result.futureValue - result.purchasingPower, currency)}</p>
                  <p className="text-sm text-amber-600 dark:text-amber-500 mt-1">Gap between nominal and real value</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Percent className="w-5 h-5 text-amber-600" /> Value Erosion Over Time</CardTitle>
            </CardHeader>
            <CardContent>
              <InflationChart data={result.yearWiseData} currency={currency} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
