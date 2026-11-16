import { Platform } from 'react-native';
import { buildHyperTheme } from './buildTheme';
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

/** HyperOS light theme. */
export const hyperosLightTheme: HyperTheme = buildHyperTheme(false, fonts);

/** HyperOS dark theme. */
export const hyperosDarkTheme: HyperTheme = buildHyperTheme(true, fonts);
