const intro=document.getElementById('intro');
const envelope=document.getElementById('envelope');
const main=document.getElementById('main');
const music=document.getElementById('music');
const toggle=document.getElementById('musicToggle');
let opened=false;
let musicPlaying=false;
function setPlaying(){
  musicPlaying=true;
  toggle.textContent='♫';
  toggle.classList.remove('muted');
  toggle.setAttribute('aria-label','Мусиқани тўхтатиш');
  toggle.title='Мусиқани тўхтатиш';
}
function setPaused(){
  musicPlaying=false;
  toggle.classList.add('muted');
  toggle.setAttribute('aria-label','Мусиқани давом эттириш');
  toggle.title='Мусиқани давом эттириш';
}
function startMusic(){
  music.play().then(setPlaying).catch(setPaused);
}
function pauseMusic(){
  music.pause();
  setPaused();
}
envelope.addEventListener('click',()=>{
  if(opened)return;
  opened=true;
  startMusic();
  envelope.classList.add('open');
  setTimeout(()=>{
    intro.classList.add('done');
    main.classList.add('visible');
    main.setAttribute('aria-hidden','false');
    document.body.classList.remove('locked');
    toggle.classList.add('show');
  },1750);
});
toggle.addEventListener('click',()=>musicPlaying?pauseMusic():startMusic());
music.addEventListener('pause',()=>{if(!music.ended)setPaused()});
const target=new Date('2026-12-12T18:00:00+05:00').getTime();
const pad=n=>String(n).padStart(2,'0');
function tick(){
  const distance=Math.max(0,target-Date.now());
  document.getElementById('days').textContent=pad(Math.floor(distance/86400000));
  document.getElementById('hours').textContent=pad(Math.floor(distance/3600000)%24);
  document.getElementById('minutes').textContent=pad(Math.floor(distance/60000)%60);
  document.getElementById('seconds').textContent=pad(Math.floor(distance/1000)%60);
  if(distance===0)document.getElementById('countdown-message').textContent='Бахтли кунимиз муборак!';
}
tick();
setInterval(tick,1000);
