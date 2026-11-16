import { Text } from '../primitives';
import { useTheme } from '../theme';
import { useSurfaceEnvironment } from './SurfaceEnvironmentContext';
import { Surface } from '../primitives/Surface';
import React from 'react';
import type { ReactNode } from 'react';
import { StyleSheet, View } from 'react-native';
import type { StyleProp, ViewStyle } from 'react-native';

export interface PreferenceGroupProps {
    title: string;
    children: ReactNode;
    style?: StyleProp<ViewStyle>;
    /** Diagnostic override for comparing grouped surfaces with a plain card. */
    materialOverride?: 'theme' | 'solid';
}

/** HyperOS grouped settings surface; row content stays the same. */
export const PreferenceGroup = React.memo(function PreferenceGroup({ title, children, style }: PreferenceGroupProps) {
    const theme = useTheme();
    const embeddedInOverlay = useSurfaceEnvironment() === 'glassOverlay';
    const soft = theme.presentation.content.groupStyle === 'softGrouped';
    const groupBackground = soft ? theme.colors.surfaceContainerHigh : theme.colors.surfaceContainer;

    return (
        <View style={[{ marginTop: theme.spacing.lg }, style]}>
            <Surface
                radius={theme.components.card.radius}
                backgroundColor={embeddedInOverlay ? 'transparent' : groupBackground}
                contentStyle={embeddedInOverlay ? { overflow: 'hidden' } : {
                    overflow: 'hidden',
                    backgroundColor: groupBackground,
                    borderWidth: soft ? StyleSheet.hairlineWidth : 0,
                    borderColor: theme.colors.outline,
                }}
            >
                <View style={{ paddingHorizontal: theme.spacing.lg, paddingTop: theme.spacing.md, paddingBottom: theme.spacing.xs }}>
                    <Text type="footnote1" weight="bold" color={theme.colors.primary}>{title}</Text>
                </View>
                {children}
            </Surface>
        </View>
    );
});

PreferenceGroup.displayName = 'HyperPreferenceGroup';
