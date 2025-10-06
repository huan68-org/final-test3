// utils/helpers.js

/**
 * Tạo mã giáo viên ngẫu nhiên 10 chữ số
 */
const generateTeacherCode = () => {
    return Math.floor(1000000000 + Math.random() * 9000000000).toString();
  };
  
  /**
   * Kiểm tra mã giáo viên có tồn tại không
   */
  const isCodeExists = async (Model, code) => {
    const exists = await Model.findOne({ code });
    return !!exists;
  };
  
  /**
   * Tạo mã giáo viên unique
   */
  const generateUniqueTeacherCode = async (TeacherModel) => {
    let code;
    let exists = true;
  
    while (exists) {
      code = generateTeacherCode();
      exists = await isCodeExists(TeacherModel, code);
    }
  
    return code;
  };
  
  /**
   * Format response thành công
   */
  const successResponse = (data, message = 'Success', pagination = null) => {
    const response = {
      success: true,
      message,
      data,
    };
  
    if (pagination) {
      response.pagination = pagination;
    }
  
    return response;
  };
  
  /**
   * Format response lỗi
   */
  const errorResponse = (message = 'Error', statusCode = 500) => {
    return {
      success: false,
      message,
      statusCode,
    };
  };
  
  module.exports = {
    generateTeacherCode,
    isCodeExists,
    generateUniqueTeacherCode,
    successResponse,
    errorResponse,
  };
  