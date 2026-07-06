import React from 'react';
import ReactDOM from 'react-dom/client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { UsersPage } from './pages/UsersPage';

// QueryClient holds the cache; the Provider makes the hooks work anywhere.
const queryClient = new QueryClient();

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <UsersPage />
    </QueryClientProvider>
  </React.StrictMode>,
);
