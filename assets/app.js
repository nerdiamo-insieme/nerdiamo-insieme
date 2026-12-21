const $=(s,e=document)=>e.querySelector(s),$$=(s,e=document)=>[...e.querySelectorAll(s)];
const C=CONFIG,D=DATI,P=document.body.dataset.page,CAT=document.body.dataset.cat,Q=new URLSearchParams(location.search);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const slug=s=>s.toLowerCase().replace(/ /g,'-');
const day=d=>new Date(d+'T12:00').toLocaleDateString('it-IT',{day:'numeric',month:'long',year:'numeric'});
const pic=(x,c='')=>x.img?`<img class="ph ${c}" src="${x.img}" alt="${x.titolo}" loading="lazy">`:`<div class="ph ${c}" role="img" aria-label="Immagine segnaposto"><span>Foto da inserire</span></div>`;
const badge=x=>`<span class="badge">${x.cat}</span>${x.news?'<span class="badge dark">NEWS</span>':''}${x.spoiler?'<span class="badge red">SPOILER</span>':''}`;
const card=x=>`<a class="card tilt" href="a-${x.id}.html">${pic(x)}<div>${badge(x)}<h3>${x.titolo}</h3><p>${x.estratto}</p><small>${day(x.data)}, ${x.min} min di lettura</small></div></a>`;
const rev=x=>`<article class="card tilt">${pic(x)}<div>${badge(x)}<b class="score">${x.voto}</b><h3>${x.titolo}</h3><p>Pro: ${x.pro.join(', ')}<br>Contro: ${x.contro.join(', ')}</p><p>${x.giudizio}</p><a class="btn" href="r-${x.id}.html">Leggi recensione</a></div></article>`;
const vid=x=>`<button class="card tilt" data-yt="${x.youtube}">${pic(x)}<i class="play" aria-hidden="true">▶</i><div>${badge(x)}<h3>${x.titolo}</h3></div></button>`;
const rel=x=>`<article class="card tilt"><div><b class="date">${day(x.data)}</b>${badge(x)}<h3>${x.titolo}</h3><p>${x.dove}</p><button class="btn ghost remind" aria-pressed="false">Ricordamelo</button></div></article>`;
const grid=(l,f)=>`<div class="grid">${l.map(f).join('')||'<p>Ancora niente qui. I contenuti arrivano presto.</p>'}</div>`;
const sec=(t,h)=>`<section class="wrap"><h2>${t}</h2>${h}</section>`;
const hero=(t,s,extra='')=>`<header class="hero ${P=='home'?'big':''}"><div class="rings" aria-hidden="true"><i></i><i></i><i></i></div><div class="wrap"><h1>${t}</h1><p>${s}</p>${extra}</div></header>`;
const insta=`<a class="btn" href="${C.social.Instagram}" target="_blank" rel="noopener noreferrer">Seguici su Instagram</a>`;
const trend=l=>!l.length?'<p>La classifica arriverà con le prime notizie.</p>':`<ol class="trend">${[...l].sort((a,b)=>b.viste-a.viste).slice(0,5).map(x=>`<li><a href="a-${x.id}.html">${x.titolo}</a></li>`).join('')}</ol>`;
const dm=t=>`<a class="btn" href="${C.dm}" target="_blank" rel="noopener noreferrer">${t}</a>`;
const news=()=>sec('Non perderti le news nerd',`<div class="box"><p>Seguici su Instagram: @nerdiamo.insieme.</p>${insta}</div>`);
const prose=a=>`<div class="wrap prose">${a.map(([t,p])=>`<h2>${t}</h2><p>${p}</p>`).join('')}</div>`;

// Elenco con ricerca, categorie, mese e ordinamento
let lists=[];
function list(items,fn,{cats=true,month=false,sorts=['data']}={}){
 const id='l'+lists.length;lists.push({id,items,fn});
 const opt=a=>a.map(([v,t])=>`<option value="${v}">${t}</option>`).join('');
 const uniq=a=>[...new Set(a)];
 return `<div id="${id}"><div class="filters"><input type="search" data-k="q" placeholder="Cerca" aria-label="Cerca">
 ${cats?`<select data-k="c" aria-label="Categoria"><option value="">Tutte le categorie</option>${opt(uniq(items.map(x=>x.cat)).map(c=>[c,c]))}</select>`:''}
 ${month?`<select data-k="m" aria-label="Mese"><option value="">Tutti i mesi</option>${opt(uniq(items.map(x=>x.data.slice(0,7))).map(m=>[m,day(m+'-01').slice(2)]))}</select>`:''}
 ${sorts.length>1?`<select data-k="s" aria-label="Ordina">${opt(sorts.map(s=>[s,'Ordina per '+({data:'data',viste:'tendenza',voto:'voto'})[s]]))}</select>`:''}</div><div class="out"></div></div>`;
}
function run(l){const e=$('#'+l.id),v=k=>$(`[data-k=${k}]`,e)?.value||'',s=v('s');
 let r=l.items.filter(x=>(!v('c')||x.cat==v('c'))&&(!v('m')||x.data.startsWith(v('m')))&&(x.titolo+' '+x.cat).toLowerCase().includes(v('q').toLowerCase()));
 r.sort((a,b)=>s=='viste'||s=='voto'?b[s]-a[s]:P=='calendario'?a.data.localeCompare(b.data):b.data.localeCompare(a.data));
 $('.out',e).innerHTML=grid(r,l.fn);fx();}

