/**
 * PreferenceForm.jsx – collects user preference and triggers recommendation.
 * Fits into the glowing integrated search container layout.
 */
import React, { useState } from 'react';
import { Search } from 'lucide-react';

function PreferenceForm({ onSubmit, onReset, loading }) {
  const [input, setInput] = useState('');

  const handleChange = (e) => setInput(e.target.value);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    onSubmit(input.trim());
  };

  const handleReset = () => {
    setInput('');
    onReset();
  };

  return (
    <form className="pref-form" onSubmit={handleSubmit}>
      <div className="search-input-wrapper">
        <Search className="search-icon" size={18} />
        <input
          type="text"
          placeholder="Try 'a phone under $500...'"
          value={input}
          onChange={handleChange}
          disabled={loading}
          className="pref-input"
        />
      </div>
      <button type="submit" disabled={loading} className="pref-btn">
        {loading ? 'Asking AI…' : 'Ask AI'}
      </button>
      {input && (
        <button
          type="button"
          onClick={handleReset}
          disabled={loading}
          className="reset-btn-inline"
        >
          Clear
        </button>
      )}
    </form>
  );
}

export default PreferenceForm;
