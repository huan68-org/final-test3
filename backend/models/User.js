// models/User.js
const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'Vui lòng nhập tên'],
      trim: true,
    },
    email: {
      type: String,
      required: [true, 'Vui lòng nhập email'],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/,
        'Email không hợp lệ',
      ],
    },
    phoneNumber: {
      type: String,
      trim: true,
    },
    address: {
      type: String,
      trim: true,
    },
    identity: {
      type: String,
      trim: true,
      comment: 'Số CMND/CCCD',
    },
    dob: {
      type: Date,
      comment: 'Ngày sinh',
    },
    role: {
      type: String,
      enum: ['STUDENT', 'TEACHER', 'ADMIN'],
      default: 'TEACHER',
    },
    isDeleted: {
      type: Boolean,
      default: false,
    },
    accountId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'Account',
    },
  },
  {
    timestamps: true,
  }
);

// Index để tìm kiếm nhanh
userSchema.index({ email: 1 });
userSchema.index({ isDeleted: 1 });

module.exports = mongoose.model('User', userSchema);
