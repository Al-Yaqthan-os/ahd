/* ===================== appointments with the developer: booking, reschedule, developer agenda, WhatsApp ===================== */
(function(){
I.clock='<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>';
I.video='<rect x="3" y="6" width="13" height="12" rx="2"/><path d="M16 10l5-3v10l-5-3z"/>';
I.map='<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>';
const TYPES={site:['زيارة موقع المشروع','crane',60,'جولة في الموقع مع مهندس المشروع'],show:['معاينة الشقة النموذجية','key',45,'تشوف التشطيب والمساحات على الطبيعة'],office:['اجتماع في مكتب المبيعات','bldg',30,'الأسعار، خطط السداد، والعقد'],video:['مكالمة فيديو','video',30,'من بيتك عبر رابط يوصلك على واتساب']};
const DAYS=['الأحد','الإثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
const appts=()=>S.appts||(S.appts=[]);
const now=()=>{const d=new Date();return `${today()} · ${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`};
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dOf=s=>{const [y,m,d]=s.split('-').map(Number); return new Date(y,m-1,d)};
const dLong=s=>{const d=dOf(s); return `${DAYS[d.getDay()]} ${d.getDate()} ${AR_M[d.getMonth()]}`};
const t12=t=>{let [h,m]=t.split(':').map(Number); const p=h<12?'صباحاً':'مساءً'; h=h%12||12; return `${h}:${String(m).padStart(2,'0')} ${p}`};
const open_=d=>d.getDay()<=4; /* Sunday–Thursday */
const SLOTS=['09:00','09:30','10:00','10:30','11:00','11:30','12:00','12:30','13:30','14:00','14:30','15:00','15:30','16:00'];
const hash=s=>{let h=7; for(const c of s) h=(h*31+c.charCodeAt(0))>>>0; return h};
const pidOf=p=>PROJECTS[p]?p:BLDG[String(p||'').split('-')[0]]?BLDG[String(p).split('-')[0]].p:null;
function taken(pid,date,time,skip){ const busy=hash(pid+date+time)%5===0; return busy||appts().some(a=>a.pid===pid&&a.date===date&&a.time===time&&a.id!==skip&&!['cancelled','noshow'].includes(a.st)) }
function past(date,time){ const [h,m]=time.split(':').map(Number), d=dOf(date); d.setHours(h,m); return d<Date.now()+60*60e3 }
const days=()=>{const r=[],d=new Date(); for(let i=0;r.length<14;i++){const x=new Date(d); x.setDate(d.getDate()+i); r.push(x)} return r};
const stc={booked:['مؤكد','c-green'],proposed:['موعد مقترح من المطوّر','c-gold'],cancelled:['ملغى','c-red'],done:['تم الحضور','c-info'],noshow:['لم يحضر','c-red']};
const H_=a=>`البيع على الخارطة · ${PROJECTS[a.pid].name}`;
const gcal=a=>{const [h,m]=a.time.split(':').map(Number), s=dOf(a.date); s.setHours(h,m); const e=new Date(s.getTime()+TYPES[a.type][2]*6e4);
  const f=x=>x.toISOString().replace(/[-:]/g,'').replace(/\.\d+/,'');
  return 'https://calendar.google.com/calendar/render?action=TEMPLATE&text='+encodeURIComponent(TYPES[a.type][0]+' · '+PROJECTS[a.pid].name)+'&dates='+f(s)+'/'+f(e)+'&details='+encodeURIComponent('رقم الموعد: '+a.id+(a.unit?'\nالشقة: '+uNo(a.unit):'')+'\nالبيع على الخارطة')+'&location='+encodeURIComponent(PROJECTS[a.pid].loc+'، عُمان') };
const mapUrl=pid=>'https://www.google.com/maps/search/?api=1&query='+encodeURIComponent(PROJECTS[pid].loc+'، عُمان');
const mine=()=>appts().filter(a=>a.by===S.as);
const upcoming=L=>L.filter(a=>['booked','proposed'].includes(a.st)&&!past(a.date,a.time.replace(/^(\d+)/,h=>String(Math.min(23,+h+1)).padStart(2,'0')))).sort((a,b)=>(a.date+a.time).localeCompare(b.date+b.time));
window.nextAppt=()=>upcoming(mine())[0]||null;

/* ---------- investor: booking ---------- */
SC.book=()=>{ const p=S.param||S.unit||'khw', pid=pidOf(p)||'khw', unit=String(p).includes('-')?p:null, P=PROJECTS[pid];
  const re=S.bf&&S.bf.re?appts().find(a=>a.id===S.bf.re):null;
  const f=S.bf&&S.bf.pid===pid?S.bf:(S.bf={pid,type:re?re.type:'site',date:null,time:null,guests:1,re:S.bf&&S.bf.re||null});
  const D=days(); if(!f.date) f.date=iso(D.find(open_));
  const free=SLOTS.filter(t=>!past(f.date,t)&&!taken(pid,f.date,t,re&&re.id));
  return {title:re?'تغيير الموعد':'حجز موعد',body:`
  <div class="bk-head"><span class="bk-ph">${window.PH&&PH[pid]?`<img src="${phImg(pid)}" alt="">`:ic('bldg',22)}</span><div><b>${P.name}</b><div class="small muted">${P.dev}${unit?` · الشقة <span class="num">${uNo(unit)}</span>`:''}</div></div></div>
  <div class="sec">نوع الموعد</div>
  <div class="bk-types" role="radiogroup">${Object.entries(TYPES).map(([k,[t,i,m,s]])=>`<button class="bk-t ${f.type===k?'on':''}" role="radio" aria-checked="${f.type===k}" data-act="bktype" data-k="${k}"><span>${ic(i,20)}</span><b>${t}</b><small>${s}</small><em class="num">${m} دقيقة</em></button>`).join('')}</div>
  <div class="sec">اليوم</div>
  <div class="bk-days">${D.map(d=>{const s=iso(d), ok=open_(d)&&SLOTS.some(t=>!past(s,t)&&!taken(pid,s,t,re&&re.id)); return `<button class="bk-d ${f.date===s?'on':''}" ${ok?'':'disabled'} data-act="bkday" data-d="${s}" aria-pressed="${f.date===s}"><small>${DAYS[d.getDay()]}</small><b class="num">${d.getDate()}</b><small>${ok?AR_M[d.getMonth()]:open_(d)?'مكتمل':'إجازة'}</small></button>`}).join('')}</div>
  <div class="sec">الوقت <span class="muted small">(${free.length} متاح)</span></div>
  ${[['الصباح',SLOTS.filter(t=>+t.slice(0,2)<12)],['بعد الظهر',SLOTS.filter(t=>+t.slice(0,2)>=12)]].map(([l,L])=>`<div class="small muted" style="margin-top:2px">${l}</div><div class="bk-slots">${L.map(t=>{const ok=!past(f.date,t)&&!taken(pid,f.date,t,re&&re.id); return `<button class="bk-s ${f.time===t?'on':''}" ${ok?'':'disabled'} data-act="bkslot" data-t="${t}" aria-pressed="${f.time===t}"><span class="num">${t12(t)}</span></button>`}).join('')}</div>`).join('')}
  <div class="card"><div class="between"><span>عدد الحضور</span><span class="stepper"><button class="iconbtn" data-act="bkg" data-v="-1" aria-label="أقل">−</button><b class="num">${f.guests}</b><button class="iconbtn" data-act="bkg" data-v="1" aria-label="أكثر">+</button></span></div>
   <div class="field"><label for="bknote">ملاحظة للمطوّر (اختياري)</label><textarea class="input" id="bknote" rows="2" placeholder="مثلاً: أبغى أشوف الشقق المطلة على الشارع">${esc(f.note||'')}</textarea></div></div>
  <div class="bk-sum ${f.time?'':'dim'}">${ic('cal',20)}<div><b>${f.time?`${dLong(f.date)} · ${t12(f.time)}`:'اختر الوقت'}</b><small>${TYPES[f.type][0]} · ${TYPES[f.type][2]} دقيقة</small></div></div>
  <button class="btn primary" data-act="bkgo" ${f.time?'':'disabled'}>${ic('check',18)} ${re?'تأكيد الموعد الجديد':'تأكيد الحجز'}</button>`} };
const keep=()=>{const n=document.getElementById('bknote'); if(n&&S.bf) S.bf.note=n.value};
A.bktype=el=>{keep(); S.bf.type=el.dataset.k; save(); render()};
A.bkday=el=>{keep(); S.bf.date=el.dataset.d; S.bf.time=null; save(); render()};
A.bkslot=el=>{keep(); S.bf.time=el.dataset.t; save(); render()};
A.bkg=el=>{keep(); S.bf.guests=Math.max(1,Math.min(6,S.bf.guests+ +el.dataset.v)); save(); render()};
A.bkgo=async()=>{ keep(); const f=S.bf; if(!f||!f.time) return; const u=S.users[S.as]||{};
  if(taken(f.pid,f.date,f.time,f.re)) { f.time=null; save(); render(); return toast('انحجز هذا الوقت للتو، اختر وقتاً ثانياً') }
  await overlay(f.re?'تغيير الموعد':'حجز الموعد',0,['التحقق من جدول المطوّر','حجز الوقت باسمك','إرسال التأكيد على واتساب']);
  let a;
  if(f.re){ a=appts().find(x=>x.id===f.re); a.log.push({t:`غيّر المستثمر الموعد من ${dLong(a.date)} ${t12(a.time)}`,at:now()}); Object.assign(a,{type:f.type,date:f.date,time:f.time,guests:f.guests,note:f.note||'',st:'booked',prop:null,rem:false});
    notify(['developer'],'تغيير موعد',`${u.name||''} · ${dLong(a.date)} ${t12(a.time)}`);
    sendWA(`🔁 ${H_(a)}\n\nتم تغيير موعدك.\n${TYPES[a.type][0]}\n📅 ${dLong(a.date)}\n🕒 ${t12(a.time)}\nرقم الموعد: ${a.id}`) }
  else { a={id:'APT-'+String(Date.now()).slice(-6),pid:f.pid,unit:String(S.param||'').includes('-')?S.param:null,type:f.type,date:f.date,time:f.time,guests:f.guests,note:f.note||'',by:S.as,name:u.name||'',phone:u.phone||'',st:'booked',created:now(),log:[{t:'تم الحجز',at:now()}]};
    appts().push(a); notify(['developer'],'موعد جديد',`${a.name} · ${TYPES[a.type][0]} · ${dLong(a.date)} ${t12(a.time)}`);
    sendWA(`📅 ${H_(a)}\n\nتم تأكيد موعدك مع ${PROJECTS[a.pid].dev}.\n\n${TYPES[a.type][0]}\n📅 ${dLong(a.date)}\n🕒 ${t12(a.time)} (${TYPES[a.type][2]} دقيقة)\n📍 ${a.type==='video'?'رابط المكالمة يوصلك قبل الموعد':PROJECTS[a.pid].loc}\nرقم الموعد: ${a.id}\n\nبنذكّرك قبل الموعد بيوم.`) }
  S.bf=null; save(); S.hist=S.hist.filter(h=>h[0]!=='book'); go('appt',a.id) };

SC.appt=()=>{ const a=appts().find(x=>x.id===S.param); if(!a) return SC.appts(); const P=PROJECTS[a.pid], [tl,ti,tm]=TYPES[a.type], st=stc[a.st], dev=S.role==='developer', act=['booked','proposed'].includes(a.st);
  return {title:'تفاصيل الموعد',body:`
  <div class="ticket"><div class="tk-top"><span class="tk-i">${ic(ti,22)}</span><div><b>${tl}</b><small>${P.name}</small></div>${chip(st[0],st[1])}</div>
   <div class="tk-when"><div><small>اليوم</small><b>${dLong(a.date)}</b></div><div><small>الوقت</small><b class="num">${t12(a.time)}</b></div><div><small>المدة</small><b><span class="num">${tm}</span> د</b></div></div>
   <div class="tk-cut" aria-hidden="true"></div>
   <div class="tk-rows"><div><span>رقم الموعد</span><b class="num">${a.id}</b></div>${a.unit?`<div><span>الشقة</span><b class="num">${uNo(a.unit)}</b></div>`:''}<div><span>${dev?'المستثمر':'المطوّر'}</span><b>${esc(dev?a.name:P.dev)}</b></div>${dev?`<div><span>الجوال</span><b class="num" dir="ltr">${esc(a.phone)}</b></div>`:''}<div><span>الحضور</span><b><span class="num">${a.guests}</span> ${a.guests>1?'أشخاص':'شخص'}</b></div><div><span>المكان</span><b>${a.type==='video'?'مكالمة فيديو':P.loc}</b></div>${a.note?`<div class="full"><span>ملاحظة</span><b>${esc(a.note)}</b></div>`:''}</div></div>
  ${a.st==='proposed'&&a.prop?`<div class="card prop"><b>${dev?'بانتظار رد المستثمر على الموعد المقترح':'اقترح المطوّر موعداً آخر'}</b><div class="bk-sum">${ic('cal',20)}<div><b>${dLong(a.prop.date)} · ${t12(a.prop.time)}</b><small>${esc(a.prop.why||'')}</small></div></div>
    ${dev?'':`<div class="grid2"><button class="btn green" data-act="apacc" data-id="${a.id}">${ic('check',16)} موافق</button><button class="btn ghost" data-act="apre" data-id="${a.id}">اختر وقتاً آخر</button></div>`}</div>`:''}
  ${act&&!dev?`<div class="grid2"><a class="btn ghost" href="${gcal(a)}" target="_blank" rel="noopener">${ic('cal',16)} أضف للتقويم</a><a class="btn ghost" href="${mapUrl(a.pid)}" target="_blank" rel="noopener">${ic('map',16)} الموقع على الخريطة</a></div>
   <div class="grid2"><button class="btn ghost" data-act="apre" data-id="${a.id}">${ic('repeat',16)} تغيير الموعد</button><button class="btn ghost danger" data-act="apcan" data-id="${a.id}">إلغاء الموعد</button></div>`:''}
  ${act&&dev?`<div class="grid2"><button class="btn green" data-act="apdone" data-id="${a.id}">${ic('check',16)} تم الحضور</button><button class="btn ghost" data-act="apnoshow" data-id="${a.id}">لم يحضر</button></div>
   <div class="grid2"><button class="btn ghost" data-act="approp" data-id="${a.id}">${ic('repeat',16)} اقتراح موعد آخر</button><button class="btn ghost danger" data-act="apcan" data-id="${a.id}">إلغاء</button></div>`:''}
  <div class="sec">سجل الموعد</div>
  <div class="card"><div class="tl">${a.log.slice().reverse().map(l=>`<div class="tl-i"><i></i><div><b>${esc(l.t)}</b><small class="muted">${l.at}</small></div></div>`).join('')}</div></div>`} };

SC.appts=()=>{ const L=mine(), up=upcoming(L), old=L.filter(a=>!up.includes(a)).sort((a,b)=>(b.date+b.time).localeCompare(a.date+a.time));
  const row=a=>`<button class="ap-row" data-go="appt" data-p="${a.id}"><span class="ap-d"><b class="num">${dOf(a.date).getDate()}</b><small>${AR_M[dOf(a.date).getMonth()]}</small></span><span class="grow"><b>${TYPES[a.type][0]}</b><small class="muted">${PROJECTS[a.pid].name} · <span class="num">${t12(a.time)}</span></small></span>${chip(stc[a.st][0],stc[a.st][1])}</button>`;
  return {title:'مواعيدي',body:`${up.length?`<div class="sec">القادمة</div><div class="stack">${up.map(row).join('')}</div>`:empty('cal','ما عندك مواعيد','احجز زيارة للموقع أو اجتماع مع المطوّر من صفحة أي مشروع.','projects','','تصفّح المشاريع')}
   ${old.length?`<div class="sec">السابقة</div><div class="stack">${old.map(row).join('')}</div>`:''}
   ${up.length?`<button class="btn primary" data-go="book" data-p="${S.unit||'khw'}">${ic('plus',18)} موعد جديد</button>`:''}`} };

A.apre=el=>{ const a=appts().find(x=>x.id===el.dataset.id); S.bf={pid:a.pid,type:a.type,date:a.prop?a.prop.date:a.date,time:null,guests:a.guests,note:a.note,re:a.id}; save(); go('book',a.unit||a.pid) };
A.apacc=el=>{ const a=appts().find(x=>x.id===el.dataset.id); if(!a.prop) return; a.log.push({t:`وافق المستثمر على الموعد الجديد`,at:now()}); Object.assign(a,{date:a.prop.date,time:a.prop.time,prop:null,st:'booked',rem:false}); save();
  notify(['developer'],'تأكيد موعد',`${a.name} وافق على ${dLong(a.date)} ${t12(a.time)}`);
  sendWA(`✅ ${H_(a)}\n\nتم تأكيد موعدك الجديد.\n📅 ${dLong(a.date)}\n🕒 ${t12(a.time)}\nرقم الموعد: ${a.id}`); render(); toast('تم تأكيد الموعد') };
A.apcan=el=>{ const a=appts().find(x=>x.id===el.dataset.id), dev=S.role==='developer'; a.st='cancelled'; a.log.push({t:dev?'ألغى المطوّر الموعد':'ألغى المستثمر الموعد',at:now()}); save();
  notify([dev?'investor':'developer'],'إلغاء موعد',`${a.id} · ${dLong(a.date)}`);
  withUser(a.by,()=>sendWA(`❌ ${H_(a)}\n\n${dev?`نعتذر، ألغى ${PROJECTS[a.pid].dev} موعدك`:'تم إلغاء موعدك'} (${TYPES[a.type][0]}) يوم ${dLong(a.date)} الساعة ${t12(a.time)}.\nتقدر تحجز موعداً جديداً من التطبيق.`)); render(); toast('تم إلغاء الموعد') };
A.apdone=el=>{ const a=appts().find(x=>x.id===el.dataset.id); a.st='done'; a.log.push({t:'تم الحضور',at:now()}); save();
  withUser(a.by,()=>sendWA(`🙏 ${H_(a)}\n\nشكراً لزيارتك اليوم.\nإذا عندك أي سؤال عن ${a.unit?'الشقة '+uNo(a.unit):'المشروع'}، تواصل معنا من التطبيق.`)); render() };
A.apnoshow=el=>{ const a=appts().find(x=>x.id===el.dataset.id); a.st='noshow'; a.log.push({t:'لم يحضر المستثمر',at:now()}); save(); render() };

/* developer proposes another time */
A.approp=el=>{ const a=appts().find(x=>x.id===el.dataset.id); const D=days().filter(open_).slice(0,8); let dd=D.find(d=>iso(d)!==a.date)||D[0], tt=null;
  const ov=document.createElement('div'); ov.className='overlay';
  const draw=()=>{ const s=iso(dd); ov.innerHTML=`<div class="sheet gut" role="dialog" aria-label="اقتراح موعد آخر"><div class="between"><b style="font-family:var(--f-display);font-size:17px">اقتراح موعد آخر</b><button class="iconbtn" data-x aria-label="إغلاق">✕</button></div>
    <div class="bk-days">${D.map(d=>`<button class="bk-d ${iso(d)===s?'on':''}" data-d="${iso(d)}"><small>${DAYS[d.getDay()]}</small><b class="num">${d.getDate()}</b><small>${AR_M[d.getMonth()]}</small></button>`).join('')}</div>
    <div class="bk-slots">${SLOTS.map(t=>{const ok=!past(s,t)&&!taken(a.pid,s,t,a.id); return `<button class="bk-s ${tt===t?'on':''}" ${ok?'':'disabled'} data-t="${t}"><span class="num">${t12(t)}</span></button>`}).join('')}</div>
    <div class="field"><label for="pwhy">السبب (يوصل للمستثمر)</label><input class="input" id="pwhy" value="${esc(ov.dataset.why||'تعارض مع زيارة تفتيش في الموقع')}"></div>
    <button class="btn primary" data-send ${tt?'':'disabled'}>${ic('wa',18)} إرسال الاقتراح</button></div>` };
  draw(); document.getElementById('phone').appendChild(ov);
  ov.addEventListener('click',e=>{ e.stopPropagation(); const w=ov.querySelector('#pwhy'); if(w) ov.dataset.why=w.value;
    if(e.target===ov||e.target.closest('[data-x]')) return ov.remove();
    const d=e.target.closest('[data-d]'); if(d){ dd=dOf(d.dataset.d); tt=null; return draw() }
    const t=e.target.closest('[data-t]'); if(t&&!t.disabled){ tt=t.dataset.t; return draw() }
    if(e.target.closest('[data-send]')&&tt){ a.prop={date:iso(dd),time:tt,why:ov.dataset.why}; a.st='proposed'; a.log.push({t:`اقترح المطوّر ${dLong(a.prop.date)} ${t12(tt)}`,at:now()}); save(); ov.remove();
      notify(['investor'],'اقتراح موعد',`${PROJECTS[a.pid].dev} يقترح ${dLong(a.prop.date)} ${t12(tt)}`);
      withUser(a.by,()=>sendWA(`🗓️ ${H_(a)}\n\nيقترح ${PROJECTS[a.pid].dev} تغيير موعدك إلى:\n📅 ${dLong(a.prop.date)}\n🕒 ${t12(tt)}\nالسبب: ${a.prop.why}\n\nافتح التطبيق للموافقة أو اختيار وقت ثاني.`)); render(); toast('تم إرسال الاقتراح') } }) };

/* ---------- developer agenda ---------- */
const devPids=()=>Object.keys(PROJECTS).filter(p=>S.session&&PROJECTS[p].cr===S.session.id);
SC['dev-appts']=()=>{ const P=devPids(), L=appts().filter(a=>P.includes(a.pid)), D=days().filter(open_).slice(0,10);
  const sel=S.dday&&D.some(d=>iso(d)===S.dday)?S.dday:iso(D[0]), day=L.filter(a=>a.date===sel).sort((a,b)=>a.time.localeCompare(b.time));
  const pend=L.filter(a=>a.st==='proposed').length, todayN=L.filter(a=>a.date===iso(new Date())&&a.st==='booked').length;
  return {title:'المواعيد',body:`
  <div class="grid3"><div class="fact"><span class="label">اليوم</span><b class="num">${todayN}</b></div><div class="fact"><span class="label">القادمة</span><b class="num">${upcoming(L).length}</b></div><div class="fact"><span class="label">بانتظار المستثمر</span><b class="num">${pend}</b></div></div>
  <div class="bk-days">${D.map(d=>{const s=iso(d), n=L.filter(a=>a.date===s&&['booked','proposed'].includes(a.st)).length; return `<button class="bk-d ${s===sel?'on':''}" data-act="dday" data-d="${s}"><small>${DAYS[d.getDay()]}</small><b class="num">${d.getDate()}</b><small>${n?`<span class="num">${n}</span> موعد`:'—'}</small></button>`}).join('')}</div>
  <div class="sec">${dLong(sel)}</div>
  ${day.length?`<div class="agenda">${day.map(a=>`<button class="ag-i st-${a.st}" data-go="appt" data-p="${a.id}"><span class="ag-t num">${t12(a.time)}</span><span class="grow"><b>${esc(a.name)}</b><small>${TYPES[a.type][0]} · ${PROJECTS[a.pid].name}${a.unit?` · <span class="num">${uNo(a.unit)}</span>`:''}</small></span>${chip(stc[a.st][0],stc[a.st][1])}</button>`).join('')}</div>`:`<div class="card small muted" style="text-align:center">ما فيه مواعيد في هذا اليوم.</div>`}`} };
A.dday=el=>{S.dday=el.dataset.d; save(); render()};

/* ---------- entry points ---------- */
const _u=SC.unit; SC.unit=()=>{ const o=_u(); const id=S.param||'A-7'; o.body+=`<button class="btn ghost" data-go="book" data-p="${id}">${ic('cal',18)} احجز موعد معاينة مع المطوّر</button>`; return o };
const _bd=SC.buildings; SC.buildings=()=>{ const o=_bd(); const b=S.param||S.bldg||'A'; o.body=o.body.replace(/(<div class="grid3")/,`<button class="btn ghost" data-go="book" data-p="${BLDG[b].p}">${ic('cal',18)} احجز زيارة للمشروع</button>$1`); return o };
const _pf=SC.profile; SC.profile=()=>{ const o=_pf(); if(S.role!=='investor') return o; const n=upcoming(mine()).length, c=(window.myCards?myCards():[]).length;
  o.body=o.body.replace('<button class="btn primary" data-act="logout">',`<div class="card"><div class="list">
   <button class="li lnk" data-go="myapt"><span class="ib c-gold">${ic('key',18)}</span><div class="grow"><b>شقتي</b><div class="muted small">${S.reserved?`الشقة <span class="num">${uNo(S.unit)}</span>`:'ما عندك شقة بعد'}</div></div>${ic('next',16)}</button>
   <button class="li lnk" data-go="appts"><span class="ib c-info">${ic('cal',18)}</span><div class="grow"><b>مواعيدي</b><div class="muted small">${n?`<span class="num">${n}</span> موعد قادم`:'لا توجد مواعيد قادمة'}</div></div>${ic('next',16)}</button>
   <button class="li lnk" data-go="cards"><span class="ib c-gold">${ic('wallet',18)}</span><div class="grow"><b>بطاقاتي</b><div class="muted small">${c?`<span class="num">${c}</span> بطاقة محفوظة`:'أضف بطاقة للدفع السريع'}</div></div>${ic('next',16)}</button>
   <button class="li lnk" data-go="wa-setup"><span class="ib c-green">${ic('wa',18)}</span><div class="grow"><b>ربط واتساب</b><div class="muted small">الرقم ومفتاح الرسائل</div></div>${ic('next',16)}</button></div></div>
   <button class="btn primary" data-act="logout">`); return o };
const _ih=SC['inv-home']; SC['inv-home']=()=>{ const o=_ih(); const a=nextAppt(); if(!a) return o;
  const card=`<button class="nextap" data-go="appt" data-p="${a.id}"><span class="ap-d"><b class="num">${dOf(a.date).getDate()}</b><small>${AR_M[dOf(a.date).getMonth()]}</small></span><span class="grow"><small>موعدك القادم</small><b>${TYPES[a.type][0]}</b><small><span class="num">${t12(a.time)}</span> · ${PROJECTS[a.pid].name}</small></span>${ic('next',16)}</button>`;
  o.body=o.body.replace(/(<div class="sec")/,card+'$1'); return o };
const _dh=SC['dev-home']; SC['dev-home']=()=>{ const o=_dh(); const P=devPids(), t=iso(new Date()), L=appts().filter(a=>P.includes(a.pid)&&a.date===t&&a.st==='booked');
  const up=upcoming(appts().filter(a=>P.includes(a.pid))).length;
  o.body=`<button class="nextap dev" data-go="dev-appts"><span class="ap-d">${ic('cal',22)}</span><span class="grow"><small>المواعيد</small><b>${L.length?`<span class="num">${L.length}</span> موعد اليوم`:'لا مواعيد اليوم'}</b><small><span class="num">${up}</span> موعد قادم</small></span>${ic('next',16)}</button><button class="btn ghost sm" data-go="dev-progress">${ic('crane',16)} تحديث تقدّم البناء</button>`+o.body; return o };

/* reminder a day before (sent once, when the investor opens the app) */
const _after=window.afterRender;
window.afterRender=function(){ if(_after) _after(); if(S.role!=='investor') return;
  mine().forEach(a=>{ if(a.st!=='booked'||a.rem) return; const [h,m]=a.time.split(':').map(Number), d=dOf(a.date); d.setHours(h,m); const left=d-Date.now();
    if(left>0&&left<26*3600e3){ a.rem=true; save(); sendWA(`⏰ تذكير · ${H_(a)}\n\nموعدك ${left<12*3600e3?'اليوم':'بكرة'} الساعة ${t12(a.time)}\n${TYPES[a.type][0]}\n📍 ${a.type==='video'?'رابط المكالمة يوصلك هنا قبل الموعد بساعة':PROJECTS[a.pid].loc}\nرقم الموعد: ${a.id}`) } }) };
})();
