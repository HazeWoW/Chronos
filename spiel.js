/* ===== CHRONOS – Bauablauf (ohne Grafik) ===== */
let S=null, PLAN=null, TOTAL=0;
const TEMPO={w0:42,exp:1.55,n0:37}; // Grundaufwand je Teil, wächst mit der Feinheit des Baus
const neuerStand=()=>({v:1,start:Date.now(),last:Date.now(),eff:0,seed:Math.floor(Math.random()*1e9),
  q:Array.from({length:NT},()=>PH.map(()=>0)),anb:{},hal:null,who:Array.from({length:NT},()=>PH.map(()=>[])),
  film:"",jobs:[],leute:[],mach:{},forsch:[],liste:[],vorrang:"alles",fokus:-1,wahl:{},
  lager:{stahl:60,messing:40,kupfer:40,holz:40,glas:20,stein:40},lief:15*60,liefN:0,zu:12*60,log:[],nr:0,cfg:Object.assign({},STANDARD)});
function person(){const i=S.nr++,r=rng(S.seed+i*97),frau=r()<.5,v=(frau?VORN_W:VORN_M);let n;
  const da=new Set(S.leute.map(p=>p.n));for(let k=0;k<20;k++){n=v[Math.floor(r()*v.length)]+" "+NACHN[Math.floor(r()*NACHN.length)];if(!da.has(n))break;}
  const p={id:i,n,fr:frau?1:0,b:Math.floor(r()*BERUFE.length),xp:0,teile:0,seit:SIMT||Date.now()};S.leute.push(p);return p;}
const beruf=p=>p.fr?(BERUFE[p.b]==="Zimmermann"?"Zimmerin":BERUFE[p.b]+"in"):BERUFE[p.b];
const lvl=p=>1+Math.floor(Math.sqrt(p.xp/420));
const lvlRest=p=>{const l=lvl(p);return(p.xp-420*(l-1)**2)/(420*(l*l-(l-1)**2));};
function planNeu(){PLAN=baueplan(S.wahl);TOTAL=0;for(let f=0;f<NF+NS;f++)for(const q of PLAN[f])TOTAL+=q.length;}
/* Ältere Spielstände auf die aktuelle Zahl der Bauwerke bringen */
function angleichen(){
  if(S.q.length===19){ // Stand aus 1.1: fünf neue Bauwerke rücken vor Stollen und Anbauten
    const v=f=>f>=ALTF?f+NEU:f;S.q.splice(ALTF,0,...Array.from({length:NEU},()=>PH.map(()=>0)));S.who.splice(ALTF,0,...Array.from({length:NEU},()=>PH.map(()=>[])));
    for(const j of S.jobs)j.f=v(j.f);S.fokus=v(S.fokus);const a={};for(const k in S.anb||{})a[v(+k)]=S.anb[k];S.anb=a;
    const w={};for(const k in S.wahl){const m=k.match(/^([om])(\d+)$/);w[m?m[1]+v(+m[2]):k]=S.wahl[k];}S.wahl=w;}
  for(const q of S.q)while(q.length<PH.length)q.push(0);for(const q of S.who)while(q.length<PH.length)q.push([]);
  while(S.q.length<NT)S.q.push(PH.map(()=>0));while(S.who.length<NT)S.who.push(PH.map(()=>[]));S.anb=S.anb||{};if(S.hal===undefined)S.hal=null;S.auto=S.auto||{};}
