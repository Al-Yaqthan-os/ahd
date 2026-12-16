/* ===================== «شقتي»: the investor's apartment space, linked to developer & ministry ===================== */
(function(){
I.chat='<path d="M4 5h16v11H9l-5 4z"/><path d="M8 9h8M8 12h5"/>';
I.tool='<path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18l3 3 6.3-6.3a4 4 0 005.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z"/>';
I.eye='<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>';
I.key='<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M15 8l2 2"/>';
I.flag='<path d="M5 21V4M5 4h11l-2 4 2 4H5"/>';

NAV.investor=[['inv-home','الرئيسية','home'],['projects','المشاريع','bldg'],['profile','حسابي','user']];
NAV.developer=[['dev-home','الرئيسية','home'],['dev-units','الوحدات','bldg'],['dev-appts','المواعيد','cal'],['dev-reqs','الطلبات','chat'],['profile','حسابي','user']];

const now=()=>{const d=new Date();return `${today()} · ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
const reqs=()=>S.reqs||(S.reqs=[]);
const RT={visit:['حجز معاينة','eye'],change:['طلب تعديل','tool'],ask:['استفسار','chat'],complaint:['شكوى','flag']};
const RS={new:['جديد','c-gold'],replied:['تم الرد','c-info'],confirmed:['مؤكد','c-green'],approved:['تمت الموافقة','c-green'],rejected:['مرفوض','c-red'],escalated:['مرفوع للوزارة','c-red'],closed:['مغلق','c-gray']};
const STEPS=['الحجز','العقد','الدفعة الأولى','الأقساط','البناء','الاستلام'];
function stepNow(){ if(!S.signed) return 1; if(!S.downPaid) return 2; if(remaining()>0) return 3; if(S.done[bOf()]<100) return 4; if(!S.keyGot) return 5; return 6 }
const aptPhoto=()=>{const pid=BLDG[bOf()].p; return window.PH&&PH[pid]?`<img src="${phImg(pid)}" alt="">`:projMini(pid)};
const stages=p=>[['الأساسات والحفر',Math.min(100,p*4)],['الهيكل الخرساني',Math.max(0,Math.min(100,(p-20)*2.2))],['الأعمال الكهروميكانيكية',Math.max(0,Math.min(100,(p-45)*2.5))],['التشطيبات',Math.max(0,Math.min(100,(p-65)*3))],['الفحص والتسليم',Math.max(0,Math.min(100,(p-95)*20))]].map(([n,v])=>[n,Math.round(v)]);
function blog(b){ S.blog=S.blog||{}; if(!S.blog[b]){const d=S.done[b]; S.blog[b]=[{at:'1 نوفمبر 2026',p:d,t:'تقرير الإنجاز الشهري',v:true},{at:'1 أكتوبر 2026',p:Math.max(0,d-7),t:'اكتمال أعمال الطابق الحالي',v:true},{at:'1 سبتمبر 2026',p:Math.max(0,d-13),t:'تحديث الموقع وصور الأعمال',v:true}]} return S.blog[b] }
window.aptBlog=blog;

/* ---------- my apartment ---------- */
SC.myapt=()=>{
  if(!S.reserved) return {title:'شقتي',body:empty('key','ما عندك شقة بعد','اختر مشروعك وشقتك، وبعد الحجز تلقى هنا كل شي عن شقتك.','projects','','عرض المشاريع')};
  const id=S.unit,[b,n]=id.split('-'),t=typeOf(+n),p=projOf(id),st=stepNow(),mine=reqs().filter(r=>(r.by||'').split('#')[0]===S.as&&r.unit===S.unit),open=mine.filter(r=>!['closed','rejected'].includes(r.st)).length;
  const nextAmt=S.due?S.due.amt:(S.plan&&remaining()>0?Math.min(S.plan.amt,remaining()):0);
  const tiles=[['agreement','العقد','doc'],['payments','الدفعات','wallet'],['apt-build','تقدّم البناء','crane'],['apt-docs','المستندات','deed'],['book','حجز موعد','cal',id],['apt-change','طلب تعديل','tool'],['apt-ask','تواصل مع المطوّر','chat'],['own','الملكية','key']];
  return {title:'شقتي',body:`<div class="aptcard"><div class="ap-img">${aptPhoto()}<span class="ap-chip">${u7Status()[0]}</span></div>
    <div class="ap-body"><div class="between"><div><div class="label">${p.name}</div><h2 class="ap-no">الشقة ${uNo(id)}</h2></div><span class="ap-fin">${S.finish==='furn'?'مفروشة':'غير مفروشة'}</span></div>
    <div class="ap-meta"><span>${ic('bldg',14)} المبنى ${bL(b)}</span><span>${ic('home',14)} الطابق ${Math.ceil(+n/4)}</span><span>${ic('key',14)} ${t[2]} · <span class="num">${t[1]}</span> م²</span></div></div></div>
   <div class="journey" role="list">${STEPS.map((s,i)=>`<div class="js ${i+1<st?'done':i+1===st?'now':''}" role="listitem"><i>${i+1<st?ic('check',12):i+1}</i><span>${s}</span></div>`).join('')}</div>
   <div class="apstats"><div><span>المدفوع</span><b>${fmt(paid())}</b></div><div><span>المتبقي</span><b>${fmt(remaining())}</b></div><div><span>${S.due?'قسط مستحق':'القسط القادم'}</span><b>${nextAmt?fmt(nextAmt):'—'}</b>${S.mandate&&remaining()>0?`<small>1 ${debitMonth(S.months)}</small>`:''}</div></div>
   ${!S.signed||!S.downPaid||!S.mandate||S.due?`<button class="nextstep" data-go="${nextStep()[1]}"><span class="ns-i">${ic('pin',18)}</span><span style="flex:1;min-width:0"><span class="label">الخطوة التالية</span><b>${nextStep()[0]}</b></span>${ic('next',16)}</button>`:''}
   <div class="sec">خياراتي</div>
   <div class="aptgrid">${tiles.map(([go_,l,i,p_])=>`<button class="apt-t" data-go="${go_}" ${p_?`data-p="${p_}"`:''}><span>${ic(i,26)}</span><b>${l}</b></button>`).join('')}</div>
   <div class="sec">طلباتي ${mine.length?`<a data-go="apt-reqs">الكل (${mine.length})</a>`:''}</div>
   ${mine.length?`<div class="card"><div class="list">${mine.slice(0,3).map(reqRow).join('')}</div></div>`:`<div class="card small muted" style="text-align:center">لا توجد طلبات. تقدر تحجز معاينة، أو تطلب تعديل، أو تتواصل مع المطوّر.</div>`}
   ${open?`<div class="small muted" style="text-align:center"><span class="num">${open}</span> طلب مفتوح</div>`:''}`};
};
const reqRow=r=>`<button class="li rowbtn" data-go="${S.role==='developer'?'dev-req':S.role==='gov'?'gov-req':'apt-req'}" data-p="${r.id}"><span class="ib c-info">${ic(RT[r.type][1],18)}</span><div class="grow"><b>${RT[r.type][0]} · ${esc(r.title)}</b><div class="muted small">${S.role==='investor'?'':esc(r.name)+' · '}الشقة ${uNo(r.unit)} · ${r.at}</div></div><div class="end">${chip(RS[r.st][0],RS[r.st][1])}</div></button>`;
window.reqRow=reqRow;

/* construction of my building */
SC['apt-build']=()=>{const b=bOf(),d=S.done[b],p=projOf(S.unit),L=blog(b);
  return {title:'تقدّم البناء',body:`<div class="card"><div class="between"><div><div class="label">${p.name} · المبنى ${bL(b)}</div><div class="big num">${d}%</div></div>${chip(d>=100?'مكتمل':'قيد الإنشاء',d>=100?'c-green':'c-info')}</div>${bar(d)}<div class="between small"><span class="muted">موعد التسليم</span><b>${p.hand}</b></div></div>
  <div class="card"><h2>مراحل البناء</h2>${stages(d).map(([n,v])=>`<div class="stack" style="gap:4px"><div class="between small"><span>${n}</span><span class="num muted">${v}%</span></div>${bar(v,v<100?'gold':'')}</div>`).join('')}</div>
  <div class="sec">تحديثات المطوّر</div><div class="card"><div class="list">${L.map(u=>`<div class="li"><span class="ib c-gold">${ic('crane',18)}</span><div class="grow"><b>${esc(u.t)}</b><div class="muted small">${u.at} · الإنجاز <span class="num">${u.p}%</span></div></div>${u.v?chip('تحققت الوزارة','c-green'):chip('قيد التحقق','c-gold')}</div>`).join('')}</div></div>`};
};
/* documents */
SC['apt-docs']=()=>{const docs=[];
  if(S.signed) docs.push(['doc','عقد الشراء',contractNo(),'agreement','']);
  S.txns.slice().reverse().forEach(t=>docs.push(['wallet',`إيصال · ${txLabel(t)}`,`${N(t.amt)} ر.ع · ${t.date}`,'receipt',t.id]));
  if(S.plan) docs.push(['repeat','خطة السداد',planLabel(),'payments','']);
  return {title:'المستندات',body:docs.length?`<div class="card"><div class="list">${docs.map(([i,t,s,g,p_])=>`<button class="li rowbtn" data-go="${g}" ${p_?`data-p="${p_}"`:''}><span class="ib c-info">${ic(i,18)}</span><div class="grow"><b>${t}</b><div class="muted small">${esc(s)}</div></div><span class="end">${ic('next',16)}</span></button>`).join('')}</div></div>`:empty('doc','لا توجد مستندات بعد','تظهر هنا بعد توقيع العقد والدفع.')};
};
SC.receipt=()=>{const t=S.txns.find(x=>x.id===S.param); if(!t) return SC['apt-docs']();
  return {title:'إيصال دفع',body:`<div class="doc"><h3>إيصال دفع</h3>
   <div class="between small"><span class="muted">رقم العملية</span><span class="num">${t.id}</span></div>
   <div class="between small"><span class="muted">التاريخ</span><span>${t.date}</span></div>
   <div class="between small"><span class="muted">البيان</span><span>${txLabel(t)}</span></div>
   <div class="between small"><span class="muted">الشقة</span><span>${uNo(S.unit)} · ${projOf(S.unit).name}</span></div>
   <div class="between small"><span class="muted">المستلم</span><span>${projOf(S.unit).dev}</span></div>
   <hr class="hr"><div class="between"><b>المبلغ</b><b class="big" style="font-size:22px">${fmt(t.amt)}</b></div>
   <div class="between small"><span class="muted">المتبقي بعد الدفعة</span><span>${fmt(t.after)}</span></div>
   <div class="stamp">مسجّل لدى وزارة الإسكان</div></div>`};
};

/* site visit */
SC['apt-visit']=()=>{const v=S.vf||(S.vf={d:1,s:'10:00'}); const days=Array.from({length:6},(_,i)=>{const d=new Date();d.setDate(d.getDate()+i+1);return [i+1,`${['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'][d.getDay()]} ${d.getDate()} ${AR_M[d.getMonth()]}`]});
  return {title:'حجز معاينة',body:`<div class="card small muted">زيارة لموقع ${projOf(S.unit).name} مع ممثل المطوّر، لمشاهدة الشقة ${uNo(S.unit)} وتقدّم البناء.</div>
  <div class="sec">اليوم</div><div class="chips">${days.map(([k,l])=>`<button class="acct amt ${v.d===k?'on':''}" data-act="vd" data-v="${k}">${l}</button>`).join('')}</div>
  <div class="sec">الوقت</div><div class="chips">${['09:00','10:00','11:30','16:00','17:30'].map(s=>`<button class="acct amt ${v.s===s?'on':''}" data-act="vs" data-v="${s}"><span class="num">${s}</span></button>`).join('')}</div>
  <div class="field"><label for="vnote">ملاحظة (اختياري)</label><textarea class="input" id="vnote" rows="2" placeholder="مثال: بحضر مع العائلة"></textarea></div>
  <button class="btn primary" data-act="sendvisit" data-l="${esc(days.find(x=>x[0]===v.d)[1])}">${ic('eye',18)} إرسال طلب المعاينة</button>`};
};
/* change request */
const CHG=[['furn','الترقية إلى شقة مفروشة',()=>S.finish==='furn'?0:FURN[typeOf(+S.unit.split('-')[1])[3]]],['floor','تغيير لون الأرضيات',()=>0],['kitchen','تعديل تصميم المطبخ',()=>350],['power','نقاط كهرباء إضافية',()=>120]];
SC['apt-change']=()=>{const c=S.cf||'floor';
  return {title:'طلب تعديل',body:`<div class="card small muted">التعديلات تُرسل للمطوّر للموافقة، والتعديل اللي له تكلفة ينضاف على المتبقي من ثمن الشقة.</div>
  <div class="stack" role="radiogroup">${CHG.filter(([k])=>!(k==='furn'&&S.finish==='furn')).map(([k,l,f])=>`<button class="opt mopt ${c===k?'on':''}" role="radio" aria-checked="${c===k}" data-act="cf" data-v="${k}"><span style="flex:1;text-align:start"><b>${l}</b><span class="muted small" style="display:block">${f()?`+ ${N(f())} ر.ع`:'بدون تكلفة'}</span></span><span class="rad"></span></button>`).join('')}</div>
  <div class="field"><label for="cnote">التفاصيل</label><textarea class="input" id="cnote" rows="3" placeholder="${c==='floor'?'مثال: بورسلان رمادي فاتح بدل البيج':'اكتب التفاصيل اللي تبيها'}"></textarea></div>
  <button class="btn primary" data-act="sendchange">${ic('tool',18)} إرسال الطلب للمطوّر</button>`};
};
/* question / complaint */
SC['apt-ask']=()=>{const k=S.af||'ask';
  return {title:'تواصل مع المطوّر',body:`<div class="seg">${[['ask','استفسار'],['complaint','شكوى']].map(([v,l])=>`<button class="${k===v?'on':''}" data-act="af" data-v="${v}">${l}</button>`).join('')}</div>
  <div class="field"><label for="atitle">الموضوع</label><input class="input" id="atitle" placeholder="${k==='ask'?'مثال: موعد التسليم':'مثال: تأخر أعمال التشطيب'}"></div>
  <div class="field"><label for="atext">الرسالة</label><textarea class="input" id="atext" rows="4"></textarea><span class="err" id="eask"></span></div>
  ${k==='complaint'?`<div class="card small" style="flex-direction:row;align-items:center">${ic('gov',18)}<span>إذا ما انحلّت الشكوى مع المطوّر، تقدر ترفعها لوزارة الإسكان من نفس الطلب.</span></div>`:''}
  <button class="btn primary" data-act="sendask">${ic('chat',18)} إرسال</button>`};
};
/* requests */
SC['apt-reqs']=()=>{const mine=reqs().filter(r=>(r.by||'').split('#')[0]===S.as); return {title:'طلباتي',body:mine.length?`<div class="card"><div class="list">${mine.map(reqRow).join('')}</div></div>`:empty('chat','لا توجد طلبات','')}};
function thread(r){ return `<div class="thread">${r.thread.map(m=>`<div class="tm ${m.from}"><span class="tm-who">${{inv:esc(r.name),dev:'المطوّر',gov:'وزارة الإسكان'}[m.from]}</span><div>${esc(m.t)}</div><span class="tm-at">${m.at}</span></div>`).join('')}</div>` }
function reqHead(r){ return `<div class="card"><div class="between"><b>${RT[r.type][0]} · ${esc(r.title)}</b>${chip(RS[r.st][0],RS[r.st][1])}</div><div class="muted small">${esc(r.name)} · الشقة ${uNo(r.unit)} · ${projOf(r.unit).name}</div>${r.slot?`<div class="between small"><span class="muted">الموعد</span><b>${esc(r.slot)}</b></div>`:''}${r.cost?`<div class="between small"><span class="muted">التكلفة</span><b>${fmt(r.cost)}</b></div>`:''}</div>` }
SC['apt-req']=()=>{const r=reqs().find(x=>x.id===S.param); if(!r) return SC['apt-reqs']();
  const canEsc=r.type==='complaint'&&['replied','new'].includes(r.st);
  return {title:'تفاصيل الطلب',body:`${reqHead(r)}${thread(r)}
   ${r.st!=='closed'?`<div class="field"><label for="rmsg">رد</label><textarea class="input" id="rmsg" rows="2"></textarea></div><button class="btn ghost" data-act="rsend" data-id="${r.id}" data-from="inv">${ic('chat',16)} إرسال</button>`:''}
   ${canEsc?`<div class="grid2"><button class="btn green sm" data-act="rclose" data-id="${r.id}">تم الحل</button><button class="btn primary sm" data-act="resc" data-id="${r.id}">${ic('gov',16)} رفع للوزارة</button></div>`:''}`};
};

/* ---------- developer inbox ---------- */
SC['dev-reqs']=()=>{const mine=myB(); const L=reqs().filter(r=>mine.includes(r.unit.split('-')[0]));
  return {title:'طلبات المستثمرين',body:L.length?`<div class="card"><div class="list">${L.map(reqRow).join('')}</div></div>`:empty('chat','لا توجد طلبات','تظهر هنا طلبات المعاينة والتعديل والاستفسارات من المستثمرين.')}};
SC['dev-req']=()=>{const r=reqs().find(x=>x.id===S.param); if(!r) return SC['dev-reqs']();
  const act=r.st==='closed'||r.st==='rejected'?'':r.type==='visit'&&r.st==='new'?`<button class="btn green" data-act="rok" data-id="${r.id}">${ic('check',16)} تأكيد الموعد</button>`
    :r.type==='change'&&r.st==='new'?`<div class="grid2"><button class="btn green sm" data-act="rok" data-id="${r.id}">موافقة</button><button class="btn ghost sm" data-act="rno" data-id="${r.id}">رفض</button></div>`:'';
  return {title:'طلب مستثمر',body:`${reqHead(r)}${thread(r)}${act}
   ${!['closed','rejected'].includes(r.st)?`<div class="field"><label for="rmsg">رد على المستثمر</label><textarea class="input" id="rmsg" rows="2"></textarea></div><button class="btn primary" data-act="rsend" data-id="${r.id}" data-from="dev">${ic('chat',16)} إرسال الرد</button>`:''}`};
};
/* ministry: escalated complaints */
SC['gov-req']=()=>{const r=reqs().find(x=>x.id===S.param); if(!r) return SC['gov-home']();
  return {title:'شكوى مرفوعة',body:`${reqHead(r)}${thread(r)}
   ${r.st!=='closed'?`<div class="field"><label for="rmsg">قرار الوزارة</label><textarea class="input" id="rmsg" rows="2" placeholder="مثال: تم إلزام المطوّر بتسليم الأعمال خلال 30 يوماً"></textarea></div>
   <div class="grid2"><button class="btn ghost sm" data-act="rsend" data-id="${r.id}" data-from="gov">إرسال ملاحظة</button><button class="btn green sm" data-act="rgclose" data-id="${r.id}">اعتماد القرار وإغلاق</button></div>`:''}`};
};
const _gh=SC['gov-home']; SC['gov-home']=()=>{const o=_gh(); const L=reqs().filter(r=>r.st==='escalated');
  if(L.length) o.body=o.body.replace('<div class="sec">بانتظار قرارك</div>',`<div class="sec">شكاوى مرفوعة من المستثمرين</div><div class="card"><div class="list">${L.map(reqRow).join('')}</div></div><div class="sec">بانتظار قرارك</div>`);
  return o };
const _dh=SC['dev-home']; SC['dev-home']=()=>{const o=_dh(); const n=reqs().filter(r=>myB().includes(r.unit.split('-')[0])&&r.st==='new').length;
  if(n) o.body=o.body.replace('<div class="sec">المشترون عبر المنصة</div>',`<button class="nextstep" data-go="dev-reqs"><span class="ns-i">${ic('chat',18)}</span><span style="flex:1"><span class="label">طلبات جديدة</span><b><span class="num">${n}</span> طلب بانتظار ردك</b></span>${ic('next',16)}</button><div class="sec">المشترون عبر المنصة</div>`);
  return o };

/* ---------- actions ---------- */
function newReq(type,title,text,extra){
  const r=Object.assign({id:'REQ-'+String(Date.now()).slice(-6),by:aptKey(),name:uname(),unit:S.unit,type,title,st:'new',at:today(),thread:[{from:'inv',t:text||title,at:now()}]},extra||{});
  reqs().unshift(r); notify(['developer'],`${RT[type][0]} جديد`,`${uname()} · الشقة ${uNo(S.unit)}: ${title}`);
  sendWA(`📨 ${H()}\n\nاستلمنا ${RT[type][0]}: ${title}${r.slot?`\nالموعد المطلوب: ${r.slot}`:''}\nرقم الطلب: ${r.id}\nبنرسل لك رد المطوّر هنا.`);
  save(); S.hist=[]; go('apt-req',r.id); toast('أُرسل الطلب للمطوّر'); return r;
}
const val=id=>{const e=document.getElementById(id);return e?e.value.trim():''};
Object.assign(A,{
  vd(el){S.vf=S.vf||{};S.vf.d=+el.dataset.v;save();render()}, vs(el){S.vf=S.vf||{};S.vf.s=el.dataset.v;save();render()},
  sendvisit(el){ const slot=`${el.dataset.l} · ${S.vf.s}`; newReq('visit','معاينة الموقع',val('vnote')||'أرغب بزيارة الموقع ومعاينة الشقة.',{slot}) },
  cf(el){S.cf=el.dataset.v;save();render()}, af(el){S.af=el.dataset.v;save();render()},
  sendchange(){ const c=CHG.find(x=>x[0]===(S.cf||'floor')); newReq('change',c[1],val('cnote')||c[1],{kind:c[0],cost:c[2]()}) },
  sendask(){ const t=val('atitle'),m=val('atext'); if(!t||!m){document.getElementById('eask').textContent='اكتب الموضوع والرسالة';return} newReq(S.af||'ask',t,m) },
  rsend(el){ const r=reqs().find(x=>x.id===el.dataset.id),m=val('rmsg'); if(!r||!m) return toast('اكتب الرد أولاً'); const from=el.dataset.from;
    r.thread.push({from,t:m,at:now()}); if(from==='dev'&&r.st==='new') r.st='replied';
    if(from!=='inv') withUser(r.by,()=>sendWA(`💬 ${H()}\n\n${from==='dev'?'رد المطوّر':'رد وزارة الإسكان'} على طلبك ${r.id} (${r.title}):\n${m}`));
    else notify([r.st==='escalated'?'gov':'developer'],'رد من المستثمر',`${r.name}: ${m}`);
    save(); render(); toast('أُرسل') },
  rok(el){ const r=reqs().find(x=>x.id===el.dataset.id); if(!r) return;
    if(r.type==='visit'){r.st='confirmed';r.thread.push({from:'dev',t:`تم تأكيد موعد المعاينة: ${r.slot}. بيستقبلك مندوبنا في مكتب المبيعات بالموقع.`,at:now()});
      withUser(r.by,()=>sendWA(`✅ ${H()}\n\nتم تأكيد موعد المعاينة: ${r.slot}\nبيستقبلك مندوب المطوّر في مكتب المبيعات بالموقع.`))}
    else {r.st='approved'; withUser(r.by,()=>{ if(r.kind==='furn') S.finish='furn';
      r.thread.push({from:'dev',t:`تمت الموافقة على: ${r.title}${r.cost?`. أُضيف ${N(r.cost)} ر.ع على المتبقي`:''}.`,at:now()});
      if(r.cost&&r.kind!=='furn') S.extras=(S.extras||0)+r.cost;
      sendWA(`✅ ${H()}\n\nوافق المطوّر على طلبك: ${r.title}${r.cost?`\nالتكلفة: ${N(r.cost)} ر.ع (أُضيفت على المتبقي)\nالمتبقي الآن: ${N(remaining())} ر.ع`:''}`)});
      notify(['gov'],'تعديل معتمد على عقد',`${r.name} · الشقة ${uNo(r.unit)}: ${r.title}${r.cost?` (+${N(r.cost)} ر.ع)`:''}`)}
    save(); render(); toast('تم') },
  rno(el){ const r=reqs().find(x=>x.id===el.dataset.id); if(!r) return; r.st='rejected'; r.thread.push({from:'dev',t:'نعتذر، ما نقدر ننفّذ هذا التعديل في مرحلة البناء الحالية.',at:now()});
    withUser(r.by,()=>sendWA(`ℹ️ ${H()}\n\nاعتذر المطوّر عن طلبك: ${r.title}.`)); save(); render() },
  rclose(el){ const r=reqs().find(x=>x.id===el.dataset.id); if(!r) return; r.st='closed'; r.thread.push({from:'inv',t:'تم حل المشكلة، شكراً.',at:now()}); save(); render() },
  resc(el){ const r=reqs().find(x=>x.id===el.dataset.id); if(!r) return; r.st='escalated'; r.thread.push({from:'inv',t:'أرفع الشكوى لوزارة الإسكان لعدم حلّها.',at:now()});
    notify(['gov'],'شكوى مرفوعة',`${r.name} · الشقة ${uNo(r.unit)}: ${r.title}`); notify(['developer'],'شكوى رُفعت للوزارة',`${r.title} · الشقة ${uNo(r.unit)}`);
    sendWA(`🏛️ ${H()}\n\nرُفعت شكواك ${r.id} إلى وزارة الإسكان والتخطيط العمراني.`); save(); render(); toast('رُفعت للوزارة') },
  rgclose(el){ const r=reqs().find(x=>x.id===el.dataset.id); if(!r) return; const m=val('rmsg')||'تمت معالجة الشكوى وإلزام المطوّر بالحل.';
    r.thread.push({from:'gov',t:m,at:now()}); r.st='closed'; withUser(r.by,()=>sendWA(`🏛️ ${H()}\n\nقرار وزارة الإسكان في شكواك ${r.id}:\n${m}`));
    notify(['developer'],'قرار الوزارة في شكوى',`${r.title}: ${m}`); save(); render(); toast('أُغلقت الشكوى') }
});
/* home: summary card opens «شقتي» */
const _home=SC['inv-home']; SC['inv-home']=()=>{const o=_home(); if(S.reserved) o.body=o.body.replace(/data-go="payments">عرض الدفعات/,'data-go="myapt">دخول شقتي'); return o};
/* developer progress updates feed the investor's construction log */
const _prog=A.prog; A.prog=el=>{_prog(el); const b=el.dataset.b; blog(b).unshift({at:today(),p:S.done[b],t:el.dataset.note||'تحديث إنجاز من المطوّر',v:false}); save(); render()};
})();
