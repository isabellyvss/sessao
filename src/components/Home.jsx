import { useMemo, useState } from 'react';
import { MOODS, TIMES, CONTINUE, byId, formatMinutes, suggestionsFor } from '../data.js';
import Icon from './Icon.jsx';
import Poster from './Poster.jsx';

function greeting(d = new Date()) {
  const h = d.getHours();
  if (h < 12) return 'Bom dia';
  if (h < 18) return 'Boa tarde';
  return 'Boa noite';
}

export default function Home({ name, onOpen, onPlay }) {
  const [mood, setMood] = useState('rir');
  const [time, setTime] = useState('curto');
  const [index, setIndex] = useState(0);
  const [flip, setFlip] = useState(0);

  const options = useMemo(() => suggestionsFor(mood, time), [mood, time]);
  const pick = options[index % Math.max(options.length, 1)];
  const moodLabel = MOODS.find((m) => m.id === mood).label.toLowerCase();
  const timeLabel = TIMES.find((t) => t.id === time).label;

  const choose = (setter) => (value) => {
    setter(value);
    setIndex(0);
    setFlip((f) => f + 1);
  };

  const another = () => {
    setIndex((i) => i + 1);
    setFlip((f) => f + 1);
  };

  return (
    <div className="screen">
      <section className="hero">
        <h1 className="hero__title">
          {greeting()}, {name}. <span>Como você quer se sentir hoje?</span>
        </h1>

        <div className="chips" role="radiogroup" aria-label="Como você quer se sentir">
          {MOODS.map((m) => (
            <button
              key={m.id}
              type="button"
              role="radio"
              aria-checked={mood === m.id}
              className={`chip ${mood === m.id ? 'is-on' : ''}`}
              onClick={() => choose(setMood)(m.id)}
            >
              <Icon name={m.emoji} size={16} />
              {m.label}
            </button>
          ))}
        </div>

        <p className="label">Quanto tempo você tem?</p>
        <div className="segmented" role="radiogroup" aria-label="Tempo disponível">
          {TIMES.map((t) => (
            <button
              key={t.id}
              type="button"
              role="radio"
              aria-checked={time === t.id}
              className={time === t.id ? 'is-on' : ''}
              onClick={() => choose(setTime)(t.id)}
            >
              {t.label}
            </button>
          ))}
          <span
            className="segmented__thumb"
            style={{ '--i': TIMES.findIndex((t) => t.id === time) }}
            aria-hidden="true"
          />
        </div>
      </section>

      {pick && (
        <section className="pick" aria-live="polite">
          <p className="eyebrow">
            <Icon name="sparkle" size={14} /> Sua sessão de hoje
          </p>
          <div className="pick__body" key={flip}>
            <Poster item={pick} size="md" onClick={() => onOpen(pick.id)} />
            <div className="pick__info">
              <h2>{pick.title}</h2>
              <p className="meta">
                {pick.kind} · {formatMinutes(pick.minutes)}
              </p>
              <p className="why">
                Porque você quer {moodLabel} e tem {timeLabel}.
              </p>
            </div>
          </div>
          <div className="pick__actions">
            <button type="button" className="btn btn--primary" onClick={() => onPlay(pick.id)}>
              <Icon name="play" size={18} /> Assistir agora
            </button>
            <button type="button" className="btn btn--ghost" onClick={another} aria-label="Sugerir outro título">
              <Icon name="shuffle" size={18} /> Outra
            </button>
          </div>
          <p className="pick__count">
            {options.length} {options.length === 1 ? 'opção combina' : 'opções combinam'} com você agora
          </p>
        </section>
      )}

      <section className="row">
        <div className="row__head">
          <h2>Continuar de onde parou</h2>
          <span>só o que falta pouco</span>
        </div>
        <div className="continue">
          {CONTINUE.map((c) => {
            const item = byId(c.id);
            return (
              <button key={c.id} type="button" className="continue__card" onClick={() => onPlay(c.id, c.progress)}>
                <span className="continue__dot" style={{ background: item.color }} aria-hidden="true" />
                <strong>{item.title}</strong>
                <span className="meta">
                  {c.label} · faltam {c.left} min
                </span>
                <span className="bar" aria-hidden="true">
                  <span style={{ width: `${c.progress * 100}%` }} />
                </span>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
