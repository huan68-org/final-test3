// src/utils/helpers.js
/**
 * Format date to DD/MM/YYYY
 */
export const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const day = String(d.getDate()).padStart(2, '0');
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const year = d.getFullYear();
    return `${day}/${month}/${year}`;
  };
  
  /**
   * Format date for input type="date"
   */
  export const formatDateForInput = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const day = String(d.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };
  
  /**
   * Get degree type label
   */
  export const getDegreeTypeLabel = (type) => {
    const types = {
      Bachelor: 'Cử nhân',
      Master: 'Thạc sĩ',
      Doctorate: 'Tiến sĩ',
      Other: 'Khác',
    };
    return types[type] || type;
  };
  
  /**
   * Validate email
   */
  export const isValidEmail = (email) => {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(email);
  };
  
  /**
   * Validate phone number
   */
  export const isValidPhone = (phone) => {
    const re = /^[0-9]{10,11}$/;
    return re.test(phone);
  };
  