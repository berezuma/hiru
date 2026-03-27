/* ===== TEKNO DBH4 — Script nagusia ===== */

const MODULE_PREFIX = 'tekno-dbh4-';

/* =====================================================
   MODULE DATA — 8 aste, bakoitza 3 saio
   ===================================================== */

const MODULES = [

  // ─────────── 1. ASTEA ───────────
  {
    id: 'aste1',
    title: '1. Astea — Etxe adimentsua: berrikuspena eta memoria',
    shortTitle: '1. Etxe adimentsua',
    desc: 'Proiektuaren berrikuspena, taldeko rolak eta memoria teknikoaren egitura.',
    deliverable: 'Memoria teknikoaren indizea + osagaien taula',
    sections: [
      {
        title: '1. saioa — Proiektuaren berrikuspena',
        content: `
<div class="week-header"><h2>Proiektuaren egoera aztertu</h2><p class="week-subtitle">Zure etxe adimentsua: zer dago eginda eta zer falta da?</p></div>

<p>Saio honetan, taldeak bere etxe adimentsuaren proiektua berrikusiko du: zer egin duten, zer falta den eta nola antolatu hurrengo asteetako lana.</p>

<div class="info-box tip"><div class="info-box-title">Gomendio garrantzitsua</div><p>Memoria tekniko on bat proiektu profesional baten funtsa da. Ingeniari eta teknikari guztiek egiten dute.</p></div>

<h3>1. Taldeko berrikuspena</h3>
<p>Talde bakoitzak galdera hauei erantzun behar die:</p>

<div class="template-box">
<h4>Berrikuspena-txantiloia</h4>
<ol>
  <li><strong>Zer egin dugu orain arte?</strong> (hardwarea, softwarea, egiturak)
    <textarea class="template-input" placeholder="Adib.: LED argiak konektatuta, mugimendua sentsorea jarrita, kodea %70 eginda..."></textarea>
  </li>
  <li><strong>Zer falta da?</strong>
    <textarea class="template-input" placeholder="Adib.: Motorea konektatu, pantaila gehitu, kodea debugeatu..."></textarea>
  </li>
  <li><strong>Zer zailtasun izan dugu?</strong>
    <textarea class="template-input" placeholder="Adib.: Sentsorea ez du ondo irakurtzen, konexio bat gaizki dago..."></textarea>
  </li>
  <li><strong>Zein da talde bakoitzaren rola?</strong>
    <textarea class="template-input" placeholder="Adib.: Ane - programazioa, Mikel - hardwarea, Leire - dokumentazioa..."></textarea>
  </li>
</ol>
</div>

<h3>2. Taldeko rolak</h3>
<p>Proiektu tekniko batean rol ezberdinak daude. Talde txiki batean (3-4 pertsona), zeregin hauek banatuko ditugu:</p>

<table class="data-table">
<thead><tr><th>Rola</th><th>Ardura</th><th>Taldekidea</th></tr></thead>
<tbody>
<tr><td><strong>Hardware arduraduna</strong></td><td>Zirkuituak, konexioak, osagaiak muntatu eta mantendu</td><td><input class="template-input" placeholder="Izena"></td></tr>
<tr><td><strong>Software arduraduna</strong></td><td>Kodea idatzi, debugeatu eta probatu</td><td><input class="template-input" placeholder="Izena"></td></tr>
<tr><td><strong>Dokumentatzailea</strong></td><td>Memoria teknikoa idatzi, argazkiak atera, eskemak egin</td><td><input class="template-input" placeholder="Izena"></td></tr>
<tr><td><strong>Aurkezpen arduraduna</strong></td><td>Ahozko aurkezpena prestatu eta taldea koordinatu</td><td><input class="template-input" placeholder="Izena"></td></tr>
</tbody>
</table>

<div class="info-box"><div class="info-box-title">Kontuan izan</div><p>Rol bat izateak ez du esan nahi bakarra zarela lan hori egiten! Taldekide guztiek lagundu behar dute arlo guztietan, baina rol bakoitzak <strong>ardura nagusia</strong> du.</p></div>
        `
      },
      {
        title: '2. saioa — Memoria teknikoaren egitura',
        content: `
<div class="week-header"><h2>Memoria teknikoa prestatu</h2><p class="week-subtitle">Zure proiektuaren dokumentu profesionala egituratzen.</p></div>

<p>Memoria teknikoa proiektu baten dokumentu nagusia da. Bertan jasotzen da zer egin den, nola, zein materialekin eta zer emaitza lortu den.</p>

<h3>Memoria teknikoaren egitura ofiziala</h3>

<div class="template-box">
<h4>Memoria teknikoaren indizea</h4>
<ol>
  <li><strong>Azala / Portada</strong>
    <ul>
      <li>Proiektuaren izena</li>
      <li>Taldekideen izenak</li>
      <li>Ikastetxea eta data</li>
      <li>Irakaslearen izena</li>
    </ul>
  </li>
  <li><strong>Aurkibidea</strong> — Atal guztien zerrenda orrialde-zenbakiekin</li>
  <li><strong>Helburua</strong> — Zer lortu nahi da proiektu honekin?
    <textarea class="template-input" placeholder="Adib.: Etxe adimentsu baten maketa eraikitzea, Arduino bidez kontrolatua, non sentsoreen bidez..."></textarea>
  </li>
  <li><strong>Materialak eta tresnak</strong>
    <ul>
      <li>Osagai elektronikoen zerrenda (taula formatuan)</li>
      <li>Tresnak (soldagailua, altzairuzko guraizeak...)</li>
      <li>Softwarea (Arduino IDE, SteamakersBlocks...)</li>
    </ul>
  </li>
  <li><strong>Eskemak eta planoak</strong>
    <ul>
      <li>Etxearen banaketa-planoa</li>
      <li>Zirkuitu elektrikoa / elektronikoa</li>
      <li>Konexio-eskema (breadboard edo PCB)</li>
    </ul>
  </li>
  <li><strong>Funtzionamendu-azalpena</strong>
    <ul>
      <li>Nola funtzionatzen du sistema bakoitzak?</li>
      <li>Fluxu-diagrama</li>
    </ul>
  </li>
  <li><strong>Kodea</strong>
    <ul>
      <li>Kode osoa komentarioekin</li>
      <li>Bloke nagusien azalpena</li>
    </ul>
  </li>
  <li><strong>Probak eta emaitzak</strong> — Zer probatu den eta zer emaitza lortu den</li>
  <li><strong>Arazoak eta konponbideak</strong> — Zer zailtasun izan dituzue</li>
  <li><strong>Hobekuntzak</strong> — Zer hobetuko zenukete</li>
  <li><strong>Ondorioak</strong> — Zer ikasi duzue</li>
  <li><strong>Bibliografia</strong> — Erabilitako web orriak, bideoak, liburuak</li>
</ol>
</div>

<div class="info-box warning"><div class="info-box-title">Garrantzitsua</div><p>Memoria teknikoa <strong>pertsona batek</strong> ez du idatzi behar. Taldekide guztiek ekarpenak egin behar dituzte. Dokumentatzaileak koordinatzen du, baina ez du dena idazten.</p></div>

<h3>Portadaren adibidea</h3>
<div class="template-box">
<h4>Portada-txantiloia</h4>
<p style="text-align:center; font-size:1.4rem; font-weight:700; color:var(--color-accent); margin:2rem 0 0.5rem;">ETXE ADIMENTSUA</p>
<p style="text-align:center; font-size:1.1rem; margin-bottom:2rem;">Arduino bidezko domotika-proiektua</p>
<p style="text-align:center; color:var(--color-text-muted);">
Taldekideak: <input class="template-input" style="width:60%; display:inline-block;" placeholder="Izenak"><br><br>
Ikasgaia: Teknologia eta Digitalizazioa — DBH4<br>
Ikastetxea: <input class="template-input" style="width:40%; display:inline-block;" placeholder="Ikastetxea"><br><br>
Data: <input class="template-input" style="width:30%; display:inline-block;" placeholder="2026ko ekaina">
</p>
</div>
        `
      },
      {
        title: '3. saioa — Osagaien dokumentazioa',
        content: `
<div class="week-header"><h2>Zirkuitu eta osagaien dokumentazioa</h2><p class="week-subtitle">Sentsoreak, aktibatzaileak, elikatzea eta konexio-taulak.</p></div>

<p>Memoria teknikoan osagai guztien zerrenda eta konexio-taula jaso behar da. Hau da ingeniaritzako oinarrizko dokumentazioa.</p>

<h3>1. Osagai elektronikoen taula</h3>
<p>Kopiatu taula hau eta bete zure proiektuaren osagaiekin:</p>

<div class="template-box">
<h4>Osagaien zerrenda</h4>
<table class="data-table">
<thead><tr><th>#</th><th>Osagaia</th><th>Mota</th><th>Kopurua</th><th>Funtzioa proiektuan</th></tr></thead>
<tbody>
<tr><td>1</td><td>Arduino UNO</td><td>Mikrokontrolagailua</td><td>1</td><td>Sistemaren "burmuina", kontrol nagusia</td></tr>
<tr><td>2</td><td>LED gorria</td><td>Aktibatzailea (irteera)</td><td><input class="template-input" style="width:40px" placeholder="?"></td><td><input class="template-input" placeholder="Funtzioa"></td></tr>
<tr><td>3</td><td>LDR sentsorea</td><td>Sentsorea (sarrera)</td><td><input class="template-input" style="width:40px" placeholder="?"></td><td><input class="template-input" placeholder="Funtzioa"></td></tr>
<tr><td>4</td><td>Buzzer</td><td>Aktibatzailea (irteera)</td><td><input class="template-input" style="width:40px" placeholder="?"></td><td><input class="template-input" placeholder="Funtzioa"></td></tr>
<tr><td>5</td><td>Servo motorra</td><td>Aktibatzailea (irteera)</td><td><input class="template-input" style="width:40px" placeholder="?"></td><td><input class="template-input" placeholder="Funtzioa"></td></tr>
<tr><td>6</td><td>PIR sentsorea</td><td>Sentsorea (sarrera)</td><td><input class="template-input" style="width:40px" placeholder="?"></td><td><input class="template-input" placeholder="Funtzioa"></td></tr>
<tr><td>7</td><td>DHT11</td><td>Sentsorea (sarrera)</td><td><input class="template-input" style="width:40px" placeholder="?"></td><td><input class="template-input" placeholder="Funtzioa"></td></tr>
<tr><td>8</td><td><input class="template-input" placeholder="Beste bat"></td><td><input class="template-input" placeholder="Mota"></td><td><input class="template-input" style="width:40px" placeholder="?"></td><td><input class="template-input" placeholder="Funtzioa"></td></tr>
</tbody>
</table>
</div>

<h3>2. Sentsoreen eta aktibatzaileen ezaugarriak</h3>
<p>Proiektu batean garrantzitsua da osagai bakoitzaren ezaugarri teknikoak jakitea:</p>

<table class="data-table">
<thead><tr><th>Osagaia</th><th>Elikatzea</th><th>Seinale mota</th><th>Pin-ak Arduino-n</th><th>Oharra</th></tr></thead>
<tbody>
<tr><td><strong>LDR (argi-sentsorea)</strong></td><td>5V</td><td>Analogikoa (A0-A5)</td><td>A0</td><td>Erresistentzia batekin (10KΩ) erabili behar da</td></tr>
<tr><td><strong>PIR (mugimendu-sentsorea)</strong></td><td>5V</td><td>Digitala (HIGH/LOW)</td><td>D2-D13</td><td>Angelu zabala: ~120°, irismena: 6m</td></tr>
<tr><td><strong>DHT11 (tenperatura/hezetasuna)</strong></td><td>3.3-5V</td><td>Digitala (datua)</td><td>D2-D13</td><td>Liburutegia behar du: DHT.h</td></tr>
<tr><td><strong>Servo motorra</strong></td><td>5V</td><td>PWM (pulse)</td><td>D3, D5, D6, D9, D10, D11</td><td>0°-180° mugimendua. PWM pina behar du</td></tr>
<tr><td><strong>Buzzer</strong></td><td>5V</td><td>Digitala / PWM</td><td>D2-D13</td><td>tone() funtzioarekin soinuak sor daitezke</td></tr>
<tr><td><strong>LED</strong></td><td>2-3.3V</td><td>Digitala</td><td>D2-D13</td><td>220Ω erresistentzia serie-an jarri</td></tr>
<tr><td><strong>Relay modulua</strong></td><td>5V</td><td>Digitala</td><td>D2-D13</td><td>Karga handiak kontrolatzeko (motorrak, bonbillak)</td></tr>
</tbody>
</table>

<h3>3. Konexio-taula</h3>
<p>Dokumentatu konexio bakoitza zehatz-mehatz:</p>

<div class="template-box">
<h4>Konexio-taula (bete zure proiekturako)</h4>
<table class="data-table">
<thead><tr><th>Osagaia</th><th>Pin osagaian</th><th>Arduino pina</th><th>Oharrak</th></tr></thead>
<tbody>
<tr><td><input class="template-input" placeholder="Adib.: LED gorria"></td><td><input class="template-input" placeholder="Anodoa (+)"></td><td><input class="template-input" placeholder="D3"></td><td><input class="template-input" placeholder="220Ω erresistentzia"></td></tr>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
</tbody>
</table>
</div>

<div class="deliverable-badge">Ekoizpena: Memoria teknikoaren indizea + osagaien taula</div>

<div class="info-box tip"><div class="info-box-title">Eginkizuna</div>
<p>Saio honen bukaeran talde bakoitzak izan behar du:</p>
<ul>
<li>Memoria teknikoaren aurkibidea (11 atal, goiko txantiloiaren arabera)</li>
<li>Osagaien taula beteta (goragoko txantiloia)</li>
<li>Konexio-taula beteta</li>
</ul>
</div>
        `,
        quiz: 0
      }
    ]
  },

  // ─────────── 2. ASTEA ───────────
  {
    id: 'aste2',
    title: '2. Astea — Planoak, eskemak eta kodea',
    shortTitle: '2. Planoak eta kodea',
    desc: 'Eskema teknikoak garbitu, fluxu-diagramak egin eta kodea dokumentatu.',
    deliverable: 'Eskema teknikoa + fluxu-diagrama + kode azaldua',
    sections: [
      {
        title: '1. saioa — Planoak eta eskemak',
        content: `
<div class="week-header"><h2>Planoak eta eskemak garbitu</h2><p class="week-subtitle">Etxearen banaketa, instalazioak eta domotika-elementuen kokapena.</p></div>

<p>Ingeniaritza-proiektu orotan planoak eta eskemak funtsezkoak dira. Etxe adimentsu baten kasuan, bi motatako planoak behar ditugu:</p>

<h3>1. Etxearen banaketa-planoa</h3>
<p>Plano honek erakusten du etxearen gelen banaketa eta domotika-elementuen kokapena. Plano sinple bat marraztu behar duzue paperean edo digitalean (erraza bada, Google Drawings, Paint edo antzeko tresna bat erabil dezakezue).</p>

<div class="template-box">
<h4>Planoan jaso behar dena</h4>
<ul>
<li>Gela bakoitzaren izena (egongela, logela, sukaldea, komuna, pasabidea...)</li>
<li>Ate eta leihoen kokapena</li>
<li>Sentsore bakoitzaren kokapena (ikur batekin → adib.: mugimendua = triangelua, argia = eguzkia)</li>
<li>Aktibatzaileen kokapena (LED, motor, buzzer...)</li>
<li>Arduino-aren kokapena</li>
<li>Legenda: ikur bakoitza zer den azaltzen duen taula</li>
</ul>
</div>

<h3>2. Zirkuitu-eskema</h3>
<p>Zirkuitu-eskemak osagai guztien konexio elektriko/elektronikoak erakusten ditu. Tinkercad edo Fritzing erabil dezakezue eskema digitalak egiteko, edo eskuz marraztu.</p>

<div class="info-box"><div class="info-box-title">Eskemaren atalak</div>
<ul>
<li><strong>Elikadura:</strong> 5V eta GND konexioak</li>
<li><strong>Sarrerak:</strong> Sentsoreen konexioak (LDR, PIR, DHT11...)</li>
<li><strong>Irteerak:</strong> Aktibatzaileak (LED, servo, buzzer, relay...)</li>
<li><strong>Erresistentziak:</strong> Babes-erresistentziak markatuta</li>
</ul>
</div>

<h3>3. Ikur elektronikoen laburpena</h3>
<table class="data-table">
<thead><tr><th>Osagaia</th><th>Ikurra</th><th>Azalpena</th></tr></thead>
<tbody>
<tr><td>Erresistentzia</td><td>─/\\/\\/\\/─</td><td>Korrontea mugatzeko. Ohmetan (Ω) neurtzen da</td></tr>
<tr><td>LED</td><td>▷|</td><td>Argi diodoa. Anodoa (+) eta katodoa (-)</td></tr>
<tr><td>Kondentsadore</td><td>─||─</td><td>Energia elektrikoa gordetzeko</td></tr>
<tr><td>Diodoa</td><td>▷|</td><td>Korronte-norabide bakarrean pasatzen uzten du</td></tr>
<tr><td>Transistorea</td><td>NPN/PNP ikurra</td><td>Etengailu/anplifikadore elektronikoa</td></tr>
<tr><td>Motorra</td><td>M (zirkuluan)</td><td>Energia elektrikoa mugimendu mekanikoa bihurtzen du</td></tr>
<tr><td>Pila/Elikadura</td><td>+ ─ (luze/labur)</td><td>Energia-iturria</td></tr>
<tr><td>GND</td><td>⏚</td><td>Masa edo erreferentzia-puntua</td></tr>
</tbody>
</table>
        `
      },
      {
        title: '2. saioa — Fluxu-diagramak',
        content: `
<div class="week-header"><h2>Fluxu-diagrama eta sistema-logika</h2><p class="week-subtitle">"Zer gertatzen da sentsore batek aktibatzen duenean?"</p></div>

<p>Fluxu-diagrama batek prozesu bat modu bisualean adierazten du, urratsez urrats. Programazioan oso erabilia da, kodearen logika diseinatzeko.</p>

<h3>Fluxu-diagramaren oinarrizko ikurrak</h3>
<table class="data-table">
<thead><tr><th>Forma</th><th>Esanahia</th><th>Adibidea</th></tr></thead>
<tbody>
<tr><td><strong>Laukizuzena biribildua</strong></td><td>Hasiera / Amaiera</td><td>"Hasi", "Bukatu"</td></tr>
<tr><td><strong>Laukizuzena</strong></td><td>Ekintza / Prozesua</td><td>"LED piztu", "Motorra mugitu"</td></tr>
<tr><td><strong>Erronboa (diamantea)</strong></td><td>Erabakia (Bai/Ez)</td><td>"Mugimendua detektatu?"</td></tr>
<tr><td><strong>Gezia</strong></td><td>Fluxu-norabidea</td><td>Urrats batetik bestera</td></tr>
<tr><td><strong>Paralelogramoa</strong></td><td>Sarrera/Irteera</td><td>"Irakurri sentsorea", "Pantailan erakutsi"</td></tr>
</tbody>
</table>

<h3>Adibidea: Mugimendu-sentsorearen logika</h3>
<div class="flow-chart">
  <div class="flow-node" style="border-radius:2rem;">HASI</div>
  <div class="flow-arrow"></div>
  <div class="flow-node">PIR sentsorea irakurri</div>
  <div class="flow-arrow"></div>
  <div class="flow-node decision">Mugimendua detektatu?</div>
  <div class="flow-branch">
    <div class="flow-branch-item">
      <div class="flow-arrow-label">BAI</div>
      <div class="flow-arrow"></div>
      <div class="flow-node action">LED piztu + Alarma aktibatu</div>
    </div>
    <div class="flow-branch-item">
      <div class="flow-arrow-label">EZ</div>
      <div class="flow-arrow"></div>
      <div class="flow-node">LED itzali</div>
    </div>
  </div>
  <div class="flow-arrow"></div>
  <div class="flow-node">2 segundo itxaron</div>
  <div class="flow-arrow"></div>
  <div class="flow-node" style="border-color:var(--color-text-muted);">Buelta hasierara ↑</div>
</div>

<h3>Zure proiekturako fluxu-diagrama</h3>
<p>Orain, zure etxe adimentsuaren funtzionalitateetako BAT hautatu eta fluxu-diagrama marraztu. Hauek izan daitezke:</p>
<ul>
  <li>Argi automatikoaren sistema (LDR + LED)</li>
  <li>Alarma-sistema (PIR + Buzzer)</li>
  <li>Ate automatikoa (Servo + botoia edo sentsorea)</li>
  <li>Tenperatura-kontrola (DHT11 + haizagailu/LED)</li>
</ul>

<div class="template-box">
<h4>Fluxu-diagrama egiteko urratsak</h4>
<ol>
<li>Aukeratu funtzionalitate bat</li>
<li>Idatzi zer sentsorek parte hartzen duen (SARRERA)</li>
<li>Idatzi zer aktibatzailek parte hartzen duen (IRTEERA)</li>
<li>Marraztu fluxu-diagrama: HASI → Sentsorea irakurri → Erabakia → Ekintza → Buklea</li>
<li>Balioztatu: jarraitu fluxu-diagrama goitik behera eta egiaztatu zentzua duela</li>
</ol>
</div>
        `,
        quiz: 1
      },
      {
        title: '3. saioa — Kodearen dokumentazioa',
        content: `
<div class="week-header"><h2>Kodearen dokumentazioa</h2><p class="week-subtitle">Bloke nagusiak komentatu eta azaldu.</p></div>

<p>Kode on batek komentarioak izan behar ditu: zer egiten duen, zergatik eta nola funtzionatzen duen. Komentarioak beste pertsona batek (edo zuk etorkizunean) kodea ulertzeko balio dute.</p>

<h3>1. Komentarioen formatua Arduino-n</h3>
<div class="code-block">
<span class="code-comment">// Lerro bakarreko komentarioa</span>

<span class="code-comment">/*
  Komentario luzea:
  lerro anitz har ditzake.
  Bloke handi bat azaltzeko erabiltzen da.
*/</span>
</div>

<h3>2. Kode ondo komentatu baten adibidea</h3>
<div class="code-block">
<span class="code-comment">// ===== ETXE ADIMENTSUA — Argi automatikoa =====</span>
<span class="code-comment">// Deskribapena: Argia iluntzen denean, LEDa automatikoki piztuko da</span>
<span class="code-comment">// Sentsorea: LDR (A0 pinean)</span>
<span class="code-comment">// Irteera: LED gorria (D3 pinean)</span>
<span class="code-comment">// Egilea: Talde izena — DBH4 — 2026</span>

<span class="code-comment">// --- ALDAGAIEN DEFINIZIOA ---</span>
<span class="code-keyword">int</span> ldrPina = A0;      <span class="code-comment">// LDR sentsorea A0 pin analogikoan</span>
<span class="code-keyword">int</span> ledPina = 3;       <span class="code-comment">// LED gorria D3 pinean</span>
<span class="code-keyword">int</span> balioa = 0;        <span class="code-comment">// Sentsoreak irakurtzen duen balioa gordetzeko</span>
<span class="code-keyword">int</span> atalasea = 400;    <span class="code-comment">// Atalase-balioa: honetatik behera = iluna</span>

<span class="code-comment">// --- HASIERAKO KONFIGURAZIOA ---</span>
<span class="code-keyword">void</span> <span class="code-string">setup</span>() {
  <span class="code-string">pinMode</span>(ledPina, OUTPUT);  <span class="code-comment">// LEDa irteera gisa konfiguratu</span>
  Serial.<span class="code-string">begin</span>(9600);         <span class="code-comment">// Serie-komunikazioa hasieratu</span>
}

<span class="code-comment">// --- BEGIZTA NAGUSIA ---</span>
<span class="code-keyword">void</span> <span class="code-string">loop</span>() {
  balioa = <span class="code-string">analogRead</span>(ldrPina);  <span class="code-comment">// LDR balioa irakurri (0-1023)</span>
  
  <span class="code-comment">// Balioa atalasearekin konparatu</span>
  <span class="code-keyword">if</span> (balioa < atalasea) {
    <span class="code-string">digitalWrite</span>(ledPina, HIGH);  <span class="code-comment">// Iluna bada → LED piztu</span>
  } <span class="code-keyword">else</span> {
    <span class="code-string">digitalWrite</span>(ledPina, LOW);   <span class="code-comment">// Argia bada → LED itzali</span>
  }
  
  <span class="code-comment">// Balioa seriean inprimatu (debugeatzerako)</span>
  Serial.<span class="code-string">print</span>(<span class="code-string">"LDR balioa: "</span>);
  Serial.<span class="code-string">println</span>(balioa);
  
  <span class="code-string">delay</span>(500);  <span class="code-comment">// 500ms itxaron hurrengo irakurketa egin aurretik</span>
}
</div>

<h3>3. Zure kodea dokumentatzeko txantiloia</h3>
<div class="template-box">
<h4>Kode-dokumentazioaren egitura</h4>
<ol>
<li><strong>Goiburua:</strong> Proiektuaren izena, deskribapena, taldea, data</li>
<li><strong>Aldagaiak:</strong> Aldagai bakoitzaren ondoan komentario bat, zer den eta zertarako</li>
<li><strong>setup():</strong> Konfigurazio bakoitza azaldu</li>
<li><strong>loop():</strong> Bloke logiko bakoitza azaldu (sarrera irakurri, erabakia hartu, irteera kontrolatu)</li>
<li><strong>Funtzio propioak:</strong> Funtzioa zer egiten duen, zer parametro jasotzen dituen eta zer itzultzen duen</li>
</ol>
</div>

<div class="info-box tip"><div class="info-box-title">Praktika</div><p>Hartu zure proiektuaren kodea eta gehitu komentarioak goiko adibidearen ereduari jarraituz. Gutxienez komentario bat egon behar da <strong>3 lerro</strong> bakoitzeko.</p></div>

<div class="deliverable-badge">Ekoizpena: Eskema teknikoa + fluxu-diagrama + kode azaldua</div>
        `,
        quiz: 2
      }
    ]
  },

  // ─────────── 3. ASTEA ───────────
  {
    id: 'aste3',
    title: '3. Astea — Ahozko aurkezpena',
    shortTitle: '3. Aurkezpena',
    desc: 'Aurkezpen teknikoa prestatu: hiztegi teknikoa, bideoa edo diapositibak.',
    deliverable: 'Aurkezpen digitala edo bideo laburra',
    sections: [
      {
        title: '1. saioa — Ahozko aurkezpenaren prestaketa',
        content: `
<div class="week-header"><h2>Ahozko aurkezpen teknikoa prestatu</h2><p class="week-subtitle">Hiztegi teknikoa, denboraren banaketa eta rolak.</p></div>

<p>Proiektu bat egitea garrantzitsua da, baina <strong>azaltzen jakitea</strong> ere bai. Ingeniaritza-munduan, aurkezpen teknikoak egunerokoak dira.</p>

<h3>1. Aurkezpenaren egitura (8-10 minutu)</h3>

<table class="data-table">
<thead><tr><th>Atala</th><th>Denbora</th><th>Nork</th><th>Edukia</th></tr></thead>
<tbody>
<tr><td><strong>Sarrera</strong></td><td>1 min</td><td><input class="template-input" style="width:80px" placeholder="Izena"></td><td>Proiektuaren izena, taldekideak aurkeztu, helburua</td></tr>
<tr><td><strong>Diseinua</strong></td><td>2 min</td><td><input class="template-input" style="width:80px" placeholder="Izena"></td><td>Etxearen planoa, eskemak, materialen aukeraketa</td></tr>
<tr><td><strong>Funtzionamendua</strong></td><td>2-3 min</td><td><input class="template-input" style="width:80px" placeholder="Izena"></td><td>Nola funtzionatzen du? Demo edo bideoa erakutsi</td></tr>
<tr><td><strong>Kodea</strong></td><td>1-2 min</td><td><input class="template-input" style="width:80px" placeholder="Izena"></td><td>Kode nagusiaren azalpena, fluxu-diagrama</td></tr>
<tr><td><strong>Ondorioak</strong></td><td>1-2 min</td><td><input class="template-input" style="width:80px" placeholder="Izena"></td><td>Arazoak, ikasitakoa, hobekuntzak</td></tr>
</tbody>
</table>

<h3>2. Hiztegi tekniko garrantzitsua</h3>
<p>Aurkezpenean hiztegi tekniko egokia erabiltzea garrantzitsua da. Hona hemen hitz eta espresio erabilgarriak:</p>

<table class="data-table">
<thead><tr><th>Kontzeptua</th><th>Definizioa laburra</th></tr></thead>
<tbody>
<tr><td><strong>Sentsorea</strong></td><td>Ingurumeneko aldaketa bat detektatzen duen gailua (argia, mugimendua, tenperatura...)</td></tr>
<tr><td><strong>Aktibatzailea</strong></td><td>Ekintza fisiko bat gauzatzen duen gailua (LED, motorra, buzzer...)</td></tr>
<tr><td><strong>Mikrokontrolagailua</strong></td><td>Programatu daitekeen txip txiki bat (Arduino)</td></tr>
<tr><td><strong>Pin digitala</strong></td><td>HIGH (5V) edo LOW (0V) balioa bakarrik har dezakeen konexio-puntua</td></tr>
<tr><td><strong>Pin analogikoa</strong></td><td>0-1023 arteko balioak irakur ditzakeen konexio-puntua</td></tr>
<tr><td><strong>PWM</strong></td><td>Pulse Width Modulation — seinale analogiko bat simulatzeko teknika</td></tr>
<tr><td><strong>Domotika</strong></td><td>Etxebizitzetako automatizazio-sistema</td></tr>
<tr><td><strong>Prototipoa</strong></td><td>Produktu baten lehen bertsio funtzionala, probak egiteko</td></tr>
<tr><td><strong>Debugeatu</strong></td><td>Kodean akatsak aurkitu eta zuzendu</td></tr>
<tr><td><strong>Begizta (loop)</strong></td><td>Kodea behin eta berriro exekutatzen den atala</td></tr>
</tbody>
</table>

<h3>3. Aurkezpen onerako gomendioak</h3>
<div class="info-box tip"><div class="info-box-title">Gomendio praktikoak</div>
<ul>
<li><strong>Ez irakurri:</strong> Diapositibak gida gisa erabili, ez testu osoak jarri</li>
<li><strong>Begiratu entzuleei:</strong> Ez begiratu pantailari etengabe</li>
<li><strong>Erabili adibideak:</strong> "Adibidez, gure etxean PIR sentsoreak mugimendua detektatzen duenean..."</li>
<li><strong>Erakutsi proiektua:</strong> Demo zuzenean edo bideo bat erakutsi</li>
<li><strong>Denbora kontrolatu:</strong> Entseguak egin kronometroarekin</li>
</ul>
</div>
        `
      },
      {
        title: '2. saioa — Bideoa edo diapositibak',
        content: `
<div class="week-header"><h2>Bideo laburra edo diapositibak sortu</h2><p class="week-subtitle">Zure proiektua modu profesionalean aurkezteko materiala.</p></div>

<h3>A aukera: Diapositibak (Google Slides / Canva)</h3>

<div class="template-box">
<h4>Diapositiben egitura gomendatua (6-8 diapositiba)</h4>
<ol>
<li><strong>Portada:</strong> Proiektuaren izena, taldea, irudia</li>
<li><strong>Helburua:</strong> Zer lortu nahi dugu? Zertarako balio du?</li>
<li><strong>Materiala eta eskemak:</strong> Osagaien argazkia + zirkuitu-eskema</li>
<li><strong>Planoa:</strong> Etxearen banaketa-planoa sentsoreekin</li>
<li><strong>Funtzionamendua:</strong> Fluxu-diagrama + azalpena</li>
<li><strong>Kodea:</strong> Kode-zatirik garrantzitsuena (irudi gisa)</li>
<li><strong>Demo:</strong> Argazkia edo bideo laburra txertatuta</li>
<li><strong>Ondorioak:</strong> Zer ikasi dugu? Zer hobetuko genuke?</li>
</ol>
</div>

<div class="info-box warning"><div class="info-box-title">Diapositiba diseinurako arauak</div>
<ul>
<li>Gutxienez letra-tamaina: 24pt (gorputzean), 32pt (izenburuak)</li>
<li>Gehienez 6 lerro testu diapositiba bakoitzeko</li>
<li>Irudi bat gutxienez diapositiba bakoitzean</li>
<li>Kolore-paleta koherentea erabili</li>
<li>Ez jarri esaldi luzeak — hitz gakoak bakarrik</li>
</ul>
</div>

<h3>B aukera: Bideo laburra (2-3 minutu)</h3>

<div class="template-box">
<h4>Bideo-gidoia</h4>
<ol>
<li><strong>Sarrera (15s):</strong> "Kaixo! Gure proiektua etxe adimentsu bat da..." — Erakutsi maketa</li>
<li><strong>Zer egiten du (30s):</strong> Funtzionalitate nagusiak azaldu</li>
<li><strong>Demo (60s):</strong> Proiektua martxan erakutsi — sentsore bakoitza aktibatu eta zer gertatzen den erakutsi</li>
<li><strong>Nola funtzionatzen du (30s):</strong> Arduino eta kodearen azalpena laburra</li>
<li><strong>Amaiera (15s):</strong> Zer ikasi dugun eta hobekuntzak</li>
</ol>
</div>

<div class="info-box"><div class="info-box-title">Bideoa grabatzeko gomendioak</div>
<ul>
<li>Mugikorrarekin horizontal grabatu (ez bertikal)</li>
<li>Leku isil batean grabatu</li>
<li>Argi naturala erabili</li>
<li>Kamera egonkor mantendu (mahai baten gainean jarri)</li>
<li>Aurretik gidoia entsaiatu</li>
</ul>
</div>
        `
      },
      {
        title: '3. saioa — Entseguak eta hobekuntza',
        content: `
<div class="week-header"><h2>Talde-entseguak</h2><p class="week-subtitle">Ahozko azalpenen hobekuntza eta azken prestaketa.</p></div>

<p>Gaur aurkezpenaren azken entsegua egingo dugu. Talde bakoitzak aurkezpena egingo du eta gainerako taldeek feedback-a emango dute.</p>

<h3>Entsegu-protokoloa</h3>
<ol class="steps-list">
<li><strong>Prestatu (5 min):</strong> Diapositibak/bideoa ireki, taldekideak kokatu, kronometroa martxan jarri</li>
<li><strong>Aurkeztu (8-10 min):</strong> Aurkezpena egin denbora errespetatuz</li>
<li><strong>Feedback-a (3 min):</strong> Gainerako taldekideek eta irakasleak feedback-a eman</li>
<li><strong>Hobetu (10 min):</strong> Jasotako iritzien arabera aldaketak egin</li>
</ol>

<h3>Feedback-txantiloia (beste talde batentzat)</h3>
<div class="template-box">
<h4>Ebaluazio laguntzailea</h4>
<table class="data-table">
<thead><tr><th>Irizpidea</th><th>Bai / Erdi / Ez</th><th>Oharrak</th></tr></thead>
<tbody>
<tr><td>Hiztegi teknikoa erabiltzen dute?</td><td><input class="template-input" style="width:80px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td>Denbora errespetatzen dute?</td><td><input class="template-input" style="width:80px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td>Proiektua argi azaltzen dute?</td><td><input class="template-input" style="width:80px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td>Taldekide guztiek parte hartzen dute?</td><td><input class="template-input" style="width:80px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td>Materiala (diapositibak/bideoa) argia da?</td><td><input class="template-input" style="width:80px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
</tbody>
</table>
<p class="mt-2"><strong>Zer hobetu dezakete?</strong></p>
<textarea class="template-input" placeholder="Idatzi zure gomendioa hemen..."></textarea>
</div>

<div class="deliverable-badge">Ekoizpena: Aurkezpen digitala edo bideo laburra</div>

<div class="info-box tip"><div class="info-box-title">Aurkezpenaren errubrika</div>
<table class="rubric-table">
<thead><tr><th>Irizpidea</th><th>Bikain</th><th>Ongi</th><th>Hobetu behar</th></tr></thead>
<tbody>
<tr><td>Edukia</td><td>Kontzeptu guztiak zuzen azaldu</td><td>Gehienak zuzen</td><td>Akats nabarmenak</td></tr>
<tr><td>Hiztegi teknikoa</td><td>Egokia eta naturala</td><td>Batzuetan erabiltzen</td><td>Ez du ia erabiltzen</td></tr>
<tr><td>Komunikazioa</td><td>Gardena, entzuleei begira</td><td>Normalean ondo</td><td>Irakurrita, ez da entzuten</td></tr>
<tr><td>Materiala</td><td>Profesionala eta argia</td><td>Nahikoa</td><td>Desantolatua</td></tr>
<tr><td>Denbora</td><td>Ezarritako tartean</td><td>Pixka bat luzatu/laburtu</td><td>Oso gaizki neurtua</td></tr>
</tbody>
</table>
</div>
        `,
        quiz: 3
      }
    ]
  },

  // ─────────── 4. ASTEA ───────────
  {
    id: 'aste4',
    title: '4. Astea — Zibersegurtasuna',
    shortTitle: '4. Zibersegurtasuna',
    desc: 'Etxe adimentsu baten segurtasun-arriskuak eta babes-neurriak.',
    deliverable: 'Domotika-segurtasun gida laburra',
    sections: [
      {
        title: '1. saioa — Zibersegurtasun sarrera',
        content: `
<div class="week-header"><h2>Zibersegurtasuna eta etxe adimentsuak</h2><p class="week-subtitle">Zer arrisku izan ditzake zure etxe adimentsuak?</p></div>

<p>Etxe adimentsu bat Internetera konektatuta dagoenean (IoT - Internet of Things), segurtasun-arrisku berriak agertzen dira. Hacker batek zure kamera, termostatoa edo sarraila digitala kontrola lezake!</p>

<h3>1. IoT gailuen arriskuak</h3>

<table class="data-table">
<thead><tr><th>Arrisku mota</th><th>Adibidea</th><th>Ondorio posiblea</th></tr></thead>
<tbody>
<tr><td><strong>Pasahitz ahulak</strong></td><td>Routerrak "admin/admin" pasahitzarekin</td><td>Edozeinek sar daiteke zure sarera</td></tr>
<tr><td><strong>Software zaharkitua</strong></td><td>Kamera batek eguneraketak ez jasotzea</td><td>Ezagutako ahultasunak ustiatu daitezke</td></tr>
<tr><td><strong>Enkriptatze falta</strong></td><td>Datuak testu arruntean bidaltzea</td><td>Norbaitek zure datuak irakur ditzake</td></tr>
<tr><td><strong>Sare ez segurua</strong></td><td>WiFi irekia erabiltzea</td><td>Man-in-the-middle erasoak</td></tr>
<tr><td><strong>Pribatutasun-galera</strong></td><td>Kamerak eta mikrofonoak etengabe grabatzea</td><td>Datu pertsonalak filtratzea</td></tr>
</tbody>
</table>

<h3>2. Eraso mota nagusiak</h3>
<div class="accordion-item">
<button class="accordion-header">Phishing (arrantza)</button>
<div class="accordion-body">
<p><strong>Zer da?</strong> Mezu faltsu bat bidaltzea (email, SMS) biktima baten datuak lapurtzeko. Normalean, banku edo enpresa ezagun baten itxura duen mezua izaten da.</p>
<p><strong>Nola babestu?</strong> Ez klikatu mezu susmagarrietan, egiaztatu igorlearen helbidea, ez eman datu pertsonalik emailez.</p>
</div>
</div>
<div class="accordion-item">
<button class="accordion-header">Ransomware (erreskate-softwarea)</button>
<div class="accordion-body">
<p><strong>Zer da?</strong> Malware mota bat zure fitxategiak enkriptatzen dituena eta erreskatea eskatzen duena. Ordaindu arte, zure datuetara ezin zara sartu.</p>
<p><strong>Nola babestu?</strong> Babeskopiak egin, softwarea eguneratuta mantendu, ez deskargatu fitxategi susmagarriak.</p>
</div>
</div>
<div class="accordion-item">
<button class="accordion-header">DDoS erasoa</button>
<div class="accordion-body">
<p><strong>Zer da?</strong> Zerbitzari bat milaka eskaerarekin saturatzea, funtzionatzeko gai ez den arte. IoT gailu askok (kamerak, termostatoak) botnet batean parte har dezakete.</p>
<p><strong>Nola babestu?</strong> IoT gailuen pasahitzak aldatu, sare bereiztuak erabili.</p>
</div>
</div>
<div class="accordion-item">
<button class="accordion-header">Man-in-the-middle</button>
<div class="accordion-body">
<p><strong>Zer da?</strong> Erasotzaileak bi aldeen arteko komunikazioa atzemantzea eta aldatzea. Adibidez, WiFi ireki batean zure pasahitzak irakurtzea.</p>
<p><strong>Nola babestu?</strong> HTTPS webguneak erabili, VPN erabiltzea sare publikoetan, WiFi irekiak saihestu.</p>
</div>
</div>
        `,
        quiz: 4
      },
      {
        title: '2. saioa — Segurtasun-neurriak',
        content: `
<div class="week-header"><h2>Pasahitz sendoak, 2FA eta babes-neurriak</h2><p class="week-subtitle">Zure gailuak eta kontuak babesteko oinarrizko neurriak.</p></div>

<h3>1. Pasahitz sendoak</h3>
<p>Pasahitz sendo batek honako ezaugarriak izan behar ditu:</p>

<table class="data-table">
<thead><tr><th>Ezaugarria</th><th>Gutxienekoa</th><th>Gomendatua</th></tr></thead>
<tbody>
<tr><td>Luzera</td><td>8 karaktere</td><td>12+ karaktere</td></tr>
<tr><td>Letra larriak</td><td>Gutxienez 1</td><td>Nahastu</td></tr>
<tr><td>Letra xeheak</td><td>Gutxienez 1</td><td>Nahastu</td></tr>
<tr><td>Zenbakiak</td><td>Gutxienez 1</td><td>Nahastu</td></tr>
<tr><td>Ikur bereziak</td><td>Gutxienez 1 (!@#$%)</td><td>2+</td></tr>
</tbody>
</table>

<div class="info-box danger"><div class="info-box-title">Pasahitz txarren adibideak</div>
<p>123456, password, qwerty, zure izena+jaiotze-urtea, abcdef — hauek dira <strong>munduan gehien erabiltzen diren pasahitzak</strong> eta segundotan apurtzen dira.</p>
</div>

<div class="info-box tip"><div class="info-box-title">Pasahitz sendoen teknika: esaldi-metodo</div>
<p>Hartu esaldi bat gogoan eta erabili lehen letrak + ikurrak. Adibidez:</p>
<p>"Nire amak 3 katu ditu eta oso politak dira!" → <strong>Na3kd&opd!</strong></p>
<p>Hau askoz seguruagoa da eta gogoratzeko errazagoa!</p>
</div>

<h3>2. Autentifikazio bikoitza (2FA)</h3>
<p>2FA-k bigarren egiaztapen-urrats bat gehitzen du. Pasahitza ezagutzen bada ere, bigarren faktorea beharrezkoa da sartzeko:</p>

<table class="data-table">
<thead><tr><th>Faktorea</th><th>Mota</th><th>Adibidea</th></tr></thead>
<tbody>
<tr><td>1. faktorea</td><td>Zerbait dakizuna</td><td>Pasahitza</td></tr>
<tr><td>2. faktorea</td><td>Zerbait duzuna</td><td>Mugikorreko kodea, USB gakoa</td></tr>
<tr><td>3. faktorea (aurreratua)</td><td>Zerbait zarena</td><td>Hatz-marka, aurpegia</td></tr>
</tbody>
</table>

<h3>3. Beste segurtasun-neurri garrantzitsuak</h3>

<div class="accordion-item">
<button class="accordion-header">Eguneraketak</button>
<div class="accordion-body"><p>Sistema eragilea, antibirusa eta aplikazioak beti eguneratuta mantendu. Eguneraketak segurtasun-zuloak konpontzen dituzte. IoT gailuetan, firmwarea ere eguneratu behar da.</p></div>
</div>
<div class="accordion-item">
<button class="accordion-header">Antibirusa eta Firewall</button>
<div class="accordion-body"><p>Antibirusak malwarea detektatzen eta kentzen du. Firewallak sarrerako eta irteerako sare-trafikoa kontrolatzen du. Biak aktibatuta eduki beti.</p></div>
</div>
<div class="accordion-item">
<button class="accordion-header">Babeskopiak (Backups)</button>
<div class="accordion-body"><p>Fitxategi garrantzitsuen kopiak egin erregulartasunez. Hiru lekutan gorde: ordenagailuan, kanpo-diskoan eta hodeian. Hau "3-2-1 araua" bezala ezagutzen da: 3 kopia, 2 euskarri ezberdin, 1 kanpoan.</p></div>
</div>
<div class="accordion-item">
<button class="accordion-header">Sare segurua</button>
<div class="accordion-body"><p>WiFi-a WPA3 edo WPA2 enkriptazioarekin konfiguratu. Routerraren pasahitz lehenetsia aldatu. IoT gailuak sare independente batean jarri (VLAN). WiFi ireki publikoak saihestu.</p></div>
</div>
        `,
        quiz: 5
      },
      {
        title: '3. saioa — Segurtasun-gida praktikoa',
        content: `
<div class="week-header"><h2>Praktika: segurtasun-gida sortu</h2><p class="week-subtitle">"Seguru / ez seguru" egoeren analisia eta etxe adimentsurako gida.</p></div>

<h3>1. Ariketa: Seguru ala ez seguru?</h3>
<p>Aztertu egoera hauek eta erabaki zein den segurua eta zein ez:</p>

<div id="securityExercise"></div>

<h3>2. Zure domotika-segurtasun gida</h3>
<p>Talde bakoitzak gida labur bat sortu behar du bere etxe adimentsurako. Gidak honako atalak izango ditu:</p>

<div class="template-box">
<h4>Domotika-segurtasun gida — Txantiloia</h4>
<ol>
<li><strong>Sarrera:</strong> Zergatik da garrantzitsua IoT segurtasuna?
  <textarea class="template-input" placeholder="Azaldu zure hitzetan..."></textarea>
</li>
<li><strong>Gure proiektuaren arriskuak:</strong> Zer sentsore/gailu ditugu eta zer arrisku dute?
  <textarea class="template-input" placeholder="Adib.: Kamerak pribatutasun-arriskua du, WiFi konexioa erasogarria da..."></textarea>
</li>
<li><strong>Pasahitz-politika:</strong> Nola kudeatuko ditugu pasahitzak?
  <textarea class="template-input" placeholder="Adib.: 12 karaktere gutxienez, 2FA aktibatuta..."></textarea>
</li>
<li><strong>Sare-konfigurazioa:</strong> Nola konfiguratuko dugu sarea?
  <textarea class="template-input" placeholder="Adib.: WPA2 enkriptazioa, pasahitz aldatu, IoT sare independentea..."></textarea>
</li>
<li><strong>Eguneratze-plana:</strong> Noiz eguneratuko ditugu gailuak?
  <textarea class="template-input" placeholder="Adib.: Hilean behin firmware eguneraketak, automatikoak aktibatu..."></textarea>
</li>
<li><strong>Babeskopia-plana:</strong> Nola egingo ditugu babeskopiak?
  <textarea class="template-input" placeholder="Adib.: Astean behin hodeian, hilean behin kanpo-diskoan..."></textarea>
</li>
<li><strong>Familiarentzako gomendioak:</strong> 5 gomendio sinple
  <textarea class="template-input" placeholder="1. Ez erabili WiFi irekiak, 2. Eguneratu gailuak..."></textarea>
</li>
</ol>
</div>

<div class="deliverable-badge">Ekoizpena: Domotika-segurtasun gida laburra</div>
        `,
        quiz: 6
      }
    ]
  },

  // ─────────── 5. ASTEA ───────────
  {
    id: 'aste5',
    title: '5. Astea — Aztarna digitala eta pribatutasuna',
    shortTitle: '5. Pribatutasuna',
    desc: 'Datu pertsonalak, hodeiko antolaketa eta pribatutasun-protokoloa.',
    deliverable: 'Babeskopia + pribatutasun protokoloa',
    sections: [
      {
        title: '1. saioa — Aztarna digitala',
        content: `
<div class="week-header"><h2>Aztarna digitala eta datu pertsonalak</h2><p class="week-subtitle">Zer datu sortzen ditu etxe adimentsu batek?</p></div>

<p>Interneten erabiltzen dugun guztiarekin "aztarna digital" bat uzten dugu: gure bilaketak, kokapena, gustuak, ohiturak... Etxe adimentsu batek are datu gehiago sortzen ditu.</p>

<h3>1. Zer da aztarna digitala?</h3>
<p>Aztarna digitala bi motatakoa izan daiteke:</p>

<table class="data-table">
<thead><tr><th>Mota</th><th>Definizioa</th><th>Adibideak</th></tr></thead>
<tbody>
<tr><td><strong>Aztarna aktiboa</strong></td><td>Jakinaren gainean uzten ditugun datuak</td><td>Sare sozialetako argitalpenak, emailak, erregistroak</td></tr>
<tr><td><strong>Aztarna pasiboa</strong></td><td>Jakin gabe sortzen diren datuak</td><td>Kokapena, cookie-ak, nabigazio-historia, IoT sentsore-datuak</td></tr>
</tbody>
</table>

<h3>2. Etxe adimentsu batek sortzen dituen datuak</h3>

<table class="data-table">
<thead><tr><th>Gailua/Sentsorea</th><th>Datu mota</th><th>Arrisku potentziala</th></tr></thead>
<tbody>
<tr><td>Mugimendu-sentsorea</td><td>Noiz zaude etxean/kanpoan</td><td>Lapurrek zure ordutegiak jakin ditzakete</td></tr>
<tr><td>Kamera</td><td>Irudi/bideo pertsonalak</td><td>Pribatutasun-galera larria</td></tr>
<tr><td>Termostatoa</td><td>Tenperatura-lehentasunak, ordutegiak</td><td>Zure ohiturak ezagutzea</td></tr>
<tr><td>Ahots-laguntzailea</td><td>Grabazio-audioak</td><td>Elkarrizketa pribatuak entzun daitezke</td></tr>
<tr><td>Sarrailak</td><td>Sarrera/irteera erregistroak</td><td>Nork eta noiz sartzen den jakitea</td></tr>
<tr><td>Kontsumo-neurtzaileak</td><td>Energia-kontsumoa</td><td>Zure eguneroko jarduera-patroia</td></tr>
</tbody>
</table>

<h3>3. Datu pertsonalen babesa: GDPR / DBLO</h3>
<p>Europan, <strong>Datuak Babesteko Lege Orokorra (DBLO/GDPR)</strong> indarrean dago. Lege honek honako eskubideak ematen dizkizu:</p>
<ul>
<li><strong>Jakinaren gainean egoteko eskubidea:</strong> Zer datu jasotzen diren jakitea</li>
<li><strong>Sarbide-eskubidea:</strong> Zure datuak kontsultatzea</li>
<li><strong>Zuzentzeko eskubidea:</strong> Datu okerrak zuzentzea</li>
<li><strong>Ezabatzeko eskubidea:</strong> Zure datuak ezabatzeko eskatzea ("ahaztua izateko eskubidea")</li>
<li><strong>Eramangarritasun-eskubidea:</strong> Zure datuak beste zerbitzu batera eramatea</li>
</ul>

<div class="info-box warning"><div class="info-box-title">Kontuz!</div><p>Adingabeek (18 urte baino gutxiago) babes berezia dute datuen babesari dagokionez. Zure gurasoen baimena behar da zure datuak tratatzeko.</p></div>
        `,
        quiz: 7
      },
      {
        title: '2. saioa — Hodeiko antolaketa eta babeskopiak',
        content: `
<div class="week-header"><h2>Fitxategien antolaketa eta babeskopiak</h2><p class="week-subtitle">Hodeiko karpeten antolaketa eta proiektuaren babeskopia egokia.</p></div>

<h3>1. Karpeta-egitura gomendatua</h3>
<p>Proiektu tekniko bat ondo antolatuta egon behar da. Hona hemen karpeta-egitura profesional bat:</p>

<div class="code-block">
<span class="code-string">📁 ETXE_ADIMENTSUA_DBH4/</span>
├── <span class="code-string">📁 01_Memoria/</span>
│   ├── Memoria_Teknikoa.docx
│   ├── Portada.docx
│   └── Aurkibidea.docx
├── <span class="code-string">📁 02_Eskemak/</span>
│   ├── Zirkuitu_eskema.png
│   ├── Etxe_planoa.png
│   └── Konexio_taula.xlsx
├── <span class="code-string">📁 03_Kodea/</span>
│   ├── etxe_adimentsua.ino
│   └── liburutegiak/
├── <span class="code-string">📁 04_Aurkezpena/</span>
│   ├── Diapositibak.pptx
│   └── Bideoa.mp4
├── <span class="code-string">📁 05_Argazkiak/</span>
│   ├── muntaketa_01.jpg
│   ├── muntaketa_02.jpg
│   └── demo_bideoa.mp4
├── <span class="code-string">📁 06_Segurtasuna/</span>
│   ├── Segurtasun_gida.docx
│   └── Pribatutasun_protokoloa.docx
└── <span class="code-keyword">README.txt</span> <span class="code-comment">(proiektuaren deskribapen laburra)</span>
</div>

<h3>2. Babeskopia-estrategia (3-2-1 araua)</h3>

<table class="data-table">
<thead><tr><th>Kopiak</th><th>Non</th><th>Noiz</th></tr></thead>
<tbody>
<tr><td>1. kopia</td><td>Zure ordenagailuan (jatorrizkoa)</td><td>Egunero lan egiten duzunean</td></tr>
<tr><td>2. kopia</td><td>Hodeian (Google Drive, OneDrive)</td><td>Saioa amaitzen duzunean</td></tr>
<tr><td>3. kopia</td><td>USB/kanpo-diskoan</td><td>Astean behin gutxienez</td></tr>
</tbody>
</table>

<h3>3. Praktika: babeskopia egin</h3>
<div class="template-box">
<h4>Babeskopia-eginkizunak</h4>
<ul class="checklist" id="backupChecklist">
<li><input type="checkbox"> Karpeta-egitura sortu goiko ereduaren arabera</li>
<li><input type="checkbox"> Fitxategi guztiak karpeta egokian kokatu</li>
<li><input type="checkbox"> Google Drive-ra igo (edo ikastetxearen hodeian)</li>
<li><input type="checkbox"> Taldekide guztiekin partekatu (editatzeko baimena)</li>
<li><input type="checkbox"> USB batean kopia bat egin</li>
<li><input type="checkbox"> README.txt fitxategia sortu proiektuaren laburpenarekin</li>
</ul>
</div>
        `
      },
      {
        title: '3. saioa — Pribatutasun protokoloa',
        content: `
<div class="week-header"><h2>Pribatutasun-protokoloa</h2><p class="week-subtitle">Zure proiekturako datu-kudeaketa protokoloa.</p></div>

<p>Talde bakoitzak bere etxe adimentsurako pribatutasun- eta datu-kudeaketa protokolo bat idatzi behar du. Pentsa ezazu: zure etxe adimentsua benetan instalatuko balitz, nola kudeatuko zenituzke erabiltzaileen datuak?</p>

<h3>Pribatutasun-protokoloa — Txantiloia</h3>

<div class="template-box">
<h4>Pribatutasun eta datu-kudeaketa protokoloa</h4>

<p><strong>1. Proiektuaren identifikazioa</strong></p>
<p>Proiektua: <input class="template-input" style="width:60%" placeholder="Etxe adimentsuaren izena"><br>
Taldea: <input class="template-input" style="width:60%" placeholder="Taldekideen izenak"><br>
Data: <input class="template-input" style="width:30%" placeholder="Data"></p>

<p><strong>2. Jasotzen diren datuak</strong></p>
<textarea class="template-input" placeholder="Zerrendatu zure proiektuak jasotzen/sortzen dituen datu guztiak. Adib.: mugimendu-datuak, tenperatura, argi-mailak, grabazio-orduak..."></textarea>

<p><strong>3. Datuen erabilera</strong></p>
<textarea class="template-input" placeholder="Zertarako erabiltzen dira datu horiek? Adib.: Argiak automatikoki pizteko, segurtasun-alarma aktibatzeko..."></textarea>

<p><strong>4. Datuen biltegiratze</strong></p>
<textarea class="template-input" placeholder="Non gordetzen dira datuak? Zenbat denboraz? Nork du sarbidea? Adib.: Arduino-k lokalean gordetzen ditu, ez dira Internetera bidaltzen..."></textarea>

<p><strong>5. Partekatzea</strong></p>
<textarea class="template-input" placeholder="Datuak hirugarrenekin partekatzen dira? Noiz eta zergatik? Adib.: Alarma saltzeko enpresarekin soilik..."></textarea>

<p><strong>6. Erabiltzaileen eskubideak</strong></p>
<textarea class="template-input" placeholder="Zer eskubide dute etxeko kideek? Nola egikaritu ditzakete? Adib.: Kamerak itzali daitezke, datuak eskuz ezaba daitezke..."></textarea>

<p><strong>7. Segurtasun-neurriak</strong></p>
<textarea class="template-input" placeholder="Zer neurri hartu dira datuak babesteko? Adib.: Enkriptatzea, pasahitz sendoak, sare independentea..."></textarea>
</div>

<div class="deliverable-badge">Ekoizpena: Babeskopia + pribatutasun protokoloa</div>
        `,
        quiz: 8
      }
    ]
  },

  // ─────────── 6. ASTEA ───────────
  {
    id: 'aste6',
    title: '6. Astea — Pneumatika',
    shortTitle: '6. Pneumatika',
    desc: 'Pneumatikaren oinarriak: osagaiak, sinbologia eta FluidSIM.',
    deliverable: 'FluidSIM simulazioa',
    sections: [
      {
        title: '1. saioa — Pneumatikaren oinarriak',
        content: `
<div class="week-header"><h2>Pneumatikaren oinarriak</h2><p class="week-subtitle">Osagaiak, sinbologia eta funtzionamendu-oinarriak.</p></div>

<p><strong>Pneumatika</strong> aire konprimatua erabiliz indar eta mugimendu mekanikoak sortzeko teknologia da. Fabriketan, garajeetan, ospitaleetan eta hainbat industriatan erabiltzen da.</p>

<h3>1. Zer da pneumatika?</h3>
<p>Pneumatikak aire konprimatua erabiltzen du (normalean 6-8 bar presiopean) gailuak mugitzeko. Sistema pneumatiko baten funtzionamendu-printzipioa sinplea da:</p>
<ol>
<li><strong>Konpresorea</strong> aireak konprimatzen ditu</li>
<li>Aire konprimatua <strong>hodietan</strong> zehar garraiatzen da</li>
<li><strong>Balbulak</strong> airearen pasabidea kontrolatzen dute</li>
<li><strong>Zilindroek</strong> airearen presioa mugimenduan bihurtzen dute</li>
</ol>

<h3>2. Pneumatikaren abantailak</h3>
<table class="data-table">
<thead><tr><th>Abantaila</th><th>Azalpena</th></tr></thead>
<tbody>
<tr><td>Garbia</td><td>Airea erabiltzen du, ez olioak → ingurumena ez du kutsatzen</td></tr>
<tr><td>Segurua</td><td>Airea ez da sugarria, ez da elektrikoa → lehertzeko arrisku gutxi</td></tr>
<tr><td>Azkarra</td><td>Zilindroek mugimendu azkarrak egin ditzakete</td></tr>
<tr><td>Sinplea</td><td>Osagaiak sinpleak eta merkeak dira</td></tr>
<tr><td>Fidagarria</td><td>Ingurumen gogorretan funtziona dezake (tenperatura altuak, hautsa...)</td></tr>
</tbody>
</table>

<h3>3. Osagai nagusiak</h3>

<table class="data-table">
<thead><tr><th>Osagaia</th><th>Funtzioa</th><th>Sinbologia</th></tr></thead>
<tbody>
<tr><td><strong>Konpresorea</strong></td><td>Airea konprimatzea eta presioan gordetzea</td><td>Triangelu bat geziarekin</td></tr>
<tr><td><strong>Biltegia (depositu)</strong></td><td>Aire konprimatua gordetzea</td><td>Laukizuzena</td></tr>
<tr><td><strong>FRL (Filtro-Erregulatzaile-Lubrifikatzailea)</strong></td><td>Airea garbitu, presioa erregulatu eta koipeztatu</td><td>3 lauki segidan</td></tr>
<tr><td><strong>Balbula banaitzailea</strong></td><td>Airearen norabidea kontrolatu</td><td>Lauki bat barruko geziekin</td></tr>
<tr><td><strong>Zilindro sinplea (efektu bakarreko)</strong></td><td>Norabide bakarrean mugitu + malgukiz itzuli</td><td>Laukizuzena pistoi batekin</td></tr>
<tr><td><strong>Zilindro bikoitza (efektu bikoitzeko)</strong></td><td>Bi norabideetan aire bidez mugitu</td><td>Laukizuzena pistoi batekin bi aldeetako konexioekin</td></tr>
<tr><td><strong>Hodiak</strong></td><td>Airea garraiatzeko</td><td>Lerroak</td></tr>
</tbody>
</table>

<h3>4. Balbula banaitzaileen nomenklatura</h3>
<p>Balbulak bi zenbakiz izendatzen dira: <strong>bideak/posizioak</strong>.</p>
<table class="data-table">
<thead><tr><th>Balbula</th><th>Bideak</th><th>Posizioak</th><th>Erabilera</th></tr></thead>
<tbody>
<tr><td><strong>3/2</strong></td><td>3 bide</td><td>2 posizio</td><td>Zilindro sinplea kontrolatzeko</td></tr>
<tr><td><strong>5/2</strong></td><td>5 bide</td><td>2 posizio</td><td>Zilindro bikoitza kontrolatzeko</td></tr>
<tr><td><strong>5/3</strong></td><td>5 bide</td><td>3 posizio</td><td>Zilindro bikoitza posizio artean gelditzeko</td></tr>
</tbody>
</table>

<div class="info-box"><div class="info-box-title">Sinbologia-gakoa</div>
<p>Balbula banaitzaile baten ikurrean, lauki bakoitza posizio bat da. Barruko geziek airearen ibilbidea erakusten dute posizio horretan. T ikurrak blokeo-puntua adierazten du.</p>
</div>
        `,
        quiz: 9
      },
      {
        title: '2. saioa — FluidSIM lehen zirkuituak',
        content: `
<div class="week-header"><h2>FluidSIM-en lehen zirkuituak</h2><p class="week-subtitle">Zilindro sinpleak, balbulak eta sekuentzia errazak.</p></div>

<p><strong>FluidSIM</strong> pneumatika eta hidraulika zirkuituak diseinu eta simulatzeko softwarea da. Zirkuituak marrazteko eta haien funtzionamendua ikusteko aukera ematen du.</p>

<h3>1. FluidSIM-en oinarrizko urratsak</h3>
<ol class="steps-list">
<li><strong>Programa ireki</strong> eta zirkuitu berri bat sortu (File → New)</li>
<li><strong>Liburutegitik</strong> osagaiak arrastatu: lehenik konpresorea eta FRL unitatea</li>
<li><strong>Balbula</strong> gehitu: 3/2 balbula zilindro sinplerako, 5/2 balbula zilindro bikoitzerako</li>
<li><strong>Zilindroa</strong> gehitu: efektu bakarreko edo efektu bikoitzeko</li>
<li><strong>Hodiekin</strong> konektatu osagaiak</li>
<li><strong>Simulatu:</strong> Play botoia sakatu eta funtzionamendua ikusi</li>
</ol>

<h3>2. Zirkuitu 1: Zilindro sinplea botoi batekin</h3>
<p>Zirkuitu honek zilindro sinple bat kontrolatzen du 3/2 balbula batekin. Botoia sakatzen duzunean, zilindroa irteten da. Askatzean, malgukiz itzultzen da.</p>

<div class="diagram-box">
<h4>Zirkuituaren deskribapena</h4>
<p>Konpresorea → FRL → 3/2 balbula (malguki itzulera) → Zilindro sinplea</p>
<p><strong>Funtzionamendua:</strong></p>
<ul style="text-align:left; max-width:500px; margin:0 auto;">
<li>Posizioa 1 (normala): Airea blokeatu → Zilindroa sartu (malgukiz)</li>
<li>Posizioa 2 (sakatuta): Airea zilindrorantz → Zilindroa irten</li>
</ul>
</div>

<h3>3. Zirkuitu 2: Zilindro bikoitza 5/2 balbularekin</h3>
<p>Zirkuitu honek zilindro bikoitz bat kontrolatzen du. Bi botoi daude: bat irteteko eta bestea sartzeko.</p>

<div class="diagram-box">
<h4>Zirkuituaren deskribapena</h4>
<p>Konpresorea → FRL → 5/2 balbula (bi aktibazioekin) → Zilindro bikoitza</p>
<p><strong>Funtzionamendua:</strong></p>
<ul style="text-align:left; max-width:500px; margin:0 auto;">
<li>Ezkerreko botoia: Airea zilindrora IRTETEKO aldean → Zilindroa irteten da</li>
<li>Eskuineko botoia: Airea zilindrora SARTZEKO aldean → Zilindroa sartzen da</li>
</ul>
</div>

<div class="info-box tip"><div class="info-box-title">Praktika</div><p>Sortu bi zirkuitu hauek FluidSIM-en eta simulatu. Gorde fitxategiak <strong>zirkuitu1_taldea.ct</strong> eta <strong>zirkuitu2_taldea.ct</strong> izenarekin.</p></div>
        `
      },
      {
        title: '3. saioa — Ate automatikoaren simulazioa',
        content: `
<div class="week-header"><h2>Aplikazio praktikoa</h2><p class="week-subtitle">Ate automatiko edo garaje-sistema baten simulazioa.</p></div>

<p>Orain, ikasitako kontzeptuak aplikazio erreal batean erabiliko ditugu: ate automatiko bat edo garaje-sistema bat diseinatzea FluidSIM-en.</p>

<h3>Proiektua: Garaje-ate automatikoa</h3>

<div class="info-box"><div class="info-box-title">Eskakizunak</div>
<ul>
<li>Zilindro bikoitz batek atea mugitzen du (ireki/itxi)</li>
<li>Bi botoi: bat irekitzeko eta bestea ixteko</li>
<li>Abiadura kontrolatu behar da (regulatzaile batekin) — atea ez da gogor itxi behar!</li>
<li>Segurtasun-balbula bat gehitu (presio-mugatzailea)</li>
</ul>
</div>

<h3>Diseinurako urratsak</h3>
<ol class="steps-list">
<li><strong>Eskema marraztu</strong> paperean lehenik: osagaiak eta konexioak</li>
<li><strong>FluidSIM ireki</strong> eta osagaiak jarri:
  <ul>
    <li>Konpresorea + FRL</li>
    <li>5/2 balbula banaitzailea</li>
    <li>Zilindro bikoitza</li>
    <li>2 botoi (irekitzeko / ixteko)</li>
    <li>Abiadura-erregulatzaileak (bat norabide bakoitzean)</li>
  </ul>
</li>
<li><strong>Konektatu</strong> hodiekin</li>
<li><strong>Simulatu</strong> eta egiaztatu ondo funtzionatzen duela</li>
<li><strong>Hobetu:</strong> Gehitu presio-mugatzailea segurtasunerako</li>
</ol>

<h3>Abiadura-erregulatzaileak</h3>
<p>Abiadura-erregulatzaile bat (flux-erregulatzailea) aire-fluxua mugatzeko erabiltzen da. Honek zilindroa motelago mugitzea ahalbidetzen du. Garaje-ate batean, garrantzitsua da atea motel irekitzea/ixtea:</p>
<ul>
<li><strong>Estrangulazio-balbula:</strong> Airearen fluxua murrizten du → mugimendu motelagoa</li>
<li><strong>Alde bakarreko fluxu-erregulatzailea:</strong> Norabide batean mugatu, bestean librea</li>
</ul>

<div class="template-box">
<h4>Entrega-zerrenda</h4>
<ul class="checklist">
<li><input type="checkbox"> Zirkuitu 1: Zilindro sinplea (FluidSIM .ct fitxategia)</li>
<li><input type="checkbox"> Zirkuitu 2: Zilindro bikoitza (FluidSIM .ct fitxategia)</li>
<li><input type="checkbox"> Garaje-atea: Zirkuitu osoa erregulatzaileekin (FluidSIM .ct fitxategia)</li>
<li><input type="checkbox"> Pantaila-kaptura bakoitzarena</li>
</ul>
</div>

<div class="deliverable-badge">Ekoizpena: FluidSIM simulazioak</div>
        `,
        quiz: 10
      }
    ]
  },

  // ─────────── 7. ASTEA ───────────
  {
    id: 'aste7',
    title: '7. Astea — Hidraulika vs Pneumatika',
    shortTitle: '7. Hidraulika',
    desc: 'Hidraulika eta pneumatikaren konparaketa, simulazio aurreratua.',
    deliverable: 'FluidSIM artxiboa + alderaketa-taula',
    sections: [
      {
        title: '1. saioa — Hidraulika vs Pneumatika',
        content: `
<div class="week-header"><h2>Hidraulika eta pneumatikaren arteko alderaketa</h2><p class="week-subtitle">Erabilera industrial eta etxeko adibideak.</p></div>

<p>Pneumatikak airea erabiltzen du eta hidraulikak olioa (likidoa). Bi teknologiak antzekoak dira printzipioan, baina desberdintasun garrantzitsuak dituzte.</p>

<h3>1. Konparazio-taula</h3>

<table class="data-table">
<thead><tr><th>Ezaugarria</th><th>Pneumatika</th><th>Hidraulika</th></tr></thead>
<tbody>
<tr><td><strong>Erabilera-fluidoa</strong></td><td>Aire konprimatua</td><td>Olio hidraulikoa</td></tr>
<tr><td><strong>Presioa</strong></td><td>6-10 bar (baxua)</td><td>100-400 bar (oso altua)</td></tr>
<tr><td><strong>Indarra</strong></td><td>Indar ertainak</td><td>Indar oso handiak</td></tr>
<tr><td><strong>Abiadura</strong></td><td>Oso azkarra</td><td>Motelagoa, baina kontrolatuagoa</td></tr>
<tr><td><strong>Zehaztasuna</strong></td><td>Gutxiagoa (airea konprimagarria da)</td><td>Oso zehatza (olioa ez da konprimagarria)</td></tr>
<tr><td><strong>Garbitasuna</strong></td><td>Garbia (airea filtratua)</td><td>Olioa isur daiteke</td></tr>
<tr><td><strong>Kostua</strong></td><td>Merkeagoa</td><td>Garestiagoa</td></tr>
<tr><td><strong>Mantentzea</strong></td><td>Sinplea</td><td>Konplexuagoa (filtro-aldaketak, olio-maila...)</td></tr>
<tr><td><strong>Arriskua</strong></td><td>Zarata (aire-ihesak)</td><td>Presio altuko olio-ihesak (arriskutsuak)</td></tr>
<tr><td><strong>Tenperatura</strong></td><td>Ingurumen zabaletan funtziona dezake</td><td>Berotzen da erabilerarekin</td></tr>
</tbody>
</table>

<h3>2. Erabilera-adibideak</h3>

<table class="data-table">
<thead><tr><th>Sektorea</th><th>Pneumatika</th><th>Hidraulika</th></tr></thead>
<tbody>
<tr><td><strong>Industria</strong></td><td>Enbalatzeko makinak, ontziratzaileak, etiketa-jartzaileak</td><td>Prentsak, injekzio-makina, metalurgia</td></tr>
<tr><td><strong>Eraikuntza</strong></td><td>Taladro pneumatikoak, pistolak</td><td>Eskabadorak, garabiak, buldozerrak</td></tr>
<tr><td><strong>Garraioa</strong></td><td>Kamioien eta autobusen balbula-freinuak</td><td>Autoaren serbo-norabidea, frenoak</td></tr>
<tr><td><strong>Etxea</strong></td><td>Ate automatikoak (supermerkatu), domotika</td><td>Igogailuak, garaje-ateak (pisutsuak)</td></tr>
<tr><td><strong>Medicina</strong></td><td>Hortz-mediku tresnak, ospitaleko gurpildun oheak</td><td>Ospitaleko mahaia (altueran doitzeko)</td></tr>
</tbody>
</table>

<h3>3. Pascalen printzipioa (Hidraulikaren oinarria)</h3>
<p>Pascalen printzipioak dio likido bati aplikatutako presioa berdin transmititzen dela norabide guztietan. Honek ahalbideratzen du indar txiki batekin indar oso handia lortzea:</p>

<div class="diagram-box">
<h4>Pascalen printzipioa</h4>
<p>F₁/A₁ = F₂/A₂</p>
<p>Non: F = indarra (N), A = azalera (cm²)</p>
<p style="color:var(--color-text-muted);">Adibidea: A₁ = 10 cm², A₂ = 100 cm², F₁ = 50 N → F₂ = 500 N</p>
<p>Azalera 10 aldiz handiagoa bada, indarra ere 10 aldiz handiagoa da!</p>
</div>
        `,
        quiz: 11
      },
      {
        title: '2. saioa — Simulazio aurreratua',
        content: `
<div class="week-header"><h2>Simulazio konplexuagoa</h2><p class="week-subtitle">Segurtasun-elementuak eta baldintza-sekuentzia.</p></div>

<p>Orain, zirkuitu konplexuagoak diseinatuko ditugu: segurtasun-elementuak eta baldintza-sekuentziak gehituz.</p>

<h3>1. Segurtasun-elementuak</h3>
<p>Sistema pneumatiko erreal batean segurtasun-elementuak ezinbestekoak dira:</p>

<table class="data-table">
<thead><tr><th>Elementua</th><th>Funtzioa</th><th>Noiz erabili</th></tr></thead>
<tbody>
<tr><td><strong>Presio-mugatzailea</strong></td><td>Presio maximoa kontrolatu, gehiegizkoa denean airea askatu</td><td>Sistema osoan, konpresorearen ondoren</td></tr>
<tr><td><strong>Larrialdi-geldiketa</strong></td><td>Sisteman osoa gelditu berehala</td><td>Operadoreak kontrola galtzean</td></tr>
<tr><td><strong>Bi eskuko aktibazioa</strong></td><td>Bi botoiak aldi berean sakatu behar dira</td><td>Makina arriskutsuetan (prentsak)</td></tr>
<tr><td><strong>Abiadura-mugatzailea</strong></td><td>Zilindroen abiadura kontrolatu</td><td>Mugimendu arriskutsuak moteltzeko</td></tr>
</tbody>
</table>

<h3>2. Zirkuitu aurreratua: Bi eskuko segurtasun-sistema</h3>
<p>Sistema honek bi botoi aldi berean sakatzea eskatzen du. Hau "AND" logika-funtzioa da. Prentsetan eta makina arriskutsuetan erabiltzen da, operadorearen eskuak seguru egon daitezen.</p>

<div class="diagram-box">
<h4>AND logika pneumatikoa</h4>
<p>Botoi 1 → 3/2 balbula → AND balbula → 5/2 balbula → Zilindroa</p>
<p>Botoi 2 → 3/2 balbula ↗</p>
<p style="color:var(--color-text-muted);">AND balbulak bi sarrera behar ditu presiopean egotea zilindroa aktibatzeko.</p>
</div>

<h3>3. Sekuentzia-zirkuitua</h3>
<p>Sekuentzia-zirkuitu batean, ekintza bat bukatzen denean hurrengo ekintza hasten da automatikoki. Adibidez:</p>
<ol>
<li>Zilindro A irteten da (pieza bat finkatzen du)</li>
<li>Zilindro A amaitzean, zilindro B irteten da (pieza markatzeko)</li>
<li>Zilindro B amaitzean, biak itzultzen dira</li>
</ol>

<div class="info-box tip"><div class="info-box-title">FluidSIM-en</div><p>Sekuentzia kontrolatzeko, <strong>amaierako etengailuak</strong> (limit switches / muga-etengailuak) erabiltzen dira. Zilindroa bere amaierara iristen denean, etengailua aktibatu eta hurrengo urratsari hasiera ematen dio.</p></div>

<div class="template-box">
<h4>Praktika: Sortu zirkuitu bat</h4>
<p>Aukeratu aukera bat eta FluidSIM-en simulatu:</p>
<ul>
<li><strong>A aukera:</strong> Bi eskuko segurtasun-sistema (AND balbularekin)</li>
<li><strong>B aukera:</strong> Bi zilindroko sekuentzia (A+, B+, A-, B-)</li>
</ul>
<p>Gorde <strong>zirkuitu3_taldea.ct</strong> izenarekin.</p>
</div>
        `
      },
      {
        title: '3. saioa — Domotika eta pneumatika',
        content: `
<div class="week-header"><h2>Etxe adimentsua eta pneumatika/hidraulika</h2><p class="week-subtitle">Zein sistema automatiza liteke elektronikarekin, zein pneumatika bidez?</p></div>

<p>Etxe adimentsu batean, zenbait sistema pneumatika edo hidraulika bidez funtziona dezake, eta beste batzuk elektronika bidez. Azter dezagun zein da egokiena kasu bakoitzean.</p>

<h3>1. Konparaketa: Elektronika vs Pneumatika etxean</h3>

<table class="data-table">
<thead><tr><th>Sistema</th><th>Elektronika bidez</th><th>Pneumatika/Hidraulika bidez</th><th>Aukerarik onena</th></tr></thead>
<tbody>
<tr><td>Argiak piztu/itzali</td><td>Arduino + relay</td><td>Ez da ohikoa</td><td>Elektronika</td></tr>
<tr><td>Pertsiana automatikoak</td><td>Servo/DC motorra</td><td>Zilindro pneumatikoa</td><td>Biak posible</td></tr>
<tr><td>Garaje-atea (pisutsu)</td><td>Motorra + engranajeak</td><td>Zilindro hidraulikoa</td><td>Hidraulika (pisu handirako)</td></tr>
<tr><td>Alarma-sistema</td><td>PIR + buzzer/LED</td><td>Ez da ohikoa</td><td>Elektronika</td></tr>
<tr><td>Ura ixteko sistema</td><td>Elektrobobina</td><td>Balbula pneumatikoa</td><td>Elektronika + elektrobobina</td></tr>
<tr><td>Ate abiarazlea (ospitalea)</td><td>Motor elektrikoa</td><td>Zilindro pneumatikoa</td><td>Pneumatika (sinpletasun)</td></tr>
<tr><td>Igogailua</td><td>Motor elektrikoa</td><td>Zilindro hidraulikoa</td><td>Hidraulika (pisu handirako)</td></tr>
</tbody>
</table>

<h3>2. Alderaketa-taula egiteko txantiloia</h3>
<div class="template-box">
<h4>Nire proiektuko sistema bakoitza: elektronika ala pneumatika?</h4>
<table class="data-table">
<thead><tr><th>Nire proiektuko sistema</th><th>Elektronikarekin egin dut?</th><th>Pneumatikarekin egin liteke?</th><th>Zergatik aukeratu nuen?</th></tr></thead>
<tbody>
<tr><td><input class="template-input" placeholder="Sistema 1"></td><td><input class="template-input" placeholder="Bai/Ez"></td><td><input class="template-input" placeholder="Bai/Ez"></td><td><input class="template-input" placeholder="Arrazoia"></td></tr>
<tr><td><input class="template-input" placeholder="Sistema 2"></td><td><input class="template-input" placeholder="Bai/Ez"></td><td><input class="template-input" placeholder="Bai/Ez"></td><td><input class="template-input" placeholder="Arrazoia"></td></tr>
<tr><td><input class="template-input" placeholder="Sistema 3"></td><td><input class="template-input" placeholder="Bai/Ez"></td><td><input class="template-input" placeholder="Bai/Ez"></td><td><input class="template-input" placeholder="Arrazoia"></td></tr>
</tbody>
</table>
</div>

<div class="deliverable-badge">Ekoizpena: FluidSIM artxiboa + alderaketa-taula</div>
        `,
        quiz: 12
      }
    ]
  },

  // ─────────── 8. ASTEA ───────────
  {
    id: 'aste8',
    title: '8. Astea — Teknologia eta gizartea',
    shortTitle: '8. Gizartea + Amaiera',
    desc: 'Iraunkortasuna, emakumeak teknologian eta azken aurkezpena.',
    deliverable: 'Azken aurkezpena + errubrikaz ebaluatutako entrega',
    sections: [
      {
        title: '1. saioa — Teknologia eta iraunkortasuna',
        content: `
<div class="week-header"><h2>Teknologia eta gizartea</h2><p class="week-subtitle">Iraunkortasuna, energia-kontsumoa eta zaharkitze programatua.</p></div>

<p>Teknologiak gure bizitza hobetzen du, baina ondorio negatiboak ere izan ditzake. Azter ditzagun.</p>

<h3>1. Energia-kontsumoa eta etxe adimentsuak</h3>
<p>Etxe adimentsu batek energia aurrez dezake (termostatoa, argiak automatikoak...), baina gailuak bere buruak ere energia kontsumitzen dute:</p>

<table class="data-table">
<thead><tr><th>Gailua</th><th>Kontsumo tipikoa</th><th>Eguneko erabilera</th><th>Urteko kostua (gutxi gora behera)</th></tr></thead>
<tbody>
<tr><td>WiFi routerra</td><td>10-20W</td><td>24h</td><td>~15-30€</td></tr>
<tr><td>Ahots-laguntzailea</td><td>3-6W</td><td>24h (standby)</td><td>~5-10€</td></tr>
<tr><td>IP Kamera</td><td>5-15W</td><td>24h</td><td>~10-25€</td></tr>
<tr><td>Termostato adimentsua</td><td>1-3W</td><td>24h</td><td>~2-5€</td></tr>
<tr><td>Hub domotikoa</td><td>2-5W</td><td>24h</td><td>~3-8€</td></tr>
</tbody>
</table>

<div class="info-box"><div class="info-box-title">Hausnartzeko</div>
<p>Etxe adimentsu batek energia aurrez dezake (tenperatura hobeto kudeatuz, argiak automatikoki itzaliz...), baina gailu guztiak konektatuta izateak kontrako eragina ere izan dezake. Garrantzitsua da <strong>balantze</strong> bat egitea: zenbat aurrezten du vs zenbat kontsumitzen du.</p>
</div>

<h3>2. Zaharkitze programatua</h3>
<p><strong>Zaharkitze programatua</strong> (obsolescencia programada) produktu bat deliberatuki diseinatzea da bizitza erabilgarria mugatua izateko, kontsumitzailea berri bat erostera behartuz.</p>

<h4>Zaharkitze motak:</h4>
<table class="data-table">
<thead><tr><th>Mota</th><th>Azalpena</th><th>Adibidea</th></tr></thead>
<tbody>
<tr><td><strong>Funtzionala</strong></td><td>Produktua apurtzen da denbora-tarte jakin batean</td><td>Inprimagailua 20.000 orri ondoren gelditzen da</td></tr>
<tr><td><strong>Teknologikoa</strong></td><td>Software berriak ez du hardware zaharrarekin funtzionatzen</td><td>Mugikor zaharrak sistema eragile berria ezin du instalatu</td></tr>
<tr><td><strong>Psikologikoa</strong></td><td>Moda edo marketinak produktu berria nahi izatea eragiten du</td><td>Urtero mugikor berria nahi izatea, zaharra ondo funtzionatzen badu ere</td></tr>
</tbody>
</table>

<h3>3. Ekonomia zirkularra</h3>
<p>Ekonomia linealaren (atera → erabili → bota) ordez, <strong>ekonomia zirkularra</strong>k produktuei bizitza luzeagoa emateko helburua du:</p>
<ul>
<li><strong>Konpondu:</strong> Apurtzen denean konpondu, ez bota</li>
<li><strong>Berrerabili:</strong> Beste norbaiti eman edo bigarren eskuko merkatuan saldu</li>
<li><strong>Birziklatu:</strong> Materialak berriz erabili produktu berriak egiteko</li>
<li><strong>Diseinatu iraunkortasunerako:</strong> Produktuak konpontzeko errazak izan daitezen diseinatu</li>
</ul>

<div class="info-box warning"><div class="info-box-title">E-hondakinen arazoa</div>
<p>Munduan urtean 50 milioi tona e-hondakin (hondakin elektronikoak) sortzen dira. Haietako %20 bakarrik birziklatzen da behar bezala. Gainerakoa zabortegietan amaitzen du, kutsadura sortuz.</p>
</div>
        `,
        quiz: 13
      },
      {
        title: '2. saioa — Emakumeak teknologian',
        content: `
<div class="week-header"><h2>Emakumeek teknologiari egindako ekarpena</h2><p class="week-subtitle">Domotika eta robotikarekin lotutako kasu laburrak.</p></div>

<p>Teknologiaren historian, emakumeek ekarpen garrantzitsuak egin dituzte, askotan aitortza gutxi jasoz. Ezagut ditzagun batzuk:</p>

<h3>Emakume garrantzitsuak teknologian</h3>

<div class="accordion-item">
<button class="accordion-header">Ada Lovelace (1815-1852) — Programazioaren aitzindaria</button>
<div class="accordion-body">
<p>Charles Babbage-ren makina analitikorako lehen algoritmoa idatzi zuen. Programazioaren ama kontsideratzen da. Makina batek musika konposatzeko gai izan zitekeela ere irudikatu zuen — Adimen Artifiziala pentsatu aurretik!</p>
</div>
</div>

<div class="accordion-item">
<button class="accordion-header">Hedy Lamarr (1914-2000) — WiFi-aren oinarria</button>
<div class="accordion-body">
<p>Aktore famatua izateaz gain, frekuentzia-jauzi teknologia asmatu zuen (spread spectrum). Teknologia hau WiFi, Bluetooth eta GPS sistemeen oinarria da gaur egun. Bere asmakuntza ez zen aitortua izan hainbat hamarkada arte.</p>
</div>
</div>

<div class="accordion-item">
<button class="accordion-header">Grace Hopper (1906-1992) — Konpiladorearen asmatzailea</button>
<div class="accordion-body">
<p>Lehen konpiladorea garatu zuen (programazio-lengoaia makina-kode bihurtzen duen softwarea). "Bug" hitza ere berak popularizatu zuen, benetako zomorro bat aurkitu zuenean ordenagailu batean. COBOL lengoaiaren sortzaileetako bat izan zen.</p>
</div>
</div>

<div class="accordion-item">
<button class="accordion-header">Radia Perlman (1951-) — Interneten arkitektura</button>
<div class="accordion-body">
<p>STP (Spanning Tree Protocol) protokoloa asmatu zuen, sareko datuen garraioa antolatzeko funtsezkoa dena. "Interneten ama" bezala ezagutzen da, nahiz eta berak titulu hori ez gustatu.</p>
</div>
</div>

<div class="accordion-item">
<button class="accordion-header">Cynthia Breazeal (1967-) — Robotika soziala</button>
<div class="accordion-body">
<p>MIT-ko ikertzailea, robot sozialak diseinatzen espezializatua. Kismet robota sortu zuen, pertsonei aurpegien bidez erantzuteko gai zena. Jibo etxeko robota ere garatu zuen — domotikaren eta robotikaren arteko lotura zuzena!</p>
</div>
</div>

<div class="accordion-item">
<button class="accordion-header">Ayanna Howard — Robotika eta IoT</button>
<div class="accordion-body">
<p>Ohio State University-ko dekana eta robotika-ikertzailea. Robot adimendunak garatu ditu, haurrekin lan egiteko diseinatuak (terapia-robotak). IoT eta etxe adimentsuetako adimen artifizialean ere lan egin du.</p>
</div>
</div>

<h3>Genero-arrakala teknologian</h3>
<p>Gaur egun, teknologia eta ingeniaritza arloko profesionalen artean emakumeen portzentajea baxua da oraindik:</p>
<ul>
<li>Software ingeniaritzako lanpostuen ~%25 emakumeek betetzen dute Europan</li>
<li>STEM (Zientzia, Teknologia, Ingeniaritza, Matematika) ikasketak egiten dituzten emakumeen portzentajea hazten ari da, baina poliki</li>
<li>Zibersegurtasunean, emakumeen presentzia are baxuagoa da (~%15)</li>
</ul>

<div class="info-box tip"><div class="info-box-title">Hausnarketa</div>
<p>Taldean eztabaidatu: Zergatik uste duzue emakumeen presentzia baxuagoa dela teknologian? Zer egin daiteke aldatzeko? Zure ikastetxean, nola da egoera?</p>
</div>
        `
      },
      {
        title: '3. saioa — Azken erakusketa',
        content: `
<div class="week-header"><h2>Azken erakusketa eta defentsa</h2><p class="week-subtitle">Proiektua defendatu, memoria aurkeztu eta hobekuntzak proposatu.</p></div>

<p>Iritsi da azken momentua! Talde bakoitzak bere proiektua aurkeztu eta defendatu behar du. Hau da ebaluazio-saio nagusia.</p>

<h3>Aurkezpenaren protokoloa</h3>
<ol class="steps-list">
<li><strong>Proiektuaren aurkezpena (5 min):</strong> Erakutsi maketa, azaldu zer egiten duen eta nola funtzionatzen duen</li>
<li><strong>Demo zuzenean (3 min):</strong> Proiektua martxan jarri eta funtzionalitate guztiak erakutsi</li>
<li><strong>Memoria teknikoa (2 min):</strong> Memoria teknikoaren gako-puntuak azaldu</li>
<li><strong>Segurtasuna eta iraunkortasuna (2 min):</strong> Zibersegurtasun-neurriak eta hobekuntza iraunkorrrak azaldu</li>
<li><strong>Galderak (3 min):</strong> Irakasleak eta ikaskideek galderak egin</li>
</ol>

<h3>Ebaluazio-errubrika (irakaslearentzat)</h3>
<table class="rubric-table">
<thead>
<tr><th>Irizpidea (100 puntu)</th><th>Bikain (9-10)</th><th>Oso ongi (7-8)</th><th>Ongi (5-6)</th><th>Hobetu behar (0-4)</th></tr>
</thead>
<tbody>
<tr>
<td>Memoria teknikoa (25p)</td>
<td>Atal guztiak bete, eskema garbi, kode komentatu, portada profesionala</td>
<td>Atal gehienak ondo, zenbait hutsune txiki</td>
<td>Oinarrizkoa, atal batzuk falta</td>
<td>Ez du entregatu edo oso osatu gabe</td>
</tr>
<tr>
<td>Proiektuaren funtzionamendua (20p)</td>
<td>Funtzionalitate guztiak martxan, sentsore/aktibatzaile anitzak</td>
<td>Gehienak funtzionatzen, akats txikiak</td>
<td>Funtzionalitate bat edo bi bakarrik</td>
<td>Ez du funtzionatzen</td>
</tr>
<tr>
<td>Ahozko aurkezpena (15p)</td>
<td>Hiztegi teknikoa, argia, denbora errespetatua, talde guztiak parte</td>
<td>Aurkezpen ona, hobekuntza txikiak</td>
<td>Irakurrita edo konfiantza gutxi</td>
<td>Ez du aurkeztu</td>
</tr>
<tr>
<td>Zibersegurtasun eta pribatutasun gida (15p)</td>
<td>Gida osoa, adibide errealak, protokolo zehatza</td>
<td>Gida ona, zenbait hutsune</td>
<td>Oso laburra edo zehaztasun gutxi</td>
<td>Ez du entregatu</td>
</tr>
<tr>
<td>Pneumatika/FluidSIM (15p)</td>
<td>3+ zirkuitu zuzen, kontzeptu garrantzitsuak argi</td>
<td>2 zirkuitu zuzen, akats txikiekin</td>
<td>Zirkuitu sinple 1 bakarrik</td>
<td>Ez du egin</td>
</tr>
<tr>
<td>Talde-lana eta jarrera (10p)</td>
<td>Parte-hartze aktiboa, taldea bultzatu, arazoei aurre egin</td>
<td>Parte-hartze ona, baina irregularra</td>
<td>Gutxienekoa bete</td>
<td>Parte-hartze eza</td>
</tr>
</tbody>
</table>

<h3>Auto-ebaluazioa</h3>
<div class="template-box">
<h4>Talde auto-ebaluazioa</h4>
<p><strong>Zer ikasi dugu proiektu honetan?</strong></p>
<textarea class="template-input" placeholder="Azaldu zure hitzetan zer ikasi duzuen teknologiari, talde-lanari eta proiektu bati buruz..."></textarea>

<p><strong>Zer hobetuko genuke hurrengo aldian?</strong></p>
<textarea class="template-input" placeholder="Zer egingo zenukete beste modu batean?"></textarea>

<p><strong>Nota-proposamena taldeari (0-10):</strong> <input class="template-input" style="width:60px" placeholder="?"></p>

<p><strong>Kide bakoitzaren ekarpena (1-5):</strong></p>
<table class="data-table">
<thead><tr><th>Izena</th><th>Ekarpena (1-5)</th><th>Oharrak</th></tr></thead>
<tbody>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" style="width:60px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" style="width:60px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" style="width:60px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
<tr><td><input class="template-input" placeholder=""></td><td><input class="template-input" style="width:60px" placeholder=""></td><td><input class="template-input" placeholder=""></td></tr>
</tbody>
</table>
</div>

<div class="deliverable-badge">Ekoizpena: Azken aurkezpena + errubrikaz ebaluatutako entrega</div>

<div class="info-box tip"><div class="info-box-title">Entrega finala — Checklist</div>
<ul class="checklist">
<li><input type="checkbox"> Memoria teknikoa (11 atal)</li>
<li><input type="checkbox"> Eskemak eta planoak</li>
<li><input type="checkbox"> Kodea komentarioekin</li>
<li><input type="checkbox"> Fluxu-diagrama(k)</li>
<li><input type="checkbox"> Aurkezpena (diapositibak edo bideoa)</li>
<li><input type="checkbox"> Zibersegurtasun gida</li>
<li><input type="checkbox"> Pribatutasun protokoloa</li>
<li><input type="checkbox"> FluidSIM zirkuituak (3 fitxategi gutxienez)</li>
<li><input type="checkbox"> Pneumatika/Hidraulika alderaketa-taula</li>
<li><input type="checkbox"> Babeskopia hodeian</li>
<li><input type="checkbox"> Auto-ebaluazioa</li>
</ul>
</div>
        `,
        quiz: 14
      }
    ]
  }
];


