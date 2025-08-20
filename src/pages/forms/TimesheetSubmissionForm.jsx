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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton as MuiIconButton,
  LinearProgress
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Schedule,
  Add,
  Delete,
  Work,
  CheckCircle,
  Timer
} from '@mui/icons-material';

const TimesheetSubmissionForm = () => {
  const navigate = useNavigate();
  const [timeEntries, setTimeEntries] = useState([]);
  const [totalHours, setTotalHours] = useState(0);
  const [currentWeek, setCurrentWeek] = useState(getCurrentWeek());

  function getCurrentWeek() {
    const now = new Date();
    const startOfWeek = new Date(now);
    startOfWeek.setDate(now.getDate() - now.getDay());
    const endOfWeek = new Date(startOfWeek);
    endOfWeek.setDate(startOfWeek.getDate() + 6);
    
    return {
      start: startOfWeek.toISOString().split('T')[0],
      end: endOfWeek.toISOString().split('T')[0]
    };
  }

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    weekPeriod: Yup.string().required('Week period is required'),
    managerApproval: Yup.boolean().oneOf([true], 'Manager approval is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    weekPeriod: `${currentWeek.start} to ${currentWeek.end}`,
    managerApproval: false,
    additionalNotes: '',
    timeEntries: []
  };

  const projectTypes = [
    'Client Project A',
    'Client Project B',
    'Internal Development',
    'Research & Development',
    'Training & Learning',
    'Administrative Tasks',
    'Meetings & Collaboration',
    'Other'
  ];

  const taskCategories = [
    'Development',
    'Testing',
    'Design',
    'Documentation',
    'Code Review',
    'Bug Fixes',
    'Requirements Analysis',
    'Project Planning',
    'Client Communication',
    'Other'
  ];

  const addTimeEntry = () => {
    const newEntry = {
      id: Date.now(),
      date: '',
      project: '',
      task: '',
      description: '',
      hours: '',
      minutes: '',
      billable: true
    };
    setTimeEntries([...timeEntries, newEntry]);
  };

  const removeTimeEntry = (id) => {
    const updatedEntries = timeEntries.filter(entry => entry.id !== id);
    setTimeEntries(updatedEntries);
    calculateTotalHours(updatedEntries);
  };

  const updateTimeEntry = (id, field, value) => {
    const updatedEntries = timeEntries.map(entry => 
      entry.id === id ? { ...entry, [field]: value } : entry
    );
    setTimeEntries(updatedEntries);
    calculateTotalHours(updatedEntries);
  };

  const calculateTotalHours = (entries) => {
    const total = entries.reduce((sum, entry) => {
      const hours = parseFloat(entry.hours) || 0;
      const minutes = parseFloat(entry.minutes) || 0;
      return sum + hours + (minutes / 60);
    }, 0);
    setTotalHours(total);
  };

  const formatTime = (hours, minutes) => {
    const totalMinutes = (parseFloat(hours) || 0) * 60 + (parseFloat(minutes) || 0);
    const h = Math.floor(totalMinutes / 60);
    const m = totalMinutes % 60;
    return `${h}h ${m}m`;
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Timesheet submitted:', { ...values, timeEntries, totalHours });
    setSubmitting(false);
    alert('Timesheet submitted successfully!');
    resetForm();
    setTimeEntries([]);
    setTotalHours(0);
  };

  const getWeekDays = () => {
    const days = [];
    const startDate = new Date(currentWeek.start);
    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setDate(startDate.getDate() + i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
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
            Timesheet Submission Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Timesheet Submission Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Track your time and project activities for accurate billing and productivity analysis
            </Typography>
          </Box>

          {/* Week Period Selection */}
          <Card variant="outlined" sx={{ mb: 4, backgroundColor: '#f8f9fa' }}>
            <CardContent>
              <Grid container spacing={2} alignItems="center">
                <Grid item xs={12} sm={6}>
                  <Typography variant="h6" gutterBottom>
                    Week Period
                  </Typography>
                  <Typography variant="body2" color="text.secondary">
                    {currentWeek.start} to {currentWeek.end}
                  </Typography>
                </Grid>
                <Grid item xs={12} sm={6}>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => {
                        const prevWeek = new Date(currentWeek.start);
                        prevWeek.setDate(prevWeek.getDate() - 7);
                        const newStart = prevWeek.toISOString().split('T')[0];
                        const newEnd = new Date(prevWeek);
                        newEnd.setDate(prevWeek.getDate() + 6);
                        setCurrentWeek({
                          start: newStart,
                          end: newEnd.toISOString().split('T')[0]
                        });
                      }}
                    >
                      Previous Week
                    </Button>
                    <Button
                      variant="outlined"
                      size="small"
                      onClick={() => {
                        const nextWeek = new Date(currentWeek.start);
                        nextWeek.setDate(nextWeek.getDate() + 7);
                        const newStart = nextWeek.toISOString().split('T')[0];
                        const newEnd = new Date(nextWeek);
                        newEnd.setDate(nextWeek.getDate() + 6);
                        setCurrentWeek({
                          start: newStart,
                          end: newEnd.toISOString().split('T')[0]
                        });
                      }}
                    >
                      Next Week
                    </Button>
                  </Box>
                </Grid>
              </Grid>
            </CardContent>
          </Card>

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
                    <Field name="weekPeriod">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Week Period"
                          variant="outlined"
                          value={`${currentWeek.start} to ${currentWeek.end}`}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          InputProps={{ readOnly: true }}
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Time Entries Section */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Schedule sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Time Entries
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6">
                        Daily Time Log
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={addTimeEntry}
                        sx={{ borderRadius: 2 }}
                      >
                        Add Time Entry
                      </Button>
                    </Box>
                  </Grid>
                  
                  {timeEntries.length === 0 ? (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', p: 4, textAlign: 'center' }}>
                        <Typography variant="body1" color="text.secondary">
                          No time entries added yet. Click "Add Time Entry" to start logging your time.
                        </Typography>
                      </Card>
                    </Grid>
                  ) : (
                    <>
                      {timeEntries.map((entry, index) => (
                        <Grid item xs={12} key={entry.id}>
                          <Card variant="outlined" sx={{ mb: 2 }}>
                            <CardContent>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6">
                                  Time Entry #{index + 1}
                                </Typography>
                                <MuiIconButton
                                  color="error"
                                  onClick={() => removeTimeEntry(entry.id)}
                                  size="small"
                                >
                                  <Delete />
                                </MuiIconButton>
                              </Box>
                              
                              <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                  <TextField
                                    fullWidth
                                    type="date"
                                    label="Date"
                                    variant="outlined"
                                    value={entry.date}
                                    onChange={(e) => updateTimeEntry(entry.id, 'date', e.target.value)}
                                    InputLabelProps={{ shrink: true }}
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <FormControl fullWidth>
                                    <InputLabel>Project</InputLabel>
                                    <Select
                                      value={entry.project}
                                      label="Project"
                                      onChange={(e) => updateTimeEntry(entry.id, 'project', e.target.value)}
                                    >
                                      {projectTypes.map((project) => (
                                        <MenuItem key={project} value={project}>
                                          {project}
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <FormControl fullWidth>
                                    <InputLabel>Task Category</InputLabel>
                                    <Select
                                      value={entry.task}
                                      label="Task Category"
                                      onChange={(e) => updateTimeEntry(entry.id, 'task', e.target.value)}
                                    >
                                      {taskCategories.map((task) => (
                                        <MenuItem key={task} value={task}>
                                          {task}
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <FormControlLabel
                                    control={
                                      <Checkbox
                                        checked={entry.billable}
                                        onChange={(e) => updateTimeEntry(entry.id, 'billable', e.target.checked)}
                                        color="primary"
                                      />
                                    }
                                    label="Billable"
                                  />
                                </Grid>
                                <Grid item xs={12}>
                                  <TextField
                                    fullWidth
                                    label="Task Description"
                                    variant="outlined"
                                    value={entry.description}
                                    onChange={(e) => updateTimeEntry(entry.id, 'description', e.target.value)}
                                    placeholder="Detailed description of the work performed"
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <TextField
                                    fullWidth
                                    type="number"
                                    label="Hours"
                                    variant="outlined"
                                    value={entry.hours}
                                    onChange={(e) => updateTimeEntry(entry.id, 'hours', e.target.value)}
                                    placeholder="0"
                                    inputProps={{ min: 0, max: 24, step: 0.5 }}
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <TextField
                                    fullWidth
                                    type="number"
                                    label="Minutes"
                                    variant="outlined"
                                    value={entry.minutes}
                                    onChange={(e) => updateTimeEntry(entry.id, 'minutes', e.target.value)}
                                    placeholder="0"
                                    inputProps={{ min: 0, max: 59, step: 15 }}
                                  />
                                </Grid>
                                <Grid item xs={12}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                    <Typography variant="body2">
                                      <strong>Total Time:</strong> {formatTime(entry.hours, entry.minutes)}
                                    </Typography>
                                    {entry.billable && (
                                      <Chip
                                        label="Billable"
                                        color="success"
                                        size="small"
                                        variant="outlined"
                                      />
                                    )}
                                  </Box>
                                </Grid>
                              </Grid>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                      
                      {/* Total Hours */}
                      <Grid item xs={12}>
                        <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mt: 2 }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography variant="h6" color="success.main">
                                Total Hours This Week
                              </Typography>
                              <Typography variant="h4" color="success.main" fontWeight="bold">
                                {Math.floor(totalHours)}h {Math.round((totalHours % 1) * 60)}m
                              </Typography>
                            </Box>
                            <LinearProgress
                              variant="determinate"
                              value={Math.min((totalHours / 40) * 100, 100)}
                              sx={{ height: 8, borderRadius: 4, mt: 2 }}
                            />
                            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                              {totalHours < 40 ? `${(40 - totalHours).toFixed(1)} hours remaining` : 'Weekly target achieved!'}
                            </Typography>
                          </CardContent>
                        </Card>
                      </Grid>
                    </>
                  )}

                  {/* Weekly Summary */}
                  {timeEntries.length > 0 && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mt: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            Weekly Summary
                          </Typography>
                          <TableContainer>
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>Date</TableCell>
                                  <TableCell>Project</TableCell>
                                  <TableCell>Task</TableCell>
                                  <TableCell>Time</TableCell>
                                  <TableCell>Billable</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {timeEntries.map((entry, index) => (
                                  <TableRow key={entry.id}>
                                    <TableCell>{entry.date}</TableCell>
                                    <TableCell>{entry.project}</TableCell>
                                    <TableCell>{entry.task}</TableCell>
                                    <TableCell>{formatTime(entry.hours, entry.minutes)}</TableCell>
                                    <TableCell>
                                      {entry.billable ? (
                                        <Chip
                                          icon={<CheckCircle />}
                                          label="Yes"
                                          color="success"
                                          size="small"
                                        />
                                      ) : (
                                        <Chip
                                          label="No"
                                          color="default"
                                          size="small"
                                        />
                                      )}
                                    </TableCell>
                                  </TableRow>
                                ))}
                                <TableRow sx={{ backgroundColor: '#e8f5e8' }}>
                                  <TableCell colSpan={3}>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                      Total
                                    </Typography>
                                  </TableCell>
                                  <TableCell>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                      {Math.floor(totalHours)}h {Math.round((totalHours % 1) * 60)}m
                                    </Typography>
                                  </TableCell>
                                  <TableCell />
                                </TableRow>
                              </TableBody>
                            </Table>
                          </TableContainer>
                        </CardContent>
                      </Card>
                    </Grid>
                  )}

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
                          placeholder="Any additional information about your work week, challenges, or achievements"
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
                          label="I confirm that all time entries are accurate and reflect actual work performed"
                        />
                      )}
                    </Field>
                    {touched.managerApproval && errors.managerApproval && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.managerApproval}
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
                    disabled={isSubmitting || timeEntries.length === 0 || !values.managerApproval}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Timesheet'}
                  </Button>
                </Box>
                
                {(timeEntries.length === 0 || !values.managerApproval) && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      {timeEntries.length === 0 
                        ? 'Please add at least one time entry before submitting'
                        : 'Please confirm accuracy before submitting'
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

export default TimesheetSubmissionForm; 