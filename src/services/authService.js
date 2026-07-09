import { jwtDecode } from 'jwt-decode';
import { apiClient } from '../api/client';
import { endpoints } from '../api/endpoints';

const userFromToken = (token) => {
  const payload = jwtDecode(token);

  if (!payload.email || !payload.role) {
    return null;
  }

  return {
    id: payload.sub ?? payload.userId,
    email: payload.email,
    name: payload.name,
    role: payload.role,
  };
};

export const authService = {
  login: async (payload) => {
    const { data } = await apiClient.post(endpoints.auth.login, payload);
    const decodedUser = data.user ?? userFromToken(data.token);
    const role = data.user?.role ?? data.role ?? decodedUser?.role;

    if (!decodedUser && !data.user) {
      throw new Error('Login response did not include user details.');
    }

    return {
      token: data.token,
      user: {
        ...decodedUser,
        ...data.user,
        email: data.user?.email ?? decodedUser?.email ?? payload.email,
        role: role ?? 'CUSTOMER',
      },
    };
  },
  userFromToken,
};
