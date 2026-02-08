import React from "react";
import { useCart } from "../../context/CartContext";

const CartPage = () => {
  const { cartItems, addToCart, removeFromCart, deleteFromCart, totalPrice, clearCart } = useCart();

  if (cartItems.length === 0)
    return (
      <div className="min-h-screen flex flex-col justify-center items-center px-4">
        <h1 className="text-3xl font-semibold mb-4">Your Cart is Empty</h1>
      </div>
    );

  return (
    <div className="min-h-screen flex flex-col justify-between px-4 py-8">
      <div className="max-w-7xl mx-auto flex-1">
        <h1 className="text-3xl font-semibold mb-6">Your Shopping Cart</h1>
        <div className="flex flex-col gap-4">
          {cartItems.map(item => (
            <div
              key={item.id}
              className="flex items-center justify-between border-b border-gray-200 py-3"
            >
              <div className="w-28 h-28 flex-shrink-0">
                <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
              </div>
              <div className="flex-1 px-4 flex flex-col justify-center">
                <h2 className="text-lg font-semibold">{item.title}</h2>
                <p className="text-gray-600">${item.price}</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 transition"
                  onClick={() => removeFromCart(item.id)}
                >
                  -
                </button>
                <span className="w-6 text-center">{item.quantity}</span>
                <button
                  className="w-8 h-8 flex items-center justify-center bg-gray-200 rounded hover:bg-gray-300 transition"
                  onClick={() => addToCart(item, 1)}
                >
                  +
                </button>
                <div className="text-lg font-semibold ml-4">${(item.price * item.quantity).toFixed(2)}</div>
                <button
                  className="text-red-500 ml-4 hover:underline"
                  onClick={() => deleteFromCart(item.id)}
                >
                  Remove
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-between items-center">
          <h2 className="text-2xl font-bold">Total: ${totalPrice.toFixed(2)}</h2>
          <button
            className="px-6 py-3 bg-[#198754] text-white font-semibold rounded hover:bg-[#157347] transition"
            onClick={clearCart}
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
