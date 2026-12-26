// ฉากของแต่ละสถานี: พื้น ตึก ต้นไม้ ท้องฟ้า และแสง (index.html เรียก scenery(n) ตอนถึงสถานี)
// Everything still is collected by put() and joined into one mesh per material by flush(), so phones draw little.
const T=THREE,PIC={},MAT={},tl=new T.TextureLoader(),lin=c=>new T.Color(c).convertSRGBToLinear();
let seed=1,SOLID=[];const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
function pic(f,srgb=true){return PIC[f]||(PIC[f]=tl.loadAsync('scenery/'+f).then(x=>{x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=4;if(srgb)x.encoding=T.sRGBEncoding;return PIC[f].t=x},e=>{delete PIC[f];throw e}))}

// คืนหน่วยความจำของภาพทั้งหมดทุกครั้งที่เปลี่ยนฉาก ฉากใหม่จะสร้างหรือส่งภาพเข้าการ์ดจอเองเมื่อใช้ ไม่งั้นมือถือจะเต็มแล้วปิดเกมก่อนถึงสถานีสุดท้าย
// The material is dropped without dispose() on purpose: its compiled shader stays cached, so the next scene appears faster.
const wipe=x=>{x.dispose();if(x.isCanvasTexture&&x.image)x.image.width=x.image.height=0};
function purge(){for(const k in MAT){const m=MAT[k];if(m.isTexture)continue;for(const q of['map','emissiveMap','normalMap','alphaMap'])if(m[q]&&m[q]!==MAT.glow&&m[q]!==MAT.puff)wipe(m[q]);NOCAST.delete(m);FLOORS.delete(m);delete MAT[k]}for(const f in PIC)if(PIC[f].t&&!HELD.has(f))PIC[f].t.dispose();HELD.clear()}
// ส่งภาพของเมืองถัดไปเข้าการ์ดจอทีละภาพระหว่างอยู่ในอุโมงค์ พอถึงแล้วเมืองขึ้นทันที (ในอุโมงค์ไม่มีเมืองเก่าค้าง หน่วยความจำจึงว่าง)
const HELD=new Set();
async function ahead(n){await ready(n);for(const[f]of picsOf(n)){const t=PIC[f].t;try{await t.image.decode()}catch(e){}if(mode!='warp'||next!=n)return;R.initTexture(t);HELD.add(f);await new Promise(requestAnimationFrame)}}

// ---------- วัสดุ ----------
const SIZE={brick:1.5,stone:2.2,cobble:2.6,paving:3.2,plaster:4,grass:3,ground:3,gravel:2.4,boards:2,tiles:2.6}; // metres covered by one picture
function photo(n,tint='#fff',o={}){const k=n+tint+JSON.stringify(o);if(MAT[k])return MAT[k];
 const m=MAT[k]=new T.MeshStandardMaterial({map:PIC[n+'.jpg'].t,normalMap:PIC[n+'-n.jpg'].t,color:lin(tint),roughness:.9,vertexColors:true,...o});m.userData={keep:1,m:SIZE[n]};return m}
function drawn(k,w,h,draw,o={},m=1){if(MAT[k])return MAT[k];const[e,g]=canvas(w,h);draw(g,w,h);const x=new T.CanvasTexture(e);x.encoding=T.sRGBEncoding;x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=4;
 const M=MAT[k]=new T.MeshStandardMaterial({map:x,roughness:.8,vertexColors:true,...o});if(o.emissive)M.emissiveMap=x;M.userData={keep:1,m};return M}
const plain=(c,o={})=>{const k='p'+c+JSON.stringify(o);if(MAT[k])return MAT[k];const m=MAT[k]=new T.MeshStandardMaterial({color:lin(c),roughness:.8,vertexColors:true,...o});if(o.emissive)m.emissive=lin(o.emissive);m.userData={keep:1,m:1};return m};
const roofing=(tint,wave)=>drawn('roof'+tint+wave,256,256,(g,w,h)=>{g.fillStyle=tint;g.fillRect(0,0,w,h);const n=wave?8:6,r=8;for(let y=0;y<r;y++)for(let x=-1;x<=n;x++){const X=(x+(wave?0:y%2/2))*w/n,Y=y*h/r,W=w/n,H=h/r;
 g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,235,210'},${rnd()*.16})`;g.fillRect(X,Y,W,H);const s=g.createLinearGradient(0,Y,0,Y+H);s.addColorStop(0,'rgba(0,0,0,.5)');s.addColorStop(.25,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(255,255,255,.1)');g.fillStyle=s;g.fillRect(X,Y,W,H);
 if(wave){const v=g.createLinearGradient(X,0,X+W,0);v.addColorStop(0,'rgba(0,0,0,.45)');v.addColorStop(.5,'rgba(255,255,255,.16)');v.addColorStop(1,'rgba(0,0,0,.4)');g.fillStyle=v;g.fillRect(X,Y,W,H)}else{g.fillStyle='rgba(0,0,0,.4)';g.fillRect(X,Y,2,H)}}},{roughness:.75},1.9);

