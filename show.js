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
const q=id=>document.getElementById(id);
title.innerHTML='<div class="covertext"><div class="overline">Глава 1 · Обзор литературы</div><h1>Разработка и оценка адаптивной формы подачи обращений пассажиров наземного городского пассажирского транспорта (НГПТ)</h1><p>Какие вопросы задать пассажиру НГПТ, чтобы сократить время проверки обращения?</p><strong>Суковых Ангелина Ивановна</strong><small>Санкт-Петербург · 2026</small><a class="start" href="#outline">Содержание главы →</a></div><div class="prototype"><div class="formhead">Обращение пассажира <small>Демонстрация</small></div><h3>Что произошло?</h3><div class="choices"><button type="button" data-case="0">Зажало дверями</button><button type="button" data-case="1">Автобус проехал мимо</button></div><div id="follow"></div><div class="specialist" aria-live="polite"><small>Карточка специалиста</small><p id="record"></p></div></div>';
const examples=[
 {ask:'Вы входили или выходили?',options:['Входила','Выходила'],result:['Посадка · проверить момент закрытия дверей при входе.','Высадка · проверить момент закрытия дверей при выходе.']},
 {ask:'В какую сторону вы ждали автобус?',options:['К метро','От метро'],result:['К метро · искать машины на стороне остановки по направлению к метро.','От метро · проверить машины, двигавшиеся в обратном направлении.']}
];
function setExample(i){
 const data=examples[i],box=q('follow');
 title.querySelectorAll('[data-case]').forEach((b,j)=>b.setAttribute('aria-pressed',String(i===j)));
 box.replaceChildren();
 const heading=document.createElement('h3');heading.textContent=data.ask;box.append(heading);
 q('record').textContent='Выберите ответ — здесь появится подсказка для проверки.';
 data.options.forEach((label,j)=>{const button=document.createElement('button');button.textContent=label;button.onclick=()=>{box.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));q('record').textContent=data.result[j];q('record').animate([{opacity:0,transform:'translateY(5px)'},{opacity:1,transform:'none'}],{duration:250})};box.append(button)});
}
title.querySelectorAll('[data-case]').forEach((b,i)=>b.onclick=()=>setExample(i));setExample(0);
const outline=document.createElement('section');outline.id='outline';document.querySelector('main').prepend(outline);
const chapters=[['s0','Постановка задачи','От письма до видеозаписи'],['review','Обзор литературы','Три подхода и их результаты'],['s2','Исследовательский пробел','Что остаётся выяснить'],['s3','Проверка гипотезы','Три формы подачи'],['case','Интерактивный пример','Измените исходные сведения'],['sources','Литература','Публикации и ссылки']];
outline.innerHTML='<div class="overline">Глава 1</div><h2>Содержание и структура главы</h2><div class="tiles">'+chapters.map(([id,h,t],i)=>'<a href="#'+id+'"><small>1.'+(i+1)+'</small><strong>'+h+'</strong><span>'+t+' ↗</span></a>').join('')+'</div>';
const visuals=[
['s0','От письма до видеозаписи',['Письмо пассажира','Поиск машины','Проверка видео'],'Если время указано приблизительно, момент стоянки можно уточнить по треку.'],
['review','Жалобы на карте города',['718 жалоб','70 линий','Западный Иерусалим'],'Yona, Birfir, Kaplan · 2021. География жалоб зависит от вида нарушения.'],
['study-1','Как учесть ошибку во времени?',['−15 минут','Время из опроса','+15 минут'],'Brands, Dixit, Zúñiga, van Oort · 2022. В окне поиска могут оказаться несколько рейсов.'],
['study-2','Как выбрать следующий вопрос?',['Первый ответ','Оценка неопределённости','Уточнение'],'Chen, Chen, Conway, Hellerstein, Parikh · 2011. USHER адаптирует форму по предыдущим ответам.'],
['s2','Какой вопрос сузит поиск?',['Какая машина?','Где она была?','Какой эпизод смотреть?'],'Предполагаемый вклад — выбирать уточнение по тому, как оно сокращает проверку конкретного случая.'],
['s3','Как проверить эффект формы?',['Свободное письмо','Обычная анкета','Адаптивная форма'],'Сравним три способа на одинаковых случаях: число машин, объём видео и сохранение верного рейса.']];
for(const [id,h,items,note] of visuals){const section=q(id);const original=[...section.querySelectorAll('p')];section.innerHTML='<h2>'+h+'</h2><div class="diagram">'+items.map(x=>'<b>'+x+'</b>').join('')+'</div><p class="caption">'+note+'</p><details><summary>Подробнее об исследовании</summary></details>';section.querySelector('details').append(...original)}
const pages=[title,...document.querySelectorAll('main section')];
const bar=document.createElement('div');
bar.className='toolbar';
bar.innerHTML='<label>Раздел <select id="contents" aria-label="Содержание"></select></label><button id="screen">⛶ На весь экран</button>';
document.body.prepend(bar);
const foot=document.createElement('div');foot.className='controls';
foot.innerHTML='<small class="keys">← → листать · F полный экран · Esc выйти из полного экрана</small><button id="prev" aria-label="Предыдущий экран">←</button><span id="counter"></span><button id="next" aria-label="Следующий экран">→</button>';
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