/* =====================================================
   QUIZZES
   ===================================================== */

const QUIZZES = [
  // Quiz 0 — Aste 1
  { question: "Memoria teknikoan, zein atal jasotzen du proiektuan erabilitako sentsoreen eta aktibatzaileen zerrenda?",
    options: ["Helburua", "Materialak eta tresnak", "Ondorioak", "Bibliografia"],
    correct: 1,
    explanation: "Materialak eta tresnak atalean jasotzen dira osagai guztien zerrendak, tresnak eta softwarea."
  },
  // Quiz 1 — Aste 2, saioa 2
  { question: "Fluxu-diagrama batean, erronbo (diamante) formak zer adierazten du?",
    options: ["Hasiera edo amaiera", "Ekintza bat", "Erabaki bat (bai/ez)", "Datu-sarrera"],
    correct: 2,
    explanation: "Erronbo formak erabaki bat adierazten du: galdera bat egiten da eta bi irtenbide posible daude (bai/ez)."
  },
  // Quiz 2 — Aste 2, saioa 3
  { question: "Zer da PWM (Pulse Width Modulation)?",
    options: ["Programazio-lengoaia bat", "Pin digitala aktibatzeko teknika", "Seinale analogikoa simulatzeko teknika", "Datu-transmisio protokolo bat"],
    correct: 2,
    explanation: "PWM seinale analogiko bat simulatzeko teknika da, pultsu digitalen zabalera aldatuz. Servo motorrak eta LED dimmerak kontrolatzeko erabiltzen da."
  },
  // Quiz 3 — Aste 3
  { question: "Aurkezpen tekniko on batean, diapositiba bakoitzak gehienez zenbat lerro testu izan behar ditu?",
    options: ["2 lerro", "6 lerro", "12 lerro", "Nahi adina"],
    correct: 1,
    explanation: "6 lerro gehienez gomendatzen da. Diapositibak gida bisuala izan behar dira, ez dokumentu luzeak. Hitz gakoak erabili, ez esaldi luzeak."
  },
  // Quiz 4 — Aste 4, saioa 1
  { question: "Zer da phishing eraso bat?",
    options: ["Ordenagailua birusez infektatzea USB baten bidez", "Mezu faltsua bidaltzea erabiltzailearen datuak lapurtzeko", "WiFi sarea hackeatzea", "Web orri bat erorarazi erasoa"],
    correct: 1,
    explanation: "Phishing (arrantza) erasoetan mezu faltsu bat bidaltzen da (emaila, SMSa...) biktimaren datuak lortzeko, banku edo enpresa ezagun baten itxura emanez."
  },
  // Quiz 5 — Aste 4, saioa 2
  { question: "Zer da 2FA (autentifikazio bikoitza)?",
    options: ["Bi pasahitz erabiltzea", "Pasahitza bikoiztu behar dela", "Bigarren egiaztapen-urrats bat gehitzea (adib.: mugikorreko kodea)", "Bi ordenagailutan sartzea aldi berean"],
    correct: 2,
    explanation: "2FA-k bigarren faktorea gehitzen du (zerbait duzuna: mugikorra, USB gakoa) pasahitzaz gain, segurtasuna asko hobetuz."
  },
  // Quiz 6 — Aste 4, saioa 3
  { question: "3-2-1 babeskopia arauak zer dio?",
    options: ["3 pasahitz, 2 erabiltzaile, 1 kontu", "3 kopia, 2 euskarri ezberdin, 1 kanpoan", "3 ordenagailu, 2 sare, 1 firewall", "3 eguneratze, 2 antivirus, 1 VPN"],
    correct: 1,
    explanation: "3-2-1 arauak dio 3 kopia izan behar direla, 2 euskarri ezberdinetan (adib.: disko gogorra + hodeian), eta 1 kanpo leku batean (off-site)."
  },
  // Quiz 7 — Aste 5, saioa 1
  { question: "Zer da aztarna digital pasiboa?",
    options: ["Sare sozialetan jarritako argitalpenak", "Jakin gabe sortzen diren datuak (kokapena, cookie-ak...)", "Emailez bidalitako mezuak", "Erregistro-formularioetako datuak"],
    correct: 1,
    explanation: "Aztarna digital pasiboa jakin gabe uzten dugun informazioa da: cookie-ak, kokapena, IP helbidea, nabigazio-historia..."
  },
  // Quiz 8 — Aste 5, saioa 3
  { question: "GDPR/DBLO legearen arabera, zer eskubide duzue zuen datu pertsonalei dagokienez?",
    options: ["Bakarrik datuak ikusteko eskubidea", "Sarbidea, zuzentzea, ezabatzea, eramangarritasuna, informazioa jasotzea", "Soilik datuak ezabatzeko eskubidea", "Ez duzu eskubide berezirik"],
    correct: 1,
    explanation: "GDPRk hainbat eskubide ematen dizkizu: sarbidea, zuzentzea, ezabatzea (ahaztua izateko), eramangarritasuna eta informazioa jasotzeko eskubidea, besteak beste."
  },
  // Quiz 9 — Aste 6, saioa 1
  { question: "Balbula banaitzaile baten '5/2' nomenklaturak zer esan nahi du?",
    options: ["5 metro luzera eta 2 kg pisu", "5 bide eta 2 posizio", "5 bar presioa eta 2 litro bolumena", "5 zilindro eta 2 balbula"],
    correct: 1,
    explanation: "5/2 nomenklaturak 5 bide (konexio-puntu) eta 2 posizio (funtzionamendu-egoera) dituela esan nahi du."
  },
  // Quiz 10 — Aste 6, saioa 3
  { question: "Zertarako erabiltzen da abiadura-erregulatzaile bat sistema pneumatiko batean?",
    options: ["Airearen presioa handitzeko", "Zilindroen abiadura kontrolatzeko", "Airea garbitzeko", "Zarata murrizteko"],
    correct: 1,
    explanation: "Abiadura-erregulatzailea (flux-erregulatzailea) aire-fluxua mugatzen du, zilindroa motelago edo azkarrago mugitzeko. Segurtasunerako oso garrantzitsua da."
  },
  // Quiz 11 — Aste 7, saioa 1
  { question: "Zergatik da hidraulika pneumatika baino zehatzagoa?",
    options: ["Olioa beroa delako", "Olioa ez delako konprimagarria, baina airea bai", "Hidraulikak presio gutxiago erabiltzen duelako", "Hidraulikak gailu gutxiago erabiltzen dituelako"],
    correct: 1,
    explanation: "Olio hidraulikoa praktikoki ez da konprimagarria (bolumena ez du aldatzen presioarekin), eta honek mugimendu oso zehatza eta kontrolatua ahalbidetzen du. Aldiz, airea konprimagarria da eta horregatik pneumatikak zehaztasun gutxiago du."
  },
  // Quiz 12 — Aste 7, saioa 3
  { question: "Garaje-ate pisutsurako, zein teknologia da egokiena?",
    options: ["Pneumatika, azkarragoa delako", "Hidraulika, indar handiagoa ematen duelako", "Elektronika, merkeagoa delako", "Pneumatika eta elektronika batera"],
    correct: 1,
    explanation: "Garaje-ate pisutsuentzat hidraulika da egokiena, indar oso handiak sor ditzakeelako presio altuari esker. Pneumatikak ez luke nahikoa indar izango pisu handietarako."
  },
  // Quiz 13 — Aste 8, saioa 1
  { question: "Zer da zaharkitze programatua?",
    options: ["Software bat automatikoki eguneratzea", "Produktu bat deliberatuki bizitza mugatuarekin diseinatzea", "Gailu zahar bat birziklatzea", "Produktu baten prezioa jaistea"],
    correct: 1,
    explanation: "Zaharkitze programatua (obsolescencia programada) produktu bat deliberatuki diseinatzea da bere bizitza erabilgarria mugatua izan dadin, kontsumitzailea berri bat erostera behartzeko."
  },
  // Quiz 14 — Aste 8, saioa 3
  { question: "Zein da ekonomia zirkularraren printzipio nagusia?",
    options: ["Ahalik eta gehien kontsumitzea", "Produktuak bota eta berriak erosi", "Produktuei bizitza luzeagoa emateko: konpondu, berrerabili, birziklatu", "Dena birziklatu baina ezer ez konpondu"],
    correct: 2,
    explanation: "Ekonomia zirkularra produktuei ahalik eta bizitza luzeena ematean datza: konpondu, berrerabili, birziklatu eta iraunkortasunerako diseinatu, 'atera-erabili-bota' eredu lineala saihestuz."
  }
];


