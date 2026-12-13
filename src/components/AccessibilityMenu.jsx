import { useEffect, useRef, useState } from 'react';
import { activeProfiles, PROFILES, usePreferences } from '../hooks/usePreferences';
import { AccessibilityIcon, CloseIcon } from './Icons';

/*
 * Menu de acessibilidade flutuante.
 * Não é um "plugin mágico" (Overlay Fact Sheet): cada opção foi feita no próprio site,
 * e tem um motivo escrito. A base de estudos de cada opção fica no relatório e na pesquisa do Figma.
 */

const profiles = [
  {
    id: 'default',
    title: 'Padrão',
    text: 'Como o site foi desenhado. O contraste já está no nível máximo (AAA).',
  },
  {
    id: 'older',
    title: 'Leitura ampliada',
    text: 'Texto no maior tamanho e mais espaço entre as linhas. Para a vista cansada, comum depois dos 60.',
  },
  {
    id: 'calm',
    title: 'Menos estímulos',
    text: 'Uma coluna, seções bem separadas, cores suaves e nada se mexendo. Ajuda pessoas autistas, com TDAH ou que se cansam com muita informação.',
  },
  {
    id: 'cvd',
    title: 'Cores para daltonismo',
    text: 'Troca vermelho e verde por azul e laranja, que quem é daltônico diferencia bem.',
  },
];

const textSizes = [
  { value: 'a', label: 'A', name: 'Normal' },
  { value: 'a-plus', label: 'A+', name: 'Grande' },
  { value: 'a-plus-plus', label: 'A++', name: 'Maior' },
];

const themes = [
  { value: 'default', name: 'Padrão', hint: 'Preto, branco e vermelho.', swatch: ['#ffffff', '#0a0a0a', '#9f0712'] },
  { value: 'contrast', name: 'Alto contraste', hint: 'Fundo preto, texto branco, destaques amarelos.', swatch: ['#000000', '#ffffff', '#ffe600'] },
  { value: 'calm', name: 'Tons suaves', hint: 'Fundo creme e cores menos vivas.', swatch: ['#f6f3ee', '#262422', '#7a3434'] },
  { value: 'cvd', name: 'Daltonismo', hint: 'Azul e laranja no lugar de vermelho e verde.', swatch: ['#ffffff', '#004c7a', '#943800'] },
];

const layouts = [
  { value: 'default', name: 'Padrão', hint: 'Colunas lado a lado, como no desenho original.' },
  { value: 'focus', name: 'Leitura focada', hint: 'Uma coluna só, seções numeradas e separadas, índice no topo e sem enfeites.' },
];

function Switch({ checked, onChange, label, description }) {
  return (
    <button type="button" role="switch" aria-checked={checked} className="a11y-switch" onClick={() => onChange(!checked)}>
      <span className="a11y-switch__text">
        <span className="a11y-switch__label">{label}</span>
        {description && <span className="a11y-switch__hint">{description}</span>}
      </span>
      <span className="a11y-switch__track" aria-hidden="true">
        <span className="a11y-switch__thumb" />
      </span>
    </button>
  );
}

