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
  Radio,
  RadioGroup,
  Divider,
  Alert,
  Chip,
  Rating
} from '@mui/material';
import {
  ArrowBack,
  Save,
  ExitToApp,
  Feedback,
  Work,
  People,
  Business,
  TrendingDown,
  CheckCircle
} from '@mui/icons-material';

const ExitInterviewForm = () => {
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState('basic');

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    dateOfInterview: Yup.date().required('Date of interview is required'),
    lastWorkingDay: Yup.date().required('Last working day is required'),
    reasonForLeaving: Yup.string().required('Reason for leaving is required'),
    workEnvironmentRating: Yup.number().min(1, 'Please provide a rating').required('Work environment rating is required'),
    managementRating: Yup.number().min(1, 'Please provide a rating').required('Management rating is required'),
    cultureRating: Yup.number().min(1, 'Please provide a rating').required('Company culture rating is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    designation: '',
    dateOfInterview: new Date().toISOString().split('T')[0],
    lastWorkingDay: '',
    reasonForLeaving: '',
    workEnvironmentRating: 0,
    managementRating: 0,
    cultureRating: 0,
    primaryReason: '',
    secondaryReasons: [],
    workEnvironmentFeedback: '',
    managementFeedback: '',
    cultureFeedback: '',
    suggestions: '',
    rehireRecommendation: '',
    additionalComments: '',
    interviewConductedBy: '',
    followUpRequired: false,
    followUpDetails: ''
  };

  const reasonsForLeaving = [
    'Better career opportunity',
    'Higher salary/compensation',
    'Relocation',
    'Personal reasons',
    'Health issues',
    'Work-life balance',
    'Job dissatisfaction',
    'Company restructuring',
    'Retirement',
    'Other'
  ];

  const primaryReasons = [
    'Career Growth',
    'Compensation',
    'Work Environment',
    'Management',
    'Company Culture',
    'Personal Development',
    'Work-Life Balance',
    'Other'
  ];

  const ratingLabels = {
    1: 'Very Poor',
    2: 'Poor',
    3: 'Average',
    4: 'Good',
    5: 'Excellent'
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Exit interview submitted:', values);
    setSubmitting(false);
    alert('Exit interview form submitted successfully!');
    resetForm();
  };

  const renderBasicInfo = () => (
    <>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
          <ExitToApp sx={{ mr: 1, verticalAlign: 'middle' }} />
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
        <Field name="dateOfInterview">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              type="date"
              label="Date of Interview"
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Field name="lastWorkingDay">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              type="date"
              label="Last Working Day"
              variant="outlined"
              InputLabelProps={{ shrink: true }}
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
            />
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="interviewConductedBy">
          {({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Interview Conducted By"
              variant="outlined"
              placeholder="Name of HR/Manager conducting the interview"
            />
          )}
        </Field>
      </Grid>
    </>
  );

  const renderReasonsForLeaving = () => (
    <>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <TrendingDown sx={{ mr: 1, verticalAlign: 'middle' }} />
          Reasons for Leaving
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="primaryReason">
          {({ field, meta }) => (
            <FormControl fullWidth error={meta.touched && meta.error}>
              <InputLabel>Primary Reason for Leaving</InputLabel>
              <Select {...field} label="Primary Reason for Leaving">
                {primaryReasons.map((reason) => (
                  <MenuItem key={reason} value={reason}>
                    {reason}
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
      
      <Grid item xs={12}>
        <Field name="reasonForLeaving">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Detailed Reason for Leaving"
              variant="outlined"
              multiline
              rows={3}
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
              placeholder="Please provide a detailed explanation of why you are leaving the organization"
            />
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12}>
        <Typography variant="subtitle1" gutterBottom>
          Secondary Factors (Select all that apply):
        </Typography>
        <Grid container spacing={1}>
          {reasonsForLeaving.map((reason) => (
            <Grid item xs={12} sm={6} key={reason}>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={initialValues.secondaryReasons.includes(reason)}
                    onChange={(e) => {
                      const newReasons = e.target.checked
                        ? [...initialValues.secondaryReasons, reason]
                        : initialValues.secondaryReasons.filter(r => r !== reason);
                      // Update the form value
                    }}
                  />
                }
                label={reason}
              />
            </Grid>
          ))}
        </Grid>
      </Grid>
    </>
  );

  const renderFeedback = () => (
    <>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <Feedback sx={{ mr: 1, verticalAlign: 'middle' }} />
          Feedback & Ratings
        </Typography>
      </Grid>
      
      {/* Work Environment Rating */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Work Environment
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Rate your overall experience with the work environment, facilities, and workplace conditions
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating
                name="workEnvironmentRating"
                value={initialValues.workEnvironmentRating}
                onChange={(event, newValue) => {
                  // Update form value
                }}
                size="large"
              />
              <Typography variant="h6" sx={{ ml: 2, fontWeight: '600' }}>
                {initialValues.workEnvironmentRating > 0 ? ratingLabels[initialValues.workEnvironmentRating] : 'Not Rated'}
              </Typography>
            </Box>
            <Field name="workEnvironmentFeedback">
              {({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Work Environment Feedback"
                  variant="outlined"
                  multiline
                  rows={2}
                  placeholder="Please provide specific feedback about the work environment"
                />
              )}
            </Field>
          </CardContent>
        </Card>
      </Grid>
      
      {/* Management Rating */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Management & Leadership
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Rate your experience with management, leadership, and decision-making processes
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating
                name="managementRating"
                value={initialValues.managementRating}
                onChange={(event, newValue) => {
                  // Update form value
                }}
                size="large"
              />
              <Typography variant="h6" sx={{ ml: 2, fontWeight: '600' }}>
                {initialValues.managementRating > 0 ? ratingLabels[initialValues.managementRating] : 'Not Rated'}
              </Typography>
            </Box>
            <Field name="managementFeedback">
              {({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Management Feedback"
                  variant="outlined"
                  multiline
                  rows={2}
                  placeholder="Please provide specific feedback about management and leadership"
                />
              )}
            </Field>
          </CardContent>
        </Card>
      </Grid>
      
      {/* Company Culture Rating */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Company Culture
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
              Rate your experience with company culture, values, and organizational atmosphere
            </Typography>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
              <Rating
                name="cultureRating"
                value={initialValues.cultureRating}
                onChange={(event, newValue) => {
                  // Update form value
                }}
                size="large"
              />
              <Typography variant="h6" sx={{ ml: 2, fontWeight: '600' }}>
                {initialValues.cultureRating > 0 ? ratingLabels[initialValues.cultureRating] : 'Not Rated'}
              </Typography>
            </Box>
            <Field name="cultureFeedback">
              {({ field }) => (
                <TextField
                  {...field}
                  fullWidth
                  label="Company Culture Feedback"
                  variant="outlined"
                  multiline
                  rows={2}
                  placeholder="Please provide specific feedback about company culture"
                />
              )}
            </Field>
          </CardContent>
        </Card>
      </Grid>
    </>
  );

  const renderSuggestions = () => (
    <>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <Business sx={{ mr: 1, verticalAlign: 'middle' }} />
          Suggestions & Recommendations
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="suggestions">
          {({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Suggestions for Improvement"
              variant="outlined"
              multiline
              rows={4}
              placeholder="What suggestions do you have for improving the organization, processes, or workplace?"
            />
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="rehireRecommendation">
          {({ field }) => (
            <FormControl fullWidth>
              <InputLabel>Would you recommend this company to others?</InputLabel>
              <Select {...field} label="Would you recommend this company to others?">
                <MenuItem value="definitely">Definitely Yes</MenuItem>
                <MenuItem value="probably">Probably Yes</MenuItem>
                <MenuItem value="not-sure">Not Sure</MenuItem>
                <MenuItem value="probably-not">Probably Not</MenuItem>
                <MenuItem value="definitely-not">Definitely Not</MenuItem>
              </Select>
            </FormControl>
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="additionalComments">
          {({ field }) => (
            <TextField
              {...field}
              fullWidth
              label="Additional Comments"
              variant="outlined"
              multiline
              rows={3}
              placeholder="Any other comments, feedback, or suggestions you would like to share"
            />
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Checkbox
              checked={initialValues.followUpRequired}
              onChange={(e) => {
                // Update form value
              }}
            />
          }
          label="Follow-up required after exit"
        />
      </Grid>
      
      {initialValues.followUpRequired && (
        <Grid item xs={12}>
          <Field name="followUpDetails">
            {({ field }) => (
              <TextField
                {...field}
                fullWidth
                label="Follow-up Details"
                variant="outlined"
                multiline
                rows={2}
                placeholder="Please specify what follow-up is required and any relevant details"
              />
            )}
          </Field>
        </Grid>
      )}
    </>
  );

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
            Exit Interview Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Exit Interview Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Comprehensive feedback collection for departing employees
            </Typography>
          </Box>

          {/* Navigation Tabs */}
          <Box sx={{ mb: 4 }}>
            <Grid container spacing={2}>
              <Grid item>
                <Button
                  variant={currentSection === 'basic' ? 'contained' : 'outlined'}
                  onClick={() => setCurrentSection('basic')}
                  startIcon={<ExitToApp />}
                >
                  Basic Info
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant={currentSection === 'reasons' ? 'contained' : 'outlined'}
                  onClick={() => setCurrentSection('reasons')}
                  startIcon={<TrendingDown />}
                >
                  Reasons
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant={currentSection === 'feedback' ? 'contained' : 'outlined'}
                  onClick={() => setCurrentSection('feedback')}
                  startIcon={<Feedback />}
                >
                  Feedback
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant={currentSection === 'suggestions' ? 'contained' : 'outlined'}
                  onClick={() => setCurrentSection('suggestions')}
                  startIcon={<Business />}
                >
                  Suggestions
                </Button>
              </Grid>
            </Grid>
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
                  {currentSection === 'basic' && renderBasicInfo()}
                  
                  {/* Reasons for Leaving */}
                  {currentSection === 'reasons' && renderReasonsForLeaving()}
                  
                  {/* Feedback & Ratings */}
                  {currentSection === 'feedback' && renderFeedback()}
                  
                  {/* Suggestions & Recommendations */}
                  {currentSection === 'suggestions' && renderSuggestions()}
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
                    {isSubmitting ? 'Saving...' : 'Submit Exit Interview'}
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

export default ExitInterviewForm; 