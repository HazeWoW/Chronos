/* ===== CHRONOS – Menüs, Speichern, Start ===== */
const $=q=>document.querySelector(q);
const SVG=(d)=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${d}</svg>`;
const IC={bau:SVG('<path d="M4 21V7l9-4v18M4 7h16M16 7v5M13 21h7M7 11h3M7 15h3"/><rect x="14" y="12" width="4" height="4"/>'),
 etagen:SVG('<path d="M5 21V9l7-6 7 6v12zM5 15h14M12 9v12"/><circle cx="8.5" cy="12" r="1"/>'),
 erf:SVG('<circle cx="12" cy="12" r="4"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4M5 5l2.8 2.8M16.2 16.2 19 19M19 5l-2.8 2.8M7.8 16.2 5 19"/>'),
 leute:SVG('<path d="M7 7h10M9 7V3h6v4"/><circle cx="12" cy="10" r="3"/><path d="M5 21c0-5 3-7 7-7s7 2 7 7"/>'),
 verw:SVG('<circle cx="12" cy="12" r="9"/><path d="M12 12l4-4M7 17h10"/><circle cx="12" cy="12" r="1.4"/>'),
 ganz:SVG('<path d="M7 21V8l5-5 5 5v13M4 21h16M7 13h10M7 17h10"/><circle cx="12" cy="9" r="1.6"/>'),
 ziel:SVG('<circle cx="12" cy="12" r="6"/><path d="M12 3v5M12 16v5M3 12h5M16 12h5"/>'),
 rund:SVG('<path d="M4 8h11v9H4zM15 11l5-3v9l-5-3"/><circle cx="7" cy="5" r="2"/><circle cx="12" cy="5" r="2"/>')};
document.documentElement.style.setProperty("--schn",`url("data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 60 60" fill="none" stroke-linecap="round"><g stroke="#2a1a09" stroke-width="5"><path id="a" d="M58 30C40 30 34 14 20 14c-9 0-12 11-4 13 6 1 8-7 2-8M58 30C40 30 34 46 20 46c-9 0-12-11-4-13 6-1 8 7 2 8M44 30C30 30 22 30 6 30"/></g><path stroke="#d9a94c" stroke-width="2.8" d="M58 30C40 30 34 14 20 14c-9 0-12 11-4 13 6 1 8-7 2-8M58 30C40 30 34 46 20 46c-9 0-12-11-4-13 6-1 8 7 2 8M44 30C30 30 22 30 6 30"/><circle cx="5" cy="30" r="3.4" fill="#ffe9a8"/></svg>')}")`);
const dauer=s=>{s=Math.max(0,Math.round(s));if(s<60)return s+" s";const m=Math.round(s/60);if(m<60)return m+" Min.";const h=Math.floor(m/60);if(h<48)return h+" Std."+(m%60?" "+m%60+" Min.":"");return Math.round(h/24)+" Tage";};
const echt=s=>dauer(s/(S.cfg.tempo/100));
const zahl=n=>n.toLocaleString("de-DE");
const proz=(a,b)=>b?Math.floor(a/b*1000)/10:0;
const SCHL="chronos_stand";
let speicherWarn=false;
function speichern(){S.last=Date.now();try{localStorage.setItem(SCHL,JSON.stringify(S));}catch(e){if(!speicherWarn){speicherWarn=true;UI.meld("Speichern klappt gerade nicht");}}}
function pruefStand(s){return s&&s.v===1&&Array.isArray(s.q)&&s.q.length===NF&&Array.isArray(s.leute)&&Array.isArray(s.jobs);}
function laden(){try{const s=JSON.parse(localStorage.getItem(SCHL));if(!pruefStand(s))return false;S=s;S.cfg=Object.assign({},STANDARD,S.cfg);planNeu();return true;}catch(e){return false;}}
const auf=JSON.parse((()=>{try{return localStorage.getItem("chronos_karten")||"{}"}catch(e){return"{}"}})());
const karte=(id,t,re,in_,std)=>`<div class="karte ${(auf[id]??std)?"auf":""}" data-id="${id}" data-std="${std?1:0}"><button class="kk"><h3>${t}</h3><span data-l="${id}">${re||""}</span></button><div class="ki">${in_}</div></div>`;
const jobText=j=>{const s=stufe(j)[0];const wer=j.m?({kran:"Dampfkran",niet:"Nietautomat",spinne:"Kletterautomat"})[j.m.replace(/\d/,"")]+" "+j.m.slice(-1):j.c.map(i=>S.leute.find(p=>p.id===i)?.n).filter(Boolean).join(" und ");return[({fertigen:"in der Werkhütte",transport:"unterwegs nach oben",einbauen:"wird eingebaut"})[s],wer];};
const jk=j=>j.f+"_"+j.p+"_"+j.i;
const REITER={
 bau:{n:"Bau",sig:()=>S.vorrang+S.fokus+S.jobs.map(j=>jk(j)+stufe(j)[0]).join()+S.log.length+(S.log[0]||[0])[0],html(){
  return karte("vor","Vorrang",VORRANG[S.vorrang].n,Object.entries(VORRANG).map(([k,v])=>`<button class="wahl ${S.vorrang===k?"an":""}" data-a="vorrang" data-v="${k}"><div><b>${v.n}</b><small>${v.b}</small></div></button>`).join("")+`<p style="margin-top:10px">Zusätzlich eine Etage bevorzugen:</p><div class="chips"><button data-a="fokus" data-v="-1" class="${S.fokus<0?"an":""}">Keine</button>${ETAGEN.map((e,i)=>offenEt(i)?`<button data-a="fokus" data-v="${i}" class="${S.fokus===i?"an":""}">${e.n.replace("Wohnetage ","")}</button>`:"").join("")}</div>`,true)
  +karte("jobs","Baustellen",S.jobs.length+" von "+trupps()+" Trupps",S.jobs.map(j=>{const p=PLAN[j.f][j.p][j.i],[a,w]=jobText(j);return`<button class="job" data-a="zeig" data-v="${jk(j)}"><div class="zl"><span>${p.n}</span><em data-r="${jk(j)}"></em></div><small>${ETAGEN[j.f].n}, ${a}<br>${w}</small><div class="rohr duenn"><i data-j="${jk(j)}" style="width:${j.t/j.d*100}%"></i></div></button>`}).join("")||(gebaut()>=TOTAL?"<p>Alles aus Version "+VERSION+" steht. Als Nächstes folgt der Arbeitsbereich.</p>":"<p>Gerade ist alles verbaut, was frei ist.</p>"),true)
  +karte("lager","Material","",`<p>Der Dampfwagen kommt von selbst. Nächste Lieferung in <span data-l="lief"></span></p>`+Object.entries(STOFFE).map(([k,n])=>`<div class="zl"><span>${n}</span><em data-l="m_${k}"></em></div><div class="rohr duenn g"><i data-m="${k}"></i></div>`).join(""))
  +karte("log","Bautagebuch","",S.log.slice(0,25).map(l=>`<div class="zl"><span>${l[1]}</span><em>${new Date(l[0]).toLocaleString("de-DE",{day:"numeric",month:"numeric",hour:"2-digit",minute:"2-digit"})}</em></div>`).join(""));}},
 etagen:{n:"Etagen",sig:()=>JSON.stringify(S.wahl)+S.q.map((q,f)=>q[3]+"_"+(ornFrei(f)?1:0)).join(),html(){
  let h=`<p style="margin:0 2px 10px;font-size:14px;color:var(--tx2)">Räume und Zierrat kannst du ändern, bis dort das erste Stück eingebaut wird. Ohne Wahl entscheidet der Baumeister.</p>`;
  for(let f=NF-1;f>=0;f--){let t=`<p>${ETAGEN[f].z}. ${ETAGEN[f].b}</p>`;PH.forEach((n,p)=>{t+=`<div class="zl"><span>${n}</span><em data-l="e_${f}_${p}"></em></div><div class="rohr duenn ${p>3?"g":""}"><i data-e="${f}_${p}"></i></div>`;});
   if(f>3)for(let r=0;r<4;r++){const w=S.wahl[f+"_"+r]||WAHL0[f+"_"+r],fr=raumFrei(f,r);t+=`<div class="zl" style="margin-top:14px"><span>Wohnung ${r+1}${r<2?" (links)":" (rechts)"}</span><em>${fr?"frei wählbar":"steht fest"}</em></div><div class="chips">${Object.entries(WOHNART).map(([k,n])=>fr||w===k?`<button data-a="wahl" data-k="${f}_${r}" data-v="${k}" class="${w===k?"an":""}" ${fr?"":"disabled"}>${n}</button>`:"").join("")}</div>`;}
   const of=ornFrei(f),o=S.wahl["o"+f]??f%3,m=S.wahl["m"+f]||PLAN[f][0][0].mt;t+=`<div class="zl" style="margin-top:14px"><span>Zierrat</span><em>${of?"frei wählbar":"steht fest"}</em></div><div class="chips">${ORN.map((n,i)=>of||i===o?`<button data-a="orn" data-k="o${f}" data-v="${i}" class="${i===o?"an":""}" ${of?"":"disabled"}>${n}</button>`:"").join("")}</div><div class="zl"><span>Metall</span></div><div class="chips">${Object.entries(METALLE).map(([k,n])=>of||m===k?`<button data-a="wahl" data-k="m${f}" data-v="${k}" class="${m===k?"an":""}" ${of?"":"disabled"}>${n}</button>`:"").join("")}</div><button class="knopf" data-a="etage" data-v="${f}">Etage zeigen</button>`;
   h+=karte("et"+f,ETAGEN[f].n,"",t);}
  return h+`<div class="karte"><button class="kk" data-a="nix"><h3 style="color:var(--tx2)">Darüber geplant: Arbeiten, Freizeit, Uhrenkomplex</h3></button></div>`;}},
 erf:{n:"Erfindungen",sig:()=>JSON.stringify(S.mach)+S.liste.join()+S.forsch.map(e=>e.k).join()+S.cfg.autoErfinden,html(){
  let h=karte("fo","Am Zeichentisch",S.forsch.length?"":"niemand",(S.forsch.map(e=>`<div class="zl"><span>${ERF[e.k].n}${ERF[e.k].t.length>1?" "+(M(e.k)+1):""}</span><em data-f="${e.k}"></em></div><small style="color:var(--tx2)">${S.leute.find(p=>p.id===e.p)?.n||""}, <span data-fs="${e.k}"></span></small><div class="rohr"><i data-fb="${e.k}"></i></div>`).join("")||"<p>Alles erfunden oder noch niemand frei.</p>")+(S.liste.length?`<div class="zl" style="margin-top:12px"><span>Danach</span></div><div class="chips">${S.liste.map((k,i)=>`<button data-a="raus" data-v="${i}">${ERF[k].n} ×</button>`).join("")}</div>`:"")+`<button class="wahl ${S.cfg.autoErfinden?"an":""}" data-a="auto" style="margin-top:10px"><div><b>Erfinder wählen selbst: ${S.cfg.autoErfinden?"an":"aus"}</b><small>Nur, wenn deine Liste leer ist</small></div></button>`,true);
  h+=karte("er","Neue Ideen","",Object.entries(ERF).filter(([k])=>kannErf(k)).map(([k,e])=>{const n=M(k)+S.forsch.filter(x=>x.k===k).length+S.liste.filter(x=>x===k).length;return`<button class="wahl" data-a="erf" data-v="${k}" ${S.liste.length>4?"disabled":""}><div><b>${e.n}${e.t.length>1?" "+(n+1):""}</b><small>${e.b}<br>${e.w}. Dauert ${echt(e.t[n])}</small></div></button>`}).join("")||"<p>Alle Ideen sind umgesetzt.</p>",true);
  return h+karte("ma","Maschinen auf der Baustelle",Object.values(S.mach).reduce((a,b)=>a+b,0),Object.entries(S.mach).map(([k,n])=>`<div class="zl"><span>${ERF[k].n}</span><em>${ERF[k].t.length>1?"Stufe "+n+" von "+ERF[k].t.length:"gebaut"}</em></div>`).join("")||"<p>Noch keine.</p>");}},
 leute:{n:"Leute",sig:()=>S.leute.length+"|"+betten()+S.leute.map(p=>lvl(p)).join(),html(){
  return karte("zu","Zuzug","",`<div class="zl"><span>Bewohner</span><em>${S.leute.length}</em></div><div class="zl"><span>Betten</span><em>${betten()}</em></div><p data-l="zuz" style="margin-top:6px"></p><p>Jede fertige Etage und jede fertige Wohnung bringt weitere Betten. Die Stufe eines Bewohners ist nur eine Anzeige.</p>`,true)
  +karte("le","Bewohner",S.leute.length,S.leute.slice().reverse().map(p=>`<div class="pers"><canvas data-p="${p.id}" width="126" height="162"></canvas><div><b>${p.n}</b><br><small>${beruf(p)}, <span data-pt="${p.id}"></span></small><div class="rohr duenn"><i data-px="${p.id}"></i></div></div><div class="stern">${lvl(p)}</div></div>`).join(""),true);},
  nach(){document.querySelectorAll("canvas[data-p]").forEach(c=>{const p=S.leute.find(q=>q.id==c.dataset.p),x=c.getContext("2d");x.scale(2.5,2.5);figur(x,24,62,p,"steh",0,1);});}},
 verw:{n:"Verwaltung",sig:()=>JSON.stringify([S.cfg.autoErfinden,S.cfg.blaupause,S.cfg.fps,S.cfg.sterne]),html(){const c=S.cfg,rg=(k,n,a,b,s,t)=>`<div class="zl"><span>${n}</span><em data-l="c_${k}">${c[k]} %</em></div><input type="range" min="${a}" max="${b}" step="${s}" value="${c[k]}" data-c="${k}"><p>${t}</p>`,um=(k,n,t)=>`<button class="wahl ${c[k]?"an":""}" data-a="um" data-v="${k}"><div><b>${n}: ${c[k]?"an":"aus"}</b><small>${t}</small></div></button>`;
  return karte("vs","Endausbau-Vorschau","",`<p>Zeigt alles fertig, was in Version ${VERSION} gebaut wird. Dein Spielstand bleibt unberührt.</p><button class="knopf" data-a="vorschau">Vorschau zeigen</button>`,true)
  +karte("te","Tempo","",rg("tempo","Bautempo",25,1000,25,"100 % ist das geplante Tempo. Gilt für Bau und Erfindungen.")+rg("offline","Tempo bei geschlossenem Spiel",0,100,5,"Der Malus: 50 % heißt halbes Tempo, wenn das Spiel zu ist.")+rg("zuzug","Zuzug",0,400,25,"Wie schnell neue Leute kommen."),true)
  +karte("an","Anzeige","",um("blaupause","Blaupause","Geplante Teile des Turms als Linien")+um("sterne","Funkeln","Neue Teile nach einer Pause hervorheben")+`<div class="zl"><span>Bilder pro Sekunde</span></div><div class="chips">${[30,60].map(n=>`<button data-a="fps" data-v="${n}" class="${c.fps===n?"an":""}">${n}</button>`).join("")}</div><p>30 schont den Akku.</p>`)
  +karte("zr","Zeitraffer zum Testen","",`<p>Springt sofort vor. Das lässt sich nicht zurücknehmen, also vorher den Stand sichern.</p>${[[1,"1 Stunde"],[12,"12 Stunden"],[72,"3 Tage"]].map(([v,n])=>`<button class="knopf still" data-a="vorsp" data-v="${v}">${n}</button>`).join("")}`)
  +karte("sp","Spielstand","",`<button class="knopf" data-a="export">Stand anzeigen</button><button class="knopf still" data-a="import">Stand einspielen</button><textarea id="stand" placeholder="Hier erscheint der Stand zum Kopieren, oder füge einen ein."></textarea><button class="knopf rot" data-a="reset" style="margin-top:10px">Neu anfangen</button>`)
  +`<p style="text-align:center;color:var(--tx2);font-size:13px">Chronos ${VERSION}</p>`;}}
};
const offenEt=f=>f===0||komplett(f-1,0);
const UI={tab:null,sig:"",leer:0,
 meld(t){const d=document.createElement("div");d.textContent=t;$("#meld").append(d);while($("#meld").children.length>3)$("#meld").firstChild.remove();setTimeout(()=>d.remove(),4200);},
 info(o){markiert=null;const e=$("#info");clearTimeout(UI.it);if(!o){e.innerHTML="";return;}let h;if(o.person){const p=o.person;h=`<b>${p.n}</b><small>${beruf(p)}, Stufe ${lvl(p)}, ${zahl(p.teile)} Teile eingebaut<br>${tut(p)}</small>`;}
  else{const p=o.teil;markiert=p;const j=S.jobs.find(j=>j.f===p.f&&j.p===p.ph&&j.i===p.i);let w=S.who[p.f]?.[p.ph]?.[p.i];w=typeof w==="string"?({kran:"einem Dampfkran",niet:"einem Nietautomaten",spinne:"einem Kletterautomaten"})[w.replace(/\d/,"")]:S.leute.find(l=>l.id===w)?.n;h=`<b>${p.n}</b><small>${ETAGEN[p.f].n}${j?", "+jobText(j)[0]:w?", eingebaut von "+w:""}</small>`;}
  e.innerHTML=`<div>${h}</div>`;UI.it=setTimeout(()=>UI.info(null),5000);},
 rund(an){rundgang=an;wiederZeit=0;$('[data-k=rund]').classList.toggle("an",an);},
 oeffne(t){UI.leer=0;if(!t||UI.tab===t){UI.tab=null;$("#blatt").classList.remove("auf");}else{UI.tab=t;UI.info(null);$("#blatt").classList.add("auf");$("#bt").textContent=REITER[t].n;UI.bau(true);$("#inh").scrollTop=0;}
  document.querySelectorAll("#tabs button").forEach(b=>b.classList.toggle("an",b.dataset.t===UI.tab));},
 bau(z){if(!UI.tab)return;const r=REITER[UI.tab],s=UI.tab+r.sig();if(!z&&(s===UI.sig||UI.druck||document.activeElement?.id==="stand"))return;UI.sig=s;const i=$("#inh"),y=i.scrollTop;const alt=$("#stand")?.value;i.innerHTML=r.html();if(alt&&$("#stand"))$("#stand").value=alt;i.scrollTop=y;r.nach&&r.nach();UI.live();},
 live(){const g=gebaut();$("#kp").textContent=proz(g,TOTAL).toLocaleString("de-DE")+" %";$("#kb").style.width=g/TOTAL*100+"%";$("#kt").textContent=`${zahl(g)} von ${zahl(TOTAL)} Teilen, ${S.leute.length} Leute`;
  if(!UI.tab)return;const T=(k,v)=>document.querySelectorAll(`#inh [data-l="${k}"]`).forEach(e=>{if(e.textContent!==v)e.textContent=v;});
  document.querySelectorAll("#inh [data-j]").forEach(e=>{const j=S.jobs.find(j=>jk(j)===e.dataset.j);if(j)e.style.width=j.t/j.d*100+"%";});document.querySelectorAll("#inh [data-r]").forEach(e=>{const j=S.jobs.find(j=>jk(j)===e.dataset.r);if(j)e.textContent="noch "+echt(j.d-j.t);});
  if(UI.tab==="bau"){T("lief",echt(S.lief));for(const k in STOFFE){T("m_"+k,Math.max(0,S.lager[k])+"");const b=$(`#inh [data-m=${k}]`);if(b)b.style.width=Math.min(100,S.lager[k]/LCAP()*100)+"%";}}
  if(UI.tab==="etagen")for(let f=0;f<NF;f++){let a=0,b=0;for(let p=0;p<7;p++){const n=fertig(f,p),m=PLAN[f][p].length;a+=n;b+=m;T(`e_${f}_${p}`,`${n} von ${m}`);const e=$(`#inh [data-e="${f}_${p}"]`);if(e)e.style.width=n/m*100+"%";}T("et"+f,proz(a,b).toLocaleString("de-DE")+" %");}
  if(UI.tab==="erf")for(const e of S.forsch){const q=e.t/e.d;const a=$(`#inh [data-f=${e.k}]`);if(a){a.textContent="noch "+echt(e.d-e.t);$(`#inh [data-fb=${e.k}]`).style.width=q*100+"%";$(`#inh [data-fs=${e.k}]`).textContent=q<.6?"zeichnet den Entwurf":"baut die Maschine zusammen";}}
  if(UI.tab==="leute"){T("zuz",S.leute.length>=betten()?"Alle Betten sind belegt. Neue Leute kommen, sobald die nächste Wohnung oder Etage fertig ist.":S.cfg.zuzug?`Der nächste neue Bewohner kommt in etwa ${echt(S.zu/(S.cfg.zuzug/100)).replace(/\.$/,"")}.`:"Zuzug ist in der Verwaltung ausgeschaltet.");for(const p of S.leute){const a=$(`#inh [data-pt="${p.id}"]`);if(a){const t=tut(p);if(a.textContent!==t)a.textContent=t;$(`#inh [data-px="${p.id}"]`).style.width=lvlRest(p)*100+"%";}}}},
 dialog(h){$("#dial").innerHTML=`<div class="dbox">${h}</div>`;$("#dial").classList.add("auf");},zuDialog(){$("#dial").classList.remove("auf");}
};
function tut(p){const j=S.jobs.find(j=>j.c.includes(p.id));if(j)return PLAN[j.f][j.p][j.i].n+", "+jobText(j)[0];if(S.forsch.some(e=>e.p===p.id))return"tüftelt an einer Erfindung";return"hat gerade Pause";}
RUF.f=(a,x)=>{if(RUF.still){if(a==="teil"&&S.cfg.sterne)RUF.still.push(x);return;}if(a==="teil"){if(!VOR)teilFertig(x);neuTeile.push({p:x,t:4});UI.leutSig=0;}
 else if(a==="phase")UI.meld(`${ETAGEN[x[0]].n}: ${PH[x[1]]} fertig`);else if(a==="maschine")UI.meld(`Neu gebaut: ${ERF[x].n}`);else if(a==="zuzug")UI.meld(`${x.n} ist eingezogen`);};
const Z={a:null};
function vergleich(){return{q:S.q.map(q=>q.slice()),g:gebaut(),l:S.leute.length,m:Object.assign({},S.mach),ph:S.q.map((q,f)=>PH.map((_,p)=>komplett(f,p)))};}
function nachholen(sek,bau){const v=vergleich();RUF.still=[];vor(bau);const neu=RUF.still;RUF.still=null;abgleich();neuTeile=S.cfg.sterne?neu.slice(-260).map(p=>({p,t:14+Math.random()*4})):[];
 const d=gebaut()-v.g;if(d<=0&&sek<600)return;const li=[];li.push(`${zahl(d)} ${d===1?"Teil":"Teile"} eingebaut`);const nl=S.leute.slice(v.l);if(nl.length)li.push(nl.length===1?`${nl[0].n} ist eingezogen`:`${nl.length} neue Leute: ${nl.slice(0,4).map(p=>p.n).join(", ")}${nl.length>4?" und mehr":""}`);
 for(const k in S.mach)if((S.mach[k]||0)>(v.m[k]||0))li.push(`Neu gebaut: ${ERF[k].n}${ERF[k].t.length>1?" "+S.mach[k]:""}`);const fe=[];S.q.forEach((q,f)=>PH.forEach((n,p)=>{if(komplett(f,p)&&!v.ph[f][p])fe.push(`${ETAGEN[f].n}: ${n} fertig`);}));li.push(...fe.slice(0,6));
 UI.dialog(`<h2>Es wurde weitergebaut</h2><p>Du warst ${dauer(sek)} weg.</p><ul>${li.map(x=>`<li>${x}</li>`).join("")}</ul>${S.cfg.sterne&&d>0?"<p>Die neuen Teile funkeln gleich kurz auf.</p>":""}<button class="knopf" data-a="weiter" style="width:100%">Ansehen</button>`);}
function takt(){if(document.hidden)return;const n=Date.now();let d=(n-S.last)/1000;S.last=n;if(d<=0)return;const t=S.cfg.tempo/100;if(d>90)nachholen(d,d*t*S.cfg.offline/100);else vor(d*t);UI.live();UI.bau();
 if(!UI.tab&&!$("#leiste").classList.contains("zu")){UI.leer+=d;if(UI.leer>12)$("#leiste").classList.add("zu");}}
function aktion(a,b){const v=b.dataset.v;
 if(a==="vorrang"){S.vorrang=v;}else if(a==="fokus")S.fokus=+v;
 else if(a==="zeig"){const j=S.jobs.find(j=>jk(j)===v);if(j){const p=PLAN[j.f][j.p][j.i];const st=stufe(j)[0];UI.oeffne(null);if(st==="fertigen")flieg(-980,-60,1.3);else zeigTeil(p,1.7);UI.info({teil:p});}return;}
 else if(a==="etage"){UI.oeffne(null);flieg(0,BASE(+v)-110,VW/1080);return;}
 else if(a==="wahl"||a==="orn"){const k=b.dataset.k;const ok=/^[om]/.test(k)?ornFrei(+k.slice(1)):raumFrei(+k[0],+k[2]);if(!ok){UI.meld("Dort wird schon gebaut");}else{waehle(k,a==="orn"?+v:v);abgleich();}}
 else if(a==="erf"){if(kannErf(v)&&S.liste.length<5)S.liste.push(v);}else if(a==="raus")S.liste.splice(+v,1);
 else if(a==="auto")S.cfg.autoErfinden=!S.cfg.autoErfinden;else if(a==="um"){S.cfg[v]=!S.cfg[v];}else if(a==="fps")S.cfg.fps=+v;
 else if(a==="vorschau"){VOR=true;abgleich();UI.oeffne(null);$("#vorEnde").classList.add("an");ganz();return;}
 else if(a==="vorsp"){const s=+v*3600;nachholen(s,s*S.cfg.tempo/100);UI.oeffne(null);}
 else if(a==="export"){speichern();const t=$("#stand");t.value=btoa(unescape(encodeURIComponent(JSON.stringify(S))));t.focus();t.select();try{navigator.clipboard.writeText(t.value).then(()=>UI.meld("Stand kopiert"),()=>{});}catch(e){}return;}
 else if(a==="import"){try{const s=JSON.parse(decodeURIComponent(escape(atob($("#stand").value.trim()))));if(!pruefStand(s))throw 0;Z.a=s;UI.dialog(`<h2>Stand einspielen?</h2><p>Dein jetziger Stand wird dabei ersetzt.</p><button class="knopf" data-a="importja">Einspielen</button><button class="knopf still" data-a="weiter">Abbrechen</button>`);}catch(e){UI.meld("Das ist kein gültiger Stand");}return;}
 else if(a==="importja"){S=Z.a;S.cfg=Object.assign({},STANDARD,S.cfg);S.last=Date.now();planNeu();LR.clear();abgleich();UI.zuDialog();UI.meld("Stand eingespielt");ganz();}
 else if(a==="reset"){UI.dialog(`<h2>Wirklich neu anfangen?</h2><p>${zahl(gebaut())} Teile und alle ${S.leute.length} Bewohner gehen verloren.</p><button class="knopf rot" data-a="resetja">Neu anfangen</button><button class="knopf still" data-a="weiter">Abbrechen</button>`);return;}
 else if(a==="resetja"){const c=S.cfg;neuesSpiel();S.cfg=c;LR.clear();neuTeile=[];abgleich();UI.zuDialog();UI.oeffne(null);ganz();}
 else if(a==="weiter"){UI.zuDialog();return;}
 speichern();UI.bau(true);}
document.addEventListener("click",e=>{const b=e.target.closest("button");if(!b)return;if(b.dataset.a){aktion(b.dataset.a,b);return;}
 if(b.classList.contains("kk")){const k=b.parentElement;k.classList.toggle("auf");auf[k.dataset.id]=k.classList.contains("auf");try{localStorage.setItem("chronos_karten",JSON.stringify(auf));}catch(e){}return;}
 if(b.dataset.t)return UI.oeffne(b.dataset.t);if(b.id==="bz")return UI.oeffne(null);
 if(b.id==="lgr"){UI.leer=0;const l=$("#leiste");l.classList.toggle("zu");if(l.classList.contains("zu"))UI.oeffne(null);return;}
 if(b.id==="vorEnde"){VOR=false;abgleich();b.classList.remove("an");ganz();return;}
 if(b.dataset.k==="ganz"){UI.rund(false);ganz();}else if(b.dataset.k==="bau"){UI.rund(false);naechsteBaustelle();}else if(b.dataset.k==="rund")UI.rund(!rundgang);});
document.addEventListener("input",e=>{const k=e.target.dataset?.c;if(k){S.cfg[k]=+e.target.value;const l=$(`#inh [data-l=c_${k}]`);if(l)l.textContent=S.cfg[k]+" %";}});
document.addEventListener("pointerdown",e=>{if(e.target.closest("#inh"))UI.druck=true;},true);for(const n of["pointerup","pointercancel"])document.addEventListener(n,()=>setTimeout(()=>UI.druck=false,60),true);
document.addEventListener("gesturestart",e=>e.preventDefault());
document.addEventListener("visibilitychange",()=>{if(document.hidden)speichern();else takt();});addEventListener("pagehide",speichern);
addEventListener("resize",()=>{groesse();klemme();});
function start(){$("#tabs").innerHTML=Object.entries(REITER).map(([k,r])=>`<button data-t="${k}">${IC[k]}<span>${r.n}</span></button>`).join("");$('[data-k=ganz]').innerHTML=IC.ganz;$('[data-k=bau]').innerHTML=IC.ziel;$('[data-k=rund]').innerHTML=IC.rund;
 groesse();const alt=laden();if(!alt)neuesSpiel();abgleich();ganz(true);if(!alt)UI.dialog(`<h2>Chronos</h2><p>Drei Leute, eine Grube und ein großer Plan: eine Uhr, so hoch wie ein Berg.</p><p>Du entscheidest, was Vorrang hat, was erfunden wird und wie die Räume aussehen. Gebaut wird von allein.</p><p>Zwei Finger zoomen, ein Tipp auf ein Teil verrät, was es ist und wer es eingebaut hat.</p><button class="knopf" data-a="weiter" style="width:100%">Baubeginn</button>`);
 takt();speichern();UI.live();requestAnimationFrame(t=>{letzt=t;bild(t);});setInterval(takt,500);setInterval(speichern,10000);
 if("serviceWorker"in navigator&&location.protocol==="https:")navigator.serviceWorker.register("sw.js").catch(()=>{});}
start();
