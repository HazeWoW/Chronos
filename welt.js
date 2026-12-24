/* ===== CHRONOS – Spielbild ===== */
const cv=document.getElementById("welt"),cx=cv.getContext("2d",{alpha:false});
let DPR=1,VW=1,VH=1;const cam={x:-60,y:380,s:.3,vx:0,vy:0,ziel:null};
let VOR=false,LAUF=false,zeit=0,nacht=0,neuTeile=[],markiert=null,rundgang=false,lichter=[],dynT=[],wiederZeit=0;
const LS=15,KX=-660, GR=0;
const schirmX=x=>(x-cam.x)*cam.s+VW/2, schirmY=y=>(y-cam.y)*cam.s+VH/2, weltX=x=>(x-VW/2)/cam.s+cam.x, weltY=y=>(y-VH/2)/cam.s+cam.y;
/* Als Home-Bildschirm-App meldet iOS manchmal die Höhe ohne Statusleiste, dann bliebe unten ein Streifen frei */
function bildhoehe(){const app=navigator.standalone||matchMedia("(display-mode: standalone)").matches,h=innerHeight,s=screen.height;return app&&innerWidth<h&&s>h&&s-h<130?s:h;}
function groesse(){DPR=Math.min(2,window.devicePixelRatio||1);VW=innerWidth;VH=bildhoehe();document.documentElement.style.setProperty("--hoehe",VH+"px");cv.width=VW*DPR;cv.height=VH*DPR;cv.style.width=VW+"px";cv.style.height=VH+"px";}
/* --- Stand übernehmen --- */
function lauf(){for(const f of PLAN)for(const p of f[1])if(p.t==="gear")p.lauf=false;
 let e=PLAN[0][1].filter(p=>p.start);LAUF=e.every(p=>p.da);
 for(const f of PLAN)for(const p of f[1])if(p.t==="gear")p.lauf=p.da&&(p.drv?p.drv.lauf:LAUF);}
const LEUCHT=p=>p.gl||["stirn","ofen","herd","giess","glaso","tiegel","sauna"].includes(p.t);
function abgleich(){schneeListe();if(FILM.an)return;verteileBetten();const w=new Set(S.jobs.map(j=>j.f+"_"+j.p+"_"+j.i));dynT=[];lichter=[];
 for(let f=0;f<NT;f++)for(let ph=0;ph<PH.length;ph++)for(const p of PLAN[f][ph]){p.da=VOR||(p.i<S.q[f][ph]&&!w.has(f+"_"+ph+"_"+p.i));if(p.lay>1)dynT.push(p);if(LEUCHT(p))lichter.push(p);}
 dynT.sort((a,b)=>(a.dz||0)-(b.dz||0));lauf();KACH.clear();}
/* --- Kacheln für alles, was still steht --- */
const KACH=new Map(),KG=512;const FERN=()=>cam.s<.21,klein=p=>p.t==="gear"&&p.r<23;
function teileIn(lay,x0,y0,x1,y1,fn){for(let f=0;f<NT;f++){if(y1<PLAN[f].y0-50||y0>PLAN[f].y1+20)continue;for(const q of PLAN[f])for(const p of q)if((lay===4?klein(p):p.lay===lay)&&p.da&&p.x-14<x1&&p.x+p.w+14>x0&&p.y-14<y1&&p.y+p.h+14>y0)fn(p);}}
function kachelMal(e){const k=2**e.L,ws=KG/k,x0=e.ix*ws,y0=e.iy*ws;const l=[];teileIn(e.lay,x0,y0,x0+ws,y0+ws,p=>l.push(p));e.alt=false;e.leer=!l.length;if(!l.length){e.cv=null;return;}
 if(!e.cv){e.cv=document.createElement("canvas");e.cv.width=e.cv.height=KG;e.c=e.cv.getContext("2d");}
 const rg=p=>p.t==="aplatte"?-1:p.ph;l.sort((a,b)=>e.lay===4?a.dz-b.dz:rg(a)-rg(b));const c=e.c;c.setTransform(1,0,0,1,0,0);c.clearRect(0,0,KG,KG);c.setTransform(k,0,0,k,-x0*k,-y0*k);LO=k<.45;for(const p of l){c.save();if(e.lay===4)DY.gear(c,p,null,k);else malTeil(c,p);c.restore();}LO=false;}
function kacheln(lay,budget){const v=cam.s*DPR,L=Math.max(-3,Math.min(3,Math.ceil(Math.log2(v)-.3))),k=2**L,ws=KG/k;
 const X0=Math.max(-2750,weltX(0)),X1=Math.min(1820,weltX(VW)),Y0=Math.max(DACH(UHR)-130,weltY(0)),Y1=Math.min(BASE(0)+20,weltY(VH));if(X1<=X0||Y1<=Y0)return;
 for(let iy=Math.floor(Y0/ws);iy*ws<Y1;iy++)for(let ix=Math.floor(X0/ws);ix*ws<X1;ix++){const key=lay+"|"+L+"|"+ix+"|"+iy;let e=KACH.get(key);
  if(e)KACH.delete(key);else e={lay,L,ix,iy,neu:true,cv:null,alt:false};KACH.set(key,e);
  if((e.neu||e.alt)&&performance.now()<budget.t){kachelMal(e);e.neu=false;}
  if(!e.neu){if(e.cv&&!e.leer)cx.drawImage(e.cv,ix*ws,iy*ws,ws+.6/v,ws+.6/v);}
  else{budget.fehlt=true;for(let d=1;d<5;d++){const kk=2**(L-d),w2=KG/kk,jx=Math.floor(ix*ws/w2),jy=Math.floor(iy*ws/w2),g=KACH.get(lay+"|"+(L-d)+"|"+jx+"|"+jy);if(g&&!g.neu){if(g.cv&&!g.leer)cx.drawImage(g.cv,(ix*ws-jx*w2)*kk,(iy*ws-jy*w2)*kk,ws*kk,ws*kk,ix*ws,iy*ws,ws,ws);break;}}}
 }
 if(KACH.size>90)for(const[key,e]of KACH){if(KACH.size<=80)break;if(e.cv){e.cv.width=0;}KACH.delete(key);}}
function teilFertig(p){p.da=true;if(p.lay>1){lauf();if(!klein(p))return;}
 const la=p.lay>1?4:p.lay;for(const e of KACH.values()){if(e.lay!==la||e.neu)continue;const ws=KG/2**e.L;if(p.x-14<(e.ix+1)*ws&&p.x+p.w+14>e.ix*ws&&p.y-14<(e.iy+1)*ws&&p.y+p.h+14>e.iy*ws)e.alt=true;}}