const demoNote='';
const pages={
 home(){const l=D.articoli,top=l[0];return hero(C.testi.hero,C.testi.sotto,`<p><a class="btn" href="#ultime">Leggi le ultime news</a> ${insta}</p>`)+
  (top?`<div class="wrap"><a class="feature tilt" href="a-${top.id}.html">${pic(top)}<div>${badge(top)}<h2>${top.titolo}</h2><p>${top.estratto}</p><span class="btn">Leggi la notizia</span></div></a></div>`:'')+'<div id="ultime"></div>'+
  sec('Ultime news',l.length?grid(l.slice(1,7),card):'<p>Le prime notizie stanno arrivando.</p>')+
  sec('Esplora gli universi',`<div class="cats">${C.categorie.map(c=>`<a class="tilt" href="${slug(c)}.html">${c}</a>`).join('')}</div>`)+
  sec('In tendenza',trend(l))+sec('Trailer e video',grid(D.trailer,vid))+sec('Prossime uscite',grid(D.uscite,rel))+sec('Recensioni',grid(D.recensioni,rev))+
  sec('La community',`<p>Commenta e proponi gli argomenti che vuoi leggere.</p><p>${insta} <a class="btn ghost" href="community.html">Entra nella community</a></p>`)},
 cat(){const l=D.articoli.filter(x=>x.cat==CAT);return hero(CAT,`Notizie, approfondimenti e curiosità dal mondo ${CAT}.`)+sec('Articoli',demoNote+list(l,card,{cats:false,sorts:['data','viste']}))+sec('In tendenza',trend(l))+news()},
 articolo(){const x=D.articoli.find(a=>a.id==document.body.dataset.id);if(!x)return pages.lost();document.title=x.titolo+' | '+C.nome;
  const u=encodeURIComponent(location.href);
  return `<article class="wrap prose">${demoNote}${badge(x)}<h1>${x.titolo}</h1><p class="lead">${x.estratto}</p><small>${x.autore}, ${day(x.data)}, ${x.min} min di lettura</small>
  <p><a class="btn ghost" target="_blank" rel="noopener" href="https://wa.me/?text=${u}">WhatsApp</a> <a class="btn ghost" target="_blank" rel="noopener" href="https://t.me/share/url?url=${u}">Telegram</a> <button class="btn ghost" id="copy">Copia link</button></p>
  <figure>${pic(x,'wide')}<figcaption>Didascalia e crediti della foto</figcaption></figure>
  ${x.corpo}${x.fonte?`<p><a href="${x.fonte}" target="_blank" rel="noopener noreferrer">Fonte</a></p>`:''}
  <p>${(x.tag||[]).map(t=>`<span class="badge">#${t}</span>`).join('')}</p><aside class="box"><h3>Segui Nerdiamo Insieme su Instagram</h3>${insta}</aside><h2>Commenti</h2><div id="commenti" class="box">Parliamone su Instagram.</div></article>`+
  sec('Articoli correlati',grid([...D.articoli].filter(a=>a!=x).sort((a,b)=>(b.cat==x.cat)-(a.cat==x.cat)).slice(0,3),card))},
 recensioni(){return hero('Recensioni','Voti da 0 a 10, pregi, difetti e giudizio finale.')+sec('Archivio',demoNote+list(D.recensioni,rev,{sorts:['data','voto']}))},
 recensione(){const x=D.recensioni.find(a=>a.id==document.body.dataset.id);if(!x)return pages.lost();return `<article class="wrap prose">${demoNote}${badge(x)}<h1>${x.titolo}</h1><b class="score">${x.voto}</b>${pic(x,'wide')}${x.corpo}<h2>Pro</h2><ul>${x.pro.map(p=>`<li>${p}</li>`).join('')}</ul><h2>Contro</h2><ul>${x.contro.map(p=>`<li>${p}</li>`).join('')}</ul><h2>Giudizio finale</h2><p>${x.giudizio}</p></article>`},
 trailer(){return hero('Trailer e video','Le anteprime da guardare, divise per categoria.')+sec('Video',list(D.trailer,vid))},
 calendario(){return hero('Calendario uscite','Anime, film, serie TV e videogiochi in arrivo.')+sec('In arrivo',list(D.uscite,rel,{month:true}))},
 community(){return hero('Community','Qui le news diventano chiacchiere tra appassionati.',insta)+sec('Segnalazioni e proposte',`<p>Hai una news o un argomento da proporre? Scrivici in DM.</p>${dm('Scrivici in DM')}`)+sec('Collaboriamo','<p>Pagine, creator, eventi, cinema, negozi nerd e brand: <a href="collaborazioni.html">scopri come collaborare</a>.</p>')},
 'chi-siamo'(){return hero('Chi siamo','Un progetto per chi vive anime, cinema e gaming.')+prose([['Missione','Raccontare anime, cinema e gaming con passione, velocità e credibilità.'],['Valori','Niente clickbait sporco, fonti chiare, spoiler segnalati e rispetto della community.']])},
 collaborazioni(){return hero('Collaborazioni','Costruiamo insieme progetti per la community nerd.')+prose([['Cosa possiamo fare','Post sponsorizzati (sempre dichiarati), recensioni, anteprime, eventi, media partnership, contenuti social e progetti speciali.']])+sec('Proponi un progetto',`<p>Raccontaci la tua idea in un messaggio diretto.</p>${dm('Proponi in DM')}`)+sec('Domande frequenti',[['Quanto costa?','Ogni proposta viene valutata in base al progetto.'],['I contenuti a pagamento sono segnalati?','Sì, sempre.'],['Il voto di una recensione si può comprare?','No.']].map(([q,r])=>`<details class="box"><summary>${q}</summary><p>${r}</p></details>`).join(''))},
 contatti(){return hero('Contatti','Ci contatti solo tramite messaggio diretto su Instagram, @nerdiamo.insieme.',dm('Scrivici in DM'))+prose([['Segnalazioni news','Inviaci in DM il link alla fonte e una breve descrizione.']])},
 privacy(){return '<div class="wrap prose"><h1>Privacy Policy</h1><small>Aggiornata il 21 dicembre 2026</small></div>'+prose([
 ['Chi gestisce il sito','I gestori della pagina Instagram Nerdiamo Insieme (@nerdiamo.insieme), titolari del trattamento. Puoi contattarci con un messaggio diretto.'],
 ['Quali dati trattiamo','Il sito non ha registrazione, moduli, newsletter, pubblicità né strumenti di statistica. I messaggi che ci invii in DM li usiamo solo per risponderti, sulla base della tua richiesta, e li conserviamo per il tempo necessario a gestirla.'],
 ['Servizi di terzi','Il sito è ospitato da Netlify, che tratta dati tecnici come l’indirizzo IP per erogarlo e proteggerlo. I caratteri sono caricati da Google Fonts: il tuo browser invia a Google l’indirizzo IP. I video YouTube si caricano solo quando li apri. Instagram, WhatsApp, Telegram e YouTube applicano le proprie informative. Questi fornitori possono trattare dati fuori dall’UE secondo le garanzie previste dalle loro informative.'],
 ['Perché','Erogazione sicura e corretta visualizzazione del sito, sulla base del legittimo interesse.'],
 ['I tuoi diritti','Puoi chiedere accesso, rettifica, cancellazione, limitazione o opporti al trattamento scrivendoci in DM. Puoi presentare reclamo al Garante per la protezione dei dati personali (garanteprivacy.it).']])},
 cookie(){return '<div class="wrap prose"><h1>Cookie Policy</h1><small>Aggiornata il 21 dicembre 2026</small></div>'+prose([
 ['Cookie del sito','Non usiamo cookie di profilazione, pubblicitari o statistici.'],
 ['Memoria del dispositivo','Per funzionare come app il sito conserva nella cache del browser copie delle pagine visitate. Puoi cancellarle dalle impostazioni del browser.'],
 ['Contenuti di terzi','Aprendo un video, YouTube (in modalità a privacy avanzata) può salvare dati sul tuo dispositivo. I link ai social portano a siti con le loro regole.']])},
 cerca(){const all=[...D.articoli.map(x=>[x,card]),...D.recensioni.map(x=>[x,rev]),...D.trailer.map(x=>[x,vid]),...D.uscite.map(x=>[x,rel])],q=(Q.get('q')||'').toLowerCase(),r=all.filter(([x])=>(x.titolo+' '+x.cat).toLowerCase().includes(q));
  return sec(`Risultati per “${esc(q)}”`,grid(r,([x,f])=>f(x)))},
 lost(){return hero('404: universo non trovato','Questa pagina è finita in un’altra dimensione.','<a class="btn" href="index.html">Torna alla home</a>')}
};

