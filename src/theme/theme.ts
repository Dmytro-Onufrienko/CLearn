export type Theme = "dark" | "light";

const KEY = "theme";

/**
 * Runs in <head> before first paint so a saved light theme never flashes dark.
 * Only the exact value "light" is applied; anything else keeps the dark default.
 */
export const themeBootScript = `(function(){try{if(localStorage.getItem("${KEY}")==="light")document.documentElement.dataset.theme="light"}catch(e){}})()`;

export function readTheme(): Theme {
  return document.documentElement.dataset.theme === "light" ? "light" : "dark";
}

function setAttribute(theme: Theme) {
  const root = document.documentElement;
  if (theme === "light") root.dataset.theme = "light";
  else delete root.dataset.theme;
}

export function applyTheme(theme: Theme) {
  setAttribute(theme);
  try {
    localStorage.setItem(KEY, theme);
  } catch {
    // Storage blocked (private mode): the choice lasts for this page only.
  }
}

/** Notifies on attribute changes in this tab and follows the choice made in other tabs. */
export function subscribeTheme(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  const onStorage = (event: StorageEvent) => {
    // key is null when the other tab cleared all storage.
    if (event.key === KEY || event.key === null) setAttribute(event.newValue === "light" ? "light" : "dark");
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}
