{
/* ───────── أدوات ───────── */
const $=s=>document.querySelector(s), KEY='hadeed.v1', DAY=864e5;
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const num=(v,d=1)=>(+v).toLocaleString('en-US',{maximumFractionDigits:d});
const N=(v,d)=>`<bdi>${num(v,d)}</bdi>`;
const sign=(v,d=1)=>`<bdi dir="ltr">${+(+v).toFixed(d)>0?'+':''}${num(v,d).replace('-0','0'===num(Math.abs(v),d)?'0':'-0')}</bdi>`;
const iso=(d=new Date)=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,0)}-${String(d.getDate()).padStart(2,0)}`;
const at=s=>{const[y,m,d]=s.split('-');return new Date(y,m-1,d)};
const ago=n=>{const d=new Date;d.setDate(d.getDate()-n);return iso(d)};
const df=o=>new Intl.DateTimeFormat('ar-OM-u-nu-latn-ca-gregory',o), dLong=df({weekday:'long',day:'numeric',month:'long'}), dShort=df({day:'numeric',month:'short'});
const day=s=>s==iso()?'اليوم':s==ago(1)?'أمس':dLong.format(at(s));
const uid=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const sum=(a,f)=>a.reduce((s,x)=>s+(+f(x)||0),0);
const by=(a,b)=>a.date<b.date?-1:a.date>b.date?1:0;
const count=(n,one,two,few,many)=>n==1?one:n==2?two:`${N(n)} ${n%100>=3&&n%100<=10?few:many}`;
const setsN=n=>count(n,'مجموعة واحدة','مجموعتان','مجموعات','مجموعة'), exN=n=>count(n,'تمرين واحد','تمرينان','تمارين','تمرينًا');
// بداية الأسبوع: الأحد
const weekOf=s=>{const d=at(s);d.setDate(d.getDate()-d.getDay());return iso(d)};
const inframe=(()=>{try{return self!==top}catch{return true}})();

/* ───────── البيانات ───────── */
const blank=()=>({v:1,demo:false,profile:null,program:{pid:'ppl',day:0},workouts:[],cardio:[],body:[],food:[],water:[],templates:[],customFoods:[],active:null,gear:null,myEx:[],plans:[],planEdit:null});
const LISTS=['workouts','cardio','body','food','water'];
function addDemo(s){
 const D=x=>({id:uid(),demo:1,...x}), ppl=PROGRAMS[0].days, start={bench:70,incdb:24,dbohp:20,lateral:9,pushdown:25,overext:20,row:60,latpull:55,cablerow:50,facepull:20,curl:27.5,hammer:12,squat:90,rdl:75,legpress:140,legcurl:40,calf:60,crunch:35};
 s.profile={sex:'m',age:28,height:178,activity:1.55,goal:'cut',goalWeight:78,cardioGoal:150,waterGoal:3000,rest:90};
 for(let i=0,n=69;n>=1;i++,n-=i%4==0?2:i%2?2:3){
  const d=ppl[i%3],wk=(69-n)/7;
  s.workouts.push(D({date:ago(n),name:d.name,min:58+i*7%19,ex:d.ex.map(([id,c,lo,hi])=>{const g=start[id]*(1+wk*.018),st=EX[id].eq=='db'?1:2.5,w=Math.round(g/st)*st;return{id,lo,hi,sets:Array.from({length:c},(_,k)=>({w,r:Math.max(lo,hi-k-(i+k)%2),ok:true}))}})}));
  s.program.day=(i+1)%3}
 for(let n=70;n>=0;n-=2){const w=84.6-(70-n)*.049+Math.sin(n*1.9)*.45;s.body.push(D({date:ago(n),weight:+w.toFixed(1),...(n%14==0?{neck:39,shoulders:+(121+(70-n)*.02).toFixed(1),chest:+(103+(70-n)*.012).toFixed(1),arm:+(36.5+(70-n)*.012).toFixed(1),forearm:29.5,waist:+(91.5-(70-n)*.072).toFixed(1),hip:+(101-(70-n)*.03).toFixed(1),thigh:+(58.5+(70-n)*.006).toFixed(1),calf:38}:{})}))}
 ['run','bike','run','walk','run','rope'].concat(['run','bike','run','walk','run','run','bike','run','walk']).forEach((t,i)=>{const n=1+i*4,min={run:32-i%3*3,bike:45,walk:50,rope:15}[t],km={run:+((32-i%3*3)/(5.7+i*.05)).toFixed(1),bike:17,walk:4.6}[t]||'';s.cardio.push(D({date:ago(n),type:t,min,km,hr:{run:152,bike:138,walk:112,rope:158}[t],kcal:Calc.cardioKcal(t,min,km,82)}))});
 const F=(n,g,meal,d=0)=>{const f=FOODS.find(f=>f.n==n);s.food.push(D({date:ago(d),meal,n,g,k:f.k*g/100,p:f.p*g/100,c:f.c*g/100,f:f.f*g/100}))};
 [0,1,2].forEach(d=>{F('شوفان جاف',60,'فطور',d);F('بيضة كاملة',150,'فطور',d);F('موز',118,'فطور',d);F('صدر دجاج مشوي',200,'غداء',d);F('أرز أبيض مطبوخ',220,'غداء',d);F('سلطة خضراء',150,'غداء',d);if(d){F('سمك كنعد مشوي',180,'عشاء',d);F('بطاطس مسلوقة',250,'عشاء',d);F('زبادي يوناني قليل الدسم',170,'سناك',d)}});
 s.water.push(D({date:iso(),ml:1500}));
 LISTS.forEach(l=>s[l].sort(by));s.demo=true;return s}
const dropDemo=s=>LISTS.forEach(l=>s[l]=s[l].filter(x=>!x.demo));
let S;
try{S=JSON.parse(localStorage.getItem(KEY))}catch{}
S=S?{...blank(),...S}:addDemo(blank());
if(S.demo){const day=S.program,seen=S.profile;dropDemo(S);addDemo(S);S.program=day;S.profile=seen}
regEx();
let saveBad=false;
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));saveBad=false}catch{if(!saveBad)toast('تعذّر الحفظ في هذا المتصفح. انسخ نسخة احتياطية من «ملفي».',0,'bad');saveBad=true}};
// حالة العرض فقط
const U={metric:'weight',date:iso(),muscle:'',q:'',fq:'',limit:8};

/* ───────── حسابات من السجل ───────── */
const series=k=>S.body.filter(b=>b[k]).map(b=>({t:+at(b.date),v:+b[k],date:b.date}));
const latest=k=>series(k).at(-1)?.v;
const kg=()=>latest('weight')||75;
const goals=()=>Calc.targets(S.profile,kg());
// نسبة الدهون: المُدخلة يدويًا أولًا وإلا من القياسات
const bfOf=b=>+b.bf||Calc.bodyFat(S.profile.sex,S.profile.height,+b.neck,+b.waist,+b.hip);
function metric(k){
 if(k=='bf'||k=='lean'){let w=null;return S.body.flatMap(b=>{w=+b.weight||w;const f=bfOf(b);return f&&(k=='bf'||w)?[{t:+at(b.date),date:b.date,v:k=='bf'?f:w*(1-f/100)}]:[]})}
 return series(k)}
const done=e=>e.sets.filter(s=>s.ok&&+s.r>0);
const vol=w=>sum(w.ex,e=>sum(done(e),s=>s.w*s.r));
const nsets=w=>sum(w.ex,e=>done(e).length);
const prev=(id,before)=>{for(let i=S.workouts.length;i--;){const w=S.workouts[i];if(w.id==before)continue;const e=w.ex.find(e=>e.id==id);if(e&&done(e).length)return{w,sets:done(e)}}};
const best=e=>Math.max(0,...done(e).map(s=>Calc.e1rm(+s.w,+s.r)));
const record=(id,skip)=>Math.max(0,...S.workouts.filter(w=>w.id!=skip).flatMap(w=>w.ex.filter(e=>e.id==id).map(best)));
function muscleSets(){const m={},from=ago(6);S.workouts.filter(w=>w.date>=from).forEach(w=>w.ex.forEach(e=>{const x=EX[e.id],n=done(e).length;m[x.m]=(m[x.m]||0)+n;x.sec.forEach(k=>m[k]=(m[k]||0)+n/2)}));return m}
// اقتراح الوزن: زد عندما تكتمل كل المجموعات عند أعلى تكرار
function suggest(id,lo,hi){const p=prev(id);if(!p)return{w:'',txt:''};
 const w=Math.max(...p.sets.map(s=>+s.w)),u=EX[id],top=p.sets.filter(s=>+s.w==w);
 if(w&&hi&&top.every(s=>+s.r>=hi)){const st=u.eq=='db'?1:2.5;return{w:w+st,txt:`زد ${num(st)} كجم: أكملت ${num(hi)} تكرارات في كل مجموعات المرة السابقة`}}
 return{w,txt:''}}
/* ───────── صالتي: المعدات المتاحة وبدائل التمارين ───────── */
function regEx(){S.myEx.forEach(e=>EX[e.id]=e)}
const allEx=()=>[...EXERCISES,...S.myEx.filter(e=>!e.hidden)];
const GEAR_ALL=[...GEAR.free,...GEAR.mach].map(g=>g[0]);
// يتاح التمرين إن توفر أحد بدائل معداته كاملًا. قبل تحديد الصالة كل التمارين متاحة
const can=e=>!S.gear||!e.need||e.need.split('|').some(a=>a.split('+').every(g=>S.gear.includes(g)));
// بديل التمرين غير المتاح: من نمط الحركة نفسه بترتيب التفضيل، ثم من العضلة نفسها
const swap=(id,used=[])=>{const e=EX[id];if(!e||can(e))return id;const ok=x=>x!=id&&EX[x]&&can(EX[x])&&!used.includes(x);return(PATTERNS[e.pat]||[]).find(ok)||allEx().map(x=>x.id).find(x=>ok(x)&&EX[x].m==e.m)||null};
// يوم البرنامج بعد استبدال ما لا يتوفر في صالتك؛ sw: البديل ← الأصل
const fit=d=>{const sw={},ex=[];d.ex.forEach(([id,c,lo,hi])=>{if(!EX[id])return;const s=swap(id,ex.map(x=>x[0]));if(!s)return;if(s!=id)sw[s]=id;const u=!!EX[s].unit;ex.push(u==!!EX[id].unit?[s,c,lo,hi]:[s,c,u?30:12,u?60:15])});return ex.length?{...d,ex,sw}:d};
const plans=()=>[...S.plans,...PROGRAMS];
const program=()=>{let p=plans().find(p=>p.id==S.program.pid);if(!p||!p.days.some(d=>d.ex.length))p=PROGRAMS[0];const days=p.days.filter(d=>d.ex.length);return{...p,days:S.gear?days.map(fit):days}};
const curPlan=()=>S.plans.find(x=>x.id==S.planEdit);
const nextDay=()=>{const p=program();return p.days[S.program.day%p.days.length]};

/* ───────── رسوم ───────── */
const PC={25:['#e0243d',210,34],20:['#0b1a6b',210,30],15:['#ffd21f',190,27],10:['#18a05a',164,24],5:['#f4f5fa',122,18],2.5:['#e0243d',96,14],1.25:['#c9cede',76,11]};
function barbell(total){
 const{out}=Calc.plates(total);let x=150,g='';
 for(const p of out){const[c,h,w]=PC[p],y=130-h/2;g+=`<g><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="${c}"/><path d="M${x+6} ${y}h${Math.max(0,w-12)}a6 6 0 0 1 6 6v${h*.16}h-${Math.max(12,w)}v-${h*.16}a6 6 0 0 1 6-6z" fill="#fff" opacity=".22"/><path d="M${x} ${y+h*.74}h${w}v${h*.26-6}a6 6 0 0 1-6 6h-${Math.max(0,w-12)}a6 6 0 0 1-6-6z" fill="#060b2e" opacity=".28"/>${p>=5?`<text x="${x+w/2}" y="136" text-anchor="middle" font-size="${p>=10?16:14}" font-weight="800" fill="${p==15||p==5?'#11142a':'#fff'}">${p}</text>`:''}</g>`;x+=w+3}
 return`<svg viewBox="0 0 430 260" preserveAspectRatio="xMinYMid meet" style="direction:ltr" role="img" aria-label="بار محمّل بوزن ${num(total)} كجم"><rect y="123" width="142" height="14" fill="#c9cede"/><rect y="123" width="142" height="5" fill="#fff"/><path d="${Array.from({length:14},(_,i)=>`M${i*8} 137l8-14M${i*8} 123l8 14`).join('')}" stroke="#7d86a8" stroke-width="1"/><rect x="136" y="110" width="12" height="40" rx="3" fill="#9aa3c0"/><rect x="148" y="118" width="${Math.max(235,x-120)}" height="24" rx="3" fill="#b9c0d6"/><rect x="148" y="118" width="${Math.max(235,x-120)}" height="8" rx="3" fill="#eef0f8"/>${g}${out.length?`<rect x="${x}" y="106" width="17" height="48" rx="4" fill="#11142a"/><path d="M${x+8} 106v-20h16" stroke="#11142a" stroke-width="6" fill="none" stroke-linecap="round"/>`:''}</svg>`}
const perSide=t=>{const{out,rest}=Calc.plates(t);return(out.length?`كل جهة: ${out.map(p=>N(p,2)).join(' + ')} كجم`:'البار فقط')+(rest>.01?`، ويبقى ${N(rest,2)} كجم لا تكفيه الأقراص`:'')};
function bodyMap(side,fill,base='var(--m0)'){
 const h=`<path d="${BODY.base}" fill="${base}"/>`+BODY[side].map(([m,d])=>`<path d="${d}" fill="${fill(m)}"><title>${MUSCLES[m]}</title></path>`).join('');
 return`<svg viewBox="28 4 144 372" role="img" aria-label="${side=='front'?'العضلات من الأمام':'العضلات من الخلف'}"><ellipse cx="100" cy="27" rx="15" ry="19" fill="${base}"/>${h}<g transform="matrix(-1 0 0 1 200 0)">${h}</g>${side=='front'?'<path d="M102 130h15M102 150h15M102 170h13M98 130H83M98 150H83M98 170H85" stroke="var(--bg)" stroke-width="1.5"/>':''}</svg>`}
let charts=[];
const chart=(draw,label)=>{const id='ch'+charts.length;charts.push([id,draw]);return`<div class="chart" id="${id}" role="img" aria-label="${label}"></div>`};
const nice=(lo,hi,n=4)=>{if(hi-lo<1e-9){lo-=.5;hi+=.5}const r=(hi-lo)||1,p=10**Math.floor(Math.log10(r/n)),st=[1,2,2.5,5,10].map(x=>x*p).find(s=>r/s<=n+.5);const a=Math.floor(lo/st)*st,o=[];for(let v=a;v<hi+st-1e-9;v+=st)o.push(+v.toFixed(6));return o};
function hover(el,xs,text,mark){const tip=el.querySelector('.tip');
 el.onpointermove=e=>{const b=el.getBoundingClientRect(),x=e.clientX-b.left;let i=0;xs.forEach((v,k)=>{if(Math.abs(v-x)<Math.abs(xs[i]-x))i=k});tip.hidden=false;tip.innerHTML=text(i);const h=tip.offsetWidth/2;tip.style.left=Math.min(b.width-h,Math.max(h,xs[i]))+'px';mark(i)};
 el.onpointerleave=()=>{tip.hidden=true;mark(-1)}}
function line(pts,{unit='',trend=false,goal}={}){return el=>{
 const W=el.clientWidth,H=el.clientHeight,L=40,R=52,T=30,B=28,tr=trend?Calc.trend(pts):pts,vals=pts.map(p=>p.v).concat(goal?[goal]:[]),tk=nice(Math.min(...vals),Math.max(...vals)),a=tk[0],z=tk.at(-1),t0=pts[0].t,t1=pts.at(-1).t;
 const X=t=>t1==t0?(W+L-R)/2:L+(t-t0)/(t1-t0)*(W-L-R),Y=v=>T+(z-v)/(z-a)*(H-T-B),xs=pts.map(p=>X(p.t)),nl=Math.max(2,Math.min(6,Math.floor(W/110))),end=tr.at(-1);
 el.innerHTML=`<svg>${tk.map(v=>`<path d="M${L} ${Y(v)}H${W-R}" stroke="var(--line)"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${num(v)}</text>`).join('')}${t1==t0?'':Array.from({length:nl},(_,i)=>{const t=t0+(t1-t0)*i/(nl-1);return`<text x="${X(t)}" y="${H-6}" text-anchor="middle" direction="rtl">${dShort.format(t)}</text>`}).join('')}
 ${goal?`<path d="M${L} ${Y(goal)}H${W-R}" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${L+6}" y="${Y(goal)-6}" style="fill:var(--ok);font-weight:700">الهدف ${num(goal)}</text>`:''}
 ${trend?pts.map((p,i)=>`<circle cx="${xs[i]}" cy="${Y(p.v)}" r="4" fill="var(--mark)" opacity=".35"/>`).join(''):''}
 <path d="M${tr.map(p=>X(p.t)+' '+Y(p.v)).join('L')}" fill="none" stroke="var(--mark)" stroke-width="${trend?3:2}" stroke-linejoin="round"/>${trend||pts.length>20?'':pts.map((p,i)=>`<circle cx="${xs[i]}" cy="${Y(p.v)}" r="4.5" fill="var(--mark)" stroke="var(--bg)" stroke-width="2"/>`).join('')}
 <circle cx="${X(end.t)}" cy="${Y(end.v)}" r="6" fill="var(--mark)" stroke="var(--bg)" stroke-width="2"/><text x="${X(end.t)+10}" y="${Y(end.v)+5}" style="fill:var(--ink);font-weight:700;font-size:15px">${num(end.v)}</text><path class="cur" stroke="var(--ink)" stroke-width="1"/></svg><div class="tip" hidden></div>`;
 const cur=el.querySelector('.cur');hover(el,xs,i=>`${dShort.format(pts[i].t)}: ${N(pts[i].v)} ${unit}${trend?`، الاتجاه ${N(tr[i].v)}`:''}`,i=>cur.setAttribute('d',i<0?'':`M${xs[i]} ${T}V${H-B}`))}}
function columns(rows,{unit='',goal}={}){return el=>{
 const W=el.clientWidth,H=el.clientHeight,L=46,T=26,B=28,tk=nice(0,Math.max(...rows.map(r=>r.v),goal||0,1)),z=tk.at(-1),Y=v=>T+(z-v)/z*(H-T-B),st=(W-L)/rows.length,w=Math.min(40,st*.6),xs=rows.map((_,i)=>L+st*(i+.5));
 el.innerHTML=`<svg>${tk.map(v=>`<path d="M${L} ${Y(v)}H${W}" stroke="var(--line)"/><text x="${L-6}" y="${Y(v)+4}" text-anchor="end">${num(v)}</text>`).join('')}${rows.map((r,i)=>{const y=Y(r.v),h=H-B-y,q=Math.min(4,h);return`<path class="b" d="M${xs[i]-w/2} ${H-B}v${-(h-q)}q0 ${-q} ${q} ${-q}h${w-2*q}q${q} 0 ${q} ${q}v${h-q}z" fill="${goal&&r.v>=goal?'var(--ok)':'var(--mark)'}"/>${st>44||(rows.length-1-i)%2==0?`<text x="${xs[i]}" y="${H-7}" text-anchor="middle" direction="rtl">${r.l}</text>`:''}`}).join('')}${goal?`<path d="M${L} ${Y(goal)}H${W}" stroke="var(--ok)" stroke-width="1.5" stroke-dasharray="5 5"/><text x="${L+4}" y="${Y(goal)-6}" style="fill:var(--ok);font-weight:700">الهدف ${num(goal)}</text>`:''}</svg><div class="tip" hidden></div>`;
 const bs=el.querySelectorAll('.b');hover(el,xs,i=>`أسبوع ${rows[i].l}: ${N(rows[i].v)} ${unit}`,k=>bs.forEach((b,i)=>b.style.opacity=k<0||k==i?1:.4))}}
function weeks(list,f,n=8){const o=[],d=at(weekOf(iso()));for(let i=n;i--;){const x=new Date(d);x.setDate(x.getDate()-7*i);const k=iso(x);o.push({l:dShort.format(x),v:sum(list.filter(e=>weekOf(e.date)==k),f)})}return o}

/* ───────── قطع الواجهة ───────── */
const empty=t=>`<p class="empty">${t}</p>`;
/* الأيقونات: لكل إجراء رمز ثابت أينما ظهر */
const IP={play:'M8 5.5v13l10.5-6.5z',plus:'M12 5v14M5 12h14',check:'M5 12.5l4.5 4.5L19 7',edit:'M4 20h4L19 9l-4-4L4 16zM14 6l4 4',trash:'M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3',chat:'M4 5h16v11H9l-5 4z',copy:'M9 9h11v11H9zM5 15H4V4h11v1',share:'M14 4h6v6M20 4l-9 9M18 14v6H4V6h6',heart:'M12 20s-7.5-4.6-7.5-10.2A4.2 4.2 0 0 1 12 7.3a4.2 4.2 0 0 1 7.5 2.5C19.5 15.4 12 20 12 20z',info:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zM12 11v6M12 7.5v.5',next:'M15 5l-7 7 7 7',prev:'M9 5l7 7-7 7',up:'M12 19V5M6 11l6-6 6 6',down:'M6 9l6 6 6-6',x:'M6 6l12 12M18 6L6 18',skip:'M17 5l-8 7 8 7zM6 5v14',dl:'M12 4v11M7 10l5 5 5-5M5 20h14',drop:'M12 3.5s6 6.8 6 10.9a6 6 0 0 1-12 0C6 10.3 12 3.5 12 3.5z',scale:'M4 4h16v16H4zM8.5 10.5a5 5 0 0 1 7 0L12 13',spark:'M12 3v5M12 16v5M3 12h5M16 12h5M6 6l3 3M15 15l3 3M6 18l3-3M15 9l3-3',undo:'M9 14L4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3',repeat:'M4 11a8 8 0 0 1 14-5M18 2v4h-4M20 13a8 8 0 0 1-14 5M6 22v-4h4',mark:'M6 3h12v18l-6-4.5L6 21z',star:'M12 3l2.7 5.6 6.1.8-4.4 4.3 1.1 6.1L12 16.9l-5.5 2.9 1.1-6.1-4.4-4.3 6.1-.8z',flag:'M5 21V4h12l-2.5 4L17 12H5',adown:'M12 5v14M6 13l6 6 6-6',warn:'M12 4l9 16H3zM12 10v4M12 17v.5',dumb:'M2 12h20M6 7v10M9 5v14M15 5v14M18 7v10',food:'M7 3v7a2 2 0 0 1-4 0V3M5 12v9M17 3c-3 2-3 8 0 10v8',timer:'M12 9v4l3 2M9 2h6M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16z'};
const ico=n=>IP[n]?`<svg class="i${n=='play'||n=='star'?' f':''}" viewBox="0 0 24 24" aria-hidden="true"><path d="${IP[n]}"/></svg>`:'';
const AI={startDay:'play',startTpl:'play',start:'play',startEmpty:'plus',repeatW:'repeat',finish:'flag',share:'chat',shareCopy:'copy',copy:'copy',copyLink:'copy',copyPrev:'copy',sharePlan:'share',rm:'trash',rmPlan:'trash',rmMyEx:'trash',rmEx:'trash',rmDay:'trash',pRm:'trash',wipe:'trash',wipe2:'trash',editPlan:'edit',editW:'edit',foodPick:'food',foodNew:'plus',water:'drop',unwater:'undo',addSet:'plus',pickEx:'plus',addEx:'plus',planEx:'plus',addDay:'plus',pAdd:'plus',newPlan:'plus',myExForm:'plus',genPlan:'spark',program:'check',health:'dl',download:'dl',viewW:'next',more:'down',pUp:'up',upEx:'up',cancelW:'x',saveTpl:'mark',plus:'plus',skip:'skip',takePlan:'dl',exInfo:'info',bodyForm:'scale',cardioForm:'heart'};
// رمز الزر من إجرائه، والتعديل بالقلم أينما كان؛ ic رمز صريح ولا يصير خاصية data
const icOf=(a,d)=>d.id&&/^(bodyForm|cardioForm|myExForm|foodAmt)$/.test(a)?'edit':a=='fday'?(d.n<0?'prev':'next'):AI[a];
const B=(a,t,c='',{ic,...d}={})=>`<button type="button" class="${c}" data-a="${a}"${Object.entries(d).map(([k,v])=>` data-${k}="${esc(v)}"`).join('')}>${ico(ic??icOf(a,d))}${t}</button>`;
const fact=(t,v,s)=>`<div><dt>${t}</dt><dd>${v}</dd><p>${s}</p></div>`;
/* ألوان الحالة: هدف يُبلغ (reach) يخضرّ عند بلوغه؛ وحدّ لا يُتجاوز (limit) يخضرّ قربه ويصفرّ إذا تجاوزته قليلًا ويحمرّ إذا تجاوزته كثيرًا */
const state=(v,max,kind='reach')=>{if(!max)return'';const r=v/max;return kind=='limit'?(r>1.15?'bad':r>1.05?'warn':r>=.9?'ok':''):r>=1?'ok':''};
const stIco=s=>s=='ok'?ico('check'):s?ico('warn'):'';
const pct=(v,max)=>Math.round(Math.max(0,Math.min(100,max?v/max*100:0)));
// k مفتاح ثابت يجعل الشريط يتحرك من قيمته السابقة عند إعادة الرسم
const meter=(t,v,max,dm='',u='',kind,k)=>{const s=state(v,max,kind),p=pct(v,max);return`<div class="meter${s?' '+s:''}"${dm?` data-d="${dm}"`:''}${k?` data-k="${k}" data-v="${p}"`:''}><div><span>${t}</span><span>${stIco(s)}${N(v,0)} من ${N(max,0)} ${u}</span></div><i><b class="fl" style="width:${p}%"></b></i></div>`};
// محيط الدائرة 100 بالضبط، فالإزاحة = 100 − النسبة
const ring=p=>`<svg class="rg" viewBox="0 0 36 36" aria-hidden="true"><circle class="tr" cx="18" cy="18" r="15.9155"/><circle class="fl" cx="18" cy="18" r="15.9155" stroke-dasharray="100" stroke-dashoffset="${100-p}"${p?'':' visibility="hidden"'}/></svg>`;
// بطاقة هدف: حلقة بلون القسم تمتلئ، وتخضرّ عند بلوغ الهدف، وتحمرّ عند تجاوز الحد. الضغط يفتح القسم
const tile=({d,k,href,t,v,s,val,max,kind,mid})=>{const st=state(val,max,kind),p=pct(val,max);return`<a class="tile${st?' '+st:''}" data-d="${d}" href="${href}" data-k="${k}" data-v="${p}"><span class="rw">${ring(p)}<span>${st?stIco(st):mid??`${p}%`}</span></span><b>${t}</b><span class="tv">${v}</span><small>${s}</small></a>`};
const chip=(t,c='',i='')=>`<span class="chip ${c}">${ico(i)}${t}</span>`;
// اتجاه الوزن: أخضر إن كان يقترب من هدفك، وأحمر إن كان يبتعد عنه
const wDir=(rate,cur,goal)=>rate==null?'':Math.abs(rate)<.05?chip('ثابت هذا الأسبوع'):chip(`${rate<0?'ينزل':'يزيد'} ${num(Math.abs(rate),2)} كجم أسبوعيًا`,goal&&Math.abs(cur-goal)>.2?((rate<0)==(goal<cur)?'ok':'bad'):'',rate<0?'adown':'up');
// تصنيف نسبة الدهون عند ACE
const bfCat=(v,sex)=>{const t=sex=='f'?[14,21,25,32]:[6,14,18,25];return v<t[0]?['أقل من الصحي','warn']:v<t[1]?['رياضية','ok']:v<t[2]?['لياقة جيدة','ok']:v<t[3]?['متوسطة','']:['مرتفعة','bad']};
// شدة الكارديو بمعيار منظمة الصحة العالمية: رمادي لا يُحتسب، أخضر بدقيقة، برتقالي بدقيقتين
const IB=[['خفيفة','لا تُحسب'],['متوسطة','تُحسب بدقيقة'],['عالية','تُحسب بدقيقتين']];
const iBand=c=>{const m=Calc.met(c.type,c.min,c.km,c.lvl);return m>=6?2:m>=3?1:0};
// زر يؤكد نجاحه بنفسه: يخضرّ مع ✓ لحظات ثم يعود
const flashed=new WeakMap;
const flash=(el,t)=>{if(!flashed.has(el))flashed.set(el,el.innerHTML);el.innerHTML=ico('check')+t;el.classList.add('done');setTimeout(()=>{if(el.isConnected&&flashed.has(el)){el.innerHTML=flashed.get(el);el.classList.remove('done');flashed.delete(el)}},2500)};
// أكواب الماء: الممتلئ بلون الماء، والضغط على كوب فارغ يضيف 250 مل
const CUP='<svg viewBox="0 0 24 28" aria-hidden="true"><path class="w" d="M6.7 11h10.6l-1 13.1a1.6 1.6 0 0 1-1.6 1.5H9.3a1.6 1.6 0 0 1-1.6-1.5z"/><path class="g" d="M4.5 3h15l-1.6 21.2a2 2 0 0 1-2 1.8H8.1a2 2 0 0 1-2-1.8z"/></svg>';
const cups=(w,g)=>{const n=Math.min(16,Math.max(1,Math.ceil(g/250))),f=Math.floor(w/250);return`<div class="cups">${Array.from({length:n},(_,i)=>`<button type="button" class="cup${i<f?' on':''}" id="cup${i}" data-a="cup" data-n="${i}" aria-label="${i<f?`الكوب ${i+1} ممتلئ: تراجع عن آخر إضافة`:`الكوب ${i+1}: أضف 250 مل`}">${CUP}</button>`).join('')}</div>`};
const chips=(a,items,cur)=>`<div class="chips">${items.map(([k,t])=>`<button type="button" data-a="${a}" data-v="${k}" aria-pressed="${k==cur}">${t}</button>`).join('')}</div>`;
const inp=(n,t,v='',o='')=>`<label>${t}<input id="f-${n}" name="${n}" type="number" inputmode="decimal" step="any" min="0" value="${esc(v)}" ${o}></label>`;
const sel=(n,t,items,cur)=>`<label>${t}<select id="f-${n}" name="${n}">${items.map(([k,l])=>`<option value="${k}"${k==cur?' selected':''}>${l}</option>`).join('')}</select></label>`;
const dateIn=v=>`<label>التاريخ<input id="f-date" name="date" type="date" value="${v||iso()}" max="${iso()}" required></label>`;
const head=t=>`<div class="row sp" style="flex-wrap:nowrap"><h2>${t}</h2><button type="button" class="x" data-a="close" aria-label="إغلاق">✕</button></div>`;
// النافذة بلون قسم الإجراء الذي فتحها، وإلا بلون الصفحة
const DLG={pickEx:'str',finish:'str',viewW:'str',share:'str',exInfo:'str',repeatW:'str',editW:'str',saveTpl:'str',myExForm:'str',genPlan:'str',pAdd:'str',sharePlan:'str',addEx:'str',planEx:'str',offer:'str',cardioForm:'car',bodyForm:'body',health:'body',foodPick:'food',foodAmt:'food',foodNew:'food',portion:'food'};
const open=(h,dm)=>{const d=$('#dlg');d.innerHTML=h;d.dataset.d=dm||DLG[U.act]||document.body.dataset.d||'today';if(!d.open)d.showModal();d.scrollTop=0};
const close=()=>$('#dlg').close();
// نوع الإشعار يحدد رمزه ولونه: ok تمّ، warn تنبيه، bad خطأ، del حذف يمكن التراجع عنه، pr رقم قياسي، info معلومة
let tt;function toast(t,undo,k){k||=/^(تم الحذف|حُذف|أُلغي|أُخفي)/.test(t)?'del':'ok';const e=$('#toast');e.className='toast '+k;e.innerHTML=ico({ok:'check',warn:'warn',bad:'x',del:'trash',pr:'star',info:'info'}[k])+`<span>${t}</span>`+(undo?`<button type="button">${ico('undo')}تراجع</button>`:'');if(undo)e.lastChild.onclick=()=>{undo();save();e.innerHTML='';render()};e.style.animation='none';e.offsetWidth;e.style.animation='';clearTimeout(tt);tt=setTimeout(()=>e.innerHTML='',undo?8000:k=='pr'?6000:4000)}
const pic=(id,k='b',c='')=>EX[id]&&!EX[id].v3?mapPic(EX[id],c):`<img class="${c}" src="img/${id}-${k}.webp" alt="" width="320" height="320" loading="lazy">`;
// تمرين بلا مجسم ثلاثي الأبعاد: خريطة العضلات من الأمام والخلف بألوان المجسم
const mapPic=(e,c='')=>{const f=s=>m=>m==e.m&&!(e.part=='rear'&&s=='front')?'#f0213f':e.sec.includes(m)?'#ff9a86':'#c3c9dd';return`<span class="mpic ${c}" aria-hidden="true">${bodyMap('front',f('front'),'#c3c9dd')}${bodyMap('back',f('back'),'#c3c9dd')}</span>`};
// ما يلزم التمرين من معدات، بأسمائها
const gearOf=e=>e.mine?esc(e.gear||'جهاز'):e.need?e.need.split('|').map(a=>a.split('+').map(g=>GEAR_NAME[g]).join(' و')).join('، أو '):'وزن الجسم';
// نص يكتبه المستخدم أو يصل في رابط: بلا رموز HTML
const has=(o,k)=>typeof k=='string'&&Object.hasOwn(o,k);
const clean=(s,n=60)=>(typeof s=='string'||typeof s=='number'?String(s):'').replace(/[<>&"'`\\]/g,'').replace(/\s+/g,' ').trim().slice(0,n);
const daysN=n=>count(n,'يوم واحد','يومان','أيام','يومًا');
const txt=(n,t,v='',o='')=>`<label>${t}<input id="f-${n}" name="${n}" maxlength="40" value="${esc(v)}" ${o}></label>`;
// صورتا البداية والنهاية، أو صورة واحدة لتمارين الثبات
const pair=(e,t='div')=>`<${t} class="pair${e.one||!e.v3?' one':''}">${!e.v3?mapPic(e):e.one?pic(e.id):pic(e.id,'a')+pic(e.id)}</${t}>`;
const wRow=w=>`<li><span class="ic" data-d="str">${ico('dumb')}</span><div><b>${esc(w.name)}</b><br><span class="s">${day(w.date)}، ${N(w.min,0)} دقيقة، ${setsN(nsets(w))}${vol(w)?`، ${N(vol(w),0)} كجم حجم`:''}</span></div>${B('viewW','التفاصيل','',{id:w.id})}</li>`;
const pace=c=>c.km?(['bike'].includes(c.type)?`${N(c.km/c.min*60)} كم/س`:(p=>`<bdi>${Math.floor(p/60)}:${String(p%60).padStart(2,0)}</bdi> د/كم`)(Math.round(c.min/c.km*60))):'';
const cName=c=>{const t=CARDIO[c.type];if(!t)return'كارديو';const n=t.lv.filter(Boolean).length;return t.ar+(n>1&&!Calc.bySpeed(c.type,c.min,c.km)?'، '+LEVELS[Calc.lvl(c.type,c.lvl)]:'')};
// خيارات الشدة المتاحة لنوع الكارديو، مع وصف يساعد على الاختيار
const lvOpts=(type,cur,short)=>{const l=Calc.lvl(type,cur);return CARDIO[type].lv.map((x,i)=>x?`<option value="${i}"${i==l?' selected':''}>${LEVELS[i]}${x[1]&&!short?': '+x[1]:''}</option>`:'').join('')};
// السعرات إجمالية: تشمل حرق الراحة، والصافي ما يزيد عليه
const netK=c=>Math.max(0,Math.round(c.kcal-Calc.restKcal(c.min,kg())));
const cRow=c=>`<li><span class="ic" data-d="car">${ico('heart')}</span><div><b>${cName(c)}</b> ${(b=>chip('شدة '+IB[b][0],'i'+b))(iBand(c))}<br><span class="s">${[day(c.date),N(c.min)+' دقيقة',c.km&&N(c.km,2)+' كم',pace(c),c.hr&&'نبض '+N(c.hr),N(c.kcal,0)+' سعرة'].filter(Boolean).join('، ')}</span></div>${B('cardioForm','تعديل','',{id:c.id})}</li>`;

