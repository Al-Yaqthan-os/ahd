window.__q0=location.search;
document.documentElement.dir='rtl';document.documentElement.lang='ar';
/* ---------- icons ---------- */
const I={
home:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
bldg:'<rect x="4" y="3" width="10" height="18" rx="1"/><path d="M14 9h6v12h-6"/><path d="M7 7h1M10 7h1M7 11h1M10 11h1M7 15h1M10 15h1"/>',
wallet:'<rect x="3" y="6" width="18" height="14" rx="2"/><path d="M3 10h18"/><circle cx="16.5" cy="15" r="1.2"/>',
crane:'<path d="M5 21V4h14"/><path d="M5 4l4 3"/><path d="M16 4v6"/><rect x="14" y="10" width="4" height="3"/><path d="M2 21h7"/>',
bell:'<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
check:'<path d="M5 12l5 5 9-10"/>',
shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M8.5 12l2.5 2.5 4.5-5"/>',
bank:'<path d="M3 9l9-5 9 5"/><path d="M5 10v8M9.5 10v8M14.5 10v8M19 10v8"/><path d="M3 20h18"/>',
doc:'<path d="M7 3h7l5 5v13H7z"/><path d="M14 3v5h5"/><path d="M10 13h6M10 17h6"/>',
gov:'<path d="M4 20h16"/><path d="M6 20V11M18 20V11"/><path d="M4 11h16"/><path d="M12 4l8 5H4z"/><path d="M10 20v-5h4v5"/>',
back:'<path d="M9 6l6 6-6 6"/>', next:'<path d="M15 6l-6 6 6 6"/>', arrow:'<path d="M19 12H5M11 6l-6 6 6 6"/>',
plus:'<path d="M12 5v14M5 12h14"/>', upload:'<path d="M12 16V4M7 9l5-5 5 5"/><path d="M4 20h16"/>',
swap:'<path d="M7 7h13l-3-3M17 17H4l3 3"/>', pin:'<path d="M12 21s-7-6-7-11a7 7 0 0114 0c0 5-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
deed:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h5"/><circle cx="15" cy="16" r="2"/>',
lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
api:'<path d="M8 6l-5 6 5 6M16 6l5 6-5 6"/><path d="M13 4l-2 16"/>',
reset:'<path d="M4 4v6h6"/><path d="M4 10a8 8 0 112 6"/>',
cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
play:'<path d="M7 5l12 7-12 7z"/>', pause:'<path d="M8 5v14M16 5v14"/>', fast:'<path d="M4 6l8 6-8 6zM12 6l8 6-8 6z"/>',
wa:'<path d="M21 12a8.5 8.5 0 01-12.6 7.4L4 20.5l1.2-4.2A8.5 8.5 0 1121 12z"/><path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1c-1-.4-1.6-1-2-2l1-1-1-2z"/>',
repeat:'<path d="M17 2l4 4-4 4"/><path d="M3 11V9a3 3 0 013-3h15"/><path d="M7 22l-4-4 4-4"/><path d="M21 13v2a3 3 0 01-3 3H3"/>'
};
const ic=(n,s=20)=>`<svg class="ic" width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${I[n]}</svg>`;

/* ---------- helpers ---------- */
const uname=()=>{const u=S&&S.users&&S.users[S.as];return u?u.name:'المستثمر'};
const N=n=>Math.round(n).toLocaleString('en-US');
const fmt=n=>`<span class="num">${N(n)}</span> ر.ع`;
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const AR_M=['يناير','فبراير','مارس','أبريل','مايو','يونيو','يوليو','أغسطس','سبتمبر','أكتوبر','نوفمبر','ديسمبر'];
const today=()=>{const d=new Date();return `${d.getDate()} ${AR_M[d.getMonth()]} ${d.getFullYear()}`};
const debitMonth=i=>{const m=11+i*PER();return `${AR_M[m%12]} ${2026+Math.floor(m/12)}`}; // first debit: Dec 2026
const MONTHLY=500;
const IA=()=>(S.plan&&S.plan.amt)||MONTHLY, PER=()=>(S.plan&&S.plan.every)||1;
const WA_TO='96899698666', WA_KEY='7942023';
const PROJECT='مشروع واحة الخوير السكني', DEV='المطوّر أ', DEV_ACC='OM12 •••• •••• 7710';
const INV_ACC='OM58 •••• •••• 4021';

/* ---------- buildings & units ---------- */
const PROJECTS={
 khw:{name:'مشروع واحة الخوير السكني',loc:'الخوير، مسقط',area:'مسقط',dev:'المطوّر أ',cr:'1234567',b:['A'],k:1,hand:'الربع الرابع 2027',permit:'MHUP-OP-2025-1187',x:86,y:46},
 khd:{name:'مجمع روابي الخوض',loc:'الخوض، السيب',area:'السيب',dev:'المطوّر ب',cr:'2345678',b:['D','E','F'],k:.86,hand:'الربع الثاني 2028',permit:'MHUP-OP-2026-0219',x:64,y:62},
 shc:{name:'أبراج مدينة السلطان هيثم',loc:'مدينة السلطان هيثم، السيب',area:'السيب',dev:'المطوّر ت',cr:'3456789',b:['G','H','I'],k:1.12,hand:'الربع الأول 2028',permit:'MHUP-OP-2026-0342',x:46,y:48},
 mwl:{name:'مساكن الموالح الذكية',loc:'الموالح، السيب',area:'السيب',dev:'المطوّر أ',cr:'1234567',b:['J','K','L'],k:.93,hand:'جاهز للتسليم 2026',permit:'MHUP-OP-2024-0877',x:72,y:40},
 brk:{name:'شرفات بركاء',loc:'بركاء، جنوب الباطنة',area:'بركاء',dev:'المطوّر ب',cr:'2345678',b:['M','N','O'],k:.78,hand:'الربع الثالث 2029',permit:'MHUP-OP-2026-0519',x:16,y:36},
 azb:{name:'مرتفعات العذيبة',loc:'العذيبة، بوشر',area:'مسقط',dev:'المطوّر ث',cr:'4567890',b:['P','Q'],k:1.05,hand:'الربع الثالث 2028',permit:'MHUP-OP-2026-0611',x:60,y:50},
 amr:{name:'واحة العامرات',loc:'العامرات، مسقط',area:'مسقط',dev:'المطوّر ج',cr:'5678901',b:['R'],k:.82,hand:'الربع الأول 2028',permit:'MHUP-OP-2026-0702',x:70,y:60},
 jqm:{name:'جمان القرم',loc:'القرم، مسقط',area:'مسقط',dev:'المطوّر أ',cr:'1234567',b:['S','T'],k:1.18,hand:'الربع الثاني 2028',permit:'MHUP-OP-2026-0811',x:80,y:52,desc:'فلل ومساكن حديثة مصممة وفق معايير البناء والاستدامة في سلطنة عُمان.'},
 mrb:{name:'مرافئ بركاء',loc:'بركاء، جنوب الباطنة',area:'بركاء',dev:'المطوّر أ',cr:'1234567',b:['U','V'],k:.9,hand:'الربع الرابع 2028',permit:'MHUP-OP-2026-0846',x:20,y:42,desc:'مشروع تطوير متعدد الاستخدامات يجمع الوحدات التجارية والسكنية بإطلالة ساحلية.'},
 rbb:{name:'رُبى بوشر',loc:'بوشر، مسقط',area:'مسقط',dev:'المطوّر ب',cr:'2345678',b:['W','X'],k:1.08,hand:'الربع الأول 2029',permit:'MHUP-OP-2026-0873',x:66,y:54,desc:'مجمع سكني متكامل مع مرافق خدمية ومساحات خضراء.'},
 mdk:{name:'مدى الخوض',loc:'الخوض، مسقط',area:'السيب',dev:'المطوّر ت',cr:'3456789',b:['Y'],k:.95,hand:'الربع الرابع 2028',permit:'MHUP-OP-2026-0902',x:58,y:58,esc:'01616141997004',desc:'مشروع سكني وتجاري في الخوض بمحافظة مسقط: 54 شقة سكنية موزعة على 9 طوابق بواقع 6 شقق في كل طابق، و6 محلات تجارية في الطابق الأرضي. شقق بتصميم عصري ومساحات متنوعة وشرفات أنيقة. المرافق: مسبح، صالة رياضية، ملعب بادل، جلسات على السطح، حديقة للشواء، ومواقف خارجية. قريب من جامع السلطان قابوس ولولو البندر وبرج الصحوة، وسهل الوصول إلى مطار مسقط الدولي.'}
};
const BLDG={};Object.entries(PROJECTS).forEach(([p,o])=>o.b.forEach((l,i)=>BLDG[l]={name:'المبنى '+'ABCDEFGH'[i],sub:'5 طوابق · 20 شقة',p,k:o.k}));
const projOf=id=>PROJECTS[BLDG[String(id||'A').split('-')[0]].p];
const pidOf=l=>BLDG[l].p;
const bL=l=>BLDG[l]?(BLDG[l].letter||"ABCDEFGH"[PROJECTS[BLDG[l].p].b.indexOf(l)]):l;
const uNo=id=>{if(!id)return "";const [b,n]=String(id).split("-");const f=Math.ceil(+n/4),k=((+n-1)%4)+1;return bL(b)+"-"+f+String(k).padStart(2,"0")};
function myB(){const s=S.session; if(s&&s.type==='developer') return Object.values(PROJECTS).filter(p=>p.cr===s.id).flatMap(p=>p.b); return Object.keys(BLDG)}
const TYPE={1:[38500,165,'3 غرف نوم',3],2:[30000,128,'غرفتا نوم',2],3:[30000,128,'غرفتا نوم',2],4:[22500,85,'غرفة نوم واحدة',1]};
const typeOf=n=>TYPE[((n-1)%4)+1];
const FURN={1:3200,2:4500,3:6200};
const priceOf=(id,f)=>{const v=_priceBase(id,f), k=window.catK?catK():1; return k===1?v:Math.round(v*k/100)*100};
const _priceBase=window._priceBase=(id,f)=>{const [b,n]=id.split('-');const o=S&&S.inv&&S.inv[id];return (o&&o.p?o.p:Math.round(typeOf(+n)[0]*(BLDG[b]?BLDG[b].k:1)*((S&&S.bm&&S.bm[b])||1)/100)*100)+(f==='furn'?FURN[typeOf(+n)[3]]:0)};
const downOf=p=>Math.round(p/3/100)*100;
function baseSt(b,n){
  if(b==='A'&&n===7) return 'avail';
  const seed=b.charCodeAt(0)%7+2; const k=(n*7+seed*3)%10;
  return k<4?'sold':k<6?'res':'avail';
}

