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
// A Facebook video's own address (…/videos/ID, /reel/ID, /watch/?v=ID). Share links (/share/v/…, fb.watch) only
// redirect there, and Facebook's player cannot read them, so build.js refuses them.
function fbVideo(raw){
  try{const u=new URL(raw), parts=u.pathname.split('/').filter(Boolean);
  if(u.protocol!=='https:'||u.port||u.username||u.password||!['www.facebook.com','facebook.com','m.facebook.com','web.facebook.com'].includes(u.hostname))return null;
  const query=['watch','video.php'].includes(parts[0]), id=query?u.searchParams.get('v'):parts[0]==='reel'?parts[1]:parts[1]==='videos'?parts.at(-1):'';
  return /^\d{5,20}$/.test(id||'')?{id,href:'https://www.facebook.com'+u.pathname+(query?'?v='+id:'')}:null;}catch{return null;}
}
// Image paths in portfolio.js are relative to the site root, where portfolio.js lives, not to the current page.
const siteRoot=document.querySelector('script[src$="portfolio.js"]')?.src||document.baseURI;
function imageUrl(raw){if(typeof raw!=='string'||!raw)return '';try{const u=new URL(raw,siteRoot);return (u.protocol==='https:'||u.origin===location.origin||u.protocol==='file:'&&location.protocol==='file:')&&!u.username&&!u.password?u.href:'';}catch{return '';}}
function anchor(label,url,external=false){const a=node('a',external?'text-link':'',label);a.href=url;if(external){a.target='_blank';a.rel='noopener noreferrer';}return a;}
function embed(src,title,allow,linkLabel,linkUrl,lazy=false){
  const out=node('div','player-wrap'), frame=node('iframe','video-frame');
  if(lazy)frame.loading='lazy';
  frame.src=src;frame.title=title;frame.allow=allow;frame.allowFullscreen=true;
  out.append(frame,anchor(linkLabel,linkUrl,true));return out;
}
const player=(id,title)=>embed('https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1',title,'autoplay; encrypted-media; picture-in-picture; fullscreen',tr('Open on YouTube','شاهد على يوتيوب'),'https://www.youtube.com/watch?v='+id);
// Facebook's player ignores autoplay, so a click-to-play cover would cost a second click. Show the player itself,
// loaded only as it nears the screen.
const fbPlayer=(fb,title)=>embed('https://www.facebook.com/plugins/video.php?href='+encodeURIComponent(fb.href)+'&show_text=false',title,'autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share; fullscreen',tr('Open on Facebook','شاهد على فيسبوك'),fb.href,true);
const ytImg=(id,size)=>'https://i.ytimg.com/vi/'+id+'/'+size+'.jpg';
function playIcon(){const s=document.createElementNS('http://www.w3.org/2000/svg','svg'), d=document.createElementNS(s.namespaceURI,'path');s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');d.setAttribute('d','M8 5l12 7-12 7z');s.append(d);return s;}
// A still with a play label; the player itself (and any request to YouTube or Facebook) waits for the click.
function playableCover(target,title,poster,open){
  const b=node('button','button player-cover'), label=node('span','play-label',tr('Play ','تشغيل ')+title);
  b.type='button';
  if(poster&&poster.src){const img=node('img');img.alt='';img.src=poster.src;img.addEventListener('error',()=>img.remove(),{once:true});
    if(poster.fallback)img.addEventListener('load',()=>{if(img.naturalWidth<=120)img.src=poster.fallback;},{once:true});b.append(img);}
  label.prepend(playIcon());b.append(label);target.replaceChildren(b);
  b.addEventListener('click',()=>{target.replaceChildren(open());target.querySelector('iframe').focus();});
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
  const slug=document.body.dataset.project, p=projectList.find(x=>x.slug===slug), id=p?ytId(p.video):'', fb=p&&!id?fbVideo(p.video):null;
  const box=el('final-player'), title=tr('final video','الفيديو النهائي');
  if(id)playableCover(box,title,{src:ytImg(id,'maxresdefault'),fallback:ytImg(id,'hqdefault')},()=>player(id,title));
  else if(fb)box.replaceChildren(fbPlayer(fb,title));
  if(id||fb){const link=el('final-placeholder');if(link)link.hidden=true;}
  const still=document.querySelector('.detail-media img'), whenLoaded=fn=>{if(still.complete)fn();else still.addEventListener('load',fn,{once:true});};
  // The page's still is maxresdefault; if this video has none, YouTube sends its grey placeholder, so swap in hqdefault.
  if(still&&id)whenLoaded(()=>{if(still.naturalWidth<=120)still.src=ytImg(id,'hqdefault');});
  // Facebook's player fills its frame with white wherever the video doesn't reach, so give the frame the video's
  // shape, read from the still (a full-size frame of the video). A portrait video is kept within the screen height.
  if(still&&fb)whenLoaded(()=>{const w=still.naturalWidth, h=still.naturalHeight, f=box.querySelector('iframe');if(!w||!h||!f)return;
    f.style.aspectRatio=w+' / '+h;if(h>w)f.style.maxWidth='calc(85vh * '+w+' / '+h+')';});
}
