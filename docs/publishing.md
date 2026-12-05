# Publishing to npm / 发布到 npm

## Current package status

The npm package name is `react-native-hyper-ui`; the GitHub repository is `luckylca/react-native-hyper-ui`.

The source version is `0.2.1`, the license is `MIT`, and `publishConfig` targets the official `https://registry.npmjs.org/` registry with public access. Check the registry for existing versions before each release.

Version 0.2.1 adds GitHub OIDC publishing, staged approval and updated release documentation. Component source matches 0.2.0.

0.2.1 补充 GitHub OIDC 发布、暂存批准流程和发布文档，组件源码与 0.2.0 相同。

## GitHub Actions trusted publishing / GitHub 可信发布

The `Publish to npm` workflow uses GitHub OIDC without a stored npm token or a local CLI login. Configure npm **Settings → Trusted Publisher → GitHub Actions** with:

| Field | Value |
| --- | --- |
| Organization or user | `luckylca` |
| Repository | `react-native-hyper-ui` |
| Workflow filename | `publish.yml` |
| Environment | Leave empty |
| Allowed actions | `npm stage publish`; optionally allow `npm publish` for direct releases |

In **Actions → Publish to npm → Run workflow**, select the release ref and its manifest version. Keep **dry_run** enabled for validation. The workflow checks package identity, runs TypeScript and JS tests, builds an archive and retains it with its integrity. It does not publish on ordinary pushes.

For a version that is already public, a dry run validates source and archive contents and skips the registry publication preview. A real upload of an already published version is rejected before building.

For a new, unpublished version, disable **dry_run** and keep **publication_mode: staged**. GitHub submits that exact archive; the owner then approves it under npm **Settings → Staged Packages**, including two-factor verification. Only an approved version becomes public. Choose **direct** only when the connection permits `npm publish`. A staged version reserves its version number, so inspect existing stages before retrying. A dry run does not validate the npm connection; npm confirms it after the first successful release.

首次在 npm 包设置中保存上表的 GitHub Actions 可信发布连接，并完成账号验证。之后在 **Actions → Publish to npm** 选择发布 ref 和对应版本，保留 **dry_run** 预演；工作流会检查包名、版本、类型和单测，构建并保留安装包及其校验值，普通推送不会发布。

对已经公开的版本，预演检查源码和安装包，跳过 registry 发布预览；实际上传已公开版本时会在构建前明确报错。

正式发布尚未使用的版本时，关闭 **dry_run**，默认 **staged** 模式会上传同一份已检查的安装包，再由账号所有者在 npm **Settings → Staged Packages** 完成两步验证并批准。批准后版本才公开。只有连接明确允许 `npm publish` 时才使用 **direct**。暂存也会占用版本号，重试前先检查已有记录。预演不会验证 npm 连接，首次成功发布后才完成连接验证。

## 1. Validate and create the archive

Run these commands in this component repository, using its own dependencies:

```sh
npm ci
npm run check:release
npm pack
```

`check:release` runs TypeScript, unit tests and an archive preview. `prepack` builds CommonJS, ESM and declarations; `npm pack` then produces `react-native-hyper-ui-0.2.1.tgz` using the final package name and version.

Inspect the archive before publishing: it should contain source, generated entry points, declarations, LICENSE and documentation. It must exclude node_modules, native build output, APKs and local captures. For this package, the `files` allowlist defines the published contents.

The examples consume an archive through their public package imports. Install the newly packed archive in `example/` and run its typecheck; for native changes, build the target application too.

## 2. Preview publication

```sh
npm run publish:dry-run
```

This executes the publish lifecycle, including `prepublishOnly` checks and the `prepack` build, then previews the upload without publishing a version. It does not verify registry ownership or reserve the name.

## 3. Sign in and publish the checked archive

From your terminal:

```sh
npm login --registry=https://registry.npmjs.org/
npm whoami --registry=https://registry.npmjs.org/
```

Use your own npm account and complete its browser / two-factor prompts. Do not put a password, OTP or token into the repository.

After confirming the final npm name, choose a version that has not been published under that name, rebuild the archive and publish it:

```sh
npm publish ./react-native-hyper-ui-0.2.1.tgz --access public --registry=https://registry.npmjs.org/
npm view react-native-hyper-ui@0.2.1 version license dist.integrity --registry=https://registry.npmjs.org/
```

Replace the archive and package names if the npm name changes. A registry name and version identify one immutable release; subsequent releases need a new version. Commit version and lockfile changes, and publish only an archive built from the intended release commit.

## 中文操作说明

npm 包名为 `react-native-hyper-ui`，GitHub 仓库为 `luckylca/react-native-hyper-ui`。每次发布前先查询 registry 中的现有版本。

当前版本为 `0.2.1`，采用 MIT。已移除阻止发布的 `private` 配置，并指定官方 npm registry 和 public 访问方式。

1. 在组件仓库运行 `npm ci`、`npm run check:release`、`npm pack`，生成 `.tgz` 安装包。
2. 将安装包安装到示例项目，运行示例类型检查；原生改动还需构建验证。
3. 运行 `npm run publish:dry-run` 预演发布。预演不会上传版本，也不代表已获得包名权限。
4. 在自己的终端运行 `npm login --registry=https://registry.npmjs.org/`，完成账号登录和双重验证。
5. 确认最终包名与版本后，对已检查的 `.tgz` 执行上面的 `npm publish` 命令，再用 `npm view` 核对线上版本。

若更改包名，需要同步 package.json、锁文件、公开导入、示例依赖和插件名称。后续版本通过 `npm version patch/minor/major` 等方式递增，再重新检查和打包。

## Dependency validation / 依赖验证

Peer ranges accept React Native 0.81–0.85, Reanimated 4.1–4.3 and Worklets 0.5–0.8. Select matching animation peers using the README table and the host Expo SDK requirements.

The Expo 54 / RN 0.81.5 baseline passed library checks, packed example typecheck and Android Release build. The RN 0.85.0 / React 19.2.3 / Reanimated 4.3.0 / Worklets 0.8.0 combination passed dependency resolution and full library source typecheck. The latter is a source compatibility check, not a native device test matrix.

已扩大 peer 范围，开发与示例依赖保持原有基线。旧版组合完成组件检查、安装包示例类型检查与 Android Release 构建；新版组合完成依赖解析和完整源码类型检查。动画库仍需按表格成组选择，应用宿主还需遵循 Expo SDK 的版本要求。
