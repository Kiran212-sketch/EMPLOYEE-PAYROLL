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
  Receipt,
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
  Money
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  lastWorkingDay: Yup.date().required('Last Working Day is required'),
  certificateDate: Yup.date().required('Certificate Date is required')
});

const duesCategories = [
  {
    id: 'salary',
    name: 'Salary & Benefits',
    icon: <Money />,
    items: [
      'Final Salary Payment',
      'Leave Encashment',
      'Bonus/Incentives',
      'Overtime Payment',
      'Allowances Settlement',
      'Benefits Finalization'
    ],
    mandatory: true
  },
  {
    id: 'advances',
    name: 'Advances & Loans',
    icon: <Receipt />,
    items: [
      'Salary Advances',
      'Travel Advances',
      'Personal Loans',
      'Housing Advances',
      'Medical Advances',
      'Other Advances'
    ],
    mandatory: true
  },
  {
    id: 'expenses',
    name: 'Expenses & Claims',
    icon: <Receipt />,
    items: [
      'Travel Expenses',
      'Business Expenses',
      'Reimbursement Claims',
      'Petty Cash',
      'Project Expenses',
      'Other Claims'
    ],
    mandatory: true
  },
  {
    id: 'assets',
    name: 'Company Assets',
    icon: <Computer />,
    items: [
      'IT Equipment Returned',
      'Office Equipment Returned',
      'Company Vehicle Returned',
      'Access Cards Returned',
      'Office Keys Returned',
      'Other Assets Returned'
    ],
    mandatory: true
  },
  {
    id: 'projects',
    name: 'Project Dues',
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
  },
  {
    id: 'compliance',
    name: 'Compliance & Legal',
    icon: <Gavel />,
    items: [
      'Tax Deductions Finalized',
      'PF/ESIC Settlement',
      'Gratuity Calculation',
      'Legal Compliance Check',
      'Contract Obligations Met',
      'Exit Documentation Complete'
    ],
    mandatory: true
  }
];

