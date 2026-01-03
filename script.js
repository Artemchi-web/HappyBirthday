// Дополнительный эффект: при клике на экран запускаем конфетти
const colors = ['#fff','#ff6f61','#00a8ff','#9c88ff','#fbc531','#2ecc71'];
document.body.addEventListener('click', ()=>{
  const confetti = document.createElement('div');
  confetti.textContent = '🎉';
  confetti.style.position='fixed';
  confetti.style.left=Math.random()*window.innerWidth+'px';
  confetti.style.top='-50px';
  confetti.style.fontSize='2em';
  confetti.style.transition='top 2s ease';
  document.body.appendChild(confetti);
  setTimeout(()=>{ confetti.style.top=window.innerHeight+'px'; },50);
  setTimeout(()=>{ confetti.remove(); },2100);
});