export default function AccessibilityMenu() {
  const { prefs, setPref, apply, reset } = usePreferences();
  const [open, setOpen] = useState(false);
  const [message, setMessage] = useState('');
  const dialogRef = useRef(null);
  const fabRef = useRef(null);
  const closeRef = useRef(null);
  const active = activeProfiles(prefs);

  // Abre/fecha o <dialog> nativo. Ao abrir, o foco vai para "Fechar" (padrão de diálogo da W3C/APG).
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      dialog.showModal();
      closeRef.current?.focus();
    }
    if (!open && dialog.open) dialog.close();
  }, [open]);

  // O link "#acessibilidade" (no rodapé, ou compartilhado) abre o menu direto.
  useEffect(() => {
    const fromHash = () => {
      if (window.location.hash === '#acessibilidade') setOpen(true);
    };
    fromHash();
    window.addEventListener('hashchange', fromHash);
    return () => window.removeEventListener('hashchange', fromHash);
  }, []);

  // Esc, "Fechar" ou clique fora: o foco volta para o botão flutuante.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;
    const onClose = () => {
      setOpen(false);
      if (window.location.hash === '#acessibilidade') {
        // tira o #acessibilidade do endereço para o menu não reabrir ao recarregar
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
      fabRef.current?.focus();
    };
    dialog.addEventListener('close', onClose);
    return () => dialog.removeEventListener('close', onClose);
  }, []);

  const close = () => setOpen(false);

  const announce = (text) => {
    // limpa e reescreve para o leitor de tela anunciar mesmo se o texto repetir
    setMessage('');
    window.setTimeout(() => setMessage(text), 50);
  };

  const chooseProfile = (p) => {
    apply(PROFILES[p.id](prefs));
    announce(`Perfil ${p.title} aplicado.`);
  };

  return (
    <>
      <button
        ref={fabRef}
        type="button"
        className="a11y-fab"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-controls="a11y-panel"
        onClick={() => setOpen(true)}
      >
        <AccessibilityIcon />
        {/* Botão só com ícone (Figma v4): o nome fica para leitores de tela
            e aparece como etiqueta ao passar o mouse ou focar pelo teclado. */}
        <span className="sr-only">Acessibilidade</span>
        <span className="a11y-fab__tip" aria-hidden="true">
          Acessibilidade
        </span>
      </button>

      <dialog
        ref={dialogRef}
        id="a11y-panel"
        className="a11y-panel"
        aria-labelledby="a11y-title"
        onClick={(event) => {
          // clique no fundo escurecido (fora do painel) fecha
          if (event.target === dialogRef.current) close();
        }}
      >
        <div className="a11y-panel__inner">
          <header className="a11y-panel__head">
            <div>
              <h2 id="a11y-title" className="a11y-panel__title">
                Acessibilidade
              </h2>
            </div>
            <button ref={closeRef} type="button" className="a11y-close" onClick={close}>
              <CloseIcon />
              <span>Fechar</span>
            </button>
          </header>

          <p className="sr-only" aria-live="polite">
            {message}
          </p>

          {/* 1. Perfis: atalhos com base em estudo */}
          <section className="a11y-block" aria-labelledby="a11y-perfis">
            <h3 id="a11y-perfis" className="a11y-block__title">
              Comece por um perfil
            </h3>
            <p className="a11y-block__hint">São pontos de partida. Depois, ajuste cada item como preferir.</p>
            <ul className="a11y-profiles">
              {profiles.map((p) => (
                <li key={p.id} className="a11y-profile">
                  <button
                    type="button"
                    className="a11y-profile__button"
                    aria-pressed={active.includes(p.id)}
                    aria-describedby={`perfil-${p.id}`}
                    onClick={() => chooseProfile(p)}
                  >
                    <span className="a11y-profile__check" aria-hidden="true" />
                    <span className="a11y-profile__title">{p.title}</span>
                  </button>
                  <p id={`perfil-${p.id}`} className="a11y-profile__text">
                    {p.text}
                  </p>
                </li>
              ))}
            </ul>
          </section>

          {/* 2. Texto */}
          <fieldset className="a11y-block a11y-block--inline">
            {/* legend fica para leitores de tela; a linha visual põe título e A/A+/A++ lado a lado */}
            <legend className="sr-only">Tamanho do texto</legend>
            <div className="a11y-row">
            <span className="a11y-block__title" aria-hidden="true">
              Tamanho do texto
            </span>
            <div className="a11y-segmented">
              {textSizes.map((s) => (
                <label key={s.value} className="a11y-segmented__option">
                  <input type="radio" name="a11y-text" value={s.value} checked={prefs.text === s.value} onChange={() => setPref('text', s.value)} />
                  <span className="a11y-segmented__label" aria-hidden="true">
                    {s.label}
                  </span>
                  <span className="sr-only">{`${s.label}, texto ${s.name.toLowerCase()}`}</span>
                </label>
              ))}
            </div>
            </div>
            <Switch
              checked={prefs.spacing === 'wide'}
              onChange={(v) => setPref('spacing', v ? 'wide' : 'normal')}
              label="Mais espaço entre linhas e letras"
              description="Facilita não pular de linha durante a leitura."
            />
          </fieldset>

          {/* 3. Cores e contraste */}
          <fieldset className="a11y-block">
            <legend className="a11y-block__title">Cores e contraste</legend>
            <div className="a11y-choices">
              {themes.map((t) => (
                <label key={t.value} className="a11y-choice">
                  <input type="radio" name="a11y-theme" value={t.value} checked={prefs.theme === t.value} onChange={() => setPref('theme', t.value)} />
                  <span className="a11y-choice__swatch" aria-hidden="true">
                    {t.swatch.map((c) => (
                      <span key={c} style={{ background: c }} />
                    ))}
                  </span>
                  <span className="a11y-choice__text">
                    <span className="a11y-choice__name">{t.name}</span>
                    <span className="a11y-choice__hint">{t.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* 4. Organização da página */}
          <fieldset className="a11y-block">
            <legend className="a11y-block__title">Organização da página</legend>
            <div className="a11y-choices">
              {layouts.map((l) => (
                <label key={l.value} className="a11y-choice">
                  <input type="radio" name="a11y-layout" value={l.value} checked={prefs.layout === l.value} onChange={() => setPref('layout', l.value)} />
                  <span className={`a11y-choice__layout a11y-choice__layout--${l.value}`} aria-hidden="true">
                    <span />
                    <span />
                    <span />
                  </span>
                  <span className="a11y-choice__text">
                    <span className="a11y-choice__name">{l.name}</span>
                    <span className="a11y-choice__hint">{l.hint}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {/* 5. Movimento */}
          <div className="a11y-block">
            <h3 className="a11y-block__title">Movimento</h3>
            <Switch
              checked={prefs.motion === 'full'}
              onChange={(v) => setPref('motion', v ? 'full' : 'reduce')}
              label="Animações"
              description="Desligue se o movimento na tela incomodar ou distrair."
            />
          </div>

          <footer className="a11y-panel__foot">
            <button
              type="button"
              className="a11y-reset"
              onClick={() => {
                reset();
                announce('Tudo voltou ao padrão.');
              }}
            >
              Restaurar o padrão
            </button>

          </footer>
        </div>
      </dialog>
    </>
  );
}
