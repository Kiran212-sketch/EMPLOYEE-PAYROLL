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
  Stepper,
  Step,
  StepLabel,
  Card,
  CardContent,
  AppBar,
  Toolbar,
  IconButton,
  Divider
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Send,
  Person,
  School,
  Work,
  ContactPhone,
  Home,
  Cake,
  Wc,
  AttachMoney,
  Schedule,
  People,
  Edit
} from '@mui/icons-material';

const JobApplicationForm = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [formData, setFormData] = useState({});

  const steps = [
    'Personal Information',
    'Educational Background',
    'Employment History',
    'Skills & References',
    'Review & Submit'
  ];

  const validationSchema = Yup.object({
    fullName: Yup.string().required('Full name is required'),
    positionApplied: Yup.string().required('Position applied for is required'),
    dateOfApplication: Yup.date().required('Date of application is required'),
    contactNumber: Yup.string()
      .matches(/^[0-9]{10}$/, 'Contact number must be 10 digits')
      .required('Contact number is required'),
    emailAddress: Yup.string().email('Invalid email address').required('Email is required'),
    currentAddress: Yup.string().required('Current address is required'),
    permanentAddress: Yup.string().required('Permanent address is required'),
    dateOfBirth: Yup.date().required('Date of birth is required'),
    gender: Yup.string().required('Gender is required'),
    expectedSalary: Yup.number().positive('Salary must be positive').required('Expected salary is required'),
    noticePeriod: Yup.string().required('Notice period is required')
  });

  const initialValues = {
    fullName: '',
    positionApplied: '',
    dateOfApplication: new Date().toISOString().split('T')[0],
    contactNumber: '',
    emailAddress: '',
    currentAddress: '',
    permanentAddress: '',
    dateOfBirth: '',
    gender: '',
    educationalQualifications: [
      {
        degree: '',
        institution: '',
        year: '',
        marks: ''
      }
    ],
    previousEmployment: [
      {
        companyName: '',
        designation: '',
        duration: '',
        reasonForLeaving: ''
      }
    ],
    skills: '',
    certifications: '',
    expectedSalary: '',
    noticePeriod: '',
    references: [
      {
        name: '',
        contact: '',
        relationship: ''
      }
    ]
  };

  const handleNext = () => {
    setActiveStep((prevStep) => prevStep + 1);
  };

  const handleBack = () => {
    setActiveStep((prevStep) => prevStep - 1);
  };

  const handleSubmit = (values, { setSubmitting }) => {
    console.log('Form submitted:', values);
    setFormData(values);
    setSubmitting(false);
    // Here you would typically send the data to your backend
    alert('Job application submitted successfully!');
  };

  const renderPersonalInfo = () => (
    <Grid container spacing={3}>
      <Grid item xs={12} sm={6}>
        <Field name="fullName">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Full Name"
              variant="outlined"
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Field name="positionApplied">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Position Applied For"
              variant="outlined"
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Field name="dateOfApplication">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              type="date"
              label="Date of Application"
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Field name="contactNumber">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Contact Number"
              variant="outlined"
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12}>
        <Field name="emailAddress">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Email Address"
              variant="outlined"
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12}>
        <Field name="currentAddress">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Current Address"
              variant="outlined"
              multiline
              rows={3}
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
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
            />
          )}
        </Field>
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
    </Grid>
  );

  const renderEducationalBackground = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Educational Qualifications
        </Typography>
      </Grid>
      {initialValues.educationalQualifications.map((_, index) => (
        <Grid item xs={12} key={index}>
          <Card variant="outlined">
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Field name={`educationalQualifications.${index}.degree`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Degree/Course"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field name={`educationalQualifications.${index}.institution`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Institution"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field name={`educationalQualifications.${index}.year`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Year of Completion"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field name={`educationalQualifications.${index}.marks`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Marks/Percentage"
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
    </Grid>
  );

  const renderEmploymentHistory = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Previous Employment Details
        </Typography>
      </Grid>
      {initialValues.previousEmployment.map((_, index) => (
        <Grid item xs={12} key={index}>
          <Card variant="outlined">
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <Field name={`previousEmployment.${index}.companyName`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Company Name"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field name={`previousEmployment.${index}.designation`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Designation"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field name={`previousEmployment.${index}.duration`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Duration (Years)"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Field name={`previousEmployment.${index}.reasonForLeaving`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Reason for Leaving"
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
    </Grid>
  );

  const renderSkillsAndReferences = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Skills & Certifications
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Field name="skills">
          {({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Skills"
              variant="outlined"
              multiline
              rows={3}
              placeholder="List your technical and soft skills"
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12}>
        <Field name="certifications">
          {({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Certifications"
              variant="outlined"
              multiline
              rows={3}
              placeholder="List any professional certifications"
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Field name="expectedSalary">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Expected Salary (Annual)"
              variant="outlined"
              type="number"
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      <Grid item xs={12} sm={6}>
        <Field name="noticePeriod">
          {({ field, meta }) => (
            <FormControl fullWidth error={meta.touched && meta.error}>
              <InputLabel>Notice Period</InputLabel>
              <Select {...field} label="Notice Period">
                <MenuItem value="immediate">Immediate</MenuItem>
                <MenuItem value="15-days">15 Days</MenuItem>
                <MenuItem value="30-days">30 Days</MenuItem>
                <MenuItem value="60-days">60 Days</MenuItem>
                <MenuItem value="90-days">90 Days</MenuItem>
              </Select>
              {meta.touched && meta.error && (
                <FormHelperText>{meta.error}</FormHelperText>
              )}
            </FormControl>
          )}
        </Field>
      </Grid>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          References
        </Typography>
      </Grid>
      {initialValues.references.map((_, index) => (
        <Grid item xs={12} key={index}>
          <Card variant="outlined">
            <CardContent>
              <Grid container spacing={2}>
                <Grid item xs={12} sm={4}>
                  <Field name={`references.${index}.name`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Reference Name"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Field name={`references.${index}.contact`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Contact Number"
                        variant="outlined"
                      />
                    )}
                  </Field>
                </Grid>
                <Grid item xs={12} sm={4}>
                  <Field name={`references.${index}.relationship`}>
                    {({ field }) => (
                      <TextField
                        {...field}
                        fullWidth
                        label="Relationship"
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
    </Grid>
  );

  const renderReviewAndSubmit = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Review Your Application
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          Please review all the information before submitting your application.
        </Typography>
      </Grid>
      <Grid item xs={12}>
        <Card variant="outlined">
          <CardContent>
            <Typography variant="body1">
              <strong>Full Name:</strong> {formData.fullName}
            </Typography>
            <Typography variant="body1">
              <strong>Position Applied:</strong> {formData.positionApplied}
            </Typography>
            <Typography variant="body1">
              <strong>Email:</strong> {formData.emailAddress}
            </Typography>
            <Typography variant="body1">
              <strong>Contact:</strong> {formData.contactNumber}
            </Typography>
          </CardContent>
        </Card>
      </Grid>
    </Grid>
  );

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return renderPersonalInfo();
      case 1:
        return renderEducationalBackground();
      case 2:
        return renderEmploymentHistory();
      case 3:
        return renderSkillsAndReferences();
      case 4:
        return renderReviewAndSubmit();
      default:
        return 'Unknown step';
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
            Job Application Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ isSubmitting, values, setFieldValue }) => (
              <Form>
                {getStepContent(activeStep)}

                {/* Navigation Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                  <Button
                    disabled={activeStep === 0}
                    onClick={handleBack}
                    variant="outlined"
                    startIcon={<ArrowBack />}
                  >
                    Back
                  </Button>
                  
                  <Box>
                    {activeStep === steps.length - 1 ? (
                      <Button
                        type="submit"
                        variant="contained"
                        disabled={isSubmitting}
                        startIcon={<Send />}
                        sx={{ mr: 2 }}
                      >
                        Submit Application
                      </Button>
                    ) : (
                      <Button
                        variant="contained"
                        onClick={handleNext}
                        startIcon={<Save />}
                      >
                        Next
                      </Button>
                    )}
                  </Box>
                </Box>
              </Form>
            )}
          </Formik>
        </Paper>
      </Container>
    </Box>
  );
};

export default JobApplicationForm; 