// Layout comune
for(const[k,v]of Object.entries(C.colori))document.documentElement.style.setProperty('--'+k,v);
document.documentElement.style.setProperty('--ft',C.font.titoli);document.documentElement.style.setProperty('--fb',C.font.testo);
const nav=[['index','Home'],['anime','Anime'],['cinema','Cinema'],['gaming','Gaming'],['recensioni','Recensioni'],['trailer','Trailer'],['calendario','Uscite'],['community','Community'],['contatti','Contatti']].map(([h,t])=>`<a href="${h}.html">${t}</a>`).join('');
const brand=`<a class="brand" href="index.html"><img src="${C.logo}" alt="" width="44" height="44">${C.nome}</a>`;
document.body.innerHTML=`<a class="skip" href="#main">Vai al contenuto</a><div class="top"><div class="wrap">${brand}<form action="cerca.html" role="search"><input type="search" name="q" placeholder="Cerca nel sito" aria-label="Cerca nel sito" required></form>${insta}<button id="menu" aria-expanded="false" aria-controls="nav">Menu</button></div><nav id="nav" class="wrap">${nav}</nav></div>
<main id="main">${(pages[P]||pages.lost)()}</main>
<footer><div class="wrap">${brand}<p>${C.testi.descrizione}</p><p>${nav}</p><p>${C.categorie.map(c=>`<a href="${slug(c)}.html">${c}</a>`).join('')}</p><p>${Object.entries(C.social).map(([n,u])=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${n}</a>`).join('')}<a href="chi-siamo.html">Chi siamo</a><a href="collaborazioni.html">Collaborazioni</a><a href="privacy.html">Privacy</a><a href="cookie.html">Cookie</a></p><small>© ${new Date().getFullYear()} ${C.nome}</small></div></footer><button id="up" aria-label="Torna su">↑</button><dialog id="video"><button class="btn">Chiudi</button><div></div></dialog>`;

// Interazioni
const still=matchMedia('(prefers-reduced-motion: reduce), (hover: none)').matches;
function fx(){if(still)return;$$('.tilt').forEach(c=>{c.onpointermove=e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width,y=(e.clientY-r.top)/r.height;c.style.transform=`perspective(900px) rotateX(${(.5-y)*7}deg) rotateY(${(x-.5)*7}deg) translateY(-4px)`;c.style.setProperty('--x',x*100+'%');c.style.setProperty('--y',y*100+'%')};c.onpointerleave=()=>c.style.transform=''})}
lists.forEach(l=>{run(l);$('#'+l.id+' .filters').oninput=()=>run(l)});fx();
$('#menu').onclick=e=>e.target.setAttribute('aria-expanded',$('#nav').classList.toggle('open'));
$('#up').onclick=()=>scrollTo({top:0,behavior:'smooth'});
addEventListener('scroll',()=>{$('#up').classList.toggle('show',scrollY>500);if(!still)$('.rings')?.style.setProperty('--sy',scrollY*.2+'px')},{passive:true});
const dlg=$('#video'),close=()=>{dlg.close();$('div',dlg).innerHTML=''};$('button',dlg).onclick=close;dlg.oncancel=()=>$('div',dlg).innerHTML='';
document.addEventListener('click',e=>{const v=e.target.closest('[data-yt]');if(v){const id=v.dataset.yt;$('div',dlg).innerHTML=id?`<iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}" title="Video" allowfullscreen></iframe>`:'<p>Video demo: inserisci l’ID YouTube in data.js.</p>';dlg.showModal()}
 const r=e.target.closest('.remind');if(r){const on=r.getAttribute('aria-pressed')!='true';r.setAttribute('aria-pressed',on);r.textContent=on?'Segnato (solo demo)':'Ricordamelo'}
 if(e.target.id=='copy')navigator.clipboard.writeText(location.href).then(()=>e.target.textContent='Link copiato')});
$$('[data-form]').forEach(f=>f.onsubmit=async e=>{e.preventDefault();const o=$('output',f);if(!C.formEndpoint){o.textContent='Modalità demo: dati validi, ma non ancora inviati.';return}
 try{const r=await fetch(C.formEndpoint,{method:'POST',body:new FormData(f),headers:{Accept:'application/json'}});if(!r.ok)throw 0;o.textContent='Inviato, grazie!';f.reset()}catch{o.textContent='Invio non riuscito. Riprova o scrivi a '+C.email}});

// Commenti (giscus) e installazione come app
const com=$('#commenti');if(com&&C.giscus.repo){const g=document.createElement('script');g.src='https://giscus.app/client.js';g.async=true;g.crossOrigin='anonymous';
 Object.entries({...C.giscus,mapping:'pathname',theme:'light',lang:'it'}).forEach(([k,v])=>g.setAttribute('data-'+k.replace(/[A-Z]/g,m=>'-'+m.toLowerCase()),v));com.textContent='';com.append(g)}
if('serviceWorker' in navigator&&location.protocol=='https:')navigator.serviceWorker.register('sw.js');