const siding=tint=>drawn('side'+tint,256,512,(g,w,h)=>{g.fillStyle=tint;g.fillRect(0,0,w,h);for(let k=0;k<12;k++){const y=k*h/12,H=h/12;g.fillStyle=`rgba(${rnd()<.5?'60,45,30':'255,255,255'},${rnd()*.12})`;g.fillRect(0,y,w,H);const s=g.createLinearGradient(0,y,0,y+H);s.addColorStop(0,'rgba(0,0,0,.42)');s.addColorStop(.16,'rgba(0,0,0,.04)');s.addColorStop(.9,'rgba(255,255,255,.1)');s.addColorStop(1,'rgba(0,0,0,.25)');g.fillStyle=s;g.fillRect(0,y,w,H);for(let q=0;q<14;q++){g.fillStyle='rgba(70,50,30,.05)';g.fillRect(rnd()*w,y+rnd()*H,30+rnd()*90,1)}g.fillStyle='rgba(0,0,0,.3)';g.fillRect(rnd()*w,y,1.5,H)}},{roughness:.85},1.9);
// หน้าต่างและประตูทุกแบบอยู่ในภาพเดียว: 0 กรอบขาว 1 โค้งแหลม 2 โค้งมน 3 สมัยใหม่ 4 โรงงาน 5 ประตูบ้าน 6 ประตูไม้โค้ง 7 บานเกล็ดไม้
function openings(g,lit){const cell=(n,f)=>{g.save();g.translate(n%4*256,Math.floor(n/4)*512);g.beginPath();g.rect(0,0,256,512);g.clip();f();g.restore()};
 const shape=(t,p)=>{const x=p,X=256-p,y=508;g.beginPath();g.moveTo(x,y);if(t=='rect'){g.lineTo(x,p);g.lineTo(X,p)}else if(t=='round'){g.lineTo(x,128);g.arc(128,128,128-p,Math.PI,0)}else if(t=='flat'){g.lineTo(x,50);g.quadraticCurveTo(128,p-20,X,50)}else{g.lineTo(x,200);g.quadraticCurveTo(x+14,70,128,p);g.quadraticCurveTo(X-14,70,X,200)}g.lineTo(X,y);g.closePath()};
 const glass=()=>{const s=g.createLinearGradient(0,0,160,512);if(lit){s.addColorStop(0,'#ffd58a');s.addColorStop(.6,'#ffb04e');s.addColorStop(1,'#c96f20')}else{s.addColorStop(0,'#5d7180');s.addColorStop(.3,'#2c3841');s.addColorStop(1,'#12181d')}return s};
 const bars=(c,nx,ny,w,top=0)=>{g.fillStyle=c;for(let k=1;k<nx;k++)g.fillRect(k*256/nx-w/2,0,w,512);for(let k=1;k<ny;k++)g.fillRect(0,top+k*(512-top)/ny-w/2,256,w)};
 const win=(n,t,frame,nx,ny,w,more)=>cell(n,()=>{shape(t,0);g.fillStyle=lit?'#000':frame;g.fill();shape(t,16);g.save();g.clip();g.fillStyle=glass();g.fillRect(0,0,256,512);if(more)more();bars(lit?'#000':frame,nx,ny,w);g.restore()});
 const curtain=()=>{for(const[a,b]of[[16,66],[190,240]]){const s=g.createLinearGradient(a,0,b,0);const c=lit?'255,190,110':'205,196,178';s.addColorStop(0,`rgba(${c},.75)`);s.addColorStop(.5,`rgba(${c},.45)`);s.addColorStop(1,`rgba(${c},.65)`);g.fillStyle=s;g.fillRect(a,0,b-a,512)}};
 win(0,'rect','#e4dfd2',3,4,9,()=>{curtain();if(!lit){g.fillStyle='#0008';g.fillRect(0,262,256,10)}});
 win(1,'point','#b7ab93',2,1,14,()=>{g.strokeStyle=lit?'#0009':'#0b0d10';g.lineWidth=2.5;for(let k=-20;k<20;k++){g.beginPath();g.moveTo(k*32,0);g.lineTo(k*32+300,512);g.moveTo(k*32+300,0);g.lineTo(k*32,512);g.stroke()}});
 win(2,'round','#6d5138',2,3,12);win(3,'rect','#8d949a',2,2,10);
 win(4,'flat','#59554d',5,8,6,()=>{for(let k=0;k<22;k++){g.fillStyle=lit?`rgba(0,0,0,${rnd()*.6})`:`rgba(${rnd()<.6?'0,0,0':'190,205,210'},${rnd()*.35})`;g.fillRect(Math.floor(rnd()*5)*51,Math.floor(rnd()*8)*64,51,64)}});
 cell(5,()=>{if(lit){g.fillStyle='#000';g.fillRect(0,0,256,512);g.fillStyle='#ffb95c';g.fillRect(40,26,176,60);return}g.fillStyle='#d9d3c4';g.fillRect(0,0,256,512);g.fillStyle='#26323a';g.fillRect(40,26,176,60);g.fillStyle='#27433a';g.fillRect(28,100,200,412);for(const[x,y,h]of[[50,122,110],[140,122,110],[50,256,90],[140,256,90],[50,370,110],[140,370,110]]){g.fillStyle='#16281f';g.fillRect(x,y,66,h);g.fillStyle='#35574b';g.fillRect(x+6,y+6,60,h-6)}g.fillStyle='#d8b458';g.beginPath();g.arc(208,312,8,0,7);g.fill()});
 cell(6,()=>{shape('round',0);g.fillStyle=lit?'#000':'#8c8069';g.fill();if(lit)return;shape('round',20);g.clip();for(let k=0;k<8;k++){g.fillStyle=['#4a3220','#553a25','#43301f'][k%3];g.fillRect(20+k*27,0,26,512)}g.fillStyle='#17181a';for(const y of[190,400])g.fillRect(20,y,190,16);g.beginPath();g.arc(206,300,10,0,7);g.fill()});
 cell(7,()=>{g.fillStyle=lit?'#000':'#cbbd9f';g.fillRect(0,0,256,512);g.fillStyle=glass();g.fillRect(70,20,116,480);if(lit)return;g.fillStyle='#8c7a5e';g.fillRect(124,20,8,480);g.fillRect(70,240,116,8);for(const x of[4,190]){g.fillStyle='#3f5a45';g.fillRect(x,14,62,490);for(let y=24;y<496;y+=14){g.fillStyle='#24382b';g.fillRect(x+7,y,48,6)}}})}
let NIGHT=false;
const panes=(lit=false)=>lit?drawn('panesLit',1024,1024,g=>openings(g,true),{emissive:new T.Color(1,1,1),emissiveIntensity:1.1,roughness:.6}):drawn('panes',1024,1024,g=>openings(g,false),{roughness:.28,alphaTest:.5});

