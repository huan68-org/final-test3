// src/components/teacher/TeacherForm.jsx
import React, { useState, useEffect } from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  TextField,
  Grid,
  FormControlLabel,
  Switch,
  MenuItem,
  Select,
  FormControl,
  InputLabel,
  Chip,
  Box,
  IconButton,
  Typography,
  Divider,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import DeleteIcon from '@mui/icons-material/Delete';
import { toast } from 'react-toastify';
import teacherService from '../../services/teacherService';
import positionService from '../../services/positionService';
import { DEGREE_TYPES } from '../../utils/constants';
import { formatDateForInput, isValidEmail, isValidPhone } from '../../utils/helpers';

const TeacherForm = ({ open, teacher, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phoneNumber: '',
    address: '',
    identity: '',
    dob: '',
    teacherPositionsId: [],
    degrees: [],
    startDate: '',
    endDate: '',
    isActive: true,
  });
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    fetchPositions();
  }, []);

  useEffect(() => {
    if (teacher) {
      setFormData({
        name: teacher.userId?.name || '',
        email: teacher.userId?.email || '',
        phoneNumber: teacher.userId?.phoneNumber || '',
        address: teacher.userId?.address || '',
        identity: teacher.userId?.identity || '',
        dob: formatDateForInput(teacher.userId?.dob) || '',
        teacherPositionsId: teacher.teacherPositionsId?.map((p) => p._id) || [],
        degrees: teacher.degrees || [],
        startDate: formatDateForInput(teacher.startDate) || '',
        endDate: formatDateForInput(teacher.endDate) || '',
        isActive: teacher.isActive !== undefined ? teacher.isActive : true,
      });
    } else {
      setFormData({
        name: '',
        email: '',
        phoneNumber: '',
        address: '',
        identity: '',
        dob: '',
        teacherPositionsId: [],
        degrees: [],
        startDate: formatDateForInput(new Date()),
        endDate: '',
        isActive: true,
      });
    }
    setErrors({});
  }, [teacher, open]);

  const fetchPositions = async () => {
    try {
      const response = await positionService.getPositions({ isActive: true });
      setPositions(response.data);
    } catch (error) {
      toast.error('Không thể tải danh sách vị trí');
    }
  };

  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập họ tên';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Vui lòng nhập email';
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email không hợp lệ';
    }

    if (formData.phoneNumber && !isValidPhone(formData.phoneNumber)) {
      newErrors.phoneNumber = 'Số điện thoại không hợp lệ';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value, checked, type } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handlePositionChange = (event) => {
    setFormData({
      ...formData,
      teacherPositionsId: event.target.value,
    });
  };

  const handleAddDegree = () => {
    setFormData({
      ...formData,
      degrees: [
        ...formData.degrees,
        {
          type: 'Bachelor',
          school: '',
          major: '',
          year: new Date().getFullYear(),
          isGraduated: true,
        },
      ],
    });
  };

  const handleRemoveDegree = (index) => {
    const newDegrees = formData.degrees.filter((_, i) => i !== index);
    setFormData({ ...formData, degrees: newDegrees });
  };

  const handleDegreeChange = (index, field, value) => {
    const newDegrees = [...formData.degrees];
    newDegrees[index][field] = value;
    setFormData({ ...formData, degrees: newDegrees });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {
      if (teacher) {
        await teacherService.updateTeacher(teacher._id, formData);
        toast.success('Cập nhật giáo viên thành công');
      } else {
        await teacherService.createTeacher(formData);
        toast.success('Tạo giáo viên thành công');
      }
      onSuccess();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>
        {teacher ? 'Cập nhật Giáo viên' : 'Tạo Giáo viên mới'}
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            {/* Thông tin cá nhân */}
            <Grid item xs={12}>
              <Typography variant="subtitle1" fontWeight="bold" color="primary">
                Thông tin cá nhân
              </Typography>
              <Divider sx={{ mt: 1, mb: 2 }} />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Họ tên"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                required
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Email"
                name="email"
                type="email"
                value={formData.email}
                onChange={handleChange}
                error={!!errors.email}
                helperText={errors.email}
                required
                disabled={!!teacher} // Không cho sửa email khi update
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Số điện thoại"
                name="phoneNumber"
                value={formData.phoneNumber}
                onChange={handleChange}
                error={!!errors.phoneNumber}
                helperText={errors.phoneNumber}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Số CCCD"
                name="identity"
                value={formData.identity}
                onChange={handleChange}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Ngày sinh"
                name="dob"
                type="date"
                value={formData.dob}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Địa chỉ"
                name="address"
                value={formData.address}
                onChange={handleChange}
              />
            </Grid>

            {/* Thông tin công tác */}
            <Grid item xs={12}>
              <Typography variant="subtitle1" fontWeight="bold" color="primary" sx={{ mt: 2 }}>
                Thông tin công tác
              </Typography>
              <Divider sx={{ mt: 1, mb: 2 }} />
            </Grid>

            <Grid item xs={12}>
              <FormControl fullWidth>
                <InputLabel>Vị trí công tác</InputLabel>
                <Select
                  multiple
                  name="teacherPositionsId"
                  value={formData.teacherPositionsId}
                  onChange={handlePositionChange}
                  renderValue={(selected) => (
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {selected.map((value) => {
                        const pos = positions.find((p) => p._id === value);
                        return <Chip key={value} label={pos?.name} size="small" />;
                      })}
                    </Box>
                  )}
                >
                  {positions.map((position) => (
                    <MenuItem key={position._id} value={position._id}>
                      {position.name}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Ngày bắt đầu"
                name="startDate"
                type="date"
                value={formData.startDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Ngày kết thúc"
                name="endDate"
                type="date"
                value={formData.endDate}
                onChange={handleChange}
                InputLabelProps={{ shrink: true }}
              />
            </Grid>

            <Grid item xs={12}>
              <FormControlLabel
                control={
                  <Switch
                    checked={formData.isActive}
                    onChange={handleChange}
                    name="isActive"
                    color="primary"
                  />
                }
                label="Đang hoạt động"
              />
            </Grid>

            {/* Bằng cấp */}
            <Grid item xs={12}>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mt: 2 }}>
                <Typography variant="subtitle1" fontWeight="bold" color="primary">
                  Bằng cấp
                </Typography>
                <Button
                  variant="outlined"
                  size="small"
                  startIcon={<AddIcon />}
                  onClick={handleAddDegree}
                >
                  Thêm bằng cấp
                </Button>
              </Box>
              <Divider sx={{ mt: 1, mb: 2 }} />
            </Grid>

            {formData.degrees.map((degree, index) => (
              <Grid item xs={12} key={index}>
                <Paper sx={{ p: 2, backgroundColor: '#f9f9f9' }}>
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 2 }}>
                    <Typography variant="body2" fontWeight="bold">
                      Bằng cấp #{index + 1}
                    </Typography>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleRemoveDegree(index)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </Box>

                  <Grid container spacing={2}>
                    <Grid item xs={12} sm={6}>
                      <FormControl fullWidth size="small">
                        <InputLabel>Loại bằng</InputLabel>
                        <Select
                          value={degree.type}
                          onChange={(e) => handleDegreeChange(index, 'type', e.target.value)}
                          label="Loại bằng"
                        >
                          {DEGREE_TYPES.map((type) => (
                            <MenuItem key={type.value} value={type.value}>
                              {type.label}
                            </MenuItem>
                          ))}
                        </Select>
                      </FormControl>
                    </Grid>

                    <Grid item xs={12} sm={6}>
                      <TextField
                        fullWidth
                        size="small"
                        label="Trường"
                        value={degree.school}
                        onChange={(e) => handleDegreeChange(index, 'school', e.target.value)}
                      />
                                          </Grid>

<Grid item xs={12} sm={6}>
  <TextField
    fullWidth
    size="small"
    label="Chuyên ngành"
    value={degree.major}
    onChange={(e) => handleDegreeChange(index, 'major', e.target.value)}
  />
</Grid>

<Grid item xs={12} sm={6}>
  <TextField
    fullWidth
    size="small"
    label="Năm tốt nghiệp"
    type="number"
    value={degree.year}
    onChange={(e) => handleDegreeChange(index, 'year', parseInt(e.target.value))}
    inputProps={{ min: 1950, max: new Date().getFullYear() }}
  />
</Grid>

<Grid item xs={12}>
  <FormControlLabel
    control={
      <Switch
        checked={degree.isGraduated}
        onChange={(e) =>
          handleDegreeChange(index, 'isGraduated', e.target.checked)
        }
        size="small"
      />
    }
    label="Đã tốt nghiệp"
  />
</Grid>
</Grid>
</Paper>
</Grid>
))}
</Grid>
</DialogContent>
<DialogActions sx={{ px: 3, pb: 2 }}>
<Button onClick={onClose} disabled={loading}>
Hủy
</Button>
<Button type="submit" variant="contained" disabled={loading}>
{loading ? 'Đang xử lý...' : teacher ? 'Cập nhật' : 'Tạo mới'}
</Button>
</DialogActions>
</form>
</Dialog>
);
};

export default TeacherForm;

                    
