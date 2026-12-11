/**
 * Substitutes the current year into the approved localized copyright template. Keeping the year a
 * render-time value means the line never goes stale and is never hardcoded.
 */
export const formatCopyright = (template: string, year: number): string =>
  template.split('{year}').join(String(year));
