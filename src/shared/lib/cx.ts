/** Joins the truthy class names of a component's layout. */
export const cx = (...classes: readonly (string | false | null | undefined)[]): string =>
  classes.filter((value): value is string => Boolean(value)).join(' ');
