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
  Radio,
  RadioGroup,
  FormLabel
} from '@mui/material';
import {
  Person,
  HealthAndSafety,
  FamilyRestroom,
  AccountBalance,
  Warning,
  Info,
  CheckCircle
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  dateOfBirth: Yup.date().required('Date of Birth is required'),
  address: Yup.string().required('Address is required'),
  fatherName: Yup.string().required('Father\'s Name is required'),
  motherName: Yup.string().required('Mother\'s Name is required'),
  nomineeName: Yup.string().when('hasNominee', {
    is: true,
    then: Yup.string().required('Nominee Name is required')
  }),
  nomineeRelationship: Yup.string().when('hasNominee', {
    is: true,
    then: Yup.string().required('Nominee Relationship is required')
  })
});

const ESICDeclarationForm = () => {
  const [hasInsurance, setHasInsurance] = useState(false);
  const [hasNominee, setHasNominee] = useState(false);

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', values);
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setHasInsurance(false);
      setHasNominee(false);
      alert('ESIC Declaration submitted successfully!');
    }, 2000);
  };

  return (
    <Box className="form-wrapper">
      <Card className="esic-declaration-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              ESIC Declaration Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Employee State Insurance Corporation declaration for employees under ESIC scheme
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This form is mandatory for employees covered under the ESIC scheme. 
              ESIC provides health insurance and medical benefits to employees and their families.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              dateOfBirth: '',
              gender: '',
              maritalStatus: '',
              address: '',
              city: '',
              state: '',
              pinCode: '',
              contactNumber: '',
              email: '',
              fatherName: '',
              motherName: '',
              spouseName: '',
              insuranceNumber: '',
              insuranceCompany: '',
              policyType: '',
              nomineeName: '',
              nomineeRelationship: '',
              nomineeDateOfBirth: '',
              nomineeContactNumber: '',
              nomineeAddress: '',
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
                    <FormControl fullWidth>
                      <InputLabel>Gender</InputLabel>
                      <Select
                        name="gender"
                        value={values.gender}
                        onChange={handleChange}
                        onBlur={handleBlur}
                      >
                        <MenuItem value="male">Male</MenuItem>
                        <MenuItem value="female">Female</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <FormControl fullWidth>
                      <InputLabel>Marital Status</InputLabel>
                      <Select
                        name="maritalStatus"
                        value={values.maritalStatus}
                        onChange={handleChange}
                        onBlur={handleBlur}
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
                      name="email"
                      label="Email Address"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Address Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      Address Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="address"
                      label="Present Address"
                      multiline
                      rows={3}
                      value={values.address}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.address && Boolean(errors.address)}
                      helperText={touched.address && errors.address}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      name="city"
                      label="City"
                      value={values.city}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      name="state"
                      label="State"
                      value={values.state}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      name="pinCode"
                      label="PIN Code"
                      value={values.pinCode}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Family Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <FamilyRestroom sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Family Information
                    </Typography>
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

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="spouseName"
                      label="Spouse Name (if applicable)"
                      value={values.spouseName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      disabled={values.maritalStatus !== 'married'}
                    />
                  </Grid>

                  {/* Insurance Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <HealthAndSafety sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Insurance Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={hasInsurance}
                          onChange={(e) => setHasInsurance(e.target.checked)}
                        />
                      }
                      label="Do you have any existing health insurance coverage?"
                    />
                  </Grid>

                  {hasInsurance && (
                    <Grid item xs={12}>
                      <Box className="insurance-details">
                        <Typography variant="h6" className="insurance-header">
                          <Info sx={{ mr: 1 }} />
                          Existing Insurance Details
                        </Typography>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              name="insuranceNumber"
                              label="Insurance Policy Number"
                              value={values.insuranceNumber}
                              onChange={handleChange}
                              onBlur={handleBlur}
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              name="insuranceCompany"
                              label="Insurance Company"
                              value={values.insuranceCompany}
                              onChange={handleChange}
                              onBlur={handleBlur}
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <FormControl fullWidth>
                              <InputLabel>Policy Type</InputLabel>
                              <Select
                                name="policyType"
                                value={values.policyType}
                                onChange={handleChange}
                                onBlur={handleBlur}
                              >
                                <MenuItem value="individual">Individual</MenuItem>
                                <MenuItem value="family">Family Floater</MenuItem>
                                <MenuItem value="group">Group Insurance</MenuItem>
                                <MenuItem value="other">Other</MenuItem>
                              </Select>
                            </FormControl>
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                  )}

                  {/* Nominee Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <AccountBalance sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Nominee Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={hasNominee}
                          onChange={(e) => setHasNominee(e.target.checked)}
                        />
                      }
                      label="Do you want to nominate someone for ESIC benefits?"
                    />
                  </Grid>

                  {hasNominee && (
                    <Grid item xs={12}>
                      <Box className="field-group">
                        <Typography variant="subtitle1" className="field-group-title">
                          Nominee Details
                        </Typography>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              name="nomineeName"
                              label="Nominee Name"
                              value={values.nomineeName}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={touched.nomineeName && Boolean(errors.nomineeName)}
                              helperText={touched.nomineeName && errors.nomineeName}
                              required
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              name="nomineeRelationship"
                              label="Relationship with Employee"
                              value={values.nomineeRelationship}
                              onChange={handleChange}
                              onBlur={handleBlur}
                              error={touched.nomineeRelationship && Boolean(errors.nomineeRelationship)}
                              helperText={touched.nomineeRelationship && errors.nomineeRelationship}
                              required
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              name="nomineeDateOfBirth"
                              label="Nominee Date of Birth"
                              type="date"
                              InputLabelProps={{ shrink: true }}
                              value={values.nomineeDateOfBirth}
                              onChange={handleChange}
                              onBlur={handleBlur}
                            />
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              name="nomineeContactNumber"
                              label="Nominee Contact Number"
                              value={values.nomineeContactNumber}
                              onChange={handleChange}
                              onBlur={handleBlur}
                            />
                          </Grid>

                          <Grid item xs={12}>
                            <TextField
                              fullWidth
                              name="nomineeAddress"
                              label="Nominee Address"
                              multiline
                              rows={2}
                              value={values.nomineeAddress}
                              onChange={handleChange}
                              onBlur={handleBlur}
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                  )}

                  {/* Declaration */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Declaration
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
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
                        <strong>Declaration:</strong> I hereby declare that all the information provided above is true, 
                        correct, and complete to the best of my knowledge. I understand that any false or misleading 
                        information may result in the rejection of my ESIC application or legal consequences.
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
                        {isSubmitting ? 'Submitting...' : 'Submit ESIC Declaration'}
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

export default ESICDeclarationForm; 