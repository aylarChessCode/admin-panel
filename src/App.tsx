// import { BrowserRouter, Route, Routes } from "react-router-dom";
// import SideBar from "./component/SideBar";
// import Dashboard from "./component/Dashboard";
// import Products from "./component/Products";
// import Orders from "./component/Orders";

// const App = () => {
//   return (
//     <BrowserRouter>
//       <div className="flex">
//         <SideBar />
//         <div className="flex-1 p-8">
//           <Routes>
//             <Route path="/" element={<Dashboard />} />
//             <Route path="/products" element={<Products />} />
//             <Route path="/orders" element={<Orders />} />
//           </Routes>
//         </div>
//       </div>
//     </BrowserRouter>
//   );
// };

// export default App;

import { BrowserRouter, Route, Routes } from "react-router-dom";
import React from "react";
import NewSideBar from "./component/NewSideBar";
import NewDashboard from "./component/NewDashboard";
import Products from "./component/Products";
import Orders from "./component/Orders";

const App = () => {
  return (
    <BrowserRouter>
      {/* 1. Flex layout goşup, background reňkini gara (bg-slate-950) edýäris */}
      <div className="flex min-h-screen bg-slate-950 text-slate-100">
        
        {/* Sidebar çep tarapda durar */}
        <NewSideBar />

        {/* 2. Routes (galan sahypalar) galan ähli boş meýdany flex-1 bilen eýelär */}
        <main className="flex-1 overflow-y-auto">
          <Routes>
            <Route path="/" element={<NewDashboard />} />
            <Route path="/Products" element={<Products />} />
            <Route path="/Orders" element={<Orders />} />
          </Routes>
        </main>

      </div>
    </BrowserRouter>
  );
};

export default App;