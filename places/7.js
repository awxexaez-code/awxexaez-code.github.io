{ // กลับสู่ปัจจุบัน: เชียงใหม่ยามเย็น สถานี ลานหน้าสถานี ถนนคนเดินไปประตูท่าแพ เมืองเก่า และดอยสุเทพ
// ผังเมือง (เมตร, x ลบ = ทิศตะวันตก): ชานชาลา 2..-8 | อาคารสถานี -8..-17 | ลาน -17..-30 | ถนน -31..-41 | ถนนคนเดิน -42..-62 | ถนนเลียบคูเมือง | คูเมือง -74..-82 | กำแพงเมือง -85
const PI=Math.PI,paint=()=>plain('#ffffff',{roughness:.42}),matte=()=>plain('#ffffff',{roughness:.97});
const hue=(g,hex,lo=1,hi=1)=>{const k=lin(hex),q=g.attributes.color,n=g.attributes.position.count,a=new Float32Array(n*3);for(let j=0;j<n;j++){const v=q&&!g.userData.flat?q.getX(j):1;a[j*3]=k.r*v*lo;a[j*3+1]=k.g*v*lo;a[j*3+2]=k.b*v*lo}g.setAttribute('color',new T.BufferAttribute(a,3));return g};
const Q=(a,b,c,d,hex,lo=1,hi=1,k=1,m=paint())=>hue(quad(a,b,c,d,m,{lo,hi}),hex,k);
// กล่องสีเดียว; tw,td = ขนาดด้านบน (ทำทรงสอบได้) k > 1 = ส่องสว่าง
function B7(w,h,d,hex,x=0,y=0,z=0,{tw=w,td=d,k=1,lo=.75,hi=1,m,ox=0,oz=0}={}){const p=(i,j,q)=>V(x+(j?ox+i*tw/2:i*w/2),y+j*h,z+(j?oz+q*td/2:q*d/2));for(const f of[[[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]],[[1,0,-1],[-1,0,-1],[-1,1,-1],[1,1,-1]],[[1,0,1],[1,0,-1],[1,1,-1],[1,1,1]],[[-1,0,-1],[-1,0,1],[-1,1,1],[-1,1,-1]]])Q(...f.map(v=>p(...v)),hex,lo,hi,k,m);
 Q(p(-1,1,1),p(1,1,1),p(1,1,-1),p(-1,1,-1),hex,hi,hi,k,m);if(y>.25)Q(p(-1,0,-1),p(1,0,-1),p(1,0,1),p(-1,0,1),hex,lo*.6,lo*.6,k,m)}
const tube=(r0,r1,h,hex,x,y,z,n=8,ax='y',k=1,m=paint())=>{const g=new T.CylinderGeometry(r1,r0,h,n);if(ax=='x')g.rotateZ(PI/2);if(ax=='z')g.rotateX(PI/2);g.translate(x,y,z);return hue(put(g,m),hex,k)};
const thai=(g,s,x,y,px,c,w=700,max)=>{g.font=`${w} ${px}px Sarabun, "Noto Sans Thai", sans-serif`;g.textAlign='center';g.textBaseline='middle';g.fillStyle=c;max?g.fillText(s,x,y,max):g.fillText(s,x,y)};

// ---------- ภาพที่ส่องสว่าง: หน้าต่างรถไฟ ป้ายปลายทาง หน้าร้าน ป้ายร้าน นาฬิกา ----------
const SHOPS=[['ข้าวซอยลำดวนดอย','#7a2a1c','#ffd57a'],['กาแฟดอยเหนือ','#2e4a3a','#fff0d0'],['นวดแผนไทย','#5a2f6a','#ffe1ff'],['ร้านยาหน้าสถานี','#0f6a4c','#ffffff'],['ผ้าฝ้ายพื้นเมือง','#28406e','#ffe9b0'],['ร่มบ่อสร้าง ของฝาก','#a03a1e','#fff3c8'],['เช่ามอเตอร์ไซค์','#1b1b1f','#ffcf30'],['เกสต์เฮาส์','#8a5a24','#fff6dd']];
const SIDE=['โรงแรม','กาแฟ','นวดไทย','ข้าวซอย','ยา','ของฝาก','ที่พัก','ไส้อั่ว'];
const lit=()=>drawn('7lit',2048,2048,g=>{g.fillStyle='#000';g.fillRect(0,0,2048,2048);
 for(let n=0;n<4;n++){g.save();g.translate(n*300,0);g.beginPath();g.rect(0,0,300,512);g.clip();const s=g.createLinearGradient(0,0,0,512);s.addColorStop(0,'#fff1d0');s.addColorStop(.35,'#f2cf98');s.addColorStop(1,'#7a5238');g.fillStyle=s;g.fillRect(0,0,300,512); // ในตู้นอน: ม่าน เบาะ เตียงบน
  g.fillStyle='#d8c3a0';g.fillRect(0,70,300,16);g.fillStyle='#8d3340';g.fillRect(n%2?150:0,300,150,212);g.fillStyle='#a94a55';g.fillRect(n%2?162:12,312,126,120);g.fillStyle='#f4efe4';g.fillRect(n%2?180:30,300,90,44);g.fillStyle='#5a4a42';g.fillRect(n%2?0:150,430,150,10);
  g.fillStyle='rgba(120,40,52,.92)';if(n!=2){g.fillRect(0,0,n==1?120:52,512);g.fillRect(n==3?170:248,0,130,512);g.fillStyle='rgba(0,0,0,.22)';for(let k=0;k<12;k++)g.fillRect((k*26+8)%300,0,6,n==1&&k*26<120||k*26>248||n==3&&k*26>170||k*26<52?512:0)}
  if(n==0||n==2){g.fillStyle='#4a2c22';g.beginPath();g.arc(170,270,34,0,7);g.fill();g.fillStyle=n?'#33507a':'#3d6a58';g.beginPath();g.ellipse(170,380,66,82,0,0,7);g.fill();g.fillStyle='#c99672';g.beginPath();g.ellipse(166,280,24,28,0,0,7);g.fill()}
  const r=g.createLinearGradient(0,0,300,300);r.addColorStop(0,'rgba(190,190,230,.32)');r.addColorStop(.5,'rgba(190,190,230,0)');g.fillStyle=r;g.fillRect(0,0,300,512);g.restore()}
 g.fillStyle='#e8c68e';g.fillRect(1200,0,120,512);g.fillStyle='#9a7a5a';g.fillRect(1200,330,120,182); // ช่องแสงที่ประตู
 g.fillStyle='#140a06';g.fillRect(1330,0,700,110);thai(g,'ด่วนพิเศษ 9 อุตราวิถี',1680,56,62,'#ff9a2e');g.fillStyle='rgba(0,0,0,.4)';for(let x=1330;x<2030;x+=5)g.fillRect(x,0,1.5,110);for(let y=0;y<110;y+=5)g.fillRect(1330,y,700,1.5);
 g.fillStyle='#f7f7f2';g.fillRect(1330,120,350,350);g.fillStyle='#16305a';g.lineWidth=12;g.beginPath();g.arc(1505,295,164,0,7);g.strokeStyle='#3a2a20';g.stroke(); // หน้าปัดนาฬิกา
 for(let k=0;k<12;k++){g.save();g.translate(1505,295);g.rotate(k*PI/6);g.fillStyle='#2a1d16';g.fillRect(-5,-150,k%3?8:14,k%3?24:38);g.restore()}for(const[a,l,w]of[[PI*2*(18.3/12),88,16],[PI*2*.3,132,10]]){g.save();g.translate(1505,295);g.rotate(a);g.fillStyle='#1a1210';g.fillRect(-w/2,-l,w,l+18);g.restore()}
 // ป้ายปลายทางข้างตู้
 g.fillStyle='#f6f2e6';g.fillRect(0,512,1500,250);g.fillStyle='#7a1f33';g.fillRect(0,512,1500,34);g.fillRect(0,728,1500,34);g.strokeStyle='#7a1f33';g.lineWidth=10;g.strokeRect(5,517,1490,240);thai(g,'กรุงเทพ–เชียงใหม่',750,640,126,'#1a1a1e',700,1400);
 g.fillStyle='#f6f2e6';g.fillRect(1510,512,530,250);g.fillStyle='#7a1f33';g.fillRect(1510,512,530,34);thai(g,'ขบวน 9',1775,610,92,'#7a1f33');thai(g,'ด่วนพิเศษอุตราวิถี',1775,705,56,'#1a1a1e',700,500);
 // หน้าร้านแปดแบบ
 SHOPS.forEach(([t,c1,c2],n)=>{g.save();g.translate(n%4*512,768+Math.floor(n/4)*512);g.beginPath();g.rect(0,0,512,512);g.clip();g.fillStyle='#2b2622';g.fillRect(0,0,512,512);const s=g.createLinearGradient(0,120,0,512);s.addColorStop(0,'#ffe6b0');s.addColorStop(.6,'#e0a860');s.addColorStop(1,'#6a4428');g.fillStyle=s;g.fillRect(16,128,480,384);
  const col=['#a33','#3a7','#fb4','#47a','#eee','#c63','#855','#dc8'];for(let r=0;r<4;r++){g.fillStyle='#6a4a30';g.fillRect(30,190+r*56,n%2?200:452,6);for(let k=0;k<(n%2?9:20);k++){g.fillStyle=col[Math.floor(rnd()*8)];const h=16+rnd()*26;g.fillRect(34+k*22,190+r*56-h,17,h)}}
  g.fillStyle='rgba(60,35,22,.95)';for(const x of n%2?[300,400]:[180,330]){g.beginPath();g.arc(x,300,20,0,7);g.fill();g.fillRect(x-24,320,48,110)}g.fillStyle='#5a3d28';g.fillRect(20,430,n%2?250:470,82);g.fillStyle='rgba(255,255,255,.2)';g.fillRect(20,430,470,5);
  g.fillStyle='#38302a';for(const x of[0,250,498])g.fillRect(x,120,14,392);g.fillStyle=c1;g.fillRect(0,0,512,122);g.strokeStyle=c2;g.lineWidth=5;g.strokeRect(8,8,496,106);thai(g,t,256,64,64,c2,700,460);g.restore()});
 SIDE.forEach((t,n)=>{const x=n*256,c=SHOPS[(n*3+1)%8];g.fillStyle=n%2?c[1]:c[2];g.fillRect(x,1792,256,256);g.strokeStyle=n%2?c[2]:c[1];g.lineWidth=10;g.strokeRect(x+10,1802,236,236);thai(g,t,x+128,1922,84,n%2?c[2]:c[1],700,214)})},{emissive:new T.Color(1,1,1),emissiveIntensity:.72,roughness:.5});
const uv=(x,y,w,h,H=2048,S=2048)=>[x/S,1-(y+h)/H,(x+w)/S,1-(y+h)/H,(x+w)/S,1-y/H,x/S,1-y/H];
const card7=(a,b,c,d,m,px)=>quad(a,b,c,d,m,{uv:uv(...px,m.map.image.height)});
const face7=(x,y,z,w,h,m,px)=>card7(V(x-w/2,y,z),V(x+w/2,y,z),V(x+w/2,y+h,z),V(x-w/2,y+h,z),m,px); // หันหน้า +z ของพิกัดท้องถิ่น
// ลวดลายที่ไม่ส่องสว่าง: ข้างและหน้ารถจักร เลขตู้ ตราแบบย่อ
const emblem=(g,x,y,r,c)=>{g.strokeStyle=g.fillStyle=c;g.lineWidth=r*.13;g.beginPath();g.arc(x,y,r*.42,0,7);g.stroke();for(let k=0;k<4;k++){g.save();g.translate(x,y);g.rotate(k*PI/4);g.fillRect(-r*.04,-r*.4,r*.08,r*.8);g.restore()}for(const s of[-1,1])for(let k=0;k<3;k++){g.beginPath();g.ellipse(x+s*r*.85,y+(k-1)*r*.24,r*(.42-k*.07),r*.09,s*(k-1)*.25,0,7);g.fill()}g.beginPath();g.moveTo(x-r*.2,y-r*.55);g.lineTo(x,y-r*1.05);g.lineTo(x+r*.2,y-r*.55);g.fill()};
const deco=()=>drawn('7deco',2048,1024,g=>{g.clearRect(0,0,2048,1024);const R1='#c3202e',S1='#a9adb2';
 // ข้างรถจักร 2048x400 = 17.6 x 2.5 ม.
 g.fillStyle=S1;g.fillRect(0,0,2048,400);const f=g.createLinearGradient(0,0,0,400);f.addColorStop(0,'rgba(255,255,255,.2)');f.addColorStop(.6,'rgba(0,0,0,0)');f.addColorStop(1,'rgba(0,0,0,.3)');g.fillStyle=f;g.fillRect(0,0,2048,400);
 g.fillStyle=R1;g.fillRect(0,0,2048,46);for(const s of[0,1]){g.save();if(s){g.translate(2048,0);g.scale(-1,1)}g.beginPath();g.moveTo(0,0);g.lineTo(200,0);g.quadraticCurveTo(330,150,250,400);g.lineTo(0,400);g.fill();g.fillStyle='#e9e6e2';g.beginPath();g.moveTo(228,46);g.quadraticCurveTo(356,190,276,400);g.lineTo(262,400);g.quadraticCurveTo(338,190,206,46);g.fill();g.fillStyle=S1;g.beginPath();g.moveTo(0,46);g.lineTo(150,46);g.quadraticCurveTo(210,200,150,320);g.lineTo(0,320);g.fill();
  g.fillStyle='#22272c';g.fillRect(34,90,84,104);g.fillStyle='#46525c';g.fillRect(40,96,72,46);g.strokeStyle='#5c6064';g.lineWidth=4;g.strokeRect(150,60,86,330);g.fillStyle='#22272c';g.fillRect(168,92,50,110);g.restore();g.fillStyle=R1}
 g.fillRect(330,280,1390,84);g.fillStyle='#e9e6e2';g.fillRect(330,268,1390,8);g.fillStyle='#7c2230';g.fillRect(330,364,1390,14);
 for(const[x,w,y,h]of[[400,250,80,170],[1380,300,80,170],[700,110,90,80],[840,110,90,80]]){g.fillStyle='#4a4e52';g.fillRect(x,y,w,h);for(let q=y;q<y+h;q+=11){g.fillStyle='#24272a';g.fillRect(x+4,q+4,w-8,6)}for(let q=x;q<x+w;q+=62){g.fillStyle='#777b80';g.fillRect(q,y,5,h)}}
 g.strokeStyle='rgba(50,55,60,.55)';g.lineWidth=3;for(const x of[680,980,1090,1200,1340])g.strokeRect(x,60,2,320);thai(g,'รฟท.',1090,322,70,'#fff');thai(g,'5205',1600,322,62,'#fff');emblem(g,1090,160,62,R1);
 // หน้ารถจักร 420x420
 g.save();g.translate(0,410);g.fillStyle=S1;g.fillRect(0,0,420,420);g.fillStyle=R1;g.beginPath();g.moveTo(0,0);g.lineTo(420,0);g.lineTo(420,250);g.lineTo(372,74);g.lineTo(48,74);g.lineTo(0,250);g.fill();g.fillStyle='#11161b';g.beginPath();g.moveTo(50,76);g.lineTo(370,76);g.lineTo(384,206);g.lineTo(36,206);g.fill();g.fillStyle='#9fb0bc33';g.beginPath();g.moveTo(60,80);g.lineTo(190,80);g.lineTo(110,204);g.lineTo(40,204);g.fill();g.fillStyle='#c9ccd0';g.fillRect(206,76,8,130);
 g.fillStyle='#e9edf0';g.fillRect(168,18,84,38);g.fillStyle='#4a1016';for(const x of[120,300]){g.beginPath();g.arc(x,36,19,0,7);g.fill()}for(const s of[-1,1]){g.fillStyle='#f4f6f8';g.beginPath();g.ellipse(210+s*158,264,34,26,s*.6,0,7);g.fill();g.fillStyle='#ffe9b0';g.beginPath();g.arc(210+s*160,262,15,0,7);g.fill()}emblem(g,210,268,38,R1);
 g.fillStyle=R1;g.fillRect(0,330,130,46);g.fillRect(290,330,130,46);thai(g,'5205',84,354,38,'#fff');thai(g,'5205',336,354,38,'#fff');thai(g,'SRT',210,350,60,R1);g.fillStyle='#33383c';g.fillRect(10,384,400,30);g.restore();
 // แถบเตือนหน้ากันชน
 for(let k=0;k<14;k++){g.fillStyle=k%2?'#1c1c1c':'#e2bd23';g.beginPath();g.moveTo(440+k*40,410);g.lineTo(480+k*40,410);g.lineTo(520+k*40,470);g.lineTo(480+k*40,470);g.fill()}g.clearRect(1040,405,1008,70);g.clearRect(421,405,19,70);
 // ตัวหนังสือบนตู้ (พื้นโปร่ง)
 thai(g,'บนท.ป. 1115',660,540,84,'#30343a');thai(g,'บนอ.ป. 1105',660,650,84,'#30343a');emblem(g,1120,580,80,'#7a1f33');g.fillStyle='#7a1f33';g.fillRect(1260,500,170,170);thai(g,'2',1345,592,150,'#fff');g.fillRect(1460,500,170,170);g.fillStyle='#7a1f33';g.fillRect(1460,500,170,170);thai(g,'1',1545,592,150,'#fff');thai(g,'ตู้ 4',1740,590,84,'#30343a');thai(g,'ตู้ 3',1930,590,84,'#30343a')},{alphaTest:.5,roughness:.42});

// ---------- ขบวนรถด่วนพิเศษอุตราวิถี: รถจักร QSY + ตู้ CRRC สีเงิน แถบเลือดหมู ----------
// หน้าตัดตู้: สอบเข้าที่ใต้แถบสี หลังคาโค้ง
const PROF=[[1.14,.92],[1.4,1.55],[1.41,3.12],[1.3,3.4],[.98,3.62],[.5,3.74],[0,3.78]];
const half=y=>{for(let k=1;k<PROF.length;k++)if(y<=PROF[k][1]){const[a,b]=PROF[k-1],[c,d]=PROF[k];return a+(c-a)*(y-b)/(d-b)}return 0};
function both(fn){for(const s of[-1,1])fn(s,(y,z,o=0)=>V(X+s*(half(y)+o),y,z),function st(p,z0,z1,y0,y1,hex,o=0,k=1,lo=1,hi=1){if(y0<1.54&&y1>1.56){st(p,z0,z1,y0,1.55,hex,o,k,lo,hi);y0=1.55}const a=p(y0,z0,o),b=p(y0,z1,o),c=p(y1,z1,o),d=p(y1,z0,o);s<0?Q(a,b,c,d,hex,lo,hi,k):Q(b,a,d,c,hex,lo,hi,k)},(p,z0,z1,y0,y1,m,px,o)=>{const a=p(y0,z0,o),b=p(y0,z1,o),c=p(y1,z1,o),d=p(y1,z0,o);s<0?card7(a,b,c,d,m,px):card7(b,a,d,c,m,px)})}
function bogie(z,frame='#4c5054'){for(const d of[-.95,.95]){for(const s of[-1]){tube(.4,.4,.12,'#2f3236',X+s*.72,.66,z+d,16,'x');tube(.3,.3,.13,'#7d8185',X+s*.75,.66,z+d,16,'x');B7(.2,.24,.3,'#3c4044',X+s*.98,.56,z+d);tube(.1,.1,.34,'#8f6a28',X+s*.98,.95,z+d-.24,8);tube(.1,.1,.34,'#8f6a28',X+s*.98,.95,z+d+.24,8)}tube(.08,.08,1.7,'#3a3d40',X,.66,z+d,6,'x')}
 for(const s of[-1]){B7(.16,.2,2.7,frame,X+s*.98,.78,z);B7(.3,.42,.6,'#22252a',X+s*.96,.6,z,{tw:.24,td:.44});tube(.05,.05,.7,'#c9a93a',X+s*1.06,.92,z+.5,6,'z')}B7(1.8,.16,.5,frame,X,.8,z)}
function coach(z0,z1,{no=0,maroon=0,tail=0}={}){const L_=z1-z0,m=(z0+z1)/2,sil='#a3abb8',G=lit(),D=deco(),dA=z0+.95,dB=z1-.95;
 both((s,p,strip,pic7)=>{const S=(...a)=>strip(p,...a),P=(...a)=>pic7(p,...a);
  // แถบสีจากล่างขึ้นบน ตามรูปถ่ายจริง
  for(const[a,b,c]of[[.92,1.14,'#8f9297'],[1.14,1.27,'#77716f'],[1.27,1.43,'#c08e8c'],[1.43,1.55,'#77716f'],[1.55,1.6,'#77716f'],[1.6,1.71,'#7a1f33'],[1.71,3.12,sil]])S(z0,z1,a,b,c);
  S(z0,z1,3.12,3.4,'#a3a6aa');S(z0,z1,3.4,3.62,'#95989c');S(z0,z1,3.62,3.74,'#8b8e92');S(z0,z1,3.74,3.78,'#85888c');
  if(s>0)return; // ฝั่งไกลไม่มีใครเห็น
  for(const y of[1.9,3.02,3.12])S(z0,z1,y,y+.018,'#777b80',.004); // รอยต่อแผ่นโลหะ
  // หน้าต่างแคบสูงสองชั้นกรอบขาว 12 บาน
  const n=12,w=(L_-5.3)/n;for(let k=0;k<n;k++){const c=z0+2.65+w*(k+.5);S(c-.43,c+.43,1.98,3,'#d9dbdc',.012);S(c-.38,c+.38,2.03,2.95,'#17191c',.02);P(c-.345,c+.345,2.06,2.92,G,[(k*7+no*3)%4*300+3,3,294,506],.028)}
  // ประตูปลายตู้สองด้าน บันได ราวจับ ช่องแสง
  for(const d of[dA,dB]){const c=maroon?'#7a1f33':'#b9bcc0';S(d-.52,d+.52,.98,3.02,'#2a2c30',.01);S(d-.46,d+.46,1.05,2.96,c,.022,1,.9,1);P(d-.13,d+.13,1.95,2.8,G,[1204,4,112,500],.032);S(d-.17,d-.13,1.95,2.8,'#16181b',.034);S(d+.13,d+.17,1.95,2.8,'#16181b',.034);
   for(const q of[-.62,.62])tube(.018,.018,1.1,'#d9dcdf',X+s*1.47,2.2,d+q,5);B7(.3,.52,1.16,'#8f9297',X+s*1.0,.44,d,{tw:.3,ox:s*.02});B7(.02,.34,.9,'#1f2124',X+s*1.16,.5,d);B7(.16,.04,.88,'#8d9196',X+s*1.2,.6,d);B7(.03,.045,.88,'#c9a93a',X+s*1.285,.6,d);S(d+.24,d+.3,1.7,1.9,'#38d07a',.03,2)}
  // ป้ายปลายทาง ป้ายไฟ เลขตู้ ตรา
  const e=s<0?1:-1;for(const q of[-4.6,4.6]){const x=X+s*1.475,a=V(x,1.2,m+q-1.75),b=V(x,1.2,m+q+1.75),c=V(x,1.78,m+q+1.75),d=V(x,1.78,m+q-1.75);B7(.05,.64,3.56,'#565b61',X+s*1.445,1.17,m+q);s<0?card7(a,b,c,d,G,[0,512,1500,250]):card7(b,a,d,c,G,[0,512,1500,250])}P(dB-2.05-.0,dB-.85,2.4,2.6,G,[1330,0,700,110],.03);
  P(dA+.72,dA+1.38,2.28,2.57,D,[1650,540,180,100].map((v,k)=>k?v:v+no*190),.03);P(dA+.62,dA+.92,2.62,2.92,D,[no?1260:1460,500,170,170],.03);P(dB-1.75,dB-.85,2.66,2.98,D,[1010,470,220,190],.03);P(z0+2.7,z0+4.1,1.76,1.94,D,[430,no?490:600,460,100],.03);
  // กล่องอุปกรณ์ใต้ท้องรถ
  for(const[z,l,h,c]of[[m-3.6,1.5,.42,'#5d6165'],[m-1.7,1.2,.5,'#494d51'],[m,1.1,.36,'#6a6e72'],[m+1.7,1.5,.5,'#54585c'],[m+3.6,1.3,.4,'#494d51']]){B7(.7,h,l,c,X+s*.72,.9-h,z);for(let q=-1;q<2;q+=1)B7(.02,h*.7,.03,'#2f3236',X+s*1.08,.9-h*.85,z+q*l*.3)}S(z0+.02,z1-.02,.9,.94,'#3c4044',-.02)});
 Q(V(X-1.12,.92,z0),V(X+1.12,.92,z0),V(X+1.12,.92,z1),V(X-1.12,.92,z1),'#2a2d30');for(const s of[-1,1])tube(.2,.2,1.5,'#6a6e72',X+s*.4,.62,m+5.4,10,'z');
 bogie(z0+3.1);bogie(z1-3.1);
 // หลังคา: ฝาแอร์โค้งปลายตู้ ช่องลม เสาอากาศ
 for(const[z,d]of[[z0+3,1],[z1-3,-1]]){B7(1.75,.2,3.1,'#a5a8ac',X,3.66,z,{tw:1.35,td:2.5});for(let k=0;k<6;k++)B7(1.2,.02,.06,'#4a4e52',X,3.865,z-.9+k*.36);for(const s of[-1,1])tube(.32,.32,.03,'#3a3e42',X+s*.0,3.88,z+s*1.0,12)}for(let k=0;k<5;k++)B7(.34,.1,.5,'#8f9296',X,3.75,m-4+k*2);tube(.02,.02,.5,'#333',X+.5,3.9,m+4.6,5);
 // ผนังปลายตู้และทางเดินข้ามตู้
 for(const[z,d]of[[z0,-1],[z1,1]]){for(let k=1;k<PROF.length;k++){const[a,b]=PROF[k-1],[c,e]=PROF[k],pt=[V(X-d*a,b,z),V(X+d*a,b,z),V(X+d*c,e,z),V(X-d*c-.0001,e,z)];Q(...pt,tail&&d>0?'#959ca8':'#17191c',1,1,1,tail&&d>0?paint():matte())}
  const o=z+d*.16;B7(1.15,2.35,.36,'#1d1f22',X,1.02,o);if(tail&&d>0){at(X,0,z+.36,0,()=>{Q(V(-.46,1.1,0),V(.46,1.1,0),V(.46,3.2,0),V(-.46,3.2,0),'#b9bcc0');face7(0,2.1,.02,.34,.8,G,[1204,4,112,500]);face7(0,2.98,.02,.84,.14,G,[1330,0,700,110])});for(const s of[-1,1]){tube(.09,.09,.07,'#ff2a1a',X+s*1.08,1.8,z+.03,12,'z',3);tube(.06,.06,.05,'#ffe2a0',X+s*1.08,2.05,z+.03,10,'z',1.5);tube(.025,.025,1.7,'#d9dcdf',X+s*1.24,2.1,z+.07,5)}tube(.16,.16,.5,'#2a2c30',X,.84,z+.3,8,'z')}}}
function loco(z0,z1){const D=deco(),m=(z0+z1)/2,W=1.42,y0=1.02,y1=3.42;
 for(const s of[-1,1]){const x=X+s*W,a=V(x,y0,z0+.35),b=V(x,y0,z1-.35),c_=V(x,y1,z1-.35),d=V(x,y1,z0+.35);s<0?card7(a,b,c_,d,D,[2,2,2044,396]):card7(b,a,d,c_,D,[2,2,2044,396]);
  // หลังคาแดงลาดเข้า
  const e=V(X+s*.95,3.82,z1-.8),f=V(X+s*.95,3.82,z0+.8);s<0?Q(d,c_,e,f,'#b81e2c'):Q(c_,d,f,e,'#b81e2c');
  if(s>0)continue;B7(.12,.18,z1-z0-.8,'#33373b',X+s*1.36,.86,m);for(const z of[z0+1.6,z1-1.6]){for(const q of[-.42,.42])tube(.022,.022,1.5,'#e6e8ea',x+s*.05,1.9,z+q,5);for(let k=0;k<3;k++)B7(.3,.04,.6,'#4a4e52',X+s*1.24,.42+k*.22,z)}
  for(const[z,l,h,c]of[[m,3.6,.55,'#5f6367'],[m-2.4,.9,.45,'#3c4044'],[m+2.4,.9,.45,'#3c4044']])B7(.9,h,l,c,X+s*.8,.92-h,z)}
 Q(V(X-.95,3.82,z1-.8),V(X+.95,3.82,z1-.8),V(X+.95,3.82,z0+.8),V(X-.95,3.82,z0+.8),'#a01a27');
 for(const z of[m-4.5,m-1.5,m+1.5]){tube(.62,.62,.12,'#4a4e52',X,3.88,z,16);tube(.5,.5,.03,'#1d1f22',X,3.95,z,16)}B7(1.3,.16,2.2,'#7c8085',X,3.82,m+4.6);B7(.5,.3,.7,'#3a3d40',X+.3,3.82,m-6.2);tube(.05,.05,.5,'#ddd',X-.5,3.95,z0+1.4,6,'z');
 for(const[z,d]of[[z0,-1],[z1,1]])at(X,0,z,d>0?0:PI,()=>{const f=(x,y,q)=>V(x,y,q),px=[2,412,416,416];
  card7(f(-W,y0,-.35),f(W,y0,-.35),f(W,y1,-.35),f(-W,y1,-.35),D,px);const g=f(-1.22,y0,.06),h=f(1.22,y0,.06),b2=f(1.22,2.2,.06),a2=f(-1.22,2.2,.06),k=f(1.1,y1,-.28),l=f(-1.1,y1,-.28); // จมูกรถยื่นและกระจกเอน
  quad(g,h,b2,a2,D,{uv:uv(30,622,360,206,1024)});quad(a2,b2,k,l,D,{uv:uv(30,424,360,198,1024)});for(const s of[-1,1]){const a=f(s*W,y0,-.35),b=f(s*1.22,y0,.06),c=f(s*1.22,2.2,.06),e=f(s*W,2.2,-.35),t=f(s*W,y1,-.35),r=f(s*1.1,y1,-.28);s<0?(Q(a,b,c,e,'#a2a6ab'),Q(e,c,r,t,'#c3202e')):(Q(b,a,e,c,'#a2a6ab'),Q(c,e,t,r,'#c3202e'));
   tube(.1,.1,.05,'#fff2cc',s*.92,1.86,.09,12,'z',d<0?6:1);tube(.055,.055,.05,'#ff3020',s*1.1,1.74,.08,10,'z',d<0?1:2.5)}
  Q(f(-W,y1,-.35),f(W,y1,-.35),f(.95,3.82,-.8),f(-.95,3.82,-.8),'#c3202e');Q(f(-1.1,y1,-.28),f(1.1,y1,-.28),f(W,y1+.01,-.35),f(-W,y1+.01,-.35),'#c3202e');B7(.5,.16,.1,'#fff4d6',0,3.46,-.42,{k:d<0?5:1});
  B7(2.5,.55,.3,'#b81e2c',0,.42,-.02,{tw:2.5,td:.2});face7(0,.44,.15,1.9,.2,D,[446,412,560,56]);tube(.15,.15,.4,'#26282b',0,.82,.2,10,'z');for(const s of[-1,1])for(const q of[.35,.55,.75])tube(.03,.03,.35,'#1a1a1c',s*q,.72,.16,5)});
 bogie(z0+4,'#3c4044');bogie(z1-4,'#3c4044')}
function uttrawithi(){for(const[z,l]of[[-31.5,18],[-11,20.4],[10.2,20.4]])B7(2.5,2.2,l,'#222',X,1.25,z);far(()=>{loco(-41,-22);coach(-21.5,-.6,{no:0});coach(-.2,20.6,{no:1,maroon:1,tail:1});
 for(const z of[-21.7,-.4]){B7(1.3,2.45,.62,'#17181a',X,1,z);B7(1.9,.1,.4,'#3a3d40',X,.82,z)}});shade(X,-10,3.4,64,0,.8)}

// ---------- รถบนถนน คน โคมลอย: รูปทรงเดียววาดครั้งเดียวหลายตำแหน่ง ----------
let movers=[],sky7=[];
function shape(fn){const keep=[BATCH,FARB,FAR,CTX];BATCH=new Map();FARB=new Map();FAR=false;CTX=new T.Matrix4();fn();const list=[...BATCH.values()].flat();[BATCH,FARB,FAR,CTX]=keep;let n=0,c=0;for(const g of list){n+=g.attributes.position.count;c+=g.index.count}const P=new Float32Array(n*3),N=new Float32Array(n*3),C=new Float32Array(n*3),I=new Uint16Array(c);let a=0,b=0;
 for(const g of list){P.set(g.attributes.position.array,a*3);N.set(g.attributes.normal.array,a*3);C.set(g.attributes.color.array,a*3);for(let k=0;k<g.index.count;k++)I[b++]=g.index.array[k]+a;a+=g.attributes.position.count;g.dispose()}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(N,3));g.setAttribute('color',new T.BufferAttribute(C,3));g.setIndex(new T.BufferAttribute(I,1));return g}
