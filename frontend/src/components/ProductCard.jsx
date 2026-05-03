import { useCart } from '../context/CartContext'

export default function ProductCard({ product }) {
  const { addToCart } = useCart()
  return (
    <div className="bg-white rounded-xl shadow hover:shadow-lg transition overflow-hidden flex flex-col">
      <img
        src={product.image_url || 'https://via.placeholder.com/300x200?text=No+Image'}
        alt={product.name}
        className="w-full h-48 object-cover"
      />
      <div className="p-4 flex flex-col flex-1">
        <span className="text-xs text-indigo-500 font-semibold uppercase tracking-wide">{product.category || 'General'}</span>
        <h3 className="text-gray-800 font-bold text-lg mt-1">{product.name}</h3>
        <p className="text-gray-500 text-sm mt-1 flex-1 line-clamp-2">{product.description}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-indigo-700 font-bold text-xl">₹{product.price.toFixed(2)}</span>
          <button
            onClick={() => addToCart(product)}
            className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700 transition"
          >
            Add to Cart
          </button>
        </div>
        <p className="text-xs text-gray-400 mt-2">{product.stock} in stock</p>
      </div>
    </div>
  )
}