const steht=f=>PH.every((_,p)=>komplett(f,p));
const tueftelt=e=>e.p>=0&&!(M("monta")&&e.t>e.d*.6);
const inArbeit=(f,p)=>S.jobs.reduce((a,j)=>a+(j.f===f&&j.p===p?1:0),0);
const fertig=(f,p)=>S.q[f][p]-inArbeit(f,p);
const anteil=(f,p)=>PLAN[f][p].length?fertig(f,p)/PLAN[f][p].length:1;
const komplett=(f,p)=>S.q[f][p]>=PLAN[f][p].length&&!inArbeit(f,p);
function begonnen(){let n=0;for(const f of S.q)for(const x of f)n+=x;return n;}
const gebaut=()=>begonnen()-S.jobs.length;
const gebautHaupt=()=>{let n=0;for(let f=0;f<NF+NS;f++)for(const x of S.q[f])n+=x;return n-S.jobs.filter(j=>j.f<NF+NS).length;};
function istGebaut(p){return p.i<S.q[p.f][p.ph]&&!S.jobs.some(j=>j.f===p.f&&j.p===p.ph&&j.i===p.i);}
function offen(f,p){ if(S.q[f][p]>=PLAN[f][p].length)return false;
  if(f>=NF){for(let k=0;k<p;k++)if(anteil(f,k)<(k===0?1:.8))return false;
    if(f===NF)return komplett(4,0);if(istStollen(f))return komplett(f-1,3);
    return !!S.anb[f]&&anbFrei(f);}
  if(f===8&&p===3&&!(komplett(NF,3)&&komplett(NF+1,3)))return false;
  if(p===0)return f===0||(komplett(f-1,0)&&anteil(f-1,1)>=.35);
  if(!komplett(f,0))return false;
  if(p===1)return f===0||komplett(f-1,1);
  if(p===2)return f===0||anteil(f-1,2)>=.5;
  if(p===3)return true;
  if(p===4)return anteil(f,3)>=.4;
  if(p===5)return anteil(f,4)>=.5;
  if(p===7)return komplett(f,1)&&anteil(f,4)>=.5;
  return anteil(f,2)>=.6;}
const ANBV={[NF+NS]:[4,1],[NF+NS+1]:[7,1],[NF+NS+2]:[9,1],[RAD]:[NF+2,3],[AUS]:[6,1],[BAHN]:[3,1]};
const anbFrei=f=>komplett(ANBV[f][0],ANBV[f][1]);
const flatKomplett=(f,r)=>{let last=-1;PLAN[f][3].forEach((q,i)=>{if(q.room===r)last=i;});return last>=0&&fertig(f,3)>last;};
function betten(){let b=8;for(let f=0;f<NF;f++){if(komplett(f,0))b+=2;if(f>3&&f<8)for(let r=0;r<4;r++)if(flatKomplett(f,r))b+=3;}if(steht(NF+NS))b+=6;return b;}
const M=k=>S.mach[k]||0;
function truppsMensch(){const n=S.leute.filter(p=>imDienst(p,SIMT)).length,frei=n-S.forsch.filter(e=>tueftelt(e)&&!e.pause).length;return frei<1?0:Math.max(1,Math.min(frei,Math.round(Math.pow(frei,.8))));}
const maschinen=()=>{const a=[];for(const k of["kran","niet","spinne","licht"])for(let i=1;i<=M(k);i++)a.push(k+i);for(const k in AUTO){const n=(S.auto||{})[k]||0,b=k==="stelz"?0:ERF[k].t.length;for(let i=1;i<=n;i++)a.push(k+(b+i));}return a;};
const trupps=()=>truppsMensch()+maschinen().filter(m=>!m.startsWith("licht")||hell(SIMT)).length;
const truppsVoll=()=>Math.round(Math.pow(S.leute.length,.8))+maschinen().length;
function schnell(ph){let s=1;for(const k in ERF){const e=ERF[k];if(e.ph&&e.ph.includes(ph))s+=(e.f||.15)*M(k);}if(ph<2&&komplett(NF,3))s+=.15;if(komplett(NF+1,3))s+=.1;if(komplett(NF+2,3))s+=.1;if(steht(NF+NS+2))s+=.05;if(steht(RAD))s+=.05;for(let f=13;f<UHR;f++)if([0,1,2,3,4,5,6].every(p=>komplett(f,p)))s+=.03;return s;}
const transportF=()=>1+.5*M("zug")+.5*M("band")+.15*M("kran")+(steht(NF+NS+2)?1.5:0);
/* Montageautomat: Maschinen bauen Maschinen */
const halMax=()=>3*M("monta");const autoZahl=()=>Object.values(S.auto||{}).reduce((a,b)=>a+b,0);
const halTempo=()=>komplett(10,3)?2:1;const halDauer=n=>14*H*Math.pow(1.3,n);
function halStart(){if(S.hal||!M("monta")||autoZahl()>=halMax())return;const n=S.auto,c=Object.keys(AUTO).filter(k=>(n[k]||0)<4);let k=S.halWahl;if(!c.includes(k))k=c.sort((a,b)=>(n[a]||0)-(n[b]||0))[0];S.hal={k,t:0,d:halDauer(autoZahl())};}
const erfTempo=()=>steht(NF+NS+1)?1.2:1;
const aufwand=n=>TEMPO.w0*Math.pow(1+Math.min(n,4700)/TEMPO.n0,TEMPO.exp)*(n<12?.5:1);
function naechstes(erl){const w=VORRANG[S.vorrang].w,c=[];let sum=0;
  for(let f=0;f<NT;f++)for(let p=0;p<PH.length;p++)if((!erl||erl.includes(p))&&offen(f,p)){const t=PLAN[f][p][S.q[f][p]];if(S.lager[t.mat]<1)continue;
    const g=w[p]*(S.fokus===f?6:1)*(f===0&&p===1?4:1)*(f<NF?Math.max(.6,1+.12*(8-f)):istStollen(f)?2:1.3);sum+=g;c.push([f,p,g]);}
  let r=Math.random()*sum;for(const x of c)if((r-=x[2])<=0)return x;return c[c.length-1];}
