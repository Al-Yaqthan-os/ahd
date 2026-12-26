/* ===================== 3D project + 360° tours ===================== */
(function(){
const PH=window.PH||{};
const URLS={};
function img(k){ if(URLS[k]) return URLS[k]; const d=PH[k]; if(!d) return '';
  try{const bin=atob(d.split(',')[1]);const u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);URLS[k]=URL.createObjectURL(new Blob([u],{type:'image/jpeg'}))}catch(e){URLS[k]=d}
  return URLS[k]; }

window.phImg=img;
const PHOTO_REG={khd_top:[[67,8,27,52],[36,7,28,53],[6,8,27,52]],khd_back:[[66.5,21,29.5,49],[36,16,29,55],[4.5,21,29.5,49]],khw:[[3,17,94,66]],khd:[[3,21,28,60],[34,5,32,76],[69,21,28,60]]};

const ROOMS={
  lobby:{n:'مدخل المبنى',pano:'lobby',yaw:0,w:18,d:12,common:true},
  living:{n:'الصالة والطعام',pano:'pano2',yaw:-2.4,w:7.6,d:5.8},
  family:{n:'غرفة العائلة',pano:'pano',yaw:1.26,w:5.2,d:4.4},
  master:{n:'غرفة النوم الرئيسية',pano:'pano3',yaw:.44,w:4.8,d:4.2},
  bed2:{n:'غرفة النوم الثانية',pano:'pano4',yaw:0,w:4.0,d:3.6},
  bath:{n:'الحمّام',pano:'pano5',yaw:1.885,w:3.0,d:2.4,bath:true}
};
const bedsOf=id=>typeOf(+id.split('-')[1])[3];
const roomsFor=id=>{const b=bedsOf(id),L=b===1?['living','master','bath']:b===2?['living','master','bed2','bath']:['living','family','master','bed2','bath'];return (PH.lobby?['lobby']:[]).concat(L)};
const FIN={bare:'غير مفروشة',furn:'مفروشة'};
const GAL=[['building','واجهة المبنى'],['g_living','الصالة والطعام'],['g_kitchen','المطبخ'],['g_master','غرفة النوم الرئيسية'],['g_bed2','غرفة النوم الثانية'],['g_bath','الحمّام']];

/* ---------- WebGL engine ---------- */
const GL=window.__GL={ok:null,r:null,c:null,raf:0,host:null,scene:null,cam:null,ctl:null,onTap:null,clear:0x1a1d1b};
function glOK(){ if(GL.ok!==null) return GL.ok; if(!window.THREE) return false; try{const c=document.createElement('canvas');GL.ok=!!(window.THREE&&(c.getContext('webgl')||c.getContext('experimental-webgl')))}catch(e){GL.ok=false} return GL.ok }
function ensureGL(){
  if(GL.r) return true; if(!glOK()) return false;
  try{
    GL.c=document.createElement('canvas'); GL.c.className='glc'; GL.c.setAttribute('aria-label','عرض ثلاثي الأبعاد قابل للتدوير');
    GL.r=new THREE.WebGLRenderer({canvas:GL.c,antialias:true});
    GL.r.setPixelRatio(Math.min(2,window.devicePixelRatio||1)); GL.r.outputEncoding=THREE.sRGBEncoding;
    bindPointer(GL.c); addEventListener('resize',fit);
    return true;
  }catch(e){GL.ok=false;return false}
}
function fit(){ if(!GL.host||!GL.r) return; const w=Math.max(1,GL.host.clientWidth),h=Math.max(1,GL.host.clientHeight); GL.r.setSize(w,h,false); GL.cam.aspect=w/h; GL.cam.updateProjectionMatrix() }
function mountGL(host,scene,cam,ctl,onTap,clear){
  host.insertBefore(GL.c,host.firstChild); GL.host=host; GL.scene=scene; GL.cam=cam; GL.ctl=ctl; GL.onTap=onTap;
  GL.r.setClearColor(clear??0x1a1d1b); fit(); if(!GL.raf) loop();
}
function loop(){
  if(!GL.host||!GL.host.isConnected){GL.raf=0;GL.host=null;return}
  GL.raf=requestAnimationFrame(loop);
  GL.ctl.apply(GL.cam); GL.r.render(GL.scene,GL.cam);
}
function bindPointer(c){
  const pts=new Map(); let down=null, pinch=0;
  c.addEventListener('pointerdown',e=>{try{c.setPointerCapture(e.pointerId)}catch(_){}
    pts.set(e.pointerId,{x:e.clientX,y:e.clientY}); if(GL.ctl) GL.ctl.auto=false; syncAutoBtn();
    if(pts.size===1) down={x:e.clientX,y:e.clientY,m:0}; else {down=null;const [a,b]=[...pts.values()];pinch=Math.hypot(a.x-b.x,a.y-b.y)}});
  c.addEventListener('pointermove',e=>{const p=pts.get(e.pointerId); if(!p) return;
    const dx=e.clientX-p.x, dy=e.clientY-p.y; p.x=e.clientX; p.y=e.clientY;
    if(pts.size>=2){const [a,b]=[...pts.values()];const d=Math.hypot(a.x-b.x,a.y-b.y); if(pinch&&d) GL.ctl.zoom(pinch/d); pinch=d; return}
    if(down) down.m+=Math.abs(dx)+Math.abs(dy); GL.ctl&&GL.ctl.drag(dx,dy)});
  const up=e=>{pts.delete(e.pointerId); if(pts.size<2) pinch=0;
    if(down&&down.m<7&&GL.onTap){const r=c.getBoundingClientRect(); GL.onTap((e.clientX-r.left)/r.width*2-1,-((e.clientY-r.top)/r.height)*2+1)}
    down=null};
  c.addEventListener('pointerup',up); c.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);down=null});
  c.addEventListener('wheel',e=>{e.preventDefault(); GL.ctl&&GL.ctl.zoom(e.deltaY>0?1.1:0.9)},{passive:false});
  c.addEventListener('keydown',e=>{const k={ArrowLeft:[-30,0],ArrowRight:[30,0],ArrowUp:[0,-20],ArrowDown:[0,20]}[e.key]; if(k&&GL.ctl){e.preventDefault();GL.ctl.auto=false;GL.ctl.drag(k[0],k[1])} if(e.key==='+'||e.key==='=')GL.ctl.zoom(.9); if(e.key==='-')GL.ctl.zoom(1.1)});
  c.tabIndex=0;
}
const angTo=(from,to)=>{let d=(to-from)%(Math.PI*2); if(d>Math.PI)d-=Math.PI*2; if(d<-Math.PI)d+=Math.PI*2; return from+d};
function syncAutoBtn(){const b=document.querySelector('[data-act="vauto"],[data-act="tauto"]'); if(b&&GL.ctl) b.classList.toggle('on',!!GL.ctl.auto)}

/* orbit around the project */
function orbitCtl(){
  const c={yaw:.55,pitch:.3,dist:70,tgt:new THREE.Vector3(0,9,0),goal:null,auto:false,
    drag(dx,dy){c.goal=null;c.yaw-=dx*.008;c.pitch=Math.max(.03,Math.min(1.48,c.pitch+dy*.006))},
    zoom(f){c.goal=null;c.dist=Math.max(14,Math.min(130,c.dist*f))},
    to(g){if(g.yaw!=null)g.yaw=angTo(c.yaw,g.yaw);c.goal=g;c.auto=false},
    apply(cam){
      if(c.goal){let done=true;for(const k of ['yaw','pitch','dist'])if(c.goal[k]!=null){c[k]+=(c.goal[k]-c[k])*.1;if(Math.abs(c.goal[k]-c[k])>.002)done=false}
        if(c.goal.tgt){c.tgt.lerp(c.goal.tgt,.1);if(c.tgt.distanceTo(c.goal.tgt)>.02)done=false} if(done)c.goal=null}
      else if(c.auto) c.yaw+=.003;
      const cp=Math.cos(c.pitch); cam.position.set(c.tgt.x+c.dist*cp*Math.sin(c.yaw),c.tgt.y+c.dist*Math.sin(c.pitch),c.tgt.z+c.dist*cp*Math.cos(c.yaw)); cam.lookAt(c.tgt)}};
  return c;
}
/* look around from inside a room */
function lookCtl(){
  const c={yaw:0,pitch:0,fov:75,auto:false,
    drag(dx,dy){c.yaw-=dx*.005;c.pitch=Math.max(-1.35,Math.min(1.35,c.pitch+dy*.005))},
    zoom(f){c.fov=Math.max(35,Math.min(95,c.fov*f))},
    apply(cam){ if(c.auto) c.yaw+=.0018; if(Math.abs(cam.fov-c.fov)>.01){cam.fov=c.fov;cam.updateProjectionMatrix()}
      const cp=Math.cos(c.pitch),p=cam.position; cam.lookAt(p.x+cp*Math.sin(c.yaw),p.y+Math.sin(c.pitch),p.z-cp*Math.cos(c.yaw))}};
  return c;
}
function ctex(w,h,draw,rx,ry){const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;if(rx){t.wrapS=t.wrapT=THREE.RepeatWrapping;t.repeat.set(rx,ry)}t.anisotropy=4;return t}

