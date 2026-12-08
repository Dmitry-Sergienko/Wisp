



const translations = {"Projects": "Проекты", "Experience": "Опыт", "About me": "Обо мне", "Socials": "Соцсети", "Home": "Главная", "Game Developer": "Разработчик игр", "Follow the light": "Следуй за светом", "Tap a light to explore": "Коснись света, чтобы исследовать", "Discover my world": "Открой мой мир", "Quest complete": "Задание выполнено", "Explore my world": "Исследуй мой мир", "Explore": "Исследовать", "Travel to": "Перейти в раздел", "Discovery progress": "Прогресс исследования", "Project collection": "Коллекция проектов", "Role": "Роль", "Studio / Employer": "Студия / Работодатель", "My time on project": "Период работы над проектом", "Publication date": "Дата публикации", "Engine": "Движок", "Framework": "Фреймворк", "Technology": "Технологии", "Tools & systems": "Инструменты и системы", "About the project": "О проекте", "My contribution": "Мой вклад", "Design concept": "Концепция игры", "Project features": "Особенности проекта", "Trailer": "Трейлер", "Announcement trailer": "Анонсирующий трейлер", "Project video": "Видео проекта", "Concept video": "Видео концепции", "Project logo": "Логотип проекта", "Project artwork": "Иллюстрация проекта", "Play": "Играть", "Open": "Открыть", "View on Steam": "Открыть в Steam", "View on itch.io": "Открыть на itch.io", "Presentation": "Презентация", "Build": "Сборка", "Teaser": "Тизер", "Personal contribution video": "Видео о моём вкладе", "Showreel": "Шоурил", "Gameplay video": "Видео геймплея", "Rulebook": "Правила игры", "Telegram": "Telegram", "GitHub": "GitHub", "Social and contact links": "Социальные сети и контакты", "Close presentation": "Закрыть презентацию", "Previous slide": "Предыдущий слайд", "Next slide": "Следующий слайд", "Slide": "Слайд", "Slide navigation": "Навигация по слайдам", "Swipe or scroll horizontally": "Листайте по горизонтали или используйте стрелки", "Language": "Язык", "Open link": "Открыть ссылку", "Presentation of": "Презентация проекта", "Portfolio": "Портфолио", "Production / Game design / UE5": "Продюсирование / Гейм-дизайн / UE5", "Collaborative game development, production planning and implementation.": "Командная разработка игр, планирование производства и техническая реализация.", "QA Specialist": "QA-специалист", "QA work on Heartwake, including gameplay testing and network performance analysis.": "Тестирование Heartwake, включая геймплей и анализ сетевой производительности.", "Game design / UE5": "Гейм-дизайн / UE5", "Enemy behaviors, attacks, balancing, animation integration and team collaboration.": "Поведение и атаки противников, балансировка, интеграция анимаций и командная работа.", "UE5 Development": "Разработка на UE5", "Network performance and replication investigation.": "Исследование сетевой производительности и репликации.", "IT Process Lead": "Руководитель ИТ-процессов", "Workflow optimization, documentation and incident reporting.": "Оптимизация рабочих процессов, документации и регистрации инцидентов.", "I enjoy turning ideas into experiences — and making the process of creating them better.": "Мне нравится превращать идеи в игровой опыт и совершенствовать сам процесс их создания.", "My interests span game design, technical implementation and production. In the long run, I want to build a studio where creative people can make ambitious games together.": "Мои интересы охватывают гейм-дизайн, техническую реализацию и управление производством. В будущем я хочу создать студию, в которой творческие люди смогут вместе разрабатывать амбициозные игры.", "Game design": "Гейм-дизайн", "Production": "Продюсирование", "Workflow design": "Проектирование рабочих процессов", "Design with intent": "Осмысленный дизайн", "Approach": "Подход", "Understand the experience before building the system.": "Понять, какой опыт должен получить игрок, прежде чем создавать систему.", "Build and experiment": "Создавать и экспериментировать", "Prototype ideas, iterate and learn from the results.": "Прототипировать идеи, улучшать их и учиться на результатах.", "Grow together": "Расти вместе", "Help teams work clearly, creatively and effectively.": "Помогать командам работать слаженно, творчески и эффективно.", "Steam": "Steam", "Itch": "Itch", "Devlog": "Девлог", "Devlog (RUS)": "Девлог (RUS)", "Contribution Showreel": "Шоурил моего вклада", "YouTube": "YouTube", "Watch trailer": "Смотреть трейлер", "Open video": "Открыть видео", "Games I’ve played": "Игры, в которые я играл", "All games": "Все игры", "Favourites": "Любимые", "Search games": "Поиск игр", "No favourites added yet.": "Любимые игры пока не отмечены.", "No games found.": "Игры не найдены.", "Games": "Игры", "Favourite": "Любимая игра", "Played": "Играл", "Education": "Образование", "Languages": "Языки", "Russian (Native)": "Русский (родной)", "English (C1)": "Английский (C1)"};
Object.assign(translations,{"Skills": "Навыки", "Systems I’ve built": "Реализованные системы", "Tools I use": "Инструменты", "Selected work": "Примеры работы", "Bachelor’s in Game Development": "Бакалавриат по разработке игр", "HSE University · 2022–2026": "НИУ ВШЭ · 2022–2026", "Russian (Native) · English (C1)": "Русский (родной) · Английский (C1)", "View project": "К проекту"});
let language='eng';try{if(localStorage.getItem('wisp-language')==='rus')language='rus'}catch{}
const tr=t=>language==='rus'?(translations[t]||t):t;
const localized=p=>language==='rus'?{...p,...p.ru}:p;
const person=()=>language==='rus'?'Дмитрий Сергиенко':'Dmitry Sergienko';
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function syncLanguage(){document.documentElement.lang=language==='rus'?'ru':'en';document.querySelector('#language-switch').setAttribute('aria-label',tr('Language'));document.querySelectorAll('[data-lang]').forEach(b=>{b.classList.toggle('selected',b.dataset.lang===language);b.setAttribute('aria-pressed',String(b.dataset.lang===language))});document.querySelector('.quest').setAttribute('aria-label',tr('Discovery progress'));}
function setLanguage(next){if(next===language||!['eng','rus'].includes(next))return;language=next;try{localStorage.setItem('wisp-language',language)}catch{}syncLanguage();const scroll=window.scrollY;renderWorld(current,false);if(current.startsWith('project-'))window.scrollTo(0,scroll);}

const realms=[{key:'projects',title:'Projects',chapter:'01 · Worlds',desc:'Explore games and independent creations.',color:'#a7f6d3',rgb:'167,246,211'},{key:'about',title:'About me',chapter:'03 · Origins',desc:'Meet the person behind the work.',color:'#efcfaa',rgb:'239,207,170'},{key:'socials',title:'Socials',chapter:'',desc:'',color:'#d1c2f6',rgb:'209,194,246'}];
const world=document.querySelector('#world'),travel=document.querySelector('#travel'),root=document.documentElement,reduced=matchMedia('(prefers-reduced-motion:reduce)'),fine=matchMedia('(hover:hover) and (pointer:fine)');let current='home',visited=new Set(),transitioning=false,transitionToken=0,activeNear=null,previewIndex=-1;try{const saved=JSON.parse(sessionStorage.getItem('wisp-discovered')||'[]');visited=new Set(saved.map(k=>k==='contact'?'socials':k).filter(k=>realms.some(r=>r.key===k)))}catch{}let visitedProjects=new Set();try{const saved=JSON.parse(sessionStorage.getItem('wisp-v8-projects-discovered')||'[]');visitedProjects=new Set(saved.filter(i=>Number.isInteger(i)&&i>=0&&i<projects.length))}catch{}
function orb(){return '<span class="orb-space" aria-hidden="true"><span class="orb-aura"></span><span class="orb-halo"></span><span class="orb-ring outer"></span><span class="orb-ring"></span><span class="orb-sparks">'+Array.from({length:7},(_,i)=>`<i style="--angle:${i*51+12}deg;--radius:${i%2?39:49}px;--delay:${-i*.35}s"></i>`).join('')+'</span><span class="orb-core"></span></span>'}
function home(){return `<div class="home world-content"><div class="intro"><h1>${language==='rus'?'Дмитрий<br>Сергиенко':'Dmitry<br>Sergienko'}</h1><p>${tr('Game Developer')}</p></div><div class="memories" aria-label="${tr('Explore my world')}">${realms.map(r=>`<button class="memory ${visited.has(r.key)?'visited':''}" data-go="${r.key}" data-key="${r.key}" aria-label="${tr('Explore')} ${tr(r.title)}">${orb()}<span class="node-title">${tr(r.title)}</span></button>`).join('')}</div><div class="guidance">${tr(fine.matches?'Follow the light':'Tap a light to explore')}</div></div>`}
const gateway=(target='home')=>`<button class="gateway" data-go="${target}" aria-label="${tr('Travel to')} ${tr(target==='home'?'Home':'Projects')}">${orb()}<span class="gateway-label">${tr(target==='home'?'Home':'Projects')}</span></button>`;
const heading=(title,desc='',target='home')=>`<header class="realm-header">${gateway(target)}<div class="realm-head"><h1 tabindex="-1">${tr(title)}</h1>${desc?`<p>${esc(desc)}</p>`:''}</div><div class="header-balance" aria-hidden="true"></div></header>`;
const record=(name,role,desc)=>`<article class="record"><div class="small">${tr(role)}</div><h2>${tr(name)}</h2><p>${tr(desc)}</p></article>`;
const projectLabel=p=>language==='rus'?p.ru.genre:p.genre?(p.kind==='Game'?(p.genre.toLowerCase().includes('game')?p.genre:p.genre+' game'):p.genre):p.kind;

