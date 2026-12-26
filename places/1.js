// ปาดัว ค.ศ. 1610 ตอนกลางคืน: ถนนซุ้มโค้ง จัตุรัสตลาดกับ Palazzo della Ragione ด้านหลัง, มหาวิหารนักบุญอันตนด้านหน้า, คลองกับหอปราสาทด้านขวา
// Map (metres): street along the track z -30..9; market square x -58..2 z 9..34; Palazzo della Ragione z 34..54; clock tower over the track z 70;
// canal z -6..2 going right from x 7.5; piazza and Basilica of Saint Anthony x -27..1 z -30..-112; town wall and gate z -135.
{
const {PI}=Math,TAU=PI*2;let water,boat,halo,haloMat,bob=0;const HALO=[];
const warm=(k,o)=>{const m=photo('plaster',k,{emissive:lin('#ff9a48').getHex(),emissiveIntensity:o});m.emissiveMap=m.map;return m};
// สีหลายสีใช้วัสดุเดียวกัน: เก็บสีไว้ในจุดยอดแทน (merge() ก่อนจบ go) จึงวาดน้อยครั้งลงมาก
const BASE={},TM={},tinted=(key,c,make)=>TM[key+c]||(TM[key+c]={vertexColors:true,userData:{m:(BASE[key]=BASE[key]||make()).userData.m,base:BASE[key],tint:lin(c).multiplyScalar(key=='plaster'?1.35:key=='brick'?1.15:1)}});
const ph=(n,c)=>tinted(n,c,()=>{const m=photo(n,'#fff',{roughness:.91});if(n=='stone')NOCAST.add(m);return m});
const pl=c=>tinted('p',c,()=>{const m=plain('#ffffff',{roughness:.79});NOCAST.add(m);return m});
function merge(){for(const B of[BATCH,FARB])for(const[m,list]of[...B]){const b=m.userData.base;if(!b)continue;const t=m.userData.tint;for(const g of list){const n=g.attributes.position.count,c=new Float32Array(n*3),q=g.attributes.color;for(let k=0;k<n;k++)for(let j=0;j<3;j++)c[k*3+j]=(q?q.array[k*q.itemSize+j]:1)*[t.r,t.g,t.b][j];g.setAttribute('color',new T.BufferAttribute(c,3))}if(!B.has(b))B.set(b,[]);const o=B.get(b);for(const g of list)o.push(g);B.delete(m)}}
// แสงไฟ: จุดเรืองทั้งหมดวาดครั้งเดียว และวงแสงบนพื้น/ผนังรวมเป็นชิ้นเดียว
const spark=(x,y,z,a=1)=>{const p=V(x,y,z).applyMatrix4(CTX);HALO.push([p.x,p.y,p.z,a])};
function poolMat(){if(!MAT['1pool']){const[k,g]=canvas(128,128),q=g.createRadialGradient(64,64,0,64,64,64);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.5)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,128,128);
 const m=MAT['1pool']=new T.MeshBasicMaterial({map:new T.CanvasTexture(k),color:lin('#ff9a45'),transparent:true,depthWrite:false,fog:false,vertexColors:true,blending:T.AdditiveBlending,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});m.userData={keep:1,m:1,under:3};NOCAST.add(m)}return MAT['1pool']}
const U4={uv:[0,0,1,0,1,1,0,1]};
const pool=(x,z,r,a=.3,y=.045)=>quad(V(x-r,y,z+r),V(x+r,y,z+r),V(x+r,y,z-r),V(x-r,y,z-r),poolMat(),{...U4,lo:a,hi:a});
const wash=(x,y,z,w,h,a=.35)=>quad(V(x-w/2,y,z),V(x+w/2,y,z),V(x+w/2,y+h,z),V(x-w/2,y+h,z),poolMat(),{...U4,lo:a,hi:a});
// โคมแขวน: กล่องไฟเล็ก ๆ กับวงแสง
const lamp=(x,y,z,a=1,rod=.5)=>{block(.2,.28,.2,plain('#ffcf80',{emissive:'#ff9c3c',emissiveIntensity:1.6}),x,y,z);block(.28,.06,.28,pl('#1d1a18'),x,y+.28,z);if(rod)block(.03,rod,.03,pl('#1d1a18'),x,y+.34,z);spark(x,y+.14,z,a)};

// ---------- ภาพวาดบนผนัง ----------
const split=(name,w,h,draw,o={})=>{if(MAT[name])return MAT[name];const[e,g]=canvas(w,h),[e2,g2]=canvas(w/2,h/2);g2.scale(.5,.5);g2.fillStyle='#000';g2.fillRect(0,0,w,h);draw(g,g2,w,h);const tx=z=>{const x=new T.CanvasTexture(z);x.encoding=T.sRGBEncoding;x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=4;return x};
 const m=MAT[name]=new T.MeshStandardMaterial({map:tx(e),emissive:new T.Color(1,1,1),emissiveMap:tx(e2),roughness:.88,vertexColors:true,...o});m.userData={keep:1,m:1};return m};
const grain=(g,w,h,n,a=.1)=>{for(let k=0;k<n;k++){g.fillStyle=`rgba(${rnd()<.55?'0,0,0':'255,240,215'},${rnd()*a})`;g.fillRect(rnd()*w,rnd()*h,6+rnd()*50,4+rnd()*40)}};
const bricks=(g,w,h,bw,bh)=>{for(let y=0,r=0;y<h;y+=bh,r++)for(let x=-(r%2)*bw/2;x<w;x+=bw){g.fillStyle=`rgba(${rnd()<.5?'40,10,0':'255,220,180'},${rnd()*.2})`;g.fillRect(x,y,bw,bh);g.fillStyle='rgba(60,40,30,.22)';g.fillRect(x,y,bw,1)}};
const arch=(g,x,y,w,h,pt)=>{const X=x+w,s=y+(pt?w*.95:w/2);g.beginPath();g.moveTo(x,y+h);g.lineTo(x,s);if(pt){g.quadraticCurveTo(x+w*.04,y+w*.3,x+w/2,y);g.quadraticCurveTo(X-w*.04,y+w*.3,X,s)}else g.arc(x+w/2,s,w/2,PI,0);g.lineTo(X,y+h);g.closePath()};
const fire=(g,x,y,w,h,a='#ffd88f',b='#d9731f')=>{const s=g.createLinearGradient(0,y,0,y+h);s.addColorStop(0,a);s.addColorStop(1,b);g.fillStyle=s;g.fill()};
// ซุ้มทางเดินของบ้านไกล ๆ: 4 ช่อง กว้าง 11.2 ม. สูง 4 ม.
const portico=()=>split('1portico',1024,366,(g,e,w,h)=>{g.fillStyle='#c39a6c';g.fillRect(0,0,w,h);grain(g,w,h,160);for(let k=0;k<4;k++){const x=k*256+38;arch(g,x-12,44,204,h,0);g.fillStyle='#d9c9a8';g.fill();arch(g,x,56,180,h,0);const s=g.createLinearGradient(0,56,0,h);s.addColorStop(0,'#20160f');s.addColorStop(1,'#4c3524');g.fillStyle=s;g.fill();
  const lit=rnd()<.6;g.save();arch(g,x,56,180,h,0);g.clip();e.save();arch(e,x,56,180,h,0);e.clip();const q=e.createRadialGradient(x+90,150,4,x+90,190,170);q.addColorStop(0,lit?'rgba(255,170,80,.75)':'rgba(255,150,70,.3)');q.addColorStop(1,'rgba(120,50,10,.06)');e.fillStyle=q;e.fillRect(x,40,180,h);
  const dx=x+(k%2?22:70);arch(g,dx,170,88,h-170,k%2);g.fillStyle='#38271a';g.fill();if(k%2==0){arch(e,dx+10,184,68,90,0);fire(e,dx,184,68,90)}e.fillStyle='#ffe2a4';e.fillRect(x+86,100,8,14);g.restore();e.restore()}g.fillStyle='#d9c9a8';g.fillRect(0,0,w,14);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(0,14,w,6);g.fillStyle='#a08660';g.fillRect(0,h-20,w,20)});
