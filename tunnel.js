// อุโมงค์กาลเวลา (the time tunnel). Everything about it is here and in tunnel/.
// index.html calls: TUNNEL.prep() while the player is still on the train, TUNNEL.start(from,to) on entering,
// TUNNEL.tick(u,dt,ready) every frame (true = arrived), then TUNNEL.end(). TUNNEL.skip() jumps to the exit.
// Uses from index.html/world.js: T, S, cam, world, hemi, sun, scene, card, lin, canvas, pict, person, env, SKY, PLACE, PIC, G, ac, mute, size.
// All distances are metres ahead of the camera (s). The tunnel bends by s*s*BEND, the same sum in JS and in the shaders.
const TUNNEL=(()=>{
const R0=7.5,FAR=130,TRIP=6.6,OUT=1.8; // radius, length, seconds of counting, seconds of flying out
const PHOTOS=[2009,1972,1946,1909,1904,1825,1815,1689,1687]; // tunnel/photos.jpg, 3 x 3, left to right
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
const B=new T.Vector2(),bent=(o,x,y,s)=>o.set(x+B.x*Math.max(s,0)**2,y+B.y*Math.max(s,0)**2,-s);
const clamp=(v,a=0,b=1)=>Math.max(a,Math.min(b,v)),smooth=v=>{v=clamp(v);return v*v*(3-2*v)};
const U={tNoise:{value:null},uD:{value:0},uT:{value:0},uB:{value:B},uGlow:{value:0},uBolt:{value:new T.Vector3()},uWarm:{value:0},uSky:{value:null},uOpen:{value:0},uDoor:{value:112}};
let root,parts,photoTex,from=0,to=0,exit=-1,want=false,wheels=[],shots=[],train=null,trainMats=[],rider,flash,D=0,bolt=0,nextBolt=0,boltA=0,year0=0,locked=false;

// ---------- ลายเมฆ: seamless noise, made once. r,g = two clouds, b = thin veins, a = fine grain ----------
function noiseTex(){const N=256,out=new Uint8Array(N*N*4),fb=(seed,f0,oct)=>{const o=new Float32Array(N*N);let amp=1,sum=0;
  for(let q=0,f=f0;q<oct;q++,f*=2,amp*=.52){const g=new Float32Array(f*f);let r=seed+q*77;for(let k=0;k<g.length;k++){r=(r*16807+11)%2147483647;g[k]=r/2147483647}sum+=amp;
   for(let y=0;y<N;y++){const v=y/N*f,j=v|0,b=v-j,sb=b*b*(3-2*b),j1=(j+1)%f;for(let x=0;x<N;x++){const u=x/N*f,i=u|0,a=u-i,sa=a*a*(3-2*a),i1=(i+1)%f;
    o[y*N+x]+=amp*((g[j*f+i]*(1-sa)+g[j*f+i1]*sa)*(1-sb)+(g[j1*f+i]*(1-sa)+g[j1*f+i1]*sa)*sb)}}}
  let lo=9,hi=-9;for(const v of o){lo=Math.min(lo,v);hi=Math.max(hi,v)}return o.map(v=>(v-lo)/(hi-lo))};
 const a=fb(12345,4,6),b=fb(998,4,6),c=fb(4242,5,5),d=fb(777,32,3);
 for(let k=0;k<N*N;k++){out[k*4]=a[k]*255;out[k*4+1]=b[k]*255;out[k*4+2]=(1-Math.min(1,Math.abs(c[k]-.5)*5))*255;out[k*4+3]=d[k]*255}
 const t=new T.DataTexture(out,N,N,T.RGBAFormat);t.wrapS=t.wrapT=T.RepeatWrapping;t.minFilter=T.LinearMipmapLinearFilter;t.magFilter=T.LinearFilter;t.generateMipmaps=true;t.anisotropy=4;t.needsUpdate=true;return t}

const HEAD='uniform vec2 uB;uniform float uD,uT;vec3 curve(vec3 p){float q=max(-p.z,0.);p.xy+=q*q*uB;return p;}';
function wall(){const nA=56,nS=70,P=[],I=[];
 for(let j=0;j<=nS;j++){const s=-7+(FAR+7)*(j/nS)**1.6;for(let i=0;i<=nA;i++)P.push(i/nA,s,0)}
 for(let j=0;j<nS;j++)for(let i=0;i<nA;i++){const a=j*(nA+1)+i,b=a+nA+1;I.push(a,a+1,b,a+1,b+1,b)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);
 return new T.Mesh(g,new T.ShaderMaterial({uniforms:U,side:T.DoubleSide,vertexShader:HEAD+`
varying float vA,vS;void main(){vA=position.x;vS=position.y;float a=vA*6.2831853;
 float r=${R0.toFixed(1)}+.55*sin(a*3.+vS*.16+uT*1.3)+.4*sin(a*2.-vS*.09-uT);
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(curve(vec3(cos(a)*r,sin(a)*r,-vS)),1.);}`,
 fragmentShader:`uniform sampler2D tNoise;uniform float uD,uT,uGlow,uWarm,uDoor;uniform vec3 uBolt;varying float vA,vS;
void main(){
 float s=max(vS,0.),z=s+uD,a=vA+z*.0045+uT*.02; // the whole wall slowly corkscrews
 vec4 w=texture2D(tNoise,vec2(a*2.,z*.011));vec2 q=(w.rg-.5)*.34;
 float n=texture2D(tNoise,vec2(a*2.,z*.016)+q).r,f=texture2D(tNoise,vec2(a*5.,z*.04)+q*1.6).g;
 // a second storm behind the first one: farther out, so it slides past more slowly
 float zb=s*1.8+uD,ab=vA-zb*.003+.37;vec4 b=texture2D(tNoise,vec2(ab*3.,zb*.013)-q*.7);
 float cloud=n*.68+f*.32,hole=smoothstep(.56,.34,cloud);
 vec3 deep=mix(vec3(.012,.02,.10),vec3(.17,.07,.42),b.r*b.r*1.5)+vec3(.10,.45,.85)*pow(b.b,5.)*.55;
 vec3 lit=mix(vec3(.02,.09,.36),vec3(.08,.42,.92),smoothstep(.38,.72,cloud));lit=mix(lit,vec3(.62,.93,1.),smoothstep(.66,.94,cloud+f*.12));
 vec3 c=mix(lit,deep,hole);
 // light dragged along the wall by the speed
 float st=texture2D(tNoise,vec2(a*7.,z*.0035)).a;c+=vec3(.35,.75,1.)*pow(st,5.)*.85;
 float gold=texture2D(tNoise,vec2(a*3.+.5,z*.006)+q*.5).b;c+=vec3(1.,.62,.22)*pow(gold,7.)*(.28+.5*uWarm);
 // lightning runs along the wall
 float da=abs(fract(vA-uBolt.x-(w.g-.5)*.34-(f-.5)*.06+.5)-.5);
 c+=uBolt.y*(vec3(.8,.93,1.)*smoothstep(.007,.0,da)*2.2+vec3(.3,.5,1.)*smoothstep(.2,.0,da)*.55);
 float d=smoothstep(18.,120.,s);c=mix(c,vec3(.72,.93,1.)+uGlow*.3,max(d*d*.9,smoothstep(uDoor-26.,uDoor-3.,s)));
 c*=.62+.38*smoothstep(-2.,14.,vS)+uGlow*.25;
 c+=(fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453)-.5)*.012;
 gl_FragColor=vec4(c,1.);}`}))}

// ละอองแสงที่ยืดเป็นเส้นตามความเร็ว: 260 streaks, one draw call
function dust(){const P=[],Q=[],I=[];for(let k=0;k<260;k++){const a=Math.random()*6.283,r=1.3+Math.sqrt(Math.random())*5,s=Math.random(),w=Math.random();
  for(const[x,y]of[[-1,0],[1,0],[1,1],[-1,1]]){P.push(Math.cos(a)*r,Math.sin(a)*r,s);Q.push(x,y,w,a)}const n=k*4;I.push(n,n+1,n+2,n,n+2,n+3)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('q',new T.Float32BufferAttribute(Q,4));g.setIndex(I);
 return new T.Mesh(g,new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,vertexShader:HEAD+`
attribute vec4 q;varying vec3 v;void main(){float L=90.,s=L-mod(position.z*L+uD*(.9+q.z*.5),L);s+=q.y*(.5+2.2*q.z);
 vec2 side=vec2(-sin(q.w),cos(q.w))*q.x*(.008+.022*q.z*q.z);v=vec3(q.x,q.y,smoothstep(88.,55.,s)*smoothstep(.6,4.,s)*(.35+.65*q.z));
 gl_Position=projectionMatrix*viewMatrix*modelMatrix*vec4(curve(vec3(position.xy+side,-s)),1.);}`,
 fragmentShader:'varying vec3 v;void main(){float e=(1.-v.x*v.x)*sin(v.y*3.1416);gl_FragColor=vec4(vec3(.75,.93,1.)*e*v.z,1.);}'}))}

// ปลายอุโมงค์: a torn window onto the real sky of the next stop
function door(){return new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({uniforms:U,transparent:true,depthWrite:false,vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`uniform sampler2D tNoise,uSky;uniform float uT,uOpen,uGlow;varying vec2 p;void main(){float r=length(p),a=atan(p.y,p.x)/6.2831853;
 float n=texture2D(tNoise,vec2(a*2.+.5,r*.4-uT*.35)).r;float e=r+(n-.5)*.3;float in_=smoothstep(.80,.42,e)*uOpen;
 vec3 c=texture2D(uSky,vec2(.5+p.x*.11,.34+p.y*.2)).rgb;vec3 g=vec3(.80,.95,1.);
 float halo=smoothstep(1.,.35,r);halo*=halo;gl_FragColor=vec4(mix(g,c,in_*(1.-uGlow)),max(in_,halo));}`}))}

