import { createSlice } from '@reduxjs/toolkit'



    const counterSlice = createSlice({
        name : "counter",

        initialState : {
            count : 0,
            maxLimit : 0
        },

        reducers : {   // reducers contains the functions that update the state.
            increment : (state) => {
                if(state.count < state.maxLimit) {
                    state.count += 1;
                }
            },

            decrement : (state) => {
                if(state.count > 0) {
                    state.count -= 1;
                }
            },

            increaseLimit : (state) => {
                state.maxLimit +=5;
            },

            reset : (state)=> {
                state.count = 0;
                state.maxLimit = 10;
            }

        }
    })

    export const { increment, decrement, increaseLimit, reset } = counterSlice.actions;  // are action creators. The export line makes these functions available in other files. Because we need to import and use them inside MyApp.jsx

    export default counterSlice.reducer;   // is exported to connect with the store.
    // This exports the actual reducer function from our slice. Because we need to connect this reducer to our Redux store in store.js.







// npm install @reduxjs/toolkit react-redux







    
// What's happening here.......................?
// - createSlice() creates a Redux slice.
// - initialState stores the initial values.
// - reducers contains the functions that update the state.
// - increment, decrement, increaseLimit, reset are action creators.
// - counterSlice.reducer is exported to connect with the store.