/* ---------- state ---------- */
const KEY='daman-v2';
const fresh=()=>({screen:'splash',role:null,hist:[],param:null,bldg:'A',
  unit:null,reserved:false,signed:false,contractOk:false,downPaid:false,mandate:false,months:0,txns:[],
  done:{A:62,B:48,C:21,D:35,E:30,F:12,G:74,H:66,I:58,J:96,K:92,L:100,M:8,N:5,O:0,P:44,Q:27,R:58,S:38,T:22,U:31,V:15,W:26,X:9,Y:34},own:0,deed:null,deedDate:null,auto:false,lastApi:null,
  wa:[],waSeen:0,
  notifs:[{to:['gov'],t:'شكوى: طلب جدول التسليم',b:'مشترٍ في المبنى C يطلب الجدول الزمني للتسليم (بيانات تجريبية).',d:'أمس',r:{}},
          {to:['developer'],t:'اعتماد تحديث البناء',b:'اعتمدت الوزارة تقرير إنجاز المبنى A لشهر أكتوبر.',d:'1 نوفمبر',r:{}}]});
let S; try{S=JSON.parse(localStorage.getItem(KEY))||fresh()}catch(e){S=fresh()}
try{const f0=fresh().done; S.done=S.done||{}; for(const k in f0) if(S.done[k]==null) S.done[k]=f0[k]}catch(e){}
S.auto=false;
if(!S.role&&!['login','role'].includes(S.screen)) S.screen='splash';
if(S.screen!=='splash'&&S.role) {}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){}; if(window.dbKick) dbKick()};
const notify=(to,t,b)=>S.notifs.unshift({to,t,b,d:'الآن',r:{}});
const price=()=>S.unit?(S.lockP?S.lockP+priceOf(S.unit,S.finish)-priceOf(S.unit,'bare'):priceOf(S.unit,S.finish))+(S.extras||0):0;
const down=()=>downOf(price());
const paid=()=>S.txns.reduce((a,t)=>a+t.amt,0);
const remaining=()=>Math.max(0,price()-paid());
const totalMonths=()=>Math.ceil((price()-down())/IA());
const leftMonths=()=>Math.ceil(remaining()/IA());
const contractNo=()=>S.unit?'CNT-2026-'+S.unit.replace('-',''):'';
const mandateNo=()=>S.unit?'DD-CBO-'+S.unit.replace('-','')+'-26':'';
const unitSt=(b,n)=>{const id=`${b}-${n}`; if(S.unit===id&&S.reserved) return 'mine'; for(const [k,u] of Object.entries(S.users||{})) for(const a of (u.apts||(u.j?[u.j]:[]))) if(a.unit===id&&a.reserved) return k===S.as?'mine':a.downPaid?'sold':'res'; return baseSt(b,n)};
const ST={avail:['متاحة','c-green','u-avail'],res:['محجوزة','c-gold','u-res'],sold:['مباعة','c-red','u-sold'],mine:['شقتي','c-info','u-mine']};
const countSt=(b,s)=>{let c=0;for(let i=1;i<=20;i++) if(unitSt(b,i)===s) c++; return c};
const bOf=()=>S.unit?S.unit.split('-')[0]:'A';
const rid=p=>p+String(Date.now()).slice(-6)+Math.random().toString(36).slice(2,5).toUpperCase();

function u7Status(){
  if(S.own===2) return ['مسجّلة باسمك','c-green'];
  if(S.own===1) return ['بانتظار تسجيل الملكية','c-gold'];
  if(S.downPaid&&remaining()===0) return ['مدفوعة بالكامل','c-green'];
  if(S.mandate) return [S.due?'قسط مستحق':'خطة سداد نشطة',S.due?'c-gold':'c-info'];
  if(S.downPaid) return ['الدفعة الأولى مدفوعة','c-info'];
  if(S.signed) return ['عقد موقّع','c-gold'];
  if(S.reserved) return ['محجوزة','c-gold'];
  return ['متاحة','c-green'];
}
function nextStep(){
  if(!S.reserved) return ['اختر مشروعك ثم شقتك','projects','عرض المشاريع'];
  if(!S.signed) return ['راجع العقد ووقّعه','agreement','عرض العقد'];
  if(!S.downPaid) return [`ادفع الدفعة الأولى ${N(down())} ر.ع للمطوّر`,'paydown','دفع الدفعة الأولى'];
  if(!S.mandate) return ['اختر طريقة سداد الأقساط: خصم مباشر، استقطاع من الراتب، أو سداد يدوي','mandate','اختيار طريقة السداد'];
  if(S.due) return [`قسط مستحق ${N(S.due.amt)} ر.ع`,'payments','ادفع الآن'];
  if(remaining()>0) return [`${planLabel()} · القسط القادم ${N(Math.min(IA(),remaining()))} ر.ع · 1 ${debitMonth(S.months)}`,'payments','متابعة الأقساط'];
  if(S.done[bOf()]<100) return ['سدّدت كامل الثمن. بانتظار اكتمال البناء','apt-build','تقدّم البناء'];
  return [S.keyGot?'استلمت مفتاح شقتك':'شقتك جاهزة، استلم مفتاحك','key-day','يوم استلام المفتاح'];
}

/* ---------- WhatsApp via API ---------- */
function sendWA(text){
  const m={text,at:Date.now(),st:'try'};S.wa.push(m);save();
  showBanner(text);
  const url='https://api.callmebot.com/whatsapp.php?phone='+WA_TO+'&text='+encodeURIComponent(text)+'&apikey='+WA_KEY;
  try{fetch(url,{mode:'no-cors'}).then(()=>{m.st='sent';save();if(S.screen==='wa')render()}).catch(()=>{m.st='blocked';save();if(S.screen==='wa')render()})}catch(e){m.st='blocked'}
}
const waLink=t=>{const u=S.users&&S.users[S.as];const to=u?'968'+u.phone.replace(/\D/g,'').slice(-8):WA_TO;return `https://wa.me/${to}?text=${encodeURIComponent(t)}`};
let bt;
function showBanner(text){
  const b=document.getElementById('banner');
  b.innerHTML=`<span class="wi">${ic('wa',20)}</span><span style="flex:1;min-width:0"><span class="t"><b>واتساب · البيع على الخارطة</b><span>الآن</span></span><p>${esc(text.replace(/\n+/g,' · '))}</p></span>`;
  b.classList.add('show'); clearTimeout(bt); bt=setTimeout(()=>b.classList.remove('show'),3800);
}
document.getElementById('banner').onclick=()=>{document.getElementById('banner').classList.remove('show'); if(S.role==='investor') go('notifs')};
const H=()=>`البيع على الخارطة\n${projOf(S.unit).name} · الشقة ${uNo(S.unit)}`;
const WA={
  reserve:()=>`🏠 ${H()}\n\nتم حجز الشقة ${uNo(S.unit)} باسم ${uname()}.\nالسعر: ${N(price())} ر.ع\nالخطوة التالية: توقيع العقد.`,
  signed:()=>`📝 ${H()}\n\nتم توقيع عقد الشراء ${contractNo()} بينك وبين ${projOf(S.unit).dev}، وسُجّل لدى وزارة الإسكان والتخطيط العمراني بصفتها الوسيط.`,
  down:t=>`💰 ${H()}\n\nتم تحويل الدفعة الأولى ${N(t.amt)} ر.ع إلى المطوّر مباشرة.\nأكّد البنك المركزي العملية (${t.id})، وسجّلتها وزارة الإسكان.\n\nالمدفوع: ${N(paid())} ر.ع\nالمتبقي: ${N(remaining())} ر.ع`,
  mandate:()=>`🏦 ${H()}\n\nتم تفعيل الخصم الشهري المباشر عبر البنك المركزي:\n${N(MONTHLY)} ر.ع يوم 1 من كل شهر، ابتداءً من ${debitMonth(0)}.\nعدد الأقساط: ${leftMonths()}\nرقم التفويض: ${mandateNo()}`,
  debit:t=>`✅ ${H()}\n\nتم خصم قسط ${t.month} بقيمة ${N(t.amt)} ر.ع من حسابك عبر البنك المركزي وتحويله إلى المطوّر.\nسجّلت وزارة الإسكان الدفعة.\n\nالمدفوع: ${N(paid())} ر.ع\nالمتبقي: ${N(remaining())} ر.ع\nالأقساط المتبقية: ${leftMonths()}`,
  batch:(k,amt)=>`✅ ${H()}\n\nتم خصم ${k} أقساط شهرية بإجمالي ${N(amt)} ر.ع عبر البنك المركزي (حتى ${debitMonth(S.months-1)}).\n\nالمدفوع: ${N(paid())} ر.ع\nالمتبقي: ${N(remaining())} ر.ع\nالأقساط المتبقية: ${leftMonths()}`,
  final:()=>`🎉 ${H()}\n\nاكتمل سداد كامل ثمن الشقة ${N(price())} ر.ع.\nأوقف البنك المركزي الخصم الشهري، وأكدت وزارة الإسكان عدم وجود مستحقات.\nيمكنك الآن طلب تسجيل الملكية.`,
  ownReq:()=>`📄 ${H()}\n\nأُرسل طلب تسجيل ملكية الشقة إلى وزارة الإسكان والتخطيط العمراني.`,
  owned:()=>`🏡 ${H()}\n\nمبروك! سُجّلت ملكية الشقة ${uNo(S.unit)} باسم ${uname()}.\nرقم سند الملكية: ${S.deed}`
};

