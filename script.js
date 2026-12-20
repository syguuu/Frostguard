try{var t=localStorage.getItem('fg_theme');document.documentElement.dataset.theme=t?JSON.parse(t):(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')}catch(e){document.documentElement.dataset.theme='light'}</script>
<style>
:root{--bg1:#e8eef9;--bg2:#cbd8ec;--ink:#0f2347;--mut:#5a6a86;--card:rgba(255,255,255,.9);--line:rgba(15,35,71,.1);--pri:#13284f;--priT:#fff;--soft:#d9e5fb;--red:#c62f3a;--blue:#1e4fc7;--amb:#f08a24;--grn:#1f8f5a;--sh:0 8px 28px rgba(20,40,80,.1);--nav:rgba(255,255,255,.97);--navs:#fff;--mapbg:#e3eaf6;--wat:#c3d3ef;--rd:#fff;box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}
:root[data-theme="dark"]{--bg1:#0a1324;--bg2:#101d38;--ink:#e8eefb;--mut:#92a3c4;--card:rgba(19,32,60,.88);--line:rgba(190,210,255,.13);--pri:#3a63d6;--priT:#fff;--soft:#1d2f58;--sh:0 8px 28px rgba(0,0,0,.35);--nav:rgba(12,22,44,.97);--navs:#0c162c;--mapbg:#14213f;--wat:#1c3160;--rd:#2a3d6c}
*,*:before,*:after{box-sizing:inherit}
html{scroll-behavior:smooth}
body{overflow-x:hidden;margin:0;font-family:Inter,system-ui,-apple-system,"Segoe UI",sans-serif;color:var(--ink);background:linear-gradient(180deg,var(--bg1),var(--bg2)) fixed;min-height:100vh;transition:background .4s,color .3s}
a{color:inherit;text-decoration:none}
button{font:inherit;color:inherit;cursor:pointer}
.wrap{max-width:1680px;margin:0 auto;padding:0 clamp(16px,3.3vw,56px)}
header{position:sticky;top:env(safe-area-inset-top,0px);z-index:40;background:var(--nav);backdrop-filter:blur(14px);border-bottom:1px solid var(--line)}
.nav{display:flex;align-items:center;gap:18px;height:82px}
.logo{display:flex;align-items:center;white-space:nowrap;gap:12px;font-weight:700;font-size:25px;letter-spacing:-.3px}
.logo svg{color:var(--ink)}
.links{display:flex;gap:6px;margin:0 auto}
.nl{display:flex;align-items:center;gap:9px;padding:11px 18px;border-radius:999px;font-size:15px;font-weight:500;color:var(--ink);transition:.2s}
.nl:hover{background:var(--soft)}
.nl.on{background:var(--soft);font-weight:600}.nl.mob{display:none}
.rt{display:flex;align-items:center;gap:10px}
.ib{width:42px;height:42px;border-radius:50%;border:1px solid var(--line);background:transparent;display:grid;place-items:center}
.ib:hover{background:var(--soft)}
.btn{display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:16px;font-weight:600;font-size:16px;border:1px solid transparent;transition:.2s}
.btn.sm{padding:11px 22px;border-radius:999px;font-size:15px}
.btn.pri{background:var(--pri);color:var(--priT);box-shadow:0 6px 18px rgba(19,40,79,.25)}
.btn.out{background:transparent;border-color:var(--ink);color:var(--ink)}
.btn.lg{border-color:var(--line)}
.btn:hover{transform:translateY(-2px)}
.burger{display:none}
.hero{position:relative;overflow:hidden;min-height:430px}
.scene{position:absolute;right:0;top:0;width:68%;height:100%;-webkit-mask-image:linear-gradient(90deg,transparent,#000 38%);mask-image:linear-gradient(90deg,transparent,#000 38%)}
.scene svg{width:100%;height:100%;display:block}.scene img{width:100%;height:100%;object-fit:cover;object-position:center;display:block}
:root[data-theme="dark"] .scene{filter:brightness(.4) saturate(.8) contrast(1.1)}
.hin{position:relative;padding-top:42px;padding-bottom:56px}
.chip{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:999px;background:var(--soft);font-size:14px;font-weight:500}
.hero h1{font-size:clamp(56px,7vw,88px);line-height:1;margin:26px 0 8px;letter-spacing:-2px;font-weight:800}
.hero h2{font-size:clamp(26px,2.7vw,36px);font-style:italic;font-weight:600;margin:0 0 22px;letter-spacing:-.5px}
.hero p{font-size:18px;line-height:1.5;margin:0 0 28px;max-width:520px}
.row{display:flex;gap:16px;flex-wrap:wrap}
.fc{display:grid;grid-template-columns:repeat(6,1fr);gap:14px;position:relative;margin-top:-30px}
.fcard{background:var(--card);border-radius:20px 20px 16px 16px;padding:22px 22px 18px;box-shadow:var(--sh);display:flex;flex-direction:column;gap:10px;min-height:138px;transition:.25s;border:1px solid var(--line)}
.fcard:hover{transform:translateY(-5px)}
.fcard b{font-size:18px;font-weight:700}
.how{margin:0 0 40px}.how h2{font-size:28px;margin:0 0 6px}.how .sub{margin:0 0 18px}.how h2.h2s{margin-top:34px}.svc{display:grid;grid-template-columns:repeat(3,1fr);gap:14px}.svc div{background:var(--card);border:1px solid var(--line);border-radius:18px;padding:16px 18px;box-shadow:var(--sh);display:flex;gap:12px;align-items:flex-start;font-size:14.5px;line-height:1.4;color:var(--mut)}.svc svg{flex:none;color:var(--pri);margin-top:2px}.svc b{display:block;color:var(--ink);font-size:16px}
.steps{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}.step{background:var(--card);border:1px solid var(--line);border-radius:22px;padding:22px;box-shadow:var(--sh);display:flex;gap:14px;align-items:flex-start}.step .n{flex:none;width:38px;height:38px;border-radius:50%;background:var(--pri);color:#fff;display:grid;place-items:center;font-weight:700}.step b{display:block;font-size:18px;margin-bottom:4px}.step p{margin:0;color:var(--mut);font-size:14.5px;line-height:1.45}
.fcard .ft{display:flex;justify-content:space-between;align-items:flex-end;gap:8px;color:var(--mut);font-size:14px;line-height:1.35;margin-top:auto}
.go{flex:none;width:28px;height:28px;border-radius:50%;background:var(--soft);display:grid;place-items:center;color:var(--ink)}
.card{background:var(--card);border-radius:22px;padding:22px;box-shadow:var(--sh);border:1px solid var(--line)}
.g3{display:grid;grid-template-columns:1.55fr 1fr 1fr;gap:18px;margin:18px 0 40px}
.ch{display:flex;flex-wrap:wrap;gap:6px 12px;justify-content:space-between;align-items:center;margin-bottom:14px;font-size:20px;font-weight:700}
.ch span{display:flex;gap:10px;align-items:center}
.ch a{font-size:14px;font-weight:600;color:var(--blue)}
:root[data-theme="dark"] .ch a{color:#8fb0ff}
.map{width:100%;height:auto;display:block;border-radius:14px;background:var(--mapbg)}
.mbg{fill:var(--mapbg)}.wat{fill:var(--wat)}.rd{fill:none;stroke:var(--rd);stroke-width:5;stroke-linecap:round}
.mk{cursor:pointer;transition:transform .2s}.mk:hover path,.mk:hover circle{filter:brightness(1.15)}
.leg{display:flex;gap:16px;flex-wrap:wrap;margin-top:12px;font-size:13px;color:var(--mut)}
.dot{display:inline-block;width:11px;height:11px;border-radius:50%;margin-right:6px}
.wx{display:flex;align-items:center;gap:20px;margin:6px 0 14px}
.wx big{font-size:46px;font-weight:700;line-height:1}
.wl{display:grid;gap:9px;font-size:14px;color:var(--mut)}.wl div{display:flex;gap:10px;align-items:center}
.warn{margin-top:14px;display:flex;gap:12px;align-items:center;padding:14px;border-radius:14px;background:var(--soft);font-size:14px}
.warn small{display:block;color:var(--mut)}
.qa a{display:flex;align-items:center;gap:14px;padding:13px 2px;border-bottom:1px solid var(--line);font-size:15px;font-weight:500}
.qa a:hover{color:var(--blue)}.qa a span{margin-left:auto;color:var(--mut)}
.prep{margin-top:14px;border-radius:16px;padding:18px;display:flex;gap:14px;align-items:center;color:#fff;background:linear-gradient(110deg,#0f2347 40%,#34507f);font-size:13px}
.prep b{display:block;font-size:17px;margin-bottom:4px}
.pg{padding-top:44px;padding-bottom:60px}
.pg h1{font-size:clamp(32px,4vw,46px);margin:0 0 8px;letter-spacing:-1px}
.pg .sub{color:var(--mut);font-size:17px;margin:0 0 28px;max-width:720px;line-height:1.5}
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fill,minmax(min(290px,100%),1fr))}
.g3>*,.grid>*{min-width:0}.row input{min-width:0;flex:1}
.badge{display:inline-block;padding:4px 11px;border-radius:999px;font-size:12px;font-weight:700;background:var(--soft)}
.b-r{background:rgba(198,47,58,.15);color:var(--red)}.b-a{background:rgba(240,138,36,.18);color:#b9680f}.b-g{background:rgba(31,143,90,.16);color:var(--grn)}
:root[data-theme="dark"] .b-a{color:#ffb25e}:root[data-theme="dark"] .b-r{color:#ff8a93}
label{display:block;font-weight:600;font-size:14px;margin:14px 0 6px}
input,select,textarea{width:100%;padding:13px 14px;border-radius:12px;border:1px solid var(--line);background:var(--card);color:var(--ink);font:inherit;font-size:15px}
input:focus,select:focus,textarea:focus,button:focus-visible,a:focus-visible,.mk:focus-visible{outline:2px solid var(--blue);outline-offset:2px}
.frm{max-width:620px}
.two{display:grid;grid-template-columns:1fr 1fr;gap:14px}
.stp{display:inline-block;padding:5px 10px;border-radius:999px;font-size:12px;font-weight:600;background:var(--soft);color:var(--mut);margin:3px 3px 0 0}.stp.on{background:var(--pri);color:var(--priT)}
.note{padding:14px 16px;border-radius:14px;background:var(--soft);font-size:14px;line-height:1.5;margin:18px 0}
.sos{background:var(--red);color:#fff;border:0;padding:18px 30px;border-radius:18px;font-size:19px;font-weight:700;box-shadow:0 8px 24px rgba(198,47,58,.4)}
table{width:100%;border-collapse:collapse;font-size:14px}th,td{text-align:left;padding:12px 8px;border-bottom:1px solid var(--line)}
.bar{height:12px;border-radius:99px;background:var(--soft);overflow:hidden}.bar i{display:block;height:100%;background:var(--pri);border-radius:99px}
.stat{font-size:34px;font-weight:800;letter-spacing:-1px}.mut{color:var(--mut)}
details{background:var(--card);border:1px solid var(--line);border-radius:16px;padding:16px 20px;margin-bottom:12px}summary{font-weight:700;cursor:pointer}details ul{color:var(--mut);line-height:1.7;margin:10px 0 0;padding-left:20px}
.chips{display:flex;gap:10px;flex-wrap:wrap;margin-bottom:16px}.chip2{padding:9px 16px;border-radius:999px;border:1px solid var(--line);background:var(--card);font-size:14px;font-weight:600}.chip2.on{background:var(--pri);color:var(--priT)}
footer{border-top:1px solid var(--line);padding:26px 0 40px;color:var(--mut);font-size:14px;text-align:center}
#toast{position:fixed;left:50%;bottom:28px;transform:translate(-50%,30px);background:var(--pri);color:var(--priT);padding:14px 22px;border-radius:14px;opacity:0;transition:.3s;z-index:90;max-width:90vw;font-size:14px;pointer-events:none}#toast.on{opacity:1;transform:translate(-50%,0)}
#storm{position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:60}
#frost{position:fixed;inset:0;pointer-events:none;z-index:59;opacity:0;background:radial-gradient(ellipse at center,transparent 60%,rgba(205,224,248,.4) 100%);transition:opacity 1s}
:root[data-theme="dark"] #frost{background:radial-gradient(ellipse at center,transparent 55%,rgba(130,170,235,.16) 100%)}
@media(max-width:1440px){.links{display:none;position:absolute;top:82px;left:0;right:0;background:var(--navs);backdrop-filter:blur(14px);flex-direction:column;padding:12px 16px;border-bottom:1px solid var(--line);max-height:calc(100vh - 90px);overflow-y:auto}.links.open{display:flex}.burger{display:grid}.nav{justify-content:space-between}.rt{margin-left:auto}}
@media(max-width:1180px){.fc{grid-template-columns:repeat(3,1fr)}.g3{grid-template-columns:1fr 1fr}.g3>:first-child{grid-column:1/-1}.g3[style*="grid-template-columns"]>:first-child{grid-column:auto}.hin{padding-bottom:50px}}
@media(max-width:900px){.hide{display:none}.nl.mob{display:flex}.g3[style*="grid-template-columns"]{grid-template-columns:1fr!important}}
@media(max-width:720px){.fc{grid-template-columns:repeat(2,1fr)}.g3{grid-template-columns:1fr}.scene{width:100%;opacity:.5}.two{grid-template-columns:1fr}.logo{font-size:21px}.nav{height:70px}.links{top:70px}.steps,.svc{grid-template-columns:1fr}}
@media(max-width:480px){.logo{font-size:18px;gap:8px}.logo svg{width:32px;height:32px}.nav{gap:8px}.rt{gap:6px}.ib{width:38px;height:38px}.ub{display:none}.hero h1{font-size:46px;letter-spacing:-1.5px}.fcard{padding:16px 14px 14px;min-height:0}.fcard b{font-size:16px}.fcard .ft{font-size:13px}.row[style*="nowrap"]{flex-wrap:wrap!important}.card,.step{padding:18px}table{font-size:12.5px}th,td{padding:10px 4px}td .btn.sm{padding:7px 10px;font-size:12.5px}}
.log{margin:14px 0 0;padding:0;list-style:none;border-left:2px solid var(--line);font-size:13px;line-height:1.45}.log li{position:relative;padding:0 0 9px 14px;color:var(--mut)}.log li:before{content:"";position:absolute;left:-5px;top:5px;width:8px;height:8px;border-radius:50%;background:var(--pri)}.log b{color:var(--ink);font-weight:600;margin-right:4px}
.demo{display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-top:12px}.demo .card{padding:16px;box-shadow:none}
@media(max-width:720px){.demo{grid-template-columns:1fr}}
@media(prefers-reduced-motion:reduce){*{transition:none!important;scroll-behavior:auto!important}}
</style>
</head>
<body>
<canvas id="storm" aria-hidden="true"></canvas><div id="frost"></div><div id="toast" role="status"></div>
<header><div class="wrap nav">
<a class="logo" href="#home" aria-label="FrostGuard home"><span id="lg"></span>FrostGuard</a>
<nav class="links" id="links"></nav>
<div class="rt" id="rt"></div>
</div></header>
<main id="app"></main>
<footer><div class="wrap">FrostGuard – When Winter Strikes, We’re Ready. · Demo platform: all incidents, shelters, weather and responders shown are sample data. No emergency service is contacted from this site.</div></footer>
<script>
const P={bolt:'<path d="M13 2 3 14h9l-1 8 10-12h-9l1-8z"/>',alert:'<path d="m21.7 18-8-14a2 2 0 0 0-3.4 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.7-3z"/><path d="M12 9v4M12 17h.01"/>',pin:'<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0z"/><circle cx="12" cy="10" r="3"/>',snow:'<path d="M12 2v20M3.3 7l17.4 10M3.3 17 20.7 7M9 4l3 2 3-2M9 20l3-2 3 2M3 9.5l3.2.5.4 3M21 9.5 17.8 10l-.4 3M3 14.5l3.2-.5.4-3M21 14.5l-3.2-.5-.4-3"/>',home:'<path d="M3 11 12 3l9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z"/>',users:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.9M16 3.1a4 4 0 0 1 0 7.8"/>',book:'<path d="M2 4h7a3 3 0 0 1 3 3v14a2 2 0 0 0-2-2H2zM22 4h-7a3 3 0 0 0-3 3v14a2 2 0 0 1 2-2h8z"/>',info:'<circle cx="12" cy="12" r="10"/><path d="M12 16v-4M12 8h.01"/>',search:'<circle cx="11" cy="11" r="7"/><path d="m21 21-4.3-4.3"/>',shield:'<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><path d="m9 12 2 2 4-4"/>',arrow:'<path d="M5 12h14m-6-6 6 6-6 6"/>',chev:'<path d="m9 6 6 6-6 6"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',moon:'<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>',wind:'<path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2m9.6-8.4a2.5 2.5 0 1 1 1.9 4.4H2m15.7 8.7a2.5 2.5 0 1 0 1.8-4.3H2"/>',drop:'<path d="M12 22a7 7 0 0 0 7-7c0-4-7-13-7-13S5 11 5 15a7 7 0 0 0 7 7z"/>',eye:'<path d="M2 12s4-8 10-8 10 8 10 8-4 8-10 8S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',cloud:'<path d="M17.5 19H9a7 7 0 1 1 6.7-9h1.8a4.5 4.5 0 1 1 0 9z"/>',menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',phone:'<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L9 11a16 16 0 0 0 6 6l1.4-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z"/>'};
const ic=(n,s=20)=>`<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const $=(s,r=document)=>r.querySelector(s);
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(toast.t);toast.t=setTimeout(()=>t.classList.remove('on'),4200)};
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
/* ---------- demo data ---------- */
const STAGES=['Pending','Verified','Assigned','In Progress','Resolved'];
const INC=[
{id:'INC-1042',t:'Road accident',sev:'High',x:215,y:105,st:'Assigned',d:'Vehicle collision on an icy bridge approach.'},
{id:'INC-1043',t:'Power outage',sev:'Medium',x:395,y:90,st:'Verified',d:'Electricity down across several streets.'},
{id:'INC-1044',t:'Extreme cold',sev:'Critical',x:595,y:205,st:'In Progress',d:'Elderly resident without heating.'},
{id:'INC-1045',t:'Blocked road',sev:'Medium',x:715,y:120,st:'Pending',d:'Fallen tree and snow drift block the road.'},
{id:'INC-1046',t:'Structural damage',sev:'High',x:90,y:200,st:'Resolved',d:'Roof damage from snow load.'}];
const SH=[
{id:'SH-1',n:'Northgate Community Hall',addr:'12 Pine Road',ph:'+00 555 0101',cap:'46 of 120 beds free',fac:'Heating · Beds · Meals · Step-free access',x:610,y:80,d:'Warming centre, open 24 h.'},
{id:'SH-2',n:'St. Anne’s Warming Centre',addr:'4 Church Lane',ph:'+00 555 0102',cap:'12 of 60 beds free',fac:'Heating · Hot drinks · Blankets',x:210,y:175,d:'Evening opening hours.'},
{id:'SH-3',n:'Riverside Sports Complex',addr:'88 River Street',ph:'+00 555 0103',cap:'180 of 300 beds free',fac:'Heating · Beds · Meals · Medical desk · Step-free access',x:690,y:265,d:'Large overflow shelter.'},
{id:'SH-4',n:'Central Library Warm Space',addr:'1 Market Square',ph:'+00 555 0104',cap:'25 of 40 seats free',fac:'Heating · Charging points · Wi-Fi',x:150,y:70,d:'Daytime warm space.'}];
const HZ=[{id:'HZ-1',n:'Black ice – Route 9',d:'Severe ice on the ridge road.',x:300,y:235},{id:'HZ-2',n:'Closed underpass',d:'Flooding from melting snow.',x:470,y:150}];
const RS=[{id:'RS-1',n:'Rescue Unit Alpha',d:'En route to INC-1044.',x:520,y:215},{id:'RS-2',n:'Road Crew Bravo',d:'Salting Route 9.',x:330,y:140}];
const DEMO=[{name:'Maya Collins',email:'maya.collins@frostguard.demo',pw:'Frost@2026',role:'citizen',label:'Citizen',info:'4 reported emergencies: 2 resolved (help reached), 1 in progress, 1 pending.'},{name:'Daniel Okafor',email:'admin@frostguard.demo',pw:'Frost@2026',role:'admin',label:'Administrator',info:'Sees every incident, verifies reports, assigns responders and views analytics.'}];
const ME='maya.collins@frostguard.demo';
const SEED=[
{id:'REQ-2049',t:'Road accident',sev:'Medium',x:480,y:272,st:'Pending',d:'A cyclist slipped on black ice near the Old Town school. The footpath needs gritting.',loc:'Old Town School footpath',ts:'17 Dec 2026, 08:10',mine:true,owner:ME,log:[['08:10','Request submitted – awaiting verification']]},
{id:'REQ-2044',t:'Power outage',sev:'High',x:345,y:205,st:'In Progress',d:'Power has been out since 18:00. A neighbour relies on an oxygen concentrator and needs backup power.',loc:'9 Harbour Road',ts:'16 Dec 2026, 18:10',mine:true,owner:ME,log:[['18:10','Request submitted'],['18:16','Verified by FrostGuard admin (Daniel Okafor)'],['18:24','Assigned to Utility Crew 3'],['19:02','Crew on site – backup generator being connected']]},
{id:'REQ-2037',t:'Blocked road',sev:'High',x:430,y:250,st:'Resolved',d:'A snow drift is blocking the street and an ambulance could not get through.',loc:'Maple Street, junction with Pine Road',ts:'13 Dec 2026, 17:25',mine:true,owner:ME,log:[['17:25','Request submitted'],['17:31','Verified by FrostGuard admin (Daniel Okafor)'],['17:38','Assigned to Road Crew Bravo'],['18:05','Road cleared and salted – help reached']]},
{id:'REQ-2031',t:'Extreme cold',sev:'Critical',x:150,y:140,st:'Resolved',d:'Heating failed overnight. I live with my 82-year-old mother and the house is down to 6°C.',loc:'14 Maple Street',ts:'12 Dec 2026, 06:48',mine:true,owner:ME,log:[['06:48','Request submitted'],['06:55','Verified by FrostGuard admin (Daniel Okafor)'],['07:02','Assigned to Rescue Unit Alpha'],['07:21','Responders arrived and gave blankets and a portable heater'],['07:50','Taken to Northgate Community Hall warming centre'],['08:30','Resolved – help reached, family safe and warm']]}];
const ACT=[['17 Dec, 08:10','REQ-2049 received from Maya Collins – awaiting verification'],['16 Dec, 19:02','REQ-2044 – Utility Crew 3 on site, backup generator being connected'],['14 Dec, 11:20','INC-1046 – roof damage repaired, marked resolved'],['13 Dec, 18:05','REQ-2037 – Road Crew Bravo cleared and salted the road'],['12 Dec, 08:30','REQ-2031 – family moved to Northgate Hall, safe and warm, resolved']];
const COL={i:'#c62f3a',s:'#1e4fc7',h:'#f08a24',r:'#1f8f5a'};
const MK=[...INC.map(i=>({...i,k:'i',n:i.t})),...SEED.map(i=>({...i,k:'i',n:i.t})),...SH.map(s=>({...s,k:'s'})),...HZ.map(h=>({...h,k:'h'})),...RS.map(r=>({...r,k:'r'}))];
const ST=store.get('fg_st',{});let FL={i:1,s:1,h:1,r:1};
const ov=r=>({...r,st:ST[r.id]||r.st});
const mine=()=>{const u=user(),e=u?u.email:'';return [...store.get('fg_reports',[]).filter(r=>(r.owner||'')===e),...SEED.filter(r=>r.owner===e)].map(ov)};
const all=()=>[...store.get('fg_reports',[]),...SEED,...INC].map(ov);
const user=()=>store.get('fg_user',null);
const stepper=s=>{const i=STAGES.indexOf(s);return STAGES.map((x,j)=>`<span class="stp ${j<=i?'on':''}">${x}</span>`).join('')};
/* ---------- svg bits ---------- */
function mapSVG(f={i:1,s:1,h:1,r:1}){
 const pin=m=>{const c=COL[m.k];let g;
  if(m.k==='r')g=`<circle cy="-10" r="11" fill="${c}"/><circle cy="-10" r="4" fill="#fff"/>`;
  else{g=`<path d="M0 0C-4-10-14-16-14-26a14 14 0 0 1 28 0C14-16 4-10 0 0z" fill="${c}"/>`;
   g+=m.k==='i'?'<text y="-20" text-anchor="middle" fill="#fff" font-size="16" font-weight="800">!</text>':m.k==='s'?'<path d="M-6-21l6-5 6 5v7h-12z" fill="#fff"/>':'<path d="M0-33l8 14h-16z" fill="#fff" transform="translate(0 10)"/>'}
  return `<g class="mk" data-id="${m.id}" transform="translate(${m.x} ${m.y})" tabindex="0" role="button" aria-label="${esc(m.n||m.t)}">${g}</g>`};
 return `<svg class="map" viewBox="0 0 800 300" role="img" aria-label="Stylised demo map of incidents, shelters, hazards and responders"><rect class="mbg" width="800" height="300"/>
<path class="wat" d="M0 150C80 120 150 170 220 140S330 60 400 100 520 170 600 120 720 70 800 90V60C720 40 640 90 600 80S470 30 400 60 260 110 200 90 60 80 0 100z"/><ellipse class="wat" cx="395" cy="170" rx="46" ry="34"/>
<path class="rd" d="M0 255C150 225 250 275 400 235S650 205 800 245"/><path class="rd" d="M120 0C160 90 240 140 300 300"/><path class="rd" d="M520 0C500 120 560 200 640 300"/><path class="rd" d="M0 40C200 80 400 20 800 70"/><path class="rd" d="M250 120C420 150 600 110 800 190"/><path class="rd" d="M690 0C700 100 740 200 760 300"/>
<circle cx="400" cy="175" r="22" fill="#1e4fc7" opacity=".15"/><circle cx="400" cy="175" r="9" fill="#2f6bff" stroke="#fff" stroke-width="3"/>
${MK.filter(m=>f[m.k]).map(pin).join('')}</svg>`}
const legend=()=>`<div class="leg"><span><i class="dot" style="background:#c62f3a"></i>Incidents</span><span><i class="dot" style="background:#1e4fc7"></i>Shelters</span><span><i class="dot" style="background:#f08a24"></i>Hazards</span><span><i class="dot" style="background:#1f8f5a"></i>Responders</span></div>`;
function scene(){
 let sd=11;const rnd=()=>{sd=sd+0x6D2B79F5|0;let t=Math.imul(sd^sd>>>15,1|sd);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
 const tree=(x,y,h,w,maxD,col,hi)=>{const seg=[];
  const br=(px,py,a,l,d)=>{if(d>maxD||l<5)return;const nx=px+Math.cos(a)*l,ny=py+Math.sin(a)*l;(seg[d]=seg[d]||[]).push(`M${px.toFixed(1)} ${py.toFixed(1)}L${nx.toFixed(1)} ${ny.toFixed(1)}`);
   br(nx,ny,a+(rnd()-.5)*.3,l*.82,d+1);
   if(d>=1&&rnd()<.9)br(nx,ny,a-(.4+rnd()*.5),l*.7,d+1);
   if(d>=1&&rnd()<.6)br(nx,ny,a+(.4+rnd()*.5),l*.7,d+1)};
  br(x,y,-Math.PI/2+(rnd()-.5)*.08,h*.2,0);
  return `<g fill="none" stroke-linecap="round" stroke-linejoin="round">`+seg.map((q,d)=>{const wd=Math.max(.5,w*Math.pow(.7,d)).toFixed(2);return `<path d="${q.join('')}" stroke="${col}" stroke-width="${wd}"/>`+(hi&&d>0?`<path d="${q.join('')}" transform="translate(-.8 -1)" stroke="#fff" stroke-opacity=".65" stroke-width="${Math.max(.5,wd*.32).toFixed(2)}"/>`:'')}).join('')+`</g>`};
 let far='',mid='',near='',grass='',rays='';
 for(let i=0;i<11;i++)far+=tree(i*100+rnd()*60-20,370,190+rnd()*90,3+rnd(),5,'#aebbc8',0);
 for(let i=0;i<7;i++)mid+=tree(40+i*150+rnd()*50,410,300+rnd()*90,6+rnd()*2,6,'#8392a2',1);
 [[55,520,11],[150,480,9],[765,430,6],[870,540,12],[955,490,10]].forEach(t=>near+=tree(t[0],t[0]<500||t[0]>800?480:440,t[1],t[2],7,'#5b6b7c',1));
 [[0,44],[1,28],[2,52],[3,24],[4,40],[5,30]].forEach(r=>{const bx=360+r[0]*115;rays+=`<polygon points="660,-40 ${bx-r[1]},520 ${bx+r[1]},520" fill="url(#rg)" opacity="${Math.min(1,.6+r[1]/80).toFixed(2)}"/>`});
 [[110,485,1],[215,498,.8],[430,488,1.1],[700,492,.9],[800,484,1],[905,500,.8]].forEach(g=>{const x=g[0],y=g[1],k=g[2];grass+=`<path d="M${x} ${y}q${-2*k} ${-12*k} ${-12*k} ${-24*k}M${x} ${y}q${-1*k} ${-16*k} ${-5*k} ${-30*k}M${x} ${y}q${k} ${-18*k} ${k} ${-33*k}M${x} ${y}q${3*k} ${-16*k} ${7*k} ${-28*k}M${x} ${y}q${5*k} ${-12*k} ${14*k} ${-22*k}" stroke="#8795a3" stroke-width="1.3" fill="none" stroke-linecap="round"/>`});
 return `<svg viewBox="0 0 1000 520" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Sunlight breaking through a frosty, misty winter forest"><defs>
<linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#9fb2c4"/><stop offset=".45" stop-color="#d6e0e9"/><stop offset="1" stop-color="#f1f5f8"/></linearGradient>
<radialGradient id="gw" cx=".62" cy=".38" r=".6"><stop offset="0" stop-color="#fff" stop-opacity=".95"/><stop offset=".5" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></radialGradient>
<linearGradient id="rg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset=".75" stop-color="#fff" stop-opacity=".35"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".55" stop-color="#fff" stop-opacity=".8"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>
<linearGradient id="gf" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbfdff"/><stop offset="1" stop-color="#e4ecf4"/></linearGradient>
<filter id="b1" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation="1.8"/></filter>
<filter id="b2" x="-5%" y="-5%" width="110%" height="110%"><feGaussianBlur stdDeviation=".7"/></filter>
<filter id="b3" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="6"/></filter>
<filter id="b4" x="-10%" y="-100%" width="120%" height="300%"><feGaussianBlur stdDeviation="9"/></filter></defs>
<rect width="1000" height="520" fill="url(#sk)"/><rect width="1000" height="520" fill="url(#gw)"/>
<g opacity=".7" filter="url(#b1)">${far}</g>
<path d="M0 352C200 338 420 358 640 344S900 338 1000 348V520H0z" fill="#dbe5ee"/>
<rect y="250" width="1000" height="170" fill="url(#ms)"/>
<g opacity=".88" filter="url(#b2)">${mid}</g>
<path d="M0 385C180 366 360 396 560 378S860 368 1000 382V520H0z" fill="#e6edf4"/>
<rect y="300" width="1000" height="130" fill="url(#ms)" opacity=".7"/>
<g filter="url(#b3)">${rays}</g>
${near}
<path d="M0 445C220 425 420 457 620 437S900 429 1000 441V520H0z" fill="url(#gf)"/>
<ellipse cx="620" cy="452" rx="320" ry="22" fill="#fff" opacity=".85" filter="url(#b4)"/>
${grass}</svg>`}
/* ---------- pages ---------- */
const FC=[['alert','Report Incident','Alert authorities about winter hazards.','report'],['pin','Live Emergency Map','View real-time incidents and alerts.','map'],['snow','Weather Alerts','Stay informed about severe weather.','alerts'],['home','Find Shelters','Locate nearby warming centres.','shelters'],['users','Volunteer Network','Help your community.','volunteer'],['book','Safety Guide','Be prepared. Stay safe.','guide']];
const R={};
R.home=()=>`<section class="hero"><div class="scene">${scene()}</div><div class="wrap hin"><span class="chip">${ic('shield',16)} Winter Emergency Response Network</span><h1>FrostGuard</h1><h2>When Winter Strikes, We’re Ready.</h2><p><b style="font-weight:500">Report. Get Help. Stay Safe.</b><br>A connected platform for winter emergency response.</p><div class="row"><a class="btn pri" href="#report-sos">${ic('bolt',18)} SOS Emergency ${ic('arrow',16)}</a><a class="btn out" href="#about">Explore Features ${ic('arrow',16)}</a></div></div></section>
<div class="wrap"><div class="fc">${FC.map(c=>`<a class="fcard" href="#${c[3]}">${ic(c[0],30)}<b>${c[1]}</b><div class="ft"><span>${c[2]}</span><span class="go">${ic('arrow',14)}</span></div></a>`).join('')}</div>
<div class="g3"><div class="card"><div class="ch"><span>${ic('pin',22)} Live Emergency Map</span><a href="#map">View Full Map →</a></div>${mapSVG()}${legend()}</div>
<div class="card"><div class="ch"><span>${ic('cloud',26)} Current Weather</span></div><div class="wx">${ic('cloud',64)}<div><big>-2°C</big><div>Light Snow</div></div></div><div class="wl"><div>${ic('wind',16)} Wind: 14 km/h</div><div>${ic('drop',16)} Humidity: 78%</div><div>${ic('eye',16)} Visibility: 8 km</div></div><div class="warn">${ic('alert',24)}<div><b>Snowstorm Warning</b><small>in effect until tomorrow</small></div></div><small class="mut" style="display:block;margin-top:10px">Sample weather data</small></div>
<div class="card"><div class="ch"><span>${ic('bolt',22)} Quick Access</span></div><div class="qa">${[['alert','My Emergency Requests','requests'],['pin','Nearby Assistance','shelters'],['book','Emergency Guidelines','guide'],['phone','Contact Authorities','contact']].map(q=>`<a href="#${q[2]}">${ic(q[0],18)} ${q[1]}<span>${ic('chev',16)}</span></a>`).join('')}</div><a class="prep" href="#guide">${ic('shield',42)}<div><b>Stay Prepared</b>Check our winter safety tips →</div></a></div></div><section class="how" aria-labelledby="hwt"><h2 id="hwt">How It Works</h2><p class="sub">Help in three simple steps.</p><div class="steps">${[['Report','Tap SOS or send a quick report with your location.'],['We verify','Our team checks it and alerts the nearest responders.'],['Help arrives','Track your request until it is resolved.']].map((x,i)=>`<div class="step"><span class="n">${i+1}</span><div><b>${x[0]}</b><p>${x[1]}</p></div></div>`).join('')}</div><h2 class="h2s">Our Services</h2><p class="sub">Everything you need during a winter emergency.</p><div class="svc">${[['pin','Live Map','See incidents, shelters, hazards and responders.'],['snow','Weather Alerts','Get severe weather warnings.'],['home','Shelters','Find nearby warming centres.'],['alert','Report &amp; SOS','Ask for help in an emergency.'],['users','Volunteers','Join or find community help.'],['book','Safety Guide','Simple winter safety tips.']].map(x=>`<div>${ic(x[0],24)}<span><b>${x[1]}</b>${x[2]}</span></div>`).join('')}</div></section></div>`;
R.map=()=>`<div class="wrap pg"><h1>Live Emergency Map</h1><p class="sub">Reported emergencies, verified incidents, shelters, hazardous roads and active responders. Tap a marker for details. Sample data only.</p>
<div class="chips">${[['i','Incidents'],['s','Shelters'],['h','Hazards'],['r','Responders']].map(c=>`<button class="chip2 ${FL[c[0]]?'on':''}" data-flt="${c[0]}">${c[1]}</button>`).join('')}</div>
<div class="g3" style="grid-template-columns:2fr 1fr;margin:0"><div class="card">${mapSVG(FL)}${legend()}</div><div class="card" id="mdet"><b style="font-size:19px">Select a marker</b><p class="mut">Details of the chosen incident, shelter, hazard or responder appear here.</p></div></div></div>`;
R.shelters=()=>`<div class="wrap pg"><h1>Find Shelters</h1><p class="sub">Nearby warming centres and emergency shelters. Capacity figures are sample data and must be verified with the operator.</p><input id="shq" placeholder="Search by name or facility…" style="max-width:420px;margin-bottom:20px" aria-label="Search shelters"><div class="grid" id="shl"></div></div>`;
const shCards=q=>SH.filter(s=>(s.n+s.fac).toLowerCase().includes(q)).map(s=>`<div class="card"><span class="badge b-g">Demo · unverified</span><h3 style="margin:12px 0 4px">${s.n}</h3><div class="mut">${s.addr} · ${s.ph}</div><p><b>${s.cap}</b></p><p class="mut">${s.fac}</p></div>`).join('')||'<p class="mut">No shelters match.</p>';
R.alerts=()=>`<div class="wrap pg"><h1>Weather Alerts</h1><p class="sub">Severe weather warnings and preparedness recommendations. Sample alerts for demonstration.</p><div class="grid">${[['Snowstorm Warning','r','Heavy snow in effect until tomorrow. Avoid travel.'],['Black Ice Advisory','a','Icy roads on ridge routes overnight.'],['Extreme Cold Watch','a','Wind chill may reach -18°C after midnight.'],['Power Outage Notice','a','Crews working on lines in the north district.']].map(a=>`<div class="card"><span class="badge b-${a[1]}">${a[1]==='r'?'Warning':'Advisory'}</span><h3 style="margin:12px 0 6px">${a[0]}</h3><p class="mut">${a[2]}</p></div>`).join('')}</div><div class="card" style="margin-top:18px"><h3 style="margin-top:0">Be prepared</h3><ul class="mut" style="line-height:1.8"><li>Charge phones and power banks.</li><li>Keep blankets, water, torches and medicine ready.</li><li>Check on elderly neighbours.</li><li>Fill your vehicle’s fuel tank before travelling.</li></ul></div></div>`;
R.volunteer=()=>`<div class="wrap pg"><h1>Volunteer Network</h1><p class="sub">Connect people who can help with residents who need blankets, food and welfare checks.</p><div class="g3" style="grid-template-columns:1fr 1.3fr;margin:0"><div class="card"><h3 style="margin-top:0">Register as a volunteer</h3><form id="vf"><label for="vn">Full name</label><input id="vn" required><label for="va">Area</label><input id="va" required placeholder="Neighbourhood or district"><label for="vs">Skills</label><select id="vs"><option>Supplies delivery</option><option>Welfare checks</option><option>First aid</option><option>Snow clearing</option></select><label for="vv">Availability</label><select id="vv"><option>Available now</option><option>Evenings</option><option>Weekends</option></select><button class="btn pri" style="margin-top:18px">Register</button></form></div><div class="card"><h3 style="margin-top:0">Assistance requests</h3><div id="vt"></div></div></div></div>`;
const VT=[['VT-1','Deliver blankets to an elderly neighbour','Maple Street'],['VT-2','Welfare check for a resident living alone','Harbour Road'],['VT-3','Food parcel distribution at Northgate Hall','Northgate'],['VT-4','Clear snow from a care-home entrance','Old Town']];
const vtHTML=()=>{const c=store.get('fg_vol',[]);return VT.map(t=>`<div style="display:flex;gap:12px;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid var(--line)"><div><b>${t[1]}</b><div class="mut" style="font-size:13px">${t[2]}</div></div><button class="btn sm ${c.includes(t[0])?'out':'pri'}" data-vt="${t[0]}">${c.includes(t[0])?'Claimed ✓':'Claim'}</button></div>`).join('')};
R.about=()=>`<div class="wrap pg"><h1>About FrostGuard</h1><p class="sub">FrostGuard is a centralized web-based winter emergency management platform that helps individuals, communities, volunteers and emergency responders prepare for and manage winter-related emergencies – snowstorms, icy roads, extreme cold, power outages, blocked routes, structural damage and shelter shortages.</p>
<div class="grid">${[['Citizens','Send SOS requests, report incidents, track responses, find shelters.'],['Volunteers','Register, claim assistance tasks and support vulnerable neighbours.'],['Responders','Receive requests, update status and add progress notes.'],['Administrators','Verify reports, assign incidents, manage users and view analytics.']].map(r=>`<div class="card"><h3 style="margin-top:0">${r[0]}</h3><p class="mut">${r[1]}</p></div>`).join('')}</div>
<h2 style="margin:36px 0 14px">What makes it stand out</h2><div class="grid">${['One-click SOS with location sharing','Real-time emergency map','Live response tracking','Volunteer coordination','Emergency management analytics'].map((x,i)=>`<div class="card"><span class="badge">0${i+1}</span><h3 style="margin:10px 0 0">${x}</h3></div>`).join('')}</div>
<div class="note"><b>Vision:</b> a connected and responsive winter emergency ecosystem where technology helps communities stay informed, access assistance and coordinate effectively. This is a demonstration build with clearly labelled sample data; real dispatch, responder availability, shelter capacity and weather warnings need verified integrations with authorised organisations.</div></div>`;
R.report=(sos)=>`<div class="wrap pg"><h1>${sos?'SOS Emergency':'Report an Incident'}</h1><p class="sub">Describe the situation and attach your location. Reports are tracked under My Requests.</p><div class="note"><b>Life-threatening emergency?</b> Call your local emergency number now (for example 112, 911 or 999). This demo does not contact any emergency service.</div>
<form id="rf" class="frm card"><div class="two"><div><label for="rc">Emergency category</label><select id="rc">${['Extreme cold','Snowstorm','Road accident','Power outage','Blocked road','Structural damage','Flooding'].map(c=>`<option>${c}</option>`).join('')}</select></div><div><label for="rs">Severity</label><select id="rs">${['Low','Medium','High','Critical'].map(c=>`<option ${sos&&c==='Critical'?'selected':''}>${c}</option>`).join('')}</select></div></div><label for="rd">Description</label><textarea id="rd" rows="4" required placeholder="What is happening? Who needs help?"></textarea><label for="rl">Location</label><div class="row" style="flex-wrap:nowrap"><input id="rl" required placeholder="Address or coordinates"><button type="button" class="btn out sm" id="gl" style="white-space:nowrap">${ic('pin',16)} Share location</button></div><label for="ri">Image (optional)</label><input id="ri" type="file" accept="image/*"><button class="${sos?'sos':'btn pri'}" style="margin-top:20px">${sos?'Send SOS request':'Submit report'}</button></form></div>`;
R.requests=()=>{const m=mine();return `<div class="wrap pg"><h1>My Emergency Requests</h1><p class="sub">Track the status of what you have submitted.</p>${m.length?`<div class="grid">${m.map(r=>`<div class="card"><span class="badge ${r.sev==='Critical'||r.sev==='High'?'b-r':'b-a'}">${r.sev}</span> <b>${r.id}</b><h3 style="margin:10px 0 4px">${esc(r.t)}</h3><p class="mut">${esc(r.d)}<br>${ic('pin',14)} ${esc(r.loc||'')} · ${r.ts}</p>${stepper(r.st)}${r.st==='Resolved'?'<p style="margin:12px 0 0"><span class="badge b-g">✓ Help reached</span></p>':''}${r.log?`<ul class="log">${r.log.map(l=>`<li><b>${esc(l[0])}</b> ${esc(l[1])}</li>`).join('')}</ul>`:''}</div>`).join('')}</div>`:`<div class="card"><p>You haven’t submitted any requests yet.</p><a class="btn pri sm" href="#report">Report an incident</a></div>`}</div>`};
R.guide=()=>`<div class="wrap pg"><h1>Safety Guide</h1><p class="sub">General winter preparedness. Follow instructions from your local authorities.</p>${[['Before a storm',['Stock water, food, medicines and batteries.','Prepare warm clothing and blankets.','Know where your nearest shelter is.']],['During a storm',['Stay indoors and avoid unnecessary travel.','Ventilate safely if using heaters; never use outdoor grills indoors.','Check on neighbours who may be vulnerable.']],['Driving in snow and ice',['Carry a blanket, torch, water and a charged phone.','Reduce speed and increase following distance.','If stranded, stay with your vehicle and call for help.']],['Power outage',['Use torches, not candles.','Keep fridge doors closed.','Dress in layers and gather in one room.']],['Cold-related illness',['Warning signs: shivering, numb or pale skin, confusion, slurred speech.','Move the person somewhere warm and call emergency services.']]].map(g=>`<details><summary>${g[0]}</summary><ul>${g[1].map(x=>`<li>${x}</li>`).join('')}</ul></details>`).join('')}</div>`;
R.contact=()=>`<div class="wrap pg"><h1>Contact Authorities</h1><p class="sub">In an emergency call your local number immediately.</p><div class="grid">${[['112','International / EU / India'],['911','USA & Canada'],['999','United Kingdom']].map(n=>`<div class="card"><div class="stat">${n[0]}</div><p class="mut">${n[1]}</p></div>`).join('')}</div></div>`;
const demoBox=()=>`<h3 style="margin:28px 0 0;font-size:17px">Try a demo account</h3><div class="demo">${DEMO.map((d,i)=>`<div class="card"><span class="badge">${d.label}</span><h3 style="margin:10px 0 4px;font-size:17px">${esc(d.name)}</h3><div class="mut" style="font-size:13px;word-break:break-all">${esc(d.email)}<br>Password: ${esc(d.pw)}</div><p class="mut" style="font-size:13px;margin:8px 0 12px">${esc(d.info)}</p><button type="button" class="btn out sm" data-demo="${i}">Use this account</button></div>`).join('')}</div>`;
const authPage=(reg)=>`<div class="wrap pg"><div class="frm card" style="margin:0 auto"><h1 style="font-size:32px">${reg?'Create account':'Welcome back'}</h1><p class="mut">Demo authentication – details stay in your browser.</p><form id="af">${reg?'<label for="an">Full name</label><input id="an" required>':''}<label for="ae">Email</label><input id="ae" type="email" required><label for="ap">Password</label><input id="ap" type="password" required minlength="4"><label for="ar">Role</label><select id="ar"><option value="citizen">Citizen</option><option value="volunteer">Volunteer</option><option value="responder">Emergency responder</option><option value="admin">Administrator</option></select><button class="btn pri" style="margin-top:20px;width:100%;justify-content:center">${reg?'Register':'Login'}</button></form>${reg?'':demoBox()}</div></div>`;
R.login=()=>authPage(0);R.register=()=>authPage(1);
R.dash=()=>{const u=user();if(!u)return authPage(0);const a=all(),rl={citizen:'Citizen',volunteer:'Volunteer',responder:'Responder',admin:'Administrator'}[u.role];
 const cnt=s=>a.filter(r=>r.st===s).length,open=a.length-cnt('Resolved');
 const tbl=(act)=>`<div style="overflow-x:auto"><table><tr><th>ID</th><th>Type</th><th>Severity</th><th>Status</th>${act?'<th></th>':''}</tr>${a.map(r=>`<tr><td>${r.id}</td><td>${esc(r.t)}</td><td>${r.sev}</td><td>${r.st}</td>${act?`<td>${r.st==='Resolved'?'':`<button class="btn sm pri" data-adv="${r.id}">${u.role==='admin'&&r.st==='Pending'?'Verify':'Advance'}</button>`}</td>`:''}</tr>`).join('')}</table></div>`;
 const ups=mine().filter(r=>r.log&&r.log.length).map(r=>[r,r.log[r.log.length-1]]),updH=ups.length?`<div class="card" style="margin-top:18px"><h3 style="margin-top:0">Latest updates on my requests</h3>${ups.map(p=>`<div style="padding:11px 0;border-bottom:1px solid var(--line)"><b>${p[0].id}</b> · ${esc(p[0].t)} <span class="badge ${p[0].st==='Resolved'?'b-g':'b-a'}">${p[0].st}</span><div class="mut" style="font-size:13px;margin-top:3px">${esc(p[1][0])} – ${esc(p[1][1])}</div></div>`).join('')}</div>`:'';
 let body='';
 if(u.role==='citizen')body=`<div class="grid"><div class="card"><div class="stat">${mine().length}</div><div class="mut">My requests</div></div><div class="card"><div class="stat">${mine().filter(r=>r.st==='Resolved').length}</div><div class="mut">Help reached (resolved)</div></div><div class="card"><div class="stat">${SH.length}</div><div class="mut">Shelters nearby</div></div></div><div class="row" style="margin-top:18px"><a class="btn pri" href="#report-sos">${ic('bolt',18)} SOS</a><a class="btn out" href="#requests">My requests</a></div>${updH}`;
 else if(u.role==='volunteer')body=`<div class="card"><h3 style="margin-top:0">Open assistance requests</h3><div id="vt">${vtHTML()}</div></div>`;
 else if(u.role==='responder')body=`<div class="grid"><div class="card"><div class="stat">${open}</div><div class="mut">Active incidents</div></div><div class="card"><div class="stat">${cnt('Assigned')+cnt('In Progress')}</div><div class="mut">In response</div></div></div><div class="card" style="margin-top:18px"><h3 style="margin-top:0">Incoming requests</h3>${tbl(1)}</div>`;
 else{const cats={};a.forEach(r=>cats[r.t]=(cats[r.t]||0)+1);const mx=Math.max(...Object.values(cats));
  body=`<div class="grid"><div class="card"><div class="stat">${a.length}</div><div class="mut">Total incidents</div></div><div class="card"><div class="stat">${open}</div><div class="mut">Unresolved</div></div><div class="card"><div class="stat">${cnt('Resolved')}</div><div class="mut">Resolved</div></div><div class="card"><div class="stat">18 min</div><div class="mut">Avg response (sample)</div></div></div>
  <div class="g3" style="grid-template-columns:1fr 1.4fr;margin-top:18px"><div class="card"><h3 style="margin-top:0">Incidents by category</h3>${Object.entries(cats).map(c=>`<p style="margin:10px 0 4px;font-size:14px">${esc(c[0])} · ${c[1]}</p><div class="bar"><i style="width:${c[1]/mx*100}%"></i></div>`).join('')}</div><div class="card"><h3 style="margin-top:0">Verify & assign</h3>${tbl(1)}</div></div><div class="card" style="margin-top:18px"><h3 style="margin-top:0">Recent activity</h3>${ACT.map(a=>`<div style="padding:10px 0;border-bottom:1px solid var(--line)"><b style="font-size:13px">${esc(a[0])}</b><div class="mut" style="font-size:14px">${esc(a[1])}</div></div>`).join('')}</div>`}
 return `<div class="wrap pg"><span class="badge">${rl} dashboard</span><h1 style="margin-top:10px">Hello, ${esc(u.name)}</h1><p class="sub">Status flow: ${STAGES.join(' → ')}</p>${body}</div>`};
R['report-sos']=()=>R.report(true);
/* ---------- router ---------- */
const NAV=[['home','Home','home'],['map','Map','pin'],['shelters','Shelters','home'],['alerts','Alerts','alert'],['volunteer','Volunteer','users'],['about','About','info']];
let cur='home';
function chrome(){
 $('#lg').innerHTML=ic('snow',42);
 $('#links').innerHTML=NAV.map(n=>`<a class="nl ${n[0]===cur?'on':''}" href="#${n[0]}">${ic(n[2],18)}${n[1]}</a>`).join('');
 const u=user(),th=document.documentElement.dataset.theme;
 $('#links').insertAdjacentHTML('beforeend',u?`<a class="nl mob ${cur==='dash'?'on':''}" href="#dash">${ic('users',18)}My dashboard</a><button class="nl mob" data-lo style="border:0;background:transparent;text-align:left">${ic('arrow',18)}Logout</button>`:`<a class="nl mob ${cur==='login'?'on':''}" href="#login">${ic('shield',18)}Login</a><a class="nl mob ${cur==='register'?'on':''}" href="#register">${ic('users',18)}Register</a>`);
 $('#rt').innerHTML=`<button class="ib" id="tt" aria-label="Toggle dark or light theme">${ic(th==='dark'?'sun':'moon',18)}</button><button class="ib" id="ts" aria-label="Toggle ice storm effect" aria-pressed="${storm.on}">${ic('snow',18)}</button><a class="ib hide" href="#shelters" aria-label="Search shelters">${ic('search',18)}</a>${u?`<a class="btn out sm ub" href="#dash">${esc(u.name.split(' ')[0])}</a><button class="btn pri sm hide" id="lo">Logout</button>`:`<a class="btn out sm hide" href="#login">Login</a><a class="btn pri sm hide" href="#register">Register</a>`}<button class="ib burger" id="bg" aria-label="Menu">${ic('menu',18)}</button>`;
}
function go(){let h=(location.hash||'#home').slice(1);if(!R[h])h='home';cur=h;$('#app').innerHTML=R[h]();chrome();scrollTo(0,0);
 if(h==='shelters'){const l=$('#shl');l.innerHTML=shCards('');$('#shq').oninput=e=>l.innerHTML=shCards(e.target.value.toLowerCase())}
 if(h==='volunteer'){$('#vt').innerHTML=vtHTML();$('#vf').onsubmit=e=>{e.preventDefault();store.set('fg_volr',{n:$('#vn').value,a:$('#va').value});toast('Thanks! Your volunteer registration is saved in this demo.');e.target.reset()}}
 if(h==='report'||h==='report-sos'){$('#gl').onclick=()=>{if(!navigator.geolocation)return toast('Location is not available in this browser.');navigator.geolocation.getCurrentPosition(p=>{$('#rl').value=p.coords.latitude.toFixed(5)+', '+p.coords.longitude.toFixed(5)},()=>toast('Location permission was not granted.'))};
  $('#rf').onsubmit=e=>{e.preventDefault();const l=store.get('fg_reports',[]),u=user();l.unshift({id:'REQ-'+Math.floor(1000+Math.random()*9000),t:$('#rc').value,sev:$('#rs').value,d:$('#rd').value,loc:$('#rl').value,ts:new Date().toLocaleString(),st:'Pending',mine:true,owner:u?u.email:'',log:[[new Date().toLocaleTimeString([],{hour:'2-digit',minute:'2-digit'}),'Request submitted – awaiting verification']]});store.set('fg_reports',l);toast('Saved in this demo. No emergency service has been contacted.');location.hash='#requests'}}
 if(h==='login'||h==='register')$('#af').onsubmit=e=>{e.preventDefault();const em=$('#ae').value.trim(),d=DEMO.find(x=>x.email===em.toLowerCase());
  if(d){if(h==='register')return toast('That email belongs to a demo account – please log in instead.');if($('#ap').value!==d.pw)return toast('Incorrect password for this demo account.');store.set('fg_user',{name:d.name,email:d.email,role:d.role})}
  else store.set('fg_user',{name:$('#an')?$('#an').value:em.split('@')[0],email:em,role:$('#ar').value});
  location.hash='#dash'}
}
document.addEventListener('click',e=>{const t=e.target;let x;
 if(x=t.closest('#tt')){const n=document.documentElement.dataset.theme==='dark'?'light':'dark';document.documentElement.dataset.theme=n;store.set('fg_theme',n);chrome()}
 else if(x=t.closest('#ts')){storm.on=!storm.on;store.set('fg_storm',storm.on);if(!storm.on)cx.clearRect(0,0,W,H),$('#frost').style.opacity=0;chrome()}
 else if(t.closest('#bg'))$('#links').classList.toggle('open');
 else if(t.closest('#lo,[data-lo]')){store.set('fg_user',null);location.hash='#home';go()}
 else if(x=t.closest('[data-flt]')){FL[x.dataset.flt]=FL[x.dataset.flt]?0:1;go()}
 else if(x=t.closest('.mk')){showMk(x.dataset.id)}
 else if(x=t.closest('[data-adv]')){const r=all().find(r=>r.id===x.dataset.adv);ST[r.id]=STAGES[Math.min(4,STAGES.indexOf(r.st)+1)];store.set('fg_st',ST);const y=scrollY;go();scrollTo(0,y)}
 else if(x=t.closest('[data-vt]')){const c=store.get('fg_vol',[]),i=c.indexOf(x.dataset.vt);i<0?c.push(x.dataset.vt):c.splice(i,1);store.set('fg_vol',c);$('#vt').innerHTML=vtHTML()}
 else if(x=t.closest('[data-demo]')){const d=DEMO[+x.dataset.demo];$('#ae').value=d.email;$('#ap').value=d.pw;$('#ar').value=d.role;toast('Demo details filled in – press Login.')}
 if(!t.closest('#bg'))$('#links').classList.remove('open')});
function showMk(id){const m=MK.find(k=>k.id===id),b=$('#mdet');if(!m||!b)return;const kind={i:'Incident',s:'Shelter',h:'Hazard',r:'Responder'}[m.k];
 b.innerHTML=`<span class="badge" style="background:${COL[m.k]};color:#fff">${kind}</span><h3 style="margin:12px 0 4px">${m.n||m.t}</h3><p class="mut">${m.id} · ${m.d||''}</p>${m.k==='i'?`<p><b>Severity:</b> ${m.sev}</p>${stepper(ST[m.id]||m.st)}`:''}${m.k==='s'?`<p><b>${m.cap}</b></p><p class="mut">${m.addr} · ${m.ph}<br>${m.fac}</p>`:''}<p class="mut" style="font-size:12px">Sample data</p>`}
addEventListener('hashchange',go);
/* ---------- transiting ice storm ---------- */
const cv=$('#storm'),cx=cv.getContext('2d');let W=0,H=0,ps=[];
const storm={on:store.get('fg_storm',!matchMedia('(prefers-reduced-motion: reduce)').matches)};
const mkp=r=>{const ice=Math.random()<.12;return{x:Math.random()*W,y:r?Math.random()*H:-20,ice,r:1+Math.random()*2,l:14+Math.random()*26,v:.5+Math.random()*.6}};
function rs(){W=cv.width=innerWidth;H=cv.height=innerHeight;ps=Array.from({length:Math.min(130,Math.round(W/11))},()=>mkp(true))}
addEventListener('resize',rs);rs();
let t0=performance.now();
function frame(now){requestAnimationFrame(frame);if(!storm.on)return;
 const t=(now-t0)/1000,ph=(Math.sin(t/10-1.2)+1)/2,k=.12+.4*ph*ph,gust=Math.sin(t/3.7)*.3+Math.sin(t/1.3)*.1,dark=document.documentElement.dataset.theme==='dark';
 cx.clearRect(0,0,W,H);
 const bx=(((t/26)%1.5)-.25)*W,gr=cx.createLinearGradient(bx-W*.35,0,bx+W*.35,0);
 const fog=dark?'170,200,255':'255,255,255';gr.addColorStop(0,`rgba(${fog},0)`);gr.addColorStop(.5,`rgba(${fog},${.02+.06*k})`);gr.addColorStop(1,`rgba(${fog},0)`);cx.fillStyle=gr;cx.fillRect(0,0,W,H);
 $('#frost').style.opacity=(.1+.5*k).toFixed(2);
 const n=Math.floor(ps.length*(.3+.7*k)),wind=(1+gust*1.2+k*2);
 for(let i=0;i<n;i++){const p=ps[i];p.y+=(1.4+p.r*.6+k*2)*p.v;p.x-=wind*p.v;if(p.y>H+30||p.x<-40){Object.assign(p,mkp(false));p.x=Math.random()*W+wind*20}
  if(p.ice){cx.strokeStyle=dark?'rgba(205,228,255,.45)':'rgba(85,135,210,.4)';cx.lineWidth=1.2;cx.beginPath();cx.moveTo(p.x,p.y);cx.lineTo(p.x+wind*p.l/6,p.y-p.l);cx.stroke()}
  else{cx.beginPath();cx.arc(p.x,p.y,p.r,0,6.283);cx.fillStyle='rgba(255,255,255,.92)';cx.fill();if(!dark){cx.strokeStyle='rgba(100,140,205,.4)';cx.lineWidth=.8;cx.stroke()}}}}
requestAnimationFrame(frame);
go();
