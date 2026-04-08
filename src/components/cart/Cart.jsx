import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Paper,
  Divider,
  Alert,
} from '@mui/material';
import {
  ShoppingCart as CartIcon,
  DeleteSweep as ClearIcon,
  ArrowBack as BackIcon,
} from '@mui/icons-material';
import { useCart } from '../../hooks/useCart';
import { CartContainer } from '../styles/StyledComponents';
import CartItemCard from './CartItemCard';

// Demonstrating conditional rendering and component composition
const Cart = () => {
  const navigate = useNavigate();
  const {
    cartItems,
    cartItemsCount,
    cartTotal,
    increaseQuantity,
    decreaseQuantity,
    removeFromCart,
    clearCart,
  } = useCart();

  const handleClearCart = () => {
    if (window.confirm('Are you sure you want to empty your cart?')) {
      clearCart();
    }
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  // Conditional rendering - empty cart
  if (cartItems.length === 0) {
    return (
      <CartContainer>
        <Paper sx={{ p: 4, textAlign: 'center' }}>
          <CartIcon sx={{ fontSize: 80, color: 'text.secondary', mb: 2 }} />
          <Typography variant="h5" gutterBottom>
            Your cart is empty
          </Typography>
          <Typography variant="body1" color="text.secondary" paragraph>
            Start adding some products!
          </Typography>
          <Button
            variant="contained"
            startIcon={<BackIcon />}
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </Button>
        </Paper>
      </CartContainer>
    );
  }

  return (
    <CartContainer>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h4">
          Shopping Cart ({cartItemsCount} items)
        </Typography>
        <Button
          variant="outlined"
          color="error"
          startIcon={<ClearIcon />}
          onClick={handleClearCart}
        >
          Empty Cart
        </Button>
      </Box>

      <Box sx={{ display: 'flex', gap: 3, flexDirection: { xs: 'column', md: 'row' } }}>
        <Box sx={{ flex: 1 }}>
          {/* List rendering with keys */}
          {cartItems.map((item) => (
            <CartItemCard
              key={item.id}
              item={item}
              onIncrease={increaseQuantity}
              onDecrease={decreaseQuantity}
              onRemove={removeFromCart}
            />
          ))}
        </Box>

        <Paper sx={{ p: 3, height: 'fit-content', minWidth: 300 }}>
          <Typography variant="h5" gutterBottom>
            Order Summary
          </Typography>
          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography>Items ({cartItemsCount}):</Typography>
            <Typography>${cartTotal}</Typography>
          </Box>
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
            <Typography>Shipping:</Typography>
            <Typography color="success.main">FREE</Typography>
          </Box>
          
          <Divider sx={{ my: 2 }} />
          
          <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
            <Typography variant="h6">Total:</Typography>
            <Typography variant="h6" color="primary" data-testid="cart-total">
              ${cartTotal}
            </Typography>
          </Box>

          <Button
            fullWidth
            variant="contained"
            size="large"
            sx={{ mb: 2 }}
            onClick={() => navigate('/checkout')}
          >
            Proceed to Checkout
          </Button>
          
          <Button
            fullWidth
            variant="outlined"
            startIcon={<BackIcon />}
            onClick={handleContinueShopping}
          >
            Continue Shopping
          </Button>
        </Paper>
      </Box>
    </CartContainer>
  );
};

export default Cart;
