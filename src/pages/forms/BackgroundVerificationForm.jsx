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
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  FormLabel,
  RadioGroup,
  Radio
} from '@mui/material';
import {
  Person,
  VerifiedUser,
  CheckCircle,
  ExpandMore,
  Warning,
  Info,
  Security,
  School,
  Work,
  LocationOn,
  Gavel
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  dateOfBirth: Yup.date().required('Date of Birth is required'),
  consentDate: Yup.date().required('Consent Date is required'),
  consentGiven: Yup.boolean().oneOf([true], 'You must give consent to proceed')
});

const verificationTypes = [
  {
    id: 'education',
    name: 'Educational Verification',
    description: 'Verification of academic qualifications, degrees, and certificates',
    icon: <School />,
    mandatory: true,
    scope: 'All educational institutions attended, degrees obtained, and academic records',
    estimatedTime: '5-7 business days'
  },
  {
    id: 'employment',
    name: 'Employment Verification',
    description: 'Verification of previous employment history and references',
    icon: <Work />,
    mandatory: true,
    scope: 'Previous employers, job titles, duration, and performance records',
    estimatedTime: '7-10 business days'
  },
  {
    id: 'address',
    name: 'Address Verification',
    description: 'Verification of current and permanent addresses',
    icon: <LocationOn />,
    mandatory: true,
    scope: 'Current residential address, permanent address, and address history',
    estimatedTime: '3-5 business days'
  },
  {
    id: 'criminal',
    name: 'Criminal Record Check',
    description: 'Verification of criminal background and police records',
    icon: <Gavel />,
    mandatory: false,
    scope: 'Police verification, criminal records, and legal background',
    estimatedTime: '10-15 business days'
  },
  {
    id: 'identity',
    name: 'Identity Verification',
    description: 'Verification of identity documents and personal information',
    icon: <Security />,
    mandatory: true,
    scope: 'Aadhaar, PAN, Passport, and other identity documents',
    estimatedTime: '2-3 business days'
  },
  {
    id: 'financial',
    name: 'Financial Background Check',
    description: 'Verification of credit history and financial records',
    icon: <Info />,
    mandatory: false,
    scope: 'Credit history, financial stability, and banking records',
    estimatedTime: '5-7 business days'
  }
];

