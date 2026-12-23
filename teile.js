/* ===== CHRONOS – Bauplan: erzeugt jedes Einzelteil des Turms ===== */
const FH=260, HW=500, NF=13, NS=3, NT=19; // Etagen, Stollen, alles zusammen
const XB=[260,520,780,-260,-1040,-1560], XX=[-990,-990,-990,645,620,700];
const BASE=f=>f<NF?(3-f)*FH:XB[f-NF];
const istStollen=f=>f>=NF&&f<NF+NS, istAnbau=f=>f>=NF+NS;
function rng(s){return()=>{s|=0;s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const TN={ // Name, Material, Gewicht
 slab:["Bodenträger","stahl",1.5],steg:["Laufsteg","stahl",1],col:["Nietsäule","stahl",1.6],beam:["Deckenträger","stahl",1.2],wand:["Wandfeld","stein",1.2],stripw:["Getriebeplatte","stahl",1],leiter:["Steigleiter","stahl",.7],strebe:["Gitterstrebe","stahl",.8],schacht:["Schachtgitter","stahl",1],
 gear:["Zahnrad","messing",1.2],lager:["Lagerbock","stahl",.9],sockel:["Steinsockel","stein",1.4],zyl:["Dampfzylinder","kupfer",2.4],kolben:["Kolben und Pleuel","stahl",1.8],kessel:["Dampfkessel","kupfer",3],stirn:["Feuertür","stahl",1.6],dom:["Dampfdom","kupfer",1.4],
 rohrv:["Steigrohr","kupfer",1],rohrh:["Dampfleitung","kupfer",1],ventil:["Ventilrad","messing",.6],mano:["Manometer","glas",.6],kabel:["Kabelstrang","kupfer",.5],kasten:["Verteilerkasten","messing",.7],heiz:["Heizkörper","stahl",.9],schorn:["Schornsteinschuss","stein",1.8],postr:["Rohrpoststrang","glas",1],
 bogen:["Zierbogen","messing",1.2],pil:["Pilaster","messing",1.3],gesims:["Gesims","messing",1],gel:["Geländer","messing",.9],blende:["Bullaugenblende","messing",1.1],fass:["Fassadenplatte","stein",1.5],butt:["Strebepfeiler","stein",1.7],erker:["Balkon","messing",1.4],
 ranke:["Zierranke","messing",.8],eck:["Eckornament","messing",.7],roset:["Rosette","messing",.6],niet:["Nietenband","messing",.6],medal:["Medaillon","messing",.9],kette:["Hängekette","messing",.5],filig:["Filigrangitter","messing",.9],schild:["Etagenschild","messing",.8],krone:["Bekrönung","messing",.9],volute:["Volute","messing",1],speier:["Wasserspeier","kupfer",1],schluss:["Schlussstein","messing",.6],
 lampe:["Wandlampe","glas",.6],kron:["Kronleuchter","glas",1.1],laterne:["Laterne","glas",.7],roehre:["Glimmröhre","glas",.6],kett:["Lichterkette","glas",.6],
 vent:["Deckenventilator","messing",1],uhr:["Wanduhr","messing",.8],
 stolw:["Stollenwand","stein",1.3],stempel:["Grubenstempel","holz",1],gleis:["Grubengleis","stahl",.8],portal:["Stollenportal","messing",1.6],trag:["Tragarm","stahl",1.8],mast:["Ankermast","stahl",2],glasw:["Glaswand","glas",1.1],glasd:["Glaskuppel","glas",1.8],
 huelle:["Luftschiffhülle","holz",3],gondel:["Luftschiffgondel","holz",2.2],leitw:["Leitwerk","stahl",1.6],prop:["Luftschraube","messing",1.6],kuppel:["Drehkuppel","kupfer",3.2],teleskop:["Großes Teleskop","messing",3]};
const MOBEL={teppich:"Teppich",bett:"Bett",hochbett:"Etagenbett",schrank:"Schrank",tisch:"Tisch",stuhl:"Stuhl",sessel:"Ohrensessel",regal:"Bücherregal",bild:"Gemälde",truhe:"Truhe",ofen:"Kanonenofen",kamin:"Kamin",werkbank:"Werkbank",werkz:"Werkzeugwand",globus:"Globus",fernrohr:"Fernrohr",orgel:"Dampforgel",gramm:"Grammofon",pflanze:"Topfpflanze",terra:"Glashaus",haenge:"Hängepflanze",luftschiff:"Luftschiffmodell",steuer:"Steuerrad",anker:"Anker",karte:"Seekarte",wanne:"Badewanne",spiegel:"Spiegel",destille:"Destille",tafel:"Konstruktionstafel",naeh:"Nähmaschine",harfe:"Harfe",schreib:"Schreibtisch",
 fassl:"Fass",kiste:"Kiste",lagerr:"Lagerregal",kohle:"Kohlenhaufen",tank:"Druckbehälter",pumpe:"Kolbenpumpe",oel:"Ölkanne",amboss:"Amboss",dreh:"Drehbank",herd:"Dampfherd",topf:"Kupfertöpfe",theke:"Tresen",tafelt:"Lange Tafel",tuer:"Prunktor",saeule:"Schaukasten",telegraf:"Telegraf",vorhang:"Vorhang",giess:"Schmelzofen",tiegel:"Gießtiegel",form:"Gussform",hammerw:"Dampfhammer",fraesm:"Zahnradfräse",schleif:"Schleifstein",band:"Fließband",arm:"Greifarm",robo:"Halbfertiger Automat",rechner:"Rechenmaschine",zeichen:"Zeichentisch",webst:"Webstuhl",presse:"Druckerpresse",glaso:"Glasofen",kolbenr:"Kolbenregal",uhrent:"Uhrmachertisch",bohrer:"Bohrautomat",lore:"Lore",becken:"Wasserbecken",beet:"Hochbeet",palme:"Palme",bank:"Gartenbank",sternk:"Himmelsmodell"};
const DYT=["uhr","vent","pumpe","hammerw","fraesm","schleif","band","arm","rechner","webst","presse","bohrer","lore","sternk","prop","kuppel","teleskop"];
const MMAT={bett:"holz",hochbett:"holz",schrank:"holz",tisch:"holz",stuhl:"holz",regal:"holz",terra:"glas",spiegel:"glas",destille:"glas",ofen:"stahl",amboss:"stahl",dreh:"stahl",tank:"kupfer",wanne:"kupfer",topf:"kupfer",orgel:"messing",herd:"stahl",pumpe:"stahl",gramm:"messing",kamin:"stein",kohle:"stein",giess:"stein",tiegel:"stahl",form:"stein",hammerw:"stahl",fraesm:"stahl",schleif:"stein",band:"stahl",arm:"messing",robo:"kupfer",rechner:"messing",presse:"stahl",glaso:"stein",kolbenr:"glas",bohrer:"stahl",lore:"stahl",becken:"stein",sternk:"messing"};
/* Möbel: typ,x,höhe über Boden,breite,höhe */
const RAUM={
 familie:"teppich,14,0,124,5|hochbett,3,0,54,84|schrank,60,0,26,66|tisch,96,0,34,25|stuhl,86,0,13,30|stuhl,128,0,13,30|bild,64,92,20,24|uhr,98,92,20,20|truhe,20,0,26,16|haenge,134,112,14,40|bild,92,66,14,18|vorhang,122,54,26,56|spiegel,58,70,1,1|vent,60,146,50,20",
 erfinder:"teppich,40,0,70,5|bett,3,0,52,32|werkbank,62,0,60,38|werkz,62,62,58,36|tafel,6,56,48,44|destille,124,0,24,56|stuhl,84,0,14,30|truhe,58,0,18,14|uhr,126,84,20,20|luftschiff,30,110,60,30|regal,6,104,40,18|lager2,0,0,1,1|vent,96,146,46,20",
 kapitaen:"teppich,20,0,110,5|bett,3,0,56,32|steuer,12,60,40,40|karte,62,60,44,34|schreib,64,0,46,30|stuhl,80,0,14,32|anker,122,64,24,36|truhe,120,0,28,20|fernrohr,110,0,30,60|globus,66,30,16,24|luftschiff,56,106,70,32|uhr,124,108,18,18|vorhang,0,104,30,40",
 biblio:"teppich,30,0,90,5|regal,2,0,42,116|regal,46,0,34,116|sessel,88,0,30,40|globus,122,0,24,46|bett,98,64,1,1|bild,88,66,24,28|uhr,118,72,22,22|haenge,90,112,14,36|bild,120,102,22,18|gramm,84,42,1,1|hochbett,0,0,1,1|truhe,60,0,1,1|bettn,84,0,1,1|vent,86,146,50,20",
 musik:"teppich,16,0,120,5|orgel,2,0,62,120|gramm,68,0,24,52|sessel,96,0,30,40|harfe,124,0,26,64|bild,70,74,22,26|uhr,100,78,22,22|bild,128,78,18,24|haenge,70,114,14,34|vent,92,146,50,20",
 garten:"teppich,30,0,80,5|bett,3,0,50,32|terra,58,0,44,62|pflanze,106,0,20,44|pflanze,128,0,20,58|haenge,8,106,16,46|haenge,36,112,14,38|haenge,108,104,16,48|haenge,132,112,14,38|bild,8,58,20,22|uhr,32,58,20,20|spiegel,64,76,30,24|pflanze,46,0,10,20|vent,56,146,46,20"
};
const GROSS={
 "0L":"sockel2|kohle,2,0,46,30|oel,58,0,14,20|werkz,8,86,50,34|bild,270,104,22,24|uhr,70,100,26,26",
 "0R":"werkz,6,74,30,34|kohle,262,0,48,34|oel,146,0,14,18|tank,250,44,1,1|uhr,142,112,26,26",
 "1L":"oel,8,0,14,20|fassl,26,0,24,32|werkbank,100,0,60,36|oel,170,0,12,18|kiste,280,0,28,24",
 "1R":"pumpe,20,0,34,66|pumpe,62,0,34,66|pumpe,104,0,34,66|tank,232,0,38,74|tank,274,0,34,60|oel,150,0,12,18",
 "2L":"lagerr,2,0,92,110|lagerr,98,0,92,110|fassl,196,0,26,34|fassl,224,0,26,34|fassl,210,34,26,34|kiste,254,0,30,28|kiste,286,0,24,22|kiste,262,28,26,22|bild,206,92,26,22|uhr,252,86,28,28",
 "2R":"dreh,4,0,74,46|werkz,10,68,62,40|amboss,90,0,30,26|ofen,126,0,34,96|werkbank,168,0,64,38|werkz,170,64,58,38|telegraf,240,0,36,50|kiste,282,0,28,26|karte,242,76,46,34|uhr,130,112,24,24|tafel,84,64,36,34",
 "3L":"teppich,40,0,230,6|tuer,4,0,84,118|theke,104,0,72,38|saeule,186,0,30,72|sessel,224,0,30,40|sessel,274,0,30,40|pflanze,256,0,16,44|bild,112,66,28,32|uhr,148,62,36,36|bild,226,68,34,36|bild,270,70,26,30|haenge,196,108,18,44|gramm,88,0,1,1|luftschiff,200,98,92,40",
 "3R":"herd,4,0,70,60|topf,8,92,64,30|theke,82,0,50,38|regal,82,66,48,36|tafelt,142,0,128,28|stuhl,150,0,14,30|stuhl,176,0,14,30|stuhl,202,0,14,30|stuhl,228,0,14,30|stuhl,254,0,14,30|bild,146,66,32,34|uhr,188,66,32,32|bild,230,66,32,34|fassl,282,0,26,36|haenge,284,104,18,46|destille,280,44,1,1"
};
Object.assign(GROSS,{
 "8L":"giess,6,0,84,140|form,98,0,40,22|form,142,0,40,22|tiegel,112,46,46,126|kohle,190,0,40,28|werkz,186,66,52,38|giess,240,0,66,120",
 "8R":"hammerw,8,0,60,120|amboss,78,0,30,26|form,116,0,40,22|tiegel,118,46,46,126|hammerw,172,0,60,120|kiste,240,0,28,24|kiste,272,0,30,28|kiste,250,24,28,24|uhr,250,84,34,34|bild,118,0,1,1",
 "9L":"fraesm,6,0,78,70|fraesm,92,0,78,70|schleif,178,0,40,44|lagerr,224,0,82,112|werkz,12,86,64,34|uhr,100,86,30,30|tafel,136,86,40,30",
 "9R":"lagerr,4,0,82,112|fraesm,94,0,78,70|schleif,180,0,40,44|werkbank,228,0,74,38|werkz,232,60,64,36|tafel,100,86,44,32|uhr,178,80,32,32|oel,212,0,12,18",
 "10L":"band,4,0,300,30|arm,24,30,50,110|arm,108,30,50,110|arm,196,30,50,110|robo,262,0,34,58|tafel,262,84,40,32|uhr,78,104,26,26",
 "10R":"robo,6,0,34,58|robo,46,0,34,58|band,90,0,210,30|arm,112,30,50,110|arm,214,30,50,110|werkz,8,84,62,36|uhr,174,104,28,28",
 "11L":"rechner,6,0,130,104|zeichen,146,0,50,62|stuhl,190,0,14,30|zeichen,210,0,50,62|regal,266,0,40,112|tafel,150,80,46,34|tafel,206,80,46,34|uhr,48,116,34,34|teppich,140,0,120,5",
 "11R":"zeichen,8,0,50,62|zeichen,66,0,50,62|regal,122,0,40,112|globus,166,0,24,46|luftschiff,96,120,70,34|rechner,196,0,110,96|tafel,10,80,46,34|karte,66,80,46,34|uhr,166,70,26,26|teppich,6,0,150,5"
});
const RAUM2={
 uhrmacher:"uhrent,6,0,58,40|stuhl,30,0,14,30|uhr,8,70,28,28|uhr,42,92,22,22|uhr,42,62,20,20|uhr,72,78,34,34|uhr,112,96,22,22|uhr,114,64,26,26|regal,112,0,34,54|uhrent,70,0,40,36|vent,60,146,46,20",
 glas:"glaso,4,0,54,104|kolbenr,66,0,40,74|kolbenr,110,0,38,74|bild,72,88,24,26|uhr,108,88,24,24|kiste,60,0,1,1|haenge,92,112,14,34|fassl,0,0,1,1|vent,50,146,46,20",
 weber:"webst,6,0,76,78|webst,88,0,58,70|bild,20,92,26,24|uhr,60,92,24,24|karte,96,84,40,30|haenge,132,112,14,38|vent,56,146,46,20",
 druck:"presse,6,0,60,84|regal,72,0,34,60|presse,110,0,38,70|karte,72,74,34,40|uhr,14,98,24,24|bild,48,100,20,20|kiste,0,0,1,1|vent,86,146,46,20",
 labor:"destille,6,0,28,56|kolbenr,40,0,40,74|destille,84,0,28,56|tank,118,0,28,72|tafel,8,76,42,34|uhr,58,88,26,26|werkz,90,76,50,30|vent,52,146,46,20",
 modell:"luftschiff,6,104,66,36|luftschiff,80,112,64,32|werkbank,6,0,64,38|robo,76,0,30,50|saeule,112,0,30,66|werkz,8,56,56,34|uhr,76,70,26,26|globus,0,0,1,1|vent,56,146,46,20"
};
const FLATX=[-393,-233,82,242];
const WAHL0={}; for(let f=4;f<8;f++)for(let r=0;r<4;r++)WAHL0[f+"_"+r]=Object.keys(WOHNART)[(f*3+r*5+(r>1?1:0))%6];
for(let r=0;r<4;r++)WAHL0["12_"+r]=["uhrmacher","glas","weber","labor"][r];

function baueplan(wahl){
 wahl=wahl||{}; const fl=[]; const G=[]; // G: alle Zahnräder
 const orn=f=>wahl["o"+f]??(f%3), met=f=>wahl["m"+f]||["kupfer","messing","patina","messing","messing","kupfer","messing","silber","kupfer","messing","silber","patina","messing","messing","kupfer","patina","messing","kupfer","messing"][f];
 let R;
 function add(f,ph,t,x,y,w,h,o){const n=TN[t]||[MOBEL[t]||t,MMAT[t]||"holz",.9];
  const p=Object.assign({f,ph,t,x,y,w,h,n:n[0],mat:n[1],wt:n[2],lay:ph>=4?1:0,s:1,a:0,mt:met(f),st:orn(f)},o||{});
  p.i=fl[f][ph].length; fl[f][ph].push(p); return p;}
 const mR=(t,m)=>m*t/2;
 function gear(f,ph,x,y,t,m,drv,coax,o){
  const r=mR(t,m), ra=r+m; let k=1,c=0;
  if(drv){ if(coax){k=drv.k;c=drv.c+.3;} else {const th=Math.atan2(y-drv.gy,x-drv.gx),q=-drv.zt/t;k=q*drv.k;c=q*drv.c+th+Math.PI-Math.PI/t+th*drv.zt/t;}}
  const style=Math.floor(R()*6), ml=["messing","kupfer","stahl","messing","bronze","patina"][Math.floor(R()*6)];
  const p=add(f,ph,"gear",x-ra,y-ra,2*ra,2*ra,Object.assign({lay:2,gx:x,gy:y,zt:t,m,r,k,c,drv:drv||null,coax:!!coax,gs:r<12?0:style,ml,dz:0,wt:.6+r/45,n:"Zahnrad, "+t+" Zähne"},o||{}));
  G.push(p);return p;}
 function zug(f,ph,start,dir,m,tmin,tmax,xe,yc,hh,o){ // Kette ineinandergreifender Räder
  let g=start,pp=null,n=0,out=[];
  while(n++<60){let ok=null;
   for(let v=0;v<14&&!ok;v++){const t=Math.round(tmin+R()*(tmax-tmin)),r=mR(t,m),lim=hh-r-m;if(lim<0)continue;
    const ny=yc+(R()*2-1)*lim,d=g.r+r,dy=ny-g.gy;if(Math.abs(dy)>d*.8)continue;
    const nx=g.gx+dir*Math.sqrt(d*d-dy*dy);if(Math.abs(nx)+r+m>xe)continue;
    if(pp&&Math.hypot(nx-pp.gx,ny-pp.gy)<pp.r+r+2.2*m)continue;ok=[nx,ny,t];}
   if(!ok)break;const q=gear(f,ph,ok[0],ok[1],ok[2],m,g,false,o);pp=g;g=q;out.push(q);}
  return out;}
 let spine=null;const REND=[];
 for(let f=0;f<NF;f++){
  fl[f]=PH.map(()=>[]); const b=BASE(f), fy=b-14, yc=b-226; R=rng(1000+f*77);
  const keller=f<3;
  /* 0 Gerüst */
  for(let i=0;i<5;i++){add(f,0,"slab",-500+i*85,b-14,85,14);add(f,0,"slab",75+i*85,b-14,85,14);}
  add(f,0,"steg",-75,b-14,150,14,{lay:1});
  for(const x of[-500,486,-407,393,-82,68]){add(f,0,"col",x,b-137,14,123);add(f,0,"col",x,b-260,14,123,{a:1});}
  if(f>3&&f<8||f===12)for(const x of[-242,234])add(f,0,"col",x,b-186,8,172,{a:2});
  add(f,0,"leiter",-462,b-144,28,130);add(f,0,"leiter",-462,b-274,28,130);
  for(let i=0;i<5;i++){add(f,0,"beam",-500+i*85,b-193,85,7);add(f,0,"beam",75+i*85,b-193,85,7);}
  for(let i=0;i<4;i++)for(const s of[-393,82])for(let j=1;j>=0;j--)add(f,0,"wand",s+i*77.75,b-186+j*86,77.75,86,{a:f<4?f:f>7?1:4+((s<0?0:2)+(i>1?1:0)+f)%5,wt:1.1});
  for(const x of[-486,407])for(let j=1;j>=0;j--)add(f,0,"schacht",x,b-186+j*86,79,86);
  for(let j=3;j>=0;j--)add(f,0,"schacht",-68,b-260+j*61.5,136,61.5,{a:1});
  for(let i=0;i<5;i++){add(f,0,"stripw",-486+i*83.6,b-260,83.6,67,{a:i%3});add(f,0,"stripw",68+i*83.6,b-260,83.6,67,{a:(i+1)%3});}
  if(!keller)for(const s of[-1,1])for(let j=1;j>=0;j--)add(f,0,"strebe",s<0?-540:500,b-260+j*130,40,130,{s});
  /* 1 Mechanik */
  const sp=(x,y,t,o)=>{spine=gear(f,1,x,y,t,4,spine,false,Object.assign({dz:1},o));return spine;};
  let mid=[];
  if(f===0){
   for(let i=0;i<4;i++)add(0,1,"sockel",-388+i*76,fy-34,76,34);
   add(0,1,"zyl",-386,b-124,94,72,{a:0});
   const d=184,ux=Math.SQRT1_2,ex=-d*ux,ey=yc+d*ux;
   add(0,1,"lager",ex-20,ey-14,40,fy-34-ey+14,{a:1});
   const e=gear(0,1,ex,ey,36,4,null,false,{gs:7,ml:"messing",n:"Schwungrad, 36 Zähne",wt:2.4,dz:0});e.start=1;
   add(0,1,"kolben",-300,ey-40,175,80,{lay:2,gx:ex,gy:ey,drv:e,dz:3,start:1});
   const id=gear(0,1,ex+102*ux,ey-102*ux,15,4,e,false,{dz:1});
   spine=gear(0,1,0,yc,26,4,id,false,{dz:1,gs:3});
   for(const x of[92,232]){for(let i=0;i<2;i++)add(0,1,"sockel",x+i*70,fy-22,70,22);add(0,1,"kessel",x,fy-134,140,114);add(0,1,"stirn",x+22,fy-126,96,98);add(0,1,"dom",x+50,fy-160,40,34);}
   mid=[];
  }else{
   const y0=yc+260;
   add(f,1,"lager",-14,y0-104,70,44);
   mid.push(sp(29.7,y0-74.3,14));mid.push(sp(7.4,y0-130,16));mid.push(sp(29.7,y0-185.7,14));
   add(f,1,"lager",-40,yc-14,80,28);
   spine=gear(f,1,0,yc,26,4,spine,false,{dz:1,gs:f%2?3:5});
  }
  const S=spine;
  const cs=gear(f,1,0,yc,14,3,S,true,{dz:2});gear(f,1,-(cs.r+15)*.6,yc+(cs.r+15)*.8,10,3,cs,false,{dz:2});gear(f,1,(cs.r+15)*.6,yc-(cs.r+15)*.8,10,3,cs,false,{dz:2});
  for(const s of[-1,1]){
   const A=zug(f,1,S,s,4,8,15,484,yc,33,{dz:1});if(s>0)REND[f]=A[A.length-1];
   if(A[0]){const c=gear(f,1,A[0].gx,A[0].gy,9,2.5,A[0],true,{dz:3});zug(f,1,c,s,2.5,9,20,482,yc,32,{dz:3});}
   if(A[1]){const c=gear(f,1,A[1].gx,A[1].gy,12,1.8,A[1],true,{dz:4});zug(f,1,c,s,1.8,9,26,480,yc,31,{dz:4});}
   if(f===1){const g=mid[1];const B=zug(f,1,g,s,4,14,34,390,b-104,82,{dz:0});
     if(B[1]){const c=gear(f,1,B[1].gx,B[1].gy,12,3,B[1],true,{dz:2});zug(f,1,c,s,3,10,24,388,b-100,62,{dz:2});}
     if(B[0]){const c=gear(f,1,B[0].gx,B[0].gy,14,2,B[0],true,{dz:3});zug(f,1,c,s,2,10,30,386,b-120,60,{dz:3});}}
  }
  for(const g of mid)if(g.zt>14)gear(f,1,g.gx,g.gy,12,2.4,g,true,{dz:2});
  /* 2 Rohre */
  for(const x of[-96,86])for(let j=2;j>=0;j--)add(f,2,"rohrv",x,b-260+j*86.7,10,86.7,{a:0});
  for(const x of[-391,383])for(let j=2;j>=0;j--)add(f,2,"rohrv",x,b-260+j*86.7,7,86.7,{a:1});
  for(let i=0;i<4;i++)for(const s of[-393,82])add(f,2,"rohrh",s+i*77.75,b-182,77.75,8,{a:i%2});
  for(let i=0;i<4;i++)for(const s of[-393,82])add(f,2,"kabel",s+i*77.75,b-171,77.75,9,{a:i});
  for(const x of[-101,81])add(f,2,"ventil",x,b-120,20,20);
  for(const x of[-320,-160,150,310])add(f,2,"ventil",x,b-186,16,16,{a:1});
  for(const x of[-98,84])add(f,2,"mano",x,b-88,18,18,{lay:2,dz:5});
  for(const x of[-470,450])add(f,2,"mano",x,b-176,22,22,{lay:2,dz:5});
  for(const x of[-482,414])add(f,2,"kasten",x,b-90,18,30);
  if(!keller)for(const x of[-300,-140,140,300])add(f,2,"heiz",x-14,fy-22,28,22);
  for(let j=2;j>=0;j--)add(f,2,"postr",472,b-260+j*86.7,10,86.7);
  for(let j=3;j>=0;j--)add(f,2,"schorn",544,b-260+j*65,46,65,{a:keller?1:0});
  if(!keller)for(let j=2;j>=0;j--)add(f,2,"rohrv",-526,b-260+j*86.7,12,86.7,{a:2});
  /* 3 Einrichtung */
  const raum=(txt,x0,nr)=>txt.split("|").forEach(z=>{const[t,x,oy,w,h]=z.split(",");if(!MOBEL[t]&&!TN[t]||+w<2||t==="sockel2")return;
    const dy=DYT.includes(t);const o={room:nr,a:Math.floor(R()*4)};if(dy){o.lay=2;o.dz=6;}
    if(t==="vent"){const gx=x0+ +x+w/2;let best=null;for(const g of fl[f][1])if(g.t==="gear"&&Math.abs(g.gy-yc)<34&&(!best||Math.abs(g.gx-gx)<Math.abs(best.gx-gx)))best=g;
      o.drv=best;o.gx=best.gx;o.gy=best.gy;add(f,3,t,best.gx-w/2,b-262+58,+w,46,o);return;}
    if(dy&&t!=="uhr")o.drv=mid[1]||spine;
    add(f,3,t,x0+ +x,fy-oy-h,+w,+h,o);});
  if(f<4){R=rng(f*31+5);raum(GROSS[f+"L"],-393,0);R=rng(f*31+6);raum(GROSS[f+"R"],82,1);}
  else if(f>7&&f<12){R=rng(f*31+5);raum(GROSS[f+"L"],-393,0);R=rng(f*31+6);raum(GROSS[f+"R"],82,1);}
  else for(let r=0;r<4;r++){R=rng(f*31+r);raum((f===12?RAUM2:RAUM)[wahl[f+"_"+r]||WAHL0[f+"_"+r]],FLATX[r],r);}
  R=rng(5000+f);
  /* 4 Verkleidung */
  for(const x of[-505,481,-411,389,-86,64])add(f,4,"pil",x,b-193,22,179);
  for(let i=0;i<4;i++){const xs=[-389,-234,86,241][i];add(f,4,"bogen",xs,b-186,148,40);}
  for(let i=0;i<5;i++){add(f,4,"gesims",-508+i*86.6,b-17,86.6,20,{a:i?0:1});add(f,4,"gesims",75+i*86.6,b-17,86.6,20,{a:i<4?0:2});}
  for(let i=0;i<4;i++)for(const s of[-393,82])if(f>3||i%2)add(f,4,"gel",s+i*77.75,fy-24,77.75,24);
  for(const x of[-486,407])add(f,4,"fass",x,b-186,79,96);
  for(const x of[[-484,-402],[402,484]][f%2])add(f,4,"blende",x<0?(x<-450?-486:-402):(x>450?402:318),b-260,84,67);
  add(f,4,"blende",f%2?-319:235,b-260,84,67);
  for(const s of[-1,1])for(let j=1;j>=0;j--)if(s<0||j)add(f,4,"butt",s<0?-546:500,b-260+j*130,46,130,{s,a:keller?1:0});
  if(f>3)for(const s of[-1,1])add(f,4,"erker",s<0?-580:500,b-66,80,66,{s});
  /* 5 Zierrat */
  for(const x of[-505,481,-411,389,-86,64])add(f,5,"roset",x-2,b-200,26,26);
  for(const xs of[-389,-234,86,241]){add(f,5,"eck",xs,b-184,34,34,{s:1});add(f,5,"eck",xs+114,b-184,34,34,{s:-1});add(f,5,"schluss",xs+62,b-192,24,24);}
  for(let i=0;i<4;i++)for(const s of[-393,82])add(f,5,"ranke",s+i*77.75,b-203,77.75,20,{s:i%2?-1:1});
  for(let i=0;i<5;i++){add(f,5,"niet",-500+i*85,b-264,85,8);add(f,5,"niet",75+i*85,b-264,85,8);}
  for(let i=0;i<4;i++)for(const s of[-393,82])if(f>3||i%2)add(f,5,"filig",s+i*77.75,fy-22,77.75,20,{a:i});
  add(f,5,"schild",-46,b-32,92,34);
  for(const x of[-54,30])add(f,5,"volute",x,b-52,24,38,{s:x<0?1:-1});
  for(const x of[-460,434])add(f,5,"medal",x,b-90,26,30);
  for(const x of[-311,164,319,-156])add(f,5,"kette",x-10,b-186,20,34);
  if(!keller)for(const s of[-1,1]){add(f,5,"volute",s<0?-560:512,b-250,48,70,{s});add(f,5,"krone",s<0?-540:506,b-290,34,44);add(f,5,"speier",s<0?-592:540,b-210,52,30,{s});}
  for(let i=0;i<4;i++)for(const s of[-393,82])add(f,5,"niet",s+i*77.75,b-190,77.75,5,{a:1});
  for(const x of[-497,489])for(let j=1;j>=0;j--)add(f,5,"ranke",x-11,b-170+j*70,22,66,{a:1,s:j?1:-1});
  for(const x of[-403,397,-78,72])add(f,5,"ranke",x-9,b-150,18,100,{a:1,s:x<0?1:-1});
  /* 6 Lichter */
  for(const xs of[-389,-234,86,241]){add(f,6,"kron",xs+(f<3?52:38),b-186,44,46,{gl:1});}
  for(const x of[-412,392,-88,66])add(f,6,"lampe",x,b-132,22,30,{gl:.8});
  for(const x of[-486,466])add(f,6,"roehre",x,b-60,12,40,{gl:.7,a:x<0?0:1});
  if(!keller){for(const s of[-1,1])add(f,6,"laterne",s<0?-572:548,b-126,24,48,{gl:1,s});
   for(let i=0;i<4;i++)for(const s of[-393,82])add(f,6,"kett",s+i*77.75,b-162,77.75,16,{gl:.5,a:i});}
  else for(let i=0;i<4;i++)for(const s of[-393,82])if(i%2)add(f,6,"kett",s+i*77.75,b-162,77.75,16,{gl:.5,a:i});
 }
 /* ===== Stollen ===== */
 for(let f=NF;f<NF+NS;f++){fl[f]=PH.map(()=>[]);R=rng(9000+f);const b=BASE(f),fy=b-14,k=f-NF,X0=-1290;
  for(let i=7;i>=0;i--)add(f,0,"stolw",X0+i*75,b-120,75,120,{a:k});
  for(let i=8;i>=0;i--)add(f,0,"stempel",X0+i*74-6,b-120,18,106);
  for(let i=7;i>=0;i--)add(f,0,"gleis",X0+i*75,fy-3,75,17);
  const g0=gear(f,1,-716,b-82,20,2.5,null,false,{dz:1,gs:3});zug(f,1,g0,-1,2.5,8,14,1180,b-98,20,{dz:1});const c0=gear(f,1,-716,b-82,14,1.8,g0,true,{dz:2});zug(f,1,c0,-1,1.8,8,18,1130,b-96,20,{dz:2});
  for(let i=3;i>=0;i--)add(f,2,"rohrh",-1010+i*77.75,b-74,77.75,7,{a:k===2?0:1});for(const x of[-1015,-790])add(f,2,"rohrv",x,b-114,8,97,{a:1});add(f,2,"ventil",-930,b-80,18,18);add(f,2,"ventil",-840,b-80,18,18,{a:1});add(f,2,"mano",-880,b-62,18,18,{lay:2,dz:5});
  const e=(t,x,oy,w,h,o)=>add(f,3,t,x,fy-oy-h,w,h,Object.assign(DYT.includes(t)?{lay:2,dz:6,drv:g0}:{},o||{}));
  if(k===2){e("becken",-1286,-6,150,20);for(let i=0;i<4;i++)e("pumpe",-1270+i*36,0,30,64);e("tank",-1100,0,36,62);e("tank",-1060,0,34,56);e("oel",-1020,0,12,18);}
  else{e("bohrer",-1290,0,96,58);e(k?"kohle":"kiste",-1180,0,k?44:26,k?26:22);e(k?"kohle":"kiste",-1146,0,k?40:26,k?20:22);e("lore",-1190,0,440,34);e("werkz",-1100,48,50,26);e("fassl",-1010,0,22,28);}
  e("kiste",-960,0,26,22);
  add(f,4,"portal",-722,b-122,38,122,{lay:1});for(const x of[-1096,-908])add(f,4,"pil",x,b-118,20,104);for(let i=0;i<7;i++)add(f,4,"gesims",X0+i*83,b-17,83,20);
  add(f,5,"schild",-1000,b-34,92,34);for(let i=0;i<7;i++)add(f,5,"ranke",X0+4+i*80,b-128,78,18,{s:i%2?-1:1});for(const x of[-1099,-911])add(f,5,"roset",x,b-124,26,26);for(const x of[-1200,-820])add(f,5,"medal",x,b-88,26,30);
  for(const x of[-1220,-1130,-1040,-950,-860,-770])add(f,6,"lampe",x,b-66,22,30,{gl:.8});for(let i=0;i<7;i++)add(f,6,"kett",X0+i*77.75,b-112,77.75,16,{gl:.5,a:i});}
 /* ===== Anbauten rechts am Turm ===== */
 for(let f=NF+NS;f<NT;f++){fl[f]=PH.map(()=>[]);R=rng(9000+f);const k=f-NF-NS,b=BASE(f),fy=b-14,yc=b-226,hf=[4,7,9][k],W=[290,240,400][k],XE=500+W,n=Math.round(W/80),sw=W/n;
  for(let i=0;i<n;i++)add(f,0,"slab",500+i*sw,b-14,sw,14);
  for(let i=0;i<n;i++)add(f,0,"trag",500,b+i*26,W-i*sw*.86,60+i*18,{a:i});
  for(let i=1;i<=n;i++){const x=500+i*sw-14;if(k<2)add(f,0,"col",x,b-137,14,123);else i===n?add(f,0,"col",x,b-137,14,123):add(f,0,"col",x,b-62,14,48);if(k<2)add(f,0,"col",x,b-260,14,123,{a:1});}
  if(k<2)for(let i=0;i<n;i++){add(f,0,"beam",500+i*sw,b-193,sw,7);add(f,0,"stripw",500+i*sw,b-260,sw,67,{a:i%3});}
  if(k<2){const A=zug(f,1,REND[hf],1,4,8,15,XE-4,yc,33,{dz:1});for(const[i,t,m]of[[0,9,2.5],[1,12,1.8]])if(A[i]){const c=gear(f,1,A[i].gx,A[i].gy,t,m,A[i],true,{dz:3+i});zug(f,1,c,1,m,9,20,XE-6,yc,32,{dz:3+i});}}
  else{const g=gear(f,1,560,b-60,22,3,null,false,{dz:1,gs:5});zug(f,1,g,1,3,10,18,XE-20,b-52,34,{dz:1});const c=gear(f,1,560,b-60,14,2,g,true,{dz:2});zug(f,1,c,1,2,9,20,XE-24,b-56,32,{dz:2});}
  const dr=fl[f][1][0];
  for(let i=0;i<n;i++)add(f,2,"rohrh",500+i*sw,k<2?b-182:b-24,sw,8,{a:i%2});for(let i=0;i<n;i++)if(k<2)add(f,2,"kabel",500+i*sw,b-171,sw,9,{a:i});
  for(let i=0;i<n;i++)add(f,2,"ventil",520+i*sw,k<2?b-186:b-32,16,16,{a:i%2});add(f,2,"mano",516,b-110,20,20,{lay:2,dz:5});if(k<2)for(let i=0;i<2;i++)add(f,2,"heiz",600+i*96,fy-22,28,22);
  const e=(t,x,oy,w,h,o)=>add(f,3,t,500+x,fy-oy-h,w,h,Object.assign({a:Math.floor(R()*4)},DYT.includes(t)?{lay:2,dz:6,drv:dr}:{},o||{}));
  if(k===0){for(const x of[8,150])e("beet",x,0,64,26);e("palme",100,0,46,120);e("palme",226,0,50,132);e("bank",196,0,40,26);for(let i=0;i<6;i++)e("haenge",12+i*46,120,18,50);for(const x of[78,146,216,268])e("pflanze",x,0,20,40);e("terra",104,0,40,54);}
  if(k===1){e("sternk",20,0,70,96);e("schreib",100,0,46,30);e("stuhl",116,0,14,32);e("regal",186,0,44,112);e("globus",156,0,24,46);e("karte",100,64,56,42);e("uhr",160,66,26,26);e("teppich",10,0,170,5);e("kuppel",10,246,220,130,{lay:2,dz:1});e("teleskop",60,300,150,130,{lay:2,dz:0});}
  if(k===2){e("mast",290,0,40,250);e("gondel",190,276,200,54);e("huelle",80,320,200,150,{a:0});e("huelle",280,320,200,150,{a:1});e("leitw",40,330,90,130);e("prop",160,282,40,60);e("prop",376,282,40,60);e("kiste",30,0,30,28);e("kiste",64,0,26,24);e("kiste",40,28,28,24);e("fassl",330,0,24,32);e("fassl",358,0,24,32);e("telegraf",200,0,34,50);}
  if(k<2)for(let i=0;i<n;i++){if(k===0||i%2)add(f,4,"glasw",500+i*sw,b-186,sw,172);}
  if(k===0)for(let i=0;i<3;i++)add(f,4,"glasd",500+i*W/3,b-350,W/3,92,{a:i,lay:1});
  for(let i=0;i<n;i++){add(f,4,"gesims",500+i*sw,b-17,sw,20);if(k===2||i%2===0)add(f,4,"gel",500+i*sw,fy-24,sw,24);}
  if(k<2)for(let i=1;i<=n;i++)add(f,4,"pil",500+i*sw-20,b-193,22,179);
  for(let i=0;i<n;i++){if(k<2){add(f,5,"ranke",500+i*sw,b-203,sw,20,{s:i%2?-1:1});add(f,5,"niet",500+i*sw,b-264,sw,8);add(f,5,"eck",502+i*sw,b-184,32,32,{s:1});add(f,5,"eck",500+i*sw+sw-54,b-184,32,32,{s:-1});add(f,5,"roset",500+i*sw+sw-22,b-200,26,26);}add(f,5,"filig",500+i*sw,fy-22,sw,20,{a:i});}
  add(f,5,"schild",XE-150,b-32,92,34);add(f,5,"volute",XE-6,b-52,40,60,{s:1});if(k<2)add(f,5,"krone",XE-30,b-300,34,44);add(f,5,"speier",XE-4,k<2?b-236:b-20,52,30,{s:1});
  for(let i=0;i<n;i++){if(k<2){add(f,6,"kron",518+i*sw,b-186,44,46,{gl:1});}add(f,6,"kett",500+i*sw,k<2?b-162:b-60,sw,16,{gl:.5,a:i});}
  add(f,6,"laterne",XE+4,b-126,24,48,{gl:1,s:1});if(k===2)for(const x of[210,270,330])add(f,6,"lampe",500+x,b-330,22,30,{gl:.8});}
 for(const p of fl){let a=1e9,z=-1e9;for(const q of p)for(const t of q){a=Math.min(a,t.y);z=Math.max(z,t.y+t.h);}p.y0=a;p.y1=z;}
 return fl;
}
if(typeof module!=="undefined")Object.assign(globalThis,{FH,HW,NF,NS,NT,BASE,istStollen,istAnbau,rng,TN,MOBEL,RAUM2,RAUM,GROSS,FLATX,WAHL0,baueplan});
