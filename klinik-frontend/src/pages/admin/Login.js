import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Container,
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  InputAdornment,
  IconButton,
  Alert
} from '@mui/material';
import { Visibility, VisibilityOff, Lock, Person, LocalHospital } from '@mui/icons-material';
import { authAPI } from '../../services/api';
import { toast } from 'react-toastify';

const Login = () => {
  const navigate = useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    username: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setError(''); // Clear error on change
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.username || !formData.password) {
      setError('Username dan password harus diisi');
      return;
    }

    setLoading(true);

    try {
      const response = await authAPI.login({
        email: formData.username,
        password: formData.password
      });

      localStorage.setItem('user', JSON.stringify(response.data.user));

      toast.success('Login berhasil!');

      if (response.data.user.role === 'Patient') {
        navigate('/patient/dashboard');
      } else {
        navigate('/admin/dashboard');
      }

    } catch (error) {
      console.error('Login error:', error);
      setError('Username atau password salah. Silakan coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box
      sx={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        bgcolor: '#e3f2fd',
        backgroundImage: 'radial-gradient(#bbdefb 1px, transparent 1px)',
        backgroundSize: '20px 20px'
      }}
    >
      <Container maxWidth="xs">
        <Paper
          elevation={4}
          sx={{
            p: 4,
            borderRadius: 4,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center'
          }}
        >
          {/* Logo / Icon */}
          <Box sx={{ mb: 3 }}>
            <img src="/images/logo.png" alt="Logo" style={{ height: 120, width: 'auto' }} />
          </Box>

          <Typography variant="h5" fontWeight="bold" gutterBottom color="primary.main">
            Portal Klinik
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Silakan login untuk mengakses dashboard
          </Typography>

          {error && (
            <Alert severity="error" sx={{ width: '100%', mb: 2 }}>
              {error}
            </Alert>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} style={{ width: '100%' }}>
            <TextField
              fullWidth
              label="Email"
              name="username"
              type="email"
              value={formData.username}
              onChange={handleChange}
              sx={{ mb: 2.5 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Person color="action" />
                  </InputAdornment>
                )
              }}
            />

            <TextField
              fullWidth
              label="Password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              value={formData.password}
              onChange={handleChange}
              sx={{ mb: 3 }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Lock color="action" />
                  </InputAdornment>
                ),
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      onClick={() => setShowPassword(!showPassword)}
                      edge="end"
                    >
                      {showPassword ? <VisibilityOff /> : <Visibility />}
                    </IconButton>
                  </InputAdornment>
                )
              }}
            />

            <Button
              type="submit"
              fullWidth
              variant="contained"
              size="large"
              disabled={loading}
              sx={{ mb: 2, height: 48, fontSize: 16 }}
            >
              {loading ? 'Sedang Masuk...' : 'Login'}
            </Button>

            <Button
              fullWidth
              variant="text"
              color="inherit"
              onClick={() => navigate('/')}
              sx={{ textTransform: 'none' }}
            >
              Kembali ke Halaman Utama
            </Button>
          </form>
        </Paper>
        <Typography variant="caption" display="block" textAlign="center" sx={{ mt: 3, color: 'text.secondary' }}>
          &copy; {new Date().getFullYear()} Klinik Sehat Admin System
        </Typography>
      </Container>
    </Box >
  );
};

export default Login;