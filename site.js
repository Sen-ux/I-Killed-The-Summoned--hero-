'use strict';
const $=s=>document.querySelector(s);
const glyph=()=>window.ElyndraFX.seal('Aevric chronicle');
const head=(n,t,d)=>'<div class="section-head"><p class="eyebrow">'+n+'</p><h1>'+t+'</h1><p>'+d+'</p></div>';
const card=(n,t,d)=>'<article class="card"><span class="number">'+n+'</span><h3>'+t+'</h3><p>'+d+'</p></article>';
const groups=['Principal figures','Royal household','Adventurers & companions','Independent figures','Hostile figures','Guild personnel','Merchants & civilians'];
const people=[
['Rei Kisaragi','Summoned Hero',0,'#72628c','The chosen champion summoned alongside another outsider. Extraordinary aptitude and a destiny that would change Elyndra.'],
['Atheira','The wandering spearwoman',0,'#617687','A disciplined traveller whose exceptional spearmanship and uncompromising principles are the subject of many stories.'],
['Lysenne','Keeper of a hidden grove',0,'#899d79','A contemplative guardian fascinated by the bonds between mortal lives.'],
['Aurelion','Guardian of the Unsetting Dawn',0,'#d8b36a','An ancient presence associated with sunlight, restraint and the responsibility of power.'],
['Vaereth','The Vengeance',0,'#60418a','An ancient figure whose ambitions threaten the foundations of mortal civilisation.'],
['Edric Aurelheim','King of Aurelheim',1,'#243d60','A pragmatic monarch balancing the obligations of the crown against an approaching calamity.'],
['Isolde Aurelheim','Queen Consort',1,'#345653','A perceptive diplomat with strong connections to civic and charitable institutions.'],
['Eleonora Aurelheim','Crown princess',1,'#c4a063','A disciplined royal swordswoman entrusted with the ancestral relic Dawnward.'],
['Maelis Veyr','Royal Archmage',1,'#294b56','A meticulous specialist in rituals, mana circulation and magical diagnostics.'],
['Roderic Thorne','Captain of the Royal Guard',1,'#9aa4ad','A cautious veteran responsible for palace security and martial instruction.'],
['Seraphine Eirenhart','Saintess',2,'#c7a76b','A compassionate healer of the Sacred Dawn, known for her restorative blessing and medical knowledge.'],
['Sylvaris Lethariel','Elven magical prodigy',2,'#538d7f','An analytical scholar whose hereditary Lattice enables exceptionally precise magical construction.'],
['Mirelle Voss','Relic hunter',2,'#79533c','A resourceful, playful adventurer with a talent for navigation and ancient ruins.'],
['Kaelia Riven','Borderland swordswoman',2,'#553b56','An independent demon-kin fighter specialising in the controlled sword technique Returning Tide.'],
['Darian Ashford','Knight of the Argent Crown',2,'#3c526a','An earnest field leader trained in defensive martial techniques.'],
['Gareth Halvern','Veteran instructor',2,'#654b39','A pragmatic adventurer teaching sustainable conditioning and efficient movement.'],
['Lucien Valcrest','Ancient historian',2,'#283747','An inquisitive scholar studying surviving magical traces and historical records.'],
['Vespera Nacht','Independent wardwright',3,'#566886','A reserved specialist in damaged wards, curses and hazardous relics.'],
['Cassandra Veyne','Knight of the Argent Crown',3,'#4b6275','An energetic junior field officer who enjoys sparring and supporting recruits.'],
['Noelle Eirenhart','Novice healer',3,'#a69bb8','A practical medical assistant determined to establish an identity of her own.'],
['Aldric Morvain','Heir of House Morvain',3,'#354b43','An idealistic frontier administrator skilled in geomantic reinforcement.'],
['Severin Krail','The Hollow Apostle',4,'#59414d','A soft-spoken sect leader who exploits the dependence of vulnerable followers.'],
['Tharok Fenrath','The Sovereign of Beasts',4,'#26392f','A militant wolf beastfolk leader who rejects cooperation and settled civilisation.'],
['Osric Vhal','The Carrion King',4,'#8f7955','An antiquarian obsessed with magical preservation and escaping mortality.'],
['Ilyra Sorn','The Exiled Scholar',4,'#395963','A brilliant but ethically unrestrained researcher specialising in magical constructs.'],
['Branwen Holt','Guildmaster',5,'#633b3c','A retired expedition leader responsible for contracts and adventurer safety in Valecourt.'],
['Tessa Wren','Guild receptionist',5,'#65754e','An energetic, meticulous registrar with a playful conversational manner.'],
['Soren Reed','Guild dispatcher',5,'#45646a','A lynx beastfolk former scout coordinating routes and expeditions.'],
['Brynja Flint','Structural survey adventurer',5,'#a95f3b','A practical dwarf specialising in underground structures and safe artefact recovery.'],
['Eryndor Vale','Independent scout',5,'#3b5141','An observant elf seeking safer travel routes between settlements.'],
['Haldren Marr','Armourer and bladesmith',6,'#af8854','A practical craftsman operating the Rivet & Hearth Forge.'],
['Neris Bell','Apothecary',6,'#655064','A sharp-witted alchemist of the Glassleaf Apothecary.'],
['Mara Fen','Innkeeper',6,'#a6654b','The warm-hearted proprietor of the Lantern’s Rest.'],
['Iven Sable','Translator',6,'#714653','A demon-kin instructor in regional languages, etiquette and cultural conventions.'],
['Liora Venn','Travelling-goods merchant',6,'#c29a51','A commercially perceptive rabbit beastfolk merchant operating the Wayfarer’s Basket.']
];
const pages={
home:()=>'<section class="hero"><div><p class="eyebrow">A dark fantasy regression chronicle</p><h1>I Killed the<br>Summoned <em>‘Hero’</em></h1><p>The world was saved. But the price of salvation was everything that made it worth saving. Given another life, a second summons inherits a destiny never meant to be theirs.</p><div class="actions"><a class="btn" href="#world">Enter Elyndra</a><a class="btn secondary" href="#inscriptions">Discover the covenants</a></div></div>'+glyph()+'</section><div class="grid">'+card('I / REGRESSION','A second beginning','The past is remembered, not repeated. Every choice may alter the future.')+card('II / AUTHORITY','An inherited burden','The Authority passes on, but the new bearer is significantly less talented than its former holder.')+card('III / CONVICTION','Four irreversible vows','Ancient magic offers strength in exchange for genuine responsibility.')+'</div>',
world:()=>head('01 / The living world','Elyndra','A medieval realm of independent kingdoms, forgotten ruins, divine relics and ordinary lives worth protecting.')+'<div class="grid">'+card('CAPITAL','Valecourt','The royal seat of Aurelheim, home to its palace, cathedral and bustling Adventurers’ Guild.')+card('KINGDOM','Aurelheim','An influential human kingdom whose ancient summoning ritual offers a desperate response to the Reclamation.')+card('INSTITUTION','Royal Arcanum','Magical research, ritual scholarship and education.')+card('INSTITUTION','Sacred Dawn','A religious institution associated with healing, devotion and divine blessings.')+card('INSTITUTION','Argent Crown','Knights entrusted with royal protection and field service.')+card('EVERYDAY LIFE','Adventurers’ Guild','Contracts, exploration, training and the opportunity to build a life beyond prophecy.')+'</div>',
history:()=>head('02 / Fragments of history','The forgotten ages','What survives of Elyndra’s history is incomplete. The truth of its ancient origins remains a mystery.')+'<div class="timeline">'+[['I','The Age of Communion','Legends speak of godlike creators living alongside mortals.'],['II','The First Ember','Fire marked the beginning of independent human civilisation. Its origin is lost to history.'],['III','The War of Severance','Ancient fragments describe a conflict between mortals and their creators. The surviving accounts disagree.'],['IV','The Age of Inheritance','Kingdoms flourish among the remnants of a forgotten world.'],['V','The Second Timeline','A summoning, a fallen champion and an uncertain future.']].map(([n,t,d])=>'<article class="era"><p class="eyebrow">'+n+'</p><h3>'+t+'</h3><p>'+d+'</p></article>').join('')+'</div>',
aevaryn:()=>head('03 / Primordial authorities','The Aevaryn','Four ancient survivors, each walking a different path. Their true histories are not yet fully known.')+'<div class="grid">'+[['⚖','The Justice','Atheira','A wandering spearwoman who judges deeds rather than titles.','#61768750',1],['✿','The Love','Lysenne','A secluded guardian contemplating the nature of affection.','#899d7950',2],['☉','The Sun','Aurelion','A solitary guardian of a power no mortal has yet claimed.','#d8b36a50',3],['◈','The Vengeance','Vaereth','An ancient grievance given form.','#60418a60',4]].map(([g,t,n,d,c,i])=>'<article class="card authority" style="--glow:'+c+'"><span class="mark">'+g+'</span><p class="eyebrow">'+t+'</p><h2>'+n+'</h2><p>'+d+'</p><button data-person="'+i+'">View profile</button></article>').join('')+'</div>',
inscriptions:()=>head('04 / Ancient magic','The Fourfold Inscription','Power through conviction. Four permanent covenants, each bound to the soul and physically traced upon the body.')+'<div class="runes">'+['Right forearm','Left forearm','Sternum','Abdomen'].map((s,i)=>'<div class="rune"><span>'+['Ⅰ','Ⅱ','Ⅲ','Ⅳ'][i]+'</span><small>'+s+'</small><p>Uninscribed</p></div>').join('')+'</div><div class="grid">'+card('EXCHANGE','A meaningful cost','Every covenant requires an obligation, restriction or sacrifice.')+card('NARROWING','Greater weight, stricter relevance','A grand purpose grants more power only when its precise conditions are met.')+card('IRREVOCABILITY','Bound forever','A completed inscription glows, fades from sight and can never be removed. Attempted removal feels like tearing apart the soul.')+card('INTENT','No semantic loopholes','Guaranteed attacks, unrestricted power and disproportionate exchanges are rejected.')+'</div><section class="demo"><p class="eyebrow">Illustrative covenant / not a character creator</p><h2>Save the World</h2><p>Explore how one hypothetical inscription might scale with direct involvement in an existential threat. Values are examples, not fixed canon.</p><label for="scenario">Encounter</label><select id="scenario"><option value="0">Ordinary monster encounter</option><option value="30">Minor Reclamation operation</option><option value="100">Direct conflict with an active agent</option><option value="250">Prevent a major catastrophe</option><option value="600">Decisive battle against Vengeance</option><option value="1000">Extreme final confrontation</option></select><output id="boost" aria-live="polite">+0% power</output><div class="meter"><i style="width:0%"></i></div><p id="boost-note">The covenant remains dormant.</p></section>',
characters:()=>head('05 / People of Elyndra','Character archive','Meet the inhabitants of a world whose future is no longer written.')+'<div class="tools"><input id="search" type="search" placeholder="Search names or roles…" aria-label="Search characters"><select id="group" aria-label="Filter character group"><option value="">All characters</option>'+groups.map((g,i)=>'<option value="'+i+'">'+g+'</option>').join('')+'</select></div><p id="count" aria-live="polite"></p><div id="roster" class="grid character-grid"></div>',
reclamation:()=>head('06 / The approaching calamity','The Reclamation','Not a simple invasion. A campaign to dismantle the foundations of modern civilisation.')+'<div class="grid">'+card('SOVEREIGN','Vaereth','The Vengeance seeks to return Elyndra to an earlier state, regardless of the cost.')+card('FACTION','Covenant of Ash','A gathering of individuals with different grievances, ambitions and ideologies.')+card('UNCERTAIN FUTURE','History can diverge','Some who might become enemies may instead become allies. Others will pursue destruction regardless.')+'</div><div class="notice">The archive deliberately leaves unrevealed motives and future events to the story itself.</div>'
};

