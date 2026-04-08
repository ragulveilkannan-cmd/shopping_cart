import { useState, useEffect, useMemo } from 'react';
import { useSelector } from 'react-redux';

// Custom hook demonstrating useState, useEffect, and useMemo
export const useProductFilter = (products = []) => {
  const { searchTerm, selectedCategory, priceRange } = useSelector(
    (state) => state.products
  );

  // useMemo to filter products efficiently
  const filteredProducts = useMemo(() => {
    if (!products || products.length === 0) return [];

    return products.filter((product) => {
      const matchesSearch =
        searchTerm === '' ||
        product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === 'all' || product.category === selectedCategory;

      const matchesPrice =
        product.price >= priceRange[0] && product.price <= priceRange[1];

      return matchesSearch && matchesCategory && matchesPrice;
    });
  }, [products, searchTerm, selectedCategory, priceRange]);

  const productsCount = useMemo(
    () => filteredProducts.length,
    [filteredProducts]
  );

  return {
    filteredProducts,
    productsCount,
    hasFilters: searchTerm !== '' || selectedCategory !== 'all',
  };
};
