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
  IconButton,
  FormControlLabel,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
} from '@mui/material';
import {
  Person,
  AccountBalance,
  Calculate,
  Receipt,
  Add,
  Delete,
  Warning,
  Info,
  CheckCircle
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  panNumber: Yup.string().required('PAN Number is required'),
  financialYear: Yup.string().required('Financial Year is required'),
  basicSalary: Yup.number().required('Basic Salary is required').min(0, 'Basic Salary must be positive'),
  hra: Yup.number().min(0, 'HRA must be positive'),
  lta: Yup.number().min(0, 'LTA must be positive'),
  otherAllowances: Yup.number().min(0, 'Other Allowances must be positive')
});

const taxSections = [
  {
    id: '80C',
    name: 'Section 80C',
    description: 'Life Insurance Premium, ELSS, PPF, NSC, etc.',
    maxLimit: 150000,
    category: 'Investment'
  },
  {
    id: '80D',
    name: 'Section 80D',
    description: 'Health Insurance Premium',
    maxLimit: 25000,
    category: 'Insurance'
  },
  {
    id: '80G',
    name: 'Section 80G',
    description: 'Donations to Charitable Institutions',
    maxLimit: 100000,
    category: 'Donation'
  },
  {
    id: '80TTA',
    name: 'Section 80TTA',
    description: 'Interest on Savings Account',
    maxLimit: 10000,
    category: 'Interest'
  },
  {
    id: '80CCD',
    name: 'Section 80CCD(1B)',
    description: 'Additional NPS Contribution',
    maxLimit: 50000,
    category: 'Investment'
  },
  {
    id: '80EE',
    name: 'Section 80EE',
    description: 'Interest on Home Loan',
    maxLimit: 50000,
    category: 'Home Loan'
  }
];

