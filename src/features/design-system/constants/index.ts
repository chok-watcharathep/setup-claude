import type { DesignSystemNavGroup } from '../interfaces'

export const designSystemNav: DesignSystemNavGroup[] = [
  {
    group: 'Foundation',
    items: [
      { label: 'Typography', href: '/design-system/typography' },
      { label: 'Colors', href: '/design-system/colors' },
    ],
  },
  {
    group: 'Components',
    items: [
      { label: 'Alert', href: '/design-system/alert' },
      { label: 'Badge', href: '/design-system/badge' },
      { label: 'Button', href: '/design-system/button' },
      { label: 'Checkbox', href: '/design-system/checkbox' },
      { label: 'Chip', href: '/design-system/chip' },
      { label: 'Dropdown', href: '/design-system/dropdown' },
      { label: 'Link', href: '/design-system/link' },
      { label: 'Pagination', href: '/design-system/pagination' },
      { label: 'Radio', href: '/design-system/radio' },
      { label: 'Segmented Control', href: '/design-system/segmented-control' },
      { label: 'Switch', href: '/design-system/switch' },
      { label: 'Tabs', href: '/design-system/tabs' },
      { label: 'Tag', href: '/design-system/tag' },
      { label: 'Text Field', href: '/design-system/text-field' },
    ],
  },
]
