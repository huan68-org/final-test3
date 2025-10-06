// src/components/common/Pagination.jsx
import React from 'react';
import { Box, Button, Typography } from '@mui/material';
import NavigateBeforeIcon from '@mui/icons-material/NavigateBefore';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';

const Pagination = ({ pagination, onPageChange }) => {
  const { page, totalPages, total } = pagination;

  return (
    <Box
      sx={{
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: 2,
        borderTop: '1px solid #e0e0e0',
      }}
    >
      <Typography variant="body2" color="text.secondary">
        Tổng số: {total} bản ghi
      </Typography>

      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Button
          variant="outlined"
          size="small"
          disabled={page === 1}
          onClick={() => onPageChange(page - 1)}
          startIcon={<NavigateBeforeIcon />}
        >
          Trước
        </Button>

        <Typography variant="body2">
          Trang {page} / {totalPages}
        </Typography>

        <Button
          variant="outlined"
          size="small"
          disabled={page === totalPages}
          onClick={() => onPageChange(page + 1)}
          endIcon={<NavigateNextIcon />}
        >
          Sau
        </Button>
      </Box>
    </Box>
  );
};

export default Pagination;
