// export const getUserRole = () => {
//   const token = localStorage.getItem('authToken')
//   if (!token) return null

//   try {
//     const payload = JSON.parse(atob(token.split('.')[1]))
//     return payload.role
//   } catch (e) {
//     return null
//   }
// }
// ✅ Get role from stored user object (set during login)
export const getUserRole = () => {
  try {
    const user = JSON.parse(localStorage.getItem('user') || '{}')
    return user.role || null
  } catch (e) {
    return null
  }
}

// ✅ Get current logged-in user info
export const getUser = () => {
  try {
    return JSON.parse(localStorage.getItem('user') || '{}')
  } catch (e) {
    return {}
  }
}

// ✅ Check if user is logged in
export const isLoggedIn = () => {
  return !!localStorage.getItem('authToken')
}

// ✅ Logout helper
export const logout = () => {
  localStorage.removeItem('authToken')
  localStorage.removeItem('user')
  window.dispatchEvent(new Event('storage'))
}