function many(g,mat,n){const m=new T.InstancedMesh(g,mat,n);m.frustumCulled=false;m.castShadow=false;m.receiveShadow=false;m.userData.live=1;world.add(m);return m}
const M4=new T.Matrix4(),q4=new T.Quaternion(),UP=new T.Vector3(0,1,0),ONE=new T.Vector3(1,1,1),P3=new T.Vector3();
const setAt=(m,k,x,y,z,ry,s=1)=>m.setMatrixAt(k,M4.compose(P3.set(x,y,z),q4.setFromAxisAngle(UP,ry),ONE.set(s,s,s)));
const wheel7=(x,z,r=.33)=>{tube(r,r,.2,'#1b1b1d',x,r,z,12,'x');tube(r*.55,r*.55,.22,'#a5a8ab',x,r,z,8,'x')};
function songthaew(){const r='#c4151c',d='#8c0f14';for(const x of[-.74,.74])for(const z of[1.45,-1.35])wheel7(x,z);B7(1.66,.5,4.7,r,0,.42,0);B7(1.6,.14,4.9,'#2a2a2c',0,.32,0);B7(1.6,.32,1.15,r,0,.9,1.75,{tw:1.5,td:1.05}); // ฝากระโปรง
 B7(1.6,.75,1.25,'#1b2228',0,.92,.62,{tw:1.36,td:.8,oz:-.1});B7(1.38,.07,.86,r,0,1.66,.52);for(const s of[-1,1])B7(.07,.76,.07,r,s*.74,.92,1.18,{ox:-s*.1,oz:-.34});
 // กระบะมีหลังคา ที่นั่งสองแถว
 for(const s of[-1,1]){B7(.06,.5,2.25,r,s*.8,.9,-1.2);B7(.4,.08,2.1,'#6a4a3a',s*.55,1.14,-1.2);for(const z of[-.1,-1.2,-2.3])B7(.06,1,.06,'#e8e8e8',s*.8,1.35,z);B7(.03,.4,2.1,'#22282e',s*.79,1.75,-1.2)}B7(1.76,.12,2.6,r,0,2.22,-1.15,{tw:1.5,td:2.4});B7(1.3,.2,.08,'#f5e6b0',0,2.3,.02,{k:1.6});B7(1.6,.1,.4,'#2a2a2c',0,.4,-2.6);
 for(const s of[-1,1]){B7(.3,.16,.05,'#fff2cf',s*.6,.95,2.34,{k:5});B7(.14,.2,.05,'#ff2412',s*.72,.7,-2.37,{k:3})}B7(.7,.2,.04,'#1b1b1d',0,.72,2.37);
 for(const[x,z,c]of[[-.55,-.7,'#3a6aa0'],[.55,-1.5,'#c8a040'],[-.55,-1.9,'#eee']]){B7(.34,.5,.28,c,x,1.22,z);tube(.12,.12,.26,'#8a5a3c',x,1.85,z,6)}}