const TINT=[['1ocra','#d8a468',7],['1rosa','#cf8f70',2],['1avorio','#dcc79c',1],['1rosso','#b9674a',7],['1giallo','#d9b565',2]];
const skins=()=>TINT.map(([n,c,cell],k)=>facade(n,{wall:c,cell,bay:2.8,floor:3.25,trim:'#e0d2b2',lit:.4,ww:cell==7?.52:.36,wh:.6}));
const roofs=()=>[roofing('#a55a3c',1),roofing('#8f4c36',1)];
// บ้านของเมือง: ซุ้มโค้งชั้นล่าง ห้องชั้นบน หลังคากระเบื้อง (~40 สามเหลี่ยม)
function casa(w,fl,d,x,z,ry,{f,roof='gable',rise=1.5,back=false}={}){const P=portico(),F=f||skins()[Math.floor(rnd()*5)],X=w/2,Z=d/2,o=Math.floor(rnd()*4)/4;at(x,0,z,ry,()=>{for(const[ax,az,bx,bz,l]of[[-X,Z,X,Z,w],[X,-Z,-X,-Z,w],[X,Z,X,-Z,d],[-X,-Z,-X,Z,d]]){const u=Math.max(1,Math.round(l/2.8))/4;quad(V(ax,0,az),V(bx,0,bz),V(bx,4,bz),V(ax,4,az),P,{uv:[o,0,o+u,0,o+u,1,o,1]})}});
 mass(w,fl,d,F,x,z,{ry,y:4,roof:roof=='gable'?'none':roof,rise,rm:roofs()[0]});if(roof=='gable')tetto(w,d,4+fl*3.25,rise,x,z,ry)}
// หลังคาจั่วแบบเบาของบ้านไกล (6 สามเหลี่ยม)
function tetto(w,d,h,rise,x,z,ry){const X=w/2+.02,Z=d/2+.4,m=roofs()[Math.floor(rnd()*2)],b=ph('plaster','#c9a07c'),e=rise*.4/(d/2);at(x,h,z,ry,()=>{quad(V(-X,-e,Z),V(X,-e,Z),V(X,rise,0),V(-X,rise,0),m);quad(V(X,-e,-Z),V(-X,-e,-Z),V(-X,rise,0),V(X,rise,0),m);for(const s of[-1,1])quad(V(s*w/2,0,s*d/2),V(s*w/2,0,-s*d/2),V(s*w/2,rise-.02,-.01*s),V(s*w/2,rise-.02,.01*s),b)})}

// ---------- บ้านใกล้: ซุ้มโค้งจริง เดินลอดได้ ----------
const HUE=['#e2a86c','#d3bb8a','#d08063','#e0c793','#c99a6c','#dcae78','#d99a86'];
function palazzina(n,k,ends=[],walk=false,hi=1.15){const w=8.6,h=4+3.2*(n-1),wall=ph('plaster',HUE[k%7]),tr=ph('stone','#e2d6bc'),clay=roofs()[k%2],lit=warm('#c79a6c',.34),st=k%3;
 const A=st==1?[[-3.05,.78,2.3],[-1.02,.78,2.3],[1.02,.78,2.3],[3.05,.78,2.3]]:[[-2.75,1.05,1.95],[0,1.05,1.95],[2.75,1.05,1.95]];wallArch(w,3.9,A,wall,0,.55);
 const px=st==1?[-4.06,-2.03,0,2.03,4.06]:[-4.1,-1.37,1.37,4.1];for(const x of px){block(st==1?.5:.74,.16,.66,tr,x,A[0][2]-.12,-.275);block(st==1?.56:.76,.4,.7,tr,x,0,-.275,{lo:.6})}
 if(walk)for(const x of px){const p=V(x,0,-.27).applyMatrix4(CTX);SOLID.push([p.x,p.z,.62])}
 block(w,3.9,2.9,lit,0,0,-4.5,{lo:.75,top:false});block(w,.12,3,plain('#5a4330',{emissive:'#6b3a18',emissiveIntensity:.35}),0,3.78,-1.6,{lo:1,hi:1});if(walk)for(let x=-3.8;x<=3.8;x+=.95)block(.16,.16,2.5,pl('#3c2a1c'),x,3.62,-1.75);
 floor('stone',-w/2,w/2,-3.05,0,.05,{tint:'#cbb9a0',step:2});
 pane(6,A[1][0],.05,1.5,2.7,-3,false);for(const x of[A[0][0],A[A.length-1][0]]){pane(2,x,.9,1.1,1.8,-3,rnd()<.75);block(1.4,.1,.2,tr,x,.8,-3)}
 lamp(0,2.75,-1.6,.8,.75);pool(0,-1.2,2.6,.42,.09);
 block(w+.04,.2,.34,tr,0,3.92,0);block(w,h-4,6,wall,0,4,-3,{top:false,lo:.95*hi,hi});
 const cell=[2,7,1][k%3],ww=[1.15,1.75,1.05][k%3],wh=[1.85,1.75,2][k%3],X=k%3==2?[-3,-1,1,3]:[-2.75,0,2.75];
 for(let r=0;r<n-1;r++){const y=4.6+r*3.2;for(const x of X){const mid=r==0&&k%4==1&&x==0;if(mid){pane(2,x,4.15,1.25,2.4);block(2.6,.14,.8,tr,x,4.05,.4);for(let q=-1.2;q<=1.21;q+=.3)block(.07,.6,.07,tr,x+q,4.19,.72);block(2.6,.09,.14,tr,x,4.79,.72)}
   else{pane(cell,x,y,ww,wh);block(ww+.3,.11,.24,tr,x,y-.11,.06);if(k%3==1)block(ww+.2,.16,.2,tr,x,y+wh+.03,.05);if(k%5==2&&r==0){block(ww,.22,.28,pl('#7a4a30'),x,y,.2);for(let q=-.4;q<=.4;q+=.2)block(.2,.2,.24,pl('#4f6b35'),x+q,y+.18,.2)}}}
  if(r<n-2)block(w,.1,.14,tr,0,y+2.65,.03)}
 for(let x=-4;x<4.2;x+=1.05)block(.16,.2,.55,pl('#4a3324'),x,h-.22,.24);gable(w,6,h,1.75,clay,wall,.5);
 const cx=(k%2?1:-1)*2.4;block(.7,2,.6,wall,cx,h+.4,-1.6);at(cx,h+2.4,-1.6,0,()=>{for(let q=0;q<4;q++)at(0,0,0,q*PI/2,()=>quad(V(-.35,0,.35),V(.35,0,.35),V(.62,.85,.62),V(-.62,.85,.62),wall));block(1.3,.1,1.3,tr,0,.85,0)}); // ปล่องไฟปากบานแบบเวเนโต
 for(const e of ends){at(e*w/2,0,-1.65,e*PI/2,()=>{wallArch(3.3,3.9,[[0,1.05,1.95]],wall,0,.4)});at(e*w/2,0,-3,e*PI/2,()=>{for(let r=0;r<n-1;r++)for(const x of[-1.5,1.5])pane(cell,x,4.6+r*3.2,ww,wh,.04);block(6,.2,.3,tr,0,3.92,0)});at(e*w/2,0,-4.5,e*PI/2,()=>pane(2,0,.9,1.1,1.8,.04,true))}}

