import { Platform } from 'react-native';
import { componentTokens, darkColors, lightColors, opacity, radius, spacing, typography } from './tokens';
import { hyperosPresentation } from './presentation';
import { hyperosWallpaperTokens } from './wallpaper';
import type { HyperTheme, ThemeFonts } from './types';

/**
 * HyperOS / Miuix theme — the only visual language this package implements.
 *
 * Visual reference:
 *   miuix-vue/src/theme/tokens.scss (1:1 port of miuix Colors.kt / TextStyles.kt)
 *
 * Light primary #3482FF, Dark primary #277AF7. Surface hierarchy comes from
 * background / surface / surfaceVariant / surfaceContainer* — not shadow.
 */

const fonts: ThemeFonts = {
    regular: { fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' })!, fontWeight: '400' },
    medium: { fontFamily: Platform.select({ ios: 'System', default: 'sans-serif-medium' })!, fontWeight: '500' },
    bold: { fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' })!, fontWeight: '700' },
    heavy: { fontFamily: Platform.select({ ios: 'System', default: 'sans-serif' })!, fontWeight: '800' },
};

const hyperosTheme = (dark: boolean): HyperTheme => ({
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
});

/** HyperOS light theme. */
export const hyperosLightTheme: HyperTheme = hyperosTheme(false);

/** HyperOS dark theme. */
export const hyperosDarkTheme: HyperTheme = hyperosTheme(true);