function tuktuk(){const b='#1d56a8',y='#f0c020';wheel7(0,1.05,.26);for(const x of[-.56,.56])wheel7(x,-.75,.26);B7(1.2,.32,1.7,b,0,.34,-.45);B7(.5,.5,.6,b,0,.36,.9,{tw:.7,td:.3,oz:-.1});B7(1,.55,.08,b,0,.8,.62);B7(.98,.5,.04,'#20303a',0,1.35,.62);for(const s of[-1,1])for(const z of[.62,-1.2])B7(.05,1.15,.05,'#dcdcdc',s*.55,.66,z);
 B7(1.34,.1,2.2,y,0,1.8,-.3,{tw:1.1,td:2});B7(1.36,.1,2.22,b,0,1.72,-.3);B7(1.06,.45,.14,'#a01c24',0,.75,-1.05);B7(1.06,.14,.5,'#a01c24',0,.68,-.8);B7(.36,.55,.3,'#2f6a4a',0,.75,.1);tube(.13,.13,.28,'#8a5a3c',0,1.45,.1,6);B7(.18,.18,.06,'#fff2cf',0,.75,1.2,{k:6});for(const s of[-1,1])B7(.12,.12,.05,'#ff2412',s*.5,.5,-1.32,{k:3});B7(.6,.14,.04,'#ffe9a0',0,1.92,.72,{k:2})}
