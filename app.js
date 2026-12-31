(function(){
"use strict";
const NODES=window.NODES,DAYS=window.DAYS,ILL=window.ILL,ic=ILL.ic,KEY="aswan-route-v2";
const CFG={egpMin:1500,usdMin:50,rate:0.10,total:12};
const DC={1:"#0D5C63",2:"#A5560E",3:"#B8392A"};
const HAS_IMG=[1,3,4,5,6,9,10,12];
/* Stop positions. ENU metres (x east, y north) from origin 24.0780N 32.8920E, from the team's traced context model. All still to be checked on site. */
const ENU={4:[-299.8,639.9],5:[-150,552],6:[-10,505],7:[-283.5,159.7],8:[-299,-156.5],9:[-19.2,14],10:[351,-122]};
const LL={1:[24.0998,32.9025],11:[24.08974,32.89927]};
const SEARCH={2:"Durrat Al Nile Park Aswan Egypt",3:"Nile Corniche Aswan Egypt",12:"Aswan Souq Sayeda Nafisa Street Aswan Egypt"};
function exactLL(n){if(ENU[n])return[24.0780+ENU[n][1]/110758,32.8920+ENU[n][0]/101746];return LL[n]||null}
/* Stops 2, 3 and 12 have no surveyed point yet: pins are placed along the route only so the live map shows all 12. Directions use a place search for them. */
function pinLL(n){const e=exactLL(n);if(e)return e;
 if(n===2||n===3){const a=exactLL(1),b=exactLL(4),f=(n-1)/3;return[a[0]+(b[0]-a[0])*f,a[1]+(b[1]-a[1])*f]}
 if(n===12)return[24.0908,32.8994];return null}
const T=window.T;
let S=load();
function blank(){return{lang:/^ar/i.test(navigator.language||"")?"ar":"en",users:{},cur:null,next:null}}
function load(){let o;try{o=Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){o=blank()}delete o.verify;return o}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast(t("storageFull"))}}
/* team mode: ?team=1 turns it on (remembered), ?team=0 turns it off */
(function(){const m=/[?&]team=([01])/.exec(location.search);if(m){S.team=m[1]==="1";save();try{history.replaceState(null,"",location.pathname+location.hash)}catch(e){}}})();
const effTest=()=>!!(S.team&&S.test);
let flash=null,pendingImg=null,sheet=null,dayFilter=0,selStop=null,liveMap=null,liveLayer=null,meMarker=null,fullEl=null,rulesOpen=false,rateOpen=false;
const mq=window.matchMedia("(min-width:900px)");
const desktop=()=>mq.matches;
function U(){return S.cur&&S.users[S.cur]?S.users[S.cur]:null}
function t(k,v){let s=(T[S.lang]||T.en)[k];if(s===undefined)s=T.en[k];if(s===undefined)return k;if(v)for(const a in v)s=s.split("{"+a+"}").join(v[a]);return s}
const LT=(o,k)=>o[k+"_"+S.lang]||o[k+"_en"]||"";
const nm=n=>(S.lang==="ar"?n.ar:n.en);
const nmShort=n=>nm(n).split(" / ")[0];
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
const nodeById=n=>NODES[n-1];
const num=v=>Number(v).toLocaleString("en-US");
function toast(m){const d=document.createElement("div");d.className="toast";d.setAttribute("role","status");d.textContent=m;document.body.appendChild(d);setTimeout(()=>d.remove(),2600)}
const root=document.getElementById("root");
/* ----- progress and money ----- */
const triDone=()=>{const u=U();return u?Object.keys(u.tri).length:0};
const isDone=n=>!!(U()&&U().tri[n]);
function nextStopId(){for(let i=1;i<=12;i++)if(!isDone(i))return i;return null}
function natOf(){return U()?U().nat:(S.nat||"egy")}
const curOf=()=>natOf()==="egy"?"EGP":"USD";
function totals(){const o={EGP:0,USD:0};if(U())U().buys.forEach(b=>{if(b.status!=="pending")o[b.cur]=(o[b.cur]||0)+Number(b.amount)});return o}
function voucherFor(cur){const tot=totals()[cur]||0,min=cur==="EGP"?CFG.egpMin:CFG.usdMin,ok=tot>=min,val=ok?Math.round(tot*CFG.rate*100)/100:0,red=U()?(U().redeemed[cur]||0):0;
 return{total:tot,min,ok,value:val,left:Math.max(0,val-red),need:Math.max(0,min-tot)}}
function code(cur){let s=S.cur+cur+(U()?U().buys.length:0);if(U())U().buys.forEach(b=>{s+=b.no});return"ASW-"+window.CHK.fnv(s).toUpperCase().slice(0,6)}
function money(v,cur){if(S.lang==="ar")return num(v)+(cur==="EGP"?" جنيه":" دولار");return cur==="EGP"?"EGP "+num(v):"$"+num(v)}
function stopsCount(n){if(S.lang!=="ar")return n+(n===1?" stop":" stops");if(n===1)return"محطة واحدة";if(n===2)return"محطتين";return n+(n<=10?" محطات":" محطة")}
function stopsWord(n){if(n===0)return t("progPhotos0");if(n===1)return t("progPhotos1");if(S.lang==="ar"&&n>=11)return t("progPhotosM",{x:n});return t("progPhotosN",{x:n})}
/* ----- images ----- */
function loadImg(file){return new Promise((res,rej)=>{const u=URL.createObjectURL(file),im=new Image();im.onload=()=>res({im,url:u});im.onerror=()=>{URL.revokeObjectURL(u);rej()};im.src=u})}
const shrink=(im,max)=>window.CHK.toCanvas(im,max).toDataURL("image/jpeg",0.7);
function hashPw(p){const enc=new TextEncoder().encode("aswan-route|"+p);
 if(window.crypto&&crypto.subtle)return crypto.subtle.digest("SHA-256",enc).then(b=>Array.prototype.map.call(new Uint8Array(b),x=>("0"+x.toString(16)).slice(-2)).join(""));
 return Promise.resolve("f"+window.CHK.fnv("aswan-route|"+p))}
function gmaps(n){const p=exactLL(n),nmx=nodeById(n).en.split(" / ")[0];
 return{g:"https://www.google.com/maps/search/?api=1&query="+(p?p[0].toFixed(6)+","+p[1].toFixed(6):encodeURIComponent(SEARCH[n]||nmx+" Aswan Egypt")),
  a:"https://maps.apple.com/?q="+encodeURIComponent(nmx)+(p?"&ll="+p[0].toFixed(6)+","+p[1].toFixed(6):"&near=24.0889,32.8998")}}
const isIOS=()=>/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1);
const dirUrl=n=>isIOS()?gmaps(n).a:gmaps(n).g;
/* ----- small components ----- */
function ring(done,total){const r=36,c=2*Math.PI*r,off=c*(1-done/total);
 return '<div class="ring" role="img" aria-label="'+done+'/'+total+'"><svg viewBox="0 0 84 84" aria-hidden="true"><circle cx="42" cy="42" r="'+r+'" fill="none" stroke="rgba(120,120,100,.22)" stroke-width="9"/><circle cx="42" cy="42" r="'+r+'" fill="none" stroke="#F0A33A" stroke-width="9" stroke-linecap="round" stroke-dasharray="'+c.toFixed(1)+'" stroke-dashoffset="'+off.toFixed(1)+'"/></svg><b>'+done+'/'+total+'</b></div>'}
