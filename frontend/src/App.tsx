import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { CartProvider } from './context/cart.context';
import Header from './components/Header';
import Home from './pages/Home';

function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}

export default App;