const LICHTPH=[0,4,5,6,7];
/* Schichtwechsel: Wer Feierabend hat, geht. Die Baustelle übernimmt jemand anders oder sie wartet. */
function schichtwechsel(){const hl=hell(SIMT);
  for(const j of S.jobs){if(j.m){j.pause=j.m.startsWith("licht")&&!hl?1:0;continue;}
    if(stufe(j)[0]!=="transport")j.c=j.c.filter(i=>{const p=S.leute.find(q=>q.id===i);return p&&imDienst(p,SIMT);});j.pause=j.c.length?0:1;}
  for(const e of S.forsch)if(e.p>=0&&tueftelt(e)){const p=S.leute.find(q=>q.id===e.p);if(!p||!imDienst(p,SIMT)){const be=belegt();const n=S.leute.find(q=>q.id!==e.p&&!be.has(q.id)&&imDienst(q,SIMT))||S.leute.find(q=>q.id!==e.p&&imDienst(q,SIMT)&&!S.forsch.some(x=>x!==e&&x.p===q.id&&tueftelt(x)));
      if(n){if(e.p0===undefined)e.p0=e.p;e.p=n.id;for(const j of S.jobs)if(j.c.includes(n.id)){j.c=j.c.filter(i=>i!==n.id);j.pause=j.c.length?0:1;}e.pause=0;}else e.pause=1;}else e.pause=0;}else e.pause=0;}