/* ---------- small components ---------- */
const chip=(t,c)=>`<span class="chip ${c}">${t}</span>`;
const bar=(p,c='')=>`<div class="bar ${c}" role="progressbar" aria-valuenow="${p}" aria-valuemin="0" aria-valuemax="100"><i style="width:${p}%"></i></div>`;
function ring(pct,size=110,label='مدفوع'){
  const r=48,C=2*Math.PI*r;
  return `<svg class="ring" width="${size}" height="${size}" viewBox="0 0 120 120" role="img" aria-label="${pct}% ${label}"><circle class="ring-bg" cx="60" cy="60" r="${r}" fill="none" stroke-width="11"/><circle class="ring-fg" cx="60" cy="60" r="${r}" fill="none" stroke-width="11" stroke-linecap="round" stroke-dasharray="${C}" stroke-dashoffset="${C*(1-pct/100)}" transform="rotate(-90 60 60)"/><text x="60" y="64" text-anchor="middle" font-size="24" font-weight="600">${pct}%</text><text x="60" y="84" text-anchor="middle" font-size="11" opacity=".7">${label}</text></svg>`;
}
const flow=(active)=>`<div class="flow" aria-label="مسار الدفع">
  <div class="n" style="${active===0?'outline:2px solid var(--accent)':''}">${ic('user',18)}<b>المستثمر</b><span class="muted">يدفع</span></div><span class="a">${ic('arrow',16)}</span>
  <div class="n" style="${active===1?'outline:2px solid var(--accent)':''}">${ic('bank',18)}<b>البنك المركزي</b><span class="muted">API</span></div><span class="a">${ic('arrow',16)}</span>
  <div class="n" style="${active===2?'outline:2px solid var(--accent)':''}">${ic('bldg',18)}<b>المطوّر</b><span class="muted">يستلم</span></div></div>
  <div class="row small muted" style="justify-content:center">${ic('gov',16)}<span>وزارة الإسكان وسيط: تسجّل كل دفعة وتحدّث المتبقي</span></div>`;
function art(h=140){
  let b='';[[50,'A',92],[150,'B',110],[250,'C',80]].forEach(([x,l,hh])=>{const y=150-hh-12;
    b+=`<rect x="${x}" y="${y}" width="68" height="${hh+12}" fill="#F7F2EA"/><rect x="${x+60}" y="${y}" width="8" height="${hh+12}" fill="#D8CEBF"/>`;
    for(let r=y+10;r<140;r+=13) for(let c=x+7;c<x+56;c+=11) b+=`<rect x="${c}" y="${r}" width="6" height="7" fill="#7FA3B5" opacity=".55"/>`;
    b+=`<circle cx="${x+34}" cy="${y-12}" r="11" fill="#12402E"/><text x="${x+34}" y="${y-8}" text-anchor="middle" fill="#F3EFE6" font-size="12" font-weight="700" font-family="Tahoma">${l}</text>`;});
  return `<svg class="art" viewBox="0 0 360 ${h+10}" preserveAspectRatio="xMidYMid slice" role="img" aria-label="المباني A وB وC"><defs><linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F7E6CF"/><stop offset="1" stop-color="#F0C58A"/></linearGradient></defs><rect width="360" height="${h+10}" fill="url(#sky)"/><path d="M0 92 L40 70 L70 82 L110 52 L150 78 L190 58 L235 85 L275 60 L320 80 L360 66 L360 150 L0 150Z" fill="#8F7E6E" opacity=".4"/>${b}<rect y="138" width="360" height="12" fill="#B9A58C"/></svg>`;
}

/* ---------- navigation ---------- */
const NAV={
 investor:[['inv-home','الرئيسية','home'],['projects','المشاريع','bldg'],['payments','الدفعات','wallet'],['wa','واتساب','wa'],['profile','حسابي','user']],
 developer:[['dev-home','الرئيسية','home'],['dev-units','الوحدات','bldg'],['dev-progress','البناء','crane'],['notifs','الإشعارات','bell'],['profile','حسابي','user']],
 gov:[['gov-home','الرئيسية','gov'],['gov-ledger','سجل الأقساط','doc'],['gov-own','الملكية','deed'],['notifs','الإشعارات','bell'],['profile','حسابي','user']],
 cbo:[['cbo-home','واجهة API','api'],['cbo-log','العمليات','repeat'],['notifs','الإشعارات','bell'],['profile','حسابي','user']]
};
const ROLE={investor:['المستثمر / المشتري','user'],developer:['المطوّر العقاري','bldg'],gov:['وزارة الإسكان والتخطيط العمراني','gov'],cbo:['البنك المركزي العُماني (API)','bank']};
const isRoot=s=>S.role&&NAV[S.role].some(n=>n[0]===s);
function go(s,param){ if(s===S.screen&&(param??null)===S.param) return; if(isRoot(s)) S.hist=[]; else {S.hist.push([S.screen,S.param]); if(S.hist.length>30) S.hist.shift();} S.screen=s; S.param=param??null; save(); render(true); }
function back(){ const h=S.hist.pop(); if(h){S.screen=h[0];S.param=h[1]} else S.screen=NAV[S.role][0][0]; save(); render(true); }
const unread=()=>S.notifs.filter(n=>n.to.includes(S.role)&&(S.role!=='investor'||n.u===S.as)&&!n.r[S.role]).length;
let tt; function toast(m){const t=document.getElementById('toast'); t.textContent=m; t.classList.add('show'); clearTimeout(tt); tt=setTimeout(()=>t.classList.remove('show'),2600);}

/* ---------- screens ---------- */
const SC={};
SC.splash=()=>({bare:true,body:`<div class="splash gut"><div class="logo">${ic('shield',40)}</div><h1 style="font-size:34px;line-height:1.2">البيع على الخارطة</h1><div class="wordmark" style="letter-spacing:0">خدمة مقترحة ضمن منصة أملاك</div>
 <div style="max-width:30ch;opacity:.85">شراء الشقق على الخارطة بين المستثمر والمطوّر، بوساطة وزارة الإسكان والتخطيط العمراني</div><div class="loader"><i></i></div>
 <div style="position:absolute;bottom:calc(24px + env(safe-area-inset-bottom,0px));font-size:12px;opacity:.7">نموذج أولي · سلطنة عُمان · بيانات تجريبية</div></div>`});

SC.login=()=>({bare:true,body:`<div class="scroll gut" style="justify-content:center;background:var(--surface)">
 <div style="display:flex;flex-direction:column;align-items:center;gap:10px;margin-bottom:8px"><div class="logo" style="width:60px;height:60px;border-radius:18px">${ic('shield',32)}</div>
 <h1 style="font-family:var(--f-display);font-weight:600;font-size:24px;margin:0">تسجيل الدخول</h1><div class="muted small">ادخل بحسابك التجريبي</div></div>
 <form class="form" id="loginForm">
  <div class="field"><label for="cid">الرقم المدني</label><input class="input num" id="cid" inputmode="numeric" value="12345678" style="text-align:right"></div>
  <div class="field"><label for="pw">كلمة المرور</label><input class="input" id="pw" type="password" value="demo-pass"></div>
  <button class="btn primary" type="submit">دخول</button>
  <button class="btn ghost" type="button" data-act="login">${ic('lock',18)} الدخول عبر الهوية الرقمية (محاكاة)</button>
 </form><div class="demo-note">لا تُستخدم بيانات حقيقية.</div></div>`});

SC.role=()=>({bare:true,body:`<div class="scroll gut" style="background:var(--surface)">
 <div style="padding-top:12px"><h1 style="font-family:var(--f-display);font-weight:600;font-size:22px;margin:2px 0 4px">اختر نوع الحساب</h1><div class="muted small">كل طرف يرى ما تسمح به صلاحياته.</div></div>
 ${[['investor','يختار الشقة، يدفع الدفعة الأولى للمطوّر، ويتابع الخصم الشهري ورسائل واتساب.','var(--info-soft)','var(--info)'],
    ['developer','يستلم الدفعات مباشرة، يدير الوحدات في المباني A وB وC، ويحدّث البناء.','var(--gold-soft)','var(--gold)'],
    ['gov','الوسيط: يسجّل العقود وكل دفعة، يتابع المتبقي، ويعتمد تسجيل الملكية.','var(--green-soft)','var(--green)'],
    ['cbo','ينفّذ الخصم الشهري ويؤكد العمليات عبر واجهة API ويرسل الإشعارات.','var(--accent-soft)','var(--accent)']]
  .map(([k,d,bg,fg])=>`<button class="role" data-act="role" data-r="${k}"><span class="ib" style="background:${bg};color:${fg}">${ic(ROLE[k][1],24)}</span><span style="flex:1;min-width:0"><b>${ROLE[k][0]}</b><span class="muted small">${d}</span></span>${ic('next',18)}</button>`).join('')}
 <div class="demo-note">لوحتا الوزارة والبنك المركزي محاكاة للعرض فقط.</div></div>`});

