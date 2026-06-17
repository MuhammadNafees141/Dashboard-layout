import React from 'react';
import { exportToCSV } from '../utils/exportReport';
import { toast } from '../utils/toast';
import {
  FileText,
  Download,
  TrendingUp,
  Users,
  ShoppingCart,
  Package } from
'lucide-react';
import { useKPIs, useCustomers } from '../hooks/useApi';
export const Reports = () => {
  const { data: kpis } = useKPIs();
  const { data: customersData } = useCustomers(1, 100, '', 'All', 'All');
  const handleGenerateReport = (type: string) => {
    if (type === 'Revenue') {
      if (!kpis) return toast.error('Data not ready');
      const rows = [
      ['Metric', 'Value'],
      ...kpis.map((k) => [k.title, k.value.toString()])];

      exportToCSV('revenue-report.csv', rows);
      toast.success('Revenue report generated!');
    } else if (type === 'Customers') {
      if (!customersData) return toast.error('Data not ready');
      const rows = [
      ['ID', 'Name', 'Revenue', 'Status', 'Region'],
      ...customersData.data.map((c) => [
      c.id,
      c.name,
      c.revenue.toString(),
      c.status,
      c.region]
      )];

      exportToCSV('customers-report.csv', rows);
      toast.success('Customers report generated!');
    } else {
      // Generic mock export
      exportToCSV(`${type.toLowerCase()}-report.csv`, [
      ['Column 1', 'Column 2'],
      ['Data 1', 'Data 2']]
      );
      toast.success(`${type} report generated!`);
    }
  };
  const reports = [
  {
    id: 'revenue',
    title: 'Revenue & Financials',
    desc: 'Comprehensive breakdown of revenue, expenses, and profit margins.',
    icon: TrendingUp,
    color: 'text-brand-purple',
    bg: 'bg-brand-purple/10'
  },
  {
    id: 'customers',
    title: 'Customer Demographics',
    desc: 'Detailed analysis of customer segments, regions, and activity.',
    icon: Users,
    color: 'text-brand-teal',
    bg: 'bg-brand-teal/10'
  },
  {
    id: 'orders',
    title: 'Order Fulfillment',
    desc: 'Metrics on order processing times, shipping, and delivery rates.',
    icon: ShoppingCart,
    color: 'text-brand-coral',
    bg: 'bg-brand-coral/10'
  },
  {
    id: 'inventory',
    title: 'Inventory Status',
    desc: 'Current stock levels, reorder points, and product performance.',
    icon: Package,
    color: 'text-blue-500',
    bg: 'bg-blue-500/10'
  }];

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
          Reports
        </h2>
        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
          Generate and download detailed reports for your business.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {reports.map((report) => {
          const Icon = report.icon;
          return (
            <div
              key={report.id}
              className="glass-card rounded-xl p-6 flex flex-col h-full">
              
              <div className="flex items-start gap-4 mb-4">
                <div className={`p-3 rounded-lg ${report.bg} ${report.color}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
                    {report.title}
                  </h3>
                  <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                    {report.desc}
                  </p>
                </div>
              </div>
              <div className="mt-auto pt-4 border-t border-slate-100 dark:border-slate-800 flex justify-end">
                <button
                  onClick={() =>
                  handleGenerateReport(report.title.split(' ')[0])
                  }
                  className="flex items-center gap-2 px-4 py-2 bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-200 rounded-lg hover:bg-slate-200 dark:hover:bg-slate-700 transition-colors text-sm font-medium">
                  
                  <Download className="w-4 h-4" /> Generate CSV
                </button>
              </div>
            </div>);

        })}
      </div>
    </div>);

};