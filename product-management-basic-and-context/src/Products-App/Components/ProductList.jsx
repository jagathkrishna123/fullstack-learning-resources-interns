import { useContext } from "react";

function ProductList() {

    const { products } = useContext(ProductContext);

    return (
        <div>
            <h2>Product List</h2>

            {products.map((product) => (
                <div key={product.id}>
                    <h3>{product.name}</h3>
                    <p>Price: {product.price}</p>
                    <p>Category: {product.category}</p>
                </div>
            ))}

        </div>
    );
}

export default ProductList;