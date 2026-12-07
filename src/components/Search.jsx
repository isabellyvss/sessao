import { useMemo, useState } from 'react';
import { CATALOG, MOODS, TIMES, formatMinutes } from '../data.js';
import Icon from './Icon.jsx';
import Poster from './Poster.jsx';

const normalize = (s) => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export default function Search({ onOpen }) {
  const [query, setQuery] = useState('');
  const [mood, setMood] = useState(null);
  const [maxTime, setMaxTime] = useState(null);

  const results = useMemo(() => {
    const q = normalize(query.trim());
    const max = maxTime ? TIMES.find((t) => t.id === maxTime).max : Infinity;
    return CATALOG.filter(
      (x) =>
        (!q || normalize(x.title + ' ' + x.kind).includes(q)) &&
        (!mood || x.mood === mood) &&
        x.minutes <= max
    );
  }, [query, mood, maxTime]);

  return (
    <div className="screen">
      <h1 className="page-title">Buscar</h1>
      <div className="search">
        <Icon name="search" size={18} />
        <label className="sr-only" htmlFor="q">
          Buscar títulos
        </label>
        <input
          id="q"
          type="search"
          placeholder="Título, gênero, formato…"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      <div className="chips chips--scroll" aria-label="Filtrar por sensação">
        {MOODS.map((m) => (
          <button
            key={m.id}
            type="button"
            aria-pressed={mood === m.id}
            className={`chip ${mood === m.id ? 'is-on' : ''}`}
            onClick={() => setMood(mood === m.id ? null : m.id)}
          >
            <Icon name={m.emoji} size={16} />
            {m.label}
          </button>
        ))}
      </div>
      <div className="chips chips--scroll" aria-label="Filtrar por duração">
        {TIMES.map((t) => (
          <button
            key={t.id}
            type="button"
            aria-pressed={maxTime === t.id}
            className={`chip chip--small ${maxTime === t.id ? 'is-on' : ''}`}
            onClick={() => setMaxTime(maxTime === t.id ? null : t.id)}
          >
            <Icon name="clock" size={14} />
            até {t.label}
          </button>
        ))}
      </div>

      <p className="label" aria-live="polite">
        {results.length} {results.length === 1 ? 'título' : 'títulos'}
      </p>
      {results.length ? (
        <ul className="grid">
          {results.map((item, i) => (
            <li key={item.id} style={{ '--d': `${Math.min(i, 12) * 40}ms` }}>
              <Poster item={item} size="sm" onClick={() => onOpen(item.id)} />
              <span className="grid__meta">{formatMinutes(item.minutes)}</span>
            </li>
          ))}
        </ul>
      ) : (
        <div className="empty">
          <strong>Nada por aqui.</strong>
          <span>Tente tirar um filtro ou buscar outra palavra.</span>
        </div>
      )}
    </div>
  );
}
