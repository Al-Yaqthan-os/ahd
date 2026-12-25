/* ===================== launching a building needs the Ministry: legal checks, escrow account, units left, owners, title deeds ===================== */
(function(){
const LS=()=>S.launch||(S.launch={});
const BANKS=['بنك مسقط','البنك الوطني العماني','بنك ظفار','بنك صحار الدولي','بنك نزوى'];
const h=s=>{let x=2166136261; for(const c of s){x^=c.charCodeAt(0); x=Math.imul(x,16777619)>>>0} return x};
const CHECKS=[['permit','رخصة البناء من البلدية سارية'],['land','سند ملكية الأرض باسم المطوّر'],['plans','المخططات الهندسية معتمدة'],['cr','السجل التجاري ساري ونشاطه تطوير عقاري'],['escrow','حساب الضمان مفتوح باسم المشروع لدى بنك مرخّص'],['contract','نموذج عقد البيع على الخارطة مطابق للقانون'],['insure','وثيقة تأمين المشروع والمقاول']];
const LETTERS='ABCDEFGH';
/* buildings launched by developers live in the state; approved ones join their project */
function inject(){ Object.entries(LS()).forEach(([k,o])=>{ if(!o.pid||!PROJECTS[o.pid]) return;
  if(!BLDG[k]) BLDG[k]={name:'المبنى '+o.letter,sub:'5 طوابق · 20 شقة',p:o.pid,k:PROJECTS[o.pid].k,letter:o.letter};
  if(S.done[k]==null) S.done[k]=0;
  const b=PROJECTS[o.pid].b; if(o.st==='approved'&&!b.includes(k)) b.push(k) }) }
inject();
const _bL=window.bL;
const info=k=>{ const o=LS()[k]; if(o) return o; const a=h(k+'esc'); return {st:'approved',pid:BLDG[k].p,letter:bL(k),escrow:{bank:PROJECTS[BLDG[k].p].bank||BANKS[a%BANKS.length],acct:PROJECTS[BLDG[k].p].esc||'ESC-'+String(a%90000000+10000000)},seed:true} };
const approved=k=>info(k).st==='approved';
window.bInfo=info;

/* units of a building that is not approved can't be sold */
const _base=baseSt;
baseSt=function(b,n){ if(!approved(b)) return 'off'; const o=S.inv&&S.inv[`${b}-${n}`]; return LS()[b]&&!(o&&o.st)?'avail':_base(b,n) };

/* money in the escrow account of a building */
function escrow(k){ let real=0,owners=[]; Object.entries(S.users||{}).forEach(([uk,u])=>(u.apts||[]).forEach((a,i)=>{ if(a.reserved&&a.unit&&a.unit.split('-')[0]===k){
    const x=withUser(uk+'#'+i,()=>({paid:paid(),price:price(),rem:remaining()})); real+=x.paid; owners.push({key:uk+'#'+i,u,a,...x}) } }));
  let seed=0; for(let n=1;n<=20;n++){ const id=`${k}-${n}`; if(owners.some(o=>o.a.unit===id)) continue; const s=_base(k,n); if(!approved(k)) continue;
    const m=window.ownerMoney?ownerMoney(id):null; if(m) seed+=m.paid }
  return {total:real+seed,real,owners} }
const cnt=(k,s)=>{let c=0; for(let n=1;n<=20;n++) if(unitSt(k,+n)===s) c++; return c};

/* ---------- developer: launch a new building ---------- */
const devP=()=>Object.keys(PROJECTS).filter(p=>S.session&&PROJECTS[p].cr===S.session.id);
SC['dev-launch']=()=>{ const P=devP(); const pid=P.includes(S.lp)?S.lp:P[0]; if(!pid) return {title:'طرح مبنى جديد',body:''};
  const used=Object.keys(BLDG).filter(k=>BLDG[k].p===pid).length, letter=LETTERS[used]||'?';
  return {title:'طرح مبنى جديد',body:`
  <div class="needcard">${ic('lock',18)}<span>ما يُعرض المبنى للبيع إلا بعد ما تعتمده وزارة الإسكان وتتأكد من الترخيص وحساب الضمان.</span></div>
  <form id="fLaunch" class="stack" novalidate>
  <div class="card form"><h2>المبنى</h2>
   <div class="field"><label for="lpid">المشروع</label><select class="input" id="lpid">${P.map(p=>`<option value="${p}" ${p===pid?'selected':''}>${PROJECTS[p].name}</option>`).join('')}</select></div>
   <div class="grid2"><div class="fact"><span class="label">اسم المبنى</span><b>المبنى ${letter}</b></div><div class="fact"><span class="label">الشقق</span><b>5 طوابق · <span class="num">20</span> شقة</b></div></div>
   <div class="field"><label for="lprm">رقم رخصة البناء</label><input class="input num" id="lprm" dir="ltr" placeholder="BP-2026-00000"><span class="err" id="elprm"></span></div></div>
  <div class="card form"><h2>حساب الضمان</h2>
   <div class="small muted">كل دفعات المشترين تدخل هذا الحساب، وما يصرف منه المطوّر إلا بموافقة الوزارة حسب نسبة الإنجاز.</div>
   <div class="field"><label for="lbank">البنك</label><select class="input" id="lbank">${BANKS.map(b=>`<option>${b}</option>`).join('')}</select></div>
   <div class="field"><label for="lacct">رقم حساب الضمان</label><input class="input num" id="lacct" dir="ltr" inputmode="numeric" placeholder="0000 0000 0000"><span class="err" id="elacct"></span></div></div>
  <div class="card form"><h2>المستندات</h2>
   <div class="field"><label for="ldocs">ارفع المستندات (الرخصة، سند الأرض، المخططات، التأمين)</label><input class="input" id="ldocs" type="file" multiple accept=".pdf,image/*"><span class="err" id="eldocs"></span></div></div>
  <button class="btn primary" type="submit">${ic('upload',18)} إرسال للوزارة للاعتماد</button></form>`} };

/* ---------- Ministry: review a launch ---------- */
SC['gov-launch']=()=>{ const k=S.param, o=LS()[k]; if(!o) return {title:'طلب طرح',body:''}; const P=PROJECTS[o.pid], done=o.checks||{}, all=CHECKS.every(([c])=>done[c]);
  return {title:'طلب طرح مبنى',body:`
  <div class="card"><div class="between"><h2>${P.name} · المبنى ${o.letter}</h2>${chip(o.st==='approved'?'معتمد':o.st==='rejected'?'مرفوض':'بانتظار المراجعة',o.st==='approved'?'c-green':o.st==='rejected'?'c-red':'c-gold')}</div>
   <div class="kv"><span>المطوّر</span><b>${P.dev}</b></div><div class="kv"><span>السجل التجاري</span><b class="num">${P.cr}</b></div>
   <div class="kv"><span>رخصة البناء</span><b class="num" dir="ltr">${esc(o.permit)}</b></div><div class="kv"><span>الشقق</span><b><span class="num">20</span> شقة · 5 طوابق</b></div>
   <div class="kv"><span>المستندات</span><b>${(o.files||[]).length?`<span class="num">${o.files.length}</span> ملف`:'—'}</b></div><div class="kv"><span>تاريخ الطلب</span><b>${o.submitted}</b></div></div>
  <div class="card"><h2>حساب الضمان</h2><div class="kv"><span>البنك</span><b>${o.escrow.bank}</b></div><div class="kv"><span>رقم الحساب</span><b class="num" dir="ltr">${esc(o.escrow.acct)}</b></div></div>
  <div class="card"><h2>التحقق القانوني</h2><div class="small muted">تأكد من كل بند قبل الاعتماد.</div>
   <div class="stack" style="gap:6px">${CHECKS.map(([c,l])=>`<label class="check"><input type="checkbox" data-chk="${c}" ${done[c]?'checked':''} ${o.st!=='pending'?'disabled':''}>${l}</label>`).join('')}</div></div>
  ${o.st==='pending'?`<div class="field"><label for="lnote">ملاحظة للمطوّر (مطلوبة عند الرفض)</label><textarea class="input" id="lnote" rows="2">${esc(o.note||'')}</textarea></div>
   <div class="grid2"><button class="btn green" data-act="lapprove" data-k="${k}" ${all?'':'disabled'}>${ic('check',16)} اعتماد الطرح</button><button class="btn ghost danger" data-act="lreject" data-k="${k}">رفض</button></div>
   ${all?'':`<div class="small muted" style="text-align:center">الاعتماد يتفعّل بعد التحقق من كل البنود (<span class="num">${CHECKS.filter(([c])=>done[c]).length}</span> من <span class="num">${CHECKS.length}</span>).</div>`}`
   :o.note?`<div class="card small"><b>ملاحظة الوزارة:</b> ${esc(o.note)}</div>`:''}`} };
A.lapprove=el=>{ const k=el.dataset.k, o=LS()[k]; if(!CHECKS.every(([c])=>(o.checks||{})[c])) return; o.st='approved'; o.decided=today(); o.by=S.session&&S.session.name; inject(); save();
  notify(['developer'],'اعتماد طرح مبنى',`${PROJECTS[o.pid].name} · المبنى ${o.letter} صار معروضاً للبيع.`);
  sendWA(`✅ وزارة الإسكان والتخطيط العمراني\n\nتم اعتماد طرح ${PROJECTS[o.pid].name} · المبنى ${o.letter}.\nحساب الضمان: ${o.escrow.bank} ${o.escrow.acct}\nالشقق متاحة الحين للمستثمرين على البيع على الخارطة.`); render(); toast('تم الاعتماد') };
A.lreject=el=>{ const k=el.dataset.k, o=LS()[k], n=document.getElementById('lnote'); const note=(n&&n.value||'').trim(); if(!note){ toast('اكتب سبب الرفض للمطوّر'); n&&n.focus(); return }
  o.st='rejected'; o.note=note; o.decided=today(); save(); notify(['developer'],'رفض طرح مبنى',`${PROJECTS[o.pid].name} · المبنى ${o.letter}: ${note}`); render(); toast('تم الرفض') };

/* ---------- Ministry: every building, its escrow, units left, owners, title deeds ---------- */
SC['gov-projects']=()=>{ const L=Object.keys(BLDG); const pend=L.filter(k=>info(k).st==='pending');
  return {title:'المشاريع والمباني',body:`
  ${pend.length?`<div class="sec">طلبات طرح جديدة</div><div class="stack">${pend.map(k=>{const o=info(k);return `<button class="ap-row" data-go="gov-launch" data-p="${k}"><span class="ap-d">${ic('bldg',20)}</span><span class="grow"><b>${PROJECTS[o.pid].name} · المبنى ${o.letter}</b><small class="muted">${PROJECTS[o.pid].dev} · ${o.submitted}</small></span>${chip('بانتظار المراجعة','c-gold')}</button>`}).join('')}</div>`:''}
  ${Object.keys(PROJECTS).map(p=>{ const B=L.filter(k=>BLDG[k].p===p&&info(k).st!=='pending'); if(!B.length) return ''; return `<div class="sec">${PROJECTS[p].name}</div><div class="stack">${B.map(k=>{ const o=info(k), e=approved(k)?escrow(k):{total:0,owners:[]}, av=cnt(k,'avail');
    return `<button class="gp-card" data-go="gov-bldg" data-p="${k}"><div class="between"><b>${BLDG[k].name}</b>${chip(o.st==='approved'?'معتمد':'مرفوض',o.st==='approved'?'c-green':'c-red')}</div>
      <div class="gp-g"><div><span>باقي للبيع</span><b class="num">${av}</b></div><div><span>الملاك</span><b class="num">${20-av-cnt(k,'off')}</b></div><div><span>الإنجاز</span><b class="num">${S.done[k]}%</b></div><div><span>حساب الضمان</span><b>${fmt(e.total)}</b></div></div></button>` }).join('')}</div>` }).join('')}`} };

SC['gov-bldg']=()=>{ const k=S.param, o=info(k), P=PROJECTS[BLDG[k].p], e=escrow(k), av=cnt(k,'avail'), off=cnt(k,'off'), done=S.done[k]>=100;
  const rows=[]; for(let n=1;n<=20;n++){ const id=`${k}-${n}`, x=window.buyerOf?buyerOf(id):null; if(!x) continue; const r=e.owners.find(w=>w.a.unit===id);
    rows.push({id,x,r}) }
  const elig=rows.filter(w=>w.r&&w.r.rem===0&&done&&w.r.a.keyGot&&w.r.a.own!==2);
  return {title:`${P.name} · ${BLDG[k].name}`,body:`
  <div class="grid2"><div class="fact"><span class="label">باقي للبيع</span><b class="num">${av} / 20</b></div><div class="fact"><span class="label">شقق لها مالك</span><b class="num">${20-av-off}</b></div></div>
  <div class="card"><div class="between"><h2>حساب الضمان</h2><b>${fmt(e.total)}</b></div><div class="kv"><span>البنك</span><b>${o.escrow.bank}</b></div><div class="kv"><span>رقم الحساب</span><b class="num" dir="ltr">${o.escrow.acct}</b></div>
   <div class="small muted">رصيد دفعات المشترين المسجّلة لدى الوزارة.</div></div>
  <div class="card"><div class="between"><h2>الإنجاز</h2><b class="num">${S.done[k]}%</b></div>${bar(S.done[k],done?'':'gold')}<div class="small muted">${done?'اكتمل البناء.':'إصدار الملكية يكون بعد اكتمال البناء.'}</div></div>
  <div class="sec">إنجازات المشروع</div>${govLog(k)}
  <div class="between"><div class="sec" style="margin:0">الملاك المسجّلون لدى المطوّر</div>${elig.length>1?`<button class="btn green sm" data-act="deedall" data-k="${k}">إصدار للجميع (<span class="num">${elig.length}</span>)</button>`:''}</div>
  <div class="stack">${rows.map(({id,x,r})=>{ const st=!r?{t:'بيانات المالك مسجّلة',c:'c-info'}:r.a.own===2?{t:r.a.deedGot?'استلم المالك الملكية':'صدرت الملكية',c:'c-green'}:r.rem>0?{t:`متبقي ${N(r.rem)} ر.ع`,c:'c-gold'}:!done?{t:'سدّد كامل الثمن',c:'c-info'}:!r.a.keyGot?{t:'بانتظار تسليم المفتاح',c:'c-gold'}:{t:`استلم المفتاح${r.a.keyAt?' · '+r.a.keyAt:''}`,c:'c-green'};
     return `<div class="by-row"><span class="iv-no num">${uNo(id)}</span><div class="grow"><b>${esc(x.name)}</b><div class="small muted">الرقم المدني <b class="num" dir="ltr">${x.civil||'—'}</b></div>${r?`<div class="small muted">مدفوع <span class="num">${N(r.paid)}</span> من <span class="num">${N(r.price)}</span> ر.ع${r.a.deed?` · سند <span class="num" dir="ltr">${r.a.deed}</span>`:''}</div>`:''}</div>
      <div class="iv-end">${chip(st.t,st.c)}${r&&r.rem===0&&done&&r.a.keyGot&&r.a.own!==2?`<button class="btn green sm" data-act="deed" data-key="${r.key}">إصدار الملكية</button>`:''}</div></div>` }).join('')||`<div class="card small muted" style="text-align:center">ما فيه ملاك في هذا المبنى بعد.</div>`}</div>
  <div class="small muted">تصدر الوزارة الملكية بعد اكتمال البناء وسداد كامل الثمن وتسليم المفتاح للمالك، بدون الرجوع للمطوّر. وسداد كامل المبلغ، بدون الرجوع للمطوّر.</div>`} };

function govLog(k){ const L=(window.aptBlog?aptBlog(k):[]); if(!L.length) return `<div class="card small muted">ما فيه تحديثات من المطوّر بعد.</div>`;
  return `<div class="card glog">${L.slice(0,8).map((e,i)=>`<div class="gl-row ${i?'':'last'}"><i class="num">${e.p}%</i><div class="grow"><b>${esc(e.t)}</b><span class="small muted">${e.at}${e.v?' · معتمد':' · من المطوّر'}</span></div></div>`).join('')}</div>` }
function issue(key){ withUser(key,()=>{ if(S.own===2) return; S.own=2; S.deed='OM-MCT-'+new Date().getFullYear()+'-'+String(Math.floor(100000+Math.random()*900000)); S.deedDate=today();
  sendWA(`🏠 وزارة الإسكان والتخطيط العمراني\n\nصدر سند ملكية الشقة ${uNo(S.unit)} في ${projOf(S.unit).name} باسمك.\nرقم السند: ${S.deed}\nالتاريخ: ${S.deedDate}\n\nتقدر تشوف السند في «شقتي» على البيع على الخارطة.`) });
  const [uk]=key.split('#'); notify(['developer'],'إصدار ملكية',`أصدرت الوزارة ملكية شقة للمالك ${S.users[uk].name}.`) }
A.deed=el=>{ const [uk,ix]=el.dataset.key.split('#'), a=S.users[uk]&&S.users[uk].apts[+ix||0]; if(!a||!a.keyGot) return; issue(el.dataset.key); save(); render(); toast('صدرت الملكية') };
A.deedall=el=>{ const k=el.dataset.k, e=escrow(k); let c=0; if(S.done[k]<100) return; e.owners.forEach(w=>{ if(w.rem===0&&w.a.keyGot&&w.a.own!==2){ issue(w.key); c++ } }); save(); render(); toast(`صدرت ${c} ملكية`) };

/* ---------- wiring ---------- */
const _gh=SC['gov-home']; SC['gov-home']=()=>{ const o=_gh(); const pend=Object.keys(BLDG).filter(k=>info(k).st==='pending').length;
  o.body=`<button class="nextap" data-go="gov-projects"><span class="ap-d">${ic('bldg',22)}</span><span class="grow"><small>المشاريع والمباني</small><b>${pend?`<span class="num">${pend}</span> طلب طرح بانتظارك`:'كل المباني معتمدة'}</b><small>حسابات الضمان، الشقق المتبقية، الملاك، إصدار الملكية</small></span>${ic('next',16)}</button>`+o.body; return o };
const _du=SC['dev-units']; SC['dev-units']=()=>{ const o=_du(); const b=S.dub, i=b&&info(b);
  const banner=i&&i.st==='pending'?`<div class="needcard">${ic('lock',18)}<span>المبنى بانتظار اعتماد وزارة الإسكان. الشقق ما تنعرض للبيع قبل الاعتماد.</span></div>`:i&&i.st==='rejected'?`<div class="needcard">${ic('lock',18)}<span>رفضت الوزارة طرح المبنى: ${esc(i.note||'')}</span></div>`:'';
  o.body=o.body.replace('<div class="iv-stats">',banner+'<div class="iv-stats">').replace(/(<button class="btn ghost" data-go="dev-buyers">)/,`<button class="btn ghost" data-go="dev-launch">${ic('plus',18)} طرح مبنى جديد</button>$1`); return o };
/* owners see their deed */
const _docs=SC['apt-docs']; SC['apt-docs']=()=>{ const o=_docs(); if(S.own===2&&S.deed) o.body=`<div class="card deedcard"><div class="between"><h2>سند الملكية</h2>${chip('صادر من الوزارة','c-green')}</div><div class="kv"><span>رقم السند</span><b class="num" dir="ltr">${S.deed}</b></div><div class="kv"><span>تاريخ الإصدار</span><b>${S.deedDate}</b></div><div class="kv"><span>المالك</span><b>${esc((S.users[S.as]||{}).name||'')}</b></div></div>`+o.body; return o };

const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after();
  document.querySelectorAll('[data-chk]').forEach(c=>{ if(c.dataset.b) return; c.dataset.b=1; c.addEventListener('change',()=>{ const o=LS()[S.param]; if(!o||o.st!=='pending') return; const n=document.getElementById('lnote'); if(n) o.note=n.value; (o.checks=o.checks||{})[c.dataset.chk]=c.checked; save(); render() }) });
  const sel=document.getElementById('lpid'); if(sel&&!sel.dataset.b){ sel.dataset.b=1; sel.addEventListener('change',()=>{ S.lp=sel.value; render() }) }
  const f=document.getElementById('fLaunch'); if(f&&!f.dataset.b){ f.dataset.b=1; f.addEventListener('submit',e=>{ e.preventDefault(); const g=id=>document.getElementById(id), err=(id,t)=>g(id).textContent=t;
    const pid=g('lpid').value, permit=g('lprm').value.trim(), acct=g('lacct').value.replace(/\s/g,''), files=[...g('ldocs').files].map(x=>x.name); let ok=true;
    if(permit.length<5){err('elprm','اكتب رقم رخصة البناء');ok=false} else err('elprm','');
    if(!/^\d{8,16}$/.test(acct)){err('elacct','اكتب رقم الحساب (8 إلى 16 رقم)');ok=false} else err('elacct','');
    if(!files.length){err('eldocs','ارفع مستند واحد على الأقل');ok=false} else err('eldocs','');
    if(!ok) return; const used=Object.keys(BLDG).filter(k=>BLDG[k].p===pid).length, letter=LETTERS[used];
    const free='PQRSTUVWXYZ'.split('').find(c=>!BLDG[c]); if(!free||!letter) return toast('ما يمكن إضافة مبانٍ أكثر لهذا المشروع');
    LS()[free]={pid,letter,st:'pending',permit,escrow:{bank:g('lbank').value,acct:acct.replace(/(\d{4})(?=\d)/g,'$1 ')},files,submitted:today(),checks:{}}; inject(); save();
    notify(['gov'],'طلب طرح مبنى جديد',`${PROJECTS[pid].name} · المبنى ${letter} من ${PROJECTS[pid].dev}`);
    S.dub=free; S.param=free; toast('أُرسل الطلب للوزارة'); go('dev-units',free) }) } };
})();
NAV.gov=NAV.gov.map(x=>x[0]==='gov-own'?['gov-projects','المباني والملكية','bldg']:x);
