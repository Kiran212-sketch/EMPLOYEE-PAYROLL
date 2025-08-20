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
import { Login as LoginIcon } from '@mui/icons-material';
import { login, hasAcceptedCookies, acceptCookies } from '../utils/auth';

const Login = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [remember, setRemember] = useState(true);
  const [error, setError] = useState('');
  const [cookiesAccepted, setCookiesAccepted] = useState(hasAcceptedCookies());

  const onSubmit = (e) => {
    e.preventDefault();
    setError('');
    const ok = login(email.trim(), password.trim(), remember);
    if (ok) {
      navigate('/devsquad');
    } else {
      setError('Please enter a valid email and password.');
    }
  };

  const handleAcceptCookies = () => {
    acceptCookies();
    setCookiesAccepted(true);
  };

  return (
    <Box sx={{ minHeight: '100vh', display: 'flex', alignItems: 'center', backgroundColor: '#f5f7fb' }}>
      <Container maxWidth="sm">
        <Paper elevation={4} sx={{ p: 4, borderRadius: 3 }}>
          <Box sx={{ textAlign: 'center', mb: 3 }}>
            <Typography variant="h4" sx={{ fontWeight: 700, color: '#1976d2' }}>hinfinity | DevSquad</Typography>
            <Typography variant="h6" sx={{ mt: 1 }}>Welcome</Typography>
            <Typography variant="body2" color="text.secondary">Please enter your details to access your account.</Typography>
          </Box>

          {error && (
            <Alert severity="error" sx={{ mb: 2 }}>{error}</Alert>
          )}

          <form onSubmit={onSubmit}>
            <Grid container spacing={2}>
              <Grid item xs={12}>
                <TextField
                  type="email"
                  label="Email Address"
                  fullWidth
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  type="password"
                  label="Password"
                  fullWidth
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </Grid>
              <Grid item xs={12}>
                <FormControlLabel
                  control={<Checkbox checked={remember} onChange={(e) => setRemember(e.target.checked)} />}
                  label="Remember Me"
                />
                <Box sx={{ float: 'right' }}>
                  <Typography component={Link} to="#" variant="body2" color="primary" sx={{ textDecoration: 'none' }}>
                    Lost your password?
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12}>
                <Button type="submit" fullWidth size="large" variant="contained" startIcon={<LoginIcon />}>
                  Login
                </Button>
              </Grid>
              <Grid item xs={12} sx={{ textAlign: 'center' }}>
                <Typography variant="body2">
                  Not a member yet? <Typography component={Link} to="/register" color="primary" sx={{ textDecoration: 'none' }}>Register now.</Typography>
                </Typography>
              </Grid>
            </Grid>
          </form>

          {!cookiesAccepted && (
            <Box sx={{ display: 'flex', gap: 2, justifyContent: 'flex-end', mt: 3 }}>
              <Button variant="outlined" color="inherit">Decline</Button>
              <Button variant="contained" onClick={handleAcceptCookies}>Accept</Button>
            </Box>
          )}
        </Paper>
      </Container>
    </Box>
  );
};

export default Login;



