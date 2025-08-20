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
  Accordion,
  AccordionSummary,
  AccordionDetails
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Security,
  Add,
  Delete,
  Work,
  CheckCircle,
  ExpandMore,
  Lock,
  Public,
  AdminPanelSettings,
  Person
} from '@mui/icons-material';

const ProjectAccessRequestForm = () => {
  const navigate = useNavigate();
  const [selectedProjects, setSelectedProjects] = useState([]);
  const [selectedSystems, setSelectedSystems] = useState([]);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    managerName: Yup.string().required('Manager name is required'),
    projectJustification: Yup.string().required('Project justification is required'),
    managerApproval: Yup.boolean().oneOf([true], 'Manager approval is required'),
    securityAwareness: Yup.boolean().oneOf([true], 'Security awareness confirmation is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    designation: '',
    managerName: '',
    projectJustification: '',
    managerApproval: false,
    securityAwareness: false,
    additionalNotes: '',
    selectedProjects: [],
    selectedSystems: []
  };

  const availableProjects = [
    {
      id: 1,
      name: 'E-Commerce Platform Development',
      category: 'Client Project',
      client: 'Retail Corp',
      duration: '6 months',
      riskLevel: 'Medium',
      description: 'Building a comprehensive e-commerce solution with payment integration',
      systems: ['Git Repository', 'CI/CD Pipeline', 'Staging Environment', 'Production Database']
    },
    {
      id: 2,
      name: 'Banking System Modernization',
      category: 'Client Project',
      client: 'National Bank',
      duration: '12 months',
      riskLevel: 'High',
      description: 'Legacy system modernization with enhanced security features',
      systems: ['Core Banking System', 'Security Gateway', 'Compliance Tools', 'Audit Logs']
    },
    {
      id: 3,
      name: 'Internal HR Management System',
      category: 'Internal Project',
      client: 'Internal',
      duration: '3 months',
      riskLevel: 'Low',
      description: 'Employee portal and HR process automation',
      systems: ['Employee Portal', 'HR Database', 'Document Management', 'Reporting Tools']
    },
    {
      id: 4,
      name: 'Mobile App Development',
      category: 'Client Project',
      client: 'Tech Startup',
      duration: '4 months',
      riskLevel: 'Medium',
      description: 'Cross-platform mobile application for service booking',
      systems: ['Mobile Dev Environment', 'Testing Platform', 'App Store Accounts', 'Analytics Dashboard']
    }
  ];

  const systemAccessLevels = [
    {
      level: 'Read Only',
      description: 'View data and reports only',
      icon: <Person />,
      color: 'default'
    },
    {
      level: 'Standard User',
      description: 'Basic operations and data entry',
      icon: <Public />,
      color: 'primary'
    },
    {
      level: 'Power User',
      description: 'Advanced operations and configuration',
      icon: <AdminPanelSettings />,
      color: 'secondary'
    },
    {
      level: 'Administrator',
      description: 'Full system access and user management',
      icon: <Lock />,
      color: 'error'
    }
  ];

  const addProject = (projectId) => {
    const project = availableProjects.find(p => p.id === projectId);
    if (project && !selectedProjects.find(p => p.id === projectId)) {
      setSelectedProjects([...selectedProjects, { ...project, accessLevel: 'Standard User' }]);
    }
  };

  const removeProject = (projectId) => {
    const updatedProjects = selectedProjects.filter(p => p.id !== projectId);
    setSelectedProjects(updatedProjects);
  };

  const updateProjectAccessLevel = (projectId, accessLevel) => {
    setSelectedProjects(prev => 
      prev.map(p => p.id === projectId ? { ...p, accessLevel } : p)
    );
  };

  const addSystem = (systemName) => {
    if (systemName && !selectedSystems.find(s => s.name === systemName)) {
      setSelectedSystems([...selectedSystems, { name: systemName, accessLevel: 'Standard User' }]);
    }
  };

  const removeSystem = (systemName) => {
    const updatedSystems = selectedSystems.filter(s => s.name !== systemName);
    setSelectedSystems(updatedSystems);
  };

  const updateSystemAccessLevel = (systemName, accessLevel) => {
    setSelectedSystems(prev => 
      prev.map(s => s.name === systemName ? { ...s, accessLevel } : s)
    );
  };

  const getRiskLevelColor = (riskLevel) => {
    switch (riskLevel) {
      case 'Low': return 'success';
      case 'Medium': return 'warning';
      case 'High': return 'error';
      default: return 'default';
    }
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Project access request submitted:', { ...values, selectedProjects, selectedSystems });
    setSubmitting(false);
    alert('Project access request submitted successfully!');
    resetForm();
    setSelectedProjects([]);
    setSelectedSystems([]);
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
            Project Access Request Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Project Access Request Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Request access to project systems and tools for development and collaboration
            </Typography>
          </Box>

          {/* Security Notice */}
          <Alert severity="warning" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Security Notice:</strong> Access to project systems is granted based on business need and security clearance. 
              All access requests are logged and monitored for compliance purposes.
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

                  {/* Available Projects */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Work sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Available Projects
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Select projects you need access to and specify the required access level
                    </Typography>
                  </Grid>
                  
                  {availableProjects.map((project) => (
                    <Grid item xs={12} key={project.id}>
                      <Card variant="outlined" sx={{ mb: 2 }}>
                        <CardContent>
                          <Grid container spacing={2} alignItems="center">
                            <Grid item xs={12} sm={8}>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Typography variant="h6">
                                  {project.name}
                                </Typography>
                                <Chip 
                                  label={project.riskLevel} 
                                  color={getRiskLevelColor(project.riskLevel)} 
                                  size="small" 
                                  variant="outlined" 
                                />
                              </Box>
                              <Typography variant="body2" color="text.secondary" sx={{ mb: 1 }}>
                                {project.description}
                              </Typography>
                              <Box sx={{ display: 'flex', gap: 1, mb: 1, flexWrap: 'wrap' }}>
                                <Chip label={project.category} color="primary" size="small" variant="outlined" />
                                <Chip label={project.client} color="secondary" size="small" variant="outlined" />
                                <Chip label={project.duration} color="info" size="small" variant="outlined" />
                              </Box>
                              
                              <Accordion variant="outlined" sx={{ mt: 2 }}>
                                <AccordionSummary expandIcon={<ExpandMore />}>
                                  <Typography variant="subtitle2">Available Systems & Tools</Typography>
                                </AccordionSummary>
                                <AccordionDetails>
                                  <List dense>
                                    {project.systems.map((system, index) => (
                                      <ListItem key={index}>
                                        <ListItemIcon>
                                          <Security fontSize="small" />
                                        </ListItemIcon>
                                        <ListItemText primary={system} />
                                      </ListItem>
                                    ))}
                                  </List>
                                </AccordionDetails>
                              </Accordion>
                            </Grid>
                            <Grid item xs={12} sm={4} sx={{ textAlign: 'center' }}>
                              {selectedProjects.find(p => p.id === project.id) ? (
                                <Box sx={{ mb: 2 }}>
                                  <FormControl fullWidth size="small">
                                    <InputLabel>Access Level</InputLabel>
                                    <Select
                                      value={selectedProjects.find(p => p.id === project.id)?.accessLevel || 'Standard User'}
                                      label="Access Level"
                                      onChange={(e) => updateProjectAccessLevel(project.id, e.target.value)}
                                    >
                                      {systemAccessLevels.map((level) => (
                                        <MenuItem key={level.level} value={level.level}>
                                          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            {level.icon}
                                            {level.level}
                                          </Box>
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  </FormControl>
                                  <Button
                                    variant="outlined"
                                    color="error"
                                    startIcon={<Delete />}
                                    onClick={() => removeProject(project.id)}
                                    sx={{ mt: 1 }}
                                    fullWidth
                                  >
                                    Remove Project
                                  </Button>
                                </Box>
                              ) : (
                                <Button
                                  variant="contained"
                                  startIcon={<Add />}
                                  onClick={() => addProject(project.id)}
                                  sx={{ mb: 1 }}
                                  fullWidth
                                >
                                  Add Project
                                </Button>
                              )}
                              {selectedProjects.find(p => p.id === project.id) && (
                                <Chip
                                  icon={<CheckCircle />}
                                  label="Selected"
                                  color="success"
                                  variant="outlined"
                                />
                              )}
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}

                  {/* Custom System Access */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Additional System Access
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Request access to additional systems or tools not covered by project access
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Card variant="outlined" sx={{ p: 2 }}>
                      <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} sm={4}>
                          <TextField
                            fullWidth
                            label="System/Tool Name"
                            variant="outlined"
                            size="small"
                            placeholder="e.g., Jenkins, Jira, Confluence"
                            onKeyPress={(e) => {
                              if (e.key === 'Enter') {
                                const input = e.target.value.trim();
                                if (input) {
                                  addSystem(input);
                                  e.target.value = '';
                                }
                              }
                            }}
                          />
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <FormControl fullWidth size="small">
                            <InputLabel>Access Level</InputLabel>
                            <Select
                              label="Access Level"
                              defaultValue="Standard User"
                            >
                              {systemAccessLevels.map((level) => (
                                <MenuItem key={level.level} value={level.level}>
                                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    {level.icon}
                                    {level.level}
                                  </Box>
                                </MenuItem>
                              ))}
                            </Select>
                          </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                          <Button
                            variant="outlined"
                            startIcon={<Add />}
                            onClick={() => {
                              const input = document.querySelector('input[placeholder*="Jenkins"]');
                              if (input && input.value.trim()) {
                                addSystem(input.value.trim());
                                input.value = '';
                              }
                            }}
                            fullWidth
                          >
                            Add System
                          </Button>
                        </Grid>
                      </Grid>
                    </Card>
                  </Grid>

                  {/* Selected Systems Summary */}
                  {selectedSystems.length > 0 && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mb: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            Additional Systems Requested
                          </Typography>
                          <Grid container spacing={2}>
                            {selectedSystems.map((system, index) => (
                              <Grid item xs={12} sm={6} key={index}>
                                <Card variant="outlined" sx={{ backgroundColor: 'white' }}>
                                  <CardContent>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                      <Box>
                                        <Typography variant="subtitle1" fontWeight="600">
                                          {system.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                          Access Level: {system.accessLevel}
                                        </Typography>
                                      </Box>
                                      <IconButton
                                        color="error"
                                        size="small"
                                        onClick={() => removeSystem(system.name)}
                                      >
                                        <Delete />
                                      </IconButton>
                                    </Box>
                                  </CardContent>
                                </Card>
                              </Grid>
                            ))}
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  )}

                  {/* Access Level Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Access Level Definitions
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Grid container spacing={2}>
                      {systemAccessLevels.map((level) => (
                        <Grid item xs={12} sm={6} key={level.level}>
                          <Card variant="outlined" sx={{ height: '100%' }}>
                            <CardContent>
                              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Box sx={{ color: `${level.color}.main` }}>
                                  {level.icon}
                                </Box>
                                <Typography variant="h6" color={`${level.color}.main`}>
                                  {level.level}
                                </Typography>
                              </Box>
                              <Typography variant="body2" color="text.secondary">
                                {level.description}
                              </Typography>
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>

                  {/* Project Justification */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Access Justification
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="projectJustification">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Justification for Access"
                          variant="outlined"
                          multiline
                          rows={4}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Please explain why you need access to these projects and systems, including your role and responsibilities"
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
                          placeholder="Any additional information about your access requirements or special circumstances"
                        />
                      )}
                    </Field>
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
                          label="I confirm that I have discussed this access request with my manager and received approval"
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
                    <Field name="securityAwareness">
                      {({ field }) => (
                        <FormControlLabel
                          control={
                            <Checkbox
                              {...field}
                              checked={field.value}
                              onChange={(e) => setFieldValue('securityAwareness', e.target.checked)}
                              color="primary"
                            />
                          }
                          label="I understand and will comply with all security policies and access controls"
                        />
                      )}
                    </Field>
                    {touched.securityAwareness && errors.securityAwareness && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.securityAwareness}
                      </Typography>
                    )}
                  </Grid>

                  {/* Access Summary */}
                  {(selectedProjects.length > 0 || selectedSystems.length > 0) && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mt: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                            Access Request Summary
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="subtitle1" gutterBottom>
                                Projects: {selectedProjects.length}
                              </Typography>
                              {selectedProjects.map((project) => (
                                <Typography key={project.id} variant="body2" sx={{ ml: 2 }}>
                                  • {project.name} ({project.accessLevel})
                                </Typography>
                              ))}
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="subtitle1" gutterBottom>
                                Additional Systems: {selectedSystems.length}
                              </Typography>
                              {selectedSystems.map((system, index) => (
                                <Typography key={index} variant="body2" sx={{ ml: 2 }}>
                                  • {system.name} ({system.accessLevel})
                                </Typography>
                              ))}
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
                    disabled={isSubmitting || (selectedProjects.length === 0 && selectedSystems.length === 0) || !values.managerApproval || !values.securityAwareness}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Access Request'}
                  </Button>
                </Box>
                
                {((selectedProjects.length === 0 && selectedSystems.length === 0) || !values.managerApproval || !values.securityAwareness) && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      {selectedProjects.length === 0 && selectedSystems.length === 0
                        ? 'Please select at least one project or system before submitting'
                        : !values.managerApproval
                        ? 'Please confirm manager approval before submitting'
                        : 'Please confirm security awareness before submitting'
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

export default ProjectAccessRequestForm; 