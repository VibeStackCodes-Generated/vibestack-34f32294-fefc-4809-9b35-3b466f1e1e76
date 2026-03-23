import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { currencies } from '@/lib/currencies';

interface CurrencySelectorProps {
  value: string;
  onChange: (value: string) => void;
  label?: string;
}

export function CurrencySelector({ value, onChange, label }: CurrencySelectorProps) {
  const selected = currencies.find(c => c.code === value);

  return (
    <div className="flex flex-col gap-1.5">
      {label && <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{label}</span>}
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full h-12 text-base font-medium bg-muted/50 border-border hover:bg-muted transition-colors">
          <SelectValue>
            <span className="flex items-center gap-2">
              <span className="text-lg">{selected?.flag}</span>
              <span>{selected?.code}</span>
              <span className="text-muted-foreground text-sm hidden sm:inline">— {selected?.name}</span>
            </span>
          </SelectValue>
        </SelectTrigger>
        <SelectContent>
          {currencies.map(currency => (
            <SelectItem key={currency.code} value={currency.code}>
              <span className="flex items-center gap-2">
                <span className="text-lg">{currency.flag}</span>
                <span className="font-medium">{currency.code}</span>
                <span className="text-muted-foreground text-sm">— {currency.name}</span>
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}
