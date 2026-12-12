import { useId, useSyncExternalStore } from 'react';
import { Monitor, Moon, Sun } from 'lucide-react';
import { THEME_CHANGE_EVENT, readThemePref, type ThemePref } from '@/lib/theme';

const OPTIONS: { value: ThemePref; label: string; Icon: typeof Sun }[] = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
  { value: 'system', label: 'System', Icon: Monitor },
];

function subscribe(onChange: () => void) {
  document.addEventListener(THEME_CHANGE_EVENT, onChange);
  return () => document.removeEventListener(THEME_CHANGE_EVENT, onChange);
}

const getSnapshot = (): ThemePref => window.sszTheme?.get() ?? readThemePref(window.localStorage);
const getServerSnapshot = (): ThemePref => 'system';

interface Props {
  /** Show text next to the icons (mobile menu). Desktop shows icons with hidden text. */
  showLabels?: boolean;
  className?: string;
}

/**
 * Light / Dark / System switch. Native radio inputs give keyboard support
 * (arrow keys) and screen reader announcements for free.
 */
export default function ThemeSwitch({ showLabels = false, className = '' }: Props) {
  const name = useId();
  const pref = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  return (
    <fieldset
      className={`inline-flex items-center gap-0.5 rounded-full border border-line bg-surface p-0.5 ${className}`}
      data-testid="theme-switch"
    >
      <legend className="sr-only">Colour theme</legend>
      {OPTIONS.map(({ value, label, Icon }) => (
        <label
          key={value}
          title={showLabels ? undefined : label}
          className="relative inline-flex cursor-pointer items-center rounded-full has-[input:focus-visible]:outline-2 has-[input:focus-visible]:outline-offset-1 has-[input:focus-visible]:outline-focus"
        >
          <input
            type="radio"
            name={name}
            value={value}
            checked={pref === value}
            onChange={() => window.sszTheme?.set(value)}
            className="peer absolute inset-0 z-10 m-0 cursor-pointer appearance-none rounded-full opacity-0"
          />
          <span
            className={`inline-flex min-h-9 min-w-9 items-center justify-center gap-1.5 rounded-full text-sm font-medium text-muted transition-colors peer-checked:bg-primary peer-checked:text-on-primary hover:text-ink peer-checked:hover:text-on-primary ${
              showLabels ? 'px-3.5' : 'px-2'
            }`}
          >
            <Icon aria-hidden="true" size={17} strokeWidth={2} />
            <span className={showLabels ? '' : 'sr-only'}>{label}</span>
          </span>
        </label>
      ))}
    </fieldset>
  );
}
