import './App.css';
import AnnouncementBar from "./components/AnnouncementBar";
import Header from './components/Header';
import Navbar from './components/Nav';
import Hero from './components/Hero';
import ShopByChapter from './components/ShopByChapter';
import NewArrivals from './components/NewArrivals';
import FabricEdit from './components/FabricEdit';
import BestSellers from './components/BestSellers';
import ShopByFabric from './components/TextileStories';
import TrendingProducts from './components/TrendingProducts';
import Philosophy from './components/Philosophy';
import InstagramGallery from './components/InstagramGallery';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';
import { Routes, Route } from 'react-router-dom';
import About from './pages/About.jsx';
import Contact from './pages/Contact.jsx';
import Explore from './pages/Explore.jsx';
import ProductDetail from './pages/ProductDetail.jsx';
import Checkout from './pages/Checkout.jsx';
import Wishlist from './pages/Wishlist.jsx';
import OrderConfirmation from './pages/OrderConfirmation.jsx';
import CartDrawer from './components/CartDrawer';
import { useCart } from './context/CartContext.jsx';

function Home() {
  return (
    <>
      <Hero />
      <ShopByChapter />
      <NewArrivals />
      <FabricEdit />
      <BestSellers />
      <ShopByFabric />
      <TrendingProducts />
      <Philosophy />
      <InstagramGallery />
    </>
  );
}

function App() {
  const { isCartOpen } = useCart();

  return (
    <>
      <AnnouncementBar />
      <Header />
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/explore" element={<Explore />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/checkout" element={<Checkout />} />
        <Route path="/wishlist" element={<Wishlist />} />
        <Route path="/order-confirmation" element={<OrderConfirmation />} />
        <Route path="*" element={<Home />} />
      </Routes>

      {isCartOpen && <CartDrawer />}

      <Newsletter />
      <Footer />
    </>
  );
}

export default App;
