/* ===== CHRONOS – Bauplan: erzeugt jedes Einzelteil des Turms ===== */
const FH=260, HW=500, NF=18, NS=3, NT=27, RAD=24, AUS=25, BAHN=26, UHR=17, ALTF=13, NEU=5; // Etagen, Stollen, alles zusammen
const XB=[260,520,780,-260,-1040,-1560,520,14,14], XX=[-990,-990,-990,645,620,700];
const UH={cy:BASE0(17)-690,R:384,top:BASE0(17)-1354,spitze:BASE0(17)-1974};
function BASE0(f){return(3-f)*FH;}
const DACH=f=>f===UHR?UH.spitze-40:BASE(f)-FH;
const EBENEN=[14,274,560,846,1134,1354].map(d=>BASE0(17)-d); // Arbeitsbühnen im Uhrenkomplex
const EBEN2=[0,-200,-400,-600,-794]; // Decks des Aussichtsturms
const STAND=p=>{if(p.f!==UHR&&p.f!==AUS)return BASE(p.f)-14;const L=p.f===UHR?EBENEN:EBEN2,y=p.y+p.h*.7;let e=L[0];for(const q of L)if(y<=q)e=q;return e;};
const steigX=f=>f===UHR?-408:f===AUS?1660:null;
/* Lage und Größe der Bauwerke neben dem Turm: links, Breite, Höhe */
const EXR={18:[-1290,600,120],19:[-1290,600,120],20:[-1290,600,120],21:[500,290,260],22:[500,240,260],23:[500,400,260],24:[640,420,270],25:[1560,200,960],26:[-2730,1110,150]};
const dachB=y=>{const q=Math.max(0,Math.min(1,(UH.top-y)/(UH.top-UH.spitze)));return 468*Math.pow(1-q,1.4);};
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
 huelle:["Luftschiffhülle","holz",3],gondel:["Luftschiffgondel","holz",2.2],leitw:["Leitwerk","stahl",1.6],prop:["Luftschraube","messing",1.6],kuppel:["Drehkuppel","kupfer",3.2],teleskop:["Großes Teleskop","messing",3],
 galerie:["Wartungsgalerie","stahl",1.2],uhrw:["Werkplatine","messing",1.6],saeul:["Glockenstuhlsäule","stein",1.6],sparren:["Dachsparren","holz",2],dachp:["Kupferschindeln","kupfer",1.4],zring:["Stundenfeld","glas",1.8],zmin:["Minutenring","messing",1.3],zspeiche:["Zifferblattspeiche","messing",1.2],zecke:["Zifferblatteinfassung","messing",3.2],zrueck:["Hinteres Zifferblatt","glas",3],gaube:["Dachgaube","kupfer",1.8],zlicht:["Zifferblattlampe","glas",.8],leucht:["Turmlicht","glas",1.4],
 pendel:["Großes Pendel","messing",4],hemm:["Hemmung mit Anker","stahl",3],gewicht:["Uhrgewicht","stahl",1.8],glocke:["Glocke","messing",3],glmann:["Glockenschläger","messing",3],zeigerh:["Stundenzeiger","stahl",2.2],zeigerm:["Minutenzeiger","stahl",2.2],zeigers:["Sekundenzeiger","stahl",2],zseite:["Seitliches Zifferblatt","glas",3],fahne:["Wetterfahne","messing",1.8],
 aplatte:["Außenplatte","stahl",1],akolben:["Außenkolben","kupfer",1.1],ariemen:["Treibriemen","stahl",.8],zwickel:["Schachtornament","messing",.8],kranzl:["Räderleuchte","glas",.6],
 hoehle:["Höhlenwand","stein",1.3],rinne:["Wasserrinne","holz",1.1],wradnabe:["Radnabe","stahl",3],wradspeiche:["Radspeiche","holz",1.4],wradkranz:["Radkranz","holz",1.5],wradschaufel:["Radschaufel","holz",1],bach:["Unterirdischer Bach","stein",1.6],
 agitter:["Turmgitter","stahl",1.4],ausdach:["Turmdach","kupfer",2],seil:["Tragseil","stahl",2.4],seilrad:["Seilscheibe","messing",2],kabine:["Seilbahnkabine","holz",3],
 steig:["Bahnsteig","stein",1.4],bahnhof:["Bahnhofswand","stein",1.6],bdach:["Bahnhofsdach","stahl",1.6],signal:["Signal","stahl",1.2],prell:["Prellbock","holz",1],wturm:["Wasserturm","kupfer",2],zug:["Dampfbahn","stahl",2.6]};
const MOBEL={teppich:"Teppich",bett:"Bett",hochbett:"Etagenbett",schrank:"Schrank",tisch:"Tisch",stuhl:"Stuhl",sessel:"Ohrensessel",regal:"Bücherregal",bild:"Gemälde",truhe:"Truhe",ofen:"Kanonenofen",kamin:"Kamin",werkbank:"Werkbank",werkz:"Werkzeugwand",globus:"Globus",fernrohr:"Fernrohr",orgel:"Dampforgel",gramm:"Grammofon",pflanze:"Topfpflanze",terra:"Glashaus",haenge:"Hängepflanze",luftschiff:"Luftschiffmodell",steuer:"Steuerrad",anker:"Anker",karte:"Seekarte",wanne:"Badewanne",spiegel:"Spiegel",destille:"Destille",tafel:"Konstruktionstafel",naeh:"Nähmaschine",harfe:"Harfe",schreib:"Schreibtisch",
 fassl:"Fass",kiste:"Kiste",lagerr:"Lagerregal",kohle:"Kohlenhaufen",tank:"Druckbehälter",pumpe:"Kolbenpumpe",oel:"Ölkanne",amboss:"Amboss",dreh:"Drehbank",herd:"Dampfherd",topf:"Kupfertöpfe",theke:"Tresen",tafelt:"Lange Tafel",tuer:"Prunktor",saeule:"Schaukasten",telegraf:"Telegraf",vorhang:"Vorhang",giess:"Schmelzofen",tiegel:"Gießtiegel",form:"Gussform",hammerw:"Dampfhammer",fraesm:"Zahnradfräse",schleif:"Schleifstein",band:"Fließband",arm:"Greifarm",robo:"Halbfertiger Automat",rechner:"Rechenmaschine",zeichen:"Zeichentisch",webst:"Webstuhl",presse:"Druckerpresse",glaso:"Glasofen",kolbenr:"Kolbenregal",uhrent:"Uhrmachertisch",bohrer:"Bohrautomat",lore:"Lore",becken:"Wasserbecken",beet:"Hochbeet",palme:"Palme",bank:"Gartenbank",sternk:"Himmelsmodell",zapf:"Zapfanlage",billard:"Billardtisch",karten:"Spieltisch",orches:"Orchestrion",wanneg:"Große Wanne",brause:"Regenbrause",liege:"Liege",sauna:"Schwitzkammer",buehne:"Drehbühne",sitze:"Sitzreihe",brunnen:"Springbrunnen",vogelk:"Vogelkäfig",schaukel:"Schaukel"};
