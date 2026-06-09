import { useState } from 'react';
import { Target, Plus, Trash2, Edit2, Home, Car, GraduationCap, Plane, Shield, Star, Calendar, CheckCircle } from 'lucide-react';
import type { ReactNode } from 'react';
import { Card, CardContent, Button, Slider, Modal, Input, Select } from '../components/ui';
import { useCurrency, useGoals } from '../hooks';
import { formatCurrency, getCurrencySymbol } from '../utils/currency';
import { calculateGoalPlan } from '../utils/calculations';
import type { FinancialGoal, GoalType, CurrencyCode } from '../types';

const goalTypeConfig: Record<GoalType, { icon: ReactNode; color: string; label: string }> = {
  house: { icon: <Home className="w-5 h-5" />, color: 'bg-blue-100 text-blue-600 dark:bg-blue-900/30 dark:text-blue-400', label: 'House' },
  car: { icon: <Car className="w-5 h-5" />, color: 'bg-green-100 text-green-600 dark:bg-green-900/30 dark:text-green-400', label: 'Car' },
  education: { icon: <GraduationCap className="w-5 h-5" />, color: 'bg-purple-100 text-purple-600 dark:bg-purple-900/30 dark:text-purple-400', label: 'Education' },
  vacation: { icon: <Plane className="w-5 h-5" />, color: 'bg-amber-100 text-amber-600 dark:bg-amber-900/30 dark:text-amber-400', label: 'Vacation' },
  emergency_fund: { icon: <Shield className="w-5 h-5" />, color: 'bg-red-100 text-red-600 dark:bg-red-900/30 dark:text-red-400', label: 'Emergency Fund' },
  custom: { icon: <Star className="w-5 h-5" />, color: 'bg-gray-100 text-gray-600 dark:bg-gray-700 dark:text-gray-400', label: 'Custom' },
};

export function GoalPlanner() {
  const { currency } = useCurrency();
  const { goals, addGoal, removeGoal, updateGoal } = useGoals();
  const [showModal, setShowModal] = useState(false);
  const [editingGoal, setEditingGoal] = useState<FinancialGoal | null>(null);
  const [deleteConfirmId, setDeleteConfirmId] = useState<string | null>(null);

  const totalTarget = goals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalProgress = goals.reduce((sum, g) => sum + g.currentAmount, 0);
  const overallProgress = totalTarget > 0 ? (totalProgress / totalTarget) * 100 : 0;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blue-100 dark:bg-blue-900/30 rounded-lg text-blue-600 dark:text-blue-400">
            <Target className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Goal Planner</h1>
            <p className="text-gray-600 dark:text-gray-400">Set, track, and achieve your financial goals</p>
          </div>
        </div>
        <Button variant="primary" onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Add Goal</Button>
      </div>

      <Card className="bg-gradient-to-r from-blue-600 to-blue-700 dark:from-blue-700 dark:to-blue-800 text-white">
        <CardContent className="pt-6">
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className="text-blue-100">Overall Progress</p>
              <p className="text-3xl font-bold">{overallProgress.toFixed(0)}%</p>
            </div>
            <div className="text-right">
              <p className="text-blue-100">Total Goals: {goals.length}</p>
              <p className="text-xl font-bold">{formatCurrency(totalProgress, currency)} / {formatCurrency(totalTarget, currency)}</p>
            </div>
          </div>
          <div className="w-full bg-white/20 rounded-full h-3">
            <div className="h-3 rounded-full bg-white transition-all duration-500" style={{ width: `${Math.min(100, overallProgress)}%` }} />
          </div>
        </CardContent>
      </Card>

      {goals.length === 0 ? (
        <Card>
          <CardContent>
            <div className="text-center py-12">
              <div className="p-4 bg-gray-100 dark:bg-gray-800 rounded-full inline-block mb-4">
                <Target className="w-8 h-8 text-gray-400" />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No goals yet</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-4 max-w-md mx-auto">Start planning your financial future by setting your first goal.</p>
              <Button variant="primary" onClick={() => setShowModal(true)}><Plus className="w-4 h-4" /> Create Your First Goal</Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {goals.map((goal) => (
            <GoalCard key={goal.id} goal={goal} currency={currency} onEdit={() => { setEditingGoal(goal); setShowModal(true); }} onDelete={() => setDeleteConfirmId(goal.id)} updateGoal={updateGoal} />
          ))}
        </div>
      )}

      <GoalModal isOpen={showModal} onClose={() => { setShowModal(false); setEditingGoal(null); }} goal={editingGoal} currency={currency} onSave={(goal) => {
        if (editingGoal) updateGoal(goal);
        else addGoal(goal);
        setShowModal(false);
        setEditingGoal(null);
      }} />

      <Modal isOpen={!!deleteConfirmId} onClose={() => setDeleteConfirmId(null)} title="Delete Goal" size="sm">
        <p className="text-gray-600 dark:text-gray-400 mb-4">Are you sure you want to delete this goal? This action cannot be undone.</p>
        <div className="flex gap-3 justify-end">
          <Button variant="outline" onClick={() => setDeleteConfirmId(null)}>Cancel</Button>
          <Button variant="danger" onClick={() => { if (deleteConfirmId) { removeGoal(deleteConfirmId); setDeleteConfirmId(null); } }}>Delete</Button>
        </div>
      </Modal>
    </div>
  );
}

