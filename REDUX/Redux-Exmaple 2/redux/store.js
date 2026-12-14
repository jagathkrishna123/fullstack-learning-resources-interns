import { configureStore } from "@reduxjs/toolkit";

import myCounterReducer from "./counterSlice"

import myTodoReducer from "./todoSlice"


const store = configureStore({
    reducer: {
        myCounter : myCounterReducer,
        myTodo   : myTodoReducer
    }
})


export default store;

// {
//     myCounter: {
//         count: 0,
//         maxLimit: 0
//     }
// }
//...............................................
// {
//     myTodo: {
//         todos: []
//     }
// }







//! - myCounterReducer – Your chosen import name for the default reducer exported from counterSlice.js.
//! - myCounter – Your chosen key for storing that slice's state in Redux.