// import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import { RouterProvider } from 'react-router/dom';
import { router } from '@/router/router';
import { ThemeProvider } from '@/theme/theme-provider';

export const reactRender = () =>
  createRoot(document.getElementById('root')!).render(
    // <StrictMode>
    <ThemeProvider
      defaultTheme='dark'
      storageKey='vite-ui-theme'
    >
      <RouterProvider router={router} />
    </ThemeProvider>,
    // </StrictMode>,
  );

reactRender();
