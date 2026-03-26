import { render, screen, fireEvent } from '@testing-library/react';
import { Login } from './Login';

test('renders login form', () => {
  render(<Login onLogin={() => {}} />);
  expect(screen.getByPlaceholderText('Username')).toBeInTheDocument();
  expect(screen.getByPlaceholderText('Password')).toBeInTheDocument();
});
