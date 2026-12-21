import { useEffect, useState } from "react";

// The packaging types, and the unit each one is usually sold in.
const PACKAGING = { Tin: "litre", Pouch: "litre", Loose: "kilogram" };

// What was saved before the page was closed or reloaded, or the fallback the first time.
function load(key, fallback) {
  const saved = localStorage.getItem(key);
  return saved ? JSON.parse(saved) : fallback;
}

export default function App() {
  const [name, setName] = useState("");
  const [type, setType] = useState("Tin");
  const [unit, setUnit] = useState(PACKAGING.Tin);
  const [price, setPrice] = useState("");
  const [products, setProducts] = useState(() => load("products", []));
  const [holder, setHolder] = useState("Alice");
  const [amount, setAmount] = useState("");
  const [balances, setBalances] = useState(() => load("balances", { Alice: 0, Bob: 0, Charlie: 0 }));

  // Save each list every time it changes.
  useEffect(() => localStorage.setItem("products", JSON.stringify(products)), [products]);
  useEffect(() => localStorage.setItem("balances", JSON.stringify(balances)), [balances]);

  function addProduct(event) {
    event.preventDefault();
    if (!name.trim()) return;
    // The price may be added later with Update price.
    const newPrice = price === "" ? null : Number(price);
    setProducts([...products, { name: name.trim(), type, unit, price: newPrice }]);
  }

  // Each packaging starts with its usual unit. The shop can still pick the other one.
  function chooseType(next) {
    setType(next);
    setUnit(PACKAGING[next]);
  }

  // Changes the price of the product whose name is typed in the form.
  function updatePrice() {
    if (price === "") return;
    setProducts(
      products.map((p) => (p.name === name.trim() ? { ...p, price: Number(price) } : p)),
    );
  }

  // sign is 1 to increase and -1 to decrease the chosen holder's balance.
  function changeBalance(sign) {
    if (amount === "") return;
    setBalances({ ...balances, [holder]: balances[holder] + sign * Number(amount) });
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
          <select value={type} onChange={(e) => chooseType(e.target.value)}>
            {Object.keys(PACKAGING).map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label>
          Unit
          <select value={unit} onChange={(e) => setUnit(e.target.value)}>
            <option>litre</option>
            <option>kilogram</option>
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
            {p.name} {p.type} {p.unit} {p.price === null ? "" : p.price.toFixed(2)}
          </li>
        ))}
      </ul>

      <h2>Credit</h2>
      <label>
        Credit holder
        <select value={holder} onChange={(e) => setHolder(e.target.value)}>
          {Object.keys(balances).map((h) => (
            <option key={h}>{h}</option>
          ))}
        </select>
      </label>
      <label>
        Balance
        <input type="number" step="0.01" value={amount} onChange={(e) => setAmount(e.target.value)} />
      </label>
      <button type="button" onClick={() => changeBalance(1)}>Increase balance</button>
      <button type="button" onClick={() => changeBalance(-1)}>Decrease balance</button>
      <ul>
        {Object.entries(balances).map(([h, balance]) => (
          <li key={h}>
            {h} {balance.toFixed(2)}
          </li>
        ))}
      </ul>
    </main>
  );
}