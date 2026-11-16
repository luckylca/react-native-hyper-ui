import { componentTokens, darkColors, lightColors, opacity, radius, spacing, typography } from './tokens';
import { hyperosPresentation } from './presentation';
import { hyperosWallpaperTokens } from './wallpaper';
import type { HyperTheme, ThemeFonts } from './types';

/**
 * Pure HyperOS theme builder.
 *
 * Split from `hyperos.ts` so the palette, metrics and presentation semantics can
 * be asserted without importing React Native. The platform font stack is
 * supplied by the caller.
 */

/** Build the HyperOS theme for one appearance. */
export function buildHyperTheme(dark: boolean, fonts: ThemeFonts): HyperTheme {
    return {
        name: 'hyperos',
        dark,
        colors: dark ? darkColors : lightColors,
        typography,
        spacing,
        radius,
        opacity,
        components: componentTokens,
        presentation: hyperosPresentation,
        wallpaper: hyperosWallpaperTokens,
        fonts,
    };
}
