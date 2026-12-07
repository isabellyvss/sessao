import { useEffect } from 'react';
import { byId, endsAt, formatMinutes, MOODS } from '../data.js';
import Icon from './Icon.jsx';
import Poster from './Poster.jsx';

export default function Details({ id, inList, onToggleList, onPlay, onClose, showEnd = true }) {
  const item = byId(id);

  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  if (!item) return null;
  const mood = MOODS.find((m) => m.id === item.mood);

  return (
    <div className="sheet" role="dialog" aria-modal="true" aria-label={item.title}>
      <button type="button" className="sheet__backdrop" onClick={onClose} aria-label="Fechar" />
      <div className="sheet__panel">
        <div className="sheet__hero" style={{ '--poster': item.color }}>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Voltar">
            <Icon name="back" />
          </button>
          <Poster item={item} size="lg" />
        </div>
        <div className="sheet__content">
          <h2>{item.title}</h2>
          <div className="tags">
            <span>{item.kind}</span>
            <span>{formatMinutes(item.minutes)}</span>
            <span>{item.year}</span>
            {showEnd && (
              <span className="tags__accent">
                <Icon name="clock" size={14} /> Termina às {endsAt(item.minutes)}
              </span>
            )}
          </div>
          <p className="synopsis">{item.synopsis}</p>
          <div className="reason">
            <p className="eyebrow">Por que combina com você</p>
            <p>
              Bom para quando você quer {mood.label.toLowerCase()} e tem até {formatMinutes(item.minutes)} livres.
            </p>
          </div>
          <button type="button" className="btn btn--primary btn--block" onClick={() => onPlay(item.id)}>
            <Icon name="play" size={18} /> Assistir agora
          </button>
          <button type="button" className="btn btn--ghost btn--block" onClick={() => onToggleList(item.id)}>
            <Icon name={inList ? 'check' : 'plus'} size={18} /> {inList ? 'Na sua lista' : 'Minha lista'}
          </button>
        </div>
      </div>
    </div>
  );
}