const belegt=()=>{const b=new Set();for(const j of S.jobs)for(const i of j.c)b.add(i);for(const e of S.forsch)if(tueftelt(e)&&!e.pause)b.add(e.p);return b;};
function fuelle(){
  schichtwechsel();const hl=hell(SIMT);
  const neu=(n,m)=>{const[f,p]=n,i=S.q[f][p]++,t=PLAN[f][p][i];S.lager[t.mat]--;const d=Math.max(12,t.wt*aufwand(begonnen())/schnell(p)*(.8+Math.random()*.4));const j={f,p,i,t:0,d,c:[],tr:Math.min(50,d*.3)/transportF()};if(m)j.m=m;S.jobs.push(j);return[j,t];};
  const beM=new Set(S.jobs.filter(j=>j.m).map(j=>j.m));for(const m of maschinen()){if(beM.has(m))continue;const li=m.startsWith("licht");if(li&&!hl)continue;const n=naechstes(li?LICHTPH:null);if(n)neu(n,m);}
  let guard=80;while(guard--){const be=belegt(),frei=S.leute.filter(p=>!be.has(p.id)&&imDienst(p,SIMT)),hj=S.jobs.filter(j=>!j.m&&!j.pause).length;if(hj>=truppsMensch()||!frei.length)break;
    frei.sort(()=>Math.random()-.5);const w=S.jobs.filter(j=>!j.m&&j.pause).sort((a,b)=>b.t/b.d-a.t/a.d)[0];if(w){w.c=[frei[0].id];w.pause=0;continue;}
    const n=naechstes();if(!n)break;const[j,t]=neu(n);j.c.push(frei[0].id);if(t.wt>1.4&&frei.length>truppsMensch()-hj+1)j.c.push(frei[1].id);}
  const lf=hl?1+.1*M("spiegel"):1;for(const j of S.jobs)j.r=j.pause?0:lf*(j.m&&j.m.startsWith("licht")?1.6:1);}
const stufe=j=>{const a=(j.d-j.tr)*.28;return j.t<a?["fertigen",j.t/a]:j.t<a+j.tr?["transport",(j.t-a)/j.tr]:["einbauen",(j.t-a-j.tr)/(j.d-a-j.tr)];};
const RUF={f:null};const melde=(a,x)=>{if(RUF.f)RUF.f(a,x);};
function logge(t){S.log.unshift([SIMT||Date.now(),t]);if(S.log.length>40)S.log.length=40;}
function kannErf(k){const n=M(k)+S.forsch.filter(e=>e.k===k).length+S.liste.filter(x=>x===k).length;return n<ERF[k].t.length;}
function starteErf(){const plaetze=1+M("tisch")+(komplett(11,3)?1:0);
  while(S.forsch.length<plaetze){let k=S.liste.shift();
    if(!k&&S.cfg.autoErfinden){const c=Object.keys(ERF).filter(x=>M(x)+S.forsch.filter(e=>e.k===x).length<ERF[x].t.length);
      c.sort((a,b)=>ERF[a].t[M(a)]-ERF[b].t[M(b)]);k=c[0];}
    if(!k)return;if(S.forsch.some(e=>e.k===k)){S.liste.push(k);return;}
    const be=belegt();
    const p=komplett(11,3)&&!S.forsch.some(e=>e.p<0)?{id:-1}:S.leute.find(q=>!be.has(q.id)&&imDienst(q,SIMT));if(!p||S.leute.length<3){if(k)S.liste.unshift(k);return;}
    S.forsch.push({k,t:0,d:ERF[k].t[M(k)],p:p.id});}}
