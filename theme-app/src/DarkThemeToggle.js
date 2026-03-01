import React from 'react';
import styled from 'styled-components';
import theme from 'styled-theming';
import { useDispatch, useSelector } from 'react-redux';
import { toggleDarkTheme } from './redux/actions';

const labelColor = theme('theme', {
  light: '#FFFFFF',
  dark: '#000000'
});

const Label = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  cursor: pointer;
  font-size: 1rem;
  color: ${labelColor};
  transition: color 0.3s ease;
`;

const Checkbox = styled.input.attrs({ type: 'checkbox' })`
  width: 1.25rem;
  height: 1.25rem;
  cursor: pointer;
  accent-color: #2196f3;
`;

const DarkThemeToggle = () => {
  const darkTheme = useSelector((state) => state.darkTheme);
  const dispatch = useDispatch();

  return (
    <Label>
      <Checkbox
        checked={darkTheme}
        onChange={() => dispatch(toggleDarkTheme())}
      />
      Use Dark Theme
    </Label>
  );
};

export default DarkThemeToggle;
