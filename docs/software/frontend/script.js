const feedback=document.getElementById('feedback');
document.querySelectorAll('[data-command]').forEach(btn=>{
  btn.addEventListener('click',()=>{
    document.querySelectorAll('[data-command]').forEach(b=>b.classList.remove('active'));
    btn.classList.add('active');
    feedback.textContent='Comando de demostración seleccionado: '+btn.dataset.command.toUpperCase()+' · Sin envío al robot';
  });
});
document.getElementById('stop').addEventListener('click',()=>{
  document.querySelectorAll('[data-command]').forEach(b=>b.classList.remove('active'));
  feedback.textContent='DETENER seleccionado · Demostración local, sin envío al robot';
});
