import { describe, it, expect } from 'vitest';
import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useCart } from '../hooks/useCart';
import cartReducer from '../store/slices/cartSlice';

// Create a wrapper with Redux Provider
const createWrapper = (initialState = {}) => {
  const store = configureStore({
    reducer: {
      cart: cartReducer,
    },
    preloadedState: initialState,
  });

  return ({ children }) => <Provider store={store}>{children}</Provider>;
};

describe('useCart Hook', () => {
  it('should initialize with empty cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(),
    });

    expect(result.current.cartItems).toEqual([]);
    expect(result.current.cartItemsCount).toBe(0);
    expect(result.current.cartTotal).toBe('0.00');
  });

  it('should add product to cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(),
    });

    const mockProduct = {
      id: 1,
      title: 'Test Product',
      price: 50,
      image: 'test.jpg',
    };

    act(() => {
      result.current.addToCart(mockProduct);
    });

    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItemsCount).toBe(1);
    expect(result.current.cartItems[0].quantity).toBe(1);
  });

  it('should increase quantity for existing product', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(),
    });

    const mockProduct = {
      id: 1,
      title: 'Test Product',
      price: 50,
      image: 'test.jpg',
    };

    act(() => {
      result.current.addToCart(mockProduct);
      result.current.addToCart(mockProduct);
    });

    expect(result.current.cartItems).toHaveLength(1);
    expect(result.current.cartItemsCount).toBe(2);
    expect(result.current.cartItems[0].quantity).toBe(2);
  });

  it('should calculate total correctly', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(),
    });

    const mockProduct = {
      id: 1,
      title: 'Test Product',
      price: 50,
      image: 'test.jpg',
    };

    act(() => {
      result.current.addToCart(mockProduct);
      result.current.addToCart(mockProduct);
    });

    expect(result.current.cartTotal).toBe('100.00');
  });

  it('should remove product from cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(),
    });

    const mockProduct = {
      id: 1,
      title: 'Test Product',
      price: 50,
      image: 'test.jpg',
    };

    act(() => {
      result.current.addToCart(mockProduct);
    });

    expect(result.current.cartItems).toHaveLength(1);

    act(() => {
      result.current.removeFromCart(1);
    });

    expect(result.current.cartItems).toHaveLength(0);
  });

  it('should clear entire cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(),
    });

    const mockProducts = [
      { id: 1, title: 'Product 1', price: 50, image: 'test1.jpg' },
      { id: 2, title: 'Product 2', price: 75, image: 'test2.jpg' },
    ];

    act(() => {
      mockProducts.forEach((product) => result.current.addToCart(product));
    });

    expect(result.current.cartItems).toHaveLength(2);

    act(() => {
      result.current.clearCart();
    });

    expect(result.current.cartItems).toHaveLength(0);
    expect(result.current.cartTotal).toBe('0.00');
  });

  it('should check if product is in cart', () => {
    const { result } = renderHook(() => useCart(), {
      wrapper: createWrapper(),
    });

    const mockProduct = {
      id: 1,
      title: 'Test Product',
      price: 50,
      image: 'test.jpg',
    };

    expect(result.current.isInCart(1)).toBe(false);

    act(() => {
      result.current.addToCart(mockProduct);
    });

    expect(result.current.isInCart(1)).toBe(true);
  });
});