const zuzugDauer=n=>(n<4?25*60:n<5?60*60:n<6?2.5*H:n<7?5*H:n<9?8*H:12*H);
const LCAP=()=>50+truppsVoll()*6;
function vor(dt,von,bis){ // dt = Bauzeit in Sekunden, von/bis = die echte Uhrzeit dazu
  von=von||SIMT||Date.now();bis=bis||von+dt*1000;SIMT=von;const rate=dt/Math.max(1e-6,(bis-von)/1000);if(!(dt>0)){SIMT=bis;return;}
  let g=200000,dtH=1e12;
  while(dt>0&&g--){
    starteErf();fuelle();halStart();const et=erfTempo(),ht=halTempo();if(S.hal)dtH=(S.hal.d-S.hal.t)/ht;else dtH=1e12;
    let n=dt;n=Math.min(n,(naechsteGrenze(SIMT)-SIMT)/1000*rate);for(const j of S.jobs)if(j.r)n=Math.min(n,(j.d-j.t)/j.r);for(const e of S.forsch)if(!e.pause)n=Math.min(n,(e.d-e.t)/et);n=Math.min(n,dtH);
    n=Math.min(n,S.lief);const zf=S.cfg.zuzug/100*((steht(NF+NS)?1.25:1)+(steht(AUS)?.15:0));const platz=S.leute.length<betten();if(platz&&zf>0)n=Math.min(n,S.zu/zf);
    n=Math.max(n,.001);dt-=n;SIMT+=n/rate*1000;S.eff+=n;S.lief-=n;if(platz)S.zu-=n*zf;
    for(const j of S.jobs)j.t+=n*j.r;for(const e of S.forsch)if(!e.pause)e.t+=n*et;if(S.hal)S.hal.t+=n*ht;if(komplett(NF,3)){const c=LCAP();for(const k of["stahl","messing","kupfer","stein"])S.lager[k]=Math.min(Math.max(c,S.lager[k]),S.lager[k]+n*c/900);}
    const da=S.jobs.filter(j=>j.t>=j.d-.002);
    if(da.length){S.jobs=S.jobs.filter(j=>j.t<j.d-.002);
      for(const j of da){const t=PLAN[j.f][j.p][j.i];S.who[j.f][j.p][j.i]=j.m||j.c[0];filmTeil(j.f,j.p,j.i,SIMT);
        for(const c of j.c){const p=S.leute.find(q=>q.id===c);if(p){const l=lvl(p);p.xp+=20+j.d*.08;p.teile++;if(lvl(p)>l)melde("level",p);}}
        melde("teil",t);
        if(komplett(j.f,j.p)){logge(`${ETAGEN[j.f].n}: ${PH[j.p]} fertig`);melde("phase",[j.f,j.p]);}}}
    for(const e of S.forsch.filter(e=>e.t>=e.d-.002)){S.mach[e.k]=M(e.k)+1;const p=S.leute.find(q=>q.id===(e.p0??e.p));if(p)p.xp+=300;(S.filmM=S.filmM||[]).push([SIMT,e.k]);
      logge(`${ERF[e.k].n}${ERF[e.k].t.length>1?" "+M(e.k):""} gebaut${p?", erdacht von "+p.n:e.p<0?", erdacht von der Rechenmaschine":""}`);melde("maschine",e.k);}
    S.forsch=S.forsch.filter(e=>e.t<e.d-.002);
    if(S.hal&&S.hal.t>=S.hal.d-.002){const k=S.hal.k;S.auto[k]=(S.auto[k]||0)+1;S.hal=null;logge(`Der Montageautomat hat einen ${AUTO[k]}en gebaut`.replace("Stelzenläuferen","Stelzenläufer"));melde("auto",k);}
    if(!S.fertig&&da.length&&gebautHaupt()>=TOTAL){S.fertig=SIMT;logge("Chronos ist vollendet");melde("fertig");}
    if(S.lief<=.002){S.lief=20*60;S.liefN++;for(const k in S.lager)S.lager[k]=Math.max(S.lager[k],LCAP()*(steht(BAHN)?2:1));melde("lieferung");}
    if(S.zu<=.002&&S.leute.length<betten()){const p=person();S.zu=zuzugDauer(S.leute.length);logge(`${p.n} (${beruf(p)}) ist eingezogen`);melde("zuzug",p);}
  }}
function neuesSpiel(){SIMT=Date.now();S=neuerStand();S.filmAb=S.start;angleichen();planNeu();for(let i=0;i<3;i++)person();S.log=[];logge("Der erste Spatenstich für Chronos");verteileBetten();}
function raumFrei(f,r){const i=PLAN[f][3].findIndex(q=>q.room===r);return S.q[f][3]<=i;}
const ornFrei=f=>S.q[f][5]===0&&S.q[f][4]===0;
function waehle(key,val){S.wahl[key]=val;planNeu();}
if(typeof module!=="undefined")Object.assign(globalThis,{steht,gebautHaupt,autoZahl,TEMPO,vor,neuesSpiel,gebaut,begonnen,trupps,betten,M,getS:()=>S,getT:()=>TOTAL,RUF,melde,kannErf,komplett,flatKomplett,truppsVoll,truppsMensch,offen,aufwand,setS:x=>{S=x},setSim:x=>{SIMT=x}});
