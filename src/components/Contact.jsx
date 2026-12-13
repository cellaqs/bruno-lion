import { contact, whatsappMessage } from '../content';
import { PhoneIcon, WhatsAppIcon } from './Icons';
import { ButtonLink, SectionHeader } from './ui';

export function Contact() {
  return (
    <section id="contato" className="section section--dark" data-surface="dark" aria-labelledby="contato-titulo">
      <div className="container stack-xl">
        <SectionHeader
          id="contato-titulo"
          eyebrow="Primeira aula"
          title="Comece pela aula gratuita"
          description="Escreva ou ligue. Diga se quer turma ou personal, e eu respondo com os horários livres."
        />
        <div className="contact__actions reveal">
          <ButtonLink variant="success" href={whatsappMessage('a aula gratuita')} icon={<WhatsAppIcon />}>
            Conversar no WhatsApp
          </ButtonLink>
          <ButtonLink variant="light" href={contact.phoneHref} icon={<PhoneIcon />}>
            Ligar para o Bruno
          </ButtonLink>
        </div>
        <p className="contact__address reveal">
          Ou venha à academia: {contact.place}, no Méier.
        </p>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer" data-surface="dark">
      <div className="container site-footer__inner">
        <p className="site-footer__logo">
          <span className="sr-only">Bruno Lion</span>
          <span className="logo__mark" aria-hidden="true">
            ///
          </span>
          <span className="site-footer__word" aria-hidden="true">
            Bruno
            <br />
            Lion
          </span>
        </p>
        <dl className="site-footer__info">
          <div>
            <dt>Registro</dt>
            <dd>{contact.cref}</dd>
          </div>
          <div>
            <dt>Contato</dt>
            <dd>
              Telefone: <a href={contact.phoneHref}>{contact.phoneLabel}</a>
            </dd>
            <dd>
              WhatsApp: <a href={contact.whatsapp}>{contact.whatsappLabel}</a>
            </dd>
          </div>
          <div>
            <dt>Endereço</dt>
            <dd>
              <address>
                {contact.place}
                <br />
                {contact.district}
              </address>
            </dd>
          </div>
        </dl>
        <div className="site-footer__links">
          <a className="site-footer__top" href="#acessibilidade">
            Opções de acessibilidade
          </a>
          <a className="site-footer__top" href="#inicio">
            Voltar ao topo
          </a>
        </div>
      </div>
    </footer>
  );
}
