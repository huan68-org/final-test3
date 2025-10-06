// src/services/positionService.js
import api from './api';

const positionService = {
  // Lấy danh sách vị trí
  getPositions: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return await api.get(`/teacher-positions?${queryString}`);
  },

  // Lấy chi tiết vị trí
  getPositionById: async (id) => {
    return await api.get(`/teacher-positions/${id}`);
  },

  // Tạo vị trí mới
  createPosition: async (data) => {
    return await api.post('/teacher-positions', data);
  },

  // Cập nhật vị trí
  updatePosition: async (id, data) => {
    return await api.put(`/teacher-positions/${id}`, data);
  },

  // Xóa vị trí
  deletePosition: async (id) => {
    return await api.delete(`/teacher-positions/${id}`);
  },
};

export default positionService;
