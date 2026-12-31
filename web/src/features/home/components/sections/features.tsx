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
import {
  ChartHistogramIcon,
  GridViewIcon,
  Key01Icon,
} from '@hugeicons/core-free-icons'
import { HugeiconsIcon } from '@hugeicons/react'
import { useTranslation } from 'react-i18next'

import { FeatureItem } from '../feature-item'

export function Features() {
  const { t } = useTranslation()

  return (
    <ul className='mx-auto grid max-w-7xl gap-8 px-6 py-12 md:grid-cols-3 md:px-8'>
      <FeatureItem
        icon={<HugeiconsIcon icon={GridViewIcon} aria-hidden='true' />}
        title={t('Multiple models')}
        description={t('Switch models without rewriting your integration.')}
      />
      <FeatureItem
        icon={<HugeiconsIcon icon={Key01Icon} aria-hidden='true' />}
        title={t('API key management')}
        description={t(
          'Create a key for each project and set individual usage limits.'
        )}
      />
      <FeatureItem
        icon={<HugeiconsIcon icon={ChartHistogramIcon} aria-hidden='true' />}
        title={t('Usage details')}
        description={t('Review requests and costs by model and API key.')}
      />
    </ul>
  )
}