// ---------- หอคอยยุคกลาง ----------
const brickT=()=>facade('1torre',{wall:'#b07a58',cell:2,bay:3.4,floor:5.2,kind:'brick',trim:'#c9b490',lit:.3,ww:.2,wh:.26});
function merlons(w,d,y,m,s=.8){for(const[lx,q,r]of[[w,d/2,0],[w,d/2,PI],[d,w/2,PI/2],[d,w/2,-PI/2]])at(0,y,0,r,()=>{const n=Math.max(2,Math.round(lx/s/2.1));for(let k=0;k<n;k++){const x=(k+.5)*lx/n-lx/2;block(s,s*1.2,.35,m,x,-.02,q-.17)}})}
function torre(x,z,w,fl,top='tent',ry=0){const b=brickT(),h=fl*5.2,p=ph('brick','#d9a784');mass(w,fl,w,b,x,z,{roof:'flat',ry,cap:'#b9a07c'});at(x,h,z,ry,()=>{block(w+.7,.5,w+.7,p,0,-.3,0);merlons(w+.6,w+.6,.2,p,.75);
 if(top!='flat'){for(const[a,c]of[[-1,-1],[1,-1],[-1,1],[1,1]])block(.8,3.2,.8,p,a*(w/2-1),0,c*(w/2-1));block(w-1.6,.5,w-1.6,p,0,3.2,0);block(w-3.2,2.6,w-3.2,plain('#ffb45c',{emissive:'#d9702a',emissiveIntensity:.55}),0,.2,0);geo(new T.ConeGeometry(w*.66,top=='spire'?w*1.7:w*.62,4).rotateY(PI/4),roofs()[0],0,3.7+(top=='spire'?w*.85:w*.31),0,8,5)}})}

// ---------- มหาวิหารนักบุญอันตน (Il Santo): หน้าอิฐ ซุ้มแหลม 4 ช่อง ระเบียงเสา โดม 8 ลูก หอระฆังแปดเหลี่ยม 2 หอ ----------
const santoFront=()=>split('1santo',1024,1024,(g,e,w,h)=>{const u=w/27;g.clearRect(0,0,w,h);g.beginPath();g.moveTo(0,h);g.lineTo(0,h-16.2*u);g.lineTo(6.3*u,h-17*u);g.lineTo(13.5*u,h-22*u);g.lineTo(20.7*u,h-17*u);g.lineTo(27*u,h-16.2*u);g.lineTo(27*u,h);g.closePath();g.save();g.clip();g.fillStyle='#c08a62';g.fillRect(0,0,w,h);bricks(g,w,h,26,8);grain(g,w,h,240,.12);
 const Y=m=>h-m*u,white='#e9dcc2';
 for(const[x,W,H]of[[1,4.1,9.4],[6.3,4.1,9.4],[16.6,4.1,9.4],[21.9,4.1,9.4]]){for(const[p,c]of[[0,white],[.28,'#8f6044'],[.62,'#c99874'],[.8,'#5c3a2a']]){arch(g,(x+p)*u,Y(H-p),(W-2*p)*u,(H-p)*u,1);g.fillStyle=c;g.fill()}arch(g,(x+1.2)*u,Y(6.6),(W-2.4)*u,3.3*u,1);g.fillStyle='#1a1512';g.fill();arch(e,(x+1.3)*u,Y(6.4),(W-2.6)*u,3*u,1);fire(e,0,Y(6.4),1,3*u,'#ffce7c','#a8541a');for(let q=1;q<4;q++){e.fillStyle='#000';e.fillRect((x+1.3)*u,Y(6.4)+q*.75*u,W*u,3)}e.fillRect((x+W/2)*u-2,Y(6.4),4,3*u)}
 for(const[x,W,H,c]of[[11,5,7.6,white],[11.3,4.4,7.2,'#9a6a4a'],[11.75,3.5,6.5,white],[12,3,6.1,'#3a271b']]){arch(g,x*u,Y(H),W*u,H*u,0);g.fillStyle=c;g.fill()}arch(g,12*u,Y(6.1),3*u,1.7*u,0);g.fillStyle='#b98d52';g.fill();for(let k=0;k<6;k++){g.fillStyle=k%2?'#4b3222':'#553a27';g.fillRect((12+k*.5)*u,Y(4.3),.47*u,4.3*u)}arch(e,12*u,Y(6.1),3*u,1.7*u,0);fire(e,0,Y(6.1),1,1.7*u,'#a86a2c','#5c3010');
 g.fillStyle=white;g.fillRect(0,Y(10.3),w,.35*u);g.fillRect(0,Y(13.6),w,.35*u);g.fillStyle='#2a1c15';g.fillRect(.5*u,Y(13.2),26*u,2.9*u);e.fillStyle='rgba(200,95,30,.28)';e.fillRect(.5*u,Y(13.2),26*u,2.9*u);
 for(let k=0;k<19;k++){const x=(.6+k*1.365)*u;arch(g,x,Y(13.35),1.24*u,3*u,1);g.lineWidth=.2*u;g.strokeStyle=white;g.stroke();g.fillStyle=white;g.fillRect(x-.1*u,Y(12.4),.2*u,2.1*u);e.fillStyle='#000';e.fillRect(x-.1*u,Y(12.4),.2*u,2.1*u)}for(let k=0;k<78;k++){g.fillStyle=white;g.fillRect((.5+k*.335)*u,Y(11),.1*u,.7*u)}g.fillRect(.4*u,Y(11.1),26.2*u,.16*u);
 for(let k=0;k<40;k++){const x=k*.68;arch(g,x*u,Y(15),.5*u,.8*u,0);g.fillStyle='#8a5a40';g.fill()} // แนวซุ้มเล็กใต้ชายคา
 g.fillStyle=white;g.beginPath();g.arc(13.5*u,Y(17.4),1.75*u,0,7);g.fill();g.fillStyle='#1d1613';g.beginPath();g.arc(13.5*u,Y(17.4),1.4*u,0,7);g.fill();e.fillStyle='#ffb858';e.beginPath();e.arc(13.5*u,Y(17.4),1.4*u,0,7);e.fill();for(let k=0;k<12;k++){const a=k*TAU/12;for(const[q,c]of[[g,white],[e,'#000']]){q.strokeStyle=c;q.lineWidth=.12*u;q.beginPath();q.moveTo(13.5*u,Y(17.4));q.lineTo(13.5*u+Math.cos(a)*1.4*u,Y(17.4)+Math.sin(a)*1.4*u);q.stroke()}}
 for(const x of[8.9,16.3])for(const q of[0,.95]){arch(g,(x+q)*u,Y(17.6),.8*u,2.4*u,1);g.fillStyle='#1d1613';g.fill();g.strokeStyle=white;g.lineWidth=.12*u;g.stroke();arch(e,(x+q)*u,Y(17.5),.7*u,2.2*u,1);fire(e,0,Y(17.6),1,2.3*u)}
 g.restore();g.strokeStyle=white;g.lineWidth=.55*u;g.beginPath();g.moveTo(0,Y(16.05));g.lineTo(6.3*u,Y(16.8));g.lineTo(13.5*u,Y(21.8));g.lineTo(20.7*u,Y(16.8));g.lineTo(27*u,Y(16.05));g.stroke()},{alphaTest:.5});
