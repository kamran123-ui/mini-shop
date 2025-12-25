
import { useSelector, useDispatch } from "react-redux";
import { removeFromCart } from "../features/Cart/cartSlice";

const Cart = () => {
  const cartItems = useSelector((state) => state.cart);
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-md p-6 mt-6">
      <h2 className="text-2xl font-bold mb-4">🛒 Cart</h2>

      {cartItems.length === 0 && (
        <p className="text-gray-500">Cart is empty</p>
      )}

      {cartItems.map((item) => (
        <div
          key={item.id}
          className="flex justify-between items-center border-b py-4"
        >
          <div>
            <p className="font-semibold text-lg">{item.name}</p>
            <p className="text-gray-600">
              Qty: <span className="font-bold">{item.qty}</span>
            </p>
          </div>

          <button
            onClick={() => dispatch(removeFromCart(item.id))}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Remove
          </button>
        </div>
      ))}
    </div>
  );
};

export default Cart;
