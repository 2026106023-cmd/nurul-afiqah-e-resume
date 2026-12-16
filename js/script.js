const btn=document.getElementById('menu-btn'),menu=document.getElementById('menu');
btn.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
const f=document.getElementById('contact-form');
if(f){f.addEventListener('submit',e=>{e.preventDefault();
document.getElementById('msg').textContent='Thank you, '+f.name.value+'! Your message has been noted.';f.reset()})}
