import { useEffect } from 'react';

/**
 * Revela elementos `.reveal` quando entram na tela, uma única vez.
 * O CSS só esconde esses elementos se houver JS e movimento ligado,
 * então o conteúdo nunca some para quem não tem animação.
 */
export function useReveal() {
  useEffect(() => {
    const items = document.querySelectorAll('.reveal');
    if (!('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.1 },
    );

    items.forEach((el) => observer.observe(el));

    // Quem navega pelo teclado não pode cair num elemento invisível.
    const onFocusIn = (event) => {
      const target = event.target.closest('.reveal');
      if (target) target.classList.add('is-visible');
    };
    document.addEventListener('focusin', onFocusIn);

    return () => {
      observer.disconnect();
      document.removeEventListener('focusin', onFocusIn);
    };
  }, []);
}
