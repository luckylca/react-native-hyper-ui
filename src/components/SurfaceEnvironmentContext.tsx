import React, { createContext, useContext } from 'react';

/** Where a component is being rendered: a normal page or an already-tinted overlay. */
export type SurfaceEnvironment = 'page' | 'glassOverlay';

const SurfaceEnvironmentContext = createContext<SurfaceEnvironment>('page');

/**
 * Marks content whose parent already paints its own overlay surface.
 *
 * HyperOS has no glass compositing, so this only tells nested cards and groups
 * to skip painting a second opaque surface on top of the overlay that already
 * provides one. The name is historical and kept for API compatibility.
 */
export function GlassOverlayContentScope({ children }: { children: React.ReactNode }) {
    return (
        <SurfaceEnvironmentContext.Provider value="glassOverlay">
            {children}
        </SurfaceEnvironmentContext.Provider>
    );
}

export function useSurfaceEnvironment() {
    return useContext(SurfaceEnvironmentContext);
}
