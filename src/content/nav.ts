/**
 * Course sidebar collapse: a data-nav attribute on <html> (styled in app/globals.css) and a localStorage entry,
 * mirroring src/theme/theme.ts so a collapsed sidebar never flashes open on reload.
 */
const KEY = "nav";
const COLLAPSED = "collapsed";

/** Runs in <head> before first paint so a saved choice never flashes the opposite state. */
export const navBootScript = `(function(){try{if(localStorage.getItem(${JSON.stringify(KEY)})===${JSON.stringify(COLLAPSED)})document.documentElement.dataset.nav=${JSON.stringify(COLLAPSED)}}catch(e){}})()`;

export function readNavCollapsed(): boolean {
  return document.documentElement.dataset.nav === COLLAPSED;
}

function setAttribute(collapsed: boolean) {
  if (collapsed) document.documentElement.dataset.nav = COLLAPSED;
  else delete document.documentElement.dataset.nav;
}

export function setNavCollapsed(collapsed: boolean) {
  setAttribute(collapsed);
  try {
    localStorage.setItem(KEY, collapsed ? COLLAPSED : "open");
  } catch {
    // Storage blocked (private mode): the choice lasts for this page only.
  }
}

/** Notifies on attribute changes in this tab and follows the choice made in other tabs. */
export function subscribeNav(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-nav"] });
  const onStorage = (event: StorageEvent) => {
    if (event.key === KEY || event.key === null) setAttribute(event.key !== null && event.newValue === COLLAPSED);
  };
  window.addEventListener("storage", onStorage);
  return () => {
    observer.disconnect();
    window.removeEventListener("storage", onStorage);
  };
}
