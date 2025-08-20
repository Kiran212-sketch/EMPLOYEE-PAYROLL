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
  List,
  ListItem,
  ListItemText,
  ListItemIcon,
  AccessTime,
  CheckCircle,
  Warning
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Home,
  Add,
  Delete,
  Work,
  CheckCircle as CheckCircleIcon,
  ExpandMore,
  Schedule,
  Computer,
  Wifi,
  Security,
  CalendarToday
} from '@mui/icons-material';

const WorkFromHomeForm = () => {
  const navigate = useNavigate();
  const [wfhDates, setWfhDates] = useState([]);
  const [toolsRequired, setToolsRequired] = useState([]);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    managerName: Yup.string().required('Manager name is required'),
    wfhReason: Yup.string().required('WFH reason is required'),
    managerApproval: Yup.boolean().oneOf([true], 'Manager approval is required'),
    policyAcknowledgment: Yup.boolean().oneOf([true], 'Policy acknowledgment is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    designation: '',
    managerName: '',
    wfhReason: '',
    managerApproval: false,
    policyAcknowledgment: false,
    additionalNotes: '',
    wfhDates: [],
    toolsRequired: []
  };

  const wfhReasons = [
    'Health & Safety Concerns',
    'Personal Emergency',
    'Weather Conditions',
    'Transportation Issues',
    'Work-Life Balance',
    'Project Requirements',
    'Training or Learning',
    'Other (Please specify)'
  ];

  const availableTools = [
    'Laptop',
    'Monitor',
    'Headset',
    'Webcam',
    'VPN Access',
    'Remote Desktop Access',
    'Project Management Tools',
    'Communication Tools',
    'File Sharing Access',
    'Database Access',
    'Other Tools'
  ];

  const addWfhDate = () => {
    const newDate = {
      id: Date.now(),
      startDate: '',
      endDate: '',
      startTime: '09:00',
      endTime: '18:00',
      totalHours: 8
    };
    setWfhDates([...(wfhDates || []), newDate]);
  };

  const removeWfhDate = (id) => {
    const updatedDates = wfhDates.filter(date => date.id !== id);
    setWfhDates(updatedDates);
  };

  const updateWfhDate = (id, field, value) => {
    const updatedDates = wfhDates.map(date => {
      if (date.id === id) {
        const updatedDate = { ...date, [field]: value };
        
        // Calculate total hours if start and end times are set
        if (field === 'startTime' || field === 'endTime') {
          if (updatedDate.startTime && updatedDate.endTime) {
            const start = new Date(`2000-01-01T${updatedDate.startTime}`);
            const end = new Date(`2000-01-01T${updatedDate.endTime}`);
            const diffMs = end - start;
            const diffHours = diffMs / (1000 * 60 * 60);
            updatedDate.totalHours = Math.max(0, diffHours);
          }
        }
        
        return updatedDate;
      }
      return date;
    });
    setWfhDates(updatedDates);
  };

  const addTool = (toolName) => {
    if (toolName && !toolsRequired.find(t => t.name === toolName)) {
      setToolsRequired([...toolsRequired, { 
        name: toolName, 
        requested: true, 
        approved: false,
        notes: ''
      }]);
    }
  };

  const removeTool = (toolName) => {
    const updatedTools = toolsRequired.filter(t => t.name !== toolName);
    setToolsRequired(updatedTools);
  };

  const updateTool = (toolName, field, value) => {
    setToolsRequired(prev => 
      prev.map(t => t.name === toolName ? { ...t, [field]: value } : t)
    );
  };

  const calculateTotalWfhDays = () => {
    return (wfhDates || []).length;
  };

  const calculateTotalWfhHours = () => {
    return (wfhDates || []).reduce((total, date) => total + (date.totalHours || 0), 0);
  };

  const validateWfhDates = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    for (const date of (wfhDates || [])) {
      if (date.startDate && new Date(date.startDate) < today) {
        return false;
      }
    }
    return true;
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('WFH request submitted:', { ...values, wfhDates, toolsRequired });
    setSubmitting(false);
    alert('Work From Home request submitted successfully!');
    resetForm();
    setWfhDates([]);
    setToolsRequired([]);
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
            Work From Home Request Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Work From Home Request Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Request permission to work remotely with proper justification and approval workflow
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="info" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> Work From Home requests are subject to manager approval and business requirements. 
              Please ensure you have a stable internet connection and appropriate work environment at home.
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

                  {/* WFH Reason */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Home sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Work From Home Justification
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="wfhReason">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Primary Reason for WFH</InputLabel>
                          <Select
                            {...field}
                            label="Primary Reason for WFH"
                          >
                            {wfhReasons.map((reason) => (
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
                    <Field name="additionalNotes">
                      {({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Additional Details (Optional)"
                          variant="outlined"
                          multiline
                          rows={3}
                          placeholder="Please provide additional context about your WFH request, including any specific circumstances or requirements"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* WFH Dates */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <CalendarToday sx={{ mr: 1, verticalAlign: 'middle' }} />
                      WFH Schedule
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      startIcon={<Add />}
                      onClick={addWfhDate}
                      sx={{ mb: 2 }}
                    >
                      Add WFH Date
                    </Button>
                  </Grid>
                  
                  {wfhDates.length === 0 ? (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', p: 4, textAlign: 'center' }}>
                        <Typography variant="body1" color="text.secondary">
                          No WFH dates added yet. Click "Add WFH Date" to specify when you want to work from home.
                        </Typography>
                      </Card>
                    </Grid>
                  ) : (
                    wfhDates.map((date, index) => (
                      <Grid item xs={12} key={date.id}>
                        <Card variant="outlined" sx={{ mb: 2 }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                              <Typography variant="h6">
                                WFH Date #{index + 1}
                              </Typography>
                              <IconButton
                                color="error"
                                onClick={() => removeWfhDate(date.id)}
                                size="small"
                              >
                                <Delete />
                              </IconButton>
                            </Box>
                            
                            <Grid container spacing={2}>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  type="date"
                                  label="Start Date"
                                  variant="outlined"
                                  value={date.startDate}
                                  onChange={(e) => updateWfhDate(date.id, 'startDate', e.target.value)}
                                  InputLabelProps={{ shrink: true }}
                                />
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  type="date"
                                  label="End Date"
                                  variant="outlined"
                                  value={date.endDate}
                                  onChange={(e) => updateWfhDate(date.id, 'endDate', e.target.value)}
                                  InputLabelProps={{ shrink: true }}
                                />
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  type="time"
                                  label="Start Time"
                                  variant="outlined"
                                  value={date.startTime}
                                  onChange={(e) => updateWfhDate(date.id, 'startTime', e.target.value)}
                                  InputLabelProps={{ shrink: true }}
                                />
                              </Grid>
                              <Grid item xs={12} sm={6}>
                                <TextField
                                  fullWidth
                                  type="time"
                                  label="End Time"
                                  variant="outlined"
                                  value={date.endTime}
                                  onChange={(e) => updateWfhDate(date.id, 'endTime', e.target.value)}
                                  InputLabelProps={{ shrink: true }}
                                />
                              </Grid>
                              <Grid item xs={12}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                  <Typography variant="body2">
                                    <strong>Total Hours:</strong> {date.totalHours.toFixed(1)} hours
                                  </Typography>
                                  {date.totalHours < 8 && (
                                    <Chip
                                      label="Part-time WFH"
                                      color="warning"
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
                    ))
                  )}

                  {/* WFH Summary */}
                  {wfhDates.length > 0 && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mb: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                            WFH Schedule Summary
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Total WFH Days:</strong> {calculateTotalWfhDays()}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="body2">
                                <strong>Total WFH Hours:</strong> {calculateTotalWfhHours().toFixed(1)} hours
                              </Typography>
                            </Grid>
                          </Grid>
                          {!validateWfhDates() && (
                            <Alert severity="warning" sx={{ mt: 2 }}>
                              <Typography variant="body2">
                                <strong>Warning:</strong> Some WFH dates are in the past. Please review and update your schedule.
                              </Typography>
                            </Alert>
                          )}
                        </CardContent>
                      </Card>
                    </Grid>
                  )}

                  {/* Tools and Access Required */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Computer sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Tools and Access Requirements
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Select the tools and access you need to work effectively from home
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Card variant="outlined" sx={{ p: 2 }}>
                      <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} sm={8}>
                          <FormControl fullWidth>
                            <InputLabel>Select Tool/Access</InputLabel>
                            <Select
                              label="Select Tool/Access"
                              defaultValue=""
                              onChange={(e) => {
                                if (e.target.value) {
                                  addTool(e.target.value);
                                  e.target.value = '';
                                }
                              }}
                            >
                              {availableTools.map((tool) => (
                                <MenuItem key={tool} value={tool}>
                                  {tool}
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <Typography variant="body2" color="text.secondary">
                            Click to add tools and access requirements
                          </Typography>
                        </Grid>
                      </Grid>
                    </Card>
                  </Grid>

                  {/* Selected Tools */}
                  {toolsRequired.length > 0 && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mb: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            Requested Tools & Access
                          </Typography>
                          <Grid container spacing={2}>
                            {toolsRequired.map((tool, index) => (
                              <Grid item xs={12} sm={6} key={index}>
                                <Card variant="outlined" sx={{ backgroundColor: 'white' }}>
                                  <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                      <Box>
                                        <Typography variant="subtitle1" fontWeight="600">
                                          {tool.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                          Status: Pending Approval
                                        </Typography>
                                      </Box>
                                      <IconButton
                                        color="error"
                                        size="small"
                                        onClick={() => removeTool(tool.name)}
                                      >
                                        <Delete />
                                      </IconButton>
                                    </Box>
                                    <TextField
                                      fullWidth
                                      label="Additional Notes (Optional)"
                                      variant="outlined"
                                      size="small"
                                      value={tool.notes}
                                      onChange={(e) => updateTool(tool.name, 'notes', e.target.value)}
                                      placeholder="Any specific requirements"
                                      sx={{ mt: 1 }}
                                    />
                                  </CardContent>
                                </Card>
                              </Grid>
                            ))}
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  )}

                  {/* WFH Guidelines */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
                      WFH Guidelines & Policies
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mb: 3 }}>
                      <CardContent>
                        <Typography variant="h6" gutterBottom>
                          Important Guidelines
                        </Typography>
                        <List dense>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircleIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Ensure you have a dedicated, quiet workspace at home" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircleIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Maintain regular working hours and be available during core business hours" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircleIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Use secure internet connection and follow company security policies" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircleIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Keep your manager updated on work progress and any challenges" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircleIcon color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="WFH is not a substitute for sick leave or personal time off" />
                          </ListItem>
                        </List>
                      </CardContent>
                    </Card>
                  </Grid>

                  {/* Approvals */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Required Approvals
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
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
                          label="I confirm that I have discussed this WFH request with my manager and received approval"
                        />
                      )}
                    </Field>
                    {touched.managerApproval && errors.managerApproval && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.managerApproval}
                      </Typography>
                    )}
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="policyAcknowledgment">
                      {({ field }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              {...field}
                              checked={field.value}
                              onChange={(e) => setFieldValue('policyAcknowledgment', e.target.checked)}
                              color="primary"
                            />
                          }
                          label="I acknowledge and agree to follow all WFH policies and guidelines"
                        />
                      )}
                    </Field>
                    {touched.policyAcknowledgment && errors.policyAcknowledgment && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.policyAcknowledgment}
                      </Typography>
                    )}
                  </Grid>

                  {/* Request Summary */}
                  {(wfhDates.length > 0 || toolsRequired.length > 0) && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mt: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                            WFH Request Summary
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="subtitle1" gutterBottom>
                                WFH Schedule
                              </Typography>
                              <Typography variant="body2">
                                Days: {calculateTotalWfhDays()} | Hours: {calculateTotalWfhHours().toFixed(1)}
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="subtitle1" gutterBottom>
                                Tools & Access
                              </Typography>
                              <Typography variant="body2">
                                {toolsRequired.length} items requested
                              </Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <Typography variant="body2" color="text.secondary">
                                <strong>Reason:</strong> {values.wfhReason || 'Not specified'}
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
                    disabled={isSubmitting || wfhDates.length === 0 || !values.managerApproval || !values.policyAcknowledgment}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit WFH Request'}
                  </Button>
                </Box>
                
                                  {(wfhDates.length === 0 || !values.managerApproval || !values.policyAcknowledgment) && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                                              {wfhDates.length === 0
                        ? 'Please add at least one WFH date before submitting'
                        : !values.managerApproval
                        ? 'Please confirm manager approval before submitting'
                        : 'Please acknowledge policies before submitting'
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

export default WorkFromHomeForm; 