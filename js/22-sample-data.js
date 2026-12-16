/* ===================== starting appointments and requests for each developer ===================== */
(function(){
const V=2; if((S.seedDemo||0)>=V) return;
const iso=d=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const workDays=(from,n,dir)=>{ const r=[]; const d=new Date(); d.setDate(d.getDate()+from); while(r.length<n){ if(d.getDay()<=4) r.push(new Date(d)); d.setDate(d.getDate()+(dir||1)) } return r };
const stamp=(d,t)=>`${iso(d)} · ${t}`;
const TYPES=['site','show','office','video'];
const TIMES=['09:30','10:00','11:00','11:30','13:30','14:00','15:00','15:30'];
const NOTES=['أبغى أشوف الإطلالة من الطابق الرابع','بجيب معي الوالد','عندي سؤال عن خطة السداد عبر الراتب','أبغى أقارن بين المفروشة وغير المفروشة','','أفضّل لو المهندس موجود',''];
const REQS=[
  ['ask','موعد التسليم المتوقع','السلام عليكم، متى التسليم المتوقع للمبنى؟ وهل فيه تأخير عن الجدول؟',['وعليكم السلام، التسليم في الموعد المعلن. نسبة الإنجاز الحالية موجودة في صفحة تقدّم البناء.'],'replied'],
  ['change','تغيير لون المطبخ','أبغى أغيّر لون خزائن المطبخ إلى رمادي فاتح بدل البيج. كم التكلفة؟',[],'new'],
  ['ask','مواقف السيارات','كم موقف مخصص لكل شقة؟ وهل المواقف مغطاة؟',[],'new'],
  ['complaint','تأخر الرد على الاستفسار','أرسلت استفسار قبل أسبوعين عن عقد الصيانة وما وصلني رد.',['نعتذر عن التأخير. عقد الصيانة سنة كاملة بعد التسليم، والتفاصيل في المستندات.'],'replied'],
  ['change','إضافة نقطة كهرباء في الصالة','أحتاج نقطة كهرباء إضافية جنب النافذة في الصالة.',['تمت الموافقة. التكلفة 45 ر.ع وتنضاف لآخر قسط.'],'approved'],
  ['ask','صلاحية التمويل البنكي','هل المشروع معتمد عند البنوك للتمويل السكني؟',[],'new']];
function buyersOf(pids){ const L=[]; Object.keys(BLDG).forEach(b=>{ if(!pids.includes(BLDG[b].p)) return; for(let n=1;n<=20;n++){ const id=`${b}-${n}`, x=window.buyerOf?buyerOf(id):null; if(x&&!x.real) L.push({id,...x}) } }); return L }
const byCR={}; Object.entries(PROJECTS).forEach(([p,o])=>(byCR[o.cr]=byCR[o.cr]||[]).push(p));
S.appts=(S.appts||[]).filter(a=>!a.seed); S.reqs=(S.reqs||[]).filter(r=>!r.seed);
let ai=0, ri=0;
Object.entries(byCR).forEach(([cr,pids],ci)=>{ const B=buyersOf(pids); if(!B.length) return;
  const up=workDays(0,6), past=workDays(-1,3,-1);
  up.forEach((d,i)=>{ const x=B[(i*3+ci)%B.length], pid=BLDG[x.id.split('-')[0]].p, t=TIMES[(i*2+ci)%TIMES.length], ty=TYPES[(i+ci)%4];
    const a={id:'APT-'+String(410000+ai++),pid,unit:x.id,type:ty,date:iso(d),time:t,guests:1+(i%3),note:NOTES[(i+ci)%NOTES.length],by:'seed:'+x.id,name:x.name,phone:x.phone,st:'booked',created:stamp(past[0],'10:12'),log:[{t:'تم الحجز',at:stamp(past[i%3],'09:4'+i)}],seed:true};
    if(i===2){ const nd=up[4]; a.st='proposed'; a.prop={date:iso(nd),time:'11:00',why:'تعارض مع زيارة تفتيش في الموقع'}; a.log.push({t:'اقترح المطوّر موعداً آخر',at:stamp(past[0],'14:20')}) }
    S.appts.push(a) });
  past.forEach((d,i)=>{ const x=B[(i*5+ci+7)%B.length], pid=BLDG[x.id.split('-')[0]].p;
    S.appts.push({id:'APT-'+String(410000+ai++),pid,unit:x.id,type:TYPES[(i+2)%4],date:iso(d),time:TIMES[(i+3)%TIMES.length],guests:2,note:'',by:'seed:'+x.id,name:x.name,phone:x.phone,st:i===2?'noshow':'done',created:stamp(d,'08:00'),log:[{t:'تم الحجز',at:stamp(d,'08:00')},{t:i===2?'لم يحضر المستثمر':'تم الحضور',at:stamp(d,'16:00')}],seed:true}) });
  REQS.forEach(([type,title,text,replies,st],i)=>{ const x=B[(i*4+ci+2)%B.length], d=past[i%3];
    const th=[{from:'inv',t:text,at:stamp(d,'09:1'+i)}].concat(replies.map(t=>({from:'dev',t,at:stamp(d,'13:3'+i)})));
    S.reqs.push({id:'REQ-'+String(720000+ri++),by:'seed:'+x.id,name:x.name,unit:x.id,type,title,st,at:iso(d),thread:th,seed:true}) }) });
S.seedDemo=V; save();
})();

