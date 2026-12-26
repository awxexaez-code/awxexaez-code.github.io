// การเดินทางบนรถไฟ: ตู้โดยสาร วิวนอกหน้าต่างที่ย้อนเวลา และเสียงรถไฟกับเสียงสถานี (index.html เรียกผ่าน Ride.*)
// Loaded after world.js and places/*.js. Everything is inside Ride, so no new global names. Textures and sounds: ride/, made by tools/ride.py
const Ride=(()=>{
const TX={},NAMES=['wood','panel','panel-n','plush','plush-n','carpet','ceiling','ceiling-n','leather-n','lino'],LEN=70,SEAT=6.5,SPEED=24;
let old=true,strip,streaks,steam=[],domes,dist=0,v=0,lamps=[],curtains=[],board,boardYear=0,lx=0,ly=0,said=0,loading;
const endOf=()=>i?20.5:22; // วินาทีที่เข้าอุโมงค์เวลา

// ---------- โหลดภาพ ----------
function one(f,url,srgb){return tl.loadAsync(url).then(x=>{x.wrapS=x.wrapT=T.RepeatWrapping;x.anisotropy=4;if(srgb)x.encoding=T.sRGBEncoding;TX[f]=x})}
const retry=async fn=>{for(let k=0;k<4;k++)try{return await fn()}catch(e){await new Promise(r=>setTimeout(r,1200))}};
function ready(){return loading||(loading=Promise.all([...NAMES.map(f=>retry(()=>one(f,`ride/${f}.jpg`,!/-n$/.test(f)))),...['grass','gravel','paving','cobble'].flatMap(f=>[retry(()=>pic(f+'.jpg')),retry(()=>pic(f+'-n.jpg',false))]),
 ...['day','dusk','night','haze','smoke'].map(k=>retry(()=>pic(`sky-${k}.jpg`)))]))}
const has=f=>PIC[f]&&PIC[f].t;
const ground=(n,...a)=>has(n+'.jpg')&&has(n+'-n.jpg')?floor(n,...a):plate4(a,{grass:'#5f7f3c',gravel:'#8a8279',paving:'#8d8a84',cobble:'#7a746b'}[n]);
const plate4=([x0,x1,z0,z1,y=0],col)=>quad(V(x0,y,z1),V(x1,y,z1),V(x1,y,z0),V(x0,y,z0),plain(col));

// ---------- วัสดุในตู้ ----------
function mat(k,f,m,o={}){if(MAT['ride-'+k])return MAT['ride-'+k];const{color='#fff',...rest}=o,x=MAT['ride-'+k]=new T.MeshStandardMaterial({map:TX[f]||null,color:lin(color),roughness:.6,vertexColors:true,...rest});x.userData={keep:1,m};return x}
const wood=()=>mat('wood','wood',.9,{roughness:.42}),panel=()=>mat('panel','panel',1,{normalMap:TX['panel-n']||null,roughness:.4}),
 plush=()=>mat('plush','plush',.62,{normalMap:TX['plush-n']||null,roughness:.95}),velvet=()=>mat('velvet','',.5,{color:'#6b0d17',normalMap:TX['leather-n']||null,roughness:.95}),
 brass=()=>plain('#c08e3a',{metalness:.85,roughness:.28}),steel=()=>plain('#b9bec4',{metalness:.8,roughness:.32}),
 leather=()=>mat('leather','',.4,{color:'#6d1526',normalMap:TX['leather-n']||null,roughness:.5}),cream=()=>plain('#d8d3c4',{roughness:.5}),grey=()=>plain('#a9adb0',{roughness:.55}),
 lit=(c='#ffd9a0',n=1.6)=>{const m=plain(c,{emissive:c,emissiveIntensity:n});NOCAST.add(m);return m};
function glass(){if(MAT.rideGlass)return MAT.rideGlass;const[k,g]=canvas(128,128),s=g.createLinearGradient(0,128,128,0);s.addColorStop(0,'rgba(255,255,255,.05)');s.addColorStop(.42,'rgba(255,255,255,.03)');s.addColorStop(.46,'rgba(255,255,255,.20)');s.addColorStop(.6,'rgba(255,255,255,.13)');s.addColorStop(.64,'rgba(255,255,255,.03)');s.addColorStop(1,'rgba(255,255,255,.07)');g.fillStyle=s;g.fillRect(0,0,128,128);
 const m=MAT.rideGlass=new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false,side:T.DoubleSide,fog:false});m.userData={keep:1,m:1,under:6};NOCAST.add(m);return m}

// ---------- ตัวช่วยต่อชิ้นส่วน ----------
// ผนังตามยาวตู้ มองจากด้าน s (-1 = หันหน้าเข้า -x); nu,nv = จำนวนลายที่ซ้ำ
function wall(x,z0,z1,y0,y1,s,m,nu,nv=1,o={}){const a=s<0?z0:z1,b=s<0?z1:z0;quad(V(x,y0,a),V(x,y0,b),V(x,y1,b),V(x,y1,a),m,{...(nu?{uv:[0,0,nu,0,nu,nv,0,nv]}:{}),...o})}
// ผนังขวางตู้ หันหน้าไปทาง s*z
function cross(z,x0,x1,y0,y1,s,m,nu,nv=1,o={}){const a=s>0?x0:x1,b=s>0?x1:x0;quad(V(a,y0,z),V(b,y0,z),V(b,y1,z),V(a,y1,z),m,{...(nu?{uv:[0,0,nu,0,nu,nv,0,nv]}:{}),...o})}
// เบาะ: หน้าตัดโค้งมน (ลึก,สูง) ยืดตามแกน x
function pad(w,d,h,r,m,x,y,z,ry=0){const s=new T.Shape(),D=d/2;s.moveTo(-D+r,0);s.lineTo(D-r,0);s.quadraticCurveTo(D,0,D,r);s.lineTo(D,h-r);s.quadraticCurveTo(D,h,D-r,h);s.lineTo(-D+r,h);s.quadraticCurveTo(-D,h,-D,h-r);s.lineTo(-D,r);s.quadraticCurveTo(-D,0,-D+r,0);
 const e=Math.min(.03,r*.7),g=new T.ExtrudeGeometry(s,{depth:w-e*2,bevelEnabled:true,bevelThickness:e,bevelSize:0,bevelSegments:1,curveSegments:4});g.translate(0,0,-w/2+e);g.rotateY(Math.PI/2);if(ry)g.rotateY(ry);geo(g,m,x,y,z)}
