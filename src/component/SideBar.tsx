import React from "react";
import { Link } from "react-router-dom";

const SideBar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white flex flex-col p-6">
      <h1 className="text-2xl font-bold mb-10 px-2">Admin Panel</h1>
      <nav className="flex flex-col gap-2">
        <ul className="flex flex-col gap-2 font-medium text-lg">
          <li>
            <Link
              to="/"
              className="block px-4 py-3 rounded-lg transition text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="block px-4 py-3 rounded-lg transition text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/orders"
              className="block px-4 py-3 rounded-lg transition text-gray-300 hover:bg-gray-800 hover:text-white"
            >
              Orders
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default SideBar;