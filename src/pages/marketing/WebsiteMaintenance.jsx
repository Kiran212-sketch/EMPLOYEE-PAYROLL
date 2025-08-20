import React from 'react';
import { Container, Box, Typography, Grid, Card, CardContent, List, ListItem, ListItemText } from '@mui/material';
import TopNav from '../../components/TopNav';

const WebsiteMaintenance = () => (
  <Box sx={{ minHeight: '100vh', backgroundColor: '#f7f9fc' }}>
    <TopNav />
    <Box sx={{ background: 'linear-gradient(90deg, #0d6efd 0%, #6f42c1 100%)', color: 'white', py: 6, textAlign: 'center' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>Website Maintenance and Updates</Typography>
        <Typography variant="h6" sx={{ opacity: 0.95 }}>Enhance your website's performance now</Typography>
      </Container>
    </Box>
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box component="img" src={process.env.PUBLIC_URL + '/logo2.png'} alt="maintenance" sx={{ width: 96, height: 96, mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>What we cover</Typography>
              <List dense>
                {['Security updates and hardening', 'Content updates and additions', 'Performance optimization'].map((t) => (
                  <ListItem key={t}><ListItemText primary={t} /></ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Why it matters</Typography>
              <Typography variant="body2">Keeping your website up-to-date and functioning smoothly is crucial for your online success.</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

export default WebsiteMaintenance;