const turned=(pts,m,x,y,z,n=16)=>geo(new T.LatheGeometry(pts.map(p=>new T.Vector2(...p)),n),m,x,y,z);
const top=x=>2.2+.42*Math.cos(x/1.65*Math.PI/2);
function ceiling(m,z0,z1,tile){const P=[],N=[],U=[],I=[],n=14;for(let k=0;k<=n;k++){const x=-1.65+3.3*k/n,sl=-.42*Math.PI/3.3*Math.sin(x/1.65*Math.PI/2),l=Math.hypot(sl,1);for(const z of[z0,z1]){P.push(x,top(x),z);N.push(sl/l,-1/l,0);U.push(x/tile,z/tile)}}
 for(let k=0;k<n;k++){const a=k*2;I.push(a,a+2,a+3,a,a+3,a+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);put(g,m)}
function text(w,h,W,H,draw){const[k,g]=canvas(W,H);draw(g,W,H);const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({toneMapped:false,map:pict(k)}));world.add(m);m.userData.live=1;return[m,g]}
function net(){if(MAT.rideNet)return MAT.rideNet;const[k,g]=canvas(64,64);g.strokeStyle='#d8c08a';g.lineWidth=5;g.beginPath();g.moveTo(0,0);g.lineTo(64,64);g.moveTo(64,0);g.lineTo(0,64);g.stroke();const x=pict(k);x.wrapS=x.wrapT=T.RepeatWrapping;const m=MAT.rideNet=new T.MeshStandardMaterial({map:x,alphaTest:.4,side:T.DoubleSide,vertexColors:true});m.userData={keep:1,m:.05};return m}
const cloth=()=>drawn('rideCloth',128,128,g=>{g.fillStyle='#e9e2d0';g.fillRect(0,0,128,112);g.fillStyle='#cfc4aa';for(let x=8;x<128;x+=16){g.beginPath();g.arc(x,110,8,0,7);g.fill();g.fillStyle='#e9e2d0'}g.strokeStyle='#b7a988';g.lineWidth=2;g.strokeRect(8,8,112,88);g.font='italic 700 40px Georgia';g.textAlign='center';g.fillStyle='#8d2333';g.fillText('T T',64,66)},{roughness:.95},1);
const ticket=()=>drawn('rideTicket',256,128,g=>{g.fillStyle='#e8d6a6';g.fillRect(0,0,256,128);g.strokeStyle='#8a2a22';g.lineWidth=5;g.strokeRect(8,8,240,112);g.fillStyle='#4a1a14';g.textAlign='center';g.font='700 27px Sarabun';g.fillText('กรุงเทพ–เชียงใหม่',128,52);g.font='700 30px Sarabun';g.fillText('ตู้ 3  ที่นั่ง 12A',128,96)},{},1);
// ผ้าม่านจีบ แกว่งเบา ๆ ตามรถ
function curtain(x,z,m,y0,y1,w){const g=new T.PlaneGeometry(w,y1-y0,18,6),p=g.attributes.position;for(let k=0;k<p.count;k++){const a=p.getX(k)/w+.5,b=.5-p.getY(k)/(y1-y0),pull=1-.35*Math.sin(Math.min(1,b/.62)*Math.PI/2)+.18*Math.max(0,b-.62);p.setX(k,p.getX(k)*pull);p.setZ(k,Math.sin(a*Math.PI*9)*.022*(.6+b*.5));}g.translate(0,-(y1-y0)/2,0);g.computeVertexNormals();
 g.setAttribute('color',new T.Float32BufferAttribute(Array.from({length:p.count},(_,k)=>{const q=.62+.42*(p.getZ(k)/.05+.5);return[q,q,q]}).flat(),3));const e=mesh(g,m,x,y1,z);e.rotation.y=x>0?-Math.PI/2:Math.PI/2;e.userData.live=1;curtains.push(e)}

// ---------- ตู้โดยสาร ----------
const BAY=[3,.8,-1.4,-3.6,-5.8],WY=[.8,1.86],WZ=.64;
function shell(z0,z1){ // ผนังด้านข้าง หน้าต่าง เพดาน พื้น ใช้ร่วมกันทั้งสองแบบ
 const low=old?panel():grey(),mid=old?panel():cream(),frame=old?brass():steel(),trim=old?wood():cream();
 for(const s of[1,-1]){const x=1.65*s,f=-s;for(const c of BAY){if(c<z1)continue;
   wall(x,c-1.1,c+1.1,0,WY[0],f,low,4,1,{lo:.55,hi:.95});for(const e of[-1,1])wall(x,Math.min(c+e*WZ,c+e*1.1),Math.max(c+e*WZ,c+e*1.1),WY[0],WY[1],f,mid,1,1);
   wall(x,c-1.1,c+1.1,WY[1],2.24,f,trim,0,1,{hi:.7});block(.1,.045,2*WZ+.16,trim,x-s*.05,WY[0]-.045,c);
   for(const e of[-1,1])block(.07,WY[1]-WY[0],.045,frame,x-s*.005,WY[0],c+e*WZ);block(.07,.045,2*WZ,frame,x-s*.005,WY[1]-.045,c);block(.05,.03,2*WZ,frame,x,1.56,c);block(.04,.3,.025,frame,x,1.56,c);
   wall(x+s*.01,c-WZ,c+WZ,WY[0],WY[1],f,glass(),1,1);
   if(old&&s>0){block(.012,.34,.06,plain('#3a1d10',{roughness:.7}),x-.05,WY[0]-.3,c+.3);block(.02,.02,.09,brass(),x-.055,WY[0]-.12,c+.3)}}
  if(z0>4.1)wall(x,4.1,z0,0,2.24,f,trim)}
 const cx=old?mat('ceil','ceiling',1,{normalMap:TX['ceiling-n']||null,roughness:.85}):plain('#e4e0d4',{roughness:.7,emissive:'#6a675e'});ceiling(cx,z1,z0,old?.9:1);
 const fl=old?mat('carpet','carpet',1.1,{roughness:1}):mat('lino','lino',.7,{roughness:.55});quad(V(-1.65,0,z0),V(1.65,0,z0),V(1.65,0,z1),V(-1.65,0,z1),fl);
 for(const s of[1,-1]){block(.05,.09,z0-z1,trim,1.625*s,0,(z0+z1)/2);block(.05,.05,z0-z1,frame,1.62*s,2.2,(z0+z1)/2)}
 // ผนังหัวท้าย มีประตูกระจก
 for(const[z,s]of[[z1,1],[z0,-1]]){const dx=old?-1.15:0;cross(z,-1.65,1.65,0,2.65,s,trim);block(.86,2.05,.05,old?wood():grey(),dx,0,z+s*.03);if(old)cross(z+s*.06,dx-.36,dx+.36,.08,.95,s,panel(),1,1);cross(z+s*.062,dx-.27,dx+.27,1.05,1.85,s,plain('#26313a',{roughness:.12,metalness:.3}));block(.03,.16,.05,frame,dx+.33,.95,z+s*.08)}}
