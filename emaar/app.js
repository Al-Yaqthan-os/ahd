/* إعمار — بوابة الشركات، مع خدمة البيع على الخارطة */
(function(){
'use strict';
const KEY='emaar-shell-v1';
const $=s=>document.querySelector(s);
const esc=s=>String(s==null?'':s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const ar=n=>String(n).replace(/\d/g,d=>'٠١٢٣٤٥٦٧٨٩'[d]);
let S; try{ S=JSON.parse(localStorage.getItem(KEY))||{} }catch(e){ S={} }
S.reqs=S.reqs||[]; S.view=S.view||(S.user?'home':'welcome');
const save=()=>{ try{ localStorage.setItem(KEY,JSON.stringify(S)) }catch(e){} };

/* ---------- icons ---------- */
const P={
shield:'<path d="M12 3l7 3v5c0 4.5-3 8.3-7 9.5C8 19.3 5 15.5 5 11V6l7-3z"/><path d="M9 11.5l2 2 4-4"/>',
bldg:'<rect x="5" y="3" width="14" height="18" rx="1.5"/><path d="M9 7h2M13 7h2M9 11h2M13 11h2M9 15h2M13 15h2M10 21v-3h4v3"/>',
gavel:'<path d="M14 4l6 6M11 7l6 6M12.5 5.5l-5 5 4 4 5-5M9.5 12.5L3 19l2 2 6.5-6.5"/>',
bank:'<path d="M3 9l9-5 9 5M5 9v9M9.5 9v9M14.5 9v9M19 9v9M3 20h18"/>',
brief:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
spark:'<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8L12 3z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8L19 15z"/>',
key:'<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3M14 9l2 2"/>',
left:'<path d="M15 6l-6 6 6 6"/>',right:'<path d="M9 6l6 6-6 6"/>',
home:'<path d="M4 11l8-7 8 7v9H4z"/><path d="M10 20v-6h4v6"/>',
phone:'<path d="M5 4h4l2 5-2.5 1.5a11 11 0 005 5L15 13l5 2v4a2 2 0 01-2 2A16 16 0 013 6a2 2 0 012-2z"/>',
user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/>',
userplus:'<circle cx="10" cy="8" r="4"/><path d="M3 21c1.4-3.8 4-6 7-6s5.6 2.2 7 6M19 8v6M16 11h6"/>',
login:'<path d="M14 4h5v16h-5M10 8l4 4-4 4M14 12H3"/>',
bell:'<path d="M6 16V11a6 6 0 0112 0v5l2 2H4z"/><path d="M10 20a2 2 0 004 0"/>',
pin:'<path d="M12 21s-6-5.5-6-11a6 6 0 0112 0c0 5.5-6 11-6 11z"/><circle cx="12" cy="10" r="2"/>',
check:'<circle cx="12" cy="12" r="8"/><path d="M8.5 12l2.5 2.5 4.5-4.5"/>',
list:'<rect x="5" y="4" width="14" height="17" rx="2"/><path d="M9 4V3h6v1M9 10h6M9 14h6M9 18h3"/>',
x:'<path d="M6 6l12 12M18 6L6 18"/>',mail:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
at:'<circle cx="12" cy="12" r="4"/><path d="M16 12v1.5a2.5 2.5 0 005 0V12a9 9 0 10-3.5 7.1"/>',
search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',scale:'<path d="M12 4v16M6 20h12M4 8h16M7 8l-3 6a3 3 0 006 0L7 8zM17 8l-3 6a3 3 0 006 0l-3-6z"/>',
ext:'<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 01-1 1H5a1 1 0 01-1-1V7a1 1 0 011-1h5"/>',
doc:'<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',lock:'<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
gov:'<path d="M3 10l9-6 9 6M5 10v8M19 10v8M9 10v8M15 10v8M3 20h18"/>',
mega:'<path d="M4 10v4h3l7 4V6L7 10H4z"/><path d="M17 9a4 4 0 010 6M19.5 7a7 7 0 010 10"/>',
crane:'<path d="M4 21h8M6 21V5l10 2M6 5l-2 3h4M16 7v4M14 11h4v3h-4zM12 21v-6h8v6M15 18h2"/>',
globe:'<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17M12 3.5c2.5 2.6 3.5 5.4 3.5 8.5s-1 5.9-3.5 8.5c-2.5-2.6-3.5-5.4-3.5-8.5s1-5.9 3.5-8.5z"/>',
grid4:'<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
cal:'<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16M8 14h1M12 14h1M16 14h1M8 17h1M12 17h1"/>',
eye:'<path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
download:'<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
check2:'<path d="M5 12.5l4.5 4.5L19 7.5"/>',
cert:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M9 8h6M9 12h6M9 16h3"/><circle cx="16" cy="17" r="2.2"/>',logout:'<path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9"/>',
};
const ic=(k,s=20)=>`<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[k]||''}</svg>`;
const img=k=>`assets/${k}.jpg`;

/* ---------- data ---------- */
const PROJECTS=[
 {id:'souwar',title:'مجمّع البركات',loc:'الخوض والحيل · محافظة مسقط',images:['khw','building','r_liv'],
  summary:'نموذج عمراني لمجتمع الأعمال، في موقع حيوي بين الخوض والحيل.',
  desc:'مجمّع البركات .. نموذج عمراني لمجتمع الأعمال.\nيتفرد مشروع مجمّع البركات بموقع حيوي يتوسط مدينتي الخوض والحيل المزدهرتين بالإعمار والأعمال على شارع البركات الحيوي.\nمجمّع البركات مشروع سكني تجاري يتكون من 9 طوابق و9 محلات تجارية و28 وحدة سكنية ومكتبية.',
  dev:'المطوّر أ',escrow:'70101001140903',bank:'صحار الإسلامي',phone:'+968 0000 0001',email:'contact.souwar@example.com',sale:'khw'},
 {id:'nawa',title:'مدى الخوض',loc:'الخوض · محافظة مسقط',images:['mdk','khd','f_liv'],
  summary:'مشروع سكني وتجاري يضم 54 شقة و6 محلات تجارية، مع مرافق سكنية وترفيهية.',
  desc:'مشروع سكني وتجاري يقع في الخوض بمحافظة مسقط، ويضم 54 شقة سكنية موزعة على 9 طوابق، بواقع 6 شقق في كل طابق، بالإضافة إلى 6 محلات تجارية في الطابق الأرضي.\n\nتتميز الشقق بتصميم عصري ومساحات متنوعة وتوزيع عملي وشرفات أنيقة، فيما توفر المحلات خيارات متعددة للأنشطة التجارية والخدمية.\n\nويضم المشروع مسبحاً وصالة رياضية وملعب بادل وجلسات على السطح وحديقة للشواء ومواقف خارجية.\n\nويمتاز موقع المشروع بقربه من جامع السلطان قابوس الأكبر، ولولو البندر، وبرج الصحوة، مع سهولة الوصول إلى مطار مسقط الدولي.',
  dev:'المطوّر ت',escrow:'01616141997004',bank:'Dhofar Islamic Bank',phone:'+968 0000 0002',email:'contact.nawa@example.com',sale:'mdk',
  units:[{t:'شقة سكنية · غرفة واحدة',d:'55.4 م² · غرفة نوم · صالة معيشة · مطبخ · دورتا مياه · شرفة',p:'25,500 ر.ع'}]},
 {id:'ruba',title:'رُبى بوشر',loc:'مسقط · بوشر',images:['rbb','khd_back','f_liv'],summary:'مجمع سكني متكامل مع مرافق خدمية ومساحات خضراء.',
  dev:'المطوّر ب',phone:'+968 0000 0003',email:'contact.ruba-bousher@example.com',sale:'rbb'},
 {id:'marafi',title:'مرافئ بركاء',loc:'جنوب الباطنة · بركاء',images:['mrb','building','r_liv'],summary:'مشروع تطوير متعدد الاستخدامات يجمع الوحدات التجارية والسكنية بإطلالة ساحلية.',
  dev:'المطوّر أ',phone:'+968 0000 0004',email:'contact.marafi-barka@example.com',sale:'mrb'},
 {id:'juman',title:'جمان القرم',loc:'مسقط · القرم',images:['jqm','khw','f_liv'],summary:'فلل سكنية حديثة مصممة وفق معايير البناء والاستدامة في سلطنة عُمان.',
  dev:'المطوّر أ',phone:'+968 0000 0005',email:'contact.juman-qurum@example.com',sale:'jqm'},
 {id:'rawabi',title:'مجمع روابي الخوض',loc:'الخوض · السيب',images:['khd','khd_back','khd_top'],summary:'مجمع سكني من ثلاثة مبانٍ في الخوض بولاية السيب.',
  dev:'المطوّر ب',phone:'+968 0000 0006',email:'contact.rawabi-khoudh@example.com',sale:'khd'},
];
const SERVICES=[
 {k:'licenses',t:'التراخيص والتصاريح',i:'shield',tone:'gold'},
 {k:'projects',t:'المشاريع',i:'bldg',tone:'navy'},
 {k:'auctions',t:'المزادات (البيع وحق الانتفاع)',i:'gavel',tone:'sage'},
 {k:'invest',t:'اختر واستثمر',i:'bank',tone:'gold'},
 {k:'opps',t:'الفرص الاستثمارية',i:'brief',tone:'navy'},
 {k:'suggest',t:'اقترح مشروعك',i:'spark',tone:'sage'},
 {k:'sale',t:'البيع على الخارطة',i:'key',tone:'gold',wide:true,sub:'احجز شقتك بـ 1,000 ر.ع لمدة 7 أيام · عقود مسجّلة · حساب ضمان'},
];
/* licensing services, each tied to an article of the Real Estate Regulation Law (RD 79/2025) */
/* articles of the Real Estate Regulation Law (Royal Decree 79/2025), in plain words */
const LAW={
 a6:['المادة 6','لا إعلان بدون ترخيص','يُحظر الإعلان أو الترويج أو التسويق لأي مشروع إلا بترخيص من الوزارة خاص بكل مشروع.'],
 a8:['المادة 8','المطوّر لازم يكون مرخّصاً','لا يجوز مزاولة التطوير العقاري إلا بترخيص من الوزارة.'],
 a12:['المادة 12','ترخيص لكل مشروع، وكل مرحلة مستقلة','لا يجوز إقامة المشروع إلا بترخيص من الوزارة، وتُعد كل مرحلة مشروعاً مستقلاً.'],
 a13:['المادة 13','سجل المشروعات مفتوح للجمهور','سجل المشروعات متاح لاطلاع الجمهور.'],
 a23:['المادة 23','المطوّر شخص اعتباري','يجب أن يكون المطوّر في مشروعات البيع على الخارطة شخصاً اعتبارياً.'],
 a24:['المادة 24','العقد يبيّن حقوق الطرفين','يلتزم المطوّر بإعداد عقد البيع على الخارطة متضمناً حقوق والتزامات المطوّر والمشتري.'],
 a25:['المادة 25','لا تنتقل الملكية إلا بالعقد المعتمد','يقع باطلاً أي عقد يتضمن نقل ملكية الوحدة قبل إتمام بناء المشروع، إلا عقد البيع على الخارطة المعتمد.'],
 a29:['المادة 29','حساب ضمان لكل مشروع ومرحلة','يفتح المطوّر حساباً باسم المشروع في مصرف مرخص، وحساباً مستقلاً لكل مرحلة.'],
 a32:['المادة 32','كشف دوري للحساب','يزوّد المصرف المطوّر بكشف دوري، ويلتزم المطوّر بتزويد الوزارة بنسخة منه.'],
 a37:['المادة 37','فلوسك محمية من دائني المطوّر','لا يجوز الحجز على مبالغ حساب الضمان لصالح دائني المطوّر، ولا يدخل المشروع في الضمان العام عند إفلاسه إلا للوفاء بالتزامات المشروع وحقوق المشترين.'],
 a34:['المادة 34','الوزارة تتحقق من الإنجاز','يجوز للوزارة تعيين استشاري آخر على نفقة المطوّر للتحقق من نسبة الإنجاز، وإبلاغ المصرف بوقف الصرف.'],
 a63:['المادة 63','عقوبات المخالفة','السجن من سنة إلى 3 سنوات وغرامة من 10,000 إلى 100,000 ر.ع أو إحداهما، على مزاولة التطوير أو الترويج دون ترخيص، أو سحب الدفعات من الحساب بالمخالفة، أو تقديم بيانات غير صحيحة.'],
 a18:['المادة 18','ضمان العيوب 10 سنوات','يضمن المطوّر العيوب الجوهرية في البناء أو الهيكل أو البنية التحتية لمدة 10 سنوات من التسليم.'],
 a28:['المادة 28','إذا تعثّر المشروع','يقدّم الاستشاري للوزارة تقريراً خلال 30 يوماً من التعثر، وتدرس الوزارة الأسباب وتعالجها أو تحيل الأمر إلى المحكمة المختصة.'],
};
/* licensing services: wording, attachments and fees from the Emaar portal's licence catalogue */
const LICENSES=[
 {id:'practice',type:'lic',t:'ترخيص ممارسة تطوير عقاري',fee:0,icon:'cert',img:'khw',att:['ترخيص بلدي ساري المفعول'],dur:'7 أيام',
  about:'ترخيص ممارسة التطوير العقاري وفق اشتراطات نظام حساب الضمان لمشروعات التطوير العقاري.',
  elig:'يشترط أن تكون لدى الشركة القدرة والملاءة المالية وأن تضيف نشاط التطوير العقاري إلى سجلها التجاري.',
  req:['الترخيص البلدي للنشاط.'],
  conds:['أن تكون لدى الشركة القدرة والملاءة المالية.','إضافة نشاط التطوير العقاري رقم 711008 في السجل التجاري.','سداد الرسوم المقررة وتقديم أي مستندات أو بيانات تطلبها الجهة المختصة.'],
  src:'https://gov.om/ar/w/get-real-estate-development-activity-license',law:['a8','a23','a63']},
 {id:'project',type:'lic',t:'ترخيص مشروع تطوير عقاري مع وجود إباحة البناء',fee:200,icon:'crane',img:'jqm',dur:'7 أيام',
  about:'ترخيص مشروع تطوير عقاري مع إرفاق إباحة البناء والمستندات المعتمدة للمشروع.',
  list:['يشترط الحصول على ترخيص ممارسة نشاط التطوير العقاري واستخراج إباحة البناء قبل التقديم.','إباحة البناء الصادرة للمشروع.','سند الملكية والرسم المساحي المحدث (أو عقد الانتفاع الموثق من أمانة السجل العقاري).','المخططات المعمارية المعتمدة من وزارة الإسكان والتخطيط العمراني والبلدية.','جدول مساحات الوحدات في المشروع أو المرحلة.','اتفاقية الاستشاري المشرف مع جدول مراحل التنفيذ وتكلفة المشروع.','الكتيب التسويقي للمشروع المباع على الخارطة.','نموذج عقد البيع على الخارطة مطابقًا للخرائط والمساحات مع دراسة الجدوى المبدئية.','تقرير تثمين أرض المشروع (أو ما يثبت إيداع 20% من قيمة المشروع أو تنفيذ أعمال إنشائية بالقيمة نفسها).','يصدر من الخدمة خطاب فتح حساب الضمان الخاص بالمشروع موجّهًا إلى البنوك والمؤسسات التمويلية.','تُقدّم المستندات المعتمدة للمشروع، بما فيها إباحة البناء.'],
  req:['إباحة البناء الصادرة للمشروع.','سند الملكية والرسم المساحي المحدث (أو عقد الانتفاع الموثق من أمانة السجل العقاري).','المخططات المعمارية المعتمدة من وزارة الإسكان والتخطيط العمراني والبلدية.','جدول مساحات الوحدات في المشروع أو المرحلة.','اتفاقية الاستشاري المشرف مع جدول مراحل التنفيذ وتكلفة المشروع.','الكتيب التسويقي للمشروع المباع على الخارطة.','نموذج عقد البيع على الخارطة مطابقًا للخرائط والمساحات مع دراسة الجدوى المبدئية.','تقرير تثمين أرض المشروع (أو ما يثبت إيداع 20% من قيمة المشروع أو تنفيذ أعمال إنشائية بالقيمة نفسها).'],conds:[],
  law:['a12','a24','a29','a34']},
 {id:'advertising',type:'per',t:'تصريح الإعلان عن عقارات محلية داخل سلطنة عمان',fee:200,icon:'mega',img:'mrb',dur:'يومان',
  list:['تُتاح المشاريع الحاصلة على ترخيص تطوير معتمد وإباحة بناء وحساب ضمان مفتوح فقط.','نسخة من الإعلانات التسويقية للمشروع','يجب أن يتضمن ملف المرفق جميع التصاميم الإعلانية المزمع نشرها، بصيغة PDF فقط.','يكون الإعلان عبر الصحف والمجلات أو اللوحات الإعلانية أو وسائل التواصل الاجتماعي.','يسري التصريح لمدة 3 أشهر من تاريخ الإصدار.','يصدر تصريح مستقل لكل مشروع.','تُسدد الرسوم قبل الاعتماد النهائي.'],
  about:'تصريح الإعلان عن عقارات محلية داخل السلطنة لمشروع خاضع لنظام البيع على الخارطة.',
  elig:'تُتاح المشاريع الحاصلة على ترخيص تطوير معتمد وإباحة بناء وحساب ضمان مفتوح فقط.',
  req:['نسخة من الإعلانات التسويقية للمشروع.'],
  conds:['يجب الحصول على ترخيص مشروع تطوير عقاري وفتح حساب ضمان لدى مصرف مرخص.','يجب أن يتضمن ملف نسخة الإعلانات التسويقية جميع التصاميم المزمع نشرها، بصيغة PDF فقط.','يكون الإعلان عبر الصحف والمجلات أو اللوحات الإعلانية أو وسائل التواصل الاجتماعي.','يسري التصريح لمدة 3 أشهر من تاريخ الإصدار.','يصدر تصريح مستقل لكل مشروع.','تُسدد الرسوم قبل الاعتماد النهائي.'],
  src:'https://gov.om/ar/w/get-a-permit-to-advertise-local-properties-within-the-sultanate-of-oman',law:['a6','a12','a29','a63']},
 {id:'local-project',type:'per',t:'تصريح عرض عقارات محلية داخل سلطنة عمان لكل مشروع',fee:500,icon:'bldg',img:'rbb',dur:'يومان',
  about:'تصريح لعرض عقار محلي مرتبط بمشروع واحد، عبر الأكشاك أو المعارض والمؤتمرات.',
  list:['للمطور العقاري أو الوسيط العقاري المرخص له بترخيص مزاولة نشاط سارٍ، بعد تسجيل المشروع ووجود ترخيص مشروع تطوير عقاري وحساب ضمان مفتوح.','نسخة من الإعلانات التسويقية للمشروع','المستفيد: المطور العقاري أو الوسيط العقاري المرخص له.','الجهة المختصة: مركز خدمات التطوير العقاري.','يلزم سريان ترخيص مزاولة النشاط للمطور أو الوسيط، وتسجيل المشروع ووجود ترخيص مشروع تطوير عقاري وحساب ضمان مفتوح للمشروع أو المرحلة.','تُجهّز الإعلانات التسويقية بصيغة PDF وتُستكمل بيانات الشركة المنظمة للمعرض.','تُسدد رسوم التصريح قبل الاعتماد النهائي.','مدة سريان التصريح 3 أشهر، ويصدر لمشروع واحد فقط.','مدة البت في الطلب يومان.'],
  req:['نسخة من الإعلانات التسويقية للمشروع'],conds:[],
  law:['a6','a12','a29','a63']},
 {id:'project-escrow',type:'lic',t:'ترخيص مشروع تطوير عقاري (حساب الضمان)',fee:200,icon:'shield',img:'mdk',dur:'7 أيام',
  about:'هو ترخيص يطلبه المطور العقاري المعتمد لترخيص مشروع تطوير عقاري وفتح حساب الضمان للمشروع قبل البدء في مرحلة التسويق والترويج للمشروع.',
  req:['سند الملكية والرسم المساحي المحدث.','اتفاقية عقد الانتفاع الموثقة من أمانة السجل العقاري، إذا لم تكن الأرض مملوكة لشركة التطوير العقاري.','المخططات المعمارية المبدئية للمشروع المعتمدة من وزارة الإسكان والتخطيط العمراني والبلدية.','جدول مساحات الوحدات في المشروع أو المرحلة.','اتفاقية الاستشاري المشرف على المشروع، مع جدول مراحل التنفيذ وتكلفة المشروع.','الكتيب التسويقي للمشروع المباع على الخارطة.','نموذج عقد البيع على الخارطة بين المطور والمشتري، مطابقًا للخرائط والتصاميم والمساحات، مع دراسة الجدوى المبدئية للمشروع.','تعهد باستخراج إباحة البناء للمشروع خلال 6 أشهر من الحصول على التراخيص، مع إمكانية تمديدها 6 أشهر إضافية كحد أقصى.','خطاب بالمعلومات المطلوبة في المادة (13)، الفقرة (ج)، من اللائحة التنفيذية رقم 72/2019 لحساب الضمان لمشروعات التطوير العقاري.','تخويل الجهة المختصة إبلاغ المصرف المرخص كتابيًا بالامتناع عن صرف دفعات من حساب الضمان وفق المادة (8)، الفقرة (ز)، من اللائحة التنفيذية رقم 72/2019.','تقرير تثمين الأرض إذا لم يرغب المطور في إيداع 20% من قيمة المشروع أو تنفيذ أعمال إنشائية بالقيمة نفسها.','نظام إدارة العقار المشترك، موضحًا الأجزاء المشتركة والمفرزة وإمكانية إدارة جمعية الملاك بعد اكتمال المشروع، لمراجعته واعتماده من الوزارة.'],
  conds:['يطلب الترخيص المطور العقاري المعتمد قبل البدء في تسويق المشروع والترويج له.','يُرفق تقرير تثمين الأرض إذا لم يختر المطور إيداع 20% من قيمة المشروع أو تنفيذ أعمال إنشائية بالقيمة نفسها.','يتعهد المطور باستخراج إباحة البناء خلال 6 أشهر من الترخيص، مع تمديد أقصاه 6 أشهر إضافية.'],
  law:['a29','a32','a37','a24']},
 {id:'international-project',type:'per',t:'تصريح عرض عقارات دولية داخل سلطنة عمان لكل مشروع',fee:10000,icon:'globe',img:'building',dur:'7 أيام',
  about:'تصريح لعرض عقار دولي داخل سلطنة عمان وفق الاشتراطات والاعتمادات اللازمة.',
  list:['يكون العقار مكتمل البناء وصادرًا له ما يلزم من تراخيص واشتراطات في دولة العقار.','جميع المستندات المتعلقة بالعقار معتمدة من سفارة سلطنة عمان في دولة العقار.','يكون العقار مكتمل البناء وصادرًا له جميع التراخيص والاشتراطات اللازمة من دولة العقار.','تُقدّم المستندات معتمدة من سفارة سلطنة عمان في دولة العقار.','مدة التصريح 3 أشهر.','يكون العرض عبر الأكشاك أو المعارض أو مكاتب الوساطة العقارية أو شركات التسويق أو المؤتمرات أو وسائل التواصل الاجتماعي.'],
  req:['جميع المستندات المتعلقة بالعقار معتمدة من سفارة سلطنة عمان في دولة العقار.'],conds:[],
  law:['a6','a63']},
 {id:'international-no-sale',type:'per',t:'تصريح عرض عقارات دولية بدون بيع',fee:500,icon:'globe',img:'khd_back',dur:'7 أيام',
  about:'تصريح للمؤسسة الراغبة في عرض عقار دولي داخل سلطنة عمان دون بيع.',
  list:['تُقدّم المؤسسة المستندات المطلوبة معتمدة من دولة العقار.','السجل التجاري للشركة المنظمة.','شهادة السجل التجاري المعتمدة في دولة العقار.','إباحة البناء من الجهة المعنية في دولة العقار.','ملكية الأرض المعتمدة في دولة العقار.','الرسم المساحي للمشروع المعتمد في دولة العقار.','نموذج عقد البيع المعتمد في دولة العقار.','حساب ضمان أو ما يثبت وجود حساب ضمان في دولة العقار.','نسخة من الإعلانات التسويقية للمشروع.','تُقدّم المستندات المطلوبة معتمدة من دولة العقار.','يقتصر التصريح على عرض العقار الدولي داخل سلطنة عمان دون بيع.'],
  req:['السجل التجاري للشركة المنظمة.','شهادة السجل التجاري المعتمدة في دولة العقار.','إباحة البناء من الجهة المعنية في دولة العقار.','ملكية الأرض المعتمدة في دولة العقار.','الرسم المساحي للمشروع المعتمد في دولة العقار.','نموذج عقد البيع المعتمد في دولة العقار.','حساب ضمان أو ما يثبت وجود حساب ضمان في دولة العقار.','نسخة من الإعلانات التسويقية للمشروع.'],conds:[],
  law:['a6','a63']},
 {id:'banks',type:'per',t:'تسجيل البنوك والمؤسسات التمويلية',fee:1000,icon:'bank',img:'mrb',cat:'البنوك والمؤسسات التمويلية',dur:'غير محددة في المصدر',
  about:'تؤهل البنوك والمؤسسات التمويلية لفتح حسابات الضمان وتقديم خدماتها للمشاريع الخاضعة لنظام حساب الضمان وبيع الوحدات على الخارطة.',
  list:['البنوك والمؤسسات التمويلية.','الإثباتات الشخصية.'],req:['الإثباتات الشخصية.'],conds:[],
  law:['a29','a32','a37']},
 {id:'companies',type:'per',t:'تسجيل الشركات والمؤسسات',fee:500,icon:'bldg',img:'khw',dur:'غير محددة في المصدر',
  about:'تؤهل شهادة التسجيل المكاتب الاستشارية الهندسية وشركات المقاولات والتأمين وتدقيق الحسابات لتقديم خدماتها في مشاريع حساب الضمان.',
  list:['المكاتب الاستشارية الهندسية وشركات المقاولات والتأمين وتدقيق الحسابات، مع السجل التجاري بالتخصص المطلوب.','شهادة الانتساب.'],req:['السجل التجاري بالتخصص المطلوب.','شهادة الانتساب.'],conds:[],
  law:['a34','a28','a18']},
];
const feeTxt=f=>f?`${f.toLocaleString('en-US')} ر.ع`:'بدون رسوم';
const OFFICIAL={
 sale:{t:'مزادات البيع',b:'تصفّح الإعلانات والشروط المنشورة عبر البوابة الحكومية. لا تُرسل هذه المنصة عروض مزايدة.',h:'https://gov.om/ar'},
 use:{t:'مزادات حق الانتفاع',b:'تصفّح وصف الخدمة وشروطها من المصدر الحكومي. لا تُرسل هذه المنصة طلبات المشاركة.',h:'https://gov.om/w/request-for-granting-the-right-of-use-contract-for-the-tatweer-platform-tender-'},
 invest:{t:'اختر واستثمر',b:'راجع وصف الخدمة والاشتراطات المنشورة في البوابة الحكومية. لا تُرسل إعمار طلبات مشاركة في هذه الخدمة.',h:'https://gov.om/w/request-a-usufruct-contract-in-tatweer-platform-'},
 suggest:{t:'اقترح مشروعك',b:'راجع وصف الخدمة والاشتراطات المنشورة في البوابة الحكومية. لا تستقبل إعمار مقترحات مشاريع عبر هذا العرض.',h:'https://gov.om/w/get-a-usufruct-contract-on-the-tatweer-platform-suggest-your-project-'},
 opps:{t:'الفرص الاستثمارية',b:'راجع وصف الفرصة والاشتراطات المنشورة في البوابة الحكومية. لا تُرسل إعمار طلبات مشاركة في هذه الخدمة.',h:'https://gov.om/w/get-a-usufruct-contract-for-investment-opportunities'},
};

/* ---------- navigation ---------- */
const go=(view,param)=>{ S.prev=S.prev||[]; if(S.view!==view||S.param!==param) S.prev.push([S.view,S.param]); S.view=view; S.param=param; S.tab=null; save(); render(true) };
const back=()=>{ const p=(S.prev||[]).pop(); if(p){ S.view=p[0]; S.param=p[1] } else S.view=S.user?'home':'welcome'; save(); render(true) };
const toast=m=>{ const t=$('#toast'); t.textContent=m; t.classList.add('on'); clearTimeout(toast.t); toast.t=setTimeout(()=>t.classList.remove('on'),2600) };
const sheet=o=>{ S.sheet=o; render() };
const needLogin=(title,body)=>sheet({t:title,b:body||`للمتابعة في ${title} سجّل الدخول أو أنشئ حساباً.`,login:true});

/* ---------- screens ---------- */
const V={};
const topbar=(title,withBack)=>`<header class="tb">${withBack?`<button class="tb-b plain" data-act="back" aria-label="رجوع">${ic('right',22)}</button>`:'<span class="tb-s"></span>'}
  ${title?`<strong class="tb-t">${esc(title)}</strong>`:`<button class="brand" data-go="home"><b>إعمار</b><small>للتطوير والاستثمار العقاري</small></button>`}
  <button class="tb-b" data-act="notifs" aria-label="الإشعارات">${ic('bell',17)}${S.user&&S.reqs.some(r=>!r.seen)?'<i class="dot"></i>':''}</button></header>`;

V.welcome=()=>({nav:false,body:`<main class="ws" dir="rtl" data-testid="page-welcome"><div class="ws-content">
  <section class="ws-hero" aria-labelledby="ws-title"><div class="ws-visual"><img src="assets/welcome-building.webp" alt="مبنى معماري حديث ومخطط هندسي" class="ws-img" decoding="async"></div>
   <div class="ws-copy"><h1 id="ws-title">مرحبًا بك في التطوير العقاري</h1></div></section>
  <section class="ws-actions" aria-label="خيارات الدخول">
   <button class="ws-choice ws-primary" data-go="login"><span class="ws-ic">${ic('login',18)}</span><span class="ws-cp"><strong>تسجيل الدخول</strong><small>لديك حساب بالفعل.</small></span></button>
   <button class="ws-choice ws-ivory" data-go="register"><span class="ws-ic">${ic('userplus',18)}</span><span class="ws-cp"><strong>إنشاء حساب</strong><small>ابدأ باستخدام بوابة الشركات.</small></span></button>
   <button class="ws-choice ws-ivory" data-act="guest"><span class="ws-ic">${ic('bldg',18)}</span><span class="ws-cp"><strong>الدخول كزائر</strong><small>استعرض المعلومات والخدمات العامة.</small></span></button>
  </section></div></main>`});

const authForm=(mode)=>{ const p=S.pending;
  if(p&&p.mode===mode&&p.needName) return `<form class="form" id="fName" novalidate>
   <p class="muted">تم التحقق من الرقم <b dir="ltr">+968 ${esc(p.phone)}</b>. هذا الرقم جديد، أكمل بياناتك.</p>
   <label class="fld"><span>الاسم الكامل</span><input id="nm2" class="in" autocomplete="name" placeholder="مثال: سالم بن خلفان الحارثي"></label>
   <label class="fld"><span>اسم المؤسسة (اختياري)</span><input id="co2" class="in"></label>
   <span class="err" id="en"></span><button class="btn" type="submit">متابعة</button></form>`;
  if(p&&p.mode===mode) return `<form class="form" id="fOtp" novalidate>
   <p class="muted">أرسلنا رمزاً من 4 أرقام إلى <b dir="ltr">+968 ${esc(p.phone)}</b></p>
   ${mode==='register'&&!p.name?'':''}
   <label class="fld"><span>رمز التحقق</span><input id="otp" class="in otp" inputmode="numeric" maxlength="4" placeholder="••••" autocomplete="one-time-code"></label>
   <button class="otp-show" type="button" data-act="otpfill"><small>رمز التحقق</small><b dir="ltr">${p.code}</b><small>اضغط لإدخاله</small></button>
   <span class="err" id="eo"></span>
   <button class="btn" type="submit">تحقق ودخول</button>
   <button class="link" type="button" data-act="rephone">تغيير الرقم</button></form>`;
  return `<form class="form" id="fPh" data-mode="${mode}" novalidate>
   ${mode==='register'?`<label class="fld"><span>الاسم الكامل</span><input id="nm" class="in" autocomplete="name" placeholder="مثال: سالم بن خلفان الحارثي"></label>
   <label class="fld"><span>اسم المؤسسة (اختياري)</span><input id="co" class="in" placeholder="اسم الشركة كما في السجل التجاري"></label>`:''}
   <label class="fld"><span>رقم الهاتف</span><div class="ph"><span dir="ltr">+968</span><input id="ph" class="in" inputmode="numeric" maxlength="8" placeholder="9XXXXXXX" dir="ltr"></div></label>
   <span class="err" id="ep"></span>
   ${mode==='register'?`<label class="chk"><input type="checkbox" id="tr"> أوافق على شروط الاستخدام وسياسة الخصوصية.</label>`:''}
   <button class="btn" type="submit">إرسال رمز التحقق</button>
   <button class="link" type="button" data-go="${mode==='login'?'register':'login'}">${mode==='login'?'ما عندك حساب؟ أنشئ حساباً':'عندك حساب؟ سجّل الدخول'}</button></form>`};
V.login=()=>({nav:false,body:`${topbar('تسجيل الدخول',true)}<div class="pad"><div class="card"><h2>أهلاً بعودتك</h2><p class="muted">سجّل الدخول برقم هاتفك المسجّل.</p>${authForm('login')}</div></div>`});
V.register=()=>({nav:false,body:`${topbar('إنشاء حساب',true)}<div class="pad"><div class="card"><h2>حساب جديد</h2><p class="muted">حساب واحد لخدمات إعمار وخدمة البيع على الخارطة.</p>${authForm('register')}</div></div>`});

const projCard=(p,i,dup)=>`<button class="pc" data-go="project" data-p="${p.id}" data-i="${i}" ${dup?'tabindex="-1" aria-hidden="true"':''} aria-label="تفاصيل مشروع ${esc(p.title)}">
  <img src="${img(p.images[0])}" alt="" draggable="false"><span class="st">${ic('check',12)}مشروع مرخص</span>
  <span class="ov"><b>${esc(p.title)}</b><small>${ic('pin',11)}${esc(p.loc)}</small></span></button>`;
/* cards run right-to-left in reading order inside a left-to-right scroller, twice, so the strip loops without a seam */
const projSet=dup=>PROJECTS.map((p,i)=>projCard(p,i,dup)).reverse().join('');
V.home=()=>({nav:'home',body:`${topbar()}<div class="scroll home">
  <section class="sec"><h2>المشاريع المرخصة للبيع على الخارطة</h2>
   <div class="car" id="car" dir="ltr" aria-label="المشاريع المرخصة"><div class="track" id="track"><div class="set" id="set1">${projSet(false)}</div><div class="set" aria-hidden="true">${projSet(true)}</div></div></div>
   <div class="dots" id="dots" role="group" aria-label="التنقل بين المشاريع">${PROJECTS.map((p,i)=>`<button class="${i===(S.ci||0)?'on':''}" data-i="${i}" aria-label="عرض ${esc(p.title)}"></button>`).join('')}</div></section>
  <section class="sec"><h2>الخدمات العقارية</h2><div class="grid">${SERVICES.map(s=>`<button class="sv ${s.tone}${s.wide?' wide':''}" data-act="svc" data-k="${s.k}" aria-label="${s.t}">
    <span class="si">${ic(s.i,18)}</span><span class="sc"><b>${s.t}</b></span><span class="sa">${ic('left',13)}</span></button>`).join('')}</div></section>
 </div>`});

V.project=()=>{ const p=PROJECTS.find(x=>x.id===S.param)||PROJECTS[0], tab=S.tab||'desc', pi=S.pi||0;
 const tabs=[['desc','الوصف'],['loc','الموقع'],['photos','الصور'],['contact','التواصل']];
 const q=encodeURIComponent(p.loc.replace(' · ','، ')+'، سلطنة عمان');
 let c='';
 if(tab==='desc') c=`<article class="card"><h2>${esc(p.title)}</h2><p class="long">${esc(p.desc||p.summary)}</p></article>
   ${(p.escrow||p.bank||p.dev)?`<div class="facts">${p.escrow?`<div class="card fact"><small>رقم حساب الضمان</small><b dir="ltr">${p.escrow}</b></div>`:''}${p.bank?`<div class="card fact"><small>اسم البنك</small><b dir="ltr">${esc(p.bank)}</b></div>`:''}${p.dev?`<div class="card fact"><small>المطوّر</small><b>${esc(p.dev)}</b></div>`:''}</div>`:''}
   ${(p.units||[]).map(u=>`<article class="card unit"><img src="${img(p.images[0])}" alt=""><div><span class="tag">وحدة متاحة</span><h3>${u.t}</h3><p class="muted">${u.d}</p><b class="price">${u.p}</b></div></article>`).join('')}
   ${p.sale?`<div class="card salebox"><div><b>${ic('key',18)} احجز وحدتك في هذا المشروع</b><small>اختر الشقة واحجزها مبدئياً بـ 1,000 ر.ع لمدة 7 أيام، بعقد مسجّل لدى وزارة الإسكان.</small></div><button class="btn gold" data-act="sale" data-p="${p.sale}">الوحدات والحجز</button></div>`
     :`<div class="card salebox muted-box"><small>وحدات هذا المشروع غير مطروحة للحجز في المنصة بعد.</small></div>`}`;
 else if(tab==='loc') c=`<article class="card row">${ic('pin',22)}<div><b>موقع المشروع</b><p class="muted">${esc(p.loc)}</p></div></article>
   <div class="map"><iframe src="https://maps.google.com/maps?q=${q}&z=14&output=embed" title="خريطة ${esc(p.title)}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe></div>
   <p class="note">الخريطة تعرض المنطقة المذكورة، وقد لا تحدد قطعة المشروع بدقة.</p>
   <a class="btn ghost" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noreferrer">${ic('ext',16)} فتح الموقع في الخرائط</a>`;
 else if(tab==='photos') c=`<div class="big"><img src="${img(p.images[pi])}" alt="صورة ${pi+1}"></div><div class="gal">${p.images.map((k,i)=>`<button class="${i===pi?'on':''}" data-act="pi" data-i="${i}" aria-label="الصورة ${i+1}"><img src="${img(k)}" alt=""></button>`).join('')}</div>`;
 else c=`<article class="card row">${ic('bldg',20)}<div><b>${esc(p.dev?`${p.dev}`:'المطوّر العقاري')}</b><p class="muted">تواصل بخصوص ${esc(p.title)}</p></div></article>
   <a class="card row link-card" href="tel:${p.phone.replace(/[^\d+]/g,'')}">${ic('phone',18)}<div><small class="muted">رقم المطوّر العقاري</small><b dir="ltr">${p.phone}</b></div></a>
   <a class="card row link-card" href="mailto:${p.email}">${ic('mail',18)}<div><small class="muted">بريد شركة التطوير العقاري</small><b dir="ltr">${p.email}</b></div></a>
   <p class="note">بيانات افتراضية للعرض فقط، وليست بيانات تواصل حقيقية.</p>`;
 return {nav:'home',body:`${topbar(p.title,true)}<div class="scroll nopad">
   <div class="cover"><img src="${img(p.images[0])}" alt="صورة مشروع ${esc(p.title)}"><span class="st">${ic('check',12)}مشروع مرخّص</span></div>
   <div class="pad"><div class="tabs" role="tablist">${tabs.map(([k,l])=>`<button role="tab" aria-selected="${tab===k}" class="${tab===k?'on':''}" data-act="tab" data-k="${k}">${l}</button>`).join('')}</div>${c}</div></div>`} };

V.projects=()=>({nav:'home',body:`${topbar('المشاريع',true)}<div class="scroll"><p class="muted lead">المشاريع المرخّصة للبيع على الخارطة.</p>
  ${PROJECTS.map(p=>`<button class="card plist" data-go="project" data-p="${p.id}"><img src="${img(p.images[0])}" alt=""><span><b>${esc(p.title)}</b><small>${ic('pin',11)}${esc(p.loc)}</small><small class="muted">${esc(p.summary)}</small></span></button>`).join('')}</div>`});

V.licenses=()=>{ const f=S.lf||'all', L=LICENSES.filter(l=>f==='all'||l.type===f);
 return {nav:'home',body:`${topbar(null,true)}<div class="scroll">
  <h1 class="pt">التراخيص والتصاريح</h1>
  <div class="seg3" role="tablist">${[['all','الكل'],['lic','التراخيص'],['per','التصاريح']].map(([k,l])=>`<button role="tab" aria-selected="${f===k}" class="${f===k?'on':''}" data-act="lf" data-k="${k}">${l}</button>`).join('')}</div>
  ${L.map(l=>`<article class="lcard"><div class="lthumb"><img src="${img(l.img)}" alt=""><span>${ic(l.icon,15)}</span></div>
   <div class="lbody"><b>${l.t}</b><small>${l.type==='lic'?'ترخيص':'تصريح'}</small><strong>${feeTxt(l.fee)}</strong>
   <button class="lbtn" data-go="license" data-p="${l.id}">عرض التفاصيل</button></div></article>`).join('')}</div>`} };
V.license=()=>{ const l=LICENSES.find(x=>x.id===S.param)||LICENSES[0], kind=l.type==='lic'?'ترخيص':'تصريح';
 const row=(i,k,v)=>`<div class="irow"><span class="ii">${ic(i,19)}</span><span><b>${k}</b><small>${v}</small></span></div>`;
 const list=l.list||[...new Set([l.elig,...l.req,...l.conds,l.req.length?null:l.note].filter(Boolean))];
 return {nav:'home',body:`${topbar(null,true)}<div class="scroll">
  <h1 class="pt center">تفاصيل ${l.type==='lic'?'الترخيص':'التصريح'}</h1>
  <article class="dhead"><div class="dimg"><img src="${img(l.img)}" alt=""><span>${ic(l.icon,15)}</span></div>
   <div class="dtx"><h1>${l.t}</h1><small>${kind}</small><strong>${feeTxt(l.fee)}</strong></div></article>
  <div class="irows">${row('doc',`نوع ${l.type==='lic'?'الترخيص':'التصريح'}`,kind)}${row('grid4','الفئة',l.cat||'الشركات والمؤسسات')}${row('cal','مدة العملية',l.dur||'غير محددة في المصدر')}</div>
  <div class="card dcard"><h3>الوصف</h3><p>${l.about}</p></div>
  <div class="card dcard"><h3>الاشتراطات</h3><ul class="plain">${list.map(r=>`<li>${r}</li>`).join('')}</ul></div>
  <div class="card dcard"><h3>المواد القانونية</h3><small class="muted">قانون التنظيم العقاري الصادر بالمرسوم السلطاني رقم 79/2025</small>
   ${l.law.map(k=>`<div class="lawi"><b>${LAW[k][0]} · ${LAW[k][1]}</b><p>${LAW[k][2]}</p></div>`).join('')}
   <a class="lawsrc" href="https://qanoon.om/p/2025/rd2025079/" target="_blank" rel="noreferrer">النص الكامل للقانون ${ic('ext',13)}</a></div>
  <button class="gbtn" data-act="apply" data-p="${l.id}">${S.user&&!S.user.guest?'ابدأ تقديم الطلب':'تسجيل الدخول للتقديم'} ${ic('left',17)}</button></div>`} };
V.apply=()=>{ const l=LICENSES.find(x=>x.id===S.param)||LICENSES[0], u=S.user||{};
 return {nav:'home',body:`${topbar('تقديم طلب',true)}<div class="scroll"><div class="card"><h2>${l.t}</h2>
  <form class="form" id="fApply" novalidate>
   <label class="fld"><span>اسم المؤسسة</span><input class="in" id="a1" value="${esc(u.co||'')}" placeholder="كما في السجل التجاري"></label>
   <label class="fld"><span>رقم السجل التجاري</span><input class="in" id="a2" inputmode="numeric" maxlength="10" dir="ltr"></label>
   <label class="fld"><span>اسم المشروع (إن وجد)</span><input class="in" id="a3"></label>
   <label class="fld"><span>ملاحظات</span><textarea class="in" id="a4" rows="3"></textarea></label>
   <div class="files">${(l.req.length?l.req:['المستندات الداعمة للطلب']).map(r=>`<label class="file"><input type="checkbox"> ${r}<small>إرفاق</small></label>`).join('')}</div>
   <span class="err" id="ea"></span><button class="btn" type="submit">إرسال الطلب</button></form></div></div>`} };

V.auctions=()=>({nav:'home',body:`${topbar('المزادات',true)}<div class="scroll">
  <p class="muted lead">يمكنك استعراض المعلومات الرسمية دون تسجيل دخول. لا تعرض إعمار إعلانات مزادات مباشرة ولا تستقبل طلبات مشاركة حكومية.</p>
  <button class="card lic" data-act="official" data-k="sale"><span class="li-i">${ic('gavel',19)}</span><span><b>مزادات البيع</b><small>عرض المعلومات الرسمية</small></span>${ic('left',16)}</button>
  <button class="card lic" data-act="official" data-k="use"><span class="li-i">${ic('scale',19)}</span><span><b>مزادات حق الانتفاع</b><small>عرض المعلومات الرسمية</small></span>${ic('left',16)}</button></div>`});

V.suggest=()=>({nav:'home',body:`${topbar('اقترح مشروعك',true)}<div class="scroll"><div class="card"><h2>عندك فكرة مشروع؟</h2>
  <p class="muted">أرسل فكرتك، ويوصلك الرد على رقمك. تابع الطلب من «الطلبات».</p>
  <form class="form" id="fSug" novalidate>
   <label class="fld"><span>اسم المشروع المقترح</span><input class="in" id="s1"></label>
   <label class="fld"><span>نوع المشروع</span><select class="in" id="s2"><option>سكني</option><option>تجاري</option><option>متعدد الاستخدامات</option><option>سياحي</option></select></label>
   <label class="fld"><span>الموقع المقترح</span><input class="in" id="s3" placeholder="الولاية / المنطقة"></label>
   <label class="fld"><span>وصف مختصر</span><textarea class="in" id="s4" rows="4"></textarea></label>
   <span class="err" id="es"></span><button class="btn" type="submit">إرسال المقترح</button></form></div></div>`});

V.contact=()=>({nav:'contact',body:`${topbar('تواصل معنا')}<div class="scroll">
  <h3 class="h">اتصل بنا</h3><a class="card row link-card" href="tel:+96880000099">${ic('phone',19)}<b dir="ltr">+968 80000099</b></a>
  <h3 class="h">تابعنا</h3><a class="card row link-card" href="https://x.com/housingoman" target="_blank" rel="noreferrer">${ic('at',19)}<b dir="ltr">@housingoman</b></a>
  <div class="card"><h3>زودنا بمعلوماتك</h3><form class="form" id="fCt" novalidate>
   <label class="fld"><span>الاسم بالكامل*</span><input class="in" id="c1" value="${esc(S.user&&!S.user.guest?S.user.name:'')}" autocomplete="name"></label>
   <label class="fld"><span>البريد الإلكتروني*</span><input class="in" id="c2" type="email" dir="ltr" autocomplete="email"></label>
   <label class="fld"><span>الهاتف*</span><input class="in" id="c3" type="tel" dir="ltr" value="${esc(S.user&&S.user.phone||'')}"></label>
   <label class="fld"><span>استفسارك*</span><textarea class="in" id="c4" rows="4"></textarea></label>
   <span class="err" id="ec"></span><button class="btn" type="submit">إرسال</button></form></div></div>`});

const ST={new:['قيد المراجعة','gold'],ok:['مكتمل','green']};
V.requests=()=>({nav:'requests',body:`${topbar('الطلبات')}<div class="scroll">
  ${S.user&&!S.user.guest?(S.reqs.length?S.reqs.slice().reverse().map(r=>`<div class="card req"><div class="between"><b>${esc(r.t)}</b><span class="pill ${ST[r.st][1]}">${ST[r.st][0]}</span></div><small class="muted">${esc(r.kind)} · رقم <span dir="ltr">${r.no}</span> · ${esc(r.date)}</small>${r.note?`<small>${esc(r.note)}</small>`:''}</div>`).join('')
   :`<div class="empty">${ic('list',30)}<b>ما عندك طلبات بعد</b><small>طلبات التراخيص والمقترحات والاستفسارات تظهر هنا. حجوزات الشقق تتابعها من خدمة «البيع على الخارطة».</small></div>`)
   :`<div class="empty">${ic('lock',30)}<b>سجّل الدخول لمتابعة طلباتك</b><button class="btn sm" data-go="login">تسجيل الدخول</button></div>`}
  <button class="card lic" data-act="svc" data-k="sale"><span class="li-i gold">${ic('key',19)}</span><span><b>حجوزاتي في البيع على الخارطة</b><small>الحجز المبدئي والعقود والدفعات والملكية</small></span>${ic('left',16)}</button></div>`});

V.account=()=>{ const u=S.user;
 if(!u||u.guest) return {nav:'account',body:`${topbar('حسابي')}<div class="scroll"><div class="empty">${ic('user',30)}<b>حسابك في إعمار</b><small>سجّل الدخول أو أنشئ حساباً للوصول إلى ملفك وخدمات المنصة.</small>
   <button class="btn" data-go="login">تسجيل الدخول</button><button class="btn ghost" data-go="register">إنشاء حساب جديد</button></div>${portals()}</div>`};
 return {nav:'account',body:`${topbar('حسابي')}<div class="scroll">
  <div class="card prof"><span class="av">${esc(u.name.trim()[0])}</span><div><b>${esc(u.name)}</b><small dir="ltr">+968 ${esc(u.phone)}</small>${u.co?`<small>${esc(u.co)}</small>`:''}</div></div>
  <div class="card menu">
   <button data-go="requests">${ic('list',19)}<span>طلباتي</span>${ic('left',15)}</button>
   <button data-act="svc" data-k="sale">${ic('key',19)}<span>البيع على الخارطة</span>${ic('left',15)}</button>
   <button data-act="svc" data-k="licenses">${ic('shield',19)}<span>التراخيص والتصاريح</span>${ic('left',15)}</button>
</div>
  ${portals()}
  <button class="btn ghost danger" data-act="logout">${ic('logout',17)} تسجيل الخروج</button></div>`} };
const portals=()=>`<div class="card menu"><small class="muted mh">بوابات أخرى في البيع على الخارطة</small>
  <button data-act="portal" data-k="dev-login">${ic('bldg',19)}<span>دخول المطوّرين العقاريين</span>${ic('left',15)}</button>
  <button data-act="portal" data-k="gov-login">${ic('gov',19)}<span>بوابة موظفي وزارة الإسكان</span>${ic('left',15)}</button></div>`;

/* the off-plan sales platform runs inside the portal, signed in with the same account */
V.sale=()=>{ const u=S.user||{}, qs=new URLSearchParams({embed:'1'});
 if(S.portal) qs.set('screen',S.portal);
 else if(u.phone&&!u.guest){ qs.set('from','amlak'); qs.set('phone',u.phone); qs.set('name',u.name) }
 else qs.set('guest','1');
 if(S.param) qs.set('p',S.param);
 return {nav:false,bare:true,body:`<div class="salebar"><button data-act="back" aria-label="رجوع إلى إعمار">${ic('right',18)}<span>رجوع إلى إعمار</span></button><b>البيع على الخارطة</b></div>
  <iframe class="saleframe" id="saleframe" src="sale/index.html?${qs}" title="البيع على الخارطة"></iframe>`} };

/* ---------- render ---------- */
let lastView=null;
function render(top){
 const v=(V[S.view]||V.home)(), app=$('#app');
 app.innerHTML=v.body+(v.nav?nav(v.nav):'')+(S.sheet?sheetHtml(S.sheet):'');
 app.className='app'+(v.bare?' bare':'');
 const sb=$('#sbar'); if(sb) sb.className='sbar'+(S.view==='welcome'?' light':S.view==='sale'?' deep':'');
 if(top||lastView!==S.view){ const sc=app.querySelector('.scroll'); if(sc) sc.scrollTop=0 }
 lastView=S.view; after();
}
const nav=cur=>{ const items=S.user&&!S.user.guest?[['home','الرئيسية','home'],['requests','الطلبات','list'],['account','حسابي','user']]:[['home','الرئيسية','home'],['account','حسابي','user']];
 return `<nav class="nav">${items.map(([k,l,i])=>`<button class="${cur===k?'on':''}" data-go="${k}" data-root="1">${ic(i,19)}<span>${l}</span></button>`).join('')}</nav>` };
const sheetHtml=s=>`<div class="shb" data-act="bd"><div class="sh" role="dialog" aria-modal="true" aria-label="${esc(s.t)}">
  <div class="between"><b>${esc(s.t)}</b><button class="x" data-act="closesheet" aria-label="إغلاق">${ic('x',16)}</button></div><p>${esc(s.b)}</p>
  <div class="sh-acts">${s.login?`<button class="btn" data-go="login">تسجيل الدخول</button><button class="btn ghost" data-go="register">إنشاء حساب جديد</button>`:''}
  ${s.h?`<a class="btn" href="${s.h}" target="_blank" rel="noreferrer">فتح المصدر الرسمي ${ic('ext',15)}</a>`:''}
  <button class="btn ghost" data-act="closesheet">إغلاق</button></div></div></div>`;

/* ---------- carousel ---------- */
let carRAF=0, carRO=null;
function carousel(){
 cancelAnimationFrame(carRAF); if(carRO){ carRO.disconnect(); carRO=null }
 const car=$('#car'), set=$('#set1'), track=$('#track'); if(!car||!set) return;
 const dots=[...document.querySelectorAll('#dots button')];
 let cycle=0, hold=false, prev=0, pos=0;
 const measure=()=>{ const gap=parseFloat(getComputedStyle(track).columnGap)||0, w=set.getBoundingClientRect().width+gap; if(!w) return;
  const old=cycle; cycle=w; car.scrollLeft=old?cycle+(car.scrollLeft-old):(S.carX!=null?S.carX:cycle); pos=car.scrollLeft };
 const wrap=()=>{ if(car.scrollLeft<=0) car.scrollLeft+=cycle; else if(car.scrollLeft>=cycle*2-car.clientWidth) car.scrollLeft-=cycle };
 const mark=()=>{ const edge=car.getBoundingClientRect().right-14; let best=null,bd=1e9;
  car.querySelectorAll('.pc').forEach(c=>{ const d=Math.abs(c.getBoundingClientRect().right-edge); if(d<bd){ bd=d; best=c } });
  if(best){ const i=+best.dataset.i; if(i!==S.ci){ S.ci=i; dots.forEach((d,j)=>d.classList.toggle('on',j===i)) } } };
 measure(); carRO=new ResizeObserver(measure); carRO.observe(car); carRO.observe(set);
 car.addEventListener('scroll',()=>{ if(hold){ wrap(); pos=car.scrollLeft } S.carX=pos; mark() },{passive:true});
 car.addEventListener('pointerdown',()=>{ hold=true });
 const up=()=>{ hold=false; prev=0 }; car.addEventListener('pointerup',up); car.addEventListener('pointercancel',up); car.addEventListener('pointerleave',up);
 dots.forEach(d=>d.onclick=()=>{ const i=+d.dataset.i, c=set.querySelector(`.pc[data-i="${i}"]`); if(!c) return;
  car.scrollLeft+=c.getBoundingClientRect().right-(car.getBoundingClientRect().right-14); wrap(); pos=car.scrollLeft; S.ci=i; dots.forEach((x,j)=>x.classList.toggle('on',j===i)) });
 if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
 const step=t=>{ if(!document.body.contains(car)) return;
  if(prev&&!hold&&cycle){ const dt=Math.min((t-prev)/1000,.05); pos-=34*dt; if(pos<=0) pos+=cycle; car.scrollLeft=pos }
  prev=t; carRAF=requestAnimationFrame(step) };
 carRAF=requestAnimationFrame(step);
}
function after(){
 carousel();
  bindForms(); bindForms2();
}

/* ---------- forms ---------- */
const err=(id,m)=>{ const e=$('#'+id); if(e) e.textContent=m||'' };
const reqNo=()=>'EM-'+String(Date.now()).slice(-6);
const today=()=>new Date().toLocaleDateString('ar-OM-u-nu-latn',{day:'numeric',month:'long',year:'numeric'});
const addReq=(t,kind,note)=>{ const r={no:reqNo(),t,kind,note,st:'new',date:today()}; S.reqs.push(r); save(); return r };
function bindForms(){
 const f1=$('#fPh'); if(f1) f1.onsubmit=e=>{ e.preventDefault(); const mode=f1.dataset.mode, d=($('#ph').value||'').replace(/\D/g,'');
  if(!/^[279]\d{7}$/.test(d)) return err('ep','اكتب رقم هاتف عُماني من 8 أرقام يبدأ بـ 9 أو 7 أو 2');
  let name='',co='';
  if(mode==='register'){ name=$('#nm').value.trim(); co=$('#co').value.trim(); if(name.length<3) return err('ep','اكتب اسمك الكامل'); if(!$('#tr').checked) return err('ep','وافق على شروط الاستخدام') }
  const acc=(S.accounts||{})[d]; if(mode==='login'&&!acc){ name='' }
  S.pending={mode,phone:d,name,co,code:String(Math.floor(1000+Math.random()*9000))}; save(); render(); toast('وصلك رمز التحقق') };
 const f2=$('#fOtp'); if(f2) f2.onsubmit=e=>{ e.preventDefault(); const p=S.pending; if(($('#otp').value||'').trim()!==p.code) return err('eo','الرمز غير صحيح');
  S.accounts=S.accounts||{}; if(!S.accounts[p.phone]&&!p.name){ p.needName=true; save(); render(); return } finishLogin() };
 const fn=$('#fName'); if(fn) fn.onsubmit=e=>{ e.preventDefault(); const n=$('#nm2').value.trim(); if(n.length<3) return err('en','اكتب اسمك الكامل'); S.pending.name=n; S.pending.co=$('#co2').value.trim(); finishLogin() };
}
function finishLogin(){ const p=S.pending; S.accounts=S.accounts||{}; const acc=S.accounts[p.phone]||{name:p.name,co:p.co||''}; if(p.name) acc.name=p.name; if(p.co) acc.co=p.co; S.accounts[p.phone]=acc;
  S.user={phone:p.phone,name:acc.name,co:acc.co}; S.pending=null; S.prev=[]; S.view='home'; save(); render(true); toast(`أهلاً ${acc.name.split(' ')[0]}`) }
function bindForms2(){
 const fa=$('#fApply'); if(fa) fa.onsubmit=e=>{ e.preventDefault(); if(!$('#a1').value.trim()||!/^\d{5,10}$/.test($('#a2').value.trim())) return err('ea','اكتب اسم المؤسسة ورقم السجل التجاري');
  const l=LICENSES.find(x=>x.id===S.param); const r=addReq(l.t,'طلب ترخيص',$('#a3').value.trim()?`المشروع: ${$('#a3').value.trim()}`:''); S.prev=[]; S.view='requests'; save(); render(true); toast(`تم إرسال الطلب ${r.no}`) };
 const fs=$('#fSug'); if(fs) fs.onsubmit=e=>{ e.preventDefault(); if($('#s1').value.trim().length<3||$('#s4').value.trim().length<10) return err('es','اكتب اسم المشروع ووصفاً مختصراً');
  const r=addReq($('#s1').value.trim(),'مقترح مشروع',`${$('#s2').value} · ${$('#s3').value.trim()}`); S.prev=[]; S.view='requests'; save(); render(true); toast(`وصل مقترحك ${r.no}`) };
 const fc=$('#fCt'); if(fc) fc.onsubmit=e=>{ e.preventDefault(); if(!$('#c1').value.trim()||!/\S+@\S+\.\S+/.test($('#c2').value)||$('#c3').value.replace(/\D/g,'').length<8||!$('#c4').value.trim()) return err('ec','عبّئ كل الحقول');
  if(S.user&&!S.user.guest){ addReq('استفسار','تواصل معنا',$('#c4').value.trim().slice(0,80)); }
  fc.reset(); err('ec',''); toast('وصل استفسارك، وبيتواصل معك فريق إعمار') };
}

/* ---------- actions ---------- */
const ACT={
 back, closesheet:()=>{ S.sheet=null; render() },
 guest:()=>{ S.user={guest:true,name:'زائر'}; S.prev=[]; S.view='home'; save(); render(true) },
 logout:()=>{ S.user=null; S.prev=[]; S.view='welcome'; S.portal=null; save(); render(true) },
 otpfill:()=>{ const o=$('#otp'); if(o&&S.pending) o.value=S.pending.code },
 rephone:()=>{ S.pending=null; render() },
 notifs:()=>sheet({t:'الإشعارات',b:S.user&&!S.user.guest&&S.reqs.length?`عندك ${S.reqs.length} ${S.reqs.length>2&&S.reqs.length<11?'طلبات':'طلب'} قيد المتابعة في «الطلبات».`:'لا توجد إشعارات'}),
 tab:el=>{ S.tab=el.dataset.k; S.pi=0; render() }, lf:el=>{ S.lf=el.dataset.k; save(); render() }, pi:el=>{ S.pi=+el.dataset.i; render() },
 official:el=>{ const o=OFFICIAL[el.dataset.k]; sheet({t:o.t,b:o.b,h:o.h}) },
 apply:el=>{ if(!S.user||S.user.guest) return needLogin('التقديم على الخدمة','للتقديم يلزم تسجيل الدخول بحساب مرتبط بمؤسسة.'); go('apply',el.dataset.p) },
 sale:el=>{ S.portal=null; go('sale',el.dataset.p||null) },
 portal:el=>{ S.portal=el.dataset.k; go('sale',null) },
 svc:el=>{ const k=el.dataset.k; S.sheet=null;
  if(k==='licenses') return go('licenses');
  if(k==='projects') return go('projects');
  if(k==='auctions') return go('auctions');
  if(k==='invest'||k==='opps') return ACT.official({dataset:{k}});
  if(k==='suggest') return ACT.official({dataset:{k}});
  if(k==='sale'){ S.portal=null; return go('sale',null) } },
};
/* ===================== company portal: sign-in, licence application wizard, tracking ===================== */
const hashPw=s=>{ let h=5381; for(const c of String(s)) h=((h<<5)+h+c.charCodeAt(0))>>>0; return 'h'+h.toString(36) };
const COMPANIES=[
 {cr:'0000001',name:'سما للتطوير العقاري ش.م.م',type:'شركة ذات مسؤولية محدودة',exp:'2028-11-30',
  rep:{civil:'19837265',name:'سالم بن خميس بن ناصر الحجري',dob:'1979-06-21',idexp:'2027-04-03',role:'المدير المفوض'}},
 {cr:'0000002',name:'الواحة للتطوير العقاري ش.م.م',type:'شركة ذات مسؤولية محدودة',exp:'2029-03-15',
  rep:{civil:'21904412',name:'خالد بن سعيد بن علي المعولي',dob:'1981-02-09',idexp:'2028-08-12',role:'الشريك المفوض'}},
 {cr:'0000003',name:'ركاز للاستثمار والتطوير العقاري',type:'شركة مساهمة مقفلة',exp:'2027-09-01',
  rep:{civil:'22518093',name:'منى بنت عبدالله بن سالم البوسعيدية',dob:'1985-12-14',idexp:'2029-01-27',role:'الرئيس التنفيذي'}},
];
const ACTIVITY='711008 — التطوير العقاري وإدارة مشاريع البيع على الخارطة';
const STEPS=['تفاصيل المؤسسة','تفاصيل المفوض','عنوان المؤسسة','المرفقات','مراجعة الطلب'];
const STAGES=['استلام الطلب','قسم التراخيص','قسم المراجعة الفنية','جهة الاعتماد','قسم إصدار التراخيص'];
const STAGE_AT=[0,30,75,130,200]; /* seconds after submission when each stage is reached */
const attOf=l=>l.att||(l.req.length?l.req:['المستندات الداعمة للطلب']).map(x=>x.replace(/\.$/,''));
S.lreqs=S.lreqs||[]; S.seen=S.seen||{};
const stageOf=r=>{ const s=(Date.now()-r.at)/1000; let k=0; STAGE_AT.forEach((t,i)=>{ if(s>=t) k=i }); return k };
const doneOf=r=>(Date.now()-r.at)/1000>=STAGE_AT[4]+40;
const events=()=>{ const E=[]; S.lreqs.forEach(r=>{ const k=stageOf(r);
  for(let i=0;i<=k;i++) E.push({id:r.id+':'+i,r,t:i===0?'تم استلام طلبك':`انتقل طلبك إلى ${STAGES[i]}`,at:r.at+STAGE_AT[i]*1000});
  if(doneOf(r)) E.push({id:r.id+':done',r,t:`تم إصدار ${r.kindWord}`,at:r.at+(STAGE_AT[4]+40)*1000}) }); return E.sort((a,b)=>b.at-a.at) };
const unseen=()=>events().filter(e=>!S.seen[e.id]).length;
const fmtT=ms=>new Date(ms).toLocaleString('ar-OM-u-nu-latn',{day:'numeric',month:'long',hour:'2-digit',minute:'2-digit'});

/* header with the project photo, like the portal's company pages */
const photoHead=(bell)=>`<header class="phd"><img src="${img('rbb')}" alt=""><i class="rib" aria-hidden="true"></i>
 <button class="phd-b" data-act="back" aria-label="رجوع">${ic('right',22)}</button>
 <div class="phd-t"><b>إعمار</b><small>للتطوير والاستثمار العقاري</small></div>
 ${bell?`<button class="phd-n" data-go="notifs" aria-label="الإشعارات">${ic('bell',17)}${unseen()?`<i class="nbadge">${unseen()}</i>`:''}</button>`:'<span class="phd-s"></span>'}</header>`;

V.login=()=>({nav:'account',body:`${photoHead(false)}<div class="scroll"><div class="card auth">
  <small class="eyb">بوابة الشركات</small><h2>تسجيل الدخول</h2>
  <form class="form" id="fLogin" novalidate>
   <p class="muted sm">سجّل الدخول أولاً لإرفاق متطلبات الترخيص وإرسال طلب المؤسسة.</p>
   <label class="fld"><span>البريد الإلكتروني أو رقم الهاتف</span><input class="in" id="lid" autocomplete="username" placeholder="أدخل البريد الإلكتروني أو رقم الهاتف"></label>
   <label class="fld"><span>كلمة المرور</span><div class="pw"><input class="in" id="lpw" type="password" autocomplete="current-password" placeholder="أدخل كلمة المرور"><button type="button" class="eye" data-act="eye" data-f="lpw" aria-label="إظهار كلمة المرور">${ic('eye',17)}</button></div></label>
   <button type="button" class="forgot" data-act="forgot">نسيت كلمة المرور؟</button>
   <span class="err" id="el"></span>
   <button class="gbtn" type="submit">تسجيل الدخول</button>
   <button type="button" class="link sm" data-go="register">ليس لديك حساب؟ إنشاء حساب جديد</button></form></div></div>`});
V.register=()=>({nav:'account',body:`${photoHead(false)}<div class="scroll"><div class="card auth">
  <small class="eyb">بوابة الشركات</small><h2>إنشاء حساب جديد</h2>
  <form class="form" id="fReg" novalidate>
   <p class="muted sm">حساب واحد لخدمات التراخيص والتصاريح وخدمة البيع على الخارطة.</p>
   <label class="fld"><span>الاسم الكامل</span><input class="in" id="rnm" autocomplete="name" placeholder="مثال: سالم بن خلفان الحارثي"></label>
   <label class="fld"><span>البريد الإلكتروني</span><input class="in" id="rem" type="email" dir="ltr" autocomplete="email" placeholder="name@company.om"></label>
   <label class="fld"><span>رقم الهاتف</span><div class="ph"><span dir="ltr">+968</span><input class="in" id="rph" inputmode="numeric" maxlength="8" dir="ltr" placeholder="9XXXXXXX" autocomplete="tel-national"></div></label>
   <label class="fld"><span>كلمة المرور</span><div class="pw"><input class="in" id="rpw" type="password" autocomplete="new-password" placeholder="8 أحرف على الأقل"><button type="button" class="eye" data-act="eye" data-f="rpw" aria-label="إظهار كلمة المرور">${ic('eye',17)}</button></div></label>
   <label class="fld"><span>تأكيد كلمة المرور</span><input class="in" id="rpw2" type="password" autocomplete="new-password" placeholder="أعد كتابة كلمة المرور"></label>
   <label class="chk"><input type="checkbox" id="rtr"> أوافق على شروط الاستخدام وسياسة الخصوصية.</label>
   <span class="err" id="er"></span>
   <button class="gbtn" type="submit">إنشاء الحساب</button>
   <button type="button" class="link sm" data-go="login">لديك حساب؟ تسجيل الدخول</button></form></div></div>`});
const _acct=V.account; V.account=()=>(!S.user||S.user.guest)?V.login():_acct();

/* ---- the five-step application ---- */
const kv=(k,v)=>`<div class="kvr"><span>${k}</span><b>${v}</b></div>`;
V.apply=()=>{ const d=S.dr, l=LICENSES.find(x=>x.id===(d&&d.id))||LICENSES[0], kw=l.type==='lic'?'ترخيص':'تصريح', st=d.step, co=COMPANIES.find(c=>c.cr===d.cr), A=attOf(l);
 const bar=`<div class="stp">${STEPS.map((t,i)=>{ const n=i+1, c=n<st?'done':n===st?'on':''; return `<div class="${c}"><i>${n<st?ic('check2',13):n}</i><span>${t}</span></div>` }).join('')}</div>`;
 const nav2=(nextLbl)=>`<div class="wnav">${st>1?`<button class="obtn" data-act="wprev">${ic('right',15)} السابق</button>`:''}<button class="wbtn" data-act="wnext">${nextLbl||'التالي'} ${ic('left',15)}</button></div>`;
 let body='';
 if(st===1) body=`<label class="fld"><span>رقم السجل التجاري</span><select class="in" id="wcr"><option value="">اختر رقم السجل التجاري</option>${COMPANIES.map(c=>`<option value="${c.cr}" ${c.cr===d.cr?'selected':''}>${c.cr} — ${c.name}</option>`).join('')}</select></label>
   ${co?`<div class="kvbox"><p class="kvnote">بيانات السجل التجاري (غير قابلة للتعديل).</p>${kv('اسم المؤسسة',co.name)}${kv('رقم السجل التجاري',`<span dir="ltr">${co.cr}</span>`)}${kv('نوع المؤسسة',co.type)}${kv('تاريخ انتهاء السجل التجاري',`<span dir="ltr">${co.exp}</span>`)}${kv('نشاط التطوير العقاري',ACTIVITY)}</div>`:''}
   <span class="err" id="ew"></span>${nav2()}`;
 else if(st===2) body=`<div class="kvbox"><p class="kvnote">تم جلب بيانات المفوض تلقائيًا (غير قابلة للتعديل).</p>${kv('الرقم المدني',`<span dir="ltr">${co.rep.civil}</span>`)}${kv('الاسم باللغة العربية',co.rep.name)}${kv('تاريخ الميلاد',`<span dir="ltr">${co.rep.dob}</span>`)}${kv('تاريخ انتهاء البطاقة المدنية',`<span dir="ltr">${co.rep.idexp}</span>`)}${kv('صفة المفوض',co.rep.role)}</div>${nav2()}`;
 else if(st===3){ const a=d.addr||{}; body=`<form id="fAddr" novalidate class="form">
   <label class="fld"><span>المقر الدائم *</span><input class="in" id="ahq" value="${esc(a.hq||'')}" placeholder="أدخل عنوان المقر الدائم"></label>
   <label class="fld"><span>رقم الهاتف *</span><input class="in" id="aph" value="${esc(a.ph||'')}" inputmode="numeric" maxlength="8" dir="ltr" placeholder="91234567"></label>
   <label class="fld"><span>البريد الإلكتروني *</span><input class="in" id="aem" value="${esc(a.em||'')}" type="email" dir="ltr" placeholder="info@sama-dev.om"></label>
   <label class="fld"><span>الموقع الإلكتروني (اختياري)</span><input class="in" id="aweb" value="${esc(a.web||'')}" dir="ltr" placeholder="https://..."></label>
   <label class="fld"><span>رقم هاتف المكتب *</span><input class="in" id="aof" value="${esc(a.of||'')}" inputmode="tel" dir="ltr" placeholder="أدخل رقم هاتف المكتب"><small class="hint">يُقبل رقم محلي أو دولي دون اشتراط بادئة محددة.</small></label>
   <span class="err" id="ew"></span></form>${nav2()}`; }
 else if(st===4) body=`<p class="pdfnote">جميع المرفقات المطلوبة بصيغة PDF فقط (الحد الأقصى 10 MB).</p>
   ${A.map((t,i)=>{ const f=(d.files||{})[i]; return `<div class="att${f?' has':''}"><span class="att-i">${ic('doc',19)}</span><div class="att-t"><b>${t} <em>*</em></b><small>${f?`${esc(f.name)} · ${(f.size/1048576).toFixed(1)} MB`:'لم يُرفق بعد'}</small></div>
     <label class="abtn">${f?'استبدال':'إرفاق'}<input type="file" accept="application/pdf,.pdf" data-att="${i}" hidden></label>${f?`<button class="adel" data-act="adel" data-i="${i}" aria-label="حذف المرفق">${ic('trash',16)}</button>`:''}</div>` }).join('')}
   <span class="err" id="ew"></span>${nav2('مراجعة الطلب')}`;
 else { const a=d.addr||{}, sec=(t,edit,inner)=>`<div class="kvbox rv"><div class="between"><b class="rvh">${t}</b><button class="link sm" data-act="wgo" data-s="${edit}">${edit===2?'عرض':'تعديل'}</button></div>${inner}</div>`;
  body=`${sec('تفاصيل المؤسسة',1,kv('اسم المؤسسة',co.name)+kv('رقم السجل التجاري',`<span dir="ltr">${co.cr}</span>`)+kv('نوع المؤسسة',co.type)+kv('انتهاء السجل',`<span dir="ltr">${co.exp}</span>`)+kv('النشاط',ACTIVITY))}
   ${sec('تفاصيل المفوض',2,kv('الاسم',co.rep.name)+kv('الرقم المدني',`<span dir="ltr">${co.rep.civil}</span>`)+kv('الصفة',co.rep.role))}
   ${sec('عنوان المؤسسة',3,kv('المقر الدائم',esc(a.hq))+kv('رقم الهاتف',`<span dir="ltr">${esc(a.ph)}</span>`)+kv('البريد الإلكتروني',`<span dir="ltr">${esc(a.em)}</span>`)+(a.web?kv('الموقع الإلكتروني',`<span dir="ltr">${esc(a.web)}</span>`):'')+kv('هاتف المكتب',`<span dir="ltr">${esc(a.of)}</span>`))}
   ${sec('المرفقات',4,A.map((t,i)=>kv(t,`${ic('check2',13)} ${esc(d.files[i].name)}`)).join(''))}
   <div class="kvbox rv">${kv('رسوم الخدمة',feeTxt(l.fee))}</div>
   <label class="chk"><input type="checkbox" id="wok" ${d.ok?'checked':''}> أقر بصحة البيانات والمرفقات، وأوافق على الشروط والأحكام.</label>
   <span class="err" id="ew"></span>
   <div class="wnav"><button class="obtn" data-act="wprev">${ic('right',15)} السابق</button><button class="wbtn" data-act="wsend">إرسال الطلب ${ic('left',15)}</button></div>`; }
 return {nav:'home',body:`${photoHead(true)}<div class="scroll"><h1 class="pt">تقديم طلب ${kw}</h1>
  <div class="card svch"><span class="svch-i">${ic('doc',20)}</span><div><b>${l.t}</b><small>${feeTxt(l.fee)} · ${kw}</small></div></div>
  ${bar}<div class="card wcard"><h3><span>الخطوة ${st} من 5</span> ${STEPS[st-1]}</h3>${body}</div></div>`} };

V.sent=()=>{ const r=S.lreqs.find(x=>x.id===S.param); if(!r) return V.requests();
 return {nav:'requests',body:`${photoHead(true)}<div class="scroll"><div class="card sentc"><span class="okc2">${ic('check2',30)}</span><h2>تم إرسال الطلب</h2><p class="muted">تم تسجيل الطلب في قائمة طلباتك.</p>
  <div class="refbox">رقم الطلب: <b dir="ltr">${r.no}</b></div>
  <div class="kvbox">${kv('الخدمة',r.t)}${kv('المؤسسة',r.co)}${kv('الحالة',`لدى ${STAGES[stageOf(r)]}`)}${kv('عدد المرفقات',r.files.length)}</div>
  <button class="gbtn" data-go="track" data-p="${r.id}">متابعة الطلب</button><button class="obtn wide" data-go="requests" data-root="1">العودة إلى طلباتي</button></div></div>`} };

/* certificate data for an approved request */
const VALID3M=['advertising','local-project','international-project'];
const certOf=r=>{ const issued=r.at+(STAGE_AT[4]+40)*1000, d=new Date(issued), x=new Date(issued); VALID3M.includes(r.svc)?x.setMonth(x.getMonth()+3):x.setFullYear(x.getFullYear()+1);
 const pre={practice:'DEV-LIC',project:'PRJ-LIC','project-escrow':'ESC-LIC'}[r.svc]||'PRM';
 const no=`${pre}-2026-${String(r.at).slice(-6)}`, title=r.svc==='practice'?'شهادة ممارسة التطوير العقاري':`شهادة ${r.t}`;
 const f=t=>t.toLocaleDateString('ar-OM',{day:'numeric',month:'long',year:'numeric'}), iso=t=>t.toISOString().slice(0,10);
 return {no,title,issued:f(d),expires:f(x),qr:`EMAAR-CERT ${no} CR ${r.cr} ISSUED ${iso(d)} VALID ${iso(x)}`} };
/* QR code from qr.js; a plain pattern only if that file is missing */
const qrMatrix=txt=>{ try{ if(window.qrMatrixLite) return window.qrMatrixLite(txt) }catch(e){}
 const n=25; let h=0; for(const ch of txt) h=(h*31+ch.charCodeAt(0))>>>0; const M=Array.from({length:n},()=>Array(n).fill(false));
 for(let r=0;r<n;r++) for(let c=0;c<n;c++){ h=(h*1103515245+12345)>>>0; M[r][c]=(h>>16)%2===0 }
 [[0,0],[0,n-7],[n-7,0]].forEach(([y,x])=>{ for(let r=0;r<7;r++) for(let c=0;c<7;c++) M[y+r][x+c]=r===0||r===6||c===0||c===6||(r>1&&r<5&&c>1&&c<5) }); return M };
const qrSvg=(txt,px)=>{ const M=qrMatrix(txt), n=M.length; let d=''; M.forEach((row,r)=>row.forEach((v,c)=>{ if(v) d+=`M${c} ${r}h1v1h-1z` }));
 return `<svg class="qr" width="${px}" height="${px}" viewBox="-2 -2 ${n+4} ${n+4}" role="img" aria-label="رمز التحقق من الشهادة"><rect x="-2" y="-2" width="${n+4}" height="${n+4}" fill="#fff"/><path d="${d}" fill="#14284A"/></svg>` };

V.track=()=>{ const r=S.lreqs.find(x=>x.id===S.param); if(!r) return V.requests(); const k=stageOf(r), done=doneOf(r), l=LICENSES.find(x=>x.id===r.svc)||{}, C=done?certOf(r):null;
 events().filter(e=>e.r.id===r.id).forEach(e=>S.seen[e.id]=1); save();
 const last=done?r.at+(STAGE_AT[4]+40)*1000:r.at+STAGE_AT[k]*1000, lastTxt=new Date(last).toLocaleString('ar-OM',{year:'numeric',month:'numeric',day:'numeric',hour:'numeric',minute:'2-digit'});
 return {nav:'requests',body:`${photoHead(true)}<div class="scroll"><h1 class="pt">متابعة الطلب</h1>
  <div class="trk"><small>رقم الطلب <b dir="ltr">${r.no}</b></small><h2>${r.t}</h2><p>${esc(r.co)} · ${r.date}</p>
   <div class="trk-row"><span>الحالة</span><strong>${done?'مكتمل · تم إصدار '+r.kindWord:`لدى ${STAGES[k]} · المرحلة ${ar(k+1)} من ٥`}</strong></div>
   <div class="trk-row"><span>آخر تحديث</span><strong>${lastTxt}</strong></div>
   <div class="trk-row"><span>الرسوم</span><strong>${feeTxt(l.fee||0)}</strong></div></div>
  <div class="card dcard"><h3>الإجراء المطلوب</h3>${done?`<p>تمت الموافقة وإصدار الشهادة. يمكنك عرض وتحميل ${C.title} الآن.</p>
    <button class="gbtn" data-act="certdl" data-p="${r.id}">${ic('download',18)} تحميل الشهادة</button><button class="vbtn" data-go="cert" data-p="${r.id}">${ic('eye',17)} عرض الوثيقة</button>`
    :`<p>لا يوجد إجراء مطلوب منك حالياً. طلبك لدى ${STAGES[k]}، وبيوصلك إشعار عند كل مرحلة.</p>`}</div>
  ${done?`<div class="card ccard"><h3>${C.title}</h3>${kv('اسم المؤسسة',esc(r.co))}${kv('رقم الترخيص',`<span dir="ltr">${C.no}</span>`)}${kv('تاريخ الإصدار',C.issued)}${kv('تاريخ الانتهاء',C.expires)}
    <div class="qrbox">${qrSvg(C.qr,108)}<div><b>رمز التحقق</b><small>يحتوي الرمز على رقم ${r.kindWord} والسجل التجاري وتاريخ الصلاحية، للتحقق من الشهادة عند الجهات المعنية.</small></div></div></div>`:''}
  <div class="card"><h3>مراحل الطلب</h3><ol class="tl">${STAGES.map((s,i)=>{ const c=i<k||done?'done':i===k?'on':''; return `<li class="${c}"><i>${c==='done'?ic('check2',12):ar(i+1)}</i><div><b>${s}</b><small>${i<=k?fmtT(r.at+STAGE_AT[i]*1000):'بانتظار المرحلة السابقة'}</small></div></li>` }).join('')}</ol></div>
  <div class="card"><h3>المرفقات</h3>${r.files.map(f=>`<div class="kvr"><span>${esc(f.t)}</span><b>${ic('doc',14)} ${esc(f.name)}</b></div>`).join('')}</div>
  <button class="obtn wide" data-go="requests" data-root="1">العودة إلى الطلبات</button></div>`} };

/* the certificate as a document */
V.cert=()=>{ const r=S.lreqs.find(x=>x.id===S.param); if(!r||!doneOf(r)) return V.requests(); const C=certOf(r);
 return {nav:false,body:`${topbar('عرض الوثيقة',true)}<div class="scroll"><div class="doc">
  <div class="doc-h"><div><b>إعمار</b><small>للتطوير والاستثمار العقاري</small></div><div class="doc-m"><small>سلطنة عُمان</small><b>وزارة الإسكان والتخطيط العمراني</b></div></div>
  <div class="doc-t"><small>${r.kindWord==='الترخيص'?'ترخيص':'تصريح'}</small><h2>${C.title}</h2></div>
  <p class="doc-p">تشهد وزارة الإسكان والتخطيط العمراني بأن المؤسسة المذكورة أدناه استوفت الاشتراطات والمرفقات المطلوبة، وصدر لها ${r.kindWord} وفق البيانات التالية:</p>
  ${kv('اسم المؤسسة',esc(r.co))}${kv('رقم السجل التجاري',`<span dir="ltr">${r.cr}</span>`)}${kv('الخدمة',r.t)}${kv('رقم الترخيص',`<span dir="ltr">${C.no}</span>`)}${kv('رقم الطلب',`<span dir="ltr">${r.no}</span>`)}${kv('تاريخ الإصدار',C.issued)}${kv('تاريخ الانتهاء',C.expires)}
  <div class="doc-f">${qrSvg(C.qr,96)}<div class="seal">${ic('shield',30)}<small>معتمد</small></div></div></div>
  <button class="gbtn" data-act="certdl" data-p="${r.id}">${ic('download',18)} تحميل الشهادة</button></div>`} };

V.notifs=()=>{ const E=events(); const html=E.length?E.map(e=>`<button class="card nrow${S.seen[e.id]?'':' new'}" data-go="track" data-p="${e.r.id}"><span class="li-i">${ic('bell',17)}</span><span><b>${e.t}</b><small>${esc(e.r.t)} · ${fmtT(e.at)}</small></span></button>`).join(''):`<div class="empty">${ic('bell',30)}<b>لا توجد إشعارات</b></div>`;
 E.forEach(e=>S.seen[e.id]=1); save();
 return {nav:'home',body:`${topbar('الإشعارات',true)}<div class="scroll">${html}</div>`} };

const _reqs=V.requests; V.requests=()=>{ const o=_reqs(); if(!S.user||S.user.guest||!S.lreqs.length) return o;
 const L=S.lreqs.slice().reverse().map(r=>{ const k=stageOf(r), done=doneOf(r); return `<button class="card lreq" data-go="track" data-p="${r.id}"><div class="between"><div><b>${r.t}</b><small>${esc(r.co)}</small></div><span class="pill ${done?'green':'gold'}">${done?'مكتمل':`المرحلة ${ar(k+1)} من ٥`}</span></div>
   <div class="lreq-f"><span>${done?'تم إصدار '+r.kindWord:`القسم: ${STAGES[k]}`}</span><b dir="ltr">${r.no}</b></div></button>` }).join('');
 if(!S.reqs.length) o.body=o.body.replace(/<div class="empty">[\s\S]*?<\/div>/,'');
 o.body=o.body.replace('<div class="scroll">',`<div class="scroll"><div class="between"><h3 class="h">طلبات التراخيص والتصاريح</h3><small class="muted">${S.lreqs.length} ${S.lreqs.length>2&&S.lreqs.length<11?'طلبات':'طلب'}</small></div>${L}${S.reqs.length?'<h3 class="h">طلبات أخرى</h3>':''}`);
 return o };

/* ---- actions for the portal flow ---- */
Object.assign(ACT,{
 eye:el=>{ const f=$('#'+el.dataset.f); if(f) f.type=f.type==='password'?'text':'password' },
 forgot:()=>sheet({t:'نسيت كلمة المرور؟',b:'سيصلك رابط إعادة تعيين كلمة المرور على البريد الإلكتروني أو رقم الهاتف المسجّل في حسابك.'}),
 apply:el=>{ const id=el.dataset.p; if(!S.user||S.user.guest){ S.after={view:'apply',id}; save(); toast('سجّل الدخول أولاً لتقديم الطلب'); return go('login') }
  S.dr={id,step:1,cr:'',addr:{},files:{},ok:false}; go('apply',id) },
 wprev:()=>{ S.dr.step=Math.max(1,S.dr.step-1); save(); render(true) },
 wgo:el=>{ S.dr.step=+el.dataset.s; save(); render(true) },
 wnext:()=>{ const d=S.dr, l=LICENSES.find(x=>x.id===d.id);
  if(d.step===1){ if(!d.cr) return err('ew','اختر رقم السجل التجاري') }
  if(d.step===3){ const a={hq:$('#ahq').value.trim(),ph:$('#aph').value.trim(),em:$('#aem').value.trim(),web:$('#aweb').value.trim(),of:$('#aof').value.trim()}; d.addr=a; save();
   if(a.hq.length<3) return err('ew','أدخل عنوان المقر الدائم');
   if(!/^[279]\d{7}$/.test(a.ph)) return err('ew','رقم الهاتف 8 أرقام ويبدأ بـ 9 أو 7 أو 2');
   if(!/^\S+@\S+\.\S+$/.test(a.em)) return err('ew','أدخل بريداً إلكترونياً صحيحاً');
   if(a.web&&!/^https?:\/\/\S+\.\S+/.test(a.web)) return err('ew','الموقع الإلكتروني يبدأ بـ https://');
   if(a.of.replace(/[^\d]/g,'').length<7) return err('ew','أدخل رقم هاتف المكتب') }
  if(d.step===4){ const n=attOf(l).length; for(let i=0;i<n;i++) if(!d.files[i]) return err('ew','أرفق جميع المستندات المطلوبة') }
  d.step++; save(); render(true) },
 certdl:el=>certDownload(el.dataset.p),
 adel:el=>{ delete S.dr.files[el.dataset.i]; save(); render() },
 wsend:()=>{ const d=S.dr; d.ok=$('#wok').checked; if(!d.ok) return err('ew','أكّد صحة البيانات والموافقة على الشروط');
  const l=LICENSES.find(x=>x.id===d.id), co=COMPANIES.find(c=>c.cr===d.cr), A=attOf(l), now=Date.now();
  const r={id:'L'+now.toString(36),no:`${l.type==='lic'?'LIC':'PRM'}-2026-${String(now).slice(-5)}`,lic:`MHUP-${l.type==='lic'?'RE':'PM'}-2026-${String(now).slice(-4)}`,t:l.t,svc:l.id,kindWord:l.type==='lic'?'الترخيص':'التصريح',
   co:co.name,cr:co.cr,addr:d.addr,files:A.map((t,i)=>({t,name:d.files[i].name,size:d.files[i].size})),at:now,date:today()};
  S.lreqs.push(r); S.dr=null; S.prev=[['requests',null]]; S.view='sent'; S.param=r.id; save(); render(true); toast(`تم إرسال الطلب ${r.no}`) },
});
const _after=after; after=function(){ _after();
 const sel=$('#wcr'); if(sel) sel.onchange=()=>{ S.dr.cr=sel.value; save(); render() };
 document.querySelectorAll('input[data-att]').forEach(inp=>inp.onchange=()=>{ const f=inp.files&&inp.files[0]; if(!f) return;
  if(!(f.type==='application/pdf'||/\.pdf$/i.test(f.name))) return toast('المرفقات بصيغة PDF فقط');
  if(f.size>10*1048576) return toast('حجم الملف أكبر من 10 MB');
  S.dr.files[inp.dataset.att]={name:f.name,size:f.size}; save(); render() });
 const fl=$('#fLogin'); if(fl) fl.onsubmit=e=>{ e.preventDefault(); const id=$('#lid').value.trim(), pw=$('#lpw').value;
  if(!id||!pw) return err('el','أدخل البريد الإلكتروني أو رقم الهاتف وكلمة المرور');
  const ph=id.replace(/\D/g,'').replace(/^968(?=\d{8}$)/,''); S.accounts=S.accounts||{};
  const key=S.accounts[ph]?ph:Object.keys(S.accounts).find(k=>(S.accounts[k].email||'').toLowerCase()===id.toLowerCase());
  if(!key) return err('el','ما لقينا حساباً بهذا البريد أو الرقم. أنشئ حساباً جديداً.');
  const acc=S.accounts[key]; if(acc.pw&&acc.pw!==hashPw(pw)) return err('el','كلمة المرور غير صحيحة'); if(!acc.pw){ acc.pw=hashPw(pw) }
  signIn(key) };
 const fr=$('#fReg'); if(fr) fr.onsubmit=e=>{ e.preventDefault(); const nm=$('#rnm').value.trim(), em=$('#rem').value.trim(), ph=$('#rph').value.replace(/\D/g,''), pw=$('#rpw').value, pw2=$('#rpw2').value;
  if(nm.length<3) return err('er','اكتب اسمك الكامل');
  if(!/^\S+@\S+\.\S+$/.test(em)) return err('er','أدخل بريداً إلكترونياً صحيحاً');
  if(!/^[279]\d{7}$/.test(ph)) return err('er','رقم الهاتف 8 أرقام ويبدأ بـ 9 أو 7 أو 2');
  if(pw.length<8) return err('er','كلمة المرور 8 أحرف على الأقل'); if(pw!==pw2) return err('er','كلمتا المرور غير متطابقتين');
  if(!$('#rtr').checked) return err('er','وافق على شروط الاستخدام');
  S.accounts=S.accounts||{}; if(S.accounts[ph]&&S.accounts[ph].pw) return err('er','هذا الرقم مسجّل. سجّل الدخول.');
  S.accounts[ph]={name:nm,email:em,pw:hashPw(pw),co:''}; signIn(ph) };
};
async function certDownload(id){ const r=S.lreqs.find(x=>x.id===id); if(!r) return; const C=certOf(r), W=1240,H=1754, cv=document.createElement('canvas'); cv.width=W; cv.height=H; const g=cv.getContext('2d');
 try{ await document.fonts.load('700 40px "IBM Plex Sans Arabic"') }catch(e){}
 const F=(w,s)=>`${w} ${s}px "IBM Plex Sans Arabic", Tahoma, sans-serif`;
 g.fillStyle='#FFFDF8'; g.fillRect(0,0,W,H); g.strokeStyle='#B08A45'; g.lineWidth=6; g.strokeRect(40,40,W-80,H-80); g.lineWidth=2; g.strokeRect(58,58,W-116,H-116);
 g.fillStyle='#14284A'; g.fillRect(58,58,W-116,190); g.direction='rtl'; g.textAlign='right';
 g.fillStyle='#fff'; g.font=F(700,64); g.fillText('إعمار',W-110,150); g.font=F(400,26); g.fillStyle='#E6D8B8'; g.fillText('للتطوير والاستثمار العقاري',W-110,195);
 g.textAlign='left'; g.direction='rtl'; g.fillStyle='#fff'; g.font=F(600,30); g.fillText('وزارة الإسكان والتخطيط العمراني',110,140); g.font=F(400,24); g.fillStyle='#E6D8B8'; g.fillText('سلطنة عُمان',110,185);
 g.textAlign='center'; g.fillStyle='#8A6A2C'; g.font=F(600,30); g.fillText(r.kindWord==='الترخيص'?'ترخيص':'تصريح',W/2,345); g.fillStyle='#14284A'; g.font=F(700,52); g.fillText(C.title,W/2,420);
 g.fillStyle='#4B5563'; g.font=F(400,28); g.fillText('تشهد وزارة الإسكان والتخطيط العمراني بأن المؤسسة المذكورة أدناه استوفت الاشتراطات',W/2,505); g.fillText(`والمرفقات المطلوبة، وصدر لها ${r.kindWord} وفق البيانات التالية:`,W/2,550);
 const rows=[['اسم المؤسسة',r.co],['رقم السجل التجاري',r.cr],['الخدمة',r.t],['رقم الترخيص',C.no],['رقم الطلب',r.no],['تاريخ الإصدار',C.issued],['تاريخ الانتهاء',C.expires]];
 let y=650; rows.forEach(([k,v])=>{ g.textAlign='right'; g.fillStyle='#6B7280'; g.font=F(400,30); g.fillText(k,W-140,y); g.textAlign='left'; g.fillStyle='#14284A'; g.font=F(600,32); g.fillText(v,140,y); g.strokeStyle='#E7DFD0'; g.lineWidth=2; g.beginPath(); g.moveTo(140,y+28); g.lineTo(W-140,y+28); g.stroke(); y+=88 });
 const M=qrMatrix(C.qr), n=M.length, cs=Math.floor(260/n), qx=140, qy=H-430; g.fillStyle='#fff'; g.fillRect(qx-12,qy-12,n*cs+24,n*cs+24); g.fillStyle='#14284A'; M.forEach((row,rr)=>row.forEach((v,c)=>{ if(v) g.fillRect(qx+c*cs,qy+rr*cs,cs,cs) }));
 g.textAlign='right'; g.fillStyle='#14284A'; g.font=F(600,30); g.fillText('رمز التحقق',W-140,qy+40); g.fillStyle='#6B7280'; g.font=F(400,24); g.fillText('يحتوي الرمز على رقم الترخيص والسجل التجاري وتاريخ الصلاحية.',W-140,qy+85);
 g.strokeStyle='#B08A45'; g.lineWidth=5; g.beginPath(); g.arc(W-260,qy+200,78,0,Math.PI*2); g.stroke(); g.fillStyle='#8A6A2C'; g.font=F(700,30); g.textAlign='center'; g.fillText('معتمد',W-260,qy+212);
 const blob=await new Promise(res=>cv.toBlob(res,'image/png')), name=`${C.no}.png`;
 try{ const dl=window.claude&&await window.claude.use('downloads'); if(dl){ await dl.save({filename:name,data:blob}); toast('تم تحميل الشهادة'); return } }catch(e){ if(e&&/declin|cancel|not_granted/i.test(String(e.code||e.message))) return }
 const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download=name; document.body.appendChild(a); a.click(); setTimeout(()=>{ URL.revokeObjectURL(a.href); a.remove() },1500); toast('تم تحميل الشهادة') }
function signIn(key){ const acc=S.accounts[key]; S.user={phone:key,name:acc.name,email:acc.email||'',co:acc.co||''};
 const a=S.after; S.after=null; S.prev=[];
 if(a&&a.view==='apply'){ S.dr={id:a.id,step:1,cr:'',addr:{},files:{},ok:false}; S.prev=[['license',a.id]]; S.view='apply'; S.param=a.id } else S.view='home';
 save(); render(true); toast(`أهلاً ${acc.name.split(' ')[0]}`) }
/* refresh the tracking screen while the request moves between departments */
setInterval(()=>{ if(['track','requests','sent'].includes(S.view)&&!S.sheet&&!document.activeElement.matches('input,textarea,select')) render() },5000);

document.addEventListener('click',e=>{ let a=e.target.closest('[data-act]'); if(a&&a.dataset.act==='bd'){ if(e.target===a){ ACT.closesheet(); return } a=null }
 if(a&&ACT[a.dataset.act]){ e.preventDefault(); ACT[a.dataset.act](a); return }
 const g=e.target.closest('[data-go]'); if(g){ e.preventDefault(); S.sheet=null; if(g.dataset.root){ S.prev=[]; S.view=g.dataset.go; S.param=null; save(); render(true); return } go(g.dataset.go,g.dataset.p||null) } });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&S.sheet) ACT.closesheet() });
if(S.view==='sale'||S.view==='contact') S.view='home'; if(!['all','lic','per'].includes(S.lf)) S.lf='all'; if(['rq','pay'].includes(S.view)||(S.view==='apply'&&!S.dr)){ S.view='requests'; S.param=null }
S.sheet=null; render(true);
})();