// ---------- ตัวต่อรูปทรง: ทุกอย่างประกอบจาก quad() ----------
let FAR=false,FARB=new Map(),BATCH=new Map(),CTX=new T.Matrix4();const NOCAST=new Set(),FLOORS=new Set();
function put(geo,mat){geo.applyMatrix4(CTX);const B=FAR?FARB:BATCH;if(!B.has(mat))B.set(mat,[]);B.get(mat).push(geo);return geo}
// ของไกล: วาดอย่างเดียว ไม่ทอดเงา จึงเบากว่ามาก ใช้ far(()=>{...}) กับทุกอย่างที่ห่างผู้เล่นเกิน ~25 เมตร
function far(fn){const o=FAR;FAR=true;fn();FAR=o}
function at(x,y,z,ry,fn,s=1){const old=CTX;CTX=old.clone().multiply(new T.Matrix4().compose(new T.Vector3(x,y,z),new T.Quaternion().setFromAxisAngle(new T.Vector3(0,1,0),ry),new T.Vector3(s,s,s)));fn();CTX=old}
function flush(){for(const B of[BATCH,FARB])B.forEach((list,mat)=>{const has=k=>list[0].attributes[k];let vs=0,is=0;for(const g of list){vs+=g.attributes.position.count;is+=g.index?g.index.count:g.attributes.position.count}
  const P=new Float32Array(vs*3),N=has('normal')&&new Float32Array(vs*3),U=has('uv')&&new Float32Array(vs*2),C=mat.vertexColors&&new Float32Array(vs*4).fill(1),I=new(vs>65535?Uint32Array:Uint16Array)(is);let a=0,b=0;
  for(const g of list){const p=g.attributes.position,q=g.attributes.color,n=p.count;P.set(p.array,a*3);if(N)N.set(g.attributes.normal.array,a*3);if(U)U.set(g.attributes.uv.array,a*2);
   if(C&&q)for(let k=0;k<n;k++)for(let j=0;j<q.itemSize;j++)C[(a+k)*4+j]=q.array[k*q.itemSize+j];
   if(g.index)for(let k=0;k<g.index.count;k++)I[b++]=g.index.array[k]+a;else for(let k=0;k<n;k++)I[b++]=k+a;a+=n;g.dispose()}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));if(N)g.setAttribute('normal',new T.BufferAttribute(N,3));if(U)g.setAttribute('uv',new T.BufferAttribute(U,2));if(C)g.setAttribute('color',new T.BufferAttribute(C,4));g.setIndex(new T.BufferAttribute(I,1));
  const m=mesh(g,mat,0,0,0);m.userData.live=1;if(NOCAST.has(mat)||B==FARB)m.castShadow=false;m.renderOrder=mat.userData.under||(FLOORS.has(mat)?1:0)});BATCH=new Map();FARB=new Map()}
const V=(x,y,z)=>new T.Vector3(x,y,z),mid=(a,b)=>a.clone().add(b).multiplyScalar(.5);
// a ล่างซ้าย, b ล่างขวา, c บนขวา, d บนซ้าย (มองจากด้านหน้า); ลายคิดเป็นเมตรจึงไม่ยืด
function quad(a,b,c,d,mat,{uv,lo=1,hi=1,off=[0,0]}={}){const g=new T.BufferGeometry(),e=b.clone().sub(a),f=d.clone().sub(a),n=e.clone().cross(f).normalize(),m=mat.userData.m||1,w=e.length()/m,h=f.length()/m,s=c.clone().sub(d).length()/m,x=off[0]/m,y=off[1]/m;
 g.setAttribute('position',new T.Float32BufferAttribute([a,b,c,d].flatMap(p=>[p.x,p.y,p.z]),3));g.setAttribute('normal',new T.Float32BufferAttribute([n,n,n,n].flatMap(p=>[p.x,p.y,p.z]),3));
 g.setAttribute('uv',new T.Float32BufferAttribute(uv||[x,y,x+w,y,x+(w+s)/2,y+h,x+(w-s)/2,y+h],2));if(mat.vertexColors)g.setAttribute('color',new T.Float32BufferAttribute([lo,lo,hi,hi].flatMap(v=>[v,v,v]),3));g.setIndex([0,1,2,0,2,3]);return put(g,mat)}
function block(w,h,d,mat,x=0,y=0,z=0,{lo=1,hi=1,top=true}={}){const X=w/2,Z=d/2,p=(i,j,k)=>V(x+i*X,y+j*h,z+k*Z),o={lo,hi,off:[x+z,y]}; // y is the underside
 quad(p(-1,0,1),p(1,0,1),p(1,1,1),p(-1,1,1),mat,o);quad(p(1,0,-1),p(-1,0,-1),p(-1,1,-1),p(1,1,-1),mat,o);quad(p(1,0,1),p(1,0,-1),p(1,1,-1),p(1,1,1),mat,o);quad(p(-1,0,-1),p(-1,0,1),p(-1,1,1),p(-1,1,-1),mat,o);
 if(top)quad(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),mat,{lo:hi,hi});if(y>.3)quad(p(-1,0,-1),p(1,0,-1),p(1,0,1),p(-1,0,1),mat,{lo:lo*.7,hi:lo*.7})}
function geo(g,mat,x=0,y=0,z=0,u=1,v=1){const m=mat.userData.m||1,q=g.attributes.uv;for(let k=0;k<q.count;k++)q.setXY(k,q.getX(k)*u/m,q.getY(k)*v/m);g.translate(x,y,z);return put(g,mat)}
const post=(a,b,h,mat,x,y,z,n=12)=>geo(new T.CylinderGeometry(a,b,h,n),mat,x,y+h/2,z,6*b,h);
function wallArch(w,h,arches,mat,z=0,d=.45,x0=0){const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(w/2,h);s.lineTo(-w/2,h);for(const[x,r,y]of arches){const o=new T.Path();o.moveTo(x-r,.01);o.lineTo(x-r,y);o.absarc(x,y,r,Math.PI,0,true);o.lineTo(x+r,.01);o.lineTo(x-r,.01);s.holes.push(o)}
 const g=new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false,curveSegments:10}),m=mat.userData.m||1;const q=g.attributes.uv;for(let k=0;k<q.count;k++)q.setXY(k,q.getX(k)/m,q.getY(k)/m);g.translate(x0,0,z-d);put(g,mat)}
