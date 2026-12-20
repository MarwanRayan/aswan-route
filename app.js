(function(){
"use strict";
var NODES=window.NODES,DAYS=window.DAYS,KEY="aswan-route-v2";
var CFG={egpMin:1500,usdMin:50,rate:0.10,total:12};
var COL={1:"#1f6f78",2:"#e8963c",3:"#e4604f"};
/* Stop positions. ENU metres (x east, y north) from origin 24.0780N 32.8920E, taken from the traced context model.
   ll = lat/lon from public sources, no imagery under them. Everything here is "to verify" on site. */
var ENU={4:[-299.8,639.9],5:[-150,552],6:[-10,505],7:[-283.5,159.7],8:[-299,-156.5],9:[-19.2,14],10:[351,-122]};
var LL={1:[24.0998,32.9025],11:[24.08974,32.89927]};
var MAP={x0:-480,x1:410,y0:-300,y1:790};
var SEARCH={2:"Durrat Al Nile Park Aswan Egypt",3:"Nile Corniche Aswan Egypt",12:"Aswan Souq Sayeda Nafisa Street Aswan Egypt"};
function gmaps(n){var p=ll(n),nmx=nodeById(n).en.split(" / ")[0];
 return{g:"https://www.google.com/maps/search/?api=1&query="+(p?p[0].toFixed(6)+","+p[1].toFixed(6):encodeURIComponent(SEARCH[n]||nmx+" Aswan Egypt")),
        a:"https://maps.apple.com/?q="+encodeURIComponent(nmx)+(p?"&ll="+p[0].toFixed(6)+","+p[1].toFixed(6):"&near=24.0889,32.8998"),exact:!!p}}
function ll(n){if(ENU[n])return[24.0780+ENU[n][1]/110758,32.8920+ENU[n][0]/101746];return LL[n]||null}
var T={
en:{app:"Aswan Heritage Route",lang:"العربية",home:"Home",map:"Map",game:"Game",wallet:"Wallet",qr:"QR",
 title:"Aswan Heritage Route",sub:"A living-heritage journey: 12 stops over 3 days.",
 intro:"No paper brochure needed. Scan the QR code at the station or on a poster to open this app, then follow the route from stop to stop.",
 goMap:"Go to Map",goMapNote:"Opens Google Maps (or Apple Maps on iPhone) at this stop. Position to be verified on site.",goMapSearch:"Opens Google Maps with a search for this place. The exact point still needs to be confirmed.",vTitle:"Verify your email",vText:"We sent a 6-digit code to",vCode:"Verification code",vGo:"Activate my account",vResend:"Send a new code",vCancel:"Use another email",vBad:"Wrong code. Try again.",vExp:"This code expired. Send a new code.",vMany:"Too many wrong attempts. Send a new code.",vWait:"Please wait a moment before asking for another code.",vDemo:"Demo only: this prototype cannot send real email, so the code is shown here. The real app will send it to the inbox and show nothing here.",vNeed:"Your account is not active yet. Enter the code sent to your email.",back:"Back",account:"Account",team:"for the team",create:"Create account",signin:"Sign in",signout:"Sign out",name:"Full name",email:"Email",nat:"I am",egy:"Egyptian",forg:"Foreign visitor",pw:"Password (6+ characters)",
 needAcc:"Create a free account first. Your photos and receipts are saved to your name, so the draw and the vouchers know who you are.",
 errName:"Please enter your name.",errEmail:"Please enter a valid email.",errPw:"Password must be at least 6 characters.",errExists:"An account with this email already exists. Sign in instead.",errNoAcc:"No account with this email.",errBadPw:"Wrong password.",
 hello:"Hello",start:"Start the route",openmap:"Open the map",tri:"Red triangles",receipts:"Receipts",voucher:"Voucher",
 stop:"Stop",brief:"A short history",act:"What is planned here",
 findtri:"Find the red triangle",tridesc:"At each stop a hollow red triangle (an outline, apex up) is placed in the pattern, for example above a door. Take the photo here with your camera. Gallery uploads are not accepted, so only people who visited the stop can count it. Only a photo that shows the triangle is counted.",
 up:"Take a photo",counted:"Verified and counted",notyet:"Not yet uploaded",replace:"Retake photo",checking:"Checking the photo…",
 triOk:"Red triangle found. This stop is counted.",triNo:"No hollow red triangle found in this photo, so it was not counted. Take the photo closer, in good light, with the whole triangle in view.",
 triOld:"Please take the photo now with the camera. Photos from the gallery are not accepted.",testMode:"Test mode: allow gallery photos (switch off for real use)",
 triDup:"This photo is too similar to the one already used for stop ",
 prev:"Previous stop",next:"Next stop",buy:"Bought something local?",buydesc:"Upload the shop's computerized receipt in the Wallet to earn a market voucher.",toverify:"Details to verify",
 gameTitle:"Heritage Game",gameDesc:"Photograph the red triangle at every stop. The more stops you upload, the more entries you have in the draw for a free cruise trip to Philae Temple.",
 prize:"Prize: a cruise trip to Philae Temple",entries:"Your entries",of:"of",rulesNote:"Draw rules and who finally checks the photos still need to be defined by the team.",
 walletTitle:"Wallet",walletDesc:"Bought a souvenir, food or a handmade product? Upload the shop's computerized receipt. The amount is read from the receipt's QR code, you cannot type it. At 1,500 EGP or more, or 50 USD or more, you get a 10% voucher for the market (stop 12).",
 rule:"Your rule",ruleEgy:"Egyptian visitors: 1,500 EGP or more.",ruleFor:"Foreign visitors: 50 USD or more.",
 receiptPhoto:"Receipt photo",addReceipt:"Add receipt photo",
 rNoQR:"No receipt QR code found. Only computerized receipts that carry the route QR code are accepted.",rNoLib:"The QR reader could not load. Check the internet connection and try again.",
 rFormat:"This QR code is not an Aswan Heritage Route receipt.",rSig:"This receipt could not be verified.",rBad:"The receipt data is incomplete.",rDup:"This receipt was already added.",
 rOk:"Receipt verified",rManual:"Could not read a receipt QR code. You can send the photo for staff review instead. It counts once the market staff approve it.",rAmt:"Amount on the receipt",rCur:"Currency",rShop:"Where did you buy?",rSend:"Send for staff review",pending:"Pending staff review",approve:"Approve (market staff, demo)",rNeedAmt:"Enter the amount shown on the receipt.",amount:"Amount",shop:"Stop",
 totalSpent:"Total spent",needMore:"more to reach the voucher",voucherReady:"Your 10% voucher",redeemAt:"Redeem it at the market, stop 12 (El Sayeda Nafisa Street / Aswan Market).",
 redeem:"Redeem (market staff)",redeemed:"Redeemed",avail:"Available",noBuys:"No receipts yet.",demo:"Prototype: data is saved on this phone only.",reset:"Reset my demo data",
 qrTitle:"QR codes",qrDesc:"One code opens the app. Each stop has its own code that opens its page. Print them for the brochure and the stops.",baseUrl:"App address used in the codes",openApp:"Open the app",
 mapH:"The Route",mapSub:"A 12-Node Heritage Journey",mapStops:"Your Route",mapWin:"Complete the Route & Win!",mapTitle:"Route map",mapNote:"The Program Map from the project presentation. Use + to zoom and scroll to move.",northTitle:"Stops north of this imagery",northNote:"Needs a map of the northern stretch. Coordinates come from public sources, to verify.",noLoc:"Location to be confirmed",
 legend1:"Day 1",legend2:"Day 2",legend3:"Day 3",storageFull:"Could not save: storage is full.",loc:"Location (to verify)"},
ar:{app:"مسار تراث أسوان",lang:"English",home:"الرئيسية",map:"الخريطة",game:"اللعبة",wallet:"المحفظة",qr:"QR",
 title:"مسار تراث أسوان",sub:"رحلة في التراث الحي: 12 محطة على 3 أيام.",
 intro:"لا حاجة لبروشور ورقي. امسح رمز QR في المحطة أو على الملصق لفتح التطبيق، ثم اتبع المسار من محطة إلى أخرى.",
 goMap:"اذهب إلى الخريطة",goMapNote:"يفتح خرائط جوجل (أو خرائط آبل على الآيفون) عند هذه المحطة. الموضع يحتاج تحققًا ميدانيًا.",goMapSearch:"يفتح خرائط جوجل ببحث عن هذا المكان. النقطة الدقيقة ما زالت تحتاج تأكيدًا.",vTitle:"تأكيد البريد الإلكتروني",vText:"أرسلنا رمزًا من 6 أرقام إلى",vCode:"رمز التحقق",vGo:"فعّل حسابي",vResend:"أرسل رمزًا جديدًا",vCancel:"استخدم بريدًا آخر",vBad:"الرمز غير صحيح. حاول مرة أخرى.",vExp:"انتهت صلاحية الرمز. أرسل رمزًا جديدًا.",vMany:"محاولات خاطئة كثيرة. أرسل رمزًا جديدًا.",vWait:"انتظر قليلًا قبل طلب رمز آخر.",vDemo:"للتجربة فقط: هذه النسخة لا ترسل بريدًا حقيقيًا لذا يظهر الرمز هنا. التطبيق الفعلي سيرسله إلى صندوق البريد ولن يظهر هنا.",vNeed:"حسابك غير مفعّل بعد. أدخل الرمز المرسل إلى بريدك.",back:"رجوع",account:"حسابي",team:"للفريق",create:"إنشاء حساب",signin:"تسجيل الدخول",signout:"تسجيل الخروج",name:"الاسم الكامل",email:"البريد الإلكتروني",nat:"أنا",egy:"مصري",forg:"زائر أجنبي",pw:"كلمة المرور (6 أحرف أو أكثر)",
 needAcc:"أنشئ حسابًا مجانيًا أولًا. تُحفظ صورك وإيصالاتك باسمك ليعرف السحب والقسائم من أنت.",
 errName:"من فضلك أدخل اسمك.",errEmail:"من فضلك أدخل بريدًا صحيحًا.",errPw:"كلمة المرور 6 أحرف على الأقل.",errExists:"يوجد حساب بهذا البريد. سجّل الدخول.",errNoAcc:"لا يوجد حساب بهذا البريد.",errBadPw:"كلمة المرور غير صحيحة.",
 hello:"مرحبًا",start:"ابدأ المسار",openmap:"افتح الخريطة",tri:"المثلثات الحمراء",receipts:"الإيصالات",voucher:"القسيمة",
 stop:"المحطة",brief:"نبذة تاريخية",act:"ما هو مخطط هنا",
 findtri:"ابحث عن المثلث الأحمر",tridesc:"في كل محطة يوجد مثلث أحمر مفرّغ (خطوط فقط، رأسه لأعلى) ضمن النقش، مثلًا فوق الباب. صوّره هنا بكاميرا الهاتف. لا تُقبل الصور من المعرض، فيحتسب المحطة من زارها فقط. لا تُحتسب إلا الصورة التي يظهر فيها المثلث.",
 up:"التقط صورة",counted:"تم التحقق والاحتساب",notyet:"لم تُرفع صورة بعد",replace:"أعد التقاط الصورة",checking:"جارٍ فحص الصورة…",
 triOk:"تم العثور على المثلث الأحمر. احتُسبت هذه المحطة.",triNo:"لم يظهر مثلث أحمر مفرّغ في هذه الصورة فلم تُحتسب. صوّر من مسافة أقرب وفي إضاءة جيدة مع ظهور المثلث كاملًا.",
 triOld:"من فضلك التقط الصورة الآن بالكاميرا. لا تُقبل الصور من المعرض.",testMode:"وضع التجربة: السماح بصور المعرض (أوقفه للاستخدام الفعلي)",
 triDup:"هذه الصورة شديدة الشبه بالصورة المستخدمة للمحطة ",
 prev:"المحطة السابقة",next:"المحطة التالية",buy:"اشتريت شيئًا محليًا؟",buydesc:"ارفع الإيصال المطبوع من المحل في المحفظة لتحصل على قسيمة للسوق.",toverify:"تفاصيل قيد التحقق",
 gameTitle:"لعبة التراث",gameDesc:"صوّر المثلث الأحمر في كل محطة. كلما رفعت صور محطات أكثر زادت فرصك في السحب على رحلة نيلية مجانية إلى معبد فيلة.",
 prize:"الجائزة: رحلة نيلية إلى معبد فيلة",entries:"فرصك",of:"من",rulesNote:"قواعد السحب ومن يراجع الصور نهائيًا لم تُحدَّد بعد من الفريق.",
 walletTitle:"المحفظة",walletDesc:"اشتريت تذكارًا أو طعامًا أو منتجًا يدويًا؟ ارفع الإيصال المطبوع من المحل. يُقرأ المبلغ من رمز QR في الإيصال ولا يمكنك كتابته. عند 1500 جنيه أو أكثر، أو 50 دولارًا أو أكثر، تحصل على قسيمة بخصم 10% للسوق (المحطة 12).",
 rule:"قاعدتك",ruleEgy:"الزوار المصريون: 1500 جنيه أو أكثر.",ruleFor:"الزوار الأجانب: 50 دولارًا أو أكثر.",
 receiptPhoto:"صورة الإيصال",addReceipt:"أضف صورة الإيصال",
 rNoQR:"لم يُعثر على رمز QR في الإيصال. تُقبل فقط الإيصالات المطبوعة التي تحمل رمز المسار.",rNoLib:"تعذّر تحميل قارئ QR. تحقق من الإنترنت وحاول مرة أخرى.",
 rFormat:"هذا الرمز ليس إيصال مسار تراث أسوان.",rSig:"تعذّر التحقق من هذا الإيصال.",rBad:"بيانات الإيصال غير مكتملة.",rDup:"تمت إضافة هذا الإيصال من قبل.",
 rOk:"تم التحقق من الإيصال",rManual:"تعذّرت قراءة رمز QR في الإيصال. يمكنك إرسال الصورة لمراجعة الموظف. تُحتسب بعد موافقة موظف السوق.",rAmt:"المبلغ في الإيصال",rCur:"العملة",rShop:"من أين اشتريت؟",rSend:"أرسل للمراجعة",pending:"بانتظار مراجعة الموظف",approve:"موافقة (موظف السوق، تجريبي)",rNeedAmt:"أدخل المبلغ الظاهر في الإيصال.",amount:"المبلغ",shop:"المحطة",
 totalSpent:"إجمالي الإنفاق",needMore:"متبقٍ للوصول إلى القسيمة",voucherReady:"قسيمتك بقيمة 10%",redeemAt:"استبدلها في السوق، المحطة 12 (شارع السيدة نفيسة / سوق أسوان).",
 redeem:"استبدال (موظف السوق)",redeemed:"تم الاستبدال",avail:"المتاح",noBuys:"لا توجد إيصالات بعد.",demo:"نسخة تجريبية: البيانات محفوظة على هذا الهاتف فقط.",reset:"مسح بياناتي التجريبية",
 qrTitle:"رموز QR",qrDesc:"رمز واحد يفتح التطبيق، ولكل محطة رمزها الذي يفتح صفحتها. اطبعها للبروشور وللمحطات.",baseUrl:"عنوان التطبيق المستخدم في الرموز",openApp:"افتح التطبيق",
 mapH:"المسار",mapSub:"رحلة تراثية من 12 محطة",mapStops:"مسارك",mapWin:"أكمل المسار واربح!",mapTitle:"خريطة المسار",mapNote:"خريطة البرنامج من عرض المشروع. استخدم + للتكبير ومرّر للتحرك.",northTitle:"محطات شمال هذه الصورة",northNote:"تحتاج خريطة للامتداد الشمالي. الإحداثيات من مصادر عامة وتحتاج تحققًا.",noLoc:"الموقع قيد التأكيد",
 legend1:"اليوم 1",legend2:"اليوم 2",legend3:"اليوم 3",storageFull:"تعذّر الحفظ: المساحة ممتلئة.",loc:"الموقع (للتحقق)"}
};
function blank(){return{lang:"en",users:{},cur:null,next:null}}
var S=load(),mapZoom=1,flash=null,pendingImg=null;
if(S.test===undefined)S.test=true;
function load(){try{return Object.assign(blank(),JSON.parse(localStorage.getItem(KEY)||"{}"))}catch(e){return blank()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){toast(t("storageFull"))}}
function U(){return S.cur?S.users[S.cur]:null}
function t(k){return (T[S.lang]||T.en)[k]||T.en[k]||k}
function L(o,k){return o[k+"_"+S.lang]||o[k+"_en"]||""}
function nm(n){return S.lang==="ar"?n.ar:n.en}
function esc(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})}
var root=document.getElementById("root");
function toast(m){var d=document.createElement("div");d.className="toast";d.textContent=m;document.body.appendChild(d);setTimeout(function(){d.remove()},2400)}
function nodeById(n){return NODES[n-1]}
function triCount(){return Object.keys(U().tri).length}
function pattern(n){
 var cols=["#1f6f78","#e8963c","#f2c14e","#e4604f","#8ed1c3"],g="",i,j,s=40;
 for(i=0;i<9;i++)for(j=0;j<4;j++){var c=cols[(i*3+j*2+n)%5],x=i*s,y=j*s,up=((i+j+n)%2===0);
  g+='<polygon points="'+(up?x+","+(y+s)+" "+(x+s/2)+","+y+" "+(x+s)+","+(y+s):x+","+y+" "+(x+s)+","+y+" "+(x+s/2)+","+(y+s))+'" fill="'+c+'" opacity=".55"/>'}
 return '<svg viewBox="0 0 360 160" preserveAspectRatio="xMidYMid slice" aria-hidden="true">'+g+'</svg>'}
