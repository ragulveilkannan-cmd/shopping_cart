import React, { useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import {
  Box,
  Typography,
  Button,
  Grid,
  Chip,
  Rating,
  Divider,
  Paper,
  Alert,
} from '@mui/material';
import {
  AddShoppingCart as AddCartIcon,
  ArrowBack as BackIcon,
  CheckCircle as CheckIcon,
} from '@mui/icons-material';
import { useProduct } from '../../api/queries';
import { useCart } from '../../hooks/useCart';
import { withLoading, withErrorBoundary } from '../../hoc/withHOC';

// Demonstrating useRef for DOM manipulation
const ProductDetail = ({ isLoading }) => {
  const { id } = useParams();
  const navigate = useNavigate();
  const imageRef = useRef(null);
  const { data: product, error } = useProduct(id);
  const { addToCart, isInCart } = useCart();
  const inCart = isInCart(Number(id));

  // useEffect for side effects
  useEffect(() => {
    if (imageRef.current) {
      imageRef.current.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, [product]);

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
    }
  };

  const handleBack = () => {
    navigate('/');
  };

  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error">Failed to load product details.</Alert>
      </Box>
    );
  }

  if (!product) return null;

  return (
    <Box sx={{ p: 3, maxWidth: 1200, margin: '0 auto' }}>
      <Button
        startIcon={<BackIcon />}
        onClick={handleBack}
        sx={{ mb: 3 }}
      >
        Back to Products
      </Button>

      <Paper elevation={2} sx={{ p: 4 }}>
        <Grid container spacing={4}>
          <Grid item xs={12} md={6}>
            <Box
              ref={imageRef}
              sx={{
                width: '100%',
                height: 400,
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                bgcolor: 'white',
                borderRadius: 2,
              }}
            >
              <img
                src={product.image}
                alt={product.title}
                style={{
                  maxWidth: '100%',
                  maxHeight: '100%',
                  objectFit: 'contain',
                }}
              />
            </Box>
          </Grid>

          <Grid item xs={12} md={6}>
            <Chip
              label={product.category}
              color="primary"
              sx={{ mb: 2 }}
            />
            <Typography variant="h4" gutterBottom>
              {product.title}
            </Typography>

            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 2 }}>
              <Rating
                value={product.rating?.rate || 0}
                precision={0.1}
                readOnly
              />
              <Typography variant="body2" color="text.secondary">
                ({product.rating?.count || 0} reviews)
              </Typography>
            </Box>

            <Typography
              variant="h3"
              color="primary"
              sx={{ mb: 3, fontWeight: 'bold' }}
            >
              ${product.price.toFixed(2)}
            </Typography>

            <Divider sx={{ mb: 3 }} />

            <Typography variant="h6" gutterBottom>
              Description
            </Typography>
            <Typography
              variant="body1"
              paragraph
              sx={{ mb: 4, lineHeight: 1.8 }}
            >
              {product.description}
            </Typography>

            <Button
              variant="contained"
              size="large"
              startIcon={inCart ? <CheckIcon /> : <AddCartIcon />}
              onClick={handleAddToCart}
              disabled={inCart}
              color={inCart ? 'success' : 'primary'}
              fullWidth
              sx={{ py: 1.5 }}
            >
              {inCart ? 'Already in Cart' : 'Add to Cart'}
            </Button>
          </Grid>
        </Grid>
      </Paper>
    </Box>
  );
};

export default withErrorBoundary(withLoading(ProductDetail));
