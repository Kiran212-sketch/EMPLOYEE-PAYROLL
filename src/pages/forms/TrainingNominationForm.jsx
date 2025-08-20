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
  Rating,
  LinearProgress
} from '@mui/material';
import {
  ArrowBack,
  Save,
  School,
  Add,
  Delete,
  Work,
  CheckCircle,
  TrendingUp
} from '@mui/icons-material';

const TrainingNominationForm = () => {
  const navigate = useNavigate();
  const [trainingPrograms, setTrainingPrograms] = useState([]);
  const [selectedSkills, setSelectedSkills] = useState([]);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    managerName: Yup.string().required('Manager name is required'),
    trainingJustification: Yup.string().required('Training justification is required'),
    managerApproval: Yup.boolean().oneOf([true], 'Manager approval is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    designation: '',
    managerName: '',
    trainingJustification: '',
    managerApproval: false,
    additionalNotes: '',
    trainingPrograms: []
  };

  const availableTrainingPrograms = [
    {
      id: 1,
      name: 'Advanced React Development',
      category: 'Technical Skills',
      duration: '40 hours',
      format: 'Online',
      cost: '₹25,000',
      skills: ['React', 'JavaScript', 'Frontend Development'],
      description: 'Comprehensive React development course covering hooks, context, and advanced patterns'
    },
    {
      id: 2,
      name: 'Project Management Professional (PMP)',
      category: 'Management',
      duration: '35 hours',
      format: 'Classroom',
      cost: '₹45,000',
      skills: ['Project Management', 'Leadership', 'Risk Management'],
      description: 'PMP certification preparation course for project managers'
    },
    {
      id: 3,
      name: 'Data Science Fundamentals',
      category: 'Technical Skills',
      duration: '60 hours',
      format: 'Hybrid',
      cost: '₹35,000',
      skills: ['Python', 'Statistics', 'Machine Learning'],
      description: 'Introduction to data science concepts and tools'
    },
    {
      id: 4,
      name: 'Communication & Presentation Skills',
      category: 'Soft Skills',
      duration: '20 hours',
      format: 'Workshop',
      cost: '₹15,000',
      skills: ['Communication', 'Public Speaking', 'Leadership'],
      description: 'Improve communication and presentation skills for professional growth'
    },
    {
      id: 5,
      name: 'Agile & Scrum Master',
      category: 'Methodology',
      duration: '30 hours',
      format: 'Online',
      cost: '₹20,000',
      skills: ['Agile', 'Scrum', 'Team Management'],
      description: 'Agile methodology and Scrum framework certification'
    }
  ];

  const skillCategories = [
    'Technical Skills',
    'Management Skills',
    'Soft Skills',
    'Domain Knowledge',
    'Certifications'
  ];

  const addTrainingProgram = (programId) => {
    const program = availableTrainingPrograms.find(p => p.id === programId);
    if (program && !trainingPrograms.find(p => p.id === programId)) {
      setTrainingPrograms([...trainingPrograms, { ...program, selected: true }]);
    }
  };

  const removeTrainingProgram = (programId) => {
    const updatedPrograms = trainingPrograms.filter(p => p.id !== programId);
    setTrainingPrograms(updatedPrograms);
  };

  const updateSkillRating = (skill, rating) => {
    setSelectedSkills(prev => {
      const existing = prev.find(s => s.name === skill);
      if (existing) {
        return prev.map(s => s.name === skill ? { ...s, rating } : s);
      } else {
        return [...prev, { name: skill, rating, targetRating: rating + 1 }];
      }
    });
  };

  const calculateTotalCost = () => {
    return trainingPrograms.reduce((total, program) => {
      const cost = parseInt(program.cost.replace('₹', '').replace(',', ''));
      return total + cost;
    }, 0);
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Training nomination submitted:', { ...values, trainingPrograms, selectedSkills });
    setSubmitting(false);
    alert('Training nomination submitted successfully!');
    resetForm();
    setTrainingPrograms([]);
    setSelectedSkills([]);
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
            Training Nomination Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Training Nomination Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Nominate yourself for training programs to enhance your skills and career growth
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="info" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> Training nominations are subject to budget approval and manager consent. 
              Please ensure your justification aligns with your current role and career development goals.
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

                  {/* Available Training Programs */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <School sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Available Training Programs
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Browse and select training programs that align with your development goals
                    </Typography>
                  </Grid>
                  
                  {availableTrainingPrograms.map((program) => (
                    <Grid item xs={12} key={program.id}>
                      <Card variant="outlined" sx={{ mb: 2 }}>
                        <CardContent>
                          <Grid container spacing={2} alignItems="center">
                            <Grid item xs={12} sm={8}>
                              <Typography variant="h6" gutterBottom>
                                {program.name}
                              </Typography>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                {program.description}
                              </Typography>
                              <Box sx={{ display: 'flex', gap: 1, mb: 1 }}>
                                <Chip label={program.category} color="primary" size="small" variant="outlined" />
                                <Chip label={program.duration} color="secondary" size="small" variant="outlined" />
                                <Chip label={program.format} color="info" size="small" variant="outlined" />
                                <Chip label={program.cost} color="success" size="small" variant="outlined" />
                              </Box>
                              <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                {program.skills.map((skill) => (
                                  <Chip
                                    key={skill}
                                    label={skill}
                                    size="small"
                                    variant="outlined"
                                    sx={{ fontSize: '0.75rem' }}
                                  />
                                ))}
                              </Box>
                            </Grid>
                            <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                              {trainingPrograms.find(p => p.id === program.id) ? (
                                <Button
                                  variant="outlined"
                                  color="error"
                                  startIcon={<Delete />}
                                  onClick={() => removeTrainingProgram(program.id)}
                                  sx={{ mb: 1 }}
                                >
                                  Remove
                                </Button>
                              ) : (
                                <Button
                                  variant="contained"
                                  startIcon={<Add />}
                                  onClick={() => addTrainingProgram(program.id)}
                                  sx={{ mb: 1 }}
                                >
                                  Add Program
                                </Button>
                              )}
                              {trainingPrograms.find(p => p.id === program.id) && (
                                <Chip
                                  icon={<CheckCircle />}
                                  label="Selected"
                                  color="success"
                                  variant="outlined"
                                />
                              )}
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}

                  {/* Selected Training Programs */}
                  {trainingPrograms.length > 0 && (
                    <>
                      <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                          Selected Training Programs
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={12}>
                        <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mb: 3 }}>
                          <CardContent>
                            <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                              Training Summary
                            </Typography>
                            <Grid container spacing={2}>
                              {trainingPrograms.map((program) => (
                                <Grid item xs={12} sm={6} key={program.id}>
                                  <Card variant="outlined" sx={{ backgroundColor: 'white' }}>
                                    <CardContent>
                                      <Typography variant="subtitle1" fontWeight="600">
                                        {program.name}
                                      </Typography>
                                      <Typography variant="body2" color="text.secondary">
                                        Duration: {program.duration} | Cost: {program.cost}
                                      </Typography>
                                    </CardContent>
                                  </Card>
                                </Grid>
                              ))}
                            </Grid>
                            <Box sx={{ mt: 2, p: 2, backgroundColor: 'white', borderRadius: 1 }}>
                              <Typography variant="h6" color="success.main">
                                Total Investment: ₹{calculateTotalCost().toLocaleString()}
                              </Typography>
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                    </>
                  )}

                  {/* Skills Assessment */}
                  {trainingPrograms.length > 0 && (
                    <>
                      <Grid item xs={12}>
                        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                          <TrendingUp sx={{ mr: 1, verticalAlign: 'middle' }} />
                          Skills Assessment & Development Goals
                        </Typography>
                      </Grid>
                      
                      <Grid item xs={12}>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                          Rate your current skill levels and set target levels for the selected training programs
                        </Typography>
                      </Grid>
                      
                      {trainingPrograms.map((program) => (
                        <Grid item xs={12} key={program.id}>
                          <Card variant="outlined" sx={{ mb: 2 }}>
                            <CardContent>
                              <Typography variant="h6" gutterBottom>
                                {program.name} - Skills Assessment
                              </Typography>
                              <Grid container spacing={2}>
                                {program.skills.map((skill) => (
                                  <Grid item xs={12} sm={6} key={skill}>
                                    <Box sx={{ p: 2, border: '1px solid #e0e0e0', borderRadius: 1 }}>
                                      <Typography variant="subtitle2" gutterBottom>
                                        {skill}
                                      </Typography>
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1 }}>
                                        <Typography variant="body2">Current:</Typography>
                                        <Rating
                                          value={selectedSkills.find(s => s.name === skill)?.rating || 0}
                                          onChange={(event, newValue) => updateSkillRating(skill, newValue)}
                                          size="small"
                                        />
                                      </Box>
                                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Typography variant="body2">Target:</Typography>
                                        <Rating
                                          value={selectedSkills.find(s => s.name === skill)?.targetRating || 0}
                                          onChange={(event, newValue) => {
                                            setSelectedSkills(prev => 
                                              prev.map(s => s.name === skill ? { ...s, targetRating: newValue } : s)
                                            );
                                          }}
                                          size="small"
                                        />
                                      </Box>
                                    </Box>
                                  </Grid>
                                ))}
                              </Grid>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </>
                  )}

                  {/* Training Justification */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Training Justification
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="trainingJustification">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Justification for Training"
                          variant="outlined"
                          multiline
                          rows={4}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Please explain how this training will benefit your current role, future career growth, and contribute to organizational objectives"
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
                          placeholder="Any additional information about your training needs or special circumstances"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="managerApproval">
                      {({ field }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              {...field}
                              checked={field.value}
                              onChange={(e) => setFieldValue('managerApproval', e.target.checked)}
                              color="primary"
                            />
                          }
                          label="I confirm that I have discussed this training nomination with my manager and received approval"
                        />
                      )}
                    </Field>
                    {touched.managerApproval && errors.managerApproval && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.managerApproval}
                      </Typography>
                    )}
                  </Grid>

                  {/* ROI Analysis */}
                  {trainingPrograms.length > 0 && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mt: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            Return on Investment Analysis
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Total Training Investment:</strong> ₹{calculateTotalCost().toLocaleString()}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Expected Skill Improvement:</strong> {selectedSkills.length} skills
                              </Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <Typography variant="body2" color="text.secondary">
                                <strong>Note:</strong> Training ROI will be measured through skill assessments, 
                                performance improvements, and contribution to project success.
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
                    disabled={isSubmitting || trainingPrograms.length === 0 || !values.managerApproval}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Training Nomination'}
                  </Button>
                </Box>
                
                {(trainingPrograms.length === 0 || !values.managerApproval) && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      {trainingPrograms.length === 0 
                        ? 'Please select at least one training program before submitting'
                        : 'Please confirm manager approval before submitting'
                      }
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

export default TrainingNominationForm; 