function bench(c,d,x0,x1){const w=x1-x0,x=(x0+x1)/2,z=c+d*.79,b=c+d*1.0,back=old?plush():leather(),seat=old?velvet():leather();
 pad(w-.12,.62,.2,.07,seat,x,.27,z-d*.02);block(w,.27,.5,old?wood():grey(),x,0,z+d*.03,{lo:.3,hi:.6});
 pad(w-.12,.17,old?.92:.98,.07,back,x,.44,b);
 for(const e of[x0+.05,x1-.05]){pad(.09,.6,.07,.03,old?velvet():grey(),e,.64,z);block(.06,.64,.07,old?wood():steel(),e,0,z-d*.24);block(.06,1.36,.16,old?wood():grey(),e,0,b)}
 const n=old?2:1;for(let k=0;k<n;k++){const q=x0+w*(k+.5)/n;cross(b-d*.094,q-.19,q+.19,old?.98:1.02,old?1.31:1.38,-d,old?cloth():plain('#ded9cc',{roughness:.95}),old?1:0,1)}}
function cup(c){const y=.725;const C=plain('#efe9dc',{roughness:.25});turned([[.001,.004],[.05,.006],[.062,.014],[.05,.01]],C,1.33,y,c+.14);turned([[.018,.01],[.03,.03],[.036,.062],[.033,.062],[.027,.03],[.001,.052]],C,1.33,y,c+.14);}
function express(){ // ห้องโดยสารไม้แบบอังกฤษสมัยเก่า
 const z0=4.5,z1=-6.95,W=wood(),B=brass(),D=panel(),px=-.65;shell(z0,z1);
 for(let n=0;n<=BAY.length;n++){const z=BAY[0]+1.1-n*2.2;if(n<BAY.length||1){block(2.3,2.66,.05,W,.5,0,z,{lo:.7});for(const s of[1,-1]){cross(z+s*.028,-.62,1.63,1.42,1.8,s,D,4,1);block(2.26,.05,.05,B,.5,1.38,z+s*.03)}}}
 BAY.forEach((c,n)=>{for(const s of[1,-1]){const x=px+s*.025;for(const e of[-1,1]){const a=c+e*.36,b=c+e*1.1,lo=Math.min(a,b),hi=Math.max(a,b);wall(x,lo,hi,0,.82,s,D,1.4,1,{lo:.55});if(s>0)wall(px,lo,hi,.86,1.86,s,glass(),1,1)}wall(x,c-1.1,c+1.1,1.88,2.62,s,W,0,1,{hi:.75})}
  for(const e of[-1,1]){block(.09,2,.06,W,px,0,c+e*.36);block(.07,1.06,.06,W,px,.82,c+e*1.07);block(.07,.05,.74,B,px,.82,c+e*.73)}block(.09,.05,2.2,B,px,1.86,c);block(.05,.03,.03,B,px-.06,1,c+.42);
  plate(`${9+n}A`,px-.05,2.02,c);
  for(const d of[1,-1]){bench(c,d,-.6,1.62);const zr=c+d*1.07; // ชั้นวางกระเป๋าทองเหลืองกับตาข่าย
   for(const q of[.06,.2,.36])block(2.2,.018,.018,B,.5,q==.06?1.86:1.84,zr-d*q);const a=[V(-.6,1.85,zr-d*.36),V(1.6,1.85,zr-d*.36),V(1.6,1.87,zr-d*.02),V(-.6,1.87,zr-d*.02)];quad(...(d>0?[a[1],a[0],a[3],a[2]]:a),net());
   for(const q of[-.4,.5,1.4]){block(.025,.03,.36,B,q,1.82,zr-d*.18);block(.025,.14,.02,B,q,1.72,zr-d*.03)}}
  // โต๊ะริมหน้าต่าง โคมไฟ ถ้วยชา
  pad(.46,.56,.035,.015,W,1.41,.69,c);block(.03,.69,.05,B,1.24,0,c);block(.46,.012,.575,B,1.41,.697,c);
  const y=.725,lx0=1.5,lz=c-.19;turned([[.055,0],[.05,.012],[.015,.03],[.012,.17],[.02,.18]],B,lx0,y,lz);geo(new T.CylinderGeometry(.045,.095,.12,18,1,true),lit('#ffcf8a',1.15),lx0,y+.22,lz);block(.004,.012,.004,B,lx0,y+.28,lz);
  if(n==3){cup(c);
   at(1.34,y+.004,c-.04,-1.2,()=>quad(V(-.075,0,.038),V(.075,0,.038),V(.075,0,-.038),V(-.075,0,-.038),ticket(),{uv:[0,0,1,0,1,1,0,1]}))}
  // ไฟเพดาน
  for(const x of[.5,-1.15]){turned([[.001,0],[.07,0],[.075,.015],[.03,.04],[.02,.06]],B,x,top(x)-.055,c);geo(new T.SphereGeometry(.058,14,10),lit('#ffe2b0',1.5),x,top(x)-.09,c)}
  for(const e of[-1,1])if(n==3||n==2)curtain(1.565,c+e*.56,velvetCloth(),.84,1.9,.3)});
 for(const[x,c,d,r]of[[.2,-3.6,-1,.1],[1.05,-3.6,-1,-.15],[.6,-1.4,1,.05]])prop('trunk',x,c+d*.89,r,.5,1.88);
 block(.03,.03,z0-z1-.3,B,-1.58,.98,(z0+z1)/2);
}
const velvetCloth=()=>{if(MAT.rideVC)return MAT.rideVC;const m=MAT.rideVC=new T.MeshStandardMaterial({color:lin(old?'#74101c':'#74101c'),roughness:.95,vertexColors:true,side:T.DoubleSide});m.userData={keep:1,m:1};return m};
function sleeper(){ // ตู้นอนชั้น 2 ปรับอากาศ ขบวนอุตราวิถี: ทางเดินกลาง ที่นั่งหันหน้าเข้าหากัน เตียงบนพับเก็บ
 const z0=4.5,z1=-4.78,S_=steel(),C=cream(),G_=grey();shell(z0,z1);
 for(const c of BAY){if(c<z1)continue;for(const s of[1,-1]){const a=s>0?.5:-1.62,b=s>0?1.62:-.5;for(const d of[1,-1])bench(c,d,a,b);
   pad(.5,.5,.03,.012,C,1.37*s,.7,c);block(.03,.7,.05,S_,1.16*s,0,c);
   // เตียงบนพับขึ้นเป็นแผงเอียง
   const g=new T.BoxGeometry(.9,.1,2.06);const h=g.attributes.uv;geo(g.rotateZ(s*.72),C,1.32*s,2.17,c);geo(new T.BoxGeometry(.5,.012,.1).rotateZ(s*.72),S_,1.3*s-s*.045,2.115,c);
   geo(new T.BoxGeometry(.92,.06,.05).rotateZ(s*.72),leather(),1.3*s,2.14,c+1.0);geo(new T.BoxGeometry(.92,.06,.05).rotateZ(s*.72),leather(),1.3*s,2.14,c-1.0);
   for(const d of[1,-1]){block(.035,2.3,.035,S_,.5*s,0,c+d*1.08);geo(new T.CylinderGeometry(.03,.03,.02,14),lit('#fff3d8',1.3),1.52*s,1.72,c+d*.86)}}
  block(1.0,.02,.02,S_,0,2.28,c-1.08)}
 for(const s of[1,-1])block(.09,.02,z0-z1-.4,lit('#f4f7ff',1.5),.3*s,2.56,(z0+z1)/2);
 for(const s of[1,-1])for(const c of[BAY[3],BAY[2]])curtain(s*1.565,c+.56,velvetCloth(),.84,1.9,.22),curtain(s*1.565,c-.56,velvetCloth(),.84,1.9,.22);
 cup(BAY[3]+.02);at(1.34,.735,-3.56,-1.2,()=>quad(V(-.075,0,.038),V(.075,0,.038),V(.075,0,-.038),V(-.075,0,-.038),ticket(),{uv:[0,0,1,0,1,1,0,1]}));
 const[m]=text(1.0,.2,768,154,(g,w,h)=>{led(g,w,h);g.font='700 74px Sarabun';g.fillText('กรุงเทพ–เชียงใหม่',w/2,h*.66,w-40)});m.position.set(0,2.19,z1+.07);
 const[q]=text(.62,.4,496,320,(g,w,h)=>{g.fillStyle='#8f1a2c';g.fillRect(0,0,w,h);g.fillStyle='#f3efe4';g.fillRect(0,96,w,124);g.textAlign='center';g.fillStyle='#fff';g.font='700 50px Sarabun';g.fillText('ขบวนที่ 9 อุตราวิถี',w/2,66);g.fillStyle='#1a1a1e';g.font='700 62px Sarabun';g.fillText('กรุงเทพ–เชียงใหม่',w/2,180,w-30);g.fillStyle='#fff';g.font='600 40px Sarabun';g.fillText('ตู้ 3 · ที่นั่ง 12A',w/2,284)});q.position.set(1.2,1.66,z1+.03)}
