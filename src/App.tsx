import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { CartProvider } from './context/CartContext';
import Header from './components/Header';
import Shop from './pages/Shop';
import ItemDetail from './pages/ItemDetail';
import Bag from './pages/Bag';

export default function App() {
  return (
    <CartProvider>
      <BrowserRouter>
        <Header />
        <Routes>
          <Route path="/" element={<Shop />} />
          <Route path="/product/:id" element={<ItemDetail />} />
          <Route path="/cart" element={<Bag />} />
        </Routes>
      </BrowserRouter>
    </CartProvider>
  );
}
