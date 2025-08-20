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
  Money,
  Calculate
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  lastWorkingDay: Yup.date().required('Last Working Day is required'),
  settlementDate: Yup.date().required('Settlement Date is required')
});

const settlementComponents = [
  {
    id: 'earnings',
    name: 'Earnings & Benefits',
    icon: <Money />,
    items: [
      { name: 'Basic Salary', type: 'earnings', calculation: 'monthly' },
      { name: 'Dearness Allowance', type: 'earnings', calculation: 'monthly' },
      { name: 'House Rent Allowance', type: 'earnings', calculation: 'monthly' },
      { name: 'Leave Travel Allowance', type: 'earnings', calculation: 'annual' },
      { name: 'Other Allowances', type: 'earnings', calculation: 'monthly' },
      { name: 'Leave Encashment', type: 'earnings', calculation: 'one-time' },
      { name: 'Bonus/Incentives', type: 'earnings', calculation: 'one-time' },
      { name: 'Gratuity', type: 'earnings', calculation: 'one-time' }
    ],
    mandatory: true
  },
  {
    id: 'deductions',
    name: 'Deductions & Recoveries',
    icon: <Receipt />,
    items: [
      { name: 'Income Tax (TDS)', type: 'deductions', calculation: 'monthly' },
      { name: 'Provident Fund', type: 'deductions', calculation: 'monthly' },
      { name: 'ESIC Contribution', type: 'deductions', calculation: 'monthly' },
      { name: 'Professional Tax', type: 'deductions', calculation: 'monthly' },
      { name: 'Salary Advances', type: 'deductions', calculation: 'one-time' },
      { name: 'Travel Advances', type: 'deductions', calculation: 'one-time' },
      { name: 'Other Advances', type: 'deductions', calculation: 'one-time' },
      { name: 'Notice Period Deduction', type: 'deductions', calculation: 'one-time' }
    ],
    mandatory: true
  },
  {
    id: 'reimbursements',
    name: 'Reimbursements & Claims',
    icon: <Receipt />,
    items: [
      { name: 'Travel Expenses', type: 'reimbursements', calculation: 'one-time' },
      { name: 'Business Expenses', type: 'reimbursements', calculation: 'one-time' },
      { name: 'Medical Expenses', type: 'reimbursements', calculation: 'one-time' },
      { name: 'Other Claims', type: 'reimbursements', calculation: 'one-time' }
    ],
    mandatory: false
  },
  {
    id: 'adjustments',
    name: 'Adjustments & Corrections',
    icon: <Calculate />,
    items: [
      { name: 'Previous Month Adjustments', type: 'adjustments', calculation: 'one-time' },
      { name: 'Overtime Calculations', type: 'adjustments', calculation: 'one-time' },
      { name: 'Holiday Pay Adjustments', type: 'adjustments', calculation: 'one-time' },
      { name: 'Other Corrections', type: 'adjustments', calculation: 'one-time' }
    ],
    mandatory: false
  }
];