function led(g,w,h){g.fillStyle='#120806';g.fillRect(0,0,w,h);g.fillStyle='#ff8a2a';g.textAlign='center'}
// ป้ายปีเหนือหน้าต่าง: ตัวเลขวิ่งย้อนเวลา
function yearBoard(){const[m,g]=text(old?.46:.4,old?.15:.1,320,old?104:80,()=>{});board=[m,g];boardYear=0;m.position.set(old?1.6:1.58,old?1.985:1.93,BAY[3]);m.rotation.y=-Math.PI/2;setYear(S[i].y)}
function setYear(y){if(y==boardYear)return;boardYear=y;const[m,g]=board,w=g.canvas.width,h=g.canvas.height;if(old){g.fillStyle='#b98a35';g.fillRect(0,0,w,h);g.fillStyle='#e6c275';g.fillRect(0,0,w,5);[...String(y)].forEach((n,k)=>{const x=18+k*73;g.fillStyle='#17100c';g.fillRect(x,12,65,h-24);g.fillStyle='#f5e7c4';g.font='700 70px Georgia,serif';g.textAlign='center';g.fillText(n,x+32,77);g.fillStyle='rgba(0,0,0,.75)';g.fillRect(x,h/2-1,65,3)})}
 else{led(g,w,h);g.font='700 62px Sarabun';g.fillText('ค.ศ. '+y,w/2,61)}m.material.map.needsUpdate=true;place.textContent='ค.ศ. '+y}