/* --- Himmel, Stadt, Boden --- */
const RH=rng(4242),STADT=[],STEINE=[],STERNE=[];
{let x=-3200;while(x<3200){const w=60+RH()*130,h=90+RH()*320;STADT.push([x,w,h,Math.floor(RH()*4),RH()]);x+=w*(.75+RH()*.4);}for(let i=0;i<150;i++)STEINE.push([-1700+RH()*3400,30+RH()*1300,3+RH()*12,RH(),RH()]);for(let i=0;i<110;i++)STERNE.push([RH(),RH(),RH()]);for(let i=0;i<55;i++)STEINE.push([i%3?-1700-RH()*1200:1700+RH()*500,30+RH()*1300,3+RH()*12,RH(),RH()]);}
function himmel(){const jt=JETZT(),so=sonne(jt),amTag=hell(jt);nacht=FILM.an&&FILM.ruhig?.45:Math.max(0,Math.min(1,.5-sonnenhoehe(jt)/11));umgebungNeu();
 const mix=(a,b)=>`rgb(${a.map((v,i)=>Math.round(v+(b[i]-v)*nacht)).join(",")})`;const g=cx.createLinearGradient(0,0,0,VH);g.addColorStop(0,mix([52,54,60],[24,27,36]));g.addColorStop(.6,mix([98,80,64],[48,42,46]));g.addColorStop(1,mix([134,98,64],[82,58,42]));cx.fillStyle=g;cx.fillRect(0,0,VW,VH);
 if(nacht>.3)for(const q of STERNE){cx.fillStyle=`rgba(255,236,200,${(nacht-.3)*(.25+.5*q[2])*(.7+.3*Math.sin(zeit*1.3+q[2]*40))})`;cx.fillRect(q[0]*VW,q[1]*VH*.7,1.3+q[2],1.3+q[2]);}
 const fr=FILM.an&&FILM.ruhig?.7:amTag?(jt-so.auf)/(so.unter-so.auf):jt>=so.unter?(jt-so.unter)/(TAGMS-(so.unter-so.auf)):1-(so.auf-jt)/(TAGMS-(so.unter-so.auf)),hx=VW*(.07+.86*fr-cam.x*.00004),hy=VH*(.3-.15*Math.sin(Math.PI*fr))-(cam.y-200)*cam.s*.04;const gg=cx.createRadialGradient(hx,hy,2,hx,hy,90);gg.addColorStop(0,nacht>.5?"rgba(230,225,205,.35)":"rgba(255,214,150,.45)");gg.addColorStop(1,"rgba(255,214,150,0)");cx.fillStyle=gg;cx.fillRect(hx-90,hy-90,180,180);kreis(cx,hx,hy,17,nacht>.5?"#d9d2bd":"#f3cf94");if(nacht>.5){kreis(cx,hx-5,hy-3,3.4,"rgba(120,112,96,.4)");kreis(cx,hx+5,hy+5,4.5,"rgba(120,112,96,.35)");}
 for(let i=0;i<5;i++){const w=240+i*60,X=((i*331+zeit*(3+i))%(VW+w*2))-w,Y=VH*(.08+i*.085);cx.fillStyle=`rgba(${nacht>.5?"60,58,64":"150,130,112"},.13)`;for(let k=0;k<4;k++){cx.beginPath();cx.ellipse(X+k*w*.2,Y+Math.sin(k*2+i)*7,w*.22,13+k%2*7,0,0,TAU);cx.fill();}}
 // Stadt in der Ferne
 const hz0=schirmY(0),k=Math.max(.16,cam.s*.62);for(const e of[0,1]){cx.fillStyle=mix(e?[58,48,44]:[82,68,58],e?[30,26,28]:[46,40,42]);for(let i=e;i<STADT.length;i+=2){const[x,w,h,t,r]=STADT[i],X=VW/2+(x-cam.x*(e?.42:.3))*k,W=w*k,Hh=h*k*(e?.72:1.15);if(X+W<0||X>VW||hz0-Hh>VH)continue;cx.fillRect(X,hz0-Hh,W,Hh+4);if(t===0){cx.beginPath();cx.moveTo(X,hz0-Hh);cx.lineTo(X+W/2,hz0-Hh-W*.7);cx.lineTo(X+W,hz0-Hh);cx.fill();}else if(t===1){cx.fillRect(X+W*.2,hz0-Hh*1.45,W*.14,Hh*.5);cx.fillRect(X+W*.6,hz0-Hh*1.3,W*.14,Hh*.4);}else if(t===2){cx.beginPath();cx.arc(X+W/2,hz0-Hh,W*.42,Math.PI,0);cx.fill();cx.fillRect(X+W/2-1,hz0-Hh-W*.8,2,W*.5);}
   if(e){const f=cx.fillStyle;cx.fillStyle=`rgba(255,190,96,${.1+.3*nacht})`;for(let q=0;q<5;q++)if((r*97*(q+1))%1>.4)cx.fillRect(X+W*(.15+.16*q),hz0-Hh*(.3+((r*31*(q+2))%1)*.55),Math.max(1,3*k*2),Math.max(1,4*k*2));cx.fillStyle=f;}}}
 // Luftschiff
 const lx=((zeit*7)%(VW+260))-130,ly=VH*.2-cam.y*cam.s*.03;cx.save();cx.translate(lx,ly);cx.globalAlpha=.75;cx.scale(1,.36);kreis(cx,0,0,40,mix([112,78,54],[52,40,36]),"rgba(0,0,0,.4)",1);cx.restore();cx.fillStyle=mix([70,50,36],[30,24,22]);cx.fillRect(lx-12,ly+17,24,6);cx.fillRect(lx-46,ly-7,9,14);wetterHinten();}
function weltT(){cx.setTransform(DPR*cam.s,0,0,DPR*cam.s,DPR*(VW/2-cam.x*cam.s),DPR*(VH/2-cam.y*cam.s));}
function boden(){const x0=weltX(0),x1=weltX(VW),y1=weltY(VH);if(y1<0)return;const g=cx.createLinearGradient(0,0,0,1300);g.addColorStop(0,"#3a2a1e");g.addColorStop(.25,"#2c2019");g.addColorStop(1,"#15110f");cx.fillStyle=g;cx.fillRect(x0,0,x1-x0,Math.max(1,y1));
 for(const[y,f]of[[150,"rgba(120,82,48,.16)"],[410,"rgba(70,74,82,.2)"],[700,"rgba(110,60,38,.16)"]]){cx.fillStyle=f;cx.beginPath();cx.moveTo(x0,y+60);for(let i=0;i<=16;i++){const X=x0+(x1-x0)*i/16;cx.lineTo(X,y+Math.sin(X*.006+y)*16);}cx.lineTo(x1,y+60);cx.fill();}
 for(const[x,y,r,a,b]of STEINE){if(x<x0-20||x>x1+20||y>y1+20)continue;if(b>.86)miniRad(cx,x,y,r,10,["","#5b4228","","#2a1d12","#120c08"]);else poly(cx,[x-r,y,x-r*.4,y-r*.7,x+r*.7,y-r*.5,x+r,y+r*.3,x,y+r*.7],a>.5?"#4a3f36":"#382c24","#1a130e",.8);}
 cx.fillStyle="#54402c";cx.fillRect(x0,-3,x1-x0,6);
 if(SNL>.04){cx.fillStyle="rgba(222,229,240,"+SNL*.5+")";cx.fillRect(x0,-3,x1-x0,3);}
 // Baugrube und Förderschacht
 box(cx,-552,-2,1148,784,"#120e0c");for(const x of[-552,590]){for(let y=0;y<780;y+=26)box(cx,x-4,y,12,24,"#5e4027","#22140a",.8);}box(cx,-556,776,1156,10,"#5a5148","#1b1713");
 box(cx,KX-28,-2,56,784,"#0f0c0a");for(const q of[-32,26])for(let y=0;y<780;y+=30)box(cx,KX+q,y,6,28,"#6b4a2c","#22140a",.8);for(let y=40;y<780;y+=65)li(cx,KX-28,y,KX+28,y,"#4a331f",3);
 if(VOR||S.q[RAD][0]>0){const b=BASE(RAD);box(cx,582,b-92,62,78,"#120e0c");box(cx,580,b-98,64,7,"#6b4a2c","#22140a");box(cx,556,b-14,88,6,"#6b4a2c","#22140a");for(const q of[584,614])box(cx,q,b-92,5,78,"#5e4027","#22140a",.7);}
 // Steigleitern, Bohle über dem Schacht, Bretter zum Turm
 for(const s of VOR||S.q[NF][0]>0?[1,-1]:[1])schachtleiter(KX+s*LS);box(cx,KX-36,-4,72,4,"#7a5230","#1a100a");
 for(let f=1;f<3;f++)if(VOR||S.q[f][0]>0)box(cx,-556,BASE(f)-14,58,4,"#7a5230","#1a100a");
 for(let f=0;f<3;f++){const b=BASE(f);box(cx,KX+28,b-84,84,70,"#120e0c");box(cx,KX+26,b-90,88,7,"#6b4a2c","#22140a");box(cx,KX+26,b-14,88,6,"#6b4a2c","#22140a");for(const q of[34,96])box(cx,KX+q,b-84,5,70,"#5e4027","#22140a",.7);}
}
function schachtleiter(x){const o=Math.max(-26,weltY(-20)),u=Math.min(780,weltY(VH+20));if(u<=o||x<weltX(-20)||x>weltX(VW+20))return;for(const q of[-10,7])box(cx,x+q,o,3,u-o,ML.bronze[1],ML.bronze[4],.4);cx.fillStyle=hz[0];for(let y=Math.ceil((o+26)/9)*9-26;y<u;y+=9)cx.fillRect(x-8,y,16,2);}
function blaupause(){if(!S.cfg.blaupause||VOR)return;cx.save();const F="rgba(150,205,215,";cx.lineWidth=Math.max(1.2,1/cam.s*.8);cx.strokeStyle=F+".3)";
 for(let f=0;f<UHR;f++){if(S.q[f][0]>=PLAN[f][0].length)continue;const b=BASE(f);cx.strokeRect(-500,b-260,1000,260);cx.beginPath();for(const x of[-400,-75,75,400]){cx.moveTo(x,b);cx.lineTo(x,b-260);}cx.moveTo(-500,b-190);cx.lineTo(500,b-190);cx.stroke();cx.setLineDash([6,6]);for(let i=0;i<6;i++)for(const s of[-1,1]){cx.beginPath();cx.arc(s*(100+i*66),b-226,28,0,TAU);cx.stroke();}cx.beginPath();cx.arc(0,b-226,52,0,TAU);cx.stroke();cx.setLineDash([]);}
 for(let f=NF;f<NT;f++){if(!offenEt(f)||steht(f))continue;const[x,w,h]=EXR[f];cx.strokeRect(x,BASE(f)-h,w,h);}
 // Uhr
 if(S.q[UHR][0]<PLAN[UHR][0].length){const b=BASE(UHR);cx.strokeStyle=F+".2)";cx.strokeRect(-500,b-260,1000,260);cx.strokeRect(-440,b-1134,880,860);cx.strokeRect(-460,b-1354,920,220);for(const r of[384,340,262,90])kreis(cx,0,UH.cy,r,null,F+".26)",cx.lineWidth);cx.beginPath();for(const s of[-1,1])for(let k=0;k<=14;k++){const y=UH.top-k/14*620,x=s*dachB(y);k?cx.lineTo(x,y):cx.moveTo(x,y);}cx.stroke();zifferblatt(cx,0,UH.cy,380,null,F+".45)");}
 cx.restore();}
