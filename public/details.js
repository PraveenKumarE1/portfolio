(()=>{
'use strict';
const $ = id => document.getElementById(id);
const all = s => [...document.querySelectorAll(s)];
const root = document.documentElement;
const reduce = matchMedia('(prefers-reduced-motion: reduce)');
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`;
const num = n => String(n).padStart(2,'0');
const clamp = (x,min,max) => Math.max(min,Math.min(x,max));
const toGit = (url, text, cls='text-link') => `<a class="${cls}" href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`;
document.body.insertAdjacentHTML("beforeend","<svg class=\"sprites\" aria-hidden=\"true\" xmlns=\"http://www.w3.org/2000/svg\"><defs>\n<symbol id=\"arrow\" viewBox=\"0 0 24 24\"><path d=\"M4 12h16m-7-7 7 7-7 7\"/></symbol>\n<symbol id=\"watch\" viewBox=\"0 0 24 24\"><circle cx=\"12\" cy=\"12\" r=\"9\"/><path d=\"M12 6v6l4 3\"/></symbol>\n<symbol id=\"calendar\" viewBox=\"0 0 24 24\"><rect x=\"3\" y=\"5\" width=\"18\" height=\"16\" rx=\"3\"/><path d=\"M7 2v6m10-6v6M3 11h18\"/></symbol>\n<symbol id=\"close\" viewBox=\"0 0 24 24\"><path d=\"m5 5 14 14M19 5 5 19\"/></symbol>\n<symbol id=\"turn\" viewBox=\"0 0 24 24\"><path d=\"M3 12a9 9 0 1 1 1.8 5.4M3 5v7h7M12 7v5l4 2\"/></symbol>\n</defs></svg><dialog data-lenis-prevent=\"\" id=\"panel\" aria-labelledby=\"panel-title\"><div class=\"bar\"><button id=\"previous\" aria-label=\"Previous screen\"><svg><use href=\"#arrow\"/></svg></button><span id=\"bar-label\"></span><button id=\"dismiss\" aria-label=\"Close\"><svg><use href=\"#close\"/></svg></button></div><div id=\"contents\"></div></dialog>");
const panel=$('panel'), contents=$('contents');
let trail=[],pendingDoor=null,doorTimer,returnFocus;
const tags=items=>'<div class="tags">'+items.map(t=>'<span>'+t+'</span>').join('')+'</div>';
function panelView(type,key){
  const p=PROJECTS[key], cert=CERTS[key];
  switch(type){
    case 'project':return [p.category,p.title,`
      <p>${p.subtitle}</p>${tags(p.tech)}
      <article><h3>The problem</h3><p>${p.problem}</p><h4>How I built it</h4><p>${p.solution}</p>
      <h4>Key features</h4><ul>${p.features.map(v=>'<li>'+v+'</li>').join('')}</ul>
      ${toGit(p.github,'View code on GitHub','button primary')}</article>`];
    case 'experience':return ['My story','Experience',`
      <p>Hackathons, training, presentations and internships.</p>
      ${EXPERIENCE.map(e=>`<article><small class="eyebrow">${e.type} · ${e.year}</small><h3>${e.role}</h3><p>${e.org}</p><p style="margin-top:.75em">${e.desc}</p></article>`).join('')}
      <button class="button primary" data-panel="certs">Browse certificates</button>`];
    case 'skills':return ['Praveen Kumar E','Technical skills',`
      <p>My toolkit for AI projects, data analysis and web development.</p>
      ${SKILLS.map(s=>`<article><h3>${s.title}</h3><p>${s.subtitle}</p>${tags(s.items)}</article>`).join('')}
      <article><h3>How I work</h3>${tags(TRAITS)}</article>`];
    case 'certs':return ['Credentials','Certificates',`
      <div class="cert-grid">${CERTS.map((c,i)=>`<button class="cert" data-panel="certificate" data-key="${i}"><img src="${c.image}" alt=""><strong>${c.title}</strong><small>${c.date}</small></button>`).join('')}</div>`];
    case 'certificate':return ['Certificates',cert.title,`
      <img class="single-cert" src="${cert.image}" alt="${cert.title} certificate">
      <div class="image-tools"><button aria-label="Previous certificate" data-key="${(key+CERTS.length-1)%CERTS.length}" data-panel="certificate">${icon('arrow')}</button>
      <span>${key+1} / ${CERTS.length}</span><button aria-label="Next certificate" data-key="${(key+1)%CERTS.length}" data-panel="certificate">${icon('arrow')}</button></div>
      <p style="text-align:center;margin-top:1em">${cert.issuer} · ${cert.date}</p>
      <div style="text-align:center">${toGit(cert.image,'View full size')}</div>`];
  }
}
function displayPanel(){
  const {type,key,offset}=trail[trail.length-1];
  const [bar,title,html]=panelView(type,key);
  $('bar-label').textContent=bar;
  $('previous').hidden=trail.length===1;
  contents.innerHTML='<h2 tabindex="-1" id="panel-title">'+title+'</h2>'+html;
  if(!panel.open)panel.showModal();
  $('panel-title').focus({preventScroll:true});
  panel.scrollTop=offset;
}
function showPanel(type,key=0){
  if(trail.length){
    const last=trail[trail.length-1];
    last.offset=panel.scrollTop;
    if(type==='certificate' && last.type===type)trail.pop();
  }
  trail.push({type,key,offset:0});displayPanel();
}
$('previous').onclick=()=>{if(trail.length>1){trail.pop();displayPanel()}};
$('dismiss').onclick=()=>panel.close();
panel.addEventListener('close',()=>{
  trail=[];contents.replaceChildren();returnFocus?.focus({preventScroll:true});
});
panel.addEventListener('click',e=>{
  if(e.target!==panel)return;
  const r=panel.getBoundingClientRect();
  if(e.clientX<r.left || e.clientX>r.right || e.clientY<r.top || e.clientY>r.bottom)panel.close();
});
panel.addEventListener('keydown',e=>{
  if(trail.at(-1)?.type==='certificate' && ['ArrowRight','ArrowLeft'].includes(e.key)){
    e.preventDefault();showPanel('certificate',(trail.at(-1).key+(e.key==='ArrowRight'?1:-1)+CERTS.length)%CERTS.length);
  }
});

function targetFor(hash){
  const item=hash.match(/^#(project-[0-4]|certs|skills|experience)$/);
  if (!item)return false;
  const [kind,key]=item[1].split('-');
  showPanel(kind,Number(key||0));return true;
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a,button');if(!a)return;
  if(a.dataset.panel==='certs'||a.getAttribute('href')==='#certs'){e.preventDefault();e.stopImmediatePropagation();location.assign('certificates.html');return}
  if(a.dataset.panel){e.preventDefault();showPanel(a.dataset.panel,+a.dataset.key||0);return}
  const url=a.getAttribute('href');
  if(!url || url[0]!=='#')return;
  returnFocus=a;
  if(targetFor(url)){e.preventDefault();e.stopImmediatePropagation()}
},true);
if(location.hash==='#skills')window.addEventListener('load',()=>targetFor('#skills'));

})();