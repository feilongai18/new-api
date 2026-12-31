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

import { STATUS_QUERY_KEY } from '@/lib/status-query'
import { useSystemConfigStore } from '@/stores/system-config-store'

import { Features } from '../components/sections/features'
import { Hero } from '../components/sections/hero'

function renderLanding(
  isAuthenticated: boolean,
  pricing: { enabled?: boolean; requireAuth?: boolean } = {}
) {
  const client = new QueryClient()
  client.setQueryData(STATUS_QUERY_KEY, { HeaderNavModules: { pricing } })
  const router = createRouter({
    history: createMemoryHistory({ initialEntries: ['/'] }),
    routeTree: createRootRoute({
      component: () => (
        <>
          <Hero isAuthenticated={isAuthenticated} />
          <Features />
        </>
      ),
    }),
  })
  render(
    <QueryClientProvider client={client}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  )
  return client
}

afterEach(() => {
  useSystemConfigStore.setState(useSystemConfigStore.getInitialState(), true)
  localStorage.clear()
})

test('visitors see the Songdu wordmark and can sign in or browse public models', async () => {
  const client = renderLanding(false)
  expect(await screen.findByRole('heading', { name: '松渡 AI' })).toBeVisible()
  expect(screen.getByText('SONGDU AI')).toBeVisible()
  expect(screen.getByRole('button', { name: 'Get Started' })).toHaveAttribute(
    'href',
    '/sign-in'
  )
  expect(screen.getByRole('button', { name: 'Model Square' })).toHaveAttribute(
    'href',
    '/pricing'
  )
  expect(screen.getByRole('list')).toHaveClass('md:grid-cols-3')
  expect(screen.getAllByRole('listitem')).toHaveLength(3)
  client.clear()
})

test('the configured name replaces both default wordmarks and signed-in users reach the dashboard', async () => {
  const systemName = 'Example'.repeat(20)
  useSystemConfigStore.getState().setConfig({ systemName })
  const client = renderLanding(true, { enabled: false })
  expect(await screen.findByRole('heading', { name: systemName })).toHaveClass(
    'wrap-anywhere'
  )
  expect(screen.queryByText('SONGDU AI')).not.toBeInTheDocument()
  expect(
    screen.getByRole('button', { name: 'Go to Dashboard' })
  ).toHaveAttribute('href', '/dashboard')
  expect(
    screen.queryByRole('button', { name: 'Model Square' })
  ).not.toBeInTheDocument()
  client.clear()
})

test('a private model catalog is not linked for visitors', async () => {
  const client = renderLanding(false, { enabled: true, requireAuth: true })
  expect(
    await screen.findByRole('button', { name: 'Get Started' })
  ).toBeVisible()
  expect(
    screen.queryByRole('button', { name: 'Model Square' })
  ).not.toBeInTheDocument()
  client.clear()
})
