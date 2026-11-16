import React from 'react';
import type { ReactNode } from 'react';
import type { StyleProp, ViewStyle } from 'react-native';
import { useTheme } from '../theme';
import { useSurfaceEnvironment } from './SurfaceEnvironmentContext';
import { Surface } from '../primitives/Surface';

export interface SurfaceGroupProps {
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
}

/** Grouped list rows on one opaque HyperOS surface. */
export const SurfaceGroup = React.memo(function SurfaceGroup({ children, style }: SurfaceGroupProps) {
    const theme = useTheme();
    const embeddedInOverlay = useSurfaceEnvironment() === 'glassOverlay';

    return (
        <Surface
            radius={theme.components.card.radius}
            backgroundColor={embeddedInOverlay ? 'transparent' : theme.colors.surfaceContainer}
            borderWidth={embeddedInOverlay ? 0 : 0}
            style={style}
            contentStyle={{ overflow: 'hidden' }}
        >
            {children}
        </Surface>
    );
});

SurfaceGroup.displayName = 'HyperSurfaceGroup';
