
// // dispatch Redux ko bolta hai:
// // "bhai state change kar"Redux state direct change nahi hotiHamesha action ke through hoti hai
// // dispatch(action) here removeFromCart ek action h

// import { useSelector, useDispatch } from "react-redux";// 
// import { removeFromCart } from "../features/Cart/cartSlice";// removeFromCart ek redux action h

// const Cart = () => {
//   const cartItems = useSelector((state) => state.cart); // state meann: pura redux ka data store
//   const dispatch = useDispatch();

//   return (
//     <div className="bg-white rounded-xl shadow-md p-6 mt-6">
//       <h2 className="text-2xl font-bold mb-4">🛒 Cart</h2>

//       {cartItems.length === 0 && (
//         <p className="text-gray-500">Cart is empty</p>// item: cart ka data h
//       )}
      
//       {cartItems.map((item) => (
//         <div
//           key={item.id}
//           className="flex justify-between items-center border-b py-4"
//         >
//           <div>
//             <p className="font-semibold text-lg">{item.name}</p>
//             <p className="text-gray-600">
//               Qty: <span className="font-bold">{item.qty}</span>
//             </p>
//           </div>

//           <button
//             onClick={() => dispatch(removeFromCart(item.id))}
//             className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
//           >
//             Remove
//           </button>
//         </div>
//       ))}
//     </div>
//   );
// };

// export default Cart;


import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../features/Cart/cartSlice";
import { useContext } from "react";
import { ThemeContext } from "../Context/ThemeContext";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const { theme } = useContext(ThemeContext);

  return (
    <div
      className={`mt-8 rounded-xl shadow-lg p-6 transition
        ${
          theme === "light"
            ? "bg-white text-gray-900"
            : "bg-gray-800 text-gray-100"
        }
      `}
    >
      <h2 className="text-2xl font-bold mb-4">🛒 Cart</h2>

      {cartItems.length === 0 && (
        <p className="text-gray-400">Cart is empty</p>
      )}

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 border-b border-gray-600 py-3"
        >
          <div>
            <p className="font-semibold">{item.name}</p>
            <p className="text-sm text-gray-400">Qty: {item.qty}</p>
          </div>

          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg w-full sm:w-auto"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
