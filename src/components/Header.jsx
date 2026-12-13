import { useEffect, useRef, useState } from 'react';
import { nav } from '../content';
import { MenuIcon } from './Icons';

export default function Header() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef(null);

  // Esc fecha o menu e devolve o foco ao botão.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="site-header" data-surface="dark">
      <div className="container site-header__inner">
        <a className="logo" href="#inicio" aria-label="Bruno Lion, voltar ao início">
          <span className="logo__mark" aria-hidden="true">
            ///
          </span>
          <span className="logo__word" aria-hidden="true">
            Bruno Lion
          </span>
        </a>

        <button
          ref={toggleRef}
          type="button"
          className="menu-toggle"
          aria-expanded={open}
          aria-controls="menu-principal"
          onClick={() => setOpen((v) => !v)}
        >
          <MenuIcon open={open} />
          <span>{open ? 'Fechar' : 'Menu'}</span>
        </button>

        <nav id="menu-principal" className={`site-nav${open ? ' is-open' : ''}`} aria-label="Principal">
          <ul className="site-nav__list">
            {nav.map((item) => (
              <li key={item.href}>
                <a className="site-nav__link" href={item.href} onClick={() => setOpen(false)}>
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="btn btn--primary site-nav__cta" href="#contato" onClick={() => setOpen(false)}>
            <span>Aula experimental</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
