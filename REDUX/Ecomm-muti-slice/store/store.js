import { configureStore } from "@reduxjs/toolkit";

import counterReducer from "./counterSlice";
import cartReducer from "./cartSlice";
import wishlistReducer from "./wishlistSlice";

const store = configureStore({

    reducer: {

        myCounter: counterReducer,

        myCart: cartReducer,

        myWishlist: wishlistReducer

    }

});

export default store;