function pane(cell,x,y,w,h,z=.03,lit=NIGHT&&rnd()<.42){const c=cell%4/4,r=1-Math.floor(cell/4)/2;quad(V(x-w/2,y,z),V(x+w/2,y,z),V(x+w/2,y+h,z),V(x-w/2,y+h,z),panes(lit),{uv:[c+.002,r-.499,c+.248,r-.499,c+.248,r-.001,c+.002,r-.001]})}
function gable(w,d,y,rise,rm,wm,over=.35,z=0){const X=w/2,k=rise/(d/2),e=over*k,f=V,Z0=z,Z1=z-d,zm=z-d/2; // สันหลังคาขนานหน้าตึก
 quad(f(-X-over,y-e,Z0+over),f(X+over,y-e,Z0+over),f(X+over,y+rise,zm),f(-X-over,y+rise,zm),rm);quad(f(X+over,y-e,Z1-over),f(-X-over,y-e,Z1-over),f(-X-over,y+rise,zm),f(X+over,y+rise,zm),rm);
 quad(f(-X-over,y-e-.14,Z0+over),f(X+over,y-e-.14,Z0+over),f(X+over,y-e,Z0+over),f(-X-over,y-e,Z0+over),wm,{lo:.5,hi:.5});quad(f(-X-over,y-e-.02,Z0),f(X+over,y-e-.02,Z0),f(X+over,y-e-.02,Z0+over),f(-X-over,y-e-.02,Z0+over),wm,{lo:.35,hi:.35});
 const A=X+over,h=.14;for(const[q,g]of[[Z0+over,1],[Z1-over,-1]]){const a=f(-A,y-e-h,q),b=f(A,y-e-h,q),c=f(A,y+rise-h,zm),d=f(-A,y+rise-h,zm),o={lo:.42,hi:.42};g>0?quad(b,a,d,c,wm,o):quad(a,b,c,d,wm,o);const u=V(0,h,0);for(const s of[-1,1]){const l=f(s*A,y-e-h,q),t=f(s*A,y+rise-h,zm),k=[l,t,t.clone().add(u),l.clone().add(u)];s*g>0?quad(...k,wm,{lo:.8,hi:.8}):quad(k[1],k[0],k[3],k[2],wm,{lo:.8,hi:.8})}}
 quad(f(X,y,Z0),f(X,y,Z1),f(X,y+rise,zm),f(X,y+rise-.01,zm),wm);quad(f(-X,y,Z1),f(-X,y,Z0),f(-X,y+rise,zm),f(-X,y+rise-.01,zm),wm)}
function front(w,d,y,rise,rm,wm,over=.4,z=0){at(0,0,z-d/2,Math.PI/2,()=>gable(d,w,y,rise,rm,wm,over,w/2))} // จั่วหันหน้าเข้าหาคนดู
function house({w=6,d=7,h=6,wall,trim,rm,roof='gable',rise=2,rows=2,cols=3,cell=0,ww=1,wh=1.7,first=.95,door=5,doorAt=Math.floor(cols/2),dw=1.15,dh=2.35,chim=1,base=.45,cornice=true,sills=true}){
 block(w,h,d,wall,0,0,-d/2,{lo:.72,top:false});if(base)block(w+.08,base,d+.08,trim,0,0,-d/2,{lo:.6,hi:.85});
 const fh=h/rows;for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=(c-(cols-1)/2)*w/cols,y=r*fh+first;if(!r&&c==doorAt&&door!=null){pane(door,x,.02,dw,dh,.05,NIGHT);block(dw+.5,.12,.5,trim,x,0,.2);if(sills)block(dw+.4,.2,.22,trim,x,dh+.05,.06);continue}
  pane(cell,x,y,ww,wh);if(sills){block(ww+.26,.1,.2,trim,x,y-.1,.06);if(cell!=1&&cell!=2)block(ww+.3,.2,.1,trim,x,y+wh,.03)}}
 if(cornice)block(w+.12,.18,.16,trim,0,h-.2,.06);
 if(roof=='gable')gable(w,d,h,rise,rm,wall);else if(roof=='front')front(w,d,h,rise,rm,wall);else{block(w+.3,.3,.3,trim,0,h,0);block(w,.7,.3,wall,0,h+.2,-.1);block(w+.1,.12,.45,trim,0,h+.9,-.1)}
 for(let k=0;k<chim;k++){const x=(k?-1:1)*(w/2-.6),y=h+(roof=='gable'?rise*.55:.2);block(.75,rise*.75+.9,.75,wall,x,y,-d/2);block(.9,.14,.9,trim,x,y+rise*.75+.9,-d/2);for(const e of[-.18,.18])post(.1,.13,.4,plain('#8a4a30'),x+e,y+rise*.75+1.04,-d/2,8)}}

// ---------- เมืองรอบ ๆ: ตึกทั้งหลังใช้ภาพผนังเดียว (4 ช่อง x 4 ชั้น) จึงวางได้หลายร้อยหลังโดยไม่หนักเครื่อง ----------
// facade(name,{wall,cell,bay,floor,trim,kind,lit}): cell = แบบหน้าต่าง 0-7 (ดู openings) bay/floor = ความกว้างช่อง/ความสูงชั้นเป็นเมตร kind = brick|stone|plaster|board|glass lit = สัดส่วนหน้าต่างที่เปิดไฟ
function facade(name,{wall='#b08060',cell=0,bay=2.6,floor:fh=3.2,trim='#d8ccb4',kind='plaster',lit=0,ww=.42,wh=.58,every=1}={}){const k='F'+name;if(MAT[k])return MAT[k];
 const W=1024,[e,g]=canvas(W,W),[e2,g2]=canvas(W/2,W/2),S=W/4,dark=panes(false).map.image,glowing=lit?panes(true).map.image:null;g.fillStyle=wall;g.fillRect(0,0,W,W);g2.fillStyle='#000';g2.fillRect(0,0,W,W);
 const cw=S/bay,ch=S/fh,line=(c,x,y,a,b)=>{g.fillStyle=c;g.fillRect(x,y,a,b)};
 if(kind=='brick'||kind=='stone'){const h=(kind=='brick'?.11:.36)*ch,w=(kind=='brick'?.32:.75)*cw;for(let y=0,r=0;y<W;y+=h,r++)for(let x=-(r%2)*w/2;x<W;x+=w){line(`rgba(${rnd()<.5?'0,0,0':'255,235,215'},${rnd()*.17})`,x,y,w,h);line('rgba(0,0,0,.2)',x,y,w,1);line('rgba(0,0,0,.16)',x,y,1,h)}}
 if(kind=='board')for(let y=0;y<W;y+=.17*ch)line('rgba(0,0,0,.25)',0,y,W,2);
 for(let n=0;n<900;n++)line(`rgba(${rnd()<.6?'0,0,0':'255,245,225'},${rnd()*.07})`,rnd()*W,rnd()*W,4+rnd()*30,3+rnd()*24);
 for(let x=0;x<4;x++)for(let y=0;y<4;y++){const X=x*S,Y=y*S;if(kind!='glass'){line('rgba(0,0,0,.16)',X,Y+S-3,S,3);line(trim,X,Y+S-9,S,6)}if((x+y)%every)continue;const w=S*ww,h=S*wh,px=X+(S-w)/2,py=Y+(S-h)*.52,on=rnd()<lit,sx=cell%4*256,sy=Math.floor(cell/4)*512;
  if(kind!='glass'){line(trim,px-5,py+h,w+10,8);line(trim,px-3,py-9,w+6,8)}g.drawImage(on?glowing:dark,sx+1,sy+1,254,510,px,py,w,h);if(on)g2.drawImage(glowing,sx+1,sy+1,254,510,px/2,py/2,w/2,h/2)}
 const tx=z=>{const x=new T.CanvasTexture(z);x.encoding=T.sRGBEncoding;x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=4;return x},m=MAT[k]=new T.MeshStandardMaterial({map:tx(e),roughness:kind=='glass'?.62:.88,vertexColors:true});if(lit){m.emissive=new T.Color(1,1,1);m.emissiveMap=tx(e2)}m.userData={keep:1,m:1,bay,fh};return m}
