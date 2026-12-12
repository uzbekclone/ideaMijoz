// src/App.jsx
import { Routes, Route } from 'react-router-dom'; // Router emas, faqat Routes va Route
import NavBar from "./components/NavBar"
import Hero from './components/Hero';
import BestSellers from './components/BestSellers';
import SearchResults from './pages/SearchResults';
import CartPage from './pages/CartPage';
import WishlistPage from './pages/WishlistPage';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <NavBar />
      <Routes>
        <Route path="/" element={<><Hero /> <BestSellers /></>} />
        <Route path="/search" element={<SearchResults />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/wishlist" element={<WishlistPage />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App;