import { describe, it, expect } from 'vitest';
import cartReducer, {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '../store/slices/cartSlice';

describe('Cart Slice', () => {
  const initialState = {
    items: [],
    totalQuantity: 0,
    totalAmount: 0,
  };

  it('should return initial state', () => {
    expect(cartReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  it('should handle addToCart for new product', () => {
    const product = {
      id: 1,
      title: 'Test Product',
      price: 100,
      image: 'test.jpg',
    };

    const state = cartReducer(initialState, addToCart(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(1);
    expect(state.items[0].totalPrice).toBe(100);
    expect(state.totalQuantity).toBe(1);
  });

  it('should handle addToCart for existing product', () => {
    const product = {
      id: 1,
      title: 'Test Product',
      price: 100,
      image: 'test.jpg',
    };

    let state = cartReducer(initialState, addToCart(product));
    state = cartReducer(state, addToCart(product));

    expect(state.items).toHaveLength(1);
    expect(state.items[0].quantity).toBe(2);
    expect(state.items[0].totalPrice).toBe(200);
    expect(state.totalQuantity).toBe(2);
  });

  it('should handle removeFromCart', () => {
    const product = {
      id: 1,
      title: 'Test Product',
      price: 100,
      image: 'test.jpg',
    };

    let state = cartReducer(initialState, addToCart(product));
    state = cartReducer(state, removeFromCart(1));

    expect(state.items).toHaveLength(0);
    expect(state.totalQuantity).toBe(0);
    expect(state.totalAmount).toBe(0);
  });

  it('should handle increaseQuantity', () => {
    const product = {
      id: 1,
      title: 'Test Product',
      price: 100,
      image: 'test.jpg',
    };

    let state = cartReducer(initialState, addToCart(product));
    state = cartReducer(state, increaseQuantity(1));

    expect(state.items[0].quantity).toBe(2);
    expect(state.items[0].totalPrice).toBe(200);
    expect(state.totalQuantity).toBe(2);
  });

  it('should handle decreaseQuantity', () => {
    const product = {
      id: 1,
      title: 'Test Product',
      price: 100,
      image: 'test.jpg',
    };

    let state = cartReducer(initialState, addToCart(product));
    state = cartReducer(state, addToCart(product));
    state = cartReducer(state, decreaseQuantity(1));

    expect(state.items[0].quantity).toBe(1);
    expect(state.items[0].totalPrice).toBe(100);
    expect(state.totalQuantity).toBe(1);
  });

  it('should not decrease quantity below 1', () => {
    const product = {
      id: 1,
      title: 'Test Product',
      price: 100,
      image: 'test.jpg',
    };

    let state = cartReducer(initialState, addToCart(product));
    state = cartReducer(state, decreaseQuantity(1));

    expect(state.items[0].quantity).toBe(1);
  });

  it('should handle clearCart', () => {
    const product1 = { id: 1, title: 'Product 1', price: 100, image: 'test1.jpg' };
    const product2 = { id: 2, title: 'Product 2', price: 200, image: 'test2.jpg' };

    let state = cartReducer(initialState, addToCart(product1));
    state = cartReducer(state, addToCart(product2));
    state = cartReducer(state, clearCart());

    expect(state.items).toHaveLength(0);
    expect(state.totalQuantity).toBe(0);
    expect(state.totalAmount).toBe(0);
  });
});
