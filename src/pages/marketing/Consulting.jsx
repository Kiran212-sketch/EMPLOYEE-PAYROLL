import React from 'react';
import { Container, Box, Typography, Grid, Card, CardContent } from '@mui/material';
import TopNav from '../../components/TopNav';

const Consulting = () => (
  <Box sx={{ minHeight: '100vh', backgroundColor: '#f7f9fc' }}>
    <TopNav />
    <Box sx={{ background: 'linear-gradient(90deg, #0d6efd 0%, #6f42c1 100%)', color: 'white', py: 6, textAlign: 'center' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>Tailored Consulting Services</Typography>
        <Typography variant="h6" sx={{ opacity: 0.95 }}>Unlock your business potential</Typography>
      </Container>
    </Box>
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Grid container spacing={3}>
        {['Strategy & Roadmaps', 'UX & Conversion', 'SEO & Performance'].map((t, i) => (
          <Grid item xs={12} md={4} key={i}>
            <Card>
              <CardContent>
                <Typography variant="h6" sx={{ fontWeight: 700 }}>{t}</Typography>
                <Typography variant="body2" color="text.secondary">Customized guidance to reach measurable outcomes.</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Container>
  </Box>
);

export default Consulting;



