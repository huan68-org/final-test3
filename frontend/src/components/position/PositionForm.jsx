// src/components/position/PositionForm.jsx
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
} from '@mui/material';
import { toast } from 'react-toastify';
import positionService from '../../services/positionService';

const PositionForm = ({ open, position, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    code: '',
    name: '',
    des: '',
    isActive: true,
  });
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (position) {
      setFormData({
        code: position.code || '',
        name: position.name || '',
        des: position.des || '',
        isActive: position.isActive !== undefined ? position.isActive : true,
      });
    } else {
      setFormData({
        code: '',
        name: '',
        des: '',
        isActive: true,
      });
    }
    setErrors({});
  }, [position, open]);

  const validate = () => {
    const newErrors = {};

    if (!formData.code.trim()) {
      newErrors.code = 'Vui lòng nhập mã vị trí';
    }

    if (!formData.name.trim()) {
      newErrors.name = 'Vui lòng nhập tên vị trí';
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
    // Clear error khi user nhập
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) return;

    setLoading(true);
    try {
      if (position) {
        await positionService.updatePosition(position._id, formData);
        toast.success('Cập nhật vị trí thành công');
      } else {
        await positionService.createPosition(formData);
        toast.success('Tạo vị trí thành công');
      }
      onSuccess();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle>
        {position ? 'Cập nhật Vị trí Công tác' : 'Tạo Vị trí Công tác mới'}
      </DialogTitle>
      <form onSubmit={handleSubmit}>
        <DialogContent>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Mã vị trí"
                name="code"
                value={formData.code}
                onChange={handleChange}
                error={!!errors.code}
                helperText={errors.code}
                required
                disabled={!!position} // Không cho sửa mã khi update
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Tên vị trí"
                name="name"
                value={formData.name}
                onChange={handleChange}
                error={!!errors.name}
                helperText={errors.name}
                required
              />
            </Grid>

            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Mô tả"
                name="des"
                value={formData.des}
                onChange={handleChange}
                multiline
                rows={3}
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
                label="Hoạt động"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={onClose} disabled={loading}>
            Hủy
          </Button>
          <Button type="submit" variant="contained" disabled={loading}>
            {loading ? 'Đang xử lý...' : position ? 'Cập nhật' : 'Tạo mới'}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
};

export default PositionForm;
