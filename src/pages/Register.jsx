/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
  FormControlLabel,
  Checkbox,
  Alert
} from '@mui/material';
import { HowToReg } from '@mui/icons-material';
import { login } from '../utils/auth';

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    email: '',
    password: '',
    confirm: '',
    accept: false
  });
  const [error, setError] = useState('');

  const update = (field) => (e) => setForm({ ...form, [field]: e.target.type === 'checkbox' ? e.target.checked : e.target.value });

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!form.accept) return setError('Please accept the Terms & Privacy Policy.');
    if (!form.name || !form.email || !form.password) return setError('All fields are required.');
    if (form.password !== form.confirm) return setError('Passwords do not match.');
    // Fake register then login
    const ok = login(form.email, form.password, true);
    if (ok) navigate('/devsquad');
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', backgroundColor: '#f5f7fb' }}>
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#1976d2' }}>hinfinity | DevSquad</Typography>
            <Typography variant="h6" sx={{ mt: 1 }}>Create your account</Typography>
            <Typography variant="body2" color="text.secondary">Sign up to access the Employee Forms Management System.</Typography>
          </Box>

          {error && <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>}

          <form onSubmit={onSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField label="Full Name" fullWidth required value={form.name} onChange={update('name')} />
              </Grid>
              <Grid item xs={12}>
                <TextField type="email" label="Email Address" fullWidth required value={form.email} onChange={update('email')} />
              </Grid>
              <Grid item xs={12}>
                <TextField type="password" label="Password" fullWidth required value={form.password} onChange={update('password')} />
              </Grid>
              <Grid item xs={12}>
                <TextField type="password" label="Confirm Password" fullWidth required value={form.confirm} onChange={update('confirm')} />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel control={<Checkbox checked={form.accept} onChange={update('accept')} />} label={
                  <Typography variant="body2">I accept the Terms and Privacy Policy</Typography>
                } />
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" fullWidth size="large" variant="contained" startIcon={<HowToReg />}>
                  Create Account
                </Button>
              </Grid>
              <Grid item xs={12} sx={{ textAlign: 'center' }}>
                <Typography variant="body2">
                  Already have an account? <Typography component={Link} to="/login" color="primary" sx={{ textDecoration: 'none' }}>Login</Typography>
                </Typography>
              </Grid>
            </Grid>
          </form>
        </Paper>
      </Container>
    </Box>
  );
};

export default Register;



