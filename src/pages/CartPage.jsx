// src/pages/CartPage.jsx
import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom';

const CartPage = () => {
  const { cart, removeFromCart, addToCart, clearCart } = useStore();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const total = cart.reduce((sum, item) => {
    const price = Number(item.price.replace(/\./g, ''));
    return sum + price * item.qty;
  }, 0);

  const handleOrder = () => {
    if (cart.length === 0) return;

    // Buyurtma yuborilganini simulyatsiya qilamiz
    setOrderPlaced(true);
    clearCart(); // Savatchani bo'shatish

    // 3 soniyadan keyin xabarni yashirish
    setTimeout(() => setOrderPlaced(false), 3000);
  };

  if (cart.length === 0 && !orderPlaced) {
    return (
      <div className="text-center mt-20">
        <p className="text-gray-500 text-lg mb-4">Savatcha bo'sh 😢</p>
        <Link to="/" className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700">
          Xarid qilishni boshlash
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1000px] mx-auto mt-10 px-5">
      <h2 className="text-2xl font-bold mb-6">Корзина</h2>

      {/* Buyurtma yuborilgani haqida xabar */}
      {orderPlaced && (
        <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
          ✅ Buyurtmangiz qabul qilindi! Tez orada siz bilan bog'lanamiz.
        </div>
      )}

      {cart.length === 0 ? (
        <div className="text-center mt-10">
          <p className="text-gray-500 text-lg mb-4">Savatcha bo'sh 😢</p>
          <Link to="/" className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700">
            Xarid qilishni boshlash
          </Link>
        </div>
      ) : (
        <>
          <div className="flex flex-col gap-4">
            {cart.map((item) => (
              <div key={item.id} className="flex items-center justify-between bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                <div className="flex items-center gap-4">
                  <img src={item.image} alt={item.name} className="w-20 h-20 object-contain" />
                  <div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                    <p className="text-pink-600 font-bold mt-1">{item.price} сум</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 bg-gray-100 rounded-lg px-2 py-1">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="text-gray-600 hover:text-red-500 font-bold px-2"
                    >
                      −
                    </button>
                    <span className="text-sm font-medium">{item.qty}</span>
                    <button
                      onClick={() => addToCart(item)}
                      className="text-gray-600 hover:text-green-500 font-bold px-2"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700 text-sm"
                  >
                    O'chirish
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
            <p className="text-lg font-bold">Jami: {total.toLocaleString()} сум</p>
            <button
              onClick={handleOrder}
              className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700 transition-colors"
            >
              Buyurtma berish
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default CartPage;