const drum=()=>split('1drum',512,256,(g,e,w,h)=>{g.fillStyle='#bf8a64';g.fillRect(0,0,w,h);bricks(g,w,h,20,7);grain(g,w,h,60);g.fillStyle='#e6d8bc';g.fillRect(0,0,w,16);g.fillRect(0,h-14,w,14);for(let k=0;k<4;k++){const x=k*128+36;arch(g,x-8,44,72,h-70,0);g.fillStyle='#e6d8bc';g.fill();arch(g,x,54,56,h-86,0);g.fillStyle='#16120f';g.fill();if(k%2==0){arch(e,x+4,60,48,h-98,0);fire(e,0,60,1,h-98,'#ffcf80','#b85f1e')}}});
const lead=()=>drawn('1lead',256,128,(g,w,h)=>{g.fillStyle='#a6afb3';g.fillRect(0,0,w,h);grain(g,w,h,60,.16);for(let k=0;k<8;k++){g.fillStyle='rgba(20,30,40,.4)';g.fillRect(k*32,0,3,h);g.fillStyle='rgba(255,255,255,.25)';g.fillRect(k*32+3,0,3,h)}for(let y=0;y<h;y+=32){g.fillStyle='rgba(20,30,40,.2)';g.fillRect(0,y,w,2)}},{roughness:.62,metalness:.05},1);
const finial=(x,y,z,s=1)=>{const G=pl('#d8b25c');post(.22*s,.3*s,1.1*s,ph('stone','#e2d6bc'),x,y,z,5);geo(new T.SphereGeometry(.34*s,6,4),G,x,y+1.35*s,z);block(.1*s,1.3*s,.1*s,G,x,y+1.6*s,z);block(.75*s,.1*s,.1*s,G,x,y+2.3*s,z)};
function cupola(x,z,r,y,dh){geo(new T.CylinderGeometry(r,r,dh,20,1,true),drum(),x,y+dh/2,z,4,1);post(r+.28,r+.28,.35,ph('stone','#e2d6bc'),x,y+dh-.1,z,20);const p=[];for(let k=0;k<=8;k++){const a=k/8*PI/2;p.push(new T.Vector2(Math.max(.01,Math.cos(a)*r*1.02),Math.sin(a)*r*1.12+(k?r*.12:0)))}geo(new T.LatheGeometry(p,16),lead(),x,y+dh+.25,z,4,2);finial(x,y+dh+r*1.24+.1,z,r/4.2)}
const minaret=(x,z,r,y,h)=>{geo(new T.CylinderGeometry(r,r,h,8,1,true),drum(),x,y+h/2,z,2,Math.max(1,Math.round(h/5)));post(r*1.25,r*1.25,.3,ph('stone','#e2d6bc'),x,y+h,z,8);geo(new T.ConeGeometry(r*1.2,r*3.4,8),lead(),x,y+h+.3+r*1.7,z,4,2);finial(x,y+h+r*3.5,z,r*.45)};
function santo(){const b=facade('1mattone',{wall:'#b98360',cell:1,bay:4.4,floor:7.5,kind:'brick',trim:'#dccbaa',lit:.35,ww:.26,wh:.5}),br=ph('brick','#e0b08c'),w=stoneW(),clay=roofs()[0];
 quad(V(-13.5,0,0),V(13.5,0,0),V(13.5,27,0),V(-13.5,27,0),santoFront(),U4);
 mass(26.6,2,14,b,0,-7.3,{roof:'none'});mass(14,1,50,b,0,-32,{y:15,roof:'gable',rise:.1});quad(V(-13.3,15,-.2),V(13.3,15,-.2),V(13.3,15,-62),V(-13.3,15,-62),clay);at(0,15,-.3,0,()=>{block(13.6,1.8,12,br,0,0,-6);front(13.6,12,1.8,4.7,clay,br,.1)});
 mass(26.6,2,48,b,0,-38,{roof:'none'});mass(42,2,15,b,0,-37,{roof:'gable',rise:3,rm:clay});for(let z=-6;z>-60;z-=8.8)for(const s of[-1,1])block(1.6,17,1.4,br,s*13.7,0,z); // ครีบยันผนัง
 for(const[k,a]of[[.9,9],[.6,8],[.3,7]])block(a*2,.3,3.4-k*2,w,0,.3*(1-k)/.9-.3+.25,1.2-(1-k)*.6);
 cupola(0,-10.5,4.7,17,4.6);cupola(0,-23.5,4.9,17,5.6);cupola(-14.5,-37,4.3,17,4.6);cupola(14.5,-37,4.3,17,4.6);cupola(0,-50.5,4.8,17,6.4);cupola(0,-62,4,15,4.5);cupola(-9,-61,3,13,3.4);
 geo(new T.CylinderGeometry(5,5,7,16,1,true),drum(),0,20.5,-37,4,1);post(5.3,5.3,.4,w,0,24,-37,16);geo(new T.CylinderGeometry(3.9,4.4,3.4,16,1,true),drum(),0,26,-37,4,1);geo(new T.ConeGeometry(5,13.5,16),lead(),0,34.2,-37,5,5);finial(0,40.8,-37,1.5); // โดมกลางทรงกรวย
 for(const x of[-7.4,7.4]){minaret(x,-46.5,1.9,15,30);post(2.3,2.3,.4,w,x,31,-46.5,8);post(2.3,2.3,.4,w,x,39,-46.5,8)}minaret(-12.6,-1.2,.62,16,5);minaret(12.6,-1.2,.62,16,5);minaret(0,-1.2,.55,21.4,3.6);for(const x of[-5.4,5.4]){minaret(x,-17,.6,17,8);minaret(x,-30.5,.6,17,9)}
 for(const x of[-10.5,-5.2,5.2,10.5]){lamp(x-2.7*Math.sign(x)*(Math.abs(x)>9?1:-1)*.0,3.1,.35,.9,0);wash(x,.4,.12,5.5,8,.34)}wash(0,0,.14,8,10,.5);for(const x of[-2.4,2.4])lamp(x,3.4,.5,1,0);pool(0,4,9,.3)}
const stoneW=()=>ph('stone','#e2d6bc');

// ---------- Palazzo della Ragione: ระเบียงเสาสองชั้น ห้องโถงยาว และหลังคารูปท้องเรือคว่ำ ----------
const hallWall=()=>split('1salone',1024,512,(g,e,w,h)=>{const u=w/16;g.fillStyle='#d8ab88';g.fillRect(0,0,w,h);bricks(g,w,h,16,6);grain(g,w,h,160,.12);for(let k=0;k<4;k++){const x=k*4*u;g.fillStyle='#e8d9bd';g.fillRect(x,0,.35*u,h);arch(g,x+1.5*u,2.7*u,1.35*u,2.7*u,k%2);g.fillStyle='#e8d9bd';g.fill();arch(g,x+1.68*u,2.9*u,u,2.3*u,k%2);g.fillStyle='#1b1511';g.fill();if(k!=2){arch(e,x+1.72*u,2.95*u,.92*u,2.2*u,k%2);fire(e,0,2.95*u,1,2.2*u)}}
 for(let k=0;k<20;k++){arch(g,(k*.8+.08)*u,.75*u,.64*u,.95*u,0);g.fillStyle='#94664a';g.fill()}g.fillStyle='#ece0c6';g.fillRect(0,0,w,.4*u)});