/* --- investor --- */
SC['inv-home']=()=>{
 const [txt,to,cta]=nextStep();
 const mine=S.reserved?`<div class="hero"><svg class="pat" width="180" height="180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">${I.shield}</svg>
   <div class="between"><div><div class="label">شقتي</div><div style="font-family:var(--f-display);font-size:19px;font-weight:600">الشقة ${uNo(S.unit)} · ${BLDG[bOf()].name}</div></div>${chip(u7Status()[0],'')}</div>
   <div class="row">${ring(Math.round(paid()/price()*100),100)}<div class="grow stack">
     <div><div class="label">السعر</div><b style="font-size:16px">${fmt(price())}</b></div>
     <div><div class="label">المدفوع</div><b style="font-size:16px">${fmt(paid())}</b></div>
     <div><div class="label">المتبقي</div><b style="font-size:16px">${fmt(remaining())}</b></div></div></div>
   ${S.mandate&&remaining()>0?`<div class="between small"><span class="live" style="color:var(--on-brand)">${planLabel()}</span><span>القسط القادم 1 ${debitMonth(S.months)}</span></div>`:''}
   <div class="small" style="opacity:.85">${txt}</div>
   <button class="btn" style="background:var(--on-brand);color:var(--brand)" data-go="${to}">${cta}</button></div>`
 :`<div class="hero"><svg class="pat" width="180" height="180" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1">${I.shield}</svg>
   <div class="label">مشاريع البيع على الخارطة</div><div style="font-family:var(--f-display);font-size:20px;font-weight:600;line-height:1.4">${Object.keys(PROJECTS).length} مشاريع في مسقط والسيب وبركاء</div>
   <div class="small" style="opacity:.85">ادفع الدفعة الأولى للمطوّر مباشرة، والباقي يُخصم شهرياً عبر البنك المركزي، ووزارة الإسكان تسجّل كل دفعة.</div>
   <button class="btn" style="background:var(--on-brand);color:var(--brand)" data-go="projects">عرض المشاريع</button></div>`;
 return {brand:true,body:`<div><div class="label">أهلاً بك</div><div style="font-family:var(--f-display);font-size:20px;font-weight:600">${uname()}</div></div>${mine}
 <div class="card"><h2>كيف تمشي الفلوس؟</h2>${flow(-1)}</div>
 <div class="sec">آخر رسائل واتساب <a data-go="wa">عرض الكل</a></div>
 ${S.wa.length?`<div class="chat">${S.wa.slice(-2).map(m=>`<div class="msg">${esc(m.text)}</div>`).join('')}</div>`:`<div class="card small muted">ستصلك رسالة واتساب عند كل خطوة: الحجز، العقد، الدفعة الأولى، كل خصم شهري، وتسجيل الملكية.</div>`}`};
};

SC.buildings=()=>{const b=S.param||S.bldg||'A'; S.bldg=b; let rows='';
 for(let f=5;f>=1;f--){ rows+=`<div class="floor"><span class="label">الطابق ${f}</span>`; for(let k=1;k<=4;k++){const n=(f-1)*4+k, s=unitSt(b,n); rows+=`<button class="unit ${ST[s][2]} ${b==='A'&&n===7&&!S.reserved?'hl':''}" data-act="unit" data-u="${b}-${n}" aria-label="شقة ${b}-${n} ${ST[s][0]}">${n}</button>`;} rows+='</div>'; }
 return {title:'المباني',body:`<div class="card" style="padding:0;overflow:hidden">${art()}<div style="padding:12px 16px 14px" class="stack"><b style="font-family:var(--f-display);font-size:16px">${PROJECT}</b><div class="muted small">${DEV} · الخوير، مسقط</div></div></div>
 <div class="btabs" role="tablist">${Object.keys(BLDG).map(k=>`<button role="tab" aria-selected="${k===b}" class="${k===b?'on':''}" data-go="buildings" data-p="${k}">${BLDG[k].name}<small>${countSt(k,'avail')} متاحة</small></button>`).join('')}</div>
 <div class="grid3"><div class="fact"><span class="label">الإنجاز</span><b class="num">${S.done[b]}%</b></div><div class="fact"><span class="label">يبدأ من</span><b>${fmt(priceOf(b+'-4'))}</b></div><div class="fact"><span class="label">التسليم</span><b>${b==='C'?'2028':'2027'}</b></div></div>
 <div class="chips">${chip('متاحة','c-green')}${chip('محجوزة','c-gold')}${chip('مباعة','c-red')}${S.reserved?chip('شقتي','c-info'):''}</div>
 <div class="card" style="gap:8px">${rows}</div>
 ${!S.reserved?`<div class="card" style="background:var(--accent-soft);border-color:transparent;flex-direction:row;align-items:center">${ic('pin')}<span class="small"><b>سيناريو العرض:</b> المبنى A، الشقة 203 (الطابق الثاني).</span></div>`:''}`};
};

SC.unit=()=>{const id=S.param||'A-7', [b,nn]=id.split('-'), n=+nn, t=typeOf(n), p=priceOf(id), d=downOf(p), months=Math.ceil((p-d)/MONTHLY), s=unitSt(b,n), floor=Math.ceil(n/4);
 const plan=`<svg viewBox="0 0 320 170" width="100%" role="img" aria-label="مخطط الشقة"><rect x="10" y="10" width="300" height="150" rx="6" fill="var(--surface-2)" stroke="var(--ink)" stroke-width="3"/><path d="M130 10v90M130 125v35M220 10v60M220 95v65M130 100h40M195 100h25M220 70h90" stroke="var(--ink)" stroke-width="2.2" fill="none"/><g style="fill:var(--muted);font-size:11px;font-family:var(--f-body)" text-anchor="middle"><text x="70" y="85">صالة ومعيشة</text><text x="175" y="55">غرفة نوم</text><text x="175" y="140">مطبخ</text><text x="265" y="42">غرفة نوم</text><text x="265" y="125">حمّامات</text></g></svg>`;
 const mine=S.unit===id&&S.reserved, canBuy=s==='avail'&&!S.reserved;
 return {title:`الشقة ${uNo(id)}`,body:`<div class="card">${plan}<div class="between"><h2>${t[2]} · <span class="num">${t[1]}</span> م²</h2>${chip(ST[s][0],ST[s][1])}</div><div class="muted small">${BLDG[b].name} · الطابق ${floor} · ${PROJECT}</div></div>
 <div class="card"><h2>خطة الدفع</h2>
  <div class="between"><span class="muted">سعر الشقة</span><b>${fmt(p)}</b></div>
  <div class="between"><span class="muted">الدفعة الأولى (للمطوّر مباشرة)</span><b>${fmt(d)}</b></div>
  <div class="between"><span class="muted">المتبقي</span><b>${fmt(p-d)}</b></div>
  <div class="between"><span class="muted">خصم شهري عبر البنك المركزي</span><b>${fmt(MONTHLY)} × <span class="num">${months}</span></b></div>
  <hr class="hr"><div class="row small muted">${ic('gov',18)}<span>وزارة الإسكان والتخطيط العمراني تسجّل العقد وكل دفعة، وتتابع المتبقي حتى السداد الكامل.</span></div></div>
 ${mine?`<button class="btn primary" data-go="inv-home">متابعة شقتي</button>`:canBuy?`<button class="btn primary" data-go="reserve" data-p="${id}">حجز الشقة ${uNo(id)}</button>`:S.reserved?`<div class="demo-note">لديك شقة محجوزة بالفعل (${S.unit}).</div>`:`<div class="demo-note">هذه الشقة ${ST[s][0]}.</div>`}`};
};

SC.reserve=()=>{const id=S.param||'A-7';return {title:'طلب الحجز',body:`<div class="card"><div class="row"><span class="ib" style="width:44px;height:44px;border-radius:12px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent)">${ic('bldg')}</span><div class="grow"><b>الشقة ${uNo(id)} · ${BLDG[id[0]].name}</b><div class="muted small">${typeOf(+id.split('-')[1])[2]}</div></div></div><hr class="hr"><div class="between"><span class="muted">النوع</span><b>${(S.selFinish||'bare')==='furn'?'مفروشة':'غير مفروشة'}</b></div><div class="between"><span class="muted">السعر</span><b>${fmt(priceOf(id,S.selFinish))}</b></div></div>
 <div class="card form"><h2>بيانات المشتري</h2>
  <div class="field"><label for="bn">الاسم الكامل</label><input class="input" id="bn" value="${uname()}"></div>
  <div class="field"><label for="bp">رقم واتساب لاستلام الإشعارات</label><input class="input num" id="bp" value="+968 9969 8666" style="text-align:right"></div>
  <label class="check"><input type="checkbox" id="c1" checked>أوافق على أن تسجّل وزارة الإسكان العقد وجميع الدفعات بصفتها وسيطاً.</label>
  <label class="check"><input type="checkbox" id="c2" checked>أوافق على استلام إشعارات الدفع عبر واتساب.</label></div>
 <button class="btn primary" data-act="reserve" data-u="${id}">تأكيد الحجز</button>`}};