function logo(){return '<svg viewBox="0 0 32 32" aria-hidden="true"><polygon points="2,28 12,6 22,28" fill="#F0A33A"/><polygon points="12,28 22,10 30,28" fill="#C7432B"/></svg>'}
function topbar(cur){
 const items=[["home","home",t("home")],["map","map",t("map")],["game","tri",t("game")],["wallet","ticket",t("wallet")],["account","user",t("account")]];
 return (S.team?'<div class="teambar"><span>'+t("teamMode")+'</span><button data-act="teamoff">'+t("teamExit")+'</button></div>':'')+
 '<header class="top">'+(cur==="home"?'':'<button class="chipbtn backbtn" data-act="back" aria-label="'+t("backAria")+'">'+ic("chev","back-ic")+'<span>'+t("back")+'</span></button>')+'<a class="brand" href="#home">'+logo()+'<span>'+t("app")+'</span></a><nav class="topnav" aria-label="'+t("nav")+'">'+items.map(i=>'<a href="#'+i[0]+'"'+(cur===i[0]?' class="on" aria-current="page"':'')+'>'+ic(i[1])+i[2]+'</a>').join("")+'</nav>'+
 '<button class="chipbtn" data-act="lang" lang="'+(S.lang==="ar"?"en":"ar")+'" aria-label="'+t("langAria")+'">'+t("langBtn")+'</button></header>'}
function tabbar(cur){
 const items=[["home","home",t("home")],["map","map",t("map")],["game","tri",t("game")],["wallet","ticket",t("wallet")],["account","user",t("account")]];
 return '<nav class="tabbar" aria-label="'+t("nav")+'"><div>'+items.map(i=>'<a href="#'+i[0]+'"'+(cur===i[0]?' class="on" aria-current="page"':'')+'>'+ic(i[1])+'<span>'+i[2]+'</span></a>').join("")+'</div></nav>'}
function stopCard(n){
 const done=isDone(n.n),nx=nextStopId()===n.n&&true,cls="stop d"+n.day+"c"+(done?" done":"")+(nx?" next":"");
 const status=done?'<small>'+t("photographed")+'</small>':nx?'<small>'+t("nextTag")+'</small>':'';
 return '<a class="'+cls+'" href="#node-'+n.n+'"><span class="thumb">'+ILL.stopIcon(n.n)+'</span><span class="tx"><b>'+esc(nm(n))+'</b>'+status+'</span>'+(done?'<span class="chk" aria-hidden="true">'+ic("check")+'</span>':'')+'<span class="go">'+ic("chev","mir")+'</span></a>'}
function stopList(){
 let h="";[1,2,3].forEach(d=>{if(dayFilter&&dayFilter!==d)return;h+='<div class="dayhead d'+d+'c">'+DAYS[d][S.lang]+'</div><div class="stops">'+NODES.filter(n=>n.day===d).map(stopCard).join("")+'</div>'});
 return h}
function dayChips(){return '<div class="dayf" role="group" aria-label="'+t("days")+'">'+[[0,t("all"),"#16302F"],[1,t("day1"),DC[1]],[2,t("day2"),DC[2]],[3,t("day3"),DC[3]]].map(a=>'<button style="--c:'+a[2]+'" data-act="day" data-d="'+a[0]+'" aria-pressed="'+(dayFilter===a[0])+'">'+a[1]+'</button>').join("")+'</div>'}
function progressCard(){
 const n=triDone(),u=U(),cur=curOf(),v=voucherFor(cur);let vline;
 if(u&&v.ok)vline=t("voucherReady");else if(u)vline=t("voucherToGo",{x:money(v.need,cur)});else vline=t("voucherGeneric");
 return '<div class="card progcard">'+ring(n,CFG.total)+'<div><h3>'+stopsWord(n)+'</h3><p class="note" style="margin:0">'+(n===1?t("chances1"):t("chances",{x:n}))+'</p><p class="note" style="margin:0">'+vline+'</p></div></div>'}
function howCard(){return '<div class="card"><h3>'+t("howTitle")+'</h3><ol class="steps"><li><span class="n">1</span>'+t("how1")+'</li><li><span class="n">2</span>'+t("how2")+'</li><li><span class="n">3</span>'+t("how3")+'</li></ol></div>'}
function heroBlock(){
 const nx=nextStopId(),start=(triDone()>0&&nx)?t("continueFrom",{x:nx}):t("startFrom"),href="#node-"+(triDone()>0&&nx?nx:1);
 return '<section class="hero"><div role="img" aria-label="'+t("heroAlt")+'">'+ILL.aswan()+ILL.frieze()+'</div><div class="hero-body"><h1>'+t("app")+'</h1><p class="meta">'+t("heroMeta")+'</p><p>'+t("heroSub")+'</p><div class="btnrow"><a class="btn" href="'+href+'">'+start+'</a><a class="btn alt" href="#map">'+t("mapBtn")+'</a></div></div></section>'}
/* ----- map: route image with pinch zoom ----- */
function lgIcon(k){
 const S1='<svg viewBox="0 0 22 22" aria-hidden="true">',E='</svg>',W='<svg viewBox="0 0 34 22" aria-hidden="true" style="width:34px">';
 switch(k){
  case"check":return S1+'<circle cx="11" cy="11" r="8" fill="#D93A2F"/>'+E;
  case"opt":return S1+'<circle cx="11" cy="11" r="7" fill="none" stroke="#2B63B8" stroke-width="2.4"/>'+E;
  case"walkr":return W+'<path d="M2 11h30" stroke="#16302F" stroke-width="3"/>'+E;
  case"rider":return W+'<path d="M2 11h30" stroke="#16302F" stroke-width="3" stroke-dasharray="7 4"/>'+E;
  case"optr":return W+'<path d="M2 11h30" stroke="#16302F" stroke-width="2.4" stroke-dasharray="1.5 3.5" stroke-linecap="round"/>'+E;
  default:{const m={fel:"sail",car:"carriage",walk:"walk",bus:"bus"}[k];return '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#2B3436" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="11" fill="#F3EEE2" stroke="#2B3436" stroke-width="1.2"/><g transform="translate(4.8 4.8) scale(.6)">'+ILL_P(m)+'</g></svg>'}}}
function ILL_P(n){const s=ic(n);return s.replace(/^<svg[^>]*>/,"").replace(/<\/svg>$/,"")}
function legend(){const L2=[["check",t("lgCheck")],["opt",t("lgOpt")],["walkr",t("lgWalkR")],["rider",t("lgRideR")],["optr",t("lgOptR")],["fel",t("lgFel")],["car",t("lgCar")],["walk",t("lgWalk")],["bus",t("lgBus")]];
 return '<div class="legend"><h3>'+t("legendTitle")+'</h3><div class="lg">'+L2.map(a=>'<span>'+lgIcon(a[0])+a[1]+'</span>').join("")+'</div></div>'}