function salone(){const W=56,D=19,w=stoneW(),bay=2.8,n=20,X=W/2;at(-31,0,36,PI,()=>{ // หน้าหันเข้าหาจัตุรัส (-z)
  const lit=portico(),rail=pl('#d9ccb0');for(const y of[0,5.2]){const A=[];for(let k=0;k<n;k++)A.push([(k+.5)*bay-X,y?1.12:1.08,y?2.5:2.9]);at(0,y,0,0,()=>{wallArch(W,y?4.4:5,A,ph('plaster',y?'#fff2dc':'#f6e2c0'),0,.5);
    quad(V(-X,0,-4.2),V(X,0,-4.2),V(X,4.9,-4.2),V(-X,4.9,-4.2),lit,{uv:[0,0,5,0,5,1,0,1]});if(!y)for(let k=1;k<n;k+=1)block(.8,.2,.7,w,k*bay-X,2.75,-.25,{top:false});else{for(let k=1;k<n;k++)block(.6,.22,.6,w,k*bay-X,2.35,-.25);block(W,.12,.3,w,0,1.05,.02);for(let k=0;k<n*4;k++)block(.1,.95,.1,rail,(k+.5)*bay/4-X,.1,.02)}
    for(let k=1;k<n;k+=3){lamp((k+.5)*bay-X,3.1,-1.8,.9,.6);if(!y)pool((k+.5)*bay-X,.6,3.6,.42)}});block(W+.4,.35,.6,w,0,y?9.55:4.95,.05)}
  block(W,.2,4.6,ph('plaster','#c9b28e'),0,4.95,-2.4);block(W,.25,4.8,roofs()[0],0,9.8,-2.4);for(const s of[-1,1])at(s*X,0,-2.3,s*PI/2,()=>{wallArch(4.6,5,[[0,1.4,2.9]],ph('plaster','#dcc6a2'),0,.4);at(0,5.2,0,0,()=>wallArch(4.6,4.4,[[0,1.4,2.4]],ph('plaster','#ecdcc0'),0,.4))});
  const H=hallWall(),Z0=-4.3,Z1=-4.3-D;for(const[a,b,l]of[[V(-X,0,Z0),V(X,0,Z0),W],[V(X,0,Z1),V(-X,0,Z1),W],[V(X,0,Z0),V(X,0,Z1),D],[V(-X,0,Z1),V(-X,0,Z0),D]]){const up=V(0,9,0),t=V(0,17,0);{const m4=V(0,4.2,0),u=Math.round(l/2.8)/4;quad(a,b,b.clone().add(m4),a.clone().add(m4),lit,{uv:[0,0,u,0,u,1,0,1]});quad(a.clone().add(m4),b.clone().add(m4),b.clone().add(up),a.clone().add(up),skins()[1],{uv:[0,0,u,0,u,.25,0,.25]})}quad(a.clone().add(up),b.clone().add(up),b.clone().add(t),a.clone().add(t),H,{uv:[0,0,Math.round(l/4)/4,0,Math.round(l/4)/4,1,0,1]})}
  at(0,17,Z0-D/2,0,()=>{block(W+.8,.4,D+.8,w,0,0,0);merlons(W+.6,D+.6,.4,w,.7);
   const M=drawn('1hull',512,256,(g,w,h)=>{g.fillStyle='#6f8088';g.fillRect(0,0,w,h);grain(g,w,h,150,.2);for(let k=0;k<16;k++){g.fillStyle='rgba(10,16,22,.5)';g.fillRect(k*32,0,3,h);g.fillStyle='rgba(220,235,245,.22)';g.fillRect(k*32+3,0,3,h)}for(let y=0;y<h;y+=64){g.fillStyle='rgba(10,16,22,.3)';g.fillRect(0,y,w,3)}},{roughness:.64},8);
   const P=[[1,0],[.985,.2],[.93,.42],[.82,.62],[.64,.8],[.4,.93],[.0,1]],R=11.5;for(let k=0;k<6;k++){const[p,a]=P[k],[q,b]=P[k+1],f=(t,h)=>[X-(1-t)*D/2*1.15,t*D/2,h*R+.4],[x0,z0,y0]=f(p,a),[x1,z1,y1]=f(q,b),e=q?0:.02;
    quad(V(-x0,y0,z0),V(x0,y0,z0),V(x1,y1,z1+e),V(-x1,y1,z1+e),M,{off:[0,y0]});quad(V(x0,y0,-z0),V(-x0,y0,-z0),V(-x1,y1,-z1-e),V(x1,y1,-z1-e),M,{off:[0,y0]});quad(V(x0,y0,z0),V(x0,y0,-z0),V(x1,y1,-z1-e),V(x1,y1,z1+e),M);quad(V(-x0,y0,-z0),V(-x0,y0,z0),V(-x1,y1,z1+e),V(-x1,y1,-z1-e),M)}
   for(const x of[-16,-5.5,5.5,16])finial(x,R+.2,0,1.1)})})}

// ---------- หอนาฬิกาดาราศาสตร์ (Torre dell'Orologio): รางลอดใต้ซุ้ม ----------
const dial=()=>drawn('1dial',512,512,(g,w)=>{const c=256;g.fillStyle='#e6d8ba';g.fillRect(0,0,w,w);const ring=(r,f)=>{g.fillStyle=f;g.beginPath();g.arc(c,c,r,0,7);g.fill()};ring(250,'#8f7440');ring(242,'#efe3c4');g.fillStyle='#3a2614';g.font='700 30px serif';g.textAlign='center';g.textBaseline='middle';const N=['I','II','III','IIII','V','VI','VII','VIII','VIIII','X','XI','XII'];
 for(let k=0;k<24;k++){const a=(k+1)*TAU/24+PI/2;g.save();g.translate(c+Math.cos(a)*217,c+Math.sin(a)*217);g.rotate(a+PI/2);g.fillText(N[k%12],0,0);g.restore()}ring(190,'#b08a3c');ring(182,'#1f4f96');g.fillStyle='#ffe9a8';for(let k=0;k<60;k++){const a=rnd()*TAU,r=60+rnd()*112;g.beginPath();g.arc(c+Math.cos(a)*r,c+Math.sin(a)*r,1+rnd()*3,0,7);g.fill()}
 g.strokeStyle='#d9b45a';g.lineWidth=4;for(const r of[170,128,64]){g.beginPath();g.arc(c,c,r,0,7);g.stroke()}for(let k=0;k<11;k++){const a=k*TAU/12;g.beginPath();g.moveTo(c+Math.cos(a)*128,c+Math.sin(a)*128);g.lineTo(c+Math.cos(a)*170,c+Math.sin(a)*170);g.stroke()}ring(60,'#2e6b57');ring(26,'#d8c07a');
 g.save();g.translate(c,c);g.rotate(-.7);g.fillStyle='#e8c15a';g.fillRect(-4,-205,8,205);g.beginPath();g.arc(0,-150,20,0,7);g.fill();g.fillStyle='#f2f0e6';g.beginPath();g.arc(0,92,14,0,7);g.fill();g.restore()},{emissive:new T.Color('#8f7a58'),emissiveIntensity:.75});
