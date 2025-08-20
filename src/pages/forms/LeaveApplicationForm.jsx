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
  Alert,
  Chip
} from '@mui/material';
import {
  ArrowBack,
  Send,
  Schedule,
  Event,
  Phone,
  Description,
  CheckCircle
} from '@mui/icons-material';

const LeaveApplicationForm = () => {
  const navigate = useNavigate();
  const [leaveBalance, setLeaveBalance] = useState({
    casual: 7,
    sick: 15,
    earned: 21,
    maternity: 180,
    paternity: 15
  });

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    leaveType: Yup.string().required('Leave type is required'),
    startDate: Yup.date().required('Start date is required'),
    endDate: Yup.date().required('End date is required'),
    reason: Yup.string().required('Reason for leave is required'),
    contactNumber: Yup.string()
      .matches(/^[0-9]{10}$/, 'Contact number must be 10 digits')
      .required('Contact number during leave is required'),
    managerApproval: Yup.boolean().oneOf([true], 'Manager approval is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    leaveType: '',
    startDate: '',
    endDate: '',
    reason: '',
    contactNumber: '',
    managerApproval: false,
    emergencyContact: '',
    addressDuringLeave: '',
    documentsAttached: false,
    documentDescription: ''
  };

  const leaveTypes = [
    { value: 'casual', label: 'Casual Leave', color: 'primary' },
    { value: 'sick', label: 'Sick Leave', color: 'error' },
    { value: 'earned', label: 'Earned Leave', color: 'success' },
    { value: 'maternity', label: 'Maternity Leave', color: 'secondary' },
    { value: 'paternity', label: 'Paternity Leave', color: 'info' },
    { value: 'other', label: 'Other', color: 'default' }
  ];

  const calculateLeaveDays = (startDate, endDate) => {
    if (!startDate || !endDate) return 0;
    const start = new Date(startDate);
    const end = new Date(endDate);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays + 1; // Including both start and end dates
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Leave application submitted:', values);
    
    // Calculate leave days
    const leaveDays = calculateLeaveDays(values.startDate, values.endDate);
    
    // Check leave balance
    const currentBalance = leaveBalance[values.leaveType] || 0;
    if (leaveDays > currentBalance) {
      alert(`Warning: You are requesting ${leaveDays} days but only have ${currentBalance} days remaining for ${values.leaveType} leave.`);
    }
    
    setSubmitting(false);
    alert('Leave application submitted successfully!');
    resetForm();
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
            Leave Application Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="md" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Leave Application Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Submit your leave request for approval
            </Typography>
          </Box>

          {/* Leave Balance Display */}
          <Card sx={{ mb: 4, backgroundColor: '#f8f9fa' }}>
            <CardContent>
              <Typography variant="h6" gutterBottom>
                Your Leave Balance
              </Typography>
              <Grid container spacing={2}>
                {Object.entries(leaveBalance).map(([type, balance]) => (
                  <Grid item key={type}>
                    <Chip
                      label={`${type.charAt(0).toUpperCase() + type.slice(1)}: ${balance} days`}
                      color={type === 'sick' ? 'error' : type === 'earned' ? 'success' : 'primary'}
                      variant="outlined"
                    />
                  </Grid>
                ))}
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

                  {/* Leave Details */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Leave Details
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="leaveType">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Leave Type</InputLabel>
                          <Select {...field} label="Leave Type">
                            {leaveTypes.map((type) => (
                              <MenuItem key={type.value} value={type.value}>
                                {type.label}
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
                    <Field name="startDate">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="date"
                          label="Start Date"
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="endDate">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          type="date"
                          label="End Date"
                          variant="outlined"
                          InputLabelProps={{ shrink: true }}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <TextField
                      fullWidth
                      label="Total Leave Days"
                      variant="outlined"
                      value={calculateLeaveDays(values.startDate, values.endDate)}
                      InputProps={{ readOnly: true }}
                      helperText="Automatically calculated"
                    />
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="reason">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Reason for Leave"
                          variant="outlined"
                          multiline
                          rows={3}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Please provide a detailed reason for your leave request"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Contact Information During Leave */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Contact Information During Leave
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="contactNumber">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Contact Number During Leave"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="emergencyContact">
                      {({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Emergency Contact (Optional)"
                          variant="outlined"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="addressDuringLeave">
                      {({ field }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Address During Leave (Optional)"
                          variant="outlined"
                          multiline
                          rows={2}
                          placeholder="If you'll be at a different address during leave"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Additional Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Additional Information
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="documentsAttached">
                      {({ field }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              {...field}
                              checked={field.value}
                              onChange={(e) => setFieldValue('documentsAttached', e.target.checked)}
                            />
                          }
                          label="Documents Attached"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  {values.documentsAttached && (
                    <Grid item xs={12}>
                      <Field name="documentDescription">
                        {({ field }) => (
                          <TextField
                            {...field}
                            fullWidth
                            label="Document Description"
                            variant="outlined"
                            multiline
                            rows={2}
                            placeholder="Describe the documents you are attaching"
                          />
                        )}
                      </Field>
                    </Grid>
                  )}
                  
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
                          label="I confirm that I have discussed this leave request with my manager"
                        />
                      )}
                    </Field>
                    {touched.managerApproval && errors.managerApproval && (
                      <FormHelperText error>{errors.managerApproval}</FormHelperText>
                    )}
                  </Grid>

                  {/* Conditional Leave Balance Warning */}
                  {values.leaveType && values.startDate && values.endDate && (
                    <Grid item xs={12}>
                      {(() => {
                        const leaveDays = calculateLeaveDays(values.startDate, values.endDate);
                        const currentBalance = leaveBalance[values.leaveType] || 0;
                        
                        if (leaveDays > currentBalance) {
                          return (
                            <Alert severity="warning" sx={{ mt: 2 }}>
                              <Typography variant="body2">
                                <strong>Warning:</strong> You are requesting {leaveDays} days but only have {currentBalance} days remaining for {values.leaveType} leave.
                                This request may require special approval.
                              </Typography>
                            </Alert>
                          );
                        } else if (leaveDays > 0) {
                          return (
                            <Alert severity="info" sx={{ mt: 2 }}>
                              <Typography variant="body2">
                                <strong>Leave Balance:</strong> You have {currentBalance - leaveDays} days remaining after this request.
                              </Typography>
                            </Alert>
                          );
                        }
                        return null;
                      })()}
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
                    startIcon={<Send />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Leave Application'}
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

export default LeaveApplicationForm; 