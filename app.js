'use strict';
const q=(s,p=document)=>p.querySelector(s);
const make=(name,cls,value)=>{const e=document.createElement(name);if(cls)e.className=cls;if(value!==undefined)e.textContent=value;return e};
function anchor(text,url){const a=make('a','',text);const u=new URL(url,location.href);if(!['https:','http:'].includes(u.protocol))return null;a.href=u.href;if(u.origin!==location.origin){a.target='_blank';a.rel='noopener noreferrer'}return a}
function render(data){
 const h=q('#name');h.replaceChildren(document.createTextNode(data.heroName[0]),make('br'),document.createTextNode(data.heroName[1]),make('span','','.'));
 q('#role').textContent=data.role;q('#kicker').textContent=data.kicker;q('#lead').textContent=data.lead;
 q('#portrait').alt=data.portraitAlt;q('#portrait').src=data.portrait;
 q('#about-copy').textContent=data.about;q('#about-detail').textContent=data.aboutDetail;
 q('#metrics').replaceChildren(...data.metrics.map(m=>{const e=make('div','metric');e.append(make('strong','',m.value),make('span','',m.label),make('small','',m.note));return e}));
 q('#skills').replaceChildren(...data.skills.map(s=>{const el=make('div','skill-group'),tags=make('div','tags');tags.append(...s.items.map(x=>make('span','tag',x)));el.append(make('h3','',s.title),tags);return el}));
 q('#projects').replaceChildren(...data.projects.map((p,i)=>{
   const card=make('article','project-card'),graphic=make('div','project-graphic'),stack=make('div','stack');graphic.setAttribute('aria-hidden','true');stack.append(make('i'),make('i'),make('i'));graphic.append(stack,make('span','graphic-no',String(i+1).padStart(2,'0')));
   const body=make('div','project-body'),tags=make('div','tags');tags.append(...p.tags.map(t=>make('span','tag',t)));
   const details=make('details','project-details'),summary=make('summary','','Architecture & details'),list=make('ol','architecture');list.append(...p.architecture.map(t=>make('li','',t)));details.append(summary,list,make('p','',p.details));
   const links=make('div','project-links'),repo=anchor('View repository ↗',p.repo);if(repo)links.append(repo);if(p.demo){const demo=anchor(p.demoLabel+' ↗',p.demo);if(demo)links.append(demo)}
   body.append(make('span','project-type',p.type),make('h3','',p.title),make('p','',p.description),tags,details,links);card.append(graphic,body);return card
 }));
 q('#experience-list').replaceChildren(...data.experience.map(e=>{const item=make('article','timeline-item'),copy=make('div');copy.append(make('h3','',e.title),make('p','company',e.company),make('p','',e.description));item.append(make('span','period',e.period),copy);return item}));
 document.querySelectorAll('[data-link]').forEach(a=>{const url=new URL(data[a.dataset.link],location.href);if(url.protocol==='https:'){a.href=url.href;a.target='_blank';a.rel='noopener noreferrer'}});
 const c=data.certification;q('#credential-title').textContent=c.title;q('#credential-issuer').textContent=c.issuer;q('#credential-period').textContent=c.period;q('#credential-id').textContent='Credential ID: '+c.credentialId;q('#credential-topics').textContent=c.topics;const credential=new URL(c.credentialUrl);if(credential.protocol==='https:'&&credential.hostname==='credentials.databricks.com')q('#credential-link').href=credential.href;
 q('#year').textContent=new Date().getFullYear();
}
async function boot(){try{const res=await fetch('data/profile.json');if(!res.ok)throw new Error('Profile data could not load');render(await res.json());q('#status').textContent='';}catch(err){q('#status').textContent='Profile data unavailable. Start the included local preview with npm start (do not open the HTML directly from disk).';console.error(err)}}
const menu=q('.menu'),nav=q('#nav');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});nav.addEventListener('click',e=>{if(e.target.closest('a')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false')}});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');menu.focus()}});
const scene=q('#scene'),media=matchMedia('(prefers-reduced-motion: reduce)');let scheduled=false,rx=0,ry=0;
function update(){scheduled=false;const max=Math.max(1,document.documentElement.scrollHeight-innerHeight),p=scrollY/max;q('.progress').style.width=(100*Math.max(0,Math.min(1,p)))+'%';if(media.matches){['--rx','--ry','--py','--f1','--f2','--f3'].forEach(k=>scene.style.removeProperty(k));return}const offset=Math.min(scrollY,700);scene.style.setProperty('--rx',rx+'deg');scene.style.setProperty('--ry',ry+'deg');scene.style.setProperty('--py',offset*.05+'px');scene.style.setProperty('--f1',-offset*.065+'px');scene.style.setProperty('--f2',offset*.09+'px');scene.style.setProperty('--f3',-offset*.05+'px')}
function request(){if(!scheduled){scheduled=true;requestAnimationFrame(update)}}
scene.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'||media.matches)return;const r=scene.getBoundingClientRect();rx=((r.top+r.height/2-e.clientY)/r.height)*11;ry=((e.clientX-r.left-r.width/2)/r.width)*13;request()});scene.addEventListener('pointerleave',()=>{rx=ry=0;request()});addEventListener('scroll',request,{passive:true});addEventListener('resize',request);media.addEventListener('change',request);request();boot();