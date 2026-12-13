import photo from '../assets/bruno-lion.jpg';
import cardPersonal from '../assets/card-personal.jpg';
import cardTurma from '../assets/card-turma.jpg';
import {
  adaptation,
  benefits,
  credentials,
  schedule,
  steps,
  testimonials,
  whatsappMessage,
} from '../content';
import { ArrowIcon, LionMark, WhatsAppIcon } from './Icons';
import { ButtonLink, InfoCard, PendingNote, SectionHeader } from './ui';

/* ── 1. Escolha do serviço ───────────────────────────────────────────── */
export function ServiceChooser() {
  return (
    <section className="section" aria-labelledby="escolha-titulo">
      <div className="container stack-xl">
        <SectionHeader
          id="escolha-titulo"
          eyebrow="Escolha o seu"
          title="Dois jeitos de treinar comigo"
          description="Pode começar pelo personal, pela turma ou pelos dois. Toque no que combina com você e a gente conversa."
        />
        <ul className="service-grid">
          <li className="service-card reveal" style={{ '--i': 0 }}>
            <figure className="service-card__media">
              <img
                src={cardPersonal}
                width="1200"
                height="900"
                loading="lazy"
                decoding="async"
                style={{ objectPosition: '50% 30%' }}
                alt="Homem idoso sorrindo enquanto levanta halteres, ao lado de uma mulher que também treina."
              />
            </figure>
            <div className="service-card__body">
              <p className="service-card__number" aria-hidden="true">
                01
              </p>
              <h3 className="service-card__title">Personal para idosos</h3>
              <p className="service-card__text">
                Atendimento individual, só você e o professor. Movimento adaptado ao seu corpo, no horário
                combinado. Em casa, no condomínio ou na academia.
              </p>
              <ButtonLink variant="success" href={whatsappMessage('o personal para idosos')} icon={<WhatsAppIcon />}>
                Conversar sobre o personal
              </ButtonLink>
            </div>
          </li>
          <li className="service-card reveal" style={{ '--i': 1 }}>
            <figure className="service-card__media">
              <img
                src={cardTurma}
                width="1600"
                height="717"
                loading="lazy"
                decoding="async"
                alt="Alunos de quimono treinando jiu-jitsu num tatame azul, enquanto outros observam."
              />
            </figure>
            <div className="service-card__body">
              <p className="service-card__number" aria-hidden="true">
                02
              </p>
              <h3 className="service-card__title">Turma de jiu-jitsu</h3>
              <p className="service-card__text">
                Aula em grupo, em horário fixo. Para aprender jiu-jitsu do começo, sem pressa e sem competição. Na
                academia no Méier.
              </p>
              <ButtonLink variant="dark" href="#turma" icon={<ArrowIcon />}>
                Ver horários da turma
              </ButtonLink>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}

/* ── 2. Sobre o professor ────────────────────────────────────────────── */
export function About() {
  return (
    <section className="section" aria-labelledby="professor-titulo">
      <div className="container about">
        <figure className="about__photo reveal">
          <img
            src={photo}
            width="798"
            height="1176"
            loading="lazy"
            decoding="async"
            alt="Bruno Lion sorrindo, de quimono branco e faixa preta."
          />
        </figure>
        <div className="about__content stack-lg">
          <SectionHeader id="professor-titulo" eyebrow="O professor" title="Quem é o Bruno Lion" />
          <ul className="card-grid card-grid--2">
            {credentials.map((item, i) => (
              <InfoCard key={item.title} as="li" index={i} title={item.title}>
                {item.text}
              </InfoCard>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/* ── 3. Personal para idosos ─────────────────────────────────────────── */
export function Personal() {
  return (
    <section id="personal" className="section section--dark personal" data-surface="dark" aria-labelledby="personal-titulo">
      <LionMark className="personal__watermark" />
      <div className="container stack-xl personal__inner">
        <SectionHeader
          id="personal-titulo"
          eyebrow="Personal para idosos"
          title="Treino individual, no ritmo do seu corpo"
          description="Atendimento só para você, com movimento adaptado. Em casa, no condomínio ou na academia."
        />

        <ul className="card-grid card-grid--4 benefits">
          {benefits.map((item, i) => (
            <InfoCard key={item.title} as="li" index={i} title={item.title}>
              {item.text}
            </InfoCard>
          ))}
        </ul>

        <div className="adaptation">
          <h3 className="adaptation__title reveal">Como adapto para limitação articular</h3>
          <div className="adaptation__text stack-md reveal">
            {adaptation.map((p) => (
              <p key={p}>{p}</p>
            ))}
            <div>
              <ButtonLink variant="success" href={whatsappMessage('o personal para idosos')} icon={<WhatsAppIcon />}>
                Conversar sobre o personal
              </ButtonLink>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ── 4. Turma de jiu-jitsu ───────────────────────────────────────────── */
export function Classes() {
  return (
    <section id="turma" className="section" aria-labelledby="turma-titulo">
      <div className="container stack-xl">
        <SectionHeader
          id="turma-titulo"
          eyebrow="Turma de jiu-jitsu"
          title="Aula em grupo, do começo e sem competição"
          description="Turma de adultos e juvenil no Centro de Treinamento Winner, no Méier. Iniciante é bem-vindo."
        />
        <div className="schedule reveal">
          <table className="schedule__table">
            <caption className="sr-only">Horários da turma de jiu-jitsu</caption>
            <thead>
              <tr>
                <th scope="col">Turma</th>
                <th scope="col">Dias</th>
                <th scope="col">Horário</th>
              </tr>
            </thead>
            <tbody>
              {schedule.map((row) => (
                <tr key={row.day}>
                  <td data-label="Turma">{row.group}</td>
                  <td data-label="Dia">{row.day}</td>
                  <td data-label="Horário">{row.time}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="reveal">
          <ButtonLink variant="success" href={whatsappMessage('a turma de jiu-jitsu')} icon={<WhatsAppIcon />}>
            Marcar aula na turma
          </ButtonLink>
        </div>
      </div>
    </section>
  );
}

/* ── 5. Primeira aula ────────────────────────────────────────────────── */
export function FirstLesson() {
  return (
    <section className="section section--subtle" aria-labelledby="primeira-aula-titulo">
      <div className="container stack-xl">
        <SectionHeader
          id="primeira-aula-titulo"
          eyebrow="Primeira aula"
          title="Como é a primeira aula"
          description="A primeira aula é gratuita e sem compromisso. São só três passos."
        />
        <ol className="steps">
          {steps.map((step, i) => (
            <li key={step.title} className="step-card reveal" style={{ '--i': i }}>
              {/* A <ol> já anuncia a ordem para leitores de tela; o número grande é visual. */}
              <span className="step-card__number" aria-hidden="true">
                {String(i + 1).padStart(2, '0')}
              </span>
              <h3 className="info-card__title">{step.title}</h3>
              {step.text && <p className="info-card__text">{step.text}</p>}
              {step.pending && <PendingNote>{step.pending}</PendingNote>}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/* ── 6. Depoimentos ──────────────────────────────────────────────────── */
export function Testimonials() {
  return (
    <section className="section" aria-labelledby="depoimentos-titulo">
      <div className="container stack-xl">
        <SectionHeader
          id="depoimentos-titulo"
          eyebrow="Quem já treina"
          title="O que dizem os alunos"
          description="Depoimentos de alunos da mesma faixa etária, separados por serviço."
        />
        <ul className="quote-grid">
          {testimonials.map((t, i) => (
            <li key={t.author} className="reveal" style={{ '--i': i }}>
              <figure className="quote">
                <span className="quote__mark" aria-hidden="true">
                  “
                </span>
                <blockquote className="quote__text">
                  {t.quote ? <p>{t.quote}</p> : <PendingNote>{t.pending}</PendingNote>}
                </blockquote>
                <figcaption className="quote__author">{t.author}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
