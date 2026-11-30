// src/components/ProductCard.jsx
import React from 'react';
import { useStore } from '../context/StoreContext';

const ProductCard = ({ product }) => {
  const { cart, wishlist, addToCart, toggleWishlist } = useStore();

  if (!product) return null;

  const isLiked = wishlist.some((item) => item.id === product.id);
  const isInCart = cart.some((item) => item.id === product.id);
  const imageUrl = product.image || 'https://via.placeholder.com/150?text=Rasm+yoq';

  // Aksiya narxini hisoblash
  let oldPrice = product.price;
  let newPrice = product.price;
  let hasDiscount = false;

  if (product.discount) {
    // discount "10" yoki "-10%" ko'rinishida bo'lishi mumkin
    const discountValue = parseFloat(product.discount.replace(/[^0-9.]/g, ''));
    if (!isNaN(discountValue) && discountValue > 0) {
      const priceNum = Number(product.price.replace(/\./g, ''));
      const discounted = priceNum * (1 - discountValue / 100);
      newPrice = discounted.toLocaleString('ru-RU'); // "17.490.000" formatida
      hasDiscount = true;
    }
  }

  return (
    <div className="bg-white rounded-xl p-4 relative flex flex-col transition-shadow duration-300 cursor-pointer hover:shadow-xl group">
      
      <div className="flex justify-between items-center mb-3">
        {/* Aksiya bo'lsa, "AKSIYA" badge */}
        <span className={`text-white text-[10px] px-2 py-1 rounded font-bold uppercase ${
  product.discount ? 'bg-red-500' : 'bg-purple-500'
}`}>
  {product.discount ? `-${product.discount}%` : (product.badge || 'ХИТ')}
</span>
        <button
          onClick={() => toggleWishlist(product)}
          className={`text-xl transition-colors ${isLiked ? 'text-pink-500' : 'text-gray-300 hover:text-pink-500'}`}
        >
          {isLiked ? '♥' : '♡'}
        </button>
      </div>

      <div className="h-[180px] flex justify-center items-center mb-4 overflow-hidden">
        <img
          src={imageUrl}
          alt={product.name || 'Mahsulot'}
          className="max-h-full max-w-full object-contain transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <div className="mt-auto">
        <div className="flex flex-col mb-2">
          {/* Aksiya bo'lsa: eski narx chizilgan, yangi narx qizil */}
          {hasDiscount ? (
            <div className="flex items-center gap-2">
              <span className="text-gray-400 line-through text-sm">{oldPrice} сум</span>
              <span className="text-red-500 font-bold text-base">{newPrice} сум</span>
            </div>
          ) : (
            <span className="text-pink-600 font-bold text-base">{oldPrice} сум</span>
          )}
          <span className="text-gray-400 text-xs mt-0.5">{product.installment} сум x 6 мес.</span>
        </div>
        <p className="text-[13px] text-gray-700 leading-snug line-clamp-2 m-0 mb-3">
          {product.name}
        </p>

        <button
          onClick={() => addToCart(product)}
          className={`w-full py-2 rounded-lg text-sm font-medium transition-colors ${
            isInCart ? 'bg-green-100 text-green-700' : 'bg-pink-600 text-white hover:bg-pink-700'
          }`}
        >
          {isInCart ? '✓ Savatchada' : 'Savatchaga'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;