// ---------- วิวนอกหน้าต่าง: แต่ละช่วงยาว 70 เมตร สร้างครั้งเดียวแล้วเลื่อนทั้งช่วง ----------
const trees=(n,a,b,kinds=['oak','oak','pine'],s=.9,side=0)=>{for(let k=0;k<n;k++){const q=side||(rnd()<.72?1:-1);plant(kinds[Math.floor(rnd()*kinds.length)],q*(a+rnd()*(b-a)),-34+68*(k+rnd()*.8)/n,s*(.7+rnd()*.5))}};
const hills=()=>{for(let k=0;k<4;k++)geo(new T.SphereGeometry(1,10,5,0,7,0,1.57).scale(16+rnd()*14,3+rnd()*6,17+rnd()*8),mat('hill','',1,{color:'#5c7048',roughness:1}),98+rnd()*12,-.5,-30+k*20)};
const hedge=(x,s=2.3)=>{hills();for(let z=-34;z<35;z+=5)plant('bush',x+rnd()*.5,z,s*(.8+rnd()*.4))};
const poles=(x=6.4)=>{const w=plain('#4b3a2c'),k=plain('#1c1c1e');for(const z of[-17.5,17.5]){block(.18,6.4,.18,w,x,0,z);for(const y of[5.5,6])block(1.3,.09,.09,w,x,y,z)}for(const q of[-.55,.55])for(const y of[5.62,6.12])block(.018,.018,LEN,k,x+q,y,0)};
const rails=()=>{ground('gravel',2.6,6,-35,35,.02,{tint:'#a8a098',step:3});const w=plain('#4a3a30'),r=plain('#55565a',{metalness:.8,roughness:.35});for(let z=-34.6;z<35;z+=1.4)block(2.3,.1,.24,w,4.3,.02,z);for(const x of[3.55,5.05])block(.07,.14,LEN,r,x,.1,0)};
const wallF=(n,o)=>facade('ride'+n,o),row=(n,x,f,{w=[6,9],fl=[2,3],d=8,...o}={})=>{for(let z=-35+w[1]/2,k=0;z<33;k++){const a=w[0]+rnd()*(w[1]-w[0]);if(rnd()>.24)mass(d,fl[0]+Math.floor(rnd()*(fl[1]-fl[0]+1)),a-.1,f[k%f.length],x+rnd()*n,z,o);z+=a}};
const stack=(x,z,h,r=1.2)=>{geo(new T.CylinderGeometry(r*.62,r,h,12),wallF('mill',MILL),x,h/2,z,1,1);block(r*1.7,.6,r*1.7,plain('#4a332a'),x,h-.4,z)};
const MILL={wall:'#8a4b38',cell:4,bay:3,floor:3.8,kind:'brick',lit:.3,trim:'#a58a70'},TER={wall:'#9a5a42',cell:0,bay:2.4,floor:2.9,kind:'brick',lit:.35},TOWER={wall:'#7f8c99',cell:3,bay:3,floor:3.3,kind:'glass',lit:.3,ww:.8,wh:.7},FLAT={wall:'#cfc6b6',cell:3,bay:3.2,floor:3.1,lit:.25},OCHRE={wall:'#cf9f62',cell:7,bay:2.8,floor:3.1,lit:.12},STONE={wall:'#b9ab8c',cell:1,bay:2.6,floor:4.2,kind:'stone',lit:.12},SHOP={wall:'#d8c9a2',cell:7,bay:3,floor:3.2,lit:.3};
const spire=(x,z,w,h,m)=>{mass(w,Math.round(h/4.2),w,m,x,z,{roof:'flat'});const y=Math.round(h/4.2)*4.2;geo(new T.CylinderGeometry(0,w*.62,h*.55,8),plain('#5d5a55'),x,y+h*.275,z)};
const VIEW={
 bkk(){ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});rails();const f=[wallF('tower',TOWER),wallF('flat',FLAT)],p=plain('#a9a6a0');row(5,29,[wallF('flat',FLAT)],{w:[9,14],fl:[4,8],d:12,roof:'flat'});
  far(()=>{for(let k=0;k<9;k++)mass(14+rnd()*8,14+Math.floor(rnd()*26),14+rnd()*8,f[k%2],58+rnd()*50,-32+k*8,{roof:'flat'});for(let k=0;k<4;k++)mass(16,8+Math.floor(rnd()*14),14,f[k%2],-50-rnd()*30,-26+k*17,{roof:'flat'})});
  block(7,1.1,LEN,p,14.5,8.2,0);for(const z of[-24,0,24]){block(1.5,8.2,1.8,p,14.5,0,z);block(5.5,1,2,p,14.5,7.3,z)}for(const x of[11.2,17.8])block(.2,1,LEN,p,x,9.3,0);for(const z of[-30,-13,9,28])prop('palm',9+rnd()*2,z,rnd()*6,1.1)},
 paddy(){ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});rails();poles();const w=plain('#7f9aa0',{roughness:.12,metalness:.25}),b=plain('#6d7f3a');for(let k=0;k<4;k++)for(let j=0;j<3;j++){const x=14+j*15,z=-26+k*17.4;quad(V(x-6.6,.05,z+7.8),V(x+6.6,.05,z+7.8),V(x+6.6,.05,z-7.8),V(x-6.6,.05,z-7.8),w);block(.7,.3,17,b,x+7.4,0,z)}
  for(let k=0;k<9;k++)prop('palm',(k%4?1:-1)*(10+rnd()*45),-33+k*8,rnd()*6,1+rnd()*.5);for(const[x,z]of[[34,-12],[50,20]]){for(const q of[-2,2])for(const r of[-1.6,1.6])block(.25,1.8,.25,plain('#5b4030'),x+q,0,z+r);at(x,1.8,z,.4,()=>mass(5.5,1,4.5,wallF('shop',SHOP),0,0,{rise:2.2,rm:roofing('#8a4a30',0)}))}prop('cart',11,12,.7);trees(4,40,75,['oak'],1.1)},
 mill(){ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});rails();poles();const m=wallF('mill',MILL),t=wallF('ter',TER),r=roofing('#4b4a4e',0);row(5,21,[t],{w:[5,6],fl:[2,2],d:7,rm:r,ry:0});mass(16,5,30,m,41,-14,{rise:3,rm:r});mass(14,4,22,m,40,18,{rise:3,rm:r});stack(31,2,26,1.5);far(()=>{for(let k=0;k<6;k++){mass(14,3+k%3,11,k%2?m:t,56+rnd()*25,-31+k*12,{rm:r});if(k%2)stack(50+rnd()*20,-28+k*12,22+rnd()*12,1.3)}for(let k=0;k<4;k++)mass(12,3,14,t,-24-rnd()*12,-27+k*17,{rm:r})});puff(31,26,2);puff(58,27,-16)},
 canal(){ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});rails();poles();quad(V(11,.06,35),V(17.5,.06,35),V(17.5,.06,-35),V(11,.06,-35),plain('#4f6266',{roughness:.1,metalness:.25}));for(const x of[10.7,17.8])block(.6,.25,LEN,plain('#8b8272'),x,0,0);for(const z of[-33.4,33.4]){block(11,2.1,3,wallF('stone',{...STONE,cell:0,every:99}),14.2,0,z);block(11.4,.25,3.4,plain('#9a917e'),14.2,2.1,z)}
  at(14.2,.1,-9,0,()=>{block(2.3,.8,14,plain('#3c2418'),0,0,0);block(2,.9,6,plain('#8a2f24'),0,.8,3);block(2.1,.12,6.2,plain('#33473c'),0,1.7,3)});prop('horse',19.2,-19,Math.PI,1);const t=wallF('ter',TER);mass(8,3,12,t,30,14,{rm:roofing('#5c4a44',0)});mass(7,2,9,t,33,-4,{rm:roofing('#5c4a44',0)});hedge(23);trees(6,26,70)},
 village(){ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});for(let k=0;k<7;k++)prop('rail',9,-30+k*10,Math.PI/2,1.1);prop('thatched',22,-20,-.9,1.1);prop('thatched',27,4,-1.5,1);prop('church',44,-4,-1.5,1.5);prop('hay',14,14,0,1.1);prop('cart',15,-6,2,1);prop('horse',12.5,-9,1,1);prop('windmill',40,24,-1.8,1.5);hedge(33);trees(6,17,80)},
 tuscan(){hills();ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});const f=wallF('ochre',OCHRE),r=roofing('#a5553a',1);for(let k=0;k<7;k++)prop('wall',9,-31+k*10,Math.PI/2,1);for(let k=0;k<12;k++){const x=12+(k%2)*3,z=-33+k*5.8;block(.22,1.6,.22,plain('#4a3524'),x,0,z);geo(new T.SphereGeometry(1,9,8).scale(.62,3.1,.62),mat('cyp','',1,{color:'#26401f',roughness:1,flatShading:true}),x,4.1,z)}
  far(()=>{for(let k=0;k<16;k++){const a=k*2.4,d=4+k*1.5;mass(6+rnd()*4,2+Math.floor(rnd()*3),6+rnd()*4,f,52+Math.cos(a)*d*.7,Math.sin(a)*d,{ry:rnd(),rm:r,rise:1.4})}mass(5,7,5,f,54,-3,{roof:'hip',rise:2.4,rm:r})});geo(new T.SphereGeometry(5,18,10,0,7,0,1.57),plain('#a65a3c'),50,12.4,8);mass(9,4,9,f,50,8,{roof:'none'});trees(5,20,70,['pine','oak'],.8)},
 spires(){ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});const s=wallF('stone',STONE);for(let k=0;k<7;k++)prop('picket',9,-31+k*10,Math.PI/2,1.1);mass(12,3,30,s,46,-6,{rise:4,rm:roofing('#5d5a55',0)});for(const z of[-22,10])spire(41,z,3.6,22,s);spire(60,22,6,30,s);far(()=>{for(let k=0;k<8;k++)mass(8,2,8,s,62+rnd()*20,-32+k*9,{rm:roofing('#6a4638',0)})});for(const z of[-12,6,20])prop('horse',14+rnd()*8,z,rnd()*6,1);hedge(28);trees(6,18,75)},
 prairie(){hills();ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});poles(7.2);for(let k=0;k<7;k++)prop('rail',10,-30+k*10,Math.PI/2,1.1);const b=plain('#8c2f25'),w=plain('#e6dfd0');at(36,0,6,0,()=>{block(11,5,14,b,0,0,0,{lo:.75});at(0,0,0,Math.PI/2,()=>gable(14,11,5,3.6,roofing('#4e4a48',0),b,.4,5.5));block(.1,3.4,3.2,w,-5.55,0,0)});geo(new T.CylinderGeometry(1.7,1.7,9,16),plain('#9a9c9c'),28,4.5,16);geo(new T.SphereGeometry(1.7,16,8,0,7,0,1.57),plain('#8b8d8d'),28,9,16);prop('hay',17,-10,0,1.2);prop('hay',22,-17,1,1);prop('cart',14,2,1.2,1);trees(6,30,85,['oak'],1)},
 town(){ground('grass',-110,110,-35,35,0,{step:8,tint:'#9fb072'});rails();poles();const f=wallF('shop',SHOP);row(6,24,[f,wallF('flat',FLAT)],{w:[7,9],fl:[2,3],d:10,roof:'flat'});far(()=>{for(let k=0;k<8;k++)mass(12,3+Math.floor(rnd()*5),10,wallF('flat',FLAT),42+rnd()*40,-32+k*9,{roof:'flat'})});for(const z of[-28,-6,17])prop('palm',10.5,z,rnd()*6,1.1);trees(4,30,60)},
 doi(){VIEW.paddy();far(()=>{for(let k=0;k<5;k++)geo(new T.SphereGeometry(1,11,7,0,7,0,1.57).scale(24+rnd()*12,15+rnd()*17,24+rnd()*8),mat('doi','',1,{color:'#4d6a4c',roughness:1,flatShading:true}),100+rnd()*14,-1,-34+k*17)});
  at(27,0,-2,0,()=>{const g=plain('#d9ab3e',{metalness:.65,roughness:.3}),w=plain('#ece6d8');block(7,.8,7,w,0,0,0);block(5.4,.8,5.4,w,0,.8,0);geo(new T.LatheGeometry([[2.3,0],[2.2,1],[1.5,1.6],[1.6,2.4],[1,3.6],[.35,4.6],[.3,6],[.02,9]].map(p=>new T.Vector2(...p)),14),g,0,1.6,0)})}};
