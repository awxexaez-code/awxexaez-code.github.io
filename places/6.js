(()=>{ // เมนโลพาร์ก คืนส่งท้ายปี 1879: หมู่บ้านห้องทดลองของเอดิสันที่สว่างด้วยหลอดไฟ และแสงไฟนิวยอร์กไกล ๆ
 // ผัง: รางรถไฟตามแกน z, ถนนคริสตี (Christie Street) ตามแกน x ที่ z=0 เดินเข้าไปได้, ถนนอื่นขนานกันเป็นตาราง
 const live=[];let halo,snow;
 const bulbs=[],pools=[];
 const boardF=(n,wall,lit=.62)=>facade('6'+n,{wall,cell:0,bay:2.6,floor:2.9,trim:'#d9d3c6',kind:'board',lit,ww:.38,wh:.56});
 const TXT=['EDISON LABORATORY','OFFICE & LIBRARY','MACHINE SHOP','MRS. JORDAN · BOARDING','MENLO PARK','CARPENTER SHOP','GLASS HOUSE','PENNSYLVANIA R. R.'];
 const signs=()=>drawn('6signs',1024,512,(g,w,h)=>{TXT.forEach((s,n)=>{const x=n%2*512,y=Math.floor(n/2)*128;g.fillStyle=n%3?'#e9e2cf':'#1d2a26';g.fillRect(x,y,512,128);g.strokeStyle=n%3?'#3a2f22':'#d9b56a';g.lineWidth=7;g.strokeRect(x+9,y+9,494,110);g.fillStyle=n%3?'#2a2018':'#f0d79a';g.font='700 48px Georgia,serif';g.textAlign='center';g.textBaseline='middle';g.fillText(s,x+256,y+67,460)})},{emissive:new T.Color(.42,.38,.3)});
 const board=(n,x,y,z,w=3)=>{const h=w/4,u=n%2/2,v=1-Math.floor(n/2)/4;quad(V(x-w/2,y,z),V(x+w/2,y,z),V(x+w/2,y+h,z),V(x-w/2,y+h,z),signs(),{uv:[u+.002,v-.248,u+.498,v-.248,u+.498,v-.002,u+.002,v-.002]})};
 const roofS=k=>drawn('6roof'+k,512,512,(g,w,h)=>{g.fillStyle=k?'#4d4346':'#3f4149';g.fillRect(0,0,w,h);for(let y=0;y<16;y++)for(let x=-1;x<16;x++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'200,205,230'},${rnd()*.18})`;g.fillRect((x+y%2/2)*32,y*32,31,31);g.fillStyle='rgba(0,0,0,.4)';g.fillRect((x+y%2/2)*32,y*32,32,3)}
   for(let q=0;q<46;q++){const x=rnd()*w,y=rnd()*h,r=20+rnd()*46;for(const a of[-w,0,w])for(const b of[-h,0,h]){const s=g.createRadialGradient(x+a,y+b,0,x+a,y+b,r);s.addColorStop(0,'rgba(206,214,234,.5)');s.addColorStop(.6,'rgba(206,214,234,.3)');s.addColorStop(1,'rgba(206,214,234,0)');g.fillStyle=s;g.fillRect(x+a-r,y+b-r,2*r,2*r)}}},{roughness:.85},5);
 const cut=(k,w,h,draw,m,o={})=>drawn(k,w,h,draw,{alphaTest:.4,side:T.DoubleSide,...o},m);
 const fenceM=()=>cut('6fence',512,128,(g,w,h)=>{g.fillStyle='#d6d2c8';for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x+4,h);g.lineTo(x+4,22);g.lineTo(x+13,4);g.lineTo(x+22,22);g.lineTo(x+22,h);g.fill()}g.fillStyle='#b9b4a8';g.fillRect(0,38,w,12);g.fillRect(0,92,w,12)},4);
 const fence=(x0,z0,x1,z1,h=1)=>quad(V(x0,0,z0),V(x1,0,z1),V(x1,h,z1),V(x0,h,z0),fenceM(),{uv:[0,0,Math.hypot(x1-x0,z1-z0)/4,0,Math.hypot(x1-x0,z1-z0)/4,.98,0,.98]});
 const treeM=()=>cut('6tree',1024,512,(g,w,h)=>{for(const X of[256,768]){g.save();g.translate(X,h);g.lineCap='round';const br=(l,t,n)=>{g.lineWidth=t;g.strokeStyle=n>4?'#4a4344':'#57504f';g.beginPath();g.moveTo(0,0);g.lineTo(0,-l);g.stroke();if(n<3&&t>3){g.strokeStyle='rgba(205,214,236,.55)';g.lineWidth=t*.25;g.beginPath();g.moveTo(-t*.3,-l*.2);g.lineTo(-t*.3,-l);g.stroke()}if(!n)return;for(const s of n>5?[-1,.1,1]:[-1,1]){g.save();g.translate(0,-l*(s==.1?1:.72+rnd()*.28));g.rotate(s*(.28+rnd()*.34));br(l*(.68+rnd()*.14),Math.max(1.5,t*.62),n-1);g.restore()}};br(118,20,7);g.restore()}},1,{roughness:1,alphaTest:.3});
 const tree=(x,z,s=8)=>{const u=rnd()<.5?0:.5,a=rnd()*3,m=treeM();for(const b of[a,a+1.57]){const c=Math.cos(b)*s/2,d=Math.sin(b)*s/2;quad(V(x-c,-.05,z-d),V(x+c,-.05,z+d),V(x+c,s,z+d),V(x-c,s,z-d),m,{uv:[u+.004,.002,u+.496,.002,u+.496,.998,u+.004,.998],lo:.8,hi:1})}};
 // เสาไฟของเอดิสัน: เสาไม้ ครอบแก้วกลม แสงรวมเป็นจุดเรืองชุดเดียว วาดครั้งเดียว
 const bulbM=()=>plain('#fff2cc',{emissive:'#ffd27a',emissiveIntensity:2.2});
 const pole=(x,z,near=false)=>{const wd=plain('#5b4a3c'),d=Math.hypot(x,z);
  if(near){post(.06,.09,3.3,wd,x,0,z,6);block(.3,.05,.3,wd,x,3.3,z);geo(new T.SphereGeometry(.19,8,6),bulbM(),x,3.54,z);block(.16,.05,.16,plain('#2a2c30'),x,3.72,z);SOLID.push([x,z,.4])}
  else{block(.13,3.3,.13,wd,x,0,z,{top:false});geo(new T.OctahedronGeometry(.24),plain('#fff2cc',{emissive:'#ffd27a',emissiveIntensity:2.2}).clone?bulbM():0,x,3.5,z)}
  bulbs.push([x,3.52,z,near?1:Math.max(.45,1-d/220)]);pool(x,z,near?6.5:8,Math.max(.25,1-d/150))};
 const poolM=()=>{if(!MAT.pool6){const[k,g]=canvas(64,64),s=g.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,'rgba(255,178,92,1)');s.addColorStop(.35,'rgba(255,170,85,.42)');s.addColorStop(1,'rgba(255,150,60,0)');g.fillStyle=s;g.fillRect(0,0,64,64);const x=new T.CanvasTexture(k);x.encoding=T.sRGBEncoding;MAT.pool6=new T.MeshBasicMaterial({map:x,transparent:true,opacity:.72,blending:T.AdditiveBlending,depthWrite:false,vertexColors:true,fog:false});MAT.pool6.userData={keep:1,under:3,m:1};NOCAST.add(MAT.pool6)}return MAT.pool6};
 const pool=(x,z,r,a=1)=>quad(V(x-r,.05,z+r),V(x+r,.05,z+r),V(x+r,.05,z-r),V(x-r,.05,z-r),poolM(),{uv:[0,0,1,0,1,1,0,1],lo:a,hi:a});
 // แสงจากหน้าต่างทาบบนกำแพงและพื้น
 const wash=(x,y,z,w,h,a=.8)=>quad(V(x-w/2,y,z),V(x+w/2,y,z),V(x+w/2,y+h,z),V(x-w/2,y+h,z),poolM(),{uv:[0,0,1,0,1,1,0,1],lo:a,hi:a});
 // บ้านไม้ทั้งหลังแบบเบา: ผนังภาพเดียว หลังคามีหิมะ ระเบียง ปล่องไฟ ประตู
 const WALL=[['white','#d9d4c8'],['buff','#b9a684'],['barn','#80493c'],['sage','#8b9684']];
 const home=(x,z,ry,w=8,d=7.5)=>{const k=rnd(),f=boardF(...WALL[k<.42?0:k<.64?1:k<.8?2:3]),fl=rnd()<.13?3:2,h=fl*2.9,fr=rnd()<.42,rise=1.9+rnd()*1,tr=plain('#e6e0d2');at(x,0,z,ry+(rnd()-.5)*.05,()=>{
   mass(w,fl,d,f,0,0,{roof:fr?'front':'gable',rise,rm:roofS(rnd()<.5?0:1),cap:'#8f887c'});pane(5,(rnd()<.5?-1:1)*w*.0,.25,1.1,2.3,d/2+.1,true);
   const p=rnd();if(p<.72){const q=p<.4?w-.6:3.2,D=d/2;quad(V(-q/2,2.75,D+2),V(q/2,2.75,D+2),V(q/2,3.35,D+.02),V(-q/2,3.35,D+.02),roofS(0));quad(V(-q/2,3.3,D+.02),V(q/2,3.3,D+.02),V(q/2,2.7,D+2),V(-q/2,2.7,D+2),tr,{lo:.5,hi:.5});block(q,.25,1.9,plain('#5b4a3c'),0,0,D+.95);for(const s of p<.4?[-1,-.33,.33,1]:[-1,1])block(.13,2.5,.13,tr,s*(q/2-.12),.25,D+1.85,{top:false})}
   if(rnd()<.45)at(w/2*(rnd()<.5?-1:1)*.5,0,-d/2-1.8,0,()=>mass(w*.55,1,3.8,f,0,0,{roof:'gable',rise:1,rm:roofS(1)}));
   block(.7,rise+1.1,.7,photo('brick','#8d6a5c'),w*.28,h+.1,-.8);
   if(rnd()<.35)puffAt.push(V(w*.28,h+rise+1.4,-.8).applyMatrix4(CTX))})};
 let puffAt=[];
 const inRow=(x0,x1,step,fn)=>{for(let x=x0;x<=x1;x+=step)fn(x+(rnd()-.5)*1.2)};
 // ถนนตามแกน x (z คงที่) หรือแกน z (x คงที่): พื้นดิน บ้านสองฝั่ง รั้ว เสาไฟ ต้นไม้
 const streetX=(z,x0,x1,{n=true,s=true,lot=12.5,gap=()=>false}={})=>{at((x0+x1)/2,0,z,Math.PI/2,()=>floor('ground',-4,4,(x0-x1)/2,(x1-x0)/2,.012,{tint:'#a89684',edge:1.3,step:4}));
  for(const[k,on]of[[-1,n],[1,s]])if(on)inRow(x0+lot/2,x1-lot/2,lot,x=>{if(gap(x,z+k*11))return;home(x,z+k*11.5,k<0?0:Math.PI,7.4+rnd()*1.6);fence(x-lot/2,z+k*5,x-1,z+k*5,.95);if(rnd()<.6)tree(x+lot/2,z+k*6.5,6+rnd()*4)});
  let q=0;for(let x=x1-8;x>x0;x-=Math.abs(z)<60?11.5:17)pole(x,z+(q++%2?4.3:-4.3))};
 const streetZ=(x,z0,z1,{w=true,e=true,lot=12.5,gap=()=>false}={})=>{floor('ground',x-4,x+4,z0,z1,.016,{tint:'#a89684',edge:1.3,step:4});
  for(const[k,on]of[[-1,w],[1,e]])if(on)inRow(z0+lot/2,z1-lot/2,lot,z=>{if(gap(x+k*11,z))return;home(x+k*11.5,z,k<0?Math.PI/2:-Math.PI/2,7.4+rnd()*1.6);fence(x+k*5,z-lot/2,x+k*5,z-1,.95);if(rnd()<.6)tree(x+k*6.5,z+lot/2,6+rnd()*4)});
  let q=0;for(let z=z1-8;z>z0;z-=x<60?11.5:17)pole(x+(q++%2?4.3:-4.3),z)};
 // คนมาดูแสงไฟ: ปั้นจากรูปทรงง่าย ๆ ราว 200 สามเหลี่ยมต่อคน
 const folkM=()=>plain('#ffffff',{roughness:.95});
 const guest=(x,z,ry,o={})=>{const m=folkM(),lady=o.lady??rnd()<.45,s=(o.kid?.68:lady?.94:1)*(.96+rnd()*.08),pick=a=>new T.Color(a[Math.floor(rnd()*a.length)]).convertSRGBToLinear();
  const coat=pick(lady?['#5a3242','#33485c','#4d5a40','#6d5236','#4b3d50','#7a3a34']:['#33333c','#453a33','#3a4350','#54493c','#2f3a36']),skin=pick(['#d9a582','#c99272','#e0b494','#8a5c44']),dark=pick(['#26242a','#332822']),hat=lady?pick(['#6e4a4e','#3d4a5c','#77603f']):pick(['#1f1f24','#3a3029','#46423c']),scarf=pick(['#a8483c','#c0a468','#5b7a94','#8a8f96']);
  const add=(g,c,x,y,z,rx=0,rz=0)=>{if(rx||rz)g.applyMatrix4(new T.Matrix4().makeRotationFromEuler(new T.Euler(rx,0,rz)));g.translate(x,y,z);const n=g.attributes.position.count,a=new Float32Array(n*3);for(let k=0;k<n;k++){a[k*3]=c.r;a[k*3+1]=c.g;a[k*3+2]=c.b}g.setAttribute('color',new T.BufferAttribute(a,3));put(g,m)},cy=(a,b,h,n=7)=>new T.CylinderGeometry(a,b,h,n,1,true);
  at(x,0,z,ry,()=>{if(lady){add(cy(.17,.42,.95,9),coat,0,.48,0);add(cy(.2,.17,.42,8),coat,0,1.15,0);add(cy(.08,.27,.2,8),scarf,0,1.38,0)}
   else{for(const q of[-.09,.09])add(cy(.085,.075,.6,5),dark,q,.3,0);add(cy(.21,.27,.62,8),coat,0,.78,0);add(cy(.2,.21,.36,8),coat,0,1.25,0);add(cy(.07,.21,.12,8),scarf,0,1.46,0)}
   const up=o.point&&!lady;for(const q of[-1,1])if(up&&q>0)add(cy(.05,.07,.6,5),coat,.27,1.62,.2,.9,-.2);else add(cy(.075,.055,.58,5),coat,q*.25,1.12,.04,-.18,q*.14);
   add(new T.SphereGeometry(.125,7,5),skin,0,1.63,.01);if(!FAR||o.near){for(const q of[-.045,.045])add(new T.BoxGeometry(.022,.03,.02),dark,q,1.65,.128);add(new T.BoxGeometry(.03,.05,.04),skin,0,1.615,.14);add(new T.SphereGeometry(.137,7,4,0,6.3,0,1.6),dark,0,1.655,-.055);if(!lady&&!o.kid&&rnd()<.6)add(new T.BoxGeometry(.11,.03,.03),dark,0,1.575,.125)}
   if(lady){add(new T.SphereGeometry(.152,7,4,0,6.3,0,1.6),hat,0,1.685,-.045)}else if(rnd()<.62||o.top){add(cy(.2,.2,.02,9),hat,0,1.71,0);add(new T.CylinderGeometry(.13,.125,.2,9),hat,0,1.81,0);add(new T.CircleGeometry(.2,9).rotateX(-Math.PI/2),hat,0,1.72,0)}else{add(new T.SphereGeometry(.14,8,3,0,6.3,0,1.5),hat,0,1.69,0);add(new T.CircleGeometry(.19,9).rotateX(-Math.PI/2),hat,0,1.705,0)}
  },s);if(!FAR||o.near)shade(x,z,.95,.95,0,.6)};
 // กลุ่มคนยืนล้อมวงมองไปที่จุดเดียว
 const crowd=(list,tx,tz)=>{for(const[x,z,o]of list){(x<-17||z>13?far:f=>f())(()=>guest(x,z,Math.atan2(tx-x,tz-z)+(rnd()-.5)*.6,{...o,near:1}));SOLID.push([x,z,.5])}};
 // สร้างของเคลื่อนที่เป็นกลุ่มแยก ไม่รวมกับเมือง
 const moving=(fn)=>{const a=BATCH,b=FARB;BATCH=new Map();FARB=new Map();const n=world.children.length;far(fn);flush();const g=new T.Group();for(const m of world.children.slice(n))g.add(m);world.add(g);BATCH=a;FARB=b;return g};
 // เส้นขอบฟ้านิวยอร์กปี 1879: ยอดโบสถ์ เสาสะพานบรุกลินที่ยังสร้างไม่เสร็จ เสากระโดงเรือ ไม่มีตึกระฟ้า
 const newYork=()=>{const[k,g]=canvas(2048,512),W=2048,base=430,gl=g.createRadialGradient(W/2,base,20,W/2,base,1000);g.save();g.scale(1,.42);g.translate(0,base*1.38);gl.addColorStop(0,'rgba(255,186,112,.9)');gl.addColorStop(.45,'rgba(240,160,110,.4)');gl.addColorStop(1,'rgba(200,140,130,0)');g.fillStyle=gl;g.fillRect(0,-600,W,1700);g.restore();
  const ink='#1a1d38',mid='#2b2d4c';const roofs=(c,lo,hi,step)=>{g.fillStyle=c;for(let x=60;x<W-60;){const w=step*(.6+rnd()),e=Math.min(1,Math.min(x,W-x)/420),h=(lo+rnd()*(hi-lo))*e;g.fillRect(x,base-h,w+1,h+90);if(rnd()<.3){g.beginPath();g.moveTo(x,base-h);g.lineTo(x+w/2,base-h-10);g.lineTo(x+w,base-h);g.fill()}if(rnd()<.5)g.fillRect(x+w*.3,base-h-9,4,10);x+=w}};
  roofs(mid,26,62,26);
  const spire=(x,w,h,c=ink)=>{g.fillStyle=c;g.fillRect(x-w/2,base-h*.52,w,h*.6);g.beginPath();g.moveTo(x-w*.56,base-h*.5);g.lineTo(x,base-h);g.lineTo(x+w*.56,base-h*.5);g.fill();for(const s of[-1,1]){g.beginPath();g.moveTo(x+s*w*.5-4,base-h*.5);g.lineTo(x+s*w*.5,base-h*.62);g.lineTo(x+s*w*.5+4,base-h*.5);g.fill()}};
  for(const[x,h]of[[430,120],[610,150],[760,118],[1010,140],[1130,112]])spire(x,20,h,mid);spire(880,30,214); // Trinity Church
  // Western Union และ Tribune: หอนาฬิกาของตึกสูงสุดในยุคนั้น
  g.fillStyle=ink;g.fillRect(700,base-104,74,120);g.fillRect(724,base-142,26,44);g.beginPath();g.moveTo(720,base-142);g.lineTo(737,base-172);g.lineTo(754,base-142);g.fill();g.fillRect(1040,base-100,54,120);g.fillRect(1056,base-146,20,50);g.beginPath();g.moveTo(1052,base-146);g.lineTo(1066,base-186);g.lineTo(1080,base-146);g.fill();
  roofs(ink,12,40,34);
  // Brooklyn Bridge: หอหินสองหอ ช่องโค้งแหลมคู่ สายเคเบิลขึงแล้ว พื้นสะพานยังไม่มี
  const tw=[1270,1640],top=base-150;g.strokeStyle='#23264a';for(const o of[0,7]){g.lineWidth=3;g.beginPath();g.moveTo(1090,base-14);g.quadraticCurveTo(1200,base-60,tw[0],top+4);g.quadraticCurveTo((tw[0]+tw[1])/2,base+58+o,tw[1],top+4);g.quadraticCurveTo(1720,base-60,1830,base-14);g.stroke()}
  g.lineWidth=1;for(let x=tw[0]+18;x<tw[1]-10;x+=13){const u=(x-tw[0])/(tw[1]-tw[0]),y=(1-u)**2*(top+4)+2*u*(1-u)*(base+58)+u*u*(top+4);if(u<.3||u>.7){g.beginPath();g.moveTo(x,y);g.lineTo(x,base-34);g.stroke()}}
  g.fillRect(tw[0]-10,base-38,120,5);g.fillRect(tw[1]-104,base-38,116,5);
  for(const x of tw){g.fillStyle=ink;g.fillRect(x-24,top,48,170);g.fillRect(x-28,top-5,56,10);g.fillStyle='#8a6a66';for(const s of[-11,11]){g.beginPath();g.moveTo(x+s-7,base-42);g.lineTo(x+s-7,top+42);g.quadraticCurveTo(x+s-6,top+28,x+s,top+20);g.quadraticCurveTo(x+s+6,top+28,x+s+7,top+42);g.lineTo(x+s+7,base-42);g.fill()}}
  // เรือใบที่ท่าเรือ
  g.strokeStyle=ink;const ship=(x,h)=>{g.lineWidth=2.4;for(const[d,q]of[[-22,.86],[0,1],[22,.8]]){g.beginPath();g.moveTo(x+d,base);g.lineTo(x+d,base-h*q);g.stroke();g.lineWidth=1.6;for(const y of[.45,.65,.84]){g.beginPath();g.moveTo(x+d-10*(1.3-y),base-h*q*y);g.lineTo(x+d+10*(1.3-y),base-h*q*y);g.stroke()}g.lineWidth=2.4}g.lineWidth=1;g.beginPath();g.moveTo(x-46,base-12);g.lineTo(x-22,base-h*.86);g.lineTo(x,base-h);g.lineTo(x+22,base-h*.8);g.lineTo(x+40,base-6);g.stroke()};for(const[x,h]of[[1350,74],[1430,92],[1510,70],[1575,84],[300,70],[370,88],[1760,80],[1840,60],[230,56]])ship(x,h);
  for(let n=0;n<620;n++){const x=130+rnd()*(W-260),y=base-2-rnd()*rnd()*44;g.fillStyle=`rgba(255,${190+rnd()*40|0},${110+rnd()*50|0},${.35+rnd()*.6})`;g.fillRect(x,y,2.4,2.8)}
  const s=g.createLinearGradient(0,base,0,512);s.addColorStop(0,'#1d2040');s.addColorStop(1,'#262b4d');g.fillStyle=s;g.beginPath();g.moveTo(0,512);for(let x=0;x<=W;x+=16)g.lineTo(x,base+6+14*Math.abs(x/W-.5)*2+5*Math.sin(x*.021)+3*Math.sin(x*.057));g.lineTo(W,512);g.fill();
  g.globalCompositeOperation='destination-in';const e=g.createLinearGradient(0,0,W,0);e.addColorStop(0,'rgba(0,0,0,0)');e.addColorStop(.12,'#000');e.addColorStop(.88,'#000');e.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=e;g.fillRect(0,0,W,512);
  const m=new T.Mesh(new T.CylinderGeometry(255,255,118,28,1,true,Math.PI-.525,1.2),new T.MeshBasicMaterial({map:pict(k),side:T.BackSide,transparent:true,fog:false,toneMapped:false,depthWrite:false}));m.material.map.repeat.x=-1;m.material.map.wrapS=T.RepeatWrapping;m.material.map.offset.x=1;m.position.y=40;m.renderOrder=-7;m.userData.live=1;world.add(m)};

PLACE[6]={sky:'night',own:1,tex:['ground','grass','gravel','boards','stone','brick'],area:[-44,1.9,-16,24],fog:[45,300],
 folk:[{m:'gent',path:[[-40,-2.2],[-8,-1.6],[-8,2.6],[-40,2.4]],v:1},{m:'lady',path:[[-10,2],[-36,1.2],[-36,-1.4],[-10,-.8]],v:.9}],
 go(){live.length=bulbs.length=0;puffAt=[];for(const m of[plain('#2a2c30'),bulbM()])NOCAST.add(m);
 // ---------- พื้น หิมะบาง ๆ และถนน ----------
 floor('grass',-250,250,-250,250,-.06,{step:16,tint:'#a3a68a'});
 const sn=drawn('6snow',512,512,(g,w,h)=>{for(let q=0;q<150;q++){const x=rnd()*w,y=rnd()*h,r=14+rnd()*rnd()*70;for(const a of[-w,0,w])for(const b of[-h,0,h]){if(x+a+r<0||x+a-r>w||y+b+r<0||y+b-r>h)continue;const s=g.createRadialGradient(x+a,y+b,0,x+a,y+b,r);s.addColorStop(0,'rgba(196,206,232,.42)');s.addColorStop(.55,'rgba(196,206,232,.3)');s.addColorStop(1,'rgba(196,206,232,0)');g.fillStyle=s;g.fillRect(x+a-r,y+b-r,2*r,2*r)}}},{transparent:true,depthWrite:false,roughness:1},21);sn.userData.under=1;NOCAST.add(sn);
 const rut=drawn('6ruts',256,512,(g,w,h)=>{for(let q=0;q<620;q++){const l=[[.03,.09],[.13,.08],[.5,.05],[.87,.08],[.97,.09]][q%5],x=(l[0]+(rnd()+rnd()-1)*l[1])*w,y=rnd()*h,r=5+rnd()*rnd()*24;for(const b of[-h,0,h]){if(y+b+r<0||y+b-r>h)continue;const s=g.createRadialGradient(x,y+b,0,x,y+b,r);s.addColorStop(0,'rgba(200,208,230,.2)');s.addColorStop(1,'rgba(200,208,230,0)');g.fillStyle=s;g.fillRect(x-r,y+b-r,2*r,2*r)}}},{transparent:true,depthWrite:false,roughness:1},1);rut.userData.under=2;NOCAST.add(rut);
 const snowy=(x0,x1,z0,z1)=>quad(V(x0,-.02,z1),V(x1,-.02,z1),V(x1,-.02,z0),V(x0,-.02,z0),sn);snowy(-170,-6.3,-170,170);snowy(5.2,170,-170,170);quad(V(-90,.05,4.6),V(-6,.05,4.6),V(-6,.05,-4.4),V(-90,.05,-4.4),rut,{uv:[0,0,0,6,1,6,1,0]});quad(V(-6.2,.05,90),V(2.3,.05,90),V(2.3,.05,-110),V(-6.2,.05,-110),rut,{uv:[0,0,1,0,1,14,0,14]});
 floor('ground',-6.2,2.5,-56,26,.004,{tint:'#c2a98a',edge:1.2,step:.9});floor('ground',-6.2,2.5,26,120,.004,{tint:'#c2a98a',edge:1.2,step:3});floor('ground',-6.2,2.5,-120,-56,.004,{tint:'#c2a98a',edge:1.2,step:3});
 curb(photo('boards','#a08c78'));for(let z=20;z>-44;z-=.42)if(Math.abs(z-.2)>4)block(1.5,.07,.36,photo('boards','#a08c78'),-6.6,0,z,{lo:.7});
 // รางยาวต่อออกไปสุดสายตา
 far(()=>{const w=photo('boards','#7d6a5c'),iron=plain('#4a4a4e',{metalness:.85,roughness:.35});for(const[a,b]of[[40,170],[-190,-60]]){floor('gravel',2.62,5.1,a,b,.015,{tint:'#a8a098',step:4});for(let z=a+.4;z<b;z+=a>0||z>-110?.9:1.8)quad(V(2.65,.1,z+.13),V(5.05,.1,z+.13),V(5.05,.1,z-.13),V(2.65,.1,z-.13),w,{lo:.8,hi:.8});for(const x of[-.76,.76])block(.075,.13,b-a+3,iron,X+x,.12,(a+b)/2,{top:true});block(.36,.09,b-a,photo('boards','#a08c78'),2.42,0,(a+b)/2)}});
 at(-24,0,.2,Math.PI/2,()=>{floor('ground',-4.4,4.4,-26,19,.02,{tint:'#b39d84',edge:1.2,step:1.3});floor('ground',-4.4,4.4,-66,-26,.02,{tint:'#b39d84',edge:1.2,step:4})});
 const wh=siding('#ece6d8'),tr=plain('#e6e0d2'),sl=roofS(0),gr=siding('#c2b190'),bd=photo('boards','#a08c78');
 // ---------- ห้องทดลองสองชั้นของเอดิสัน: ยาว 30 เมตรอย่างของจริง จั่วหันหน้าหาราง ข้างยาวเลียบถนนคริสตี ----------
 L(-10,()=>{const w=10,d=30,h=7;block(w,h,d,wh,0,0,-d/2,{lo:.75,top:false});front(w,d,h,2.6,sl,wh,.5);block(w+.1,.35,d+.1,photo('stone','#bdb3a4'),0,0,-d/2);
   for(const y of[1,4.3])for(const x of[-3.5,-1.2,1.2,3.5])if(!(y<2&&Math.abs(x)<2)){pane(0,x,y,1.05,2,.03,true);block(1.3,.1,.2,tr,x,y-.1,.05);block(1.35,.18,.12,tr,x,y+2,.04)}pane(5,0,.35,1.4,2.5,.05,true);pane(0,0,7.5,.9,1.3,.03,true);
   block(9,.3,2.4,bd,0,0,1.2);for(const x of[-4.2,-1.4,1.4,4.2])block(.16,2.9,.16,tr,x,.3,2.2);block(9.8,.2,2.7,tr,0,3.15,1.35);for(const[q,w,x,z,r]of[[0,9.6,0,2.6,0],[1,2.6,-4.8,1.3,1],[2,2.6,4.8,1.3,1]])at(x,3.35,z,r*Math.PI/2,()=>{block(w,.08,.1,tr,0,.72,0);block(w,.06,.08,tr,0,.1,0);for(let k=-w/2+.1;k<w/2;k+=.26)block(.06,.6,.05,tr,k,.14,0,{top:false})});for(const x of[-4.8,-1.4,1.4,4.8])block(.16,1,.16,tr,x,3.35,2.6);
   board(0,0,2.42,2.76,2.8);
   for(const s of[-1,1])for(let k=0;k<10;k++)at(s*5,0,-1.7-k*2.95,s*Math.PI/2,()=>{for(const y of[1,4.3]){if(k==5&&y<2&&s<0){pane(5,0,.35,1.3,2.4,.04,true);block(2,.2,1,bd,0,0,.5);continue}pane(0,0,y,1.05,2,.03,true);if(s<0){block(1.25,.1,.16,tr,0,y-.1,.05);block(1.3,.16,.1,tr,0,y+2,.03)}}});
   at(0,0,-d,Math.PI,()=>{for(const y of[1,4.3])for(const x of[-3.4,0,3.4])pane(0,x,y,1.05,2,.03,true)});
   for(const z of[-8,-22]){block(.7,2.6,.7,photo('brick','#8d6a5c'),-1.6,8.2,z);puffAt.push(V(-1.6,11,z).applyMatrix4(CTX))}},-9.4);
 fence(-40,-4.75,-8,-4.75,.95);for(const x of[-12,-19,-26,-33])pool(x,-3.6,3.4,.55);
 // ---------- โรงเครื่องจักรอิฐ (ที่ตั้งเครื่องกำเนิดไฟฟ้า) กับปล่องไฟ ----------
 far(()=>{const br=facade('6shop',{wall:'#9a5a45',cell:4,bay:3,floor:4.6,trim:'#c9b9a0',kind:'brick',lit:.95,ww:.56,wh:.62});mass(34,1,12,br,-62,-13,{roof:'gable',rise:2.6,rm:roofS(1),cap:'#8a5444'});mass(9,1,9,br,-83,-14,{roof:'gable',rise:1.8,rm:roofS(1),cap:'#8a5444'});at(-62,0,-7,0,()=>{board(2,0,4.05,.14,4.4);pane(6,-3,.05,2.2,3.2,.12,true)});
  post(.7,1.15,17,photo('brick','#d9b3a4'),-52,0,-22,12);post(.95,.85,.5,photo('brick','#d9b3a4'),-52,16.6,-22,12);
  at(-28,0,-21,0,()=>{mass(9,1,6,boardF('barn','#80493c'),0,0,{rise:1.6,rm:roofS(0)});mass(6,1,5,boardF('white','#d9d4c8'),-11,-1,{rise:1.4,rm:roofS(1)})})}); // โรงตีเหล็กและโรงเก็บเขม่าคาร์บอน
 // ---------- ฝั่งใต้ของถนน: สำนักงานกับห้องสมุด โรงเป่าแก้ว โรงไม้ หอพักคุณนายจอร์แดน บ้านเอดิสัน ----------
 const brick=photo('brick','#ffd9cc'),stone=photo('stone','#bdb3a4');
 L(10.4,()=>{house({w:9.4,d:10,h:7,wall:brick,trim:tr,rm:sl,cols:4,doorAt:1,rise:2.1,base:.4,chim:2,ww:1.05,wh:1.85});board(1,1.2,3.62,.12,3);
   for(let c=0;c<4;c++)for(const y of[.95,4.45]){pane(0,(c-1.5)*2.35,y,1.05,1.85,.045,true)}
   at(4.7,0,-5,Math.PI/2,()=>{for(const x of[-3.3,-1.1,1.1,3.3])for(const y of[.95,4.45]){pane(0,x,y,1.05,1.85,.03,true);block(1.3,.1,.16,tr,x,y-.1,.05);block(1.35,.2,.1,tr,x,y+1.85,.03)}});
   block(8.6,.25,2.1,bd,0,0,1.05);quad(V(-4.6,3,2.4),V(4.6,3,2.4),V(4.6,3.55,.02),V(-4.6,3.55,.02),sl);quad(V(-4.6,3.5,.02),V(4.6,3.5,.02),V(4.6,2.95,2.4),V(-4.6,2.95,2.4),tr,{lo:.6,hi:.6});for(const x of[-4.2,-1.5,1.5,4.2])block(.15,2.75,.15,tr,x,.25,2.1)},-9.6);
 at(-25.5,0,6.6,Math.PI,()=>{house({w:7,d:6,h:3.3,wall:wh,trim:tr,rm:sl,rows:1,cols:1,doorAt:0,rise:1.7,base:.3,chim:1});for(const x of[-2.2,2.2])for(const q of[-.6,.6])pane(3,x+q,.8,1.15,2.1,.04,true);board(6,0,2.62,.12,2);quad(V(-2.6,3.6,-.35),V(2.6,3.6,-.35),V(2.6,4.75,-2.6),V(-2.6,4.75,-2.6),panes(true),{uv:[.752,.502,.998,.502,.998,.998,.752,.998]})});
 at(-35.5,0,6.8,Math.PI,()=>{house({w:9,d:8,h:4,wall:siding('#a8664e'),trim:tr,rm:sl,rows:1,cols:3,doorAt:1,rise:2.2,base:.25,chim:1,roof:'front'});board(5,0,3.05,.12,2.4)});
 far(()=>{prop('logs',-30.5,6.2,.1);prop('crate',-41,6.2,.4)});
 at(-48.5,0,7,Math.PI,()=>{house({w:12,d:8.5,h:6,wall:wh,trim:tr,rm:sl,cols:6,doorAt:2,rise:2.3,base:.35,chim:2,ww:.95,wh:1.6});pane(5,1,.02,1.15,2.35,.06,true);block(11.4,.25,2,bd,0,0,1);quad(V(-6,2.8,2.3),V(6,2.8,2.3),V(6,3.35,.02),V(-6,3.35,.02),sl);for(const x of[-5.6,-1.9,1.9,5.6])block(.14,2.55,.14,tr,x,.25,2);board(3,0,2.1,2.12,3.2)});
 far(()=>{const x=-66,z=12;mass(11,3,9,boardF('white','#d9d4c8'),x,z,{ry:Math.PI,roof:'front',rise:3,rm:roofS(1)});mass(7,2,7,boardF('white','#d9d4c8'),x-8.5,z+1,{ry:Math.PI,rise:2,rm:roofS(1)});at(x,0,z-4.5,Math.PI,()=>{pane(5,0,.3,1.4,2.5,.1,true);block(10.4,.25,2.2,bd,0,0,1.1);quad(V(-5.5,2.95,2.5),V(5.5,2.95,2.5),V(5.5,3.6,.02),V(-5.5,3.6,.02),roofS(0));for(const q of[-5,-2,2,5])block(.15,2.7,.15,tr,q,.25,2.2)})}); // บ้านเอดิสัน
 fence(-41,5,-31,5,.95);fence(-22,5,-20,5,.95);fence(-73,5.2,-55,5.2,.95);
 // ---------- สถานีรถไฟเมนโลพาร์กของสาย Pennsylvania ----------
 L(19.5,()=>{house({w:9,d:5.5,h:3.7,wall:gr,trim:tr,rm:sl,rows:1,cols:4,doorAt:1,rise:2,base:.3,chim:1});for(const x of[-3.4,1.1,3.4])pane(0,x,.95,1.05,1.75,.045,true);board(4,0,3.72,1.62,3.4);board(7,2.5,2.95,.1,2);quad(V(-5.3,3.3,2.3),V(5.3,3.3,2.3),V(5.3,4,-.02),V(-5.3,4,-.02),sl);quad(V(-5.3,3.95,-.02),V(5.3,3.95,-.02),V(5.3,3.25,2.3),V(-5.3,3.25,2.3),tr,{lo:.6,hi:.6});for(const x of[-5,-1.7,1.7,5])block(.16,3.2,.16,tr,x,.02,2.1)},-9);
 far(()=>{prop('bench',-7.9,21.4,Math.PI/2);prop('trunk',-6.9,16.6,.5);prop('trolley',-6.8,25,.3)});
 // บ้านเดิมริมราง
 L(-26,()=>house({w:8.5,h:5.8,wall:wh,trim:tr,rm:sl,cols:3,rise:2.3,base:.3}),-9.2);L(-38,()=>house({w:8,h:5.6,wall:siding('#a8664e'),trim:tr,rm:sl,cols:3,roof:'front',rise:2.6,base:.3}),-9);
 far(()=>{prop('church',-3,-60,0,1.35);pool(-3,-51.5,5,.8)});fence(-7.6,-44,-7.6,-16.5);
 RR(-18,()=>house({w:9,h:5.6,wall:wh,trim:tr,rm:sl,cols:3,rise:2.4,base:.3}),18.4);RR(2,()=>house({w:9,h:5.4,wall:gr,trim:tr,rm:sl,cols:3,rise:2.2,base:.3}),18.4);RR(-8,()=>house({w:7.6,h:5.8,wall:siding('#8b9684'),trim:tr,rm:roofS(1),cols:3,roof:'front',rise:2.6,base:.3}),18.8);
 // ---------- หมู่บ้านทุกทิศ ----------
 far(()=>{
  streetX(0,-150,-88);streetX(-48,-142,-12,{gap:(x,z)=>x>-20&&z>-48});streetX(-96,-130,-14);streetX(44,-142,-13);streetX(88,-130,-10);
  streetZ(-84,-140,140,{w:false,e:false});
  streetZ(12.6,-46,125,{w:false,gap:(x,z)=>z>-26&&z<8});streetZ(54,-52,125);streetZ(96,-60,115);
  for(const z of[-34,28])at(60,0,z,Math.PI/2,()=>floor('ground',-3.5,3.5,-48,48,.008,{tint:'#a89684',edge:1.3,step:5}));
  inRow(32,56,12.5,z=>home(-15,z+1,Math.PI/2)); // ริมรางด้านหลัง
  inRow(68,120,13,z=>home(-15,z,Math.PI/2));inRow(-120,-76,13,z=>home(-16,z,Math.PI/2));
  for(let z=36;z<125;z+=16)pole(-6.6,z);for(let z=-64;z>-125;z-=17)pole(-7.4,z);
  prop('tank',9.2,46,0,.95);
  for(let k=0;k<70;k++){const a=rnd()*6.283,r=118+rnd()*55,x=Math.cos(a)*r,z=Math.sin(a)*r;if(Math.abs(x-4)>7&&!(z<-60&&x>-8&&x<130))tree(x,z,8+rnd()*6)} // แนวไม้ปิดขอบ
  for(let k=0;k<12;k++){const x=40+rnd()*75,z=-70-rnd()*70;tree(x,z,5+rnd()*3)}
  for(const[x,z]of[[-30,-32],[-52,-30],[-24,26],[-44,24],[-62,28],[-80,-28],[-34,64],[-60,66],[36,-22],[36,12],[34,40],[76,-20],[76,30],[-40,-72],[-70,-70],[30,-50],[34,70],[-24,-20]])tree(x,z,8+rnd()*4);
  for(const[x,z,r]of[[-18,31,0],[34,-14,1]])prop('outhouse',x,z,r)});
 // ไฟหลอดเอดิสันระยะใกล้ สองข้างถนนคริสตี ริมถนนฝั่งขวา และสายไฟโยงเสา
 const wm=plain('#0c0d12',{side:T.DoubleSide}),rowA=[-10,-19,-28,-37,-46,-55,-64,-73],line=(a,z)=>a.forEach((x,k)=>{pole(x,z,x>-48);if(k)wire(V(a[k-1],3.36,z),V(x,3.36,z),.28,wm,5,.012)});line(rowA,-4.05);line(rowA.map(x=>x-4),4.6);
 for(const z of[10,20])pole(-5.7,z+(z>15?4.5:-3.4),true);for(const z of[-30,-42])pole(-5.6,z,true);
 for(const[x,z,s]of[[8.4,-12,1],[8.3,9,.9],[-20.2,8.6,.8],[9,24,1]])far(()=>prop('rowan',x,z,rnd()*6,s*1.25));far(()=>{tree(-43,8,8);tree(25.5,-34,9);tree(-8.4,29,7);tree(25,-3,8)});
 // เสาโทรเลข
 const wd=photo('boards','#7d6a5c'),bl=wm;for(let z=38;z>-60;z-=12){post(.09,.14,7.2,wd,6.4,0,z,6);block(1.6,.12,.12,wd,6.4,6.5,z);if(z>-46)for(const e of[-.65,.65])wire(V(6.4+e,6.68,z),V(6.4+e,6.68,z-12),.5,bl,6,.014)}
 prop('crate',-6.3,-15.2,.2);prop('barrel',-6.3,-13.4);prop('trunk',-1.9,-10.6,.3);prop('pump',-14.5,5.6,0);
 // ---------- ฝูงชนมาชมแสงไฟ ----------
 const up={point:1};crowd([[-6.9,-6.2,up],[-6.4,-7.4],[-7.4,-8.3],[-6.5,-9.6,{kid:1}],[-6.6,-10.4],[-7.3,-11.8]],-11,-9.5);
 crowd([[-12.4,-3.1],[-13.3,-2.6,{lady:1}],[-14.2,-3.2,up],[-21.6,-3],[-22.5,-2.7],[-23.2,-3.3,{kid:1}],[-30.6,-3.1,up],[-31.6,-2.8,{lady:1}],[-34,-3.2]],-20,-9);
 crowd([[-16.2,3.5],[-17,3.9,{lady:1}],[-26.4,3.6,up],[-27.2,3.9],[-25.4,3.9,{lady:1}],[-39.2,3.4],[-40.1,3.7,{lady:1}],[-39.6,2.6,{kid:1}]],-28,-9);
 crowd([[-5.2,7.6,{lady:1}],[-5.9,8.7],[-4.9,9.4,{kid:1}],[-4.6,15.2,up],[-5.4,16],[-4,16.4,{lady:1}],[-1.5,13,{top:1}],[-2.6,12.2,{lady:1}],[-3.4,19.6],[-4.3,20.4,{lady:1}],[-2.6,20.6],[-5.2,22.2,up],[-.9,23.2,{lady:1}],[-1.8,23.8]],-7,3);
 far(()=>{for(let k=0;k<9;k++)guest(-50-rnd()*32,(rnd()<.5?-1:1)*(1+rnd()*2.4),rnd()*6);for(let k=0;k<9;k++)guest(9.4+rnd()*1.2,-26+rnd()*48,-1.6+rnd());for(let k=0;k<7;k++)guest(-5+rnd()*6,-48+rnd()*22,rnd()*6);for(let k=0;k<6;k++)guest(-5+rnd()*5,28+rnd()*14,rnd()*6)});
 far(()=>{prop('wagon',13.8,-5,.06);prop('horse2',13.7,-9.1,Math.PI+.04,1)});far(()=>prop('freightcart',-16.8,6.1,1.6,.8));
 // ---------- ของเคลื่อนไหว: รถม้าบนถนน กลุ่มคนเดินมาจากสถานี ----------
 const cart=moving(()=>{prop('wagon',0,0,0);prop('horse2',0,-4.2,Math.PI);at(0,1.05,-.6,Math.PI,()=>{guest(-.35,0,0,{top:1});guest(.35,0,0,{lady:1})},.8)});cart.position.set(11.2,0,30);
 const walkA=moving(()=>{guest(0,0,Math.PI/2*3,{top:1});guest(.2,.8,Math.PI/2*3,{lady:1});guest(1.1,.3,Math.PI/2*3,{kid:1});guest(2,-.2,Math.PI/2*3)}),walkB=moving(()=>{guest(0,0,0,{lady:1});guest(-.8,.1,0);guest(-.4,-1.2,0)});walkB.position.set(-14,0,33);
 live.push([cart,'z',-1.9,36,-70],[walkA,'x',-.95,-44,-110],[walkB,'x',0,0,0]);walkB.position.set(8.7,0,-40);live[2]=[walkB,'z',.9,-44,30];walkA.position.set(-46,0,-1.6);
 // แสงเรืองของหลอดไฟทั้งเมืองเป็นจุดชุดเดียว
 lamps('lamp',1);world.remove(world.children.find(o=>o.isPointLight)); // ดวงไกลสุดเหลือแค่แสงเรือง: ทุกเมืองกลางคืนมี 3 ดวงเท่ากัน จะได้ใช้ shader ชุดเดิม
 for(let n=0;n<6;n++)bulbs.push([-3.7+n,3.6,-7,.8]);
 if(!halo){glow(0,-50,0,.1);const g=new T.BufferGeometry();g.userData.keep=1;halo=new T.Points(g,new T.PointsMaterial({map:MAT.glow,size:3.3,transparent:true,opacity:.62,vertexColors:true,blending:T.AdditiveBlending,depthWrite:false,fog:false}))}
 halo.geometry.setAttribute('position',new T.Float32BufferAttribute(bulbs.flatMap(b=>b.slice(0,3)),3));const w0=lin('#ffb765');halo.geometry.setAttribute('color',new T.Float32BufferAttribute(bulbs.flatMap(b=>[w0.r*b[3],w0.g*b[3],w0.b*b[3]]),3));halo.geometry.computeBoundingSphere();halo.renderOrder=6;world.add(halo);
 // หิมะโปรยบาง ๆ
 if(!snow){const g=new T.BufferGeometry(),p=[];for(let k=0;k<420;k++)p.push(-24+rnd()*42,rnd()*11,-24+rnd()*46);g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.userData.keep=1;snow=new T.Points(g,new T.PointsMaterial({map:MAT.glow,color:lin('#dfe6ff'),size:.09,transparent:true,opacity:.75,depthWrite:false}));snow.frustumCulled=false}world.add(snow);
 // ควันปล่อง: ไม่กี่จุดที่เห็นชัด
 smoke(2,.8,'#8a8ca0',-52,17,-22,.32,2.6);for(const p of puffAt.filter(p=>Math.hypot(p.x,p.z)<48).slice(0,1))smoke(1,.45,'#8a8ca0',p.x,p.y,p.z,.26,1.3);
 const b=new T.PointLight(0xffffff,1.6,8,1.5);b.color.copy(lin('#ffb765'));b.position.set(-1,2.7,-4.6);world.add(b);moon(-46,60,-110,24);
 skyline('night',[{t:'',y:.14,a:.05,k:.22},{t:'t',y:.08,a:.03,k:.45},{t:'s',y:.045,a:.012,k:.62}]);newYork()},
 tick(dt,t){const p=cam.position; // เดินได้เป็นรูปตัว L: ชานชาลากับถนนคริสตี
  if(p.x<-6.3&&(p.z<-3.5||p.z>4.1)){const z=p.z<0?-3.5:4.1;if(p.x+6.3>-Math.abs(p.z-z))p.x=-6.3;else p.z=z}
  live.forEach(([o,k,v,a,b],n)=>{o.position[k]+=v*dt;if(v<0?o.position[k]<b:o.position[k]>b)o.position[k]=a;o.position.y=n?Math.abs(Math.sin(t*4.4+n))*.035:Math.sin(t*9)*.012});
  if(snow){const q=snow.geometry.attributes.position,a=q.array;for(let k=0;k<a.length;k+=3){a[k+1]-=dt*(.55+k%7*.06);a[k]+=Math.sin(t+k)*dt*.18;if(a[k+1]<0)a[k+1]+=11}q.needsUpdate=true;snow.position.set(Math.round(p.x/20)*20*.0+p.x*.0+(p.x<-14?-20:0),0,p.z>14?14:0)}}}
})();
