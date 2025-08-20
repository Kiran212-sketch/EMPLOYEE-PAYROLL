import React from 'react';
import { Container, Box, Typography, Grid, Card, CardContent, Button } from '@mui/material';
import TopNav from '../../components/TopNav';

const Overview = () => {
  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f7f9fc' }}>
      <TopNav />
      <Box sx={{
        background: 'linear-gradient(90deg, #0d6efd 0%, #6f42c1 100%)',
        color: 'white',
        py: 6,
        textAlign: 'center'
      }}>
        <Container maxWidth="lg">
          <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>Expert Maintenance Care Plan Services</Typography>
          <Typography variant="h6" sx={{ opacity: 0.95 }}>Keep your websites and applications fast, secure, and up-to-date.</Typography>
        </Container>
      </Box>

      <Container maxWidth="lg" sx={{ py: 6 }}>
        <Grid container spacing={3}>
          {[{
            title: 'HY Support',
            subtitle: 'What we do',
            desc: 'We offer tailored maintenance care plans for Websites and Web Applications.'
          }, {
            title: 'Who we serve',
            subtitle: 'Regions',
            desc: 'Customers across the US, UK, Saudi Arabia, Malaysia and India.'
          }, {
            title: 'What you get',
            subtitle: 'Value',
            desc: 'Dedicated engineers focused on reliability, security and performance.'
          }].map((item, i) => (
            <Grid item xs={12} md={4} key={i}>
              <Card elevation={2}>
                <CardContent>
                  <Box component="img" src={process.env.PUBLIC_URL + `/logo${(i%3)+1}.png`} alt="illustration" sx={{ width: 64, height: 64, mb: 2 }} />
                  <Typography variant="h6" sx={{ fontWeight: 700 }}>{item.title}</Typography>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>{item.subtitle}</Typography>
                  <Typography variant="body2">{item.desc}</Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>

        <Box sx={{ textAlign: 'center', mt: 6 }}>
          <Button size="large" variant="contained" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>Get Started</Button>
        </Box>
      </Container>
    </Box>
  );
};

export default Overview;



