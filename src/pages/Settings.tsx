import { Settings as SettingsIcon, Moon, Sun, DollarSign, Trash2, Download, Upload } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardContent, Button } from '../components/ui';
import { useCurrency, useTheme } from '../hooks';
import { getCurrencyList } from '../utils/currency';
import { clearAllData, exportData, importData } from '../utils/storage';
import type { CurrencyCode } from '../types';

export function Settings() {
  const { currency, setCurrency } = useCurrency();
  const { theme, setTheme } = useTheme();

  const handleExport = () => {
    const data = exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `finance-simulator-backup-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImport = () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.onchange = async (e) => {
      const file = (e.target as HTMLInputElement).files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (event) => {
        const data = event.target?.result as string;
        if (importData(data)) window.location.reload();
        else alert('Failed to import data. Please check the file format.');
      };
      reader.readAsText(file);
    };
    input.click();
  };

  const handleClearData = () => {
    if (window.confirm('Are you sure you want to delete all data? This cannot be undone.')) {
      clearAllData();
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3">
        <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-lg text-gray-600 dark:text-gray-400">
          <SettingsIcon className="w-6 h-6" />
        </div>
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Settings</h1>
          <p className="text-gray-600 dark:text-gray-400">Customize your experience</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader><CardTitle>Appearance</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Choose between light and dark mode for comfortable viewing.</p>
            <div className="flex gap-3">
              <button onClick={() => setTheme('light')} className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'light' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}>
                <div className="flex flex-col items-center gap-2">
                  <div className={`p-3 rounded-full ${theme === 'light' ? 'bg-blue-100 text-blue-600' : 'bg-gray-100 text-gray-400'}`}><Sun className="w-6 h-6" /></div>
                  <span className={`font-medium ${theme === 'light' ? 'text-blue-600' : 'text-gray-600 dark:text-gray-400'}`}>Light</span>
                </div>
              </button>
              <button onClick={() => setTheme('dark')} className={`flex-1 p-4 rounded-xl border-2 transition-all ${theme === 'dark' ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20' : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'}`}>
                <div className="flex flex-col items-center gap-2">
                  <div className={`p-3 rounded-full ${theme === 'dark' ? 'bg-blue-900/30 text-blue-400' : 'bg-gray-100 text-gray-400'}`}><Moon className="w-6 h-6" /></div>
                  <span className={`font-medium ${theme === 'dark' ? 'text-blue-400' : 'text-gray-600 dark:text-gray-400'}`}>Dark</span>
                </div>
              </button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Currency</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Select your preferred currency for displaying amounts.</p>
            <div className="relative">
              <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <select value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)} className="w-full pl-10 pr-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white font-medium">
                {getCurrencyList().map((c) => (<option key={c.code} value={c.code}>{c.symbol} {c.code} - {c.name}</option>))}
              </select>
            </div>
            <p className="text-xs text-gray-500 dark:text-gray-500 mt-2">Note: Exchange rates are static for MVP. Real-time rates coming soon.</p>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>Data Management</CardTitle></CardHeader>
          <CardContent>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">Export your data for backup or import existing data. All data is stored locally in your browser.</p>
            <div className="flex flex-wrap gap-3">
              <Button variant="outline" onClick={handleExport}><Download className="w-4 h-4" /> Export Data</Button>
              <Button variant="outline" onClick={handleImport}><Upload className="w-4 h-4" /> Import Data</Button>
              <Button variant="danger" onClick={handleClearData}><Trash2 className="w-4 h-4" /> Clear All Data</Button>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader><CardTitle>About Finance Future Simulator</CardTitle></CardHeader>
          <CardContent>
            <p className="text-gray-600 dark:text-gray-400 mb-4">A comprehensive financial planning tool designed to help you understand how your financial decisions today affect your future wealth.</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"><p className="text-gray-500 dark:text-gray-500">Version</p><p className="font-medium text-gray-900 dark:text-white">1.0.0</p></div>
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"><p className="text-gray-500 dark:text-gray-500">Framework</p><p className="font-medium text-gray-900 dark:text-white">React + Vite</p></div>
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"><p className="text-gray-500 dark:text-gray-500">Charts</p><p className="font-medium text-gray-900 dark:text-white">Recharts</p></div>
              <div className="p-3 bg-gray-50 dark:bg-gray-800 rounded-lg"><p className="text-gray-500 dark:text-gray-500">Storage</p><p className="font-medium text-gray-900 dark:text-white">LocalStorage</p></div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
