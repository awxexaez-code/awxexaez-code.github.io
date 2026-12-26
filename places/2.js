// สถานี 2: เคมบริดจ์ ค.ศ. 1687 — ประตูใหญ่กับลานใหญ่ของทรินิตี โบสถ์คิงส์ โบสถ์เกรตเซนต์แมรี สะพานแคลร์ แม่น้ำแคม และตลาด
(()=>{
let boats=[],swans=[],birds=[],time=0;
const PI=Math.PI,H2=PI/2;
// ---------- วัสดุเฉพาะเมืองนี้ ----------
const M2={};
// ชิ้นเล็กไม่ต้องมีด้านล่าง (มองไม่เห็น): ประหยัดสามเหลี่ยม
const solid=window.block;function block(w,h,d,mat,x=0,y=0,z=0,o={}){if(h>.7||y<=.3||o.under)return solid(w,h,d,mat,x,y,z,o);const old=CTX;CTX=old.clone().multiply(new T.Matrix4().makeTranslation(0,y,0));solid(w,h,d,mat,x,0,z,o);CTX=old}
// รวมสีล้วนทุกสีเป็นวัสดุเดียว และรวมผิวที่ไม่ทอดเงาของใกล้กับไกลเข้าด้วยกัน: วาดน้อยครั้งลงมาก
function gather(){for(const B of[BATCH,FARB])for(const[m,l]of[...B]){if(m===M2.lump||m===MAT.props||m.map||m.metalness>0||m.transparent||!m.vertexColors)continue;for(const g of l){const n=g.attributes.position.count,q=g.attributes.color,a=new Float32Array(n*3),k=[m.color.r,m.color.g,m.color.b];for(let v=0;v<n;v++)for(let j=0;j<3;j++)a[v*3+j]=k[j]*(q?q.array[v*q.itemSize+j]:1);g.setAttribute('color',new T.BufferAttribute(a,3));if(!B.has(M2.lump))B.set(M2.lump,[]);B.get(M2.lump).push(g)}B.delete(m)}
 for(const[m,l]of[...BATCH])if(FARB.has(m)&&m!==MAT.shade&&(NOCAST.has(m)||m===MAT.panes)){FARB.get(m).push(...l);BATCH.delete(m)}}
const paint=(c,f=1)=>{const k=lin(c);return[k.r*f,k.g*f,k.b*f]};
function lump(g,c,x,y,z,{ry=0,rz=0,rx=0,s=[1,1,1],f=1}={}){ // รูปทรงเล็ก ๆ ทุกสีใช้วัสดุเดียวกัน จึงวาดครั้งเดียว
 g.applyMatrix4(new T.Matrix4().compose(V(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),V(...s)));const n=g.attributes.position.count,q=paint(c,f),a=new Float32Array(n*3);for(let k=0;k<n;k++)a.set(q,k*3);g.setAttribute('color',new T.BufferAttribute(a,3));return put(g,M2.lump)}
const ballg=(r=1,a=9,b=7)=>new T.SphereGeometry(r,a,b),rod=(a,b,h,n=7)=>new T.CylinderGeometry(a,b,h,n);
// กระจุกใบไม้หนา ๆ (บน) และต้นไม้ทั้งต้นสำหรับไกล ๆ (ล่าง) วาดจากภาพใบโอ๊กจริง
function leafy(g){const L=PIC['leaves.webp'].t.image,q=L.width/1024,bits=[[0,5,345,280],[215,195,295,200],[5,320,315,190],[362,5,136,150]];
 const twig=(x,y,s,a,dark)=>{const b=bits[Math.floor(rnd()*bits.length)];g.save();g.translate(x,y);g.rotate(a);g.filter=`brightness(${dark}) saturate(.9)`;g.drawImage(L,b[0]*q,b[1]*q,b[2]*q,b[3]*q,-b[2]*s/2,-b[3]*s/2,b[2]*s,b[3]*s);g.restore()};
 for(let k=0;k<4;k++){const X=128+k*256;for(let n=0;n<30;n++){const a=rnd()*6.3,d=Math.pow(rnd(),.6)*86;twig(X+Math.cos(a)*d,128+Math.sin(a)*d*.9,.24+rnd()*.12,rnd()*6.3,.75+.5*n/54)}}
 for(let k=0;k<3;k++){const X=170+k*341,W=[128,112,92][k],T_=[300,310,280][k];g.filter='none';g.fillStyle='#3d3022';g.beginPath();g.moveTo(X-13,1022);g.lineTo(X-7,800);g.lineTo(X+7,800);g.lineTo(X+13,1022);g.fill();
  const cy=(T_+900)/2,ry=(900-T_)/2-34;for(let n=0;n<330;n++){const a=rnd()*6.3,d=Math.sqrt(rnd()),u=Math.cos(a)*d,v=Math.sin(a)*d;const lump_=1+.12*Math.sin(a*5+k*2);twig(X+u*W*lump_,cy+v*ry*lump_,.2+rnd()*.14,rnd()*6.3,(.42+.4*n/330)*(1.12-.38*v)+u*.08)}}
 g.filter='none'}
function mats(){ // MAT เก็บวัสดุไว้ให้ใช้ซ้ำเมื่อเล่นรอบใหม่
 M2.lump=plain('#ffffff',{roughness:.85});
 M2.leaf=drawn('2leaf',1024,1024,leafy,{alphaTest:.45,side:T.DoubleSide,roughness:.85,color:new T.Color(1.5,1.6,1.1)});
 // ใบไม้สองด้านต้องสว่างเท่ากัน ไม่งั้นพุ่มจะเป็นแผ่นดำสลับขาว
 M2.leaf.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 geometryNormal=normal;')};
 M2.water=drawn('2water',256,256,(g,w,h)=>{g.fillStyle='#4d5b45';g.fillRect(0,0,w,h);for(let n=0;n<260;n++){g.fillStyle=n%2?'rgba(20,34,28,.22)':'rgba(170,190,180,.12)';const x=rnd()*w,y=rnd()*h,a=10+rnd()*34;for(const d of[-w,0])g.fillRect(x+d,y,a,1+rnd()*2.5)}},{roughness:.13},7);
 if(!M2.water.normalMap){M2.water.normalMap=PIC['ground-n.jpg'].t;M2.water.normalScale=new T.Vector2(.16,.16)}
 // หน้าต่างสูงของโบสถ์คิงส์: ซ้าย = ด้านข้าง 5 ช่อง ขวา = หน้าต่างใหญ่ด้านตะวันตก 9 ช่อง
 M2.tall=drawn('2tall',1024,1024,g=>{for(const[X,n]of[[0,5],[512,9]]){g.save();g.translate(X,0);const arch=p=>{g.beginPath();g.moveTo(p,1020);g.lineTo(p,250);g.quadraticCurveTo(p+14,90,256,p);g.quadraticCurveTo(498-p,90,512-p,250);g.lineTo(512-p,1020);g.closePath()};
   arch(2);g.fillStyle='#d9ccae';g.fill();arch(26);g.clip();const s=g.createLinearGradient(0,0,300,1024);s.addColorStop(0,'#566673');s.addColorStop(.4,'#2f3b46');s.addColorStop(1,'#1b2229');g.fillStyle=s;g.fillRect(0,0,512,1024);
   for(let k=0;k<900;k++){g.fillStyle=['#7a2f33','#2f4f86','#8a7a3a','#3f6b4a','#9aa6ac'][k%5]+'55';g.fillRect(rnd()*512,rnd()*1024,8+rnd()*20,10+rnd()*26)}
   g.strokeStyle='#e2d6ba';const w=460/n;for(let k=1;k<n;k++){g.lineWidth=k%3?11:17;g.beginPath();g.moveTo(26+k*w,1024);g.lineTo(26+k*w,40);g.stroke()}
   for(let r=0;r<3;r++)for(let k=0;k<n;k++){const y=[330,640,985][r];g.lineWidth=9;g.beginPath();g.moveTo(26+k*w,y);g.quadraticCurveTo(26+k*w+w/2,y-w*1.1,26+(k+1)*w,y);g.stroke();if(r<2){g.fillStyle='#e2d6ba';g.fillRect(20,y-4,480,13)}}
   for(let k=0;k<n*2;k++){g.lineWidth=7;g.beginPath();g.moveTo(26+k*w/2,300);g.lineTo(26+k*w/2,60);g.stroke()}g.restore()}},{alphaTest:.5,roughness:.34});
 M2.arms=drawn('2arms',1024,256,(g,w,h)=>{g.fillStyle='#d8c8a2';g.fillRect(0,0,w,h);const C=[['#9c2f2a','#d8b04a'],['#2c4a80','#d8b04a'],['#e4dcc6','#9c2f2a'],['#2c4a80','#e4dcc6'],['#9c2f2a','#e4dcc6'],['#d8b04a','#2c4a80']];
  for(let k=0;k<7;k++){const x=12+k*145,mid=k==3,c=mid?C[1]:C[k%6];g.fillStyle='#8d7d5c';g.fillRect(x,14,130,228);g.fillStyle='#c4b188';g.fillRect(x+7,20,116,216);g.save();g.beginPath();g.moveTo(x+20,40);g.lineTo(x+110,40);g.lineTo(x+110,130);g.quadraticCurveTo(x+108,185,x+65,212);g.quadraticCurveTo(x+22,185,x+20,130);g.closePath();g.fillStyle=c[0];g.fill();g.clip();g.fillStyle=c[1];
   if(k%2){g.fillRect(x+65,40,60,86);g.fillRect(x,126,65,90)}for(let a=0;a<3;a++)for(let b=0;b<2;b++){g.fillStyle=k%2?c[(a+b)%2]:c[1];g.beginPath();g.arc(x+42+b*46,64+a*42,11,0,7);g.fill()}g.restore()}});
 M2.clock=drawn('2clock',256,256,g=>{g.fillStyle='#d8c8a2';g.fillRect(0,0,256,256);g.fillStyle='#23344f';g.beginPath();g.arc(128,128,122,0,7);g.fill();g.strokeStyle='#d8b04a';g.lineWidth=6;for(const r of[116,84]){g.beginPath();g.arc(128,128,r,0,7);g.stroke()}g.fillStyle='#e9c766';g.font='700 25px serif';g.textAlign='center';g.textBaseline='middle';'XII I II III IIII V VI VII VIII IX X XI'.split(' ').forEach((s,k)=>{g.save();g.translate(128,128);g.rotate(k*PI/6);g.fillText(s,0,-100);g.restore()});g.save();g.translate(128,128);g.rotate(1.25);g.beginPath();g.moveTo(-7,14);g.lineTo(0,-78);g.lineTo(7,14);g.fill();g.restore()});
 M2.cloth=drawn('2cloth',256,128,(g,w,h)=>{['#8c3a2c','#c9b88c','#4a5d3c','#c9b88c'].forEach((c,k)=>{g.fillStyle=c;g.fillRect(k*64,0,64,h)});for(let n=0;n<240;n++){g.fillStyle=`rgba(40,28,14,${rnd()*.14})`;g.fillRect(rnd()*w,rnd()*h,2+rnd()*20,1+rnd()*8)}},{side:T.DoubleSide});
 // บ้านโครงไม้: ใช้ facade() แล้ววาดคานไม้ทับลงบนภาพเดิม
 const wood=(f,c,seedy)=>{if(f.userData.done)return f;f.userData.done=1;const im=f.map.image,g=im.getContext('2d'),S=256;const beam=(x,y,X,Y,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();g.strokeStyle='rgba(255,220,170,.12)';g.lineWidth=2;g.beginPath();g.moveTo(x+w/3,y+w/3);g.lineTo(X+w/3,Y+w/3);g.stroke()};
  for(let y=0;y<4;y++){beam(0,y*S+8,1024,y*S+8,20);beam(0,y*S+248,1024,y*S+248,15);for(let x=0;x<4;x++){const X=x*S,Y=y*S;beam(X+4,Y,X+4,Y+S,18);if(seedy){for(const d of[34,222])beam(X+d,Y,X+d,Y+S,10);beam(X+66,Y+205,X+66,Y+S,10);beam(X+128,Y+205,X+128,Y+S,10);beam(X+190,Y+205,X+190,Y+S,10)}
    else if((x+y)%2){beam(X+8,Y+S-10,X+62,Y+18,12)}else{beam(X+248,Y+S-10,X+194,Y+18,12)}beam(X+62,Y,X+62,Y+S,10);beam(X+194,Y,X+194,Y+S,10);beam(X+62,Y+206,X+194,Y+206,10)}}f.map.needsUpdate=true;return f};
 const o={cell:1,bay:2.3,floor:2.7,ww:.4,wh:.56,trim:'#4a3625'};
 M2.t=[wood(facade('2timA',{...o,wall:'#e6dcc3'}),'#33261c',true),wood(facade('2timB',{...o,wall:'#cfa768'}),'#3f2c1d',false),wood(facade('2timC',{...o,wall:'#d9c3a4'}),'#54402e',false)];
 M2.brick=facade('2brick',{wall:'#96553d',kind:'brick',cell:0,bay:2.5,floor:3,trim:'#d8c8a2'});M2.plas=facade('2plas',{wall:'#d6c7a6',cell:0,bay:2.5,floor:2.9,trim:'#b8a582',ww:.38,wh:.5});
 M2.coll=facade('2coll',{wall:'#cdb88c',kind:'stone',cell:1,bay:3.1,floor:3.5,trim:'#e4d6b2',ww:.4,wh:.55});
 // ชั้นล่างของร้านค้า: ประตู บานพับไม้เปิดเป็นโต๊ะขายของ
 M2.shop=facade('2shop',{wall:'#d8cbad',cell:1,bay:2.3,floor:2.7,trim:'#4a3625'});if(!M2.shop.userData.done){M2.shop.userData.done=1;const g=M2.shop.map.image.getContext('2d'),dark=panes(false).map.image,S=256;
  for(let y=0;y<4;y++)for(let x=0;x<4;x++){const X=x*S,Y=y*S;g.fillStyle=['#dccfb2','#cbb58c','#d9c4a0','#c7b79a'][y];g.fillRect(X,Y,S,S);if((x+y)%2){g.fillStyle='#3a2a1d';g.fillRect(X+72,Y+46,112,210);for(let k=0;k<5;k++){g.fillStyle=['#5b4028','#4d3521','#654a30'][(k+y)%3];g.fillRect(X+80+k*19,Y+54,18,202)}g.fillStyle='#17130f';g.fillRect(X+80,Y+92,96,6);g.fillRect(X+80,Y+196,96,6)}
   else{g.fillStyle='#33261b';g.fillRect(X+30,Y+52,196,130);const s=g.createLinearGradient(0,Y+60,0,Y+175);s.addColorStop(0,'#15110d');s.addColorStop(1,'#4a3a28');g.fillStyle=s;g.fillRect(X+40,Y+62,176,112);for(let k=0;k<16;k++){g.fillStyle=['#a5482f','#c9a24a','#7d8b4a','#b98f5e','#8a6a4a'][k%5];g.beginPath();g.arc(X+50+k*10.5,Y+164-(k%3)*6,7+k%3*2,0,7);g.fill()}g.fillStyle='#6d5033';g.fillRect(X+26,Y+176,204,16);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(X+30,Y+192,196,9);g.fillStyle='#5a4029';g.fillRect(X+30,Y+38,196,16)}
   g.fillStyle='#3b2b1e';g.fillRect(X,Y,14,S);g.fillRect(X,Y,S,20);g.fillStyle='#8c8069';g.fillRect(X,Y+238,S,18)}M2.shop.map.needsUpdate=true}
 M2.st=photo('stone','#dcc79c');M2.tr=photo('stone','#f0e2c2');M2.br=photo('brick','#a89684');M2.sl=roofing('#6b6a66',0);M2.ti=[roofing('#7d4a34',0),roofing('#6d4433',0),roofing('#5f554a',0),roofing('#87593c',0)];M2.lead=plain('#747b7d',{roughness:.65})}
// ---------- ต้นไม้ ----------
function tree(x,z,h=10,tint=1,wide=.42,y=0){const r=h*wide,cy=y+h*.62,ry=h*.40,g=new T.CylinderGeometry(h*.017,h*.04,h*.6,7,3),p=g.attributes.position;for(let k=0;k<p.count;k++)p.setX(k,p.getX(k)+Math.sin((p.getY(k)/h+.3)*7+x)*h*.012);g.translate(x,y+h*.3,z);put(g,MAT.bark);
 for(let k=0;k<5;k++){const a=k*1.26+x,b=rod(h*.006,h*.016,h*.36,5);b.translate(0,h*.18,0);b.rotateZ(-.75);b.rotateY(a);b.translate(x,y+h*(.34+.04*k),z);put(b,MAT.bark)}
 const n=Math.round(FAR?70:110+h*3),P=[],N=[],U=[],C=[],I=[],e=V(0,0,0),u=V(0,0,0),v=V(0,0,0),lobes=[];for(let k=0;k<7;k++){const a=k*2.4+x,q=k/6-.45,f=k==6?.12:.52;lobes.push([Math.cos(a)*r*f,q*ry*.95,Math.sin(a)*r*f])}
 for(let k=0;k<n;k++){const c=lobes[k%7],q=1-2*((k*.618)%1),a=k*2.4+rnd(),s=Math.sqrt(1-q*q),d=.6+rnd()*.42;e.set(Math.cos(a)*s,q,Math.sin(a)*s);const X=c[0]+e.x*r*.62*d,Y=c[1]+e.y*ry*.62*d,Z=c[2]+e.z*r*.62*d,w=h*(FAR?.115:.082+rnd()*.04);
  u.set(rnd()-.5,(rnd()-.5)*.8,rnd()-.5).normalize();v.set(e.x+(rnd()-.5)*.9,e.y+(rnd()-.5)*.9,e.z+(rnd()-.5)*.9).cross(u).normalize();u.cross(v).normalize();const o=V(X/r,Y/ry+.55,Z/r),dep=Math.min(1,o.length()),nn=o.normalize(),t=tint*(.62+.32*dep+.2*nn.y)*(.88+rnd()*.24),b=P.length/3,cell=Math.floor(rnd()*4)/4;
  for(const[i,j]of[[-1,-1],[1,-1],[1,1],[-1,1]]){P.push(x+X+(u.x*i+v.x*j)*w,cy+Y+(u.y*i+v.y*j)*w,z+Z+(u.z*i+v.z*j)*w);N.push(nn.x,nn.y,nn.z);U.push(cell+(i>0?.249:.001),j>0?.999:.752);C.push(t*(1+.06*Math.sin(x)),t,t*.95)}I.push(b,b+1,b+2,b,b+2,b+3)}
 const f=new T.BufferGeometry();for(const[k,a,s]of[['position',P,3],['normal',N,3],['uv',U,2],['color',C,3]])f.setAttribute(k,new T.Float32BufferAttribute(a,s));f.setIndex(I);put(f,M2.leaf);if(!y)shade(x,z,r*2.1,r*2.1,0,.5);if(inArea(x,z,1))SOLID.push([x,z,.4+h*.035])}
// ต้นไม้ไกล: ภาพทั้งต้นสองแผ่นไขว้กัน
function oakCard(x,z,h=10,tint=1){const k=Math.floor(rnd()*3),w=h*.23*1.0,a0=rnd()*3;for(const a of[a0,a0+H2]){const c=Math.cos(a)*w*1.02,s=Math.sin(a)*w*1.02,g=quad(V(x-c,-.1,z-s),V(x+c,-.1,z+s),V(x+c,h,z+s),V(x-c,h,z-s),M2.leaf,{uv:[k/3+.002,.002,k/3+.33,.002,k/3+.33,.745,k/3+.002,.745]});const n=g.attributes.normal;for(let q=0;q<4;q++)n.setXYZ(q,0,.9,.43);g.setAttribute('color',new T.Float32BufferAttribute([0,1,2,3].flatMap(q=>{const t=tint*(q<2?.8:1.05);return[t,t,t*.95]}),3))}}
function grove(x0,x1,z0,z1,n,h=11){for(let k=0;k<n;k++)oakCard(x0+rnd()*(x1-x0),z0+rnd()*(z1-z0),h*(.75+rnd()*.5),.8+rnd()*.35)}
// ---------- บ้านและวิทยาลัย ----------
const pick=a=>a[Math.floor(rnd()*a.length)];
function timber(x,z,w,ry,fl=2,near=0,jut=.55,d=7){const f=pick(M2.t),r=pick(M2.ti);at(x,0,z,ry,()=>{mass(w-.1,1,d,M2.shop,0,-d/2,{roof:'none'});block(w-.02,.24,d+jut,plain('#3b2b1e'),0,2.62,-d/2+jut/2);
  mass(w-.06,fl,d+jut,f,0,-d/2+jut/2,{y:2.8,roof:rnd()<.62?'front':'gable',rise:2.4+rnd()*1.3,rm:r,cap:'#4a3a2b'});const h=2.8+fl*2.7;block(.8,2.4+rnd(),.9,M2.br,(rnd()<.5?-1:1)*(w/2-.7),h+.3,-d*.62);
  if(near){for(let k=-1;k<=1;k++)block(.2,.55,jut-.05,plain('#3b2b1e'),k*(w/2-.25),2.1,jut/2-.02);if(rnd()<.7){block(.06,.06,1.2,plain('#1d1d20'),w/2-1,4.4,jut+.6);lump(new T.BoxGeometry(.06,.75,.7),pick(['#7a2b22','#24466b','#3f5a35','#a07a2c']),w/2-1,3.95,jut+.8);lump(ballg(.17,8,6),'#e0c070',w/2-1,3.95,jut+.8,{s:[.35,1,1]})}}})}
const styles=()=>{const q=['#d9ccae','#c79f63','#c9b594'],P=k=>plain(k);return[(x,z,w,d,ry)=>{const k=Math.floor(rnd()*3);home(w,2+(rnd()<.45),d,M2.t[k],x,z,{ry,front:rnd()<.5,rise:2.4+rnd()*1.4,rm:pick(M2.ti),cap:P(q[k])});stack(x+w*.3,z,8)},
 (x,z,w,d,ry)=>{home(w,2+(rnd()<.35),d,M2.plas,x,z,{ry,rm:pick(M2.ti),cap:P('#cbbd9d')});stack(x-w*.3,z,7.6)},(x,z,w,d,ry)=>home(w,2+(rnd()<.3),d,M2.brick,x,z,{ry,front:rnd()<.3,rm:pick(M2.ti),cap:P('#8d5a45')}),
 (x,z,w,d,ry)=>home(w,2,d,M2.t[0],x,z,{ry,rise:3.2,rm:M2.ti[2],cap:P(q[0])})]};
const stack=(x,z,y)=>block(.8,1.9,.8,M2.br,x,y,z,{top:false});
const cren=(w,y,z,mat=M2.tr,s=1.3)=>{const n=Math.floor(w/s);for(let k=0;k<n;k++)quad2((k-(n-1)/2)*s,y,z,mat)};
const quad2=(x,y,z,mat)=>block(.75,.6,.35,mat,x,y,z);
// ปีกตึกวิทยาลัย: หน้าอยู่ที่ z=0 ในแกนของตัวเอง; both = มีหน้าต่างด้านหลังด้วย
function range(w,x,z,ry,n,{h=7,d=7,both=0,but=1,chim=2}={}){const{st,tr,sl}=M2;at(x,0,z,ry,()=>{block(w,h,d,st,0,0,-d/2,{lo:.75,top:false});block(w,.6,.35,st,0,h,-.05,{under:1});cren(w,h+.6,-.05);gable(w,d-1,h,2.6,sl,st,.1,-.6);
  const face=(but)=>{block(w+.1,.5,.3,tr,0,0,.02);block(w,.18,.25,tr,0,3.5,.03);for(let k=0;k<n;k++){const x=(k-(n-1)/2)*w/n;for(const y of[1,4.4]){pane(1,x,y,1.3,1.9);block(1.6,.12,.25,tr,x,y-.12,.05)}if(k&&but){const b=x-w/n/2;block(.55,5.2,.7,st,b,0,.25,{lo:.7});block(.6,.2,.8,tr,b,5.2,.25)}}};
  face(but);if(both)at(0,0,-d,PI,()=>{face(0);block(w,.6,.35,st,0,h,-.05,{under:1});cren(w,h+.6,-.05)});
  for(let k=0;k<chim;k++){const x=chim>1?-w*.36+k*w*.72/(chim-1):0;block(1,3.4,1,st,x,h+1.4,-d/2-.1);for(const e of[-.25,.25])post(.14,.16,.7,tr,x+e,h+4.8,-d/2-.1,6)}})}
const turret=(x,z,r,h,mat,n=8)=>{post(r,r*1.06,h,mat,x,0,z,n);for(const y of[h*.36,h*.66,h-1])post(r+.12,r+.12,.22,M2.tr,x,y,z,n);post(r+.16,r+.1,.9,mat,x,h-.1,z,n);for(let k=0;k<8;k+=1){const a=k*PI/4+PI/8;at(x+Math.cos(a)*r*.98,0,z+Math.sin(a)*r*.98,-a,()=>block(.3,.55,r*.42,M2.tr,0,h+.75,0))}};
const pinn=(x,y,z,r,h,mat=M2.tr)=>{const c=[[1,1],[1,-1],[-1,-1],[-1,1]].map(([a,b])=>V(x+a*r*.75,y,z+b*r*.75)),t=V(x,y+h,z),e=V(.001,0,0);for(let k=0;k<4;k++){const a=c[k],b=c[(k+1)%4];tri(b,a,t,mat)}};
const tri=(a,b,t,mat,lo=1)=>{const g=new T.BufferGeometry(),n=b.clone().sub(a).cross(t.clone().sub(a)).normalize(),m=mat.userData.m||1,w=a.distanceTo(b)/m;g.setAttribute('position',new T.Float32BufferAttribute([a,b,t].flatMap(p=>[p.x,p.y,p.z]),3));g.setAttribute('normal',new T.Float32BufferAttribute([n,n,n].flatMap(p=>[p.x,p.y,p.z]),3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,w,0,w/2,(t.y-a.y)/m],2));g.setAttribute('color',new T.Float32BufferAttribute(Array(9).fill(lo),3));g.setIndex([0,1,2]);put(g,mat)};
// บ้านไกล: หลังคาแบบประหยัด (ผนัง 8 + หลังคา 6 สามเหลี่ยม)
function home(w,fl,d,f,x,z,{ry=0,front=0,rise=2.6,rm,cap}){mass(w,fl,d,f,x,z,{ry,roof:'none'});at(x,fl*f.userData.fh,z,ry+(front?H2:0),()=>{const X=(front?d:w)/2,Z=(front?w:d)/2,o=.35,e=o*rise/Z;quad(V(-X-o,-e,Z+o),V(X+o,-e,Z+o),V(X+o,rise,0),V(-X-o,rise,0),rm);quad(V(X+o,-e,-Z-o),V(-X-o,-e,-Z-o),V(-X-o,rise,0),V(X+o,rise,0),rm);tri(V(X,0,Z),V(X,0,-Z),V(X,rise,0),cap,.9);tri(V(-X,0,-Z),V(-X,0,Z),V(-X,rise,0),cap,.9)})}
function figure(x,z,ry,a,b,hat){at(x,0,z,ry,()=>{lump(rod(.17,.34,.98,7),a,0,.49,0);lump(ballg(.235,7,5),b,0,1.2,0,{s:[1,1.25,.72]});for(const s of[-1,1]){lump(rod(.065,.05,.36,5),b,s*.23,1.2,.05,{rx:-.35,rz:s*.22});lump(rod(.05,.045,.32,5),b,s*.2,1.03,.22,{rx:-1.35,rz:-s*.35});}lump(ballg(.115,7,5),'#d8a888',0,1.62,.015,{s:[.9,1.12,1]});
 lump(ballg(.125,6,4),hat?'#4a3626':'#6a4a30',0,1.63,-.03,{s:[1,1.15,.95]});if(hat){lump(rod(.25,.25,.025,10),'#2b231c',0,1.71,0);lump(rod(.11,.14,.13,8),'#2b231c',0,1.78,0)}else{lump(ballg(.135,6,4),'#d9cfb8',0,1.69,-.025,{s:[1,.75,1.05]});lump(new T.BoxGeometry(.3,.5,.02),'#d9cfb8',0,.78,.26,{rx:-.17})}})}
// หน้าต่างสูง: side 0 = ด้านข้าง 1 = ตะวันตก
const tall=(k,x,y,w,h,z)=>quad(V(x-w/2,y,z),V(x+w/2,y,z),V(x+w/2,y+h,z),V(x-w/2,y+h,z),M2.tall,{uv:[k*.5+.002,.004,k*.5+.498,.004,k*.5+.498,.999,k*.5+.002,.999]});
function gate(){const{st,tr,br}=M2,G=[[0,1.75,2.7]];at(-12,0,-12,H2,()=>{ // ประตูใหญ่ของทรินิตี (Great Gate)
  wallArch(8,13,[[0,1.75,2.7],[2.75,.5,1.7]],br,.35,.9);wallArch(8,13,G,br,-8.1,.9);for(const s of[-1,1]){block(.5,13,8,br,s*3.75,0,-4,{lo:.8});block(.3,4.6,8,st,s*1.92,0,-4.2,{lo:.6})}block(7.6,.3,7.9,photo('boards','#e8d2b4'),0,4.55,-4.4,{lo:1.6,hi:1.6,under:1});for(let k=0;k<5;k++)block(3.6,.24,.26,photo('boards','#b89a78'),0,4.32,-1.2-k*1.6,{lo:1.3,hi:1.3,under:1});block(7.8,.3,8.4,M2.lead,0,12.7,-4);
  for(const z of[.4,-8.95]){for(let k=0;k<=12;k++){const a=k/12*PI;at(-Math.cos(a)*1.95,2.7+Math.sin(a)*1.95,z,0,()=>{const g=new T.BoxGeometry(.5,.42,.24);g.rotateZ(H2-a+H2);put(g,tr)})}for(const s of[-1,1])block(.36,2.7,.26,tr,s*1.95,0,z)}
  pane(6,2.75,.03,1.05,2.2,.02,false);
  quad(V(-3.1,5.35,.42),V(3.1,5.35,.42),V(3.1,6.85,.42),V(-3.1,6.85,.42),M2.arms,{uv:[0,0,1,0,1,1,0,1]});block(6.6,.2,.4,tr,0,5.12,.4);block(6.6,.2,.4,tr,0,6.9,.4);
  // พระเจ้าเฮนรีที่ 8 ในซุ้มเหนือประตู
  block(1.5,.25,.6,tr,0,7.4,.5);block(1.6,.3,.7,tr,0,10.5,.5);geo(new T.ConeGeometry(.8,1,4).rotateY(.785),tr,0,11.3,.5);for(const s of[-1,1])block(.16,2.9,.5,tr,s*.72,7.6,.5);block(1.3,2.9,.06,plain('#4d4436'),0,7.62,.4);
  lump(rod(.3,.42,1.25,8),'#cdbb92',0,8.27,.66);lump(ballg(.36),'#d8c69c',0,9,.66,{s:[1.25,.85,.8]});lump(ballg(.21),'#d8c69c',0,9.5,.68);lump(rod(.2,.2,.14,8),'#d8b04a',0,9.72,.68);lump(rod(.03,.03,1.1,5),'#d8b04a',.42,9,.85,{rz:-.2});lump(ballg(.11),'#d8b04a',-.42,9,.9);
  for(const x of[-2.2,2.2])for(const z of[.38])pane(1,x,7.8,1.3,2.5,z);at(0,0,-9,PI,()=>{for(const x of[-2,2]){pane(1,x,5.6,1.2,2);pane(1,x,8.7,1.2,2.2)}pane(1,0,8.7,1.2,2.2);block(8,.2,.3,tr,0,5.1,.05)});
  for(const z of[.1,-8.8]){cren(6.4,13,z,tr,1.25)}for(const s of[-1,1])for(const z of[.1,-8.1])turret(s*4.15,z,1.12,15.4,br);
  for(const s of[-1,1])at(s*1.62,0,-.7,s*1.35,()=>{block(1.6,3.9,.12,photo('boards','#7d5c42'),-s*.8,.05,0);for(const y of[.8,2.9])block(1.5,.12,.17,plain('#1d1d20'),-s*.8,y,0)})})}
function court(){const{st,tr,sl}=M2;
 range(41,-39.5,16,0,12,{both:1,chim:4}); // ปีกใต้ หันออกถนน และหันเข้าลาน
 at(-40,0,9,PI,()=>{block(6.4,11,3,st,0,0,-1.1,{lo:.8});pane(6,0,.04,2.6,3.6,.44,false);for(const x of[-1.4,1.4])pane(1,x,6,1.2,2.2,.44);block(6.5,.2,.3,tr,0,5,.44);cren(5,11,.2);for(const s of[-1,1])turret(s*3.2,.2,.75,13,st)});
 // ฝั่งเหนือ: โบสถ์ทรินิตี และหอนาฬิกาพระเจ้าเอ็ดเวิร์ด
 at(-24.5,0,-26,0,()=>{const w=20;block(w,11.5,7,st,0,0,-3.5,{lo:.75,top:false});gable(w,6.6,11.5,2.2,M2.lead,st,.05,-.2);block(w,.5,.4,tr,0,11.4,0);cren(w,11.9,0);for(let k=0;k<6;k++){const x=(k-2.5)*3.2;tall(0,x,3.2,2.1,7.2,.05);block(2.5,.15,.3,tr,x,3,.05)}for(let k=0;k<7;k++){const x=(k-3)*3.2;block(.6,10.6,1,st,x,0,.35);pinn(x,10.6,.35,.42,2.6)}block(w+.1,.6,.35,tr,0,0,.03)});
 at(-38.5,0,-25.6,0,()=>{block(7,16,6,st,0,0,-3,{lo:.75});pane(6,0,.04,2.6,4,.06,false);block(7.1,.22,.3,tr,0,5,.04);block(7.1,.22,.3,tr,0,12.6,.04);for(const x of[-1.7,1.7])pane(1,x,5.8,1.2,2.3);quad(V(-1.35,9.3,.12),V(1.35,9.3,.12),V(1.35,12,.12),V(-1.35,12,.12),M2.clock,{uv:[0,0,1,0,1,1,0,1]});block(1.1,2,.3,tr,0,13,.05);cren(6,16,-.1);for(const s of[-1,1])for(const z of[.1,-5.9])turret(s*3.4,z,.85,17.4,st);
  geo(rod(1.1,1.3,1.8,8),M2.lead,0,17.6,-3);geo(ballg(1.35,8,6),M2.lead,0,18.5,-3);geo(new T.ConeGeometry(.2,1.8,6),M2.lead,0,20.4,-3)});
 range(18.5,-51.3,-26,0,6,{chim:2});
 // ฝั่งตะวันตก: หอประชุมใหญ่ (Hall)
 at(-60,0,-5,H2,()=>{const w=24;block(w,9,10,st,0,0,-5,{lo:.75,top:false});gable(w,10,9,6.4,sl,st,.2);block(w,.4,.4,tr,0,8.8,0);for(let k=0;k<5;k++){const x=-9.2+k*3.9;tall(0,x,2.8,2.3,5.6,.05);block(2.6,.15,.3,tr,x,2.6,.05);block(.6,8,1,st,x+1.95,0,.3);pinn(x+1.95,8,.3,.4,2)}block(w+.1,.6,.35,tr,0,0,.03);
  at(9.8,0,.9,0,()=>{block(3.4,8.8,2.4,st,0,0,-1.1);tall(0,0,1.4,2.8,6.8,.13);cren(3.2,8.8,0)});post(1.2,1.3,2.4,M2.tr,0,14.6,-5,6);geo(new T.ConeGeometry(1.5,3.2,6),M2.lead,0,18.6,-5)});
 range(12,-60,-23,H2,3,{chim:1});range(9,-60,11.6,H2,3,{chim:1});
 // น้ำพุกลางลาน (สร้างราว ค.ศ. 1601-1602)
 at(-39.5,0,-9,0,()=>{for(const[r,y]of[[3.6,0],[3.1,.2],[2.6,.4]])post(r,r,.2,tr,0,y,0,8);post(2.1,2.1,.95,st,0,.6,0,8);post(1.75,1.75,.05,M2.water,0,1.53,0,8);for(let k=0;k<8;k++){const a=k*PI/4+PI/8,x=Math.cos(a)*1.85,z=Math.sin(a)*1.85;post(.12,.15,2.6,tr,x,1.55,z,6);pinn(x*1.06,4.9,z*1.06,.2,.9);at(x,0,z,-a,()=>block(.35,.5,.35,tr,0,4.4,0));
   at(Math.cos(a+PI/8)*1.72,0,Math.sin(a+PI/8)*1.72,H2-a-PI/8,()=>{block(1.45,.42,.3,tr,0,4.35,0)})}geo(new T.ConeGeometry(1.75,1.7,8,1,true),tr,0,5.6,0);post(.3,.45,.6,tr,0,6.2,0,8);geo(ballg(.36,8,6),tr,0,7.05,0);post(.35,.5,1.3,tr,0,1.4,0,8);SOLID.push([-39.5,-9,4.1])});
 floor('cobble',-60.2,-19,-26.2,9.2,-.02,{tint:'#d8c8a4',step:3});
 for(const[a,b,e,f]of[[-37.2,-22,-9.6,5.8],[-37.2,-22,-23,-14.4],[-57,-41.8,-6.4,5.8],[-57,-41.8,-23,-11.6]]){floor('grass',a,b,e,f,.09,{step:2.5,tint:'#a5cf80'});for(const[w,d,x,z]of[[b-a+.3,.22,(a+b)/2,e],[b-a+.3,.22,(a+b)/2,f],[.22,f-e,a,(e+f)/2],[.22,f-e,b,(e+f)/2]])block(w,.13,d,tr,x,-.02,z)}
 // กำแพงกันเดินทะลุ
 const wall=(x0,z0,x1,z1,r=1)=>{const n=Math.ceil(Math.hypot(x1-x0,z1-z0)/1.1);for(let k=0;k<=n;k++)SOLID.push([x0+(x1-x0)*k/n,z0+(z1-z0)*k/n,r])};
 wall(-12.4,-27,-12.4,-14.4,1.3);wall(-12.4,-9.6,-12.4,16,1.3);wall(-18.6,-27,-18.6,-14.4,1.3);wall(-18.6,-9.6,-18.6,9,1.3);for(const s of[-1,1])wall(-11,-12+s*2.5,-20.8,-12+s*2.5,1.2);wall(-19,9.5,-58,9.5,1.6);wall(-13,15.3,-58,15.3,1.6);wall(-20,-26.6,-58,-26.6,2);wall(-59.6,-26,-59.6,9,2);wall(-12.4,16,-60,16,1);
 M2.wall=wall}
function kings(){const{st,tr}=M2,cs=photo('stone','#e8d9b4'),W=13,H=22,L_=60;at(-19.5,0,-54,-.2,()=>{ // โบสถ์คิงส์คอลเลจ
  block(W,H,L_,cs,0,0,-L_/2,{lo:.8,top:false});front(W,L_,H,3,M2.lead,cs,0);tall(1,0,6.4,7.6,14.2,.08);block(8.4,.35,.5,tr,0,6,.1);block(4.6,5.2,.8,cs,0,0,.2);pane(6,0,.04,2.5,4.2,.64,false);for(const s of[-1,1]){pinn(s*2.2,5.2,.3,.35,2.4);block(.5,5.2,1,tr,s*2.2,0,.3);tall(0,s*5,1.6,1.4,3.2,.08)}
  for(const s of[-1,1])for(const z of[0,-L_]){const x=s*(W/2+.6);post(1.9,2.05,25,cs,x,0,z-.4,8);for(const y of[6,12,18,24.6])post(2.1,2.1,.35,tr,x,y,z-.4,8);post(1.55,1.7,5.2,cs,x,25,z-.4,8);for(let k=0;k<8;k++){const a=k*PI/4+PI/8,u=x+Math.cos(a)*1.75,v=z-.4+Math.sin(a)*1.75;pinn(u,25,v,.3,3.2);pinn(u*.0+x+Math.cos(a)*1.45,30.2,z-.4+Math.sin(a)*1.45,.24,2)}post(1.75,1.75,.35,tr,x,30,z-.4,8);const g=ballg(1.35,8,6);g.scale(1,1.35,1);geo(g,tr,x,31.2,z-.4);geo(new T.ConeGeometry(.42,2.6,8),tr,x,34,z-.4)}
  const n=11,b=L_/(n+1);for(const s of[-1,1])at(s*W/2,0,-L_/2,s*H2,()=>{for(let k=0;k<=n;k++){const x=(k-n/2)*b;tall(0,x,7.2,3.6,13.4,.08);if(k){const q=x-b/2;block(1.15,8,3.4,cs,q,0,1.7,{lo:.8});block(1.05,7,2.4,cs,q,8,1.2);block(.95,6.4,1.5,cs,q,15,.75);block(1.25,.25,3.6,tr,q,7.9,1.7);block(1.15,.25,2.6,tr,q,14.9,1.2);pinn(q,21.4,.9,.75,5.4)}block(b-1.1,5.6,2.9,cs,x,0,1.4,{lo:.8});quad(V(x-b/2+.5,5.6,2.95),V(x+b/2-.5,5.6,2.95),V(x+b/2-.5,6.9,0),V(x-b/2+.5,6.9,0),M2.lead);tall(0,x,1.6,2.4,3,2.95)}block(L_,.4,.7,tr,0,21.5,.1);block(L_,1,.3,cs,0,21.9,.1);cren(L_-3,22.9,.1,tr,1.6)});
  block(W,1,.3,cs,0,H,.1);cren(W-3,H+1,.1,tr,1.6)})}
function stmary(x,z){const{st,tr}=M2;at(x,0,z,PI,()=>{ // โบสถ์เกรตเซนต์แมรี หอสูงสี่มุม
  block(9,25,9,st,0,0,-4.5,{lo:.8});for(const y of[8,15.5,24.6])block(9.3,.35,9.3,tr,0,y,-4.5);pane(6,0,.05,2.8,4.4,.08,false);tall(1,0,8.8,3.6,6,.08);for(const s of[0,1,2,3])at(0,0,-4.5,s*H2,()=>{for(const q of[-1.7,1.7])pane(1,q,17.6,1.9,5,4.56);cren(6.5,25,4.3,tr,1.25);if(s)tall(0,0,9,2.6,5,4.56)});for(const u of[-1,1])for(const v of[.0,-9])turret(u*4.4,v,1.2,28,st);
  block(15,8,30,st,0,0,-24,{lo:.8,top:false});front(15,30,8,2,M2.lead,st,.1,-9);block(8.5,13,29,st,0,0,-23.5,{top:false});front(8.5,29,13,1.6,M2.lead,st,.1,-9);for(const s of[-1,1])at(s*7.5,0,-24,s*H2,()=>{for(let k=0;k<6;k++){tall(0,(k-2.5)*4.8,1.8,2.7,5,.06);block(.6,8.4,1,st,(k-3)*4.8+.1,0,.3)}cren(29,8,0,tr,1.5);at(0,8.6,-3.25,0,()=>{for(let k=0;k<9;k++)pane(1,(k-4)*3.1,.6,1.9,2.9,.05);cren(28,4.4,0,tr,1.5)})})})}
function steeple(x,z,h,ry,spire){at(x,0,z,ry,()=>{mass(5,Math.round(h/3.5),5,M2.coll,0,0,{roof:'none'});const t=Math.round(h/3.5)*3.5;block(5.3,.5,5.3,M2.tr,0,t,0);if(spire)geo(new T.ConeGeometry(2.7,h*.8,8),M2.tr,0,t+h*.4,0);for(const a of[-1,1])for(const b of[-1,1])pinn(a*2.4,t+.4,b*2.4,.5,2.4);mass(8,2,16,M2.coll,0,-10,{roof:'front',rise:4,rm:M2.lead})})}
// ---------- แม่น้ำ สะพาน ทุ่งหญ้า ----------
const smooth=(v,a,b)=>{v=Math.max(0,Math.min(1,(v-a)/(b-a)));return v*v*(3-2*v)},cx=z=>15.6+(z<0?9:6)*smooth(Math.abs(z),38,150);
function river(){const gr=photo('grass','#9dc27c'),mud=photo('ground','#a89878'),zs=[-210,-170,-140,-115,-90,-70,-52,-36,-20,-4,12,28,44,62,84,110,140,175,210],strip=(a,ya,b,yb,mat,q1=1,q2=1)=>{for(let k=0;k<zs.length-1;k++){const z=zs[k],w=zs[k+1],m=mat.userData.m,p=[V(a(w),ya,w),V(b(w),yb,w),V(b(z),yb,z),V(a(z),ya,z)];const g=quad(...p,mat,{uv:p.flatMap(v=>[v.x/m,-v.z/m])});g.setAttribute('color',new T.Float32BufferAttribute([q1,q2,q2,q1].flatMap(v=>[v,v,v]),3))}};
 NOCAST.add(gr);NOCAST.add(mud);NOCAST.add(M2.water);strip(z=>8,-.03,z=>cx(z)-6.1,-.05,gr,.95,.85);strip(z=>cx(z)-6.1,-.05,z=>cx(z)-5.2,-.45,gr,.85,.6);strip(z=>cx(z)-5.2,-.45,z=>cx(z)-4.6,-1,mud,.6,.4);strip(z=>cx(z)-5.6,-.7,z=>cx(z)+5.6,-.7,M2.water);
 strip(z=>cx(z)+4.6,-1,z=>cx(z)+5.2,-.45,mud,.4,.6);strip(z=>cx(z)+5.2,-.45,z=>cx(z)+6.1,-.05,gr,.6,.85);strip(z=>cx(z)+6.1,-.05,z=>32,-.03,gr,.85,.95);
 for(let k=0;k<28;k++){const z=-40+rnd()*90,s=rnd()<.6?-1:1;if(Math.abs(z+24)<4)continue;plant('tuft',cx(z)+s*(5.1+rnd()*.7),z,2.2+rnd()*1.6,rnd()*6,.75+rnd()*.5,-.42)}}
function bridge(){const{tr}=M2,cs=photo('stone','#e8d9b4');at(cx(-24),-1,-24,0,()=>{ // สะพานแคลร์ (Clare Bridge) ค.ศ. 1640
  const top=x=>3.5-1.5*(x/7.4)**2;for(const z of[2.6,-2.15]){const s=new T.Shape();s.moveTo(-7.4,0);s.lineTo(7.4,0);for(let k=0;k<=12;k++){const x=7.4-k*14.8/12;s.lineTo(x,top(x))}for(const x of[-3.75,0,3.75]){const o=new T.Path(),r=1.5;o.moveTo(x-r,.01);o.lineTo(x-r,.55);o.absarc(x,.55,r,PI,0,true);o.lineTo(x+r,.01);s.holes.push(o)}
    const g=new T.ExtrudeGeometry(s,{depth:.45,bevelEnabled:false,curveSegments:8}),q=g.attributes.uv;for(let k=0;k<q.count;k++)q.setXY(k,q.getX(k)/2.2,q.getY(k)/2.2);g.translate(0,0,z-.45);put(g,cs);
    for(let k=0;k<7;k++){const x=(k-3)*2.3,y=top(x);block(.5,.22,.62,tr,x,y-.03,z-.22);geo(ballg(.27,8,6),tr,x,y+.42,z-.22)}for(const x of[-1.88,1.88]){block(.75,1.6,.5,tr,x,0,z+(z>0?.12:-.55))}}
  const dk=photo('gravel','#d9c7a2');for(let k=0;k<12;k++){const a=-7.4+k*14.8/12,b=a+14.8/12;quad(V(a,top(a)-.95,2.2),V(b,top(b)-.95,2.2),V(b,top(b)-.95,-2.2),V(a,top(a)-.95,-2.2),dk);}
  for(let k=0;k<3;k++)for(const x of[-3.75,0,3.75]){const g=new T.CylinderGeometry(1.5,1.5,4.6,10,1,true,H2,PI);g.rotateX(H2);g.scale(-1,1,1);geo(g,cs,x,.55,.2);if(k==0)break}
  for(const[s]of[[-1],[1]]){const a=s*7.4,b=s*(s<0?10.4:13),y=1.05,p=[V(Math.min(a,b),a<b?y:.99,2.2),V(Math.max(a,b),a<b?.99:y,2.2),V(Math.max(a,b),a<b?.99:y,-2.2),V(Math.min(a,b),a<b?y:.99,-2.2)];quad(...p,dk);for(const z of[2.6,-2.6]){block(.8,2.4,.8,cs,s*7.9,.6,z);block(1,.2,1,tr,s*7.9,3,z);geo(ballg(.36,8,6),tr,s*7.9,3.5,z)}}})}
function cow(x,z,ry,c,graze){at(x,0,z,ry,()=>{const w='#e6dccb',d='#2d221b';lump(ballg(1,8,6),c,0,1,0,{s:[.42,.47,.92]});lump(ballg(1,6,5),c,0,1.12,.55,{s:[.38,.42,.42]});lump(ballg(1,6,5),w,.06,.86,-.15,{s:[.39,.36,.5]});for(const[a,b]of[[-.24,.6],[.24,.6],[-.24,-.62],[.24,-.62]]){lump(rod(.1,.06,.86,4),c,a,.4,b,{f:.8});}
  const y=graze?.42:1.42,q=graze?1.35:1.2;lump(rod(.17,.25,.8,6),c,0,(y+1.15)/2,.98,{rx:graze?2.3:.7});lump(ballg(1,6,5),c,0,y,q,{s:[.17,.19,.32],rx:graze?.9:.25});lump(ballg(.13,5,4),w,0,y-(graze?.2:.06),q+.24);for(const s of[-1,1]){lump(ballg(1,4,3),c,s*.25,y+.1,q-.12,{s:[.14,.05,.08]});lump(new T.ConeGeometry(.035,.22,5),'#d9cfb4',s*.14,y+.26,q-.1,{rz:-s*.6})}lump(rod(.025,.035,.8,5),c,0,.9,-.95,{rx:.1});})}
function meadow(){floor('grass',32,210,-210,210,-.03,{step:9,tint:'#9dc27c'});floor('gravel',28,84,-26.2,-21.8,.05,{tint:'#d9c7a2',step:3});
 const C=['#6e4128','#8a5a38','#5a3a28','#d9cdb8','#7a4a2e'];[[31,-6,1],[35,1,2.4],[39,-12,.3],[33,9,4],[44,6,5.2],[48,-6,1.8],[42,17,3],[30,22,.8],[53,12,4.4],[37,-36,2]].forEach(([x,z,r],k)=>cow(x,z,r,C[k%5],k%3!=1));
 for(let k=0;k<7;k++)for(const z of[-29,-18.6])tree(33+k*8,z,10.5+rnd()*2,.95+rnd()*.15,.36); // ถนนต้นไม้
 for(let k=0;k<6;k++)block(.12,1.1,.12,plain('#7d6a50'),29,-.03,30+k*3)}
function stall(x,z,ry,k){at(x,0,z,ry,()=>{const w=plain('#6d5033');for(const a of[-1.25,1.25])for(const[b,h]of[[.75,2.1],[-.75,2.5]])block(.09,h,.09,w,a,0,b);block(2.7,.08,1,w,0,.86,.35);quad(V(-1.35,.1,.87),V(1.35,.1,.87),V(1.35,.88,.87),V(-1.35,.88,.87),plain(['#8c7a5a','#6b5a44'][k%2]),{lo:.7});const c=pic4(k);quad(V(-1.45,2.02,1.05),V(1.45,2.02,1.05),V(1.45,2.62,-.95),V(-1.45,2.62,-.95),M2.cloth,{uv:c});quad(V(-1.45,1.78,1.06),V(1.45,1.78,1.06),V(1.45,2.02,1.05),V(-1.45,2.02,1.05),M2.cloth,{uv:c,lo:.7,hi:.8});
  const G=[['#a83a26','#c8b04a','#6f8a3a'],['#c9a06a','#b5824a','#d8b888'],['#d9d2c0','#b9ad94','#8a6a48'],['#5f7f35','#8fa04a','#c76a2c']][k%4];for(let n=0;n<20;n++)lump(ballg(.1+rnd()*.03,5,3),G[Math.floor(n/7)],-1.1+(n%10)*.24,.98+rnd()*.05,.12+Math.floor(n/10)*.3+rnd()*.12,{s:k%4==1?[1.5,.8,1]:[1,1,1]})});for(const o of[-.8,.8])SOLID.push([x+Math.cos(ry)*o,z-Math.sin(ry)*o,1.05])}
const pic4=k=>k%3==0?[0,0,3,0,3,1,0,1]:k%3==1?[.27,0,.48,0,.48,1,.27,1]:[.02,0,.23,0,.23,1,.02,1];
function conduit(x,z){const{tr,st}=M2;at(x,0,z,0,()=>{ // น้ำพุฮอบสันในตลาด (Hobson's Conduit) ค.ศ. 1614
  post(2.1,2.1,.25,tr,0,0,0,6);post(1.7,1.7,.7,st,0,.25,0,6);post(1.15,1.25,2.4,tr,0,.9,0,6);post(1.35,1.35,.25,tr,0,3.3,0,6);for(let k=0;k<6;k++){const a=k*PI/3;at(Math.sin(a+PI/6)*1.03,0,Math.cos(a+PI/6)*1.03,a+PI/6,()=>{pane(2,0,1.2,.75,1.7,.06,false)});pinn(Math.sin(a)*1.2,3.5,Math.cos(a)*1.2,.18,.8)}geo(ballg(1.05,8,6).scale(1,.9,1),st,0,3.7,0);post(.2,.3,.6,tr,0,4.5,0,6);lump(ballg(.24,8,6),'#d8b04a',0,5.25,0)});SOLID.push([x,z,2.5])}
function market(){floor('cobble',-215,2.35,16,53,-.02,{tint:'#cdbb9b',step:3.4});
 for(const[x,z,r]of[[-24,27,0],[-19.6,27,0],[-15,27,0],[-25,33,PI],[-20.5,33,PI],[-25,40,0],[-20.5,40,0],[-8,45,-.6],[-3.4,37,H2]].entries())stall(z[0],z[1],z[2],x);
 const F=[['#5b4a3a','#7a3b2c',0],['#3d4a5c','#8a7a5a',1],['#6a5138','#4d5b3c',0]];[[-24,25.7,0],[-19.6,25.7,0],[-15,25.7,0],[-25,34.3,PI],[-20.5,34.3,PI],[-25,38.7,0],[-20.5,38.7,0],[-20,30,2.6],[-23.4,29,-2.7],[-22.6,29.3,1.8],[-9.5,38.2,-1.9]].forEach(([x,z,r],k)=>{figure(x,z,r,...F[k%3]);SOLID.push([x,z,.6])});
 figure(-30.2,-20,1,'#23222a','#2b2a33',1);figure(-29.3,-19.6,-1.9,'#23222a','#33303a',1);figure(-48,3.2,.6,'#23222a','#2b2a33',1);
 conduit(-12.5,37);prop('cart',-30.5,30,.7);prop('horse',-5.6,29.6,2.2);prop('sack',-17.3,28,1);prop('basket',-18,33.9,0,1.1);
 for(const q of[[-30.5,30,1.6],[-5.6,29.6,1.2]])SOLID.push(q);
 for(let k=0;k<5;k++)timber(-36.5,28.4+k*6.6,6.5,H2,1+(k%2)+(k==3),1); // ตะวันตกของตลาด
 for(let k=0;k<3;k++)timber(-14+k*6.4,52,6.3,PI,2+(k==1),1);
 for(let k=0;k<7;k++)timber(-43.4-k*6.6,24.6,6.5,PI,1+(k*2%3),k<4); // ถนนไปทางตะวันตก
 const w=M2.wall;w(-35.4,25,-35.4,52,1.4);w(-18.5,51,3,51,1.4);w(-37,24,-60,24,1.4)}
function live(fn,x,y,z,ry=0){const a=BATCH,b=FARB,o=FAR,n=world.children.length;BATCH=new Map();FARB=new Map();FAR=true;fn();flush();FAR=o;BATCH=a;FARB=b;const g=new T.Group();for(const m of world.children.slice(n))g.add(m);g.position.set(x,y,z);g.rotation.y=ry;world.add(g);return g}
// ---------- ทั้งเมือง ----------
PLACE[2]={sky:'day',own:1,tex:['grass','gravel','stone','ground','boards','cobble','brick'],area:[-57.5,1.9,-26,48],fog:[45,250],
 folk:[{m:'lady',path:[[-9,24],[-28,24],[-28,36.5],[-9,33]],v:1}],
 go(){mats();sun.shadow.autoUpdate=true;plant('bush',-300,0,.01);const{st,tr}=M2; // เรียก plant() ให้วัสดุเปลือกไม้พร้อมใช้
 // พื้น
 floor('grass',-12,8,-32,16,-.03,{step:2.6,tint:'#9dc27c'});floor('grass',-215,8,-210,-32,-.03,{step:9,tint:'#9dc27c'});floor('grass',2.3,8,16,210,-.03,{step:5,tint:'#9dc27c'});floor('ground',-215,2.3,53,210,-.03,{step:9,tint:'#c9b795'});floor('ground',-215,-60,-32,16,-.03,{step:9,tint:'#c9b795'});
 floor('grass',-20,-12,-34,-25.9,-.03,{step:2.6,tint:'#9dc27c'});floor('gravel',-2.1,2.5,-56,16,.004,{tint:'#d9c7a2',edge:.8,step:.9});floor('cobble',-20.3,-2,-14,-10,.012,{tint:'#d8c8a4',step:1.5});curb(photo('stone','#d2c4a4'));
 far(()=>{const w=photo('boards','#7d6a5c'),iron=plain('#4a4a4e',{metalness:.85,roughness:.35});for(const[a,b]of[[-205,-59],[39,205]]){floor('gravel',2.62,5.1,a,b,.003,{tint:'#a8a098',step:3});for(let z=a;z<b;z+=.9)quad(V(X-1.2,.12,z+.25),V(X+1.2,.12,z+.25),V(X+1.2,.12,z),V(X-1.2,.12,z),w);for(const x of[-.76,.76])block(.075,.13,b-a,iron,X+x,.12,(a+b)/2)}block(.36,.09,150,photo('stone','#d2c4a4'),2.42,0,-134)});
 gate();range(23.7,-12,4.15,H2,7,{both:1});range(9.7,-12,-21.15,H2,3,{both:1,chim:1});far(court);
 // ต้นแอปเปิลหน้าประตูใหญ่ (คงไว้ตามที่เจ้าของชอบ)
 tree(-3,-8.6,4.3,1.12,.29);{const red=plain('#c4281f',{roughness:.35});for(let k=0;k<30;k++){const a=k*2.4,q=.95+rnd()*.5;geo(ballg(.08,6,4),red,-3+Math.cos(a)*q,1.85+rnd()*1.5,-8.6+Math.sin(a)*q)}for(let k=0;k<7;k++)geo(ballg(.08,6,4),red,-4.4+rnd()*3,.07,-9.4+rnd()*2.6)}
 for(const[x,z,s,q]of[[-8.4,-19.5,8.4,1],[-8.2,3.2,8.8,1.05],[-7.6,11.6,7.6,.95],[7.4,-10,8.5,1],[7.2,-37,10,.95],[7.6,13,9.5,1.05],[6.9,30,10.5,.95],[23.5,4,11,1.1],[24.5,-12,9.5,1],[23.4,18,10,.95],[24,-44,11,1]])tree(x,z,s,q);
 for(let k=0;k<11;k++){const z=-25+k*3.7;if(z>-17.5&&z<-7)continue;plant('bush',-10.8+rnd()*.4,z,1.1+rnd()*.5)}
 tufts(52,-9,-2.6,-24,9);tufts(16,5.5,8.6,-30,18);for(const q of[-.7,.7])block(.4,.42,.22,tr,-3,0,-15.8+q);block(.48,.12,2,tr,-3,.42,-15.8);SOLID.push([-3,-15.8,1]);prop('barrel',-3.6,-6.4,0,.8);lamps('oillamp');
 river();bridge();far(market);
 far(()=>{kings();stmary(-26.5,54);meadow();const S_=styles();
  town([[-130,-73,-60,56]],S_,{lot:7.4,deep:9,street:6});town([[-150,1,92,190]],S_,{lot:7.6,deep:9,street:6.5});town([[-72,-1,62,90]],S_,{lot:7.4,deep:9,street:6,keep:(x,z)=>Math.abs(x+26.5)>12});town([[-120,-44,-150,-62]],S_,{lot:8,deep:9,street:7});town([[-40,0,-190,-128]],S_,{lot:8,deep:9,street:7});
  town([[100,155,-150,150]],S_,{lot:8,deep:9,street:9});town([[36,96,62,150],[36,96,-160,-78]],S_,{lot:8,deep:9,street:8});
  for(const[w,x,z]of[[30,-88,-40],[26,-52,-46]])mass(w,3,9,M2.coll,x,z,{rise:3,rm:M2.sl});
  steeple(-84,30,20,H2,1);steeple(-52,104,17,0,1);steeple(-96,-86,18,H2,0);steeple(-22,-150,19,0,1);steeple(112,-52,18,-H2,1);steeple(108,44,17,-H2,0);steeple(60,96,18,0,1);prop('windmill',82,-62,-1,1.6);
  grove(-44,-30,-120,-36,16,12);grove(-16,1,-124,-116,7,11);grove(28,34,-160,-50,16,12);grove(27,33,34,150,18,12);grove(76,98,-70,60,46,12);grove(5.6,8,-200,-60,14,11);grove(6,8.4,50,200,16,11);grove(-150,-130,-180,180,26,13);grove(156,185,-170,170,50,13);grove(-150,150,-206,-192,46,13);grove(-150,0,192,206,22,13);grove(20,150,152,200,40,13);grove(-70,-62,-60,50,9,11)});
 smoke(3,.5,'#b9b4ab',-37,12,41,.3,1.6);smoke(3,.5,'#b9b4ab',-8,13,56,.3,1.6);
 // เรือบรรทุกท้องแบนกับหงส์ในแม่น้ำ และนกบนฟ้า
 boats=[[13.4,-8,.9],[17.6,20,-.7]].map(([x,z,v],k)=>{const g=live(()=>{prop('punt',0,0,0,1.15,.01);for(let n=0;n<4;n++)lump(ballg(.3,7,5),['#b09a70','#8d7a58'][n%2],(n%2-.5)*.5,.5,-1+n*.6,{s:[1,.8,1.1]});
   lump(rod(.17,.3,.95,8),k?'#6b4a30':'#3f5068',0,1,2);lump(rod(.19,.16,.55,8),k?'#d9cfb8':'#7a6a50',0,1.65,2);lump(ballg(.14,8,7),'#d8a888',0,2.08,2);lump(rod(.3,.3,.04,10),'#33291f',0,2.17,2);lump(rod(.14,.17,.17,8),'#33291f',0,2.27,2);lump(rod(.03,.03,4.6,5),'#8d7350',.35,1.7,2.05,{rz:-.12,rx:.16})},x,-.78,z,v>0?PI:0);g.userData.v=v;return g});
 swans=[0,1,2].map(k=>live(()=>{lump(ballg(1,8,6),'#f2efe6',0,.16,0,{s:[.2,.17,.38]});lump(rod(.045,.06,.5,6),'#f2efe6',0,.46,.32,{rx:.15});lump(ballg(.075,7,5),'#f2efe6',0,.72,.38);lump(new T.ConeGeometry(.035,.14,5),'#d07a2c',0,.7,.49,{rx:H2})},14.6+k*1.3,-.72,-2+k*2.2));
 birds=[0].map(()=>live(()=>{for(let k=0;k<7;k++){const x=(k-3)*2.2,z=Math.abs(k-3)*1.7;for(const s of[-1,1]){const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([x,0,z-.22,x+s*.75,.22,z+.1,x,0,z+.22,x,0,z+.22,x+s*.75,.22,z+.1,x,0,z-.22],3));g.setAttribute('normal',new T.Float32BufferAttribute(Array(6).fill([0,1,0]).flat(),3));g.setAttribute('uv',new T.Float32BufferAttribute(new Array(12).fill(0),2));g.setIndex([0,1,2,3,4,5]);lump(g,'#2a2a2c',0,0,0)}}},0,34,0));
 if(BATCH.get(MAT.shade))BATCH.get(MAT.shade).push=()=>0; // scenery() เติมแถบเงาโคนกำแพงที่ x=-7 ให้ทุกสถานี แต่ที่นี่ตรงนั้นเป็นสนามหญ้าโล่ง จึงไม่รับ
 gather();time=0;skyline('day',[{t:'t',y:.11,a:.05,k:.22},{t:'s',y:.05,a:.02,k:.35},{t:'t',y:.03,a:.02,k:.5}])},
 tick(dt){time+=dt;const p=cam.position,away=p.x<-20||p.z>22;sun.shadow.autoUpdate=!away;sun.shadow.needsUpdate=!away; // อยู่ไกลจากชานชาลา ไม่ต้องวาดเงาใหม่ทุกเฟรม
  const m=M2.water&&M2.water.map;if(m)m.offset.set(Math.sin(time*.13)*.02,(time*.018)%1);
  for(const b of boats){b.position.z-=b.userData.v*dt;if(b.position.z<-62||b.position.z>62){b.userData.v*=-1;b.rotation.y+=PI;b.position.z=Math.max(-62,Math.min(62,b.position.z))}b.position.x=cx(b.position.z)+(b.userData.v>0?-1.9:1.9)*(Math.abs(b.position.z+24)<9?.95:1);b.position.y=-.78+Math.sin(time*1.3+b.userData.v)*.02}
  swans.forEach((s,k)=>{const a=time*.07+k*.5;s.position.set(cx(0)-1+Math.sin(a)*2.6+k*.3,-.72+Math.sin(time*2+k)*.01,1+Math.cos(a)*7);s.rotation.y=Math.atan2(Math.cos(a)*2.6,-Math.sin(a)*7)});
  for(const b of birds){const a=time*.06;b.position.set(-10+Math.cos(a)*60,32+Math.sin(time*.4)*2,-20+Math.sin(a)*60);b.rotation.y=-a+PI;b.scale.y=Math.sin(time*7)}}};
})();
