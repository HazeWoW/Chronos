/* ===== CHRONOS – Sonne, Schichten, Betten, Wetterlage, Film-Aufzeichnung (ohne Grafik) ===== */
let SIMT=0;            // Uhrzeit, zu der gerade gebaut wird (auch beim Nachholen nach einer Pause)
const STD=3600e3, TAGMS=864e5;
/* Sonnenauf- und -untergang für die Mitte Deutschlands */
const SONC={k:null,v:null};
function sonne(ms){const d=new Date(ms),k=d.getFullYear()+"_"+d.getMonth()+"_"+d.getDate();if(SONC.k===k)return SONC.v;
  const n=Math.round((Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())-Date.UTC(d.getFullYear(),0,0))/TAGMS),r=Math.PI/180,dek=-23.44*Math.cos(2*Math.PI*(n+10)/365)*r,lat=51*r;
  const H0=Math.acos((Math.sin(-.83*r)-Math.sin(lat)*Math.sin(dek))/(Math.cos(lat)*Math.cos(dek)))/r/15,B=2*Math.PI*(n-81)/364,e=9.87*Math.sin(2*B)-7.53*Math.cos(B)-1.5*Math.sin(B);
  const m=Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())+(12-10/15-e/60)*STD;SONC.k=k;SONC.v={auf:m-H0*STD,unter:m+H0*STD,mittag:m,dek,lat};return SONC.v;}
const hell=ms=>{const s=sonne(ms);return ms>s.auf&&ms<s.unter;};
function sonnenhoehe(ms){const s=sonne(ms),w=(ms-s.mittag)/STD*15*Math.PI/180;return Math.asin(Math.sin(s.lat)*Math.sin(s.dek)+Math.cos(s.lat)*Math.cos(s.dek)*Math.cos(w))*180/Math.PI;}
/* Schichten */
const T0=()=>Math.min(S.cfg.tag0,S.cfg.tag1-4), T1=()=>S.cfg.tag1;
const stunde=ms=>{const d=new Date(ms);return d.getHours()+d.getMinutes()/60+d.getSeconds()/3600+d.getMilliseconds()/3600e3;};
const tagschicht=ms=>{const h=stunde(ms);return h>=T0()&&h<T1();};
const woche=ms=>Math.floor(((ms-T0()*STD-new Date(ms).getTimezoneOffset()*6e4)/TAGMS+3)/7);
const NAC={k:"",v:new Set()};
function nachtLeute(ms){const n=S.leute.length,w=woche(ms),k=w+"|"+n+"|"+S.cfg.nachtT+"|"+S.seed;if(NAC.k===k)return NAC.v;const a=S.cfg.nachtT>0&&n>1?Math.min(n-1,Math.max(1,Math.round(n*S.cfg.nachtT/100))):0,s=new Set(),v=((w*Math.max(1,a))%n+n)%n;for(let i=0;i<a;i++)s.add(S.leute[(v+i)%n].id);NAC.k=k;NAC.v=s;return s;}
const imDienst=(p,ms)=>nachtLeute(ms).has(p.id)!==tagschicht(ms);
/* arbeit, frei oder schlaf */
function lage(p,ms){const nacht=nachtLeute(ms).has(p.id),tag=tagschicht(ms);if(nacht!==tag)return"arbeit";const h=stunde(ms),lang=nacht?T1()-T0():24-(T1()-T0()),her=nacht?h-T0():(h-T1()+24)%24,schlaf=Math.min(8,lang*2/3);
  return nacht?(her<schlaf?"schlaf":"frei"):(her<lang-schlaf?"frei":"schlaf");}