// mass(กว้าง,ชั้น,ลึก,facade,x,z,{roof,rise,rm,ry}): ตึกหนึ่งหลัง หันได้ทุกทาง (~12 สามเหลี่ยม) roof = flat|gable|front|hip|none; base = โคนตึกมืดลง
function mass(w,floors,d,f,x,z,{roof='gable',rise=2,rm,ry=0,y=0,cap='#8b8478',lo=.68}={}){const{bay,fh}=f.userData,h=floors*fh,X=w/2,Z=d/2,o=Math.floor(rnd()*4)/4;at(x,y,z,ry,()=>{
  for(const[ax,az,bx,bz,L_]of[[-X,Z,X,Z,w],[X,-Z,-X,-Z,w],[X,Z,X,-Z,d],[-X,-Z,-X,Z,d]]){const u=Math.max(1,Math.round(L_/bay))/4;quad(V(ax,0,az),V(bx,0,bz),V(bx,h,bz),V(ax,h,az),f,{lo,hi:1,uv:[o,0,o+u,0,o+u,floors/4,o,floors/4]})}
  const R_=rm||roofing('#6a4638',0),P=plain(cap);if(roof=='gable')gable(w,d,h,rise,R_,P,.3,Z);else if(roof=='front')at(0,0,0,Math.PI/2,()=>gable(d,w,h,rise,R_,P,.3,X));
  else if(roof=='hip'){const q=.3,t=Math.max(0,X-Z),a=V(-X-q,h,Z+q),b=V(X+q,h,Z+q),c=V(X+q,h,-Z-q),e=V(-X-q,h,-Z-q),m=V(-t,h+rise,0),n=V(t,h+rise,0),k=V(0,.001,0);quad(a,b,n,m,R_);quad(c,e,m,n,R_);quad(b,c,n.clone().add(k),n,R_);quad(e,a,m.clone().add(k),m,R_)}
  else if(roof=='flat'){quad(V(-X,h,Z),V(X,h,Z),V(X,h,-Z),V(-X,h,-Z),P,{lo:.7,hi:.7});for(const[ax,az,bx,bz]of[[-X,Z,X,Z],[X,-Z,-X,-Z],[X,Z,X,-Z],[-X,-Z,-X,Z]])quad(V(ax*1.03,h-.25,az*1.03),V(bx*1.03,h-.25,bz*1.03),V(bx*1.03,h+.35,bz*1.03),V(ax*1.03,h+.35,az*1.03),P)}})}
// town([[x0,x1,z0,z1],...],แบบบ้าน[],{lot,deep,street}): เติมบ้านเต็มพื้นที่เป็นแถว ๆ มีถนนคั่น; แบบบ้าน = (x,z,w,d,ry)=>{...}; keep(x,z)=false เว้นที่ว่าง
function town(areas,styles,{lot=8,deep=9,street=7,keep=()=>true,jitter=.6}={}){for(const[x0,x1,z0,z1]of areas)for(let z=z0+deep/2,r=0;z<z1;z+=r++%2?deep+street:deep+.4)for(let x=x0+lot/2;x<x1;x+=lot){if(!keep(x,z))continue;styles[Math.floor(rnd()*styles.length)](x,z+(rnd()-.5)*jitter,lot-.05,deep-rnd()*1.5,0)}}

// ---------- ของชิ้นเล็กและต้นไม้ ----------
const PLAIN=new Map(); // ไฟล์ .glb เก็บตัวเลขแบบย่อ (int16/int8) แปลงเป็นทศนิยมครั้งเดียวก่อนนำไปต่อรวม
function full(g){if(PLAIN.has(g))return PLAIN.get(g);const o=new T.BufferGeometry();for(const k of['position','normal','uv','color']){const q=g.attributes[k];if(!q)continue;const src=q.array||q.data.array,st=q.isInterleavedBufferAttribute?q.data.stride:q.itemSize,of=q.offset||0,d=q.normalized?{Uint16Array:65535,Int16Array:32767,Uint8Array:255,Int8Array:127}[src.constructor.name]||1:1,s=k=='uv'?2:3,a=new Float32Array(q.count*s);
  for(let i=0;i<q.count;i++)for(let j=0;j<s;j++)a[i*s+j]=src[of+i*st+j]/d;o.setAttribute(k,new T.BufferAttribute(a,s))}if(g.index)o.setIndex(new T.BufferAttribute(g.index.array,1));PLAIN.set(g,o);return o}
function clone(o,x,y,z,ry,s){o.updateWorldMatrix(true,false);const k=full(o.geometry).clone();k.applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromAxisAngle(V(0,1,0),ry),V(s,s,s)).multiply(o.matrixWorld));return k}
const AREA=[-6,1.9,-16,8],area=()=>PLACE[i].area||AREA,inArea=(x,z,m=0)=>{const a=area();return x>a[0]-m&&x<a[1]+m&&z>a[2]-m&&z<a[3]+m};
function prop(n,x,z,ry=0,s=1,y=0,iron=0){const own=G['@p'+i],o=own&&own.g&&own.g.scene.getObjectByName(n)||G['@props'].g.scene.getObjectByName(n);MAT.props=MAT.props||Object.assign(new T.MeshStandardMaterial({vertexColors:true,flatShading:true,roughness:.78,side:T.DoubleSide}),{userData:{keep:1}});const k=put(clone(o,x,y,z,ry,s),MAT.props);if(iron){const p=k.attributes.position,c=k.attributes.color;o.geometry.computeBoundingBox();const h=o.geometry.boundingBox.max.y*s;for(let j=0;j<p.count;j++){const v=p.getY(j)>h*.8&&p.getY(j)<h*.93?1:.22;c.setXYZ(j,c.getX(j)*v,c.getY(j)*v,c.getZ(j)*v*1.1)}}
 const b=o.geometry.boundingBox||(o.geometry.computeBoundingBox(),o.geometry.boundingBox);const at0=V(x,y,z).applyMatrix4(CTX);if(!y&&!FAR&&inArea(at0.x,at0.z,1.2))SOLID.push([at0.x,at0.z,n=='lamp'||n=='oillamp'?.45:(b.max.x-b.min.x+b.max.z-b.min.z)*s/4+.35]);if(b.max.x-b.min.x<5&&!y)shade(x,z,(b.max.x-b.min.x)*s+.7,(b.max.z-b.min.z)*s+.7,ry)}