/* =====================================================
   SECURITY EXERCISE — Aste 4 saioa 3
   ===================================================== */

const SECURITY_SCENARIOS = [
  { text: "WiFi routerraren pasahitza: 'admin123'", safe: false, explanation: "Oso pasahitz ahula da, segundotan apurtu daiteke." },
  { text: "IoT gailu guztiak sare independente (VLAN) batean jarri", safe: true, explanation: "Sare independenteak isolamendu-geruza gehitzen du segurtasun handiagoarekin." },
  { text: "Kamera IP bat jabeak lehenetsitako pasahitzarekin utzi", safe: false, explanation: "Pasahitz lehenetsiak ezagunak dira eta hackerrek lehenik probatzen dituztenak." },
  { text: "Firmware eguneraketak automatikoki instalatzeko konfiguratu", safe: true, explanation: "Eguneraketak segurtasun-zuloak konpontzen dituzte. Automatikoak jartzea oso gomendagarria da." },
  { text: "Mugikorreko aplikazioan 2FA aktibatu etxe adimentsua kontrolatzeko", safe: true, explanation: "2FA-k segurtasun-geruza gehigarri bat gehitzen du. Pasahitza lapurtzen badute ere, ezin dira sartu." },
  { text: "Ahots-laguntzailea beti aktibatuta utzi, leihoak irekita", safe: false, explanation: "Ahots-laguntzaileak etengabe entzuten du eta kanpotik norbaitek komandoak eman ditzake." },
  { text: "WPA3 enkriptazioa aktibatu WiFi sarean", safe: true, explanation: "WPA3 enkriptazio-estandar berriena eta seguruena da WiFi sareetarako." },
  { text: "Etxeko sentsore guztien datuak hodei publiko batean enkriptatu gabe gorde", safe: false, explanation: "Enkriptatu gabeko datuak hodei publiko batean edozeinek irakur ditzake. Arriskutsua da." }
];


