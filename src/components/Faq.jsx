import { useId, useState } from 'react';
import { faq } from '../content';
import { PlusMinusIcon } from './Icons';
import { PendingNote, SectionHeader } from './ui';

function FaqItem({ item, defaultOpen }) {
  const [open, setOpen] = useState(defaultOpen);
  const id = useId();
  const buttonId = `${id}-pergunta`;
  const panelId = `${id}-resposta`;

  return (
    <li className={`faq__item${open ? ' is-open' : ''}`}>
      <h3 className="faq__heading">
        <button
          id={buttonId}
          type="button"
          className="faq__question"
          aria-expanded={open}
          aria-controls={panelId}
          onClick={() => setOpen((v) => !v)}
        >
          <span>{item.q}</span>
          <span className="faq__icon">
            <PlusMinusIcon />
          </span>
        </button>
      </h3>
      {/* O painel fica no DOM (para animar a altura), mas `hidden` via inert quando fechado. */}
      <div id={panelId} role="region" aria-labelledby={buttonId} className="faq__panel" inert={open ? undefined : ''}>
        <div className="faq__panel-inner">
          {item.pending ? (
            <PendingNote>{item.a}</PendingNote>
          ) : (
            <p className="faq__answer">{item.a}</p>
          )}
        </div>
      </div>
    </li>
  );
}

export default function Faq() {
  return (
    <section id="perguntas" className="section" aria-labelledby="perguntas-titulo">
      <div className="container container--narrow stack-xl">
        <SectionHeader
          id="perguntas-titulo"
          eyebrow="Perguntas"
          title="Pode perguntar"
          description="As dúvidas mais comuns de quem quer começar. Toque na pergunta para ver a resposta."
        />
        <ul className="faq reveal">
          {faq.map((item, i) => (
            <FaqItem key={item.q} item={item} defaultOpen={i === 0} />
          ))}
        </ul>
      </div>
    </section>
  );
}
