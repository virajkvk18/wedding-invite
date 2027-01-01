// Free wish pages. The sender's name travels after the # in the link, so it never reaches the server.
const KIND=document.body.dataset.kind,KITE=KIND==="kite",$=i=>document.getElementById(i);
const clean=s=>s.replace(/[\u0000-\u001f<>]/g,"").replace(/\s+/g," ").trim().slice(0,22);
let from="";try{from=clean(decodeURIComponent(location.hash.slice(1)))}catch{}
const still=matchMedia("(prefers-reduced-motion:reduce)").matches;
$("from").textContent=from?from+" ki taraf se":"";$("from").hidden=!from;
$("down").onclick=()=>$("banao").scrollIntoView();

const c=$("sky"),x=c.getContext("2d"),TAU=Math.PI*2,rnd=(a,b)=>a+Math.random()*(b-a);
let W,H,K,t0=0,on=false,seen=true,targets=[];
function size(){K=Math.min(2,devicePixelRatio||1);W=c.clientWidth;H=c.clientHeight;c.width=W*K;c.height=H*K;x.setTransform(K,0,0,K,0,0);if(!KITE)spell();if(on&&still)draw(6000)}

// Points that spell a word, read back from a hidden canvas
function dots(word,y,box,gap){
  const o=document.createElement("canvas"),q=o.getContext("2d",{willReadFrequently:true});o.width=W;o.height=H;
  let s=box;q.textAlign="center";q.textBaseline="middle";
  do q.font=`${s-=2}px "Rozha One",serif`;while(s>20&&q.measureText(word).width>W*.84);
  q.fillText(word,W/2,y);const d=q.getImageData(0,0,o.width,o.height).data,r=[];
  for(let j=0;j<o.height;j+=gap)for(let i=0;i<o.width;i+=gap)if(d[(j*o.width+i)*4+3]>120)r.push([i,j]);
  return r}
function spell(){
  const wide=W>H,y=H*(wide?.3:.2),a=dots("2027",y,H*(wide?.5:.2),wide?3:4).map(p=>[...p,0]),b=from?dots(from,H*.38,H*.085,2.5|0).map(p=>[...p,1]):[];
  targets=[...a,...b].map(([X,Y,n])=>{const an=rnd(0,TAU),r=rnd(40,190);return{X,Y,n,sx:W/2+Math.cos(an)*r,sy:(n?H*.38:y)+Math.sin(an)*r,d:rnd(0,500)+(n?1500:0),p:rnd(0,TAU)}})}

const ease=k=>1-Math.pow(1-Math.min(1,Math.max(0,k)),3);
const COL=["#ffc857","#ff6f91","#7ce0d3","#fff3d0","#ff8f4a"];
let shells=[],next=0;
function burst(X,Y,now){const col=COL[Math.random()*COL.length|0],n=46,v=rnd(60,120);shells.push({X,Y,now,col,bits:Array.from({length:n},(_,i)=>{const a=i/n*TAU,k=v*rnd(.55,1);return[Math.cos(a)*k,Math.sin(a)*k]})})}
const stars=Array.from({length:70},()=>[Math.random(),Math.random()*.6,rnd(.5,1.5),rnd(0,TAU)]);
function town(y){x.fillStyle="#060a26";x.beginPath();x.moveTo(0,y);
  const hill=[.05,.1,.13,.09,.06,.1,.16,.13,.07,.04,.08];hill.forEach((h,i)=>x.lineTo(i/(hill.length-1)*W,y-h*H*.55));x.lineTo(W,y);x.fill();
  const dome=(X,w)=>{x.beginPath();x.rect(X-w,y-w*2.2,w*2,w*2.2);x.moveTo(X-w,y-w*2.2);x.bezierCurveTo(X-w,y-w*3.5,X-w*.2,y-w*3.6,X,y-w*4.6);x.bezierCurveTo(X+w*.2,y-w*3.6,X+w,y-w*3.5,X+w,y-w*2.2);x.fill()};
  [[.12,13],[.22,9],[.7,10],[.8,16],[.91,9]].forEach(([a,w])=>dome(a*W,w));
  x.fillRect(.03*W,y-16,.27*W,16);x.fillRect(.63*W,y-20,.36*W,20);
  x.fillStyle="#ffcf6b";for(let i=0;i<7;i++)x.fillRect((.06+i*.033)*W,y-11,3,6);for(let i=0;i<9;i++)x.fillRect((.66+i*.036)*W,y-14,3,7)}
