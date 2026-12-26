// การเล่น: คีย์บอร์ดและเมาส์ วิ่ง กระโดด เฟืองเวลาที่ซ่อนในแต่ละเมือง ด่านต่อเส้นเวลา และเครดิตท้ายเรื่อง
// Loaded last; everything is inside Play. index.html calls: frame() every frame (returns walking speed), place() after a stop is built, walk() on stepping off the train, puzzle(), credits().
// ชื่อคนในกลุ่ม แสดงในเครดิตท้ายเรื่อง เช่น ['ชื่อ นามสกุล ม.x เลขที่ x'] คนละหนึ่งบรรทัด ถ้าว่างไว้จะไม่แสดงหัวข้อนี้
const TEAM=['นายชัยภัช หลิน ม.5/3 เลขที่ 18','นายปภังกร สุขดิษฐ์ ม.5/3 เลขที่ 26'];
// ลิงก์เกมที่เขียนไว้ท้ายรูปคะแนน ถ้าว่างไว้ จะใช้ที่อยู่ของหน้านี้เมื่อเปิดจากเว็บสาธารณะ (ลิงก์ส่วนตัวใน claude.ai จะไม่ถูกแชร์)
const LINK='https://awxexaez-code.github.io/';
const Play=(()=>{
const held=new Set(),got=S.map(()=>new Set()),FIND=[[6,8,9],[6,7,10],[4,6,10],[6,9,10],[4,6,7],[2,3,7],[6,8,10],[1,2,3]]; // หน้าในสมุดที่เฟืองแต่ละชิ้นเปิดให้เห็น (นับจาก 1)
const RUN=1.9,MOVE={KeyW:[0,-1],KeyS:[0,1],KeyA:[-1,0],KeyD:[1,0],ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]};
let again1=false,quizzed=null,hop=0,vy=0,run=false,kick=0,keyed=false,gears=[],inst,beams,findT=0,won=false,chain=0,played=0,lastT=0,clock=false;
const div=(cls,to=document.body)=>{const e=make('div','p '+cls,'',to);e.hidden=true;return e};
const tally=div('tally'),found=div('find'),help=div('keys'),dot=div('dot'),move=div('move'),full=div('full'),sheet=div('full sheet'),walking=()=>mode=='walk'&&!face&&box.hidden&&book.hidden&&full.hidden&&sheet.hidden;
const pc=on=>document.body.classList.toggle('pc',on),isPc=()=>document.body.classList.contains('pc');pc(matchMedia('(hover:hover) and (pointer:fine)').matches);
addEventListener('pointerdown',e=>{if(e.pointerType=='touch')pc(false)},true);

// ---------- ปุ่มวิ่งและกระโดดบนมือถือ ----------
const bRun=make('button','','วิ่ง',move),bJump=make('button','','กระโดด',move);bJump.style.fontSize='13px';
bRun.onpointerdown=e=>{e.preventDefault();run=!run;bRun.classList.toggle('on',run)}; // ต้องเป็น pointerdown: มือถือไม่ส่ง click ให้นิ้วที่สองขณะนิ้วแรกอยู่บนจอย
// ปุ่มอื่นก็เช่นกัน: ถ้ากดด้วยนิ้วที่สอง ให้กดแทน แล้วกันไม่ให้ click จริงที่อาจตามมาทำซ้ำ
let done2=0;addEventListener('pointerup',e=>{const b=e.pointerType=='touch'&&!e.isPrimary&&e.target.closest&&e.target.closest('button');if(b&&!b.disabled&&b.parentNode!=move){b.click();done2=performance.now()}});
addEventListener('click',e=>{if(e.isTrusted&&performance.now()-done2<450){e.stopPropagation();e.preventDefault()}},true);bJump.onpointerdown=()=>jump();
function jump(){if(!hop&&walking()){vy=4.4;hop=.001;noise(.08,.2,500)}}

// ---------- คีย์บอร์ด: ใช้ตำแหน่งปุ่ม (code) จึงใช้ได้แม้แป้นเป็นภาษาไทย ----------
const press=b=>{if(b&&!b.disabled){b.click();return true}};
function act1(){ // E หรือ Enter: ทำสิ่งที่ปุ่มบนจอบอก
 if(!sheet.hidden)return press(sheet.querySelector('.main'));if(!full.hidden)return;if(!box.hidden&&bt.children.length){if(bt.children.length==1)press(bt.children[0]);return}
 if(!card.hidden&&!card.classList.contains('w'))return press(card.querySelector('button'));if(!use.hidden)press(use)}
onkeydown=e=>{const k=e.code;if(e.ctrlKey&&!MOVE[k]||e.metaKey||e.altKey)return;pc(true);if(k=='Escape'||k=='KeyP'){if(!sheet.hidden)shut();else if(canHold())menu();return}if(!sheet.hidden&&k=='KeyM'&&!paused)return snd.click();if(!sheet.hidden&&k!='Enter'&&k!='KeyE'&&k!='Space'&&k!='KeyH')return;
 if(MOVE[k]||k=='Space'||k=='Tab'){e.preventDefault();if(document.activeElement&&document.activeElement!=document.body)document.activeElement.blur()}
 if(MOVE[k]||/^Shift/.test(k)){held.add(k);return}if(e.repeat)return;
 if(k=='Space')return walking()?jump():act1();if(k=='KeyE'||k=='Enter'||k=='NumpadEnter'){e.preventDefault();return act1()}
 const n=/^(Digit|Numpad)([1-4])$/.exec(k);if(n&&!box.hidden)return press(bt.children[n[2]-1]);const q=/^(Digit|Numpad)([1-6])$/.exec(k),ln=!full.hidden&&full.querySelectorAll('.line .q button');if(q&&ln&&ln.length)return press(ln[q[2]-1]);
 if(k=='KeyM')snd.click();else if(k=='KeyH')sheet.hidden?howto():shut();else if(k=='KeyF'){document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen&&document.documentElement.requestFullscreen().catch(()=>{})}
 else if(k=='KeyB'&&walking())openBook(i);else if(k=='KeyR'&&!found.hidden)press(found.querySelector('button'))};
onkeyup=e=>held.delete(e.code);addEventListener('blur',()=>held.clear());
// เมาส์: คลิกฉากหนึ่งครั้งแล้วหันมองได้เลย กด Esc เพื่อปล่อยเมาส์ ถ้าเบราว์เซอร์ไม่ให้ล็อก ก็ยังลากเพื่อหันได้
c.addEventListener('click',()=>{if(!isPc()||!walking()||!c.requestPointerLock||document.pointerLockElement)return;try{const p=c.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}});
addEventListener('mousemove',e=>{if(document.pointerLockElement!=c||!walking())return;yaw-=Math.max(-150,Math.min(150,e.movementX))*.0024;pitch=Math.max(-1,Math.min(1,pitch-Math.max(-150,Math.min(150,e.movementY))*.0022))});
// ปิดแผ่นที่ซ้อนอยู่: ถ้าเปิดจากเมนูพอส ให้กลับไปเมนูพอสก่อน
let atMenu=false;const shut=()=>{if(paused&&!atMenu)return menu();atMenu=false;sheet.hidden=true;sheet.textContent='';held.clear();pause(false)};
// ---------- เมนูพอส ----------
const canHold=()=>clock&&!paused&&sheet.hidden&&full.hidden&&book.hidden&&/walk|card|cab|warp/.test(mode);
function menu(){pause(true);atMenu=true;held.clear();jx=jy=0;if(document.pointerLockElement)document.exitPointerLock();sheet.textContent='';const o=make('div','in','',sheet);make('h2','','พอสเกม',o);const m=make('div','menu','',o);
 make('button','main','เล่นต่อ',m).onclick=shut;make('button','','วิธีเล่น',m).onclick=()=>{atMenu=false;howto()};
 const v=make('button','','',m),name=()=>v.innerHTML=speaker()+(mute?'เปิดเสียง':'ปิดเสียง');v.onclick=()=>{snd.click();if(mute)cut=false;name()};name();
 const n=make('button','','เริ่มใหม่ตั้งแต่ต้น',m);let sure=false;n.onclick=()=>{if(!sure){sure=true;n.textContent='กดอีกครั้งเพื่อเริ่มใหม่ (คะแนนจะหาย)';return}if(mode=='warp')TUNNEL.end();shut();again()};
 make('p','',`${document.getElementById("place").textContent} · เล่นไปแล้ว ${spent()}`,o);sheet.hidden=false;sheet.scrollTop=0}
hold.onclick=()=>{if(canHold())menu()};
// สลับแอปหรือแท็บ หรือกด Esc ตอนล็อกเมาส์อยู่: พอสให้เอง
document.addEventListener('visibilitychange',()=>{if(document.hidden&&canHold())menu()});
document.addEventListener('pointerlockchange',()=>{if(!document.pointerLockElement&&!again1&&walking()&&canHold())menu()});
// ---------- วิธีเล่น: หน้าสรุปก่อนเริ่ม (เปิดดูซ้ำได้ในเมนูพอส หรือกด H) แล้วฝึกทีละขั้นที่สถานีแรก ----------
function howto(){const K=isPc()?[['W A S D','เดินหน้า ซ้าย ถอยหลัง ขวา กดสองปุ่มพร้อมกันเพื่อเดินเฉียง'],['เมาส์','คลิกที่ฉากหนึ่งครั้ง แล้วขยับเพื่อหันมอง '],['Shift','กดค้างเพื่อวิ่ง'],['Space','กระโดด'],['E','คุย ซื้อของ และไปต่อ'],['1 2 3','เลือกคำตอบ'],['B','เปิดสมุดประวัติศาสตร์'],['P','พอสเกม (หรือ Esc)'],['M  F  H','เสียง เต็มจอ วิธีเล่น']]:[['จอยซ้าย','ลากวงกลมเพื่อเดินทุกทิศ'],['ปัดจอ','หันมองรอบตัว'],['วิ่ง','แตะหนึ่งครั้งเพื่อวิ่ง แตะอีกครั้งเพื่อหยุดวิ่ง'],['กระโดด','ใช้เก็บเฟืองที่ลอยสูง'],['ปุ่มเหลือง','ขึ้นเมื่ออยู่ใกล้คนที่คุยได้'],['มุมขวาบน','พอสเกม และเปิดปิดเสียง']];
 sheet.innerHTML=`<div class="in"><h2>วิธีเล่น</h2><h3>ต้องทำอะไรบ้าง</h3><ol><li><b>คุยกับคนในแต่ละยุค</b> แล้วตอบคำถาม เพื่อเก็บตราประทับ 6 ดวง</li><li><b>หาฟันเฟืองเวลาสีทอง</b> เมืองละ 3 ชิ้น มองหาลำแสง หรือเดินตามลูกศรมุมซ้ายบน แต่ละชิ้นเปิดภาพจริงจากอดีต</li><li><b>ต่อเส้นเวลา</b> ที่สถานีสุดท้าย เรียงเหตุการณ์จากก่อนไปหลัง</li><li><b>แวะร้านชาไทยของป้า</b> มีทุกยุค ดื่มแล้ววิ่งเร็วขึ้น</li></ol><h3>${isPc()?'ปุ่มบนคอมพิวเตอร์':'ปุ่มบนมือถือ'}</h3><div class="ks">${K.map(([k,v])=>`<kbd>${k}</kbd><span>${v}</span>`).join('')}</div><div class="act"><button class="main">เข้าใจแล้ว</button></div></div>`;
 sheet.querySelector('.main').onclick=shut;sheet.hidden=false;sheet.scrollTop=0}
// ฝึกทีละขั้น: ทำก่อนหลังได้ ขั้นไหนทำแล้วจะข้ามให้เอง
const did={},LEARN=[['walk','เดิน','กด <kbd>W A S D</kbd>','ลากจอยวงกลมซ้ายล่าง'],['look','หันมองรอบตัว','คลิกที่ฉากแล้วขยับ <kbd>เมาส์</kbd>','ปัดนิ้วบนจอ'],['run','วิ่ง','กด <kbd>Shift</kbd> ค้างขณะเดิน','แตะปุ่ม <b>วิ่ง</b> แล้วเดิน'],['jump','กระโดด','กด <kbd>Space</kbd>','แตะปุ่ม <b>กระโดด</b>'],['gear','เก็บฟันเฟืองเวลา','เดินตามลูกศรมุมซ้ายบนไปที่ลำแสงสีทอง','เดินตามลูกศรมุมซ้ายบนไปที่ลำแสงสีทอง'],['tea','ซื้อชาไทยจากป้า','เดินไปที่ร้านแล้วกด <kbd>E</kbd>','เดินไปที่ร้านแล้วแตะ <b>ซื้อชาไทย</b>'],['go','คุยกับนายสถานี','เดินไปหาแล้วกด <kbd>E</kbd> เพื่อขึ้นรถไฟ','เดินไปหาแล้วแตะปุ่มเหลือง เพื่อขึ้นรถไฟ']];
let step0='',px=0,pz=0,py=0,far=0,turn=0,ran=0;
function learn(w,sprint){const n=i?-1:LEARN.findIndex(s=>!did[s[0]]);help.hidden=n<0||!w||!found.hidden;if(n<0||!w)return;const p=cam.position,d=Math.hypot(p.x-px,p.z-pz);if(d<1)far+=d;turn+=Math.abs(yaw-py);px=p.x;pz=p.z;py=yaw;if(sprint&&d<1)ran+=d;
 const ok={walk:far>2,look:turn>1.2,run:ran>2.5,jump:hop>.2,gear:got[0].size>0,tea:Tea.cups.has(0)};for(const k in ok)if(ok[k]&&!did[k]){did[k]=1;tone(880,1175,.25,'triangle',.1)}
 const s=LEARN[n],h=`<span class="n">ฝึกเล่น ${n+1}/${LEARN.length}</span><b>${s[1]}</b><br>${s[isPc()?2:3]}`;if(h!=step0)help.innerHTML=step0=h}

// ---------- เฟืองเวลา ----------
function shapes(){const s=new T.Shape(),n=10;for(let k=0;k<n*4;k++){const a=k/(n*4)*6.2832,q=k%4<2?.34:.27;s[k?'lineTo':'moveTo'](Math.cos(a)*q,Math.sin(a)*q)}const h=new T.Path();h.absarc(0,0,.13,0,6.2832,true);s.holes.push(h);
 const g=new T.ExtrudeGeometry(s,{depth:.07,bevelEnabled:true,bevelSize:.012,bevelThickness:.012,bevelSegments:1,curveSegments:10});g.translate(0,0,-.035);
 const b=new T.CylinderGeometry(.16,.34,5,14,1,true);b.translate(0,2.5,0);const col=[];for(let k=0;k<b.attributes.position.count;k++){const v=(1-b.attributes.position.getY(k)/5)*.17;col.push(v,v*.7,v*.22)}b.setAttribute('color',new T.Float32BufferAttribute(col,3));
 const mk=(g,m)=>{g.userData.keep=1;const x=new T.InstancedMesh(g,m,3);x.frustumCulled=false;x.castShadow=x.receiveShadow=false;x.userData.live=1;return x};
 inst=mk(g,new T.MeshStandardMaterial({color:lin('#e0a93a'),metalness:.55,roughness:.3,emissive:lin('#c07a10'),emissiveIntensity:.22}));beams=mk(b,new T.MeshBasicMaterial({vertexColors:true,transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,fog:false,toneMapped:false}))}
// หาจุดที่เดินไปถึงได้จริง: ไล่จากจุดเริ่มทีละครึ่งเมตร เลี่ยงของที่ชน แล้วเลือกจุดที่ห่างกัน
function spots(){const[x0,x1,z0,z1]=area(),Q=.5,W=Math.floor((x1-x0)/Q)+1,H=Math.floor((z1-z0)/Q)+1,D=new Int16Array(W*H).fill(-1),solid=[...SOLID.filter(s=>s.every(isFinite)),[npc.position.x,npc.position.z,1]];
 for(const[x,z,r]of solid)for(let a=Math.max(0,Math.ceil((x-r-x0)/Q));a<W&&x0+a*Q<x+r;a++)for(let b=Math.max(0,Math.ceil((z-r-z0)/Q));b<H&&z0+b*Q<z+r;b++)if(Math.hypot(x0+a*Q-x,z0+b*Q-z)<r)D[b*W+a]=-2;
 const p0=cam.position.clone(),mode0=mode,stay=m=>{const p=cam.position,x=x0+m%W*Q,z=z0+Math.floor(m/W)*Q;if(!PLACE[i].tick)return true;p.set(x,1.7,z);PLACE[i].tick(0,t/60);return Math.hypot(p.x-x,p.z-z)<.01};mode='walk';
 const st=Math.round((3-z0)/Q)*W+Math.round(-x0/Q),q=[st];D[st]=0;for(let h=0;h<q.length;h++){const n=q[h],a=n%W;for(const m of[a?n-1:-1,a<W-1?n+1:-1,n-W,n+W])if(m>=0&&m<W*H&&D[m]==-1){if(!stay(m)){D[m]=-2;continue}D[m]=D[n]+1;q.push(m)}}cam.position.copy(p0);mode=mode0;
 const far=Math.min(D[q[q.length-1]],90),free=q.map(n=>({x:x0+n%W*Q,z:z0+Math.floor(n/W)*Q,d:D[n]})).filter(p=>p.x>x0+.6&&p.x<x1-.6&&p.z>z0+.6&&p.z<z1-.6&&solid.every(([x,z,r])=>Math.hypot(p.x-x,p.z-z)>r+.35)),pick=[];
 let sd=i*97+13;const rr=()=>(sd=sd*16807%2147483647)/2147483647;
 for(const want of[.32,.62,.92].map(f=>f*far)){let best,score=-1e9;for(const p of free){const v=-Math.abs(p.d-want)*.35+Math.min(12,...pick.map(o=>Math.hypot(o.x-p.x,o.z-p.z)),Math.hypot(p.x,p.z-3))+rr()*3;if(v>score){score=v;best=p}}if(best)pick.push(best)}return pick}
const o3=new T.Object3D();
function place(){ // หลังวางกล้องแล้วเท่านั้น: area() ของบางเมืองขึ้นกับตำแหน่งผู้เล่น
 if(!inst)shapes();loadBook(i).catch(()=>{});found.hidden=true;hop=vy=0;Tea.place();gears=spots().map((p,k)=>({...p,k,s:got[i].has(k)?0:1}));world.add(inst,beams);draw(0)}
function draw(u){if(!inst)return;gears.forEach((g,k)=>{o3.position.set(g.x,(g.k==2?2.75:1.15)+Math.sin(u*2+k)*.09,g.z);o3.rotation.set(0,u*1.6+k,0);o3.scale.setScalar(Math.max(.0001,g.s));o3.updateMatrix();inst.setMatrixAt(k,o3.matrix);o3.position.y=0;o3.rotation.y=0;o3.updateMatrix();beams.setMatrixAt(k,o3.matrix)});inst.count=beams.count=gears.length;inst.instanceMatrix.needsUpdate=beams.instanceMatrix.needsUpdate=true}
const total=()=>got.reduce((n,g)=>n+g.size,0);
function pick(g){g.s=.999;got[i].add(g.k);save();[660,880,1320].forEach((f,n)=>setTimeout(()=>tone(f,f*1.01,.5,'triangle',.12),n*90));const all=got[i].size==gears.length,pg=FIND[i][g.k],at=i;if(all)setTimeout(()=>[523,659,784,1046].forEach((f,n)=>setTimeout(()=>tone(f,f,.6,'sine',.1),n*110)),400);
 loadBook(at).then(d=>{if(at!=i)return;const p=d.pages[pg-1];found.textContent='';if(p.img){const m=make('img','','',found);m.src='books/img/'+p.img;m.alt=''}make('b','',all?'ครบทุกชิ้นในเมืองนี้แล้ว!':`เฟืองเวลา ${got[i].size}/${gears.length}`,found);make('div','',p.cap||p.h,found);make('button','',isPc()?'R อ่านหน้านี้':'อ่านหน้านี้',found).onclick=()=>{found.hidden=true;openBook(at,pg-1)};found.hidden=true;void found.offsetWidth;found.hidden=false;findT=9}).catch(()=>{})}
let shown='';
function frame(dt,k){const w=walking(),u=t/60,nowT=performance.now();if(mode!='idle'&&mode!='end'&&clock&&!document.hidden)played+=Math.min(1000,nowT-lastT);lastT=nowT;
 // เดินด้วยปุ่ม: รวมสองปุ่มเป็นแนวเฉียง และไม่ให้เฉียงเร็วกว่าตรง
 let x=0,y=0;for(const q of held)if(MOVE[q]){x+=MOVE[q][0];y+=MOVE[q][1]}x=Math.sign(x);y=Math.sign(y);if(x||y){const l=Math.hypot(x,y);jx=x/l;jy=y/l;keyed=true}else if(keyed){jx=jy=0;keyed=false}if(!sheet.hidden||!full.hidden)jx=jy=0;
 const sprint=w&&(run||held.has('ShiftLeft')||held.has('ShiftRight'))&&Math.hypot(jx,jy)>.1;
 if(hop){hop+=vy*dt;vy-=12*dt;if(hop<=0){hop=vy=0;if(w)noise(.1,.4,220)}}
 const to=sprint?7:0;if(mode=='walk'){kick+=(to-kick)*(1-.88**k);if(Math.abs(kick)<.05)kick=0;const f=(cam.aspect<.8?82:68)+kick;if(Math.abs(cam.fov-f)>.02){cam.fov=f;cam.updateProjectionMatrix()}}else if(kick){kick=0;size()}
 if(document.pointerLockElement){if(!w){again1=true;document.exitPointerLock()}}else if(w&&again1){again1=false;if(isPc())try{const p=c.requestPointerLock();if(p&&p.catch)p.catch(()=>{})}catch(e){}}
 hold.hidden=!clock;dot.hidden=!(w&&document.pointerLockElement);move.hidden=!w;tally.hidden=!(mode=='walk'&&!face&&full.hidden);learn(w,sprint);Tea.tick(dt,w);
 if(!found.hidden&&((findT-=dt)<0||mode!='walk'||face))found.hidden=true;
 if(mode=='walk'||mode=='card'){draw(u);if(beams)beams.visible=!face;let near=null,nd=1e9;for(const g of gears){if(g.s<1){g.s=Math.max(0,g.s-dt*3);continue}const d=Math.hypot(g.x-cam.position.x,g.z-cam.position.z);if(d<nd){nd=d;near=g}}
  if(w&&near&&nd<1.15&&(near.k<2||hop>.35))pick(near);const arrow=(x,z)=>`<i style="transform:rotate(${Math.round((Math.atan2(x-cam.position.x,cam.position.z-z)+yaw)*180/Math.PI/6)*6}deg)">↑</i>`,far1=Math.round(Math.hypot(Tea.spot[0]-cam.position.x,Tea.spot[1]-cam.position.z)),txt=(near?`เฟืองเวลา ${got[i].size}/${gears.length} ${arrow(near.x,near.z)}<i>${near.k==2&&nd<1.8?'กระโดดเก็บ!':Math.round(nd)+' ม.'}</i>`:`เฟืองเวลา ${got[i].size}/${gears.length} ครบแล้ว`)+(Tea.cups.has(i)?'':`<br>ชาไทยป้า ${arrow(...Tea.spot)}<i>${far1} ม.</i>`);if(txt!=shown)tally.innerHTML=shown=txt}
 return(sprint?RUN:1)*Tea.boost()}

// ---------- ด่านสุดท้าย: ต่อเส้นเวลาจากเหตุไปหาผล ----------
const CHAIN=[['กาลิเลโอหันกล้องขึ้นฟ้า',1610,'หลักฐานจากการสังเกตของกาลิเลโอ เป็นฐานให้นิวตันเขียนกฎของธรรมชาติ'],['นิวตันพิมพ์กฎแรงโน้มถ่วง',1687,'เมื่อเข้าใจกฎของแรง คนก็เริ่มสร้างเครื่องจักรมาใช้พลังของธรรมชาติ'],['วัตต์ทำเครื่องจักรไอน้ำที่ประหยัดกว่าเดิม',1776,'เครื่องจักรไอน้ำเล็กลงและแรงขึ้น จนขึ้นไปวิ่งบนรางได้'],['เปิดทางรถไฟสต็อกตัน–ดาร์ลิงตัน',1825,'รถไฟและโรงงานทำให้เมืองโตเร็ว แต่แรงงานเด็กถูกเอาเปรียบ'],['กฎหมายห้ามโรงทอผ้าจ้างเด็กเล็ก',1833,'อุตสาหกรรมเดินหน้าต่อ และเริ่มมองหาพลังงานแบบใหม่'],['เอดิสันทำหลอดไฟที่ติดได้นาน',1879,'จากไฟฟ้า มาถึงคอมพิวเตอร์ อินเทอร์เน็ต และ AI ที่เราใช้วันนี้']];
function puzzle(){rolling++;face=false;who=null;use.hidden=joy.hidden=true;close();help.hidden=true;full.textContent='';full.hidden=false;const box1=make('div','line','',full);make('h2','','ต่อเส้นเวลา',box1);const msg=make('p','','แตะเหตุการณ์ที่เกิดก่อนไปหลัง ดูว่าสิ่งหนึ่งทำให้เกิดอีกสิ่งอย่างไร',box1),list=make('div','q','',box1);let at=0,miss=0,slip=false,first=0;
 const order=CHAIN.map((_,k)=>k);for(let k=5;k;k--){const j=Math.floor(Math.random()*(k+1));[order[k],order[j]]=[order[j],order[k]]}
 for(const k of order){const b=make('button','',CHAIN[k][0],list);b.onclick=()=>{if(k!=at){miss++;slip=true;b.classList.remove('no');void b.offsetWidth;b.classList.add('no');tone(220,110,.3,'square',.06);msg.textContent='ยังไม่ใช่ ลองคิดว่าอะไรต้องมีมาก่อน';return}
   b.className='ok';b.disabled=true;b.textContent=`ค.ศ. ${CHAIN[k][1]}  ${CHAIN[k][0]}`;b.style.order=at;msg.textContent=CHAIN[k][2];tone(500+at*90,700+at*120,.35,'triangle',.14);if(!slip)first++;slip=false;if(++at==6){won=true;chain=Math.max(chain,first);save();pass.remove();make('h2','',miss?`สำเร็จ! พลาดไป ${miss} ครั้ง`:'สมบูรณ์แบบ! ไม่พลาดเลย',box1);const go=make('button','','ดูคะแนนและแชร์ให้เพื่อน',box1);go.onclick=share;make('button','','ดูเครดิตท้ายเรื่อง',box1).onclick=credits;const end=make('button','','กลับไปเดินที่เชียงใหม่',box1);end.onclick=back;end.scrollIntoView()}}}
 const pass=make('div','alt','',box1);make('button','','ข้ามไปเครดิต',pass).onclick=credits;make('button','','กลับไปเดินที่เชียงใหม่',pass).onclick=back}
// กลับไปเดินต่อในเมืองสุดท้าย จากด่านเส้นเวลาหรือเครดิต
function back(){rolling++;full.hidden=true;shut();close();face=false;who=null;mode='walk'}

// ---------- เครดิตท้ายเรื่อง ----------
const rank=n=>n>=30?'ผู้พิทักษ์กาลเวลา':n>=20?'นักเดินทางข้ามเวลาตัวจริง':n>=10?'นักสำรวจอดีต':'ผู้โดยสารหน้าใหม่';
let rolling=0,music=0;
function credits(){close();help.hidden=true;hush();mode='end';joy.hidden=use.hidden=card.hidden=true;full.textContent='';full.hidden=false;const roll=make('div','roll','',full),foot=make('div','foot','',full),gap=()=>make('div','','',roll).style.height='70vh';
 const H=t=>make('h2','',t,roll),P=(...a)=>a.forEach(t=>make('p','',t,roll)),pic=(f,cap)=>{const m=make('img','','',roll);m.loading='lazy';m.src='books/img/'+f;m.alt=cap;m.onerror=()=>m.remove();make('small','',cap,roll)};
 make('button','','อ่านสมุดทั้ง 8 เล่ม',foot).onclick=openAll;make('button','','ต่อเส้นเวลา',foot).onclick=puzzle;make('button','','แชร์คะแนน',foot).onclick=share;make('button','','กลับเชียงใหม่',foot).onclick=back;make('button','','เล่นใหม่ตั้งแต่ต้น',foot).onclick=again;
 gap();make('h1','','รถไฟข้ามเวลา',roll);P('ปฏิวัติวิทยาศาสตร์และอุตสาหกรรม');if(TEAM.length){H('จัดทำโดย');P(...TEAM)}H('การเดินทางของคุณ');P(`ตราประทับ ${score} จาก 6 ดวง`,`เฟืองเวลา ${total()} จาก ${S.length*3} ชิ้น`,won?`เส้นเวลา ${chain} จาก 6 ข้อ`:'ยังไม่ได้ต่อเส้นเวลา',`ชาไทย ${Tea.cups.size} จาก ${S.length} แก้ว`,'เวลาที่เล่น '+spent());make('h2','',rank(points()),roll);
 pic('1-moons.jpg','ดวงจันทร์สี่ดวงที่กาลิเลโอเห็นในปี 1610');H('บุคคลจริงในเรื่อง');P('กาลิเลโอ กาลิเลอี (1564–1642)','ไอแซก นิวตัน (1642–1727)','เจมส์ วัตต์ (1736–1819)','จอร์จ สตีเฟนสัน (1781–1848)','โทมัส เอดิสัน (1847–1931)');
 pic('5-children.jpg','เด็กในโรงปั่นด้าย ภาพถ่ายปี 1909');H('ตัวละครสมมติ');P('แมรี่ เด็กโรงงาน','นายสถานี','ป้าขายชาไทย');
 pic('4-opening.jpg','วันเปิดทางรถไฟสต็อกตัน–ดาร์ลิงตัน ปี 1825 ภาพวาดภายหลัง');H('บทและเสียง');P('บทพูดแต่งขึ้นจากข้อมูลประวัติศาสตร์','เสียงพากย์สร้างด้วย AI (Google Gemini TTS)','เขียนโปรแกรมและเรียบเรียงข้อมูลโดยใช้ AI (Claude) ช่วย');
 H('โมเดลและพื้นผิว');P('ตัวละคร รถไฟ และสิ่งของ ดัดแปลงจากผลงานของ Polyfork (CC BY 4.0)','ต้นไม้ โดย LOLIPOP (CC BY 4.0)','พื้นผิวและท้องฟ้า CC0');
 H('เสียงประกอบ (Freesound, CC0)');P('Fission9 · joseph.larralde · olver · loganzsound · NenadSimic','rubberduckie · dersinnsspace · felix.blume · ProductionNow','kangaroovindaloo · Lunardrive · Nox_Sound · sengjinn');const q=make('p','','',roll),a=make('a','','เปิดเครดิตฉบับเต็ม',q);a.href='CREDITS.txt';a.target='_blank';a.rel='noopener';
 pic('0-khuntan.jpg','ทางรถไฟสายเหนือช่วงขุนตาน จากหนังสือปี 1927');H('ที่มาของข้อมูลและภาพ');const src=make('div','','',roll);
 Promise.all(S.map((_,n)=>loadBook(n).catch(()=>null))).then(all=>all.forEach((d,n)=>{if(!d)return;make('h2','',`${S[n].y} · ${d.title}`,src);for(const s of d.sources)anchor(s.t,s.u,make('small','','',src));for(const f of d.photos)anchor(`ภาพ: ${f.title} โดย ${f.by}, ${f.lic}`,f.u,make('small','','',src))}));
 H('ขอบคุณที่ร่วมเดินทาง');P('อดีตไม่ได้หายไปไหน มันพาเรามาถึงวันนี้');make('div','','',roll).style.height='45vh';
 let y=0,last=0,hold=0;const id=++rolling,wait=()=>hold=performance.now()+2500;for(const e of['pointerdown','wheel','touchmove'])roll.addEventListener(e,wait,{passive:true});
 const step=n=>{if(id!=rolling||full.hidden)return;const dt=Math.min(.05,(n-last)/1000);last=n;if(n<hold||!book.hidden)y=roll.scrollTop;else if(!matchMedia('(prefers-reduced-motion:reduce)').matches){y+=dt*46;roll.scrollTop=y}requestAnimationFrame(step)};requestAnimationFrame(step);tune(id)}
// ทำนองกล่องดนตรีสั้น ๆ แต่งขึ้นสำหรับเกมนี้
function tune(id){clearInterval(music);const N=[392,494,587,784,740,587,494,440,392,523,659,784,659,587,494,0,330,392,494,659,587,494,392,330,294,440,523,659,587,440,392,0];let k=0;music=setInterval(()=>{if(paused)return;if(id!=rolling||full.hidden){clearInterval(music);return}if(!book.hidden)return;const f=N[k%32];if(f)tone(f,f*.999,1.4,'sine',.05);if(k%8==0)tone(f/2||196,f/2||196,2.6,'triangle',.05);k++},430)}
// ---------- คะแนนและการแชร์ ----------
const points=()=>score+total()+(won?6:0),spent=()=>{const s=Math.round(played/1000);return s<60?s+' วินาที':Math.floor(s/60)+' นาที '+s%60+' วินาที'};
const url=()=>LINK||(location.protocol=='https:'&&!/claude/.test(location.hostname)?location.href.split(/[?#]/)[0]:'');
const text=()=>`รถไฟข้ามเวลา (Time Train)\nตราประทับ ${score}/6 · เฟืองเวลา ${total()}/${S.length*3} · เส้นเวลา ${chain}/6\nเวลาที่เล่น ${spent()}\nได้ฉายา “${rank(points())}” มาลองทำให้ดีกว่านี้กัน!`;
// ภาพคะแนน: ฉากปัจจุบันเป็นพื้นหลัง ไม่มีชื่อผู้เล่นหรือข้อมูลส่วนตัว
function poster(){const[k,g]=canvas(1080,1350),W=1080,mid=(s,y,f,c)=>{g.font=f;g.fillStyle=c;g.fillText(s,W/2,y,W-120)};g.fillStyle='#120c06';g.fillRect(0,0,W,1350);
 try{R.render(scene,cam);const q=Math.max(W/c.width,760/c.height);g.save();g.beginPath();g.rect(0,0,W,760);g.clip();g.drawImage(c,(W-c.width*q)/2,(760-c.height*q)/2,c.width*q,c.height*q);g.restore()}catch(e){}
 const d=g.createLinearGradient(0,0,0,760);d.addColorStop(0,'#120c0699');d.addColorStop(.45,'#120c0655');d.addColorStop(1,'#120c06');g.fillStyle=d;g.fillRect(0,0,W,762);g.strokeStyle='#c9973f';g.lineWidth=8;g.strokeRect(24,24,W-48,1302);g.textAlign='center';g.textBaseline='alphabetic';
 g.shadowColor='#000';g.shadowBlur=22;mid('รถไฟข้ามเวลา',250,'700 142px Charm','#ffe08a');mid('Time Train',372,'700 92px "Dancing Script"','#fff6e0');g.shadowBlur=0;
 [['ตราประทับ',score,6],['เฟืองเวลา',total(),S.length*3],['เส้นเวลา',chain,6]].forEach(([n,v,m],x)=>{const X=60+x*326;g.fillStyle='#fff6e0';g.beginPath();g.moveTo(X+20,620);g.arcTo(X+306,620,X+306,900,20);g.arcTo(X+306,900,X,900,20);g.arcTo(X,900,X,620,20);g.arcTo(X,620,X+306,620,20);g.fill();g.fillStyle='#7a2e12';g.font='700 46px Sarabun';g.fillText(n,X+153,690);g.fillStyle='#231500';g.font='700 116px Sarabun';g.fillText(v,X+153,815);g.fillStyle='#8a6a42';g.font='700 40px Sarabun';g.fillText('จาก '+m,X+153,872)});
 mid('เวลาที่เล่น '+spent(),1000,'700 56px Sarabun','#fff6e0');mid('ฉายา: '+rank(points()),1110,'700 72px Charm','#ffe08a');mid(`ดื่มชาไทยไป ${Tea.cups.size} แก้ว`,1190,'400 42px Sarabun','#e9c9a0');mid(url().replace(/^https:\/\/|\/$/g,'')||'ปฏิวัติวิทยาศาสตร์และอุตสาหกรรม',1275,'400 38px Sarabun','#c9b089');
 // กรอบขาวเป็นส่วนหนึ่งของรูป รูปที่แชร์จึงเหมือนที่เห็น
 const F=26,[p,h]=canvas(W+F*2,1350+F*2);h.fillStyle='#fffaf0';h.fillRect(0,0,p.width,p.height);h.drawImage(k,F,F);return p}
// แชร์เป็นรูปภาพ ไม่ใช่ข้อความ: ในแอป Claude ใช้ downloads (บน iPhone จะเปิดหน้าต่างแชร์), บนเว็บทั่วไปใช้หน้าต่างแชร์ของเครื่อง, ถ้าไม่มีทั้งคู่ให้บันทึกรูป
let saver=null;try{window.claude.use('downloads').then(d=>saver=d,()=>{})}catch(e){}
function share(){const data=poster().toDataURL('image/jpeg',.9),name='time-train.jpg';sheet.textContent='';const o=make('div','in','',sheet);make('h2','','คะแนนของคุณ',o);const m=make('img','','',o);m.src=data;m.alt=text();const note=make('p','','',o),a=make('div','act','',o);
 const b=atob(data.split(',')[1]),u=new Uint8Array(b.length);for(let n=0;n<u.length;n++)u[n]=b.charCodeAt(n);const file=new File([u],name,{type:'image/jpeg'});
 const native=()=>{try{return navigator.canShare&&navigator.canShare({files:[file]})}catch(e){return false}},hold=()=>note.textContent=isPc()?'คลิกขวาที่ภาพเพื่อบันทึก':'กดค้างที่ภาพเพื่อแชร์หรือบันทึก',keep=()=>{const l=make('a','','',o);l.href=data;l.download=name;l.click();l.remove();hold()};
 const send=make('button','main',native()||!isPc()?'แชร์รูปภาพ':'บันทึกรูปภาพ',a);send.onclick=async()=>{send.disabled=true;try{if(saver)await saver.save({filename:name,data:file});else if(native())await navigator.share({files:[file]});else keep()}catch(e){if(e.name!='AbortError'&&e.code!='declined')if(saver||/claude/.test(location.hostname))hold();else keep()}send.disabled=false};
 hold();make('button','','ปิด',a).onclick=shut;sheet.hidden=false;sheet.scrollTop=0}
// ---------- เก็บความคืบหน้าไว้ในเครื่องของผู้เล่น ----------
// Saved at every stop, answer, gear and cup, every 10 s and when the page is hidden. Storage can be missing or refuse: the game must work without it.
const KEY='time-train-save-1';let quizAt=-1;
const state=()=>({v:1,i,score,got:got.map(g=>[...g]),tea:[...Tea.cups],won,chain,played:Math.round(played),quizAt});
const fits=d=>!!d&&d.v==1&&Number.isInteger(d.i)&&d.i>=0&&d.i<S.length&&Array.isArray(d.got)&&Array.isArray(d.tea)&&(d.i>0||d.played>60000);
function save(){if(!clock||mode=='idle')return;try{localStorage.setItem(KEY,JSON.stringify(state()))}catch(e){}}
function saved(){let d=null;try{d=JSON.parse(localStorage.getItem(KEY))}catch(e){}if(!fits(d))try{d=window.claude.hot.data.game}catch(e){d=null}return fits(d)?d:null}
function restore(d){i=d.i;score=Math.min(6,+d.score||0);got.forEach((g,n)=>{g.clear();for(const k of d.got[n]||[])g.add(k)});Tea.reset();d.tea.forEach(n=>Tea.cups.add(n));won=!!d.won;chain=+d.chain||0;played=+d.played||0;quizAt=d.quizAt;clock=true}
try{window.claude.hot.snapshot(()=>({game:clock?state():null}))}catch(e){}
setInterval(()=>{if(!paused&&!document.hidden)save()},10000);addEventListener('pagehide',save);document.addEventListener('visibilitychange',()=>{if(document.hidden)save()});
function lost(){save();pause(true);atMenu=true;sheet.textContent='';const o=make('div','in','',sheet);make('h2','','เครื่องหน่วยความจำไม่พอ',o);make('p','','เก็บความคืบหน้าไว้ให้แล้ว กดเพื่อโหลดเกมใหม่และเล่นต่อ',o);const m=make('div','menu','',o);make('button','main','โหลดแล้วเล่นต่อ',m).onclick=()=>location.reload();sheet.hidden=false}
function again(){rolling++;quizAt=-1;Tea.reset();played=0;chain=0;shut();full.hidden=true;got.forEach(g=>g.clear());won=false;score=0;i=0;show()}
const talk0=talk;talk=()=>{if((quizzed==world||quizAt==i)&&S[i].q){face=true;use.hidden=joy.hidden=true;jx=jy=0;choices()}else talk0()};
const more=()=>[[got[i].size<gears.length?`หาเฟืองต่อ (เหลือ ${gears.length-got[i].size})`:'เดินเล่นต่อ',()=>{quizzed=world;face=false;close()}]];
return{save,saved,restore,lost,asked(){quizAt=i;save()},more,frame,place,puzzle,credits,howto,share,back,get played(){return played},walk(){full.hidden=true;clock=true},get hop(){return hop}}})();
