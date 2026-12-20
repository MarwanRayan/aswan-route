/* Photo checks for the prototype: (1) hollow red triangle marker, (2) computerized receipt QR. */
(function(){
"use strict";
function toCanvas(img,max){
 var w=img.naturalWidth||img.width,h=img.naturalHeight||img.height,s=Math.min(1,max/Math.max(w,h));
 var c=document.createElement("canvas");c.width=Math.max(1,Math.round(w*s));c.height=Math.max(1,Math.round(h*s));
 c.getContext("2d",{willReadFrequently:true}).drawImage(img,0,0,c.width,c.height);return c}
/* ---------- red hollow triangle ---------- */
function redMask(d,w,h){
 var m=new Uint8Array(w*h),i,p;
 for(i=0,p=0;i<w*h;i++,p+=4){var r=d[p],g=d[p+1],b=d[p+2];
  if(r>=90&&r>g*2.2&&r>b*2&&(r-g)>=55)m[i]=1}
 return m}
function dilate(m,w,h){var o=new Uint8Array(m),x,y,i;
 for(y=1;y<h-1;y++)for(x=1;x<w-1;x++){i=y*w+x;if(m[i]){o[i-1]=o[i+1]=o[i-w]=o[i+w]=1;o[i-w-1]=o[i-w+1]=o[i+w-1]=o[i+w+1]=1}}
 return o}
function comps(m,w,h){
 var lab=new Int32Array(w*h),out=[],st=new Int32Array(w*h),n=0,i;
 for(i=0;i<w*h;i++){if(!m[i]||lab[i])continue;n++;var sp=0,px=[];st[sp++]=i;lab[i]=n;
  while(sp){var k=st[--sp];px.push(k);var x=k%w,y=(k-x)/w;
   if(x>0&&m[k-1]&&!lab[k-1]){lab[k-1]=n;st[sp++]=k-1}
   if(x<w-1&&m[k+1]&&!lab[k+1]){lab[k+1]=n;st[sp++]=k+1}
   if(y>0&&m[k-w]&&!lab[k-w]){lab[k-w]=n;st[sp++]=k-w}
   if(y<h-1&&m[k+w]&&!lab[k+w]){lab[k+w]=n;st[sp++]=k+w}}
  out.push(px)}
 return out}
function segDist(px,py,a,b){var dx=b[0]-a[0],dy=b[1]-a[1],L=dx*dx+dy*dy,t=L?((px-a[0])*dx+(py-a[1])*dy)/L:0;t=Math.max(0,Math.min(1,t));
 var x=a[0]+t*dx,y=a[1]+t*dy;return Math.hypot(px-x,py-y)}
function testComp(px,m,w,h){
 var n=px.length;if(n<40)return null;
 var A=null,B=null,C=null,minY=1e9,bv=-1e9,cv=-1e9,k,x,y,i,sx=0,cnt=0;
 for(i=0;i<n;i++){k=px[i];x=k%w;y=(k-x)/w;
  if(y<minY){minY=y;sx=x;cnt=1}else if(y===minY){sx+=x;cnt++}
  if(y-x>bv){bv=y-x;B=[x,y]}
  if(x+y>cv){cv=x+y;C=[x,y]}}
 A=[sx/cnt,minY];
 var base=Math.hypot(C[0]-B[0],C[1]-B[1]),ht=(B[1]+C[1])/2-A[1];
 if(base<18)return{why:"too small"};
 if(ht<0.45*base||ht>1.5*base)return{why:"not triangle proportions"};
 if(A[0]<B[0]||A[0]>C[0])return{why:"apex not above base"};
 var tol=Math.max(2.5,0.09*base),E=[[A,B],[B,C],[C,A]],cov=[0,0,0],S=50,e,s,X,Y,dx,dy,found;
 for(e=0;e<3;e++){for(s=0;s<=S;s++){X=E[e][0][0]+(E[e][1][0]-E[e][0][0])*s/S;Y=E[e][0][1]+(E[e][1][1]-E[e][0][1])*s/S;found=false;
   var r=Math.ceil(tol);
   for(dy=-r;dy<=r&&!found;dy++)for(dx=-r;dx<=r;dx++){var xx=Math.round(X+dx),yy=Math.round(Y+dy);if(xx>=0&&yy>=0&&xx<w&&yy<h&&m[yy*w+xx]&&dx*dx+dy*dy<=tol*tol){found=true;break}}
   if(found)cov[e]++}
  cov[e]/=(S+1)}
 var minCov=Math.min(cov[0],cov[1],cov[2]);
 if(minCov<0.8)return{why:"outline not closed"};
 var off=0;for(i=0;i<n;i+=2){k=px[i];x=k%w;y=(k-x)/w;
  var d=Math.min(segDist(x,y,A,B),segDist(x,y,B,C),segDist(x,y,C,A));if(d>tol*1.6)off++}
 if(off/(n/2)>0.25)return{why:"extra red around the shape"};
 var cx=(A[0]+B[0]+C[0])/3,cy=(A[1]+B[1]+C[1])/3,inside=0,red=0,u,v;
 for(u=-0.5;u<=0.5;u+=0.1)for(v=-0.5;v<=0.5;v+=0.1){
  /* barycentric samples scaled toward the centroid */
  var wa=1/3+u*0.5,wb=1/3+v*0.5,wc=1-wa-wb;if(wa<0.12||wb<0.12||wc<0.12)continue;
  X=Math.round(wa*A[0]+wb*B[0]+wc*C[0]);Y=Math.round(wa*A[1]+wb*B[1]+wc*C[1]);inside++;if(m[Y*w+X])red++}
 if(!inside)return{why:"too small"};
 if(red/inside>0.12)return{why:"solid, not hollow"};
 return{ok:true,A:A,B:B,C:C,cov:minCov,size:base}}
function detectTriangle(img){
 var c=toCanvas(img,720),w=c.width,h=c.height,d=c.getContext("2d").getImageData(0,0,w,h).data;
 var m=dilate(redMask(d,w,h),w,h),cs=comps(m,w,h),best=null,why="no red marker found",i;
 cs.sort(function(a,b){return b.length-a.length});
 for(i=0;i<Math.min(cs.length,12);i++){var r=testComp(cs[i],m,w,h);if(!r)continue;if(r.ok){if(!best||r.size>best.size)best=r}else why=r.why}
 if(best)return{ok:true,box:best,w:w,h:h};
 return{ok:false,reason:cs.length?why:"no red marker found"}}
/* quick perceptual hash (8x8 average) to stop the same photo being reused */
function aHash(img){var c=document.createElement("canvas");c.width=c.height=8;var x=c.getContext("2d");x.drawImage(img,0,0,8,8);
 var d=x.getImageData(0,0,8,8).data,g=[],s=0,i;for(i=0;i<64;i++){var v=(d[i*4]*3+d[i*4+1]*6+d[i*4+2])/10;g.push(v);s+=v}
 s/=64;return g.map(function(v){return v>s?"1":"0"}).join("")}
function ham(a,b){var n=0,i;for(i=0;i<a.length;i++)if(a[i]!==b[i])n++;return n}
/* ---------- computerized receipt (QR) ---------- */
var SALT="aswan-route-prototype";
function fnv(s){var h=0x811c9dc5,i;for(i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,0x01000193)>>>0}return h.toString(16).padStart(8,"0")}
function parseReceipt(txt){
 var p=String(txt||"").trim().split("|");
 if(p.length!==8||p[0]!=="ASWRT"||p[1]!=="v1")return{ok:false,reason:"format"};
 var body=p.slice(0,7).join("|");
 if(fnv(SALT+body)!==p[7])return{ok:false,reason:"signature"};
 var amt=Number(p[4]);if(!(amt>0)||(p[5]!=="EGP"&&p[5]!=="USD"))return{ok:false,reason:"amount"};
 var node=Number(String(p[3]).replace("N",""));if(!(node>=1&&node<=12))return{ok:false,reason:"node"};
 return{ok:true,no:p[2],node:node,amount:amt,cur:p[5],date:p[6]}}
function readQR(img){
 return new Promise(function(res){
  var c=toCanvas(img,1600),ctx=c.getContext("2d"),id=ctx.getImageData(0,0,c.width,c.height);
  function viaJs(){try{if(window.jsQR){var r=window.jsQR(id.data,c.width,c.height,{inversionAttempts:"attemptBoth"});if(r&&r.data)return res({text:r.data})}}catch(e){}res({text:null,lib:!!window.jsQR})}
  if(window.BarcodeDetector){try{new window.BarcodeDetector({formats:["qr_code"]}).detect(c).then(function(a){if(a&&a[0]&&a[0].rawValue)res({text:a[0].rawValue});else viaJs()},viaJs);return}catch(e){}}
  viaJs()})}
window.CHK={detectTriangle:detectTriangle,aHash:aHash,ham:ham,parseReceipt:parseReceipt,readQR:readQR,fnv:fnv,SALT:SALT,toCanvas:toCanvas};
})();
