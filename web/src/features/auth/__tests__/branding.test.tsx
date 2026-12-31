/*
Copyright (C) 2023-2026 QuantumNous

This program is free software: you can redistribute it and/or modify
it under the terms of the GNU Affero General Public License as
published by the Free Software Foundation, either version 3 of the
License, or (at your option) any later version.

This program is distributed in the hope that it will be useful,
but WITHOUT ANY WARRANTY; without even the implied warranty of
MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE. See the
GNU Affero General Public License for more details.

You should have received a copy of the GNU Affero General Public License
along with this program. If not, see <https://www.gnu.org/licenses/>.

For commercial licensing, please contact support@quantumnous.com
*/
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import {
  createMemoryHistory,
  createRootRoute,
  createRouter,
  RouterProvider,
} from '@tanstack/react-router'
import { render, screen } from '@testing-library/react'
import { afterEach, expect, test } from 'vitest'

import { useSystemConfigStore } from '@/stores/system-config-store'

import { AuthLayout } from '../auth-layout'

afterEach(() => {
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState(), true)
  localStorage.clear()
})

test.each([
  [{}, '松渡 AI', '/songdu.svg'],
  [{ systemName: 'Example', logo: '/example.svg' }, 'Example', '/example.svg'],
] as const)(
  'account pages use site branding %j and link back home',
  async (config, name, logo) => {
    useSystemConfigStore.getState().setConfig(config)
    useSystemConfigStore.getState().setLoading(false)
    const client = new QueryClient()
    const router = createRouter({
      history: createMemoryHistory({ initialEntries: ['/'] }),
      routeTree: createRootRoute({
        component: () => (
          <AuthLayout>
            <form aria-label='Sign in' />
          </AuthLayout>
        ),
      }),
    })
    const { container } = render(
      <QueryClientProvider client={client}>
        <RouterProvider router={router} />
      </QueryClientProvider>
    )
    expect(await screen.findByRole('heading', { name })).toBeVisible()
    expect(screen.getByRole('img', { name: 'Logo' })).toHaveAttribute(
      'src',
      logo
    )
    expect(screen.getByRole('link')).toHaveAttribute('href', '/')
    expect(screen.getByRole('form')).toBeVisible()
    expect(container.querySelector('.songdu-auth')).toHaveClass('min-h-svh')
    client.clear()
  }
)
