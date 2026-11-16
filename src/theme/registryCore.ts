/** Platform-independent light/dark selection shared by the HyperOS theme registry. */
export function resolveThemeVariant<Theme>(
    variants: Readonly<{ light: Theme; dark: Theme }>,
    dark: boolean,
): Theme {
    return variants[dark ? 'dark' : 'light'];
}
