# React Native Hyper UI

A HyperOS / Miuix-inspired React Native UI library with theme tokens, responsive controls, spring motion, overlays and page templates.

**Package:** `react-native-hyper-ui` · **Version:** 0.2.0

**English** | [简体中文](README.zh-CN.md)

[![npm version](https://img.shields.io/npm/v/react-native-hyper-ui)](https://www.npmjs.com/package/react-native-hyper-ui) ![License: MIT](https://img.shields.io/badge/license-MIT-blue) ![Performance optimized](https://img.shields.io/badge/performance-optimized-22c55e)

[Repository](https://github.com/luckylca/react-native-hyper-ui) · [Issues](https://github.com/luckylca/react-native-hyper-ui/issues) · [Expo example](example/README.md)

## Showcase

Real Android device screenshots from the Expo example.

| Controls | Settings | Dialog |
| :---: | :---: | :---: |
| <img src="https://raw.githubusercontent.com/luckylca/react-native-hyper-ui/main/docs/images/controls.webp" width="260" alt="Hyper UI controls"> | <img src="https://raw.githubusercontent.com/luckylca/react-native-hyper-ui/main/docs/images/settings.webp" width="260" alt="Hyper UI settings"> | <img src="https://raw.githubusercontent.com/luckylca/react-native-hyper-ui/main/docs/images/dialog.webp" width="260" alt="Hyper UI dialog"> |

## Performance

Uses memoized components, cached gestures and Reanimated shared values to reduce redundant rendering and keep interactions responsive.

## Features

- One cohesive visual language: opaque surfaces, grouped lists, clear selection colors and subtle press feedback.
- Shared tokens for palette, typography, spacing, radii, component dimensions and presentation.
- Reanimated-driven switches, sliders, cards, dialogs and sheets, with Folme-style spring and easing presets.
- System, light and dark modes, plus an explicit reduced-motion preference.
- Settings, static-content and feed templates with consistent safe-area and top-bar spacing.


## Version requirements

The development baseline is Expo SDK 54 and the React Native New Architecture. Other hosts must configure the same native peers.

| Dependency | Supported range / example version |
| --- | --- |
| React | `>=19 <20` / `19.1.0` |
| React Native | `>=0.81 <0.86` / `0.81.5` |
| Reanimated | `>=4.1.1 <4.4` / `4.1.1` |
| Worklets | `>=0.5.1 <0.9` / `0.5.1` |
| Gesture Handler | `^2.28.0` |
| Safe Area Context | `^5.6.0` |
| Expo Vector Icons | `^15.0.3` |
| FlashList / SVG | `^2.3.2` / `^15.12.1` |

See [package.json](package.json) for full peer ranges. FlashList and SVG are required peers used by the public component entry points. Choose matching animation peers using the combinations below. Android is the primary validation platform; check platform-specific keyboard, gesture and layout behavior when targeting iOS or Web.

### Animation dependency combinations

| Reanimated | Worklets |
| --- | --- |
| 4.1.x | 0.5.x or 0.6.x |
| 4.2.x | 0.7.x or 0.8.x |
| 4.3.x | 0.8.x |

Peer ranges allow React Native 0.81–0.85. The device demo uses the pinned Expo 54 / React Native 0.81.5 baseline; the range is not a native test matrix for every host. Choose versions supported by your Expo SDK and by the animation packages together. See [dependency validation](docs/publishing.md#dependency-validation--依赖验证) for the checked combinations.

## Install

```sh
npm install react-native-hyper-ui
```

Install and configure the native peers listed below for your application.

### Build from source

Build the package archive, then install it in your project:

```sh
git clone https://github.com/luckylca/react-native-hyper-ui.git
cd react-native-hyper-ui
npm ci
npm run typecheck
npm test
npm pack
```

`npm pack` builds CommonJS, ESM and TypeScript declarations and creates `react-native-hyper-ui-0.2.0.tgz`. In an existing Expo SDK 54 project:

```sh
npm install /absolute/path/react-native-hyper-ui-0.2.0.tgz
npx expo install react-native-gesture-handler react-native-safe-area-context react-native-svg @expo/vector-icons expo-font
npm install react-native-reanimated@~4.1.1 react-native-worklets@0.5.1 @shopify/flash-list@2.3.2
```

Rebuild the native app after installing native dependencies, for example with `npx expo run:android`. No dedicated renderer or config plugin is required by this library. Configure Gesture Handler, Reanimated, Worklets and Safe Area Context according to their installation guides. The Expo SDK 54 example uses `babel-preset-expo`; other Babel setups should follow the Worklets 0.5 / Reanimated 4.1 configuration.

## Quick start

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
      <PreferenceGroup title="Notifications">
        <ListRow
          title="Notifications"
          summary="Notify me about new messages"
          trailing={<Switch value={enabled} onValueChange={setEnabled} />}
        />
      </PreferenceGroup>
    ),
  }], [enabled]);

  return <SettingsPage title="Preferences" sections={sections} />;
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

The application supplies values, callbacks and content; controls own their presentation and motion. Mount `GestureHandlerRootView` and `SafeAreaProvider` above the library provider. Business settings remain owned by the consuming application.

## Components