// ---------- นาฬิกาโบราณ เฟือง และภาพถ่ายจริง ----------
function face(){const[k,g]=canvas(512,512),q=g.createRadialGradient(236,220,30,256,256,256);q.addColorStop(0,'#fbf4df');q.addColorStop(.7,'#eadcb6');q.addColorStop(1,'#a98a55');g.fillStyle=q;g.fillRect(0,0,512,512);
 for(let n=0;n<260;n++){g.fillStyle=`rgba(110,75,30,${Math.random()*.06})`;g.beginPath();g.arc(Math.random()*512,Math.random()*512,2+Math.random()*22,0,7);g.fill()}
 g.strokeStyle='#2a1c10';g.lineWidth=3;for(const r of[232,214]){g.beginPath();g.arc(256,256,r,0,7);g.stroke()}
 g.fillStyle='#22160c';g.font='700 52px Georgia,"Times New Roman",serif';g.textAlign='center';g.textBaseline='middle';
 for(let n=0;n<60;n++){g.save();g.translate(256,256);g.rotate(n*Math.PI/30);g.fillRect(n%5?-1.5:-4,-232,n%5?3:8,18);if(n%5==0)g.fillText(['XII','I','II','III','IIII','V','VI','VII','VIII','IX','X','XI'][n/5],0,-180);g.restore()}
 g.lineWidth=2;for(const r of[70,64]){g.beginPath();g.arc(256,256,r,0,7);g.stroke()}return pict(k)}
