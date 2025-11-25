import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { describe, expect, it, vi, beforeEach, afterEach } from 'vitest';
import App from '../App.jsx';

const mockWords = ['2', '1080', '&c', '10-point', '10th'];

describe('App integration', () => {
  let timeoutSpy;

  beforeEach(() => {
    const realSetTimeout = globalThis.setTimeout;
    timeoutSpy = vi.spyOn(globalThis, 'setTimeout').mockImplementation((cb) => realSetTimeout(cb, 0));
  });

  afterEach(() => {
    timeoutSpy?.mockRestore();
    vi.restoreAllMocks();
  });

  it('debounces input, fetches words, and renders clickable suggestions', async () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch').mockResolvedValue({
      ok: true,
      json: async () => mockWords,
    });
    const logMock = vi.spyOn(console, 'log').mockImplementation(() => {});

    render(<App />);

    const input = screen.getByPlaceholderText('Search English words...');
    fireEvent.change(input, { target: { value: '10' } });

    await waitFor(() => expect(fetchMock).toHaveBeenCalledTimes(1));

    for (const word of mockWords) {
      expect(await screen.findByRole('button', { name: word })).toBeInTheDocument();
    }

    fireEvent.click(screen.getByRole('button', { name: mockWords[0] }));
    expect(logMock).toHaveBeenCalledWith(mockWords[0]);
  });
});

