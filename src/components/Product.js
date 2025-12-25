
import { useDispatch } from "react-redux";
import { addToCart } from "../features/Cart/cartSlice";

const Product = () => {
  const dispatch = useDispatch();

  const product = {
    id: 1,
    name: "Laptop",
    price: 50000,
  };
   
  return (
    <div className="max-w-md mx-auto mt-8 bg-white rounded-xl shadow-lg p-6">
      <h2 className="text-2xl font-bold mb-2">{product.name}</h2>
      <p className="text-gray-600 mb-4">₹{product.price}</p>

      <button
        onClick={() => dispatch(addToCart(product))}
        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-lg font-semibold"
      >
        Add to Cart
      </button>
    </div>
  );
};

export default Product;
