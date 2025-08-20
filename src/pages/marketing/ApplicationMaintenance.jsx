import React from 'react';
import { Container, Box, Typography, Grid, Card, CardContent, List, ListItem, ListItemText } from '@mui/material';
import TopNav from '../../components/TopNav';

const ApplicationMaintenance = () => (
  <Box sx={{ minHeight: '100vh', backgroundColor: '#f7f9fc' }}>
    <TopNav />
    <Box sx={{ background: 'linear-gradient(90deg, #0d6efd 0%, #6f42c1 100%)', color: 'white', py: 6, textAlign: 'center' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>Web Application Support</Typography>
        <Typography variant="h6" sx={{ opacity: 0.95 }}>Optimize your application performance</Typography>
      </Container>
    </Box>
    <Container maxWidth="lg" sx={{ py: 6 }}>
      <Grid container spacing={3}>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Box component="img" src={process.env.PUBLIC_URL + '/logo3.png'} alt="app support" sx={{ width: 96, height: 96, mb: 2 }} />
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Support highlights</Typography>
              <List dense>
                {['Incident response and resolution', 'Proactive monitoring', 'Feature integration assistance'].map((t) => (
                  <ListItem key={t}><ListItemText primary={t} /></ListItem>
                ))}
              </List>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} md={6}>
          <Card>
            <CardContent>
              <Typography variant="h6" sx={{ fontWeight: 700 }}>Outcomes</Typography>
              <Typography variant="body2">Reliable performance and continuous improvement with expert assistance.</Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>
    </Container>
  </Box>
);

export default ApplicationMaintenance;