function triIcon(on){return '<svg class="tri" viewBox="0 0 44 44" aria-hidden="true"><polygon points="22,5 40,38 4,38" fill="'+(on?"#e4604f":"none")+'" stroke="#e4604f" stroke-width="3" stroke-linejoin="round"/></svg>'}
// ----- money -----
function totals(){var o={EGP:0,USD:0};U().buys.forEach(function(b){if(b.status!=="pending")o[b.cur]=(o[b.cur]||0)+Number(b.amount)});return o}
function voucherFor(cur){var tot=totals()[cur]||0,min=cur==="EGP"?CFG.egpMin:CFG.usdMin;
 var ok=tot>=min,val=ok?Math.round(tot*CFG.rate*100)/100:0,left=Math.max(0,val-(U().redeemed[cur]||0));
 return{total:tot,min:min,ok:ok,value:val,left:left,need:Math.max(0,min-tot)}}
function code(cur){var s=S.cur+cur+U().buys.length;U().buys.forEach(function(b){s+=b.no});return"ASW-"+window.CHK.fnv(s).toUpperCase().slice(0,6)}
function fmt(v,cur){return (cur==="EGP"?v.toLocaleString("en-US")+" EGP":"$"+v.toLocaleString("en-US"))}
// ----- images -----
function loadImg(file){return new Promise(function(res,rej){var u=URL.createObjectURL(file),im=new Image();im.onload=function(){res({im:im,url:u})};im.onerror=function(){URL.revokeObjectURL(u);rej()};im.src=u})}
function shrink(im,max){return window.CHK.toCanvas(im,max).toDataURL("image/jpeg",0.7)}
function hashPw(p){var enc=new TextEncoder().encode("aswan-route|"+p);
 if(window.crypto&&crypto.subtle)return crypto.subtle.digest("SHA-256",enc).then(function(b){return Array.prototype.map.call(new Uint8Array(b),function(x){return("0"+x.toString(16)).slice(-2)}).join("")});
 return Promise.resolve("f"+window.CHK.fnv("aswan-route|"+p))}