const NoDuesCertificateForm = () => {
  const [duesStatus, setDuesStatus] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  const handleDuesToggle = (categoryId, itemIndex, cleared) => {
    setDuesStatus(prev => ({
      ...prev,
      [`${categoryId}_${itemIndex}`]: cleared
    }));
  };

  const getCategoryCompletion = (categoryId) => {
    const category = duesCategories.find(c => c.id === categoryId);
    if (!category) return 0;
    
    const clearedItems = category.items.filter((_, index) => 
      duesStatus[`${categoryId}_${index}`]
    );
    
    return (clearedItems.length / category.items.length) * 100;
  };

  const getOverallCompletion = () => {
    const totalItems = duesCategories.reduce((total, cat) => total + cat.items.length, 0);
    const clearedItems = Object.values(duesStatus).filter(Boolean).length;
    return (clearedItems / totalItems) * 100;
  };

  const isStepComplete = (stepIndex) => {
    const category = duesCategories[stepIndex];
    if (!category) return false;
    
    const completion = getCategoryCompletion(category.id);
    return completion === 100;
  };

  const canProceedToNext = (stepIndex) => {
    const category = duesCategories[stepIndex];
    if (!category) return false;
    
    if (category.mandatory) {
      return isStepComplete(stepIndex);
    }
    
    // For non-mandatory categories, allow proceeding even if not complete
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
    console.log('Form submitted:', { ...values, duesStatus, overallCompletion: getOverallCompletion() });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setDuesStatus({});
      setActiveStep(0);
      setCompletedSteps([]);
      alert('No Dues Certificate submitted successfully!');
    }, 2000);
  };

  const getCompletionColor = (completion) => {
    if (completion === 100) return 'success';
    if (completion >= 70) return 'warning';
    return 'error';
  };

  const getDuesStatus = () => {
    const mandatoryCategories = duesCategories.filter(cat => cat.mandatory);
    const allMandatoryCleared = mandatoryCategories.every(cat => 
      getCategoryCompletion(cat.id) === 100
    );
    
    if (allMandatoryCleared) {
      return { status: 'clear', color: 'success', label: 'No Dues - Clear to Proceed' };
    } else {
      return { status: 'pending', color: 'warning', label: 'Dues Pending - Cannot Proceed' };
    }
  };

  return (
    <Box className="form-wrapper">
      <Card className="no-dues-certificate-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              No Dues Certificate Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Comprehensive verification of all outstanding dues and obligations
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This certificate confirms that the employee has no outstanding dues 
              or obligations to the company. All mandatory categories must be cleared before the certificate can be issued.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              department: '',
              designation: '',
              lastWorkingDay: '',
              certificateDate: new Date().toISOString().split('T')[0],
              managerName: '',
              hrRepresentative: '',
              financeRepresentative: '',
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
                      name="certificateDate"
                      label="Certificate Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.certificateDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.certificateDate && Boolean(errors.certificateDate)}
                      helperText={touched.certificateDate && errors.certificateDate}
                      required
                    />
                  </Grid>

                  {/* Dues Status Overview */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box className="dues-overview">
                      <Typography variant="h6" className="overview-title">
                        <Receipt sx={{ mr: 1 }} />
                        Dues Status Overview
                      </Typography>
                      
                      <Box className="overview-summary">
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
                          <span className="summary-label">Categories Cleared:</span>
                          <span className="summary-value">
                            {duesCategories.filter(cat => 
                              getCategoryCompletion(cat.id) === 100
                            ).length} / {duesCategories.length}
                          </span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Mandatory Categories:</span>
                          <span className="summary-value">
                            {duesCategories.filter(cat => 
                              cat.mandatory && getCategoryCompletion(cat.id) === 100
                            ).length} / {duesCategories.filter(cat => cat.mandatory).length}
                          </span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Certificate Status:</span>
                          <span className="summary-value">
                            <Chip
                              label={getDuesStatus().label}
                              color={getDuesStatus().color}
                              size="medium"
                              variant="outlined"
                            />
                          </span>
                        </Box>
                      </Box>

                      {getDuesStatus().status === 'clear' ? (
                        <Alert severity="success" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Clear:</strong> All mandatory dues have been cleared. 
                            The No Dues Certificate can be issued.
                          </Typography>
                        </Alert>
                      ) : (
                        <Alert severity="warning" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Pending:</strong> Some mandatory dues are still pending. 
                            Please clear all outstanding items before proceeding.
                          </Typography>
                        </Alert>
                      )}
                    </Box>
                  </Grid>

                  {/* Dues Verification Steps */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Dues Verification Steps
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Stepper activeStep={activeStep} orientation="vertical">
                      {duesCategories.map((category, index) => (
                        <Step key={category.id} completed={isStepComplete(index)}>
                          <StepLabel
                            onClick={() => handleStepClick(index)}
                            sx={{ cursor: 'canProceedToNext(index) ? "pointer" : "default"' }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              {category.icon}
                              <Typography variant="subtitle1">
                                {category.name}
                                {category.mandatory && (
                                  <Chip 
                                    label="Mandatory" 
                                    size="small" 
                                    color="error" 
                                    sx={{ ml: 1 }}
                                  />
                                )}
                              </Typography>
                              <Chip
                                label={`${Math.round(getCategoryCompletion(category.id))}%`}
                                color={getCompletionColor(getCategoryCompletion(category.id))}
                                size="small"
                                variant="outlined"
                              />
                            </Box>
                          </StepLabel>
                          
                          <StepContent>
                            <Box className="category-verification">
                              <Typography variant="subtitle2" color="primary" gutterBottom>
                                Verification Items for {category.name}
                              </Typography>
                              
                              <Grid container spacing={2}>
                                {category.items.map((item, itemIndex) => (
                                  <Grid item xs={12} key={itemIndex}>
                                    <FormControlLabel
                                      control={
                                        <Checkbox
                                          checked={!!duesStatus[`${category.id}_${itemIndex}`]}
                                          onChange={(e) => handleDuesToggle(
                                            category.id, 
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
                                  {activeStep === duesCategories.length - 1 ? 'Finish' : 'Next'}
                                </Button>
                              </Box>
                            </Box>
                          </StepContent>
                        </Step>
                      ))}
                    </Stepper>
                  </Grid>

                  {/* Department Representatives */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Business sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Department Representatives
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
                      name="financeRepresentative"
                      label="Finance Representative"
                      value={values.financeRepresentative}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Category Status Summary */}
                  <Grid item xs={12}>
                    <Box className="category-summary">
                      <Typography variant="h6" className="summary-title">
                        <CheckCircle sx={{ mr: 1 }} />
                        Category Verification Status
                      </Typography>
                      
                      <Grid container spacing={2}>
                        {duesCategories.map((category) => (
                          <Grid item xs={12} md={6} key={category.id}>
                            <Card variant="outlined" className="category-status-card">
                              <CardContent>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                  {category.icon}
                                  <Typography variant="subtitle1">
                                    {category.name}
                                  </Typography>
                                  {category.mandatory && (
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
                                    label={`${Math.round(getCategoryCompletion(category.id))}%`}
                                    color={getCompletionColor(getCategoryCompletion(category.id))}
                                    size="small"
                                  />
                                </Box>
                                
                                <Box sx={{ mt: 1 }}>
                                  <Box className="progress-indicator">
                                    <Box 
                                      className="progress-bar"
                                      sx={{ 
                                        width: `${getCategoryCompletion(category.id)}%`,
                                        bgcolor: getCompletionColor(getCategoryCompletion(category.id)) === 'success' ? 'success.main' : 
                                                getCompletionColor(getCategoryCompletion(category.id)) === 'warning' ? 'warning.main' : 'error.main'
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
                      placeholder="Any additional notes, special instructions, or considerations for the dues verification process..."
                    />
                  </Grid>

                  {/* Final Certificate Summary */}
                  <Grid item xs={12}>
                    <Box className="final-summary">
                      <Typography variant="h6" className="summary-title">
                        <Receipt sx={{ mr: 1 }} />
                        Final Certificate Summary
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
                        <span className="summary-label">Mandatory Categories Cleared:</span>
                        <span className="summary-value">
                          {duesCategories.filter(cat => 
                            cat.mandatory && getCategoryCompletion(cat.id) === 100
                          ).length} / {duesCategories.filter(cat => cat.mandatory).length}
                        </span>
                      </Box>

                      <Box className="summary-item">
                        <span className="summary-label">Certificate Status:</span>
                        <span className="summary-value">
                          <Chip
                            label={getDuesStatus().label}
                            color={getDuesStatus().color}
                            size="medium"
                          />
                        </span>
                      </Box>

                      {getDuesStatus().status === 'clear' ? (
                        <Alert severity="success" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Certificate Ready:</strong> All mandatory dues have been verified and cleared. 
                            The No Dues Certificate can be issued to the employee.
                          </Typography>
                        </Alert>
                      ) : (
                        <Alert severity="warning" sx={{ mt: 2 }}>
                          <Typography variant="body2">
                            <strong>Certificate Pending:</strong> Some mandatory dues are still pending verification. 
                            Please ensure all outstanding items are cleared before issuing the certificate.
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
                        <strong>Declaration:</strong> I hereby confirm that all dues and obligations have been verified 
                        as per company policies. The employee has no outstanding dues to the company, and all mandatory 
                        categories have been cleared. This certificate is valid for final settlement and exit procedures.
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
                        disabled={isSubmitting || getDuesStatus().status !== 'clear'}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit No Dues Certificate'}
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

export default NoDuesCertificateForm; 