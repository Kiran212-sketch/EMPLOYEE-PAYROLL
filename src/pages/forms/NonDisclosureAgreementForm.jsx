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
  AppBar,
  Toolbar,
  IconButton,
  Card,
  CardContent,
  FormControlLabel,
  Checkbox,
  Divider,
  Alert,
  Chip
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Security,
  Description,
  CheckCircle,
  Warning
} from '@mui/icons-material';

const NonDisclosureAgreementForm = () => {
  const navigate = useNavigate();
  const [agreementRead, setAgreementRead] = useState(false);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    dateOfJoining: Yup.date().required('Date of joining is required'),
    confidentialityClauses: Yup.boolean().oneOf([true], 'You must accept all confidentiality clauses'),
    signature: Yup.string().required('Digital signature is required'),
    dateOfSigning: Yup.date().required('Date of signing is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    dateOfJoining: '',
    confidentialityClauses: false,
    signature: '',
    dateOfSigning: new Date().toISOString().split('T')[0],
    additionalNotes: ''
  };

  const confidentialityClauses = [
    {
      id: 1,
      title: "Confidential Information Definition",
      content: "I understand that confidential information includes, but is not limited to: trade secrets, customer lists, pricing information, business strategies, technical specifications, software code, and any other proprietary information."
    },
    {
      id: 2,
      title: "Non-Disclosure Obligation",
      content: "I agree to maintain strict confidentiality of all company information and not to disclose, directly or indirectly, any confidential information to any third party without prior written consent."
    },
    {
      id: 3,
      title: "Use Restriction",
      content: "I agree to use confidential information solely for the purpose of performing my job duties and not for any personal benefit or the benefit of any third party."
    },
    {
      id: 4,
      title: "Return of Materials",
      content: "Upon termination of employment, I agree to return all confidential materials, documents, and any copies thereof to the company."
    },
    {
      id: 5,
      title: "Post-Employment Obligations",
      content: "I understand that my confidentiality obligations continue even after termination of employment for a period of 5 years."
    },
    {
      id: 6,
      title: "Legal Consequences",
      content: "I acknowledge that violation of this agreement may result in legal action, including but not limited to injunctive relief and monetary damages."
    }
  ];

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('NDA submitted:', values);
    setSubmitting(false);
    alert('Non-Disclosure Agreement submitted successfully!');
    resetForm();
  };

  const handleAgreementRead = () => {
    setAgreementRead(true);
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
            Non-Disclosure Agreement (NDA)
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Non-Disclosure Agreement
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Confidentiality and Non-Disclosure Agreement for Employee
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="warning" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This is a legally binding agreement. Please read all clauses carefully before signing. 
              This agreement protects confidential company and client information.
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
                      <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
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
                    <Field name="dateOfJoining">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="date"
                          label="Date of Joining"
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="dateOfSigning">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="date"
                          label="Date of Signing"
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Confidentiality Clauses */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Description sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Confidentiality Clauses
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Alert severity="info" sx={{ mb: 3 }}>
                      <Typography variant="body2">
                        Please read through all confidentiality clauses carefully. You must understand and accept each clause before proceeding.
                      </Typography>
                    </Alert>
                  </Grid>
                  
                  {confidentialityClauses.map((clause, index) => (
                    <Grid item xs={12} key={clause.id}>
                      <Card variant="outlined" sx={{ mb: 2 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', fontSize: '1.1rem' }}>
                            {clause.id}. {clause.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                            {clause.content}
                          </Typography>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={values[`clause${clause.id}`] || false}
                                onChange={(e) => setFieldValue(`clause${clause.id}`, e.target.checked)}
                                color="primary"
                              />
                            }
                            label={`I have read and understood clause ${clause.id}`}
                          />
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}
                  
                  <Grid item xs={12}>
                    <Field name="confidentialityClauses">
                      {({ field }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              {...field}
                              checked={field.value}
                              onChange={(e) => setFieldValue('confidentialityClauses', e.target.checked)}
                              color="primary"
                            />
                          }
                          label="I have read, understood, and agree to all confidentiality clauses above"
                        />
                      )}
                    </Field>
                    {touched.confidentialityClauses && errors.confidentialityClauses && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.confidentialityClauses}
                      </Typography>
                    )}
                  </Grid>

                  {/* Digital Signature */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Digital Signature
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Alert severity="warning" sx={{ mb: 3 }}>
                      <Typography variant="body2">
                        <strong>Legal Notice:</strong> By typing your full name below, you are providing a digital signature that is legally binding 
                        and equivalent to a handwritten signature on a paper document.
                      </Typography>
                    </Alert>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="signature">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Digital Signature (Type your full name)"
                          variant="outlined"
                          placeholder="Type your full name as a digital signature"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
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
                          placeholder="Any additional comments or clarifications regarding this agreement"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Agreement Summary */}
                  {values.employeeName && values.signature && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mt: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                            Agreement Summary
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Employee:</strong> {values.employeeName}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Employee ID:</strong> {values.employeeId}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Date of Joining:</strong> {values.dateOfJoining}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Date of Signing:</strong> {values.dateOfSigning}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Digital Signature:</strong> {values.signature}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Clauses Accepted:</strong> {values.confidentialityClauses ? 'Yes' : 'No'}
                              </Typography>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  )}

                  {/* Legal Disclaimer */}
                  <Grid item xs={12}>
                    <Card variant="outlined" sx={{ backgroundColor: '#fff3e0', mt: 3 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom sx={{ color: '#e65100' }}>
                          <Warning sx={{ mr: 1, verticalAlign: 'middle' }} />
                          Legal Disclaimer
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                          This Non-Disclosure Agreement is a legally binding contract. By signing this agreement, you acknowledge that you have 
                          read, understood, and agree to be bound by all terms and conditions. This agreement will remain in effect during your 
                          employment and for 5 years after termination. Violation of this agreement may result in legal action and termination of employment.
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                </Grid>

                {/* Submit Button */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting || !values.confidentialityClauses || !values.signature}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit NDA Agreement'}
                  </Button>
                </Box>
                
                {(!values.confidentialityClauses || !values.signature) && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      Please accept all confidentiality clauses and provide your digital signature before submitting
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

export default NonDisclosureAgreementForm; 