import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/cart.context';
import Header from './components/Header';
import Home from './pages/Home';
import Checkout from './pages/Checkout';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/checkout" element={<Checkout />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
