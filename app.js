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
function imageUrl(raw){if(typeof raw!=='string'||!raw)return '';try{const u=new URL(raw,document.baseURI);return (u.protocol==='https:'||u.origin===location.origin||u.protocol==='file:'&&location.protocol==='file:')&&!u.username&&!u.password?u.href:'';}catch{return '';}}
function anchor(label,url,external=false){const a=node('a',external?'text-link':'',label);a.href=url;if(external){a.target='_blank';a.rel='noopener noreferrer';}return a;}
function player(id,title){
  const out=node('div','player-wrap'), frame=node('iframe','video-frame');
  frame.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1';frame.title=title;frame.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';frame.allowFullscreen=true;
  out.append(frame,anchor(tr('Open on YouTube','شاهد على يوتيوب'),'https://www.youtube.com/watch?v='+id,true));return out;
}
function playableCover(target,id,title){const b=node('button','button player-cover',tr('Play ','تشغيل ')+title);b.type='button';target.replaceChildren(b);b.addEventListener('click',()=>{target.replaceChildren(player(id,title));target.querySelector('iframe').focus();});}
function cover(p){const v=node('div','thumb');const id=ytId(p.video), url=imageUrl(p.image)||(id?'https://i.ytimg.com/vi/'+id+'/hqdefault.jpg':'');
  if(!url){v.append(node('span','micro',tr('Project still','لقطة من المشروع')));return v;}
  const i=node('img');i.src=url;i.loading='lazy';i.alt='';i.addEventListener('error',()=>{i.remove();v.append(node('span','micro',tr('Project still','لقطة من المشروع')));},{once:true});v.append(i);return v;
}
const relProject='./projects/';
if(el('categories')){
  const tabs=el('categories'), grid=el('works'), total=el('workcount');
  function draw(key){const show=key==='all'?projectList:projectList.filter(p=>p.category===key);
    grid.replaceChildren();if(!matchMedia('(prefers-reduced-motion: reduce)').matches && typeof grid.animate==='function')grid.animate([{opacity:.7,transform:'translateY(4px)'},{opacity:1,transform:'translateY(0)'}],{duration:180,easing:'ease-out'});if(total)total.textContent=ar?new Intl.NumberFormat('ar').format(show.length)+' | العدد':show.length+' '+(show.length===1?'project':'projects');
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
  const ls=el('contact-list'), c=data.contact||{}, patterns={instagram:['instagram.com','www.instagram.com'],linkedin:['linkedin.com','www.linkedin.com'],whatsapp:['wa.me','api.whatsapp.com']};let any=false;
  ls.replaceChildren();
  for(const [key,label] of Object.entries((ar?{email:'البريد الإلكتروني',instagram:'إنستغرام',linkedin:'لينكدإن',whatsapp:'واتساب'}:{email:'Email',instagram:'Instagram',linkedin:'LinkedIn',whatsapp:'WhatsApp'}))){
    let url='';
    if(key==='email'){if(typeof c.email==='string'&&/^[^\s@?#]+@[^\s@?#]+\.[^\s@?#]+$/.test(c.email))url='mailto:'+c.email;}
    else{try{const u=new URL(c[key]);if(u.protocol==='https:'&&!u.username&&!u.password&&!u.port&&patterns[key].includes(u.hostname))url=u.href;}catch{}}
    const li=node('li'); if(url){li.append(anchor(label,url,key!=='email'));any=true;}else continue;
    ls.append(li);
  }
  if(any)el('contact-note').hidden=true;
}
if(el('final-player')){
  const slug=document.body.dataset.project, p=projectList.find(x=>x.slug===slug), id=p?ytId(p.video):'';
  if(id)playableCover(el('final-player'),id,tr('final video','الفيديو النهائي'));
}