/* --- Leute --- */
const LR=new Map();const HUETE=["zyl","kappe","melone","brille","zopf"];
function figur(c,x,y,p,pose,t,ri){const r=rng(p.id*31+7),mant=["#6e2f28","#2f4a48","#5b4526","#3b3452","#4c4f56","#6a4a2c"][Math.floor(r()*6)],hos=["#2a241f","#3a3230","#22282e"][Math.floor(r()*3)],haut=["#e8bd95","#c98f62","#8d5a3a","#f0cfb0"][Math.floor(r()*4)],hut=OHNEHUT?"":p.fr?(r()<.5?"zopf":HUETE[Math.floor(r()*4)]):HUETE[Math.floor(r()*4)];
 c.save();c.translate(x,y);c.scale((ri||1)*.92,.92);const g=pose==="geh"?Math.sin(t*9+p.id):pose==="kletter"?Math.sin(t*7+p.id):0;
 c.lineCap="round";if(pose==="sitz"||pose==="sitzh"){const u=pose==="sitz"?11:2;c.translate(0,u);li(c,0,-20,9,-19,hos,5);li(c,9,-19,9,-u-1,hos,5);box(c,7,-u-2.4,7,3,"#1a120c");}else{li(c,-2,-20,-2+g*6,-1,hos,5);li(c,2,-20,2-g*6,-1,hos,5);box(c,-4+g*6,-2.4,7,3,"#1a120c");box(c,-g*6,-2.4,7,3,"#1a120c");}
 poly(c,p.fr?[-6,-40,6,-40,9.5,-14,-9.5,-14]:[-6.5,-40,6.5,-40,7,-17,-7,-17],mant,"#130c08",.8);box(c,-7,-24.5,14,2.6,"#3a2413");box(c,-1.6,-25,3.2,3.4,ms[1]);for(let i=0;i<3;i++)kreis(c,2,-36+i*4,.8,ms[1]);
 let a=pose==="bau"?-1.2+Math.sin(t*8+p.id)*.7:pose==="trag"?-1.4:pose==="kletter"?-2+g*.5:pose==="trink"?-.75+Math.max(0,Math.sin(t*.9+p.id*2)-.6)*-1.1:pose==="sitz"||pose==="sitzh"?.45+Math.sin(t*.8+p.id)*.1:g*.5+.9;const hx=2+Math.cos(a)*13,hy=-36+Math.sin(a)*13+(pose==="trag"?2:0);li(c,1,-37,hx,hy,mant,4.4);kreis(c,hx,hy,2.2,haut);
 if(pose==="trink"){box(c,hx-1,hy-6,6,7,ku[1],ku[4],.5);box(c,hx-1,hy-7.4,6,2,"#efe6cf");}if(pose==="bau"){c.save();c.translate(hx,hy);c.rotate(a+.9);li(c,0,0,0,-11,hz[1],1.8);box(c,-4,-14,9,5,ML.stahl[1],"#111",.5);c.restore();}
 kreis(c,0,-46,6.2,haut,"#2a170c",.6);if(p.fr){c.fillStyle="#4a2a16";c.beginPath();c.arc(-1,-47,6.6,Math.PI*.6,Math.PI*1.7);c.fill();if(hut==="zopf")kreis(c,-6,-44,3,"#4a2a16");}else if(p.id%2){c.fillStyle="#3a2416";c.beginPath();c.arc(1.5,-43.5,4.2,0,Math.PI);c.fill();}
 kreis(c,3.2,-47,.9,"#1a0f08");if(hut==="zyl"){box(c,-7.5,-52,15,2,"#17110f");box(c,-5,-62,10,10,"#201815","#000",.5);box(c,-5,-55,10,2,mant);kreis(c,2.6,-54,1.8,null,ms[1],.9);}else if(hut==="kappe"){c.beginPath();c.arc(0,-49,6.8,Math.PI,0);c.fillStyle=mant;c.fill();box(c,2,-50,8,1.8,"#17110f");}else if(hut==="melone"){box(c,-8,-51.5,16,1.8,"#2b1c12");c.beginPath();c.arc(0,-51.5,5.6,Math.PI,0);c.fillStyle="#3b2617";c.fill();}
 if(hut==="brille"||hut==="zopf"){box(c,-6,-51.5,12,2,"#3a2413");kreis(c,1.2,-50.5,2.2,"#8fd6c4",ms[1],1.1);kreis(c,5.2,-50.5,2.2,"#8fd6c4",ms[1],1.1);}
 c.restore();c.lineCap="butt";}
const hoehe=f=>f<0?0:BASE(f)-14;
/* Trägt der Boden dort schon? */
const traegt=f=>f<0||VOR||(f<NF?f===0||komplett(f-1,0):S.q[f][0]>0);
function wandern(dt){const da=[-1];for(let f=0;f<NT;f++)if(!istStollen(f)&&f!==AUS&&f!==BAHN&&(VOR||komplett(f,0)))da.push(f);const besch=new Set(),soll=new Map();for(const j of S.jobs){const jr=j.r||1,a=(j.d-j.tr)*.28-j.t-VS*jr;j.c.forEach((i,k)=>{const q=LR.get(i);if(a>0)soll.set(i,[-930-k*24,a/jr/(S.cfg.tempo/100),1]);else if(q&&q.f!==j.f&&-a>j.tr&&!istStollen(j.f)&&!istStollen(q.f)&&traegt(j.f)){const t=PLAN[j.f][j.p][j.i];soll.set(i,[istAnbau(j.f)?Math.max(EXR[j.f][0]+20,Math.min(EXR[j.f][0]+EXR[j.f][1]-20,t.x+t.w/2)):Math.max(-470,Math.min(470,t.x+t.w/2)),20,1,j.f]);}else besch.add(i);});}const mt=Date.now();S.forsch.filter(e=>tueftelt(e)&&!e.pause).forEach((e,i)=>soll.set(e.p,[672+i*82,1e9,i?-1:1]));
 for(const p of S.leute){let r=LR.get(p.id);if(!r){r={x:700+(p.id*53)%330,y:0,f:-1,z:null,w:Math.random()*4,ri:1,pose:"steh",la:lage(p,mt),laZ:zeit+1};if(!VOR&&!soll.has(p.id)){const o=r.la==="schlaf"?bettPlatz(p):r.la==="frei"?(r.o=feierabendOrt()):null;if(o&&(o.f<0||komplett(o.f,0))){r.f=o.f;r.x=o.x;r.y=hoehe(o.f);r.ort=o.ort;if(o.f===AUS){r.y=EBEN2[4];r.s=2;}}}LR.set(p.id,r);}if(!(r.laZ>zeit)){const l=lage(p,mt);if(l!==r.la){r.o=null;r.ort=null;if(!r.hoch&&r.z&&r.f===r.z.f)r.z=null;}r.la=l;r.laZ=zeit+1;}r.frei=!besch.has(p.id);if(!r.frei)continue;let v=dt*46;if(seilfahrt(p,r,v,soll.has(p.id)))continue;
  if(!traegt(r.f)||r.z&&!traegt(r.z.f)){r.f=-1;r.y=0;r.x=640+Math.random()*400;r.z=null;r.hoch=false;r.w=1+Math.random()*5;}
  const hy=hoehe(r.f);const sx=steigX(r.f);if(r.hoch&&sx!=null&&r.lv<hy-40&&r.y<hy-1){const lv=r.lv;if(Math.abs(r.x-sx)>v*1.6){if(r.y<lv-v*1.8){r.y+=v*1.8;r.pose="kletter";continue;}r.y=lv;r.ri=r.x<sx?1:-1;r.x+=r.ri*v*1.6;r.pose="geh";continue;}r.x=sx;}
  if(r.hoch&&r.y!=null){if(Math.abs(r.y-hy)>v*1.8){r.y+=Math.sign(hy-r.y)*v*1.8;r.pose="kletter";continue;}r.y=hy;r.hoch=false;}
  const so=soll.get(p.id);if(so&&so[3]!==undefined){r.z={f:so[3],x:so[0]};r.ort=null;v=dt*340;}
  else if(so){if(r.f<0&&Math.abs(r.x-so[0])<1){r.z=null;r.pose="bau";r.ri=so[2];r.w=2;continue;}r.z={f:-1,x:so[0]};const lx=(komplett(3,0)||VOR)&&!istStollen(r.f)?-448:istStollen(r.f)?KX-LS:KX+LS,weg=r.f<0?Math.abs(r.x-so[0]):Math.abs(r.x-lx)+Math.abs(r.y)+Math.abs(lx-so[0]);v=dt*Math.max(60,Math.min(420,weg/Math.max(.3,so[1]-.5)));}
  else if(!VOR&&r.la==="schlaf"){const b=bettPlatz(p);if(r.f===b.f&&Math.abs(r.x-b.x)<1&&Math.abs(r.y-hoehe(b.f))<1){r.x=b.x;r.z=null;r.pose="schlaf";continue;}if(b.f<0||komplett(b.f,0)){r.z={f:b.f,x:b.x};v*=1.7;}}
  else if(!VOR&&r.la==="frei"){if(!r.o){r.o=feierabendOrt();r.ort=null;}const o=r.o;if(r.f===o.f&&Math.abs(r.x-o.x)<1&&Math.abs(r.y-hoehe(o.f))<1){r.z=null;r.ort=o.ort;r.pose=o.pose;if(o.ort==="feuer")r.ri=r.x<FEUER?1:-1;else if(o.f===15)r.ri=-1;o.d-=dt;if(o.d<0)r.o=null;continue;}r.ort=null;r.z=o.f===AUS?{f:6,x:486-(p.id%6)*13}:{f:o.f,x:o.x};v*=1.5;}
  if(!r.z){r.pose="steh";r.w-=dt;if(r.w<=0){const frz=da.filter(f=>f>12&&f<UHR);const f=Math.random()<.4?r.f:frz.length&&Math.random()<.4?frz[Math.floor(Math.random()*frz.length)]:da[Math.floor(Math.random()*da.length)];r.z={f,x:f<0?620+Math.random()*420:f===RAD?670+Math.random()*350:istAnbau(f)?530+Math.random()*180:(Math.random()<.5?-1:1)*(95+Math.random()*285)};}continue;}
  if(r.f!==r.z.f&&amBoden(r.f)&&amBoden(r.z.f)){r.f=r.z.f;r.y=0;if(so&&so[3]===r.f&&Math.abs(r.x-r.z.x)<=v){r.z=null;r.frei=false;continue;}}if(istStollen(r.f)&&r.z.f>=0)r.z={f:-1,x:640+Math.random()*300};const z=r.z;const lx=istStollen(r.f)?KX-LS:(r.f<0||z.f<0)&&!komplett(3,0)&&!VOR?KX+LS:-448;const zx=r.f===z.f?z.x:lx;
  if(Math.abs(r.x-zx)>v){r.ri=zx>r.x?1:-1;r.x+=r.ri*v;r.pose="geh";}
  else if(r.f!==z.f){r.x=lx;const zy=hoehe(z.f);r.pose="kletter";if(Math.abs(r.y-zy)>v)r.y+=Math.sign(zy-r.y)*v;else{r.y=zy;r.f=z.f;if(so&&so[3]===r.f)r.frei=false;}}
  else{r.x=z.x;r.z=null;r.w=3+Math.random()*12;}}}