function sedan(c='#c9ccd0'){for(const x of[-.76,.76])for(const z of[1.35,-1.35])wheel7(x,z);B7(1.76,.6,4.4,c,0,.3,0,{tw:1.68,td:4.2});B7(1.6,.56,2.5,'#1a2026',0,.9,-.2,{tw:1.28,td:1.5});B7(1.3,.05,1.55,c,0,1.46,-.2);for(const s of[-1,1]){B7(.36,.14,.05,'#fff2cf',s*.58,.66,2.17,{k:5});B7(.34,.14,.05,'#ff2412',s*.6,.68,-2.17,{k:3})}}
function scooter7(){for(const z of[.62,-.6])tube(.27,.27,.12,'#1b1b1d',0,.27,z,10,'x');B7(.26,.36,1,'#c03a2a',0,.34,-.2);B7(.34,.6,.1,'#c03a2a',0,.4,.46,{oz:-.12});B7(.5,.04,.05,'#333',0,1.02,.4);B7(.36,.55,.28,'#d8dce0',0,.74,-.22,{oz:.06});for(const s of[-1,1]){B7(.13,.14,.5,'#2d3a55',s*.16,.68,.02);B7(.12,.45,.14,'#2d3a55',s*.18,.26,.24);B7(.09,.09,.5,'#c48a66',s*.23,1.1,.14)}tube(.14,.13,.26,'#e8e8ea',0,1.42,-.12,8);B7(.2,.12,.1,'#22262c',0,1.46,.0);B7(.14,.12,.05,'#fff2cf',0,.86,.5,{k:6});B7(.12,.07,.04,'#ff2412',0,.7,-.74,{k:3})}
function human(top,low,hair='#1c1512',skirt=0){if(skirt)B7(.36,.72,.32,low,0,.16,0,{tw:.3,td:.2});else for(const s of[-1,1])B7(.14,.86,.17,low,s*.09,0,0,{tw:.16,td:.19});for(const s of[-1,1])B7(.1,.56,.11,top,s*.25,.86,.03,{ox:-s*.03,oz:-.03});
 B7(.34,.58,.2,top,0,.84,0,{tw:.42,td:.2});tube(.06,.115,.3,'#c08c66',0,1.55,.02,6);tube(.13,.11,.17,hair,0,1.66,-.025,6);B7(.2,.2,.07,hair,0,1.44,-.09)}

