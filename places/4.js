// ดาร์ลิงตัน 27 กันยายน 1825: วันเปิดทางรถไฟ ตลาดกลางเมือง โบสถ์เซนต์คัทเบิร์ต สะพานสเกิร์น โรงปั่นด้าย ทุ่งนา และฝูงชน
{
// ---------- แม่น้ำสเกิร์นและพื้นดิน ----------
const RIV=[[-12.5,-150],[-12.5,-60],[-12.5,-40],[-17,-33.5],[-28,-31],[-60,-36],[-110,-30],[-262,-44]];
const toRiver=(x,z)=>{let m=1e9;for(let k=1;k<RIV.length;k++){const[a,b]=RIV[k-1],[p,q]=RIV[k],u=Math.max(0,Math.min(1,((x-a)*(p-a)+(z-b)*(q-b))/((p-a)**2+(q-b)**2)));m=Math.min(m,Math.hypot(x-a-u*(p-a),z-b-u*(q-b)))}return m};
const soft=(a,b,v)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)};
const high=(x,z)=>{const r=Math.hypot(x,z-10),d=toRiver(x,z);return -.04+soft(95,250,r)*(9+20*noise2(x*.012+4,z*.012+9))*soft(8,70,d)*soft(6,60,Math.abs(x-X))-2.4*(1-soft(3.2,6.3,d))};
const lines=(a,b,fine)=>{const o=[];for(let v=a;v<b;){o.push(v);const near=fine.some(([p,q])=>v>=p-.01&&v<q);v+=near?2:Math.min(20,3+Math.max(0,Math.min(...fine.map(([p,q])=>Math.max(p-v,v-q))))*.28)}o.push(b);return o};
function land(){const mat=photo('grass','#a9c583'),xs=lines(-262,262,[[-24,-4]]),zs=lines(-262,262,[[-42,-24]]),P=[],N=[],U=[],C=[],I=[],n=xs.length;NOCAST.add(mat);FLOORS.add(mat);
 const crop=[[1,1,1],[1.35,1.2,.62],[.78,.92,.7],[1.18,1.12,.8],[1.5,1.28,.7],[.9,1.05,.85]];
 for(const z of zs)for(const x of xs){const y=high(x,z),e=2,r=Math.hypot(x,z);P.push(x,y,z);const v=V(high(x-e,z)-high(x+e,z),2*e,high(x,z-e)-high(x,z+e)).normalize();N.push(v.x,v.y,v.z);U.push(x/SIZE.grass,-z/SIZE.grass);
  let q=.7+.45*noise2(x*.22,z*.22),c=[1,1,1];if(r>62)c=crop[Math.floor(hash(Math.floor((x+z*.25)/38),Math.floor((z-x*.2)/30))*6)];const wet=y<-.5?.62:1;C.push(q*c[0]*wet,q*c[1]*wet,q*c[2]*wet,1)}
 for(let j=0;j<zs.length-1;j++)for(let k=0;k<n-1;k++){const a=j*n+k,b=a+n;I.push(a,b,b+1,a,b+1,a+1)}
 const g=new T.BufferGeometry();for(const[k,v,s]of[['position',P,3],['normal',N,3],['uv',U,2],['color',C,4]])g.setAttribute(k,new T.Float32BufferAttribute(v,s));g.setIndex(I);put(g,mat);
 const w=plain('#51646a',{roughness:.16,metalness:.15});NOCAST.add(w);for(let k=1;k<RIV.length;k++){const[a,b]=RIV[k-1],[p,q]=RIV[k],l=Math.hypot(p-a,q-b),ux=(p-a)/l,uz=(q-b)/l,s=5.4,m=k>1?2:0,A=[a-ux*m,b-uz*m],B=[p+ux*m,q+uz*m];quad(V(A[0]-uz*s,-1.25-k*.004,A[1]+ux*s),V(B[0]-uz*s,-1.25-k*.004,B[1]+ux*s),V(B[0]+uz*s,-1.25-k*.004,B[1]-ux*s),V(A[0]+uz*s,-1.25-k*.004,A[1]-ux*s),w)}}

// ---------- ฝูงชน: ปั้นคนจากรูปทรงง่าย ๆ แล้วรวมเป็นชิ้นเดียว; slim()/lite() ลดความละเอียดของโมเดลสัตว์และสิ่งของ ----------
const slim=(pos,col,idx,cell,fine=1e9)=>{const map=new Map(),P=[],C=[],W=[],to=new Uint32Array(pos.length/3);for(let k=0;k<to.length;k++){const x=pos[k*3],y=pos[k*3+1],z=pos[k*3+2],c=y>fine?cell*.7:cell,key=(Math.round(x/c)+500)*4194304+(Math.round(y/c)+100)*2048+Math.round(z/c)+500;let v=map.get(key);if(v===undefined){map.set(key,v=W.length);W.push(0);P.push(0,0,0);C.push(col[k*3],col[k*3+1],col[k*3+2])}W[v]++;P[v*3]+=x;P[v*3+1]+=y;P[v*3+2]+=z;to[k]=v}
 for(let v=0;v<W.length;v++)for(let j=0;j<3;j++)P[v*3+j]/=W[v];const I=[],seen=new Set();for(let k=0;k<idx.length;k+=3){const a=to[idx[k]],b=to[idx[k+1]],d=to[idx[k+2]];if(a==b||b==d||a==d)continue;const s=[a,b,d].sort((p,q)=>p-q),q=(s[0]*4096+s[1])*4096+s[2];if(seen.has(q))continue;seen.add(q);I.push(a,b,d)}return{P,C,I}};
