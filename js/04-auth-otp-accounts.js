/* ===================== accounts, OTP sign-in, multi-investor ===================== */
(function(){
const JKEYS={unit:null,finish:'bare',selFinish:'bare',reserved:false,signed:false,signDate:null,contractOk:false,downPaid:false,mandate:false,months:0,txns:[],own:0,deed:null,deedDate:null,wa:[],waSeen:0,lastApi:null,plan:null,pf:null,due:null,late:0,extras:0,tourRoom:null,tourFin:null,lockP:null,keyGot:false,keyAt:null};
const blankJ=()=>JSON.parse(JSON.stringify(JKEYS));
const GUEST=blankJ();
const J=()=>{const u=S.users&&S.users[S.as]; if(!u) return GUEST; if(!u.apts){u.apts=[u.j||blankJ()];u.cur=0;delete u.j} return u.apts[u.cur||0]||(u.apts[u.cur=0])};
/* several apartments per investor: u.apts[] with u.cur as the active one; 'phone#i' addresses one apartment */
window.myApts=()=>{const u=S.users&&S.users[S.as]; if(!u) return []; J(); return u.apts};
window.aptIdx=()=>{const u=S.users&&S.users[S.as]; return u?(u.cur||0):0};
window.aptKey=()=>S.as+'#'+aptIdx();
window.newApt=()=>{const u=S.users[S.as]; J(); u.apts.push(blankJ()); u.cur=u.apts.length-1};
function wire(){ S.users=S.users||{};
  Object.keys(JKEYS).forEach(k=>{ delete S[k]; Object.defineProperty(S,k,{get(){return J()[k]},set(v){J()[k]=v},enumerable:false,configurable:true}) }); }
window.withUser=(ph,fn)=>{const [k,i]=String(ph).split('#'),prev=S.as,u=S.users&&S.users[k],pc=u?u.cur:0; S.as=k; if(u&&i!=null){J(); u.cur=+i} try{return fn()}finally{ if(u&&i!=null) u.cur=pc; S.as=prev }};

const DEVS={}; Object.values(PROJECTS).forEach(p=>DEVS[p.cr]={name:p.dev}); try{ const L=JSON.parse(localStorage.getItem(KEY)||'{}').devs||{}; Object.assign(DEVS,Object.fromEntries(Object.entries(L).filter(([k])=>!DEVS[k]))) }catch(_){}
const STAFF={'abdullah@mohup.com':{pw:'99698666',name:'عبدالله الحارثي',dept:'دائرة البيع على الخارطة'}};
const AUTH=['login','otp','register','dev-login','gov-login'];
delete NAV.cbo; delete ROLE.cbo;

/* load / migrate */
if(!S.v3){ S=fresh(); S.v3=true; }
wire(); Object.entries({P:44,Q:27,R:58}).forEach(([k,v])=>{ if(S.done&&S.done[k]==null) S.done[k]=v }); Object.entries(S.nproj||{}).forEach(([k,p])=>{ if(!PROJECTS[k]){ PROJECTS[k]=Object.assign({},p,{b:[]}); DEVS[p.cr]=DEVS[p.cr]||{name:p.dev} } });
Object.values(S.users).forEach(u=>{ if(!u.apts){u.apts=[u.j||blankJ()];u.cur=0;delete u.j} u.apts=u.apts.filter(a=>!a.unit||BLDG[a.unit.split('-')[0]]); if(!u.apts.length) u.apts=[blankJ()]; if(!(u.cur<u.apts.length)) u.cur=0 });
function applySession(){ const s=S.session;
  if(!s){S.role=null;S.as=null;return}
  S.role=s.type; S.as=s.type==='investor'?s.id:null; }
applySession();
if(!S.session&&!AUTH.includes(S.screen)) S.screen='splash';
if(S.session&&AUTH.includes(S.screen)) S.screen=NAV[S.role][0][0];

const digits=v=>String(v||'').replace(/\D/g,'');
const fmtPhone=d=>`+968 ${d.slice(0,4)} ${d.slice(4)}`;
const keyOf=d=>'968'+d;
const me=()=>S.session&&S.session.type==='investor'?S.users[S.session.id]:null;

/* SMS banner for the OTP */
let st;
function showSMS(code,to){
  const b=document.getElementById('banner');
  b.innerHTML=`<span class="wi" style="background:var(--info)">${ic('lock',18)}</span><span style="flex:1;min-width:0"><span class="t"><b>رسالة نصية · على الخارطة</b><span>الآن</span></span><p>رمز التحقق للدخول: <b class="num" style="font-size:15px;letter-spacing:2px">${code}</b> · لا تشارك الرمز مع أحد. (${esc(to)})</p></span>`;
  b.classList.add('show'); clearTimeout(st); st=setTimeout(()=>b.classList.remove('show'),20000); b.onclick=()=>{ const o=document.getElementById('otp'); if(o){ o.value=code; o.dispatchEvent(new Event('input')) } b.classList.remove('show') };
}
function sendOTP(p){   p.code=String(Math.floor(1000+Math.random()*9000)); p.at=Date.now(); S.pending=p; save();   setTimeout(()=>showSMS(p.code,p.phoneFmt),400); }  /* ---------- auth screens ---------- */
const shell=(inner)=>({bare:true,body:`<div class="scroll gut auth" style="background:var(--surface)">${inner}</div>`});
const logoBlock=(t,s)=>`<div class="auth-head"><div class="logo" style="width:60px;height:60px;border-radius:18px">${ic('shield',32)}</div><h1>${t}</h1><div class="muted small">${s}</div></div>`;
const otherLinks=cur=>`<div class="auth-links">${cur!=='login'?`<button class="linkbtn" data-go="login">${ic('user',16)} دخول المستثمرين</button>`:''}${cur!=='dev-login'?`<button class="linkbtn" data-go="dev-login">${ic('bldg',16)} دخول المطوّرين العقاريين</button>`:''}${cur!=='gov-login'?`<button class="linkbtn" data-go="gov-login">${ic('gov',16)} دخول موظفي وزارة الإسكان</button>`:''}</div>`;

SC.login=()=>{const users=Object.entries(DIRECTORY).map(([d,n])=>['968'+d,{name:n}]);
 return shell(`${logoBlock('البيع على الخارطة','سجّل دخولك بهويتك الرقمية أو برقم هاتفك')}
 <button class="btn tq-btn" type="button" data-act="tqstart"><span class="tq-mark">${ic('shield',20)}</span>دخول الأفراد عبر ثقة<small>للمستثمرين الأفراد · الهوية الرقمية الوطنية</small></button>
 <div class="or-line"><span>أو برقم الهاتف</span></div>
 <form class="form" id="fInv" novalidate>
  <div class="field"><label for="ph">رقم الهاتف</label><div class="phone-in"><span class="num">+968</span><input class="input num" id="ph" inputmode="numeric" autocomplete="tel-national" maxlength="8" placeholder="9XXXXXXX"></div><span class="err" id="eph"></span></div>
  <div class="who" id="who" aria-live="polite" hidden></div>
  <button class="btn primary" type="submit" id="invBtn">إرسال رمز التحقق</button>
 </form>
 <div class="demo-note">الدخول للمستثمرين المسجّلين في النظام فقط. اكتب رقمك ويوصلك رمز التحقق.</div>
 ${otherLinks('login')}`);
};
SC.otp=()=>{const p=S.pending; if(!p) return SC.login();
 return shell(`${logoBlock('رمز التحقق',`أرسلنا رمزاً من 4 أرقام إلى <span class="num">${esc(p.phoneFmt)}</span>`)}
 <form class="form" id="fOtp" novalidate>
  <div class="field"><label for="otp">الرمز</label><input class="input num otp" id="otp" inputmode="numeric" autocomplete="one-time-code" maxlength="4" placeholder="••••"><span class="err" id="eotp"></span></div>
  <button class="btn primary" type="submit">تحقق ودخول</button>
  <div class="between small"><button class="linkbtn" type="button" data-act="resend">إعادة إرسال الرمز</button><button class="linkbtn" type="button" data-go="${p.type==='developer'?'dev-login':'login'}">تغيير الرقم</button></div>
 </form>
 <button class="otp-show" type="button" data-act="otpfill"><span>رمز التحقق</span><b class="num">${p.code||'····'}</b><small>اضغط لإدخاله</small></button>`);
};
SC.register=()=>{const p=S.pending; if(!p) return SC.login();
 return shell(`${logoBlock('حساب مستثمر جديد',`تم التحقق من الرقم <span class="num">${esc(p.phoneFmt)}</span>`)}
 <form class="form" id="fReg" novalidate>
  <div class="field"><label for="rn">الاسم الكامل</label><input class="input" id="rn" autocomplete="name" placeholder="مثال: سالم بن خلفان الحارثي"><span class="err" id="ern"></span></div>
  <div class="field"><label for="rc">الرقم المدني (اختياري)</label><input class="input num" id="rc" inputmode="numeric" maxlength="10" style="text-align:right"></div>
  <label class="check"><input type="checkbox" id="rt">أوافق على شروط المنصة وعلى أن تسجّل وزارة الإسكان عقودي ودفعاتي.</label><span class="err" id="ert"></span>
  <button class="btn primary" type="submit">إنشاء الحساب</button>
 </form>`);
};
SC['dev-login']=()=>shell(`${logoBlock('دخول المطوّرين العقاريين','بالسجل التجاري ورقم الهاتف المسجّل')}
 <form class="form" id="fDev" novalidate>
  <div class="field"><label for="cr">رقم السجل التجاري</label><input class="input num" id="cr" inputmode="numeric" maxlength="10" style="text-align:right"><span class="err" id="ecr"></span></div>
  <div class="field"><label for="dph">رقم الهاتف</label><div class="phone-in"><span class="num">+968</span><input class="input num" id="dph" inputmode="numeric" maxlength="8" placeholder="9XXXXXXX"></div><span class="err" id="edph"></span></div>
  <button class="btn primary" type="submit">إرسال رمز التحقق</button>
 </form>
 <div class="demo-note">للتجربة: ${Object.entries(DEVS).map(([c,d])=>`<span class="num">${c}</span> ${d.name}`).join(' · ')}</div>
 ${otherLinks('dev-login')}`);
SC['gov-login']=()=>shell(`${logoBlock('بوابة موظفي الوزارة','وزارة الإسكان والتخطيط العمراني · للموظفين المخوّلين فقط')}
 <form class="form" id="fGov" novalidate>
  <div class="field"><label for="gu">البريد الإلكتروني</label><input class="input" id="gu" type="email" autocomplete="username" inputmode="email" dir="ltr" style="text-align:right" placeholder="name@mohup.com"></div>
  <div class="field"><label for="gp">كلمة المرور</label><input class="input" id="gp" type="password" autocomplete="current-password" dir="ltr" style="text-align:right"><span class="err" id="egp"></span></div>
  <button class="btn green" type="submit">${ic('lock',18)} دخول</button>
 </form>
 <div class="demo-note">للتجربة: <span class="num">abdullah@mohup.com</span></div>
 ${otherLinks('gov-login')}`);


/* known investors: the name appears as soon as the number is typed */
const DIRECTORY={'99698666':'اليقظان الحارثي','99554230':'عبدالله الحارثي'};
function nameFor(d){ return DIRECTORY[d]||null }
function showWho(v){ return; /* the name is shown only after the OTP is verified */
  const box=document.getElementById('who'), btn=document.getElementById('invBtn'); if(!box) return;
  const d=digits(v);
  if(d.length<8){ box.hidden=true; if(btn){btn.textContent='إرسال رمز التحقق';btn.disabled=false} return }
  const n=nameFor(d); box.hidden=false;
  if(n){ box.className='who found'; box.innerHTML=`<span class="who-av">${esc(n.trim()[0])}</span><span style="flex:1;min-width:0"><span class="label">أهلاً</span><b>${esc(n)}</b></span>${ic('check',20)}`; if(btn) btn.textContent=`متابعة باسم ${n.split(' ')[0]}` }
  else { box.className='who new'; box.innerHTML=`<span class="who-av">${ic('lock',18)}</span><span style="flex:1;min-width:0"><span class="label">غير مسجّل</span><b>هذا الرقم غير مسجّل في النظام</b></span>`; if(btn) btn.textContent='إرسال رمز التحقق' }
  if(btn) btn.disabled=!n;
}
/* ---------- auth flow ---------- */
const err=(id,m)=>{const e=document.getElementById(id);if(e)e.textContent=m||''};
function startSession(sess){ try{document.getElementById('banner').classList.remove('show')}catch(_){} if(sess.type==='investor'&&S.tqLink&&S.users[sess.id]){ S.users[sess.id].civil=S.tqLink; S.users[sess.id].theqa=true } S.tqLink=null; S.tq=null; S.session=sess; S.pending=null; S.hist=[]; applySession(); S.screen=NAV[S.role][0][0]; save(); render(true);
  toast(sess.type==='investor'?`أهلاً ${S.users[sess.id].name.split(' ')[0]}`:`تم الدخول: ${sess.name}`); }
function logout(to){ stopAuto(); S.session=null; S.pending=null; applySession(); S.hist=[]; S.param=null; S.screen=to||'login'; save(); render(true); }
window.logout=logout; window.blankJ=blankJ;
/* ---------- entry from the Amlak app: ?from=amlak&phone=9XXXXXXX&name=...&civil=...&cat=elig|cit|for
   Amlak opens this service in a WebView or iframe with the signed-in user's details, so the user does not sign in twice.
   In production these details must come in a token signed by Amlak and checked on a server. ---------- */
(function(){ try{ const q=new URLSearchParams(location.search); if(q.get('from')!=='amlak') return;
  const d=digits(q.get('phone')||''); if(!/^[279]\d{7}$/.test(d)) return;
  const k=keyOf(d), name=(q.get('name')||'').trim().slice(0,60), civil=digits(q.get('civil')||'').slice(0,9), cat=q.get('cat');
  if(!S.users[k]) S.users[k]={name:name||DIRECTORY[d]||'مستخدم أملاك',phone:fmtPhone(d),civil,created:new Date().toISOString(),apts:[blankJ()],cur:0,via:'amlak'};
  const u=S.users[k]; if(name) u.name=name; if(civil) u.civil=civil; if(['elig','cit','for'].includes(cat)) u.cat=cat;
  history.replaceState(null,'',location.pathname); startSession({type:'investor',id:k});
}catch(e){ console.error(e) } })();

/* ---------- login with Theqa, the national digital identity ---------- */
SC.theqa=()=>{ const t=S.tq||{st:'id'};
  if(t.st==='wait') return shell(`${logoBlock('الدخول عبر ثقة','افتح تطبيق ثقة في جوالك ووافق على طلب الدخول')}
   <div class="card tq-wait"><span class="small muted">تأكد أن الرقم الظاهر في التطبيق</span><b class="tq-num num">${t.n}</b><div class="tq-spin" aria-hidden="true"></div><span class="small muted">بانتظار موافقتك · الرقم المدني <span class="num">${esc(t.civil)}</span></span></div>
   <button class="btn ghost" type="button" data-act="tqcancel">إلغاء</button>`);
  if(t.st==='link') return shell(`${logoBlock('اربط هويتك بحسابك','تم التحقق من هويتك عبر ثقة. اربطها برقم هاتفك المسجّل في المنصة، مرة وحدة بس.')}
   <form class="form" id="fInv" novalidate>
  <div class="field"><label for="ph">رقم الهاتف</label><div class="phone-in"><span class="num">+968</span><input class="input num" id="ph" inputmode="numeric" autocomplete="tel-national" maxlength="8" placeholder="9XXXXXXX"></div><span class="err" id="eph"></span></div>
  <div class="who" id="who" aria-live="polite" hidden></div>
  <button class="btn primary" type="submit" id="invBtn">ربط وإرسال رمز التحقق</button>
 </form>
   <button class="linkbtn" type="button" data-act="tqcancel">إلغاء</button>`);
  return shell(`${logoBlock('دخول الأفراد عبر ثقة','اكتب رقمك المدني، ويوصلك طلب دخول على تطبيق ثقة')}
   <div class="form"><div class="field"><label for="tqc">الرقم المدني</label><input class="input num" id="tqc" inputmode="numeric" maxlength="9" placeholder="الرقم المدني" value="${esc(t.civil||'')}"><span class="err" id="etq"></span></div>
   <button class="btn primary" type="button" data-act="tqgo">متابعة</button></div>
   <button class="linkbtn" type="button" data-go="login">${ic('back',16)} الدخول برقم الهاتف</button>`); };
A.tqstart=()=>{ S.tq={st:'id'}; go('theqa') };
A.tqcancel=()=>{ S.tq=null; S.tqLink=null; S.hist=[]; S.screen='login'; save(); render(true) };
A.tqgo=()=>{ const c=digits((document.getElementById('tqc')||{}).value||''); if(!/^\d{6,9}$/.test(c)) return err('etq','اكتب الرقم المدني كما في البطاقة الشخصية');
  S.tq={st:'wait',civil:c,n:String(10+Math.floor(Math.random()*90)),at:Date.now()}; save(); render(true);
  clearTimeout(window._tqT); window._tqT=setTimeout(()=>{ const t=S.tq; if(!t||t.st!=='wait'||S.screen!=='theqa') return;
    const hit=Object.entries(S.users||{}).find(([k,u])=>digits(u.civil||'')===t.civil&&!u.demo);
    if(hit) return startSession({type:'investor',id:hit[0]});
    S.tq={st:'link',civil:t.civil}; S.tqLink=t.civil; save(); render(true) },4200) };

function bindAuth(){
  const f1=document.getElementById('fInv'); if(f1) f1.onsubmit=e=>{e.preventDefault(); const d=digits(document.getElementById('ph').value);
    if(!/^[279]\d{7}$/.test(d)) return err('eph','أدخل رقم هاتف عُماني من 8 أرقام يبدأ بـ 9 أو 7 أو 2');
    sendOTP({type:'investor',d,phoneFmt:fmtPhone(d)}); S.screen='otp'; save(); render(true); };
  const ph=document.getElementById('ph'); if(ph){ ph.oninput=()=>{ph.value=digits(ph.value).slice(0,8);err('eph');showWho(ph.value)}; showWho(ph.value) }
  const f2=document.getElementById('fOtp'); if(f2){ const o=document.getElementById('otp'); o.oninput=()=>{o.value=digits(o.value).slice(0,4);err('eotp'); if(o.value.length===4) f2.requestSubmit()}; setTimeout(()=>o.focus(),50);
    f2.onsubmit=e=>{e.preventDefault(); const p=S.pending; if(!p) return;
      if(Date.now()-p.at>5*60e3) return err('eotp','انتهت صلاحية الرمز. اضغط «إعادة إرسال الرمز».');
      if(o.value!==p.code) return err('eotp','الرمز غير صحيح. تأكد من الرسالة وحاول مرة أخرى.');
      if(p.type==='developer') return startSession({type:'developer',id:p.cr,name:DEVS[p.cr].name});
      const k=keyOf(p.d); if(S.users[k]){ if(DIRECTORY[p.d]) S.users[k].name=DIRECTORY[p.d]; return startSession({type:'investor',id:k}); }
      if(DIRECTORY[p.d]){ S.users[k]={name:DIRECTORY[p.d],phone:p.phoneFmt,civil:'',created:new Date().toISOString(),apts:[blankJ()],cur:0}; notify(['gov'],'مستثمر جديد',`${DIRECTORY[p.d]} · ${p.phoneFmt}`); return startSession({type:'investor',id:k}); }
      S.screen='register'; save(); render(true); }; }
  const f3=document.getElementById('fReg'); if(f3) f3.onsubmit=e=>{e.preventDefault(); const n=document.getElementById('rn').value.trim().replace(/\s+/g,' ');
    if(n.split(' ').length<2) return err('ern','اكتب الاسم الأول واسم العائلة على الأقل');
    if(!document.getElementById('rt').checked) return err('ert','الموافقة على الشروط مطلوبة');
    const p=S.pending,k=keyOf(p.d); S.users[k]={name:n,phone:p.phoneFmt,civil:digits(document.getElementById('rc').value),created:new Date().toISOString(),apts:[blankJ()],cur:0};
    notify(['gov'],'مستثمر جديد',`${n} · ${p.phoneFmt}`); startSession({type:'investor',id:k}); };
  const f4=document.getElementById('fDev'); if(f4) f4.onsubmit=e=>{e.preventDefault(); const cr=digits(document.getElementById('cr').value), d=digits(document.getElementById('dph').value); let bad=false;
    if(!/^\d{5,10}$/.test(cr)){err('ecr','أدخل رقم السجل التجاري');bad=true} else { err('ecr'); if(!DEVS[cr]){ DEVS[cr]={name:'المطوّر · '+cr}; S.devs=S.devs||{}; S.devs[cr]=DEVS[cr]; save() } }
    if(!/^[279]\d{7}$/.test(d)){err('edph','أدخل رقم هاتف من 8 أرقام');bad=true} else err('edph');
    if(bad) return; sendOTP({type:'developer',cr,d,phoneFmt:fmtPhone(d)}); S.screen='otp'; save(); render(true); };
  const f5=document.getElementById('fGov'); if(f5) f5.onsubmit=e=>{e.preventDefault(); const u=document.getElementById('gu').value.trim().toLowerCase(), pw=document.getElementById('gp').value, s=STAFF[u];
    if(!s||s.pw!==pw) return err('egp','البريد الإلكتروني أو كلمة المرور غير صحيحة');
    startSession({type:'gov',id:u,name:s.name}); };
}
const _after=window.afterRender; window.afterRender=function(){ bindAuth(); if(_after) _after(); };

/* ---------- investor: home greeting + profile ---------- */
const _home=SC['inv-home'];
SC['inv-home']=()=>{const o=_home(); const u=me(); if(u) o.body=o.body.replace('<div class="label">أهلاً بك</div>','<div class="between"><div class="label">أهلاً بك</div><button class="linkbtn" data-act="logout">'+ic('back',14)+' تسجيل الخروج</button></div>'); return o};
SC.profile=()=>{const s=S.session; if(!s) return SC.login();
 let who,sub,icn;
 if(s.type==='investor'){const u=me(); who=u.name; sub=`<span class="num">${u.phone}</span>${u.civil?` · الرقم المدني <span class="num">${u.civil}</span>`:''}`; icn='user'}
 else if(s.type==='developer'){who=s.name; sub=`سجل تجاري <span class="num">${s.id}</span>`; icn='bldg'}
 else {const st=STAFF[s.id]; who=st.name; sub=`${st.dept} · <span class="num">${s.id}</span>`; icn='gov'}
 return {title:'حسابي',body:`<div class="card" style="align-items:center;text-align:center"><span style="width:64px;height:64px;border-radius:20px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent)">${ic(icn,30)}</span><b style="font-size:16px">${esc(who)}</b><span class="muted small">${sub}</span>${chip(ROLE[s.type][0],'c-info')}</div>
 <button class="btn primary" data-act="logout">${ic('back',18)} تسجيل الخروج</button>
 ${s.type==='investor'?`<div class="card"><h2>أدوات العرض</h2>
  <button class="btn ghost sm" data-act="payoff" ${S.mandate&&remaining()>0?'':'disabled'}>خصم كل الأقساط المتبقية</button>
  </div>`:''}
 <div class="card"><h2>بيانات العرض</h2><span class="small muted">عدد المستثمرين: <span class="num">${Object.keys(S.users).length}</span></span>
  <button class="btn ghost sm" data-act="wipe">${ic('reset',16)} حذف كل الحسابات والبدء من جديد</button></div>
 <div class="demo-note">نموذج أولي · بيانات تجريبية · الربط مع البنك المركزي محاكاة عبر API</div>`};
};

/* ---------- helpers over all investors ---------- */
const buyers=()=>{const r=[]; Object.entries(S.users).forEach(([k,u])=>(u.apts||(u.j?[u.j]:[])).forEach((a,i)=>{ if(a.reserved) r.push([k+'#'+i,u]) })); return r};
const snap=k=>withUser(k,()=>({k,uk:k.split('#')[0],n:(S.users[k.split('#')[0]].apts||[]).filter(a=>a.reserved).length,name:S.users[k.split('#')[0]].name,phone:S.users[k.split('#')[0]].phone,unit:S.unit,finish:S.finish,signed:S.signed,contractOk:S.contractOk,downPaid:S.downPaid,mandate:S.mandate,months:S.months,own:S.own,deed:S.deed,plan:S.plan,due:S.due,late:S.late,
  price:price(),paid:paid(),rem:remaining(),cno:contractNo(),mno:mandateNo(),left:leftMonths(),total:S.mandate?totalMonths():0,next:debitMonth(S.months),txns:S.txns.slice(),api:S.lastApi,b:bOf()}));
const stateLine=x=>!x.signed?'حجز · بانتظار توقيع العقد':!x.downPaid?'عقد موقّع · بانتظار الدفعة الأولى':!x.mandate?'الدفعة الأولى مستلمة · بانتظار تفعيل الخصم':x.rem>0?(x.due?`قسط مستحق ${N(x.due.amt)} ر.ع${x.late?' · متأخر':''}`:`${x.plan?METHODS[x.plan.method].short+' · '+N(x.plan.amt)+' ر.ع':'خطة سداد'} نشطة`):x.own===2?'مسجّلة باسم المالك':'مدفوعة بالكامل';

/* ---------- developer ---------- */
SC['dev-home']=()=>{const mine=myB(); const list=buyers().map(([k])=>snap(k)).filter(x=>mine.includes(x.b)); const recv=(S.session.id==='1234567'?1186400:S.session.id==='2345678'?642300:918700)+list.reduce((a,x)=>a+x.paid,0);
 return {brand:true,body:`<div class="between"><div><div class="label">لوحة المطوّر</div><div style="font-family:var(--f-display);font-size:20px;font-weight:600">${esc(S.session.name)}</div><div class="muted small">${Object.values(PROJECTS).filter(p=>p.cr===S.session.id).map(p=>p.name).join(' · ')}</div></div><button class="linkbtn" data-act="logout">${ic('back',14)} خروج</button></div>
 <div class="hero"><div class="label">إجمالي المستلم مباشرة من المشترين</div><div class="big">${fmt(recv)}</div><div class="small" style="opacity:.8">تصل الدفعات إلى حسابك ${DEV_ACC} عبر البنك المركزي</div>
  <div class="between small"><span style="opacity:.8">خصومات شهرية نشطة</span><span class="num">${23+list.filter(x=>x.mandate&&x.rem>0).length}</span></div></div>
 <div class="grid3">${mine.map(k=>`<button class="fact tile" style="padding:10px 12px;gap:2px" data-go="dev-units" data-p="${k}"><span class="label">${BLDG[k].name}</span><b class="num">${countSt(k,'sold')+countSt(k,'res')+countSt(k,'mine')}/20</b><span class="label">محجوزة أو مباعة</span></button>`).join('')}</div>
 <div class="sec">المشترون عبر المنصة</div><div class="card">${list.length?`<div class="list">${list.map(x=>`<div class="li"><span class="ib c-info">${ic('user',18)}</span><div class="grow"><b>الشقة ${uNo(x.unit)} · ${esc(x.name)}</b>${list.filter(y=>y.uk===x.uk).length>1?` ${chip('عميل · '+list.filter(y=>y.uk===x.uk).length+' شقق','c-gold')}`:''}<div class="muted small">${PROJECTS[BLDG[x.b].p].name}</div><div class="muted small">${x.finish==='furn'?'مفروشة':'غير مفروشة'} · ${stateLine(x)}</div>${bar(Math.round(x.paid/x.price*100))}</div><div class="end"><b>${fmt(x.paid)}</b><div class="muted small">من ${fmt(x.price)}</div></div></div>`).join('')}</div>`:'<span class="muted small">لا يوجد مشترون عبر المنصة بعد.</span>'}</div>
 <div class="sec">مشترون سابقون (أمثلة)</div><div class="card"><div class="list">
  <div class="li"><span class="ib c-gray">${ic('user',18)}</span><div class="grow"><b>الشقة B-12</b><div class="muted small">خصم شهري 500 ر.ع نشط</div></div><div class="end"><b>${fmt(14500)}</b></div></div>
  <div class="li"><span class="ib c-gray">${ic('user',18)}</span><div class="grow"><b>الشقة C-3</b><div class="muted small">الدفعة الأولى مستلمة</div></div><div class="end"><b>${fmt(9400)}</b></div></div></div></div>`};
};

/* ---------- ministry ---------- */
SC['gov-home']=()=>{const list=buyers().map(([k])=>snap(k)); const st=STAFF[S.session.id];
 const pend=[]; list.forEach(x=>{ if(x.signed&&!x.contractOk) pend.push(['approveContract',x,`تسجيل العقد ${x.cno}`,'doc']); if(x.own===1) pend.push(['register',x,`تسجيل ملكية الشقة ${uNo(x.unit)}`,'deed']); });
 const active=list.filter(x=>x.mandate&&x.rem>0);
 const tot=list.reduce((a,x)=>a+x.price,0), pd=list.reduce((a,x)=>a+x.paid,0);
 return {brand:true,body:`<div class="between"><div><div class="label">${esc(st.dept)}</div><div style="font-family:var(--f-display);font-size:18px;font-weight:600">${esc(st.name)}</div></div><button class="linkbtn" data-act="logout">${ic('back',14)} خروج</button></div>
 <div class="hero"><div class="label">ملخص العقود</div>
  <div class="grid3"><div><div class="label">العقود</div><b class="num">${list.filter(x=>x.signed).length}</b></div><div><div class="label">المسدد</div><b>${fmt(pd)}</b></div><div><div class="label">المتبقي</div><b>${fmt(tot-pd)}</b></div></div>
  <div class="between small"><span class="live" style="color:var(--on-brand)">الربط مع البنك المركزي (API)</span><span><span class="num">${active.length}</span> خصم نشط</span></div>
</div>
 <div class="sec">بانتظار قرارك</div><div class="card">${pend.length?`<div class="list">${pend.map(([a,x,t,i])=>`<div class="li"><span class="ib c-gold">${ic(i,18)}</span><div class="grow"><b>${t}</b><div class="muted small">${esc(x.name)}</div></div><button class="btn green sm" style="width:auto" data-act="${a}" data-ph="${x.k}">اعتماد</button></div>`).join('')}</div>`:'<span class="muted small">لا توجد طلبات حالياً.</span>'}</div>
 <div class="sec">سجل العقود <a data-go="gov-ledger">عرض الكل</a></div>
 <div class="card">${list.length?`<div class="list">${list.slice(0,5).map(x=>`<button class="li rowbtn" data-go="gov-contract" data-p="${x.k}"><span class="ib c-info">${ic('doc',18)}</span><div class="grow"><b>${esc(x.name)} · الشقة ${uNo(x.unit)}</b><div class="muted small">${stateLine(x)}</div>${bar(Math.round(x.paid/x.price*100))}</div><div class="end"><b>${fmt(x.rem)}</b><div class="muted small">متبقٍ</div></div></button>`).join('')}</div>`:'<span class="muted small">لا توجد عقود بعد.</span>'}</div>
 <div class="sec">المشاريع المرخّصة</div>${Object.values(PROJECTS).map(p=>`<div class="card"><div class="between"><b>${p.name}</b>${chip(p.loc.split('،')[0],'c-gray')}</div><div class="muted small">${p.dev} · ترخيص <span class="num">${p.permit}</span></div>
  ${p.b.map(k=>`<div class="stack" style="gap:4px"><div class="between small"><span>${BLDG[k].name} · محجوزة أو مباعة <span class="num">${countSt(k,'sold')+countSt(k,'res')+countSt(k,'mine')}/20</span></span><span class="num muted">${S.done[k]}%</span></div>${bar(S.done[k])}</div>`).join('')}</div>`).join('')}`};
};
SC['gov-contract']=()=>SC['gov-ledger'](true);
SC['gov-ledger']=(detail)=>{const k=detail===true?S.param:null;
 if(!k||!S.users[String(k).split('#')[0]]){const list=buyers().map(([k])=>snap(k));
  return {title:'سجل العقود والأقساط',body:list.length?`<div class="card"><div class="list">${list.map(x=>`<button class="li rowbtn" data-go="gov-contract" data-p="${x.k}"><span class="ib c-info">${ic('doc',18)}</span><div class="grow"><b>${esc(x.name)} · الشقة ${uNo(x.unit)}</b><div class="muted small num">${x.cno}</div><div class="muted small">${stateLine(x)}</div></div><div class="end"><b>${fmt(x.paid)}</b><div class="muted small">من ${fmt(x.price)}</div></div></button>`).join('')}</div></div>`:empty('doc','لا توجد عقود بعد','تظهر العقود هنا بعد حجز المستثمرين.')}}
 const x=snap(k);
 return {title:`العقد ${x.cno}`,body:`<div class="card"><div class="between"><div><b>${esc(x.name)}</b><div class="muted small num">${x.phone}</div></div>${x.contractOk?chip('مسجّل','c-green'):x.signed?chip('قيد التسجيل','c-gold'):chip('غير موقّع','c-gray')}</div>
  <div class="muted small">الشقة ${uNo(x.unit)} · ${BLDG[x.b].name} · ${PROJECTS[BLDG[x.b].p].name} · ${x.finish==='furn'?'مفروشة':'غير مفروشة'}</div>
  <div class="grid3"><div class="fact"><span class="label">الثمن</span><b>${fmt(x.price)}</b></div><div class="fact"><span class="label">المدفوع</span><b>${fmt(x.paid)}</b></div><div class="fact"><span class="label">المتبقي</span><b>${fmt(x.rem)}</b></div></div>
  <div class="between small"><span class="muted">طريقة السداد</span><span>${x.plan?`${METHODS[x.plan.method].short} · ${N(x.plan.amt)} ر.ع${x.plan.every>1?` كل ${x.plan.every} أشهر`:' شهرياً'}${x.plan.emp?` · ${esc(x.plan.emp)}`:''}`:'لم تُحدَّد'}</span></div>
  ${x.mandate?`<div class="between small"><span class="muted">الأقساط</span><span><span class="num">${x.months}</span> مدفوعة · <span class="num">${x.left}</span> متبقية</span></div>`:''}
  ${x.signed&&!x.contractOk?`<button class="btn green sm" data-act="approveContract" data-ph="${x.k}">اعتماد وتسجيل العقد</button>`:''}</div>
 <div class="sec">الدفعات المبلّغة من البنك المركزي</div><div class="card">${x.txns.length?`<div class="list">${x.txns.slice().reverse().slice(0,15).map(t=>`<div class="li"><span class="ib c-green">${ic('check',18)}</span><div class="grow"><b>${t.kind==='down'?'الدفعة الأولى للمطوّر':txLabel(t)}</b><div class="muted small">المتبقي بعدها: ${fmt(t.after)}</div></div><div class="end"><b>${fmt(t.amt)}</b><div class="muted small num">${t.id}</div></div></div>`).join('')}</div>`:'<span class="muted small">لا توجد دفعات.</span>'}</div>
 <details class="card api"><summary>${ic('api',18)} الربط التقني مع البنك المركزي (API)</summary><div class="muted small">آخر طلب واستجابة لهذا العقد. لا يحتاج البنك المركزي حساباً في المنصة، الربط آلي بين الأنظمة.</div><div class="mono">${esc(x.api?JSON.stringify(x.api,null,2):'// لا توجد عمليات بعد')}</div></details>`};
};
SC['gov-own']=()=>{const list=buyers().map(([k])=>snap(k)).filter(x=>x.own>=1);
 return {title:'تسجيل الملكية',body:list.length?list.map(x=>`<div class="card"><div class="between"><b>الشقة ${uNo(x.unit)} · ${esc(x.name)}</b><div class="muted small">${PROJECTS[BLDG[x.b].p].name}</div>${x.own===2?chip('مسجّلة','c-green'):chip('قيد المراجعة','c-gold')}</div>
  <div class="list">${[['سداد كامل الثمن (تأكيد البنك المركزي)',x.rem===0],['اكتمال بناء '+BLDG[x.b].name,S.done[x.b]>=100],['عقد مسجّل',x.contractOk||x.own===2]].map(c=>`<div class="li"><span class="ib ${c[1]?'c-green':'c-gold'}">${ic('check',18)}</span><div class="grow">${c[0]}</div></div>`).join('')}</div>
  ${x.own===2?`<div class="between small"><span class="muted">رقم السند</span><span class="num">${x.deed}</span></div>`:`<button class="btn green" data-act="register" data-ph="${x.k}">${ic('deed',18)} اعتماد وتسجيل الملكية</button>`}</div>`).join(''):empty('deed','لا توجد طلبات','يظهر الطلب بعد سداد المستثمر كامل الثمن واكتمال البناء.')};
};

/* ---------- actions ---------- */
const _reserve=A.reserve, _reg=A.register;
Object.assign(A,{
  logout(){ logout() },
  quick(el){ const d=el.dataset.d; sendOTP({type:'investor',d,phoneFmt:fmtPhone(d)}); S.screen='otp'; save(); render(true) },
  resend(){ const p=S.pending; if(!p) return; sendOTP(p); const sb=document.querySelector('.otp-show b'); if(sb) sb.textContent=p.code; toast('أُرسل رمز جديد') },
  wipe(){ stopAuto(); try{localStorage.removeItem(KEY)}catch(e){} S=fresh(); S.v3=true; wire(); applySession(); S.screen='login'; render(true) },
  reset(){ A.wipe() },
  switch(){ logout('gov-login') },
  approveContract(el){ withUser(el.dataset.ph,()=>{S.contractOk=true; sendWA(`✅ ${H()}\n\nسجّلت وزارة الإسكان والتخطيط العمراني عقدك ${contractNo()}.`)}); save(); toast('تم تسجيل العقد'); render() },
  register(el){ const k=el.dataset.ph; withUser(k,()=>{S.contractOk=true; S.own=2; S.deed='OM-MCT-2026-'+String(Date.now()).slice(-6); S.deedDate=today(); sendWA(WA.owned())}); save(); toast('تم تسجيل الملكية'); render() },
  cycle(){ let n=0; buyers().forEach(([k])=>withUser(k,()=>{ if(debitOnce()) n++ })); save(); render(); toast(`نُفّذ ${n} خصم شهري عبر البنك المركزي`) }
});
})();