// ---------- ร้านค้า ----------
const shade7=[ ['#e0cfa8',3],['#d4cbc0',3],['#9db8a4',7],['#cf8f66',3] ];
const fac=n=>facade('7shop'+n,{wall:shade7[n][0],cell:shade7[n][1],bay:2.3,floor:3.2,trim:'#efe6d6',lit:.42,ww:n==2?.46:.56,wh:.56});
const hotel=()=>facade('7hotel',{wall:'#b9a88e',cell:3,bay:3,floor:3.1,trim:'#e6dcc8',lit:.5,ww:.68,wh:.6});
let shopN=0;
function shoprow(x,z,ry,n,w=4.6,{d=11,min=2,max=4,stallsign=1}={}){at(x,0,z,ry,()=>{for(let k=0;k<n;k++){const u=(k-(n-1)/2)*w,fl=min+Math.floor(rnd()*(max-min+1)),s=shopN++%8,rf=rnd();mass(w-.04,fl,d,fac(Math.floor(rnd()*4)),u,-d/2,{roof:rf<.55?'gable':'flat',rise:1.9,rm:roofing('#a8502f',0),cap:'#a89a86'});
   face7(u,0,.1,w-.5,3.15,lit(),[s%4*512+2,770+Math.floor(s/4)*512,508,508]);const c=['#b5352a','#2f7a5a','#d9a13a','#3a5f96','#e8dcc4'][s%5];Q(V(u-w/2+.1,2.45,1.7),V(u+w/2-.1,2.45,1.7),V(u+w/2-.1,3.2,.14),V(u-w/2+.1,3.2,.14),c);Q(V(u-w/2+.1,2.2,1.7),V(u+w/2-.1,2.2,1.7),V(u+w/2-.1,2.45,1.7),V(u-w/2+.1,2.45,1.7),'#f1e8d4');Q(V(u-w/2+.1,3.16,.14),V(u+w/2-.1,3.16,.14),V(u+w/2-.1,2.41,1.7),V(u-w/2+.1,2.41,1.7),c,.5,.5);
   if(stallsign&&k%2==0){const px=[(k*3+shopN)%8*256+2,1794,252,252],X0=u+w/2-.2;for(const e of[0,1])card7(V(X0+e*.12,4.1,e?1.7:.2),V(X0+e*.12,4.1,e?.2:1.7),V(X0+e*.12,5.6,e?.2:1.7),V(X0+e*.12,5.6,e?1.7:.2),lit(),px)}
   if(fl>2&&k%3==1){for(let q=1;q<fl;q++){B7(w-.8,.1,.9,'#cfc4b2',u,q*3.2,.45);for(let r=0;r<7;r++)B7(.05,.8,.05,'#4a4038',u-w/2+.5+r*(w-1)/6,q*3.2+.1,.85);B7(w-.8,.06,.06,'#4a4038',u,q*3.2+.9,.85)}}
   if(k%2)B7(.8,.55,.4,'#d6d6d2',u-w/4,3.5+3.2*(fl-2),.22);if(rf>=.55){tube(.6,.6,1.2,'#b9bcc0',u+.8,fl*3.2+1,-3,10);B7(1.6,.5,1.6,'#8c8578',u+.8,fl*3.2,-3)}}})}
function stall(x,z,ry,n){at(x,0,z,ry,()=>{const c=['#c23a2e','#e9e2d2','#2f6f9a','#d99a2b','#3d8059'][n%5],W=1.25;for(const a of[-1,1]){for(const b of[.9,-.9])B7(.05,2.2,.05,'#d5d5d2',a*W,0,b);}
  Q(V(-1.5,2.05,1.25),V(1.5,2.05,1.25),V(1.5,2.75,0),V(-1.5,2.75,0),c);Q(V(1.5,2.05,-1.25),V(-1.5,2.05,-1.25),V(-1.5,2.75,0),V(1.5,2.75,0),c);Q(V(1.5,2.04,1.25),V(-1.5,2.04,1.25),V(-1.5,2.72,0),V(1.5,2.72,0),c,.9,.9,.8);Q(V(-1.5,1.85,1.25),V(1.5,1.85,1.25),V(1.5,2.05,1.25),V(-1.5,2.05,1.25),'#f4ecd8');
  B7(2.4,.8,.9,['#7a4a2a','#a03a2e','#35506e'][n%3],0,0,.45);const g=['#e8a33a','#c33b2f','#5e9a4a','#f1e6c8','#8a5aa0','#d96c8a','#3f7fa8'];for(let k=0;k<7;k++)B7(.2+rnd()*.06,.08+rnd()*.24,.26,g[Math.floor(rnd()*7)],-1+k*.33,.8,.3+rnd()*.3);if(n%2)for(let k=0;k<6;k++)B7(.3,.62,.03,g[(k+n)%7],-1+k*.4,1.25,-.8);
  B7(.09,.12,.09,'#ffd98a',-.6,1.9,.4,{k:5});B7(.09,.12,.09,'#ffd98a',.6,1.9,.4,{k:5});at(.3,0,-.35,0,()=>human(g[(n*3)%7],'#3a3a44'))})}
function halo(x,y,z,s,ry=PI/2,c='#ffb765',a=.5){glow7();at(x,y,z,ry,()=>{const g=quad(V(-s/2,-s/2,0),V(s/2,-s/2,0),V(s/2,s/2,0),V(-s/2,s/2,0),MAT['7halo'],{uv:[0,0,1,0,1,1,0,1]});hue(g,c,a)})}
function glow7(){if(MAT['7halo'])return;const[k,g]=canvas(64,64),s=g.createRadialGradient(32,32,0,32,32,32);s.addColorStop(0,'#fff');s.addColorStop(.3,'rgba(255,255,255,.35)');s.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=s;g.fillRect(0,0,64,64);const m=MAT['7halo']=new T.MeshBasicMaterial({map:new T.CanvasTexture(k),transparent:true,depthWrite:false,blending:T.AdditiveBlending,vertexColors:true,fog:false,side:T.DoubleSide});m.userData={keep:1,m:1};NOCAST.add(m)}

// ---------- ดอยสุเทพ: ภูเขาจริงสามมิติ มีวัดพระธาตุเรืองแสง ----------
const ridge=a=>{const g=(c,w,h)=>h*Math.exp(-(((a-c)/w)**2));return 34+g(.16,.27,64)+g(-.28,.26,42)+g(-.78,.28,40)+g(-1.25,.2,18)+g(.75,.25,24)};
const hill=(a,v)=>ridge(a)*(v**1.25)*(1+.16*(noise2(a*9+40,v*5)-.5))+(noise2(a*22+7,v*9)-.5)*9*v;
const hillP=(a,v)=>{const r=172+v*92;return V(-Math.cos(a)*r,hill(a,v)-2.5,Math.sin(a)*r)};
function mountain(){const U=64,W=9,P=[],C=[],I=[],g=new T.BufferGeometry();for(let j=0;j<=W;j++)for(let i7=0;i7<=U;i7++){const a=-1.75+i7/U*3,v=j/W,p=hillP(a,v),n=.6+.8*noise2(a*30,v*12),c=lin('#2c4a2a').lerp(lin('#3a3a5c'),v*.85);P.push(p.x,p.y,p.z);C.push(c.r*n,c.g*n,c.b*n)}
 for(let j=0;j<W;j++)for(let k=0;k<U;k++){const a=j*(U+1)+k,b=a+U+1;I.push(a,b+1,a+1,a,b,b+1)}g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(P.map((_,k)=>0).slice(0,P.length/3*2),2));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);g.computeVertexNormals();put(g,matte());
 const p=hillP(.2,.6);at(p.x,p.y+.5,p.z,PI/2+.2,()=>{B7(62,24,40,'#22361f',0,-24.5,-4,{tw:33,td:15,m:matte(),lo:.9});B7(31,2,12.5,'#efe2c4',0,-1.4,0,{k:1.5,m:matte()});B7(4,.3,22,'#d8c9a4',0,-13,13,{m:matte()});for(const x of[-10,10])B7(7,4,8,'#b8452e',x,.5,0,{tw:.4,k:1.5,m:matte()});chedi7(0,.5,0,1.15,2.6);for(let k=0;k<16;k++)B7(1.2,.35,.6,'#ffd58a',Math.sin(k*1.2)*9-k*1.6,-2-k*1.6,9+k*1.6,{k:3,m:matte()})});halo(p.x+6,p.y+6,p.z,46,PI/2+.2,'#ffb54a',.38)}
function chedi7(x,y,z,s,k=1){const pr=[[2.6,0],[2.6,.5],[2.2,.7],[2.3,1.2],[1.9,1.5],[2,2],[1.75,2.4],[1.6,3.4],[1.1,4.4],[.7,4.9],[.8,5.2],[.55,5.4],[.6,5.8],[.4,6],[.42,6.4],[.22,7],[.05,10]].map(([a,b])=>new T.Vector2(a*s,b*s)),g=new T.LatheGeometry(pr,12);g.translate(x,y,z);put(hue(g,'#e0a030',k),paint())}

