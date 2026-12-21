import { useState } from "react";

export default function App() {
  const [name, setName] = useState("");
  const [type, setType] = useState("Tin");
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState([]);

  function addProduct(event) {
    event.preventDefault();
    if (!name.trim() || price === "") return;
    setProducts([...products, { name: name.trim(), type, price: Number(price) }]);
  }

  // Changes the price of the product whose name is typed in the form.
  function updatePrice() {
    if (price === "") return;
    setProducts(
      products.map((p) => (p.name === name.trim() ? { ...p, price: Number(price) } : p)),
    );
  }

  return (
    <main>
      <h1>Products</h1>
      <form onSubmit={addProduct}>
        <label>
          Product name
          <input value={name} onChange={(e) => setName(e.target.value)} />
        </label>
        <label>
          Type
          <select value={type} onChange={(e) => setType(e.target.value)}>
            <option>Tin</option>
            <option>Pouch</option>
            <option>Loose</option>
          </select>
        </label>
        <label>
          Price
          <input type="number" step="0.01" value={price} onChange={(e) => setPrice(e.target.value)} />
        </label>
        <button type="submit">Add product</button>
        <button type="button" onClick={updatePrice}>Update price</button>
      </form>
      <ul>
        {products.map((p, i) => (
          <li key={i}>
            {p.name} {p.type} {p.price.toFixed(2)}
          </li>
        ))}
      </ul>
    </main>
  );
}