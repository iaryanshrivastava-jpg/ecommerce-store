import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'

export default function Navbar() {
  const { token, logout } = useAuth()
  const { count } = useCart()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <nav className="bg-indigo-700 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <Link to="/" className="text-2xl font-bold tracking-tight">🛍 ShopEase</Link>
      <div className="flex items-center gap-6 text-sm font-medium">
        <Link to="/products" className="hover:text-indigo-200">Products</Link>
        {token ? (
          <>
            <Link to="/orders" className="hover:text-indigo-200">My Orders</Link>
            <button onClick={handleLogout} className="hover:text-indigo-200">Logout</button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-indigo-200">Login</Link>
            <Link to="/register" className="hover:text-indigo-200">Register</Link>
          </>
        )}
        <Link to="/cart" className="relative hover:text-indigo-200">
          🛒
          {count > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
              {count}
            </span>
          )}
        </Link>
      </div>
    </nav>
  )
}
