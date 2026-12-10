/* Elyndra atmospheric renderer — original WebGL ray-marched environments.
   No third-party images or libraries. Previous SVG scenery remains as fallback. */
window.ElyndraAtmosphere=(()=>{
'use strict';
const vertex='attribute vec2 aPosition; void main(){gl_Position=vec4(aPosition,0.0,1.0);}';
const fragment=String.raw`
precision highp float;
uniform vec2 uResolution;
uniform vec2 uPointer;
uniform float uTime;
uniform float uScene;
uniform float uTravel;
uniform float uQuality;
#define PI 3.14159265359
float hash(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453123);}
float noise(vec2 p){vec2 i=floor(p),f=fract(p);vec2 u=f*f*(3.0-2.0*f);return mix(mix(hash(i),hash(i+vec2(1,0)),u.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),u.x),u.y);}
float fbm(vec2 p){float v=0.0,a=.5;mat2 m=mat2(.8,-.6,.6,.8);for(int i=0;i<4;i++){v+=a*noise(p);p=m*p*2.07+3.7;a*=.5;}return v;}
float box(vec3 p,vec3 b){vec3 q=abs(p)-b;return length(max(q,0.0))+min(max(q.x,max(q.y,q.z)),0.0);}
float cyl(vec3 p,float r,float h){vec2 d=abs(vec2(length(p.xz),p.y))-vec2(r,h);return min(max(d.x,d.y),0.0)+length(max(d,0.0));}
float sphere(vec3 p,float r){return length(p)-r;}
vec2 pick(vec2 a,vec2 b){return a.x<b.x?a:b;}
float terrain(vec2 x){return (noise(x*.065)*2.2+noise(x*.19)*.48-1.1)+smoothstep(35.0,100.0,x.y)*(5.0+noise(x*.043)*12.0);}
float cone(vec3 p,float h,float r){float y=clamp(p.y/h,0.0,1.0);return max(length(p.xz)-r*(1.0-y),max(-p.y,p.y-h))*.7;}
vec2 exterior(vec3 p){
 float h=terrain(p.xz),g=(p.y-h)*.67;vec2 hit=vec2(g,1.0);
 if(uScene<.5){
  // Distant walled city: varied buildings, towers, buttresses, roofs and battlements.
  vec2 world=p.xz-vec2(7.0,37.0),cell=floor((world+2.5)/5.0),local=mod(world+2.5,5.0)-2.5;
  float zone=max(abs(world.x)-15.0,abs(world.y)-18.0);
  float rnd=hash(cell+19.0),base=terrain(cell*5.0+vec2(7.0,37.0)),height=3.0+rnd*6.3;
  vec3 q=vec3(local.x,p.y-base,local.y);float tower=step(.66,rnd),wide=mix(1.6,1.03,tower);
  float body=box(q-vec3(0,height*.5,0),vec3(wide,height*.5,wide*.78));
  float roof=cone(q-vec3(0,height,0),mix(1.8,3.8,tower),wide*1.22);
  float rim=box(q-vec3(0,height-.1,0),vec3(wide+.16,.17,wide*.78+.16));
  hit=pick(hit,vec2(max(min(body,rim),zone),2.0));hit=pick(hit,vec2(max(roof,zone),3.0));
  vec3 wall=p-vec3(7.0,1.5,18.7);float batt=box(wall,vec3(16.0,1.7,.58));
  vec3 w=wall;w.x=mod(w.x+1.1,2.2)-1.1;float crenel=max(box(w-vec3(0,2.0,0),vec3(.48,.43,.68)),abs(wall.x)-16.0);
  hit=pick(hit,vec2(min(batt,crenel),2.0));
  // Great central keep, cylindrical turret and spire.
  vec3 k=p-vec3(12,5.7,43);float keep=box(k,vec3(3.1,6.2,3.0));hit=pick(hit,vec2(keep,2.0));
  vec3 sp=p-vec3(12,11.7,43);hit=pick(hit,vec2(cone(sp,7.0,3.6),3.0));
 }else if(uScene<1.5){
  // Woodland: staggered trunks, several irregular overlapping boughs per tree.
  vec2 cell=floor((p.xz+2.2)/4.4),local=mod(p.xz+2.2,4.4)-2.2;float rnd=hash(cell+27.0);
  vec2 origin=cell*4.4+vec2((rnd-.5)*1.3,(hash(cell+2.0)-.5)*1.2);local=p.xz-origin;
  float b=terrain(origin),th=4.6+rnd*4.2;vec3 q=vec3(local.x,p.y-b,local.y);
  float path=2.3-abs(origin.x+sin(origin.y*.115)*2.0);
  hit=pick(hit,vec2(max(cyl(q-vec3(0,th*.45,0),.15+rnd*.15,th*.45),path),4.0));
  float branch=1.4+rnd*.55,fol=20.0;
  for(int i=0;i<5;i++){float k=float(i);vec3 f=q-vec3(sin(k*3.0+rnd)*.18,th*.18+k*th*.125,cos(k*2.2+rnd)*.16);float rr=branch*(1.0-k*.12);float d=cone(f,th*.39,rr);d+=.12*(noise(f.xz*4.0+f.y*1.7)-.5);fol=min(fol,d);}
  hit=pick(hit,vec2(max(fol,path),5.0));
 }else{
  // Ancient ruins and sanctuaries: individual eroded pillars and fallen stones.
  vec2 local=p.xz-vec2(5.0,18.0),cell=floor((local+2.9)/5.8),q2=mod(local+2.9,5.8)-2.9;
  float rnd=hash(cell+11.7),base=terrain(cell*5.8+vec2(5.0,18.0)),hh=(uScene>5.5?2.2:3.0)+rnd*(uScene>5.5?5.5:6.8);
  vec3 q=vec3(q2.x,p.y-base,q2.y);float zone=max(abs(local.x)-12.5,abs(local.y)-15.5);
  float angle=atan(q.x,q.z),r=.53+.045*cos(angle*12.0);
  float shaft=max(length(q.xz)-r,max(-q.y,q.y-hh+.36*q.x));
  float cap=box(q-vec3(0,hh-.22,0),vec3(.78,.21,.78)),plinth=box(q-vec3(0,.24,0),vec3(.88,.25,.88));
  hit=pick(hit,vec2(max(min(min(shaft,plinth),cap),zone),2.0));
  vec3 rubble=vec3(q.x-1.6,q.y-.25,q.z+1.1);float stone=box(rubble,vec3(.46+rnd*.7,.32,.61));hit=pick(hit,vec2(max(stone,zone),2.0));
  if(uScene>2.5&&uScene<3.5){
   vec3 sanct=p-vec3(5,1.2,25);hit=pick(hit,vec2(box(sanct,vec3(8.8,.5,6.0)),2.0));
   vec3 altar=p-vec3(5,2.5,25);hit=pick(hit,vec2(box(altar,vec3(1.6,.85,1.2)),6.0));
  }
 }
 return hit;
}
vec2 interior(vec3 p){
 // Long nave with real geometric ribs, fluted pillars, a vaulted roof and stone tiles.
 float z=mod(p.z+3.0,6.0)-3.0;float x=abs(p.x);
 vec2 hit=vec2(p.y,7.0);
 float win=box(vec3(x-7.0,p.y-4.7,z),vec3(1.1,2.8,1.25));
 float wall=max(abs(x-7.4)-.36,-win);
 float endWall=abs(p.z-42.0)-.5;
 hit=pick(hit,vec2(min(wall,endWall),2.0));
 float roof=max(abs(length(vec2(p.x,p.y-4.2))-7.45)-.3,4.2-p.y);
 hit=pick(hit,vec2(roof,2.0));
 vec3 q=vec3(x-5.55,p.y-3.05,z);float r=.55+.037*cos(atan(q.x,q.z)*14.0);
 float column=cyl(q,r,3.1);
 float base=box(vec3(x-5.55,p.y-.24,z),vec3(.78,.24,.78));
 float cap=box(vec3(x-5.55,p.y-6.0,z),vec3(.86,.26,.86));
 float arch=max(max(abs(length(vec2(p.x,p.y-5.95))-5.55)-.22,abs(z)-.23),5.95-p.y);
 float rim=max(max(abs(length(vec2(p.x,p.y-5.95))-5.8)-.09,abs(z)-.36),5.95-p.y);
 hit=pick(hit,vec2(min(min(min(column,base),cap),min(arch,rim)),2.0));
 // Backlit pointed glass openings between supporting pillars.
 float glass=max(abs(x-7.42)-.055,box(vec3(x-7.0,p.y-4.7,z),vec3(1.3,2.5,1.18)));
 hit=pick(hit,vec2(glass,8.0));
 if(uScene>4.5&&uScene<5.5){
  // Archive shelving, recessed books and gilded edges.
  vec3 shelf=vec3(x-6.68,p.y-2.3,z);
  float frame=box(shelf,vec3(.46,2.3,2.35));
  float gap=box(shelf,vec3(.53,2.12,2.1));float shell=max(frame,-gap);
  float ymod=mod(p.y+.12,.82)-.41;float board=box(vec3(x-6.62,ymod,z),vec3(.48,.065,2.18));board=max(board,abs(p.y-2.3)-2.14);
  float bookz=mod(z+.16,.31)-.155;float bh=.24+hash(vec2(floor((z+.16)/.31),floor(p.y/.82)))*.11;
  float books=box(vec3(x-6.43,ymod-.055,bookz),vec3(.22,bh,.12));books=max(books,max(abs(z)-2.08,abs(p.y-2.3)-2.0));
  hit=pick(hit,vec2(min(shell,board),4.0));hit=pick(hit,vec2(books,9.0));
 }else{
  // Broad ceremonial platform and distant altar.
  vec3 altar=p-vec3(0.0,.72,31.0);hit=pick(hit,vec2(box(altar,vec3(2.0,.72,1.0)),2.0));
  hit=pick(hit,vec2(box(p-vec3(0,.12,31),vec3(4.0,.13,3.0)),7.0));
 }
 return hit;
}
bool indoors(){return (uScene>3.5&&uScene<5.5)||uScene>6.5;}
vec2 scene(vec3 p){return indoors()?interior(p):exterior(p);}
vec3 normalAt(vec3 p,float t){float e=.003+min(t*.0007,.035);vec2 k=vec2(1,-1);return normalize(k.xyy*scene(p+k.xyy*e).x+k.yyx*scene(p+k.yyx*e).x+k.yxy*scene(p+k.yxy*e).x+k.xxx*scene(p+k.xxx*e).x);}
float shadowAt(vec3 p,vec3 l){float s=1.0,t=.11;for(int i=0;i<8;i++){float h=scene(p+l*t).x;s=min(s,9.0*h/t);t+=clamp(h,.10,3.2);if(t>13.0||s<.03)break;}return clamp(s,.10,1.0);}
vec3 sky(vec3 d,vec3 l){
 vec3 top=vec3(.085,.115,.17),horizon=vec3(.57,.42,.28),sun=vec3(1.0,.70,.36);
 if(uScene>.5&&uScene<1.5){top=vec3(.12,.22,.24);horizon=vec3(.48,.54,.35);sun=vec3(1,.88,.58);}
 if(uScene>1.5&&uScene<2.5){top=vec3(.15,.17,.22);horizon=vec3(.58,.36,.22);}
 if(uScene>2.5&&uScene<3.5){top=vec3(.065,.075,.19);horizon=vec3(.31,.23,.41);sun=vec3(.70,.63,1.0);}
 if(uScene>5.5&&uScene<6.5){top=vec3(.06,.035,.13);horizon=vec3(.28,.16,.39);sun=vec3(.72,.53,1.0);}
 vec3 c=mix(horizon,top,smoothstep(-.06,.73,d.y));float mu=max(dot(d,l),0.0);
 c+=sun*(pow(mu,12.0)*.14+pow(mu,140.0)*.48+pow(mu,2600.0)*2.1);
 vec2 cloud=d.xz/max(.15,d.y+.24)*2.4+vec2(uTime*.012,0);
 float n=fbm(cloud),f=smoothstep(.43,.72,n)*smoothstep(-.03,.19,d.y);
 c=mix(c,mix(horizon*.7,vec3(.61,.57,.55),pow(mu,3.0)),f*.66);return c;
}
vec3 material(vec3 p,vec3 n,float m){
 float grain=noise(p.xz*21.0+p.y*7.0),large=noise(p.xz*1.8+p.y*.74),detail=.7+large*.27+grain*.12;
 if(m<1.5){vec3 soil=mix(vec3(.10,.12,.10),vec3(.24,.21,.15),large);if(uScene>.5&&uScene<1.5)soil=mix(soil,vec3(.13,.24,.10),.48);if(uScene>5.5)soil=mix(soil,vec3(.20,.13,.25),.65);return soil*detail;}
 if(m<2.5){vec2 uv=vec2(p.x*abs(n.z)+p.z*abs(n.x),p.y);if(abs(n.y)>.7)uv=p.xz;float row=floor(uv.y*1.5);vec2 tile=fract(vec2(uv.x*.84+mod(row,2.0)*.5,uv.y*1.5));float joint=smoothstep(.015,.04,min(min(tile.x,1.0-tile.x),min(tile.y,1.0-tile.y)));float block=hash(floor(vec2(uv.x*.84+mod(row,2.0)*.5,uv.y*1.5)));vec3 base=vec3(.35,.31,.27);if(uScene>5.5&&uScene<6.5)base=vec3(.23,.18,.28);return base*detail*mix(.60,1.0,joint)*(.80+.25*block);}
 if(m<3.5)return vec3(.19,.16,.15)*detail;
 if(m<4.5)return vec3(.16,.105,.065)*(.67+.44*noise(vec2(p.x*15.0+p.z*10.0,p.y*1.7)));
 if(m<5.5)return mix(vec3(.055,.105,.045),vec3(.20,.29,.12),large)*(.7+.5*grain);
 if(m<6.5)return vec3(.46,.34,.16)*detail;
 if(m<7.5){vec2 t=fract(p.xz*.72);float j=smoothstep(.015,.047,min(min(t.x,1.0-t.x),min(t.y,1.0-t.y)));float b=hash(floor(p.xz*.72));return mix(vec3(.12,.11,.12),vec3(.35,.31,.27),j)*(.78+.29*b)*detail;}
 if(m<8.5){float v=step(.13,fract(p.y*.8))*step(.10,fract(p.z*1.2));return mix(vec3(.18,.15,.13),vec3(.95,.62,.30),v);}
 float b=hash(vec2(floor(p.z/.31),floor(p.y/.82)));return mix(vec3(.12,.075,.08),vec3(.20,.26,.24),b)*detail;
}
void main(){
 vec2 uv=(2.0*gl_FragCoord.xy-uResolution)/uResolution.y;
 vec3 ro=vec3(-5.1,3.5,-9.0),target=vec3(1.7,2.4,34.0);
 if(uScene>.5&&uScene<1.5){ro=vec3(-1.5,2.0,-5.7);target=vec3(1.9,2.5,27.0);}
 if(uScene>1.5&&uScene<3.5){ro=vec3(-5.1,3.0,-9.0);target=vec3(.6,3.2,25.0);}
 if(uScene>5.5&&uScene<6.5){ro=vec3(-5.8,2.5,-7.0);target=vec3(.8,3.0,27.0);}
 if(indoors()){ro=vec3(-1.0,2.25,-8.4);target=vec3(.2,3.55,30.0);if(uScene>6.5){ro=vec3(sin(uTravel*3.14)*.16,2.6+sin(uTravel*2.0)*.12,-9.2+uTravel*14.5);target=vec3(0,3.6,32);}}
 ro.x+=(uPointer.x-.5)*.55;ro.y+=(uPointer.y-.5)*.28;
 vec3 fw=normalize(target-ro),rt=normalize(cross(vec3(0,1,0),fw)),up=cross(fw,rt);
 vec3 rd=normalize(fw*1.64+rt*uv.x+up*uv.y);
 vec3 light=normalize(vec3(.42,.43,.76));if(uScene>5.5&&uScene<6.5)light=normalize(vec3(.49,.21,.85));
 if(indoors())light=normalize(vec3(.62,.62,.34));
 float travel=.06;vec2 h=vec2(1.0,-1.0);bool found=false;
 for(int i=0;i<82;i++){
  if(uQuality<.5&&i>57)break;
  h=scene(ro+rd*travel);
  if(h.x<.0035+travel*.00062){found=true;break;}
  travel+=clamp(h.x*.86,.012,4.4);
  if(travel>125.0)break;
 }
 vec3 background=sky(rd,light),c=background;
 if(indoors())background=vec3(.18,.14,.13);
 if(found){
  vec3 p=ro+rd*travel,n=normalAt(p,travel);vec3 base=material(p,n,h.y);
  float nd=max(dot(n,light),0.0),sh=uQuality>.5?shadowAt(p+n*.055,light):.78;
  vec3 warm=vec3(1.0,.78,.53),ambient=vec3(.38,.47,.64);
  if(uScene>.5&&uScene<1.5){warm=vec3(1,.91,.70);ambient=vec3(.34,.52,.45);}
  if(uScene>5.5&&uScene<6.5){warm=vec3(.66,.46,1.0);ambient=vec3(.33,.29,.48);}
  if(indoors()){warm=vec3(1.0,.76,.49);ambient=vec3(.37,.35,.43);}
  float occ=clamp(scene(p+n*.23).x/.23,.25,1.0);
  c=base*(ambient*(.7+.3*n.y)*occ+warm*nd*sh*1.35);
  vec3 halfway=normalize(light-rd);float spec=pow(max(dot(n,halfway),0.0),h.y>6.5&&h.y<8.0?28.0:12.0);c+=warm*spec*sh*(h.y>6.5&&h.y<8.0?.12:.035);
  if(h.y>7.5&&h.y<8.5)c=base*1.65;
  if(indoors()){
    float pool=exp(-length((p-vec3(0,4.0,29))*vec3(.12,.2,.055)));c+=base*warm*pool*.65;
    c=mix(c,vec3(.31,.23,.17),1.0-exp(-travel*.020));
  }else c=mix(c,background,1.0-exp(-travel*(uScene>5.5?.030:.019)));
 }
 if(indoors()){
  // Spatially varying shafts through side windows, attenuated along the actual view ray.
  float fog=0.0;float maxd=min(travel,48.0);for(int j=0;j<8;j++){float t=maxd*(float(j)+.5)/8.0;vec3 v=ro+rd*t;float beam=exp(-pow((mod(v.z+v.x*.70+3.0,6.0)-3.0)*1.2,2.0))*exp(-abs(v.y-(6.1-abs(v.x)*.46))*.65);fog+=beam*(.58+.42*noise(v.xz*.17+uTime*.018))*.014;}
  c+=vec3(1.0,.73,.43)*fog;
 }
 // Filmic highlight roll-off, fine grain, lens falloff; no strobe or hard clipping.
 c=1.0-exp(-max(c,0.0)*1.65);c=pow(c,vec3(.86));
 float vig=1.0-.23*clamp(dot(uv*.48,uv*.48),0.0,1.0);
 c*=vig;c+= (hash(gl_FragCoord.xy+floor(uTime*3.0))-.5)*.014;
 gl_FragColor=vec4(clamp(c,0.0,1.0),1.0);
}
`;
const ids={home:0,world:1,history:2,aevaryn:3,inscriptions:4,characters:5,reclamation:6};
let canvas,gl,program,uniforms={},ready=false,target=null,scene=0,quality='high',motion=false,travel=0,point=[.5,.5],renderPoint=[-1,-1],last=0,dirty=true,rendered=false,frameId=0,sceneEpoch=0;
const safe=(f)=>{try{return f()}catch{return false}};
function compile(type,code){const sh=gl.createShader(type);gl.shaderSource(sh,code);gl.compileShader(sh);if(!gl.getShaderParameter(sh,gl.COMPILE_STATUS)){const msg=gl.getShaderInfoLog(sh);gl.deleteShader(sh);throw new Error(msg||'Atmosphere shader compilation failed')}return sh}
function build(){
 const v=compile(gl.VERTEX_SHADER,vertex),f=compile(gl.FRAGMENT_SHADER,fragment);program=gl.createProgram();gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);gl.deleteShader(v);gl.deleteShader(f);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw new Error(gl.getProgramInfoLog(program)||'Atmosphere link failed');
 gl.useProgram(program);const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),gl.STATIC_DRAW);const position=gl.getAttribLocation(program,'aPosition');gl.enableVertexAttribArray(position);gl.vertexAttribPointer(position,2,gl.FLOAT,false,0,0);
 for(const key of ['uResolution','uPointer','uTime','uScene','uTravel','uQuality'])uniforms[key]=gl.getUniformLocation(program,key);
}
function fallback(){ready=false;if(canvas){canvas.hidden=true;canvas.remove()}if(target)target.classList.remove('real-scene-ready');}
function init(){
 if(canvas)return ready;
 canvas=document.createElement('canvas');canvas.className='atmosphere-render';canvas.setAttribute('aria-hidden','true');canvas.hidden=true;
 try{gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:false,stencil:false,preserveDrawingBuffer:true,powerPreference:'low-power'});if(!gl)return false;build();ready=true}catch(e){console.warn('Elyndra: procedural atmosphere unavailable; using illustrated fallback.',e);fallback();return false}
 canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
 canvas.addEventListener('webglcontextrestored',()=>{try{build();ready=true;if(target)attach(target,scene);dirty=true}catch{fallback()}});
 window.addEventListener('resize',()=>{dirty=true},{passive:true});
 return ready
}
function attach(el,id){
 if(!el||!init())return; if(target&&target!==el)target.classList.remove('real-scene-ready');
 target=el;scene=id;sceneEpoch=performance.now();travel=0;dirty=true;rendered=false;canvas.hidden=true;el.classList.remove('real-scene-ready');el.appendChild(canvas);
}
function route(key){const el=document.querySelector('.page-scenery');if(el&&Object.prototype.hasOwnProperty.call(ids,key))attach(el,ids[key]);}
function intro(){attach(document.getElementById('intro-scene'),7)}
function setQuality(q){quality=q;dirty=true}
function setMotion(off){motion=off;point=[.5,.5];dirty=true}
function tick(t,x,y,playing,phase,elapsed){
 if(!ready||!target||!target.isConnected||document.hidden)return;
 if(playing&&phase!=='still'&&phase!=='rewind')return;
 if(!playing&&scene===7)return;
 if(!playing&&target.getBoundingClientRect().bottom<0)return;
 if(!motion){point=[.5+(x-.5)*.48,.5+(y-.5)*.48]}else point=[.5,.5];
 if(playing)travel=phase==='rewind'?Math.pow(Math.max(0,Math.min(1,(elapsed-2100)/4100)),1.7):0;
 const changed=Math.abs(point[0]-renderPoint[0])+Math.abs(point[1]-renderPoint[1])>.012;
 const interval=playing?(quality==='high'?67:125):(quality==='high'?100:180);
 if(!dirty&&(t-last<interval||(!playing&&!changed&&(motion||quality!=='high'||t-last<650))))return;
 if(motion&&!dirty&&rendered)return;
 const r=target.getBoundingClientRect(),w=target.clientWidth||r.width,h=target.clientHeight||r.height;if(w<2||h<2)return;
 const budget=quality==='high'?470000:180000,scale=Math.min(1.05,Math.sqrt(budget/(w*h)));
 const cw=Math.max(2,Math.round(w*scale)),ch=Math.max(2,Math.round(h*scale));
 if(canvas.width!==cw||canvas.height!==ch){canvas.width=cw;canvas.height=ch;gl.viewport(0,0,cw,ch)}
 try{gl.useProgram(program);gl.uniform2f(uniforms.uResolution,cw,ch);gl.uniform2f(uniforms.uPointer,point[0],1-point[1]);gl.uniform1f(uniforms.uTime,motion?0:(t-sceneEpoch)*.001);gl.uniform1f(uniforms.uScene,scene);gl.uniform1f(uniforms.uTravel,travel);gl.uniform1f(uniforms.uQuality,quality==='high'?1:0);gl.drawArrays(gl.TRIANGLES,0,3);if(gl.isContextLost()){fallback();return}canvas.hidden=false;target.classList.add('real-scene-ready');dirty=false;rendered=true;last=t;renderPoint=point.slice()}catch(e){fallback()}
}
return {route,intro,setQuality,setMotion,tick,available:()=>ready};
})();