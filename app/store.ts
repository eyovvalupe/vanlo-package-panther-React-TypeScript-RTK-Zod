import { configureStore } from '@reduxjs/toolkit';
import { warehouseApi } from './api/warehouseApi';
import { useDispatch } from 'react-redux';
import { authApi } from './api/authApi';

import tokenReducer from './api/tokenSlice';

export const store = configureStore({
  reducer: {
    [warehouseApi.reducerPath]: warehouseApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    apiToken: tokenReducer,
  },
  middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(warehouseApi.middleware, authApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