function night(T){
  const y=H*.8,g=x.createLinearGradient(0,0,0,y);g.addColorStop(0,"#070b2b");g.addColorStop(.6,"#1c1f63");g.addColorStop(1,"#6a2a6e");
  x.fillStyle=g;x.fillRect(0,0,W,H);
  for(const s of stars){x.globalAlpha=.4+.4*Math.sin(T/900+s[3]);x.fillStyle="#fff";x.fillRect(s[0]*W,s[1]*H,s[2],s[2])}x.globalAlpha=1;
  town(y);
  const w=x.createLinearGradient(0,y,0,H);w.addColorStop(0,"#4a2160");w.addColorStop(1,"#0a0e33");x.fillStyle=w;x.fillRect(0,y,W,H-y);
  x.fillStyle="#ffcf6b";for(let i=0;i<22;i++){x.globalAlpha=.12+.14*Math.sin(T/500+i*2);x.fillRect(((i*67)%100)/100*W,y+6+(i*41%100)/100*(H-y),rnd(16,20)+i,1.4)}x.globalAlpha=1;
  if(!on)return;
  const e=T-t0;
  if(!still&&T>next){burst(rnd(.1,.9)*W,rnd(.08,.5)*H,T);next=T+rnd(650,1300)}
  shells=shells.filter(s=>T-s.now<1700);
  for(const s of shells){const k=(T-s.now)/1700,r=ease(k);x.fillStyle=s.col;x.globalAlpha=Math.pow(1-k,1.4)*(e>1200?.55:1);
    for(const b of s.bits)for(let m=0;m<3;m++){const q=r-m*.05;if(q>0){x.beginPath();x.arc(s.X+b[0]*q,s.Y+b[1]*q+50*k*k,1.9-m*.5,0,TAU);x.fill()}}}
  x.globalAlpha=1;
  for(const p of targets){const k=(e-p.d)/1300;if(k<=0)continue;const q=ease(k);x.globalAlpha=still?1:.72+.28*Math.sin(T/260+p.p);x.fillStyle=p.n?"#fff6dd":"#ffc857";const r=p.n?1.15:1.9;x.beginPath();x.arc(p.sx+(p.X-p.sx)*q,p.sy+(p.Y-p.sy)*q,r,0,TAU);x.fill()}
  x.globalAlpha=1}

const PAIR=[["#d7263d","#ffc857"],["#0c6b5e","#fff1d6"],["#c01f5d","#ffb3c7"],["#2742b8","#ffd166"],["#f07818","#fff1d6"],["#6a2a9c","#8fe3d4"]];
const kites=Array.from({length:9},(_,i)=>({a:.08+(i*.37%1)*.84,b:.07+(i*.23%1)*.38,s:rnd(15,27),p:i*1.7,c:PAIR[i%PAIR.length]}));
function kite(X,Y,s,tilt,[a,b],name){x.save();x.translate(X,Y);x.rotate(tilt);
  x.fillStyle=a;x.beginPath();x.moveTo(0,-s);x.lineTo(s,0);x.lineTo(0,s);x.lineTo(-s,0);x.fill();
  x.fillStyle=b;x.beginPath();x.moveTo(0,-s);x.lineTo(s*.38,-s*.62);x.lineTo(0,-s*.24);x.lineTo(-s*.38,-s*.62);x.fill();
  x.beginPath();x.moveTo(0,s*.92);x.lineTo(s*.26,s*1.28);x.lineTo(-s*.26,s*1.28);x.fill();
  x.strokeStyle="rgba(40,15,10,.55)";x.lineWidth=Math.max(1,s*.022);x.beginPath();x.moveTo(0,-s);x.lineTo(0,s);x.moveTo(-s,0);x.quadraticCurveTo(0,-s*.55,s,0);x.stroke();
  if(name){const w=name.split(" "),m=Math.ceil(w.length/2),L=name.length>10&&w.length>1?[w.slice(0,m).join(" "),w.slice(m).join(" ")]:[name];let f=s*(L[1]?.3:.42);
    do x.font=`${f-=1}px "Rozha One",serif`;while(f>12&&L.some(n=>x.measureText(n).width>s*(L[1]?1.15:1.32)));
    x.textAlign="center";x.textBaseline="middle";x.lineWidth=5;x.lineJoin="round";x.strokeStyle=a;x.fillStyle="#fff6e0";
    L.forEach((n,i)=>{const y=s*.13+(i-(L.length-1)/2)*f*1.15;x.strokeText(n,0,y);x.fillText(n,0,y)})}
  x.restore()}
