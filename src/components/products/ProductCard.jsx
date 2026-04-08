import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  CardContent,
  CardActions,
  Typography,
  Button,
  Chip,
  Rating,
} from '@mui/material';
import {
  AddShoppingCart as AddCartIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import {
  StyledCard,
  ProductImage,
  PriceTag,
  StyledButton,
} from '../styles/StyledComponents';
import { useCart } from '../../hooks/useCart';

// Demonstrating composition, props, conditional rendering
const ProductCard = ({ product }) => {
  const navigate = useNavigate();
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(product.id);

  // Event handlers
  const handleAddToCart = (e) => {
    e.stopPropagation();
    addToCart(product);
  };

  const handleViewDetails = () => {
    navigate(`/product/${product.id}`);
  };

  // Conditional rendering
  if (!product) return null;

  return (
    <StyledCard data-testid="product-card">
      <ProductImage
        src={product.image}
        alt={product.title}
        onClick={handleViewDetails}
        style={{ cursor: 'pointer' }}
      />
      <CardContent sx={{ flexGrow: 1 }}>
        <Chip
          label={product.category}
          size="small"
          sx={{ mb: 1 }}
          color="primary"
          variant="outlined"
        />
        <Typography
          gutterBottom
          variant="h6"
          component="h2"
          sx={{
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitLineClamp: '2',
            WebkitBoxOrient: 'vertical',
            height: '2.4em',
            lineHeight: '1.2em',
            fontSize: '1rem',
            wordBreak: 'break-word',
            mb: 1,
          }}
        >
          {product.title}
        </Typography>
        <Rating
          value={product.rating?.rate || 0}
          precision={0.1}
          readOnly
          size="small"
        />
        <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
          {product.rating?.count || 0} reviews
        </Typography>
        <PriceTag>${product.price.toFixed(2)}</PriceTag>
      </CardContent>
      <CardActions sx={{ p: 2, pt: 0, flexDirection: 'column', gap: 1 }}>
        <Button
          fullWidth
          variant="outlined"
          onClick={handleViewDetails}
        >
          View Details
        </Button>
        <StyledButton
          fullWidth
          variant="contained"
          startIcon={inCart ? <CheckIcon /> : <AddCartIcon />}
          onClick={handleAddToCart}
          disabled={inCart}
          color={inCart ? 'success' : 'primary'}
        >
          {inCart ? 'In Cart' : 'Add to Cart'}
        </StyledButton>
      </CardActions>
    </StyledCard>
  );
};

export default ProductCard;
