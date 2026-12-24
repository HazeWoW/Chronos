/* ===== CHRONOS – Wetter, Schnee, Tageslicht-Maschinen, Feierabend (Zeichnen) ===== */
const FILM={an:false,t:0,ruhig:false};
const JETZT=()=>FILM.an?FILM.t:Date.now();
let W0={art:"klar",st:0},SNL=0,umZ=-9,SNP=[];
function umgebungNeu(){if(zeit<umZ+.5&&!FILM.an)return;umZ=zeit;const t=JETZT();W0=FILM.an?{art:"klar",st:0}:wetter(t);SNL=schneeLage(t);if(!FILM.an)dunkelNeu();}
const TR=[];for(let i=0;i<170;i++)TR.push([wz(i,11),wz(i,12),wz(i,13),wz(i,14)]);
const mod=(a,b)=>((a%b)+b)%b;
let blitzT=99,blitzN=9,blitzP=[];
/* vorn=0: hinter dem Turm, vorn=1: davor */
function niederschlag(vorn){const{art,st}=W0;if(st<=0)return;const m=vorn?.45:1;
 if(art==="schnee"){cx.fillStyle="#eef2f8";for(let i=0;i<150*st*m;i++){const[a,b,c,d]=TR[i],z=.45+c*(vorn?1.1:.8),x=mod(a*(VW+60)+Math.sin(zeit*.7+d*9)*16+zeit*9*z-cam.x*cam.s*.35*z,VW+60)-30,y=mod(b*(VH+40)+zeit*(26+34*z)-cam.y*cam.s*.35*z,VH+40)-20,r=1+1.7*z;cx.globalAlpha=.35+.5*c;cx.beginPath();cx.arc(x,y,r,0,TAU);cx.fill();}cx.globalAlpha=1;}
 else if(art==="regen"||art==="gewitter"){const n=(art==="gewitter"?165:115)*st*m;cx.strokeStyle="rgba(176,200,216,.34)";cx.lineWidth=1.1;cx.beginPath();for(let i=0;i<n;i++){const[a,b,c]=TR[i],z=.7+c*.7,x=mod(a*(VW+80)-zeit*70*z-cam.x*cam.s*.35*z,VW+80)-40,y=mod(b*(VH+60)+zeit*560*z-cam.y*cam.s*.35*z,VH+60)-30;cx.moveTo(x,y);cx.lineTo(x-2.4*z,y+17*z);}cx.stroke();}
 else if(art==="laub"){for(let i=0;i<42*st*m;i++){const[a,b,c,d]=TR[i],z=.6+c*.8,x=mod(a*(VW+80)+zeit*46*z+Math.sin(zeit+d*8)*20-cam.x*cam.s*.35*z,VW+80)-40,y=mod(b*(VH+60)+zeit*30*z+Math.sin(zeit*1.6+d*7)*14-cam.y*cam.s*.35*z,VH+60)-30,w=zeit*(1+d*2)+i;cx.save();cx.translate(x,y);cx.rotate(w);cx.scale(1,.35+.65*Math.abs(Math.sin(w*1.3)));cx.fillStyle=["#b5602a","#c98a35","#8d3f22","#a87a2c"][i%4];cx.beginPath();cx.moveTo(-5*z,0);cx.quadraticCurveTo(0,-5*z,6*z,0);cx.quadraticCurveTo(0,5*z,-5*z,0);cx.fill();cx.restore();}}}
