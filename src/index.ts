/**
 * Hyper UI — a standalone React Native component library implementing the
 * HyperOS (miuix) visual language.
 *
 * This package has no dependency on any other UI library: it owns its theme,
 * provider, motion presets, primitives and components.
 */
export * from './theme';
export * from './motion';
export * from './primitives';
export * from './components';
export * from './hooks';
export { badgeColorSeed, getBadgeColorsByIndex, getDistinctBadgePalette } from './badgePalette';
export type { BadgeColors } from './badgePalette';
export { resolveInputPresentation } from './inputPresentation';
export type { InputPresentationState } from './inputPresentation';
