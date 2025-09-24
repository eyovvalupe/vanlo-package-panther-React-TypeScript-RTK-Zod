import { createSlice } from "@reduxjs/toolkit";
import { connectionApi } from "api/connectionApi";


interface InitialState {
    connectionList: Array<any>,
}

const initialState: InitialState = {
    connectionList: [],
}

const connectionSlice = createSlice({
    name: 'connection',
    initialState,
    reducers: {
        reset: (state) => {
            state.connectionList = []
        }
    },
    extraReducers: (builder) => {
        builder.addMatcher(connectionApi.endpoints.getConnectionList.matchFulfilled, (state, { payload }) => {
            state.connectionList = payload.connections;
            console.log('Connection list:', state.connectionList);
        });
    }
})

export const { reset } = connectionSlice.actions;

export default connectionSlice.reducer