import { KPICards } from '../components/dashboard/KPICards';
import { DashboardCharts } from '../components/dashboard/Charts';
import { DataTable } from '../components/dashboard/DataTable';
import { exportToCSV } from '../utils/exportReport';
import { toast } from '../utils/toast';
import { useKPIs } from '../hooks/useApi';
export const Dashboard = () => {
  const { data: kpis } = useKPIs();
  const handleGenerateReport = () => {
    if (!kpis) {
      toast.error('Data not ready yet');
      return;
    }
    const rows = [
    ['Metric', 'Value', 'Trend (%)'],
    ...kpis.map((kpi) => [
    kpi.title,
    kpi.value.toString(),
    kpi.trend.toString()]
    )];

    exportToCSV('dashboard-report.csv', rows);
    toast.success('Dashboard report generated successfully!');
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Overview
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Track your key metrics and performance indicators.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button className="w-full sm:w-auto px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors shadow-sm">
            Last 30 Days
          </button>
          <button
            onClick={handleGenerateReport}
            className="w-full sm:w-auto btn-trace-ignite px-4 py-2 bg-gradient-to-r from-slate-800 to-brand-purple text-white rounded-lg text-sm font-medium shadow-sm">
            Generate Report
          </button>
        </div>
      </div>

      <KPICards />
      <DashboardCharts />
      <DataTable />
    </div>);

};