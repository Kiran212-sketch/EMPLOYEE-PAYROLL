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
  IconButton,
  FormControlLabel,
  Checkbox,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import {
  Person,
  Computer,
  Add,
  Delete,
  Edit,
  CheckCircle,
  Warning,
  Info,
  Hardware,
  Code,
  Lan,
  Storage
} from '@mui/icons-material';
import { Formik, Form } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeName: Yup.string().required('Employee Name is required'),
  employeeId: Yup.string().required('Employee ID is required'),
  department: Yup.string().required('Department is required'),
  designation: Yup.string().required('Designation is required'),
  allocationDate: Yup.date().required('Allocation Date is required')
});

const assetTypes = [
  { id: 'laptop', name: 'Laptop', icon: '💻', category: 'Hardware' },
  { id: 'desktop', name: 'Desktop Computer', icon: '🖥️', category: 'Hardware' },
  { id: 'monitor', name: 'Monitor', icon: '🖥️', category: 'Hardware' },
  { id: 'keyboard', name: 'Keyboard', icon: '⌨️', category: 'Hardware' },
  { id: 'mouse', name: 'Mouse', icon: '🖱️', category: 'Hardware' },
  { id: 'headset', name: 'Headset', icon: '🎧', category: 'Hardware' },
  { id: 'webcam', name: 'Webcam', icon: '📹', category: 'Hardware' },
  { id: 'printer', name: 'Printer', icon: '🖨️', category: 'Hardware' },
  { id: 'scanner', name: 'Scanner', icon: '📷', category: 'Hardware' },
  { id: 'software', name: 'Software License', icon: '💿', category: 'Software' },
  { id: 'email', name: 'Email Account', icon: '📧', category: 'Network' },
  { id: 'vpn', name: 'VPN Access', icon: '🔒', category: 'Network' },
  { id: 'storage', name: 'Cloud Storage', icon: '☁️', category: 'Storage' }
];

