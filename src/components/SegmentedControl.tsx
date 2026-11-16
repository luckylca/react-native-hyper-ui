import React, { useCallback } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';
import { Text } from '../primitives';
import { useTheme } from '../theme';
import { useSurfaceEnvironment } from './SurfaceEnvironmentContext';

export interface AppSegmentedControlProps {
    tabs: string[];
    selected?: number;
    onSelect?: (index: number) => void;
}

const CONTROL_HEIGHT = 56;

/** HyperOS segmented selector: opaque grouped pill with a filled selected cell. */
export const SegmentedControl = React.memo(function SegmentedControl({ tabs, selected = 0, onSelect }: AppSegmentedControlProps) {
    const theme = useTheme();
    const embeddedInOverlay = useSurfaceEnvironment() === 'glassOverlay';

    const handleSelect = useCallback((index: number) => {
        onSelect?.(index);
    }, [onSelect]);

    return (
        <View style={[styles.shell, { backgroundColor: embeddedInOverlay ? 'transparent' : theme.colors.secondaryVariant }]}>
            {tabs.map((label, index) => {
                const active = index === selected;
                return (
                    <Pressable
                        key={`${label}-${index}`}
                        accessibilityRole="tab"
                        accessibilityState={{ selected: active }}
                        onPress={() => handleSelect(index)}
                        style={[styles.item, active && { backgroundColor: theme.colors.surfaceContainer }]}
                    >
                        <Text
                            type="body1"
                            weight={active ? 'bold' : 'medium'}
                            color={active ? theme.colors.onBackground : theme.colors.onSurfaceVariantSummary}
                            numberOfLines={1}
                        >
                            {label}
                        </Text>
                    </Pressable>
                );
            })}
        </View>
    );
});

SegmentedControl.displayName = 'HyperSegmentedControl';

const styles = StyleSheet.create({
    shell: {
        width: '100%',
        height: CONTROL_HEIGHT,
        padding: 4,
        borderRadius: 18,
        flexDirection: 'row',
        overflow: 'hidden',
    },
    item: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 14,
    },
});
