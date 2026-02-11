import api from './api';

export const loginUser = async (data) => {
  const res = await api.post('/auth/login', data);
  return res.data;  // Returns { token, user }
};

export const registerUser = async (data) => {
  const res = await api.post('/auth/register', data);
  return res.data;
};

export const fetchProfile = async () => {
  const res = await api.get('/auth/profile');
  return res.data;
};
