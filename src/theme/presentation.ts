import type { ThemePresentation } from './types';

/** HyperOS keeps navigation, search and overlays inside normal content flow. */
export const hyperosPresentation: ThemePresentation = {
    page: { background: 'surface' },
    topBar: { mode: 'inFlow', material: 'solid', contentUnderlay: false },
    search: { defaultMode: 'inFlow', material: 'solid' },
    bottomNavigation: { style: 'navigationBar', floating: false, selectedIconColor: 'onSurfaceContainer' },
    content: { groupStyle: 'solid', groupMaterial: 'solid', cardMaterial: 'solid', dividerStyle: 'normal', iconStyle: 'filled' },
    controls: { buttonMaterial: 'solid', switchThumb: 'solid', sliderThumb: 'solid', floatingActionForeground: 'onPrimary' },
    overlays: { menu: 'solid', notification: 'solid', floatingAction: 'solid', dialog: 'solid', sheet: 'solid' },
};
