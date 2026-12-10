/* Elyndra: temporal regression and lens impact.
   Dedicated WebGL compositor, perspective particles and analytic wet-surface shading.
   Non-graphic environmental effect; no depiction of injury. No dependencies. */
window.ElyndraRegression=(()=>{
'use strict';
const TIMING=Object.freeze({still:2100,rewind:6200,impact:8300,rebirth:11000,end:11800});
const quadVS='attribute vec2 aPosition; varying vec2 vUV; void main(){vUV=aPosition*.5+.5;gl_Position=vec4(aPosition,0.0,1.0);}';
const compositeFS=String.raw`
precision highp float;
varying vec2 vUV;
uniform sampler2D uNow;
uniform sampler2D uPast;
uniform vec2 uResolution;
uniform float uPhase;
uniform float uProgress;
uniform float uClock;
uniform float uQuality;
uniform vec2 uSourceCrop;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);vec2 s=f*f*(3.0-2.0*f);return mix(mix(h(i),h(i+vec2(1,0)),s.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),s.x),s.y);}
float fbm(vec2 p){float f=0.0,a=.5;for(int i=0;i<4;i++){f+=a*n(p);p=mat2(.8,-.6,.6,.8)*p*2.05+7.3;a*=.5;}return f;}
vec3 sampleScene(vec2 uv){vec2 p=clamp((uv-.5)*uSourceCrop+.5,vec2(.002),vec2(.998));return texture2D(uNow,p).rgb;}
vec3 oldScene(vec2 uv){return texture2D(uPast,clamp((uv-.5)*uSourceCrop+.5,vec2(.002),vec2(.998))).rgb;}
void main(){
 vec2 uv=vUV,center=vec2(.5,.54),aspect=vec2(uResolution.x/uResolution.y,1.0),p=(uv-center)*aspect;
 float r=length(p),ang=atan(p.y,p.x),f=clamp(uProgress,0.0,1.0);
 vec3 c=sampleScene(uv);
 if(uPhase<1.5){
  // Film-like camera pull into a collapsing timeline. A continuous lens warp
  // overlays the real cathedral dolly rather than replacing it with rings.
  float accel=pow(f,2.3),strength=smoothstep(.03,.37,f);
  float aperture=max(.085,1.0-.89*accel),twist=-.22*strength*(1.0-smoothstep(.75,1.0,f));
  float theta=ang+twist*(1.0/(r+.28));
  vec2 curved=vec2(cos(theta),sin(theta))*r*aperture;
  float wave=sin(r*33.0-f*18.0+fbm(p*5.0)*2.0)*.008*strength;
  vec2 dir=p/max(r,.0001);vec2 warp=center+(curved+dir*wave)/aspect;
  float shutter=(.004+.055*accel)*strength;
  vec3 blur=vec3(0.0);float weight=0.0;
  for(int i=0;i<8;i++){
   if(uQuality<.5&&i>4)break;
   float z=float(i)/7.0,w=1.0-z*.48;vec2 tap=warp-dir*shutter*z/aspect;
   blur+=sampleScene(tap)*w;weight+=w;
  }
  c=blur/max(weight,.01);
  float echo=strength*(1.0-f)*.45;
  vec2 back=center+(p*(aperture+.08)+dir*.013*sin(r*26.0-f*22.0))/aspect;
  c=mix(c,oldScene(back),echo);
  // Subtle wavelength separation, strongest only near the temporal fold.
  float ca=.0025*strength*(.25+r);
  c.r=mix(c.r,sampleScene(warp+dir*ca/aspect).r,strength*.66);
  c.b=mix(c.b,sampleScene(warp-dir*ca/aspect).b,strength*.66);
  float inv=1.0/max(r,.034),depth=inv*.73+f*6.2;
  vec2 field=vec2(ang*2.1,depth*1.12);
  float cloud=fbm(field+vec2(f*.7,-f*1.4));
  float threads=pow(max(0.0,sin(ang*13.0+cloud*4.2+depth*.35)),10.0);
  float wisps=smoothstep(.41,.79,cloud)*(.25+.75*threads);
  float inner=exp(-r*4.1),edge=1.0-smoothstep(.72,1.45,r);
  vec3 mist=mix(vec3(.11,.075,.22),vec3(.61,.46,.29),smoothstep(.26,.80,cloud));
  c=mix(c,vec3(dot(c,vec3(.299,.587,.114)))*vec3(.86,.91,1.08),strength*.58);
  c=mix(c,c*.24+mist*wisps*.54+vec3(.36,.27,.44)*inner*.28,smoothstep(.38,.98,f)*.76);
  c+=mist*wisps*strength*edge*.22;
  // An uneven, travelling refraction front (not a flat circular UI graphic).
  float front=.17+f*.72;float ring=exp(-pow((r-front+cloud*.045)*25.0,2.0));
  c+=vec3(.45,.31,.66)*ring*strength*(1.0-f)*.18;
  c+=vec3(.85,.63,.39)*exp(-r*r*90.0)*pow(f,4.0)*.15;
 }else{
  // Re-entry: abrupt focal recovery, brief exposure change, darkened cathedral.
  float settle=1.0-exp(-f*8.0);
  vec2 kick=vec2(.019,-.010)*exp(-f*22.0)*sin(f*43.0);
  vec2 lens=center+p*(1.0-.09*exp(-f*8.0))/aspect+kick;
  c=sampleScene(lens);
  c=mix(c,vec3(dot(c,vec3(.299,.587,.114)))*vec3(.88,.80,.86),.24);
  c*=mix(.67,.81,settle);
  c=mix(c,vec3(.058,.024,.038),smoothstep(.42,1.0,f)*.83);
 }
 float vig=1.0-.30*smoothstep(.16,1.06,r);
 float grain=(h(gl_FragCoord.xy+floor(uClock*23.0))-.5)*.012;
 gl_FragColor=vec4(clamp(c*vig+grain,0.0,1.0),1.0);
}
`;
const particleVS=String.raw`
precision highp float;
attribute vec2 aCorner;
attribute vec3 aCenter;
attribute vec4 aShape;
attribute vec4 aData;
uniform vec2 uResolution;
varying vec2 vLocal;
varying vec4 vData;
varying vec2 vUV;
varying float vAngle;
void main(){
 float z=max(aCenter.z,.17),aspect=uResolution.x/uResolution.y;
 vec2 center=vec2(aCenter.x/aspect,aCenter.y)*1.60/z;
 float radius=aShape.x*1.60/z,angle=aShape.z;
 vec2 q=aCorner*vec2(radius*aShape.y,radius);
 vec2 rot=vec2(q.x*cos(angle)-q.y*sin(angle),q.x*sin(angle)+q.y*cos(angle));
 vec2 p=center+vec2(rot.x/aspect,rot.y);
 gl_Position=vec4(p,0.0,1.0);
 vUV=p*.5+.5;vLocal=aCorner;vData=aData;vAngle=angle;
}
`;
const particleFS=String.raw`
precision highp float;
uniform sampler2D uNow;
uniform vec2 uSourceCrop;
varying vec2 vLocal;
varying vec4 vData;
varying vec2 vUV;
varying float vAngle;
void main(){
 vec2 p=vLocal;float seed=vData.x,alpha=vData.y,kind=vData.z,blur=vData.w;
 float th=atan(p.y,p.x),rad=length(p);
 if(kind<.5){
  // Inward-travelling temporal motes: a soft core and photographic falloff.
  float halo=exp(-dot(p,p)*3.7),core=exp(-dot(p,p)*17.0);
  vec3 c=mix(vec3(.44,.48,.75),vec3(1.0,.83,.55),fract(seed*5.9));
  gl_FragColor=vec4(c*(.58+.42*core),alpha*(halo*.46+core*.45));return;
 }
 // Crisp illustrated splatter silhouettes. Geometry supplies perspective
 // and trajectory; fragment contours supply pointed tips and broken edges.
 float q=0.0;
 vec2 shapeP=p;
 if(kind>3.5){
   // Long, thin irregular streak, sharp at either end.
   float x=p.x;
   float profile=pow(max(0.0,1.0-abs(x)),.85);
   float taper=.035+profile*(.19+.08*sin(x*9.0+seed*5.0));
   float bend=.048*sin(x*6.0+seed*8.0)*profile;
   q=max(abs(x)*1.045,abs(p.y-bend)/max(.018,taper));
   shapeP=vec2(x,(p.y-bend)/max(.018,taper));
 }else if(kind>2.5){
   // Compact, uneven core with long needle-like spokes, not a round puddle.
   float a=th+seed*3.1;
   float core=.22+.055*sin(a*3.0)+.038*sin(a*11.0+.4);
   float spikes=.49*pow(max(0.0,cos(a*5.0+.9)),18.0)
              +.30*pow(max(0.0,cos(a*9.0+2.4)),25.0)
              +.17*pow(max(0.0,cos(a*13.0-1.4)),33.0);
   float outline=clamp(core+spikes,.12,.96);
   q=rad/outline;
   shapeP=p/max(.20,outline);
 }else{
   // Irregular miniature flecks rather than glossy, inflated spheres.
   float wav=.075*sin(th*5.0+seed*21.0)+.052*cos(th*9.0-seed*18.0);
   float tip=.16*pow(max(0.0,cos(th+seed*.9)),10.0);
   if(kind>1.5)wav+=.065*sin(th*7.0+seed*8.0);
   q=rad/max(.31,.68+wav+tip);
 }
 // Only a tiny anti-aliasing band; the outline remains crisp at high quality.
 float edge=1.0-smoothstep(.965,1.018+blur*.035,q);
 if(edge<.002)discard;
 float nz=sqrt(max(0.0,1.0-q*q)),thickness=clamp(nz,.08,1.0);
 vec3 normal=normalize(vec3(shapeP*.8,nz));
 vec2 rotated=vec2(normal.x*cos(vAngle)-normal.y*sin(vAngle),normal.x*sin(vAngle)+normal.y*cos(vAngle));
 normal=normalize(vec3(rotated,normal.z));
 vec3 l=normalize(vec3(-.48,.72,.69)),halfway=normalize(l+vec3(0,0,1));
 float diffuse=max(dot(normal,l),0.0);
 float spec=pow(max(dot(normal,halfway),0.0),92.0);
 vec3 through=texture2D(uNow,clamp((vUV+rotated*.004-.5)*uSourceCrop+.5,vec2(.002),vec2(.998))).rgb;
 // Thin dark red film, subtle illumination, no broad glossy highlight.
 vec3 c=mix(vec3(.105,.006,.017),vec3(.32,.032,.052),diffuse*.68);
 c+=through*vec3(.095,.013,.018)*(1.0-thickness);
 c+=vec3(.35,.16,.12)*spec*.16;
 gl_FragColor=vec4(clamp(c,0.0,1.0),alpha*edge*mix(.89,.99,thickness));
}
`;
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
function rng(seed){let x=seed>>>0;return()=>{x=(Math.imul(x,1664525)+1013904223)>>>0;return x/4294967296}}
let gl,canvas,composite,particle,quad,buffer,nowTex,pastTex,active=false,ready=false,quality='high',lastCapture=-Infinity,hasSource=false,captured=false,history=false,fallbackImage=null,motes=[],drops=[],lens=[],lastPhase='',lastFrame=-Infinity,sourceCanvas=null;
let dims=[0,0];
function program(v,f,attrs,unis){
 function shader(type,source){const sh=gl.createShader(type);gl.shaderSource(sh,source);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(sh)||'shader compile');return sh}
 const vs=shader(gl.VERTEX_SHADER,v),fs=shader(gl.FRAGMENT_SHADER,f),p=gl.createProgram();gl.attachShader(p,vs);gl.attachShader(p,fs);gl.linkProgram(p);gl.deleteShader(vs);gl.deleteShader(fs);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'link');
 return {p,a:Object.fromEntries(attrs.map(x=>[x,gl.getAttribLocation(p,x)])),u:Object.fromEntries(unis.map(x=>[x,gl.getUniformLocation(p,x)]))}
}
function texture(){const t=gl.createTexture();gl.bindTexture(gl.TEXTURE_2D,t);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,gl.LINEAR);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_S,gl.CLAMP_TO_EDGE);gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_WRAP_T,gl.CLAMP_TO_EDGE);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,1,1,0,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array([17,12,23,255]));return t}
function fallback(){ready=false;active=false;if(canvas){canvas.hidden=true;canvas.dataset.active='false'}const el=document.getElementById('intro');if(el)delete el.dataset.regressionRenderer}
function init(){
 if(canvas)return ready;
 canvas=document.getElementById('regression-fx');if(!canvas)return false;
 try{
  gl=canvas.getContext('webgl',{alpha:false,premultipliedAlpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:true,powerPreference:'high-performance'});if(!gl)return false;
  composite=program(quadVS,compositeFS,['aPosition'],['uNow','uPast','uResolution','uPhase','uProgress','uClock','uQuality','uSourceCrop']);
  particle=program(particleVS,particleFS,['aCorner','aCenter','aShape','aData'],['uResolution','uNow','uSourceCrop']);
  quad=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);buffer=gl.createBuffer();nowTex=texture();pastTex=texture();
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
  ready=true;return true;
 }catch(e){console.warn('Elyndra regression: GPU effects unavailable, using fallback.',e);fallback();return false}
}
function createParticles(){
 const r=rng(129734);motes=[];drops=[];lens=[];
 for(let i=0;i<900;i++){const a=r()*Math.PI*2,rad=.25+Math.sqrt(r())*2.85;motes.push({x:Math.cos(a)*rad,y:Math.sin(a)*rad*.78,z:.35+r()*11.7,seed:r(),size:.006+Math.pow(r(),3)*.045})}
 // A single, brief, asymmetric film-effect cue, not a radial burst.
 // Small beads travel in one coherent diagonal direction. A few projected
 // intersections form a compact wet mark; no full-screen red wash.
 for(let i=0;i<360;i++){
  const primary=i===0,secondary=i===1,contactCue=i<28||i%12===0;
  const along=r(),across=(r()+r()+r()-1.5)*.48;
  const radius=primary?.021:secondary?.014:.003+Math.pow(r(),3.9)*.013;
  const x=.58+(r()-.5)*.09,y=-.11+(r()-.5)*.09,z=2.85+r()*.42;
  let vx=-1.35-along*2.45+across,vy=.48+along*1.5+across*2.0,vz=-(1.4+r()*4.0),drag=1.2+r()*.65;
  // One compact emission envelope, with a short delayed scatter tail.
  const delay=.018+Math.pow(r(),2.5)*.105+(i%7===0?.055:0);
  let contact=Infinity;
  if(contactCue){
   const k=primary?.34:secondary?.57:Math.pow(r(),.85);
   const j=primary?0:(r()+r()-1)*.31;
   const hitX=.64*(.49-k*.76+j),hitY=.64*(-.12+k*.35+j*.7);
   vz=-(7.1+r()*2.0);drag=.8+r()*.35;
   const path=(z-.64)/(-vz),arg=1-drag*path;
   if(arg>.05){
    contact=-Math.log(arg)/drag;
    vx=(hitX-x)/path;vy=(hitY-y+2.9*contact*contact)/path;
    if(lens.length<34){
     const streak=secondary||i%3===0;
     const size=primary?.108:streak?(.016+r()*.021):Math.min(.013,Math.max(.0025,radius*.72/.64));
     lens.push({x:hitX/.64,y:hitY/.64,size,angle:2.70+(r()-.5)*(streak?.78:.42),stretch:primary?1.75:streak?3.5+r()*2.7:1.25+r()*.95,seed:r(),delay:delay+contact,slide:.001+r()*.004,shape:primary?3:streak?4:2});
    }
   }
  }
  drops.push({x,y,z,vx,vy,vz,delay,size:radius,seed:r(),drag,contact})
 }

}
function begin(q){
 quality=q;lastCapture=-Infinity;lastFrame=-Infinity;hasSource=captured=history=false;sourceCanvas=null;lastPhase='';dims=[0,0];createParticles();
 if(!init())return;
 active=true;canvas.hidden=true;canvas.dataset.active='false';
 const svg=document.querySelector('#intro-scene>svg');fallbackImage=null;
 if(svg){try{const clone=svg.cloneNode(true);clone.setAttribute('width','1600');clone.setAttribute('height','900');const img=new Image();img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(new XMLSerializer().serializeToString(clone));fallbackImage=img}catch{}}
}
function stop(){active=false;lastPhase='';if(canvas){canvas.hidden=true;canvas.dataset.active='false'}const el=document.getElementById('intro');if(el)delete el.dataset.regressionRenderer}
function source(){
 const candidate=document.querySelector('#intro-scene .atmosphere-render');
 if(candidate&&!candidate.hidden&&candidate.width>1&&candidate.height>1)return candidate;
 if(fallbackImage&&fallbackImage.complete&&fallbackImage.naturalWidth)return fallbackImage;
 return null
}
function capture(t,phase){
 if(phase==='impact'&&lastPhase==='impact'&&hasSource)return;
 const src=source();if(!src||t-lastCapture<(quality==='high'?70:120)&&hasSource)return;
 // Retain a preceding frame for the optical time echo. Upload only at a capped cadence.
 try{
  gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL,true);
  if(captured){const tmp=pastTex;pastTex=nowTex;nowTex=tmp;history=true}
  gl.bindTexture(gl.TEXTURE_2D,nowTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src);
  if(!history){gl.bindTexture(gl.TEXTURE_2D,pastTex);gl.texImage2D(gl.TEXTURE_2D,0,gl.RGBA,gl.RGBA,gl.UNSIGNED_BYTE,src)}
  hasSource=true;captured=true;sourceCanvas=src;lastCapture=t
 }catch(e){if(!hasSource)fallback()}
}
function resize(){
 const w=Math.max(1,canvas.clientWidth||innerWidth),h=Math.max(1,canvas.clientHeight||innerHeight);
 const budget=quality==='high'?2600000:680000,scale=Math.min(devicePixelRatio||1,quality==='high'?1.6:1.0,Math.sqrt(budget/(w*h)));
 const x=Math.max(2,Math.round(w*scale)),y=Math.max(2,Math.round(h*scale));
 if(x!==dims[0]||y!==dims[1]){canvas.width=x;canvas.height=y;gl.viewport(0,0,x,y);dims=[x,y]}
}
function sourceCrop(){const sw=sourceCanvas?.naturalWidth||sourceCanvas?.width||dims[0],sh=sourceCanvas?.naturalHeight||sourceCanvas?.height||dims[1],src=sw/Math.max(1,sh),dst=dims[0]/Math.max(1,dims[1]);return dst>src?[1,src/dst]:[dst/src,1]}
function bindTex(t,unit){gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,t)}
function background(phase,f,t){
 gl.disable(gl.BLEND);gl.useProgram(composite.p);gl.bindBuffer(gl.ARRAY_BUFFER,quad);gl.enableVertexAttribArray(composite.a.aPosition);gl.vertexAttribPointer(composite.a.aPosition,2,gl.FLOAT,false,0,0);
 bindTex(nowTex,0);bindTex(pastTex,1);gl.uniform1i(composite.u.uNow,0);gl.uniform1i(composite.u.uPast,1);
 gl.uniform2f(composite.u.uResolution,dims[0],dims[1]);gl.uniform2f(composite.u.uSourceCrop,...sourceCrop());gl.uniform1f(composite.u.uPhase,phase==='rewind'?1:2);gl.uniform1f(composite.u.uProgress,f);gl.uniform1f(composite.u.uClock,t*.001);gl.uniform1f(composite.u.uQuality,quality==='high'?1:0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(composite.a.aPosition)
}
function geometry(phase,f,age){
 const list=[],count=quality==='high'?1:.46;
 if(phase==='rewind'){
  const speed=.3+Math.pow(f,2.6)*14.0,depth=f*speed,fade=Math.sin(Math.PI*clamp(f*.94+.03,0,1))*.55+.22;
  for(let i=0;i<Math.floor(motes.length*count);i++){
   const p=motes[i],z=((p.z+depth)%12)+.28,spin=-f*.34/(.4+z*.15),cs=Math.cos(spin),sn=Math.sin(spin);
   const x=p.x*cs-p.y*sn,y=p.x*sn+p.y*cs;
   // Positive z flow makes light and dust contract away from the viewer.
   const r=p.size*(.7+f*.65),stretch=1.2+speed*1.0/(z+.32);
   if(z<.42||Math.abs(x)*1.6/z>3.2||Math.abs(y)*1.6/z>1.8)continue;
   list.push({x,y,z,r,stretch,angle:Math.atan2(y,x),seed:p.seed,alpha:fade*(.35+.58*p.seed),kind:0,blur:0})
  }
 }else{
  for(let i=0;i<Math.floor(drops.length*count);i++){
   const p=drops[i],a=age-p.delay;if(a<0)continue;
   const d=(1-Math.exp(-p.drag*a))/p.drag,z=p.z+p.vz*d;
   if(z<.36||a>1.38||a>=p.contact)continue;
   const x=p.x+p.vx*d,y=p.y+p.vy*d-2.9*a*a;
   if(Math.abs(x)*1.6/z>3.4||Math.abs(y)*1.6/z>2.4)continue;
   const speed=Math.hypot(p.vx,p.vy,p.vz)*Math.exp(-p.drag*a),stretch=1.0+Math.min(4.2,speed*.35/(z*.32+.65));
   list.push({x,y,z,r:p.size,stretch,angle:Math.atan2(p.vy-5.8*a,p.vx),seed:p.seed,alpha:Math.min(1,a*65)*(1-clamp((a-.85)/.53,0,1)),kind:p.seed>.62?5:1,blur:0})
  }
  for(let i=0;i<Math.floor(lens.length*(quality==='high'?1:.7));i++){
   const p=lens[i],a=age-p.delay;if(a<0)continue;
   const grow=1-Math.exp(-a*85),y=p.y-p.slide*a*a;
   list.push({x:p.x,y,z:1.0,r:p.size*(.48+.02*grow),stretch:p.stretch,angle:p.angle,seed:p.seed,alpha:grow*(1-.12*clamp((a-1.1)/.6,0,1)),kind:p.shape||2,blur:.06})
  }
 }
 const onLens=p=>p.kind>=2&&p.kind<5;
 list.sort((a,b)=>onLens(a)!==onLens(b)?(onLens(a)?1:-1):b.z-a.z);
 return list
}
const corners=[-1,-1,1,-1,-1,1,-1,1,1,-1,1,1];
function renderParticles(list){
 if(!list.length)return;
 const data=new Float32Array(list.length*6*13);let k=0;
 for(const p of list)for(let j=0;j<6;j++){
  data[k++]=corners[j*2];data[k++]=corners[j*2+1];data[k++]=p.x;data[k++]=p.y;data[k++]=p.z;
  data[k++]=p.r;data[k++]=p.stretch;data[k++]=p.angle;data[k++]=0;
  data[k++]=p.seed;data[k++]=p.alpha;data[k++]=p.kind;data[k++]=p.blur
 }
 gl.useProgram(particle.p);gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,data,gl.DYNAMIC_DRAW);
 for(const [name,size,offset] of [['aCorner',2,0],['aCenter',3,2],['aShape',4,5],['aData',4,9]]){const l=particle.a[name];gl.enableVertexAttribArray(l);gl.vertexAttribPointer(l,size,gl.FLOAT,false,52,offset*4)}
 gl.uniform2f(particle.u.uResolution,dims[0],dims[1]);gl.uniform2f(particle.u.uSourceCrop,...sourceCrop());bindTex(nowTex,0);gl.uniform1i(particle.u.uNow,0);
 gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.drawArrays(gl.TRIANGLES,0,list.length*6);gl.disable(gl.BLEND);
 for(const k of Object.keys(particle.a))gl.disableVertexAttribArray(particle.a[k])
}
function tick(t,elapsed,phase,q){
 if(!active||!ready||document.hidden)return false;quality=q;
 try{
  if(phase==='still'){capture(t,phase);lastPhase=phase;return false}
  if(phase!=='rewind'&&phase!=='impact'){
   canvas.dataset.active='false';lastPhase=phase;return true
  }
  capture(t,phase);if(!hasSource)return false;
  if(quality==='balanced'&&t-lastFrame<31&&lastPhase===phase)return true;
  const start=phase==='rewind'?TIMING.still:TIMING.rewind,end=phase==='rewind'?TIMING.rewind:TIMING.impact;
  const f=clamp((elapsed-start)/(end-start),0,1),age=(elapsed-start)*.001;
  resize();background(phase,f,t);renderParticles(geometry(phase,f,age));
  if(gl.isContextLost()){fallback();return false}
  canvas.hidden=false;canvas.dataset.active='true';document.getElementById('intro').dataset.regressionRenderer='gpu';lastFrame=t;lastPhase=phase;return true
 }catch(e){console.warn('Elyndra regression: reverting to original effect.',e);fallback();return false}
}
return {TIMING,begin,stop,tick,available:()=>ready&&active};
})();