import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useForm, Controller } from 'react-hook-form';
import {
  TextField,
  Button,
  Box,
  Typography,
  Paper,
  Grid,
  Alert,
  Divider,
} from '@mui/material';
import { useCart } from '../../hooks/useCart';

// Demonstrating React Hook Form
const CheckoutForm = ({ onSubmit }) => {
  const navigate = useNavigate();
  const { cartItems, cartTotal, clearCart } = useCart();
  const {
    control,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      address: '',
      city: '',
      zipCode: '',
      cardNumber: '',
      expiryDate: '',
      cvv: '',
    },
  });

  const onFormSubmit = (data) => {
    // Prepare order data
    const orderData = {
      items: [...cartItems],
      totalAmount: parseFloat(cartTotal),
      orderNumber: Math.floor(Math.random() * 1000000).toString().padStart(6, '0'),
      orderDate: new Date().toLocaleString(),
    };

    // Clear the cart
    clearCart();

    // Navigate to order confirmation with order details
    navigate('/order-confirmation', {
      state: {
        orderData,
        paymentData: data,
      },
    });

    // Call optional callback
    onSubmit?.(data);
    reset();
  };

  // Redirect if cart is empty
  if (cartItems.length === 0) {
    return (
      <Paper sx={{ p: 4, maxWidth: 800, margin: '0 auto', textAlign: 'center' }}>
        <Typography variant="h5" gutterBottom>
          Your cart is empty
        </Typography>
        <Typography variant="body1" color="text.secondary" paragraph>
          Please add items to your cart before checking out.
        </Typography>
        <Button variant="contained" onClick={() => navigate('/')}>
          Continue Shopping
        </Button>
      </Paper>
    );
  }

  return (
    <Paper sx={{ p: 4, maxWidth: 800, margin: '0 auto' }}>
      <Typography variant="h5" gutterBottom>
        Checkout Form
      </Typography>

      <Alert severity="info" sx={{ mb: 3 }}>
        Total Amount: ${cartTotal} | Items: {cartItems.length}
      </Alert>

      <form onSubmit={handleSubmit(onFormSubmit)}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={6}>
            <Controller
              name="firstName"
              control={control}
              rules={{ required: 'First name is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="First Name"
                  fullWidth
                  error={!!errors.firstName}
                  helperText={errors.firstName?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name="lastName"
              control={control}
              rules={{ required: 'Last name is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Last Name"
                  fullWidth
                  error={!!errors.lastName}
                  helperText={errors.lastName?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Controller
              name="email"
              control={control}
              rules={{
                required: 'Email is required',
                pattern: {
                  value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                  message: 'Invalid email address',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  type="email"
                  fullWidth
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Controller
              name="address"
              control={control}
              rules={{ required: 'Address is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Address"
                  fullWidth
                  error={!!errors.address}
                  helperText={errors.address?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name="city"
              control={control}
              rules={{ required: 'City is required' }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="City"
                  fullWidth
                  error={!!errors.city}
                  helperText={errors.city?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name="zipCode"
              control={control}
              rules={{
                required: 'ZIP code is required',
                pattern: {
                  value: /^\d{6}$/,
                  message: 'Invalid ZIP code',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="ZIP Code"
                  fullWidth
                  error={!!errors.zipCode}
                  helperText={errors.zipCode?.message}
                />
              )}
            />
          </Grid>
          </Grid>

          <Grid item xs={12}>
            <Divider sx={{ my: 3 }} />
          </Grid>

          <Grid item xs={12}>
            <Typography variant="h6" gutterBottom>
              Payment Information
            </Typography>
          </Grid>
          <Grid container spacing={3}>
          <Grid item xs={12}>
            <Controller
              name="cardNumber"
              control={control}
              rules={{
                required: 'Card number is required',
                pattern: {
                  value: /^\d{16}$/,
                  message: 'Card number must be 16 digits',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Card Number"
                  fullWidth
                  error={!!errors.cardNumber}
                  helperText={errors.cardNumber?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name="expiryDate"
              control={control}
              rules={{
                required: 'Expiry date is required',
                pattern: {
                  value: /^(0[1-9]|1[0-2])\/\d{2}$/,
                  message: 'Format: MM/YY',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Expiry Date (MM/YY)"
                  fullWidth
                  error={!!errors.expiryDate}
                  helperText={errors.expiryDate?.message}
                  placeholder="MM/YY"
                />
              )}
            />
          </Grid>

          <Grid item xs={12} sm={6}>
            <Controller
              name="cvv"
              control={control}
              rules={{
                required: 'CVV is required',
                pattern: {
                  value: /^\d{3,4}$/,
                  message: 'CVV must be 3 or 4 digits',
                },
              }}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="CVV"
                  fullWidth
                  error={!!errors.cvv}
                  helperText={errors.cvv?.message}
                />
              )}
            />
          </Grid>

          <Grid item xs={12}>
            <Button
              type="submit"
              variant="contained"
              size="large"
              fullWidth
            >
              Complete Order
            </Button>
          </Grid>
        </Grid>
      </form>
    </Paper>
  );
};

export default CheckoutForm;
