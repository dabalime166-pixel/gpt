
(function(){
  const OFFER = 'https://lkzq.cc/644450';
  const toast = document.createElement('div');
  toast.className = 'toast';
  document.body.appendChild(toast);
  function showToast(msg){ toast.textContent = msg; toast.classList.add('show'); setTimeout(()=>toast.classList.remove('show'),2200); }
  document.querySelectorAll('a[href="https://lkzq.cc/644450"]').forEach(a=>{
    a.addEventListener('click',()=>{ try{ ym(106419573,'reachGoal','offer_click'); }catch(e){} });
  });
  const copy = document.getElementById('copyPromo');
  if(copy) copy.addEventListener('click', async()=>{
    const code = copy.dataset.code || 'PIXELWIN';
    try{ await navigator.clipboard.writeText(code); showToast('Промокод PIXELWIN скопирован'); }catch(e){ showToast('Скопируйте код: PIXELWIN'); }
  });
  const dGrid = document.getElementById('demoGrid');
  const sGrid = document.getElementById('signalGrid');
  if(!dGrid || !sGrid) return;
  let mines = [], opened = 0, playing = false, bet = 100;
  function countMines(){ return parseInt(document.getElementById('minesSelect').value,10)||3; }
  function multiplier(m,s){ let x=1; for(let i=0;i<s;i++) x *= (25-i)/(25-m-i); return x*.97; }
  function board(){ mines=[]; const m=countMines(); while(mines.length<m){ const r=Math.floor(Math.random()*25); if(!mines.includes(r)) mines.push(r); } }
  function render(){
    dGrid.innerHTML=''; sGrid.innerHTML='';
    for(let i=0;i<25;i++){
      const c=document.createElement('button'); c.type='button'; c.className='cell'; c.setAttribute('aria-label','Клетка '+(i+1)); c.addEventListener('click',()=>clickCell(i,c)); dGrid.appendChild(c);
      const sc=document.createElement('div'); sc.className='cell'; sGrid.appendChild(sc);
    }
  }
  function reset(){ opened=0; playing=false; document.getElementById('multBox').textContent='x1.00'; document.getElementById('playBtn').textContent='СДЕЛАТЬ СТАВКУ'; board(); render(); }
  function clickCell(i,c){
    if(!playing || c.classList.contains('safe') || c.classList.contains('mine')) return;
    if(mines.includes(i)){ c.classList.add('mine'); c.textContent='💣'; showToast('Бомба! Попробуйте ещё раз в демо'); setTimeout(reset,900); return; }
    opened++; c.classList.add('safe'); c.textContent='💎'; const x=multiplier(countMines(),opened); document.getElementById('multBox').textContent='x'+x.toFixed(2); document.getElementById('playBtn').textContent='ЗАБРАТЬ '+Math.round(bet*x);
  }
  document.getElementById('playBtn').addEventListener('click',()=>{
    if(!playing){ bet=parseFloat(document.getElementById('betInput').value)||100; playing=true; opened=0; board(); render(); showToast('Раунд начался'); document.getElementById('playBtn').textContent='ЗАБРАТЬ 0'; }
    else if(opened>0){ showToast('Демо-выигрыш зафиксирован. Для реальных выплат активируйте бонус'); setTimeout(()=>location.href='promo.html',900); reset(); }
    else showToast('Откройте хотя бы одну клетку');
  });
  document.getElementById('signalBtn').addEventListener('click',()=>{
    if(!mines.length) board();
    Array.from(sGrid.children).forEach(c=>{c.className='cell'; c.textContent='';});
    const safe=[]; for(let i=0;i<25;i++) if(!mines.includes(i)) safe.push(i);
    for(let n=0;n<3;n++){ const pos=safe.splice(Math.floor(Math.random()*safe.length),1)[0]; const c=sGrid.children[pos]; c.classList.add('safe'); c.textContent='⭐'; }
    showToast('Сигнал создан: проверьте безопасные шаги в демо');
  });
  reset();
})();

(function(){
  const sidebar = document.querySelector('.sidebar');
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.sidebar .nav');
  if(!sidebar || !toggle || !nav) return;
  function setOpen(open){
    sidebar.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  toggle.addEventListener('click', function(){ setOpen(!sidebar.classList.contains('menu-open')); });
  nav.addEventListener('click', function(e){ if(e.target.closest('a')) setOpen(false); });
  document.addEventListener('click', function(e){ if(!sidebar.contains(e.target)) setOpen(false); });
  document.addEventListener('keydown', function(e){ if(e.key === 'Escape') setOpen(false); });
  window.addEventListener('resize', function(){ if(window.innerWidth > 820) setOpen(false); });
})();

(function(){
  const switchers = document.querySelectorAll('[data-lang-switcher]');
  if(!switchers.length) return;
  function setOpen(box, open){
    const toggle = box.querySelector('.lang-switcher-toggle');
    box.classList.toggle('open', open);
    if(toggle) toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
  }
  switchers.forEach(function(box){
    const toggle = box.querySelector('.lang-switcher-toggle');
    if(!toggle) return;
    toggle.addEventListener('click', function(){ setOpen(box, !box.classList.contains('open')); });
    box.addEventListener('click', function(e){ if(e.target.closest('.lang-options a')) setOpen(box, false); });
  });
  document.addEventListener('click', function(e){
    switchers.forEach(function(box){ if(!box.contains(e.target)) setOpen(box, false); });
  });
  document.addEventListener('keydown', function(e){
    if(e.key === 'Escape') switchers.forEach(function(box){ setOpen(box, false); });
  });
})();

