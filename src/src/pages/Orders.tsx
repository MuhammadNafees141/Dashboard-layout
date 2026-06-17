import React, { useMemo, useState, useEffect } from 'react';
import { Search, Download, Filter, ChevronLeft, ChevronRight } from 'lucide-react';
import { clsx } from 'clsx';
import { motion } from 'framer-motion';
import { exportToCSV } from '../utils/exportReport';
import { toast } from '../utils/toast';
// Inline mock data for orders
const mockOrders = Array.from(
  {
    length: 45
  },
  (_, i) => {
    const statuses = ['Processing', 'Shipped', 'Delivered', 'Cancelled'];
    const status = statuses[Math.floor(Math.random() * statuses.length)];
    const date = new Date(Date.now() - Math.floor(Math.random() * 10000000000));
    return {
      id: `ORD-${(1000 + i).toString()}`,
      customer: [
      'James Smith',
      'Mary Johnson',
      'Robert Williams',
      'Patricia Brown',
      'John Jones'][
      Math.floor(Math.random() * 5)],
      total: Math.floor(Math.random() * 500) + 50,
      status,
      date: date.toISOString().split('T')[0]
    };
  }
);
export const Orders = () => {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [page, setPage] = useState(1);
  const rowsPerPage = 10;
  const filteredOrders = useMemo(() => {
    return mockOrders.
    filter((order) => {
      const matchesSearch =
      order.id.toLowerCase().includes(search.toLowerCase()) ||
      order.customer.toLowerCase().includes(search.toLowerCase());
      const matchesStatus =
      statusFilter === 'All' || order.status === statusFilter;
      return matchesSearch && matchesStatus;
    }).
    sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [search, statusFilter]);
  const totalPages = Math.ceil(filteredOrders.length / rowsPerPage);
  const paginatedOrders = useMemo(() => {
    const start = (page - 1) * rowsPerPage;
    return filteredOrders.slice(start, start + rowsPerPage);
  }, [filteredOrders, page]);
  // Reset page when filters change
  useEffect(() => setPage(1), [search, statusFilter]);
  const handleExport = () => {
    const rows = [
    ['Order ID', 'Customer', 'Total', 'Status', 'Date'],
    ...filteredOrders.map((o) => [
    o.id,
    o.customer,
    o.total.toString(),
    o.status,
    o.date]
    )];

    exportToCSV('orders-export.csv', rows);
    toast.success('Orders exported successfully!');
  };
  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Orders
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Track and manage customer orders.
          </p>
        </div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="glass-card rounded-xl flex flex-col overflow-hidden">
        {/* Controls */}
        <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-3">
            <div className="relative">
              <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                placeholder="Search orders..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white w-full sm:w-64 transition-shadow" />
              
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white cursor-pointer">
              
              <option value="All">All Status</option>
              <option value="Processing">Processing</option>
              <option value="Shipped">Shipped</option>
              <option value="Delivered">Delivered</option>
              <option value="Cancelled">Cancelled</option>
            </select>
          </div>

          <button
            onClick={handleExport}
            className="btn-trace-ignite flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium shadow-sm">
            
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>

        {/* Table Content */}
        <div className="overflow-x-auto relative min-h-[400px]">
          {filteredOrders.length === 0 ?
          <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-500">
              <Filter className="w-8 h-8 mb-2 opacity-50" />
              <p>No orders found matching your criteria.</p>
            </div> :

          <table className="w-full text-left border-collapse">
              <thead className="bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Order ID
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Date
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Total
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
                    Status
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
                {paginatedOrders.map((order) =>
              <tr
                key={order.id}
                className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
                
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                      {order.id}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-300">
                      {order.customer}
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">
                      {order.date}
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-slate-900 dark:text-white">
                      ${order.total.toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span
                    className={clsx(
                      'px-2.5 py-1 rounded-full text-xs font-medium',
                      order.status === 'Delivered' &&
                      'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
                      order.status === 'Processing' &&
                      'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
                      order.status === 'Shipped' &&
                      'bg-brand-purple/10 text-brand-purple dark:bg-brand-purple/20',
                      order.status === 'Cancelled' &&
                      'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400'
                    )}>
                    
                        {order.status}
                      </span>
                    </td>
                  </tr>
              )}
              </tbody>
            </table>
          }
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing <span className="font-medium text-slate-900 dark:text-white">{(page - 1) * rowsPerPage + 1}</span> to{' '}
            <span className="font-medium text-slate-900 dark:text-white">{Math.min(page * rowsPerPage, filteredOrders.length)}</span> of{' '}
            <span className="font-medium text-slate-900 dark:text-white">{filteredOrders.length}</span> orders
          </p>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(page - 1)}
              disabled={page <= 1}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            {(() => {
              const pages: (number | '...')[] = [];
              const start = Math.max(1, page - 1);
              const end = Math.min(totalPages, page + 1);
              if (start > 1) { pages.push(1); if (start > 2) pages.push('...'); }
              for (let i = start; i <= end; i++) pages.push(i);
              if (end < totalPages) { if (end < totalPages - 1) pages.push('...'); pages.push(totalPages); }
              return pages.map((p, i) =>
                p === '...' ? (
                  <span key={`ellipsis-${i}`} className="w-8 h-8 flex items-center justify-center text-xs text-slate-400">...</span>
                ) : (
                  <button
                    key={p}
                    onClick={() => setPage(p)}
                    className={clsx(
                      'min-w-[36px] h-9 rounded-lg text-sm font-medium transition-colors',
                      p === page
                        ? 'bg-brand-purple text-white'
                        : 'text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800'
                    )}
                  >
                    {p}
                  </button>
                )
              );
            })()}
            <button
              onClick={() => setPage(page + 1)}
              disabled={page >= totalPages}
              className="p-2 rounded-lg text-slate-500 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-30 disabled:pointer-events-none transition-colors"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </motion.div>
    </div>);
};