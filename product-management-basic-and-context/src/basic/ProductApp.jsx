import { useState } from "react";
import ProductList from "./ProductList";

function ProductApp() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const [products, setProducts] = useState([]);

  const handleImage = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };
// Add product function................
  const addProduct = (e) => {
    e.preventDefault();

    const newProduct = {
      id: Date.now(),
      name,
      price,
      category,
      image
    };

    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
    setCategory("");
    setImage("");
    e.target.reset();
  };
// delete product function.....

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  return (
    <main className="page">
      <h1>Product Management — Basic</h1>

      <form onSubmit={addProduct} className="form-card">
        <h2>Add Product</h2>

        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="number"
          placeholder="Price"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          required
        />

        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          required
        >
          <option value="">Select Category</option>
          <option value="Electronics">Electronics</option>
          <option value="Clothing">Clothing</option>
          <option value="Accessories">Accessories</option>
        </select>

        <input type="file" accept="image/*" onChange={handleImage} required />

        <button className="primary-button" type="submit">Add Product</button>
      </form>

 

      <ProductList products={products} deleteProduct={deleteProduct} />
    </main>
  );
}

export default ProductApp;
