# Hyper UI repository guide

This repository owns one standalone HyperOS-inspired React Native UI library: components, theme tokens, motion, accessibility and page composition.

- Do not import, re-export or depend on another UI library. Keep business routes, networking and persistence in the consumer.
- Preserve the single visual language, light/dark modes, reduced-motion behavior, touch semantics and public exports. Do not restore historical theme families.
- Use a component branch for changes. The independent Expo example consumes a packed archive through public package entry points.
- Run npm ci, npm run typecheck, npm test, npm run build and npm pack in this repository. Build the package before installing its archive in example/; typecheck the example separately.
- Keep lib/, node_modules/, example/vendor/ archives and temporary output out of Git.
- Commit and merge library work here before consumers advance their pins. Publish referenced commits to the hosted origin before pushing a consumer pin.
- main is the current implementation. feature/renderer-v2-integration preserves paused historical research and is not the default.
