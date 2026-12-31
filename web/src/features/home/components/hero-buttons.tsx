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
import { ArrowRight02Icon, GridViewIcon } from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { Link } from '@tanstack/react-router'
import { useTranslation } from 'react-i18next'

import { Button } from '@/components/ui/button'
import { useTopNavLinks } from '@/hooks/use-top-nav-links'

export function HeroButtons(props: { isAuthenticated: boolean }) {
  const { t } = useTranslation()
  const pricing = useTopNavLinks().find((link) => link.href === '/pricing')

  return (
    <>
      <Button
        size='lg'
        className='h-12 gap-4 rounded-full px-6 text-sm has-data-[icon=inline-end]:pr-6'
        render={<Link to={props.isAuthenticated ? '/dashboard' : '/sign-in'} />}
      >
        {props.isAuthenticated ? t('Go to Dashboard') : t('Get Started')}
        <HugeiconsIcon icon={ArrowRight02Icon} data-icon='inline-end' />
      </Button>
      {pricing && !pricing.requiresAuth && (
        <Button
          variant='ghost'
          className='h-11 rounded-full text-sm'
          render={<Link to='/pricing' />}
        >
          <HugeiconsIcon icon={GridViewIcon} data-icon='inline-start' />
          {pricing.title}
        </Button>
      )}
    </>
  )
}
