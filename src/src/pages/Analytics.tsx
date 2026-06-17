import React from 'react';
import { DashboardCharts } from '../components/dashboard/Charts';
import { useKPIs } from '../hooks/useApi';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import { LoadingSkeleton } from '../components/ui/States';
import { BarChart3, TrendingUp, Users, Activity } from 'lucide-react';
export const Analytics = () => {
  const { data: kpis, isLoading } = useKPIs();
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Analytics
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Deep dive into your business performance metrics.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <select className="px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 focus:outline-none focus:ring-2 focus:ring-brand-purple/50">
            <option>This Month</option>
            <option>Last Month</option>
            <option>This Quarter</option>
            <option>This Year</option>
          </select>
        </div>
      </div>

      {/* Mini Stats Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        {isLoading ?
        Array.from({
          length: 4
        }).map((_, i) => <LoadingSkeleton key={i} className="h-24" />) :

        <>
            <div className="glass-card rounded-xl p-5 flex items-center gap-4">
              <div className="p-3 bg-brand-purple/10 rounded-lg text-brand-purple">
                <Activity className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Active Sessions
                </p>
                <AnimatedNumber
                value={8432}
                className="text-xl font-bold text-slate-900 dark:text-white" />
              
              </div>
            </div>
            <div className="glass-card rounded-xl p-5 flex items-center gap-4">
              <div className="p-3 bg-brand-teal/10 rounded-lg text-brand-teal">
                <Users className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Bounce Rate
                </p>
                <AnimatedNumber
                value={42.3}
                format="percentage"
                className="text-xl font-bold text-slate-900 dark:text-white" />
              
              </div>
            </div>
            <div className="glass-card rounded-xl p-5 flex items-center gap-4">
              <div className="p-3 bg-brand-coral/10 rounded-lg text-brand-coral">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Avg. Session Duration
                </p>
                <p className="text-xl font-bold text-slate-900 dark:text-white">
                  2m 45s
                </p>
              </div>
            </div>
            <div className="glass-card rounded-xl p-5 flex items-center gap-4">
              <div className="p-3 bg-blue-500/10 rounded-lg text-blue-500">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Page Views
                </p>
                <AnimatedNumber
                value={124592}
                className="text-xl font-bold text-slate-900 dark:text-white" />
              
              </div>
            </div>
          </>
        }
      </div>

      <DashboardCharts />
    </div>);

};