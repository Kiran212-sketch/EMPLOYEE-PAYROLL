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
  Receipt,
  Add,
  Delete,
  Upload,
  AttachMoney,
  Business,
  CheckCircle
} from '@mui/icons-material';

const ExpenseReimbursementForm = () => {
  const navigate = useNavigate();
  const [expenses, setExpenses] = useState([]);
  const [totalAmount, setTotalAmount] = useState(0);

  const validationSchema = Yup.object({
    employeeName: Yup.string().required('Employee name is required'),
    employeeId: Yup.string().required('Employee ID is required'),
    department: Yup.string().required('Department is required'),
    expensePeriod: Yup.string().required('Expense period is required'),
    businessPurpose: Yup.string().required('Business purpose is required'),
    managerApproval: Yup.boolean().oneOf([true], 'Manager approval is required')
  });

  const initialValues = {
    employeeName: '',
    employeeId: '',
    department: '',
    expensePeriod: '',
    businessPurpose: '',
    managerApproval: false,
    additionalNotes: '',
    expenses: []
  };

  const expenseCategories = [
    'Travel & Transportation',
    'Meals & Entertainment',
    'Office Supplies',
    'Training & Development',
    'Client Meetings',
    'Internet & Communication',
    'Software & Subscriptions',
    'Other'
  ];

  const addExpense = () => {
    const newExpense = {
      id: Date.now(),
      date: '',
      category: '',
      description: '',
      amount: '',
      receipt: null,
      receiptName: ''
    };
    setExpenses([...expenses, newExpense]);
  };

  const removeExpense = (id) => {
    const updatedExpenses = expenses.filter(expense => expense.id !== id);
    setExpenses(updatedExpenses);
    calculateTotal(updatedExpenses);
  };

  const updateExpense = (id, field, value) => {
    const updatedExpenses = expenses.map(expense => 
      expense.id === id ? { ...expense, [field]: value } : expense
    );
    setExpenses(updatedExpenses);
    calculateTotal(updatedExpenses);
  };

  const calculateTotal = (expenseList) => {
    const total = expenseList.reduce((sum, expense) => {
      return sum + (parseFloat(expense.amount) || 0);
    }, 0);
    setTotalAmount(total);
  };

  const handleFileUpload = (expenseId, event) => {
    const file = event.target.files[0];
    if (file) {
      updateExpense(expenseId, 'receipt', file);
      updateExpense(expenseId, 'receiptName', file.name);
    }
  };

  const handleSubmit = (values, { setSubmitting, resetForm }) => {
    console.log('Expense reimbursement submitted:', { ...values, expenses, totalAmount });
    setSubmitting(false);
    alert('Expense reimbursement form submitted successfully!');
    resetForm();
    setExpenses([]);
    setTotalAmount(0);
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
            Expense Reimbursement Form
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="lg" sx={{ py: 4 }}>
        <Paper elevation={3} sx={{ p: 4 }}>
          {/* Header */}
          <Box sx={{ textAlign: 'center', mb: 4 }}>
            <Typography variant="h4" component="h1" gutterBottom sx={{ fontWeight: 'bold', color: '#1976d2' }}>
              Expense Reimbursement Form
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Submit your business expenses for reimbursement
            </Typography>
          </Box>

          {/* Important Notice */}
          <Alert severity="info" sx={{ mb: 4 }}>
            <Typography variant="body2">
              <strong>Important:</strong> Please ensure all expenses are business-related and supported by proper receipts. 
              Reimbursement will be processed within 5-7 business days after approval.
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
                      <Business sx={{ mr: 1, verticalAlign: 'middle' }} />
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
                    <Field name="expensePeriod">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Expense Period"
                          variant="outlined"
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="e.g., March 2024, Q1 2024"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Field name="businessPurpose">
                      {({ field, meta }) => (
                        <TextField
                          {...field}
                          fullWidth
                          label="Business Purpose"
                          variant="outlined"
                          multiline
                          rows={2}
                          error={meta.touched && meta.error}
                          helperText={meta.touched && meta.error}
                          placeholder="Brief description of the business purpose for these expenses"
                        />
                      )}
                    </Field>
                  </Grid>

                  {/* Expenses Section */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      <Receipt sx={{ mr: 1, verticalAlign: 'middle' }} />
                      Expense Details
                    </Typography>
                  </Grid>
                  
                  <Grid item xs={12}>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                      <Typography variant="h6">
                        Individual Expenses
                      </Typography>
                      <Button
                        variant="outlined"
                        startIcon={<Add />}
                        onClick={addExpense}
                        sx={{ borderRadius: 2 }}
                      >
                        Add Expense
                      </Button>
                    </Box>
                  </Grid>
                  
                  {expenses.length === 0 ? (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', p: 4, textAlign: 'center' }}>
                        <Typography variant="body1" color="text.secondary">
                          No expenses added yet. Click "Add Expense" to start adding your expenses.
                        </Typography>
                      </Card>
                    </Grid>
                  ) : (
                    <>
                      {expenses.map((expense, index) => (
                        <Grid item xs={12} key={expense.id}>
                          <Card variant="outlined" sx={{ mb: 2 }}>
                            <CardContent>
                              <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
                                <Typography variant="h6">
                                  Expense #{index + 1}
                                </Typography>
                                <MuiIconButton
                                  color="error"
                                  onClick={() => removeExpense(expense.id)}
                                  size="small"
                                >
                                  <Delete />
                                </MuiIconButton>
                              </Box>
                              
                              <Grid container spacing={2}>
                                <Grid item xs={12} sm={6}>
                                  <TextField
                                    fullWidth
                                    type="date"
                                    label="Expense Date"
                                    variant="outlined"
                                    value={expense.date}
                                    onChange={(e) => updateExpense(expense.id, 'date', e.target.value)}
                                    InputLabelProps={{ shrink: true }}
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <FormControl fullWidth>
                                    <InputLabel>Expense Category</InputLabel>
                                    <Select
                                      value={expense.category}
                                      label="Expense Category"
                                      onChange={(e) => updateExpense(expense.id, 'category', e.target.value)}
                                    >
                                      {expenseCategories.map((category) => (
                                        <MenuItem key={category} value={category}>
                                          {category}
                                        </MenuItem>
                                      ))}
                                    </Select>
                                  </FormControl>
                                </Grid>
                                <Grid item xs={12}>
                                  <TextField
                                    fullWidth
                                    label="Expense Description"
                                    variant="outlined"
                                    value={expense.description}
                                    onChange={(e) => updateExpense(expense.id, 'description', e.target.value)}
                                    placeholder="Detailed description of the expense"
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <TextField
                                    fullWidth
                                    type="number"
                                    label="Amount"
                                    variant="outlined"
                                    value={expense.amount}
                                    onChange={(e) => updateExpense(expense.id, 'amount', e.target.value)}
                                    placeholder="0.00"
                                    InputProps={{
                                      startAdornment: <Typography sx={{ mr: 1 }}>₹</Typography>
                                    }}
                                  />
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                                    <input
                                      accept="image/*,.pdf"
                                      style={{ display: 'none' }}
                                      id={`receipt-upload-${expense.id}`}
                                      type="file"
                                      onChange={(e) => handleFileUpload(expense.id, e)}
                                    />
                                    <label htmlFor={`receipt-upload-${expense.id}`}>
                                      <Button
                                        variant="outlined"
                                        component="span"
                                        startIcon={<Upload />}
                                        sx={{ mr: 2 }}
                                      >
                                        Upload Receipt
                                      </Button>
                                    </label>
                                    {expense.receiptName && (
                                      <Chip
                                        icon={<CheckCircle />}
                                        label={expense.receiptName}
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
                      
                      {/* Total Amount */}
                      <Grid item xs={12}>
                        <Card variant="outlined" sx={{ backgroundColor: '#e8f5e8', mt: 2 }}>
                          <CardContent>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                              <Typography variant="h6" color="success.main">
                                Total Amount
                              </Typography>
                              <Typography variant="h4" color="success.main" fontWeight="bold">
                                ₹{totalAmount.toFixed(2)}
                              </Typography>
                            </Box>
                          </CardContent>
                        </Card>
                      </Grid>
                    </>
                  )}

                  {/* Additional Information */}
                  <Grid item xs={12}>
                    <Typography variant="h6" gutterBottom sx={{ color: '#1976d2', borderBottom: '2px solid #1976d2', pb: 1, mt: 2 }}>
                      Additional Information
                    </Typography>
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
                          placeholder="Any additional information or special circumstances related to these expenses"
                        />
                      )}
                    </Field>
                  </Grid>
                  
                  <Grid item xs={12}>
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
                          label="I confirm that all expenses are business-related and have been discussed with my manager"
                        />
                      )}
                    </Field>
                    {touched.managerApproval && errors.managerApproval && (
                      <Typography variant="body2" color="error" sx={{ mt: 1 }}>
                        {errors.managerApproval}
                      </Typography>
                    )}
                  </Grid>

                  {/* Summary */}
                  {expenses.length > 0 && (
                    <Grid item xs={12}>
                      <Card variant="outlined" sx={{ backgroundColor: '#f8f9fa', mt: 3 }}>
                        <CardContent>
                          <Typography variant="h6" gutterBottom>
                            Expense Summary
                          </Typography>
                          <TableContainer>
                            <Table size="small">
                              <TableHead>
                                <TableRow>
                                  <TableCell>Date</TableCell>
                                  <TableCell>Category</TableCell>
                                  <TableCell>Description</TableCell>
                                  <TableCell align="right">Amount</TableCell>
                                  <TableCell>Receipt</TableCell>
                                </TableRow>
                              </TableHead>
                              <TableBody>
                                {expenses.map((expense, index) => (
                                  <TableRow key={expense.id}>
                                    <TableCell>{expense.date}</TableCell>
                                    <TableCell>{expense.category}</TableCell>
                                    <TableCell>{expense.description}</TableCell>
                                    <TableCell align="right">₹{expense.amount || '0.00'}</TableCell>
                                    <TableCell>
                                      {expense.receiptName ? (
                                        <Chip
                                          icon={<CheckCircle />}
                                          label="Uploaded"
                                          color="success"
                                          size="small"
                                        />
                                      ) : (
                                        <Chip
                                          label="Pending"
                                          color="warning"
                                          size="small"
                                        />
                                      )}
                                    </TableCell>
                                  </TableRow>
                                ))}
                                <TableRow sx={{ backgroundColor: '#e8f5e8' }}>
                                  <TableCell colSpan={3}>
                                    <Typography variant="subtitle1" fontWeight="bold">
                                      Total
                                    </Typography>
                                  </TableCell>
                                  <TableCell align="right">
                                    <Typography variant="subtitle1" fontWeight="bold">
                                      ₹{totalAmount.toFixed(2)}
                                    </Typography>
                                  </TableCell>
                                  <TableCell />
                                </TableRow>
                              </TableBody>
                            </Table>
                          </TableContainer>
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
                    disabled={isSubmitting || expenses.length === 0 || !values.managerApproval}
                    startIcon={<Save />}
                    sx={{
                      py: 1.5,
                      px: 4,
                      fontSize: '1.1rem',
                      fontWeight: 'bold',
                      borderRadius: 2
                    }}
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Expense Reimbursement'}
                  </Button>
                </Box>
                
                {(expenses.length === 0 || !values.managerApproval) && (
                  <Box sx={{ textAlign: 'center', mt: 2 }}>
                    <Typography variant="body2" color="error">
                      {expenses.length === 0 
                        ? 'Please add at least one expense before submitting'
                        : 'Please confirm manager approval before submitting'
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

export default ExpenseReimbursementForm; 