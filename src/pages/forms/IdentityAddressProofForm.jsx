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
  Tooltip
} from '@mui/material';
import {
  Person,
  VerifiedUser,
  Upload,
  Delete,
  CheckCircle,
  Warning,
  Info
} from '@mui/icons-material';
import { Formik, Form, Field } from 'formik';
import * as Yup from 'yup';

const validationSchema = Yup.object({
  employeeId: Yup.string().required('Employee ID is required'),
  fullName: Yup.string().required('Full Name is required'),
  documents: Yup.array().min(1, 'At least one document must be submitted')
});

const documentTypes = [
  { id: 'aadhaar', name: 'Aadhaar Card', icon: '🆔', required: true },
  { id: 'pan', name: 'PAN Card', icon: '💳', required: true },
  { id: 'passport', name: 'Passport', icon: '📘', required: false },
  { id: 'drivingLicense', name: 'Driving License', icon: '🚗', required: false },
  { id: 'voterId', name: 'Voter ID', icon: '🗳️', required: false },
  { id: 'rationCard', name: 'Ration Card', icon: '📋', required: false }
];

const IdentityAddressProofForm = () => {
  const [documents, setDocuments] = useState([]);
  const [uploadedFiles, setUploadedFiles] = useState({});

  const handleFileUpload = (documentId, file) => {
    if (file) {
      const newFile = {
        id: `${documentId}_${Date.now()}`,
        name: file.name,
        size: file.size,
        type: file.type,
        documentId: documentId,
        uploadDate: new Date().toISOString()
      };

      setUploadedFiles(prev => ({
        ...prev,
        [documentId]: newFile
      }));

      // Add to documents list if not already present
      if (!documents.find(doc => doc.documentId === documentId)) {
        setDocuments(prev => [...prev, {
          documentId: documentId,
          documentNumber: '',
          dateOfIssue: '',
          dateOfExpiry: '',
          issuingAuthority: '',
          verifiedBy: '',
          verificationStatus: 'pending'
        }]);
      }
    }
  };

  const removeFile = (documentId) => {
    setUploadedFiles(prev => {
      const newFiles = { ...prev };
      delete newFiles[documentId];
      return newFiles;
    });

    setDocuments(prev => prev.filter(doc => doc.documentId !== documentId));
  };

  const updateDocument = (documentId, field, value) => {
    setDocuments(prev => prev.map(doc => 
      doc.documentId === documentId 
        ? { ...doc, [field]: value }
        : doc
    ));
  };

  const getVerificationStatusColor = (status) => {
    switch (status) {
      case 'verified': return 'success';
      case 'pending': return 'warning';
      case 'rejected': return 'error';
      default: return 'default';
    }
  };

  const getVerificationStatusIcon = (status) => {
    switch (status) {
      case 'verified': return <CheckCircle />;
      case 'pending': return <Warning />;
      case 'rejected': return <Warning />;
      default: return <Info />;
    }
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Form submitted:', { ...values, documents, uploadedFiles });
    
    // Simulate API call
    setTimeout(() => {
      setSubmitting(false);
      resetForm();
      setDocuments([]);
      setUploadedFiles({});
      alert('Identity & Address Proof submitted successfully!');
    }, 2000);
  };

  return (
    <Box className="form-wrapper">
      <Card className="identity-proof-form">
        <CardContent>
          <Box className="form-header" sx={{ mb: 3 }}>
            <Typography variant="h4" component="h1" gutterBottom>
              Identity & Address Proof Submission
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Submit your identity and address verification documents
            </Typography>
          </Box>

          <Alert severity="info" sx={{ mb: 3 }}>
            <Typography variant="body2">
              <strong>Required Documents:</strong> Aadhaar Card and PAN Card are mandatory. 
              Additional documents can be submitted for enhanced verification.
            </Typography>
          </Alert>

          <Formik
            initialValues={{
              employeeId: '',
              fullName: '',
              contactNumber: '',
              email: ''
            }}
            validationSchema={validationSchema}
            onSubmit={handleSubmit}
          >
            {({ values, errors, touched, isSubmitting, handleChange, handleBlur }) => (
              <Form>
                <Grid container spacing={3}>
                  {/* Basic Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Person sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Basic Information
                    </Typography>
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
                      name="fullName"
                      label="Full Name (as per official documents)"
                      value={values.fullName}
                      onChange={handleChange}
                      onBlur={handleBlur}
                      error={touched.fullName && Boolean(errors.fullName)}
                      helperText={touched.fullName && errors.fullName}
                      required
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

                  {/* Document Upload Section */}
                  <Grid item xs={12}>
                    <Divider sx={{ my: 3 }} />
                    <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                      <Upload sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Document Upload
                    </Typography>
                  </Grid>

                  <Grid item xs={12}>
                    <Grid container spacing={2}>
                      {documentTypes.map((docType) => (
                        <Grid item xs={12} md={6} key={docType.id}>
                          <Card 
                            variant="outlined" 
                            className="document-card"
                            sx={{ 
                              borderColor: uploadedFiles[docType.id] ? 'success.main' : 'grey.300',
                              backgroundColor: uploadedFiles[docType.id] ? 'success.light' : 'background.paper'
                            }}
                          >
                            <CardContent>
                              <Box className="document-header">
                                <Typography variant="h6" className="document-icon">
                                  {docType.icon}
                                </Typography>
                                <Box sx={{ flexGrow: 1 }}>
                                  <Typography variant="subtitle1" className="document-title">
                                    {docType.name}
                                    {docType.required && (
                                      <Chip 
                                        label="Required" 
                                        size="small" 
                                        color="error" 
                                        sx={{ ml: 1 }}
                                      />
                                    )}
                                  </Typography>
                                </Box>
                              </Box>

                              {!uploadedFiles[docType.id] ? (
                                <Box className="file-upload-container">
                                  <input
                                    accept="image/*,.pdf,.doc,.docx"
                                    style={{ display: 'none' }}
                                    id={`file-upload-${docType.id}`}
                                    type="file"
                                    onChange={(e) => handleFileUpload(docType.id, e.target.files[0])}
                                  />
                                  <label htmlFor={`file-upload-${docType.id}`}>
                                    <Box sx={{ cursor: 'pointer' }}>
                                      <Upload sx={{ fontSize: 40, color: 'primary.main', mb: 1 }} />
                                      <Typography className="file-upload-text">
                                        Click to upload {docType.name}
                                      </Typography>
                                      <Typography className="file-upload-hint">
                                        Supported: JPG, PNG, PDF, DOC (Max 5MB)
                                      </Typography>
                                    </Box>
                                  </label>
                                </Box>
                              ) : (
                                <Box>
                                  <Box className="file-item">
                                    <Box className="file-name">
                                      <CheckCircle sx={{ color: 'success.main', mr: 1 }} />
                                      <Typography variant="body2">
                                        {uploadedFiles[docType.id].name}
                                      </Typography>
                                    </Box>
                                    <IconButton
                                      size="small"
                                      onClick={() => removeFile(docType.id)}
                                      color="error"
                                    >
                                      <Delete />
                                    </IconButton>
                                  </Box>

                                  {/* Document Details Form */}
                                  {documents.find(doc => doc.documentId === docType.id) && (
                                    <Box sx={{ mt: 2, p: 2, bgcolor: 'background.paper', borderRadius: 1 }}>
                                      <Typography variant="subtitle2" gutterBottom>
                                        Document Details
                                      </Typography>
                                      <Grid container spacing={2}>
                                        <Grid item xs={12} md={6}>
                                          <TextField
                                            fullWidth
                                            size="small"
                                            label="Document Number"
                                            value={documents.find(doc => doc.documentId === docType.id)?.documentNumber || ''}
                                            onChange={(e) => updateDocument(docType.id, 'documentNumber', e.target.value)}
                                          />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                          <TextField
                                            fullWidth
                                            size="small"
                                            label="Date of Issue"
                                            type="date"
                                            InputLabelProps={{ shrink: true }}
                                            value={documents.find(doc => doc.documentId === docType.id)?.dateOfIssue || ''}
                                            onChange={(e) => updateDocument(docType.id, 'dateOfIssue', e.target.value)}
                                          />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                          <TextField
                                            fullWidth
                                            size="small"
                                            label="Date of Expiry (if applicable)"
                                            type="date"
                                            InputLabelProps={{ shrink: true }}
                                            value={documents.find(doc => doc.documentId === docType.id)?.dateOfExpiry || ''}
                                            onChange={(e) => updateDocument(docType.id, 'dateOfExpiry', e.target.value)}
                                          />
                                        </Grid>
                                        <Grid item xs={12} md={6}>
                                          <TextField
                                            fullWidth
                                            size="small"
                                            label="Issuing Authority"
                                            value={documents.find(doc => doc.documentId === docType.id)?.issuingAuthority || ''}
                                            onChange={(e) => updateDocument(docType.id, 'issuingAuthority', e.target.value)}
                                          />
                                        </Grid>
                                      </Grid>
                                    </Box>
                                  )}
                                </Box>
                              )}
                            </CardContent>
                          </Card>
                        </Grid>
                      ))}
                    </Grid>
                  </Grid>

                  {/* Verification Status */}
                  {documents.length > 0 && (
                    <Grid item xs={12}>
                      <Divider sx={{ my: 3 }} />
                      <Typography variant="h6" gutterBottom sx={{ color: 'primary.main' }}>
                        <VerifiedUser sx={{ mr: 1, verticalAlign: 'middle' }} />
                        Verification Status
                      </Typography>
                      
                      <Grid container spacing={2}>
                        {documents.map((doc) => (
                          <Grid item xs={12} md={6} key={doc.documentId}>
                            <Card variant="outlined" sx={{ p: 2 }}>
                              <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                                <Box>
                                  <Typography variant="subtitle2">
                                    {documentTypes.find(dt => dt.id === doc.documentId)?.name}
                                  </Typography>
                                  <Typography variant="body2" color="text.secondary">
                                    {doc.documentNumber || 'Number not provided'}
                                  </Typography>
                                </Box>
                                <Chip
                                  icon={getVerificationStatusIcon(doc.verificationStatus)}
                                  label={doc.verificationStatus}
                                  color={getVerificationStatusColor(doc.verificationStatus)}
                                  size="small"
                                />
                              </Box>
                            </Card>
                          </Grid>
                        ))}
                      </Grid>
                    </Grid>
                  )}

                  {/* Submit Button */}
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'center', mt: 4 }}>
                      <Button
                        type="submit"
                        variant="contained"
                        size="large"
                        disabled={isSubmitting || documents.length === 0}
                        sx={{
                          px: 4,
                          py: 1.5,
                          fontSize: '1.1rem',
                          borderRadius: 2
                        }}
                      >
                        {isSubmitting ? 'Submitting...' : 'Submit Documents'}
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

export default IdentityAddressProofForm; 