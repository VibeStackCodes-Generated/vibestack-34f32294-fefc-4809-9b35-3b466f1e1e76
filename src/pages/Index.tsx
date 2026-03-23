import { useState, useCallback } from 'react';
import { ConverterCard } from '@/components/ConverterCard';
import { RateChart } from '@/components/RateChart';
import { ConversionTable } from '@/components/ConversionTable';
import { FavoritePairs } from '@/components/FavoritePairs';
import { useFavorites } from '@/hooks/useFavorites';
import { DollarSign, TrendingUp, Globe } from 'lucide-react';
import { motion } from 'framer-motion';

export default function Index() {
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const { favorites, isFavorite, toggleFavorite, removeFavorite } = useFavorites();

  const handleSwap = useCallback(() => {
    setFromCurrency(toCurrency);
    setToCurrency(fromCurrency);
  }, [fromCurrency, toCurrency]);

  const handleFromChange = useCallback((c: string) => {
    if (c === toCurrency) setToCurrency(fromCurrency);
    setFromCurrency(c);
  }, [fromCurrency, toCurrency]);

  const handleToChange = useCallback((c: string) => {
    if (c === fromCurrency) setFromCurrency(toCurrency);
    setToCurrency(c);
  }, [fromCurrency, toCurrency]);

  const handleSelectPair = useCallback((from: string, to: string) => {
    setFromCurrency(from);
    setToCurrency(to);
  }, []);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-primary to-emerald-600 flex items-center justify-center">
              <DollarSign className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold tracking-tight">CurrencyXchange</h1>
              <p className="text-xs text-muted-foreground hidden sm:block">Fast & reliable currency conversion</p>
            </div>
          </div>
          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="hidden md:flex items-center gap-1.5">
              <Globe className="h-4 w-4" />
              <span>6 Currencies</span>
            </div>
            <div className="hidden md:flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4" />
              <span>Live Rates</span>
            </div>
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-medium">Online</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
        {/* Hero Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-2 pb-2"
        >
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">
            Convert currencies with <span className="text-primary">confidence</span>
          </h2>
          <p className="text-muted-foreground text-sm sm:text-base max-w-lg mx-auto">
            Track exchange rates, view historical trends, and save your favorite currency pairs.
          </p>
        </motion.div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Converter + Favorites */}
          <div className="lg:col-span-1 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.1 }}
            >
              <ConverterCard
                fromCurrency={fromCurrency}
                toCurrency={toCurrency}
                onFromChange={handleFromChange}
                onToChange={handleToChange}
                onSwap={handleSwap}
                isFavorite={isFavorite(fromCurrency, toCurrency)}
                onToggleFavorite={() => toggleFavorite(fromCurrency, toCurrency)}
              />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.2 }}
            >
              <FavoritePairs
                favorites={favorites}
                onRemove={removeFavorite}
                onSelect={handleSelectPair}
              />
            </motion.div>
          </div>

          {/* Right Column - Chart + Table */}
          <div className="lg:col-span-2 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.15 }}
            >
              <RateChart fromCurrency={fromCurrency} toCurrency={toCurrency} />
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: 0.25 }}
            >
              <ConversionTable baseCurrency={fromCurrency} />
            </motion.div>
          </div>
        </div>

        {/* Footer */}
        <footer className="text-center py-8 border-t border-border mt-12">
          <p className="text-xs text-muted-foreground">
            CurrencyXchange &copy; {new Date().getFullYear()} &middot; Exchange rates are for informational purposes only.
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            Rates sourced from global financial markets. Last sync: {new Date().toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}.
          </p>
        </footer>
      </main>
    </div>
  );
}
