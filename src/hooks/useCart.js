import { useDispatch, useSelector } from 'react-redux';
import { useCallback, useMemo } from 'react';
import {
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
  clearCart,
} from '../store/slices/cartSlice';

// Custom hook demonstrating useCallback and useMemo
export const useCart = () => {
  const dispatch = useDispatch();
  const cart = useSelector((state) => state.cart);

  // useCallback to memoize functions
  const handleAddToCart = useCallback(
    (product) => {
      dispatch(addToCart(product));
    },
    [dispatch]
  );

  const handleRemoveFromCart = useCallback(
    (id) => {
      dispatch(removeFromCart(id));
    },
    [dispatch]
  );

  const handleIncreaseQuantity = useCallback(
    (id) => {
      dispatch(increaseQuantity(id));
    },
    [dispatch]
  );

  const handleDecreaseQuantity = useCallback(
    (id) => {
      dispatch(decreaseQuantity(id));
    },
    [dispatch]
  );

  const handleClearCart = useCallback(() => {
    dispatch(clearCart());
  }, [dispatch]);

  // useMemo to compute derived values
  const cartItemsCount = useMemo(
    () => cart.items.reduce((count, item) => count + item.quantity, 0),
    [cart.items]
  );

  const cartTotal = useMemo(
    () =>
      cart.items.reduce((total, item) => total + item.totalPrice, 0).toFixed(2),
    [cart.items]
  );

  const isInCart = useCallback(
    (productId) => cart.items.some((item) => item.id === productId),
    [cart.items]
  );

  const getCartItem = useCallback(
    (productId) => cart.items.find((item) => item.id === productId),
    [cart.items]
  );

  return {
    cart,
    cartItems: cart.items,
    cartItemsCount,
    cartTotal,
    totalAmount: cart.totalAmount,
    addToCart: handleAddToCart,
    removeFromCart: handleRemoveFromCart,
    increaseQuantity: handleIncreaseQuantity,
    decreaseQuantity: handleDecreaseQuantity,
    clearCart: handleClearCart,
    isInCart,
    getCartItem,
  };
};
