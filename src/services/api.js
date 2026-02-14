import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

const getStaff = async () => {
  const response = await apiClient.get('/staff');
  return response.data;
};

const getHotels = async () => {
  const response = await apiClient.get('/hotels');
  return response.data;
};

const createAppointment = async (data) => {
  const formData = new FormData();
  
  formData.append('firstName', data.firstName);
  formData.append('lastName', data.lastName);
  formData.append('email', data.email);
  formData.append('phone', data.phone);
  formData.append('checkInDate', data.checkInDate);
  formData.append('checkOutDate', data.checkOutDate);
  formData.append('roomType', data.roomType);
  formData.append('hotelType', data.hotelType);
  formData.append('specialRequests', data.specialRequests || '');
  
  if (data.image) {
    formData.append('image', data.image);
  }

  const response = await apiClient.post('/appointments', formData, {
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return response.data;
};

export { getStaff, getHotels, createAppointment };