const LIST=[0,['bkk','paddy','mill','village','tuscan'],['tuscan','village','spires','village','spires'],['spires','village','canal','mill','mill'],['mill','canal','village','canal','village'],['village','canal','mill','mill','mill'],['mill','canal','prairie','prairie','prairie'],['prairie','town','paddy','town','doi']];
const TIME=[0,['day','dusk','night','day','night'],['night','day','dusk','day'],['day','night','haze','smoke'],['smoke','dusk','day'],['day','dusk','night','smoke'],['smoke','day','dusk','night'],['night','day','dusk','day','dusk']];
let puffAt=[];const puff=(x,y,z)=>puffAt.push([x,y,z]);
function outside(){seed=900+next*31;strip=new T.Group();world.add(strip);const names=LIST[next].concat(LIST[next][4]);names.unshift(names[0]);
 names.forEach((n,k)=>{const before=new Set(world.children),z=(1-k)*LEN-3.6;puffAt=[];at(0,-1.1,z,0,()=>{VIEW[n]();if(k==1)platform()});flush();for(const m of[...world.children])if(!before.has(m)){m.castShadow=false;m.receiveShadow=false;m.geometry.computeBoundingSphere();strip.add(m)}
  for(const[x,y,q]of puffAt)for(let j=0;j<4;j++){const m=sprite('#9b948c',.5);m.position.set(x+j*1.6,y-1.1+j*2.6,z+q+j*2.2);m.scale.setScalar(4+j*2.6);strip.add(m)}});}
function sprite(c,o){if(!MAT.puff){smoke(1,1,'#fff',0,-50,0);const p=puffs.pop();world.remove(p[0]);p[0].material.dispose()}const m=new T.Sprite(new T.SpriteMaterial({map:MAT.puff,color:lin(c),transparent:true,depthWrite:false,opacity:o,rotation:rnd()*6}));m.material.userData.map=1;m.renderOrder=4;return m}
function platform(){const y=.95,p=plain('#57585c'),r=roofing('#4c5054',0);ground('paving',2.05,8.5,-26,26,y,{step:3});block(.15,y,52,plain('#8d877c'),2.12,0,0);block(.35,.02,52,plain('#d8a92c'),2.4,y,0);for(let z=-24;z<=24;z+=8){block(.2,3.6,.2,p,5.4,y,z);block(4.6,.14,.14,p,5.4,y+3.5,z)}quad(V(3,y+3.75,26),V(8.2,y+3.75,26),V(8.2,y+4.1,-26),V(3,y+4.1,-26),r);quad(V(8.2,y+3.7,26),V(3,y+3.7,26),V(3,y+3.7,-26),V(8.2,y+3.7,-26),p,{lo:.6,hi:.6});
 for(const z of[-14,-1,12]){prop('bench',6.3,z,-Math.PI/2,1,y);prop('lamp',4.2,z+4,0,1,y)}prop('trolley',4.6,-6,.4,1,y);prop('trunk',5.2,2.5,.3,1,y);
 const s=drawn('rideSign'+i,512,128,g=>{g.fillStyle='#14324a';g.fillRect(0,0,512,128);g.strokeStyle='#e8d9a8';g.lineWidth=8;g.strokeRect(6,6,500,116);g.fillStyle='#fff';g.font=i==7?'700 58px Charm':'700 58px "Dancing Script"';g.textAlign='center';g.fillText(S[i].p,256,82,470)},{},1);wall(5.2,-3.6,.2,y+2.2,y+3.1,-1,s,1,1);
 mass(5,1,52,S[i].y>2000?wallF('shop',SHOP):wallF('ter',TER),11.2,0,{y,roof:'flat'})}

