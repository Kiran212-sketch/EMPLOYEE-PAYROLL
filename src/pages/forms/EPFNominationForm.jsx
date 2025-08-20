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
  Radio,
  RadioGroup
} from '@mui/material';
import {
  Person,
  FamilyRestroom,
  AccountBalance,
  Add,
  Delete,
  Warning,
  Info
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  pfAccountNumber: Yup.string().required('PF Account Number is required'),
  dateOfBirth: Yup.date().required('Date of Birth is required'),
  gender: Yup.string().required('Gender is required'),
  maritalStatus: Yup.string().required('Marital Status is required'),
  fatherName: Yup.string().required('Father\'s Name is required'),
  motherName: Yup.string().required('Mother\'s Name is required'),
  nominees: Yup.array().min(1, 'At least one nominee is required')
});

const EPFNominationForm = () => {
  const [nominees, setNominees] = useState([
    {
      id: 1,
      name: '',
      relationship: '',
      dateOfBirth: '',
      gender: '',
      share: 100,
      isMinor: false,
      guardianName: '',
      guardianRelationship: '',
      guardianAddress: ''
    }
  ]);

  const addNominee = () => {
    const newNominee = {
      id: Date.now(),
      name: '',
      relationship: '',
      dateOfBirth: '',
      gender: '',
      share: 0,
      isMinor: false,
      guardianName: '',
      guardianRelationship: '',
      guardianAddress: ''
    };
    setNominees([...nominees, newNominee]);
  };

  const removeNominee = (id) => {
    if (nominees.length > 1) {
      setNominees(nominees.filter(nominee => nominee.id !== id));
    }
  };

  const updateNominee = (id, field, value) => {
    setNominees(prev => prev.map(nominee => 
      nominee.id === id ? { ...nominee, [field]: value } : nominee
    ));
  };

  const calculateTotalShare = () => {
    return nominees.reduce((total, nominee) => total + (nominee.share || 0), 0);
  };

  const getTotalShareColor = () => {
    const total = calculateTotalShare();
    if (total === 100) return 'success';
    if (total > 100) return 'error';
    return 'warning';
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, nominees });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setNominees([{
        id: 1,
        name: '',
        relationship: '',
        dateOfBirth: '',
        gender: '',
        share: 100,
        isMinor: false,
        guardianName: '',
        guardianRelationship: '',
        guardianAddress: ''
      }]);
      alert('EPF Nomination submitted successfully!');
    }, 2000);
  };

  return (
    <Box className="form-wrapper">
      <Card className="epf-nomination-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              EPF Nomination (Form 2)
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Nomination for Provident Fund benefits
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This form is mandatory for all EPF members. 
              Nomination ensures your PF benefits are distributed as per your wishes.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              pfAccountNumber: '',
              dateOfBirth: '',
              gender: '',
              maritalStatus: '',
              fatherName: '',
              motherName: '',
              address: '',
              contactNumber: '',
              email: ''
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
                      label="Employee Name (as per official records)"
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
                      name="pfAccountNumber"
                      label="PF Account Number"
                      value={values.pfAccountNumber}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.pfAccountNumber && Boolean(errors.pfAccountNumber)}
                      helperText={touched.pfAccountNumber && errors.pfAccountNumber}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="dateOfBirth"
                      label="Date of Birth"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.dateOfBirth}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.dateOfBirth && Boolean(errors.dateOfBirth)}
                      helperText={touched.dateOfBirth && errors.dateOfBirth}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth required>
                      <InputLabel>Gender</InputLabel>
                      <Select
                        name="gender"
                        value={values.gender}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.gender && Boolean(errors.gender)}
                      >
                        <MenuItem value="male">Male</MenuItem>
                        <MenuItem value="female">Female</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth required>
                      <InputLabel>Marital Status</InputLabel>
                      <Select
                        name="maritalStatus"
                        value={values.maritalStatus}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        error={touched.maritalStatus && Boolean(errors.maritalStatus)}
                      >
                        <MenuItem value="single">Single</MenuItem>
                        <MenuItem value="married">Married</MenuItem>
                        <MenuItem value="divorced">Divorced</MenuItem>
                        <MenuItem value="widowed">Widowed</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="contactNumber"
                      label="Contact Number"
                      value={values.contactNumber}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="fatherName"
                      label="Father's Name"
                      value={values.fatherName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.fatherName && Boolean(errors.fatherName)}
                      helperText={touched.fatherName && errors.fatherName}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="motherName"
                      label="Mother's Name"
                      value={values.motherName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.motherName && Boolean(errors.motherName)}
                      helperText={touched.motherName && errors.motherName}
                      required
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="address"
                      label="Address"
                      multiline
                      rows={3}
                      value={values.address}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="email"
                      label="Email Address"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Nominees Section */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" sx={{ color: 'primary.main' }}>
                        <FamilyRestroom sx={{ mr: 1, verticalAlign: 'middle' }} />
                        Nominees
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={addNominee}
                        sx={{ borderRadius: 2 }}
                      >
                        Add Nominee
                      </Button>
                    </Box>
                  </Grid>

                  {nominees.map((nominee, index) => (
                    <Grid item xs={12} key={nominee.id}>
                      <Card variant="outlined" className="nominee-card">
                        <CardContent>
                          <Box className="dynamic-field-header">
                            <Typography variant="subtitle1" className="dynamic-field-title">
                              Nominee {index + 1}
                            </Typography>
                            {nominees.length > 1 && (
                              <IconButton
                                onClick={() => removeNominee(nominee.id)}
                                color="error"
                                size="small"
                                className="nominee-remove"
                              >
                                <Delete />
                              </IconButton>
                            )}
                          </Box>

                          <Grid container spacing={2}>
                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                label="Nominee Name"
                                value={nominee.name}
                                onChange={(e) => updateNominee(nominee.id, 'name', e.target.value)}
                                required
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                label="Relationship with Employee"
                                value={nominee.relationship}
                                onChange={(e) => updateNominee(nominee.id, 'relationship', e.target.value)}
                                required
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                label="Date of Birth"
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                value={nominee.dateOfBirth}
                                onChange={(e) => updateNominee(nominee.id, 'dateOfBirth', e.target.value)}
                                required
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <FormControl fullWidth required>
                                <InputLabel>Gender</InputLabel>
                                <Select
                                  value={nominee.gender}
                                  onChange={(e) => updateNominee(nominee.id, 'gender', e.target.value)}
                                >
                                  <MenuItem value="male">Male</MenuItem>
                                  <MenuItem value="female">Female</MenuItem>
                                  <MenuItem value="other">Other</MenuItem>
                                </Select>
                              </FormControl>
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                label="Share Percentage (%)"
                                type="number"
                                value={nominee.share}
                                onChange={(e) => updateNominee(nominee.id, 'share', parseFloat(e.target.value) || 0)}
                                inputProps={{ min: 0, max: 100, step: 0.01 }}
                                required
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    checked={nominee.isMinor}
                                    onChange={(e) => updateNominee(nominee.id, 'isMinor', e.target.checked)}
                                  />
                                }
                                label="Nominee is a minor"
                              />
                            </Grid>

                            {/* Guardian Details for Minor Nominees */}
                            {nominee.isMinor && (
                              <>
                                <Grid item xs={12}>
                                  <Typography variant="subtitle2" sx={{ color: 'primary.main', mb: 1 }}>
                                    Guardian Details (Required for minor nominees)
                                  </Typography>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                  <TextField
                                    fullWidth
                                    label="Guardian Name"
                                    value={nominee.guardianName}
                                    onChange={(e) => updateNominee(nominee.id, 'guardianName', e.target.value)}
                                    required={nominee.isMinor}
                                  />
                                </Grid>

                                <Grid item xs={12} md={6}>
                                  <TextField
                                    fullWidth
                                    label="Relationship with Nominee"
                                    value={nominee.guardianRelationship}
                                    onChange={(e) => updateNominee(nominee.id, 'guardianRelationship', e.target.value)}
                                    required={nominee.isMinor}
                                  />
                                </Grid>

                                <Grid item xs={12}>
                                  <TextField
                                    fullWidth
                                    label="Guardian Address"
                                    multiline
                                    rows={2}
                                    value={nominee.guardianAddress}
                                    onChange={(e) => updateNominee(nominee.id, 'guardianAddress', e.target.value)}
                                    required={nominee.isMinor}
                                  />
                                </Grid>
                              </>
                            )}
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}

                  {/* Share Summary */}
                  <Grid item xs={12}>
                    <Box className="summary-section">
                      <Typography variant="h6" className="summary-title">
                        <AccountBalance sx={{ mr: 1 }} />
                        Nomination Share Summary
                      </Typography>
                      
                      <Box className="summary-item">
                        <span className="summary-label">Total Share Allocated:</span>
                        <span className="summary-value">
                          <Chip
                            label={`${calculateTotalShare()}%`}
                            color={getTotalShareColor()}
                            variant="outlined"
                          />
                        </span>
                      </Box>

                      {calculateTotalShare() !== 100 && (
                        <Alert severity={getTotalShareColor()} sx={{ mt: 2 }}>
                          {calculateTotalShare() < 100 
                            ? `Total share is ${100 - calculateTotalShare()}% less than 100%. Please adjust nominee shares.`
                            : `Total share exceeds 100% by ${calculateTotalShare() - 100}%. Please reduce nominee shares.`
                          }
                        </Alert>
                      )}

                      {calculateTotalShare() === 100 && (
                        <Alert severity="success" sx={{ mt: 2 }}>
                          Nomination share allocation is complete and balanced.
                        </Alert>
                      )}
                    </Box>
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={isSubmitting || calculateTotalShare() !== 100}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit EPF Nomination'}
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

export default EPFNominationForm; 