function plant(n,x,z,s=1,ry=rnd()*6,tint=1,y=0){const o=G['@plants'].g.scene.getObjectByName(n);
 MAT.bark=MAT.bark||Object.assign(new T.MeshStandardMaterial({map:PIC['bark.jpg'].t,roughness:.95}),{userData:{keep:1}});
 MAT.leaf=MAT.leaf||Object.assign(new T.MeshStandardMaterial({map:PIC['leaves.webp'].t,alphaTest:.42,side:T.DoubleSide,roughness:.8,vertexColors:true,color:new T.Color(1.25,1.35,.95)}),{userData:{keep:1}});
 (o.isMesh?[o]:o.children).forEach(m=>{const bark=m.material.name=='bark',g=clone(m,x,y,z,ry,s);if(!bark){const c=new Float32Array(g.attributes.position.count*3).fill(tint);if(Array.isArray(tint))c.forEach((_,k)=>c[k]=tint[k%3]);g.setAttribute('color',new T.BufferAttribute(c,3))}
  put(g,bark?MAT.bark:MAT.leaf)});if(n!='tuft')shade(x,z,s*(n=='bush'?1.4:5),s*(n=='bush'?1.4:5))}
function tufts(n,x0,x1,z0,z1,s=1.3){for(let k=0;k<n;k++)plant('tuft',x0+rnd()*(x1-x0),z0+rnd()*(z1-z0),s*(.7+rnd()*.7),rnd()*6,.7+rnd()*.5)}
// เงานุ่มใต้สิ่งของและตามโคนกำแพง
function shade(x,z,w,d,ry=0,a=.55){if(!MAT.shade){const[k,g]=canvas(64,64),s=g.createRadialGradient(32,32,4,32,32,32);s.addColorStop(0,'rgba(0,0,0,1)');s.addColorStop(.5,'rgba(0,0,0,.55)');s.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=s;g.fillRect(0,0,64,64);
  MAT.shade=new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false,vertexColors:true,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2});MAT.shade.userData={keep:1,under:2};NOCAST.add(MAT.shade)}
 const c=Math.cos(ry),s=Math.sin(ry),p=(i,j)=>V(x+i*w/2*c+j*d/2*s,.03,z-i*w/2*s+j*d/2*c),g=quad(p(-1,1),p(1,1),p(1,-1),p(-1,-1),MAT.shade,{uv:[0,0,1,0,1,1,0,1]});g.setAttribute('color',new T.Float32BufferAttribute([0,1,2,3].flatMap(()=>[1,1,1,a]),4))}

// ---------- พื้น ----------
const hash=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
function noise2(x,z){const i=Math.floor(x),j=Math.floor(z),f=x-i,g=z-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return(hash(i,j)*(1-u)+hash(i+1,j)*u)*(1-v)+(hash(i,j+1)*(1-u)+hash(i+1,j+1)*u)*v}
// ความเข้มอ่อนต่างกันเป็นหย่อม ๆ ทำให้ไม่เห็นลายซ้ำ; edge = ขอบจางกลืนกับพื้นข้างใต้
function floor(n,x0,x1,z0,z1,y=0,{tint='#fff',rough=.92,edge=0,step=1.1,o={}}={}){const mat=photo(n,tint,{roughness:rough,...(edge?{transparent:true,depthWrite:false}:{}),...o}),nx=Math.max(2,Math.round((x1-x0)/step)),nz=Math.max(2,Math.round((z1-z0)/step)),P=[],N=[],U=[],C=[],I=[],m=SIZE[n];if(edge)mat.userData.under=1;NOCAST.add(mat);if(!edge)FLOORS.add(mat);
 for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){let x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz,q=.62+.5*noise2(x*.32,z*.32)+.22*noise2(x*1.3+9,z*1.3);const w=edge&&i&&i<nx?(noise2(x*2,z*.7)-.5)*edge*.6:0;P.push(x+w,y,z);N.push(0,1,0);U.push(x/m,-z/m);const near=Math.min(i,nx-i)/nx*(x1-x0);C.push(q,q,q,edge?Math.min(1,near/edge):1)}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,b+1,a,b+1,a+1)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('color',new T.Float32BufferAttribute(C,4));g.setIndex(I);put(g,mat)}
function track(){floor('gravel',2.62,5.1,-60,40,.015,{tint:'#a8a098',step:.6});const w=photo('boards','#7d6a5c'),iron=plain('#4a4a4e',{metalness:.85,roughness:.35});
 for(let z=-58;z<38;z+=.9)block(2.4,.12,.25,w,X,.0,z,{lo:.5});for(const x of[-.76,.76]){block(.075,.13,98,iron,X+x,.12,-10);block(.14,.03,98,plain('#3a2a22'),X+x,.115,-10)}}