function hand(len,w,z){const s=new T.Shape();s.moveTo(-w*.5,-len*.18);s.lineTo(-w*.35,len*.55);s.quadraticCurveTo(-w*1.7,len*.7,0,len);s.quadraticCurveTo(w*1.7,len*.7,w*.35,len*.55);s.lineTo(w*.5,-len*.18);const g=new T.ShapeGeometry(s,5);g.translate(0,0,z);return g}
function gearGeo(){const s=new T.Shape(),n=20;for(let k=0;k<n*4;k++){const a=k/(n*4)*6.2832,r=k%4<2?1:.86;s[k?'lineTo':'moveTo'](Math.cos(a)*r,Math.sin(a)*r)}
 for(let k=0;k<5;k++){const h=new T.Path(),a=k*1.2566,b=a+.92;h.moveTo(Math.cos(a)*.7,Math.sin(a)*.7);h.absarc(0,0,.7,a,b,false);h.absarc(0,0,.27,b-.18,a+.18,true);s.holes.push(h)}
 const g=new T.ExtrudeGeometry(s,{depth:.13,bevelEnabled:true,bevelSize:.02,bevelThickness:.02,bevelSegments:1,curveSegments:8});g.translate(0,0,-.065);return g}
const NC=9,NG=9,o3=new T.Object3D(),hold=new T.Object3D();hold.add(o3);
function things(){const brass=new T.MeshStandardMaterial({color:lin('#c8923a'),metalness:1,roughness:.27}),old=new T.MeshStandardMaterial({color:lin('#9a7038'),metalness:1,roughness:.38}),steel=new T.MeshStandardMaterial({color:lin('#14203c'),metalness:.6,roughness:.35,side:T.DoubleSide}),dial=new T.MeshStandardMaterial({map:face(),roughness:.45,emissive:lin('#5a4a30'),emissiveIntensity:.5});
 const prof=[[.98,-.14],[1.1,-.16],[1.19,-.08],[1.21,.02],[1.15,.1],[1.05,.12],[.99,.05]].map(p=>new T.Vector2(...p)),rim=new T.LatheGeometry(prof,44);rim.rotateX(Math.PI/2);
 const back=new T.CircleGeometry(1.1,36);back.rotateY(Math.PI);back.translate(0,0,-.14);
 const I=(g,m,n)=>{const x=new T.InstancedMesh(g,m,n);x.instanceMatrix.setUsage(T.DynamicDrawUsage);x.frustumCulled=false;x.castShadow=x.receiveShadow=false;root.add(x);return x};
 return{metals:[brass,old,steel,dial],rim:I(rim,brass,NC),back:I(back,old,NC),dial:I(new T.CircleGeometry(1.01,44),dial,NC),hour:I(hand(.52,.085,.05),steel,NC),min:I(hand(.8,.06,.07),steel,NC),gear:I(gearGeo(),old,NG),
  clocks:[...Array(NC)].map((_,k)=>({s:k*11+6,a:k*2.4+.5,r:2.5+(k*7%5)*.55,z:.42+(k*5%4)*.24,w:.25+(k%3)*.22,h:k*1.7,d:k%2?1:-1})),
  gears:[...Array(NG)].map((_,k)=>({s:k*11+1,a:k*2.4+2,r:3+(k*3%4)*.6,z:.4+(k*3%5)*.16,w:.5+(k%4)*.3,d:k%2?1:-1}))}}

