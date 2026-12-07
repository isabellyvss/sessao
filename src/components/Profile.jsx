export default function Profile({ name, onRename, watched, settings, onSetting }) {
  const options = [
    { id: 'autoplay', label: 'Próximo episódio automático', hint: 'Desligado por padrão: você decide quando parar.' },
    { id: 'endTime', label: 'Mostrar a que horas termina', hint: 'Ajuda a não virar a madrugada sem querer.' },
    { id: 'reduceMotion', label: 'Menos animações', hint: 'Para uma navegação mais calma.' },
  ];

  return (
    <div className="screen">
      <h1 className="page-title">Perfil</h1>
      <div className="profile">
        <div className="avatar avatar--lg" aria-hidden="true">
          {name.slice(0, 1).toUpperCase()}
        </div>
        <label className="field">
          <span className="label">Como podemos te chamar?</span>
          <input value={name} maxLength={20} onChange={(e) => onRename(e.target.value || 'você')} />
        </label>
      </div>

      <div className="stat">
        <strong>{watched}</strong>
        <span>{watched === 1 ? 'sessão iniciada' : 'sessões iniciadas'} neste aparelho</span>
      </div>

      <ul className="settings">
        {options.map((o) => (
          <li key={o.id}>
            <label className="switch">
              <span>
                <strong>{o.label}</strong>
                <small>{o.hint}</small>
              </span>
              <input type="checkbox" checked={!!settings[o.id]} onChange={(e) => onSetting(o.id, e.target.checked)} />
              <span className="switch__track" aria-hidden="true" />
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
