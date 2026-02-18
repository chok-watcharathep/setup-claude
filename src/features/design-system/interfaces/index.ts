export interface DesignSystemNavItem {
  label: string
  href: string
}

export interface DesignSystemNavGroup {
  group: string
  items: DesignSystemNavItem[]
}
