// เบอร์มิงแฮม 1776: โรงงานโซโหอยู่ซ้าย คลองกับประตูน้ำอยู่ขวา โบสถ์เซนต์ฟิลิปอยู่หลัง ยอดแหลมเซนต์มาร์ตินอยู่สุดถนนข้าง
{let boat,horse,wagon,cartHorse,beam,rod,crowd,birds,walk=[],building=false;const lap=(v,a)=>Math.max(0,Math.min(1,v/a));
// พื้นราบอยู่ในกรอบ x -20..34, z -90..52 นอกนั้นเป็นเนินสูงขึ้นเรื่อย ๆ หลังคาจึงซ้อนกันเป็นชั้น
const H=(x,z)=>Math.min(9,.085*Math.max(0,-20-x,x-34,z-52,-90-z));
function hill(x0,x1,z0,z1,mat,s=9){const nx=Math.round((x1-x0)/s),nz=Math.round((z1-z0)/s),P=[],N=[],U=[],C=[],I=[];for(let j=0;j<=nz;j++)for(let i=0;i<=nx;i++){const x=x0+(x1-x0)*i/nx,z=z0+(z1-z0)*j/nz,q=.72+.36*noise2(x*.1,z*.1);P.push(x,H(x,z)-.02,z);N.push(0,1,0);U.push(x/2.6,-z/2.6);C.push(q,q,q)}
 for(let j=0;j<nz;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i,b=a+nx+1;I.push(a,b,b+1,a,b+1,a+1)}const g=new T.BufferGeometry();for(const[k,a,n]of[['position',P,3],['normal',N,3],['uv',U,2],['color',C,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,n));g.setIndex(I);put(g,mat)}
// สิ่งที่เคลื่อนไหว: ต่อเป็นกลุ่มเดียวแล้วค่อยเลื่อนใน tick()
function live(fn){const a=BATCH,b=FARB,m=CTX,n=world.children.length,g=new T.Group();BATCH=new Map();FARB=new Map();CTX=new T.Matrix4();far(fn);flush();world.children.slice(n).forEach(o=>g.add(o));world.add(g);g.userData.live=1;BATCH=a;FARB=b;CTX=m;return g}
const round=(pts,mat,n=18)=>{const g=new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n),top=pts[pts.length-1][1];return[g,mat,pts[0][0]*6.28,top]};
const lathe=(x,y,z,pts,mat,n)=>{const[g,m,u,v]=round(pts,mat,n);geo(g,m,x,y,z,u,v)};
// ตึกที่มีซุ้มให้รางหรือคลองลอดผ่าน: arches = [ตำแหน่ง, รัศมี, ความสูงที่เริ่มโค้ง]
function gate(cx,z,ry,w,h,d,arches,wall,trim,rm,rows,cols){const low=Math.max(...arches.map(a=>a[1]+a[2]))+.35;at(cx,0,z,ry,()=>{wallArch(w,h,arches,wall,0,.5);const dk=plain('#0d0b0a',{side:T.DoubleSide,roughness:1});
  block(w-.06,h-low,d-.5,wall,0,low,-d/2-.25);for(const s of[-1,1])block(.5,low,d-.5,wall,s*(w/2-.28),0,-d/2-.25);
  for(const[x,r,y]of arches){quad(V(x-r-.4,-1,-4),V(x+r+.4,-1,-4),V(x+r+.4,low,-4),V(x-r-.4,low,-4),dk);quad(V(x-r-.1,-1,-.5),V(x-r-.1,-1,-4),V(x-r-.1,low,-4),V(x-r-.1,low,-.5),wall,{lo:.4,hi:.25});quad(V(x+r+.1,-1,-4),V(x+r+.1,-1,-.5),V(x+r+.1,low,-.5),V(x+r+.1,low,-4),wall,{lo:.4,hi:.25});quad(V(x-r-.1,low,-.5),V(x+r+.1,low,-.5),V(x+r+.1,low,-4),V(x-r-.1,low,-4),dk);
   for(let k=0;k<13;k++){const a=Math.PI*(k+.5)/13;at(x+Math.cos(a)*(r+.18),y+Math.sin(a)*(r+.18),0,0,()=>{const g=new T.BoxGeometry(r*.25,.36,.16);g.rotateZ(a+Math.PI/2);geo(g,trim,0,0,.05,.5,.4)})}}
  for(let r=0;r<rows;r++)for(let c=0;c<cols;c++){const x=(c-(cols-1)/2)*w/cols,y=low+.35+r*(h-low)/rows;pane(4,x,y,1.4,1.5);block(1.7,.1,.2,trim,x,y-.1,.06)}
  block(w+.12,.2,.2,trim,0,h-.2,.05);gable(w,d,h,2.6,rm,wall)})}
// เรือแคบบรรทุกถ่านหิน หัวท้ายเหมือนกัน จึงแล่นกลับได้โดยไม่ต้องหันเรือ
function narrowboat(L_,load,cabin){const hull=plain('#2f2923'),red=plain('#7c2f22'),X_=1.05,Z=L_/2,b=-.35,t=.62;for(const s of[-1,1]){const p=[[X_,-Z+2.6],[X_,Z-2.6]],e=V(0,t+.3,s*Z),eb=V(0,b,s*(Z-.5));
   s>0?quad(V(X_,b,p[1][1]),V(X_,b,p[0][1]),V(X_,t,p[0][1]),V(X_,t,p[1][1]),hull):quad(V(-X_,b,p[0][1]),V(-X_,b,p[1][1]),V(-X_,t,p[1][1]),V(-X_,t,p[0][1]),hull);block(.13,.12,L_-5.2,red,s*X_,t,0);
   for(const q of[-1,1]){const a=V(q*X_,b,s*(Z-2.6)),u=V(q*X_,t,s*(Z-2.6));s*q>0?quad(eb,a,u,e,hull):quad(a,eb,e,u,hull)}
   quad(...(s>0?[V(-X_,t-.03,Z-2.6),V(X_,t-.03,Z-2.6),V(.02,t+.27,Z),V(-.02,t+.27,Z)]:[V(X_,t-.03,-Z+2.6),V(-X_,t-.03,-Z+2.6),V(-.02,t+.27,-Z),V(.02,t+.27,-Z)]),photo('boards','#b59a7c'))}
  const deck=photo('boards','#b59a7c');quad(V(-X_,.1,Z-2.6),V(X_,.1,Z-2.6),V(X_,.1,-Z+2.6),V(-X_,.1,-Z+2.6),deck,{lo:.5,hi:.5});const z0=-Z+2.8,z1=cabin?Z-5.6:Z-2.9;
  if(load)for(let n=0,k=(z1-z0)/4;n<4;n++){const a=z0+n*k,q=a+k*.94,m=load,h=.75+rnd()*.4;quad(V(-.95,.2,q),V(.95,.2,q),V(.3,h,q-k*.3),V(-.3,h,q-k*.3),m);quad(V(.95,.2,a),V(-.95,.2,a),V(-.3,h,a+k*.3),V(.3,h,a+k*.3),m);quad(V(.95,.2,q),V(.95,.2,a),V(.3,h,a+k*.3),V(.3,h,q-k*.3),m);quad(V(-.95,.2,a),V(-.95,.2,q),V(-.3,h,q-k*.3),V(-.3,h,a+k*.3),m);quad(V(-.3,h,q-k*.3),V(.3,h,q-k*.3),V(.3,h,a+k*.3),V(-.3,h,a+k*.3),m)}
  if(cabin){block(1.75,1.35,2.5,red,0,.2,Z-4.1);block(1.95,.1,2.7,hull,0,1.55,Z-4.1);for(const s of[-1,1])block(.05,.5,1.6,hull,s*.9,.75,Z-4.1);post(.07,.07,.7,hull,.45,1.6,Z-4.8,6)}}
// คนเดินไกล ๆ แบบเบามาก (หนึ่งคนราว 120 สามเหลี่ยม) วาดทั้งกลุ่มในครั้งเดียว
function figure(woman){const P=[],N=[],C=[],add=(g,c,x,y,z)=>{g=g.toNonIndexed();g.translate(x,y,z);const k=lin(c);P.push(...g.attributes.position.array);N.push(...g.attributes.normal.array);for(let j=0;j<g.attributes.position.count;j++)C.push(k.r,k.g,k.b)},cy=(a,b,h,n=8)=>new T.CylinderGeometry(a,b,h,n);
 if(woman){add(cy(.16,.42,.95),'#8d7d72',0,.5,0);add(cy(.2,.15,.45),'#b0a49c',0,1.18,0);add(cy(.05,.24,.5,6),'#bcb19c',0,.78,.16);add(new T.SphereGeometry(.17,7,5),'#c9bfab',0,1.58,-.03)}
 else{for(const s of[-1,1]){add(cy(.06,.055,.5,6),'#e4ddcb',s*.1,.25,0);add(cy(.1,.08,.4,6),'#8a7a64',s*.1,.66,0)}add(cy(.17,.29,.62),'#a08c76',0,.94,0);add(cy(.21,.17,.36),'#a08c76',0,1.3,0);add(cy(.27,.27,.09,3),'#2a2420',0,1.74,0);add(cy(.13,.14,.12,7),'#2a2420',0,1.79,0)}
 add(new T.SphereGeometry(.125,7,5),'#c99a7c',0,1.6,.03);for(const s of[-1,1]){const a=cy(.05,.06,.55,5);a.rotateZ(s*.18);add(a,woman?'#b0a49c':'#a08c76',s*.27,1.18,0)}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));return g}
