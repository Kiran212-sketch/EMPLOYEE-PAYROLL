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
  Rating,
  Divider,
  Alert,
  Chip,
  LinearProgress
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Assessment,
  Person,
  Work,
  Star,
  TrendingUp,
  Feedback,
  CheckCircle
} from '@mui/icons-material';

const PerformanceAppraisalForm = () => {
  const navigate = useNavigate();
  const [currentSection, setCurrentSection] = useState('self');

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    reviewPeriod: Yup.string().required('Review period is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    managerName: Yup.string().required('Manager name is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    reviewPeriod: '',
    department: '',
    designation: '',
    managerName: '',
    selfAssessment: {
      jobKnowledge: 0,
      qualityOfWork: 0,
      quantityOfWork: 0,
      communication: 0,
      teamwork: 0,
      problemSolving: 0,
      initiative: 0,
      attendance: 0,
      overallRating: 0
    },
    managerAssessment: {
      jobKnowledge: 0,
      qualityOfWork: 0,
      quantityOfWork: 0,
      communication: 0,
      teamwork: 0,
      problemSolving: 0,
      initiative: 0,
      attendance: 0,
      overallRating: 0
    },
    selfComments: '',
    managerComments: '',
    goals: '',
    developmentAreas: '',
    trainingNeeds: ''
  };

  const competencies = [
    { key: 'jobKnowledge', label: 'Job Knowledge & Skills', description: 'Understanding of job requirements and technical skills' },
    { key: 'qualityOfWork', label: 'Quality of Work', description: 'Accuracy, thoroughness, and reliability of work output' },
    { key: 'quantityOfWork', label: 'Quantity of Work', description: 'Volume of work completed within time constraints' },
    { key: 'communication', label: 'Communication Skills', description: 'Ability to express ideas clearly and listen effectively' },
    { key: 'teamwork', label: 'Teamwork & Collaboration', description: 'Working effectively with others and contributing to team goals' },
    { key: 'problemSolving', label: 'Problem Solving', description: 'Identifying issues and developing effective solutions' },
    { key: 'initiative', label: 'Initiative & Innovation', description: 'Taking action without being asked and suggesting improvements' },
    { key: 'attendance', label: 'Attendance & Punctuality', description: 'Reliability in attendance and meeting deadlines' }
  ];

  const ratingLabels = {
    1: 'Poor',
    2: 'Below Average',
    3: 'Average',
    4: 'Above Average',
    5: 'Excellent'
  };

  const calculateOverallRating = (ratings) => {
    const values = Object.values(ratings).filter(val => val > 0);
    if (values.length === 0) return 0;
    return Math.round(values.reduce((sum, val) => sum + val, 0) / values.length);
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Performance appraisal submitted:', values);
    setSubmitting(false);
    alert('Performance appraisal submitted successfully!');
    resetForm();
  };

  const renderRatingSection = (title, ratings, setFieldValue, values, sectionKey) => (
    <Grid item xs={12}>
      <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
        {title}
      </Typography>
      
      {competencies.map((competency) => (
        <Card key={competency.key} variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} sm={6}>
                <Typography variant="subtitle1" fontWeight="600">
                  {competency.label}
                </Typography>
                <Typography variant="body2" color="text.secondary">
                  {competency.description}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Rating
                    name={`${sectionKey}.${competency.key}`}
                    value={ratings[competency.key]}
                    onChange={(event, newValue) => {
                      setFieldValue(`${sectionKey}.${competency.key}`, newValue);
                    }}
                    size="large"
                  />
                  <Typography variant="body2" sx={{ ml: 1, fontWeight: '600' }}>
                    {ratings[competency.key] > 0 ? ratingLabels[ratings[competency.key]] : 'Not Rated'}
                  </Typography>
                </Box>
              </Grid>
              <Grid item xs={12} sm={3}>
                <Box sx={{ display: 'flex', alignItems: 'center' }}>
                  <Typography variant="body2" sx={{ mr: 1 }}>
                    Score:
                  </Typography>
                  <Chip
                    label={`${ratings[competency.key]}/5`}
                    color={ratings[competency.key] >= 4 ? 'success' : ratings[competency.key] >= 3 ? 'warning' : 'error'}
                    variant="outlined"
                  />
                </Box>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      ))}
      
      <Box sx={{ mt: 3, p: 2, backgroundColor: '#f8f9fa', borderRadius: 2 }}>
        <Typography variant="h6" gutterBottom>
          Overall Rating
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', mb: 2 }}>
          <Rating
            name={`${sectionKey}.overallRating`}
            value={ratings.overallRating}
            onChange={(event, newValue) => {
              setFieldValue(`${sectionKey}.overallRating`, newValue);
            }}
            size="large"
          />
          <Typography variant="h6" sx={{ ml: 2, fontWeight: '600' }}>
            {ratings.overallRating > 0 ? ratingLabels[ratings.overallRating] : 'Not Rated'}
          </Typography>
        </Box>
        <LinearProgress
          variant="determinate"
          value={(ratings.overallRating / 5) * 100}
          sx={{ height: 10, borderRadius: 5 }}
        />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          Overall Score: {ratings.overallRating}/5
        </Typography>
      </Box>
    </Grid>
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
            Performance Appraisal Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Performance Appraisal Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Comprehensive performance evaluation and development planning
            </Typography>
          </Box>

          {/* Navigation Tabs */}
          <Box sx={{ mb: 4 }}>
            <Grid container spacing={2}>
              <Grid item>
                <Button
                  variant={currentSection === 'self' ? 'contained' : 'outlined'}
                  onClick={() => setCurrentSection('self')}
                  startIcon={<Person />}
                >
                  Self Assessment
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant={currentSection === 'manager' ? 'contained' : 'outlined'}
                  onClick={() => setCurrentSection('manager')}
                  startIcon={<Work />}
                >
                  Manager Assessment
                </Button>
              </Grid>
              <Grid item>
                <Button
                  variant={currentSection === 'goals' ? 'contained' : 'outlined'}
                  onClick={() => setCurrentSection('goals')}
                  startIcon={<TrendingUp />}
                >
                  Goals & Development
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
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
                      <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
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
                    <Field name="reviewPeriod">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Review Period"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="e.g., Q1 2024, Annual 2024"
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
                    <Field name="managerName">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Manager Name"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Self Assessment Section */}
                  {currentSection === 'self' && (
                    <>
                      {renderRatingSection(
                        'Self Assessment - Rate Your Performance',
                        values.selfAssessment,
                        setFieldValue,
                        values,
                        'selfAssessment'
                      )}
                      
                      <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                          <Feedback sx={{ mr: 1, verticalAlign: 'middle' }} />
                          Self Assessment Comments
                        </Typography>
                        <Field name="selfComments">
                          {({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Your Self Assessment Comments"
                              variant="outlined"
                              multiline
                              rows={4}
                              placeholder="Please provide detailed comments about your performance, achievements, challenges, and areas where you believe you have excelled or need improvement."
                            />
                          )}
                        </Field>
                      </Grid>
                    </>
                  )}

                  {/* Manager Assessment Section */}
                  {currentSection === 'manager' && (
                    <>
                      {renderRatingSection(
                        'Manager Assessment - Rate Employee Performance',
                        values.managerAssessment,
                        setFieldValue,
                        values,
                        'managerAssessment'
                      )}
                      
                      <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                          <Feedback sx={{ mr: 1, verticalAlign: 'middle' }} />
                          Manager Assessment Comments
                        </Typography>
                        <Field name="managerComments">
                          {({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Manager's Assessment Comments"
                              variant="outlined"
                              multiline
                              rows={4}
                              placeholder="Please provide detailed feedback about the employee's performance, strengths, areas for improvement, and specific examples."
                            />
                          )}
                        </Field>
                      </Grid>
                    </>
                  )}

                  {/* Goals & Development Section */}
                  {currentSection === 'goals' && (
                    <>
                      <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                          <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                          Performance Goals & Objectives
                        </Typography>
                        <Field name="goals">
                          {({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Performance Goals for Next Period"
                              variant="outlined"
                              multiline
                              rows={4}
                              placeholder="Define specific, measurable, achievable, relevant, and time-bound (SMART) goals for the next review period."
                            />
                          )}
                        </Field>
                      </Grid>
                      
                      <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                          <Assessment sx={{ mr: 1, verticalAlign: 'middle' }} />
                          Development Areas
                        </Typography>
                        <Field name="developmentAreas">
                          {({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Areas for Development & Improvement"
                              variant="outlined"
                              multiline
                              rows={3}
                              placeholder="Identify specific areas where the employee can improve and develop their skills."
                            />
                          )}
                        </Field>
                      </Grid>
                      
                      <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                          <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                          Training & Development Needs
                        </Typography>
                        <Field name="trainingNeeds">
                          {({ field }) => (
                            <TextField
                              {...field}
                              fullWidth
                              label="Training & Development Recommendations"
                              variant="outlined"
                              multiline
                              rows={3}
                              placeholder="Recommend specific training programs, courses, or development activities to support the employee's growth."
                            />
                          )}
                        </Field>
                      </Grid>
                    </>
                  )}

                  {/* Performance Summary */}
                  {(values.selfAssessment.overallRating > 0 || values.managerAssessment.overallRating > 0) && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mt: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                            Performance Summary
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Self Assessment Overall:</strong> {values.selfAssessment.overallRating}/5
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Manager Assessment Overall:</strong> {values.managerAssessment.overallRating}/5
                              </Typography>
                            </Grid>
                            {values.selfAssessment.overallRating > 0 && values.managerAssessment.overallRating > 0 && (
                              <Grid item xs={12}>
                                <Typography variant="body2">
                                  <strong>Rating Difference:</strong> {Math.abs(values.selfAssessment.overallRating - values.managerAssessment.overallRating)} points
                                </Typography>
                              </Grid>
                            )}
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
                    {isSubmitting ? 'Saving...' : 'Save Performance Appraisal'}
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

export default PerformanceAppraisalForm; 