function wetterHinten(){const{art,st}=W0;if(st<=0||art==="klar")return;
 if(art!=="laub"){const d={wolken:.3,schnee:.26,regen:.36,nebel:.2,gewitter:.5}[art]*st;const g=cx.createLinearGradient(0,0,0,VH*.8);g.addColorStop(0,`rgba(46,49,57,${d*1.5})`);g.addColorStop(1,`rgba(70,72,80,${d*.4})`);cx.fillStyle=g;cx.fillRect(0,0,VW,VH);
  for(let i=0;i<7;i++){const w=200+i*45,X=mod(i*263+zeit*(5+i*1.5),VW+w*2)-w,Y=VH*(.03+(i%4)*.055);cx.fillStyle=`rgba(${art==="gewitter"?"34,35,44":"88,90,98"},${.3*st})`;for(let k=0;k<5;k++){cx.beginPath();cx.ellipse(X+k*w*.17,Y+Math.sin(k*2.2+i)*9,w*.18,22+k%2*10,0,0,TAU);cx.fill();}}}
 if(art==="gewitter"&&st>.5){blitzT+=DTB;if(blitzT>blitzN){blitzT=0;blitzN=11+Math.random()*16;blitzP=[];let x=VW*(.15+Math.random()*.7),y=VH*.07;while(y<VH*.5){blitzP.push(x,y);x+=(Math.random()-.5)*46;y+=14+Math.random()*26;}}
  if(blitzT<.5){const a=1-blitzT/.5;cx.fillStyle=`rgba(170,180,215,${.13*a})`;cx.fillRect(0,0,VW,VH);cx.strokeStyle=`rgba(226,232,255,${.75*a})`;cx.lineWidth=1.8;cx.beginPath();for(let i=0;i<blitzP.length;i+=2)i?cx.lineTo(blitzP[i],blitzP[i+1]):cx.moveTo(blitzP[0],blitzP[1]);cx.stroke();}}
 niederschlag(0);}
function wetterVorn(){const{art,st}=W0;if(st<=0||art==="klar"||art==="wolken")return;cx.setTransform(DPR,0,0,DPR,0,0);const hy=schirmY(0);if(hy>0){cx.save();
  if(art==="nebel"){cx.beginPath();cx.rect(0,0,VW,hy);cx.clip();for(let i=0;i<8;i++){const w=VW*(.7+wz(i,3)*.6),X=mod(i*181+zeit*(4+i*1.3)*(i%2?1:-1),VW+w)-w/2,Y=hy-Math.min(VH*.75,560*cam.s+120)*(.04+i*.12),h=60+90*cam.s;const g=cx.createRadialGradient(0,0,0,0,0,1);g.addColorStop(0,`rgba(168,172,176,${.17*st})`);g.addColorStop(1,"rgba(168,172,176,0)");cx.save();cx.translate(X,Y);cx.scale(w*.6,h);cx.fillStyle=g;cx.fillRect(-1,-1,2,2);cx.restore();}}
  else{const o=schirmY(hoechst()),l=schirmX(-506),r=schirmX(506);cx.beginPath();cx.rect(0,0,VW,hy);if(o<hy)cx.rect(l,o,r-l,hy-o);cx.clip("evenodd");niederschlag(1);}
  cx.restore();}weltT();}
