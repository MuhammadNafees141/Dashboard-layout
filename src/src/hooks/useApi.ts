import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { api } from '../api/client';
import { Customer } from '../api/types';

export const useKPIs = () => {
  return useQuery({
    queryKey: ['kpis'],
    queryFn: api.getKPIs
  });
};

export const useCharts = () => {
  return useQuery({
    queryKey: ['charts'],
    queryFn: api.getCharts
  });
};

export const useCustomers = (
page: number,
limit: number,
search: string,
status: string,
region: string,
sortBy: keyof Customer = 'lastActive',
sortDesc: boolean = true) =>
{
  return useQuery({
    queryKey: [
    'customers',
    page,
    limit,
    search,
    status,
    region,
    sortBy,
    sortDesc],

    queryFn: () =>
    api.getCustomers(page, limit, search, status, region, sortBy, sortDesc),
    placeholderData: (previousData) => previousData // Keep previous data while fetching new
  });
};

export const useAddCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (customer: Omit<Customer, 'id' | 'revenue' | 'orders' | 'status' | 'lastActive'>) =>
      api.addCustomer(customer),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    }
  });
};

export const useDeleteCustomer = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: (id: string) => api.deleteCustomer(id),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['customers'] });
    }
  });
};