import React, { useState } from 'react';
import { Grid, Typography, Box, Alert, IconButton, Drawer, useMediaQuery, useTheme, Paper } from '@mui/material';
import { FilterList as FilterListIcon, Close as CloseIcon } from '@mui/icons-material';
import { useProducts } from '../../api/queries';
import { useProductFilter } from '../../hooks/useProductFilter';
import ProductCard from './ProductCard';
import ProductFilters from './ProductFilters';
import { withLoading, withErrorBoundary } from '../../hoc/withHOC';

const SIDEBAR_WIDTH = 235;

// Demonstrating lists, keys, and composition
const ProductList = ({ isLoading }) => {
  const { data: products = [], error } = useProducts();
  const { filteredProducts, productsCount, hasFilters } = useProductFilter(products);
  const [mobileOpen, setMobileOpen] = useState(false);
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down('md'));

  const handleDrawerToggle = () => {
    setMobileOpen(!mobileOpen);
  };

  // Error handling
  if (error) {
    return (
      <Box p={3}>
        <Alert severity="error">
          Failed to load products. Please try again later.
        </Alert>
      </Box>
    );
  }

  const filterContent = (
    <Box sx={{ p: 3, height: '100%' }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
        {isMobile && (
          <IconButton onClick={handleDrawerToggle} sx={{ ml: 'auto' }}>
            <CloseIcon />
          </IconButton>
        )}
      </Box>
      <ProductFilters />
    </Box>
  );

  return (
    <Box sx={{ display: 'flex', minHeight: '100vh' }}>
      {/* Desktop Sidebar */}
      {!isMobile && (
        <Paper
          elevation={2}
          sx={{
            width: SIDEBAR_WIDTH,
            flexShrink: 0,
            position: 'sticky',
            top: 64,
            height: 'calc(100vh - 64px)',
            overflowY: 'auto',
            borderRadius: 0,
          }}
        >
          {filterContent}
        </Paper>
      )}

      {/* Mobile Drawer */}
      {isMobile && (
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile
          }}
          sx={{
            '& .MuiDrawer-paper': { width: SIDEBAR_WIDTH },
          }}
        >
          {filterContent}
        </Drawer>
      )}

      {/* Main Content */}
      <Box sx={{ flexGrow: 1, p: 3 }}>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 3 }}>
          {isMobile && (
            <IconButton
              color="primary"
              onClick={handleDrawerToggle}
              sx={{
                border: 1,
                borderColor: 'divider',
                borderRadius: 1,
              }}
            >
              <FilterListIcon />
            </IconButton>
          )}
          <Typography variant="h4">
            Products
          </Typography>
        </Box>

        {/* Conditional rendering */}
        {hasFilters && (
          <Typography variant="body1" sx={{ mb: 2 }}>
            Showing {productsCount} of {products.length} products
          </Typography>
        )}

        {/* List rendering with keys */}
        {filteredProducts.length === 0 ? (
          <Alert severity="info">
            No products found. Try adjusting your filters.
          </Alert>
        ) : (
          <Grid container spacing={3}>
            {filteredProducts.map((product) => (
              <Grid item size={{ xs: 12, sm: 6, md: 3, lg: 3 }} key={product.id}>
                <ProductCard product={product} />
              </Grid>
            ))}
          </Grid>
        )}
      </Box>
    </Box>
  );
};

// Apply HOC for loading state
export default withErrorBoundary(withLoading(ProductList));
