/**
 * Decides once, before first paint, whether decorative motion is allowed.
 * Adds `motion-ok` to <html> unless the visitor prefers reduced motion,
 * has data saver on, or is on a slow (2G/3G) connection. CSS and scripts
 * check this class, so the default (no class) always shows all content.
 * Re-applied after View Transitions, which replace the <html> attributes.
 */
export const motionInitScript = `(function(){
function ok(){try{var r=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
var c=navigator.connection||{};var slow=c.saveData||/(^|-)(2g|3g)$/.test(c.effectiveType||'');
return !r&&!slow}catch(e){return false}}
function apply(){document.documentElement.classList.toggle('motion-ok',ok())}
apply();
if(!window.__sszMotionInit){window.__sszMotionInit=1;document.addEventListener('astro:after-swap',apply);}
})();`;

export function motionAllowed(): boolean {
  return document.documentElement.classList.contains('motion-ok');
}