SC.agreement=()=>{ if(!S.reserved) return SC['inv-home']();
 return {title:'عقد الشراء',body:`${S.signed?`<div class="card" style="background:var(--green-soft);border-color:transparent;flex-direction:row;align-items:center;color:var(--green);flex-wrap:wrap">${ic('check')}<b>تم توقيع العقد</b>${S.contractOk?chip('سجّلته الوزارة','c-green'):chip('قيد تسجيل الوزارة','c-gold')}</div>`:''}
 <div class="doc"><h3>عقد بيع وحدة سكنية على الخارطة</h3>
  <div class="between small muted"><span>رقم العقد</span><span class="num">${contractNo()}</span></div><hr class="hr">
  <div class="clause"><b>الطرف الأول (البائع):</b>${projOf(S.unit).dev}.</div>
  <div class="clause"><b>الطرف الثاني (المشتري):</b>${uname()}.</div>
  <div class="clause"><b>الوسيط:</b>وزارة الإسكان والتخطيط العمراني، وتتولى تسجيل العقد وكل دفعة ومتابعة المبلغ المتبقي.</div>
  <div class="clause"><b>محل العقد:</b>الشقة ${uNo(S.unit)} (${S.finish==='furn'?'مفروشة':'غير مفروشة'})، ${BLDG[bOf()].name}، ${projOf(S.unit).name}.</div>
  <div class="clause"><b>الثمن:</b>${N(price())} ر.ع. يدفع المشتري ${N(down())} ر.ع مباشرة إلى المطوّر عند التوقيع، والمتبقي ${N(price()-down())} ر.ع يُسدَّد على أقساط بالطريقة التي يختارها المشتري: خصم مباشر عبر البنك المركزي العُماني، أو استقطاع من الراتب، أو سداد يدوي، بحد أدنى ${N(MONTHLY)} ر.ع شهرياً، وتُبلَّغ كل دفعة لوزارة الإسكان.</div>
  <div class="clause"><b>نقل الملكية:</b>تسجّل الوزارة الملكية باسم المشتري بعد سداد كامل الثمن واكتمال البناء.</div>
  ${S.signed?`<div class="stamp">موقّع إلكترونياً · ${esc(S.signDate||today())}</div>`:''}</div>
 ${S.signed?`<button class="btn primary" data-go="${S.downPaid?'payments':'paydown'}">${S.downPaid?'عرض الدفعات':'دفع الدفعة الأولى'}</button>`:`
 <label class="check"><input type="checkbox" id="agree">قرأت العقد وأوافق على بنوده وأوقّع عليه إلكترونياً.</label>
 <button class="btn primary" data-act="sign">توقيع العقد</button>`}`}};

SC.paydown=()=>{ if(!S.signed) return SC.agreement();
 if(S.downPaid) return SC.payments();
 return {title:'الدفعة الأولى',body:`<div class="card"><div class="label">تُدفع مباشرة إلى المطوّر</div><div class="big">${fmt(down())}</div><div class="muted small">المتبقي بعدها: ${fmt(price()-down())}</div></div>
 <div class="card">${flow(2)}</div>
 <div class="card"><div class="between small"><span class="muted">من حسابك</span><span class="num">${INV_ACC}</span></div><div class="between small"><span class="muted">إلى حساب المطوّر</span><span class="num">${DEV_ACC}</span></div><div class="between small"><span class="muted">مرجع العقد</span><span class="num">${contractNo()}</span></div></div>
 <button class="btn primary" data-act="paydown">${ic('lock',18)} تحويل ${N(down())} ر.ع للمطوّر (محاكاة)</button>
 <div class="demo-note">لا تتم أي عملية بنكية حقيقية.</div>`}};

SC['paid-ok']=()=>{const t=S.txns[S.txns.length-1]; return {title:'تم الدفع',body:`<div class="card" style="align-items:center;text-align:center;padding:24px 16px">
 <div style="width:72px;height:72px;border-radius:50%;background:var(--green-soft);color:var(--green);display:grid;place-items:center">${ic('check',38)}</div>
 <div class="label">وصلت الدفعة إلى المطوّر وأكدها البنك المركزي</div><div class="big">${fmt(t.amt)}</div><div class="num small muted">${t.id}</div></div>
 <div class="card"><div class="row">${ic('gov',20)}<div class="grow"><b>سجل وزارة الإسكان</b><div class="small muted">تم تسجيل الدفعة على العقد ${contractNo()}</div></div></div>
  <div class="grid2"><div class="fact"><span class="label">المدفوع</span><b>${fmt(paid())}</b></div><div class="fact"><span class="label">المتبقي</span><b>${fmt(remaining())}</b></div></div></div>
 <div class="card small" style="flex-direction:row;align-items:center">${ic('wa',20)}<span>أُرسلت رسالة واتساب بتفاصيل الدفعة.</span></div>
 <button class="btn primary" data-go="mandate">اختيار طريقة سداد الأقساط</button>`}};

SC.mandate=()=>{ if(!S.downPaid) return SC.paydown();
 if(S.mandate) return SC.payments();
 return {title:'الخصم الشهري المباشر',body:`<div class="card"><div class="label">قسط شهري يُخصم تلقائياً</div><div class="big">${fmt(MONTHLY)}</div><div class="muted small">يوم 1 من كل شهر، ابتداءً من ${debitMonth(0)} · <span class="num">${leftMonths()}</span> قسطاً حتى سداد ${fmt(remaining())}</div></div>
 <div class="card">${flow(1)}</div>
 <div class="card"><div class="between small"><span class="muted">يُخصم من</span><span class="num">${INV_ACC}</span></div><div class="between small"><span class="muted">يُحوّل إلى المطوّر</span><span class="num">${DEV_ACC}</span></div><div class="between small"><span class="muted">رقم التفويض</span><span class="num">${mandateNo()}</span></div><div class="between small"><span class="muted">آخر قسط</span><span>1 ${debitMonth(leftMonths()-1)}</span></div></div>
 <label class="check"><input type="checkbox" id="mAgree">أفوّض البنك المركزي بخصم القسط الشهري من حسابي وتحويله إلى المطوّر، مع إبلاغ وزارة الإسكان بكل عملية.</label>
 <button class="btn primary" data-act="mandate">${ic('repeat',18)} تفعيل الخصم الشهري</button>`}};

SC.payments=()=>{
 if(!S.reserved) return {title:'الدفعات',body:empty('wallet','لا توجد دفعات بعد','احجز شقتك أولاً لتظهر خطة الدفع هنا.','buildings','A','عرض المباني')};
 const pct=Math.round(paid()/price()*100);
 const action=!S.signed?`<button class="btn primary" data-go="agreement">توقيع العقد أولاً</button>`
  :!S.downPaid?`<button class="btn primary" data-go="paydown">دفع الدفعة الأولى ${N(down())} ر.ع</button>`
  :!S.mandate?`<button class="btn primary" data-go="mandate">تفعيل الخصم الشهري</button>`
  :remaining()>0?`<div class="between"><span class="live">الخصم الشهري نشط</span><span class="small muted">القادم: 1 ${debitMonth(S.months)}</span></div>
     <div class="grid2"><button class="btn green sm" data-act="month">${ic('cal',16)} مرور شهر</button><button class="btn ghost sm" data-act="auto">${ic(S.auto?'pause':'play',16)} ${S.auto?'إيقاف التشغيل':'تشغيل تلقائي'}</button></div>
     <div class="demo-note">«مرور شهر» يحاكي تنفيذ البنك المركزي للخصم يوم 1 من الشهر.</div>`
  :`<button class="btn green" data-go="own">طلب تسجيل الملكية</button>`;
 const upcoming=S.mandate&&remaining()>0?Array.from({length:Math.min(3,leftMonths())},(_,i)=>`<div class="li"><span class="ib c-gray">${ic('cal',18)}</span><div class="grow"><b>قسط ${debitMonth(S.months+i)}</b><div class="muted small">خصم تلقائي عبر البنك المركزي</div></div><div class="end"><b>${fmt(Math.min(MONTHLY,remaining()-i*MONTHLY))}</b><div>${chip('قادم','c-gray')}</div></div></div>`).join(''):'';
 return {title:'الدفعات والأقساط',body:`<div class="card"><div class="row">${ring(pct,104)}<div class="grow stack">
   <div><div class="label">السعر</div><b>${fmt(price())}</b></div><div><div class="label">المدفوع</div><b style="color:var(--green)">${fmt(paid())}</b></div><div><div class="label">المتبقي</div><b style="color:var(--accent)">${fmt(remaining())}</b></div></div></div>
   ${S.mandate?`<div class="between small"><span class="muted">الأقساط المدفوعة</span><span><span class="num">${S.months}</span> من <span class="num">${totalMonths()}</span></span></div>${bar(Math.round(S.months/totalMonths()*100))}`:''}
   ${action}</div>
 ${upcoming?`<div class="sec">الأقساط القادمة</div><div class="card"><div class="list">${upcoming}</div></div>`:''}
 <div class="sec">سجل الدفعات (مسجّل لدى الوزارة)</div><div class="card">${S.txns.length?`<div class="list">${S.txns.slice().reverse().slice(0,12).map(t=>`<div class="li"><span class="ib ${t.kind==='down'?'c-info':'c-green'}">${ic(t.kind==='down'?'wallet':'repeat',18)}</span><div class="grow"><b>${t.kind==='down'?'الدفعة الأولى للمطوّر':'خصم شهري · '+t.month}</b><div class="muted small num">${t.id}</div><div class="muted small">${t.date}</div></div><div class="end"><b>${fmt(t.amt)}</b><div>${chip('مسجّلة','c-green')}</div></div></div>`).join('')}</div>${S.txns.length>12?`<div class="muted small">و${S.txns.length-12} عمليات أقدم</div>`:''}`:'<span class="muted small">لا توجد دفعات بعد.</span>'}</div>`};
};