function pzMarkup(full){return '<div class="pz" id="'+(full?"pzFull":"pz")+'" tabindex="0" role="group" aria-label="'+t("mapAlt")+'"><img src="img/route_map.jpg" alt="'+t("mapAlt")+'" draggable="false">'+
 '<div class="ctl"><button class="rb" data-pz="in" aria-label="'+t("zoomIn")+'">'+ic("plus")+'</button><button class="rb" data-pz="out" aria-label="'+t("zoomOut")+'">'+ic("minus")+'</button></div>'+
 (full?'':'<div class="ctl2"><button class="rb txt" data-act="full">'+ic("full")+t("fullScreen")+'</button></div><div class="hintbar">'+t("pinchHint")+'</div>')+'</div>'}
function panzoom(frame){
 const img=frame.querySelector("img"),st={s:1,px:0,py:0},ptrs=new Map();let bw=0,bh=0,last=null;
 const FX=0.46,FY=0.5; // the route sits in the left half of the artwork; zoom buttons centre on it
 function layout(){const fw=frame.clientWidth,fh=frame.clientHeight;if(!fw||!fh)return;const nw=img.naturalWidth||1448,nh=img.naturalHeight||1086,r=Math.min(fw/nw,fh/nh);bw=nw*r;bh=nh*r;img.style.width=bw+"px";img.style.height=bh+"px";img.style.insetInlineStart="auto";img.style.left="0";apply(true)}
 function clamp(){const fw=frame.clientWidth,fh=frame.clientHeight,sw=bw*st.s,sh=bh*st.s;
  st.px=sw<=fw?(fw-sw)/2:Math.min(0,Math.max(fw-sw,st.px));st.py=sh<=fh?(fh-sh)/2:Math.min(0,Math.max(fh-sh,st.py))}
 function apply(){clamp();img.style.transform="translate("+st.px+"px,"+st.py+"px) scale("+st.s+")"}
 function zoomAt(f,cx,cy){const ns=Math.max(1,Math.min(6,st.s*f)),k=ns/st.s;st.px=cx-(cx-st.px)*k;st.py=cy-(cy-st.py)*k;st.s=ns;apply()}
 function focus(){return[st.px+FX*bw*st.s,st.py+FY*bh*st.s]}
 frame.addEventListener("pointerdown",e=>{if(e.target.closest("button"))return;try{frame.setPointerCapture(e.pointerId)}catch(x){}ptrs.set(e.pointerId,{x:e.clientX,y:e.clientY});last=null;frame.style.cursor="grabbing"});
 frame.addEventListener("pointermove",e=>{if(!ptrs.has(e.pointerId))return;const p=ptrs.get(e.pointerId),rc=frame.getBoundingClientRect();
  if(ptrs.size===1){st.px+=e.clientX-p.x;st.py+=e.clientY-p.y;p.x=e.clientX;p.y=e.clientY;apply()}
  else if(ptrs.size===2){p.x=e.clientX;p.y=e.clientY;const a=[...ptrs.values()],d=Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y),mx=(a[0].x+a[1].x)/2-rc.left,my=(a[0].y+a[1].y)/2-rc.top;
   if(last&&last.d>0){st.px+=mx-last.mx;st.py+=my-last.my;zoomAt(d/last.d,mx,my)}last={d,mx,my}}});
 const up=e=>{ptrs.delete(e.pointerId);last=null;if(!ptrs.size)frame.style.cursor="grab"};
 frame.addEventListener("pointerup",up);frame.addEventListener("pointercancel",up);
 frame.addEventListener("wheel",e=>{e.preventDefault();const rc=frame.getBoundingClientRect();zoomAt(e.deltaY<0?1.25:0.8,e.clientX-rc.left,e.clientY-rc.top)},{passive:false});
 frame.addEventListener("dblclick",e=>{if(e.target.closest("button"))return;const rc=frame.getBoundingClientRect();zoomAt(2,e.clientX-rc.left,e.clientY-rc.top)});
 frame.addEventListener("keydown",e=>{if(e.key==="+"||e.key==="="){const f=focus();zoomAt(1.4,f[0],f[1])}else if(e.key==="-"){const f=focus();zoomAt(1/1.4,f[0],f[1])}});
 frame.addEventListener("click",e=>{const b=e.target.closest("[data-pz]");if(!b)return;const f=focus();zoomAt(b.getAttribute("data-pz")==="in"?1.5:1/1.5,f[0],f[1])});
 if(img.complete)layout();img.addEventListener("load",layout);window.addEventListener("resize",layout);setTimeout(layout,60);
 return{layout}}
function openFull(){if(fullEl)return;fullEl=document.createElement("div");fullEl.className="full";fullEl.setAttribute("role","dialog");fullEl.setAttribute("aria-modal","true");
 fullEl.innerHTML=pzMarkup(true)+'<button class="rb x" data-act="fullx" aria-label="'+t("closeFull")+'">'+ic("close")+'</button>';document.body.appendChild(fullEl);
 fullEl.addEventListener("click",e=>{if(e.target.closest("[data-act=fullx]"))closeFull()});panzoom(fullEl.querySelector(".pz"));fullEl.querySelector(".x").focus()}
function closeFull(){if(fullEl){fullEl.remove();fullEl=null}}
/* ----- map: live (Leaflet) ----- */
function destroyLive(){if(liveMap){try{liveMap.remove()}catch(e){}liveMap=null;liveLayer=null;meMarker=null}}
function pinCardHtml(){if(!selStop)return"";const n=nodeById(selStop);
 return '<div class="pincard d'+n.day+'c"><div class="hd"><span class="thumb">'+ILL.stopIcon(n.n)+'</span><div><b>'+n.n+' · '+esc(nm(n))+'</b><small>'+DAYS[n.day][S.lang]+(nextStopId()===n.n?' · '+t("nextTag"):'')+'</small></div></div><div class="btns"><a class="btn dark" href="#node-'+n.n+'">'+t("openStop")+'</a><a class="btn alt" target="_blank" rel="noopener" href="'+dirUrl(n.n)+'">'+ic("pin")+t("directions")+'</a></div></div>'}
function drawPins(){if(!liveMap||!window.L)return;if(liveLayer)liveLayer.remove();liveLayer=L.layerGroup().addTo(liveMap);const pts=[],nx=nextStopId();
 NODES.forEach(n=>{if(dayFilter&&n.day!==dayFilter)return;const p=pinLL(n.n);if(!p)return;pts.push(p);
  const m=L.marker(p,{icon:L.divIcon({className:"pinwrap",html:'<div class="pin'+(nx===n.n?' next':'')+(selStop===n.n?' sel':'')+'" style="--pc:'+DC[n.day]+'">'+n.n+'</div>',iconSize:[44,44],iconAnchor:[22,22]}),keyboard:true,title:n.n+" · "+nm(n),alt:nm(n)});
  m.on("click",()=>{selStop=n.n;const pc=document.getElementById("pincard");if(pc)pc.innerHTML=pinCardHtml();drawPins()});m.addTo(liveLayer)});
 if(pts.length>1)L.polyline(pts,{color:"#0A3F44",weight:3,opacity:.8,dashArray:"6 8"}).addTo(liveLayer)}