// ----- views -----
function head(){var r=(location.hash||"#home").slice(1)||"home",back=(r!=="home"&&U()),rtl=S.lang==="ar";
 return '<div class="top">'+(back?'<button class="lang" id="back" aria-label="Back">'+(rtl?"›":"‹")+' '+t("back")+'</button>':'')+(back?'<div style="flex:1"></div>':'<div class="brand">'+t("app")+'</div>')+'<span style="display:flex;gap:6px">'+(U()?'<a class="lang" href="#account" style="text-decoration:none" aria-label="'+t("account")+'">👤</a>':'')+'<button class="lang" id="lang">'+t("lang")+'</button></span></div>'}
function nav(cur){
 var items=[["home","🏠",t("home")],["map","🗺️",t("map")],["game","🔺",t("game")],["wallet","🎟️",t("wallet")],["account","👤",t("account")]];
 return '<div class="nav"><div>'+items.map(function(i){return '<a href="#'+i[0]+'" class="'+(cur===i[0]?"on":"")+'"><b>'+i[1]+'</b>'+i[2]+'</a>'}).join("")+'</div></div>'}
function heroSvg(){return '<svg class="pat" width="150" height="110" viewBox="0 0 150 110" aria-hidden="true"><polygon points="0,110 38,0 76,110" fill="#e8963c" opacity=".85"/><polygon points="38,0 76,110 114,0" fill="#f2c14e" opacity=".85"/><polygon points="76,110 114,0 150,110" fill="#e4604f" opacity=".85"/></svg>'}
function sendCode(em){var u=S.users[em],c=String(100000+Math.floor(Math.random()*900000));u.code={v:c,exp:Date.now()+600000,tries:0,sent:Date.now()};S.verify=em;save()}
function vVerify(){var em=S.verify,u=S.users[em],h='<div class="pad auth"><h2>'+t("vTitle")+'</h2><p>'+t("vText")+' <b dir="ltr">'+esc(em)+'</b></p>';
 if(flash){h+='<div class="msg bad">'+esc(flash)+'</div>';flash=null}
 h+='<div class="msg good" style="background:#fff7e6;color:#6b4a0d;border-color:#f0d9a6">'+t("vDemo")+'<div style="font-size:26px;letter-spacing:6px;font-weight:800;margin-top:6px" dir="ltr">'+esc(u.code.v)+'</div></div>';
 h+='<div class="card"><label class="field"><span>'+t("vCode")+'</span><input id="vCode" inputmode="numeric" maxlength="6" autocomplete="one-time-code" dir="ltr"></label><p style="margin-top:12px"><button class="btn" id="vGo">'+t("vGo")+'</button></p><p><button class="btn sm alt" id="vResend">'+t("vResend")+'</button> <button class="btn sm alt" id="vCancel">'+t("vCancel")+'</button></p></div></div>';
 return head()+h}
