# react-native-hyper-ui

A HyperOS / Miuix React Native UI library: theme, motion, primitives, controls,
navigation and page composition.

This package is standalone and HyperOS-only. It does not import, re-export or
depend on any other UI library, and it ships one visual language. There is no
glass material, no ColorOS theme and no multi-family theme union here — a
different visual language is a different package.

## What you get

**Theme** — one `HyperTheme`: palette, typography, spacing, radius, opacity,
component metrics, presentation semantics and wallpaper tokens.

**Motion** — `MotionProvider`, the folme spring tables (`folmeSpring`,
`folmeSpringByResponse`) and the presets the components animate with.

**Primitives** — `Text`, `Icon`, `Divider`, `Pressable`, `PressableScale`,
`PressIndication`.

**Controls** — `Button`, `Card`, `Checkbox`, `Switch`, `Slider`,
`SegmentedControl`, `SearchBar`, `TopAppBar`, `NavigationBar`, `Dialog`,
`BottomSheet`, `Menu`, `Snackbar`, `Input`, `ListRow`, `NumberWheel`,
`ProgressIndicator`, `SurfaceGroup`, `PreferenceGroup`.

**Page composition** — `PageScaffold`, `PageScrollView`, `PageFlatList`,
`PageFlashList`, `PageContent`, `SettingsPage`, `StaticSettingsPage`,
`SettingsSection`, `FeedPage`.

## Install

```sh
npm install react-native-hyper-ui
```

Peer dependencies: `react`, `react-native`, `react-native-reanimated`,
`react-native-worklets`, `react-native-gesture-handler`,
`react-native-safe-area-context`, `@expo/vector-icons`, and optionally
`@shopify/flash-list` (for the virtualised page templates) and
`react-native-svg`.

Reanimated 4 projects also need its Worklets Babel plugin, and interactive
components must sit under `GestureHandlerRootView`.

`react-native-reanimated` is pinned to the 4.1 line. Reanimated 4.2 requires
Worklets 0.7+ and 4.3 requires 0.8.x, neither of which pairs with the Worklets
line this package declares, so a wider range makes a clean `npm install` fail
with ERESOLVE.

## Demo

`example/` is a launchable Expo app that consumes this package from a packed
tarball, exactly as an outside project would:

```sh
cd example && npm install && npx expo run:android
```

See `example/README.md` for regenerating the tarball and for two Metro traps
that are easy to hit.

## Use

```tsx
import { HyperUIProvider, Button, Card, Text } from 'react-native-hyper-ui';

export function Example() {
    return (
        <HyperUIProvider mode="system">
            <Card onPress={() => {}}>
                <Text type="headline1">开始阅读</Text>
                <Button type="primary" onPress={() => {}}>继续</Button>
            </Card>
        </HyperUIProvider>
    );
}
```

`HyperUIProvider` publishes the theme and mounts `MotionProvider`. `useHyperTheme()`
reads the theme; `useTheme()` is a kept alias.

### Theme values

Light primary `#3482FF`, dark primary `#277AF7`. Body text is 16dp, controls are
40dp tall, the switch is 49×28, and the collapsed top bar is 52dp — the miuix
reference values, pinned by `tests/themeResolver.test.ts`.

`buildHyperTheme(dark, fonts)` builds a theme from the same tables with a
caller-supplied font stack, so palette and metrics can be asserted without
importing React Native.

### Page templates

Pages pick a template instead of assembling a list and a top bar by hand:

```tsx
<SettingsPage
    title="设置"
    back={() => router.back()}
    sections={[{ key: 'appearance', node: <AppearanceSection /> }]}
/>
```

`PageScaffold` owns the top-bar/search clearance; `PageFlashList` and
`PageFlatList` inherit the same content inset, so a page's first row lands in the
same place whichever list implementation it uses.

## Tests

```sh
npm run typecheck
npm test          # theme resolver, miuix token values, input label state, independence
npm run build
```

The independence test scans the package source and manifest. It asserts that this
package imports no other UI library, carries no glass material types or branches,
and declares no such dependency. There is no ColorOS export because ColorOS no
longer exists: the application ships HyperOS and Liquid Glass as two peer
packages, and a future visual language would be a third one.

`npm run typecheck` covers library source only. The demo is a separate project
with its own install and its own `tsconfig.json` — check it from `example/` with
`npm run typecheck` after `npm install` there.

## License

UNLICENSED. See `NOTICE.md` for the upstream references this library ports.
