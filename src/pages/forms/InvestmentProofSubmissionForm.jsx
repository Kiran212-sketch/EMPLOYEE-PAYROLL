/* eslint-disable no-unused-vars */
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';
import {
  Container,
  Paper,
  Typography,
  TextField,
  Button,
  Grid,
  Box,
  MenuItem,
  FormControl,
  InputLabel,
  Select,
  FormHelperText,
  AppBar,
  Toolbar,
  IconButton,
  Card,
  CardContent,
  FormControlLabel,
  Checkbox,
  Divider,
  Alert,
  Chip,
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton as MuiIconButton
} from '@mui/material';
import {
  ArrowBack,
  Save,
  AttachMoney,
  Add,
  Delete,
  Work,
  CheckCircle,
  ExpandMore,
  Upload,
  Receipt,
  AccountBalance,
  School,
  Home,
  LocalHospital,
  VolunteerActivism
} from '@mui/icons-material';

const InvestmentProofSubmissionForm = () => {
  const navigate = useNavigate();
  const [investments, setInvestments] = useState({});
  const [uploadedFiles, setUploadedFiles] = useState({});

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    financialYear: Yup.string().required('Financial year is required'),
    panNumber: Yup.string().required('PAN number is required'),
    totalIncome: Yup.number().required('Total income is required').positive('Income must be positive'),
    declarationConfirmed: Yup.boolean().oneOf([true], 'Declaration confirmation is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    designation: '',
    financialYear: '',
    panNumber: '',
    totalIncome: '',
    declarationConfirmed: false,
    additionalNotes: '',
    investments: {},
    uploadedFiles: {}
  };

  const taxSections = [
    {
      section: '80C',
      title: 'Section 80C - Deductions',
      description: 'Investments in specified instruments for tax deduction',
      maxLimit: 150000,
      categories: [
        'ELSS (Equity Linked Saving Scheme)',
        'PPF (Public Provident Fund)',
        'EPF (Employee Provident Fund)',
        'NPS (National Pension System)',
        'Life Insurance Premium',
        'Home Loan Principal Repayment',
        'Sukanya Samriddhi Yojana',
        '5-Year Fixed Deposit',
        'National Savings Certificate',
        'ULIP (Unit Linked Insurance Plan)',
        'Children\'s Tuition Fee',
        'Other 80C Investments'
      ]
    },
    {
      section: '80D',
      title: 'Section 80D - Health Insurance',
      description: 'Health insurance premium and medical expenses',
      maxLimit: 25000,
      categories: [
        'Health Insurance Premium (Self & Family)',
        'Health Insurance Premium (Parents)',
        'Preventive Health Check-up',
        'Medical Expenses (Senior Citizens)',
        'Other Health-related Expenses'
      ]
    },
    {
      section: '80G',
      title: 'Section 80G - Donations',
      description: 'Donations to specified funds and charitable institutions',
      maxLimit: 100000,
      categories: [
        'Donations to Prime Minister Relief Fund',
        'Donations to National Defence Fund',
        'Donations to Charitable Institutions',
        'Other Eligible Donations'
      ]
    },
    {
      section: '80TTA',
      title: 'Section 80TTA - Interest on Savings',
      description: 'Interest income from savings bank account',
      maxLimit: 10000,
      categories: [
        'Savings Bank Account Interest',
        'Other Savings Interest'
      ]
    },
    {
      section: '80GGC',
      title: 'Section 80GGC - Political Donations',
      description: 'Donations to political parties',
      maxLimit: 100000,
      categories: [
        'Donations to Political Parties',
        'Electoral Trust Donations'
      ]
    },
    {
      section: 'HRA',
      title: 'HRA (House Rent Allowance)',
      description: 'House rent allowance exemption',
      maxLimit: 0,
      categories: [
        'Rent Paid',
        'Basic Salary Component',
        'HRA Received',
        'City Classification'
      ]
    },
    {
      section: 'HomeLoan',
      title: 'Home Loan Interest',
      description: 'Interest paid on home loan for self-occupied property',
      maxLimit: 200000,
      categories: [
        'Home Loan Interest Payment',
        'Property Details',
        'Loan Account Number',
        'Bank/Lender Details'
      ]
    }
  ];

  const addInvestment = (section, category, amount, details = '') => {
    const key = `${section}_${category}`;
    setInvestments(prev => ({
      ...prev,
      [key]: {
        section,
        category,
        amount: parseFloat(amount) || 0,
        details,
        timestamp: new Date().toISOString()
      }
    }));
  };

  const removeInvestment = (key) => {
    const newInvestments = { ...investments };
    delete newInvestments[key];
    setInvestments(newInvestments);
    
    const newUploadedFiles = { ...uploadedFiles };
    delete newUploadedFiles[key];
    setUploadedFiles(newUploadedFiles);
  };

  const updateInvestment = (key, field, value) => {
    setInvestments(prev => ({
      ...prev,
      [key]: {
        ...prev[key],
        [field]: field === 'amount' ? parseFloat(value) || 0 : value
      }
    }));
  };

  const handleFileUpload = (key, event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFiles(prev => ({
        ...prev,
        [key]: {
          name: file.name,
          size: file.size,
          type: file.type,
          uploaded: true,
          timestamp: new Date().toISOString()
        }
      }));
    }
  };

  const calculateSectionTotal = (section) => {
    return Object.values(investments)
      .filter(inv => inv.section === section)
      .reduce((total, inv) => total + inv.amount, 0);
  };

  const calculateTotalDeductions = () => {
    return Object.values(investments).reduce((total, inv) => total + inv.amount, 0);
  };

  const getSectionColor = (section, currentTotal) => {
    const sectionData = taxSections.find(s => s.section === section);
    if (!sectionData || sectionData.maxLimit === 0) return 'default';
    
    if (currentTotal >= sectionData.maxLimit) return 'success';
    if (currentTotal >= sectionData.maxLimit * 0.8) return 'warning';
    return 'error';
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Investment proof submitted:', { ...values, investments, uploadedFiles });
    setSubmitting(false);
    alert('Investment proof submitted successfully! Your tax calculation will be updated.');
    resetForm();
    setInvestments({});
    setUploadedFiles({});
  };

  return (
    <Box sx={{ minHeight: '100vh', backgroundColor: '#f5f5f5' }}>
      {/* Header */}
      <AppBar position="static" elevation={0} sx={{ backgroundColor: '#1976d2' }}>
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            onClick={() => navigate('/devsquad')}
            sx={{ mr: 2 }}
          >
            <ArrowBack />
          </IconButton>
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            Investment Proof Submission Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Investment Proof Submission Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Submit your investment proofs for tax deduction calculations and compliance
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="info" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> Please submit all investment proofs by the deadline to ensure accurate tax calculations. 
              Only original documents or certified copies will be accepted.
            </Typography>
          </Alert>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, isSubmitting, setFieldValue, errors, touched }) => (
              <Form>
                <Grid container spacing={3}>
                  {/* Employee Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
                      <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Employee Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="employeeName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Employee Name"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="employeeId">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Employee ID"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="department">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Department"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="designation">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Designation"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="financialYear">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Financial Year"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="e.g., 2024-25"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="panNumber">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="PAN Number"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="ABCDE1234F"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="totalIncome">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Total Annual Income"
                          variant="outlined"
                          type="number"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="0"
                          InputProps={{
                            startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>
                          }}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Investment Sections */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <AttachMoney sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Investment Declarations by Tax Section
                    </Typography>
                  </Grid>
                  
                  {taxSections.map((sectionData) => (
                    <Grid item xs={12} key={sectionData.section}>
                      <Accordion defaultExpanded={sectionData.section === '80C'}>
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, width: '100%' }}>
                            <Typography variant="h6">
                              {sectionData.title}
                            </Typography>
                            <Chip
                              label={`₹${calculateSectionTotal(sectionData.section).toLocaleString()}`}
                              color={getSectionColor(sectionData.section, calculateSectionTotal(sectionData.section))}
                              variant="outlined"
                            />
                            {sectionData.maxLimit > 0 && (
                              <Chip
                                label={`Limit: ₹${sectionData.maxLimit.toLocaleString()}`}
                                color="primary"
                                size="small"
                                variant="outlined"
                              />
                            )}
                          </Box>
                        </AccordionSummary>
                        <AccordionDetails>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {sectionData.description}
                          </Typography>
                          
                          {/* Investment Categories */}
                          {sectionData.categories.map((category) => {
                            const key = `${sectionData.section}_${category}`;
                            const investment = investments[key];
                            
                            return (
                              <Card key={key} variant="outlined" sx={{ mb: 2 }}>
                                <CardContent>
                                  <Grid container spacing={2} alignItems="center">
                                    <Grid item xs={12} sm={4}>
                                      <Typography variant="subtitle1" fontWeight="600">
                                        {category}
                                      </Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={3}>
                                      <TextField
                                        fullWidth
                                        label="Amount"
                                        variant="outlined"
                                        type="number"
                                        value={investment?.amount || ''}
                                        onChange={(e) => {
                                          if (e.target.value) {
                                            addInvestment(sectionData.section, category, e.target.value, investment?.details || '');
                                          }
                                        }}
                                        placeholder="0"
                                        InputProps={{
                                          startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>
                                        }}
                                      />
                                    </Grid>
                                    <Grid item xs={12} sm={3}>
                                      <TextField
                                        fullWidth
                                        label="Details (Optional)"
                                        variant="outlined"
                                        value={investment?.details || ''}
                                        onChange={(e) => {
                                          if (investment) {
                                            updateInvestment(key, 'details', e.target.value);
                                          }
                                        }}
                                        placeholder="Additional details"
                                      />
                                    </Grid>
                                    <Grid item xs={12} sm={2}>
                                      <Box sx={{ display: 'flex', gap: 1 }}>
                                        {investment ? (
                                          <>
                                            <input
                                              accept="image/*,.pdf,.doc,.docx"
                                              style={{ display: 'none' }}
                                              id={`file-upload-${key}`}
                                              type="file"
                                              onChange={(e) => handleFileUpload(key, e)}
                                            />
                                            <label htmlFor={`file-upload-${key}`}>
                                              <IconButton
                                                color="primary"
                                                component="span"
                                                size="small"
                                              >
                                                <Upload />
                                              </IconButton>
                                            </label>
                                            <IconButton
                                              color="error"
                                              size="small"
                                              onClick={() => removeInvestment(key)}
                                            >
                                              <Delete />
                                            </IconButton>
                                          </>
                                        ) : (
                                          <Button
                                            variant="outlined"
                                            size="small"
                                            onClick={() => addInvestment(sectionData.section, category, 0, '')}
                                          >
                                            Add
                                          </Button>
                                        )}
                                      </Box>
                                    </Grid>
                                  </Grid>
                                  
                                  {/* File Upload Status */}
                                  {investment && uploadedFiles[key] && (
                                    <Box sx={{ mt: 2, p: 2, backgroundColor: '#f8f9fa', borderRadius: 1 }}>
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <CheckCircle color="success" />
                                        <Typography variant="body2">
                                          <strong>File Uploaded:</strong> {uploadedFiles[key].name}
                                        </Typography>
                                        <Chip
                                          label="Uploaded Successfully"
                                          color="success"
                                          size="small"
                                          variant="outlined"
                                        />
                                      </Box>
                                    </Box>
                                  )}
                                </CardContent>
                              </Card>
                            );
                          })}
                          
                          {/* Section Summary */}
                          <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mt: 2 }}>
                            <CardContent>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <Typography variant="h6" color="success.main">
                                  Section Total
                                </Typography>
                                <Typography variant="h5" color="success.main" fontWeight="bold">
                                  ₹{calculateSectionTotal(sectionData.section).toLocaleString()}
                                </Typography>
                              </Box>
                              {sectionData.maxLimit > 0 && (
                                <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                                  {calculateSectionTotal(sectionData.section) >= sectionData.maxLimit
                                    ? '✅ Maximum limit reached'
                                    : `₹${(sectionData.maxLimit - calculateSectionTotal(sectionData.section)).toLocaleString()} remaining`
                                  }
                                </Typography>
                              )}
                            </CardContent>
                          </Card>
                        </AccordionDetails>
                      </Accordion>
                    </Grid>
                  ))}

                  {/* Investment Summary */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Receipt sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Investment Summary
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mb: 3 }}>
                      <CardContent>
                        <Grid container spacing={3}>
                          <Grid item xs={12} sm={6}>
                            <Typography variant="h6" gutterBottom>
                              Total Declared Investments
                            </Typography>
                            <Typography variant="h4" color="primary" fontWeight="bold">
                              ₹{calculateTotalDeductions().toLocaleString()}
                            </Typography>
                          </Grid>
                          <Grid item xs={12} sm={6}>
                            <Typography variant="h6" gutterBottom>
                              Documents Uploaded
                            </Typography>
                            <Typography variant="h4" color="success" fontWeight="bold">
                              {Object.keys(uploadedFiles).length}
                            </Typography>
                          </Grid>
                        </Grid>
                        
                        {/* Detailed Summary Table */}
                        <TableContainer sx={{ mt: 3 }}>
                          <Table size="small">
                            <TableHead>
                              <TableRow>
                                <TableCell>Section</TableCell>
                                <TableCell>Category</TableCell>
                                <TableCell align="right">Amount</TableCell>
                                <TableCell>Status</TableCell>
                              </TableRow>
                            </TableHead>
                            <TableBody>
                              {Object.entries(investments).map(([key, investment]) => (
                                <TableRow key={key}>
                                  <TableCell>{investment.section}</TableCell>
                                  <TableCell>{investment.category}</TableCell>
                                  <TableCell align="right">₹{investment.amount.toLocaleString()}</TableCell>
                                  <TableCell>
                                    {uploadedFiles[key] ? (
                                      <Chip
                                        icon={<CheckCircle />}
                                        label="Proof Uploaded"
                                        color="success"
                                        size="small"
                                      />
                                    ) : (
                                      <Chip
                                        label="Proof Pending"
                                        color="warning"
                                        size="small"
                                      />
                                    )}
                                  </TableCell>
                                </TableRow>
                              ))}
                            </TableBody>
                          </Table>
                        </TableContainer>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Additional Notes */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Additional Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="additionalNotes">
                      {({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Additional Notes (Optional)"
                          variant="outlined"
                          multiline
                          rows={3}
                          placeholder="Any additional information about your investments or special circumstances"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  {/* Declaration */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Declaration
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="declarationConfirmed">
                      {({ field }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              {...field}
                              checked={field.value}
                              onChange={(e) => setFieldValue('declarationConfirmed', e.target.checked)}
                              color="primary"
                            />
                          }
                          label="I hereby declare that all the information provided above is true and correct to the best of my knowledge. I understand that any false declaration may result in disciplinary action."
                        />
                      )}
                    </Field>
                    {touched.declarationConfirmed && errors.declarationConfirmed && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.declarationConfirmed}
                      </Typography>
                    )}
                  </Grid>
                </Grid>

                {/* Submit Button */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting || !values.declarationConfirmed}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Investment Proofs'}
                  </Button>
                </Box>
                
                {!values.declarationConfirmed && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      Please confirm the declaration before submitting
                    </Typography>
                  </Box>
                )}
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
};

export default InvestmentProofSubmissionForm; 