/* Schnee, der liegen bleibt */
const SNART=new Set(["erker","speier","laterne","dachp","gaube","huelle","krone","mast"]);
function schneeListe(){SNP=[];for(let f=3;f<NT;f++)if(!istStollen(f))for(const q of PLAN[f])for(const p of q)if(SNART.has(p.t))SNP.push(p);}
function schicht(pts,d){const x0=weltX(-60),x1=weltX(VW+60);let ok=false;for(let i=0;i<pts.length;i+=2)if(pts[i]>x0&&pts[i]<x1)ok=true;if(!ok&&!(pts[0]<x0&&pts[pts.length-2]>x1))return;const w=d*SNL;if(w*cam.s<.35)return;cx.lineCap="round";cx.lineJoin="round";for(const[f,b,o]of[["#93a1b5",w,0],["#e9eef6",w*.78,-w*.16]]){cx.strokeStyle=f;cx.lineWidth=b;cx.beginPath();for(let i=0;i<pts.length;i+=2)i?cx.lineTo(pts[i],pts[i+1]-w*.35+o):cx.moveTo(pts[0],pts[1]-w*.35+o);cx.stroke();}cx.lineCap="butt";cx.lineJoin="miter";}
function schnee(){if(SNL<.04)return;const x0=weltX(0)-50,x1=weltX(VW)+50,y0=weltY(0)-40,y1=weltY(VH)+40;
 if(y1>-420){schicht([x0,-2,Math.min(KX-40,x1),-2],9);if(x1>KX+40)schicht([KX+40,-2,-560,-2],8);if(x1>600)schicht([600,-2,x1,-2],9);schicht([-1094,-122,-1040,-178,-936,-178,-882,-122],9);
  if(VOR||M("monta"))schicht([-1600,-106,-1568,-142,-1540,-106,-1508,-142,-1480,-106,-1448,-142,-1420,-106,-1400,-130,-1380,-106],7);const n=Math.min(6,2+Math.ceil(S.leute.length/3));for(let i=0;i<n;i++){const x=800+i*92;schicht([x+7,-12,x+38,-59,x+69,-12],6);}}
 const Y=kranY||0,L=(VOR?3:M("kran"))?560:210;if(Y>y0&&Y<y1){schicht([-890,Y-7,-760+L,Y-7],4);schicht([-784,Y-35,-736,Y-35],6);}
 let t=0;for(let f=0;f<UHR;f++)if(VOR||komplett(f,0))t=f;if(!VOR&&t<UHR-1&&S.q[t+1][0]===0&&S.q[t][0]>=PLAN[t][0].length)schicht([-498,BASE(t)-FH,498,BASE(t)-FH],7);
 for(const p of SNP){if(!p.da||p.x>x1||p.x+p.w<x0||p.y>y1||p.y+p.h<y0)continue;const{x,y,w,h}=p;
  if(p.t==="erker")schicht([x,y+18,x+w,y+18],5);else if(p.t==="speier")schicht(p.s<0?[x+6,y+6,x+w,y+3]:[x,y+3,x+w-6,y+6],4);else if(p.t==="laterne")schicht([x+4,y+17,x+9,y+9,x+15,y+9,x+20,y+17],3.4);else if(p.t==="gaube"){cx.save();malTeil(cx,p);cx.restore();schicht([x-4,y+36,x+w/2,y-5,x+w+4,y+36],7);}else if(p.t==="krone")schicht([x+12,y+9,x+22,y+9],4);
  else if(p.t==="huelle"){const X=p.a?x:x+w,P=[];for(let i=0;i<=9;i++){const a=p.a?-Math.PI/2+i*.13:-Math.PI/2-1.17+i*.13;P.push(X+Math.cos(a)*(w-3),y+h/2+Math.sin(a)*(h/2-3));}schicht(P,8);}
  else if(p.t==="dachp"){const a=dachB(y+h),b=dachB(y);cx.globalAlpha=Math.min(.86,SNL*.9);cx.beginPath();cx.moveTo(p.u0*b,y);cx.lineTo(p.u1*b,y);const n=4,yy=k=>y+h*(.66+.26*wz(p.i+k*7.3,p.a)),xx=k=>(p.u1+(p.u0-p.u1)*k/n);for(let k=0;k<=n;k++){const Y=yy(k),q=xx(k)*dachB(Y);if(!k)cx.lineTo(q,Y);else cx.quadraticCurveTo((xx(k-.5))*a,Y+h*.2,q,Y);}cx.closePath();cx.fillStyle=p.a%2?"#dfe6f0":"#e8edf5";cx.fill();cx.globalAlpha=1;}}}
/* Lagerfeuer am Zeltplatz */
const FEUER=1410;
function feuer(){if(weltX(VW)<FEUER-140)return;const an=FILM.an||nacht>.35||S.leute.some(p=>{const r=LR.get(p.id);return r&&r.ort==="feuer";});for(const[x,w]of[[FEUER-74,40],[FEUER+36,40]]){rbox(cx,x,-10,w,10,4,hz[2],hz[4]);kreis(cx,x+w-3,-5,4,hz[0],hz[4],.6);}for(let i=0;i<7;i++)kreis(cx,FEUER-15+i*5,-2,3.4,"#5a5148","#1b1713",.6);for(const a of[-.5,.5,0]){cx.save();cx.translate(FEUER,-4);cx.rotate(a);box(cx,-12,-3,24,5,hz[2],hz[4],.6);cx.restore();}
 if(an){for(const[h,w,f]of[[34,11,"#d9581c"],[25,8,"#ff9a30"],[14,5,"#ffe08a"]]){const q=Math.sin(zeit*9+h)*2.4;cx.beginPath();cx.moveTo(FEUER-w,-5);cx.quadraticCurveTo(FEUER-w,-h*.5,FEUER+q,-h-Math.sin(zeit*7+h)*3);cx.quadraticCurveTo(FEUER+w,-h*.5,FEUER+w,-5);cx.closePath();cx.fillStyle=f;cx.fill();}dampf(FEUER,-36,.7);}return an;}
