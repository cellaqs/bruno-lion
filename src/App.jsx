import Header from './components/Header';
import Hero from './components/Hero';
import AccessibilityMenu from './components/AccessibilityMenu';
import Faq from './components/Faq';
import { Contact, Footer } from './components/Contact';
import { About, Classes, FirstLesson, Personal, ServiceChooser, Testimonials } from './components/Sections';
import { pageIndex } from './content';
import { PreferencesProvider, usePreferencesState } from './hooks/usePreferences';
import { useReveal } from './hooks/useReveal';

/** Índice da página: só aparece no layout "Leitura focada" (o CSS esconde nos outros). */
function PageIndex() {
  return (
    <nav className="page-index" aria-labelledby="page-index-title">
      <div className="container">
        <h2 id="page-index-title" className="page-index__title">
          Nesta página
        </h2>
        <ol className="page-index__list">
          {pageIndex.map((item) => (
            <li key={item.href}>
              <a href={item.href}>{item.label}</a>
            </li>
          ))}
        </ol>
      </div>
    </nav>
  );
}

export default function App() {
  const preferences = usePreferencesState();
  useReveal();

  return (
    <PreferencesProvider value={preferences}>
      <a className="skip-link" href="#conteudo">
        Pular para o conteúdo
      </a>
      <div id="inicio" tabIndex={-1} />
      <Header />
      <main id="conteudo" tabIndex={-1}>
        <Hero />
        <PageIndex />
        <ServiceChooser />
        <About />
        <Personal />
        <Classes />
        <FirstLesson />
        <Testimonials />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <AccessibilityMenu />
    </PreferencesProvider>
  );
}
