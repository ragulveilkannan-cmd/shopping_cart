import React from 'react';
import {
  Box,
  Typography,
  IconButton,
  Button,
  Divider,
} from '@mui/material';
import {
  Add as AddIcon,
  Remove as RemoveIcon,
  Delete as DeleteIcon,
} from '@mui/icons-material';
import {
  CartItem,
  CartItemImage,
  QuantityControl,
} from '../styles/StyledComponents';

// Demonstrating props and event handlers
const CartItemCard = ({
  item,
  onIncrease,
  onDecrease,
  onRemove,
}) => {
  return (
    <CartItem>
      <CartItemImage src={item.image} alt={item.title} />
      
      <Box sx={{ flex: 1 }}>
        <Typography variant="h6" gutterBottom>
          {item.title}
        </Typography>
        <Typography variant="body2" color="text.secondary" gutterBottom>
          ${item.price.toFixed(2)} each
        </Typography>
        
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mt: 2 }}>
          <QuantityControl>
            <IconButton
              size="small"
              onClick={() => onDecrease(item.id)}
              color="primary"
              disabled={item.quantity <= 1}
              data-testid="decrease-quantity"
            >
              <RemoveIcon />
            </IconButton>
            <Typography variant="h6" sx={{ minWidth: 30, textAlign: 'center' }}>
              {item.quantity}
            </Typography>
            <IconButton
              size="small"
              onClick={() => onIncrease(item.id)}
              color="primary"
              data-testid="increase-quantity"
            >
              <AddIcon />
            </IconButton>
          </QuantityControl>
          
          <Typography variant="h6" sx={{ ml: 'auto' }}>
            ${item.totalPrice.toFixed(2)}
          </Typography>
        </Box>
      </Box>

      <IconButton
        onClick={() => onRemove(item.id)}
        color="error"
        sx={{ alignSelf: 'flex-start' }}
        data-testid="remove-from-cart"
      >
        <DeleteIcon />
      </IconButton>
    </CartItem>
  );
};

export default CartItemCard;