function vAuth(mode){
 mode=mode||"create";var h='<div class="hero">'+heroSvg()+'<h1>'+t("title")+'</h1><p>'+t("sub")+'</p><p style="font-size:14px">'+t("intro")+'</p></div>';
 h+='<div class="pad auth"><p>'+t("needAcc")+'</p><div class="tabs"><button class="btn '+(mode==="create"?"":"alt")+'" data-mode="create">'+t("create")+'</button><button class="btn '+(mode==="signin"?"":"alt")+'" data-mode="signin">'+t("signin")+'</button></div>';
 if(flash){h+='<div class="msg bad">'+esc(flash)+'</div>';flash=null}
 h+='<div class="card">'+(mode==="create"?'<label class="field"><span>'+t("name")+'</span><input id="aName" autocomplete="name"></label>':'')+'<label class="field"><span>'+t("email")+'</span><input id="aEmail" type="email" autocomplete="email" dir="ltr"></label>'+
 (mode==="create"?'<label class="field"><span>'+t("nat")+'</span><select id="aNat"><option value="egy">'+t("egy")+'</option><option value="for">'+t("forg")+'</option></select></label>':'')+
 '<label class="field"><span>'+t("pw")+'</span><input id="aPw" type="password" autocomplete="'+(mode==="create"?"new-password":"current-password")+'" dir="ltr"></label><p style="margin-top:12px"><button class="btn" id="aGo" data-mode="'+mode+'">'+(mode==="create"?t("create"):t("signin"))+'</button></p></div><p class="note">'+t("demo")+'</p></div>';
 return head()+h}
