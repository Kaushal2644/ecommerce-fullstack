// import { useState, useEffect } from 'react'
// import { useParams, Link } from 'react-router-dom'
// import apiClient from '../api/client'

// export default function OrderConfirmation() {
//   const { orderId } = useParams()
//   const [order, setOrder] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')

//   useEffect(() => {
//     fetchOrder()
//   }, [orderId])

//   const fetchOrder = async () => {
//     setLoading(true)
//     try {
//       const response = await apiClient.get(`/orders/${orderId}`)
//       setOrder(response.data)
//       setError('')
//     } catch (err) {
//       setError('Failed to load order details')
//     } finally {
//       setLoading(false)
//     }
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-2xl text-gray-600">Loading...</div>
//       </div>
//     )
//   }

//   if (error || !order) {
//     return (
//       <div className="min-h-screen flex items-center justify-center bg-gray-50">
//         <div className="text-center">
//           <div className="text-2xl text-red-600 mb-4">{error}</div>
//           <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
//             Back to Shopping
//           </Link>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-12">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         {/* Success Message */}
//         <div className="bg-green-50 border-2 border-green-400 rounded-lg p-8 mb-12 text-center">
//           <div className="flex justify-center mb-4">
//             <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
//             </svg>
//           </div>
//           <h1 className="text-4xl font-bold text-green-700 mb-2">Order Confirmed!</h1>
//           <p className="text-green-600 text-lg">Thank you for your purchase. Your order has been placed successfully.</p>
//         </div>

//         {/* Order Details */}
//         <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
//           {/* Order Information */}
//           <div className="bg-white rounded-lg shadow p-6">
//             <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Information</h2>
//             <div className="space-y-4">
//               <div>
//                 <p className="text-gray-600">Order ID</p>
//                 <p className="text-lg font-semibold text-gray-800">{order.id}</p>
//               </div>
//               <div>
//                 <p className="text-gray-600">Order Date</p>
//                 <p className="text-lg font-semibold text-gray-800">
//                   {new Date(order.createdAt).toLocaleDateString()}
//                 </p>
//               </div>
//               <div>
//                 <p className="text-gray-600">Status</p>
//                 <p className="text-lg font-semibold text-blue-600 uppercase">{order.status}</p>
//               </div>
//               <div>
//                 <p className="text-gray-600">Estimated Delivery</p>
//                 <p className="text-lg font-semibold text-gray-800">5-7 Business Days</p>
//               </div>
//             </div>
//           </div>

//           {/* Shipping Details */}
//           <div className="bg-white rounded-lg shadow p-6">
//             <h2 className="text-2xl font-bold text-gray-800 mb-6">Shipping Address</h2>
//             <div className="text-gray-700 space-y-2">
//               <p className="font-semibold">{order.shippingAddress?.firstName} {order.shippingAddress?.lastName}</p>
//               <p>{order.shippingAddress?.address}</p>
//               <p>{order.shippingAddress?.city}, {order.shippingAddress?.state} {order.shippingAddress?.zipCode}</p>
//               <p className="mt-4 pt-4 border-t">Email: {order.shippingAddress?.email}</p>
//               <p>Phone: {order.shippingAddress?.phone}</p>
//             </div>
//           </div>
//         </div>

