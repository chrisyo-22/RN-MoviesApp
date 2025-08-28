import { createSlice } from "@reduxjs/toolkit"
import defaultState from "./state";

const movieSlice = createSlice({
    name: "movieSlice",
    initialState: defaultState,
    reducers: {
        clearAllHistory: (state) => {
            state.searchHistory = [];
        },
        clearOneHistory: (state, action) => {
            const arr = [...state.searchHistory];
            arr.splice(action.payload, 1);
            state.searchHistory = arr;
        },
        updateSearchContent: (state, action) => {
            state.searchContent = action.payload;
        },
        addHistory: (state, action) => {
            const arr = [...state.searchHistory];
            state.searchHistory = [action, ...arr];
        }
    }
});

export default movieSlice.reducer; //export reducer
export const { clearAllHistory, clearOneHistory, updateSearchContent } = movieSlice.actions; //export all actions creater