/* ───────── الصفحات ───────── */
const V={};
V.today=()=>{
 const d=nextDay(),a=S.active,lead=d.ex.find(([id])=>EX[id].eq=='bar'),sg=lead&&suggest(lead[0],lead[2],lead[3]).w,g=sg||20,t=goals(),eaten=S.food.filter(f=>f.date==iso()),k=sum(eaten,f=>f.k),wk=weekOf(iso()),wp=series('weight'),tr=Calc.trend(wp),rate=Calc.weekly(tr),cm=sum(S.cardio.filter(c=>weekOf(c.date)==wk),Calc.who),wn=S.workouts.filter(w=>weekOf(w.date)==wk).length,p=S.profile,ms=new Set(d.ex.map(([id])=>EX[id].m));
 const left=t.k-k,togo=wp.length&&p.goalWeight?tr.at(-1).v-p.goalWeight:null,eta=togo&&rate&&togo*rate<0?Math.abs(togo/rate):0;
 const pr=sum(eaten,f=>f.p),wa=sum(S.water.filter(x=>x.date==iso()),x=>x.ml),dw=Math.min(6,program().days.length),gw=p.goalWeight,cw=wp.length?tr.at(-1).v:0,w0=wp.length?wp[0].v:0,span=gw&&wp.length?w0-gw:0;
 return`<section class="band hero${lead?'':' body'}"><div><p>${a?'تمرين جارٍ الآن':dLong.format(new Date)}</p><h1>${esc(a?a.name:d.name)}</h1>
 <p>${a?`أنجزت ${setsN(nsets(a))} حتى الآن.`:`${exN(d.ex.length)}، تبدأ بـ${EX[d.ex[0][0]].ar}${sg&&lead==d.ex[0]?` بوزن <b>${N(g,2)} كجم</b>`:''}.`}</p>${lead?`<p class="s">${sg?perSide(g):'لا سجل لهذا التمرين بعد: ابدأ بالبار وحده ثم زد تدريجيًا.'}</p>`:''}
 <div class="row">${a?`<a class="btn go" href="#workout">${ico('play')}أكمل التمرين</a>`:B('startDay','ابدأ التمرين','go')}${B('share','انسخ للواتساب')}<a class="btn" href="#workout">${a?'التفاصيل':'غيّر التمرين'}</a></div></div>
 <figure>${lead?barbell(g):`<div class="map">${['front','back'].map(s=>bodyMap(s,m=>ms.has(m)?'#ffd21f':'#8fa3f5','#4a68e8')).join('')}</div>`}</figure></section>
 <section class="sec"><div class="row sp"><h2>أهدافك</h2><a href="#profile">عدّل الأهداف</a></div><div class="tiles">
 ${tile({d:'str',k:'tw',href:'#workout',t:'تمارين الأسبوع',v:`${N(wn)} <small>من ${N(dw)}</small>`,s:wn>=dw?'اكتمل هدف الأسبوع':`بقي ${count(dw-wn,'تمرين واحد','تمرينان','تمارين','تمرينًا')}`,val:wn,max:dw})}
 ${tile({d:'car',k:'tc',href:'#cardio',t:'كارديو الأسبوع',v:`${N(cm,0)} <small>من ${N(p.cardioGoal,0)} دقيقة</small>`,s:cm>=p.cardioGoal?'اكتمل هدف الأسبوع':`بقي ${N(p.cardioGoal-cm,0)} دقيقة`,val:cm,max:p.cardioGoal})}
 ${tile({d:'food',k:'tk',href:'#food',t:'سعرات اليوم',v:`${N(k,0)} <small>من ${N(t.k,0)}</small>`,s:left<0?`فوق الهدف بـ${N(-left,0)} سعرة`:`بقي ${N(left,0)} سعرة`,val:k,max:t.k,kind:'limit'})}
 ${tile({d:'food',k:'tp',href:'#food',t:'بروتين اليوم',v:`${N(pr,0)} <small>من ${N(t.p,0)} غ</small>`,s:pr>=t.p?'بلغت هدف البروتين':`بقي ${N(t.p-pr,0)} غ`,val:pr,max:t.p})}
 ${tile({d:'water',k:'tm',href:'#food',t:'ماء اليوم',v:`${N(wa/1000,2)} <small>من ${N(p.waterGoal/1000,1)} لتر</small>`,s:wa>=p.waterGoal?'بلغت هدف الماء':`بقي ${count(Math.ceil((p.waterGoal-wa)/250),'كوب واحد','كوبان','أكواب','كوبًا')}`,val:wa,max:p.waterGoal})}
 ${tile({d:'body',k:'tg',href:'#body',t:'الوزن',v:wp.length?`${N(cw)} <small>كجم${gw?`، الهدف ${N(gw)}`:''}</small>`:'لا يوجد',s:wp.length?wDir(rate,cw,gw)||'سجّل وزنك أسبوعًا ليظهر الاتجاه':'سجّل أول وزن',val:span?(w0-cw)/span:0,max:span?1:0,mid:span?undefined:ico('scale')})}</div>
 <div class="row">${B('bodyForm','سجّل الوزن','qa',{d:'body'})}${B('foodPick','أضف وجبة','qa',{d:'food'})}${B('water','كوب ماء 250 مل','qa',{d:'water'})}${B('cardioForm','سجّل كارديو','qa',{d:'car'})}</div></section>
 <section class="sec tint two"><div data-d="body"><h2>${rate==null?'الوزن':Math.abs(rate)<.1?'وزنك ثابت':`وزنك ${rate<0?'ينزل':'يزيد'} ${N(Math.abs(rate),2)} كجم في الأسبوع`}</h2>
 ${wp.length?chart(line(wp,{unit:'كجم',trend:true,goal:p.goalWeight}),'مخطط الوزن')+'<div class="key"><span><i></i>الاتجاه</span><span><i class="dot"></i>القراءة اليومية</span></div>'+(eta?`<p>بهذا المعدل تصل إلى ${N(p.goalWeight)} كجم خلال ${count(Math.max(1,Math.round(eta)),'أسبوع','أسبوعين','أسابيع','أسبوعًا')} تقريبًا.</p>`:''):empty('سجّل أول وزن ليبدأ المخطط.')}</div>
 <div data-d="str">${muscles()}</div></section>
 <section class="sec"><div class="row sp"><h2>آخر النشاط</h2></div><ul class="list">${[...S.workouts.map(w=>[w.date,wRow(w)]),...S.cardio.map(c=>[c.date,cRow(c)])].sort((a,b)=>a[0]<b[0]?1:-1).slice(0,5).map(x=>x[1]).join('')||empty('لا نشاط بعد. ابدأ أول تمرين من الأعلى.')}</ul></section>`};
