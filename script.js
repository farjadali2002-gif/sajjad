const btn=document.querySelector('.menu-btn'),menu=document.getElementById('menu');
btn.addEventListener('click',()=>{const o=menu.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
menu.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>{menu.classList.remove('open');btn.setAttribute('aria-expanded',false)}));
document.getElementById('year').textContent=new Date().getFullYear();
document.getElementById('contact-form').addEventListener('submit',e=>{
  e.preventDefault();
  const n=encodeURIComponent(document.getElementById('name').value),m=encodeURIComponent(document.getElementById('msg').value);
  location.href='mailto:your.email@example.com?subject=Portfolio%20message%20from%20'+n+'&body='+m;
});
