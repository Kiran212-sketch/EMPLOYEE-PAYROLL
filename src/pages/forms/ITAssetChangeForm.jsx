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
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  IconButton as MuiIconButton
} from '@mui/material';
import {
  ArrowBack,
  Save,
  Computer,
  Add,
  Delete,
  Work,
  CheckCircle,
  ExpandMore,
  Build,
  Storage,
  Memory,
  Monitor,
  Keyboard,
  Mouse,
  Headphones,
  Router,
  Security
} from '@mui/icons-material';

const ITAssetChangeForm = () => {
  const navigate = useNavigate();
  const [currentAssets, setCurrentAssets] = useState([]);
  const [requestedChanges, setRequestedChanges] = useState([]);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    designation: Yup.string().required('Designation is required'),
    managerName: Yup.string().required('Manager name is required'),
    changeReason: Yup.string().required('Change reason is required'),
    urgency: Yup.string().required('Urgency level is required'),
    managerApproval: Yup.boolean().oneOf([true], 'Manager approval is required'),
    policyAcknowledgment: Yup.boolean().oneOf([true], 'Policy acknowledgment is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    designation: '',
    managerName: '',
    changeReason: '',
    urgency: '',
    managerApproval: false,
    policyAcknowledgment: false,
    additionalNotes: '',
    currentAssets: [],
    requestedChanges: []
  };

  const assetTypes = [
    {
      category: 'Computing Devices',
      types: [
        'Laptop',
        'Desktop Computer',
        'All-in-One PC',
        'Tablet',
        'Workstation'
      ]
    },
    {
      category: 'Peripherals',
      types: [
        'Monitor',
        'Keyboard',
        'Mouse',
        'Webcam',
        'Microphone',
        'Headphones',
        'Speakers',
        'Printer',
        'Scanner'
      ]
    },
    {
      category: 'Networking',
      types: [
        'Network Adapter',
        'WiFi Dongle',
        'Ethernet Cable',
        'Router',
        'Switch',
        'Modem'
      ]
    },
    {
      category: 'Storage & Memory',
      types: [
        'External Hard Drive',
        'USB Drive',
        'Memory Card',
        'RAM Module',
        'SSD',
        'HDD'
      ]
    },
    {
      category: 'Software & Licenses',
      types: [
        'Operating System',
        'Office Suite',
        'Development Tools',
        'Design Software',
        'Security Software',
        'Other Applications'
      ]
    }
  ];

  const urgencyLevels = [
    { level: 'Low', description: 'Can be addressed within 1-2 weeks', color: 'success' },
    { level: 'Medium', description: 'Requires attention within 3-5 days', color: 'warning' },
    { level: 'High', description: 'Needs immediate attention', color: 'error' },
    { level: 'Critical', description: 'Business critical, immediate action required', color: 'error' }
  ];

  const changeReasons = [
    'Hardware Failure',
    'Performance Issues',
    'Upgrade Required',
    'New Project Requirements',
    'Security Compliance',
    'Software Compatibility',
    'Capacity Increase',
    'Replacement Needed',
    'Other (Please specify)'
  ];

  const addCurrentAsset = () => {
    const newAsset = {
      id: Date.now(),
      type: '',
      model: '',
      serialNumber: '',
      condition: 'Good',
      age: '',
      issues: ''
    };
    setCurrentAssets([...currentAssets, newAsset]);
  };

  const removeCurrentAsset = (id) => {
    const updatedAssets = currentAssets.filter(asset => asset.id !== id);
    setCurrentAssets(updatedAssets);
  };

  const updateCurrentAsset = (id, field, value) => {
    const updatedAssets = currentAssets.map(asset => 
      asset.id === id ? { ...asset, [field]: value } : asset
    );
    setCurrentAssets(updatedAssets);
  };

  const addRequestedChange = () => {
    const newChange = {
      id: Date.now(),
      type: '',
      specification: '',
      quantity: 1,
      priority: 'Medium',
      estimatedCost: '',
      justification: ''
    };
    setRequestedChanges([...requestedChanges, newChange]);
  };

  const removeRequestedChange = (id) => {
    const updatedChanges = requestedChanges.filter(change => change.id !== id);
    setRequestedChanges(updatedChanges);
  };

  const updateRequestedChange = (id, field, value) => {
    const updatedChanges = requestedChanges.map(change => 
      change.id === id ? { ...change, [field]: value } : change
    );
    setRequestedChanges(updatedChanges);
  };

  const getUrgencyColor = (urgency) => {
    const urgencyData = urgencyLevels.find(u => u.level === urgency);
    return urgencyData ? urgencyData.color : 'default';
  };

  const calculateTotalEstimatedCost = () => {
    return requestedChanges.reduce((total, change) => {
      const cost = parseFloat(change.estimatedCost) || 0;
      return total + (cost * change.quantity);
    }, 0);
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('IT asset change request submitted:', { ...values, currentAssets, requestedChanges });
    setSubmitting(false);
    alert('IT asset change request submitted successfully!');
    resetForm();
    setCurrentAssets([]);
    setRequestedChanges([]);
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
            IT Asset Change/Request Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              IT Asset Change/Request Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Request changes to your IT assets, report issues, or request new equipment
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="info" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> All IT asset changes are subject to approval and budget constraints. 
              Please provide detailed justification and ensure your manager has approved the request.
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

                  {/* Change Request Details */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Build sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Change Request Details
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="changeReason">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Primary Reason for Change</InputLabel>
                          <Select
                            {...field}
                            label="Primary Reason for Change"
                          >
                            {changeReasons.map((reason) => (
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
                  
                  <Grid item xs={12} sm={6}>
                    <Field name="urgency">
                      {({ field, meta }) => (
                        <FormControl fullWidth error={meta.touched && meta.error}>
                          <InputLabel>Urgency Level</InputLabel>
                          <Select
                            {...field}
                            label="Urgency Level"
                          >
                            {urgencyLevels.map((urgency) => (
                              <MenuItem key={urgency.level} value={urgency.level}>
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                  <Chip
                                    label={urgency.level}
                                    color={urgency.color}
                                    size="small"
                                    variant="outlined"
                                  />
                                  {urgency.description}
                                </Box>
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
                          placeholder="Please provide additional context about your change request, including any specific requirements or constraints"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Current Assets */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Computer sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Current IT Assets
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      List your current IT assets that need changes, upgrades, or replacement
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      startIcon={<Add />}
                      onClick={addCurrentAsset}
                      sx={{ mb: 2 }}
                    >
                      Add Current Asset
                    </Button>
                  </Grid>
                  
                  {currentAssets.map((asset, index) => (
                    <Grid item xs={12} key={asset.id}>
                      <Card variant="outlined" sx={{ mb: 2 }}>
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Typography variant="h6">
                              Asset #{index + 1}
                            </Typography>
                            <IconButton
                              color="error"
                              onClick={() => removeCurrentAsset(asset.id)}
                              size="small"
                            >
                              <Delete />
                            </IconButton>
                          </Box>
                          
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <FormControl fullWidth>
                                <InputLabel>Asset Type</InputLabel>
                                <Select
                                  value={asset.type}
                                  label="Asset Type"
                                  onChange={(e) => updateCurrentAsset(asset.id, 'type', e.target.value)}
                                >
                                  {assetTypes.flatMap(category => 
                                    category.types.map(type => (
                                      <MenuItem key={type} value={type}>
                                        {type}
                                      </MenuItem>
                                    ))
                                  )}
                                </Select>
                              </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <TextField
                                fullWidth
                                label="Model/Description"
                                variant="outlined"
                                value={asset.model}
                                onChange={(e) => updateCurrentAsset(asset.id, 'model', e.target.value)}
                                placeholder="e.g., Dell Latitude 5520"
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <TextField
                                fullWidth
                                label="Serial Number"
                                variant="outlined"
                                value={asset.serialNumber}
                                onChange={(e) => updateCurrentAsset(asset.id, 'serialNumber', e.target.value)}
                                placeholder="Asset serial number"
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <FormControl fullWidth>
                                <InputLabel>Current Condition</InputLabel>
                                <Select
                                  value={asset.condition}
                                  label="Current Condition"
                                  onChange={(e) => updateCurrentAsset(asset.id, 'condition', e.target.value)}
                                >
                                  <MenuItem value="Excellent">Excellent</MenuItem>
                                  <MenuItem value="Good">Good</MenuItem>
                                  <MenuItem value="Fair">Fair</MenuItem>
                                  <MenuItem value="Poor">Poor</MenuItem>
                                  <MenuItem value="Non-functional">Non-functional</MenuItem>
                                </Select>
                              </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <TextField
                                fullWidth
                                label="Age (Years)"
                                variant="outlined"
                                type="number"
                                value={asset.age}
                                onChange={(e) => updateCurrentAsset(asset.id, 'age', e.target.value)}
                                placeholder="0"
                                inputProps={{ min: 0, max: 10, step: 0.5 }}
                              />
                            </Grid>
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                label="Issues/Problems"
                                variant="outlined"
                                multiline
                                rows={2}
                                value={asset.issues}
                                onChange={(e) => updateCurrentAsset(asset.id, 'issues', e.target.value)}
                                placeholder="Describe any issues, problems, or reasons for change"
                              />
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}

                  {/* Requested Changes */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Build sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Requested Changes/New Assets
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                      Specify the changes you need or new assets you want to request
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Button
                      variant="outlined"
                      startIcon={<Add />}
                      onClick={addRequestedChange}
                      sx={{ mb: 2 }}
                    >
                      Add Requested Change
                    </Button>
                  </Grid>
                  
                  {requestedChanges.map((change, index) => (
                    <Grid item xs={12} key={change.id}>
                      <Card variant="outlined" sx={{ mb: 2 }}>
                        <CardContent>
                          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                            <Typography variant="h6">
                              Change Request #{index + 1}
                            </Typography>
                            <IconButton
                              color="error"
                              onClick={() => removeRequestedChange(change.id)}
                              size="small"
                            >
                              <Delete />
                            </IconButton>
                          </Box>
                          
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <FormControl fullWidth>
                                <InputLabel>Asset Type</InputLabel>
                                <Select
                                  value={change.type}
                                  label="Asset Type"
                                  onChange={(e) => updateRequestedChange(change.id, 'type', e.target.value)}
                                >
                                  {assetTypes.flatMap(category => 
                                    category.types.map(type => (
                                      <MenuItem key={type} value={type}>
                                        {type}
                                      </MenuItem>
                                    ))
                                  )}
                                </Select>
                              </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <TextField
                                fullWidth
                                label="Quantity"
                                variant="outlined"
                                type="number"
                                value={change.quantity}
                                onChange={(e) => updateRequestedChange(change.id, 'quantity', e.target.value)}
                                placeholder="1"
                                inputProps={{ min: 1, max: 10 }}
                              />
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <FormControl fullWidth>
                                <InputLabel>Priority</InputLabel>
                                <Select
                                  value={change.priority}
                                  label="Priority"
                                  onChange={(e) => updateRequestedChange(change.id, 'priority', e.target.value)}
                                >
                                  <MenuItem value="Low">Low</MenuItem>
                                  <MenuItem value="Medium">Medium</MenuItem>
                                  <MenuItem value="High">High</MenuItem>
                                  <MenuItem value="Critical">Critical</MenuItem>
                                </Select>
                              </FormControl>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <TextField
                                fullWidth
                                label="Estimated Cost (₹)"
                                variant="outlined"
                                type="number"
                                value={change.estimatedCost}
                                onChange={(e) => updateRequestedChange(change.id, 'estimatedCost', e.target.value)}
                                placeholder="0"
                                inputProps={{ min: 0, step: 100 }}
                              />
                            </Grid>
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                label="Specifications/Requirements"
                                variant="outlined"
                                multiline
                                rows={2}
                                value={change.specification}
                                onChange={(e) => updateRequestedChange(change.id, 'specification', e.target.value)}
                                placeholder="Detailed specifications, requirements, or preferences"
                              />
                            </Grid>
                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                label="Justification"
                                variant="outlined"
                                multiline
                                rows={2}
                                value={change.justification}
                                onChange={(e) => updateRequestedChange(change.id, 'justification', e.target.value)}
                                placeholder="Explain why this change is needed and how it will benefit your work"
                              />
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}

                  {/* Change Summary */}
                  {(currentAssets.length > 0 || requestedChanges.length > 0) && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mb: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom sx={{ color: 'success.main' }}>
                            Change Request Summary
                          </Typography>
                          <Grid container spacing={2}>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="subtitle1" gutterBottom>
                                Current Assets
                              </Typography>
                              <Typography variant="body2">
                                {currentAssets.length} assets listed for changes
                              </Typography>
                            </Grid>
                            <Grid item xs={12} sm={6}>
                              <Typography variant="subtitle1" gutterBottom>
                                Requested Changes
                              </Typography>
                              <Typography variant="body2">
                                {requestedChanges.length} changes requested
                              </Typography>
                            </Grid>
                            <Grid item xs={12}>
                              <Typography variant="subtitle1" gutterBottom>
                                Total Estimated Cost
                              </Typography>
                              <Typography variant="h6" color="primary">
                                ₹{calculateTotalEstimatedCost().toLocaleString()}
                              </Typography>
                            </Grid>
                          </Grid>
                        </CardContent>
                      </Card>
                    </Grid>
                  )}

                  {/* IT Asset Guidelines */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Security sx={{ mr: 1, verticalAlign: 'middle' }} />
                      IT Asset Management Guidelines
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
                              <CheckCircle color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="All IT assets are company property and must be returned upon separation" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircle color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Asset changes are subject to budget approval and business justification" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircle color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Personal use of company IT assets is not permitted" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircle color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Report any asset damage or loss immediately to IT department" />
                          </ListItem>
                          <ListItem>
                            <ListItemIcon>
                              <CheckCircle color="primary" />
                            </ListItemIcon>
                            <ListItemText primary="Follow security policies when handling sensitive data or equipment" />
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
                          label="I confirm that I have discussed this change request with my manager and received approval"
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
                          label="I acknowledge and agree to follow all IT asset management policies"
                        />
                      )}
                    </Field>
                    {touched.policyAcknowledgment && errors.policyAcknowledgment && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.policyAcknowledgment}
                      </Typography>
                    )}
                  </Grid>
                </Grid>

                {/* Submit Button */}
                <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    size="large"
                    disabled={isSubmitting || (currentAssets.length === 0 && requestedChanges.length === 0) || !values.managerApproval || !values.policyAcknowledgment}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Change Request'}
                  </Button>
                </Box>
                
                {((currentAssets.length === 0 && requestedChanges.length === 0) || !values.managerApproval || !values.policyAcknowledgment) && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      {(currentAssets.length === 0 && requestedChanges.length === 0)
                        ? 'Please add at least one asset or change request before submitting'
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

export default ITAssetChangeForm; 