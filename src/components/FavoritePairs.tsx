import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { getExchangeRate, currencies, convertAmount, formatCurrency } from '@/lib/currencies';
import { Star, X, ArrowRight } from 'lucide-react';
import { FavoritePair } from '@/hooks/useFavorites';
import { motion, AnimatePresence } from 'framer-motion';

interface FavoritePairsProps {
  favorites: FavoritePair[];
  onRemove: (from: string, to: string) => void;
  onSelect: (from: string, to: string) => void;
}

export function FavoritePairs({ favorites, onRemove, onSelect }: FavoritePairsProps) {
  const getCurrencyData = (code: string) => currencies.find(c => c.code === code);

  if (favorites.length === 0) {
    return (
      <Card className="border-0 shadow-lg shadow-primary/5">
        <CardHeader className="pb-3">
          <CardTitle className="text-base font-semibold flex items-center gap-2">
            <Star className="h-4 w-4 text-yellow-500" />
            Favorite Pairs
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-center py-8 text-muted-foreground">
            <Star className="h-10 w-10 mx-auto mb-3 text-muted-foreground/30" />
            <p className="text-sm">No favorite pairs yet.</p>
            <p className="text-xs mt-1">Click the star icon on the converter to add pairs.</p>
          </div>
        </CardContent>
      </Card>
    );
  }

  return (
    <Card className="border-0 shadow-lg shadow-primary/5">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold flex items-center gap-2">
          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
          Favorite Pairs
          <span className="text-xs font-normal text-muted-foreground ml-1">({favorites.length})</span>
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="grid gap-2">
          <AnimatePresence>
            {favorites.map(pair => {
              const fromData = getCurrencyData(pair.from);
              const toData = getCurrencyData(pair.to);
              const rate = getExchangeRate(pair.from, pair.to);

              return (
                <motion.div
                  key={`${pair.from}-${pair.to}`}
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                >
                  <div
                    className="flex items-center justify-between p-3 rounded-lg bg-muted/40 hover:bg-muted/70 transition-colors cursor-pointer group"
                    onClick={() => onSelect(pair.from, pair.to)}
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{fromData?.flag}</span>
                        <span className="font-semibold text-sm">{pair.from}</span>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
                      <div className="flex items-center gap-1.5">
                        <span className="text-base">{toData?.flag}</span>
                        <span className="font-semibold text-sm">{pair.to}</span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-primary tabular-nums">
                        {rate < 10 ? rate.toFixed(4) : rate.toFixed(2)}
                      </span>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-7 w-7 opacity-0 group-hover:opacity-100 transition-opacity text-muted-foreground hover:text-destructive"
                        onClick={e => {
                          e.stopPropagation();
                          onRemove(pair.from, pair.to);
                        }}
                      >
                        <X className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </CardContent>
    </Card>
  );
}
