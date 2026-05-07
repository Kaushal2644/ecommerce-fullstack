// import { useState, useEffect } from 'react'
// import { useNavigate } from 'react-router-dom'
// import apiClient from '../api/client'

// export default function Profile() {
//   const navigate = useNavigate()
//   const [user, setUser] = useState(null)
//   const [orders, setOrders] = useState([])
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')
//   const [successMessage, setSuccessMessage] = useState('')
//   const [isEditing, setIsEditing] = useState(false)
//   const [formData, setFormData] = useState({})

//   useEffect(() => {
//     const storedUser = localStorage.getItem('user')
//     if (!storedUser) {
//       navigate('/login')
//       return
//     }
//     setUser(JSON.parse(storedUser))
//     setFormData(JSON.parse(storedUser))
//     fetchOrders()
//   }, [navigate])

//   const fetchOrders = async () => {
//     setLoading(true)
//     try {
//       const response = await apiClient.get('/orders/my-orders')
//       setOrders(response.data)
//       setError('')
//     } catch (err) {
//       setError('Failed to load orders')
//       setOrders([])
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleChange = (e) => {
//     const { name, value } = e.target
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }))
//   }

//   const handleSave = async (e) => {
//     e.preventDefault()
    
//     try {
//       await apiClient.put('/users/profile', formData)
      
//       localStorage.setItem('user', JSON.stringify(formData))
//       setUser(formData)
//       setIsEditing(false)
//       setSuccessMessage('Profile updated successfully!')
//       setTimeout(() => setSuccessMessage(''), 3000)
//     } catch (err) {
//       setError(err.response?.data?.message || 'Failed to update profile')
//     }
//   }

//   const handleLogout = () => {
//     localStorage.removeItem('authToken')
//     localStorage.removeItem('user')
//     navigate('/login')
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-2xl text-gray-600">Loading...</div>
//       </div>
//     )
//   }

//   if (!user) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <p className="text-2xl text-gray-800 mb-4">Please log in to view your profile</p>
//           <button
//             onClick={() => navigate('/login')}
//             className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
//           >
//             Go to Login
//           </button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <h1 className="text-4xl font-bold text-gray-800 mb-12">My Profile</h1>

//         {error && (
//           <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">
//             {error}
//           </div>
//         )}

//         {successMessage && (
//           <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-6">
//             {successMessage}
//           </div>
//         )}

//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* User Information */}
//           <div className="lg:col-span-1">
//             <div className="bg-white rounded-lg shadow p-6">
//               <div className="text-center mb-6">
//                 <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
//                   <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
//                   </svg>
//                 </div>
//                 <h2 className="text-2xl font-bold text-gray-800">{user.firstName} {user.lastName}</h2>
//                 <p className="text-gray-600">{user.email}</p>
//               </div>

//               <button
//                 onClick={() => setIsEditing(!isEditing)}
//                 className="w-full bg-blue-600 text-white font-semibold py-2 rounded-lg hover:bg-blue-700 mb-4"
//               >
//                 {isEditing ? 'Cancel' : 'Edit Profile'}
//               </button>

//               <button
//                 onClick={handleLogout}
//                 className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700"
//               >
//                 Logout
//               </button>
//             </div>
//           </div>

//           {/* Profile Details */}
//           <div className="lg:col-span-2">
//             {isEditing ? (
//               <div className="bg-white rounded-lg shadow p-6">
//                 <h3 className="text-2xl font-bold text-gray-800 mb-6">Edit Profile</h3>
//                 <form onSubmit={handleSave} className="space-y-4">
//                   <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                     <input
//                       type="text"
//                       name="firstName"
//                       placeholder="First Name"
//                       value={formData.firstName || ''}
//                       onChange={handleChange}
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="text"
//                       name="lastName"
//                       placeholder="Last Name"
//                       value={formData.lastName || ''}
//                       onChange={handleChange}
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="email"
//                       name="email"
//                       placeholder="Email"
//                       value={formData.email || ''}
//                       onChange={handleChange}
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="tel"
//                       name="phone"
//                       placeholder="Phone"
//                       value={formData.phone || ''}
//                       onChange={handleChange}
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="text"
//                       name="address"
//                       placeholder="Address"
//                       value={formData.address || ''}
//                       onChange={handleChange}
//                       className="col-span-1 md:col-span-2 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="text"
//                       name="city"
//                       placeholder="City"
//                       value={formData.city || ''}
//                       onChange={handleChange}
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="text"
//                       name="state"
//                       placeholder="State"
//                       value={formData.state || ''}
//                       onChange={handleChange}
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                     <input
//                       type="text"
//                       name="zipCode"
//                       placeholder="ZIP Code"
//                       value={formData.zipCode || ''}
//                       onChange={handleChange}
//                       className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
//                     />
//                   </div>
//                   <button
//                     type="submit"
//                     className="w-full bg-green-600 text-white font-semibold py-2 rounded-lg hover:bg-green-700"
//                   >
//                     Save Changes
//                   </button>
//                 </form>
//               </div>
//             ) : (
//               <div className="bg-white rounded-lg shadow p-6">
//                 <h3 className="text-2xl font-bold text-gray-800 mb-6">Profile Details</h3>
//                 <div className="space-y-4">
//                   <div>
//                     <p className="text-gray-600">Email</p>
//                     <p className="text-lg font-semibold text-gray-800">{user.email}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">Phone</p>
//                     <p className="text-lg font-semibold text-gray-800">{user.phone || 'Not provided'}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">Address</p>
//                     <p className="text-lg font-semibold text-gray-800">{user.address || 'Not provided'}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">City</p>
//                     <p className="text-lg font-semibold text-gray-800">{user.city || 'Not provided'}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">State</p>
//                     <p className="text-lg font-semibold text-gray-800">{user.state || 'Not provided'}</p>
//                   </div>
//                   <div>
//                     <p className="text-gray-600">ZIP Code</p>
//                     <p className="text-lg font-semibold text-gray-800">{user.zipCode || 'Not provided'}</p>
//                   </div>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>

