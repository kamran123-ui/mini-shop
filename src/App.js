
// import Navbar from "./components/Navbar";
// import Product from "./components/Product";
// import Cart from "./components/Cart";
// import { useContext } from "react";
// import { ThemeContext } from "./Context/ThemeContext";

// function App() {
//   const { theme } = useContext(ThemeContext);

//   return (
//     <div
//       className={
//         theme === "light"
//           ? "bg-gray-100 min-h-screen"
//           : "bg-gray-900 text-white min-h-screen"
//       }
//     >
//       <Navbar />
//       <Product />
//       <Cart />
//     </div>
//   );
// }

// export default App;


import Navbar from "./components/Navbar";
import Product from "./components/Product";
import Cart from "./components/Cart";
import { useContext } from "react";
import { ThemeContext } from "./Context/ThemeContext";

function App() {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={
        theme === "light"
          ? "bg-gray-100 text-gray-900 min-h-screen"
          : "bg-gray-900 text-gray-100 min-h-screen"
      }
    >
      <Navbar />
      <div className="max-w-6xl mx-auto px-4">
        <Product />
        <Cart />
      </div>
    </div>
  );
}

export default App;
