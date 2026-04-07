import type { RootState } from '@/store';

export const selectSidebarState = (state: RootState) => state.docs.sidebarState;
export const selectActiveFramework = (state: RootState) => state.docs.activeFramework;
export const selectActiveTheme = (state: RootState) => state.docs.activeTheme;
export const selectSearchQuery = (state: RootState) => state.docs.searchQuery;
export const selectActiveSectionId = (state: RootState) => state.docs.activeSectionId;