/* Tageslicht-Maschinen */
function hoechsteFertig(){let t=-1;for(let f=3;f<UHR;f++)if(VOR||komplett(f,0))t=f;return t;}
function spiegelMal(){const n=VOR?4:M("spiegel");if(!n)return;const t=hoechsteFertig(),jt=JETZT(),so=sonne(jt),tag=hell(jt)&&!FILM.ruhig,w=tag?-Math.PI+(jt-so.auf)/(so.unter-so.auf)*Math.PI:-Math.PI/2;
 for(let i=0;i<n;i++){let x,y;if(t<3){x=-1032+i*30;y=-206;li(cx,x,-176,x,y,ms[2],3);}else{const f=3+Math.round((t-3)*(n>1?i/(n-1):1)),b=BASE(f);if(n>1&&t-3<n-1&&i>t-3){x=-1032+i*30;y=-206;li(cx,x,-176,x,y,ms[2],3);}else{x=-606;y=b-152;box(cx,x,y-2,108,5,gv(cx,y-2,5,ms),ms[4],.5);li(cx,x+34,y+2,-500,y+34,ms[2],3);kugelLichtS(-516,y,tag);}}
  const r=t<3||x<-700?13:23,a=Math.max(-Math.PI+.35,Math.min(-.35,w))*.62-Math.PI*.19;cx.save();cx.translate(x,y);cx.rotate(a+Math.PI/2);cx.beginPath();cx.moveTo(-r,-r*.34);cx.quadraticCurveTo(0,r*.62,r,-r*.34);cx.quadraticCurveTo(0,r*.18,-r,-r*.34);cx.closePath();const g=cx.createLinearGradient(-r,0,r,0);g.addColorStop(0,ms[2]);g.addColorStop(.45,tag?"#fff6cf":ms[1]);g.addColorStop(1,ms[2]);cx.fillStyle=g;cx.fill();cx.strokeStyle=ms[4];cx.lineWidth=.8;cx.stroke();li(cx,0,0,0,-r*.72,ms[1],1.6);kugel(cx,0,-r*.72,r*.13,ku);if(tag){cx.globalAlpha=.3+.12*Math.sin(zeit*2+i);poly(cx,[-r*.8,-r*.2,r*.8,-r*.2,0,-r*.75],"#ffe9a8");cx.globalAlpha=1;}cx.restore();kugel(cx,x,y,r*.2,ku);miniRad(cx,x,y,r*.32,9,ms);}}
function kugelLichtS(x,y,an){rbox(cx,x-9,y-12,18,24,5,gh(cx,x-9,18,ku),ku[4]);kreis(cx,x,y,4.4,an?"#ffd877":"#3a2413",ms[1],1.4);if(an)dampf(x,y-14,.35);}
function lichtRuhe(){if(VOR||FILM.an)return;const n=M("licht"),t=hoechsteFertig();for(let i=1;i<=n;i++){const m="licht"+i;if(S.jobs.some(j=>j.m===m&&stufeS(j)[0]!=="fertigen"))continue;const x=t<3?-888:-494,y=t<3?-24-(i-1)*27:BASE(Math.max(3,t-i+1))-70;const r=rollZu(m,x,y,-9);automat(m,r.x,r.y+16,r.y,1);}}
function lichtautomat(x,y,zu){const t=zeit;for(const s of[-1,1])for(let i=0;i<3;i++){const a=-.3+i*.5+(zu?.5:Math.sin(t*5+i)*.1),X=s*Math.cos(a)*(zu?9:15),Y=Math.sin(a)*13-3;li(cx,x+s*5,y,x+X,y+Y,ms[1],2);li(cx,x+X,y+Y,x+X+s*(zu?1:6),y+Y+9,ms[2],1.6);}
 const n=9,o=zu?.16:1;for(let i=0;i<n;i++){const a=-Math.PI/2+(i-(n-1)/2)*.36*o;cx.save();cx.translate(x,y-5);cx.rotate(a);cx.beginPath();cx.moveTo(6,0);cx.quadraticCurveTo(16,-5,27,0);cx.quadraticCurveTo(16,5,6,0);cx.fillStyle=zu?ku[2]:i%2?"#f3c65f":"#ffe6a0";cx.fill();cx.strokeStyle=ms[4];cx.lineWidth=.7;cx.stroke();cx.restore();}
 kugel(cx,x,y,9,ML.patina);kreis(cx,x,y,4.6,zu?"#2a1a0c":"#ffcf6b",ms[1],1.8);if(!zu)kreis(cx,x+Math.sin(t)*1.4,y,1.7,"#3a1c0a");}
