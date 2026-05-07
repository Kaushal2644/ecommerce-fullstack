// import { Link } from 'react-router-dom'
// import { useState } from 'react'

// export default function Navigation() {
//   const [isOpen, setIsOpen] = useState(false)
//   const isLoggedIn = localStorage.getItem('authToken') // Check if user is logged in

//   return (
//     <nav className="bg-white shadow-md sticky top-0 z-50">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <Link to="/" className="flex items-center">
//             <span className="text-2xl font-bold text-blue-600">E-Commerce</span>
//           </Link>

//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8">
//             <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
//             <Link to="/products" className="text-gray-700 hover:text-blue-600">Products</Link>
//             <Link to="/cart" className="text-gray-700 hover:text-blue-600">Cart</Link>
            
//             {isLoggedIn ? (
//               <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
//             ) : (
//               <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
//             )}
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-gray-700 hover:text-blue-600"
//             >
//               <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
//                 <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
//               </svg>
//             </button>
//           </div>
//         </div>

//         {/* Mobile Menu */}
//         {isOpen && (
//           <div className="md:hidden pb-4">
//             <Link to="/" className="block py-2 text-gray-700 hover:text-blue-600">Home</Link>
//             <Link to="/products" className="block py-2 text-gray-700 hover:text-blue-600">Products</Link>
//             <Link to="/cart" className="block py-2 text-gray-700 hover:text-blue-600">Cart</Link>
//             {isLoggedIn ? (
//               <Link to="/profile" className="block py-2 text-gray-700 hover:text-blue-600">Profile</Link>
//             ) : (
//               <Link to="/login" className="block py-2 text-gray-700 hover:text-blue-600">Login</Link>
//             )}
//           </div>
//         )}
//       </div>
//     </nav>
//   )
// }
import { Link, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false)
  // ✅ FIX: Use state so navbar re-renders when user logs in/out
  const [isLoggedIn, setIsLoggedIn] = useState(!!localStorage.getItem('authToken'))
  const navigate = useNavigate()

  useEffect(() => {
    // ✅ Listen for storage changes (login/logout from other components)
    const handleStorageChange = () => {
      setIsLoggedIn(!!localStorage.getItem('authToken'))
    }

    window.addEventListener('storage', handleStorageChange)
    return () => window.removeEventListener('storage', handleStorageChange)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('authToken')
    localStorage.removeItem('user')
    setIsLoggedIn(false)
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center">
            <span className="text-2xl font-bold text-blue-600">E-Commerce</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            <Link to="/" className="text-gray-700 hover:text-blue-600">Home</Link>
            <Link to="/products" className="text-gray-700 hover:text-blue-600">Products</Link>
            {isLoggedIn && (
              <Link to="/cart" className="text-gray-700 hover:text-blue-600">Cart</Link>
            )}
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="text-gray-700 hover:text-blue-600">Profile</Link>
                <button
                  onClick={handleLogout}
                  className="bg-red-500 text-white px-4 py-1.5 rounded-lg hover:bg-red-600 text-sm font-medium"
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-700 hover:text-blue-600">Login</Link>
                <Link
                  to="/register"
                  className="bg-blue-600 text-white px-4 py-1.5 rounded-lg hover:bg-blue-700 text-sm font-medium"
                >
                  Register
                </Link>
              </>
            )}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-700 hover:text-blue-600">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden pb-4 space-y-2">
            <Link to="/" className="block py-2 text-gray-700 hover:text-blue-600">Home</Link>
            <Link to="/products" className="block py-2 text-gray-700 hover:text-blue-600">Products</Link>
            {isLoggedIn && (
              <Link to="/cart" className="block py-2 text-gray-700 hover:text-blue-600">Cart</Link>
            )}
            {isLoggedIn ? (
              <>
                <Link to="/profile" className="block py-2 text-gray-700 hover:text-blue-600">Profile</Link>
                <button onClick={handleLogout} className="block py-2 text-red-600 font-medium">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block py-2 text-gray-700 hover:text-blue-600">Login</Link>
                <Link to="/register" className="block py-2 text-gray-700 hover:text-blue-600">Register</Link>
              </>
            )}
          </div>
        )}
      </div>
    </nav>
  )
}