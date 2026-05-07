'use client';
import { useEffect, useState, useMemo, useCallback } from 'react';
import {
  Typography,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TablePagination,
  TextField,
  Box,
  CircularProgress,
  Avatar,
  Chip,
  IconButton,
  Tooltip,
} from '@mui/material';
import VisibilityIcon from '@mui/icons-material/Visibility';
import { useRouter } from 'next/navigation';
import { useUserStore } from '@/store/userStore';
import MainLayout from '@/components/layout/MainLayout';
import React from 'react';

// Using React.memo for TableRow to optimize performance
const UserRow = React.memo(({ user, onView }: { user: any, onView: (id: number) => void }) => (
  <TableRow hover sx={{ '&:last-child td, &:last-child th': { border: 0 } }}>
    <TableCell>
      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
        <Avatar src={user.image} sx={{ width: 32, height: 32 }} />
        <Typography variant="body2" sx={{ fontWeight: 'medium' }}>
          {user.firstName} {user.lastName}
        </Typography>
      </Box>
    </TableCell>
    <TableCell>{user.email}</TableCell>
    <TableCell>
      <Chip 
        label={user.gender} 
        size="small" 
        color={user.gender === 'female' ? 'secondary' : 'primary'} 
        variant="outlined" 
      />
    </TableCell>
    <TableCell>{user.phone}</TableCell>
    <TableCell>{user.company?.name}</TableCell>
    <TableCell align="right">
      <Tooltip title="View Details">
        <IconButton onClick={() => onView(user.id)} color="primary">
          <VisibilityIcon />
        </IconButton>
      </Tooltip>
    </TableCell>
  </TableRow>
));

UserRow.displayName = 'UserRow';

export default function UsersPage() {
  const router = useRouter();
  const { users, total, loading, fetchUsers, searchUsers } = useUserStore();
  
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    // Initial fetch
    fetchUsers(rowsPerPage, page * rowsPerPage);
  }, [page, rowsPerPage, fetchUsers]);

  // Debounced search
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchQuery) {
        searchUsers(searchQuery);
      } else {
        fetchUsers(rowsPerPage, page * rowsPerPage);
      }
    }, 500);
    return () => clearTimeout(timer);
  }, [searchQuery, searchUsers, fetchUsers, rowsPerPage, page]);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  const handleViewUser = useCallback((id: number) => {
    router.push(`/dashboard/users/${id}`);
  }, [router]);

  return (
    <MainLayout>
      <Box sx={{ mb: 4, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexDirection: { xs: 'column', sm: 'row' }, gap: 2 }}>
        <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
          Users
        </Typography>
        <TextField
          placeholder="Search users..."
          variant="outlined"
          size="small"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          sx={{ width: { xs: '100%', sm: 300 }, backgroundColor: 'white' }}
        />
      </Box>

      <TableContainer component={Paper} sx={{ borderRadius: 3, overflow: 'hidden' }}>
        {loading && (
          <Box sx={{ width: '100%', display: 'flex', justifyContent: 'center', p: 4 }}>
            <CircularProgress />
          </Box>
        )}
        <Table sx={{ minWidth: 650 }} aria-label="users table">
          <TableHead sx={{ backgroundColor: '#f1f5f9' }}>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>Name</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Email</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Gender</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Phone</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }}>Company</TableCell>
              <TableCell sx={{ fontWeight: 'bold' }} align="right">Actions</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {!loading && users.map((user) => (
              <UserRow key={user.id} user={user} onView={handleViewUser} />
            ))}
            {!loading && users.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} align="center" sx={{ py: 3 }}>
                  No users found
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
        <TablePagination
          rowsPerPageOptions={[5, 10, 25]}
          component="div"
          count={total}
          rowsPerPage={rowsPerPage}
          page={page}
          onPageChange={handleChangePage}
          onRowsPerPageChange={handleChangeRowsPerPage}
        />
      </TableContainer>
    </MainLayout>
  );
}