function fitPins(){const pts=NODES.filter(n=>!dayFilter||n.day===dayFilter).map(n=>pinLL(n.n)).filter(Boolean);if(pts.length&&liveMap)liveMap.fitBounds(pts,{paddingTopLeft:[40,40],paddingBottomRight:[40,70],maxZoom:16})}
function initLive(){const el=document.getElementById("lmap");if(!el)return;
 if(!window.L){el.innerHTML='<p class="note" style="padding:16px">'+t("liveFail")+'</p>';return}
 destroyLive();liveMap=L.map(el,{zoomControl:false}).setView([24.0889,32.8998],14);
 L.control.zoom({position:"bottomleft",zoomInTitle:t("zoomIn"),zoomOutTitle:t("zoomOut")}).addTo(liveMap);
 L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png",{maxZoom:19,attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'}).addTo(liveMap);
 drawPins();fitPins();setTimeout(()=>{if(liveMap){liveMap.invalidateSize();fitPins()}},120)}
function locate(){if(!navigator.geolocation){toast(t("locNo"));return}
 navigator.geolocation.getCurrentPosition(pos=>{if(!liveMap)return;const p=[pos.coords.latitude,pos.coords.longitude];if(meMarker)meMarker.remove();
  meMarker=L.marker(p,{icon:L.divIcon({className:"pinwrap",html:'<div class="me"></div>',iconSize:[44,44],iconAnchor:[22,22]}),interactive:false,keyboard:false}).addTo(liveMap);liveMap.setView(p,Math.max(liveMap.getZoom(),16))},()=>toast(t("locDenied")),{enableHighAccuracy:true,timeout:10000,maximumAge:30000})}
function mapPanel(){
 const tab=S.mapTab==="live"?"live":"route";
 let h='<div class="seg" role="tablist" aria-label="'+t("tabs")+'"><button role="tab" data-act="tab" data-t="route" aria-selected="'+(tab==="route")+'">'+t("tabRoute")+'</button><button role="tab" data-act="tab" data-t="live" aria-selected="'+(tab==="live")+'">'+t("tabLive")+'</button></div>';
 if(tab==="route")h+='<div class="mapwrap">'+pzMarkup(false)+legend()+'</div>';
 else h+=(desktop()?'':dayChips())+'<div class="mapwrap live"><div id="lmap" role="application" aria-label="'+t("tabLive")+'"></div><button class="rb txt locbtn" data-act="loc">'+ic("locate")+t("myLoc")+'</button><div id="pincard">'+pinCardHtml()+'</div></div>';
 return h}
function vMap(){
 const cur="map";
 if(desktop())return vDesk(cur);
 return topbar(cur)+'<main class="shell-main"><div class="stoptop"><h1 style="font-size:26px">'+t("mapTitle")+'</h1><span class="count">'+t("mapSub")+'</span></div>'+mapPanel()+'<h2 class="pad" style="font-size:20px;margin:18px 0 0">'+t("stopsList")+'</h2><div id="stoplist">'+stopList()+'</div></main>'+tabbar(cur)}
function vDesk(cur){
 const side=(cur==="home"?heroBlock():'')+progressCard()+dayChips()+'<div id="stoplist">'+stopList()+'</div>';
 return topbar(cur)+'<main class="desk"><div class="side">'+side+'</div><div class="mainpane"><div class="stoptop" style="padding-inline:0"><h1 style="font-size:24px">'+t("mapTitle")+'</h1><span class="count">'+t("mapSub")+'</span></div>'+mapPanel()+'</div></main>'}
/* ----- home ----- */
function vHome(){
 if(desktop())return vDesk("home");
 return topbar("home")+'<main>'+heroBlock()+'<div class="pad">'+howCard()+progressCard()+'</div><div id="stoplist">'+stopList()+'</div></main>'+tabbar("home")}
/* ----- stop ----- */
function audText(n,c){return c==="en"?n.brief_en:c==="ar"?(window.AUD.ar&&AUD.ar[n.n-1])||n.brief_ar:(window.AUD&&AUD[c]&&AUD[c][n.n-1])||""}
let speaking=false;
function audioCard(n){
 const cur=S.aud||S.lang;
 return '<div class="card audio" aria-label="'+t("audTitle")+'"><div class="arow"><h3>'+ic("sound")+t("audTitle")+'</h3><button class="btn alt" data-act="speak" data-n="'+n.n+'" aria-pressed="'+speaking+'">'+(speaking?ic("close")+t("audStop"):ic("sound")+t("audPlay"))+'</button></div>'+
 '<div class="alangs" role="group" aria-label="'+t("audLang")+'">'+AUDIO_LANGS.map(l=>'<button class="chipbtn sm" data-act="alang" data-c="'+l.c+'" lang="'+l.c+'" aria-pressed="'+(cur===l.c)+'">'+l.name+'</button>').join("")+'</div><p class="note" id="audMsg" aria-live="polite" style="margin:8px 0 0"></p></div>'}
let audEl=null;
function stopSpeech(){try{speechSynthesis.cancel()}catch(e){}if(audEl){try{audEl.pause()}catch(e){}audEl=null}speaking=false}
function playFile(n,c,fallback){
 const a=new Audio("audio/"+c+"/stop"+String(n.n).padStart(2,"0")+".mp3");audEl=a;let started=false;
 a.onplaying=()=>{started=true};
 a.onended=()=>{if(audEl===a){audEl=null;speaking=false;render()}};
 a.onerror=()=>{if(audEl===a){audEl=null;speaking=false;if(!started)fallback();else render()}};
 const pr=a.play();if(pr&&pr.catch)pr.catch(()=>{});
 speaking=true;render()}
function speak(n){
 if(speaking){stopSpeech();render();return}
 const c0=S.aud||S.lang;if(c0==="ar"||c0==="en"){playFile(n,c0,()=>speakTTS(n));return}
 speakTTS(n)}
function speakTTS(n){
 const c=S.aud||S.lang,L0=AUDIO_LANGS.find(l=>l.c===c),txt=audText(n,c),msg=document.getElementById("audMsg");
 if(!("speechSynthesis" in window)||!txt){if(msg)msg.textContent=t("audNo");return}
 if(speaking){stopSpeech();render();return}
 const vs=speechSynthesis.getVoices(),v=(c==="ar"&&vs.find(x=>/ar[-_]EG/i.test(x.lang)&&/male|shakir|شاكر/i.test(x.name)&&!/female/i.test(x.name)))||vs.find(x=>x.lang.replace("_","-").toLowerCase()===L0.tag.toLowerCase())||vs.find(x=>x.lang.toLowerCase().startsWith(c));
 if(vs.length&&!v){if(msg)msg.textContent=t("audNoVoice");return}
 const u=new SpeechSynthesisUtterance(txt);u.lang=v?v.lang:L0.tag;if(v)u.voice=v;u.rate=c==="ar"?.9:.95;if(c==="ar")u.pitch=.85;
 u.onend=u.onerror=()=>{if(speaking){speaking=false;render()}};
 speechSynthesis.cancel();speechSynthesis.speak(u);speaking=true;render()}
