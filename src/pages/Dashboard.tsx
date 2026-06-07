import { TrendingUp, PiggyBank, Target, Percent, ArrowUpRight, ArrowDownRight, Wallet, BarChart3 } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card, CardHeader, CardTitle, CardContent, StatCard, StatsGrid, Button } from '../components/ui';
import { GrowthChart, DonutChart } from '../components/charts';
import { useCurrency, useGoals } from '../hooks';
import { formatCurrency } from '../utils/currency';
import { calculateSIP, calculateInflation, calculateRetirement } from '../utils/calculations';
import type { FinancialGoal, CurrencyCode } from '../types';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

export function Dashboard({ onNavigate }: DashboardProps) {
  const { currency } = useCurrency();
  const { goals } = useGoals();

  const sampleSIPInput = { monthlyInvestment: 1000, expectedReturn: 12, duration: 10 };
  const sampleSIP = calculateSIP(sampleSIPInput);
  const sampleRetirement = calculateRetirement({ currentAge: 30, retirementAge: 60, monthlySavings: 500, expectedReturn: 10 });
  const sampleInflation = calculateInflation({ currentAmount: 100000, inflationRate: 6, years: 20 });

  const totalGoalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalGoalProgress = goals.reduce((sum, g) => sum + g.currentAmount, 0);

  const pieData = [
    { name: 'Invested', value: sampleSIP.totalInvested },
    { name: 'Gains', value: sampleSIP.wealthGained },
  ];

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 rounded-2xl p-6 text-white">
        <div className="max-w-2xl">
          <h1 className="text-2xl font-bold mb-2">Welcome to Finance Future Simulator</h1>
          <p className="text-blue-100 mb-4">Understand how your financial decisions today shape your tomorrow. Use our simulators to plan, project, and achieve your financial goals.</p>
          <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={() => onNavigate('sip')} className="bg-white text-blue-600 hover:bg-blue-50">
              <TrendingUp className="w-4 h-4" /> Start SIP Simulation
            </Button>
            <Button variant="outline" onClick={() => onNavigate('goals')} className="border-white text-white hover:bg-blue-500">
              <Target className="w-4 h-4" /> Set a Goal
            </Button>
          </div>
        </div>
      </div>

      <StatsGrid columns={4}>
        <StatCard
          title="SIP Growth (Sample)"
          value={formatCurrency(sampleSIP.finalValue, currency)}
          subtitle={`${formatCurrency(sampleSIPInput.monthlyInvestment * 12 * 10, currency)} invested over 10 years`}
          trend="up"
          trendValue={`${((sampleSIP.wealthGained / sampleSIP.totalInvested) * 100).toFixed(0)}% returns`}
          icon={<TrendingUp className="w-5 h-5" />}
          variant="primary"
        />
        <StatCard
          title="Retirement Corpus"
          value={formatCurrency(sampleRetirement.retirementCorpus, currency)}
          subtitle={`${sampleRetirement.yearsToRetirement} years to retirement`}
          trend={sampleRetirement.readinessScore >= 50 ? 'up' : 'down'}
          trendValue={`${sampleRetirement.readinessScore}% ready`}
          icon={<PiggyBank className="w-5 h-5" />}
          variant="success"
        />
        <StatCard
          title="Inflation Impact"
          value={formatCurrency(sampleInflation.valueErosion, currency)}
          subtitle="Purchasing power loss over 20 years"
          trend="down"
          trendValue={`-${((sampleInflation.valueErosion / sampleInflation.futureValue) * 100).toFixed(0)}%`}
          icon={<Percent className="w-5 h-5" />}
          variant="warning"
        />
        <StatCard
          title="Active Goals"
          value={goals.length.toString()}
          subtitle={totalGoalTarget > 0 ? `${formatCurrency(totalGoalProgress, currency)} of ${formatCurrency(totalGoalTarget, currency)}` : 'No goals yet'}
          icon={<Target className="w-5 h-5" />}
        />
      </StatsGrid>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><BarChart3 className="w-5 h-5 text-blue-600" /> SIP Growth Projection</CardTitle>
          </CardHeader>
          <CardContent>
            <GrowthChart data={sampleSIP.yearWiseData} currency={currency} type="area" />
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Wallet className="w-5 h-5 text-green-600" /> Investment Breakdown</CardTitle>
          </CardHeader>
          <CardContent>
            <DonutChart data={pieData} currency={currency} />
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <span className="flex items-center gap-2"><Target className="w-5 h-5 text-blue-600" /> Your Goals</span>
            <Button variant="ghost" size="sm" onClick={() => onNavigate('goals')}>View All</Button>
          </CardTitle>
        </CardHeader>
        <CardContent>
          {goals.length === 0 ? (
            <div className="text-center py-8">
              <Target className="w-12 h-12 text-gray-300 dark:text-gray-600 mx-auto mb-3" />
              <p className="text-gray-500 dark:text-gray-400 mb-4">No goals yet. Start planning your financial future!</p>
              <Button variant="primary" onClick={() => onNavigate('goals')}><Target className="w-4 h-4" /> Create Your First Goal</Button>
            </div>
          ) : (
            <div className="space-y-4">
              {goals.slice(0, 4).map((goal) => (
                <GoalProgressCard key={goal.id} goal={goal} currency={currency} />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <QuickActionCard icon={<TrendingUp className="w-6 h-6" />} title="SIP Simulator" description="Plan your investments" onClick={() => onNavigate('sip')} color="blue" />
        <QuickActionCard icon={<Wallet className="w-6 h-6" />} title="Loan Simulator" description="Calculate EMIs" onClick={() => onNavigate('loan')} color="green" />
        <QuickActionCard icon={<Percent className="w-6 h-6" />} title="Inflation" description="Future value" onClick={() => onNavigate('inflation')} color="amber" />
        <QuickActionCard icon={<PiggyBank className="w-6 h-6" />} title="Retirement" description="Plan for the future" onClick={() => onNavigate('retirement')} color="purple" />
      </div>
    </div>
  );
}

function GoalProgressCard({ goal, currency }: { goal: FinancialGoal; currency: CurrencyCode }) {
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const isCompleted = progress >= 100;

  return (
    <div className="flex items-center gap-4 p-4 bg-gray-50 dark:bg-gray-800/50 rounded-lg">
      <div className={`p-2 rounded-lg ${isCompleted ? 'bg-green-100 dark:bg-green-900/30 text-green-600' : 'bg-blue-100 dark:bg-blue-900/30 text-blue-600'}`}>
        <Target className="w-5 h-5" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between mb-1">
          <h4 className="font-medium text-gray-900 dark:text-white truncate">{goal.name}</h4>
          <span className="text-sm font-medium text-gray-600 dark:text-gray-400">{progress.toFixed(0)}%</span>
        </div>
        <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mb-1">
          <div className={`h-2 rounded-full transition-all duration-500 ${isCompleted ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(100, progress)}%` }} />
        </div>
        <p className="text-xs text-gray-500 dark:text-gray-400">{formatCurrency(goal.currentAmount, currency)} of {formatCurrency(goal.targetAmount, currency)}</p>
      </div>
      <div className="flex-shrink-0">
        {isCompleted ? <ArrowUpRight className="w-5 h-5 text-green-500" /> : <ArrowDownRight className="w-5 h-5 text-gray-400" />}
      </div>
    </div>
  );
}

interface QuickActionCardProps {
  icon: ReactNode;
  title: string;
  description: string;
  onClick: () => void;
  color: 'blue' | 'green' | 'amber' | 'purple';
}

const colorStyles: Record<string, string> = {
  blue: 'hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/20',
  green: 'hover:border-green-300 dark:hover:border-green-700 hover:bg-green-50 dark:hover:bg-green-900/20',
  amber: 'hover:border-amber-300 dark:hover:border-amber-700 hover:bg-amber-50 dark:hover:bg-amber-900/20',
  purple: 'hover:border-purple-300 dark:hover:border-purple-700 hover:bg-purple-50 dark:hover:bg-purple-900/20',
};

const iconStyles: Record<string, string> = {
  blue: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400',
  green: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400',
  amber: 'bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400',
  purple: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400',
};

function QuickActionCard({ icon, title, description, onClick, color }: QuickActionCardProps) {
  return (
    <button onClick={onClick} className={`p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 transition-all duration-200 text-left ${colorStyles[color]}`}>
      <div className={`inline-flex p-2 rounded-lg mb-3 ${iconStyles[color]}`}>{icon}</div>
      <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
      <p className="text-sm text-gray-500 dark:text-gray-400">{description}</p>
    </button>
  );
}
