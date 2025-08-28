import { configureStore, createSlice } from "@reduxjs/toolkit";

const counterSlice = createSlice({
    name: "counter",
    initialState: { count: 21 },
    reducers: {
        increment: (state) => {
            state.count += 1;
        },
        decrement: (state) => {
            state.count -= 1;
        },
        reset: (state) => {
            state.count = 0;
        }
    }
});
const store = configureStore({
    reducer: {
        counter: counterSlice.reducer
    }
});

export const { increment, decrement, reset } = counterSlice.actions;
export default store;

    