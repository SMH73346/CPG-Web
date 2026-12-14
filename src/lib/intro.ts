/* The cinematic intro (Home only). Shared by the early <head> script, SiteIntro and HackModal.

   html.intro-on    the intro is covering the page
   html.intro-open  the two screens are sliding apart

   The decision to play is made before first paint, so the site never flashes up first. */

export const INTRO_DONE = 'cpg:intro-done';

/** Inline in <head>. Plays on every load of Home (first visit, refresh, reload). Never with reduced
    motion, data saver or a link to a section (/#packages). If the site's JavaScript hasn't taken
    over after 6s, the intro steps aside. Arriving at Home from another page (e.g. the header logo)
    is handled by SiteIntro, with introWanted() below. */
export const INTRO_HEAD_SCRIPT = `(function(d,w){d.classList.add('js');try{
if(location.pathname!=='/'||location.hash)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(navigator.connection&&navigator.connection.saveData)return;
d.classList.add('intro-on');
setTimeout(function(){if(!w.__cpgIntro)d.classList.remove('intro-on')},6000);
}catch(e){}})(document.documentElement,window)`;

/** the same test as the <head> script */
export function introWanted() {
  if (location.pathname !== '/' || location.hash) return false;
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;
  const c = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
  return !c?.saveData;
}

export function introIsOn() {
  return document.documentElement.classList.contains('intro-on');
}
