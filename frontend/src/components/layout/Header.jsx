// src/components/layout/Header.jsx
import React from 'react';
import { AppBar, Toolbar, Typography, Box } from '@mui/material';
import SchoolIcon from '@mui/icons-material/School';

const Header = () => {
  return (
    <AppBar position="static" sx={{ backgroundColor: '#1976d2' }}>
      <Toolbar>
        <SchoolIcon sx={{ mr: 2 }} />
        <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
          Hệ thống Quản lý Giáo viên
        </Typography>
        <Box>
          <Typography variant="body2">Admin</Typography>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default Header;