function muscles(){const m=muscleSets(),c=k=>{const v=m[k]||0;return`var(--m${v>=10?3:v>=5?2:v>0?1:0})`},low=Object.keys(MUSCLES).filter(k=>(m[k]||0)<5);
 return`<h2>عضلاتك في آخر 7 أيام</h2><div class="map">${[['front','أمام'],['back','خلف']].map(([s,t])=>`<figure>${bodyMap(s,c)}${t}</figure>`).join('')}</div><div class="scale">${[['لا شيء',0],['أقل من 5',1],['5 إلى 9',2],['10 فأكثر',3]].map(([t,i])=>`<span><i style="background:var(--m${i})"></i>${t}</span>`).join('')}<span>مجموعة لكل عضلة</span></div>${low.length&&low.length<12?`<p class="s">تحتاج اهتمامًا: ${low.map(k=>MUSCLES[k]).join('، ')}.</p>`:''}`}

V.workout=()=>{
 if(S.active)return activeView();
 const p=program(),d=nextDay();
 return`<section class="band"><div class="headline"><div style="display:grid;gap:10px"><h1>التمارين</h1><p>برنامجك «${esc(p.name)}»${p.coach?` من إعداد المدرب ${esc(p.coach)}`:''}، والتالي ${esc(d.name)}.</p></div><div class="row">${B('startDay','ابدأ '+esc(d.name),'go')}${B('startEmpty','تمرين فارغ')}<a class="btn ghost" href="#gym">${ico('dumb')}صالتي</a></div></div></section>
 <section class="sec"><div class="row sp"><h2>${esc(p.name)}</h2>${S.plans.some(x=>x.id==p.id)?`<div class="row">${B('editPlan','عدّل الجدول','',{id:p.id})}${B('sharePlan','شارك','',{id:p.id})}</div>`:''}</div><div class="cards">${p.days.map((x,i)=>`<article class="card"${i==S.program.day%p.days.length?' aria-current="true"':''}><h3>${esc(x.name)}</h3><ul class="day">${x.ex.map(([id,c,lo,hi])=>`<li><button type="button" data-a="exInfo" data-id="${id}">${pic(id)}<span>${EX[id].ar}<br><span class="s"><bdi dir="ltr">${c} × ${lo}-${hi}</bdi>${EX[id].unit?' ثانية':''}${x.sw?.[id]?`، بدل ${EX[x.sw[id]].ar}`:''}</span></span></button></li>`).join('')}</ul><div class="row">${B('startDay','ابدأ هذا اليوم','pri',{day:i})}${B('share','نسخ','',{day:i})}</div></article>`).join('')}</div>
 ${S.templates.length?`<h2>قوالبي</h2><ul class="list">${S.templates.map(t=>`<li><div><b>${esc(t.name)}</b><br><span class="s">${t.ex.map(e=>EX[e[0]].ar).join('، ')}</span></div><div class="row">${B('startTpl','ابدأ','pri',{id:t.id})}${B('rm','حذف','del',{list:'templates',id:t.id})}</div></li>`).join('')}</ul>`:''}</section>
 <section class="sec tint"><div class="row sp"><h2>جداولك والبرامج الجاهزة</h2><div class="row">${B('genPlan','أنشئ جدولًا من أجهزتي','pri')}${B('newPlan','جدول فارغ')}</div></div><div class="cards">${plans().map(x=>{const mine=S.plans.includes(x),cur=x.id==p.id,miss=S.gear?new Set(x.days.flatMap(d=>d.ex.map(e=>e[0])).filter(id=>EX[id]&&!can(EX[id]))).size:0;return`<article class="card"${cur?' aria-current="true"':''}><h3>${esc(x.name)}</h3><span class="s">${mine?[x.coach&&'أعدّه المدرب '+esc(x.coach),x.trainee&&'للمتدرب '+esc(x.trainee),daysN(x.days.length)].filter(Boolean).join('، '):x.level}</span><p>${mine?x.days.map(d=>esc(d.name)).join('، '):x.about}</p>${miss?`<p class="s">يُستبدل ${exN(miss)} بما يتوفر في صالتك.</p>`:''}<div class="row">${cur?'<b>برنامجك الحالي</b>':B('program','اختر','pri',{id:x.id})}${mine?B('editPlan','عدّل','',{id:x.id})+B('sharePlan','شارك','',{id:x.id}):''}</div></article>`}).join('')}</div></section>
 <section class="sec two"><div><h2>حجم التدريب الأسبوعي (كجم)</h2>${S.workouts.length?chart(columns(weeks(S.workouts,vol),{unit:'كجم'}),'حجم التدريب لكل أسبوع'):empty('يظهر بعد أول تمرين: مجموع الوزن × التكرار كل أسبوع.')}
 <h2>السجل</h2><ul class="list">${S.workouts.slice(-U.limit).reverse().map(wRow).join('')||empty('لا تمارين بعد.')}</ul>${S.workouts.length>U.limit?B('more','عرض المزيد'):''}</div>
 <div><h2>أعلى أرقامك (1RM تقديري)</h2><ul class="list">${records()||empty('سجّل مجموعة بوزن حتى 12 تكرارًا.')}</ul></div></section>
 <section class="sec tint"><h2>مكتبة التمارين</h2>${library('exInfo')}</section>`};
const records=()=>allEx().map(e=>[e,record(e.id)]).filter(x=>x[1]).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([e,v])=>`<li><div>${e.ar}</div><b>${N(v)} كجم</b>${B('exInfo','التقدم','link',{id:e.id})}</li>`).join('');
const library=act=>`<div class="libw"><label>ابحث<input id="exq" data-q="${act}" type="search" value="${esc(U.q)}" placeholder="بنش، squat، دمبل"></label>${chips('muscle',[['','الكل'],...Object.entries(MUSCLES)],U.muscle)}${S.gear?`<p class="s">${U.all?'تظهر كل التمارين.':'تظهر التمارين الممكنة بأجهزة صالتك.'} ${B('libAll',U.all?'اعرض الممكن فقط':'اعرض الكل','link',{act})}</p>`:''}<div id="lib">${libList(act)}</div></div>`;
const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'');
const libList=act=>{const q=norm(U.q),r=allEx().filter(e=>(U.all||can(e))&&(!U.muscle||e.m==U.muscle)&&norm(e.ar+' '+e.en+' '+EQUIP[e.eq]+' '+(e.gear||'')+' '+MUSCLES[e.m]+' '+musName(e)).includes(q));if(r.length&&act=='exInfo')return`<ul class="exs">${r.map(e=>`<li><button type="button" data-a="exInfo" data-id="${e.id}">${pair(e,'span')}<b>${e.ar}</b><span class="s">${musName(e)}، ${e.mine?esc(e.gear):EQUIP[e.eq]}</span></button></li>`).join('')}</ul>`;return r.length?`<ul class="list">${r.map(e=>`<li>${pic(e.id,'b','th')}<div><b>${e.ar}</b> <span class="s"><bdi>${e.en||''}</bdi></span><br><span class="s">${musName(e)}، ${e.mine?esc(e.gear):EQUIP[e.eq]}</span></div>${B(act,act=='exInfo'?'الشرح':'أضف','',{id:e.id})}</li>`).join('')}</ul>`:empty('لا نتيجة. جرّب اسمًا آخر أو اختر «الكل».')};

function activeView(){const a=S.active;
 return`<section class="band"><div class="headline"><div style="display:grid;gap:8px"><label style="color:#fff">اسم التمرين<input id="wname" value="${esc(a.name)}" maxlength="60" style="font-size:22px;font-weight:700"></label><p>${a.edit?'تعديل تمرين '+day(a.date):`بدأ منذ <bdi id="clock">${elapsed()}</bdi>`}، <span id="prog">${progress()}</span></p></div><div class="row">${B('finish',a.edit?'احفظ التعديل':'أنهِ التمرين','go')}${a.edit?'':B('share','انسخ للواتساب')}${B('cancelW',a.edit?'إلغاء التعديل':'تجاهل')}</div></div><div style="margin-top:18px">${meter('المجموعات المنجزة',nsets(a),sum(a.ex,e=>e.sets.length),'','','reach','ws')}</div></section>
 <section class="sec">${a.ex.map(exBlock).join('')||empty('أضف أول تمرين لتبدأ.')}<div>${B('pickEx','أضف تمرينًا','pri')}</div></section>`}
const elapsed=()=>{const m=Math.floor((Date.now()-S.active.start)/6e4);return m<60?`${m} دقيقة`:`${Math.floor(m/60)}:${String(m%60).padStart(2,0)} ساعة`};
const progress=()=>`المجموعات ${N(nsets(S.active))} من ${N(sum(S.active.ex,e=>e.sets.length))}، ${N(vol(S.active),0)} كجم`;
// pj: المجموعة التي تجاوزت أفضل رقم سابق لهذا التمرين، فتظهر بنجمة ذهبية
const exBlock=(e,i)=>{const x=EX[e.id],p=prev(e.id,S.active.id),u=x.unit?'ثوانٍ':'تكرار',dn=e.sets.filter(s=>s.ok).length,all=dn>0&&dn==e.sets.length,rec=record(e.id,S.active.id),ev=e.sets.map(s=>s.ok&&+s.w>0?Calc.e1rm(+s.w,+s.r):0),top=Math.max(0,...ev),pj=rec&&top>rec+.01?ev.indexOf(top):-1;
 return`<article class="exc"><div class="row sp"><button type="button" class="thb" data-a="exInfo" data-id="${e.id}" aria-label="شرح ${x.ar}">${pic(e.id,'b','th')}</button><div style="flex:1 1 180px"><h3>${x.ar} ${chip(`${num(dn)} من ${num(e.sets.length)}`,all?'ok':'',all?'check':'')}</h3><span class="s">${musName(x)}${e.hi?`، الهدف <bdi dir="ltr">${e.lo}-${e.hi}</bdi> ${u}`:''}${p?`، السابق ${p.sets.map(s=>`<bdi dir="ltr">${+s.w?num(s.w,2)+' × ':''}${s.r}</bdi>`).join('، ')}`:''}</span></div><div class="row">${B('exInfo','الشرح','link',{id:e.id})}${i?B('upEx','لأعلى','link',{i}):''}${B('rmEx','حذف','link del',{i})}</div></div>
 ${e.txt?`<p class="hint">${e.txt}</p>`:''}<div class="sets"><table><thead><tr><th>#</th><th>${x.eq=='bw'?'وزن إضافي':'كجم'}</th><th>${u}</th><th>تم</th><th></th></tr></thead><tbody>${e.sets.map((s,j)=>`<tr class="${s.ok?'ok':''}${j==pj?' pr':''}"><td${j==pj?' title="رقم قياسي جديد"':''}>${j==pj?ico('star'):j+1}</td>${['w','r'].map(k=>`<td><input id="s${i}-${j}${k}" data-set="${i},${j},${k}" type="number" inputmode="decimal" min="0" step="any" value="${esc(s[k])}" placeholder="${k=='w'?0:e.lo||''}" aria-label="${k=='w'?'الوزن':u}، المجموعة ${j+1}، ${x.ar}"></td>`).join('')}<td><button type="button" class="ck" id="k${i}-${j}" data-a="check" data-i="${i}" data-j="${j}" aria-pressed="${!!s.ok}" aria-label="تمت المجموعة ${j+1}">✓</button></td><td><button type="button" data-a="rmSet" data-i="${i}" data-j="${j}" aria-label="حذف المجموعة ${j+1}">✕</button></td></tr>`).join('')}</tbody></table></div><div>${B('addSet','أضف مجموعة','',{i})}</div></article>`};