const DYT=["uhr","vent","pumpe","hammerw","fraesm","schleif","band","arm","rechner","webst","presse","bohrer","lore","sternk","prop","kuppel","teleskop","pendel","hemm","gewicht","glocke","glmann","zeigerh","zeigerm","zeigers","zseite","fahne","orches","wanneg","brause","buehne","brunnen","vogelk","schaukel","akolben","ariemen","bach","seil","seilrad","kabine","signal","zug","wradnabe","wradspeiche","wradkranz","wradschaufel"];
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
Object.assign(GROSS,{
 "13L":"zapf,4,0,120,112|theke,16,0,96,38|karten,136,0,52,26|stuhl,126,0,14,30|stuhl,186,0,14,30|fassl,212,0,28,36|fassl,242,0,28,36|fassl,227,36,28,36|kiste,276,0,28,24|bild,138,72,34,30|uhr,182,70,32,32|bild,262,84,30,34|haenge,218,104,18,46|teppich,120,0,90,5",
 "13R":"orches,6,0,78,118|billard,96,0,96,30|karten,206,0,48,26|stuhl,196,0,14,30|stuhl,252,0,14,30|sessel,274,0,30,40|bild,104,74,34,34|uhr,150,72,34,34|bild,198,70,30,34|regal,240,66,56,40|haenge,92,108,16,42|teppich,90,0,150,5",
 "14L":"wanneg,6,0,112,46|wanneg,130,0,96,42|brause,238,0,34,120|spiegel,30,74,40,34|haenge,92,104,18,48|spiegel,150,74,36,32|uhr,196,76,28,28|pflanze,226,0,18,44|palme,272,0,36,112",
 "14R":"sauna,4,0,92,120|liege,106,0,56,30|liege,168,0,56,30|tank,232,0,34,80|tank,268,0,34,70|haenge,108,106,18,46|uhr,140,82,30,30|bild,182,76,34,32|pflanze,222,0,16,40|spiegel,112,60,1,1",
 "15L":"buehne,4,0,220,146|kiste,232,0,28,24|kiste,264,0,30,28|saeule,236,30,1,1|bild,240,70,30,36|uhr,276,74,28,28|gramm,232,28,1,1|harfe,276,30,26,40",
 "15R":"sitze,6,0,130,40|sitze,150,0,130,40|sitze,30,18,1,1|bild,14,72,36,40|bild,66,72,36,40|uhr,122,74,40,40|bild,180,72,36,40|bild,232,72,36,40|orgel,1,0,1,1|luftschiff,90,112,76,34|vorhang,276,40,32,84|teppich,2,0,290,5",
 "16L":"brunnen,96,0,110,90|palme,6,0,50,136|palme,254,0,50,126|beet,54,0,46,26|beet,208,0,46,26|vogelk,56,64,34,76|vogelk,220,60,34,80|haenge,20,112,18,40|haenge,276,112,18,40",
 "16R":"schaukel,96,0,76,128|palme,6,0,48,128|beet,52,0,46,26|terra,186,0,48,66|bank,240,0,44,28|vogelk,58,70,32,70|vogelk,246,64,34,76|palme,280,0,28,100|haenge,196,108,18,46|uhr,210,74,1,1"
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
 const orn=f=>wahl["o"+f]??((f>=NF?f-NEU:f)%3), met=f=>wahl["m"+f]||["kupfer","messing","patina","messing","messing","kupfer","messing","silber","kupfer","messing","silber","patina","messing","kupfer","patina","messing","silber","messing","messing","kupfer","patina","messing","kupfer","messing","kupfer","messing","patina"][f];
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
 for(let f=0;f<UHR;f++){
  fl[f]=PH.map(()=>[]); const b=BASE(f), fy=b-14, yc=b-226; R=rng(1000+f*77);
  const keller=f<3;
  /* 0 Gerüst */
  for(let i=0;i<5;i++){add(f,0,"slab",-500+i*85,b-14,85,14);add(f,0,"slab",75+i*85,b-14,85,14);}
  add(f,0,"steg",-75,b-14,150,14,{lay:1});
  for(const x of[-500,486,-407,393,-82,68]){add(f,0,"col",x,b-137,14,123);add(f,0,"col",x,b-260,14,123,{a:1});}
  if(f>3&&f<8||f===12)for(const x of[-242,234])add(f,0,"col",x,b-186,8,172,{a:2});
  add(f,0,"leiter",-462,b-144,28,130);add(f,0,"leiter",-462,b-274,28,130);
  for(let i=0;i<5;i++){add(f,0,"beam",-500+i*85,b-193,85,7);add(f,0,"beam",75+i*85,b-193,85,7);}
  for(let i=0;i<4;i++)for(const s of[-393,82])for(let j=1;j>=0;j--)add(f,0,"wand",s+i*77.75,b-186+j*86,77.75,86,{a:f<4?f:f>12?4+f%4:f>7?1:4+((s<0?0:2)+(i>1?1:0)+f)%5,wt:1.1});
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
  else if(f>7&&f!==12){R=rng(f*31+5);raum(GROSS[f+"L"],-393,0);R=rng(f*31+6);raum(GROSS[f+"R"],82,1);}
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
 uhrenkomplex(fl,add,gear,()=>R,r=>R=r,spine);
 /* ===== Stollen ===== */
 for(let f=NF;f<NF+NS;f++){fl[f]=PH.map(()=>[]);R=rng(9000+f-NEU);const b=BASE(f),fy=b-14,k=f-NF,X0=-1290;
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
 for(let f=NF+NS;f<NF+NS+3;f++){fl[f]=PH.map(()=>[]);R=rng(9000+f-NEU);const k=f-NF-NS,b=BASE(f),fy=b-14,yc=b-226,hf=[4,7,9][k],W=[290,240,400][k],XE=500+W,n=Math.round(W/80),sw=W/n;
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
 neueAnbauten(fl,add,gear,r=>R=r);
 aussenmechanik(fl,add,gear,r=>R=r);
 for(const p of fl){let a=1e9,z=-1e9;for(const q of p)for(const t of q){a=Math.min(a,t.y);z=Math.max(z,t.y+t.h);}p.y0=a;p.y1=z;}
 return fl;
}
/* ===== Uhrenkomplex ===== */
function uhrenkomplex(fl,add,gear,RR,setR,spine){
 const f=UHR,b=BASE(f),fy=b-14,cy=UH.cy;fl[f]=PH.map(()=>[]);setR(rng(7777));const R=()=>RR()();
 const A=(ph,t,x,y,w,h,o)=>add(f,ph,t,x,y,w,h,o);
 /* 0 Gerüst */
 for(let i=0;i<5;i++){A(0,"slab",-500+i*85,b-14,85,14);A(0,"slab",75+i*85,b-14,85,14);}A(0,"steg",-75,b-14,150,14,{lay:1});
 for(const x of[-500,486,-407,393,-190,176]){A(0,"col",x,b-137,14,123);A(0,"col",x,b-260,14,123,{a:1});}
 A(0,"leiter",-462,b-144,28,130);A(0,"leiter",-462,b-274,28,130);
 for(let i=0;i<4;i++)for(const s of[-393,82])for(let j=1;j>=0;j--)A(0,"wand",s+i*77.75,b-186+j*86,77.75,86,{a:8,wt:1.1});
 for(const x of[-486,407])for(let j=1;j>=0;j--)A(0,"schacht",x,b-186+j*86,79,86);
 for(let j=2;j>=0;j--)A(0,"schacht",-82,b-260+j*82,164,82,{a:1});for(let i=0;i<5;i++){A(0,"stripw",-486+i*81,b-260,81,74,{a:i%3});A(0,"stripw",82+i*81,b-260,81,74,{a:(i+1)%3});}
 for(let i=0;i<5;i++){A(0,"slab",-500+i*75,b-274,75,14);A(0,"slab",125+i*75,b-274,75,14);}
 for(let j=0;j<7;j++)for(const x of[-440,426])A(0,"col",x,b-397-j*123,14,123);
 for(let j=0;j<6;j++)for(let i=0;i<8;i++)A(0,"uhrw",-426+i*106.5,b-417-j*143,106.5,143,{a:(i+j)%3});
 for(const d of[560,846])for(let i=0;i<8;i++)A(0,"galerie",-426+i*106.5,b-d,106.5,12);
 for(let j=0;j<7;j++)A(0,"leiter",-420,b-404-j*123,24,130);
 for(let i=0;i<10;i++)A(0,"slab",-450+i*90,b-1134,90,14);
 for(const x of[-430,-262,-96,80,246,414])A(0,"saeul",x,b-1340,18,206);
 for(let i=0;i<10;i++)A(0,"slab",-460+i*92,b-1354,92,14);
 for(const s of[-1,1])for(let i=0;i<3;i++)A(0,"sparren",s<0?-468:0,UH.spitze,468,620,{s,a:i});
 /* 1 Mechanik */
 const g1=gear(f,1,-45,b+34-66,14,4,spine,false,{dz:1});
 const ok=(x,y,r)=>{const B=Math.abs(x)+r<390&&y-r>b-256&&y+r<b-20&&(Math.abs(x)+r<176||y+r<b-116),K=Math.abs(x)+r<122&&y-r>b-360&&y+r<b-150,D=Math.abs(x)+r<424&&y-r>b-1118&&y+r<b-278;return B||K||D;};
 const wachse=(L,m,t0,t1,n,ok,dz,neu)=>{let k=0;for(let v=0;v<30000&&k<n;v++){const g=L[Math.floor((R()<neu?1-R()*R()*.5:R())*L.length)];const t=Math.round(t0+Math.pow(R(),1.5)*(t1-t0)),r=m*t/2,w=R()*Math.PI*2,x=g.gx+Math.cos(w)*(g.r+r),y=g.gy+Math.sin(w)*(g.r+r);if(!ok(x,y,r+m))continue;if(L.some(q=>q!==g&&Math.hypot(q.gx-x,q.gy-y)<q.r+r+2.2*m))continue;L.push(gear(f,1,x,y,t,m,g,false,{dz}));k++;}return L;};
 const LA=[g1];let ob=g1; // Steigkette durch die Öffnung nach oben, damit das Werk sicher angetrieben ist
 for(const[t,w]of[[20,-1.2],[13,-1.9],[22,-1.25],[14,-1.85]]){const r=2*t,x=ob.gx+Math.cos(w)*(ob.r+r),y=ob.gy+Math.sin(w)*(ob.r+r);ob=gear(f,1,x,y,t,4,ob,false,{dz:1});LA.push(ob);}
 const gr=[gear(f,1,ob.gx,ob.gy,10,6,ob,true,{dz:0})];wachse(gr,6,12,42,46,(x,y,r)=>Math.abs(x)+r<424&&y-r>b-1118&&y+r<b-278,0,.5);
 wachse(LA,4,9,34,90,ok,1,.25);
 // Zeigerwelle genau in der Mitte
 let best=null;for(const g of gr)for(let t=9;t<34;t++){const rc=78,ri=3*t,a=g.r+ri,c=ri+rc,D=Math.hypot(g.gx,g.gy-cy);if(a+c<D+1||Math.abs(a-c)>D-1||D<rc+20)continue;if(!best||t<best[1])best=[g,t,a,c,D];}
 const[bg,bt,ba,bc,bD]=best,q=(bD*bD+ba*ba-bc*bc)/(2*bD),hh=Math.sqrt(ba*ba-q*q),ux=-bg.gx/bD,uy=(cy-bg.gy)/bD;
 const zw=gear(f,1,bg.gx+ux*q-uy*hh,bg.gy+uy*q+ux*hh,bt,6,bg,false,{dz:5});const mitte=gear(f,1,0,cy,26,6,zw,false,{dz:5,gs:7,ml:"messing",n:"Zeigerrad, 26 Zähne",wt:3});
 const LB=[];for(let i=2;i<LA.length;i+=9)LB.push(gear(f,1,LA[i].gx,LA[i].gy,10,2.8,LA[i],true,{dz:3}));wachse(LB,2.8,9,30,120,ok,3,.2);
 const LC=[];for(let i=1;i<gr.length;i+=4)LC.push(gear(f,1,gr[i].gx,gr[i].gy,14,2,gr[i],true,{dz:4}));wachse(LC,2,10,34,130,ok,4,.2);
 A(1,"hemm",-46,b-318,92,84,{lay:2,dz:7,drv:ob});A(1,"pendel",-130,b-262,260,232,{lay:2,dz:8,drv:ob});
 for(const x of[-372,-330,300,342])A(1,"gewicht",x,b-250,30,176,{lay:2,dz:6,drv:ob});
 /* 2 Rohre */
 for(let j=0;j<10;j++)for(const x of[-436,424])A(2,"rohrv",x,b-360-j*84.6,11,84.6,{a:j%3===2?1:0});
 for(let i=0;i<4;i++)for(const s of[-393,82])A(2,"rohrh",s+i*77.75,b-182,77.75,8,{a:i%2});for(let i=0;i<4;i++)for(const s of[-393,82])A(2,"kabel",s+i*77.75,b-171,77.75,9,{a:i});
 for(let j=0;j<4;j++)for(const x of[-442,420])A(2,"ventil",x,b-420-j*190,22,22,{a:j%2});for(const x of[-442,418])for(const d of[520,1010])A(2,"mano",x,b-d,24,24,{lay:2,dz:9});for(const x of[-482,414])A(2,"kasten",x,b-90,18,30);
 for(let i=0;i<8;i++)A(2,"rohrh",-420+i*105,b-1128,105,8,{a:i%2});
 /* 3 Einrichtung */
 const e=(t,x,oy,w,h,o)=>A(3,t,x,fy-oy-h,w,h,Object.assign({a:Math.floor(R()*4)},DYT.includes(t)&&t!=="uhr"?{drv:ob}:{},DYT.includes(t)?{lay:2,dz:6}:{},o||{}));
 e("teppich",-385,0,180,5);e("uhrent",-300,0,58,40);e("stuhl",-276,0,14,30);e("regal",-238,0,40,96);e("zeichen",-388,0,46,60);e("tafel",-290,62,44,34);
 e("teppich",210,0,170,5);e("werkbank",204,0,64,38);e("werkz",206,58,58,34);e("sessel",274,0,30,40);e("globus",308,0,24,46);e("regal",344,0,44,64);
 A(3,"zrueck",-330,cy-330,660,660,{lay:0});
 for(const[x,w,d]of[[-70,140,0],[-216,76,1],[140,76,1],[-352,60,2],[292,60,2]])A(3,"glocke",x,b-1336+(d?26-d*4:14),w,w*1.12,{lay:2,dz:6,drv:mitte,a:d});
 for(const s of[-1,1])A(3,"glmann",s<0?-140:66,b-1134-104,74,104,{lay:2,dz:7,drv:mitte,s});
 /* 4 Verkleidung */
 for(const x of[-505,481,-411,389,-196,172])A(4,"pil",x,b-193,22,179);for(const x of[-389,-300,196,296])A(4,"bogen",x,b-186,x<0?106:94,36);
 for(let i=0;i<5;i++){A(4,"gesims",-508+i*86.6,b-17,86.6,20,{a:i?0:1});A(4,"gesims",75+i*86.6,b-17,86.6,20,{a:i<4?0:2});}
 for(const x of[-486,407])A(4,"fass",x,b-186,79,96);for(let i=0;i<12;i++)A(4,"gesims",-508+i*84.7,b-277,84.7,20);
 for(const s of[-1,1])for(let j=1;j>=0;j--)A(4,"butt",s<0?-546:500,b-260+j*130,46,130,{s});
 for(let i=0;i<4;i++)A(4,"zecke",i%2?0:-440,cy-(i<2?440:0),440,440,{a:i,wt:3.2});
 const sek=(ph,t,r0,r1,i,o)=>{const m=i*Math.PI/6-Math.PI/2,d=Math.PI/12;let a=1e9,z=-1e9,u=1e9,v=-1e9;for(const r of[r0,r1])for(const w of[m-d,m,m+d]){const x=Math.cos(w)*r,y=cy+Math.sin(w)*r;a=Math.min(a,x);z=Math.max(z,x);u=Math.min(u,y);v=Math.max(v,y);}A(ph,t,a,u,z-a,v-u,Object.assign({a:i,r0,r1},o||{}));};
 for(let i=0;i<12;i++)sek(4,"zspeiche",92,266,i);for(let i=0;i<12;i++)sek(4,"zmin",338,366,i);for(let i=1;i<=12;i++)sek(4,"zring",262,340,i%12);
 for(const s of[-1,1])A(4,"zseite",s<0?-512:432,cy-190,80,380,{lay:3,dz:1,s,drv:mitte});
 for(let i=0;i<11;i++)A(4,"gesims",-464+i*84.4,b-1137,84.4,20);for(let i=0;i<5;i++)A(4,"bogen",[-412,-246,-78,98,264][i],b-1338,[150,150,158,148,150][i],46);for(let i=0;i<11;i++)A(4,"gel",-440+i*80,b-1158,80,24);for(let i=0;i<11;i++)A(4,"gesims",-474+i*86.2,b-1357,86.2,20);
 for(let r=0;r<13;r++){const y1=UH.top-r*(620/13),y0=UH.top-(r+1)*(620/13),W=dachB(y1),n=Math.max(1,Math.round(W/62));for(let i=0;i<n;i++){const u0=-1+2*i/n,u1=-1+2*(i+1)/n;const xs=[u0*W,u1*W,u0*dachB(y0),u1*dachB(y0)];const a=Math.min(...xs),z=Math.max(...xs);A(4,"dachp",a,y0,Math.max(4,z-a),y1-y0,{u0,u1,a:r});}}
 for(const x of[-230,-36,158])A(4,"gaube",x,b-1354-(x===-36?210:120),72,96);
 /* 5 Zierrat */
 for(const x of[-505,481,-411,389,-196,172])A(5,"roset",x-2,b-200,26,26);for(let i=0;i<4;i++)for(const s of[-393,82])A(5,"ranke",s+i*77.75,b-203,77.75,20,{s:i%2?-1:1});
 for(let i=0;i<12;i++){A(5,"niet",-500+i*83.3,b-264,83.3,8);A(5,"ranke",-500+i*83.3,b-294,83.3,22,{s:i%2?-1:1});}
 for(let j=0;j<8;j++)for(const x of[-450,424])A(5,"ranke",x,b-396-j*104,26,96,{a:1,s:j%2?1:-1});
 for(let i=0;i<11;i++)A(5,"ranke",-462+i*84,b-1160,84,22,{s:i%2?-1:1});for(let i=0;i<11;i++)A(5,"ranke",-472+i*86,b-1382,86,26,{s:i%2?-1:1});
 for(let i=0;i<4;i++){const x=i%2?1:-1,y=i<2?-1:1;A(5,"medal",x*372-13,cy+y*372-15,26,30);A(5,"roset",x*318-13,cy+y*398-13,26,26);A(5,"roset",x*398-13,cy+y*318-13,26,26);A(5,"eck",x<0?-424:390,cy+(y<0?-424:392),34,34,{s:-x});}
 for(const x of[-438,-268,-104,72,238,406])A(5,"krone",x,b-1398,34,44);for(const s of[-1,1]){A(5,"volute",s<0?-520:444,b-1230,76,110,{s});A(5,"volute",s<0?-520:460,b-350,60,84,{s});for(const d of[1120,1330])A(5,"speier",s<0?-512:460,b-d,52,30,{s});A(5,"krone",s<0?-500:466,b-316,34,44);}
 for(const x of[-311,-210,190,300])A(5,"kette",x-10,b-186,20,34);A(5,"schild",-75,b-310,150,40);for(const x of[-460,434])A(5,"medal",x,b-90,26,30);
 for(let i=0;i<8;i++){const y=UH.top-60-i*64,W=dachB(y);for(const s of[-1,1])A(5,"ranke",s*W-13,y-62,26,62,{a:1,s});}
 A(5,"fahne",-60,UH.spitze-96,120,110,{lay:3,dz:3});
 A(5,"zeigerh",-215,cy-215,430,430,{lay:3,dz:4,drv:mitte});A(5,"zeigerm",-330,cy-330,660,660,{lay:3,dz:5,drv:mitte});A(5,"zeigers",-340,cy-340,680,680,{lay:3,dz:6,drv:mitte});
 /* 6 Lichter */
 for(let i=0;i<12;i++){const w=i*Math.PI/6-Math.PI/12;A(6,"zlicht",Math.cos(w)*301-9,cy+Math.sin(w)*301-9,18,18,{gl:1});}
 for(const x of[-360,-262,218,318])A(6,"kron",x,b-186,44,46,{gl:1});for(const x of[-412,392,-198,176])A(6,"lampe",x,b-132,22,30,{gl:.8});for(const x of[-486,466])A(6,"roehre",x,b-60,12,40,{gl:.7,a:x<0?0:1});
 for(const s of[-1,1])for(const d of[126,1000,700,420])A(6,"laterne",d===126?(s<0?-572:548):(s<0?-486:462),b-d,24,48,{gl:1,s});
 for(const x of[-346,-180,-12,156,322])A(6,"laterne",x,b-1330,24,48,{gl:.9,s:1});for(let i=0;i<11;i++)A(6,"kett",-440+i*80,b-1330,80,16,{gl:.5,a:i});
 for(let r=0;r<6;r++){const y=UH.top-40-r*86,W=dachB(y);for(const s of[-1,1])A(6,"zlicht",s*W*.96-7,y-7,14,14,{gl:.7});}A(6,"leucht",-16,UH.spitze-6,32,40,{gl:1.4});
}
/* ===== Neu in 1.4: Räderwerk, das sich zwischen vorhandenem Gestänge ausbreitet ===== */
function wachs(gear,f,ph,R,L,m,t0,t1,n,ok,dz,neu){let k=0;for(let v=0;v<n*420&&k<n;v++){const g=L[Math.floor((R()<neu?1-R()*R()*.5:R())*L.length)],t=Math.round(t0+Math.pow(R(),1.5)*(t1-t0)),r=m*t/2,w=R()*Math.PI*2,x=g.gx+Math.cos(w)*(g.r+r),y=g.gy+Math.sin(w)*(g.r+r);if(!ok(x,y,r+m))continue;if(L.some(q=>q!==g&&Math.hypot(q.gx-x,q.gy-y)<q.r+r+2.2*m))continue;L.push(gear(f,ph,x,y,t,m,g,false,{dz,wt:.5+r/50}));k++;}return L;}
function aussenmechanik(fl,add,gear,setR){
 for(let f=0;f<UHR;f++){const R=rng(7100+f);setR(R);const b=BASE(f),u=f<3,A=(t,x,y,w,h,o)=>add(f,7,t,x,y,w,h,o),alt=fl[f][1].filter(g=>g.t==="gear"),nah=(x,y,k)=>alt.filter(k||(()=>true)).sort((p,q)=>Math.hypot(p.gx-x,p.gy-y)-Math.hypot(q.gx-x,q.gy-y))[0];
  // Tragplatten außen
  for(const s of[-1,1])for(let j=2;j>=0;j--)A("aplatte",s<0?(u?-546:-600):500,b-260+j*86.7,u?(s<0?46:42):(s<0?100:44),86.7,{s,a:(j+f)%3,lay:0});
  // Schacht in der Mitte
  const m0=nah(0,b-100),S=[gear(f,7,m0.gx,m0.gy,10,2.4,m0,true,{dz:5})];wachs(gear,f,7,R,S,2.4,8,22,20,(x,y,r)=>Math.abs(x)+r<66&&y-r>b-188&&y+r<b-20,5,.3);
  const T=[gear(f,7,S[Math.min(3,S.length-1)].gx,S[Math.min(3,S.length-1)].gy,11,1.6,S[Math.min(3,S.length-1)],true,{dz:6})];wachs(gear,f,7,R,T,1.6,8,20,18,(x,y,r)=>Math.abs(x)+r<66&&y-r>b-188&&y+r<b-20,6,.3);
  // Leiterschacht und Aufzugschacht
  for(const s of[-1,1]){const g=nah(s*446,b-220),L=[gear(f,7,g.gx,g.gy,10,2,g,true,{dz:-1})];wachs(gear,f,7,R,L,2,8,24,12,(x,y,r)=>s*x-r>409&&s*x+r<484&&y-r>b-256&&y+r<b-18,-1,.5);}
  // Außen am Turm
  for(const s of[-1,1]){const g=nah(s*470,b-226),W=u?544:s<0?598:596,L=[gear(f,7,g.gx,g.gy,9,2.6,g,true,{dz:2})];wachs(gear,f,7,R,L,2.6,8,24,13,(x,y,r)=>s*x+r<W&&(s*x-r>498||s*x-r>440&&y>b-256&&y<b-196)&&y-r>b-258&&y+r<b-4,2,.55);}
  for(const s of[-1,1])for(const y of[b-176,b-70])A("akolben",s<0?(u?-544:-596):(u?502:598),y,14,58,{lay:2,dz:1,s,drv:m0});
  for(const s of[-1,1])A("ariemen",s*(u?512:514)-7,b-222,14,150,{lay:2,dz:0,s,drv:nah(s*470,b-226)});
  for(const x of u?[-508,502]:[-584,-508,502,616])for(let j=1;j>=0;j--)A("rohrv",x,b-260+j*130,7,130,{a:(j+f)%2});A("ventil",u?-520:-592,b-92,16,16,{a:1});A("ventil",u?514:610,b-150,16,16,{a:0});
  A("mano",-466,b-176+90,16,16,{lay:2,dz:7});A("mano",452,b-60,16,16,{lay:2,dz:7});
  for(const s of[-1,1]){A("zwickel",s<0?-68:28,b-188,40,40,{s,a:0,lay:1});A("zwickel",s<0?-68:28,b-62,40,40,{s,a:1,lay:1});}
  if(!u)for(const s of[-1,1])for(let j=1;j>=0;j--)A("ranke",s<0?-606:590,b-250+j*124,20,112,{a:1,s:j?1:-1,lay:s<0?1:0});
  for(const s of[-1,1])A("ranke",s<0?-418:400,b-178,18,150,{a:1,s,lay:1});
  for(const[x,y]of[[-60,b-196],[42,b-196],[-60,b-28],[42,b-28],[-480,b-104],[462,b-104]])A("kranzl",x,y,18,18,{gl:.7,lay:1});}
 // Seiten des Uhrenkomplexes
 {const f=UHR,R=rng(7199);setR(R);const b=BASE(f),A=(t,x,y,w,h,o)=>add(f,7,t,x,y,w,h,o),alt=fl[f][1].filter(g=>g.t==="gear");
  for(const s of[-1,1])for(const[o,un]of[[1112,900],[480,284]]){for(let j=0;j<2;j++)A("aplatte",s<0?-506:440,b-un-(j+1)*(o-un)/2,66,(o-un)/2,{s,a:j,lay:0});const g=alt.filter(q=>q.gy>b-o+20&&q.gy<b-un-20&&s*q.gx>300).sort((p,q)=>s*q.gx-s*p.gx)[0],L=[gear(f,7,g.gx,g.gy,10,2.4,g,true,{dz:6})];wachs(gear,f,7,R,L,2.4,8,22,20,(x,y,r)=>s*x+r<505&&s*x-r>330&&y-r>b-o&&y+r<b-un,6,.6);A("kranzl",s<0?-502:484,b-o+4,18,18,{gl:.7,lay:1});A("ranke",s<0?-512:492,b-o,20,o-un,{a:1,s,lay:1});}
  for(const s of[-1,1])for(let j=0;j<4;j++)A("akolben",s<0?-500:486,b-250+j*58,14,56,{lay:2,dz:9,s,drv:alt[0]});}
}
function neueAnbauten(fl,add,gear,setR){
 { // Wasserrad in der Höhle
  const f=RAD;fl[f]=PH.map(()=>[]);const R=rng(9701);setR(R);const b=BASE(f),fy=b-14,X=850,Y=b-134,A=(ph,t,x,y,w,h,o)=>add(f,ph,t,x,y,w,h,o);
  for(let j=2;j>=0;j--)for(let i=0;i<7;i++)A(0,"hoehle",640+i*60,b-270+j*90,60,90,{a:(i===0?1:0)+(i===6?2:0)+(j===0?4:0)});
  for(const x of[640,735,945,1036])A(0,"stempel",x,b-250,18,236);for(let i=0;i<5;i++)A(0,"slab",640+i*84,b-14,84,14);A(0,"steg",738,b-16,224,14,{lay:1});
  const w=gear(f,1,X,Y,26,4,null,false,{dz:4,gs:7,ml:"messing",k:.6,wrad:1,n:"Radzahnkranz, 26 Zähne",wt:2});const frei=(x,y,r)=>x-r>658&&x+r<1042&&y-r>b-256&&y+r<b-40&&Math.hypot(x-X,y-Y)>r+105;
  const L=[];for(const q of[-.42,Math.PI+.42]){const g=gear(f,1,X+Math.cos(q)*84,Y+Math.sin(q)*84,16,4,w,false,{dz:4});const K=[g];wachs(gear,f,1,R,K,4,8,15,7,frei,4,.6);const c=K[K.length-1],K2=[gear(f,1,c.gx,c.gy,11,2.4,c,true,{dz:5})];wachs(gear,f,1,R,K2,2.4,8,20,12,frei,5,.5);}
  for(let i=0;i<5;i++)A(2,"rinne",596+i*50,b-262+i*2,50,20);for(let i=0;i<5;i++)A(2,"rohrh",640+i*82,b-38,82,8,{a:i%2});for(const x of[690,1000])A(2,"ventil",x,b-60,20,20);A(2,"mano",1016,b-110,22,22,{lay:2,dz:7});
  const D3=o=>Object.assign({lay:2,gx:X,gy:Y,drv:w},o||{});A(3,"bach",735,b-34,230,30,D3({dz:3}));A(3,"wradnabe",X-26,Y-26,52,52,D3({dz:2}));for(let i=0;i<8;i++)A(3,"wradspeiche",X-92,Y-92,184,184,D3({dz:1,a:i}));for(let i=0;i<8;i++)A(3,"wradkranz",X-104,Y-104,208,208,D3({dz:1.5,a:i}));for(let i=0;i<16;i++)A(3,"wradschaufel",X-112,Y-112,224,224,D3({dz:.5,a:i}));
  A(3,"kiste",664,fy-24,28,24);A(3,"fassl",1000,fy-32,24,32);A(3,"oel",700,fy-18,12,18);A(3,"werkz",986,fy-96,50,30);
  for(let i=0;i<5;i++)A(4,"gesims",640+i*84,b-17,84,20);for(let i=0;i<5;i++)A(4,"gel",640+i*84,fy-24,84,24);for(const x of[636,1034])A(4,"pil",x,b-250,22,236);A(4,"portal",628,b-150,38,136,{lay:1});
  for(let i=0;i<5;i++)A(5,"ranke",642+i*84,b-272,82,22,{s:i%2?-1:1});for(const x of[634,1032])A(5,"roset",x,b-256,26,26);A(5,"schild",804,b-34,92,34);for(const[x,s]of[[660,1],[1000,-1]])A(5,"eck",x,b-246,34,34,{s});for(let i=0;i<5;i++)A(5,"filig",640+i*84,fy-22,84,20,{a:i});
  for(const x of[662,1012,740,938])A(6,"lampe",x,b-150,22,30,{gl:.8});for(let i=0;i<5;i++)A(6,"kett",642+i*82,b-246,82,16,{gl:.5,a:i});}
 { // Aussichtsturm mit Seilbahn
  const f=AUS;fl[f]=PH.map(()=>[]);const R=rng(9702);setR(R);const A=(ph,t,x,y,w,h,o)=>add(f,ph,t,x,y,w,h,o),L=EBEN2;
  for(let i=0;i<3;i++)A(0,"sockel",1552+i*72,-6,72,14);
  for(let k=0;k<4;k++){const u=L[k],o=L[k+1],h=(u-o)/3;for(let j=0;j<3;j++)for(const s of[-1,1])A(0,"agitter",s<0?1560:1732,u-(j+1)*h,28,h,{s});for(let j=0;j<2;j++)A(0,"leiter",1646,u-(j+1)*(u-o)/2-(j?6:0),28,(u-o)/2+(j?6:0));for(let i=0;i<3;i++)A(0,"slab",1552+i*72,o,72,14);for(let i=0;i<3;i++)A(0,"wand",1588+i*48,o+14,48,86,{a:4+k,wt:1});}
  for(const x of[1556,1750])A(0,"col",x,-930,14,136);for(let i=0;i<3;i++)A(0,"beam",1552+i*72,-937,72,7);
  const g0=gear(f,1,1610,-60,20,3,null,false,{dz:1,gs:5,k:.9}),G=[g0];wachs(gear,f,1,R,G,3,9,24,44,(x,y,r)=>x-r>1588&&x+r<1734&&y-r>-790&&y+r<-8&&!L.some(l=>Math.abs(y-l-7)<r+7&&Math.abs(x-1712)>14),1,.75);const c=G[Math.floor(G.length/2)],H2=[gear(f,1,c.gx,c.gy,12,1.8,c,true,{dz:2})];wachs(gear,f,1,R,H2,1.8,8,24,22,(x,y,r)=>x-r>1588&&x+r<1734&&y-r>-790&&y+r<-8,2,.6);
  A(1,"seilrad",1536,-896,40,40,{lay:2,dz:3,drv:g0});A(1,"seilrad",488,-896,40,40,{lay:2,dz:3,drv:g0});A(1,"seil",508,-890,1048,34,{lay:2,dz:2});A(1,"kabine",575,-878,945,110,{lay:3,dz:5,drv:g0});
  for(let k=0;k<4;k++)for(const x of[1592,1724])A(2,"rohrv",x,L[k+1]+14,8,L[k]-L[k+1]-14,{a:k%2});for(let k=1;k<5;k++)A(2,"mano",1598,L[k]-40,18,18,{lay:2,dz:6});
  for(let k=0;k<4;k++){const y=L[k];if(k===0){A(3,"tank",1700,y-66,30,66);A(3,"kohle",1604,y-22,34,22);}if(k===1){A(3,"theke",1690,y-34,40,34);A(3,"bild",1604,y-96,24,28);}if(k===2){A(3,"regal",1696,y-100,34,100);A(3,"sessel",1602,y-40,30,40);}if(k===3){A(3,"globus",1700,y-46,24,46);A(3,"karte",1600,y-90,40,32);}}
  A(3,"fernrohr",1712,-794-60,30,60);A(3,"bank",1590,-794-24,44,24);A(3,"uhr",1650,-930,28,28,{lay:2,dz:6});
  for(let k=1;k<5;k++){for(let i=0;i<3;i++)A(4,"gesims",1546+i*76,L[k]-3,76,20);for(let i=0;i<3;i++)A(4,"gel",1550+i*70,L[k]-24,70,24);}
  for(let k=0;k<4;k++)for(const s of[-1,1])A(4,"blende",s<0?1560:1700,L[k]-150,60,58);for(let i=0;i<4;i++)A(4,"ausdach",1532,-1030+[70,46,22,0][i],248,[30,24,24,22][i],{a:i});
  for(let k=1;k<5;k++)for(let i=0;i<3;i++)A(5,"ranke",1550+i*71,L[k]+14,70,20,{s:i%2?-1:1});for(let k=0;k<5;k++)for(const x of[1548,1746])A(5,"roset",x,(k?L[k]:-30)-6,26,26);for(const s of[-1,1]){A(5,"volute",s<0?1508:1752,-940,48,70,{s});A(5,"speier",s<0?1492:1768,-958,52,30,{s});for(let k=0;k<4;k++)A(5,"ranke",s<0?1546:1748,L[k]-180,20,150,{a:1,s});}A(5,"schild",1610,-138,92,34);A(5,"krone",1639,-1072,34,44);
  for(let k=0;k<5;k++)A(6,"kett",1600,L[k]-(k<4?168:128),112,16,{gl:.5,a:k});for(const s of[-1,1])for(let k=1;k<4;k++)A(6,"laterne",s<0?1532:1756,L[k]-110,24,48,{gl:1,s});for(let k=0;k<4;k++)A(6,"lampe",1645,L[k]-110,22,30,{gl:.8});A(6,"leucht",1640,-1110,32,40,{gl:1.3});}
 { // Dampfbahn
  const f=BAHN;fl[f]=PH.map(()=>[]);const R=rng(9703);setR(R);const A=(ph,t,x,y,w,h,o)=>add(f,ph,t,x-270,y,w,h,o);
  for(let i=14;i>=0;i--)A(0,"gleis",-2460+i*74,-5,74,12);for(let i=0;i<4;i++)A(0,"steig",-1990+i*80,-14,80,14);for(let j=1;j>=0;j--)for(let i=0;i<4;i++)A(0,"bahnhof",-1970+i*66,-124+j*55,66,55,{a:j*4+i});for(const x of[-1690,-1640])A(0,"saeul",x,-110,12,96);
  const g0=gear(f,1,-2108,-150,20,2.6,null,false,{dz:1,gs:5,k:.8}),G=[g0];wachs(gear,f,1,R,G,2.6,8,22,16,(x,y,r)=>x-r>-2235&&x+r<-1982&&y-r>-186&&y+r<-126,1,.5);A(1,"signal",-2060,-120,40,120,{lay:2,dz:3,drv:g0});A(1,"signal",-2330,-120,40,120,{lay:2,dz:3,drv:g0});
  A(2,"wturm",-2180,-150,70,150);for(let i=0;i<3;i++)A(2,"rohrh",-1970+i*88,-128,88,7,{a:i%2});A(2,"ventil",-2110,-60,20,20);A(2,"mano",-1716,-90,20,20,{lay:2,dz:6});
  A(3,"bank",-1960,-38,44,24);A(3,"kiste",-1700,-38,28,24);A(3,"kiste",-1668,-38,26,24);A(3,"fassl",-1642,-46,24,32);A(3,"uhr",-1852,-116,32,32,{lay:2,dz:6});A(3,"telegraf",-1756,-64,34,50);
  for(let i=0;i<4;i++)A(3,"zug",-1600,-92,205,92,{lay:3,dz:9-i*.1,a:i});for(let w=0;w<3;w++)for(let i=0;i<2;i++)A(3,"zug",-1742-w*142,-72,138,72,{lay:3,dz:8-i*.1,a:4+w*2+i});
  for(let i=0;i<4;i++)A(4,"bdach",-1990+i*96,-206,96,58,{a:i,lay:1});for(let i=0;i<4;i++)A(4,"gesims",-1992+i*82,-17,82,16);for(const x of[-1978,-1712])A(4,"pil",x,-124,22,112);A(4,"prell",-1352,-40,36,40);
  for(let i=0;i<4;i++)A(5,"ranke",-1986+i*94,-148,92,18,{s:i%2?-1:1});A(5,"schild",-1884,-150,92,34);for(const x of[-1980,-1716])A(5,"roset",x,-132,26,26);A(5,"krone",-1855,-248,34,44);
  for(const x of[-1996,-1624])A(6,"laterne",x,-128,24,48,{gl:1,s:x<-1800?-1:1});for(const x of[-1930,-1800])A(6,"lampe",x,-76,22,30,{gl:.8});for(let i=0;i<4;i++)A(6,"kett",-1986+i*94,-134,92,16,{gl:.5,a:i});}
}
if(typeof module!=="undefined")Object.assign(globalThis,{FH,HW,NF,NS,NT,UHR,RAD,AUS,BAHN,EXR,BASE,istStollen,istAnbau,rng,TN,MOBEL,RAUM2,RAUM,GROSS,FLATX,WAHL0,baueplan});
