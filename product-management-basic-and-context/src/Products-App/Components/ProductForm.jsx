import { useContext, useState } from "react";

function ProductForm() {

    const {addProduct} = useContext(ProductContext)


    const [name, setName] = useState("");
    const [price, setPrice] = useState("");
    const [category, setCategory] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        const newProduct = {
            id: Date.now(),
            name,
            price,
            category
        };

        addProduct(newProduct);

        setName("");
        setPrice("");
        setCategory("");
    };

    return (
        <div>
            <h2>Add Product</h2>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    placeholder="Product Name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Product Price"
                    value={price}
                    onChange={(e) => setPrice(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                />

                <button type="submit">Add Product</button>

            </form>
        </div>
    );
}

export default ProductForm;