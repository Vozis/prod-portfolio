import { ThemeProvider } from 'next-themes';
import { FC, PropsWithChildren } from 'react';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ToastContainer } from 'react-toastify';

import Layout from '@/layout/Layout';

import HeadProvider from '@/providers/head-provider/HeadProvider';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 1,
    },
  },
});

const MainProvider: FC<PropsWithChildren<unknown>> = ({ children }) => {
  return (
    <HeadProvider>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider attribute={'class'} enableSystem defaultTheme="system">
          <Layout>{children}</Layout>
          <ToastContainer
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            limit={3}
          />
        </ThemeProvider>
      </QueryClientProvider>
    </HeadProvider>
  );
};

export default MainProvider;
