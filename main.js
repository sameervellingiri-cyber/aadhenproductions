const CLIENTS=[{"name": "Sri Kumaran Super Store", "img": "images/clients/client-1.webp", "url": "https://srikumaranss.com/"}, {"name": "Vidhya Vishwalaya CBSE", "img": "images/clients/client-2.webp", "url": "https://www.svectschools.com/cbse/"}, {"name": "Thaaimann Pollachi", "img": "images/clients/client-3.webp", "url": "https://www.instagram.com/thaaiman_pollachi/"}, {"name": "Aalam Skill Development Center", "img": "images/clients/client-4.webp", "url": "https://www.aalamcenter.com/"}, {"name": "SKS Agro Retail", "img": "images/clients/client-5.webp", "url": "https://srikumaranss.com/"}, {"name": "Sri Vagisvari Vidya Mandir", "img": "images/clients/client-6.webp", "url": "https://www.svectschools.com/matric/"}, {"name": "ஆலம்", "img": "images/clients/client-8.webp", "url": "https://www.instagram.com/aalamkudil/"}, {"name": "Jimplified", "img": "images/clients/client-9.webp", "url": "https://www.instagram.com/jimplifiedtoys/"}, {"name": "Thiyanaguru Lakshmanaraasu", "img": "images/clients/client-10.webp", "url": "https://www.instagram.com/thiyanaguru_lakshmanaraasu/"}];
// client logos marquee (only on pages that have it)
(function(){const t=document.getElementById('track'),mq=document.getElementById('mq');if(!t||!mq)return;
 CLIENTS.forEach(c=>{const el=document.createElement(c.url?'a':'div');el.className='lg';el.title=c.name;
  if(c.url){el.href=c.url;el.target='_blank';el.rel='noopener noreferrer'}
  const i=document.createElement('img');i.src=c.img;i.alt=c.name;i.loading='lazy';el.appendChild(i);t.appendChild(el)});
 const items=[...t.children],row2=document.createElement('div');row2.className='marquee rev';
 const t2=document.createElement('div');t2.className='logos';
 items.slice(4).concat(items.slice(0,4)).forEach(n=>t2.appendChild(n.cloneNode(true)));
 items.forEach(n=>t.appendChild(n.cloneNode(true)));
 [...t2.children].forEach(n=>t2.appendChild(n.cloneNode(true)));
 row2.appendChild(t2);mq.after(row2);})();
// mobile menu
const burger=document.getElementById('burger');
if(burger)burger.onclick=()=>{const o=document.getElementById('menu').classList.toggle('open');burger.setAttribute('aria-expanded',o)};
// real images replace illustrated fallbacks; hero loads at once, others lazy-load near the viewport
const loadSlot=s=>{const i=new Image();i.onload=()=>{s.style.backgroundImage=`url(${s.dataset.img})`;s.classList.add('loaded')};i.src=s.dataset.img};
const lio='IntersectionObserver' in window?new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){loadSlot(x.target);lio.unobserve(x.target)}}),{rootMargin:'300px'}):null;
document.querySelectorAll('.slot[data-img]').forEach(s=>{(!lio||s.hasAttribute('data-eager'))?loadSlot(s):lio.observe(s)});
// scroll reveal
const io=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add('in');io.unobserve(x.target)}}),{threshold:.12});
document.querySelectorAll('.rv').forEach(el=>io.observe(el));
// showreel: loads videos/showreel.mp4 if present
const pb=document.getElementById('playBtn');
if(pb)pb.onclick=()=>{
  const reel=document.getElementById('reel'),v=document.createElement('video');
  v.src='videos/showreel.mp4';v.preload='metadata';v.controls=true;v.autoplay=true;v.playsInline=true;
  v.onerror=()=>{v.remove();pb.style.display=''};
  reel.appendChild(v);pb.style.display='none';
};
// contact form -> WhatsApp
const f=document.getElementById('f');
if(f)f.addEventListener('submit',e=>{
  e.preventDefault();const d=new FormData(f);
  const t=encodeURIComponent(`Hello Aadhen Productions,\nName: ${d.get('name')}\nBusiness: ${d.get('biz')}\nService: ${d.get('svc')}\nMessage: ${d.get('msg')}`);
  open('https://wa.me/917402465709?text='+t,'_blank');
});
