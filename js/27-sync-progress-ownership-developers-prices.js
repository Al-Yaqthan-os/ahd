/* ---------- shared records: investor, developer and ministry work on one database ---------- */
(function(){
const DB_DEFAULT='';
const SH=['users','appts','reqs','inv','bm','launch','done','notifs','seedC','seedDemo','seedK','blog','waCfg','devs','nproj','holds','hpol'];
let url='';
try{ const q=new URLSearchParams(location.search).get('db'); if(q) localStorage.setItem('ahd-db',q); url=localStorage.getItem('ahd-db')||'' }catch(e){}
url=(url||DB_DEFAULT).trim().replace(/\/+$/,'').replace(/\/?\.json$/,'');
const ROOT=url?url+'/ahd':'';
const enc=v=>JSON.stringify(v===undefined?null:v);
const flat=()=>{const r={}; SH.forEach(k=>{ if(k==='users'){ const U=S.users||{}; Object.keys(U).forEach(id=>r['users/'+id]=enc(U[id])) } else if(S[k]!==undefined) r[k]=enc(S[k]) }); return r};
const flatR=d=>{const r={}; if(!d||typeof d!=='object') return r; SH.forEach(k=>{ if(k==='users'){ const U=d.users; if(U&&typeof U==='object') Object.keys(U).forEach(id=>{ if(typeof U[id]==='string') r['users/'+id]=U[id] }) } else if(typeof d[k]==='string') r[k]=d[k] }); return r};
const put=(k,v)=>{ if(k.startsWith('users/')){ const id=k.slice(6); S.users=S.users||{}; if(v==null) delete S.users[id]; else S.users[id]=JSON.parse(v) } else { if(v==null) delete S[k]; else S[k]=JSON.parse(v) } };
let base=null, inflight=false, again=false, last=0, err=false, needRender=false;
const typing=()=>{const a=document.activeElement; return a&&/^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)};
function redraw(){ if(typing()||document.querySelector('.ceremony,.sheet.show,.overlay.show')){needRender=true;return} needRender=false; const s=document.getElementById('scr'), y=s?s.scrollTop:0; render(); const n=document.getElementById('scr'); if(n) n.scrollTop=y }
async function sync(){
  if(!ROOT) return; if(inflight){again=true;return} inflight=true;
  try{
    const res=await fetch(ROOT+'.json',{cache:'no-store'}); if(!res.ok) throw 0;
    const R=flatR(await res.json()), L=flat(), keys=new Set([...Object.keys(R),...Object.keys(L)]), up={}; let took=false;
    const first=base===null, empty=!Object.keys(R).length;
    keys.forEach(k=>{ const r=R[k], l=L[k];
      if(r===l) return;
      if(first){ if(r!==undefined&&!empty){ put(k,r); took=true } else if(l!==undefined) up[k]=l; return }
      const b=base[k];
      if(l===b){ put(k,r); took=true }            // only the other side changed
      else up[k]=l===undefined?null:l;           // our change wins
    });
    if(Object.keys(up).length){ const p=await fetch(ROOT+'.json',{method:'PATCH',headers:{'Content-Type':'application/json'},body:JSON.stringify(up)}); if(!p.ok) throw 0 }
    base=flat(); err=false; last=Date.now();
    if(took){ try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){} redraw() }
    else if(needRender) redraw();
  }catch(e){ err=true }
  finally{ inflight=false; if(again){again=false; setTimeout(sync,50)} }
}
let t=null; window.dbKick=()=>{ if(!ROOT||base===null) return; clearTimeout(t); t=setTimeout(sync,250) };
window.dbState=()=>!ROOT?'off':err?'err':base===null?'wait':'ok';
window.dbSync=sync;
if(ROOT){ sync(); setInterval(()=>{ if(!document.hidden) sync() },3000); document.addEventListener('visibilitychange',()=>{ if(!document.hidden) sync() }); window.addEventListener('focus',sync) }

