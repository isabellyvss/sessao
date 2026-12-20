import { useEffect, useState } from 'react';
import { byId, formatMinutes } from '../data.js';
import Icon from './Icon.jsx';
import { useDialog } from '../useDialog.js';

// Player simulado: cada segundo real avança um minuto do título.
export default function Player({ id, start = 0, onClose }) {
  const item = byId(id);
  const total = item.minutes;
  const [elapsed, setElapsed] = useState(Math.round(start * total));
  const [playing, setPlaying] = useState(true);
  const intro = elapsed < 2;
  const dialogRef = useDialog(onClose);

  useEffect(() => {
    if (!playing || elapsed >= total) return undefined;
    const timer = setTimeout(() => setElapsed((e) => Math.min(e + 1, total)), 1000);
    return () => clearTimeout(timer);
  }, [playing, elapsed, total]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === ' ') {
        e.preventDefault();
        setPlaying((p) => !p);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const done = elapsed >= total;

  return (
    <div className="player" role="dialog" aria-modal="true" aria-label={`Assistindo ${item.title}`} ref={dialogRef} style={{ '--poster': item.color }}>
      <div className="player__stage" aria-hidden="true">
        <span className="player__title">{item.title}</span>
      </div>
      <div className="player__top">
        <button type="button" className="icon-btn icon-btn--light" onClick={onClose} aria-label="Fechar player">
          <Icon name="close" />
        </button>
      </div>

      {intro && !done && (
        <button type="button" className="player__skip" onClick={() => setElapsed(2)}>
          <Icon name="skip" size={16} /> Pular abertura
        </button>
      )}

      <div className="player__controls">
        {done ? (
          <div className="player__done">
            <strong>Fim! Boa sessão.</strong>
            <button type="button" className="btn btn--primary" onClick={onClose} autoFocus>
              Voltar ao início
            </button>
          </div>
        ) : (
          <>
            <button
              type="button"
              className="player__play"
              data-autofocus
              onClick={() => setPlaying((p) => !p)}
              aria-label={playing ? 'Pausar' : 'Continuar'}
            >
              <Icon name={playing ? 'pause' : 'play'} size={28} />
            </button>
            <div className="player__bar">
              <label className="sr-only" htmlFor="seek">
                Posição
              </label>
              <input
                id="seek"
                type="range"
                min="0"
                max={total}
                value={elapsed}
                onChange={(e) => setElapsed(Number(e.target.value))}
                style={{ '--p': `${(elapsed / total) * 100}%` }}
              />
              <div className="player__time">
                <span>{formatMinutes(elapsed)}</span>
                <span>faltam {formatMinutes(total - elapsed)}</span>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
