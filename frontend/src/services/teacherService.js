// src/services/teacherService.js
import api from './api';

const teacherService = {
  // Lấy danh sách giáo viên
  getTeachers: async (params = {}) => {
    const queryString = new URLSearchParams(params).toString();
    return await api.get(`/teachers?${queryString}`);
  },

  // Lấy chi tiết giáo viên
  getTeacherById: async (id) => {
    return await api.get(`/teachers/${id}`);
  },

  // Tạo giáo viên mới
  createTeacher: async (data) => {
    return await api.post('/teachers', data);
  },

  // Cập nhật giáo viên
  updateTeacher: async (id, data) => {
    return await api.put(`/teachers/${id}`, data);
  },

  // Xóa giáo viên
  deleteTeacher: async (id) => {
    return await api.delete(`/teachers/${id}`);
  },
};

export default teacherService;
