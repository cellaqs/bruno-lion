import { createContext, useCallback, useContext, useEffect, useState } from 'react';

const root = document.documentElement;

/*
 * Cada preferência vira um atributo data-* no <html> (o CSS reage a ele)
 * e fica salva no aparelho. O valor inicial já foi aplicado pelo script
 * do index.html, antes da primeira pintura, para a página não "piscar".
 */
export const PREFS = {
  text: { attr: 'text', key: 'bl:text', values: ['a', 'a-plus', 'a-plus-plus'], fallback: 'a' },
  spacing: { attr: 'spacing', key: 'bl:spacing', values: ['normal', 'wide'], fallback: 'normal' },
  theme: { attr: 'theme', key: 'bl:theme', values: ['default', 'contrast', 'calm', 'cvd'], fallback: 'default' },
  layout: { attr: 'layout', key: 'bl:layout', values: ['default', 'focus'], fallback: 'default' },
  motion: { attr: 'motion', key: 'bl:motion', values: ['full', 'reduce'], fallback: 'full' },
};

const osReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const osMoreContrast = () => window.matchMedia('(prefers-contrast: more)').matches;

function save(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* modo privado ou armazenamento bloqueado: a preferência vale só nesta visita */
  }
}

function forget(key) {
  try {
    localStorage.removeItem(key);
  } catch {
    /* ignora */
  }
}

function readAll() {
  const state = {};
  for (const [name, p] of Object.entries(PREFS)) {
    const v = root.dataset[p.attr];
    state[name] = p.values.includes(v) ? v : p.fallback;
  }
  return state;
}

/** Valores "de fábrica": movimento e contraste seguem a configuração do sistema. */
export function defaultPrefs() {
  return {
    text: 'a',
    spacing: 'normal',
    theme: osMoreContrast() ? 'contrast' : 'default',
    layout: 'default',
    motion: osReducedMotion() ? 'reduce' : 'full',
  };
}

/**
 * Perfis: pontos de partida baseados em estudo, não "modos mágicos".
 * Cada um só muda o que faz sentido para aquela necessidade e mantém o resto;
 * depois a pessoa ajusta item por item.
 */
export const PROFILES = {
  default: () => defaultPrefs(),
  // Visão cansada (comum depois dos 60): texto no maior tamanho e mais espaço entre linhas.
  older: (s) => ({ ...s, text: 'a-plus-plus', spacing: 'wide' }),
  // Menos estímulos (autismo, TDAH, fadiga): uma coluna, cores suaves, sem animação.
  calm: (s) => ({ ...s, theme: 'calm', layout: 'focus', motion: 'reduce', spacing: 'wide' }),
  // Daltonismo: troca vermelho/verde por azul/laranja.
  cvd: (s) => ({ ...s, theme: 'cvd' }),
};

const same = (a, b) => Object.keys(PREFS).every((k) => a[k] === b[k]);

/** Perfis cujas escolhas já estão todas aplicadas (podem ser vários ao mesmo tempo). */
export function activeProfiles(state) {
  if (same(state, PROFILES.default())) return ['default'];
  return ['older', 'calm', 'cvd'].filter((name) => same(state, PROFILES[name](state)));
}

const PreferencesContext = createContext(null);

export function usePreferencesState() {
  const [prefs, setPrefsState] = useState(readAll);

  const apply = useCallback((next) => {
    for (const [name, p] of Object.entries(PREFS)) {
      root.dataset[p.attr] = next[name];
      save(p.key, next[name]);
    }
    setPrefsState(next);
  }, []);

  const setPref = useCallback((name, value) => {
    setPrefsState((current) => {
      const next = { ...current, [name]: value };
      root.dataset[PREFS[name].attr] = value;
      save(PREFS[name].key, value);
      return next;
    });
  }, []);

  const reset = useCallback(() => {
    const next = defaultPrefs();
    for (const [name, p] of Object.entries(PREFS)) {
      root.dataset[p.attr] = next[name];
      forget(p.key);
    }
    setPrefsState(next);
  }, []);

  // Se a pessoa nunca escolheu, o movimento acompanha o sistema em tempo real.
  useEffect(() => {
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    const onChange = () => {
      let stored = null;
      try {
        stored = localStorage.getItem(PREFS.motion.key);
      } catch {
        /* ignora */
      }
      if (!stored) {
        const value = media.matches ? 'reduce' : 'full';
        root.dataset.motion = value;
        setPrefsState((current) => ({ ...current, motion: value }));
      }
    };
    media.addEventListener('change', onChange);
    return () => media.removeEventListener('change', onChange);
  }, []);

  return { prefs, setPref, apply, reset };
}

export const PreferencesProvider = PreferencesContext.Provider;

export function usePreferences() {
  return useContext(PreferencesContext);
}
