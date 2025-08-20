/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  Grid,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Alert,
  Chip,
  Divider,
  FormControlLabel,
  Checkbox,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Person,
  Policy,
  CheckCircle,
  ExpandMore,
  Warning,
  Info,
  Description,
  Security,
  Business,
  Work
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  acknowledgementDate: Yup.date().required('Acknowledgement Date is required')
});

const companyPolicies = [
  {
    id: 'code-of-conduct',
    name: 'Code of Conduct',
    description: 'Standards of behavior and ethical guidelines for all employees',
    category: 'Ethics',
    version: '2.1',
    lastUpdated: '2024-01-15',
    mandatory: true,
    readTime: '15 minutes'
  },
  {
    id: 'it-security',
    name: 'IT Security Policy',
    description: 'Guidelines for secure use of company IT resources and data protection',
    category: 'Security',
    version: '3.0',
    lastUpdated: '2024-02-01',
    mandatory: true,
    readTime: '20 minutes'
  },
  {
    id: 'anti-harassment',
    name: 'Anti-Harassment Policy',
    description: 'Zero-tolerance policy for workplace harassment and discrimination',
    category: 'HR',
    version: '1.5',
    lastUpdated: '2024-01-20',
    mandatory: true,
    readTime: '10 minutes'
  },
  {
    id: 'data-privacy',
    name: 'Data Privacy Policy',
    description: 'Guidelines for handling and protecting sensitive company and customer data',
    category: 'Security',
    version: '2.2',
    lastUpdated: '2024-01-30',
    mandatory: true,
    readTime: '18 minutes'
  },
  {
    id: 'expense-policy',
    name: 'Expense Reimbursement Policy',
    description: 'Guidelines for business expenses and reimbursement procedures',
    category: 'Finance',
    version: '1.8',
    lastUpdated: '2024-01-10',
    mandatory: false,
    readTime: '12 minutes'
  },
  {
    id: 'leave-policy',
    name: 'Leave and Attendance Policy',
    description: 'Rules and procedures for leave applications and attendance management',
    category: 'HR',
    version: '2.0',
    lastUpdated: '2024-01-25',
    mandatory: true,
    readTime: '15 minutes'
  },
  {
    id: 'remote-work',
    name: 'Remote Work Policy',
    description: 'Guidelines for working from home and remote work arrangements',
    category: 'HR',
    version: '1.3',
    lastUpdated: '2024-02-05',
    mandatory: false,
    readTime: '8 minutes'
  },
  {
    id: 'social-media',
    name: 'Social Media Policy',
    description: 'Guidelines for appropriate use of social media in professional context',
    category: 'Communication',
    version: '1.2',
    lastUpdated: '2024-01-18',
    mandatory: false,
    readTime: '10 minutes'
  }
];

