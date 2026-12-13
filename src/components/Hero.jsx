import hero from '../assets/hero-treino.jpg';
import hero1200 from '../assets/hero-treino-1200.jpg';

export default function Hero() {
  return (
    <section className="hero" aria-labelledby="titulo-principal">
      <img
        className="hero__image"
        src={hero}
        srcSet={`${hero1200} 1200w, ${hero} 2400w`}
        sizes="100vw"
        width="2400"
        height="1350"
        alt="Dois alunos de quimono branco treinando jiu-jitsu no tatame."
        fetchpriority="high"
      />
      <div className="hero__scrim" aria-hidden="true" />
      <div className="container hero__content">
        <h1 id="titulo-principal" className="hero__title">
          <span className="hero__slashes" aria-hidden="true">
            <span>/</span>
            <span>/</span>
            <span>/</span>
          </span>
          <span className="hero__name">Bruno Lion</span>
          <span className="sr-only">: personal para idosos e turma de jiu-jitsu no Méier</span>
        </h1>
      </div>
    </section>
  );
}
