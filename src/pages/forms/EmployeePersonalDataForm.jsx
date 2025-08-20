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
  FormControlLabel,
  Checkbox,
  AppBar,
  Toolbar,
  IconButton,
  Card,
  CardContent,
  Divider,
  Chip,
  Alert
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Person,
  ContactPhone,
  Email,
  Home,
  Cake,
  Wc,
  Favorite,
  People,
  Emergency,
  Security
} from '@mui/icons-material';

const EmployeePersonalDataForm = () => {
  const navigate = useNavigate();
  const [hasSpouse, setHasSpouse] = useState(false);
  const [hasDependents, setHasDependents] = useState(false);

  const validationSchema = Yup.object({
    employeeId: Yup.string().required('Employee ID is required'),
    fullName: Yup.string().required('Full name is required'),
    fathersName: Yup.string().required('Father\'s name is required'),
    mothersName: Yup.string().required('Mother\'s name is required'),
    dateOfBirth: Yup.date().required('Date of birth is required'),
    gender: Yup.string().required('Gender is required'),
    bloodGroup: Yup.string().required('Blood group is required'),
    maritalStatus: Yup.string().required('Marital status is required'),
    nationality: Yup.string().required('Nationality is required'),
    contactNumber: Yup.string()
      .matches(/^[0-9]{10}$/, 'Contact number must be 10 digits')
      .required('Contact number is required'),
    alternateContact: Yup.string()
      .matches(/^[0-9]{10}$/, 'Alternate contact must be 10 digits'),
    officialEmail: Yup.string().email('Invalid official email').required('Official email is required'),
    personalEmail: Yup.string().email('Invalid personal email'),
    presentAddress: Yup.string().required('Present address is required'),
    permanentAddress: Yup.string().required('Permanent address is required'),
    emergencyContactName: Yup.string().required('Emergency contact name is required'),
    emergencyContactRelationship: Yup.string().required('Emergency contact relationship is required'),
    emergencyContactNumber: Yup.string()
      .matches(/^[0-9]{10}$/, 'Emergency contact must be 10 digits')
      .required('Emergency contact number is required')
  });

  const initialValues = {
    employeeId: '',
    fullName: '',
    fathersName: '',
    mothersName: '',
    spouseName: '',
    dateOfBirth: '',
    gender: '',
    bloodGroup: '',
    maritalStatus: '',
    nationality: '',
    contactNumber: '',
    alternateContact: '',
    officialEmail: '',
    personalEmail: '',
    presentAddress: '',
    permanentAddress: '',
    emergencyContactName: '',
    emergencyContactRelationship: '',
    emergencyContactNumber: '',
    dependents: [
      {
        name: '',
        relationship: '',
        dateOfBirth: '',
        occupation: ''
      }
    ]
  };

  const bloodGroups = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-'];
  const maritalStatuses = ['Single', 'Married', 'Divorced', 'Widowed', 'Separated'];
  const nationalities = ['Indian', 'American', 'British', 'Canadian', 'Australian', 'Other'];
  const relationships = ['Father', 'Mother', 'Spouse', 'Son', 'Daughter', 'Brother', 'Sister', 'Other'];

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Employee personal data submitted:', values);
    setSubmitting(false);
    alert('Employee personal data submitted successfully!');
    resetForm();
  };

  const addDependent = (setFieldValue, values) => {
    const newDependents = [...values.dependents, {
      name: '',
      relationship: '',
      dateOfBirth: '',
      occupation: ''
    }];
    setFieldValue('dependents', newDependents);
  };

  const removeDependent = (setFieldValue, values, index) => {
    const newDependents = values.dependents.filter((_, i) => i !== index);
    setFieldValue('dependents', newDependents);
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
            Employee Personal Data Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Employee Personal Data Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Complete your personal information for HR records
            </Typography>
          </Box>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, isSubmitting, setFieldValue, errors, touched }) => (
              <Form>
                <Grid container spacing={3}>
                  {/* Basic Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
                      <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Basic Information
                    </Typography>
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
                    <Field name="fullName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Full Name (as per official documents)"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="fathersName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Father's Name"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="mothersName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Mother's Name"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="maritalStatus">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Marital Status</InputLabel>
                          <Select {...field} label="Marital Status">
                            {maritalStatuses.map((status) => (
                              <MenuItem key={status} value={status}>
                                {status}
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
                    <Field name="spouseName">
                      {({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Spouse's Name"
                          variant="outlined"
                          disabled={values.maritalStatus !== 'Married'}
                          placeholder={values.maritalStatus === 'Married' ? "Enter spouse's name" : "Not applicable"}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Personal Details */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Cake sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Personal Details
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="dateOfBirth">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="date"
                          label="Date of Birth"
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="gender">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Gender</InputLabel>
                          <Select {...field} label="Gender">
                            <MenuItem value="male">Male</MenuItem>
                            <MenuItem value="female">Female</MenuItem>
                            <MenuItem value="other">Other</MenuItem>
                          </Select>
                          {meta.touched && meta.error && (
                            <FormHelperText>{meta.error}</FormHelperText>
                          )}
                        </FormControl>
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="bloodGroup">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Blood Group</InputLabel>
                          <Select {...field} label="Blood Group">
                            {bloodGroups.map((group) => (
                              <MenuItem key={group} value={group}>
                                {group}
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
                    <Field name="nationality">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Nationality</InputLabel>
                          <Select {...field} label="Nationality">
                            {nationalities.map((nationality) => (
                              <MenuItem key={nationality} value={nationality}>
                                {nationality}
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

                  {/* Contact Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <ContactPhone sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Contact Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="contactNumber">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Primary Contact Number"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="alternateContact">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Alternate Contact Number"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="officialEmail">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Official Email"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="personalEmail">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Personal Email (Optional)"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Address Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Home sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Address Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="presentAddress">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Present Address (with PIN code)"
                          variant="outlined"
                          multiline
                          rows={3}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Enter your current residential address with PIN code"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={values.presentAddress === values.permanentAddress}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFieldValue('permanentAddress', values.presentAddress);
                            } else {
                              setFieldValue('permanentAddress', '');
                            }
                          }}
                        />
                      }
                      label="Same as present address"
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="permanentAddress">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Permanent Address"
                          variant="outlined"
                          multiline
                          rows={3}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Enter your permanent address"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Emergency Contact */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Emergency sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Emergency Contact
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={4}>
                    <Field name="emergencyContactName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Emergency Contact Person Name"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={4}>
                    <Field name="emergencyContactRelationship">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Relationship</InputLabel>
                          <Select {...field} label="Relationship">
                            {relationships.map((rel) => (
                              <MenuItem key={rel} value={rel}>
                                {rel}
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
                  
                  <Grid item xs={12} sm={4}>
                    <Field name="emergencyContactNumber">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Emergency Contact Number"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Dependents Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <People sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Dependents Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={hasDependents}
                          onChange={(e) => setHasDependents(e.target.checked)}
                        />
                      }
                      label="I have dependents to declare"
                    />
                  </Grid>
                  
                  {hasDependents && (
                    <>
                      {values.dependents.map((_, index) => (
                        <Grid item xs={12} key={index}>
                          <Card variant="outlined">
                            <CardContent>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6">
                                  Dependent {index + 1}
                                </Typography>
                                {values.dependents.length > 1 && (
                                  <Button
                                    variant="outlined"
                                    color="error"
                                    size="small"
                                    onClick={() => removeDependent(setFieldValue, values, index)}
                                  >
                                    Remove
                                  </Button>
                                )}
                              </Box>
                              <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                  <Field name={`dependents.${index}.name`}>
                                    {({ field }) => (
                                      <TextField
                                        {...field}
                                        fullWidth
                                        label="Dependent Name"
                                        variant="outlined"
                                      />
                                    )}
                                  </Field>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <Field name={`dependents.${index}.relationship`}>
                                    {({ field }) => (
                                      <FormControl fullWidth>
                                        <InputLabel>Relationship</InputLabel>
                                        <Select {...field} label="Relationship">
                                          <MenuItem value="son">Son</MenuItem>
                                          <MenuItem value="daughter">Daughter</MenuItem>
                                          <MenuItem value="spouse">Spouse</MenuItem>
                                          <MenuItem value="parent">Parent</MenuItem>
                                          <MenuItem value="other">Other</MenuItem>
                                        </Select>
                                      </FormControl>
                                    )}
                                  </Field>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <Field name={`dependents.${index}.dateOfBirth`}>
                                    {({ field }) => (
                                      <TextField
                                        {...field}
                                        fullWidth
                                        type="date"
                                        label="Date of Birth"
                                        variant="outlined"
                                        InputLabelProps={{ shrink: true }}
                                      />
                                    )}
                                  </Field>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <Field name={`dependents.${index}.occupation`}>
                                    {({ field }) => (
                                      <TextField
                                        {...field}
                                        fullWidth
                                        label="Occupation"
                                        variant="outlined"
                                      />
                                    )}
                                  </Field>
                                </Grid>
                              </Grid>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                      
                      <Grid item xs={12}>
                        <Button
                          variant="outlined"
                          onClick={() => addDependent(setFieldValue, values)}
                          sx={{ mt: 2 }}
                        >
                          Add Another Dependent
                        </Button>
                      </Grid>
                    </>
                  )}
                </Grid>

                {/* Submit Button */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Saving...' : 'Save Personal Data'}
                  </Button>
                </Box>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
};

export default EmployeePersonalDataForm; 