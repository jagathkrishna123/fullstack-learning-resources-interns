function ProductList({ products, deleteProduct }) {
  return (
    <section>
      <h2 className="list-heading">Product List ({products.length})</h2>

      {products.length === 0 ? (
        <p className="empty">No products added yet.</p>
      ) : (
        <div className="product-grid">
          {products.map((product) => (
            <div className="product-card" key={product.id}>
              <img className="product-image" src={product.image} alt="no image" />
              <h3 className="product-name">{product.name}</h3>
              <p className="category">{product.category}</p>
              <p className="price">₹{product.price}</p>
              <button
                className="delete-button"
                onClick={() => deleteProduct(product.id)}
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

export default ProductList;
