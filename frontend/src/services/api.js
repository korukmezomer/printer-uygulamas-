import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:5190/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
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

// Response interceptor to handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Printer API endpoints
export const printerApi = {
  getAll: () => api.get('/printer'),
  getUnassigned: () => api.get('/printer/unassigned'),
  getById: (id) => api.get(`/printer/${id}`),
  create: (data) => api.post('/printer', data),
  update: (id, data) => api.put(`/printer/${id}`, data),
  delete: (id) => api.delete(`/printer/${id}`),
  getStatistics: () => api.get('/printer/statistics'),
};

// Assignment API endpoints
export const assignmentApi = {
  getAll: () => api.get('/assignment'),
  getById: (id) => api.get(`/assignment/${id}`),
  create: (data) => api.post('/assignment', data),
  update: (id, data) => api.put(`/assignment/${id}`, data),
  delete: (id) => api.delete(`/assignment/${id}`),
  getStatistics: () => api.get('/assignment/statistics'),
};

// Maintenance API endpoints
export const maintenanceApi = {
  getAll: () => api.get('/maintenance'),
  getById: (id) => api.get(`/maintenance/${id}`),
  create: (data) => api.post('/maintenance', data),
  update: (id, data) => api.put(`/maintenance/${id}`, data),
  delete: (id) => api.delete(`/maintenance/${id}`),
  getStatistics: () => api.get('/maintenance/statistics'),
};

// Failure API endpoints
export const failureApi = {
  getAll: () => api.get('/failure'),
  getById: (id) => api.get(`/failure/${id}`),
  create: (data) => api.post('/failure', data),
  update: (id, data) => api.put(`/failure/${id}`, data),
  delete: (id) => api.delete(`/failure/${id}`),
  getStatistics: () => api.get('/failure/statistics'),
};

// TonerUsage API endpoints
export const tonerUsageApi = {
  getAll: () => api.get('/tonerusage'),
  getById: (id) => api.get(`/tonerusage/${id}`),
  create: (data) => api.post('/tonerusage', data),
  update: (id, data) => api.put(`/tonerusage/${id}`, data),
  delete: (id) => api.delete(`/tonerusage/${id}`),
  getStatistics: () => api.get('/tonerusage/statistics'),
};

// SparePart API endpoints
export const sparePartApi = {
  getAll: () => api.get('/sparepart'),
  getById: (id) => api.get(`/sparepart/${id}`),
  create: (data) => api.post('/sparepart', data),
  update: (id, data) => api.put(`/sparepart/${id}`, data),
  delete: (id) => api.delete(`/sparepart/${id}`),
  getStatistics: () => api.get('/sparepart/statistics'),
};

// SparePartUsage API endpoints
export const sparePartUsageApi = {
  getAll: () => api.get('/sparepartusage'),
  getById: (id) => api.get(`/sparepartusage/${id}`),
  create: (data) => api.post('/sparepartusage', data),
  update: (id, data) => api.put(`/sparepartusage/${id}`, data),
  delete: (id) => api.delete(`/sparepartusage/${id}`),
  getStatistics: () => api.get('/sparepartusage/statistics'),
};

// CostAnalysis API endpoints
export const costAnalysisApi = {
  getAll: () => api.get('/costanalysis'),
  getRealTime: () => api.get('/costanalysis/real-time'),
  getById: (id) => api.get(`/costanalysis/${id}`),
  create: (data) => api.post('/costanalysis', data),
  update: (id, data) => api.put(`/costanalysis/${id}`, data),
  delete: (id) => api.delete(`/costanalysis/${id}`),
};

// Warranty API endpoints
export const warrantyApi = {
  getAll: () => api.get('/warranty'),
  getById: (id) => api.get(`/warranty/${id}`),
  create: (data) => api.post('/warranty', data),
  update: (id, data) => api.put(`/warranty/${id}`, data),
  delete: (id) => api.delete(`/warranty/${id}`),
  getStatistics: () => api.get('/warranty/statistics'),
};

// Supplier API endpoints
export const supplierApi = {
  getAll: () => api.get('/supplier'),
  getById: (id) => api.get(`/supplier/${id}`),
  create: (data) => api.post('/supplier', data),
  update: (id, data) => api.put(`/supplier/${id}`, data),
  delete: (id) => api.delete(`/supplier/${id}`),
  getStatistics: () => api.get('/supplier/statistics'),
};

// Department API endpoints
export const departmentApi = {
  getAll: () => api.get('/department'),
  getById: (id) => api.get(`/department/${id}`),
  create: (data) => api.post('/department', data),
  update: (id, data) => api.put(`/department/${id}`, data),
  delete: (id) => api.delete(`/department/${id}`),
  getStatistics: () => api.get('/department/statistics'),
};



// PrinterModel API endpoints
export const printerModelApi = {
  getAll: () => api.get('/printermodel'),
  getById: (id) => api.get(`/printermodel/${id}`),
  getCostAnalysis: (id) => api.get(`/printermodel/${id}/cost-analysis`),
  getCombinedAnalysis: (id) => api.get(`/printermodel/${id}/combined-analysis`),
  create: (data) => api.post('/printermodel', data),
  update: (id, data) => api.put(`/printermodel/${id}`, data),
  delete: (id) => api.delete(`/printermodel/${id}`),
  getStatistics: () => api.get('/printermodel/statistics'),
};

// User API endpoints
export const userApi = {
  getAll: () => api.get('/user'),
  getById: (id) => api.get(`/user/${id}`),
  create: (data) => api.post('/user', data),
  update: (id, data) => api.put(`/user/${id}`, data),
  delete: (id) => api.delete(`/user/${id}`),
  getStatistics: () => api.get('/user/statistics'),
};

export default api; 