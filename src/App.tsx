import React from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { AppShell } from './src/components/layout/AppShell';
import { Dashboard } from './src/pages/Dashboard';
import { Analytics } from './src/pages/Analytics';
import { Customers } from './src/pages/Customers';
import { Orders } from './src/pages/Orders';
import { Reports } from './src/pages/Reports';
import { Settings } from './src/pages/Settings';
import { EmptyState } from './src/components/ui/States';
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000 // 5 minutes
    }
  }
});
export function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <AppShell>
        {(activeTab) => {
          switch (activeTab) {
            case 'dashboard':
              return <Dashboard />;
            case 'analytics':
              return <Analytics />;
            case 'customers':
              return <Customers />;
            case 'orders':
              return <Orders />;
            case 'reports':
              return <Reports />;
            case 'settings':
              return <Settings />;
            default:
              return (
                <div className="h-[calc(100vh-8rem)] flex items-center justify-center glass-card rounded-xl">
                  <EmptyState
                    title={`${activeTab.charAt(0).toUpperCase() + activeTab.slice(1)} Module`}
                    description="This module is currently under development. Please check back later." />
                  
                </div>);

          }
        }}
      </AppShell>
    </QueryClientProvider>);

}