function orologio(){const w=stoneW(),p=ph('plaster','#d9b48c'),b=ph('brick','#d9a784');at(X,0,66,PI,()=>{wallArch(11,10,[[0,2.9,4.6]],w,0,8);for(const s of[-1,1])for(const x of[3.4,5.1]){post(.36,.42,8,w,s*x,.4,.42,10);block(.95,.4,.95,w,s*x,8.4,.42);block(1,.5,1,w,s*x,0,.42)}block(11.8,.9,1.5,w,0,8.9,.2);
  block(10.4,17,7.6,p,0,10,-4,{lo:.85});for(const s of[-1,1])block(.8,17,.5,w,s*4.9,10,.05);block(11,.4,8.4,w,0,19.6,-4);
  quad(V(-3.7,11.4,.05),V(3.7,11.4,.05),V(3.7,18.8,.05),V(-3.7,18.8,.05),dial(),U4);block(8,.35,.5,w,0,11,.1);block(8,.35,.5,w,0,18.85,.1);wash(0,8,.12,15,14,.42);
  for(const x of[-2.4,2.4])pane(2,x,21,1.6,3.6,-.1,true);pane(2,0,21,1.6,3.6,-.1,true);block(11.2,.6,8.6,w,0,26.8,-4);at(0,27.4,-4,0,()=>merlons(11,8.4,0,w,.8));
  geo(new T.CylinderGeometry(2.6,2.6,5,8,1,true),drum(),0,29.8,-4,2,1);post(3,3,.4,w,0,32.2,-4,8);geo(new T.SphereGeometry(2.7,14,7,0,TAU,0,PI/2),lead(),0,32.6,-4,4,2);finial(0,35.2,-4,1.1);
  for(const x of[-4.3,4.3])lamp(x,4.4,.7,1.1,0);pool(0,2,7,.35);spark(0,7,-4,1)});
 const f=skins();mass(17,4,9,f[2],-10.6,71,{y:4,ry:PI,roof:'gable',rise:2,rm:roofs()[0]});mass(20,4,9,f[2],19.4,71,{y:4,ry:PI,roof:'gable',rise:2,rm:roofs()[0]});for(const[x,W]of[[-10.6,17],[19.4,20]])quad(V(x+W/2,0,66.5),V(x-W/2,0,66.5),V(x-W/2,4,66.5),V(x+W/2,4,66.5),portico(),{uv:[0,0,1.5,0,1.5,1,0,1]})}

// ---------- รูปปั้นกัตตาเมลาตา (โดนาเตลโล ค.ศ. 1453) ----------
function gattamelata(x,z){const w=stoneW(),B=pl('#3f5a50');at(x,0,z,0,()=>{block(5.4,.4,3.4,w,0,0,0);block(4.6,.4,2.6,w,0,.4,0);block(3.6,4.6,1.8,w,0,.8,0,{lo:.7});block(4.1,.4,2.3,w,0,5.2,0);block(4,.2,2.2,w,0,1.2,0);pane(6,0,1.5,.9,2,.93,false);
  const o=G['@p1'].g.scene.getObjectByName('mount'),k=put(clone(o,0,5.6,0,PI/2,1.5),B);const n=k.attributes.position.count;k.computeVertexNormals();k.deleteAttribute('color');k.setAttribute('uv',new T.BufferAttribute(new Float32Array(n*2),2));k.setAttribute('color',new T.BufferAttribute(new Float32Array(n*3).fill(1),3));
  post(.3,.24,1,B,-.1,7.75,0,8);geo(new T.SphereGeometry(.2,8,6),B,-.1,9,0);for(const s of[-1,1]){block(.24,1.1,.2,B,.1,7.1,s*.42);block(.2,.75,.18,B,0,8,s*.36)}at(.1,8.3,.4,0,()=>block(1.3,.09,.09,B,.5,0,0))});pool(x,z+2.4,4,.3)}

// ---------- คลอง สะพาน และหอปราสาท ----------
const canal=()=>split('1water',512,512,(g,e,w,h)=>{g.fillStyle='#1d2f36';g.fillRect(0,0,w,h);for(let k=0;k<420;k++){g.fillStyle=`rgba(${rnd()<.5?'12,24,44':'140,165,175'},${.05+rnd()*.2})`;g.fillRect(rnd()*w,rnd()*h,2+rnd()*4,20+rnd()*70)}
  for(let k=0;k<15;k++){const y=k*34+8,s=k%2;for(let q=0;q<16;q++){e.fillStyle=`rgba(255,${150+rnd()*40},70,${(1-q/16)*.62})`;const x=s?w-q*14:q*14;e.fillRect(x-6,y+rnd()*8,12,3+rnd()*6)}}},{roughness:.3});
function bridge(x){const w=ph('stone','#dccfb2'),b=ph('brick','#d9a784'),W=5;at(x,0,-2,-PI/2,()=>{const N=16,L=8.6,top=t=>1.5*Math.sin(PI*(t*.5+.5)),un=t=>-1.45+2.35*Math.sqrt(Math.max(0,1-(t/.92)**2));
  for(let k=0;k<N;k++){const t0=-1+2*k/N,t1=t0+2/N,x0=t0*L/2,x1=t1*L/2,y0=Math.max(.02,top(t0)),y1=Math.max(.02,top(t1));for(const s of[-1,1]){const q=s*W/2,A=V(x0,un(t0),q),B=V(x1,un(t1),q),C=V(x1,y1+.85,q),E=V(x0,y0+.85,q);s>0?quad(A,B,C,E,b):quad(B,A,E,C,b);const i=s*(W/2-.3),c=[V(x0,y0,i),V(x1,y1,i),V(x1,y1+.85,i),V(x0,y0+.85,i)];s<0?quad(...c,b):quad(c[1],c[0],c[3],c[2],b);const a=V(x0,y0+.86,W/2*s),d=V(x1,y1+.86,W/2*s),f=V(x1,y1+.86,i),h=V(x0,y0+.86,i);s>0?quad(a,d,f,h,w):quad(d,a,h,f,w);
    const r=.26,A2=V(x0,un(t0),q+s*.05),B2=V(x1,un(t1),q+s*.05),C2=B2.clone().add(V(0,r,0)),E2=A2.clone().add(V(0,r,0));s>0?quad(A2,B2,C2,E2,w):quad(B2,A2,E2,C2,w)}
   quad(V(x0,y0,W/2),V(x1,y1,W/2),V(x1,y1,-W/2),V(x0,y0,-W/2),w,{lo:.8,hi:.8});quad(V(x0,un(t0),-W/2),V(x1,un(t1),-W/2),V(x1,un(t1),W/2),V(x0,un(t0),W/2),b,{lo:.35,hi:.35})}});for(const z of[-6.6,2.6]){block(.7,1.9,.7,w,x-2.4,0,z);lamp(x-2.4,2,z,1.1,0)}}