// ---------- เจดีย์หลวง: ฐานเหลี่ยมใหญ่ ยอดหักจากแผ่นดินไหว บันไดนาค ช้างรอบฐาน ----------
function chediluang(x,z,s){at(x,0,z,0,()=>{const b='#94765f',b2='#6e5444',m=matte(),H=(w,h,y,c=b,t=w)=>B7(w,h,w,c,0,y,0,{tw:t,td:t,m,lo:.8});H(54,2.2,0,'#c9b59a',53);H(46,9.5,2.2,b,42);H(43.5,1.2,11.7,'#c9a583');H(38,1.6,12.9,b2,36);H(30,10.5,14.5,b,28.5);H(31,1.2,25,'#c9a583');H(27.5,1.4,26.2,b2,26);
  for(let k=0;k<4;k++)at(0,0,0,k*PI/2,()=>{for(let q=0;q<12;q++)B7(6.4,2.35*(q+1)/12*4.6+.1,1.05,'#cdbb9e',0,0,28-q*.72-.5,{m,lo:.9});for(const e of[-1,1]){Q(V(e*3.9,2,29.5),V(e*3.9+.01,2,29.5),V(e*3.9,13.4,19.5),V(e*3.9-.01,13.4,19.5),b);B7(1.1,2,11,'#d8c7aa',e*3.8,1.6,25,{m});B7(1.1,5.5,6,'#d8c7aa',e*3.8,5,21.5,{m,oz:-2.4});B7(1.4,4.6,1.4,'#e2d3b6',e*3.8,1.4,31,{m,tw:2,td:.6,oz:1.2})}
    for(const e of[-15,-10,10,15])B7(2.2,3.2,3,'#8f7a68',e,8.6,22.2,{m,tw:1.8,td:2});B7(8.5,9.5,2.6,b2,0,15,14.6,{m});B7(9.6,1,3.2,'#c9a583',0,24.5,14.6,{m});B7(4.6,7,.2,'#2a1712',0,15.6,16,{m});tube(1.1,.6,3.6,'#e8a93a',0,18,16.3,8,'y',1.8);tube(.55,.4,1.2,'#e8a93a',0,20.4,16.3,8,'y',1.8);for(const e of[-10.5,10.5])B7(3.6,6.5,.5,b2,e,16.5,14.7,{m})});
  // ยอดที่พัง: ก้อนอิฐสูงต่ำไม่เท่ากัน
  for(let i7=0;i7<6;i7++)for(let j=0;j<6;j++){const u=(i7-2.5)*3.9,v=(j-2.5)*3.9,r=Math.hypot(u,v),h=Math.max(.8,13.5-r*.75+rnd()*5-(u>2&&v>0?5.5:0));B7(3.95,h,3.95,rnd()<.5?b:b2,u,27.5,v,{m,tw:3.2+rnd()*.7,td:3.2+rnd()*.7,ox:rnd()*.5})}},s);halo(x+32*s,12*s,z,74*s,PI/2,'#ffae52',.13)}

