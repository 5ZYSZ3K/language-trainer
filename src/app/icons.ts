// The page's icons. They are decoration: the button around one has the label.
const icon = (shapes: string) =>
  `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${shapes}</svg>`

export const MENU_ICON = icon('<path d="M4 6h16M4 12h16M4 18h16" />')
export const CLOSE_ICON = icon('<path d="M6 6l12 12M18 6L6 18" />')
export const INFO_ICON = icon('<circle cx="12" cy="12" r="9" /><path d="M12 11v5M12 7.5v.01" />')
export const WARNING_ICON = icon('<path d="M12 4L2.8 20h18.4z" /><path d="M12 10v4.5M12 17v.01" />')
export const CHEVRON_ICON = icon('<path d="M7 10l5 5 5-5" />')