SC.wa=()=>{S.waSeen=S.wa.length; save();
 const blocked=S.wa.some(m=>m.st==='blocked');
 return {title:'رسائل واتساب',body:`<div class="card" style="flex-direction:row;align-items:center"><span class="ib" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--wa);color:#fff">${ic('wa',22)}</span><div class="grow" style="flex:1;min-width:0"><b>البيع على الخارطة</b><div class="muted small num">+968 9969 8666</div></div>${chip('عبر API','c-green')}</div>
 <div class="chat">${S.wa.length?S.wa.map(m=>{const d=new Date(m.at),tm=`${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}`;
   return `<div class="msg">${esc(m.text)}<div class="meta"><a href="${esc(waLink(m.text))}" target="_blank" rel="noopener">فتح في واتساب</a><span class="num">${tm} ${m.st==='sent'?'✓✓':'✓'}</span></div></div>`}).join(''):`<div class="sys">ستظهر هنا الرسائل المرسلة عند كل خطوة.</div>`}</div>
 <div class="card small muted hint">${blocked?'<b style="color:var(--ink)">الإرسال التلقائي محجوب داخل claude.ai.</b> ':''}تُرسل كل رسالة تلقائياً عبر API إلى الرقم <span class="num">+968 9969 8666</span> عندما تُفتح الصفحة من استضافة خارجية مثل Netlify. هنا اضغط «فتح في واتساب» لإرسال الرسالة يدوياً.</div>`};
};

SC.notifs=()=>{const list=S.notifs.filter(n=>n.to.includes(S.role)); list.forEach(n=>n.r[S.role]=1); save();
 return {title:'الإشعارات',body:list.length?`<div class="card"><div class="list">${list.slice(0,30).map(n=>`<div class="li"><span class="ib c-info">${ic('bell',18)}</span><div class="grow"><b>${n.t}</b><div class="small">${n.b}</div><div class="muted small">${n.d}</div></div></div>`).join('')}</div></div>`:empty('bell','لا إشعارات','ستظهر هنا تحديثات الدفعات والعقود.')}};

SC.own=()=>{
 const c1=S.reserved&&remaining()===0&&S.downPaid, c2=S.done[bOf()]>=100, c3=S.own>=1, c4=S.own>=2;
 const steps=[['سداد كامل الثمن',c1,`${N(paid())} من ${N(price())} ر.ع`],['اكتمال بناء '+BLDG[bOf()].name,c2,`نسبة الإنجاز ${S.done[bOf()]}%`],['تقديم طلب تسجيل الملكية',c3,c3?'تم الإرسال':'متاح بعد الشرطين'],['اعتماد وزارة الإسكان',c4,c3&&!c4?'قيد المراجعة':'—'],['إصدار سند الملكية الإلكتروني',c4,c4?S.deed:'—']];
 const nowI=steps.findIndex(s=>!s[1]);
 return {title:'تسجيل الملكية',body:`<div class="card"><div class="between"><h2>الشقة ${S.unit?uNo(S.unit):'—'}</h2>${chip(...u7Status())}</div>
 <div class="steps">${steps.map((s,i)=>`<div class="step ${s[1]?'done':i===nowI?'now':''}"><span class="n">${s[1]?ic('check',16):i+1}</span><div><b>${s[0]}</b><div class="muted small">${s[2]}</div></div></div>`).join('')}</div></div>
 ${c4?`<div class="hero"><div class="label">سند ملكية إلكتروني (محاكاة)</div><div style="font-family:var(--f-display);font-size:20px;font-weight:600">الشقة ${uNo(S.unit)} · ${PROJECT}</div><div class="between small"><span style="opacity:.8">رقم السند</span><span class="num">${S.deed}</span></div><div class="between small"><span style="opacity:.8">المالك</span><span>${uname()}</span></div><div class="between small"><span style="opacity:.8">تاريخ التسجيل</span><span>${S.deedDate}</span></div></div>`
 :c3?`<div class="card" style="background:var(--gold-soft);border-color:transparent"><b style="color:var(--gold)">طلبك لدى الوزارة</b><button class="btn ghost sm" data-act="switch" data-r="gov">${ic('swap',16)} خروج والدخول كموظف وزارة</button></div>`
 :`<button class="btn primary" data-act="requestOwn" ${c1&&c2?'':'disabled'}>طلب تسجيل الملكية</button>
   ${!(c1&&c2)?`<div class="card small"><b>لإكمال العرض بسرعة</b>${!c1&&S.mandate?`<button class="btn ghost sm" data-act="payoff">خصم كل الأقساط المتبقية (محاكاة)</button>`:''}</div>`:''}`}`};
};

SC.profile=()=>{const r=ROLE[S.role]; const who={investor:['${uname()}','الرقم المدني 12345678 (تجريبي)'],developer:[DEV,'سجل تجاري 1234567 (تجريبي)'],gov:['دائرة البيع على الخارطة','وزارة الإسكان والتخطيط العمراني (محاكاة)'],cbo:['بوابة الخصم المباشر','البنك المركزي العُماني (محاكاة)']}[S.role];
 return {title:'حسابي',body:`<div class="card" style="align-items:center;text-align:center"><span style="width:64px;height:64px;border-radius:20px;display:grid;place-items:center;background:var(--accent-soft);color:var(--accent)">${ic(r[1],30)}</span><b style="font-size:16px">${who[0]}</b><span class="muted small">${who[1]}</span>${chip(r[0],'c-info')}</div>
 <button class="btn ghost" data-go="role">${ic('swap',18)} تبديل الدور</button>
 <div class="card"><h2>أدوات العرض</h2>
  <button class="btn ghost sm" data-act="payoff" ${S.mandate&&remaining()>0?'':'disabled'}>خصم كل الأقساط المتبقية</button>
  
  <button class="btn ghost sm" data-act="reset">${ic('reset',16)} إعادة العرض من البداية</button></div>
 <div class="demo-note">نموذج أولي · بيانات تجريبية · لا توجد عمليات بنكية أو حكومية حقيقية</div>`};
};
const empty=(i,t,b,go,p,cta)=>`<div class="card" style="align-items:center;text-align:center;padding:28px 16px"><span style="width:56px;height:56px;border-radius:16px;display:grid;place-items:center;background:var(--surface-2);color:var(--muted)">${ic(i,28)}</span><b>${t}</b><span class="muted small">${b}</span>${go?`<button class="btn primary sm" style="width:auto" data-go="${go}" data-p="${p||''}">${cta}</button>`:''}</div>`;

/* --- developer --- */
const DEV_BASE=1186400;
SC['dev-home']=()=>{const recv=DEV_BASE+paid(); const monthlyIn=S.mandate&&remaining()>0?MONTHLY:0;
 return {brand:true,body:`<div><div class="label">لوحة المطوّر</div><div style="font-family:var(--f-display);font-size:20px;font-weight:600">${DEV}</div></div>
 <div class="hero"><div class="label">إجمالي المستلم مباشرة من المشترين</div><div class="big">${fmt(recv)}</div><div class="small" style="opacity:.8">تصل الدفعات إلى حسابك ${DEV_ACC} عبر البنك المركزي</div>
  <div class="between small"><span style="opacity:.8">خصومات شهرية نشطة</span><span class="num">${23+(S.mandate&&remaining()>0?1:0)}</span></div></div>
 <div class="grid3">${Object.keys(BLDG).map(k=>`<button class="fact tile" style="padding:10px 12px;gap:2px" data-go="dev-units" data-p="${k}"><span class="label">${BLDG[k].name}</span><b><span class="num">${countSt(k,'sold')+countSt(k,'mine')}</span>/<span class="num">20</span></b><span class="label">مباعة</span></button>`).join('')}</div>
 <div class="sec">دفعات المشترين</div><div class="card"><div class="list">
  ${S.reserved?`<div class="li"><span class="ib c-info">${ic('user',18)}</span><div class="grow"><b>الشقة ${uNo(S.unit)} · ${uname()}</b><div class="muted small">${!S.signed?'حجز جديد · بانتظار التوقيع':!S.downPaid?'عقد موقّع · بانتظار الدفعة الأولى':S.mandate?(remaining()>0?`خصم شهري ${N(MONTHLY)} ر.ع نشط`:'مدفوعة بالكامل'):'الدفعة الأولى مستلمة'}</div>${bar(Math.round(paid()/price()*100))}</div><div class="end"><b>${fmt(paid())}</b><div class="muted small">من ${fmt(price())}</div></div></div>`:''}
  <div class="li"><span class="ib c-info">${ic('user',18)}</span><div class="grow"><b>الشقة B-12 · مشترٍ (مثال)</b><div class="muted small">خصم شهري 500 ر.ع نشط</div></div><div class="end"><b>${fmt(14500)}</b></div></div>
  <div class="li"><span class="ib c-info">${ic('user',18)}</span><div class="grow"><b>الشقة C-3 · مشترٍ (مثال)</b><div class="muted small">الدفعة الأولى مستلمة</div></div><div class="end"><b>${fmt(9400)}</b></div></div>
 </div></div>`};};
SC['dev-units']=()=>{const b=S.param||myB()[0];let rows='';for(let n=1;n<=20;n++){const s=unitSt(b,n),t=typeOf(n);rows+=`<div class="li"><span class="ib ${ST[s][1]}" style="font-weight:700">${n}</span><div class="grow"><b>${t[2]}</b><div class="muted small"><span class="num">${t[1]}</span> م² · الطابق ${Math.ceil(n/4)}</div></div><div class="end"><b>${fmt(priceOf(b+'-'+n))}</b><div>${chip(ST[s][0],ST[s][1])}</div></div></div>`}
 return {title:'الوحدات',body:`<div class="chips">${myB().map(k=>`<button class="acct amt ${k===b?'on':''}" data-go="dev-units" data-p="${k}">${BLDG[k].name}<small>${countSt(k,'avail')} متاحة</small></button>`).join('')}</div><div class="card"><div class="list">${rows}</div></div>`};};
