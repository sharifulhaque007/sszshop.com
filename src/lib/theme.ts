/**
 * Theme: Light / Dark / System (default System).
 *
 * - The choice is saved in localStorage under `ssz-theme`.
 * - `themeInitScript` runs inline in <head> BEFORE first paint, so the page never
 *   flashes the wrong theme. It also exposes `window.sszTheme` for the switch,
 *   follows the OS live in System mode, and re-applies after View Transitions.
 */

export const THEME_STORAGE_KEY = 'ssz-theme';
export const THEME_PREFS = ['light', 'dark', 'system'] as const;
export type ThemePref = (typeof THEME_PREFS)[number];
export type ResolvedTheme = 'light' | 'dark';

/** Browser bar colours, matching `--paper` in tokens.css. */
export const THEME_COLORS: Record<ResolvedTheme, string> = {
  light: '#F5F6FA',
  dark: '#0D1230',
};

export function parseThemePref(value: unknown): ThemePref {
  return value === 'light' || value === 'dark' ? value : 'system';
}

export function resolveTheme(pref: ThemePref, systemPrefersDark: boolean): ResolvedTheme {
  if (pref === 'system') return systemPrefersDark ? 'dark' : 'light';
  return pref;
}

type StorageLike = Pick<Storage, 'getItem' | 'setItem' | 'removeItem'>;

/** Read the saved preference. Private mode or blocked storage falls back to System. */
export function readThemePref(storage: StorageLike | undefined): ThemePref {
  try {
    return parseThemePref(storage?.getItem(THEME_STORAGE_KEY));
  } catch {
    return 'system';
  }
}

/** Save the preference. System is stored too, so the choice is explicit. */
export function writeThemePref(storage: StorageLike | undefined, pref: ThemePref): void {
  try {
    storage?.setItem(THEME_STORAGE_KEY, parseThemePref(pref));
  } catch {
    // Storage can be blocked (private mode, full quota). The theme still applies for this visit.
  }
}

/** Event fired on `document` whenever the theme preference changes. */
export const THEME_CHANGE_EVENT = 'ssz-theme-change';

declare global {
  interface Window {
    sszTheme?: {
      get: () => ThemePref;
      set: (pref: ThemePref) => void;
    };
  }
}

/**
 * Inline <head> script. Kept tiny and dependency-free. It must stay in sync with
 * the helpers above: the e2e tests check the real behaviour in a browser.
 */
export const themeInitScript = `(function(){
var K=${JSON.stringify(THEME_STORAGE_KEY)},C=${JSON.stringify(THEME_COLORS)},E=${JSON.stringify(THEME_CHANGE_EVENT)};
var mq=window.matchMedia('(prefers-color-scheme: dark)');
function read(){try{var v=localStorage.getItem(K);return v==='light'||v==='dark'?v:'system'}catch(e){return 'system'}}
function apply(p){var t=p==='system'?(mq.matches?'dark':'light'):p,r=document.documentElement;
r.setAttribute('data-theme',t);r.setAttribute('data-theme-pref',p);r.style.colorScheme=t;
var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',C[t]);}
apply(read());
if(window.sszTheme)return;
window.sszTheme={get:read,set:function(p){p=p==='light'||p==='dark'?p:'system';
try{localStorage.setItem(K,p)}catch(e){}apply(p);document.dispatchEvent(new CustomEvent(E,{detail:p}));}};
var onSys=function(){if(read()==='system')apply('system')};
if(mq.addEventListener)mq.addEventListener('change',onSys);else if(mq.addListener)mq.addListener(onSys);
document.addEventListener('astro:after-swap',function(){apply(read())});
window.addEventListener('storage',function(e){if(e.key===K){var p=read();apply(p);document.dispatchEvent(new CustomEvent(E,{detail:p}));}});
})();`;