// ---------- ท้องฟ้า ขอบฟ้า แสง ----------
const ENV={};let pmrem;
function dome(k){const m=new T.Mesh(new T.SphereGeometry(500,40,22,0,Math.PI*2,0,Math.PI*.5625),new T.MeshBasicMaterial({map:PIC[`sky-${k}.jpg`].t,side:T.BackSide,fog:false,toneMapped:false,depthWrite:false}));m.material.userData.keep=1;m.rotation.y=-1.449;m.renderOrder=2;return m}
function env(k,ground){if(!ENV[k]){pmrem=pmrem||new T.PMREMGenerator(R);const s=new T.Scene(),d=dome(k),g=new T.Mesh(new T.CircleGeometry(170,24),new T.MeshBasicMaterial({color:lin(ground),toneMapped:false}));g.rotation.x=-Math.PI/2;g.position.y=-3;s.add(d,g);const t=R.toneMapping;R.toneMapping=T.NoToneMapping;ENV[k]=pmrem.fromScene(s,0,.1,900).texture;R.toneMapping=t;d.geometry.dispose();g.geometry.dispose()}return ENV[k]}
const SKY={ // fog, ambient, sun colour + strength, exposure, ground bounce
 day:{f:'#b4bdc9',h:'#a9b4cc',e:1.2,s:['#fff1d8',1.9],x:1,g:'#7d7566'},haze:{f:'#c0b196',h:'#b8b2ac',e:.95,s:['#ffe2b4',1.45],x:1,g:'#75695a'},smoke:{f:'#787067',h:'#857d74',e:1.8,s:['#ffe9cf',.9],x:1.05,g:'#4c463f'},
 dusk:{f:'#d9a27c',h:'#a898a4',e:1.25,s:['#ffb070',1.7],x:1.02,g:'#6b5648'},night:{f:'#333b66',h:'#525a80',e:1.9,s:['#a9bcff',.8],x:1.15,g:'#3a3540'}};
function light(k){const s=SKY[k];NIGHT=k=='night';world.add(dome(k));scene.background=null;scene.fog=new T.Fog(s.f,...(PLACE[i].fog||[35,240]));R.toneMappingExposure=s.x;hemi.color.copy(lin(s.h));hemi.groundColor.copy(lin(s.g)).multiplyScalar(.7);hemi.intensity=s.e;
 sun.color.copy(lin(s.s[0]));sun.intensity=s.s[1];sun.position.set(...(NIGHT?[-9,15,2]:k=='dusk'?[8,7,7]:[7,11.8,8])).add(V(0,0,-5));sun.target.position.set(0,0,-5);sun.target.updateMatrixWorld();}
function inside(){R.toneMappingExposure=1;hemi.color.copy(lin(SKY.day.h));hemi.groundColor.copy(lin('#8a7058'));sun.color.copy(lin('#fff0d8'));sun.position.set(7,11.8,3)}
// วิวนอกหน้าต่างตู้โดยสาร: ต้นไม้วิ่งผ่าน (loop เลื่อน rings) บนทุ่งหญ้ากับฟ้าจริง
function passing(){seed=5;world.add(dome('day'));scene.background=null;scene.fog=new T.Fog(SKY.day.f,30,150);plant('oak',0,0,1,0);BATCH=new Map(); // ให้วัสดุใบไม้พร้อมใช้
 const kinds=['pine','oak','bush'].map(n=>{const o=G['@plants'].g.scene.getObjectByName(n);return(o.isMesh?[o]:o.children).map(m=>{const g=clone(m,0,0,0,0,1);g.setAttribute('color',new T.BufferAttribute(new Float32Array(g.attributes.position.count*3).fill(1),3));return[g,m.material.name=='bark'?MAT.bark:MAT.leaf]})});
 for(let k=0;k<17;k++){const t=k%5==4?1:k%3?2:0,q=new T.Group();for(const[g,m]of kinds[t])mesh(g,m,0,0,0,q).castShadow=false;q.position.set(t==2?4.5+rnd()*3:9+rnd()*9,-1.1,5-k*1.7);q.rotation.y=rnd()*6;q.scale.setScalar((t==2?1.3:.62)+rnd()*.4);world.add(q);rings.push(q)}
 if(PIC['grass.jpg']&&PIC['grass.jpg'].t&&PIC['grass-n.jpg']&&PIC['grass-n.jpg'].t)floor('grass',-90,90,-110,90,-1.1,{step:5,tint:'#9dc27c'});else quad(V(-90,-1.1,90),V(90,-1.1,90),V(90,-1.1,-110),V(-90,-1.1,-110),plain('#5f7f3c'));
 skyline('day',[{t:'',y:.16,a:.09,k:.2},{t:'t',y:.05,a:.03,k:.4}]);flush()}
function moon(x,y,z,r){const[k,g]=canvas(256,256),s=g.createRadialGradient(128,128,40,128,128,128);s.addColorStop(0,'rgba(200,215,255,.55)');s.addColorStop(1,'rgba(160,185,255,0)');g.fillStyle=s;g.fillRect(0,0,256,256);g.fillStyle='#f3f1e4';g.beginPath();g.arc(128,128,44,0,7);g.fill();
 for(const[a,b,q]of[[112,112,11],[140,120,8],[124,142,13],[146,146,6],[108,136,6]]){g.fillStyle='rgba(150,155,165,.4)';g.beginPath();g.arc(a,b,q,0,7);g.fill()}
 const m=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(k),fog:false,toneMapped:false,depthWrite:false}));m.material.map.encoding=T.sRGBEncoding;m.position.set(x,y,z);m.scale.setScalar(r);m.renderOrder=-7;world.add(m)}
