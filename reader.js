// สมุดประวัติศาสตร์: เปิดทีละหน้า ข้อความและภาพอยู่ใน books/<สถานี>.json (วิธีเขียนอยู่ใน docs/city-brief.md)
const BOOKS={};
const loadBook=n=>BOOKS[n]?Promise.resolve(BOOKS[n]):fetch(`books/${n}.json`).then(r=>{if(!r.ok)throw 0;return r.json()}).then(d=>BOOKS[n]=d);
const make=(tag,cls,text,to)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(text)e.textContent=text;if(to)to.append(e);return e};
const anchor=(t,u,to)=>{const a=make('a','',t,to);if(/^https:\/\//.test(u)){a.href=u;a.target='_blank';a.rel='noopener'}return a};
function pageOf(p,to,d){make('h2','',p.h,to);if(p.img){const f=make('figure','',null,to),m=make('img','',null,f);m.loading='lazy';m.src='books/img/'+p.img;m.alt=p.cap||p.h;m.onerror=()=>f.remove();const k=make('figcaption','',p.cap||'',f),by=d.photos.find(x=>x.f==p.img);if(by)anchor(`ภาพ: ${by.by}, ${by.lic}`,by.u,make('small','','',k))}for(const t of p.t)make('p','',t,to)}
function sourcesOf(d,to){make('h3','','แหล่งข้อมูล',to);const a=make('ul','',null,to);for(const s of d.sources)anchor(s.t,s.u,make('li','',null,a));
 make('h3','','เครดิตภาพ (ย่อขนาดแล้ว)',to);const b=make('ul','',null,to);for(const f of d.photos){const li=make('li','',null,b);anchor(f.title,f.u,li);li.append(` โดย ${f.by}, ${f.lic}`)}}
// อ่านทุกเล่มต่อกันในหน้าเดียว มีสารบัญ ภาพ และที่มา
function openAll(){hush();noise(.35,.25,2500);book.hidden=false;book.textContent='';const old=onkeydown,shut=()=>{book.hidden=true;book.textContent='';onkeydown=old;noise(.2,.2,1500)};
 const x=make('button','bx','✕',book);x.setAttribute('aria-label','ปิดสมุด');x.onclick=shut;const leaf=make('div','leaf','กำลังเปิดสมุดทุกเล่ม…',book),bar=make('div','bar','',book);onkeydown=e=>{if(e.key=='Escape')shut()};
 Promise.all(S.map((_,n)=>loadBook(n).catch(()=>null))).then(all=>{if(book.hidden)return;leaf.textContent='';make('h2','','สมุดบันทึกการเดินทางทั้งหมด',leaf);const toc=make('ol','toc','',leaf),heads=[];
  all.forEach((d,n)=>{const li=make('li','',null,toc),go=make('button','',`ค.ศ. ${S[n].y} · ${d?d.title:S[n].p}`,li);go.onclick=()=>heads[n].scrollIntoView();
   const sec=heads[n]=make('section','',null,leaf);make('div','vol',`เล่ม ${n+1} · ค.ศ. ${S[n].y}`,sec);make('h1','',d?d.title:S[n].p,sec);if(!d){make('p','','เปิดเล่มนี้ไม่ได้ ลองใหม่เมื่อเน็ตดีขึ้น',sec);return}for(const p of d.pages)pageOf(p,sec,d);sourcesOf(d,sec)});
  const up=make('button','','สารบัญ',bar);up.onclick=()=>leaf.scrollTop=0;make('span','','ทั้งหมด 8 เล่ม',bar);make('button','','ปิดสมุด',bar).onclick=shut})}
function openBook(n,first=0){hush();noise(.35,.25,2500);book.hidden=false;book.textContent='';
 const el=make;
 const shut=()=>{book.hidden=true;book.textContent='';onkeydown=keys0;noise(.2,.2,1500)},keys0=onkeydown;
 const x=el('button','bx','✕',book);x.setAttribute('aria-label','ปิดสมุด');x.onclick=shut;const leaf=el('div','leaf','กำลังเปิดสมุด…',book),bar=el('div','bar','',book);
 const fail=()=>{const b=B[n];leaf.textContent='';el('h2','',`บันทึกปี ${S[n].y}`,leaf);for(const[h,t]of[['สาเหตุ',b[1]],['เรื่องราว',b[2]],['ผลถึงวันนี้',b[3]]])if(t){el('h3','',h,leaf);el('p','',t,leaf)}};
 loadBook(n).then(d=>{if(book.hidden)return;
  const P=[...d.pages,{end:1}],prev=el('button','','‹ ก่อนหน้า',bar),num=el('span','','',bar),nextB=el('button','','ถัดไป ›',bar);let k=0,sx=null;
  const show=(to,dir)=>{k=to;const p=P[k];leaf.textContent='';leaf.scrollTop=0;leaf.classList.remove('turn','back');void leaf.offsetWidth;if(dir)leaf.classList.add(dir>0?'turn':'back');
   if(p.end){el('h2','','ที่มาและเครดิตภาพ',leaf);sourcesOf(d,leaf)}
   else{if(!k)el('div','top',d.title,leaf);pageOf(p,leaf,d)}
   num.textContent=`${k+1} / ${P.length}`;prev.disabled=!k;nextB.textContent=k==P.length-1?'ปิดสมุด':'ถัดไป ›';const q=P[k+1];if(q&&q.img)new Image().src='books/img/'+q.img};
  const go=dir=>{if(dir>0&&k==P.length-1)return shut();if(k+dir<0)return;noise(.28,.22,2200);show(k+dir,dir)};
  prev.onclick=()=>go(-1);nextB.onclick=()=>go(1);onkeydown=e=>{if(e.key=='ArrowRight')go(1);else if(e.key=='ArrowLeft')go(-1);else if(e.key=='Escape')shut()};
  leaf.onpointerdown=e=>{sx=[e.clientX,e.clientY]};leaf.onpointerup=e=>{if(!sx)return;const a=e.clientX-sx[0],b=e.clientY-sx[1];sx=null;if(Math.abs(a)>60&&Math.abs(a)>2*Math.abs(b)&&!(a<0&&k==P.length-1))go(a<0?1:-1)};leaf.onpointercancel=()=>sx=null;
  show(first,0)}).catch(fail)}