function vNode(id){
 const n=nodeById(id);if(!n)return vHome();const u=U(),done=isDone(id),nx=id<12?nodeById(id+1):null;if(u){u.last=id;save()}
 const hero=HAS_IMG.indexOf(id)>=0?'<img src="img/node'+id+'.jpg" alt="'+esc(t("stopPhoto",{x:nmShort(n)}))+'" loading="eager">':'<div class="ph d'+n.day+'c">'+ILL.stopIcon(id)+'</div>';
 let h=topbar("")+'<main class="col"><div class="stoptop"><a class="chipbtn" href="#home">'+ic("chev","back-ic")+t("allStops")+'</a><span class="count">'+t("stopOf",{x:id})+'</span></div>';
 h+='<div class="hero-img d'+n.day+'c" style="--dc:'+DC[n.day]+'">'+hero+'</div><div class="stopbody">';
 h+='<div class="chips"><span class="pill d'+n.day+'">'+DAYS[n.day][S.lang]+'</span><span class="pill mute">'+t("hours")+'</span>'+(S.team&&n.tag?'<span class="pill ok">'+esc(n.tag)+'</span>':'')+(S.team&&(n.toVerify||n.internal)?'<span class="pill mute">'+esc(n.internal||"to verify")+'</span>':'')+'</div>';
 h+='<h1>'+esc(nm(n))+'</h1><h2>'+t("history")+'</h2><p>'+esc(LT(n,"brief"))+'</p>'+audioCard(n)+'<h2>'+t("plan")+'</h2><p>'+esc(LT(n,"act"))+'</p>';
 h+='<div class="card tricard"><div class="row"><div class="doorill" role="img" aria-label="'+t("doorAlt")+'">'+ILL.door()+'</div><div><h3>'+t("findTri")+'</h3><p class="note" style="margin:0">'+t("triHint")+'</p></div></div>';
 h+='<div style="margin-top:14px">'+(done?'<p><span class="pill ok">'+ic("check","")+' '+t("photographed")+'</span></p><img class="thumbimg" alt="" src="'+u.tri[id].img+'"><button class="btn alt block" style="margin-top:10px" data-act="snap" data-kind="tri">'+ic("camera")+t("retake")+'</button>':
  '<button class="btn big block" data-act="snap" data-kind="tri">'+ic("camera")+t("snap")+'</button>'+(u?'':'<p class="note" style="text-align:center;margin:10px 0 0">'+t("snapFirst")+'</p>'))+'</div>';
 h+='<input type="file" id="triFile" accept="image/*"'+(effTest()?'':' capture="environment"')+' hidden><div id="triMsg" aria-live="polite"></div></div>';
 h+='<div class="card"><div style="display:flex;gap:12px;align-items:center;flex-wrap:wrap"><div style="flex:1;min-width:150px"><h3>'+t("dirTitle")+'</h3><p class="note" style="margin:0">'+t("dirNote")+'</p></div><a class="btn alt" target="_blank" rel="noopener" href="'+dirUrl(id)+'">'+ic("pin")+t("directions")+'</a></div></div>';
 h+='<div class="card"><h3>'+t("shopTitle")+'</h3><p class="note">'+t("shopText")+'</p><a class="btn alt sm" href="#wallet">'+ic("ticket")+t("toWallet")+'</a></div>';
 if(nx)h+='<a class="nextcard" href="#node-'+nx.n+'"><span class="thumb">'+ILL.stopIcon(nx.n)+'</span><span class="tx"><small>'+t("nextStop")+' · '+nx.n+'</small><b>'+esc(nm(nx))+'</b></span>'+ic("chev","mir")+'</a>';
 else h+='<a class="nextcard" href="#end"><span class="thumb">'+ic("star")+'</span><span class="tx"><small>'+t("lastStop")+'</small><b>'+t("finish")+'</b></span>'+ic("chev","mir")+'</a>';
 return h+'</div></main>'+tabbar("")}
/* ----- game ----- */
function vGame(){
 const n=triDone(),nx=nextStopId(),prize=t("prize");
 let h=topbar("game")+'<main class="col"><div class="stoptop"><h1 style="font-size:26px">'+t("gameTitle")+'</h1></div>';
 h+='<section class="gamehead">'+ring(n,CFG.total)+'<div><p style="margin:0;font-size:14px">'+t("prizeLabel")+'</p><h3>'+prize+'</h3><p>'+t("prizeSub")+'</p></div><span class="fel" aria-hidden="true">'+ILL.felucca()+'</span></section>';
 h+='<div class="tiles">'+NODES.map(x=>{const d=isDone(x.n),nn=nx===x.n;return '<a class="tile'+(d?' done':nn?' next':'')+'" href="#node-'+x.n+'" aria-label="'+x.n+' · '+esc(nmShort(x))+(d?', '+t("tileDone"):nn?', '+t("tileNext"):'')+'">'+ic("tri")+'<b>'+(d?'✓ ':'')+x.n+'</b></a>'}).join("")+'</div>';
 h+=nx?'<div class="pad"><a class="btn big block" href="#node-'+nx+'">'+t("gotoNext",{x:esc(nmShort(nodeById(nx)))})+'</a></div>':'<div class="pad"><p class="msg good">'+t("allDone")+'</p><a class="btn big block" href="#end">'+t("viewEnd")+'</a></div>';
 h+='<button class="rules" data-act="rules" aria-expanded="'+rulesOpen+'"><span>'+t("rulesTitle")+'</span>'+ic("chev",rulesOpen?"":"mir")+'</button>'+(rulesOpen?'<div class="rulesbody">'+t("rulesSoon")+'</div>':'');
 return h+'</main>'+tabbar("game")}
