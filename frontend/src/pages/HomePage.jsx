// src/pages/HomePage.jsx
import React from 'react';
import { Box, Paper, Typography, Grid, Card, CardContent } from '@mui/material';
import PeopleIcon from '@mui/icons-material/People';
import WorkIcon from '@mui/icons-material/Work';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import { useNavigate } from 'react-router-dom';

const HomePage = () => {
  const navigate = useNavigate();

  const stats = [
    {
      title: 'Tổng số Giáo viên',
      value: '0',
      icon: <PeopleIcon sx={{ fontSize: 48 }} />,
      color: '#1976d2',
      path: '/teachers',
    },
    {
      title: 'Vị trí Công tác',
      value: '0',
      icon: <WorkIcon sx={{ fontSize: 48 }} />,
      color: '#2e7d32',
      path: '/positions',
    },
    {
      title: 'Đang hoạt động',
      value: '0',
      icon: <TrendingUpIcon sx={{ fontSize: 48 }} />,
      color: '#ed6c02',
      path: '/teachers',
    },
  ];

  return (
    <Box>
      <Typography variant="h4" fontWeight="bold" sx={{ mb: 4 }}>
        Trang chủ
      </Typography>

      <Grid container spacing={3}>
        {stats.map((stat, index) => (
          <Grid item xs={12} sm={6} md={4} key={index}>
            <Card
              sx={{
                cursor: 'pointer',
                transition: 'all 0.3s',
                '&:hover': {
                  transform: 'translateY(-5px)',
                  boxShadow: 4,
                },
              }}
              onClick={() => navigate(stat.path)}
            >
              <CardContent>
                <Box
                  sx={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                  }}
                >
                  <Box>
                    <Typography variant="h4" fontWeight="bold" color={stat.color}>
                      {stat.value}
                    </Typography>
                    <Typography variant="body1" color="text.secondary" sx={{ mt: 1 }}>
                      {stat.title}
                    </Typography>
                  </Box>
                  <Box sx={{ color: stat.color, opacity: 0.3 }}>{stat.icon}</Box>
                </Box>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      <Paper sx={{ p: 3, mt: 4 }}>
        <Typography variant="h6" fontWeight="bold" sx={{ mb: 2 }}>
          Chào mừng đến với Hệ thống Quản lý Giáo viên
        </Typography>
        <Typography variant="body1" color="text.secondary">
          Hệ thống giúp bạn quản lý thông tin giáo viên, vị trí công tác, bằng cấp và nhiều
          thông tin khác một cách dễ dàng và hiệu quả.
        </Typography>
      </Paper>
    </Box>
  );
};

export default HomePage;
