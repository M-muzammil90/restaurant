// ─── App.jsx ──────────────────────────────────────────────────────────────────
import { BrowserRouter } from 'react-router-dom'
import { CartProvider }     from './context/CartContext'
import { WishlistProvider } from './context/WishlistContext'
import { AuthProvider }     from './context/AuthContext'
import { ToastProvider }    from './components/common/Toast'
import AppRoutes            from './routes'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
          <WishlistProvider>
            <ToastProvider>
              <AppRoutes />
              <MyOrders/>
            </ToastProvider>
          </WishlistProvider>
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