/* ----- wallet ----- */
function vWallet(){
 const u=U(),cur=curOf(),v=voucherFor(cur),min=cur==="EGP"?CFG.egpMin:CFG.usdMin,pct=Math.min(100,Math.round(v.total/min*100));
 let h=topbar("wallet")+'<main class="col"><div class="stoptop"><h1 style="font-size:26px">'+t("walletTitle")+'</h1></div>';
 if(!u)h+='<div class="pad"><div class="nat" role="radiogroup" aria-label="'+t("whoAmI")+'"><button role="radio" data-act="nat" data-v="egy" aria-checked="'+(natOf()==="egy")+'">'+t("natEgy")+'</button><button role="radio" data-act="nat" data-v="for" aria-checked="'+(natOf()==="for")+'">'+t("natFor")+'</button></div></div>';
 h+='<section class="ticket"><div class="hd"><h2>'+t("voucher10")+'</h2><span class="pill" style="background:#fff;color:#7A4A10">'+t("marketPill")+'</span></div>';
 h+='<div class="amt">'+(cur==="EGP"?num(v.total):"$"+num(v.total))+' <small>'+t("ofTarget",{x:money(min,cur)})+'</small></div><div class="bar" role="progressbar" aria-valuemin="0" aria-valuemax="100" aria-valuenow="'+pct+'"><i style="width:'+pct+'%"></i></div><div class="dash"></div>';
 if(v.ok)h+='<p style="margin:0"><b>'+t("unlocked")+'</b></p><div class="code" dir="ltr">'+code(cur)+'</div><p class="note" style="margin:4px 0 0">'+t("available")+': <b>'+money(v.left,cur)+'</b> · '+t("showShop")+'</p>'+(S.team&&v.left>0?'<button class="btn sm" style="margin-top:8px" data-act="redeem" data-c="'+cur+'">'+t("redeem")+'</button>':'');
 else h+='<p style="margin:0"><b>'+t("remaining",{x:money(v.need,cur)})+'</b></p>';
 h+='</section><div class="pad"><button class="btn dark big block" data-act="snap" data-kind="rec">'+ic("camera")+t("snapReceipt")+'</button><input type="file" id="bFile" accept="image/*" hidden><div id="rMsg" aria-live="polite"></div>';
 h+='<div class="card"><ol class="steps"><li><span class="n">1</span>'+t("w1")+'</li><li><span class="n">2</span>'+t("w2")+'</li><li><span class="n">3</span>'+t("w3",{x:money(min,cur)})+'</li></ol></div>';
 h+='<h2 style="font-size:20px;margin:16px 0 4px">'+t("receiptsTitle")+'</h2>';
 if(!u||!u.buys.length)h+='<p class="note">'+t("noReceipts")+'</p>';
 else h+=u.buys.slice().reverse().map(b=>{const n=nodeById(Number(b.node))||nodeById(12),pend=b.status==="pending";
  return '<div class="rrow"><span class="thumb d'+n.day+'c">'+ILL.stopIcon(n.n)+'</span><span class="tx"><b>'+esc(nmShort(n))+'</b>'+(pend?'<br><span class="pill mute">'+t("pending")+'</span>':'')+'</span><b>'+money(b.amount,b.cur)+'</b>'+(pend&&S.team?'<button class="btn sm" data-act="appr" data-no="'+esc(b.no)+'">'+t("approve")+'</button>':'')+'</div>'}).join("");
 return h+'</div></main>'+tabbar("wallet")}
function manualForm(first){const e=document.getElementById("rMsg");if(!e)return;
 e.innerHTML='<div class="card"><div class="msg bad">'+esc(first)+'</div><p class="note">'+t("rManual")+'</p><label class="field"><span>'+t("rShop")+'</span><select id="mNode">'+NODES.map(n=>'<option value="'+n.n+'"'+(n.n===(U()&&U().last||12)?' selected':'')+'>'+n.n+' · '+esc(nmShort(n))+'</option>').join("")+'</select></label><div style="display:flex;gap:8px"><label class="field" style="flex:2"><span>'+t("rAmt")+'</span><input id="mAmt" type="number" min="0" step="any" inputmode="decimal"></label><label class="field" style="flex:1"><span>'+t("rCur")+'</span><select id="mCur"><option'+(curOf()==="EGP"?' selected':'')+'>EGP</option><option'+(curOf()==="USD"?' selected':'')+'>USD</option></select></label></div><button class="btn block" data-act="msend">'+t("rSend")+'</button></div>'}
/* ----- account, end, qr ----- */
function vAccount(){
 const u=U();let h=topbar("account")+'<main class="col"><div class="stoptop"><h1 style="font-size:26px">'+t("account")+'</h1></div><div class="pad">';
 if(!u)h+='<div class="card"><p>'+t("accGuest")+'</p><button class="btn block" data-act="sheet" data-m="create">'+t("createProfile")+'</button><p style="text-align:center;margin:8px 0 0"><button class="link" data-act="sheet" data-m="signin">'+t("haveAcc")+'</button></p></div>';
 else{const v=voucherFor(curOf());
  h+='<div class="card"><h3>'+esc(u.name)+'</h3><p class="note" dir="ltr" style="text-align:start;margin:0">'+esc(S.cur)+'</p><p style="margin:6px 0 0">'+(u.nat==="egy"?t("natEgy"):t("natFor"))+'</p></div>';
  h+='<div class="sum" style="color:var(--ink)">'+[[triDone()+"/"+CFG.total,t("photosN")],[u.buys.length,t("receiptsN")],[v.ok?"✓":"–",t("voucherN")]].map(a=>'<div style="background:var(--card);border:1px solid var(--line)"><b>'+a[0]+'</b><span style="color:var(--muted)">'+a[1]+'</span></div>').join("")+'</div>';
  h+='<a class="stop" style="margin-bottom:8px" href="#wallet"><span class="thumb d1c">'+ic("ticket")+'</span><span class="tx"><b>'+t("wallet")+'</b></span>'+ic("chev","mir")+'</a><a class="stop" href="#game"><span class="thumb d3c">'+ic("tri")+'</span><span class="tx"><b>'+t("game")+'</b></span>'+ic("chev","mir")+'</a>';
  h+='<p style="margin-top:16px"><button class="btn alt block" data-act="signout">'+t("signout")+'</button></p>'}
 h+='<p class="note" style="margin-top:12px">'+t("dataNote")+'</p>';
 if(S.team)h+='<div class="card"><h3>'+t("teamTools")+'</h3><label class="chip-row" style="display:flex;gap:10px;align-items:center;min-height:44px"><input type="checkbox" id="tmode" '+(S.test?'checked':'')+'> <span>'+t("testMode")+'</span></label><p><a class="btn alt sm" href="#qr">'+t("qrPage")+'</a></p>'+(u?'<p><button class="btn alt sm" data-act="reset">'+t("resetData")+'</button></p>':'')+'<p><button class="btn alt sm" data-act="teamoff">'+t("teamExit")+'</button></p></div>';
 return h+'</div></main>'+tabbar("account")}
function vQR(){
 if(!S.team){location.hash="#home";return vHome()}
 const base=S.base||(location.href.split("#")[0]);
 return topbar("account")+'<main class="col"><div class="pad"><h2>'+t("qrTitle")+'</h2><p>'+t("qrDesc")+'</p><label class="field"><span>'+t("baseUrl")+'</span><input type="text" id="qBase" value="'+esc(base)+'" dir="ltr"></label></div><div class="qrgrid" id="qrg"></div></main>'+tabbar("account")}
function drawQR(){const g=document.getElementById("qrg");if(!g)return;const base=(document.getElementById("qBase")||{}).value||"";
 const mk=txt=>{try{const q=window.qrcode(0,"M");q.addData(txt);q.make();return q.createSvgTag({cellSize:3,margin:0,scalable:true})}catch(e){return"QR"}};
 g.innerHTML='<div class="qrcell" style="grid-column:1/3"><div class="qr" style="width:170px">'+mk(base)+'</div><div>'+t("openApp")+'</div></div>'+NODES.map(n=>'<div class="qrcell"><div class="qr" style="width:130px">'+mk(base+"#node-"+n.n)+'</div><div>'+n.n+' · '+esc(nm(n))+'</div></div>').join("")}
