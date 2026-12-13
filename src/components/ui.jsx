/** Botão-link. `variant`: primary (vermelho) | success (verde/WhatsApp) | dark | light | outline */
export function ButtonLink({ href, variant = 'primary', icon, children, ...rest }) {
  return (
    <a className={`btn btn--${variant}`} href={href} {...rest}>
      {icon}
      <span>{children}</span>
    </a>
  );
}

/** Cabeçalho de seção: sobrelinha "///", título e descrição. */
export function SectionHeader({ id, eyebrow, title, description, level = 2 }) {
  const Heading = `h${level}`;
  return (
    <header className="section-header reveal">
      <p className="eyebrow">
        <span aria-hidden="true">/// </span>
        {eyebrow}
      </p>
      <Heading id={id} className="section-title">
        {title}
      </Heading>
      {description && <p className="section-description">{description}</p>}
    </header>
  );
}

/** Card com a linha de destaque de 48×4 do Figma. */
export function InfoCard({ title, children, as: Tag = 'div', index = 0, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`;
  return (
    <Tag className="info-card reveal" style={{ '--i': index }}>
      <span className="info-card__accent" aria-hidden="true" />
      <Heading className="info-card__title">{title}</Heading>
      {children && <p className="info-card__text">{children}</p>}
    </Tag>
  );
}

/** Aviso de conteúdo que ainda falta (estilo "PendingNote" do Figma). */
export function PendingNote({ children }) {
  return (
    <p className="pending-note">
      <strong className="pending-note__tag">Conteúdo pendente</strong>
      <span>{children}</span>
    </p>
  );
}
