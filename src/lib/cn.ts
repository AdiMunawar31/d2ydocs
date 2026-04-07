/**
 * Utility for conditionally joining classNames together.
 * Lightweight alternative to clsx/classnames.
 */
type ClassValue = string | number | boolean | undefined | null | ClassValue[];

export function cn(...inputs: ClassValue[]): string {
  return inputs
    .flat(Infinity)
    .filter((x) => typeof x === 'string' && x.length > 0)
    .join(' ');
}