function make(){root=new T.Group();root.position.set(0,1.7,0);U.tNoise.value=noiseTex();parts=things();parts.door=door();
 for(const m of[wall(),dust()]){m.frustumCulled=false;root.add(m)}parts.door.frustumCulled=false;parts.door.renderOrder=-1;root.add(parts.door);root.children.forEach(m=>{m.castShadow=m.receiveShadow=false});
 photoTex=new T.TextureLoader().load('tunnel/photos.jpg');photoTex.encoding=T.sRGBEncoding;photoTex.anisotropy=4;
 parts.photos=PHOTOS.map((y,k)=>{const g=new T.PlaneGeometry(1.7,1.7,8,1),u=g.attributes.uv,p=g.attributes.position;for(let n=0;n<u.count;n++){u.setXY(n,(k%3+.004+u.getX(n)*.992)*341/1024,1-(Math.floor(k/3)+.996-u.getY(n)*.992)*341/1024);p.setZ(n,-.09*p.getX(n)**2)}
  const m=new T.Mesh(g,new T.MeshBasicMaterial({map:photoTex,side:T.DoubleSide,toneMapped:false}));m.visible=false;root.add(m);return m});
 flash=document.createElement('div');flash.style.cssText='position:absolute;inset:0;pointer-events:none;opacity:0;z-index:1;background:radial-gradient(#fff 20%,#dff6ff 60%,#9fdcff)';card.before(flash);
 const css=document.createElement('style');css.textContent=`#card.w{z-index:2;padding-top:15%;pointer-events:none}
.odo{display:flex;gap:3px;padding:7px 9px;border-radius:12px;background:linear-gradient(#f3cf7c,#8a5a1c 45%,#5b3810 55%,#c9973f);box-shadow:0 4px 22px #000a,0 0 34px #6fd0ff88}
.odo i{display:block;width:.74em;height:1.16em;overflow:hidden;border-radius:5px;background:#f6ecd2;position:relative;font:700 3.3rem/1.16 Georgia,"Times New Roman",serif;color:#2a1a0c;text-align:center}
.odo i:after{content:"";position:absolute;inset:0;background:linear-gradient(#000b,#0000 32%,#fff3 48%,#0000 66%,#000b)}
.odo u{display:block;text-decoration:none;will-change:transform}.odo u b{display:block;height:1.16em}
#card.w small{margin-top:8px;font-weight:700;text-shadow:0 1px 5px #001,0 0 14px #001}`;document.head.append(css)}

