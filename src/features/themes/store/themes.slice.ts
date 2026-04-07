import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { ThemeVariant } from '@/types';

interface ThemesState {
  current: ThemeVariant;
}

const initialState: ThemesState = {
  current: 'standard',
};

const themesSlice = createSlice({
  name: 'themes',
  initialState,
  reducers: {
    setTheme(state, action: PayloadAction<ThemeVariant>) {
      state.current = action.payload;
    },
  },
});

export const { setTheme } = themesSlice.actions;
export default themesSlice.reducer;
