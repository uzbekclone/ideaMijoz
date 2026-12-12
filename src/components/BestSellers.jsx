// src/components/BestSellers.jsx
import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Fuse from 'fuse.js';
import ProductCard from './ProductCard';
import { useStore } from '../context/StoreContext';

const PRODUCTS_URL = 'https://6a9a9cf99a7ec1b817d26ad9.mockapi.io/products';
const CATEGORIES_URL = 'https://6a9a9cf99a7ec1b817d26ad9.mockapi.io/categories';

const BestSellers = () => {
  const { searchTerm } = useStore();
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [activeCategory, setActiveCategory] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Mahsulotlarni yuklash
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        const res = await axios.get('https://6a9a9cf99a7ec1b817d26ad9.mockapi.io/products');
        setProducts(res.data);
      } catch (err) {
        console.error(err);
        setError("Ma'lumotlarni yuklashda xatolik yuz berdi.");
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Kategoriyalarni yuklash
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await axios.get('https://6a9a9cf99a7ec1b817d26ad9.mockapi.io/categories');
        setCategories([{ id: 'all', name: 'Barchasi' }, ...res.data]);
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  // Fuzzy search + kategoriya filtri
  const filteredProducts = (() => {
    let result = products;

    if (searchTerm.trim()) {
      const fuse = new Fuse(products, {
        keys: ['name'],
        threshold: 0.4,
        distance: 100,
        minMatchCharLength: 2,
      });
      result = fuse.search(searchTerm).map((r) => r.item);
    }

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory);
    }

    return result;
  })();

  if (loading) return <div className="text-center mt-10 text-gray-500">Yuklanmoqda...</div>;
  if (error) return <div className="text-center mt-10 text-red-500">{error}</div>;

  return (
    <section className="max-w-[1400px] mx-auto mt-10 px-5">
      <div className="flex justify-between items-center mb-5">
        <h2 className="text-2xl font-bold text-gray-800">
          {searchTerm ? `Qidiruv: "${searchTerm}"` : 'Хиты продаж'}
        </h2>
        <a href="/all" className="text-pink-600 text-sm font-medium hover:underline">
          Смотреть все →
        </a>
      </div>

      {!searchTerm && (
        <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.name === 'Barchasi' ? 'all' : cat.name)}
              className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors
                ${activeCategory === (cat.name === 'Barchasi' ? 'all' : cat.name)
                  ? 'bg-pink-600 text-white'
                  : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}
            >
              {cat.name}
            </button>
          ))}
        </div>
      )}

      {filteredProducts.length === 0 ? (
        <p className="text-gray-500 text-center mt-10">
          {searchTerm ? `"${searchTerm}" bo'yicha hech narsa topilmadi 😢` : 'Hech narsa topilmadi 😢'}
        </p>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};

export default BestSellers;