// src/components/Footer.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-gray-100 mt-16">
      <div className="max-w-[1400px] mx-auto px-5 py-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          
          {/* Logo va tavsif */}
          <div>
            <Link to="/" className="text-2xl font-bold text-pink-600">Fikr</Link>
            <p className="text-sm text-gray-500 mt-3 leading-relaxed">
              O‘zbekistondagi eng yirik elektronika va maishiy texnika do‘koni.
              Sifatli mahsulotlar, qulay narxlar va tez yetkazib berish.
            </p>
            <div className="flex gap-3 mt-4">
              <a href="#" className="text-gray-500 hover:text-pink-600 text-xl">📷</a>
              <a href="#" className="text-gray-500 hover:text-pink-600 text-xl">✈️</a>
              <a href="#" className="text-gray-500 hover:text-pink-600 text-xl">📘</a>
              <a href="#" className="text-gray-500 hover:text-pink-600 text-xl">▶️</a>
            </div>
          </div>

          {/* Xaridorlarga */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Xaridorlarga</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-pink-600">Yetkazib berish</a></li>
              <li><a href="#" className="hover:text-pink-600">To‘lov usullari</a></li>
              <li><a href="#" className="hover:text-pink-600">Kafolat va qaytarish</a></li>
              <li><a href="#" className="hover:text-pink-600">Savol-javob</a></li>
            </ul>
          </div>

          {/* Kompaniya */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Kompaniya</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-500">
              <li><a href="#" className="hover:text-pink-600">Biz haqimizda</a></li>
              <li><a href="#" className="hover:text-pink-600">Do‘konlar manzili</a></li>
              <li><a href="#" className="hover:text-pink-600">Vakansiyalar</a></li>
              <li><a href="#" className="hover:text-pink-600">Aloqa</a></li>
            </ul>
          </div>

          {/* Aloqa */}
          <div>
            <h3 className="font-bold text-gray-800 mb-4">Aloqa</h3>
            <ul className="flex flex-col gap-2 text-sm text-gray-500">
              <li>📞 <a href="tel:+998712307799" className="hover:text-pink-600">+998 71 230 77 99</a></li>
              <li>✉️ <a href="mailto:info@fikr.uz" className="hover:text-pink-600">info@fikr.uz</a></li>
              <li>📍 Toshkent sh., Amir Temur ko‘chasi, 108</li>
              <li>🕒 Har kuni 9:00 – 21:00</li>
            </ul>
          </div>
        </div>

        {/* Pastki qism */}
        <div className="border-t border-gray-200 mt-8 pt-6 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-400">
          <p>© 2026 Fikr. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-pink-600">Maxfiylik siyosati</a>
            <a href="#" className="hover:text-pink-600">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;