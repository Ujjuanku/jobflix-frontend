import React, { useState, useEffect } from 'react';
import { MagnifyingGlassIcon } from '@heroicons/react/24/solid';
import { useAppDispatch, useAppSelector } from '../../app/hooks';
import { setQuery } from '../../features/candidate/searchSlice';
import axios from 'axios';

export default function SearchBar({ onSubmit }: { onSubmit: () => void }) {
  const dispatch = useAppDispatch();
  const queryState = useAppSelector(s => s.search.query);
  const [query, setQueryLocal] = useState(queryState || '');
  const [suggestions, setSuggestions] = useState<string[]>([]);

  useEffect(() => {
    const id = setTimeout(async () => {
      if (query.length >= 2) {
        try {
          const res = await axios.get<string[]>(`/jobs/suggestions?query=${encodeURIComponent(query)}`);
          setSuggestions(res.data || []);
        } catch {
          setSuggestions([]);
        }
      } else {
        setSuggestions([]);
      }
    }, 250);
    return () => clearTimeout(id);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    dispatch(setQuery(query));
    onSubmit();
  };

  return (
    <form onSubmit={handleSubmit} className="relative w-full max-w-3xl mx-auto">
      <div className="flex items-center bg-gray-900 rounded-lg p-2">
        <MagnifyingGlassIcon className="w-6 h-6 text-gray-300 mr-2"/>
        <input
          value={query}
          onChange={(e) => setQueryLocal(e.target.value)}
          className="flex-1 bg-transparent outline-none text-white placeholder-gray-400"
          placeholder="Search roles, companies, or locations..."
          aria-label="Search jobs"
        />
        <button type="submit" className="ml-2 px-4 py-2 bg-brand-red text-white rounded">
          Search
        </button>
      </div>
      {suggestions.length > 0 && (
        <ul className="absolute mt-2 w-full bg-gray-800 rounded shadow max-h-60 overflow-auto">
          {suggestions.map((s, idx) => (
            <li
              key={idx}
              className="px-4 py-2 text-white hover:bg-gray-700 cursor-pointer"
              onClick={() => setQueryLocal(s)}
            >
              {s}
            </li>
          ))}
        </ul>
      )}
    </form>
  );
}
