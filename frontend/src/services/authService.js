import api from './api';

export const authService = {
  signup: async (name, email, password, confirmPassword) => {
    try {
      console.log('authService: Posting to /auth/signup');
      const response = await api.post('/auth/signup', {
        name,
        email,
        password,
        confirmPassword,
      });
      console.log('authService: Signup response:', response.data);
      return response.data;
    } catch (error) {
      console.error('authService: Signup error:', error.response?.data || error);
      throw error;
    }
  },

  login: async (email, password) => {
    const response = await api.post('/auth/login', {
      email,
      password,
    });
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};

export const contactService = {
  createContact: async (formData) => {
    const response = await api.post('/contacts', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  getAllContacts: async () => {
    const response = await api.get('/contacts');
    return response.data;
  },

  getContact: async (id) => {
    const response = await api.get(`/contacts/${id}`);
    return response.data;
  },

  updateContact: async (id, formData) => {
    const response = await api.put(`/contacts/${id}`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  },

  deleteContact: async (id) => {
    const response = await api.delete(`/contacts/${id}`);
    return response.data;
  },
};
