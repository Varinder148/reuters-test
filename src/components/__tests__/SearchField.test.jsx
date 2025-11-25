import { render, screen, fireEvent } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import SearchField from '../SearchField.jsx';

describe('SearchField', () => {
  it('renders the provided value and placeholder', () => {
    render(<SearchField value="hello" onChange={() => {}} placeholder="Find something" />);

    const input = screen.getByPlaceholderText('Find something');
    expect(input).toHaveValue('hello');
    expect(input).toHaveAttribute('placeholder', 'Find something');
  });

  it('calls onChange with the new value', () => {
    const handleChange = vi.fn();
    render(<SearchField value="" onChange={handleChange} placeholder="Search" />);

    const input = screen.getByPlaceholderText('Search');
    fireEvent.change(input, { target: { value: 'react' } });

    expect(handleChange).toHaveBeenCalledWith('react');
  });
});

