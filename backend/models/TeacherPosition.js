// models/TeacherPosition.js
const mongoose = require('mongoose');

const teacherPositionSchema = new mongoose.Schema(
  {
    code: {
      type: String,
      required: [true, 'Vui lòng nhập mã vị trí'],
      unique: true,
      uppercase: true,
      trim: true,
    },
    name: {
      type: String,
      required: [true, 'Vui lòng nhập tên vị trí'],
      trim: true,
    },
    des: {
      type: String,
      trim: true,
      comment: 'Mô tả vị trí',
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index
teacherPositionSchema.index({ code: 1 });
teacherPositionSchema.index({ isDeleted: 1 });

module.exports = mongoose.model('TeacherPosition', teacherPositionSchema);
