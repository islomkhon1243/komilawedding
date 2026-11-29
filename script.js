const intro=document.getElementById('intro');
const envelope=document.getElementById('envelope');
const main=document.getElementById('main');
const music=document.getElementById('music');
const toggle=document.getElementById('musicToggle');
const petalLayer=document.getElementById('petals');
let opened=false;
let musicPlaying=false;

function setPlaying(){
  musicPlaying=true;
  toggle.textContent='♫';
  toggle.classList.remove('muted');
  toggle.setAttribute('aria-label','Остановить музыку');
  toggle.title='Остановить музыку';
}
function setPaused(){
  musicPlaying=false;
  toggle.classList.add('muted');
  toggle.setAttribute('aria-label','Включить музыку');
  toggle.title='Включить музыку';
}
function startMusic(){
  music.play().then(setPlaying).catch(setPaused);
}
function pauseMusic(){
  music.pause();
  setPaused();
}
function createPetals(){
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const count=window.innerWidth<600?16:28;
  for(let i=0;i<count;i++){
    const petal=document.createElement('i');
    petal.className='petal';
    petal.style.left=`${Math.random()*100}%`;
    petal.style.setProperty('--duration',`${10+Math.random()*12}s`);
    petal.style.setProperty('--delay',`${-Math.random()*20}s`);
    petal.style.setProperty('--drift',`${Math.round((Math.random()-.5)*260)}px`);
    petal.style.setProperty('--spin',`${Math.round(360+Math.random()*720)}deg`);
    petal.style.setProperty('--scale',`${.55+Math.random()*.8}`);
    petal.style.setProperty('--opacity',`${.4+Math.random()*.45}`);
    petalLayer.appendChild(petal);
  }
}
envelope.addEventListener('click',()=>{
  if(opened)return;
  opened=true;
  startMusic();
  createPetals();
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
  if(distance===0)document.getElementById('countdown-message').textContent='Сегодня наш счастливый день!';
}
tick();
setInterval(tick,1000);