/* ---------- construction progress: only the developer updates it ---------- */
window.progCard=k=>{ const d=S.done[k], st=window.bInfo?bInfo(k).st:'approved';
  if(d>=100) return `<div class="card pg-card"><div class="between"><h2>نسبة الإنجاز</h2><b class="num pg-big">100%</b></div>${bar(100,'')}${chip('اكتمل البناء · بانتظار إصدار الملكيات من الوزارة','c-green')}</div>`;
  if(st!=='approved') return `<div class="card pg-card"><div class="between"><h2>نسبة الإنجاز</h2><b class="num pg-big">${d}%</b></div><span class="small muted">تحديث الإنجاز يكون بعد اعتماد الوزارة للمبنى.</span></div>`;
  return `<div class="card pg-card" data-k="${k}"><div class="between"><h2>تحديث نسبة الإنجاز</h2><b class="num pg-big"><span class="pg-v">${d}</span>%</b></div>
   <div class="pg-track"><input type="range" class="pg-r" min="${d}" max="100" step="1" value="${d}" aria-label="نسبة الإنجاز"><div class="between small muted"><span>الحالي <span class="num">${d}%</span></span><span class="num">100%</span></div></div>
   <div class="pg-steps">${[5,10,25].map(x=>`<button class="chipbtn" data-act="pgadd" data-x="${x}">+<span class="num">${x}</span>%</button>`).join('')}<button class="chipbtn" data-act="pgadd" data-x="100">اكتمل</button></div>
   <label class="small muted" for="pgn-${k}">وش اللي تم في الموقع؟</label><input id="pgn-${k}" class="input pg-n" maxlength="80" placeholder="مثال: صب سقف الطابق الرابع">
   <button class="btn primary" data-act="pgsave" data-b="${k}" disabled>${ic('upload',18)} اعتماد التحديث</button>
   <span class="small muted">يوصل التحديث لكل ملاك المبنى على واتساب، ويظهر للوزارة.</span></div>` };
const pgUI=c=>{ const r=c.querySelector('.pg-r'), v=+r.value; c.querySelector('.pg-v').textContent=v; c.querySelector('[data-act=pgsave]').disabled=v<=+r.min; r.style.setProperty('--p',((v-r.min)/(100-r.min||1)*100)+'%') };
document.addEventListener('input',e=>{ if(e.target.classList&&e.target.classList.contains('pg-r')) pgUI(e.target.closest('.pg-card')) });
A.pgadd=el=>{ const c=el.closest('.pg-card'), r=c.querySelector('.pg-r'); const x=+el.dataset.x; r.value=x===100?100:Math.min(100,+r.value+x); pgUI(c) };
A.pgsave=el=>{ if(S.role!=='developer') return; const c=el.closest('.pg-card'), b=el.dataset.b, v=+c.querySelector('.pg-r').value, note=c.querySelector('.pg-n').value.trim();
  if(v<=S.done[b]) return; const _p=A._progBase; _p({dataset:{b,v,note:note?`${note}`:'تحديث إنجاز من المطوّر'}});
  if(S.done[b]>=100) notify(['gov'],'اكتمال بناء',`${BLDG[b].name} · ${PROJECTS[BLDG[b].p].name}: اكتمل البناء 100%.`);
  save(); render(); toast(`صار الإنجاز ${S.done[b]}%`) };
A._progBase=A.prog;
['prog','complete'].forEach(n=>{ const f=A[n]; if(f) A[n]=el=>{ if(S.role!=='developer') return; return f(el) } });
SC['dev-progress']=()=>({title:'تقدّم البناء',body:myB().map(k=>`<div class="sec">${PROJECTS[BLDG[k].p].name} · ${BLDG[k].name}</div>${progCard(k)}`).join('')});
const _dbo=SC['dev-bo']; SC['dev-bo']=()=>{ const o=_dbo(); if(S.role==='developer') o.body=progCard(S.param)+o.body;
  else o.body=`<div class="card pg-card"><div class="between"><h2>نسبة الإنجاز</h2><b class="num pg-big">${S.done[S.param]}%</b></div>${bar(S.done[S.param],S.done[S.param]<100?'gold':'')}<span class="small muted">يحدّثها المطوّر.</span></div>`+o.body; return o };


