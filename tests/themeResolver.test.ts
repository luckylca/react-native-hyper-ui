import assert from 'node:assert/strict';
import test from 'node:test';
import { hyperosPresentation } from '../src/theme/presentation';
import { resolveThemeVariant } from '../src/theme/registryCore';
import { applyBackdropPresentation, hyperosWallpaperTokens, resolveBackdropSource } from '../src/theme/wallpaper';
import { buildHyperTheme } from '../src/theme/buildTheme';
import { componentTokens, darkColors, lightColors, radius, spacing, typography } from '../src/theme/tokens';

const TEST_FONTS = {
    regular: { fontFamily: 'sans-serif', fontWeight: '400' as const },
    medium: { fontFamily: 'sans-serif-medium', fontWeight: '500' as const },
    bold: { fontFamily: 'sans-serif', fontWeight: '700' as const },
    heavy: { fontFamily: 'sans-serif', fontWeight: '800' as const },
};

test('theme resolver selects a light/dark variant pair', () => {
    assert.equal(resolveThemeVariant({ light: 'L', dark: 'D' }, false), 'L');
    assert.equal(resolveThemeVariant({ light: 'L', dark: 'D' }, true), 'D');
});

test('presentation tokens describe in-flow HyperOS composition only', () => {
    assert.equal(hyperosPresentation.topBar.mode, 'inFlow');
    assert.equal(hyperosPresentation.topBar.material, 'solid');
    assert.equal(hyperosPresentation.topBar.contentUnderlay, false);
    assert.equal(hyperosPresentation.search.defaultMode, 'inFlow');
    assert.equal(hyperosPresentation.search.material, 'solid');
    assert.equal(hyperosPresentation.content.groupMaterial, 'solid');
    assert.equal(hyperosPresentation.content.cardMaterial, 'solid');
    assert.equal(hyperosPresentation.controls.buttonMaterial, 'solid');
    assert.equal(hyperosPresentation.controls.switchThumb, 'solid');
    assert.equal(hyperosPresentation.controls.sliderThumb, 'solid');
    assert.equal(hyperosPresentation.bottomNavigation.style, 'navigationBar');
    assert.equal(hyperosPresentation.bottomNavigation.floating, false);
    for (const material of Object.values(hyperosPresentation.overlays)) {
        assert.equal(material, 'solid');
    }
});

test('backdrop derivation changes only the selectable palette', () => {
    // Built from the real token table so the test cannot drift from it.
    const base = buildHyperTheme(false, TEST_FONTS);
    const derived = applyBackdropPresentation(base, true);
    assert.equal(derived.name, base.name);
    assert.equal(derived.presentation, hyperosPresentation);
    assert.equal(derived.components, componentTokens);
    assert.equal(derived.colors.background, 'transparent');
    assert.equal(derived.colors.surfaceContainer, hyperosWallpaperTokens.colors.light.surfaceContainer);
    assert.notEqual(base.colors.background, 'transparent');
    assert.equal(applyBackdropPresentation(base, false), base);
});

test('HyperOS reports no ambient backdrop of its own in light and dark', () => {
    assert.equal(hyperosWallpaperTokens.defaultBackdrop, 'none');
    const theme = { wallpaper: hyperosWallpaperTokens } as unknown as Parameters<typeof resolveBackdropSource>[0];
    assert.equal(resolveBackdropSource(theme, false), 'themeColor');
    assert.equal(resolveBackdropSource(theme, true), 'userWallpaper');
});

test('HyperOS tokens are complete and keep miuix reference values', () => {
    assert.equal(lightColors.primary, '#3482FF');
    assert.equal(darkColors.primary, '#277AF7');
    assert.equal(typography.body1.fontSize, 16);
    assert.deepEqual(spacing, { none: 0, xs: 4, sm: 8, md: 12, lg: 16, xl: 24, xxl: 32 });
    assert.equal(radius.component, 16);
    assert.equal(componentTokens.button.minHeight, 40);
    assert.equal(componentTokens.switch.width, 49);
    assert.equal(componentTokens.navigationBar.topBarCollapsedHeight, 52);
});
