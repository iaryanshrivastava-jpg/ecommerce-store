import { useEffect, useState } from 'react'
import axios from 'axios'

const statusColors = {
  pending: 'bg-yellow-100 text-yellow-700',
  shipped: 'bg-blue-100 text-blue-700',
  delivered: 'bg-green-100 text-green-700',
  cancelled: 'bg-red-100 text-red-700',
}

export default function Orders() {
  const [orders, setOrders] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    axios.get('/api/orders/my').then(res => {
      setOrders(res.data)
      setLoading(false)
    })
  }, [])

  if (loading) return <div className="text-center py-20 text-indigo-500">Loading orders...</div>

  if (orders.length === 0) return (
    <div className="max-w-3xl mx-auto px-6 py-20 text-center">
      <div className="text-6xl mb-4">📦</div>
      <h2 className="text-2xl font-bold text-gray-700">No orders yet</h2>
    </div>
  )

  return (
    <div className="max-w-4xl mx-auto px-6 py-10">
      <h2 className="text-3xl font-bold text-gray-800 mb-6">My Orders</h2>
      <div className="space-y-4">
        {orders.map(order => (
          <div key={order.id} className="bg-white rounded-xl shadow p-6">
            <div className="flex justify-between items-center mb-3">
              <div>
                <span className="text-gray-500 text-sm">Order #{order.id}</span>
                <p className="text-xs text-gray-400">{new Date(order.created_at).toLocaleDateString()}</p>
              </div>
              <span className={`px-3 py-1 rounded-full text-xs font-semibold ${statusColors[order.status] || 'bg-gray-100 text-gray-600'}`}>
                {order.status}
              </span>
            </div>
            <div className="space-y-1">
              {order.items.map(item => (
                <div key={item.id} className="flex justify-between text-sm text-gray-600">
                  <span>Product #{item.product_id} × {item.quantity}</span>
                  <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
            <div className="mt-3 pt-3 border-t flex justify-between font-bold text-gray-800">
              <span>Total</span>
              <span>₹{order.total_price.toFixed(2)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
