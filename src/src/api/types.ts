export interface KPIData {
  id: string;
  title: string;
  value: number;
  format: 'currency' | 'number' | 'percentage';
  trend: number;
  sparkline: {date: string;value: number;}[];
}

export interface RevenueData {
  month: string;
  thisYear: number;
  lastYear: number;
}

export interface SalesData {
  quarter: string;
  online: number;
  inStore: number;
  mobile: number;
}

export interface CustomerGrowthData {
  month: string;
  new: number;
  returning: number;
}

export interface CategoryData {
  name: string;
  value: number;
  color: string;
}

export interface ChartData {
  revenue: RevenueData[];
  sales: SalesData[];
  growth: CustomerGrowthData[];
  categories: CategoryData[];
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  revenue: number;
  orders: number;
  status: 'Active' | 'Inactive' | 'Pending';
  region: 'North' | 'South' | 'East' | 'West';
  lastActive: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  totalPages: number;
}