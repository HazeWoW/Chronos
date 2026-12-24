/* ===== CHRONOS – Baufilm ===== */
Object.assign(FILM,{L:[],i:0,lauf:false,dauer:60,t0:0,t1:1,FS:null,nochmal:0,mz:[]});
const FT0=8,FT1=1800; // kürzeste und längste Filmdauer in Sekunden
const filmDauer=v=>FT0*Math.pow(FT1/FT0,1-v/1000), filmRegler=d=>Math.round((1-Math.log(d/FT0)/Math.log(FT1/FT0))*1000);
function filmStart(){const L=filmLesen();if(L.length<2){UI.meld("Für einen Film ist noch zu wenig gebaut");return;}
 UI.oeffne(null);UI.info(null);UI.rund(false);$("#leiste").classList.add("weg");if(VOR){VOR=false;$("#vorEnde").classList.remove("an");LR.clear();AR.clear();}
 Object.assign(FILM,{an:true,L,i:0,t0:S.start,t1:Math.max(L[L.length-1].t,S.start+6e4),t:S.start,lauf:true,neuL:true});FILM.dauer=S.cfg.filmD||60;
 // Maschinen: bekannte Zeiten, sonst aus dem Bautagebuch oder geschätzt
 const mz=(S.filmM||[]).map(x=>[x[0],x[1]]),ab=S.filmAb||S.start;for(const k in S.mach){const da=mz.filter(x=>x[1]===k).length;for(let l=1;l<=S.mach[k]-da;l++){const g=S.log.find(z=>z[1].startsWith(ERF[k].n+(ERF[k].t.length>1?" "+l:"")+" gebaut"));mz.push([g?g[0]:S.start+(ab-S.start)*l/(S.mach[k]-da+1)*.7,k]);}}FILM.mz=mz;
 FILM.FS=Object.assign({},S,{q:Array.from({length:NT},()=>PH.map(()=>0)),jobs:[],forsch:[],liste:[],hal:null,leute:[],mach:{},auto:{},liefN:0,lief:600,lager:Object.fromEntries(Object.keys(STOFFE).map(k=>[k,40]))});
 neuTeile=[];kranY=null;DUNK={};$("#film").classList.add("an");$("#fv").value=filmRegler(FILM.dauer);$("#fd").min=tagText(FILM.t0);$("#fd").max=tagText(FILM.t1);filmGrund();filmZu(S.start,true);filmText();echtS(ganzFilm);}
