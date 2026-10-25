/**
 * Appearance settings: theme, font, text size and spacing. Each is a data-* attribute on <html> (styled in
 * app/globals.css) and a localStorage entry; the defaults have no attribute, so a page without JavaScript or storage
 * looks right.
 */
export const APPEARANCE = {
  theme: { values: ["dark", "light", "evening"], fallback: "dark" },
  font: { values: ["standard", "readable"], fallback: "standard" },
  size: { values: ["s", "m", "l"], fallback: "m" },
  spacing: { values: ["normal", "wide"], fallback: "normal" },
} as const;

export type Setting = keyof typeof APPEARANCE;
export type SettingValue<S extends Setting> = (typeof APPEARANCE)[S]["values"][number];
export type Appearance = { [S in Setting]: SettingValue<S> };

const settings = Object.keys(APPEARANCE) as Setting[];
const allowed = (setting: Setting, value: unknown): value is string => (APPEARANCE[setting].values as readonly string[]).includes(value as string);

/**
 * Runs in <head> before first paint so a saved choice never flashes the defaults. Only listed values are applied
 * (the stored text never reaches the page otherwise).
 */
export const themeBootScript = `(function(){try{var s=${JSON.stringify(Object.fromEntries(settings.map((k) => [k, APPEARANCE[k]])))};for(var k in s){var v=localStorage.getItem(k);if(v&&v!==s[k].fallback&&s[k].values.indexOf(v)>=0)document.documentElement.dataset[k]=v}}catch(e){}})()`;

export function readSetting<S extends Setting>(setting: S): SettingValue<S> {
  const value = document.documentElement.dataset[setting];
  return (allowed(setting, value) ? value : APPEARANCE[setting].fallback) as SettingValue<S>;
}

function setAttribute(setting: Setting, value: string) {
  const root = document.documentElement;
  if (value === APPEARANCE[setting].fallback || !allowed(setting, value)) delete root.dataset[setting];
  else root.dataset[setting] = value;
}

export function applySetting<S extends Setting>(setting: S, value: SettingValue<S>) {
  setAttribute(setting, value);
  try {
    localStorage.setItem(setting, value);
  } catch {
    // Storage blocked (private mode): the choice lasts for this page only.
  }
}

/** Notifies on attribute changes in this tab and follows the choices made in other tabs. */
export function subscribeAppearance(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: settings.map((s) => `data-${s}`) });
  const onStorage = (event: StorageEvent) => {
    // key is null when the other tab cleared all storage.
    for (const s of settings) if (event.key === s || event.key === null) setAttribute(s, event.key === null ? APPEARANCE[s].fallback : (event.newValue ?? APPEARANCE[s].fallback));
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}