SC['dev-progress-old']=()=>({title:'تقدّم البناء',body:myB().map(k=>`<div class="card"><div class="between"><h2>${BLDG[k].name} · <span class="muted small">${PROJECTS[BLDG[k].p].name}</span></h2><span class="big num" style="font-size:22px">${S.done[k]}%</span></div>${bar(S.done[k],S.done[k]<100?'gold':'')}
  ${S.done[k]<100?`<div class="grid2"><button class="btn ghost sm" data-act="prog" data-b="${k}">${ic('upload',16)} تحديث +10%</button><button class="btn ghost sm" data-act="complete" data-b="${k}">إكمال 100%</button></div>`:chip('مكتمل · أُرسلت المستندات للوزارة','c-green')}</div>`).join('')});

/* --- ministry (intermediary) --- */
SC['gov-home']=()=>{const pend=[]; if(S.signed&&!S.contractOk) pend.push(['approveContract',`تسجيل العقد ${contractNo()}`,'doc']); if(S.own===1) pend.push(['register',`تسجيل ملكية الشقة ${uNo(S.unit)}`,'deed']);
 return {brand:true,body:`<div><div class="label">وزارة الإسكان والتخطيط العمراني · محاكاة</div><div style="font-family:var(--f-display);font-size:20px;font-weight:600">الوسيط بين المستثمر والمطوّر</div></div>
 ${S.reserved&&S.signed?`<div class="hero"><div class="between"><div><div class="label">العقد ${contractNo()}</div><div style="font-family:var(--f-display);font-size:18px;font-weight:600">الشقة ${uNo(S.unit)} · ${uname()}</div></div>${chip(S.mandate&&remaining()>0?'خصم نشط':remaining()===0&&S.downPaid?'مسدد':'قيد المتابعة','')}</div>
  <div class="grid3"><div><div class="label">الثمن</div><b>${fmt(price())}</b></div><div><div class="label">المدفوع</div><b>${fmt(paid())}</b></div><div><div class="label">المتبقي</div><b>${fmt(remaining())}</b></div></div>${bar(Math.round(paid()/price()*100))}
  <button class="btn" style="background:var(--on-brand);color:var(--brand)" data-go="gov-ledger">سجل الأقساط</button></div>`:''}
 <div class="sec">بانتظار قرارك</div><div class="card">${pend.length?`<div class="list">${pend.map(([a,t,i])=>`<div class="li"><span class="ib c-gold">${ic(i,18)}</span><div class="grow"><b>${t}</b></div><button class="btn green sm" style="width:auto" data-act="${a}">اعتماد</button></div>`).join('')}</div>`:'<span class="muted small">لا توجد طلبات حالياً.</span>'}</div>
 <div class="sec">المشروع</div><div class="card"><b>${PROJECT}</b><div class="muted small">${DEV} · ترخيص بيع على الخارطة MHUP-OP-2025-1187</div>
  ${Object.keys(BLDG).map(k=>`<div class="stack" style="gap:4px"><div class="between small"><span>${BLDG[k].name} · مباعة <span class="num">${countSt(k,'sold')+countSt(k,'mine')}</span></span><span class="num muted">${S.done[k]}%</span></div>${bar(S.done[k])}</div>`).join('')}</div>`};};
SC['gov-ledger']=()=>{ if(!S.signed) return {title:'سجل الأقساط',body:empty('doc','لا يوجد عقد مسجّل بعد','يظهر السجل بعد توقيع المشتري للعقد.')};
 const rows=S.txns.slice().reverse();
 return {title:'سجل الأقساط',body:`<div class="card"><div class="between"><b>العقد ${contractNo()}</b>${S.contractOk?chip('مسجّل','c-green'):chip('قيد التسجيل','c-gold')}</div>
  <div class="grid3"><div class="fact"><span class="label">الثمن</span><b>${fmt(price())}</b></div><div class="fact"><span class="label">المدفوع</span><b>${fmt(paid())}</b></div><div class="fact"><span class="label">المتبقي</span><b>${fmt(remaining())}</b></div></div>
  <div class="between small"><span class="muted">تفويض الخصم</span><span>${S.mandate?`<span class="num">${mandateNo()}</span> · ${remaining()>0?'نشط':'منتهٍ'}`:'غير مفعّل'}</span></div>
  <div class="between small"><span class="muted">الأقساط</span><span><span class="num">${S.months}</span> مدفوعة · <span class="num">${leftMonths()}</span> متبقية</span></div></div>
 <div class="sec">الدفعات المبلّغة من البنك المركزي</div><div class="card">${rows.length?`<div class="list">${rows.slice(0,15).map(t=>`<div class="li"><span class="ib c-green">${ic('check',18)}</span><div class="grow"><b>${t.kind==='down'?'الدفعة الأولى':'قسط '+t.month}</b><div class="muted small">المتبقي بعدها: ${fmt(t.after)}</div></div><div class="end"><b>${fmt(t.amt)}</b><div class="muted small num">${t.id}</div></div></div>`).join('')}</div>`:'<span class="muted small">لا توجد دفعات.</span>'}</div>`};};
SC['gov-own']=()=>({title:'تسجيل الملكية',body:S.own===0?empty('deed','لا توجد طلبات','يظهر الطلب بعد سداد كامل الثمن واكتمال البناء.')
 :`<div class="card"><div class="between"><b>الشقة ${uNo(S.unit)}</b>${S.own===2?chip('مسجّلة','c-green'):chip('قيد المراجعة','c-gold')}</div>
 <div class="list">${[['سداد كامل الثمن (تأكيد البنك المركزي)',remaining()===0],['اكتمال البناء',S.done[bOf()]>=100],['عقد مسجّل',S.contractOk||S.own===2]].map(c=>`<div class="li"><span class="ib ${c[1]?'c-green':'c-gold'}">${ic('check',18)}</span><div class="grow">${c[0]}</div></div>`).join('')}</div>
 ${S.own===2?`<div class="between small"><span class="muted">رقم السند</span><span class="num">${S.deed}</span></div>`:`<button class="btn green" data-act="register">${ic('deed',18)} اعتماد وتسجيل الملكية</button>`}</div>`});

/* --- central bank API --- */
SC['cbo-home']=()=>({brand:true,body:`<div><div class="label">البنك المركزي العُماني · محاكاة</div><div style="font-family:var(--f-display);font-size:20px;font-weight:600">بوابة الخصم المباشر (API)</div></div>
 <div class="card" style="flex-direction:row;align-items:center"><span class="ib" style="width:40px;height:40px;border-radius:12px;display:grid;place-items:center;background:var(--green-soft);color:var(--green)">${ic('api')}</span><div class="grow" style="flex:1;min-width:0"><b>Direct Debit API</b><div class="muted small num">POST /cbo/v1/direct-debit/execute</div></div><span class="live">متصل</span></div>
 <div class="card"><h2>التفويضات</h2>${S.mandate?`<div class="li" style="display:flex;gap:12px"><span class="ib c-info" style="width:34px;height:34px;border-radius:10px;display:grid;place-items:center">${ic('repeat',18)}</span><div class="grow" style="flex:1"><b class="num">${mandateNo()}</b><div class="muted small">${N(MONTHLY)} ر.ع شهرياً · الشقة ${uNo(S.unit)} · المتبقي ${fmt(remaining())}</div></div>${remaining()>0?chip('نشط','c-green'):chip('منتهٍ','c-gray')}</div>`:'<span class="muted small">لا يوجد تفويض نشط للمستثمر بعد.</span>'}
  <button class="btn primary" data-act="month" ${S.mandate&&remaining()>0?'':'disabled'}>${ic('play',16)} تنفيذ خصم ${S.mandate?debitMonth(S.months):'الشهر'}</button></div>
 <div class="sec">آخر طلب واستجابة</div><div class="mono">${esc(S.lastApi?JSON.stringify(S.lastApi,null,2):'// ينفَّذ أول خصم بعد تفعيل التفويض')}</div>
 <div class="demo-note">كل استجابة تُبلّغ وزارة الإسكان وترسل رسالة واتساب للمستثمر.</div>`});
SC['cbo-log']=()=>({title:'العمليات',body:`<div class="card">${S.txns.length?`<div class="list">${S.txns.slice().reverse().map(t=>`<div class="li"><span class="ib c-green">${ic('check',18)}</span><div class="grow"><b class="num">${t.id}</b><div class="muted small">${t.kind==='down'?'تحويل دفعة أولى':'خصم مباشر · '+t.month} · ${S.unit}</div></div><div class="end"><b>${fmt(t.amt)}</b><div>${chip('SETTLED','c-green')}</div></div></div>`).join('')}</div>`:'<span class="muted small">لا توجد عمليات.</span>'}</div>`});

/* ---------- render ---------- */
const app=document.getElementById('app');
function render(scrollTop){
  let o; try{ o=(SC[S.screen]||SC.splash)() }catch(e){ console.error(e); if(!sessionStorage.getItem('ahd-reset')){ sessionStorage.setItem('ahd-reset','1'); try{localStorage.removeItem(KEY)}catch(_){} location.reload(); return } S.screen=S.role&&NAV[S.role]?NAV[S.role][0][0]:'login'; o=(SC[S.screen]||SC.login)() }
  if(o.bare) app.innerHTML=o.body;
  else{
    const root=isRoot(S.screen),u=unread(),nav=NAV[S.role]||[],nk='notifs';
    const bell=S.role==='investor'?'':`<button class="iconbtn" data-go="${nk}" aria-label="الإشعارات">${ic('bell')}${u>0?`<span class="dot">${u}</span>`:''}</button>`;
    const top=o.noTop?'':o.brand?`<header class="top gut"><div class="brandmark"><span class="logo">${ic('shield',20)}</span><b class="keep-ar">على الخارطة</b></div>${bell}</header>`
      :`<header class="top gut">${root?'':`<button class="iconbtn" data-act="back" aria-label="رجوع">${ic('back')}</button>`}<h1>${o.title}</h1>${S.screen!==nk?bell:''}</header>`;
    app.innerHTML=top+`<main class="scroll gut" id="scr">${o.body}</main><nav class="nav" style="grid-template-columns:repeat(${nav.length},1fr)">${nav.map(n=>`<button class="navbtn ${S.screen===n[0]?'on':''}" data-go="${n[0]}" ${S.screen===n[0]?'aria-current="page"':''}>${ic(n[2],22)}<span>${n[1]}</span>${n[0]===nk&&u>0&&S.screen!==nk?`<span class="dot">${u}</span>`:''}</button>`).join('')}</nav>`;
    if(scrollTop){const s=document.getElementById('scr'); if(s) s.scrollTop=0;}
  }
  if(window.afterRender) window.afterRender();
  const lf=document.getElementById('loginForm'); if(lf) lf.onsubmit=e=>{e.preventDefault(); S.screen='role'; save(); render(true)};
  if(S.screen==='splash') setTimeout(()=>{ if(S.screen==='splash'){ S.screen=S.role?NAV[S.role][0][0]:'login'; save(); render(true);} },1700);
}

