import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import axios from 'axios'

export default function Cart() {
  const { cart, removeFromCart, updateQty, clearCart, total } = useCart()
  const { token } = useAuth()
  const navigate = useNavigate()

  const handleCheckout = async () => {
    if (!token) { navigate('/login'); return }
    const items = cart.map(i => ({ product_id: i.id, quantity: i.qty }))
    await axios.post('/api/orders', { items })
    clearCart()
    navigate('/orders')
  }

  if (cart.length === 0) return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="text-6xl mb-4">🛒</div>
      <h2 className="text-2xl font-bold text-gray-700 mb-2">Your cart is empty</h2>
      <button onClick={() => navigate('/products')} className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700">
        Browse Products
      </button>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">Your Cart</h2>
      <div className="space-y-4">
        {cart.map(item => (
          <div key={item.id} className="bg-white rounded-xl shadow p-4 flex items-center gap-4">
            <img src={item.image_url || 'https://via.placeholder.com/80'} alt={item.name} className="w-20 h-20 object-cover rounded-lg" />
            <div className="flex-1">
              <h3 className="font-semibold text-gray-800">{item.name}</h3>
              <p className="text-indigo-600 font-bold">₹{item.price.toFixed(2)}</p>
            </div>
            <div className="flex items-center gap-2">
              <button onClick={() => updateQty(item.id, item.qty - 1)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 font-bold">-</button>
              <span className="w-6 text-center">{item.qty}</span>
              <button onClick={() => updateQty(item.id, item.qty + 1)} className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 font-bold">+</button>
            </div>
            <button onClick={() => removeFromCart(item.id)} className="text-red-400 hover:text-red-600 ml-2">✕</button>
          </div>
        ))}
      </div>
      <div className="mt-8 bg-white rounded-xl shadow p-6">
        <div className="flex justify-between text-lg font-bold text-gray-800 mb-4">
          <span>Total</span>
          <span>₹{total.toFixed(2)}</span>
        </div>
        <button
          onClick={handleCheckout}
          className="w-full bg-indigo-600 text-white py-3 rounded-xl font-semibold hover:bg-indigo-700 transition"
        >
          Checkout
        </button>
      </div>
    </div>
  )
}
