/* eslint-disable no-unused-vars */
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  Container, 
  Grid, 
  Card, 
  CardContent, 
  Typography, 
  Button, 
  Box,
  useTheme,
  useMediaQuery,
  Chip
} from '@mui/material';
import {
  Business,
  Work,
  ExitToApp,
  Assignment,
  Description,
  Security,
  Computer,
  School,
  Receipt,
  Schedule,
  Build,
  Feedback,
  Assessment,
  Logout,
  Clear,
  CheckCircle,
  Interview,
  AccountBalance
} from '@mui/icons-material';

const DevSquadLanding = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const sections = [
    {
      title: "Pre-Joining / Onboarding Forms",
      description: "Forms collected before or during joining process",
      icon: <Business sx={{ fontSize: 40, color: 'primary.main' }} />,
      forms: [
        { name: "Job Application Form", path: "/forms/job-application", description: "Detailed personal, educational, and employment history" },
        { name: "Employee Personal Data Form", path: "/forms/employee-personal-data", description: "Contact info, emergency contacts, dependents" },
        { name: "Identity & Address Proof Submission", path: "/forms/identity-address-proof", description: "Aadhaar, PAN, Passport, Driving License" },
        { name: "Bank Account Details Form", path: "/forms/bank-account-details", description: "For salary processing (cancelled cheque copy attached)" },
        { name: "EPF Nomination (Form 2)", path: "/forms/epf-nomination", description: "Provident Fund nomination details" },
        { name: "ESIC Declaration Form", path: "/forms/esic-declaration", description: "For employees under ESIC scheme" },
        { name: "Income Tax Declaration Form", path: "/forms/income-tax-declaration", description: "To calculate TDS with investment proofs" },
        { name: "Non-Disclosure Agreement (NDA)", path: "/forms/non-disclosure-agreement", description: "Protects confidential company/client data" },
        { name: "Code of Conduct / Policy Acknowledgement", path: "/forms/policy-acknowledgement", description: "Sign-off on company rules" },
        { name: "IT Asset Allocation Form", path: "/forms/it-asset-allocation", description: "For issuing laptops, software access, email IDs" },
        { name: "Background Verification Consent", path: "/forms/background-verification", description: "For educational, employment, and police verification" }
      ]
    },
    {
      title: "During Employment",
      description: "Ongoing operational or compliance requirements",
      icon: <Work sx={{ fontSize: 40, color: 'secondary.main' }} />,
      forms: [
        { name: "Leave Application / Approval", path: "/forms/leave-application", description: "Annual, sick, casual leaves (digital workflow)" },
        { name: "Work From Home / Remote Work Request", path: "/forms/work-from-home", description: "Remote work authorization" },
        { name: "IT Asset Change/Request Form", path: "/forms/it-asset-change", description: "For hardware/software updates" },
        { name: "Training Nomination / Feedback", path: "/forms/training-nomination", description: "For learning & development programs" },
        { name: "Expense Reimbursement Form", path: "/forms/expense-reimbursement", description: "For travel, internet, client meetings, etc." },
        { name: "Timesheet Submission", path: "/forms/timesheet-submission", description: "For project billing and productivity tracking" },
        { name: "Project Access / Permission Request", path: "/forms/project-access-request", description: "For restricted systems or environments" },
        { name: "Grievance / Complaint Form", path: "/forms/grievance-complaint", description: "For HR or workplace issues" },
        { name: "Performance Appraisal Forms", path: "/forms/performance-appraisal", description: "Self-assessment & manager assessment" },
        { name: "Investment Proof Submission Form", path: "/forms/investment-proof-submission", description: "Mid-year tax recalculation proofs" }
      ]
    },
    {
      title: "Exit / Separation",
      description: "When employee resigns or is terminated",
      icon: <ExitToApp sx={{ fontSize: 40, color: 'error.main' }} />,
      forms: [
        { name: "Resignation Acceptance Form", path: "/forms/resignation-acceptance", description: "Employee's formal resignation submission" },
        { name: "Exit Clearance Form", path: "/forms/exit-clearance", description: "Clearance from all departments (IT, HR, Admin, Finance)" },
        { name: "No Dues Certificate (NOC)", path: "/forms/no-dues-certificate", description: "Confirmation that assets are returned and no pending liabilities" },
        { name: "Full & Final Settlement Form", path: "/forms/full-final-settlement", description: "Salary and benefits settlement" },
        { name: "Exit Interview Form", path: "/forms/exit-interview", description: "Feedback on company, culture, and reasons for leaving" },
        { name: "PF Transfer / Withdrawal Forms", path: "/forms/pf-transfer-withdrawal", description: "If leaving the organisation" }
      ]
    }
  ];

  const handleFormAccess = (path) => {
    navigate(path);
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#eef2f8' }}>

      {/* Masthead */}
      <Box sx={{
        background: 'linear-gradient(90deg, #2a5bff 0%, #6f42c1 100%)',
        color: '#fff',
        py: { xs: 2.5, md: 3 },
        boxShadow: '0 8px 24px rgba(0,0,0,0.12)'
      }}>
        <Container maxWidth="xl" sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <Box>
            <Typography variant="h4" sx={{ fontWeight: 800, lineHeight: 1, mb: 0.5 }}>DevSquad</Typography>
            <Typography variant="subtitle1" sx={{ opacity: 0.9 }}>Employee Portal</Typography>
          </Box>
          <Chip label="Welcome Back" color="default" sx={{ backgroundColor: 'rgba(255,255,255,0.2)', color: '#fff', fontWeight: 600 }} />
        </Container>
      </Box>

      {/* Main Content */}
      <Container maxWidth="xl" sx={{ py: 6 }}>
        {/* Hero Section */}
        <Box sx={{ textAlign: 'center', mb: 8 }}>
          <Typography variant="h2" component="h1" gutterBottom sx={{ fontWeight: 800, color: '#20304a' }}>
            Welcome to Your Hub
          </Typography>
          <Typography variant="h6" color="text.secondary" sx={{ maxWidth: 1000, mx: 'auto' }}>
            Your central hub for resources and tools. Access HR forms, company resources, and development tools all in one place.
          </Typography>
        </Box>

        {/* Form Sections */}
        {sections.map((section, sectionIndex) => (
          <Box key={sectionIndex} sx={{ mb: 6 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3 }}>
              <Box sx={{
                width: 56,
                height: 56,
                borderRadius: 2,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'linear-gradient(180deg, #2a5bff 0%, #6f42c1 100%)',
                color: '#fff',
                boxShadow: '0 10px 24px rgba(42,91,255,0.35)'
              }}>
                {React.cloneElement(section.icon, { sx: { fontSize: 32, color: '#fff' } })}
              </Box>
              <Box sx={{ ml: 2 }}>
                <Typography variant="h4" component="h2" sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                  {section.title}
                </Typography>
                <Typography variant="body1" color="text.secondary">
                  {section.description}
                </Typography>
              </Box>
            </Box>

            <Grid container spacing={3}>
              {section.forms.map((form, formIndex) => (
                <Grid item xs={12} sm={6} md={4} key={formIndex}>
                  <Card 
                    elevation={2} 
                    sx={{ 
                      height: '100%', 
                      transition: 'all 0.3s ease',
                      '&:hover': {
                        transform: 'translateY(-4px)',
                        boxShadow: 4,
                        '& .access-button': {
                          backgroundColor: 'primary.dark'
                        }
                      }
                    }}
                  >
                    <CardContent sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                      <Typography variant="h6" component="h3" gutterBottom sx={{ fontWeight: 'bold', color: 'text.primary' }}>
                        {form.name}
                      </Typography>
                      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, flexGrow: 1 }}>
                        {form.description}
                      </Typography>
                      <Button
                        variant="contained"
                        fullWidth
                        className="access-button"
                        onClick={() => handleFormAccess(form.path)}
                        sx={{
                          mt: 'auto',
                          py: 1.5,
                          fontWeight: 'bold',
                          textTransform: 'none',
                          borderRadius: 2
                        }}
                      >
                        Access Now
                      </Button>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          </Box>
        ))}

        {/* Footer */}
        <Box sx={{ textAlign: 'center', mt: 8, py: 4, borderTop: '1px solid #e0e0e0' }}>
          <Typography variant="body2" color="text.secondary">
            © 2024 DevSquad v1.0 - Professional CMS-WordPress Design & Form Creations
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block" sx={{ mt: 1 }}>
            Built with React, Material-UI, Formik & Yup | Responsive Design | Conditional Logic | Multi-step Forms
          </Typography>
        </Box>
      </Container>
    </Box>
  );
};

export default DevSquadLanding; 