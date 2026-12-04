# React Native Hyper UI

HyperOS / Miuix 风格的 React Native UI 组件库。提供主题 tokens、基础元素、表单控件、弹簧动效、弹层和页面模板，使用一致的浅色 / 深色视觉与交互规则。

包名：**`react-native-hyper-ui`** · 当前源码版本：**0.2.0**

[源代码](https://github.com/luckylca/react-native-hyper-ui) · [问题反馈](https://github.com/luckylca/react-native-hyper-ui/issues) · [Expo 示例](example/README.md) · [来源与许可说明](NOTICE.md)


[English](README.md) | **简体中文**

[![npm 版本](https://img.shields.io/npm/v/react-native-hyper-ui)](https://www.npmjs.com/package/react-native-hyper-ui) ![License: MIT](https://img.shields.io/badge/license-MIT-blue) ![Performance optimized](https://img.shields.io/badge/performance-optimized-22c55e)

## 展示

以下图片来自 Expo 示例的 Android 真机界面。

| 控件 | 设置 | 对话框 |
| :---: | :---: | :---: |
| <img src="https://raw.githubusercontent.com/luckylca/react-native-hyper-ui/main/docs/images/controls.webp" width="260" alt="Hyper UI 控件"> | <img src="https://raw.githubusercontent.com/luckylca/react-native-hyper-ui/main/docs/images/settings.webp" width="260" alt="Hyper UI 设置"> | <img src="https://raw.githubusercontent.com/luckylca/react-native-hyper-ui/main/docs/images/dialog.webp" width="260" alt="Hyper UI 对话框"> |

## 性能优化

通过组件 memo、手势缓存和 Reanimated shared values 减少重复渲染，优化连续交互。

## 设计范围

- 单一的 HyperOS 风格：实体表面、分组列表、明确的选中颜色和轻微按压反馈。
- 文字、图标、间距、圆角、配色与组件尺寸由同一套主题 tokens 驱动。
- Reanimated 驱动开关、滑块、卡片、弹窗与面板动效，提供 Folme 风格弹簧和缓动预设。
- 支持跟随系统 / 浅色 / 深色主题，以及减少动态效果的偏好。
- 设置页、静态页面与信息流模板统一处理安全区、顶栏留位和滚动上下文。


## 兼容版本

当前开发基线为 Expo SDK 54、React Native 新架构。非 Expo 项目也需要配置相同的原生 peer 依赖。

| 依赖 | 范围 / 示例版本 |
| --- | --- |
| React | `>=19 <20` / `19.1.0` |
| React Native | `>=0.81 <0.86` / `0.81.5` |
| Reanimated | `>=4.1.1 <4.4` / `4.1.1` |
| Worklets | `>=0.5.1 <0.9` / `0.5.1` |
| Gesture Handler | `^2.28.0` |
| Safe Area Context | `^5.6.0` |
| Expo Vector Icons | `^15.0.3` |
| FlashList / SVG | `^2.3.2` / `^15.12.1` |

完整范围见 [package.json](package.json)。FlashList 和 SVG 是公开组件入口使用的必需 peer 依赖。Android 是主要验收平台；iOS 和 Web 的具体布局、手势及键盘行为应在目标项目验证。

### 动画依赖组合

| Reanimated | Worklets |
| --- | --- |
| 4.1.x | 0.5.x 或 0.6.x |
| 4.2.x | 0.7.x 或 0.8.x |
| 4.3.x | 0.8.x |

Peer 范围允许 React Native 0.81–0.85。真机示例使用固定的 Expo 54 / React Native 0.81.5 基线，并非每种宿主版本的原生验收矩阵。请同时遵循 Expo SDK 和动画库的版本组合要求。

## 安装

```sh
npm install react-native-hyper-ui
```

根据项目环境安装并配置下文列出的原生依赖。

### 从源码构建

从本仓库构建安装包，再安装到自己的项目：

```sh
git clone https://github.com/luckylca/react-native-hyper-ui.git
cd react-native-hyper-ui
npm ci
npm run typecheck
npm test
npm pack
```

`npm pack` 自动构建 CommonJS、ESM 与 TypeScript 声明，输出 `react-native-hyper-ui-0.2.0.tgz`。在已有的 Expo SDK 54 消费项目中执行：

```sh
npm install /absolute/path/react-native-hyper-ui-0.2.0.tgz
npx expo install react-native-gesture-handler react-native-safe-area-context react-native-svg @expo/vector-icons expo-font
npm install react-native-reanimated@~4.1.1 react-native-worklets@0.5.1 @shopify/flash-list@2.3.2
```

原生依赖安装后重新构建应用，例如 `npx expo run:android`。本库不需要专用原生 renderer 或 config plugin；Gesture Handler、Reanimated、Worklets、Safe Area 等 peer 仍需按其官方说明正确配置。Expo SDK 54 示例使用 `babel-preset-expo`；非 Expo Babel 配置应按 Worklets 0.5 / Reanimated 4.1 的说明配置插件。

## 最小完整页面

```tsx
import React, { useMemo, useState } from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import {
  HyperUIProvider, ListRow, PreferenceGroup, SettingsPage, Switch,
} from 'react-native-hyper-ui';

function Preferences() {
  const [enabled, setEnabled] = useState(true);
  const sections = useMemo(() => [{
    key: 'notifications',
    node: (
      <PreferenceGroup title="通知">
        <ListRow
          title="接收通知"
          summary="有新消息时提醒"
          trailing={<Switch value={enabled} onValueChange={setEnabled} />}
        />
      </PreferenceGroup>
    ),
  }], [enabled]);

  return <SettingsPage title="偏好设置" sections={sections} />;
}

export default function App() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <HyperUIProvider mode="system">
          <Preferences />
        </HyperUIProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
```

应用只传入值、回调与内容。控件负责视觉与动效，不隐式保存通知等业务配置。`GestureHandlerRootView` 和 `SafeAreaProvider` 应位于组件树上方；Provider 本身不替应用创建这两个环境。

## 组件目录

| 类别 | 公开组件 |
| --- | --- |
| 基础元素 | `Text`、`Icon`、`Surface`、`Divider`、`Pressable`、`PressableScale`、`PressIndication` |
| 按钮与输入 | `Button`、`Checkbox`、`Switch`、`Slider`、`Input`、`SearchBar`、`SegmentedControl` |
| 内容与分组 | `Card`、`ListRow`、`PreferenceGroup`、`SurfaceGroup`、`SettingsSection` |
| 导航 | `TopAppBar`、`NavigationBar` |
| 弹层与提示 | `Dialog`、`BottomSheet`、`Menu`、`Snackbar` |
| 更多控件 | `NumberWheel`、`ProgressIndicator` |
| 页面 | `SettingsPage`、`StaticSettingsPage`、`FeedPage`、`PageScaffold`、`PageContent` |
| 滚动与列表 | `PageScrollView`、`PageFlatList`、`PageFlashList`、`PageSettingsList`、`PageFeedList` |

常用受控属性：

| 组件 | 状态与回调 |
| --- | --- |
| `Button` | `type="default" / "primary"`、`disabled`、`onPress` |
| `Switch` / `Checkbox` | `value`、`onValueChange`、`disabled` |
| `Slider` | `value`、`minimumValue`、`maximumValue`、`step`、`onValueChange`、`onSlidingComplete` |
| `Input` / `SearchBar` | `value`、`onChangeText`；SearchBar 另有 `onSearch` |
| `SegmentedControl` | `tabs`、`selected`、`onSelect` |
| `NavigationBar` | `items`、`selected`、`onSelect`、`renderIcon` |
| `Dialog` / `BottomSheet` | `visible`、`onClose`、`title`、`children` |
| `ProgressIndicator` | `progress`（0–1）、`indeterminate` |

完整 props 和类型由包内声明提供。没有操作回调的 `ListRow` 使用静态内容路径；可交互条目保留触摸和无障碍反馈。

## 页面组合

`SettingsPage` 接收稳定 key 的 `sections: { key, node }[]`，按分组组织设置列表。`StaticSettingsPage` 适合较短的静态设置内容；`FeedPage` 提供信息流布局。应用无需为每个页面复制顶栏与列表留位参数。

自定义页面可使用：

```tsx
import { PageScaffold, PageScrollView, Text, TopAppBar } from 'react-native-hyper-ui';

<PageScaffold topBar={<TopAppBar title="详情" back={goBack} />}>
  <PageScrollView contentContainerStyle={{ paddingHorizontal: 20 }}>
    <Text type="body1">页面内容</Text>
  </PageScrollView>
</PageScaffold>;
```

`goBack` 由导航层提供，本库不绑定特定导航框架。使用这些模板时，不要再给内容叠加同一份顶栏 padding。特殊宿主可通过 `usePageContentInset` 获取所需留位。列表应有稳定 key；数据获取、分页与持久化仍由应用负责。

## 主题与动效

```tsx
import { HyperUIProvider, useHyperTheme } from 'react-native-hyper-ui';

<HyperUIProvider mode="dark" reducedMotion={false}>
  <YourScreen />
</HyperUIProvider>;
```

- `mode`：`system`（默认）、`light`、`dark`。
- `reducedMotion`：显式请求减少动态效果；应用可将系统无障碍偏好映射到该属性。
- `value`：传入完整 `HyperTheme` 时优先于 `mode`，用于应用已经解析好的主题。
- `useHyperTheme()`：读取 `colors`、`typography`、`spacing`、`radius`、`opacity`、`components` 与 presentation。
- `resolveHyperTheme(dark)`、`hyperosLightTheme`、`hyperosDarkTheme` 提供预设实例；`buildHyperTheme` 提供主题构造入口。
- `ThemeProvider` / `useTheme` 是兼容别名；新接入建议使用明确的 Hyper API 名称。

`motion` 子入口公开 `folmeSpring`、`folmeSpringByResponse`、缓动与组件动效预设。标准控件已经封装其交互，普通使用不需要自行组合 worklet。

## 弹层示例

```tsx
import { Button, Dialog, Snackbar } from 'react-native-hyper-ui';

<Dialog visible={dialogOpen} onClose={closeDialog} title="保存更改" summary="是否保存当前配置？">
  <Button onPress={closeDialog}>取消</Button>
  <Button type="primary" onPress={saveChanges}>保存</Button>
</Dialog>;

<Snackbar visible={noticeVisible} message="已保存" actionLabel="撤销" onAction={undoChanges} />;
```

上述状态和业务回调由应用定义。库负责呈现、交互与过渡；确认、撤销、计时或队列逻辑由消费项目决定。

## 公开入口

| 路径 | 用途 |
| --- | --- |
| `react-native-hyper-ui` | 全部公开 API |
| `react-native-hyper-ui/theme` | Provider、主题、tokens 和类型 |
| `react-native-hyper-ui/motion` | 弹簧、缓动与动效上下文 |
| `react-native-hyper-ui/primitives` | 基础元素 |
| `react-native-hyper-ui/components` | 组件与页面模板 |
| `react-native-hyper-ui/hooks` | 通用交互 hooks |

包同时提供 React Native 源码条件、CommonJS、ESM 和类型声明。不要深层导入 `src/*`，不要依赖库在消费项目中的文件夹位置。

## 示例与开发验证

从仓库根目录执行：

```sh
npm ci
node -e "require('fs').mkdirSync('example/vendor',{recursive:true})"
npm pack --pack-destination example/vendor
cd example
npm install
npm run typecheck
npx expo run:android
# 有 macOS / Xcode 环境时可使用 npx expo run:ios
```

示例从 tarball 安装本库，使用公开包入口。修改组件后重新打包，再在示例目录执行 `npm install ./vendor/react-native-hyper-ui-0.2.0.tgz`；详细步骤见 [示例说明](example/README.md)。

组件仓库检查：

```sh
npm run typecheck
npm test
npm run build
npm pack
```

`src/` 是源码，`lib/` 是生成的构建输出；`tests/` 验证主题、输入状态、安全区和包边界。不要提交 `node_modules/`、tarball 或临时构建产物。

## 发布到 npm

打包检查、生成安装包、发布预演和正式发布步骤见 [npm 发布说明](docs/publishing.md)。

## 许可与来源

本项目采用 **MIT License**，完整条款见 [LICENSE](LICENSE)。设计参考与第三方声明见 [NOTICE.md](NOTICE.md)。第三方名称、商标与材料保留各自权利。
