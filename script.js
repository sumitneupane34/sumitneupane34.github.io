(() => {
  'use strict';
  const data = window.PORTFOLIO || {};
  const $ = id => document.getElementById(id);
  const el = (tag, cls, txt) => { const n = document.createElement(tag); if(cls) n.className = cls; if(txt !== undefined) n.textContent = txt; return n; };
  const name = typeof data.name === 'string' && data.name.trim() ? data.name.trim() : 'Sumit Neupane';
  $('heroName').replaceChildren(document.createTextNode(name), el('span','','.'));
  $('introduction').textContent = data.introduction || '';
  document.title = `${name} — Portfolio`;
  $('copyright').textContent = `© ${new Date().getFullYear()} ${name}`;
  // Only allow ordinary web links and local assets; never inject HTML from content.js.
  function safeUrl(value) {
    if(typeof value !== 'string' || !value.trim()) return '';
    const raw = value.trim();
    if(/^\.\/assets\//i.test(raw) && !raw.includes('..') && !raw.includes('\\')) return raw;
    try { const u = new URL(raw); return ['http:', 'https:'].includes(u.protocol) ? u.href : ''; } catch { return ''; }
  }
  function webLink(label, raw) {
    const href = safeUrl(raw); if(!href) return null;
    const a = el('a','',label); a.href = href; a.target = '_blank'; a.rel = 'noopener noreferrer'; return a;
  }
  const icons = {
    document: '<path d="M6 3h9l4 4v14H6zM14 3v5h5M9 12h7M9 16h7"/>',
    code: '<path d="m8 7-5 5 5 5m8-10 5 5-5 5m-2-14-4 18"/>',
    folder: '<path d="M3 6h7l2 2h9v12H3z"/>'
  };
  function sectionIcon(key) {
    const i = el('span','category-icon'); i.setAttribute('aria-hidden','true');
    i.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">${Object.hasOwn(icons,key)?icons[key]:icons.folder}</svg>`;
    return i;
  }
  const index = $('projectIndex');
  const sections = Array.isArray(data.sections) ? data.sections : [];
  sections.forEach(section => {
    if(!section || !section.title) return;
    const projects = Array.isArray(section.projects) ? section.projects.filter(p => p && p.title) : [];
    const details = el('details','project-section reveal');
    const summary = el('summary');
    const copy = el('div','summary-copy'); copy.append(el('strong','',section.title));
    if(section.description) copy.append(el('small','',section.description));
    summary.append(sectionIcon(section.icon),copy,el('span','count',String(projects.length).padStart(2,'0')),el('span','chevron','+'));
    const body = el('div','entries');
    projects.forEach(project => {
      const row = el('article','entry'), text = el('div','entry-body'), actions = el('div','entry-actions');
      if(project.topic) text.append(el('div','topic',project.topic));
      text.append(el('h3','',project.title));
      if(project.description) text.append(el('p','',project.description));
      const pdf = webLink('View PDF ↗',project.pdf), link = webLink('Open project ↗',project.link);
      if(pdf) actions.append(pdf); if(link) actions.append(link);
      if(!actions.children.length) actions.append(el('span','pending','Coming soon'));
      row.append(text,actions); body.append(row);
    });
    if(!projects.length) body.append(el('p','empty','New entries coming soon.'));
    details.append(summary,body); index.append(details);
  });
  if(!index.children.length) index.append(el('p','empty','New projects coming soon.'));
  const contacts = $('contactLinks'), links = data.links || {};
  contacts.replaceChildren();
  const email = typeof links.email === 'string' && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(links.email) ? links.email : '';
  if(email) { const a = el('a','', 'Email'); a.href = `mailto:${email}`; a.append(el('span','','↗')); contacts.append(a); }
  [['LinkedIn',links.linkedin],['GitHub',links.github],['CV',links.resume]].forEach(([label,raw]) => { const a = webLink(label,raw); if(a) { a.append(el('span','','↗')); contacts.append(a); } });
  // Motion is decorative and can be paused. Respect reduced-motion preferences.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let playing = !reduced.matches, raf = 0, last = 0, width = 0, height = 0, drops = [];
  const canvas = $('matrixRain'), ctx = canvas.getContext('2d'), toggle = $('motionToggle');
  const chars = '01アイウエオカキクケコサシスセソ';
  const reveal = document.querySelectorAll('.reveal');
  let observer;
  if('IntersectionObserver' in window) {
    observer = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } }),{threshold:.08});
    reveal.forEach(e=>observer.observe(e));
  } else reveal.forEach(e=>e.classList.add('visible'));
  function resize() { if(!ctx) return; const r = canvas.getBoundingClientRect(), dpr = Math.min(devicePixelRatio || 1,2); width=r.width; height=r.height; canvas.width=Math.max(1,Math.round(width*dpr)); canvas.height=Math.max(1,Math.round(height*dpr)); ctx.setTransform(dpr,0,0,dpr,0,0); drops=Array.from({length:Math.ceil(width/24)},()=>-Math.random()*height); }
  function tick(t) { if(!playing || document.hidden || !ctx) return; raf=requestAnimationFrame(tick); if(t-last<72) return; last=t; ctx.fillStyle='rgba(6,12,9,.15)'; ctx.fillRect(0,0,width,height); ctx.font='13px monospace'; drops.forEach((y,i)=>{ctx.fillStyle=Math.random()>.95?'#b9ffcc':'rgba(62,220,110,.42)'; ctx.fillText(chars[Math.floor(Math.random()*chars.length)],i*24,y); drops[i]=y+7+(i%4); if(y>height+40 && Math.random()>.92) drops[i]=-Math.random()*160;}); }
  function start() { cancelAnimationFrame(raf); if(playing && !document.hidden && ctx) { last=0; raf=requestAnimationFrame(tick); } }
  function setMotion(on) { playing=on; document.documentElement.classList.toggle('motion-off',!on); document.documentElement.classList.toggle('js-motion',on); toggle.setAttribute('aria-pressed',String(on)); toggle.setAttribute('aria-label',on?'Pause animation':'Resume animation'); $('motionLabel').textContent=on?'Motion on':'Motion off'; if(!on) { cancelAnimationFrame(raf); if(ctx)ctx.clearRect(0,0,width,height); document.documentElement.style.setProperty('--gx','0px'); document.documentElement.style.setProperty('--gy','0px'); } else start(); }
  resize(); window.addEventListener('resize',resize,{passive:true}); toggle.addEventListener('click',()=>setMotion(!playing)); setMotion(playing);
  reduced.addEventListener?.('change',e=>setMotion(!e.matches)); document.addEventListener('visibilitychange',start);
  let pointer = 0; window.addEventListener('pointermove',e=>{ if(!playing || e.pointerType==='touch')return; cancelAnimationFrame(pointer); pointer=requestAnimationFrame(()=>{document.documentElement.style.setProperty('--gx',`${(e.clientX/innerWidth-.5)*20}px`);document.documentElement.style.setProperty('--gy',`${(e.clientY/innerHeight-.5)*20}px`);}); },{passive:true});
})();
