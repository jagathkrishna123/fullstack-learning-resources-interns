import { useSelector, useDispatch } from "react-redux";

import { increment, decrement } from "./redux/counterSlice";

import { addToCart, removeFromCart } from "./redux/cartSlice";

import { addToWishlist, removeFromWishlist } from "./redux/wishlistSlice";

function App() {

    const dispatch = useDispatch();

    const { count } = useSelector((state) => state.myCounter);

    const { products } = useSelector((state) => state.myCart);

    const { items } = useSelector((state) => state.myWishlist);


    const product = {
        id: 1,
        name: "Laptop",
        price: 50000
    };


    return (
        <div>

            <h1>Multiple Redux Slices</h1>

            <hr />

            <h2>Counter: {count}</h2>

            <button onClick={() => dispatch(increment())}>
                Increment
            </button>

            <button onClick={() => dispatch(decrement())}>
                Decrement
            </button>

            <hr />

            <h2>Shopping Cart</h2>

            <button onClick={() => dispatch(addToCart(product))}>
                Add Laptop to Cart
            </button>

            <p>Cart Items: {products.length}</p>

            {products.map((item, index) => (
                <div key={index}>
                    {item.name} - ₹{item.price}

                    <button onClick={() => dispatch(removeFromCart(item.id))}>
                        Remove
                    </button>
                </div>
            ))}

            <hr />

            <h2>Wishlist</h2>

            <button onClick={() => dispatch(addToWishlist(product))}>
                Add Laptop to Wishlist
            </button>

            <p>Wishlist Items: {items.length}</p>

            {items.map((item, index) => (
                <div key={index}>
                    {item.name}

                    <button onClick={() => dispatch(removeFromWishlist(item.id))}>
                        Remove
                    </button>
                </div>
            ))}

        </div>
    );
}

export default App;