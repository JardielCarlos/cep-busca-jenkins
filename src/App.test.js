import { render, screen } from '@testing-library/react';
import App from './App';

describe('App Component', () => {
  test('renders the CEP search title', () => {
    render(<App />);
    const titleElement = screen.getByText(/Buscador de CEP/i);
    expect(titleElement).toBeInTheDocument();
  });

  test('renders the input field with placeholder', () => {
    render(<App />);
    const inputElement = screen.getByPlaceholderText(/Digite seu cep/i);
    expect(inputElement).toBeInTheDocument();
  });

  test('renders the search button', () => {
    render(<App />);
    const buttonElement = screen.getByRole('button');
    expect(buttonElement).toBeInTheDocument();
  });
});