// Each image is framed independently inside the same circular aperture.



const orbitPreload=[];
function preloadProjectScenes(){if(orbitPreload.length)return;Object.values(projectScenes).forEach(scene=>{const img=new Image();img.decoding='async';img.src=scene.image;if(img.decode){img.decode().catch(()=>{})}orbitPreload.push(img)})}

const orbitFraming={
  'Gorilla Warfare':{position:'100% 50%',size:'cover',brightness:1.03,fullCircle:true},
  'Disciple: Mantis':{position:'52% 44%',brightness:1.12},
  'Heartwake':{position:'50% 50%',brightness:.99},
  'Light Souls':{position:'50% 22%',brightness:1.15},
  'Fire Adventure':{position:'59.96541% 90.78125%',size:'auto 116%',brightness:1.05},
  'Voyager':{position:'48% 38%',size:'auto 103%',brightness:1.01},
  'WhiteOut':{position:'50% 55%',brightness:1.04},
  'Encelad':{position:'53% 46%',brightness:1.01},
  'Edvin':{position:'24% 78%',size:'110% auto',brightness:1.05},
  'Goaly':{position:'center',size:'78% auto',brightness:1.18,logo:true}
};
function layoutOrbit(){
  const ring=document.querySelector('#project-ring');if(!ring)return;
  const W=ring.clientWidth,H=ring.clientHeight;if(!W||!H)return;
  const narrow=W<600,short=H<480;
  const clamp=(n,a,b)=>Math.min(b,Math.max(a,n));
  const nodeW=narrow?clamp(W*.21,62,105):short?clamp(H*.24,68,100):clamp(H*.22,91,156);
  const orbH=clamp(H*.078,short?22:27,narrow?44:short?32:66);
  const font=narrow?clamp(W*.032,10,14):clamp(H*.025,10.5,18);
  const genre=clamp(font*.68,8.5,12);
  const nodeH=orbH+font*2.32+genre*(short?1.5:2.32)+6;
  const cx=W/2,cy=H/2-(nodeH-orbH)/2;
  const maxRX=Math.max(10,W/2-nodeW/2-5),maxRY=Math.max(10,(H-nodeH)/2-8);
  // Preserve a true circle on desktop. Use a taller or wider orbit on constrained screens.
  const ry=narrow&&H>W?maxRY:Math.min(maxRY,maxRX);
  const rx=narrow&&H>W?Math.min(maxRX,ry):Math.min(maxRX,ry*(short?2.25:1));
  const clearance=Math.min(rx-(narrow?nodeW*.39:orbH*.53+18),ry-(nodeH-orbH*.5)-10);
  const diameter=Math.max(64,Math.min(560,clearance*2));
  const vals={'--cx':cx,'--cy':cy,'--rx':rx,'--ry':ry,'--node-w':nodeW,'--node-h':nodeH,'--orb-h':orbH,'--image-d':diameter,'--project-font':font,'--genre-font':genre};
  for(const [k,v] of Object.entries(vals))ring.style.setProperty(k,v+'px');
  ring.querySelectorAll('.project-node').forEach((b,i)=>{const angle=-Math.PI/2+2*Math.PI*i/projects.length;b.style.setProperty('--dx',Math.cos(angle)*rx+'px');b.style.setProperty('--dy',Math.sin(angle)*ry+'px')});
}
function setProjectStage(i){
  const centre=document.querySelector('#orbit-centre'),stage=document.querySelector('#orbit-images');
  if(!centre||!stage)return;
  if(!stage.children.length){
    const frag=document.createDocumentFragment();
    projects.forEach((p,index)=>{
      const scene=projectScenes[p.name],frame=orbitFraming[p.name]||{};
      const layer=document.createElement('div');layer.className='orbit-image'+(frame.logo?' logo':'')+(frame.wide?' wide':'')+(frame.fullCircle?' full-circle':'');layer.dataset.scene=index;
      layer.style.backgroundImage=`url("${scene.image}")`;
      layer.style.backgroundPosition=frame.position||scene.position;
      layer.style.backgroundSize=frame.size||'cover';
      layer.style.setProperty('--scene-brightness',frame.brightness||1);
      if(frame.wide){const fit=document.createElement('div');fit.className='scene-fit';fit.style.backgroundImage=layer.style.backgroundImage;fit.style.backgroundPosition=frame.fitPosition||frame.position||'center';fit.style.setProperty('--fit-size',frame.fitSize||'contain');layer.appendChild(fit)}
      frag.appendChild(layer);
    });stage.appendChild(frag);
  }
  const active=current==='projects'&&i>=0&&i<projects.length;
  centre.classList.toggle('revealed',active);
  for(const layer of stage.children)layer.classList.toggle('active',active&&Number(layer.dataset.scene)===i);
}
function projectView(){return `<div class="realm world-content project-realm"><div class="project-ring" id="project-ring"><div class="project-ring-home">${gateway('home')}</div><div class="orbit-centre" id="orbit-centre"><div class="orbit-images" id="orbit-images" aria-hidden="true"></div><h1 class="orbit-title" tabindex="-1">${tr('Projects')}</h1></div><div class="project-grid" aria-label="${tr('Project collection')}">${projects.map((p,i)=>`<button class="project-node ${visitedProjects.has(i)?'visited':''}" data-go="project-${i}" data-preview="${i}" style="--node:${p.color};--node-rgb:${p.rgb}" aria-label="${tr('Explore')} ${p.name} — ${projectLabel(p)}">${orb()}<span class="node-title">${p.name}</span><span class="node-no">${projectLabel(p)}</span></button>`).join('')}</div><span class="orbit-announcement" id="orbit-announcement" aria-live="polite"></span></div></div>`}
let previewExitTimer=0;
function showPreview(i){clearTimeout(previewExitTimer);previewExitTimer=0;if(current!=='projects'||i===previewIndex)return;previewIndex=i;setProjectStage(i);const live=document.querySelector('#orbit-announcement');if(live)live.textContent=i>=0&&projects[i]?projectLabel(projects[i]):''}
window.addEventListener('resize',layoutOrbit,{passive:true});
const casePlay='<span class="case-play-icon"><svg width="27" height="27" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 5v14l11-7z"/></svg></span>';
const storeIcons={Steam:'<svg width="18" height="18" fill="currentColor" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 496 512"><path d="M496 256c0 137-111.2 248-248.4 248-113.8 0-209.6-76.3-239-180.4l95.2 39.3c6.4 32.1 34.9 56.4 68.9 56.4 39.2 0 71.9-32.4 70.2-73.5l84.5-60.2c52.1 1.3 95.8-40.9 95.8-93.5 0-51.6-42-93.5-93.7-93.5s-93.7 42-93.7 93.5v1.2L176.6 279c-15.5-.9-30.7 3.4-43.5 12.1L0 236.1C10.2 108.4 117.1 8 247.6 8 384.8 8 496 119 496 256zM155.7 384.3l-30.5-12.6a52.79 52.79 0 0 0 27.2 25.8c26.9 11.2 57.8-1.6 69-28.4 5.4-13 5.5-27.3.1-40.3-5.4-13-15.5-23.2-28.5-28.6-12.9-5.4-26.7-5.2-38.9-.6l31.5 13c19.8 8.2 29.2 30.9 20.9 50.7-8.3 19.9-31 29.2-50.8 21zm173.8-129.9c-34.4 0-62.4-28-62.4-62.3s28-62.3 62.4-62.3 62.4 28 62.4 62.3-27.9 62.3-62.4 62.3zm.1-15.6c25.9 0 46.9-21 46.9-46.8 0-25.9-21-46.8-46.9-46.8s-46.9 21-46.9 46.8c.1 25.8 21.1 46.8 46.9 46.8z"/></svg>',Itch:'<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M3 3h18l2 5v3a3 3 0 0 1-3 3v7H4v-7a3 3 0 0 1-3-3V8l2-5Zm3 11v5h12v-5c-1.1 0-2-.5-3-1.3-.9.8-1.9 1.3-3 1.3s-2.1-.5-3-1.3C8 13.5 7.1 14 6 14Zm2.5 1.3h7l1.4 2.7h-2l-.5-.7h-4.8l-.5.7h-2l1.4-2.7Z"/></svg>'};
function caseLink(label,url,primary=false){return `<a class="case-action${primary?' primary':''}" href="${esc(url)}" target="_blank" rel="noopener noreferrer">${storeIcons[label]||''}${esc(tr(label))}</a>`;}
const youtubeTrailer=v=>!!v?.embed&&/youtube(?:-nocookie)?\.com\/embed\//.test(v.embed);
const canEmbed=v=>!!v?.embed&&(!youtubeTrailer(v)||/^https?:$/.test(location.protocol));
function projectDetail(i){
 const original=projects[i],p=localized(original),v=p.trailer,links=p.links||[];
 const facts=[['Role',p.role],['Studio / Employer',p.studio],['My time on project',p.period],['Publication date',p.date],[p.name==='Goaly'?'Framework':'Engine',p.engine],['Technology',p.technology]].filter(x=>x[1]);
 const stores=links.filter(x=>['Steam','Itch'].includes(x.label)),other=links.filter(x=>!stores.includes(x));
 const media=v?`<div class="case-video" id="case-video"><img class="case-poster${p.name==='Goaly'?' logo':p.name==='Edvin'?' edvin-poster':''}" src="${p.poster}" alt=""><span class="case-video-label">${tr(v.label)}</span>${canEmbed(v)?`<button class="case-play" type="button" data-video="${i}" aria-label="${tr('Play')} ${esc(tr(v.label))}">${casePlay}</button>`:`<a class="case-play" href="${v.url}" target="_blank" rel="noopener noreferrer" aria-label="${tr('Open')} ${esc(tr(v.label))}">${casePlay}</a>`}</div>`:`<div class="case-video"><img class="case-poster${p.name==='Goaly'?' logo':p.name==='Edvin'?' edvin-poster':''}" src="${p.poster}" alt="${esc(p.name)}">${p.name==='Edvin'?'':`<span class="case-video-label">${tr(p.name==='Goaly'?'Project logo':'Project artwork')}</span>`}</div>`;
 const body=p.sections?.length?`<section class="case-contribution"><h2>${tr('My contribution')}</h2><div class="case-columns">${p.sections.map(s=>`<article class="case-section">${s.title&&s.title!==tr('My contribution')?`<h3>${esc(s.title)}</h3>`:''}<ul>${s.items.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></article>`).join('')}</div></section>`:p.features?.length?`<section class="case-contribution"><h2>${tr(p.name==='Encelad'?'Design concept':'Project features')}</h2><article class="case-section"><ul>${p.features.map(t=>`<li>${esc(t)}</li>`).join('')}</ul></article></section>`:'';
 return `<div class="realm world-content case-study project-detail">${heading(p.name,projectLabel(original),'projects')}<div class="case-hero"><div class="case-media">${media}</div><article class="case-overview"><h2>${tr('About the project')}</h2><p>${esc(p.summary)}</p><dl class="case-meta">${facts.map(([k,t])=>`<div><dt>${tr(k)}</dt><dd>${esc(t)}</dd></div>`).join('')}${p.tools?`<div class="case-tools"><dt>${tr('Tools & systems')}</dt><dd>${p.tools.split(' · ').map(t=>`<span>${esc(t)}</span>`).join('')}</dd></div>`:''}</dl><div class="case-actions">${stores.map(x=>caseLink(x.label,x.url,true)).join('')}${p.deck?`<button type="button" class="case-action" data-deck="${i}">${tr('Presentation')}<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="13" rx="2"/><path d="m8 21 4-4 4 4"/></svg></button>`:''}${other.map(x=>caseLink(x.label,x.url)).join('')}</div></article></div>${p.stats?.length?`<div class="case-stats">${p.stats.map(x=>`<div class="case-stat"><strong>${esc(x.value)}</strong><span>${esc(x.label)}</span></div>`).join('')}</div>`:''}${body}</div>`;
}
world.addEventListener('click',e=>{
 const b=e.target.closest('[data-video]');if(!b)return;
 const p=projects[Number(b.dataset.video)],v=p?.trailer,stage=b.closest('.case-video');if(!v||!stage)return;
 if(!canEmbed(v)){window.open(v.url,'_blank','noopener');return;}
 const f=document.createElement('iframe');f.title=p.name+' — '+v.label;
 const u=new URL(v.embed);u.searchParams.set('autoplay','1');
 if(youtubeTrailer(v)){u.searchParams.set('enablejsapi','1');u.searchParams.set('origin',location.origin);}
 f.src=u.href;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.setAttribute('allowfullscreen','');f.referrerPolicy='strict-origin-when-cross-origin';
 const fallback=document.createElement('a');fallback.className='case-video-fallback';fallback.href=v.url;fallback.target='_blank';fallback.rel='noopener';fallback.textContent=youtubeTrailer(v)?'YouTube':tr('Open video');
 stage.classList.add('playing');stage.replaceChildren(f,fallback);
});




const libraryGenreNames = {"Shooter": "Шутеры", "Battle royale": "Королевская битва", "Soulslike": "Soulslike", "Metroidvania": "Метроидвании", "Roguelike / Roguelite": "Рогалики", "Action RPG": "Экшен-RPG", "RPG": "Ролевые игры", "MMORPG": "MMORPG", "MOBA": "MOBA", "Real-time strategy": "Стратегии в реальном времени", "Strategy & tactics": "Стратегии и тактика", "Tower defence": "Защита башен", "Action-adventure": "Приключенческий экшен", "Stealth": "Стелс", "Survival": "Выживание", "Horror": "Хорроры", "Narrative adventure": "Сюжетные приключения", "Puzzle": "Головоломки", "Match-3 & merge": "Три в ряд и Merge", "Platformer": "Платформеры", "Arcade & casual": "Аркады и казуальные игры", "Rhythm": "Ритм-игры", "Sandbox & creation": "Песочницы и творчество", "Simulation & management": "Симуляторы и менеджмент", "Fighting & brawlers": "Файтинги и бравлеры", "Racing": "Гонки", "Sports": "Спортивные игры", "Board & card games": "Настольные и карточные игры", "Social deduction": "Социальная дедукция", "Trivia": "Викторины", "Location-based / AR": "Геолокационные / AR", "Idle / incremental": "Idle-игры", "Unclassified": "Жанр уточняется"};
const libraryPlatformNames = {"PC": "ПК", "Mobile": "Мобильные", "Web": "Браузерные"};
const libraryUiRus = {'All platforms':'Все платформы','All genres':'Все жанры','Platform':'Платформа','Genre':'Жанр','Expand all':'Развернуть все','Collapse all':'Свернуть все','Reset filters':'Сбросить фильтры','Game categories':'Категории игр','Games':'Игры'};
const libraryText=s=>language==='rus'?(libraryUiRus[s]||libraryGenreNames[s]||libraryPlatformNames[s]||tr(s)):s;
let gameLibraryFilter='all',gameLibraryQuery='',gamePlatform='all',gameGenre='all',gameGroupState=new Map();
function libraryOptions(labels,selected,allLabel){return `<option value="all"${selected==='all'?' selected':''}>${esc(libraryText(allLabel))}</option>`+Object.keys(labels).sort((a,b)=>libraryText(a).localeCompare(libraryText(b),language==='rus'?'ru':'en')).map(k=>`<option value="${esc(k)}"${selected===k?' selected':''}>${esc(libraryText(k))}</option>`).join('')}
function libraryGenreEntries(){return Object.keys(libraryGenreNames).sort((a,b)=>libraryText(a).localeCompare(libraryText(b),language==='rus'?'ru':'en'))}
function libraryGenreLabel(value){return value==='all'?libraryText('All genres'):libraryText(value)}
function libraryGenreMenu(){const entries=[['all',libraryText('All genres')],...libraryGenreEntries().map(k=>[k,libraryText(k)])];return entries.map(([value,label])=>`<button type="button" class="genre-option" role="option" data-game-genre="${esc(value)}" aria-selected="${gameGenre===value}"><span>${esc(label)}</span><svg class="genre-option-check" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.2 8.4l3 3.1 6.6-6.6" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`).join('')}
function gameLibraryMarkup(){return `<section class="game-library" aria-labelledby="game-library-title"><div class="game-library-head"><h2 id="game-library-title">${tr('Games I’ve played')}</h2><div class="game-library-tools"><div class="game-filters" role="group" aria-label="${tr('Games')}"><button type="button" data-game-filter="all" aria-pressed="${gameLibraryFilter==='all'}">${tr('All games')}</button><button type="button" data-game-filter="favourites" aria-pressed="${gameLibraryFilter==='favourites'}">${tr('Favourites')}</button></div><input class="game-search" type="search" id="game-search" placeholder="${tr('Search games')}" aria-label="${tr('Search games')}" value="${esc(gameLibraryQuery)}" autocomplete="off"></div></div><div class="game-categories-controls"><div class="game-platform-tabs" role="group" aria-label="${libraryText('Platform')}">${['all','PC','Mobile','Web'].map(k=>`<button type="button" data-game-platform="${k}" aria-pressed="${gamePlatform===k}">${esc(libraryText(k==='all'?'All platforms':k))}</button>`).join('')}</div><div class="game-genre-controls"><div class="genre-dropdown" data-genre-dropdown><button type="button" class="genre-dropdown-trigger" id="game-genre-trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="game-genre-menu"><span class="genre-dropdown-label-wrap"><span class="genre-dropdown-caption">${libraryText('Genre')}</span><span class="genre-dropdown-label">${esc(libraryGenreLabel(gameGenre))}</span></span><svg class="genre-dropdown-chevron" viewBox="0 0 16 16" aria-hidden="true"><path d="M3.5 6l4.5 4.5L12.5 6" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg></button><div class="genre-dropdown-menu" id="game-genre-menu" role="listbox" aria-label="${libraryText('Genre')}" hidden>${libraryGenreMenu()}</div></div><button type="button" class="game-reset" data-game-reset hidden>${libraryText('Reset filters')}</button></div></div><div class="game-count-row"><p class="game-library-count" id="game-library-count" aria-live="polite"></p><button type="button" class="game-group-toggle" data-game-toggle-groups>${libraryText('Collapse all')}</button></div><div class="game-group-list" id="game-list" aria-label="${libraryText('Game categories')}"></div><p class="game-library-empty" id="game-library-empty" hidden></p></section>`}
function nextGameIcon(img){
 let pending=[];try{pending=JSON.parse(img.dataset.next||'[]')}catch{}
 img.classList.remove('loaded');
 img.parentElement?.classList.remove('art-ready');
 if(pending.length){img.dataset.next=JSON.stringify(pending.slice(1));img.src=pending[0]}
 else img.remove();
}
function gameIconLoaded(img){
 const ratio=img.naturalWidth/img.naturalHeight;
 if(img.naturalWidth>=32&&img.naturalHeight>=32&&ratio>=.8&&ratio<=1.25){
   img.classList.add('loaded');img.parentElement.classList.add('art-ready');
 }else nextGameIcon(img);
}
function gameThumbMarkup(g){
 if(g.iconPending && !g.icon && !g.iconHD && !g.art && !g.iconSources?.length)return `<span class="game-thumb game-thumb-pending" aria-hidden="true"></span>`;
 const base=g.icon?`<img class="game-fallback" src="${esc(g.icon)}" alt="" loading="lazy" decoding="async">`:`<svg class="game-icon-neutral" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.3" aria-hidden="true"><path d="M8 7h8c2 0 3 2 3.7 4.6l1.1 4.4c.4 1.8-1.5 2.7-2.8 1.3l-2.5-2.6h-7L6 17.3c-1.3 1.4-3.2.5-2.8-1.3l1.1-4.4C5 9 6 7 8 7Z"/><path d="M8 9.5v4m-2-2h4m5.5-1.5h.01m2 3h.01" stroke-linecap="round"/></svg>`;
 const sources=[...new Set([g.iconHD,...(g.iconSources||[]),g.art].filter(Boolean))];const source=sources.shift();
 return `<span class="game-thumb" aria-hidden="true">${base}${source?`<img class="game-art" src="${esc(source)}" data-next="${esc(JSON.stringify(sources))}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer" onload="gameIconLoaded(this)" onerror="nextGameIcon(this)">`:''}</span>`;
}
function gameEntryMarkup(g){
 const plat=g.platforms.map(p=>libraryText(p)).join(' · ');
 const note=g.note?g.note[language]||g.note.eng:'';
 return `<li class="game-entry" title="${esc([g.name,libraryText(g.genre),plat,note].filter(Boolean).join(' — '))}">${gameThumbMarkup(g)}<span class="game-name"><strong>${esc(g.display||g.name)}</strong><small>${esc(note?note+' · '+plat:plat)}</small></span>${g.favourite?`<span class="game-star" aria-label="${tr('Favourite')}">★</span>`:''}</li>`;
}
function updateGameGroupToggle(){const b=document.querySelector('[data-game-toggle-groups]');if(!b)return;const groups=[...document.querySelectorAll('.game-genre-group')];b.hidden=!groups.length;b.textContent=libraryText(groups.some(g=>g.open)?'Collapse all':'Expand all')}
function renderGameLibrary(){
 const list=document.querySelector('#game-list');if(!list)return;
 const q=gameLibraryQuery.trim().toLocaleLowerCase();
 const source=gameLibrary.filter(g=>gameLibraryFilter==='all'||g.favourite);
 const filtered=source.filter(g=>(gamePlatform==='all'||g.platforms.includes(gamePlatform))&&(gameGenre==='all'||g.genre===gameGenre)&&[g.name,g.display,g.aliases,g.genre,libraryText(g.genre),...g.platforms].filter(Boolean).join(' ').toLocaleLowerCase().includes(q)).sort((a,b)=>a.name.localeCompare(b.name,'en'));
 const grouped=new Map();for(const g of filtered){if(!grouped.has(g.genre))grouped.set(g.genre,[]);grouped.get(g.genre).push(g)}
 const ordered=[...grouped.entries()].sort(([a],[b])=>a==='Unclassified'?1:b==='Unclassified'?-1:libraryText(a).localeCompare(libraryText(b),language==='rus'?'ru':'en'));
 document.querySelectorAll('[data-game-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.gameFilter===gameLibraryFilter)));
 document.querySelectorAll('[data-game-platform]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.gamePlatform===gamePlatform)));
 const genreLabel=document.querySelector('.genre-dropdown-label');if(genreLabel)genreLabel.textContent=libraryGenreLabel(gameGenre);
 document.querySelectorAll('[data-game-genre]').forEach(b=>b.setAttribute('aria-selected',String(b.dataset.gameGenre===gameGenre)));
 const active=Boolean(q||gamePlatform!=='all'||gameGenre!=='all'||gameLibraryFilter!=='all');
 const reset=document.querySelector('[data-game-reset]');if(reset)reset.hidden=!active;
 document.querySelector('#game-library-count').textContent=`${tr('Games')}: ${filtered.length}${active?' / '+gameLibrary.length:''}`;
 list.innerHTML=ordered.map(([genre,entries])=>{const open=(active||gameGroupState.get(genre)!==false);return `<details class="game-genre-group" data-genre="${esc(genre)}"${open?' open':''}><summary><span>${esc(libraryText(genre))}</span><span class="game-genre-count">${entries.length}</span><svg class="game-genre-chevron" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg></summary><ul class="game-list">${entries.map(gameEntryMarkup).join('')}</ul></details>`}).join('');
 const empty=document.querySelector('#game-library-empty');empty.hidden=filtered.length>0;empty.textContent=tr(gameLibraryFilter==='favourites'&&!source.length?'No favourites added yet.':'No games found.');
 updateGameGroupToggle();
}
function closeGenreDropdown(){const dd=document.querySelector('[data-genre-dropdown]');const menu=dd?.querySelector('.genre-dropdown-menu');const trigger=dd?.querySelector('.genre-dropdown-trigger');if(!dd||!menu||!trigger)return;dd.classList.remove('open');menu.hidden=true;trigger.setAttribute('aria-expanded','false')}
function toggleGenreDropdown(force){const dd=document.querySelector('[data-genre-dropdown]');const menu=dd?.querySelector('.genre-dropdown-menu');const trigger=dd?.querySelector('.genre-dropdown-trigger');if(!dd||!menu||!trigger)return;const open=force??menu.hidden;dd.classList.toggle('open',open);menu.hidden=!open;trigger.setAttribute('aria-expanded',String(open));if(open){const selected=menu.querySelector('[aria-selected="true"]');(selected||menu.querySelector('.genre-option'))?.focus()}else{trigger.focus()}}
world.addEventListener('click',e=>{
 const b=e.target.closest('[data-game-filter]');if(b){gameLibraryFilter=b.dataset.gameFilter;renderGameLibrary();return}
 const p=e.target.closest('[data-game-platform]');if(p){gamePlatform=p.dataset.gamePlatform;renderGameLibrary();return}
 const trigger=e.target.closest('.genre-dropdown-trigger');if(trigger){toggleGenreDropdown();return}
 const option=e.target.closest('[data-game-genre]');if(option){gameGenre=option.dataset.gameGenre;closeGenreDropdown();renderGameLibrary();return}
 if(e.target.closest('[data-game-reset]')){gamePlatform='all';gameGenre='all';gameLibraryFilter='all';gameLibraryQuery='';document.querySelector('#game-search').value='';closeGenreDropdown();renderGameLibrary();return}
 if(e.target.closest('[data-game-toggle-groups]')){const groups=[...document.querySelectorAll('.game-genre-group')];const open=!groups.some(g=>g.open);groups.forEach(g=>{g.open=open;gameGroupState.set(g.dataset.genre,open)});updateGameGroupToggle();return}
 if(!e.target.closest('[data-genre-dropdown]'))closeGenreDropdown()
});
world.addEventListener('input',e=>{if(e.target.id==='game-search'){gameLibraryQuery=e.target.value;renderGameLibrary()}});
world.addEventListener('keydown',e=>{if(e.target.closest('[data-genre-dropdown]')){if(e.key==='Escape'){closeGenreDropdown()}if((e.key==='Enter'||e.key===' ')&&e.target.closest('.genre-option')){e.preventDefault();e.target.click()}}});
world.addEventListener('toggle',e=>{if(e.target.matches('.game-genre-group')){gameGroupState.set(e.target.dataset.genre,e.target.open);updateGameGroupToggle()}},true);

const toolGroups=[
 {en:'QA & Development',ru:'QA и разработка',names:['Unreal Engine 5','Blender','Aseprite','Git','GitHub','GitLab','Git Extensions','TestRail','Twine','Flutter','Sandbox','Python','JavaScript']},
 {en:'Management',ru:'Управление',names:['Atlassian (Jira / Confluence / Trello)','Miro','Kaiten','Obsidian','Bitrix24','Google Workspace (Docs / Sheets / Slides)','Microsoft Office (Word / Excel / PowerPoint)','Mattermost','Figma','Adobe Workspace (Illustrator / After Effects / InDesign)']},
 {en:'Languages',ru:'Языки',names:['Russian (Native)','English (C1)'],ru_names:['Русский (родной)','Английский (C1)']}
];
function skillTags(items){return `<div class="skill-tags">${items.map(t=>typeof t==='string'?`<span class="skill-chip">${esc(t)}</span>`:`<span class="skill-chip skill-chip-group"><strong>${esc(t.label)}</strong> <span>(${esc(t.details)})</span></span>`).join('')}</div>`}
function skillsMarkup(){return `<section class="about-section" aria-labelledby="skills-title"><h2 id="skills-title">${language==='rus'?'Навыки и инструменты':'Skills & tools'}</h2><div class="about-tool-grid">${toolGroups.map(g=>{const names=language==='rus'&&g.ru_names?g.ru_names:g.names;return `<article class="tool-category"><h3>${esc(g[language==='rus'?'ru':'en'])}</h3>${skillTags(names)}</article>`}).join('')}</div></section>`}
function about(){return `<div class="realm world-content about-realm">${heading('About me')}<div class="about-centered-intro"><p class="about-intro">${tr("I enjoy turning ideas into experiences \u2014 and making the process of creating them better.")}</p><p class="about-personal-copy">${tr("My interests span game design, technical implementation and production. In the long run, I want to build a studio where creative people can make ambitious games together.")}</p></div>${skillsMarkup()}<section class="about-section about-education" aria-labelledby="education-title"><h2 id="education-title">${tr('Education')}</h2><div class="education-line"><strong>${tr('Bachelor’s in Game Development')}</strong><span>${tr('HSE University · 2022–2026')}</span></div></section>${gameLibraryMarkup()}</div>`}
const socialLinks=[
 {name:'Instagram',icon:'instagram',url:'https://www.instagram.com/dmitry_sergienko_/'},
 {name:'Telegram',icon:'telegram',url:'https://t.me/DmitrylSergienko'},
 {name:'GitHub',icon:'github',url:'https://github.com/Dmitry-Sergienko'},
 {name:'Email',icon:'email',email:'Dmitry.Sergienko@proton.me'}
];
const socialIcons={instagram:'<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor" stroke="none"/>',github:'<path d="M12 3.2a8.8 8.8 0 0 0-2.78 17.15c.44.08.6-.19.6-.43v-1.5c-2.44.53-2.95-1.04-2.95-1.04-.4-1.01-.97-1.28-.97-1.28-.79-.54.06-.53.06-.53.88.06 1.35.9 1.35.9.77 1.33 2.03.95 2.53.73.08-.57.3-.95.55-1.17-1.95-.22-4-.98-4-4.35 0-.96.34-1.74.9-2.35-.09-.22-.39-1.11.08-2.32 0 0 .74-.24 2.43.9a8.38 8.38 0 0 1 4.42 0c1.69-1.14 2.43-.9 2.43-.9.47 1.21.17 2.1.08 2.32.56.61.9 1.39.9 2.35 0 3.38-2.05 4.12-4.01 4.34.31.27.59.81.59 1.63v2.42c0 .24.16.51.61.42A8.8 8.8 0 0 0 12 3.2Z" fill="currentColor" stroke="none"/>',telegram:'<path d="M21.4 3.3 2.7 10.5c-1.3.5-1.3 1.2-.2 1.5l4.8 1.5 11.1-7c.5-.3 1-.1.6.3l-9 8.1-.3 4.8c.5 0 .8-.2 1.1-.5l2.3-2.2 4.7 3.5c.9.5 1.5.3 1.8-.8l3.1-14.9c.3-1.3-.5-1.9-1.3-1.5Z" fill="currentColor" stroke="none"/>'};
Object.assign(translations,{'Email':'Почта','Email copied':'Скопировано','Copy email address':'Скопировать адрес почты','Copy this email address:':'Скопируйте этот адрес почты:'});
socialIcons.email='<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3.8 6.5 8.2 6.2 8.2-6.2"/>';
const emailCheck='<path d="m5 12 4 4L19 6"/>';
const emailCopyIcon='<svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/></svg>';
function socialNode(s){const content=`<span class="social-orbit" aria-hidden="true"><span class="social-ring"></span><span class="social-ring inner"></span><svg viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.45" stroke-linecap="round" stroke-linejoin="round">${socialIcons[s.icon]}</svg></span><span class="node-title"${s.email?' aria-live="polite"':''}>${tr(s.name)}</span>`;if(s.email)return `<button type="button" class="social-node email-node" data-copy-email="${esc(s.email)}" aria-label="${esc(tr('Copy email address')+': '+s.email)}">${content}<span class="email-hint" aria-hidden="true">${emailCopyIcon}<span>${esc(s.email)}</span></span></button>`;return s.url?`<a class="social-node" href="${s.url}" target="_blank" rel="noopener noreferrer">${content}</a>`:`<div class="social-node pending">${content}</div>`}
let emailCopyTimer=0;
async function copySocialEmail(button){
 const address=button.dataset.copyEmail;
 let copied=false;
 try{if(navigator.clipboard?.writeText){await navigator.clipboard.writeText(address);copied=true}}catch{}
 if(!copied){
  const field=document.createElement('textarea');const previous=document.activeElement;
  field.value=address;field.setAttribute('readonly','');Object.assign(field.style,{position:'fixed',left:'0',top:'0',opacity:'0',pointerEvents:'none'});
  document.body.append(field);
  try{field.focus({preventScroll:true});field.select();field.setSelectionRange(0,address.length);copied=document.execCommand('copy')}catch{}finally{field.remove();previous?.focus({preventScroll:true})}
 }
 if(!copied){window.prompt(tr('Copy this email address:'),address);return}
 if(!button.isConnected)return;
 clearTimeout(emailCopyTimer);button.classList.add('copied');button.querySelector('.node-title').textContent=tr('Email copied');button.querySelector('.social-orbit svg').innerHTML=emailCheck;
 emailCopyTimer=setTimeout(()=>{if(button.isConnected){button.classList.remove('copied');button.querySelector('.node-title').textContent=tr('Email');button.querySelector('.social-orbit svg').innerHTML=socialIcons.email}},2200);
}
world.addEventListener('click',e=>{const button=e.target.closest('[data-copy-email]');if(button)copySocialEmail(button)});
function socialsView(){return `<div class="realm world-content social-realm">${heading('Socials')}<div class="social-collection" aria-label="${tr('Social and contact links')}">${socialLinks.map(socialNode).join('')}</div></div>`}
function updateProgress(){document.querySelector('#progress-dots').innerHTML=realms.map(r=>`<i class="${visited.has(r.key)?'done':''}"></i>`).join('');document.querySelector('#progress-text').textContent=`${visited.size} / ${realms.length}`;const done=visited.size===realms.length;document.querySelector('#quest-caption').textContent=tr(done?'Quest complete':'Discover my world');document.querySelector('.quest').classList.toggle('complete',done)}
function renderWorld(key,focus=false){if(!document.querySelector('#presentation-viewer').hidden)closePresentation(false);clearTimeout(previewExitTimer);previewExitTimer=0;current=key;root.classList.toggle('projects-open',key==='projects');root.classList.toggle('home-open',key==='home');previewIndex=-1;activeNear=null;const primary=key.startsWith('project-')?'projects':key;const realm=realms.find(r=>r.key===primary);const project=key.startsWith('project-')?projects[Number(key.split('-')[1])]:null;root.style.setProperty('--accent',project?.color||realm?.color||'#a6f5d4');root.style.setProperty('--rgb',project?.rgb||realm?.rgb||'166,245,212');if(realm){visited.add(primary);try{sessionStorage.setItem('wisp-discovered',JSON.stringify([...visited]))}catch{}}if(key.startsWith('project-')){visitedProjects.add(Number(key.split('-')[1]));try{sessionStorage.setItem('wisp-v8-projects-discovered',JSON.stringify([...visitedProjects]))}catch{}}world.innerHTML=key==='home'?home():key==='projects'?projectView():key==='about'?about():key==='socials'?socialsView():projectDetail(Number(key.split('-')[1]));if(key==='projects'){preloadProjectScenes();layoutOrbit();setProjectStage(-1)}if(key==='about')renderGameLibrary();updateProgress();window.scrollTo(0,0);document.title=key==='home'?`${person()} | ${tr('Portfolio')}`:`${key.startsWith('project-')?projects[Number(key.split('-')[1])].name:tr(realm.title)} | ${person()}`;if(focus){const h=world.querySelector('h1');if(h){h.setAttribute('tabindex','-1');h.focus({preventScroll:true})}}}
const normalize=k=>k==='contact'?'socials':k==='experience'?'home':k;
const valid=k=>k==='home'||realms.some(r=>r.key===k)||(/^project-\d+$/.test(k)&&Number(k.slice(8))<projects.length);
function navigate(key,{push=true,instant=false,focus=false,origin=null}={}){if(!valid(key)||transitioning||key===current)return;if(key==='projects')preloadProjectScenes();if(push)history.pushState({key},'',key==='home'?'#home':'#'+key);if(instant||reduced.matches){renderWorld(key,focus);return}transitioning=true;const token=++transitionToken;const rect=(origin?.querySelector('.orb-core')||origin)?.getBoundingClientRect();travel.style.setProperty('--travel-rgb',origin?.matches('.memory,.project-node,.gateway')?getComputedStyle(origin).getPropertyValue('--node-rgb'):getComputedStyle(root).getPropertyValue('--rgb'));travel.style.setProperty('--tx',rect?`${rect.left+rect.width/2}px`:'50%');travel.style.setProperty('--ty',rect?`${rect.top+rect.height/2}px`:'50%');travel.classList.remove('active');void travel.offsetWidth;travel.classList.add('active');setTimeout(()=>{if(token===transitionToken)renderWorld(key,focus)},355);setTimeout(()=>{if(token!==transitionToken)return;travel.classList.remove('active');transitioning=false},900)}
document.addEventListener('click',e=>{let b=e.target.closest('[data-go]');if(!b&&current==='projects'&&fine.matches&&e.detail>0&&!e.target.closest('a,button')){const target=nearest(e.clientX,e.clientY);if(target?.hasAttribute('data-preview'))b=target}if(b)navigate(b.dataset.go,{focus:e.detail===0,origin:b})});window.addEventListener('popstate',()=>{let k=normalize(location.hash.slice(1)||'home');if(valid(k)){transitionToken++;transitioning=false;travel.classList.remove('active');navigate(k,{push:false,instant:true})}});document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!document.querySelector('#presentation-viewer').hidden){closePresentation();return}if(current.startsWith('project-'))navigate('projects',{focus:true});else if(current!=='home')navigate('home',{focus:true})}});world.addEventListener('focusin',e=>{const b=e.target.closest('[data-preview]');if(b)showPreview(Number(b.dataset.preview))});world.addEventListener('focusout',e=>{if(e.target.closest('[data-preview]')&&!e.relatedTarget?.closest('[data-preview]'))showPreview(-1)});
let deckState=null,deckRAF=0,deckResize=null;
const viewer=document.querySelector('#presentation-viewer');
const deckIcon=kind=>`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${kind==='close'?'<path d="m6 6 12 12M18 6 6 18"/>':kind==='prev'?'<path d="m15 18-6-6 6-6"/>':'<path d="m9 18 6-6-6-6"/>'}</svg>`;
function getPresentationData(){return presentationManifest}
function openPresentation(i,trigger){
 const p=projects[i],slides=getPresentationData()[p?.deck]?.[language];if(!slides?.length)return;
 deckState={slides,index:0,trigger};
 viewer.innerHTML=`<div class="deck-window"><header class="deck-header"><div><h2 id="deck-title">${esc(p.name)}</h2><p>${tr('Presentation')} · ${language.toUpperCase()}</p></div><button class="deck-button" type="button" data-deck-action="close" aria-label="${tr('Close presentation')}">${deckIcon('close')}</button></header><div class="deck-stage"><button type="button" class="deck-button" data-deck-action="prev" aria-label="${tr('Previous slide')}">${deckIcon('prev')}</button><div class="deck-strip" tabindex="0" aria-label="${tr('Slide navigation')}">${slides.map((s,j)=>`<div class="deck-slide" data-slide="${j}" aria-label="${tr('Slide')} ${j+1}"><div class="deck-image" style="--slide-ratio:${s.w}/${s.h}"></div></div>`).join('')}</div><button type="button" class="deck-button" data-deck-action="next" aria-label="${tr('Next slide')}">${deckIcon('next')}</button></div><footer class="deck-footer"><span class="deck-counter" aria-live="polite"></span><input type="range" min="1" max="${slides.length}" value="1" aria-label="${tr('Slide navigation')}"><span class="deck-help">${tr('Swipe or scroll horizontally')}</span></footer></div>`;
 viewer.hidden=false;document.body.classList.add('presentation-open');world.inert=true;document.querySelector('#language-switch').inert=true;
 const strip=viewer.querySelector('.deck-strip');
 function updateDeckSize(){if(!deckState)return;const availableW=strip.clientWidth-8,availableH=strip.clientHeight-12;strip.querySelectorAll('.deck-image').forEach((f,j)=>{const s=slides[j],w=Math.max(1,Math.min(availableW,availableH*s.w/s.h));f.style.width=w+'px';f.style.height=(w*s.h/s.w)+'px'});strip.scrollLeft=deckState.index*strip.clientWidth;}
 deckResize=new ResizeObserver(updateDeckSize);deckResize.observe(strip);updateDeckSize();updateDeck(0);
 strip.addEventListener('scroll',()=>{if(deckRAF)return;deckRAF=requestAnimationFrame(()=>{deckRAF=0;if(deckState)updateDeck(Math.round(strip.scrollLeft/Math.max(1,strip.clientWidth)))})},{passive:true});
 strip.addEventListener('wheel',e=>{if(Math.abs(e.deltaY)>Math.abs(e.deltaX)){e.preventDefault();const factor=e.deltaMode===1?16:e.deltaMode===2?strip.clientWidth:1;strip.scrollLeft+=e.deltaY*factor;}},{passive:false});
 viewer.querySelector('input').addEventListener('input',e=>goSlide(Number(e.target.value)-1));
 viewer.querySelector('[data-deck-action=close]').focus({preventScroll:true});
}
function updateDeck(i){
 if(!deckState)return;const slides=deckState.slides; i=Math.max(0,Math.min(slides.length-1,i));deckState.index=i;
 viewer.querySelector('.deck-counter').textContent=`${i+1} / ${slides.length}`;viewer.querySelector('input').value=i+1;
 viewer.querySelector('[data-deck-action=prev]').disabled=i===0;viewer.querySelector('[data-deck-action=next]').disabled=i===slides.length-1;
 // Keep only five decoded images in the document; the remaining slots stay lightweight.
 viewer.querySelectorAll('.deck-image').forEach((box,j)=>{
  if(Math.abs(j-i)>2){if(box.childNodes.length)box.replaceChildren();return}
  if(box.childNodes.length)return;const s=slides[j];const img=document.createElement('img');img.alt=`${tr('Slide')} ${j+1}`;img.width=s.w;img.height=s.h;img.decoding='async';img.src=s.src;box.append(img);
  for(const [x,y,w,h,uri] of s.links||[]){const a=document.createElement('a');a.className='deck-hotspot';a.href=uri;a.target='_blank';a.rel='noopener noreferrer';a.title=uri;a.setAttribute('aria-label',tr('Open link'));Object.assign(a.style,{left:100*x+'%',top:100*y+'%',width:100*w+'%',height:100*h+'%'});box.append(a)}
 });
}
function goSlide(i){if(!deckState)return;const strip=viewer.querySelector('.deck-strip');i=Math.max(0,Math.min(deckState.slides.length-1,i));const jump=Math.abs(i-deckState.index)>1;updateDeck(i);strip.scrollTo({left:i*strip.clientWidth,behavior:jump||reduced.matches?'instant':'smooth'})}
function closePresentation(restore=true){
 if(viewer.hidden)return;const trigger=deckState?.trigger;deckState=null;if(deckResize){deckResize.disconnect();deckResize=null}if(deckRAF){cancelAnimationFrame(deckRAF);deckRAF=0}viewer.hidden=true;viewer.replaceChildren();document.body.classList.remove('presentation-open');world.inert=false;document.querySelector('#language-switch').inert=false;if(restore&&trigger?.isConnected)trigger.focus({preventScroll:true});
}
world.addEventListener('click',e=>{const b=e.target.closest('[data-deck]');if(b)openPresentation(Number(b.dataset.deck),b)});
viewer.addEventListener('click',e=>{if(e.target===viewer){closePresentation();return}const b=e.target.closest('[data-deck-action]');if(!b||!deckState)return;const action=b.dataset.deckAction;if(action==='close')closePresentation();else goSlide(deckState.index+(action==='next'?1:-1))});
document.addEventListener('keydown',e=>{if(viewer.hidden)return;if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)&&e.target.tagName!=='INPUT'){e.preventDefault();goSlide(e.key==='Home'?0:e.key==='End'?deckState.slides.length-1:deckState.index+(e.key==='ArrowRight'?1:-1))}if(e.key==='Tab'){const controls=Array.from(viewer.querySelectorAll('button:not(:disabled),input,a[href],[tabindex="0"]'));const first=controls[0],last=controls.at(-1);if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}}});

