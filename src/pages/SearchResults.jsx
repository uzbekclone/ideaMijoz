// src/pages/SearchResults.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import { useStore } from '../context/StoreContext';

const SearchResults = () => {
  const { searchTerm } = useStore();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const response = await axios.get('https://6a9a9cf9f9a7ec1b817d26a3.mockapi.io/products');
        setProducts(response.data);
      } catch (error) {
        console.error("Xatolik:", error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Faqat qidiruv so'ziga mos mahsulotlarni filtrlash
  const filteredProducts = products.filter((product) =>
    product.name?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (loading) return <div className="text-center mt-10 text-gray-500">Yuklanmoqda...</div>;

  return (
    <div className="max-w-[1400px] mx-auto mt-10 px-5">
      <h2 className="text-2xl font-bold mb-6">
        Qidiruv natijalari: "{searchTerm}" ({filteredProducts.length} ta)
      </h2>
      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">Hech narsa topilmadi 😢</p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResults;