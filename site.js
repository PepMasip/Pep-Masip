let playing=null;document.querySelectorAll('.video').forEach(a=>a.addEventListener('click',e=>{
if(e.metaKey||e.ctrlKey||e.shiftKey||(location.protocol==='file:'&&'yt' in a.dataset))return;e.preventDefault();
const f=document.createElement('iframe');f.src=a.dataset.embed;f.title=a.dataset.title;f.allow='autoplay; encrypted-media; fullscreen; picture-in-picture';f.allowFullscreen=true;f.referrerPolicy='strict-origin-when-cross-origin';
const d=document.createElement('div');d.className='thumb';d.append(f);if(playing)playing[0].replaceWith(playing[1]);a.replaceWith(d);playing=[d,a];}));
const v=document.querySelector('.viewer');if(v){const T=[...document.querySelectorAll('.strip a')],img=v.querySelector('img'),cap=v.querySelector('figcaption'),S=document.querySelector('.strip');let i=0;
const show=n=>{i=(n+T.length)%T.length;img.src=T[i].getAttribute('href');img.alt=T[i].querySelector('img').alt;cap.textContent=(i+1)+' / '+T.length;
T.forEach((a,k)=>k===i?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));S.scrollTo({left:T[i].offsetLeft-S.clientWidth/2+T[i].offsetWidth/2,behavior:'smooth'});};
T.forEach((a,k)=>a.addEventListener('click',e=>{e.preventDefault();show(k);}));
v.querySelector('.prev').onclick=()=>show(i-1);v.querySelector('.next').onclick=()=>show(i+1);
addEventListener('keydown',e=>{if(e.key==='ArrowLeft')show(i-1);if(e.key==='ArrowRight')show(i+1);});
let x=null;img.addEventListener('touchstart',e=>x=e.touches[0].clientX,{passive:true});img.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-x;if(Math.abs(d)>40)show(i+(d<0?1:-1));});show(0);}