const ROUTES=[[-5.6,33,-5.6,60],[-1.2,58,-1.2,34],[-3,48,-4,66],[.4,34,.2,56],[-24,17.4,-52,17.4],[-50,20.6,-23,20.6],[-34,18.6,-34,18.6],[-35,19.2,-35,19.2],[19.2,30,19.2,8],[19.1,-24,19.1,-58],[17.4,-50,17.4,-20],[19.3,5,19.3,-9],[-3.5,-50,-3.5,-22],[-9,-51.5,4,-51.5],[.6,-24,.6,-48],[-5,-34,-5,-49],[19.1,13.4,19.1,13.4],[17.3,24,17.3,24],[-4.4,36,-4.4,36],[-3.6,36.4,-3.6,36.4]];
const SHOPS=['TOYS & BUTTONS','GUNSMITH','BAKER','THE SWAN INN','BUCKLE MAKER','IRONMONGER','TEA & SUGAR','COFFEE HOUSE'];

PLACE[3]={sky:'haze',own:1,tex:['cobble','brick','stone','ground','boards','gravel','plaster'],fog:[45,250],
 // เดินได้ถึงท้ายถนน และเลี้ยวเข้าถนนข้างไปทางโบสถ์เซนต์มาร์ตินได้
 get area(){const p=cam.position;return building||p.z>17&&p.z<21&&p.x>=-6.02?[-19,1.9,-16,24]:p.x<-6.02?[-19,1.9,17,21]:[-6,1.9,-16,24]},
 folk:[{m:'lady',path:[[-8,18],[-18,18],[-18,20],[-8,20]],v:.95}],
go(){building=true;
 floor('cobble',-20,2.5,-56,52,0,{tint:'#c4b6a2',step:2.4});floor('ground',5.1,9.4,-90,52,-.03,{step:2.2,tint:'#b7a98a'});floor('cobble',16.6,34,-90,52,-.01,{step:3.4,tint:'#c4b6a2'});floor('ground',-20,9.4,-90,-56,-.06,{step:6,tint:'#b7a98a'});floor('ground',2.4,5.2,39,52,-.05,{step:4});curb(photo('stone','#b8ab96'));
 const soil=photo('cobble','#c4b6a2');for(const a of[[-128,-20,-126,126],[34,133,-126,126],[-20,34,52,126],[-20,34,-126,-90]])hill(...a,soil);
 const bk=photo('brick','#c9aea2'),bo=photo('brick','#d6bba9'),br=photo('brick','#e6cfc0'),tr=photo('stone','#e2d6bd'),sl=roofing('#5d5a58',0),ti=roofing('#75503f',0),op={wall:br,trim:tr,rm:sl},coal=plain('#1c1b1d',{roughness:.55,flatShading:true});
 // ---------- โรงงานโซโหของโบลตัน ----------
 L(-10,()=>{house({...op,w:26,d:9,h:9.6,rows:3,cols:9,ww:1.15,wh:1.75,doorAt:4,door:null,roof:'gable',rise:2.4,chim:2});block(6.4,10.6,.6,br,0,0,.1,{lo:.72});for(const y of[4.1,7.3])for(const x of[-1.9,0,1.9]){pane(0,x,y,1.1,1.75,.44);block(1.4,.1,.2,tr,x,y-.1,.45)}pane(6,0,.02,2.6,3.5,.46,false);block(3.1,.25,.3,tr,0,3.55,.45);
   quad(V(-3.5,10.6,.5),V(3.5,10.6,.5),V(0,12.7,.5),V(0,12.7,.5),br);block(7.2,.25,.7,tr,0,10.5,.3);for(const s of[-1,1])at(0,0,0,0,()=>{const a=V(s*3.6,10.7,.62),b=V(0,12.85,.62),u=V(0,.24,0),k=s<0?[a,b]:[b,a];quad(k[0],k[1],k[1].clone().add(u),k[0].clone().add(u),tr);quad(k[0].clone().add(u),k[1].clone().add(u),k[1].clone().add(V(0,.24,-1)),k[0].clone().add(V(0,.24,-1)),tr)});
   for(const x of[-3,-1,1,3])block(.42,6.6,.14,tr,x,3.9,.46);block(1.5,1.6,1.5,tr,0,12.2,-3.5);for(const[x,z]of[[-.55,-.55],[.55,-.55],[-.55,.55],[.55,.55]])post(.1,.1,1.3,tr,x,13.8,-3.5+z,6);block(1.6,.15,1.6,tr,0,15.1,-3.5);geo(new T.SphereGeometry(.85,14,8,0,6.2832,0,1.5708),plain('#74807c',{roughness:.6}),0,15.2,-3.5);post(.02,.03,1.1,plain('#c9a85a'),0,16,-3.5,5);
   const f=drawn('clockface',128,128,g=>{g.fillStyle='#f0ead8';g.beginPath();g.arc(64,64,62,0,7);g.fill();g.strokeStyle='#222';g.lineWidth=5;g.stroke();for(let k=0;k<12;k++){g.save();g.translate(64,64);g.rotate(k*.5236);g.fillStyle='#222';g.fillRect(-2,-56,4,12);g.restore()}g.lineWidth=5;g.beginPath();g.moveTo(64,64);g.lineTo(64,24);g.moveTo(64,64);g.lineTo(90,76);g.stroke()},{alphaTest:.5});quad(V(-.7,10.9,.55),V(.7,10.9,.55),V(.7,12.3,.55),V(-.7,12.3,.55),f,{uv:[0,0,1,0,1,1,0,1]})});
 L(9.5,()=>house({...op,w:13,h:6.2,cols:4,cell:4,ww:1.6,wh:1.9,door:6,dw:1.8,dh:2.8}));L(-29.8,()=>house({...op,w:13.4,h:6.4,cols:4,cell:4,ww:1.6,wh:1.9,door:6,dw:1.8,dh:2.8,wall:bk}));L(-42.7,()=>house({...op,w:12.3,h:9,rows:3,cols:4,cell:4,ww:1.6,wh:1.7,door:6}));
 at(-10.7,0,16.01,0,()=>{for(const x of[-2.1,0,2.1])for(const y of[.95,4])pane(4,x,y,1.3,1.8,.04)});
 at(-5.9,0,-54,0,()=>house({...op,w:14.2,d:9,h:8,rows:2,cols:5,cell:4,ww:1.7,wh:2.2,door:6,dw:2.2,dh:3,wall:bo}));gate(4.9,-54,0,7.2,8.6,9,[[-1.05,1.75,2.9]],bo,tr,sl,1,2);
 // ---------- คลอง ประตูน้ำ และสะพาน ----------
 const wet=drawn('3water',256,256,(g,w)=>{g.fillStyle='#55594a';g.fillRect(0,0,w,w);for(let k=0;k<420;k++){g.fillStyle=`rgba(${rnd()<.5?'190,190,165':'20,26,20'},${.04+rnd()*.12})`;const y=rnd()*w,q=20+rnd()*70,x=rnd()*w;g.fillRect(x,y,q,1.5);g.fillRect(x-w,y,q,1.5)}},{roughness:.13},3),lock=photo('stone','#b8ab96'),edge=(x,z0,z1,h)=>block(.5,1.2+h,z1-z0,lock,x,-1.2,(z0+z1)/2,{lo:.45}),sheet=(x0,x1,z0,z1,y)=>quad(V(x0,y,z1),V(x1,y,z1),V(x1,y,z0),V(x0,y,z0),wet);
 for(const x of[9.55,16.45]){edge(x,-12,52,.1);edge(x,-90,-12,.5)}sheet(9.5,16.5,-12,52,-.42);sheet(9.5,16.5,-90,-34,.28);sheet(11.6,14.4,-34,-12,-.1);block(2,1.7,22,lock,10.7,-1.2,-23,{lo:.45});block(2,1.7,22,lock,15.3,-1.2,-23,{lo:.45});
 const oak=photo('boards','#b59a7c'),white=tr;for(const z of[-12.6,-33])for(const s of[-1,1]){const a=s*.3;at(13+s*1.42,0,z,a,()=>{block(1.55,1.9,.2,oak,-s*.75,-1.1,0,{lo:.5});for(const y of[-.3,.35])block(1.5,.12,.27,oak,-s*.75,y,0);block(4.6,.3,.3,oak,s*1.5,1,0);block(.5,.31,.31,white,s*3.8,1,0)})}
 for(const z of[-16,-20,-24,-28]){post(.09,.11,.7,plain('#2f2923'),11.2,.5,z,7)}
 const top=x=>x<12.2?4.9-Math.pow((12.2-x)/4.6,2)*.75:x<18?4.9-Math.pow((x-12.2)/5.8,2)*1.5:3.4-(x-18)*.36;{const s=new T.Shape();s.moveTo(6,0);for(let x=6;x<25;x+=.8)s.lineTo(x,top(x));s.lineTo(25,.9);s.lineTo(25,0);s.lineTo(16.9,0);s.lineTo(16.9,-1);for(let k=0;k<=16;k++){const a=Math.PI*k/16;s.lineTo(12.2+Math.cos(a)*4.6,Math.sin(a)*3.7)}s.lineTo(7.6,0);const g=new T.ExtrudeGeometry(s,{depth:3.6,bevelEnabled:false}),q=g.attributes.uv;for(let k=0;k<q.count;k++)q.setXY(k,q.getX(k)/1.5,q.getY(k)/1.5);g.translate(0,0,30);put(g,bo);
  for(let x=6;x<24.5;x+=.8)for(const z of[30,33.6]){const a=top(x),b=top(x+.8),q=.18;quad(V(x+.8,b-.05,z-q),V(x,a-.05,z-q),V(x,a+.13,z-q),V(x+.8,b+.13,z-q),tr);quad(V(x,a+.13,z+q),V(x+.8,b+.13,z+q),V(x+.8,b+.13,z-q),V(x,a+.13,z-q),tr)}
  for(let k=0;k<16;k++){const a=Math.PI*(k+.5)/16;const g=new T.BoxGeometry(.86,.4,.14);g.rotateZ(Math.atan2(Math.cos(a)*3.9,-Math.sin(a)*4.8));geo(g,tr,12.2+Math.cos(a)*4.8,Math.sin(a)*3.9,29.97,.5,.4)}
  for(let k=0;k<12;k++)block(1.5,.3+k*.3,.42,tr,6.8,0,24.9+k*.42,{lo:.6})}
 gate(10.6,39.8,Math.PI,18.4,10.6,10,[[6.75,1.75,2.9],[-2.4,3.2,1.2]],bk,tr,sl,2,7);gate(13,-84,0,14,9.5,9,[[0,3,1.2]],bk,tr,sl,2,5);
 far(()=>{at(15.35,-.05,17,0,()=>narrowboat(17,coal,1));at(15.3,-.05,-3.5,0,()=>narrowboat(13,coal,0));at(13,.62,-52,0,()=>narrowboat(17,0,1));at(15.35,-.05,40,0,()=>narrowboat(15,coal,1))});
 for(let k=0;k<46;k++){const r=.14+rnd()*.24,a=rnd()*6.3,q=rnd()*1.5;geo(new T.IcosahedronGeometry(r,0),coal,17.9+Math.cos(a)*q*.7,Math.max(.05,.95-q*.62),-6.6+Math.sin(a)*q)}
 // ---------- บ้านเครื่องจักรไอน้ำ คานขยับจริง ----------
 RR(0,()=>{block(6,11,8,bo,0,0,-4,{lo:.7,top:false});front(6,8,11,2.3,sl,bo);block(6.1,.5,8.1,tr,0,0,-4);for(const x of[-1.75,1.75]){pane(2,x,.9,1.2,3.1,.04);pane(2,x,4.9,1.1,2.3,.04)}pane(6,0,.02,1.6,2.9,.05,false);quad(V(-.75,6.7,.04),V(.75,6.7,.04),V(.75,9.7,.04),V(-.75,9.7,.04),plain('#0d0b0a',{side:T.DoubleSide,roughness:1}));block(1.9,.35,.7,tr,0,6.4,.2);block(1.9,.3,.25,tr,0,9.7,.08);for(const x of[-.55,.55])block(.24,1.3,.5,oak,x,6.75,.25)},20);
 RR(-4.2,()=>{block(1.5,17,1.5,bo,0,0,-2,{lo:.7});block(1.8,.3,1.8,tr,0,16.4,-2)},20);smoke(2,1,'#33302e',22,17.2,-4.2,.5,3);smoke(1,.35,'#eeeae2',21,13.4,1.5,.4,1.2);
 beam=live(()=>{block(6.4,.75,.5,oak,0,-.37,0);for(const s of[-1,1])block(.32,1.5,.56,oak,s*3.1,-.75,0);quad(V(-3.1,.4,.1),V(0,1,.1),V(0,1,-.1),V(-3.1,.4,-.1),oak)});beam.position.set(20,8,0);
 rod=live(()=>{post(.09,.09,7.4,oak,0,-7.4,0,6);block(.3,.3,.3,oak,0,-3,0)});block(1.5,.9,1.5,photo('stone','#b8ab96'),16.95,0,0);block(1.15,.05,1.15,plain('#0d0b0a',{side:T.DoubleSide,roughness:1}),16.95,.9,0);
 // ---------- ฝั่งท่าเรือ ----------
 RR(8,()=>house({...op,w:5.9,h:7.4,rows:2,cols:2,wall:bk,rm:ti}),20);RR(14,()=>house({...op,w:6,h:9,rows:3,cols:3,ww:.95,wh:1.6}),20);RR(24.5,()=>house({...op,w:14.8,h:9.4,rows:3,cols:5,cell:4,ww:1.6,wh:1.8,door:6,dw:2,dh:2.9,wall:bo}),20);
 prop('smithy',24.6,-14,-Math.PI/2,1.15);prop('anvil',19.7,-12.6,.6,1.1);RR(-28,()=>house({...op,w:12,h:5.6,cols:4,door:5}),20);RR(-41.6,()=>house({...op,w:14.6,h:10,rows:3,cols:5,cell:4,ww:1.6,wh:1.9,door:6,wall:bk}),20);far(()=>{RR(-57,()=>house({...op,w:15,h:7.6,rows:2,cols:5,wall:bo,rm:ti,sills:false}),20);RR(-72,()=>house({...op,w:13,h:10,rows:3,cols:5,cell:4,sills:false}),20)});
 // ---------- ถนนข้างไปโบสถ์เซนต์มาร์ติน และถนนใหญ่ไปโบสถ์เซนต์ฟิลิป ----------
 const signs=drawn('3signs',1024,512,(g,w,h)=>SHOPS.forEach((s,k)=>{const x=k%2*512,y=(k>>1)*128;g.fillStyle=['#26332b','#3d1f1a','#2a2c3d','#1f2a35'][k%4];g.fillRect(x,y,512,128);g.strokeStyle='#c9a95c';g.lineWidth=6;g.strokeRect(x+9,y+9,494,110);g.fillStyle='#ecd9a0';g.font='700 54px Georgia,serif';g.textAlign='center';g.fillText(s,x+256,y+83,470)}),{roughness:.7}),board=(k,x,y,w=3.4)=>{const u=k%2/2,v=1-(k>>1)/4;block(w+.12,w*.25+.1,.12,plain('#2f2923'),x,y-.05,.06);quad(V(x-w/2,y,.15),V(x+w/2,y,.15),V(x+w/2,y+w*.25,.15),V(x-w/2,y+w*.25,.15),signs,{uv:[u,v-.25,u+.5,v-.25,u+.5,v,u,v]})};
 const stucco=photo('plaster','#fff6f2'),walls=[bk,br,bo],shop=(k,o={})=>{house({...op,wall:k%5==1||k==7?stucco:walls[k%3],rm:k%2?ti:sl,w:6.4,d:7,h:[8.6,6.6,9.4,7.4][k%4],rows:[3,2,3,2][k%4],cols:k%3==1?2:3,ww:1.05,wh:[1.6,1.75,1.7,1.8][k%4],first:1,doorAt:k%2?0:1,...o});board(k%8,0,2.72,3)};
 for(let k=0;k<5;k++){const x=-17.55-k*6.39;at(x,H(x-3,0)-.02*k,16.1,0,()=>shop(k))}for(let k=0;k<6;k++){const x=-10.45-k*6.39;at(x,H(x-3,0)-.02*k,22,Math.PI,()=>shop(k+3))}
 at(-7.24,0,25.5,Math.PI/2,()=>{for(const x of[-1.9,1.9])for(const y of[1,4])pane(0,x,y,1.05,1.75,.04)});
 for(const[k,z]of[[1,32.3],[6,38.8],[3,45.3],[4,51.8]])L(z,()=>shop(k));far(()=>{for(const[k,z]of[[2,53],[5,59.5]])at(1.6,H(0,z)-.2,z,-Math.PI/2,()=>shop(k,{sills:false}));at(-7.2,.3,58.4,Math.PI/2,()=>shop(7,{sills:false}))});
 // ---------- เมืองที่ไกลออกไป ----------
 far(()=>{const F=[facade('3a',{wall:'#8f5341',kind:'brick',cell:0,ww:.36,wh:.5}),facade('3b',{wall:'#7a4638',kind:'brick',cell:0,bay:2.3,floor:2.9,ww:.38,wh:.52}),facade('3c',{wall:'#96614a',kind:'brick',cell:4,bay:3,floor:3.3,ww:.55,wh:.55,trim:'#b09a80'}),facade('3d',{wall:'#c2b18f',kind:'plaster',cell:0,bay:2.5,floor:2.8,ww:.36,wh:.5,trim:'#6a5340'})],pots=plain('#7d5a4a');
  const one=(x,z,w,d,ry)=>{const q=rnd(),f=F[q<.42?0:q<.75?1:q<.9?2:3],n=f==F[2]?2+Math.floor(rnd()*2):2+Math.floor(rnd()*2.3),y=H(x,z)-.7,r=1.7+rnd()*1.2,h=n*f.userData.fh;mass(w,n,d,f,x,z,{y,ry,rise:r,rm:rnd()<.62?sl:ti,cap:'#7d5a4a',roof:rnd()<.85?'gable':'hip'});block(.8,r+1.5,.6,pots,x+(ry?0:w/2-.7),y+h,z+(ry?w/2-.7:0))};
  // แถวบ้านหันหน้าเข้าหารางทางซ้ายขวา หันตามขวางทางหน้าหลัง
  const lines=(x0,x1,z0,z1,turn,keep=()=>1)=>{for(let u=turn?x0:z0,r=0;u<(turn?x1:z1);u+=r++%2?15.5:9.2)for(let v=(turn?z0:x0)+4;v<(turn?z1:x1);){const w=6+rnd()*5.5,x=turn?u:v+w/2,z=turn?v+w/2:u;if(keep(x,z))one(x,z,w-.05,8.4,turn?Math.PI/2:0);v+=w}};
  lines(-120,-24,-118,10,1);lines(-120,-24,30,120,1);lines(39,125,-118,120,1);lines(-20,34,-118,-68,0,(x,z)=>z<-95||x<7||x>27);lines(-20,34,58,120,0,(x,z)=>(z>110||x>13||x<-20)&&!(x<34&&z<52));
  for(let k=6;k<9;k++){const x=-10.5-k*6.39;one(x,26,6.4,7.5,0);if(k<8)one(x-7,12.4,6.4,7.5,0)}for(const[x,z]of[[31,-22],[31.5,-3],[31.5,5]])one(x,z,7,6,Math.PI/2);
  // เตาแก้วทรงกรวยของเมือง
  const cone=bk;for(const[x,z,s]of[[46,-22,1],[60,-2,1.12],[-34,-78,1.05]]){const y=H(x,z)-.5;lathe(x,y,z,[[7*s,0],[6.9*s,3],[5.6*s,9*s],[3.6*s,16*s],[2*s,22*s],[1.75*s,25*s],[2*s,25.4*s],[1.7*s,25.6*s]],cone,18);if(x>0)smoke(2,1.1,'#4a4540',x,y+26*s,z,.42,3.6)}
  // ---------- เซนต์ฟิลิป: หอบาโรก โดมตะกั่ว โคมยอด ----------
  const st=photo('stone','#d3c6a8'),pale=tr,lead=plain('#74807c',{roughness:.6});at(-3.2,H(0,78)-.3,76,Math.PI,()=>{ // ด้านหน้าหอหันเข้าหาผู้เล่น
   block(26,1,42,pale,0,0,-20);block(22,13,34,st,0,1,-22,{top:false});block(22.8,.5,34.8,pale,0,14,-22);gable(21,33,14.6,3,sl,st,.1,-5.5);
   for(const s of[-1,1]){for(let k=0;k<7;k++){const z=-7-k*4.9;at(s*11,1,z,s*Math.PI/2,()=>{block(.8,13,.3,pale,2.3,0,.1);pane(2,0,2.4,2,6.4,.06);block(2.5,.25,.35,pale,0,2.1,.1)});post(.3,.18,.5,pale,s*11,14.5,z,7);lathe(s*11,15,z,[[.2,0],[.5,.6],[.3,1.1],[.08,1.5]],pale,7)}
    at(s*8.4,1,-5,0,()=>{pane(6,0,0,2.1,4.4,.06,false);pane(2,0,6,1.9,4.6,.06);for(const x of[-2.3,2.3])block(.8,13,.3,pale,x,0,.1)})}
   block(10,19,9.4,st,0,1,-3);for(const x of[-4.4,-2.6,2.6,4.4])block(.9,18,.35,pale,x,1.2,1.8);pane(6,0,1.2,2.8,5.4,1.78,false);pane(2,0,8.6,2.6,6,1.76);block(11,.7,10.4,pale,0,19.6,-3);
   block(8.6,4.4,8,st,0,20.3,-3);const face=drawn('clockface',1,1,()=>{},{});for(const[x,z,r]of[[0,1.12,0],[4.42,-3,Math.PI/2],[-4.42,-3,-Math.PI/2]])at(x,20.8,z,r,()=>quad(V(-1.5,0,0),V(1.5,0,0),V(1.5,3,0),V(-1.5,3,0),face,{uv:[0,0,1,0,1,1,0,1]}));block(9.4,.5,8.8,pale,0,24.7,-3);
   block(6.4,8,6.2,st,0,25.2,-3);for(const[a,b]of[[1,1],[1,-1],[-1,1],[-1,-1]])at(a*3.3,25.2,-3+b*3.2,a*b*Math.PI/4*(b>0?1:-1)*1,()=>{block(1.5,7.6,1.5,pale,0,0,0);block(1.9,.4,1.9,pale,0,7.6,0)});for(const r of[0,Math.PI/2,-Math.PI/2])at(Math.sin(r)*3.24,26,-3+Math.cos(r)*3.14,r,()=>{pane(2,0,0,2.3,5.8,.04)});
   block(8.2,.6,8,pale,0,33.2,-3);lathe(0,33.8,-3,[[3.5,0],[3.6,.8],[3.3,2.2],[2.5,3.6],[1.4,4.6],[1.1,5]],lead,16);for(let k=0;k<6;k++)post(.13,.13,2.2,pale,Math.cos(k*1.047)*.95,38.7,-3+Math.sin(k*1.047)*.95,5);lathe(0,40.9,-3,[[1.25,0],[1.1,.7],[.4,1.5],[.12,2.2],[.05,4]],lead,10)});
  // ---------- เซนต์มาร์ติน: หออิฐ ยอดแหลมหิน ----------
  at(-68,H(-62,20)-.5,19.2,Math.PI/2,()=>{const sb=bk;block(8,19,8,sb,0,0,-4,{lo:.8});for(const x of[-3.9,3.9])for(const z of[-.1,-7.9])block(1.3,17,1.3,tr,x,0,z);pane(1,0,4.4,2.6,5,.05);pane(6,0,0,2.3,3.6,.06,false);pane(1,-1.4,12.4,1.7,4.4,.05);pane(1,1.4,12.4,1.7,4.4,.05);block(8.8,.5,8.8,tr,0,18.8,-4);for(let k=0;k<5;k++)for(const z of[.2,-8.2])block(.9,.9,.4,tr,-3.6+k*1.8,19.3,z);for(const x of[-4,4])for(const z of[0,-8])post(.05,.5,3,tr,x,19.3,z,5);
   lathe(0,19.3,-4,[[3.5,0],[2.2,10],[1.1,20],[.12,29]],st,8);post(.05,.05,2,plain('#c9a85a'),0,48.3,-4,5);at(0,0,-20,0,()=>{block(17,9,24,sb,0,0,0,{top:false});gable(17,24,9,5,sl,sb,.3,12);for(const s of[-1,1])pane(1,s*6,2.4,2.2,4.6,12.05)})})
 });
 // ปล่องควันและต้นไม้
 for(const[x,z,h]of[[-19,-22,19],[-18,4,15],[30,-37,17],[30,24,16]]){post(.75,1.25,h,bk,x,0,z,12);post(.95,.85,.5,bk,x,h-.6,z,12);if(x<30||z<0)smoke(2,1,'#2c2a28',x,h+.4,z,.5,3.4)}
 for(const[x,z,s]of[[8,68,1.1]])far(()=>plant('oak',x,z,s,1,.75,H(x,z)-.1));
 // ---------- ของบนถนน ----------
 for(let z=22;z>-52;z-=2.05){block(.17,1.25,.17,oak,7.2,0,z);for(const y of[.45,.95])block(.07,.14,2.05,oak,7.2+rnd()*.03,y+rnd()*.05,z-1.02,{top:true})}
 prop('freight',-6.6,-1.2,1.3,1.1);prop('freight',-6.1,-15.8,.4,1.2);prop('barrel',-6.6,-3.2);prop('barrel',-6.2,-13.6);far(()=>{prop('cart',-5.8,-20.5,.25);prop('horse',-5.8,-24.2,.1);prop('coach',-1.2,37.5,Math.PI)});prop('crate',-1.9,-10.4,.3,1.2);prop('trolley',-5.9,4.2,.2);prop('sack',-6.4,-2.3);
 block(2.8,1.1,1.3,photo('stone','#b8ab96'),-2.6,0,-8);SOLID.push([-2.6,-7.7,1.6]);
 far(()=>{prop('pump',-5.6,15.3,.5,1.15);prop('barrow',-6.3,11.4,.4);prop('trough',-12,21.2,Math.PI/2,.9);prop('stall',-5.3,27.6,Math.PI/2)});SOLID.push([-5.6,15.3,.8],[-6.3,11.4,.8],[-12,21.2,1.1]);prop('barrel',-6.5,8.2);prop('barrel',-6.5,9);far(()=>prop('saddled',-13.6,20.6,1.3));SOLID.push([-13.6,20.6,1]);far(()=>prop('stall',-5.3,31.4,Math.PI/2));prop('sack',-4,29.4,1);prop('crate',-3.8,26.2,.4);prop('barrel',.9,26.4);prop('freight',.7,28.2,1.4);
 far(()=>{for(const z of[10.5,12,20,21.6,-32,-46])prop(rnd()<.5?'barrel':'freight',19,z,rnd()*6)});prop('crate',17.4,8.6,.3);prop('crate',17.5,9.7,.8);prop('sack',18.2,9.2);prop('barrow',18.6,-8.8,2);
 for(const z of[13,23,8,-2])post(.13,.16,.55,plain('#2f2923'),16.45,.1,z,8);
 lamps('oillamp');
 // ---------- สิ่งเคลื่อนไหว ----------
 boat=live(()=>narrowboat(17,coal,1));boat.position.set(11.3,-.05,20);horse=live(()=>prop('horse',0,0));cartHorse=live(()=>{prop('horse',0,4.4)});wagon=live(()=>prop('wagon',0,0));for(const g of[wagon,cartHorse])g.children.filter(o=>o.material==MAT.shade).forEach(o=>g.remove(o));for(const h of[horse,cartHorse]){h.userData.legs=[];h.traverse(o=>{if(o.isMesh&&o.material==MAT.props){const p=o.geometry.attributes.position;h.userData.legs.push(o,p.array.slice());o.geometry.computeBoundingSphere()}})}
 const people3=new T.MeshStandardMaterial({vertexColors:true,roughness:.85});crowd=[0,1].map(w=>{const list=ROUTES.filter((_,k)=>k%5%2==w),m=new T.InstancedMesh(figure(w),people3,list.length);list.forEach((r,k)=>{const c=[[.75,.6,.46],[.42,.5,.75],[.72,.36,.32],[.48,.58,.4],[.6,.55,.5]][k%5];m.setColorAt(k,new T.Color(...c))});m.frustumCulled=false;m.castShadow=false;m.receiveShadow=true;m.userData={live:1,list};world.add(m);return m});
 const wing=new T.BufferGeometry();wing.setAttribute('position',new T.Float32BufferAttribute([0,0,-.25,-.75,.22,.05,0,0,.2,0,0,-.25,0,0,.2,.75,.22,.05],3));wing.computeVertexNormals();birds=new T.InstancedMesh(wing,new T.MeshBasicMaterial({color:lin('#3a3836'),side:T.DoubleSide}),14);birds.frustumCulled=false;birds.userData.live=1;world.add(birds);
 for(const m of[plain('#2f2923'),plain('#c9a85a'),plain('#0d0b0a',{side:T.DoubleSide,roughness:1}),wet,soil,coal,signs,lock])NOCAST.add(m); // ของเล็กไม่ต้องทอดเงา
 building=false;this.tick(0,0);skyline('haze',[{t:'',y:.14,a:.06,k:.16},{t:'m',y:.05,a:.02,k:.3,c:'#5b4a3c'}])},
tick(dt,t){const M4=new T.Matrix4(),E=new T.Euler(),Q=new T.Quaternion(),S1=V(1,1,1);
 // คานปั๊มน้ำราว 12 จังหวะต่อนาที
 const a=Math.sin(t*1.26)*.15;beam.rotation.z=a;rod.position.set(16.95,8-Math.sin(a)*3.1-.4,0);
 const shuttle=(z0,z1,v,wait,o)=>{const T_=Math.abs(z1-z0)/v+wait,q=(t+o)%(2*T_),back=q>T_,p=q%T_,u=Math.min(1,p*v/Math.abs(z1-z0)),go=u<1;return[back?z1+(z0-z1)*u:z0+(z1-z0)*u,back?-1:1,go,go?1:lap(p-T_+wait,wait)]};
 const step=(h,go)=>{const[o,rest]=h.userData.legs,p=o.geometry.attributes.position,A=p.array,m=(o.geometry.boundingSphere.center.z);for(let k=0;k<A.length;k+=3){const y=rest[k+1],q=Math.max(0,.95-y);if(q)A[k+2]=rest[k+2]+(go?Math.sin(t*5.2+(rest[k]>0?0:3.14)+(rest[k+2]>m?0:1.6))*q*.42:0)}p.needsUpdate=true;o.position.y=go?Math.abs(Math.sin(t*5.2))*.035:0};
 {const[z,d,go,turn]=shuttle(20,-2,.8,14,0);boat.position.z=z;boat.position.y=-.05+Math.sin(t*.9)*.012;horse.position.set(8.35,-.03,z-d*11*(1-(go?0:2*turn)));horse.rotation.y=d>0?Math.PI:0;if(!go){horse.rotation.y=(d>0?0:Math.PI)}step(horse,1)}
 {const[z,d,go,turn]=shuttle(30,-62,1.15,6,40),r=(d>0?Math.PI:0)+(go?0:Math.PI*turn);for(const g of[wagon,cartHorse]){g.position.set(18.05,0,z);g.rotation.y=r}step(cartHorse,go)}
 for(const m of crowd){m.userData.list.forEach(([x0,z0,x1,z1],k)=>{const L_=Math.hypot(x1-x0,z1-z0),v=.85+k%4*.12,q=L_?(t*v+k*7)%(2*L_):0,b=q>L_,u=L_?(b?2-q/L_:q/L_):0,x=x0+(x1-x0)*u,z=z0+(z1-z0)*u,ry=L_?Math.atan2(x1-x0,z1-z0)+(b?Math.PI:0):k%2*3+Math.sin(t*.4+k)*.4;
   E.set(0,ry,L_?Math.sin(t*6+k)*.035:0);M4.compose(V(x,H(x,z)+(L_?Math.abs(Math.sin(t*6+k))*.04:0),z),Q.setFromEuler(E),S1);m.setMatrixAt(k,M4)});m.instanceMatrix.needsUpdate=true}
 for(let k=0;k<14;k++){const a=t*.16+k*.42+(k%3)*.2,r=17+k%5*3,far_=k%2;E.set(0,-a,Math.sin(t*7+k*2)*.5);M4.compose(V((far_?-3:24)+Math.cos(a)*r,27+k%4*2.4+Math.sin(t*.5+k)*1.5,(far_?66:-18)+Math.sin(a)*r),Q.setFromEuler(E),V(1,1+Math.sin(t*7+k)*1.2,1));birds.setMatrixAt(k,M4)}birds.instanceMatrix.needsUpdate=true}}}
