import { configureStore } from "@reduxjs/toolkit";

import myCounterReducer from "./counterSlice"


const store = configureStore({
    reducer: {
        myCounter : myCounterReducer
    }
})


export default store;








//! - myCounterReducer – Your chosen import name for the default reducer exported from counterSlice.js.
//! - myCounter – Your chosen key for storing that slice's state in Redux.