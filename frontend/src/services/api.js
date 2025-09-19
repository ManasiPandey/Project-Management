import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001';
const API_VERSION = process.env.REACT_APP_API_VERSION || 'v1';

// Create axios instance with default config
const apiClient = axios.create({
  baseURL: `${API_BASE_URL}/api/${API_VERSION}`,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for authentication
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Dashboard APIs
export const dashboardAPI = {
  // Get overview statistics for all Nagar Nigam
  getOverviewStats: () => apiClient.get('/dashboard/overview'),
  
  // Get recent activities
  getRecentActivities: () => apiClient.get('/dashboard/activities'),
  
  // Get performance metrics
  getPerformanceMetrics: () => apiClient.get('/dashboard/performance'),
};

// Nagar Nigam specific APIs
export const nagarNigamAPI = {
  // Get all Nagar Nigam list
  getAll: () => apiClient.get('/nagar-nigam'),
  
  // Get specific Nagar Nigam details
  getById: (id) => apiClient.get(`/nagar-nigam/${id}`),
  
  // Get Nagar Nigam statistics
  getStats: (id) => apiClient.get(`/nagar-nigam/${id}/stats`),
  
  // Get Nagar Nigam departments
  getDepartments: (id) => apiClient.get(`/nagar-nigam/${id}/departments`),
  
  // Get Nagar Nigam projects
  getProjects: (id) => apiClient.get(`/nagar-nigam/${id}/projects`),
  
  // Get Nagar Nigam budget information
  getBudget: (id) => apiClient.get(`/nagar-nigam/${id}/budget`),
};

// Analytics APIs
export const analyticsAPI = {
  // Get comparative analytics across all Nagar Nigam
  getComparativeAnalytics: () => apiClient.get('/analytics/comparative'),
  
  // Get time-series data
  getTimeSeriesData: (params) => apiClient.get('/analytics/timeseries', { params }),
  
  // Get demographic data
  getDemographicData: () => apiClient.get('/analytics/demographics'),
  
  // Get financial analytics
  getFinancialAnalytics: () => apiClient.get('/analytics/financial'),
  
  // Get service delivery metrics
  getServiceMetrics: () => apiClient.get('/analytics/services'),
  
  // Get custom report data
  getCustomReport: (reportConfig) => apiClient.post('/analytics/custom-report', reportConfig),
};

// GIS and Spatial APIs
export const spatialAPI = {
  // Get spatial boundaries for Nagar Nigam
  getBoundaries: (id) => apiClient.get(`/spatial/boundaries/${id}`),
  
  // Get points of interest
  getPOI: (id, category) => apiClient.get(`/spatial/poi/${id}`, { params: { category } }),
  
  // Get spatial statistics
  getSpatialStats: (id) => apiClient.get(`/spatial/stats/${id}`),
  
  // Get heatmap data
  getHeatmapData: (id, metric) => apiClient.get(`/spatial/heatmap/${id}`, { params: { metric } }),
};

// Infrastructure APIs
export const infrastructureAPI = {
  // Get infrastructure data
  getInfrastructure: (id) => apiClient.get(`/infrastructure/${id}`),
  
  // Get water supply data
  getWaterSupply: (id) => apiClient.get(`/infrastructure/${id}/water`),
  
  // Get electricity data
  getElectricity: (id) => apiClient.get(`/infrastructure/${id}/electricity`),
  
  // Get road network data
  getRoads: (id) => apiClient.get(`/infrastructure/${id}/roads`),
  
  // Get waste management data
  getWasteManagement: (id) => apiClient.get(`/infrastructure/${id}/waste`),
};

// Citizen Services APIs
export const servicesAPI = {
  // Get service requests
  getServiceRequests: (id) => apiClient.get(`/services/${id}/requests`),
  
  // Get service categories
  getServiceCategories: () => apiClient.get('/services/categories'),
  
  // Get service performance
  getServicePerformance: (id) => apiClient.get(`/services/${id}/performance`),
  
  // Create new service request
  createServiceRequest: (data) => apiClient.post('/services/requests', data),
};

// Financial APIs
export const financialAPI = {
  // Get budget data
  getBudgetData: (id) => apiClient.get(`/financial/${id}/budget`),
  
  // Get revenue data
  getRevenueData: (id) => apiClient.get(`/financial/${id}/revenue`),
  
  // Get expenditure data
  getExpenditureData: (id) => apiClient.get(`/financial/${id}/expenditure`),
  
  // Get tax collection data
  getTaxCollection: (id) => apiClient.get(`/financial/${id}/taxes`),
};

// Utility functions
export const apiUtils = {
  // Handle API errors
  handleError: (error) => {
    console.error('API Error:', error);
    
    if (error.response) {
      // Server responded with error status
      return {
        message: error.response.data?.message || 'Server error occurred',
        status: error.response.status,
        data: error.response.data,
      };
    } else if (error.request) {
      // Request was made but no response received
      return {
        message: 'Network error - please check your connection',
        status: 0,
      };
    } else {
      // Something else happened
      return {
        message: error.message || 'An unexpected error occurred',
        status: -1,
      };
    }
  },
  
  // Format API response
  formatResponse: (response) => {
    return {
      data: response.data,
      status: response.status,
      message: response.data?.message || 'Success',
    };
  },
};

export default apiClient;
