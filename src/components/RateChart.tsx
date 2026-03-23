import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { generate30DayHistory } from '@/lib/currencies';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Area, AreaChart } from 'recharts';
import { TrendingUp, TrendingDown } from 'lucide-react';

interface RateChartProps {
  fromCurrency: string;
  toCurrency: string;
}

export function RateChart({ fromCurrency, toCurrency }: RateChartProps) {
  const data = useMemo(
    () => generate30DayHistory(fromCurrency, toCurrency),
    [fromCurrency, toCurrency]
  );

  const firstRate = data[0]?.rate || 0;
  const lastRate = data[data.length - 1]?.rate || 0;
  const change = lastRate - firstRate;
  const changePercent = firstRate > 0 ? (change / firstRate) * 100 : 0;
  const isPositive = change >= 0;

  const minRate = Math.min(...data.map(d => d.rate));
  const maxRate = Math.max(...data.map(d => d.rate));
  const padding = (maxRate - minRate) * 0.15 || 0.01;

  return (
    <Card className="border-0 shadow-lg shadow-primary/5">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-base font-semibold">
            {fromCurrency}/{toCurrency} — 30 Day Trend
          </CardTitle>
          <div className={`flex items-center gap-1 text-sm font-medium ${
            isPositive ? 'text-emerald-600' : 'text-red-500'
          }`}>
            {isPositive ? <TrendingUp className="h-4 w-4" /> : <TrendingDown className="h-4 w-4" />}
            {isPositive ? '+' : ''}{changePercent.toFixed(2)}%
          </div>
        </div>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="h-[260px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={data} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="rateGradient" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={isPositive ? '#16a34a' : '#ef4444'} stopOpacity={0.15} />
                  <stop offset="95%" stopColor={isPositive ? '#16a34a' : '#ef4444'} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
              <XAxis
                dataKey="date"
                tick={{ fontSize: 11, fill: '#9ca3af' }}
                tickLine={false}
                axisLine={false}
                interval={Math.floor(data.length / 6)}
              />
              <YAxis
                domain={[minRate - padding, maxRate + padding]}
                tick={{ fontSize: 11, fill: '#9ca3af' }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v: number) => v < 10 ? v.toFixed(3) : v.toFixed(1)}
                width={55}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: 'white',
                  border: '1px solid #e5e7eb',
                  borderRadius: '8px',
                  boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                  fontSize: '13px',
                }}
                formatter={(value: number) => [
                  value < 10 ? value.toFixed(4) : value.toFixed(2),
                  `${fromCurrency}/${toCurrency}`,
                ]}
              />
              <Area
                type="monotone"
                dataKey="rate"
                stroke={isPositive ? '#16a34a' : '#ef4444'}
                strokeWidth={2.5}
                fill="url(#rateGradient)"
                dot={false}
                activeDot={{ r: 5, strokeWidth: 2, fill: 'white' }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div className="flex items-center justify-between mt-3 pt-3 border-t text-xs text-muted-foreground">
          <span>Open: {firstRate < 10 ? firstRate.toFixed(4) : firstRate.toFixed(2)}</span>
          <span>High: {maxRate < 10 ? maxRate.toFixed(4) : maxRate.toFixed(2)}</span>
          <span>Low: {minRate < 10 ? minRate.toFixed(4) : minRate.toFixed(2)}</span>
          <span>Close: {lastRate < 10 ? lastRate.toFixed(4) : lastRate.toFixed(2)}</span>
        </div>
      </CardContent>
    </Card>
  );
}
