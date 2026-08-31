import { useState } from "react";

type Order = {
  id: number;
  customerName: string;
  total: number;
  status: string;
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([
    { id: 1, customerName: "Aýnur", total: 150, status: "Garaşylýar" },
    { id: 2, customerName: "Merdan", total: 320, status: "Iberildi" },
    { id: 3, customerName: "Oguljan", total: 90, status: "Gowşuryldy" },
  ]);

  function changeStatus(id: number, newStatus: string) {
    setOrders(
      orders.map((order) =>
        order.id === id ? { ...order, status: newStatus } : order
      )
    );
  }

  return (
    <div className="p-6 bg-slate-950 text-slate-100 min-h-screen">
      <h1 className="text-2xl font-bold tracking-tight mb-6 text-white">
        Orders
      </h1>

      <table className="w-full bg-slate-900/80 border border-slate-800 rounded-xl overflow-hidden">
        <thead>
          <tr className="border-b border-slate-800 text-left text-slate-400 text-sm">
            <th className="p-3">Customer Name</th>
            <th className="p-3">Total</th>
            <th className="p-3">Status</th>
          </tr>
        </thead>
        <tbody>
          {orders.map((order) => (
            <tr
              key={order.id}
              className="border-b border-slate-800 last:border-0"
            >
              <td className="p-3">{order.customerName}</td>
              <td className="p-3">{order.total} ман</td>
              <td className="p-3">
                <select
                  value={order.status}
                  onChange={(e) => changeStatus(order.id, e.target.value)}
                  className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-slate-100 outline-none focus:border-amber-500/50"
                >
                  <option value="Garaşylýar">Garaşylýar</option>
                  <option value="Iberildi">Iberildi</option>
                  <option value="Gowşuryldy">Gowşuryldy</option>
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Orders;