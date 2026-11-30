/*
  Writes one row per project from projects.js (video on the left, story on the right),
  then plays each video, muted, while it is on screen.
*/
(function(){
const P=window.PROJECTS||[];
const V='5'; /* bump when a video file is replaced, so browsers fetch the new one */
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

document.getElementById('work').innerHTML=P.map(p=>{
  const clips=p.images.filter(i=>i[2]==='video'||i[2]==='sound');
  const many=clips.length>1,sound=clips.some(c=>c[2]==='sound');
  return `<section class="row" aria-labelledby="t-${p.id}">
    <div class="media">${clips.map(([k,alt])=>
      `<div class="print${many?' tall':''}"><video src="img/${k}.mp4?v=${V}" poster="img/${k}.jpg?v=${V}" muted loop playsinline preload="none" aria-label="${esc(alt)}"></video></div>`).join('')}</div>
    <div class="words">
      <div class="mono">${esc(p.side)} · ${esc(p.kind)}</div>
      <h2 id="t-${p.id}">${esc(p.title)}</h2>
      <p class="idea">${esc(p.idea)}</p>
      ${p.beats.map(b=>`<div class="beat"><h3>${esc(b[0])}</h3><p>${esc(b[1])}</p></div>`).join('')}
      <dl>${p.credits.map(c=>`<dt>${esc(c[0])}</dt><dd>${esc(c[1])}</dd>`).join('')}</dl>
      ${p.link?`<a class="try" href="${p.link}" target="_blank" rel="noopener">Try it ↗</a>`:''}
      ${sound?`<br><button class="sound" aria-pressed="false">Sound on</button>`:''}
    </div>
  </section>`}).join('');

/* play what is visible, pause what is not */
const videos=[...document.querySelectorAll('video')];
if(!reduce&&'IntersectionObserver' in window){
  const io=new IntersectionObserver(es=>es.forEach(e=>{const v=e.target;
    if(e.isIntersecting){const p=v.play();if(p)p.catch(()=>{})}else v.pause()}),{threshold:.3});
  videos.forEach(v=>io.observe(v));
}
/* the one clip with sound starts muted; this button turns it on */
document.querySelectorAll('.sound').forEach(b=>b.addEventListener('click',()=>{
  const v=b.closest('.row').querySelector('video'),on=v.muted;
  v.muted=!on;b.textContent=on?'Sound off':'Sound on';b.setAttribute('aria-pressed',on);
  if(on&&v.paused){const p=v.play();if(p)p.catch(()=>{})}
}));
})();
