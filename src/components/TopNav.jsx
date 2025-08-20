/* eslint-disable no-unused-vars */
import React from 'react';
import { AppBar, Toolbar, Box, Typography, Button } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const TopNav = () => {
  const navigate = useNavigate();

  const navItems = [
    { lines: ['Website', 'Maintenance'], to: '/website-maintenance' },
    { lines: ['Application', 'Maintenance'], to: '/application-maintenance' },
    { lines: ['Consulting', 'Services'], to: '/consulting-services' },
    { lines: ["FAQ's"], to: '/faqs' },
    { lines: ['Help', 'Desk'], to: '/help-desk' }
  ];

  return (
    <AppBar position="sticky" elevation={0} sx={{ background: 'linear-gradient(90deg, #0d6efd 0%, #6f42c1 100%)' }}>
      <Toolbar sx={{ minHeight: 72 }}>
        <Box onClick={() => navigate('/devsquad')} sx={{ display: 'flex', alignItems: 'center', mr: 3, cursor: 'pointer' }}>
          <Box component="img" src={process.env.PUBLIC_URL + '/logo.png'} alt="hinfinity" sx={{ width: 40, height: 40, borderRadius: '50%', mr: 2, backgroundColor: '#fff' }} />
          <Box sx={{ display: 'flex', flexDirection: 'column', lineHeight: 1 }}>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>hinfinity |</Typography>
            <Typography variant="h6" sx={{ fontWeight: 700, lineHeight: 1 }}>DevSquad</Typography>
          </Box>
        </Box>

        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, gap: 4 }}>
          {navItems.map((item) => (
            <Box key={item.to} onClick={() => navigate(item.to)} sx={{ cursor: 'pointer', display: 'flex', flexDirection: 'column', color: 'inherit' }}>
              {item.lines.map((line, idx) => (
                <Typography key={idx} variant="body2" sx={{ fontWeight: 600, lineHeight: 1.15, fontSize: '0.95rem' }}>{line}</Typography>
              ))}
            </Box>
          ))}
        </Box>

        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
          <Typography variant="body2" sx={{ cursor: 'pointer', fontSize: '0.95rem' }} onClick={() => navigate('/login')}>
            Login
          </Typography>
          <Button
            onClick={() => navigate('/help-desk')}
            sx={{
              px: 2.5,
              py: 0.9,
              borderRadius: 1.5,
              border: '1px solid rgba(255,255,255,0.8)',
              color: '#fff',
              textTransform: 'uppercase',
              fontWeight: 700,
              fontSize: '0.9rem',
              background: 'linear-gradient(135deg, #5b7cfa 0%, #6f42c1 100%)',
              whiteSpace: 'pre-line',
              '&:hover': {
                background: 'linear-gradient(135deg, #4e6ef7 0%, #5c36ad 100%)'
              }
            }}
          >
            {`GET\nSUPPORT`}
          </Button>
        </Box>
      </Toolbar>
    </AppBar>
  );
};

export default TopNav;