// ---------- แสงและท้องฟ้าหมุนผ่านวันคืน ----------
const CAB={day:[1.0,1.7,[7,7,1.5],.25],dusk:[.75,1.8,[9,3.4,-2],.8],night:[.42,.5,[7,8,-1],1.35],haze:[.85,1.25,[8,5.5,2],.4],smoke:[.8,.8,[7,6,0],.7]};
const skyPic=k=>(PIC[`sky-${k}.jpg`]||{}).t||PIC[`sky-${PLACE[i].sky}.jpg`].t;
function sky2(){domes=[0,1].map(k=>{const m=dome(PLACE[i].sky);m.material.userData={map:1};m.material.transparent=!!k;m.renderOrder=k?3:2;m.material.opacity=1-k;world.add(m);return m});scene.background=null;scene.fog=new T.Fog('#fff',35,125)}
const ca=new T.Color(),cb=new T.Color(),blueC=new T.Color('#0a4fd0');
function daylight(p,blue){const L=TIME[next],q=Math.max(0,Math.min(.9999,p))*(L.length-1),k=Math.floor(q),f0=q-k,f=f0*f0*(3-2*f0),A=L[k],B=L[k+1],a=SKY[A],b=SKY[B],m=CAB[A],n=CAB[B],mix=(x,y)=>x+(y-x)*f;
 domes[0].material.map=skyPic(A);domes[1].material.map=skyPic(B);domes[1].material.opacity=f;domes.forEach(d=>{d.material.color.setRGB(1-.75*blue,1-.45*blue,1);d.rotation.y=-1.449+p*1.6});
 scene.fog.color.copy(ca.set(a.f).lerp(cb.set(b.f),f)).lerp(blueC,blue*.8);hemi.color.copy(ca.copy(lin(a.h)).lerp(lin(b.h),f)).lerp(cb.set('#3f8dff'),blue*.7);hemi.groundColor.copy(lin('#7a6250'));hemi.intensity=mix(m[0],n[0])*(1+.5*blue);
 sun.color.copy(ca.copy(lin(a.s[0])).lerp(lin(b.s[0]),f)).lerp(cb.set('#5fb0ff'),blue);sun.intensity=mix(m[1],n[1])*(1-.4*blue);sun.position.set(mix(m[2][0],n[2][0]),mix(m[2][1],n[2][1]),mix(m[2][2],n[2][2])-3.6+Math.cos(q*Math.PI)*2.5);const g=mix(m[3],n[3]);lamps.forEach(l=>l.intensity=l.userData.k*g)}

// ---------- เริ่มและเล่นฉาก ----------
function cabin(){reset();old=next!=7;dist=v=0;lamps=[];curtains=[];steam=[];said=-1;lx=ly=0;R.toneMappingExposure=1.05;seed=5;
 outside();old?express():sleeper();flush();sky2();sun.target.position.set(0,0,-3.6);sun.target.updateMatrixWorld();
 for(const[x,y,z,k,d]of old?[[1.25,1.25,-3.72,.75,3.2],[.5,2.2,-3.6,.6,5],[-1.15,2.2,.8,.7,6]]:[[0,2.3,-3.2,.75,6],[0,2.3,1,.6,6],[0,2.3,5,.3,3]]){const l=new T.PointLight(0xffffff,k,d,1.4);l.color.copy(lin(old?'#ffb765':'#eef2ff'));l.position.set(x,y,z);l.userData.k=k;world.add(l);lamps.push(l)}
 // เพื่อนร่วมทาง
 const by=old||!S[7].by.every(m=>G[m]&&G[m].g)?S[i].by:S[7].by;for(const[n,x,z,d]of old?[[0,.02,-4.35,1],[1,.9,.02,1]]:[[0,-1.05,-4.35,1],[1,-1.05,-.62,-1]]){const h=person(by[n],x,z);h.position.y=-.06;h.rotation.y=d>0?0:Math.PI;h.userData.sit=1}
 if(old)for(let k=0;k<6;k++){const m=sprite('#f3f3f3',0);m.userData.o=k/6;world.add(m);steam.push(m)}
 {const P=[],n=70;for(let k=0;k<n;k++){const x=3+rnd()*26,y=-1+rnd()*12,z=-60+rnd()*90,l=5+rnd()*16,h=.02+rnd()*.07*(x/8);P.push(x,y,z,x,y,z+l,x,y+h,z+l,x,y,z,x,y+h,z+l,x,y+h,z)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));streaks=new T.Mesh(g,new T.MeshBasicMaterial({color:lin('#58b8ff'),transparent:true,opacity:0,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,fog:false,toneMapped:false}));streaks.frustumCulled=false;streaks.renderOrder=5;world.add(streaks)}
 yearBoard();daylight(0,0);gleam();Sound.depart()}
// เงาสะท้อนบนไม้ขัดเงา ทองเหลือง และน้ำ: อ่อนกว่ากลางแจ้ง
function gleam(){const n=has('sky-day.jpg')?'day':PLACE[i].sky,e=env(n,SKY[n].g);world.traverse(o=>{const m=o.material;if(!m||!m.isMeshStandardMaterial)return;const y=m.metalness>.2||m.roughness<.5;m.envMap=y?e:null;m.envMapIntensity=m.metalness>.5?.75:m.metalness>.2?.8:.16})}
const ease=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q)};
function tick(u,dt,k){const go=ease(u/4.6),turn=ease((u-4.1)/1.3),down=ease((u-5.2)/1.3),end=endOf(),blue=ease((u-end+4.2)/4),pan=ease((u-SEAT-.2)/2.2),sx=old?.5:.66,cz=BAY[3];
 v=SPEED*ease((u-5.6)/6.5)*(1+blue*.8);dist+=v*dt;const r=v/SPEED,b=(dist%12.5)/12.5,jolt=(Math.exp(-b*22)+Math.exp(-Math.abs(b-.16)*24)*.7)*r;
 const seatZ=cz+.62,side=turn*(sx+1.15);
 cam.position.set(-1.15+side+Math.sin(u*1.7)*.006*r,1.62+(u<4.6?Math.sin(u*8.5)*.03:0)-down*.42+Math.sin(u*11)*.0025*r-jolt*.007,3.7+(cz-3.7)*go+(seatZ-cz)*down);
 const yaw=u<4.1?-.35*Math.sin(Math.min(1,u/4.1)*Math.PI*2)**2:-1.5*turn+down*(1.5-.42)-pan*(old?.70:.62);
 cam.rotation.set((-.05-.05*Math.sin(Math.min(1,u/4.6)*Math.PI))*(1-down)+.01*down+ly,yaw+lx+Math.sin(u*.5)*.015*down,Math.sin(u*1.7)*.004*r);
 const p=(u-9)/(end-10);daylight(ease(p*1.02),blue);strip.position.z=dist;strip.children.forEach(m=>{const s=m.geometry&&m.geometry.boundingSphere;if(s)m.visible=Math.abs(s.center.z+dist)<150});
 setYear(Math.round(S[i].y+(S[next].y-S[i].y)*Math.max(0,Math.min(1,p*.3))));
 curtains.forEach((m,n)=>{m.rotation.x=0;m.rotation.z=Math.sin(u*2.1+n)*.018*r+jolt*.01});
 steam.forEach(m=>{const q=((m.userData.o+=dt*(.1+.42*r))%1);m.position.set(2.7+q*2.2,1.7+Math.sin(q*3)*.5+m.userData.o%.4,-15+q*26);m.scale.setScalar(1.6+q*3.4);m.material.opacity=.34*Math.min(1,u/3)*Math.sin(q*Math.PI)*(1-blue)});
 streaks.material.opacity=blue*.85;streaks.position.z=(streaks.position.z+dt*(40+90*blue))%30;Sound.ride(u,dt,r,blue);
 if(said<0)said=i?2:0;
 if(said==0){said=1;say('คุณ (ในใจ)','ตู้ 3 ที่นั่ง 12A… อยู่ตรงไหนนะ',[],'you-2')}
 if(said==1&&u>4.9){said=2;say('คุณ (ในใจ)','เจอแล้ว! ที่นั่งริมหน้าต่าง',[],'you-3')}
 if(said==2&&u>8){said=3;if(!i)close();whistle()}
 if(said==3&&u>end-4.6){said=4;if(!i)say('คุณ (ในใจ)','รถไฟออกแล้ว… เดี๋ยวนะ แสงสีฟ้านั่นอะไร!',[],'you-4')}
 return u>end}