function glow(x,y,z,s=2.2,c='#ffb765',a=.55){if(!MAT.glow){const[k,g]=canvas(64,64),q=g.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.25,'rgba(255,255,255,.35)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64);MAT.glow=new T.CanvasTexture(k)}
 const m=new T.Sprite(new T.SpriteMaterial({map:MAT.glow,color:lin(c),opacity:a,blending:T.AdditiveBlending,depthWrite:false,fog:false}));m.material.userData.map=1;m.position.set(x,y,z);m.scale.setScalar(s);world.add(m)}
// ภาพเงาไกล ๆ รอบเส้นขอบฟ้า: h เนิน/เขา t ต้นไม้ r หลังคา c ตึกสูง m โรงงานและปล่องควัน s ยอดโบสถ์
function skyline(k,layers,h=17){const f=SKY[k].f,[e,g]=canvas(2048,256),W=2048,H=256,F=new T.Color(f),D=new T.Color(NIGHT?'#0b0f24':'#39413a');
 layers.forEach((l,n)=>{const c=F.clone().lerp(new T.Color(l.c||D),l.k||.25+.2*n);g.fillStyle='#'+c.getHexString();const y0=H-l.y*H,wrap=(x,w,fn)=>{fn(x);if(x+w>W)fn(x-W)};
  const a=[1,2,3,5,7].map(q=>[q*(l.f||1),rnd()*6.28,rnd()/q**.6]);const hill=x=>y0-l.a*H*a.reduce((s,[q,p,v])=>s+v*Math.sin(x/W*6.2832*q+p),0)/1.6;
  g.beginPath();g.moveTo(0,H);for(let x=0;x<=W;x+=4)g.lineTo(x,hill(x));g.lineTo(W,H);g.fill();
  if(l.t=='t')for(let q=0;q<420;q++){const x=rnd()*W,r=5+rnd()*13;wrap(x,r,X=>{g.beginPath();g.ellipse(X,hill(x)-r*.3,r,r*(.7+rnd()*.5),0,0,7);g.fill()})}
  if(l.t=='r'||l.t=='m'||l.t=='s')for(let x=0;x<W;){const w=22+rnd()*44,b=12+rnd()*22+(l.t=='m'?rnd()*34:0),y=hill(x)-b;const flat=l.t=='m'&&rnd()<.6;g.fillRect(x,y,w,H);if(!flat){g.beginPath();g.moveTo(x-2,y);g.lineTo(x+w/2,y-8-rnd()*10);g.lineTo(x+w+2,y);g.fill()}g.fillRect(x+w*.2,y-14,5,16);
    if(l.t=='m'&&rnd()<.35){const u=x+w/2,v=y-46-rnd()*46;g.beginPath();g.moveTo(u-6,y);g.lineTo(u-3.5,v);g.lineTo(u+3.5,v);g.lineTo(u+6,y);g.fill();g.save();for(let q=0;q<9;q++){g.globalAlpha=.16;g.beginPath();g.ellipse(u+q*9,v-q*5,7+q*3,5+q*2,0,0,7);g.fill()}g.restore()}
    if(l.t=='s'&&rnd()<.16){const u=x+w/2;g.fillRect(u-7,y-34,14,40);g.beginPath();if(l.dome){g.arc(u,y-34,11,Math.PI,0)}else{g.moveTo(u-8,y-33);g.lineTo(u,y-74);g.lineTo(u+8,y-33)}g.fill()}x+=w*(.9+rnd()*.5)}
  if(l.t=='c')for(let x=0;x<W;x+=30+rnd()*70){const w=22+rnd()*36,b=50+rnd()*rnd()*165;g.fillRect(x,hill(x)-b,w,H);g.fillRect(x+w*.3,hill(x)-b-12,w*.3,14);g.save();g.globalAlpha=.13;g.fillStyle='#fff';for(let y=hill(x)-b+7;y<H-12;y+=9)for(let u=x+4;u<x+w-4;u+=7)if(rnd()<.7)g.fillRect(u,y,4,5);g.restore()}
  if(NIGHT&&(l.t=='r'||l.t=='s')&&n==layers.length-1){g.fillStyle='#ffb95c';for(let q=0;q<70;q++){const x=rnd()*W;g.globalAlpha=.4+rnd()*.5;g.fillRect(x,hill(x)-2-rnd()*10,3,4)}g.globalAlpha=1}});
 const x=new T.CanvasTexture(e);x.encoding=T.sRGBEncoding;x.wrapS=T.RepeatWrapping;x.repeat.x=2;x.offset.x=.13;const m=new T.Mesh(new T.CylinderGeometry(270,270,h*4.4,64,1,true),new T.MeshBasicMaterial({map:x,side:T.BackSide,transparent:true,fog:false,toneMapped:false,depthWrite:false}));m.position.y=h*2.2-2.5;m.renderOrder=-8;world.add(m)}

// ---------- ชิ้นส่วนใหญ่เฉพาะที่ ----------
const L=(z,f,x=-7.2)=>at(x,0,z,Math.PI/2,f),RR=(z,f,x=9)=>at(x,0,z,-Math.PI/2,f); // ฝั่งซ้ายหันหาราง, ฝั่งขวาหันหาราง
function chimney(x,z,h,mat=photo('brick','#8a7468')){post(.75,1.25,h,mat,x,0,z,14);post(.95,.85,.5,mat,x,h-.6,z,14);smoke(7,.9,'#2c2a28',x,h+.4,z,.5,3.2)}
function wire(a,b,sag,mat,n=10,r=.018){let p=null;for(let k=0;k<=n;k++){const u=k/n,q=a.clone().lerp(b,u);q.y-=sag*4*u*(1-u);if(p)quad(p.clone().add(V(0,-r,0)),q.clone().add(V(0,-r,0)),q.clone().add(V(0,r,0)),p.clone().add(V(0,r,0)),mat);p=q}}
function lamps(n,night){for(const z of[-14,-5,4]){prop(n,1.7,z,n=='lamp'?0:Math.PI/2,1,0,n=='lamp'&&i>0&&i<7);if(night){const y=n=='lamp'?3.05:2.75;glow(1.7,y,z,2.6);const l=new T.PointLight(lin('#ff9d45').getHex(),1.7,11,1.6);l.color.copy(lin('#ffa552'));l.position.set(1.35,y,z);world.add(l)}}}
function curb(mat,yellow){block(.36,.09,98,mat,2.42,0,-10);if(yellow){block(.32,.012,98,plain('#d8a92c',{roughness:.7}),1.95,0,-10)}}

const PLACE=[]; // เติมโดย places/0.js ถึง places/7.js ไฟล์ละหนึ่งเมือง
const picsOf=n=>[...new Set([...PLACE[n].tex,...(n==1?['grass']:[])])].flatMap(k=>[[k+'.jpg'],[k+'-n.jpg',false]]).concat([[`sky-${PLACE[n].sky}.jpg`],['bark.jpg'],['leaves.webp']]);
const picsReady=n=>Promise.all(picsOf(n).map(a=>pic(...a))),picsLoaded=n=>picsOf(n).every(([f])=>PIC[f]&&PIC[f].t);
function scenery(n){seed=77+n*991;light(PLACE[n].sky);track();PLACE[n].go();shade(-7,-14,1.6,74,0,.5);flush()}
// เงาสะท้อนท้องฟ้าใช้เฉพาะผิวมันและโลหะ ผิวด้านใช้แสงฟ้าเฉลี่ย (hemi) แทน: ภาพใกล้เคียงกันแต่มือถือวาดเร็วขึ้นมาก
function shine(k){const x=env(k,SKY[k].g);world.traverse(o=>{const m=o.material;if(!m||!m.isMeshStandardMaterial)return;const y=!FLOORS.has(m)&&(m.metalness>.3||m.roughness<.6);m.envMap=y?x:null;m.envMapIntensity=SKY[k].e*(m.metalness>.3?1:.55)})}
