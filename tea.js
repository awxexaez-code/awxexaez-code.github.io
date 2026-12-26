// ร้านชาไทยของป้า: มีทุกสถานี จุดเดิมเสมอ (ซ้ายมือของจุดที่ลงรถไฟ) ซื้อได้ยุคละ 1 แก้ว ดื่มแล้ววิ่งเร็วขึ้น
// Everything is under Tea. index.html calls near() and talk(); Play calls place(), tick(), boost(). Loaded before play.js.
// Voice ids are tea-<key of SAY>. A line stays silent until voice/lips.json has its id (run tools/lipsync.py after adding the clip).
const Tea=(()=>{
const NAME='ป้าชาไทย',AT=[-4.1,1.3],RY=Math.PI/2-.25,SIPS=26; // ตำแหน่งร้าน ทิศที่หันหน้า และวินาทีที่ดื่มหมดแก้ว
const SAY={hi:'เอาอะไรดีจ๊ะหนุ่ม',give:'ได้แล้วจ้ะ ชาไทยเย็น ๆ หนึ่งแก้ว หวานกำลังดีเลย',more:'แก้วเดียวพอนะจ๊ะ ดื่มเยอะเดี๋ยวคืนนี้นอนไม่หลับ',all:'ครบแปดแก้วแล้ว ป้าบอกความลับให้นะ ป้าก็นั่งรถไฟขบวนเดียวกับหนุ่มนั่นแหละจ้ะ',
0:'เดินทางไกลใช่ไหมจ๊ะ ดื่มให้ชื่นใจก่อนขึ้นรถนะ ป้าว่าเดี๋ยวเราได้เจอกันอีกแน่',1:'อ้าว เจอกันอีกแล้ว ยุคนี้คนยุโรปเพิ่งเริ่มรู้จักใบชา แต่ชาไทยใส่นมเย็น ๆ มีร้านป้าร้านเดียวจ้ะ',2:'ถือแก้วดี ๆ นะจ๊ะ คุณนิวตันเขาบอกว่าของทุกอย่างตกลงพื้นหมด ชาของป้าก็ไม่เว้น',3:'ไอน้ำจากกาของป้าดันฝาดังกุกกักทุกวัน คุณวัตต์เขาเอาไอน้ำไปหมุนเครื่องจักรโน่น เก่งจริง ๆ',
4:'มีรถไฟแล้วดีจริง ๆ ต่อไปใบชาของป้าก็เดินทางได้ไกลขึ้น เร็วขึ้นด้วยจ้ะ',5:'เด็ก ๆ แถวนี้ทำงานเหนื่อยเหลือเกิน เดี๋ยวป้าเก็บไว้ให้หนูแมรี่แก้วหนึ่งด้วยนะจ๊ะ',6:'มีหลอดไฟแล้ว ป้าขายได้ถึงดึกเลย แต่คนงานก็ต้องทำงานดึกขึ้นเหมือนกันนะจ๊ะ',7:'กลับมาแล้วเหรอจ๊ะ แก้วนี้ป้าเลี้ยงเอง ขอบใจนะที่แวะมาหาป้า'};
const cups=new Set();let aunt,shop,board,hand,tea,left=0,told=false;
const fx=Math.sin(RY),fz=Math.cos(RY),spot=[AT[0]+fx*1.1,AT[1]+fz*1.1];
// รวมรูปทรงหลายสีเป็นชิ้นเดียว วาดครั้งเดียวจบ
function kit(){const P=[],N=[],C=[],U=[],e=new T.Euler(),m=new T.Matrix4(),q=new T.Quaternion(),one=new T.Vector3(1,1,1);return{
 add(g,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,uv){m.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),one);g.applyMatrix4(m);const n=g.toNonIndexed(),k=lin(col),c=n.attributes.position.count;P.push(...n.attributes.position.array);N.push(...n.attributes.normal.array);
  for(let j=0;j<c;j++){C.push(k.r,k.g,k.b);if(uv)uv.length==2?U.push(...uv):U.push(uv[0]+n.attributes.uv.getX(j)*uv[2],uv[1]+n.attributes.uv.getY(j)*uv[3]);else U.push(0,0)}g.dispose();n.dispose()},
 mesh(mat){const g=new T.BufferGeometry();for(const[k,a,n]of[['position',P,3],['normal',N,3],['color',C,3],['uv',U,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,n));g.userData.keep=1;const o=new T.Mesh(g,mat);o.userData.live=1;return o}}}
const bx=(w,h,d)=>new T.BoxGeometry(w,h,d),cy=(a,b,h,n=14,open)=>new T.CylinderGeometry(a,b,h,n,1,open),sp=(r,a=14,b=10)=>new T.SphereGeometry(r,a,b),to=(r,t,n=22,arc)=>new T.TorusGeometry(r,t,6,n,arc);
function glassOf(k,x,y,z,s=1){k.add(cy(.036*s,.027*s,.1*s,12),'#d9772b',x,y+.05*s,z);k.add(cy(.038*s,.036*s,.022*s,12),'#f3d2a4',x,y+.111*s,z);k.add(cy(.004*s,.004*s,.15*s,6),'#c5302c',x+.008*s,y+.14*s,z,0,0,-.18)}
function build(){const mat=new T.MeshStandardMaterial({vertexColors:true,roughness:.6}),k=kit(),W='#7a4526',D='#55301b';mat.userData.keep=1;
 // ตัวรถเข็น
 k.add(bx(1.84,.58,.66),W,0,.58,0);k.add(bx(2.06,.05,.82),'#8b9296',0,.9,0);k.add(bx(1.9,.05,.7),D,0,.29,0);for(const x of[-.93,.93])k.add(bx(.05,.6,.7),D,x,.58,0);
 for(const x of[-1,1]){k.add(to(.29,.028),'#2b2320',x,.31,0,0,Math.PI/2);for(let n=0;n<4;n++)k.add(cy(.012,.012,.56,5),'#8f8a80',x,.31,0,n*.785);k.add(cy(.05,.05,.07,8),'#c9973f',x,.31,0,0,0,Math.PI/2)}
 // เสาและผ้าใบลายส้มขาว
 for(const x of[-.95,.95])for(const z of[-.34,.34])k.add(cy(.022,.022,1.42,8),'#e9dfc9',x,1.62,z);
 for(let n=0;n<10;n++){const x=-1.035+n*.23,c=n%2?'#fff2dc':'#e07a22';k.add(bx(.23,.025,1.22),c,x,2.38,.06,.2);k.add(cy(.115,.115,.02,12),c,x,2.22,.665,Math.PI/2)}
 // บนโต๊ะ: โหลใบชา กาน้ำ ถุงชง ถังน้ำแข็ง นมข้น แก้วที่ชงแล้ว
 for(const[x,c]of[[-.9,'#a8481c'],[-.72,'#c25d22']]){k.add(cy(.075,.075,.2,14),c,x,1.03,-.2);k.add(cy(.08,.08,.03,14),'#d9b45a',x,1.145,-.2)}
 k.add(sp(.125),'#d6a23f',.76,1.04,-.1);k.add(cy(.1,.12,.05),'#b8862c',.76,.95,-.1);k.add(cy(.018,.032,.18,8),'#d6a23f',.61,1.08,-.1,0,0,.8);k.add(to(.09,.011,16,Math.PI),'#4a2a18',.76,1.12,-.1);k.add(sp(.022,8,6),'#4a2a18',.76,1.175,-.1);
 k.add(cy(.012,.012,.62,6),'#8f8a80',.46,1.23,-.24);k.add(to(.07,.008,16),'#8f8a80',.46,1.5,-.16,Math.PI/2);k.add(cy(.068,.018,.24,12,true),'#b5642c',.46,1.38,-.16);k.add(cy(.07,.06,.12,12),'#c3c8cb',.46,.985,-.16);
 k.add(cy(.11,.09,.17,14),'#5f8fae',-.48,1.01,-.16);for(let n=0;n<7;n++)k.add(bx(.05,.05,.05),'#e6f4fb',-.48+Math.cos(n*2.4)*.055,1.1+n%2*.02,-.16+Math.sin(n*2.4)*.055,n,n*2);
 for(let n=0;n<3;n++){k.add(cy(.035,.035,.085,12),n==1?'#f4efe2':'#3667a6',-.9+n*.08,.968,.1);k.add(cy(.0355,.0355,.02,12),'#d8dde0',-.9+n*.08,1.0,.1)}
 k.add(bx(.44,.015,.2),D,.66,.935,.2);for(let n=0;n<4;n++)glassOf(k,.5+n*.105,.94,.2);
 shop=k.mesh(mat);shop.castShadow=shop.receiveShadow=true;
 // ป้ายร้าน (ครึ่งบน) และป้ายราคา (ครึ่งล่าง) อยู่ในภาพเดียวกัน
 const[p,g]=canvas(1024,512);g.fillStyle='#8f2f12';g.fillRect(0,0,1024,256);g.strokeStyle='#ffd88a';g.lineWidth=12;g.strokeRect(14,14,996,228);g.textAlign='center';g.textBaseline='middle';g.fillStyle='#ffe9bd';g.font='700 118px Charm';g.fillText('ชาไทยป้า',512,150);
 g.fillStyle='#f6e3bd';g.fillRect(0,256,1024,256);g.fillStyle='#7c2d12';g.font='700 84px Sarabun';g.fillText('ชาไทยเย็น แก้วละ 25 บาท',512,340);g.fillStyle='#b4521c';g.font='700 62px Sarabun';g.fillText('อร่อยทุกยุค ทุกมิติ',512,446);g.fillStyle='#ffdf94';g.fillRect(0,0,8,8);
 const bm=new T.MeshBasicMaterial({map:pict(p),toneMapped:false});bm.userData.keep=1;const b=kit();b.add(new T.PlaneGeometry(1.36,.34),'#fff',0,2.62,.42,0,0,0,[0,.5,1,.5]);b.add(new T.PlaneGeometry(1.6,.4),'#fff',0,.6,.336,0,0,0,[0,0,1,.5]);for(let n=0;n<7;n++)b.add(sp(.035,8,6),'#fff',-.9+n*.3,2.13,.6,0,0,0,[.004,.995]);
 board=b.mesh(bm);
 // แก้วในมือ: แก้วใส ชา น้ำแข็ง หลอด
 const h=kit();h.add(cy(.0355,.0355,.018,18),'#f7dcb4',0,.121,0);h.add(cy(.0355,.034,.03,18),'#eeb271',0,.098,0);h.add(cy(.034,.027,.08,18),'#d86f22',0,.043,0);for(let n=0;n<4;n++)h.add(bx(.02,.02,.02),'#fff3df',Math.cos(n*1.7)*.016,.13,Math.sin(n*1.7)*.016,n,n);
 const hm=new T.MeshStandardMaterial({vertexColors:true,roughness:.35,emissive:lin('#d86f22'),emissiveIntensity:.12});hm.userData.keep=1;tea=h.mesh(hm);
 const s=kit();s.add(cy(.0045,.0045,.21,8),'#c5302c',.012,.118,0,0,0,-.16);const straw=s.mesh(hm),gg=cy(.041,.031,.15,20,true);gg.translate(0,.073,0);gg.userData.keep=1;const gm=new T.MeshStandardMaterial({color:lin('#eaf6fb'),transparent:true,opacity:.24,roughness:.05,side:T.DoubleSide,depthWrite:false});gm.userData.keep=1;const glass=new T.Mesh(gg,gm);
 hand=new T.Group();hand.add(tea,straw,glass);hand.visible=false;cam.add(hand);shop.frustumCulled=board.frustumCulled=true}
// วางร้านหลังสร้างเมืองเสร็จ
function place(){if(!shop)build();shop.position.set(AT[0],0,AT[1]);shop.rotation.y=board.rotation.y=RY;board.position.copy(shop.position);world.add(shop,board);
 aunt=person('aunt',AT[0]-fx*.74,AT[1]-fz*.74);aunt.rotation.y=RY;aunt.traverse(o=>{if(o.isMesh)o.castShadow=false});
 const sx=fz*.62,sz=-fx*.62;SOLID.push([AT[0],AT[1],1.15],[AT[0]+sx,AT[1]+sz,.85],[AT[0]-sx,AT[1]-sz,.85],[AT[0]-fx*.7,AT[1]-fz*.7,.8]);left=Math.min(left,.01)}
const near=()=>!!aunt&&Math.hypot(cam.position.x-spot[0],cam.position.z-spot[1])<1.75;
const line=(k,b)=>say(NAME,SAY[k],b,LIPS['tea-'+k]?'tea-'+k:''),leave=()=>{who=null;face=false;close();if(cups.has(i)&&left>1)sip()};
function sip(){noise(.5,.16,1500);setTimeout(()=>noise(.35,.12,2100),420)}
function clink(){[2300,2900,2500].forEach((f,n)=>setTimeout(()=>tone(f,f*.98,.16,'sine',.05),n*110))}
function talk(){who={g:aunt,n:NAME,x:fx,z:fz};face=true;use.hidden=joy.hidden=true;jx=jy=0;
 if(cups.has(i))return line('more',[['ไปต่อ',leave]]);line('hi',[['ซื้อชาไทย 1 แก้ว',buy],['ไว้ก่อนนะ',leave]])}
function buy(){cups.add(i);Play.save();noise(1.1,.2,900);setTimeout(clink,700);left=SIPS;hand.visible=true;
 line('give',[['ขอบคุณ',()=>line(i,[['ไปต่อ',()=>{if(cups.size==8&&!told){told=true;[523,659,784,1046].forEach((f,n)=>setTimeout(()=>tone(f,f,.6,'sine',.1),n*110));return line('all',[['จริงเหรอ!',leave]])}leave()}]])]])}
// แก้วในมือ: ยกขึ้นมา แล้วยกดูดเป็นระยะจนหมด
function tick(dt,on){if(!hand)return;hand.visible=left>0&&(mode=='walk');if(left<=0)return;const was=left;if(on)left-=dt;const u=SIPS-left,p=u%6.5,up=u>1&&p>4.6?Math.sin((p-4.6)/1.9*Math.PI):0,nar=cam.aspect<.8,k=Math.min(1,u*2.2+(face?.75:0)),bob=on&&Math.hypot(jx,jy)>.1?Math.sin(t*.25)*.006:0;
 hand.position.set((nar?.085:.2)*(1-up*.75),-.3+k*.1+up*.075+bob-(left<.6?(.6-left)*.4:0),-.42);hand.rotation.set(up*.35,0,-.06+up*.1);const lv=Math.max(.06,left/SIPS);tea.scale.set(.86+.14*lv,lv,.86+.14*lv);
 if(on&&Math.floor((was+1.9)/6.5)!=Math.floor((left+1.9)/6.5))sip();if(left<=0){hand.visible=false;noise(.25,.2,1800)}}
return{NAME,SAY,cups,spot,place,near,talk,tick,boost:()=>left>0?1.25:1,reset(){cups.clear();left=0;told=false}}})();