/* ===================== sample signed contracts for the Ministry (two still waiting for its decision) ===================== */
(function(){
if(S.seedC>=1) return;
const P=[['سالم بن حمد الرواحي','99123456','10482736'],['مريم بنت خالد الكندي','92234567','11593847'],['يوسف بن ناصر البلوشي','93345678','12604958'],['شيخة بنت سعيد الهنائي','94456789','13715069'],['بدر بن علي المعمري','95567890','14826170'],['هلال بن سيف العامري','96678901','15937281']];
const cands=[]; ['D','E','A','F','J','K'].forEach(b=>{ if(!BLDG[b]) return; for(let n=1;n<=20;n++){ const s=unitSt(b,n); if((s==='sold'||s==='res')&&cands.length<24) cands.push(`${b}-${n}`) } });
const pick=[cands[0],cands[3],cands[6],cands[9],cands[12],cands[15]].filter(Boolean);
const day=k=>{ const d=new Date(); d.setDate(d.getDate()-k); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}` };
pick.forEach((unit,i)=>{ const [name,ph,civil]=P[i], k='968'+ph; if(S.users[k]) return;
  S.users[k]={name,phone:'+968 '+ph.slice(0,4)+' '+ph.slice(4),civil,created:new Date().toISOString(),demo:true,apts:[{unit,finish:'bare',selFinish:'bare',reserved:false,signed:false,signDate:null,contractOk:false,downPaid:false,mandate:false,months:0,txns:[],own:0,deed:null,deedDate:null,wa:[],waSeen:0,lastApi:null,plan:null,pf:null,due:null,late:0,extras:0,tourRoom:null,tourFin:null,lockP:null}],cur:0};
  withUser(k+'#0',()=>{ S.reserved=true; S.lockP=priceOf(unit,'bare'); S.signed=true; S.signDate=day(30-i*4);
    if(i<4){ S.contractOk=true; const t=addTxn('down',down()); t.date=day(28-i*4); S.downPaid=true; S.mandate=i!==3;
      for(let m=0;m<(i===0?5:i===1?3:i===2?2:0);m++){ const x=addTxn('debit',500,m+1); x.date=day(25-i*4-m*7) } } }) });
S.seedC=1; save();
})();
/* ===================== ready example: a finished building with owners at every ownership stage ===================== */
(function(){
if(S.seedK>=1||!BLDG.L) return;
const day=k=>{ const d=new Date(); d.setDate(d.getDate()-k); return today?(()=>{const t=new Date(d);return t.toLocaleDateString('ar-OM-u-nu-latn',{day:'numeric',month:'long',year:'numeric'})})():d.toISOString().slice(0,10) };
const sold=[]; for(let n=1;n<=20;n++){ if(unitSt('L',n)==='sold') sold.push('L-'+n) }
const P=[['فيصل بن سعيد الحبسي','97112233','16048213',true,false],['نورة بنت عبدالله الريامي','97223344','17159324',true,false],['خالد بن محمد الشكيلي','97334455','18260435',false,false],['عائشة بنت سالم البوسعيدي','97445566','19371546',true,true]];
P.forEach(([name,ph,civil,key,deed],i)=>{ const unit=sold[i]; if(!unit) return; const k='968'+ph; if(S.users[k]) return;
  S.users[k]={name,phone:'+968 '+ph.slice(0,4)+' '+ph.slice(4),civil,created:new Date().toISOString(),demo:true,apts:[{unit,finish:'bare',selFinish:'bare',reserved:false,signed:false,signDate:null,contractOk:false,downPaid:false,mandate:false,months:0,txns:[],own:0,deed:null,deedDate:null,wa:[],waSeen:0,lastApi:null,plan:null,pf:null,due:null,late:0,extras:0,tourRoom:null,tourFin:null,lockP:null,keyGot:false,keyAt:null}],cur:0};
  withUser(k+'#0',()=>{ S.reserved=true; S.lockP=priceOf(unit,'bare'); S.signed=true; S.contractOk=true; S.downPaid=true; S.mandate=true;
    addTxn('down',down()); addTxn('extra',remaining());
    if(key){ S.keyGot=true; S.keyAt=day(6-i) }
    if(deed){ S.own=2; S.deed='OM-MCT-2026-'+String(431907+i); S.deedDate=day(2); S.deedGot=true } }) });
S.done.L=100;
S.blog=S.blog||{}; S.blog.L=[
  {at:day(9),p:100,t:'اكتمال المبنى واستلام شهادة إتمام البناء من البلدية',v:false},
  {at:day(24),p:96,t:'تركيب المصاعد واختبارها، وتشطيب المداخل',v:false},
  {at:day(45),p:90,t:'أعمال الدهان النهائي والأبواب الداخلية',v:false},
  {at:day(70),p:82,t:'تركيب الألمنيوم والزجاج للواجهات',v:false},
  {at:day(100),p:70,t:'تمديدات الكهرباء والسباكة لكل الطوابق',v:false},
  {at:day(140),p:55,t:'صب سقف الطابق الأخير',v:false},
  {at:day(200),p:30,t:'اكتمال الهيكل الخرساني للطوابق الأولى',v:false}];
S.seedK=1; save();
})();