const FullFinalSettlementForm = () => {
  const [settlementData, setSettlementData] = useState({});
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);

  const handleSettlementUpdate = (categoryId, itemIndex, field, value) => {
    setSettlementData(prev => ({
      ...prev,
      [`${categoryId}_${itemIndex}`]: {
        ...prev[`${categoryId}_${itemIndex}`],
        [field]: value
      }
    }));
  };

  const getCategoryCompletion = (categoryId) => {
    const category = settlementComponents.find(c => c.id === categoryId);
    if (!category) return 0;
    
    const completedItems = category.items.filter((_, index) => {
      const itemData = settlementData[`${categoryId}_${index}`];
      return itemData && itemData.amount !== undefined && itemData.amount !== '';
    });
    
    return (completedItems.length / category.items.length) * 100;
  };

  const getOverallCompletion = () => {
    const totalItems = settlementComponents.reduce((total, cat) => total + cat.items.length, 0);
    const completedItems = Object.keys(settlementData).length;
    return (completedItems / totalItems) * 100;
  };

  const isStepComplete = (stepIndex) => {
    const category = settlementComponents[stepIndex];
    if (!category) return false;
    
    const completion = getCategoryCompletion(category.id);
    return completion === 100;
  };

  const canProceedToNext = (stepIndex) => {
    const category = settlementComponents[stepIndex];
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

  const calculateTotalEarnings = () => {
    let total = 0;
    Object.keys(settlementData).forEach(key => {
      const [categoryId, itemIndex] = key.split('_');
      const category = settlementComponents.find(c => c.id === categoryId);
      if (category) {
        const item = category.items[parseInt(itemIndex)];
        if (item && item.type === 'earnings') {
          const amount = parseFloat(settlementData[key].amount) || 0;
          total += amount;
        }
      }
    });
    return total;
  };

  const calculateTotalDeductions = () => {
    let total = 0;
    Object.keys(settlementData).forEach(key => {
      const [categoryId, itemIndex] = key.split('_');
      const category = settlementComponents.find(c => c.id === categoryId);
      if (category) {
        const item = category.items[parseInt(itemIndex)];
        if (item && item.type === 'deductions') {
          const amount = parseFloat(settlementData[key].amount) || 0;
          total += amount;
        }
      }
    });
    return total;
  };

  const calculateTotalReimbursements = () => {
    let total = 0;
    Object.keys(settlementData).forEach(key => {
      const [categoryId, itemIndex] = key.split('_');
      const category = settlementComponents.find(c => c.id === categoryId);
      if (category) {
        const item = category.items[parseInt(itemIndex)];
        if (item && item.type === 'reimbursements') {
          const amount = parseFloat(settlementData[key].amount) || 0;
          total += amount;
        }
      }
    });
    return total;
  };

  const calculateNetPayable = () => {
    const earnings = calculateTotalEarnings();
    const deductions = calculateTotalDeductions();
    const reimbursements = calculateTotalReimbursements();
    return earnings - deductions + reimbursements;
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { 
      ...values, 
      settlementData, 
      overallCompletion: getOverallCompletion(),
      netPayable: calculateNetPayable()
    });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setSettlementData({});
      setActiveStep(0);
      setCompletedSteps([]);
      alert('Full & Final Settlement submitted successfully!');
    }, 2000);
  };

  const getCompletionColor = (completion) => {
    if (completion === 100) return 'success';
    if (completion >= 70) return 'warning';
    return 'error';
  };

  const getSettlementStatus = () => {
    const mandatoryCategories = settlementComponents.filter(cat => cat.mandatory);
    const allMandatoryComplete = mandatoryCategories.every(cat => 
      getCategoryCompletion(cat.id) === 100
    );
    
    if (allMandatoryComplete) {
      return { status: 'complete', color: 'success', label: 'Settlement Complete' };
    } else {
      return { status: 'pending', color: 'warning', label: 'Settlement Pending' };
    }
  };

  return (
    <Box className="form-wrapper">
      <Card className="full-final-settlement-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Full & Final Settlement Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Comprehensive calculation of final settlement amount
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This form calculates the final settlement amount including all earnings, 
              deductions, and reimbursements. All mandatory categories must be completed before submission.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              department: '',
              designation: '',
              joiningDate: '',
              lastWorkingDay: '',
              settlementDate: new Date().toISOString().split('T')[0],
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
                      name="joiningDate"
                      label="Joining Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.joiningDate}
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
                      name="settlementDate"
                      label="Settlement Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.settlementDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.settlementDate && Boolean(errors.settlementDate)}
                      helperText={touched.settlementDate && errors.settlementDate}
                      required
                    />
                  </Grid>

                  {/* Settlement Summary */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box className="settlement-summary">
                      <Typography variant="h6" className="summary-title">
                        <Calculate sx={{ mr: 1 }} />
                        Settlement Summary
                      </Typography>
                      
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={3}>
                          <Box className="summary-item">
                            <span className="summary-label">Total Earnings:</span>
                            <span className="summary-value">
                              ₹{calculateTotalEarnings().toLocaleString()}
                            </span>
                          </Box>
                        </Grid>

                        <Grid item xs={12} md={3}>
                          <Box className="summary-item">
                            <span className="summary-label">Total Deductions:</span>
                            <span className="summary-value">
                              ₹{calculateTotalDeductions().toLocaleString()}
                            </span>
                          </Box>
                        </Grid>

                        <Grid item xs={12} md={3}>
                          <Box className="summary-item">
                            <span className="summary-label">Reimbursements:</span>
                            <span className="summary-value">
                              ₹{calculateTotalReimbursements().toLocaleString()}
                            </span>
                          </Box>
                        </Grid>

                        <Grid item xs={12} md={3}>
                          <Box className="summary-item">
                            <span className="summary-label">Net Payable:</span>
                            <span className="summary-value">
                              <Chip
                                label={`₹${calculateNetPayable().toLocaleString()}`}
                                color={calculateNetPayable() >= 0 ? 'success' : 'error'}
                                size="medium"
                                variant="outlined"
                              />
                            </span>
                          </Box>
                        </Grid>
                      </Grid>

                      <Box className="summary-item">
                        <span className="summary-label">Settlement Status:</span>
                        <span className="summary-value">
                          <Chip
                            label={getSettlementStatus().label}
                            color={getSettlementStatus().color}
                            size="medium"
                            variant="outlined"
                          />
                        </span>
                      </Box>
                    </Box>
                  </Grid>

                  {/* Settlement Components */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Settlement Components
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Stepper activeStep={activeStep} orientation="vertical">
                      {settlementComponents.map((category, index) => (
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
                            <Box className="category-settlement">
                              <Typography variant="subtitle2" color="primary" gutterBottom>
                                Settlement Items for {category.name}
                              </Typography>
                              
                              <Grid container spacing={2}>
                                {category.items.map((item, itemIndex) => {
                                  const itemData = settlementData[`${category.id}_${itemIndex}`] || {};
                                  return (
                                    <Grid item xs={12} key={itemIndex}>
                                      <Card variant="outlined" className="settlement-item-card">
                                        <CardContent>
                                          <Grid container spacing={2} alignItems="center">
                                            <Grid item xs={12} md={4}>
                                              <Typography variant="subtitle2">
                                                {item.name}
                                              </Typography>
                                              <Typography variant="caption" color="text.secondary">
                                                {item.calculation} calculation
                                              </Typography>
                                            </Grid>

                                            <Grid item xs={12} md={3}>
                                              <TextField
                                                fullWidth
                                                size="small"
                                                label="Amount"
                                                type="number"
                                                value={itemData.amount || ''}
                                                onChange={(e) => handleSettlementUpdate(
                                                  category.id, 
                                                  itemIndex, 
                                                  'amount', 
                                                  e.target.value
                                                )}
                                                placeholder="0.00"
                                              />
                                            </Grid>

                                            <Grid item xs={12} md={3}>
                                              <TextField
                                                fullWidth
                                                size="small"
                                                label="Remarks"
                                                value={itemData.remarks || ''}
                                                onChange={(e) => handleSettlementUpdate(
                                                  category.id, 
                                                  itemIndex, 
                                                  'remarks', 
                                                  e.target.value
                                                )}
                                                placeholder="Any remarks..."
                                              />
                                            </Grid>

                                            <Grid item xs={12} md={2}>
                                              <FormControlLabel
                                                control={
                                                  <Checkbox
                                                    checked={!!itemData.verified}
                                                    onChange={(e) => handleSettlementUpdate(
                                                      category.id, 
                                                      itemIndex, 
                                                      'verified', 
                                                      e.target.checked
                                                    )}
                                                    color="primary"
                                                  />
                                                }
                                                label="Verified"
                                              />
                                            </Grid>
                                          </Grid>
                                        </CardContent>
                                      </Card>
                                    </Grid>
                                  );
                                })}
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
                                  {activeStep === settlementComponents.length - 1 ? 'Finish' : 'Next'}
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
                        Category Completion Status
                      </Typography>
                      
                      <Grid container spacing={2}>
                        {settlementComponents.map((category) => (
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
                      placeholder="Any additional notes, special instructions, or considerations for the settlement process..."
                    />
                  </Grid>

                  {/* Final Settlement Summary */}
                  <Grid item xs={12}>
                    <Box className="final-summary">
                      <Typography variant="h6" className="summary-title">
                        <Calculate sx={{ mr: 1 }} />
                        Final Settlement Summary
                      </Typography>
                      
                      <TableContainer component={Paper} variant="outlined">
                        <Table>
                          <TableHead>
                            <TableRow>
                              <TableCell>Component</TableCell>
                              <TableCell align="right">Amount (₹)</TableCell>
                              <TableCell>Status</TableCell>
                            </TableRow>
                          </TableHead>
                          <TableBody>
                            <TableRow>
                              <TableCell><strong>Total Earnings</strong></TableCell>
                              <TableCell align="right">
                                <strong>{calculateTotalEarnings().toLocaleString()}</strong>
                              </TableCell>
                              <TableCell>
                                <Chip label="Calculated" color="success" size="small" />
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell><strong>Total Deductions</strong></TableCell>
                              <TableCell align="right">
                                <strong>{calculateTotalDeductions().toLocaleString()}</strong>
                              </TableCell>
                              <TableCell>
                                <Chip label="Calculated" color="success" size="small" />
                              </TableCell>
                            </TableRow>
                            <TableRow>
                              <TableCell><strong>Reimbursements</strong></TableCell>
                              <TableCell align="right">
                                <strong>{calculateTotalReimbursements().toLocaleString()}</strong>
                              </TableCell>
                              <TableCell>
                                <Chip label="Calculated" color="success" size="small" />
                              </TableCell>
                            </TableRow>
                            <TableRow sx={{ backgroundColor: 'background.paper' }}>
                              <TableCell><strong>Net Payable</strong></TableCell>
                              <TableCell align="right">
                                <strong>
                                  <Chip
                                    label={`₹${calculateNetPayable().toLocaleString()}`}
                                    color={calculateNetPayable() >= 0 ? 'success' : 'error'}
                                    size="medium"
                                  />
                                </strong>
                              </TableCell>
                              <TableCell>
                                <Chip 
                                  label={getSettlementStatus().label} 
                                  color={getSettlementStatus().color} 
                                  size="small" 
                                />
                              </TableCell>
                            </TableRow>
                          </TableBody>
                        </Table>
                      </TableContainer>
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
                        <strong>Declaration:</strong> I hereby confirm that all settlement calculations have been verified 
                        as per company policies. The final settlement amount has been calculated correctly including all 
                        earnings, deductions, and reimbursements. This settlement is ready for processing.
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
                        disabled={isSubmitting || getSettlementStatus().status !== 'complete'}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Full & Final Settlement'}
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

export default FullFinalSettlementForm; 