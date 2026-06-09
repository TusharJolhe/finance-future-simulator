import { useState } from 'react';
import { CreditCard, BarChart3, RotateCcw, Calculator } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button, Slider } from '../components/ui';
import { AmortizationChart, DonutChart } from '../components/charts';
import { useCurrency } from '../hooks';
import { formatCurrency, getCurrencySymbol } from '../utils/currency';
import { calculateEMI } from '../utils/calculations';

export function LoanSimulator() {
  const { currency } = useCurrency();
  const [principal, setPrincipal] = useState(500000);
  const [interestRate, setInterestRate] = useState(8.5);
  const [tenure, setTenure] = useState(240);

  const result = calculateEMI({ principal, interestRate, tenure });

  const principalPercentage = ((principal / result.totalRepayment) * 100).toFixed(1);
  const pieData = [
    { name: 'Principal', value: principal },
    { name: 'Interest', value: result.totalInterest },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-green-100 dark:bg-green-900/30 rounded-lg text-green-600 dark:text-green-400">
            <CreditCard className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Loan Simulator</h1>
            <p className="text-gray-600 dark:text-gray-400">Calculate your EMI and loan breakdown</p>
          </div>
        </div>
        <Button variant="outline" onClick={() => { setPrincipal(500000); setInterestRate(8.5); setTenure(240); }}>
          <RotateCcw className="w-4 h-4" /> Reset
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Loan Parameters</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <Slider label="Loan Amount" value={principal} onChange={setPrincipal} min={10000} max={100000000} step={10000} formatValue={(v) => formatCurrency(v, currency)} inputPrefix={getCurrencySymbol(currency)} />
            <Slider label="Interest Rate (Annual)" value={interestRate} onChange={setInterestRate} min={1} max={25} step={0.25} unit="%" inputSuffix="%" decimals={2} />
            <Slider label="Loan Tenure" value={tenure} onChange={setTenure} min={6} max={360} step={6} unit=" months" inputSuffix="mo" />
            <div className="p-4 bg-gray-50 dark:bg-gray-800 rounded-lg space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Tenure</span>
                <span className="font-medium text-gray-900 dark:text-white">{Math.floor(tenure / 12)} years {tenure % 12 > 0 ? `${tenure % 12} months` : ''}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-gray-600 dark:text-gray-400">Total Payments</span>
                <span className="font-medium text-gray-900 dark:text-white">{tenure}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="lg:col-span-2 space-y-6">
          <Card className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white">
            <CardContent className="pt-6">
              <div className="flex items-center gap-4">
                <div className="p-4 bg-white/20 rounded-xl">
                  <Calculator className="w-8 h-8" />
                </div>
                <div>
                  <p className="text-blue-100">Monthly EMI</p>
                  <p className="text-4xl font-bold">{formatCurrency(result.emi, currency)}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Principal Amount</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(principal, currency)}</p>
                <p className="text-xs text-gray-500 mt-1">{principalPercentage}% of total repayment</p>
              </CardContent>
            </Card>
            <Card className="bg-gradient-to-br from-amber-50 to-amber-100 dark:from-amber-900/30 dark:to-amber-900/10">
              <CardContent className="pt-4">
                <p className="text-sm text-amber-600 dark:text-amber-400 mb-1">Total Interest</p>
                <p className="text-2xl font-bold text-amber-700 dark:text-amber-400">{formatCurrency(result.totalInterest, currency)}</p>
                <p className="text-xs text-amber-600 dark:text-amber-500 mt-1">{((result.totalInterest / principal) * 100).toFixed(0)}% of principal</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-4">
                <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">Total Repayment</p>
                <p className="text-2xl font-bold text-gray-900 dark:text-white">{formatCurrency(result.totalRepayment, currency)}</p>
                <p className="text-xs text-gray-500 mt-1">Principal + Interest</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5 text-green-600" /> Principal vs Interest</CardTitle>
              </CardHeader>
              <CardContent>
                <DonutChart data={pieData} currency={currency} />
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-600" /> Amortization Schedule</CardTitle>
              </CardHeader>
              <CardContent>
                <AmortizationChart data={result.amortizationSchedule} currency={currency} />
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
