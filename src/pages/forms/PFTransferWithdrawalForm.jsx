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
  Radio,
  RadioGroup,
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
  StepContent,
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  Person,
  AccountBalance,
  Receipt,
  CheckCircle,
  Warning,
  Info,
  Business,
  Work,
  Schedule,
  Money,
  Gavel,
  Security,
  Computer,
  Calculate,
  ExpandMore,
  AccountCircle,
  CreditCard,
  Description
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  pfAccountNumber: Yup.string().required('PF Account Number is required'),
  uanNumber: Yup.string().required('UAN Number is required'),
  requestType: Yup.string().required('Request Type is required'),
  bankName: Yup.string().when('requestType', {
    is: 'withdrawal',
    then: Yup.string().required('Bank Name is required')
  }),
  accountNumber: Yup.string().when('requestType', {
    is: 'withdrawal',
    then: Yup.string().required('Account Number is required')
  }),
  ifscCode: Yup.string().when('requestType', {
    is: 'withdrawal',
    then: Yup.string().required('IFSC Code is required')
  })
});

const pfDetails = {
  employeeContribution: 0,
  employerContribution: 0,
  totalBalance: 0,
  interestEarned: 0,
  lastContributionDate: '',
  withdrawalEligibility: false,
  transferEligibility: true
};