PLACE[7]={sky:'dusk',tex:['paving','plaster','boards','gravel','grass','stone','brick'],area:[-26,1.9,-46,22],fog:[70,680],
folk:[{m:'shopper',path:[[-4.5,9.5],[-20,10],[-21,-14],[-24,-14],[-23,18],[-6,17]],v:1.1}],
go(){movers=[];sky7=[];shopN=0;
 const cr=photo('plaster','#fff0d2'),wh=photo('plaster','#fff8ec'),teak=photo('boards','#8a5538'),clay=roofing('#a8502f',0),gold=plain('#d9a13a',{metalness:.85,roughness:.28}),brick=photo('brick','#c98a68'),G=lit();
 cr.color.setRGB(1.95,1.62,1.2);wh.color.setRGB(2.1,1.95,1.7);for(const m of[cr,wh])if(!m.emissiveMap){m.emissiveMap=m.map;m.emissive.setRGB(.62,.43,.24);m.needsUpdate=true}uttrawithi();
 // พื้น
 floor('paving',-8.2,2.3,-58,46,0,{rough:.6,tint:'#d8c8ba',step:1.6});floor('paving',-30.6,-8.2,-58,34,0,{tint:'#c9bfb2',step:2.4});curb(photo('stone','#d2c8b8'),1);
 far(()=>{Q(V(-300,-.3,300),V(300,-.3,300),V(300,-.3,-300),V(-300,-.3,-300),'#5b554c',1,1,1,matte());floor('grass',5.1,64,-58,46,-.05,{step:5,tint:'#9fbd7c'});
  const road=drawn('7road',256,256,(g,w,h)=>{g.fillStyle='#3c3c40';g.fillRect(0,0,w,h);for(let k=0;k<2600;k++){g.fillStyle=`rgba(${rnd()<.5?'0,0,0':'255,255,255'},${rnd()*.1})`;g.fillRect(rnd()*w,rnd()*h,2,2)}g.fillStyle='#d9d4c4';g.fillRect(6,0,4,h);g.fillRect(246,0,4,h);g.fillStyle='#e0b63a';g.fillRect(126,0,5,h*.55)},{},10);
  for(const[x0,x1]of[[-41,-31],[-72,-62.4]])quad(V(x0,-.08,170),V(x1,-.08,170),V(x1,-.08,-170),V(x0,-.08,-170),road,{uv:[0,0,1,0,1,34,0,34]});
  for(const x of[-30.75,-41.25])B7(.5,.12,240,'#b5aea0',x,-.1,0,{m:matte()});floor('paving',-62.4,-41,8.5,23.5,-.02,{tint:'#b9ada0',step:4});
  // คูเมืองและกำแพงเมืองเก่า
  const water=plain('#46606a',{roughness:.12,metalness:.35});for(const[a,b]of[[-170,4],[28,170]]){quad(V(-82,-.2,b),V(-74,-.2,b),V(-74,-.2,a),V(-82,-.2,a),water);for(const x of[-73.7,-82.3])B7(.6,.5,b-a,'#a59a88',x,-.25,(a+b)/2,{m:matte()})}Q(V(-86,-.06,28),V(-72,-.06,28),V(-72,-.06,4),V(-86,-.06,4),'#a08f7c',1,1,1,matte());
  for(const[a,b]of[[-150,6],[26,150]]){block(1.8,3.6,b-a,brick,-86,0,(a+b)/2,{lo:.7});for(let z=a+1;z<b;z+=2.2)block(1.8,.9,1.1,brick,-86,3.6,z)}
  // ประตูท่าแพ
  for(const s of[-1,1]){block(3.4,6.6,7,brick,-86,0,16+s*6.5,{lo:.75});for(let k=0;k<4;k++)block(3.4,1,1,brick,-86,6.6,16+s*(3.6+k*2));block(.5,5,2.6,teak,-84.4,0,16+s*2.1);for(let k=0;k<5;k++)B7(.1,.12,2.6,'#3a2418',-84.1,.5+k,16+s*2.1);block(4.4,.7,7.4,brick,-86,5.2,16+s*6.5);halo(-83.5,2,16+s*6.5,9,PI/2,'#ffb25a',.4)}
  mountain();chediluang(-136,-3,.95)});
 // หลังคาซ้อนชั้นแบบล้านนา ปลายป้านลมสีทอง
 const lanna=(w,d,y,r,ks=[[1,0,0],[.72,.42,.55]])=>{for(const[k,q]of ks){const W=w*k,D=d*(k==1?1:.86);at(0,0,-(d-D)/2,0,()=>{front(W,D,y+r*q*1.35,r*k*1.15,clay,teak,.6);const top=y+r*q*1.35+r*k*1.15;for(const z of[.62,-D-.62])for(const s of[-1,1]){const a=V(s*(W/2+.65),y+r*q*1.35-.42,z),b=V(0,top+.12,z);const u=V(0,.3,0);quad(a,b,b.clone().add(u),a.clone().add(u),gold);quad(b,a,a.clone().add(u),b.clone().add(u),gold);geo(new T.ConeGeometry(.1,1,5),gold,a.x,a.y+.65,z)}for(const z of[.62,-D-.62])geo(new T.ConeGeometry(.13,1.7,5),gold,0,top+.95,z)})}};
 const viharn=()=>{block(9,.8,13,wh,0,0,-6.5);block(7.6,3.4,11.5,photo('plaster','#8c2f22'),0,.8,-6.8);for(const x of[-3.6,-1.3,1.3,3.6])post(.2,.24,3.6,gold,x,.8,-.4,10);pane(6,0,.85,1.7,2.9,-1,false);lanna(8.6,13,4.6,3)};
 // อาคารสถานี: ฝั่งชานชาลา
 L(-9,()=>{block(26,4.6,8.6,cr,0,0,-4.3,{lo:.85,top:false});for(let k=0;k<8;k++){const x=(k-3.5)*3.2;if(k==3||k==4){pane(6,x,.05,1.9,3,.05,false);block(2.2,.18,.2,wh,x,3.1,.08)}else{pane(3,x,1,1.7,2.1,.03,true);block(2,.12,.25,wh,x,.88,.05);block(2,.16,.2,wh,x,3.12,.05)}block(.4,4.6,.3,wh,x+1.6,0,.05)}block(26.4,.35,.5,wh,0,4.4,.05);block(26.2,.7,.12,teak,0,0,.02);lanna(9,9.4,4.7,3);for(const x of[-8.8,8.8])at(x,0,0,0,()=>gable(8.6,8.6,4.7,2.6,clay,cr,.7));
  face7(0,5.55,.72,1.3,1.3,G,[1330,120,350,350]);B7(1.5,1.5,.06,'#7a5a24',0,5.45,.66);
  for(const s of[-1,1])at(s*13,0,-4.3,s*PI/2,()=>{for(const x of[-2.4,0,2.4])x?(pane(3,x,1,1.6,2.1,.03,true),block(1.9,.12,.25,wh,x,.88,.05)):(pane(6,0,.05,1.7,2.8,.04,false),block(2,.18,.2,wh,0,2.9,.06));block(8.7,.3,.4,wh,0,4.4,.04)})},-8.4);
 // ฝั่งเมือง: มุขหน้าสูงสองชั้น เสาขาว ป้ายชื่อ
 at(-17,0,-9,-PI/2,()=>{for(let k=0;k<8;k++){const x=(k-3.5)*3.2;if(k>1&&k<6)continue;pane(3,x,1,1.7,2.1,.03,true);block(2,.12,.25,wh,x,.88,.05);block(.4,4.6,.3,wh,x+1.6*Math.sign(x),0,.05)}
  block(12.4,6.2,1,cr,0,0,.5,{lo:.85});for(const x of[-4,0,4]){pane(2,x,.05,2,3.2,1.05,true);pane(3,x,4.1,1.7,1.5,1.05,true)}block(13,.3,5,wh,0,0,2.5);for(const x of[-6,-2.1,2.1,6]){block(.6,6,.6,wh,x,.3,4.4,{lo:.85});block(.9,.4,.9,wh,x,5.8,4.4)}block(13.2,.5,.8,wh,0,6.1,4.4);at(0,0,5.2,0,()=>lanna(12.6,9,6.6,3.6,[[1,0,0],[.74,.42,.55],[.48,.8,1]]));
  // จั่วปูนสลับโครงไม้ทางใต้ แบบอาคารจริง
  at(9.4,0,1,0,()=>{block(6,4.7,1.6,cr,0,0,-.6,{top:false});pane(3,-1.4,1,1.5,2.1,.23,true);pane(3,1.4,1,1.5,2.1,.23,true);front(6,5,4.7,4.6,clay,wh,.6,.2);const fz=.27;for(const x of[-2,-1,0,1,2])block(.16,4.6*(1-Math.abs(x)/3)-.1,.1,teak,x,4.75,fz);for(const y of[4.7,6.1,7.5])block(6*(1-(y-4.7)/4.6),.16,.12,teak,0,y,fz);geo(new T.ConeGeometry(.12,1.3,5),gold,0,10,.7)});
  const nm7=drawn('7name',1024,128,g=>{g.fillStyle='#5a2f1c';g.fillRect(0,0,1024,128);g.strokeStyle='#e8c060';g.lineWidth=8;g.strokeRect(6,6,1012,116);thai(g,'สถานีรถไฟเชียงใหม่',512,68,84,'#ffe08a')},{emissive:new T.Color(1,1,1),emissiveIntensity:.5});quad(V(-3.6,5.35,4.75),V(3.6,5.35,4.75),V(3.6,6.2,4.75),V(-3.6,6.2,4.75),nm7,{uv:[0,0,1,0,1,1,0,1]});
  for(const x of[-4,0,4])B7(.3,.3,.3,'#ffdca0',x,5.2,2.6,{k:4});far(()=>{for(const s of[-1,1]){prop('palm',s*9,3.4,s,.75)}});for(const z of[-18.6,.6])SOLID.push([-20.4,z,1])});
 // หอนาฬิกาสีขาวทรงสูง ยอดซ้อนชั้น (ตามของจริง ตั้งแยกอยู่ทางเหนือของตัวอาคาร)
 at(-13.4,0,-25.4,0,()=>{const w=3,h=13;block(w+.9,.8,w+.9,wh,0,0,0);block(w,h,w,wh,0,.8,0,{lo:.85});const tw=drawn('7tower',128,512,(g,W,H)=>{g.clearRect(0,0,W,H);'เชียงใหม่'.match(/[เแโใไ]?[ก-ฮ][ัิีึืุู็่้๊๋์ํ]*[าะ]?/g).forEach((c7,k)=>thai(g,c7,W/2,54+k*98,76,'#6a3a1e'))},{alphaTest:.5});
  for(let k=0;k<4;k++)at(0,0,0,k*PI/2,()=>{for(const q of[-1,1])block(.3,h,.14,wh,q*(w/2-.15),.8,w/2+.02);B7(2.3,2.3,.1,'#7a5a24',0,10.4,w/2+.02);face7(0,10.5,w/2+.12,2.1,2.1,G,[1330,120,350,350]);quad(V(-.75,3.8,w/2+.05),V(.75,3.8,w/2+.05),V(.75,9.8,w/2+.05),V(-.75,9.8,w/2+.05),tw,{uv:[0,0,1,0,1,1,0,1]});pane(k==1?6:2,0,.9,1.1,2.3,w/2+.03,k!=1);for(let q=0;q<7;q++)block(.08,.7,.08,wh,-1.8+q*.6,14.1,1.85);block(3.8,.1,.12,wh,0,14.8,1.85)});block(w+1,.3,w+1,wh,0,13.8,0);block(2.1,2,2.1,wh,0,14.1,0);for(let k=0;k<4;k++)at(0,0,0,k*PI/2,()=>pane(2,0,14.3,.8,1.5,1.09,true));
  for(const[a,b,y,q]of[[2.1,1,15.9,.9],[1.4,.5,17,.9]])tube(a,b,q,'#a8502f',0,y+q/2,0,8);tube(1,1,.4,'#f4ecdc',0,16.8,0,8);geo(new T.ConeGeometry(.3,2.6,8),gold,0,19.1,0)});SOLID.push([-13.4,-25.4,2.9]);
 // อาคารสำนักงานรถไฟไม้สัก ทางเหนือ
 at(-8.8,0,-39,PI/2,()=>{const w=15,d=7.6;block(w,3.4,d,cr,0,0,-d/2,{lo:.8,top:false});block(w,3,d,teak,0,3.4,-d/2,{top:false});for(let k=0;k<5;k++)for(const y of[1,4.2])for(const s of[0,1])at(s?0:0,0,s?-d:0,s?PI:0,()=>pane(y>2?7:3,(k-2)*2.8,y,1.2,1.7,.03,(k+s)%2==0));block(w+.4,.25,1.6,teak,0,3.4,.6);for(let k=0;k<6;k++)block(.18,3.4,.18,teak,(k-2.5)*2.9,0,1.3);block(w,.9,.08,teak,0,3.65,1.35);gable(w,d,6.4,2.6,clay,teak,1);for(const s of[-1,1])at(s*3.8,0,.6,0,()=>lanna(5,4,6.2,1.7,[[1,0,0]]))});
 // หลังคาชานชาลา เสาไม้สัก
 for(const z of[40,34,28,22,16,-29,-35,-41,-47,-53]){for(const x of[-7.2,-2.9]){block(.24,3.6,.24,teak,x,0,z);block(.4,.4,.4,wh,x,0,z);SOLID.push([x,z,.5])}block(5.2,.2,.2,teak,-5,3.6,z);B7(1.3,.07,.16,'#fff2d8',-5,3.5,z,{k:3})}
 for(const[a,b]of[[41,15],[-28,-54]]){const m=(a+b)/2,l=Math.abs(a-b);at(-5,0,m,PI/2,()=>gable(l,5,3.8,1.5,clay,teak,.5,2.5))}
 // วัดฝั่งตรงข้ามราง
 far(()=>{at(16,0,-54,0,()=>{block(9,1.2,9,wh,0,0,0);block(7,1.2,7,wh,0,1.2,0);block(5.4,1,5.4,wh,0,2.4,0);for(const[w,y]of[[9.2,1.08],[7.2,2.28],[5.6,3.3]])block(w,.14,w,gold,0,y,0);for(let k=0;k<2;k++)at(0,0,0,-k*PI/2,()=>{for(const x of[-3,-1.5,0,1.5,3])pane(2,x,.18,.55,.85,4.54,true);for(const x of[-2.2,0,2.2])pane(2,x,1.36,.5,.8,3.54,true);block(2,.5,1,wh,0,0,4.9)});const pr=[[2.5,0],[2.5,.5],[2.2,.7],[2.3,1.2],[1.9,1.5],[2,2],[1.75,2.4],[1.6,3.4],[1.1,4.4],[.7,4.9],[.8,5.2],[.55,5.4],[.6,5.8],[.4,6],[.42,6.4],[.22,7],[.05,10]].map(([x,y])=>new T.Vector2(x,y));geo(new T.LatheGeometry(pr,20),gold,0,3.4,0)},1.55);
  at(17,0,-12,-PI/2,viharn,1.15);at(22,0,20,-PI/2,viharn);for(let z=-44;z<40;z+=6)if(Math.abs(z+12)>4){B7(.3,1.7,5.6,'#efe6d4',12.6,0,z);B7(.5,2.1,.5,'#d8b060',12.6,0,z+3)}
  // วัดพระสิงห์ในเมืองเก่า
  at(-118,0,46,PI/2,viharn,2);chedi7(-136,3,58,2.2,1.4);B7(14,3.4,14,'#f2eadb',-136,0,58);at(-112,0,4,PI/2,viharn,1.5)});
 // ต้นไม้ สวน ของบนชานชาลา
 far(()=>{for(const[x,z,s]of[[8.4,-3,1.1],[9,-17,1.25],[9.6,6,1.15],[10,28,1.2],[-28.6,-6,1.1]])prop('palm',x,z,rnd()*6,s);
 for(const[x,z,s]of[[-24,-50,1.1]])plant('oak',x,z,s,rnd()*6,.8)});
 far(()=>{for(const[x,z,s]of[[-73,-14,.8],[-73,40,.9]])plant('oak',x,z,s,rnd()*6,.75);for(let k=0;k<2;k++)prop('palm',-92-rnd()*14,-52+k*24,rnd()*6,1.3+rnd()*.5)});
 far(()=>{for(let k=0;k<7;k++)plant('bush',7+rnd()*1.2,18-k*9,1.1+rnd()*.6);tufts(30,5.4,8.5,-28,20)});
 far(()=>{for(const z of[-1.5,-11.5,-17])prop('bench',-7.2,z,PI/2);prop('suitcase',-6.6,-3,.4);prop('suitcase',-1.4,-7,-.4,.9);prop('palm',-7.2,-6.4,-6.4,.42);prop('palm',-7.2,-13.8,-13.8,.42);prop('flowers',-7.3,2,PI/2);prop('clock',-2.6,-12);prop('bench',-5,25,PI);});for(const[x,z,r]of[[-7.2,-1.5,1],[-7.2,-11.5,1],[-7.2,-17,1],[-6.6,-3,.6],[-1.4,-7,.6],[-7.3,2,1.3],[-2.6,-12,.5],[-5,25,1]])SOLID.push([x,z,r]);
 // แผงตลาดกลางคืนริมลาน
 far(()=>{for(let k=0;k<6;k++)stall(-24.5+k*3.4,25.4,PI,k);for(let k=0;k<4;k++)stall(-27.6,2.5+k*3.6,PI/2,k+2)});
 far(()=>{const row=(x,z,ry,n,w,o)=>shoprow(x,z,ry,n,w,o);
  row(-18.5,33,PI,5,4.6,{max:3});row(-43,-26,PI/2,14,4.7,{max:4});row(-43,53,PI/2,12,4.7,{max:4});row(-51.5,8,0,4,4.6,{max:2,d:9});row(-51.5,24,PI,4,4.6,{max:3,d:9});row(-2,-64,0,12,4.8,{max:4});
  // ถนนคนเดิน: แผง ไฟระโยง ฝูงชน
  for(let k=0;k<5;k++){stall(-44-k*3.9,10.4,0,k);stall(-44-k*3.9,21.4,PI,k+3)}const wr=plain('#1c1a1a',{side:T.DoubleSide});for(let k=0;k<5;k++){const x=-44-k*4;wire(V(x,5.4,8.4),V(x,5.4,23.6),1.1,wr,6,.02);for(let q=1;q<8;q++){const u=q/8,y=5.4-1.1*4*u*(1-u)-.5;tube(.2,.2,.42,['#e0402c','#ffb030','#f6e3b0','#d86a9a'][(k+q)%4],x,y,8.4+15.2*u,6,'y',2.2)}}halo(-50,3,16,13,PI/2,'#ffb765',.12);halo(-19,2.4,26,14,0,'#ffb765',.2);
  const top=['#c43c3c','#e8e2d6','#3b6ea5','#d9a62e','#5d8a55','#7a4f8c','#22252c'];for(let k=0;k<24;k++)at(-43.5-rnd()*19,0,12.4+rnd()*7,rnd()*6.3,()=>human(top[Math.floor(rnd()*7)],['#2b3145','#4a4038','#8c8272'][k%3],'#1c1512',k%3==0));
  // เสาไฟฟ้าและสายไฟริมถนน
  const pole=(x,z)=>{B7(.3,9,.3,'#b0aaa0',x,0,z,{tw:.2,td:.2,m:matte()});B7(.12,.12,2,'#8c867c',x,8.2,z,{m:matte()});B7(1.4,.08,.1,'#777',x+.8,7,z);B7(.5,.1,.22,'#ffe2b0',x+1.4,6.9,z,{k:5})};for(let z=-120;z<130;z+=18){if(z>6&&z<26)continue;pole(-41.8,z);for(const[y,o]of[[8.3,-.8],[8.3,.8],[7.6,0],[7.35,.1],[7.1,-.1]])wire(V(-41.8,y,z+o),V(-41.8,y,z+18+o),.4,wr,5,y<8?.045:.02)}
  // เมืองรอบ ๆ
  const st=[0,1,2,3].map(n=>(x,z,w,d)=>mass(w-.3-rnd()*1.2,2+Math.floor(rnd()*rnd()*4),d,fac(n),x,z,{roof:rnd()<.62?(rnd()<.2?'gable':'hip'):'flat',rise:1.8+rnd(),rm:roofing(['#a8502f','#8a4a34','#7a5a4a'][Math.floor(rnd()*3)],0),cap:'#b0a48f',ry:rnd()<.5?0:PI/2*0}));
  const nearw=(x,z)=>!(x>-43&&x<-29);
  town([[-60,28,-150,-78]],st,{lot:9,deep:10,street:8,keep:nearw});town([[-58,-46,-70,4],[-58,-46,27,130]],st,{lot:9,deep:10,street:6});town([[66,165,-150,150]],st,{lot:11,deep:11,street:10});town([[32,64,-58,48]],st,{lot:9,deep:9,street:7});town([[28,64,-150,-62],[14,64,50,165]],st,{lot:10,deep:10,street:8});town([[-29,-5,47,165]],st,{lot:8.5,deep:10,street:6});
  town([[-168,-90,-130,140]],st.slice(0,3),{lot:12,deep:11,street:9,keep:(x,z)=>!(z>-36&&z<30&&x>-172)&&!(z>30&&z<74&&x<-104)&&!(z>-4&&z<34&&x>-118)});
  // โรงแรมสูง
  for(const[w,f,d,x,z]of[[22,11,16,-22,-98],[18,8,14,-54,-40],[24,13,16,40,-86],[20,9,15,-20,64],[26,14,18,84,-20],[20,12,16,90,40],[18,10,16,30,86],[22,9,14,-56,74],[24,8,15,-110,-70]]){mass(w,f,d,hotel(),x,z,{roof:'flat',cap:'#a89c88'});B7(w*.4,2.4,d*.4,'#9a8f7e',x,f*3.1,z);B7(w*.5,1.4,.3,'#ffd27a',x,f*3.1+2.5,z+d*.2,{k:2.4})}
  // รางต่อไปทางใต้ และแป้นปะทะสุดราง
  Q(V(2.4,-.02,170),V(5.3,-.02,170),V(5.3,-.02,40),V(2.4,-.02,40),'#7d766c',1,1,1,matte());for(const x of[-.76,.76])B7(.08,.14,130,'#6a6a70',X+x,.08,104);for(let z=41;z<100;z+=1.4)B7(2.4,.08,.25,'#5e4c40',X,0,z,{m:matte()});for(const x of[-.55,.55])B7(.25,1.2,1.4,'#c3202e',X+x,.15,-57.6,{td:.3,oz:.5});B7(2.4,.45,.3,'#e8e4da',X,1,-57);B7(2.42,.16,.32,'#c3202e',X,1.14,-57);tube(.12,.12,.08,'#ff2a1a',X,1.7,-57,10,'z',4)});
 // รถจอดรอผู้โดยสาร
 far(()=>{for(const[f,x,z,r]of[[songthaew,-28.2,-12.6,.5],[songthaew,-28.2,-16.4,.5],[tuktuk,-28.3,-27,.6],[tuktuk,-28.3,-29.6,.6],[tuktuk,-28.3,-32.2,.6],[scooter7,-28.7,19.5,1.4],[scooter7,-28.7,20.6,1.4],[scooter7,-28.7,21.7,1.4]]){shade(x,z,f==scooter7?1.4:3,f==scooter7?2.4:5.6,r);at(x,0,z,r,f)}});
 lamps('lamp',1);far(()=>{for(const z of[-24,-34,-44]){SOLID.push([1.7,z,.45]);prop('lamp',1.7,z,PI/2);halo(1.7,2.75,z,2.4,0)}for(const[x,z]of[[-24.5,-20],[-24.5,2],[-24.5,20]]){SOLID.push([x,z,.45]);prop('lamp',x,z,PI/2);halo(x,2.75,z,2.6,PI/2);halo(x,2.75,z,2.6,0)}});
 skyline('dusk',[{t:'',y:.2,a:.09,k:.55,c:'#54507c'},{t:'c',y:.1,a:.04,k:.6,c:'#5a5268'},{t:'t',y:.05,a:.03,k:.66,c:'#3a3a34'}],18);
 // สิ่งเคลื่อนไหว
 const P=paint();for(const[f,n]of[[songthaew,4],[tuktuk,4],[()=>sedan('#d5d8dc'),3],[scooter7,7]]){const m=many(shape(f),P,n);for(let k=0;k<n;k++)movers.push({m,k,lane:movers.length%2,road:movers.length%5==4,z:-150+rnd()*300,v:f==scooter7?8+rnd()*3:6+rnd()*2,off:f==scooter7?1.6*(rnd()<.5?-1:1):0})}
 for(const f of[()=>human('#d8574a','#2b3145'),()=>human('#ece6da','#7a3b56','#1c1512',1)]){const m=many(shape(f),P,8);for(let k=0;k<8;k++)movers.push({m,k,walk:1,lane:k%2,z:rnd()*20,v:.7+rnd()*.5,off:rnd()*4.4})}
 const lan=shape(()=>{const h=(a,b,y,k,c)=>{const g=new T.CylinderGeometry(b,a,k,6,1,true);g.translate(0,y,0);hue(put(g,paint()),c)};h(.42,.68,.5,1,'#ffae46');h(.68,.3,1.2,.4,'#e06a20')});
 if(!MAT['7lan'])Object.assign(MAT['7lan']=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,toneMapped:false}),{userData:{keep:1}});
 const LN=many(lan,MAT['7lan'],105);for(let k=0;k<105;k++){const a=rnd()*6.283,r=38+rnd()*rnd()*150;sky7.push({m:LN,k,x:Math.cos(a)*r-14,z:Math.sin(a)*r,y:rnd()*95,v:.7+rnd()*.7,p:rnd()*6})}
 this.tick(.001,0)},
