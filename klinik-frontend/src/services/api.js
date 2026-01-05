import axios from 'axios';

const API_BASE_URL = 'http://localhost:5059/api'; // Sesuaikan dengan port backend kamu

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Interceptor untuk menambahkan token JWT
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  register: (data) => api.post('/auth/register', data),
  logout: () => localStorage.removeItem('token'),
};

// Booking APIs
export const bookingAPI = {
  create: (data) => api.post('/Bookings', data),
  getAll: () => api.get('/Bookings'),
  getMyBookings: (userId, phone) => api.get(`/Bookings/MyBookings?userId=${userId || ''}&phone=${phone || ''}`),
  getById: (id) => api.get(`/Bookings/${id}`),
  updateStatus: (id, status) => api.put(`/Bookings/${id}/Status`, { status }),
  delete: (id) => api.delete(`/Bookings/${id}`),
};

// Doctor APIs
export const doctorAPI = {
  getAll: () => api.get('/Doctors'),
  getById: (id) => api.get(`/Doctors/${id}`),
  getSchedules: (id) => api.get(`/Doctors/${id}/schedules`),
};

// Medicine APIs
// Medicine APIs
export const medicineAPI = {
  getAll: () => api.get('/Medicines'),
  getById: (id) => api.get(`/Medicines/${id}`),
  create: (data) => api.post('/Medicines', data),
  update: (id, data) => api.put(`/Medicines/${id}`, data),
  delete: (id) => api.delete(`/Medicines/${id}`),
  getLowStock: () => api.get('/Medicines/LowStock'),
};

// Medical Record APIs
export const medicalRecordAPI = {
  getAll: () => api.get('/MedicalRecords'),
  getMyRecords: (userId, phone) => api.get(`/MedicalRecords/MyRecords?userId=${userId || ''}&phone=${phone || ''}`),
  create: (data) => api.post('/MedicalRecords', data),
  getById: (id) => api.get(`/MedicalRecords/${id}`),
  delete: (id) => api.delete(`/MedicalRecords/${id}`),
};

// Purchase APIs
export const purchaseAPI = {
  getAll: () => api.get('/PurchaseOrders'),
  create: (data) => api.post('/PurchaseOrders', data),
  getById: (id) => api.get(`/PurchaseOrders/${id}`),
};

// Sales APIs
export const salesAPI = {
  getAll: () => api.get('/MedicineSales'),
  create: (data) => api.post('/MedicineSales', data),
  getReport: (startDate, endDate) =>
    api.get(`/MedicineSales/report?start=${startDate}&end=${endDate}`),
};

// Services APIs
export const serviceAPI = {
  getAll: () => api.get('/services'),
};

// Payment APIs
export const paymentAPI = {
  getAll: () => api.get('/Payments'),
  getById: (id) => api.get(`/Payments/${id}`),
  create: (data) => api.post('/Payments', data),
  getMyPayments: (userId, phone) => api.get(`/Payments/MyPayments?userId=${userId || ''}&phone=${phone || ''}`),
};

// Supplier APIs
export const supplierAPI = {
  getAll: () => api.get('/suppliers'),
  create: (data) => api.post('/suppliers', data),
};

// User/Patient Management APIs (Admin)
export const userAPI = {
  getPatients: () => api.get('/Users/Patients'),
  createPatient: (data) => api.post('/Users/Patients', data),
};

export default api;