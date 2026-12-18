const menu=document.getElementById('menu');
const nav=document.getElementById('nav');
menu.addEventListener('click',()=>nav.classList.toggle('open'));
nav.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>nav.classList.remove('open')));
document.getElementById('year').textContent=new Date().getFullYear();
const items=document.querySelectorAll('.reveal');
if('IntersectionObserver'in window&&!window.matchMedia('(prefers-reduced-motion: reduce)').matches){
 const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('visible');observer.unobserve(e.target)}}),{threshold:.12});
 items.forEach(item=>observer.observe(item));
}else{items.forEach(item=>item.classList.add('visible'))}
document.getElementById('leadform').addEventListener('submit',function(e){
 e.preventDefault();if(!this.reportValidity())return;const d=new FormData(this);
 const subject=encodeURIComponent('New CS Info Tech Website Enquiry');
 const body=encodeURIComponent(`Name: ${d.get('name')}\nPhone: ${d.get('phone')}\nEmail: ${d.get('email')||'Not provided'}\nInterested in: ${d.get('interest')}\nBusiness challenge: ${d.get('challenge')||'Not provided'}`);
 // Demo only: connect a secure form endpoint or CRM to store leads directly.
 window.location.href=`mailto:info@csinfotech.com?subject=${subject}&body=${body}`;
});
