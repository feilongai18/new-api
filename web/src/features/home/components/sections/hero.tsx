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
import { useTranslation } from 'react-i18next'

import { useSystemConfig } from '@/hooks/use-system-config'
import { DEFAULT_SYSTEM_NAME } from '@/lib/constants'

import { HeroButtons } from '../hero-buttons'

export function Hero(props: { isAuthenticated: boolean }) {
  const { t } = useTranslation()
  const { systemName } = useSystemConfig()

  return (
    <section className='songdu-hero relative isolate flex items-center overflow-hidden'>
      <div className='mx-auto w-full max-w-7xl px-6 py-10 md:px-8 md:py-16'>
        <div className='max-w-lg md:w-[48%]'>
          {systemName === DEFAULT_SYSTEM_NAME && (
            <p className='flex items-center gap-3 text-xs font-semibold tracking-[.23em]'>
              <span className='h-px w-8 bg-current' /> SONGDU AI
            </p>
          )}
          <h1 className='mt-4 mb-5 flex items-start gap-[.16em] text-[clamp(3rem,7vw,7.5rem)] leading-[1.1] font-bold wrap-anywhere'>
            {systemName}
            <svg
              aria-hidden='true'
              viewBox='0 0 32 36'
              className='mt-[.12em] w-[.34em] shrink-0 -rotate-3'
            >
              <rect x='1' y='1' width='30' height='34' rx='5' fill='#b84931' />
              <path
                d='M8 16l8-10 8 10m-17 5 9-10 9 10m-9-9v12M6 28q5-3 10-1t10-1'
                stroke='#fff5df'
                strokeWidth='2'
                fill='none'
                strokeLinecap='round'
                strokeLinejoin='round'
              />
            </svg>
          </h1>
          <p className='mb-2 text-xl font-medium tracking-wide text-[#126857] sm:text-2xl dark:text-[#8fdfc5]'>
            {t('One API, multiple models')}
          </p>
          <p className='text-base leading-8 opacity-85 sm:text-lg'>
            {t('Use one API key to access GPT, Claude and Gemini.')}
          </p>
          <div className='mt-8 flex flex-wrap items-center gap-4 sm:gap-7'>
            <HeroButtons isAuthenticated={props.isAuthenticated} />
          </div>
        </div>
      </div>
    </section>
  )
}
