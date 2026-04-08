import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  AppBar,
  Toolbar,
  Typography,
  IconButton,
  Badge,
  Box,
  Button,
  Container,
} from '@mui/material';
import {
  ShoppingCart as CartIcon,
  Store as StoreIcon,
  Brightness4 as DarkIcon,
  Brightness7 as LightIcon,
} from '@mui/icons-material';
import { useCart } from '../../hooks/useCart';
import { useTheme } from '../../context/ThemeContext';

// Demonstrating component composition and event handling
const Header = () => {
  const navigate = useNavigate();
  const { cartItemsCount } = useCart();
  const { theme, toggleTheme } = useTheme();

  const handleCartClick = () => {
    navigate('/cart');
  };

  const handleHomeClick = () => {
    navigate('/');
  };

  return (
    <AppBar position="sticky">
      <Container maxWidth="xl">
        <Toolbar disableGutters>
          <IconButton
            edge="start"
            color="inherit"
            onClick={handleHomeClick}
            sx={{ mr: 2 }}
          >
            <StoreIcon />
          </IconButton>
          
          <Typography
            variant="h6"
            component="div"
            sx={{ flexGrow: 1, cursor: 'pointer' }}
            onClick={handleHomeClick}
          >
            Shopping Cart Demo
          </Typography>

          <Box sx={{ display: 'flex', gap: 1 }}>
            <IconButton
              color="inherit"
              onClick={toggleTheme}
              title="Toggle theme"
            >
              {theme.mode === 'light' ? <DarkIcon /> : <LightIcon />}
            </IconButton>

            <IconButton
              color="inherit"
              onClick={handleCartClick}
              title="View cart"
              data-testid="cart-icon"
            >
              <Badge badgeContent={cartItemsCount} color="error" data-testid="cart-badge">
                <CartIcon />
              </Badge>
            </IconButton>
          </Box>
        </Toolbar>
      </Container>
    </AppBar>
  );
};

export default Header;
