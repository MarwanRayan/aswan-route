/* Inline SVG illustrations and icons. Flat style, 3-5 depth layers, design colours only. */
(function(){
"use strict";
var C={teal:"#0D5C63",deep:"#0A3F44",sand:"#F6EEDF",card:"#FFFDF8",orange:"#F0A33A",orange2:"#E07B1F",red:"#C7432B",blue:"#2F5D9E",ink:"#16302F",
 gold:"#D9A84E",gold2:"#E8C06E",gold3:"#BE8B3B",stone:"#2B3436",sun:"#F7C75A",water:"#2F8EA3",water2:"#4BA6B5",palm:"#2F7A57",palm2:"#43996B"};
function svg(vb,inner,cls,extra){return '<svg class="'+(cls||"")+'" viewBox="'+vb+'" xmlns="http://www.w3.org/2000/svg" aria-hidden="true" focusable="false" preserveAspectRatio="xMidYMid slice"'+(extra||"")+'>'+inner+'</svg>'}
function palm(x,y,h,s){s=s||1;var tx=x+4*s,ty=y-h;
 var f=function(a,b,c,d,col){return '<path d="M'+tx+' '+ty+' Q'+a+' '+b+' '+c+' '+d+' Q'+(a+(c-a)*.2)+' '+(b+6*s)+' '+tx+' '+(ty+2*s)+'Z" fill="'+col+'"/>'};
 return '<path d="M'+x+' '+y+' Q'+(x+5*s)+' '+(y-h*.5)+' '+tx+' '+ty+'" stroke="#6B4A2B" stroke-width="'+(2.2*s)+'" fill="none" stroke-linecap="round"/>'+
  f(tx-12*s,ty-10*s,tx-22*s,ty+4*s,C.palm)+f(tx+12*s,ty-10*s,tx+22*s,ty+4*s,C.palm)+f(tx-6*s,ty-16*s,tx-14*s,ty-6*s,C.palm2)+f(tx+6*s,ty-16*s,tx+14*s,ty-6*s,C.palm2)+f(tx,ty-20*s,tx+1*s,ty-10*s,C.palm2)}
function felucca(x,y,k){k=k||1;var g='<g transform="translate('+x+' '+y+') scale('+k+')">';
 g+='<path d="M0 0 L46 0 L38 8 L8 8Z" fill="#7A3E22"/><path d="M0 0 L46 0 L45 -2 L1 -2Z" fill="#A5602F"/>';
 g+='<rect x="22.5" y="-48" width="1.6" height="48" fill="#5A3A22"/>';
 g+='<path d="M22 -46 L22 -3 L3 -3Z" fill="#FFF6E0"/><path d="M25 -40 L25 -3 L45 -3Z" fill="#E4D2A8"/><path d="M22 -46 L22 -3 L12 -3Z" fill="#EFE2BF"/>';
 return g+'</g>'}
function house(x,y,w,h,col,opt){opt=opt||{};var g='<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+col+'"/><rect x="'+(x+w*.72)+'" y="'+y+'" width="'+(w*.28)+'" height="'+h+'" fill="#000" opacity=".08"/>';
 if(opt.dome)g+='<path d="M'+(x+w*.12)+' '+y+' a'+(w*.38)+' '+(w*.38)+' 0 0 1 '+(w*.76)+' 0Z" fill="'+opt.dome+'"/>';
 if(opt.door){var dw=w*.28,dx=x+w*.36;g+='<path d="M'+dx+' '+(y+h)+' v'+(-h*.42)+' a'+(dw/2)+' '+(dw/2)+' 0 0 1 '+dw+' 0 v'+(h*.42)+'Z" fill="'+opt.door+'"/>'}
 if(opt.fr){var n=Math.floor(w/5),i;for(i=0;i<n;i++)g+='<polygon points="'+(x+i*5)+','+(y+4)+' '+(x+i*5+5)+','+(y+4)+' '+(x+i*5+2.5)+','+y+'" fill="'+(i%2?C.red:C.orange)+'"/>'}
 return g}
function frieze(w,h){h=h||14;var n=Math.ceil(w/h)+1,i,g="";for(i=0;i<n;i++){var x=i*h;g+='<polygon points="'+x+','+h+' '+(x+h/2)+',0 '+(x+h)+','+h+'" fill="'+(i%2?C.red:C.orange)+'"/>'}return g}
function friezeSvg(){return '<svg class="frieze" viewBox="0 0 360 14" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><rect width="360" height="14" fill="'+C.deep+'"/>'+frieze(364,14)+'</svg>'}

function aswan(){
 var g='<rect width="360" height="210" fill="'+C.teal+'"/><rect y="40" width="360" height="170" fill="#13707A"/><rect y="78" width="360" height="132" fill="#2A8D93"/><rect y="104" width="360" height="106" fill="#4BA8A6"/>';
 g+='<circle cx="196" cy="48" r="46" fill="'+C.sun+'" opacity=".14"/><circle cx="196" cy="48" r="33" fill="'+C.sun+'" opacity=".22"/><circle cx="196" cy="48" r="22" fill="'+C.sun+'" opacity=".35"/><circle cx="196" cy="48" r="14" fill="'+C.sun+'"/>';
 g+='<path d="M20 34q6-5 12 0M60 24q5-4 10 0M200 22q5-4 10 0" stroke="#fff" stroke-opacity=".6" fill="none" stroke-width="1.4" stroke-linecap="round"/>';
 // west bank hill (depth 1 far, 2 mid, 3 near)
 g+='<path d="M120 128 Q170 92 230 84 Q290 78 360 96 L360 130Z" fill="'+C.gold2+'"/>';
 g+='<path d="M150 130 Q205 78 262 66 Q312 62 360 84 L360 130Z" fill="'+C.gold+'"/>';
 g+='<path d="M262 66 Q312 62 360 84 L360 130 L300 130 Q292 100 262 66Z" fill="'+C.gold3+'" opacity=".75"/>';
 g+='<path d="M195 110 Q240 98 280 112 Q320 120 360 112 L360 130 L195 130Z" fill="#CFA050" opacity=".55"/>';
 // tomb with dome
 g+='<rect x="251" y="56" width="16" height="13" fill="#F6E7C4"/><path d="M249 56 a10 10 0 0 1 20 0Z" fill="#F6E7C4"/><path d="M253 69 v-6 a4 4 0 0 1 8 0 v6Z" fill="'+C.blue+'"/><rect x="262" y="56" width="5" height="13" fill="#000" opacity=".08"/>';
 // east bank village
 g+='<rect x="0" y="122" width="190" height="16" fill="#C69A55"/>';
 g+=house(4,100,28,24,"#F0C26B",{dome:"#F7E3B0",door:C.blue,fr:1})+house(34,106,22,18,"#F4EBD6",{door:C.red,fr:1})+house(58,96,26,28,C.orange,{door:C.blue,fr:1})+house(86,104,24,20,"#7FBDB4",{dome:"#E9F3EE",door:C.red})+house(112,108,26,16,"#F3B7A5",{door:C.blue,fr:1})+house(140,102,24,22,"#F4D58D",{dome:"#F6EBCB",door:C.blue,fr:1});
 g+=palm(52,124,34,1)+palm(132,126,30,.9)+palm(168,128,36,1.05)+palm(210,121,22,.7);
 // Nile
 g+='<rect y="134" width="360" height="76" fill="'+C.water+'"/><path d="M0 134 H360 V142 Q300 138 240 142 Q180 146 120 142 Q60 138 0 142Z" fill="'+C.water2+'" opacity=".6"/>';
 g+='<path d="M20 158h26M70 170h34M130 152h22M300 180h30M40 192h24M200 198h36M260 160h20" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>';
 g+='<g stroke="'+C.sun+'" stroke-opacity=".55" stroke-width="2" stroke-linecap="round"><path d="M184 144h24M178 152h36M186 160h20M182 170h26"/></g>';
 // island
 g+='<ellipse cx="96" cy="150" rx="26" ry="5" fill="#D4B26A"/>'+palm(86,150,18,.8)+palm(102,150,22,.9);
 // boulders
 g+='<path d="M0 176 q8-16 24-12 q10-6 20 4 q10 4 8 12Z" fill="'+C.stone+'"/><path d="M16 170 q6-6 14-4" stroke="#fff" stroke-opacity=".18" fill="none" stroke-width="1.4"/>';
 g+='<path d="M170 190 q6-12 20-8 q10-4 16 6 q6 2 4 8Z" fill="'+C.stone+'"/><path d="M318 160 q4-8 14-6 q8-2 10 6 q4 2 2 6Z" fill="'+C.stone+'"/>';
 // feluccas
 g+=felucca(122,186,1.15)+felucca(296,160,.8);
 return svg("0 0 360 210",g,"ill ill-aswan")}

function station(){
 var g='<rect width="360" height="200" fill="#9ED3D6"/><rect y="100" width="360" height="100" fill="#BFE0DC"/><circle cx="54" cy="44" r="16" fill="'+C.sun+'" opacity=".9"/>';
 g+='<rect y="150" width="360" height="50" fill="#E0C48C"/><path d="M0 150h360v4H0z" fill="#C9A767"/>';
 // building
 g+='<rect x="70" y="86" width="220" height="68" fill="#E9CB8E"/><rect x="250" y="86" width="40" height="68" fill="#000" opacity=".07"/>';
 g+='<rect x="66" y="82" width="228" height="8" fill="#D9B676"/>';
 var i;for(i=0;i<22;i++)g+='<polygon points="'+(66+i*10.4)+',82 '+(66+i*10.4+5.2)+',74 '+(66+i*10.4+10.4)+',82" fill="'+(i%2?C.red:C.orange)+'"/>';
 // clock tower
 g+='<rect x="148" y="38" width="64" height="48" fill="#F1D9A2"/><rect x="198" y="38" width="14" height="48" fill="#000" opacity=".07"/><rect x="144" y="34" width="72" height="6" fill="#D9B676"/>';
 g+='<circle cx="180" cy="58" r="14" fill="#FFFDF8" stroke="'+C.ink+'" stroke-width="2"/><path d="M180 58V49M180 58l7 4" stroke="'+C.ink+'" stroke-width="2" stroke-linecap="round" fill="none"/>';
 // arches
 var xs=[84,108,236,260];xs.forEach(function(x){g+='<path d="M'+x+' 154 v-34 a9 9 0 0 1 18 0 v34Z" fill="#7A4A2A"/><path d="M'+x+' 154 v-34 a9 9 0 0 1 9-9" fill="none" stroke="#000" stroke-opacity=".18" stroke-width="3"/>'});
 // central door + triangle
 g+='<path d="M162 154 v-46 a18 18 0 0 1 36 0 v46Z" fill="#FFFDF8"/><path d="M166 154 v-44 a14 14 0 0 1 28 0 v44Z" fill="'+C.blue+'"/><path d="M180 154 V96" stroke="#fff" stroke-opacity=".5" stroke-width="1.4"/><path d="M170 130h20M170 140h20" stroke="#fff" stroke-opacity=".25"/>';
 g+='<polygon points="180,82 188,96 172,96" fill="none" stroke="'+C.red+'" stroke-width="3" stroke-linejoin="round"/>';
 // lamps, palms, people
 [[40,150],[320,150]].forEach(function(p){g+='<rect x="'+(p[0]-1)+'" y="'+(p[1]-40)+'" width="2.4" height="40" fill="#3C4A4C"/><circle cx="'+p[0]+'" cy="'+(p[1]-42)+'" r="4" fill="'+C.orange+'"/>'});
 g+=palm(26,158,56,1.1)+palm(338,158,52,1.1)+palm(58,156,40,.9);
 g+='<path d="M0 170h360M0 184h360" stroke="#C9A767" stroke-width="1.2" opacity=".6"/><path d="M60 200l40-30M140 200l30-30M220 200l-30-30M300 200l-40-30" stroke="#C9A767" stroke-width="1" opacity=".5"/>';
 g+='<g><circle cx="130" cy="166" r="4" fill="#3B2A22"/><rect x="126" y="170" width="8" height="14" rx="3" fill="'+C.blue+'"/></g><g><circle cx="232" cy="170" r="4" fill="#5A3A22"/><rect x="228" y="174" width="8" height="14" rx="3" fill="'+C.red+'"/></g><g><circle cx="270" cy="168" r="3.6" fill="#3B2A22"/><rect x="266.4" y="172" width="7.2" height="12" rx="3" fill="'+C.orange+'"/></g>';
 return svg("0 0 360 200",g,"ill ill-station")}

function door(){
 var g='<rect width="120" height="150" fill="#EBD3A1"/><rect width="14" height="150" fill="#000" opacity=".06"/><rect x="106" width="14" height="150" fill="#000" opacity=".08"/>';
 g+='<path d="M0 8h120" stroke="'+C.blue+'" stroke-width="0"/>';
 var i;for(i=0;i<10;i++)g+='<polygon points="'+(i*12)+',16 '+(i*12+6)+',6 '+(i*12+12)+',16" fill="'+(i%2?C.red:C.orange)+'" opacity=".85"/>';
 g+='<circle cx="60" cy="52" r="26" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="3 5" stroke-linecap="round"/>';
 g+='<polygon points="60,36 74,62 46,62" fill="none" stroke="'+C.red+'" stroke-width="4" stroke-linejoin="round"/>';
 g+='<path d="M34 150 v-52 a26 26 0 0 1 52 0 v52Z" fill="#fff"/><path d="M39 150 v-50 a21 21 0 0 1 42 0 v50Z" fill="'+C.blue+'"/><path d="M60 150V80" stroke="#fff" stroke-opacity=".5"/>';
 [[50,108],[70,108],[50,124],[70,124],[50,140],[70,140]].forEach(function(p){g+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="1.8" fill="#F7C75A"/>'});
 return svg("0 0 120 150",g,"ill ill-door")}

function philae(){
 var g='<rect width="360" height="200" fill="#D9602F"/><rect y="40" width="360" height="160" fill="#E8803A"/><rect y="84" width="360" height="116" fill="#F2A24A"/><rect y="112" width="360" height="88" fill="#F7C070"/>';
 g+='<circle cx="108" cy="104" r="46" fill="#FFE9A8" opacity=".25"/><circle cx="108" cy="104" r="32" fill="#FFE9A8" opacity=".4"/><circle cx="108" cy="104" r="22" fill="#FDEBB1"/>';
 g+='<path d="M24 30q6-5 12 0M300 22q5-4 10 0M262 52q5-4 10 0" stroke="#fff" stroke-opacity=".6" fill="none" stroke-width="1.4" stroke-linecap="round"/>';
 g+='<polygon points="36,18 41,28 31,28" fill="#fff" opacity=".8"/><polygon points="228,12 233,22 223,22" fill="'+C.red+'"/><polygon points="318,40 323,50 313,50" fill="#fff" opacity=".7"/>';
 // water
 g+='<rect y="138" width="360" height="62" fill="#2A7F8A"/><rect y="138" width="360" height="10" fill="#4A9FA6" opacity=".6"/>';
 g+='<g stroke="#FDEBB1" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"><path d="M92 146h32M86 154h44M96 162h26M90 172h38"/></g>';
 // island + temple silhouette
 g+='<path d="M170 138 Q230 128 360 132 V140 H170Z" fill="#3A3426"/>';
 g+='<path d="M196 134 L202 90 H226 L232 134Z" fill="#5A4430"/><path d="M240 134 L246 90 H270 L276 134Z" fill="#5A4430"/>';
 g+='<rect x="205" y="102" width="4" height="14" fill="#D9602F" opacity=".7"/><rect x="249" y="102" width="4" height="14" fill="#D9602F" opacity=".7"/>';
 g+='<rect x="226" y="108" width="14" height="26" fill="#4A3A28"/><rect x="190" y="88" width="90" height="4" fill="#6B5238"/>';
 var i;for(i=0;i<6;i++)g+='<rect x="'+(284+i*10)+'" y="108" width="5" height="26" fill="#5A4430"/>';
 g+='<rect x="280" y="104" width="64" height="5" fill="#6B5238"/>';
 g+=palm(176,138,26,.85)+palm(352,138,30,.9);
 // reflections
 g+='<g opacity=".3" fill="#3A3426"><rect x="203" y="140" width="22" height="30"/><rect x="247" y="140" width="22" height="30"/><rect x="284" y="140" width="58" height="16"/></g>';
 g+=felucca(34,182,1.7);
 return svg("0 0 360 200",g,"ill ill-philae")}

// ----- 24px stroke icons -----
var P={
 home:'<path d="M4 11l8-7 8 7"/><path d="M6 10v9h12v-9"/><path d="M10 19v-5h4v5"/>',
 map:'<path d="M9 4L3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
 tri:'<path d="M12 4l9 16H3z"/>',
  sound:'<path d="M4 10v4h4l5 4V6L8 10z"/><path d="M16 9a4 4 0 0 1 0 6M18.5 6.5a8 8 0 0 1 0 11"/>',
 ticket:'<path d="M4 7h16v3a2 2 0 0 0 0 4v3H4v-3a2 2 0 0 0 0-4z"/><path d="M14 7v10" stroke-dasharray="2 2"/>',
 user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.5"/>',
 pin:'<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.5C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
 check:'<path d="M5 12.5l4.5 4.5L19 7.500"/>',
 close:'<path d="M6 6l12 12M18 6L6 18"/>',
 plus:'<path d="M12 5v14M5 12h14"/>',
 minus:'<path d="M5 12h14"/>',
 full:'<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
 locate:'<circle cx="12" cy="12" r="3.5"/><circle cx="12" cy="12" r="8"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3"/>',
 chev:'<path d="M9 5l7 7-7 7"/>',
 share:'<circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="6" r="2.5"/><circle cx="18" cy="18" r="2.5"/><path d="M8.2 10.800l7.600-3.600M8.2 13.200l7.600 3.600"/>',
 star:'<path d="M12 3.500l2.600 5.400 5.900.8-4.300 4.100 1 5.900-5.200-2.800-5.200 2.800 1-5.900L3.500 9.700l5.900-.8z"/>',
 train:'<rect x="6" y="3" width="12" height="14" rx="3"/><path d="M6 11h12M9 21l2-4M15 21l-2-4"/><circle cx="9.500" cy="14" r=".6"/><circle cx="14.500" cy="14" r=".6"/>',
 palm:'<path d="M12 21V11"/><path d="M12 11C9 11 6 9.500 4.500 7 8 6.500 10.500 8 12 11z"/><path d="M12 11c3 0 6-1.500 7.500-4-3.500-.5-6 1-7.500 4z"/><path d="M12 11C11 8 11.500 5.500 12 3c.5 2.500 1 5 0 8z"/>',
 wave:'<path d="M3 9c2.500-2 4.500-2 7 0s4.500 2 7 0 3-1.500 4-1"/><path d="M3 14c2.500-2 4.500-2 7 0s4.500 2 7 0 3-1.500 4-1"/><path d="M3 19c2.500-2 4.500-2 7 0s4.500 2 7 0 3-1.500 4-1"/>',
 dome:'<path d="M5 20v-7a7 7 0 0 1 14 0v7z"/><path d="M12 3V1M10 20v-4a2 2 0 0 1 4 0v4"/>',
 book:'<path d="M4 5.500C6.500 4.500 9.500 4.500 12 6c2.500-1.500 5.500-1.500 8-.5V19c-2.500-1-5.500-1-8 .5-2.500-1.500-5.500-1.500-8-.5z"/><path d="M12 6v13.500"/>',
 museum:'<path d="M3 9l9-5 9 5z"/><path d="M5 9v9M9.500 9v9M14.500 9v9M19 9v9M3 20h18"/>',
 pot:'<path d="M8 4h8M9 4c0 2-3 3-3 7 0 4 2 8 6 8s6-4 6-8c0-4-3-5-3-7"/>',
 obelisk:'<path d="M10 3l2-1 2 1 1 17H9z"/><path d="M7 21h10"/>',
 mosque:'<path d="M4 21v-8M20 21v-8M4 13l1-3 1 3M18 13l1-3 1 3"/><path d="M7 21v-6a5 5 0 0 1 10 0v6"/><path d="M12 7V4M12 4l1.500 1.500"/>',
 market:'<path d="M4 9l1.500-5h13L20 9"/><path d="M4 9a2.700 2.700 0 0 0 5.300 0 2.700 2.700 0 0 0 5.400 0 2.700 2.700 0 0 0 5.300 0"/><path d="M5 11.500V20h14v-8.500"/><path d="M10 20v-5h4v5"/>',
 church:'<path d="M12 2v5M10 4.500h4"/><path d="M5 21v-9l7-5 7 5v9z"/><path d="M10 21v-5a2 2 0 0 1 4 0v5"/>',
 sail:'<path d="M12 3v14M12 4l-6 11h6M13 7l5 8h-5"/><path d="M4 18h16l-3 3H7z"/>',
 carriage:'<circle cx="7" cy="17" r="3"/><circle cx="17" cy="17" r="3"/><path d="M4 14V8h10l3 4h3v2"/>',
 walk:'<circle cx="13" cy="4.500" r="1.800"/><path d="M11 21l2-6-3-3 1-5 4 2 2 3M9 12l-2 3M13 15l2 6"/>',
 bus:'<rect x="4" y="4" width="16" height="13" rx="2"/><path d="M4 11h16M7 21v-4M17 21v-4"/><circle cx="8" cy="14" r=".7"/><circle cx="16" cy="14" r=".7"/>'
};
function ic(n,cls){return '<svg class="ic'+(cls?" "+cls:"")+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">'+(P[n]||"")+'</svg>'}
var STOP_ICON={1:"train",2:"palm",3:"wave",4:"palm",5:"church",6:"book",7:"museum",8:"pot",9:"dome",10:"obelisk",11:"mosque",12:"market"};
window.ILL={aswan:aswan,station:station,door:door,philae:philae,frieze:friezeSvg,ic:ic,stopIcon:function(n,c){return ic(STOP_ICON[n]||"pin",c)},STOP_ICON:STOP_ICON,C:C,felucca:function(){return svg("0 0 60 56",felucca(6,44,1),"ill")}};
})();