const rgb=(g,k)=>{const q=g.attributes.color,s=q.array||q.data.array,st=q.isInterleavedBufferAttribute?q.data.stride:q.itemSize,o=q.offset||0,d=q.normalized?{Uint16Array:65535,Uint8Array:255}[s.constructor.name]||1:1;return[0,1,2].map(j=>s[o+k*st+j]/d)};
const COAT=['#2b3a55','#5a3a26','#3d4a34','#6b2f2a','#33302e','#7a6a4c','#40505e'],LEG=['#8a7c60','#4a4640','#a89a78','#33363c'],GOWN=['#6d3f4e','#4a5f7d','#8a7a4e','#5a6a4a','#8d5a3c','#a08a94','#3f4b63','#b0a07e'],SHAWL=['#e8e0cc','#a33a30','#d8b45a','#5c7fa0','#efe6d6','#71824f'];
const pick=a=>a[Math.floor(rnd()*a.length)];
// คนที่ยืนไกลออกไป: ปั้นจากทรงกระบอกและทรงกลมไม่กี่ชิ้น (~150-260 สามเหลี่ยม)
function human(m,p,x,z,ry=0,y=0,s=1){const P=[],C=[],I=[],far2=LOD>1,n=far2?5:LOD?7:9,skin=lin(pick(['#d9a27c','#cf9470','#e3b08c'])),coat=lin(pick(m=='gent'?COAT:GOWN)),leg=lin(pick(LEG)),wrap=lin(pick(SHAWL)),hair=lin(pick(['#3a281c','#6b4a2c','#a9a49a','#241c18','#8a6234'])),shoe=lin('#1f1a17'),linen=lin('#e9e2d2'),ride=p=='ride';
 const vtx=(a,c,d=1)=>{P.push(...a);C.push(c.r*d,c.g*d,c.b*d);return P.length/3-1};
 const tube=(a,b,ra,rb,c,k=n,fl=1,cap=0)=>{const A=V(...a),B=V(...b),d=B.clone().sub(A).normalize(),u=Math.abs(d.y)>.9?V(1,0,0):V(0,1,0).cross(d).normalize(),w=d.clone().cross(u).normalize(),o=P.length/3;u.copy(w).cross(d).normalize();for(const[Q,r,e]of[[A,ra,.88],[B,rb,1.04]])for(let j=0;j<k;j++){const t=j/k*6.2832+.4;const v=Q.clone().addScaledVector(u,Math.cos(t)*r).addScaledVector(w,Math.sin(t)*r*fl);vtx([v.x,v.y,v.z],c,e)}for(let j=0;j<k;j++){const q=(j+1)%k;I.push(o+j,o+q,o+k+q,o+j,o+k+q,o+k+j)}if(cap){const t=vtx(b,c,1.05);for(let j=0;j<k;j++)I.push(o+k+j,o+k+(j+1)%k,t)}};
 const orb=(a,rx,ry_,rz,c,k=n,v0=0,v1=1,h=4,back=0)=>{const o=P.length/3;for(let i=0;i<=h;i++){const t=Math.PI*(v0+(v1-v0)*i/h);for(let j=0;j<k;j++){const q=j/k*6.2832,dz=back?-back*Math.sin(t):0;vtx([a[0]+Math.cos(q)*Math.sin(t)*rx,a[1]+Math.cos(t)*ry_,a[2]+Math.sin(q)*Math.sin(t)*rz+dz],c,.92+.12*Math.cos(t))}}for(let i=0;i<h;i++)for(let j=0;j<k;j++){const q=(j+1)%k,e=o+i*k;if(i||v0)I.push(e+j,e+q,e+k+q);if(i<h-1||v1<1)I.push(e+j,e+k+q,e+k+j)}};
 const arm=(d,up,out)=>{const S_=[d*.2,1.36,0],E=up?[d*(.36+out),1.56,.08]:[d*(.27+out*.6),1.1,.02],H=up?[d*(.38+out),1.84,.1]:p=='look'&&d>0||ride?[d*.12,1.12,.3]:[d*.27,.87,.09];tube(S_,E,.078,.062,coat,5);tube(E,H,.062,.05,coat,5);if(!far2)orb(H,.05,.065,.05,skin,4,0,1,2)};
 if(m=='gent'){for(const d of[-1,1]){if(ride){tube([d*.12,.9,0],[d*.3,.72,.34],.1,.08,leg,5);tube([d*.3,.72,.34],[d*.34,.28,.24],.075,.06,shoe,5)}else{tube([d*.11,.06,0],[d*.1,.88,0],.07,.1,leg,5);tube([d*.12,.05,-.09],[d*.13,.05,.19],.055,.045,shoe,4)}}
  if(!ride)tube([0,.62,-.03],[0,1.02,0],.235,.175,coat,n,.8);tube([0,.92,0],[0,1.2,0],.175,.205,coat,n,.76);tube([0,1.2,0],[0,1.47,0],.205,.09,coat,n,.8);
  if(!far2){const o=P.length/3;for(const a of[[-.07,1.08,.168],[.07,1.08,.168],[.09,1.32,.15],[-.09,1.32,.15],[0,1.45,.1]])vtx(a,linen);I.push(o,o+1,o+2,o,o+2,o+3,o+3,o+2,o+4)}}
 else{tube([0,.03,0],[0,.7,0],.39,.25,coat,n+1);tube([0,.7,0],[0,1.04,0],.25,.145,coat,n+1);tube([0,1.02,0],[0,1.24,0],.145,.19,coat,n,.8);tube([0,1.12,0],[0,1.46,0],.255,.085,wrap,n,.8);if(!far2&&rnd()<.5){const o=P.length/3;for(const a of[[-.17,.16,.375],[.17,.16,.375],[.1,1.02,.16],[-.1,1.02,.16]])vtx(a,linen);I.push(o,o+1,o+2,o,o+2,o+3)}}
 const wave=p=='cheer'||p=='hail',o1=rnd()*.12;arm(1,wave,o1);arm(-1,p=='hail',rnd()*.12);
 tube([0,1.42,0],[0,1.52,.01],.055,.055,skin,5);orb([0,1.61,.015],.098,.128,.108,skin,n);
 if(!far2)for(const d of[-1,1]){const o=P.length/3;for(const a of[[d*.036-.014,1.612,.122],[d*.036+.014,1.612,.122],[d*.036+.014,1.64,.119],[d*.036-.014,1.64,.119]])vtx(a,shoe);I.push(o,o+1,o+2,o,o+2,o+3)}
 orb([0,1.632,-.022],.112,.125,.112,hair,n,0,.56,2);
 if(m=='gent'){if(s>.8&&rnd()<.5){const c=lin(pick(['#1c1a19','#1c1a19','#3a2f28','#5d554a']));tube([0,1.69,0],[0,1.7,0],.19,.185,c,8,1,1);tube([0,1.7,0],[0,1.9,0],.112,.125,c,8,1,1)}else if(rnd()<.75){tube([0,1.68,0],[0,1.73,-.01],.125,.14,leg,7);tube([0,1.73,-.01],[0,1.78,-.01],.14,.07,leg,7,1,1);tube([0,1.685,.08],[0,1.69,.17],.09,.07,leg,5,.2)}}
 else{const c=rnd()<.5?linen:wrap;orb([0,1.645,-.03],.128,.135,.13,c,n,0,.72,2);tube([0,1.64,.0],[0,1.66,.13],.13,.165,c,8)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);s*=.95+rnd()*.1;g.applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromAxisAngle(AY,ry),V(s,s,s)));put(g,MAT.props);if(!y){shade(x,z,.95,.95,0,.5);if(inArea(x,z,.5))SOLID.push([x,z,.55])}}
const LITE={};
function lite(n,x,z,ry=0,s=1,y=0,cell=LOD?.2:.12,tint){const id=n+cell;let f=LITE[id];if(!f){const own=G['@p4'].g.scene.getObjectByName(n)||G['@props'].g.scene.getObjectByName(n),o=clone(own,0,0,0,0,1),p=o.attributes.position,c=[];for(let k=0;k<p.count;k++)c.push(...rgb(o,k));f=LITE[id]=slim(p.array,c,o.index.array,cell)}
 const g=new T.BufferGeometry(),C=new Float32Array(f.C);if(tint)for(let k=0;k<C.length;k++)C[k]*=tint[k%3];g.setAttribute('position',new T.Float32BufferAttribute(f.P,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setIndex(f.I.slice());g.applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromAxisAngle(AY,ry),V(s,s,s)));put(g,MAT.props);if(!y)shade(x,z,1.6*s,2.8*s,ry)}
