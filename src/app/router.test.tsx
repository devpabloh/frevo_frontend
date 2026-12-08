import { render, screen } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { expect, it } from 'vitest'
import { routes } from './router'

it('rota inexistente mostra o NotFound', async () => {
  const router = createMemoryRouter(routes, { initialEntries: ['/xyz'] })
  render(<RouterProvider router={router} />)
  expect(await screen.findByText(/404/)).toBeInTheDocument()
})