const BackgroundVerificationForm = () => {
  const [selectedVerifications, setSelectedVerifications] = useState(
    verificationTypes.filter(v => v.mandatory).map(v => v.id)
  );
  const [consentDetails, setConsentDetails] = useState({
    consentGiven: false,
    consentType: 'full',
    specialInstructions: '',
    emergencyContact: '',
    emergencyRelation: ''
  });

  const handleVerificationToggle = (verificationId) => {
    setSelectedVerifications(prev => {
      const verification = verificationTypes.find(v => v.id === verificationId);
      if (verification.mandatory) {
        return prev; // Cannot uncheck mandatory verifications
      }
      
      if (prev.includes(verificationId)) {
        return prev.filter(id => id !== verificationId);
      } else {
        return [...prev, verificationId];
      }
    });
  };

  const getVerificationStatus = (verificationId) => {
    return selectedVerifications.includes(verificationId);
  };

  const isFormComplete = () => {
    const mandatoryCount = verificationTypes.filter(v => v.mandatory).length;
    const selectedMandatory = selectedVerifications.filter(id => 
      verificationTypes.find(v => v.id === id)?.mandatory
    ).length;
    return mandatoryCount === selectedMandatory && consentDetails.consentGiven;
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, selectedVerifications, consentDetails });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setSelectedVerifications(verificationTypes.filter(v => v.mandatory).map(v => v.id));
      setConsentDetails({
        consentGiven: false,
        consentType: 'full',
        specialInstructions: '',
        emergencyContact: '',
        emergencyRelation: ''
      });
      alert('Background Verification Consent submitted successfully!');
    }, 2000);
  };

  const getVerificationIcon = (verificationId) => {
    const verification = verificationTypes.find(v => v.id === verificationId);
    return verification ? verification.icon : <Info />;
  };

  const getVerificationColor = (verificationId) => {
    const verification = verificationTypes.find(v => v.id === verificationId);
    if (verification.mandatory) return 'error';
    if (getVerificationStatus(verificationId)) return 'success';
    return 'default';
  };

  return (
    <Box className="form-wrapper">
      <Card className="background-verification-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Background Verification Consent Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Consent for comprehensive background verification and screening
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> Background verification is mandatory for all employees. 
              This process helps ensure workplace safety and compliance with company policies.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              dateOfBirth: '',
              department: '',
              designation: '',
              joiningDate: '',
              consentDate: new Date().toISOString().split('T')[0],
              currentAddress: '',
              permanentAddress: '',
              contactNumber: '',
              email: '',
              emergencyContact: '',
              emergencyRelation: ''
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
                      label="Employee Name (as per official records)"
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
                      name="dateOfBirth"
                      label="Date of Birth"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.dateOfBirth}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.dateOfBirth && Boolean(errors.dateOfBirth)}
                      helperText={touched.dateOfBirth && errors.dateOfBirth}
                      required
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
                      name="contactNumber"
                      label="Contact Number"
                      value={values.contactNumber}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="email"
                      label="Email Address"
                      type="email"
                      value={values.email}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Address Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      Address Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="currentAddress"
                      label="Current Address"
                      multiline
                      rows={3}
                      value={values.currentAddress}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12}>
                    <TextField
                      fullWidth
                      name="permanentAddress"
                      label="Permanent Address"
                      multiline
                      rows={3}
                      value={values.permanentAddress}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Verification Types Selection */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <VerifiedUser sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Verification Types
                    </Typography>
                  </Grid>

                  {verificationTypes.map((verification) => (
                    <Grid item xs={12} key={verification.id}>
                      <Accordion className="verification-section">
                        <AccordionSummary expandIcon={<ExpandMore />}>
                          <Box sx={{ display: 'flex', alignItems: 'center', width: '100%' }}>
                            <ListItemIcon>
                              {verification.icon}
                            </ListItemIcon>
                            
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography variant="subtitle1">
                                {verification.name}
                                {verification.mandatory && (
                                  <Chip 
                                    label="Mandatory" 
                                    size="small" 
                                    color="error" 
                                    sx={{ ml: 1 }}
                                  />
                                )}
                              </Typography>
                              
                              <Typography variant="body2" color="text.secondary">
                                {verification.description}
                              </Typography>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Chip
                                label={verification.estimatedTime}
                                size="small"
                                color="info"
                                variant="outlined"
                              />
                              
                              <FormControlLabel
                                control={
                                  <Checkbox
                                    checked={getVerificationStatus(verification.id)}
                                    onChange={() => handleVerificationToggle(verification.id)}
                                    disabled={verification.mandatory}
                                    color="primary"
                                  />
                                }
                                label=""
                              />
                            </Box>
                          </Box>
                        </AccordionSummary>

                        <AccordionDetails>
                          <Grid container spacing={2}>
                            <Grid item xs={12} md={8}>
                              <Typography variant="body2" color="text.secondary" paragraph>
                                <strong>Scope:</strong> {verification.scope}
                              </Typography>
                              
                              <Typography variant="body2" paragraph>
                                This verification will be conducted by our authorized verification agency. 
                                The process involves contacting relevant institutions and authorities to verify 
                                the information provided.
                              </Typography>

                              <Typography variant="body2" color="text.secondary">
                                <strong>Note:</strong> {verification.mandatory 
                                  ? 'This verification is mandatory and cannot be declined.'
                                  : 'This verification is optional and can be declined if not required.'
                                }
                              </Typography>
                            </Grid>

                            <Grid item xs={12} md={4}>
                              <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Alert 
                                  severity={verification.mandatory ? 'warning' : 'info'}
                                  icon={verification.mandatory ? <Warning /> : <Info />}
                                >
                                  <Typography variant="caption">
                                    {verification.mandatory 
                                      ? 'Mandatory verification'
                                      : 'Optional verification'
                                    }
                                  </Typography>
                                </Alert>

                                {getVerificationStatus(verification.id) && (
                                  <Alert severity="success" icon={<CheckCircle />}>
                                    <Typography variant="caption">
                                      Verification selected
                                    </Typography>
                                  </Alert>
                                )}
                              </Box>
                            </Grid>
                          </Grid>
                        </AccordionDetails>
                      </Accordion>
                    </Grid>
                  ))}

                  {/* Consent Section */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Consent and Authorization
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Alert severity="warning" sx={{ mb: 3 }}>
                      <Typography variant="body2">
                        <strong>Important:</strong> By providing consent, you authorize the company and its 
                        verification partners to conduct background checks and contact relevant institutions 
                        for verification purposes.
                      </Typography>
                    </Alert>
                  </Grid>

                  <Grid item xs={12}>
                    <FormControlLabel
                      control={
                        <Checkbox
                          checked={consentDetails.consentGiven}
                          onChange={(e) => setConsentDetails(prev => ({ 
                            ...prev, 
                            consentGiven: e.target.checked 
                          }))}
                          color="primary"
                          size="large"
                        />
                      }
                      label={
                        <Typography variant="subtitle1">
                          I hereby give my consent for background verification
                        </Typography>
                      }
                      required
                    />
                  </Grid>

                  {consentDetails.consentGiven && (
                    <Grid item xs={12}>
                      <Box className="field-group">
                        <Typography variant="subtitle1" className="field-group-title">
                          Consent Details
                        </Typography>
                        
                        <Grid container spacing={2}>
                          <Grid item xs={12} md={6}>
                            <FormControl component="fieldset">
                              <FormLabel component="legend">Consent Type</FormLabel>
                              <RadioGroup
                                value={consentDetails.consentType}
                                onChange={(e) => setConsentDetails(prev => ({ 
                                  ...prev, 
                                  consentType: e.target.value 
                                }))}
                              >
                                <FormControlLabel value="full" control={<Radio />} label="Full Consent" />
                                <FormControlLabel value="limited" control={<Radio />} label="Limited Consent" />
                                <FormControlLabel value="conditional" control={<Radio />} label="Conditional Consent" />
                              </RadioGroup>
                            </FormControl>
                          </Grid>

                          <Grid item xs={12} md={6}>
                            <TextField
                              fullWidth
                              label="Special Instructions (if any)"
                              multiline
                              rows={3}
                              value={consentDetails.specialInstructions}
                              onChange={(e) => setConsentDetails(prev => ({ 
                                ...prev, 
                                specialInstructions: e.target.value 
                              }))}
                              placeholder="Any special conditions or instructions for verification..."
                            />
                          </Grid>
                        </Grid>
                      </Box>
                    </Grid>
                  )}

                  {/* Emergency Contact */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      Emergency Contact
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="emergencyContact"
                      label="Emergency Contact Person"
                      value={values.emergencyContact}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="emergencyRelation"
                      label="Relationship with Emergency Contact"
                      value={values.emergencyRelation}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Consent Date */}
                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="consentDate"
                      label="Consent Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.consentDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.consentDate && Boolean(errors.consentDate)}
                      helperText={touched.consentDate && errors.consentDate}
                      required
                    />
                  </Grid>

                  {/* Verification Summary */}
                  {selectedVerifications.length > 0 && (
                    <Grid item xs={12}>
                      <Box className="summary-section">
                        <Typography variant="h6" className="summary-title">
                          <VerifiedUser sx={{ mr: 1 }} />
                          Verification Summary
                        </Typography>
                        
                        <Box className="summary-item">
                          <span className="summary-label">Total Verifications Selected:</span>
                          <span className="summary-value">{selectedVerifications.length}</span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Mandatory Verifications:</span>
                          <span className="summary-value">
                            {selectedVerifications.filter(id => 
                              verificationTypes.find(v => v.id === id)?.mandatory
                            ).length} / {verificationTypes.filter(v => v.mandatory).length}
                          </span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Optional Verifications:</span>
                          <span className="summary-value">
                            {selectedVerifications.filter(id => 
                              !verificationTypes.find(v => v.id === id)?.mandatory
                            ).length}
                          </span>
                        </Box>

                        {!isFormComplete() && (
                          <Alert severity="warning" sx={{ mt: 2 }}>
                            <Typography variant="body2">
                              <strong>Required:</strong> Please select all mandatory verifications and provide consent to proceed.
                            </Typography>
                          </Alert>
                        )}

                        {isFormComplete() && (
                          <Alert severity="success" sx={{ mt: 2 }}>
                            <Typography variant="body2">
                              <strong>Complete:</strong> All required verifications have been selected and consent provided.
                            </Typography>
                          </Alert>
                        )}
                      </Box>
                    </Grid>
                  )}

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
                        <strong>Declaration:</strong> I hereby declare that all the information provided above is true, 
                        correct, and complete to the best of my knowledge. I understand that providing false information 
                        may result in immediate termination of employment and legal consequences.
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
                        disabled={isSubmitting || !isFormComplete()}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Verification Consent'}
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

export default BackgroundVerificationForm; 