// ปัดจอหันมองรอบตู้ได้เมื่อนั่งแล้ว
c.addEventListener('pointermove',e=>{if(mode!='cab'||!e.buttons)return;lx=Math.max(-1.3,Math.min(2.6,lx-(e.movementX||0)*.006));ly=Math.max(-.6,Math.min(.5,ly-(e.movementY||0)*.004))});

// ---------- เสียง ----------
const Sound=(()=>{const FILES=['rumble','horn','door','birds','crickets','whistle','chuff','steam','bell','crowd'],LOOP={rumble:1,birds:1,crickets:1,steam:1,crowd:1},raw={},buf={},on={};let out,beat=0,n=0,last,started;
 const get=f=>raw[f]||(raw[f]=retry(()=>fetch(`ride/${f}.mp3`).then(r=>{if(!r.ok)throw 0;return r.arrayBuffer()})));
 function start(){if(!ac||started)return;started=1;out=ac.createGain();const k=ac.createDynamicsCompressor();out.connect(k).connect(ac.destination);
  // iPhone ในโหมดเงียบจะปิดเสียง Web Audio ถ้าไม่บอกว่าเป็นการเล่นสื่อ
  try{if(navigator.audioSession)navigator.audioSession.type='playback'}catch(e){}
  document.addEventListener('visibilitychange',()=>{document.hidden?ac.suspend():ac.resume()});
  for(const f of FILES)get(f).then(a=>a&&new Promise((ok,no)=>ac.decodeAudioData(a,ok,no)).then(b=>{const d=b.getChannelData(0);let s=0,c=0,m=0;for(let q=0;q<d.length;q+=7){const x=d[q]*d[q];s+=x;c++;if(x>m)m=x}buf[f]={b,g:Math.min(LOOP[f]?.12/Math.sqrt(s/c):9,.95/Math.sqrt(m))};if(on[f])bed(f,on[f].want)})).catch(()=>{});
  setInterval(()=>{const g=mute?0:voiced?.42:1;if(g!=last){last=g;out.gain.setTargetAtTime(g,ac.currentTime,.12)}},120)}
 function shot(f,vol=1,{rate=1,off=0,dur,delay=0}={}){if(!ac||!started||!buf[f]||mute)return;const s=ac.createBufferSource(),g=ac.createGain();s.buffer=buf[f].b;s.playbackRate.value=rate;g.gain.value=vol*buf[f].g;s.connect(g).connect(out);dur?s.start(ac.currentTime+delay,off,dur):s.start(ac.currentTime+delay,off)}
 function bed(f,vol,t=.5){const e=on[f]=on[f]||{want:0};e.want=vol;if(!started||!buf[f])return;if(!e.s){if(!vol)return;e.s=ac.createBufferSource();e.g=ac.createGain();e.l=ac.createBiquadFilter();e.l.frequency.value=16000;e.s.buffer=buf[f].b;e.s.loop=true;e.s.loopStart=.25;e.s.loopEnd=buf[f].b.duration-.3;e.g.gain.value=0;e.s.connect(e.l).connect(e.g).connect(out);e.s.start(0,.25)}
  e.g.gain.setTargetAtTime(vol*buf[f].g,ac.currentTime,t);clearTimeout(e.off);if(!vol)e.off=setTimeout(()=>{if(e.want||!e.s)return;e.s.stop();e.s=null},t*6000)}
 const muffle=(f,hz)=>{const e=on[f];if(e&&e.l)e.l.frequency.setTargetAtTime(hz,ac.currentTime,.3)};
 const only=(o,t)=>{for(const f in LOOP)bed(f,o[f]||0,t)};
 // เสียงแวดล้อมของแต่ละสถานี
 const AIR=[{crowd:.75,steam:.4},{crickets:.6,crowd:.2},{birds:.8,crowd:.12},{crowd:.4,steam:.3},{crowd:.7,steam:.6,birds:.25},{crowd:.55,steam:.4},{crickets:.6,crowd:.18},{crowd:.8,birds:.15}];
 return{start,
  arrive(n){start();only(AIR[n],.8);for(const f in LOOP)muffle(f,16000);if(n==0)shot('bell',.35,{delay:1.2});if(n==0||n==4||n==7)shot('door',.25,{delay:.3})},
  depart(){start();n=beat=0;only({crowd:.5,steam:old?.35:0,rumble:.02},.4);muffle('crowd',900);muffle('steam',1500);muffle('rumble',500);shot('door',.5,{delay:i?.1:.5});shot('bell',.4,{delay:i?.4:4.6})},
  ride(u,dt,r,blue){if(!started)return;if((beat-=dt)<0){beat=.25;bed('rumble',.02+1.05*Math.min(1,r)*(1-blue*.4),.3);muffle('rumble',500+5200*Math.min(1,r));bed('crowd',.5*Math.max(0,1-r*4),.4);bed('steam',(old?.35:0)*Math.max(0,1-r*3),.4)}
   if(old&&u>5.6){n+=dt*(1.3+5.2*Math.min(1,r));if(n>=1){n-=1;Sound.c=(Sound.c||0)+1;shot('chuff',.55*(1-.45*Math.min(1,r))*(1-blue),{off:Sound.c%4*.6+.02,dur:.55,rate:.95+.12*Math.min(1,r)})}}},
  enter(){only({rumble:.25},.6);muffle('rumble',700)},
  // true = มีเสียงหวูดจริงแล้ว ไม่ต้องใช้เสียงสังเคราะห์เดิม
  whistle(){const f=(mode=='cab'?next:i)==7?'horn':'whistle';if(!started||!buf[f])return false;shot(f,.5);return true},get}})();
for(const f of['rumble','whistle','chuff','crowd','steam','door','bell'])Sound.get(f);ready();
return{ready,cabin,tick,arrive:n=>Sound.arrive(n),enter:()=>Sound.enter(),whistle:()=>Sound.whistle(),unlock:()=>Sound.start()}})();
