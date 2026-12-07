import { useCallback, useEffect, useState } from 'react';
import Icon from './components/Icon.jsx';
import Home from './components/Home.jsx';
import Search from './components/Search.jsx';
import MyList from './components/MyList.jsx';
import Profile from './components/Profile.jsx';
import Details from './components/Details.jsx';
import Player from './components/Player.jsx';
import { byId } from './data.js';
import { load, save } from './storage.js';

const TABS = [
  { id: 'home', label: 'Início', icon: 'home' },
  { id: 'search', label: 'Buscar', icon: 'search' },
  { id: 'list', label: 'Minha lista', icon: 'bookmark' },
  { id: 'profile', label: 'Perfil', icon: 'user' },
];

export default function App() {
  const [tab, setTab] = useState('home');
  const [open, setOpen] = useState(null);
  const [playing, setPlaying] = useState(null);
  const [toast, setToast] = useState(null);
  const [list, setList] = useState(() => load('sessao:list', ['ilhas', 'o-cofre']));
  const [name, setName] = useState(() => load('sessao:name', 'Isa'));
  const [watched, setWatched] = useState(() => load('sessao:watched', 0));
  const [settings, setSettings] = useState(() =>
    load('sessao:settings', { autoplay: false, endTime: true, reduceMotion: false })
  );

  useEffect(() => save('sessao:list', list), [list]);
  useEffect(() => save('sessao:name', name), [name]);
  useEffect(() => save('sessao:watched', watched), [watched]);
  useEffect(() => save('sessao:settings', settings), [settings]);

  useEffect(() => {
    if (!toast) return undefined;
    const t = setTimeout(() => setToast(null), 2200);
    return () => clearTimeout(t);
  }, [toast]);

  const toggleList = useCallback(
    (id) => {
      const has = list.includes(id);
      setToast(has ? 'Tirado da sua lista' : `${byId(id).title} foi para a sua lista`);
      setList(has ? list.filter((x) => x !== id) : [id, ...list]);
    },
    [list]
  );

  const play = useCallback((id, start = 0) => {
    setOpen(null);
    setPlaying({ id, start });
    setWatched((w) => w + 1);
  }, []);

  const closeDetails = useCallback(() => setOpen(null), []);
  const closePlayer = useCallback(() => setPlaying(null), []);

  return (
    <div className={`layout ${settings.reduceMotion ? 'calm' : ''}`}>
      <aside className="case" aria-label="Sobre este projeto">
        <p className="eyebrow">Projeto pessoal</p>
        <h2>
          sessão<em>.</em>
        </h2>
        <p>
          Sabe quando você abre o streaming, rola, rola, e acaba não vendo nada? Quis testar outro jeito: o app
          pergunta como você quer se sentir e quanto tempo tem, e te mostra uma opção só.
        </p>
        <p>
          Também coloquei a que horas cada coisa termina e deixei o próximo episódio automático desligado.
        </p>
        <p className="case__note">Fiz o design e o código. A marca e os títulos são inventados.</p>
        <p className="case__by">
          <strong>Isabelly Swiecik</strong> ·{' '}
          <a href="https://isabellyswiecik.vercel.app">Portfólio</a> ·{' '}
          <a href="https://github.com/isabellyvss">GitHub</a> ·{' '}
          <a href="https://www.linkedin.com/in/isabellyswiecik">LinkedIn</a>
        </p>
      </aside>

      <div className="device">
        <header className="topbar">
          <span className="logo">
            sessão<span>.</span>
          </span>
          <button type="button" className="avatar" onClick={() => setTab('profile')} aria-label="Abrir perfil">
            {name.slice(0, 1).toUpperCase()}
          </button>
        </header>

        <main className="content" key={tab}>
          {tab === 'home' && <Home name={name} onOpen={setOpen} onPlay={play} />}
          {tab === 'search' && <Search onOpen={setOpen} />}
          {tab === 'list' && (
            <MyList list={list} onOpen={setOpen} onRemove={toggleList} onExplore={() => setTab('search')} />
          )}
          {tab === 'profile' && (
            <Profile
              name={name}
              onRename={setName}
              watched={watched}
              settings={settings}
              onSetting={(k, v) => setSettings((s) => ({ ...s, [k]: v }))}
            />
          )}
        </main>

        <nav className="tabbar" aria-label="Navegação principal">
          {TABS.map((t) => (
            <button
              key={t.id}
              type="button"
              className={tab === t.id ? 'is-on' : ''}
              aria-current={tab === t.id ? 'page' : undefined}
              onClick={() => setTab(t.id)}
            >
              <Icon name={t.icon} size={22} />
              <span>{t.label}</span>
              {t.id === 'list' && list.length > 0 && <i className="badge">{list.length}</i>}
            </button>
          ))}
        </nav>

        {open && (
          <Details
            id={open}
            inList={list.includes(open)}
            onToggleList={toggleList}
            onPlay={play}
            onClose={closeDetails}
            showEnd={settings.endTime}
          />
        )}
        {playing && <Player id={playing.id} start={playing.start} onClose={closePlayer} />}
        {toast && (
          <div className="toast" role="status">
            {toast}
          </div>
        )}
      </div>
    </div>
  );
}