function vHome(){
 var u=U(),v1=voucherFor("EGP"),v2=voucherFor("USD"),hasV=(v1.left>0||v2.left>0);
 var h='<div class="hero">'+heroSvg()+'<h1>'+t("title")+'</h1><p>'+t("hello")+', '+esc(u.name)+'.</p><p style="font-size:14px">'+t("intro")+'</p><a class="btn" href="#node-1">'+t("start")+'</a> <a class="btn alt" href="#map" style="background:transparent;color:#fff;border-color:#fff">'+t("openmap")+'</a></div>';
 h+='<div class="stats"><div class="stat"><b>'+triCount()+'/'+CFG.total+'</b><span>'+t("tri")+'</span></div><div class="stat"><b>'+u.buys.length+'</b><span>'+t("receipts")+'</span></div><div class="stat"><b>'+(hasV?"✓":"–")+'</b><span>'+t("voucher")+'</span></div></div>';
 [1,2,3].forEach(function(d){h+='<div class="day">'+DAYS[d][S.lang]+'</div>';NODES.filter(function(n){return n.day===d}).forEach(function(n){
  h+='<a class="row" href="#node-'+n.n+'"><span class="num" style="background:'+COL[d]+'">'+n.n+'</span><span class="t">'+esc(nm(n))+(n.toVerify?'<small>'+t("toverify")+'</small>':'')+'</span>'+(u.tri[n.n]?'<span class="tick">✓</span>':'')+'</a>'})});
 return head()+h+'<p class="note pad">'+t("demo")+' <button class="btn sm alt" id="out">'+t("signout")+'</button></p>'+nav("home")}
function fmtLL(p){return p[0].toFixed(5)+"° N, "+p[1].toFixed(5)+"° E"}
function strip(){var c=["#1f6f78","#e8963c","#f2c14e","#e4604f","#8ed1c3"],g="",i;for(i=0;i<24;i++){var x=i*16,up=i%2===0;g+='<polygon points="'+(up?x+",18 "+(x+8)+",2 "+(x+16)+",18":x+",2 "+(x+16)+",2 "+(x+8)+",18")+'" fill="'+c[i%5]+'" opacity=".9"/>'}return '<svg class="strip" viewBox="0 0 384 20" preserveAspectRatio="none" style="width:100%" aria-hidden="true">'+g+'</svg>'}
function vMap(){
 var h='<div class="gm"><h2>'+t("mapH")+'</h2><div class="sub">'+t("mapSub")+'</div>'+strip()+'<div class="zoom"><button class="btn sm alt" data-z="-1">−</button><button class="btn sm alt" data-z="1">+</button></div><div class="frame"><div class="mapbox"><img src="img/route_map.jpg" alt="" style="width:'+(mapZoom*100)+'%;display:block"></div></div>'+strip();
 h+='<h3 style="font-family:\'Cormorant Garamond\',serif;font-size:22px;color:#1f6f78;margin:6px 0 0">'+t("mapStops")+'</h3><div class="grid">';
 NODES.forEach(function(n){h+='<a class="st d'+n.day+'" href="#node-'+n.n+'"><span class="o">'+n.n+'</span><span>'+esc(nm(n).split(" / ")[0])+(U().tri[n.n]?' ✓':'')+'</span></a>'});
 h+='</div><div class="win"><b>'+t("mapWin")+'</b>'+t("prize")+'<br><a href="#game">'+t("game")+'</a></div></div>';
 return head()+h+nav("map")}
