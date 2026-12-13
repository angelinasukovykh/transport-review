const pages=[...document.querySelectorAll('main section')];
const scenario=document.querySelector('#scenario');
const results=['Около 3 минут на поиск машины при доступном треке. Затем проверяется нужный период видеозаписи.','Поиск по зоне, дате и времени. Если подходят несколько машин, проверка может занять часы.','Без времени и совпадающей записи в журнале дальнейший поиск останавливается. В ответе указывают, какие сведения требуется уточнить.','Время восстановлено. Поиск продолжается по известным машине или месту и периоду.','Машина может быть известна, но момент стоянки по треку установить нельзя. Проверяется доступность иных источников; срок не оценён.'];
function simulate(){document.querySelector('#result').textContent='Для специалиста: '+results[scenario.selectedIndex]}
scenario.onchange=simulate;simulate();
const eventType=document.querySelector('#event');
function form(){if(eventType.selectedIndex===2){showFall();return}const door=eventType.selectedIndex===0;
document.querySelector('#question').innerHTML='<label>'+ (door?'Вы входили или выходили?':'В каком направлении вы ждали автобус?')+' <select id="reply"><option>Выберите ответ</option>'+ (door?'<option>При посадке</option><option>При высадке</option>':'<option>К метро</option><option>От метро</option>')+'<option>Не помню</option></select></label>';
const reply=document.querySelector('#reply');
function hint(){document.querySelector('#hint').textContent=reply.selectedIndex===0?'Для пассажира: выберите то, что помните.':reply.selectedIndex===3?'Для пассажира: можно продолжить. Если помните время примерно, укажите интервал — он поможет сузить поиск.':'Для пассажира: ответ «'+reply.value+'» добавлен. '+(door?'Он поможет выбрать фрагмент видео.':'Он поможет выбрать нужную сторону улицы.')};reply.onchange=hint;hint()}
function showFall(){
  const box=document.querySelector('#question');
  const hint=document.querySelector('#hint');
  box.innerHTML='<label>На каком остановочном пункте вы сели? <input id="boarding" placeholder="Название или ориентир"></label> <button type="button" id="unknown">Не помню</button>';
  const input=box.querySelector('input');
  hint.textContent='Можно указать примерное место посадки.';
  input.oninput=()=>{hint.textContent=input.value.trim()?'Место посадки поможет отобрать рейсы. Видеозапись затем проверят по обстоятельствам падения.':'Можно указать примерное место посадки.'};
  box.querySelector('button').onclick=()=>{input.value='';hint.textContent='Можно продолжить. Без места посадки специалисту может потребоваться проверить больше рейсов.'};
}
eventType.onchange=form;form();
const bar=document.createElement('div');
bar.className='toolbar';
bar.innerHTML='<label>Раздел <select id="contents" aria-label="Содержание"></select></label><button id="screen">⛶ На весь экран</button>';
document.body.prepend(bar);
const foot=document.createElement('div');foot.className='controls';
foot.innerHTML='<small class="keys">← → листать · F полный экран · Esc выйти из полного экрана</small><button id="prev" aria-label="Предыдущий экран">←</button><span id="counter"></span><button id="next" aria-label="Следующий экран">→</button>';
document.body.append(foot);
const by=id=>document.getElementById(id);
pages.forEach((p,i)=>by('contents').add(new Option(i===0?'Титульный экран':p.dataset.name,p.id)));
let current=0;
function display(){
  current=Math.max(0,pages.findIndex(p=>'#'+p.id===location.hash));
  document.body.classList.toggle('cover-open', current === 0);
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



