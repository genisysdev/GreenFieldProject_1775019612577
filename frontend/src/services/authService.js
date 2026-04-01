import api from '../api';

const API_URL = '/auth/'; // Base URL for auth-related endpoints

const register = (username, firstName, lastName, email, password) => {
  return api.post(API_URL + 'register', {
    username,
    firstName,
    lastName,
    email,
    password,
  });
};

const login = async (email, password) => {
  const response = await api.post(API_URL + 'login', {
    email,
    password,
  });
  if (response.data.token) {
    localStorage.setItem('user', JSON.stringify(response.data));
  }
  return response.data;
};

const logout = () => {
  localStorage.removeItem('user');
};

const getCurrentUser = () => {
  return JSON.parse(localStorage.getItem('user'));
};

const authService = {
  register,
  login,
  logout,
  getCurrentUser,
};

export default authService;
