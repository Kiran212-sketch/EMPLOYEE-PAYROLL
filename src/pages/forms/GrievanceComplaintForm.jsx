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
  Radio,
  RadioGroup,
  Stepper,
  Step,
  StepLabel
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Report,
  Add,
  Delete,
  Work,
  CheckCircle,
  Warning,
  Info,
  PriorityHigh,
  Schedule,
  Person,
  Lock
} from '@mui/icons-material';

const GrievanceComplaintForm = () => {
  const navigate = useNavigate();
  const [activeStep, setActiveStep] = useState(0);
  const [witnesses, setWitnesses] = useState([]);
  const [evidenceFiles, setEvidenceFiles] = useState([]);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    complaintType: Yup.string().required('Complaint type is required'),
    incidentDate: Yup.date().required('Incident date is required'),
    incidentLocation: Yup.string().required('Incident location is required'),
    incidentDescription: Yup.string().required('Incident description is required'),
    desiredResolution: Yup.string().required('Desired resolution is required'),
    confidentiality: Yup.boolean().oneOf([true], 'Confidentiality confirmation is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    designation: '',
    complaintType: '',
    incidentDate: '',
    incidentLocation: '',
    incidentDescription: '',
    desiredResolution: '',
    confidentiality: false,
    additionalNotes: '',
    witnesses: [],
    evidenceFiles: []
  };

  const complaintTypes = [
    {
      category: 'Workplace Issues',
      types: [
        'Harassment or Discrimination',
        'Bullying or Intimidation',
        'Unfair Treatment',
        'Workload Issues',
        'Performance Management',
        'Career Development'
      ]
    },
    {
      category: 'Management Issues',
      types: [
        'Poor Leadership',
        'Lack of Communication',
        'Unfair Policies',
        'Resource Allocation',
        'Decision Making',
        'Team Dynamics'
      ]
    },
    {
      category: 'Technical Issues',
      types: [
        'System Access Problems',
        'Tool or Equipment Issues',
        'Technical Support',
        'Infrastructure Problems',
        'Security Concerns',
        'Data Privacy Issues'
      ]
    },
    {
      category: 'Compensation & Benefits',
      types: [
        'Salary Issues',
        'Benefits Problems',
        'Overtime Concerns',
        'Leave Management',
        'Reimbursement Issues',
        'Performance Bonuses'
      ]
    }
  ];

  const priorityLevels = [
    { level: 'Low', description: 'Minor issue, can be addressed within 1 week', color: 'success' },
    { level: 'Medium', description: 'Moderate issue, requires attention within 3-5 days', color: 'warning' },
    { level: 'High', description: 'Serious issue, requires immediate attention', color: 'error' },
    { level: 'Critical', description: 'Severe issue, requires immediate escalation', color: 'error' }
  ];

  const steps = [
    'Complaint Details',
    'Incident Information',
    'Resolution Request',
    'Review & Submit'
  ];

  const addWitness = () => {
    const newWitness = {
      id: Date.now(),
      name: '',
      contact: '',
      relationship: '',
      statement: ''
    };
    setWitnesses([...witnesses, newWitness]);
  };

  const removeWitness = (id) => {
    const updatedWitnesses = witnesses.filter(w => w.id !== id);
    setWitnesses(updatedWitnesses);
  };

  const updateWitness = (id, field, value) => {
    const updatedWitnesses = witnesses.map(w => 
      w.id === id ? { ...w, [field]: value } : w
    );
    setWitnesses(updatedWitnesses);
  };

  const addEvidenceFile = () => {
    const newFile = {
      id: Date.now(),
      name: '',
      type: '',
      description: '',
      uploaded: false
    };
    setEvidenceFiles([...evidenceFiles, newFile]);
  };

  const removeEvidenceFile = (id) => {
    const updatedFiles = evidenceFiles.filter(f => f.id !== id);
    setEvidenceFiles(updatedFiles);
  };

  const updateEvidenceFile = (id, field, value) => {
    const updatedFiles = evidenceFiles.map(f => 
      f.id === id ? { ...f, [field]: value } : f
    );
    setEvidenceFiles(updatedFiles);
  };

  const handleFileUpload = (id) => {
    updateEvidenceFile(id, 'uploaded', true);
  };

  const getStepContent = (step) => {
    switch (step) {
      case 0:
        return renderComplaintDetails();
      case 1:
        return renderIncidentInformation();
      case 2:
        return renderResolutionRequest();
      case 3:
        return renderReviewAndSubmit();
      default:
        return 'Unknown step';
    }
  };

  const renderComplaintDetails = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
          <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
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

      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <Report sx={{ mr: 1, verticalAlign: 'middle' }} />
          Complaint Classification
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="complaintType">
          {({ field, meta }) => (
            <FormControl fullWidth error={meta.touched && meta.error}>
              <InputLabel>Complaint Type</InputLabel>
              <Select
                {...field}
                label="Complaint Type"
              >
                {complaintTypes.map((category) => (
                  <MenuItem key={category.category} value={category.category} disabled>
                    <Typography variant="subtitle2" sx={{ fontWeight: 'bold', color: '#1976d2' }}>
                      {category.category}
                    </Typography>
                  </MenuItem>
                ))}
                {complaintTypes.flatMap(category => 
                  category.types.map(type => (
                    <MenuItem key={type} value={type} sx={{ pl: 4 }}>
                      {type}
                    </MenuItem>
                  ))
                )}
              </Select>
              {meta.touched && meta.error && (
                <FormHelperText>{meta.error}</FormHelperText>
              )}
            </FormControl>
          )}
        </Field>
      </Grid>
    </Grid>
  );

  const renderIncidentInformation = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
          <Warning sx={{ mr: 1, verticalAlign: 'middle' }} />
          Incident Details
        </Typography>
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Field name="incidentDate">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              type="date"
              label="Incident Date"
              variant="outlined"
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
              InputLabelProps={{ shrink: true }}
            />
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12} sm={6}>
        <Field name="incidentLocation">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Incident Location"
              variant="outlined"
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
              placeholder="Office, Meeting Room, Virtual Meeting, etc."
            />
          )}
        </Field>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="incidentDescription">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Detailed Description of the Incident"
              variant="outlined"
              multiline
              rows={6}
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
              placeholder="Please provide a detailed description of what happened, including specific events, conversations, and any relevant context"
            />
          )}
        </Field>
      </Grid>

      {/* Witnesses Section */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
          Witnesses (if any)
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Button
          variant="outlined"
          startIcon={<Add />}
          onClick={addWitness}
          sx={{ mb: 2 }}
        >
          Add Witness
        </Button>
      </Grid>
      
      {witnesses.map((witness, index) => (
        <Grid item xs={12} key={witness.id}>
          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                  Witness #{index + 1}
                </Typography>
                <IconButton
                  color="error"
                  onClick={() => removeWitness(witness.id)}
                  size="small"
                >
                  <Delete />
                </IconButton>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Witness Name"
                    variant="outlined"
                    value={witness.name}
                    onChange={(e) => updateWitness(witness.id, 'name', e.target.value)}
                    placeholder="Full name of the witness"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Contact Information"
                    variant="outlined"
                    value={witness.contact}
                    onChange={(e) => updateWitness(witness.id, 'contact', e.target.value)}
                    placeholder="Email or phone number"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Relationship to Incident"
                    variant="outlined"
                    value={witness.relationship}
                    onChange={(e) => updateWitness(witness.id, 'relationship', e.target.value)}
                    placeholder="Colleague, Manager, Client, etc."
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Witness Statement"
                    variant="outlined"
                    multiline
                    rows={3}
                    value={witness.statement}
                    onChange={(e) => updateWitness(witness.id, 'statement', e.target.value)}
                    placeholder="What did the witness observe or hear?"
                  />
                </Grid>
              </Grid>
            </CardContent>
          </Card>
        </Grid>
      ))}

      {/* Evidence Section */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <Info sx={{ mr: 1, verticalAlign: 'middle' }} />
          Supporting Evidence
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Button
          variant="outlined"
          startIcon={<Add />}
          onClick={addEvidenceFile}
          sx={{ mb: 2 }}
        >
          Add Evidence
        </Button>
      </Grid>
      
      {evidenceFiles.map((file, index) => (
        <Grid item xs={12} key={file.id}>
          <Card variant="outlined" sx={{ mb: 2 }}>
            <CardContent>
              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                <Typography variant="h6">
                  Evidence #{index + 1}
                </Typography>
                <IconButton
                  color="error"
                  onClick={() => removeEvidenceFile(file.id)}
                  size="small"
                >
                  <Delete />
                </IconButton>
              </Box>
              
              <Grid container spacing={2}>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Document/File Name"
                    variant="outlined"
                    value={file.name}
                    onChange={(e) => updateEvidenceFile(file.id, 'name', e.target.value)}
                    placeholder="e.g., email screenshot, meeting minutes"
                  />
                </Grid>
                <Grid item xs={12} sm={6}>
                  <TextField
                    fullWidth
                    label="Document Type"
                    variant="outlined"
                    value={file.type}
                    onChange={(e) => updateEvidenceFile(file.id, 'type', e.target.value)}
                    placeholder="Email, Document, Photo, Video, etc."
                  />
                </Grid>
                <Grid item xs={12}>
                  <TextField
                    fullWidth
                    label="Description of Evidence"
                    variant="outlined"
                    multiline
                    rows={2}
                    value={file.description}
                    onChange={(e) => updateEvidenceFile(file.id, 'description', e.target.value)}
                    placeholder="Explain how this evidence supports your complaint"
                  />
                </Grid>
                <Grid item xs={12}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <input
                      accept="image/*,.pdf,.doc,.docx,.txt"
                      style={{ display: 'none' }}
                      id={`evidence-upload-${file.id}`}
                      type="file"
                      onChange={() => handleFileUpload(file.id)}
                    />
                    <label htmlFor={`evidence-upload-${file.id}`}>
                      <Button variant="outlined" component="span" startIcon={<Add />}>
                        Upload File
                      </Button>
                    </label>
                    {file.uploaded && (
                      <Chip
                        icon={<CheckCircle />}
                        label="File Uploaded Successfully"
                        color="success"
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
    </Grid>
  );

  const renderResolutionRequest = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
          <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
          Resolution Request
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="desiredResolution">
          {({ field, meta }) => (
            <TextField
              {...field}
              fullWidth
              label="Desired Resolution"
              variant="outlined"
              multiline
              rows={4}
              error={meta.touched && meta.error}
              helperText={meta.touched && meta.error}
              placeholder="Please describe what resolution or outcome you are seeking for this complaint"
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
              placeholder="Any additional information that might be relevant to resolving this complaint"
            />
          )}
        </Field>
      </Grid>

      {/* Priority Assessment */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <PriorityHigh sx={{ mr: 1, verticalAlign: 'middle' }} />
          Priority Assessment
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          Based on the nature of your complaint, here's how it will be prioritized:
        </Typography>
        <Grid container spacing={2}>
          {priorityLevels.map((priority) => (
            <Grid item xs={12} sm={6} key={priority.level}>
              <Card variant="outlined" sx={{ height: '100%' }}>
                <CardContent>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                    <Chip
                      label={priority.level}
                      color={priority.color}
                      size="small"
                      variant="outlined"
                    />
                  </Box>
                  <Typography variant="body2" color="text.secondary">
                    {priority.description}
                  </Typography>
                </CardContent>
              </Card>
            </Grid>
          ))}
        </Grid>
      </Grid>

      {/* Confidentiality */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
          <Lock sx={{ mr: 1, verticalAlign: 'middle' }} />
          Confidentiality & Privacy
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Field name="confidentiality">
          {({ field, form }) => (
            <FormControlLabel
              control={
                <Checkbox
                  {...field}
                  checked={field.value}
                  onChange={(e) => form.setFieldValue('confidentiality', e.target.checked)}
                  color="primary"
                />
              }
              label="I understand that this complaint will be handled confidentially and only shared with those who need to know to resolve the issue"
            />
          )}
        </Field>
        <Field name="confidentiality">
          {({ form }) => (
            form.touched.confidentiality && form.errors.confidentiality ? (
          <Typography variant="body2" color="error" sx={{ mt: 1 }}>
            {form.errors.confidentiality}
          </Typography>
            ) : null
          )}
        </Field>
      </Grid>
    </Grid>
  );

  const renderReviewAndSubmit = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1 }}>
          <Schedule sx={{ mr: 1, verticalAlign: 'middle' }} />
          Review & Submit
        </Typography>
      </Grid>
      
      <Grid item xs={12}>
        <Alert severity="info" sx={{ mb: 3 }}>
          <Typography variant="body2">
            <strong>Next Steps:</strong> After submission, your complaint will be reviewed by HR within 24-48 hours. 
            You will receive a confirmation email with a reference number and next steps.
          </Typography>
        </Alert>
      </Grid>

      {/* Complaint Summary */}
      <Grid item xs={12}>
        <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mb: 3 }}>
          <CardContent>
            <Typography variant="h6" gutterBottom>
              Complaint Summary
            </Typography>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
                <Field name="complaintType">
                  {({ form }) => (
                    <Typography variant="body2">
                      <strong>Type:</strong> {form.values.complaintType || 'Not specified'}
                    </Typography>
                  )}
                </Field>
                <Typography variant="body2">
                  <strong>Date:</strong> {/* Value shown in separate field below */}
                </Typography>
                <Typography variant="body2">
                  <strong>Location:</strong> {/* Value shown in separate field below */}
                </Typography>
              </Grid>
              <Grid item xs={12} sm={6}>
                <Typography variant="body2">
                  <strong>Witnesses:</strong> {witnesses.length}
                </Typography>
                <Typography variant="body2">
                  <strong>Evidence Files:</strong> {evidenceFiles.length}
                </Typography>
                <Typography variant="body2">
                  <strong>Status:</strong> Pending Review
                </Typography>
              </Grid>
            </Grid>
          </CardContent>
        </Card>
      </Grid>

      {/* Process Timeline (replaced Timeline from @mui/lab with MUI Stepper to avoid lab dependency) */}
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Expected Process Timeline
        </Typography>
        <Stepper alternativeLabel activeStep={3} sx={{ mt: 2 }}>
          {['Submission', 'Initial Review', 'Investigation', 'Resolution'].map((label) => (
            <Step key={label}>
              <StepLabel>{label}</StepLabel>
            </Step>
          ))}
        </Stepper>
      </Grid>
    </Grid>
  );

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Grievance complaint submitted:', { ...values, witnesses, evidenceFiles });
    setSubmitting(false);
    alert('Complaint submitted successfully! You will receive a confirmation email shortly.');
    resetForm();
    setWitnesses([]);
    setEvidenceFiles([]);
    setActiveStep(0);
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
            Grievance/Complaint Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Grievance/Complaint Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Submit a formal complaint or grievance for HR review and resolution
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="warning" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This form is for submitting formal complaints or grievances. 
              For urgent matters or immediate concerns, please contact your HR representative directly.
            </Typography>
          </Alert>

          {/* Stepper */}
          <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
            {steps.map((label) => (
              <Step key={label}>
                <StepLabel>{label}</StepLabel>
              </Step>
            ))}
          </Stepper>

          <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, isSubmitting, setFieldValue, errors, touched }) => (
              <Form>
                {getStepContent(activeStep)}

                {/* Navigation Buttons */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', mt: 4 }}>
                  <Button
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep((prevActiveStep) => prevActiveStep - 1)}
                    sx={{ mr: 1 }}
                  >
                    Back
                  </Button>
                  <Box>
                    {activeStep === steps.length - 1 ? (
                      <Button
                        variant="contained"
                        type="submit"
                        disabled={isSubmitting || !values.confidentiality}
                        startIcon={<Save />}
                        sx={{
                          py: 1.5,
                          px: 4,
                          fontSize: '1.1rem',
                          fontWeight: 'bold',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Complaint'}
                      </Button>
                    ) : (
                      <Button
                        variant="contained"
                        onClick={() => setActiveStep((prevActiveStep) => prevActiveStep + 1)}
                        disabled={!values.employeeName || !values.complaintType}
                      >
                        Next
                      </Button>
                    )}
                  </Box>
                </Box>
                
                {activeStep === steps.length - 1 && !values.confidentiality && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      Please confirm confidentiality before submitting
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

export default GrievanceComplaintForm; 