function naechsteGrenze(ms){const d=new Date(ms),h=x=>{const e=new Date(d);e.setHours(Math.floor(x),(x%1)*60,0,0);let t=e.getTime();if(t<=ms){e.setDate(e.getDate()+1);t=e.getTime();}return t;};let g=Math.min(h(T0()),h(T1()));const s=sonne(ms);if(s.auf>ms)g=Math.min(g,s.auf);else if(s.unter>ms)g=Math.min(g,s.unter);const mn=new Date(d);mn.setHours(24,0,0,0);return Math.max(ms+1,Math.min(g,mn.getTime()));}
/* Betten: jeder hat sein eigenes, Wohnungen zuerst */
function alleBetten(){const a=[];for(let f=4;f<8;f++)for(let r=0;r<4;r++)if(flatKomplett(f,r))for(let i=0;i<3;i++)a.push("w"+f+"_"+r+"_"+i);if(steht(NF+NS))for(let i=0;i<6;i++)a.push("g0_0_"+i);for(let f=0;f<NF;f++)if(komplett(f,0))for(let i=0;i<2;i++)a.push("e"+f+"_0_"+i);for(let i=0;i<8;i++)a.push("z0_0_"+i);return a;}
function verteileBetten(){const alle=alleBetten(),gut=new Set(alle),be=new Map();for(const p of S.leute){if(p.heim&&(!gut.has(p.heim)||be.has(p.heim)))p.heim=null;if(p.heim)be.set(p.heim,p);}
  for(const p of S.leute){if(p.heim&&(p.heim[0]==="w"||p.heim[0]==="g"))continue;const n=alle.find(b=>!be.has(b)&&(!p.heim||b[0]==="w"||b[0]==="g"));if(n){if(p.heim)be.delete(p.heim);p.heim=n;be.set(n,p);}}}
function bettPlatz(p){if(!p.heim)return{f:-1,x:838,zelt:1};const[a,b,c]=p.heim.slice(1).split("_").map(Number),t=p.heim[0];
  if(t==="z")return{f:-1,x:838+(c%6)*92+(c>5?14:0),zelt:1,y:0};
  if(t==="g")return{f:NF+NS,x:568+c*42,y:BASE(NF+NS)-14-14,falt:1};
  if(t==="e")return{f:a,x:c?210:-160,y:BASE(a)-28,falt:1};
  const x0=FLATX[b],m=PLAN[a][3].filter(q=>q.room===b&&(q.t==="bett"||q.t==="hochbett"));let k=c;for(const q of m){const n=q.t==="hochbett"?2:1;if(k<n)return{f:a,x:q.x+q.w-3,y:k?q.y+17:q.y+q.h-21};k-=n;}
  return{f:a,x:x0+82+k*56-(k>1?112:0),y:BASE(a)-28,falt:1};}
