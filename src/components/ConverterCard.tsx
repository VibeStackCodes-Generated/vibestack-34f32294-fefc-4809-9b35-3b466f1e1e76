import { useState, useEffect } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { CurrencySelector } from './CurrencySelector';
import { convertAmount, formatCurrency, getExchangeRate } from '@/lib/currencies';
import { ArrowDownUp, Star, RefreshCw } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ConverterCardProps {
  fromCurrency: string;
  toCurrency: string;
  onFromChange: (c: string) => void;
  onToChange: (c: string) => void;
  onSwap: () => void;
  isFavorite: boolean;
  onToggleFavorite: () => void;
}

export function ConverterCard({
  fromCurrency,
  toCurrency,
  onFromChange,
  onToChange,
  onSwap,
  isFavorite,
  onToggleFavorite,
}: ConverterCardProps) {
  const [amount, setAmount] = useState('1000');
  const [lastUpdated, setLastUpdated] = useState(new Date());

  const numericAmount = parseFloat(amount) || 0;
  const convertedAmount = convertAmount(numericAmount, fromCurrency, toCurrency);
  const rate = getExchangeRate(fromCurrency, toCurrency);
  const inverseRate = getExchangeRate(toCurrency, fromCurrency);

  useEffect(() => {
    setLastUpdated(new Date());
  }, [fromCurrency, toCurrency]);

  const handleRefresh = () => {
    setLastUpdated(new Date());
  };

  return (
    <Card className="overflow-hidden border-0 shadow-lg shadow-primary/5">
      <div className="bg-gradient-to-r from-primary to-emerald-600 px-6 py-4 flex items-center justify-between">
        <div>
          <h2 className="text-white font-semibold text-lg">Currency Converter</h2>
          <p className="text-white/70 text-sm">Real-time exchange rates</p>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="text-white/80 hover:text-white hover:bg-white/10"
            onClick={onToggleFavorite}
          >
            <Star className={`h-5 w-5 ${isFavorite ? 'fill-yellow-400 text-yellow-400' : ''}`} />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="text-white/80 hover:text-white hover:bg-white/10"
            onClick={handleRefresh}
          >
            <RefreshCw className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <CardContent className="p-6 space-y-5">
        {/* From Section */}
        <div className="space-y-2">
          <CurrencySelector value={fromCurrency} onChange={onFromChange} label="From" />
          <Input
            type="number"
            value={amount}
            onChange={e => setAmount(e.target.value)}
            placeholder="Enter amount"
            className="h-14 text-2xl font-semibold bg-muted/30 border-border focus:ring-primary"
          />
        </div>

        {/* Swap Button */}
        <div className="flex justify-center">
          <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9, rotate: 180 }}>
            <Button
              variant="outline"
              size="icon"
              className="rounded-full h-12 w-12 border-2 border-primary text-primary hover:bg-primary hover:text-white transition-all"
              onClick={onSwap}
            >
              <ArrowDownUp className="h-5 w-5" />
            </Button>
          </motion.div>
        </div>

        {/* To Section */}
        <div className="space-y-2">
          <CurrencySelector value={toCurrency} onChange={onToChange} label="To" />
          <AnimatePresence mode="wait">
            <motion.div
              key={`${fromCurrency}-${toCurrency}-${amount}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="h-14 flex items-center px-4 rounded-md bg-primary/5 border border-primary/20"
            >
              <span className="text-2xl font-bold text-primary">
                {formatCurrency(convertedAmount, toCurrency)}
              </span>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Exchange Rate Info */}
        <div className="pt-3 border-t border-border">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <div className="space-y-0.5">
              <p className="text-sm font-medium">
                1 {fromCurrency} = <span className="text-primary font-semibold">{rate < 10 ? rate.toFixed(4) : rate.toFixed(2)} {toCurrency}</span>
              </p>
              <p className="text-xs text-muted-foreground">
                1 {toCurrency} = {inverseRate < 10 ? inverseRate.toFixed(4) : inverseRate.toFixed(2)} {fromCurrency}
              </p>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <div className="h-1.5 w-1.5 rounded-full bg-green-500 animate-pulse" />
              Updated {lastUpdated.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
