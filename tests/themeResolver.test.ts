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

test('a backdrop replaces the opaque surfaces the provider would otherwise paint', () => {
    // Regression: the app resolved its theme with the wallpaper adjustment, then
    // handed the library only `mode`. The provider re-resolved from scratch and
    // laid opaque surfaces over the wallpaper. The fix carries the adjusted theme
    // into the provider, so these values must actually differ.
    const light = buildHyperTheme(false, TEST_FONTS);
    const presented = applyBackdropPresentation(light, true);

    assert.notEqual(presented.colors.background, light.colors.background);
    assert.notEqual(presented.colors.surface, light.colors.surface);
    // Everything the wallpaper does not touch must survive untouched.
    assert.equal(presented.colors.primary, light.colors.primary);
    assert.equal(presented.colors.onBackground, light.colors.onBackground);
    assert.equal(presented.dark, light.dark);
});

test('a disabled backdrop returns the very same theme object', () => {
    // The provider compares by identity to decide whether callers pre-resolved.
    const light = buildHyperTheme(true, TEST_FONTS);
    assert.equal(applyBackdropPresentation(light, false), light);
});

test('backdrop presentation is idempotent', () => {
    const light = buildHyperTheme(false, TEST_FONTS);
    const once = applyBackdropPresentation(light, true);
    const twice = applyBackdropPresentation(once, true);
    assert.deepEqual(twice.colors, once.colors);
});

test('every structural role follows the backdrop, not just the surface group', () => {
    // Regression: the adapter copied from the unadjusted theme and then
    // overwrote background/surface/surfaceContainer/surfaceContainerHigh, so the
    // remaining structural roles still described opaque backing while the page
    // was translucent. Foreground roles deliberately do *not* move: text colour
    // is chosen for the backdrop and stays valid across it.
    const light = buildHyperTheme(false, TEST_FONTS);
    const presented = applyBackdropPresentation(light, true);

    const structural = [
        'background',
        'surface',
        'surfaceVariant',
        'surfaceContainer',
        'surfaceContainerHigh',
        'surfaceContainerHighest',
        'outline',
        'dividerLine',
        'card',
        'border',
    ] as const;
    for (const role of structural) {
        assert.notEqual(presented.colors[role], light.colors[role], `${role} did not follow the backdrop`);
    }

    // The four the old code handled were not the whole story: six more moved.
    const changed = Object.keys(presented.colors).filter(
        (role) => presented.colors[role as keyof typeof presented.colors] !== light.colors[role as keyof typeof light.colors],
    );
    assert.equal(changed.length, structural.length);

    // Foreground roles are shared with the backdrop palette by design.
    assert.equal(presented.colors.onSurface, light.colors.onSurface);
    assert.equal(presented.colors.primary, light.colors.primary);
});

test('the palette is a drop-in source for the application contract', () => {
    // The adapter spreads `presented.colors` and adds only the alias roles, so
    // every role the application names must already exist in the palette.
    const light = buildHyperTheme(false, TEST_FONTS);
    const applicationOwnedAliases = ['onBackdrop', 'onBackdropSecondary', 'divider'];
    const applicationRoles = ['background', 'surface', 'surfaceVariant', 'onSurface', 'text', 'border', 'card'] as const;
    for (const role of applicationRoles) {
        assert.ok(role in light.colors, `${role} missing from the palette`);
    }
    for (const alias of applicationOwnedAliases) {
        assert.ok(!(alias in light.colors), `${alias} should be application-owned, not a palette role`);
    }
});