const heimName=p=>{if(!p.heim)return"noch ohne Bett";const[a,b]=p.heim.slice(1).split("_").map(Number);return{z:"Zelt am Bauplatz",g:"Gewächshaus",e:"Schlafplatz in "+(ETAGEN[a]||{}).n,w:(ETAGEN[a]||{}).n+", Wohnung "+(b+1)}[p.heim[0]];};
/* Wetterlage: aus dem Datum berechnet, damit sie immer gleich bleibt */
const WBL=4*STD;const wz=(a,b)=>{const s=Math.sin(a*12.9898+b*78.233)*43758.5453;return s-Math.floor(s);};
const WKL={winter:[["schnee",.34],["nebel",.12],["regen",.1],["wolken",.2],["klar",1]],fruehling:[["regen",.26],["nebel",.07],["gewitter",.06],["wolken",.22],["klar",1]],sommer:[["regen",.14],["gewitter",.12],["wolken",.2],["klar",1]],herbst:[["laub",.27],["regen",.23],["nebel",.18],["wolken",.14],["klar",1]]};
function wetterBlock(i){const d=new Date(i*WBL),m=d.getMonth();if(m===11&&d.getDate()>=23&&d.getDate()<=26&&wz(i,5)<.62)return"schnee";const L=WKL[m<2||m===11?"winter":m<5?"fruehling":m<8?"sommer":"herbst"],r=wz(i>>1,3);let s=0;for(const[a,p]of L){s+=p;if(r<s)return a;}return"klar";}
function wetter(ms){if(!S.cfg.wetter)return{art:"klar",st:0};if(S.cfg.wetterArt&&S.cfg.wetterArt!=="auto")return{art:S.cfg.wetterArt,st:1};const i=Math.floor(ms/WBL),q=(ms/WBL)%1,a=wetterBlock(i),r=.07;let st=1;if(q<r&&wetterBlock(i-1)!==a)st=q/r;if(q>1-r&&wetterBlock(i+1)!==a)st=(1-q)/r;return{art:a,st:st*(.6+.4*wz(i,7))};}
const SCL={k:-1,v:0};function schneeLage(ms){if(!S.cfg.wetter)return 0;if(S.cfg.wetterArt==="schnee")return 1;if(S.cfg.wetterArt&&S.cfg.wetterArt!=="auto")return 0;const k=Math.floor(ms/6e5);if(SCL.k===k)return SCL.v;let v=0;const e=ms/WBL,i1=Math.floor(e);for(let i=i1-24;i<=i1;i++){const a=wetterBlock(i),t=i===i1?e-i1:1;v+=a==="schnee"?.45*t:a==="regen"||a==="gewitter"?-.4*t:-.07*t;v=Math.max(0,Math.min(1,v));}SCL.k=k;SCL.v=v;return v;}
/* Baufilm: jedes fertige Teil mit seiner Zeit, 7 Zeichen je Teil */
const Z64="0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz-_";
const z64=(n,l)=>{let s="";for(let i=0;i<l;i++){s=Z64[n%64]+s;n=Math.floor(n/64);}return s;};
function filmTeil(f,p,i,ms){S.film+=z64((p<7?f*7+p:280+f)*512+i,3)+z64(Math.max(0,Math.round((ms-S.start)/1e4)),4);}
function filmLesen(){const V={};for(let i=0;i<64;i++)V[Z64[i]]=i;const n=(a,l)=>{let r=0;for(let i=0;i<l;i++)r=r*64+V[S.film[a+i]];return r;},L=[];let t=S.start;for(let a=0;a+7<=S.film.length;a+=7){const c=n(a,3);t=Math.max(t,S.start+n(a+3,4)*1e4);const d=Math.floor(c/512);L.push(d<280?{f:Math.floor(d/7),p:d%7,i:c%512,t}:{f:d-280,p:7,i:c%512,t});}return L;}
/* Für Stände von vor 1.3: Reihenfolge nach den Bauregeln, Zeiten nach Aufwand und Bautagebuch */
function filmErgaenzen(){if(S.film!==undefined)return;S.film="";const echt=S,jetzt=Math.max(S.last||0,S.start+1),be=new Set(S.jobs.map(j=>j.f+"_"+j.p+"_"+j.i));
  const E=[],anker=[],log=S.log.map(l=>[l[0],l[1]]);S=Object.assign({},echt,{jobs:[],q:Array.from({length:NT},()=>PH.map(()=>0)),anb:Object.fromEntries(Object.keys(ANBV).map(k=>[k,true]))});
  try{const ziel=echt.q,R=rng(echt.seed%99991+1);let rest=0;for(const q of ziel)for(const x of q)rest+=x;let w=0;
    while(rest>0){let c=[],su=0;for(let f=0;f<NT;f++)for(let p=0;p<PH.length;p++){const r=ziel[f][p]-S.q[f][p];if(r>0&&offen(f,p)){c.push([f,p,r]);su+=r;}}
      if(!c.length)for(let f=0;f<NT&&!c.length;f++)for(let p=0;p<PH.length;p++)if(ziel[f][p]>S.q[f][p]){c.push([f,p,1]);su=1;break;}
      let r=R()*su,x=c[c.length-1];for(const y of c)if((r-=y[2])<=0){x=y;break;}const[f,p]=x,i=S.q[f][p]++;rest--;w+=aufwand(E.length);if(!be.has(f+"_"+p+"_"+i))E.push([f,p,i,w]);
      if(S.q[f][p]===PLAN[f][p].length){const l=log.find(l=>l[1]===`${ETAGEN[f].n}: ${PH[p]} fertig`);if(l)anker.push([E.length-1,l[0]]);}}
  }finally{S=echt;}
  if(!E.length){S.filmAb=S.start;return;}const A=[[0,S.start]];for(const[i,t]of anker)if(i>A[A.length-1][0]&&t>A[A.length-1][1]&&t<jetzt)A.push([i,t]);A.push([E.length-1,jetzt]);let k=0;
  for(let i=0;i<E.length;i++){while(k<A.length-2&&i>A[k+1][0])k++;const[a,ta]=A[k],[b,tb]=A[k+1],q=b>a?(E[i][3]-E[a][3])/Math.max(1e-9,E[b][3]-E[a][3]):1;filmTeil(E[i][0],E[i][1],E[i][2],ta+(tb-ta)*Math.max(0,Math.min(1,q)));}
  S.filmAb=jetzt;}
if(typeof module!=="undefined")Object.assign(globalThis,{sonne,hell,sonnenhoehe,tagschicht,nachtLeute,imDienst,lage,naechsteGrenze,alleBetten,verteileBetten,bettPlatz,heimName,wetter,wetterBlock,schneeLage,filmTeil,filmLesen,filmErgaenzen});