V.cardio=()=>{const wk=weekOf(iso()),w=S.cardio.filter(c=>weekOf(c.date)==wk),m=sum(w,Calc.who),real=sum(w,c=>c.min),g=S.profile.cardioGoal,runs=S.cardio.filter(c=>c.type=='run'&&c.km>=1),bp=runs.length&&runs.reduce((a,b)=>b.min/b.km<a.min/a.km?b:a),lg=S.cardio.filter(c=>c.km).sort((a,b)=>b.km-a.km)[0],mx=Calc.maxHr(S.profile.age);
 return`<section class="band"><div class="headline"><div style="display:grid;gap:8px"><h1>الكارديو</h1><div class="big">${N(m,0)} <small>دقيقة نحو هدف الأسبوع</small></div><p>${real?`تمرنت ${N(real,0)} دقيقة. `:''}دقيقة الجهد العالي تُحسب بدقيقتين.</p></div>${B('cardioForm','سجّل كارديو','go')}</div><div style="margin-top:20px">${meter(m>=g?'اكتمل هدف الأسبوع':`بقي ${N(g-m,0)} دقيقة`,m,g,'','دقيقة','reach','cw')}</div></section>
 <section class="sec" style="padding-block-end:0"><p class="safety">${ico('warn')}<span><b>للسلامة:</b> ابدأ بإحماء 5 دقائق واختم بتهدئة. توقف فورًا واطلب المساعدة عند ألم الصدر أو الدوخة أو ضيق نفس غير معتاد. ومن لديه مرض مزمن أو انقطع طويلًا يستشير الطبيب قبل التمارين الشديدة.</span></p></section>
 <section class="sec two"><div><h2>دقائق الهدف في الأسبوع</h2>${S.cardio.length?chart(columns(weeks(S.cardio,Calc.who),{unit:'دقيقة',goal:g}),'دقائق الهدف لكل أسبوع')+'<div class="key"><span><i class="sq"></i>دون الهدف</span><span><i class="sq" style="background:var(--ok)"></i>بلغ الهدف</span></div>':empty('سجّل أول جلسة ليظهر المخطط.')}<p class="s">توصية منظمة الصحة العالمية للبالغين: من 150 إلى 300 دقيقة متوسطة الشدة في الأسبوع، أو من 75 إلى 150 دقيقة عالية الشدة، أو مزيج يعادلها. لذلك تُحسب دقيقة الجهد العالي (6 MET فأكثر، كالجري) بدقيقتين، ودقيقة الجهد المتوسط (من 3 إلى أقل من 6، كالمشي السريع) بدقيقة، ولا يُحتسب الجهد الخفيف.</p></div>
 <div><h2>أفضل أرقامك</h2><dl class="facts" style="grid-template-columns:repeat(2,minmax(0,1fr))">${bp?fact('أسرع جري',pace(bp),`${N(bp.km)} كم، ${day(bp.date)}`):''}${lg?fact('أطول مسافة',N(lg.km)+' <small>كم</small>',`${CARDIO[lg.type]?.ar||''}، ${day(lg.date)}`):''}${fact('مسافة هذا الأسبوع',N(sum(w,c=>c.km))+' <small>كم</small>',w.length?count(w.length,'جلسة واحدة','جلستان','جلسات','جلسة'):'لا جلسات بعد')}${fact('سعرات هذا الأسبوع',N(sum(w,c=>c.kcal),0),`إجمالية، منها ${N(sum(w,netK),0)} فوق حرق الراحة`)}</dl></div></section>
 <section class="sec tint two"><div><h2>السجل</h2><ul class="list">${S.cardio.slice(-U.limit).reverse().map(cRow).join('')||empty('لا جلسات بعد.')}</ul>${S.cardio.length>U.limit?B('more','عرض المزيد'):''}</div>
 <div><h2>مناطق النبض لعمر ${N(S.profile.age)}</h2><table><tbody>${[['إحماء واستشفاء',50,60],['حرق وتحمّل',60,70],['هوائي',70,80],['عتبة لاهوائية',80,90],['أقصى جهد',90,100]].map(([t,a,b],i)=>`<tr><td><i class="z z${i+1}"></i>${t}</td><td class="s"><bdi dir="ltr">${a}-${b}%</bdi></td><td><b><bdi dir="ltr">${Math.round(mx*a/100)}-${Math.round(mx*b/100)}</bdi></b></td></tr>`).join('')}</tbody></table><p class="s">أقصى نبض تقديري ${N(mx)} (208 − 0.7 × العمر). الفروق بين الأشخاص تصل إلى 10 نبضات أو أكثر.</p></div></section>
 <section class="sec"><h2>الأنواع وطريقة أدائها</h2><p class="s">رقم الجهد (MET) يبيّن كم يتضاعف حرقك عن الجلوس: 1 للراحة، ومن 3 إلى أقل من 6 جهد متوسط، و6 فأكثر جهد عالٍ. السعرات المعروضة إجمالية تشمل ما يحرقه جسمك في الراحة، نحو سعرة لكل كيلو من وزنك في الساعة، فلا تُضاف كاملة إلى سعرات يومك؛ الصافي هو ما يزيد على ذلك.</p>
 <p class="row" style="margin-top:12px">${IB.map(([t,s],i)=>chip(`${t}: ${s}`,'i'+i)).join('')}</p><div class="ctypes">${Object.entries(CARDIO).map(([k,c])=>`<div><h3>${c.ar}</h3><p class="s">${c.lv.map((x,i)=>x&&`<i class="dot i${x[0]>=6?2:x[0]>=3?1:0}"></i>${LEVELS[i]} <bdi>${num(x[0])}</bdi>${x[1]?` (${x[1]})`:''}`).filter(Boolean).join('، ')}${/^(run|walk|bike)$/.test(k)?'. مع المسافة تُحسب الشدة من السرعة':''}</p><p>${c.cue}</p></div>`).join('')}</div>
 <p class="s ref">المراجع: أرقام الجهد من <a href="https://pacompendium.com/adult-compendium/" target="_blank" rel="noopener">Adult Compendium of Physical Activities 2024</a>، والدقائق الأسبوعية من <a href="https://www.who.int/publications/i/item/9789240015128" target="_blank" rel="noopener">إرشادات منظمة الصحة العالمية 2020</a>، ومعادلات المشي والجري حسب السرعة من ACSM.</p></section>`};

const MET={weight:['الوزن','كجم'],bf:['نسبة الدهون','%'],lean:['الكتلة الصافية','كجم'],...Object.fromEntries(Object.entries(MEASURES).map(([k,v])=>[k,[v,'سم']]))};
V.body=()=>{const p=S.profile,w=series('weight'),bf=metric('bf').at(-1)?.v,ln=metric('lean').at(-1)?.v,b=w.length&&Calc.bmi(kg(),p.height),cur=metric(U.metric),[t,u]=MET[U.metric],adult=p.age>=18,cat=b<18.5?'أقل من الطبيعي':b<25?'طبيعي':b<30?'زيادة وزن':'سمنة',waist=latest('waist'),sh=latest('shoulders');
 return`<section class="band"><div class="headline"><div style="display:grid;gap:8px"><h1>الجسم</h1><div class="big">${w.length?N(kg()):'؟'} <small>كجم${w.length?'، '+day(w.at(-1).date):''}</small></div>${w.length>1?`<p>${wDir(Calc.weekly(Calc.trend(w)),Calc.trend(w).at(-1).v,p.goalWeight)}</p>`:''}</div><div class="row">${B('bodyForm','سجّل قياسًا','go')}${B('health','استورد من صحتي','ghost')}</div></div></section>
 <section class="sec"><dl class="facts">
 ${fact('نسبة الدهون',bf?`${N(bf)}% ${adult?chip(...bfCat(bf,p.sex)):''}`:'غير متاحة',bf?'هامش الخطأ 3 إلى 4 نقاط، والتصنيف من ACE':`أدخل الرقبة والخصر${p.sex=='f'?' والورك':''}`)}
 ${fact('الكتلة الصافية',ln?`${N(ln)} <small>كجم</small>`:'غير متاحة',ln?`كتلة الدهون ${N(ln*bf/(100-bf))} كجم`:'تحتاج الوزن ونسبة الدهون')}
 ${fact('مؤشر الكتلة BMI',b?N(b)+(adult?' '+chip(cat,b<18.5||b>=25&&b<30?'warn':b<25?'ok':'bad'):''):'غير متاح',!b?'سجّل وزنك':adult?'لا يميّز العضل من الدهون':'لمن دون 18 يُقرأ بمنحنيات النمو')}
 ${fact('مؤشر العضلات FFMI',ln?N(Calc.ffmi(ln,p.height)):'غير متاح',waist&&sh?`الأكتاف إلى الخصر ${N(sh/waist,2)}`:'يقيس الكتلة الصافية نسبة للطول')}</dl></section>
 <section class="sec tint"><div class="row sp"><h2>${t}</h2>${cur.length>1?`<p>${sign(cur.at(-1).v-cur[0].v)} ${u} منذ ${dLong.format(cur[0].t)}</p>`:''}</div>${chips('metric',Object.entries(MET).map(([k,v])=>[k,v[0]]),U.metric)}${cur.length?chart(line(cur,{unit:u,trend:U.metric=='weight',goal:U.metric=='weight'?p.goalWeight:0}),'مخطط '+t):empty(`لا قراءات لـ«${t}» بعد. سجّل قياسًا ليبدأ المخطط.`)}</section>
 <section class="sec two"><div><h2>القياسات</h2><table><thead><tr><th>الموضع</th><th>أول قياس</th><th>الآن</th><th>التغير</th></tr></thead><tbody>${Object.entries(MEASURES).map(([k,n])=>{const s=series(k);return`<tr><td>${n}</td><td>${s.length?N(s[0].v):'لا يوجد'}</td><td>${s.length?`<b>${N(s.at(-1).v)}</b>`:'لا يوجد'}</td><td>${s.length>1?(v=>k=='waist'?chip(sign(v),v<-.2?'ok':v>.2?'bad':''):sign(v))(s.at(-1).v-s[0].v):''}</td></tr>`}).join('')}</tbody></table><p class="s">بالسنتيمتر. قِس صباحًا قبل الأكل، والعضلة مرتخية، والشريط ملاصق دون ضغط. تغيّر الخصر أخضر إذا نقص وأحمر إذا زاد.</p></div>
 <div><h2>سجل القراءات</h2><ul class="list">${S.body.slice(-U.limit).reverse().map(b=>`<li><span class="ic">${ico('scale')}</span><div>${day(b.date)}<br><span class="s">${[b.weight&&N(b.weight)+' كجم',...Object.keys(MEASURES).filter(k=>b[k]).map(k=>MEASURES[k]+' '+N(b[k]))].filter(Boolean).join('، ')}</span></div>${B('bodyForm','تعديل','',{id:b.id})}</li>`).join('')||empty('لا قراءات بعد.')}</ul>${S.body.length>U.limit?B('more','عرض المزيد'):''}</div></section>`};

V.food=()=>{const d=U.date,l=S.food.filter(f=>f.date==d),t=goals(),k=sum(l,f=>f.k),w=sum(S.water.filter(x=>x.date==d),x=>x.ml),left=t.k-k;
 return`<section class="band"><div class="headline"><div style="display:grid;gap:8px"><h1>التغذية</h1><div class="big">${N(Math.abs(left),0)} <small>سعرة ${left<0?'فوق الهدف':'متبقية'}</small></div></div>${B('foodPick','أضف طعامًا','go')}</div><div style="margin-top:20px">${meter('أكلت',k,t.k,'','سعرة','limit','fk')}</div></section>
 <section class="sec two"><div><div class="row sp"><h2>${day(d)}</h2><div class="row">${B('fday','اليوم السابق','',{n:-1})}${d<iso()?B('fday','اليوم التالي','',{n:1}):''}</div></div>
 ${['فطور','غداء','عشاء','سناك'].map(m=>{const x=l.filter(f=>f.meal==m);return`<div class="row sp"><h3>${m} <span class="s">${x.length?N(sum(x,f=>f.k),0)+' سعرة':''}</span></h3>${B('foodPick','أضف','link',{meal:m})}</div>${x.length?`<ul class="list">${x.map(f=>`<li><div>${esc(f.n)}<br><span class="s">${f.g?N(f.g)+' غ، ':''}${N(f.k,0)} سعرة، ${N(f.p,0)} غ بروتين</span></div>${f.g?B('foodAmt','تعديل','',{id:f.id}):''}${B('rm','حذف','del',{list:'food',id:f.id})}</li>`).join('')}</ul>`:''}`}).join('')}
 ${l.length||d==iso()?'':B('copyPrev','انسخ وجبات اليوم الذي قبله')}</div>
 <div><h2>المغذيات</h2>${meter('بروتين',sum(l,f=>f.p),t.p,'','غ','reach','fp')}${meter('كربوهيدرات',sum(l,f=>f.c),t.c,'','غ','limit','fc')}${meter('دهون',sum(l,f=>f.f),t.f,'','غ','limit','ff')}<p class="s">البروتين هدف يخضرّ عند بلوغه. والكربوهيدرات والدهون حدّ: يخضرّ قرب الهدف، ويصفرّ إذا تجاوزته قليلًا، ويحمرّ إذا تجاوزته كثيرًا.</p>
 <div class="stack" data-d="water"><h2>الماء</h2>${meter('شربت',w,S.profile.waterGoal,'','مل','reach','fw')}${cups(w,S.profile.waterGoal)}<div class="row">${B('water','250 مل','qa')}${B('water','500 مل','qa',{ml:500})}${w?B('unwater','تراجع','link'):''}</div></div>
 <h2>كيف حُسب هدفك</h2><p>حرقك اليومي التقديري ${N(t.tdee,0)} سعرة (الأساسي ${N(t.bmr,0)}). ${t.minor?'لأن العمر أقل من 18، الهدف هو المحافظة دون عجز؛ راجع مختصًا قبل أي نظام لإنقاص الوزن.':{cut:'للتنشيف خُصم 20%.',keep:'الهدف المحافظة.',bulk:'لزيادة الكتلة أُضيف 10%.'}[S.profile.goal]} راقب اتجاه الوزن أسبوعين ثم عدّل.</p><a href="#profile">تغيير الهدف</a></div></section>`};

V.tools=()=>`<section class="band"><h1>الحاسبات</h1></section>
 <section class="sec two half"><div><h2>أقصى وزن لتكرار واحد (1RM)</h2><div class="grid">${inp('ow','الوزن (كجم)',80,'data-calc')}${inp('or','التكرارات',6,'data-calc max="12"')}</div><div id="o1"></div></div>
 <div><h2>أقراص البار</h2><div class="grid">${inp('pt','الوزن الكلي (كجم)',100,'data-calc max="400"')}<label>وزن البار<select id="f-pb" data-calc><option value="20">20 كجم</option><option value="15">15 كجم</option><option value="10">10 كجم</option></select></label></div><div id="o2"></div></div></section>
 <section class="sec tint two half"><div><h2>سعرات الكارديو</h2><div class="grid"><label>النوع<select id="f-ct" data-calc>${Object.entries(CARDIO).map(([k,v])=>`<option value="${k}">${v.ar}</option>`).join('')}</select></label><label>الشدة<select id="f-cl" data-calc data-t="run">${lvOpts('run',1,1)}</select></label>${inp('cm','الدقائق',30,'data-calc')}${inp('ck','المسافة (كم)',5,'data-calc')}</div><div id="o3"></div></div>
 <div><h2>نسبة الدهون من القياسات</h2><div class="grid">${inp('bn','الرقبة (سم)',latest('neck')||38,'data-calc')}${inp('bw','الخصر (سم)',latest('waist')||85,'data-calc')}${S.profile.sex=='f'?inp('bh','الورك (سم)',latest('hip')||98,'data-calc'):''}</div><div id="o4"></div></div></section>`;
function calc(){if(!$('#o1'))return;const v=k=>+$('#f-'+k)?.value||0,m=Calc.e1rm(v('ow'),v('or'));
 $('#o1').innerHTML=m?`<p class="out">${N(m)} كجم</p><table><thead><tr><th>الهدف</th><th>النسبة</th><th>الوزن</th></tr></thead><tbody>${[['قوة، 3 تكرارات',.91],['قوة، 5 تكرارات',.86],['كتلة، 8 تكرارات',.79],['كتلة، 10 تكرارات',.75],['تحمّل، 12 تكرارًا',.71]].map(([t,p])=>`<tr><td>${t}</td><td>${N(p*100,0)}%</td><td><b>${N(Math.round(m*p/2.5)*2.5)}</b> كجم</td></tr>`).join('')}</tbody></table>`:'<p class="err">أدخل وزنًا وتكرارات من 1 إلى 12؛ التقدير بعدها غير دقيق.</p>';
 const t=v('pt'),b=v('pb'),pl=Calc.plates(t,b);$('#o2').innerHTML=t<b||t>400?`<p class="err">أدخل وزنًا من ${b} إلى 400 كجم.</p>`:`<div class="band" style="border-radius:14px;padding:10px 0"><div style="max-width:430px">${barbell(t-b+20)}</div></div><p><b>كل جهة: ${pl.out.map(p=>N(p,2)).join(' + ')||'لا أقراص'}</b>${pl.rest>.01?`، ويبقى ${N(pl.rest,2)} كجم لا تكفيه الأقراص`:''}</p>`;
 {const ty=$('#f-ct').value,ls=$('#f-cl'),ck=$('#f-ck');if(ls.dataset.t!=ty){ls.dataset.t=ty;ls.innerHTML=lvOpts(ty,ls.value,1)}ls.closest('label').hidden=CARDIO[ty].lv.filter(Boolean).length<2;ck.closest('label').hidden=!CARDIO[ty].d;
  const km=CARDIO[ty].d?v('ck'):0,mt=Calc.met(ty,v('cm'),km,ls.value),k=Calc.cardioKcal(ty,v('cm'),km,kg(),ls.value);
  $('#o3').innerHTML=`<p class="out">${N(k,0)} سعرة</p><p class="s">إجمالية لوزن ${N(kg())} كجم، منها ${N(Math.max(0,k-Calc.restKcal(v('cm'),kg())),0)} فوق حرق الراحة. رقم الجهد ${N(mt)} MET${Calc.bySpeed(ty,v('cm'),km)?' من سرعتك':(d=>d?` (${d})`:'')(CARDIO[ty].lv[Calc.lvl(ty,ls.value)][1])}، شدة ${Calc.band(mt)}.</p><p>${(b=>chip(`${IB[b][0]}: ${IB[b][1]} في هدف الأسبوع`,'i'+b))(mt>=6?2:mt>=3?1:0)}</p>`}
 const f=Calc.bodyFat(S.profile.sex,S.profile.height,v('bn'),v('bw'),v('bh'));$('#o4').innerHTML=f?`<p class="out">${N(f)}% ${chip(...bfCat(f,S.profile.sex))}</p><p class="s">معادلة البحرية الأمريكية لطول ${N(S.profile.height)} سم. تقدير، لا تشخيص.</p>`:'<p class="err">تأكد من القياسات: الخصر يجب أن يكون أكبر من الرقبة.</p>'}

const profileForm=()=>{const p=S.profile;return`<form id="profile" class="form"><div class="grid">${sel('sex','الجنس',[['m','ذكر'],['f','أنثى']],p.sex)}${inp('age','العمر',S.demo?'':p.age,'required min="13" max="90"')}${inp('height','الطول (سم)',S.demo?'':p.height,'required min="120" max="230"')}${inp('weight','الوزن الآن (كجم)',S.demo?'':latest('weight')||'','required min="30" max="300"')}${inp('goalWeight','الوزن المستهدف (كجم)',S.demo?'':p.goalWeight,'min="35" max="250"')}</div>
 <div class="grid" style="--g:220px">${sel('goal','الهدف',[['cut','تنشيف وخسارة دهون'],['keep','محافظة'],['bulk','زيادة الكتلة العضلية']],p.goal)}${sel('activity','نشاطك الأسبوعي',[[1.2,'جلوس معظم اليوم'],[1.375,'خفيف، 1 إلى 3 أيام'],[1.55,'متوسط، 3 إلى 5 أيام'],[1.725,'عالٍ، 6 إلى 7 أيام']],p.activity)}</div>
 <div class="grid">${inp('cardioGoal','هدف الكارديو (دقيقة/أسبوع)',p.cardioGoal,'required')}${inp('waterGoal','هدف الماء (مل)',p.waterGoal,'required')}${inp('rest','الراحة بين المجموعات (ثانية)',p.rest,'required min="10" max="600"')}</div><div><button class="pri">${S.demo?'احفظ وابدأ بسجل فارغ':'احفظ'}</button></div></form>`};