const PFTransferWithdrawalForm = () => {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState([]);
  const [requestType, setRequestType] = useState('');
  const [pfBalance, setPfBalance] = useState(pfDetails);
  const [documents, setDocuments] = useState([]);

  const steps = [
    {
      label: 'Employee Information',
      description: 'Basic employee and PF account details',
      icon: <Person />
    },
    {
      label: 'PF Account Details',
      description: 'PF balance and contribution information',
      icon: <AccountBalance />
    },
    {
      label: 'Request Details',
      description: 'Transfer or withdrawal request specifics',
      icon: <Receipt />
    },
    {
      label: 'Bank Details',
      description: 'Bank account information for processing',
      icon: <CreditCard />
    },
    {
      label: 'Documents & Declaration',
      description: 'Required documents and final declaration',
      icon: <Description />
    }
  ];

  const isStepComplete = (stepIndex) => {
    // Add logic to check if step is complete
    return completedSteps.includes(stepIndex);
  };

  const canProceedToNext = (stepIndex) => {
    // Add logic to check if can proceed to next step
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

  const handleRequestTypeChange = (event) => {
    setRequestType(event.target.value);
  };

  const handleDocumentUpload = (event) => {
    const files = Array.from(event.target.files);
    setDocuments(prev => [...prev, ...files]);
  };

  const removeDocument = (index) => {
    setDocuments(prev => prev.filter((_, i) => i !== index));
  };

  const calculateWithdrawalAmount = () => {
    if (requestType === 'withdrawal') {
      // Calculate based on withdrawal rules
      return Math.min(pfBalance.totalBalance * 0.75, pfBalance.totalBalance);
    }
    return 0;
  };

  const getEligibilityStatus = () => {
    if (requestType === 'withdrawal') {
      return pfBalance.withdrawalEligibility ? 
        { status: 'eligible', color: 'success', label: 'Eligible for Withdrawal' } :
        { status: 'not-eligible', color: 'error', label: 'Not Eligible for Withdrawal' };
    } else {
      return pfBalance.transferEligibility ?
        { status: 'eligible', color: 'success', label: 'Eligible for Transfer' } :
        { status: 'not-eligible', color: 'error', label: 'Not Eligible for Transfer' };
    }
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { 
      ...values, 
      requestType,
      pfBalance,
      documents: documents.map(doc => doc.name),
      withdrawalAmount: calculateWithdrawalAmount()
    });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setRequestType('');
      setPfBalance(pfDetails);
      setDocuments([]);
      setActiveStep(0);
      setCompletedSteps([]);
      alert('PF Transfer/Withdrawal request submitted successfully!');
    }, 2000);
  };

  return (
    <Box className="form-wrapper">
      <Card className="pf-transfer-withdrawal-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              PF Transfer / Withdrawal Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Request for PF account transfer or withdrawal processing
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This form is for requesting PF account transfer to a new employer 
              or withdrawal of PF balance. Please ensure all information is accurate and complete.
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
              pfAccountNumber: '',
              uanNumber: '',
              requestType: '',
              bankName: '',
              accountNumber: '',
              ifscCode: '',
              accountType: 'savings',
              nomineeName: '',
              nomineeRelationship: '',
              nomineeContact: '',
              reason: '',
              additionalNotes: ''
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, isSubmitting, handleChange, handleBlur }) => (
              <Form>
                <Grid container spacing={3}>
                  {/* Stepper */}
                  <Grid item xs={12}>
                    <Stepper activeStep={activeStep} orientation="vertical">
                      {steps.map((step, index) => (
                        <Step key={index} completed={isStepComplete(index)}>
                          <StepLabel
                            onClick={() => handleStepClick(index)}
                            sx={{ cursor: 'canProceedToNext(index) ? "pointer" : "default"' }}
                          >
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              {step.icon}
                              <Typography variant="subtitle1">
                                {step.label}
                              </Typography>
                            </Box>
                          </StepLabel>
                          
                          <StepContent>
                            <Box sx={{ mb: 2 }}>
                              <Typography variant="body2" color="text.secondary" gutterBottom>
                                {step.description}
                              </Typography>
                            </Box>

                            {/* Step 1: Employee Information */}
                            {index === 0 && (
                              <Grid container spacing={2}>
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
                                  />
                                </Grid>
                              </Grid>
                            )}

                            {/* Step 2: PF Account Details */}
                            {index === 1 && (
                              <Grid container spacing={2}>
                                <Grid item xs={12} md={6}>
                                  <TextField
                                    fullWidth
                                    name="pfAccountNumber"
                                    label="PF Account Number"
                                    value={values.pfAccountNumber}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.pfAccountNumber && Boolean(errors.pfAccountNumber)}
                                    helperText={touched.pfAccountNumber && errors.pfAccountNumber}
                                    required
                                  />
                                </Grid>

                                <Grid item xs={12} md={6}>
                                  <TextField
                                    fullWidth
                                    name="uanNumber"
                                    label="UAN Number"
                                    value={values.uanNumber}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.uanNumber && Boolean(errors.uanNumber)}
                                    helperText={touched.uanNumber && errors.uanNumber}
                                    required
                                  />
                                </Grid>

                                <Grid item xs={12}>
                                  <Box className="pf-balance-summary">
                                    <Typography variant="h6" className="summary-title">
                                      <AccountBalance sx={{ mr: 1 }} />
                                      PF Account Balance Summary
                                    </Typography>
                                    
                                    <Grid container spacing={2}>
                                      <Grid item xs={12} md={3}>
                                        <Box className="summary-item">
                                          <span className="summary-label">Employee Contribution:</span>
                                          <span className="summary-value">
                                            ₹{pfBalance.employeeContribution.toLocaleString()}
                                          </span>
                                        </Box>
                                      </Grid>

                                      <Grid item xs={12} md={3}>
                                        <Box className="summary-item">
                                          <span className="summary-label">Employer Contribution:</span>
                                          <span className="summary-value">
                                            ₹{pfBalance.employerContribution.toLocaleString()}
                                          </span>
                                        </Box>
                                      </Grid>

                                      <Grid item xs={12} md={3}>
                                        <Box className="summary-item">
                                          <span className="summary-label">Interest Earned:</span>
                                          <span className="summary-value">
                                            ₹{pfBalance.interestEarned.toLocaleString()}
                                          </span>
                                        </Box>
                                      </Grid>

                                      <Grid item xs={12} md={3}>
                                        <Box className="summary-item">
                                          <span className="summary-label">Total Balance:</span>
                                          <span className="summary-value">
                                            <Chip
                                              label={`₹${pfBalance.totalBalance.toLocaleString()}`}
                                              color="primary"
                                              size="medium"
                                              variant="outlined"
                                            />
                                          </span>
                                        </Box>
                                      </Grid>
                                    </Grid>
                                  </Box>
                                </Grid>
                              </Grid>
                            )}

                            {/* Step 3: Request Details */}
                            {index === 2 && (
                              <Grid container spacing={2}>
                                <Grid item xs={12}>
                                  <Typography variant="subtitle1" gutterBottom>
                                    Request Type
                                  </Typography>
                                  <RadioGroup
                                    name="requestType"
                                    value={requestType}
                                    onChange={handleRequestTypeChange}
                                    row
                                  >
                                    <FormControlLabel
                                      value="transfer"
                                      control={<Radio />}
                                      label="PF Transfer to New Employer"
                                    />
                                    <FormControlLabel
                                      value="withdrawal"
                                      control={<Radio />}
                                      label="PF Withdrawal"
                                    />
                                  </RadioGroup>
                                </Grid>

                                {requestType === 'transfer' && (
                                  <>
                                    <Grid item xs={12} md={6}>
                                      <TextField
                                        fullWidth
                                        name="newEmployerName"
                                        label="New Employer Name"
                                        placeholder="Enter new employer company name"
                                      />
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                      <TextField
                                        fullWidth
                                        name="newEmployerPFNumber"
                                        label="New Employer PF Number"
                                        placeholder="Enter new employer PF number"
                                      />
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                      <TextField
                                        fullWidth
                                        name="transferDate"
                                        label="Expected Transfer Date"
                                        type="date"
                                        InputLabelProps={{ shrink: true }}
                                      />
                                    </Grid>
                                  </>
                                )}

                                {requestType === 'withdrawal' && (
                                  <>
                                    <Grid item xs={12} md={6}>
                                      <TextField
                                        fullWidth
                                        name="withdrawalReason"
                                        label="Reason for Withdrawal"
                                        select
                                        value={values.reason}
                                        onChange={handleChange}
                                        onBlur={handleBlur}
                                      >
                                        <MenuItem value="retirement">Retirement</MenuItem>
                                        <MenuItem value="resignation">Resignation</MenuItem>
                                        <MenuItem value="medical">Medical Emergency</MenuItem>
                                        <MenuItem value="education">Education</MenuItem>
                                        <MenuItem value="marriage">Marriage</MenuItem>
                                        <MenuItem value="house">House Construction</MenuItem>
                                        <MenuItem value="other">Other</MenuItem>
                                      </TextField>
                                    </Grid>

                                    <Grid item xs={12} md={6}>
                                      <TextField
                                        fullWidth
                                        name="withdrawalAmount"
                                        label="Withdrawal Amount"
                                        type="number"
                                        value={calculateWithdrawalAmount()}
                                        InputProps={{ readOnly: true }}
                                        helperText="Maximum 75% of total balance for partial withdrawal"
                                      />
                                    </Grid>

                                    <Grid item xs={12}>
                                      <Alert severity="warning">
                                        <Typography variant="body2">
                                          <strong>Note:</strong> Partial withdrawal is limited to 75% of the total 
                                          PF balance. Full withdrawal is only allowed upon retirement or in specific 
                                          circumstances as per EPF rules.
                                        </Typography>
                                      </Alert>
                                    </Grid>
                                  </>
                                )}

                                <Grid item xs={12}>
                                  <TextField
                                    fullWidth
                                    name="additionalNotes"
                                    label="Additional Notes or Special Instructions"
                                    multiline
                                    rows={3}
                                    value={values.additionalNotes}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    placeholder="Any additional information or special instructions..."
                                  />
                                </Grid>
                              </Grid>
                            )}

                            {/* Step 4: Bank Details */}
                            {index === 3 && (
                              <Grid container spacing={2}>
                                <Grid item xs={12}>
                                  <Typography variant="subtitle1" gutterBottom>
                                    Bank Account Details for Processing
                                  </Typography>
                                </Grid>

                                <Grid item xs={12} md={6}>
                                  <TextField
                                    fullWidth
                                    name="bankName"
                                    label="Bank Name"
                                    value={values.bankName}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.bankName && Boolean(errors.bankName)}
                                    helperText={touched.bankName && errors.bankName}
                                    required={requestType === 'withdrawal'}
                                  />
                                </Grid>

                                <Grid item xs={12} md={6}>
                                  <TextField
                                    fullWidth
                                    name="accountNumber"
                                    label="Account Number"
                                    value={values.accountNumber}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.accountNumber && Boolean(errors.accountNumber)}
                                    helperText={touched.accountNumber && errors.accountNumber}
                                    required={requestType === 'withdrawal'}
                                  />
                                </Grid>

                                <Grid item xs={12} md={6}>
                                  <TextField
                                    fullWidth
                                    name="ifscCode"
                                    label="IFSC Code"
                                    value={values.ifscCode}
                                    onChange={handleChange}
                                    onBlur={handleBlur}
                                    error={touched.ifscCode && Boolean(errors.ifscCode)}
                                    helperText={touched.ifscCode && errors.ifscCode}
                                    required={requestType === 'withdrawal'}
                                  />
                                </Grid>

                                <Grid item xs={12} md={6}>
                                  <FormControl fullWidth>
                                    <InputLabel>Account Type</InputLabel>
                                    <Select
                                      name="accountType"
                                      value={values.accountType}
                                      onChange={handleChange}
                                      onBlur={handleBlur}
                                      label="Account Type"
                                    >
                                      <MenuItem value="savings">Savings Account</MenuItem>
                                      <MenuItem value="current">Current Account</MenuItem>
                                      <MenuItem value="salary">Salary Account</MenuItem>
                                    </Select>
                                  </FormControl>
                                </Grid>

                                <Grid item xs={12}>
                                  <Alert severity="info">
                                    <Typography variant="body2">
                                      <strong>Important:</strong> Please ensure the bank account details are correct 
                                      as the PF amount will be credited to this account. Incorrect details may cause 
                                      delays in processing.
                                    </Typography>
                                  </Alert>
                                </Grid>
                              </Grid>
                            )}

                            {/* Step 5: Documents & Declaration */}
                            {index === 4 && (
                              <Grid container spacing={2}>
                                <Grid item xs={12}>
                                  <Typography variant="subtitle1" gutterBottom>
                                    Required Documents
                                  </Typography>
                                </Grid>

                                <Grid item xs={12}>
                                  <Box className="document-upload-section">
                                    <Typography variant="body2" color="text.secondary" gutterBottom>
                                      Please upload the following documents:
                                    </Typography>
                                    
                                    <Box className="required-documents">
                                      <Typography variant="subtitle2" color="primary" gutterBottom>
                                        Mandatory Documents:
                                      </Typography>
                                      <ul>
                                        <li>Identity Proof (Aadhaar/PAN)</li>
                                        <li>Address Proof</li>
                                        <li>Bank Passbook/Cancelled Cheque</li>
                                        <li>Resignation Letter (if applicable)</li>
                                        <li>Exit Clearance Certificate</li>
                                      </ul>
                                    </Box>

                                    <Box className="file-upload-area" sx={{ mt: 2 }}>
                                      <input
                                        type="file"
                                        multiple
                                        onChange={handleDocumentUpload}
                                        accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                                      />
                                      <Typography variant="body2" color="text.secondary">
                                        Click to upload documents (PDF, JPG, PNG, DOC, DOCX)
                                      </Typography>
                                    </Box>

                                    {documents.length > 0 && (
                                      <Box className="uploaded-files-list" sx={{ mt: 2 }}>
                                        <Typography variant="subtitle2" gutterBottom>
                                          Uploaded Documents:
                                        </Typography>
                                        {documents.map((doc, index) => (
                                          <Box key={index} className="uploaded-file-item">
                                            <Typography variant="body2">
                                              {doc.name}
                                            </Typography>
                                            <Button
                                              size="small"
                                              color="error"
                                              onClick={() => removeDocument(index)}
                                            >
                                              Remove
                                            </Button>
                                          </Box>
                                        ))}
                                      </Box>
                                    )}
                                  </Box>
                                </Grid>

                                <Grid item xs={12}>
                                  <Box className="nominee-details">
                                    <Typography variant="subtitle1" gutterBottom>
                                      Nominee Details
                                    </Typography>
                                    
                                    <Grid container spacing={2}>
                                      <Grid item xs={12} md={4}>
                                        <TextField
                                          fullWidth
                                          name="nomineeName"
                                          label="Nominee Name"
                                          value={values.nomineeName}
                                          onChange={handleChange}
                                          onBlur={handleBlur}
                                        />
                                      </Grid>

                                      <Grid item xs={12} md={4}>
                                        <TextField
                                          fullWidth
                                          name="nomineeRelationship"
                                          label="Relationship"
                                          value={values.nomineeRelationship}
                                          onChange={handleChange}
                                          onBlur={handleBlur}
                                        />
                                      </Grid>

                                      <Grid item xs={12} md={4}>
                                        <TextField
                                          fullWidth
                                          name="nomineeContact"
                                          label="Contact Number"
                                          value={values.nomineeContact}
                                          onChange={handleChange}
                                          onBlur={handleBlur}
                                        />
                                      </Grid>
                                    </Grid>
                                  </Box>
                                </Grid>

                                <Grid item xs={12}>
                                  <Box className="eligibility-status">
                                    <Typography variant="h6" className="summary-title">
                                      <CheckCircle sx={{ mr: 1 }} />
                                      Eligibility Status
                                    </Typography>
                                    
                                    <Chip
                                      label={getEligibilityStatus().label}
                                      color={getEligibilityStatus().color}
                                      size="large"
                                      variant="outlined"
                                      sx={{ fontSize: '1.1rem', py: 1 }}
                                    />
                                  </Box>
                                </Grid>

                                <Grid item xs={12}>
                                  <Alert severity="warning">
                                    <Typography variant="body2">
                                      <strong>Declaration:</strong> I hereby declare that all information provided 
                                      in this form is true and correct to the best of my knowledge. I understand 
                                      that any false information may result in rejection of my request.
                                    </Typography>
                                  </Alert>
                                </Grid>
                              </Grid>
                            )}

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
                                {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                              </Button>
                            </Box>
                          </StepContent>
                        </Step>
                      ))}
                    </Stepper>
                  </Grid>

                  {/* Request Summary */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box className="request-summary">
                      <Typography variant="h6" className="summary-title">
                        <Calculate sx={{ mr: 1 }} />
                        Request Summary
                      </Typography>
                      
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <Box className="summary-item">
                            <span className="summary-label">Request Type:</span>
                            <span className="summary-value">
                              <Chip
                                label={requestType === 'transfer' ? 'PF Transfer' : 
                                       requestType === 'withdrawal' ? 'PF Withdrawal' : 'Not Selected'}
                                color={requestType ? 'primary' : 'default'}
                                size="medium"
                                variant="outlined"
                              />
                            </span>
                          </Box>
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <Box className="summary-item">
                            <span className="summary-label">PF Balance:</span>
                            <span className="summary-value">
                              ₹{pfBalance.totalBalance.toLocaleString()}
                            </span>
                          </Box>
                        </Grid>

                        {requestType === 'withdrawal' && (
                          <Grid item xs={12} md={6}>
                            <Box className="summary-item">
                              <span className="summary-label">Withdrawal Amount:</span>
                              <span className="summary-value">
                                ₹{calculateWithdrawalAmount().toLocaleString()}
                              </span>
                            </Box>
                          </Grid>
                        )}

                        <Grid item xs={12} md={6}>
                          <Box className="summary-item">
                            <span className="summary-label">Status:</span>
                            <span className="summary-value">
                              <Chip
                                label={getEligibilityStatus().label}
                                color={getEligibilityStatus().color}
                                size="small"
                              />
                            </span>
                          </Box>
                        </Grid>
                      </Grid>
                    </Box>
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={isSubmitting || !requestType || activeStep < steps.length - 1}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit PF Transfer/Withdrawal Request'}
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

export default PFTransferWithdrawalForm; 