const FX=window.ElyndraFX,Lore=window.ElyndraLore;
let current='',pending='',routeToken=0,paused=false,traceTimer=0,profileTrigger=null;
const pref=matchMedia('(prefers-reduced-motion: reduce)');
function readStore(k){try{return localStorage.getItem(k)}catch{return null}}
function writeStore(k,v){try{localStorage.setItem(k,v)}catch{}}
function seen(){try{return sessionStorage.getItem('elyndra-intro-v2')}catch{return false}}
function motion(){return paused||pref.matches}
function updateMotion(){
 FX.setMotion(motion());$('#motion').textContent=motion()?'Motion off':'Motion on';$('#motion').setAttribute('aria-pressed',String(!motion()));$('#motion').title=pref.matches?'System reduced-motion preference enabled':'Toggle decorative motion';
 if(motion()&&pending){pending='';route(true)}
}
paused=readStore('elyndra-motion-v2')==='off';
let quality=readStore('elyndra-quality')||(matchMedia('(pointer:coarse)').matches?'balanced':'high');
if(!['high','balanced'].includes(quality))quality='high';
function applyQuality(){FX.setQuality(quality);$('#quality').textContent=quality==='high'?'FX high':'FX balanced';$('#quality').setAttribute('aria-pressed',String(quality==='high'));$('#quality').title='Switch between high and balanced rendering quality'}
$('#motion').addEventListener('click',()=>{paused=!paused;writeStore('elyndra-motion-v2',paused?'off':'on');updateMotion()});
$('#quality').addEventListener('click',()=>{quality=quality==='high'?'balanced':'high';writeStore('elyndra-quality',quality);applyQuality()});
pref.addEventListener('change',updateMotion);
const iconList=['✧','♜','◇','✦','◈','⊕','❖'];
function photoPath(p){return 'assets/characters/'+p[0].normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/-$/,'')+'.webp'}
function portrait(p,css){return '<span class="'+css+'" aria-hidden="true" style="--glow:'+p[3]+'88">'+iconList[p[2]]+'<img hidden loading="lazy" decoding="async" alt="" data-portrait="'+photoPath(p)+'"></span>'}
function loadPortraits(scope){scope.querySelectorAll('img[data-portrait]').forEach(img=>{img.addEventListener('load',()=>img.hidden=false,{once:true});img.addEventListener('error',()=>img.remove(),{once:true});img.src=img.dataset.portrait})}
function renderRoster(){
 const q=$('#search').value.trim().toLowerCase(),g=$('#group').value;
 const found=people.map((p,i)=>({p,i})).filter(({p,i})=>(g===''||p[2]===Number(g))&&(p.slice(0,2).join(' ')+' '+p[4]+' '+(Lore.records[i]||[]).slice(0,4).join(' ')).toLowerCase().includes(q));
 $('#count').textContent=found.length+' of '+people.length+' records';
 $('#roster').innerHTML=found.map(({p,i},j)=>'<button class="card character" data-person="'+i+'" style="--glow:'+p[3]+'88;--delay:'+Math.min(j,10)*30+'ms">'+portrait(p,'crest')+'<span><span class="record-no">RECORD '+String(i+1).padStart(2,'0')+'</span><strong>'+p[0]+'</strong><small>'+p[1]+'</small></span></button>').join('');
 if(!found.length)$('#roster').textContent='No matching records.';
 // Artwork can be enabled per record through assets/characters/manifest.js. No 404s for unillustrated records.
 loadAvailablePortraits($('#roster'));
}
function loadAvailablePortraits(scope){const a=window.ELYNDRA_PORTRAITS||[];scope.querySelectorAll('img[data-portrait]').forEach(img=>{if(!a.includes(img.dataset.portrait))img.remove()});loadPortraits(scope)}
function openProfile(i,trigger){
 const p=people[i],r=Lore.records[i];if(!p||!r)return;
 const dlg=$('#profile');profileTrigger=trigger;dlg.style.setProperty('--profile-accent',p[3]);dlg.style.setProperty('--profile-glow',p[3]+'45');
 $('#profile-body').innerHTML='<p class="eyebrow">ARCHIVE / '+String(i+1).padStart(2,'0')+' / '+groups[p[2]]+'</p><div class="profile-hero">'+portrait(p,'profile-crest')+'<div><h2 id="profile-title">'+p[0]+'</h2><p>'+p[1]+'</p><div class="profile-meta"><span>'+r[0]+'</span><span>'+r[1]+'</span></div></div></div><p>'+p[4]+'</p><section class="profile-section"><h3>Disposition & background</h3><p>'+r[3]+'</p></section><section class="profile-section"><h3>Abilities & specialisation</h3><p>'+r[2]+'</p></section><section class="profile-section"><h3>Visual identity</h3><p>'+r[4]+'</p><div class="profile-colors" aria-label="Character colour palette">'+r[5].map(c=>'<i title="'+c+'" style="background:'+c+'"></i>').join('')+'</div></section><p class="small-note" style="margin-top:1.5rem">Public archive entry. Unrevealed history and future events remain part of the story.</p>';
 loadAvailablePortraits(dlg);if(!dlg.open)dlg.showModal();
}
$('#profile').addEventListener('close',()=>{if(profileTrigger&&profileTrigger.isConnected)profileTrigger.focus({preventScroll:true});profileTrigger=null});
$('#profile').addEventListener('click',e=>{if(e.target===$('#profile')){const b=$('#profile').getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)$('#profile').close()}});
function initPage(){
 if(current==='characters'){$('#search').addEventListener('input',renderRoster);$('#group').addEventListener('change',renderRoster);renderRoster()}
 if(current==='inscriptions'){
  const scenario=$('#scenario');scenario.addEventListener('change',e=>{const n=Number(e.target.value);$('#boost').textContent='+'+n+'% power';$('.meter i').style.width=n/10+'%';$('#boost-note').textContent=n?'Illustrative output: '+(1+n/100)+'× unenhanced output. No guaranteed victory.':'The covenant remains dormant.'});
  $('#trace-button').addEventListener('click',()=>{clearTimeout(traceTimer);const seal=$('#trace-seal'),status=$('#trace-status'),button=$('#trace-button');if(!seal||!status)return;seal.dataset.stage='idle';void seal.offsetWidth;seal.dataset.stage='tracing';status.textContent='Inscribing…';button.disabled=true;traceTimer=setTimeout(()=>{if(!seal.isConnected)return;seal.dataset.stage='sealed';status.textContent='Bound to the soul — invisible';button.disabled=false;button.textContent='Replay demonstration'},motion()?0:1250)});
 }
}
function updateProgress(){$('.progress').style.width=(100*scrollY/Math.max(1,document.documentElement.scrollHeight-innerHeight))+'%'}
function route(instant=false){
 let key=location.hash.slice(1)||'home';if(key==='main'){$('#main').focus();return}if(!Object.prototype.hasOwnProperty.call(pages,key))key='home';
 if(key===current){if(pending){++routeToken;pending='';FX.clearCurtain()}return}
 if(key===pending&&!instant)return;
 const token=++routeToken;pending=key;
 const apply=()=>{if(token!==routeToken)return;clearTimeout(traceTimer);pending='';current=key;if($('#profile').open)$('#profile').close();document.body.dataset.page=key;
  $('#main').innerHTML='<div class="page">'+pages[key]()+Lore.extras[key]()+'</div>';
  document.querySelectorAll('nav a').forEach(a=>{if(a.hash==='#'+key)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  document.title=({'home':"I Killed the Summoned ‘Hero’",'world':'Elyndra','history':'Forgotten History','aevaryn':'The Aevaryn','inscriptions':'Aevric Inscriptions','characters':'Character Archive','reclamation':'The Reclamation'})[key]+' | Elyndra';
  window.scrollTo(0,0);updateProgress();initPage();FX.pageChanged(key);if(seen()&&!FX.isPlaying())$('#main').focus({preventScroll:true})
 };
 if(current&&!instant&&!motion())FX.transition(key,apply);else{FX.clearCurtain();apply()}
}
window.addEventListener('hashchange',()=>route());window.addEventListener('scroll',updateProgress,{passive:true});
document.addEventListener('click',e=>{const target=e.target.closest('[data-person]');if(target)openProfile(Number(target.dataset.person),target)});
$('#skip-intro').addEventListener('click',()=>FX.stopIntro());
$('#replay').addEventListener('click',()=>{if(motion()){ $('#replay-note').textContent='The prologue is disabled while reduced motion is enabled.';return }$('#replay-note').textContent='';FX.playIntro()});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&FX.isPlaying()){e.preventDefault();FX.stopIntro()}});
FX.init();applyQuality();updateMotion();route(true);if(!seen()&&!motion())FX.playIntro();
