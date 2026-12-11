import { createContext, useState } from "react";


export const ProductContext = createContext()   // create a context


function ProductProvider({children}) {   // provider function created ...

    const [products, setProducts] = useState([])

    const addProduct = (product) => {
        setProducts([...products, product]);
    };

    return (
        <ProductContext.Provider value = {{products, setProducts, addProduct}}>
            {children}
        </ProductContext.Provider>
    )
}

export default ProductProvider