const amBoden=f=>f<0||f===AUS||f===BAHN;
/* Feierabend auf dem Aussichtsturm: r.s 1 = Hinfahrt, 2 = oben, 3 = Rückfahrt */
const KABPL=4;
function seilfahrt(p,r,v,ruf){const o=r.o,hin=o&&o.f===AUS&&r.la==="frei"&&!ruf&&!VOR;if(!r.s&&!hin)return false;
 const k=kabine(),off=(p.id%4-1.5)*11,drin=()=>{r.x=k.x+off;r.y=k.y-8;r.pose="steh";},voll=()=>{let n=0;for(const q of LR.values())if(q.ein)n++;return n>=KABPL;};
 const geh=X=>{const w=DTB*62;if(Math.abs(r.x-X)<=w){r.x=X;return true;}r.ri=X>r.x?1:-1;r.x+=r.ri*w;r.pose="geh";return false;};
 if(!r.s&&(r.hoch||r.f!==6||Math.abs(r.x-(486-(p.id%6)*13))>2))return false;
 if(!r.s)r.s=.5;r.z=null;r.hoch=false;
 if(r.s===.5||r.s===2.5){const L=r.s===.5;r.f=L?6:AUS;r.y=EBEN2[4];if(L&&!hin){r.ein=false;if(geh(486))r.s=0;return true;}
  if(!r.ein){if(geh(L?486-(p.id%6)*13:1566+(p.id%4)*11)){r.pose="steh";r.ri=L?1:-1;}if((L?k.li:k.re)&&!voll())r.ein=true;return true;}
  if(!k.da||k.links!==L){r.ein=false;return true;}if(geh(k.x+off))r.s=L?1:3;return true;}
 if(r.s===1||r.s===3){drin();if(r.s===1?!k.links&&k.da:k.links){r.s=r.s===1?2:4;r.ein=false;r.f=r.s===2?AUS:6;}return true;}
 r.y=EBEN2[4];if(r.s===4){r.f=6;if(geh(486)){r.s=0;r.o=null;}return true;}
 r.f=AUS;if(!hin||o.d<0){r.ort=null;r.s=2.5;return true;}
 if(geh(o.x)){r.pose="steh";r.ort="aussicht";o.d-=DTB;r.ri=(p.id+Math.floor(zeit/14))%2?1:-1;}return true;}
/* --- Baustelle --- */
function mini(c,p,x,y,gr){const s=Math.min(gr/p.w,gr/p.h,1);c.save();c.translate(x-(p.x+p.w/2)*s,y-(p.y+p.h)*s);c.scale(s,s);malTeil(c,p,{s:1,t:zeit},1);c.restore();}
function funken(c,x,y,n){for(let i=0;i<n;i++){const q=(zeit*1.7+i*.37)%1,a=i*2.4;c.fillStyle=`rgba(255,${200-q*110|0},80,${1-q})`;c.fillRect(x+Math.cos(a)*q*18,y+Math.sin(a)*q*9+q*q*22,1.6,1.6);}}
let kranC=[-1,0];function hoechst(){let t=0;for(let f=0;f<NF;f++)if(VOR||S.q[f][0]>0)t=f;if(t<UHR)return BASE(t)-FH;const n=VOR?1e6:begonnen();if(kranC[0]===n)return kranC[1];let y=BASE(UHR)-FH;for(let p=0;p<7;p++){const q=PLAN[UHR][p],m=VOR?q.length:S.q[UHR][p];for(let i=0;i<m;i++)y=Math.min(y,q[i].y);}kranC=[n,y];return y;}
function kranOben(){return Math.min(-230,hoechst()-150);}
let kranY=null;
const WAND=m=>m.startsWith("spinne")||m.startsWith("licht");
function baustelle(dt){const ky=kranOben();kranY=kranY==null?ky:kranY+(ky-kranY)*Math.min(1,dt*.6);const kl=VOR?3:M("kran"),m=ML[kl>1?"messing":"eisen"];
 // Kran
 const X=-760,Y=kranY;box(cx,X-40,-26,80,26,"#4a3626","#1a100a");for(const q of[-26,0,26])kreis(cx,X+q,-4,9,ML.eisen[2],"#000");for(const q of[-15,12])box(cx,X+q,Y,5,-Y-20,gh(cx,X+q,5,m),m[4],.6);cx.strokeStyle=m[2];cx.lineWidth=2;cx.beginPath();for(let y=Y;y<-40;y+=26){cx.moveTo(X-12,y);cx.lineTo(X+14,y+26);cx.moveTo(X+14,y);cx.lineTo(X-12,y+26);}cx.stroke();
 const L=kl?560:210;poly(cx,[X-130,Y-6,X+L,Y-6,X+L,Y,X+10,Y+14,X-130,Y+4],m[2],m[4]);cx.strokeStyle=m[1];cx.lineWidth=1.8;cx.beginPath();cx.moveTo(X-120,Y-6);cx.lineTo(X,Y-60);cx.lineTo(X+L-8,Y-6);for(let q=20;q<L-20;q+=30){cx.moveTo(X+q,Y-6);cx.lineTo(X+q+15,Y-6-Math.max(4,48*(1-q/L)));cx.lineTo(X+q+30,Y-6);}cx.stroke();
 rbox(cx,X-132,Y-4,40,30,3,"#4b4136","#14100c");box(cx,X-24,Y-34,48,30,gv(cx,Y-34,30,m),m[4]);box(cx,X-16,Y-28,18,16,"#ffcf7a",m[3]);miniRad(cx,X+14,Y-16,9,12,ku);if(kl)dampf(X-14,Y-40,.5);
 // Förderband, Werkhütte
 const bl=VOR||M("band");box(cx,-900,-22,212,5,bl?"#2b2320":"#7a5230","#130c08");for(let x=-890;x<-690;x+=33){li(cx,x,-18,x,0,"#4a3420",3);if(bl){cx.save();cx.translate(x,-14);cx.rotate(zeit*2.4);miniRad(cx,0,0,6,8,ms);cx.restore();}}
 huette();montage();lagerplatz();lager2();if(!(VOR||steht(BAHN)))wagen();
 // Schachtkorb: Weg der Last ohne Sprünge
 let aktiv=false;const ein=(a,b,q)=>a+(b-a)*weichS(q);
 for(const j of S.jobs){const st=stufeS(j);if(st[0]!=="transport"||VOR)continue;const p=PLAN[j.f][j.p][j.i],fy=STAND(p),q=st[1],zx=j.f<NF?Math.max(-575,Math.min(575,p.x+p.w/2)):p.x+p.w/2;let lx,ly,wx,wy,pose="steh";
   if(amBoden(j.f)){const sx=1660,zq=j.f===BAHN||fy>-5?1:.6;wy=0;if(q<zq){wx=ein(-905,zq<1?sx:zx,q/zq);pose="geh";}else if(q<.93){wx=sx;wy=fy*(q-.6)/.33;pose="kletter";}else{wx=ein(sx,zx,(q-.93)/.07);wy=fy;pose="geh";}lx=wx+3;ly=wy-(j.m?34:52);}else
   if(q<.2){const e=q/.2;lx=-895+e*(KX+8+895);ly=-23;wx=Math.min(lx-24,KX-32);wy=0;pose="geh";}
   else if(q<.6){const e=(q-.2)/.4,y=weichS(e)*fy,h=Math.min(1,e/.08);lx=KX+8;ly=y-23*(1-h);wx=ein(KX-32,KX-12,h);wy=y;aktiv=true;korbY=y;korb(y);}
   else{const e=(q-.6)/.4,h=Math.min(1,e/.12);wx=ein(KX-12,zx,e);wy=fy;lx=ein(KX+8,wx+3,h);ly=fy-(j.m?34:52)*weichS(h);pose="geh";steg(j.f,fy);}
   if(j.m){automat(j.m,wx,wy,WAND(j.m)?wy-16:j.m.startsWith("kran")?wy-70:null);AR.set(j.m,{x:wx,y:wy-(WAND(j.m)?16:40),f:j.f});}
   else j.c.forEach((id,i)=>{const w=S.leute.find(l=>l.id===id);if(!w)return;const X=wx-i*20;figur(cx,pose==="kletter"?wx:X,wy+(pose==="kletter"?i*46:0),w,amBoden(j.f)?(i||pose==="kletter"?pose:"trag"):q<.6?pose:i?"geh":"trag",zeit,amBoden(j.f)&&zx<wx-1?-1:1);setzR(w,X,j.f,wy);});
   cx.globalAlpha=q>.96?(1-q)/.04:1;mini(cx,p,lx,ly,q<.6?40:36);cx.globalAlpha=1;}
 if(!aktiv){korbY+=Math.max(-dt*190,Math.min(dt*190,-korbY));korb(korbY);}
}
let korbY=0;const weichS=q=>{q=Math.max(0,Math.min(1,q));return q*q*(3-2*q);};
function korb(y){box(cx,KX-24,y,48,4,"#7a5230","#1a100a");li(cx,KX-23,y,KX,y-72,"#c9a56c",1.2);li(cx,KX+23,y,KX,y-72,"#c9a56c",1.2);li(cx,KX,y-72,KX,kranY,"#b0b6bc",1.6);kugel(cx,KX,y-72,3,ML.stahl);}
/* Zeit seit dem letzten Rechenschritt: damit läuft das Bild zwischen den Schritten fließend weiter */
let VS=0,DTB=.03;const AR=new Map();
const stufeS=j=>stufe({t:Math.min(j.d-.001,j.t+VS*(j.r??1)),d:j.d,tr:j.tr});
function sprossen(x,fu,fy){for(const q of[-6,5])li(cx,x+q,fu-6,x+q*1.2,fy,hz[1],2.2);for(let y=fu;y<fy-2;y+=9)li(cx,x-6,y,x+5,y,hz[0],1.6);}
// Bauarbeiter geht erst zur Stelle und steigt dann hoch
function geheZu(w,X,Y,f,fy){fy=fy??BASE(f)-14;let r=LR.get(w.id);if(!r||r.f!==f||r.y==null||Math.abs(r.x-X)>1500||r.frei){r={x:X,y:Y,f,w:2,ri:1,z:null};LR.set(w.id,r);}
 const v=DTB*85,sx=steigX(f);r.pose="bau";r.s=0;r.ein=false;if(sx!=null&&r.y>fy+30){if(Math.abs(r.x-sx)>v){r.ri=sx>r.x?1:-1;r.x+=r.ri*v;r.pose="geh";}else{r.x=sx;r.y=Math.max(fy,r.y-v);r.pose="kletter";}}else if(Math.abs(r.x-X)>v+.5){const tief=Math.max(fy,Y);if(Math.abs(r.y-tief)>v){r.y+=Math.sign(tief-r.y)*v;r.pose="kletter";}else{r.y=tief;r.ri=X>r.x?1:-1;r.x+=r.ri*v;r.pose="geh";}}
 else{r.x=X;if(Math.abs(r.y-Y)>v+.5){r.y+=Math.sign(Y-r.y)*v;r.pose="kletter";}else r.y=Y;}
 r.hoch=true;r.lv=fy;r.z=null;return r;}
