/* ===== CHRONOS – Daten ===== */
/* ===== HIER ANPASSEN (Standardwerte – alles auch in der Verwaltung im Spiel einstellbar) ===== */
const STANDARD = {
  tempo: 100,        // Bautempo in Prozent
  offline: 50,       // Tempo in Prozent, wenn das Spiel zu ist
  zuzug: 100,        // Zuzug neuer Leute in Prozent
  autoErfinden: true,// Erfinder suchen sich selbst etwas, wenn die Liste leer ist
  fps: 30,           // Bilder pro Sekunde (30 oder 60)
  blaupause: true,   // geplanten Turm als Linien zeigen
  schlag: true,      // Stundenschlag der großen Uhr
  laut: 60,          // Lautstärke der Glocke in Prozent
  nachtruhe: true,   // kein Ton zwischen 22 und 7 Uhr
  tag0: 6,           // Beginn der Tagschicht (Uhr)
  tag1: 18,          // Ende der Tagschicht (Uhr)
  nachtT: 33,        // Anteil der Leute in der Nachtschicht in Prozent
  wetter: true,      // Wetter und Jahreszeiten zeigen
  wetterArt: "auto", // auto, klar, wolken, schnee, regen, nebel, gewitter, laub
  sterne: true       // neue Teile nach der Pause funkeln lassen
};
/* ===== ENDE HIER ANPASSEN ===== */
const VERSION = "1.4";
const PH = ["Gerüst","Mechanik","Rohre","Einrichtung","Verkleidung","Zierrat","Lichter","Außenmechanik"];
const ETAGEN = [
  {n:"Kesselhaus", z:"Untergeschoss 3", b:"Hier entsteht der Dampf. Die Maschine treibt später den ganzen Turm an."},
  {n:"Räderkeller", z:"Untergeschoss 2", b:"Die großen Übersetzungen und die Pumpen."},
  {n:"Lagergewölbe", z:"Untergeschoss 1", b:"Lager und Werkstatt. Von hier aus wird später gefördert."},
  {n:"Eingangshalle", z:"Erdgeschoss", b:"Empfang und Großküche für alle."},
  {n:"Wohnetage Morgenrot", z:"1. Stock", b:"Vier Wohnungen."},
  {n:"Wohnetage Mittagsdampf", z:"2. Stock", b:"Vier Wohnungen."},
  {n:"Wohnetage Abendglut", z:"3. Stock", b:"Vier Wohnungen."},
  {n:"Wohnetage Mitternacht", z:"4. Stock", b:"Vier Wohnungen. Darüber beginnt der Arbeitsbereich."},
  {n:"Gießerei", z:"5. Stock", b:"Hier wird Metall gegossen. Eingerichtet wird sie erst, wenn Erz- und Kohlestollen fördern."},
  {n:"Zahnradwerkstatt", z:"6. Stock", b:"Fräsen, Schleifen, Prüfen."},
  {n:"Maschinenhalle", z:"7. Stock", b:"Maschinen bauen hier Maschinen. Fertig eingerichtet geht das doppelt so schnell."},
  {n:"Konstruktionsbüro", z:"8. Stock", b:"Mit der Rechenmaschine läuft eine Erfindung mehr, ganz ohne Erfinder."},
  {n:"Ateliers", z:"9. Stock", b:"Vier kleine Werkstätten. Darüber beginnt der Freizeitbereich."},
  {n:"Taverne Zum Schwungrad", z:"10. Stock", b:"Zapfhähne, Billard und ein Orchestrion. Ausgeruhte Leute: alles 3 % schneller."},
  {n:"Badehaus", z:"11. Stock", b:"Heiße Wannen direkt aus dem Kesselhaus. Alles 3 % schneller."},
  {n:"Theater", z:"12. Stock", b:"Abends spielt ein mechanisches Ensemble. Alles 3 % schneller."},
  {n:"Wintergarten", z:"13. Stock", b:"Springbrunnen, Palmen und singende Messingvögel. Alles 3 % schneller."},
  {n:"Uhrenkomplex", z:"Turmspitze", b:"Pendelhalle, Räderwerk, Zifferblätter, Glockenstuhl und Turmhelm. Die Zeiger kommen ganz zuletzt."},
  {n:"Erzstollen", z:"Links vom Schacht, oben", b:"Liefert Stahl, Messing, Kupfer und Stein. Gerüst und Mechanik werden 15 % schneller."},
  {n:"Kohlestollen", z:"Links vom Schacht, Mitte", b:"Mehr Dampf für alle: alles 10 % schneller."},
  {n:"Wasserwerk", z:"Links vom Schacht, unten", b:"Grundwasser für die Kessel: alles 10 % schneller."},
  {n:"Gewächshaus", z:"Anbau rechts, 1. Stock", b:"Der Schornstein heizt es mit. Neue Leute kommen 25 % schneller, dazu 6 Betten."},
  {n:"Sternwarte", z:"Anbau rechts, 4. Stock", b:"Mit Blick nach oben fällt mehr ein: Erfindungen gehen 20 % schneller."},
  {n:"Luftschiffdock", z:"Anbau rechts, 6. Stock", b:"Luftfracht direkt an den Turm: Transport doppelt so schnell, alles 5 % schneller."},
  {n:"Wasserrad", z:"Höhle rechts unter der Erde", b:"Grundwasser aus dem Wasserwerk treibt das Rad, Tag und Nacht. Alles 5 % schneller."},
  {n:"Aussichtsturm", z:"Rechts hinter dem Lagerfeuer", b:"Per Seilbahn mit dem großen Turm verbunden. Neue Leute kommen 15 % schneller."},
  {n:"Dampfbahn", z:"Links bei der Werkhütte", b:"Löst den Dampfwagen ab und bringt doppelt so viel Material."}
];
const ATELIER={uhrmacher:"Uhrmacher",glas:"Glasbläserei",weber:"Riemenweberei",druck:"Druckerei",labor:"Labor",modell:"Modellbau"};
const AUTO={niet:"Nietautomat",spinne:"Kletterautomat",stelz:"Stelzenläufer"};
const WOHNART = {
  familie:"Familienwohnung", erfinder:"Erfinderstube", kapitaen:"Kapitänskajüte",
  biblio:"Bücherzimmer", musik:"Musikzimmer", garten:"Botanikerstube"
};
const ORN = ["Ranken","Zahnkränze","Schwingen"];
const METALLE = {messing:"Messing", kupfer:"Kupfer", patina:"Grünspan", silber:"Neusilber"};
const VORRANG = {
  alles:   {n:"Ausgewogen",       b:"Überall ein bisschen.",                         w:[3,3,2,2.4,2,1.8,2,2.2]},
  hoch:    {n:"In die Höhe",      b:"Gerüst zuerst. Der Turm wächst schnell nach oben.", w:[12,5,1.2,1.2,.8,.4,.7,.5]},
  mechanik:{n:"Mechanik",         b:"Zahnräder, Wellen und Rohre zuerst.",           w:[3,12,6,1,.8,.6,.8,3]},
  wohnen:  {n:"Einrichtung",      b:"Räume zuerst. Mehr Betten für neue Leute.",     w:[3,2.5,1.4,12,1,.6,3,.6]},
  zier:    {n:"Verschnörkeln",    b:"Verkleidung, Zierrat und Lichter zuerst.",      w:[2,2,1,1.4,7,10,6,4]},
  aussen:  {n:"Außenmechanik",    b:"Räderketten, Kolben und Rohre an den Wänden und in den Schächten.", w:[2.5,3,1.5,1,1.8,1.2,1.2,14]}
};
const STOFFE = {stahl:"Stahl",messing:"Messing",kupfer:"Kupfer",holz:"Holz",glas:"Glas",stein:"Stein"};
const H = 3600;
const ERF = {
  zug:   {n:"Flaschenzug", b:"Teile kommen schneller nach oben.", t:[10*60], w:"Transport +50 %"},
  kran:  {n:"Dampfkran", b:"Hebt schwere Teile. Jede Stufe ist ein weiterer Bautrupp.", t:[40*60,8*H,40*H], w:"+1 Trupp je Stufe"},
  band:  {n:"Förderband", b:"Bringt Teile von der Werkhütte zum Schacht.", t:[1.5*H], w:"Transport +50 %"},
  niet:  {n:"Nietautomat", b:"Kleiner Roboter auf Schienenrollen. Baut ganz allein.", t:[3*H,12*H,30*H,60*H], w:"+1 Trupp je Stufe"},
  fraese:{n:"Zahnradfräse", b:"Schneidet Zahnräder in Serie.", t:[5*H,20*H,50*H], w:"Mechanik 15 % schneller je Stufe", ph:[1,7]},
  post:  {n:"Rohrpost", b:"Schickt kleine Teile durch die Röhre.", t:[8*H], w:"Rohre und Lichter 15 % schneller", ph:[2,6]},
  spinne:{n:"Kletterautomat", b:"Achtbeiner, der an der Wand arbeitet.", t:[10*H,24*H,40*H,60*H], w:"+1 Trupp je Stufe"},
  aufzug:{n:"Aufzug", b:"Fahrkorb mit Zahnstange im rechten Schacht.", t:[14*H], w:"Alles 5 % schneller", ph:[0,1,2,3,4,5,6,7], f:.05},
  tisch: {n:"Zweiter Zeichentisch", b:"Zwei Erfindungen gleichzeitig.", t:[16*H], w:"+1 Erfindung parallel"},
  hammer:{n:"Dampfhammer", b:"Schmiedet Träger und Platten.", t:[3*H,18*H,45*H], w:"Gerüst und Verkleidung 15 % schneller je Stufe", ph:[0,4]},
  zier:  {n:"Ziselierautomat", b:"Zieht Schnörkel, die keine Hand schafft.", t:[8*H,24*H,50*H], w:"Zierrat und Einrichtung 15 % schneller je Stufe", ph:[3,5]}
};
Object.assign(ERF,{
  monta: {n:"Montageautomat", b:"Eine Maschine, die Maschinen baut. Steht neben der Werkhütte und legt von selbst los.", t:[12*H,40*H,80*H], w:"Baut 3 weitere Automaten je Stufe"},
  dynamo:{n:"Dynamo", b:"Strom aus Dampf.", t:[26*H,55*H,90*H], w:"Alles 5 % schneller je Stufe", ph:[0,1,2,3,4,5,6,7], f:.05},
  presse:{n:"Hydraulikpresse", b:"Drückt Bleche und Bögen in einem Hub.", t:[36*H,70*H], w:"Gerüst, Rohre und Verkleidung 10 % schneller je Stufe", ph:[0,2,4], f:.1}
});
Object.assign(ERF,{
  feder: {n:"Unruhfeder", b:"Gibt jedem Werkzeug den richtigen Takt.", t:[60*H,90*H,120*H], w:"Mechanik 10 % schneller je Stufe", ph:[1,7], f:.1},
  glanz: {n:"Poliermaschine", b:"Bringt Messing in Minuten auf Hochglanz.", t:[70*H,110*H], w:"Verkleidung, Zierrat und Lichter 10 % schneller je Stufe", ph:[4,5,6], f:.1}
});
Object.assign(ERF,{
  spiegel:{n:"Sonnenspiegel", b:"Messingspiegel folgen der Sonne und machen zusätzlichen Dampf. Nur bei Tageslicht.", t:[5*H,20*H,45*H,80*H], w:"Bei Tageslicht alles 10 % schneller je Stufe"},
  licht:  {n:"Lichtkletterer", b:"Automat mit Sonnenfächer für Gerüst, Verkleidung, Zierrat und Lichter. Klappt sich abends zusammen.", t:[9*H,26*H,50*H,90*H], w:"+1 Trupp je Stufe, nur bei Tageslicht, dafür 60 % schneller"}
});
const WETTERN={auto:"Nach Jahreszeit",schnee:"Schnee",regen:"Regen",nebel:"Nebel",gewitter:"Gewitter",laub:"Herbstlaub",wolken:"Wolken",klar:"Klar"};
const VORN_W = "Ada,Elsbeth,Mathilda,Wilhelmine,Ottilie,Klara,Henriette,Rosalie,Friederike,Thea,Greta,Leopoldine,Auguste,Cosima,Hedwig,Isolde,Josefine,Käthe,Luise,Minna,Nora,Paula,Ricarda,Sibylle,Undine,Valerie,Wanda,Zelda,Amalie,Berta".split(",");
const VORN_M = "Anton,Balthasar,Konrad,Dietrich,Emil,Ferdinand,Gustav,Hieronymus,Ignaz,Jakob,Kaspar,Leopold,Magnus,Nepomuk,Oskar,Philipp,Quirin,Richard,Severin,Theodor,Ulrich,Viktor,Waldemar,Xaver,Zacharias,Albert,Bruno,Clemens,Edgar,Franz".split(",");
const NACHN = "Kupferstich,Zahnrad,Dampfmann,Nietenbeck,Federling,Kesselring,Rußig,Kolbenstein,Uhrig,Messinger,Ventil,Schraubenzieher,Funkenflug,Eisenhut,Pendel,Ankerwick,Glockner,Räderich,Schwung,Kurbler,Hebel,Lötzinn,Blechner,Spindler,Triebel,Zeiger,Unruh,Ölmann,Rohrbach,Zapfen,Hammerl,Lampert,Riemer,Kranich,Drahtig,Feinschliff,Stahlhoff,Kohlhaas,Lunker,Windeisen".split(",");
const BERUFE = "Nieter,Schlosser,Uhrmacher,Rohrleger,Zimmermann,Glaser,Ziseleur,Kesselwärter,Kranführer,Lampenputzer,Feinmechaniker,Steinmetz,Gerüstbauer,Mechaniker".split(",");
if (typeof module!=="undefined") Object.assign(globalThis,{STANDARD,VERSION,PH,ETAGEN,WOHNART,ORN,METALLE,VORRANG,STOFFE,H,ERF,ATELIER,AUTO,VORN_W,VORN_M,NACHN,BERUFE});
