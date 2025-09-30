import { configureStore } from '@reduxjs/toolkit';
import { warehouseApi } from './api/warehouseApi';
import { authApi } from './api/authApi';
import { connectionApi } from './api/connectionApi';
import { paymentMethodsApi } from 'api/paymentMethodApi';
import authReducer from './features/auth/authSlice';
import shopConnectionReducer from './features/shopConnection/shopConnectionSlice';
import { useDispatch } from 'react-redux';
import { shipmentApi } from './api/shipmentApi';

export const store = configureStore({
  reducer: {
    [warehouseApi.reducerPath]: warehouseApi.reducer,
    [shipmentApi.reducerPath]: shipmentApi.reducer,
    [authApi.reducerPath]: authApi.reducer,
    [connectionApi.reducerPath]: connectionApi.reducer,
    [paymentMethodsApi.reducerPath]: paymentMethodsApi.reducer,
    connection: shopConnectionReducer,
    auth: authReducer,
  },
  middleware: (getDefaultMiddleware) => {
    const middlewares = getDefaultMiddleware().concat(
      warehouseApi.middleware,
      shipmentApi.middleware,
      authApi.middleware,
      connectionApi.middleware,
      paymentMethodsApi.middleware
    );
    return middlewares;
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;

export const useAppDispatch = () => useDispatch<AppDispatch>();
