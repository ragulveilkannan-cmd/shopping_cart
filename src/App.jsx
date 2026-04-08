import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ThemeProvider as MuiThemeProvider, createTheme } from '@mui/material/styles';
import { ThemeProvider as StyledThemeProvider } from 'styled-components';
import { CssBaseline, Box, Container } from '@mui/material';
import { store } from './store/store';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Header from './components/layout/Header';
import ProductList from './components/products/ProductList';
import ProductDetail from './components/products/ProductDetail';
import Cart from './components/cart/Cart';
import CheckoutForm from './components/forms/CheckoutForm';
import ContactForm from './components/forms/ContactForm';
import OrderConfirmation from './components/orders/OrderConfirmation';
import './App.css';

// Create React Query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false,
      retry: 1,
      staleTime: 5 * 60 * 1000,
    },
  },
});

// App content with theme
const AppContent = () => {
  const { theme: appTheme } = useTheme();

  // Create MUI theme based on context
  const muiTheme = React.useMemo(
    () =>
      createTheme({
        palette: {
          mode: appTheme.mode,
          primary: {
            main: appTheme.primaryColor,
          },
        },
      }),
    [appTheme]
  );

  return (
    <MuiThemeProvider theme={muiTheme}>
      <StyledThemeProvider theme={appTheme}>
        <CssBaseline />
        <Router>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            <Header />
            <Box component="main" sx={{ flex: 1, bgcolor: 'background.default' }}>
              <Container maxWidth="xl">
                <Routes>
                  <Route
                    path="/"
                    element={<ProductList isLoading={false} />}
                  />
                  <Route
                    path="/product/:id"
                    element={<ProductDetail isLoading={false} />}
                  />
                  <Route path="/cart" element={<Cart />} />
                  <Route path="/checkout" element={<CheckoutForm />} />
                  <Route path="/order-confirmation" element={<OrderConfirmation />} />
                  <Route path="/contact" element={<ContactForm />} />
                </Routes>
              </Container>
            </Box>
          </Box>
        </Router>
      </StyledThemeProvider>
    </MuiThemeProvider>
  );
};

// Main App component
function App() {
  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>
        <ThemeProvider>
          <AppContent />
        </ThemeProvider>
      </QueryClientProvider>
    </Provider>
  );
}

export default App;
