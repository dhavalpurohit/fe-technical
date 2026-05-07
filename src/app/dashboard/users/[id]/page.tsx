'use client';
import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import {
  Box,
  Typography,
  Paper,
  Grid,
  Avatar,
  Divider,
  Button,
  CircularProgress,
  Breadcrumbs,
  Link as MuiLink,
} from '@mui/material';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import EmailIcon from '@mui/icons-material/Email';
import PhoneIcon from '@mui/icons-material/Phone';
import WorkIcon from '@mui/icons-material/Work';
import HomeIcon from '@mui/icons-material/Home';
import PersonIcon from '@mui/icons-material/Person';
import { useUserStore } from '@/store/userStore';
import MainLayout from '@/components/layout/MainLayout';

export default function UserDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const { fetchUserById } = useUserStore();
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadUser = async () => {
      const data = await fetchUserById(id as string);
      setUser(data);
      setLoading(false);
    };
    loadUser();
  }, [id, fetchUserById]);

  if (loading) {
    return (
      <MainLayout>
        <Box sx={{ display: 'flex', justifyContent: 'center', mt: 10 }}>
          <CircularProgress />
        </Box>
      </MainLayout>
    );
  }

  if (!user) {
    return (
      <MainLayout>
        <Typography variant="h5">User not found</Typography>
        <Button startIcon={<ArrowBackIcon />} onClick={() => router.back()}>
          Back to Users
        </Button>
      </MainLayout>
    );
  }

  return (
    <MainLayout>
      <Box sx={{ mb: 4 }}>
        <Breadcrumbs sx={{ mb: 2 }}>
          <MuiLink underline="hover" color="inherit" onClick={() => router.push('/dashboard/users')} sx={{ cursor: 'pointer' }}>
            Users
          </MuiLink>
          <Typography color="text.primary">{user.firstName} {user.lastName}</Typography>
        </Breadcrumbs>
        <Button 
          startIcon={<ArrowBackIcon />} 
          onClick={() => router.push('/dashboard/users')}
          sx={{ mb: 2 }}
        >
          Back to Users
        </Button>
      </Box>

      <Grid container spacing={3}>
        {/* Profile Card */}
        <Grid size={{ xs: 12, md: 4 }}>
          <Paper sx={{ p: 4, display: 'flex', flexDirection: 'column', alignItems: 'center', borderRadius: 4 }}>
            <Avatar 
              src={user.image} 
              sx={{ width: 120, height: 120, mb: 2, border: '4px solid', borderColor: 'primary.light' }} 
            />
            <Typography variant="h5" sx={{ fontWeight: 'bold' }}>
              {user.firstName} {user.lastName}
            </Typography>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              @{user.username}
            </Typography>
            <Box sx={{ mt: 2, width: '100%' }}>
              <Divider sx={{ my: 2 }} />
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                <EmailIcon color="action" fontSize="small" />
                <Typography variant="body2">{user.email}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', mb: 1, gap: 1 }}>
                <PhoneIcon color="action" fontSize="small" />
                <Typography variant="body2">{user.phone}</Typography>
              </Box>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                <PersonIcon color="action" fontSize="small" />
                <Typography variant="body2">{user.gender}, {user.age} years old</Typography>
              </Box>
            </Box>
          </Paper>
        </Grid>

        {/* Details Card */}
        <Grid size={{ xs: 12, md: 8 }}>
          <Paper sx={{ p: 4, borderRadius: 4 }}>
            <Typography variant="h6" sx={{ fontWeight: 'bold' }} gutterBottom>
              Personal Information
            </Typography>
            <Grid container spacing={3} sx={{ mt: 1 }}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary">Birth Date</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{user.birthDate}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary">Blood Group</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{user.bloodGroup}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary">University</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{user.university}</Typography>
              </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
              <WorkIcon color="primary" />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Company Details
              </Typography>
            </Box>
            <Grid container spacing={3}>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary">Company Name</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{user.company?.name}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary">Department</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{user.company?.department}</Typography>
              </Grid>
              <Grid size={{ xs: 12, sm: 6 }}>
                <Typography variant="caption" color="text.secondary">Title</Typography>
                <Typography variant="body1" sx={{ fontWeight: 'medium' }}>{user.company?.title}</Typography>
              </Grid>
            </Grid>

            <Divider sx={{ my: 4 }} />

            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, gap: 1 }}>
              <HomeIcon color="primary" />
              <Typography variant="h6" sx={{ fontWeight: 'bold' }}>
                Address
              </Typography>
            </Box>
            <Typography variant="body1">
              {user.address?.address}, {user.address?.city}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {user.address?.state}, {user.address?.postalCode}
            </Typography>
          </Paper>
        </Grid>
      </Grid>
    </MainLayout>
  );
}
