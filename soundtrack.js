/* One persistent native audio element; no page navigation resets it. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),root=$('soundtrack'),audio=$('elyndra-audio'),panel=$('music-panel');
if(!root||!audio||!panel)return;
const key='elyndra-soundtrack-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
let volume=typeof saved.volume==='number'&&Number.isFinite(saved.volume)?Math.max(0,Math.min(1,saved.volume)):.30;
let loop=saved.loop!==false,loaded=false,desired=false,resumeAfterIntro=false,requestId=0,fadeFrame=0,seeking=false;
const time=$('music-seek'),vol=$('music-volume'),status=$('music-status'),intro=$('intro');
function remember(){try{localStorage.setItem(key,JSON.stringify({volume,loop}))}catch{}}
function message(s){status.textContent=s}
function paintRange(el){const pct=(Number(el.value)-Number(el.min))/(Number(el.max)-Number(el.min)||1)*100;el.style.setProperty('--music-fill',Math.max(0,Math.min(100,pct))+'%')}
function format(v){const n=Math.max(0,Math.floor(Number(v)||0));return Math.floor(n/60)+':'+String(n%60).padStart(2,'0')}
function position(){
 const d=audio.duration,t=audio.currentTime;
 if(Number.isFinite(d)&&d>0){time.max=String(d);time.disabled=false;$('music-duration').textContent=format(Math.round(d))}
 if(!seeking){time.value=String(t||0);paintRange(time)}
 $('music-elapsed').textContent=format(t)
}
function state(){
 const playing=!audio.paused&&!audio.ended;
 root.dataset.playing=String(playing);
 for(const id of ['music-toggle','music-panel-play']){$(id).setAttribute('aria-label',playing?'Pause soundtrack':'Play soundtrack');$(id).title=playing?'Pause soundtrack':'Play soundtrack'}
}
function setOpen(open,focus=false){
 root.dataset.open=String(open);panel.hidden=!open;$('music-expand').setAttribute('aria-expanded',String(open));
 if(!open&&focus)$('music-expand').focus({preventScroll:true});
}
function cancelFade(){cancelAnimationFrame(fadeFrame);fadeFrame=0}
function fadeIn(){
 cancelFade();const from=audio.volume,begin=performance.now();
 const tick=t=>{const f=Math.min(1,(t-begin)/650);audio.volume=Math.max(0,Math.min(1,from+(volume-from)*f));if(f<1&&!audio.paused)fadeFrame=requestAnimationFrame(tick);else fadeFrame=0};
 fadeFrame=requestAnimationFrame(tick);
}
function prepare(){if(loaded&&!audio.error)return;audio.src=audio.dataset.src;audio.load();loaded=true}
async function play(){
 if(intro&&!intro.hidden){resumeAfterIntro=true;return}
 const id=++requestId;desired=true;prepare();cancelFade();
 audio.volume=0;message('Loading soundtrack…');
 try{
  await audio.play();
  if(id!==requestId||!desired){if(!desired)audio.pause();return}
  fadeIn();message('Now playing');state();
 }catch(e){
  if(id!==requestId)return;desired=false;audio.volume=volume;state();
  if(audio.error||e.name==='NotSupportedError'){message('Track unavailable. Audio file must be added to the site.');setOpen(true)}
  else message('Press play to start the soundtrack.');
 }
}
function pause(){++requestId;desired=false;cancelFade();audio.pause();audio.volume=volume;message('Paused');state()}
function toggle(){if(desired||!audio.paused)pause();else play()}
audio.volume=volume;audio.loop=loop;vol.value=String(Math.round(volume*100));$('music-volume-value').textContent=vol.value+'%';$('music-loop').setAttribute('aria-pressed',String(loop));paintRange(vol);paintRange(time);state();
$('music-toggle').addEventListener('click',toggle);$('music-panel-play').addEventListener('click',toggle);
$('music-expand').addEventListener('click',()=>setOpen(panel.hidden));
$('music-close').addEventListener('click',()=>setOpen(false,true));
$('music-loop').addEventListener('click',()=>{loop=!loop;audio.loop=loop;$('music-loop').setAttribute('aria-pressed',String(loop));remember()});
$('music-restart').addEventListener('click',()=>{if(loaded&&Number.isFinite(audio.duration)){audio.currentTime=0;position()}});
vol.addEventListener('input',()=>{volume=Math.max(0,Math.min(1,Number(vol.value)/100));cancelFade();audio.volume=volume;$('music-volume-value').textContent=vol.value+'%';paintRange(vol);remember()});
time.addEventListener('input',()=>{seeking=true;paintRange(time);$('music-elapsed').textContent=format(time.value)});
time.addEventListener('change',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.max(0,Math.min(audio.duration,Number(time.value)));seeking=false;position()});
audio.addEventListener('loadedmetadata',position);audio.addEventListener('durationchange',position);audio.addEventListener('timeupdate',position);
audio.addEventListener('play',state);audio.addEventListener('pause',state);
audio.addEventListener('ended',()=>{desired=false;state();message('Track ended')});
audio.addEventListener('error',()=>{if(!loaded)return;desired=false;cancelFade();state();message('Track unavailable. Audio file must be added to the site.');if(!intro||intro.hidden)setOpen(true)});
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!root.contains(e.target))setOpen(false)},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){setOpen(false,true);e.preventDefault()}});
window.addEventListener('hashchange',()=>setOpen(false));
if(intro){
 const obs=new MutationObserver(()=>{
  if(!intro.hidden){
   resumeAfterIntro=desired||!audio.paused;setOpen(false);if(resumeAfterIntro)pause()
  }else if(resumeAfterIntro){resumeAfterIntro=false;play()}
 });
 obs.observe(intro,{attributes:true,attributeFilter:['hidden']})
}
// First visit remains silent until an explicit user gesture. No background
// download occurs before Play. The browser's native loop is not crossfaded.
})();