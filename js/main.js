/* ══ CURSOR ══ */
const cur  = document.querySelector('.cursor');
const ring = document.querySelector('.cursor-ring');
let mx=0,my=0,rx=0,ry=0;

const isMobile = () => !window.matchMedia('(hover:hover)').matches;

document.addEventListener('mousemove', e=>{
  mx=e.clientX; my=e.clientY;
  if(cur){ cur.style.left=mx+'px'; cur.style.top=my+'px'; }
});
function trackRing(){
  if(ring && !isMobile()){
    rx+=(mx-rx)*0.1; ry+=(my-ry)*0.1;
    ring.style.left=rx+'px'; ring.style.top=ry+'px';
  }
  requestAnimationFrame(trackRing);
}
trackRing();

/* ══ LOADER ══ */
let pct=0;
const pctEl = document.querySelector('.ld-pct');
document.body.style.overflow='hidden';

const ticker = setInterval(()=>{
  pct = Math.min(pct + Math.floor(Math.random()*7+3), 100);
  if(pctEl) pctEl.textContent = pct+'%';
  if(pct>=100){
    clearInterval(ticker);
    setTimeout(()=>{
      const ld = document.getElementById('loader');
      ld.classList.add('loader-exit');
      setTimeout(()=>{
        ld.style.display='none';
        document.querySelector('nav')?.classList.add('visible');
        document.body.style.overflow='';
      }, 900);
    }, 350);
  }
}, 55);

/* ══ NAV — scroll glass ══ */
const nav = document.querySelector('nav');
window.addEventListener('scroll',()=>{
  nav?.classList.toggle('scrolled', window.scrollY>60);
},{ passive:true });

/* ══ NAV — mobile menu ══ */
const burger = document.querySelector('.nav-burger');
const mMenu  = document.querySelector('.nav-mobile');
burger?.addEventListener('click',()=>{
  burger.classList.toggle('open');
  mMenu?.classList.toggle('open');
  document.body.style.overflow = mMenu?.classList.contains('open') ? 'hidden' : '';
});
document.querySelectorAll('.nav-mobile a').forEach(a=>{
  a.addEventListener('click',()=>{
    burger?.classList.remove('open');
    mMenu?.classList.remove('open');
    document.body.style.overflow='';
  });
});

/* ══ SMOOTH SCROLL ══ */
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click',e=>{
    const t = document.querySelector(a.getAttribute('href'));
    if(t){ e.preventDefault(); t.scrollIntoView({behavior:'smooth'}); }
  });
});

/* ══ REVEAL ON SCROLL ══ */
const obs = new IntersectionObserver(entries=>{
  entries.forEach(e=>{
    if(e.isIntersecting){
      e.target.classList.add('in');
      // stagger children
      e.target.querySelectorAll('.tl-item').forEach((el,i)=>{
        setTimeout(()=>el.classList.add('in'), i*120);
      });
    }
  });
},{threshold:0.1});

document.querySelectorAll('.reveal,.reveal-left,.reveal-right,.tl-item').forEach(el=>{
  obs.observe(el);
});

/* ══ HERO PARALLAX ══ */
const hPhoto = document.querySelector('.hero-photo');
window.addEventListener('scroll',()=>{
  if(hPhoto && window.innerWidth>900){
    hPhoto.style.transform = `scale(1) translateY(${window.scrollY*0.14}px)`;
  }
},{passive:true});