function vEnd(){
 const n=triDone(),left=12-n,cur=curOf(),v=voucherFor(cur),u=U(),rating=u?u.rating:S.rating;
 let h=topbar("")+'<main class="col"><section class="endhero"><div role="img" aria-label="'+t("endTitle")+'">'+ILL.philae()+ILL.frieze()+'</div><div class="b"><h1>'+t("endTitle")+'</h1><p>'+(left>0?t("endPartial",{x:stopsCount(left)}):t("endSub"))+'</p>';
 h+='<div class="sum"><div><b>'+n+'</b><span>'+t("sumPhotos")+'</span></div><div><b>'+n+'</b><span>'+t("sumChances")+'</span></div><div><b>'+(v.ok?"10%":"–")+'</b><span>'+(v.ok?t("sumVoucherOn"):t("sumVoucherOff"))+'</span></div></div>';
 if(v.ok)h+='<div class="vqr"><div class="q" id="vqr" role="img" aria-label="'+t("vqrTitle")+'"></div><div><h3>'+t("vqrTitle")+'</h3><p class="note" style="margin:0">'+t("vqrText")+'</p><b dir="ltr">'+code(cur)+'</b></div></div>';
 else h+='<div class="vqr"><div><h3>'+t("vqrTitle")+'</h3><p class="note" style="margin:0">'+t("vqrLocked",{x:money(v.min,cur)})+'</p></div></div>';
 h+='<div class="btnrow"><button class="btn" data-act="share">'+ic("share")+t("share")+'</button><button class="btn alt" data-act="rate" style="color:#fff;border-color:#fff">'+ic("star")+t("rate")+'</button></div>';
 if(rateOpen||rating)h+='<div class="stars" role="group" aria-label="'+t("rate")+'">'+[1,2,3,4,5].map(i=>'<button data-act="star" data-v="'+i+'" class="'+(rating>=i?'on':'')+'" aria-label="'+t("star",{x:i})+'">'+ic("star")+'</button>').join("")+'</div>'+(rating?'<p style="margin:0">'+t("rateThanks")+'</p>':'');
 return h+'</div></section></main>'+tabbar("")}
/* ----- sign-up sheet (only when a photo or receipt needs a name) ----- */
function sheetHtml(){if(!sheet)return"";const m=sheet.mode,rec=sheet.action==="rec";
 let h='<div class="sheetbg" data-act="sheetbg"><div class="sheet" role="dialog" aria-modal="true" aria-labelledby="shT"><div class="grab"></div>';
 if(m==="create"){
  h+='<h2 id="shT">'+(sheet.action?ic("tri"):'')+t("sheetTitle")+'</h2><p class="note">'+t("sheetText")+'</p>';
  if(sheet.err)h+='<div class="msg bad" role="alert">'+esc(sheet.err)+'</div>';
  h+='<label class="field"><span>'+t("name")+'</span><input id="shName" autocomplete="name" placeholder="'+t("namePh")+'" value="'+esc(sheet.name||"")+'"></label><label class="field"><span>'+t("email")+'</span><input id="shEmail" type="email" autocomplete="email" dir="ltr" placeholder="name@example.com" value="'+esc(sheet.email||"")+'"></label>';
  h+='<div class="nat" role="radiogroup" aria-label="'+t("whoAmI")+'"><button role="radio" data-act="shnat" data-v="egy" aria-checked="'+(sheet.nat==="egy")+'">'+t("natEgy")+'</button><button role="radio" data-act="shnat" data-v="for" aria-checked="'+(sheet.nat==="for")+'">'+t("natFor")+'</button></div>';
  h+='<button class="btn big block" data-act="shgo">'+(sheet.action==="tri"?t("goCam"):rec?t("goRec"):t("goOnly"))+'</button><p style="text-align:center;margin:8px 0 0"><button class="link" data-act="shclose">'+t("notNow")+'</button></p><p style="text-align:center;margin:0"><button class="link" data-act="shmode" data-m="signin">'+t("haveAcc")+'</button></p>'}
 else{h+='<h2 id="shT">'+t("signinTitle")+'</h2>';if(sheet.err)h+='<div class="msg bad" role="alert">'+esc(sheet.err)+'</div>';
  h+='<label class="field"><span>'+t("email")+'</span><input id="shEmail" type="email" autocomplete="email" dir="ltr" value="'+esc(sheet.email||"")+'"></label><label class="field"><span>'+t("pw")+'</span><input id="shPw" type="password" autocomplete="current-password" dir="ltr"></label><button class="btn big block" data-act="shsign">'+t("signinGo")+'</button><p style="text-align:center;margin:8px 0 0"><button class="link" data-act="shmode" data-m="create">'+t("newAcc")+'</button></p><p style="text-align:center;margin:0"><button class="link" data-act="shclose">'+t("close")+'</button></p>'}
 return h+'</div></div>'}
function openSheet(mode,action){sheet={mode:mode||"create",action:action||null,name:"",email:"",nat:S.nat||"egy",err:null};render();focusSheet()}
function focusSheet(){setTimeout(()=>{const e=document.getElementById(sheet&&sheet.mode==="signin"?"shEmail":"shName");if(e)e.focus()},60)}
function afterAuth(action){sheet=null;save();render();setTimeout(()=>{const id=action==="tri"?"triFile":action==="rec"?"bFile":null,e=id&&document.getElementById(id);if(e)e.click()},0)}
function readSheet(){const a=document.getElementById("shName"),b=document.getElementById("shEmail");if(a)sheet.name=a.value;if(b)sheet.email=b.value}
function sheetGo(){readSheet();const name=sheet.name.trim(),em=sheet.email.trim().toLowerCase();
 if(!name){sheet.err=t("errName");return render(),focusSheet()}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){sheet.err=t("errEmail");return render(),focusSheet()}
 const ex=S.users[em];if(ex&&ex.pw){sheet.mode="signin";sheet.err=t("errHasPw");return render(),focusSheet()}
 if(!ex)S.users[em]={name,nat:sheet.nat,pw:"",verified:true,tri:{},hashes:{},buys:[],redeemed:{EGP:0,USD:0},last:12};
 S.cur=em;S.nat=S.users[em].nat;afterAuth(sheet.action)}
function sheetSign(){readSheet();const em=sheet.email.trim().toLowerCase(),pw=(document.getElementById("shPw")||{}).value||"",u=S.users[em];
 if(!u){sheet.err=t("errNoAcc");return render(),focusSheet()}
 const ok=()=>{S.cur=em;S.nat=u.nat;afterAuth(sheet.action)};
 if(!u.pw)return ok();
 hashPw(pw).then(h=>{if(h!==u.pw){sheet.err=t("errBadPw");render();focusSheet();return}ok()})}