// ---------- ตัวเลขปีแบบมาตรวัดทองเหลือง ----------
function counter(){card.innerHTML='<div style="text-shadow:0 1px 5px #001">ค.ศ.</div><div class="odo"></div><small></small>';card.querySelector('small').textContent='ปลายทาง: '+S[to].p;const o=card.querySelector('.odo');
 wheels=[1000,100,10,1].map(()=>{const i=document.createElement('i'),u=document.createElement('u');u.innerHTML=[...'01234567890'].map(d=>`<b>${d}</b>`).join('');i.append(u);o.append(i);return u})}
function count(v){let carry=v%1;for(let k=3;k>=0;k--){const p=10**(3-k),d=Math.floor(v/p)%10;wheels[k].style.transform=`translateY(${-(d+carry)*100/11}%)`;carry=d==9?carry:0}}
const yearAt=u=>year0+(S[to].y-year0)*smooth(u/TRIP);

// ---------- เสียง (CC0 ทั้งหมด ดู CREDITS) ----------
const buf={},A={on:[]};
function sounds(){if(navigator.audioSession)try{navigator.audioSession.type='playback'}catch(e){} // iPhone: also audible with the silent switch on, like the voices
 if(!ac)return;for(const n of['in','bed','tick','out'])if(!buf[n]){buf[n]={};fetch('tunnel/'+n+'.mp3').then(r=>r.ok?r.arrayBuffer():Promise.reject()).then(b=>new Promise((y,n)=>ac.decodeAudioData(b,y,n))).then(b=>buf[n].b=b).catch(()=>{delete buf[n]})}}
function play(n,v,loop){if(!ac||!buf[n]||!buf[n].b)return null;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[n].b;g.gain.value=v;s.connect(g).connect(n=='out'?A.tail:A.master);if(loop){s.loop=true;s.loopStart=loop[0];s.loopEnd=loop[1]}s.start(0,loop?loop[0]:0);A.on.push(s);return{s,g:g.gain}}
function hum(){ // a tone that seems to fall for ever going back in time, and to rise for ever coming home
 A.osc=[...Array(5)].map(()=>{const o=ac.createOscillator(),g=ac.createGain();o.type='triangle';g.gain.value=0;o.connect(g).connect(A.master);o.start();A.on.push(o);return[o,g]})}
function soundOn(){if(!ac)return;silence();A.master=ac.createGain();A.tail=ac.createGain();for(const g of[A.master,A.tail]){g.gain.value=mute?0:.68;g.connect(ac.destination)}
 play('in',.95);A.bed=play('bed',.0001,[.5,10.1]);A.tick=play('tick',.0001,[.1,1.568]);hum()}
function soundTick(u,out){if(!ac||!A.master)return;const n=ac.currentTime,set=(p,v)=>p.setTargetAtTime(v,n,.06),left=1-out;A.master.gain.setTargetAtTime(mute?0:.68,n,.02);A.tail.gain.setTargetAtTime(mute?0:.68,n,.02);
 if(A.bed){set(A.bed.g,.85*smooth(u/1.5)*left);set(A.bed.s.playbackRate,1+.35*smooth(u/TRIP)+out*.5)}
 if(A.tick){set(A.tick.g,.75*smooth((u-1)/1.5)*left);set(A.tick.s.playbackRate,1+3*Math.sin(Math.PI*clamp(u/TRIP))**2)}
 const dir=S[to].y<S[from].y?-1:1;A.osc.forEach(([o,g],k)=>{const x=((k+dir*u*.22)%5+5)%5;o.frequency.setValueAtTime(55*2**x,n);set(g.gain,.05*Math.sin(Math.PI*x/5)**2*smooth(u)*left)})}
function silence(){for(const s of A.on)if(s.buffer!==(buf.out&&buf.out.b))try{s.stop()}catch(e){}A.on=[];if(A.master)A.master.disconnect();A.master=null}