function vNode(id){
 var n=nodeById(id);if(!n)return vHome();var u=U(),tr=u.tri[id];u.last=id;save();
 var h='<div class="photo">'+pattern(id)+'<img src="img/node'+id+'.jpg" alt="" onerror="this.remove()"><div class="big">'+id+' · '+esc(nm(n))+'</div></div>';
 h+='<div class="pad"><span class="pill">'+DAYS[n.day][S.lang]+'</span>'+(n.toVerify?' <span class="pill warn">'+t("toverify")+'</span>':'')+'<h3 style="margin-top:10px">'+t("brief")+'</h3><p>'+esc(L(n,"brief"))+'</p><h3>'+t("act")+'</h3><p>'+esc(L(n,"act"))+'</p>';
  h+='<div class="card"><div style="display:flex;gap:10px;align-items:center">'+triIcon(!!tr)+'<div><h3>'+t("findtri")+'</h3>'+(tr?'<span class="pill ok">'+t("counted")+'</span>':'<span class="pill warn">'+t("notyet")+'</span>')+'</div></div><p class="hint">'+t("tridesc")+'</p><div id="triMsg"></div>'+(tr?'<img class="thumb" src="'+tr.img+'" alt="">':'')+'<label class="btn" style="margin-top:10px;cursor:pointer">'+(tr?t("replace"):t("up"))+'<input type="file" id="triFile" accept="image/*"'+(S.test?'':' capture="environment"')+' hidden></label></div>';
 var gm=gmaps(id);h+='<div class="card"><b>'+t("goMap")+'</b><p class="note" style="margin:4px 0 8px">'+(gm.exact?t("goMapNote"):t("goMapSearch"))+'</p><a class="btn" target="_blank" rel="noopener" href="'+gm.g+'">📍 '+t("goMap")+'</a> <a class="btn sm alt" target="_blank" rel="noopener" href="'+gm.a+'">Apple Maps</a></div>';
 h+='<div class="card"><b>'+t("buy")+'</b><p class="note" style="margin:4px 0 8px">'+t("buydesc")+'</p><a class="btn sm alt" href="#wallet">'+t("wallet")+'</a></div>';
 h+='<div style="display:flex;gap:8px;justify-content:space-between;margin:14px 0">'+(id>1?'<a class="btn sm alt" href="#node-'+(id-1)+'">‹ '+t("prev")+'</a>':'<span></span>')+(id<12?'<a class="btn sm" href="#node-'+(id+1)+'">'+t("next")+' ›</a>':'')+'</div></div>';
 return head()+h+nav("")}
function vGame(){
 var c=triCount(),h='<div class="pad"><h2>'+t("gameTitle")+'</h2><p>'+t("gameDesc")+'</p><div class="card"><b>'+t("prize")+'</b><p style="margin:6px 0">'+t("entries")+': <b>'+c+'</b> '+t("of")+' '+CFG.total+'</p><div class="prog"><i style="width:'+Math.round(c/CFG.total*100)+'%"></i></div></div><div class="qrgrid" style="margin:0">';
 NODES.forEach(function(n){h+='<a class="qrcell" href="#node-'+n.n+'" style="text-decoration:none;color:inherit">'+triIcon(!!U().tri[n.n])+'<div>'+n.n+' · '+esc(nm(n).split(" / ")[0])+'</div></a>'});
 h+='</div><p class="note">'+t("rulesNote")+'</p><label class="chk" style="margin:10px 0"><input type="checkbox" id="tmode" '+(S.test?'checked':'')+'> <span>'+t("testMode")+'</span></label><p><button class="btn sm alt" id="reset">'+t("reset")+'</button></p></div>';
 return head()+h+nav("game")}
function vWallet(){
 var u=U(),h='<div class="pad"><h2>'+t("walletTitle")+'</h2><p>'+t("walletDesc")+'</p><div class="msg good" style="background:#fff7e6;color:#6b4a0d;border-color:#f0d9a6"><b>'+t("rule")+':</b> '+(u.nat==="egy"?t("ruleEgy"):t("ruleFor"))+'</div>';
 ["EGP","USD"].forEach(function(cur){var v=voucherFor(cur);
  h+='<div class="card"><b>'+t("totalSpent")+' ('+cur+'): '+fmt(v.total,cur)+'</b>';
  if(v.ok){h+='<div class="voucher"><b>'+t("voucherReady")+'</b><div class="code">'+code(cur)+'</div><div>'+t("avail")+': <b>'+fmt(v.left,cur)+'</b></div><p class="note">'+t("redeemAt")+'</p>'+(v.left>0?'<button class="btn sm" data-redeem="'+cur+'">'+t("redeem")+'</button>':'<span class="pill ok">'+t("redeemed")+'</span>')+'</div>'}
  else if(v.total>0){h+='<p class="note">'+fmt(v.need,cur)+' '+t("needMore")+'</p><div class="prog"><i style="width:'+Math.round(v.total/v.min*100)+'%"></i></div>'}
  h+='</div>'});
 h+='<div class="card"><b>'+t("receiptPhoto")+'</b><div id="rMsg"></div><p style="margin-top:10px"><label class="btn" style="cursor:pointer">'+t("addReceipt")+'<input type="file" id="bFile" accept="image/*" hidden></label></p></div>';
 h+=u.buys.length?u.buys.slice().reverse().map(function(b){var n=nodeById(Number(b.node));return '<div class="row" style="margin:6px 0"><img src="'+b.img+'" alt="" style="width:46px;height:46px;border-radius:8px;object-fit:cover"><span class="t">'+esc(nm(n))+'<small>'+fmt(Number(b.amount),b.cur)+' · '+esc(b.no)+(b.status==="pending"?' · <b style="color:#b36b00">'+t("pending")+'</b>':'')+'</small></span>'+(b.status==="pending"?'<button class="btn sm" data-appr="'+esc(b.no)+'">'+t("approve")+'</button>':'')+'</div>'}).join(""):'<p class="note">'+t("noBuys")+'</p>';
 return head()+h+'</div>'+nav("wallet")}
