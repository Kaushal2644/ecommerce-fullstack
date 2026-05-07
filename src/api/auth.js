// import apiClient from './client';

// export const loginUser = async (data) => {
//   return await apiClient.post('/auth/login', data);
// };
import apiClient from './client';

// ✅ Login - returns {token, role, email, name}
export const loginUser = async (data) => {
  return await apiClient.post('/auth/login', data);
};

// ✅ Register - sends name, email, password
export const registerUser = async (data) => {
  return await apiClient.post('/auth/register', data);
};