// ---------- เริ่ม ----------
function prep(){sounds();if(!root)make()}
function start(a,b,y=S[a].y){prep();from=a;to=b;year0=y;exit=-1;want=false;D=0;bolt=0;nextBolt=1.1;locked=false;world.add(root);scene.background=new T.Color('#b9ecff');scene.fog=null;
 hemi.color.copy(lin('#8fc4ff'));hemi.groundColor.copy(lin('#3a2a78'));hemi.intensity=1.5;sun.color.copy(lin('#d8f2ff'));sun.intensity=2.2;sun.position.set(3,9,-34);sun.target.position.set(0,0,0);sun.target.updateMatrixWorld();
 const e=env('day',SKY.day.g);for(const m of parts.metals){m.envMap=e;m.envMapIntensity=1.1}
 // real photographs, each timed to pass when the counter reads its year
 const lo=Math.min(y,S[b].y),hi=Math.max(y,S[b].y);let last=.6;parts.photos.forEach(m=>m.visible=false);
 shots=PHOTOS.map((y,k)=>({y,m:parts.photos[k]})).filter(p=>p.y>=lo&&p.y<=hi&&p.y!=y).map(p=>{let u=0;while(u<TRIP&&Math.abs(yearAt(u)-y)<Math.abs(p.y-y))u+=.05;return{...p,u}}).sort((x,y)=>x.u-y.u).map((p,k)=>{p.u=last=Math.max(p.u,last+.75);p.side=k%2?-1:1;return p}).filter(p=>p.u<TRIP+.6);
 // the express overtakes the traveller; its own copy of the materials bends with the tunnel
 train=null;const g=G.express&&G.express.g;if(g){train=g.scene.clone();const done=new Map();train.traverse(o=>{if(!o.isMesh)return;o.frustumCulled=false;o.castShadow=o.receiveShadow=false;
   const one=m=>{if(!done.has(m)){const n=m.clone();n.onBeforeCompile=s=>{s.uniforms.uB=U.uB;s.vertexShader='uniform vec2 uB;\n'+s.vertexShader.replace('#include <project_vertex>','vec4 mvPosition=modelMatrix*vec4(transformed,1.);{float q=max(-mvPosition.z,0.);mvPosition.xy+=q*q*uB;}mvPosition=viewMatrix*mvPosition;gl_Position=projectionMatrix*mvPosition;')};n.customProgramCacheKey=()=>'tunnel';if(n.isMeshStandardMaterial){n.envMap=e;n.envMapIntensity=.8}done.set(m,n)}return done.get(m)};
   o.material=Array.isArray(o.material)?o.material.map(one):one(o.material)});trainMats=[...done.values()];train.scale.setScalar(.72);train.visible=false;root.add(train)}
 rider=new T.Group();const p=person('player',0,0);p.traverse(o=>{o.castShadow=o.receiveShadow=false});p.scale.setScalar(1.15);p.position.y=-1;p.rotation.y=Math.PI;p.userData.fall=1;rider.add(p);root.add(rider);
 const f=PIC[`sky-${PLACE[b].sky}.jpg`];U.uSky.value=f&&f.t||U.tNoise.value;U.uWarm.value=b==7?1:0;
 counter();count(y);flash.style.transition='none';flash.style.opacity=1;soundOn()}