/* ----- events ----- */
function msg(id,cls,txt){const e=document.getElementById(id);if(e)e.innerHTML='<div class="msg '+cls+'">'+esc(txt)+'</div>'}
function route(){return((location.hash||"#home").slice(1)||"home")}
root.addEventListener("click",e=>{
 const el=e.target.closest("[data-act]");if(!el)return;const a=el.getAttribute("data-act");
 if(a==="sheetbg"){if(e.target===el){sheet=null;render()}return}
 switch(a){
  case"back":if(navCount>0)history.back();else location.hash="#home";break;
  case"speak":speak(nodeById(+e.target.closest("[data-n]").dataset.n));break;
  case"alang":stopSpeech();S.aud=e.target.closest("[data-c]").dataset.c;save();render();break;
  case"lang":S.lang=S.lang==="ar"?"en":"ar";save();render();break;
  case"teamoff":S.team=false;save();location.hash="#home";render();break;
  case"day":dayFilter=Number(el.getAttribute("data-d"));selStop=null;refreshFilter();break;
  case"tab":S.mapTab=el.getAttribute("data-t");save();render();break;
  case"full":openFull();break;
  case"loc":locate();break;
  case"rules":rulesOpen=!rulesOpen;render();break;
  case"nat":S.nat=el.getAttribute("data-v");save();render();break;
  case"signout":S.cur=null;save();location.hash="#home";render();break;
  case"reset":{const u=U();if(u){u.tri={};u.hashes={};u.buys=[];u.redeemed={EGP:0,USD:0};save();render()}break}
  case"redeem":{const c=el.getAttribute("data-c");U().redeemed[c]=voucherFor(c).value;save();render();break}
  case"appr":{const no=el.getAttribute("data-no");U().buys.forEach(x=>{if(x.no===no)x.status="ok"});save();render();break}
  case"sheet":openSheet(el.getAttribute("data-m"),null);break;
  case"snap":{const kind=el.getAttribute("data-kind")==="rec"?"rec":"tri";if(!U()){openSheet("create",kind);break}const f=document.getElementById(kind==="tri"?"triFile":"bFile");if(f)f.click();break}
  case"shnat":readSheet();sheet.nat=el.getAttribute("data-v");render();focusSheet();break;
  case"shgo":sheetGo();break;
  case"shsign":sheetSign();break;
  case"shmode":readSheet();sheet.mode=el.getAttribute("data-m");sheet.err=null;render();focusSheet();break;
  case"shclose":sheet=null;render();break;
  case"msend":{const amt=Number(document.getElementById("mAmt").value);if(!(amt>0)){toast(t("rNeedAmt"));break}
   U().buys.push({no:"M-"+Date.now().toString(36),node:document.getElementById("mNode").value,amount:amt,cur:document.getElementById("mCur").value,img:pendingImg,status:"pending",ts:Date.now()});pendingImg=null;save();render();break}
  case"share":{const url=location.href.split("#")[0],text=t("shareText");
   if(navigator.share)navigator.share({title:t("app"),text,url}).catch(()=>{});
   else if(navigator.clipboard)navigator.clipboard.writeText(url).then(()=>toast(t("copied")),()=>{});break}
  case"rate":rateOpen=!rateOpen;render();break;
  case"star":{const v=Number(el.getAttribute("data-v"));if(U())U().rating=v;else S.rating=v;save();render();break}
 }});
root.addEventListener("input",e=>{if(e.target.id==="qBase"){S.base=e.target.value;save();drawQR()}else if(sheet&&(e.target.id==="shName"||e.target.id==="shEmail"))readSheet()});
root.addEventListener("keydown",e=>{if(e.key==="Enter"&&sheet&&e.target.tagName==="INPUT"){e.preventDefault();sheet.mode==="signin"?sheetSign():sheetGo()}});
document.addEventListener("keydown",e=>{if(e.key==="Escape"){if(fullEl)closeFull();else if(sheet){sheet=null;render()}}});
root.addEventListener("change",e=>{
 const el=e.target;
 if(el.id==="tmode"){S.test=el.checked;save();render();return}
 if(el.id==="triFile"){if(!el.files[0])return;const id=Number(route().split("-")[1]);msg("triMsg","good",t("checking"));const fl=el.files[0];
  if(!effTest()&&Date.now()-(fl.lastModified||0)>120000){msg("triMsg","bad",t("triOld"));el.value="";return}
  loadImg(fl).then(o=>{const res=window.CHK.detectTriangle(o.im);
   if(!res.ok){msg("triMsg","bad",t("triNo"));URL.revokeObjectURL(o.url);return}
   const hh=window.CHK.aHash(o.im),u=U();let dup=null;Object.keys(u.hashes||{}).forEach(k=>{if(Number(k)!==id&&window.CHK.ham(u.hashes[k],hh)<=6)dup=k});
   if(dup){msg("triMsg","bad",t("triDup",{x:dup}));URL.revokeObjectURL(o.url);return}
   u.tri[id]={img:shrink(o.im,800),ts:Date.now()};u.hashes=u.hashes||{};u.hashes[id]=hh;save();URL.revokeObjectURL(o.url);render();toast("✓ "+t("triOk"))
  }).catch(()=>msg("triMsg","bad",t("triNo")));return}
 if(el.id==="bFile"){if(!el.files[0])return;msg("rMsg","good",t("checking"));
  loadImg(el.files[0]).then(o=>window.CHK.readQR(o.im).then(q=>{
   if(!q.text){pendingImg=shrink(o.im,500);URL.revokeObjectURL(o.url);manualForm(q.lib===false?t("rNoLib"):t("rNoQR"));return}
   const p=window.CHK.parseReceipt(q.text);
   if(!p.ok){msg("rMsg","bad",p.reason==="signature"?t("rSig"):p.reason==="format"?t("rFormat"):t("rBad"));URL.revokeObjectURL(o.url);return}
   const u=U();if(u.buys.some(b=>b.no===p.no)){msg("rMsg","bad",t("rDup"));URL.revokeObjectURL(o.url);return}
   u.buys.push({no:p.no,node:p.node,amount:p.amount,cur:p.cur,date:p.date,img:shrink(o.im,500),ts:Date.now()});save();URL.revokeObjectURL(o.url);render();toast("✓ "+t("rOk")+": "+money(p.amount,p.cur))})).catch(()=>msg("rMsg","bad",t("rNoQR")))}
});
function refreshFilter(){
 const sl=document.getElementById("stoplist");if(sl)sl.innerHTML=stopList();
 document.querySelectorAll(".dayf button").forEach(b=>b.setAttribute("aria-pressed",String(Number(b.getAttribute("data-d"))===dayFilter)));
 const pc=document.getElementById("pincard");if(pc)pc.innerHTML=pinCardHtml();drawPins();fitPins()}
function render(){
 const r=route();closeFull();destroyLive();
 document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";document.title=t("app");
 let html;
 if(r==="qr")html=vQR();
 else if(/^node-\d+$/.test(r)){const n=Number(r.split("-")[1]);html=n>=1&&n<=12?vNode(n):vHome()}
 else if(r==="account")html=vAccount();else if(r==="map")html=vMap();else if(r==="game")html=vGame();else if(r==="wallet")html=vWallet();else if(r==="end")html=vEnd();else html=vHome();
 const sc=window.scrollY;root.innerHTML='<div class="shell">'+html+'</div>'+sheetHtml();
 const pz=document.getElementById("pz");if(pz)panzoom(pz);
 if(document.getElementById("lmap"))initLive();
 if(document.getElementById("qrg"))drawQR();
 const vq=document.getElementById("vqr");if(vq){try{const q=window.qrcode(0,"M");q.addData("ASWVC|v1|"+code(curOf())+"|"+curOf()+"|"+voucherFor(curOf()).left);q.make();vq.innerHTML=q.createSvgTag({cellSize:3,margin:0,scalable:true})}catch(e){}}
 if(sheet)focusSheet();else if(sc)window.scrollTo(0,sc)}
let navCount=0;window.addEventListener("hashchange",()=>{navCount++;stopSpeech();selStop=null;render();window.scrollTo(0,0)});
mq.addEventListener?mq.addEventListener("change",()=>render()):mq.addListener(()=>render());
render();
})();