const near=(n,x,z,ry=0,s=1,cell=.13)=>{lite(n,x,z,ry,s,0,cell);const w=V(x,0,z).applyMatrix4(CTX);SOLID.push([w.x,w.z,n=='stall'||n=='cart'?1.5:n=='well'||n=='flowers'?1.25:.75])};
const HIDE=[[1,1,1],[.55,.42,.36],[1.5,1.5,1.5],[.75,.55,.42]];
function rider(x,z,ry,y=0,k=Math.floor(rnd()*4)){lite('saddled',x,z,ry,1,y,undefined,HIDE[k]);human('gent','ride',x-.12*Math.sin(ry),z-.12*Math.cos(ry),ry,y+.62)}
// คนยืนเป็นกลุ่ม หันไปทาง (tx,tz)
function crowd(list,tx,tz,y=0){for(const[x,z]of list){const m=rnd()<.52?'gent':'lady',kid=rnd()<.14,q=rnd();human(m,q<.26?'cheer':q<.36?'hail':q<.7?'stand':'look',x,z,Math.atan2((tx??x)-x,(tz??z)-z)+(rnd()-.5)*.7,y,kid?.66:1)}}
const scatter=(n,x0,x1,z0,z1,gap=.75)=>{const o=[];for(let k=0;k<n*12&&o.length<n;k++){const p=[x0+rnd()*(x1-x0),z0+rnd()*(z1-z0)];if(o.every(q=>Math.hypot(q[0]-p[0],q[1]-p[1])>gap))o.push(p)}return o};

// ---------- ธงที่ปลิวได้ และนกเหนือโบสถ์: อย่างละชิ้นเดียว ----------
let LOD=0,FLAG=[],flagMesh,birdMesh;const SEG=5;
function flag(x,y,z,w,h,cell,ry=0){FLAG.push([x,y,z,w,h,cell,ry,rnd()*9])}
function flags(){const mat=drawn('4flags',512,256,(g,W,H)=>{const c=(k,f)=>{g.save();g.translate(k%2*256,(k>>1)*128);g.beginPath();g.rect(0,0,256,128);g.clip();f();g.restore()};
  const jack=()=>{g.fillStyle='#24356e';g.fillRect(0,0,256,128);const x=(c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(0,0);g.lineTo(256,128);g.moveTo(256,0);g.lineTo(0,128);g.stroke()};x('#eee8da',26);x('#ab2b2b',9);g.fillStyle='#eee8da';g.fillRect(106,0,44,128);g.fillRect(0,43,256,42);g.fillStyle='#ab2b2b';g.fillRect(115,0,26,128);g.fillRect(0,52,256,24)};
  c(0,jack);c(1,()=>{g.fillStyle='#ab2b2b';g.fillRect(0,0,256,128);g.save();g.scale(.5,.5);jack();g.restore()});c(2,()=>{g.fillStyle='#ece3cc';g.fillRect(0,0,256,128);g.fillStyle='#24356e';g.fillRect(0,0,256,16);g.fillRect(0,112,256,16);g.textAlign='center';g.font='700 30px Georgia,serif';g.fillText('SUCCESS TO',128,56);g.fillText('THE RAILWAY',128,92)});c(3,()=>{g.fillStyle='#7d2430';g.fillRect(0,0,256,128);g.fillStyle='#e8d9a6';g.fillRect(8,8,240,5);g.fillRect(8,115,240,5);g.textAlign='center';g.font='700 64px Georgia,serif';g.fillText('1825',128,86)})},{side:T.DoubleSide});
 const P=new Float32Array(FLAG.length*(SEG+1)*6),U=[],N=[],C=[],I=[];FLAG.forEach(([,,,,,cell],f)=>{const u0=cell%2/2,v0=1-(cell>>1)/2;for(let k=0;k<=SEG;k++)for(const j of[0,1]){U.push(u0+.004+k/SEG*.492,v0-.004-j*.492);N.push(0,.35,1);C.push(1,1,1,1)}for(let k=0;k<SEG;k++){const a=(f*(SEG+1)+k)*2;I.push(a,a+1,a+3,a,a+3,a+2)}});
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,4));g.setIndex(I);flagMesh=mesh(g,mat,0,0,0);flagMesh.userData.live=1;flagMesh.castShadow=flagMesh.receiveShadow=false;flagMesh.frustumCulled=false;wave(0)}
function wave(t){const p=flagMesh.geometry.attributes.position;let n=0;for(const[x,y,z,w,h,,ry,s]of FLAG)for(let k=0;k<=SEG;k++){const u=k/SEG,b=Math.sin(t*4.4+s-u*5)*.16*u*w*.6,a=u*w,c=Math.cos(ry),q=Math.sin(ry);for(const j of[0,1])p.setXYZ(n++,x+a*c+b*q,y-j*h-u*u*w*.1+Math.sin(t*3+s-u*4)*.03*u,z-a*q+b*c)}p.needsUpdate=true}
const birds=[...Array(9)].map((_,k)=>[9+k*2.1,30+k%4*3.2,.22+k%3*.05,k*1.9]);
function fly(t){const p=birdMesh.geometry.attributes.position;birds.forEach(([r,y,v,s],k)=>{const a=t*v+s,x=-20+Math.cos(a)*r,z=74+Math.sin(a)*r,h=y+Math.sin(a*2.3)*1.5,dx=-Math.sin(a),dz=Math.cos(a),f=Math.sin(t*9+s)*.35;[[dx*.35,0,dz*.35],[-dx*.25,0,-dz*.25],[-dz*.8,f,dx*.8],[dz*.8,f,-dx*.8]].forEach((q,j)=>p.setXYZ(k*4+j,x+q[0],h+q[1],z+q[2]))});p.needsUpdate=true}

// ---------- ชิ้นส่วนของเมือง ----------
function wallLine(x0,z0,x1,z1,r=1.7){const l=Math.hypot(x1-x0,z1-z0),n=Math.ceil(l);for(let k=0;k<=n;k++)SOLID.push([x0+(x1-x0)*k/n,z0+(z1-z0)*k/n,r])}
const chaldron=(x,z,ry,y=0)=>at(x,y,z,ry,()=>{const w=photo('boards','#8f6f52'),k=plain('#26241f'),q=(a,b)=>V(a[0],a[1],b);const A=[-.72,.62],B=[.72,.62],C=[1.02,1.75],D=[-1.02,1.75]; // รถถ่านหินไม้ทรงกรวย
 quad(q(A,.8),q(B,.8),q(C,1.25),q(D,1.25),w);quad(q(B,-.8),q(A,-.8),q(D,-1.25),q(C,-1.25),w);quad(q(B,.8),q(B,-.8),q(C,-1.25),q(C,1.25),w,{lo:.8,hi:.9});quad(q(A,-.8),q(A,.8),q(D,1.25),q(D,-1.25),w,{lo:.8,hi:.9});
 quad(V(-1,1.62,1.2),V(1,1.62,1.2),V(.1,2,.1),V(-.1,2,.1),k);quad(V(1,1.62,-1.2),V(-1,1.62,-1.2),V(-.1,2,-.1),V(.1,2,-.1),k);quad(V(1,1.62,1.2),V(1,1.62,-1.2),V(.1,2,-.1),V(.1,2,.1),k);quad(V(-1,1.62,-1.2),V(-1,1.62,1.2),V(-.1,2,.1),V(-.1,2,-.1),k);
 block(1.3,.14,2.5,w,0,.5,0,{lo:.6});for(const a of[-.72,.72])for(const b of[-.72,.72]){const g=new T.CylinderGeometry(.36,.36,.08,7);g.rotateZ(Math.PI/2);geo(g,k,a,.42,b)}});
