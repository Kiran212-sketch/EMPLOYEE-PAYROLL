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
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Stepper,
  Step,
  StepLabel,
  StepContent
} from '@mui/material';
import {
  Person,
  ExitToApp,
  CheckCircle,
  Warning,
  Info,
  Business,
  Work,
  Schedule,
  AccountBalance,
  Gavel,
  Security,
  Computer,
  Receipt
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  lastWorkingDay: Yup.date().required('Last Working Day is required'),
  clearanceDate: Yup.date().required('Clearance Date is required')
});

const clearanceDepartments = [
  {
    id: 'it',
    name: 'IT Department',
    icon: <Computer />,
    items: [
      'Laptop/Desktop Returned',
      'Software Licenses Revoked',
      'Email Account Deactivated',
      'VPN Access Removed',
      'System Access Revoked',
      'Data Backup Completed'
    ],
    mandatory: true
  },
  {
    id: 'hr',
    name: 'HR Department',
    icon: <Work />,
    items: [
      'ID Card Returned',
      'Access Card Returned',
      'Company Property Returned',
      'Exit Interview Completed',
      'Final Documents Signed',
      'Benefits Information Provided'
    ],
    mandatory: true
  },
  {
    id: 'finance',
    name: 'Finance Department',
    icon: <Receipt />,
    items: [
      'Outstanding Advances Settled',
      'Expense Claims Submitted',
      'Salary Advance Repaid',
      'Company Credit Card Returned',
      'Travel Advances Settled',
      'Final Settlement Calculated'
    ],
    mandatory: true
  },
  {
    id: 'admin',
    name: 'Admin Department',
    icon: <Business />,
    items: [
      'Office Keys Returned',
      'Parking Access Removed',
      'Canteen Access Removed',
      'Company Vehicle Returned',
      'Office Space Cleared',
      'Personal Items Collected'
    ],
    mandatory: true
  },
  {
    id: 'security',
    name: 'Security Department',
    icon: <Security />,
    items: [
      'Building Access Removed',
      'Parking Access Removed',
      'Visitor Pass Returned',
      'Security Clearance Given',
      'Exit Pass Issued',
      'Final Security Check'
    ],
    mandatory: true
  },
  {
    id: 'projects',
    name: 'Project Teams',
    icon: <Work />,
    items: [
      'Project Handover Completed',
      'Client Handover Done',
      'Project Documentation Updated',
      'Knowledge Transfer Completed',
      'Ongoing Tasks Handed Over',
      'Project Access Removed'
    ],
    mandatory: false
  }
];

const ExitClearanceForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [clearanceStatus, setClearanceStatus] = useState({});
  const [completedSteps, setCompletedSteps] = useState([]);

  const handleClearanceToggle = (departmentId, itemIndex, completed) => {
    setClearanceStatus(prev => ({
      ...prev,
      [`${departmentId}_${itemIndex}`]: completed
    }));
  };

  const getDepartmentCompletion = (departmentId) => {
    const department = clearanceDepartments.find(d => d.id === departmentId);
    if (!department) return 0;
    
    const completedItems = department.items.filter((_, index) => 
      clearanceStatus[`${departmentId}_${index}`]
    );
    
    return (completedItems.length / department.items.length) * 100;
  };

  const getOverallCompletion = () => {
    const totalItems = clearanceDepartments.reduce((total, dept) => total + dept.items.length, 0);
    const completedItems = Object.values(clearanceStatus).filter(Boolean).length;
    return (completedItems / totalItems) * 100;
  };

  const isStepComplete = (stepIndex) => {
    const department = clearanceDepartments[stepIndex];
    if (!department) return false;
    
    const completion = getDepartmentCompletion(department.id);
    return completion === 100;
  };

  const canProceedToNext = (stepIndex) => {
    const department = clearanceDepartments[stepIndex];
    if (!department) return false;
    
    if (department.mandatory) {
      return isStepComplete(stepIndex);
    }
    
    // For non-mandatory departments, allow proceeding even if not complete
    return true;
  };

  const handleNext = () => {
    if (canProceedToNext(activeStep)) {
      setActiveStep(prev => prev + 1);
      setCompletedSteps(prev => [...prev, activeStep]);
    }
  };

  const handleBack = () => {
    setActiveStep(prev => prev - 1);
  };

  const handleStepClick = (stepIndex) => {
    if (stepIndex <= activeStep || canProceedToNext(stepIndex - 1)) {
      setActiveStep(stepIndex);
    }
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, clearanceStatus, overallCompletion: getOverallCompletion() });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setClearanceStatus({});
      setActiveStep(0);
      setCompletedSteps([]);
      alert('Exit Clearance submitted successfully!');
    }, 2000);
  };

  const getCompletionColor = (completion) => {
    if (completion === 100) return 'success';
    if (completion >= 70) return 'warning';
    return 'error';
  };

  return (
    <Box className="form-wrapper">
      <Card className="exit-clearance-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Exit Clearance Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Comprehensive exit clearance from all departments
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> All departments must complete their clearance before the employee can proceed. 
              This ensures proper handover and settlement of all company assets and responsibilities.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              department: '',
              designation: '',
              lastWorkingDay: '',
              clearanceDate: new Date().toISOString().split('T')[0],
              managerName: '',
              hrRepresentative: '',
              clearanceCoordinator: '',
              additionalNotes: ''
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
                      label="Employee Name"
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
                      error={touched.employeeId && Boolean(errors.employeeId)}
                      helperText={touched.employeeId && errors.employeeId}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="department"
                      label="Department"
                      value={values.department}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="designation"
                      label="Designation"
                      value={values.designation}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="lastWorkingDay"
                      label="Last Working Day"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.lastWorkingDay}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.lastWorkingDay && Boolean(errors.lastWorkingDay)}
                      helperText={touched.lastWorkingDay && errors.lastWorkingDay}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="clearanceDate"
                      label="Clearance Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.clearanceDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.clearanceDate && Boolean(errors.clearanceDate)}
                      helperText={touched.clearanceDate && errors.clearanceDate}
                      required
                    />
                  </Grid>

                  {/* Clearance Progress */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box className="clearance-progress">
                      <Typography variant="h6" className="progress-title">
                        <ExitToApp sx={{ mr: 1 }} />
                        Overall Clearance Progress
                      </Typography>
                      
                      <Box className="progress-summary">
                        <Box className="summary-item">
                          <span className="summary-label">Overall Completion:</span>
                          <span className="summary-value">
                            <Chip
                              label={`${Math.round(getOverallCompletion())}%`}
                              color={getCompletionColor(getOverallCompletion())}
                              size="medium"
                              variant="outlined"
                            />
                          </span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Departments Cleared:</span>
                          <span className="summary-value">
                            {clearanceDepartments.filter(dept => 
                              getDepartmentCompletion(dept.id) === 100
                            ).length} / {clearanceDepartments.length}
                          </span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Mandatory Departments:</span>
                          <span className="summary-value">
                            {clearanceDepartments.filter(dept => 
                              dept.mandatory && getDepartmentCompletion(dept.id) === 100
                            ).length} / {clearanceDepartments.filter(dept => dept.mandatory).length}
                          </span>
                        </Box>
                      </Box>

                      {getOverallCompletion() === 100 && (
                        <Alert severity="success" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Complete:</strong> All departments have completed their clearance. 
                            The employee can proceed with final settlement.
                          </Typography>
                        </Alert>
                      )}
                    </Box>
                  </Grid>

                  {/* Department Clearance Steps */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Department Clearance Steps
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Stepper activeStep={activeStep} orientation="vertical">
                      {clearanceDepartments.map((department, index) => (
                        <Step key={department.id} completed={isStepComplete(index)}>
                          <StepLabel
                            onClick={() => handleStepClick(index)}
                            sx={{ cursor: 'canProceedToNext(index) ? "pointer" : "default"' }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              {department.icon}
                              <Typography variant="subtitle1">
                                {department.name}
                                {department.mandatory && (
                                  <Chip 
                                    label="Mandatory" 
                                    size="small" 
                                    color="error" 
                                    sx={{ ml: 1 }}
                                  />
                                )}
                              </Typography>
                              <Chip
                                label={`${Math.round(getDepartmentCompletion(department.id))}%`}
                                color={getCompletionColor(getDepartmentCompletion(department.id))}
                                size="small"
                                variant="outlined"
                              />
                            </Box>
                          </StepLabel>
                          
                          <StepContent>
                            <Box className="department-clearance">
                              <Typography variant="subtitle2" color="primary" gutterBottom>
                                Clearance Items for {department.name}
                              </Typography>
                              
                              <Grid container spacing={2}>
                                {department.items.map((item, itemIndex) => (
                                  <Grid item xs={12} key={itemIndex}>
                                    <FormControlLabel
                                      control={
                                        <Checkbox
                                          checked={!!clearanceStatus[`${department.id}_${itemIndex}`]}
                                          onChange={(e) => handleClearanceToggle(
                                            department.id, 
                                            itemIndex, 
                                            e.target.checked
                                          )}
                                          color="primary"
                                        />
                                      }
                                      label={item}
                                    />
                                  </Grid>
                                ))}
                              </Grid>

                              <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                                <Button
                                  variant="outlined"
                                  onClick={handleBack}
                                  disabled={activeStep === 0}
                                >
                                  Back
                                </Button>
                                
                                <Button
                                  variant="contained"
                                  onClick={handleNext}
                                  disabled={!canProceedToNext(activeStep)}
                                >
                                  {activeStep === clearanceDepartments.length - 1 ? 'Finish' : 'Next'}
                                </Button>
                              </Box>
                            </Box>
                          </StepContent>
                        </Step>
                      ))}
                    </Stepper>
                  </Grid>

                  {/* Clearance Coordinators */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Business sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Clearance Coordinators
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="managerName"
                      label="Manager Name"
                      value={values.managerName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="hrRepresentative"
                      label="HR Representative"
                      value={values.hrRepresentative}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="clearanceCoordinator"
                      label="Clearance Coordinator"
                      value={values.clearanceCoordinator}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Department Status Summary */}
                  <Grid item xs={12}>
                    <Box className="department-summary">
                      <Typography variant="h6" className="summary-title">
                        <CheckCircle sx={{ mr: 1 }} />
                        Department Clearance Status
                      </Typography>
                      
                      <Grid container spacing={2}>
                        {clearanceDepartments.map((department) => (
                          <Grid item xs={12} md={6} key={department.id}>
                            <Card variant="outlined" className="department-status-card">
                              <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                  {department.icon}
                                  <Typography variant="subtitle1">
                                    {department.name}
                                  </Typography>
                                  {department.mandatory && (
                                    <Chip 
                                      label="Mandatory" 
                                      size="small" 
                                      color="error" 
                                      variant="outlined"
                                    />
                                  )}
                                </Box>
                                
                                <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                  <Typography variant="body2" color="text.secondary">
                                    Completion
                                  </Typography>
                                  <Chip
                                    label={`${Math.round(getDepartmentCompletion(department.id))}%`}
                                    color={getCompletionColor(getDepartmentCompletion(department.id))}
                                    size="small"
                                  />
                                </Box>
                                
                                <Box sx={{ mt: 1 }}>
                                  <Box className="progress-indicator">
                                    <Box 
                                      className="progress-bar"
                                      sx={{ 
                                        width: `${getDepartmentCompletion(department.id)}%`,
                                        bgcolor: getCompletionColor(getDepartmentCompletion(department.id)) === 'success' ? 'success.main' : 
                                                getCompletionColor(getDepartmentCompletion(department.id)) === 'warning' ? 'warning.main' : 'error.main'
                                      }}
                                    />
                                  </Box>
                                </Box>
                              </CardContent>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>
                  </Grid>

                  {/* Additional Notes */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Info sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Additional Notes
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="additionalNotes"
                      label="Additional Notes or Special Instructions"
                      multiline
                      rows={4}
                      value={values.additionalNotes}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      placeholder="Any additional notes, special instructions, or considerations for the clearance process..."
                    />
                  </Grid>

                  {/* Final Clearance Summary */}
                  <Grid item xs={12}>
                    <Box className="final-summary">
                      <Typography variant="h6" className="summary-title">
                        <ExitToApp sx={{ mr: 1 }} />
                        Final Clearance Summary
                      </Typography>
                      
                      <Box className="summary-item">
                        <span className="summary-label">Overall Completion:</span>
                        <span className="summary-value">
                          <Chip
                            label={`${Math.round(getOverallCompletion())}%`}
                            color={getCompletionColor(getOverallCompletion())}
                            size="medium"
                          />
                        </span>
                      </Box>

                      <Box className="summary-item">
                        <span className="summary-label">Mandatory Departments Cleared:</span>
                        <span className="summary-value">
                          {clearanceDepartments.filter(dept => 
                            dept.mandatory && getDepartmentCompletion(dept.id) === 100
                          ).length} / {clearanceDepartments.filter(dept => dept.mandatory).length}
                        </span>
                      </Box>

                      <Box className="summary-item">
                        <span className="summary-label">Clearance Status:</span>
                        <span className="summary-value">
                          <Chip
                            label={getOverallCompletion() === 100 ? 'Complete' : 'In Progress'}
                            color={getOverallCompletion() === 100 ? 'success' : 'warning'}
                            size="medium"
                          />
                        </span>
                      </Box>

                      {getOverallCompletion() === 100 ? (
                        <Alert severity="success" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Clearance Complete:</strong> All departments have completed their clearance. 
                            The employee can proceed with final settlement and exit procedures.
                          </Typography>
                        </Alert>
                      ) : (
                        <Alert severity="warning" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Clearance Pending:</strong> Some departments still need to complete their clearance. 
                            Please ensure all mandatory departments are cleared before final submission.
                          </Typography>
                        </Alert>
                      )}
                    </Box>
                  </Grid>

                  {/* Declaration */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Gavel sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Declaration
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Alert severity="warning" sx={{ mb: 3 }}>
                      <Typography variant="body2">
                        <strong>Declaration:</strong> I hereby confirm that all clearance procedures have been completed 
                        as per company policies. The employee has returned all company assets and completed all necessary 
                        handovers. This clearance is valid for final settlement processing.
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
                        disabled={isSubmitting || getOverallCompletion() < 100}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Exit Clearance'}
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

export default ExitClearanceForm; 