const ITAssetAllocationForm = () => {
  const [allocatedAssets, setAllocatedAssets] = useState([]);
  const [editDialog, setEditDialog] = useState({ open: false, asset: null, index: -1 });

  const addAsset = () => {
    const newAsset = {
      id: Date.now(),
      type: '',
      serialNumber: '',
      model: '',
      specifications: '',
      condition: 'new',
      accessories: [],
      allocationDate: new Date().toISOString().split('T')[0],
      returnDate: '',
      notes: ''
    };
    setAllocatedAssets([...allocatedAssets, newAsset]);
  };

  const removeAsset = (index) => {
    setAllocatedAssets(allocatedAssets.filter((_, i) => i !== index));
  };

  const updateAsset = (index, field, value) => {
    setAllocatedAssets(prev => prev.map((asset, i) => 
      i === index ? { ...asset, [field]: value } : asset
    ));
  };

  const openEditDialog = (asset, index) => {
    setEditDialog({ open: true, asset: { ...asset }, index });
  };

  const closeEditDialog = () => {
    setEditDialog({ open: false, asset: null, index: -1 });
  };

  const saveEditDialog = () => {
    if (editDialog.index >= 0) {
      updateAsset(editDialog.index, 'type', editDialog.asset.type);
      updateAsset(editDialog.index, 'serialNumber', editDialog.asset.serialNumber);
      updateAsset(editDialog.index, 'model', editDialog.asset.model);
      updateAsset(editDialog.index, 'specifications', editDialog.asset.specifications);
      updateAsset(editDialog.index, 'condition', editDialog.asset.condition);
      updateAsset(editDialog.index, 'accessories', editDialog.asset.accessories);
      updateAsset(editDialog.index, 'allocationDate', editDialog.asset.allocationDate);
      updateAsset(editDialog.index, 'returnDate', editDialog.asset.returnDate);
      updateAsset(editDialog.index, 'notes', editDialog.asset.notes);
    }
    closeEditDialog();
  };

  const addAccessory = (assetIndex) => {
    const newAccessory = {
      id: Date.now(),
      name: '',
      quantity: 1,
      condition: 'new'
    };
    setAllocatedAssets(prev => prev.map((asset, i) => 
      i === assetIndex ? { ...asset, accessories: [...asset.accessories, newAccessory] } : asset
    ));
  };

  const removeAccessory = (assetIndex, accessoryId) => {
    setAllocatedAssets(prev => prev.map((asset, i) => 
      i === assetIndex ? { ...asset, accessories: asset.accessories.filter(acc => acc.id !== accessoryId) } : asset
    ));
  };

  const updateAccessory = (assetIndex, accessoryId, field, value) => {
    setAllocatedAssets(prev => prev.map((asset, i) => 
      i === assetIndex ? {
        ...asset,
        accessories: asset.accessories.map(acc => 
          acc.id === accessoryId ? { ...acc, [field]: value } : acc
        )
      } : asset
    ));
  };

  const getAssetStatus = (asset) => {
    if (asset.returnDate && new Date(asset.returnDate) < new Date()) {
      return { status: 'overdue', color: 'error', label: 'Overdue' };
    }
    if (asset.returnDate) {
      return { status: 'temporary', color: 'warning', label: 'Temporary' };
    }
    return { status: 'permanent', color: 'success', label: 'Permanent' };
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, allocatedAssets });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setAllocatedAssets([]);
      alert('IT Asset Allocation submitted successfully!');
    }, 2000);
  };

  const getCategoryIcon = (category) => {
    switch (category) {
      case 'Hardware': return <Hardware />;
      case 'Software': return <Code />;
      case 'Network': return <Lan />;
      case 'Storage': return <Storage />;
      default: return <Computer />;
    }
  };

  return (
    <Box className="form-wrapper">
      <Card className="it-asset-allocation-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              IT Asset Allocation Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Allocate IT assets and equipment to employees
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Important:</strong> This form is used to allocate IT assets to employees. 
              All assets must be properly documented with serial numbers and conditions.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeName: '',
              employeeId: '',
              department: '',
              designation: '',
              allocationDate: new Date().toISOString().split('T')[0],
              location: '',
              costCenter: '',
              approverName: '',
              approverEmail: ''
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
                      error={touched.department && Boolean(errors.department)}
                      helperText={touched.department && errors.department}
                      required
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
                      error={touched.designation && Boolean(errors.designation)}
                      helperText={touched.designation && errors.designation}
                      required
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="location"
                      label="Work Location"
                      value={values.location}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="costCenter"
                      label="Cost Center"
                      value={values.costCenter}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="allocationDate"
                      label="Allocation Date"
                      type="date"
                      InputLabelProps={{ shrink: true }}
                      value={values.allocationDate}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.allocationDate && Boolean(errors.allocationDate)}
                      helperText={touched.allocationDate && errors.allocationDate}
                      required
                    />
                  </Grid>

                  {/* Asset Allocation Section */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6" sx={{ color: 'primary.main' }}>
                        <Computer sx={{ mr: 1, verticalAlign: 'middle' }} />
                        Asset Allocation
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={addAsset}
                        sx={{ borderRadius: 2 }}
                      >
                        Add Asset
                      </Button>
                    </Box>
                  </Grid>

                  {allocatedAssets.map((asset, index) => (
                    <Grid item xs={12} key={asset.id}>
                      <Card variant="outlined" className="asset-card">
                        <CardContent>
                          <Box className="asset-header">
                            <Typography variant="h6" className="asset-icon">
                              {assetTypes.find(t => t.id === asset.type)?.icon || '💻'}
                            </Typography>
                            <Box sx={{ flexGrow: 1 }}>
                              <Typography variant="subtitle1" className="asset-type">
                                {assetTypes.find(t => t.id === asset.type)?.name || 'Select Asset Type'}
                              </Typography>
                              <Typography variant="body2" color="text.secondary">
                                {assetTypes.find(t => t.id === asset.type)?.category || ''}
                              </Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                              <Chip
                                label={getAssetStatus(asset).label}
                                color={getAssetStatus(asset).color}
                                size="small"
                                variant="outlined"
                              />
                              <IconButton
                                size="small"
                                onClick={() => openEditDialog(asset, index)}
                                color="primary"
                              >
                                <Edit />
                              </IconButton>
                              <IconButton
                                size="small"
                                onClick={() => removeAsset(index)}
                                color="error"
                              >
                                <Delete />
                              </IconButton>
                            </Box>
                          </Box>

                          <Grid container spacing={2} sx={{ mt: 2 }}>
                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Serial Number / Asset ID"
                                value={asset.serialNumber}
                                onChange={(e) => updateAsset(index, 'serialNumber', e.target.value)}
                                placeholder="Enter serial number or asset ID"
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Model / Brand"
                                value={asset.model}
                                onChange={(e) => updateAsset(index, 'model', e.target.value)}
                                placeholder="e.g., Dell Latitude 5520"
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Specifications"
                                value={asset.specifications}
                                onChange={(e) => updateAsset(index, 'specifications', e.target.value)}
                                placeholder="e.g., 16GB RAM, 512GB SSD, i7"
                              />
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <FormControl fullWidth size="small">
                                <InputLabel>Condition</InputLabel>
                                <Select
                                  value={asset.condition}
                                  onChange={(e) => updateAsset(index, 'condition', e.target.value)}
                                >
                                  <MenuItem value="new">New</MenuItem>
                                  <MenuItem value="excellent">Excellent</MenuItem>
                                  <MenuItem value="good">Good</MenuItem>
                                  <MenuItem value="fair">Fair</MenuItem>
                                  <MenuItem value="poor">Poor</MenuItem>
                                </Select>
                              </FormControl>
                            </Grid>

                            <Grid item xs={12} md={6}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Return Date (if temporary)"
                                type="date"
                                InputLabelProps={{ shrink: true }}
                                value={asset.returnDate}
                                onChange={(e) => updateAsset(index, 'returnDate', e.target.value)}
                              />
                            </Grid>

                            <Grid item xs={12}>
                              <TextField
                                fullWidth
                                size="small"
                                label="Notes"
                                value={asset.notes}
                                onChange={(e) => updateAsset(index, 'notes', e.target.value)}
                                placeholder="Additional notes about the asset"
                              />
                            </Grid>
                          </Grid>

                          {/* Accessories Section */}
                          <Box sx={{ mt: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                              <Typography variant="subtitle2" color="primary">
                                Accessories
                              </Typography>
                              <Button
                                size="small"
                                variant="outlined"
                                onClick={() => addAccessory(index)}
                                startIcon={<Add />}
                              >
                                Add Accessory
                              </Button>
                            </Box>

                            {asset.accessories.map((accessory, accIndex) => (
                              <Box key={accessory.id} sx={{ display: 'flex', gap: 1, mb: 1, alignItems: 'center' }}>
                                <TextField
                                  size="small"
                                  label="Name"
                                  value={accessory.name}
                                  onChange={(e) => updateAccessory(index, accessory.id, 'name', e.target.value)}
                                  placeholder="e.g., Mouse, Keyboard"
                                  sx={{ flexGrow: 1 }}
                                />
                                <TextField
                                  size="small"
                                  label="Qty"
                                  type="number"
                                  value={accessory.quantity}
                                  onChange={(e) => updateAccessory(index, accessory.id, 'quantity', parseInt(e.target.value) || 1)}
                                  inputProps={{ min: 1, max: 10 }}
                                  sx={{ width: 80 }}
                                />
                                <FormControl size="small" sx={{ width: 120 }}>
                                  <InputLabel>Condition</InputLabel>
                                  <Select
                                    value={accessory.condition}
                                    onChange={(e) => updateAccessory(index, accessory.id, 'condition', e.target.value)}
                                  >
                                    <MenuItem value="new">New</MenuItem>
                                    <MenuItem value="good">Good</MenuItem>
                                    <MenuItem value="fair">Fair</MenuItem>
                                  </Select>
                                </FormControl>
                                <IconButton
                                  size="small"
                                  onClick={() => removeAccessory(index, accessory.id)}
                                  color="error"
                                >
                                  <Delete />
                                </IconButton>
                              </Box>
                            ))}
                          </Box>
                        </CardContent>
                      </Card>
                    </Grid>
                  ))}

                  {/* Asset Summary */}
                  {allocatedAssets.length > 0 && (
                    <Grid item xs={12}>
                      <Box className="summary-section">
                        <Typography variant="h6" className="summary-title">
                          <Computer sx={{ mr: 1 }} />
                          Asset Allocation Summary
                        </Typography>
                        
                        <Box className="summary-item">
                          <span className="summary-label">Total Assets:</span>
                          <span className="summary-value">{allocatedAssets.length}</span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Hardware Assets:</span>
                          <span className="summary-value">
                            {allocatedAssets.filter(asset => 
                              assetTypes.find(t => t.id === asset.type)?.category === 'Hardware'
                            ).length}
                          </span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Software/Network Assets:</span>
                          <span className="summary-value">
                            {allocatedAssets.filter(asset => 
                              assetTypes.find(t => t.id === asset.type)?.category !== 'Hardware'
                            ).length}
                          </span>
                        </Box>

                        <Box className="summary-item">
                          <span className="summary-label">Total Accessories:</span>
                          <span className="summary-value">
                            {allocatedAssets.reduce((total, asset) => 
                              total + asset.accessories.reduce((accTotal, acc) => accTotal + acc.quantity, 0), 0
                            )}
                          </span>
                        </Box>
                      </Box>
                    </Grid>
                  )}

                  {/* Approver Information */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <CheckCircle sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Approver Information
                    </Typography>
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="approverName"
                      label="Approver Name"
                      value={values.approverName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  <Grid item xs={12} md={6}>
                    <TextField
                      fullWidth
                      name="approverEmail"
                      label="Approver Email"
                      type="email"
                      value={values.approverEmail}
                      onChange={handleChange}
                      onBlur={handleBlur}
                    />
                  </Grid>

                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={isSubmitting || allocatedAssets.length === 0}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Asset Allocation'}
                      </Button>
                    </Box>
                  </Grid>
                </Grid>
              </Form>
            )}
          </Formik>
        </CardContent>
      </Card>

      {/* Edit Asset Dialog */}
      <Dialog open={editDialog.open} onClose={closeEditDialog} maxWidth="md" fullWidth>
        <DialogTitle>Edit Asset Details</DialogTitle>
        <DialogContent>
          {editDialog.asset && (
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Asset Type</InputLabel>
                  <Select
                    value={editDialog.asset.type}
                    onChange={(e) => setEditDialog(prev => ({
                      ...prev,
                      asset: { ...prev.asset, type: e.target.value }
                    }))}
                  >
                    {assetTypes.map(type => (
                      <MenuItem key={type.id} value={type.id}>
                        {type.icon} {type.name} - {type.category}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Serial Number / Asset ID"
                  value={editDialog.asset.serialNumber}
                  onChange={(e) => setEditDialog(prev => ({
                    ...prev,
                    asset: { ...prev.asset, serialNumber: e.target.value }
                  }))}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Model / Brand"
                  value={editDialog.asset.model}
                  onChange={(e) => setEditDialog(prev => ({
                    ...prev,
                    asset: { ...prev.asset, model: e.target.value }
                  }))}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Specifications"
                  value={editDialog.asset.specifications}
                  onChange={(e) => setEditDialog(prev => ({
                    ...prev,
                    asset: { ...prev.asset, specifications: e.target.value }
                  }))}
                />
              </Grid>

              <Grid item xs={12} md={6}>
                <FormControl fullWidth>
                  <InputLabel>Condition</InputLabel>
                  <Select
                    value={editDialog.asset.condition}
                    onChange={(e) => setEditDialog(prev => ({
                      ...prev,
                      asset: { ...prev.asset, condition: e.target.value }
                    }))}
                  >
                    <MenuItem value="new">New</MenuItem>
                    <MenuItem value="excellent">Excellent</MenuItem>
                    <MenuItem value="good">Good</MenuItem>
                    <MenuItem value="fair">Fair</MenuItem>
                    <MenuItem value="poor">Poor</MenuItem>
                  </Select>
                </FormControl>
              </Grid>

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Return Date (if temporary)"
                  type="date"
                  InputLabelProps={{ shrink: true }}
                  value={editDialog.asset.returnDate}
                  onChange={(e) => setEditDialog(prev => ({
                    ...prev,
                    asset: { ...prev.asset, returnDate: e.target.value }
                  }))}
                />
              </Grid>

              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Notes"
                  multiline
                  rows={3}
                  value={editDialog.asset.notes}
                  onChange={(e) => setEditDialog(prev => ({
                    ...prev,
                    asset: { ...prev.asset, notes: e.target.value }
                  }))}
                />
              </Grid>
            </Grid>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={closeEditDialog}>Cancel</Button>
          <Button onClick={saveEditDialog} variant="contained">Save Changes</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default ITAssetAllocationForm; 