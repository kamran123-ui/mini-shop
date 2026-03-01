// Navbar:
// Theme → Context
// Cart count → Redux
// import { useContext } from "react";
// import { ThemeContext } from "../Context/ThemeContext";
// import { useSelector } from "react-redux";

// const Navbar = () => {
// // theme: Current value (e.g., "Light" ya "Dark").
// //toggleTheme: Wo function jo theme badalne ke kaam aata hai.
//   const { theme, toggleTheme } = useContext(ThemeContext);
//   const cartItems = useSelector((state) => state.cart);

//   return (
//     <div className="flex justify-between items-center px-8 py-4 bg-blue-600 text-white shadow-lg">
//       <h1 className="text-2xl font-bold">🛍 Mini Shop</h1>

//       <div className="flex items-center gap-6">
//         <span className="font-medium">Theme: {theme}</span>

//         <button
//           onClick={toggleTheme} 
//           className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
//         >
//           Toggle Theme
//         </button>

//         <span className="bg-white text-blue-600 px-3 py-1 rounded-full font-bold">
//             {/* <h3>Cart Items: {cartItems.length}</h3> --> es code se cart item me only 1 add hoga baki  quantity update hogi */}
//           Cart: {cartItems.reduce((sum, i) => sum + i.qty, 0)}
          
//         </span>
//       </div>
    
//     </div>
//   );
// };

// export default Navbar;


import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const cartItems = useSelector((state) => state.cart);

  return (
    <div className="bg-blue-600 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-4 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">
        <h1 className="text-2xl font-bold">🛍 Mini Shop</h1>

        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
          <button
            onClick={toggleTheme}
            className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
          >
            Toggle Theme
          </button>

          <span className="bg-white text-blue-600 px-3 py-1 rounded-full font-bold">
            Cart: {cartItems.reduce((sum, i) => sum + i.qty, 0)}
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
