const title = document.querySelector('header');
title.querySelector('nav').remove();
title.id = 'title';
title.insertAdjacentHTML('afterbegin','<div class="overline">Городской транспорт · Исследование обращений</div>');
title.insertAdjacentHTML('beforeend','<div class="route" aria-label="Этапы проверки"><b>Обращение</b><b>Поиск рейса</b><b>Проверка записи</b></div>');
const review = document.querySelector('#review');
const studies = [...review.querySelectorAll('p')];
const names = ['Жалоба на карте города','Поездка по данным навигации','Форма, которая уточняет ответы'];
const years = ['2021','2022','2011'];
studies.forEach((paragraph,i)=>{
  const slide=document.createElement('section');
  slide.id=i===0?'review':'study-'+i;
  slide.innerHTML='<div class="overline">Обзор литературы · '+years[i]+'</div><h2>'+names[i]+'</h2>';
  slide.append(paragraph);
  review.before(slide);
});
review.remove();
const pages=[title,...document.querySelectorAll('main section')];
const bar=document.createElement('div');
bar.className='toolbar';
bar.innerHTML='<label>Раздел <select id="contents" aria-label="Содержание"></select></label><button id="screen">⛶ На весь экран</button>';
document.body.prepend(bar);
const foot=document.createElement('div');foot.className='controls';
foot.innerHTML='<button id="prev" aria-label="Предыдущий экран">←</button><span id="counter"></span><button id="next" aria-label="Следующий экран">→</button>';
document.body.append(foot);
const by=id=>document.getElementById(id);
pages.forEach((p,i)=>by('contents').add(new Option(i===0?'Титульный экран':p.querySelector('h2').textContent,p.id)));
let current=0;
function display(){
  current=Math.max(0,pages.findIndex(p=>'#'+p.id===location.hash));
  pages.forEach((p,i)=>p.hidden=i!==current);
  by('contents').value=pages[current].id;
  by('counter').textContent=(current+1)+' / '+pages.length;
  by('prev').disabled=current===0;
  by('next').disabled=current===pages.length-1;
  document.documentElement.style.setProperty('--progress',(current+1)/pages.length*100+'%');
  window.scrollTo(0,0);
}
function move(step){const page=pages[current+step];if(page) location.hash=page.id}
by('prev').onclick=()=>move(-1);by('next').onclick=()=>move(1);
by('contents').onchange=e=>location.hash=e.target.value;
async function fullscreen(){
  try{
    if(document.fullscreenElement) await document.exitFullscreen();
    else await document.documentElement.requestFullscreen();
  }catch{by('screen').textContent='Полный экран: F11'}
}
by('screen').onclick=fullscreen;
document.addEventListener('fullscreenchange',()=>by('screen').textContent=document.fullscreenElement?'⛶ Выйти из полного экрана':'⛶ На весь экран');
document.addEventListener('keydown',e=>{
  if(e.altKey||e.ctrlKey||e.metaKey||e.target.closest('select,input,textarea'))return;
  if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();move(e.key==='ArrowRight'?1:-1)}
  if(e.code==='KeyF')fullscreen();
});
window.addEventListener('hashchange',display);display();
