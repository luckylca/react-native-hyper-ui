import { hyperosDarkTheme, hyperosLightTheme } from './hyperos';
import { resolveThemeVariant } from './registryCore';
import type { HyperTheme } from './types';

/** The only appearance variant table this package owns. */
export const hyperThemeVariants: Readonly<Record<'light' | 'dark', HyperTheme>> = {
    light: hyperosLightTheme,
    dark: hyperosDarkTheme,
};

/** Resolve the HyperOS theme for the current appearance. */
export function resolveHyperTheme(dark: boolean): HyperTheme {
    return resolveThemeVariant(hyperThemeVariants, dark);
}

/**
 * @deprecated Use {@link resolveHyperTheme}. `name` is ignored: this package
 * only implements HyperOS. Accepted so callers migrating off the old
 * multi-family registry keep compiling while they delete the family argument.
 */
export function resolveBaseTheme(_name: unknown, dark: boolean): HyperTheme {
    return resolveHyperTheme(dark);
}