function rollZu(m,X,Y,f){let r=AR.get(m);if(!r||r.f!==f){r={x:X,y:Y,f};AR.set(m,r);}const v=DTB*85;for(const[k,z]of[["x",X],["y",Y]])r[k]=Math.abs(r[k]-z)>v?r[k]+Math.sign(z-r[k])*v:z;return r;}
function steg(f,fy){if(istStollen(f))return;const y=fy??BASE(f)-14;if(f===UHR&&y<BASE(f)-20){box(cx,KX+20,y,250,4,"#7a5230","#1a100a");for(const q of[24,140,264])li(cx,KX+q,y,KX+20+q*.4,kranY,"#b0b6bc",1.2);return;}if(y>0){box(cx,-556,y,58,4,"#7a5230","#1a100a");return;}box(cx,KX+20,y,96,4,"#7a5230","#1a100a");for(const q of[30,100])li(cx,KX+q,y+4,KX+118,y+34,"#5e4027",2.4);}
function setzR(w,x,f,y){let r=LR.get(w.id);if(!r){r={w:2,ri:1};LR.set(w.id,r);}r.frei=false;r.s=0;r.ein=false;r.x=x;r.f=f;r.y=y??hoehe(f);r.hoch=y!=null;r.lv=y;r.z=null;}
function huette(){const x=-1080,m=ms;box(cx,x,-120,184,120,"#3b2a1f","#130c08",1.4);for(let i=0;i<9;i++)box(cx,x+3+i*20,-117,18,117,i%2?"#523a27":"#4a3322","#1c110a",.6);poly(cx,[x-14,-118,x+40,-176,x+144,-176,x+198,-118],"#3a4546","#101616",1.4);for(let i=0;i<8;i++)li(cx,x+44+i*13,-176,x+2+i*25,-118,"#25302f",1);box(cx,x-14,-121,212,6,gv(cx,-121,6,m),m[4]);
 box(cx,x+16,-196,20,60,gh(cx,x+16,20,ku),ku[4]);box(cx,x+12,-200,28,7,m[1],m[4]);dampf(x+26,-204,1);rbox(cx,x+18,-92,46,46,4,"#ffb84f",m[2],2.4);li(cx,x+41,-92,x+41,-46,m[2],2);li(cx,x+18,-69,x+64,-69,m[2],2);box(cx,x+112,-74,72,74,"#1a100a",m[2],2.4);
 for(const[X,Y,r,d]of[[x+92,-92,22,1],[x+126,-104,14,-1.57],[x+68,-116,10,-2.2]]){cx.save();cx.translate(X,Y);cx.rotate(zeit*.5*d);miniRad(cx,0,0,r,Math.round(r*.8)+6,r>20?m:ku);cx.restore();}
 const b=S.jobs.find(j=>stufeS(j)[0]==="fertigen"&&!j.pause)||S.jobs.find(j=>stufeS(j)[0]==="fertigen");if(b&&!VOR){const p=PLAN[b.f][b.p][b.i];mini(cx,p,x+152,-10,44);if(!b.pause)funken(cx,x+140,-30,10);}rbox(cx,x+48,-150,92,20,4,m[2],m[4],1);cx.fillStyle="#241508";cx.font="bold 13px Georgia,serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("WERKHÜTTE",x+94,-139.5,84);}
function lagerplatz(){const c=LCAP();let x=-1330;const F={stahl:ML.stahl,messing:ms,kupfer:ku,holz:hz,glas:["","#a8d8cc","#6fa89a","#2c4f47","#14241f"],stein:["","#8b8172","#675e52","#3b352d","#1b1713"]};for(const k in STOFFE){const n=Math.ceil(Math.min(1,S.lager[k]/c)*10),m=F[k];let r=4,i=0,y=0;while(i<n&&r>0){for(let q=0;q<r&&i<n;q++,i++)box(cx,x+(4-r)*4.5+q*9,-8-y*8,8.4,7.4,m[1],m[4],.7);r--;y++;}x+=41;}}
function wagen(){const z=Math.max(0,S.lief-VS);let x=null;const F=26;if(z<F)x=-2050+(1-z/F)*700;else if(20*60-z<F+8&&S.liefN>0){const q=20*60-z;x=q<8?-1350:-1350-(q-8)/F*700;}if(x==null)return;const y=0;x-=60;box(cx,x-120,-34,110,8,"#5e4027","#1a100a");for(let i=0;i<5;i++)D.kiste(cx,{x:x-116+i*21,y:-54,w:20,h:20});rbox(cx,x,-52,70,26,12,gv(cx,-52,26,ku),ku[4]);box(cx,x-18,-74,34,48,gv(cx,-74,48,hz),hz[4]);box(cx,x-22,-80,42,7,ms[1],ms[4]);box(cx,x+50,-84,10,34,ML.eisen[1],"#000");dampf(x+55,-88,1);for(const[q,r]of[[-100,14],[-40,14],[6,20],[54,14]]){cx.save();cx.translate(x+q,-r);cx.rotate(x*.05);kreis(cx,0,0,r-1,"#21170f",ms[1],3);for(let i=0;i<6;i++)li(cx,0,0,Math.cos(i*1.05)*r*.85,Math.sin(i*1.05)*r*.85,ms[2],2);cx.restore();}}
function lager2(){const n=Math.min(6,2+Math.ceil(S.leute.length/3));for(let i=0;i<n;i++){const x=800+i*92,f=["#6f5a3c","#5d4a3a","#6b4a38"][i%3];poly(cx,[x,0,x+38,-58,x+76,0],f,"#1a100a",1.2);poly(cx,[x+30,0,x+38,-34,x+48,0],"#ffb84f","#2a1709");li(cx,x+38,-58,x+38,-70,hz[1],2);poly(cx,[x+38,-70,x+54,-65,x+38,-60],["#8e2f2b","#2f5f5a","#b5842f"][i%3]);}
 // Bauplatz-Uhr und Zeichentisch
 box(cx,640,-118,7,118,gh(cx,640,7,ms),ms[4]);box(cx,630,-6,27,6,ms[2],ms[4]);zifferblatt(cx,643.5,-138,24,ms);doppel(cx,ms,2,()=>{spir(cx,630,-104,9,0,1.6,1);spir(cx,657,-104,9,Math.PI,1.6,-1);});
 li(cx,690,-28,686,0,hz[1],3);li(cx,736,-28,740,0,hz[1],3);poly(cx,[682,-26,742,-46,744,-42,684,-22],hz[1],hz[4]);D.tafel(cx,{x:692,y:-92,w:44,h:32,i:3,f:0,ph:3});li(cx,714,-60,714,-34,hz[2],2);}
/* --- Automaten --- */
function montage(){const da=VOR||M("monta");const ba=S.forsch.find(e=>e.k==="monta");if(!da&&!ba)return;const x=-1590,t=zeit;box(cx,x,-104,200,104,"#2b2622","#120d09",1.4);for(let i=0;i<8;i++)box(cx,x+3+i*24.6,-101,22,98,i%2?"#33424a":"#2b383f","#10171a",.7);poly(cx,[x-10,-102,x+22,-140,x+50,-102,x+82,-140,x+110,-102,x+142,-140,x+170,-102,x+190,-128,x+210,-102],"#5a3a26","#1a0f08",1.4);for(const q of[34,94,154])poly(cx,[x+q-4,-104,x+q+14,-125,x+q+14,-104],"#ffc46a","#2a1709",.8);box(cx,x-10,-105,220,7,gv(cx,-105,7,ms),ms[4]);
 box(cx,x+14,-84,172,84,"#120d0a",ms[2],3);rbox(cx,x+42,-101,116,18,4,ms[2],ms[4],1);cx.fillStyle="#241508";cx.font="bold 12px Georgia,serif";cx.textAlign="center";cx.textBaseline="middle";cx.fillText("MONTAGEHALLE",x+100,-91.6,108);
 for(const[X,r,d]of[[x+30,13,1],[x+170,13,-1]]){cx.save();cx.translate(X,-66);cx.rotate(da?t*.7*d:0);miniRad(cx,0,0,r,16,ms);cx.restore();}
 if(!da){D.robo(cx,{x:x+82,y:-58,w:34,h:58,a:0,i:1,f:0,ph:3});return;}
 const h=S.hal,q=h?Math.min(1,(h.t+VS*halTempo())/h.d):0;if(h||VOR){cx.save();cx.globalAlpha=.2;automat((h?h.k:"stelz")+"1",x+100,-4,null,1);cx.restore();cx.save();cx.beginPath();cx.rect(x+60,-4-72*(VOR?1:q),80,80);cx.clip();automat((h?h.k:"stelz")+"1",x+100,-4,null,1);cx.restore();for(const s of[-1,1]){const w=Math.sin(t*2.2+s)*8,ax=x+100+s*48,ey=-4-66*q+w*.4;li(cx,ax,-82,ax+w,-54,"#1b1208",7);li(cx,ax,-82,ax+w,-54,ku[1],5);kugel(cx,ax+w,-54,4,ms);li(cx,ax+w,-54,x+100+s*18,ey,ms[1],4);funken(cx,x+100+s*16,ey,4);}}
 dampf(x+196,-130,.6);}
function automat(m,x,y,zy,still){const t=zeit,k=m.replace(/\d+/,"");
 if(k==="licht"){lichtautomat(x,zy==null?y-16:zy,!!still);return;}
 if(k==="stelz"){const T=zy==null?y-34:Math.min(y-34,zy+22),g=zy==null&&!still?Math.sin(t*7)*7:0;for(const s of[-1,1]){const fx=x+s*13+s*g;li(cx,x+s*7,T,(x+s*7+fx)/2+s*4,(T+y)/2,"#1b1208",5);li(cx,x+s*7,T,(x+s*7+fx)/2+s*4,(T+y)/2,ms[1],3.4);li(cx,(x+s*7+fx)/2+s*4,(T+y)/2,fx,y-3,ku[1],3);kugel(cx,(x+s*7+fx)/2+s*4,(T+y)/2,3.2,ms);box(cx,fx-6,y-4,12,4,ei[1],"#000",.5);}rbox(cx,x-13,T-20,26,22,8,gv(cx,T-20,22,ML.patina),ML.patina[4]);kreis(cx,x,T-10,6,"#ffcf6b",ms[1],2);kreis(cx,x+Math.sin(t)*2,T-10,2,"#3a1c0a");li(cx,x+11,T-12,x+20,T-24+Math.sin(t*8)*3,ms[1],3);box(cx,x+15,T-29+Math.sin(t*8)*3,10,5,sl[1],"#111",.5);box(cx,x-9,T-28,5,9,ei[1],"#000",.5);if(!still)dampf(x-7,T-30,.3);return;}
 if(k==="spinne"&&zy!=null){cx.save();cx.translate(x,zy);for(const s of[-1,1])for(let i=0;i<4;i++){const a=(-.7+i*.45)+Math.sin(t*5+i)*.1;const X=s*Math.cos(a)*15,Y=Math.sin(a)*15-7;li(cx,s*6,0,X,Y,ms[1],2.2);li(cx,X,Y,X+s*8,Y+12,ms[2],1.8);}kugel(cx,0,0,11,ku);kreis(cx,0,-1,5,"#ffcf6b",ms[2],2);kreis(cx,0,-1,2,"#a3301c");box(cx,-3,-17,6,8,ms[1],ms[4],.6);cx.restore();dampf(x,zy-18,.3);return;}
 if(k==="kran"&&zy!=null){box(cx,x-14,y-8,28,8,ML.eisen[2],"#000");li(cx,x-6,y-8,x-6,Math.min(y-60,zy-16),ms[1],4);const T=Math.min(y-60,zy-16);li(cx,x-10,T,x+22,T-6,ms[1],4);li(cx,x+20,T-5,x+20,zy-4,"#c9ccd0",1.2);cx.save();cx.translate(x-6,y-16);cx.rotate(t*1.4);miniRad(cx,0,0,10,14,ku);cx.restore();dampf(x-6,T-4,.3);return;}
 for(const q of[-8,8]){kreis(cx,x+q,y-5,5,"#1b130d",ms[1],2);}rbox(cx,x-13,y-32,26,24,5,gv(cx,y-32,24,ku),ku[4]);kreis(cx,x,y-20,6,"#efe6cc",ms[2],1.6);li(cx,x,y-20,x+Math.cos(t*2)*4,y-20+Math.sin(t*2)*4,"#a01c10",1);rbox(cx,x-8,y-45,16,12,4,gv(cx,y-45,12,ms),ms[4]);for(const q of[-3.5,3.5])kreis(cx,x+q,y-39,2.2,"#ffe08a","#3a2413",.7);box(cx,x+5,y-52,4,8,ML.eisen[1],"#000",.4);dampf(x+7,y-54,.3);
 if(zy!=null){const n=Math.max(1,Math.ceil((y-30-zy)/26)),hh=(y-32-zy)/n;if(hh>0){cx.strokeStyle=ms[1];cx.lineWidth=2.4;cx.beginPath();for(let i=0;i<n;i++){const a=y-30-i*hh;cx.moveTo(x+8,a);cx.lineTo(x+22,a-hh);cx.moveTo(x+22,a);cx.lineTo(x+8,a-hh);}cx.stroke();}kugel(cx,x+15,zy,4,ku);}}
/* --- Einbau --- */
function einbau(){if(VOR)return;for(const j of S.jobs){const st=stufeS(j),p=PLAN[j.f][j.p][j.i];const ein=st[0]==="einbauen",q=ein?st[1]:0;
  if(p.x>weltX(VW)+60||p.x+p.w<weltX(0)-60||p.y>weltY(VH)+80||p.y+p.h<weltY(0)-80){if(ein)stehe(j,p);continue;}
  cx.save();cx.globalAlpha=.16+.05*Math.sin(zeit*3);malTeil(cx,p,{s:cam.s,t:zeit},cam.s*DPR);cx.restore();
  if(cam.s>.5){cx.save();cx.setLineDash([4,3]);cx.strokeStyle="rgba(150,215,225,.5)";cx.lineWidth=1/cam.s;cx.strokeRect(p.x,p.y,p.w,p.h);cx.restore();}
  if(ein){cx.save();cx.beginPath();const hY=(p.h+16)*q;cx.rect(p.x-12,p.y+p.h+8-hY,p.w+24,hY);cx.clip();malTeil(cx,p,{s:cam.s,t:zeit},cam.s*DPR);cx.restore();stehe(j,p,p.y+p.h-p.h*q);}
 }}
const kommt=(id,f)=>{const r=LR.get(id);return r&&r.frei&&r.f!==f;}; // ist noch auf dem Weg zur Baustelle
function stehe(j,p,ya){const fy=STAND(p);if(j.pause){if(j.m){const r=AR.get(j.m)||{x:p.x+p.w/2,y:p.y+p.h/2};automat(j.m,r.x,r.y+16,r.y,1);}return;}let x=p.x+p.w/2,aus=j.f<UHR&&Math.abs(x)>505;if(istStollen(j.f)||istAnbau(j.f))x=Math.max(EXR[j.f][0]+15,Math.min(EXR[j.f][0]+EXR[j.f][1]-15,x));if(ya==null)ya=p.y+p.h/2;let hand=Math.max(p.y+4,Math.min(ya,p.y+p.h-4));if(p.w>50&&!aus)x+=Math.sin(zeit*.13+j.i)*p.w*.3;
 if(aus){const s=Math.sign(x),by=p.y+p.h+2;const br=j.f<3?46:106;box(cx,s<0?-500-br:500,by,br,4,"#7a5230","#1a100a");for(const q of j.f<3?[24]:[30,96])li(cx,s*(500+q),by+4,s*500,by+30+q*.3,"#5e4027",2.4);if(j.m){const r=rollZu(j.m,x+s*8,WAND(j.m)?hand:Math.min(hand,by-34),j.f);automat(j.m,r.x,by,r.y);}else j.c.forEach((id,i)=>{const w=S.leute.find(l=>l.id===id);if(w&&!kommt(id,j.f)){const r=geheZu(w,s*(i?(j.f<3?538:590):520),by,j.f);if(r.pose==="kletter"&&r.y<fy)sprossen(r.x,r.y,fy);figur(cx,r.x,r.y,w,r.pose,zeit,r.pose==="bau"?s*(i?-1:1):r.ri);}});funken(cx,x,Math.max(hand,by-46),7);return;}
 if(j.m){const sp=WAND(j.m),r=rollZu(j.m,sp?x:x-15,sp?hand:Math.min(hand,fy-40),j.f);automat(j.m,r.x,fy,r.y);funken(cx,x,hand,8);return;}
 j.c.forEach((id,i)=>{const w=S.leute.find(l=>l.id===id);if(!w||kommt(id,j.f))return;const X=x+(i?16:-14),fu=Math.min(fy,hand+44);if(fu<fy-5)sprossen(X,fu,fy);const r=geheZu(w,X,fu,j.f,fy);figur(cx,r.x,r.y,w,r.pose,zeit,r.pose==="bau"?(i?-1:1):r.ri);});funken(cx,x,hand,7);}
/* --- Dampf und Licht --- */
const DAMPF=[];function dampf(x,y,g){if(DAMPF.length>90||Math.random()>.09*g*(30/S.cfg.fps)*2)return;if(x<weltX(-40)||x>weltX(VW+40)||y<weltY(-40)||y>weltY(VH+200))return;DAMPF.push({x,y,t:0,g:.6+g*.7,r:Math.random()});}
function weich(r,g,b){const n=document.createElement("canvas");n.width=n.height=64;const c=n.getContext("2d"),q=c.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,`rgba(${r},${g},${b},1)`);q.addColorStop(.35,`rgba(${r},${g},${b},.42)`);q.addColorStop(1,`rgba(${r},${g},${b},0)`);c.fillStyle=q;c.fillRect(0,0,64,64);return n;}
const GL=weich(255,176,82),GG=weich(110,240,190),GD=weich(205,196,186);
function dampfMal(dt){for(let i=DAMPF.length-1;i>=0;i--){const d=DAMPF[i];d.t+=dt/4;if(d.t>=1){DAMPF.splice(i,1);continue;}const r=(7+d.t*34)*d.g;cx.globalAlpha=(1-d.t)*.3;cx.drawImage(GD,d.x+d.t*26*(d.r+.3)-r,d.y-d.t*92*d.g-r,2*r,2*r);}cx.globalAlpha=1;}
function licht(){cx.fillStyle=`rgba(9,9,18,${.1+.2*nacht})`;cx.fillRect(weltX(0),weltY(0),VW/cam.s,VH/cam.s);cx.globalCompositeOperation="lighter";const x0=weltX(0),x1=weltX(VW),y0=weltY(0),y1=weltY(VH);
 for(const p of lichter){if(!p.da||imDunkel(p))continue;const X=p.x+p.w/2,Y=p.y+p.h*(p.t==="kron"?.65:p.gl?.35:.65),r=(p.t==="kett"?48:p.t==="zlicht"?p.w*3.4:p.t==="leucht"?170:p.t==="roehre"?52:p.gl?96:80)*(1+(p.gl?0:.07*Math.sin(zeit*9+X)));if(X+r<x0||X-r>x1||Y+r<y0||Y-r>y1)continue;cx.globalAlpha=(p.gl||.8)*(.24+.26*nacht);cx.drawImage(p.t==="roehre"?GG:GL,X-r,Y-r,2*r,2*r);}
 for(const[X,Y,r]of[[-1040,-70,90],[838,-14,60],[930,-14,60],[1022,-14,60],[FEUER,-18,FEUERAN?130:0]])if(r){cx.globalAlpha=.2+.25*nacht;cx.drawImage(GL,X-r,Y-r,2*r,2*r);}
 cx.globalAlpha=1;cx.globalCompositeOperation="source-over";}
