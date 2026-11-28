const COLLABORATIONS=[
 {ids:['aramco'],en:'Saudi Aramco',ar:'أرامكو السعودية',field:'Historical storytelling',fieldAr:'السرد التاريخي'},
 {ids:['sabic'],en:'SABIC',ar:'سابك',field:'Industrial storytelling',fieldAr:'السرد الصناعي'},
 {ids:['saudi-banks'],en:'Saudi Banks',ar:'البنوك السعودية',field:'Financial awareness',fieldAr:'التوعية المالية'},
 {ids:['lucid'],en:'Lucid Middle East',ar:'لوسيد الشرق الأوسط',field:'Automotive',fieldAr:'السيارات'},
 {ids:['athar-awards-2026','athar-pass-2026','athar','athar-cast'],en:'Athar Festival of Creativity',ar:'مهرجان أثر للإبداع',field:'Creative industry',fieldAr:'الصناعة الإبداعية'},
 {ids:['ataa'],en:'Ataa Educational',ar:'عطاء التعليمية',field:'Education',fieldAr:'التعليم'},
 {ids:['sidf'],en:'Saudi Industrial Development Fund',ar:'صندوق التنمية الصناعية السعودي',field:'Industry & development',fieldAr:'الصناعة والتنمية'},
 {ids:[],en:'The Podcast Truck',ar:'بودكاست ترك',field:'Editorial & interviews',fieldAr:'الإعداد والحوارات'}
];
function renderBrands(lang){const ar=lang==='ar';const mount=document.querySelector('#brand-grid');if(!mount)return;mount.replaceChildren();COLLABORATIONS.forEach((b,i)=>{
 const a=document.createElement('a');a.className='brand-tile';a.href='clients.html?lang='+lang+'#brand-'+i;
 const top=document.createElement('div');top.className='brand-top';const ix=document.createElement('span');ix.className='brand-index';ix.textContent=String(i+1).padStart(2,'0');const arrow=document.createElement('span');arrow.className='glass-control';arrow.append(icon('arrow'));top.append(ix,arrow);
 const content=document.createElement('div');const t=document.createElement('h3');t.className='brand-title';t.textContent=ar?b.ar:b.en;const sub=document.createElement('p');sub.className='brand-sub';sub.textContent=ar?b.fieldAr:b.field;content.append(t,sub);a.append(top,content);mount.append(a);
})}
function renderCollaborationDetails(lang){const ar=lang==='ar';const mount=document.querySelector('#collab-details');if(!mount)return;mount.replaceChildren();COLLABORATIONS.forEach((b,i)=>{
 const row=document.createElement('article');row.id='brand-'+i;row.className='collab-row';
 const head=document.createElement('div');head.className='collab-identity';const index=document.createElement('span');index.className='index';index.textContent=String(i+1).padStart(2,'0');const title=document.createElement('h2');title.textContent=ar?b.ar:b.en;const field=document.createElement('p');field.textContent=ar?b.fieldAr:b.field;head.append(index,title,field);
 const list=document.createElement('div');list.className='collab-projects';
 if(b.ids.length){b.ids.forEach(id=>{const p=PORTFOLIO_PROJECTS.find(x=>x.slug===id);const a=document.createElement('a');a.className='project-link';a.href='project.html?id='+id+'&lang='+lang;const image=document.createElement('img');image.src=p.videos[0].thumbnail;image.alt='';image.loading='lazy';const copy=document.createElement('div');const name=document.createElement('strong');name.textContent=ar?p.titleAr:p.title;const role=document.createElement('span');role.textContent=ar?p.roleAr:p.role;const year=document.createElement('small');year.textContent=ar?p.yearAr:p.year;copy.append(name,role,year);const arrow=document.createElement('span');arrow.className='glass-control round';arrow.append(icon('arrow'));a.append(image,copy,arrow);list.append(a)})}
 else{const a=document.createElement('a');a.className='project-link podcast-project';a.href='index.html?lang='+lang+'#podcast';const image=document.createElement('span');image.className='podcast-mark';image.textContent='16';const copy=document.createElement('div');const name=document.createElement('strong');name.textContent=ar?'المنتدى السعودي للإعلام · 2026':'Saudi Media Forum · 2026';const role=document.createElement('span');role.textContent=ar?'إعداد ١٦ حلقة حوارية':'Editorial preparation for 16 episodes';copy.append(name,role);const arrow=document.createElement('span');arrow.className='glass-control round';arrow.append(icon('arrow'));a.append(image,copy,arrow);list.append(a)}
 row.append(head,list);mount.append(row);
})}
