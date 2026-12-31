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
interface FeatureItemProps {
  title: string
  description: string
  icon: React.ReactNode
}

export function FeatureItem(props: FeatureItemProps) {
  return (
    <li className='flex gap-4'>
      <span className='text-primary mt-0.5 shrink-0'>{props.icon}</span>
      <div>
        <h2 className='mb-2 text-lg font-semibold'>{props.title}</h2>
        <p className='text-muted-foreground text-sm leading-6'>
          {props.description}
        </p>
      </div>
    </li>
  )
}