const tree2=()=>drawn('4tree',256,256,(g,w,h)=>{g.clearRect(0,0,w,h);g.fillStyle='#4a3b2a';g.fillRect(120,150,16,106);for(let k=0;k<520;k++){const a=rnd()*6.3,r=Math.sqrt(rnd()),b=1+.13*Math.sin(a*5+1)+.09*Math.sin(a*9),x=128+Math.cos(a)*r*98*b,y=106+Math.sin(a)*r*88*b,l=.55+.55*(1-y/210)+rnd()*.3;g.fillStyle=`rgb(${46*l+12|0},${66*l+12|0},${30*l+8|0})`;g.beginPath();g.ellipse(x,y,8+rnd()*13,6+rnd()*9,rnd()*3,0,7);g.fill()}},{alphaTest:.5,side:T.DoubleSide,roughness:.95,emissive:new T.Color(.34,.34,.34)});
function copse(x,z,s,y=high(x,z)-.3){const m=tree2(),t=.75+rnd()*.4,a=rnd()*3;for(const q of[a,a+1.57]){const c=Math.cos(q)*s*.55,d=Math.sin(q)*s*.55,g=quad(V(x-c,y,z-d),V(x+c,y,z+d),V(x+c,y+s,z+d),V(x-c,y+s,z-d),m,{uv:[0,0,1,0,1,1,0,1],lo:t*.8,hi:t});const n=g.attributes.normal;for(let k=0;k<4;k++)n.setXYZ(k,.35,.5,.5)}}
function shop(x,z,ry,w,k){at(x,0,z,ry,()=>{const m=drawn('4shops',1024,1024,(g,W)=>{const names=['T. HARRISON  DRAPER','J. WATSON  BUTCHER','WM. BELL  BOOKSELLER','ROBSON & SON  BAKERS'],col=['#25443a','#6a2a22','#23314f','#4b3421'];for(let q=0;q<4;q++){const y=q*256;g.fillStyle=col[q];g.fillRect(0,y,W,256);g.fillStyle='#e9d9a6';g.font='700 40px Georgia,serif';g.textAlign='center';g.fillText(names[q],512,y+46);for(const[a,b]of[[24,400],[600,400]]){g.fillStyle='#d9cfb6';g.fillRect(a,y+66,b,150);g.fillStyle='#2b3338';for(let e=0;e<6;e++)for(let f=0;f<2;f++){g.fillStyle=['#2b3338','#37424a','#3d3a34'][(e+f+q)%3];g.fillRect(a+8+e*65,y+74+f*70,57,62);g.fillStyle=['#b58a4c','#c8bca0','#8a4a3a','#7f8d5e'][(e*3+f+q)%4];if(rnd()<.7)g.fillRect(a+18+e*65,y+104+f*70,36,30)}}g.fillStyle='#17231f';g.fillRect(450,y+66,124,190);g.fillStyle='#c9bfa4';g.fillRect(462,y+76,100,40)}});
  quad(V(-w/2,.05,.12),V(w/2,.05,.12),V(w/2,2.95,.12),V(-w/2,2.95,.12),m,{uv:[0,1-(k+1)/4+.002,1,1-(k+1)/4+.002,1,1-k/4-.002,0,1-k/4-.002]});block(w+.2,.16,.5,photo('stone','#efe2c4'),0,2.95,.2)})}

// โบสถ์เซนต์คัทเบิร์ต: แผนผังกากบาท หน้าต่างโค้งแหลมแคบ หอกลางมีใบเสมา และยอดแหลมหิน
function church(x,z){at(x,0,z,Math.PI,()=>{ // หน้าโบสถ์หันมาทางจัตุรัส (-z ของโลก)
 const st=photo('stone','#cdbb98'),tr=photo('stone','#e6d8ba'),ld=roofing('#6d7076',0),lancet=(x,y,w,h,ry=0,X=0,Z=0)=>at(X,0,Z,ry,()=>pane(1,x,y,w,h,.06,false));
 const arm=(w,l,h,rise,X,Z,ry)=>at(X,0,Z,ry,()=>{block(w,h,l,st,0,0,-l/2,{lo:.7,top:false});front(w,l,h,rise,ld,st,.25);block(w+.3,.5,l+.3,tr,0,0,-l/2,{lo:.6});});
 arm(9.5,46,11,5,0,24,0);arm(9,11,10.5,4.8,15.5,-2,Math.PI/2);arm(9,11,10.5,4.8,-15.5,-2,-Math.PI/2); // โถงยาวและแขนกางเขน (หอคลุมจุดตัด)
 for(const s of[-1,1]){at(s*6.9,0,23,0,()=>{block(4.4,5,18,st,0,0,-9,{lo:.7});});quad(...(s>0?[V(9.3,5,23),V(9.3,5,5),V(4.6,7.4,5),V(4.6,7.4,23)]:[V(-9.3,5,5),V(-9.3,5,23),V(-4.6,7.4,23),V(-4.6,7.4,5)]),ld);
  for(let k=0;k<5;k++){at(s*9.1,0,21-k*3.5,s*Math.PI/2,()=>pane(1,0,1.5,1,2.6,.06,false));at(s*4.75,0,21-k*3.5,s*Math.PI/2,()=>pane(1,0,7.9,.8,2.4,.06,false));block(.7,4.6,.6,tr,s*9.3,0,19.3-k*3.5,{lo:.7})}
  for(const d of[-2,0,2])at(s*15.5,0,-2,s*Math.PI/2,()=>pane(1,d,2.5,1,4.6,.07,false));at(s*15.5,0,-2,s*Math.PI/2,()=>pane(1,0,8.4,1,2.6,.07,false));for(let k=0;k<4;k++)at(s*4.75,0,-9-k*3,s*Math.PI/2,()=>pane(1,0,3,1,5,.06,false))}
 for(const d of[-2.6,0,2.6])pane(1,d,5.6,1.15,d?3.6:4.6,24.07,false);for(const d of[-.65,.65])pane(1,d,11.6,.7,2,24.07,false);pane(6,0,.05,2.4,3.9,24.09,false);for(const d of[-3.9,3.9])block(1,11.5,1.1,tr,d,0,24.1,{lo:.7});
 block(9.4,22,9.4,st,0,0,-2,{lo:.75});for(const a of[-4.6,4.6])for(const b of[-4.6,4.6]){block(1.2,23,1.2,tr,a,0,b-2);const p=V(a,25.2,b-2);for(let k=0;k<4;k++){const u=k*Math.PI/2+.785,v=u+Math.PI/2;quad(V(a+Math.cos(v)*.8,23,b-2+Math.sin(v)*.8),V(a+Math.cos(u)*.8,23,b-2+Math.sin(u)*.8),p,p.clone().add(V(0,.001,0)),tr)}}
 for(let k=0;k<4;k++)at(0,0,-2,k*Math.PI/2,()=>{for(const d of[-1.6,1.6])pane(1,d,15.6,1.5,4.4,4.76,false);block(9.8,.35,.3,tr,0,14.6,4.75);block(9.8,.35,.4,tr,0,21.6,4.8);for(let q=-3;q<=3;q++)block(.75,.9,.35,tr,q*1.3,22,4.7)});
 // ยอดแหลมแปดเหลี่ยม
 const R0=3.9,top=V(0,45,-2);for(let k=0;k<8;k++){const a=k*Math.PI/4+.393,b=a+Math.PI/4;quad(V(Math.cos(b)*R0,22,Math.sin(b)*R0-2),V(Math.cos(a)*R0,22,Math.sin(a)*R0-2),top,top.clone().add(V(0,.001,0)),tr,{lo:.85,hi:1.05})}
 for(const a of[0,Math.PI/2,Math.PI,-Math.PI/2])at(0,0,-2,a,()=>{block(1.3,2.6,1,tr,0,23,3.3);pane(1,0,23.3,.8,1.9,3.84,false);front(1.3,1.4,25.6,1.1,ld,tr,.1,3.85)});post(.05,.05,1.8,plain('#b08a3a'),0,44.8,-2,6);block(.9,.09,.09,plain('#b08a3a'),0,45.9,-2)})}