/* =====================================================
   APP STATE & NAVIGATION
   ===================================================== */

let currentModule = -1;
let currentSection = 0;

function showHome() {
  document.getElementById('landing').style.display = '';
  document.getElementById('moduleContainer').style.display = 'none';
  document.getElementById('homeBtn').style.display = 'none';
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  currentModule = -1;
  renderModuleGrid();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function openModule(idx) {
  currentModule = idx;
  currentSection = 0;
  document.getElementById('landing').style.display = 'none';
  document.getElementById('moduleContainer').style.display = '';
  document.getElementById('homeBtn').style.display = 'inline-flex';

  const mod = MODULES[idx];
  document.getElementById('sidebarModuleTitle').textContent = mod.shortTitle;

  // Build sidebar
  const nav = document.getElementById('sidebarNav');
  nav.innerHTML = '';
  mod.sections.forEach((sec, i) => {
    const li = document.createElement('li');
    li.textContent = sec.title;
    li.dataset.index = i;
    li.addEventListener('click', () => goToSection(i));
    nav.appendChild(li);
  });

  // Nav highlight
  document.querySelectorAll('.nav-link').forEach((l, i) => {
    l.classList.toggle('active', i === idx);
  });

  renderSections();
  goToSection(0);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function renderSections() {
  const container = document.getElementById('moduleSections');
  const mod = MODULES[currentModule];
  container.innerHTML = '';

  mod.sections.forEach((sec, i) => {
    const div = document.createElement('section');
    div.className = 'content-section';
    div.dataset.section = i;
    div.id = `section-${i}`;

    let quizHTML = '';
    if (sec.quiz !== undefined) {
      quizHTML = `<div class="quiz-block" data-quiz="${sec.quiz}"></div>`;
    }

    div.innerHTML = `
      <div class="section-body">${sec.content}</div>
      ${quizHTML}
      <div class="section-nav">
        <button class="btn btn-ghost" ${i === 0 ? 'disabled' : ''} onclick="goToSection(${i - 1})">← Aurrekoa</button>
        ${i < mod.sections.length - 1
          ? `<button class="btn btn-primary" onclick="markDoneAndNext(${i})">Hurrengoa →</button>`
          : `<button class="btn btn-success" onclick="markDoneAndNext(${i})">Bukatu</button>`}
      </div>
    `;
    container.appendChild(div);
  });

  // Render quizzes
  container.querySelectorAll('.quiz-block').forEach(el => {
    const qi = parseInt(el.dataset.quiz);
    renderQuiz(el, qi);
  });

  // Render security exercise if present
  const secEx = document.getElementById('securityExercise');
  if (secEx) renderSecurityExercise(secEx);

  // Init accordions
  initAccordions();
}

function goToSection(idx) {
  currentSection = idx;
  document.querySelectorAll('.content-section').forEach((s, i) => {
    s.classList.toggle('active', i === idx);
  });
  document.querySelectorAll('#sidebarNav li').forEach((li, i) => {
    li.classList.toggle('active', i === idx);
  });
  updateProgressUI();
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function markDoneAndNext(idx) {
  saveProgress(idx);
  const mod = MODULES[currentModule];
  if (idx < mod.sections.length - 1) {
    goToSection(idx + 1);
  } else {
    // Module complete
    showHome();
  }
}


/* =====================================================
   PROGRESS (localStorage)
   ===================================================== */

function getModuleKey() {
  return MODULE_PREFIX + MODULES[currentModule].id;
}

function saveProgress(sectionIndex) {
  if (currentModule < 0) return;
  const key = getModuleKey();
  const data = getProgress(key);
  data.completed = [...new Set([...data.completed, sectionIndex])];
  data.lastVisited = sectionIndex;
  data.updatedAt = Date.now();
  localStorage.setItem(key, JSON.stringify(data));
  updateProgressUI();
}

function getProgress(key) {
  try {
    return JSON.parse(localStorage.getItem(key)) || { completed: [], lastVisited: 0 };
  } catch { return { completed: [], lastVisited: 0 }; }
}

function updateProgressUI() {
  if (currentModule < 0) return;
  const { completed } = getProgress(getModuleKey());
  const total = MODULES[currentModule].sections.length;
  const pct = total ? Math.round((completed.length / total) * 100) : 0;

  const bar = document.getElementById('progressBar');
  const label = document.getElementById('progressLabel');
  if (bar) bar.style.width = pct + '%';
  if (label) label.textContent = `${completed.length} / ${total} osatuta`;

  document.querySelectorAll('#sidebarNav li').forEach((li, i) => {
    li.classList.toggle('done', completed.includes(i));
  });
}

function isModuleComplete(modIdx) {
  const key = MODULE_PREFIX + MODULES[modIdx].id;
  const data = getProgress(key);
  return data.completed.length >= MODULES[modIdx].sections.length;
}


/* =====================================================
   MODULE GRID (Landing)
   ===================================================== */

function renderModuleGrid() {
  const grid = document.getElementById('moduleGrid');
  grid.innerHTML = '';
  MODULES.forEach((mod, i) => {
    const complete = isModuleComplete(i);
    const card = document.createElement('div');
    card.className = `module-card${complete ? ' done' : ''}`;
    card.onclick = () => openModule(i);
    card.innerHTML = `
      <span class="card-number">${i + 1}. astea</span>
      <span class="card-title">${mod.shortTitle.replace(/^\d+\.\s*/, '')}</span>
      <span class="card-desc">${mod.desc}</span>
      <span class="card-sessions">Ekoizpena: ${mod.deliverable}</span>
      ${complete ? '<span class="card-badge">Osatuta ✓</span>' : ''}
    `;
    grid.appendChild(card);
  });
}


/* =====================================================
   QUIZ SYSTEM
   ===================================================== */

function renderQuiz(container, quizIndex) {
  const q = QUIZZES[quizIndex];
  if (!q) return;

  container.innerHTML = `
    <div class="quiz">
      <p class="quiz-question">${q.question}</p>
      <ul class="quiz-options">
        ${q.options.map((opt, i) => `
          <li><button class="quiz-option" data-index="${i}">${opt}</button></li>
        `).join('')}
      </ul>
      <div class="quiz-feedback" hidden></div>
    </div>`;

  container.querySelectorAll('.quiz-option').forEach(btn => {
    btn.addEventListener('click', () => {
      const chosen = parseInt(btn.dataset.index);
      const correct = chosen === q.correct;
      const feedback = container.querySelector('.quiz-feedback');

      container.querySelectorAll('.quiz-option').forEach(b => b.disabled = true);
      btn.classList.add(correct ? 'correct' : 'incorrect');
      if (!correct) {
        container.querySelectorAll('.quiz-option')[q.correct].classList.add('correct');
      }

      feedback.hidden = false;
      feedback.className = `quiz-feedback ${correct ? 'feedback-correct' : 'feedback-incorrect'}`;
      feedback.textContent = correct
        ? `Zuzena! ✓ ${q.explanation}`
        : `Okerrekoa. ${q.explanation}`;
    });
  });
}


/* =====================================================
   SECURITY EXERCISE — Aste 4
   ===================================================== */

function renderSecurityExercise(container) {
  container.innerHTML = SECURITY_SCENARIOS.map((sc, i) => `
    <div class="accordion-item" id="sec-scenario-${i}">
      <button class="accordion-header" style="font-weight:400">"${sc.text}"</button>
      <div class="accordion-body">
        <p style="margin-bottom:0.5rem;">
          <button class="btn btn-sm ${sc.safe ? '' : 'btn-ghost'}" onclick="checkSecurity(${i}, true)" style="margin-right:0.5rem;">Segurua</button>
          <button class="btn btn-sm ${sc.safe ? 'btn-ghost' : ''}" onclick="checkSecurity(${i}, false)">Ez segurua</button>
        </p>
        <div id="sec-feedback-${i}" style="margin-top:0.5rem;"></div>
      </div>
    </div>
  `).join('');
  initAccordions();
}

function checkSecurity(idx, userSafe) {
  const sc = SECURITY_SCENARIOS[idx];
  const fb = document.getElementById(`sec-feedback-${idx}`);
  const correct = userSafe === sc.safe;
  fb.innerHTML = `<div class="quiz-feedback ${correct ? 'feedback-correct' : 'feedback-incorrect'}">
    ${correct ? 'Zuzena! ✓' : 'Okerrekoa.'} ${sc.explanation}
  </div>`;
}


/* =====================================================
   ACCORDIONS
   ===================================================== */

function initAccordions() {
  document.querySelectorAll('.accordion-header').forEach(btn => {
    // Remove existing listeners
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    newBtn.addEventListener('click', () => {
      newBtn.parentElement.classList.toggle('open');
    });
  });
}


/* =====================================================
   INIT
   ===================================================== */

document.addEventListener('DOMContentLoaded', () => {
  renderModuleGrid();
});
