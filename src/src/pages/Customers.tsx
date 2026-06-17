import React, { useState } from 'react';
import { DataTable } from '../components/dashboard/DataTable';
import { useKPIs, useAddCustomer } from '../hooks/useApi';
import { AnimatedNumber } from '../components/ui/AnimatedNumber';
import { LoadingSkeleton } from '../components/ui/States';
import { Modal } from '../components/ui/Modal';
import { Users, UserPlus, UserCheck } from 'lucide-react';
import { toast } from '../utils/toast';
import { validate, rules, ValidationErrors } from '../utils/validation';
import { clsx } from 'clsx';
const initialForm = { name: '', email: '', region: '' };
export const Customers = () => {
  const { data: kpis, isLoading } = useKPIs();
  const totalCustomers = kpis?.find((k) => k.id === 'customers')?.value || 0;
  const [showAddModal, setShowAddModal] = useState(false);
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState<ValidationErrors>({});
  const addCustomer = useAddCustomer();
  const handleAdd = () => {
    const validationErrors = validate([
      rules.required('name', 'Full name'),
      rules.minLength('name', 2, 'Full name'),
      rules.required('email', 'Email'),
      rules.email('email'),
      rules.required('region', 'Region'),
    ], form);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    addCustomer.mutate(
      { name: form.name.trim(), email: form.email.trim(), region: form.region },
      {
        onSuccess: () => {
          toast.success(`Customer "${form.name}" added successfully`);
          setForm(initialForm);
          setErrors({});
          setShowAddModal(false);
        },
        onError: () => {
          toast.error('Failed to add customer');
        }
      }
    );
  };
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
        <div>
          <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
            Customers
          </h2>
          <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">
            Manage your customer base and view transaction history.
          </p>
        </div>
        <button
          onClick={() => setShowAddModal(true)}
          className="btn-trace-ignite px-4 py-2 bg-gradient-to-r from-slate-800 to-brand-purple text-white rounded-lg text-sm font-medium shadow-sm flex items-center gap-2"
        >
          <UserPlus className="w-4 h-4" /> Add Customer
        </button>
      </div>

      <Modal open={showAddModal} onClose={() => setShowAddModal(false)} title="Add New Customer">
        <div className="p-4 sm:p-6 space-y-3 sm:space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Full Name *</label>
            <input
              type="text"
              value={form.name}
              onChange={(e) => { setForm({ ...form, name: e.target.value }); if (errors.name) setErrors({ ...errors, name: '' }); }}
              placeholder="Enter your full name"
              className={clsx('w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white', errors.name ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700')}
            />
            {errors.name && <p className="mt-1 text-xs text-red-500">{errors.name}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Email *</label>
            <input
              type="email"
              value={form.email}
              onChange={(e) => { setForm({ ...form, email: e.target.value }); if (errors.email) setErrors({ ...errors, email: '' }); }}
              placeholder="Enter your email"
              className={clsx('w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white', errors.email ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700')}
            />
            {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1">Region *</label>
            <select
              value={form.region}
              onChange={(e) => { setForm({ ...form, region: e.target.value }); if (errors.region) setErrors({ ...errors, region: '' }); }}
              className={clsx('w-full px-3 py-2 bg-slate-50 dark:bg-slate-900 border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-brand-purple/50 dark:text-white cursor-pointer', errors.region ? 'border-red-400 dark:border-red-500' : 'border-slate-200 dark:border-slate-700')}
            >
              <option value="" disabled>Select a region</option>
              <option value="North">North</option>
              <option value="South">South</option>
              <option value="East">East</option>
              <option value="West">West</option>
            </select>
            {errors.region && <p className="mt-1 text-xs text-red-500">{errors.region}</p>}
          </div>
        </div>
        <div className="flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-2 sm:gap-3 p-4 sm:p-6 border-t border-slate-200 dark:border-slate-700">
          <button
            onClick={() => setShowAddModal(false)}
            className="w-full sm:w-auto px-4 py-2.5 sm:py-2 text-sm font-medium text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleAdd}
            className="btn-trace-ignite w-full sm:w-auto px-4 py-2.5 sm:py-2 text-sm font-medium text-white bg-gradient-to-r from-slate-800 to-brand-purple rounded-lg shadow-sm"
          >
            Add Customer
          </button>
        </div>
      </Modal>

      {/* Customer Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 mb-6">
        {isLoading ?
        Array.from({
          length: 3
        }).map((_, i) => <LoadingSkeleton key={i} className="h-24" />) :

        <>
            <div className="glass-card rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1 truncate">
                  Total Customers
                </p>
                <AnimatedNumber
                value={totalCustomers}
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white" />
              
              </div>
              <div className="p-2 sm:p-3 bg-brand-purple/10 rounded-lg text-brand-purple flex-shrink-0">
                <Users className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1 truncate">
                  Active This Month
                </p>
                <AnimatedNumber
                value={totalCustomers * 0.65}
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white" />
              
              </div>
              <div className="p-2 sm:p-3 bg-brand-teal/10 rounded-lg text-brand-teal flex-shrink-0">
                <UserCheck className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>
            <div className="glass-card rounded-xl p-4 sm:p-5 flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mb-1 truncate">
                  New Signups
                </p>
                <AnimatedNumber
                value={totalCustomers * 0.12}
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white" />
              
              </div>
              <div className="p-2 sm:p-3 bg-brand-coral/10 rounded-lg text-brand-coral flex-shrink-0">
                <UserPlus className="w-5 h-5 sm:w-6 sm:h-6" />
              </div>
            </div>
          </>
        }
      </div>

      <DataTable />
    </div>);

};