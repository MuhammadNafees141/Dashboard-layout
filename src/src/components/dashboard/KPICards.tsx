import React from 'react';
import { useKPIs } from '../../hooks/useApi';
import { AnimatedNumber } from '../ui/AnimatedNumber';
import { LoadingSkeleton, ErrorState } from '../ui/States';
import {
  TrendingUp,
  TrendingDown,
  DollarSign,
  Users,
  ShoppingCart,
  Activity,
  Target } from
'lucide-react';
import { ResponsiveContainer, LineChart, Line } from 'recharts';
import { clsx } from 'clsx';
const iconMap: Record<string, React.ReactNode> = {
  revenue: <DollarSign className="w-6 h-6 text-brand-purple" />,
  customers: <Users className="w-6 h-6 text-brand-teal" />,
  orders: <ShoppingCart className="w-6 h-6 text-brand-coral" />,
  growth: <Activity className="w-6 h-6 text-brand-purple" />,
  conversion: <Target className="w-6 h-6 text-brand-teal" />
};
export const KPICards = () => {
  const { data: kpis, isLoading, isError, refetch } = useKPIs();
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
        {Array.from({
          length: 5
        }).map((_, i) =>
        <LoadingSkeleton key={i} className="h-36" />
        )}
      </div>);

  }
  if (isError || !kpis) {
    return (
      <div className="h-36 mb-6 glass-card rounded-xl">
        <ErrorState onRetry={() => refetch()} />
      </div>);

  }
  if (kpis.length === 0) {
    return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
          {Array.from({ length: 5 }).map((_, i) =>
            <div key={i} className="glass-card rounded-xl p-5 flex flex-col items-center justify-center text-slate-400 dark:text-slate-500">
              <p className="text-sm">No data yet</p>
            </div>
          )}
        </div>);
  }
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 mb-6">
      {kpis.map((kpi) => {
        const isPositive = kpi.trend >= 0;
        return (
          <div
            key={kpi.id}
            className="glass-card rounded-xl p-5 flex flex-col relative overflow-hidden group">
            
            <div className="flex justify-between items-start mb-4">
              <div className="p-2 bg-slate-100 dark:bg-slate-800 rounded-lg">
                {iconMap[kpi.id]}
              </div>
              <div
                className={clsx(
                  'flex items-center gap-1 text-xs font-medium px-2 py-1 rounded-full',
                  isPositive ?
                  'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' :
                  'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                )}>
                
                {isPositive ?
                <TrendingUp className="w-3 h-3" /> :

                <TrendingDown className="w-3 h-3" />
                }
                {isPositive ? '+' : ''}
                {kpi.trend}%
              </div>
            </div>

            <div className="mt-auto">
              <p className="text-sm text-slate-500 dark:text-slate-400 mb-1">
                {kpi.title}
              </p>
              <AnimatedNumber
                value={kpi.value}
                format={kpi.format}
                className="text-2xl font-bold text-slate-900 dark:text-white" />
              
            </div>

            {/* Mini Sparkline */}
            <div className="absolute bottom-0 left-0 right-0 h-12 opacity-30 group-hover:opacity-50 transition-opacity pointer-events-none">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={kpi.sparkline}>
                  <Line
                    type="monotone"
                    dataKey="value"
                    stroke={isPositive ? '#10B981' : '#EF4444'}
                    strokeWidth={2}
                    dot={false} />
                  
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>);

      })}
    </div>);

};