V.profile=()=>`<section class="band"><h1>ملفي</h1></section><section class="sec">${S.demo?'<p>عند الحفظ تُحذف البيانات التجريبية ويبقى ما سجلته بنفسك.</p>':''}${profileForm()}</section>
 <section class="sec tint two half"><div><h2>نسخة احتياطية</h2><p>بياناتك محفوظة في هذا المتصفح فقط. خذ نسخة قبل تغيير الجهاز أو مسح بيانات المتصفح.</p><div class="row">${inframe?'':B('download','نزّل النسخة','pri')}${B('copy','انسخ كنص')}</div></div>
 <div><h2>استعادة</h2><form id="restore" class="form"><label>ملف النسخة<input id="f-file" type="file" accept=".json,application/json"></label><label>أو الصق النص<textarea id="f-json" name="json" rows="3" dir="ltr"></textarea></label><p class="err" id="rerr"></p><div class="row"><button class="pri">استعد</button>${B('wipe','احذف كل بياناتي','del')}</div></form></div></section>
 <section class="sec two half"><div><h2>تطبيق صحتي</h2><p>استورد وزنك ونسبة الدهون والخصر والطول وجلسات الكارديو من تطبيق صحتي في الآيفون.</p><div>${B('health','استورد من صحتي','pri')}</div></div><div><h2>صالتي</h2><p>حدّد أجهزة صالتك لتظهر التمارين الممكنة بها، ويُبنى جدولك منها.</p><div><a class="btn pri" href="#gym">${ico('dumb')}افتح صالتي</a></div></div></section>${legend()}`;
// معاني الألوان مكتوبة في التطبيق نفسه
const legend=()=>`<section class="sec tint"><h2>معاني الألوان</h2><p>لكل قسم لون ثابت أينما ظهر: في الشريط العلوي والأيقونات والمخططات والأزرار، على طريقة تطبيق صحتي. وألوان الحالة واحدة في كل الصفحات.</p>
 <div class="legend"><div><h3>الأقسام</h3><ul>${[['today','اليوم والملخص'],['str','التمارين والصالة والجداول'],['car','الكارديو والقلب'],['body','الجسم والوزن والقياسات'],['food','التغذية والسعرات'],['water','الماء'],['tool','الحاسبات والإعدادات']].map(([d,t])=>`<li data-d="${d}"><i class="sw"></i>${t}</li>`).join('')}</ul></div>
 <div><h3>الحالة</h3><ul><li>${chip('أخضر','ok','check')}بلغت الهدف، أو تمت المجموعة، أو تقترب من هدف وزنك</li><li>${chip('كهرماني','warn','warn')}تجاوزت الحد قليلًا</li><li>${chip('أحمر','bad','warn')}تجاوزت الحد كثيرًا، أو تبتعد عن هدف وزنك</li><li>${chip('ذهبي','pr','star')}رقم قياسي جديد</li></ul></div>
 <div><h3>شدة الكارديو</h3><ul>${IB.map(([t,s],i)=>`<li>${chip(t,'i'+i)}${s} في هدف الأسبوع</li>`).join('')}</ul></div>
 <div><h3>الأزرار</h3><ul><li><span class="btn go">${ico('play')}أصفر</span>الإجراء الرئيسي في الصفحة</li><li><span class="btn pri">${ico('check')}بلون القسم</span>حفظ أو تأكيد</li><li><span class="btn">رمادي</span>إجراء ثانوي</li><li><span class="btn del">${ico('trash')}أحمر</span>حذف، ويمكن التراجع عنه ثوانيَ</li></ul></div></div></section>`;

/* ───────── الإجراءات ───────── */
const A={};
A.close=close;
A.start=()=>open(`<div>${head('ابدأ ببياناتك')}<p class="s">تكفي دقيقة. تُحذف البيانات التجريبية ويبقى ما سجلته بنفسك.</p>${profileForm()}</div>`);
A.more=()=>{U.limit+=20;render()};
A.metric=d=>{U.metric=d.v;render()};
A.muscle=(d,el)=>{U.muscle=d.v;const b=el.parentElement,w=el.closest('.libw');b.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x==el));w.querySelector('#lib').innerHTML=libList(w.querySelector('#exq').dataset.q)};
A.libAll=(d,el)=>{U.all=!U.all;el.closest('.libw').outerHTML=library(d.act)};
A.program=d=>{const x=S.plans.find(p=>p.id==d.id);if(x&&!x.days.some(y=>y.ex.length))return toast('أضف تمرينًا واحدًا على الأقل إلى الجدول أولًا',0,'warn');S.program={pid:d.id,day:0};save();render();toast('تغيّر برنامجك')};
const begin=(name,ex,extra={})=>{S.active={id:uid(),date:iso(),start:Date.now(),name,ex:ex.map(([id,c,lo,hi])=>mk(id,c,lo,hi)),...extra};save();go('workout')};
const mk=(id,c=3,lo,hi)=>{const s=suggest(id,lo,hi);return{id,lo,hi,txt:s.txt,sets:Array.from({length:c},()=>({w:s.w||'',r:'',ok:false}))}};
const go=h=>{if(location.hash=='#'+h){render();scrollTo(0,0)}else location.hash=h};
A.startDay=d=>{const p=program(),i=d.day!=null?+d.day:S.program.day%p.days.length;S.program.day=i;begin(p.days[i].name,p.days[i].ex,{prog:p.id})};
A.startEmpty=()=>begin('تمرين حر',[]);
A.startTpl=d=>{const t=S.templates.find(t=>t.id==d.id);begin(t.name,t.ex)};
A.pickEx=()=>{U.q='';U.muscle='';open(`<div>${head('أضف تمرينًا')}${library('addEx')}</div>`)};
A.addEx=d=>{S.active.ex.push(mk(d.id));save();close();render();document.querySelectorAll('.exc').forEach((e,i,a)=>i==a.length-1&&e.scrollIntoView({block:'center'}))};
A.addSet=d=>{const s=S.active.ex[d.i].sets,l=s.at(-1);s.push({w:l?.w??'',r:'',ok:false});save();render()};
A.rmSet=d=>{const s=S.active.ex[d.i].sets,x=s.splice(d.j,1)[0];save();render();toast('حُذفت المجموعة',()=>s.splice(d.j,0,x))};
A.rmEx=d=>{const l=S.active.ex,x=l.splice(d.i,1)[0];save();render();toast('حُذف التمرين',()=>l.splice(d.i,0,x))};
A.upEx=d=>{const l=S.active.ex,i=+d.i;[l[i-1],l[i]]=[l[i],l[i-1]];save();render()};
// علامة ✓: تخضرّ المجموعة وتبدأ الراحة، وإن تجاوزت أفضل رقم سابق ظهرت نجمة ذهبية وإشعار
A.check=d=>{const e=S.active.ex[d.i],s=e.sets[d.j];if(!s.ok&&!(+s.r>0)){if(e.lo)s.r=e.lo;else{$(`#s${d.i}-${d.j}r`).focus();return toast('أدخل عدد التكرارات أولًا',0,'warn')}}
 s.ok=!s.ok;save();U.pop=`k${d.i}-${d.j}`;render();if(s.ok&&!S.active.edit){const rec=record(e.id,S.active.id),m=+s.w>0?Calc.e1rm(+s.w,+s.r):0,o=Math.max(0,...e.sets.filter(x=>x!=s&&x.ok&&+x.w>0).map(x=>Calc.e1rm(+x.w,+x.r)));navigator.vibrate?.(15);
  if(rec&&m>rec+.01&&m>o+.01){tone(.15,1046);setTimeout(()=>tone(.15,1318),150);toast(`رقم قياسي جديد في ${EX[e.id].ar}: ${num(m)} كجم (1RM تقديري)`,0,'pr')}else tone(0);rest(S.profile.rest)}};
A.cancelW=()=>{const a=S.active;S.active=null;stopRest();save();render();scrollTo(0,0);toast(a.edit?'أُلغي التعديل':'أُلغي التمرين',()=>S.active=a)};
A.finish=()=>{const a=S.active,ex=a.ex.map(e=>({id:e.id,lo:e.lo,hi:e.hi,sets:done(e).map(s=>({w:+s.w||0,r:+s.r,ok:true}))})).filter(e=>e.sets.length);
 if(!ex.length)return toast('علّم مجموعة واحدة على الأقل بعلامة ✓ ثم أنهِ التمرين',0,'warn');
 const prs=ex.map(e=>[e,best(e),record(e.id,a.id)]).filter(([,b,o])=>b>o+.01&&o),w={id:a.id,date:a.date,name:a.name.trim()||'تمرين',min:a.edit?a.min:Math.max(1,Math.round((Date.now()-a.start)/6e4)),ex},left=sum(a.ex,e=>e.sets.length)-nsets(a);
 S.workouts=S.workouts.filter(x=>x.id!=a.id).concat(w).sort(by);if(a.prog&&!a.edit)S.program.day++;S.active=null;stopRest();save();render();scrollTo(0,0);
 open(`<div>${head(a.edit?'حُفظ التعديل':'أحسنت، اكتمل التمرين')}<dl class="facts" style="grid-template-columns:repeat(3,minmax(0,1fr))">${fact('المدة',N(w.min,0),'دقيقة')}${fact('المجموعات',N(nsets(w)),left?`تُركت ${N(left)}`:'كلها')}${fact('الحجم',N(vol(w),0),'كجم')}</dl>${prs.length?`<h3>${chip('أرقام قياسية جديدة','pr','star')}</h3><ul class="list">${prs.map(([e,b,o])=>`<li><span class="ic pr">${ico('star')}</span><div>${EX[e.id].ar}</div><b>${N(b)} كجم</b><span class="s">كان ${N(o)}</span></li>`).join('')}</ul><p class="s">1RM تقديري.</p>`:''}<div class="row">${B('close','تم','pri',{ic:'check'})}${B('share','انسخ للواتساب','',{id:w.id})}${B('saveTpl','احفظه كقالب','',{id:w.id})}</div></div>`)};
A.viewW=d=>{const w=S.workouts.find(w=>w.id==d.id);open(`<div>${head(esc(w.name))}<p class="s">${day(w.date)}، ${N(w.min,0)} دقيقة، ${N(vol(w),0)} كجم</p><ul class="list">${w.ex.map(e=>`<li><div><b>${EX[e.id].ar}</b><br>${done(e).map(s=>`<bdi dir="ltr">${s.w?num(s.w,2)+' × ':''}${s.r}</bdi>`).join('، ')}</div></li>`).join('')}</ul><div class="row">${B('repeatW','كرّر التمرين','pri',{id:w.id})}${B('editW','تعديل','',{id:w.id})}${B('share','انسخ للواتساب','',{id:w.id})}${B('saveTpl','احفظه كقالب','',{id:w.id})}${B('rm','حذف','del',{list:'workouts',id:w.id})}</div></div>`)};
/* نص واتساب: *عريض*، والأرقام بالكلمات لا بالرموز كي لا ينقلب ترتيبها داخل النص العربي */
const plain=h=>h.replace(/<[^>]*>/g,'');
const repsN=(n,u)=>plain(u?count(n,'ثانية واحدة','ثانيتان','ثوانٍ','ثانية'):count(n,'تكرار واحد','تكراران','تكرارات','تكرارًا'));
const kgT=w=>+w?`${num(w,2)} كجم`:'';
const namesText=(name,date,ids)=>`*${name}*\n${date}\n\n`+ids.map((id,i)=>`${i+1}. ${EX[id].ar}`).join('\n');
function planText(name,date,ex){if(S.shareNames)return namesText(name,date,ex.map(e=>e[0]));return`*${name}*\n${date}\n\n`+ex.map(([id,c,lo,hi,w],i)=>{const x=EX[id];return`${i+1}. *${x.ar}*\n${[plain(setsN(c)),hi?`من ${lo} إلى ${repsN(hi,x.unit)}`:'',kgT(w)].filter(Boolean).join('، ')}`}).join('\n\n')}
function doneText(w){if(S.shareNames)return namesText(w.name,dLong.format(at(w.date)),w.ex.map(e=>e.id));return`*${w.name}*\n${dLong.format(at(w.date))}، المدة ${num(w.min,0)} دقيقة\n\n`+w.ex.map((e,i)=>{const x=EX[e.id],g=[];done(e).forEach(s=>{const l=g.at(-1);l&&l.w==s.w&&l.r==s.r?l.n++:g.push({w:s.w,r:s.r,n:1})});
 return`${i+1}. *${x.ar}*\n${g.map(s=>`${plain(setsN(s.n))}: ${[kgT(s.w),repsN(s.r,x.unit)].filter(Boolean).join('، ')}`).join('\n')}`}).join('\n\n')+(vol(w)?`\n\nالحجم الكلي: ${num(vol(w),0)} كجم`:'')}
// بلا يوم أو معرّف: التمرين الجاري، ثم ما أُنجز اليوم، ثم التمرين القادم
A.share=d=>{const p=program(),a=S.active,today=dLong.format(new Date),plan=x=>planText(x.name,today,x.ex.map(e=>[...e,suggest(e[0],e[2],e[3]).w])),fin=S.workouts.filter(w=>w.date==iso()).at(-1),opts=[];
 if(d.id)opts.push(['','',()=>doneText(S.workouts.find(w=>w.id==d.id))]);
 else if(d.day!=null)opts.push(['','',()=>plan(p.days[d.day])]);
 else if(a&&!a.edit)opts.push(['','',()=>planText(a.name,today,a.ex.map(e=>[e.id,e.sets.length,e.lo,e.hi,Math.max(0,...e.sets.map(s=>+s.w||0))]))]);
 else{if(fin)opts.push(['done','ما أنجزته اليوم',()=>doneText(fin)]);opts.push(['plan','التمرين القادم',()=>plan(nextDay())])}
 U.share=opts;U.tab=opts[0][0];open(`<div>${head('انسخ التمرين للواتساب')}${opts.length>1?chips('shareTab',opts.map(o=>[o[0],o[1]]),opts[0][0]):''}${chips('shareMode',[['','كل التفاصيل'],['1','الأسماء فقط']],S.shareNames?'1':'')}<label>يمكنك تعديل النص قبل نسخه<textarea id="stext" rows="11" dir="rtl">${esc(opts[0][2]())}</textarea></label><div class="row">${B('shareCopy','انسخ النص','pri')}<a class="btn" id="wa" target="_blank" rel="noopener">افتح واتساب</a></div></div>`);waLink()};
const waLink=()=>$('#wa').href='https://wa.me/?text='+encodeURIComponent($('#stext').value);
const shareText=el=>{$('#stext').value=U.share.find(o=>o[0]==U.tab)[2]();el.parentElement.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b==el));waLink()};
A.shareTab=(d,el)=>{U.tab=d.v;shareText(el)};
A.shareMode=(d,el)=>{S.shareNames=!!d.v;save();shareText(el)};
A.shareCopy=(d,el)=>{const t=$('#stext'),ok=()=>flash(el,'تم النسخ');
 const old=()=>{t.focus();t.select();document.execCommand('copy')?ok():el.textContent='النص محدد، انسخه يدويًا'};navigator.clipboard?navigator.clipboard.writeText(t.value).then(ok,old):old()};
const busy=()=>S.active&&(toast('أنهِ التمرين الجاري أولًا',0,'warn'),close(),go('workout'),true);
A.repeatW=d=>{if(busy())return;const w=S.workouts.find(w=>w.id==d.id);close();begin(w.name,w.ex.map(e=>[e.id,e.sets.length,e.lo,e.hi]))};
A.editW=d=>{if(busy())return;const w=structuredClone(S.workouts.find(w=>w.id==d.id));delete w.demo;S.active={...w,edit:true,start:Date.now()};save();close();go('workout')};
A.saveTpl=d=>{const w=S.workouts.find(w=>w.id==d.id);S.templates.push({id:uid(),name:w.name,ex:w.ex.map(e=>[e.id,e.sets.length,e.lo,e.hi])});save();close();render();toast('حُفظ في «قوالبي» ضمن صفحة التمارين')};
A.rm=d=>{const l=S[d.list],i=l.findIndex(x=>x.id==d.id),x=l.splice(i,1)[0];save();close();render();toast('تم الحذف',()=>{S[d.list].push(x);if(x.date)S[d.list].sort(by)})};
A.exInfo=d=>{const e=EX[d.id],h=S.workouts.flatMap(w=>w.ex.filter(x=>x.id==e.id&&best(x)).map(x=>({t:+at(w.date),v:best(x)}))),p=prev(e.id);
 open(`<div>${head(e.ar)}<p class="s">${e.en?`<bdi>${e.en}</bdi>، `:''}${gearOf(e)}</p>${e.v3?`<div class="v3" id="v3">${pair(e)}<span class="wait">يُحمَّل المجسم…</span></div>
 <div class="row v3c" id="v3c" hidden>${B('v3play',calm?'تشغيل':'إيقاف')}${B('v3slow','بطيء')}${B('v3face','أمام','',{d:0})}${B('v3face','جانب','',{d:90})}${B('v3face','خلف','',{d:180})}</div>`:`<div class="v3">${pair(e)}<span class="wait">لا مجسم متحرك لهذا التمرين بعد، والخريطة تبيّن عضلاته.</span></div>`}
 <p class="scale"><span><i style="background:#f0213f"></i>أساسية: ${musName(e)}</span>${e.sec.length?`<span><i style="background:#ff9a86"></i>مساعدة: ${e.sec.map(m=>MUSCLES[m]).join('، ')}</span>`:''}${e.v3?'<span id="v3h" hidden>اسحب المجسم لتدويره</span>':''}</p><p>${e.cue||''}</p>${e.mine?`<div>${B('myExForm','عدّل الجهاز','',{id:e.id})}</div>`:''}<p><a href="https://www.youtube.com/results?search_query=${encodeURIComponent(e.en?e.en+' form':e.ar)}" target="_blank" rel="noopener">شاهد الأداء في يوتيوب</a></p>
 ${h.length>1?`<h3>1RM التقديري (كجم)</h3>${chart(line(h,{unit:'كجم'}),'تقدم 1RM')}`:p?`<p>آخر أداء: ${p.sets.map(s=>`<bdi dir="ltr">${s.w?num(s.w,2)+' × ':''}${s.r}</bdi>`).join('، ')}</p>`:'<p class="s">لم تسجل هذا التمرين بعد.</p>'}</div>`);draw();if(e.v3)show3d(e)};
