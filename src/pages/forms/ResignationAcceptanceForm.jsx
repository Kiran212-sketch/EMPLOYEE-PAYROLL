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
  FormLabel,
  RadioGroup,
  Radio,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper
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
  Gavel
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  resignationDate: Yup.date().required('Resignation Date is required'),
  lastWorkingDay: Yup.date().required('Last Working Day is required'),
  reason: Yup.string().required('Reason for resignation is required'),
  noticePeriod: Yup.number().required('Notice Period is required').min(0, 'Notice period must be positive')
});

const ResignationAcceptanceForm = () => {
  const [resignationType, setResignationType] = useState('voluntary');
  const [exitProcess, setExitProcess] = useState({
    handoverRequired: false,
    knowledgeTransfer: false,
    exitInterview: false,
    clearanceRequired: true
  });

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, resignationType, exitProcess });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setResignationType('voluntary');
      setExitProcess({
        handoverRequired: false,
        knowledgeTransfer: false,
        exitInterview: false,
        clearanceRequired: true
      });
      alert('Resignation Acceptance submitted successfully!');
    }, 2000);
  };

  const calculateNoticePeriod = (resignationDate, lastWorkingDay) => {
    if (!resignationDate || !lastWorkingDay) return 0;
    const start = new Date(resignationDate);
    const end = new Date(lastWorkingDay);
    const diffTime = Math.abs(end - start);
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    return diffDays;
  };

  const getNoticeStatus = (noticePeriod) => {
    if (noticePeriod >= 60) return { status: 'adequate', color: 'success', label: 'Adequate Notice' };
    if (noticePeriod >= 30) return { status: 'moderate', color: 'warning', label: 'Moderate Notice' };
    return { status: 'short', color: 'error', label: 'Short Notice' };
  };

  return (
    <Box className="form-wrapper">
      <Card className="resignation-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Resignation Acceptance Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Formal acceptance and processing of employee resignation
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This form is used to formally accept and process employee resignations. 
              All exit procedures and clearances must be completed before the final settlement.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              department: '',
              designation: '',
              joiningDate: '',
              resignationDate: '',
              lastWorkingDay: '',
              reason: '',
              noticePeriod: '',
              managerName: '',
              managerEmail: '',
              hrRepresentative: '',
              hrEmail: '',
              handoverPlan: '',
              knowledgeTransferPlan: '',
              exitInterviewDate: '',
              clearanceDeadline: '',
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

                  {/* Resignation Details */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <ExitToApp sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Resignation Details
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="resignationDate"
                      label="Resignation Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.resignationDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.resignationDate && Boolean(errors.resignationDate)}
                      helperText={touched.resignationDate && errors.resignationDate}
                      required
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
                    <FormControl fullWidth>
                      <InputLabel>Type of Resignation</InputLabel>
                      <Select
                        value={resignationType}
                        onChange={(e) => setResignationType(e.target.value)}
                      >
                        <MenuItem value="voluntary">Voluntary Resignation</MenuItem>
                        <MenuItem value="retirement">Retirement</MenuItem>
                        <MenuItem value="medical">Medical Grounds</MenuItem>
                        <MenuItem value="personal">Personal Reasons</MenuItem>
                        <MenuItem value="career">Career Growth</MenuItem>
                        <MenuItem value="relocation">Relocation</MenuItem>
                        <MenuItem value="other">Other</MenuItem>
                      </Select>
                    </FormControl>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="noticePeriod"
                      label="Notice Period (Days)"
                      type="number"
                      value={values.noticePeriod}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.noticePeriod && Boolean(errors.noticePeriod)}
                      helperText={touched.noticePeriod && errors.noticePeriod}
                      required
                      inputProps={{ min: 0 }}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="reason"
                      label="Reason for Resignation"
                      multiline
                      rows={3}
                      value={values.reason}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.reason && Boolean(errors.reason)}
                      helperText={touched.reason && errors.reason}
                      required
                      placeholder="Please provide detailed reason for resignation..."
                    />
                  </Grid>

                  {/* Notice Period Analysis */}
                  {values.resignationDate && values.lastWorkingDay && (
                    <Grid item xs={12}>
                      <Box className="resignation-details">
                        <Typography variant="h6" className="resignation-header">
                          <Schedule sx={{ mr: 1 }} />
                          Notice Period Analysis
                        </Typography>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={4}>
                            <Box className="summary-item">
                              <span className="summary-label">Calculated Notice Period:</span>
                              <span className="summary-value">
                                {calculateNoticePeriod(values.resignationDate, values.lastWorkingDay)} days
                              </span>
                            </Box>
                          </Grid>

                          <Grid item xs={12} md={4}>
                            <Box className="summary-item">
                              <span className="summary-label">Notice Status:</span>
                              <span className="summary-value">
                                <Chip
                                  label={getNoticeStatus(calculateNoticePeriod(values.resignationDate, values.lastWorkingDay)).label}
                                  color={getNoticeStatus(calculateNoticePeriod(values.resignationDate, values.lastWorkingDay)).color}
                                  size="small"
                                  variant="outlined"
                                />
                              </span>
                            </Box>
                          </Grid>

                          <Grid item xs={12} md={4}>
                            <Box className="summary-item">
                              <span className="summary-label">Resignation Type:</span>
                              <span className="summary-value">
                                <Chip
                                  label={resignationType.charAt(0).toUpperCase() + resignationType.slice(1)}
                                  color="primary"
                                  size="small"
                                  variant="outlined"
                                />
                              </span>
                            </Box>
                          </Grid>
                        </Grid>

                        {calculateNoticePeriod(values.resignationDate, values.lastWorkingDay) < 30 && (
                          <Alert severity="warning" sx={{ mt: 2 }}>
                            <Typography variant="body2">
                              <strong>Short Notice:</strong> The notice period is less than 30 days. 
                              This may affect final settlement and exit clearance procedures.
                            </Typography>
                          </Alert>
                        )}
                      </Box>
                    </Grid>
                  )}

                  {/* Exit Process Requirements */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Exit Process Requirements
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Box className="field-group">
                      <Typography variant="subtitle1" className="field-group-title">
                        Exit Process Checklist
                      </Typography>
                      
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={exitProcess.handoverRequired}
                                onChange={(e) => setExitProcess(prev => ({ 
                                  ...prev, 
                                  handoverRequired: e.target.checked 
                                }))}
                              />
                            }
                            label="Handover Required"
                          />
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={exitProcess.knowledgeTransfer}
                                onChange={(e) => setExitProcess(prev => ({ 
                                  ...prev, 
                                  knowledgeTransfer: e.target.checked 
                                }))}
                              />
                            }
                            label="Knowledge Transfer Required"
                          />
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={exitProcess.exitInterview}
                                onChange={(e) => setExitProcess(prev => ({ 
                                  ...prev, 
                                  exitInterview: e.target.checked 
                                }))}
                              />
                            }
                            label="Exit Interview Required"
                          />
                        </Grid>

                        <Grid item xs={12} md={6}>
                          <FormControlLabel
                            control={
                              <Checkbox
                                checked={exitProcess.clearanceRequired}
                                onChange={(e) => setExitProcess(prev => ({ 
                                  ...prev, 
                                  clearanceRequired: e.target.checked 
                                }))}
                                disabled
                              />
                            }
                            label="Exit Clearance Required (Mandatory)"
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  </Grid>

                  {/* Handover and Knowledge Transfer */}
                  {exitProcess.handoverRequired && (
                    <Grid item xs={12}>
                      <Box className="field-group">
                        <Typography variant="subtitle1" className="field-group-title">
                          Handover Plan
                        </Typography>
                        
                        <TextField
                          fullWidth
                          name="handoverPlan"
                          label="Handover Plan Details"
                          multiline
                          rows={4}
                          value={values.handoverPlan}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Describe the handover plan, including key responsibilities, ongoing projects, and contact persons..."
                        />
                      </Box>
                    </Grid>
                  )}

                  {exitProcess.knowledgeTransfer && (
                    <Grid item xs={12}>
                      <Box className="field-group">
                        <Typography variant="subtitle1" className="field-group-title">
                          Knowledge Transfer Plan
                        </Typography>
                        
                        <TextField
                          fullWidth
                          name="knowledgeTransferPlan"
                          label="Knowledge Transfer Details"
                          multiline
                          rows={4}
                          value={values.knowledgeTransferPlan}
                          onChange={handleChange}
                          onBlur={handleBlur}
                          placeholder="Describe the knowledge transfer plan, including training sessions, documentation, and key areas..."
                        />
                      </Box>
                    </Grid>
                  )}

                  {/* Exit Interview */}
                  {exitProcess.exitInterview && (
                    <Grid item xs={12}>
                      <Box className="field-group">
                        <Typography variant="subtitle1" className="field-group-title">
                          Exit Interview
                        </Typography>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              name="exitInterviewDate"
                              label="Exit Interview Date"
                              type="date"
                              InputLabelProps={{ shrink: true }}
                              value={values.exitInterviewDate}
                              onChange={handleChange}
                              onBlur={handleBlur}
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                  )}

                  {/* Clearance Deadline */}
                  <Grid item xs={12}>
                    <Box className="field-group">
                      <Typography variant="subtitle1" className="field-group-title">
                        Exit Clearance
                      </Typography>
                      
                      <Grid container spacing={2}>
                        <Grid item xs={12} md={6}>
                          <TextField
                            fullWidth
                            name="clearanceDeadline"
                            label="Clearance Deadline"
                            type="date"
                            InputLabelProps={{ shrink: true }}
                            value={values.clearanceDeadline}
                            onChange={handleChange}
                            onBlur={handleBlur}
                          />
                        </Grid>
                      </Grid>
                    </Box>
                  </Grid>

                  {/* Manager and HR Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Business sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Manager and HR Information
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
                      name="managerEmail"
                      label="Manager Email"
                      type="email"
                      value={values.managerEmail}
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
                      name="hrEmail"
                      label="HR Email"
                      type="email"
                      value={values.hrEmail}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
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
                      placeholder="Any additional notes, special instructions, or considerations for the exit process..."
                    />
                  </Grid>

                  {/* Exit Process Summary */}
                  <Grid item xs={12}>
                    <Box className="summary-section">
                      <Typography variant="h6" className="summary-title">
                        <ExitToApp sx={{ mr: 1 }} />
                        Exit Process Summary
                      </Typography>
                      
                      <Box className="summary-item">
                        <span className="summary-label">Resignation Type:</span>
                        <span className="summary-value">{resignationType.charAt(0).toUpperCase() + resignationType.slice(1)}</span>
                      </Box>

                      <Box className="summary-item">
                        <span className="summary-label">Notice Period:</span>
                        <span className="summary-value">
                          {values.noticePeriod ? `${values.noticePeriod} days` : 'Not specified'}
                        </span>
                      </Box>

                      <Box className="summary-item">
                        <span className="summary-label">Exit Requirements:</span>
                        <span className="summary-value">
                          {Object.values(exitProcess).filter(Boolean).length} / {Object.keys(exitProcess).length}
                        </span>
                      </Box>

                      <Box className="summary-item">
                        <span className="summary-label">Clearance Required:</span>
                        <span className="summary-value">
                          <Chip
                            label={exitProcess.clearanceRequired ? 'Yes' : 'No'}
                            color={exitProcess.clearanceRequired ? 'success' : 'error'}
                            size="small"
                          />
                        </span>
                      </Box>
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
                        <strong>Declaration:</strong> I hereby acknowledge the resignation of the above employee and 
                        confirm that all exit procedures will be followed as per company policies. The employee will 
                        be required to complete all necessary clearances before the final settlement.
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
                        disabled={isSubmitting}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Resignation Acceptance'}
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

export default ResignationAcceptanceForm; 