function echtS(fn){const r=S;S=FILM.FS;try{return fn();}finally{S=r;}}
const tagText=t=>{const d=new Date(t);return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
function filmEnde(){FILM.an=false;FILM.L=[];FILM.FS=null;$("#film").classList.remove("an");$("#leiste").classList.remove("weg","zu");UI.leer=0;neuTeile=[];kranY=null;LR.clear();AR.clear();abgleich();ganz();UI.live();}
/* Ausschnitt so wählen, dass am Ende der ganze heutige Turm ins Bild passt */
function ganzFilm(){const L=FILM.L;let o=-230;for(const e of L){const p=PLAN[e.f][e.p][e.i];if(p&&!istStollen(e.f))o=Math.min(o,p.y);}const u=850,ph=VH-330;const s=Math.min(VW/1500,ph/(u-o+150));flieg(-160,(o-150+u)/2+95/s,s);}
function filmGrund(){for(const f of PLAN)for(const q of f)for(const p of q)p.da=false;dynT=[];lichter=[];for(const f of PLAN)for(const q of f)for(const p of q){if(p.lay>1)dynT.push(p);if(LEUCHT(p))lichter.push(p);}dynT.sort((a,b)=>(a.dz||0)-(b.dz||0));FILM.i=0;for(const q of FILM.FS.q)q.fill(0);for(const e of KACH.values()){e.alt=true;e.neu=false;}FILM.neuL=true;}
function filmZu(t,hart){t=Math.max(FILM.t0,Math.min(FILM.t1,t));if(t<FILM.t||hart)filmGrund();FILM.t=t;const L=FILM.L,a=FILM.i;let i=a;while(i<L.length&&L[i].t<=t)i++;const viel=i-a>50;for(let k=a;k<i;k++){const e=L[k],p=PLAN[e.f][e.p][e.i];FILM.FS.q[e.f][e.p]++;if(!p)continue;p.da=true;if(!viel){malDrauf(p);if(neuTeile.length<40)neuTeile.push({p,t:1.1});}}
 if(viel)for(const e of KACH.values())e.alt=true;if(i>a)FILM.neuL=true;FILM.i=i;
 const F=FILM.FS;F.leute=S.leute.filter(p=>p.seit<=t);const m={};for(const[z,k]of FILM.mz)if(z<=t)m[k]=(m[k]||0)+1;F.mach=m;F.last=Date.now();}
/* Ein neues Teil direkt auf die vorhandenen Kacheln malen, das ist schnell genug für jedes Tempo */
function malDrauf(p){if(p.t==="aplatte"){for(const e of KACH.values()){if(e.lay||e.neu)continue;const ws=KG/2**e.L;if(p.x-14<(e.ix+1)*ws&&p.x+p.w+14>e.ix*ws&&p.y-14<(e.iy+1)*ws&&p.y+p.h+14>e.iy*ws)e.alt=true;}return;}const la=p.lay===0||p.lay===1?p.lay:klein(p)?4:-1;if(la<0)return;for(const e of KACH.values()){if(e.lay!==la||e.neu)continue;const k=2**e.L,ws=KG/k;if(!(p.x-14<(e.ix+1)*ws&&p.x+p.w+14>e.ix*ws&&p.y-14<(e.iy+1)*ws&&p.y+p.h+14>e.iy*ws))continue;if(e.leer||!e.cv||e.alt){e.alt=true;continue;}const c=e.c;c.setTransform(k,0,0,k,-e.ix*ws*k,-e.iy*ws*k);LO=k<.45;c.save();if(la===4)DY.gear(c,p,null,k);else malTeil(c,p);c.restore();LO=false;e.schmutz=true;}}
function filmBild(dt){if(FILM.lauf&&!FILM.zieht){filmZu(FILM.t+(FILM.t1-FILM.t0)/FILM.dauer*dt);if(FILM.t>=FILM.t1){FILM.lauf=false;filmKnopf();}}
 if(!FILM.lauf&&!FILM.zieht)for(const e of KACH.values())if(e.schmutz){e.schmutz=false;e.alt=true;}
 // Bei schnellem Lauf bleibt das Licht ruhig, sonst würde das Bild flackern
 FILM.ruhig=(FILM.t1-FILM.t0)/FILM.dauer>TAGMS/8||!!FILM.zieht;if(FILM.neuL){FILM.neuL=false;lauf();}
 FILM.nochmal-=dt;if(FILM.nochmal<=0){FILM.nochmal=.12;filmText();}echtS(()=>malWelt(dt));}
function filmKnopf(){$("#fp").innerHTML=FILM.lauf?IC.pause:IC.play;$("#fp").setAttribute("aria-label",FILM.lauf?"Pause":"Abspielen");}
function filmText(){filmKnopf();const d=new Date(FILM.t);if(document.activeElement!==$("#fd"))$("#fd").value=tagText(FILM.t);$("#ft").textContent=d.toLocaleString("de-DE",{weekday:"short",day:"numeric",month:"long",hour:"2-digit",minute:"2-digit"});if(!FILM.zieht)$("#fz").value=Math.round((FILM.t-FILM.t0)/(FILM.t1-FILM.t0)*10000);
 const je=FILM.dauer/((FILM.t1-FILM.t0)/TAGMS);$("#fl").textContent=`Ganzer Film: ${dauerF(FILM.dauer)}\n1 Tag in ${je<10?je.toFixed(1).replace(".",","):Math.round(je)} s`;$("#fh").textContent=FILM.t<(S.filmAb||0)?"Aus dieser Zeit ist die Reihenfolge nachgestellt":"";
 let n=0;for(let f=0;f<NF+NS;f++)for(const x of FILM.FS.q[f])n+=x;$("#kp").textContent=proz(n,TOTAL).toLocaleString("de-DE")+" %";$("#kb").style.width=n/TOTAL*100+"%";$("#kt").textContent=`${zahl(n)} von ${zahl(TOTAL)} Teilen, ${FILM.FS.leute.length} Leute`;}
const dauerF=s=>s<60?Math.round(s)+" s":Math.floor(s/60)+":"+String(Math.round(s%60)).padStart(2,"0")+" Min.";
function filmBedienung(){$("#fp").onclick=()=>{if(!FILM.lauf&&FILM.t>=FILM.t1)filmZu(FILM.t0,true);FILM.lauf=!FILM.lauf;filmKnopf();};$("#fx").onclick=filmEnde;
 const z=$("#fz");let lz=0,offenZ=null;const zieh=()=>{offenZ=null;lz=performance.now();if(FILM.an)filmZu(FILM.t0+z.value/10000*(FILM.t1-FILM.t0));};
 z.addEventListener("input",()=>{FILM.zieht=true;clearTimeout(offenZ);if(performance.now()-lz>110)zieh();else offenZ=setTimeout(zieh,110);filmText();});for(const n of["change","pointerup","pointercancel","touchend"])z.addEventListener(n,()=>{if(offenZ){clearTimeout(offenZ);zieh();}FILM.zieht=false;});
 $("#fv").addEventListener("input",e=>{FILM.dauer=filmDauer(+e.target.value);S.cfg.filmD=Math.round(FILM.dauer);filmText();});
 $("#fd").addEventListener("change",e=>{if(!e.target.value)return;const[a,b,c]=e.target.value.split("-").map(Number);filmZu(new Date(a,b-1,c,0,0).getTime()+(tagText(FILM.t0)===e.target.value?0:6*STD));filmText();});}
