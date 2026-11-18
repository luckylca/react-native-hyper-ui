import React, { createContext, useContext, useMemo } from 'react';
import { FlashList } from '@shopify/flash-list';
import type { FlashListProps, FlashListRef, ListRenderItem } from '@shopify/flash-list';
import { FlatList, ScrollView, StyleSheet, View } from 'react-native';
import type { FlatListProps, ScrollViewProps, StyleProp, ViewStyle } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useTheme } from '../theme';

const ContentInsetContext = createContext(0);

/** Read the current page's theme-resolved initial content inset. */
export function usePageContentInset() {
    return useContext(ContentInsetContext);
}

export interface PageScaffoldProps {
    topBar?: React.ReactNode;
    /** Full top bar height, including the safe area. Defaults to the compact bar. */
    topBarHeight?: number;
    /** Search or another theme-governed functional accessory. */
    searchAccessory?: React.ReactNode;
    searchAccessoryHeight?: number;
    searchAccessoryTopSpacing?: number;
    searchAccessoryBottomSpacing?: number;
    style?: StyleProp<ViewStyle>;
    children: React.ReactNode;
}

/** Applies theme-level page composition while keeping page content shared. */
export const PageScaffold = React.memo(function PageScaffold({
    topBar,
    topBarHeight,
    searchAccessory,
    searchAccessoryHeight,
    searchAccessoryTopSpacing,
    searchAccessoryBottomSpacing,
    style,
    children,
}: PageScaffoldProps) {
    const theme = useTheme();
    const insets = useSafeAreaInsets();
    // HyperOS composes pages in flow, so the accessory occupies real layout
    // height and the content needs no synthetic inset. That argument is about the
    // *content*, not about the status bar: a top bar or search accessory placed at
    // only accessoryTopSpacing lands under the system status bar, which on this
    // device overlays the app (edge-to-edge) and put the search pill 26dp too high,
    // overlapping the clock and battery. insets.top was read here and never used.
    const accessoryTopSpacing = searchAccessoryTopSpacing ?? theme.spacing.sm;
    const accessoryBottomSpacing = searchAccessoryBottomSpacing ?? theme.spacing.sm;
    // HyperOS composes pages in flow: the bar and the search accessory occupy
    // real layout height, so content needs no synthetic inset.
    const contentInset = 0;

    return (
        <View style={[{ flex: 1, backgroundColor: theme.colors.surface }, style]}>
            <View pointerEvents="box-none">
                {topBar}
            </View>
            {searchAccessory ? (
                <View
                    pointerEvents="auto"
                    style={{ paddingTop: insets.top + accessoryTopSpacing, paddingBottom: accessoryBottomSpacing }}
                >
                    {searchAccessory}
                </View>
            ) : null}
            <ContentInsetContext.Provider value={contentInset}>
                <View style={{ flex: 1 }}>{children}</View>
            </ContentInsetContext.Provider>
        </View>
    );
});

/** ScrollView that reserves the initial space below a floating TopAppBar. */
export interface PageScrollViewProps extends ScrollViewProps {
    pageScrollRef?: React.Ref<ScrollView>;
}

export function PageScrollView({ pageScrollRef, contentContainerStyle, ...props }: PageScrollViewProps) {
    const inset = usePageContentInset();
    const adjustedStyle = useMemo(() => withTopInset(contentContainerStyle, inset), [contentContainerStyle, inset]);
    return <ScrollView {...props} ref={pageScrollRef} style={[styles.scroll, props.style]} contentContainerStyle={adjustedStyle} />;
}

/** FlatList equivalent of PageScrollView for pages built around virtualized data. */
export interface PageFlatListProps<ItemT> extends FlatListProps<ItemT> {
    listRef?: React.Ref<FlatList<ItemT>>;
}

export function PageFlatList<ItemT>({ listRef, ...props }: PageFlatListProps<ItemT>) {
    const inset = usePageContentInset();
    const adjustedStyle = useMemo(() => withTopInset(props.contentContainerStyle, inset), [props.contentContainerStyle, inset]);
    return (
        <FlatList
            {...props}
            ref={listRef}
            initialNumToRender={props.initialNumToRender ?? 5}
            maxToRenderPerBatch={props.maxToRenderPerBatch ?? 5}
            windowSize={props.windowSize ?? 5}
            updateCellsBatchingPeriod={props.updateCellsBatchingPeriod ?? 48}
            removeClippedSubviews={props.removeClippedSubviews ?? false}
            style={[styles.scroll, props.style]}
            contentContainerStyle={adjustedStyle}
        />
    );
}

/** FlashList equivalent of PageFlatList, preserving the same floating-bar inset. */
export interface PageFlashListProps<ItemT> extends FlashListProps<ItemT> {
    listRef?: React.Ref<FlashListRef<ItemT>>;
}

export function PageFlashList<ItemT>({ listRef, contentContainerStyle, ...props }: PageFlashListProps<ItemT>) {
    const inset = usePageContentInset();
    const adjustedStyle = useMemo(() => withTopInset(contentContainerStyle, inset), [contentContainerStyle, inset]);
    return (
        <FlashList
            {...props}
            ref={listRef}
            style={[styles.scroll, props.style]}
            contentContainerStyle={adjustedStyle}
        />
    );
}

export interface PageSettingsSection {
    key: string;
    node: React.ReactNode;
}

const renderPageSettingsSection: ListRenderItem<PageSettingsSection> = ({ item }) => <>{item.node}</>;

export interface PageSettingsListProps extends Omit<FlashListProps<PageSettingsSection>, 'data' | 'renderItem' | 'keyExtractor'> {
    sections: readonly PageSettingsSection[];
    listRef?: React.Ref<FlashListRef<PageSettingsSection>>;
}

/** Virtualizes settings by complete visual group so grouped surfaces stay intact. */
export function PageSettingsList({ sections, listRef, contentContainerStyle, ...props }: PageSettingsListProps) {
    const inset = usePageContentInset();
    const adjustedStyle = useMemo(() => withTopInset(contentContainerStyle, inset), [contentContainerStyle, inset]);
    return (
        <FlashList
            {...props}
            ref={listRef}
            data={sections}
            keyExtractor={(section) => section.key}
            renderItem={renderPageSettingsSection}
            style={[styles.scroll, props.style]}
            contentContainerStyle={adjustedStyle}
        />
    );
}

/** Non-scrolling page content that also clears a floating TopAppBar. */
export function PageContent({ style, children }: { style?: StyleProp<ViewStyle>; children: React.ReactNode }) {
    const inset = usePageContentInset();
    const adjustedStyle = useMemo(() => withTopInset(style, inset), [style, inset]);
    return <View style={adjustedStyle}>{children}</View>;
}

export function withTopInset(style: ScrollViewProps['contentContainerStyle'] | FlatListProps<unknown>['contentContainerStyle'], inset: number) {
    if (inset <= 0) return style;
    const flattened = StyleSheet.flatten(style) ?? {};
    const currentTop = typeof flattened.paddingTop === 'number' ? flattened.paddingTop : 0;
    return [style, { paddingTop: currentTop + inset }];
}

const styles = StyleSheet.create({
    scroll: { flex: 1 },
});
