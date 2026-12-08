import { createBrowserRouter, type RouteObject } from 'react-router'
import { RootLayout } from './RootLayout'
import { Home } from '@/pages/Home'
import { NotFound } from '@/pages/NotFound'

export const routes: RouteObject[] = [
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
]

export const router = createBrowserRouter(routes)