const _ghK=SC['gov-home']; SC['gov-home']=()=>{ const o=_ghK(); const R={};
  Object.values(S.users||{}).forEach(u=>(u.apts||[]).forEach(a=>{ if(!a.reserved||!a.unit||!a.keyGot||a.own===2) return; const b=a.unit.split('-')[0]; if(S.done[b]>=100) R[b]=(R[b]||0)+1 }));
  const ks=Object.keys(R); if(!ks.length) return o;
  o.body=ks.map(b=>`<button class="nextap" data-go="gov-bldg" data-p="${b}"><span class="ap-d">${ic('doc',22)}</span><span class="grow"><small>ملكيات جاهزة للإصدار</small><b><span class="num">${R[b]}</span> ${R[b]>2?'ملاك':'مالك'} استلموا المفتاح</b><small>${PROJECTS[BLDG[b].p].name} · ${BLDG[b].name} · اكتمل البناء</small></span>${ic('next',16)}</button>`).join('')+o.body; return o };
/* open straight on the login screen, no splash */
SC.splash=()=>{ S.screen=S.role&&NAV[S.role]?NAV[S.role][0][0]:'login'; return SC[S.screen]() };
A.otpfill=()=>{ const o=document.getElementById('otp'); if(o&&S.pending){ o.value=S.pending.code; o.dispatchEvent(new Event('input')) } };
/* ---------- developers: the investor starts from the company, then its projects ---------- */
(function(){
const DINFO={
 '1234567':{since:2009,hq:'الخوير، مسقط',about:'مشاريع سكنية متوسطة الحجم في مسقط، وتسليم مشروعين سابقين في موعدهما.'},
 '2345678':{since:2012,hq:'السيب، مسقط',about:'مجمعات سكنية للعائلات في السيب والباطنة، بأسعار تبدأ من فئة الشقق الصغيرة.'},
 '3456789':{since:2006,hq:'مدينة السلطان هيثم',about:'أبراج سكنية بتشطيب عالٍ ضمن المخطط العمراني لمدينة السلطان هيثم.'},
 '4567890':{since:2016,hq:'بوشر، مسقط',about:'مبانٍ سكنية صغيرة بإطلالات مفتوحة قريبة من الخدمات والطرق الرئيسية.'},
 '5678901':{since:2019,hq:'العامرات، مسقط',about:'سكن ميسّر للأسر الشابة في العامرات، بمساحات عملية وخطط سداد مرنة.'}};
const devList=()=>{ const m={}; Object.entries(PROJECTS).forEach(([pid,p])=>{ (m[p.cr]=m[p.cr]||{cr:p.cr,name:p.dev,pids:[]}).pids.push(pid) }); return Object.values(m) };
const avail=b=>{ let c=0; for(let n=1;n<=20;n++) if(unitSt(b,n)==='avail') c++; return c };
const dStats=d=>{ const B=d.pids.flatMap(p=>PROJECTS[p].b); return {b:B.length,av:B.reduce((a,b)=>a+avail(b),0),done:Math.round(B.reduce((a,b)=>a+(S.done[b]||0),0)/(B.length||1))} };
const short=n=>n.replace(/^شركة\s+/,'');
const ini=n=>{ const w=n.trim().split(/\s+/); return w[w.length-1][0]||'م' };
const devRow=d=>{ const st=dStats(d); return `<button class="dv-row" data-go="developer" data-p="${d.cr}"><span class="dv-logo">${ini(d.name)}</span><span class="grow"><b>${short(d.name)}</b><small><span class="num">${d.pids.length}</span> ${d.pids.length>1?'مشاريع':'مشروع'} · <span class="num">${st.av}</span> شقة متاحة</small></span>${ic('next',16)}</button>` };
window.devsBlock=()=>`<div class="between"><div class="sec" style="margin:0">المطوّرون العقاريون</div><span class="small muted">مرخّصون من الوزارة</span></div><div class="card dv-list">${devList().map(devRow).join('')}</div>`;
SC.developer=()=>{ const d=devList().find(x=>x.cr===S.param)||devList()[0], st=dStats(d), inf=DINFO[d.cr]||{};
  const saved=S.area; S.area='all'; const pb=SC.projects().body; S.area=saved;
  const cards=pb.split('<div class="card flushp"').slice(1).map(x=>'<div class="card flushp"'+x.split('<div class="demo-note">')[0]).filter(c=>d.pids.some(pid=>c.includes(`data-p="${PROJECTS[pid].b[0]}"`)));
  return {title:short(d.name),body:`<div class="card dv-head"><div class="row"><span class="dv-logo lg">${ini(d.name)}</span><div class="grow"><h2>${d.name}</h2><span class="small muted">السجل التجاري <span class="num">${d.cr}</span>${inf.since?` · منذ <span class="num">${inf.since}</span>`:''}</span></div></div>
   ${inf.about?`<p class="small" style="margin:0;line-height:1.8">${inf.about}</p>`:''}
   <div class="grid3"><div class="fact"><span class="label">المشاريع</span><b class="num">${d.pids.length}</b></div><div class="fact"><span class="label">المباني</span><b class="num">${st.b}</b></div><div class="fact"><span class="label">شقق متاحة</span><b class="num">${st.av}</b></div></div>
   <div class="row small muted">${ic('pin',16)}<span>${inf.hq||''}</span></div>${chip('مرخّص من وزارة الإسكان والتخطيط العمراني','c-green')}</div>
   <div class="sec">خدمات ${short(d.name)}</div>
   <div class="svc3 dv-svc">
    <button class="svc on" data-act="dvproj"><span class="svc-i">${ic('bldg',30)}</span><b>المشاريع</b></button>
    <button class="svc" data-go="book" data-p="${firstAvail(d)}"><span class="svc-i">${ic('cal',30)}</span><b>حجز موعد معاينة</b></button>
    <button class="svc" data-go="${S.reserved?'payments':'buildings'}" data-p="${PROJECTS[d.pids[0]].b[0]}"><span class="svc-i">${ic('wallet',30)}</span><b>خطط السداد</b></button></div>
   <div class="sec" id="dvProj">مشاريع ${short(d.name)}</div>${cards.join('')}`} };
const firstAvail=d=>{ for(const pid of d.pids) for(const b of PROJECTS[pid].b) for(let n=1;n<=20;n++) if(unitSt(b,n)==='avail') return b+'-'+n; return PROJECTS[d.pids[0]].b[0]+'-1' };
A.dvproj=()=>{ const e=document.getElementById('dvProj'); if(e) e.scrollIntoView({behavior:'smooth',block:'start'}) };
const _h=SC['inv-home']; SC['inv-home']=()=>{ const o=_h(); const blk=devsBlock();
  const m=o.body.indexOf('الخدمات الرئيسية'), i=m>0?o.body.lastIndexOf('<div class="sec"',m):-1, j=i>=0?o.body.indexOf('<div class="sumcard"',i):-1;
  o.body=i>=0&&j>i?o.body.slice(0,i)+blk+o.body.slice(j):i>=0?o.body.slice(0,i)+blk+o.body.slice(i):o.body+blk; return o };
})();

