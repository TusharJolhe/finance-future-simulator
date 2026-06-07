import type { Currency, CurrencyCode } from '../types';

export const currencies: Record<CurrencyCode, Currency> = {
  USD: { code: 'USD', symbol: '$', name: 'US Dollar', rate: 1 },
  EUR: { code: 'EUR', symbol: '\u20ac', name: 'Euro', rate: 0.92 },
  GBP: { code: 'GBP', symbol: '\u00a3', name: 'British Pound', rate: 0.79 },
  INR: { code: 'INR', symbol: '\u20b9', name: 'Indian Rupee', rate: 83.12 },
  JPY: { code: 'JPY', symbol: '\u00a5', name: 'Japanese Yen', rate: 149.50 },
  CAD: { code: 'CAD', symbol: 'C$', name: 'Canadian Dollar', rate: 1.36 },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar', rate: 1.53 },
};

export function formatCurrency(
  amount: number,
  currencyCode: CurrencyCode = 'USD',
  options: { compact?: boolean; showCode?: boolean } = {}
): string {
  const { compact = false, showCode = false } = options;
  const currency = currencies[currencyCode];
  const convertedAmount = amount * currency.rate;

  let formatted: string;

  if (compact && Math.abs(convertedAmount) >= 1000000) {
    formatted = (convertedAmount / 1000000).toFixed(1) + 'M';
  } else if (compact && Math.abs(convertedAmount) >= 1000) {
    formatted = (convertedAmount / 1000).toFixed(1) + 'K';
  } else {
    formatted = new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.round(convertedAmount));
  }

  return showCode ? `${currency.symbol}${formatted} ${currency.code}` : `${currency.symbol}${formatted}`;
}

export function getCurrencySymbol(code: CurrencyCode): string {
  return currencies[code].symbol;
}

export function getCurrencyList(): Currency[] {
  return Object.values(currencies);
}
