import { useState } from "react";

type Product = {
  id: number;
  name: string;
  price: number;
  stock: number;
};

const Products = () => {
  const [products, setProducts] = useState<Product[]>([
    { id: 1, name: "Krem", price: 50, stock: 20 },
    { id: 2, name: "Serum", price: 80, stock: 15 },
  ]);

  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [stock, setStock] = useState("");

  function handleAdd() {
    if (name === "") {
      return;
    }
    const newProduct = {
      id: Date.now(),
      name: name,
      price: Number(price),
      stock: Number(stock),
    };
    setProducts([...products, newProduct]);
    setName("");
    setPrice("");
    setStock("");
  }

  function handleDelete(id: number) {
    setProducts(products.filter((p) => p.id !== id));
  }

  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <h1 className="text-2xl font-bold tracking-tight mb-6 text-white">
        Products
      </h1>

      <div className="flex gap-3 mb-6">
        <input
          type="text"
          placeholder="Enter name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 outline-none focus:border-amber-500/50"
        />
        <input
          type="text"
          placeholder="Enter price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 outline-none focus:border-amber-500/50"
        />
        <input
          type="text"
          placeholder="Enter stock"
          value={stock}
          onChange={(e) => setStock(e.target.value)}
          className="bg-slate-900 border border-slate-800 rounded-lg px-4 py-2 text-slate-100 placeholder-slate-500 outline-none focus:border-amber-500/50"
        />
        <button
          onClick={handleAdd}
          className="bg-amber-500 text-slate-950 font-semibold px-5 py-2 rounded-lg hover:bg-amber-400 transition"
        >
          Add
        </button>
      </div>

      <table className="w-full bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden">
        <thead>
          <tr className="border-b border-slate-800 text-left text-slate-400 text-sm">
            <th className="p-3">Product</th>
            <th className="p-3">Price</th>
            <th className="p-3">Stock</th>
            <th className="p-3"></th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => (
            <tr
              key={product.id}
              className="border-b border-slate-800 last:border-0"
            >
              <td className="p-3">{product.name}</td>
              <td className="p-3">{product.price} man</td>
              <td className="p-3">{product.stock}</td>
              <td className="p-3">
                <button
                  onClick={() => handleDelete(product.id)}
                  className="text-red-400 hover:text-red-300 text-sm"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Products;