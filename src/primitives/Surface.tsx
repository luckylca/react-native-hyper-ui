import { useTheme } from '../theme';
import React, { useMemo } from 'react';
import type { ReactNode } from 'react';
import Animated from 'react-native-reanimated';
import type { AnimatedStyle } from 'react-native-reanimated';
import { StyleSheet, View } from 'react-native';
import type { ColorValue, StyleProp, ViewStyle } from 'react-native';

export interface AppSurfaceProps {
    /** Background color; defaults to the theme surface. */
    color?: string;
    backgroundColor?: ColorValue;
    /** Content (text) color — used only for context; RN doesn't inherit colors. */
    contentColor?: string;
    /** Border radius; defaults to 0 (RectangleShape). */
    radius?: number;
    borderColor?: ColorValue;
    borderWidth?: number;
    contentStyle?: StyleProp<ViewStyle>;
    animatedStyle?: AnimatedStyle<ViewStyle>;
    centeredTransformOrigin?: boolean;
    children?: ReactNode;
    style?: StyleProp<ViewStyle>;
}

/**
 * Design System Surface — themed material without press semantics.
 *
 * HyperOS composites opaque surface hierarchy (background / surface /
 * surfaceVariant / surfaceContainer*), so a surface is a themed view with an
 * optional radius and border. Callers add Pressable behavior separately when
 * the content acts.
 */
export const Surface = React.memo(function Surface({
    color,
    backgroundColor,
    radius = 0,
    borderColor = 'transparent',
    borderWidth = 0,
    contentStyle,
    animatedStyle,
    centeredTransformOrigin,
    children,
    style,
}: AppSurfaceProps) {
    const theme = useTheme();
    const resolvedBackground = backgroundColor ?? color ?? theme.colors.surface;
    const centeredOriginStyle = centeredTransformOrigin ? { transformOrigin: '50% 50%' as const } : undefined;

    const solidStyle: StyleProp<ViewStyle> = useMemo(() => [
        {
            backgroundColor: resolvedBackground,
            borderRadius: radius,
            overflow: 'hidden' as const,
            flexDirection: 'column' as const,
            borderWidth,
            borderColor,
        },
        centeredOriginStyle,
        contentStyle,
        style,
    ], [resolvedBackground, radius, borderWidth, borderColor, centeredOriginStyle, contentStyle, style]);

    return animatedStyle
        ? <Animated.View style={[solidStyle, animatedStyle]}>{children}</Animated.View>
        : <View style={solidStyle}>{children}</View>;
});
Surface.displayName = 'HyperSurface';
