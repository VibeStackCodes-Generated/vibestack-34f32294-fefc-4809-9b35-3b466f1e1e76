export interface Currency {
  code: string;
  name: string;
  symbol: string;
  flag: string;
}

export const currencies: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
];

// Realistic exchange rates (base: USD)
const baseRates: Record<string, number> = {
  USD: 1,
  EUR: 0.9215,
  GBP: 0.7892,
  JPY: 149.85,
  CAD: 1.3645,
  AUD: 1.5372,
};

export function getExchangeRate(from: string, to: string): number {
  if (from === to) return 1;
  const fromRate = baseRates[from];
  const toRate = baseRates[to];
  if (!fromRate || !toRate) return 0;
  return toRate / fromRate;
}

export function convertAmount(amount: number, from: string, to: string): number {
  return amount * getExchangeRate(from, to);
}

export function formatCurrency(amount: number, code: string): string {
  const currency = currencies.find(c => c.code === code);
  if (!currency) return amount.toFixed(2);
  if (code === 'JPY') return `${currency.symbol}${Math.round(amount).toLocaleString()}`;
  return `${currency.symbol}${amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Generate realistic 30-day history with slight daily fluctuations
export function generate30DayHistory(from: string, to: string): { date: string; rate: number }[] {
  const currentRate = getExchangeRate(from, to);
  const history: { date: string; rate: number }[] = [];
  const now = new Date();

  // Use a seeded random based on the pair for consistency
  let seed = 0;
  for (let i = 0; i < from.length; i++) seed += from.charCodeAt(i);
  for (let i = 0; i < to.length; i++) seed += to.charCodeAt(i) * 2;
  
  const seededRandom = (s: number) => {
    const x = Math.sin(s) * 10000;
    return x - Math.floor(x);
  };

  let rate = currentRate * (1 + (seededRandom(seed) - 0.5) * 0.06);

  for (let i = 29; i >= 0; i--) {
    const date = new Date(now);
    date.setDate(date.getDate() - i);
    const dateStr = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    
    // Small daily fluctuation
    const fluctuation = (seededRandom(seed + i * 7 + 3) - 0.48) * 0.008;
    rate = rate * (1 + fluctuation);
    
    // Gradually trend toward current rate
    if (i < 5) {
      rate = rate + (currentRate - rate) * 0.3;
    }
    
    history.push({ date: dateStr, rate: Number(rate.toFixed(code === 'JPY' && to === 'JPY' ? 2 : 4)) });
  }

  // Ensure last point is the current rate
  history[history.length - 1].rate = Number(currentRate.toFixed(code === 'JPY' && to === 'JPY' ? 2 : 4));
  return history;
}

function code(c: string) { return c; }

export function getConversionTable(baseCurrency: string): { code: string; name: string; flag: string; rate: number; symbol: string }[] {
  return currencies
    .filter(c => c.code !== baseCurrency)
    .map(c => ({
      code: c.code,
      name: c.name,
      flag: c.flag,
      symbol: c.symbol,
      rate: getExchangeRate(baseCurrency, c.code),
    }));
}