/* ---------- buyer category: eligible citizen, citizen, non-Omani each pay a different price ---------- */
(function(){
window.CAT={elig:{t:'مواطن مستحق',d:'مستحق للدعم السكني حسب سجلات الوزارة',k:.85,c:'c-green'},cit:{t:'مواطن غير مستحق',d:'عُماني غير مدرج في سجل الاستحقاق',k:1,c:'c-info'},for:{t:'غير عُماني',d:'مقيم أو مستثمر أجنبي',k:1.15,c:'c-gold'}};
const DEF={'96899698666':'elig','96899554230':'cit'};
window.catOf=uk=>{ const u=S.users&&S.users[uk]; if(u&&CAT[u.cat]) return u.cat; if(DEF[uk]) return DEF[uk]; const h=[...String(uk)].reduce((a,c)=>a+c.charCodeAt(0),0)%3; return ['elig','cit','for'][h] };
window.catK=()=>S.role==='investor'||S.as?CAT[catOf(S.as)].k:1;
const tierTable=id=>{ const mine=catOf(S.as), base=window._priceBase(id,'bare');
  return `<div class="card ct-card"><div class="between"><h2>السعر حسب فئة المشتري</h2>${chip('فئتك: '+CAT[mine].t,CAT[mine].c)}</div>
   ${Object.entries(CAT).map(([k,c])=>`<div class="ct-row ${k===mine?'on':''}"><span class="grow"><b>${c.t}</b><small>${c.d}</small></span><b class="num">${fmt(Math.round(base*c.k/100)*100)}</b></div>`).join('')}
   <span class="small muted">الأسعار بدون أثاث. تتحقق الوزارة من الفئة عند اعتماد العقد.</span></div>` };
const _u=SC.unit; SC.unit=()=>{ const o=_u(); if(S.role!=='investor') return o; const id=S.param||'A-7', t=tierTable(id), i=o.body.indexOf('</figure>');
  o.body=i>=0?o.body.slice(0,i+9)+t+o.body.slice(i+9):t+o.body; return o };
const _pf=SC.profile; SC.profile=()=>{ const o=_pf(); if(S.role!=='investor') return o; const mine=catOf(S.as);
  o.body=`<div class="card ct-card"><div class="between"><h2>فئة المشتري</h2>${chip(CAT[mine].t,CAT[mine].c)}</div><span class="small muted">تحدد الفئة سعر الشقة لك. تتحقق منها وزارة الإسكان عند اعتماد العقد.</span>
   <div class="ct-pick">${Object.entries(CAT).map(([k,c])=>`<button class="${k===mine?'on':''}" data-act="setcat" data-c="${k}"><b>${c.t}</b><small>${c.k<1?'خصم '+Math.round((1-c.k)*100)+'%':c.k>1?'+'+Math.round((c.k-1)*100)+'%':'السعر الأساسي'}</small></button>`).join('')}</div></div>`+o.body; return o };
A.setcat=el=>{ const u=S.users[S.as]; if(!u) return; u.cat=el.dataset.c; save(); render(); toast('صارت الأسعار حسب فئة: '+CAT[u.cat].t) };
})();

