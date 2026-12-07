// Pôster tipográfico: sem imagens de terceiros, só cor e título.
export default function Poster({ item, size = 'md', onClick }) {
  const Tag = onClick ? 'button' : 'div';
  return (
    <Tag
      type={onClick ? 'button' : undefined}
      className={`poster poster--${size}`}
      style={{ '--poster': item.color }}
      onClick={onClick}
      aria-label={onClick ? `Ver detalhes de ${item.title}` : undefined}
    >
      <span className="poster__grain" aria-hidden="true" />
      <span className="poster__title">{item.title}</span>
    </Tag>
  );
}
