/* Your text lives in content.js. You don't need to touch this file. */

/* ============ CONTENT ============ */
const esc = s => String(s).replace(/[&<>"']/g, c=>`&#${c.charCodeAt(0)};`);
const tags = items => `<div>${items.map(t=>`<span class="tag">${esc(t)}</span>`).join('')}</div>`;
const link = (url, text, attrs='target="_blank" rel="noopener"') => `<a href="${esc(url)}" ${attrs}>${esc(text)}</a>`;
const has = v => v.length > 0;
const P = PROFILE;
const OS_NAME = P.firstName.toUpperCase().replace(/\s+/g,'_') + '_OS';

// sections whose content is empty in content.js are left out
const SECTIONS = [
  {
    id:'about', label:'About Me', show:has(P.about),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="3" width="20" height="13"/><rect x="9" y="18" width="6" height="2" fill="#0b0414"/><rect x="6" y="20" width="12" height="2"/><rect x="5" y="5" width="14" height="9" fill="#0b0414"/></svg>`,
    body:`<h3>ABOUT_ME.TXT</h3>${P.about.map(p=>`<p>${esc(p)}</p>`).join('')}`
  },
  {
    id:'education', label:'Education', show:has(P.education),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="12,3 22,8 12,13 2,8"/><rect x="6" y="10" width="2" height="7"/><rect x="16" y="10" width="2" height="7"/><rect x="10" y="16" width="4" height="4"/></svg>`,
    body:`<h3>EDUCATION.LOG</h3>${P.education.map(e=>`<p><b>${esc(e.school)}</b><br>${esc(e.degree)}<br>${esc(e.dates)}</p>`).join('<hr class="divider">')}`
  },
  {
    id:'experience', label:'Experience', show:has(P.experience),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="7" width="20" height="13"/><rect x="9" y="4" width="6" height="3" fill="none" stroke="currentColor" stroke-width="2"/><rect x="2" y="7" width="20" height="4" fill="#0b0414"/></svg>`,
    body:`<h3>EXPERIENCE.LOG</h3>${P.experience.map(j=>`
      <div class="job">
        <div class="job-title">${esc(j.title)} / ${esc(j.company)}</div>
        <div class="job-meta">${esc(j.dates)}</div>
        <ul>${j.points.map(p=>`<li>${esc(p)}</li>`).join('')}</ul>
      </div>`).join('')}`
  },
  {
    id:'projects', label:'Projects', show:has(P.projects),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="7" width="20" height="14"/><polygon points="2,7 9,7 11,4 2,4"/></svg>`,
    body:`<h3>PROJECTS/</h3>${P.projects.map(p=>`
      <div class="project">
        <div class="project-title">${esc(p.name)}</div>
        <div class="project-stack">${tags(p.stack)}</div>
        <p class="project-desc">${esc(p.description)}${p.link ? ' '+link(p.link,'View project') : ''}</p>
      </div>`).join('')}`
  },
  {
    id:'skills', label:'Skills', show:has(P.skills) || has(P.languages),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="13,2 4,14 11,14 9,22 20,9 12,9"/></svg>`,
    body:`<h3>SKILLS.SYS</h3>${P.skills.map(s=>`<p><b>${esc(s.group)}</b></p>${tags(s.items)}`).join('')}${has(P.languages) ? `<p><b>Languages</b></p>${tags(P.languages)}` : ''}`
  },
  {
    id:'certificates', label:'Certificates', show:has(P.certificates),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="8" r="6"/><polygon points="8,13 5,21 12,18 19,21 16,13"/></svg>`,
    body:`<h3>CERTIFICATES.DAT</h3>${P.certificates.map(c=>`
      <div class="project">
        <div class="project-title">${esc(c.name)}</div>
        <div class="job-meta">${esc(c.issuer)} · ${esc(c.date)}</div>
      </div>`).join('')}`
  },
  {
    id:'activities', label:'Activities', show:has(P.activities),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="8" width="20" height="9"/><rect x="5" y="10" width="2" height="2" fill="#0b0414"/><rect x="4" y="11" width="4" height="2" fill="#0b0414"/><rect x="5" y="12" width="2" height="2" fill="#0b0414"/><circle cx="17" cy="11" r="1.4" fill="#0b0414"/><circle cx="19.5" cy="13.5" r="1.4" fill="#0b0414"/></svg>`,
    body:`<h3>ACTIVITIES.LOG</h3>${P.activities.map(a=>`
      <div class="project">
        <div class="project-title">${esc(a.name)}</div>
        <p class="project-desc">${esc(a.detail)}</p>
      </div>`).join('')}`
  },
  {
    id:'cv', label:'Download CV', show:has(P.cv), href:P.cv, download:P.cv.split('/').pop(),
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><polygon points="4,2 15,2 20,7 20,22 4,22"/><polygon points="15,2 15,7 20,7" fill="#0b0414"/><rect x="11" y="9" width="2" height="7" fill="#0b0414"/><polygon points="8,13 16,13 12,18" fill="#0b0414"/></svg>`,
  },
  {
    id:'contact', label:'Contact', show:true,
    icon:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="5" width="20" height="14"/><polygon points="2,5 12,13 22,5" fill="#0b0414"/></svg>`,
    body:`<h3>CONTACT.INFO</h3>
      ${P.location ? `<p>Location: ${esc(P.location)}</p>` : ''}
      ${P.email ? `<p>Email: ${link('mailto:'+P.email, P.email, '')}</p>` : ''}
      ${P.phone ? `<p>Phone: ${esc(P.phone)}</p>` : ''}
      ${P.links.map(l=>`<p>${esc(l.label)}: ${link(l.url, l.url.replace(/^https?:\/\/(www\.)?/,''))}</p>`).join('')}
      ${P.cv ? `<p>CV: ${link(P.cv,'Download','download')}</p>` : ''}`
  },
].filter(sec=>sec.show);

document.getElementById('desktop-title').textContent = OS_NAME + ' v1.0';
document.getElementById('desktop-sub').textContent = '// ' + [P.name, P.role].filter(Boolean).join(' · ');
document.getElementById('sm-head').textContent = P.firstName.toUpperCase() + ' // MENU';

/* ============ BOOT SEQUENCE ============ */
const bootLines = [
  OS_NAME + " v1.0 - BIOS INIT",
  "MEMORY CHECK ......... OK",
  "LOADING DEV_STACK .... OK",
  "LOADING NET_STACK .... OK",
  "MOUNTING /PORTFOLIO .. OK",
  "STARTING DESKTOP ENV ...",
];
const bootEl = document.getElementById('boot-lines');
let bootDone = false;
function runBoot(){
  bootLines.forEach((line, i)=>{
    setTimeout(()=>{
      const d = document.createElement('div');
      d.className='line';
      d.textContent = line;
      bootEl.appendChild(d);
      if(i === bootLines.length-1){
        const c = document.createElement('span');
        c.className='cursor';
        d.appendChild(c);
      }
    }, i*260);
  });
  setTimeout(finishBoot, bootLines.length*260 + 500);
}
function finishBoot(){
  if(bootDone) return;
  bootDone = true;
  document.getElementById('boot').style.display='none';
  document.getElementById('desktop').classList.add('on');
}
document.getElementById('boot').addEventListener('click', finishBoot);
runBoot();

/* ============ LINK ENTRIES ============ */
// entries with an href (e.g. the CV) download/open a file instead of opening a window
function activate(sec){
  if(!sec.href) return openWindow(sec.id);
  const a = document.createElement('a');
  a.href = sec.href;
  if(sec.download) a.download = sec.download;
  else a.target = '_blank';
  document.body.appendChild(a);
  a.click();
  a.remove();
}

/* ============ ICON GRID ============ */
const grid = document.getElementById('icon-grid');
SECTIONS.forEach(sec=>{
  const div = document.createElement('button');
  div.className='icon';
  div.innerHTML = `<div class="icon-glyph">${sec.icon}</div><div class="icon-label">${sec.label}</div>`;
  div.addEventListener('click', ()=>activate(sec));
  grid.appendChild(div);
});

/* ============ WINDOW MANAGEMENT ============ */
let zTop = 100;
const openWins = new Set();

function createWindowShell(id, icon, label){
  const win = document.createElement('div');
  win.className='win hidden';
  win.id = 'win-'+id;
  win.style.top = (56 + Math.random()*30)+'px';
  win.innerHTML = `
    <div class="win-title">
      <div class="t-left">
        <span class="t-icon">${icon}</span>
        <span class="t-text">${label.toUpperCase()}</span>
      </div>
      <div class="win-btns">
        <button class="min" title="Minimize">_</button>
        <button class="close" title="Close">X</button>
      </div>
    </div>
    <div class="win-body"></div>
  `;
  document.getElementById('desktop').appendChild(win);
  win.querySelector('.close').addEventListener('click', ()=>closeWindow(id));
  win.querySelector('.min').addEventListener('click', ()=>toggleMinimize(id));
  win.querySelectorAll('.win-btns button').forEach(b=>{
    // stop the tap from ever reaching the title bar's drag handler, so a
    // touch that lands a pixel outside the (small) button hitbox can't
    // get mistaken for the start of a window drag
    b.addEventListener('pointerdown', e=>e.stopPropagation());
    b.addEventListener('touchstart', e=>e.stopPropagation(), {passive:true});
  });
  win.addEventListener('mousedown', ()=>focusWindow(id));
  win.addEventListener('touchstart', ()=>focusWindow(id), {passive:true});
  makeDraggable(win, win.querySelector('.win-title'));
  return win;
}

function buildWindow(sec){
  const win = createWindowShell(sec.id, sec.icon, sec.label);
  win.querySelector('.win-body').innerHTML = sec.body;
  return win;
}

function openWindow(id){
  const sec = SECTIONS.find(s=>s.id===id);
  let win = document.getElementById('win-'+id);
  if(!win) win = buildWindow(sec);
  openWins.add(id);
  focusWindow(id);
}
function closeWindow(id){
  const win = document.getElementById('win-'+id);
  if(win) win.classList.add('hidden');
  openWins.delete(id);
  renderTabs();
}
function toggleMinimize(id){
  const win = document.getElementById('win-'+id);
  if(!win) return;
  win.classList.toggle('hidden');
  renderTabs();
}
function focusWindow(id){
  const win = document.getElementById('win-'+id);
  if(!win) return;
  zTop += 1;
  win.style.zIndex = zTop;
  win.classList.remove('hidden');
  renderTabs();
}
function renderTabs(){
  const bar = document.getElementById('task-tabs');
  bar.innerHTML = '';
  openWins.forEach(id=>{
    const sec = SECTIONS.find(s=>s.id===id) || TERMINAL_SECTION;
    const win = document.getElementById('win-'+id);
    const tab = document.createElement('div');
    tab.className = 'task-tab' + (win && !win.classList.contains('hidden') ? ' active':'');
    tab.textContent = (sec.label||id);
    tab.addEventListener('click', ()=>{
      if(win.classList.contains('hidden')) focusWindow(id);
      else toggleMinimize(id);
    });
    bar.appendChild(tab);
  });
}

function makeDraggable(win, handle){
  let dragging=false, offX=0, offY=0;
  handle.addEventListener('pointerdown', (e)=>{
    if(e.target.closest('button')) return;
    dragging=true;
    handle.setPointerCapture(e.pointerId);
    const r = win.getBoundingClientRect();
    offX = e.clientX - r.left;
    offY = e.clientY - r.top;
    win.style.transform='none';
    win.style.left = r.left+'px';
    focusWindow(win.id.replace('win-',''));
  });
  handle.addEventListener('pointermove', (e)=>{
    if(!dragging) return;
    const maxX = window.innerWidth - win.offsetWidth - 4;
    const maxY = window.innerHeight - 60 - win.offsetHeight;
    let nx = e.clientX - offX;
    let ny = e.clientY - offY;
    nx = Math.max(4, Math.min(nx, maxX));
    ny = Math.max(4, Math.min(ny, maxY));
    win.style.left = nx+'px';
    win.style.top = ny+'px';
  });
  handle.addEventListener('pointerup', ()=>{dragging=false;});
  handle.addEventListener('pointercancel', ()=>{dragging=false;});
}

/* ============ START MENU ============ */
const startBtn = document.getElementById('start-btn');
const startMenu = document.getElementById('start-menu');
const smItems = document.getElementById('sm-items');
SECTIONS.forEach(sec=>{
  const b = document.createElement('button');
  b.textContent = sec.label;
  b.addEventListener('click', ()=>{ activate(sec); startMenu.classList.remove('open'); });
  smItems.appendChild(b);
});
const termBtn = document.createElement('button');
termBtn.textContent = '> Terminal';
termBtn.addEventListener('click', ()=>{ openTerminal(); startMenu.classList.remove('open'); });
smItems.appendChild(termBtn);

startBtn.addEventListener('click', ()=>startMenu.classList.toggle('open'));
document.addEventListener('click', (e)=>{
  if(!startMenu.contains(e.target) && e.target!==startBtn){
    startMenu.classList.remove('open');
  }
});
document.getElementById('sm-shutdown').addEventListener('click', ()=>{
  document.getElementById('shutdown-screen').classList.add('on');
});

/* ============ TERMINAL EASTER EGG ============ */
const PROMPT = P.firstName.toLowerCase().replace(/\s+/g,'') + '@portfolio:~$';
const TERMINAL_SECTION = {
  id:'terminal', label:'Terminal',
  icon:`<svg viewBox="0 0 24 24" fill="currentColor"><rect x="2" y="3" width="20" height="18"/><rect x="4" y="6" width="16" height="12" fill="#050208"/></svg>`,
};
function openTerminal(){
  let win = document.getElementById('win-terminal');
  if(!win){
    win = createWindowShell(TERMINAL_SECTION.id, TERMINAL_SECTION.icon, TERMINAL_SECTION.label);
    win.querySelector('.win-body').innerHTML = `
      <div id="term-log">${esc(OS_NAME)} Terminal: type "help" and press enter\n</div>
      <div id="term-line"><span class="p">${esc(PROMPT)}</span><input id="term-input" aria-label="Terminal command" autocomplete="off" spellcheck="false"></div>
    `;

    const input = win.querySelector('#term-input');
    const log = win.querySelector('#term-log');
    const commands = {
      help: ()=> "commands: whoami, about, skills, projects, certs, cv, contact, clear",
      whoami: ()=> [P.name, P.role].filter(Boolean).join(', '),
      about: ()=> P.about.join('\n'),
      skills: ()=> P.skills.flatMap(x=>x.items).join(', '),
      projects: ()=> P.projects.map(x=>x.name).join(', '),
      certs: ()=> P.certificates.map(x=>x.name).join(', '),
      cv: ()=> { if(!P.cv) return 'no CV here yet'; activate(SECTIONS.find(x=>x.id==='cv')); return `downloading ${P.cv.split('/').pop()} ...`; },
      contact: ()=> [P.email, ...P.links.map(x=>x.url)].filter(Boolean).join('\n'),
      clear: ()=> { log.textContent=''; return null; },
    };
    input.addEventListener('keydown', (e)=>{
      if(e.key !== 'Enter') return;
      const raw = input.value.trim();
      const cmd = raw.toLowerCase();
      log.textContent += `${PROMPT} ${raw}\n`;
      if(cmd.startsWith('sudo')){
        log.textContent += "nice try. access denied.\n";
      } else if(Object.hasOwn(commands, cmd)){
        const out = commands[cmd]();
        if(out) log.textContent += out+'\n';
      } else if(cmd.length){
        log.textContent += `command not found: ${raw}\n`;
      }
      input.value='';
      log.scrollTop = log.scrollHeight;
    });
  }
  openWins.add('terminal');
  focusWindow('terminal');
  setTimeout(()=>win.querySelector('#term-input')?.focus(), 50);
}