function tick(u,dt,ready){
 if(exit<0&&ready&&(want||u>TRIP+.1)){exit=u;const f=PIC[`sky-${PLACE[to].sky}.jpg`];if(f&&f.t)U.uSky.value=f.t;play('out',.9)}
 const out=exit<0?0:clamp((u-exit)/OUT),fly=out*out,rush=1-smooth(u/1.3);
 D+=dt*(30+45*rush+60*fly);U.uD.value=D;U.uT.value=u;U.uGlow.value=smooth((out-.35)/.65);U.uOpen.value=smooth(out*2.5);
 const k=(calm?.35:1)*smooth(u/1.5)*(1-smooth(out*1.6));B.set(Math.sin(u*.75)*.0034+Math.sin(u*1.7)*.0008,Math.cos(u*.6+.6)*.0026)
 .multiplyScalar(k);
 // camera: thrown in, then leaning into the bends
 const j=(calm?0:1)*(.05*rush+.006+.03*fly);cam.position.set((Math.sin(u*47)+Math.sin(u*31))*j*.5,1.7+(Math.sin(u*53)+Math.sin(u*37))*j*.5,0);
 cam.rotation.set(B.y*14,-B.x*14,(calm?.03:.16)*Math.sin(u*.9)-(calm?0:1.1)*rush*rush);
 const f=(cam.aspect<.8?82:68)+(calm?0:26*rush+20*fly);if(Math.abs(f-cam.fov)>.02){cam.fov=f;cam.updateProjectionMatrix()}
 // lightning: never more than about once a second
 bolt*=Math.exp(-dt*7);if(!calm&&u>nextBolt&&!out){nextBolt=u+1.1+Math.random()*1.3;bolt=1;boltA=.25+(Math.random()-.5)*.8}U.uBolt.value.set(boltA,bolt*(.8+.2*Math.sin(u*90)),0);
 hemi.intensity=1.5+bolt*1.6+fly*2;
 const P=parts,V=dt*(15+22*rush+40*fly),wrap=q=>{q.s-=V;if(q.s<-3)q.s+=99;return Math.min(1,(96-q.s)/16)*q.z};
 P.clocks.forEach((q,n)=>{const z=Math.max(.001,wrap(q)),a=q.a+u*.1*q.d;bent(hold.position,Math.cos(a)*q.r,Math.sin(a)*q.r,q.s);hold.rotation.set(Math.sin(u*q.w+q.h)*.5,Math.cos(u*q.w*1.3+q.h)*.55,Math.sin(u*q.w*.7+q.h)*.6);hold.scale.setScalar(z);o3.rotation.z=0;hold.updateMatrixWorld(true);
  for(const m of[P.rim,P.back,P.dial])m.setMatrixAt(n,o3.matrixWorld);const back=S[to].y<S[from].y?1:-1,t=back*u*(5+q.w*6)+q.h; // hands run backwards on the way to the past
  o3.rotation.z=t;hold.updateMatrixWorld(true);P.min.setMatrixAt(n,o3.matrixWorld);o3.rotation.z=t/12+q.h;hold.updateMatrixWorld(true);P.hour.setMatrixAt(n,o3.matrixWorld)});
 P.gears.forEach((q,n)=>{const z=Math.max(.001,wrap(q)),a=q.a-u*.08*q.d;bent(hold.position,Math.cos(a)*q.r,Math.sin(a)*q.r,q.s);hold.rotation.set(Math.sin(q.a*3+u*.3)*.9,Math.cos(q.a*5+u*.25)*.9,0);hold.scale.setScalar(z);o3.rotation.z=u*q.w*3*q.d;hold.updateMatrixWorld(true);P.gear.setMatrixAt(n,o3.matrixWorld)});
 for(const m of[P.rim,P.back,P.dial,P.hour,P.min,P.gear])m.instanceMatrix.needsUpdate=true;
 for(const p of shots){const s=5+(p.u-u)*17-fly*30;p.m.visible=s>-1&&s<75;if(p.m.visible){bent(p.m.position,p.side*(1.25+.12*Math.max(0,5-s)),.75+.35*Math.sin(p.y),s);p.m.rotation.set(.12*Math.sin(u*1.3+p.y),-p.side*.28+.15*Math.sin(u+p.y),p.side*.1+.1*Math.sin(u*.9+p.y))}}
 if(train){const s=-6+(u-1.7)*24+Math.max(0,u-4)**2*8;train.visible=u>1.7&&s<175;train.position.set(-3+Math.sin(u*.8)*.3,-1.7+Math.sin(u*1.1)*.25,-s);train.rotation.z=.16*Math.sin(u*.9)}
 { const settle=1-smooth(u/2.4);bent(rider.position,.25+Math.sin(u*1.3)*.4,-1.15+Math.cos(u*1.7)*.22,2.6+3.4*smooth(u/2)+fly*30);rider.rotation.set(-1.15+.18*Math.sin(u*1.1),.25*Math.sin(u*.8),(calm?.2:1)*settle*7+.35*Math.sin(u*.7))}
 {const s=112*(1-out**1.6)+1.2;bent(P.door.position,0,0,s);U.uDoor.value=s;P.door.scale.setScalar(9.5)}
 const v=yearAt(want&&out?TRIP*Math.max(u/TRIP,out*1.3):u);count(v);if(!locked&&Math.abs(v-S[to].y)<.01){locked=true;count(S[to].y)}
 flash.style.opacity=Math.max(1-u/.55,smooth((out-.72)/.28),0);soundTick(u,out);return out>=1}

function end(){world.remove(root);scene.background=null;if(rider)root.remove(rider);if(rider)world.add(rider);if(train)root.remove(train);trainMats.forEach(m=>m.dispose());trainMats=[];train=null; // the rider goes back to the world so reset() clears it
 silence();size();flash.style.opacity=1;requestAnimationFrame(()=>requestAnimationFrame(()=>{flash.style.transition='opacity 1.2s ease-out';flash.style.opacity=0}))}
return{prep,start,tick,end,skip(){want=true}}})();