/* ---------- money movements ---------- */
function overlay(title,amt,steps){return new Promise(res=>{
  const ov=document.createElement('div'); ov.className='overlay';
  ov.innerHTML=`<div class="sheet gut" role="dialog" aria-label="${title}"><b style="font-family:var(--f-display);font-size:17px">${title}</b>${amt?`<div class="big">${fmt(amt)}</div>`:''}${steps.map((s,i)=>`<div class="pstep" id="ps${i}"><span class="s">${ic('check',14)}</span><span>${s}</span></div>`).join('')}</div>`;
  document.getElementById('phone').appendChild(ov);
  steps.forEach((_,i)=>setTimeout(()=>{document.getElementById('ps'+i).classList.add('on'); if(i) document.getElementById('ps'+(i-1)).classList.add('done')},i*650));
  setTimeout(()=>{document.getElementById('ps'+(steps.length-1)).classList.add('done')},steps.length*650);
  setTimeout(()=>{ov.remove();res()},steps.length*650+450);
})}
function addTxn(kind,amt,month){
  const t={id:rid(kind==='down'?'TRF-':'DD-'),kind,amt,month:month||null,date:today()};
  S.txns.push(t); t.after=remaining();
  S.lastApi={request:{endpoint:kind==='down'?'POST /cbo/v1/transfers':'POST /cbo/v1/direct-debit/execute',mandate_id:kind==='down'?undefined:mandateNo(),debtor_account:INV_ACC,creditor_account:DEV_ACC,amount:amt.toFixed(3),currency:'OMR',contract_id:contractNo(),unit_id:uNo(S.unit),period:month||undefined},
    response:{status:'SETTLED',txn_id:t.id,settled_at:new Date().toISOString(),mohup_ledger:{status:'RECORDED',paid_total:paid().toFixed(3),remaining:remaining().toFixed(3)},whatsapp:{to:'+'+WA_TO,status:'QUEUED'}}};
  return t;
}
function debitOnce(silent){
  if(!S.mandate||remaining()<=0) return null;
  const amt=Math.min(MONTHLY,remaining()), month=debitMonth(S.months);
  const t=addTxn('debit',amt,month); S.months++;
  notify(['gov'],`قسط ${month} مسجّل`,`أبلغ البنك المركزي عن خصم ${N(amt)} ر.ع للعقد ${contractNo()}. المتبقي ${N(remaining())} ر.ع.`);
  notify(['developer'],'قسط شهري مستلم',`${N(amt)} ر.ع من مشتري الشقة ${uNo(S.unit)} (${month}).`);
  if(!silent) sendWA(remaining()===0?WA.final():WA.debit(t));
  if(remaining()===0){stopAuto(); notify(['gov'],'اكتمل السداد',`سدد مشتري الشقة ${uNo(S.unit)} كامل الثمن.`);}
  return t;
}
let autoT=null;
function stopAuto(){S.auto=false; clearInterval(autoT); autoT=null}
function toggleAuto(){
  if(S.auto){stopAuto(); save(); render(); return}
  S.auto=true; save(); render(); toast('تشغيل تلقائي: شهر كل 5 ثوانٍ');
  const tick=()=>{ if(!S.auto) return; debitOnce(); save(); render(); if(remaining()===0){toast('اكتمل سداد كامل الثمن'); }};
  tick(); autoT=setInterval(tick,5000);
}

/* ---------- actions ---------- */
const A={
  back, login(){S.screen='role';save();render(true)},
  role(el){stopAuto(); S.role=el.dataset.r; S.hist=[]; S.screen=NAV[S.role][0][0]; save(); render(true)},
  switch(el){S.role=el.dataset.r; S.hist=[]; S.screen=el.dataset.r==='gov'?'gov-home':NAV[S.role][0][0]; save(); render(true)},
  unit(el){const id=el.dataset.u,[b,n]=id.split('-'),s=unitSt(b,+n);
    if(s==='sold'||s==='res') return toast(`الشقة ${uNo(id)} ${ST[s][0]}`);
    go('unit',id)},
  reserve(el){ if(!document.getElementById('c1').checked) return toast('الموافقة على تسجيل الوزارة مطلوبة');
    S.unit=el.dataset.u; S.finish=S.selFinish||'bare'; S.reserved=true;
    notify(['developer'],'حجز جديد',`الشقة ${uNo(S.unit)} · ${uname()}.`); notify(['gov'],'حجز جديد',`الشقة ${uNo(S.unit)} · بانتظار توقيع العقد.`);
    save(); sendWA(WA.reserve()); S.hist=[]; go('agreement')},
  sign(){ if(!document.getElementById('agree').checked) return toast('يرجى الموافقة على بنود العقد أولاً');
    S.signed=true; S.signDate=today(); notify(['gov'],'عقد جديد للتسجيل',`${contractNo()} · الشقة ${uNo(S.unit)}.`); notify(['developer'],'تم توقيع العقد',contractNo());
    save(); sendWA(WA.signed()); toast('تم توقيع العقد'); render()},
  async paydown(){ await overlay('تحويل الدفعة الأولى',down(),[`تحويل ${N(down())} ر.ع من حسابك إلى حساب المطوّر`,'تأكيد العملية من البنك المركزي عبر API','وزارة الإسكان تسجّل الدفعة وتحدّث المتبقي','إرسال رسالة واتساب']);
    const t=addTxn('down',down()); S.downPaid=true;
    notify(['gov'],'دفعة أولى مسجّلة',`${N(t.amt)} ر.ع للعقد ${contractNo()}. المتبقي ${N(remaining())} ر.ع.`); notify(['developer'],'دفعة أولى مستلمة',`${N(t.amt)} ر.ع · الشقة ${uNo(S.unit)}.`);
    save(); sendWA(WA.down(t)); S.hist=[]; go('paid-ok')},
  async mandate(){ if(!document.getElementById('mAgree').checked) return toast('يرجى الموافقة على تفويض الخصم');
    await overlay('تفعيل الخصم الشهري',MONTHLY,['إرسال التفويض إلى البنك المركزي عبر API','موافقة بنك المستثمر على التفويض','تسجيل التفويض لدى وزارة الإسكان','إرسال رسالة واتساب']);
    S.mandate=true; notify(['gov'],'تفويض خصم جديد',`${mandateNo()} · ${N(MONTHLY)} ر.ع شهرياً.`); notify(['cbo'],'تفويض جديد',mandateNo());
    save(); sendWA(WA.mandate()); S.hist=[]; go('payments')},
  month(){ const t=debitOnce(); save(); render(); if(t) toast(`تم خصم ${N(t.amt)} ر.ع · المتبقي ${N(remaining())} ر.ع`)},
  auto: toggleAuto,
  payoff(){ stopAuto(); let k=0,sum=0; while(remaining()>0&&S.mandate){const t=debitOnce(true); if(!t) break; k++; sum+=t.amt}
    if(k){ sendWA(WA.final()); } save(); render(); toast(`تم خصم ${k} قسطاً (${N(sum)} ر.ع)`)},
  prog(el){const b=el.dataset.b; S.done[b]=Math.min(100,el.dataset.v!=null?Math.max(S.done[b],+el.dataset.v):S.done[b]+10); notify(['gov'],'تحديث بناء',`${BLDG[b].name}: ${S.done[b]}%.`); save(); render()},
  complete(el){const b=(el&&el.dataset.b)||bOf(); S.done[b]=100; notify(['gov'],'اكتمال بناء',`${BLDG[b].name} مكتمل.`); save(); render(); toast(`اكتمل بناء ${BLDG[b].name}`)},
  approveContract(){S.contractOk=true; save(); toast('تم تسجيل العقد'); render()},
  requestOwn(){S.own=1; notify(['gov'],'طلب تسجيل ملكية',`الشقة ${uNo(S.unit)} · ${uname()}.`); save(); sendWA(WA.ownReq()); render()},
  register(){S.contractOk=true; S.own=2; S.deed='OM-MCT-2026-'+String(Date.now()).slice(-6); S.deedDate=today(); save(); sendWA(WA.owned()); toast('تم تسجيل الملكية'); render()},
  reset(){stopAuto(); try{localStorage.removeItem(KEY)}catch(e){} S=fresh(); S.screen='login'; render(true)}
};
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-act]'); if(a){ if(a.disabled) return; e.preventDefault(); (A[a.dataset.act]||(()=>{}))(a); return; }
  const g=e.target.closest('[data-go]'); if(g){ e.preventDefault(); go(g.dataset.go,g.dataset.p||null); }
});
document.addEventListener('DOMContentLoaded',()=>render(true));
