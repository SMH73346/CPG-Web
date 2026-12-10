/* The cinematic intro (Home only). Shared by the early <head> script, SiteIntro and HackModal.

   html.intro-on    the intro is covering the page
   html.intro-open  the curtains are parting (the page underneath is making its entrance)

   The decision to play is made before first paint, so the site never flashes up first. */

export const INTRO_KEY = 'cpg-intro-seen';
export const INTRO_DONE = 'cpg:intro-done';

/** Inline in <head>. Plays on the first Home load of a browser-tab session; add ?intro to any
    Home URL to replay it. Never with reduced motion, data saver or a link to a section (/#packages).
    If the site's JavaScript hasn't taken over after 6s, the intro steps aside. */
export const INTRO_HEAD_SCRIPT = `(function(d,w){d.classList.add('js');try{
if(location.pathname!=='/'||location.hash)return;
if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
if(navigator.connection&&navigator.connection.saveData)return;
if(sessionStorage.getItem('${INTRO_KEY}')&&!/[?&]intro\\b/.test(location.search))return;
sessionStorage.setItem('${INTRO_KEY}','1');
d.classList.add('intro-on');
setTimeout(function(){if(!w.__cpgIntro)d.classList.remove('intro-on')},6000);
}catch(e){}})(document.documentElement,window)`;

export function introIsOn() {
  return document.documentElement.classList.contains('intro-on');
}
