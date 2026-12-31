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
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { Skeleton } from '@/components/ui/skeleton'
import { useSystemConfig } from '@/hooks/use-system-config'

type AuthLayoutProps = {
  children: React.ReactNode
}

export function AuthLayout({ children }: AuthLayoutProps) {
  const { t } = useTranslation()
  const { systemName, logo, loading } = useSystemConfig()

  return (
    <div className='songdu-auth relative grid min-h-svh items-center px-4 py-10'>
      <div className='relative mx-auto w-full max-w-md'>
        <Link
          to='/'
          className='mx-auto mb-7 flex w-fit max-w-full flex-col items-center gap-2 text-center transition-opacity hover:opacity-80'
        >
          <div className='relative size-14'>
            {loading ? (
              <Skeleton className='absolute inset-0 rounded-xl' />
            ) : (
              <img
                src={logo}
                alt={t('Logo')}
                className='size-14 rounded-xl object-contain'
              />
            )}
          </div>
          {loading ? (
            <Skeleton className='h-6 w-24' />
          ) : (
            <>
              <h1 className='max-w-full font-serif text-3xl font-bold wrap-anywhere'>
                {systemName}
              </h1>
              <p className='text-sm'>{t('One key for multiple AI models')}</p>
            </>
          )}
        </Link>
        <div className='bg-card/95 text-card-foreground border-border/60 rounded-2xl border px-5 py-7 shadow-lg backdrop-blur-sm sm:p-8'>
          {children}
        </div>
      </div>
    </div>
  )
}
