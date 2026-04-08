import styled from 'styled-components';
import { Card, Button, Box } from '@mui/material';

// Styled components examples
export const StyledCard = styled(Card)`
  height: 100%;
  display: flex;
  flex-direction: column;
  transition: transform 0.2s ease-in-out, box-shadow 0.2s ease-in-out;
  
  &:hover {
    transform: translateY(-4px);
    box-shadow: 0 8px 16px rgba(0, 0, 0, 0.2);
  }
`;

export const ProductImage = styled.img`
  width: 100%;
  height: 200px;
  object-fit: contain;
  padding: 16px;
  background: white;
`;

export const PriceTag = styled.div`
  font-size: 1.5rem;
  font-weight: bold;
  color: ${(props) => props.theme?.primaryColor || '#1976d2'};
  margin: 8px 0;
`;

export const StyledButton = styled(Button)`
  margin-top: auto !important;
`;

export const FilterContainer = styled(Box)`
  background: #f5f5f5;
  padding: 20px;
  border-radius: 8px;
  margin-bottom: 24px;
`;

export const CartContainer = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px;
`;

export const CartItem = styled.div`
  display: flex;
  gap: 16px;
  padding: 16px;
  background: white;
  border-radius: 8px;
  margin-bottom: 16px;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
`;

export const CartItemImage = styled.img`
  width: 100px;
  height: 100px;
  object-fit: contain;
`;

export const QuantityControl = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  
  button {
    min-width: 36px;
    height: 36px;
  }
`;