| Category | Public components |
| --- | --- |
| Primitives | `Text`, `Icon`, `Surface`, `Divider`, `Pressable`, `PressableScale`, `PressIndication` |
| Buttons and inputs | `Button`, `Checkbox`, `Switch`, `Slider`, `Input`, `SearchBar`, `SegmentedControl` |
| Content | `Card`, `ListRow`, `PreferenceGroup`, `SurfaceGroup`, `SettingsSection` |
| Navigation | `TopAppBar`, `NavigationBar` |
| Overlays | `Dialog`, `BottomSheet`, `Menu`, `Snackbar` |
| Additional controls | `NumberWheel`, `ProgressIndicator` |
| Pages | `SettingsPage`, `StaticSettingsPage`, `FeedPage`, `PageScaffold`, `PageContent` |
| Scrolling and lists | `PageScrollView`, `PageFlatList`, `PageFlashList`, `PageSettingsList`, `PageFeedList` |

Common controlled properties:

| Component | State and callbacks |
| --- | --- |
| `Button` | `type="default" / "primary"`, `disabled`, `onPress` |
| `Switch` / `Checkbox` | `value`, `onValueChange`, `disabled` |
| `Slider` | `value`, `minimumValue`, `maximumValue`, `step`, `onValueChange`, `onSlidingComplete` |
| `Input` / `SearchBar` | `value`, `onChangeText`; SearchBar also provides `onSearch` |
| `SegmentedControl` | `tabs`, `selected`, `onSelect` |
| `NavigationBar` | `items`, `selected`, `onSelect`, `renderIcon` |
| `Dialog` / `BottomSheet` | `visible`, `onClose`, `title`, `children` |
| `ProgressIndicator` | `progress` (0–1), `indeterminate` |

Full props are included in the exported TypeScript declarations. A `ListRow` without interaction callbacks uses a static path; interactive rows retain touch and accessibility feedback.

## Page composition

`SettingsPage` accepts `sections: { key, node }[]` with stable keys. `StaticSettingsPage` suits short settings content; `FeedPage` provides feed composition. Screens do not need to duplicate top-bar and list-clearance settings.

For custom pages:

```tsx
import { PageScaffold, PageScrollView, Text, TopAppBar } from 'react-native-hyper-ui';

<PageScaffold topBar={<TopAppBar title="Details" back={goBack} />}>
  <PageScrollView contentContainerStyle={{ paddingHorizontal: 20 }}>
    <Text type="body1">Page content</Text>
  </PageScrollView>
</PageScaffold>;
```

The navigation layer supplies `goBack`; the library does not require a particular router. Templates handle their own top-bar clearance. `usePageContentInset` supports custom content hosts. Applications own data fetching, pagination and persistence.

## Theme and motion

```tsx
import { HyperUIProvider, useHyperTheme } from 'react-native-hyper-ui';

<HyperUIProvider mode="dark" reducedMotion={false}>
  <YourScreen />
</HyperUIProvider>;
```

- `mode`: `system` (default), `light` or `dark`.
- `reducedMotion`: request reduced animation; the application can map system accessibility preferences to this property.
- `value`: a complete `HyperTheme` takes precedence over `mode`.
- `useHyperTheme()`: read colors, typography, spacing, radii, opacity, component tokens and presentation.
- `resolveHyperTheme(dark)`, `hyperosLightTheme` and `hyperosDarkTheme`: preset theme instances.
- `buildHyperTheme`: construct a theme through the public API.
- `ThemeProvider` and `useTheme`: compatibility aliases; prefer the explicit Hyper API names for new integrations.

The `motion` entry point exports `folmeSpring`, `folmeSpringByResponse`, easing functions and component motion presets. Standard controls already encapsulate their worklets and interaction behavior.

## Dialogs and notifications

```tsx
import { Button, Dialog, Snackbar } from 'react-native-hyper-ui';

<Dialog visible={dialogOpen} onClose={closeDialog} title="Save changes" summary="Save this configuration?">
  <Button onPress={closeDialog}>Cancel</Button>
  <Button type="primary" onPress={saveChanges}>Save</Button>
</Dialog>;

<Snackbar visible={noticeVisible} message="Saved" actionLabel="Undo" onAction={undoChanges} />;
```

Define these state values and callbacks in your screen. The library handles presentation, interaction and transitions; the consumer owns confirmation, undo, notification timing and queueing.

## Public entry points

| Import | Contents |
| --- | --- |
| `react-native-hyper-ui` | Complete public API |
| `react-native-hyper-ui/theme` | Provider, themes, tokens and types |
| `react-native-hyper-ui/motion` | Springs, easing and motion context |
| `react-native-hyper-ui/primitives` | Basic UI elements |
| `react-native-hyper-ui/components` | Controls and page templates |
| `react-native-hyper-ui/hooks` | Reusable interaction hooks |

Exports provide React Native source conditions, CommonJS, ESM and TypeScript declarations. Import public entry points instead of reaching into `src/*`.

## Example and development

From the repository root:

```sh
npm ci
node -e "require('fs').mkdirSync('example/vendor',{recursive:true})"
npm pack --pack-destination example/vendor
cd example
npm install
npm run typecheck
npx expo run:android
# With macOS / Xcode: npx expo run:ios
```

The example consumes the archive through public imports. After changing the library, repack it and run `npm install ./vendor/react-native-hyper-ui-0.2.0.tgz` inside `example`. See the [example guide](example/README.md).

```sh
npm run typecheck
npm test
npm run build
npm pack
```

`src/` is authoritative; `lib/` is generated. Tests cover themes, input presentation, safe-area behavior and package boundaries. Keep generated dependencies, archives and temporary output out of Git.

## Publishing

See the [npm publishing guide](docs/publishing.md) for package checks, archive creation, dry runs and registry publication.

## License

Licensed under the **MIT License**. See [LICENSE](LICENSE). Design references and attribution are recorded in [NOTICE.md](NOTICE.md). Third-party names, trademarks and materials retain their respective rights.
