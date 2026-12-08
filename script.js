const menuButton=document.querySelector('.menu-toggle');
const navLinks=document.querySelector('.nav-links');
menuButton?.addEventListener('click',()=>{const open=navLinks.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(open));menuButton.setAttribute('aria-label',open?'Close menu':'Open menu')});
navLinks?.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{navLinks.classList.remove('open');menuButton?.setAttribute('aria-expanded','false')}));
const themeButton=document.querySelector('.theme-toggle');
themeButton?.addEventListener('click',()=>{const light=document.body.classList.toggle('light-theme');document.querySelector('.theme-icon').textContent=light?'☾':'☼';themeButton.setAttribute('aria-label',light?'Switch to dark theme':'Switch to light theme')});
document.querySelector('#year').textContent=new Date().getFullYear();
const revealItems=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window){const observer=new IntersectionObserver((entries,obs)=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add('visible');obs.unobserve(entry.target)}}),{threshold:.12});revealItems.forEach(el=>observer.observe(el))}else revealItems.forEach(el=>el.classList.add('visible'));
// Gentle pointer parallax on the hero artwork; disabled for touch and reduced-motion users.
const hero=document.querySelector('.hero-visual');const character=document.querySelector('.hero-character');
if(hero&&character&&matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){hero.addEventListener('pointermove',e=>{const r=hero.getBoundingClientRect();const x=(e.clientX-r.left)/r.width-.5;const y=(e.clientY-r.top)/r.height-.5;character.style.translate=`${x*12}px ${y*9}px`});hero.addEventListener('pointerleave',()=>{character.style.translate='0 0'})}


// Create a gentle stream of floating code glyphs in the background.
const glyphField=document.querySelector('.glyph-field');
if(glyphField&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  const glyphs=['{ }','</>','01','✦','*','λ','JS','<>','∑','//',';','0'];
  for(let i=0;i<25;i++){
    const glyph=document.createElement('span');
    glyph.className='glyph';glyph.textContent=glyphs[i%glyphs.length];
    glyph.style.setProperty('--x',`${(i*37)%100}%`);
    glyph.style.setProperty('--size',`${10+(i%4)*5}px`);
    glyph.style.setProperty('--duration',`${15+(i%8)*2}s`);
    glyph.style.setProperty('--delay',`${-(i%16)*1.7}s`);
    glyph.style.setProperty('--drift',`${((i%7)-3)*34}px`);
    glyphField.appendChild(glyph);
  }
}

// Tiny sparkle trail on desktop pointers; throttled to keep it lightweight.
if(matchMedia('(pointer:fine)').matches&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
  let lastSpark=0;
  document.addEventListener('pointermove',e=>{
    const now=performance.now();if(now-lastSpark<95)return;lastSpark=now;
    const dot=document.createElement('i');dot.className='pointer-spark';
    dot.style.left=`${e.clientX}px`;dot.style.top=`${e.clientY}px`;
    document.body.appendChild(dot);dot.addEventListener('animationend',()=>dot.remove(),{once:true});
  },{passive:true});
}
