import { combineReducers } from '@reduxjs/toolkit';
import docsReducer from '@/features/docs/store/docs.slice';
import themesReducer from '@/features/themes/store/themes.slice';

export const rootReducer = combineReducers({
  docs: docsReducer,
  themes: themesReducer,
});
