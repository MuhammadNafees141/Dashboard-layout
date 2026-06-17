import React from 'react';
import { useCharts } from '../../hooks/useApi';
import { LoadingSkeleton, ErrorState } from '../ui/States';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  BarChart,
  Bar,
  AreaChart,
  Area,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend } from
'recharts';
const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 p-3 rounded-lg shadow-lg">
        <p className="font-medium text-slate-900 dark:text-white mb-2">
          {label}
        </p>
        {payload.map((entry: any, index: number) =>
        <div key={index} className="flex items-center gap-2 text-sm">
            <div
            className="w-3 h-3 rounded-full"
            style={{
              backgroundColor: entry.color
            }} />
          
            <span className="text-slate-600 dark:text-slate-300 capitalize">
              {entry.name}:
            </span>
            <span className="font-medium text-slate-900 dark:text-white">
              {typeof entry.value === 'number' && entry.value > 1000 ?
            `$${entry.value.toLocaleString()}` :
            entry.value.toLocaleString()}
            </span>
          </div>
        )}
      </div>);

  }
  return null;
};
export const DashboardCharts = () => {
  const { data, isLoading, isError, refetch } = useCharts();
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 mb-6">
        <LoadingSkeleton className="col-span-1 h-72" />
        <LoadingSkeleton className="col-span-1 h-72" />
        <LoadingSkeleton className="col-span-1 h-72" />
        <LoadingSkeleton className="col-span-1 h-72" />
      </div>);

  }
  if (isError || !data) {
    return (
      <div className="h-96 mb-6 glass-card rounded-xl">
        <ErrorState onRetry={() => refetch()} />
      </div>);

  }
  if (!data.revenue || data.revenue.length === 0) {
    return (
      <div className="h-96 mb-6 glass-card rounded-xl flex items-center justify-center">
        <div className="text-center text-slate-400 dark:text-slate-500">
          <p className="text-lg font-medium">No chart data yet</p>
          <p className="text-sm mt-1">Add customers or seed data to see charts</p>
        </div>
      </div>);
  }
  const renderCustomLabel = ({ cx, cy, midAngle, innerRadius, outerRadius, percent, name, payload }: any) => {
    const RADIAN = Math.PI / 180;
    const radius = outerRadius + 40;
    const x = cx + radius * Math.cos(-midAngle * RADIAN);
    const y = cy + radius * Math.sin(-midAngle * RADIAN);
    const sx = cx + (outerRadius + 12) * Math.cos(-midAngle * RADIAN);
    const sy = cy + (outerRadius + 12) * Math.sin(-midAngle * RADIAN);
    const textAnchor = x > cx ? 'start' : 'end';
    const color = payload?.color || '#94A3B8';
    return (
      <g>
        <line x1={sx} y1={sy} x2={x} y2={y} stroke={color} strokeWidth={1.5} />
        <line x1={x} y1={y} x2={x + (x > cx ? 8 : -8)} y2={y} stroke={color} strokeWidth={1.5} />
        <text x={x + (x > cx ? 10 : -10)} y={y} textAnchor={textAnchor} fill={color} fontSize={12} fontWeight={500}>
          {name}
        </text>
      </g>
    );
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-2 gap-6 mb-6">
      {/* Chart 1: Revenue Trend */}
      <div className="glass-card rounded-xl p-4 sm:p-6 overflow-hidden">
        <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-4 sm:mb-6">
          Revenue Trend
        </h3>
        <div className="h-52 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={data.revenue}
              margin={{
                top: 5,
                right: 20,
                bottom: 5,
                left: 0
              }}>
              
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#334155"
                opacity={0.2} />
              
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748B'
                }}
                dy={10} />
              
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748B'
                }}
                tickFormatter={(value) => `$${value / 1000}k`}
                dx={-10} />
              
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{
                  paddingTop: '20px'
                }} />
              
              <Line
                type="monotone"
                dataKey="thisYear"
                name="This Year"
                stroke="#7C3AED"
                strokeWidth={3}
                dot={{
                  r: 4
                }}
                activeDot={{
                  r: 6
                }} />
              
              <Line
                type="monotone"
                dataKey="lastYear"
                name="Last Year"
                stroke="#0D9488"
                strokeWidth={3}
                strokeDasharray="5 5"
                dot={{
                  r: 4
                }} />
              
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 2: Sales by Channel */}
      <div className="glass-card rounded-xl p-4 sm:p-6 overflow-hidden">
        <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-4 sm:mb-6">
          Sales by Channel
        </h3>
        <div className="h-52 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart
              data={data.sales}
              margin={{
                top: 5,
                right: 0,
                bottom: 5,
                left: -20
              }}>
              
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#334155"
                opacity={0.2} />
              
              <XAxis
                dataKey="quarter"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748B'
                }}
                dy={10} />
              
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748B'
                }}
                tickFormatter={(val) => `$${val / 1000}k`} />
              
              <Tooltip
                content={<CustomTooltip />}
                cursor={{
                  fill: '#334155',
                  opacity: 0.1
                }} />
              
              <Legend
                wrapperStyle={{
                  paddingTop: '20px'
                }} />
              
              <Bar
                dataKey="online"
                name="Online"
                fill="#7C3AED"
                radius={[4, 4, 0, 0]} />
              
              <Bar
                dataKey="inStore"
                name="In-Store"
                fill="#0D9488"
                radius={[4, 4, 0, 0]} />
              
              <Bar
                dataKey="mobile"
                name="Mobile"
                fill="#F97316"
                radius={[4, 4, 0, 0]} />
              
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 3: Customer Growth */}
      <div className="glass-card rounded-xl p-4 sm:p-6 overflow-hidden">
        <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-4 sm:mb-6">
          Customer Growth
        </h3>
        <div className="h-52 sm:h-72">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={data.growth}
              margin={{
                top: 5,
                right: 0,
                bottom: 5,
                left: -20
              }}>
              
              <defs>
                <linearGradient id="colorNew" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#7C3AED" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#7C3AED" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorReturning" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0D9488" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#0D9488" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                vertical={false}
                stroke="#334155"
                opacity={0.2} />
              
              <XAxis
                dataKey="month"
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748B'
                }}
                dy={10} />
              
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{
                  fill: '#64748B'
                }} />
              
              <Tooltip content={<CustomTooltip />} />
              <Legend
                wrapperStyle={{
                  paddingTop: '20px'
                }} />
              
              <Area
                type="monotone"
                dataKey="new"
                name="New"
                stroke="#7C3AED"
                fillOpacity={1}
                fill="url(#colorNew)" />
              
              <Area
                type="monotone"
                dataKey="returning"
                name="Returning"
                stroke="#0D9488"
                fillOpacity={1}
                fill="url(#colorReturning)" />
              
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Chart 4: Category Distribution */}
      <div className="glass-card rounded-xl p-4 sm:p-6 flex flex-col overflow-hidden">
        <h3 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white mb-2">
          Categories
        </h3>
        <div className="flex-1 relative min-h-[240px] sm:min-h-[320px]">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={data.categories}
                cx="50%"
                cy="50%"
                innerRadius={70}
                outerRadius={100}
                paddingAngle={4}
                dataKey="value"
                label={renderCustomLabel}
                labelLine={false}
                stroke="none">
                
                {data.categories.map((entry, index) =>
                <Cell key={`cell-${index}`} fill={entry.color} />
                )}
              </Pie>
              <Tooltip content={<CustomTooltip />} />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="text-center">
              <p className="text-2xl font-bold text-slate-900 dark:text-white">
                {data.categories.reduce((s, c) => s + c.value, 0)}%
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Total
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>);

};