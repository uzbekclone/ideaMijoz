// src/pages/WishlistPage.jsx
import React from 'react';
import { useStore } from '../context/StoreContext';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

const WishlistPage = () => {
  const { wishlist } = useStore();

  if (wishlist.length === 0) {
    return (
      <div className="text-center mt-20">
        <p className="text-gray-500 text-lg mb-4">Izbranniy bo'sh 😢</p>
        <Link to="/" className="bg-pink-600 text-white px-6 py-2 rounded-lg hover:bg-pink-700">
          Xarid qilishni boshlash
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-[1400px] mx-auto mt-10 px-5">
      <h2 className="text-2xl font-bold mb-6">Избранное</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {wishlist.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );
};

export default WishlistPage;