// สะพานสเกิร์นของบอนอมี: ช่องโค้งใหญ่คร่อมแม่น้ำ ช่องเล็กสองข้าง แล้วต่อด้วยช่องที่รางของเราลอดผ่าน
function bridge(){const st=photo('stone','#d2bd96'),tr=photo('stone','#efe2c4'),dk=photo('stone','#b9a57f'),arcs=[[-12.5,6,1.7],[-22.6,1.7,2.2],[-2.6,1.7,2.2],[3.85,2.6,3],[12,2.4,3],[20,2.4,3]];
 at(0,0,-46,0,()=>{{const s=new T.Shape();s.moveTo(-28,0);for(const[x,r,y]of[...arcs].sort((a,b)=>a[0]-b[0])){s.lineTo(x-r,0);s.lineTo(x-r,y);s.absarc(x,y,r,Math.PI,0,true);s.lineTo(x+r,0)}s.lineTo(28,0);s.lineTo(28,8.6);s.lineTo(-28,8.6);
   const g=new T.ExtrudeGeometry(s,{depth:5,bevelEnabled:false,curveSegments:14}),q=g.attributes.uv,m=st.userData.m;for(let k=0;k<q.count;k++)q.setXY(k,q.getX(k)/m,q.getY(k)/m);g.translate(0,0,-5);put(g,st)}
  for(const[x,r,y]of arcs)for(const s of[1,-1]){const n=r>3?21:11,w=r>3?.85:.5,Z=s>0?.07:-5.07;for(let k=0;k<n;k++){const a=Math.PI*k/n+.012,b=Math.PI*(k+1)/n-.012,p=(u,q)=>V(x+Math.cos(u)*q,y+Math.sin(u)*q,Z),m=k%2?tr:dk;s>0?quad(p(a,r),p(a,r+w),p(b,r+w),p(b,r),m):quad(p(a,r+w),p(a,r),p(b,r),p(b,r+w),m)}}
  for(const x of[-19.65,-5.4]){block(1.9,8.6,.5,st,x,0,.2,{lo:.75});block(1.9,8.6,.5,st,x,0,-5.2,{lo:.75});block(2,2.8,5.8,dk,x,-2.7,-2.5,{lo:.6,hi:.8});block(2.1,.3,.62,tr,x,1.75,.24)}
  for(const x of[-25.4,.15,7.9,16,25.6]){block(1.1,8.6,.4,st,x,0,.18,{lo:.75})}
  block(56.6,.28,5.7,tr,0,8.3,-2.5);block(56.9,.26,6.1,tr,0,8.58,-2.5);for(const z of[.2,-5.2]){block(56.4,.95,.45,st,0,8.84,z);block(56.6,.16,.62,tr,0,9.79,z)}
  for(const x of[-28.2,28.2])block(1.4,10.6,6.8,tr,x,0,-2.5,{lo:.75})});
 far(()=>{const g=photo('grass','#a9c583'),e=(s)=>{const y=(u)=>8.8*(1-u)*(1-u*.25),p=(u,w,b)=>V(s*(28.4+u*78),b?-.3:y(u),-48.5+w*(b?2.9+y(u)*1.55:2.9));for(let k=0;k<6;k++){const u=k/6,v=(k+1)/6,f=(a,b,c,d)=>s>0?quad(a,b,c,d,g):quad(b,a,d,c,g);f(p(u,1),p(v,1),p(v,-1),p(u,-1));f(p(u,1,1),p(v,1,1),p(v,1),p(u,1));f(p(v,-1,1),p(u,-1,1),p(u,-1),p(v,-1))}};e(-1);e(1)})}

