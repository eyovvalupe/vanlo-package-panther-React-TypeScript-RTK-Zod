import { configureStore } from '@reduxjs/toolkit';
import { warehouseApi } from './api/warehouseApi';

import tokenReducer from './api/tokenSlice';

export const store = configureStore({
  reducer: {
    [warehouseApi.reducerPath]: warehouseApi.reducer,
    apiToken: tokenReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(warehouseApi.middleware),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

