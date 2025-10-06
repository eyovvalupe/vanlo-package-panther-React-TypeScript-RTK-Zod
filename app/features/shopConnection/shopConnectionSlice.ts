import { createSlice } from '@reduxjs/toolkit';
import { connectionApi } from 'api/connectionApi';

interface ShopConnection {
  id: number;
  shop: string;
  credentials: {
    shop: string;
    domain: string;
    clientId: string;
    clientSecret: string;
    apiPath: string;
    accessToken: string;
    key: string;
    secret: string;
  };
  options: {
    statusToImport: string;
    rubberStamp1: string;
    rubberStamp2: string;
    rubberStamp3: string;
  };
  internal: Record<string, unknown>;
  shopOrdersCount: number;
}

interface InitialState {
  shopConnections: ShopConnection[];
  shopList: Array<string>;
}

const initialState: InitialState = {
  shopConnections: [],
  shopList: [],
};

const shopConnectionSlice = createSlice({
  name: 'connection',
  initialState,
  reducers: {
    reset: (state) => {
      state.shopConnections = [];
      state.shopList = [];
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(connectionApi.endpoints.getConnectionList.matchFulfilled, (state, { payload }) => {
      state.shopConnections = payload.map(
        (item): ShopConnection => ({
          id: item.id,
          shop: item.shop,
          credentials: {
            shop: item.credentials.shop,
            domain: item.credentials.domain,
            clientId: item.credentials.clientId,
            clientSecret: item.credentials.clientSecret,
            apiPath: item.credentials.apiPath,
            accessToken: item.credentials.accessToken,
            key: item.credentials.key,
            secret: item.credentials.secret,
          },
          options: {
            statusToImport: item.options.statusToImport,
            rubberStamp1: item.options.rubberStamp1,
            rubberStamp2: item.options.rubberStamp2,
            rubberStamp3: item.options.rubberStamp3,
          },
          internal: item.internal,
          shopOrdersCount: item.shopOrdersCount,
        })
      );
    });

    builder.addMatcher(connectionApi.endpoints.getShopList.matchFulfilled, (state, { payload }) => {
      state.shopList = payload.shop_list;
    });

    builder.addMatcher(connectionApi.endpoints.updateShopList.matchFulfilled, (state, { payload }) => {
      state.shopList = payload.shop_list;
    });
  },
});

export const { reset } = shopConnectionSlice.actions;

export default shopConnectionSlice.reducer;
