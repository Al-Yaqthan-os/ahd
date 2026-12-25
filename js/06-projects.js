/* ===================== projects across Muscat, Seeb and Barka ===================== */
(function(){
const STY={A:'omani',B:'coastal',C:'terrace',D:'luxe',E:'luxetall',F:'luxe',G:'coastal',H:'coastal',I:'omani',J:'omani',K:'coastal',L:'terrace',M:'coastal',N:'terrace',O:'omani',P:'coastal',Q:'terrace',R:'omani',S:'omani',T:'luxe',U:'coastal',V:'terrace',W:'omani',X:'terrace',Y:'luxetall'};
const COL={luxe:['#E8DECD','#34373C'],luxetall:['#E8DECD','#34373C'],modern:['#F1F2F0','#8B5E3C'],omani:['#F4EFE6','#E3D7C2'],coastal:['#F7F7F4','#9FC1CF'],terrace:['#D8BC90','#B99A6E']};
const stats=pid=>{const p=PROJECTS[pid];let av=0,tot=0;p.b.forEach(l=>{av+=countSt(l,'avail');tot+=20});
  return {av,tot,from:Math.min(...p.b.map(l=>priceOf(l+'-4','bare'))),done:Math.round(p.b.reduce((a,l)=>a+S.done[l],0)/p.b.length)}};
window.projStats=stats; window.projMini=(k)=>mini(k);
function mini(pid){ if(window.PH&&PH[pid]&&window.phImg) return `<img class="art projphoto" src="${phImg(pid)}" alt="${PROJECTS[pid].name}">`;
  const p=PROJECTS[pid]; let g='';
  p.b.forEach((l,i)=>{const st=STY[l]||'omani',[c1,c2]=COL[st],x=22+i*104,h=[78,96,70][i],y=120-h;
    g+=`<rect x="${x}" y="${y}" width="78" height="${h}" fill="${c1}"/><rect x="${x+70}" y="${y}" width="8" height="${h}" fill="${c2}"/>`;
    if(st==='omani'){g+=`<rect x="${x-4}" y="${y-8}" width="14" height="${h+8}" fill="${c2}"/><rect x="${x+68}" y="${y-8}" width="14" height="${h+8}" fill="${c2}"/>`;for(let r=y+12;r<112;r+=16)for(let c=x+16;c<x+64;c+=13)g+=`<path d="M${c} ${r+10}v-6a3 3 0 016 0v6z" fill="#5F8597"/>`}
    else if(st==='coastal'){for(let r=y+10;r<116;r+=14){g+=`<rect x="${x-4}" y="${r+8}" width="86" height="2.5" fill="#fff"/>`;g+=`<rect x="${x+4}" y="${r}" width="66" height="8" fill="#7FA7B8"/>`}}
    else{for(let r=y+10;r<112;r+=15)for(let c=x+8;c<x+66;c+=15)g+=`<rect x="${c}" y="${r}" width="9" height="9" fill="#587A8A" stroke="#8B5E3C" stroke-width="1.5"/>`}
    g+=`<circle cx="${x+39}" cy="${y-14}" r="9" fill="#12402E"/><text x="${x+39}" y="${y-10.5}" text-anchor="middle" font-size="11" font-weight="700" fill="#F3EFE6" font-family="Tahoma">${l}</text>`;});
  return `<svg class="art" viewBox="0 0 340 128" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${p.name}"><defs><linearGradient id="sk${pid}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#BFD8E6"/><stop offset="1" stop-color="#F1E2C6"/></linearGradient></defs><rect width="340" height="128" fill="url(#sk${pid})"/><path d="M0 84 L50 58 L90 72 L140 44 L190 70 L240 50 L290 74 L340 56 V128 H0Z" fill="#A48A70" opacity=".35"/>${g}<rect y="118" width="340" height="10" fill="#C8B392"/></svg>`;
}
function map(){
  const pins=Object.entries(PROJECTS).map(([k,p])=>`<g class="pin" data-go="buildings" data-p="${p.b[0]}" role="button" tabindex="0" aria-label="${p.name}"><circle cx="${p.x}" cy="${p.y}" r="3.6" fill="var(--accent)" stroke="#fff" stroke-width="1"/><text x="${p.x}" y="${p.y-5.5}" text-anchor="middle" class="pl">${p.loc.split('،')[0]}</text></g>`).join('');
  return `<div class="mapbox"><svg viewBox="0 0 100 70" role="img" aria-label="خريطة المشاريع"><rect width="100" height="70" fill="#E9DFCB"/><path d="M0 0 H100 V30 C 92 32, 88 36, 80 35 C 70 34, 62 40, 52 39 C 42 38, 34 32, 22 30 C 12 28, 6 26, 0 25 Z" fill="#9CC7DA"/>
   <text x="50" y="12" text-anchor="middle" class="sea">بحر عُمان</text><path d="M0 62 L12 52 L24 58 L38 48 L52 56 L66 47 L80 55 L92 49 L100 54 V70 H0Z" fill="#C2A884" opacity=".7"/>
   <path d="M2 40 C 30 44, 60 50, 98 47" stroke="#fff" stroke-width="1.2" fill="none" opacity=".9"/><text x="58" y="57" class="road">طريق السلطان قابوس السريع</text>${pins}</svg></div>`;
}
SC.projects=()=>{const area=S.area||'all'; const areas=['all',...new Set(Object.values(PROJECTS).map(p=>p.area))];
 const list=Object.entries(PROJECTS).filter(([,p])=>area==='all'||p.area===area);
 return {title:'المشاريع',body:`${map()}
 <div class="chips">${areas.map(a=>`<button class="acct amt ${a===area?'on':''}" data-act="area" data-a="${a}">${a==='all'?'كل المناطق':a}</button>`).join('')}</div>
 ${list.map(([k,p])=>{const s=stats(k);return `<div class="card flushp" data-go="buildings" data-p="${p.b[0]}" role="button" tabindex="0">${mini(k)}<div class="pbody">
   <div class="between"><h2>${p.name}</h2>${chip('معتمد من الوزارة','c-green')}</div>
   <div class="row muted small">${ic('pin',16)}<span>${p.loc} · ${p.dev}</span></div>
   <div class="grid3"><div class="fact"><span class="label">يبدأ من</span><b>${fmt(s.from)}</b></div><div class="fact"><span class="label">المباني</span><b class="num">${PROJECTS[k].b.length}</b></div><div class="fact"><span class="label">الإنجاز</span><b class="num">${s.done}%</b></div></div>
   <div class="between small"><span class="muted">التسليم</span><b>${p.hand}</b></div>${bar(s.done)}</div></div>`}).join('')}
 <div class="demo-note">المشاريع والمطوّرون والأسعار بيانات تجريبية للعرض.</div>`};
};
A.area=el=>{S.area=el.dataset.a;save();render()};
const _b=SC.buildings; SC.buildings=()=>{const o=_b(); const b=S.param||S.bldg||'A'; o.title=PROJECTS[BLDG[b].p].name; return o};
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.matches&&e.target.matches('[data-go][role="button"]')){e.preventDefault();e.target.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
})();
