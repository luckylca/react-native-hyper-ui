import React, { useState } from 'react';
import { ScrollView, View } from 'react-native';
import {
    Button,
    Card,
    Checkbox,
    Dialog,
    Divider,
    HyperUIProvider,
    Icon,
    Input,
    ListRow,
    NavigationBar,
    NumberWheel,
    PageScaffold,
    ProgressIndicator,
    SearchBar,
    SegmentedControl,
    SettingsSection,
    Slider,
    Snackbar,
    SurfaceGroup,
    Switch,
    Text,
    TopAppBar,
    useTheme,
} from 'react-native-hyper-ui';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

/**
 * Standalone HyperOS demo.
 *
 * Runs against this package alone: no other UI library is installed or imported.
 * Everything below is the family's real surface — in-flow cards, the 49×28 miuix
 * switch, the 52dp collapsed top bar, the folme spring on press.
 */
export default function App() {
    return (
        <GestureHandlerRootView style={{ flex: 1 }}>
            <SafeAreaProvider>
                <HyperUIProvider mode="system">
                    <Demo />
                </HyperUIProvider>
            </SafeAreaProvider>
        </GestureHandlerRootView>
    );
}

const TABS = ['控件', '设置', '页面'];

function Demo() {
    const theme = useTheme();
    const [tab, setTab] = useState(0);
    const [notify, setNotify] = useState(true);
    const [volume, setVolume] = useState(0.4);
    const [query, setQuery] = useState('');
    const [dialog, setDialog] = useState(false);
    const [snack, setSnack] = useState('');
    const [wheel, setWheel] = useState(10);
    const [title, setTitle] = useState('');

    return (
        <SafeAreaView style={{ flex: 1, backgroundColor: theme.colors.background }}>
            <TopAppBar
                title="HyperOS"
                back={() => {}}
                actions={
                    <Text type="body2" color={theme.colors.primary} onPress={() => setDialog(true)}>
                        关于
                    </Text>
                }
            />
            <ScrollView
                contentContainerStyle={{ padding: theme.spacing.lg, gap: theme.spacing.md }}
                keyboardShouldPersistTaps="handled"
            >
                <SegmentedControl tabs={TABS} selected={tab} onSelect={setTab} />

                {tab === 0 ? (
                    <>
                        <Card onPress={() => setSnack('Card 点击')}>
                            <View style={{ gap: theme.spacing.xs }}>
                                <Text type="headline1">卡片</Text>
                                <Text type="body2" color={theme.colors.onSurfaceVariantSummary}>
                                    圆角、阴影与按压反馈都来自 HyperTheme。
                                </Text>
                            </View>
                        </Card>

                        <View style={{ flexDirection: 'row', gap: theme.spacing.sm }}>
                            <Button type="primary" onPress={() => setSnack('主要按钮')} style={{ flex: 1 }}>
                                主要
                            </Button>
                            <Button type="default" onPress={() => setSnack('次要按钮')} style={{ flex: 1 }}>
                                次要
                            </Button>
                        </View>

                        <SearchBar
                            value={query}
                            onChangeText={setQuery}
                            onSearch={(text) => setSnack(`搜索：${text || '（空）'}`)}
                            label="搜索"
                            actionText="搜索"
                            onAction={() => setSnack(`搜索：${query || '（空）'}`)}
                        />

                        <SurfaceGroup>
                            <ListRow
                                title="开关"
                                summary="49×28，miuix 比例"
                                trailing={<Switch value={notify} onValueChange={setNotify} />}
                            />
                            <ListRow
                                title="复选框"
                                trailing={<Checkbox value={notify} onValueChange={setNotify} />}
                            />
                            <ListRow
                                title="滑杆"
                                summary={`${Math.round(volume * 100)}%`}
                                trailing={
                                    <Slider
                                        value={volume}
                                        minimumValue={0}
                                        maximumValue={1}
                                        onValueChange={setVolume}
                                        style={{ width: 140 }}
                                        accessibilityLabel="音量"
                                    />
                                }
                            />
                            <ListRow title="数字滚轮" trailing={<Text type="body1">{wheel}</Text>} />
                        </SurfaceGroup>

                        <NumberWheel value={wheel} min={0} max={20} step={1} onChange={setWheel} />

                        <View style={{ gap: theme.spacing.sm }}>
                            <Text type="footnote1" color={theme.colors.onSurfaceVariantSummary}>
                                进度 {Math.round(volume * 100)}%
                            </Text>
                            <ProgressIndicator progress={volume} />
                            <ProgressIndicator indeterminate />
                        </View>

                        <Input
                            value={title}
                            onChangeText={setTitle}
                            label="标题"
                            placeholder="输入内容"
                        />
                    </>
                ) : null}

                {tab === 1 ? (
                    <>
                        <SettingsSection title="外观">
                            <ListRow
                                title="通知"
                                summary="列表行与右侧控件同属一张表面"
                                trailing={<Switch value={notify} onValueChange={setNotify} />}
                            />
                            <ListRow title="动效" summary="folme 弹簧，不降低刷新率" />
                        </SettingsSection>
                        <SettingsSection title="其他">
                            <ListRow
                                title="关于"
                                icon={<Icon name="information-outline" size={20} color={theme.colors.onSurface} />}
                                onPress={() => setDialog(true)}
                            />
                        </SettingsSection>
                    </>
                ) : null}

                {tab === 2 ? (
                    <PageScaffold topBar={<TopAppBar title="页面模板" />}>
                        <View style={{ gap: theme.spacing.md }}>
                            <Text type="body2" color={theme.colors.onSurfaceVariantSummary}>
                                SettingsPage / PageScaffold / FeedPage 统一顶栏高度与内容内边距。
                                页面只给数据与分区，不重复配置列表参数。
                            </Text>
                            <Divider />
                            <Text type="body2" color={theme.colors.onSurfaceVariantSummary}>
                                这个脚手架内部就是 PageScaffold：下面这段内容的第一行，
                                与其他页面首行落在同一位置。
                            </Text>
                        </View>
                    </PageScaffold>
                ) : null}
            </ScrollView>

            <NavigationBar items={TABS.map((label) => ({ label }))} selected={tab} onSelect={setTab} />

            <Dialog
                visible={dialog}
                title="react-native-hyper-ui"
                summary="HyperOS / Miuix 风格的 React Native 组件库。独立发布，不依赖任何其他 UI 库。"
                closeOnClickModal
                onClose={() => setDialog(false)}
            >
                <Button type="primary" onPress={() => setDialog(false)}>
                    知道了
                </Button>
            </Dialog>

            <Snackbar
                visible={snack !== ''}
                message={snack}
                withDismissAction
                onDismiss={() => setSnack('')}
            />
        </SafeAreaView>
    );
}
