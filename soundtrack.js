/* One persistent native audio element; no page navigation resets it. */
(()=>{
'use strict';
const $=id=>document.getElementById(id),root=$('soundtrack'),audio=$('elyndra-audio'),panel=$('music-panel');
if(!root||!audio||!panel)return;
const key='elyndra-soundtrack-v1';
let saved={};try{saved=JSON.parse(localStorage.getItem(key)||'{}')||{}}catch{}
let volume=typeof saved.volume==='number'&&Number.isFinite(saved.volume)?Math.max(0,Math.min(1,saved.volume)):.30;
let loop=saved.loop!==false,loaded=audio.hasAttribute('src'),desired=true,waitingGesture=false,pending=false,gestureAttempt=false,requestId=0,seeking=false;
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
 for(const id of ['music-toggle','music-panel-play','intro-music-toggle']){const el=$(id);if(el){el.setAttribute('aria-label',playing?'Pause soundtrack':'Play soundtrack');el.title=playing?'Pause soundtrack':'Play soundtrack'}}
 const label=$('intro-music-label');if(label)label.textContent=playing?'Music on':waitingGesture?'Enable sound':pending?'Loading music…':'Music off';
 root.dataset.blocked=String(waitingGesture);
}
function setOpen(open,focus=false){
 root.dataset.open=String(open);panel.hidden=!open;$('music-expand').setAttribute('aria-expanded',String(open));
 if(!open&&focus)$('music-expand').focus({preventScroll:true});
}
function prepare(){if(loaded&&!audio.error)return;audio.src=audio.dataset.src;audio.load();loaded=true}
async function play(fromGesture=false){
 if(pending&&(!fromGesture||gestureAttempt))return;
 const id=++requestId;desired=true;pending=true;waitingGesture=false;gestureAttempt=fromGesture;
 prepare();audio.volume=volume;message('Starting soundtrack…');state();
 try{
  // Request audible playback directly. Never use a muted autoplay workaround.
  await audio.play();
  if(id!==requestId){if(!desired)audio.pause();return}
  pending=false;gestureAttempt=false;waitingGesture=false;
  if(!desired){audio.pause();return}
  message('Now playing');state();
 }catch(e){
  if(id!==requestId)return;
  pending=false;gestureAttempt=false;
  if(audio.error||e.name==='NotSupportedError'){desired=false;waitingGesture=false;message('Track unavailable.');}
  else if(e.name==='NotAllowedError'){waitingGesture=true;message('Click or tap anywhere to enable sound.')}
  else{waitingGesture=false;desired=false;message('Press play to retry the soundtrack.')}
  state();
 }
}
function pause(){++requestId;desired=false;pending=false;waitingGesture=false;gestureAttempt=false;audio.pause();message('Paused');state()}
function toggle(){if(!audio.paused)pause();else play(true)}
audio.volume=volume;audio.loop=loop;vol.value=String(Math.round(volume*100));$('music-volume-value').textContent=vol.value+'%';$('music-loop').setAttribute('aria-pressed',String(loop));paintRange(vol);paintRange(time);state();
$('music-toggle').addEventListener('click',toggle);$('music-panel-play').addEventListener('click',toggle);$('intro-music-toggle')?.addEventListener('click',toggle);
$('music-expand').addEventListener('click',()=>setOpen(panel.hidden));
$('music-close').addEventListener('click',()=>setOpen(false,true));
$('music-loop').addEventListener('click',()=>{loop=!loop;audio.loop=loop;$('music-loop').setAttribute('aria-pressed',String(loop));remember()});
$('music-restart').addEventListener('click',()=>{if(loaded&&Number.isFinite(audio.duration)){audio.currentTime=0;position()}});
vol.addEventListener('input',()=>{volume=Math.max(0,Math.min(1,Number(vol.value)/100));audio.volume=volume;$('music-volume-value').textContent=vol.value+'%';paintRange(vol);remember()});
time.addEventListener('input',()=>{seeking=true;paintRange(time);$('music-elapsed').textContent=format(time.value)});
time.addEventListener('change',()=>{if(Number.isFinite(audio.duration))audio.currentTime=Math.max(0,Math.min(audio.duration,Number(time.value)));seeking=false;position()});
audio.addEventListener('loadedmetadata',position);audio.addEventListener('durationchange',position);audio.addEventListener('timeupdate',position);
audio.addEventListener('play',state);audio.addEventListener('pause',state);
audio.addEventListener('ended',()=>{desired=false;pending=false;waitingGesture=false;state();message('Track ended')});
audio.addEventListener('error',()=>{if(!loaded)return;++requestId;desired=false;pending=false;waitingGesture=false;gestureAttempt=false;state();message('Track unavailable.')});
document.addEventListener('pointerdown',e=>{if(!panel.hidden&&!root.contains(e.target))setOpen(false)},{passive:true});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!panel.hidden){setOpen(false,true);e.preventDefault()}});
window.addEventListener('hashchange',()=>setOpen(false));
if(intro){
 const obs=new MutationObserver(()=>{if(!intro.hidden)setOpen(false)});
 obs.observe(intro,{attributes:true,attributeFilter:['hidden']})
}
// Browser autoplay policies may require a trusted gesture. Retry in that
// gesture, including during the prologue, without interrupting navigation.
// Music controls are excluded so the same event cannot start then pause.
function unlock(e){
 if(e.isTrusted===false||!desired||!audio.paused||(!waitingGesture&&!pending))return;
 if(e.target?.closest?.('#music-toggle,#music-panel-play,#intro-music-toggle'))return;
 if(e.type==='keydown'&&(e.repeat||['Shift','Alt','Control','Meta','Tab'].includes(e.key)))return;
 play(true);
}
document.addEventListener('click',unlock,true);
document.addEventListener('pointerup',unlock,{capture:true,passive:true});
document.addEventListener('keydown',unlock,true);
// Start before the cinematic initialises its GPU renderers. The native
// element stays mounted and plays throughout the prologue and page changes.
play();
})();