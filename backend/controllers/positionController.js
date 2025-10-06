// controllers/positionController.js
const TeacherPosition = require('../models/TeacherPosition');
const { successResponse, errorResponse } = require('../utils/helpers');

/**
 * @desc    Lấy danh sách vị trí công tác
 * @route   GET /api/teacher-positions
 * @access  Public
 */
exports.getPositions = async (req, res, next) => {
  try {
    const query = { isDeleted: false };

    // Lọc theo trạng thái (nếu có)
    if (req.query.isActive !== undefined) {
      query.isActive = req.query.isActive === 'true';
    }

    // Tìm kiếm (nếu có)
    if (req.query.search) {
      query.$or = [
        { name: { $regex: req.query.search, $options: 'i' } },
        { code: { $regex: req.query.search, $options: 'i' } },
      ];
    }

    const positions = await TeacherPosition.find(query).sort({ createdAt: -1 });

    res.status(200).json(successResponse(positions, 'Success'));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Lấy thông tin chi tiết 1 vị trí
 * @route   GET /api/teacher-positions/:id
 * @access  Public
 */
exports.getPositionById = async (req, res, next) => {
  try {
    const position = await TeacherPosition.findById(req.params.id);

    if (!position || position.isDeleted) {
      return res.status(404).json(errorResponse('Không tìm thấy vị trí', 404));
    }

    res.status(200).json(successResponse(position, 'Success'));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Tạo vị trí công tác mới
 * @route   POST /api/teacher-positions
 * @access  Public
 */
exports.createPosition = async (req, res, next) => {
  try {
    const { code, name, des, isActive } = req.body;

    // Validate
    if (!code || !name) {
      return res.status(400).json(errorResponse('Vui lòng nhập đầy đủ thông tin bắt buộc', 400));
    }

    // Kiểm tra code đã tồn tại
    const existingPosition = await TeacherPosition.findOne({
      code: code.toUpperCase(),
      isDeleted: false,
    });

    if (existingPosition) {
      return res.status(400).json(errorResponse('Mã vị trí đã tồn tại', 400));
    }

    // Tạo position
    const position = await TeacherPosition.create({
      code: code.toUpperCase(),
      name,
      des,
      isActive: isActive !== undefined ? isActive : true,
      isDeleted: false,
    });

    res.status(201).json(successResponse(position, 'Tạo vị trí thành công'));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Cập nhật vị trí công tác
 * @route   PUT /api/teacher-positions/:id
 * @access  Public
 */
exports.updatePosition = async (req, res, next) => {
  try {
    const position = await TeacherPosition.findById(req.params.id);

    if (!position || position.isDeleted) {
      return res.status(404).json(errorResponse('Không tìm thấy vị trí', 404));
    }

    const { code, name, des, isActive } = req.body;

    // Nếu update code, kiểm tra trùng
    if (code && code.toUpperCase() !== position.code) {
      const existingPosition = await TeacherPosition.findOne({
        code: code.toUpperCase(),
        _id: { $ne: req.params.id },
        isDeleted: false,
      });

      if (existingPosition) {
        return res.status(400).json(errorResponse('Mã vị trí đã tồn tại', 400));
      }
    }

    // Update
    const updateData = {};
    if (code) updateData.code = code.toUpperCase();
    if (name) updateData.name = name;
    if (des !== undefined) updateData.des = des;
    if (isActive !== undefined) updateData.isActive = isActive;

    const updatedPosition = await TeacherPosition.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.status(200).json(successResponse(updatedPosition, 'Cập nhật thành công'));
  } catch (error) {
    next(error);
  }
};

/**
 * @desc    Xóa vị trí (soft delete)
 * @route   DELETE /api/teacher-positions/:id
 * @access  Public
 */
exports.deletePosition = async (req, res, next) => {
  try {
    const position = await TeacherPosition.findById(req.params.id);

    if (!position || position.isDeleted) {
      return res.status(404).json(errorResponse('Không tìm thấy vị trí', 404));
    }

    position.isDeleted = true;
    await position.save();

    res.status(200).json(successResponse(null, 'Xóa vị trí thành công'));
  } catch (error) {
    next(error);
  }
};