const PolicyAcknowledgementForm = () => {
  const [acknowledgedPolicies, setAcknowledgedPolicies] = useState([]);
  const [expandedPolicy, setExpandedPolicy] = useState(null);

  const handlePolicyAcknowledgement = (policyId, acknowledged) => {
    if (acknowledged) {
      if (!acknowledgedPolicies.find(p => p.id === policyId)) {
        setAcknowledgedPolicies(prev => [...prev, {
          id: policyId,
          acknowledgedAt: new Date().toISOString(),
          version: companyPolicies.find(p => p.id === policyId)?.version || ''
        }]);
      }
    } else {
      setAcknowledgedPolicies(prev => prev.filter(p => p.id !== policyId));
    }
  };

  const getPolicyStatus = (policyId) => {
    return acknowledgedPolicies.find(p => p.id === policyId);
  };

  const getMandatoryPoliciesCount = () => {
    return companyPolicies.filter(p => p.mandatory).length;
  };

  const getAcknowledgedMandatoryCount = () => {
    return acknowledgedPolicies.filter(p => 
      companyPolicies.find(cp => cp.id === p.id)?.mandatory
    ).length;
  };

  const isFormComplete = () => {
    const mandatoryCount = getMandatoryPoliciesCount();
    const acknowledgedCount = getAcknowledgedMandatoryCount();
    return mandatoryCount === acknowledgedCount;
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, acknowledgedPolicies });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setAcknowledgedPolicies([]);
      alert('Policy Acknowledgement submitted successfully!');
    }, 2000);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Security': return <Security />;
      case 'HR': return <Work />;
      case 'Finance': return <Business />;
      case 'Ethics': return <Policy />;
      case 'Communication': return <Description />;
      default: return <Info />;
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Security': return 'error';
      case 'HR': return 'primary';
      case 'Finance': return 'success';
      case 'Ethics': return 'warning';
      case 'Communication': return 'info';
      default: return 'default';
    }
  };

  return (
    <Box className="form-wrapper">
      <Card className="policy-acknowledgement-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Policy Acknowledgement Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Acknowledge and confirm understanding of company policies and procedures
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> All mandatory policies must be acknowledged before form submission. 
              Please read each policy carefully and acknowledge your understanding.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              department: '',
              designation: '',
              acknowledgementDate: new Date().toISOString().split('T')[0],
              comments: ''
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, isSubmitting, handleChange, handleBlur }) => (
              <Form>
                <Grid container spacing={3}>
                  {/* Employee Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Employee Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="employeeName"
                      label="Employee Name"
                      value={values.employeeName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.employeeName && Boolean(errors.employeeName)}
                      helperText={touched.employeeName && errors.employeeName}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="employeeId"
                      label="Employee ID"
                      value={values.employeeId}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.employeeId && Boolean(errors.employeeId)}
                      helperText={touched.employeeId && errors.employeeId}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="department"
                      label="Department"
                      value={values.department}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="designation"
                      label="Designation"
                      value={values.designation}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="acknowledgementDate"
                      label="Acknowledgement Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.acknowledgementDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.acknowledgementDate && Boolean(errors.acknowledgementDate)}
                      helperText={touched.acknowledgementDate && errors.acknowledgementDate}
                      required
                    />
                  </Grid>

                  {/* Policy Acknowledgement Progress */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box className="summary-section">
                      <Typography variant="h6" className="summary-title">
                        <Policy sx={{ mr: 1 }} />
                        Acknowledgement Progress
                      </Typography>
                      
                      <Box className="summary-item">
                        <span className="summary-label">Mandatory Policies:</span>
                        <span className="summary-value">
                          {getAcknowledgedMandatoryCount()} / {getMandatoryPoliciesCount()}
                        </span>
                      </Box>

                      <Box className="summary-item">
                        <span className="summary-label">Total Policies:</span>
                        <span className="summary-value">
                          {acknowledgedPolicies.length} / {companyPolicies.length}
                        </span>
                      </Box>

                      {!isFormComplete() && (
                        <Alert severity="warning" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Required:</strong> Please acknowledge all mandatory policies before submitting the form.
                          </Typography>
                        </Alert>
                      )}

                      {isFormComplete() && (
                        <Alert severity="success" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Complete:</strong> All mandatory policies have been acknowledged.
                          </Typography>
                        </Alert>
                      )}
                    </Box>
                  </Grid>

                  {/* Policy List */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Description sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Company Policies
                    </Typography>
                  </Grid>

                  {companyPolicies.map((policy) => (
                    <Grid item xs={12} key={policy.id}>
                      <Accordion 
                        expanded={expandedPolicy === policy.id}
                        onChange={() => setExpandedPolicy(expandedPolicy === policy.id ? null : policy.id)}
                        className="policy-item"
                      >
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                            <ListItemIcon>
                              {getCategoryIcon(policy.category)}
                            </ListItemIcon>
                            
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography variant="subtitle1" className="policy-name">
                                {policy.name}
                                {policy.mandatory && (
                                  <Chip 
                                    label="Mandatory" 
                                    size="small" 
                                    color="error" 
                                    sx={{ ml: 1 }}
                                  />
                                )}
                                <Chip 
                                  label={`v${policy.version}`} 
                                  size="small" 
                                  color="default" 
                                  sx={{ ml: 1 }}
                                  className="policy-version"
                                />
                              </Typography>
                              
                              <Typography variant="body2" className="policy-description">
                                {policy.description}
                              </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Chip 
                                label={policy.category} 
                                size="small" 
                                color={getCategoryColor(policy.category)} 
                                variant="outlined"
                              />
                              
                              {getPolicyStatus(policy.id) ? (
                                <Chip 
                                  icon={<CheckCircle />}
                                  label="Acknowledged" 
                                  size="small" 
                                  color="success" 
                                  variant="outlined"
                                />
                              ) : (
                                <Chip 
                                  label="Pending" 
                                  size="small" 
                                  color="warning" 
                                  variant="outlined"
                                />
                              )}
                            </Box>
                          </Box>
                        </AccordionSummary>

                        <AccordionDetails>
                          <Grid container spacing={2}>
                            <Grid item xs={12} md={8}>
                              <Typography variant="body2" color="text.secondary" paragraph>
                                <strong>Category:</strong> {policy.category} | 
                                <strong>Version:</strong> {policy.version} | 
                                <strong>Last Updated:</strong> {policy.lastUpdated} | 
                                <strong>Estimated Read Time:</strong> {policy.readTime}
                              </Typography>
                              
                              <Typography variant="body2" paragraph>
                                This policy outlines the guidelines and procedures that all employees must follow. 
                                Please read the complete policy document available in the company portal or HR department.
                              </Typography>

                              <Typography variant="body2" color="text.secondary">
                                <strong>Note:</strong> By acknowledging this policy, you confirm that you have read, 
                                understood, and agree to comply with all the terms and conditions outlined in this policy.
                              </Typography>
                            </Grid>

                            <Grid item xs={12} md={4}>
                              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <FormControlLabel
                                  control={
                                    <Checkbox
                                      checked={!!getPolicyStatus(policy.id)}
                                      onChange={(e) => handlePolicyAcknowledgement(policy.id, e.target.checked)}
                                      color="primary"
                                      size="large"
                                    />
                                  }
                                  label={
                                    <Typography variant="subtitle2">
                                      I acknowledge and understand this policy
                                    </Typography>
                                  }
                                />

                                {getPolicyStatus(policy.id) && (
                                  <Alert severity="success" icon={<CheckCircle />}>
                                    <Typography variant="caption">
                                      Acknowledged on {new Date(getPolicyStatus(policy.id).acknowledgedAt).toLocaleDateString()}
                                    </Typography>
                                  </Alert>
                                )}
                              </Box>
                            </Grid>
                          </Grid>
                        </AccordionDetails>
                      </Accordion>
                    </Grid>
                  ))}

                  {/* Additional Comments */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Info sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Additional Comments
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="comments"
                      label="Comments or Questions (Optional)"
                      multiline
                      rows={4}
                      value={values.comments}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Please share any comments, questions, or concerns about the policies..."
                    />
                  </Grid>

                  {/* Declaration */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Declaration
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Alert severity="warning" sx={{ mb: 3 }}>
                      <Typography variant="body2">
                        <strong>Declaration:</strong> I hereby declare that I have read, understood, and agree to comply with 
                        all the company policies that I have acknowledged above. I understand that these policies are binding 
                        and any violation may result in disciplinary action as per company procedures.
                      </Typography>
                    </Alert>
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={isSubmitting || !isFormComplete()}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Policy Acknowledgement'}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>
    </Box>
  );
};

export default PolicyAcknowledgementForm; 