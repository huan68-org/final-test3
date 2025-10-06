// src/components/teacher/TeacherList.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  IconButton,
  Typography,
  TextField,
  InputAdornment,
  Avatar,
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import VisibilityIcon from '@mui/icons-material/Visibility';
import SearchIcon from '@mui/icons-material/Search';
import { toast } from 'react-toastify';
import { useNavigate } from 'react-router-dom';
import teacherService from '../../services/teacherService';
import TeacherForm from './TeacherForm';
import ConfirmDialog from '../common/ConfirmDialog';
import Pagination from '../common/Pagination';
import Loading from '../common/Loading';
import { formatDate } from '../../utils/helpers';

const TeacherList = () => {
  const navigate = useNavigate();
  const [teachers, setTeachers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [selectedTeacher, setSelectedTeacher] = useState(null);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [pagination, setPagination] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 0,
  });

  useEffect(() => {
    fetchTeachers();
  }, [pagination.page]);

  const fetchTeachers = async (search = '') => {
    setLoading(true);
    try {
      const params = {
        page: pagination.page,
        limit: pagination.limit,
      };
      if (search) params.search = search;

      const response = await teacherService.getTeachers(params);
      setTeachers(response.data);
      setPagination(response.pagination);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    setPagination({ ...pagination, page: 1 });
    fetchTeachers(searchTerm);
  };

  const handlePageChange = (newPage) => {
    setPagination({ ...pagination, page: newPage });
  };

  const handleAdd = () => {
    setSelectedTeacher(null);
    setOpenForm(true);
  };

  const handleEdit = async (teacher) => {
    try {
      const response = await teacherService.getTeacherById(teacher._id);
      setSelectedTeacher(response.data);
      setOpenForm(true);
    } catch (error) {
      toast.error(error.message);
    }
  };

  const handleView = (id) => {
    navigate(`/teachers/${id}`);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setOpenConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await teacherService.deleteTeacher(deleteId);
      toast.success('Xóa giáo viên thành công');
      fetchTeachers();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setOpenConfirm(false);
      setDeleteId(null);
    }
  };

  const handleFormSuccess = () => {
    setOpenForm(false);
    setSelectedTeacher(null);
    fetchTeachers();
  };

  if (loading) return <Loading />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">
          Danh sách Giáo viên
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd}>
          Thêm giáo viên
        </Button>
      </Box>

      <Paper sx={{ mb: 2, p: 2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Tìm kiếm theo tên giáo viên..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon />
              </InputAdornment>
            ),
            endAdornment: (
              <Button variant="contained" size="small" onClick={handleSearch}>
                Tìm kiếm
              </Button>
            ),
          }}
        />
      </Paper>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ backgroundColor: '#f5f5f5' }}>
              <TableCell><strong>STT</strong></TableCell>
              <TableCell><strong>Mã GV</strong></TableCell>
              <TableCell><strong>Họ tên</strong></TableCell>
              <TableCell><strong>Email</strong></TableCell>
              <TableCell><strong>SĐT</strong></TableCell>
              <TableCell><strong>Địa chỉ</strong></TableCell>
              <TableCell><strong>Vị trí</strong></TableCell>
              <TableCell><strong>Trạng thái</strong></TableCell>
              <TableCell align="center"><strong>Thao tác</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {teachers.length === 0 ? (
              <TableRow>
                <TableCell colSpan={9} align="center">
                  <Typography variant="body2" color="text.secondary">
                    Không có dữ liệu
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              teachers.map((teacher, index) => (
                <TableRow key={teacher._id} hover>
                  <TableCell>
                    {(pagination.page - 1) * pagination.limit + index + 1}
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold" color="primary">
                      {teacher.code}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      <Avatar sx={{ width: 32, height: 32, bgcolor: '#1976d2' }}>
                        {teacher.name?.charAt(0).toUpperCase()}
                      </Avatar>
                      <Typography variant="body2">{teacher.name}</Typography>
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{teacher.email}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2">{teacher.phoneNumber || 'N/A'}</Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" noWrap sx={{ maxWidth: 150 }}>
                      {teacher.address || 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                      {teacher.positions?.map((pos) => (
                        <Chip
                          key={pos._id}
                          label={pos.name}
                          size="small"
                          variant="outlined"
                        />
                      ))}
                    </Box>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={teacher.isActive ? 'Hoạt động' : 'Ngừng'}
                      color={teacher.isActive ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      color="info"
                      onClick={() => handleView(teacher._id)}
                      title="Xem chi tiết"
                    >
                      <VisibilityIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleEdit(teacher)}
                      title="Chỉnh sửa"
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(teacher._id)}
                      title="Xóa"
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {teachers.length > 0 && (
          <Pagination pagination={pagination} onPageChange={handlePageChange} />
        )}
      </TableContainer>

      {/* Form Dialog */}
      <TeacherForm
        open={openForm}
        teacher={selectedTeacher}
        onClose={() => {
          setOpenForm(false);
          setSelectedTeacher(null);
        }}
        onSuccess={handleFormSuccess}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        open={openConfirm}
        title="Xác nhận xóa"
        message="Bạn có chắc chắn muốn xóa giáo viên này?"
        onConfirm={confirmDelete}
        onCancel={() => {
          setOpenConfirm(false);
          setDeleteId(null);
        }}
      />
    </Box>
  );
};

export default TeacherList;
