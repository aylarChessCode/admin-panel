// import React from 'react'
// import { Link } from "react-router-dom";

// const NewSideBar = () => {
//   return (
//     <div>
//         <h1>Admin Panel</h1>
// <nav>
//     <ul>
//         <li><Link to="/">Dashboard</Link></li>
//         <li><Link to="/products">Products</Link></li>
//         <li><Link to="/orders">Orders</Link></li>

//     </ul>
// </nav>
//     </div>
//   )
// }

// export default NewSideBar;
import { Link } from "react-router-dom";

const NewSideBar = () => {
  return (
    <div className="w-64 h-screen bg-gray-900 text-white p-6">
      <h1 className="text-2xl font-bold mb-10">Admin Panel</h1>
      <nav>
        <ul className="flex flex-col gap-2">
          <li>
            <Link
              to="/"
              className="block px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition"
            >
              Dashboard
            </Link>
          </li>
          <li>
            <Link
              to="/products"
              className="block px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition"
            >
              Products
            </Link>
          </li>
          <li>
            <Link
              to="/orders"
              className="block px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition"
            >
              Orders
            </Link>
          </li>
        </ul>
      </nav>
    </div>
  );
};

export default NewSideBar;