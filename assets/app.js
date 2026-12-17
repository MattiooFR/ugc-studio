'use strict';
(() => {
const $ = id => document.getElementById(id);
const $$ = sel => [...document.querySelectorAll(sel)];
const data = window.UGC_DATA;
const entry = id => data.find(r => r.id === id);
const el = (tag,cls,txt) => {const e=document.createElement(tag);if(cls)e.className=cls;if(txt)e.textContent=txt;return e;};
const symbol = name => '<svg aria-hidden="true" class="ico"><use href="#'+name+'"/></svg>';
const publicURL='https://formation.la-minute-ia.fr/avatars-ugc/ressources/';
const affiliate={fr:'https://la-minute-ia.fr/go/higgsfield',en:'https://fiveminuteai.com/go/higgsfield'};
const langKey='lmia-studio-ugc-v1-';
const state={lang:'fr',favorites:new Set(),savedOnly:false,current:null,tab:'fields',drafts:{},audio:'fr',order:[],changes:false};
const tr=(fr,en)=>state.lang==='fr'?fr:en;
const copyOf=r=>r.copy[state.lang];
const params=()=>new URLSearchParams(location.hash.slice(1));
const words={
 skip:['Aller aux scènes','Skip to scenes'],
 lead:['Regarde le résultat, change le produit, le geste et la réplique. Ton prompt est prêt à copier.','Watch each take, swap the product, the action and the line. Your prompt is ready to copy.'],
 pick:['Choisir une scène','Pick a scene'],allText:['Télécharger les textes','Download all prompts'],
 library:['Les scènes','Scenes'],lucky:['Au hasard','Surprise me'],favs:['Favoris','Saved'],
 how:['Chaque scène dure 10 secondes au format 9:16. Les personnages sont fictifs.','Each scene runs for 10 seconds in 9:16. All characters are fictional.'],
 clear:['Effacer les filtres','Clear filters'],empty:['Aucune scène ne correspond.','No matching scenes.'],showAll:['Revoir les 64 scènes','Browse all 64 scenes'],
 start:['De la scène à ta première vidéo','From a scene to your first video'],
 top:['Haut de page ↑','Back to top ↑'],copy:['Copier le prompt','Copy prompt'],
 fields:['Personnaliser','Customize'],full:['Prompt final','Final prompt'],blank:['Trame','Template'],
 prev:['Précédente','Previous'],next:['Suivante','Next']
};
const fields={
 PERSONNE:'Qui apparaît ?',LIEU:'Lieu et lumière',SUJET:'Produit ou service',ACTION:'Geste et caméra',PHRASE:'Réplique',SON:'Ambiance sonore',
 GAUCHE_1:'À gauche · Première réplique',DROITE:'À droite · Réponse',GAUCHE_2:'À gauche · Chute',
 PERSON:'Who’s in the shot?',LOCATION:'Setting and light',SUBJECT:'Product or service',ACTION_EN:'Action and camera',LINE:'Spoken line',SOUND:'Ambient sound',
 LEFT_1:'Left · Opening line',RIGHT:'Right · Reply',LEFT_2:'Left · Closing line'
};
const preset=[1,13,17,25,33,42,53,64,9,22,4,56,62,40,41,18,49,7];
const ordered=[...preset.map(n=>data[n-1]),...data.filter(r=>!preset.includes(+r.id))];
const info=[$('cat'),$('format'),$('level')];
const colors={simple:'#99dfc6',guide:'#fbce5c',avance:'#d7c9ff'};
const normalize=v=>String(v).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/œ/g,'oe').replace(/[^a-z0-9]/g,' ');
const index=new Map(data.map(r=>[r.id,normalize([r.id,+r.id,...Object.values(r.copy).map(a=>[a.title,a.format,a.level,a.category,...Object.values(a.fields)].join(' '))].join(' '))]));
const pathFor=(l,id)=>'#'+(id?'p='+id+'&':'')+'lang='+l;
function address(){
  try{history.replaceState(null,'',location.pathname+location.search+pathFor(state.lang,state.current));}catch{}
}
function read(key){try{return localStorage.getItem(langKey+key)}catch{return null}}
function store(key,val){try{localStorage.setItem(langKey+key,val)}catch{}}
try{state.favorites=new Set(JSON.parse(read('fav')||'[]').filter(id=>entry(id)))}catch{}
const language=params().get('lang')||read('lang')||(navigator.language.startsWith('fr')?'fr':'en');
state.lang=language==='en'?'en':'fr';
const makeLink=(url,txt,part=false)=>'<a target="_blank" rel="'+(part?'sponsored nofollow ':'')+'noopener" href="'+url+'">'+txt+'</a>';
const aria=(b,t)=>{b.setAttribute('aria-label',t);b.title=t;};
function langBtns(){
 $$('[data-lang]').forEach(e=>{e.setAttribute('aria-pressed',String(e.dataset.lang===state.lang));aria(e,e.dataset.lang==='fr'?'Français':'English');});
}
function translate(){
 document.documentElement.lang=state.lang;
 document.title=tr('Studio UGC · 64 prompts gratuits pour Muse Video 2','UGC Studio · 64 free prompts for Muse Video 2')+' | La Minute IA';
 $$('[data-i]').forEach(e=>e.textContent=tr(...words[e.dataset.i]));
 langBtns();
 $('headline').innerHTML=tr('<mark>64 prompts</mark><br>pour tes vidéos UGC','<mark>64 free prompts</mark><br>for UGC videos');
 $('searchBox').placeholder=tr('Produit, geste, lieu…','Product, action, location…');
 aria($('searchBox'),tr('Rechercher dans les 64 scènes','Search all 64 scenes'));
 for(const [i,key] of ['category','format','level'].entries()){
   const sel=info[i],val=sel.value;const label=[tr('Secteur','Sector'),tr('Format','Format'),tr('Niveau','Level')][i];
   const all=window.matchMedia('(max-width:690px)').matches?label:[tr('Tous les secteurs','All sectors'),tr('Tous les formats','All formats'),tr('Tous les niveaux','All levels')][i];
   sel.replaceChildren(new Option(all,''));aria(sel,label);
   const a=new Map(data.map(r=>[r[key],copyOf(r)[key]]));
   const src=key==='level'?['simple','guide','avance'].map(v=>[v,a.get(v)]):[...a.entries()];
   for(const [code,name] of src)sel.add(new Option(name,code));
   sel.value=val;
 }
 $('go').href=affiliate[state.lang];
 $('instructions').innerHTML=tr(
 '<ol><li>Ouvre une vidéo. Remplace les champs par les détails de ton offre. Vérifie que la réplique décrit bien ce qui se passe à l’image.</li><li>Copie le prompt final. Dans '+makeLink(affiliate.fr,'Higgsfield',true)+', sélectionne <strong>Video → Muse Video 2.0 → References</strong>. Colle le texte, choisis 9:16 et 10 secondes. Vérifie le coût affiché avant de lancer.</li><li>Regarde les mains et écoute la phrase jusqu’au bout. Pour un produit réel, compare le résultat à tes propres images. Indique que la scène est générée par IA.</li></ol><p>Les 64 prompts sont gratuits. La génération consomme des crédits. Les 64 prises ont une voix française. Cinq ont aussi une version parlée en anglais.</p>',
 '<ol><li>Open a clip and replace the fields with details from your offer. Check that the words match the action.</li><li>Copy the final prompt. In '+makeLink(affiliate.en,'Higgsfield',true)+', choose <strong>Video → Muse Video 2.0 → References</strong>. Paste the prompt, set 9:16 and 10 seconds, then check the quoted cost before generating.</li><li>Watch the hands and listen to the entire line. Check real products against your own footage and disclose the use of AI.</li></ol><p>All 64 prompts are free. Generating videos uses credits. All 64 scenes come with French audio. Five also have English audio.</p>')+
 '<p>'+tr('Cette ressource gratuite fait partie de la formation Avatars IA de La Minute IA. Elle est accessible sans inscription.','This library is a free resource from the French AI avatar course by La Minute IA. No sign-up required.')+'</p><a class="btn yellow" target="_blank" rel="noopener" href="https://formation.la-minute-ia.fr/">'+tr('Les formations La Minute IA','Courses from La Minute IA')+symbol('ext')+'</a>';
 for(const a of $$('.export'))a.href=state.lang+'/prompts.'+a.getAttribute('href').split('.').pop();
 $('fan').replaceChildren();
 for(const id of ['25','13','01']){
    const b=el('button','strip');b.innerHTML='<img fetchpriority="high" src="assets/stills/'+id+'.jpg" alt=""><span class="roundPlay">'+symbol('play')+'</span>';
    aria(b,tr('Voir la prise','Watch')+' · '+copyOf(entry(id)).title);
    b.addEventListener('click',()=>openScene(id,true));$('fan').append(b);
 }
 const seal=el('div','seal');seal.innerHTML=tr('Gratuit','Free')+'<b>FR + EN</b>';$('fan').append(seal);
 renderList();
}
function favState(btn,id){
 const on=state.favorites.has(id);
 btn.setAttribute('aria-pressed',String(on));aria(btn,tr(on?'Retirer des favoris':'Ajouter aux favoris',on?'Remove from saved':'Save scene')+' · '+copyOf(entry(id)).title);
}
function favorite(id){
 if(state.favorites.has(id))state.favorites.delete(id);else state.favorites.add(id);
 store('fav',JSON.stringify([...state.favorites]));
 $('count').textContent=state.favorites.size;
 if(state.savedOnly)renderList();else {const b=document.querySelector('[data-heart="'+id+'"]');if(b)favState(b,id)}
 if(state.current)favState($('save'),state.current);
}
function setSaved(){ $('favs').setAttribute('aria-pressed',String(state.savedOnly));$('count').textContent=state.favorites.size;}
function renderList(){
 const [c,f,l]=info.map(e=>e.value);const q=normalize($('searchBox').value).split(' ').filter(Boolean);
 const matches=ordered.filter(r=>(!c||c===r.category)&&(!f||f===r.format)&&(!l||l===r.level)&&(!state.savedOnly||state.favorites.has(r.id))&&q.every(k=>index.get(r.id).includes(k)));
 state.order=matches.map(r=>r.id);setSaved();
 $('empty').hidden=!!matches.length;
 $('empty').querySelector('h3').textContent=state.savedOnly&&!state.favorites.size?tr('Le cœur sous chaque photo garde la scène ici.','Tap a heart to save a scene here.'):tr(...words.empty);
 $('total').textContent=String(matches.length);
 $('reset').hidden=!(state.savedOnly||q.length||c||f||l);$('lucky').disabled=!matches.length;
 info.forEach(s=>s.classList.toggle('active',!!s.value));
 const list=document.createDocumentFragment();
 for(const r of matches){
   const a=copyOf(r);const item=el('article','entry');
   item.style.setProperty('--bgcol',colors[r.level]);
   const open=()=>openScene(r.id);const image=el('button','thumb');
   image.innerHTML='<img src="assets/stills/'+r.id+'.jpg" width="432" height="768" loading="'+(list.childNodes.length<4?'eager':'lazy')+'" decoding="async" alt=""><span class="index">'+(r.audio.length>1?'FR / EN':'FR')+' · 10 s</span><span class="roundPlay">'+symbol('play')+'</span>';
   const chip=el('span','chip',a.level);image.append(chip);
   aria(image,tr('Regarder et adapter','Watch and adapt')+' · '+a.title);image.onclick=open;
   const heart=el('button','heart');heart.innerHTML=symbol('heart');heart.dataset.heart=r.id;favState(heart,r.id);heart.onclick=()=>favorite(r.id);
   const h=el('h3');const title=el('button','',a.title);title.onclick=open;h.append(title);
   item.append(image,heart,h,el('p','',a.category+' · '+a.format));list.append(item);
 }
 $('scenes').replaceChildren(list);
}
function reset(){for(const x of info)x.value='';$('searchBox').value='';state.savedOnly=false;renderList();}
const scene=$('scene'),player=$('player');
let queue=[],lastFocus=null,timer=null;
function changeAudio(l){
 const r=entry(state.current);
 if(!r.audio.includes(l))return;
 state.audio=l;
 // Changing clip only on an explicit user action keeps native playback uninterrupted.
 if(player.dataset.source!==r.id+l){
    player.dataset.source=r.id+l;player.poster='assets/stills/'+r.id+'.jpg';
    const show=Array.from(player.textTracks).some(t=>t.mode==='showing');
    const track=el('track');track.kind='captions';track.srclang=l;track.label=l==='fr'?'Français':'English';
    track.src='assets/captions/'+r.id+'-'+l+'.vtt';track.default=show;
    player.replaceChildren(track);
    player.src='assets/video/'+r.id+'-'+l+'.mp4';
    if(show)track.track.mode='showing';
 }
 $('recordings').replaceChildren(el('span','',tr('Son','Audio')));
 for(const x of r.audio){
    const b=el('button','',x==='fr'?tr('Français','French'):tr('Anglais','English'));b.setAttribute('aria-pressed',String(x===l));
    b.onclick=()=>changeAudio(x);$('recordings').append(b);
 }
 $('soundnote').textContent=r.audio.length===1?tr('Vidéo en français. Le prompt existe aussi en anglais.','French recording. The prompt is available in English.'):tr('Deux prises distinctes. Choisis la voix à écouter.','Two separate takes. Choose which recording to play.');
 player.setAttribute('aria-label',copyOf(r).title+' · '+l.toUpperCase());player.lang=l;
}
function openScene(id,all=false,moving=false){
 const r=entry(id);if(!r)return;
 if(!moving){lastFocus=document.activeElement;queue=all||!state.order.includes(id)?ordered.map(x=>x.id):state.order.slice();}
 state.current=id;state.tab='fields';
 if(!scene.open)scene.showModal();
 changeAudio(r.audio.includes(state.lang)?state.lang:'fr');
 renderEditor();address();
 $('modalBody').scrollTop=0;$('editor').scrollTop=0;
 $('exit').focus({preventScroll:true});
}
function closeScene(){if(scene.open)scene.close();}
scene.addEventListener('close',()=>{
 player.replaceChildren();player.removeAttribute('src');player.removeAttribute('poster');delete player.dataset.source;player.load();
 state.current=null;address();$('toaster').hidden=true;
 if(lastFocus?.isConnected)lastFocus.focus({preventScroll:true});
});
function currentDraft(){
 const r=entry(state.current),key=r.id+state.lang;
 return state.drafts[key]??(state.drafts[key]=Object.assign({},copyOf(r).fields));
}
function build(r){
 const d=currentDraft();return copyOf(r).template.replace(/\[([A-Z_0-9]+)\]/g,(bracket,key)=>d[key]?.trim()||bracket);
}
function notify(msg){
 clearTimeout(timer);const dest=scene.open?scene:document.body;
 if($('toaster').parentNode!==dest)dest.append($('toaster'));
 $('toaster').textContent=msg;$('toaster').hidden=false;timer=setTimeout(()=>{$('toaster').hidden=true;},3100);
}
async function clipboard(text,message){
 try {await navigator.clipboard.writeText(text);notify(message);return}
 catch{
    const t=el('textarea');t.value=text;t.setAttribute('readonly','');t.style.cssText='position:fixed;opacity:0;left:0;top:0;width:16px;height:16px';(scene.open?scene:document.body).append(t);
    t.focus();t.select();let ok=false;try{ok=document.execCommand('copy')}catch{}t.remove();
    if(ok)notify(message);else{const label=tr('Sélectionne ce texte pour le copier.','Select the text to copy it.');const box=el('textarea','txt');box.value=text;box.readOnly=true;$('editForm').prepend(box);box.focus();box.select();notify(label);}
 }
}
function spoken(){
 const r=entry(state.current),draft=currentDraft(),a=copyOf(r);
 const keys=Object.keys(a.fields).filter(k=>['PHRASE','LINE','LEFT_1','LEFT_2','RIGHT','GAUCHE_1','DROITE','GAUCHE_2'].includes(k));
 $('spoken').replaceChildren();
 let n=0;
 for(const key of keys){
    const val=draft[key]?.trim()||'['+key+']';
    const who=keys.length===1?'':((key==='DROITE'||key==='RIGHT')?tr('Droite','Right'):tr('Gauche','Left'))+' · ';
    $('spoken').append(el('span','',who+tr('« ','“')+val+tr(' »','”')));
    n+=val.split(/\s+/).length;
 }
 const missing=Object.entries(draft).some(([k,v])=>!v.trim()||/\[[A-Za-z0-9_]+\]/.test(v));
 const wordsMsg=tr(' mots à dire en 10 s. Raccourcis la réplique ou laisse plus de temps.',' words in 10 seconds. Shorten the line or allow more time.');
 $('copyFull').disabled=missing&&state.tab!=='blank';
 $('downloadOne').disabled=$('copyFull').disabled;
 $('downloadOne').querySelector('span').textContent=state.tab==='blank'?tr('Télécharger la trame (.txt)','Download template (.txt)'):tr('Télécharger mon prompt (.txt)','Download my prompt (.txt)');
 $('validation').textContent=state.tab==='blank'?'':missing?tr('Complète les champs vides avant de copier.','Fill in the empty fields before copying.'):n>27?n+wordsMsg:'';
}
function fit(t){
 const p=$('editor').scrollTop,holder=$('modalBody').scrollTop;
 t.style.height='auto';t.style.height=(t.scrollHeight+4)+'px';
 $('editor').scrollTop=p;$('modalBody').scrollTop=holder;
}
function renderTab(){
 const r=entry(state.current);const a=copyOf(r);const key=r.id+state.lang;
 const d=currentDraft();const form=$('editForm');form.replaceChildren();
 for(const t of $$('[data-tab]'))t.setAttribute('aria-pressed',String(state.tab===t.dataset.tab));
 $('copyFull').querySelector('span').textContent=state.tab==='blank'?tr('Copier la trame','Copy template'):tr(...words.copy);
 if(state.tab==='fields'){
    const tip=el('p','tip',tr('Le texte change pendant que tu écris. La vidéo reste la prise d’origine. Tes modifications restent dans cet onglet.','The text updates as you type. The clip is the original take. Your edits stay in this tab.'));
    form.append(tip);
    const keys=Object.keys(a.fields);keys.unshift(keys.splice(2,1)[0]);
    for(const k of keys){
       const label=el('label','',fields[k==='ACTION'&&state.lang==='en'?'ACTION_EN':k]);
       const t=el('textarea');t.rows=1;t.name=k;t.lang=state.lang;t.maxLength=1024;t.value=d[k];t.placeholder='['+k+']';
       t.oninput=()=>{d[k]=t.value;fit(t);spoken();};
       label.append(t);form.append(label);
    }
    const reset=el('button','link',tr('Rétablir le texte de la vidéo','Restore original take'));
    reset.onclick=()=>{state.drafts[key]=Object.assign({},a.fields);renderTab();notify(tr('Exemple rétabli','Original restored'));};
    form.append(reset);
    const view=el('button','btn yellow',tr('Voir mon prompt','Review prompt'));view.onclick=()=>{state.tab='full';renderTab();$('editForm').scrollIntoView({block:'nearest'});};form.append(view);
 }else{
    const t=el('textarea','txt');t.rows=4;t.readOnly=true;t.lang=state.lang;
    t.value=state.tab==='full'?build(r):a.template;aria(t,state.tab==='full'?tr(...words.full):tr(...words.blank));
    form.append(el('p','tip',state.tab==='full'?tr('Retourne dans Personnaliser pour modifier ces lignes.','Use Customize to edit this text.'):tr('Remplace chaque élément entre crochets avant la génération.','Replace each bracketed field before you generate.')),t);
 }
 spoken();
 requestAnimationFrame(()=>{if(scene.open)form.querySelectorAll('textarea').forEach(fit);});
}
function renderEditor(){
 const r=entry(state.current),a=copyOf(r);
 $('number').textContent=tr('Scène ','Scene ')+r.id+' / 64';$('summary').textContent=a.category+' · '+a.format+' · '+a.level;
 $('sceneName').textContent=a.title;$('check').replaceChildren(el('strong','',tr('À vérifier au montage','Check in the edit')),document.createTextNode(a.check));
 $('prev').disabled=$('next').disabled=queue.length<2;
 aria($('exit'),tr('Fermer','Close'));aria($('share'),tr('Copier le lien de la fiche originale','Copy link to original scene'));
 favState($('save'),r.id);renderTab();
}
function move(dir){
 const index=queue.indexOf(state.current);
 if(index!==-1&&queue.length>1)openScene(queue[(index+dir+queue.length)%queue.length],false,true);
}
$('copyFull').onclick=()=>{
 const r=entry(state.current);
 clipboard(state.tab==='blank'?copyOf(r).template:build(r),state.tab==='blank'?tr('Trame copiée','Template copied'):tr('Prompt copié','Prompt copied'));
};
$('downloadOne').onclick=()=>{
 const r=entry(state.current);const tpl=state.tab==='blank';
 const blob=new Blob([(tpl?copyOf(r).template:build(r))+'\n'],{type:'text/plain;charset=utf-8'});
 const a=el('a');a.href=URL.createObjectURL(blob);a.download='studio-ugc-'+r.id+'-'+state.lang+(tpl?'-template':'')+'.txt';
 document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),20000);
};
$('share').onclick=()=>{const href=publicURL;clipboard(href+pathFor(state.lang,state.current),tr('Lien de la scène copié','Original scene link copied'));};
$('save').onclick=()=>favorite(state.current);
$('favs').onclick=()=>{state.savedOnly=!state.savedOnly;renderList();};
$('reset').onclick=$('emptyReset').onclick=reset;
$('exit').onclick=closeScene;
$('prev').onclick=()=>move(-1);$('next').onclick=()=>move(1);
$('lucky').onclick=()=>{const pool=state.order;if(pool.length)openScene(pool[Math.floor(Math.random()*pool.length)]);};
$('searchBox').oninput=renderList;
info.forEach(s=>s.onchange=renderList);
$$('[data-tab]').forEach(t=>t.onclick=()=>{state.tab=t.dataset.tab;renderTab();});
$$('[data-lang]').forEach(t=>t.onclick=()=>{
 if(state.lang===t.dataset.lang)return;
 state.lang=t.dataset.lang;store('lang',state.lang);translate();
 if(state.current){changeAudio(state.audio);renderEditor();}
 address();
});
$('toTop').onclick=e=>{e.preventDefault();window.scrollTo({top:0});};
$('browse').onclick=e=>{e.preventDefault();$('collection').scrollIntoView({block:'start'});};
window.addEventListener('hashchange',()=>{
 const id=params().get('p'),lang=params().get('lang');
 if(lang&&['en','fr'].includes(lang)&&state.lang!==lang){state.lang=lang;translate();}
 if(id&&entry(id)){if(id!==state.current)openScene(id,true);else renderEditor();}
 else if(scene.open)closeScene();
});
const sizes=window.matchMedia('(max-width:690px)');
const adjust=()=>{translate();if(scene.open)$$('#editForm textarea').forEach(fit);};
sizes.addEventListener?.('change',adjust);
translate();
const id=params().get('p');if(id&&entry(id))openScene(id,true);
})();
