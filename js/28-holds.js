/* ---------- pre-reservation: 1,000 OMR holds a unit for 7 days; each developer sets what happens to the money if the purchase is not completed ---------- */
(function(){
const FEE=1000, DAY=864e5, HOLD=7*DAY;
const POL={full:{t:'يُسترد المبلغ كاملاً',d:'إذا ما اكتمل الشراء خلال الأسبوع، يرجع للمشتري مبلغ الحجز كاملاً.',r:1,c:'c-green'},
 half:{t:'يُسترد نصف المبلغ',d:'إذا ما اكتمل الشراء خلال الأسبوع، يرجع للمشتري 500 ر.ع ويحتفظ المطوّر بالباقي.',r:.5,c:'c-gold'},
 fee:{t:'يُسترد بعد خصم 100 ر.ع',d:'إذا ما اكتمل الشراء خلال الأسبوع، يرجع للمشتري 900 ر.ع بعد خصم رسوم إدارية.',r:.9,c:'c-gold'},
 none:{t:'لا يُسترد',d:'إذا ما اكتمل الشراء خلال الأسبوع، يحتفظ المطوّر بمبلغ الحجز.',r:0,c:'c-red'}};
const DEFPOL={'1234567':'full','2345678':'half','3456789':'none','4567890':'fee','5678901':'full'};
/* one article of the Real Estate Regulation Law (Royal Decree 79/2025) per board */
const LAW={
 a6:['المادة 6','لا إعلان بدون ترخيص','يُحظر الإعلان أو الترويج أو التسويق لأي مشروع إلا بترخيص من الوزارة خاص بكل مشروع.','كل مشروع هنا معروض برقم ترخيصه.'],
 a8:['المادة 8','المطوّر لازم يكون مرخّصاً','لا يجوز مزاولة التطوير العقاري إلا بترخيص من الوزارة.','كل المطوّرين في المنصة مقيدون في سجل المطورين.'],
 a12:['المادة 12','ترخيص لكل مشروع، وكل مرحلة مستقلة','لا يجوز إقامة المشروع إلا بترخيص من الوزارة، وتُعد كل مرحلة مشروعاً مستقلاً.','المبنى اللي تحجز فيه له ترخيصه وحساب ضمانه.'],
 a13:['المادة 13','سجل المشروعات مفتوح للجمهور','سجل المشروعات متاح لاطلاع الجمهور.','تقدر تتأكد من أي مشروع قبل ما تحجز.'],
 a23:['المادة 23','المطوّر شخص اعتباري','يجب أن يكون المطوّر في مشروعات البيع على الخارطة شخصاً اعتبارياً.','لهذا يظهر السجل التجاري لكل مطوّر.'],
 a24:['المادة 24','العقد يبيّن حقوق الطرفين','يلتزم المطوّر بإعداد عقد البيع على الخارطة متضمناً حقوق والتزامات المطوّر والمشتري.','عقد الحجز مكتوب بنفس بنود عقد البيع، عشان ما تتفاجأ بشي جديد.'],
 a25:['المادة 25','لا تنتقل الملكية إلا بالعقد المعتمد','يقع باطلاً أي عقد يتضمن نقل ملكية الوحدة قبل إتمام بناء المشروع، إلا عقد البيع على الخارطة المعتمد.','الحجز يثبّت لك الشقة والسعر فقط، والملكية تبدأ بعقد البيع المعتمد.'],
 a26:['المادة 26','الدفعات مقابل الإنجاز','يلتزم المشترون بسداد الدفعات المتفق عليها، ويلتزم المطوّر بالإنجاز حسب مراحل البناء في العقد.','خطة السداد في عقدك مربوطة بمراحل البناء.'],
 a17:['المادة 17','التسليم بنفس المواصفات والمساحة','يلتزم المطوّر بتسليم الوحدة وفق المواصفات والمساحة المتفق عليها، ويُعاد احتساب القيمة عند وجود فرق.','المساحة المكتوبة في عقدك هي اللي تستلمها.'],
 a21:['المادة 21','السجل العقاري المبدئي','لا يُعتد بأي تصرف في الوحدات ما لم يكن مقيداً في السجل المبدئي.','بعد عقد البيع تُقيد شقتك باسمك في السجل المبدئي.'],
 a22:['المادة 22','النقل للسجل العقاري بدون مقابل','يلتزم المطوّر بنقل تسجيل الوحدات من السجل المبدئي إلى السجل العقاري، ولا يتقاضى مقابلاً سوى رسوم الوزارة.','عند التسليم تنتقل الشقة لاسمك بدون رسوم إضافية من المطوّر.'],
 a29:['المادة 29','حساب ضمان لكل مشروع ومرحلة','يفتح المطوّر حساباً باسم المشروع في مصرف مرخص، وحساباً مستقلاً لكل مرحلة.','مبلغ حجزك يدخل حساب ضمان المبنى، مو حساب المطوّر.'],
 a32:['المادة 32','كشف دوري للحساب','يزوّد المصرف المطوّر بكشف دوري، ويلتزم المطوّر بتزويد الوزارة بنسخة منه.','الوزارة تشوف كل ريال يدخل الحساب ويطلع منه.'],
 a34:['المادة 34','الوزارة تتحقق من الإنجاز','يجوز للوزارة تعيين استشاري آخر على نفقة المطوّر للتحقق من نسبة الإنجاز، وإبلاغ المصرف بوقف الصرف.','نسبة الإنجاز قابلة للتحقق من جهة محايدة.'],
 a37:['المادة 37','فلوسك محمية من دائني المطوّر','لا يجوز الحجز على مبالغ حساب الضمان لصالح دائني المطوّر، ولا يدخل المشروع في الضمان العام عند إفلاسه إلا للوفاء بالتزامات المشروع وحقوق المشترين.','حتى لو أفلس المطوّر، فلوس المشروع تظل للمشروع والمشترين.'],
 a18:['المادة 18','ضمان العيوب 10 سنوات','يضمن المطوّر العيوب الجوهرية في البناء أو الهيكل أو البنية التحتية لمدة 10 سنوات من التسليم.','هذا الضمان مكتوب في العقدين.'],
 a36:['المادة 36','نسبة محتجزة سنة بعد التسليم','يحتفظ المطوّر بنسبة من المبيعات في الحساب لمدة عام من التسليم لضمان حسن التنفيذ.','جزء من الفلوس يظل محجوز لين يمر عام على التسليم.'],
 a28:['المادة 28','إذا تعثّر المشروع','يقدّم الاستشاري للوزارة تقريراً خلال 30 يوماً من التعثر، وتدرس الوزارة الأسباب وتعالجها أو تحيل الأمر إلى المحكمة المختصة.','تعثّر المشروع ما يمر بدون متابعة رسمية.'],
 a63:['المادة 63','عقوبات المخالفة','السجن من سنة إلى 3 سنوات وغرامة من 10,000 إلى 100,000 ر.ع أو إحداهما، على مزاولة التطوير أو الترويج دون ترخيص، أو سحب الدفعات من الحساب بالمخالفة، أو تقديم بيانات غير صحيحة.','القانون يحمي المشتري بعقوبات رادعة.']};
const GROUPS=[['قبل ما تحجز',['a8','a23','a12','a6','a13']],['مبلغ الحجز وحساب الضمان',['a29','a32','a37','a34']],['العقد والملكية',['a24','a25','a26','a17','a21','a22']],['بعد التسليم وإذا صار تعثّر',['a18','a36','a28','a63']]];
const SRC='https://qanoon.om/p/2025/rd2025079/';
window.lawBoard=k=>{const l=LAW[k];return `<div class="lawb"><b>${l[0]} · ${l[1]}</b><p>${l[2]}</p><small>${l[3]}</small></div>`};

/* ---- data helpers ---- */
const H=()=>S.holds||(S.holds=[]);
const t0=()=>Date.now()+(S.hclock||0);
const stOf=h=>h.st==='done'||h.st==='cancel'?h.st:(t0()>h.until?'lapsed':'held');
const activeOn=id=>H().find(h=>h.unit===id&&stOf(h)==='held');
const mine=()=>H().filter(h=>h.uk===S.as);
const bOf_=id=>id.split('-')[0], pOf=id=>PROJECTS[BLDG[bOf_(id)].p];
const polKey=cr=>(S.hpol&&S.hpol[cr])||DEFPOL[cr]||'full';
const left=h=>{const ms=h.until-t0(); if(ms<=0) return 'انتهت المهلة'; const d=Math.floor(ms/DAY), hr=Math.floor(ms%DAY/36e5); return d?`باقي ${d} ${d>2&&d<11?'أيام':'يوم'} و${hr} ساعة`:`باقي ${hr} ساعة`};
const day=ms=>new Date(ms).toLocaleDateString('ar-OM-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
window.holdOf=activeOn;

/* other buyers see a held unit as reserved */
const _b=baseSt; baseSt=function(b,n){ const h=activeOn(b+'-'+n); if(h&&h.uk!==S.as) return 'res'; return _b(b,n) };

/* the terms both contracts are written from: one object, so the reservation and the sale cannot differ */
const terms=id=>{ const [b,nn]=id.split('-'), n=+nn, t=typeOf(n), p=pOf(id), i=window.bInfo?bInfo(b):{}, u=S.users[S.as]||{};
  return {unit:id,no:uNo(id),floor:Math.ceil(n/4),type:t[2],area:t[1],price:priceOf(id,'bare'),project:p.name,building:BLDG[b].name,lic:p.permit||'',esc:(i.escrow&&i.escrow.acct)||'',bank:(i.escrow&&i.escrow.bank)||'',hand:p.hand,dev:p.dev,cr:p.cr,buyer:u.name||uname(),civil:u.civil||'',
   plan:'دفعة أولى عند توقيع عقد البيع، والباقي أقساط تسجّلها الوزارة حتى السداد الكامل',late:'تعويض 1% من المدفوع عن كل شهر تأخير في التسليم، بحد أقصى 10%',warranty:'10 سنوات للعيوب الجوهرية من تاريخ التسليم'} };
const fp=async o=>{ try{ const b=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(JSON.stringify(o))); return [...new Uint8Array(b)].slice(0,8).map(x=>x.toString(16).padStart(2,'0')).join('').toUpperCase().match(/.{4}/g).join('-') }catch(e){ let h=0; for(const c of JSON.stringify(o)) h=(h*31+c.charCodeAt(0))>>>0; return h.toString(16).toUpperCase() } };
const clauses=(T,k)=>[
 [`${k==='sale'?'يبيع':'يحجز'} الطرف الأول (${esc(T.dev)}، سجل تجاري ${T.cr}) للطرف الثاني (${esc(T.buyer)}${T.civil?`، الرقم المدني ${esc(T.civil)}`:''}) الوحدة رقم ${T.no} في ${esc(T.building)} بمشروع «${esc(T.project)}»، الطابق ${T.floor}، ${T.type}، بمساحة ${T.area} م².`,'المادة 24'],
 [`ثمن الوحدة ${N(T.price)} ر.ع، ثابت ${k==='sale'?'طوال مدة العقد':'خلال مدة الحجز وعند توقيع عقد البيع'}.`,''],
 [`خطة السداد: ${T.plan}.`,'المادة 26'],
 [`تُودع كل المبالغ في حساب ضمان المبنى${T.esc?` رقم ${T.esc}`:''}${T.bank?` لدى ${esc(T.bank)}`:''}، ولا يجوز الحجز عليها لصالح دائني المطوّر.`,'المادتان 29 و37'],
 [`التسليم المتوقع ${T.hand}، وفي حال التأخير: ${T.late}.`,''],
 ['يلتزم الطرف الأول بالتسليم وفق المواصفات والمساحة المتفق عليها، وتُعاد قيمة الوحدة إذا اختلفت المساحة.','المادة 17'],
 [`ضمان العيوب الجوهرية في البناء والهيكل والبنية التحتية: ${T.warranty}.`,'المادة 18'],
 [`المبنى مرخّص من وزارة الإسكان والتخطيط العمراني${T.lic?` بالترخيص رقم ${T.lic}`:''}.`,'المادتان 6 و12']];
const resX=(pol)=>`<li>مبلغ الحجز ${N(FEE)} ر.ع، يُخصم مما يدفعه الطرف الثاني عند إكمال الشراء.</li><li>مدة الحجز 7 أيام من تاريخ الدفع، تُثبَّت خلالها الوحدة والثمن للطرف الثاني ولا تُعرض لغيره.</li>
 <li>إذا لم يكتمل الشراء خلال مدة الحجز، تُطبَّق سياسة الطرف الأول: <b>${pol.t}</b>. ${pol.d}</li><li>هذا العقد لا ينقل ملكية الوحدة، وتنتقل الملكية بعقد البيع على الخارطة المعتمد من الوزارة. <span class="ref">المادة 25</span></li>`;
const saleX=h=>`<li>يُحتسب مبلغ الحجز المدفوع (${N(FEE)} ر.ع، إيصال ${h.no}) ضمن ثمن الوحدة.</li><li>تُقيد الوحدة باسم الطرف الثاني في السجل العقاري المبدئي، وتُنقل إلى السجل العقاري عند التسليم دون مقابل سوى رسوم الوزارة. <span class="ref">المادتان 21 و22</span></li>`;
const doc=(T,k,x)=>`<div class="hdoc" data-fp="${esc(JSON.stringify(T))}"><h3>${k==='sale'?'عقد بيع وحدة عقارية على الخارطة':'عقد حجز وحدة عقارية على الخارطة'}</h3><div class="sub2">وفق قانون التنظيم العقاري الصادر بالمرسوم السلطاني رقم 79/2025</div>
 <ol>${clauses(T,k).map(([t,r])=>`<li>${t}${r?` <span class="ref">${r}</span>`:''}</li>`).join('')}${x||''}</ol>
 <div class="fpl"><span>بصمة البنود: <b class="num fpv">…</b></span><span>${k==='sale'?'تطابق بصمة عقد الحجز':'نفس البصمة تظهر في عقد البيع'}</span></div></div>`;
const _ar=window.afterRender; window.afterRender=function(){ if(_ar) _ar();
  document.querySelectorAll('.hdoc').forEach(async d=>{ const v=d.querySelector('.fpv'); if(v&&v.textContent==='…') v.textContent=await fp(JSON.parse(d.dataset.fp)) });
  const q=document.getElementById('lawq'); if(q&&!q.dataset.b){ q.dataset.b=1; q.oninput=()=>{ document.getElementById('lawl').innerHTML=lawList(q.value.trim()) } }
  ['hk1','hk2','hk3'].forEach(i=>{ const c=document.getElementById(i); if(c&&!c.dataset.b){ c.dataset.b=1; c.onchange=()=>{ const b=document.getElementById('hpay'); if(b) b.disabled=!['hk1','hk2','hk3'].every(x=>document.getElementById(x).checked) } } });
  document.querySelectorAll('input[name=hpol]').forEach(r=>{ if(r.dataset.b) return; r.dataset.b=1; r.onchange=()=>{ S.hpol=S.hpol||{}; S.hpol[r.dataset.cr]=r.value; save(); toast('تم حفظ سياسة الاسترداد'); render() } });
};

/* ---- investor: the hold offer on the unit page ---- */
const _u=SC.unit; SC.unit=()=>{ const o=_u(); if(S.role!=='investor') return o; const id=S.param||'A-7', [b,n]=id.split('-'), s=unitSt(b,+n), h=activeOn(id);
  if(h&&h.uk===S.as) o.body=`<div class="card hold-card on"><div class="between"><h2>حجزك المبدئي</h2>${chip(left(h),'c-gold')}</div><span class="small muted">السعر مثبّت لك <b class="num">${fmt(h.T.price)}</b>. أكمل الشراء قبل ما تنتهي المهلة.</span><div class="hold-acts"><button class="btn primary" data-go="hold-done" data-p="${h.id}">أكمل الشراء</button><button class="btn ghost" data-go="holds">حجوزاتي المبدئية</button></div></div>`+o.body;
  else if(s==='avail'){ const pol=POL[polKey(pOf(id).cr)];
    const card=`<div class="card hold-card"><div class="between"><h2>تحتاج وقت تفكّر؟</h2>${chip('7 أيام','c-gold')}</div><span class="small muted">احجز الشقة بـ <b class="num">1,000 ر.ع</b> تدخل حساب ضمان المبنى، ويتثبّت لك السعر أسبوعاً كاملاً.</span>
     <div class="hold-pol ${pol.c}"><b>إذا ما أكملت الشراء خلال الأسبوع: ${pol.t}</b><span>سياسة ${esc(pOf(id).dev)}</span></div><button class="btn ghost" data-go="hold" data-p="${id}">${ic('lock',18)} حجز مبدئي بـ 1,000 ر.ع</button></div>`;
    const i=o.body.lastIndexOf('<button class="btn primary" data-go="reserve"'); o.body=i>=0?o.body.slice(0,i)+card+o.body.slice(i):o.body+card }
  return o };

SC.hold=()=>{ const id=S.param, T=terms(id), p=pOf(id), pol=POL[polKey(p.cr)];
  return {title:'عقد الحجز المبدئي',body:`<div class="card"><div class="between"><h2>الشقة <span class="num">${uNo(id)}</span></h2><b class="num">${fmt(T.price)}</b></div><span class="small muted">${esc(p.name)} · ${esc(T.building)} · ${esc(p.dev)}</span></div>
   ${lawBoard('a25')}
   <div class="sec">عقد الحجز</div><span class="small muted">نفس هذي البنود بالضبط تنكتب في عقد البيع لما تكمل الشراء.</span>${doc(T,'res',resX(pol))}
   <div class="hold-pol ${pol.c}"><b>سياسة الاسترداد: ${pol.t}</b><span>${pol.d}</span></div>
   <label class="check"><input type="checkbox" id="hk1">قرأت بنود عقد الحجز وأوافق عليها.</label>
   <label class="check"><input type="checkbox" id="hk2">اطلعت على سياسة الاسترداد: «${pol.t}».</label>
   <label class="check"><input type="checkbox" id="hk3">أعرف إن الحجز ما ينقل الملكية، والملكية تبدأ بعقد البيع المعتمد.</label>
   <button class="btn primary" id="hpay" data-act="holdpay" data-u="${id}" disabled>${ic('lock',18)} ادفع 1,000 ر.ع</button>
   ${lawBoard('a29')}${lawBoard('a37')}`} };
A.holdpay=el=>{ const id=el.dataset.u; if(!['hk1','hk2','hk3'].every(x=>document.getElementById(x).checked)) return toast('وافق على البنود أولاً');
  const s=unitSt(...id.split('-').map((v,i)=>i?+v:v)); if(s!=='avail') return toast('الشقة ما عادت متاحة');
  const go2=()=>{ const t=t0(), p=pOf(id), h={id:'h'+t.toString(36),no:'HJ-'+String(t).slice(-6),uk:S.as,unit:id,at:t,until:t+HOLD,st:'held',pol:polKey(p.cr),T:terms(id)};
    H().push(h); notify(['developer'],'حجز مبدئي جديد',`الشقة ${uNo(id)} · ${h.T.buyer} · لمدة 7 أيام.`); notify(['gov'],'حجز مبدئي',`الشقة ${uNo(id)} · 1,000 ر.ع في حساب الضمان.`);
    try{ sendWA(`🔖 البيع على الخارطة\n\nتم حجز الشقة ${uNo(id)} مبدئياً لمدة 7 أيام.\nرقم الحجز: ${h.no}\nالمبلغ: 1,000 ر.ع في حساب ضمان المبنى.\nينتهي الحجز: ${day(h.until)}`) }catch(_){}
    save(); S.hist=[]; go('hold-ok',h.id) };
  if(window.paySheet) paySheet({title:'مبلغ الحجز المبدئي',amt:FEE,onPay:go2}); else go2() };
SC['hold-ok']=()=>{ const h=H().find(x=>x.id===S.param)||mine().slice(-1)[0]; if(!h) return SC.holds();
  return {title:'شهادة حجز',body:`<div class="hold-cert"><span>شهادة حجز مبدئي</span><b class="big">الشقة <span class="num">${uNo(h.unit)}</span></b><span>${esc(h.T.project)} · ${esc(h.T.building)}</span>
   <div class="kv2"><span>رقم الحجز</span><b class="num">${h.no}</b></div><div class="kv2"><span>المدفوع</span><b class="num">1,000 ر.ع</b></div><div class="kv2"><span>ينتهي الحجز</span><b>${day(h.until)}</b></div><div class="kv2"><span>السعر المثبّت</span><b class="num">${fmt(h.T.price)}</b></div></div>
   <button class="btn primary" data-go="hold-done" data-p="${h.id}">أكمل الشراء الآن</button><button class="btn ghost" data-go="holds">حجوزاتي المبدئية</button>${lawBoard('a25')}`} };
SC.holds=()=>{ const R=[...mine()].reverse();
  return {title:'حجوزاتي المبدئية',body:(R.length?R.map(h=>{ const s=stOf(h), pol=POL[h.pol], pct=Math.max(0,Math.min(100,(t0()-h.at)/(h.until-h.at)*100));
   const c=s==='held'?chip(left(h),'c-gold'):s==='done'?chip('اكتمل الشراء','c-green'):s==='cancel'?chip('ملغي',''):chip('انتهت المهلة','c-red');
   return `<div class="card"><div class="between"><h2>الشقة <span class="num">${uNo(h.unit)}</span></h2>${c}</div><span class="small muted">${esc(h.T.project)} · حجز رقم <span class="num">${h.no}</span> · ${day(h.at)}</span>
    ${s==='held'?bar(Math.round(pct),'gold'):''}
    ${s==='lapsed'||s==='cancel'?`<div class="hold-pol ${pol.c}"><b>${pol.r?`${pol.t}: يُرجع لك ${N(FEE*pol.r)} ر.ع`:'لا يُسترد مبلغ الحجز'}</b><span>حسب سياسة ${esc(h.T.dev)} المكتوبة في عقد الحجز.</span></div>`:''}
    <div class="hold-acts">${s==='held'?`<button class="btn primary" data-go="hold-done" data-p="${h.id}">أكمل الشراء</button><button class="btn ghost" data-act="holdcancel" data-h="${h.id}">إلغاء</button>`:`<button class="btn ghost" data-go="hold-done" data-p="${h.id}">${s==='done'?'عرض العقدين':'عقد الحجز'}</button>`}</div></div>` }).join('')
   :`<div class="card"><span class="muted">ما عندك حجوزات مبدئية. افتح أي شقة متاحة واختر «حجز مبدئي بـ 1,000 ر.ع».</span><button class="btn primary" data-go="projects">تصفّح المشاريع</button></div>`)
   +`<button class="linkbtn" data-act="holdskip">تجربة: تقديم الوقت يومين</button>`} };
A.holdskip=()=>{ S.hclock=(S.hclock||0)+2*DAY; save(); toast('تقدّم الوقت يومين'); render() };
A.holdcancel=el=>{ const h=H().find(x=>x.id===el.dataset.h); if(!h) return; h.st='cancel'; save(); toast(`أُلغي الحجز. ${POL[h.pol].t}`); render() };
SC['hold-done']=()=>{ const h=H().find(x=>x.id===S.param); if(!h) return SC.holds(); const T=h.T, s=stOf(h);
  const rows=[['الوحدة',`${T.no} · الطابق ${T.floor}`],['المساحة',`${T.area} م²`],['الثمن',N(T.price)+' ر.ع'],['خطة السداد','دفعة أولى + أقساط'],['حساب الضمان',T.esc||'حساب المبنى'],['موعد التسليم',T.hand],['تعويض التأخير','1% شهرياً بحد 10%'],['ضمان العيوب','10 سنوات']];
  return {title:s==='done'?'العقدان':'إكمال الشراء',body:`<div class="card"><h2>مطابقة العقدين</h2><span class="small muted">عقد البيع مكتوب من نفس بيانات عقد الحجز، والبصمة الرقمية في أسفل العقدين نفسها.</span>
   <table class="mtab"><thead><tr><th>البند</th><th>في عقد الحجز وعقد البيع</th><th>متطابق</th></tr></thead><tbody>${rows.map(([k,v])=>`<tr><td>${k}</td><td class="num">${esc(v)}</td><td class="okc">✓</td></tr>`).join('')}</tbody></table></div>
   ${doc(T,'res',resX(POL[h.pol]))}${doc(T,'sale',saleX(h))}
   ${s==='held'?`<button class="btn primary" data-act="holdgo" data-h="${h.id}">متابعة إلى عقد البيع</button>`:s==='done'?`<div class="hold-pol c-green"><b>اكتمل الشراء</b><span>احتُسب مبلغ الحجز ضمن الثمن، والعقد مسجّل لدى الوزارة.</span></div>`:`<div class="hold-pol c-red"><b>انتهت مهلة الحجز</b><span>${POL[h.pol].t}</span></div>`}
   ${lawBoard('a21')}${lawBoard('a22')}`} };
/* completing a hold runs the platform's normal purchase, then counts the 1,000 already paid */
A.holdgo=el=>{ const h=H().find(x=>x.id===el.dataset.h); if(!h||stOf(h)!=='held') return toast('انتهت مهلة الحجز'); S.holdGo=h.id; save(); go('reserve',h.unit) };
const _res=A.reserve; A.reserve=el=>{ const id=el&&el.dataset.u, h=H().find(x=>x.unit===id&&x.uk===S.as&&stOf(x)==='held');
  _res(el);
  if(h&&S.reserved&&S.unit===id&&stOf(h)==='held'){ h.st='done'; h.doneAt=t0(); const t=addTxn('hold',FEE); t.label='مبلغ الحجز المبدئي '+h.no; S.holdGo=null; save() } };

/* ---- home, profile, legal centre ---- */
const _ih=SC['inv-home']; SC['inv-home']=()=>{ const o=_ih(); const A_=mine().filter(h=>stOf(h)==='held');
  const laws=`<div class="between"><div class="sec" style="margin:0">حقوقك في القانون</div><button class="linkbtn" data-go="law">كل المواد</button></div>
   <div class="lawstrip">${['a29','a37','a25','a17','a18','a22','a28','a6'].map(k=>`<button class="lawc" data-go="law"><span>${LAW[k][0]}</span><b>${LAW[k][1]}</b><small>${LAW[k][3]}</small></button>`).join('')}</div>`;
  const card=laws+A_.map(h=>`<button class="nextap" data-go="holds"><span class="ap-d">${ic('lock',22)}</span><span class="grow"><small>حجز مبدئي</small><b>الشقة <span class="num">${uNo(h.unit)}</span> · ${esc(h.T.project)}</b><small>${left(h)}</small></span>${ic('next',16)}</button>`).join('');
  const i=o.body.indexOf('<div class="between"><div class="sec" style="margin:0">المطوّرون'); o.body=i>=0?o.body.slice(0,i)+card+o.body.slice(i):card+o.body; return o };
const _pf=SC.profile; SC.profile=()=>{ const o=_pf(); const row=(go,ico,t,s)=>`<button class="hold-row" data-go="${go}">${ic(ico,20)}<span class="grow"><b>${t}</b><small>${s}</small></span>${ic('next',16)}</button>`;
  o.body=`<div class="card" style="padding:4px 14px">${S.role==='investor'?row('holds','lock','حجوزاتي المبدئية',`${mine().filter(h=>stOf(h)==='held').length} حجز نشط`):''}${row('law','gov','المركز القانوني','مواد قانون التنظيم العقاري بلغة بسيطة')}</div>`+o.body; return o };
const lawList=window.lawList=q=>GROUPS.map(([g,ks])=>{ const L=ks.filter(k=>!q||LAW[k].join(' ').includes(q)); return L.length?`<div class="sec">${g}</div>${L.map(lawBoard).join('')}`:'' }).join('')||'<div class="card muted">ما لقينا مادة بهالكلمة.</div>';
SC.law=()=>({title:'المركز القانوني',body:`<div class="card"><h2>قانون التنظيم العقاري</h2><span class="small muted">المرسوم السلطاني رقم 79/2025. المواد اللي تهمّك في البيع على الخارطة، بلغة بسيطة، وجنب كل مادة وش تعني لك. النص الكامل في <a href="${SRC}">qanoon.om</a>.</span>
  <input class="input" id="lawq" placeholder="ابحث: ضمان، ملكية، تعثّر..." aria-label="بحث في المواد"></div><div id="lawl">${lawList('')}</div>
  <span class="small muted">ملخّص مبسّط وليس استشارة قانونية. مبلغ الحجز ومدته وسياسات الاسترداد شروط المنصة المقترحة، والمرجع هو النص الرسمي ولائحته التنفيذية.</span>`});

/* ---- developer: refund policy and the holds on his buildings ---- */
const _co=SC['dev-co']; SC['dev-co']=()=>{ const o=_co(); const cr=S.role==='gov'?S.gco:(S.session&&S.session.id); if(!cr) return o; const cur=polKey(cr);
  const R=H().filter(h=>h.T.cr===cr).slice().reverse();
  const box=`<div class="card"><h2>الحجز المبدئي</h2><span class="small muted">المشتري يحجز بـ 1,000 ر.ع لمدة 7 أيام. حدّد وش يصير للمبلغ إذا ما أكمل الشراء. السياسة تظهر للمشتري قبل الدفع، وتنكتب في عقد الحجز، وتطبّق على الحجوزات الجديدة فقط.</span>
   <div class="hpols">${Object.entries(POL).map(([k,v])=>`<label class="${k===cur?'on':''}"><input type="radio" name="hpol" data-cr="${esc(cr)}" value="${k}" ${k===cur?'checked':''} ${S.role!=='developer'?'disabled':''}><b>${v.t}</b><small>${v.d}</small></label>`).join('')}</div>
   ${R.length?`<div class="sec" style="margin-top:6px">الحجوزات المبدئية</div>${R.slice(0,8).map(h=>{const s=stOf(h);return `<div class="between hrow"><span>${esc(h.T.buyer)} · الشقة <span class="num">${uNo(h.unit)}</span></span>${chip(s==='held'?left(h):s==='done'?'اكتمل الشراء':s==='cancel'?'ملغي':'انتهت المهلة',s==='held'?'c-gold':s==='done'?'c-green':'')}</div>`}).join('')}`:''}</div>`;
  o.body=box+o.body; return o };
/* ministry: active holds at a glance */
const _gh=SC['gov-home']; SC['gov-home']=()=>{ const o=_gh(); const A_=H().filter(h=>stOf(h)==='held'); if(!A_.length) return o;
  o.body=`<div class="card"><div class="between"><h2>حجوزات مبدئية نشطة</h2><b class="num">${A_.length}</b></div><span class="small muted">مبلغ <span class="num">${N(A_.length*FEE)}</span> ر.ع في حسابات الضمان، ينتظر إكمال الشراء.</span>${A_.slice(0,5).map(h=>`<div class="between hrow"><span>${esc(h.T.buyer)} · ${esc(h.T.project)} · <span class="num">${uNo(h.unit)}</span></span>${chip(left(h),'c-gold')}</div>`).join('')}</div>`+o.body; return o };
})();
