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
  shopConnection: ShopConnection[];
  shopList: Array<string>;
}

const initialState: InitialState = {
  shopConnection: [],
  shopList: [],
};

const shopConnectionSlice = createSlice({
  name: 'connection',
  initialState,
  reducers: {
    reset: (state) => {
      state.shopConnection = [];
      state.shopList = [];
    },
  },
  extraReducers: (builder) => {
    builder.addMatcher(connectionApi.endpoints.getConnectionList.matchFulfilled, (state, { payload }) => {
      state.shopConnection = payload.map(
        (item): ShopConnection => ({
          id: item.id,
          shop: item.shop,
          credentials: {
            shop: item.credentials.shop,
            domain: item.credentials.domain,
            clientId: item.credentials.client_id,
            clientSecret: item.credentials.client_secret,
            apiPath: item.credentials.api_path,
            accessToken: item.credentials.access_token,
            key: item.credentials.key,
            secret: item.credentials.secret,
          },
          options: {
            statusToImport: item.options.status_to_import,
            rubberStamp1: item.options.rubber_stamp_1,
            rubberStamp2: item.options.rubber_stamp_2,
            rubberStamp3: item.options.rubber_stamp_3,
          },
          internal: item.internal,
          shopOrdersCount: item.shop_orders_count,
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
