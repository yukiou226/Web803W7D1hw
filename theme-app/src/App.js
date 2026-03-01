import React from 'react';
import styled from 'styled-components';
import theme from 'styled-theming';
import { Provider } from 'react-redux';
import store from './redux/store';
import DarkThemeProvider from './DarkThemeProvider';
import DarkThemeToggle from './DarkThemeToggle';
import './App.css';

const headerBackground = theme('theme', {
  light: '#000000',
  dark: '#FFFFFF'
});

const mainBackground = theme('theme', {
  light: '#FFFFFF',
  dark: '#333333'
});

const mainTextColor = theme('theme', {
  light: '#000000',
  dark: '#FFFFFF'
});

const Header = styled.header`
  background-color: ${headerBackground};
  padding: 1rem 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: background-color 0.3s ease;
`;

const Title = styled.h1`
  margin: 0;
  font-size: 1.5rem;
  font-weight: bold;
  letter-spacing: 0.05em;
  color: #4de3e0;
`;

const Main = styled.main`
  background-color: ${mainBackground};
  color: ${mainTextColor};
  min-height: calc(100vh - 60px);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 2rem;
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const Welcome = styled.h2`
  margin: 0 0 0.5rem;
  font-size: 2.5rem;
  font-weight: bold;
`;

const Subtitle = styled.p`
  margin: 0;
  font-size: 1.25rem;
`;

const AppContent = () => (
  <>
    <Header>
      <Title>THEME APP</Title>
      <DarkThemeToggle />
    </Header>
    <Main>
      <Welcome>Welcome!</Welcome>
      <Subtitle>Full Stack Web Development</Subtitle>
    </Main>
  </>
);

function App() {
  return (
    <Provider store={store}>
      <DarkThemeProvider>
        <AppContent />
      </DarkThemeProvider>
    </Provider>
  );
}

export default App;
