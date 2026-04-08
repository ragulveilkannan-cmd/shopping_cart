import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import {
  TextField,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Button,
  Slider,
  Typography,
  Box,
  Divider,
} from '@mui/material';
import { Search as SearchIcon, Clear as ClearIcon } from '@mui/icons-material';
import { useCategories } from '../../api/queries';
import {
  setSearchTerm,
  setSelectedCategory,
  setPriceRange,
  resetFilters,
} from '../../store/slices/productsSlice';
import { useDebounce } from '../../hooks/useDebounce';

// Demonstrating functional component with state and props
const ProductFilters = () => {
  const dispatch = useDispatch();
  const { data: categories = [] } = useCategories();
  const [localSearch, setLocalSearch] = useState('');
  const [localCategory, setLocalCategory] = useState('all');
  const [localPriceRange, setLocalPriceRange] = useState([0, 1000]);

  // Using custom debounce hook
  const debouncedSearch = useDebounce(localSearch, 300);

  React.useEffect(() => {
    dispatch(setSearchTerm(debouncedSearch));
  }, [debouncedSearch, dispatch]);

  const handleCategoryChange = (event) => {
    const category = event.target.value;
    setLocalCategory(category);
    dispatch(setSelectedCategory(category));
  };

  const handlePriceChange = (event, newValue) => {
    setLocalPriceRange(newValue);
  };

  const handlePriceCommit = (event, newValue) => {
    dispatch(setPriceRange(newValue));
  };

  const handleResetFilters = () => {
    setLocalSearch('');
    setLocalCategory('all');
    setLocalPriceRange([0, 1000]);
    dispatch(resetFilters());
  };

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
      <Typography variant="h6" fontWeight="bold">
        Filters
      </Typography>
      
      <Divider />
      
      <Box>
        <Typography variant="subtitle2" gutterBottom fontWeight="bold">
          Search
        </Typography>
        <TextField
          fullWidth
          label="Search Products"
          variant="outlined"
          size="small"
          value={localSearch}
          onChange={(e) => setLocalSearch(e.target.value)}
          InputProps={{
            startAdornment: <SearchIcon sx={{ mr: 1, color: 'action.active' }} />,
          }}
        />
      </Box>

      <Box>
        <Typography variant="subtitle2" gutterBottom fontWeight="bold">
          Category
        </Typography>
        <FormControl fullWidth size="small">
          <InputLabel>Category</InputLabel>
          <Select
            value={localCategory}
            label="Category"
            onChange={handleCategoryChange}
            data-testid="category-select"
          >
            <MenuItem value="all">All Categories</MenuItem>
            {categories.map((category) => (
              <MenuItem key={category} value={category}>
                {category.charAt(0).toUpperCase() + category.slice(1)}
              </MenuItem>
            ))}
          </Select>
        </FormControl>
      </Box>

      <Box>
        <Typography variant="subtitle2" gutterBottom fontWeight="bold">
          Price Range
        </Typography>
        <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
          ${localPriceRange[0]} - ${localPriceRange[1]}
        </Typography>
        <Slider
          value={localPriceRange}
          onChange={handlePriceChange}
          onChangeCommitted={handlePriceCommit}
          valueLabelDisplay="auto"
          min={0}
          max={1000}
          step={10}
        />
      </Box>

      <Button
        fullWidth
        variant="outlined"
        startIcon={<ClearIcon />}
        onClick={handleResetFilters}
      >
        Clear Filters
      </Button>
    </Box>
  );
};

export default ProductFilters;
