const root=document.documentElement;
const archive=window.MINISTRY_ARCHIVE||[];
const reports=window.MINISTRY_REPORTS||[];
function formatDate(value){return new Intl.DateTimeFormat(root.lang==='de'?'de-DE':'en-US',{year:'numeric',month:'long',day:'numeric',timeZone:'UTC'}).format(new Date(value))}
function getTitle(item){return item.title[root.lang]||item.title.en}
function renderRows(items,el){
 if(!el)return;el.replaceChildren();
 items.forEach(item=>{
  const row=document.createElement('article');row.className='archive-row';
  const time=document.createElement('time');time.dateTime=item.date;time.textContent=item.period?.[root.lang]||formatDate(item.date);
  const heading=document.createElement('h3');heading.textContent=getTitle(item);
  const links=document.createElement('div');links.className='archive-links';
  for(const lang of ['de','en']){
    const a=document.createElement('a');a.textContent=lang==='de'?'Deutsch':'English';a.href=item.urls?.[lang]||'#letter/'+item.id+'/'+lang;
    if(item.urls?.[lang]){a.target='_blank';a.rel='noopener'}
    a.setAttribute('aria-label',getTitle(item)+' – '+a.textContent);links.append(a)
  }
  row.append(time,heading,links);el.append(row)
 });
}
function renderArchive(){renderRows(archive,document.getElementById('archive-list'));renderRows(reports,document.getElementById('report-list'))}
function renderLetter(id,lang){
 const item=[...archive,...reports].find(x=>x.id===id);
 const el=document.getElementById('letter-content');el.replaceChildren();
 if(!item){el.textContent=root.lang==='de'?'Dieser Brief ist nicht verfügbar.':'This letter is not available.';return}
 const meta=document.createElement('p');meta.className='letter-date';meta.textContent=item.period?.[lang]||formatDate(item.date);
 const title=document.createElement('h2');title.textContent=item.title[lang];el.append(meta,title);
 const actions=document.createElement('div');actions.className='actions';
 const alternate=lang==='de'?'en':'de';
 const link=document.createElement('a');link.className='button secondary';link.href=item.urls?.[alternate]||'#letter/'+id+'/'+alternate;link.textContent=alternate==='en'?'Read in English':'Auf Deutsch lesen';if(item.urls?.[alternate]){link.target='_blank';link.rel='noopener'}actions.append(link);el.append(actions);
 const article=document.createElement('article');article.className='letter-content';article.lang=lang;
 if(item.note?.[lang]){const note=document.createElement('p');note.className='small-muted';note.textContent=item.note[lang];article.append(note)}
 for(const chunk of item.body?.[lang]||[]){const p=document.createElement(chunk.startsWith('## ')?'h3':'p');p.textContent=chunk.replace(/^## /,'');article.append(p)}
 if(item.urls?.[lang]){const original=document.createElement('a');original.href=item.urls[lang];original.rel='noopener';original.target='_blank';original.className='textlink';original.textContent=lang==='de'?'Original lesen':'Read original';article.append(original)}
 el.append(article);
}
const routeAliases={ministry:'story',pray:'story',video:'updates',newsletter:'updates',main:'home'};
function showRoute(){
 const raw=location.hash.slice(1)||'home',parts=raw.split('/'),route=parts[0]==='gallery'?'youth':parts[0];
 let view=routeAliases[route]||route;
 if(!['home','story','updates','contact','give','letter','youth'].includes(view))view='home';
 document.body.dataset.route=view;
 for(const el of document.querySelectorAll('[data-view]'))el.hidden=el.dataset.view!==view;
 document.querySelectorAll('.subnav a').forEach(a=>{if(a.hash==='#'+view)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
 if(view==='letter'){const lang=['de','en'].includes(parts[2])?parts[2]:root.lang;renderLetter(parts[1],lang)}
 if(routeAliases[route]&&route!=='main'){requestAnimationFrame(()=>document.getElementById(route)?.scrollIntoView({block:'start'}))}
 else {window.scrollTo({top:0,behavior:'instant'})}
}
window.addEventListener('hashchange',showRoute);
const newsletter=document.querySelector('#newsletter-form');
const nl={
de:{email:'E-Mail-Adresse *',first:'Vorname (optional)',last:'Nachname (optional)',church:'Gemeinde (optional)',consent:'Mit der Anmeldung stimmst du zu, meinen Rundbrief zu erhalten. Die Anmeldung erfolgt über Mailchimp und kann jederzeit über den Abmeldelink in meinen E-Mails widerrufen werden.',submit:'Rundbrief abonnieren',form:'008babe6f0',tag:'3056116'},
en:{email:'Email address *',first:'First name (optional)',last:'Last name (optional)',church:'Church (optional)',consent:'By signing up, you agree to receive my newsletter. Mailchimp processes your signup and you can unsubscribe at any time using the link in my emails.',submit:'Subscribe to my newsletter',form:'008aabe6f0',tag:'3056117'}
};
function updateNewsletter(){const locale=newsletter.querySelector('[name=newsletter_language]:checked').value;const copy=nl[locale];for(const [id,key] of [['email-label','email'],['first-label','first'],['last-label','last'],['church-label','church'],['newsletter-consent','consent'],['newsletter-submit','submit']]) document.getElementById(id).textContent=copy[key];newsletter.action='https://josiahventure.us18.list-manage.com/subscribe/post?u=ede5940426379b2a9fbe24558&id=138a7bcb9e&f_id='+copy.form;document.querySelector('#newsletter-tags').value=copy.tag;}
newsletter.querySelectorAll('[name=newsletter_language]').forEach(r=>r.addEventListener('change',updateNewsletter));
function renderVideos(){const list=window.MINISTRY_VIDEOS||[];if(!list.length)return;const locale=root.lang, node=document.getElementById('video-list');node.replaceChildren();list.forEach(item=>{if(typeof item.url!=='string'||(!item.url.startsWith('https://')&&!item.url.startsWith('assets/')))return;const card=document.createElement('article');card.className='video-card';const h=document.createElement('h3');h.textContent=item.title[locale]||item.title.en;const p=document.createElement('p');p.textContent=item.date+' · '+(item.summary[locale]||item.summary.en);card.append(h,p);if(item.kind==='mp4'){const video=document.createElement('video');video.controls=true;video.preload='metadata';video.src=item.url;card.append(video)}else{const link=document.createElement('a');link.className='textlink';link.href=item.url;link.target='_blank';link.rel='noopener';link.textContent=locale==='de'?'Video ansehen':'Watch video';card.append(link)}node.append(card)})}
function updateLanguage(locale){root.lang=locale;document.title=locale==='de'?'Sven Marko Müller · Split, Kroatien':'Sven Marko Müller · Split, Croatia';document.querySelectorAll('[data-choice]').forEach(btn=>btn.setAttribute('aria-pressed',String(btn.dataset.choice===locale)));newsletter.querySelector('[name=newsletter_language][value='+locale+']').checked=true;updateNewsletter();renderArchive();renderVideos();document.querySelectorAll('[data-alt-en]').forEach(img=>img.alt=img.getAttribute('data-alt-'+locale));if(document.body.dataset.route==='letter'){const parts=location.hash.slice(1).split('/');renderLetter(parts[1],['de','en'].includes(parts[2])?parts[2]:locale)}try{localStorage.setItem('sven-site-language',locale)}catch{}}
document.querySelectorAll('[data-choice]').forEach(btn=>btn.addEventListener('click',()=>updateLanguage(btn.dataset.choice)));
async function copyText(value){let success=false;try{await navigator.clipboard.writeText(value);success=true}catch{const input=document.createElement('textarea');input.value=value;document.body.appendChild(input);input.select();try{success=document.execCommand('copy')}catch{}input.remove()}document.getElementById('copy-status').textContent=success?(root.lang==='de'?'Kopiert! Öffne jetzt deine Banking-App.':'Copied! Open your banking app.'):(root.lang==='de'?'Bitte markiere und kopiere die Angaben manuell.':'Please select and copy the details manually.')}
document.querySelectorAll('[data-copy]').forEach(btn=>btn.addEventListener('click',()=>copyText(btn.dataset.copy)));
document.getElementById('copy-all').addEventListener('click',()=>copyText(['Empfänger: Stiftung der Brüdergemeinden','IBAN: DE86573510300050015999','BIC: MALADE51AKI','Verwendungszweck: Sven Müller'].join('\n')));
let language='de';try{const preference=localStorage.getItem('sven-site-language');const param=new URLSearchParams(location.search).get('lang');if(['de','en'].includes(param))language=param;else if(['de','en'].includes(preference))language=preference;else if(navigator.language?.toLowerCase().startsWith('en'))language='en'}catch{}
updateLanguage(language);
showRoute();