function vAccount(){
 var u=U(),v1=voucherFor("EGP"),v2=voucherFor("USD"),h='<div class="pad"><h2>'+t("account")+'</h2><div class="card"><h3>'+esc(u.name)+'</h3><p class="note" dir="ltr" style="text-align:start">'+esc(S.cur)+'</p><p>'+(u.nat==="egy"?t("egy"):t("forg"))+'</p></div>';
 h+='<div class="stats"><div class="stat"><b>'+triCount()+'/'+CFG.total+'</b><span>'+t("tri")+'</span></div><div class="stat"><b>'+u.buys.length+'</b><span>'+t("receipts")+'</span></div><div class="stat"><b>'+((v1.left>0||v2.left>0)?"✓":"–")+'</b><span>'+t("voucher")+'</span></div></div>';
 h+='<a class="row" href="#wallet"><span class="t">'+t("wallet")+'</span></a><a class="row" href="#game"><span class="t">'+t("game")+'</span></a><a class="row" href="#qr"><span class="t">'+t("qrTitle")+' ('+t("team")+')</span></a>';
 h+='<p style="margin-top:16px"><button class="btn" id="out">'+t("signout")+'</button></p><p class="note">'+t("demo")+'</p></div>';
 return head()+h+nav("account")}
function vQR(){
 var base=S.base||(location.href.split("#")[0]);
 var h='<div class="pad"><h2>'+t("qrTitle")+'</h2><p>'+t("qrDesc")+'</p><label class="field"><span>'+t("baseUrl")+'</span><input type="text" id="qBase" value="'+esc(base)+'" dir="ltr"></label></div><div class="qrgrid" id="qrg"></div><p class="note pad">'+t("demo")+'</p>';
 return head()+h+nav("qr")}
function drawQR(){
 var g=document.getElementById("qrg");if(!g)return;var base=(document.getElementById("qBase")||{}).value||"";
 function mk(txt){try{var q=window.qrcode(0,"M");q.addData(txt);q.make();return q.createSvgTag({cellSize:3,margin:0,scalable:true})}catch(e){return '<div class="note" style="line-height:1.3">QR library not loaded</div>'}}
 var cells=['<div class="qrcell" style="grid-column:1/3"><div class="qr" style="width:170px">'+mk(base)+'</div><div>'+t("openApp")+'</div></div>'];
 NODES.forEach(function(n){cells.push('<div class="qrcell"><div class="qr" style="width:130px">'+mk(base+"#node-"+n.n)+'</div><div>'+n.n+' · '+esc(nm(n))+'</div></div>')});
 g.innerHTML=cells.join("")}
// ----- events -----
function msg(id,cls,txt){var e=document.getElementById(id);if(e)e.innerHTML='<div class="msg '+cls+'">'+esc(txt)+'</div>'}
var authMode="create";
function manualForm(first){var e=document.getElementById("rMsg");if(!e)return;
 e.innerHTML='<div class="msg bad">'+esc(first)+'</div><p class="note">'+t("rManual")+'</p><label class="field"><span>'+t("rShop")+'</span><select id="mNode">'+NODES.map(function(n){return '<option value="'+n.n+'"'+(n.n===(U().last||12)?' selected':'')+'>'+n.n+' · '+esc(nm(n))+'</option>'}).join("")+'</select></label><div style="display:flex;gap:8px"><label class="field" style="flex:2"><span>'+t("rAmt")+'</span><input id="mAmt" type="number" min="0" step="any" inputmode="decimal"></label><label class="field" style="flex:1"><span>'+t("rCur")+'</span><select id="mCur"><option>EGP</option><option>USD</option></select></label></div><button class="btn" id="mGo">'+t("rSend")+'</button>';
 document.getElementById("mGo").onclick=function(){var a=Number(document.getElementById("mAmt").value);if(!(a>0)){toast(t("rNeedAmt"));return}
  var u=U();u.buys.push({no:"M-"+Date.now().toString(36),node:document.getElementById("mNode").value,amount:a,cur:document.getElementById("mCur").value,img:pendingImg,status:"pending",ts:Date.now()});pendingImg=null;save();render()}}