function castello(x,z){const p=ph('brick','#d9a784');mass(26,3,7,facade('1rocca',{wall:'#a87250',cell:2,bay:5,floor:4,kind:'brick',trim:'#c9b490',lit:.2,ww:.16,wh:.34}),x+4,z,{ry:-PI/2,roof:'flat',cap:'#b9a07c'});at(x+4,12,z,0,()=>merlons(7.4,26,.3,p,1));torre(x+6,z-1,11,7,'flat');at(x+6,36.4,z-1,0,()=>{block(7,4,7,p,0,0,0);merlons(7.4,7.4,4,p,.8)})}
function gate(z){const p=ph('brick','#d9a784'),w=stoneW(),f=facade('1mura',{wall:'#a87250',cell:2,bay:9,floor:9,kind:'brick',trim:'#c9b490',lit:0,ww:.04,wh:.1});for(const[x,W]of[[-48,92],[56,92]]){mass(W,1,3,f,x,z,{roof:'flat',cap:'#b9a07c'});at(x,9.3,z,0,()=>merlons(W,3,0,p,2.6))}
 at(X,0,z+5,0,()=>{wallArch(12,9,[[0,2.8,4.2]],p,0,10);block(12,9,10,p,0,9,-5);block(12.6,.5,10.6,w,0,8.8,-5);block(12.6,.5,10.6,w,0,18,-5);at(0,18.5,-5,0,()=>merlons(12.4,10.4,0,p,1));for(const x of[-3.4,0,3.4])pane(2,x,12,1.3,2.8,.05,true);geo(new T.ConeGeometry(7,5,4).rotateY(PI/4),roofs()[0],0,21.2,-5,8,5);for(const x of[-4,4])lamp(x,4,.4,1.3,0);pool(0,3,6,.35);wash(0,0,.1,14,12,.35)})}

