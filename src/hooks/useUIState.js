import { useReducer, useCallback } from 'react';

// Action types
const TOGGLE_MODAL = 'TOGGLE_MODAL';
const SET_LOADING = 'SET_LOADING';
const SET_ERROR = 'SET_ERROR';
const RESET_STATE = 'RESET_STATE';

// Initial state
const initialState = {
  isModalOpen: false,
  isLoading: false,
  error: null,
};

// Reducer function
const uiReducer = (state, action) => {
  switch (action.type) {
    case TOGGLE_MODAL:
      return {
        ...state,
        isModalOpen: action.payload ?? !state.isModalOpen,
      };
    case SET_LOADING:
      return {
        ...state,
        isLoading: action.payload,
      };
    case SET_ERROR:
      return {
        ...state,
        error: action.payload,
      };
    case RESET_STATE:
      return initialState;
    default:
      return state;
  }
};

// Custom hook demonstrating useReducer
export const useUIState = () => {
  const [state, dispatch] = useReducer(uiReducer, initialState);

  const toggleModal = useCallback((open) => {
    dispatch({ type: TOGGLE_MODAL, payload: open });
  }, []);

  const setLoading = useCallback((loading) => {
    dispatch({ type: SET_LOADING, payload: loading });
  }, []);

  const setError = useCallback((error) => {
    dispatch({ type: SET_ERROR, payload: error });
  }, []);

  const resetState = useCallback(() => {
    dispatch({ type: RESET_STATE });
  }, []);

  return {
    ...state,
    toggleModal,
    setLoading,
    setError,
    resetState,
  };
};
