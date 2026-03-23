import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { getConversionTable, currencies } from '@/lib/currencies';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { motion } from 'framer-motion';

interface ConversionTableProps {
  baseCurrency: string;
}

export function ConversionTable({ baseCurrency }: ConversionTableProps) {
  const tableData = useMemo(() => getConversionTable(baseCurrency), [baseCurrency]);
  const baseCurrencyData = currencies.find(c => c.code === baseCurrency);

  const amounts = [1, 10, 100, 1000];

  return (
    <Card className="border-0 shadow-lg shadow-primary/5">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-semibold">
          <span className="text-lg mr-1.5">{baseCurrencyData?.flag}</span>
          {baseCurrency} Conversion Table
        </CardTitle>
      </CardHeader>
      <CardContent className="pt-0">
        <div className="overflow-x-auto -mx-6 px-6">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">Currency</TableHead>
                {amounts.map(amt => (
                  <TableHead key={amt} className="text-xs font-semibold uppercase tracking-wider text-muted-foreground text-right">
                    {amt.toLocaleString()} {baseCurrency}
                  </TableHead>
                ))}
              </TableRow>
            </TableHeader>
            <TableBody>
              {tableData.map((row, i) => (
                <motion.tr
                  key={row.code}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className="border-border hover:bg-muted/50 transition-colors"
                >
                  <TableCell className="font-medium">
                    <span className="flex items-center gap-2">
                      <span className="text-base">{row.flag}</span>
                      <span>{row.code}</span>
                      <span className="text-muted-foreground text-xs hidden sm:inline">{row.name}</span>
                    </span>
                  </TableCell>
                  {amounts.map(amt => (
                    <TableCell key={amt} className="text-right tabular-nums font-medium text-sm">
                      {row.code === 'JPY'
                        ? Math.round(row.rate * amt).toLocaleString()
                        : (row.rate * amt).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </TableCell>
                  ))}
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  );
}