/* --- Bild --- */
let letzt=0,FPSz=0;
function klemme(){const oben=DACH(UHR)-500;cam.s=Math.max(VW/4400,Math.min(6,cam.s));cam.x=Math.max(VOR||S.q[BAHN][0]||S.anb[BAHN]?-2500:-1700,Math.min(1700,cam.x));cam.y=Math.max(oben,Math.min(860,cam.y));}
function ganz(sofort){let t=0;for(let f=0;f<NF;f++)if(VOR||S.q[f][0]>0)t=f;const o=Math.min(BASE(3)-FH,hoechst())-190,u=850,ph=VH-210;const anb=VOR||S.q.slice(NF+NS).some(q=>q[0]),L=t<3?-1115:anb?-710:-735,R=VOR||S.q[AUS][0]?1790:t<3?605:anb?850:595;const s=Math.min(VW/(R-L),ph/(u-o)),mi=Math.max(Math.min((L+R)/2,R-VW/s/2),Math.min(70,(L+R)/2));flieg(R>1000?mi:(L+R)/2,(o+u)/2+10/s,s,sofort);}
function flieg(x,y,s,sofort){if(sofort){cam.x=x;cam.y=y;cam.s=s;cam.ziel=null;klemme();}else cam.ziel={x,y,s};cam.vx=cam.vy=0;}
let FEUERAN=false;
function bild(ms0){requestAnimationFrame(bild);const mind=1000/S.cfg.fps-3;if(ms0-letzt<mind)return;const dt=Math.min(.1,(ms0-letzt)/1000);letzt=ms0;zeit+=dt;PHI+=dt*.42;
 if(cam.ziel){const z=cam.ziel,k=1-Math.exp(-dt*3.4);cam.x+=(z.x-cam.x)*k;cam.y+=(z.y-cam.y)*k;cam.s*=Math.pow(z.s/cam.s,k);if(Math.abs(z.x-cam.x)*cam.s<.4&&Math.abs(z.y-cam.y)*cam.s<.4&&Math.abs(z.s/cam.s-1)<.003)cam.ziel=null;}
 else if(!FING.size&&(Math.abs(cam.vx)+Math.abs(cam.vy)>2)){cam.x-=cam.vx*dt/cam.s;cam.y-=cam.vy*dt/cam.s;const r=Math.exp(-dt*4);cam.vx*=r;cam.vy*=r;}
 klemme();if(rundgang&&!cam.ziel){wiederZeit-=dt;if(wiederZeit<=0){naechsteBaustelle();wiederZeit=9;}}
 if(FILM.an)filmBild(dt);else malWelt(dt);}
