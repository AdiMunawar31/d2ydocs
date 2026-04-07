import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { DocsSidebarState, Framework } from '@/types';
import type { ThemeVariant } from '@/types';

interface DocsState {
  sidebarState: DocsSidebarState;
  activeFramework: Framework;
  activeTheme: ThemeVariant;
  searchQuery: string;
  activeSectionId: string | null;
}

const initialState: DocsState = {
  sidebarState: 'expanded',
  activeFramework: 'react',
  activeTheme: 'standard',
  searchQuery: '',
  activeSectionId: null,
};

const docsSlice = createSlice({
  name: 'docs',
  initialState,
  reducers: {
    toggleSidebar(state) {
      state.sidebarState = state.sidebarState === 'expanded' ? 'collapsed' : 'expanded';
    },
    setSidebarState(state, action: PayloadAction<DocsSidebarState>) {
      state.sidebarState = action.payload;
    },
    setActiveFramework(state, action: PayloadAction<Framework>) {
      state.activeFramework = action.payload;
    },
    setActiveTheme(state, action: PayloadAction<ThemeVariant>) {
      state.activeTheme = action.payload;
    },
    setSearchQuery(state, action: PayloadAction<string>) {
      state.searchQuery = action.payload;
    },
    setActiveSectionId(state, action: PayloadAction<string | null>) {
      state.activeSectionId = action.payload;
    },
  },
});

export const {
  toggleSidebar,
  setSidebarState,
  setActiveFramework,
  setActiveTheme,
  setSearchQuery,
  setActiveSectionId,
} = docsSlice.actions;

export default docsSlice.reducer;