train(){}, // ขบวนรถต่อรวมกับฉากใน go() แล้ว จึงไม่เพิ่มจำนวนครั้งที่วาด
tick(dt,t){for(const o of movers){o.z+=o.v*dt;if(o.walk){const L7=20,u=o.z%(L7*2),f=u<L7,x=-42.5-(f?u:L7*2-u),z=12.8+o.off+(f?0:2);setAt(o.m,o.k,x,Math.abs(Math.sin(t*6+o.k))*.03,Math.min(z,19.4),f?-PI/2:PI/2)}else{if(o.z>165)o.z-=330;const n=o.lane,x=(o.road?-67.2:-36)+(n?2.5:-2.5)+o.off*.6;setAt(o.m,o.k,x,-.08,n?o.z:-o.z,n?0:PI)}}
 for(const o of sky7){o.y+=o.v*dt;if(o.y>110)o.y=4;setAt(o.m,o.k,o.x+Math.sin(t*.2+o.p)*2+o.y*.12,o.y+5,o.z+Math.cos(t*.17+o.p)*2,o.p)}
 for(const m of new Set([...movers,...sky7].map(o=>o.m)))m.instanceMatrix.needsUpdate=true;
 // กันเดินทะลุตัวอาคาร
 if(mode=='walk'){const p=cam.position;for(const[a,b,e,f]of[[-22.7,-7.4,-22.8,4.9],[-17.8,-6.9,-47,-31],[-27,-7,23.3,34],[-30,-25.6,.4,15.6]])if(p.x>a&&p.x<b&&p.z>e&&p.z<f){const d=[p.x-a,b-p.x,p.z-e,f-p.z],k=d.indexOf(Math.min(...d));k==0?p.x=a:k==1?p.x=b:k==2?p.z=e:p.z=f}}}};
}
