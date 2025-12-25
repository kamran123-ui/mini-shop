// Navbar:
// Theme → Context
// Cart count → Redux
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  const cartItems = useSelector((state) => state.cart);

  return (
    <div className="flex justify-between items-center px-8 py-4 bg-blue-600 text-white shadow-lg">
      <h1 className="text-2xl font-bold">🛍 Mini Shop</h1>

      <div className="flex items-center gap-6">
        <span className="font-medium">Theme: {theme}</span>

        <button
          onClick={toggleTheme}
          className="bg-white text-blue-600 px-4 py-2 rounded-lg font-semibold"
        >
          Toggle Theme
        </button>

        <span className="bg-white text-blue-600 px-3 py-1 rounded-full font-bold">
            {/* <h3>Cart Items: {cartItems.length}</h3> --> es code se cart item me only 1 add hoga baki  quantity update hogi */}
          Cart: {cartItems.reduce((sum, i) => sum + i.qty, 0)}
          
        </span>
      </div>
    
    </div>
  );
};

export default Navbar;
