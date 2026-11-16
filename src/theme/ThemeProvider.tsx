import React, { createContext, useContext, useMemo } from 'react';
import { useColorScheme } from 'react-native';
import { resolveHyperTheme } from './registry';
import { MotionProvider } from '../motion/MotionProvider';
import type { HyperTheme } from './types';

export type ThemeMode = 'system' | 'light' | 'dark';

interface HyperUIProviderProps {
    /** Light / dark / system resolution. Defaults to 'system'. */
    mode?: ThemeMode;
    /** Escape hatch: request reduced motion from a consumer setting. */
    reducedMotion?: boolean;
    /**
     * Explicit theme instance. When provided it wins over `mode`
     * (compatibility path for callers that pre-resolve light/dark).
     */
    value?: HyperTheme;
    children: React.ReactNode;
}

const ThemeContext = createContext<HyperTheme>(resolveHyperTheme(false));

/**
 * Provider for the HyperOS theme and the reduced-motion preference.
 *
 *   <HyperUIProvider mode="system">
 *     <Card><Switch value={on} /></Card>
 *   </HyperUIProvider>
 *
 * It intentionally does not manage theme-family switching: this package is the
 * HyperOS family. An application that also ships another visual language picks
 * between the two at its own boundary.
 */
export function HyperUIProvider({ mode = 'system', reducedMotion = false, value, children }: HyperUIProviderProps) {
    const systemScheme = useColorScheme();

    const resolved = useMemo(() => {
        if (value) return value;
        const dark = mode === 'dark' || (mode === 'system' && systemScheme === 'dark');
        return resolveHyperTheme(dark);
    }, [value, mode, systemScheme]);

    return (
        <ThemeContext.Provider value={resolved}>
            <MotionProvider reduced={reducedMotion}>{children}</MotionProvider>
        </ThemeContext.Provider>
    );
}

/** Read the current HyperOS theme. Every component in this package uses it. */
export function useHyperTheme(): HyperTheme {
    return useContext(ThemeContext);
}

/** @deprecated Use {@link HyperUIProvider}. */
export const ThemeProvider = HyperUIProvider;
/** @deprecated Use {@link useHyperTheme}. */
export const useTheme = useHyperTheme;