/* ---------- the project: three real-style buildings ---------- */
const xOf=l=>{const bs=PROJECTS[BLDG[l].p].b;return bs.length===1?0:[-25,0,25][bs.indexOf(l)]};
const NAMES={A:'الريّان',B:'النسيم',C:'الصخرة',D:'الوادي',E:'الفلج',F:'السدر',G:'المدار',H:'الأفق',I:'الواحة',J:'اللبان',K:'البحر',L:'الجبل',M:'الشاطئ',N:'النخيل',O:'القلعة',P:'المرتفع',Q:'السفح',R:'الغاف',S:'اللؤلؤ',T:'المرجان',U:'المرفأ',V:'الموج',W:'الربى',X:'السهل',Y:'المدى'};
const STYLE_OF={A:'modern',B:'modern',C:'modern',D:'luxe',E:'luxetall',F:'luxe',G:'coastal',H:'coastal',I:'omani',J:'omani',K:'coastal',L:'terrace',M:'coastal',N:'terrace',O:'omani',P:'coastal',Q:'terrace',R:'omani',S:'modern',T:'luxe',U:'coastal',V:'terrace',W:'omani',X:'terrace',Y:'luxetall'};
const STYLES={luxe:'برج سكني فاخر: إطار حجري فاتح، شرفات زجاجية بأحواض زرع، كاسرات خشبية، وسطح بمظلة',luxetall:'البرج الرئيسي: مدخل زجاجي بارتفاع طابقين بأعمدة حجرية، واجهة زجاجية وسطية، وتاج علوي مضيء',modern:'تصميم معاصر: جناح مكسو بالخشب بنوافذ شبكية، وجناح أبيض بزاوية منحنية وشرفات زجاجية ملتفّة، وطابق أرضي داكن للمحلات',omani:'طراز عُماني حديث: أقواس عميقة، مشربيات، أبراج زاوية وشُرفات مسنّنة',coastal:'طراز ساحلي معاصر: شرفات بيضاء ممتدة، زجاج من الأرض للسقف، وكاسرات شمس خشبية',terrace:'طراز جبلي متدرّج: حجر رملي، نوافذ عميقة بإطارات خشبية، وتراسات مزروعة'};
const STC={avail:0x3FA35B,res:0xE8A530,sold:0xC0423F,mine:0x2F72C4};
let BS=null; const BSS={};
function buildProject(PID){
  const T=THREE, sc=new T.Scene(), panels=[], R=GL.r;
  R.shadowMap.enabled=true; R.shadowMap.type=T.PCFSoftShadowMap; R.toneMapping=T.ACESFilmicToneMapping; R.toneMappingExposure=1.05;
  /* sky + reflections */
  sc.background=ctex(4,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#5F9DC9');gr.addColorStop(.6,'#CFE0E8');gr.addColorStop(1,'#F2E2C4');g.fillStyle=gr;g.fillRect(0,0,w,h)});
  try{const eq=ctex(512,256,(g,w,h)=>{const gr=g.createLinearGradient(0,0,0,h);gr.addColorStop(0,'#4F8FBF');gr.addColorStop(.48,'#D7E6EE');gr.addColorStop(.52,'#D9C7A6');gr.addColorStop(1,'#A89272');g.fillStyle=gr;g.fillRect(0,0,w,h);const s=g.createRadialGradient(w*.62,h*.2,2,w*.62,h*.2,60);s.addColorStop(0,'rgba(255,250,235,1)');s.addColorStop(1,'rgba(255,250,235,0)');g.fillStyle=s;g.fillRect(0,0,w,h)});
    eq.mapping=T.EquirectangularReflectionMapping; const pm=new T.PMREMGenerator(R); sc.environment=pm.fromEquirectangular(eq).texture; pm.dispose()}catch(e){}
  sc.fog=new T.Fog(0xE4DED2,140,330);
  sc.add(new T.HemisphereLight(0xEAF3FF,0xB49C78,.55));
  const sun=new T.DirectionalLight(0xFFF0D6,1.5); sun.position.set(45,70,40); sun.castShadow=true;
  Object.assign(sun.shadow.camera,{left:-60,right:60,top:50,bottom:-40,near:10,far:220}); sun.shadow.mapSize.set(2048,2048); sun.shadow.bias=-.0004; sun.shadow.normalBias=.02;
  sc.add(sun); sc.add(sun.target);

  /* textures & materials */
  const noise=(base,amt,n)=>(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<n;i++){const v=Math.random()<.5?0:255;g.fillStyle=`rgba(${v},${v},${v},${Math.random()*amt})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*2,1+Math.random()*2)}};
  const M=o=>new T.MeshStandardMaterial(Object.assign({roughness:.9,metalness:0},o));
  const stucco=M({map:ctex(256,256,noise('#F5F0E7',.07,7000),3,3)});
  const stuccoW=M({map:ctex(256,256,noise('#EFE6D6',.07,7000),3,3)});
  const greyStucco=M({map:ctex(256,256,noise('#E4E2DD',.06,6000),3,3)});
  const sandstone=M({map:ctex(256,256,(g,w,h)=>{g.fillStyle='#D3B68A';g.fillRect(0,0,w,h);for(let r=0;r<8;r++)for(let c=-1;c<5;c++){const x=c*64+(r%2?32:0),y=r*32;const v=Math.random()*24-12;g.fillStyle=`rgb(${211+v},${182+v},${138+v})`;g.fillRect(x+2,y+2,60,28)}noise('rgba(0,0,0,0)',.06,3000)(g,w,h)},4,4),roughness:.95});
  const stoneBase=M({map:ctex(256,256,(g,w,h)=>{g.fillStyle='#B59C78';g.fillRect(0,0,w,h);for(let r=0;r<4;r++)for(let c=-1;c<3;c++){const v=Math.random()*20-10;g.fillStyle=`rgb(${170+v},${147+v},${113+v})`;g.fillRect(c*128+(r%2?64:0)+3,r*64+3,122,58)}},3,1)});
  const woodTex=ctex(128,128,(g,w,h)=>{g.fillStyle='#8B5E3C';g.fillRect(0,0,w,h);for(let i=0;i<60;i++){g.strokeStyle=`rgba(50,28,12,${Math.random()*.35})`;g.beginPath();const x=Math.random()*w;g.moveTo(x,0);g.bezierCurveTo(x+4,h*.3,x-4,h*.6,x+2,h);g.stroke()}});
  const wood=M({map:woodTex,roughness:.7});
  const white=M({color:0xFBF9F4,roughness:.6});
  const dark=M({color:0x2F2B26,roughness:.8});
  const steel=M({color:0x4A4D50,metalness:.6,roughness:.4});
  const railGlass=new T.MeshStandardMaterial({color:0xCFE6EE,transparent:true,opacity:.32,roughness:.05,metalness:.2,depthWrite:false});
  const winGlass=new T.MeshStandardMaterial({color:0x6F95A6,metalness:.85,roughness:.08});
  const mashr=M({map:ctex(256,256,(g,w,h)=>{g.fillStyle='#E7D8BC';g.fillRect(0,0,w,h);g.globalCompositeOperation='destination-out';const s=32;for(let y=0;y<h;y+=s)for(let x=0;x<w;x+=s){g.beginPath();g.moveTo(x+s/2,y+5);g.lineTo(x+s-5,y+s/2);g.lineTo(x+s/2,y+s-5);g.lineTo(x+5,y+s/2);g.closePath();g.fill()}},2,2),transparent:true,alphaTest:.5,side:T.DoubleSide});
  const green=M({color:0x5E7F45,flatShading:true});

  const mk=(geo,mat,x,y,z,p,cast=true)=>{const o=new T.Mesh(geo,mat);o.position.set(x,y,z);o.castShadow=cast;o.receiveShadow=true;(p||sc).add(o);return o};
  const box=(w,h,d,mat,x,y,z,p)=>mk(new T.BoxGeometry(w,h,d),mat,x,y,z,p);
  const plane=(w,h,mat,x,y,z,ry,p)=>{const o=mk(new T.PlaneGeometry(w,h),mat,x,y,z,p,false);o.rotation.y=ry||0;return o};
  const archShape=(w,h,y0=0)=>{const s=new T.Shape(),r=w/2;s.moveTo(-r,y0);s.lineTo(r,y0);s.lineTo(r,y0+h-r);s.absarc(0,y0+h-r,r,0,Math.PI,false);s.lineTo(-r,y0);return s};
  const addPanel=(g,geo,x,y,z,id,base)=>{const mat=new T.MeshStandardMaterial({color:base,metalness:.7,roughness:.12,emissive:0x000000});const p=mk(geo,mat,x,y,z,g,false);p.userData={id,base};panels.push(p);return p};
  const label=(g,b,y)=>{const s=new T.Sprite(new T.SpriteMaterial({map:ctex(320,112,(c,w,h)=>{c.fillStyle='#12402E';const r=48;c.beginPath();c.moveTo(r,8);c.arcTo(w-8,8,w-8,h-8,r);c.arcTo(w-8,h-8,8,h-8,r);c.arcTo(8,h-8,8,8,r);c.arcTo(8,8,w-8,8,r);c.fill();c.fillStyle='#F3EFE6';c.font='bold 52px Tahoma,Arial';c.textAlign='center';c.textBaseline='middle';c.fillText(`${bL(b)} · ${NAMES[b]}`,w/2,h/2+4)}),depthTest:false,toneMapped:false}));s.scale.set(8,2.8,1);s.position.set(0,y,0);s.renderOrder=10;g.add(s)};
  const NF=5;

  /* ===== A · Al Rayyan: modern Omani ===== */
  const dOmani=(LT,X)=>{const g=new T.Group();g.position.x=X;sc.add(g);
    const W=15.6,D=13,GH=4.4,FH=3.3,H=GH+NF*FH,TW=2.6,FW=2.6,FZ=D/2;
    box(W,H,D,stucco,0,H/2,0,g); box(W+.3,.7,D+.3,stoneBase,0,.35,0,g);
    // corner towers
    [-1,1].forEach(s=>{const x=s*(W/2-TW/2); box(TW,H+2.4,TW,stuccoW,x,(H+2.4)/2,FZ-TW/2+.5,g);
      for(let f=0;f<=NF;f++){plane(.32,1.7,dark,x,(f?GH+(f-1)*FH:.6)+1.2,FZ+.51,0,g)}
      for(let i=0;i<4;i++){box(.42,.7,.3,stuccoW,x-TW/2+.33+i*.65,H+2.75,FZ+.5,g);box(.42,.7,.3,stuccoW,x-TW/2+.33+i*.65,H+2.75,FZ-TW+.5,g)}});
    // ground arcade with wooden doors
    for(let k=0;k<4;k++){const x=5.2-FW*(k+.5);mk(new T.ShapeGeometry(archShape(2.1,3.4)),dark,x,.7,FZ+.02,g,false);if(k===1||k===2)mk(new T.ShapeGeometry(archShape(1.5,2.6)),wood,x,.7,FZ+.04,g,false)}
    // units: deep arches carved into the facade
    for(let f=1;f<=NF;f++){const y0=GH+(f-1)*FH;
      for(let k=1;k<=4;k++){const x=5.2-FW*(k-.5), id=`${LT}-${(f-1)*4+k}`;
        const frame=archShape(1.9,2.75,.22); const outer=new T.Shape(); outer.moveTo(-FW/2,0);outer.lineTo(FW/2,0);outer.lineTo(FW/2,FH);outer.lineTo(-FW/2,FH);outer.lineTo(-FW/2,0); outer.holes.push(frame);
        mk(new T.ExtrudeGeometry(outer,{depth:.45,bevelEnabled:false}),stucco,x,y0,FZ,g);
        addPanel(g,new T.ShapeGeometry(archShape(1.9,2.75,.22)),x,y0,FZ+.02,id,0x5F8597);
        const sc2=mk(new T.PlaneGeometry(1.9,.95),mashr,x,y0+.7,FZ+.32,g,false); sc2.castShadow=true;
      }
      box(10.6,.18,.6,stuccoW,0,y0,FZ+.3,g);
    }
    // crenellated parapet (sharafat)
    for(let x=-W/2+TW+.3;x<W/2-TW;x+=.85){box(.5,.6,.28,stuccoW,x,H+.3,FZ+.25,g);box(.24,.3,.28,stuccoW,x,H+.75,FZ+.25,g)}
    for(let z=-D/2+.4;z<FZ-TW;z+=.85)[-1,1].forEach(s=>{box(.28,.6,.5,stuccoW,s*(W/2-.14),H+.3,z,g)});
    // side mashrabiya bays and back windows
    [-1,1].forEach(s=>{for(let f=0;f<NF;f++){const y=GH+f*FH+1.6;const m=mk(new T.PlaneGeometry(2.4,2.2),mashr,s*(W/2+.03),y,-1.5,g,false);m.rotation.y=s*Math.PI/2;
      const w2=plane(1.1,1.6,winGlass,s*(W/2+.02),y,2.8,s*Math.PI/2,g);box(.12,1.8,1.4,wood,s*(W/2+.06),y,2.8,g)}});
    for(let f=0;f<NF;f++)for(let k=0;k<5;k++){const x=-W/2+2+k*(W-4)/4;plane(1.2,1.6,winGlass,x,GH+f*FH+1.7,-D/2-.02,Math.PI,g);box(1.5,.12,.3,stuccoW,x,GH+f*FH+.85,-D/2-.12,g)}
    label(g,LT,H+6);
  };

  /* ===== B · Al Naseem: contemporary coastal ===== */
  const dCoastal=(LT,X)=>{const g=new T.Group();g.position.x=X;sc.add(g);
    const W=16.4,D=13,GH=4.8,FH=3.3,H=GH+NF*FH,CD=D-2.4,FZ=CD/2,FW=(W-1.2)/4;
    box(W-.6,H,CD,greyStucco,0,H/2,-0,g);
    // double-height glass lobby + stone flanks
    plane(W-5,GH-.4,winGlass,0,(GH-.4)/2+.2,FZ+.03,0,g); box(2.2,GH,CD+.2,stoneBase,-(W/2-1.4),GH/2,0,g); box(2.2,GH,CD+.2,stoneBase,W/2-1.4,GH/2,0,g);
    box(7,.35,3.2,white,0,GH-.1,FZ+1.6,g); [-3,3].forEach(x=>box(.2,GH-.3,.2,steel,x,(GH-.3)/2,FZ+3,g));
    for(let f=1;f<=NF;f++){const y0=GH+(f-1)*FH;
      box(W+.8,.34,D+.4,white,0,y0,1.0,g); // wrap-around slab
      const rail=mk(new T.BoxGeometry(W+.6,1.05,.04),railGlass,0,y0+.7,FZ+2.3,g,false); rail.castShadow=false;
      box(W+.6,.06,.08,steel,0,y0+1.23,FZ+2.3,g);
      for(let k=1;k<=4;k++){const x=W/2-.6-FW*(k-.5), id=`${LT}-${(f-1)*4+k}`;
        addPanel(g,new T.PlaneGeometry(FW-.35,FH-.5),x,y0+.17+(FH-.5)/2,FZ+.03,id,0x7FA7B8);
        box(.08,FH-.5,.1,steel,x,y0+.17+(FH-.5)/2,FZ+.08,g);
      }
      for(let k=0;k<=4;k++) box(.18,FH-.34,.25,greyStucco,W/2-.6-FW*k,y0+(FH)/2,FZ+.1,g);
      // timber louvers at both ends of each balcony
      [-1,1].forEach(s=>{for(let i=0;i<7;i++) box(.07,FH-.36,.28,wood,s*(W/2+.2)-s*i*.2,y0+.17+(FH-.36)/2,FZ+1.6,g)});
    }
    box(W+1,.5,D+.6,white,0,H+.25,.9,g);
    // roof pergola
    for(let i=0;i<10;i++) box(.14,.22,6,wood,-4.5+i,H+3,-1,g); [-5,5].forEach(x=>[-3.8,1.8].forEach(z=>box(.25,2.8,.25,steel,x,H+1.6,z,g)));
    // back + sides
    for(let f=0;f<NF;f++){for(let k=0;k<6;k++)plane(1.6,2,winGlass,-W/2+2+k*(W-4)/5,GH+f*FH+1.65,-CD/2-.02,Math.PI,g);
      [-1,1].forEach(s=>{plane(3.2,2.2,winGlass,s*(W/2-.28),GH+f*FH+1.6,0,s*Math.PI/2,g)})}
    label(g,LT,H+7);
  };

  /* ===== C · Al Sakhra: terraced sandstone ===== */
  const dTerrace=(LT,X)=>{const g=new T.Group();g.position.x=X;sc.add(g);
    const W=16,D=14,GH=4.2,FH=3.3,FW=3.6;
    box(W,GH,D-3.2,stoneBase,0,GH/2,-1.6,g);
    // shaded portico
    plane(W-2,GH-1.2,dark,0,(GH-1.2)/2,D/2-3.19,0,g); box(W,.8,1.8,sandstone,0,GH-.4,D/2-.9,g);
    for(let i=0;i<6;i++) box(.55,GH-.8,.55,sandstone,-W/2+.6+i*(W-1.2)/5,(GH-.8)/2,D/2-.4,g);
    let top=GH;
    for(let f=1;f<=NF;f++){const set=f>=4?(f-3)*1.7:0, d=D-set, y0=GH+(f-1)*FH, fz=D/2-set;
      box(W,FH,d,sandstone,0,y0+FH/2,-set/2,g); top=y0+FH;
      for(let k=1;k<=4;k++){const x=W/2-1-FW*(k-.5), id=`${LT}-${(f-1)*4+k}`;
        addPanel(g,new T.PlaneGeometry(2.1,2.0),x,y0+1.55,fz+.02,id,0x587A8A);
        [[2.5,.16,0,1.08],[2.5,.16,0,-1.08]].forEach(([w,h,dx,dy])=>box(w,h,.45,wood,x+dx,y0+1.55+dy,fz+.22,g));
        [-1,1].forEach(s=>{box(.16,2.2,.45,wood,x+s*1.17,y0+1.55,fz+.22,g); const sh=box(.55,2,.06,wood,x+s*1.55,y0+1.55,fz+.12,g);});
      }
      for(let k=0;k<=4;k++) box(.35,FH,.6,sandstone,W/2-1-FW*k,y0+FH/2,fz+.3,g);
      if(set>0){ // terrace in front of a set-back floor: parapet + planters
        const tz=fz+.85; box(W,.9,.3,sandstone,0,y0+.45,fz+1.55,g);
        for(let i=0;i<6;i++){box(1.8,.55,.6,sandstone,-W/2+1.6+i*2.55,y0+.3,tz,g);const b=mk(new T.SphereGeometry(.55,7,5),green,-W/2+1.6+i*2.55,y0+.75,tz,g);b.scale.set(1.5,.7,.9)}
      }
    }
    const setTop=(NF-3)*1.7; box(W+.2,.5,D-setTop+.2,sandstone,0,top+.25,-setTop/2,g);
    for(let i=0;i<9;i++) box(.16,.22,5,wood,-6+i*1.5,top+3,-setTop/2-1,g); [-6,6].forEach(x=>[-3.5,1.5].forEach(z=>box(.3,2.8,.3,sandstone,x,top+1.6,z-setTop/2,g)));
    for(let f=0;f<NF;f++){for(let k=0;k<5;k++){plane(1.3,1.6,winGlass,-W/2+2+k*(W-4)/4,GH+f*FH+1.65,-D/2-.02,Math.PI,g)}
      [-1,1].forEach(s=>{for(let k=0;k<3;k++){const z=-D/2+2.5+k*3.2; if(z<D/2-(f>=3?(f-2)*1.7:0)-1) plane(1.3,1.6,winGlass,s*(W/2+.02),GH+f*FH+1.65,z,s*Math.PI/2,g)}})}
    label(g,LT,top+6);
  };
  const dModern=(LT,X)=>{const g=new T.Group();g.position.x=X;sc.add(g);
    const GH=4.2,FH=3.3,H=GH+NF*FH;
    const clad=M({map:ctex(256,256,(c,w,h)=>{c.fillStyle='#F1F2F0';c.fillRect(0,0,w,h);c.strokeStyle='rgba(110,116,122,.32)';c.lineWidth=2;for(let y=0;y<h;y+=32){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}},.25,.25),roughness:.55});
    const brick=M({map:ctex(256,256,(c,w,h)=>{c.fillStyle='#35373B';c.fillRect(0,0,w,h);c.strokeStyle='rgba(0,0,0,.5)';c.lineWidth=2;for(let y=0;y<h;y+=14){c.beginPath();c.moveTo(0,y);c.lineTo(w,y);c.stroke()}},.3,.3),roughness:.9});
    const wt=woodTex.clone(); wt.needsUpdate=true; wt.wrapS=wt.wrapT=T.RepeatWrapping; wt.repeat.set(5,4);
    const woodC=M({map:wt,roughness:.6}), woodS=M({map:woodTex,roughness:.6});
    const darkP=M({color:0x2A2C30,roughness:.5,metalness:.2});
    const lamp=new T.MeshBasicMaterial({color:0xFFE9B8});
    const foot=(x0,x1,z0,z1,r)=>{const s=new T.Shape();s.moveTo(x0,-z0);s.lineTo(x1,-z0);s.lineTo(x1,-(z1-r));s.absarc(x1-r,-(z1-r),r,0,-Math.PI/2,true);s.lineTo(x0,-z1);s.lineTo(x0,-z0);return s};
    const extr=(shape,h,mat,y)=>{const m=mk(new T.ExtrudeGeometry(shape,{depth:h,bevelEnabled:false,curveSegments:20}),mat,0,y,0,g);m.rotation.x=-Math.PI/2;return m};
    const segs=(pts,y,h,mat,th)=>{for(let i=0;i<pts.length-1;i++){const [x1,z1]=pts[i],[x2,z2]=pts[i+1],dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz);if(L<.01)continue;
      const m=mk(new T.BoxGeometry(L+.02,h,th),mat,(x1+x2)/2,y,(z1+z2)/2,g,false);m.rotation.y=-Math.atan2(dz,dx)}};
    // dark brick podium with a rounded corner, white clad wing, timber wing
    extr(foot(-10,10,-6,6,3),GH,brick,0);
    extr(foot(-.8,10,-6,6,3),H-GH,clad,GH);
    extr(foot(-.95,10.15,-6.15,6.15,3.15),.18,darkP,H);
    box(9.2,NF*FH+.3,11,woodC,-5.4,GH+(NF*FH+.3)/2,-.5,g);
    box(9.4,.16,11.2,darkP,-5.4,H+.38,-.5,g);
    box(6,2.4,6,clad,3,H+1.2,-2.2,g);
    // shopfronts + entrance
    [-8.2,-5.2,-2.4,3.2,6].forEach(x=>{plane(2.3,2.3,winGlass,x,1.65,6.03,0,g);box(2.5,.12,.12,darkP,x,2.85,6.06,g)});
    plane(1.8,2.9,winGlass,.4,1.45,6.03,0,g); box(.08,2.9,.1,steel,.4,1.45,6.07,g); box(2,.1,.12,steel,.4,2.95,6.07,g);
    [-4.5,-1.5,1.5].forEach(z=>plane(.9,2.3,winGlass,10.03,1.65,z,Math.PI/2,g));
    for(let f=1;f<=NF;f++){const y0=GH+(f-1)*FH;
      // white wing: curved wrap-around balcony with timber soffit, glass rail and downlights
      if(f<NF){ extr(foot(.2,11.7,-3.4,7.7,4.7),.32,clad,y0); extr(foot(.2,11.7,-3.4,7.7,4.7),.03,woodS,y0-.03);
        const pts=[[.2,7.7]]; for(let i=0;i<=10;i++){const a=Math.PI/2*i/10; pts.push([7+4.7*Math.sin(a),3+4.7*Math.cos(a)])} pts.push([11.7,-3.4]);
        segs(pts,y0+.32+.5,1,railGlass,.04); segs(pts,y0+.32+1.02,.05,steel,.06);
        [[2,7.2],[5,7.2],[9.4,5.8],[11.2,1],[11.2,-2]].forEach(([x,z])=>{const l=mk(new T.CircleGeometry(.09,12),lamp,x,y0-.05,z,g,false);l.rotation.x=Math.PI/2}); }
      [[1,5.2,3],[2,1.6,2.4]].forEach(([k,x,w])=>addPanel(g,new T.PlaneGeometry(w,FH-.55),x,y0+.35+(FH-.55)/2,6.02,`${LT}-${(f-1)*4+k}`,0x55707E));
      [-4.6,-2.6,.4,2.4].forEach(z=>{plane(.7,FH-.7,winGlass,10.02,y0+FH/2+.1,z,Math.PI/2,g)});
      // timber wing: framed windows, narrow slots, hanging balconies
      [[3,-3.3],[4,-7.3]].forEach(([k,x])=>{box(2.9,FH-.25,.06,darkP,x,y0+FH/2+.1,5.02,g);
        addPanel(g,new T.PlaneGeometry(2.3,FH-.75),x,y0+FH/2+.1,5.07,`${LT}-${(f-1)*4+k}`,0x55707E);
        if((f+k)%2===0){box(2.6,.16,1.1,woodS,x,y0+.15,5.6,g);segs([[x-1.3,6.15],[x+1.3,6.15]],y0+.75,1,railGlass,.04);segs([[x-1.3,6.15],[x+1.3,6.15]],y0+1.27,.05,steel,.05)}});
      [-1.6,-5.3,-9.3].forEach(x=>{box(.7,FH-.6,.05,darkP,x,y0+FH/2+.1,5.03,g);plane(.5,FH-.8,winGlass,x,y0+FH/2+.1,5.07,0,g)});
      for(let k=0;k<4;k++) plane(1.1,1.7,winGlass,-10.03,y0+1.8,-4+k*2.7,-Math.PI/2,g);
      // back
      for(let k=0;k<4;k++) plane(1.4,1.8,winGlass,-8.6+k*2.3,y0+1.75,-6.03,Math.PI,g);
      for(let k=0;k<4;k++) plane(1.4,1.8,winGlass,.8+k*2.4,y0+1.75,-6.03,Math.PI,g);
    }
    for(let k=0;k<6;k++) plane(1.6,2,winGlass,-8.5+k*3.4,1.6,-6.03,Math.PI,g);
    label(g,LT,H+6);
  };
  const dLuxe=(LT,X,tall)=>{const g=new T.Group();g.position.x=X;sc.add(g);
    const W=tall?16:15,D=12,GH=tall?6:4.2,FH=tall?3.7:3.3,H=GH+NF*FH,FZ=D/2;
    const stone=M({map:ctex(256,256,noise('#E8DECD',.05,5000),2,3),roughness:.75});
    const darkC=M({color:0x34373C,roughness:.55,metalness:.25});
    const warm=new T.MeshStandardMaterial({color:0xF3D39C,emissive:0xC9873A,emissiveIntensity:.45,roughness:.35});
    const glow=new T.MeshBasicMaterial({color:0xFFD9A0});
    const wt=woodTex.clone(); wt.needsUpdate=true;
    const louv=M({map:wt,roughness:.55});
    box(W-1.4,H,D-1.2,darkC,0,H/2,-.6,g);
    [-1,1].forEach(s=>{box(2.4,H,D,stone,s*(W/2-1.2),H/2,0,g);
      for(let f=0;f<NF;f++){const y=GH+f*FH+FH/2+.1;plane(1,FH-.9,winGlass,s*(W/2-1.2),y,FZ+.02,0,g);box(1.2,.1,.12,darkC,s*(W/2-1.2),y-(FH-.9)/2,FZ+.06,g)}});
    box(W+(tall?2.4:1.2),.55,D+(tall?2:1),stone,0,H+.28,.3,g);
    box(W+(tall?2.2:1),.06,.06,glow,0,H-.02,FZ+(tall?1.2:.7),g);
    // ground floor: warm glass lobby, stone columns, entrance canopy and steps
    plane(W-5,GH-.8,warm,0,(GH-.8)/2+.3,FZ-.55,0,g);
    for(let i=0;i<5;i++) box(.45,GH-.4,.45,stone,-(W-5)/2+i*(W-5)/4,(GH-.4)/2,FZ-.3,g);
    if(tall){box(W-3,.45,3.4,stone,0,GH-.2,FZ+1.2,g);box(W-6,.05,.05,glow,0,GH-.45,FZ+2.85,g);
      for(let i=0;i<3;i++) box(6-i*.6,.18,.7,stone,0,.09+i*.18,FZ+3.6-i*.6,g)}
    // timber louver strip on the inner side
    const sIn=LT==='D'?1:LT==='F'?-1:0;
    if(sIn) for(let i=0;i<8;i++) box(.07,H-GH-.4,.22,louv,sIn*(W/2-2.65)-sIn*i*.16,GH+(H-GH)/2,FZ-.45,g);
    if(tall) [-1,1].forEach(s=>{for(let i=0;i<3;i++) box(.12,H-GH,.3,darkC,s*(.5+i*.35),GH+(H-GH)/2,FZ-.5,g)});
    const ux=tall?[4.6,1.9,-1.9,-4.6]:[4.2,1.5,-1.5,-4.2], uw=tall?2.4:2.5;
    for(let f=1;f<=NF;f++){const y0=GH+(f-1)*FH;
      [[ux[0],ux[1]],[ux[2],ux[3]]].forEach(([a,b2])=>{const cx=(a+b2)/2,w=Math.abs(a-b2)+uw+.4;
        box(w,.26,1.7,white,cx,y0,FZ+.2,g);
        const z=FZ+1.02; segs2([[cx-w/2,z],[cx+w/2,z]],y0+.75,1,railGlass,.04,g); segs2([[cx-w/2,z],[cx+w/2,z]],y0+1.27,.05,steel,.05,g);
        [cx-w/2+.35,cx+w/2-.35].forEach(px=>{box(.4,.4,.4,white,px,y0+.33,z-.3,g);const pl=mk(new T.SphereGeometry(.32,8,6),green,px,y0+.72,z-.3,g)});
        const l=mk(new T.CircleGeometry(.08,10),glow,cx,y0-.02,FZ+.6,g,false);l.rotation.x=Math.PI/2});
      ux.forEach((x,i)=>addPanel(g,new T.PlaneGeometry(uw,FH-.5),x,y0+.3+(FH-.5)/2,FZ-1.18,`${LT}-${(f-1)*4+i+1}`,0xB89A6A));
      for(let k=0;k<4;k++) plane(1.5,1.8,winGlass,-W/2+2.4+k*(W-4.8)/3,y0+1.8,-D/2-.02,Math.PI,g);
      [-1,1].forEach(s=>{for(let k=0;k<3;k++) plane(1.1,1.7,winGlass,s*(W/2+.02),y0+1.8,-4+k*3.2,s*Math.PI/2,g)});
    }
    if(!tall){ for(let i=0;i<9;i++) box(.14,.2,5,louv,-5+i*1.25,H+2.6,-1.5,g); [-5.2,5.2].forEach(x=>[-3.8,.8].forEach(z=>box(.22,2.3,.22,darkC,x,H+1.4,z,g)));
      segs2([[-W/2+.4,FZ+.3],[W/2-.4,FZ+.3]],H+1.1,1,railGlass,.04,g); [-4,-1,2,5].forEach(x=>{const b3=mk(new T.SphereGeometry(.45,8,6),green,x,H+.9,FZ-.4,g)}) }
    label(g,LT,H+(tall?6.5:5.5));
  };
  function segs2(pts,y,h,mat,th,G){for(let i=0;i<pts.length-1;i++){const [x1,z1]=pts[i],[x2,z2]=pts[i+1],dx=x2-x1,dz=z2-z1,L=Math.hypot(dx,dz);const m=mk(new T.BoxGeometry(L,h,th),mat,(x1+x2)/2,y,(z1+z2)/2,G,false);m.rotation.y=-Math.atan2(dz,dx)}}
  PROJECTS[PID].b.forEach((LT,i)=>({luxe:(l,x)=>dLuxe(l,x,false),luxetall:(l,x)=>dLuxe(l,x,true),modern:dModern,omani:dOmani,coastal:dCoastal,terrace:dTerrace})[STYLE_OF[LT]](LT,xOf(LT)));

  /* ===== site: ground, plaza, pool, palms, road, mountains ===== */
  const ground=mk(new T.PlaneGeometry(700,700),M({color:0xD3C09D}),0,0,0,sc,false); ground.rotation.x=-Math.PI/2;
  const plaza=mk(new T.PlaneGeometry(92,52),M({map:ctex(256,256,(g,w,h)=>{g.fillStyle='#ECE3D1';g.fillRect(0,0,w,h);g.strokeStyle='#D7C9AF';g.lineWidth=3;for(let i=0;i<=w;i+=32){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}},10,6)}),0,.03,3,sc,false); plaza.rotation.x=-Math.PI/2;
  const lawn=M({color:0x7E9B55}); [[-12.5,14],[12.5,14]].forEach(([x,z])=>{const l=mk(new T.PlaneGeometry(7,9),lawn,x,.05,z,sc,false);l.rotation.x=-Math.PI/2});
  const pool=mk(new T.PlaneGeometry(11,5.5),new T.MeshStandardMaterial({color:0x3FA7C4,roughness:.05,metalness:.3,emissive:0x0B3A4A,emissiveIntensity:.25}),0,.08,15,sc,false); pool.rotation.x=-Math.PI/2;
  const deck=mk(new T.PlaneGeometry(14,8),M({map:woodTex}),0,.06,15,sc,false); deck.rotation.x=-Math.PI/2;
  const road=mk(new T.PlaneGeometry(240,10),M({color:0x55524E}),0,.04,33,sc,false); road.rotation.x=-Math.PI/2;
  for(let i=-110;i<120;i+=10){const l=mk(new T.PlaneGeometry(4,.3),M({color:0xF2EEE4}),i,.05,33,sc,false);l.rotation.x=-Math.PI/2}
  box(92,.9,.4,stoneBase,0,.45,28.6);
  [[-140,-170,80,58],[-50,-190,100,74],[45,-180,90,62],[140,-170,80,52],[0,-240,140,86],[-200,-120,70,44],[200,-130,70,46]].forEach(([x,z,r,h])=>{const m=mk(new T.ConeGeometry(r,h,7),M({color:0xA58A6C,flatShading:true}),x,h/2-3,z,sc,false);m.castShadow=false});
  const trunk=M({color:0x7E6045}), leaf=M({color:0x587A3E,flatShading:true,side:T.DoubleSide});
  const palm=(x,z,h)=>{const t=mk(new T.CylinderGeometry(.16,.3,h,7),trunk,x,h/2,z);for(let a=0;a<8;a++){const fr=mk(new T.ConeGeometry(.35,3.6,3),leaf,x+Math.cos(a*.785)*1.3,h-.1,z+Math.sin(a*.785)*1.3);fr.rotation.set(Math.sin(a*.785)*1.25,0,-Math.cos(a*.785)*1.25)}};
  [[-41,20],[-35,24],[-17,22],[-8,21],[8,21],[17,22],[35,24],[41,20],[-30,-14],[30,-14],[-12,-12],[12,-12]].forEach(([x,z],i)=>palm(x,z,5.5+(i%3)));
  for(let i=0;i<8;i++){const x=-42+i*12;mk(new T.CylinderGeometry(.08,.1,5,6),steel,x,2.5,28);mk(new T.SphereGeometry(.28,10,8),new T.MeshBasicMaterial({color:0xFFF4D6}),x,5.1,28,sc,false)}
  [[-36,30.6,0xEDE9E2],[-14,35.4,0x6F7C86],[6,30.6,0x8E2B2B],[26,35.4,0x2E3B4E],[44,30.6,0xD8D3C9]].forEach(([x,z,c])=>{const car=new T.Group();car.position.set(x,0,z);sc.add(car);box(4.3,.9,1.9,M({color:c,metalness:.5,roughness:.35}),0,.65,0,car);box(2.3,.7,1.7,winGlass,-.2,1.4,0,car)});

  const cam=new T.PerspectiveCamera(42,1,.5,900);
  const ctl=orbitCtl(); ctl.dist=82; ctl.tgt.set(0,10,0);
  return {sc,cam,ctl,panels,ray:new T.Raycaster(),sel:null,focus:null,show:true};
}
function paintPanels(){ if(!BS) return; BS.panels.forEach(p=>{if(!p.userData||typeof p.userData.id!=='string') return; const [b,n]=p.userData.id.split('-'); const s=unitSt(b,+n);
  p.material.color.setHex(BS.show?STC[s]:p.userData.base); p.material.metalness=BS.show?.25:.7; p.material.roughness=BS.show?.35:.12;
  p.material.emissive.setHex(p.userData.id===BS.sel?0x7A5200:(BS.show?STC[s]:0)); p.material.emissiveIntensity=p.userData.id===BS.sel?1:(BS.show?.18:0)}) }

function tapProject(x,y){ BS.ray.setFromCamera({x,y},BS.cam); const h=BS.ray.intersectObjects(BS.panels)[0]; if(!h) return;
  BS.sel=h.object.userData.id; paintPanels(); renderSel() }
function renderSel(){ const el=document.getElementById('selCard'); if(!el) return; const id=BS&&BS.sel; if(!id){el.innerHTML='';return}
  const [b,n]=id.split('-'), s=unitSt(b,+n), t=typeOf(+n);
  el.innerHTML=`<div class="card"><div class="between"><div><b style="font-family:var(--f-display);font-size:16px">الشقة ${uNo(id)}</b><div class="muted small">المبنى ${bL(b)} · ${NAMES[b]} · ${t[2]} · <span class="num">${t[1]}</span> م² · الطابق ${Math.ceil(n/4)}</div></div>${chip(ST[s][0],ST[s][1])}</div>
   <div class="grid2"><div class="fact"><span class="label">غير مفروشة</span><b>${fmt(priceOf(id,'bare'))}</b></div><div class="fact"><span class="label">مفروشة</span><b>${fmt(priceOf(id,'furn'))}</b></div></div>
   <div class="grid2"><button class="btn primary sm" data-go="unit" data-p="${id}">عرض الشقة</button></div></div>`;
}

/* ---------- the room tour ---------- */
let TS=null; const PANO={};
function panoTex(k){ if(!PANO[k]){const t=new THREE.TextureLoader().load(img(k)); t.encoding=THREE.sRGBEncoding; t.anisotropy=8; PANO[k]=t} return PANO[k] }
function tourScene(){ if(TS) return TS;
  const T=THREE, sc=new T.Scene(), cam=new T.PerspectiveCamera(75,1,.05,300);
  const geo=new T.SphereGeometry(60,64,40); geo.scale(-1,1,1);
  const sphere=new T.Mesh(geo,new T.MeshBasicMaterial({color:0xffffff,toneMapped:false})); sc.add(sphere);
  const empty=new T.Group(); sc.add(empty);
  TS={sc,cam,ctl:lookCtl(),sphere,empty,key:null}; return TS;
}
const tileTex=(base,line,step,rx,ry)=>ctex(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);for(let i=0;i<4000;i++){g.fillStyle=`rgba(120,105,85,${Math.random()*.05})`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.strokeStyle=line;g.lineWidth=3;for(let i=0;i<=w;i+=step){g.beginPath();g.moveTo(i,0);g.lineTo(i,h);g.stroke();g.beginPath();g.moveTo(0,i);g.lineTo(w,i);g.stroke()}},rx,ry);
function emptyRoom(r){
  const T=THREE, g=new T.Group(), w=r.w, d=r.d, h=2.95;
  const M=o=>new T.MeshStandardMaterial(Object.assign({roughness:.8},o));
  const floor=new T.Mesh(new T.PlaneGeometry(w,d),M({map:r.bath?tileTex('#D9D4CB','#BDB4A6',64,w/1.2,d/1.2):tileTex('#E9E3D8','#CFC5B5',256,w/1.2,d/1.2),roughness:.35}));
  floor.rotation.x=-Math.PI/2; g.add(floor);
  const ceil=new T.Mesh(new T.PlaneGeometry(w,d),M({color:0xFBFAF7})); ceil.rotation.x=Math.PI/2; ceil.position.y=h; g.add(ceil);
  const wm=r.bath?M({map:tileTex('#EFEBE4','#D3CCC0',128,1,1),roughness:.3}):M({color:0xF2EDE4});
  const wall=(len,x,z,ry)=>{const m=new T.Mesh(new T.PlaneGeometry(len,h),r.bath?M({map:tileTex('#EFEBE4','#D3CCC0',128,len/1.2,h/1.2),roughness:.3}):wm);m.position.set(x,h/2,z);m.rotation.y=ry;g.add(m);
    const sk=new T.Mesh(new T.BoxGeometry(len,.1,.02),M({color:0xD8CFC0}));sk.position.set(x,.05,z);sk.rotation.y=ry;sk.translateZ(.011);g.add(sk)};
  wall(w,0,-d/2,0); wall(w,0,d/2,Math.PI); wall(d,-w/2,0,Math.PI/2); wall(d,w/2,0,-Math.PI/2);
  // window with a view of the mountains
  const ww=Math.min(2.6,w*.5), wh=r.bath?.8:1.6, wy=r.bath?2.1:1.55;
  const view=ctex(512,256,(c,W,H)=>{const gr=c.createLinearGradient(0,0,0,H);gr.addColorStop(0,'#8DBBD8');gr.addColorStop(1,'#F3E3C6');c.fillStyle=gr;c.fillRect(0,0,W,H);c.fillStyle='#A88F74';c.beginPath();c.moveTo(0,H*.62);[[60,.4],[140,.55],[220,.3],[300,.5],[390,.36],[512,.55]].forEach(([x,y])=>c.lineTo(x,H*y));c.lineTo(W,H);c.lineTo(0,H);c.fill();c.fillStyle='#E9DFCF';c.fillRect(40,H*.68,90,H*.32);c.fillRect(300,H*.62,120,H*.38)});
  const win=new T.Mesh(new T.PlaneGeometry(ww,wh),new T.MeshBasicMaterial({map:view})); win.position.set(0,wy,-d/2+.02); g.add(win);
  const fr=M({color:0x4A4844,roughness:.4});
  [[ww+.12,.07,0,wh/2],[ww+.12,.07,0,-wh/2],[.07,wh,-ww/2,0],[.07,wh,ww/2,0],[.05,wh,0,0]].forEach(([a,b,x,y])=>{const m=new T.Mesh(new T.BoxGeometry(a,b,.08),fr);m.position.set(x,wy+y,-d/2+.05);g.add(m)});
  const sill=new T.Mesh(new T.BoxGeometry(ww+.3,.05,.22),M({color:0xE3DBCD})); sill.position.set(0,wy-wh/2-.03,-d/2+.11); g.add(sill);
  // door, AC, light, sockets
  const door=new T.Mesh(new T.BoxGeometry(.05,2.2,.95),M({color:0x9A7754,roughness:.6})); door.position.set(w/2-.03,1.1,d/2-1.1); g.add(door);
  const knob=new T.Mesh(new T.SphereGeometry(.035,12,8),M({color:0xC9B27A,metalness:.6,roughness:.3})); knob.position.set(w/2-.07,1.05,d/2-1.45); g.add(knob);
  if(!r.bath){const ac=new T.Mesh(new T.BoxGeometry(.95,.3,.22),M({color:0xFFFFFF,roughness:.4})); ac.position.set(0,2.5,d/2-.12); g.add(ac)}
  const lamp=new T.Mesh(new T.CircleGeometry(.22,32),new T.MeshBasicMaterial({color:0xFFFDF5})); lamp.rotation.x=Math.PI/2; lamp.position.y=h-.01; g.add(lamp);
  for(const x of [-w/4,w/4]){const s=new T.Mesh(new T.BoxGeometry(.09,.09,.015),M({color:0xFFFFFF})); s.position.set(x,.35,d/2-.01); g.add(s)}
  if(r.bath){const tray=new T.Mesh(new T.BoxGeometry(.9,.05,.9),M({color:0xFFFFFF,roughness:.3})); tray.position.set(-w/2+.5,.03,-d/2+.5); g.add(tray)}
  g.add(new T.AmbientLight(0xFFFFFF,.55)); const pl=new T.PointLight(0xFFF3E2,.75,20); pl.position.set(0,h-.4,0); g.add(pl);
  const dl=new T.DirectionalLight(0xFFF6E8,.35); dl.position.set(0,2,-6); g.add(dl);
  return g;
}
function setTour(roomKey,fin){ const r=ROOMS[roomKey]; fin='furn'; /* real photos only: the furnished panorama is shown for both finishes */ const key=roomKey+'|'+fin; if(TS.key===key) return; TS.key=key;
  TS.ctl.pitch=0; TS.ctl.fov=fin==='furn'?75:80;
  if(fin==='furn'){TS.sphere.visible=true;TS.sphere.material.map=panoTex(r.pano);TS.sphere.material.needsUpdate=true;TS.empty.visible=false;TS.cam.position.set(0,0,0);TS.ctl.yaw=r.yaw}
  else{TS.sphere.visible=false;while(TS.empty.children.length)TS.empty.remove(TS.empty.children[0]);TS.empty.add(emptyRoom(r));TS.empty.visible=true;TS.cam.position.set(0,1.6,0);TS.ctl.yaw=0}
}

/* ---------- screens ---------- */
const fallbackImg=k=>`<img src="${img(k)}" alt="" style="width:100%;height:100%;object-fit:cover;display:block">`;
SC.buildings=()=>{const b=S.param||S.bldg||'A'; S.bldg=b; let rows='';
  const rf=S.rf||0, ROOMW={1:'غرفة',2:'غرف',3:'غرف'}; let av=0;
  for(let f=5;f>=1;f--){ rows+=`<div class="ufloor"><span class="uf-l">الطابق ${f}</span>`; for(let k=1;k<=4;k++){const n=(f-1)*4+k, s=unitSt(b,n), r=typeOf(n)[3], off=rf&&r!==rf; if(s==='avail') av++;
    rows+=`<button class="ucell u-${s} ${off?'dim':''} ${b==='A'&&n===7&&!S.reserved&&s==='avail'?'hl':''}" data-act="unit" data-u="${b}-${n}" ${off?'tabindex="-1"':''} aria-label="شقة ${f}${String(k).padStart(2,'0')} ${ST[s][0]}"><b class="num">${f}${String(k).padStart(2,'0')}</b><span><span class="num">${r}</span> ${ROOMW[r]}</span></button>`;} rows+='</div>'; }
  const board=`<div class="ucard"><div class="uhead"><h2>المبنى ${bL(b)}</h2><span><span class="num">${av}</span> من <span class="num">20</span> متاحة</span></div>
   <div class="ulegend"><span><i class="lg-a"></i>متاحة</span><span><i class="lg-r"></i>محجوزة</span><span><i class="lg-s"></i>مباعة</span>${S.reserved?'<span><i class="lg-m"></i>شقتي</span>':''}</div>
   <div class="ufilter" role="group">${[[0,'الكل'],[1,'غرفة نوم'],[2,'غرفتا نوم'],[3,'3 غرف نوم']].map(([v,l])=>`<button class="${rf===v?'on':''}" data-act="rf" data-v="${v}" aria-pressed="${rf===v}">${l}</button>`).join('')}</div>
   <div class="ugrid">${rows}</div></div>`;
  const show=!BS||BS.show;
  const pid=BLDG[b].p, kv=PH[pid]?(S.kview||'photo'):null;
  const views=kv?`<div class="seg seg4" role="tablist">${[['photo','الأمام'],['back','الخلف'],['top','من الأعلى'],['spin','360°']].map(([k,l])=>`<button role="tab" aria-selected="${kv===k}" class="${kv===k?'on':''}" data-act="kview" data-v="${k}">${l}</button>`).join('')}</div>`:'';
  const pk=(kv==='back'||kv==='top')&&PH[pid+'_'+kv]?pid+'_'+kv:pid, regs=PHOTO_REG[pk]||[];
  const PHOTO=`<figure class="bphoto"><img src="${PH[pk]?img(pk):''}" alt="${PROJECTS[pid].name}">${regs.map((r,i)=>{const l=PROJECTS[pid].b[i];return `<button class="bhl ${l===b?'on':''}" style="left:${r[0]}%;top:${r[1]}%;width:${r[2]}%;height:${r[3]}%" data-go="buildings" data-p="${l}" aria-label="المبنى ${bL(l)}"><span>المبنى ${bL(l)}</span></button>`}).join('')}<figcaption>${{[pid]:'الواجهة الأمامية',[pid+'_back']:'الواجهة الخلفية',[pid+'_top']:'منظر من الأعلى'}[pk]}</figcaption></figure>`;
  const o={title:'المباني',body:`${views}<div class="v3d" id="v3d"><span class="vhint">اسحب للتدوير 360° · لأعلى وأسفل · قرّب بإصبعين</span>
   <div class="vtools"><button data-act="vview" data-v="front">الأمام</button><button data-act="vview" data-v="back">الخلف</button><button data-act="vview" data-v="top">من الأعلى</button><button data-act="vview" data-v="all">المشروع كامل</button><button data-act="vauto" class="${!BS||BS.ctl.auto?'on':''}">${ic('repeat',14)} تدوير</button><button data-act="vshow" class="${show?'on':''}">التوفر</button></div></div>
  <div class="small muted hint" style="text-align:center">اضغط على أي شقة في الواجهة لعرض سعرها وجولتها</div>
  <div id="selCard"></div>
  <div class="card stack" style="gap:2px"><b style="font-family:var(--f-display);font-size:16px">${PROJECTS[BLDG[b].p].name}</b><div class="muted small">${PROJECTS[BLDG[b].p].dev} · ${PROJECTS[BLDG[b].p].loc}</div>${PROJECTS[BLDG[b].p].desc?`<div class="small" style="margin-top:4px;line-height:1.7">${PROJECTS[BLDG[b].p].desc}</div>`:''}</div>
  <div class="btabs" role="tablist" ${PROJECTS[BLDG[b].p].b.length<2?'hidden':''}>${PROJECTS[BLDG[b].p].b.map(k=>`<button role="tab" aria-selected="${k===b}" class="${k===b?'on':''}" data-go="buildings" data-p="${k}">${BLDG[k].name}<small>${countSt(k,'avail')} متاحة</small></button>`).join('')}</div>
  <div class="card" style="gap:4px"><b style="font-family:var(--f-display)">المبنى ${bL(b)} · ${NAMES[b]}</b><span class="small muted">${STYLES[STYLE_OF[b]]}</span></div>
  <div class="grid3"><div class="fact"><span class="label">الإنجاز</span><b class="num">${S.done[b]}%</b></div><div class="fact"><span class="label">يبدأ من</span><b>${fmt(priceOf(b+'-4','bare'))}</b></div><div class="fact"><span class="label">التسليم</span><b>${b==='C'?'2028':'2027'}</b></div></div>
  ${board}`};
  if(kv==='photo'||((kv==='back'||kv==='top')&&PH[pid+'_'+kv])) o.body=o.body.replace(/<div class="v3d"[\s\S]*?<div id="selCard"><\/div>/,PHOTO);
  return o;
};

SC.unit=()=>{const id=S.param||'A-7', [b,nn]=id.split('-'), n=+nn, t=typeOf(n), s=unitSt(b,n), floor=Math.ceil(n/4);
  const mine=s==='mine', canBuy=s==='avail', ma=mine&&window.aptOf?aptOf(id):null;
  const f=mine?((ma&&ma.finish)||'bare'):(S.selFinish||'bare'); const p=priceOf(id,f), d=downOf(p), months=Math.ceil((p-d)/MONTHLY);
  return {title:`الشقة ${uNo(id)}`,body:`<div class="gal" aria-label="صور الشقة">${PH[BLDG[b].p]?`<figure><img src="${img(BLDG[b].p)}" alt="${PROJECTS[BLDG[b].p].name}"><figcaption>${PROJECTS[BLDG[b].p].name} · ${BLDG[b].name}</figcaption></figure>`:''}${[['liv','الصالة'],['kit','المطبخ'],['bed','غرفة النوم الرئيسية'],['bath','دورة المياه']].map(([k,c])=>[(f==='furn'?'f_':'r_')+k,c]).filter(([k])=>PH[k]).map(([k,c])=>`<figure><img src="${img(k)}" alt="${c}" loading="lazy"><figcaption>${c} · ${f==='furn'?'مفروشة':'غير مفروشة'}</figcaption></figure>`).join('')}</div>
  ${window.cmpBlock?cmpBlock():''}
  <div class="card"><div class="between"><h2>${t[2]} · <span class="num">${t[1]}</span> م²</h2>${chip(ST[s][0],ST[s][1])}</div><div class="muted small">${BLDG[b].name} · الطابق ${floor}</div></div>
  <div class="card"><h2>نوع الشقة</h2>
   <div class="seg" role="radiogroup">${['bare','furn'].map(k=>`<button role="radio" aria-checked="${f===k}" class="${f===k?'on':''}" data-act="fin" data-f="${k}" ${mine?'disabled':''}>${FIN[k]}<small>${fmt(priceOf(id,k))}</small></button>`).join('')}</div>
   <div class="small muted">${f==='furn'?'تشمل الأثاث الكامل والستائر والأجهزة الكهربائية، كما في صور الجولة.':'تشطيب أساسي: أرضيات بورسلان، دهان، تكييف، إنارة، ومطبخ بدون أجهزة.'}</div></div>
  <div class="card"><h2>خطة الدفع</h2>
   <div class="between"><span class="muted">سعر الشقة (${FIN[f]})</span><b>${fmt(p)}</b></div>
   <div class="between"><span class="muted">الدفعة الأولى للمطوّر مباشرة</span><b>${fmt(d)}</b></div>
   <div class="between"><span class="muted">المتبقي</span><b>${fmt(p-d)}</b></div>
   <div class="between"><span class="muted">الأقساط</span><b>من ${fmt(MONTHLY)} شهرياً · حتى <span class="num">${months}</span> قسطاً</b></div><div class="small muted">تختار بعد الدفعة الأولى: خصم مباشر، استقطاع من الراتب، أو سداد يدوي.</div>
   <hr class="hr"><div class="row small muted">${ic('gov',18)}<span>وزارة الإسكان والتخطيط العمراني تسجّل العقد وكل دفعة، وتتابع المتبقي حتى السداد الكامل.</span></div></div>
  ${mine?`<button class="btn primary" data-act="openapt" data-u="${id}">متابعة شقتي</button>`:canBuy?`<button class="btn primary" data-go="reserve" data-p="${id}">${S.reserved?'إضافة الشقة '+id+' إلى شققي':'حجز الشقة '+id} (${FIN[f]})</button>`:`<div class="demo-note">هذه الشقة ${ST[s][0]}.</div>`}`};
};

SC._tourOld=()=>{const id=S.param||S.unit||'A-7', rooms=roomsFor(id); if(!rooms.includes(S.tourRoom)) S.tourRoom=rooms[0];
  const ma=window.aptOf?aptOf(id):null, mine=!!ma, f=S.tourFin||(mine?ma.finish:S.selFinish)||'furn', r=ROOMS[S.tourRoom];
  return {title:`جولة 360° · الشقة ${uNo(id)}`,body:`<div class="seg" role="radiogroup">${['furn','bare'].map(k=>`<button role="radio" aria-checked="${f===k}" class="${f===k?'on':''}" data-act="tfin" data-f="${k}">${FIN[k]}<small>${fmt(priceOf(id,k))}</small></button>`).join('')}</div>
  <div class="v3d tall" id="v3d" data-mode="tour"><span class="vhint">${r.n} · اسحب للتلفت 360°</span><div class="vtools"><button data-act="tauto" class="${TS&&TS.ctl.auto?'on':''}">${ic('repeat',14)} تدوير تلقائي</button><button data-act="tzoom" data-z="0.85">${ic('plus',14)}</button><button data-act="tzoom" data-z="1.18">−</button></div></div>
  <div class="rchips" role="tablist">${rooms.map(k=>`<button role="tab" aria-selected="${k===S.tourRoom}" class="${k===S.tourRoom?'on':''}" data-act="troom" data-r="${k}">${ROOMS[k].n}</button>`).join('')}</div>
  <div class="card small"><div class="muted hint">${f==='furn'?'صور 360° حقيقية لشقة مفروشة من نفس الطراز (مدينة السلطان هيثم).':'نموذج ثلاثي الأبعاد للغرفة بتشطيب أساسي وبدون أثاث، بالمقاسات التقريبية.'}</div>
   <div class="between"><span>${r.n}</span><span class="num">${r.w} × ${r.d} م</span></div>
   <div class="between"><span>سعر الشقة ${FIN[f]}</span><b>${fmt(priceOf(id,f))}</b></div></div>
  ${mine?'':`<button class="btn primary" data-act="tchoose" data-u="${id}" data-f="${f}">اختيار الشقة ${FIN[f]} والمتابعة</button>`}`};
};

/* arrow buttons: press and hold to turn */
(function(){let t=null;const stop=()=>{clearInterval(t);t=null};
  document.addEventListener('pointerdown',e=>{const b=e.target.closest('.varr'); if(!b||!GL.ctl) return; e.preventDefault(); const [x,y]=b.dataset.rot.split(',').map(Number);
    GL.ctl.auto=false; if(GL.ctl.goal!==undefined) GL.ctl.goal=null; syncAutoBtn(); const step=()=>GL.ctl.drag(-x*14,-y*10); step(); stop(); t=setInterval(step,40)});
  ['pointerup','pointercancel','pointerleave','blur'].forEach(ev=>document.addEventListener(ev,e=>{if(t&&(ev!=='pointerleave'||e.target===document))stop()},true));
})();
/* ---------- mount after each render ---------- */
window.afterRender=function(){
  const host=document.getElementById('v3d'); if(!host) return;
  if(!ensureGL()){ host.insertAdjacentHTML('afterbegin',fallbackImg(host.dataset.mode==='tour'?ROOMS[S.tourRoom||'living'].pano:'building')); return }
  if(host.dataset.mode==='tour'){
    const ts=tourScene(); const id=S.param||S.unit||'A-7', mine=!!(window.aptOf&&aptOf(id));
    setTour(S.tourRoom||'living',S.tourFin||(mine?S.finish:S.selFinish)||'furn');
    mountGL(host,ts.sc,ts.cam,ts.ctl,null,0x151816);
  }else{
    {const pid=BLDG[S.param||S.bldg||'A'].p; BS=BSS[pid]||(BSS[pid]=buildProject(pid));}
    const b=S.param; if(b&&BS.focus!==b){BS.focus=b;BS.ctl.to({tgt:new THREE.Vector3(xOf(b),9,0),dist:44,pitch:.22,yaw:0})}
    paintPanels(); mountGL(host,BS.sc,BS.cam,BS.ctl,tapProject,0xDCE7EC); renderSel();
  }
};

/* ---------- actions ---------- */
Object.assign(A,{
  rf(el){ S.rf=+el.dataset.v; save(); render() },
  kview(el){ const v=el.dataset.v; S.kview=v; save(); render(); if(!BS||v==='photo') return;
    if(v==='back') BS.ctl.to({yaw:Math.PI,pitch:.2,dist:BS.focus?44:82}); if(v==='top') BS.ctl.to({pitch:1.38,dist:BS.focus?50:100}); if(v==='spin'){BS.ctl.goal=null;BS.ctl.pitch=.32;BS.ctl.auto=true} syncAutoBtn() },
  vview(el){ if(!BS) return; const v=el.dataset.v, x=BS.focus?xOf(BS.focus):0;
    if(v==='front') BS.ctl.to({yaw:0,pitch:.2,dist:BS.focus?44:82});
    if(v==='back') BS.ctl.to({yaw:Math.PI,pitch:.2,dist:BS.focus?44:82});
    if(v==='top') BS.ctl.to({pitch:1.38,dist:BS.focus?50:100});
    if(v==='all'){BS.focus=null; BS.ctl.to({tgt:new THREE.Vector3(0,9,0),dist:82,pitch:.3,yaw:.55})} syncAutoBtn() },
  vauto(el){ if(!BS) return; BS.ctl.auto=!BS.ctl.auto; BS.ctl.goal=null; el.classList.toggle('on',BS.ctl.auto) },
  vshow(el){ if(!BS) return; BS.show=!BS.show; el.classList.toggle('on',BS.show); paintPanels() },
  tauto(el){ if(!TS) return; TS.ctl.auto=!TS.ctl.auto; el.classList.toggle('on',TS.ctl.auto) },
  tzoom(el){ if(TS) TS.ctl.zoom(+el.dataset.z) },
  troom(el){ S.tourRoom=el.dataset.r; save(); render() },
  tfin(el){ S.tourFin=el.dataset.f; save(); render() },
  fin(el){ S.selFinish=el.dataset.f; save(); render() },
  tchoose(el){ S.selFinish=el.dataset.f; S.tourFin=null; save(); const id=el.dataset.u,[b,n]=id.split('-');
    if(unitSt(b,+n)==='avail') go('reserve',id); else go('unit',id) }
});
const _unit=A.unit; A.unit=el=>{ if(el.classList.contains('dim')) return; if(BS){BS.sel=el.dataset.u;} _unit(el) };
})();

SC.tour=()=>SC.unit();
