// src/context/AppContext.jsx
import React, { createContext, useContext, useState } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [loading, setLoading] = useState(false);
  const [positions, setPositions] = useState([]);

  const value = {
    loading,
    setLoading,
    positions,
    setPositions,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