function bind(r){
 var bk=document.getElementById("back");if(bk)bk.onclick=function(){if(history.length>1)history.back();else location.hash="#home"};
 var l=document.getElementById("lang");if(l)l.onclick=function(){S.lang=S.lang==="ar"?"en":"ar";save();render()};
 document.querySelectorAll("[data-mode]").forEach(function(b){if(b.id==="aGo")return;b.onclick=function(){authMode=b.getAttribute("data-mode");render()}});
 var go=document.getElementById("aGo");if(go)go.onclick=function(){
  var em=(document.getElementById("aEmail").value||"").trim().toLowerCase(),pw=document.getElementById("aPw").value||"";
  if(go.getAttribute("data-mode")==="create"){
   var name=(document.getElementById("aName").value||"").trim(),nat=document.getElementById("aNat").value;
   if(!name){flash=t("errName");return render()}if(!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)){flash=t("errEmail");return render()}if(pw.length<6){flash=t("errPw");return render()}
   if(S.users[em]){flash=t("errExists");authMode="signin";return render()}
   hashPw(pw).then(function(h){S.users[em]={name:name,nat:nat,pw:h,verified:false,tri:{},hashes:{},buys:[],redeemed:{EGP:0,USD:0},last:12};sendCode(em);render()})
  }else{
   var u=S.users[em];if(!u){flash=t("errNoAcc");return render()}
   hashPw(pw).then(function(h){if(h!==u.pw){flash=t("errBadPw");return render()}if(u.verified===false){sendCode(em);flash=t("vNeed");return render()}S.cur=em;save();goNext()})}};
 var vg=document.getElementById("vGo");if(vg){var vu=S.users[S.verify];
  vg.onclick=function(){var c=(document.getElementById("vCode").value||"").trim();
   if(Date.now()>vu.code.exp){flash=t("vExp");return render()}
   if(vu.code.tries>=5){flash=t("vMany");return render()}
   if(c!==vu.code.v){vu.code.tries++;save();flash=t("vBad");return render()}
   vu.verified=true;vu.code=null;S.cur=S.verify;S.verify=null;save();goNext()};
  document.getElementById("vResend").onclick=function(){if(Date.now()-vu.code.sent<30000){flash=t("vWait");return render()}sendCode(S.verify);render()};
  document.getElementById("vCancel").onclick=function(){var e=S.verify;if(S.users[e]&&S.users[e].verified===false)delete S.users[e];S.verify=null;save();authMode="create";render()}}
 var out=document.getElementById("out");if(out)out.onclick=function(){S.cur=null;save();location.hash="#home";render()};
 document.querySelectorAll("[data-z]").forEach(function(b){b.onclick=function(){mapZoom=Math.max(1,Math.min(5,mapZoom+Number(b.getAttribute("data-z"))));render()}});
 var f=document.getElementById("triFile");if(f)f.onchange=function(){if(!f.files[0])return;var id=Number(r.split("-")[1]);msg("triMsg","good",t("checking"));
  var fl=f.files[0];if(!S.test&&Date.now()-(fl.lastModified||0)>120000){msg("triMsg","bad",t("triOld"));return}
  loadImg(fl).then(function(o){var res=window.CHK.detectTriangle(o.im);
   if(!res.ok){msg("triMsg","bad",t("triNo"));URL.revokeObjectURL(o.url);return}
   var hh=window.CHK.aHash(o.im),u=U(),dup=null;Object.keys(u.hashes||{}).forEach(function(k){if(Number(k)!==id&&window.CHK.ham(u.hashes[k],hh)<=6)dup=k});
   if(dup){msg("triMsg","bad",t("triDup")+dup+".");URL.revokeObjectURL(o.url);return}
   u.tri[id]={img:shrink(o.im,800),ts:Date.now()};u.hashes=u.hashes||{};u.hashes[id]=hh;save();URL.revokeObjectURL(o.url);toast("✓ "+t("counted"));render();msg("triMsg","good",t("triOk"))
  }).catch(function(){msg("triMsg","bad",t("triNo"))})};
 var tm=document.getElementById("tmode");if(tm)tm.onchange=function(){S.test=tm.checked;save()};
 var rs=document.getElementById("reset");if(rs)rs.onclick=function(){var u=U();u.tri={};u.hashes={};u.buys=[];u.redeemed={EGP:0,USD:0};save();render()};
 document.querySelectorAll("[data-redeem]").forEach(function(b){b.onclick=function(){var c=b.getAttribute("data-redeem");U().redeemed[c]=voucherFor(c).value;save();render()}});
 var bf=document.getElementById("bFile");if(bf)bf.onchange=function(){if(!bf.files[0])return;msg("rMsg","good",t("checking"));
  loadImg(bf.files[0]).then(function(o){return window.CHK.readQR(o.im).then(function(q){
   if(!q.text){pendingImg=shrink(o.im,500);URL.revokeObjectURL(o.url);manualForm(q.lib===false?t("rNoLib"):t("rNoQR"));return}
   var p=window.CHK.parseReceipt(q.text);
   if(!p.ok){msg("rMsg","bad",p.reason==="signature"?t("rSig"):p.reason==="format"?t("rFormat"):t("rBad"));URL.revokeObjectURL(o.url);return}
   var u=U();if(u.buys.some(function(b){return b.no===p.no})){msg("rMsg","bad",t("rDup"));URL.revokeObjectURL(o.url);return}
   u.buys.push({no:p.no,node:p.node,amount:p.amount,cur:p.cur,date:p.date,img:shrink(o.im,500),ts:Date.now()});save();URL.revokeObjectURL(o.url);toast("✓ "+t("rOk"));
   var before=voucherFor(p.cur);render();msg("rMsg","good",t("rOk")+": "+fmt(p.amount,p.cur)+" · "+t("shop")+" "+p.node+" · "+p.no)})}).catch(function(){msg("rMsg","bad",t("rNoQR"))})};
 document.querySelectorAll("[data-appr]").forEach(function(b){b.onclick=function(){var no=b.getAttribute("data-appr");U().buys.forEach(function(x){if(x.no===no)x.status="ok"});save();render()}});
 var qb=document.getElementById("qBase");if(qb){qb.oninput=function(){S.base=qb.value;save();drawQR()};drawQR()}}
function goNext(){var n=S.next;S.next=null;save();location.hash=n&&/^#node-\d+$/.test(n)?n:"#home";render()}
function render(){
 var r=(location.hash||"#home").slice(1)||"home",html;
 document.documentElement.lang=S.lang;document.documentElement.dir=S.lang==="ar"?"rtl":"ltr";document.title=t("app");
 if(r==="qr"){html=vQR()}
 else if(!U()&&S.verify&&S.users[S.verify]){html=vVerify()}
 else if(!U()){if(/^node-\d+$/.test(r)){S.next="#"+r;save()}html=vAuth(authMode)}
 else if(/^node-\d+$/.test(r))html=vNode(Number(r.split("-")[1]));
 else if(r==="account")html=vAccount();else if(r==="map")html=vMap();else if(r==="game")html=vGame();else if(r==="wallet")html=vWallet();else{html=vHome();r="home"}
 root.innerHTML=html;bind(r)}
window.addEventListener("hashchange",function(){render();window.scrollTo(0,0)});
render();
})();
