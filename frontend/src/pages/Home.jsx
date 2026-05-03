import { Link } from 'react-router-dom'

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-white">
      <div className="max-w-4xl mx-auto px-6 py-20 text-center">
        <h1 className="text-5xl font-extrabold text-indigo-700 mb-4">Welcome to ShopEase</h1>
        <p className="text-gray-600 text-lg mb-8">Your one-stop shop for everything you need. Browse our collection and enjoy a seamless shopping experience.</p>
        <Link
          to="/products"
          className="bg-indigo-600 text-white px-8 py-3 rounded-full text-lg font-semibold hover:bg-indigo-700 transition shadow-lg"
        >
          Shop Now →
        </Link>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-3 gap-6">
        {[['🚚', 'Free Shipping', 'On orders over ₹500'],
          ['🔒', 'Secure Payment', '100% secure transactions'],
          ['↩️', 'Easy Returns', '30-day return policy']].map(([icon, title, desc]) => (
          <div key={title} className="bg-white rounded-xl p-6 shadow text-center">
            <div className="text-4xl mb-2">{icon}</div>
            <h3 className="font-bold text-gray-800">{title}</h3>
            <p className="text-gray-500 text-sm mt-1">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
