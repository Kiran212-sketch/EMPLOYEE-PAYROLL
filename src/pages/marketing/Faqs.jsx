import React from 'react';
import { Container, Box, Typography, Accordion, AccordionSummary, AccordionDetails } from '@mui/material';
import TopNav from '../../components/TopNav';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';

const faqs = [
  { q: 'Why is maintenance important?', a: 'It ensures security, updates, and optimal performance.' },
  { q: 'Do you support different platforms?', a: 'Yes, CMS and custom applications across stacks.' },
  { q: 'Can you improve SEO?', a: 'We include performance and SEO best practices in consulting.' }
];

const Faqs = () => (
  <Box sx={{ minHeight: '100vh', backgroundColor: '#f7f9fc' }}>
    <TopNav />
    <Box sx={{ background: 'linear-gradient(90deg, #0d6efd 0%, #6f42c1 100%)', color: 'white', py: 6, textAlign: 'center' }}>
      <Container maxWidth="lg">
        <Typography variant="h3" sx={{ fontWeight: 800, mb: 1 }}>FAQ's</Typography>
        <Typography variant="h6" sx={{ opacity: 0.95 }}>Common questions answered</Typography>
      </Container>
    </Box>
    <Container maxWidth="md" sx={{ py: 6 }}>
      {faqs.map((f, i) => (
        <Accordion key={i} defaultExpanded={i === 0}>
          <AccordionSummary expandIcon={<ExpandMoreIcon />}>
            <Typography sx={{ fontWeight: 600 }}>{f.q}</Typography>
          </AccordionSummary>
          <AccordionDetails>
            <Typography>{f.a}</Typography>
          </AccordionDetails>
        </Accordion>
      ))}
    </Container>
  </Box>
);

export default Faqs;



