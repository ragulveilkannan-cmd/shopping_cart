import React from 'react';
import { CircularProgress, Box } from '@mui/material';

// Higher-Order Component demonstrating loading state
export const withLoading = (WrappedComponent) => {
  return function WithLoadingComponent({ isLoading, ...props }) {
    if (isLoading) {
      return (
        <Box
          display="flex"
          justifyContent="center"
          alignItems="center"
          minHeight="400px"
        >
          <CircularProgress />
        </Box>
      );
    }

    return <WrappedComponent {...props} />;
  };
};

// Higher-Order Component demonstrating error boundary
export const withErrorBoundary = (WrappedComponent) => {
  return class WithErrorBoundary extends React.Component {
    constructor(props) {
      super(props);
      this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
      return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
      console.error('Error caught by boundary:', error, errorInfo);
    }

    render() {
      if (this.state.hasError) {
        return (
          <Box p={3} textAlign="center">
            <h2>Something went wrong</h2>
            <p>{this.state.error?.message}</p>
          </Box>
        );
      }

      return <WrappedComponent {...this.props} />;
    }
  };
};

// HOC for authentication (demonstration)
export const withAuth = (WrappedComponent) => {
  return function WithAuthComponent(props) {
    // In a real app, check authentication here
    const isAuthenticated = true;

    if (!isAuthenticated) {
      return <div>Please log in to continue</div>;
    }

    return <WrappedComponent {...props} />;
  };
};

// HOC for analytics tracking
export const withAnalytics = (WrappedComponent, eventName) => {
  return function WithAnalyticsComponent(props) {
    React.useEffect(() => {
      console.log(`Analytics: Component ${eventName} mounted`);
    }, []);

    return <WrappedComponent {...props} />;
  };
};
