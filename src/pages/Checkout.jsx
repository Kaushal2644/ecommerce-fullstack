// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import apiClient from '../api/client'

// export default function Checkout() {
//   const navigate = useNavigate()
//   const [cartItems] = useState(() => JSON.parse(localStorage.getItem('cart') || '[]'))
//   const [loading, setLoading] = useState(false)
//   const [error, setError] = useState('')
//   const [formData, setFormData] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     phone: '',
//     address: '',
//     city: '',
//     state: '',
//     zipCode: '',
//     cardNumber: '',
//     cardHolder: '',
//     expiryDate: '',
//     cvv: ''
//   })

//   useEffect(() => {
//     // Load user data if available
//     const user = localStorage.getItem('user')
//     if (user) {
//       const userData = JSON.parse(user)
//       setFormData(prev => ({
//         ...prev,
//         firstName: userData.firstName || '',
//         lastName: userData.lastName || '',
//         email: userData.email || '',
//         phone: userData.phone || '',
//         address: userData.address || '',
//         city: userData.city || '',
//         state: userData.state || '',
//         zipCode: userData.zipCode || ''
//       }))
//     }
//   }, [])

//   if (cartItems.length === 0) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
//           <button
//             onClick={() => navigate('/products')}
//             className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
//           >
//             Continue Shopping
//           </button>
//         </div>
//       </div>
//     )
//   }

//   const calculateTotal = () => {
//     const subtotal = cartItems.reduce((total, item) => total + (item.price * item.quantity), 0)
//     const tax = subtotal * 0.1
//     const shipping = subtotal > 100 ? 0 : 10
//     return subtotal + tax + shipping
//   }

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }))
//   }

//   const handleSubmit = async (e) => {
//     e.preventDefault()
//     setLoading(true)
//     setError('')

//     try {
//       const response = await apiClient.post('/orders/create', {
//         items: cartItems,
//         shippingAddress: {
//           firstName: formData.firstName,
//           lastName: formData.lastName,
//           email: formData.email,
//           phone: formData.phone,
//           address: formData.address,
//           city: formData.city,
//           state: formData.state,
//           zipCode: formData.zipCode
//         },
//         paymentMethod: {
//           type: 'credit_card',
//           cardNumber: formData.cardNumber.slice(-4),
//           cardHolder: formData.cardHolder
//         },
//         totalAmount: calculateTotal()
//       })

//       // Clear cart
//       localStorage.removeItem('cart')

//       // Redirect to order confirmation
//       navigate(`/order-confirmation/${response.data.orderId}`)
//     } catch (err) {
//       setError(err.response?.data?.message || 'Order placement failed. Please try again.')
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <h1 className="text-4xl font-bold text-gray-800 mb-12">Checkout</h1>

//         {error && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
//             {error}
//           </div>
//         )}

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Checkout Form */}
//           <div className="lg:col-span-2">
//             <form onSubmit={handleSubmit} className="space-y-8">
//               {/* Shipping Information */}
//               <div className="bg-white rounded-lg shadow p-6">
//                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Information</h2>
//                 <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                   <input
//                     type="text"
//                     name="firstName"
//                     placeholder="First Name"
//                     value={formData.firstName}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="text"
//                     name="lastName"
//                     placeholder="Last Name"
//                     value={formData.lastName}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="email"
//                     name="email"
//                     placeholder="Email"
//                     value={formData.email}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="tel"
//                     name="phone"
//                     placeholder="Phone"
//                     value={formData.phone}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="text"
//                     name="address"
//                     placeholder="Address"
//                     value={formData.address}
//                     onChange={handleChange}
//                     required
//                     className="col-span-1 md:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="text"
//                     name="city"
//                     placeholder="City"
//                     value={formData.city}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="text"
//                     name="state"
//                     placeholder="State"
//                     value={formData.state}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="text"
//                     name="zipCode"
//                     placeholder="ZIP Code"
//                     value={formData.zipCode}
//                     onChange={handleChange}
//                     required
//                     className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                 </div>
//               </div>

//               {/* Payment Information */}
//               <div className="bg-white rounded-lg shadow p-6">
//                 <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Information</h2>
//                 <div className="space-y-4">
//                   <input
//                     type="text"
//                     name="cardHolder"
//                     placeholder="Card Holder Name"
//                     value={formData.cardHolder}
//                     onChange={handleChange}
//                     required
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <input
//                     type="text"
//                     name="cardNumber"
//                     placeholder="Card Number"
//                     value={formData.cardNumber}
//                     onChange={handleChange}
//                     required
//                     maxLength="16"
//                     className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                   />
//                   <div className="grid grid-cols-2 gap-4">
//                     <input
//                       type="text"
//                       name="expiryDate"
//                       placeholder="MM/YY"
//                       value={formData.expiryDate}
//                       onChange={handleChange}
//                       required
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="text"
//                       name="cvv"
//                       placeholder="CVV"
//                       value={formData.cvv}
//                       onChange={handleChange}
//                       required
//                       maxLength="3"
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                 </div>
//               </div>

//               <button
//                 type="submit"
//                 disabled={loading}
//                 className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
//               >
//                 {loading ? 'Processing...' : 'Place Order'}
//               </button>
//             </form>
//           </div>

//           {/* Order Summary */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow p-6 sticky top-20">
//               <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
              
//               <div className="space-y-4 mb-6">
//                 {cartItems.map(item => (
//                   <div key={item.id} className="flex justify-between text-gray-600">
//                     <span>{item.name} x {item.quantity}</span>
//                     <span>${(item.price * item.quantity).toFixed(2)}</span>
//                   </div>
//                 ))}
//               </div>

