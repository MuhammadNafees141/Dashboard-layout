import React, { useEffect, useState } from 'react';
import { useCustomers, useDeleteCustomer } from '../../hooks/useApi';
import { useStore } from '../../store/useStore';
import { LoadingSkeleton, ErrorState, EmptyState } from '../ui/States';
import { Customer } from '../../api/types';
import { toast } from '../../utils/toast';
import { Modal } from '../ui/Modal';
import {
  Search,
  Download,
  ChevronLeft,
  ChevronRight,
  ArrowUpDown,
  ArrowUp,
  ArrowDown,
  Trash2 } from
'lucide-react';
import { clsx } from 'clsx';
export const DataTable = () => {
  const { tableFilters, setTableFilters } = useStore();
  const [localSearch, setLocalSearch] = useState(tableFilters.search);
  const [sortBy, setSortBy] = useState<keyof Customer>('lastActive');
  const [sortDesc, setSortDesc] = useState(true);
  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      setTableFilters({
        search: localSearch,
        page: 1
      });
    }, 300);
    return () => clearTimeout(timer);
  }, [localSearch, setTableFilters]);
  const { data, isLoading, isError, isFetching } = useCustomers(
    tableFilters.page,
    10,
    tableFilters.search,
    tableFilters.status,
    tableFilters.region,
    sortBy,
    sortDesc
  );
  const handleSort = (column: keyof Customer) => {
    if (sortBy === column) {
      setSortDesc(!sortDesc);
    } else {
      setSortBy(column);
      setSortDesc(true);
    }
  };
  const deleteCustomer = useDeleteCustomer();
  const [confirmDelete, setConfirmDelete] = useState<{ id: string; name: string } | null>(null);
  const handleDelete = () => {
    if (!confirmDelete) return;
    deleteCustomer.mutate(confirmDelete.id, {
      onSuccess: () => {
        toast.success(`Customer "${confirmDelete.name}" deleted`);
        setConfirmDelete(null);
      },
      onError: () => toast.error('Failed to delete customer'),
    });
  };
  const handleExport = () => {
    alert('Exported!');
  };
  const SortIcon = ({ column }: {column: keyof Customer;}) => {
    if (sortBy !== column)
    return (
      <ArrowUpDown className="w-4 h-4 text-slate-400 opacity-0 group-hover:opacity-100 transition-opacity" />);

    return sortDesc ?
    <ArrowDown className="w-4 h-4 text-brand-purple" /> :

    <ArrowUp className="w-4 h-4 text-brand-purple" />;

  };
  return (
    <div className="glass-card rounded-xl flex flex-col overflow-hidden mb-6">
      {/* Header & Controls */}
      <div className="p-6 border-b border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <h3 className="text-lg font-semibold text-slate-900 dark:text-white">
          Customer Transactions
        </h3>

        <div className="flex flex-wrap items-center gap-3">
          <div className="relative w-full sm:max-w-[220px]">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search customers..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-9 pr-4 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white w-full transition-shadow" />
            
          </div>

          <select
            value={tableFilters.status}
            onChange={(e) =>
            setTableFilters({
              status: e.target.value,
              page: 1
            })
            }
            className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white cursor-pointer">
            
            <option value="All">All Status</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
            <option value="Inactive">Inactive</option>
          </select>

          <select
            value={tableFilters.region}
            onChange={(e) =>
            setTableFilters({
              region: e.target.value,
              page: 1
            })
            }
            className="px-3 py-2 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white cursor-pointer">
            
            <option value="All">All Regions</option>
            <option value="North">North</option>
            <option value="South">South</option>
            <option value="East">East</option>
            <option value="West">West</option>
          </select>

          <button
            onClick={handleExport}
            className="btn-trace-ignite flex items-center gap-2 px-4 py-2 bg-slate-900 text-white rounded-lg text-sm font-medium shadow-sm">
            
            <Download className="w-4 h-4" />
            <span>Export</span>
          </button>
        </div>
      </div>

      {/* Table Content */}
      <div className="overflow-x-auto relative min-h-[400px]">
        {isError ?
        <div className="absolute inset-0 flex items-center justify-center">
            <ErrorState />
          </div> :
        isLoading && !data ?
        <div className="p-6 space-y-4">
            {Array.from({
            length: 5
          }).map((_, i) =>
          <LoadingSkeleton key={i} className="h-12 w-full" />
          )}
          </div> :
        data?.data.length === 0 ?
        <div className="absolute inset-0 flex items-center justify-center">
            <EmptyState />
          </div> :

        <table className="w-full text-left border-collapse">
            <thead className="bg-slate-50/80 dark:bg-slate-900/80 backdrop-blur-sm sticky top-0 z-10">
              <tr>
                {[
              {
                key: 'id',
                label: '#'
              },
              {
                key: 'name',
                label: 'Customer Name'
              },
              {
                key: 'revenue',
                label: 'Revenue'
              },
              {
                key: 'orders',
                label: 'Orders'
              },
              {
                key: 'status',
                label: 'Status'
              },
              {
                key: 'region',
                label: 'Region'
              },
              {
                key: 'lastActive',
                label: 'Last Active'
              }].
              map((col) =>
              <th
                key={col.key}
                onClick={() => handleSort(col.key as keyof Customer)}
                className="px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider cursor-pointer group hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors whitespace-nowrap">
                
                    <div className="flex items-center gap-2">
                      {col.label}
                      <SortIcon column={col.key as keyof Customer} />
                    </div>
                  </th>
              )}
                  <th className="px-3 sm:px-6 py-3 sm:py-4 text-[10px] sm:text-xs font-semibold text-slate-500 dark:text-slate-400 uppercase tracking-wider whitespace-nowrap w-10 sm:w-16"></th>
              </tr>
            </thead>
            <tbody
            className={clsx(
              'divide-y divide-slate-200 dark:divide-slate-700 transition-opacity duration-200',
              isFetching && 'opacity-50'
            )}>
            
              {data?.data.map((row) =>
            <tr
              key={row.id}
              className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group">
              
                  <td className="px-3 sm:px-6 py-2 sm:py-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 font-medium whitespace-nowrap">
                    {row.id}
                  </td>
                  <td className="px-3 sm:px-6 py-2 sm:py-4 text-xs sm:text-sm text-slate-900 dark:text-white font-medium whitespace-nowrap">
                    {row.name}
                  </td>
                  <td className="px-3 sm:px-6 py-2 sm:py-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    ${row.revenue.toLocaleString()}
                  </td>
                  <td className="px-3 sm:px-6 py-2 sm:py-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {row.orders}
                  </td>
                  <td className="px-3 sm:px-6 py-2 sm:py-4">
                    <span
                  className={clsx(
                    'px-1.5 sm:px-2.5 py-0.5 sm:py-1 rounded-full text-[10px] sm:text-xs font-medium whitespace-nowrap',
                    row.status === 'Active' &&
                    'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400',
                    row.status === 'Pending' &&
                    'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400',
                    row.status === 'Inactive' &&
                    'bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-400'
                  )}>
                  
                      {row.status}
                    </span>
                  </td>
                  <td className="px-3 sm:px-6 py-2 sm:py-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 whitespace-nowrap">
                    {row.region}
                  </td>
                  <td className="px-3 sm:px-6 py-2 sm:py-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 whitespace-nowrap">
                    {row.lastActive}
                  </td>
                  <td className="px-3 sm:px-6 py-2 sm:py-4">
                    <button
                      onClick={() => setConfirmDelete({ id: row.id, name: row.name })}
                      className="p-1.5 text-slate-400 hover:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors md:opacity-0 md:group-hover:opacity-100"
                      title="Delete customer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
            )}
            </tbody>
          </table>
        }
      </div>

      {/* Pagination */}
      {/* Delete Confirmation */}
      <Modal
        open={!!confirmDelete}
        onClose={() => setConfirmDelete(null)}
        title="Delete Customer"
      >
        <div className="p-6">
          <p className="text-sm text-slate-600 dark:text-slate-300">
            Are you sure you want to delete <strong className="text-slate-900 dark:text-white">{confirmDelete?.name}</strong>? This action cannot be undone.
          </p>
        </div>
        <div className="flex items-center justify-end gap-3 p-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setConfirmDelete(null)}
            className="px-4 py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleDelete}
            className="px-4 py-2 text-sm font-medium text-white bg-red-500 hover:bg-red-600 rounded-lg transition-colors"
          >
            Delete
          </button>
        </div>
      </Modal>

      {data && data.totalPages > 0 &&
      <div className="p-4 border-t border-slate-200 dark:border-slate-700 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50/50 dark:bg-slate-900/50">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            Showing{' '}
            <span className="font-medium text-slate-900 dark:text-white">
              {(data.page - 1) * 10 + 1}
            </span>{' '}
            to{' '}
            <span className="font-medium text-slate-900 dark:text-white">
              {Math.min(data.page * 10, data.total)}
            </span>{' '}
            of{' '}
            <span className="font-medium text-slate-900 dark:text-white">
              {data.total}
            </span>{' '}
            results
          </p>
          <div className="flex items-center gap-2">
            <button
            onClick={() =>
            setTableFilters({
              page: Math.max(1, data.page - 1)
            })
            }
            disabled={data.page === 1}
            className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors min-h-[40px] min-w-[40px]">
            
              <ChevronLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-1">
              {Array.from({
              length: Math.min(5, data.totalPages)
            }).map((_, idx) => {
              // Simple pagination logic for demo
              let pageNum = idx + 1;
              if (data.totalPages > 5 && data.page > 3) {
                pageNum = data.page - 2 + idx;
                if (pageNum > data.totalPages)
                pageNum = data.totalPages - (4 - idx);
              }
              return (
                <button
                  key={pageNum}
                  onClick={() =>
                  setTableFilters({
                    page: pageNum
                  })
                  }
                  className={clsx(
                    'min-w-[36px] h-9 rounded-lg text-sm font-medium transition-colors',
                    data.page === pageNum ?
                    'bg-brand-purple text-white' :
                    'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                  )}>
                  
                    {pageNum}
                  </button>);

            })}
            </div>
            <button
            onClick={() =>
            setTableFilters({
              page: Math.min(data.totalPages, data.page + 1)
            })
            }
            disabled={data.page === data.totalPages}
            className="p-2.5 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors min-h-[40px] min-w-[40px]">
            
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      }
    </div>);

};