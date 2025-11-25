import { useEffect, useRef, useState } from 'react';
import SearchField from './components/SearchField.jsx';
import Suggestions from './components/Suggestions.jsx';

const API_URL = 'https://autocomplete-lyart.vercel.app/api/words';

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [status, setStatus] = useState('idle'); // idle | loading | success | error
  const [errorMessage, setErrorMessage] = useState('');
  const timeoutRef = useRef(null);
  const abortControllerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, []);

  const fetchWords = async (term, controller) => {
    setStatus('loading');
    setErrorMessage('');

    try {
      const params = new URLSearchParams({
        query: term,
        limit: '5',
      });

      const response = await fetch(`${API_URL}?${params.toString()}`, {
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(`Request failed with ${response.status}`);
      }

      const data = await response.json();
      setResults(Array.isArray(data) ? data : []);
      setStatus('success');
    } catch (error) {
      if (error.name === 'AbortError') {
        return;
      }

      setStatus('error');
      setErrorMessage(error.message ?? 'Unknown error');
    }
  };

  const handleQueryChange = (nextValue) => {
    setQuery(nextValue);

    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current);
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
      abortControllerRef.current = null;
    }

    const trimmed = nextValue.trim();

    if (!trimmed) {
      setResults([]);
      setStatus('idle');
      setErrorMessage('');
      return;
    }

    timeoutRef.current = setTimeout(() => {
      const controller = new AbortController();
      abortControllerRef.current = controller;
      fetchWords(trimmed, controller);
    }, 500);
  };

  return (
    <main className="min-h-screen bg-slate-900 text-slate-100">
      <div className="mx-auto flex max-w-5xl flex-col gap-12 px-6 py-16">
        <header className="space-y-4 text-center">
          <p className="text-sm uppercase tracking-[0.4em] text-slate-400">
            Tailwind Starter
          </p>
          <h1 className="text-4xl font-semibold text-white md:text-5xl">
            React boilerplate is ready to go
          </h1>
          <p className="text-lg text-slate-300 md:text-xl">
            Edit the components in <span className="font-semibold">src</span> and run{' '}
            <code className="rounded bg-slate-800 px-2 py-1 text-sm text-amber-300">npm run dev</code> to get
            instant feedback.
          </p>
        </header>

        <SearchField value={query} onChange={handleQueryChange} placeholder="Search English words..." />

        <Suggestions
          status={status}
          results={results}
          errorMessage={errorMessage}
          query={query}
          onSelect={(word) => {
            console.log(word);
          }}
        />

        <footer className="text-center text-sm text-slate-500">
          Tailwind + React template •{' '}
          <a className="text-amber-300 hover:text-amber-200" href="https://tailwindcss.com/docs/guides/vite" target="_blank" rel="noreferrer">
            docs
          </a>
        </footer>
      </div>
    </main>
  );
}