//         {/* Order Items */}
//         <div className="bg-white rounded-lg shadow p-6 mb-12">
//           <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Items</h2>
//           <div className="space-y-4">
//             {order.items && order.items.map((item, index) => (
//               <div key={index} className="flex justify-between items-center py-4 border-b last:border-b-0">
//                 <div>
//                   <p className="font-semibold text-gray-800">{item.name}</p>
//                   <p className="text-gray-600">Quantity: {item.quantity}</p>
//                 </div>
//                 <p className="text-lg font-bold text-blue-600">${item.price * item.quantity}</p>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Total */}
//         <div className="bg-white rounded-lg shadow p-6 mb-12">
//           <div className="space-y-4">
//             <div className="flex justify-between text-gray-600">
//               <span>Subtotal</span>
//               <span>${order.subtotal?.toFixed(2)}</span>
//             </div>
//             <div className="flex justify-between text-gray-600">
//               <span>Tax</span>
//               <span>${order.tax?.toFixed(2)}</span>
//             </div>
//             <div className="flex justify-between text-gray-600">
//               <span>Shipping</span>
//               <span>${order.shipping?.toFixed(2) || 'FREE'}</span>
//             </div>
//             <hr className="my-4" />
//             <div className="flex justify-between text-2xl font-bold text-gray-800">
//               <span>Total</span>
//               <span>${order.totalAmount?.toFixed(2)}</span>
//             </div>
//           </div>
//         </div>

//         {/* Actions */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center">
//           <Link
//             to="/products"
//             className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 text-center"
//           >
//             Continue Shopping
//           </Link>
//           <Link
//             to="/profile"
//             className="bg-gray-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-gray-700 text-center"
//           >
//             View My Orders
//           </Link>
//         </div>

//         {/* Tracking Info */}
//         <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-12 rounded">
//           <p className="text-gray-700 mb-2">
//             <strong>Tracking Information:</strong> You will receive an email shortly with your tracking information. You can track your order status anytime by visiting your profile.
//           </p>
//         </div>
//       </div>
//     </div>
//   )
// }
import { useState, useEffect } from 'react'
import { useParams, Link } from 'react-router-dom'
import apiClient from '../api/client'

export default function OrderConfirmation() {
  const { orderId } = useParams()
  const [order, setOrder] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    fetchOrder()
  }, [orderId])

  const fetchOrder = async () => {
    setLoading(true)
    try {
      // ✅ FIX: This endpoint now exists in the fixed OrderController
      const response = await apiClient.get(`/orders/${orderId}`)
      setOrder(response.data)
      setError('')
    } catch (err) {
      setError('Failed to load order details')
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-2xl text-gray-600">Loading order...</div>
      </div>
    )
  }

  if (error || !order) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <div className="text-2xl text-red-600 mb-4">{error || 'Order not found'}</div>
          <Link to="/products" className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Back to Shopping
          </Link>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Success Banner */}
        <div className="bg-green-50 border-2 border-green-400 rounded-lg p-8 mb-12 text-center">
          <div className="flex justify-center mb-4">
            <svg className="w-16 h-16 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h1 className="text-4xl font-bold text-green-700 mb-2">Order Confirmed!</h1>
          <p className="text-green-600 text-lg">Thank you for your purchase. Your order has been placed successfully.</p>
        </div>

        {/* Order Info */}
        <div className="bg-white rounded-lg shadow p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Order Details</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <p className="text-gray-500 text-sm">Order ID</p>
              <p className="text-lg font-semibold text-gray-800">#{order.id}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Status</p>
              <p className="text-lg font-semibold text-blue-600 uppercase">{order.status}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Total Amount</p>
              <p className="text-lg font-semibold text-gray-800">₹{order.totalAmount?.toFixed(2)}</p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Order Date</p>
              <p className="text-lg font-semibold text-gray-800">
                {/* ✅ FIX: use createdAt (fixed field name in Orders.java) */}
                {order.createdAt ? new Date(order.createdAt).toLocaleDateString() : 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-gray-500 text-sm">Estimated Delivery</p>
              <p className="text-lg font-semibold text-gray-800">5-7 Business Days</p>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/products"
            className="bg-blue-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-blue-700 text-center"
          >
            Continue Shopping
          </Link>
          <Link
            to="/profile"
            className="bg-gray-600 text-white font-semibold px-8 py-3 rounded-lg hover:bg-gray-700 text-center"
          >
            View My Orders
          </Link>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-6 mt-8 rounded">
          <p className="text-gray-700">
            <strong>Note:</strong> You can track your order status anytime from your Profile page.
          </p>
        </div>
      </div>
    </div>
  )
}