import React from 'react';
import { useSelector } from 'react-redux';
import { ThemeProvider } from 'styled-components';

const DarkThemeProvider = ({ children }) => {
  const darkTheme = useSelector((state) => state.darkTheme);

  return (
    <ThemeProvider theme={{ theme: darkTheme ? 'dark' : 'light' }}>
      {children}
    </ThemeProvider>
  );
};

export default DarkThemeProvider;
