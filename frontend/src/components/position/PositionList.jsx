// src/components/position/PositionList.jsx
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
} from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import EditIcon from '@mui/icons-material/Edit';
import DeleteIcon from '@mui/icons-material/Delete';
import SearchIcon from '@mui/icons-material/Search';
import { toast } from 'react-toastify';
import positionService from '../../services/positionService';
import PositionForm from './PositionForm';
import ConfirmDialog from '../common/ConfirmDialog';
import Loading from '../common/Loading';

const PositionList = () => {
  const [positions, setPositions] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openForm, setOpenForm] = useState(false);
  const [selectedPosition, setSelectedPosition] = useState(null);
  const [openConfirm, setOpenConfirm] = useState(false);
  const [deleteId, setDeleteId] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    fetchPositions();
  }, []);

  const fetchPositions = async (search = '') => {
    setLoading(true);
    try {
      const params = search ? { search } : {};
      const response = await positionService.getPositions(params);
      setPositions(response.data);
    } catch (error) {
      toast.error(error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = () => {
    fetchPositions(searchTerm);
  };

  const handleAdd = () => {
    setSelectedPosition(null);
    setOpenForm(true);
  };

  const handleEdit = (position) => {
    setSelectedPosition(position);
    setOpenForm(true);
  };

  const handleDelete = (id) => {
    setDeleteId(id);
    setOpenConfirm(true);
  };

  const confirmDelete = async () => {
    try {
      await positionService.deletePosition(deleteId);
      toast.success('Xóa vị trí thành công');
      fetchPositions();
    } catch (error) {
      toast.error(error.message);
    } finally {
      setOpenConfirm(false);
      setDeleteId(null);
    }
  };

  const handleFormSuccess = () => {
    setOpenForm(false);
    setSelectedPosition(null);
    fetchPositions();
  };

  if (loading) return <Loading />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" fontWeight="bold">
          Danh sách Vị trí Công tác
        </Typography>
        <Button variant="contained" startIcon={<AddIcon />} onClick={handleAdd}>
          Thêm vị trí
        </Button>
      </Box>

      <Paper sx={{ mb: 2, p: 2 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="Tìm kiếm theo tên hoặc mã vị trí..."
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
              <TableCell><strong>Mã</strong></TableCell>
              <TableCell><strong>Tên vị trí</strong></TableCell>
              <TableCell><strong>Mô tả</strong></TableCell>
              <TableCell><strong>Trạng thái</strong></TableCell>
              <TableCell align="center"><strong>Thao tác</strong></TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {positions.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Typography variant="body2" color="text.secondary">
                    Không có dữ liệu
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              positions.map((position, index) => (
                <TableRow key={position._id} hover>
                  <TableCell>{index + 1}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="bold">
                      {position.code}
                    </Typography>
                  </TableCell>
                  <TableCell>{position.name}</TableCell>
                  <TableCell>
                    <Typography variant="body2" color="text.secondary">
                      {position.des || 'N/A'}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={position.isActive ? 'Hoạt động' : 'Ngừng'}
                      color={position.isActive ? 'success' : 'default'}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <IconButton
                      size="small"
                      color="primary"
                      onClick={() => handleEdit(position)}
                    >
                      <EditIcon fontSize="small" />
                    </IconButton>
                    <IconButton
                      size="small"
                      color="error"
                      onClick={() => handleDelete(position._id)}
                    >
                      <DeleteIcon fontSize="small" />
                    </IconButton>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Form Dialog */}
      <PositionForm
        open={openForm}
        position={selectedPosition}
        onClose={() => {
          setOpenForm(false);
          setSelectedPosition(null);
        }}
        onSuccess={handleFormSuccess}
      />

      {/* Confirm Delete Dialog */}
      <ConfirmDialog
        open={openConfirm}
        title="Xác nhận xóa"
        message="Bạn có chắc chắn muốn xóa vị trí này?"
        onConfirm={confirmDelete}
        onCancel={() => {
          setOpenConfirm(false);
          setDeleteId(null);
        }}
      />
    </Box>
  );
};

export default PositionList;