// المجسم ثلاثي الأبعاد يُحمَّل عند أول طلب فقط
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;let lib3;
const load3d=()=>lib3||=['vendor/three.min.js','body3d.js','poses.js','figure.js'].reduce((p,f)=>p.then(()=>new Promise((ok,no)=>document.head.append(Object.assign(document.createElement('script'),{src:f,onload:ok,onerror:no})))),Promise.resolve()).catch(e=>{lib3=null;throw e});
async function show3d(e){const n=$('#v3');try{await load3d();if(!n.isConnected||!$('#dlg').open)return;Figure.mount(n,e,!calm);n.setAttribute('role','img');n.setAttribute('aria-label','مجسم متحرك: '+e.ar);n.querySelector('.pair').remove();n.querySelector('.wait').remove();$('#v3c').hidden=$('#v3h').hidden=false}
 catch(x){console.warn(x);const w=n.querySelector('.wait');if(w)w.textContent='تعذّر عرض المجسم المتحرك على هذا الجهاز؛ هذه بداية الحركة ونهايتها.'}}
A.v3play=(d,el)=>el.textContent=Figure.toggle()?'إيقاف':'تشغيل';
A.v3slow=(d,el)=>el.setAttribute('aria-pressed',Figure.slow());
A.v3face=d=>Figure.face(+d.d);
A.cardioForm=d=>{const c=S.cardio.find(c=>c.id==d.id)||{type:'run'},t=CARDIO[c.type]?c.type:'run',man=c.kcalSet||c.hk&&c.kcalSet==null;
 open(`<form id="cardio" class="form">${head(c.id?'تعديل الكارديو':'سجّل كارديو')}<input type="hidden" name="id" value="${c.id||''}"><div class="grid">${sel('type','النوع',Object.entries(CARDIO).map(([k,v])=>[k,v.ar]),t)}${dateIn(c.date)}</div><label>الشدة<select id="f-lvl" name="lvl">${lvOpts(t,c.lvl)}</select></label><p class="s" id="ccue">${CARDIO[t].cue}</p>
 <div class="grid">${inp('min','المدة (دقيقة)',c.min,'required min="1" max="1440"')}${inp('km','المسافة (كم)',c.km)}${inp('hr','متوسط النبض',c.hr,'max="230"')}${inp('kcal','السعرات (اختياري)',man?c.kcal:'','placeholder="تُحسب تلقائيًا"')}</div><p class="s" id="cinfo" aria-live="polite"></p>
 <div class="row"><button class="pri">احفظ</button>${c.id?B('rm','حذف','del',{list:'cardio',id:c.id}):''}</div></form>`);cardioLive()};
// تحديث النموذج أثناء الكتابة: خيارات الشدة للنوع، وتقدير السعرات ودقائق الهدف
function cardioLive(t){const f=$('#cardio');if(!f)return;const g=n=>f.elements[n],ty=g('type').value,c=CARDIO[ty];
 if(t==g('type')){g('lvl').innerHTML=lvOpts(ty,g('lvl').value);$('#ccue').textContent=c.cue}
 g('lvl').closest('label').hidden=c.lv.filter(Boolean).length<2;g('km').closest('label').hidden=!c.d;
 const min=+g('min').value,km=c.d?+g('km').value:0,lvl=g('lvl').value,mt=Calc.met(ty,min,km,lvl),k=min?Calc.cardioKcal(ty,min,km,kg(),lvl):0,typed=+g('kcal').value;
 g('kcal').placeholder=k?'تلقائيًا: '+num(k,0):'تُحسب تلقائيًا';
 $('#cinfo').innerHTML=min?`رقم الجهد ${N(mt)} MET، شدة ${Calc.band(mt)}${Calc.bySpeed(ty,min,km)?' من سرعتك':''}، فتُحسب ${N(Calc.who({type:ty,min,km,lvl}),0)} دقيقة في هدف الأسبوع. ${typed?'رقمك':'السعرات'} ${N(typed||k,0)} إجمالية، منها ${N(Math.max(0,(typed||k)-Calc.restKcal(min,kg())),0)} فوق حرق الراحة${typed?`، وتقديرنا ${N(k,0)}. امسح رقمك ليُحسب تلقائيًا`:''}.`:''}
A.bodyForm=d=>{const b=S.body.find(b=>b.id==d.id)||S.body.find(b=>b.date==iso()&&!b.demo)||{};open(`<form id="body" class="form">${head(b.id?'تعديل القراءة':'سجّل وزنك وقياساتك')}<input type="hidden" name="id" value="${b.id||''}"><div class="grid">${dateIn(b.date)}${inp('weight','الوزن (كجم)',b.weight,'min="25" max="350" placeholder="'+(latest('weight')||'')+'"')}</div><p class="s">القياسات اختيارية، بالسنتيمتر. الظاهر بلون باهت هو آخر قياس.</p><div class="grid">${Object.entries(MEASURES).map(([k,t])=>inp(k,t,b[k],'min="10" max="250" placeholder="'+(latest(k)||'')+'"')).join('')}${inp('bf','نسبة الدهون من جهاز %',b.bf,'min="2" max="65"')}</div><p class="err" id="berr"></p><div class="row"><button class="pri">احفظ</button>${b.id?B('rm','حذف','del',{list:'body',id:b.id}):''}</div></form>`)};
const foods=()=>[...S.customFoods,...FOODS];
const foodList=()=>{const q=norm(U.fq),r=foods().map((f,i)=>[f,i]).filter(([f])=>norm(f.n).includes(q));return r.length?`<ul class="list">${r.map(([f,i])=>`<li><div><b>${esc(f.n)}</b><br><span class="s">لكل 100 غ: ${N(f.k,0)} سعرة، ${N(f.p)} غ بروتين</span></div>${B('foodAmt','اختر','',{i})}</li>`).join('')}</ul>`:empty('غير موجود. أضفه من «طعام جديد».')};
A.foodPick=d=>{if(route()!='food')U.date=iso();U.fq='';const h=new Date().getHours();U.meal=d.meal||(h<11?'فطور':h<16?'غداء':h<19?'سناك':'عشاء');open(`<div>${head('أضف طعامًا')}<div class="row" style="flex-wrap:nowrap"><input id="fq" type="search" placeholder="ابحث: دجاج، تمر، أرز" aria-label="ابحث عن طعام">${B('foodNew','طعام جديد','nw')}</div><div id="flist">${foodList()}</div><p class="s">القيم تقريبية وتختلف حسب الطبخ والعلامة التجارية.</p></div>`)};
A.foodAmt=d=>{const e=S.food.find(f=>f.id==d.id),f=e?{n:e.n,k:e.k/e.g*100,p:e.p/e.g*100,c:e.c/e.g*100,f:e.f/e.g*100,g:e.g}:foods()[d.i];U.pick=f;U.eid=e?.id;open(`<form id="food" class="form">${head(esc(f.n))}<div class="grid">${inp('g','الكمية (غرام)',f.g,'required min="1" max="5000"')}${sel('meal','الوجبة',['فطور','غداء','عشاء','سناك'].map(m=>[m,m]),e?.meal||U.meal)}</div>${f.u?`<div class="row"><span class="s">الحصة: ${esc(f.u)}</span>${[.5,1,2,3].map(x=>B('portion',`×${x}`,'',{g:f.g*x})).join('')}</div>`:''}<p id="fsum"></p><div class="row"><button class="pri">${e?'احفظ':'أضف'}</button>${e?'':B('foodPick','رجوع','',{ic:'prev'})}</div></form>`);fsum()};
const fsum=()=>{const g=+$('#f-g').value||0,f=U.pick;$('#fsum').innerHTML=`<b>${N(f.k*g/100,0)} سعرة</b>، بروتين ${N(f.p*g/100)} غ، كارب ${N(f.c*g/100)} غ، دهون ${N(f.f*g/100)} غ`};
A.portion=d=>{$('#f-g').value=d.g;fsum()};
A.foodNew=()=>open(`<form id="foodnew" class="form">${head('طعام جديد')}<label>الاسم<input id="f-n" name="n" required maxlength="60" value="${esc(U.fq)}"></label><p class="s">من ملصق المنتج، لكل 100 غرام:</p><div class="grid">${inp('k','السعرات','','required max="900"')}${inp('p','بروتين (غ)',0,'max="100"')}${inp('c','كربوهيدرات (غ)',0,'max="100"')}${inp('f','دهون (غ)',0,'max="100"')}</div>${inp('g','حصتك المعتادة (غ)',100,'required min="1"')}<div><button class="pri">احفظ واختر الكمية</button></div></form>`);
A.fday=d=>{const x=at(U.date);x.setDate(x.getDate()+ +d.n);U.date=iso(x);render()};
A.copyPrev=()=>{const x=at(U.date);x.setDate(x.getDate()-1);const l=S.food.filter(f=>f.date==iso(x));if(!l.length)return toast('لا وجبات في اليوم الذي قبله',0,'warn');l.forEach(f=>{const n={...f,id:uid(),date:U.date};delete n.demo;S.food.push(n)});S.food.sort(by);save();render()};
A.water=d=>{const ml=+d.ml||250,date=route()=='food'?U.date:iso(),x={id:uid(),date,ml};S.water.push(x);U.pop='cup'+(Math.floor(sum(S.water.filter(w=>w.date==date),w=>w.ml)/250)-1);save();render();toast(`أُضيف ${ml} مل، المجموع ${num(sum(S.water.filter(w=>w.date==date),w=>w.ml))} مل`,()=>S.water=S.water.filter(w=>w!=x))};
A.unwater=()=>{const i=S.water.findLastIndex(w=>w.date==U.date);if(i>=0)S.water.splice(i,1);save();render()};
// كوب ممتلئ: تراجع عن آخر إضافة، وكوب فارغ: أضف 250 مل
A.cup=d=>+d.n<Math.floor(sum(S.water.filter(x=>x.date==U.date),x=>x.ml)/250)?A.unwater():A.water({ml:250});
A.download=()=>{const u=URL.createObjectURL(new Blob([JSON.stringify(S)],{type:'application/json'}));Object.assign(document.createElement('a'),{href:u,download:`hadeed-${iso()}.json`}).click();setTimeout(()=>URL.revokeObjectURL(u),1e3)};
A.copy=()=>navigator.clipboard.writeText(JSON.stringify(S)).then(()=>toast('نُسخت. الصقها في ملاحظة تحتفظ بها'),()=>{$('#f-json').value=JSON.stringify(S);$('#f-json').select();toast('انسخ النص المحدد يدويًا',0,'warn')});
A.wipe=()=>open(`<div>${head('حذف كل البيانات؟')}<p>يُمسح السجل كله من هذا المتصفح. خذ نسخة احتياطية أولًا إن أردت الرجوع إليه.</p><div class="row">${B('wipe2','نعم، احذف كل شيء','del')}${B('close','إلغاء')}</div></div>`);
A.wipe2=()=>{const old=S;S=addDemo(blank());stopRest();save();close();go('today');toast('حُذفت بياناتك وعادت البيانات التجريبية',()=>S=old)};

/* ───────── النماذج ───────── */
const F={};
const nums=(o,keep=[])=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,keep.includes(k)||v===''?v:+v]));
const put=(list,x)=>{S[list]=S[list].filter(y=>y.id!=x.id).concat(x).sort(by)};
F.cardio=o=>{const c=nums(o,['id','type','date']),old=S.cardio.find(x=>x.id==c.id);c.id||=uid();if(!CARDIO[c.type])c.type='run';if(!CARDIO[c.type].d)c.km='';c.lvl=Calc.lvl(c.type,c.lvl);
 // ما تكتبه بنفسك يبقى، والفارغ يُحسب من جديد عند كل تعديل
 c.kcalSet=c.kcal?1:0;if(!c.kcal)c.kcal=Calc.cardioKcal(c.type,c.min,c.km,kg(),c.lvl);if(old?.hk)c.hk=old.hk;if(old?.demo)c.demo=old.demo;put('cardio',c);toast(`حُفظ: ${num(c.kcal)} سعرة إجمالية`)};
F.body=o=>{const b=nums(o,['id','date']);Object.keys(b).forEach(k=>b[k]===''&&delete b[k]);if(Object.keys(b).filter(k=>k!='id'&&k!='date').length<1){$('#berr').textContent='أدخل الوزن أو قياسًا واحدًا على الأقل.';return true}
 const same=S.body.find(x=>x.date==b.date&&x.id!=b.id&&!x.demo);if(same){S.body=S.body.filter(x=>x!=same);Object.assign(b,{...same,...b,id:same.id})}if(b.id)S.body=S.body.filter(x=>x.id!=b.id);S.body=S.body.filter(x=>!(x.demo&&x.date==b.date));b.id||=uid();put('body',b);toast('حُفظت القراءة')};
F.food=o=>{const f=U.pick,g=+o.g,old=S.food.find(x=>x.id==U.eid);put('food',{id:U.eid||uid(),date:old?.date||U.date,meal:o.meal,n:f.n,g,k:f.k*g/100,p:f.p*g/100,c:f.c*g/100,f:f.f*g/100});toast('أُضيف '+esc(f.n))};
F.foodnew=o=>{S.customFoods.unshift(nums(o,['n']));save();A.foodAmt({i:0});return true};
F.profile=o=>{const p=nums(o,['sex','goal']),w=p.weight;delete p.weight;const was=S.demo;if(was){dropDemo(S);S.demo=false;if(!S.active)S.program.day=0}
 S.profile=p;if(w&&(was||w!=latest('weight'))){const t=S.body.find(b=>b.date==iso());if(t)t.weight=w;else S.body.push({id:uid(),date:iso(),weight:w})}
 toast(was?'سجلك جاهز. ابدأ أول تمرين':'حُفظ الملف');if(was){save();close();go('today');return true}};
F.restore=async o=>{let t=o.json;const f=$('#f-file').files[0];if(f)t=await f.text();try{const n=JSON.parse(t);if(n.v!=1||!n.profile||LISTS.some(l=>!Array.isArray(n[l])))throw 0;const old=S;S={...blank(),...n};regEx();render();save();go('today');toast('استُعيدت النسخة',()=>S=old)}catch{$('#rerr')&&($('#rerr').textContent='هذا ليس نص نسخة صحيحًا. اختر ملف hadeed أو الصق النص كاملًا.')}return true};

/* ───────── صالتي ───────── */
V.gym=()=>{const all=allEx(),ok=all.filter(can),on=g=>!S.gear||S.gear.includes(g),cnt=g=>all.filter(e=>e.need&&e.need.split(/[|+]/).includes(g)).length,mine=S.myEx.filter(e=>!e.hidden),
 tog=([g,t])=>`<button type="button" class="tog" data-a="gear" data-g="${g}" aria-pressed="${on(g)}"><b>${t}</b><small>${count(cnt(g),'تمرين واحد','تمرينان','تمارين','تمرينًا')}</small></button>`;
 return`<section class="band"><div class="headline"><div style="display:grid;gap:10px"><h1>صالتي</h1><p>اختر ما في صالتك من أجهزة وأدوات، فلا تظهر لك إلا التمارين الممكنة بها، ومنها يُبنى جدولك. تمارين وزن الجسم متاحة دائمًا.</p></div><div><div class="big">${N(ok.length)} <small>من ${N(all.length)}</small></div><p>التمارين الممكنة بأجهزتك</p></div></div>
 <div class="row" style="margin-top:20px">${B('genPlan','أنشئ جدولًا من أجهزتي','go')}${[['all','صالة كاملة'],['dbs','دنابل ومقعد فقط'],['none','وزن الجسم فقط']].map(([k,t])=>B('gearSet',t,'ghost',{k})).join('')}</div></section>
 ${S.gear?'':'<section class="sec" style="padding-block-end:0"><p class="hint">لم تحدد أجهزتك بعد، فكل التمارين ظاهرة. أزل ما ليس في صالتك، أو ابدأ من أحد الاختيارات أعلاه.</p></section>'}
 <section class="sec"><h2>البار والدنابل والملحقات</h2><div class="togs">${GEAR.free.map(tog).join('')}</div></section>
 <section class="sec tint"><h2>الأجهزة</h2><div class="togs">${GEAR.mach.map(tog).join('')}</div></section>
 <section class="sec"><div class="row sp"><h2>أجهزة أخرى أضفتها</h2>${B('myExForm','أضف جهازًا','pri')}</div>${mine.length?`<ul class="list">${mine.map(e=>`<li>${pic(e.id,'b','th')}<div><b>${e.ar}</b><br><span class="s">${esc(e.gear)}، ${musName(e)}</span></div>${B('myExForm','تعديل','',{id:e.id})}</li>`).join('')}</ul>`:empty('جهاز غير موجود في القائمة؟ أضفه مع العضلة التي يعمل عليها، فيصير تمرينًا في مكتبتك وجداولك.')}</section>
 <section class="sec tint"><h2>التمارين الممكنة في صالتك</h2><div class="avail">${Object.entries(MUSCLES).map(([m,t])=>{const l=ok.filter(e=>e.m==m);return`<div><h3>${t} <small>${N(l.length)}</small></h3>${l.length?`<p>${l.map(e=>B('exInfo',e.ar,'link',{id:e.id})).join('')}</p>`:'<p class="err">لا تمرين لها بأجهزتك الحالية.</p>'}</div>`}).join('')}</div></section>`};
A.gear=d=>{const s=new Set(S.gear||GEAR_ALL);s.has(d.g)?s.delete(d.g):s.add(d.g);S.gear=GEAR_ALL.filter(g=>s.has(g));save();render()};
A.gearSet=d=>{S.gear=d.k=='all'?[...GEAR_ALL]:d.k=='dbs'?['db','bench','incline']:[];save();render();toast('حُدّثت أجهزة صالتك')};
// جهاز غير موجود في القائمة: يصير تمرينًا خاصًّا بلا مجسم
A.myExForm=d=>{const e=S.myEx.find(x=>x.id==d.id)||{m:'chest',sec:[]};open(`<form id="myex" class="form">${head(e.id?'تعديل الجهاز':'أضف جهازًا')}<input type="hidden" name="id" value="${e.id||''}">
 ${txt('gear','اسم الجهاز',e.gear,'required placeholder="مثل: جهاز الركلة الخلفية"')}${txt('ar','اسم التمرين عليه (اختياري)',e.gear==e.ar?'':e.ar,'placeholder="يُستعمل اسم الجهاز إن تركته فارغًا"')}
 <div class="grid">${sel('m','العضلة الأساسية',Object.entries(MUSCLES),e.m)}${sel('s2','عضلة مساعدة',[['','لا يوجد'],...Object.entries(MUSCLES)],e.sec[0]||'')}${sel('unit','يُقاس بـ',[['','التكرارات'],['s','الثواني']],e.unit||'')}</div>
 <label>طريقة الأداء (اختياري)<textarea id="f-cue" name="cue" rows="2" maxlength="160">${esc(e.cue||'')}</textarea></label>
 <div class="row"><button class="pri">احفظ</button>${e.id?B('rmMyEx','حذف','del',{id:e.id}):''}</div></form>`)};
