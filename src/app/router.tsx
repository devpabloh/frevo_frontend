import { createBrowserRouter } from 'react-router'
import { RootLayout } from './RootLayout'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: NotFound,
    children: [
      { index: true, Component: Home },
      {
        path: 'sobre',
        lazy: async () => ({ Component: (await import('@/pages/About')).About }),
      },
    ],
  },
])