PLACE[4]={sky:'day',own:1,fog:[70,430],area:[-31,1.9,-16,33],tex:['ground','grass','gravel','stone','boards','brick','plaster','cobble'],
folk:[{m:'gent',path:[[-13,19],[-26,16],[-25,31],[-12,30]],v:1}],
tick(dt,t){if(flagMesh)wave(t);if(birdMesh)fly(t)},
go(){FLAG=[];LOD=0;land();
 floor('ground',-8.8,2.5,-44,46,.004,{tint:'#d2bd96',edge:1.6,step:1.7});curb(photo('stone','#c6b692'));
 floor('cobble',-47,1.2,11.6,43,.04,{tint:'#a99b80',edge:1.2,step:1.7});floor('ground',-3.8,2.2,42,140,.0,{tint:'#c9b48e',edge:1.4,step:6});
 const st=photo('stone','#d2bd96'),tr=photo('stone','#efe2c4'),clay=roofing('#a45c3c',1),sl=roofing('#66625e',0),br=photo('brick','#ecd4c4'),pl=photo('plaster','#efe4cc'),wood=photo('boards','#8b7560');
 // รางต่อออกไปทั้งสองทาง
 far(()=>{const iron=plain('#4a4a4e',{metalness:.85,roughness:.35});for(const[a,b]of[[-140,-58.6],[38.6,150]]){floor('gravel',2.62,5.1,a,b,.012,{tint:'#a8a098',step:5});for(const x of[-.76,.76])block(.075,.14,b-a,iron,X+x,.1,(a+b)/2);for(let z=a;z<b;z+=b<0?2.4:1.8)block(2.4,.1,.3,photo('boards','#7d6a5c'),X,0,z,{lo:.5})}});
 // แถวบ้านริมทางรถไฟ (ของเดิม)
 L(-8,()=>house({w:11,h:5.2,wall:st,trim:tr,rm:clay,cols:4,wh:1.4,ww:1,door:5,doorAt:1,rise:2.3,first:.9}),-9);L(-21,()=>house({w:8,h:4.8,wall:pl,trim:tr,rm:sl,cols:3,wh:1.3,ww:.95,rise:2.2}),-9.6);L(6,()=>house({w:10,h:5.6,wall:br,trim:tr,rm:clay,cols:3,wh:1.5,rise:2.2}),-9.4);
 for(const z of[-15.2,-.8])at(-10.4,0,z,Math.PI/2,()=>{for(let k=-6;k<=6;k++)block(.22,1.75+.05*(k&1),.06,wood,k*.25,0,0);for(const y of[.4,1.35])block(3.2,.12,.05,wood,0,y,-.06)});
 // ---------- จัตุรัสตลาด ----------
 const hx=(x,z,ry,o)=>at(x,0,z,ry,()=>house(o)),base={trim:tr,rise:2.2};
 hx(-21.2,12,0,{...base,w:8.4,h:8.4,d:8,wall:br,rm:clay,rows:3,cols:4,wh:1.55,first:.9,door:null});shop(-21.2,12,0,7.4,0);
 hx(-29.1,12,0,{...base,w:7.2,h:6.4,d:8,wall:pl,rm:sl,cols:3,wh:1.6,door:null});shop(-29.1,12,0,6.4,2);
 hx(-37.6,12,0,{...base,w:9.6,h:9.3,d:8,wall:st,rm:sl,rows:3,cols:5,wh:1.6,door:5});
 hx(-46,16.6,Math.PI/2,{...base,w:8.6,h:9,wall:pl,rm:clay,rows:3,cols:4,wh:1.6,door:null});shop(-46,16.6,Math.PI/2,7.6,3);
 hx(-46,25.4,Math.PI/2,{...base,w:8.8,h:7.2,wall:br,rm:sl,cols:4,wh:1.7,door:5});hx(-46,34.6,Math.PI/2,{...base,w:9.4,h:9.4,wall:st,rm:clay,rows:3,cols:4,wh:1.6,door:null});shop(-46,34.6,Math.PI/2,8.2,1);
 hx(-40.6,43,Math.PI,{...base,w:9,h:6.6,wall:pl,rm:clay,cols:3,wh:1.6,door:5});hx(-32.6,43,Math.PI,{...base,w:7,h:8.8,wall:br,rm:sl,rows:3,cols:3,wh:1.55,door:null});shop(-32.6,43,Math.PI,6,3);
 wallLine(-10.7,-18,-10.7,10.4);wallLine(-11,10.3,-32,10.3);
 // ศาลากลางหลังเก่า (ปี 1808) มีซุ้มโค้งชั้นล่างและหอนาฬิกาเล็ก
 at(-32.5,0,27.5,Math.PI/2,()=>{wallArch(12,4,[-4.4,-1.5,1.5,4.4].map(x=>[x,1.05,1.9]),st,0,.5);block(11.9,3.96,6.9,photo('stone','#8d7c60'),0,0,-4.5,{lo:.5});for(const q of[-1,1])block(.3,4,8,st,q*5.87,0,-4,{lo:.75});block(12,4,.2,st,0,0,-7.95);block(12,3.8,8,st,0,4,-4,{top:false});block(12.3,.25,.3,tr,0,3.95,.08);block(12.3,.3,.35,tr,0,7.6,.08);for(const x of[-4.4,-1.5,1.5,4.4])pane(0,x,4.9,1.15,2.1,.05,false);for(const s of[-1,1])at(s*6,0,-4,s*Math.PI/2,()=>{for(const x of[-2,2])pane(0,x,4.9,1.1,2.1,.05,false)});
  front(12,8,7.8,1.9,sl,st,.35);block(2.2,2.6,2.2,tr,0,9.2,-1.6);const cl=drawn('4clock',128,128,g=>{g.fillStyle='#e6d8ba';g.fillRect(0,0,128,128);g.fillStyle='#f4eedc';g.beginPath();g.arc(64,64,56,0,7);g.fill();g.lineWidth=5;g.strokeStyle='#26221c';g.stroke();for(let k=0;k<12;k++){g.save();g.translate(64,64);g.rotate(k*Math.PI/6);g.fillStyle='#26221c';g.fillRect(-2,-52,4,k%3?8:14);g.restore()}g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64,24);g.moveTo(64,64);g.lineTo(90,74);g.stroke()});
  for(let k=0;k<4;k++)at(0,0,-1.6,k*Math.PI/2,()=>quad(V(-.8,9.7,1.14),V(.8,9.7,1.14),V(.8,11.3,1.14),V(-.8,11.3,1.14),cl,{uv:[0,0,1,0,1,1,0,1]}));for(let k=0;k<4;k++){const a=k*1.571+.785;post(.1,.1,1.5,tr,Math.cos(a)*1.1,11.8,-1.6+Math.sin(a)*1.1,6)}{const p=V(0,15.6,-1.6);for(let k=0;k<4;k++){const u=k*1.571+.785,v=u+1.571;quad(V(Math.cos(v)*1.9,13.3,-1.6+Math.sin(v)*1.9),V(Math.cos(u)*1.9,13.3,-1.6+Math.sin(u)*1.9),p,p.clone().add(V(0,.001,0)),sl)}}});
 wallLine(-33,22,-33,33,2.4);flag(-34.1,18.2,27.5,2.6,1.5,0,.3);post(.05,.05,3,wood,-34.1,15.4,27.5,6);
 const bn=drawn('4banner',1024,96,(g,w,h)=>{g.fillStyle='#efe6cf';g.fillRect(0,0,w,h);g.fillStyle='#8f2b25';g.fillRect(0,0,w,9);g.fillRect(0,h-9,w,9);g.font='700 42px Georgia,serif';g.textAlign='center';g.fillStyle='#22315c';g.fillText('STOCKTON & DARLINGTON RAILWAY  1825',w/2,66)});at(-32.5,0,27.5,Math.PI/2,()=>quad(V(-5,3.95,.32),V(5,3.95,.32),V(5,4.8,.36),V(-5,4.8,.36),bn,{uv:[0,0,1,0,1,1,0,1]}));
 prop('stall',-17.5,20.4,.1);prop('stall',-21.6,20.8,-.05);prop('stall',-17.2,27.6,Math.PI);prop('stall',-21.4,27.4,Math.PI-.1);near('well',-12.6,33.8,.4);near('trough',-10.8,36,.2);
 lite('coach',-24.8,35.6,1.9,1,0,.15);lite('horse',-20.7,34.3,1.9,1,0,.17);lite('horse',-20.4,35.7,1.9,1,0,.17,HIDE[1]);lite('wagon',-11.8,14.2,1.5);near('barrow',-14.6,16,.7);lite('barrel',-19.3,22.2);lite('barrel',-19,28.9);near('sack',-15.6,21.2);near('sack',-15.5,27.1,1);near('crate',-23.6,21.6,.4);lite('dog',-13.6,22.6,2.2,1,0,.07);
 for(let z=20;z>-42;z-=2.5){for(const y of[.45,.95])block(.07,.12,2.5,wood,7.1,y,z);block(.14,1.25,.14,wood,7.1,0,z-1.25)}
 RR(12,()=>house({w:10,h:5,wall:st,trim:tr,rm:clay,cols:3,wh:1.4,rise:2.3}),13);RR(22.6,()=>house({w:9,h:7.4,wall:br,trim:tr,rm:sl,cols:3,wh:1.6,rise:2.2}),13);RR(33,()=>house({w:10,h:5.4,wall:pl,trim:tr,rm:clay,cols:4,wh:1.4,rise:2.3}),12.6);
 // สุสานหน้าโบสถ์
 church(-20,74);for(const[x,w]of[[-28,14],[-11.7,13]]){block(w,1.05,.45,st,x,0,44.4,{lo:.7});block(w+.1,.14,.62,tr,x,1.05,44.4)}for(const x of[-21,-18.2]){block(.8,2.2,.8,tr,x,0,44.4);block(1,.2,1,tr,x,2.2,44.4)}floor('ground',-20.8,-18.4,42,50,.02,{tint:'#d8c8a4',edge:.4});
 for(const[x,z]of[[-27,46.4],[-24.6,47.8],[-23,46.2],[-14.3,46.6],[-12,47.8],[-9.8,46.7],[-7.4,48.4]])at(x,-.05,z,Math.PI+(rnd()-.5)*.3,()=>{const m=photo('stone','#a9a08c'),h=.9+rnd()*.4;block(.7,h,.16,m);block(.44,.16,.16,m,0,h)});
 // ---------- เมืองด้านหลังและด้านซ้าย: หลายร้อยหลัง ----------
 const F=[facade('4stone',{wall:'#c3ae88',trim:'#e4d6b6',kind:'stone',bay:2.7,floor:3,ww:.36,wh:.54}),facade('4brick',{wall:'#a5684f',trim:'#ddd0b2',kind:'brick',bay:2.6,floor:3,ww:.38,wh:.56}),facade('4wash',{wall:'#dfd3ba',trim:'#b9ab8d',kind:'plaster',bay:2.8,floor:3,ww:.36,wh:.52})],mill=facade('4mill',{wall:'#a98c68',trim:'#cdbb95',cell:4,kind:'stone',bay:3,floor:3.5,ww:.44,wh:.56}),tile=[clay,clay,sl,roofing('#8a4d36',1)];
 const stack=(x,z,y)=>{block(.8,1.6,.8,F[1],x,y,z,{hi:.8});};
 const home=(x,z,w,d,ry)=>{const q=noise2(x*.05+3,z*.05),f=Math.max(2,Math.round(1.7+q*1.6)),g=pick(F),h=f*3,y=high(x,z)-.3;{const e=rnd()<.14,W=e?d:w,D=e?w:d,rs=2+rnd()*.8,rm=pick(tile),cap=plain(g==F[0]?'#ad9a78':g==F[1]?'#8a5846':'#c9bda4');mass(w,f,d,g,x,z,{roof:'none',ry,y});at(x,y,z,ry+(e?Math.PI/2:0),()=>{const a=W/2+.25,b=D/2+.35,l=h-.16,t=h+rs;quad(V(-a,l,b),V(a,l,b),V(a,t,0),V(-a,t,0),rm);quad(V(a,l,-b),V(-a,l,-b),V(-a,t,0),V(a,t,0),rm);const X=W/2,Z=D/2;quad(V(X,h-.02,Z),V(X,h-.02,-Z),V(X,t-.05,0),V(X,t-.04,0),cap);quad(V(-X,h-.02,-Z),V(-X,h-.02,Z),V(-X,t-.05,0),V(-X,t-.04,0),cap)})};if(rnd()<.75)stack(x+w*.36,z,y+h+.9)};
 const turn=(x,z,w,d)=>home(x,z,d,w,Math.PI/2),clear=(x,z)=>toRiver(x,z)>13&&Math.hypot(x+20,z-72)>32&&Math.abs(x-X)>9;
 far(()=>{
  town([[-46,-19,-20,3.6]],[home],{lot:8.4,deep:8,street:5.5,keep:(x,z)=>toRiver(x,z)>14}); // หลังแถวบ้าน
  town([[-150,-56,-18,140]],[home,home,turn],{lot:9.6,deep:9,street:8,keep:(x,z)=>clear(x,z)&&rnd()<.93&&Math.hypot(x,z-20)<140});
  town([[-54,-40,50,130]],[home],{lot:8,deep:9,street:7,keep:clear});
  town([[-50,-5,108,150]],[home],{lot:9,deep:9,street:8,keep:clear});
  town([[13,23,24,132]],[turn],{lot:9,deep:9,street:3,keep:()=>rnd()<.95});town([[24,118,22,140]],[home,home,turn],{lot:9.6,deep:9,street:8,keep:(x,z)=>Math.hypot(x-10,z-10)<122&&rnd()<.9});
  town([[46,96,-34,22]],[home,turn],{lot:9.4,deep:9,street:9,keep:()=>rnd()<.72});
  // โรงปั่นด้ายริมเมือง
  for(const[x,z,w,f,ry,r]of[[33,-9,36,5,Math.PI/2,3],[41.5,14,20,4,0,2.6],[-44,-23.5,26,4,0,2.6],[-86,-20,30,5,0,3]])mass(w,f,12,mill,x,z,{roof:'gable',rise:r,rm:sl,ry,y:-.2,cap:'#9c8766'});
  for(const[x,z,h]of[[25.4,13.5,27],[-60,-19,24],[-104,-18,29]]){post(.85,1.5,h,br,x,-.2,z,10);post(1.15,1,.7,tr,x,h-1,z,10)}
  // หมู่บ้านและฟาร์มไกล ๆ
  for(const[x,z,n]of[[-62,-92,7],[52,-96,6],[-150,-84,8],[120,-70,7],[-20,-170,8],[160,40,6]])for(let k=0;k<n;k++)home(x+(rnd()-.5)*34,z+(rnd()-.5)*22,8+rnd()*3,7,rnd()*3);
  for(let k=0;k<290;k++){const a=rnd()*6.283,r=66+rnd()*rnd()*180,x=Math.cos(a)*r,z=Math.sin(a)*r;if(toRiver(x,z)<9||Math.abs(x-X)<8||z>-44&&z<150&&Math.abs(x)<150&&rnd()<.75)continue;copse(x,z,6+rnd()*5)}
  for(const[x0,z0,x1,z1]of[[9,-60,96,-74],[14,-84,130,-104],[-30,-66,-128,-60],[-24,-96,-140,-118],[30,-60,38,-150],[-52,-62,-60,-150],[90,-40,104,-130],[-110,-60,-124,-160],[-19,-54,-20,-140]])for(let u=0,n=Math.hypot(x1-x0,z1-z0)/4.2;u<n;u++){if(rnd()<.12)continue;const x=x0+(x1-x0)*u/n+rnd(),z=z0+(z1-z0)*u/n+rnd();if(toRiver(x,z)>7)copse(x,z,2.6+rnd()*(rnd()<.2?6:1.6))}
  for(const[x,z,s]of[[18,-28,8],[11.5,-38,7],[-19.5,-53,9],[-23.5,-40.5,8],[-26.5,-26,7],[22,-42,8]])copse(x,z,s);for(const[x,z,s]of[[-31,58,9],[-33,66,10],[-33,82,10],[-6,60,8],[-7,86,9],[-28,92,10],[-12,94,9]])copse(x,z,s,-.2)
 });
 smoke(4,.9,'#4a4744',25.4,26.6,13.5,.42,3);
 flush();
 // ---------- ฝั่งขวาของราง: ทุ่ง รั้ว กองฟาง และแถวกระท่อม ----------
 for(const[x,z,s]of[[12,-22,1.3],[15.5,-20,1.1],[20,-38,1.3],[10.5,-5,1]])lite('hay',x,z,0,s);
 lite('barn',15,-31,-.6,1.5,0,.2);at(26,0,-39,-.5,()=>lite('thatched',0,0,0,1.15,0,.22));lite('windmill',46,-78,-.4,1.9,high(46,-78)-.2,.3);
 for(const[x,z,s]of[[12,-14,.95],[15,2,1]])plant('oak',x,z,s,rnd()*6,.8+rnd()*.4);
 for(let k=0;k<4;k++)plant('bush',8.3+rnd(),6-k*10,1.2+rnd()*.7);tufts(8,5.5,9,-30,9);
 for(const[x,z]of[[11,-20]])lite('horse',x+2,z-4,rnd()*6,.95,0,.2,pick(HIDE));
 LOD=2;crowd(scatter(6,7.7,9.2,-39,-17),X,-26);crowd(scatter(7,6,9.5,17,33,.9),X,12);
 flush();
 // ---------- ด้านหน้า: สะพานสเกิร์น ขบวนรถม้า และฝูงชน ----------
 bridge();
 for(let k=0;k<6;k++)chaldron(-7.5+k*3.1,-48.8,Math.PI/2,8.86);lite('horse',12.6,-48.8,Math.PI/2,1,8.86,.2);
 LOD=2;crowd(scatter(13,-26,27,-47.1,-46.7,.8),undefined,0,8.86);for(let k=0;k<6;k+=2)human(k%4?'gent':'lady',k%3?'cheer':'stand',-7.5+k*3.1,-48.7,0,10.6);
 for(const[x,c]of[[-21,0],[-12.5,2],[-4,1],[9,3],[20,0]]){post(.05,.06,4.6,wood,x,8.8,-46.2,6);flag(x,13.3,-46.2,2.3,1.35,c,.15)}
 LOD=1;rider(X,-23.6,Math.PI);post(.03,.03,3.4,wood,X+.42,1.5,-23.7,5);flag(X+.42,4.8,-23.7,1.7,1,2,-.5); // คนขี่ม้าถือธงนำขบวน
 rider(-3.4,-27.5,2.8);rider(1,-33,Math.PI);
 crowd(scatter(20,-7.4,1.6,-41,-18.4,.95),X,-20);
 for(const[x,z]of[[-8.4,-41],[-20,-40],[-9,-29.8],[-21,-28.4],[-11.5,-27.4]])plant('bush',x,z,1.4+rnd()*.6);
 lite('horse',-6.2,-24.5,.3,1,0,.17);near('cart',-6.3,-20.4,.3);
 flush();
 LOD=0; // ---------- หน้าจัตุรัสและข้างราง (ใกล้ผู้เล่น) ----------
 near('bench',-6.4,-1.6,Math.PI/2);near('freight',-6.2,-15.5,.6);near('barrel',-6.4,-4.2,0,1,.08);near('sack',-6,-14.2);near('sack',-6.4,-13.8,1,.9);near('trunk',-2.2,-9.6,.3,1,.055);near('flowers',-7.3,-9.8,Math.PI/2,1,.1);near('flowers',-7.3,-4.6,Math.PI/2,1,.1);
 tufts(14,-8.8,-7.2,-26,9,1.1);
 crowd([[-6.8,-6.8],[-7,-12],[-5.7,-11.4],[-7.3,.9],[-6.6,1.6]],X,-14);
 const rope=plain('#d8cfb8',{side:T.DoubleSide}),fl=['#b3352e','#efe6cf','#2f4f86'].map(c=>plain(c,{side:T.DoubleSide}));
 const bunting=(a,b,sag,n)=>{wire(a,b,sag,rope,14);for(let k=1;k<n;k++){const u=k/n,q=a.clone().lerp(b,u),d=b.clone().sub(a).setY(0).normalize().multiplyScalar(.17);q.y-=4*sag*u*(1-u);quad(V(q.x,q.y-.42,q.z),V(q.x+.001,q.y-.42,q.z),V(q.x+d.x,q.y,q.z+d.z),V(q.x-d.x,q.y,q.z-d.z),fl[k%3])}};
 for(const z of[-9,-16,-23]){post(.05,.07,4.5,wood,-7.4,0,z,8);post(.05,.07,4.2,wood,1.95,0,z+.4,8);bunting(V(-7.4,4.4,z),V(1.9,4.1,z+.4),.7,18)}
 for(const[a,b]of[[[-9.4,5,10.6],[-15,5.4,40]],[[-20,6.8,12.2],[-26,5.4,40]],[[-31,5.6,12.2],[-40,6,42.8]],[[-9.4,5,10.6],[1.6,4.6,16]]])bunting(V(...a),V(...b),1.1,30);
 for(const[x,z]of[[-15,40],[-26,40],[1.6,16]])post(.06,.08,5.6,wood,x,0,z,8);flag(-15,5.6,40,1.9,1.1,1,.2);flag(-26,5.6,40,1.9,1.1,0,.2);flag(1.6,5.5,16,1.7,1,0,2.9);
 flag(-9.1,6.6,6,2,1.2,0,.35);post(.04,.04,2.4,wood,-9.1,4.3,6,6);flag(-8.7,6.5,-8,2,1.2,3,.35);post(.04,.04,2.4,wood,-8.7,4.2,-8,6);
 lamps('lamp');
 LOD=1; // ---------- ผู้คนในตลาด ----------
 crowd([[-16.2,22.4],[-17.6,22.6],[-18.8,22.2],[-21,22.6],[-22.4,22.8]],-19,19.5);crowd([[-16.6,25.6],[-18,25.4],[-20.6,25.4],[-22,25.6]],-19,28);
 crowd([[-9.5,20.5],[-10.6,21.2],[-9.7,24.6],[-8.6,31.5],[-10,32],[-14,32.4],[-28.6,20],[-29.2,21.2],[-29.4,24],[-14.2,18.1],[-26.8,33.8],[-6.6,34.5],[-4.8,35.5],[-3,36],[-2.6,38]],-12,26);
 LOD=1;crowd([[-40,18],[-38.6,19],[-41,29],[-39.6,30.4],[-38,37],[-36.4,38],[-20,41.5]],-30,28);rider(-37.5,24,1.2);
 flags();birdMesh=mesh(Object.assign(new T.BufferGeometry().setAttribute('position',new T.BufferAttribute(new Float32Array(birds.length*12),3)).setIndex(birds.flatMap((_,k)=>[k*4,k*4+1,k*4+2,k*4,k*4+3,k*4+1]))),new T.MeshBasicMaterial({color:lin('#23242a'),side:T.DoubleSide}),0,0,0);birdMesh.userData.live=1;birdMesh.castShadow=birdMesh.receiveShadow=false;birdMesh.frustumCulled=false;fly(0);
 skyline('day',[{t:'',y:.3,a:.1,k:.2,c:'#4a5a52'},{t:'t',y:.2,a:.05,k:.34},{t:'t',y:.12,a:.02,k:.52}])}};
}