F.myex=o=>{const g=clean(o.gear,40),old=S.myEx.find(x=>x.id==o.id),e={...old,id:old?.id||'u'+uid(),ar:clean(o.ar)||g,gear:g,en:'',m:has(MUSCLES,o.m)?o.m:'chest',sec:has(MUSCLES,o.s2)&&o.s2!=o.m?[o.s2]:[],eq:'mach',cue:clean(o.cue,160),unit:o.unit=='s'?'s':undefined,one:o.unit=='s',v3:false,mine:1,need:'',hidden:0};
 S.myEx=S.myEx.filter(x=>x.id!=e.id).concat(e);EX[e.id]=e;toast(old?'حُفظ الجهاز':'أُضيف الجهاز وتمرينه إلى مكتبتك')};
const usedEx=id=>[...S.workouts,...(S.active?[S.active]:[])].some(w=>w.ex.some(e=>e.id==id))||[...S.plans,...S.templates].some(p=>(p.days||[p]).some(x=>x.ex.some(e=>e[0]==id)));
A.rmMyEx=d=>{const u=usedEx(d.id);if(u)EX[d.id].hidden=1;else{S.myEx=S.myEx.filter(x=>x.id!=d.id);delete EX[d.id]}save();close();render();toast(u?'أُخفي الجهاز، وبقي في سجلك وجداولك':'حُذف الجهاز')};

/* ───────── الجدول الخاص: يبدأ تلقائيًا من الصالة ثم يعدّله المدرب أو المتدرب ───────── */
A.genPlan=()=>open(`<form id="gen" class="form">${head('أنشئ جدولًا من أجهزتي')}<p class="s">نختار لكل يوم تمارين تناسب أجهزة صالتك، ثم تعدّلها أنت أو مدربك كما تشاء.</p>
 <fieldset class="pick"><legend>التقسيم</legend>${Object.entries(SPLITS).map(([k,x],i)=>`<label class="opt"><input type="radio" name="split" value="${k}"${i?'':' checked'}><span><b>${x.name}</b><small>${x.hint}</small></span></label>`).join('')}</fieldset>
 <div class="grid">${txt('name','اسم الجدول','جدولي')}${txt('coach','المدرب (اختياري)')}${txt('trainee','المتدرب (اختياري)')}</div>
 <div class="row"><button class="pri">أنشئ الجدول</button></div></form>`);
// لكل خانة: أول تمرين متاح من النمط لم يُستعمل في اليوم، ويُفضَّل ما لم يُستعمل في الجدول بعد
const genDays=sp=>{const used=[];return sp.days.map(([name,slots])=>{const ex=[];slots.forEach(([pat,c,lo,hi])=>{const l=(PATTERNS[pat]||[]).filter(id=>can(EX[id])&&!ex.some(e=>e[0]==id)),id=l.find(x=>!used.includes(x))||l[0];if(!id)return;used.push(id);const u=!!EX[id].unit;ex.push([id,c,u?30:lo,u?60:hi])});return{name,ex}}).filter(d=>d.ex.length)};
F.gen=o=>{const sp=SPLITS[o.split]||SPLITS.fb,days=genDays(sp);if(!days.length){toast('أجهزتك لا تكفي لجدول بعد؛ أضف أداة أو جهازًا.',0,'warn');return true}
 const p={id:'p'+uid(),name:clean(o.name,40)||sp.name,coach:clean(o.coach,40),trainee:clean(o.trainee,40),days};S.plans.push(p);S.planEdit=p.id;save();close();go('plan');toast('أنشأنا جدولك، عدّله كما تشاء');return true};
const ORD=['الأول','الثاني','الثالث','الرابع','الخامس','السادس','السابع'];
A.newPlan=()=>{const p={id:'p'+uid(),name:'جدولي',coach:'',trainee:'',days:[{name:'اليوم الأول',ex:[]}]};S.plans.push(p);S.planEdit=p.id;save();close();go('plan')};
A.editPlan=d=>{S.planEdit=d.id;save();close();go('plan')};
V.plan=()=>{const p=curPlan()||S.plans.at(-1);if(!p)return`<section class="band"><h1>جدولي</h1><p>لا جدول بعد.</p></section><section class="sec"><div class="row">${B('genPlan','أنشئ جدولًا من أجهزتي','pri')}${B('newPlan','جدول فارغ')}</div></section>`;
 S.planEdit=p.id;const cur=S.program.pid==p.id,num2=(v,i,j,k,max)=>`<input type="number" inputmode="numeric" min="1" max="${max}" value="${v}" data-pe="${i},${j},${k}" aria-label="${k==1?'المجموعات':k==2?'أقل عدد':'أعلى عدد'}">`;
 return`<section class="band"><div class="headline"><div style="display:grid;gap:12px;flex:1 1 340px"><p><a href="#workout" style="color:#fff">التمارين</a> ‹ جدول خاص</p><label class="bl">اسم الجدول<input data-pf="name" value="${esc(p.name)}" maxlength="40" style="font-size:22px;font-weight:700"></label><div class="grid">${['coach','trainee'].map(k=>`<label class="bl">${k=='coach'?'المدرب':'المتدرب'}<input data-pf="${k}" value="${esc(p[k]||'')}" maxlength="40" placeholder="اختياري"></label>`).join('')}</div></div>
 <div class="row">${cur?'<b>برنامجك الحالي</b>':B('program','اجعله برنامجي','go',{id:p.id})}${B('sharePlan','شارك الجدول','ghost',{id:p.id})}</div></div></section>
 <section class="sec"><p class="s">التعديل يُحفظ مباشرة. التمرين الأحمر لا تتوفر معداته في صالتك، فيُستبدل بأقرب بديل عند التمرين.</p><div class="cards plan">${p.days.map((d,i)=>`<article class="card"><div class="row" style="flex-wrap:nowrap"><input class="dname" data-pd="${i}" value="${esc(d.name)}" maxlength="40" aria-label="اسم اليوم ${ORD[i]||i+1}">${p.days.length>1?B('rmDay','حذف اليوم','link del',{i}):''}</div>
  <ol class="pex">${d.ex.map(([id,c,lo,hi],j)=>{const e=EX[id];return e?`<li class="${can(e)?'':'na'}">${pic(id,'b','th')}<div><b>${e.ar}</b>${can(e)?'':'<small class="err">لا تتوفر معداته في صالتك</small>'}<div class="srr"><label>مجموعات ${num2(c,i,j,1,10)}</label><label>${e.unit?'ثوانٍ':'تكرار'} <span>${num2(lo,i,j,2,300)} إلى ${num2(hi,i,j,3,300)}</span></label></div></div><div class="col">${j?B('pUp','لأعلى','link',{i,j}):''}${B('pRm','حذف','link del',{i,j})}</div></li>`:''}).join('')}</ol>
  ${d.ex.length?'':'<p class="s">لا تمارين في هذا اليوم بعد.</p>'}<div>${B('pAdd','أضف تمرينًا','pri',{i})}</div></article>`).join('')}
  <article class="card add">${B('addDay','أضف يومًا')}</article></div></section>
 <section class="sec tint"><div class="row">${B('genPlan','جدول جديد من أجهزتي')}${B('newPlan','جدول فارغ')}${B('rmPlan','احذف هذا الجدول','del',{id:p.id})}</div></section>`};
function planInput(t){const p=curPlan();if(!p)return;if(t.dataset.pf)p[t.dataset.pf]=clean(t.value,40);else if(t.dataset.pd)p.days[t.dataset.pd].name=clean(t.value,40)||'يوم';else{const[i,j,k]=t.dataset.pe.split(',').map(Number),v=Math.round(+t.value);if(v>0)p.days[i].ex[j][k]=Math.min(k==1?10:300,v)}save()}
A.addDay=()=>{const p=curPlan();p.days.push({name:'اليوم '+(ORD[p.days.length]||p.days.length+1),ex:[]});save();render()};
A.rmDay=d=>{const l=curPlan().days,x=l.splice(d.i,1)[0];save();render();toast('حُذف اليوم',()=>l.splice(d.i,0,x))};
A.pAdd=d=>{U.q='';U.muscle='';U.pday=+d.i;open(`<div>${head('أضف إلى '+esc(curPlan().days[d.i].name))}${library('planEx')}</div>`)};
A.planEx=d=>{const e=EX[d.id];curPlan().days[U.pday].ex.push([d.id,3,e.unit?30:8,e.unit?60:12]);save();close();render();toast('أُضيف '+e.ar)};
A.pUp=d=>{const l=curPlan().days[d.i].ex,j=+d.j;[l[j-1],l[j]]=[l[j],l[j-1]];save();render()};
A.pRm=d=>{const l=curPlan().days[d.i].ex,x=l.splice(d.j,1)[0];save();render();toast('حُذف التمرين',()=>l.splice(d.j,0,x))};
A.rmPlan=d=>{const i=S.plans.findIndex(p=>p.id==d.id),x=S.plans.splice(i,1)[0],was=S.program.pid==x.id;if(was)S.program={pid:'ppl',day:0};S.planEdit=null;save();go('workout');toast('حُذف الجدول',()=>{S.plans.splice(i,0,x);if(was)S.program={pid:x.id,day:0}})};

