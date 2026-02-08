import { Routes, Route } from 'react-router-dom';
import Layout from './components/layout/Layout';
import Home from './pages/home/Home';
import About from './pages/about/About';
import Shop from './pages/shop/Shop';
import ProductPage from './pages/shop/store/ProductPage';
import Contact from './pages/contact/Contact';
import NotFound from './pages/notfound/NotFound';
import CartPage from './pages/cart/Cart';
import FavoritesPage from './pages/favorites/Favorites'; 
import { CartProvider } from './context/CartContext';
import { FavoritesProvider } from './context/FavoritesContext';
import Login from "./pages/login/Login";
import Register from "./pages/register/Register";


function App() {
  return (
    <CartProvider>
      <FavoritesProvider>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Home />} />
            <Route path="about" element={<About />} />
            <Route path="shop" element={<Shop />} />
            <Route path="shop/product/:id" element={<ProductPage />} />
            <Route path="contact" element={<Contact />} />
            <Route path="cart" element={<CartPage />} />
            <Route path="favorites" element={<FavoritesPage />} />
          </Route>

          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </FavoritesProvider>
    </CartProvider>

  );
}

export default App;