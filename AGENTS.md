# Hyper UI repository guide

This repository owns reusable React Native UI components, motion, theme tokens, accessibility and page composition, not NewHu business state or native glass shaders.

- Theme families HyperOS, ColorOS and Liquid Glass share one component API; use theme presentation/material tokens instead of duplicating app pages.
- Liquid Glass is a peer dependency. Use its generic public API; renderer/scene fixes belong in the separate Glass repository. Do not introduce app imports or private NewHu navigation/business assumptions.
- main is the current V1-compatible UI. feature/renderer-v2-integration preserves historical research and is not the application default.
- Develop here on a component branch. The example is a minimal component use example, not a second NewHu app.
- Use the consuming NewHu root npm install, or install peers with the sibling local Glass checkout. Build and typecheck after changes; npm test checks theme semantics. NewHu integration checks remain in NewHu.
- Keep lib/, node_modules/ and temporary output out of Git. Preserve light/dark modes, reduced motion, correct touch/accessibility semantics, and the existing public exports.
- Commit and push UI changes to this repository's configured origin before NewHu advances its submodule pin. Do not modify the application's business layer for general UI improvements.