function malWelt(dt){DTB=dt;VS=VOR?0:Math.max(0,Math.min(2,(Date.now()-S.last)/1000))*S.cfg.tempo/100;cx.setTransform(DPR,0,0,DPR,0,0);himmel();weltT();boden();blaupause();
 const B={t:performance.now()+11,fehlt:false};kacheln(0,B);
 const x0=weltX(0),x1=weltX(VW),y0=weltY(0),y1=weltY(VH),T={s:cam.s*8,t:zeit,lauf:LAUF},ps=cam.s*DPR;LO=cam.s<.4;const fern=FERN();if(fern){B.t=performance.now()+9;kacheln(4,B);}
 for(const p of dynT){if(!p.da||p.lay===3||p.x>x1||p.x+p.w<x0||p.y>y1||p.y+p.h<y0)continue;if(fern&&klein(p))continue;DY[p.t](cx,p,T,ps);}
 if(VOR||M("aufzug")){const n=VOR?NF:S.q.slice(0,NF).filter((q,f)=>komplett(f,0)).length;if(n>1){const q=(Math.sin(zeit*.16)*.5+.5)*(n-1),r=Math.floor(q),e=q-r,h=r+Math.min(1,Math.max(0,(e-.3)/.4)),y=BASE(0)-14-h*FH;li(cx,446,BASE(n-1)-FH,446,y-64,"#9aa0a6",1.6);rbox(cx,418,y-64,56,64,5,"rgba(20,14,9,.55)",ms[1],3);for(let i=1;i<4;i++)li(cx,418+i*14,y-62,418+i*14,y,ms[2],1);kugel(cx,446,y-66,4,ms);}}
 if(VOR||M("post"))for(let i=0;i<4;i++){const f=(zeit*.13+i*.25)%1,n=VOR?UHR:S.q.slice(0,UHR).filter((q,k)=>komplett(k,2)).length;if(!n)break;const y=BASE(0)-f*n*FH;rbox(cx,473.5,y-9,7,16,3,gh(cx,473,8,ku),ku[4],.6);}
 if(!FILM.an)wandern(dt);if(!FILM.an)for(const p of S.leute){const r=LR.get(p.id);if(r&&r.frei&&r.f>=0){if(r.pose==="schlaf"){schlafend(p);continue;}if(r.hoch&&steigX(r.f)==null&&r.y<hoehe(r.f)-5)sprossen(r.x,r.y,hoehe(r.f));else if(r.hoch&&steigX(r.f)!=null&&r.x!==steigX(r.f)&&r.y<r.lv-5)sprossen(r.x,r.y,r.lv);figur(cx,r.x,r.y,p,r.pose,zeit,r.ri);}}
 B.t=performance.now()+11;kacheln(1,B);LO=cam.s<.4;for(const p of dynT)if(p.lay===3&&p.da&&(p.x<x1||p.t==="zug")&&p.x+p.w>x0&&p.y<y1&&p.y+p.h>y0)DY[p.t](cx,p,T,ps);dunkelMal();spiegelMal();baustelle(dt);lichtRuhe();schnee();FEUERAN=feuer();if(!FILM.an)for(const p of S.leute){const r=LR.get(p.id);if(r&&r.frei&&r.f<0){if(r.pose==="schlaf")schlafend(p);else figur(cx,r.x,r.y,p,r.pose,zeit,r.ri);}}einbau();
 let top=null;for(let f=0;f<NF;f++)for(const p of PLAN[f][2])if(p.t==="schorn"&&p.da&&(!top||p.y<top.y))top=p;if(top&&top.y<0){dampf(567,top.y-4,1.6);}
 if(LAUF&&Math.random()<.02){const v=PLAN[Math.floor(Math.random()*NF)][2].filter(p=>p.t==="ventil"&&p.da);if(v.length){const p=v[Math.floor(Math.random()*v.length)];for(let i=0;i<3;i++)DAMPF.push({x:p.x+8,y:p.y,t:i*.08,g:.4,r:Math.random()});}}
 dampfMal(dt);LO=false;licht();wetterVorn();
 feuerwerk(dt);
 for(let i=neuTeile.length-1;i>=0;i--){const n=neuTeile[i];n.t-=dt;if(n.t<=0){neuTeile.splice(i,1);continue;}const p=n.p,a=Math.min(1,n.t)*(.5+.5*Math.sin(zeit*5+p.x));if(a<=0)continue;const X=p.x+p.w/2,Y=p.y+p.h/2,r=(5+4*a)/Math.max(.5,cam.s)*.8;cx.fillStyle=`rgba(255,232,160,${a})`;cx.beginPath();for(let k=0;k<8;k++){const w=k*Math.PI/4,R=k%2?r*.22:r;cx.lineTo(X+Math.cos(w)*R,Y+Math.sin(w)*R);}cx.fill();}
 if(markiert){const p=markiert;cx.strokeStyle=`rgba(255,226,140,${.6+.4*Math.sin(zeit*5)})`;cx.lineWidth=2.2/cam.s;if(p.t==="gear")kreis(cx,p.gx,p.gy,p.r+p.m+2,null,cx.strokeStyle,cx.lineWidth);else{rr(cx,p.x-2,p.y-2,p.w+4,p.h+4,4);cx.stroke();}}
}
const FW=[];let fwZeit=0;function feuerwerk(dt){if(fwZeit>0){fwZeit-=dt;if(Math.random()<dt*2.2){const x=cam.x+(Math.random()-.5)*VW/cam.s*.9,y=cam.y-VH/cam.s*(.05+Math.random()*.35),f=["255,214,120","255,140,90","140,230,190","190,200,255"][Math.floor(Math.random()*4)];for(let i=0;i<46;i++){const a=Math.random()*TAU,v=(60+Math.random()*70)/cam.s;FW.push({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v,t:0,f});}}}
 for(let i=FW.length-1;i>=0;i--){const p=FW[i];p.t+=dt/1.8;if(p.t>=1){FW.splice(i,1);continue;}p.x+=p.vx*dt;p.y+=p.vy*dt;p.vx*=.97;p.vy=p.vy*.97+30/cam.s*dt;cx.fillStyle=`rgba(${p.f},${1-p.t})`;const r=2.4/cam.s;cx.fillRect(p.x-r/2,p.y-r/2,r,r);}}
