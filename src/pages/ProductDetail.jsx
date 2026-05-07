// import { useState, useEffect } from 'react'
// import { useParams, useNavigate } from 'react-router-dom'
// import apiClient from '../api/client'

// export default function ProductDetail() {
//   const { id } = useParams()
//   const navigate = useNavigate()
//   const [product, setProduct] = useState(null)
//   const [loading, setLoading] = useState(true)
//   const [error, setError] = useState('')
//   const [quantity, setQuantity] = useState(1)

//   useEffect(() => {
//     fetchProduct()
//   }, [id])

//   const fetchProduct = async () => {
//     setLoading(true)
//     try {
//       const response = await apiClient.get(`/products/${id}`)
//       setProduct(response.data)
//       setError('')
//     } catch (err) {
//       setError('Failed to load product details')
//     } finally {
//       setLoading(false)
//     }
//   }

//   const handleAddToCart = () => {
//     // Get existing cart from localStorage
//     const cart = JSON.parse(localStorage.getItem('cart') || '[]')
    
//     // Check if product already in cart
//     const existingItem = cart.find(item => item.id === product.id)
    
//     if (existingItem) {
//       existingItem.quantity += quantity
//     } else {
//       cart.push({
//         id: product.id,
//         name: product.name,
//         price: product.price,
//         quantity: quantity
//       })
//     }
    
//     localStorage.setItem('cart', JSON.stringify(cart))
//     navigate('/cart')
//   }

//   if (loading) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-2xl text-gray-600">Loading...</div>
//       </div>
//     )
//   }

//   if (error || !product) {
//     return (
//       <div className="min-h-screen flex items-center justify-center">
//         <div className="text-center">
//           <div className="text-2xl text-red-600 mb-4">{error}</div>
//           <button
//             onClick={() => navigate('/products')}
//             className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
//           >
//             Back to Products
//           </button>
//         </div>
//       </div>
//     )
//   }

//   return (
//     <div className="min-h-screen bg-gray-50 py-12">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <button
//           onClick={() => navigate('/products')}
//           className="mb-6 text-blue-600 hover:text-blue-700 font-medium"
//         >
//           ← Back to Products
//         </button>

//         <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
//           {/* Product Image */}
//           <div className="bg-white rounded-lg shadow p-8">
//             <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center">
//               <svg className="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
//               </svg>
//             </div>
//           </div>

//           {/* Product Details */}
//           <div className="bg-white rounded-lg shadow p-8">
//             <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>
            
//             <div className="mb-6">
//               <span className="text-4xl font-bold text-blue-600">${product.price}</span>
//             </div>

//             <div className="mb-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
//               <p className="text-gray-600 leading-relaxed">{product.description}</p>
//             </div>

//             <div className="mb-6">
//               <h3 className="text-lg font-semibold text-gray-800 mb-2">Stock Status</h3>
//               <p className={`text-lg font-semibold ${product.stock > 0 ? 'text-green-600' : 'text-red-600'}`}>
//                 {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
//               </p>
//             </div>

//             {product.stock > 0 && (
//               <>
//                 <div className="mb-6">
//                   <label className="block text-gray-700 font-medium mb-2">Quantity</label>
//                   <div className="flex items-center space-x-4">
//                     <button
//                       onClick={() => setQuantity(Math.max(1, quantity - 1))}
//                       className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
//                     >
//                       -
//                     </button>
//                     <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
//                     <button
//                       onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
//                       className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300"
//                     >
//                       +
//                     </button>
//                   </div>
//                 </div>

//                 <button
//                   onClick={handleAddToCart}
//                   className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
//                 >
//                   Add to Cart
//                 </button>
//               </>
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   )
// }
import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import apiClient from '../api/client'

export default function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [quantity, setQuantity] = useState(1)
  const [cartMsg, setCartMsg] = useState('')

  useEffect(() => {
    fetchProduct()
  }, [id])

  const fetchProduct = async () => {
    setLoading(true)
    try {
      const response = await apiClient.get(`/products/${id}`)
      setProduct(response.data)
      setError('')
    } catch (err) {
      setError('Failed to load product details')
    } finally {
      setLoading(false)
    }
  }

  // ✅ FIX: Add to cart via backend API (not localStorage)
  const handleAddToCart = async () => {
    try {
      await apiClient.post('/cart', {
        productId: product.id,
        quantity: quantity
      })
      setCartMsg('✓ Added to cart!')
      setTimeout(() => setCartMsg(''), 2500)
    } catch (err) {
      if (err.response?.status === 401) {
        alert('Please login to add items to cart.')
        navigate('/login')
      } else {
        alert(`Error: ${err.response?.data?.error || err.message}`)
      }
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-2xl text-gray-600">Loading...</div>
      </div>
    )
  }

  if (error || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-2xl text-red-600 mb-4">{error}</div>
          <button onClick={() => navigate('/products')} className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700">
            Back to Products
          </button>
        </div>
      </div>
    )
  }

  // ✅ FIX: Use product.quantity (not product.stock — that field doesn't exist in backend)
  const inStock = product.quantity > 0

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <button onClick={() => navigate('/products')} className="mb-6 text-blue-600 hover:text-blue-700 font-medium">
          ← Back to Products
        </button>

        {cartMsg && (
          <div className="mb-4 bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded">
            {cartMsg}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Product Image */}
          <div className="bg-white rounded-lg shadow p-8">
            <div className="bg-gray-200 h-96 rounded-lg flex items-center justify-center overflow-hidden">
              {product.imageUrl ? (
                <img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover" />
              ) : (
                <svg className="w-32 h-32 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              )}
            </div>
          </div>

          {/* Product Details */}
          <div className="bg-white rounded-lg shadow p-8">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">{product.name}</h1>

            <div className="mb-6">
              <span className="text-4xl font-bold text-blue-600">₹{product.price}</span>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Description</h3>
              <p className="text-gray-600 leading-relaxed">{product.description}</p>
            </div>

            <div className="mb-6">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">Stock Status</h3>
              {/* ✅ FIX: product.quantity is correct field */}
              <p className={`text-lg font-semibold ${inStock ? 'text-green-600' : 'text-red-600'}`}>
                {inStock ? `${product.quantity} in stock` : 'Out of stock'}
              </p>
            </div>

            {inStock && (
              <>
                <div className="mb-6">
                  <label className="block text-gray-700 font-medium mb-2">Quantity</label>
                  <div className="flex items-center space-x-4">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 font-bold"
                    >
                      -
                    </button>
                    <span className="text-2xl font-semibold w-12 text-center">{quantity}</span>
                    <button
                      onClick={() => setQuantity(Math.min(product.quantity, quantity + 1))}
                      className="bg-gray-200 px-4 py-2 rounded hover:bg-gray-300 font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition"
                >
                  Add to Cart
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}