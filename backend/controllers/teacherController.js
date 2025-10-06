// controllers/teacherController.js
const Teacher = require('../models/Teacher');
const User = require('../models/User');
const {
  generateUniqueTeacherCode,
  successResponse,
  errorResponse,
} = require('../utils/helpers');

/**
 * @desc    Lấy danh sách giáo viên
 * @route   GET /api/teachers
 * @access  Public
 */
exports.getTeachers = async (req, res, next) => {
  try {
    // Lấy query params
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    // Query options
    const query = { isDeleted: false };

    // Tìm kiếm theo tên (nếu có)
    if (req.query.search) {
      // Tìm user trước
      const users = await User.find({
        name: { $regex: req.query.search, $options: 'i' },
        isDeleted: false,
      }).select('_id');

      const userIds = users.map((user) => user._id);
      query.userId = { $in: userIds };
    }

    // Lọc theo trạng thái (nếu có)
    if (req.query.isActive !== undefined) {
      query.isActive = req.query.isActive === 'true';
    }

    // Đếm tổng số
    const total = await Teacher.countDocuments(query);

    // Lấy danh sách
    const teachers = await Teacher.find(query)
      .populate('userId', 'name email phoneNumber address identity dob')
      .populate('teacherPositionsId', 'name code des')
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    // Format data
    const formattedTeachers = teachers.map((teacher) => ({
      _id: teacher._id,
      code: teacher.code,
      name: teacher.userId?.name || 'N/A',
      email: teacher.userId?.email || 'N/A',
      phoneNumber: teacher.userId?.phoneNumber || 'N/A',
      address: teacher.userId?.address || 'N/A',
      identity: teacher.userId?.identity || 'N/A',
      dob: teacher.userId?.dob || null,
      isActive: teacher.isActive,
      startDate: teacher.startDate,
      endDate: teacher.endDate,
      positions: teacher.teacherPositionsId.map((pos) => ({
        _id: pos._id,
        name: pos.name,
        code: pos.code,
      })),
      degrees: teacher.degrees.map((deg) => ({
        type: deg.type,
        school: deg.school,
        major: deg.major,
        year: deg.year,
        isGraduated: deg.isGraduated,
      })),
      createdAt: teacher.createdAt,
    }));

    // Pagination info
    const pagination = {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
      hasNextPage: page < Math.ceil(total / limit),
      hasPrevPage: page > 1,
    };

    res.status(200).json(successResponse(formattedTeachers, 'Success', pagination));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Lấy thông tin chi tiết 1 giáo viên
 * @route   GET /api/teachers/:id
 * @access  Public
 */
exports.getTeacherById = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id)
      .populate('userId')
      .populate('teacherPositionsId');

    if (!teacher || teacher.isDeleted) {
      return res.status(404).json(errorResponse('Không tìm thấy giáo viên', 404));
    }

    res.status(200).json(successResponse(teacher, 'Success'));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Tạo giáo viên mới
 * @route   POST /api/teachers
 * @access  Public
 */
exports.createTeacher = async (req, res, next) => {
  try {
    const {
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      teacherPositionsId,
      degrees,
      startDate,
      isActive,
    } = req.body;

    // Validate required fields
    if (!name || !email) {
      return res.status(400).json(errorResponse('Vui lòng nhập đầy đủ thông tin bắt buộc', 400));
    }

    // Kiểm tra email đã tồn tại
    const existingUser = await User.findOne({ email, isDeleted: false });
    if (existingUser) {
      return res.status(400).json(errorResponse('Email đã tồn tại trong hệ thống', 400));
    }

    // Tạo User
    const user = await User.create({
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      role: 'TEACHER',
      isDeleted: false,
    });

    // Tạo mã giáo viên unique
    const code = await generateUniqueTeacherCode(Teacher);

    // Tạo Teacher
    const teacher = await Teacher.create({
      userId: user._id,
      code,
      isActive: isActive !== undefined ? isActive : true,
      isDeleted: false,
      startDate: startDate || new Date(),
      teacherPositionsId: teacherPositionsId || [],
      degrees: degrees || [],
    });

    // Populate để trả về đầy đủ thông tin
    const populatedTeacher = await Teacher.findById(teacher._id)
      .populate('userId')
      .populate('teacherPositionsId');

    res.status(201).json(successResponse(populatedTeacher, 'Tạo giáo viên thành công'));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cập nhật thông tin giáo viên
 * @route   PUT /api/teachers/:id
 * @access  Public
 */
exports.updateTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher || teacher.isDeleted) {
      return res.status(404).json(errorResponse('Không tìm thấy giáo viên', 404));
    }

    const {
      name,
      email,
      phoneNumber,
      address,
      identity,
      dob,
      teacherPositionsId,
      degrees,
      startDate,
      endDate,
      isActive,
    } = req.body;

    // Cập nhật User
    if (name || email || phoneNumber || address || identity || dob) {
      const userUpdateData = {};
      if (name) userUpdateData.name = name;
      if (email) {
        // Kiểm tra email mới có trùng không
        const existingUser = await User.findOne({
          email,
          _id: { $ne: teacher.userId },
          isDeleted: false,
        });
        if (existingUser) {
          return res.status(400).json(errorResponse('Email đã tồn tại', 400));
        }
        userUpdateData.email = email;
      }
      if (phoneNumber) userUpdateData.phoneNumber = phoneNumber;
      if (address) userUpdateData.address = address;
      if (identity) userUpdateData.identity = identity;
      if (dob) userUpdateData.dob = dob;

      await User.findByIdAndUpdate(teacher.userId, userUpdateData);
    }

    // Cập nhật Teacher
    const teacherUpdateData = {};
    if (teacherPositionsId) teacherUpdateData.teacherPositionsId = teacherPositionsId;
    if (degrees) teacherUpdateData.degrees = degrees;
    if (startDate) teacherUpdateData.startDate = startDate;
    if (endDate) teacherUpdateData.endDate = endDate;
    if (isActive !== undefined) teacherUpdateData.isActive = isActive;

    const updatedTeacher = await Teacher.findByIdAndUpdate(
      req.params.id,
      teacherUpdateData,
      { new: true, runValidators: true }
    )
      .populate('userId')
      .populate('teacherPositionsId');

    res.status(200).json(successResponse(updatedTeacher, 'Cập nhật thành công'));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Xóa giáo viên (soft delete)
 * @route   DELETE /api/teachers/:id
 * @access  Public
 */
exports.deleteTeacher = async (req, res, next) => {
  try {
    const teacher = await Teacher.findById(req.params.id);

    if (!teacher || teacher.isDeleted) {
      return res.status(404).json(errorResponse('Không tìm thấy giáo viên', 404));
    }

    // Soft delete
    teacher.isDeleted = true;
    await teacher.save();

    // Cũng soft delete user
    await User.findByIdAndUpdate(teacher.userId, { isDeleted: true });

    res.status(200).json(successResponse(null, 'Xóa giáo viên thành công'));
  } catch (error) {
    next(error);
  }
};
