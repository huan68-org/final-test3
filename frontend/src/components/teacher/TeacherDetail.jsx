// src/components/teacher/TeacherDetail.jsx
import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Chip,
  Divider,
  Button,
  Avatar,
  Card,
  CardContent,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EditIcon from '@mui/icons-material/Edit';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import BadgeIcon from '@mui/icons-material/Badge';
import CakeIcon from '@mui/icons-material/Cake';
import WorkIcon from '@mui/icons-material/Work';
import SchoolIcon from '@mui/icons-material/School';
import { useNavigate, useParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import teacherService from '../../services/teacherService';
import Loading from '../common/Loading';
import { formatDate, getDegreeTypeLabel } from '../../utils/helpers';

const TeacherDetail = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [teacher, setTeacher] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTeacherDetail();
  }, [id]);

  const fetchTeacherDetail = async () => {
    setLoading(true);
    try {
      const response = await teacherService.getTeacherById(id);
      setTeacher(response.data);
    } catch (error) {
      toast.error(error.message);
      navigate('/teachers');
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <Loading />;
  if (!teacher) return null;

  const user = teacher.userId;

  return (
    <Box>
      {/* Header */}
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate('/teachers')}
          variant="outlined"
        >
          Quay lại
        </Button>
        <Button
          startIcon={<EditIcon />}
          variant="contained"
          onClick={() => navigate('/teachers')}
        >
          Chỉnh sửa
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Thông tin cơ bản */}
        <Grid item xs={12} md={4}>
          <Paper sx={{ p: 3, textAlign: 'center' }}>
            <Avatar
              sx={{
                width: 120,
                height: 120,
                margin: '0 auto',
                bgcolor: '#1976d2',
                fontSize: 48,
              }}
            >
              {user?.name?.charAt(0).toUpperCase()}
            </Avatar>
            <Typography variant="h5" fontWeight="bold" sx={{ mt: 2 }}>
              {user?.name}
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Mã GV: {teacher.code}
            </Typography>
            <Chip
              label={teacher.isActive ? 'Đang hoạt động' : 'Ngừng hoạt động'}
              color={teacher.isActive ? 'success' : 'default'}
              sx={{ mb: 2 }}
            />

            <Divider sx={{ my: 2 }} />

            <Box sx={{ textAlign: 'left' }}>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                <EmailIcon color="action" fontSize="small" />
                <Typography variant="body2">{user?.email}</Typography>
              </Box>

              {user?.phoneNumber && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <PhoneIcon color="action" fontSize="small" />
                  <Typography variant="body2">{user.phoneNumber}</Typography>
                </Box>
              )}

              {user?.address && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <LocationOnIcon color="action" fontSize="small" />
                  <Typography variant="body2">{user.address}</Typography>
                </Box>
              )}

              {user?.identity && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                  <BadgeIcon color="action" fontSize="small" />
                  <Typography variant="body2">CCCD: {user.identity}</Typography>
                </Box>
              )}

              {user?.dob && (
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                  <CakeIcon color="action" fontSize="small" />
                  <Typography variant="body2">
                    Ngày sinh: {formatDate(user.dob)}
                  </Typography>
                </Box>
              )}
            </Box>
          </Paper>
        </Grid>

        {/* Thông tin chi tiết */}
        <Grid item xs={12} md={8}>
          {/* Vị trí công tác */}
          <Paper sx={{ p: 3, mb: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <WorkIcon color="primary" />
              <Typography variant="h6" fontWeight="bold">
                Vị trí Công tác
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />

            {teacher.teacherPositionsId && teacher.teacherPositionsId.length > 0 ? (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                {teacher.teacherPositionsId.map((position) => (
                  <Card key={position._id} variant="outlined" sx={{ minWidth: 200 }}>
                    <CardContent>
                      <Typography variant="subtitle1" fontWeight="bold">
                        {position.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Mã: {position.code}
                      </Typography>
                      {position.des && (
                        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                          {position.des}
                        </Typography>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </Box>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Chưa có vị trí công tác
              </Typography>
            )}

            <Grid container spacing={2} sx={{ mt: 2 }}>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">
                  Ngày bắt đầu:
                </Typography>
                <Typography variant="body1" fontWeight="bold">
                  {formatDate(teacher.startDate)}
                </Typography>
              </Grid>
              {teacher.endDate && (
                <Grid item xs={6}>
                  <Typography variant="body2" color="text.secondary">
                    Ngày kết thúc:
                  </Typography>
                  <Typography variant="body1" fontWeight="bold">
                    {formatDate(teacher.endDate)}
                  </Typography>
                </Grid>
              )}
            </Grid>
          </Paper>

          {/* Bằng cấp */}
          <Paper sx={{ p: 3 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
              <SchoolIcon color="primary" />
              <Typography variant="h6" fontWeight="bold">
                Bằng cấp
              </Typography>
            </Box>
            <Divider sx={{ mb: 2 }} />

            {teacher.degrees && teacher.degrees.length > 0 ? (
              <Grid container spacing={2}>
                {teacher.degrees.map((degree, index) => (
                  <Grid item xs={12} key={index}>
                    <Card variant="outlined">
                      <CardContent>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                          <Typography variant="subtitle1" fontWeight="bold" color="primary">
                            {getDegreeTypeLabel(degree.type)}
                          </Typography>
                          <Chip
                            label={degree.isGraduated ? 'Đã tốt nghiệp' : 'Đang học'}
                            color={degree.isGraduated ? 'success' : 'warning'}
                            size="small"
                          />
                        </Box>

                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          <strong>Trường:</strong> {degree.school}
                        </Typography>
                        <Typography variant="body2" sx={{ mb: 0.5 }}>
                          <strong>Chuyên ngành:</strong> {degree.major}
                        </Typography>
                        <Typography variant="body2">
                          <strong>Năm tốt nghiệp:</strong> {degree.year}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            ) : (
              <Typography variant="body2" color="text.secondary">
                Chưa có thông tin bằng cấp
              </Typography>
            )}
          </Paper>

          {/* Thông tin khác */}
          <Paper sx={{ p: 3, mt: 3 }}>
            <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
              Thông tin khác
            </Typography>
            <Divider sx={{ mb: 2 }} />

            <Grid container spacing={2}>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">
                  Ngày tạo:
                </Typography>
                <Typography variant="body1">
                  {formatDate(teacher.createdAt)}
                </Typography>
              </Grid>
              <Grid item xs={6}>
                <Typography variant="body2" color="text.secondary">
                  Cập nhật lần cuối:
                </Typography>
                <Typography variant="body1">
                  {formatDate(teacher.updatedAt)}
                </Typography>
              </Grid>
            </Grid>
          </Paper>
        </Grid>
      </Grid>
    </Box>
  );
};

export default TeacherDetail;
