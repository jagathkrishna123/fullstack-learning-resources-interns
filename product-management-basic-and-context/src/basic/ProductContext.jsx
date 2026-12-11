  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [category, setCategory] = useState("");
  const [image, setImage] = useState("");

  const [products, setProducts] = useState([]);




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