import { KPIData, ChartData, Customer, PaginatedResponse } from './types';
import { request } from './request';

const API_BASE = 'http://localhost:3001';

export const api = {
  getKPIs: async (): Promise<KPIData[]> => {
    return request.get<KPIData[]>(`${API_BASE}/kpis`);
  },

  getCharts: async (): Promise<ChartData> => {
    return request.get<ChartData>(`${API_BASE}/charts`);
  },

  getCustomers: async (
  page: number,
  limit: number,
  search: string,
  status: string,
  region: string,
  sortBy: keyof Customer = 'lastActive',
  sortDesc: boolean = true)
  : Promise<PaginatedResponse<Customer>> => {
    const params: Record<string, string | number | boolean> = {
      _page: page,
      _limit: limit,
      _sort: sortBy,
      _order: sortDesc ? 'desc' : 'asc',
    };

    if (search) params.q = search;
    if (status && status !== 'All') params.status = status;
    if (region && region !== 'All') params.region = region;

    const url = new URL(`${API_BASE}/customers`);
    Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, String(v)));

    const response = await fetch(url.toString());
    const total = parseInt(response.headers.get('x-total-count') || '0', 10);
    const data: Customer[] = await response.json();
    const totalPages = Math.ceil(total / limit);

    return { data, total, page, totalPages };
  },

  addCustomer: async (customer: Omit<Customer, 'id' | 'revenue' | 'orders' | 'status' | 'lastActive'>): Promise<Customer> => {
    return request.post<Customer>(`${API_BASE}/customers`, customer);
  },

  deleteCustomer: async (id: string): Promise<void> => {
    await fetch(`${API_BASE}/customers/${id}`, { method: 'DELETE' });
  }
};