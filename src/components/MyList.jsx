import { byId, formatMinutes } from '../data.js';
import Icon from './Icon.jsx';
import Poster from './Poster.jsx';

export default function MyList({ list, onOpen, onRemove, onExplore }) {
  const items = list.map(byId).filter(Boolean);
  const total = items.reduce((sum, x) => sum + x.minutes, 0);

  return (
    <div className="screen">
      <h1 className="page-title">Minha lista</h1>
      {items.length ? (
        <>
          <p className="label">
            {items.length} {items.length === 1 ? 'título' : 'títulos'} · {formatMinutes(total)} no total
          </p>
          <ul className="list">
            {items.map((item) => (
              <li key={item.id} className="list__item">
                <Poster item={item} size="xs" onClick={() => onOpen(item.id)} />
                <div className="list__info">
                  <strong>{item.title}</strong>
                  <span className="meta">
                    {item.kind} · {formatMinutes(item.minutes)}
                  </span>
                </div>
                <button
                  type="button"
                  className="icon-btn"
                  onClick={() => onRemove(item.id)}
                  aria-label={`Tirar ${item.title} da lista`}
                >
                  <Icon name="close" size={18} />
                </button>
              </li>
            ))}
          </ul>
        </>
      ) : (
        <div className="empty">
          <Icon name="bookmark" size={28} />
          <strong>Sua lista está vazia.</strong>
          <span>Guarde aqui o que você quer ver depois.</span>
          <button type="button" className="btn btn--ghost" onClick={onExplore}>
            Explorar títulos
          </button>
        </div>
      )}
    </div>
  );
}
