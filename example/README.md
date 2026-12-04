# Hyper UI Expo 示例

独立 Expo SDK 54 消费项目，通过 npm tarball 安装 `react-native-hyper-ui`，只使用公开包入口。

## 首次运行

先在组件仓库根目录生成示例依赖的 archive，再进入示例安装。以下步骤适用于 PowerShell 和 POSIX shell：

```sh
npm ci
node -e "require('fs').mkdirSync('example/vendor',{recursive:true})"
npm pack --pack-destination example/vendor
cd example
npm install
npm run typecheck
npx expo run:android
```

需要配置 JDK 17 和 Android SDK。示例固定 React 19.1 / React Native 0.81.5、Reanimated 4.1 与 Worklets 0.5；不要单独升级到不兼容的动画版本。

## 更新组件

修改库源码后，在组件根目录重新打包：

```sh
npm pack --pack-destination example/vendor
cd example
npm install ./vendor/react-native-hyper-ui-0.2.0.tgz
npm run typecheck
```

tarball 安装能按真实消费者的方式验证包内容，避免目录 symlink 引入多份 React 或 native peer。生成的 tarball 与 node_modules 不提交。

## 展示与配置

示例包含主题、表单控件、导航、分组内容和弹层。Provider 管理配色与动效偏好；手势根节点和安全区由示例提供。本库无需自定义原生渲染器插件，但安装原生 peer 后仍应重建应用。

有 macOS / Xcode 环境时可运行 `npx expo run:ios`，并在目标平台核对手势、键盘与安全区行为。

## Metro 排查

修改安装包后重启 Metro，必要时使用 `npx expo start --clear`。若使用 Watchman 且监视根已失效，应先修复当前 checkout 的监视目录，再判断是否加载了新代码。