const IncomeTaxDeclarationForm = () => {
  const [investments, setInvestments] = useState([]);
  const [hraDetails, setHraDetails] = useState({
    hasHra: false,
    rentAmount: 0,
    landlordName: '',
    landlordPan: ''
  });
  const [homeLoanDetails, setHomeLoanDetails] = useState({
    hasHomeLoan: false,
    loanAmount: 0,
    interestPaid: 0,
    bankName: ''
  });

  const addInvestment = () => {
    const newInvestment = {
      id: Date.now(),
      section: '',
      description: '',
      amount: 0,
      proofUploaded: false
    };
    setInvestments([...investments, newInvestment]);
  };

  const removeInvestment = (id) => {
    setInvestments(investments.filter(inv => inv.id !== id));
  };

  const updateInvestment = (id, field, value) => {
    setInvestments(prev => prev.map(inv => 
      inv.id === id ? { ...inv, [field]: value } : inv
    ));
  };

  const calculateSectionTotal = (sectionId) => {
    return investments
      .filter(inv => inv.section === sectionId)
      .reduce((total, inv) => total + (inv.amount || 0), 0);
  };

  const calculateTotalDeductions = () => {
    return investments.reduce((total, inv) => total + (inv.amount || 0), 0);
  };

  const getSectionUtilization = (sectionId) => {
    const section = taxSections.find(s => s.id === sectionId);
    const total = calculateSectionTotal(sectionId);
    const utilization = (total / section.maxLimit) * 100;
    return Math.min(utilization, 100);
  };

  const getUtilizationColor = (utilization) => {
    if (utilization >= 90) return 'success';
    if (utilization >= 70) return 'warning';
    return 'info';
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, investments, hraDetails, homeLoanDetails });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setInvestments([]);
      setHraDetails({ hasHra: false, rentAmount: 0, landlordName: '', landlordPan: '' });
      setHomeLoanDetails({ hasHomeLoan: false, loanAmount: 0, interestPaid: 0, bankName: '' });
      alert('Income Tax Declaration submitted successfully!');
    }, 2000);
  };

  return (
    <Box className="form-wrapper">
      <Card className="tax-declaration-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Income Tax Declaration Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Investment proofs and tax-saving declarations for TDS calculation
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> Submit your investment proofs and declarations to optimize your TDS. 
              This helps in calculating accurate tax deductions from your salary.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              panNumber: '',
              financialYear: '',
              basicSalary: '',
              hra: '',
              lta: '',
              otherAllowances: '',
              declarationDate: new Date().toISOString().split('T')[0]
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
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="panNumber"
                      label="PAN Number"
                      value={values.panNumber}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.panNumber && Boolean(errors.panNumber)}
                      helperText={touched.panNumber && errors.panNumber}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="financialYear"
                      label="Financial Year"
                      value={values.financialYear}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.financialYear && Boolean(errors.financialYear)}
                      helperText={touched.financialYear && errors.financialYear}
                      required
                      placeholder="e.g., 2024-25"
                    />
                  </Grid>

                  {/* Salary Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <AccountBalance sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Salary Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="basicSalary"
                      label="Basic Salary (Monthly)"
                      type="number"
                      value={values.basicSalary}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.basicSalary && Boolean(errors.basicSalary)}
                      helperText={touched.basicSalary && errors.basicSalary}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="hra"
                      label="HRA (Monthly)"
                      type="number"
                      value={values.hra}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="lta"
                      label="LTA (Annual)"
                      type="number"
                      value={values.lta}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="otherAllowances"
                      label="Other Allowances (Monthly)"
                      type="number"
                      value={values.otherAllowances}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* HRA Details */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      HRA Details
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={hraDetails.hasHra}
                          onChange={(e) => setHraDetails(prev => ({ ...prev, hasHra: e.target.checked }))}
                        />
                      }
                      label="I am claiming HRA exemption"
                    />
                  </Grid>

                  {hraDetails.hasHra && (
                    <Grid item xs={12}>
                      <Box className="field-group">
                        <Typography variant="subtitle1" className="field-group-title">
                          Rent Details
                        </Typography>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Monthly Rent Amount"
                              type="number"
                              value={hraDetails.rentAmount}
                              onChange={(e) => setHraDetails(prev => ({ ...prev, rentAmount: e.target.value }))}
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Landlord Name"
                              value={hraDetails.landlordName}
                              onChange={(e) => setHraDetails(prev => ({ ...prev, landlordName: e.target.value }))}
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Landlord PAN"
                              value={hraDetails.landlordPan}
                              onChange={(e) => setHraDetails(prev => ({ ...prev, landlordPan: e.target.value }))}
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                  )}

                  {/* Home Loan Details */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      Home Loan Details
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={homeLoanDetails.hasHomeLoan}
                          onChange={(e) => setHomeLoanDetails(prev => ({ ...prev, hasHomeLoan: e.target.checked }))}
                        />
                      }
                      label="I have a home loan"
                    />
                  </Grid>

                  {homeLoanDetails.hasHomeLoan && (
                    <Grid item xs={12}>
                      <Box className="field-group">
                        <Typography variant="subtitle1" className="field-group-title">
                          Loan Information
                        </Typography>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Loan Amount"
                              type="number"
                              value={homeLoanDetails.loanAmount}
                              onChange={(e) => setHomeLoanDetails(prev => ({ ...prev, loanAmount: e.target.value }))}
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Interest Paid (Annual)"
                              type="number"
                              value={homeLoanDetails.interestPaid}
                              onChange={(e) => setHomeLoanDetails(prev => ({ ...prev, interestPaid: e.target.value }))}
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Bank Name"
                              value={homeLoanDetails.bankName}
                              onChange={(e) => setHomeLoanDetails(prev => ({ ...prev, bankName: e.target.value }))}
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                  )}

                  {/* Investment Declarations */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" sx={{ color: 'primary.main' }}>
                        <Calculate sx={{ mr: 1, verticalAlign: 'middle' }} />
                        Investment Declarations
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={addInvestment}
                        sx={{ borderRadius: 2 }}
                      >
                        Add Investment
                      </Button>
                    </Box>
                  </Grid>

                  {investments.map((investment, index) => (
                    <Grid item xs={12} key={investment.id}>
                      <Card variant="outlined" className="dynamic-field">
                        <CardContent>
                          <Box className="dynamic-field-header">
                            <Typography variant="subtitle1" className="dynamic-field-title">
                              Investment {index + 1}
                            </Typography>
                            <IconButton
                              onClick={() => removeInvestment(investment.id)}
                              color="error"
                              size="small"
                              className="remove-field-btn"
                            >
                              <Delete />
                            </IconButton>
                          </Box>

                          <Grid container spacing={2}>
                            <Grid item xs={12} md={6}>
                              <FormControl fullWidth required>
                                <InputLabel>Tax Section</InputLabel>
                                <Select
                                  value={investment.section}
                                  onChange={(e) => updateInvestment(investment.id, 'section', e.target.value)}
                                >
                                  {taxSections.map(section => (
                                    <MenuItem key={section.id} value={section.id}>
                                      {section.name} - {section.description}
                                    </MenuItem>
                                  ))}
                                </Select>
                              </FormControl>
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                label="Description"
                                value={investment.description}
                                onChange={(e) => updateInvestment(investment.id, 'description', e.target.value)}
                                placeholder="e.g., LIC Premium, PPF Contribution"
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                label="Amount"
                                type="number"
                                value={investment.amount}
                                onChange={(e) => updateInvestment(investment.id, 'amount', parseFloat(e.target.value) || 0)}
                                inputProps={{ min: 0 }}
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    checked={investment.proofUploaded}
                                    onChange={(e) => updateInvestment(investment.id, 'proofUploaded', e.target.checked)}
                                  />
                                }
                                label="Proof Uploaded"
                              />
                            </Grid>
                          </Grid>

                          {/* Section Utilization */}
                          {investment.section && (
                            <Box sx={{ mt: 2, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
                              <Typography variant="subtitle2" gutterBottom>
                                Section {investment.section} Utilization
                              </Typography>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{ flexGrow: 1 }}>
                                  <Box className="progress-indicator">
                                    <Box 
                                      className="progress-bar"
                                      sx={{ 
                                        width: `${getSectionUtilization(investment.section)}%`,
                                        bgcolor: getUtilizationColor(getSectionUtilization(investment.section)) === 'success' ? 'success.main' : 
                                                getUtilizationColor(getSectionUtilization(investment.section)) === 'warning' ? 'warning.main' : 'info.main'
                                      }}
                                    />
                                  </Box>
                                </Box>
                                <Typography variant="body2" color="text.secondary">
                                  {calculateSectionTotal(investment.section).toLocaleString()} / {taxSections.find(s => s.id === investment.section)?.maxLimit.toLocaleString()}
                                </Typography>
                              </Box>
                            </Box>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}

                  {/* Tax Calculation Summary */}
                  <Grid item xs={12}>
                    <Box className="tax-calculator">
                      <Typography variant="h6" className="calculation-title">
                        <Calculate sx={{ mr: 1 }} />
                        Tax Deduction Summary
                      </Typography>
                      
                      <Box className="calculation-section">
                        <Typography variant="subtitle2" className="calculation-title">
                          Section-wise Deductions
                        </Typography>
                        
                        {taxSections.map(section => {
                          const total = calculateSectionTotal(section.id);
                          if (total > 0) {
                            return (
                              <Box key={section.id} className="calculation-item">
                                <span>{section.name}:</span>
                                <span>₹{total.toLocaleString()}</span>
                              </Box>
                            );
                          }
                          return null;
                        })}
                      </Box>

                      <Box className="calculation-total">
                        <span>Total Deductions:</span>
                        <span>₹{calculateTotalDeductions().toLocaleString()}</span>
                      </Box>
                    </Box>
                  </Grid>

                  {/* Declaration Date */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Declaration
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="declarationDate"
                      label="Declaration Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.declarationDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <Alert severity="warning" sx={{ mb: 3 }}>
                      <Typography variant="body2">
                        <strong>Declaration:</strong> I hereby declare that all the investment details provided above are true, 
                        correct, and complete to the best of my knowledge. I will submit all required proofs within the stipulated time.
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
                        disabled={isSubmitting}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Tax Declaration'}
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

export default IncomeTaxDeclarationForm; 