import { RootLayout } from '@/pages/root-layout/root-layout';
import { Users } from '@/pages/use-query/components/users';
import { createBrowserRouter } from 'react-router';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    children: [
      {
        index: true,
        Component: Users,
      },
    ],
  },
]);