PLACE[1]={sky:'night',own:1,tex:['cobble','plaster','stone','boards','gravel','brick'],area:[-26,1.9,-24,29],fog:[60,330],
 folk:[{m:'traveller',path:[[-3,14],[-20,14.5],[-20,27],[-5,27]],v:1.05},{m:'lady',path:[[-8.6,6],[-8.6,-15]],v:.9},{m:'lady',at:[-11.9,17.9],ry:2.9},{m:'traveller',at:[-22.6,18.2],ry:2.6}],
 tick(dt,t){if(water){water.map.offset.y=(t*.012)%1;water.map.offset.x=Math.sin(t*.25)*.03}if(boat){boat.position.y=-1.32+Math.sin(t*1.1)*.05;boat.rotation.z=Math.sin(t*.9)*.03;boat.position.x=15.5+Math.sin(t*.09)*1.6}if(haloMat)haloMat.opacity=.8+.1*Math.sin(t*7.3)*Math.sin(t*3.1)},
 go(){HALO.length=0;boat=null;const tr=stoneW(),W=ph('plaster','#c9a884');
 hemi.intensity*=1.42;sun.intensity=1.05;sun.position.set(7,15,3.5); // คืนพระจันทร์สว่าง ผนังฝั่งซ้ายรับแสง
 // พื้น: จัตุรัส ถนน ริมคลอง และพื้นเมืองไกล ๆ
 floor('cobble',-28,2.5,-62,42,0,{rough:.62,tint:'#d3c3b0',step:2.2});curb(ph('stone','#d6cab0'));
 far(()=>{const c={step:9,tint:'#bcae9c'};floor('cobble',-100,-27,-150,120,-.03,c);floor('cobble',-28,2.55,-150,-61,-.03,c);floor('cobble',-28,2.55,41,120,-.03,c);floor('cobble',5.1,7.6,-150,120,-.03,{step:3,tint:'#c4b5a2'});floor('cobble',7.5,100,-150,-5.9,-.03,c);floor('cobble',7.5,100,1.9,120,-.03,c);
  floor('gravel',2.5,5.15,39,120,0,{tint:'#a8a098',step:3});floor('gravel',2.5,5.15,-150,-59,0,{tint:'#a8a098',step:3});const wd=photo('boards','#7d6a5c'),iron=plain('#4a4a4e',{metalness:.85,roughness:.35});for(let z=38.2;z<64;z+=.9)block(2.4,.12,.25,wd,X,0,z,{lo:.5});for(let z=-59;z>-84;z-=.9)block(2.4,.12,.25,wd,X,0,z,{lo:.5});for(const x of[-.76,.76]){block(.09,.13,72,iron,X+x,.12,75);block(.09,.13,92,iron,X+x,.12,-105)}
  for(const[a,b,c2,d]of[[-330,330,-330,-150],[-330,330,120,330],[-330,-100,-150,120],[100,330,-150,120]])quad(V(a,-.05,d),V(b,-.05,d),V(b,-.05,c2),V(a,-.05,c2),pl('#5a5563'))});
 // แถบหินทางเดินข้ามจัตุรัส (Trachyte) และวงแสง
 floor('stone',-8.2,-5.6,8.8,33.6,.05,{tint:'#a99c8a',step:2});floor('stone',-8.2,-5.6,-62,-30,.05,{tint:'#a99c8a',step:2.4});floor('stone',-28,-8.2,20.4,22.2,.05,{tint:'#a99c8a',step:2.4});
 // บ้านซุ้มโค้งฝั่งซ้าย (เดินใต้ซุ้มได้)
 [3,4,3,4,3].forEach((n,k)=>L(4.4-k*8.6,()=>palazzina(n,k,k==0?[-1]:k==4?[1]:[],true)));for(let z=8.2;z>-30;z-=1.15)SOLID.push([-11.3,z,1.25]);for(let x=-10.9;x>-28;x-=1.15)SOLID.push([x,7.35,1.35]);SOLID.push([-10,-31,1.4],[-8.6,-31,1.4]);
 at(-17.6,0,8.7,0,()=>palazzina(4,5,[]));at(-26.2,0,8.7,0,()=>palazzina(3,1,[]));at(-34.8,0,8.7,0,()=>palazzina(4,2,[]));
 // ฝั่งขวาของราง เว้นช่องคลอง
 [[-13.3,3,3,[1]],[-21.9,4,0,[]],[-30.5,3,4,[]],[9.3,4,2,[-1]],[17.9,3,5,[]],[26.5,4,1,[]]].forEach(([z,n,k,e])=>RR(z,()=>palazzina(n,k,e,false,1.75)));
 // คลอง
 water=canal();const q=ph('stone','#cbbfa6');floor('cobble',7.4,16,-9,-6.4,.01,{tint:'#cdbca8',step:2});floor('cobble',7.4,16,2.4,5,.01,{tint:'#cdbca8',step:2});
 for(let x=7.5;x<76;x+=12)quad(V(x,-1.45,2),V(x+12,-1.45,2),V(x+12,-1.45,-6),V(x,-1.45,-6),water,{uv:[0,0,0,1,1,1,1,0]});
 quad(V(80,-2,-6),V(7.5,-2,-6),V(7.5,0,-6),V(80,0,-6),q);at(0,0,0,0,()=>{quad(V(7.5,-2,-6),V(80,-2,-6),V(80,0,-6),V(7.5,0,-6),q,{lo:.55});quad(V(80,-2,2),V(7.5,-2,2),V(7.5,0,2),V(80,0,2),q,{lo:.55});quad(V(7.5,-2,2),V(7.5,-2,-6),V(7.5,0,-6),V(7.5,0,2),q,{lo:.55})});
 block(72,.2,.5,tr,43.5,0,-6.2);block(72,.2,.5,tr,43.5,0,2.2);block(.5,.2,8,tr,7.4,0,-2);for(let x=8;x<26;x+=3)for(const z of[-6.2,2.2]){post(.09,.13,.75,tr,x,.2,z,8);if(x<23)wire(V(x,.85,z),V(x+3,.85,z),.16,pl('#2a2724'),6,.03)}for(let z=-5;z<2;z+=2){post(.09,.13,.75,tr,7.4,.2,z,8);if(z<1)wire(V(7.4,.85,z),V(7.4,.85,z+2),.12,pl('#2a2724'),6,.03)}
 for(let k=0;k<7;k++)block(.45,.22,1.6,tr,8+k*.42,-.24-k*.22,-5.15);far(()=>{prop('riverboat',12.4,.7,PI/2,1,-1.42);prop('oillamp',10.5,-7.4,0,1);prop('oillamp',14,3.6,PI,1);prop('barrel',9,3.7);prop('crate',9.9,4.1,.4);prop('sack',12,4);prop('basket2',8.6,-8.2,0,1.3)});spark(10.5,2.75,-7.4,1.3);pool(10.5,-7.4,3.2,.5,.05);spark(14,2.75,3.6,1.3);pool(14,3.6,3.2,.5,.05);
 {const o=G['@p1'].g.scene.getObjectByName('rowboat');if(!MAT.props)prop('jug',9.9,4.1,0,1,.75);boat=mesh(clone(o,0,0,0,PI/2,1.15),MAT.props,15.5,-1.32,-3.6);boat.userData.live=1}
 far(()=>{for(const s of[0,1])for(let x=20.4+s,k=0;x<74;x+=8.8,k++){const n=2+Math.floor(rnd()*2);s?casa(8.7,n,8,x+.0,9.2,PI):casa(8.7,n,8,x,-13.2,0);lamp(x-3,2.9,s?5.1:-9.1,.9,0)}bridge(29);castello(78,-2)});
 // ของในตลาดและชีวิตบนถนน
 prop('fountain',-3.4,-20.5,0,1.25);const fp=(n,x,z,r,s,y)=>{far(()=>prop(n,x,z,r,s,y));if(!y)SOLID.push([x,z,n=='stall'?1.35:n=='well'?1.6:.65])};fp('well',-14.5,25,2.3,1.35);for(const[x,z,r]of[[-12.3,16.2,0],[-16.6,16.4,.12],[-21,16.2,-.1],[-12.6,30.6,PI],[-18.4,30.4,PI-.1]]){fp('stall',x,z,r,1);at(x,0,z,r,()=>lamp(0,1.75,.2,1.1,.25));pool(x,z,3.4,.5)}
 for(const[n,x,z,r,s]of[['barrel',-6.4,-1.6,0,1],['crate',-6.4,-15.3,.4,1],['sack',-6.3,-11.6,0,1],['cart',-3.2,11.4,1.9,1],['olive',-6.5,-5.2,0,1.1],['olive',-6.5,-13.4,0,1],['table',-19,20,.2,1.2],['plank',-15.4,20,0,.7],['basket',-14.3,17.2,0,1.2],['crate',-24.8,14,.3,1],['sack',-24.3,14.8,1,1]])(z>12?fp:prop)(n,x,z,r,s);fp('jug',-19.2,20,0,1,.98);fp('jug',-18.7,20.1,1,.9,.98);fp('lantern',-19,19.9,.4,1,.98);spark(-19,1.2,19.9,.8);pool(-19,20,2.6,.4);
 for(const z of[8,-.2,-8.8,-17.4,-26])L(z>0?z:z,()=>{prop('torch',0,.02,0,1,2.55);spark(0,3.1,.42,1);wash(0,1.5,.05,3,3.6,.55);pool(0,1.4,2.4,.36)});
 far(()=>{
  // บ้านต่อเนื่องสองข้างทาง แล้วตัวเมืองทุกทิศ
  for(let z=-39.2;z>-128;z-=8.7)casa(8.65,2+Math.floor(rnd()*3),8,13,z,-PI/2);for(let z=35.2;z<62;z+=8.7)casa(8.65,2+Math.floor(rnd()*2),8,13,z,-PI/2);
  casa(9,3,14,-62.5,14,PI/2);casa(9,2,14,-62.5,23,PI/2);casa(9,3,14,-62.5,32,PI/2);for(let x=-43.5;x>-58;x-=8.7)casa(8.65,2+Math.floor(rnd()*2),8,x,4.6,0);
  for(let z=-34;z>-56;z-=8.7)casa(8.65,3,8,-36,z,PI/2);for(let x=-17.6;x>-32;x-=8.7)casa(8.65,2+Math.floor(rnd()*2),6,x,-26.9,PI);
  casa(18,3,11,-44,-62,0);casa(18,2,11,-44,-78,0);
  const busy=[[-64,8,-4,72],[-33,9,-118,-24],[-15,20,-60,80],[5,24,-150,120],[10,95,-20,16],[22,46,-52,-22],[-60,-26,-90,-24]],keep=(x,z)=>!busy.some(([a,b,c,d])=>x>a&&x<b&&z>c&&z<d);
  town([[-98,99,-131,-14],[-98,99,-14,118]],[(x,z,w,d,r)=>casa(w,2+Math.floor(rnd()*2.6),d,x,z,rnd()<.5?0:PI)],{lot:11.2,deep:10,street:7,keep});
  // Palazzo Bo (มหาวิทยาลัย) ลานเสากับหอระฆัง
  mass(22,3,22,facade('1bo',{wall:'#d9c6a0',cell:0,bay:3.2,floor:4.4,trim:'#efe6d0',lit:.55,ww:.34,wh:.56}),33.5,-36,{roof:'hip',rise:3,rm:roofs()[0]});torre(29,-27.5,6.4,7,'tent');
  torre(-21,-6,6,7,'spire');torre(-46,-13,7,8,'flat');torre(30,24,6,7,'tent');torre(47,34,7,8,'spire');torre(-68,40,7,9,'tent');torre(-20,88,7,8,'tent');torre(24,-74,6,7,'spire');torre(50,-66,7,8,'flat');torre(29,86,6,8,'flat');torre(-54,-50,6,7,'tent');torre(60,-24,6,6,'tent');torre(-5.5,60.5,6.6,8,'tent');
  cupola(-74,66,7,18,5);mass(16,2,24,facade('1mattone'),-74,66,{roof:'gable',rise:4,ry:0});
  at(-12.5,0,-52,0,santo);gattamelata(-3.6,-39);salone();orologio();gate(-135);
  for(let x=-42;x<0;x+=8)lamp(x-16,2.9,9.1,.8,0);for(const[x,z]of[[-24,-36],[-24,-45],[-10,-48]]){prop('oillamp',x,z);spark(x,2.75,z,1.4);pool(x,z,3.4,.45)}});
 for(const[x,z]of[[-10,22.6],[-24.6,30],[-.2,24]]){prop('oillamp',x,z,PI/2);spark(x,2.75,z,1.4);pool(x,z,3.6,.6,.06)}
 for(const z of[-14,-5,4])pool(1.7,z,3.2,.22,.06);
 lamps('oillamp',1);moon(22,74,-122,34);skyline('night',[{y:.36,a:.24,f:4,k:.22,t:''},{y:.24,a:.16,f:3,k:.4,t:'t'}],24);
 // จุดเรืองของโคมทุกดวง
 if(!haloMat){glow(0,-9,0,.01);haloMat=new T.PointsMaterial({map:MAT.glow,color:lin('#ffb060'),size:2.3,transparent:true,depthWrite:false,fog:false,vertexColors:true,blending:T.AdditiveBlending,opacity:.85})}
 if(!halo){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(HALO.flatMap(p=>p.slice(0,3)),3));g.setAttribute('color',new T.Float32BufferAttribute(HALO.flatMap(p=>[p[3],p[3],p[3]]),3));halo=new T.Points(g,haloMat);halo.frustumCulled=false;halo.renderOrder=5}world.add(halo);merge()}};
}
