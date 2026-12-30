
import React, { useState } from "react";

const Shopping=()=>{
  const [products, setProducts] = useState(["Milk", "Rice", "Bread"]);
  const [product, setProduct] = useState("");

  const addProduct = () => {
    if (product === "" || products.includes(product)) return;
    setProducts([...products, product]);
    setProduct("");
  };

  const updateProduct = (index) => {
    const value = prompt("Enter new product");
    if (value) {
      setProducts(products.map((p, i) => i === index ? value : p));
    }
  };

  const deleteProduct = (index) => {
    setProducts(products.filter((p, i) => i !== index));
  };

  return (
    <div>
      <h2>Shopping List</h2>

      <input value={product} onChange={e => setProduct(e.target.value)} />
      <button onClick={addProduct}>Add</button>

      <button onClick={() => setProducts([...products].sort())}>Sort</button>
      <button onClick={() => setProducts([])}>Clear All</button>

      {products.map((p, i) => (
        <p key={i}>
          {p}
          <button onClick={() => updateProduct(i)}>Update</button>
          <button onClick={() => deleteProduct(i)}>Delete</button>
        </p>
      ))}
    </div>
  );
}

export default App;
