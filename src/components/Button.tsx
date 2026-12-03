import { PressIndication, Text } from '../primitives';
import { useTheme } from '../theme';
import { memo } from 'react';
import type { ReactNode } from 'react';
import { Pressable, View } from 'react-native';
import type { AccessibilityState, StyleProp, ViewStyle } from 'react-native';
import Animated, { useAnimatedStyle, useSharedValue, withSpring } from 'react-native-reanimated';
import { folmeSpring } from '../motion';

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);
/** HyperOS press feedback for an opaque control: a small sink plus the veil. */
const BUTTON_PRESS_SINK = folmeSpring(0.8, 600);

/**
 * Design System Button.
 *
 * Visual reference:
 *   miuix-vue/src/components/button/Button.vue (Button.kt)
 *
 * minWidth 58, minHeight 40, padding 16x13, radius 16, font 17.
 * Default bg secondaryVariant / text onSecondaryVariant;
 * Primary bg primary / text onPrimary.
 * Disabled Default bg disabledSecondaryVariant / text disabledOnSecondaryVariant;
 * Disabled Primary bg disabledPrimaryButton / text disabledOnPrimaryButton.
 * Press = MiuixIndication alpha overlay (onBackground, 0.18, 120ms linear) plus a
 * small scale sink. NO shadow, NO gradient, NO blur.
 */

export type ButtonType = 'default' | 'primary';

export interface AppButtonProps {
    /** 'default' = miuix buttonColors(); 'primary' = buttonColorsPrimary(). */
    type?: ButtonType;
    onPress?: () => void;
    disabled?: boolean;
    accessibilityLabel?: string;
    accessibilityState?: AccessibilityState;
    style?: StyleProp<ViewStyle>;
    contentStyle?: StyleProp<ViewStyle>;
    children?: ReactNode;
}

export const Button = memo(function Button({ type = 'default', onPress, disabled, style, contentStyle, children, accessibilityLabel, accessibilityState }: AppButtonProps) {
    const theme = useTheme();
    const c = theme.components.button;
    const pressed = useSharedValue(0);
    // Opaque HyperOS buttons have no native optics to animate, so the press
    // shows as a small scale plus the veil.
    const pressScaleStyle = useAnimatedStyle(() => ({
        transform: [{ scale: disabled ? 1 : withSpring(pressed.value === 1 ? 0.965 : 1, BUTTON_PRESS_SINK) }],
    }), [disabled]);

    const backgroundColor = disabled
        ? type === 'primary'
            ? theme.colors.disabledPrimaryButton
            : theme.colors.disabledSecondaryVariant
        : type === 'primary'
            ? theme.colors.primary
            : theme.colors.secondaryVariant;

    const textColor = disabled
        ? type === 'primary'
            ? theme.colors.disabledOnPrimaryButton
            : theme.colors.disabledOnSecondaryVariant
        : type === 'primary'
            ? theme.colors.onPrimary
            : theme.colors.onSecondaryVariant;

    const isString = typeof children === 'string';

    return (
        <AnimatedPressable
            accessibilityRole="button"
            accessibilityLabel={accessibilityLabel}
            accessibilityState={{ ...accessibilityState, disabled: !!disabled }}
            disabled={disabled}
            onPress={onPress}
            onPressIn={() => { pressed.value = 1; }}
            onPressOut={() => { pressed.value = 0; }}
            style={[
                {
                    minWidth: c.minWidth,
                    minHeight: c.minHeight,
                    paddingHorizontal: c.paddingHorizontal,
                    paddingVertical: c.paddingVertical,
                    borderRadius: c.radius,
                    backgroundColor,
                    alignItems: 'center',
                    justifyContent: 'center',
                    overflow: 'hidden',
                },
                style,
                pressScaleStyle,
            ]}
        >
            <PressIndication
                pressed={pressed}
                color={theme.colors.onBackground}
                radius={c.radius}
                intensity={0.18}
            />
            <View style={[{ flexDirection: 'row', alignItems: 'center', justifyContent: 'center' }, contentStyle]}>
                {isString ? (
                    <Text type="button" color={textColor}>
                        {children}
                    </Text>
                ) : (
                    children
                )}
            </View>
        </AnimatedPressable>
    );
});
Button.displayName = 'HyperButton';
