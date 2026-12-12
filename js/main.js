
const root=document.documentElement;
const themeBtn=document.querySelector('#themeToggle');
const savedTheme=localStorage.getItem('aladin-theme');
if(savedTheme)root.dataset.theme=savedTheme;
themeBtn?.addEventListener('click',()=>{const next=root.dataset.theme==='dark'?'light':'dark';if(next==='light')delete root.dataset.theme;else root.dataset.theme=next;localStorage.setItem('aladin-theme',next);themeBtn.textContent=next==='dark'?'☀':'☾';});
const menu=document.querySelector('#menuToggle');
menu?.addEventListener('click',()=>document.body.classList.toggle('mobile-open'));
document.querySelectorAll('.navlinks a').forEach(a=>{if(a.pathname===location.pathname || (a.getAttribute('href')==='index.html' && location.pathname.endsWith('/')))a.classList.add('active')});
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll('.reveal').forEach(el=>observer.observe(el));
const barsObserver=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.style.width=e.target.dataset.width;barsObserver.unobserve(e.target)}}),{threshold:.4});
document.querySelectorAll('.bar').forEach(el=>barsObserver.observe(el));
const back=document.querySelector('.backtop');
window.addEventListener('scroll',()=>back?.classList.toggle('show',window.scrollY>450));
back?.addEventListener('click',()=>window.scrollTo({top:0,behavior:'smooth'}));
document.querySelectorAll('[data-filter]').forEach(btn=>btn.addEventListener('click',()=>{document.querySelectorAll('[data-filter]').forEach(b=>b.classList.remove('active'));btn.classList.add('active');const f=btn.dataset.filter;document.querySelectorAll('[data-category]').forEach(card=>card.hidden=!(f==='all'||card.dataset.category===f));}));
const form=document.querySelector('#contactForm');
form?.addEventListener('submit',e=>{e.preventDefault();const data=new FormData(form);const name=data.get('name');const msg=`Halo Aladin Tour, saya ${name}. ${data.get('message')} Email: ${data.get('email')}`;const url='https://wa.me/?text='+encodeURIComponent(msg);const notice=document.querySelector('.notice');notice?.classList.add('show');notice.textContent='Pesan siap dikirim melalui WhatsApp. Jendela WhatsApp akan dibuka.';window.open(url,'_blank');form.reset();});
