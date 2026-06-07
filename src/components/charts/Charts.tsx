import {
  LineChart, Line, AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer,
} from 'recharts';
import type { CurrencyCode } from '../../types';
import { formatCurrency } from '../../utils/currency';

const COLORS = {
  primary: '#3B82F6',
  secondary: '#10B981',
  accent: '#F59E0B',
  danger: '#EF4444',
  muted: '#6B7280',
};

const CHART_COLORS = ['#3B82F6', '#10B981', '#F59E0B', '#EF4444', '#8B5CF6', '#EC4899'];

interface GrowthChartProps {
  data: { year: number; invested: number; value: number; gain?: number }[];
  currency?: CurrencyCode;
  type?: 'line' | 'area';
}

export function GrowthChart({ data, currency = 'USD', type = 'area' }: GrowthChartProps) {
  const chartData = data.map((d) => ({
    year: `Year ${d.year}`,
    invested: d.invested,
    value: d.value,
    gain: d.gain || 0,
  }));

  if (type === 'line') {
    return (
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
          <XAxis dataKey="year" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
          <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }}
            tickFormatter={(value) => formatCurrency(value, currency, { compact: true })} />
          <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} />
          <Legend />
          <Line type="monotone" dataKey="invested" stroke={COLORS.muted} strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="value" stroke={COLORS.primary} strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    );
  }

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorInvested" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.muted} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.muted} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.primary} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.primary} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
        <XAxis dataKey="year" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
        <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }}
          tickFormatter={(value) => formatCurrency(value, currency, { compact: true })} />
        <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} />
        <Legend />
        <Area type="monotone" dataKey="invested" stroke={COLORS.muted} fillOpacity={1} fill="url(#colorInvested)" />
        <Area type="monotone" dataKey="value" stroke={COLORS.primary} fillOpacity={1} fill="url(#colorValue)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface AmortizationChartProps {
  data: { month: number; principal: number; interest: number }[];
  currency?: CurrencyCode;
}

export function AmortizationChart({ data, currency = 'USD' }: AmortizationChartProps) {
  const chartData = data.filter((_, i) => i % 12 === 0 || i === data.length - 1).map((d) => ({
    month: `Month ${d.month}`,
    principal: d.principal,
    interest: d.interest,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={chartData}>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
        <XAxis dataKey="month" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
        <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }}
          tickFormatter={(value) => formatCurrency(value, currency, { compact: true })} />
        <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} />
        <Legend />
        <Bar dataKey="principal" fill={COLORS.primary} radius={[4, 4, 0, 0]} />
        <Bar dataKey="interest" fill={COLORS.accent} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}

interface InflationChartProps {
  data: { year: number; value: number; purchasingPower: number }[];
  currency?: CurrencyCode;
}

export function InflationChart({ data, currency = 'USD' }: InflationChartProps) {
  const chartData = data.map((d) => ({
    year: `Year ${d.year}`,
    futureValue: d.value,
    purchasingPower: d.purchasingPower,
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <AreaChart data={chartData}>
        <defs>
          <linearGradient id="colorInflation" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.danger} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.danger} stopOpacity={0} />
          </linearGradient>
          <linearGradient id="colorPower" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.secondary} stopOpacity={0.3} />
            <stop offset="95%" stopColor={COLORS.secondary} stopOpacity={0} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
        <XAxis dataKey="year" tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }} />
        <YAxis tick={{ fill: '#9CA3AF', fontSize: 12 }} axisLine={{ stroke: '#374151' }}
          tickFormatter={(value) => formatCurrency(value, currency, { compact: true })} />
        <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} />
        <Legend />
        <Area type="monotone" dataKey="futureValue" name="Future Value" stroke={COLORS.danger} fillOpacity={1} fill="url(#colorInflation)" />
        <Area type="monotone" dataKey="purchasingPower" name="Purchasing Power" stroke={COLORS.secondary} fillOpacity={1} fill="url(#colorPower)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

interface DonutChartProps {
  data: { name: string; value: number }[];
  currency?: CurrencyCode;
}

export function DonutChart({ data, currency = 'USD' }: DonutChartProps) {
  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie data={data} cx="50%" cy="50%" innerRadius={60} outerRadius={100} paddingAngle={2} dataKey="value">
          {data.map((_, index) => (
            <Cell key={`cell-${index}`} fill={CHART_COLORS[index % CHART_COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(value) => formatCurrency(Number(value), currency)} />
        <Legend formatter={(value: string) => <span className="text-gray-700 dark:text-gray-300">{value}</span>} />
      </PieChart>
    </ResponsiveContainer>
  );
}
