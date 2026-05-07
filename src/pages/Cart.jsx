import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import apiClient from "../api/client";

export default function Cart() {
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const navigate = useNavigate()

  const fetchCart = async () => {
    setLoading(true)
    try {
      const res = await apiClient.get("/cart");
      setCartItems(res.data);
      setError("")
    } catch (err) {
      if (err.response?.status === 401) {
        setError("Please login to view your cart.")
      } else {
        setError(`Failed to load cart: ${err.response?.data?.error || err.message}`)
      }
    } finally {
      setLoading(false)
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (id, qty) => {
    if (qty < 1) return;
    try {
      await apiClient.put(`/cart/update/${id}?quantity=${qty}`);
      fetchCart();
    } catch (err) {
      alert("Failed to update quantity.")
    }
  };

  const removeItem = async (id) => {
    try {
      await apiClient.delete(`/cart/${id}`);
      fetchCart();
    } catch (err) {
      alert("Failed to remove item.")
    }
  };

  const calculateSubtotal = () =>
    cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)

  const subtotal = calculateSubtotal()
  const tax = subtotal * 0.1
  const shipping = subtotal > 100 ? 0 : 10
  const total = subtotal + tax + shipping

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading cart...</div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-12">Shopping Cart</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
            {error}
            {error.includes("login") && (
              <button
                onClick={() => navigate('/login')}
                className="ml-4 underline font-semibold"
              >
                Go to Login
              </button>
            )}
          </div>
        )}

        {cartItems.length === 0 && !error ? (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-2xl text-gray-600 mb-6">Your cart is empty</p>
            <Link
              to="/products"
              className="inline-block bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700"
            >
              Continue Shopping
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow overflow-hidden">
                {cartItems.map(item => (
                  <div key={item.id} className="flex items-center justify-between p-6 border-b last:border-b-0">
                    <div className="flex-grow">
                      {/* ✅ item.name and item.price come from enriched backend response */}
                      <h3 className="text-lg font-semibold text-gray-800 mb-2">{item.name}</h3>
                      <p className="text-gray-600">₹{item.price} each</p>
                    </div>

                    <div className="flex items-center space-x-4 mx-6">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-gray-200 w-8 h-8 rounded hover:bg-gray-300 flex items-center justify-center font-bold"
                      >
                        -
                      </button>
                      <span className="w-12 text-center font-semibold">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-gray-200 w-8 h-8 rounded hover:bg-gray-300 flex items-center justify-center font-bold"
                      >
                        +
                      </button>
                    </div>

                    <div className="text-right">
                      <p className="text-xl font-bold text-blue-600 mb-2">
                        ₹{(item.price * item.quantity).toFixed(2)}
                      </p>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-red-600 hover:text-red-700 font-medium"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <Link to="/products" className="text-blue-600 hover:text-blue-700 font-medium">
                  ← Continue Shopping
                </Link>
              </div>
            </div>

            {/* Order Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow p-6 sticky top-20">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>

                <div className="space-y-4 mb-6">
                  <div className="flex justify-between text-gray-600">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Tax (10%)</span>
                    <span>₹{tax.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between text-gray-600">
                    <span>Shipping</span>
                    <span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span>
                  </div>
                  {subtotal > 100 && (
                    <p className="text-sm text-green-600">✓ Free shipping applied!</p>
                  )}
                </div>

                <hr className="my-4" />

                <div className="flex justify-between text-2xl font-bold text-gray-800 mb-6">
                  <span>Total</span>
                  <span>₹{total.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => navigate('/checkout')}
                  className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}