//         {/* Order History */}
//         <div className="mt-12">
//           <h2 className="text-3xl font-bold text-gray-800 mb-6">Order History</h2>

//           {orders.length === 0 ? (
//             <div className="bg-white rounded-lg shadow p-12 text-center">
//               <p className="text-2xl text-gray-600 mb-6">No orders yet</p>
//             </div>
//           ) : (
//             <div className="bg-white rounded-lg shadow overflow-hidden">
//               {orders.map((order) => (
//                 <div key={order.id} className="p-6 border-b last:border-b-0 hover:bg-gray-50">
//                   <div className="flex justify-between items-start mb-4">
//                     <div>
//                       <p className="text-gray-600">Order ID</p>
//                       <p className="text-lg font-semibold text-gray-800">{order.id}</p>
//                     </div>
//                     <div className="text-right">
//                       <p className="text-gray-600">Status</p>
//                       <p className={`text-lg font-semibold ${order.status === 'completed' ? 'text-green-600' : 'text-blue-600'} uppercase`}>
//                         {order.status}
//                       </p>
//                     </div>
//                   </div>

//                   <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
//                     <div>
//                       <p className="text-gray-600">Order Date</p>
//                       <p className="font-semibold text-gray-800">{new Date(order.createdAt).toLocaleDateString()}</p>
//                     </div>
//                     <div>
//                       <p className="text-gray-600">Items</p>
//                       <p className="font-semibold text-gray-800">{order.items?.length || 0} items</p>
//                     </div>
//                     <div>
//                       <p className="text-gray-600">Total</p>
//                       <p className="font-semibold text-blue-600">${order.totalAmount?.toFixed(2)}</p>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           )}
//         </div>
//       </div>
//     </div>
//   )
// }
import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import apiClient from '../api/client'

export default function Profile() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [orders, setOrders] = useState([])
  const [ordersLoading, setOrdersLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const storedUser = localStorage.getItem('user')
    if (!storedUser) {
      navigate('/login')
      return
    }
    setUser(JSON.parse(storedUser))
    fetchOrders()
  }, [navigate])

  const fetchOrders = async () => {
    setOrdersLoading(true)
    try {
      // ✅ FIX: /orders/my-orders now exists in fixed OrderController
      const response = await apiClient.get('/orders/my-orders')
      setOrders(response.data)
    } catch (err) {
      setError('Failed to load order history')
      setOrders([])
    } finally {
      setOrdersLoading(false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    window.dispatchEvent(new Event('storage'))
    navigate('/login')
  }

  if (!user) return null

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-gray-800 mb-12">My Profile</h1>

        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-6">{error}</div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* User Card */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow p-6 text-center">
              <div className="bg-blue-100 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4">
                <svg className="w-10 h-10 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              {/* ✅ FIX: User model has 'name' not firstName/lastName */}
              <h2 className="text-2xl font-bold text-gray-800 mb-1">{user.name || 'User'}</h2>
              <p className="text-gray-500 mb-2">{user.email}</p>
              <span className="inline-block bg-blue-100 text-blue-700 text-sm font-medium px-3 py-1 rounded-full mb-6">
                {user.role || 'USER'}
              </span>

              <button
                onClick={handleLogout}
                className="w-full bg-red-600 text-white font-semibold py-2 rounded-lg hover:bg-red-700"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Profile Details */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-lg shadow p-6">
              <h3 className="text-2xl font-bold text-gray-800 mb-6">Account Details</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-gray-500 text-sm">Full Name</p>
                  <p className="text-lg font-semibold text-gray-800">{user.name || 'Not provided'}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Email</p>
                  <p className="text-lg font-semibold text-gray-800">{user.email}</p>
                </div>
                <div>
                  <p className="text-gray-500 text-sm">Role</p>
                  <p className="text-lg font-semibold text-gray-800">{user.role || 'USER'}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Order History */}
        <div className="mt-12">
          <h2 className="text-3xl font-bold text-gray-800 mb-6">Order History</h2>

          {ordersLoading ? (
            <div className="text-gray-500 text-center py-8">Loading orders...</div>
          ) : orders.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-12 text-center">
              <p className="text-2xl text-gray-600 mb-6">No orders yet</p>
              <button
                onClick={() => navigate('/products')}
                className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow overflow-hidden">
              {orders.map((order) => (
                <div key={order.id} className="p-6 border-b last:border-b-0 hover:bg-gray-50">
                  <div className="flex justify-between items-center">
                    <div>
                      <p className="text-sm text-gray-500">Order ID</p>
                      <p className="text-lg font-semibold text-gray-800">#{order.id}</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Date</p>
                      <p className="font-semibold text-gray-800">
                        {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm text-gray-500">Total</p>
                      <p className="font-semibold text-blue-600">₹{order.totalAmount?.toFixed(2)}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-gray-500">Status</p>
                      <span className={`inline-block px-3 py-1 rounded-full text-sm font-semibold uppercase
                        ${order.status === 'PAID' ? 'bg-green-100 text-green-700' :
                          order.status === 'FAILED' ? 'bg-red-100 text-red-700' :
                          'bg-blue-100 text-blue-700'}`}>
                        {order.status}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}