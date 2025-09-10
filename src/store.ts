import type { TypedUseSelectorHook } from 'react-redux';
import { useSelector } from 'react-redux';
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/auth/authSlice.ts';
import tasksReducer from './features/tasks/tasksSlice.ts';
import themeReducer from './features/theme/themeSlice.ts';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    tasks: tasksReducer,
    theme: themeReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
