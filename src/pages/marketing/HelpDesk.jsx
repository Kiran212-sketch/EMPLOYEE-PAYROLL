import React from 'react';
import { Container, Box, Typography, Card, CardContent, Button } from '@mui/material';
import TopNav from '../../components/TopNav';

const HelpDesk = () => (
  <Box sx={{ minHeight: '100vh', backgroundColor: '#f7f9fc' }}>
    <TopNav />
    <Box sx={{ background: 'linear-gradient(90deg, #0d6efd 0%, #6f42c1 100%)', color: 'white', py: 6, textAlign: 'center' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>HY Support</Typography>
        <Typography variant="h6" sx={{ opacity: 0.95 }}>Your IT Lifeline</Typography>
      </Container>
    </Box>
    <Container maxWidth="sm" sx={{ py: 6 }}>
      <Card>
        <CardContent>
          <Typography variant="h6" sx={{ fontWeight: 700, mb: 1 }}>Technical Support</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Raise a support ticket for your tech queries.</Typography>
          <Button fullWidth size="large" variant="contained" onClick={() => window.open('mailto:support@hinfinity.in')}>Get Support</Button>
        </CardContent>
      </Card>
    </Container>
  </Box>
);

export default HelpDesk;



