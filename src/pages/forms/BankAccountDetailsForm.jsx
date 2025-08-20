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
  Alert,
  Chip,
  Divider
} from '@mui/material';
import {
  ArrowBack,
  Save,
  AccountBalance,
  AccountCircle,
  CreditCard,
  Security,
  Upload,
  CheckCircle
} from '@mui/icons-material';
import { FormControlLabel, Checkbox } from '@mui/material';

const BankAccountDetailsForm = () => {
  const navigate = useNavigate();
  const [chequeUploaded, setChequeUploaded] = useState(false);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    bankName: Yup.string().required('Bank name is required'),
    branchName: Yup.string().required('Branch name is required'),
    accountNumber: Yup.string()
      .matches(/^[0-9]{9,18}$/, 'Account number must be 9-18 digits')
      .required('Account number is required'),
    ifscCode: Yup.string()
      .matches(/^[A-Z]{4}0[A-Z0-9]{6}$/, 'Invalid IFSC code format')
      .required('IFSC code is required'),
    accountType: Yup.string().required('Account type is required'),
    chequeVerified: Yup.boolean().oneOf([true], 'Cheque verification is required')
  });

  const initialValues = {
    employeeName: '',
    bankName: '',
    branchName: '',
    accountNumber: '',
    ifscCode: '',
    accountType: '',
    chequeVerified: false,
    passbookCopy: false,
    additionalNotes: ''
  };

  const bankNames = [
    'State Bank of India',
    'HDFC Bank',
    'ICICI Bank',
    'Axis Bank',
    'Kotak Mahindra Bank',
    'Yes Bank',
    'Punjab National Bank',
    'Bank of Baroda',
    'Canara Bank',
    'Union Bank of India',
    'Other'
  ];

  const accountTypes = [
    { value: 'savings', label: 'Savings Account' },
    { value: 'current', label: 'Current Account' },
    { value: 'salary', label: 'Salary Account' },
    { value: 'nre', label: 'NRE Account' },
    { value: 'nro', label: 'NRO Account' }
  ];

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Bank account details submitted:', values);
    setSubmitting(false);
    alert('Bank account details submitted successfully!');
    resetForm();
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      // Here you would typically upload the file to your server
      console.log('File uploaded:', file.name);
      setChequeUploaded(true);
    }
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
            Bank Account Details Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Bank Account Details Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              For salary processing and direct credit setup
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="info" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> Please ensure all bank details are accurate as they will be used for salary processing. 
              Incorrect details may delay your salary credit.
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
                      <AccountCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Employee Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="employeeName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Employee Name (as per Bank Records)"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Enter your name exactly as it appears in your bank account"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Bank Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <AccountBalance sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Bank Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="bankName">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Bank Name</InputLabel>
                          <Select {...field} label="Bank Name">
                            {bankNames.map((bank) => (
                              <MenuItem key={bank} value={bank}>
                                {bank}
                              </MenuItem>
                            ))}
                          </Select>
                          {meta.touched && meta.error && (
                            <FormHelperText>{meta.error}</FormHelperText>
                          )}
                        </FormControl>
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="branchName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Branch Name"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Enter complete branch name"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Account Details */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <CreditCard sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Account Details
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="accountNumber">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Account Number"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Enter your bank account number"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="ifscCode">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="IFSC Code"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="e.g., SBIN0001234"
                          inputProps={{ style: { textTransform: 'uppercase' } }}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="accountType">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Type of Account</InputLabel>
                          <Select {...field} label="Type of Account">
                            {accountTypes.map((type) => (
                              <MenuItem key={type.value} value={type.value}>
                                {type.label}
                              </MenuItem>
                            ))}
                          </Select>
                          {meta.touched && meta.error && (
                            <FormHelperText>{meta.error}</FormHelperText>
                          )}
                        </FormControl>
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Account Status"
                      variant="outlined"
                      value="Active"
                      InputProps={{ readOnly: true }}
                      helperText="Account should be active for salary credit"
                    />
                  </Grid>

                  {/* Document Upload */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Upload sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Document Upload
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa' }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          Cancelled Cheque / Passbook Copy
                        </Typography>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Please upload a clear image of your cancelled cheque or passbook first page showing:
                        </Typography>
                        <Box sx={{ mb: 2 }}>
                          <Chip label="Bank Name" color="primary" variant="outlined" sx={{ mr: 1, mb: 1 }} />
                          <Chip label="Account Number" color="primary" variant="outlined" sx={{ mr: 1, mb: 1 }} />
                          <Chip label="IFSC Code" color="primary" variant="outlined" sx={{ mr: 1, mb: 1 }} />
                          <Chip label="Account Holder Name" color="primary" variant="outlined" sx={{ mr: 1, mb: 1 }} />
                        </Box>
                        
                        <input
                          accept="image/*,.pdf"
                          style={{ display: 'none' }}
                          id="cheque-upload"
                          type="file"
                          onChange={handleFileUpload}
                        />
                        <label htmlFor="cheque-upload">
                          <Button
                            variant="outlined"
                            component="span"
                            startIcon={<Upload />}
                            sx={{ mr: 2 }}
                          >
                            Upload Cheque/Passbook
                          </Button>
                        </label>
                        
                        {chequeUploaded && (
                          <Chip
                            icon={<CheckCircle />}
                            label="Document Uploaded Successfully"
                            color="success"
                            sx={{ ml: 2 }}
                          />
                        )}
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Additional Information */}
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
                          placeholder="Any additional information about your bank account or special instructions"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Verification */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Verification
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Alert severity="warning" sx={{ mb: 2 }}>
                      <Typography variant="body2">
                        <strong>Verification Required:</strong> Please ensure all details match your bank records exactly.
                        Finance team will verify the uploaded documents before processing.
                      </Typography>
                    </Alert>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="chequeVerified">
                      {({ field }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              {...field}
                              checked={field.value}
                              onChange={(e) => setFieldValue('chequeVerified', e.target.checked)}
                              color="primary"
                            />
                          }
                          label="I confirm that all bank details provided are accurate and match my bank records"
                        />
                      )}
                    </Field>
                    {touched.chequeVerified && errors.chequeVerified && (
                      <FormHelperText error>{errors.chequeVerified}</FormHelperText>
                    )}
                  </Grid>

                  {/* Account Summary */}
                  {values.bankName && values.accountNumber && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8' }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                            Account Summary
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Bank:</strong> {values.bankName}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Branch:</strong> {values.branchName}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Account Number:</strong> {values.accountNumber}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>IFSC Code:</strong> {values.ifscCode}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Account Type:</strong> {values.accountType}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Document Status:</strong> {chequeUploaded ? 'Uploaded' : 'Pending'}
                              </Typography>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  )}
                </Grid>

                {/* Submit Button */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting || !chequeUploaded}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Saving...' : 'Save Bank Details'}
                  </Button>
                </Box>
                
                {!chequeUploaded && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      Please upload the cancelled cheque or passbook copy before submitting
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

export default BankAccountDetailsForm; 