/* مشاركة الجدول: نص للواتساب في آخره رابط يستورد الجدول، مع أي جهاز خاص يحتاجه */
const b64=s=>btoa(String.fromCharCode(...new TextEncoder().encode(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const unb64=s=>new TextDecoder().decode(Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0)));
// داخل إطار (معاينة Claude مثلًا) عنوان الصفحة لا يفتحه غيرك، فيُستعمل عنوان الموقع
const SITE='https://salimalmshaykhy-glitch.github.io/hadeed/',home=()=>inframe||!location.protocol.startsWith('http')?SITE:location.href.split('#')[0];
const planLink=p=>{const ids=new Set(p.days.flatMap(d=>d.ex.map(e=>e[0]))),x=S.myEx.filter(e=>ids.has(e.id)).map(({id,ar,gear,m,sec,cue,unit})=>({id,ar,gear,m,sec,cue,unit}));return home()+'#import='+b64(JSON.stringify({n:p.name,c:p.coach,t:p.trainee,d:p.days.map(d=>[d.name,d.ex]),x}))};
const planShare=p=>`*${p.name}*\n`+[p.coach&&'أعدّه المدرب: '+p.coach,p.trainee&&'للمتدرب: '+p.trainee].filter(Boolean).map(l=>l+'\n').join('')+'\n'+p.days.filter(d=>d.ex.length).map(d=>`*${d.name}*\n`+d.ex.filter(e=>EX[e[0]]).map(([id,c,lo,hi],i)=>`${i+1}. ${EX[id].ar}: ${plain(setsN(c))}، من ${lo} إلى ${repsN(hi,EX[id].unit)}`).join('\n')).join('\n\n')+`\n\nافتح الرابط لإضافة الجدول إلى «حديد»:\n${planLink(p)}`;
A.sharePlan=d=>{const p=S.plans.find(x=>x.id==d.id);if(!p.days.some(x=>x.ex.length))return toast('أضف تمرينًا إلى الجدول أولًا',0,'warn');open(`<div>${head('شارك الجدول')}<p class="s">أرسله إلى المتدرب أو المدرب. الرابط في آخر النص يفتح «حديد» ويضيف الجدول بضغطة.</p><label>يمكنك تعديل النص قبل نسخه<textarea id="stext" rows="11" dir="rtl">${esc(planShare(p))}</textarea></label><div class="row">${B('shareCopy','انسخ النص','pri')}<a class="btn" id="wa" target="_blank" rel="noopener">افتح واتساب</a>${B('copyLink','انسخ الرابط فقط','',{id:p.id})}</div></div>`);waLink()};
A.copyLink=(d,el)=>{const l=planLink(S.plans.find(x=>x.id==d.id));navigator.clipboard?.writeText(l).then(()=>flash(el,'نُسخ الرابط'),()=>toast('تعذّر النسخ؛ انسخ النص كاملًا',0,'bad'))};
// جدول وصل في رابط (#import=…): يُعرض قبل إضافته
function inbound(){const m=location.hash.match(/^#import=(.*)$/);if(!m)return null;history.replaceState(null,'','#workout');try{const o=JSON.parse(unb64(m[1]));if(!Array.isArray(o.d)||!o.d.length)throw 0;return o}catch{toast('رابط الجدول غير صالح أو ناقص',0,'bad');return null}}
function offerPlan(o){U.inPlan=o;U.act='offer';const days=o.d.filter(d=>Array.isArray(d)&&Array.isArray(d[1])&&d[1].length);const[n,c,t]=[o.n,o.c,o.t].map(v=>esc(clean(v,40)));open(`<div>${head('وصلك جدول')}<p><b>${n||'جدول'}</b>${c?`، أعدّه المدرب ${c}`:''}${t?`، للمتدرب ${t}`:''}</p><p class="s">${daysN(days.length)}: ${days.map(d=>esc(clean(d[0],40))).join('، ')}</p><div class="row">${B('takePlan','أضفه واجعله برنامجي','pri')}${B('close','ليس الآن')}</div></div>`)}
A.takePlan=()=>{const o=U.inPlan,map=new Map(),nm=(v,a,b)=>Math.min(b,Math.max(a,Math.round(+v)||a));if(!o)return close();
 (Array.isArray(o.x)?o.x:[]).forEach(x=>{if(!x||!has(MUSCLES,x.m))return;const ar=clean(x.ar)||'تمرين',same=S.myEx.find(e=>e.ar==ar&&e.m==x.m);if(same){map.set(x.id,same.id);same.hidden=0;return}
  const e={id:'u'+uid(),ar,gear:clean(x.gear,40)||ar,en:'',m:x.m,sec:(Array.isArray(x.sec)?x.sec:[]).filter(m=>has(MUSCLES,m)&&m!=x.m).slice(0,2),eq:'mach',cue:clean(x.cue,160),unit:x.unit=='s'?'s':undefined,one:x.unit=='s',v3:false,mine:1,need:'',hidden:0};map.set(x.id,e.id);S.myEx.push(e);EX[e.id]=e});
 const days=o.d.filter(d=>Array.isArray(d)&&Array.isArray(d[1])).map(([n,ex])=>({name:clean(n,40)||'يوم',ex:ex.filter(Array.isArray).map(([id,c,lo,hi])=>{lo=nm(lo,1,300);hi=nm(hi,1,300);return[map.get(id)||(has(EX,id)&&!EX[id].mine?id:null),nm(c,1,10),Math.min(lo,hi),Math.max(lo,hi)]}).filter(e=>e[0])})).filter(d=>d.ex.length);
 close();if(!days.length)return toast('لا تمارين صالحة في هذا الجدول',0,'warn');
 const p={id:'p'+uid(),name:clean(o.n,40)||'جدول',coach:clean(o.c,40),trainee:clean(o.t,40),days};S.plans.push(p);S.program={pid:p.id,day:0};U.inPlan=null;save();render();toast('أُضيف الجدول وصار برنامجك')};

/* ───────── الاستيراد من تطبيق صحتي ─────────
   المتصفح لا يصل إلى HealthKit، فنقرأ ملف «تصدير كل البيانات الصحية» (export.zip أو export.xml) داخل المتصفح، ولا يُرفع إلى أي مكان. */
A.health=()=>{if(S.demo)return open(`<div>${head('الاستيراد من تطبيق صحتي')}<p>أنشئ ملفك أولًا حتى لا تختلط قراءاتك بالبيانات التجريبية.</p><div class="row">${B('start','ابدأ ببياناتك','pri')}</div></div>`);
 open(`<div>${head('الاستيراد من تطبيق صحتي')}<p class="s">المواقع لا تستطيع قراءة تطبيق صحتي مباشرة، لكن يمكنك تصدير بياناتك منه ثم فتحها هنا:</p><ol class="steps"><li>افتح تطبيق صحتي واضغط صورتك أعلى الشاشة.</li><li>اختر «تصدير كل البيانات الصحية» أسفل الصفحة ثم «تصدير»، وانتظر حتى يجهز الملف.</li><li>اختر «حفظ في الملفات».</li><li>ارجع إلى هنا واختر الملف export.zip.</li></ol>
 <label>ملف التصدير<input id="hkfile" type="file" accept=".zip,.xml,application/zip,text/xml"></label><p class="s">يُقرأ الملف داخل متصفحك ولا يُرفع إلى أي مكان. الملف الكبير قد يأخذ دقيقة.</p><div id="hkout" aria-live="polite"></div></div>`)};
async function readHealth(f){const out=$('#hkout');if(!f||!out)return;out.innerHTML='<p>يُقرأ الملف… <b id="hkp">0%</b></p>';let last=-1;
 try{const r=await parseHealth(f,x=>{const v=Math.floor(x*100);if(v!=last){last=v;const b=$('#hkp');if(b)b.textContent=v+'%'}});U.hk=r;if($('#hkout'))$('#hkout').innerHTML=hkForm(r)}
 catch(x){console.warn(x);if($('#hkout'))$('#hkout').innerHTML=`<p class="err">${x?.message?.[0]=='!'?x.message.slice(1):'تعذّرت قراءة الملف. اختر export.zip كما حفظته، أو export.xml بعد فك الضغط.'}</p>`}}
const HK_TYPE={Running:'run',Walking:'walk',Hiking:'walk',Cycling:'bike',Elliptical:'elliptical',StairClimbing:'stepmill',Stairs:'stairs',Rowing:'row',Swimming:'swim',JumpRope:'rope',HighIntensityIntervalTraining:'hiit',MixedCardio:'hiit',Soccer:'football'};
const HK_LEN={km:1,mi:1.609344,m:.001,yd:.0009144,ft:.0003048,cm:1e-5},HK_EN={kcal:1,Cal:1,kJ:1/4.184,cal:.001};
const attrs=t=>{const o={};for(const m of t.matchAll(/(\w+)="([^"]*)"/g))o[m[1]]=m[2];return o};
async function parseHealth(f,prog){
 const head4=new Uint8Array(await f.slice(0,4).arrayBuffer()),zip=head4[0]==0x50&&head4[1]==0x4b;let src=f,method=0;
 if(zip){const z=await zipEntry(f);if(!z)throw Error('!لم نجد ملف export.xml داخل الملف المضغوط.');src=f.slice(z.start,z.start+z.size);method=z.method;if(method&&method!=8)throw Error('!طريقة ضغط غير معروفة. افتح الملف في تطبيق الملفات ليُفك، ثم اختر export.xml.')}
 let n=0,st=src.stream().pipeThrough(new TransformStream({transform(c,q){n+=c.byteLength;prog(n/src.size);q.enqueue(c)}}));
 if(method==8){if(typeof DecompressionStream=='undefined')throw Error('!متصفحك لا يفك الضغط. افتح الملف في تطبيق الملفات ليُفك، ثم اختر export.xml.');st=st.pipeThrough(new DecompressionStream('deflate-raw'))}
 const R={w:{},bf:{},waist:{},h:null,hd:'',cardio:[],skip:{}},rd=st.pipeThrough(new TextDecoderStream()).getReader(),
  rec=/<Record type="HKQuantityTypeIdentifier(BodyMass|BodyFatPercentage|WaistCircumference|Height)"[^>]*>/g,wre=/<Workout\s[^>]*>|<WorkoutStatistics\s[^>]*>|<\/Workout>|<WorkoutActivity\s[^>]*>|<\/WorkoutActivity>/g;
 let tail='',wk=null;
 // أبكر قراءة في اليوم، كما يُقاس الوزن عادة صباحًا
 const keep=(o,d,t,v)=>{if(!o[d]||t<o[d][0])o[d]=[t,v]};
 const endW=()=>{const W=wk,a=W.a,k=(a.workoutActivityType||'').replace('HKWorkoutActivityType',''),type=has(HK_TYPE,k)?HK_TYPE[k]:null;wk=null;
  if(!type){const g=/Strength|CoreTraining/.test(k)?'strength':'other';R.skip[g]=(R.skip[g]||0)+1;return}
  const d=(a.startDate||'').slice(0,10),min=!/^\d{4}-\d\d-\d\d$/.test(d)?0:+a.duration*({s:1/60,sec:1/60,h:60,hr:60}[a.durationUnit]||1);if(!d||!(min>=1))return;
  // إحصاءات التمرين نفسه، وإلا مجموع أنشطته (التمارين متعددة الرياضات في الإصدارات الأحدث)
  const st=re=>{const t=W.s.filter(x=>re.test(x.type));return t.length?t:W.sa.filter(x=>re.test(x.type))},sum=(l,u)=>l.reduce((v,x)=>v+(+x.sum||0)*(u[x.unit]??1),0),hr=st(/IdentifierHeartRate$/)[0],
   km=a.totalDistance?+a.totalDistance*(HK_LEN[a.totalDistanceUnit]??1):sum(st(/Distance/),HK_LEN),
   kcal=a.totalEnergyBurned?+a.totalEnergyBurned*(HK_EN[a.totalEnergyBurnedUnit]??1):sum(st(/ActiveEnergyBurned/),HK_EN),bas=sum(st(/BasalEnergyBurned/),HK_EN);
  R.cardio.push({date:d,type,min:Math.round(min),km:km>0?+km.toFixed(2):'',hr:hr&&+hr.average>0?Math.round(+hr.average):'',kcal:kcal>0?Math.round(kcal):0,basal:bas>0?Math.round(bas):0,key:a.startDate+'|'+k})};
 const scan=x=>{for(const m of x.matchAll(rec)){const a=attrs(m[0]),t=a.startDate||'',d=t.slice(0,10),v=+a.value;if(!/^\d{4}-\d\d-\d\d$/.test(d)||!(v>0))continue;
   if(m[1]=='BodyMass'){const kg=v*({lb:.45359237,g:.001,st:6.35029318}[a.unit]||1);if(kg>20&&kg<400)keep(R.w,d,t,kg)}
   else if(m[1]=='BodyFatPercentage'){const p=v<=1?v*100:v;if(p>2&&p<70)keep(R.bf,d,t,p)}
   else{const cm=v*({m:100,in:2.54,ft:30.48,mm:.1}[a.unit]||1);if(m[1]=='Height'){if(cm>90&&cm<250&&t>=R.hd){R.h=cm;R.hd=t}}else if(cm>40&&cm<250)keep(R.waist,d,t,cm)}}
  for(const m of x.matchAll(wre)){const t=m[0];if(t=='</Workout>'){if(wk)endW()}else if(t=='</WorkoutActivity>'){if(wk)wk.in=0}else if(t.startsWith('<WorkoutStatistics')){if(wk)(wk.in?wk.sa:wk.s).push(attrs(t))}else if(t.startsWith('<WorkoutActivity')){if(wk&&!t.endsWith('/>'))wk.in=1}else{if(wk)endW();wk={a:attrs(t),s:[],sa:[],in:0};if(t.endsWith('/>'))endW()}}};
 for(;;){const{value,done}=await rd.read();if(done)break;const t=tail+value;let c=t.lastIndexOf('\n');if(c<0)c=t.lastIndexOf('>');if(c<0){tail=t;continue}scan(t.slice(0,c+1));tail=t.slice(c+1)}
 scan(tail);if(wk)endW();return R}
// موضع export.xml في الملف المضغوط من الفهرس المركزي، مع دعم ZIP64 للملفات الكبيرة
async function zipEntry(f){const n=Math.min(f.size,66000),b=new DataView(await f.slice(f.size-n).arrayBuffer());let e=-1;for(let i=n-22;i>=0;i--)if(b.getUint32(i,true)==0x06054b50){e=i;break}if(e<0)return null;
 let cds=b.getUint32(e+12,true),cdo=b.getUint32(e+16,true);
 if((cdo==0xFFFFFFFF||cds==0xFFFFFFFF)&&e>=20&&b.getUint32(e-20,true)==0x07064b50){const z=Number(b.getBigUint64(e-12,true)),y=new DataView(await f.slice(z,z+56).arrayBuffer());cds=Number(y.getBigUint64(40,true));cdo=Number(y.getBigUint64(48,true))}
 const cd=new DataView(await f.slice(cdo,cdo+cds).arrayBuffer()),td=new TextDecoder();let best=null;
 for(let p=0;p+46<=cd.byteLength&&cd.getUint32(p,true)==0x02014b50;){const meth=cd.getUint16(p+10,true),nl=cd.getUint16(p+28,true),xl=cd.getUint16(p+30,true),cl=cd.getUint16(p+32,true),name=td.decode(new Uint8Array(cd.buffer,cd.byteOffset+p+46,nl));let cs=cd.getUint32(p+20,true),us=cd.getUint32(p+24,true),off=cd.getUint32(p+42,true);
  for(let q=p+46+nl,qe=q+xl;q+4<=qe;){const id=cd.getUint16(q,true),sz=cd.getUint16(q+2,true);if(id==1){let r=q+4;if(us==0xFFFFFFFF){us=Number(cd.getBigUint64(r,true));r+=8}if(cs==0xFFFFFFFF){cs=Number(cd.getBigUint64(r,true));r+=8}if(off==0xFFFFFFFF)off=Number(cd.getBigUint64(r,true))}q+=4+sz}
  if(/\.xml$/i.test(name)&&!/cda|__MACOSX|\/\._/i.test(name)&&(!best||us>best.us))best={meth,cs,us,off};p+=46+nl+xl+cl}
 if(!best)return null;const lh=new DataView(await f.slice(best.off,best.off+30).arrayBuffer());if(lh.getUint32(0,true)!=0x04034b50)return null;
 return{start:best.off+30+lh.getUint16(26,true)+lh.getUint16(28,true),size:best.cs,method:best.meth}}
const hkForm=r=>{const k=o=>Object.keys(o).sort(),dd=d=>`${dShort.format(at(d))} ${d.slice(0,4)}`,span=l=>!l.length?'':l[0]==l.at(-1)?dd(l[0]):`من ${dd(l[0])} إلى ${dd(l.at(-1))}`,cd=r.cardio.map(c=>c.date).sort(),
  rows=[['w','الوزن',k(r.w)],['bf','نسبة الدهون',k(r.bf)],['waist','محيط الخصر',k(r.waist)],['cardio','جلسات الكارديو',cd]].filter(x=>x[2].length),sk=r.skip;
 if(!rows.length&&!r.h)return'<p class="err">لم نجد في الملف وزنًا ولا قياسات ولا جلسات كارديو.</p>';
 return`<form id="hk" class="form"><fieldset class="pick"><legend>ما الذي تستورده؟</legend>${rows.map(([n,t,l])=>`<label class="opt"><input type="checkbox" name="${n}" checked><span><b>${t}: ${N(l.length)}</b><small>${span(l)}</small></span></label>`).join('')}${r.h?`<label class="opt"><input type="checkbox" name="h"${Math.abs(r.h-S.profile.height)>=1?' checked':''}><span><b>الطول: ${N(r.h,0)} سم</b><small>في ملفك الآن ${N(S.profile.height)} سم</small></span></label>`:''}</fieldset>
 <label>استورد ما بعد تاريخ<input type="date" name="from" value="${ago(365)}" max="${iso()}"></label>
 ${sk.strength||sk.other?`<p class="s">${[sk.strength&&`تُترك تمارين القوة (${N(sk.strength)}) لأن تطبيق صحتي لا يحفظ مجموعاتها وأوزانها`,sk.other&&`وأنشطة أخرى لا يتتبعها حديد (${N(sk.other)})`].filter(Boolean).join('، ')}.</p>`:''}
 <p class="s">لا تُستبدل قراءة سجلتها بنفسك في اليوم نفسه، ولا تتكرر جلسة كارديو موجودة.</p><div class="row"><button class="pri">استورد</button></div></form>`};
F.hk=o=>{const r=U.hk,from=o.from||'0000',today=iso(),c={read:0,cardio:0,same:0};if(!r)return;
 const body=(n,field)=>{if(!o[n])return;Object.entries(r[n]).forEach(([d,[,v]])=>{if(d<from||d>today)return;let b=S.body.find(x=>x.date==d&&!x.demo);if(!b){b={id:uid(),date:d};S.body.push(b)}if(b[field]==null||b[field]===''){b[field]=+v.toFixed(1);c.read++}else c.same++})};
 body('w','weight');body('bf','bf');body('waist','waist');
 if(o.cardio)r.cardio.forEach(x=>{if(x.date<from||x.date>today)return;if(S.cardio.some(y=>y.hk==x.key||y.date==x.date&&y.type==x.type&&Math.abs(y.min-x.min)<=3)){c.same++;return}
  // سعرات صحتي «النشطة» صافية، فيُضاف إليها حرق الراحة لتوافق سعرات حديد الإجمالية
  S.cardio.push({id:uid(),date:x.date,type:x.type,min:x.min,km:x.km,hr:x.hr,kcal:x.kcal?Math.round(x.kcal+(x.basal||Calc.restKcal(x.min,kg()))):Calc.cardioKcal(x.type,x.min,x.km,kg()),kcalSet:x.kcal?1:0,hk:x.key});c.cardio++});
 if(o.h&&r.h)S.profile.height=Math.round(r.h);
 S.body.sort(by);S.cardio.sort(by);U.hk=null;
 const qn=n=>count(n,'قياس واحد','قياسان','قياسات','قياسًا'),cn=n=>count(n,'جلسة كارديو واحدة','جلستا كارديو','جلسات كارديو','جلسة كارديو');
 toast(c.read||c.cardio?`استُورد ${[c.read&&qn(c.read),c.cardio&&cn(c.cardio)].filter(Boolean).join(' و')}${c.same?`، وتُرك ${N(c.same)} مسجلًا من قبل`:''}`:c.same?'كل ما في الملف مسجل عندك من قبل':'لا جديد في الفترة التي اخترتها',0,c.read||c.cardio?'ok':'info')};

/* ───────── مؤقت الراحة ───────── */
let end=0,ac;
function tone(v=.2,f=880){try{ac||=new AudioContext;ac.resume();const o=ac.createOscillator(),g=ac.createGain();o.frequency.value=f;g.gain.value=v;o.connect(g).connect(ac.destination);o.start();o.stop(ac.currentTime+.25)}catch{}}
// الراحة بألوان الإشارة: كهرماني انتظر، أحمر في آخر 5 ثوانٍ، أخضر انطلق
let dur=0,finT;
function rest(s){clearTimeout(finT);end=Date.now()+s*1e3;dur=s*1e3;const r=$('#rest');r.className='rest';r.innerHTML=`<span class="rl">${ico('timer')}راحة</span><b></b>${B('plus','15 ث')}${B('skip','تخطَّ')}<i class="rp"></i>`;r.hidden=false;tick()}
const stopRest=()=>{end=0;clearTimeout(finT);$('#rest').hidden=true};
A.plus=()=>{end+=15e3;dur=Math.max(dur,end-Date.now());tick()};A.skip=stopRest;
function tick(){if(end){const ms=end-Date.now(),s=Math.ceil(ms/1e3),r=$('#rest');if(s<=0){end=0;tone();setTimeout(()=>tone(.2,1175),280);navigator.vibrate?.([200,100,200]);r.className='rest fin';r.innerHTML=`<b>${ico('check')}انتهت الراحة، ابدأ المجموعة التالية</b>${B('skip','حسنًا','',{ic:''})}`;finT=setTimeout(stopRest,5000)}
  else{r.classList.toggle('soon',s<=5);r.querySelector('b').textContent=`${Math.floor(s/60)}:${String(s%60).padStart(2,0)}`;r.querySelector('.rp').style.width=Math.max(0,ms/dur*100)+'%'}}
 const c=$('#clock');if(c&&S.active)c.textContent=elapsed()}
setInterval(tick,250);

/* ───────── التشغيل ───────── */
// لون كل صفحة، ويظهر في شريطها وأيقونتها وأزرارها ومخططاتها
const DOM={today:'today',workout:'str',gym:'str',plan:'str',cardio:'car',body:'body',food:'food',tools:'tool',profile:'tool'};
// الأشرطة والحلقات تتحرك من قيمتها السابقة إلى الجديدة، ومن الصفر عند دخول الصفحة
const grow=was=>{if(calm)return;document.querySelectorAll('#main [data-k]').forEach(e=>{const v=+e.dataset.v,o=was[e.dataset.k]??0,f=e.querySelector('.fl');if(o==v||!f?.animate)return;const t={duration:750,easing:'cubic-bezier(.2,.8,.2,1)'};f.tagName=='circle'?f.animate([{strokeDashoffset:100-o+'px'},{strokeDashoffset:100-v+'px'}],t):f.animate([{width:o+'%'},{width:v+'%'}],t)})};
const NAV=[['today','اليوم','M4 11l8-7 8 7v9h-5v-6H9v6H4z'],['workout','التمارين','M2 12h20M6 7v10M9 5v14M15 5v14M18 7v10'],['cardio','الكارديو','M2 13h5l3-8 4 14 3-6h5'],['body','الجسم','M12 3a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5M5 11h14M9 11l1 10M15 11l-1 10'],['food','التغذية','M7 3v7a2 2 0 0 1-4 0V3M5 12v9M17 3c-3 2-3 8 0 10v8'],['tools','الحاسبات','M5 3h14v18H5zM8 7h8M8 12h1M12 12h1M16 12h0M8 16h1M12 16h1M16 16h0']];
const route=()=>{const h=location.hash.slice(1);return V[h]?h:'today'};
const ro=new ResizeObserver(es=>es.forEach(e=>e.target._d&&e.target.clientWidth&&e.target._d(e.target)));
const draw=()=>charts.forEach(([id,f])=>{const el=document.getElementById(id);if(el&&!el._d){el._d=f;f(el);ro.observe(el)}});
function render(){
 const r=route(),f=document.activeElement,key=f?.id?'#'+CSS.escape(f.id):f?.dataset?.a?Object.entries(f.dataset).map(([k,v])=>`[data-${k}="${CSS.escape(v)}"]`).join(''):'';
 const was=r==U.r?Object.fromEntries([...document.querySelectorAll('#main [data-k]')].map(e=>[e.dataset.k,+e.dataset.v])):{};U.r=r;document.body.dataset.d=DOM[r];
 ro.disconnect();charts=[];$('#main').innerHTML=V[r]()+`<footer><p>الحسابات تقديرية للبالغين الأصحاء وليست نصيحة طبية. إن كان لديك إصابة أو مرض أو حمل فاستشر مختصًا قبل البدء.</p></footer>`;
 $('#nav').innerHTML=NAV.map(([k,t,d])=>`<a href="#${k}" data-d="${DOM[k]}"${k==r?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${t}</a>`).join('');
 $('.me').toggleAttribute('aria-current',r=='profile');$('#demo').hidden=!S.demo;draw();calc();grow(was);
 if(U.pop){document.getElementById(U.pop)?.classList.add('pop');U.pop=''}
 const bd=$('#main .band');if(bd)$('meta[name=theme-color]').content=getComputedStyle(bd).backgroundColor;
 if(key&&!$('#dlg').open)try{$('#main '+key)?.focus({preventScroll:true})}catch{}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b){U.act=b.dataset.a;A[b.dataset.a](b.dataset,b)}else if(e.target==$('#dlg'))close()});
document.addEventListener('submit',async e=>{e.preventDefault();const f=e.target,stay=await F[f.getAttribute('id')](Object.fromEntries(new FormData(f)));if(!stay){save();close();render()}});
document.addEventListener('input',e=>{const t=e.target;
 if(t.dataset.set){const[i,j,k]=t.dataset.set.split(',');S.active.ex[i].sets[j][k]=t.value===''?'':Math.max(0,+t.value);
  if(k=='w')S.active.ex[i].sets.forEach((s,n)=>{if(n>j&&!s.ok){s.w=S.active.ex[i].sets[j].w;$(`#s${i}-${n}w`).value=s.w}});
  save();$('#prog').innerHTML=progress()}
 else if(t.id=='wname'){S.active.name=t.value;save()}
 else if(t.closest('#cardio'))cardioLive(t)
 else if(t.dataset.q){U.q=t.value;t.closest('dialog,section').querySelector('#lib').innerHTML=libList(t.dataset.q)}
 else if(t.id=='fq'){U.fq=t.value;$('#flist').innerHTML=foodList()}
 else if(t.id=='f-g'&&$('#fsum'))fsum();
 else if(t.id=='stext')waLink();
 else if(t.dataset.pf||t.dataset.pd||t.dataset.pe)planInput(t);
 else if('calc'in t.dataset)calc()});
document.addEventListener('change',e=>{if(e.target.id=='hkfile')readHealth(e.target.files[0])});
addEventListener('hashchange',()=>{const inb=inbound();U.limit=8;U.q='';U.muscle='';if(route()=='food')U.date=iso();if($('#dlg').open)close();render();scrollTo(0,0);if(inb)offerPlan(inb)});
// نافذتان مفتوحتان: خذ آخر حفظ
addEventListener('storage',e=>{if(e.key==KEY&&e.newValue){S={...blank(),...JSON.parse(e.newValue)};regEx();render()}});
{const inb=inbound();render();if(inb)offerPlan(inb)}
if('serviceWorker'in navigator&&!inframe&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js').catch(()=>{});
}