//               <hr className="my-4" />

//               <div className="space-y-2 mb-6">
//                 <div className="flex justify-between text-gray-600">
//                   <span>Subtotal</span>
//                   <span>${cartItems.reduce((total, item) => total + (item.price * item.quantity), 0).toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Tax</span>
//                   <span>${(cartItems.reduce((total, item) => total + (item.price * item.quantity), 0) * 0.1).toFixed(2)}</span>
//                 </div>
//                 <div className="flex justify-between text-gray-600">
//                   <span>Shipping</span>
//                   <span>{cartItems.reduce((total, item) => total + (item.price * item.quantity), 0) > 100 ? 'FREE' : '$10.00'}</span>
//                 </div>
//               </div>

//               <hr className="my-4" />

//               <div className="flex justify-between text-2xl font-bold text-gray-800">
//                 <span>Total</span>
//                 <span>${calculateTotal().toFixed(2)}</span>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../api/client'

export default function Checkout() {
  const navigate = useNavigate()
  // ✅ FIX: Load cart from backend API (not localStorage)
  const [cartItems, setCartItems] = useState([])
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    firstName: '', lastName: '', email: '',
    phone: '', address: '', city: '',
    state: '', zipCode: '',
    cardNumber: '', cardHolder: '', expiryDate: '', cvv: ''
  })

  useEffect(() => {
    // Pre-fill from stored user
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    if (user.email) setFormData(prev => ({ ...prev, email: user.email }))

    // ✅ FIX: Fetch cart from backend
    fetchCart()
  }, [])

  const fetchCart = async () => {
    try {
      const res = await apiClient.get('/cart')
      setCartItems(res.data)
    } catch (err) {
      if (err.response?.status === 401) {
        navigate('/login')
      }
    } finally {
      setLoading(false)
    }
  }

  const subtotal = cartItems.reduce((t, item) => t + item.price * item.quantity, 0)
  const tax = subtotal * 0.1
  const shipping = subtotal > 100 ? 0 : 10
  const total = subtotal + tax + shipping

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSubmitting(true)
    setError('')

    try {
      // ✅ FIX: Call correct endpoint POST /orders (not /orders/create)
      // Backend reads cart from DB using JWT token automatically
      const response = await apiClient.post('/orders')

      // ✅ Navigate to confirmation with real order ID
      navigate(`/order-confirmation/${response.data.orderId}`)
    } catch (err) {
      setError(err.response?.data?.error || 'Order placement failed. Please try again.')
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Your cart is empty</h2>
          <button onClick={() => navigate('/products')} className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700">
            Continue Shopping
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-12">Checkout</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Shipping */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Information</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { name: 'firstName', placeholder: 'First Name' },
                    { name: 'lastName', placeholder: 'Last Name' },
                    { name: 'email', placeholder: 'Email', type: 'email' },
                    { name: 'phone', placeholder: 'Phone', type: 'tel' },
                  ].map(field => (
                    <input
                      key={field.name}
                      type={field.type || 'text'}
                      name={field.name}
                      placeholder={field.placeholder}
                      value={formData[field.name]}
                      onChange={handleChange}
                      required
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ))}
                  <input
                    type="text" name="address" placeholder="Address"
                    value={formData.address} onChange={handleChange} required
                    className="col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  {[
                    { name: 'city', placeholder: 'City' },
                    { name: 'state', placeholder: 'State' },
                    { name: 'zipCode', placeholder: 'ZIP Code' },
                  ].map(field => (
                    <input
                      key={field.name}
                      type="text" name={field.name} placeholder={field.placeholder}
                      value={formData[field.name]} onChange={handleChange} required
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  ))}
                </div>
              </div>

              {/* Payment */}
              <div className="bg-white rounded-lg shadow p-6">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Payment Information</h2>
                <div className="space-y-4">
                  <input
                    type="text" name="cardHolder" placeholder="Card Holder Name"
                    value={formData.cardHolder} onChange={handleChange} required
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <input
                    type="text" name="cardNumber" placeholder="Card Number (16 digits)"
                    value={formData.cardNumber} onChange={handleChange} required maxLength="16"
                    className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <input
                      type="text" name="expiryDate" placeholder="MM/YY"
                      value={formData.expiryDate} onChange={handleChange} required
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                    <input
                      type="text" name="cvv" placeholder="CVV"
                      value={formData.cvv} onChange={handleChange} required maxLength="3"
                      className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                </div>
              </div>

              <button
                type="submit" disabled={submitting}
                className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400 transition"
              >
                {submitting ? 'Placing Order...' : `Place Order — ₹${total.toFixed(2)}`}
              </button>
            </form>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 sticky top-20">
              <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Summary</h2>
              <div className="space-y-3 mb-6">
                {cartItems.map(item => (
                  <div key={item.id} className="flex justify-between text-gray-600 text-sm">
                    <span>{item.name} × {item.quantity}</span>
                    <span>₹{(item.price * item.quantity).toFixed(2)}</span>
                  </div>
                ))}
              </div>
              <hr className="my-4" />
              <div className="space-y-2 mb-4 text-sm text-gray-600">
                <div className="flex justify-between"><span>Subtotal</span><span>₹{subtotal.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Tax (10%)</span><span>₹{tax.toFixed(2)}</span></div>
                <div className="flex justify-between"><span>Shipping</span><span>{shipping === 0 ? 'FREE' : `₹${shipping.toFixed(2)}`}</span></div>
              </div>
              <hr className="my-4" />
              <div className="flex justify-between text-xl font-bold text-gray-800">
                <span>Total</span>
                <span>₹{total.toFixed(2)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}