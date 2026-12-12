// src/components/Navbar.jsx
import React from 'react';
import { useStore } from '../context/StoreContext';
import { Link } from 'react-router-dom'; // Agar router bo'lmasa, Link ni <a> ga almashtiring

const Navbar = () => {
  const { searchTerm, setSearchTerm, cart, wishlist } = useStore();

  return (
    <nav className="bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-[1400px] mx-auto px-4 py-3 flex items-center gap-4">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-pink-600 shrink-0">
          Fikr
        </Link>

        {/* Katalog tugmasi */}
        <button className="bg-pink-600 text-white px-4 py-2 rounded-lg text-sm font-medium hover:bg-pink-700 transition-colors shrink-0">
          ☰ Каталог товаров
        </button>

        {/* Qidiruv */}
        <div className="flex-1 relative">
          <input
            type="text"
            placeholder="Поиск"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-pink-500 text-sm"
          />
        </div>

        {/* Ikonkalar */}
        <div className="flex items-center gap-4 shrink-0">
          {/* Izbranniy */}
          <Link to="/wishlist" className="relative flex flex-col items-center text-gray-600 hover:text-pink-600 transition-colors">
            <span className="text-xl">♡</span>
            <span className="text-[10px]">Избранное</span>
            {wishlist.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-pink-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Savatcha */}
          <Link to="/cart" className="relative flex flex-col items-center text-gray-600 hover:text-pink-600 transition-colors">
            <span className="text-xl">🛒</span>
            <span className="text-[10px]">Корзина</span>
            {cart.length > 0 && (
              <span className="absolute -top-1 -right-2 bg-pink-600 text-white text-[10px] rounded-full w-4 h-4 flex items-center justify-center">
                {cart.reduce((sum, item) => sum + item.qty, 0)}
              </span>
            )}
          </Link>

          {/* Boshqa ikonkalar */}
          <button className="text-gray-600 hover:text-pink-600 text-xl">⚖️</button>
          <button className="text-gray-600 hover:text-pink-600 text-xl">👤</button>
        </div>
      </div>
    </nav>
  );
};

export default NavBar;