function day(T){
  const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,"#1879b8");g.addColorStop(.5,"#63b8d8");g.addColorStop(.84,"#ffe1a6");x.fillStyle=g;x.fillRect(0,0,W,H);
  x.fillStyle="#fff2c4";x.beginPath();x.arc(W*.84,H*.47,30,0,TAU);x.fill();
  const up=on?still?1:ease((T-t0)/2600):0,base=H*.9;
  for(const k of kites){const q=Math.max(.0,up),X=k.a*W+Math.sin(T/1400+k.p)*13,Y=(k.b*H+Math.cos(T/1100+k.p)*9)*q+(1-q)*(H*1.1);
    x.strokeStyle="rgba(255,255,255,.55)";x.lineWidth=.8;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(X*.7+W*.15,(Y+base)/2+40,k.a*W*.5+W*.25,base);x.stroke();kite(X,Y,k.s,Math.sin(T/900+k.p)*.22,k.c)}
  const s=Math.min(W*.3,H*.17),X=W/2+Math.sin(T/1700)*10,Y=(H*.3+Math.cos(T/1300)*8)*up+(1-up)*(H*1.3);
  x.strokeStyle="#fff";x.lineWidth=1.3;x.beginPath();x.moveTo(X,Y);x.quadraticCurveTo(W*.62,H*.66,W*.44,base);x.stroke();
  kite(X,Y,s,Math.sin(T/1200)*.09,PAIR[0],from||"पतंग");
  // rooftops
  x.fillStyle="#7b2545";[[0,.1,.22],[.2,.07,.2],[.38,.085,.2],[.56,.06,.2],[.74,.11,.28]].forEach(([a,h,w])=>{x.fillRect(a*W,H-h*H-H*.02,w*W,H);for(let i=0;i<w*W/14;i++)x.fillRect(a*W+i*14,H-h*H-H*.02-6,8,7)})}
function draw(T){x.clearRect(0,0,W,H);(KITE?day:night)(T)}
let live=false;function loop(T){if(!seen){live=false;return}live=true;draw(T);if(!still)requestAnimationFrame(loop);else live=false}
new IntersectionObserver(e=>{seen=e[0].isIntersecting;if(seen&&!live)requestAnimationFrame(loop)}).observe(c);
$("open").onclick=()=>{on=true;t0=performance.now();$("open").hidden=true;$("top").classList.remove("wait");if(!still&&!KITE)for(let i=0;i<4;i++)burst(rnd(.2,.8)*W,rnd(.1,.45)*H,t0+i*130);if(still)draw(t0+9000)};
addEventListener("resize",size);addEventListener("hashchange",()=>location.reload());
size();document.fonts.load('40px "Rozha One"',"2027 पतंग"+from).then(size);

const link=()=>location.origin+location.pathname+"#"+encodeURIComponent(clean($("name").value));
const text=()=>$("form").dataset.text+"\n"+link();
$("form").onsubmit=e=>{e.preventDefault();if(!clean($("name").value)){$("name").focus();return}window.open("https://wa.me/?text="+encodeURIComponent(text()),"_blank","noopener")};
$("copy").onclick=async()=>{if(!clean($("name").value)){$("name").focus();return}try{await navigator.clipboard.writeText(text());$("copy").textContent="Link copy ho gaya"}catch{$("copy").textContent="Copy nahi hua, WhatsApp wala button dabaiye"}};