/* Schlafen und Licht in den Wohnungen */
let DUNK={};function dunkelNeu(){DUNK={};if(VOR)return;const t=Date.now(),h=stunde(t),wach={},sch={};for(const p of S.leute)if(p.heim&&p.heim[0]==="w"){const r=LR.get(p.id),k=p.heim.slice(1).split("_").slice(0,2).join("_");if(r&&r.pose==="schlaf")sch[k]=1;else if(r&&r.frei&&!r.z&&"w"+k===p.heim.slice(0,k.length+1)&&r.f===+k.split("_")[0]&&Math.abs(r.x-FLATX[+k.split("_")[1]]-75)<80)wach[k]=1;}
 for(let f=4;f<8;f++)for(let r=0;r<4;r++){const k=f+"_"+r;if(!wach[k]&&(sch[k]||h>=22.5||h<5.5))DUNK[k]=1;}}
function dunkelMal(){for(const k in DUNK){const[f,r]=k.split("_").map(Number),b=BASE(f);if(!komplett(f,0))continue;cx.fillStyle="rgba(7,9,20,.56)";cx.fillRect(FLATX[r]+(r%2?5:0),b-186,r%2?146:150,172);}}
const imDunkel=p=>{if(p.f<4||p.f>7||!p.gl)return false;const x=p.x+p.w/2;for(let r=0;r<4;r++)if(x>=FLATX[r]&&x<FLATX[r]+156)return!!DUNK[p.f+"_"+r];return false;};
let OHNEHUT=false;
function schlafend(p){const b=bettPlatz(p);if(b.zelt){if(Math.sin(zeit*.8+p.id)>0)zzz(b.x+8,-46,p);return;}const x=b.falt?b.x+27:b.x,y=b.y;if(b.falt){box(cx,b.x-30,y,60,5,"#6f5a3c","#22140a",.6);for(const q of[-27,24])li(cx,b.x+q,y+5,b.x+q,y+14,ms[2],2);rbox(cx,b.x-29,y-5,14,6,3,"#d9cdb0","#7d725c",.5);}
 cx.save();cx.translate(x,y-4);cx.rotate(-Math.PI/2);OHNEHUT=true;figur(cx,0,0,p,"steh",0,1);OHNEHUT=false;cx.restore();const s=stoff(p.id),h=Math.sin(zeit*1.5+p.id)*.7;rbox(cx,x-35,y-12-h,37,13+h,5,s[0],s[1],.8);zzz(x-40,y-18,p);}
function zzz(x,y,p){if(cam.s<.55)return;cx.fillStyle="#cfd8ea";cx.textAlign="left";cx.textBaseline="alphabetic";for(let i=0;i<3;i++){const q=mod(zeit*.22+i/3+p.id*.13,1);cx.globalAlpha=Math.sin(q*Math.PI)*.8;cx.font=`italic ${7+q*6}px Georgia,serif`;cx.fillText("z",x+q*12+Math.sin(q*6)*2,y-q*24);}cx.globalAlpha=1;}
/* Wohin am Feierabend? */
function feierabendOrt(){const o=[];for(const f of[13,14,15,16])if(komplett(f,3)&&f<UHR)o.push(f);if(!o.length||Math.random()<.16)return{ort:"feuer",f:-1,x:FEUER+(Math.random()<.5?-1:1)*(38+Math.random()*32),pose:"sitz",d:50+Math.random()*120};
 const f=o[Math.floor(Math.random()*o.length)],s=Math.random()<.5?-1:1;return{ort:f,f,x:f===15?(Math.random()<.85?100+Math.floor(Math.random()*9)*29:-120-Math.random()*60):s*(100+Math.random()*275),pose:f===13?"trink":f===15?"sitzh":"steh",d:50+Math.random()*150};}
const ORTN={feuer:"sitzt am Lagerfeuer",13:"ist in der Taverne",14:"ist im Badehaus",15:"ist im Theater",16:"ist im Wintergarten"};
