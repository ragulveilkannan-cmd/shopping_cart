import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Paper,
  Divider,
  Button,
  Grid,
  Card,
  CardContent,
  Alert,
} from '@mui/material';
import {
  CheckCircle as CheckIcon,
  Home as HomeIcon,
} from '@mui/icons-material';

const OrderConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { orderData, paymentData } = location.state || {};

  // Redirect if no order data
  if (!orderData || !paymentData) {
    navigate('/');
    return null;
  }

  const { items, totalAmount, orderNumber, orderDate } = orderData;

  const handleBackToHome = () => {
    navigate('/');
  };

  return (
    <Box sx={{ p: 3, maxWidth: 1000, margin: '0 auto' }}>
      <Paper sx={{ p: 4 }}>
        {/* Success Header */}
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <CheckIcon sx={{ fontSize: 80, color: 'success.main', mb: 2 }} />
          <Typography variant="h4" gutterBottom color="success.main">
            Order Confirmed!
          </Typography>
          <Typography variant="body1" color="text.secondary">
            Thank you for your purchase. Your order has been successfully placed.
          </Typography>
        </Box>

        <Alert severity="success" sx={{ mb: 3 }}>
          Order Number: <strong>#{orderNumber}</strong> | Date: {orderDate}
        </Alert>

        <Divider sx={{ my: 3 }} />

        {/* Order Items */}
        <Typography variant="h6" gutterBottom>
          Order Items
        </Typography>
        <Box sx={{ mb: 3 }}>
          {items.map((item) => (
            <Card key={item.id} sx={{ mb: 2 }}>
              <CardContent>
                <Grid container spacing={2} alignItems="center">
                  <Grid item xs={12} sm={2}>
                    <img
                      src={item.image}
                      alt={item.title}
                      style={{
                        width: '100%',
                        maxWidth: 80,
                        height: 80,
                        objectFit: 'contain',
                      }}
                    />
                  </Grid>
                  <Grid item xs={12} sm={6}>
                    <Typography variant="subtitle1" fontWeight="bold">
                      {item.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      ${item.price.toFixed(2)} each
                    </Typography>
                  </Grid>
                  <Grid item xs={6} sm={2}>
                    <Typography variant="body2" color="text.secondary">
                      Quantity
                    </Typography>
                    <Typography variant="h6">{item.quantity}</Typography>
                  </Grid>
                  <Grid item xs={6} sm={2} sx={{ textAlign: 'right' }}>
                    <Typography variant="body2" color="text.secondary">
                      Subtotal
                    </Typography>
                    <Typography variant="h6" color="primary">
                      ${item.totalPrice.toFixed(2)}
                    </Typography>
                  </Grid>
                </Grid>
              </CardContent>
            </Card>
          ))}
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Payment Details */}
        <Typography variant="h6" gutterBottom>
          Payment & Shipping Details
        </Typography>
        <Grid container spacing={3} sx={{ mb: 3 }}>
          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Shipping Address
              </Typography>
              <Typography variant="body1">
                {paymentData.firstName} {paymentData.lastName}
              </Typography>
              <Typography variant="body2">{paymentData.address}</Typography>
              <Typography variant="body2">
                {paymentData.city}, {paymentData.zipCode}
              </Typography>
              <Typography variant="body2" sx={{ mt: 1 }}>
                Email: {paymentData.email}
              </Typography>
            </Paper>
          </Grid>

          <Grid item xs={12} md={6}>
            <Paper sx={{ p: 2, bgcolor: 'grey.50' }}>
              <Typography variant="subtitle2" color="text.secondary" gutterBottom>
                Payment Method
              </Typography>
              <Typography variant="body1">Credit Card</Typography>
              <Typography variant="body2">
                **** **** **** {paymentData.cardNumber.slice(-4)}
              </Typography>
              <Typography variant="body2">
                Expires: {paymentData.expiryDate}
              </Typography>
            </Paper>
          </Grid>
        </Grid>

        <Divider sx={{ my: 3 }} />

        {/* Order Summary */}
        <Box sx={{ display: 'flex', justifyContent: 'flex-end', mb: 3 }}>
          <Box sx={{ minWidth: 300 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Subtotal:</Typography>
              <Typography>${totalAmount.toFixed(2)}</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Shipping:</Typography>
              <Typography color="success.main">FREE</Typography>
            </Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
              <Typography>Tax:</Typography>
              <Typography>${(totalAmount * 0.1).toFixed(2)}</Typography>
            </Box>
            <Divider sx={{ my: 1 }} />
            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
              <Typography variant="h6">Total Paid:</Typography>
              <Typography variant="h6" color="primary">
                ${(totalAmount * 1.1).toFixed(2)}
              </Typography>
            </Box>
          </Box>
        </Box>

        {/* Action Buttons */}
        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', mt: 4 }}>
          <Button
            variant="contained"
            size="large"
            startIcon={<HomeIcon />}
            onClick={handleBackToHome}
          >
            Back to Home
          </Button>
        </Box>
      </Paper>
    </Box>
  );
};

export default OrderConfirmation;
