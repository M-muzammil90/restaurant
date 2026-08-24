// ─── App.jsx ──────────────────────────────────────────────────────────────────
import { BrowserRouter } from 'react-router-dom'
import { CartProvider }     from './context/CartContext'
import { AuthProvider }     from './context/AuthContext'
import { ToastProvider }    from './components/common/Toast'
import AppRoutes            from './routes'

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CartProvider>
        
            <ToastProvider>
              <AppRoutes />
            </ToastProvider>
       
        </CartProvider>
      </AuthProvider>
    </BrowserRouter>
  )
}
