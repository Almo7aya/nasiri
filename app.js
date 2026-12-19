'use strict';
const data=window.PORTFOLIO||{}, el=id=>document.getElementById(id);
const ar=document.documentElement.lang==='ar';
const tr=(en,arabic)=>ar?arabic:en;
const categories=Object.freeze(ar?{commercials:'الإعلانات والحملات الإعلانية',music:'الفيديوهات الموسيقية',brand:'أفلام العلامات التجارية',field:'الفعاليات والإنتاج الميداني'}:{commercials:'Commercials & Advertising Campaigns',music:'Music Videos',brand:'Brand Films',field:'Events & Field Productions'});
const projectList=(Array.isArray(data.projects)?data.projects:[]).filter(p=>p&&/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(p.slug||'')&&p.title&&Object.hasOwn(categories,p.category));
function node(tag,className,copy){const n=document.createElement(tag);if(className)n.className=className;if(copy)n.textContent=copy;return n;}
function ytId(raw){
  try{const u=new URL(raw), host=u.hostname, parts=u.pathname.split('/').filter(Boolean);
  if(u.protocol!=='https:'||u.port||u.username||u.password)return '';
  const normal=['www.youtube.com','youtube.com','m.youtube.com','www.youtube-nocookie.com'].includes(host);
  const id=host==='youtu.be'?parts[0]:normal?(u.pathname==='/watch'?u.searchParams.get('v'):['shorts','embed','live'].includes(parts[0])?parts[1]:''):'';
  return /^[A-Za-z0-9_-]{11}$/.test(id||'')?id:'';}catch{return '';}
}
// Image paths in portfolio.js are relative to the site root, where portfolio.js lives, not to the current page.
const siteRoot=document.querySelector('script[src$="portfolio.js"]')?.src||document.baseURI;
function imageUrl(raw){if(typeof raw!=='string'||!raw)return '';try{const u=new URL(raw,siteRoot);return (u.protocol==='https:'||u.origin===location.origin||u.protocol==='file:'&&location.protocol==='file:')&&!u.username&&!u.password?u.href:'';}catch{return '';}}
function anchor(label,url,external=false){const a=node('a',external?'text-link':'',label);a.href=url;if(external){a.target='_blank';a.rel='noopener noreferrer';}return a;}
function player(id,title){
  const out=node('div','player-wrap'), frame=node('iframe','video-frame');
  frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';frame.title=title;frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;
  out.append(frame,anchor(tr('Open on YouTube','شاهد على يوتيوب'),'https://www.youtube.com/watch?v='+id,true));return out;
}
const ytImg=(id,size)=>'https://i.ytimg.com/vi/'+id+'/'+size+'.jpg';
function playIcon(){const s=document.createElementNS('http://www.w3.org/2000/svg','svg'), d=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');d.setAttribute('d','M8 5l12 7-12 7z');s.append(d);return s;}
function playableCover(target,id,title){
  const b=node('button','button player-cover'), poster=node('img'), label=node('span','play-label',tr('Play ','تشغيل ')+title);
  b.type='button';poster.alt='';poster.src=ytImg(id,'maxresdefault');poster.addEventListener('error',()=>poster.remove(),{once:true});
  poster.addEventListener('load',()=>{if(poster.naturalWidth<=120)poster.src=ytImg(id,'hqdefault');},{once:true});
  label.prepend(playIcon());b.append(poster,label);target.replaceChildren(b);
  b.addEventListener('click',()=>{target.replaceChildren(player(id,title));target.querySelector('iframe').focus();});
}
function cover(p){const v=node('div','thumb'), id=ytId(p.video), custom=imageUrl(p.image), still=()=>v.replaceChildren(node('span','micro',tr('Project still','لقطة من المشروع')));
  if(!custom&&!id){still();return v;}
  // Card width times pixel density picks the smallest YouTube size that stays sharp; hqdefault, which every video has, is the last resort.
  const cardWidth=innerWidth<=660?innerWidth:Math.min(innerWidth-88,1240)/2;
  const queue=custom?[custom]:[...(cardWidth*(devicePixelRatio||1)>640?['maxresdefault']:[]),'sddefault','hqdefault'].map(s=>ytImg(id,s));
  const i=node('img'), next=()=>{const src=queue.shift();if(src)i.src=src;else still();};
  i.loading='lazy';i.alt='';
  // YouTube answers a missing size with a 120x90 grey placeholder instead of an error.
  i.addEventListener('error',next);i.addEventListener('load',()=>{if(!custom&&i.naturalWidth<=120)next();});
  next();v.append(i);return v;
}
const arCount=n=>({zero:'لا توجد مشاريع',one:'مشروع واحد',two:'مشروعان',few:n+' مشاريع',many:n+' مشروعًا'})[new Intl.PluralRules('ar').select(n)]||n+' مشروع';
const relProject='./projects/';
if(el('categories')){
  const tabs=el('categories'), grid=el('works'), total=el('workcount');
  function draw(key){const show=key==='all'?projectList:projectList.filter(p=>p.category===key);
    grid.replaceChildren();if(!matchMedia('(prefers-reduced-motion: reduce)').matches && typeof grid.animate==='function')grid.animate([{opacity:.7,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});if(total)total.textContent=ar?arCount(show.length):show.length+' '+(show.length===1?'project':'projects');
    if(!show.length){grid.append(node('p','micro',tr('No projects in this category yet.','لا توجد مشاريع في هذا التصنيف بعد.')));return;}
    for(const base of show){ const p=ar?{...base,...(base.ar||{}),slug:base.slug,category:base.category}:base;
      const a=anchor('',relProject+p.slug+'.html'), card=node('article','work-card'), inner=node('div','summary');
      inner.append(node('p','kicker',categories[p.category]),node('h3','',p.title));
      if(p.brand)inner.append(node('p','',p.brand));
      if(p.role)inner.append(node('p','',p.role));
      a.append(cover(p),inner);card.append(a);grid.append(card);
    }
  }
  const names=projectList.length?[['all',tr('All work','كل الأعمال')],...Object.entries(categories).filter(([key])=>projectList.some(p=>p.category===key))]:Object.entries(categories);
  for(const [key,label] of names){
    if(!projectList.length){tabs.append(node('span','category',label));continue;}
    const b=node('button','category',label);b.type='button';b.setAttribute('aria-pressed',String(key==='all'));
    b.addEventListener('click',()=>{for(const x of tabs.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x===b));draw(key);});tabs.append(b);
  }
  if(projectList.length)draw('all');
  const showreel=ytId(data.showreel), b=el('reel-button'), dialog=el('reel-dialog'), place=el('reel-player');
  if(showreel){b.closest('.reel-actions').hidden=false;b.disabled=false;el('reel-note').hidden=true;
    b.addEventListener('click',()=>{place.replaceChildren(player(showreel,tr('Ahmed Alnasiri showreel','مختارات أعمال أحمد النصيري')));dialog.showModal();});
    dialog.addEventListener('close',()=>{place.replaceChildren();b.focus();});
  }
  const ls=el('contact-list'), c=data.contact||{}, patterns={instagram:['instagram.com','www.instagram.com'],facebook:['facebook.com','www.facebook.com','m.facebook.com'],linkedin:['linkedin.com','www.linkedin.com'],whatsapp:['wa.me','api.whatsapp.com']};let any=false;
  ls.replaceChildren();
  for(const [key,label] of Object.entries((ar?{whatsapp:'واتساب',email:'البريد الإلكتروني',instagram:'إنستغرام',facebook:'فيسبوك',linkedin:'لينكدإن'}:{whatsapp:'WhatsApp',email:'Email',instagram:'Instagram',facebook:'Facebook',linkedin:'LinkedIn'}))){
    let url='';
    if(key==='email'){if(typeof c.email==='string'&&/^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(c.email))url='mailto:'+c.email;}
    else{try{const u=new URL(c[key]);if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&patterns[key].includes(u.hostname))url=u.href;}catch{}}
    const li=node('li'); if(url){li.append(anchor(label,url,key!=='email'));any=true;}else continue;
    ls.append(li);
  }
  el('contact-note').hidden=any;
}
if(el('final-player')){
  const slug=document.body.dataset.project, p=projectList.find(x=>x.slug===slug), id=p?ytId(p.video):'';
  if(id){playableCover(el('final-player'),id,tr('final video','الفيديو النهائي'));const link=el('final-placeholder');if(link)link.hidden=true;}
  // The page's still is maxresdefault; if this video has none, YouTube sends its grey placeholder, so swap in hqdefault.
  const still=document.querySelector('.detail-media img');
  if(still&&id){const check=()=>{if(still.naturalWidth<=120)still.src=ytImg(id,'hqdefault');};if(still.complete)check();else still.addEventListener('load',check,{once:true});}
}