/* ---------- a new developer (any commercial registration) can start with a first project ---------- */
(function(){
const mine=()=>Object.keys(PROJECTS).filter(p=>S.session&&PROJECTS[p].cr===S.session.id);
/* investors only see projects that have at least one approved building */
const live=fn=>()=>{ const hid={}; Object.keys(PROJECTS).forEach(k=>{ if(!PROJECTS[k].b.length){ hid[k]=PROJECTS[k]; delete PROJECTS[k] } }); try{ return fn() } finally { Object.assign(PROJECTS,hid) } };
['projects','inv-home','developer','buildings'].forEach(k=>{ if(SC[k]) SC[k]=live(SC[k]) });
/* first launch: the project is created together with its first building */
const _dl=SC['dev-launch']; SC['dev-launch']=()=>{ if(mine().length) return _dl();
  const cr=S.session.id; PROJECTS.__new={name:'مشروع جديد',loc:'',area:'',dev:(window.DEVNAME&&DEVNAME(cr))||'',cr,b:[],k:1,hand:'',permit:''};
  let o; try{ o=_dl() } finally { delete PROJECTS.__new }
  o.body=o.body.replace(/<div class="field"><label for="lpid">[\s\S]*?<\/select><\/div>/,`<input type="hidden" id="lpid" value="__new">
   <div class="field"><label for="lpn">اسم المشروع</label><input class="input" id="lpn" maxlength="40" placeholder="مثال: مساكن الحيل"><span class="err" id="elpn"></span></div>
   <div class="field"><label for="lpl">الموقع</label><input class="input" id="lpl" maxlength="40" placeholder="مثال: الحيل، السيب"><span class="err" id="elpl"></span></div>`).replace('<h2>المبنى</h2>','<h2>مشروعك الأول</h2>');
  return o };
const bind=()=>{ const f=document.getElementById('fLaunch'); if(!f||f.dataset.nb) return; f.dataset.nb=1;
  f.addEventListener('submit',e=>{ const h=document.getElementById('lpid'); if(!h||h.value!=='__new') return;
    const n=document.getElementById('lpn').value.trim(), l=document.getElementById('lpl').value.trim(); let ok=true;
    document.getElementById('elpn').textContent=n.length<3?(ok=false,'اكتب اسم المشروع'):''; document.getElementById('elpl').textContent=l.length<3?(ok=false,'اكتب موقع المشروع'):'';
    if(!ok){ e.stopImmediatePropagation(); e.preventDefault(); return }
    const pid='np'+Date.now().toString(36), cr=S.session.id, p={name:n,loc:l,area:l.split('،')[0].trim(),dev:S.session.name||('المطوّر · '+cr),cr,b:[],k:1,hand:'يُحدد بعد الاعتماد',permit:'',x:50,y:50};
    S.nproj=S.nproj||{}; S.nproj[pid]=p; PROJECTS[pid]=Object.assign({},p,{b:[]}); h.value=pid },true) };
const _ar=window.afterRender; window.afterRender=function(){ if(_ar) _ar(); bind() };
/* company page before anything is approved */
const _co=SC['dev-co']; SC['dev-co']=()=>{ const o=_co(); if(S.role!=='developer') return o; const P=mine(); if(P.length) return o;
  const name=S.session.name||'', pend=Object.keys(BLDG).filter(k=>P.includes(BLDG[k].p));
  o.body=`<div class="card dv-head"><div class="row"><span class="dv-logo lg">${(name.trim().split(/\s+/).pop()||'م')[0]}</span><div class="grow"><h2>${esc(name)}</h2><span class="small muted">السجل التجاري <span class="num">${esc(S.session.id)}</span></span></div></div>
   ${pend.length?`<span class="small muted">طلبك عند وزارة الإسكان. أول ما تعتمد المبنى يظهر مشروعك للمستثمرين.</span>${pend.map(k=>`<div class="kv"><span>${PROJECTS[BLDG[k].p].name} · ${BLDG[k].name}</span>${chip(window.bInfo&&bInfo(k).st==='rejected'?'مرفوض':'بانتظار الاعتماد',window.bInfo&&bInfo(k).st==='rejected'?'c-red':'c-gold')}</div>`).join('')}`
   :`<span class="small muted">ما عندك مشاريع في المنصة بعد. ابدأ بطرح أول مبنى، وتراجعه الوزارة قبل ما يظهر للمستثمرين.</span>`}
   <button class="btn primary" data-go="dev-launch">${ic('plus',18)} طرح مبنى جديد</button></div>`+o.body; return o };
})();

/* status line in the profile */
const _p=SC.profile; SC.profile=()=>{ const o=_p(); const st=dbState(); if(st==='off') return o;
  const txt={ok:'متصل · البيانات مشتركة بين المستثمر والمطوّر والوزارة',wait:'جارٍ الاتصال…',err:'غير متصل · سيُعاد المحاولة تلقائياً'}[st];
  o.body+=`<div class="dbline ${st}"><i></i><span>${txt}</span></div>`; return o };
})();
