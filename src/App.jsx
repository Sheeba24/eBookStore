import { CartProvider } from './context/CartContext'
import Header from './components/Header'
import Catalog from './components/Catalog'
import Cart from './components/Cart'
import Checkout from './components/Checkout'

export default function App() {
  return (
    <CartProvider>
      <Header />
      <Catalog />
      <Cart />
      <Checkout />
    </CartProvider>
  )
}