let bsN=0;function naechsteBaustelle(){const l=S.jobs.filter(j=>stufe(j)[0]!=="fertigen");const j=(l.length?l:S.jobs)[bsN++%Math.max(1,(l.length||S.jobs.length))];if(j)zeigTeil(PLAN[j.f][j.p][j.i],1.35);}
function zeigTeil(p,s){flieg(p.x+p.w/2,p.y+p.h/2+40/ (s||1.8),s||1.8);}
/* --- Finger --- */
const FING=new Map();let zug0=null,tipp=null,letztTipp=0;
cv.addEventListener("pointerdown",e=>{cv.setPointerCapture(e.pointerId);FING.set(e.pointerId,{x:e.clientX,y:e.clientY});cam.ziel=null;cam.vx=cam.vy=0;if(rundgang)UI.rund(false);tipp=FING.size===1?{x:e.clientX,y:e.clientY,t:performance.now()}:null;zug0=null;});
cv.addEventListener("pointermove",e=>{const f=FING.get(e.pointerId);if(!f)return;const ox=f.x,oy=f.y;f.x=e.clientX;f.y=e.clientY;if(FING.size===1){const dx=f.x-ox,dy=f.y-oy;cam.x-=dx/cam.s;cam.y-=dy/cam.s;cam.vx=cam.vx*.6+dx*24;cam.vy=cam.vy*.6+dy*24;if(tipp&&Math.hypot(f.x-tipp.x,f.y-tipp.y)>9)tipp=null;}
 else if(FING.size===2){const[a,b]=[...FING.values()],d=Math.hypot(a.x-b.x,a.y-b.y),mx=(a.x+b.x)/2,my=(a.y+b.y)/2;if(zug0){const wx=(zug0.mx-VW/2)/cam.s+cam.x,wy=(zug0.my-VH/2)/cam.s+cam.y;cam.s=Math.max(VW/4400,Math.min(6,cam.s*d/zug0.d));cam.x=wx-(mx-VW/2)/cam.s;cam.y=wy-(my-VH/2)/cam.s;}zug0={d,mx,my};}klemme();});
const los=e=>{if(!FING.delete(e.pointerId))return;zug0=null;cam.vx=FING.size?0:cam.vx;cam.vy=FING.size?0:cam.vy;if(tipp&&e.type==="pointerup"&&performance.now()-tipp.t<350){cam.vx=cam.vy=0;const n=performance.now();if(n-letztTipp<300){const wx=weltX(tipp.x),wy=weltY(tipp.y),s=cam.s>2?.6:cam.s*2.4;flieg(wx,wy,s);letztTipp=0;UI.info(null);}else{letztTipp=n;UI.info(finde(weltX(tipp.x),weltY(tipp.y)));}}tipp=null;};
cv.addEventListener("pointerup",los);cv.addEventListener("pointercancel",los);
cv.addEventListener("wheel",e=>{e.preventDefault();cam.ziel=null;const wx=weltX(e.clientX),wy=weltY(e.clientY);cam.s*=Math.exp(-e.deltaY*.0015);klemme();cam.x=wx-(e.clientX-VW/2)/cam.s;cam.y=wy-(e.clientY-VH/2)/cam.s;},{passive:false});
function finde(x,y){if(FILM.an)return null;for(const[id,r]of LR){const p=S.leute.find(l=>l.id===id);if(p&&Math.abs(r.x-x)<14&&y>r.y-60&&y<r.y+6&&r.y!=null)return{person:p};}
 let b=null,bw=1e9;for(const f of PLAN)for(const q of f)for(const p of q){const arb=S.jobs.some(j=>j.f===p.f&&j.p===p.ph&&j.i===p.i);if(!p.da&&!arb)continue;let tr;if(p.t==="gear")tr=Math.hypot(x-p.gx,y-p.gy)<p.r+p.m;else tr=x>=p.x&&x<=p.x+p.w&&y>=p.y&&y<=p.y+p.h;if(p.t==="zecke"&&Math.hypot(x,y-UH.cy)<366)tr=false;if(["zring","zmin","zspeiche"].includes(p.t)){const d=Math.hypot(x,y-UH.cy);tr=tr&&d>p.r0&&d<p.r1;}if(["seil","kabine"].includes(p.t))tr=p.t==="seil"?tr&&Math.abs(y-seilY(x)-3)<7:Math.hypot(x-kabine().x,y-kabine().y+35)<38;if(p.t==="zug"){const o=zugX();tr=o!=null&&x>=p.x+o&&x<=p.x+o+p.w&&y>=p.y;}if(["zeigerh","zeigerm","zeigers","zrueck","sparren"].includes(p.t))tr=tr&&Math.hypot(x,y-UH.cy)<20;if(!tr)continue;const g=p.w*p.h*(p.lay===0&&(p.ph===0)?6:1);if(g<bw){bw=g;b=p;}}
 return b?{teil:b}:null;}