syncLanguage();document.querySelector('#language-switch').addEventListener('click',e=>{const b=e.target.closest('[data-lang]');if(b)setLanguage(b.dataset.lang)});
let start=normalize(location.hash.slice(1));renderWorld(valid(start)?start:'home');
// Ambient lights: a quiet open space, with local particle attraction near the wisp.
const ac=document.querySelector('#ambient'),ax=ac.getContext('2d'),canvas=document.querySelector('#wisp'),ctx=canvas.getContext('2d');let enabled=fine.matches&&!reduced.matches,seen=false,x=0,y=0,hover=false,scale=1,lastTime=0,particles=[],ripples=[],trail=[],w=0,h=0,frameId=0,ambientFrame=0,attractionTick=0;
// V51: persistent document-space starfield, with exact 1:1 scroll tracking.
// The background spans the entire document without allocating a document-sized bitmap.
const ambientParallax=1, ambientBandHeight=640;
const ambientBands=new Map();
let canvasDpr=0,ambientDeepDensity=0,ambientLastScroll=NaN,ambientScrollUntil=0;
function ambientBand(index){
 let band=ambientBands.get(index);
 if(!band){band=[];ambientBands.set(index,band)}
 const count=Math.max(1,Math.round(ambientDeepDensity*ambientBandHeight));
 while(band.length<count){band.push({u:Math.random(),v:Math.random(),r:.45+Math.random()*1.1,a:.09+Math.random()*.32,p:Math.random()*6.28,phase:Math.random()*6.28,speed:.00012+Math.random()*.00015,dx:0,dy:0})}
 return band.slice(0,count);
}
function resize(){
 const bounds=document.querySelector('#ambient-layer').getBoundingClientRect();
 const nextW=bounds.width,nextH=bounds.height,d=Math.min(devicePixelRatio||1,2);
 if(nextW<=0||nextH<=0)return;
 if(w===nextW&&h===nextH&&canvasDpr===d)return;
 w=nextW;h=nextH;canvasDpr=d;
 for(const [c,k] of [[canvas,ctx],[ac,ax]]){c.width=Math.round(w*d);c.height=Math.round(h*d);k.setTransform(c.width/w,0,0,c.height/h,0,0)}
 const totalCount=Math.max(8,Math.min(92,Math.round(w*h/12000)));
 ambientDeepDensity=totalCount/h;
}
resize();addEventListener('resize',resize,{passive:true});
if('ResizeObserver' in window){const ambientObserver=new ResizeObserver(resize);ambientObserver.observe(document.querySelector('#ambient-layer'));}
function sync(){document.body.classList.toggle('wisp-on',enabled&&seen&&fine.matches);canvas.classList.toggle('visible',enabled&&seen&&fine.matches);if(!enabled){particles=[];ripples=[];trail=[];ctx.clearRect(0,0,w,h);cancelAnimationFrame(frameId);frameId=0}if(enabled&&seen&&!frameId)frameId=requestAnimationFrame(render)}fine.addEventListener('change',()=>{enabled=fine.matches&&!reduced.matches;sync()});reduced.addEventListener('change',()=>{enabled=fine.matches&&!reduced.matches;sync();if(!reduced.matches&&!ambientFrame)ambientFrame=requestAnimationFrame(ambient)});sync();
function nearest(px,py){
  if(transitioning)return null;
  if(current==='projects'){
    const ring=world.querySelector('#project-ring');if(!ring)return null;
    const bounds=ring.getBoundingClientRect(),style=getComputedStyle(ring);
    const cx=bounds.left+parseFloat(style.getPropertyValue('--cx'));
    const cy=bounds.top+parseFloat(style.getPropertyValue('--cy'));
    const rx=parseFloat(style.getPropertyValue('--rx')),ry=parseFloat(style.getPropertyValue('--ry'));
    const orbH=parseFloat(style.getPropertyValue('--orb-h'));
    // An invisible continuous hover corridor joins the ten project orbs.
    // The centre and distant empty space remain neutral, as before.
    const radius=Math.hypot((px-cx)/rx,(py-cy)/ry);
    const onOrbit=radius>=.72&&radius<=1.30;
    const gateway=ring.querySelector('.gateway');
    if(gateway){const r=gateway.getBoundingClientRect(),c=gateway.querySelector('.orb-core').getBoundingClientRect();
      if((px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom)||Math.hypot(px-c.left-c.width/2,py-c.top-c.height/2)<65)return gateway;
    }
    let best=null,score=Infinity;
    for(const b of ring.querySelectorAll('.project-node')){
      const r=b.getBoundingClientRect();
      // Use the stationary button anchor, not the animated glow/core.
      const d=Math.hypot(px-r.left-r.width/2,py-r.top-orbH/2);
      const inside=px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom;
      if((inside||onOrbit)&&d<score){score=d;best=b;}
    }
    return best;
  }
  let best=null,score=Infinity;
  for(const b of world.querySelectorAll('.memory,.gateway')){
    const r=b.getBoundingClientRect(),core=b.querySelector('.orb-core').getBoundingClientRect();
    const dist=Math.hypot(px-(core.left+core.width/2),py-(core.top+core.height/2));
    const inside=px>=r.left&&px<=r.right&&py>=r.top&&py<=r.bottom;
    if((inside||dist<(b.matches('.gateway')?65:104))&&dist<score){best=b;score=dist}
  }
  return best;
}
function setNear(b){
  if(activeNear===b)return;
  if(activeNear)activeNear.classList.remove('near');activeNear=b;if(b)b.classList.add('near');
  if(current==='projects'){
    if(b?.hasAttribute('data-preview'))showPreview(Number(b.dataset.preview));
    else if(b?.matches('.gateway'))showPreview(-1);
    else if(previewIndex>=0){
      clearTimeout(previewExitTimer);
      // Briefly hold the last image across a gap; cancel on the next project.
      previewExitTimer=setTimeout(()=>{previewExitTimer=0;if(current==='projects'&&!activeNear?.hasAttribute('data-preview'))showPreview(-1)},240);
    }
  }
}
function drawAmbientDot(px,py,p,t){
 const alpha=p.a*(.75+.25*Math.sin(t*.001+p.p));
 ax.fillStyle=`rgba(179,235,213,${alpha})`;
 ax.beginPath();ax.arc(px,py,p.r,0,Math.PI*2);ax.fill();
}
function ambient(t){
 ambientFrame=0;if(reduced.matches)return;
 ax.clearRect(0,0,w,h);
 // Stars are anchored to document coordinates, with no scroll easing or parallax lag.
 // Suspend cursor attraction during scrolling so it cannot hold stars near the pointer.
 const scroll=Math.max(0,window.scrollY);
 if(scroll!==ambientLastScroll){ambientLastScroll=scroll;ambientScrollUntil=t+160;}
 const isScrolling=t<ambientScrollUntil;
 const depth=scroll*ambientParallax;
 const first=Math.floor((depth-36)/ambientBandHeight),last=Math.floor((depth+h+36)/ambientBandHeight);
 for(let index=first;index<=last;index++){
  for(const p of ambientBand(index)){
   const phase=t*p.speed+p.phase;
   const bx=((p.u*w+Math.sin(phase)*14)%w+w)%w;
   const by=index*ambientBandHeight+p.v*ambientBandHeight-depth+Math.cos(phase)*13;
   if(!isScrolling){p.dx*=.99;p.dy*=.99;}
   let px=bx+p.dx,py=by+p.dy;
   const dist=Math.hypot(x-px,y-py);
   if(!isScrolling&&enabled&&seen&&dist<115&&dist>5){const pull=(1-dist/115)*.35;p.dx+=(x-px)/dist*pull;p.dy+=(y-py)/dist*pull;px=bx+p.dx;py=by+p.dy;}
   if(py>=-3&&py<=h+3)drawAmbientDot(px,py,p,t);
  }
 }
 ambientFrame=requestAnimationFrame(ambient);
}
if(!reduced.matches)ambientFrame=requestAnimationFrame(ambient);
function glow(gx,gy,r,alpha,hot=false){if(r<=0)return;const g=ctx.createRadialGradient(gx,gy,0,gx,gy,r);g.addColorStop(0,hot?`rgba(252,255,242,${alpha})`:`rgba(195,255,223,${alpha})`);g.addColorStop(.22,`rgba(159,255,211,${alpha*.7})`);g.addColorStop(.48,`rgba(92,229,192,${alpha*.24})`);g.addColorStop(1,'rgba(66,200,177,0)');ctx.fillStyle=g;ctx.fillRect(gx-r,gy-r,r*2,r*2)}
function render(t){frameId=0;if(!enabled||!seen)return;const dt=Math.min(35,t-(lastTime||t));lastTime=t;ctx.clearRect(0,0,w,h);scale+=((hover||activeNear?1.48:1)-scale)*.18;const tail=trail[0]||{x:x+1,y};if(Math.hypot(tail.x-x,tail.y-y)>.45){trail.unshift({x,y,life:1});if(trail.length>24)trail.pop();for(let i=0;i<2;i++)particles.push({x:x+(Math.random()-.5)*8,y:y+(Math.random()-.5)*8,vx:(Math.random()-.5)*.34,vy:-.3-Math.random()*.35,life:1,size:1+Math.random()*2})}if(activeNear&&t-attractionTick>24&&!transitioning){attractionTick=t;const r=activeNear.querySelector('.orb-core').getBoundingClientRect();let sx=r.left+r.width/2+(Math.random()-.5)*60,sy=r.top+r.height/2+(Math.random()-.5)*60;particles.push({x:sx,y:sy,vx:0,vy:0,life:1,size:.8+Math.random()*1.3,attract:true,rgb:getComputedStyle(activeNear).getPropertyValue('--node-rgb').trim()})}for(const p of trail){p.life-=dt*.0035;if(p.life>0)glow(p.x,p.y,10*p.life,.12*p.life)}trail=trail.filter(p=>p.life>0);particles=particles.filter(p=>p.life>0);for(const p of particles){if(p.attract){let d=Math.hypot(x-p.x,y-p.y);if(d<5){p.life=0;continue}p.vx+=(x-p.x)/d*.2;p.vy+=(y-p.y)/d*.2;p.vx*=.94;p.vy*=.94}p.x+=p.vx*dt/16;p.y+=p.vy*dt/16;p.life-=dt*(p.attract?.00135:.0019);if(p.life>0){if(p.rgb){const g=ctx.createRadialGradient(p.x,p.y,0,p.x,p.y,p.size*4);g.addColorStop(0,`rgba(${p.rgb},${.75*p.life})`);g.addColorStop(1,`rgba(${p.rgb},0)`);ctx.fillStyle=g;ctx.fillRect(p.x-p.size*4,p.y-p.size*4,p.size*8,p.size*8)}else glow(p.x,p.y,p.size*3,.42*p.life);ctx.fillStyle=`rgba(${p.rgb||'231,255,233'},${p.life*.8})`;ctx.beginPath();ctx.arc(p.x,p.y,p.size*.42,0,Math.PI*2);ctx.fill()}}for(const r of ripples){r.age+=dt;const a=1-r.age/560;if(a>0){ctx.strokeStyle=`rgba(176,255,218,${a*.48})`;ctx.lineWidth=1.2;ctx.beginPath();ctx.arc(r.x,r.y,7+r.age*.085,0,Math.PI*2);ctx.stroke();glow(r.x,r.y,25+r.age*.06,a*.16)}}ripples=ripples.filter(r=>r.age<560);glow(x,y,35*scale,.37,true);glow(x,y,13*scale,.95,true);ctx.fillStyle='#f5fff0';ctx.beginPath();ctx.arc(x,y,3.25*scale,0,Math.PI*2);ctx.fill();if(hover){ctx.strokeStyle='rgba(205,255,231,.57)';ctx.lineWidth=.8;ctx.beginPath();ctx.arc(x,y,10.5*scale,0,Math.PI*2);ctx.stroke()}frameId=requestAnimationFrame(render)}
window.addEventListener('pointermove',e=>{if(e.pointerType==='touch'||!fine.matches)return;x=e.clientX;y=e.clientY;const target=nearest(x,y);hover=!!e.target.closest('a,button')||!!(current==='projects'&&target?.hasAttribute('data-preview'));setNear(target);if(!seen){seen=true;lastTime=0;sync()}},{passive:true});window.addEventListener('scroll',()=>{if(!seen||!fine.matches||transitioning)return;const target=nearest(x,y);hover=!!document.elementFromPoint(x,y)?.closest('a,button')||!!(current==='projects'&&target?.hasAttribute('data-preview'));setNear(target)},{passive:true});window.addEventListener('pointerdown',e=>{if(!enabled||e.pointerType==='touch')return;ripples.push({x:e.clientX,y:e.clientY,age:0});for(let i=0;i<15;i++){let a=Math.random()*Math.PI*2,s=1.2+Math.random()*2.2;particles.push({x:e.clientX,y:e.clientY,vx:Math.cos(a)*s,vy:Math.sin(a)*s,life:1,size:1+Math.random()*2})}},{passive:true});function hideWisp(){seen=false;cancelAnimationFrame(frameId);frameId=0;trail=[];particles=[];ripples=[];ctx.clearRect(0,0,w,h);setNear(null);if(current==='projects')showPreview(-1);sync()}document.addEventListener('mouseleave',hideWisp);window.addEventListener('blur',hideWisp);document.addEventListener('keydown',e=>{if(e.key==='Tab')hideWisp()});