function GoalCard({ goal, currency, onEdit, onDelete, updateGoal }: { goal: FinancialGoal; currency: CurrencyCode; onEdit: () => void; onDelete: () => void; updateGoal: (goal: FinancialGoal) => void }) {
  const config = goalTypeConfig[goal.type];
  const progress = (goal.currentAmount / goal.targetAmount) * 100;
  const isComplete = progress >= 100;
  const result = calculateGoalPlan({
    targetAmount: goal.targetAmount,
    timeHorizon: Math.max(1, Math.ceil((new Date(goal.targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30))),
    expectedReturn: goal.expectedReturn,
    currentCorpus: goal.currentAmount,
  });

  return (
    <Card hover className={`relative ${isComplete ? 'border-green-300 dark:border-green-700' : ''}`}>
      {isComplete && <div className="absolute top-2 right-2"><CheckCircle className="w-5 h-5 text-green-500" /></div>}
      <CardContent className="pt-4">
        <div className="flex items-start gap-3 mb-4">
          <div className={`p-2 rounded-lg ${config.color}`}>{config.icon}</div>
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-gray-900 dark:text-white truncate">{goal.name}</h3>
            <p className="text-sm text-gray-500 dark:text-gray-400">{config.label}</p>
          </div>
          <div className="flex gap-1">
            <button onClick={onEdit} className="p-1.5 rounded hover:bg-gray-100 dark:hover:bg-gray-700 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"><Edit2 className="w-4 h-4" /></button>
            <button onClick={onDelete} className="p-1.5 rounded hover:bg-red-100 dark:hover:bg-red-900/30 text-gray-400 hover:text-red-600 dark:hover:text-red-400"><Trash2 className="w-4 h-4" /></button>
          </div>
        </div>
        <div className="mb-4">
          <div className="flex justify-between text-sm mb-1">
            <span className="text-gray-600 dark:text-gray-400">Progress</span>
            <span className="font-medium text-gray-900 dark:text-white">{Math.min(100, progress).toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div className={`h-2.5 rounded-full transition-all duration-500 ${isComplete ? 'bg-green-500' : 'bg-blue-500'}`} style={{ width: `${Math.min(100, progress)}%` }} />
          </div>
          <div className="flex justify-between text-xs mt-1">
            <span className="text-gray-500 dark:text-gray-400">{formatCurrency(goal.currentAmount, currency)}</span>
            <span className="text-gray-500 dark:text-gray-400">{formatCurrency(goal.targetAmount, currency)}</span>
          </div>
        </div>
        <div className="space-y-2 text-sm">
          <div className="flex justify-between"><span className="text-gray-500 dark:text-gray-400 flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> Target Date</span><span className="font-medium text-gray-900 dark:text-white">{new Date(goal.targetDate).toLocaleDateString()}</span></div>
          <div className="flex justify-between"><span className="text-gray-500 dark:text-gray-400">Monthly Needed</span><span className="font-medium text-blue-600 dark:text-blue-400">{formatCurrency(result.monthlyInvestment, currency)}</span></div>
        </div>
        <Button variant="outline" size="sm" className="w-full mt-4" onClick={() => {
          const amount = prompt('Enter amount to add:', '100');
          if (amount) updateGoal({ ...goal, currentAmount: goal.currentAmount + Number(amount) });
        }}><Plus className="w-4 h-4" /> Add Funds</Button>
      </CardContent>
    </Card>
  );
}

function GoalModal({ isOpen, onClose, goal, currency, onSave }: { isOpen: boolean; onClose: () => void; goal: FinancialGoal | null; currency: CurrencyCode; onSave: (goal: FinancialGoal) => void }) {
  const [name, setName] = useState(goal?.name || '');
  const [type, setType] = useState<GoalType>(goal?.type || 'custom');
  const [targetAmount, setTargetAmount] = useState(goal?.targetAmount || 100000);
  const [currentAmount, setCurrentAmount] = useState(goal?.currentAmount || 0);
  const [targetDate, setTargetDate] = useState(goal?.targetDate || '');
  const [expectedReturn, setExpectedReturn] = useState(goal?.expectedReturn || 10);

  const handleSave = () => {
    if (!name || !targetDate) return;
    onSave({
      id: goal?.id || crypto.randomUUID(),
      name, type, targetAmount, currentAmount, targetDate, expectedReturn,
      monthlyContribution: calculateGoalPlan({ targetAmount, timeHorizon: Math.max(1, Math.ceil((new Date(targetDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24 * 30))), expectedReturn, currentCorpus: currentAmount }).monthlyInvestment,
      createdAt: goal?.createdAt || new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title={goal ? 'Edit Goal' : 'Add New Goal'} size="lg">
      <div className="space-y-4">
        <Input label="Goal Name" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g., Dream House by 2030" />
        <Select label="Goal Type" value={type} onChange={(e) => setType(e.target.value as GoalType)} options={[{ value: 'house', label: 'House' }, { value: 'car', label: 'Car' }, { value: 'education', label: 'Education' }, { value: 'vacation', label: 'Vacation' }, { value: 'emergency_fund', label: 'Emergency Fund' }, { value: 'custom', label: 'Custom' }]} />
        <Slider label="Target Amount" value={targetAmount} onChange={setTargetAmount} min={1000} max={100000000} step={1000} formatValue={(v) => formatCurrency(v, currency)} inputPrefix={getCurrencySymbol(currency)} />
        <Slider label="Current Savings" value={currentAmount} onChange={setCurrentAmount} min={0} max={targetAmount} step={1000} formatValue={(v) => formatCurrency(v, currency)} inputPrefix={getCurrencySymbol(currency)} />
        <Input label="Target Date" type="date" value={targetDate} onChange={(e) => setTargetDate(e.target.value)} />
        <Slider label="Expected Return Rate" value={expectedReturn} onChange={setExpectedReturn} min={4} max={18} step={0.5} unit="%" inputSuffix="%" decimals={1} />
        <div className="flex gap-3 justify-end pt-4">
          <Button variant="outline" onClick={onClose}>Cancel</Button>
          <Button variant="primary" onClick={handleSave} disabled={!name || !targetDate}>{goal ? 'Save Changes' : 'Create Goal'}</Button>
        </div>
      </div>
    </Modal>
  );
}
