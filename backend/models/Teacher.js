// models/Teacher.js
const mongoose = require('mongoose');

const degreeSchema = new mongoose.Schema({
  type: {
    type: String,
    required: true,
    enum: ['Bachelor', 'Master', 'Doctorate', 'Other'],
    comment: 'Loại bằng cấp',
  },
  school: {
    type: String,
    required: true,
    comment: 'Tên trường',
  },
  major: {
    type: String,
    required: true,
    comment: 'Chuyên ngành',
  },
  year: {
    type: Number,
    required: true,
    min: 1950,
    max: new Date().getFullYear(),
    comment: 'Năm tốt nghiệp',
  },
  isGraduated: {
    type: Boolean,
    default: true,
    comment: 'Đã tốt nghiệp',
  },
});

const teacherSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    code: {
      type: String,
      required: true,
      unique: true,
      length: 10,
      comment: 'Mã giáo viên (10 chữ số)',
    },
    isActive: {
      type: Boolean,
      default: true,
      comment: 'Trạng thái hoạt động',
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    startDate: {
      type: Date,
      default: Date.now,
      comment: 'Ngày bắt đầu công tác',
    },
    endDate: {
      type: Date,
      comment: 'Ngày kết thúc công tác',
    },
    teacherPositionsId: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'TeacherPosition',
      },
    ],
    degrees: [degreeSchema],
  },
  {
    timestamps: true,
  }
);

// Index
teacherSchema.index({ code: 1 });
teacherSchema.index({ userId: 1 });
teacherSchema.index({ isDeleted: 1 });

module.exports = mongoose.model('Teacher', teacherSchema);
