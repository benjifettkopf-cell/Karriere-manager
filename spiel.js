{
const KEY='karriere-manager-v2';
const R=Math.random,ri=(a,b)=>a+Math.floor(R()*(b-a+1)),pick=a=>a[Math.floor(R()*a.length)],cl=(x,a,b)=>Math.max(a,Math.min(b,x));
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const fm=x=>{const a=Math.abs(x),s=x<0?'−':'';return a>=1e6?s+(a/1e6).toFixed(a>=1e8?0:1).replace('.',',')+' Mio. €':a>=1e3?s+Math.round(a/1e3)+' Tsd. €':s+Math.round(a)+' €'};
const dec=x=>x.toFixed(1).replace('.',',');
const yy=y=>y+'/'+String((y+1)%100).padStart(2,'0');

// ---------- Datenbank ----------
const CO=[
{id:'ENG',n:'England',m:2.2,cl:5,el:2,up:3,up2:3,up3:4,D:[['Premier League','Arsenal|ARS|#db0007|91;Aston Villa|AVL|#670e36|84;Bournemouth|BOU|#da291c|79;Brentford|BRE|#e30613|78;Brighton & Hove Albion|BHA|#0057b8|81;Chelsea|CHE|#034694|87;Crystal Palace|CRY|#1b458f|80;Everton|EVE|#003399|77;Fulham|FUL|#e8e8e8|78;Leeds United|LEE|#ffcd00|75;Liverpool|LIV|#c8102e|92;Manchester City|MCI|#6cabdd|91;Manchester United|MUN|#da291c|84;Newcastle United|NEW|#241f20|85;Nottingham Forest|NFO|#dd0000|80;Sunderland|SUN|#eb172b|75;Tottenham Hotspur|TOT|#132257|84;Coventry City|COV|#59cbe8|75;Ipswich Town|IPS|#3a64a3|75;Hull City|HUL|#f5a12d|73'],['Championship','Southampton|SOU|#d71920|73;Sheffield United|SHU|#ee2737|71;Middlesbrough|MID|#e11b22|70;West Bromwich Albion|WBA|#122f67|69;Norwich City|NOR|#fff200|69;Bristol City|BRC|#e21836|68;Millwall|MIL|#001d5e|67;Watford|WAT|#fbee23|67;Swansea City|SWA|#e8e8e8|67;Stoke City|STK|#e03a3e|66;Preston North End|PNE|#e8e8e8|67;Queens Park Rangers|QPR|#1d5ba4|66;Blackburn Rovers|BLB|#009ee0|67;Derby County|DER|#e8e8e8|66;Portsmouth|POR|#001489|65;Birmingham City|BIR|#0000ff|68;Wrexham|WRX|#d71920|67;Charlton Athletic|CHA|#d4021d|64;West Ham United|WHU|#7a263a|76;Burnley|BUR|#6c1d45|73;Wolverhampton Wanderers|WOL|#fdb913|74;Lincoln City|LIN|#d71920|64;Cardiff City|CAR|#0070b5|66;Bolton Wanderers|BOL|#e8e8e8|65'],['League One','AFC Wimbledon|AFCW|#1c2a4e|59;Barnsley|BAR|#d71920|62;Blackpool|BPL|#f58113|61;Bradford City|BRA|#8a1538|61;Bromley|BRO|#1c1c1c|58;Burton Albion|BUR|#ffd700|58;Cambridge United|CAM|#ffd700|58;Doncaster Rovers|DON|#d71920|60;Huddersfield Town|HUD|#0e63ad|63;Leicester City|LEI|#003090|67;Leyton Orient|LEY|#d71920|60;Luton Town|LUT|#f58113|64;Mansfield Town|MAN|#ffd700|59;Milton Keynes Dons|MKD|#e8e8e8|59;Notts County|NOT|#1c1c1c|59;Oxford United|OXF|#fff200|62;Peterborough United|PET|#005ca9|60;Plymouth Argyle|PLY|#00843d|62;Reading|REA|#005ca9|61;Sheffield Wednesday|SHW|#0e00f7|62;Stevenage|STE|#d71920|59;Stockport County|STO|#005ca9|61;Wigan Athletic|WIG|#005ca9|61;Wycombe Wanderers|WYC|#1c2a4e|60'],['League Two','Accrington Stanley|ACC|#d71920|54;Barnet|BNT|#f58113|56;Bristol Rovers|BRR|#005ca9|57;Cheltenham Town|CHE|#d71920|55;Chesterfield|CHF|#005ca9|57;Colchester United|COL|#005ca9|55;Crawley Town|CRA|#d71920|56;Crewe Alexandra|CRE|#d71920|56;Exeter City|EXE|#d71920|57;Fleetwood Town|FLE|#d71920|56;Gillingham|GIL|#005ca9|56;Grimsby Town|GRI|#1c1c1c|56;Newport County|NEW|#f58113|54;Northampton Town|NTH|#8a1538|57;Oldham Athletic|OLD|#005ca9|56;Port Vale|POR|#e8e8e8|57;Rochdale|ROC|#005ca9|55;Rotherham United|ROT|#d71920|58;Salford City|SAL|#d71920|57;Shrewsbury Town|SHR|#005ca9|55;Swindon Town|SWI|#d71920|56;Tranmere Rovers|TRA|#e8e8e8|55;Walsall|WAL|#d71920|56;York City|YOR|#d71920|55']]},
{id:'ESP',n:'Spanien',m:1.3,cl:4,el:2,up:3,D:[['LaLiga','Real Madrid|RMA|#e8e8e8|92;FC Barcelona|BAR|#a50044|92;Atlético Madrid|ATM|#cb3524|87;Athletic Club|ATH|#ee2523|82;Villarreal|VIL|#ffe667|82;Real Betis|BET|#00954c|80;Real Sociedad|RSO|#0067b1|79;Sevilla|SEV|#d71920|77;Valencia|VAL|#ee3524|76;Celta Vigo|CEL|#8ac3ee|77;Osasuna|OSA|#d91a21|76;Rayo Vallecano|RAY|#e53027|76;Getafe|GET|#005999|75;Espanyol|ESP|#007fc8|75;Deportivo Alavés|ALA|#0761af|74;Elche|ELC|#05642c|72;Levante|LEV|#b4053f|72;Racing Santander|RAC|#00843d|71;Deportivo La Coruña|DEP|#0066b3|72;Málaga|MAL|#0072ce|71'],['Segunda División','Leganés|LEG|#0055a5|69;Las Palmas|LPA|#ffe400|69;Real Valladolid|VLL|#921b88|68;Almería|ALM|#ee1119|68;Granada|GRA|#c8102e|66;Sporting Gijón|SPG|#d71920|65;Cádiz|CAD|#ffd100|65;Eibar|EIB|#8c1d40|65;Burgos|BRG|#e8e8e8|63;Albacete|ALB|#e8e8e8|62;Castellón|CAS|#1c1c1c|63;Córdoba|COR|#00843d|63;FC Andorra|AND|#003da5|62;Ceuta|CEU|#e8e8e8|60;Real Sociedad B|RSB|#0067b1|60;Girona|GIR|#cd2534|71;Mallorca|MLL|#e20613|71;Real Oviedo|OVI|#0033a0|69;CE Sabadell|SAB|#0057b8|60;CD Tenerife|TEN|#0057b8|62;CD Eldense|ELD|#d71920|60;Celta Fortuna|CEB|#8ac3ee|59']]},
{id:'ITA',n:'Italien',m:1.3,cl:4,el:2,up:3,D:[['Serie A','Inter|INT|#0068a8|89;Napoli|NAP|#12a0d7|87;Juventus|JUV|#1c1c1c|85;AC Milan|MIL|#fb090b|85;Atalanta|ATA|#1e71b8|84;AS Roma|ROM|#8e1f2f|84;Lazio|LAZ|#87d8f7|81;Fiorentina|FIO|#482e92|80;Bologna|BOL|#1a2f48|80;Como|COM|#1b3e8e|79;Torino|TOR|#881f19|77;Udinese|UDI|#1c1c1c|76;Genoa|GEN|#a6192e|75;Cagliari|CAG|#a6192e|74;Parma|PAR|#ffd200|74;Lecce|LEC|#ffcc00|72;Sassuolo|SAS|#00a752|74;Venezia|VEN|#f26b21|72;Frosinone|FRO|#ffd700|71;Monza|MON|#ce1126|72'],['Serie B','Empoli|EMP|#005eb8|68;Palermo|PAL|#f5a3c7|68;Sampdoria|SAM|#1b5faa|65;Cesena|CES|#e8e8e8|63;Modena|MOD|#fcd116|64;Catanzaro|CTZ|#ffd700|64;Juve Stabia|JST|#ffd700|62;Carrarese|CAR|#ffd700|61;Südtirol|SUD|#c8102e|62;Mantova|MAN|#c8102e|61;Padova|PAD|#e8e8e8|61;Virtus Entella|ENT|#00a3e0|60;Avellino|AVE|#00843d|60;Hellas Verona|VER|#003a8c|69;Pisa|PIS|#1c1c1c|68;Cremonese|CRE|#c8102e|68;Vicenza|VIC|#e30613|62;Arezzo|ARE|#8a1538|61;Benevento|BEN|#ffd700|62;Ascoli|ASC|#1c1c1c|61']]},
{id:'GER',n:'Deutschland',m:1.3,cl:4,el:2,up:2,up2:2,up3:4,X:[['Regionalliga Nord', 'Weiche Flensburg|WEI|#b01030|50;Hannover 96 II|HAN2|#109030|55;SV Drochtersen/Assel|DRO|#f01030|51;Phönix Lübeck|PHO|#105090|51;VfB Oldenburg|OLD|#101050|52;FSV Schöningen|SCH|#d03010|51;Atlas Delmenhorst|ATL|#f0f010|48;Kickers Emden|KIC|#103090|52;HSC Hannover|HAN|#5a6a80|49;VfB Lübeck|LUB|#301010|51;Eimsbütteler TV|EIM|#d01010|49;Eintracht Norderstedt|EIN|#d01010|50;Hamburger SV II|HAM2|#105090|52;SSV Jeddeloh|SSV|#70b0d0|50;SV Werder Bremen II|WER2|#109050|53;SV Todesfelde|TOD|#305090|48;FC St. Pauli II|ST2|#f01010|52;Bremer SV|BRE|#103050|50', 4], ['Regionalliga Nordost', 'Chemnitzer FC|CHE|#f0f010|51;Rot-Weiß Erfurt|ROT|#f01010|52;Carl Zeiss Jena|CAR|#303030|52;Hallescher FC|HAL|#f01010|52;BFC Dynamo|BFC|#d01010|51;VSG Altglienicke|VSG|#105090|52;Greifswalder FC|GRE|#d01010|51;Erzgebirge Aue|ERZ|#9070b0|54;FSV Zwickau|ZWI|#f01030|50;Lokomotive Leipzig|LOK|#1050b0|52;1. FC Magdeburg II|12|#1070b0|50;SV Babelsberg 03|BAB|#103050|51;BFC Preussen|BFC|#707070|51;Chemie Leipzig|CHE|#109030|50;Hertha BSC II|HER2|#105090|53;RSV Eintracht|EIN|#303070|48;Tasmania Berlin|TAS|#103070|47;FSV Luckenwalde|LUC|#f0f010|50', 4], ['Regionalliga West', 'Rot-Weiß Oberhausen|ROT|#309070|52;Borussia Dortmund II|BOR2|#f0f010|54;Borussia Mönchengladbach II|BOR2|#b0b0b0|53;FC Gütersloh|GUT|#103070|51;Sportfreunde Siegen|SPO|#d01010|52;FC Schalke 04 II|SCH2|#105090|52;Bonner SC|BON|#103050|51;Westfalia Rhynern|WES|#1050b0|48;VfB Hilden|HIL|#d0d0d0|45;1. FC Köln II|12|#f01010|53;1. FC Bocholt|1|#b0b0b0|52;SV Bergisch Gladbach|BER|#f01030|48;VfL Bochum II|BOC2|#1050b0|52;SC Paderborn 07 II|PAD2|#1070b0|53;SG Wattenscheid 09|WAT|#d0d0d0|49;SV Rödinghausen|ROD|#107050|52;SC Wiedenbrück|WIE|#103090|50;Sportfreunde Lotte|SPO|#105090|52', 4], ['Regionalliga Südwest', 'SGV Freiberg|FRE|#1070d0|51;VfR Aalen|VFR|#d0d0d0|49;VfR Mannheim|VFR|#f03030|48;Stuttgarter Kickers|STU|#10b0f0|52;Kickers Offenbach|KIC|#f03010|52;SV Sandhausen|SAN|#301010|52;SC Freiburg II|FRE2|#909090|52;TSV Steinbach Haiger|STE|#1090d0|52;FC 08 Homburg|08|#d0f0d0|51;Eintracht Trier|EIN|#105090|51;KSV Hessen Kassel|HES|#d01030|51;FSV Frankfurt|FRA|#f01030|51;Eintracht Frankfurt II|EIN2|#f01010|50;1. FSV Mainz 05 II|12|#d01010|52;FC Astoria Walldorf|AST|#105090|50;1. FC Kaiserslautern II|12|#f01030|49;SSV Ulm 1846|SSV|#303030|54;Barockstadt Fulda-Lehnerz|BAR|#d01010|50', 4], ['Regionalliga Bayern', 'FC Memmingen|MEM|#d01010|50;TSV Buchbach|BUC|#b01010|50;SpVgg Unterhaching|UNT|#f03030|52;TSV 1860 München|186|#303030|55;FV Illertissen|FV|#103090|51;SpVgg Bayreuth|BAY|#f0f010|52;DJK Vilzing|VIL|#f0d010|51;VfB Eichstätt|EIC|#107030|49;Wacker Burghausen|WAC|#707070|51;1. FC Nürnberg II|12|#b01030|52;SC Eltersdorf|ELT|#109050|48;FC Augsburg II|AUG2|#d01010|52;FC Bayern München II|BAY2|#f01030|54;TSV Schwaben Augsburg|SCH|#303030|50;1. FC Schweinfurt 05|1|#109030|54;SpVgg Greuther Fürth II|GRE2|#30b050|51;SpVgg Ansbach|ANS|#505050|49;TSV Aubstadt|AUB|#707070|50;TSV Landsberg|LAN|#b01010|49', 4]],D:[['Bundesliga','FC Bayern München|FCB|#dc052d|91;Borussia Dortmund|BVB|#fde100|85;Bayer 04 Leverkusen|B04|#e32221|85;RB Leipzig|RBL|#dd0741|83;Eintracht Frankfurt|SGE|#1c1c1c|82;VfB Stuttgart|VFB|#e32219|81;SC Freiburg|SCF|#1c1c1c|78;Borussia Mönchengladbach|BMG|#1c1c1c|77;SV Werder Bremen|SVW|#1d9053|76;1. FSV Mainz 05|M05|#c3141e|76;FC Augsburg|FCA|#ba3733|74;TSG Hoffenheim|TSG|#1961b5|77;1. FC Union Berlin|FCU|#eb1923|75;1. FC Köln|KOE|#ed1c24|73;Hamburger SV|HSV|#0a3f86|73;FC Schalke 04|S04|#004d9d|74;SV Elversberg|SVE|#1c1c1c|70;SC Paderborn 07|SCP|#005ca9|70'],['2. Bundesliga','Holstein Kiel|KSV|#0e4c92|69;VfL Bochum|BOC|#005ca9|69;1. FC Kaiserslautern|FCK|#d0021b|66;Hertha BSC|BSC|#005ca9|67;Hannover 96|H96|#00a64f|67;Karlsruher SC|KSC|#0060a8|65;1. FC Nürnberg|FCN|#8b1a1a|66;SV Darmstadt 98|D98|#004e9e|66;SpVgg Greuther Fürth|SGF|#009a3d|64;Eintracht Braunschweig|EBS|#ffd700|63;Arminia Bielefeld|DSC|#005ca9|64;Dynamo Dresden|SGD|#ffd700|63;1. FC Magdeburg|FCM|#005ca9|64;VfL Wolfsburg|WOB|#65b32e|73;1. FC Heidenheim|FCH|#e30613|69;FC St. Pauli|STP|#6b4e3d|69;VfL Osnabrück|OSN|#5c2d91|62;Energie Cottbus|FCE|#e30613|61'],['3. Liga','Alemannia Aachen|AAC|#ffd700|58;MSV Duisburg|MSV|#005ca9|60;Fortuna Düsseldorf|F95|#d71920|63;Rot-Weiss Essen|RWE|#e30613|59;Sonnenhof Großaspach|SGS|#1c1c1c|53;TSV Havelse|HAV|#005ca9|53;TSG Hoffenheim II|TSG2|#1961b5|54;FC Ingolstadt|FCI|#e30613|59;Fortuna Köln|SCF|#e30613|55;Viktoria Köln|VIK|#e30613|56;Waldhof Mannheim|SVW|#005ca9|57;SV Meppen|SVM|#005ca9|55;Preußen Münster|SCM|#00843d|61;Jahn Regensburg|SSV|#e30613|58;Hansa Rostock|FCH|#005ca9|60;1. FC Saarbrücken|FCS|#005ca9|59;VfB Stuttgart II|VFB2|#e32219|54;SC Verl|SCV|#1c1c1c|57;SV Wehen Wiesbaden|SVWW|#e30613|58;Würzburger Kickers|FWK|#e30613|54']]},
{id:'FRA',n:'Frankreich',m:0.9,cl:3,el:2,up:2,D:[['Ligue 1','Paris Saint-Germain|PSG|#004170|90;Olympique Marseille|OM|#2faee0|82;AS Monaco|ASM|#e51b22|82;LOSC Lille|LOS|#e01e13|80;Olympique Lyon|OL|#1d3b8b|80;OGC Nice|NIC|#c8102e|78;RC Lens|RCL|#ffd700|78;RC Strasbourg|RCS|#009fe3|77;Stade Rennes|REN|#e13327|77;Stade Brest|SB29|#e30613|75;Toulouse FC|TFC|#5c2d91|75;AJ Auxerre|AJA|#004b8d|72;Angers SCO|SCO|#1c1c1c|71;Le Havre AC|HAC|#5fa6d8|71;FC Lorient|FCL|#f58113|70;Paris FC|PFC|#1c2a4e|71;ESTAC Troyes|ETR|#005ca9|70;Le Mans FC|LMF|#e30613|69'],['Ligue 2','Montpellier HSC|MHS|#f58113|68;AS Saint-Étienne|ASSE|#009a44|69;Stade de Reims|SDR|#e30613|68;EA Guingamp|EAG|#e30613|64;Pau FC|PAU|#ffd700|63;Stade Lavallois|LAV|#f58113|62;FC Annecy|ANN|#e30613|63;Grenoble Foot|GF38|#005ca9|62;Rodez AF|RAF|#c8102e|62;Red Star FC|RSF|#00843d|62;Clermont Foot|CF63|#8a1538|63;USL Dunkerque|USL|#005ca9|63;AS Nancy|ASN|#e30613|61;US Boulogne|USB|#e30613|60;FC Nantes|FCN|#fcd405|69;FC Metz|MET|#8a1538|68;Dijon FCO|DFCO|#c8102e|61;FC Sochaux|FCSM|#ffd700|62']]},
{id:'NED',n:'Niederlande',m:0.6,cl:2,el:2,up:2,D:[['Eredivisie','PSV|PSV|#ed1c24|81;Ajax|AJA|#d2122e|80;Feyenoord|FEY|#e31b23|80;AZ|AZ|#db0b1c|77;FC Twente|TWE|#e30613|75;FC Utrecht|UTR|#d71920|75;Go Ahead Eagles|GAE|#f5c400|72;NEC|NEC|#c8102e|72;sc Heerenveen|HEE|#005ca9|70;Sparta Rotterdam|SPA|#e30613|69;Fortuna Sittard|FOR|#ffd700|69;PEC Zwolle|PEC|#005ca9|68;FC Groningen|GRO|#00843d|69;Telstar|TEL|#e8e8e8|66;Excelsior|EXC|#e30613|66;Willem II|WII|#c8102e|67;ADO Den Haag|ADO|#00843d|67;SC Cambuur|CAM|#ffd700|66'],['Eerste Divisie','RKC Waalwijk|RKC|#ffd700|64;Almere City|ALM|#c8102e|63;De Graafschap|DGR|#005ca9|62;Roda JC|ROD|#ffd700|62;FC Dordrecht|DOR|#c8102e|60;Helmond Sport|HEL|#e8e8e8|60;MVV|MVV|#c8102e|59;VVV-Venlo|VVV|#ffd700|59;FC Den Bosch|DBO|#005ca9|60;TOP Oss|TOP|#c8102e|58;FC Emmen|EMM|#c8102e|60;Vitesse|VIT|#ffd700|61;Jong Ajax|JAJ|#d2122e|60;Jong PSV|JPS|#ed1c24|60;Jong AZ|JAZ|#db0b1c|59;Jong FC Utrecht|JUT|#d71920|58;FC Eindhoven|FCE|#005ca9|59;FC Volendam|VOL|#f58113|64;NAC Breda|NAC|#ffd700|65;Heracles Almelo|HER|#1c1c1c|65']]},
{id:'POR',n:'Portugal',m:0.6,cl:2,el:2,up:2,D:[['Liga Portugal','SL Benfica|SLB|#e2001a|82;FC Porto|FCP|#003da5|82;Sporting CP|SCP|#00824a|83;SC Braga|SCB|#e30613|77;Vitória Guimarães|VSC|#e8e8e8|73;Santa Clara|CDS|#c8102e|70;Famalicão|FAM|#005ca9|71;Estoril Praia|EST|#ffd700|69;Casa Pia|CPA|#1c1c1c|68;Gil Vicente|GIL|#c8102e|69;Moreirense|MOR|#00843d|68;Rio Ave|RAV|#00843d|68;FC Arouca|ARO|#ffd700|67;CD Nacional|NAC|#1c1c1c|66;Estrela Amadora|EAM|#c8102e|66;FC Alverca|ALV|#c8102e|65;CS Marítimo|MAR|#00843d|66;Académico Viseu|ACV|#1c1c1c|65'],['Liga Portugal 2','SC Farense|FAR|#1c1c1c|63;GD Chaves|CHV|#c8102e|62;FC Vizela|VIZ|#005ca9|62;Leixões SC|LEX|#c8102e|60;FC Penafiel|PEN|#c8102e|60;CD Feirense|FEI|#005ca9|60;SCU Torreense|TOR|#005ca9|60;Benfica B|SLB2|#e2001a|61;FC Porto B|FCP2|#003da5|61;Sporting CP B|SCP2|#00824a|60;Portimonense|PRT|#1c1c1c|61;União de Leiria|UDL|#e8e8e8|61;FC Felgueiras|FEL|#c8102e|59;Lusitânia Lourosa|LUS|#00843d|58;AFS|AFS|#c8102e|63;CD Tondela|TON|#ffd700|63;Académica|ACA|#1c1c1c|61;Amarante FC|AMA|#e8e8e8|58']]},
{id:'TUR',n:'Türkei',m:0.6,cl:1,el:2,up:3,D:[['Süper Lig','Galatasaray|GS|#a90432|82;Fenerbahçe|FB|#163962|81;Beşiktaş|BJK|#1c1c1c|78;Trabzonspor|TS|#a41d4a|75;Başakşehir|IBFK|#f58113|74;Samsunspor|SAM|#e30613|72;Göztepe|GOZ|#ffd700|71;Eyüpspor|EYP|#7b2e8f|69;Kasımpaşa|KAS|#005ca9|69;Konyaspor|KON|#00843d|69;Alanyaspor|ALA|#f58113|69;Çaykur Rizespor|RIZ|#00843d|68;Gaziantep FK|GAZ|#e30613|68;Gençlerbirliği|GEN|#e30613|67;Kocaelispor|KOC|#00843d|67;Erzurumspor|ERZ|#005ca9|66;Amedspor|AMD|#00843d|65;Çorum FK|COR|#e30613|65'],['1. Lig','Antalyaspor|ANT|#e30613|66;Bandırmaspor|BAN|#e30613|61;Batman Petrolspor|BAT|#005ca9|58;Bodrumspor|BOD|#00843d|62;Boluspor|BOL|#e30613|60;Bursaspor|BUR|#00843d|62;Esenler Erokspor|ERO|#ffd700|60;Fatih Karagümrük|FKG|#e30613|65;Iğdır FK|IGD|#005ca9|60;Kayserispor|KAY|#e30613|65;Keçiörengücü|KEC|#8a1538|59;Manisa FK|MAN|#1c1c1c|59;Mardin 1969|MAR|#ffd700|57;Muğlaspor|MUG|#005ca9|57;Pendikspor|PEN|#e30613|60;Sarıyer|SAR|#005ca9|58;Sivasspor|SIV|#e30613|63;Ümraniyespor|UMR|#e30613|59;Vanspor|VAN|#e30613|58;İstanbulspor|IST|#ffd700|60']]},
{id:'BEL',n:'Belgien',m:0.45,cl:1,el:2,up:2,D:[['Pro League','Club Brugge|CLU|#005ca9|79;Union Saint-Gilloise|USG|#ffd700|77;RSC Anderlecht|RSCA|#5c2d91|76;KRC Genk|GNK|#005ca9|75;KAA Gent|GNT|#005ca9|74;Royal Antwerp|ANT|#e30613|73;Standard Lüttich|STA|#e30613|71;KV Mechelen|KVM|#ffd700|70;KVC Westerlo|WES|#005ca9|69;Sporting Charleroi|CHA|#1c1c1c|69;Cercle Brügge|CER|#00843d|68;OH Leuven|OHL|#e8e8e8|68;Sint-Truiden|STV|#ffd700|67;Zulte Waregem|ZWA|#e30613|66;RAAL La Louvière|RAAL|#00843d|64;SK Beveren|BEV|#ffd700|66;KV Kortrijk|KVK|#e30613|66;Lommel SK|LOM|#00843d|65'],['Challenger Pro League','Beerschot|BEE|#5c2d91|63;Club NXT|NXT|#005ca9|56;FCV Dender|DEN|#e8e8e8|62;KAS Eupen|EUP|#e8e8e8|60;Francs Borains|FRB|#e30613|57;Jong Genk|JGK|#005ca9|55;Jong KAA Gent|JGT|#005ca9|55;KSC Hasselt|HAS|#e30613|55;Lierse SK|LIE|#ffd700|58;Sporting Lokeren|LOK|#1c1c1c|58;Patro Eisden Maasmechelen|PAT|#e8e8e8|58;RFC Liège|RFC|#e30613|58;RSCA Futures|RSCF|#5c2d91|55;RFC Seraing|SER|#e30613|57;RE Virton|VIR|#e8e8e8|55']]},
{id:'SCO',n:'Schottland',m:0.45,cl:0,el:1,up:1,D:[['Premiership','Celtic|CEL|#018749|77;Rangers|RAN|#1b458f|75;Heart of Midlothian|HEA|#8a1538|70;Hibernian|HIB|#00843d|68;Aberdeen|ABE|#e30613|67;Motherwell|MOT|#f58113|65;Dundee United|DUN|#f58113|65;St Mirren|STM|#1c1c1c|64;Kilmarnock|KIL|#005ca9|64;Dundee|DND|#1c2a4e|63;Falkirk|FAL|#1c2a4e|62;St Johnstone|STJ|#005ca9|63'],['Championship (SCO)','Arbroath|ARB|#8a1538|54;Ayr United|AYR|#e8e8e8|57;Dunfermline Athletic|DUN|#1c1c1c|58;Greenock Morton|MOR|#005ca9|56;Inverness Caledonian Thistle|ICT|#005ca9|56;Livingston|LIV|#ffd700|61;Partick Thistle|PAR|#ffd700|59;Queen’s Park|QP|#e8e8e8|56;Raith Rovers|RAI|#005ca9|57;Stenhousemuir|STE|#8a1538|52']]},
{id:'AUT',n:'Österreich',m:0.4,cl:0,el:1,up:1,D:[['Bundesliga (AUT)','Red Bull Salzburg|RBS|#e8e8e8|76;SK Rapid Wien|SCR|#00843d|72;FK Austria Wien|FAK|#5c2d91|71;SK Sturm Graz|STU|#1c1c1c|73;LASK|LASK|#1c1c1c|72;Wolfsberger AC|WAC|#1c1c1c|68;Grazer AK|GAK|#e30613|65;SCR Altach|ALT|#1c1c1c|64;SV Ried|RIE|#00843d|64;TSV Hartberg|TSV|#005ca9|65;WSG Tirol|WSG|#00843d|64;SC Austria Lustenau|LUS|#00843d|62'],['2. Liga (AUT)','Admira Wacker|ADM|#1c1c1c|60;SKU Amstetten|AMS|#005ca9|57;Young Violets Austria Wien|YV|#5c2d91|55;FC Blau-Weiß Linz|BWL|#005ca9|63;FC Liefering|LIE|#e30613|58;FC Wacker Innsbruck|WIN|#00843d|60;First Vienna FC|FVI|#ffd700|58;Floridsdorfer AC|FAC|#005ca9|58;SV Austria Salzburg|ASB|#5c2d91|55;Kapfenberger SV|KSV|#e30613|56;Schwarz-Weiß Bregenz|SWB|#1c1c1c|55;SK Rapid Wien II|RAP2|#00843d|55;ASK Voitsberg|VOI|#005ca9|54;SK Sturm Graz II|STU2|#1c1c1c|55;FC Hertha Wels|WEL|#005ca9|54;SKN St. Pölten|STP|#005ca9|60']]},
{id:'SUI',n:'Schweiz',m:0.45,cl:0,el:2,up:1,D:[['Super League (SUI)','BSC Young Boys|YB|#ffd700|74;FC Basel|FCB|#e30613|74;FC Lugano|LUG|#1c1c1c|71;FC St. Gallen|FCSG|#00843d|69;FC Zürich|FCZ|#e8e8e8|68;FC Luzern|FCL|#005ca9|68;Servette FC|SFC|#8a1538|69;FC Sion|SIO|#e30613|66;FC Lausanne-Sport|LS|#005ca9|67;FC Thun|THU|#e30613|67;Grasshopper Club Zürich|GCZ|#005ca9|65;FC Vaduz|VAD|#e30613|62'],['Challenge League','Étoile Carouge|ETC|#00843d|56;FC Stade Nyonnais|NYO|#e30613|55;SC Kriens|KRI|#e30613|55;Yverdon Sport|YVE|#00843d|60;FC Winterthur|WIN|#e30613|62;Neuchâtel Xamax|NEX|#e30613|58;FC Aarau|AAR|#1c1c1c|60;FC Wil|WIL|#e30613|56;FC Rapperswil-Jona|RAP|#005ca9|55;Stade Lausanne-Ouchy|SLO|#005ca9|57']]},
{id:'GRE',n:'Griechenland',m:0.4,cl:1,el:1,up:0,D:[['Super League (GRE)','Olympiacos|OLY|#e30613|79;PAOK|PAOK|#1c1c1c|77;AEK Athen|AEK|#ffd700|77;Panathinaikos|PAO|#00843d|76;Aris Thessaloniki|ARIS|#ffd700|71;OFI Kreta|OFI|#1c1c1c|68;Atromitos|ATR|#005ca9|66;Asteras Tripolis|AST|#ffd700|66;Panetolikos|PAN|#ffd700|65;Levadiakos|LEV|#00843d|65;Volos NPS|VOL|#005ca9|64;AE Kifisia|KIF|#005ca9|63;Iraklis|IRA|#005ca9|64;Kalamata|KAL|#1c1c1c|62']]},
{id:'DEN',n:'Dänemark',m:0.4,cl:0,el:2,up:2,up2:2,X:[['2. division (DEN)', 'B.93|B|#103050|50;Brabrand IF|BRA|#1090d0|46;FA 2000|FA|#105090|45;FC Roskilde|ROS|#5070b0|49;Fremad Amager|FRE|#305090|49;HIK|HIK|#103050|51;Middelfart BK|MID|#105070|49;Næstved BK|NST|#509050|49;Nykøbing FC|NYK|#1090d0|47;Skive IK|SKI|#f0f050|48;Thisted FC|THI|#1050b0|47;VSK Aarhus|VSK|#1070b0|46', 3]],D:[['Superliga (DEN)','FC København|FCK|#e8e8e8|74;FC Midtjylland|FCM|#1c1c1c|74;Brøndby IF|BIF|#ffd700|71;AGF|AGF|#e8e8e8|71;FC Nordsjælland|FCN|#e30613|70;Randers FC|RFC|#005ca9|66;Silkeborg IF|SIF|#e30613|67;Viborg FF|VFF|#00843d|66;OB|OB|#005ca9|66;SønderjyskE|SJE|#005ca9|64;Lyngby BK|LBK|#005ca9|64;AC Horsens|ACH|#ffd700|63'],['1. Division (DEN)','AaB|AAB|#e30613|64;Aarhus Fremad|AAF|#1c1c1c|57;AB Gladsaxe|AB|#00843d|56;Esbjerg fB|EFB|#005ca9|60;FC Fredericia|FRE|#e30613|59;Hillerød Fodbold|HIL|#005ca9|56;Hobro IK|HOB|#ffd700|57;Hvidovre IF|HVI|#e30613|58;HB Køge|KOE|#005ca9|57;Kolding IF|KOL|#e8e8e8|57;Vejle BK|VEJ|#e30613|62;Vendsyssel FF|VEN|#005ca9|57']]},
{id:'POL',n:'Polen',m:0.4,cl:0,el:1,up:3,D:[['Ekstraklasa','Lech Poznań|LPO|#005ca9|71;Legia Warschau|LEG|#00843d|71;Raków Częstochowa|RCZ|#e30613|70;Jagiellonia Białystok|JAG|#ffd700|69;Pogoń Szczecin|POG|#005ca9|67;Górnik Zabrze|GZA|#e30613|67;Cracovia|CRA|#e30613|65;GKS Katowice|GKS|#ffd700|65;Korona Kielce|KOR|#ffd700|64;Motor Lublin|MOT|#ffd700|64;Piast Gliwice|PIA|#005ca9|65;Radomiak Radom|RAD|#00843d|64;Widzew Łódź|WID|#e30613|66;Zagłębie Lubin|ZAG|#f58113|64;Wisła Płock|WPL|#005ca9|64;Wisła Kraków|WKR|#e30613|65;Śląsk Wrocław|SLA|#00843d|64;Wieczysta Kraków|WIE|#ffd700|62'],['I liga','Arka Gdynia|ARK|#ffd700|62;Bruk-Bet Termalica Nieciecza|TER|#f58113|61;Chrobry Głogów|CHR|#f58113|56;Lechia Gdańsk|LGD|#00843d|63;ŁKS Łódź|LKS|#e30613|59;Miedź Legnica|MIE|#00843d|59;Odra Opole|ODR|#005ca9|56;Podbeskidzie Bielsko-Biała|POD|#e30613|57;Pogoń Grodzisk Mazowiecki|PGR|#00843d|55;Pogoń Siedlce|PSI|#005ca9|55;Polonia Bytom|PBY|#005ca9|56;Polonia Warschau|PWA|#1c1c1c|57;Puszcza Niepołomice|PUS|#00843d|58;Ruch Chorzów|RUC|#005ca9|58;Stal Mielec|STM|#005ca9|58;Stal Rzeszów|STR|#005ca9|56;Unia Skierniewice|UNI|#e30613|54;Warta Poznań|WAR|#00843d|56']]},
{id:'CZE',n:'Tschechien',m:0.35,cl:0,el:1,up:2,D:[['Chance Liga','Slavia Prag|SLA|#e30613|75;Sparta Prag|SPA|#8a1538|74;Viktoria Plzeň|PLZ|#e30613|72;Baník Ostrava|BAN|#005ca9|68;Mladá Boleslav|MBO|#005ca9|66;SK Artis Brno|ART|#1c1c1c|60;Sigma Olomouc|SIG|#005ca9|66;Slovan Liberec|LIB|#005ca9|66;FK Jablonec|JAB|#00843d|65;FC Zbrojovka Brno|BRN|#e30613|63;FK Teplice|TEP|#ffd700|64;FC Hradec Králové|HKR|#1c1c1c|64;FK Pardubice|PAR|#e30613|63;1. FC Slovácko|SLO|#e30613|64;Bohemians Prag 1905|BOH|#00843d|63;FC Zlín|ZLN|#ffd700|62'],['Fortuna Národní Liga','1. SK Prostějov|PRO|#1c1c1c|54;Arsenal Česká Lípa|ARS|#e30613|52;Baník Ostrava B|BAN2|#005ca9|53;FK Dukla Prag|DUK|#ffd700|60;1. FK Příbram|PRI|#005ca9|56;FK Viktoria Žižkov|ZIZ|#e30613|55;Hanácká Slavia Kroměříž|HSK|#e30613|52;SK Kladno|KLA|#005ca9|53;MFK Karviná|KAR|#00843d|58;SFC Opava|OPA|#ffd700|56;Slavia Prag B|SLA2|#e30613|54;FC Silon Táborsko|TAB|#005ca9|57;FK Fotbal Třinec|TRI|#005ca9|54;FC Sellier & Bellot Vlašim|VLA|#005ca9|54;FC Vysočina Jihlava|JIH|#ffd700|57;FK Ústí nad Labem|UST|#005ca9|55']]},
{id:'CRO',n:'Kroatien',m:0.3,cl:0,el:1,up:0,D:[['HNL','Dinamo Zagreb|DIN|#005ca9|74;Hajduk Split|HAJ|#e8e8e8|71;HNK Rijeka|RIJ|#e8e8e8|70;NK Osijek|OSI|#005ca9|65;NK Varaždin|VAR|#005ca9|64;NK Istra 1961|IST|#ffd700|64;NK Lokomotiva|LOK|#005ca9|63;HNK Gorica|GOR|#e30613|63;NK Slaven Belupo|SLB|#e30613|62;NK Rudeš|RUD|#ffd700|61']]},
{id:'NOR',n:'Norwegen',m:0.2,cl:0,el:0,up:2,up2:2,X:[['OBOS-ligaen', 'Kongsvinger|KON|#3090d0|55;Stabæk|STA|#103050|56;Odd|ODD|#d0d0d0|56;Bryne|BRY|#109030|56;Ranheim|RAN|#103070|55;Egersund|EGE|#f0d010|55;Strømmen|STR|#d03050|54;Hødd|HDD|#b0b0d0|55;Lyn|LYN|#105090|55;Moss|MOS|#f0f010|55;Sandnes Ulf|SAN|#70b0d0|55;Sogndal|SOG|#303030|55;Aalesund|AAL|#d09030|55;IK Start|STA|#1070b0|57;Jerv|JER|#f0d010|54;Eidsvold Turn|EID|#105090|52', 2], ['2. divisjon Avd. 1', 'Åsane|ASA|#f07010|49;Sandviken|SAN|#f01010|45;Sotra|SOT|#301010|47;Arendal|ARE|#101030|47;Pors|POR|#909070|46;Brattvåg|BRA|#1070b0|47;Træff|TRF|#107030|47;Notodden|NOT|#3070b0|45;Hønefoss|HNE|#309030|47;Mjøndalen|MJN|#703010|48;Bjarg|BJA|#f01010|45;Volda|VOL|#105090|43;Os|OS|#f0f010|44;Madla|MAD|#105090|43', 3], ['2. divisjon Avd. 2', 'Raufoss|RAU|#f0f010|48;Rana|RAN|#101050|47;Levanger|LEV|#b0b0b0|47;Kvik Halden|KVI|#305090|44;Grorud|GRO|#f0f010|46;Lørenskog|LRE|#3050b0|45;Stjørdals-Blink|STJ|#d0d010|47;Tromsdalen|TRO|#1090d0|48;Junkeren|JUN|#1070b0|45;Skeid|SKE|#f0f010|48;Kjelsås|KJE|#103070|47;Lillehammer|LIL|#101030|43;Asker|ASK|#105090|45;Fløya|FLY|#70b090|44', 3]],D:[['Eliteserien','Bodø/Glimt|BOD|#ffd700|74;Molde|MOL|#005ca9|70;Brann|BRA|#e30613|70;Rosenborg|RBK|#e8e8e8|69;Viking|VIK|#005ca9|69;Tromsø|TIL|#e30613|67;Vålerenga|VIF|#005ca9|66;Lillestrøm|LSK|#ffd700|66;Fredrikstad|FFK|#e30613|64;Sarpsborg 08|S08|#005ca9|65;Sandefjord|SAN|#005ca9|63;HamKam|HAM|#00843d|63;Kristiansund|KBK|#005ca9|62;KFUM Oslo|KFU|#005ca9|62;Strømsgodset|SIF|#0b3d91|62;FK Haugesund|FKH|#003c8f|61']]},
{id:'SWE',n:'Schweden',m:0.2,cl:0,el:0,up:2,X:[['Superettan', 'Varbergs BoIS|VAR|#109050|56;Östersunds FK|OST|#d0b010|55;Landskrona BoIS|LAN|#505050|56;IK Oddevold|ODD|#105090|56;Östers IF|OST|#1070b0|58;Sandvikens IF|SAN|#f01010|56;United Nordic|UNI|#901010|54;IFK Värnamo|IFK|#90b0d0|58;Helsingborgs IF|HEL|#f01010|57;Ljungskile SK|LJU|#101050|55;Örebro SK|ORE|#105030|56;Norrby IF|NOR|#1070b0|54;Degerfors IF|DEG|#b01010|58;Halmstads BK|HAL|#105090|57;FC Stockholm|STO|#b0b0b0|55;Trelleborgs FF|TRE|#1070b0|55', 2]],D:[['Allsvenskan','Malmö FF|MFF|#6cabdd|71;Djurgårdens IF|DIF|#005ca9|69;Hammarby IF|HIF|#00843d|69;BK Häcken|BKH|#ffd700|68;AIK|AIK|#1c1c1c|68;IF Elfsborg|IFE|#ffd700|67;IK Sirius|SIR|#005ca9|66;Mjällby AIF|MAIF|#ffd700|66;IFK Göteborg|IFKG|#005ca9|65;GAIS|GAIS|#00843d|64;IF Brommapojkarna|BP|#e30613|63;Kalmar FF|KFF|#e30613|63;Västerås SK|VSK|#00843d|62;Örgryte IS|OIS|#e30613|61;IFK Norrköping|IFK|#003b7b|62;Falkenbergs FF|FFF|#ffd200|58']]},
{id:'FIN',n:'Finnland',m:0.18,cl:0,el:0,up:1,X:[['Ykkösliiga', 'IFK Mariehamn|IFK|#105090|51;Tampere United|TAM|#107030|45;RoPS|ROP|#1050b0|47;PK-35|PK|#909090|47;FC Haka|HAK|#303030|50;Jippo|JIP|#f01010|48;JäPS|JAP|#103070|47;EIF|EIF|#109050|49;MP|MP|#1010b0|47;HJK Klubi 04|HJK|#1070d0|48', 2]],D:[['Veikkausliiga','HJK|HJK|#005ca9|63;KuPS|KUPS|#ffd700|63;FC Inter Turku|INT|#1c1c1c|62;SJK|SJK|#1c1c1c|61;Ilves|ILV|#ffd700|60;IF Gnistan|GNI|#e30613|58;AC Oulu|ACO|#1c1c1c|58;VPS|VPS|#1c1c1c|58;FF Jaro|JAR|#00843d|57;TPS|TPS|#1c1c1c|57;FC Lahti|LAH|#1c1c1c|57;KTP Kotka|KTP|#00843d|55']]},
{id:'ISL',n:'Island',m:0.12,cl:0,el:0,up:2,up2:2,X:[['1. deild karla', 'KA Akureyri|KAA|#1090d0|54;ÍBV|IBV|#d0d0d0|53;Fylkir|FYL|#303030|53;HK|HK|#d03010|52;Njarðvík|NJA|#1070b0|52;Leiknir Reykjavík|LEI|#1050b0|50;ÍR|IR|#103090|49;Grótta|GRO|#101070|49;Vestri|VES|#103050|54;Völsungur|VOL|#30b050|49;Haukar|HAU|#f03030|47;Selfoss|SEL|#b03030|51', 2],['2. deild karla', 'Kári|KAR|#103090|46;Dalvík/Reynir|DAL|#105090|47;Víkingur Ólafsvík|VIK|#305090|46;Fjölnir|FJO|#1070b0|48;KFA|KFA|#f01010|49;Kormákur/Hvöt|KOR|#303030|45;Magni|MAG|#303030|44;Þróttur Vogum|ROT|#f07030|47;Grindavík|GRI|#103090|48;Ægir|GIR|#303090|46;Víðir|VII|#101070|45;KH|KH|#f03030|43', 3]],D:[['Besta deild','Víkingur Reykjavík|VIK|#e30613|60;Breiðablik|BRE|#00843d|60;Valur|VAL|#e30613|59;KR Reykjavík|KR|#e8e8e8|59;Stjarnan|STJ|#005ca9|58;FH|FH|#1c1c1c|58;Fram|FRA|#005ca9|56;ÍA|IA|#ffd700|56;Afturelding|AFT|#e30613|54;Þróttur Reykjavík|ÞRÓ|#c8102e|54;Þór Akureyri|THO|#e30613|54;Keflavík|KEF|#005ca9|54']]},
{id:'IRL',n:'Irland',m:0.15,cl:0,el:0,up:0,D:[['Premier Division (IRL)','Shamrock Rovers|SHA|#00843d|62;Shelbourne|SHE|#e30613|60;Derry City|DER|#e30613|60;St Patrick’s Athletic|STP|#e30613|59;Bohemians|BOH|#e30613|59;Galway United|GAL|#8a1538|57;Cork City|COR|#00843d|56;UCD|UCD|#005ca9|54;Waterford|WAT|#005ca9|56;Dundalk|DUN|#e8e8e8|56']]},
{id:'NIR',n:'Nordirland',m:0.12,cl:0,el:0,up:0,D:[['NIFL Premiership','Larne|LAR|#e30613|58;Linfield|LIN|#005ca9|58;Glentoran|GLE|#00843d|57;Coleraine|COL|#005ca9|56;Cliftonville|CLI|#e30613|56;Crusaders|CRU|#e30613|55;Carrick Rangers|CAR|#ffd700|53;Portadown|POR|#e30613|53;Ballymena United|BAL|#e8e8e8|53;Bangor|BAN|#ffd700|52;Dungannon Swifts|DUN|#ffd700|53;Limavady United|LIM|#005ca9|51']]},
{id:'UKR',n:'Ukraine',m:0.25,cl:1,el:0,up:0,D:[['Premjer-Liha','Schachtar Donezk|SHA|#f58113|72;Dynamo Kyjiw|DYN|#e8e8e8|71;Polissja Schytomyr|POL|#ffd700|66;Krywbas Krywyj Rih|KRY|#e30613|64;Karpaty Lwiw|KAR|#00843d|64;LNZ Tscherkassy|LNZ|#5c2d91|64;Sorja Luhansk|ZOR|#1c1c1c|63;Kolos Kowaliwka|KOL|#00843d|62;Obolon Kyjiw|OBO|#005ca9|61;FK Charkiw|KHA|#ffd700|62;Weres Riwne|VER|#00843d|61;Epizentr Kamjanez-Podilskyj|EPI|#ffd700|60;FK Kudriwka|KUD|#005ca9|59;Bukowyna Tscherniwzi|BUK|#1c1c1c|59;Tschornomorez Odesa|CHO|#005ca9|61;Lywyj Bereh Kyjiw|LBK|#005ca9|59']]},
{id:'ROU',n:'Rumänien',m:0.25,cl:0,el:0,up:0,D:[['Superliga (ROU)','Universitatea Craiova|UCV|#005ca9|69;FCSB|FCSB|#e30613|69;CFR Cluj|CFR|#8a1538|68;Rapid Bukarest|RAP|#8a1538|67;Dinamo Bukarest|DIN|#e30613|66;Universitatea Cluj|UCJ|#1c1c1c|65;Farul Constanța|FAR|#005ca9|65;Petrolul Ploiești|PET|#ffd700|62;Oțelul Galați|OTE|#e30613|62;UTA Arad|UTA|#e30613|62;FC Botoșani|BOT|#e30613|61;FK Csíkszereda|CSI|#005ca9|60;Argeș Pitești|ARG|#5c2d91|61;Corvinul Hunedoara|COR|#e30613|60;FC Voluntari|VOL|#ffd700|60;Sepsi OSK|SEP|#e30613|61']]},
{id:'SRB',n:'Serbien',m:0.22,cl:0,el:0,up:0,D:[['SuperLiga (SRB)','Roter Stern Belgrad|CZV|#e30613|72;Partizan Belgrad|PAR|#1c1c1c|69;Vojvodina Novi Sad|VOJ|#e30613|65;FK Novi Pazar|NPZ|#e30613|62;Čukarički|CUK|#1c1c1c|63;Radnički Niš|RAD|#e30613|61;OFK Beograd|OFK|#005ca9|61;IMT Beograd|IMT|#005ca9|59;Železničar Pančevo|ZEL|#005ca9|60;Mladost Lučani|MLA|#e30613|59;Radnik Surdulica|SUR|#005ca9|59;Radnički 1923|R23|#e30613|59;FK Zemun|ZEM|#005ca9|58;FK Mačva Šabac|MAC|#ffd700|58']]},
{id:'HUN',n:'Ungarn',m:0.25,cl:0,el:0,up:0,D:[['NB I','Ferencváros|FTC|#00843d|71;ETO Győr|ETO|#00843d|66;Debreceni VSC|DVSC|#e30613|64;Paksi FC|PAK|#00843d|64;Puskás Akadémia|PUS|#005ca9|64;Zalaegerszeg|ZTE|#005ca9|62;Újpest|UJP|#5c2d91|63;Kisvárda|KIS|#e30613|61;MTK Budapest|MTK|#005ca9|62;Nyíregyháza|NYI|#005ca9|60;Budapest Honvéd|HON|#e30613|61;Vasas|VAS|#e30613|60']]},
{id:'BUL',n:'Bulgarien',m:0.15,cl:0,el:0,up:0,D:[['Parva Liga','Ludogorez Rasgrad|LUD|#00843d|69;Lewski Sofia|LEV|#005ca9|67;ZSKA Sofia|CSKA|#e30613|65;ZSKA 1948 Sofia|C48|#e30613|62;Tscherno More Warna|CHM|#005ca9|61;Lokomotiv Plowdiw|LPL|#1c1c1c|60;Botew Plowdiw|BPL|#ffd700|60;Arda Kardschali|ARD|#005ca9|60;Spartak Warna|SPV|#005ca9|58;Slawia Sofia|SLA|#e8e8e8|58;Lokomotiv Sofia|LSO|#e30613|58;Botew Wraza|BVR|#ffd700|57;Septemwri Sofia|SEP|#e30613|57;Dunaw Russe|DUN|#005ca9|56']]},
{id:'SVK',n:'Slowakei',m:0.15,cl:0,el:0,up:0,D:[['Niké liga','Slovan Bratislava|SLO|#005ca9|67;Spartak Trnava|TRN|#e30613|63;MŠK Žilina|ZIL|#ffd700|62;DAC Dunajská Streda|DAC|#ffd700|63;MFK Ružomberok|RUZ|#ffd700|60;Zemplín Michalovce|MIC|#005ca9|59;Železiarne Podbrezová|POD|#e30613|60;MFK Skalica|SKA|#005ca9|58;KFC Komárno|KOM|#005ca9|58;AS Trenčín|TRE|#e8e8e8|59;FC Košice|KOS|#ffd700|59;Dukla Banská Bystrica|DUK|#e30613|57']]},
{id:'SVN',n:'Slowenien',m:0.12,cl:0,el:0,up:0,D:[['PrvaLiga','NK Celje|CEL|#ffd700|62;NK Maribor|MAR|#8a1538|62;Olimpija Ljubljana|OLI|#00843d|62;FC Koper|KOP|#ffd700|59;NK Bravo|BRA|#e8e8e8|58;NŠ Mura|MUR|#1c1c1c|57;Nafta Lendava|NAF|#ffd700|55;NK Aluminij|ALU|#005ca9|56;NK Radomlje|RAD|#ffd700|55;NK Brinje Grosuplje|BRI|#005ca9|53']]},
{id:'RUS',n:'Russland',m:0.6,cl:0,el:0,up:0,D:[['Premjer-Liga (RUS)','Zenit St. Petersburg|ZEN|#005ca9|76;FK Krasnodar|KRA|#00843d|74;Spartak Moskau|SPA|#e30613|72;Lokomotive Moskau|LOK|#e30613|71;ZSKA Moskau|CSKA|#e30613|71;Dynamo Moskau|DYN|#005ca9|70;Rubin Kasan|RUB|#8a1538|66;FK Rostow|ROS|#ffd700|66;Achmat Grosny|AKH|#00843d|65;Krylja Sowetow Samara|KRY|#005ca9|65;Dynamo Machatschkala|DMA|#005ca9|64;Akron Toljatti|AKR|#1c1c1c|64;Baltika Kaliningrad|BAL|#005ca9|64;Fakel Woronesch|FAK|#005ca9|62;Rodina Moskau|ROD|#e30613|62;FK Orenburg|ORE|#005ca9|62']]},
{id:'ISR',n:'Israel',m:0.2,cl:0,el:0,up:0,D:[['Ligat haAl','Maccabi Tel Aviv|MTA|#e8e8e8|66;Hapoel Beer Sheva|HBS|#ffd700|65;Maccabi Haifa|MHA|#8a1538|65;Beitar Jerusalem|BEI|#ffd700|64;Hapoel Tel Aviv|HTA|#f58113|62;Hapoel Haifa|HHA|#005ca9|60;Maccabi Netanya|MNE|#e30613|60;Bnei Sakhnin|SAK|#1c1c1c|58;Hapoel Jerusalem|HJE|#1c1c1c|59;Hapoel Petah Tikva|HPT|#e30613|59;Maccabi Petah Tikva|MPT|#5c2d91|58;Hapoel Ramat Gan|HRG|#f58113|57;Ironi Kiryat Shmona|IKS|#e8e8e8|57;Ironi Tiberias|TIB|#e8e8e8|57']]},
{id:'CYP',n:'Zypern',m:0.15,cl:0,el:0,up:0,D:[['Cyta Championship','Pafos FC|PAF|#f58113|64;Omonia Nikosia|OMO|#005ca9|63;APOEL Nikosia|APO|#8a1538|62;AEK Larnaka|AEK|#f58113|62;Aris Limassol|ARI|#5c2d91|61;Apollon Limassol|APL|#8a1538|60;Anorthosis Famagusta|ANO|#8a1538|59;AEL Limassol|AEL|#1c1c1c|57;Omonia 29M|O29|#8a1538|54;Omonia Aradippou|OAR|#e8e8e8|54;Olympiakos Nikosia|OLY|#8a1538|54;Nea Salamis Famagusta|NSA|#ffd700|55;Karmiotissa|KAR|#f58113|53;Krasava Ypsonas|KRA|#f58113|53']]},
{id:'BIH',n:'Bosnien-Herzegowina',m:0.08,cl:0,el:0,up:0,D:[['Premijer Liga BiH','Zrinjski Mostar|ZRI|#5c2d91|61;Borac Banja Luka|BOR|#00843d|61;FK Sarajevo|SAR|#00843d|59;Željezničar Sarajevo|ZEL|#f58113|58;Velež Mostar|VEL|#8a1538|57;Široki Brijeg|SIR|#1c1c1c|56;Čelik Zenica|CEL|#5c2d91|54;Sloga Doboj|SLO|#005ca9|54;BSK Banja Luka|BSK|#e30613|53;Radnik Bijeljina|RAD|#e8e8e8|54']]},
{id:'MNE',n:'Montenegro',m:0.05,cl:0,el:0,up:0,D:[['Prva CFL','Budućnost Podgorica|BUD|#005ca9|56;Dečić Tuzi|DEC|#5c2d91|54;Sutjeska Nikšić|SUT|#e8e8e8|54;Mornar Bar|MOR|#e8e8e8|52;Jezero Plav|JEZ|#ffd700|51;Petrovac|PET|#5c2d91|51;Arsenal Tivat|ARS|#e8e8e8|51;Bokelj Kotor|BOK|#1c1c1c|50;Mladost Donja Gorica|MDG|#5c2d91|51;Otrant-Olympic Ulcinj|OTR|#00843d|50']]},
{id:'MKD',n:'Nordmazedonien',m:0.05,cl:0,el:0,up:0,D:[['Prva Liga MKD','Shkëndija|SHK|#e30613|56;Vardar Skopje|VAR|#e30613|55;Struga|STR|#e8e8e8|55;Sileks|SIL|#00843d|51;Bregalnica Štip|BRE|#f58113|51;Tikvesh|TIK|#8a1538|50;Arsimi|ARS|#e30613|49;Bashkimi|BAS|#e8e8e8|49;FK Skopje|SKO|#ffd700|49;Shkëndija 77|S77|#00843d|48']]},
{id:'ALB',n:'Albanien',m:0.05,cl:0,el:0,up:0,D:[['Kategoria Superiore','Egnatia|EGN|#e8e8e8|55;KF Tirana|TIR|#8a1538|55;Partizani Tirana|PAR|#f58113|55;Vllaznia Shkodër|VLL|#ffd700|55;Dinamo City|DIN|#ffd700|54;Teuta Durrës|TEU|#005ca9|53;Elbasani|ELB|#1c1c1c|52;Laçi|LAC|#00843d|52;Skënderbeu Korçë|SKE|#1c1c1c|52;Vora|VOR|#ffd700|51']]},
{id:'KOS',n:'Kosovo',m:0.04,cl:0,el:0,up:0,D:[['Superliga e Kosovës','Drita|DRI|#8a1538|54;Ballkani|BAL|#ffd700|55;Prishtina|PRI|#005ca9|53;Llapi|LLA|#1c1c1c|52;Malisheva|MAL|#1c1c1c|51;Gjilani|GJI|#8a1538|51;Dukagjini|DUK|#00843d|51;Feronikeli|FER|#e30613|50;Vushtrria|VUS|#ffd700|49;Drenica|DRE|#e8e8e8|49']]},
{id:'GEO',n:'Georgien',m:0.06,cl:0,el:0,up:0,D:[['Erovnuli Liga','Dinamo Tiflis|DIN|#ffd700|57;Iberia 1999|IBE|#e8e8e8|57;Torpedo Kutaissi|TOR|#f58113|56;Dila Gori|DIL|#5c2d91|56;Dinamo Batumi|DBA|#5c2d91|56;Rustavi|RUS|#8a1538|53;Samgurali Zqaltubo|SAM|#00843d|53;Spaeri|SPA|#8a1538|52;Gagra|GAG|#e30613|52;Meshakhte|MES|#e30613|51']]},
{id:'ARM',n:'Armenien',m:0.05,cl:0,el:0,up:0,D:[['Bardsragujn chumb','Noah|NOA|#ffd700|57;Ararat-Armenia|AAR|#005ca9|56;Pjunik Jerewan|PYU|#5c2d91|55;Urartu|URA|#00843d|54;Alaschkert|ALA|#00843d|53;Ararat Jerewan|ARA|#00843d|52;Schirak|SHI|#005ca9|51;Van|VAN|#1c1c1c|51;Gandzasar|GAN|#ffd700|51;BKMA|BKM|#ffd700|50;Syunik|SYU|#1c1c1c|50;Sardarapat|SAR|#1c1c1c|49']]},
{id:'AZE',n:'Aserbaidschan',m:0.12,cl:0,el:0,up:0,D:[['Premyer Liqa','Qarabağ|QAR|#e8e8e8|65;Neftçi Baku|NEF|#e8e8e8|59;Sabah|SAB|#5c2d91|59;Zirə|ZIR|#005ca9|57;Turan Tovuz|TUR|#ffd700|56;Araz-Naxçıvan|ARA|#1c1c1c|56;Sumqayıt|SUM|#1c1c1c|55;Kəpəz|KEP|#ffd700|53;Qəbələ|QEB|#005ca9|54;Şamaxı|SAM|#5c2d91|53;İmişli|IMI|#1c1c1c|52;Şafa Baku|SAF|#005ca9|52']]},
{id:'KAZ',n:'Kasachstan',m:0.12,cl:0,el:0,up:0,D:[['Premjer-Liga (KAZ)','Astana|AST|#5c2d91|60;Qairat Almaty|QAI|#e30613|61;Tobol Qostanai|TOB|#5c2d91|58;Aqtöbe|AQT|#00843d|58;Ordabasy|ORD|#005ca9|57;Elimai Semei|ELI|#005ca9|56;Atyrau|ATY|#e30613|54;Zhenis Astana|ZHE|#00843d|54;Kyzylzhar|KYZ|#ffd700|54;Zhetysu|ZHT|#e8e8e8|53;Okzhetpes|OKZ|#8a1538|52;Qaisar|QSR|#e8e8e8|53;Kaspiy Aktau|KAS|#e30613|52;Ulytau|ULY|#f58113|52;Irtysch Pawlodar|IRT|#8a1538|52;Altai|ALT|#f58113|51']]},
{id:'BLR',n:'Belarus',m:0.08,cl:0,el:0,up:0,D:[['Wyschejschaja Liha','Dinamo Minsk|DIN|#00843d|56;BATE Baryssau|BAT|#e30613|55;Neman Grodno|NEM|#ffd700|53;Torpedo-BelAZ Schodsina|TOR|#1c1c1c|53;FK Minsk|MIN|#005ca9|52;Isloch|ISL|#ffd700|52;Slavia Masyr|SLA|#5c2d91|52;Dnepr Mogiljow|DNE|#ffd700|51;Gomel|GOM|#e30613|52;Dinamo Brest|DBR|#00843d|52;Maxline Witebsk|MAX|#1c1c1c|52;Witebsk|VIT|#f58113|51;Arsenal Dsjarschynsk|ARS|#f58113|51;Naftan|NAF|#f58113|50;Belshina Babrujsk|BEL|#5c2d91|49;Baranowitschi|BAR|#e8e8e8|49']]},
{id:'MDA',n:'Moldau',m:0.05,cl:0,el:0,up:0,D:[['Super Liga (MDA)','Sheriff Tiraspol|SHE|#e8e8e8|58;Petrocub Hîncești|PET|#ffd700|55;Zimbru Chișinău|ZIM|#e8e8e8|54;Milsami Orhei|MIL|#005ca9|53;Dacia Buiucani|DAC|#e8e8e8|51;Bălți|BAL|#00843d|51;Politehnica UTM|UTM|#e30613|49;Real Sireți|RSI|#005ca9|48']]},
{id:'EST',n:'Estland',m:0.06,cl:0,el:0,up:0,D:[['Meistriliiga','FCI Levadia|LEV|#1c1c1c|55;Flora Tallinn|FLO|#e30613|55;Nõmme Kalju|KAL|#00843d|53;Paide Linnameeskond|PAI|#e8e8e8|53;Narva Trans|NAR|#ffd700|51;Tammeka Tartu|TAM|#1c1c1c|50;Kuressaare|KUR|#ffd700|50;Harju JK|HAR|#e8e8e8|50;Vaprus Pärnu|VAP|#e8e8e8|49;Nõmme United|NUT|#00843d|49']]},
{id:'LVA',n:'Lettland',m:0.06,cl:0,el:0,up:0,D:[['Virslīga','RFS Riga|RFS|#f58113|57;Riga FC|RIG|#00843d|57;FK Auda|AUD|#f58113|54;Liepāja|LIE|#ffd700|52;Daugavpils|DAU|#00843d|51;FS Jelgava|JEL|#f58113|50;Super Nova|SUP|#ffd700|50;Grobiņa|GRO|#5c2d91|49;Tukums 2000|TUK|#5c2d91|49;Ogre United|OGR|#1c1c1c|49']]},
{id:'LTU',n:'Litauen',m:0.06,cl:0,el:0,up:0,D:[['A lyga','Žalgiris Vilnius|ZAL|#e8e8e8|56;Kauno Žalgiris|KZA|#005ca9|55;FK Panevėžys|PAN|#ffd700|54;Hegelmann Kaunas|HEG|#ffd700|54;Sūduva Marijampolė|SUD|#1c1c1c|53;Banga Gargždai|BAN|#00843d|51;Džiugas Telšiai|DZI|#e30613|51;Riteriai|RIT|#e8e8e8|50;TransINVEST|TRA|#5c2d91|49;FA Šiauliai|SIA|#1c1c1c|50']]},
{id:'LUX',n:'Luxemburg',m:0.05,cl:0,el:0,up:0,D:[['BGL Ligue','F91 Düdelingen|F91|#8a1538|53;Differdange 03|DIF|#005ca9|53;Swift Hesperange|SWI|#f58113|52;Progrès Niederkorn|PRO|#5c2d91|52;Racing Union|RAC|#8a1538|51;UNA Strassen|UNA|#005ca9|51;Victoria Rosport|ROS|#005ca9|49;Jeunesse Esch|JEU|#00843d|50;Mondorf-les-Bains|MON|#00843d|48;Hostert|HOS|#e8e8e8|48;Wiltz 71|WIL|#ffd700|48;Käerjeng 97|KAE|#00843d|47;Atert Bissen|ATE|#e30613|47;Etzella Ettelbruck|ETZ|#1c1c1c|47;Résidence Walferdange|RES|#005ca9|46;US Rumelange|RUM|#5c2d91|46']]},
{id:'MLT',n:'Malta',m:0.05,cl:0,el:0,up:0,D:[['Premier League (MLT)','Ħamrun Spartans|HAM|#5c2d91|53;Hibernians|HIB|#5c2d91|52;Floriana|FLO|#e30613|51;Valletta|VAL|#8a1538|51;Birkirkara|BIR|#00843d|51;Sliema Wanderers|SLI|#8a1538|50;Marsaxlokk|MXK|#ffd700|50;Balzan|BAL|#8a1538|49;Gżira United|GZI|#e8e8e8|49;Żabbar St Patrick|ZAB|#f58113|48;Mosta|MOS|#005ca9|48;Birżebbuġa St Peters|BZB|#00843d|47']]},
{id:'WAL',n:'Wales',m:0.05,cl:0,el:0,up:0,D:[['Cymru Premier','The New Saints|TNS|#8a1538|56;Connahs Quay Nomads|CQN|#5c2d91|51;Penybont|PEN|#e30613|50;Caernarfon Town|CAE|#00843d|49;Barry Town United|BAR|#005ca9|49;Haverfordwest County|HAV|#e30613|49;Colwyn Bay|COL|#ffd700|48;Briton Ferry Llansawel|BRI|#00843d|47;Cardiff Met|CMU|#5c2d91|47;Flint Town United|FLI|#f58113|47;Airbus UK Broughton|AIR|#5c2d91|47;Holywell Town|HOL|#8a1538|46;Llandudno|LLD|#5c2d91|46;Ammanford|AMM|#1c1c1c|45;Cambrian United|CAM|#ffd700|45;Trefelin BGC|TRE|#5c2d91|45']]},
{id:'FRO',n:'Färöer',m:0.04,cl:0,el:0,up:2,up2:2,X:[['1. deild','07 Vestur|07V|#1d4f91|46;B68 Toftir|B68|#e30613|45;TB Tvøroyri|TB|#1c1c1c|43;ÍF Fuglafjørður|ÍF|#ffd700|42;FC Hoyvík|HOY|#00843d|40;Víkingur Gøta II|VIK2|#e30613|41;KÍ Klaksvík II|KI2|#1c1c1c|40;NSÍ Runavík II|NSI2|#ffd700|39;B36 Tórshavn II|B362|#e30613|38;AB Argir II|AB2|#e8e8e8|38'],['2. deild','HB Tórshavn II|HB2|#00843d|36;EB/Streymur II|EBS2|#e30613|35;07 Vestur II|07V2|#1d4f91|35;FC Suðuroy II|FCS2|#1d4f91|34;B68 Toftir II|B682|#e30613|34;Skála II|SKA2|#8a1538|33;ÍF Fuglafjørður II|ÍF2|#ffd700|33;Víkingur Gøta III|VIK3|#e30613|33;B71 Sandoy II|B712|#d71920|33;Royn|ROY|#e30613|32;MB Miðvágur|MB|#005ca9|32']],D:[['Betri deildin','KÍ Klaksvík|KI|#1c1c1c|52;Víkingur Gøta|VIK|#e30613|50;HB Tórshavn|HB|#00843d|50;B36 Tórshavn|B36|#e30613|49;NSÍ Runavík|NSI|#ffd700|49;EB/Streymur|EBS|#e30613|47;B71 Sandoy|B71|#d71920|45;AB Argir|AB|#e8e8e8|45;FC Suðuroy|FCS|#1d4f91|45;Skála|SKA|#8a1538|45']]},
{id:'AND',n:'Andorra',m:0.03,cl:0,el:0,up:0,D:[['Primera Divisió','Inter Escaldes|INT|#8a1538|47;Atlètic Club Escaldes|ATL|#f58113|46;FC Santa Coloma|FSC|#e8e8e8|46;Rangers Andorra|RAN|#00843d|46;Penya Encarnada|PEN|#f58113|43;Ordino|ORD|#ffd700|44;Carroi|CAR|#e30613|43;Esperança Andorra|ESP|#e8e8e8|43;Pas de la Casa|PAS|#e30613|43;Sporting Escaldes|SPE|#f58113|42']]},
{id:'SMR',n:'San Marino',m:0.03,cl:0,el:0,up:0,D:[['Campionato Sammarinese','Tre Fiori|TFI|#e30613|45;La Fiorita|FIO|#5c2d91|45;Virtus|VIR|#e8e8e8|45;Tre Penne|TPE|#5c2d91|45;Folgore|FOL|#e30613|44;Juvenes/Dogana|JUV|#00843d|43;Cosmos|COS|#e30613|43;Murata|MUR|#8a1538|43;Libertas|LIB|#00843d|43;Pennarossa|PEN|#005ca9|42;Fiorentino|FIR|#5c2d91|42;Domagnano|DOM|#005ca9|42;Faetano|FAE|#ffd700|42;Cailungo|CAI|#005ca9|41;San Giovanni|SGI|#005ca9|41;San Marino Academy U22|SMA|#e8e8e8|40']]},
{id:'GIB',n:'Gibraltar',m:0.03,cl:0,el:0,up:0,D:[['Gibraltar Football League','Lincoln Red Imps|LRI|#e8e8e8|48;St Josephs|SJO|#5c2d91|46;Europa FC|EUR|#005ca9|46;FC Magpies|MAG|#e8e8e8|44;Mons Calpe|MCA|#00843d|43;Lions Gibraltar|LIO|#ffd700|42;Glacis United|GLA|#e8e8e8|42;College 1975|COL|#1c1c1c|42;Hound Dogs|HOU|#8a1538|41;Europa Point|EPT|#00843d|41;Lynx|LYN|#e30613|41']]}];
const lgOfD=d=>LGS.findIndex(l=>l.co===d.co&&l.tier===d.tier&&(!d.ln||l.n===d.ln));
const LGS=CO.flatMap((c,ci)=>c.D.map((d,t)=>({co:ci,tier:t+1,n:d[0]}))).concat(CO.flatMap((c,ci)=>(c.X||[]).map((d,t)=>({co:ci,tier:d[2]||c.D.length+t+1,n:d[0]}))));
const dbRow=(ci,tier,ln)=>s=>{const[n,sh,col,rep]=s.split('|');return{co:ci,tier,n,s:sh,c:col,rep:+rep,ln}};
const DB=CO.flatMap((c,ci)=>c.D.flatMap((d,t)=>d[1].split(';').map(dbRow(ci,t+1)))).concat(CO.flatMap((c,ci)=>(c.X||[]).flatMap((d,t)=>d[1].split(';').map(dbRow(ci,d[2]||c.D.length+t+1,d[0])))));
const NP={
GER:['Lukas Jonas Leon Finn Paul Felix Max Tim Niklas Elias Noah Ben Jan Moritz Tom Julian Philipp Erik Malte Dennis Florian Mats Kai Yannick Nils Kilian Jannik Fabian Ole Linus','Müller Schmidt Schneider Fischer Weber Meyer Wagner Becker Hoffmann Klein Wolf Neumann Schwarz Braun Zimmermann Krüger Hartmann Lange Krause Lehmann Köhler Herrmann König Mayer Huber Fuchs Peters Scholz Möller Vogel Keller Berger Winkler Roth Beck Lorenz Baumann Seidel Engel Ziegler Sommer Thiel Haas'],
ENG:['Jack Harry Oliver George Charlie Jacob Alfie Freddie Archie Leo Oscar James Henry Thomas William Joshua Ethan Mason Lewis Callum Reece Connor Tyler Kyle Ryan Ben Sam Luke Josh Aaron','Smith Jones Taylor Brown Williams Wilson Johnson Davies Robinson Wright Thompson Evans Walker White Roberts Green Hall Wood Jackson Clarke Hughes Edwards Harris Turner Cooper Hill Ward Morris Moore Clark Baker Harrison Parker Bennett Shaw'],
SCO:['Jack Callum Lewis Ross Euan Craig Fraser Jamie Liam Scott Ryan Kyle Calum Ewan Connor Blair Gregor Finlay Rory Struan','Campbell Stewart MacDonald Murray Reid Ross Paterson Fraser McLean McKenzie Hamilton Graham Kerr Boyle Docherty McGregor Wallace Sinclair Dunn Gray Murdoch Anderson Scott Young'],
ESP:['Pablo Alejandro Daniel Javier Sergio Adrián Álvaro Diego Hugo Mario Raúl Iván Rubén Marcos Jorge Carlos Alberto Íker Unai Aitor Gonzalo Víctor Nacho Dani Rodrigo Jaime Óscar Bruno Martín Andrés','García Rodríguez González Fernández López Martínez Sánchez Pérez Gómez Martín Jiménez Ruiz Hernández Díaz Moreno Muñoz Álvarez Romero Navarro Torres Domínguez Gil Vázquez Serrano Ramos Blanco Molina Castro Ortega Delgado Rubio Marín Iglesias Medina Garrido Cortés Vidal'],
ITA:['Lorenzo Alessandro Matteo Leonardo Francesco Andrea Gabriele Riccardo Tommaso Edoardo Marco Luca Davide Federico Simone Stefano Giacomo Nicolò Filippo Pietro Michele Daniele Emanuele Christian Alessio Samuele Manuel Mattia Giorgio Antonio','Rossi Russo Ferrari Esposito Bianchi Romano Colombo Ricci Marino Greco Bruno Gallo Conti De_Luca Mancini Costa Giordano Rizzo Lombardi Moretti Barbieri Fontana Santoro Mariani Rinaldi Caruso Ferrara Galli Martini Leone Longo Gentile Martinelli Vitale Serra Coppola Villa Ferri'],
FRA:['Lucas Hugo Louis Gabriel Arthur Jules Adam Raphaël Nathan Théo Mathis Enzo Tom Maxime Antoine Baptiste Clément Alexandre Quentin Valentin Florian Romain Yanis Rayan Bilal Mamadou Moussa Ibrahima Sofiane Mehdi','Martin Bernard Dubois Thomas Robert Richard Petit Durand Leroy Moreau Simon Laurent Lefebvre Michel Garcia David Bertrand Roux Vincent Fournier Morel Girard André Lefèvre Mercier Dupont Lambert Bonnet François Diallo Traoré Camara Touré Koné Sissoko Bamba Cissé'],
NED:['Daan Sem Luuk Bram Thijs Jesse Lars Milan Ruben Stijn Joep Niek Tijn Sven Mees Gijs Jens Bas Wout Teun Koen Jasper Rick Tim Ryan Noah Joey Kevin Dani Mike','de_Jong Jansen de_Vries van_den_Berg van_Dijk Bakker Janssen Visser Smit Meijer de_Boer Mulder de_Groot Bos Vos Peters Hendriks van_Leeuwen Dekker Brouwer de_Wit Dijkstra Smits de_Graaf van_der_Meer van_der_Linden Kok Jacobs de_Haan Vermeulen van_den_Heuvel Schouten Willems'],
POR:['João Tiago Rodrigo Diogo Gonçalo Rafael Francisco Martim Duarte Guilherme Pedro Miguel Afonso Tomás André Ricardo Bruno Nuno Rui Hugo Vítor Fábio Leandro Samuel Henrique Gustavo Lucas Vinícius Thiago','Silva Santos Ferreira Pereira Oliveira Costa Rodrigues Martins Jesus Sousa Fernandes Gonçalves Gomes Lopes Marques Alves Almeida Ribeiro Pinto Carvalho Teixeira Moreira Correia Mendes Nunes Soares Vieira Monteiro Cardoso Rocha Neves Coelho Cruz Cunha Pires Reis'],
TUR:['Mehmet Mustafa Ahmet Ali Hüseyin Hasan İbrahim Murat Emre Burak Oğuz Kerem Arda Berk Can Efe Yusuf Eren Kaan Alperen Furkan Enes Onur Serkan Volkan Barış Umut Cem Tolga Okan','Yılmaz Kaya Demir Şahin Çelik Yıldız Yıldırım Öztürk Aydın Özdemir Arslan Doğan Kılıç Aslan Çetin Kara Koç Kurt Özkan Şimşek Polat Korkmaz Aksoy Güneş Bulut Tekin Uçar Ünal Keskin Turan Avcı'],
BRA:['Gabriel Lucas Matheus Pedro Guilherme Gustavo Rafael Felipe Bruno Thiago Vitor Igor Caio Leandro Danilo Wesley Douglas Everton Rodrigo Diego','Silva Santos Oliveira Souza Lima Pereira Costa Ferreira Alves Barbosa Araújo Ribeiro Batista Freitas Moura Dias Carvalho Gomes Rocha Nascimento'],
AFR:['Moussa Ibrahima Amadou Kofi Kwame Yaw Samuel Emmanuel Victor Chidi Obinna Abdoulaye Ousmane Cheikh Seydou Bakary Lamine Youssouf Mamadou Ismaël','Diallo Traoré Mensah Okafor Ndiaye Diop Sow Koné Touré Camara Cissé Boateng Asante Owusu Adeyemi Eze Nwosu Sarr Fofana Bah Kamara Konaté Coulibaly Sanogo'],
SCA:['Mikkel Lars Sven Oskar Henrik Magnus Emil Anders Jonas Erik Kristian Sander Tobias Elias Viktor Axel Albin Hugo Filip Rasmus','Hansen Johansen Olsen Larsen Andersen Pedersen Nilsen Berg Lindqvist Svensson Johansson Karlsson Nilsson Eriksson Larsson Olsson Persson Gustafsson Jensen Nielsen Kristensen Holm Dahl'],
BAL:['Luka Marko Ivan Nikola Stefan Filip Petar Josip Mateo Ante Dario Matej Dušan Aleksandar Milan Bojan Vladimir Miloš Nemanja Andrej','Horvat Kovačević Babić Marić Jurić Novak Knežević Petrović Jovanović Nikolić Ilić Đorđević Pavlović Marković Popović Stojanović Kostić Vuković Tomić Perić'],
GRE:['Giorgos Dimitris Nikos Kostas Giannis Christos Vasilis Panagiotis Thanasis Michalis Stelios Lazaros Fotis Manolis Andreas Petros Sotiris Alexandros Tasos Vangelis','Papadopoulos Pappas Nikolaou Georgiou Oikonomou Dimitriou Karagiannis Vlachos Konstantinidis Ioannidis Antoniou Makris Christodoulou Alexiou Papageorgiou Athanasiou Stavrou Lamprou Kyriakou Sideris'],
POL:['Jakub Kacper Szymon Mateusz Bartosz Michał Kamil Dawid Patryk Paweł Tomasz Łukasz Krzysztof Piotr Adrian Filip Wojciech Marcin Damian Hubert','Nowak Kowalski Wiśniewski Wójcik Kowalczyk Kamiński Woźniak Kozłowski Jankowski Mazur Kwiatkowski Krawczyk Piotrowski Grabowski Pawłowski Michalski Nowicki Adamczyk Dudek Zając Wieczorek Jabłoński Król Majewski Olszewski'],
CZE:['Jan Tomáš Jakub Lukáš Ondřej Matěj Vojtěch Adam Petr Martin David Filip Daniel Michal Pavel Šimon Dominik Marek Radek Josef','Novák Svoboda Novotný Dvořák Černý Procházka Kučera Veselý Horák Němec Pokorný Pospíšil Hájek Jelínek Král Růžička Beneš Fiala Sedláček Doležal Zeman Kolář Navrátil'],
IRL:['Seán Conor Cian Darragh Oisín Cillian Eoin Ciarán Ronan Liam Jamie Aaron Adam Dylan Evan Jack Michael Patrick Shane Kevin','Murphy Kelly Byrne Ryan Walsh Doyle McCarthy Gallagher Doherty Kennedy Lynch Murray Quinn Moore McLoughlin Carroll Connolly Daly Dunne Brennan Burke Collins Campbell Clarke Nolan'],
FIN:['Juho Eetu Joel Aleksi Onni Lauri Veeti Elias Niko Santeri Oskari Ville Teemu Matias Jesse Roope Arttu Leo Otto Aatu','Korhonen Virtanen Mäkinen Nieminen Mäkelä Hämäläinen Laine Heikkinen Koskinen Järvinen Lehtonen Lehtinen Saarinen Salminen Heinonen Niemi Heikkilä Kinnunen Salonen Turunen'],
ISL:['Jón Gunnar Sigurður Guðmundur Einar Ólafur Kristján Magnús Stefán Jóhann Arnar Aron Birkir Hörður Rúnar Viktor Ísak Andri Davíð Hlynur','Jónsson Sigurðsson Guðmundsson Gunnarsson Ólafsson Einarsson Kristjánsson Magnússon Stefánsson Jóhannsson Arnarsson Halldórsson Pálsson Björnsson Árnason Helgason Þórsson Karlsson Friðriksson Eiríksson'],
UKR:['Oleksandr Andrij Mykola Dmytro Serhij Wolodymyr Artem Bohdan Taras Witalij Maksym Denys Ihor Jurij Roman Wiktor Oleh Ruslan Jewhen Wladyslaw','Kowalenko Bondarenko Tkatschenko Krawtschenko Boiko Melnyk Petrenko Moros Lysenko Kowaltschuk Sawtschenko Rudenko Martschenko Polischtschuk Sydorenko Olijnyk Klymenko Pawlenko Ponomarenko Hryhorenko'],
RUS:['Alexander Dmitri Sergei Andrei Alexei Maxim Iwan Artjom Nikita Michail Kirill Daniil Roman Pawel Jegor Ilja Wladimir Anton Denis Matwei','Iwanow Smirnow Kusnezow Popow Wassiljew Petrow Sokolow Michailow Nowikow Fjodorow Morosow Wolkow Alexejew Lebedew Semjonow Jegorow Pawlow Koslow Stepanow Nikolajew'],
ROU:['Andrei Alexandru Ionuț Mihai Florin Cristian Răzvan Darius Vlad Ștefan Bogdan Gabriel Adrian Denis Rareș Marius Cosmin Robert Ovidiu Claudiu','Popescu Ionescu Popa Pop Stan Dumitru Stoica Rusu Munteanu Matei Constantin Șerban Moldovan Lazăr Ciobanu Florea Toma Dinu Barbu Nistor'],
HUN:['Bence Máté Levente Dominik Balázs Ádám Dániel Gergő Zsolt Tamás Péter Attila Kristóf Norbert Roland Márton Barnabás Botond Zoltán Krisztián','Nagy Kovács Tóth Szabó Horváth Varga Kiss Molnár Németh Farkas Balogh Papp Takács Juhász Lakatos Mészáros Oláh Simon Rácz Fekete'],
BUL:['Georgi Ivan Dimitar Nikolay Petar Hristo Stoyan Todor Martin Aleksandar Kaloyan Viktor Iliya Borislav Radoslav Plamen Valentin Kristiyan Simeon Daniel','Ivanov Georgiev Dimitrov Petrov Nikolov Hristov Stoyanov Todorov Iliev Atanasov Angelov Vasilev Kolev Marinov Yordanov Kostov Popov Stefanov Mihaylov Zhelev'],
CAU:['Giorgi Levan Davit Nika Lasha Saba Luka Aram Hayk Narek Tigran Artur Rashad Elvin Farid Orkhan Rauf Emin Murad Ramil','Kvaratskhelia Mamardashvili Beridze Lobjanidze Kiteishvili Davitashvili Mkhitaryan Hovhannisyan Petrosyan Grigoryan Harutyunyan Sargsyan Mammadov Aliyev Huseynov Hasanov Guliyev Ismayilov Abdullayev Nazarov'],
BLT:['Artūras Mantas Lukas Rokas Kristers Roberts Rasmus Karl Martin Markus Andris Jānis Edgars Dāvis Tomas Domantas Henri Mattias Ragnar Gvidas','Kazlauskas Jankauskas Petrauskas Stankevičius Vasiliauskas Bērziņš Kalniņš Ozoliņš Jansons Liepiņš Tamm Saar Sepp Mägi Kask Kukk Rebane Ilves Pärn Kuusk'],
ISR:['Eran Omer Yonatan Dor Shon Liel Ido Itay Roy Gavriel Manor Oscar Daniel Eli Tomer Mohammad Anan Dia Ofir Sagiv','Cohen Levi Mizrahi Peretz Biton Dahan Avraham Friedman Azulay Gabay Zahavi Solomon Peretz Abu Fani Saba Khalaili Weissman Glazer Jehezkel Haziza'],
ALB:['Armando Elseid Ermir Kristjan Nedim Arbër Albion Edon Florent Milot Vedat Ardian Klaus Taulant Mirlind Sokol Endrit Arlind Besart Donat','Hysaj Berisha Kastrati Krasniqi Gashi Rexhepi Shala Hoxha Muriqi Rrahmani Zeneli Bajrami Asllani Ismajli Broja Laçi Ramadani Uzuni Daku Seferi'],
ARG:['Santiago Matías Nicolás Agustín Facundo Tomás Joaquín Franco Gonzalo Ezequiel Leandro Emiliano Maximiliano Federico Lucas Juan Ignacio Valentín Bautista Thiago','González Rodríguez Gómez Fernández López Díaz Martínez Pérez Romero Sosa Álvarez Torres Ruiz Ramírez Flores Acosta Benítez Medina Herrera Suárez Aguirre Giménez Gutiérrez Pereyra Molina']};
for(const k in NP)NP[k]=NP[k].map(s=>s.split(' ').map(x=>x.replace(/_/g,' ')));
const NATP={GER:'GER',AUT:'GER',ENG:'ENG',SCO:'SCO',ESP:'ESP',ITA:'ITA',FRA:'FRA',NED:'NED',POR:'POR',TUR:'TUR',BRA:'BRA',ARG:'ARG',URU:'ARG',SEN:'AFR',GHA:'AFR',NGA:'AFR',CIV:'AFR',NOR:'SCA',SWE:'SCA',DEN:'SCA',CRO:'BAL',SRB:'BAL',GRE:'GRE',POL:'POL',CZE:'CZE',DEN:'SCA',NOR:'SCA',SWE:'SCA',FIN:'FIN',ISL:'ISL',IRL:'IRL',NIR:'IRL',UKR:'UKR',RUS:'RUS',ROU:'ROU',HUN:'HUN',BUL:'BUL',SVK:'CZE',SVN:'BAL',ISR:'ISR',CYP:'GRE',BIH:'BAL',MNE:'BAL',MKD:'BAL',ALB:'ALB',KOS:'ALB',GEO:'CAU',ARM:'CAU',AZE:'CAU',KAZ:'RUS',BLR:'RUS',MDA:'ROU',EST:'BLT',LVA:'BLT',LTU:'BLT',LUX:'FRA',MLT:'ITA',WAL:'ENG',FRO:'ISL',AND:'ESP',SMR:'ITA',GIB:'ENG'};
const FOREIGN=['ISR','GEO','ALB','BIH','UKR','ROU','SRB','HUN','IRL','FIN','POL','CZE','GRE','SUI','BRA','BRA','ARG','URU','SEN','GHA','NGA','CIV','NOR','SWE','DEN','CRO','SRB','FRA','FRA','ESP','ENG','GER','ITA','NED','POR','BEL','AUT','TUR'];
function genName(na){let k=NATP[na];if(na==='BEL')k=R()<.5?'NED':'FRA';if(na==='SUI')k=R()<.65?'GER':'FRA';const P=NP[k||'ENG'];return pick(P[0])+' '+pick(P[1])}

const POS=['TW','IV','AV','DM','ZM','OM','FL','ST'];
const KMAX=60;
const PN={TW:'Torwart',IV:'Innenverteidiger',AV:'Außenverteidiger',DM:'Defensives Mittelfeld',ZM:'Zentrales Mittelfeld',OM:'Offensives Mittelfeld',FL:'Flügelspieler',ST:'Stürmer'};
// Genaue Positionen (wie im FIFA Manager)
const DPS=['TW','LV','IV','RV','DM','LM','ZM','RM','OM','LA','RA','HS','ST'];
const DG={LV:'AV',RV:'AV',LM:'FL',RM:'FL',LA:'FL',RA:'FL',HS:'ST'},gOf=d=>DG[d]||d;
const DSIDE={LV:'L',LM:'L',LA:'L',RV:'R',RM:'R',RA:'R'};
const DPN={TW:'Torwart',LV:'Linker Verteidiger',IV:'Innenverteidiger',RV:'Rechter Verteidiger',DM:'Defensives Mittelfeld',LM:'Linkes Mittelfeld',ZM:'Zentrales Mittelfeld',RM:'Rechtes Mittelfeld',OM:'Offensives Mittelfeld',LA:'Linksaußen',RA:'Rechtsaußen',HS:'Hängende Spitze',ST:'Stürmer'};
function dpOf(p){if(!p)return '';if(p.dp&&p.dp!==p.pos&&gOf(p.dp)===p.pos)return p.dp;if(p.dp&&p.dp===p.pos&&!DG[p.dp]&&p.pos!=='AV'&&p.pos!=='FL')return p.dp;const h=((p.id+1)*2654435761>>>0)%997;if(p.pos==='AV')return h%2?'LV':'RV';if(p.pos==='FL')return ['LM','RM','LA','RA'][h%4];if(p.pos==='ST')return h%14===0?'HS':'ST';return p.pos}
function conRnd(n,age){let h=0;for(const ch of String(n))h=(h*31+ch.charCodeAt(0))>>>0;const r=(h%1000)/1000;if(age>=32)return r<0.45?1:2;if(age>=29)return r<0.25?1:r<0.65?2:3;if(age<=21)return r<0.1?1:r<0.4?2:r<0.75?3:4;return r<0.2?1:r<0.5?2:r<0.8?3:4}
function conMig(){if(S.cfx)return;S.cfx=1;if((S.hist||[]).length||S.ev>12)return;const all=Object.values(S.P).filter(p=>p&&p.club>=0);if(all.filter(p=>p.con===1).length<all.length*0.5)return;for(const p of all){if(!p||p.con!==1||p.club<0||p.jw!=null||p.ln!=null||p.ext)continue;p.con=conRnd(p.n,p.age)}}
function dpMig(){if(S.dpv||typeof FMDB==='undefined')return;S.dpv=1;const M=new Map();for(const k in FMDB){const v=FMDB[k];if(typeof v!=='string')continue;for(const r of v.split(';')){const f=r.split('|');if(f.length<6)continue;const key=f[0]+'|'+f[1];if(!M.has(key))M.set(key,[f[2],f[3],f[7]])}}
 let n=0;for(const p of Object.values(S.P)){if(!p||p.dp)continue;const m=M.get(p.n+'|'+p.na);if(!m)continue;const d=m[0];if(!DPS.includes(d)||Math.abs((+m[1])-p.age)>4)continue;if(gOf(d)===p.pos){if(d!==p.pos)p.dp=d}else if(p.pos==='AV'&&(d==='LM'||d==='RM')){p.pos='FL';p.dp=d;p.alt=(p.alt||[]).filter(x=>x!=='FL')}else continue;const al2=(m[2]||'').split('/').filter(x=>DG[x]);if(al2.length)p.ald=al2;n++}}
function dAlt(p,g){const d=(p.ald||[]).find(x=>gOf(x)===g);if(d)return d;const sd=DSIDE[dpOf(p)]||'L';if(g==='AV')return sd==='R'?'RV':'LV';if(g==='FL')return sd==='R'?'RM':'LM';return g}
function slotD(form,i){const f=(FORM[form]||[])[i];if(!f)return '';const[sp,x,y]=f;if(sp==='AV')return x<50?'LV':'RV';if(sp==='FL')return y<32?(x<50?'LA':'RA'):(x<50?'LM':'RM');return sp}
const sideF=(p,sd)=>{const s2=DSIDE[dpOf(p)];return sd&&s2&&s2!==sd?0.94:1};
const PC={TW:'#c9971a',IV:'#2f6fb0',AV:'#2f6fb0',DM:'#23844a',ZM:'#23844a',OM:'#23844a',FL:'#c0392b',ST:'#c0392b'};
const NEAR=new Set(['IV-AV','IV-DM','AV-FL','DM-ZM','ZM-OM','OM-FL','OM-ST','FL-ST']);
const posFit=(a,b)=>a===b?1:(a==='TW'||b==='TW')?0.3:(NEAR.has(a+'-'+b)||NEAR.has(b+'-'+a))?0.88:0.65;
const FORM={
'4-4-2':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['FL',14,43],['ZM',38,50],['ZM',62,50],['FL',86,43],['ST',37,17],['ST',63,17]],
'4-3-3':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['ZM',27,47],['DM',50,57],['ZM',73,47],['FL',15,22],['ST',50,15],['FL',85,22]],
'4-2-3-1':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['DM',35,57],['DM',65,57],['FL',15,34],['OM',50,37],['FL',85,34],['ST',50,14]],
'4-1-4-1':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['DM',50,58],['FL',14,38],['ZM',37,42],['ZM',63,42],['FL',86,38],['ST',50,14]],
'3-5-2':[['TW',50,91],['IV',26,74],['IV',50,77],['IV',74,74],['FL',12,46],['ZM',34,50],['DM',50,59],['ZM',66,50],['FL',88,46],['ST',37,17],['ST',63,17]],
'5-3-2':[['TW',50,91],['AV',11,62],['IV',30,74],['IV',50,77],['IV',70,74],['AV',89,62],['ZM',28,46],['DM',50,53],['ZM',72,46],['ST',37,17],['ST',63,17]],'4-4-2 Raute':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['DM',50,59],['ZM',27,47],['ZM',73,47],['OM',50,34],['ST',37,16],['ST',63,16]],
'4-4-1-1':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['FL',14,43],['ZM',38,52],['ZM',62,52],['FL',86,43],['OM',50,31],['ST',50,13]],
'4-3-3 offensiv':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['ZM',30,52],['OM',50,40],['ZM',70,52],['FL',15,22],['ST',50,14],['FL',85,22]],
'4-3-3 defensiv':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['DM',35,58],['ZM',50,46],['DM',65,58],['FL',15,24],['ST',50,15],['FL',85,24]],
'4-5-1':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['FL',14,40],['ZM',30,50],['DM',50,57],['ZM',70,50],['FL',86,40],['ST',50,15]],
'4-3-2-1':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['ZM',27,52],['DM',50,58],['ZM',73,52],['OM',35,33],['OM',65,33],['ST',50,14]],
'4-2-2-2':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['DM',35,58],['DM',65,58],['OM',22,36],['OM',78,36],['ST',37,15],['ST',63,15]],
'4-3-1-2':[['TW',50,91],['AV',14,70],['IV',37,75],['IV',63,75],['AV',86,70],['ZM',27,50],['DM',50,57],['ZM',73,50],['OM',50,35],['ST',37,15],['ST',63,15]],
'3-4-3':[['TW',50,91],['IV',26,74],['IV',50,77],['IV',74,74],['AV',12,50],['ZM',37,53],['ZM',63,53],['AV',88,50],['FL',18,22],['ST',50,14],['FL',82,22]],
'3-4-1-2':[['TW',50,91],['IV',26,74],['IV',50,77],['IV',74,74],['AV',12,50],['ZM',37,55],['ZM',63,55],['AV',88,50],['OM',50,34],['ST',37,15],['ST',63,15]],
'3-4-2-1':[['TW',50,91],['IV',26,74],['IV',50,77],['IV',74,74],['AV',12,50],['ZM',37,56],['ZM',63,56],['AV',88,50],['OM',33,33],['OM',67,33],['ST',50,14]],
'5-4-1':[['TW',50,91],['AV',11,62],['IV',30,74],['IV',50,77],['IV',70,74],['AV',89,62],['FL',14,40],['ZM',37,48],['ZM',63,48],['FL',86,40],['ST',50,15]],
'5-2-3':[['TW',50,91],['AV',11,62],['IV',30,74],['IV',50,77],['IV',70,74],['AV',89,62],['ZM',35,50],['ZM',65,50],['FL',18,24],['ST',50,15],['FL',82,24]]};const W={TW:[2.2,0,0],IV:[1.5,.3,0],AV:[1,.5,.25],DM:[.8,1,.1],ZM:[.3,1.2,.4],OM:[.1,1,.9],FL:[.2,.6,1],ST:[0,.3,1.6]};
const SW={TW:0,IV:.45,AV:.4,DM:.7,ZM:1.3,OM:2.5,FL:2.6,ST:4},AW={TW:.05,IV:.3,AV:1,DM:.8,ZM:1.8,OM:2.6,FL:2.6,ST:1.3},CW={TW:.2,IV:1.4,AV:1.1,DM:1.5,ZM:1,OM:.7,FL:.6,ST:.7};
const TPL={TW:3,IV:4,AV:4,DM:2,ZM:3,OM:2,FL:3,ST:3},NEED={TW:1,IV:2,AV:2,DM:1,ZM:2,OM:1,FL:2,ST:2};
const MENT=['Sehr defensiv','Defensiv','Ausgewogen','Offensiv','Sehr offensiv'],PRESS=['Tief','Normal','Hoch'];
const TAC=[['line','Abwehrlinie',['Tief','Normal','Hoch'],'Hoch verteidigen stärkt das Mittelfeld, tief stehen die Abwehr.'],['trap','Abseitsfalle',['Aus','An'],'Lohnt sich nur mit guten, schnellen Innenverteidigern.'],['build','Spielaufbau',['Kurzpass','Gemischt','Lange Bälle'],'Kurzpass braucht ein starkes Mittelfeld, lange Bälle setzen auf die Stürmer.'],['width','Spielbreite',['Eng','Normal','Breit'],'Breit spielt über Flügel und Außenverteidiger, eng durch die Mitte.'],['tempo','Tempo',['Langsam','Normal','Hoch'],'Hohes Tempo bringt mehr Torchancen, kostet aber Kraft und Stabilität.'],['hard','Einsatz',['Fair','Normal','Hart'],'Hart stärkt die Abwehr, bringt aber mehr Karten.'],['mark','Deckung',['Raum','Mann'],'Manndeckung macht es dem Gegner schwer, kostet aber Kraft.'],['ctr','Konterspiel',['Aus','An'],'Stark, wenn du defensiv spielst.']];
const TACD={line:1,trap:0,build:1,width:1,tempo:1,hard:1,mark:0,ctr:0};
const tacOf=c=>Object.assign({},TACD,c.tac||{});
const INJ=[['Prellung',1,2],['Zerrung',1,3],['Bänderdehnung',2,4],['Muskelfaserriss',3,6],['Sprunggelenksverletzung',3,7],['Kreuzbandriss',18,28]];
const EUP={cl:{start:18.6e6,w:2.1e6,d:7e5,r:[1e6,11e6,12.5e6,15e6,18.5e6],win:6.5e6},el:{start:4.3e6,w:4.5e5,d:1.5e5,r:[3e5,1.75e6,2.6e6,4.6e6,7e6],win:6e6},ecl:{start:3.17e6,w:4e5,d:1.33e5,r:[2e5,8e5,1.3e6,2.5e6,4e6],win:7e6}};
const CPS=['cl','el','ecl'],CPN={cl:'Champions League',el:'Europa League',ecl:'Conference League'},KN=['K.-o.-Play-offs','Achtelfinale','Viertelfinale','Halbfinale','Finale'];
const RK=['ENG','ITA','ESP','GER','FRA','NED','POR','BEL','TUR','CZE','GRE','POL','DEN','NOR','SUI','AUT','ISR','SCO','CYP','SWE','CRO','SRB','HUN','SVN','UKR','ROU','AZE','KAZ','BUL','SVK','ARM','MDA','LTU','LVA','ISL','KOS','BIH','IRL','FIN','FRO','ALB','MLT','LUX','GEO','NIR','MKD','MNE','WAL','BLR','EST','GIB','AND','SMR'];
const CUPN={ENG:'FA Cup',ESP:'Copa del Rey',ITA:'Coppa Italia',GER:'DFB-Pokal',FRA:'Coupe de France',NED:'KNVB-Beker',POR:'Taça de Portugal',TUR:'Türkiye Kupası',BEL:'Belgischer Pokal',SCO:'Scottish Cup',AUT:'ÖFB-Cup',SUI:'Schweizer Cup',GRE:'Griechischer Pokal',DEN:'DBU Pokalen',POL:'Puchar Polski',CZE:'MOL Cup',CRO:'Kroatischer Pokal',NOR:'NM Cup',SWE:'Svenska Cupen',IRL:'FAI Cup',NIR:'Irish Cup',WAL:'Welsh Cup',RUS:'Russischer Pokal',UKR:'Ukrainischer Pokal',ROU:'Cupa României',HUN:'Magyar Kupa',SRB:'Serbischer Pokal'},CUPW=[2,9,14,20,26,33];
const cupName=id=>CUPN[id]||('Pokal '+CO.find(c=>c.id===id).n);
const QPN={clc:'CL-Quali · Meisterweg',cll:'CL-Quali · Ligaweg',elm:'EL-Qualifikation',ecm:'Conference-League-Quali'},PCP={clc:'cl',cll:'cl',elm:'el',ecm:'ecl'},LOSE={clc:[['ecm',1],['elm',2],['elm',3],'el'],cll:[null,['elm',2],'el','el'],elm:[null,null,['ecm',3],'ecl'],ecm:[0,0,0,0]};
const GP=[[[0,1],[2,3]],[[2,0],[1,3]],[[0,3],[2,1]],[[1,0],[3,2]],[[0,2],[3,1]],[[3,0],[1,2]]];
const RN={6:'Achtelfinale',7:'Viertelfinale',8:'Halbfinale',9:'Finale'};
const QE=8,QN=['1. Qualifikationsrunde','2. Qualifikationsrunde','3. Qualifikationsrunde','Play-offs'],QP=[3e5,5e5,8e5,1.5e6];
const PK=['id','n','na','age','pos','ovr','pot','fit','form','mor','con','club','inj','injn','sus','yc','lst','wage','noext','chr','goal','prom','tk','ss','join','ln','lnt','ll','lp','alt','op','dv','tr','so','rc','opt','rl','fu','ri','ap','mp','fa','dp','ald','lr','sx','tkl','tkm','vtw'];
let S=null,LIVE=null,IDX=null;const U={tab:'buero',lg:'tab',eg:'lp',qp:'',lgmd:-1,lsel:'',sort:'pos',mpos:'',mmax:'',mq:'',msort:'ovr',mlg:'',open:null,sl:String(LGS.findIndex(l=>l.n==='Bundesliga'))};

// ---------- Helfer ----------
const tc=h=>{const n=parseInt(h.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;return (0.299*r+0.587*g+0.114*b)/255>0.62?'#111':'#fff'};
const CRU={};function crImg(i){if(S&&S.C[i]&&S.C[i].par!=null&&!S.C[i].img)return crImg(S.C[i].par);if(i in CRU)return CRU[i];let u='';try{const d=DB[i],b=typeof CREST!=='undefined'&&d&&CREST[CO[d.co].id+'|'+d.n];if(b)u='data:image/png;base64,'+b}catch(e){u=''}return CRU[i]=u}
const crest=(ci,lg)=>{const c=S.C[ci];if(!(c.img&&/^data:image/.test(c.img))&&crImg(ci))return `<span class="crest im${lg?' lg':''}"><img src="${crImg(ci)}" alt=""></span>`;if(c.img&&/^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(c.img))return `<span class="crest im${lg?' lg':''}"><img src="${c.img}" alt=""></span>`;return `<span class="crest${lg?' lg':''}" style="--c:${c.c};color:${tc(c.c)}">${esc(c.s)}</span>`};
const base=rep=>0.75*rep+17;
function idx(){if(!IDX){IDX=new Map();for(const id in S.P){const p=S.P[id];let a=IDX.get(p.club);if(!a)IDX.set(p.club,a=[]);a.push(p)}}return IDX}
const squad=ci=>(idx().get(ci)||[]).slice();
const setClub=(p,ci)=>{p.club=ci;IDX=null};
const avail=p=>p.inj===0&&p.sus===0;
const moodB=m=>(m=m??66)>=96?4:m>=85?2:m>=74?1:m>=50?0:m>=35?-1:m>=18?-2:-4,formB=f=>(f=f||0)>=1.8?2:f>=0.6?1:f>-0.6?0:f>-1.8?-1:-2,dayB=p=>moodB(p.mor)+formB(p.form);
const ALTR={IV:[['DM',.2],['AV',.15]],AV:[['FL',.3],['IV',.15],['DM',.05]],DM:[['ZM',.45],['IV',.2]],ZM:[['DM',.35],['OM',.35],['FL',.1]],OM:[['ZM',.4],['FL',.3],['ST',.2]],FL:[['OM',.35],['ST',.3],['AV',.1]],ST:[['FL',.3],['OM',.15]],TW:[]};
function altOf(p){if(Array.isArray(p.alt))return p.alt;let x=(p.id*7919+13)%2147483647;const r=()=>(x=x*48271%2147483647)/2147483647,a=[];(ALTR[p.pos]||[]).forEach(([q,pr])=>{if(a.length<2&&r()<pr)a.push(q)});p.alt=a;return a}
const pfit=(p,sp)=>sp===p.pos?1:altOf(p).includes(sp)?0.95:posFit(p.pos,sp);
const altS=p=>altOf(p).length?altOf(p).map(g=>dAlt(p,g)).join('/'):'';
const eff=(p,sp)=>(p.ovr+dayB(p))*pfit(p,sp)*(0.7+0.3*p.fit/100);
const bval=p=>{const q=p.age<=23?Math.max(p.ovr,p.ovr*.6+p.pot*.4):p.ovr;let v=8e4*10**((q-45)/12);if(p.age>29)v*=0.8**(p.age-29);return v};
const val=p=>{let v=bval(p)*VF(p.club);if(v>1e8)v=1e8+(v-1e8)*0.25;if(p.con<=1)v*=0.75;const st=v<1e4?500:v<1e5?1e3:v<1e6?1e4:5e4;return Math.max(0,Math.round(v/st)*st)};
const ESm=m=>cl(m,0.004,1.6),ES=ci=>ESm(mm(ci)),WF=ci=>ci==null||ci<0||!S||!S.C||!S.C[ci]?1:cl(ES(ci)**0.62,0.06,1),BP=ci=>Math.round((20+S.C[ci].rep/4)*cl(ES(ci)**0.3,0.4,1)),VF=ci=>ci==null||ci<0||!S||!S.C||!S.C[ci]?1:cl(ES(ci)**0.7,0.03,1);
const wageFor=(p,ci=p.club)=>{const v=bval(p);const w=1.3*(0.06*v+0.04*Math.min(v,2e7)+5e4)*WF(ci),st=w<2e4?500:w<2e5?1e3:5e3;return Math.max(1e3,Math.min(26e6,Math.round(w/st)*st))};
const demand=p=>{let d=Math.max(wageFor(p,S.uc),p.club>=0?wageFor(p)*0.5:0)*1.1;const fo=p.na&&CO[lgOf(S.uc).co]&&p.na!==CO[lgOf(S.uc).co].id;if(fo&&p.ovr>=45)d=Math.max(d,12e3+(p.ovr-45)*1500);const st=d<2e4?500:d<2e5?1e3:5e3;return Math.max(1e3,Math.round(d/st)*st)};
const extDemand=p=>Math.round(wageFor(p,S.uc)*(p.mor<45?1.3:1.08)/5e3)*5e3;
const relCost=p=>Math.round(p.wage*p.con*0.5);
const nm=id=>{const n=S.P[id].n.split(' ');return n.length>1?n.slice(1).join(' '):n[0]};
const cn=ci=>ci>=0&&S.C[ci]?S.C[ci].n:'vereinslos';
const lgOf=ci=>S.L[S.C[ci].lg];
const tierM=t=>t===1?1:t===2?0.35:t===3?0.13:0.06;
const upN=L=>{const co=CO[L.co];return [0,co.up,co.up2,co.up3][L.tier-1]||0};
const downN=L=>{const co=CO[L.co];return S.L.some(l=>l.co===L.co&&l.tier===L.tier+1)?[co.up,co.up2,co.up3][L.tier-1]||0:0};
const mm=ci=>{const L=lgOf(ci);return CO[L.co].m*tierM(L.tier)};
const capFor=(rep,m)=>cl(Math.round((rep-45)**2*40*Math.sqrt(m)/1000)*1000,Math.round(6000*cl(Math.sqrt(m/0.35),0.3,1)/500)*500,81000);
const fin0=()=>({merch:0,bau:0,tv:0,tix:0,spon:0,prize:0,euro:0,sales:0,wages:0,ops:0,buys:0});
const tbl0=()=>({p:0,w:0,d:0,l:0,gf:0,ga:0,pts:0,last:[]});
const srt=(a,b)=>b.pts-a.pts||(b.gf-b.ga)-(a.gf-a.ga)||b.gf-a.gf||a.i-b.i;
const ltable=L=>L.clubs.map(i=>({i,...S.C[i].t})).sort(srt);
const posOf=ci=>ltable(lgOf(ci)).findIndex(r=>r.i===ci)+1;
const gtable=(E,g)=>E.groups[g].map(i=>({i,...E.gt[i]})).sort(srt);
const evDate=e=>new Date(S.cal[Math.min(e,S.cal.length-1)].t);
const fd=(d,y=1)=>['So','Mo','Di','Mi','Do','Fr','Sa'][d.getDay()]+', '+String(d.getDate()).padStart(2,'0')+'.'+String(d.getMonth()+1).padStart(2,'0')+'.'+(y?d.getFullYear():'');
const formStr=ci=>(S.C[ci].t.last||[]).map(x=>`<span class="fo ${x}">${x}</span>`).join('')||'–';
const formTxt=f=>f>1.5?'Top':f>0.5?'Gut':f>-0.5?'Normal':f>-1.5?'Schwach':'Krise';
const moralTxt=m=>({4:'Überglücklich',2:'Sehr glücklich',1:'Glücklich',0:'Zufrieden','-1':'Etwas unzufrieden','-2':'Unzufrieden','-4':'Will unbedingt weg'})[moodB(m)];
const dbS=v=>v?`<sup class=${v>0?'t-g':'t-r'}>${v>0?'+':'−'}${Math.abs(v)}</sup>`:'';
function winId(){if(!S||S.ev>=S.cal.length)return -1;const mo=evDate(S.ev).getMonth();return S.season*2+(mo===0?1:0)}
const newSign=p=>p&&p.jw!=null&&p.jw===winId()&&winOpen();
function openAt(d){const mo=d.getMonth();return mo===6||mo===7||mo===0||(mo===8&&d.getDate()<=1)}
function winOpen(){if(S.ev>=S.cal.length)return false;if(S.dd&&S.dd.e===S.ev&&S.dd.s===S.season&&S.dd.h>=18)return false;return openAt(evDate(S.ev))}
// ===== Deadline Day =====
const hh=h=>String(h).padStart(2,'0')+':00';
function isDD(){return S.ev+1<S.cal.length&&openAt(evDate(S.ev))&&!openAt(evDate(S.ev+1))}
function ddActive(){return !!(S&&S.dd&&S.dd.e===S.ev&&S.dd.s===S.season&&S.dd.h<18)}
function ddLog(t,x){S.dd.log.unshift([t,x]);S.dd.log.length=Math.min(S.dd.log.length,60)}
function ddInit(){if(!isDD()||(S.dd&&S.dd.e===S.ev&&S.dd.s===S.season))return;S.dd={e:S.ev,s:S.season,h:9,log:[],n:0,mine:[]};ddLog('09:00','📺 Deadline Day! Bis 18 Uhr sind noch Transfers möglich. Die Gerüchteküche brodelt.');msg('Deadline Day','Heute ist der letzte Tag des Transferfensters. Um 18 Uhr ist Schluss. Im Büro läuft die Uhr – Stunde für Stunde kommen Transfers, Last-Minute-Angebote und Schnäppchen. Ab 16 Uhr können Deals platzen, wenn die Unterlagen zu spät bei der Liga ankommen.','news');save()}
function ddFail(){if(!ddActive()||S.dd.h<16)return false;return R()<(S.dd.h-15)*0.12}
const rFee=x=>x<1e6?Math.max(1e4,Math.round(x/1e4)*1e4):Math.round(x/1e5)*1e5;
function ddRumor(t){const c=S.C[S.uc],co=lgOf(S.uc).co,ps=Object.values(S.P).filter(p=>p.club>=0&&p.club!==S.uc&&S.C[p.club].par==null&&lgOf(p.club).co===co&&p.ovr>=base(c.rep)-2);if(!ps.length)return;const p=pick(ps),b0=S.C.map((x,i)=>i).filter(i=>i!==p.club&&i!==S.uc&&S.C[i].par==null&&S.C[i].rep>=S.C[p.club].rep&&S.C[i].rep<=S.C[p.club].rep+15);if(!b0.length)return;const bh=b0.filter(i=>lgOf(i).co===co),bs=bh.length&&R()<0.7?bh:b0;
 ddLog(t,pick([`🗞️ Gerücht: ${S.C[pick(bs)].n} soll an ${p.n} (${cn(p.club)}) dran sein.`,`🗞️ ${p.n} wurde am Flughafen gesichtet – wechselt er noch?`,`🗞️ Berater von ${p.n} in Gesprächen mit ${S.C[pick(bs)].n}.`,`🗞️ ${cn(p.club)} lehnt angeblich ein Angebot für ${p.n} ab.`]))}
function ddHour(){if(!ddActive())return;const D=S.dd;D.h++;const t=hh(D.h),n0=D.n;
 S.inbox.forEach(m=>{if((m.kind==='offer'||m.kind==='buyoff')&&!m.st&&m.data&&m.data.dh!=null&&m.data.dh<D.h)m.st='Abgelaufen – der Verein hat sich anderweitig umgesehen.'});
 pbResolve(S.ev,null);U.ddt=t;aiTransfers();aiTransfers();U.ddt=null;rcCheck();if(R()<0.65)ddRumor(t);
 const c=S.C[S.uc],bb=base(c.rep);
 if(D.h<18&&R()<0.25){const cand=squad(S.uc).filter(p=>p.ln==null&&!newSign(p)&&p.ovr>=bb-2&&!S.inbox.some(m=>m.kind==='offer'&&!m.st&&m.data.pid===p.id));
  if(cand.length){const p=pick(cand),bs=[];for(let i=0;i<S.C.length;i++)if(i!==S.uc&&S.C[i].par==null&&Math.abs(base(S.C[i].rep)-p.ovr)<=5&&S.C[i].bal>val(p)*1.4)bs.push(i);
   const hc=lgOf(S.uc).co,bh=bs.filter(i=>lgOf(i).co===hc);
   if(bs.length){const bi=pick(bh.length&&R()<0.6?bh:bs),fee=rFee(val(p)*(1.25+R()*0.45));msg(`Last-Minute-Angebot für ${p.n}`,`${S.C[bi].n} (${lgOf(bi).n}) braucht dringend Ersatz und bietet ${fm(fee)} für ${p.n} (Marktwert ${fm(val(p))}). Das Angebot gilt nur bis ${hh(Math.min(18,D.h+2))} Uhr.`,'offer',{pid:p.id,bi,fee,dh:D.h+2});ddLog(t,`📩 ${S.C[bi].n} bietet ${fm(fee)} für deinen Spieler ${p.n}!`)}}}
 if(D.h<18&&R()<0.3&&squad(S.uc).length<KMAX){const cs=Object.values(S.P).filter(p=>p.club>=0&&p.club!==S.uc&&p.ln==null&&S.C[p.club].par==null&&p.ovr>=bb-1&&p.ovr<=bb+4&&p.age<=31&&squad(p.club).length>=20&&willChance(p)>=0.3);
  if(cs.length){const p=pick(cs),fee=rFee(val(p)*(0.6+R()*0.25));if(fee<=canSpend()){msg(`Schnäppchen: ${p.n}`,`${cn(p.club)} will ${p.n} (${DPN[dpOf(p)]}, ${p.age} J., Stärke ${ovS(p)}) heute noch loswerden und würde ihn dir für ${fm(fee)} geben (Marktwert ${fm(val(p))}). Gehalt ca. ${fm(demand(p))} pro Jahr. Das Angebot gilt bis ${hh(Math.min(18,D.h+2))} Uhr.`,'buyoff',{pid:p.id,fee,dh:D.h+2,from:p.club});ddLog(t,`💡 ${cn(p.club)} bietet dir ${p.n} für ${fm(fee)} an.`)}}}
 if(D.h>=18)ddClose();save()}
function ddClose(){const D=S.dd;D.h=18;ddLog('18:00','🔒 Transferschluss! Das Fenster ist zu.');S.neg={};S.pb=[];S.inbox.forEach(x=>{if((x.kind==='offer'||x.kind==='job'||x.kind==='buyoff'||x.kind==='cneg'||x.kind==='ccnt')&&!x.st)x.st='Abgelaufen – das Transferfenster ist geschlossen.'});
 msg('Transferfenster geschlossen',`Der Deadline Day ist vorbei. Heute gab es ${D.n} Transfers.${D.mine.length?' Bei dir: '+D.mine.join(', ')+'.':' Du hast heute keinen Transfer gemacht.'}`)}
function ddBuy(m){const p=S.P[m.data.pid],c=S.C[S.uc];if(!p||!winOpen()||p.club!==m.data.from){m.st='Das Angebot ist nicht mehr gültig.';return}
 if(squad(S.uc).length>=KMAX){m.st='Dein Kader ist voll (maximal 60 Spieler).';return}if(m.data.fee>canSpend()){m.st='Dafür reicht dein Geld nicht.';return}
 if(ddFail()){m.st='Geplatzt – die Unterlagen kamen zu spät bei der Liga an.';ddLog(hh(S.dd.h),`❌ Der Transfer von ${p.n} ist geplatzt – Papiere zu spät!`);return}
 signP(p,m.data.fee,ri(2,4));m.st=`Angenommen – ${p.n} gehört jetzt zu deinem Kader.`}
function ddCard(){const D=S.dd;if(!D||D.e!==S.ev||D.s!==S.season)return'';const on=D.h<18,pct=Math.round((D.h-9)/9*100);
 return `<section class="card dd"><div class=ddh><b>⏰ DEADLINE DAY</b><span class=ddc>${hh(D.h)}</span></div><span class=bar><i style="width:${pct}%;background:var(--ac)"></i></span><p class=mu>${on?`Noch ${18-D.h} ${18-D.h===1?'Stunde':'Stunden'} bis Transferschluss um 18:00. Angebote im Posteingang gelten oft nur 2 Stunden.${D.h>=16?' <b class=t-r>Ab jetzt können Deals platzen!</b>':''}`:'Das Transferfenster ist geschlossen.'}</p>${on?`<div class=acts><button class=btn data-act=ddh>+1 Stunde</button><button class="btn s" data-act=ddend>Bis 18 Uhr</button></div>`:''}<div class=ddl>${D.log.slice(0,15).map(([t,x])=>`<div><small>${t}</small><span>${esc(x)}</span></div>`).join('')}</div></section>`}
function msg(title,body,kind='',data=null){S.inbox.unshift({id:S.nid++,lab:(S.ev<S.cal.length?fd(new Date(curDay()),0):'Saisonende')+' · '+yy(S.season),title,body,kind,data,read:0,st:''});S.inbox.length=Math.min(S.inbox.length,100)}
function packState(){const o={...S};o.pkn=PK.length;o.P=Object.values(S.P).map(p=>[...PK.map(k=>k==='fit'||k==='form'?Math.round(p[k]*10)/10:p[k]??null),p.st.a,p.st.g,p.st.as,Math.round(p.st.r*10)/10]);return o}
function unpack(o){if(!o||o.v!==2)return null;const P={},n=o.pkn||19;for(const a of o.P){const p={};PK.forEach((k,i)=>p[k]=i<n?a[i]:null);if(p.injn==null)p.injn='';p.st={a:a[n],g:a[n+1],as:a[n+2],r:a[n+3]};P[p.id]=p}o.P=P;return o}
async function gz(str){const buf=await new Response(new Blob([str]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer(),u=new Uint8Array(buf);let b='';for(let i=0;i<u.length;i+=0x8000)b+=String.fromCharCode.apply(null,u.subarray(i,i+0x8000));return btoa(b)}
async function ungz(b64){const bin=atob(b64),u=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)u[i]=bin.charCodeAt(i);return await new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream('gzip'))).text()}
let saveT=null;
function save(){clearTimeout(saveT);saveT=setTimeout(saveNow,300)}
// Speicher: IndexedDB (sehr viel Platz), localStorage nur als Notlösung
const IDB=(()=>{let p=null;const db=()=>p||(p=new Promise((res,rej)=>{try{const r=indexedDB.open('karriere-manager',1);r.onupgradeneeded=()=>r.result.createObjectStore('saves');r.onsuccess=()=>res(r.result);r.onerror=()=>rej(r.error)}catch(e){rej(e)}}));
 const tx=(m,f)=>db().then(d=>new Promise((res,rej)=>{const t=d.transaction('saves',m),st=t.objectStore('saves'),q=f(st);t.oncomplete=()=>res(q&&q.result);t.onerror=()=>rej(t.error)}));
 return{get:k=>tx('readonly',s=>s.get(k)),set:(k,v)=>tx('readwrite',s=>s.put(v,k)),del:k=>tx('readwrite',s=>s.delete(k))}})();
let persistAsked=0;
async function saveNow(){clearTimeout(saveT);if(!S)return;const str=JSON.stringify(packState());let v=str;try{if(window.CompressionStream)v='gz:'+await gz(str)}catch(e){}
 U.ssize=v.length;try{await IDB.set(KEY,v);U.serr=0;try{localStorage.removeItem(KEY)}catch(e){}}catch(e){try{localStorage.setItem(KEY,v);U.serr=0}catch(e2){U.serr=1}}
 if(!persistAsked&&navigator.storage&&navigator.storage.persist){persistAsked=1;navigator.storage.persist().catch(()=>{})}}
async function loadLocal(){try{let t=null;try{t=await IDB.get(KEY)}catch(e){}if(!t)t=localStorage.getItem(KEY);if(!t)return null;if(t.startsWith('gz:'))t=await ungz(t.slice(3));return unpack(JSON.parse(t))}catch(e){return null}}
addEventListener('pagehide',()=>{if(S)saveNow()});

// ---------- Welt ----------
function genP(pos,b,club,age,na){age=age??ri(18,33);const ovr=cl(Math.round(b+(R()+R()+R()-1.5)*7-(age<21?(21-age)*2.5:0)-(age>32?(age-32)*1.5:0)),38,93);
 const pot=age<=23?cl(ovr+ri(2,4+(24-age)*2),ovr,95):age<=27?ovr+ri(0,3):ovr;
 const p={id:S.nid++,n:genName(na),na,age,pos,ovr,pot,fit:100,form:0,mor:70,con:ri(1,4),club,inj:0,injn:'',sus:0,yc:0,st:{a:0,g:0,as:0,r:0},lst:0,noext:null};
 p.wage=Math.round(wageFor(p)*(0.85+R()*0.3)/5e3)*5e3;S.P[p.id]=p;IDX=null;return p}
function natFor(ci){const co=CO[lgOf(ci).co].id;return R()<(lgOf(ci).tier===2?0.75:0.58)?co:pick(FOREIGN)}
const TPL3={TW:2,IV:4,AV:3,DM:2,ZM:3,OM:2,FL:2,ST:2};const tplFor=ci=>lgOf(ci).tier>=3?TPL3:TPL;
const REAL={'KÍ Klaksvík':'Nicolai Christensen|DEN|TW|24|44.2|51.7;Mark Jensen|DEN|TW|30|42.5|43.3;Sebastian John|DEN|TW|30|40.2|41;Rani Josephsen|FRO|TW|19|33|45;Jóannes Danielsen|FRO|AV|29|39.2|47.2;Jean Carlos|BRA|AV|31|39.7|39.7;Mads Mikkelsen|FRO|AV|26|40.2|47.3;Gastón Telechea|ARG|IV|27|47.6|49.2;Gilli Sörensen|FRO|IV|34|46.5|46.5;Odmar Færø|FRO|IV|37|38.4|39.1;Símun Kalsø|FRO|IV|23|37.1|40;Hampus Näsström|SWE|DM|32|47.9|47.9;Jákup Andreasen|FRO|DM|28|39.5|50.7;Deni Pavlovic|SRB|DM|33|38.4|38.4;Oussama Ali|NOR|ZM|26|48.3|50.1;Mansour Sinyan|NOR|ZM|27|43.3|43.5;Hallur Hansson|FRO|ZM|34|44.2|44.2;Patrik Johannesen|FRO|ZM|30|42.7|42.8;René Joensen|FRO|ZM|33|38.4|38.5;Árni Frederiksberg|FRO|FL|34|38.8|41.1;Jonn Johannesen|FRO|FL|24|39|51.9;Filip Brattbakk|NOR|FL|26|42.7|47.2;Erlend Hustad|NOR|ST|29|46.2|46.2;Páll Klettskard|FRO|ST|36|38|38;Dávid Reynheim|FRO|ST|18|35.7|45','FC Schalke 04':'Loris Karius|GER|TW|33|59.5|59.5;Kevin Müller|GER|TW|35|50|50;Johannes Siebeking|GER|TW|20|42.1|63;Hasan Kuruçay|TUR|IV|29|65.8|65.8;Timo Becker|GER|IV|29|61.7|61.7;Nikola Katić|BIH|IV|30|64.7|64.7;Maximilian Wöber|AUT|IV|28|57.3|57.3;Mertcan Ayhan|TUR|IV|20|56.6|72.2;Mika Khadr||IV|20|44.7|65.9;Robin Gosens|GER|AV|32|68.1|68.1;Adrian Gantenbein|SUI|AV|25|55.2|58.2;Vitalie Becker|GER|AV|21|56.4|65.3;Ron Schallenberg|GER|DM|28|59.7|60.6;Satoshi Tanaka|JPN|DM|24|62.7|66.5;Luca Vozar|GER|DM|19|45.6|70.7;Janik Bachmann|GER|ZM|30|51|51;Dejan Ljubičić|AUT|ZM|29|62.7|62.7;Soufiane El-Faouzi|MAR|ZM|24|60.1|64.5;Adil Aouchiche|ALG|OM|24|59.2|64.3;Junior Dina Ebimbe|CMR|FL|25|64.2|66.4;Finn Porath|GER|FL|29|57.3|57.6;Kenan Karaman|TUR|ST|32|58.2|58.2;Hee-chan Hwang|KOR|ST|30|62.7|62.7;Edin Džeko|BIH|ST|40|63.6|63.6;Junior Adamu|AUT|ST|25|64.5|67.1;Moussa Sylla|MLI|ST|26|59.1|59.4;Bryan Lasme|FRA|ST|27|49.8|49.8;Emil Højlund|DEN|ST|21|42.6|54.3'};
const rv=x=>Math.round(0.9*x+16);
const FC27={};
function genSquad(ci){const dk=DB[ci]&&S.C[ci].par==null?CO[DB[ci].co].id+'|'+DB[ci].n:CO[S.L[S.C[ci].lg].co].id+'|'+S.C[ci].n,FM=typeof FMDB!=='undefined'&&FMDB[dk],RS=FM||FC27[S.C[ci].n],cv=x=>x;if(RS){RS.split(';').forEach(r=>{const[n,na,pos,age,sk,po,cn,al]=r.split('|'),p=genP(gOf(pos),60,ci,+age,na||'GER');p.n=n;p.na=na;p.ovr=cv(+sk);p.pot=Math.max(p.ovr,cv(+po));if(cn)p.con=+cn===1?conRnd(n,+age):+cn;if(DG[pos])p.dp=pos;else if(pos==='HS')p.dp=pos;const al2=al?al.split('/').filter(Boolean):[];p.alt=[...new Set(al2.map(gOf))].filter(x=>x!==p.pos).slice(0,2);if(al2.some(x=>DG[x]))p.ald=al2.filter(x=>DG[x]);p.wage=Math.round(wageFor(p)/5e3)*5e3});const sq=squad(ci),x=S.C[ci];for(const ps of POS){const n=sq.filter(p=>p.pos===ps).length;for(let k=n;k<NEED[ps]+1;k++)genP(ps,base(x.rep)-4,ci,ri(18,24),natFor(ci))}return}const b=base(S.C[ci].rep),T=tplFor(ci);for(const pos of POS)for(let k=0;k<T[pos];k++){const young=k>=NEED[pos]&&R()<0.4;genP(pos,k<NEED[pos]?b+1:b-5,ci,young?ri(18,21):undefined,natFor(ci))}}
function newClub(d,li){const m=CO[d.co].m*tierM(d.tier);return{n:d.n,s:d.s,c:d.c,rep:d.rep,lg:li,cap:capFor(d.rep,m),stad:'Heimstadion',form:pick(Object.keys(FORM)),ment:2,press:1,line:[],bal:Math.round(d.rep*d.rep*6000*ESm(m)**0.8/1e4)*1e4,t:tbl0()}}
function mkCal(){const d0=new Date(S.season,7,14);d0.setDate(d0.getDate()+((6-d0.getDay()+7)%7));const EW=[5,7,10,12,15,17,23,24,27,28,30,31,34,35,37,38,39];S.cal=[];[-45,-38,-31,-24,-17,-10,-3,4].forEach((o,i)=>{const d=new Date(d0);d.setDate(d.getDate()+o);S.cal.push({t:+d,e:-2,q:i})});
 for(let w=0;w<40;w++){const k=EW.indexOf(w);if(k>=0){const d=new Date(d0);d.setDate(d.getDate()+7*w-3);S.cal.push({t:+d,e:k})}const d=new Date(d0);d.setDate(d.getDate()+7*w);S.cal.push({t:+d,e:-1})}CUPW.forEach((w,i)=>{const d=new Date(d0);d.setDate(d.getDate()+7*w-3);S.cal.push({t:+d,e:-3,c:i})});{const d=new Date(d0);d.setDate(d.getDate()+7*40);S.cal.push({t:+d,e:-3,c:6})}S.cal.sort((a,b)=>a.t-b.t)}
function mkLeagueFix(L){const ids=L.clubs.slice().sort(()=>R()-.5);if(ids.length%2)ids.push(-1);const n=ids.length;let arr=ids.slice();const rd=[];
 for(let r=0;r<n-1;r++){const m=[];for(let i=0;i<n/2;i++){let h=arr[i],a=arr[n-1-i];if((r+i)%2)[h,a]=[a,h];m.push({h,a,hg:null,ag:null})}rd.push(m);arr=[arr[0],arr[n-1],...arr.slice(1,n-1)]}
 rd.forEach((m,k)=>rd[k]=m.filter(f=>f.h>=0&&f.a>=0));let all=rd.concat(rd.map(m=>m.map(f=>({h:f.a,a:f.h,hg:null,ag:null}))));if(L.clubs.length<=12)all=all.concat(rd.map(m=>m.map(f=>({h:f.h,a:f.a,hg:null,ag:null}))));if(L.clubs.length<=10)all=all.concat(rd.map(m=>m.map(f=>({h:f.a,a:f.h,hg:null,ag:null}))));
 L.fx=all;const Rn=all.length,sat=S.cal.map((c,i)=>c.e===-1?i:-1).filter(i=>i>=0),src=Rn<=sat.length?sat:S.cal.map((c,i)=>c.e>=-1?i:-1).filter(i=>i>=0);L.ev=all.map((_,r)=>src[Math.round(r*(src.length-1)/(Rn-1))])}
function rankList(){if(!S||!S.coef)return RK;return RK.slice().sort((a,b)=>coefSum(b)-coefSum(a))}
const coefSum=id=>(S.coef[id]||[]).reduce((x,y)=>x+y,0);
function initCoef(){S.coef={};RK.forEach((id,i)=>{const v=100*Math.exp(-i/11)+2;S.coef[id]=[1,1,1,1,1].map(()=>Math.round(v/5*10)/10)});S.cpt={};S.cent={};S.cupw=S.cupw||{}}
function slots(L){const rk=rankList().indexOf(CO[L.co].id)+1,a=rk?access(rk):[];return{cl:a.filter(x=>x==='cl').length,eu:a.length,a}}
function access(r){const a=[];const add=(x,n=1)=>{for(let i=0;i<n;i++)a.push(x)};
 if(r<=2){add('cl',5);add('el',2);add('ecm:3')}else if(r<=4){add('cl',4);add('el',2);add('ecm:3')}else if(r===5){add('cl',3);add('cll:3');add('el');add('ecm:3')}
 else if(r===6){add('cl',2);add('cll:3');add('el');add('ecm:2')}else if(r===7){add('cl',2);add('cll:2');add('el');add('ecm:2')}else if(r<=9){add('cl');add('cll:2');add('el');add('ecm:2')}
 else if(r<=11){add('cl');add('cll:2');add('elm:2');add('ecm:2')}else if(r===12){add('clc:3');add('cll:2');add('elm:2');add('ecm:1')}else if(r===13){add('clc:3');add('cll:1');add('elm:2');add('ecm:1')}
 else if(r<=16){add('clc:1');add('cll:1');add('elm:2');add('ecm:1')}else if(r<=21){add('clc:1');add('elm:2');add('ecm:1',2)}else if(r<=26){add('clc:0');add('elm:2');add('ecm:1',2)}else if(r<=40){add('clc:0');add('ecm:1',2)}else{add('clc:0');add('ecm:1')}return a}
function qualify(byRep){const q={cl:[],el:[],ecl:[],P:{clc:[[],[],[],[]],cll:[[],[],[],[]],elm:[[],[],[],[]],ecm:[[],[],[],[]]}};
 const RL=rankList();S.cent={};S.cpt={};S.cupq={};
 S.L.forEach(L=>{if(L.tier!==1)return;const id=CO[L.co].id,rk=RL.indexOf(id)+1;if(!rk)return;let ord=byRep?L.clubs.slice().sort((a,b)=>S.C[b].rep-S.C[a].rep):ltable(L).map(r=>r.i);const ac=access(rk),cw=S.cupw&&S.cupw[id];
  let ci2=ac.indexOf('el');if(ci2<0)ci2=ac.findIndex(x=>x.startsWith('elm'));if(ci2<0)ci2=ac.findIndex(x=>x.startsWith('ecm'));
  const asg=new Array(ac.length).fill(null);if(cw!=null&&ci2>=0&&S.C[cw]&&!(ord.indexOf(cw)>=0&&ord.indexOf(cw)<ci2)){asg[ci2]=cw;S.cupq[id]=cw;ord=ord.filter(i=>i!==cw);let k=0;for(let j=0;j<ac.length;j++)if(asg[j]==null)asg[j]=ord[k++]}else ac.forEach((x,j)=>asg[j]=ord[j]);
  ac.forEach((x,k)=>{const ci=asg[k];if(ci==null)return;S.cent[id]=(S.cent[id]||0)+1;if(!x.includes(':'))q[x].push(ci);else{const[p,r]=x.split(':');q.P[p][+r].push(ci)}})});return q}
function mkTie(x,y,lab,cp,extra){return{x,y,w:null,l1:{h:x,a:y,hg:null,ag:null,cp,q:1,leg:1,lab:lab+', Hinspiel',...extra},l2:{h:y,a:x,hg:null,ag:null,cp,q:1,leg:2,p1:[0,0],lab:lab+', Rückspiel',...extra}}}
function qDraw(pa,r){const P=S.QU.P[pa],o=P.add[r].slice().sort((a,b)=>S.C[b].rep-S.C[a].rep);P.bye[r]=o.length%2?[o.shift()]:[];const h=o.length/2,sd=o.slice(0,h).sort(()=>R()-.5),un=o.slice(h).sort(()=>R()-.5);
 const co=ci=>lgOf(ci).co;for(let i=0;i<h;i++)if(co(sd[i])===co(un[i])){const j=(i+1)%h;if(h>1)[un[i],un[j]]=[un[j],un[i]]}
 P.r[r]=sd.map((x,i)=>mkTie(un[i],x,QPN[pa]+' · '+QN[r],'q',{pa,r}))}
function setupCups(){S.CUP={};CO.forEach((co,cI)=>{const T=S.L.filter(L=>L.co===cI).flatMap(L=>L.clubs).filter(ci=>S.C[ci].par==null);if(T.length<4)return;const nR=Math.ceil(Math.log2(T.length)),o=T.slice().sort((a,b)=>S.C[b].rep-S.C[a].rep),m1=T.length-2**(nR-1);
  const K={n:cupName(co.id),co:co.id,nR,rounds:[],bye:o.slice(0,T.length-2*m1),win:null};S.CUP[co.id]=K;K.rounds[0]=cupPair(o.slice(T.length-2*m1),K,0)})}
function cupPair(T,K,r){const a=T.slice().sort(()=>R()-.5),out=[],last=r===K.nR-1,nm=last?'Finale':r===K.nR-2?'Halbfinale':r===K.nR-3?'Viertelfinale':(r+1)+'. Runde';
 for(let i=0;i+1<a.length;i+=2){let h=a[i],w=a[i+1];const th=lgOf(h).tier,tw=lgOf(w).tier;if(tw>th)[h,w]=[w,h];out.push({h,a:w,hg:null,ag:null,cp:'cup',co:K.co,ko:1,nt:last?1:0,lab:`${K.n} · ${nm}`})}return out}
function cupSlot(K,r){if(r===K.nR-1)return 6;if(K.nR<=2)return 5;return Math.round(r*5/(K.nR-2))}
const cupR=(K,c)=>{for(let r=0;r<K.nR;r++)if(cupSlot(K,r)===c)return r;return -1};
function cupFix(c){if(!S.CUP)return[];const o=[];for(const id in S.CUP){const K=S.CUP[id],r=cupR(K,c);if(r>=0&&K.rounds[r])o.push(...K.rounds[r])}return o}
function cupAdvance(c){const me=S.uc,mc=S.C[me];for(const id in S.CUP){const K=S.CUP[id],r=cupR(K,c);if(r<0||!K.rounds[r])continue;const ws=K.rounds[r].map(f=>f.w),mf=K.rounds[r].find(f=>f.h===me||f.a===me);
  if(mf){if(mf.w===me){const pz=Math.round(2e5*2**r*mm(me));mc.bal+=pz;S.fin.prize+=pz;if(r<K.nR-1)msg(K.n,`${mc.n} ist eine Runde weiter im ${K.n}. Prämie: ${fm(pz)}.`)}else msg(K.n,`${mc.n} scheidet im ${K.n} gegen ${cn(mf.w)} aus.`)}
  if(r===K.nR-1){K.win=ws[0];repAdd(K.win,1);S.cupw=S.cupw||{};S.cupw[id]=K.win;if(K.win===me){titleAdd(K.n);mc.bal+=3e6*mm(me);S.board.conf=cl(S.board.conf+12,0,100);msg(`${K.n} gewonnen!`,`${mc.n} holt den ${K.n}! Als Pokalsieger gibt es nächste Saison einen Europapokal-Platz.`)}else if(lgOf(me).co===S.L[S.C[K.win].lg].co)msg(K.n,`${cn(K.win)} gewinnt den ${K.n}.`,'news');continue}
  const T=(r===0?K.bye:[]).concat(ws);K.rounds[r+1]=cupPair(T,K,r+1);const nf=K.rounds[r+1].find(f=>f.h===me||f.a===me);if(nf)msg(`Auslosung ${K.n}`,`${nf.lab.split(' · ')[1]}: ${cn(nf.h)} – ${cn(nf.a)} am ${fd(evDate(S.cal.findIndex(e=>e.c===cupSlot(K,r+1))),0)}.`)}}
function emptyEU(){const o={};CPS.forEach(cp=>o[cp]={n:CPN[cp],cp,teams:[],gt:{},rounds:[],ko:[],top:[],win:null,md:cp==='ecl'?6:8});return o}
function setupQuali(q){const P={};for(const pa in QPN)P[pa]={r:[[],[],[],[]],add:q.P[pa].map(x=>x.slice()),bye:[[],[],[],[]]};S.QU={P,d:{cl:q.cl,el:q.el,ecl:q.ecl},to:{cl:[],el:[],ecl:[]}};
 for(const pa in QPN)if(P[pa].add[0].length)qDraw(pa,0);
 const myP=Object.keys(QPN).map(pa=>[pa,P[pa].add.findIndex(l=>l.includes(S.uc))]).find(x=>x[1]>=0),dc=CPS.find(cp=>q[cp].includes(S.uc));
 if(dc)msg(CPN[dc],`${S.C[S.uc].n} ist direkt für die Ligaphase der ${CPN[dc]} qualifiziert. Die Auslosung findet nach den Qualifikations-Play-offs Ende August statt.`);
 else if(myP)msg('Europapokal-Qualifikation',`${S.C[S.uc].n} startet in der ${QN[myP[1]]} der ${QPN[myP[0]]}. Alle Runden haben Hin- und Rückspiel. Hinspiel am ${fd(evDate(S.cal.findIndex(c=>c.q===2*myP[1])),0)}.`)}
function qFix(qi){if(!S.QU||!S.QU.P)return[];const r=qi>>1,leg=qi&1;return Object.values(S.QU.P).flatMap(P=>(P.r[r]||[]).map(t=>leg?t.l2:t.l1))}
function qualiRound(r){const Q=S.QU,c=S.C[S.uc];
 for(const pa in QPN){const P=Q.P[pa],ws=P.r[r].map(t=>t.w=t.l2.w),ls=P.r[r].map(t=>t.w===t.x?t.y:t.x),adv=ws.concat(P.bye[r]),d=LOSE[pa][r];
  if(r<3)P.add[r+1].push(...adv);else Q.to[PCP[pa]].push(...adv);
  if(Array.isArray(d))Q.P[d[0]].add[d[1]].push(...ls);else if(d)Q.to[d].push(...ls);
  const mine=P.r[r].find(t=>t.x===S.uc||t.y===S.uc);
  if(mine){const ax=mine.l1.hg+mine.l2.ag,ay=mine.l1.ag+mine.l2.hg,me=mine.x===S.uc,gf=me?ax:ay,ga=me?ay:ax,opp=cn(me?mine.y:mine.x),pen=mine.l2.pen?' nach Elfmeterschießen':'';
   if(mine.w===S.uc){const pz=QP[r]*(pa==='ecm'?0.5:pa==='elm'?0.7:1);c.bal+=pz;S.fin.euro+=pz;S.board.conf=cl(S.board.conf+2,0,100);msg(`${QPN[pa]}: ${QN[r]} überstanden`,`${c.n} setzt sich mit ${gf}:${ga} in der Gesamtwertung${pen} gegen ${opp} durch. Prämie: ${fm(pz)}.`)}
   else{const to=Array.isArray(d)?`Weiter geht es in der ${QN[d[1]]} der ${QPN[d[0]]}.`:d?`Als Trostpreis geht es in der Ligaphase der ${CPN[d]} weiter.`:'Damit ist die Europapokal-Saison vorbei.';msg(`Aus in der ${QPN[pa]}`,`${c.n} scheidet mit ${gf}:${ga} in der Gesamtwertung${pen} gegen ${opp} aus. ${to}`)}}
  else if(P.bye[r].includes(S.uc))msg(QPN[pa],`${c.n} hatte in der ${QN[r]} ein Freilos.`)}
 if(r<3){for(const pa in QPN)qDraw(pa,r+1);for(const pa in QPN){const t=Q.P[pa].r[r+1].find(t=>t.x===S.uc||t.y===S.uc);if(t){const o=t.x===S.uc?t.y:t.x;msg(`Auslosung: ${QPN[pa]}, ${QN[r+1]}`,`Gegner von ${c.n}: ${cn(o)} (${CO[lgOf(o).co].n}). Hinspiel ${fd(evDate(S.cal.findIndex(e=>e.q===2*(r+1))),0)}.`)}}}
 else{const used=new Set();for(const cp of CPS){let T=[...new Set(Q.d[cp].concat(Q.to[cp]))].filter(i=>!used.has(i));if(T.length>36)T=T.sort((a,b)=>S.C[b].rep-S.C[a].rep).slice(0,36);T.forEach(i=>used.add(i));Q.d[cp]=T}
  const pool=S.L.filter(L=>L.tier===1&&CO[L.co].id!=='RUS').flatMap(L=>L.clubs).filter(i=>!used.has(i)).sort((a,b)=>S.C[b].rep-S.C[a].rep);
  for(const cp of CPS){const T=Q.d[cp];while(T.length<36&&pool.length){const i=pool.shift();T.push(i);used.add(i)}setupLP(cp,T)}euroMsgs()}}
function lpRounds(T,cp){const n=T.length,ord=T.slice().sort((a,b)=>S.C[b].rep-S.C[a].rep),E=S.EU[cp],rounds=[],F=(h,a)=>({h,a,hg:null,ag:null,cp});
 if(E.md===8){const P=[0,1,2,3].map(p=>ord.slice(p*9,p*9+9).sort(()=>R()-.5));
  for(const G of[[[0,1],[2,3]],[[0,2],[1,3]],[[0,3],[1,2]]]){const sh=[1,2,3,4,5,6,7,8].sort(()=>R()-.5).slice(0,2);sh.forEach((s,z)=>rounds.push(G.flatMap(([X,Y])=>P[X].map((x,i)=>z?F(P[Y][(i+s)%9],x):F(x,P[Y][(i+s)%9])))))}
  const w=o=>{const m=[];for(const p of P)for(let i=o;i+1<9-(o?0:1)+o&&i+1<9;i+=2)m.push(F(p[i],p[i+1]));return m};
  const r1=[];P.forEach(p=>{for(let i=0;i<8;i+=2)r1.push(F(p[i],p[i+1]))});r1.push(F(P[0][8],P[1][8]),F(P[2][8],P[3][8]));
  const r2=[];P.forEach(p=>{for(let i=1;i<9;i+=2)r2.push(F(p[i+1],p[i]))});r2.push(F(P[2][0],P[0][0]),F(P[3][0],P[1][0]));rounds.push(r1,r2)}
 else{const P=[0,1,2,3,4,5].map(p=>ord.slice(p*6,p*6+6).sort(()=>R()-.5));
  for(let r=0;r<5;r++){const pr=[[5,r],[(r+1)%5,(r+4)%5],[(r+2)%5,(r+3)%5]],s=ri(0,5);rounds.push(pr.flatMap(([X,Y])=>P[X].map((x,i)=>(i+r)%2?F(x,P[Y][(i+s)%6]):F(P[Y][(i+s)%6],x))))}
  rounds.push(P.flatMap(p=>[0,1,2].map(i=>i%2?F(p[i+3],p[i]):F(p[i],p[i+3]))))}
 {const all=rounds.flat(),adj={},used=new Array(all.length).fill(0);all.forEach((f,i)=>{(adj[f.h]=adj[f.h]||[]).push(i);(adj[f.a]=adj[f.a]||[]).push(i)});
  for(let e=0;e<all.length;e++){if(used[e])continue;let cur=all[e].h;for(;;){const j=(adj[cur]||[]).find(i=>!used[i]);if(j==null)break;used[j]=1;const f=all[j],o=f.h===cur?f.a:f.h;f.h=cur;f.a=o;cur=o}}}
 rounds.sort(()=>R()-.5);rounds.forEach((m,k)=>m.forEach(f=>f.lab=`${CPN[cp]} · Ligaphase, ${k+1}. Spieltag`));return rounds}
function setupLP(cp,T){const E=S.EU[cp];E.teams=T.slice();T.forEach(ci=>cpAdd(ci,{cl:4,el:2,ecl:1}[cp]));E.gt={};T.forEach(ci=>E.gt[ci]=tbl0());if(T.length<36)return;lpRounds(T,cp).forEach((m,k)=>E.rounds[k]=m)}
function euroMsgs(){for(const cp of CPS){const E=S.EU[cp];if(!E.teams.includes(S.uc))continue;const pz=EUP[cp].start;S.C[S.uc].bal+=pz;S.fin.euro+=pz;
 const opp=E.rounds.slice(0,E.md).map(m=>{const f=m.find(f=>f.h===S.uc||f.a===S.uc);return f?(f.h===S.uc?cn(f.a)+' (H)':cn(f.h)+' (A)'):''}).filter(Boolean);
 msg(`${E.n}: Auslosung der Ligaphase`,`${S.C[S.uc].n} spielt in der Ligaphase der ${E.n} (36 Teams). Startprämie: ${fm(pz)}. Deine ${E.md} Gegner: ${opp.join(', ')}. Platz 1–8 erreicht direkt das Achtelfinale, Platz 9–24 spielt die K.-o.-Play-offs.`)}}
function setTarget(){const c=S.C[S.uc],L=lgOf(S.uc),co=CO[L.co],n=L.clubs.length,r=L.clubs.slice().sort((a,b)=>sstr(b)+S.C[b].rep*0.03-sstr(a)-S.C[a].rep*0.03).indexOf(S.uc)+1;let t;
 const sl=slots(L);if(L.tier===1){if(r===1)t=[1,'Meisterschaft'];else if(r<=sl.cl)t=[sl.cl,'Champions-League-Platz'];else if(r<=sl.eu)t=[sl.eu,'Europapokal-Platz'];else if(r<=n/2)t=[Math.ceil(n/2),'Obere Tabellenhälfte'];else t=[n-Math.max(downN(L),2),downN(L)?'Klassenerhalt':'Kein Abstiegskampf']}
 else{const u=upN(L);if(u&&r<=u)t=[u,'Aufstieg'];else if(r<=n/2)t=[Math.ceil(n/2),'Obere Tabellenhälfte'];else t=[n-3,'Kein Abstiegskampf']}
 S.board.tgt={pos:t[0],txt:t[1],r}}
// ===== Budgets und Kredite =====
const wSum=()=>squad(S.uc).reduce((x,p)=>x+p.wage,0);
const budStep=()=>Math.max(5e4,Math.round(scl()*0.02/5e4)*5e4);
function setBudget(){const lock=!!S.lock;S.bud={lock};if(lock)msg('Sparkurs vom Vorstand',`Der Verein hat die letzte Saison im Minus abgeschlossen. Der Vorstand verordnet einen Sparkurs: Du darfst diese Saison nur so viel für Ablösen und Leihgebühren ausgeben, wie du durch Spielerverkäufe einnimmst.`,'news')}
const canSpend=()=>{const c=S.C[S.uc];if(S.bud&&S.bud.lock)return Math.max(0,Math.min(c.bal,(S.fin.sales||0)-(S.fin.buys||0)));return Math.max(0,c.bal)};
const KR=[[1,0.039],[3,0.049],[5,0.059]];
const krOpen=()=>(S.kr||[]).reduce((x,k)=>x+k.rest,0);
const krMax=()=>Math.max(0,Math.round((Math.max(3e5,scl()*0.8)-(S.kr||[]).reduce((x,k)=>x+k.a,0))/1e3)*1e3);
const pNum=v=>{const x=parseFloat(String(v==null?'':v).replace(/\s/g,'').replace(',','.'));return isFinite(x)?x:0};
const ann=(a,r,y)=>a*r/(1-(1+r)**-y);
function krTake(a,yi){const[y,r]=KR[yi]||KR[1];a=Math.round(+a);if(!(a>0)||a>krMax())return;const c=S.C[S.uc],pa=ann(a,r,y);S.kr=(S.kr||[]).concat({a,r,y,pa,rest:pa*y,s:S.season});c.bal+=a;
 msg('Kredit aufgenommen',`Die Bank überweist ${fm(a)} (${(r*100).toFixed(1).replace('.',',')} % Zinsen, ${y} ${y>1?'Jahre':'Jahr'}). Du zahlst ${fm(pa)} pro Saison zurück, insgesamt ${fm(pa*y)}.${S.bud&&S.bud.lock?' Wegen des Sparkurses darfst du das Geld nicht für Transfers ausgeben.':''}`,'news')}
function krStep(){if(!S.kr||!S.kr.length)return;const c=S.C[S.uc],NE=S.cal.length;let t=0;S.kr.forEach(k=>{const p=Math.min(k.rest,k.pa/NE);k.rest-=p;t+=p});S.kr=S.kr.filter(k=>k.rest>1);c.bal-=t;S.fin.kred=(S.fin.kred||0)+t}
function vBud(){const mx=krMax(),c=S.C[S.uc];
 return `${S.bud&&S.bud.lock?'<section class=card><h2>Sparkurs</h2><p class=t-r>Der Verein hat die letzte Saison im Minus beendet. Du darfst diese Saison nur ausgeben, was du durch Verkäufe einnimmst.</p><p>Noch ausgebbar: <b>'+fm(canSpend())+'</b></p></section>':''}
 <section class=card><h2>Kredite</h2>${(S.kr||[]).length?S.kr.map(k=>`<div class=br><span>${fm(k.a)} · ${(k.r*100).toFixed(1).replace('.',',')} % · ${k.y} J.</span><span>${fm(k.pa)}/Saison</span><b>noch ${fm(k.rest)}</b></div>`).join(''):'<p class=mu>Du hast keine offenen Kredite.</p>'}
 <p class=mu>Die Raten werden über die Saison verteilt abgebucht. Kreditrahmen noch: <b>${fm(mx)}</b>.</p>
 ${mx>=1e3?`<label class=fl>Betrag (Tsd. €)<input id=kra type=text inputmode=decimal autocomplete=off placeholder="z. B. 40" value="${esc(U.kra||'')}"></label>
 <label class=fl>Laufzeit<select id=kry>${KR.map(([y,r],i)=>`<option value=${i}${i===1?' selected':''}>${y} ${y>1?'Jahre':'Jahr'} · ${(r*100).toFixed(1).replace('.',',')} % Zinsen</option>`).join('')}</select></label>
 <button class=btn style="width:100%" data-act=krt>${U.krc?'Wirklich '+fm(pNum(U.kra)*1e3)+' aufnehmen? Tippen':'Kredit aufnehmen'}</button><p id=krres class=res></p>`:'<p class=t-w>Dein Kreditrahmen ist ausgeschöpft.</p>'}</section>`}
// ===== Zweite Mannschaft =====
const isRes=i=>S.C[i]&&S.C[i].par!=null;
function linkRes(){const byN={};S.C.forEach((c,i)=>{byN[S.L[c.lg].co+'|'+c.n]=i});S.C.forEach((c,i)=>{if(c.n==='HJK Klubi 04'){const p=byN[S.L[c.lg].co+'|HJK'];if(p!=null)c.par=p;return}const m=c.n.match(/^(.*) (II|III)$/);if(m){const p=byN[S.L[c.lg].co+'|'+m[1]+(m[2]==='III'?' II':'')];if(p!=null)c.par=p}})}
const resOK=(i,t)=>{const x=S.C[i];if(x.par==null)return true;const P=S.C[x.par];return S.L[P.lg].tier<t&&!P.nol};
function resFix(){for(let it=0;it<6;it++){let ch=0;S.C.forEach((x,i)=>{if(x.par==null||x.nol)return;const L=S.L[x.lg];if(resOK(i,L.tier))return;
  const nxs=S.L.map((l,k)=>k).filter(k=>S.L[k].co===L.co&&S.L[k].tier===L.tier+1),nx=nxs.length?nxs.sort((a,b)=>S.L[a].clubs.length-S.L[b].clubs.length)[0]:-1;ch=1;
  if(nx<0){L.clubs=L.clubs.filter(k=>k!==i);x.nol=1;return}
  const N=S.L[nx],cand=ltable(N).map(r=>r.i).filter(k=>resOK(k,L.tier))[0]??N.clubs.slice().sort((a,b)=>S.C[b].rep-S.C[a].rep).find(k=>resOK(k,L.tier));
  L.clubs=L.clubs.filter(k=>k!==i);N.clubs.push(i);x.lg=nx;if(cand!=null){N.clubs=N.clubs.filter(k=>k!==cand);L.clubs.push(cand);S.C[cand].lg=S.L.indexOf(L)}
  if(x.par===S.uc||S.C[x.par].par===S.uc)msg('Zweite Mannschaft',`Weil die erste Mannschaft jetzt in derselben oder einer tieferen Liga spielt, muss ${x.n} eine Liga tiefer in die ${N.n}.`,'news')});if(!ch)break}
 S.C.forEach((x,i)=>{if(!x.nol)return;const co=S.L[x.lg].co,low=S.L.map((l,k)=>[l,k]).filter(([l])=>l.co===co).sort((a,b)=>b[0].tier-a[0].tier||a[0].clubs.length-b[0].clubs.length)[0];if(low&&resOK(i,low[0].tier)){x.nol=0;x.lg=low[1];S.L[low[1]].clubs.push(i);if(x.par===S.uc)msg('Zweite Mannschaft',`${x.n} spielt ab der neuen Saison wieder in der ${low[0].n}.`,'news')}})}
const uc2=()=>{if(!S)return null;const i=S.C.findIndex(c=>c.par===S.uc);return i<0?null:i};
function ensureII(){if(uc2()!=null)return;const c=S.C[S.uc],L=S.L[c.lg],co=L.co,low=S.L.map((l,i)=>[l,i]).filter(([l])=>l.co===co).sort((a,b)=>b[0].tier-a[0].tier||a[0].clubs.length-b[0].clubs.length)[0];
 if(!low||low[0].tier<=L.tier)return;const li=low[1],nc={n:c.n+' II',s:(c.s+'2').slice(0,5),c:c.c,rep:Math.max(30,c.rep-12),lg:li,cap:1500,stad:c.stad,form:c.form,ment:2,press:1,line:[],bal:0,t:tbl0(),par:S.uc};
 S.C.push(nc);const ci=S.C.length-1;S.L[li].clubs.push(ci);genSquad(ci);squad(ci).forEach(p=>{if(p.age>24)p.age=ri(18,23)});quickPick(ci);
 msg('Zweite Mannschaft',`${c.n} hat jetzt eine zweite Mannschaft in der ${S.L[li].n}. ${S.L[li].fx.length&&S.ev>0?'Sie steigt ab der nächsten Saison in den Spielbetrieb ein. ':''}Unter Kader → 2. Mannschaft kannst du Spieler zwischen den Teams verschieben.`,'news')}
function moveII(id){const p=S.P[id],u2=uc2();if(!p||u2==null)return;const c=S.C[S.uc];
 if(p.club===S.uc){if(squad(u2).length>=30)return;const j=c.line.indexOf(id);if(j>=0)c.line[j]=null;setClub(p,u2);fillLine(S.uc);quickPick(u2)}
 else if(p.club===u2){if(squad(S.uc).length>=KMAX)return;setClub(p,S.uc);quickPick(u2)}}
function vII(){const u2=uc2();if(u2==null){const L=lgOf(S.uc);return `<section class=card><h2>2. Mannschaft</h2><p class=mu>Für ${esc(S.C[S.uc].n)} gibt es keine passende Liga für eine zweite Mannschaft – sie muss mindestens eine Liga unter der ersten spielen. Weitere untere Ligen kommen später dazu.</p></section>`}
 const c2=S.C[u2],L2=S.L[c2.lg],sq=squad(u2).sort((a,b)=>DPS.indexOf(dpOf(a))-DPS.indexOf(dpOf(b))||b.ovr-a.ovr),sq1=squad(S.uc).sort((a,b)=>a.ovr-b.ovr);
 const row=(p,dir)=>`<div class=iir><button class=prow data-act=pl data-id=${p.id}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><span class=pm><b>${esc(p.n)}</b><small>${p.age} J. · Stärke ${p.club===S.uc?p.ovr+dbS(dayB(p)):ovS(p)} · ${potShow(p)}${p.st.a?` · ${p.st.a} Sp., ${p.st.g} Tore`:''}</small></span></button><button class="btn s iib" data-act=mii data-id=${p.id} aria-label="${dir==='up'?'In die 1. Mannschaft':'In die 2. Mannschaft'}">${dir==='up'?'▲ 1.':'▼ 2.'}</button></div>`;
 return `<section class=card><div class=hd><h2>${esc(c2.n)}</h2>${crest(u2)}</div><p class=mu>${c2.nol?'Spielt in der 2. deild (wird nicht simuliert)':esc(L2.n)+' · '+(c2.t.p?posOf(u2)+'. Platz':'noch kein Spiel')} · ${sq.length} Spieler · Gehälter ${fm(sq.reduce((x,p)=>x+p.wage,0))} pro Jahr (zahlst du mit)</p>
 <p class=mu>Die zweite Mannschaft spielt automatisch. Junge Spieler sammeln hier Spielpraxis. Mit ▲ holst du einen Spieler in die 1. Mannschaft, mit ▼ schickst du ihn in die 2. Mannschaft.</p><div class=list>${sq.map(p=>row(p,'up')).join('')}</div></section>
 <section class=card><h2>Aus der 1. Mannschaft abgeben</h2><p class=mu>Spieler, die bei dir wenig spielen, bekommen in der 2. Mannschaft Einsätze.</p><div class=list>${sq1.slice(0,12).map(p=>row(p,'down')).join('')}</div></section>`}
// ===== Nationales und internationales Ansehen =====
const coM=ci=>cl(CO[S.L[S.C[ci].lg].co].m/1.3,0,1);
const ipBase=ci=>cl(S.C[ci].rep-(1-coM(ci))*20,15,95);
const capN=ci=>60+35*coM(ci);
function ipInit(){S.C.forEach((c,i)=>{if(c.ip==null)c.ip=Math.round(ipBase(i))})}
function repAdd(ci,v){const c=S.C[ci];if(v>0&&c.rep>capN(ci))v*=cl(1-(c.rep-capN(ci))/20,0.2,1);c.rep=cl(c.rep+v,30,95)}
function ipAdd(ci,v){const c=S.C[ci];if(c.ip==null)c.ip=ipBase(ci);if(v>0&&c.ip>85)v*=0.5;c.ip=cl(c.ip+v,10,99);if(v>0)repAdd(ci,v*0.25)}
const intF=()=>{const c=S.C[S.uc];return 1+Math.max(0,(c.ip??ipBase(S.uc))-ipBase(S.uc))/40};
const pTxt=v=>v<35?'Regional':v<50?'National bekannt':v<62?'Etabliert':v<75?'International bekannt':v<87?'Europäische Größe':'Weltklasse';
function newSeason(q){S.fin=fin0();S.cmp={};mkCal();S.L.forEach(mkLeagueFix);S.C.forEach(c=>c.t=tbl0());S.EU=emptyEU();setupCups();
 S.ev=0;S.neg={};S.board.warned=0;S.fl={};setTarget();S.C.forEach((c,i)=>{if(i===S.uc)fillLine(i);else quickPick(i)});
 setupQuali(q);setBudget()}
function newGame(mgr,ci,opt){opt=opt||{};S={v:2,mgr,uc:ci,season:2026,ev:0,nid:1,P:{},C:[],L:[],EU:{},cal:[],inbox:[],fin:fin0(),train:{focus:'Ausgewogen',int:'Normal'},board:{conf:60,tgt:null,warned:0,fs:2026},hist:[],neg:{},price:0,att:0,over:'',fl:{},jobs:[]};IDX=null;
 LGS.forEach(l=>S.L.push({n:l.n,co:l.co,tier:l.tier,clubs:[],fx:[],ev:[]}));
 DB.forEach(d=>{const li=lgOfD(d);S.C.push(newClub(d,li));S.L[li].clubs.push(S.C.length-1)});
 S.C.forEach((c,i)=>genSquad(i));S.rel={_init:1};for(let k=0;k<150;k++){const p=genP(pick(POS),ri(54,74),-1,ri(19,33),pick(FOREIGN));p.con=0}
 S.own=opt.own?1:0;S.pv=opt.pv||0;S.dif='Normal';S.off=(opt.off||[]).filter(i=>i!==S.L[S.C[ci].lg].co);S.C[ci].bal=Math.round(S.C[ci].bal*({Leicht:1.6,Normal:1,Schwer:0.6})[S.dif]);S.price=BP(ci);linkRes();ensureII();ipInit();facInit();initCoef();newSeason(qualify(1));pickStars();ensureDyn();
 msg('Willkommen im Verein',`Hallo ${mgr}, der Vorstand von ${S.C[ci].n} heißt dich als neuen Cheftrainer willkommen. Saisonziel: ${S.board.tgt.txt}. Das Transferfenster ist bis 1. September offen. Schau dir Kader, Taktik und Transfermarkt an – dann geht es los.`);
 save();U.tab='buero';U.lsel=String(S.C[ci].lg);U.lgmd=-1;render()}
function autoPick(ci,keepB){const c=S.C[ci],F=FORM[c.form],keep=new Set(c.line||[]),pool=squad(ci).filter(avail),line=Array(F.length).fill(null),used=new Set();
 for(let k=0;k<F.length;k++){let bi=-1,bp=null,bv=-1;for(let i=0;i<F.length;i++){if(line[i]!=null)continue;for(const p of pool){if(used.has(p.id))continue;const v=eff(p,F[i][0])*sideF(p,DSIDE[slotD(c.form,i)])*(keepB&&keep.has(p.id)?1.15:1);if(v>bv){bv=v;bi=i;bp=p}}}if(!bp)break;line[bi]=bp.id;used.add(bp.id)}c.line=line}
function quickPick(ci){const c=S.C[ci],pool=squad(ci).filter(avail),used=new Set();c.line=FORM[c.form].map(([sp],i)=>{const sd=DSIDE[slotD(c.form,i)];let b=null,bv=-1;for(const p of pool){if(used.has(p.id))continue;const v=eff(p,sp)*sideF(p,sd);if(v>bv){bv=v;b=p}}if(b){used.add(b.id);return b.id}return null})}
function fillLine(ci){const c=S.C[ci],F=FORM[c.form],out=[];c.line.length=F.length;
 for(let i=0;i<F.length;i++){const id=c.line[i],p=id!=null?S.P[id]:null;if(p&&p.club===ci&&avail(p))continue;if(p&&p.club===ci)out.push(p.n);c.line[i]=null}
 const used=new Set(c.line.filter(x=>x!=null)),pool=squad(ci).filter(p=>avail(p)&&!used.has(p.id));
 for(let i=0;i<F.length;i++){if(c.line[i]!=null)continue;let best=null,bv=-1;for(const p of pool){if(used.has(p.id))continue;const v=eff(p,F[i][0])*sideF(p,DSIDE[slotD(c.form,i)]);if(v>bv){bv=v;best=p}}if(best){c.line[i]=best.id;used.add(best.id)}}return out}

// ---------- Spiel-Engine ----------
function benchOf(ci){const line=new Set(S.C[ci].line);return squad(ci).filter(p=>avail(p)&&!line.has(p.id)).sort((a,b)=>b.ovr-a.ovr).slice(0,9).map(p=>p.id)}
function team(ci,home,light){const c=S.C[ci];return{ci,home,slots:FORM[c.form].map(s=>s[0]),sd:FORM[c.form].map((s,i)=>DSIDE[slotD(c.form,i)]||''),on:c.line.slice(0,11).map(x=>x??null),bench:light?[]:benchOf(ci),used:[],subs:0,ment:c.ment-2,press:c.press-1,tac:tacOf(c),pi:c.pi||[]}}
function oppScout(f){if(!S||f.h!==S.uc&&f.a!==S.uc)return;const o=f.h===S.uc?f.a:f.h;if(o==null||o<0||!S.C[o])return;S.kn=S.kn||{};squad(o).forEach(p=>{S.kn[p.id]=100})}
function newMatch(f){oppScout(f);const M={f,auto:1,t:[team(f.h,f.nt?0:1),team(f.a,0)],min:0,g:[0,0],sh:[0,0],sot:[0,0],ps:[0,0],ev:[],rt:{},yc:{}};M.t.forEach(T=>T.on.forEach(id=>{if(id!=null)M.rt[id]=6}));return M}
function rate(T){let d=0,m=0,a=0,wd=0,wm=0,wa=0,ivs=0,ivn=0,mid=0,mn=0;const tc=T.tac||TACD,pi=T.pi||[],wf=[1.1,1,0.92][tc.width],ww=[0.85,1,1.15][tc.width];T.slots.forEach((sp,i)=>{const w0=W[sp],q=pi[i]||0,wide=sp==='FL'||sp==='AV',w=[w0[0]*(1-0.3*q),w0[1],w0[2]*(1+0.3*q)*(wide?ww:['ZM','OM','ST'].includes(sp)?wf:1)];wd+=w[0];wm+=w[1];wa+=w[2];const id=T.on[i];if(id==null)return;const e=eff(S.P[id],sp)*sideF(S.P[id],(T.sd||[])[i]);d+=w[0]*e;m+=w[1]*e;a+=w[2]*e;if(sp==='IV'){ivs+=e;ivn++}if(['DM','ZM','OM'].includes(sp)){mid+=e;mn++}});
 const iq=ivn?ivs/ivn:60,mq=cl(((mn?mid/mn:60)-65)/10,-1,1),tf={d:[1.03,1,0.97][tc.line]*(tc.trap?(iq>=72?1.03:iq>=64?1:0.96):1)*[1.02,1,0.97][tc.tempo]*[0.98,1,1.03][tc.hard]*(tc.mark?1.02:1),m:[0.98,1,1.03][tc.line]*[1+0.03*mq,1,0.97][tc.build],a:[1,1,1.03][tc.build]*[0.97,1,1.04][tc.tempo]*(tc.ctr?(T.ment<0?1.05:0.98):1)};
 const h=(T.home?1.03:1)*(T.ci===S.uc?1+((S.chem??60)-60)*0.0015:1),tb=T.ci===S.uc?S.train.focus:'';
 return{d:Math.max(1,d/wd*h*tf.d*(1-0.025*T.ment)*(tb==='Abwehr'?1.02:1)),m:Math.max(1,m/wm*h*tf.m*(1+0.02*T.press)*(1+0.01*T.ment)*(tb==='Taktik'?1.02:1)),a:Math.max(1,a/wa*h*tf.a*(1+0.03*T.ment)*(tb==='Angriff'?1.02:1))}}
function wpick(arr,wf){let s=0;const w=arr.map(x=>{const v=Math.max(0,wf(x));s+=v;return v});if(s<=0)return null;let r=R()*s;for(let i=0;i<arr.length;i++){r-=w[i];if(r<=0)return arr[i]}return arr[arr.length-1]}
const onField=T=>T.on.map((id,i)=>id==null?null:{id,sp:T.slots[i],i}).filter(Boolean);
const ev=(M,s,t,txt,p)=>M.ev.push({m:M.min,s,t,txt,p});
function step(M){if(!M.su)matchSetup(M);M.min++;const[A,B]=M.t;specials(M);
 M.t.forEach((T,s)=>{if(T.ci!==S.uc&&M.min>=70){const d=M.g[s]-M.g[1-s];if(d<0)T.ment=2;else if(d>0)T.ment=-1}});
 const r=[rate(A),rate(B)],sh=1/(1+(r[1].m/r[0].m)**3);M.ps[0]+=sh;M.ps[1]+=1-sh;
 M.t.forEach(T=>onField(T).forEach(o=>{const p=S.P[o.id];p.fit=Math.max(15,p.fit-0.3*(1+0.25*T.press)*tfit(T)*(p.age>30?1.15:1)*(0.7+R()*0.6))}));
 if(R()<0.19*(1+0.03*(A.ment+B.ment))*tgo(A,B))shot(M,R()<sh?0:1,r);if(R()<0.11)corner(M,R()<sh?0:1,r);if(R()<0.036)freeKick(M,R()<sh*0.8+0.1?0:1,r);if(R()<0.0008)ownGoal(M,R()<sh?0:1);if(R()<0.0024)pen(M,R()<sh?0:1);
 for(let s=0;s<2;s++){const T=M.t[s];
  if(R()<0.017*tcard(T)){const o=wpick(onField(T),o=>CW[o.sp]);if(o)card(M,s,o,0)}
  if(R()<0.00025*tcard(T)){const o=wpick(onField(T),o=>CW[o.sp]);if(o)card(M,s,o,1)}
  if(R()<0.0007){const f=onField(T);if(f.length)injure(M,s,pick(f))}
  if((T.ci!==S.uc||M.auto)&&[60,68,76,84].includes(M.min)&&T.subs<5)aiSub(M,s)}
 if(M.min===45)ev(M,-1,'info','Halbzeit – '+M.g[0]+':'+M.g[1]);
 if(M.min===90){ev(M,-1,'info','Abpfiff – Endstand '+M.g[0]+':'+M.g[1]);if((M.f.ko&&M.g[0]===M.g[1])||(M.f.leg===2&&M.g[0]+M.f.p1[0]===M.g[1]+M.f.p1[1])){M.pw=R()<0.5?0:1;ev(M,-1,'info',`Elfmeterschießen! ${S.C[M.t[M.pw].ci].n} gewinnt und kommt weiter.`)}}}
const tfit=T=>{const t=T.tac||TACD;return [0.95,1,1.08][t.tempo]*(t.mark?1.06:1)};
const tgo=(A,B)=>{const f=T=>[0.95,1,1.06][(T.tac||TACD).tempo];return f(A)*f(B)};
const tcard=T=>[0.6,1,1.6][(T.tac||TACD).hard];
function penTaker(T){const c=S.C[T.ci],of=onField(T);if(c.pk&&of.some(o=>o.id===c.pk))return c.pk;const b=of.filter(o=>o.sp!=='TW').sort((a,b)=>S.P[b.id].ovr*(SW[b.sp]||1)-S.P[a.id].ovr*(SW[a.sp]||1))[0];return b?b.id:null}
const penConv=p=>cl(0.74+(p.ovr-70)*0.006+(p.chr==='calm'?0.04:p.chr==='hot'?-0.03:0),0.55,0.92);
function pen(M,s){const T=M.t[s],O=M.t[1-s],tk=penTaker(T);if(!tk)return;const gk=onField(O).find(x=>x.sp==='TW'),p=S.P[tk];M.sh[s]++;mxg(M,s,0.76);
 if(R()<penConv(p)){M.sot[s]++;M.g[s]++;p.st.g++;M.rt[tk]+=0.8;ev(M,s,'goal',`ELFMETER für ${S.C[T.ci].n}! ${nm(tk)} verwandelt sicher zum ${M.g[0]}:${M.g[1]}`,tk)}
 else{M.rt[tk]-=0.6;if(gk)M.rt[gk.id]+=0.6;ev(M,s,'ch',`Elfmeter für ${S.C[T.ci].n} – ${nm(tk)} scheitert${gk?' an '+nm(gk.id):''}!`)}}

// ===== Spielertypen, Standards, Sonderereignisse =====
const ph=(p,k)=>((p.id*2654435761+k*40503)>>>0)%100;
const isKopf=p=>p&&['IV','ST','DM'].includes(p.pos)?ph(p,1)<24:p&&p.pos!=='TW'&&ph(p,1)<7;
const isFrei=p=>p&&['OM','ZM','FL','ST','AV'].includes(p.pos)&&ph(p,2)<10;
const traitTxt=p=>[isKopf(p)?'Kopfballstark':'',isFrei(p)?'Freistoßspezialist':''].filter(Boolean).join(', ');
const HW={TW:0,IV:2.4,AV:.6,DM:1,ZM:.6,OM:.5,FL:.5,ST:2.6};
function spTaker(T){const of=onField(T).filter(o=>o.sp!=='TW');if(!of.length)return null;return of.slice().sort((a,b)=>(eff(S.P[b.id],b.sp)+(isFrei(S.P[b.id])?12:0)+(['OM','ZM','FL'].includes(b.sp)?4:0))-(eff(S.P[a.id],a.sp)+(isFrei(S.P[a.id])?12:0)+(['OM','ZM','FL'].includes(a.sp)?4:0)))[0]}
const hasVAR=ci=>{const L=lgOf(ci);return L.tier===1&&CO[L.co].m>=0.3};
function goalFx(M,s,id,txt,extra){const T=M.t[s],O=M.t[1-s];M.sot[s]++;M.g[s]++;if(id!=null){S.P[id].st.g++;M.rt[id]+=1}onField(T).forEach(x=>M.rt[x.id]+=0.05);onField(O).forEach(x=>M.rt[x.id]-=(['TW','IV','AV'].includes(x.sp)?0.25:0.05));M.ev.push({m:M.min,s,t:'goal',txt,p:id,...(extra||{})})}
function corner(M,s,r){const T=M.t[s],O=M.t[1-s],tk=spTaker(T);if(!tk)return;const of=onField(T).filter(o=>o.id!==tk.id&&o.sp!=='TW');if(!of.length)return;
 const h=wpick(of,o=>HW[o.sp]*(isKopf(S.P[o.id])?2.6:1)*(eff(S.P[o.id],o.sp)/60)**1.2),hp=S.P[h.id],conv=cl(0.032*(eff(hp,h.sp)/65)**1.5*(isKopf(hp)?1.5:1)*(r[s].a/r[1-s].d)**0.8*(M.wf||1),0.01,0.09);mst(M,'ck',s);mxg(M,s,conv);
 if(R()<conv){M.sh[s]++;S.P[tk.id].st.as++;M.rt[tk.id]+=0.6;goalFx(M,s,h.id,`TOR für ${S.C[T.ci].n}! Ecke von ${nm(tk.id)}, ${nm(h.id)} köpft zum ${M.g[0]+(s===0?1:0)}:${M.g[1]+(s===1?1:0)} ein!`,{sp:1})}
 else{if(R()<0.4){M.sh[s]++;if(R()<0.4)M.sot[s]++}if(R()<0.18)ev(M,s,'ch',pick([`Ecke von ${nm(tk.id)} – ${nm(h.id)} köpft knapp drüber.`,`Ecke für ${S.C[T.ci].s}, die Abwehr klärt.`,`Kopfball ${nm(h.id)} nach einer Ecke – gehalten.`]))}}
function freeKick(M,s,r){const T=M.t[s],O=M.t[1-s],tk=spTaker(T);if(!tk)return;const p=S.P[tk.id],conv=cl(0.024*(eff(p,tk.sp)/68)**2*(isFrei(p)?2.4:1)*(M.wf||1),0.005,0.12);mxg(M,s,conv);M.sh[s]++;
 if(R()<conv)goalFx(M,s,tk.id,`TOR für ${S.C[T.ci].n}! ${nm(tk.id)} zirkelt den Freistoß direkt ins Netz – ${M.g[0]+(s===0?1:0)}:${M.g[1]+(s===1?1:0)}!`,{sp:2});
 else{const gk=onField(O).find(x=>x.sp==='TW');if(R()<0.35)M.sot[s]++;if(R()<0.45)ev(M,s,'ch',R()<0.5&&gk?`Freistoß von ${nm(tk.id)} – ${nm(gk.id)} fischt ihn aus dem Winkel!`:`Freistoß von ${nm(tk.id)} – knapp über die Latte.`)}}
function ownGoal(M,s){const T=M.t[s],O=M.t[1-s],d=wpick(onField(O).filter(o=>o.sp!=='ST'),o=>({TW:.5,IV:3,AV:1.5,DM:1}[o.sp]||.4));if(!d)return;M.rt[d.id]-=1;goalFx(M,s,null,`Eigentor! ${nm(d.id)} (${S.C[O.ci].s}) lenkt den Ball ins eigene Tor – ${M.g[0]+(s===0?1:0)}:${M.g[1]+(s===1?1:0)}.`,{og:d.id})}
const WX=[['Starkregen','Es schüttet wie aus Eimern – der Rasen ist tief.',0.92],['Sturm','Heftiger Wind fegt durchs Stadion.',0.9],['Nebel','Dichter Nebel liegt über dem Platz.',0.93],['Schnee','Es schneit – der Ball rollt schwer.',0.88],['Hitze','Brütende Hitze im Stadion.',0.97]];
function matchSetup(M){if(M.su)return;M.su=1;M.wf=1;M.sx=[];return;const mo=evDate(Math.min(S.ev,S.cal.length-1)).getMonth(),win=[10,11,0,1,2].includes(mo);
 if(R()<0.16){let w=pick(WX);if(w[0]==='Schnee'&&!win)w=WX[0];if(w[0]==='Hitze'&&win)w=WX[1];M.wx=w[0];M.wf=w[2];ev(M,-1,'info','Wetter: '+w[1])}
 const sx=[];if(R()<0.02)sx.push(['flitzer',ri(10,85)]);if(R()<0.035)sx.push(['pyro',ri(5,88)]);if(R()<0.01)sx.push(['licht',ri(20,80)]);if(R()<0.006)sx.push(['schiri',ri(15,80)]);if(R()<0.006)sx.push(['hund',ri(5,85)]);if(M.wx==='Nebel'&&R()<0.15)sx.push(['nebel',ri(30,75)]);M.sx=sx}
function specials(M){(M.sx||[]).forEach(([k,m])=>{if(m!==M.min)return;const H=S.C[M.t[0].ci],A=S.C[M.t[1].ci];
 if(k==='flitzer')ev(M,-1,'info',pick(['Ein Flitzer rennt über den Platz! Die Ordner brauchen eine Weile, bis sie ihn erwischen.','Flitzer! Ein Fan stürmt aufs Feld und will ein Selfie – das Spiel ist kurz unterbrochen.']));
 if(k==='pyro'){const s=R()<0.6?0:1,c=M.t[s].ci,fine=Math.round(Math.max(2e3,4e4*Math.sqrt(cl(mm(c),0.004,1)))/1e3)*1e3;M.fines=M.fines||[];M.fines.push([c,fine]);ev(M,-1,'info',`Pyrotechnik im Fanblock von ${S.C[c].n}! Der Schiedsrichter unterbricht das Spiel für einige Minuten. Dem Verein droht eine Geldstrafe.`)}
 if(k==='licht'){ev(M,-1,'info','Flutlichtausfall! Das Stadion liegt im Dunkeln, nach 15 Minuten geht es weiter.');M.t.forEach(T=>onField(T).forEach(o=>{const p=S.P[o.id];p.fit=Math.min(100,p.fit+6)}))}
 if(k==='schiri')ev(M,-1,'info','Der Schiedsrichter verletzt sich und muss ausgewechselt werden – der Vierte Offizielle übernimmt.');
 if(k==='hund')ev(M,-1,'info',pick(['Ein Hund läuft aufs Spielfeld und jagt dem Ball hinterher – das Publikum feiert ihn.','Der Ball ist geplatzt! Kurze Unterbrechung.']));
 if(k==='nebel')ev(M,-1,'info','Der Nebel wird so dicht, dass der Schiedsrichter das Spiel für 20 Minuten unterbricht. Dann geht es weiter.')})}
function matchFines(M){(M.fines||[]).forEach(([c,f])=>{S.C[c].bal-=f;if(c===S.uc){S.fin.ops+=f;msg('Geldstrafe wegen Pyrotechnik',`Wegen Pyrotechnik im Fanblock muss ${S.C[c].n} ${fm(f)} Strafe zahlen.`)}})}
function shot(M,s,r){const T=M.t[s],O=M.t[1-s],conv=cl(0.099*(r[s].a/r[1-s].d)**2.5,0.035,0.3);mxg(M,s,conv*(0.5+R()));
 const o=wpick(onField(T),o=>SW[o.sp]*(eff(S.P[o.id],o.sp)/60)**1.3/(1+S.P[o.id].st.g/14));if(!o)return;const p=S.P[o.id];M.sh[s]++;const gk=onField(O).find(x=>x.sp==='TW');
 if(R()<conv*(M.wf||1)){M.sot[s]++;M.g[s]++;p.st.g++;M.rt[o.id]+=1;let at='';
  if(R()<0.75){const a=wpick(onField(T).filter(x=>x.id!==o.id),x=>AW[x.sp]);if(a){S.P[a.id].st.as++;M.rt[a.id]+=0.6;at=' – Vorlage: '+nm(a.id)}}
  onField(T).forEach(x=>M.rt[x.id]+=0.05);onField(O).forEach(x=>M.rt[x.id]-=(['TW','IV','AV'].includes(x.sp)?0.25:0.05));
  ev(M,s,'goal',`TOR für ${S.C[T.ci].n}! ${nm(o.id)} trifft zum ${M.g[0]}:${M.g[1]}${at}`,o.id)}
 else if(R()<0.4){M.sot[s]++;if(gk){M.rt[gk.id]+=0.15;if(R()<0.6)ev(M,s,'ch',pick([`Starke Parade von ${nm(gk.id)} gegen ${nm(o.id)}!`,`${nm(gk.id)} ist zur Stelle und hält den Schuss von ${nm(o.id)}.`,`Kopfball von ${nm(o.id)} – ${nm(gk.id)} pariert.`]))}}
 else if(R()<0.45)ev(M,s,'ch',pick([`${nm(o.id)} zieht ab – knapp vorbei.`,`${nm(o.id)} köpft über das Tor.`,`Der Schuss von ${nm(o.id)} wird geblockt.`,`${nm(o.id)} trifft nur den Pfosten!`,`Freistoß von ${nm(o.id)} – über die Latte.`]))}
function mst(M,k,s){(M[k]||(M[k]=[0,0]))[s]++}
function mxg(M,s,v){(M.xg||(M.xg=[0,0]))[s]+=v}
function card(M,s,o,straight){const p=S.P[o.id],T=M.t[s];if(!straight&&M.yc[o.id]&&R()<0.65)return;
 if(!straight&&!M.yc[o.id]){mst(M,'yl',s);M.yc[o.id]=1;p.yc++;M.rt[o.id]-=0.3;if(p.yc>=5){p.yc=0;p.sus=Math.max(p.sus,2);ev(M,s,'yc',`Gelbe Karte für ${nm(o.id)} (${S.C[T.ci].s}) – die fünfte, er ist im nächsten Spiel gesperrt.`)}else ev(M,s,'yc',`Gelbe Karte für ${nm(o.id)} (${S.C[T.ci].s}).`);return}
 const two=!straight;if(two)mst(M,'yl',s);mst(M,'rd',s);T.on[o.i]=null;M.rt[o.id]-=1.5;p.sus=Math.max(p.sus,(two?1:ri(1,3))+1);
 ev(M,s,'rc',two?`Gelb-Rot für ${nm(o.id)}! ${S.C[T.ci].n} nur noch zu zehnt.`:`Rote Karte für ${nm(o.id)}! ${S.C[T.ci].n} muss in Unterzahl weiterspielen.`,o.id)}
function injure(M,s,o){const p=S.P[o.id],T=M.t[s],j=R()<0.06?INJ[5]:pick(INJ.slice(0,5)),d=ri(j[1],j[2]);p.inj=d+1;p.injn=j[0];
 ev(M,s,'inj',`${nm(o.id)} verletzt sich (${j[0]}, fällt ca. ${d} ${d===1?'Spiel':'Spiele'} aus).`);
 if(T.subs<5){const b=bestBench(T,o.sp);if(b!=null){doSub(M,s,o.i,b);return}}T.on[o.i]=null}
function bestBench(T,sp){let best=null,bv=-1;for(const id of T.bench){const v=eff(S.P[id],sp);if(v>bv){bv=v;best=id}}return best}
function doSub(M,s,i,inId){const T=M.t[s],out=T.on[i];T.on[i]=inId;T.bench=T.bench.filter(x=>x!==inId);if(out!=null)T.used.push(out);T.subs++;M.rt[inId]=M.rt[inId]??6;
 ev(M,s,'sub',`Wechsel bei ${S.C[T.ci].s}: ${nm(inId)} kommt für ${out!=null?nm(out):'–'}.`)}
function aiSub(M,s){const T=M.t[s],o=onField(T).filter(x=>x.sp!=='TW').sort((a,b)=>S.P[a.id].fit-S.P[b.id].fit)[0];if(!o||(S.P[o.id].fit>72&&R()<0.6))return;
 const b=bestBench(T,o.sp);if(b!=null&&eff(S.P[b],o.sp)>eff(S.P[o.id],o.sp)*0.92)doSub(M,s,o.i,b)}
function fastSim(f){oppScout(f);const A=team(f.h,f.nt?0:1,1),B=team(f.a,0,1),M={f,t:[A,B],g:[0,0],ev:[],rt:{},fast:1},r=[rate(A),rate(B)],sh=1/(1+(r[1].m/r[0].m)**3);
 [A,B].forEach((T,s)=>{const of=onField(T);of.forEach(o=>{M.rt[o.id]=6.2;const p=S.P[o.id];p.fit=Math.max(15,p.fit-(22+R()*10)*(1+0.25*T.press)*tfit(T)*(p.age>30?1.1:1))});
  const n=Math.round(18.6*tgo(A,B)*(s?1-sh:sh)*(0.75+R()*0.5)),conv=cl(0.099*(r[s].a/r[1-s].d)**2.5,0.035,0.3);
  for(let k=0;k<n;k++)if(R()<conv){M.g[s]++;const o=wpick(of,o=>SW[o.sp]*(eff(S.P[o.id],o.sp)/60)**1.3/(1+S.P[o.id].st.g/14));if(o){S.P[o.id].st.g++;M.rt[o.id]+=1;let at='';if(R()<0.75){const a=wpick(of.filter(x=>x.id!==o.id),x=>AW[x.sp]);if(a){S.P[a.id].st.as++;M.rt[a.id]+=0.6;at=' – Vorlage: '+nm(a.id)}}M.ev.push({m:ri(1,90),s,t:'goal',txt:`Tor für ${S.C[T.ci].s}: ${nm(o.id)}${at}`,p:o.id})}}
  {const share=s?1-sh:sh,tk=spTaker(T),O=[A,B][1-s],fg=(id,txt,ex)=>{M.g[s]++;if(id!=null){S.P[id].st.g++;M.rt[id]+=1}M.ev.push({m:ri(1,90),s,t:'goal',txt,p:id,...(ex||{})})};
   if(tk){const hs=of.filter(o=>o.sp!=='TW'&&o.id!==tk.id),cN=Math.round(9.9*share*(0.7+R()*0.6)),fN=Math.round(3.2*(0.1+0.8*share)*(0.6+R()*0.8));
    for(let k=0;k<cN;k++){if(!hs.length)break;const h=wpick(hs,o=>HW[o.sp]*(isKopf(S.P[o.id])?2.6:1)*(eff(S.P[o.id],o.sp)/60)**1.2),hp=S.P[h.id];if(R()<cl(0.032*(eff(hp,h.sp)/65)**1.5*(isKopf(hp)?1.5:1)*(r[s].a/r[1-s].d)**0.8,0.01,0.09)){S.P[tk.id].st.as++;M.rt[tk.id]+=0.6;fg(h.id,`Tor für ${S.C[T.ci].s}: ${nm(h.id)} (Kopfball nach Ecke)`,{sp:1})}}
    const tp=S.P[tk.id];for(let k=0;k<fN;k++)if(R()<cl(0.024*(eff(tp,tk.sp)/68)**2*(isFrei(tp)?2.4:1),0.005,0.12))fg(tk.id,`Tor für ${S.C[T.ci].s}: ${nm(tk.id)} (Freistoß)`,{sp:2})}
   if(R()<0.036){const d=wpick(onField(O).filter(o=>o.sp!=='ST'),o=>({TW:.5,IV:3,AV:1.5,DM:1}[o.sp]||.4));if(d){M.rt[d.id]-=1;fg(null,`Eigentor von ${nm(d.id)}`,{og:d.id})}}}
  if(R()<0.11){const tk=penTaker(T);if(tk){const p=S.P[tk];if(R()<penConv(p)){M.g[s]++;p.st.g++;M.rt[tk]+=0.8;M.ev.push({m:ri(1,90),s,t:'goal',txt:`Tor für ${S.C[T.ci].s}: ${nm(tk)} (Elfmeter)`,p:tk,pk:1})}}}
  {const yc={};for(let k=0;k<6;k++){if(R()>=0.27*tcard(T))continue;const o=wpick(of,o=>CW[o.sp]);if(!o)continue;const p=S.P[o.id];if(yc[o.id]){if(R()<0.5){p.sus=Math.max(p.sus,2);M.rt[o.id]-=1.5;M.ev.push({m:ri(50,90),s,t:'rc',txt:`Gelb-Rot für ${nm(o.id)} (${S.C[T.ci].s})`,p:o.id})}continue}yc[o.id]=1;M.rt[o.id]-=0.3;p.yc++;if(p.yc>=5){p.yc=0;p.sus=Math.max(p.sus,2)}}}
  if(R()<0.035*tcard(T)){const o=wpick(of,o=>CW[o.sp]);if(o){S.P[o.id].sus=Math.max(S.P[o.id].sus,ri(1,3)+1);M.rt[o.id]-=1.5;M.ev.push({m:ri(20,90),s,t:'rc',txt:`Rote Karte für ${nm(o.id)} (${S.C[T.ci].s})`,p:o.id})}}
  if(R()<0.063&&of.length){const o=pick(of),p=S.P[o.id],j=R()<0.06?INJ[5]:pick(INJ.slice(0,5)),d=ri(j[1],j[2]);p.inj=d+1;p.injn=j[0];M.ev.push({m:ri(1,90),s,t:'inj',txt:`${nm(o.id)} verletzt (${j[0]}, ca. ${d} Spiele)`})}});
 [A,B].forEach((T,s)=>onField(T).forEach(x=>{M.rt[x.id]+=M.g[s]*0.05-M.g[1-s]*(['TW','IV','AV'].includes(x.sp)?0.25:0.05)}));
 if((f.ko&&M.g[0]===M.g[1])||(f.leg===2&&M.g[0]+f.p1[0]===M.g[1]+f.p1[1]))M.pw=R()<0.5?0:1;M.ev.sort((a,b)=>a.m-b.m);return M}
function cpAdd(ci,v){if(!S.cpt)return;const id=CO[lgOf(ci).co].id;S.cpt[id]=(S.cpt[id]||0)+v}
function finish(M){const f=M.f;f.hg=M.g[0];f.ag=M.g[1];if(f.cp&&f.cp!=='cup'){const wg={cl:1,el:0.7,ecl:0.5,q:0.4}[f.cp]??0.5,d=Math.sign(f.hg-f.ag);if(d>0)ipAdd(f.h,0.25*wg);else if(d<0)ipAdd(f.a,0.25*wg);else{ipAdd(f.h,0.1*wg);ipAdd(f.a,0.1*wg)}}if(f.cp&&f.cp!=='cup'){const m=f.cp==='q'?0.5:1,d=Math.sign(f.hg-f.ag);cpAdd(f.h,(d>0?2:d===0?1:0)*m);cpAdd(f.a,(d<0?2:d===0?1:0)*m)}if(f.leg===2){const a=f.hg+f.p1[0],b=f.ag+f.p1[1];if(a!==b)f.w=a>b?f.h:f.a;else{f.pen=1;f.w=M.pw===1?f.a:f.h}}if(f.ko){if(f.hg!==f.ag)f.w=f.hg>f.ag?f.h:f.a;else{f.pen=1;f.w=M.pw===1?f.a:f.h}}
 M.t.forEach((T,s)=>{const gf=M.g[s],ga=M.g[1-s],rr=Math.sign(gf-ga),t=f.cp?(f.ko||f.q?null:S.EU[f.cp].gt[T.ci]):S.C[T.ci].t;
  if(t){t.p++;t.gf+=gf;t.ga+=ga;if(rr>0){t.w++;t.pts+=3}else if(!rr){t.d++;t.pts++}else t.l++;t.last=(t.last||[]).concat(rr>0?'S':rr<0?'N':'U').slice(-5)}
  if(f.cp&&!f.ko&&!f.q&&T.ci===S.uc){const E=EUP[f.cp],pz=rr>0?E.w:!rr?E.d:0;if(pz){S.C[S.uc].bal+=pz;S.fin.euro+=pz}}
  const sq=squad(T.ci),cut=sq.map(p=>p.ovr).sort((a,b)=>b-a)[10]||0;
  sq.forEach(p=>{if(p.id in M.rt){let r=M.rt[p.id]+rr*0.3+(R()-.5)*0.8;r=Math.round(cl(r,3,10)*10)/10;M.rt[p.id]=r;p.st.a++;if(p.ap&&T.ci===S.uc){S.C[S.uc].bal-=p.ap;S.fin.wages+=p.ap}p.st.r+=r;if(T.ci===S.uc)p.lr=[r,S.ev];p.form=cl(p.form*0.6+(r-6.6)*1.2,-3,3);p.mor=cl(p.mor+(rr>0?3.5:rr<0?-3:0),0,100)}
   else{p.form*=0.85;p.mor=cl(p.mor+(rr>0?1:rr<0?-1:0)-(p.ovr>=cut&&avail(p)?2:0),0,100)}})});M.t.forEach(T=>{if(T.ci!==S.uc)return;onField(T).forEach(o=>{const p=S.P[o.id];if(!p||o.sp===p.pos||o.sp==='TW'||p.pos==='TW'||altOf(p).includes(o.sp))return;p.op=p.op||{};p.op[o.sp]=(p.op[o.sp]||0)+1})});if(f.cp&&f.cp!=='cup'&&f.w!=null&&(f.ko||f.leg===2))ipAdd(f.w,({cl:1.5,el:1,ecl:0.7,q:0.4}[f.cp]??0.6));fRep(M)}

// ---------- Ablauf ----------
function evFix(e){const out=[];S.L.forEach(L=>{if(isOff(L.co))return;const r=L.ev.indexOf(e);if(r>=0)out.push(...L.fx[r])});const k=S.cal[e]?S.cal[e].e:-1;if(k>=0)for(const cp of CPS)(S.EU[cp].rounds[k]||[]).forEach(f=>out.push(f));if(S.cal[e]&&S.cal[e].q!=null)out.push(...qFix(S.cal[e].q));if(S.cal[e]&&S.cal[e].c!=null)out.push(...cupFix(S.cal[e].c));return out}
function userFixAt(e){const L=lgOf(S.uc),r=L.ev.indexOf(e);if(r>=0){const f=L.fx[r].find(f=>f.h===S.uc||f.a===S.uc);if(f)return f}if(S.cal[e].q!=null){const f=qFix(S.cal[e].q).find(f=>f.h===S.uc||f.a===S.uc);if(f)return f}if(S.cal[e].c!=null){const f=cupFix(S.cal[e].c).find(f=>f.h===S.uc||f.a===S.uc);if(f)return f}const k=S.cal[e].e;if(k>=0)for(const cp of CPS){const f=(S.EU[cp].rounds[k]||[]).find(f=>f.h===S.uc||f.a===S.uc);if(f)return f}return null}
function nextUser(){for(let e=S.ev;e<S.cal.length;e++){const f=userFixAt(e);if(f)return{e,f}}return null}
function label(f){if(f.lab)return f.lab;if(f.cp){const E=S.EU[f.cp],k=E.rounds.findIndex(r=>r&&r.includes(f));return E.n+' · '+(f.ko?RN[k]:'Gruppe '+'ABCDEFGH'[f.g]+', '+(k+1)+'. Spieltag')}
 const L=S.L.find(L=>L.fx.some(r=>r.includes(f)));return L?L.n+' · '+(L.fx.findIndex(r=>r.includes(f))+1)+'. Spieltag':''}
function lpTable(E){return E.teams.map(i=>({i,...E.gt[i]})).sort(srt)}
function euroAdvance(k){const c=S.C[S.uc];for(const cp of CPS){const E=S.EU[cp];if(!E.teams.length||E.teams.length<36)continue;const me=x=>x.x===S.uc||x.y===S.uc,lab=i=>`${E.n} · ${KN[i]}`;
 const pay=i=>{const pz=EUP[cp].r[i];c.bal+=pz;S.fin.euro+=pz;return pz};
 if(k===E.md-1){E.top=lpTable(E).map(r=>r.i);const t=E.top;t.slice(0,8).forEach(ci=>cpAdd(ci,1));E.ko[0]=[0,1,2,3,4,5,6,7].map(i=>mkTie(t[23-i],t[8+i],lab(0),cp));E.rounds[8]=E.ko[0].map(x=>x.l1);E.rounds[9]=E.ko[0].map(x=>x.l2);
  const p=t.indexOf(S.uc)+1;if(p>0){if(p<=8)msg(E.n,`Platz ${p} in der Ligaphase der ${E.n}: ${c.n} steht direkt im Achtelfinale! Prämie: ${fm(pay(1))}.`);else if(p<=24){const x=E.ko[0].find(me);msg(E.n,`Platz ${p} in der Ligaphase. In den K.-o.-Play-offs wartet ${cn(x.x===S.uc?x.y:x.x)}. Prämie: ${fm(pay(0))}.`)}else msg(E.n,`Platz ${p} in der Ligaphase – ${c.n} ist ausgeschieden.`)}}
 if(k===8||k===10||k===12||k===14){const i=(k-8)/2;(E.ko[i]||[]).forEach(t=>t.l2.p1=[t.l1.ag,t.l1.hg])}
 if(k===9||k===11||k===13||k===15){const i=(k-9)/2,T=E.ko[i],ws=T.map(t=>t.w=t.l2.w),mt=T.find(me);
  if(mt&&mt.w!==S.uc)msg(E.n,`Aus in der Runde „${KN[i]}“ der ${E.n} gegen ${cn(mt.x===S.uc?mt.y:mt.x)}.`);
  let nx;if(i===0){const t=E.top;nx=[1,8,4,5,2,7,3,6].map(p=>{const w=ws[8-p];return mkTie(w,t[p-1],lab(1),cp)})}
  else if(i<3){nx=[];for(let j=0;j<ws.length;j+=2){let[a,b]=[ws[j],ws[j+1]];if(R()<.5)[a,b]=[b,a];nx.push(mkTie(a,b,lab(i+1),cp))}}
  if(nx||i===3)ws.forEach(ci=>cpAdd(ci,1));if(nx){E.ko[i+1]=nx;E.rounds[k+1]=nx.map(x=>x.l1);E.rounds[k+2]=nx.map(x=>x.l2);const m=nx.find(me);if(m)msg(`${E.n}: ${KN[i+1]}`,`${c.n} steht im ${KN[i+1]} der ${E.n}! Gegner: ${cn(m.x===S.uc?m.y:m.x)}. Prämie: ${fm(pay(i+1))}.`)}
  else{E.rounds[16]=[{h:ws[0],a:ws[1],hg:null,ag:null,cp,ko:1,nt:1,lab:`${E.n} · Finale`}];if(ws.includes(S.uc))msg(`${E.n}: Finale!`,`${c.n} steht im Finale der ${E.n} gegen ${cn(ws[0]===S.uc?ws[1]:ws[0])}. Prämie: ${fm(pay(4))}.`)}}
 if(k===16&&E.rounds[16]){E.win=E.rounds[16][0].w;ipAdd(E.win,{cl:6,el:4,ecl:3}[cp]||3);if(E.win===S.uc){titleAdd(E.n);const pz=EUP[cp].win;c.bal+=pz;S.fin.euro+=pz;S.board.conf=cl(S.board.conf+20,0,100);msg(`${E.n} gewonnen!`,`Wahnsinn! ${c.n} gewinnt die ${E.n}. Siegprämie: ${fm(pz)}.`)}else msg(E.n,`${cn(E.win)} gewinnt die ${E.n}.`,'news')}}}
function aiTransfers(){const all=Object.values(S.P);for(let k=0;k<20;k++){const bi=ri(0,S.C.length-1);if(bi===S.uc)continue;const b=S.C[bi];if(squad(bi).length>=28)continue;const bb=base(b.rep);
 const cands=all.filter(p=>p.ln==null&&(p.club===-1||(p.club>=0&&p.club!==S.uc&&p.club!==bi&&S.C[p.club].rep<=b.rep+2))&&p.ovr>=bb-1&&p.ovr<=bb+5&&p.age<=31&&(p.club===-1||val(p)*1.25<=b.bal*0.6));
 if(!cands.length)continue;const p=pick(cands),from=p.club;if(from>=0&&squad(from).length<=19)continue;const fee=from>=0?Math.round(val(p)*(1.1+R()*0.3)/1e5)*1e5:0;
 b.bal-=fee;if(from>=0){S.C[from].bal+=fee;const L=S.C[from].line,j=L.indexOf(p.id);if(j>=0)L[j]=null}setClub(p,bi);p.con=ri(2,5);p.wage=wageFor(p);p.lst=0;
 if(U.ddt&&S.dd){S.dd.n++;const co=lgOf(S.uc).co;const ut=lgOf(S.uc).tier,rel=x=>x>=0&&(S.C[x].lg===S.C[S.uc].lg||(lgOf(x).co===co&&lgOf(x).tier<=ut+1&&S.C[x].par==null));if(fee>=8e6||rel(bi)||rel(from))ddLog(U.ddt,`${fee?'✍️':'🆓'} ${p.n}: ${cn(from)} → ${b.n}${fee?' ('+fm(fee)+')':' (ablösefrei)'}`)}
 if(fee>=2.5e7||(fee>=5e6&&(from>=0&&S.C[from].lg===S.C[S.uc].lg||b.lg===S.C[S.uc].lg)))msg('Transfer-News',`${p.n} wechselt für ${fm(fee)} von ${cn(from)} zu ${b.n}.`,'news')}}
function faPlace(){{const f=squad(-1);if(f.length>400){f.sort((a,b)=>b.ovr-a.ovr).slice(400).forEach(p=>delete S.P[p.id]);IDX=null}}const fa=squad(-1).filter(p=>p.ovr>=50&&R()<0.3).sort((a,b)=>b.ovr-a.ovr).slice(0,30);
 fa.forEach(p=>{const cs=[];for(let i=0;i<S.C.length;i++){const x=S.C[i];if(i===S.uc||x.par!=null)continue;const b=base(x.rep);const n=squad(i).length;if(p.ovr>=b-4&&p.ovr<=b+(p.ovr>=80?7:3)&&n<30)cs.push(i)}cs.sort((a,b)=>squad(a).length-squad(b).length);cs.length=Math.min(cs.length,6);if(!cs.length)return;const bi=pick(cs),b=S.C[bi];
  setClub(p,bi);p.con=ri(1,4);p.wage=wageFor(p);p.lst=0;if(U.ddt&&S.dd)ddLog(U.ddt,`🆓 ${p.n}: vereinslos → ${b.n}`);
  if(b.lg===S.C[S.uc].lg||p.ovr>=85)msg('Transfer-News',`Der vereinslose ${p.n} (${p.age} J., Stärke ${p.ovr}) unterschreibt bei ${b.n}.`,'news')})}
function incomingOffers(){const c=S.C[S.uc],bb=base(c.rep);squad(S.uc).forEach(p=>{if(p.ln!=null||newSign(p))return;if(S.inbox.some(m=>m.kind==='offer'&&!m.st&&m.data.pid===p.id))return;
 const ch=p.lst?0.3:(p.ovr>=bb+3?0.02:0);if(R()>=ch)return;
 const bs=[];for(let i=0;i<S.C.length;i++){const b=base(S.C[i].rep);if(i!==S.uc&&S.C[i].par==null&&b>=p.ovr-6&&b<=p.ovr+4&&S.C[i].bal>val(p)*0.8)bs.push(i)}if(!bs.length)return;const hc=lgOf(S.uc).co,bh=bs.filter(i=>lgOf(i).co===hc),bi=pick(bh.length&&R()<0.75?bh:bs);
 const fee=rFee(val(p)*(p.lst?0.75+R()*0.35:1.15+R()*0.4));
 msg(`Angebot für ${p.n}`,`${S.C[bi].n} (${lgOf(bi).n}) bietet ${fm(fee)} Ablöse für ${p.n} (Marktwert ${fm(val(p))}).`,'offer',{pid:p.id,bi,fee})})}
function jobOffers(lo,hi,n){p4Init();const me=Math.round((S.C[S.uc].rep+45+S.mr*0.5)/2),c=[];S.C.forEach((x,i)=>{if(i!==S.uc&&x.rep>=me+lo&&x.rep<=me+hi)c.push(i)});return c.sort(()=>R()-.5).slice(0,n)}
function postEvent(e,fx){S.dn=null;const k=S.cal[e].e,playing=new Set();fx.forEach(f=>{playing.add(f.h);playing.add(f.a)});
 const FA=S.fac||{tr:3,yo:3,me:3},tr=S.train,rec={Leicht:36,Normal:31,Hart:25}[tr.int]+(tr.focus==='Kondition'?5:0),dev={Leicht:.7,Normal:1,Hart:1.4}[tr.int]*(0.85+0.075*FA.tr),ir={Leicht:.6,Normal:1,Hart:1.6}[tr.int];
 for(const id in S.P){const p=S.P[id];if(p.club<0)continue;if(p.inj>0){p.inj--;if(p.inj>0&&p.club===S.uc&&R()<(FA.me-1)*0.1)p.inj--;if(!p.inj){if(p.club===S.uc&&p.injn)msg(`${p.n} ist wieder fit`,`${p.n} hat ${p.injn==='Trainingsverletzung'?'seine Trainingsverletzung':'die Verletzung ('+p.injn+')'} auskuriert und steht wieder zur Verfügung.`,'news');p.injn=''}}if(p.sus>0&&playing.has(p.club))p.sus--;const u=p.club===S.uc;p.fit=Math.min(100,p.fit+(u?rec:31));
  if(p.ovr<p.pot&&R()<(p.age<=21?0.05:p.age<=24?0.032:0.01)*(u?dev:1)*(p.st.a>0?1.2:0.8)*0.6*(0.55+0.17*starsOf(p.pot)))p.ovr++;
  if(false&&p.ss===S.season&&p.ovr<p.pot&&R()<(p.st.a>0?0.2:0.1)*(u?dev:1)){p.ovr++;if(u&&R()<0.25)msg('Shooting Star',`${p.n} macht große Fortschritte und hat jetzt Stärke ${p.ovr}.`,'news')}
  if(u&&p.inj===0&&R()<0.003*ir*(1.2-0.1*FA.me)){const d=ri(1,3);p.inj=d;p.injn='Trainingsverletzung';msg('Verletzung im Training',`${p.n} hat sich im Training verletzt und fällt ca. ${d} ${d>1?'Spiele':'Spiel'} aus.`)}}
 {const r2=uc2(),rf=r2==null?null:fx.find(f=>(f.h===r2||f.a===r2)&&f.hg!=null);if(rf){S.inbox=S.inbox.filter(m=>!m.title.startsWith('Reserve: '));msg(`Reserve: ${S.C[rf.h].n} – ${S.C[rf.a].n} ${rf.hg}:${rf.ag}`,`Deine zweite Mannschaft hat ${(rf.h===r2?rf.hg-rf.ag:rf.ag-rf.hg)>0?'gewonnen':rf.hg===rf.ag?'unentschieden gespielt':'verloren'}. ${S.C[rf.h].n} – ${S.C[rf.a].n} ${rf.hg}:${rf.ag}.`,'news')}}
 const c=S.C[S.uc],L=lgOf(S.uc),m=mm(S.uc),F=S.fin,uf=fx.find(f=>f.h===S.uc||f.a===S.uc),NE=S.cal.length;let inc=0;ensureFac();scoutStep(tickDays(d0(S.cal[e].t)));ytStep();fanStep(uf,k,e);buildStep(S.cal[e].t);ceStep(S.cal[e].t);lngStep();if(S.dvH!==S.season&&evDate(e)>=new Date(S.season+1,0,1))devCheck('mid');if(!S.spo&&S.soff&&k===-1){sponPick(0);msg('Sponsor vom Vorstand gewählt','Weil du keinen Sponsor ausgewählt hast, hat der Vorstand das erste Angebot unterschrieben.','news')}dynStep(uf);
 if(uf&&!uf.cp){const tv=((c.rep-45)**2*1000+2e5)*34*m/L.fx.length;F.tv+=tv;inc+=tv}
 {const sp=S.spo?S.spo.b/NE:0,me=merchYear()/NE;F.spon+=sp;F.merch=(F.merch||0)+me;inc+=sp+me}
 if(uf&&uf.h===S.uc&&!uf.nt){const bp=BP(S.uc),pos=posOf(S.uc),fac=cl(0.5+c.rep/220+(L.clubs.length/2-pos)*0.01+(uf.cp?0.15:0),0.3,1)*cl(1.25-0.5*S.price/bp,0.3,1.15)*MPF[S.mp||'Normal'][1]*fanF(),cap=effCap(),att=Math.round(Math.min(cap,cap*fac));S.att=att;const t=att*(S.price*(uf.cp?1.4:1)+6)+vipGame();F.tix+=t;inc+=t}
 const wb=(squad(S.uc).reduce((s,p)=>s+p.wage,0)+(uc2()!=null?squad(uc2()).reduce((s,p)=>s+p.wage,0):0))/NE,ops=(c.cap*3+15e4)*34*cl(mm(S.uc),0.004,1)**0.8/NE+upkYear()/NE+scYear()/NE;const adm=Math.max(0,inc-200e6/NE)*0.25;F.adm=(F.adm||0)+adm;F.wages+=wb;F.ops+=ops;c.bal+=inc-wb-ops-adm;krStep();
 recMatch(uf); S.C.forEach((x,i)=>{if(i!==S.uc)x.bal+=x.rep*1.4e4*34/NE*mm(i)});
 if(uf){const s=uf.h===S.uc?0:1,gf=s?uf.ag:uf.hg,ga=s?uf.hg:uf.ag,opp=S.C[s?uf.h:uf.a],diff=(opp.rep-c.rep)/10;let d=((gf>ga?3:gf<ga?0:1)-cl(1.35-diff*0.6,0.6,2.2))*1.0;if(uf.cp)d*=0.6;if(uf.ko&&uf.w===S.uc)d+=1.5;if(uf.q)d*=0.8;S.board.conf+=d<0?d*DIFM():d;
  if(!uf.cp&&c.t.p>=6){const pos=posOf(S.uc);if(pos>S.board.tgt.pos+1)S.board.conf-=Math.min(0.8,0.15*(pos-S.board.tgt.pos-1));else if(pos<=S.board.tgt.pos)S.board.conf+=0.4}}
 if(c.bal<0)S.board.conf-=0.3;S.board.conf=cl(S.board.conf,0,100);
 if(S.board.conf<30&&!S.board.warned&&!S.own){S.board.warned=1;msg('Warnung vom Vorstand','Der Vorstand ist mit der Entwicklung sehr unzufrieden. Wenn sich die Ergebnisse nicht schnell bessern, wird man sich von dir trennen.')}
 if(S.board.conf>45)S.board.warned=0;
 const was=winOpen();if(was){pbResolve(e+1,d0(S.cal[e].t));aiTransfers();faPlace();incomingOffers();rcCheck()}
 if(k>=0)euroAdvance(k);
 if(S.cal[e].c!=null&&S.CUP)cupAdvance(S.cal[e].c);
 const qi=S.cal[e].q;if(qi!=null&&S.QU&&S.QU.P){if(qi%2===0)Object.values(S.QU.P).forEach(P=>P.r[qi>>1].forEach(t=>{t.l2.p1=[t.l1.ag,t.l1.hg]}));else qualiRound(qi>>1)}
 S.ev++;
 if(was&&!winOpen()){S.neg={};S.pb=[];S.inbox.forEach(x=>{if((x.kind==='offer'||x.kind==='job'||x.kind==='cneg'||x.kind==='ccnt')&&!x.st)x.st='Abgelaufen – das Transferfenster ist geschlossen.'});msg('Transferfenster geschlossen','Bis zum nächsten Fenster sind keine Transfers mehr möglich.')}
 if(!was&&winOpen()&&new Date(curDay()).getMonth()===0)msg('Winter-Transferfenster geöffnet','Das Transferfenster ist den ganzen Januar geöffnet. Zeit, den Kader für die Rückrunde zu verstärken.');
 if(!was&&winOpen()){const ex=squad(S.uc).filter(p=>p.con<=1&&p.ln==null);if(ex.length)msg('Auslaufende Verträge',`Diese Verträge enden nach der Saison: ${ex.map(p=>p.n+' ('+dpOf(p)+', '+p.ovr+')').join(', ')}. Wenn du nicht verlängerst, gehen sie im Sommer ablösefrei. Verlängern kannst du im Spielerprofil.`,'news')}
 if(S.ev<NE&&evDate(S.ev).getMonth()===2&&!S.fl.cw){S.fl.cw=1;const ex=squad(S.uc).filter(p=>p.con<=1);if(ex.length)msg('Auslaufende Verträge',`Diese Verträge laufen am Saisonende aus: ${ex.map(p=>p.n+' ('+p.ovr+')').join(', ')}. Verlängere rechtzeitig über das Spielerprofil.`)}
 if(S.board.conf<=8&&c.t.p>=Math.max(8,Math.round(lgOf(S.uc).fx.length*(S.board.fs===S.season?0.6:0.35)))&&posOf(S.uc)>S.board.tgt.pos+2&&!S.own){S.over='fired';S.jobs=jobOffers(-16,-3,3);msg('Entlassen',`Der Vorstand von ${c.n} hat dich entlassen.`)}}
function playEvent(uM){if(uM)matchFines(uM);const e=S.ev,fx=evFix(e);fx.forEach(f=>{if(uM&&f===uM.f)finish(uM);else finish(fastSim(f))});postEvent(e,fx);save();render();if(!S.over)showSummary(e,fx,uM)}
function goNext(){if(S.over)return;if(ddActive()){const op=(S.pb||[]).length+S.inbox.filter(x=>['offer','buyoff','cneg','ccnt'].includes(x.kind)&&!x.st).length;if(!op){while(ddActive())ddHour();save();render();goNext();return}openSheet(`<h2>Deadline Day läuft noch</h2><p>Es ist ${hh(S.dd.h)} Uhr, das Transferfenster schließt um 18 Uhr. Du hast noch <b>${op} offene${op>1?'':'s'} Angebot${op>1?'e':''}</b> (Posteingang). Willst du trotzdem bis zum Transferschluss vorspulen? Offene Angebote verfallen dann.</p><div class=acts><button class=btn data-act=ddgo>Vorspulen und weiter</button><button class="btn s" data-act=close>Zurück</button></div>`);return}if(S.ev>=S.cal.length){seasonEnd();return}
 const fx=evFix(S.ev),pl=new Set();fx.forEach(f=>{pl.add(f.h);pl.add(f.a)});pl.forEach(ci=>{if(ci!==S.uc)quickPick(ci)});
 const f=fx.find(f=>f.h===S.uc||f.a===S.uc);if(!f){playEvent(null);return}U.uf=f;
 const rp=fillLine(S.uc),home=f.h===S.uc&&!f.nt,o=f.h===S.uc?f.a:f.h,rm=rate(team(S.uc,home,1)),ro=rate(team(o,!home&&!f.nt,1)),out=squad(S.uc).filter(p=>!avail(p));save();
 const cmp=(k,l)=>`<div class=br><span>${l}</span><span class=bt><i style="width:${cl((rm[k]/(rm[k]+ro[k]))*100,5,95)}%;background:var(--ok)"></i></span><b>${Math.round(rm[k])} : ${Math.round(ro[k])}</b></div>`;
 openSheet(`<small>${esc(label(f))} · ${fd(evDate(S.ev))}${f.nt?' · Finale auf neutralem Platz':''}</small><div class=vs>${crest(f.h,1)}<b class=big>gegen</b>${crest(f.a,1)}</div><div class=vsn><span>${esc(S.C[f.h].n)}</span><span>${esc(S.C[f.a].n)}</span></div>
 <h3>Kräftevergleich</h3>${cmp('d','Abwehr')}${cmp('m','Mittelfeld')}${cmp('a','Angriff')}
 <h3>Deine Aufstellung · ${esc(S.C[S.uc].form)}</h3><div class=mpi>${FORM[S.C[S.uc].form].map(([sp,x,y],i)=>{const id=S.C[S.uc].line[i],q=id!=null?S.P[id]:null,bad=!q||!avail(q);return `<span class="mp${bad?' bad':''}" style="left:${x}%;top:${y}%"><b>${q?Math.round(eff(q,sp)):'–'}</b><small>${q?esc(nm(id)):'leer'}</small></span>`}).join('')}</div>
 <p class=mu>${esc(S.C[o].n)} (${esc(lgOf(o).n)}): Platz ${S.C[o].t.p?posOf(o):'–'}, Form ${formStr(o)}, System ${S.C[o].form}</p>
 ${rp.length?`<p class=t-w>Dein Co-Trainer hat ersetzt: ${esc(rp.join(', '))}</p>`:''}${out.length?`<p class=mu>Fehlen: ${out.map(p=>esc(p.n)+(p.inj?' (verletzt)':' (gesperrt)')).join(', ')}</p>`:''}
 <div class=acts><button class=btn data-act=kick>Anpfiff – Live</button><button class="btn s" data-act=quick>Sofort-Ergebnis</button></div><div class=acts><button class="btn s" data-act=gotak>Aufstellung ändern</button></div>`)}
function fRep(M){const f=M.f;f.gl=M.ev.filter(x=>(x.t==='goal'||x.t==='rc')&&(x.p!=null||x.og!=null)).sort((a,b)=>a.m-b.m).map(x=>[x.m,x.s,x.p??x.og,x.t==='rc'?1:x.og!=null?3:x.pk?2:x.sp?3+x.sp:0]);
 const uc=S.C[S.uc];if(f.h===S.uc||f.a===S.uc||(!f.cp&&S.C[f.h].lg===uc.lg)||(f.cp&&f.cp!=='q'&&f.cp!=='cup')){f.rt=Object.keys(M.rt).map(Number).filter(id=>S.P[id]).map(id=>[id,Math.round(cl(M.rt[id],1,10)*10)])}}
const fxR=x=>{(U.fxr||(U.fxr=[])).push(x);return U.fxr.length-1};
const rtC=r=>r>=8?'var(--ok)':r>=7?'#a6e36b':r>=6?'var(--ink)':r>=5?'var(--wa)':'var(--ac)';
function sheetRep(x){const g=x.gl||[],rt=x.rt||[];
 const t2=[x.h,x.a].map(ci=>rt.filter(([id])=>{const p=S.P[id];return p&&p.club===ci}).map(([id,r])=>[S.P[id],r/10]).sort((a,b)=>POS.indexOf(a[0].pos)-POS.indexOf(b[0].pos)));
 const best=rt.slice().sort((a,b)=>b[1]-a[1])[0];
 let h=`<small>${esc(label(x))}</small><div class=vs>${crest(x.h,1)}<b class="big big-res">${x.hg}:${x.ag}${x.pen?'*':''}</b>${crest(x.a,1)}</div><div class=vsn><span>${esc(S.C[x.h].n)}</span><span>${esc(S.C[x.a].n)}</span></div>`;
 h+=g.length?`<div class=rpg>${g.map(([m,s0,id,t])=>`<div class="rg ${s0?'a':'h'}"><span>${m}'</span><b>${t===1?'🟥':'⚽'} ${esc(S.P[id]?nm(id):'?')}${t===2?' (E)':t===3?' (ET)':t===4?' (Ecke)':t===5?' (FS)':''}</b></div>`).join('')}</div>`:x.hg+x.ag?'':'<p class=mu style="text-align:center">Keine Tore.</p>';
 if(best&&S.P[best[0]])h+=`<p class=mu style="text-align:center">Spieler des Spiels: <b>${esc(S.P[best[0]].n)}</b> (${dec(best[1]/10)})</p>`;
 if(rt.length)h+=`<h3>Noten</h3><div class=rpc>${t2.map((l,k)=>`<div><b class=rpt>${esc(S.C[k?x.a:x.h].s)}</b>${l.map(([p,r])=>`<button class=rpr data-act=pl data-id=${p.id}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><span class=rpn>${esc(nm(p.id))}</span><b style="color:${rtC(r)}">${dec(r)}</b></button>`).join('')}</div>`).join('')}</div><p class=mu>Noten von 1 (schwach) bis 10 (überragend). Eingewechselte Spieler stehen mit dabei.</p>`;
 else h+='<p class=mu>Einzelnoten gibt es für Spiele deiner Liga und im Europapokal.</p>';
 openSheet(h+`<button class="btn s" style="width:100%;margin-top:12px" data-act=close>Schließen</button>`)}
function resRow(x){if(x.gl&&x.hg!=null){const k=fxR(x);return `<button class="fx fxb${x.h===S.uc||x.a===S.uc?' me':''}" data-act=rep data-v=${k}><span class=fh>${esc(S.C[x.h].n)}</span><b>${x.hg}:${x.ag}${x.pen?'*':''}${x.leg===2?`<small style="display:block;font:500 11px Inter,sans-serif">Ges. ${x.hg+x.p1[0]}:${x.ag+x.p1[1]}</small>`:''}</b><span>${esc(S.C[x.a].n)}</span></button>`}
return `<div class="fx${x.h===S.uc||x.a===S.uc?' me':''}"><span class=fh>${esc(S.C[x.h].n)}</span><b>${x.hg}:${x.ag}${x.pen?'*':''}${x.leg===2?`<small style="display:block;font:500 11px Inter,sans-serif">Ges. ${x.hg+x.p1[0]}:${x.ag+x.p1[1]}</small>`:''}</b><span>${esc(S.C[x.a].n)}</span></div>`}
function showSummary(e,fx,M){const myL=lgOf(S.uc),myFx=myL.fx.flat();let h='';
 if(M){const f=M.f,us=f.h===S.uc?0:1,sc=[f.hg,f.ag],w=(f.ko||f.leg===2)&&f.pen?(f.w===S.uc?'Sieg im Elfmeterschießen':'Aus im Elfmeterschießen'):sc[us]>sc[1-us]?'Sieg':sc[us]<sc[1-us]?'Niederlage':'Unentschieden';
  const best=Object.keys(M.rt).map(Number).filter(id=>S.P[id]&&S.P[id].club===S.uc).sort((a,b)=>M.rt[b]-M.rt[a])[0];
  h+=`<small>${esc(label(f))} · ${w}${f.leg===2?` · Gesamt ${f.hg+f.p1[0]}:${f.ag+f.p1[1]}`:''}</small><div class=vs>${crest(f.h,1)}<b class="big big-res">${f.hg}:${f.ag}</b>${crest(f.a,1)}</div><div class=vsn><span>${esc(S.C[f.h].n)}</span><span>${esc(S.C[f.a].n)}</span></div>
  ${best!=null?`<p class=mu>Bester Spieler: <b>${esc(S.P[best].n)}</b> (Note ${dec(M.rt[best])})</p>`:''}<button class="btn s" style="width:100%;margin:6px 0" data-act=rep data-v=${fxR(f)}>Spielbericht mit allen Noten</button><div>${M.ev.filter(x=>x.t==='goal'||x.t==='rc'||x.t==='inj').map(x=>`<div class="te ${x.t}"><span class=tm>${x.m}'</span><span>${esc(x.txt)}</span></div>`).join('')}</div>`}
 else h+=`<small>${fd(evDate(e))}</small><h2>Spielfrei</h2><p class=mu>Dein Team hatte an diesem Termin kein Spiel.</p>`;
 const lg=fx.filter(x=>myFx.includes(x)&&(!M||x!==M.f)),eu=fx.filter(x=>x.cp&&(!M||x!==M.f));
 if(lg.length)h+=`<h3>${esc(myL.n)}</h3>${lg.map(resRow).join('')}<p class=mu>Tippe auf ein Ergebnis für Torschützen und Noten.</p>`;
 {const myc=CO[lgOf(S.uc).co].id,l=eu.filter(x=>x.cp==='cup'&&x.co===myc);if(l.length)h+=`<h3>${cupName(myc)}</h3>${l.slice(0,12).map(resRow).join('')}${l.length>12?`<p class=mu>… und ${l.length-12} weitere Spiele</p>`:''}`}
 for(const g of[...CPS,...Object.keys(QPN)]){const l=eu.filter(x=>QPN[g]?x.pa===g:x.cp===g),mx=12;if(l.length)h+=`<h3>${QPN[g]||CPN[g]}</h3>${l.slice(0,mx).map(resRow).join('')}${l.length>mx?`<p class=mu>… und ${l.length-mx} weitere Spiele</p>`:''}`}
 if(eu.some(x=>x.pen))h+='<p class=mu>* nach Elfmeterschießen</p>';
 h+=`<p>Du stehst auf <b>Platz ${posOf(S.uc)}</b> in der ${esc(myL.n)}. Vorstand: ${Math.round(S.board.conf)}%.</p><button class=btn style="width:100%" data-act=close>Weiter</button>`;openSheet(h)}
function seasonEnd(){calcLeagues();const c=S.C[S.uc],L=lgOf(S.uc),tb=ltable(L),pos=tb.findIndex(r=>r.i===S.uc)+1,co=CO[L.co],tgt=S.board.tgt;
 const champs=S.L.filter(l=>l.tier===1).map(l=>[l.n,S.C[ltable(l)[0].i].n]),euw=CPS.map(cp=>[S.EU[cp].n,S.EU[cp].win!=null?S.C[S.EU[cp].win].n:'–']);
 const ts=L.clubs.flatMap(i=>squad(i)).sort((a,b)=>b.st.g-a.st.g)[0];
 const prize=Math.round((L.clubs.length+1-pos)*1.5e6*mm(S.uc));statSeason();c.bal+=prize;S.fin.prize+=prize;if(S.spo){if(S.spo.bo&&pos<=tgt.pos){c.bal+=S.spo.bo;S.fin.spon+=S.spo.bo;msg('Sponsorprämie',`${S.spo.n} zahlt ${fm(S.spo.bo)} Prämie für das erreichte Saisonziel.`,'news')}if(S.spo.to<=S.season){msg('Sponsorvertrag ausgelaufen',`Der Vertrag mit ${S.spo.n} ist ausgelaufen. Unter Klub → Sponsor warten neue Angebote – wähle eins vor dem ersten Ligaspiel.`,'news');S.spo=null;sponOffers()}}S.hist.push({s:S.season,pos,club:c.n,lg:L.n});
 if(!S.coef)initCoef();const oldRank=rankList().indexOf(CO[L.co].id)+1;RK.forEach(id=>{const n=S.cent&&S.cent[id]||0,v=n?Math.round((S.cpt[id]||0)/n*10)/10:0;S.coef[id]=(S.coef[id]||[]).concat(v).slice(-5)});
 const newRank=rankList().indexOf(CO[L.co].id)+1;
 const q=qualify(0),moves=[],uLi=c.lg;
 const MV=[];CO.forEach((co2,cI)=>[1,2,3].forEach(tt=>{const n=[co2.up,co2.up2,co2.up3][tt-1];if(!n)return;const U1=S.L.map((l,k)=>k).filter(k=>S.L[k].co===cI&&S.L[k].tier===tt),G=S.L.map((l,k)=>k).filter(k=>S.L[k].co===cI&&S.L[k].tier===tt+1);if(U1.length!==1||!G.length)return;const l1=U1[0];
  const d=ltable(S.L[l1]).map(r=>r.i).slice(-n);let u;
  if(G.length===1)u=ltable(S.L[G[0]]).map(r=>r.i).filter(i=>resOK(i,tt)).slice(0,n);
  else{const ppg=i=>{const t=S.C[i].t;return t.p?(t.pts/t.p)+(t.gf-t.ga)/(t.p*100):0},rk=G.map(g=>ltable(S.L[g]).map(r=>r.i).filter(i=>resOK(i,tt)));u=[];for(let k=0;u.length<n&&k<4;k++){const cand=rk.map(r=>r[k]).filter(x=>x!=null).sort((a,b)=>ppg(b)-ppg(a));for(const x of cand)if(u.length<n)u.push(x)}}
  MV.push({cI,l1,G,d,u})}));
 MV.forEach(({cI,l1,G,d,u})=>{d.forEach(i=>{S.C[i].rep=cl(S.C[i].rep-3,30,95)});u.forEach(i=>{S.C[i].rep=cl(S.C[i].rep+2,30,95)});
  S.L[l1].clubs=S.L[l1].clubs.filter(i=>!d.includes(i)).concat(u);u.forEach(i=>{const g=S.C[i].lg;S.L[g].clubs=S.L[g].clubs.filter(x=>x!==i);S.C[i].lg=l1});
  d.forEach(i=>{const g=G.slice().sort((a,b)=>S.L[a].clubs.length-S.L[b].clubs.length)[0];S.L[g].clubs.push(i);S.C[i].lg=g});
  if(cI===L.co)moves.push(`${S.L[l1].n} – Absteiger: ${d.map(cn).join(', ')}. Aufsteiger: ${u.map(cn).join(', ')}.`)});
 resFix();
 const promoted=S.L[c.lg].tier<L.tier,relegated=S.L[c.lg].tier>L.tier,ok=pos<=tgt.pos||promoted;
  if(relegated){const gone=squad(S.uc).filter(p=>p.fa&&R()<0.6);gone.forEach(p=>{const j=c.line.indexOf(p.id);if(j>=0)c.line[j]=null;clrCon(p);setClub(p,-1);p.con=0});if(gone.length)msg('Freigabe bei Abstieg',`Wegen des Abstiegs nutzen diese Spieler ihre Freigabe und gehen ablösefrei: ${gone.map(p=>p.n).join(', ')}.`)}
 S.board.conf=cl(S.board.conf+(ok?15:-(pos-tgt.pos)*2.5)-(relegated?25:0),0,100);p4Init();if(pos===1)titleAdd(L.n);{const nt=S.tit.filter(x=>x.s===S.season).length,d=(ok?3:-Math.min(6,(pos-tgt.pos)))+(promoted?4:0)-(relegated?6:0)+nt*5+(c.rep-60)/20;S.mr=cl(S.mr+d,0,100);fanAdd((ok?6:-6)+(promoted?10:0)-(relegated?15:0)+nt*8)}
 S.L.forEach(l=>{const t=ltable(l),rr=l.clubs.slice().sort((a,b)=>S.C[b].rep-S.C[a].rep);t.forEach((r,k)=>{const v=cl((rr.indexOf(r.i)-k)*0.3,-2,2)+(k===0&&l.tier===1?1.5:k===0?1:0);repAdd(r.i,v);const x=S.C[r.i];if(x.rep>capN(r.i))x.rep-=(x.rep-capN(r.i))*0.06})});ipInit();S.C.forEach((x,i)=>{x.ip=cl(x.ip+(ipBase(i)-x.ip)*0.15,10,99)});
 const lines=[];
 devCheck('end');loanReturns();scPool();for(const id in S.P){const p=S.P[id];p.age++;
  p.pot=Math.max(p.pot,p.ovr);{const A=altOf(p);if(p.op){for(const sp in p.op){const n=p.op[sp];if(n>=8&&A.length<3&&R()<Math.min(0.85,0.35+0.03*(n-8)+(p.age<=23?0.1:0))){A.push(sp);if(p.club===S.uc)lines.push(`${p.n} kann jetzt auch ${dAlt(p,sp)} spielen.`)}}p.op=null}else if(p.age<=21&&A.length<2&&p.pos!=='TW'&&R()<0.06){const c2=(ALTR[p.pos]||[]).map(x=>x[0]).filter(x=>!A.includes(x));if(c2.length){const sp=pick(c2);A.push(sp);if(p.club===S.uc)lines.push(`${p.n} hat sich weiterentwickelt und kann jetzt auch ${dAlt(p,sp)} spielen.`)}}}p.st={a:0,g:0,as:0,r:0};p.yc=0;p.fit=100;p.form=0;p.lst=0;p.sus=0;
  if((p.age>=34&&R()<(p.age-33)*0.3)||(p.age>=31&&p.ovr<48)){if(p.club===S.uc)lines.push(p.n+' beendet seine Karriere.');delete S.P[id];continue}
  if(p.club===S.uc&&p.ri)p.wage=Math.round(p.wage*(1+p.ri/100)/1e3)*1e3;if(p.club>=0){p.con--;if(p.con<=0&&p.club===S.uc&&p.opt){p.con=1;delete p.opt;lines.push(`Option gezogen: ${p.n} bleibt ein weiteres Jahr.`)}if(p.con<=0){if(p.club===S.uc){clrCon(p);lines.push(p.n+' verlässt den Verein ablösefrei.');p.club=-1;p.con=0}else if(R()<(p.age>=33?(p.ovr>=base(S.C[p.club].rep)+4?0.8:0.5):p.ovr>=base(S.C[p.club].rep)+4?0.99:p.ovr>=base(S.C[p.club].rep)-2||p.age<=23?0.92:0.65)){p.con=ri(1,3);p.wage=wageFor(p)}else{p.club=-1;p.con=0}}}}
 S.C.forEach((x,ci)=>{if(ci===S.uc||x.par!=null)return;const T=Math.max(2e6,squad(ci).reduce((a,p)=>a+p.wage,0)*0.6);if(x.bal>T)x.bal=T+(x.bal-T)*0.4});
 IDX=null;squad(-1).sort((a,b)=>b.ovr-a.ovr).slice(150).forEach(p=>delete S.P[p.id]);IDX=null;
 {const u2=uc2(),inL=new Set(S.L.flatMap(l=>l.clubs)),YP=['TW','IV','IV','AV','AV','DM','ZM','ZM','OM','FL','FL','ST','ST'];S.C.forEach((x,ci)=>{if(ci===S.uc||ci===u2||!inL.has(ci))return;
  const b=base(x.rep),n=x.par!=null?ri(1,2):ri(2,3);
  for(let k=0;k<n;k++){const age=ri(16,18),p=genP(pick(YP),b-10,ci,age,natFor(x.par!=null?x.par:ci)),top=R()<0.04+Math.max(0,x.rep-70)*0.004;
   p.pot=cl(b+ri(-10,6)+(top?ri(3,9):0),p.ovr+5,Math.min(94,b+11));p.con=ri(2,4);p.wage=Math.max(5e3,Math.round(wageFor(p)*0.6/5e3)*5e3);p.join=S.season+1}
  const sq=squad(ci);if(sq.length>30){const key=p=>p.ovr-(p.age>=31?3:0);sq.filter(p=>p.ln==null&&p.age>19).sort((a,c)=>key(a)-key(c)).slice(0,sq.length-30).forEach(p=>{const L=x.line||[],j=L.indexOf(p.id);if(j>=0)L[j]=null;if(p.age>=33){delete S.P[p.id]}else{setClub(p,-1);p.con=0}});IDX=null}})}
 IDX=null;squad(-1).sort((a,b)=>b.ovr-a.ovr).slice(250).forEach(p=>delete S.P[p.id]);IDX=null;
 for(let k=0;k<60;k++){const p=genP(pick(POS),ri(54,74),-1,ri(20,32),pick(FOREIGN));p.con=0}
 S.C.forEach((x,ci)=>{if(ci===S.uc)return;const sq=squad(ci);for(const ps of POS){const n=sq.filter(p=>p.pos===ps).length;for(let k=n;k<tplFor(ci)[ps];k++)genP(ps,base(x.rep)-3,ci,ri(18,24),natFor(ci))}
  const all=squad(ci).sort((a,b)=>a.ovr-b.ovr);while(all.length>28)setClub(all.shift(),-1)});
 const YN=ytSeason();
 const fill=[];{const sq=squad(S.uc);for(const ps of POS){let n=sq.filter(p=>p.pos===ps).length;while(n<NEED[ps]+1){const p=genP(ps,base(c.rep)-6,S.uc,ri(19,29),natFor(S.uc));p.con=2;fill.push(p);n++}}}
 S.C.forEach(x=>{x.line=(x.line||[]).map(id=>S.P[id]?id:null)});
 S.lock=c.bal<0;const old=S.season;S.season++;newSeason(q);pickStars();ensureDyn();
 if(oldRank&&newRank)msg('UEFA-Fünfjahreswertung',`${CO[L.co].n} steht in der UEFA-Wertung jetzt auf Platz ${newRank}${newRank<oldRank?` (Aufstieg von Platz ${oldRank})`:newRank>oldRank?` (Abstieg von Platz ${oldRank})`:' (unverändert)'}. Damit hat die Liga nächste Saison ${slots(L).cl} Champions-League-Plätze und insgesamt ${slots(L).eu} Europapokal-Plätze.`);
 S.sbPop={s:old,pos,lg:L.n,pro:!!promoted,rel:!!relegated,ok:!!ok,prize,lines:lines.slice(),nl:lgOf(S.uc).n};msg('Saisonbilanz',`Saison ${yy(old)}: Platz ${pos} in der ${L.n}. ${promoted?'Aufstieg geschafft!':relegated?'Abgestiegen.':ok?'Saisonziel erreicht.':'Saisonziel verfehlt.'} Prämie: ${fm(prize)}. ${lines.join(' ')}`);
  if(fill.length)msg('Kader aufgefüllt',`Weil auf einigen Positionen Spieler fehlten, hat der Sportdirektor nachverpflichtet: ${fill.map(p=>p.n+' ('+dpOf(p)+', '+p.ovr+')').join(', ')}.`);
 if(ok&&R()<0.75)jobOffers(3,12,ri(1,2)).forEach(ci=>msg('Jobangebot',`${cn(ci)} (${lgOf(ci).n}, Ansehen ${Math.round(S.C[ci].rep)}) möchte dich als Trainer verpflichten. Das Angebot gilt bis zum Ende des Sommer-Transferfensters.`,'job',{ci}));
 msg('Neue Saison',`Neues Saisonziel: ${S.board.tgt.txt} (${lgOf(S.uc).n}). Das Sommer-Transferfenster ist geöffnet.`);
 if((S.board.conf<=8||(relegated&&S.board.conf<40))&&!S.own){S.over='fired';S.jobs=jobOffers(-16,-3,3);if(relegated)msg('Entlassen nach dem Abstieg',`Nach dem Abstieg trennt sich ${c.n} von dir.`)}
 save();render();if(S.over)return;
 openSheet(`<small>Saison ${yy(old)}</small><h2>Saisonbilanz</h2><div class=grid><div><small>Dein Platz</small><b class=big>${pos}.</b></div><div><small>Saisonziel</small><b>${promoted?'Aufstieg!':relegated?'Abgestiegen':ok?'Erreicht':'Verfehlt'}</b></div><div><small>Torschützenkönig</small><b>${ts?esc(ts.n)+' ('+ts.st.g+')':'–'}</b></div><div><small>Prämie</small><b>${fm(prize)}</b></div></div>
 ${moves.length?`<p class=mu>${esc(moves.join(' '))}</p>`:''}<h3>Meister</h3>${champs.concat(euw).map(([a,b])=>`<div class=br><span>${esc(a)}</span><span></span><b>${esc(b)}</b></div>`).join('')}
 ${lines.length?`<p class=mu>${esc(lines.join(' '))}</p>`:''}<p>${YN} neue Talente sind in die U19 gekommen. Neues Ziel: <b>${S.board.tgt.txt}</b>.</p><button class=btn style="width:100%" data-act=close>Neue Saison starten</button>`)}
function takeJob(ci){S.uc=ci;{const co=S.L[S.C[ci].lg].co;if(isOff(co)){S.off=S.off.filter(i=>i!==co);S.L.forEach(L=>{if(L.co!==co||!L.ev)return;L.ev.forEach((e,r)=>{if(e<S.ev)(L.fx[r]||[]).forEach(f=>{if(f.hg==null){quickPick(f.h);quickPick(f.a);finish(fastSim(f))}})})})}}S.rel={_init:1};S.cmp={};S.over='';S.jobs=[];S.board={conf:60,warned:0,tgt:null,fs:S.season};setTarget();S.lock=false;S.kr=[];setBudget();ensureII();S.neg={};S.price=BP(ci);facInit();S.fan=60;S.pc=null;S.pcLast=null;S.YT=null;
 S.inbox.forEach(m=>{if((m.kind==='offer'||m.kind==='job')&&!m.st)m.st='Nicht mehr gültig.'});fillLine(ci);msg('Neuer Verein',`Du bist neuer Trainer von ${S.C[ci].n} (${lgOf(ci).n}). Ziel: ${S.board.tgt.txt}.`);
 save();U.tab='buero';U.lsel=String(S.C[ci].lg);U.lgmd=-1;closeSheet();render()}

// ---------- Transfers ----------
function askOf(p,n){const c=S.C[S.uc],st=S.C[p.club].line.includes(p.id);return Math.round(val(p)*(1.1+(st?0.25:0))*(S.C[p.club].rep>c.rep?1.12:1)*(p.lst?0.85:1)*n.k/1e5)*1e5}
function negOf(pid){return S.neg[pid]||(S.neg[pid]={k:0.95+R()*0.1,tries:0})}
function bid(pid){const p=S.P[pid],c=S.C[S.uc],fe=document.getElementById('fee'),fee=fe?Math.round(pNum(fe.value)*(+fe.dataset.u||1e6))||0:0,say=t=>{document.getElementById('res').innerHTML=t};
 if(!winOpen())return say('Das Transferfenster ist geschlossen.');if(p.club===S.uc)return;if(p.ln!=null)return say('Der Spieler ist nur ausgeliehen.');
 if(squad(S.uc).length>=KMAX)return say('Dein Kader ist voll (maximal 60 Spieler).');
 const free=p.club===-1,n=negOf(pid);if(free){sheetCon(pid);return}
 if(n.tries>=3)return say(`${esc(cn(p.club))} hat die Verhandlungen abgebrochen.`);if(n.ag)return sheetCon(pid);
 if((S.pb||[]).some(b=>b.pid===pid))return say('Du hast schon ein Angebot abgegeben. Warte auf die Antwort.');
 if(willChance(p)<=0&&U.bwn!==pid){U.bwn=pid;return say(`<b class=t-r>Achtung:</b> ${esc(p.n)} hat kein Interesse an einem Wechsel zu ${esc(c.n)}. Selbst wenn sich die Vereine einigen, wird er wohl nicht unterschreiben. Tippe nochmal auf „Angebot abschicken“, wenn du es trotzdem versuchen willst.`)}U.bwn=null;
 if(fee>canSpend())return say(S.bud&&S.bud.lock?`Wegen des Sparkurses darfst du nur ${fm(canSpend())} ausgeben – so viel hast du durch Verkäufe eingenommen.`:`Dafür reicht dein Kontostand nicht (${fm(Math.max(0,c.bal))}). Verkaufe Spieler oder nimm einen Kredit auf (Klub → Finanzen).`);
 const dd=ddActive();(S.pb=S.pb||[]).push({pid,fee,from:p.club,due:dd?null:S.ev+1,d2:dd?null:curDay()+ri(1,2)*DAY,dh:dd?S.dd.h+1:null});n.tries++;save();
 say(`<span class=okt>Angebot über ${fm(fee)} an ${esc(cn(p.club))} geschickt.</span> ${dd?'Am Deadline Day geht es schnell: Die Antwort kommt in der nächsten Stunde.':'Die Antwort kommt in 1–2 Tagen in deinen Posteingang.'}`)}
function pbResolve(now,day){if(!S.pb||!S.pb.length)return;const keep=[];
 S.pb.forEach(b=>{const ready=b.dh!=null?(ddActive()?S.dd.h>=b.dh:true):b.d2!=null?(day!=null&&day>=b.d2):(now!=null&&b.due<=now);if(!ready){keep.push(b);return}const p=S.P[b.pid];if(!p)return;const n=negOf(b.pid),cn0=cn(b.from);
  if(p.club!==b.from){msg(`Angebot für ${p.n} hinfällig`,`${p.n} hat inzwischen den Verein gewechselt.`);return}
  const ask=askOf(p,n);
  if(b.fee>=ask){n.ag={fee:b.fee,from:b.from};msg(`Ablöse für ${p.n} akzeptiert`,`${cn0} nimmt dein Angebot über ${fm(b.fee)} an. Jetzt musst du dich noch mit ${p.n} über den Vertrag einigen. Das Angebot gilt, solange das Transferfenster offen ist.`,'cneg',{pid:b.pid});if(ddActive())ddLog(hh(S.dd.h),`🤝 ${cn0} akzeptiert dein Angebot für ${p.n}.`)}
  else if(b.fee>=ask*0.8)msg(`Gegenangebot für ${p.n}`,`${cn0} lehnt ${fm(b.fee)} ab, würde ${p.n} aber für ${fm(ask)} abgeben.`,'ccnt',{pid:b.pid,fee:ask,from:b.from});
  else msg(`Angebot für ${p.n} abgelehnt`,`${cn0} lehnt dein Angebot über ${fm(b.fee)} ab – viel zu niedrig.${n.tries<3?` Du kannst es noch ${3-n.tries}-mal versuchen.`:' Der Verein will nicht mehr mit dir verhandeln.'}`)});
 S.pb=keep}
// ===== Vertragsgespräch =====
const ROLE={S:'Stammspieler',R:'Rotationsspieler',E:'Ergänzungsspieler',P:'Perspektivspieler'},RGAM={S:30,R:20,E:10,P:6};
function conTitleP(){const L=lgOf(S.uc),rk=L.clubs.slice().sort((a,b)=>S.C[b].rep-S.C[a].rep).indexOf(S.uc);return rk===0?0.4:rk<=2?0.15:0.03}
function conComp(p){return squad(S.uc).filter(o=>o.id!==p.id&&o.pos===p.pos&&o.ovr>=p.ovr).length}
function conInit(p){const n=negOf(p.id);if(n.fd)return n;const c=S.C[S.uc],B0=conBase0(p),dev=p.age<=23&&p.pot-p.ovr>=6,fd=[];
 if(dev&&R()<0.5)fd.push({k:'maxY',v:3,t:'Ich möchte nur für höchstens 3 Jahre unterschreiben.'});
 if(p.age>=30&&R()<0.6)fd.push({k:'minY',v:p.age>=33?1:2,t:`Ich möchte mindestens ${p.age>=33?'1 Jahr':'2 Jahre'} Vertrag.`});
 if(fd.length<2&&B0.exS&&R()<0.6)fd.push({k:'role',v:'S',t:'Ich will als Stammspieler eingeplant werden.'});
 if(fd.length<2&&(lgOf(S.uc).tier>1||c.rep<55)&&R()<0.25)fd.push({k:'fa',t:'Ich will eine Freigabe bei Abstieg im Vertrag.'});
 if(fd.length<2&&B0.wc<0.5&&R()<0.25)fd.push({k:'rc',t:'Ich will eine Ausstiegsklausel im Vertrag.'});
 const oi=[];if(p.club!==-1||R()<0.7){const cs=S.C.map((x,i)=>i).filter(i=>i!==S.uc&&i!==p.club&&S.C[i].par==null&&Math.abs(base(S.C[i].rep)-p.ovr)<=4);if(cs.length&&R()<0.5){oi.push(pick(cs));if(R()<0.35){const b=pick(cs);if(!oi.includes(b))oi.push(b)}}}
 n.fd=fd;n.oi=oi;n.dev=dev?1:0;n.t=0.97+R()*0.06;n.ct=0;return n}
function conBase0(p){const wc=willChance(p),mR=1+Math.max(0,0.75-wc)*0.9,sq=squad(S.uc).filter(o=>o.id!==p.id).map(o=>o.ovr).sort((a,b)=>b-a),cut=sq[10]||0;return{wc,mR,exS:p.ovr>=cut}}
function conBase(p){const B=conBase0(p),n=S.neg[p.id]||{};B.D=demand(p)*B.mR*(1+0.08*(n.dev||0))*(1+0.06*((n.oi||[]).length));return B}
function conVal(p,o){const B=conBase(p),young=p.age<=21,rf={S:0.95,R:B.exS?1.1:1,E:B.exS?1.2:1.04,P:B.exS?1.25:(young?1:1.1)}[o.rl]||1,W=B.D*rf,G=RGAM[o.rl]||15,tp=conTitleP();
 const eff=o.w+o.hg/o.y+o.w*o.ri/100*(o.y-1)/2+o.ap*G*0.8+o.mp*tp*0.6;
 let v=eff/W+0.015*o.so+(o.rc?(o.rc<=1.5?0.07:o.rc<=2?0.05:o.rc<=3?0.03:0.015):0)-(o.op?0.04:0)+(o.fa?0.03:0)+(o.fu==='N'?0.02:0);
 if(p.age>=30)v+=0.03*(o.y-2);else if(o.y===1)v-=0.03;
 const n=S.neg[p.id]||{},bad=(n.fd||[]).filter(f=>(f.k==='maxY'&&o.y>f.v)||(f.k==='minY'&&o.y<f.v)||(f.k==='role'&&o.rl!=='S')||(f.k==='fa'&&!o.fa)||(f.k==='rc'&&!o.rc));
 const cost=o.hg+Array.from({length:o.y},(_,k)=>o.w*Math.pow(1+o.ri/100,k)).reduce((a,b)=>a+b,0)+o.ap*G*o.y+o.mp*tp*o.y;
 return{v,W,eff,G,tp,bad,cost}}
function conRead(){const g=id=>document.getElementById(id),num=id=>Math.max(0,pNum((g(id)||{}).value)),rcE=num('crc')*MU(),cp=S.P[+((g('cmood')||{}).dataset||{}).id],mv=Math.max(1,cp?val(cp):1);
 return{w:Math.round(num('cw'))*1e3,y:+g('cy').value,hg:Math.round(num('chg'))*1e3,so:Math.min(100,num('cso')),rc:rcE>0?Math.max(0.01,rcE/mv):0,rcE,op:+g('cop').value,rl:g('crl').value,fu:g('cfu').value,ri:num('cri'),ap:Math.round(num('cap'))*100,mp:Math.round(num('cmp'))*1e3,fa:g('cfa').checked?1:0,lw:g('clw').checked?1:0}}
function conLive(){const el=document.getElementById('cmood');if(!el)return;const p=S.P[+el.dataset.id],n=negOf(p.id),o=conRead(),X=conVal(p,o),r=X.v/(n.t||1),fee=n.ag?n.ag.fee:0;
 const lv=X.bad.length?['Erfüllt seine Forderungen nicht','var(--ac)',0.08]:r>=1?['Sehr gut – er würde unterschreiben','var(--ok)',1]:r>=0.95?['Gut – fast am Ziel','var(--ok)',0.8]:r>=0.85?['Grundlage für weitere Verhandlungen','var(--wa)',0.55]:r>=0.7?['Schlecht','var(--ac)',0.3]:['Inakzeptabel','var(--ac)',0.1];
 el.innerHTML=`<span class=cbar><i style="width:${Math.round(lv[2]*100)}%;background:${lv[1]}"></i><b>${lv[0]}</b></span>`;
 const tc=document.getElementById('ctot');if(tc)tc.innerHTML=`Gesamtwert: <b>${fm(fee+X.cost)}</b><small>${fee?fm(fee)+' Ablöse + ':''}${fm(X.cost)} Vertrag über ${o.y} ${o.y>1?'Jahre':'Jahr'} (Gehalt, Handgeld, geschätzte Prämien)</small>`}
function conSuggest(pid){const p=S.P[pid],n=negOf(pid),o=conRead();(n.fd||[]).forEach(f=>{if(f.k==='maxY'&&o.y>f.v)o.y=f.v;if(f.k==='minY'&&o.y<f.v)o.y=f.v;if(f.k==='role')o.rl='S';if(f.k==='fa')o.fa=1;if(f.k==='rc'&&!o.rc)o.rc=3});
 const X=conVal(p,{...o,w:0}),need=((n.t+0.01+R()*0.05)-X.v)*X.W/(1+o.ri/100*(o.y-1)/2);const g=id=>document.getElementById(id);
 g('cw').value=Math.max(1,Math.ceil(need/5e3)*5);g('cy').value=o.y;g('crl').value=o.rl;g('cfa').checked=!!o.fa;if(o.rc&&!o.rcE)g('crc').value=fmIn(Math.round(val(p)*o.rc/1e4)*1e4);conLive()}
function sheetCon(pid){const p=S.P[pid];if(!p)return;const n=conInit(p),free=p.club===-1,B=conBase(p),v=val(p),c=S.C[S.uc];
 let h=`<h2>Spielerverhandlungen</h2><p class=mu>${esc(p.n)} · ${DPN[dpOf(p)]} · ${p.age} J. · Stärke ${ovS(p)} · ${free?'vereinslos':esc(cn(p.club))}</p><p class=okt>${free?'Vereinslos – keine Ablöse.':'Mit Verein für '+fm(n.ag?n.ag.fee:0)+' einig.'}</p>`;
 if(n.dead){openSheet(h+`<p class=t-r>${esc(p.n)} hat die Gespräche abgebrochen.</p>`);return}
 if(B.wc<=0){openSheet(h+`<p class=t-r>${esc(p.n)} hat überhaupt kein Interesse an ${esc(c.n)} – egal, was du bietest.</p>`);return}
 const rs=[],eu=CPS.filter(cp=>S.EU&&S.EU[cp]&&S.EU[cp].teams.includes(S.uc)),lf=lngFit(p,S.uc),cp=conComp(p);
 if(B.wc>=0.8)rs.push([1,`${p.n} macht kein Hehl daraus, dass er einem Wechsel zu euch nicht abgeneigt wäre.`]);else if(B.wc<0.35)rs.push([0,'Ehrlich gesagt ist mir euer Verein eigentlich eine Nummer zu klein. Das müsst ihr finanziell ausgleichen.']);
 if(n.dev)rs.push([0,'Ich erwarte auf jeden Fall ein gutes Angebot, da ich mich noch deutlich weiterentwickeln werde.']);
 if(eu.includes('cl'))rs.push([1,'In der Champions League zu spielen, reizt mich sehr.']);else if(eu.length)rs.push([1,'Europapokal-Spiele wären ein schöner Anreiz.']);
 if(cp>=2)rs.push([0,'Auf meiner Position hättet ihr schon einige starke Spieler.']);else if(cp===0&&B.exS)rs.push([1,'Bei euch wäre ich sofort eine wichtige Stütze.']);
 if(lf===2)rs.push([1,'Ich spreche die Sprache und würde mich schnell wohlfühlen.']);else if(lf===0)rs.push([0,'Ich spreche die Landessprache nicht – das wäre ein großer Schritt für mich.']);
 if((S.mr??40)>=70)rs.push([1,'Ich habe viel Gutes über den Trainer gehört.']);
 if(n.oi.length)rs.push([0,`Es gibt noch andere Interessenten – das treibt den Preis.`]);
 const avg=a=>a.length?a.reduce((x,y)=>x+y,0)/a.length:0,sqW=avg(squad(S.uc).map(o=>o.wage)),lgW=avg(lgOf(S.uc).clubs.flatMap(ci=>squad(ci).map(o=>o.wage)));
 const sel=(id,opts,def)=>`<select id=${id}>${opts.map(([v,l])=>`<option value="${v}"${String(v)===String(def)?' selected':''}>${l}</option>`).join('')}</select>`;
 const w0=Math.round(B.D*0.85/5e3)*5;
 h+=`<h3>Bewertung</h3><div class=crs>${rs.slice(0,5).map(([g,t])=>`<div class="cr ${g?'g':'b'}"><span>${g?'▲':'▼'}</span><p>${esc(t)}</p></div>`).join('')||'<p class=mu>Er ist neutral eingestellt.</p>'}</div>
 ${n.fd.length?`<h3>Wichtige Forderungen</h3>${n.fd.map(f=>`<p class=cfd>❗ ${esc(f.t)}</p>`).join('')}`:''}
 ${n.oi.length?`<p class=mu>Andere interessierte Vereine: ${n.oi.map(i=>esc(S.C[i].n)).join(', ')}</p>`:''}
 <p class=mu>Gehaltsvorstellung ca. <b>${fm(B.D)}</b> pro Jahr · Ø Gehalt in deinem Kader ${fm(sqW)} · Ø in der Liga ${fm(lgW)}</p>
 <h3>Versprechen</h3><div class=frm><label>Rolle in der Mannschaft${sel('crl',Object.entries(ROLE).map(([k,l])=>[k,l]),B.exS?'S':'R')}</label>
 <label>Zukunft des Spielers${sel('cfu',[['','–'],['N','Wir verkaufen dich nicht']],'')}</label></div>
 <h3>Vertragsparameter</h3><div class=frm><label>Laufzeit${sel('cy',[1,2,3,4,5].map(y=>[y,`${y} ${y>1?'Jahre':'Jahr'} (bis ${S.season+y})`]),3)}</label>
 <label>Grundgehalt pro Jahr (Tsd. €)<input id=cw type=text inputmode=decimal autocomplete=off value=${w0}></label>
 <label>Handgeld (Tsd. €, einmalig)<input id=chg type=text inputmode=decimal autocomplete=off value=0></label>
 <h4>Zusätzliche Vertragsparameter</h4>
 <label>Jährliche Gehaltserhöhung (%)<input id=cri type=text inputmode=decimal autocomplete=off value=0></label>
 <label>Auflaufprämie pro Spiel (Hundert €)<input id=cap type=text inputmode=decimal autocomplete=off value=0></label>
 <label>Meisterprämie (Tsd. €)<input id=cmp type=text inputmode=decimal autocomplete=off value=0></label>
 <label>Weiterverkaufsbeteiligung für ihn (% einer späteren Ablöse)<input id=cso type=text inputmode=decimal autocomplete=off value=0></label>
 <label>Ausstiegsklausel (${MUL()}, 0 = keine)<input id=crc type=text inputmode=decimal autocomplete=off value=0></label>
 <label>Vereinsoption (+1 Jahr)${sel('cop',[[0,'nein'],[1,'ja – du kannst um 1 Jahr verlängern']],0)}</label>
 <label class=chk><input type=checkbox id=cfa> Freigabe bei Abstieg</label>
 <button class="btn s" data-act=csug data-id=${pid}>Vorschlag</button>
 <h4>Bewertung deines Angebots</h4><div class=cmood id=cmood data-id=${pid}></div><p class=bidc id=ctot></p>
 <label class=chk><input type=checkbox id=clw> Angebot ist das letzte Wort</label>
 <button class=btn data-act=csig data-id=${pid}>Angebot unterbreiten</button></div><p id=cres class=res></p>
 <p class=mu>${4-n.ct} ${4-n.ct===1?'Versuch':'Versuche'} übrig. Beim „letzten Wort“ unterschreibt er entweder – oft auch knapp darunter – oder bricht die Gespräche ab.</p>`;
 openSheet(h);conLive()}
function conSign(pid){const p=S.P[pid],n=negOf(pid),c=S.C[S.uc],say=t=>{document.getElementById('cres').innerHTML=t};if(!p)return;
 if(!winOpen()){say('Das Transferfenster ist geschlossen.');return}const free=p.club===-1;
 if(!free&&(!n.ag||p.club!==n.ag.from)){say('Mit dem Verein gibt es keine Einigung mehr.');return}if(squad(S.uc).length>=KMAX){say('Dein Kader ist voll (maximal 60 Spieler).');return}
 const o=conRead(),fee=free?0:n.ag.fee;if(fee+o.hg>canSpend()){say(`Dafür reicht dein Geld nicht. Ablöse und Handgeld zusammen: ${fm(fee+o.hg)}.`);return}
 if(o.w<1e3){say('Gib ein Gehalt ein.');return}
 const X=conVal(p,o),end=t=>{n.dead=1;S.inbox.forEach(m=>{if((m.kind==='cneg'||m.kind==='ccnt')&&!m.st&&m.data.pid===pid)m.st='Geplatzt – der Spieler hat abgebrochen.'});save();say(t)};
 let ok=!X.bad.length&&X.v>=n.t,grudge=false;
 if(!ok&&o.lw&&!X.bad.length&&X.v>=n.t-0.05&&R()<0.6){ok=true;grudge=true}
 if(ok){if(ddFail()){n.dead=1;ddLog(hh(S.dd.h),`❌ Der Transfer von ${p.n} ist geplatzt – Papiere zu spät!`);save();say(`<b class=t-r>Geplatzt!</b> Die Unterlagen kamen zu spät bei der Liga an.`);return}
  c.bal-=o.hg;S.fin.buys+=o.hg;signP(p,fee,o.y,{w:o.w,so:o.so,rc:o.rc?(o.rcE||Math.round(val(p)*o.rc/1e5)*1e5||1e5):0,op:o.op,rl:o.rl,hg:o.hg,fu:o.fu,ri:o.ri,ap:o.ap,mp:o.mp,fa:o.fa});if(grudge)p.mor=cl(p.mor-10,0,100);S.inbox.forEach(m=>{if((m.kind==='cneg'||m.kind==='ccnt')&&!m.st&&m.data.pid===pid)m.st='Erledigt – er hat unterschrieben.'});
  save();render();openSheet(`<h2>Unterschrieben!</h2><p class=okt>${esc(p.n)} gehört jetzt zu deinem Kader.${grudge?' Er hat gezögert, aber am Ende doch unterschrieben.':''}</p><p>${esc(conTxt(p))}</p><div class=acts><button class=btn data-act=close>Schließen</button></div>`);return}
 if(o.lw)return end(`<b class=t-r>${esc(p.n)} lehnt dein letztes Angebot ab. Die Verhandlungen sind beendet.</b>`);
 n.ct++;n.t+=0.015;
 if(n.ct>=4)return end(`<b class=t-r>${esc(p.n)} bricht die Gespräche ab.</b> Der Transfer ist geplatzt.`);
 save();const left=`Noch ${4-n.ct} ${4-n.ct===1?'Versuch':'Versuche'}.`;
 if(X.bad.length){say(`${esc(p.n)} lehnt ab. Er besteht auf: ${X.bad.map(f=>esc(f.t)).join(' ')} ${left}`);conLive();return}
 const need=Math.ceil(((n.t-X.v)*X.W+o.w)/5e3)*5e3;
 say(X.v>=n.t-0.15?`${esc(p.n)} lehnt ab. Bei sonst gleichen Bedingungen würde er für <b>${fm(need)}</b> Grundgehalt pro Jahr unterschreiben. ${left}`:`${esc(p.n)} lehnt ab – das Angebot ist weit weg von seinen Vorstellungen. ${left}`);conLive()}
function conTxt(p){const a=[`Vertrag bis ${S.season+p.con}`,`Gehalt ${fm(p.wage)} pro Jahr`];if(p.ri)a.push(`+${p.ri} % pro Jahr`);if(p.ap)a.push(`Auflaufprämie ${fm(p.ap)}`);if(p.mp)a.push(`Meisterprämie ${fm(p.mp)}`);if(p.so)a.push(`${p.so} % Weiterverkaufsbeteiligung`);if(p.rc)a.push(`Ausstiegsklausel ${fm(p.rc)}`);if(p.opt)a.push('Vereinsoption +1 Jahr');if(p.fa)a.push('Freigabe bei Abstieg');if(p.rl)a.push('Rolle: '+ROLE[p.rl]);if(p.fu==='N')a.push('Versprochen: wird nicht verkauft');return a.join(' · ')}
function brokeN(p){if(p.fu!=='N')return'';squad(S.uc).forEach(o=>{if(o.id!==p.id)o.mor=cl(o.mor-6,0,100)});return ` Du hattest ihm versprochen, ihn nicht zu verkaufen – die Mannschaft ist enttäuscht.`}
function soCut(p,fee){if(!p.so)return'';const a=Math.round(fee*p.so/100);S.C[S.uc].bal-=a;S.fin.sales-=a;return ` ${p.so} % (${fm(a)}) gehen als Weiterverkaufsbeteiligung an ${p.n}.`}
function clrCon(p){['so','rc','opt','rl','fu','ri','ap','mp','fa'].forEach(k=>delete p[k])}
function rcCheck(){if(!winOpen())return;const c=S.C[S.uc];squad(S.uc).forEach(p=>{if(!p.rc||p.ln!=null||newSign(p)||R()>=0.05)return;
 const bs=[];for(let i=0;i<S.C.length;i++){const x=S.C[i];if(i!==S.uc&&x.par==null&&x.rep>=c.rep-3&&base(x.rep)>=p.ovr-3&&x.bal>=p.rc*1.1)bs.push(i)}if(!bs.length)return;const bi=pick(bs),b=S.C[bi],fee=p.rc;
 const t=soCut(p,fee);c.bal+=fee;S.fin.sales+=fee;b.bal-=fee;const j=c.line.indexOf(p.id);if(j>=0)c.line[j]=null;clrCon(p);setClub(p,bi);p.lst=0;p.con=ri(2,5);p.wage=wageFor(p);
 msg(`Ausstiegsklausel gezogen: ${p.n}`,`${b.n} zahlt die Ausstiegsklausel von ${fm(fee)}. ${p.n} wechselt sofort – du konntest nichts dagegen tun.${t}`);if(ddActive())ddLog(hh(S.dd.h),`🚨 ${b.n} zieht die Ausstiegsklausel von ${p.n}!`)})}
function signP(p,fee,yrs,T){const c=S.C[S.uc],free=p.club===-1,pid=p.id;p.jw=winId();
 const from=p.club,wage=T?T.w:demand(p);clrCon(p);if(T){if(T.so)p.so=T.so;if(T.rc)p.rc=T.rc;if(T.op)p.opt=1;if(T.rl)p.rl=T.rl;if(T.rl==='S')p.prom={s:0,m:0};['fu','ri','ap','mp','fa'].forEach(k=>{if(T[k])p[k]=T[k]})}if(!free){S.C[from].bal+=fee;const L=S.C[from].line,j=L.indexOf(pid);if(j>=0)L[j]=null}
 c.bal-=fee;S.fin.buys+=fee;setClub(p,S.uc);p.con=yrs;p.wage=wage;p.lst=0;p.mor=80;delete S.neg[pid];
 if(!free){if(squad(from).length<18)genP(p.pos,base(S.C[from].rep)-3,from,ri(18,22),natFor(from));quickPick(from)}
 p.join=S.season;msg('Transfer perfekt',`${p.n} wechselt ${free?'ablösefrei':'für '+fm(fee)+' von '+cn(from)} zu ${c.n}. ${conTxt(p)}.${T&&T.hg?' Handgeld '+fm(T.hg)+'.':''}${lngFit(p,S.uc)===0?` Er spricht weder ${LNG[clubLng(S.uc)[0]]} noch eine verwandte Sprache – die Eingewöhnung kann dauern.`:lngFit(p,S.uc)===1?` Er spricht kein ${LNG[clubLng(S.uc)[0]]}, kann sich aber verständigen.`:''}`);
 if(ddActive()){S.dd.mine.push(p.n+' geholt');ddLog(hh(S.dd.h),`✅ ${p.n} wechselt zu ${c.n}!`)}}
function extend(pid){const p=S.P[pid],y=+document.getElementById('ext').value,say=t=>{document.getElementById('res').innerHTML=t},d=extDemand(p),tag=S.season*100+S.ev;
 if(p.noext===tag)return say(`${esc(p.n)} will vorerst nicht weiter verhandeln.`);
 if(p.age>=33&&y>2)return say('Mit 33 Jahren oder älter unterschreibt er höchstens 2 Jahre.');
 if(p.mor<35&&R()<0.6){p.noext=tag;save();return say(`${esc(p.n)} ist unzufrieden mit seiner Rolle und lehnt ab.`)}
 p.mor=cl(p.mor+(d>=p.wage*1.3?18:5),0,100);p.vtw=null;p.con=y;p.wage=d;msg('Vertrag verlängert',`${p.n} hat bis ${S.season+y} verlängert (${fm(d)} pro Jahr).`);save();render();sheetPlayer(pid);document.getElementById('res').innerHTML=`<span class=okt>Unterschrieben – Vertrag bis ${S.season+y}.</span>`}
function offerAcc(m){const p=S.P[m.data.pid];if(!p||!winOpen()||p.club!==S.uc){m.st='Das Angebot ist nicht mehr gültig.';return}
 if(newSign(p)){m.st='Nicht möglich – neu verpflichtete Spieler können erst im nächsten Transferfenster verkauft werden.';return}
 if(ddFail()){m.st='Geplatzt – die Unterlagen kamen zu spät bei der Liga an. Der Spieler bleibt.';ddLog(hh(S.dd.h),`❌ Verkauf von ${p.n} geplatzt – Papiere zu spät!`);return}
 if(ddActive()){S.dd.mine.push(p.n+' verkauft');ddLog(hh(S.dd.h),`💰 ${p.n} wechselt für ${fm(m.data.fee)} zu ${S.C[m.data.bi].n}.`)}
 const b=S.C[m.data.bi],c=S.C[S.uc],sot=soCut(p,m.data.fee)+brokeN(p);clrCon(p);c.bal+=m.data.fee;S.fin.sales+=m.data.fee;b.bal-=m.data.fee;const j=c.line.indexOf(p.id);if(j>=0)c.line[j]=null;
 setClub(p,m.data.bi);p.lst=0;p.con=ri(2,5);p.wage=wageFor(p);m.st=`Angenommen – ${p.n} wechselt für ${fm(m.data.fee)} zu ${b.n}.${sot}`;
 S.inbox.forEach(x=>{if(x!==m&&x.kind==='offer'&&!x.st&&x.data.pid===p.id)x.st='Der Spieler wurde bereits verkauft.'})}

// ===== Spieler anbieten =====
function bidInt(p,ci){const x=S.C[ci];if(ci===S.uc||x.par!=null||ci===uc2())return 0;const q=p.ovr-base(x.rep);if(q<-5||q>12)return 0;
 const sq=squad(ci),atPos=sq.filter(o=>o.pos===p.pos).sort((a,b)=>b.ovr-a.ovr);let v=1-Math.abs(q-3)/10;if(atPos.length<2||(atPos[1]&&atPos[1].ovr<p.ovr))v+=0.25;if(atPos[0]&&atPos[0].ovr<p.ovr)v+=0.2;
 if(p.age>=31)v-=0.25+(p.age-31)*0.08;if(p.age<=23&&p.pot>p.ovr+5)v+=0.15;v+=((p.id*31+ci*17)%100)/100*0.3-0.15;return cl(v,0,1.3)}
function bidMax(p,ci,I){const x=S.C[ci],top=squad(ci).reduce((m,o)=>Math.max(m,val(o)),0);return Math.max(0,Math.min(x.bal*0.75,top*1.4,val(p)*(0.7+I*0.45)))}
function offerTargets(p,lg,ask){const out=[];ask=ask||val(p);S.C.forEach((x,ci)=>{if(lg!==''&&x.lg!==+lg)return;if(!S.L[x.lg].clubs.includes(ci))return;const I=bidInt(p,ci);if(I<=0.25)return;const mx=bidMax(p,ci,I);if(mx<ask*0.6)return;out.push([ci,I,I*Math.min(1,mx/ask)])});return out.sort((a,b)=>b[2]-a[2]).slice(0,lg===''?20:15)}
const ofKey=()=>S.season+'-'+(evDate(S.ev).getMonth()<5?'w':'s');
function offerTo(pid,ci,ask){const p=S.P[pid],I=bidInt(p,ci),mx=bidMax(p,ci,I),O=(U.ofr=U.ofr||{})[pid]=(U.ofr[pid]||{});
 if(mx<1e4||ask>mx/0.6){O[ci]={st:'no',why:mx<1e4?'Kein Interesse':'Zu teuer'};return}
 if(I<0.45&&R()<0.4){O[ci]={st:'no',why:'Kein Interesse'};return}
 const fee=Math.round(Math.min(ask,mx*(0.82+R()*0.15))/1e4)*1e4;O[ci]={st:'bid',fee,mx,r:0,msg:fee<ask?'Unter deiner Forderung':''}}
function offerMore(pid,ci){const O=U.ofr[pid][ci],ask=Math.round(O.fee*1.12/1e4)*1e4;O.r++;
 if(ask<=O.mx){O.fee=ask;O.msg='Der Verein erhöht sein Angebot.'}else if(R()<0.35+O.r*0.2){O.st='no';O.why='Verhandlungen abgebrochen'}else{O.fee=Math.round(O.mx/1e4)*1e4;O.msg='Das ist das letzte Angebot.';O.last=1}}
function offerSell(pid,ci){const p=S.P[pid],O=U.ofr[pid][ci],b=S.C[ci],c=S.C[S.uc];if(!winOpen())return say('Das Transferfenster ist geschlossen.');if(newSign(p))return say('Neu verpflichtete Spieler kannst du erst im nächsten Transferfenster verkaufen. Verleihen geht sofort.');
 const gap=S.C[p.club].rep-b.rep,wl=gap<=5?1:cl(1-(gap-5)/15,0,1)+(p.mor<45?0.3:0);if(R()>wl){O.st='no';O.why=`${p.n} will nicht zu ${b.n} wechseln`;return}
 const sot=soCut(p,O.fee)+brokeN(p);clrCon(p);c.bal+=O.fee;S.fin.sales+=O.fee;b.bal-=O.fee;const j=c.line.indexOf(p.id);if(j>=0)c.line[j]=null;setClub(p,ci);p.lst=0;p.con=ri(2,5);p.wage=wageFor(p);
 msg('Spieler verkauft',`${p.n} wechselt für ${fm(O.fee)} zu ${b.n}.${sot}`);U.ofr[pid]={};closeSheet();save();render()}
function sheetOffer(pid){const p=S.P[pid];if(!p||p.club!==S.uc)return;const lg=U.ofl??'',ask=U.ofa?.[pid]??Math.round(val(p)/1e5)/10,T=offerTargets(p,lg,(parseFloat(String(ask).replace(',','.'))||0)*1e6),O=(U.ofr||{})[pid]||{};
 let h=`<h2>${esc(p.n)} anbieten</h2><p class=mu>Marktwert ${fm(val(p))} · ${p.age} J. · ${dpOf(p)} · Stärke ${p.ovr}</p>${newSign(p)?'<p class=t-w>Neu verpflichtet: Diesen Spieler kannst du erst im nächsten Transferfenster verkaufen. Verleihen geht sofort.</p>':''}${winOpen()?'':'<p class=t-w>Das Transferfenster ist geschlossen. Du kannst schon anbieten, aber erst im Fenster verkaufen.</p>'}
 <div class=mfg><label>Preis (Mio. €)<input type=text inputmode=decimal id=ofa value="${ask}" data-ch=ofa data-id=${pid}></label><label>Liga${lgSelect('ofl',lg,`<option value=""${lg===''?' selected':''}>Alle Ligen (beste Interessenten)</option>`)}</label></div>
 ${T.length?`<button class=btn style="width:100%;margin:10px 0" data-act=ofall data-id=${pid}>An alle ${T.length} anbieten</button>`:''}<div class=list>`;
 h+=T.length?T.map(([ci,I])=>{const o=O[ci],x=S.C[ci];return `<div class=ofr><span class=ofc>${crest(ci)}<span><b>${esc(x.n)}</b><small>${esc(S.L[x.lg].n)} · ${I>1?'Sehr interessiert':I>0.7?'Interessiert':'Vielleicht'}</small></span></span>
  ${!o?`<button class="btn s" data-act=ofone data-id=${pid} data-v=${ci}>Anbieten</button>`:o.st==='no'?`<small class=t-r>${esc(o.why)}</small>`:`<span class=ofb><b>${fm(o.fee)}</b>${o.msg?`<small>${o.msg}</small>`:''}<span><button class="btn s" data-act=ofacc data-id=${pid} data-v=${ci} ${winOpen()?'':'disabled'}>Annehmen</button>${o.last?'':`<button class="btn s" data-act=ofmore data-id=${pid} data-v=${ci}>Mehr fordern</button>`}</span></span>`}</div>`}).join(''):'<p class=mu>In dieser Liga gibt es keinen Verein, der Interesse hat und sich den Preis leisten kann. Versuch eine andere Liga oder einen niedrigeren Preis.</p>';
 openSheet(h+`</div><p class=mu>Interessenten hängen von Stärke, Alter und Bedarf auf der Position ab. Ist der Preis zu hoch, winken Vereine ab. Mit „Mehr fordern“ verlangst du 12 % mehr – irgendwann brechen sie ab.</p>`)}

// ---------- Ansichten ----------
function calStrip(){if(S.ev>=S.cal.length)return '';const nd=evDate(S.ev),d=new Date(curDay()),m=new Date(d);m.setDate(d.getDate()-((d.getDay()+6)%7));const ev=new Set(S.cal.map(x=>{const t=new Date(x.t);return t.toDateString()}));
 return `<div class=cal data-act=tab data-tab=kal role=button aria-label="Kalender öffnen"><div class=calm><b>${['JAN','FEB','MÄR','APR','MAI','JUN','JUL','AUG','SEP','OKT','NOV','DEZ'][d.getMonth()]} ${d.getFullYear()}</b></div>${[0,1,2,3,4,5,6].map(i=>{const x=new Date(m);x.setDate(m.getDate()+i);const on=x.toDateString()===d.toDateString(),nx=x.toDateString()===nd.toDateString();return `<div class="cd${on?' on':''}${nx?' nx':''}${ev.has(x.toDateString())?' ev':''}"><small>${on?'HEUTE':['SO','MO','DI','MI','DO','FR','SA'][x.getDay()]}</small><b>${x.getDate()}</b></div>`}).join('')}</div>`}
function topHTML(){const c=S.C[S.uc];return `${calStrip()}<div class=thd>${crest(S.uc,1)}<div class=tt><b>${esc(c.n)}</b><small class=tmg>${esc(S.mgr||'')}</small><div class=tbar><span>${S.ev<S.cal.length?'Heute '+fd(new Date(curDay()),0):'Saisonende'}</span><span>${fm(c.bal)}</span><span>${c.t.p?posOf(S.uc)+'. Platz':esc(lgOf(S.uc).n)}</span><span>${S.own?'Umfeld':'Vorstand'} ${Math.round(S.board.conf)}%</span></div></div>${S.ev<S.cal.length?`<button class=skb data-act=skipm aria-label="Tage vorspulen"><b>+</b><small>Tage</small></button>`:''}<button class="btn gob" data-act=go aria-label="${S.ev<S.cal.length?'Weiter':'Bilanz'}"><i>▶︎</i><span>${S.ev>=S.cal.length?'Bilanz':ddActive()?'18 Uhr':'Weiter'}</span></button></div>`}
function render(){U.fxr=[];if(!S){renderStart();return}if(!S.over&&S.ev<S.cal.length)ddInit();if(S.sbPop&&$('#back')&&$('#back').hidden){const x=S.sbPop;S.sbPop=0;setTimeout(()=>sheetSB(x),80)}else if(S.dvPop&&$('#back')&&$('#back').hidden){S.dvPop=0;setTimeout(sheetDev,80)}if(S.over){renderOver();return}
 $('#top').innerHTML=topHTML();$('#nav').hidden=false;$('#main').innerHTML=({buero:vBuero,kader:vKader,taktik:vTaktik,liga:vLiga,markt:vMarkt,klub:vKlub,kal:vKal}[U.tab])();
 document.querySelectorAll('#nav button').forEach(b=>b.classList.toggle('on',b.dataset.tab===U.tab));const un=S.inbox.filter(m=>!m.read).length;$('#nb').textContent=un?String(un):''}
// ===== Kalender mit Terminen =====
const DAY=864e5,d0=t=>{const d=new Date(t);d.setHours(0,0,0,0);return +d};
const CEK={
 camp_home:{c:'team',n:'Trainingslager zu Hause',ic:'⛺',days:3},camp_alp:{c:'team',n:'Trainingslager Alpen',ic:'🏔️',days:7},camp_esp:{c:'team',n:'Trainingslager Spanien',ic:'🌴',days:7},
 fr_ama:{c:'team',n:'Testspiel gegen Amateurteam',ic:'⚽'},fr_eq:{c:'team',n:'Testspiel gegen gleichstarken Gegner',ic:'⚽'},fr_top:{c:'team',n:'Testspiel gegen Topclub',ic:'⚽'},
 open:{c:'pr',n:'Saisoneröffnung',ic:'🎉'},fanc:{c:'pr',n:'Fanclubtreffen',ic:'📣'},auto:{c:'pr',n:'Autogrammstunde',ic:'✍️'},spon:{c:'pr',n:'Sponsorentag',ic:'🤝'},gala:{c:'pr',n:'Charity-Gala',ic:'🎗️'},yday:{c:'pr',n:'Tag der Jugend',ic:'🧒'},
 crisis:{c:'tg',n:'Krisensitzung',ic:'🗣️'},dinner:{c:'tg',n:'Essen gehen',ic:'🍽️'},park:{c:'tg',n:'Freizeitpark',ic:'🎢'},party:{c:'tg',n:'Mannschaftsfeier',ic:'🥳'}};
const CEC={team:'Mannschaft',pr:'PR / Presse',tg:'Teamgeist'};
function ceInit(){if(!S.ce||S.ceS!==S.season){S.ce=[];S.ceS=S.season;S.ceOpenWarn=0}}
function userDays(){const m={};for(let e=0;e<S.cal.length;e++){const f=userFixAt(e);if(f)m[d0(S.cal[e].t)]={f,e}}return m}
const today=()=>S.dn!=null&&S.ev<S.cal.length?S.dn:d0(S.ev<S.cal.length?S.cal[S.ev].t:S.cal[S.cal.length-1].t+DAY);
const curDay=()=>S.dn!=null?S.dn:(S.ev>0?d0(S.cal[S.ev-1].t):d0(S.cal[0].t)-DAY);
function tickDays(now){const last=S.lt!=null?S.lt:now-3*DAY,d=Math.max(0,Math.round((now-last)/DAY));S.lt=Math.max(now,last);return d}
function daySkip(n){if(S.over)return;closeSheet();if(ddActive()||S.ev>=S.cal.length){goNext();return}
 const nx=d0(S.cal[S.ev].t),tg=curDay()+n*DAY;if(tg>=nx){S.dn=null;goNext();return}
 S.dn=tg;scoutStep(tickDays(tg));if(winOpen())pbResolve(null,tg);ceStep(tg);save();render()}
function evLabel(e){const fx=evFix(e),f=fx.find(f=>f.h===S.uc||f.a===S.uc);if(f)return 'Spiel gegen '+cn(f.h===S.uc?f.a:f.h);const k=S.cal[e].e;return k===-2?'Quali-Spieltag':k===-3?'Pokalrunde':k>=0?'Europapokal-Abend':'Trainingswoche / Spieltag'}
function sheetSkip(){if(S.ev>=S.cal.length){goNext();return}const nx=d0(S.cal[S.ev].t),cd=curDay(),left=Math.round((nx-cd)/DAY);
 const b=n=>`<button class="btn${n?' s':''}" data-act=dskip data-v=${n}>${n?n+(n>1?' Tage':' Tag')+(n>=left?' (bis zum Termin)':''):'Bis zum nächsten Termin'}</button>`;
 openSheet(`<h2>Zeit vorspulen</h2><p>Heute: <b>${fd(new Date(cd),0)}</b><br>Nächster Termin: <b>${fd(evDate(S.ev),0)}</b> – ${esc(evLabel(S.ev))} (in ${left} ${left===1?'Tag':'Tagen'})</p><div class=skp>${[1,2,3].filter(n=>n<left).map(b).join('')}${b(0)}</div><p class=mu>Zwischen den Terminen laufen Scouting, Antworten auf Angebote und geplante Termine weiter.</p>`)}
const seasonEndT=()=>d0(S.cal[S.cal.length-1].t);
function firstLeagueT(){const L=lgOf(S.uc);for(let e=0;e<S.cal.length;e++)if(L.ev.includes(e)&&userFixAt(e))return d0(S.cal[e].t);return 0}
function ceAt(t){return S.ce.filter(x=>t>=x.t&&t<x.t+(CEK[x.k].days||1)*DAY)}
// Prüfen, ob ein Termin an Tag t möglich ist; gibt Fehlertext oder ''
function ceWhy(k,t){ceInit();const K=CEK[k],UD=userDays(),n=K.days||1;
 if(t<=today())return 'Dieser Tag liegt schon zurück.';if(t+(n-1)*DAY>seasonEndT())return 'Das ist nach dem Saisonende.';
 for(let i=0;i<n;i++){const x=t+i*DAY;if(UD[x])return n>1?'In diesem Zeitraum hast du ein Pflichtspiel.':'An diesem Tag hast du ein Pflichtspiel.';if(ceAt(x).length)return n>1?'In diesem Zeitraum ist schon ein Termin.':'An diesem Tag ist schon ein Termin.'}
 const same=(f,win)=>S.ce.some(x=>f(x.k)&&Math.abs(x.t-t)<win*DAY);
 if(k.startsWith('camp_')){if(S.ce.filter(x=>x.k.startsWith('camp_')).length+(S.campN||0)>=2)return 'Mehr als zwei Trainingslager pro Saison erlaubt der Vorstand nicht.'}
 if(k.startsWith('fr_')){if(UD[t-DAY]||UD[t+DAY])return 'Direkt vor oder nach einem Pflichtspiel geht kein Testspiel.';if(same(x=>x.startsWith('fr_'),4))return 'Zwischen zwei Testspielen müssen ein paar Tage liegen.'}
 if(k==='open'){if(S.ce.some(x=>x.k==='open')||S.ceOpenDone===S.season)return 'Die Saisoneröffnung gibt es nur einmal pro Saison.';const fl=firstLeagueT();if(fl&&t>=fl)return 'Die Saisoneröffnung muss vor dem ersten Ligaspiel sein.'}
 if(K.c==='pr'&&k!=='open'&&same(x=>x===k,30))return 'Diesen Termin hattest du erst vor kurzem.';
 if(K.c==='tg'&&same(x=>CEK[x].c==='tg',10))return 'Zwischen zwei Teamgeist-Terminen sollten mindestens 10 Tage liegen.';
 return ''}
function cePlan(k,t){if(ceWhy(k,t))return;S.ce.push({k,t});S.ce.sort((a,b)=>a.t-b.t)}
function ceDel(t){S.ce=S.ce.filter(x=>x.t!==t)}
const ceCost=k=>({camp_home:0,camp_alp:0.012,camp_esp:0.022,gala:0.004,park:0.003,dinner:0.001,party:0.002}[k]||0);
function ceStep(t){ceInit();const now=d0(t),due=S.ce.filter(x=>x.t+((CEK[x.k].days||1)-1)*DAY<=now);S.ce=S.ce.filter(x=>!due.includes(x));
 due.forEach(x=>ceRun(x.k));
 const fl=firstLeagueT();if(fl&&now>=fl&&S.ceOpenDone!==S.season&&S.ceOpenWarn!==S.season){S.ceOpenWarn=S.season;fanAdd(-5);msg('Keine Saisoneröffnung','Der Verein hat in diesem Jahr keine Saisoneröffnung gefeiert. Viele Fans sind enttäuscht.','news')}}
function ceRun(k){p4Init();const c=S.C[S.uc],sq=squad(S.uc),cost=Math.round(scl()*ceCost(k)/1e4)*1e4,lr=lastRes(5),L=lr.filter(x=>x==='N').length,W=lr.filter(x=>x==='S').length,mor=d=>sq.forEach(p=>p.mor=cl(p.mor+d+(R()-.5)*2,0,100));
 if(cost){c.bal-=cost;S.fin.ops+=cost}
 const tb=(v,n)=>{S.tb={v,e:S.ev+n}};
 if(k.startsWith('camp_')){const C={camp_home:CAMP[0],camp_alp:CAMP[1],camp_esp:CAMP[2]}[k];let up=[];sq.forEach(p=>{p.mor=cl(p.mor+C[3],0,100);p.fit=100;if(p.age<=23&&p.ovr<p.pot&&R()<C[4]){p.ovr++;up.push(p.n)}});S.campS=S.season;S.campB=C[5];S.campN=(S.campN||0)+1;fanAdd(C[6]);
  return msg('Trainingslager beendet',`Die Mannschaft ist aus dem Trainingslager (${C[1]}) zurück${cost?', Kosten '+fm(cost):''}. Alle Spieler sind topfit, der Teamgeist ist gestiegen.${up.length?' Besonders verbessert: '+up.join(', ')+'.':''}`,'news')}
 if(k.startsWith('fr_')){S._force=1;try{friendly(k.slice(3))}finally{S._force=0}if(firstLeagueT()&&d0(now())>=firstLeagueT())sq.slice().sort((a,b)=>b.ovr-a.ovr).slice(0,14).forEach(p=>p.fit=Math.max(60,p.fit-8));return}
 if(k==='open'){S.ceOpenDone=S.season;const inc=Math.round(scl()*0.006/1e4)*1e4;c.bal+=inc;S.fin.tix+=inc;fanAdd(6);mor(1);return msg('Saisoneröffnung','Tausende Fans kamen zur Saisoneröffnung, die neuen Spieler wurden gefeiert. Einnahmen: '+fm(inc)+'.','news')}
 if(k==='fanc'){fanAdd(3);mor(0.5);return msg('Fanclubtreffen','Die Spieler haben die Fanclubs besucht. Die Fans freuen sich über die Nähe zur Mannschaft.','news')}
 if(k==='auto'){fanAdd(2);mor(-0.5);return msg('Autogrammstunde','Lange Schlangen bei der Autogrammstunde. Die Fans sind begeistert, einige Spieler eher genervt.','news')}
 if(k==='spon'){const inc=Math.round(scl()*0.008/1e4)*1e4;c.bal+=inc;S.fin.spon+=inc;mor(-1);S.board.conf=cl(S.board.conf+1,0,100);return msg('Sponsorentag','Die Mannschaft war beim Sponsorentag. Die Sponsoren zahlen eine Extra-Prämie von '+fm(inc)+'.','news')}
 if(k==='gala'){fanAdd(2);S.board.conf=cl(S.board.conf+2,0,100);S.mr=cl((S.mr??40)+0.5,0,100);return msg('Charity-Gala',`Die Charity-Gala war ein voller Erfolg${cost?' (Kosten '+fm(cost)+')':''}. Medien und Vorstand loben das Engagement des Vereins.`,'news')}
 if(k==='yday'){fanAdd(2);if(S.YT)S.YT.forEach&&S.YT.forEach(p=>p.mor=cl((p.mor||70)+5,0,100));return msg('Tag der Jugend','Beim Tag der Jugend haben die Profis mit Kindern aus der Region trainiert. Die Fans und der Nachwuchs sind begeistert.','news')}
 if(k==='crisis'){if(L>=2){mor(5);tb(4,6);return msg('Krisensitzung','Die Krisensitzung war offen und ehrlich. Die Mannschaft hat sich ausgesprochen und will gemeinsam aus dem Tief kommen.','news')}mor(-3);return msg('Krisensitzung','Die Spieler verstehen nicht, warum es eine Krisensitzung gibt – es läuft doch gut. Die Stimmung ist etwas angespannt.','news')}
 if(k==='dinner'){if(L>=4){mor(-1);return msg('Essen gehen','Beim gemeinsamen Essen war die Stimmung gedrückt. Nach den vielen Niederlagen war keinem nach Feiern zumute.','news')}mor(3);tb(2,5);return msg('Essen gehen','Ein gelungener Abend: Die Mannschaft war zusammen essen und hatte viel Spaß.','news')}
 if(k==='park'){for(const p of sq)p.fit=Math.max(50,p.fit-3);if(L>=4){mor(1);return msg('Freizeitpark','Der Ausflug in den Freizeitpark hat etwas abgelenkt, die Laune bleibt aber mäßig.','news')}mor(4);tb(3,6);return msg('Freizeitpark',`Die Mannschaft hatte einen tollen Tag im Freizeitpark${cost?' (Kosten '+fm(cost)+')':''}. Der Teamgeist ist gestiegen.`,'news')}
 if(k==='party'){if(L>=3){mor(-6);fanAdd(-4);S.board.conf=cl(S.board.conf-2,0,100);return msg('Feier nach Pleiten','Eine Mannschaftsfeier nach so vielen Niederlagen? Fotos von der Party machen die Runde, Fans und Vorstand sind sauer, und auch in der Kabine kam die Feier schlecht an.','news')}
  if(W>=3){mor(7);tb(5,8);return msg('Mannschaftsfeier','Die Mannschaft hat die gute Phase ausgiebig gefeiert. Die Stimmung ist bestens!','news')}mor(2);return msg('Mannschaftsfeier','Eine nette Feier – ohne besonderen Anlass, aber die Spieler hatten ihren Spaß.','news')}}
function sheetDay(t){ceInit();const UD=userDays(),u=UD[t],ev=ceAt(t),d=new Date(t),past=t<=today();
 let h=`<h2>${fd(d)}</h2>`;
 if(u){const f=u.f,o=f.h===S.uc?f.a:f.h;h+=`<div class=br><span>${crest(o)} ${esc(S.C[o].n)} (${f.h===S.uc?'H':'A'})</span><span>${esc(label(f))}</span><b>${f.hg!=null?(f.h===S.uc?f.hg+':'+f.ag:f.ag+':'+f.hg):''}</b></div>`}
 if(ev.length){const x=ev[0];h+=`<p><b>${CEK[x.k].ic} ${CEK[x.k].n}</b>${CEK[x.k].days?` · ${fd(new Date(x.t),0)} bis ${fd(new Date(x.t+(CEK[x.k].days-1)*DAY),0)}`:''}</p>${past?'':`<button class="btn s" style="width:100%" data-act=cedel data-v=${x.t}>Termin absagen</button>`}`}
 else if(!u&&!past){h+=`<p class=mu>Wähle einen Termin für diesen Tag.</p>`;for(const c in CEC){h+=`<h3>${CEC[c]}</h3><div class=list>${Object.keys(CEK).filter(k=>CEK[k].c===c).map(k=>{const why=ceWhy(k,t),cs=Math.round(scl()*ceCost(k)/1e4)*1e4;return `<button class="btn s cebt" data-act=ceadd data-k=${k} data-v=${t} ${why?'disabled':''}><span>${CEK[k].ic} ${CEK[k].n}${CEK[k].days?' ('+CEK[k].days+' Tage)':''}${cs?' · '+fm(cs):''}</span>${why?`<small>${esc(why)}</small>`:''}</button>`}).join('')}</div>`}
  h+=`<p class=mu>Teamgeist-Termine wirken nicht immer: Eine Feier nach vielen Niederlagen geht nach hinten los, eine Krisensitzung ohne Krise auch.</p>`}
 else if(!u)h+='<p class=mu>Kein Termin.</p>';
 openSheet(h)}
function vKal(){ceInit();const UD=userDays(),td=today(),base=new Date(td);base.setDate(1);base.setMonth(base.getMonth()+(U.km||0));const y=base.getFullYear(),m=base.getMonth(),first=new Date(y,m,1),off=(first.getDay()+6)%7,nd=new Date(y,m+1,0).getDate();
 const st=d0(S.cal[0].t),en=seasonEndT(),MN=['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'];
 let cells='';for(let i=0;i<off;i++)cells+='<i></i>';
 for(let dd=1;dd<=nd;dd++){const t=+new Date(y,m,dd),u=UD[t],ev=ceAt(t)[0],out=t<st-30*DAY||t>en;let inner='';
  if(u){const f=u.f,o=f.h===S.uc?f.a:f.h;inner=`<span class=kcr>${crest(o)}</span><small class=kl>${f.hg!=null?(f.h===S.uc?f.hg+':'+f.ag:f.ag+':'+f.hg):f.h===S.uc?'H':'A'}</small>`}
  else if(ev)inner=`<span class=kic>${CEK[ev.k].ic}</span>`;
  cells+=`<button class="kd${t===td?' on':''}${t<td?' past':''}${u?' mt':''}${ev?' ce':''}" data-act=kday data-v=${t} ${out?'disabled':''}><b>${dd}</b>${inner}</button>`}
 const up=S.ce.filter(x=>x.t>td).slice(0,8);
 return `<section class=card><h2>Kalender</h2><div class=kmh><button class="btn s" data-act=km data-v=-1 aria-label="Voriger Monat">◀</button><b>${MN[m]} ${y}</b><button class="btn s" data-act=km data-v=1 aria-label="Nächster Monat">▶︎</button></div>
 <div class=kg>${['Mo','Di','Mi','Do','Fr','Sa','So'].map(x=>`<small>${x}</small>`).join('')}${cells}</div>
 <p class=mu>Tippe auf einen freien Tag, um einen Termin zu planen: Trainingslager, Testspiele, PR-Termine oder Teamgeist-Aktionen.</p></section>
 <section class=card><h2>Nächste Termine</h2>${up.length?up.map(x=>`<div class=br><span>${CEK[x.k].ic} ${CEK[x.k].n}</span><span></span><b>${fd(new Date(x.t),0)}</b></div>`).join(''):'<p class=mu>Noch nichts geplant.</p>'}
 ${S.ceOpenDone!==S.season&&!S.ce.some(x=>x.k==='open')&&(!firstLeagueT()||td<firstLeagueT())?'<p class=t-w>Tipp: Plane eine Saisoneröffnung vor dem ersten Ligaspiel – die Fans erwarten das.</p>':''}</section>`}
// ===== Sprachen und Eingewöhnung =====
const LNG={de:'Deutsch',en:'Englisch',fr:'Französisch',es:'Spanisch',pt:'Portugiesisch',it:'Italienisch',nl:'Niederländisch',da:'Dänisch',no:'Norwegisch',sv:'Schwedisch',fo:'Färöisch',is:'Isländisch',fi:'Finnisch',et:'Estnisch',lv:'Lettisch',lt:'Litauisch',pl:'Polnisch',cs:'Tschechisch',sk:'Slowakisch',hu:'Ungarisch',ro:'Rumänisch',bg:'Bulgarisch',el:'Griechisch',tr:'Türkisch',sh:'Serbokroatisch',sl:'Slowenisch',mk:'Mazedonisch',sq:'Albanisch',ru:'Russisch',uk:'Ukrainisch',ka:'Georgisch',hy:'Armenisch',az:'Aserbaidschanisch',ar:'Arabisch',ja:'Japanisch',ko:'Koreanisch',zh:'Chinesisch',he:'Hebräisch',fa:'Persisch',mt:'Maltesisch',lb:'Luxemburgisch',ca:'Katalanisch',ga:'Irisch',kk:'Kasachisch',uz:'Usbekisch',id:'Indonesisch',th:'Thai',sw:'Suaheli'};
const NL=(()=>{const m={},a=(l,cs)=>cs.split(' ').forEach(c=>m[c]=l);
 a('de','GER AUT LIE SUI');a('en','ENG SCO WAL NIR IRL USA CAN AUS NZL JAM TRI BAR BRB GRN GUY BER VGB ANT NGA GHA LBR SLE GAM KEN UGA TAN TZA ZAM ZIM RSA NAM RWA MUS MAL MAS SRI PHI PAK BAN GIB');
 a('fr','FRA BEL MON LUX SEN CIV CMR MLI GUI BFA BUR BEN TOG NIG GAB CON COD CDR CTA CEN CHA MAD COM BDI HAI MTN');a('es','ESP ARG URU PAR CHI COL PER ECU BOL VEN MEX CRC HON GUA SLV NCA PAN CUB DOM PUE EQG AND');
 a('pt','POR BRA ANG MOZ CPV GNB');a('it','ITA SMR');a('nl','NED SUR CUW');a('da','DEN');a('no','NOR');a('sv','SWE');a('fo','FRO');a('is','ISL');a('fi','FIN');a('et','EST');a('lv','LVA');a('lt','LTU');a('pl','POL');a('cs','CZE');a('sk','SVK');a('hu','HUN');
 a('ro','ROU ROM MDA');a('bg','BUL');a('el','GRE CYP');a('tr','TUR');a('sh','SRB CRO BIH MNE');a('sl','SVN');a('mk','MKD');a('sq','ALB KOS');a('ru','RUS BLR KAZ KGZ TJK TKM');a('uk','UKR');a('ka','GEO');a('hy','ARM');a('az','AZE');
 a('ar','ALG MAR TUN EGY LBY SUD KSA QAT UAE OMA BHR IRQ JOR SYR LBN LEB PAL PSE SOM ERI');a('ja','JPN');a('ko','KOR');a('zh','CHN MAC');a('he','ISR');a('fa','IRN AFG');a('mt','MLT');a('uz','UZB');a('id','IDN');a('th','THA');a('sw','');return m})();
const CLNG={SUI:['de','fr','it'],BEL:['nl','fr'],LUX:['lb','fr','de'],FRO:['fo','da'],MLT:['mt','en'],AND:['ca','es'],GIB:['en','es'],KAZ:['ru','kk'],WAL:['en'],SCO:['en'],NIR:['en'],IRL:['en','ga'],ISR:['he'],CYP:['el']};
const LFAM=[['da','no','sv','fo','is'],['sh','sl','mk','bg'],['ru','uk'],['es','pt','ca','it'],['cs','sk'],['de','nl','lb']];
const clubLng=ci=>{const id=CO[S.L[S.C[ci].lg].co].id;return CLNG[id]||[NL[id]||'en']};
const pRnd=p=>((p.id*2654435761)>>>0)%1000/1000;
const enP=na=>['DEN','NOR','SWE','NED','FRO','ISL','FIN'].includes(na)?0.92:['GER','AUT','SUI','BEL','LUX','SVN','EST','LVA','LTU','MLT','CYP','GRE','ISR','POR','CRO'].includes(na)?0.6:['ARG','BRA','URU','PAR','CHI','COL','PER','ECU','BOL','VEN','MEX'].includes(na)?0.25:0.4;
function pLangs(p){const n=NL[p.na]||'en',L=[n];if(n!=='en'&&pRnd(p)<enP(p.na))L.push('en');if(p.na==='FRO')L.push('da');if(p.ll)p.ll.forEach(x=>{if(!L.includes(x))L.push(x)});return L}
// 2 = spricht Landessprache, 1 = verwandte Sprache oder Englisch, 0 = keine gemeinsame Sprache
function lngFit(p,ci){const cl0=clubLng(ci),L=pLangs(p);if(L.some(x=>cl0.includes(x)))return 2;if(L.some(x=>LFAM.some(f=>f.includes(x)&&cl0.some(y=>f.includes(y)))))return 1;if(L.includes('en'))return 1;return 0}
function lngStep(){const ci=S.uc,main=clubLng(ci)[0];squad(ci).forEach(p=>{const f=lngFit(p,ci);if(f===2){p.lp=0;return}
 const rel=pLangs(p).some(x=>LFAM.some(g=>g.includes(x)&&g.includes(main)));p.lp=(p.lp||0)+(p.age<=23?1.6:p.age<=29?1.1:0.75)*(rel?1.8:1);
 if(p.join===S.season||p.join==null)p.mor=cl(p.mor-(f===1?0.12:0.3),0,100);
 if(p.lp>=100){p.ll=(p.ll||[]).concat(main);p.lp=0;p.mor=cl(p.mor+4,0,100);msg('Sprache gelernt',`${p.n} spricht jetzt ${LNG[main]}. Er fühlt sich im Verein viel wohler.`)}})}
function lngTxt(p,ci){const L=pLangs(p).map(x=>LNG[x]||x).join(', ');if(ci==null||ci<0)return L;const f=lngFit(p,ci);if(f===2)return L;const main=clubLng(ci)[0];return L+(p.club===ci?` · lernt ${LNG[main]} (${Math.round(p.lp||0)} %)`:` · spricht kein ${LNG[main]}`)}
// ===== Spielerentwicklung (Hinrunde / Rückrunde) =====
const PEAK={TW:33,IV:32,DM:31,ZM:31,AV:30,OM:31,FL:31,ST:31};
const pkOf=p=>(PEAK[p.pos]||31)+(((p.id*2654435761)>>>0)%5)-2;
const starsOf=pot=>cl(Math.floor(((pot-58)/7+1)*2)/2,0.5,5);
const starHTML=pot=>{const s=starsOf(pot),f=Math.floor(s),h=s-f>0;return '<span class=sr>'+'<span class=stf>★</span>'.repeat(f)+(h?'<span class=sth>★</span>':'')+'<span class=ste>★</span>'.repeat(5-f-(h?1:0))+'</span>'};
const starTxt=pot=>{const s=starsOf(pot);return String(s).replace('.',',')+' Sterne'};
function trLvl(ci){return ci===S.uc?((S.fac||{}).tr||3):cl(Math.round((S.C[ci].rep-38)/12),1,5)}
function devCheck(kind){const rep=[],mid=kind==='mid',UD={},LA=S.L.map(l=>{const a=l.clubs.filter(ci=>S.C[ci].par==null).map(ci=>{const q=squad(ci).map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11);return q.length?q.reduce((x,y)=>x+y,0)/q.length:50});return a.length?a.reduce((x,y)=>x+y,0)/a.length:55});S.dvTP=S.dvTP||{};
 S.C.forEach((c,ci)=>{UD[ci]=(c.t.p||0)-(mid?0:(S.dvTP[ci]||0))});
 const rank={};S.C.forEach((c,ci)=>{squad(ci).sort((a,b)=>b.ovr-a.ovr).forEach((p,k)=>rank[p.id]=k)});
 for(const id in S.P){const p=S.P[id];if(p.club<0)continue;const dv=p.dv||{a:0,r:0},a=p.st.a-(mid?0:dv.a),r=p.st.r-(mid?0:dv.r),gp=Math.max(6,UD[p.club]||0),off=isOff(S.L[S.C[p.club].lg].co)&&mid;
  let share=off?(rank[p.id]<11?0.8:rank[p.id]<16?0.35:0.08):cl(a/gp,0,1),avgR=a>=3?r/a:6.4;if(off)avgR=6.5;
  const age=p.age,pk=pkOf(p),o0=p.ovr,p0=p.pot,newF=p.club>=0&&p.join===S.season&&S.L[S.C[p.club].lg].co!==(CO.findIndex(c=>c.id===p.na))&&lngFit(p,p.club)<2;let g=0,why='';
  if(age<pk-2){const base=age<=19?1.45:age<=21?1.1:age<=23?0.7:age<=26?0.25:0.05,tf=0.92+0.04*trLvl(p.club),perf=cl((avgR-6.45)*0.7,-0.5,0.9)*(share>0.25?1:0.4),mood=moodB(p.mor)*0.12,tal=0.55+0.17*starsOf(p.pot),ex=p.ovr-(LA[S.C[p.club].lg]+4),lf=ex>0?Math.max(0.55,1-ex*0.045):ex<-8?1.08:1;
   g=base*(0.3+0.9*share)*tf*tal*lf*(newF?0.75:1)+(perf>0?perf*lf:perf)+mood;
   if(newF&&age<=23)why='Eingewöhnung im Ausland';else if(share<0.15&&age<=23)why='Kaum Spielpraxis';else if(perf>0.45)why=mid?'Starke Hinrunde':'Starke Rückrunde';else if(perf<-0.25)why='Schwache Leistungen';else if(mood>=0.24)why='Fühlt sich sehr wohl';else why='Entwicklung';}
  else if(age>pk){const perf=cl((avgR-6.6)*0.6,-0.3,0.7)*(share>0.4?1:0.3);g=-((age-pk)*0.35+0.3)*(share>0.5?0.85:1.1)+perf;why=perf>0.4&&g>-0.2?'Starke Saison trotz Alter':'Alter';}
  else{g=cl((avgR-6.5)*0.6,-0.4,0.7)*(share>0.4?1:0.4)+moodB(p.mor)*0.08-0.2;why=g>0.3?'Starke Leistungen':g<-0.2?'Schwache Leistungen':''}
  if(p.inj>=25){g-=0.6;why='Lange Verletzung'}
  let d=Math.round(g+(R()-0.5)*1.1);if(d>0)d=Math.min(d,Math.max(0,p.pot-p.ovr));if(age<=23&&d<0&&why!=='Lange Verletzung')d=Math.max(d,R()<0.3?-1:0);d=cl(d,-4,4);
  p.ovr=cl(p.ovr+d,30,99);if(why==='Kaum Spielpraxis'&&d>0)why='Gutes Training';else if(why==='Entwicklung'&&d<=0)why='Stagniert';else if(!why)why=d>0?'Gute Form':'Formtief';
  if(!mid&&age<=23){if(share>=0.5&&avgR>=6.95&&p.pot<94&&R()<(0.18+(avgR-6.95)*0.6)*(p.pot>=88?0.25:p.pot>=84?0.6:1)){p.pot=Math.min(94,p.pot+(p.pot>=88?2:ri(3,4)));if(p.ovr>=p.pot-1&&p.pot<88)p.pot=Math.min(94,p.pot+2);why='Talent gestiegen'}
   else if(age>=19&&share<0.12&&R()<0.22){p.pot=Math.max(p.ovr,p.pot-ri(3,4));why='Talent gesunken'}}
  if(!mid&&age<=25&&age>=18&&p.ovr>=p.pot-1&&p.pot<88&&share>=0.45&&avgR>=6.8&&why!=='Talent gestiegen'&&R()<0.3){p.pot=Math.min(94,p.pot+ri(2,4));why='Talent gestiegen'}
  p.pot=Math.max(p.pot,p.ovr);p.tr=p.ovr-o0;
  if(mid)p.dv={a:p.st.a,r:p.st.r};else p.dv=null;
  if(p.club===S.uc&&(p.ovr!==o0||p.pot!==p0))rep.push([p.id,o0,p.ovr,p0,p.pot,why])}
 if(mid){S.C.forEach((c,ci)=>S.dvTP[ci]=c.t.p||0);S.dvH=S.season}else S.dvTP={};
 rep.sort((a,b)=>(b[2]-b[1])-(a[2]-a[1])||(b[4]-b[3])-(a[4]-a[3]));
 S.dvRep={k:mid?'Hinrunde':'Rückrunde',s:S.season,rows:rep};S.dvPop=1;
 msg(`Leistungsentwicklung nach der ${mid?'Hinrunde':'Rückrunde'}`,rep.length?rep.map(([id,o,n,po,pn,w])=>`${S.P[id]?S.P[id].n:'?'}: ${o} → ${n}${pn!==po?` (Talent ${pn>po?'+':'−'}½ ★)`:''} – ${w}`).join('\n'):'Bei deinen Spielern hat sich nichts verändert.','news')}
function sheetSB(x){const big=x.pos===1?['🏆','Meister!']:x.pro?['⬆️','Aufgestiegen!']:x.rel?['⬇️','Abgestiegen']:x.ok?['✅','Saisonziel erreicht']:['❌','Saisonziel verfehlt'],cls=x.pos===1||x.pro||x.ok?'sbg':'sbr';
 openSheet(`<div class="sbh ${cls}"><span>${big[0]}</span><small>Saison ${yy(x.s)}</small><b>${big[1]}</b><em>Platz ${x.pos} · ${esc(x.lg)}</em></div>
 <div class=ppt><div><small>💰 Prämie</small><b>${fm(x.prize)}</b></div><div><small>📈 Nächste Saison</small><b>${esc(x.nl)}</b></div><div><small>🏦 Kontostand</small><b>${fm(S.C[S.uc].bal)}</b></div><div><small>🤝 Vorstand</small><b>${Math.round(S.board.conf)} %</b></div></div>
 ${x.lines.length?`<h3>Was sonst passiert ist</h3><div class=tkw>${x.lines.map(l=>`<div><small style="font-size:13px;opacity:.9">${esc(l)}</small></div>`).join('')}</div>`:''}
 <button class=btn style="width:100%;margin-top:12px" data-act=sbok>Weiter</button>`)}
function sheetDev(){const D=S.dvRep;if(!D)return;openSheet(`<h2>Leistungsentwicklung</h2><p class=mu>Nach der ${D.k} ${D.s}/${String(D.s+1).slice(2)} – wer gut gespielt hat und sich wohlfühlt, wird besser. Wer kaum spielt, stagniert.</p>
 <div class=list>${D.rows.length?D.rows.map(([id,o,n,po,pn,w])=>{const p=S.P[id];if(!p)return'';const up=n>o,dn=n<o;return `<button class=dvr data-act=pl data-id=${id}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><span class=pm><b>${esc(p.n)}</b><small>${p.age} J. · ${esc(w)}${pn!==po?` · <span class=stars>${starHTML(pn)}</span>`:''}</small></span><b class="dvv ${up?'t-g':dn?'t-r':''}">${o} → ${n} ${up?'▲':dn?'▼':''}</b></button>`}).join(''):'<p class=mu>Keine Veränderungen.</p>'}</div>
 <button class="btn s" style="width:100%;margin-top:12px" data-act=close>Schließen</button>`)}
// ===== Paket 4: Presse, Fans, Saisonvorbereitung, Managerkarriere =====
function p4Init(){if(S.fan==null)S.fan=60;if(S.mr==null)S.mr=cl(S.C[S.uc].rep-30,20,60);if(!S.tit)S.tit=[];if(!S.fr)S.fr=[]}
const mrTxt=v=>v<30?'Unbekannt':v<50?'Regional bekannt':v<70?'National bekannt':v<85?'International gefragt':'Trainerlegende';
const fanTxt=v=>v<25?'Wütend':v<40?'Unzufrieden':v<60?'Geduldig':v<80?'Zufrieden':'Begeistert';
const fanAdd=d=>{const o=S.fan;S.fan=cl(S.fan+d,0,100);if(o>=25&&S.fan<25)msg('Fans protestieren','Die Fans sind wütend. Im Stadion gibt es Pfiffe und Plakate gegen die Vereinsführung. Der Vorstand ist alarmiert.','news');if(o<85&&S.fan>=85)msg('Euphorie bei den Fans','Die Fans feiern die Mannschaft. Das Stadion ist voll, die Fanartikel gehen weg wie nie.','news')};
const fanF=()=>cl(0.85+(S.fan??60)*0.003,0.85,1.15);
function titleAdd(n){p4Init();squad(S.uc).forEach(p=>{if(p.mp){S.C[S.uc].bal-=p.mp;S.fin.wages+=p.mp}});S.tit.push({s:S.season,n,club:S.C[S.uc].n});squad(S.uc).forEach(p=>p.mor=cl(p.mor+30,0,100))}
function fanStep(uf,k,e){p4Init();const c=S.C[S.uc];{if(uf){const s=uf.h===S.uc?0:1,gf=s?uf.ag:uf.hg,ga=s?uf.hg:uf.ag,o=S.C[s?uf.h:uf.a],df=(o.rep-c.rep)/10,h=s?1:1.2;fanAdd((gf>ga?2.5+Math.max(0,df)*1.5:gf<ga?-3-Math.max(0,-df)*1.5:df>0.5?1:-0.5)*h*(uf.cp&&!uf.ko?0.7:1))}}
 const bp=BP(S.uc);if(S.price>bp*1.3)S.fan-=0.3;else if(S.price<bp*0.85)S.fan+=0.15;if(S.mp==='Teuer')S.fan-=0.15;else if(S.mp==='Günstig')S.fan+=0.08;S.fan+=(55-S.fan)*0.015;S.fan=cl(S.fan,0,100);
 if(S.fan<25)S.board.conf-=0.2;
 if(S.pc&&S.pc.e<=e){fanAdd(-2);S.board.conf-=1;msg('Pressekonferenz geschwänzt','Du bist nicht zur Pressekonferenz erschienen. Die Medien sind verärgert, Fans und Vorstand auch.','news');S.pc=null}}
// Pressekonferenz
function lastRes(n){const r=[];for(let e=S.ev-1;e>=0&&r.length<n;e--){const f=userFixAt(e);if(f&&f.hg!=null){const s=f.h===S.uc?0:1,gf=s?f.ag:f.hg,ga=s?f.hg:f.ag;r.push(gf>ga?'S':gf<ga?'N':'U')}}return r}
function pressMake(nu){const f=nu.f,o=f.h===S.uc?f.a:f.h,c=S.C[S.uc],on=S.C[o].n,lr=lastRes(3),sq=squad(S.uc),Q=[];
 if(S.C[o].rep>=c.rep+5||f.nt)Q.push({q:`Gegen ${on} seid ihr klarer Außenseiter. Was rechnen Sie sich aus?`,o:[['„Wir haben vor niemandem Angst. Wir wollen gewinnen.“',{m:3,f:3,c:0}],['„Ein Punkt wäre schon ein Erfolg.“',{m:-2,f:-2,c:1}],['„Wir konzentrieren uns nur auf uns.“',{m:1,f:0,c:0}]]});
 if(S.C[o].rep<=c.rep-5)Q.push({q:`Ist das Spiel gegen ${on} ein Pflichtsieg?`,o:[['„Ja, alles andere wäre eine Enttäuschung.“',{m:2,f:3,c:0}],['„Jeder Gegner muss ernst genommen werden.“',{m:1,f:0,c:1}],['„Solche Spiele sind oft die schwersten.“',{m:-1,f:-1,c:0}]]});
 if(lr.length>=2&&lr[0]==='N'&&lr[1]==='N')Q.push({q:'Zwei Niederlagen in Folge. Wackelt Ihr Stuhl?',o:[['„Ich bin überzeugt, dass wir da rauskommen.“',{m:2,f:1,c:0}],['„Die Spieler müssen endlich mehr liefern.“',{m:-4,f:2,c:2}],['„Ich übernehme die volle Verantwortung.“',{m:4,f:-1,c:-1}]]});
 if(lr.length>=3&&lr.every(x=>x==='S'))Q.push({q:'Drei Siege in Folge. Ist Ihre Mannschaft ein Titelkandidat?',o:[['„Wir träumen vom ganz großen Wurf.“',{m:2,f:5,c:-1}],['„Wir bleiben bescheiden und schauen von Spiel zu Spiel.“',{m:1,f:0,c:2}],['„Die Jungs sind in einer überragenden Form.“',{m:4,f:2,c:0}]]});
 const top=sq.filter(p=>p.st.a>=4&&c.line.includes(p.id)).sort((a,b)=>b.st.r/b.st.a-a.st.r/a.st.a)[0];if(top)Q.push({q:`${top.n} ist in Topform. Ist er unverkäuflich?`,o:[['„Er bleibt, egal was kommt.“',{m:0,f:3,c:0,pid:top.id,pm:8}],['„Jeder Spieler hat seinen Preis.“',{m:-1,f:-2,c:2,pid:top.id,pm:-8}],['„Er muss sich weiter jede Woche beweisen.“',{m:0,f:0,c:0,pid:top.id,pm:top.chr==='diva'?-6:2}]]});
 const xi=new Set(c.line),gp=c.t.p||0,bn=gp<4?null:sq.filter(p=>!xi.has(p.id)&&p.st.a<gp/2&&p.ovr>=base(c.rep)-2&&avail(p)).sort((a,b)=>b.ovr-a.ovr)[0];if(bn)Q.push({q:`Warum spielt ${bn.n} zuletzt so selten?`,o:[['„Er muss sich im Training mehr anbieten.“',{m:0,f:0,c:0,pid:bn.id,pm:bn.chr==='pro'||bn.chr==='lead'?2:-6}],['„Seine Zeit wird kommen, ich setze auf ihn.“',{m:0,f:1,c:0,pid:bn.id,pm:6}],['„Dazu sage ich nichts.“',{m:0,f:-1,c:0,pid:bn.id,pm:-2}]]});
 if(winOpen())Q.push({q:'Wird es noch Neuzugänge geben?',o:[['„Wir halten die Augen offen.“',{m:-1,f:2,c:0}],['„Ich bin mit meinem Kader sehr zufrieden.“',{m:4,f:-1,c:0}],['„Dafür muss der Verein Geld investieren.“',{m:0,f:3,c:-5}]]});
 if(S.price>(20+c.rep/4)*1.3)Q.push({q:'Viele Fans beschweren sich über die hohen Ticketpreise. Ihre Meinung?',o:[['„Ich verstehe die Fans, das ist zu teuer.“',{m:0,f:4,c:-3}],['„Das entscheidet nicht der Trainer.“',{m:0,f:-2,c:1}],['„Wer Topfußball will, muss dafür zahlen.“',{m:0,f:-4,c:2}]]});
 if(!Q.length)return null;const x=pick(Q);return{e:nu.e,q:x.q,o:x.o,opp:on}}
function pressCheck(){p4Init();const nu=nextUser();if(!nu||S.pcE===nu.e)return;if(S.cal[nu.e]&&d0(S.cal[nu.e].t)-curDay()>7*DAY)return;S.pcE=nu.e;if(S.pc)return;const o=nu.f.h===S.uc?nu.f.a:nu.f.h,big=S.C[o].rep>=S.C[S.uc].rep+5||nu.f.nt||nu.f.ko;if(R()<(big?0.5:0.2)){const p=pressMake(nu);if(p)S.pc=p}}
function pressAns(i){const P=S.pc;if(!P)return;const [t,x]=P.o[i];squad(S.uc).forEach(p=>{p.mor=cl(p.mor+x.m+(x.m<0&&(p.chr==='diva'||p.chr==='hot')?-2:0),0,100)});if(x.pid&&S.P[x.pid])S.P[x.pid].mor=cl(S.P[x.pid].mor+x.pm,0,100);fanAdd(x.f);S.board.conf=cl(S.board.conf+x.c,0,100);
 const ef=[x.m?`Mannschaft ${x.m>0?'+':''}${x.m}`:'',x.pid?`${S.P[x.pid].n} ${x.pm>0?'+':''}${x.pm}`:'',x.f?`Fans ${x.f>0?'+':''}${x.f}`:'',x.c?`Vorstand ${x.c>0?'+':''}${x.c}`:''].filter(Boolean).join(' · ');
 S.pcLast={q:P.q,a:t,ef:ef||'keine besondere Wirkung'};S.pc=null}
// Saisonvorbereitung
function preOpen(){const fl=S.cal.findIndex(x=>x.e===-1);return S.ev<fl&&S.ev<S.cal.length}
const CAMP=[['home','Zuhause',0,2,0,2,0],['alp','Alpen (Österreich)',0.012,4,0.25,5,1],['esp','Spanien',0.022,6,0.35,8,3]];
function camp(k){p4Init();if(S.campS===S.season||!preOpen())return;const C=CAMP.find(x=>x[0]===k);if(!C)return;const c=S.C[S.uc],cost=Math.round(scl()*C[2]/1e4)*1e4;if(c.bal<cost)return;
 c.bal-=cost;S.fin.ops+=cost;let up=[];squad(S.uc).forEach(p=>{p.mor=cl(p.mor+C[3],0,100);p.fit=100;if(p.age<=23&&p.ovr<p.pot&&R()<C[4]){p.ovr++;up.push(p.n)}});S.campS=S.season;S.campB=C[5];fanAdd(C[6]);
 msg('Trainingslager',`Die Mannschaft war im Trainingslager (${C[1]}${cost?', Kosten '+fm(cost):''}). Die Stimmung ist gut, der Teamgeist steigt.${up.length?' Besonders verbessert: '+up.join(', ')+'.':''}`,'news')}
const FRT=[['ama','Amateurteam',0.002],['eq','Gleichstarker Gegner',0.006],['top','Topclub',0.02]];
function friendly(k){p4Init();if(!S._force&&(!preOpen()||S.fr.filter(x=>x.s===S.season).length>=3))return;const T=FRT.find(x=>x[0]===k),c=S.C[S.uc],me=squad(S.uc).sort((a,b)=>b.ovr-a.ovr).slice(0,11).reduce((s,p)=>s+p.ovr,0)/11;
 const co=lgOf(S.uc).co,cands=S.C.map((x,i)=>i).filter(i=>{if(i===S.uc)return false;const r=S.C[i].rep;return k==='ama'?r<=c.rep-12&&S.L[S.C[i].lg].co===co:k==='eq'?Math.abs(r-c.rep)<=3&&S.L[S.C[i].lg].co!==co:r>=Math.max(c.rep+8,80)});
 const o=cands.length?pick(cands):null,on=o!=null?S.C[o].n:'Kreisauswahl',or=o!=null?base(S.C[o].rep)+2:me-15,lam=d=>Math.min(4.5,1.35*Math.exp(d/14)),pg=l=>{let n=0,t=Math.exp(-l),p=1;do{n++;p*=R()}while(p>t);return n-1};
 const gf=pg(lam(me-or)),ga=pg(lam(or-me)),inc=Math.round(scl()*T[2]/1e4)*1e4;c.bal+=inc;S.fin.tix+=inc;
 const w=gf>ga,l=gf<ga;squad(S.uc).forEach(p=>p.mor=cl(p.mor+(w?(k==='top'?3:1):l?(k==='ama'?-3:-1):0),0,100));if(k==='top'&&w)fanAdd(3);if(k==='ama'&&l)fanAdd(-3);
 let inj='';if(R()<0.08){const p=pick(squad(S.uc).filter(avail));if(p){p.inj=ri(1,2);p.injn='Testspiel';inj=` ${p.n} hat sich leicht verletzt.`}}
 S.fr.push({s:S.season,o:on,gf,ga,inc});msg('Testspiel',`${c.n} – ${on} ${gf}:${ga}. Einnahmen ${fm(inc)}.${inj}`,'news')}
function vPre(){const c=S.C[S.uc],fr=S.fr.filter(x=>x.s===S.season);
 return `<section class=card><h2>Saisonvorbereitung</h2><p class=mu>Bis zum ersten Ligaspiel kannst du ein Trainingslager machen und bis zu 3 Testspiele vereinbaren.</p>
 <h3>Trainingslager</h3>${S.campS===S.season?'<p class=t-g>Trainingslager erledigt.</p>':`<div class=list>${CAMP.map(([k,n,cf,m,ch,cb,f])=>{const cost=Math.round(scl()*cf/1e4)*1e4;return `<button class="btn s" data-act=camp data-v=${k} ${c.bal<cost?'disabled':''} style="text-transform:none;letter-spacing:0">${n} · ${cost?fm(cost):'kostenlos'}<br><small>Moral +${m}, Teamgeist +${cb}${ch?', Talente entwickeln sich':''}${f?', Fans freuen sich':''}</small></button>`}).join('')}</div>`}
 <h3>Testspiele (${fr.length}/3)</h3>${fr.map(x=>`<div class=br><span>${esc(x.o)}</span><b>${x.gf}:${x.ga}</b><span>${fm(x.inc)}</span></div>`).join('')}
 ${fr.length<3?`<div class=list>${FRT.map(([k,n,cf])=>`<button class="btn s" data-act=frd data-v=${k} style="text-transform:none;letter-spacing:0">${n}<br><small>Einnahmen ca. ${fm(Math.round(scl()*cf/1e4)*1e4)}${k==='top'?' · Sieg begeistert die Fans':k==='ama'?' · Niederlage wäre peinlich':''}</small></button>`).join('')}</div>`:''}</section>`}
function vP4(){p4Init();pressCheck();const P=S.pc,L=S.pcLast;let h='';
 if(P)h+=`<section class="card press"><h2>🎤 Pressekonferenz</h2><p class=mu>Vor dem Spiel gegen ${esc(P.opp)}</p><p><b>${esc(P.q)}</b></p><div class=list>${P.o.map(([t],i)=>`<button class="btn s" data-act=pca data-v=${i} style="text-transform:none;letter-spacing:0;text-align:left">${esc(t)}</button>`).join('')}</div><p class=mu>Antworte bis zum Anpfiff – sonst sind Medien, Fans und Vorstand verärgert.</p></section>`;
 else if(L)h+=`<section class=card><h2>🎤 Letzte Pressekonferenz</h2><p class=mu>${esc(L.q)}</p><p>${esc(L.a)}</p><p class=mu>Wirkung: ${esc(L.ef)}</p></section>`;

 return h}
function vFans(){let h='';const t=S.tit;h+=`<section class=card><h2>Fans & Karriere</h2><div class=grid>${[['Ansehen national',pTxt(S.C[S.uc].rep)+' ('+Math.round(S.C[S.uc].rep)+')'],['Ansehen international',pTxt(S.C[S.uc].ip??ipBase(S.uc))+' ('+Math.round(S.C[S.uc].ip??ipBase(S.uc))+')'],['Fan-Stimmung',fanTxt(S.fan)+' ('+Math.round(S.fan)+')'],['Dein Ruf',mrTxt(S.mr)+' ('+Math.round(S.mr)+')'],['Saisons als Trainer',S.hist.length],['Titel',t.length]].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
 <span class=bar><i style="width:${S.fan}%;background:${S.fan<30?'var(--ac)':S.fan<55?'var(--wa)':'var(--ok)'}"></i></span><details class=inf><summary>ⓘ Was bedeuten die Werte?</summary><p class=mu>Nationales Ansehen wächst durch Titel und gute Platzierungen, internationales durch Siege im Europapokal. Es entscheidet, welche Spieler aus dem In- und Ausland zu dir wechseln, und bringt mehr Sponsorengeld. Gute Fan-Stimmung füllt das Stadion und bringt mehr Geld durch Fanartikel. Dein Ruf entscheidet, welche Vereine dir Jobs anbieten.</p></details>
 ${t.length?`<h3>Deine Titel</h3>${t.map(x=>`<div class=br><span>🏆 ${esc(x.n)}</span><span>${esc(x.club)}</span><b>${yy(x.s)}</b></div>`).join('')}`:''}</section>`;return h}

function vBuero(){const c=S.C[S.uc],L=lgOf(S.uc),pos=posOf(S.uc),conf=Math.round(S.board.conf),nu=nextUser();let nx;
 if(S.ev>=S.cal.length)nx=`<section class="card next"><h2>Saison beendet</h2><p>Platz ${pos} in der ${esc(L.n)}. Zeit für die Saisonbilanz.</p><button class=btn style="width:100%" data-act=go>Saison abschließen</button></section>`;
 else if(nu){const f=nu.f,o=f.h===S.uc?f.a:f.h;nx=`<section class="card next"><small>Nächstes Spiel · ${esc(label(f))} · ${fd(evDate(nu.e))}</small><div class=vs>${crest(f.h,1)}<b class=big>${f.nt?'Finale':f.h===S.uc?'Heimspiel':'Auswärts'}</b>${crest(f.a,1)}</div><div class=vsn><span>${esc(S.C[f.h].n)}</span><span>${esc(S.C[f.a].n)}</span></div><p class=mu>Gegner: ${esc(lgOf(o).n)}, Platz ${S.C[o].t.p?posOf(o):'–'} · Form ${formStr(o)}</p><button class=btn style="width:100%" data-act=go>${nu.e===S.ev?'Zur Spielvorbereitung':'Weiter zum nächsten Termin'}</button>${(()=>{const l=Math.round((d0(S.cal[S.ev].t)-curDay())/DAY);return l>1?`<div class=skp2>${[1,3].filter(n=>n<l).map(n=>`<button class="btn s" data-act=dskip data-v=${n}>+${n} ${n>1?'Tage':'Tag'}</button>`).join('')}</div>`:''})()}</section>`}
 else nx=`<section class="card next"><h2>Keine Spiele mehr</h2><p>Deine Saison ist gespielt. Simuliere die restlichen Termine.</p><button class=btn style="width:100%" data-act=go>Weiter</button></section>`;
 const eu=CPS.filter(cp=>S.EU[cp].teams.includes(S.uc)).map(cp=>S.EU[cp].n);
 const tiles=`<button class="btn s" style="width:100%;margin:10px 0" data-act=tab data-tab=kal>📅 Kalender und Termine${(S.ce||[]).filter(x=>x.t>today()).length?' ('+S.ce.filter(x=>x.t>today()).length+' geplant)':''}</button><div class=tiles><div class=tile><small>${esc(L.n)}</small><b class=big>${c.t.p?pos+'.':'–'}</b></div><div class=tile><small>Kontostand</small><b class=big>${fm(c.bal)}</b></div><div class=tile><small>Vorstand</small><b class=big>${conf}%</b><span class=bar><i style="width:${conf}%;background:${conf<30?'var(--ac)':conf<55?'var(--wa)':'var(--ok)'}"></i></span></div></div>
 <p class=mu>Trainer ${esc(S.mgr)} · Ziel: ${S.board.tgt.txt}${eu.length?' · '+eu.join(', '):''} · ${winOpen()?'<b class=okt>Transferfenster offen</b>':'Transferfenster zu'}</p>${U.serr?'<p class=t-w>Automatisches Speichern hat nicht geklappt. Sichere deinen Spielstand unter Klub → Spielstand.</p>':''}`;
 const ib=S.inbox.slice(0,30).map(m=>`<div class="msg${m.read?'':' new'}"><button class=mh data-act=msg data-id=${m.id}><b>${esc(m.title)}</b><small>${esc(m.lab)}</small></button>${U.open===m.id?`<div class=mb><p>${esc(m.body)}</p>${m.kind==='cneg'&&!m.st?`<div class=acts><button class=btn data-act=oacc data-id=${m.id}>Vertragsgespräch führen</button></div>`:(m.kind==='offer'||m.kind==='job'||m.kind==='buyoff'||m.kind==='ccnt')&&!m.st?`<div class=acts><button class=btn data-act=oacc data-id=${m.id}>Annehmen</button><button class="btn s" data-act=odec data-id=${m.id}>Ablehnen</button></div>`:m.st?`<p class=mu>${esc(m.st)}</p>`:''}</div>`:''}</div>`).join('');
 return ddCard()+nx+vP4()+tiles+`<section class=card><h2>Posteingang</h2>${ib||'<p class=mu>Keine Nachrichten.</p>'}</section>`+vFans()}

// ===== Spielergesichter (faces.js, Apache-2.0) =====
const FCACHE=new Map();
const mb32=a=>()=>{a|=0;a=a+0x6D2B79F5|0;let t=Math.imul(a^a>>>15,1|a);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296};
const hstr=s=>{let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)}return h>>>0};
const FR_AFR='NGA GHA CIV SEN CMR MLI GUI COD CGO GAB BFA TOG BEN GAM SLE LBR ANG ZAM ZIM RSA KEN UGA TAN GNB CPV EQG MOZ MAD NIG CHA CTA BDI RWA ETH HAI JAM TRI SUR CUW SUD MTN COM'.split(' ');
const FR_ASIA='JPN KOR CHN PRK THA VIE IDN MAS PHI SGP HKG MYA'.split(' ');
const FR_MENA='MAR ALG TUN EGY LBY IRN IRQ SYR LBN JOR KSA QAT UAE PLE KUW OMA BHR YEM'.split(' ');
const FR_NORD='NOR SWE DEN FIN ISL FRO NED GER POL EST LVA LTU IRL SCO BLR UKR RUS CZE SVK AUT SUI BEL ENG WAL NIR LUX'.split(' ');
const FR_MIX={FRA:[.5,.38,.12],ENG:[.7,.22,.08],BEL:[.65,.25,.1],NED:[.65,.25,.1],POR:[.72,.2,.08],SWE:[.78,.12,.1],SUI:[.75,.13,.12],GER:[.8,.1,.1],ESP:[.85,.08,.07],ITA:[.87,.08,.05],DEN:[.85,.07,.08],NOR:[.85,.08,.07],AUT:[.82,.08,.1],IRL:[.9,.07,.03],TUR:[.55,.02,.43],ISR:[.6,.05,.35],ALB:[.85,0,.15],KOS:[.85,0,.15],BIH:[.92,0,.08],MKD:[.9,0,.1],GEO:[.8,0,.2],ARM:[.75,0,.25],AZE:[.6,0,.4],KAZ:[.45,0,.15],UZB:[.5,0,.3],BRA:[.45,.3,.25],COL:[.2,.25,.55],ECU:[.15,.3,.55],VEN:[.25,.2,.55],PAN:[.15,.45,.4],CRC:[.4,.15,.45],HON:[.2,.3,.5],DOM:[.1,.5,.4],CUB:[.3,.4,.3],USA:[.55,.33,.12],CAN:[.6,.25,.15],ARG:[.82,.03,.15],URU:[.8,.08,.12],CHI:[.55,0,.45],PAR:[.5,0,.5],MEX:[.35,0,.65],PER:[.3,.05,.65],BOL:[.25,0,.75],AUS:[.8,.08,.12],NZL:[.8,.05,.15]};
function faceRace(na,r){if(FR_AFR.includes(na))return r()<0.9?'black':'brown';if(FR_ASIA.includes(na))return 'asian';if(na==='KAZ'||na==='UZB'){const x=r();return x<0.4?'asian':x<0.8?'white':'brown'}
 if(FR_MENA.includes(na))return r()<0.88?'brown':'white';const m=FR_MIX[na]||[.95,.02,.03],x=r();return x<m[0]?'white':x<m[0]+m[1]?'black':'brown'}
// ===== Spielergesichter: eigener halbrealistischer Zeichenstil =====
const SKIN={white:[['#f3d2bd','#d9a98c','#b98267'],['#eecab2','#d19c7d','#ad7559'],['#f6dccb','#e0b49a','#c08a6e'],['#e8bf9f','#c99271','#a66d4f']],
 brown:[['#d9a47c','#b87d57','#94603f'],['#c99067','#a56f4b','#7f5235'],['#e0b08a','#be8761','#9a6744']],
 black:[['#8d5a3b','#6b4029','#4c2c1c'],['#7a4b30','#5a3522','#3e2416'],['#a26c48','#7f4f33','#5c3723'],['#5f3a26','#46291a','#301b10']],
 asian:[['#f1d1b3','#d6ab88','#b6896a'],['#e9c4a2','#cc9f7c','#a97c5d']]};
const EYEC={blue:'#5b86b3',lblue:'#7fa7c9',green:'#6b8f5c',hazel:'#8a6a3d',brown:'#5a3a22',dark:'#2e1d12',grey:'#7d8c96'};
function fRand(p){return mb32(hstr(String(p.id)+'#'+(p.n||'')))}
function faceDesc(p){const r=fRand(p),pk=a=>a[Math.floor(r()*a.length)],race=faceRace(p.na||'',r),age=p.age||25,nord=FR_NORD.includes(p.na);
 const sk=pk(SKIN[race]),w=54+r()*7,jaw=0.8+r()*0.12,chin=0.3+r()*0.12,chinY=174+r()*8,eyeS=21+r()*3.5,eyeH=race==='asian'?0.5+r()*0.12:0.68+r()*0.2,
 eyeC=race==='white'?(nord?pk(['blue','blue','lblue','grey','green','hazel','brown']):pk(['brown','brown','hazel','green','blue','dark'])):race==='brown'?pk(['brown','dark','hazel']):pk(['dark','brown','dark']),
 noseW=race==='black'?11+r()*4:race==='asian'?9+r()*3:7.5+r()*3.5,noseL=24+r()*8,mouthW=race==='black'?17+r()*5:14+r()*5,lipT=race==='black'?1.5:1,
 browT=2.5+r()*3,browA=-2+r()*6;
 let hc;if(race==='white'){const x=r();hc=nord?(x<0.28?'#d4ad66':x<0.55?'#9c7443':x<0.95?'#5a3a1e':'#a4512a'):(x<0.08?'#9c7443':x<0.5?'#3b2412':'#1b120c')}else hc=race==='asian'||race==='black'?'#120d0a':(r()<0.8?'#1b120c':'#3b2412');
 const grey=age>=34&&r()<0.45;if(grey)hc=r()<0.5?'#8f8f8f':'#b5b2ad';
 let hs;const HS_STD=['short','short','side','side','quiff','buzz','fade','crop','long','messy','curly'],HS_BLK=['buzz','fade','fade','afro','curly','twists','crop','buzz'];
 hs=race==='black'?pk(HS_BLK):pk(HS_STD);const rec=age>=30&&r()<0.25+(age-30)*0.03;if(age>=31&&r()<0.12)hs='bald';
 let fh='none';const x=r();if(x>0.42)fh=pk(['stubble','stubble','stubble','beard','beard','goatee','moustache','short']);
 return{race,sk,w,jaw,chin,chinY,eyeS,eyeH,eyeC,noseW,noseL,mouthW,lipT,browT,browA,hc,hs,rec,fh,age,ear:8+r()*2,wr:age>=31?Math.min(1,(age-30)/8):0}}
function face2(p,cl){const d=faceDesc(p),u='f'+(hstr(p.id+'|'+cl)%1e8),cx=100,top=40,w=d.w,jw=w*d.jaw,cw=w*d.chin,cy=d.chinY,[s0,s1,s2]=d.sk,hc=d.hc;
 const sh=(c,a)=>{const n=parseInt(c.slice(1),16),f=v=>Math.max(0,Math.min(255,Math.round(v*a)));return '#'+[(n>>16)&255,(n>>8)&255,n&255].map(f).map(v=>v.toString(16).padStart(2,'0')).join('')};
 const head=`M${cx},${top} C${cx+w*1.02},${top} ${cx+w},${top+52} ${cx+w},${top+70} C${cx+w},${top+96} ${cx+jw},${cy-18} ${cx+cw},${cy-4} Q${cx},${cy+4} ${cx-cw},${cy-4} C${cx-jw},${cy-18} ${cx-w},${top+96} ${cx-w},${top+70} C${cx-w},${top+52} ${cx-w*1.02},${top} ${cx},${top}Z`;
 const ey=108,es=d.eyeS,eh=5.2*d.eyeH,ec=EYEC[d.eyeC];
 const eye=sx=>{const x0=cx+sx*es;return `<ellipse cx="${x0}" cy="${ey-3}" rx="13" ry="8" fill="${s2}" opacity=".22"/><path d="M${x0-9},${ey} Q${x0},${ey-eh*2} ${x0+9},${ey} Q${x0},${ey+eh*1.2} ${x0-9},${ey}Z" fill="#ede8e1"/><clipPath id="${u}e${sx>0?1:0}"><path d="M${x0-9},${ey} Q${x0},${ey-eh*2} ${x0+9},${ey} Q${x0},${ey+eh*1.2} ${x0-9},${ey}Z"/></clipPath><g clip-path="url(#${u}e${sx>0?1:0})"><circle cx="${x0}" cy="${ey}" r="4.6" fill="${ec}"/><circle cx="${x0}" cy="${ey}" r="4.6" fill="none" stroke="#1a120c" stroke-opacity=".45" stroke-width="1"/><circle cx="${x0}" cy="${ey}" r="2" fill="#0d0907"/><circle cx="${x0+1.8}" cy="${ey-1.8}" r="1.2" fill="#fff" opacity=".9"/><path d="M${x0-11},${ey-eh*1.1} Q${x0},${ey-eh*2.4} ${x0+11},${ey-eh*1.1}" stroke="${s2}" stroke-width="5" fill="none" opacity=".35"/></g><path d="M${x0-9.5},${ey+.3} Q${x0},${ey-eh*2.05} ${x0+9.5},${ey+.3}" stroke="#1d130d" stroke-width="1.7" fill="none" stroke-linecap="round"/><path d="M${x0-8},${ey+eh*1.05} Q${x0},${ey+eh*1.55} ${x0+8},${ey+eh*1.05}" stroke="${s2}" stroke-width="1" fill="none" opacity=".7"/>`};
 const by=ey-12-d.eyeH*2,bt=d.browT,ba=d.browA,bc=d.hc==='#b5b2ad'||d.hc==='#8f8f8f'?'#6f6a66':sh(hc,d.race==='white'&&hc!=='#1b120c'?0.75:1);
 const brow=sx=>{const x0=cx+sx*es,i=x0-sx*11,o=x0+sx*12;return `<path d="M${i},${by+2} Q${x0},${by-4-ba} ${o},${by+1+ba*0.5} L${o},${by+1+ba*0.5+bt*0.6} Q${x0},${by-4-ba+bt} ${i},${by+2+bt}Z" fill="${bc}" opacity=".92"/>`};
 const nt=ey+4,nb=ey+4+d.noseL*0.85,nw=d.noseW;
 const nose=`<path d="M${cx+2},${nt-6} L${cx+2.5},${nb-8}" stroke="#fff" stroke-width="3" opacity=".12" stroke-linecap="round"/><path d="M${cx-3},${nt} C${cx-4},${nb-10} ${cx-nw*0.6},${nb-6} ${cx-nw*0.55},${nb}" stroke="${s2}" stroke-width="2.2" fill="none" opacity=".55" stroke-linecap="round"/><ellipse cx="${cx}" cy="${nb-2}" rx="${nw*0.42}" ry="4" fill="${s0}" opacity=".55"/><path d="M${cx-nw},${nb+1} Q${cx-nw*0.6},${nb+5} ${cx-nw*0.25},${nb+2.5} Q${cx},${nb+5} ${cx+nw*0.25},${nb+2.5} Q${cx+nw*0.6},${nb+5} ${cx+nw},${nb+1}" stroke="${s2}" stroke-width="1.6" fill="none" opacity=".8" stroke-linecap="round"/><ellipse cx="${cx-nw*0.38}" cy="${nb+2.5}" rx="2.4" ry="1.4" fill="#2a1810" opacity=".55"/><ellipse cx="${cx+nw*0.38}" cy="${nb+2.5}" rx="2.4" ry="1.4" fill="#2a1810" opacity=".55"/>`;
 const my=nb+13+(cy-150)*0.25,mw=d.mouthW,lt=d.lipT,lipc=d.race==='black'?sh(s2,0.85):sh(s1,0.88);
 const mouth=`<path d="M${cx-mw},${my} Q${cx-mw*0.5},${my-4*lt} ${cx},${my-2*lt} Q${cx+mw*0.5},${my-4*lt} ${cx+mw},${my} Q${cx},${my+1} ${cx-mw},${my}Z" fill="${lipc}"/><path d="M${cx-mw},${my} Q${cx},${my+8*lt} ${cx+mw},${my} Q${cx},${my+1.5} ${cx-mw},${my}Z" fill="${sh(lipc,1.08)}"/><path d="M${cx-mw-1},${my} Q${cx},${my+1.6} ${cx+mw+1},${my}" stroke="#3a1f15" stroke-width="1.4" fill="none" stroke-linecap="round" opacity=".8"/><path d="M${cx-mw*0.45},${my+5.5*lt} Q${cx},${my+7*lt} ${cx+mw*0.45},${my+5.5*lt}" stroke="#fff" stroke-width="1.2" fill="none" opacity=".18"/>`;
 // Falten
 const wr=d.wr?`<g stroke="${s2}" fill="none" opacity="${0.25+d.wr*0.35}" stroke-linecap="round"><path d="M${cx-nw-3},${nb+2} Q${cx-mw-6},${my+2} ${cx-mw-4},${my+10}" stroke-width="1.6"/><path d="M${cx+nw+3},${nb+2} Q${cx+mw+6},${my+2} ${cx+mw+4},${my+10}" stroke-width="1.6"/>${d.wr>0.5?`<path d="M${cx-18},${top+30} Q${cx},${top+27} ${cx+18},${top+30}" stroke-width="1.1"/><path d="M${cx-14},${top+36} Q${cx},${top+33} ${cx+14},${top+36}" stroke-width="1"/>`:''}</g>`:'';
 // Bart
 const jaw=`M${cx-w+2},${top+82} C${cx-w+2},${top+100} ${cx-jw},${cy-18} ${cx-cw},${cy-4} Q${cx},${cy+4} ${cx+cw},${cy-4} C${cx+jw},${cy-18} ${cx+w-2},${top+100} ${cx+w-2},${top+82}`;
 const fhc=sh(hc,d.race==='white'&&(hc==='#d4ad66'||hc==='#9c7443')?0.8:1);let beard='';
 const must=(o)=>`<path d="M${cx-mw-3},${my+1} Q${cx-mw*0.6},${my-9} ${cx},${my-7} Q${cx+mw*0.6},${my-9} ${cx+mw+3},${my+1} Q${cx+mw*0.4},${my-4} ${cx},${my-4} Q${cx-mw*0.4},${my-4} ${cx-mw-3},${my+1}Z" fill="${fhc}" opacity="${o}"/>`;
 if(d.fh==='stubble')beard=`<path d="${jaw} L${cx+w-6},${top+84} C${cx+jw-6},${my-4} ${cx+mw+4},${my-12} ${cx},${my-9} C${cx-mw-4},${my-12} ${cx-jw+6},${my-4} ${cx-w+6},${top+84}Z" fill="${fhc}" opacity=".26" filter="url(#${u}n)"/>`;
 else if(d.fh==='beard'||d.fh==='short')beard=`<path d="${jaw} L${cx+w-5},${top+80} C${cx+jw-4},${my-6} ${cx+mw+5},${my-11} ${cx},${my-8} C${cx-mw-5},${my-11} ${cx-jw+4},${my-6} ${cx-w+5},${top+80}Z" fill="${fhc}" opacity="${d.fh==='beard'?0.85:0.55}" filter="url(#${u}n2)"/><path d="M${cx-mw+1},${my+3} Q${cx},${my+9} ${cx+mw-1},${my+3} Q${cx},${my+5} ${cx-mw+1},${my+3}Z" fill="${s1}" opacity=".9"/>${must(d.fh==='beard'?0.95:0.65)}`;
 else if(d.fh==='goatee')beard=`<path d="M${cx-mw*0.75},${my+4} Q${cx},${my+9} ${cx+mw*0.75},${my+4} Q${cx+cw},${cy-10} ${cx+cw*0.6},${cy-2} Q${cx},${cy+3} ${cx-cw*0.6},${cy-2} Q${cx-cw},${cy-10} ${cx-mw*0.75},${my+4}Z" fill="${fhc}" opacity=".88"/>${must(0.85)}`;
 else if(d.fh==='moustache')beard=must(0.9);
 // Haare
 const hl=d.rec?top+30:top+22,HS=d.hs;let hb='',hf='';
 const cap=(y,ext)=>`M${cx-w-1},${top+70+ext} C${cx-w-3},${top+40} ${cx-w*0.8},${top-6} ${cx},${top-7} C${cx+w*0.8},${top-6} ${cx+w+3},${top+40} ${cx+w+1},${top+70+ext} L${cx+w-3},${top+66} C${cx+w-6},${y+10} ${cx+w*0.6},${y} ${cx+18},${y} Q${cx},${y+3} ${cx-18},${y} C${cx-w*0.6},${y} ${cx-w+6},${y+10} ${cx-w+3},${top+66}Z`;
 if(HS==='buzz')hf=`<path d="${cap(hl+2,-6)}" fill="${hc}" opacity=".55" filter="url(#${u}n)"/>`;
 else if(HS==='fade')hf=`<path d="${cap(hl+1,-8)}" fill="${hc}" opacity=".45"/><path d="M${cx-w*0.9},${top+34} C${cx-w*0.9},${top-10} ${cx+w*0.9},${top-10} ${cx+w*0.9},${top+34} L${cx+w*0.6},${hl+2} Q${cx},${hl+5} ${cx-w*0.6},${hl+2}Z" fill="${hc}"/>`;
 else if(HS==='crop')hf=`<path d="${cap(hl,0)}" fill="${hc}"/><path d="M${cx-w*0.7},${hl+2} L${cx-w*0.45},${hl+8} L${cx-w*0.2},${hl+3} L${cx},${hl+8} L${cx+w*0.25},${hl+3} L${cx+w*0.5},${hl+8} L${cx+w*0.72},${hl+2}Z" fill="${hc}"/>`;
 else if(HS==='short')hf=`<path d="${cap(hl,0)}" fill="${hc}"/>`;
 else if(HS==='side')hf=`<path d="${cap(hl,2)}" fill="${hc}"/><path d="M${cx-w*0.95},${top+30} C${cx-w*0.9},${top-18} ${cx+w*0.6},${top-20} ${cx+w*1.02},${top+34} C${cx+w*0.5},${top+6} ${cx-w*0.1},${top+2} ${cx-w*0.95},${top+30}Z" fill="${hc}"/><path d="M${cx-w*0.42},${top-4} Q${cx-w*0.5},${top+10} ${cx-w*0.62},${hl-2}" stroke="${sh(hc,0.55)}" stroke-width="1.5" fill="none" opacity=".7"/>`;
 else if(HS==='quiff')hf=`<path d="${cap(hl,0)}" fill="${hc}"/><path d="M${cx-w*0.75},${top+12} C${cx-w*0.7},${top-26} ${cx+w*0.75},${top-30} ${cx+w*0.8},${top+12} Q${cx},${top} ${cx-w*0.75},${top+12}Z" fill="${hc}"/>`;
 else if(HS==='messy')hf=`<path d="${cap(hl-2,4)}" fill="${hc}"/>${[-0.62,-0.3,0.02,0.34,0.64].map((k,i)=>`<path d="M${cx+k*w-10},${hl-1} Q${cx+k*w-2},${hl+4} ${cx+k*w+(i%2?3:-3)},${hl+11+(i%2)*2} Q${cx+k*w+4},${hl+3} ${cx+k*w+10},${hl-1}Z" fill="${hc}"/>`).join('')}`;
 else if(HS==='long'){hb=`<path d="M${cx-w-6},${top+30} C${cx-w-10},${top+90} ${cx-w-4},${cy-16} ${cx-w+12},${cy-6} L${cx+w-12},${cy-6} C${cx+w+4},${cy-16} ${cx+w+10},${top+90} ${cx+w+6},${top+30}Z" fill="${sh(hc,0.85)}"/>`;hf=`<path d="${cap(hl,26)}" fill="${hc}"/><path d="M${cx-w*0.9},${top+40} C${cx-w*0.6},${top+6} ${cx-w*0.1},${hl+4} ${cx+w*0.2},${hl+8} C${cx+w*0.6},${hl} ${cx+w*0.9},${top+20} ${cx+w*0.95},${top+42} C${cx+w*0.9},${top-14} ${cx-w*0.9},${top-14} ${cx-w*0.9},${top+40}Z" fill="${hc}"/>`}
 else if(HS==='curly'){hf=`<path d="${cap(hl,-2)}" fill="${hc}"/>`+Array.from({length:14},(_,i)=>{const a=Math.PI*(0.08+0.84*i/13),rr=w*0.98;return `<circle cx="${cx-Math.cos(a)*rr}" cy="${top+40-Math.sin(a)*(w*0.95)}" r="${9+(i%3)*1.5}" fill="${hc}"/>`}).join('')}
 else if(HS==='afro'){hb=`<ellipse cx="${cx}" cy="${top+28}" rx="${w*1.32}" ry="${w*1.0}" fill="${hc}"/>`;hf=`<path d="${cap(hl-4,-6)}" fill="${hc}"/>`}
 else if(HS==='twists'){hf=`<path d="${cap(hl,-4)}" fill="${hc}"/>`+Array.from({length:11},(_,i)=>{const xx=cx-w*0.85+i*w*0.17;return `<path d="M${xx},${top+(Math.abs(xx-cx)>w*0.6?24:2)} l2,-14 l3,14Z" fill="${hc}"/><circle cx="${xx+2}" cy="${top-10+(Math.abs(xx-cx)>w*0.6?22:0)}" r="4" fill="${hc}"/>`}).join('')}
 else if(HS==='bald'){hf=`<path d="M${cx-w-1},${top+74} C${cx-w-3},${top+50} ${cx-w},${top+38} ${cx-w+4},${top+34} L${cx-w+10},${top+64}Z M${cx+w+1},${top+74} C${cx+w+3},${top+50} ${cx+w},${top+38} ${cx+w-4},${top+34} L${cx+w-10},${top+64}Z" fill="${hc}" opacity=".7"/><ellipse cx="${cx-w*0.3}" cy="${top+12}" rx="${w*0.4}" ry="10" fill="#fff" opacity=".18"/>`}
 // Ohren
 const ear=sx=>{const x0=cx+sx*(w-1);return `<ellipse cx="${x0+sx*4}" cy="${ey+6}" rx="${d.ear*0.75}" ry="${d.ear*1.55}" fill="${s1}"/><path d="M${x0+sx*3},${ey-4} Q${x0+sx*9},${ey+6} ${x0+sx*3},${ey+16}" stroke="${s2}" stroke-width="2" fill="none" opacity=".6"/>`};
 const c2=sh(cl,0.7),c3=sh(cl,1.25);
 const body=`<path d="M0,240 L0,226 C8,204 40,194 72,188 L${cx-18},${cy+8} L${cx+18},${cy+8} L128,188 C160,194 192,204 200,226 L200,240Z" fill="url(#${u}j)"/><path d="M${cx-24},189 L${cx},214 L${cx+24},189" stroke="#fff" stroke-width="5" fill="none" opacity=".9" stroke-linejoin="round"/><path d="M${cx-19},188 L${cx},208 L${cx+19},188Z" fill="${s1}"/>`;
 const neck=`<path d="M${cx-24},${cy-26} L${cx-25},${cy+20} Q${cx},${cy+36} ${cx+25},${cy+20} L${cx+24},${cy-26}Z" fill="${s1}"/><path d="M${cx-25},${cy+2} Q${cx},${cy+16} ${cx+25},${cy+2} L${cx+25},${cy-12} L${cx-25},${cy-12}Z" fill="${s2}" opacity=".55"/>`;
 return `<svg viewBox="14 4 172 206" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg"><defs><radialGradient id="${u}s" cx="42%" cy="40%" r="70%"><stop offset="0" stop-color="${sh(s0,1.04)}"/><stop offset=".55" stop-color="${s0}"/><stop offset="1" stop-color="${s1}"/></radialGradient><linearGradient id="${u}j" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c3}"/><stop offset="1" stop-color="${c2}"/></linearGradient><linearGradient id="${u}l" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#fff" stop-opacity=".08"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient><filter id="${u}n2"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -0.9 1.35" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter><filter id="${u}n"><feTurbulence type="fractalNoise" baseFrequency="1.4" numOctaves="1" result="t"/><feColorMatrix in="t" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.6 1.25" result="m"/><feComposite in="SourceGraphic" in2="m" operator="in"/></filter><clipPath id="${u}h"><path d="${head}"/></clipPath></defs>
 ${body}${neck}${hb}${ear(-1)}${ear(1)}<path d="${head}" fill="url(#${u}s)"/><g clip-path="url(#${u}h)"><path d="M${cx-w},${top+96} Q${cx},${cy+20} ${cx+w},${top+96} L${cx+w},${cy+10} L${cx-w},${cy+10}Z" fill="${s1}" opacity=".35"/><ellipse cx="${cx}" cy="${top+22}" rx="${w*0.55}" ry="16" fill="#fff" opacity=".10"/><path d="M${cx-w},${ey+8} Q${cx-w*0.62},${ey+30} ${cx-w*0.5},${cy-14} L${cx-w},${cy}Z" fill="${s2}" opacity=".22"/><path d="M${cx+w},${ey+8} Q${cx+w*0.62},${ey+30} ${cx+w*0.5},${cy-14} L${cx+w},${cy}Z" fill="${s2}" opacity=".3"/><ellipse cx="${cx-es-4}" cy="${ey+22}" rx="13" ry="8" fill="#d77" opacity=".07"/><ellipse cx="${cx+es+4}" cy="${ey+22}" rx="13" ry="8" fill="#d77" opacity=".07"/>${beard}<rect x="0" y="0" width="200" height="240" fill="url(#${u}l)"/></g>${wr}${eye(-1)}${eye(1)}${brow(-1)}${brow(1)}${nose}${mouth}${d.fh!=='none'&&d.fh!=='stubble'&&d.fh!=='goatee'?'':''}${hf}</svg>`}
function faceSvg(p,cls){if(!p)return '';const cl=p.club>=0&&S.C[p.club]?S.C[p.club].c:'#5a6577',k=p.id+'|'+cl+'|'+p.age;let h=FCACHE.get(k);
 if(h==null){try{h=face2(p,cl)}catch(e){h=''}if(FCACHE.size>1500)FCACHE.clear();FCACHE.set(k,h)}
 return h?`<span class="${cls||'face'}">${h}</span>`:''}
function prow(p,start,club){const tags=['',p.inj?`<em class=t-r>Verletzt · ${p.inj}</em>`:'',p.sus?`<em class=t-r>Gesperrt · ${p.sus}</em>`:'',p.lst?'<em class=t-w>Transferliste</em>':'',p.ln!=null?'<em class=t-w>Leihe</em>':'',(S.sl||[]).includes(p.id)?'<em class=t-g>👁 Beobachtet</em>':'',start?'<em class=t-g>Startelf</em>':''].join('');
 return `<button class=prow data-act=pl data-id=${p.id}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span>${faceSvg(p,'fc')}<span class=pm><b>${esc(p.n)}</b><span class=prst>${potShow(p)}</span><small>${club!=null?esc(club)+' · ':''}${esc(p.na||'')} · ${p.age} J.${altS(p)?' · auch '+altS(p):''} · ${fm(val(p))}${club==null?' · bis '+(S.season+p.con):''}</small>${tags?'<span class=tags>'+tags+'</span>':''}</span><span class=fb><i style="width:${p.fit}%;background:${p.fit<60?'var(--ac)':p.fit<80?'var(--wa)':'var(--ok)'}"></i></span><span class="ov${kn(p)<100?' est':''}">${ovS(p)}</span></button>`}

const CHR={lead:'Führungsfigur',pro:'Profi',team:'Teamplayer',calm:'Ruhiger Typ',diva:'Diva',hot:'Hitzkopf'};
const CHRD={lead:'Übernimmt Verantwortung, reagiert gut auf Kritik.',pro:'Konzentriert sich auf den Job, kaum Launen.',team:'Wichtig für die Stimmung, freut sich über Lob.',calm:'Lässt sich kaum aus der Ruhe bringen.',diva:'Braucht Lob und Spielzeit, verträgt keine Kritik.',hot:'Gerät schnell mit anderen aneinander.'};
const GOAL={stamm:'Stammplatz',entw:'Spielpraxis und Entwicklung',titel:'Titel gewinnen',geld:'Mehr Gehalt',wechsel:'Wechsel zu einem größeren Verein'};
const relK=(a,b)=>a<b?a+'-'+b:b+'-'+a;
function ensureDyn(){if(!S)return;let FL=null;const sq=squad(S.uc),ids=new Set(sq.map(p=>p.id));S.rel=S.rel||{};S.cmp=S.cmp||{};
 const best=sq.map(p=>p.ovr).sort((a,b)=>b-a),top=best[2]||0;
 for(const p of sq){if(p.join==null)p.join=S.season-(p.age>19?ri(0,Math.min(6,p.age-19)):0);
  if(!p.chr){const w=[['pro',30],['team',24],['calm',18],['lead',p.age>=27?18:6],['diva',p.ovr>=top-2?14:6],['hot',7]];let r=R()*w.reduce((s,x)=>s+x[1],0);p.chr=w.find(x=>(r-=x[1])<0)[0]}
  if(!p.goal)p.goal=p.age<=21?'entw':p.ovr>=top&&S.C[S.uc].rep<80&&R()<0.5?'wechsel':p.age>=30&&R()<0.5?'titel':R()<0.2?'geld':'stamm'}
 for(const k in S.rel){if(k[0]==='n'||k[0]==='_')continue;const[a,b]=k.split('-').map(Number);if(!ids.has(a)||!ids.has(b)){const gone=!ids.has(a)?a:b,stay=gone===a?b:a;if(S.rel[k]>0&&ids.has(stay)&&S.P[stay]&&!S.rel._init){S.P[stay].mor=cl(S.P[stay].mor-8,0,100);(FL||(FL=[])).push(S.P[stay].n+(S.P[gone]&&S.P[gone].n?' (vermisst '+S.P[gone].n+')':''))}delete S.rel[k]}}
 if(FL&&FL.length)msg(FL.length>1?'Freunde verloren':'Freund verloren',FL.length>1?`Diese Spieler sind traurig, weil ein Freund den Verein verlassen hat (Moral −8): ${[...new Set(FL)].join(', ')}.`:`${FL[0]} ist traurig, weil ein Freund den Verein verlassen hat (Moral −8).`);
 const fresh=sq.filter(p=>!S.rel['n'+p.id]);
 for(const p of fresh){S.rel['n'+p.id]=1;for(const q of sq){if(q.id===p.id||S.rel[relK(p.id,q.id)]!=null)continue;
  const nf=x=>rels(x).filter(r=>r[1]>0).length;
  if(p.na&&p.na===q.na&&nf(p.id)<2&&nf(q.id)<3&&R()<(p.chr==='hot'||q.chr==='hot'?0.06:0.12))S.rel[relK(p.id,q.id)]=1;
  else if(p.pos===q.pos&&Math.abs(p.ovr-q.ovr)<=4&&(['diva','hot'].includes(p.chr)||['diva','hot'].includes(q.chr))&&R()<0.3)S.rel[relK(p.id,q.id)]=-1;
  else if(nf(p.id)<2&&R()<0.015)S.rel[relK(p.id,q.id)]=1}}
 for(const k of Object.keys(S.rel))if(k[0]==='n'&&!ids.has(+k.slice(1)))delete S.rel[k];
 delete S.rel._init;S.chem=chemCalc().v}
function rels(id){const o=[];for(const k in S.rel){if(k[0]==='n'||k[0]==='_')continue;const[a,b]=k.split('-').map(Number);if(a===id||b===id)o.push([a===id?b:a,S.rel[k]])}return o}
function hierOf(){const sq=squad(S.uc),sc=p=>p.ovr+Math.min(6,S.season-(p.join??S.season))*1.5+Math.max(0,p.age-24)*0.8+(p.chr==='lead'?6:0)-(p.chr==='diva'?4:0);
 const o=sq.slice().sort((a,b)=>sc(b)-sc(a)),H={};o.forEach((p,i)=>{H[p.id]=i<3&&p.chr!=='diva'&&p.age>=23?'Führungsspieler':(p.join===S.season&&i>=3)?'Neuzugang':i<11?'Etabliert':'Mitläufer'});return H}
function chemCalc(){const sq=squad(S.uc);if(!sq.length)return{v:60,f:[]};const c=S.C[S.uc],xi=new Set((c.line||[]).slice(0,11).filter(x=>x!=null)),core=sq.slice().sort((a,b)=>b.ovr-a.ovr).slice(0,18),f=[];
 const am=core.reduce((s,p)=>s+p.mor,0)/core.length;let v=am*0.9+8;f.push(['Stimmung im Kader',Math.round(am*0.9+8-60)]);if(S.campS===S.season&&S.campB){v+=S.campB;f.push(['Trainingslager',S.campB])}if(S.tb&&S.ev<=S.tb.e){v+=S.tb.v;f.push(['Teambuilding',S.tb.v])}{let lb=0;xi.forEach(id=>{const p=S.P[id];if(p&&p.club===S.uc){const q=lngFit(p,S.uc);lb+=q===0?2:q===1?0.7:0}});lb=Math.min(8,Math.round(lb));if(lb){v-=lb;f.push(['Sprachbarrieren in der Startelf',-lb])}}
 let cf=0,fr=0;for(const k in S.rel){if(k[0]==='n'||k[0]==='_')continue;const[a,b]=k.split('-').map(Number);if(xi.has(a)&&xi.has(b)){if(S.rel[k]<0)cf++;else fr++}}
 if(cf){v-=cf*6;f.push(['Streit zwischen Spielern der Startelf',-cf*6])}if(fr){const b=Math.min(8,fr*2);v+=b;f.push(['Freundschaften in der Startelf',b])}
 const H=hierOf(),L=sq.filter(p=>H[p.id]==='Führungsspieler').length,lv=L===0?-8:L<=3?4:-3;v+=lv;f.push([L===0?'Keine Führungsspieler':'Klare Hierarchie',lv]);
 {const k=c.kap&&S.P[c.kap]&&S.P[c.kap].club===S.uc?S.P[c.kap]:null,kv=!k?-2:k.chr==='lead'?4:k.chr==='pro'||k.chr==='team'?2:k.chr==='diva'||k.chr==='hot'?-2:1;v+=kv;f.push([k?'Kapitän '+k.n:'Kein Kapitän bestimmt',kv])}
 const dv=sq.filter(p=>p.chr==='diva').length;if(dv>2){v-=(dv-2)*4;f.push(['Zu viele Diven',-(dv-2)*4])}
 const un=sq.filter(p=>p.mor<35).length;if(un){v-=un*2;f.push([un+' unzufriedene Spieler',-un*2])}
 const br=S.brk&&S.brk.s===S.season?S.brk.n:0;if(br){v-=br*5;f.push(['Gebrochene Versprechen',-br*5])}
 return{v:Math.round(cl(v,0,100)),f}}
function dynStep(uf){ensureDyn();const c=S.C[S.uc],sq=squad(S.uc),xi=new Set((c.line||[]).slice(0,11).filter(x=>x!=null)),ranks=sq.map(p=>p.ovr).sort((a,b)=>b-a),cut=ranks[13]||0,pos=c.t.p?posOf(S.uc):0,n=lgOf(S.uc).clubs.length;
 for(const p of sq){const st=xi.has(p.id);let d=0;
  if(uf)p.sx=(p.sx||[]).concat(st?1:0).slice(-6);
  if(p.vtw&&S.ev-p.vtw>10){p.vtw=null;if(p.con<=1){p.mor=cl(p.mor-8,0,100);p.tkm=[-8,S.ev];msg('Spieler enttäuscht',`${p.n} hat noch immer kein Vertragsangebot bekommen, obwohl du es ihm in Aussicht gestellt hast. Er ist enttäuscht.`)}}
  if(uf&&p.prom){p.prom.m++;if(st)p.prom.s++}
  if(p.goal==='stamm'){if(uf)d+=st?0.6:(p.ovr>=cut?-0.9:-0.2)}
  else if(p.goal==='entw'){if(uf)d+=st||p.st.a>0?0.5:-0.4}
  else if(p.goal==='titel'){if(pos)d+=pos<=2?0.6:pos>n/2?-0.5:0}
  else if(p.goal==='wechsel')d+=p.lst?1:-0.25;
  else if(p.goal==='geld')d+=p.wage<wageFor(p)*0.9?-0.4:0.3;
  if(p.chr==='diva'&&uf&&!st)d-=0.4;if(p.chr==='calm')d*=0.5;
  for(const[o,r]of rels(p.id))if(r>0&&S.P[o]&&S.P[o].mor<30)d-=0.3;
  p.mor=cl(p.mor+d+(66-p.mor)*0.05+(p.mor>80?(80-p.mor)*0.15:0),0,100);
  if(p.mor<35&&S.cmp[p.id]!==S.season){S.cmp[p.id]=S.season;const why={stamm:'Er will endlich regelmäßig von Beginn an spielen.',entw:'Er braucht mehr Spielpraxis, um sich zu entwickeln.',titel:'Er ist mit dem Abschneiden der Mannschaft unzufrieden.',geld:'Er fühlt sich unterbezahlt.',wechsel:'Er träumt von einem Wechsel zu einem größeren Verein.'}[p.goal];msg('Spieler unzufrieden',`${p.n} ist unzufrieden. ${why} Ein Gespräch könnte helfen (Kader → Spieler antippen).`)}
  if(p.prom&&S.ev>=p.prom.until){const ok=p.prom.m===0||p.prom.s/p.prom.m>=0.6;if(ok){p.mor=cl(p.mor+10,0,100);msg('Versprechen gehalten',`${p.n} hat wie versprochen regelmäßig gespielt und vertraut dir.`)}else{p.mor=cl(p.mor-25,0,100);S.brk={s:S.season,n:((S.brk&&S.brk.s===S.season)?S.brk.n:0)+1};sq.forEach(q=>{if(q.id!==p.id)q.mor=cl(q.mor-3,0,100)});msg('Versprechen gebrochen',`Du hast ${p.n} einen Stammplatz versprochen, ihn aber nur ${p.prom.s} von ${p.prom.m} Spielen von Beginn an eingesetzt. Er ist sauer, und die Mannschaft hat es mitbekommen.`)}p.prom=null}}
 for(const k in S.rel){if(k[0]==='n'||k[0]==='_'||S.rel[k]>=0)continue;if(R()<0.012){const[a,b]=k.split('-').map(Number),A=S.P[a],B=S.P[b];if(!A||!B)continue;A.mor=cl(A.mor-5,0,100);B.mor=cl(B.mor-5,0,100);msg('Streit im Training',`${A.n} und ${B.n} sind im Training heftig aneinandergeraten. Die Stimmung leidet. Am besten stellst du nicht beide gemeinsam auf.`)}}
 if(R()<0.01){const c2=sq.filter(p=>p.chr!=='hot');if(c2.length>1){const a=pick(c2),b=pick(c2);if(a.id!==b.id&&S.rel[relK(a.id,b.id)]==null){S.rel[relK(a.id,b.id)]=1;msg('Neue Freundschaft',`${a.n} und ${b.n} verstehen sich inzwischen richtig gut, auch abseits des Platzes.`)}}}
 S.chem=chemCalc().v}
function pickStars(){return;for(const id in S.P){const p=S.P[id];if(p.club<0||p.age>23||p.pot-p.ovr<6)continue;const u=p.club===S.uc;if(R()<(u?0.2:0.012))p.ss=S.season}
 const mine=squad(S.uc).filter(p=>p.ss===S.season);if(mine.length)msg('Shooting Star',`${mine.map(p=>p.n).join(' und ')} ${mine.length>1?'sind':'ist'} diese Saison ${mine.length>1?'Shooting Stars':'ein Shooting Star'}! ${mine.length>1?'Sie':'Er'} wird sich in den nächsten Monaten besonders schnell entwickeln, vor allem mit Spielpraxis.`)}
// ---------- Spielergespräche (FM-Stil) ----------
const TKN=x=>x[Math.floor(R()*x.length)];
function tkCtx(p){const c=S.C[S.uc],sq=squad(S.uc),ranks=sq.map(q=>q.ovr).sort((a,b)=>b-a),cut=ranks[13]||0,sx=p.sx||[],starts=sx.reduce((a,b)=>a+b,0),share=sx.length?starts/sx.length:null,lr=p.lr&&S.ev-p.lr[1]<=3?p.lr[0]:null,exp=p.ovr>=(ranks[10]||0)-1?'stamm':p.ovr>=cut?'rot':'erg',
 H=hierOf(),fe=rels(p.id).filter(([o,r])=>r<0&&S.P[o]&&S.P[o].club===S.uc).map(([o])=>S.P[o]);
 return{c,sq,cut,share,starts,n:sx.length,lr,exp,role:H[p.id],fe,inj:!!p.inj,con:p.con}}
function tkWorry(p){const X=tkCtx(p),w=[];
 if(X.n>=3){if(X.exp==='stamm'&&X.share<0.5)w.push(['t-r','Unzufrieden mit seiner Einsatzzeit',`Nur ${X.starts} von ${X.n} Spielen von Beginn an – er sieht sich als Stammspieler.`]);else if(X.exp!=='erg'&&X.share<0.25&&(p.goal==='stamm'||p.goal==='entw'))w.push(['t-r','Will mehr spielen',`Sein Ziel: ${GOAL[p.goal]}.`]);else if(X.share>=0.7)w.push(['t-g','Zufrieden mit seiner Rolle',`${X.starts} von ${X.n} Spielen in der Startelf.`])}
 if(p.form>=1)w.push(['t-g','Ist gut in Form','Er hat zuletzt stark gespielt.']);else if(p.form<=-1)w.push(['t-r','Steckt in einem Formtief','Seine letzten Leistungen waren schwach.']);
 if(p.goal==='titel'&&X.c.t.p){const ps=posOf(S.uc),nn=lgOf(S.uc).clubs.length;if(ps<=2)w.push(['t-g','Freut sich über den Tabellenplatz','Er will Titel gewinnen – es läuft.']);else if(ps>nn/2)w.push(['t-r','Unzufrieden mit dem Saisonverlauf','Er will Titel gewinnen, nicht gegen den Abstieg spielen.'])}
 if(p.goal==='geld'&&p.wage<wageFor(p)*0.9)w.push(['t-r','Fühlt sich unterbezahlt',`Er glaubt, ${fm(wageFor(p))} pro Jahr wert zu sein.`]);
 if(p.goal==='wechsel')w.push([p.lst?'t-g':'t-w',p.lst?'Freut sich, auf der Transferliste zu stehen':'Träumt von einem größeren Verein','']);
 if(p.con<=1&&p.ln==null)w.push(['t-w','Vertrag läuft aus',`Sein Vertrag endet ${S.season+p.con}. Er wartet auf ein Signal vom Verein.`]);
 if(p.prom)w.push([p.prom.m&&p.prom.s/p.prom.m<0.6?'t-r':'t-w','Wartet auf versprochene Einsätze',`Bisher ${p.prom.s} von ${p.prom.m} Spielen von Beginn an (mind. 60 % versprochen).`]);
 X.fe.forEach(o=>w.push(['t-r','Streit mit '+o.n,'Die beiden kommen gerade nicht miteinander klar.']));
 if(p.tkm&&S.ev-p.tkm[1]<=6)w.push([p.tkm[0]>0?'t-g':'t-r',p.tkm[0]>0?'Positives Gespräch mit dir':'Verärgert über euer letztes Gespräch','']);
 if(p.inj)w.push(['t-w','Verletzt',`${esc(p.injn||'Verletzung')} – er fällt noch ${p.inj} Spiele aus.`]);
 return w}
// Themen: [key,titel,beschreibung,verfügbar(p,X)]
const TKT=[
 ['lob','Leistung loben','Für das letzte Spiel oder die Form',(p,X)=>true],
 ['krit','Leistung kritisieren','Mehr Einsatz einfordern',(p,X)=>true],
 ['rolle','Über seine Rolle sprechen','Einsatzzeit, Stammplatz, Perspektive',(p,X)=>true],
 ['mut','Aufmuntern','Bei Formtief, Verletzung oder schlechter Laune',(p,X)=>p.mor<60||p.form<-0.4||X.inj],
 ['zuk','Über seine Zukunft sprechen','Vertrag, Wechselwunsch',(p,X)=>p.ln==null],
 ['streit','Den Streit ansprechen','Streit mit einem Mitspieler schlichten',(p,X)=>X.fe.length>0],
 ['ziel','Nach seinen Zielen fragen','Was ist ihm wichtig?',(p,X)=>true]];
// Sprüche je Thema: [text, ton]  ton: w=warm, r=ruhig, f=fordernd, h=hart
function tkLines(p,k,X){const L=X.lr!=null;const m={
 lob:L?[['Starke Leistung am Wochenende – genau so will ich dich sehen.','r'],['Du warst einer der Besten auf dem Platz. Weiter so!','w'],['Gutes Spiel. Aber ich weiß, dass da noch mehr in dir steckt.','f']]
      :[['Ich bin sehr zufrieden mit deiner Entwicklung.','r'],['Du bist gerade richtig wichtig für uns!','w'],['Du bist auf einem guten Weg – bleib dran.','f']],
 krit:L?[['Das war zu wenig am Wochenende. Ich erwarte mehr von dir.','f'],['So eine Leistung akzeptiere ich nicht. Das war schwach.','h'],['Kopf hoch – aber im nächsten Spiel musst du dich steigern.','r']]
      :[['Deine Leistungen reichen mir im Moment nicht.','f'],['Ich sehe im Training zu wenig Einsatz. Das muss besser werden.','h'],['Ich glaube, du kannst mehr. Zeig es mir.','r']],
 rolle:[['Du bist für mich ein fester Bestandteil der Startelf.','w'],['Wenn du dich im Training aufdrängst, kommt deine Chance.','r'],['Ich verspreche dir: Du wirst in den nächsten Wochen regelmäßig spielen.','p'],['Ehrlich gesagt sind im Moment andere vor dir.','h']],
 mut:[['Ich weiß, dass gerade nicht alles läuft. Ich glaube an dich.','w'],['Jeder hat mal eine schwache Phase. Das geht vorbei.','r'],['Lass den Kopf nicht hängen – die Mannschaft braucht dich.','f']],
 zuk:[['Wir wollen langfristig mit dir arbeiten.','w'],['Wir sprechen bald über einen neuen Vertrag.','v'],['Wenn ein gutes Angebot kommt, legen wir dir keine Steine in den Weg.','g'],['Konzentrier dich erstmal auf den Fußball.','r']],
 streit:[['Ich will keinen Streit in meiner Mannschaft. Klärt das!','h'],['Setzt euch zusammen und redet in Ruhe darüber.','r'],['Ich stehe hinter dir in dieser Sache.','w']],
 ziel:[['Was ist dir gerade am wichtigsten?','r']]};return m[k]||[]}
function tkEval(p,k,li,X){const[tx,ton]=tkLines(p,k,X)[li],ch=p.chr;let s=0,rx='',fx=0,extra=null;
 const perf=X.lr!=null?X.lr:6.6+p.form*0.5,good=perf>=7.2,bad=perf<6.4,mid=!good&&!bad;
 if(k==='lob'){if(good)s=ton==='w'?6:ton==='r'?4.5:(ch==='lead'||ch==='pro'?5:ch==='diva'?-3:2);else if(mid)s=ton==='f'?(ch==='pro'||ch==='lead'?3:0):ton==='w'?(ch==='diva'||ch==='team'?3:1):2;else s=ton==='w'?(ch==='diva'?2:-2):ton==='r'?-1:(ch==='pro'||ch==='lead'?2.5:0);
  if(ch==='diva'&&s>0)s+=2;if(ch==='team'&&s>0)s+=1;if(ton==='f'&&s>0)fx=0.3}
 else if(k==='krit'){if(bad){const take=ch==='lead'||ch==='pro'||(ch==='team'&&ton!=='h');s=ton==='h'?(take?3:ch==='calm'?0:-7):ton==='f'?(take?4.5:ch==='calm'?1:-4):(ch==='diva'?1:3);if(s>2)fx=ton==='h'?0.9:0.6}
  else if(mid)s=ton==='r'?(ch==='pro'||ch==='lead'?2:0):ton==='f'?(ch==='lead'?1:-2.5):-5;
  else s=ton==='r'?-2:ton==='f'?-5:-8;if(ch==='diva'&&s<0)s-=2;if(ch==='hot'&&s<0)s-=1.5;if(ch==='calm')s*=0.5}
 else if(k==='rolle'){const pl=X.share??(X.exp==='stamm'?0.8:0.3),wants=p.goal==='stamm'||p.goal==='entw'||X.exp==='stamm';
  if(ton==='w'){s=pl>=0.6?5:pl>=0.35?1.5:-4;if(s<0)rx='glaubt'}
  else if(ton==='r'){s=pl>=0.6?2:wants?(ch==='pro'||ch==='lead'?1.5:-1.5):2}
  else if(ton==='p'){if(p.prom){s=-1;rx='schon'}else{s=wants?7:4;extra='prom'}}
  else{s=X.exp==='erg'?(ch==='pro'||ch==='calm'?1.5:-2):X.exp==='rot'?-4:-8;if(ch==='diva')s-=3}}
 else if(k==='mut'){const need=p.mor<55||p.form<-0.4||X.inj;s=!need?0:ton==='w'?(ch==='team'||ch==='diva'?6:4):ton==='r'?(ch==='calm'||ch==='pro'?4:2.5):(ch==='lead'?5:ch==='diva'?1:3)}
 else if(k==='zuk'){const ex=p.con<=1;if(ton==='w')s=p.goal==='wechsel'?-2:3;else if(ton==='v'){if(ex){s=5;extra='vtr'}else s=1}else if(ton==='g')s=p.goal==='wechsel'?6:X.role==='Führungsspieler'?-6:-4;else s=ex&&p.goal!=='wechsel'?-3:0}
 else if(k==='streit'){const o=X.fe[0];if(ton==='h')s=ch==='hot'||ch==='diva'?-3:ch==='lead'||ch==='pro'?3:1;else if(ton==='r')s=ch==='hot'?1:3;else s=4;extra={o:o.id,ok:ton==='h'?(ch==='lead'||ch==='pro'?0.6:0.3):ton==='r'?0.45:0.15,side:ton==='w'}}
 else if(k==='ziel'){s=2;rx='ziel'}
 // Wiederholung
 const tl=p.tkl||{};if(tl[k]!=null&&S.ev-tl[k]<6&&k!=='ziel'){s=s>0?s*0.3:s*1.2;rx=rx||'wdh'}
 s+=(R()-0.5)*2.4;if(ch==='calm')s*=0.75;
 return{s,rx,fx,extra,tx,ton}}
function tkReply(p,k,o,X){const s=o.s,f=p.n.split(' ').slice(-1)[0];
 if(o.rx==='wdh'&&s<2.5)return TKN([`„Trainer, das hast du mir erst neulich gesagt.“`,`„Ja… das weiß ich schon.“`,`Er nickt nur – das hat er schon mal gehört.`]);
 if(o.rx==='schon')return `„Du hast mir doch schon einen Stammplatz versprochen.“`;
 if(o.rx==='ziel')return `„Ehrlich gesagt geht es mir vor allem um eins: ${GOAL[p.goal]}.“`;
 if(o.rx==='glaubt')return TKN([`„Das sagst du, aber ich sitze nur auf der Bank.“`,`„Dann stell mich doch auch auf.“`]);
 const P={
  lob:[[`„Danke, Trainer! Das gibt mir richtig Selbstvertrauen.“`,`„Das freut mich wirklich. Ich will genau so weitermachen.“`],[`„Danke. Ich gebe mein Bestes.“`,`„Okay, danke.“`],[`„Ich weiß selbst, dass das nicht gut war.“`,`„Lob? Dafür? Ich war heute schwach.“`,`„Ich habe nicht das Gefühl, dass du mir wirklich zuschaust.“`]],
  krit:[[`„Du hast recht. Ich zeige dir im nächsten Spiel, was ich kann.“`,`„Verstanden. Das wird nicht wieder vorkommen.“`],[`„Okay.“`,`„Ich habe es gehört.“`],[`„Das ist unfair. Ich habe mich reingehängt!“`,`„Warum immer ich? Die anderen waren auch nicht besser.“`,`„So redet niemand mit mir.“`]],
  rolle:[[`„Das ist gut zu hören. Ich werde dich nicht enttäuschen.“`,`„Danke, dass du so offen bist. Ich gebe Gas.“`],[`„Ich verstehe.“`,`„Okay, ich werde es versuchen.“`],[`„Damit bin ich nicht einverstanden. Ich will spielen.“`,`„Dann muss ich mir überlegen, ob ich hier richtig bin.“`]],
  mut:[[`„Danke, Trainer. Das bedeutet mir viel.“`,`„Das tut gut. Ich kämpfe mich zurück.“`],[`„Ja… danke.“`,`„Mal sehen.“`],[`„Ich brauche kein Mitleid.“`,`„Lass mich einfach in Ruhe.“`]],
  zuk:[[`„Das freut mich. Ich fühle mich hier wohl.“`,`„Das ist ein gutes Gefühl. Ich bin gespannt auf das Angebot.“`,`„Danke, dass du so ehrlich bist.“`],[`„Okay, wir werden sehen.“`,`„Ich denke darüber nach.“`],[`„Das heißt also, ihr braucht mich nicht?“`,`„Das enttäuscht mich ehrlich gesagt.“`]],
  streit:[[`„Okay. Ich gehe auf ihn zu.“`,`„Du hast recht, das bringt der Mannschaft nichts.“`],[`„Ich denke darüber nach.“`],[`„Er hat angefangen, nicht ich!“`,`„Halt dich da raus, Trainer.“`]]}[k]||[[''],[''],['']];
 if(k==='zuk'&&o.ton==='g'&&s>=2.5)return TKN([`„Danke für deine Ehrlichkeit. Ich hoffe, es ergibt sich etwas.“`,`„Das ist fair. Danke, Trainer.“`]);
 return TKN(P[s>=2.5?0:s>-2?1:2])}
function sheetTalk(id,k){const p=S.P[id];if(!p||p.club!==S.uc)return;ensureDyn();const X=tkCtx(p),hd=`<div class=ph>${faceSvg(p,'fl')}<span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><div><h2>Gespräch mit ${esc(p.n)}</h2><small>${CHR[p.chr]} · Moral: ${moralTxt(p.mor)}</small></div></div>`;
 const back=`<button class="btn s" style="width:100%;margin-top:10px" data-act=pl data-id=${id}>← Zurück zum Profil</button>`;
 if(p.tk!=null&&p.tk>=S.ev-1&&p.tk<=S.ev&&!U.tko){openSheet(hd+`<p class=mu>Du hast gerade erst mit ${esc(p.n)} gesprochen. Gib ihm ein, zwei Spieltage Zeit, bevor du ihn wieder ansprichst.</p>`+back);return}
 if(!k){const W=tkWorry(p);openSheet(hd+`<h3>Was ihn gerade beschäftigt</h3>${W.length?`<div class=tkw>${W.map(([c,t,d])=>`<div><b class=${c}>${esc(t)}</b>${d?`<small>${d}</small>`:''}</div>`).join('')}</div>`:'<p class=mu>Nichts Besonderes – er wirkt ausgeglichen.</p>'}
  <h3>Worüber willst du reden?</h3><div class=tkt>${TKT.filter(t=>t[3](p,X)).map(([kk,t,d])=>`<button data-act=tkt data-id=${id} data-v=${kk}><b>${t}</b><small>${kk==='lob'||kk==='krit'?(X.lr!=null?`Letztes Spiel: Note ${dec(X.lr)}`:'Seine Form: '+formTxt(p.form)):kk==='streit'?'Mit '+esc(X.fe[0].n):d}</small></button>`).join('')}</div>`+back);return}
 const T=TKT.find(t=>t[0]===k),L=tkLines(p,k,X);
 openSheet(hd+`<h3>${T[1]}</h3><p class=mu>Was sagst du zu ihm?</p><div class=tkt>${L.map(([t],i)=>`<button data-act=tks data-id=${id} data-v="${k}:${i}"><b>„${esc(t)}“</b></button>`).join('')}</div><button class="btn s" style="width:100%;margin-top:10px" data-act=tkb data-id=${id}>← Anderes Thema</button>`)}
function tkSay(id,kv){const p=S.P[id];if(!p||p.club!==S.uc)return;const[k,i]=kv.split(':'),X=tkCtx(p),o=tkEval(p,k,+i,X);let s=o.s,note='';
 let d=s>=5?Math.round(7+s):s>=2.5?Math.round(2+s):s>-2?0:s>-5?Math.round(s-2):Math.round(s-4);d=cl(d,-16,14);
 if(o.extra==='prom'&&s>-2){p.prom={t:'stamm',until:S.ev+8,s:0,m:0};note=`Er erwartet jetzt, in mindestens 60 % der nächsten 8 Spiele von Beginn an zu spielen.`}
 if(o.extra==='vtr'&&d>0){p.vtw=S.ev;note='Er rechnet jetzt mit einem Vertragsangebot. Lass ihn nicht zu lange warten.'}
 if(o.extra&&o.extra.o!=null){const ok=R()<o.extra.ok,q=S.P[o.extra.o];if(ok&&q){S.rel[relK(p.id,q.id)]=0;delete S.rel[relK(p.id,q.id)];note=`Der Streit mit ${q.n} ist beigelegt.`;d=Math.max(d,2)}else if(q&&o.extra.side){q.mor=cl(q.mor-6,0,100);note=`${q.n} hat mitbekommen, dass du dich auf ${p.n}s Seite stellst – er ist verärgert.`}else if(q)note=`Die beiden sind sich noch nicht grün.`}
 if(o.fx&&d>0)p.form=cl(p.form+o.fx,-3,3);
 const m0=moralTxt(p.mor);p.mor=cl(p.mor+d,0,100);const m1=moralTxt(p.mor);p.tk=S.ev;p.tkl=p.tkl||{};p.tkl[k]=S.ev;if(d)p.tkm=[d,S.ev];
 if(d<=-9&&p.chr==='hot'&&R()<0.4){note=(note?note+' ':'')+'Er ist richtig wütend aus deinem Büro gestürmt. Die Mannschaft hat es mitbekommen.';squad(S.uc).forEach(q=>{if(q.id!==p.id)q.mor=cl(q.mor-1,0,100)})}
 S.chem=chemCalc().v;save();
 const hd=`<div class=ph>${faceSvg(p,'fl')}<span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><div><h2>${esc(p.n)}</h2><small>${CHR[p.chr]}</small></div></div>`;
 const fb=d>=8?['t-g','Begeistert']:d>0?['t-g','Positiv']:d===0?['mu','Keine Wirkung']:d>=-7?['t-r','Verärgert']:['t-r','Sehr verärgert'];
 openSheet(hd+`<div class=tkq><small>Du:</small><p>„${esc(o.tx)}“</p></div><div class="tkq tka"><small>${esc(p.n)}:</small><p>${tkReply(p,k,o,X)}</p></div>
 <div class=tkr><b class=${fb[0]}>${fb[1]}</b><span>Moral: ${m0}${m1!==m0?` → <b class=${d>0?'t-g':'t-r'}>${m1}</b>`:''} <small class=mu>(${d>0?'+':''}${d})</small></span></div>${note?`<p class=mu>${esc(note)}</p>`:''}
 <button class="btn s" style="width:100%;margin-top:10px" data-act=pl data-id=${id}>← Zurück zum Profil</button>`)}
function vDyn(){ensureDyn();const sq=squad(S.uc),H=hierOf(),C=chemCalc(),c=S.C[S.uc],xi=new Set((c.line||[]).slice(0,11));
 const grp=['Führungsspieler','Etabliert','Neuzugang','Mitläufer'].map(g=>[g,sq.filter(p=>H[p.id]===g).sort((a,b)=>b.ovr-a.ovr)]).filter(x=>x[1].length);
 const row=p=>`<button class=prow data-act=pl data-id=${p.id}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><span class=pm><b>${esc(p.n)}</b><small>${CHR[p.chr]} · Ziel: ${GOAL[p.goal]}${p.prom?' · Stammplatz versprochen':''}</small></span><span class=pv><b>${Math.round(p.mor)}</b><small>Moral</small></span></button>`;
 const R2=[];for(const k in S.rel){if(k[0]==='n'||k[0]==='_')continue;const[a,b]=k.split('-').map(Number);if(S.P[a]&&S.P[b])R2.push([S.rel[k],S.P[a],S.P[b]])}R2.sort((x,y)=>x[0]-y[0]);
 const tg=C.v>=75?'Super':C.v>=60?'Gut':C.v>=45?'Durchwachsen':C.v>=30?'Angespannt':'Katastrophal';
 return `<section class=card><h2>Teamgeist</h2><div class=chem><b class=big>${C.v}</b><div><div class=lpb><i style="width:${C.v}%"></i></div><small>${tg} · Stärke der Mannschaft ${C.v>=60?'+':'−'}${dec(Math.abs((C.v-60)*0.15))} %</small></div></div>
 <div class=cfl>${C.f.map(([t,v])=>`<div class=cf><span>${esc(t)}</span><b class=${v>=0?'t-g':'t-r'}>${v>0?'+':''}${v}</b></div>`).join('')}</div></section>
 <section class=card><h2>Hierarchie</h2><p class=mu>Führungsspieler stabilisieren die Mannschaft, zu viele Diven bringen Unruhe. Tippe einen Spieler an, um mit ihm zu sprechen.</p>${grp.map(([g,l])=>`<h3>${g} (${l.length})</h3><div class=list>${l.map(row).join('')}</div>`).join('')}</section>
 <section class=card><h2>Beziehungen</h2>${R2.length?`<div class=list>${R2.map(([v,a,b])=>`<div class=fx><span class=fh>${esc(a.n)}</span><b>${v>0?'🤝':'⚡'}</b><span>${esc(b.n)}</span></div>`).join('')}</div><p class=mu>🤝 Freunde: spielen gerne zusammen und trauern, wenn einer geht. ⚡ Streit: gemeinsam in der Startelf kostet Teamgeist.</p>`:'<p class=mu>Noch keine besonderen Beziehungen.</p>'}</section>`}
function vKader(){const kv=U.kv||'auf';if(kv==='auf')return kvSeg()+vAufst();if(kv==='tak')return kvSeg()+`<div class=acts style="margin:0 0 8px"><button class="btn s" data-act=kv data-v=auf>← Zurück zur Aufstellung</button></div>`+vTaktik();if(U.kv==='ii')return kvSeg()+vII();if(U.kv==='dyn')return kvSeg()+vDyn();if(U.kv==='plan')return kvSeg()+vPlan();if(U.kv==='u19')return kvSeg()+vYouth();return kvSeg()+vKader0()}
const kvSeg=()=>`<div class="seg kb5 kb6">${[['auf','Elf'],['sq','Liste'],['ii','II'],['dyn','Moral'],['plan','Planung'],['u19','U19']].map(([k,l])=>`<button class="${(U.kv||'auf')===k?'on':''}" data-act=kv data-v=${k}>${l}</button>`).join('')}</div>`;
function vKader0(){const c0kap=S.C[S.uc].kap,sq=squad(S.uc),L=new Set(S.C[S.uc].line);sq.sort({pos:(a,b)=>DPS.indexOf(dpOf(a))-DPS.indexOf(dpOf(b))||b.ovr-a.ovr,ovr:(a,b)=>b.ovr-a.ovr,val:(a,b)=>val(b)-val(a),fit:(a,b)=>a.fit-b.fit,age:(a,b)=>a.age-b.age}[U.sort]);
 const wb=sq.reduce((s,p)=>s+p.wage,0);
 return `<section class=card><div class=hd><h2>Kader</h2><select data-ch=sort aria-label="Sortieren">${[['pos','Position'],['ovr','Stärke'],['val','Marktwert'],['fit','Fitness'],['age','Alter']].map(([k,l])=>`<option value=${k}${U.sort===k?' selected':''}>${l}</option>`).join('')}</select></div>
 <p class=mu>${sq.length} Spieler · Ø Stärke ${Math.round(sq.reduce((s,p)=>s+p.ovr,0)/Math.max(1,sq.length))} · Gehälter ${fm(wb)} pro Jahr.</p><div class="seg kb2">${[['tab','Tabelle'],['list','Liste']].map(([k,l])=>`<button class="${(U.kvw||'tab')===k?'on':''}" data-act=kvw data-v=${k}>${l}</button>`).join('')}</div>
 ${(U.kvw||'tab')==='tab'?`<div class=ktb><div class="kr kh"><span>Pos</span><span>Name</span><span>Alt</span><span>Fit</span><span>Mor</span><span>Frm</span><span>Vtr</span><span>St</span></div>${sq.map(p=>{const fc=v=>v<60?'var(--ac)':v<80?'var(--wa)':'var(--ok)';return `<button class="kr${L.has(p.id)?' xi':''}" data-act=pl data-id=${p.id}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}${altS(p)?`<small class=alts>${altS(p)}</small>`:''}</span><span class=kn>${faceSvg(p,'fk')}${esc(nm(p.id))}${p.inj?' <em class=t-r>✚</em>':p.sus?' <em class=t-r>■</em>':''}${c0kap===p.id?' <em class=t-w>C</em>':''}<span class=stars>${starHTML(p.pot)}</span></span><span>${p.age}</span><span style="color:${fc(p.fit)}">${Math.round(p.fit)}</span><span style="color:${fc(p.mor)}">${Math.round(p.mor)}</span><span>${p.form>1?'⬆':p.form>0.3?'↗':p.form<-1?'⬇':p.form<-0.3?'↘':'→'}</span><span${p.con<=1?' class=t-r':''}>${String(S.season+p.con).slice(2)}</span><b>${p.ovr}${dbS(dayB(p))}${p.tr>0?'<small class=t-g>▲</small>':p.tr<0?'<small class=t-r>▼</small>':''}</b></button>`}).join('')}</div><p class=mu>Fit = Fitness, Mor = Moral, Frm = Form, Vtr = Vertrag bis (Jahr). Fett hinterlegt: Startelf.</p>`:`<div class=list>${sq.map(p=>prow(p,L.has(p.id))).join('')}</div>`}</section>`}
function sheetPlayer(id){const p=S.P[id];if(!p)return;const mine=p.club===S.uc,ps=potStars(p),stars=starHTML(p.pot),avg=p.st.a?dec(p.st.r/p.st.a):'–';
 const cc=p.club>=0?S.C[p.club].c:'#3a4a5c',ft=flagOf(p.na)||'',ins=p.club===S.uc?(S.C[S.uc].line||[]).indexOf(id):-1,bar=(v,c)=>`<span class=ppbr><i style="width:${cl(v,0,100)}%;background:${c}"></i></span>`,fcol=v=>v<60?'var(--ac)':v<80?'var(--wa)':'var(--ok)',mcol=m=>m<35?'var(--ac)':m<55?'var(--wa)':'var(--ok)';
 let h=`<div class=pp style="--cc:${cc}"><div class=pph><div class=ppf>${faceSvg(p,'fl')}</div><div class=ppi><h2>${esc(p.n)}</h2><div class=ppm>${ft?`<span class=ppfl>${ft}</span>`:''}${esc(p.na||'')} · ${p.age} Jahre</div><div class=ppc>${p.club>=0?crest(p.club):''}<span>${esc(cn(p.club))}${p.club>=0?`<small>${esc(lgOf(p.club).n)}</small>`:''}</span></div></div>
 <div class=ppo><b class="${kn(p)<100?'est':''}">${ovS(p)}</b><small>Stärke</small>${potShow(p,1)}</div></div>
 <div class=pppos><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><span class=ppdn>${DPN[dpOf(p)]}</span>${altOf(p).map(g=>`<span class="pb ppalt" style="--pc:${PC[g]}">${dAlt(p,g)}</span>`).join('')}${p.inj?`<span class=ppst>✚ ${esc(p.injn||'Verletzt')} · ${p.inj}</span>`:p.sus?`<span class=ppst>■ Gesperrt · ${p.sus}</span>`:''}</div>
 <div class=ppb><div><small>Fitness</small>${bar(p.fit,fcol(p.fit))}<b>${Math.round(p.fit)} %</b></div><div><small>Moral</small>${bar(p.mor,mcol(p.mor))}<b>${moralTxt(p.mor)}</b></div><div><small>Form</small><span class=ppfo>${p.form>1?'⬆':p.form>0.3?'↗':p.form<-1?'⬇':p.form<-0.3?'↘':'→'}</span><b>${formTxt(p.form)}</b></div></div></div>
 ${ins>=0?`<button class="btn s ppslot" data-act=slot data-i=${ins}>⚙ Anweisungen auf seiner Position (${slotD(S.C[S.uc].form,ins)})</button>`:''}`;
 if(U.edp===id){h+=`<h3>Spieler bearbeiten</h3><div class=frm><label>Name<input id=pe-n value="${esc(p.n)}" maxlength=40></label><label>Nationalität (Kürzel)<input id=pe-na value="${esc(p.na||'')}" maxlength=4></label><label>Position<select id=pe-pos>${DPS.map(x=>`<option${x===dpOf(p)?' selected':''}>${x}</option>`).join('')}</select></label><label>Alter<input id=pe-age type=number min=15 max=45 value=${p.age}></label><label>Stärke<input id=pe-ovr type=number min=30 max=99 value=${p.ovr}></label><label>Potenzial<input id=pe-pot type=number min=30 max=99 value=${p.pot}></label><button class=btn data-act=psave data-id=${id}>Speichern</button><button class="btn s" data-act=pedx data-id=${id}>Abbrechen</button></div>`;openSheet(h);return}
 h+=`<div class=ppt>${[['💶','Marktwert',fm(val(p))],['💰','Gehalt / Jahr',fm(p.wage)],['📝','Vertrag',p.club===-1?'vereinslos':'bis '+(S.season+p.con)+(mine&&p.opt?' (+1)':'')],['⚡','Tagesform',mine?(p.ovr+dayB(p))+' '+dbS(dayB(p)):'unbekannt']].map(([i,k,v])=>`<div><small>${i} ${k}</small><b>${v}</b></div>`).join('')}</div>
 <div class=ppk>${traitTxt(p)?`<div><small>Stärken</small><b>${traitTxt(p)}</b></div>`:''}<div><small>Sprachen</small><b>${esc(lngTxt(p,S.uc))}</b></div></div>
 <h3>Saison ${S.season}/${String(S.season+1).slice(2)}</h3><div class=pps>${[['Spiele',p.st.a],['Tore',p.st.g],['Vorlagen',p.st.as],['Ø Note',avg]].map(([k,v])=>`<div><b>${v}</b><small>${k}</small></div>`).join('')}</div>`;
 if(mine){ensureDyn();const H=hierOf(),rl=rels(p.id).filter(([o])=>S.P[o]);h+=`<h3>Persönlichkeit</h3><div class=ppk>${[['Charakter',CHR[p.chr]],['Rolle',H[p.id]],['Ziel',GOAL[p.goal]],...(p.prom?[['Versprechen','Stammplatz ('+p.prom.s+'/'+p.prom.m+')']]:[])].map(([k,v])=>`<div><small>${k}</small><b>${v}</b></div>`).join('')}</div><p class=mu>${CHRD[p.chr]}${rl.length?' '+rl.map(([o,r])=>(r>0?'Freund von ':'Im Streit mit ')+esc(S.P[o].n)).join(' · ')+'.':''}</p>
 <button class=btn style="width:100%;margin-top:8px" data-act=tko data-id=${id}>💬 Gespräch führen</button>`}
 const yo=def=>[1,2,3,4,5].map(y=>`<option value=${y}${y===def?' selected':''}>${y} ${y>1?'Jahre':'Jahr'} (bis ${S.season+y})</option>`).join('');
 if(mine&&(p.so||p.rc||p.opt||p.rl))h+=`<h3>Vertragsdetails</h3><p class=mu>${esc(conTxt(p))}</p>${p.opt?`<p class=mu>Die Option wird am Saisonende automatisch gezogen, wenn der Vertrag ausläuft.</p><button class="btn s" style="width:100%" data-act=optx data-id=${id}>Option verfallen lassen</button>`:''}`;
 if(mine&&p.ln==null)h+=`<h3>Vertrag verlängern</h3><p class=mu>Forderung: ${fm(extDemand(p))} pro Jahr</p><div class=frm><select id=ext aria-label="Laufzeit">${yo(3)}</select><button class=btn data-act=ext data-id=${id}>Verlängern</button></div><p id=res class=res></p>
 <div class=acts><button class="btn s" data-act=ofr data-id=${id}>Spieler anbieten</button><button class="btn s" data-act=lst data-id=${id}>${p.lst?'Von Transferliste nehmen':'Auf Transferliste setzen'}</button><button class="btn s" data-act=rel data-id=${id}>${U.rel===id?'Wirklich entlassen? Tippen':'Entlassen ('+fm(relCost(p))+')'}</button></div>`;
 if(!mine){scInit();const k=kn(p);h+=`<h3>Scouting</h3><p class=mu>${k>=100?'Komplett gescoutet.':`Bekannt zu ${k} %. Stärke und Potenzial sind nur geschätzt.${S.sl.includes(id)?(l=>l>0?` Scoutbericht in ca. ${l} ${l===1?'Tag':'Tagen'}.`:' Wartet auf einen freien Scout.')(scLeft(p)):''}`}</p><button class="btn s" style="width:100%" data-act=slt data-id=${id}>${S.sl.includes(id)?'Von Beobachtungsliste nehmen':'Auf Beobachtungsliste setzen'}</button>`}
 if(mine&&p.ln!=null)h+=`<p class=t-w>Leihspieler von ${esc(S.C[p.ln].n)} bis Saisonende.</p>`;else if(!mine&&p.ln!=null)h+=`<p class=mu>Ausgeliehen von ${esc(cn(p.ln))} – kein Transfer möglich.</p>`;else if(mine&&winOpen())h+=`<div class=acts><button class="btn s" data-act=lout data-id=${id}>Bis Saisonende verleihen</button></div><p id=lres class=res></p>`;
 if(p.ln!=null){}else if(mine){}else if(winOpen()){const free=p.club===-1;const ng=S.neg[id]||{},pb=(S.pb||[]).find(b=>b.pid===id),wc=willChance(p),it=wc<=0?'<b class=t-r>keins</b>':wc<0.3?'<b class=t-r>gering – er verlangt viel mehr Gehalt</b>':wc<0.6?'<b class=t-w>mittel</b>':'<b class=okt>hoch</b>';
 h+=`<h3>${free?'Vertrag anbieten':'Transfer'}</h3><p class=mu>Interesse des Spielers: ${it} · Gehaltsforderung ca. ${fm(conBase(p).D)} pro Jahr${free?' · vereinslos, keine Ablöse':''}</p>${ng.dead?`<p class=t-r>${esc(p.n)} hat die Gespräche abgebrochen.</p>`:free||ng.ag?`${ng.ag?`<p class=okt>Ablöse mit ${esc(cn(p.club))} vereinbart: ${fm(ng.ag.fee)}.</p>`:''}<button class=btn style="width:100%" data-act=conx data-id=${id}>Vertragsgespräch führen</button>`:pb?`<p class=t-w>Dein Angebot über ${fm(pb.fee)} liegt bei ${esc(cn(p.club))}. Die Antwort kommt ${pb.dh!=null?'in der nächsten Stunde':'in 1–2 Tagen'}.</p>`:`<p class=mu>Erst einigst du dich mit dem Verein über die Ablöse. Der Verein antwortet nach ein paar Tagen. Danach verhandelst du mit dem Spieler über den Vertrag.</p><div class=frm><label>Ablöse in ${MUL()}<input id=fee type=text inputmode=decimal autocomplete=off data-u=${MU()} value="${fmIn(val(p))}"></label><button class=btn data-act=bid data-id=${id}>Angebot abschicken</button></div>`}<p id=res class=res></p>${free?'':`<h3>Ausleihen</h3><p class=mu>Bis Saisonende, Leihgebühr ca. ${fm(loanFee(p))}, du zahlst das Gehalt.</p><button class="btn s" style="width:100%" data-act=lin data-id=${id}>Leihe anfragen</button><p id=lres class=res></p>`}`}
 else h+=`<p class=mu>Transfers sind nur in den Transferfenstern möglich: im Sommer bis 1. September und im Winter im Januar.</p>`;
 h+=`<div class=acts><button class="btn s" data-act=ped data-id=${id}>Spieler bearbeiten (Editor)</button></div>`;openSheet(h);bidCost()}
function coHints(c,T,r){const h=[],tc=tacOf(c),sq=squad(S.uc),of=onField(T),q=sp=>{const x=of.filter(o=>o.sp===sp).map(o=>eff(S.P[o.id],sp));return x.length?x.reduce((a,b)=>a+b,0)/x.length:0},avg=of.reduce((s,o)=>s+eff(S.P[o.id],o.sp),0)/Math.max(1,of.length);
 if(tc.trap&&q('IV')<64)h.push(['r','Deine Innenverteidiger sind für die Abseitsfalle zu schwach – das kann teuer werden.']);else if(tc.trap)h.push(['g','Gute Innenverteidiger: Die Abseitsfalle passt.']);
 const mid=['DM','ZM','OM'].map(q).filter(Boolean);if(tc.build===0&&mid.length&&mid.reduce((a,b)=>a+b,0)/mid.length<avg-3)h.push(['r','Für Kurzpassspiel ist dein Mittelfeld nicht stark genug.']);
 if(tc.ctr&&c.ment>=2)h.push(['w','Konterspiel wirkt nur, wenn du defensiv spielst.']);
 if(tc.width===2&&!of.some(o=>o.sp==='FL'||o.sp==='AV'))h.push(['w','Breites Spiel ohne Flügelspieler bringt wenig.']);
 if(tc.tempo===2&&c.press===2)h.push(['w','Hohes Tempo und hohes Pressing zusammen kosten sehr viel Kraft.']);
 if(tc.hard===2)h.push(['w','Hartes Spiel bringt mehr Gelbe und Rote Karten.']);
 const oop=of.filter(o=>pfit(S.P[o.id],o.sp)<0.95).map(o=>nm(o.id));if(oop.length)h.push(['w','Auf ungewohnter Position: '+oop.join(', ')+'.']);
 const tired=of.filter(o=>S.P[o.id].fit<70).map(o=>nm(o.id));if(tired.length)h.push(['r','Müde: '+tired.join(', ')+'.']);
 if(!c.kap)h.push(['w','Bestimme einen Kapitän – das hilft dem Teamgeist.']);
 if(!h.length)h.push(['g','Alles passt. Die Mannschaft ist gut eingestellt.']);return h}

function vAufst(){const c=S.C[S.uc],F=FORM[c.form],pi=c.pi||[],T=team(S.uc,0),r=rate(T),inXI=new Set(c.line.filter(x=>x!=null));
 const grp=[['Viererkette',k=>k.startsWith('4')],['Dreierkette',k=>k.startsWith('3')],['Fünferkette',k=>k.startsWith('5')]],fsel=`<select data-ch=tform aria-label="Formation">${grp.map(([g,f])=>`<optgroup label="${g}">${Object.keys(FORM).filter(f).map(k=>`<option${k===c.form?' selected':''}>${k}</option>`).join('')}</optgroup>`).join('')}</select>`;
 const sq=squad(S.uc).filter(p=>p.ln==null||p.club===S.uc).sort((a,b)=>(inXI.has(b.id)-inXI.has(a.id))||DPS.indexOf(dpOf(a))-DPS.indexOf(dpOf(b))||b.ovr-a.ovr);
 const fc=v=>v<70?'var(--ac)':v<85?'var(--wa)':'var(--ok)';
 return `<section class="card au"><div class=auh>${fsel}<button class="btn s" data-act=auto>Automatisch</button></div>
 <div class=aug><div class=aul>${sq.map(p=>{const bad=!avail(p);return `<button class="kl${inXI.has(p.id)?' xi':''}${bad?' bad':''}" data-act=pl data-id=${p.id} data-kl=${p.id}><b class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</b><span>${esc(nm(p.id))}${p.inj?' <em class=t-r>✚</em>':p.sus?' <em class=t-r>■</em>':''}</span><small class=klo>${p.ovr}</small><span class=kl2><span>${p.age}</span><span class=kls>${potKnown(p)?starHTML(p.pot):''}</span><i class=klm style="background:${p.mor<35?'var(--ac)':p.mor<55?'var(--wa)':'var(--ok)'}" title="Moral: ${moralTxt(p.mor)}"></i></span><span class=klf><i style="width:${cl(p.fit,0,100)}%;background:${fc(p.fit)}"></i></span></button>`}).join('')}</div>
 <div class="pitch aup"><i class=hl></i><i class=cc></i><i class="bx t"></i><i class="bx b"></i>${F.map(([sp,x,y],i)=>{const id=c.line[i],p=id!=null?S.P[id]:null,bad=!p||!avail(p)||p.club!==S.uc,ft=p?pfit(p,sp):0,q=pi[i]||0;
  return `<button class=slot style="left:${x}%;top:${y}%" data-act=${id!=null?'pl':'slot'} data-id=${id??''} data-i=${i} data-ls=${i} aria-label="${sp}"><span class="dot${bad?' bad':ft<1?' oop':''}" style="--c:${c.c};color:${tc2(c.c)}">${p?Math.round(eff(p,sp)):slotD(c.form,i)}${q?`<i class=pq>${q>0?'▲':'▼'}</i>`:''}${p&&c.kap===id?'<i class=pk>C</i>':''}</span><span class=sn>${p?esc(nm(id)):'leer'}</span><span class=sp2>${slotD(c.form,i)}${p?` · <b style="color:${fc(p.fit)}">${Math.round(p.fit)}%</b>`:''}</span></button>`}).join('')}</div></div>
 <p class="mu auhint">Zieh einen Spieler von links nach rechts auf eine Position, um ihn aufzustellen. Spieler auf dem Feld kannst du auch direkt untereinander tauschen. Antippen öffnet das Profil.</p>
 <div class=aus><span>Abwehr <b>${Math.round(r.d)}</b></span><span>Mittelfeld <b>${Math.round(r.m)}</b></span><span>Angriff <b>${Math.round(r.a)}</b></span></div>
 <div class=aub><button class="btn s" data-act=kvt data-v=tak>⚙ Taktik</button><button class="btn s" data-act=kvt data-v=spz>Spezialisten</button></div></section>`}
function linePlace(id,k){const c=S.C[S.uc],L=c.line,j=L.indexOf(id),prev=L[k];L[k]=id;if(j>=0&&j!==k)L[j]=prev??null;save();render()}
function vTaktik(){const c=S.C[S.uc],F=FORM[c.form],T=team(S.uc,0),r=rate(T),tc=tacOf(c),pi=c.pi||[],sq=squad(S.uc).sort((a,b)=>b.ovr-a.ovr),kt=U.kt||'auf';
 const bar=(l,v)=>`<div class=br><span>${l}</span><span class=bt><i style="width:${cl((v-40)/50*100,3,100)}%;background:var(--ok)"></i></span><b>${Math.round(v)}</b></div>`;
 const grp=[['Viererkette',k=>k.startsWith('4')],['Dreierkette',k=>k.startsWith('3')],['Fünferkette',k=>k.startsWith('5')]],fsel=`<select data-ch=tform aria-label="Formation">${grp.map(([g,f])=>`<optgroup label="${g}">${Object.keys(FORM).filter(f).map(k=>`<option${k===c.form?' selected':''}>${k}</option>`).join('')}</optgroup>`).join('')}</select>`;
 const tseg=`<div class="seg kb3">${[['auf','Aufstellung'],['tak','Taktik'],['spz','Spezialisten']].filter(x=>U.tab!=='kader'||x[0]!=='auf').map(([k,l])=>`<button class="${kt===k?'on':''}" data-act=kv2 data-v=${k}>${l}</button>`).join('')}</div>`;
 let h=tseg;
 if(kt==='auf')h+=`<section class=card><div class=hd><h2>Aufstellung</h2><button class="btn s" data-act=auto>Automatisch</button></div><label class=fl>Formation${fsel}</label>
 <div class=pitch><i class=hl></i><i class=cc></i><i class="bx t"></i><i class="bx b"></i>${F.map(([sp,x,y],i)=>{const id=c.line[i],p=id!=null?S.P[id]:null,bad=!p||!avail(p)||p.club!==S.uc,ft=p?pfit(p,sp):0,q=pi[i]||0;
  return `<button class=slot style="left:${x}%;top:${y}%" data-act=slot data-i=${i} aria-label="${sp}"><span class="dot${bad?' bad':ft<1?' oop':''}" style="--c:${c.c};color:${tc2(c.c)}">${p?Math.round(eff(p,sp)):slotD(c.form,i)}${q?`<i class=pq>${q>0?'▲':'▼'}</i>`:''}${p&&c.kap===id?'<i class=pk>C</i>':''}</span><span class=sn>${p?esc(nm(id)):'leer'}</span><span class=sp2>${slotD(c.form,i)}${p?` · <b style="color:${p.fit<70?'var(--ac)':p.fit<85?'var(--wa)':'var(--ok)'}">${Math.round(p.fit)}%</b>`:''}</span></button>`}).join('')}</div>
 <p class=mu>Tippe auf eine Position, um den Spieler zu wechseln oder ihm eine Anweisung zu geben (▲ offensiv, ▼ defensiv). C = Kapitän. Gelber Rand: ungewohnte Position, roter Rand: nicht einsatzbereit.</p></section>
 <section class=card><h2>Mannschaftsstärke</h2>${bar('Abwehr',r.d)}${bar('Mittelfeld',r.m)}${bar('Angriff',r.a)}</section>
 <section class=card><h2>Ersatzbank</h2><div class=list>${T.bench.map(id=>prow(S.P[id])).join('')||'<p class=mu>Keine Ersatzspieler verfügbar.</p>'}</div></section>`;
 if(kt==='tak')h+=`<section class=card><h2>Mannschaftstaktik</h2><h3>Spielweise</h3><div class="seg kb5">${['Sehr def.','Defensiv','Normal','Offensiv','Sehr off.'].map((m,k)=>`<button class="${k===c.ment?'on':''}" data-act=ment data-v=${k}>${m}</button>`).join('')}</div>
 <h3>Pressing</h3><div class="seg kb3">${PRESS.map((m,k)=>`<button class="${k===c.press?'on':''}" data-act=press data-v=${k}>${m}</button>`).join('')}</div><p class=mu>Hohes Pressing stärkt das Mittelfeld, kostet aber Kraft.</p>
 ${TAC.map(([k,l,o,d])=>`<h3>${l}</h3><div class="seg ${o.length===3?'kb3':'kb2'}">${o.map((x,v)=>`<button class="${tc[k]===v?'on':''}" data-act=tac data-k=${k} data-v=${v}>${x}</button>`).join('')}</div><p class=mu>${d}</p>`).join('')}</section>
 <section class=card><h2>Mannschaftsstärke</h2>${bar('Abwehr',r.d)}${bar('Mittelfeld',r.m)}${bar('Angriff',r.a)}</section>`;
 if(kt==='spz'){const ps=(k,l,d)=>`<label class=fl>${l}<select data-ch=${k} aria-label="${l}"><option value="">${k==='kap'?'– keiner –':'Automatisch (bester Schütze)'}</option>${sq.map(p=>`<option value=${p.id}${c[k]===p.id?' selected':''}>${esc(p.n)} (${dpOf(p)}, ${p.ovr}${p.chr?', '+CHR[p.chr]:''})</option>`).join('')}</select></label><p class=mu>${d}</p>`;
  h+=`<section class=card><h2>Spezialisten</h2>${ps('kap','Kapitän','Eine Führungsfigur als Kapitän stärkt den Teamgeist, eine Diva oder ein Hitzkopf schadet eher.')}${ps('pk','Elfmeterschütze','Starke und ruhige Spieler verwandeln Elfmeter sicherer.')}</section>`}
 h+=`<section class=card><h2>Co-Trainer</h2>${coHints(c,T,r).map(([t,x])=>`<p class=${t==='r'?'t-r':t==='w'?'t-w':'t-g'}>${esc(x)}</p>`).join('')}</section>`;return h}
const tc2=x=>tc(x);
function sheetSlot(i){const c=S.C[S.uc],sp=FORM[c.form][i][0],sq=squad(S.uc).sort((a,b)=>(avail(b)-avail(a))||eff(b,sp)-eff(a,sp));
 const q=(c.pi||[])[i]||0;openSheet(`<h2>${DPN[slotD(c.form,i)]}</h2><h3>Anweisung für diese Position</h3><div class="seg kb3">${[[-1,'▼ Defensiv'],[0,'Normal'],[1,'▲ Offensiv']].map(([v,l])=>`<button class="${q===v?'on':''}" data-act=pi data-i=${i} data-v=${v}>${l}</button>`).join('')}</div><p class=mu>Offensiv: mehr Hilfe im Angriff, weniger in der Abwehr. Defensiv umgekehrt.</p><h3>Spieler</h3><p class=mu>Die Zahl rechts zeigt die Stärke auf dieser Position.</p><div class=list>${sq.map(p=>{const k=c.line.indexOf(p.id);return `<button class=prow data-act=asg data-i=${i} data-id=${p.id} ${avail(p)?'':'disabled'}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><span class=pm><b>${esc(p.n)}</b><small>Stärke ${p.ovr} · Fitness ${Math.round(p.fit)}%${k>=0?' · spielt '+FORM[c.form][k][0]:''}${p.inj?' · verletzt':p.sus?' · gesperrt':''}</small></span><span class=ov>${Math.round(eff(p,sp))}</span></button>`}).join('')}</div>`)}
const TOP5=['ENG','ITA','ESP','GER','FRA'],COO=CO.map((c,i)=>i).sort((a,b)=>{const x=TOP5.indexOf(CO[a].id),y=TOP5.indexOf(CO[b].id);if(x>=0||y>=0)return(x<0?9:x)-(y<0?9:y);return CO[a].n.localeCompare(CO[b].n,'de')});
function lgSelect(k,val,extra){return `<select data-ch=${k} aria-label="Wettbewerb">${extra||''}${COO.map(ci=>[CO[ci],ci]).map(([co,ci])=>`<optgroup label="${flagOf(co.id)} ${co.n}">${S.L.map((l,li)=>l.co===ci?`<option value=${li}${val===String(li)?' selected':''}>${esc(l.n)}</option>`:'').join('')}</optgroup>`).join('')}</select>`}
// ===== Jugend (U19) & Statistik =====
function ytNew(age){const c=S.C[S.uc],yo=(S.fac||{yo:3}).yo,na=R()<0.85?CO[lgOf(S.uc).co].id:pick(FOREIGN),ovr=cl(Math.round(base(c.rep)-17+(yo-3)*2+(R()+R()+R()-1.5)*9-(18-age)*1.5),20,80),gem=R()<0.05+0.02*yo,pot=cl(gem?ovr+ri(28,42):ovr+ri(10,26)+(yo-3)*2,ovr+5,93);
 S.ytn=(S.ytn||0)+1;return{id:'y'+S.ytn,n:genName(na),na,age,pos:pick(['TW','IV','IV','AV','AV','DM','ZM','ZM','OM','FL','FL','ST','ST']),ovr,pot,chr:pick(Object.keys(CHR))}}
function ytInit(){if(!S.YT){S.YT=[];const yo=(S.fac||{yo:3}).yo;for(let k=0;k<8+yo;k++)S.YT.push(ytNew(ri(15,18)))}}
function ytStep(){ytInit();const tr=(S.fac||{tr:3}).tr;S.YT.forEach(y=>{if(y.ovr<y.pot&&R()<0.045*(0.85+0.075*tr)*(y.age<=17?1.2:1)){y.ovr++;if(y.ovr>=base(S.C[S.uc].rep)-6&&!y.hint){y.hint=1;msg('Jugendtrainer',`${y.n} (${dpOf(y)}, ${y.age} J.) macht in der U19 riesige Fortschritte und hat jetzt Stärke ${y.ovr}. Er könnte bald bei den Profis mithalten.`,'news')}}})}
function ytSeason(){ytInit();const gone=S.YT.filter(y=>y.age>=18);S.YT=S.YT.filter(y=>y.age<18);S.YT.forEach(y=>y.age++);const yo=(S.fac||{yo:3}).yo,n=2+(yo>=3)+(yo>=5)+1,nw=[];for(let k=0;k<n;k++){const y=ytNew(ri(15,16));S.YT.push(y);nw.push(y)}
 if(gone.length)msg('U19 verlassen',`Zu alt für die U19 und nicht hochgezogen – diese Spieler verlassen den Verein: ${gone.map(y=>y.n).join(', ')}.`,'news');
 const best=nw.slice().sort((a,b)=>b.pot-a.pot)[0];msg('Neuer Jugendjahrgang',`${nw.length} neue Talente sind in die U19 gekommen: ${nw.map(y=>`${y.n} (${dpOf(y)}, ${y.age} J.)`).join(', ')}.${best.pot>=80?` Dein Jugendtrainer schwärmt besonders von ${best.n}.`:''}`,'news');return nw.length}
function ytUp(id){const y=S.YT.find(x=>x.id===id),say=t=>{const r=document.getElementById('yres');if(r)r.innerHTML=t};if(!y)return;if(squad(S.uc).length>=KMAX)return say('Dein Profikader ist voll (60 Spieler).');
 const p=genP(y.pos,y.ovr,S.uc,y.age,y.na);Object.assign(p,{n:y.n,ovr:y.ovr,pot:y.pot,chr:y.chr,con:3,mor:85,join:S.season});p.wage=Math.max(2e4,Math.round(wageFor(p)*0.5/5e3)*5e3);S.YT=S.YT.filter(x=>x!==y);
 msg('Aus der Jugend hochgezogen',`${p.n} (${dpOf(p)}, ${p.age} J., Stärke ${p.ovr}) gehört jetzt zum Profikader. Vertrag bis ${S.season+3}, ${fm(p.wage)} pro Jahr.`,'news');save();render()}
function ytRel(id){S.YT=S.YT.filter(x=>x.id!==id);save();render()}
function vYouth(){ytInit();const c=S.C[S.uc],yo=(S.fac||{yo:3}).yo,mb=base(c.rep),L=S.YT.slice().sort((a,b)=>b.pot-a.pot);const st=v=>{const n=v>=86?5:v>=79?4:v>=72?3:v>=65?2:1;return '★'.repeat(n)+'☆'.repeat(5-n)};
 return `<section class=card><h2>U19 (${L.length})</h2><p class=mu>Jugendinternat Stufe ${yo}. Talente entwickeln sich hier weiter. Ziehe sie hoch, wenn sie gut genug sind – mit 19 müssen sie zu den Profis oder den Verein verlassen. Jeden Sommer kommt ein neuer Jahrgang.</p><p id=yres class=res></p>
 <div class=list>${L.map(y=>`<div class=yr><span class=pb style="--pc:${PC[y.pos]}">${dpOf(y)}</span><span class=pm><b>${esc(y.n)}</b><small>${y.age} J. · ${esc(y.na)} · ${CHR[y.chr]} · <span class=stars>${st(y.pot)}</span>${y.age>=18?' · <span class=t-r>letzte Saison</span>':''}${y.ovr>=mb-6?' · <span class=t-g>bereit</span>':''}</small></span><span class=ov>${y.ovr}</span><span class=ya><button class="btn s" data-act=ytup data-v=${y.id}>Hoch</button><button class="btn s" data-act=ytrel data-v=${y.id} aria-label="Entlassen">✕</button></span></div>`).join('')}</div></section>`}
// Statistik & Rekorde
function recMatch(uf){if(!uf||uf.hg==null)return;const s=uf.h===S.uc?0:1,o=s?uf.h:uf.a,gf=s?uf.ag:uf.hg,ga=s?uf.hg:uf.ag;S.h2h=S.h2h||{};const h=S.h2h[o]||(S.h2h[o]=[0,0,0,0,0]);h[gf>ga?0:gf===ga?1:2]++;h[3]+=gf;h[4]+=ga;
 const R0=S.rec||(S.rec={sw:0,bw:0,su:0,bu:0});const d=gf-ga,it={gf,ga,o,s:S.season,c:S.C[S.uc].n};if(d>0&&(!R0.bigW||d>R0.bigW.gf-R0.bigW.ga||d===R0.bigW.gf-R0.bigW.ga&&gf>R0.bigW.gf))R0.bigW=it;if(d<0&&(!R0.bigL||-d>R0.bigL.ga-R0.bigL.gf))R0.bigL=it;
 R0.sw=d>0?R0.sw+1:0;R0.su=d>=0?R0.su+1:0;R0.bw=Math.max(R0.bw,R0.sw);R0.bu=Math.max(R0.bu,R0.su);if(uf.h===S.uc&&S.att&&(!R0.att||S.att>R0.att.n))R0.att={n:S.att,o,s:S.season}}
function statSeason(){S.chh=S.chh||[];S.et=S.et||{};S.tsh=S.tsh||[];S.cuph=S.cuph||[];S.euh=S.euh||[];S.cg=S.cg||{};
 S.L.forEach((L,li)=>{const t=ltable(L);if(!t.length)return;S.chh.push([S.season,li,t[0].i]);t.forEach(r=>{const a=S.et[r.i]||(S.et[r.i]=[0,0,0,0,0,0,0]);[r.p,r.w,r.d,r.l,r.gf,r.ga,r.pts].forEach((v,k)=>a[k]+=v)});
  let b=null;for(const ci of L.clubs)for(const p of squad(ci))if(!b||p.st.g>b.st.g)b=p;if(b&&b.st.g)S.tsh.push([S.season,li,b.n,b.st.g,cn(b.club)])});
 if(S.cupw)for(const id in S.cupw)if(S.cupw[id]!=null&&!S.cuph.some(x=>x[0]===S.season&&x[1]===id))S.cuph.push([S.season,id,S.cupw[id]]);CPS.forEach(cp=>{if(S.EU[cp].win!=null)S.euh.push([S.season,cp,S.EU[cp].win])});
 squad(S.uc).forEach(p=>{if(!p.st.a)return;const g=S.cg[p.id]||(S.cg[p.id]={n:p.n,c:S.C[S.uc].n,a:0,g:0,as:0});g.n=p.n;g.a+=p.st.a;g.g+=p.st.g;g.as+=p.st.as})}
const lgvSeg=()=>`<div class="seg kb3">${[['tab','Tabelle'],['stat','Statistik'],['hist','Historie']].map(([k,l])=>`<button class="${(U.lgv||'tab')===k?'on':''}" data-act=lgv data-v=${k}>${l}</button>`).join('')}</div>`;
function statView(L){const pl=L.clubs.flatMap(i=>squad(i)),gp=Math.max(1,...L.clubs.map(i=>S.C[i].t.p)),row=(p,v,k)=>`<div class=br><span>${k+1}. ${esc(p.n)}</span><span class=mu>${esc(cn(p.club))}</span><b>${v}</b></div>`;
 const g=pl.filter(p=>p.st.g).sort((a,b)=>b.st.g-a.st.g||a.st.a-b.st.a).slice(0,15),as=pl.filter(p=>p.st.as).sort((a,b)=>b.st.as-a.st.as).slice(0,10),nt=pl.filter(p=>p.st.a>=Math.max(3,gp/2)).sort((a,b)=>b.st.r/b.st.a-a.st.r/a.st.a).slice(0,10),sc=pl.filter(p=>p.st.g+p.st.as).sort((a,b)=>b.st.g+b.st.as-a.st.g-a.st.as).slice(0,10);
 return `<h3>Torjäger</h3>${g.length?g.map((p,k)=>row(p,p.st.g,k)).join(''):'<p class=mu>Noch keine Tore.</p>'}<h3>Vorlagen</h3>${as.map((p,k)=>row(p,p.st.as,k)).join('')||'<p class=mu>–</p>'}<h3>Scorer (Tore + Vorlagen)</h3>${sc.map((p,k)=>row(p,p.st.g+p.st.as,k)).join('')||'<p class=mu>–</p>'}<h3>Beste Durchschnittsnote</h3>${nt.map((p,k)=>row(p,dec(p.st.r/p.st.a),k)).join('')||'<p class=mu>Noch zu wenige Spiele.</p>'}`}
function histView(L){const li=S.L.indexOf(L),ch=(S.chh||[]).filter(x=>x[1]===li).reverse(),ts=(S.tsh||[]).filter(x=>x[1]===li).reverse(),cnt={};ch.forEach(x=>cnt[x[2]]=(cnt[x[2]]||0)+1);
 const et=L.clubs.map(i=>[i,(S.et||{})[i]||[0,0,0,0,0,0,0]]).sort((a,b)=>b[1][6]-a[1][6]||(b[1][4]-b[1][5])-(a[1][4]-a[1][5]));
 return `<h3>Meister</h3>${ch.length?ch.map(x=>`<div class=br><span>${yy(x[0])}</span><span>${crest(x[2])} ${esc(S.C[x[2]].n)}</span><b>${cnt[x[2]]}×</b></div>`).join(''):'<p class=mu>Nach der ersten Saison stehen hier alle Meister.</p>'}
 ${ts.length?`<h3>Torschützenkönige</h3>${ts.map(x=>`<div class=br><span>${yy(x[0])}</span><span>${esc(x[2])} <small class=mu>${esc(x[4])}</small></span><b>${x[3]}</b></div>`).join('')}`:''}
 <h3>Ewige Tabelle (seit Spielbeginn)</h3><p class=mu>Alle Spiele der aktuellen Vereine in ihren Ligen, ohne die laufende Saison.</p><div class="tr th"><span>#</span><span>Verein</span><span>Sp</span><span>TD</span><span>Pkt</span></div>${et.map(([i,a],k)=>`<div class="tr${i===S.uc?' me':''}"><span>${k+1}</span><span class=tn>${crest(i)}${esc(S.C[i].n)}</span><span>${a[0]}</span><span>${a[4]-a[5]>0?'+':''}${a[4]-a[5]}</span><b>${a[6]}</b></div>`).join('')}`}
function meView(){p4Init();const R0=S.rec||{},h=S.h2h||{},cg={};for(const id in S.cg||{})cg[id]={...S.cg[id]};squad(S.uc).forEach(p=>{const g=cg[p.id]||(cg[p.id]={n:p.n,c:S.C[S.uc].n,a:0,g:0,as:0});g.a+=p.st.a;g.g+=p.st.g;g.as+=p.st.as});
 const tot=Object.values(h).reduce((s,x)=>s.map((v,k)=>v+x[k]),[0,0,0,0,0]),sp=tot[0]+tot[1]+tot[2],ms=r=>r?`${r.gf}:${r.ga} gegen ${esc(cn(r.o))} (${yy(r.s)})`:'–';
 const sc=Object.values(cg).filter(x=>x.g).sort((a,b)=>b.g-a.g).slice(0,10),opp=Object.entries(h).sort((a,b)=>(b[1][0]+b[1][1]+b[1][2])-(a[1][0]+a[1][1]+a[1][2])).slice(0,15),eu=(S.euh||[]).slice().reverse();
 return `<h3>Deine Bilanz als Trainer</h3><div class=grid>${[['Spiele',sp],['Siege',tot[0]],['Unentschieden',tot[1]],['Niederlagen',tot[2]],['Tore',tot[3]+':'+tot[4]],['Siegquote',sp?Math.round(tot[0]/sp*100)+' %':'–']].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
 <h3>Rekorde</h3><div class=br><span>Höchster Sieg</span><b>${ms(R0.bigW)}</b></div><div class=br><span>Höchste Niederlage</span><b>${ms(R0.bigL)}</b></div><div class=br><span>Längste Siegesserie</span><b>${R0.bw||0} Spiele</b></div><div class=br><span>Längste Serie ohne Niederlage</span><b>${R0.bu||0} Spiele</b></div><div class=br><span>Zuschauerrekord</span><b>${R0.att?R0.att.n.toLocaleString('de-DE')+' gegen '+esc(cn(R0.att.o)):'–'}</b></div>
 <h3>Deine besten Torschützen</h3>${sc.length?sc.map((x,k)=>`<div class=br><span>${k+1}. ${esc(x.n)} <small class=mu>${esc(x.c)}</small></span><span class=mu>${x.a} Sp.</span><b>${x.g}</b></div>`).join(''):'<p class=mu>Noch keine Tore.</p>'}
 <h3>Bilanz gegen Gegner</h3>${opp.length?opp.map(([o,x])=>`<div class=br><span>${crest(+o)} ${esc(cn(+o))}</span><span class=mu>${x[0]}-${x[1]}-${x[2]}</span><b>${x[3]}:${x[4]}</b></div>`).join(''):'<p class=mu>Noch keine Spiele.</p>'}
 ${eu.length?`<h3>Europapokalsieger</h3>${eu.map(x=>`<div class=br><span>${yy(x[0])}</span><span>${esc(CPN[x[1]])}</span><b>${esc(cn(x[2]))}</b></div>`).join('')}`:''}`}

function vLiga(){const sel=U.lsel||String(S.C[S.uc].lg),eu=`<optgroup label="Europapokal">${CPS.map(cp=>`<option value=${cp}${sel===cp?' selected':''}>${CPN[cp]}</option>`).join('')}<option value=cq${sel==='cq'?' selected':''}>Qualifikation</option><option value=uefa${sel==='uefa'?' selected':''}>UEFA-Wertung</option></optgroup><optgroup label="Du"><option value=me${sel==='me'?' selected':''}>Deine Bilanz & Rekorde</option></optgroup><optgroup label="Pokal"><option value=cup${sel==='cup'?' selected':''}>${esc(cupName(CO[lgOf(S.uc).co].id))}</option></optgroup>`;
 const lv=U.lgv||'tab',b=sel==='me'?meView():sel==='uefa'?uefaView():sel==='cup'?cupView():sel==='cq'?qualiView():CPS.includes(sel)?euroView(sel):leagueView(S.L[+sel]);
 return `<section class=card><h2>Wettbewerbe · ${yy(S.season)}</h2>${lgSelect('lsel',sel).replace('</select>',eu+'</select>')}${b}</section>`}
function trow(r,k,cls){return `<div class="tr${r.i===S.uc?' me':''}"><span class="${cls||''}">${k+1}</span><span class=tn>${crest(r.i)}${esc(S.C[r.i].n)}</span><span>${r.p}</span><span>${r.gf-r.ga>0?'+':''}${r.gf-r.ga}</span><b>${r.pts}</b></div>`}
const thead=`<div class="tr th"><span>#</span><span>Verein</span><span>Sp</span><span>TD</span><span>Pkt</span></div>`;
function leagueView(L){const co=CO[L.co],n=L.clubs.length,seg=[['tab','Tabelle'],['sp','Spieltage'],['tor','Statistik'],['hist','Historie']];let b='';if(isOff(L.co)&&U.lg!=='hist')b+=`<p class=t-w>Diese Liga wird am Saisonende berechnet. Ergebnisse und Statistiken gibt es dann.</p>`;
 if(U.lg==='tab'){b+='';const t=ltable(L),dn=downN(L),un=upN(L),sl=slots(L),z=k=>L.tier===1&&k<sl.cl?'z1':L.tier===1&&k<sl.eu?'z2':k<un?'z1':dn&&k>=n-dn?'z4':'';
  b+=`<div class=tbl>${thead}${t.map((r,k)=>trow(r,k,z(k))).join('')}</div><p class=mu>${[L.tier===1&&sl.cl?`Platz 1–${sl.cl} Champions League`:'',L.tier===1&&sl.eu>sl.cl?`bis Platz ${sl.eu} Europapokal (teils über die Qualifikation)`:'',un?`die ersten ${un} steigen auf`:'',dn?`die letzten ${dn} steigen ab`:''].filter(Boolean).join(' · ')||'Kein Auf- oder Abstieg in dieser Liga'}</p>`}
 else if(U.lg==='sp'){const played=L.ev.filter(e=>e<S.ev).length,md=cl(U.lgmd<0?Math.min(played,L.fx.length-1):U.lgmd,0,L.fx.length-1);U.lgmd=md;
  b+=`<div class=mdnav><button class="btn s" data-act=lgmd data-v=-1 aria-label="Vorheriger Spieltag">‹</button><b>${md+1}. Spieltag · ${fd(evDate(L.ev[md]))}</b><button class="btn s" data-act=lgmd data-v=1 aria-label="Nächster Spieltag">›</button></div>${L.fx[md].map(f=>f.gl&&f.hg!=null?resRow(f):`<div class="fx${f.h===S.uc||f.a===S.uc?' me':''}"><span class=fh>${esc(S.C[f.h].n)}</span><b>${f.hg==null?'–:–':f.hg+':'+f.ag}</b><span>${esc(S.C[f.a].n)}</span></div>`).join('')}${L.fx[md].some(f=>f.gl)?'<p class=mu>Tippe auf ein Ergebnis für Torschützen und Noten.</p>':''}`}
 else if(U.lg==='tor')b+=statView(L);else if(U.lg==='hist')b+=histView(L);else{const top=L.clubs.flatMap(i=>squad(i)).filter(p=>p.st.g>0).sort((a,b)=>b.st.g-a.st.g||b.st.as-a.st.as).slice(0,20);
  b=top.length?`<div class=tbl><div class="tr t5 th"><span>#</span><span>Spieler</span><span>Verein</span><span>Tore</span><span>Vorl.</span></div>${top.map((p,k)=>`<div class="tr t5${p.club===S.uc?' me':''}"><span>${k+1}</span><span class=tn>${esc(p.n)}</span><span>${esc(S.C[p.club].s)}</span><b>${p.st.g}</b><span>${p.st.as}</span></div>`).join('')}</div><p class=mu>Tore aus allen Wettbewerben.</p>`:'<p class=mu>In dieser Saison ist noch kein Tor gefallen.</p>'}
 return `<div class="seg kb">${seg.map(([k,l])=>`<button class="${U.lg===k?'on':''}" data-act=lg data-v=${k}>${l}</button>`).join('')}</div>${b}`}
function uefaView(){const RL=rankList(),my=CO[lgOf(S.uc).co].id,ys=[4,3,2,1,0].map(k=>yy(S.season-1-k));
 const rows=RL.map((id,k)=>{const co=CO.find(c=>c.id===id),a=access(k+1),v=S.coef[id]||[];return `<div class="tr uf${id===my?' me':''}"><span class=${a.filter(x=>x==='cl').length>=4?'z1':a.filter(x=>x==='cl').length?'z2':''}>${k+1}</span><span class=tn>${esc(co.n)}</span><span>${a.filter(x=>x==='cl').length}+${a.filter(x=>x.startsWith('cl')).length-a.filter(x=>x==='cl').length}</span><span>${a.length}</span><b>${dec(coefSum(id))}</b></div>`}).join('');
 return `<p class=mu>Fünfjahreswertung wie bei der UEFA: Punkte aller Vereine eines Landes pro Saison (Sieg 2, Remis 1, in der Quali halbiert, Boni für Ligaphase und K.-o.-Runden), geteilt durch die Zahl der Starter. Die Rangliste bestimmt nach jeder Saison die Startplätze neu. Russland ist ausgeschlossen.</p><div class=tbl><div class="tr th uf"><span>#</span><span>Land</span><span>CL</span><span>EP</span><b>Pkt</b></div>${rows}</div><p class=mu>CL: feste Plätze + Quali-Plätze · EP: Europapokal-Plätze gesamt. Diese Saison bisher: ${esc(CO[lgOf(S.uc).co].n)} ${dec(S.cent&&S.cent[my]?(S.cpt[my]||0)/S.cent[my]:0)} Punkte.</p>`}
function cupView(){const id=CO[lgOf(S.uc).co].id,K=S.CUP&&S.CUP[id];if(!K)return '<p class=mu>Der Pokal startet mit der nächsten Saison.</p>';let b='';
 for(let r=0;r<K.nR;r++){const R0=K.rounds[r],di=S.cal.findIndex(c=>c.c===cupSlot(K,r)),nm=r===K.nR-1?'Finale':r===K.nR-2?'Halbfinale':r===K.nR-3?'Viertelfinale':(r+1)+'. Runde';b+=`<h3>${nm} · ${fd(evDate(di),0)}</h3>`;
  if(!R0){b+='<p class=mu>Wird nach der vorherigen Runde ausgelost.</p>';continue}const l=R0.slice().sort((x,y)=>((y.h===S.uc||y.a===S.uc)-(x.h===S.uc||x.a===S.uc)));b+=l.map(x=>`<div class="fx${x.h===S.uc||x.a===S.uc?' me':''}"><span class=fh>${esc(S.C[x.h].n)}</span><b>${x.hg==null?'–:–':x.hg+':'+x.ag+(x.pen?'*':'')}</b><span>${esc(S.C[x.a].n)}</span></div>`).join('');if(r===0&&K.bye.length)b+=`<p class=mu>${K.bye.length} Vereine steigen erst in Runde 2 ein.</p>`}
 return `<p class=mu>Alle ${S.L.filter(L=>CO[L.co].id===id).reduce((n,L)=>n+L.clubs.length,0)} Vereine des Landes, ein Spiel pro Runde, unterklassige Teams haben Heimrecht, bei Unentschieden Elfmeterschießen (*). Das Finale steigt nach dem letzten Ligaspieltag. Der Sieger bekommt einen Europapokal-Platz.${K.win!=null?' Sieger: <b>'+esc(cn(K.win))+'</b>':''}</p>${b}`}
function tieRow(t){const p1=t.l1.hg!=null,p2=t.l2.hg!=null,ax=p1?t.l1.hg+(p2?t.l2.ag:0):null,ay=p1?t.l1.ag+(p2?t.l2.hg:0):null,me=t.x===S.uc||t.y===S.uc;
 return `<div class="qt${me?' me':''}"><span class="qn${t.w===t.x?' wn':''}">${crest(t.x)}<span>${esc(S.C[t.x].n)}</span></span><b>${p1?ax+':'+ay+(t.l2.pen?'*':''):'–:–'}</b><span class="qn r${t.w===t.y?' wn':''}"><span>${esc(S.C[t.y].n)}</span>${crest(t.y)}</span><small>${[esc(CO[lgOf(t.x).co].n)+' – '+esc(CO[lgOf(t.y).co].n),p1?`Hinspiel ${t.l1.hg}:${t.l1.ag}`:'',p2?`Rückspiel ${t.l2.ag}:${t.l2.hg}`:''].filter(Boolean).join(' · ')}</small></div>`}
function qualiView(only){const Q=S.QU;if(!Q||!Q.P)return '<p class=mu>Die Qualifikation startet mit der nächsten Saison.</p>';const paths=only||Object.keys(QPN);let pa=paths.includes(U.qp)?U.qp:null;
 if(!pa){pa=paths.find(p=>Q.P[p].add.some(l=>l.includes(S.uc))||Q.P[p].r.some(r=>r.some(t=>t.x===S.uc||t.y===S.uc)))||paths[0]}
 const P=Q.P[pa];let b='';
 for(let r=0;r<4;r++){const T=P.r[r];if(!T.length&&!P.add[r].length&&!P.bye[r].length)continue;const d1=S.cal.findIndex(c=>c.q===2*r),d2=S.cal.findIndex(c=>c.q===2*r+1);b+=`<h3>${QN[r]}</h3><p class=mu>Hinspiel ${fd(evDate(d1),0)} · Rückspiel ${fd(evDate(d2),0)}</p>`;
  if(!T.length){b+=`<p class=mu>${P.add[r].length} Teams stehen schon fest. Wird nach der vorherigen Runde ausgelost.</p>`;continue}
  b+=T.slice().sort((a,b)=>(b.x===S.uc||b.y===S.uc)-(a.x===S.uc||a.y===S.uc)).map(tieRow).join('');if(P.bye[r].length)b+=`<p class=mu>Freilos: ${P.bye[r].map(i=>esc(cn(i))).join(', ')}</p>`}
 const info={clc:'Landesmeister ohne festen Startplatz. Die 4 Sieger der Play-offs erreichen die Ligaphase. Wer ausscheidet, rutscht in die Europa League oder Conference League.',cll:'Vizemeister und Dritte aus starken Ligen. Die 3 Sieger erreichen die Ligaphase, alle Verlierer ab Runde 3 spielen in der Europa League.',elm:'Sieger erreichen die Ligaphase der Europa League, Verlierer der 3. Runde spielen in der Conference-League-Quali weiter, Verlierer der Play-offs in der Ligaphase der Conference League.',ecm:'Sieger der Play-offs erreichen die Ligaphase der Conference League.'}[pa];
 return `<div class=seg>${paths.map(p=>`<button class="${p===pa?'on':''}" data-act=qp data-v=${p}>${QPN[p].replace('CL-Quali · ','')}</button>`).join('')}</div><p class=mu>${info} Hin- und Rückspiel, bei Gleichstand Elfmeterschießen (*).</p>${b}`}
function euroView(cp){const E=S.EU[cp],own={cl:['clc','cll'],el:['elm'],ecl:['ecm']}[cp];
 if(E.teams.length<36)return `<p class=mu>Die Ligaphase (36 Teams) wird nach den Qualifikations-Play-offs ausgelost (${fd(evDate(S.cal.findIndex(c=>c.q===QE-1)),0)}). Feste Startplätze: ${S.QU&&S.QU.d?S.QU.d[cp].length:'–'} Teams.</p>`+qualiView(own);
 const v=['lp','sp','ko','q'].includes(U.eg)?U.eg:'lp';let b='';
 if(v==='lp'){const t=lpTable(E);b=`<div class=tbl>${thead}${t.map((r,k)=>trow(r,k,k<8?'z1':k<24?'z2':'z4')).join('')}</div><p class=mu><span class=z1>■</span> Platz 1–8: direkt im Achtelfinale · <span class=z2>■</span> Platz 9–24: K.-o.-Play-offs · <span class=z4>■</span> ab Platz 25 ausgeschieden. Jedes Team hat ${E.md} verschiedene Gegner.</p>`}
 else if(v==='sp'){for(let k=0;k<E.md;k++){const m=E.rounds[k]||[],mi=m.filter(f=>f.h===S.uc||f.a===S.uc),sh=mi.length?mi:m.slice(0,4);b+=`<h3>${k+1}. Spieltag · ${fd(evDate(S.cal.findIndex(c=>c.e===k)),0)}</h3>${sh.map(f=>`<div class="fx${f.h===S.uc||f.a===S.uc?' me':''}"><span class=fh>${esc(S.C[f.h].n)}</span><b>${f.hg==null?'–:–':f.hg+':'+f.ag}</b><span>${esc(S.C[f.a].n)}</span></div>`).join('')}${!mi.length?`<p class=mu>… ${m.length-4} weitere Spiele</p>`:''}`}}
 else if(v==='ko'){for(let i=0;i<4;i++){const T=E.ko[i];b+=`<h3>${KN[i]} · ${fd(evDate(S.cal.findIndex(c=>c.e===8+2*i)),0)}</h3>`+(T?T.map(tieRow).join(''):'<p class=mu>Steht nach der vorherigen Runde fest.</p>')}
  const f=E.rounds[16];b+=`<h3>Finale · ${fd(evDate(S.cal.findIndex(c=>c.e===16)),0)}</h3>`+(f?f.map(x=>`<div class="fx${x.h===S.uc||x.a===S.uc?' me':''}"><span class=fh>${esc(S.C[x.h].n)}</span><b>${x.hg==null?'–:–':x.hg+':'+x.ag+(x.pen?'*':'')}</b><span>${esc(S.C[x.a].n)}</span></div>`).join(''):'<p class=mu>Steht nach dem Halbfinale fest.</p>')+`<p class=mu>Alle Runden mit Hin- und Rückspiel, das Finale auf neutralem Platz. * nach Elfmeterschießen.${E.win!=null?' Sieger: <b>'+esc(cn(E.win))+'</b>':''}</p>`}
 else b=qualiView(own);
 return `<div class=seg>${[['lp','Tabelle'],['sp','Spiele'],['ko','K.-o.-Runde'],['q','Quali']].map(([x,l])=>`<button class="${v===x?'on':''}" data-act=eg data-v=${x}>${l}</button>`).join('')}</div>${b}`}
// ===== Paket 3: Scouting, Beobachtung, Leihen, Kaderplanung =====
const SCN=['Kurt Albers','Jens Roloff','Miguel Sanz','Pieter de Groot','Luca Ferri','Tomasz Nowak','Erik Lund','Hakan Demir','Ivan Petrov','Marc Dubois','Sean Murphy','Ole Hansen','Dario Kovač','Rui Costa Silva','Bjarni Jónsson','Stefan Krämer'];
function scInit(){if(!S.sco){const h=CO[lgOf(S.uc).co].id;S.sco=[{n:pick(SCN),q:2,reg:h,wage:scWage(2)}]}if(!S.sl)S.sl=[];if(!S.kn)S.kn={};if(!S.scp)scPool()}
const scWage=q=>Math.round(Math.max(3e4,scl()*0.0018*q*q)/5e3)*5e3;
function scPool(){const used=new Set((S.sco||[]).map(s=>s.n));S.scp=[...SCN].filter(n=>!used.has(n)).sort(()=>R()-.5).slice(0,4).map(n=>{const q=ri(1,5);return{n,q,wage:scWage(q)}})}
function kn(p){if(p.club===S.uc)return 100;const k=S.kn&&S.kn[p.id];if(k!=null)return k;const f=Math.max(0,(p.ovr-70)*5);if(p.club<0)return Math.min(100,25+f);const L=S.C[p.club].lg;return Math.min(100,(L===S.C[S.uc].lg?80:S.L[L].co===lgOf(S.uc).co?35:15)+f)}
function ovR(p){const k=kn(p);if(k>=100)return[p.ovr,p.ovr];const w=Math.max(1,Math.round((100-k)/12)),off=((+p.id*7919)%(2*w+1))-w,c=p.ovr+Math.round(off/2);return[Math.max(30,c-w),Math.min(99,c+w)]}
const ovS=p=>{const[a,b]=ovR(p);return a===b?String(a):a+'–'+b};
const ovM=p=>{const[a,b]=ovR(p);return(a+b)/2};
const potKnown=p=>kn(p)>=60;
const SCPAR=3;
function scNeed(k,q){return Math.max(2,(2+(100-k)/11)*(1.25-0.125*q))}
function scQueue(){scInit();if(!S.scj)S.scj={};const open=S.sl.filter(id=>S.P[id]&&kn(S.P[id])<100);const n=Math.max(1,S.sco.length)*SCPAR;return{open,act:open.slice(0,n)}}
function scLeft(p){const{open,act}=scQueue();const i=act.indexOf(p.id);if(i<0)return open.includes(p.id)?-1:0;const sc=S.sco[Math.floor(i/SCPAR)]||S.sco[0],j=S.scj[p.id];const need=j?j.need:scNeed(kn(p),sc?sc.q:2);return Math.max(1,Math.ceil(need-(j?j.d:0)))}
function scoutStep(days=3){scInit();if(!S.scj)S.scj={};S.sl=S.sl.filter(id=>S.P[id]&&S.P[id].club!==S.uc);
 for(const id in S.scj)if(!S.sl.includes(+id))delete S.scj[id];
 const{act}=scQueue();act.forEach((id,i)=>{const p=S.P[id],sc=S.sco[Math.floor(i/SCPAR)]||S.sco[0],q=sc?sc.q:2;let j=S.scj[id];if(!j)j=S.scj[id]={k0:kn(p),need:scNeed(kn(p),q)*(0.85+R()*0.3),d:0};
  j.d+=days;const nk=j.d>=j.need?100:Math.min(99,j.k0+(100-j.k0)*j.d/j.need);S.kn[id]=Math.round(nk);if(nk>=100){delete S.scj[id];scReport(p)}});
 S.sco.forEach(s=>{if(R()>=0.009*s.q)return;const mb=base(S.C[S.uc].rep),cs=Object.values(S.P).filter(p=>p.club!==S.uc&&p.ln==null&&p.age<=23&&p.pot>=mb+2&&!S.sl.includes(p.id)&&(s.reg==='ALL'?R()<0.15:(p.club>=0?S.L[S.C[p.club].lg].co===CO.findIndex(c=>c.id===s.reg):false)));
  if(!cs.length)return;cs.sort((a,b)=>b.pot-a.pot);const p=pick(cs.slice(0,8));S.sl.push(p.id);S.kn[p.id]=Math.max(kn(p),45+s.q*9);if(!p.chr)p.chr=pick(Object.keys(CHR));
  msg('Scout entdeckt Talent',`${s.n} empfiehlt ${p.n} (${DPN[dpOf(p)]}, ${p.age} J., ${cn(p.club)}). Geschätzte Stärke ${ovS(p)}${potKnown(p)?', großes Potenzial':''}. Er steht jetzt auf deiner Beobachtungsliste.`,'news')})}
function scReport(p){if(!p.chr)p.chr=pick(Object.keys(CHR));const ps=p.pot>=86?5:p.pot>=79?4:p.pot>=72?3:p.pot>=65?2:1,mb=base(S.C[S.uc].rep),fit=p.ovr>=mb+3?'wäre sofort eine Verstärkung':p.ovr>=mb-3?'passt ins Team':p.pot>=mb+3?'ist ein Talent für die Zukunft':'ist eher nicht gut genug';
 msg('Scoutbericht',`${p.n} (${DPN[dpOf(p)]}, ${p.age} J., ${cn(p.club)}): Stärke ${p.ovr}, Potenzial ${'★'.repeat(ps)}${'☆'.repeat(5-ps)}, Charakter: ${CHR[p.chr]}. Fazit: ${fit}. Marktwert ${fm(val(p))}.`,'news')}
function slToggle(id){scInit();const i=S.sl.indexOf(id);if(i>=0)S.sl.splice(i,1);else S.sl.push(id)}
function scHire(i){scInit();const s=S.scp[i];if(!s||S.sco.length>=3)return;S.sco.push({n:s.n,q:s.q,reg:'ALL',wage:s.wage});S.scp.splice(i,1);msg('Scout eingestellt',`${s.n} gehört jetzt zu deinem Scouting-Team. Gib ihm unter Markt → Scouts eine Region.`,'news')}
function scFire(i){scInit();const s=S.sco[i];if(!s)return;const k=Math.round(s.wage*0.5);S.C[S.uc].bal-=k;S.fin.wages+=k;S.sco.splice(i,1)}
const scYear=()=>(S.sco||[]).reduce((s,x)=>s+x.wage,0);
// Leihen
const loanFee=p=>{const v=val(p)*0.06,st=v>=1e6?5e4:v>=1e5?5e3:1e3;return Math.round(v/st)*st};
function loanIn(pid){const p=S.P[pid],c=S.C[S.uc],say=t=>{const r=document.getElementById('lres');if(r)r.innerHTML=t};
 if(!winOpen())return say('Das Transferfenster ist geschlossen.');if(p.club<0||p.club===S.uc||p.ln!=null)return;if(squad(S.uc).length>=KMAX)return say('Dein Kader ist voll.');
 const from=p.club,fc=S.C[from],st=fc.line.includes(pid),n=S.neg[pid]||(S.neg[pid]={k:1,tries:0,will:null});if(n.lt)return say(`${esc(fc.n)} hat schon abgelehnt.`);
 const fee=loanFee(p);if(fee>canSpend())return say('Dafür reicht dein Kontostand nicht.');
 const ok=(!st||p.age<=21&&R()<0.4)&&c.rep>=fc.rep-14&&p.age<=29;if(!ok){n.lt=1;save();return say(`${esc(fc.n)} lehnt ab. ${st?'Er ist Stammspieler und wird gebraucht.':'Der Spieler möchte nicht zu einem so kleinen Verein.'}`)}
 c.bal-=fee;S.fin.buys+=fee;fc.bal+=fee;const j=fc.line.indexOf(pid);if(j>=0)fc.line[j]=null;p.ln=from;p.lnt=S.season;setClub(p,S.uc);p.lst=0;p.mor=Math.max(p.mor,72);delete S.neg[pid];if(!p.chr)p.chr=pick(Object.keys(CHR));quickPick(from);
 msg('Leihgeschäft perfekt',`${p.n} kommt bis Saisonende von ${fc.n}. Leihgebühr ${fm(fee)}, du zahlst sein Gehalt (${fm(p.wage)} pro Jahr).`,'news');save();render();sheetPlayer(pid)}
function loanOut(pid){const p=S.P[pid],c=S.C[S.uc],say=t=>{const r=document.getElementById('lres');if(r)r.innerHTML=t};if(!winOpen())return say('Das Transferfenster ist geschlossen.');if(p.ln!=null)return;
 const co=lgOf(S.uc).co,cs=S.C.map((x,i)=>i).filter(i=>i!==S.uc&&base(S.C[i].rep)>=p.ovr-9&&base(S.C[i].rep)<=p.ovr+1&&squad(i).length<28);if(!cs.length)return say('Kein Verein will ihn ausleihen.');
 const home=cs.filter(i=>S.L[S.C[i].lg].co===co),to=pick(home.length&&R()<0.7?home:cs);p.ln=S.uc;p.lnt=S.season;const j=c.line.indexOf(pid);if(j>=0)c.line[j]=null;setClub(p,to);p.lst=0;quickPick(to);
 msg('Spieler verliehen',`${p.n} spielt bis Saisonende auf Leihbasis bei ${S.C[to].n} (${lgOf(to).n}). Der Verein zahlt sein Gehalt.`,'news');closeSheet();save();render()}
function loanReturns(){for(const id in S.P){const p=S.P[id];if(p.ln==null||p.lnt>S.season)continue;const back=p.ln;if(p.club===S.uc){const j=S.C[S.uc].line.indexOf(p.id);if(j>=0)S.C[S.uc].line[j]=null;msg('Leihe beendet',`${p.n} kehrt zu ${S.C[back].n} zurück.`,'news')}
 else if(back===S.uc)msg('Leihspieler zurück',`${p.n} kehrt von ${cn(p.club)} zurück (${p.st.a} Spiele, ${p.st.g} Tore, Stärke jetzt ${p.ovr}).`,'news');
 else{const j=S.C[p.club].line.indexOf(p.id);if(j>=0)S.C[p.club].line[j]=null}setClub(p,back);p.ln=null;p.lnt=null}}
// Ansichten
const mvSeg=()=>`<div class="seg kb3">${[['mk','Markt'],['sl','Beobachtung'],['sc','Scouts']].map(([k,l])=>`<button class="${(U.mv||'mk')===k?'on':''}" data-act=mv data-v=${k}>${l}</button>`).join('')}</div>`;
function vBeob(){scInit();const L=S.sl.map(id=>S.P[id]).filter(Boolean);
 return `<section class=card><h2>Beobachtungsliste</h2><p class=mu>Jeder Scout beobachtet bis zu 3 Spieler gleichzeitig. Weitere warten in der Reihenfolge der Liste. Unbekannte Spieler aus dem Ausland dauern etwa 1–1,5 Wochen, halb bekannte etwa eine Woche, fast bekannte ein paar Tage. Bessere Scouts sind schneller. Bei 100 % bekommst du einen Scoutbericht. Spieler fügst du über ihr Profil hinzu.</p>
 ${L.length?`<div class=list>${L.map(p=>`<div class=slr>${prow(p,0,p.club>=0?S.C[p.club].n:'Vereinslos')}<span class=bar><i style="width:${kn(p)}%;background:var(--ok)"></i></span><small class=mu>Bekannt: ${kn(p)} %${kn(p)<100?(l=>l>0?` · fertig in ca. ${l} ${l===1?'Tag':'Tagen'}`:' · wartet auf freien Scout')(scLeft(p)):''}</small></div>`).join('')}</div>`:'<p>Noch niemand auf der Liste.</p>'}</section>`}
function vScouts(){scInit();const rg=[['ALL','Weltweit'],...[...CO].sort((a,b)=>a.n.localeCompare(b.n,'de')).map(c=>[c.id,c.n])];
 return `<section class=card><h2>Dein Scouting-Team</h2><p class=mu>Bis zu 3 Scouts. Jeder sucht in seiner Region nach Talenten und hilft beim Beobachten. Bessere Scouts (mehr Sterne) arbeiten schneller und finden mehr. Kosten: ${fm(scYear())} pro Jahr.</p>
 ${S.sco.map((s,i)=>`<div class=fac><div class=fh2><b>${esc(s.n)}</b><span class=stars>${'★'.repeat(s.q)}${'☆'.repeat(5-s.q)}</span></div><p class=mu>${fm(s.wage)} pro Jahr</p><label class=fl>Region<select data-ch=screg data-i=${i} aria-label="Region">${rg.map(([v,l])=>`<option value=${v}${s.reg===v?' selected':''}>${esc(l)}</option>`).join('')}</select></label><button class="btn s" data-act=scf data-v=${i}>Entlassen (${fm(s.wage*0.5)})</button></div>`).join('')}</section>
 <section class=card><h2>Freie Scouts</h2><p class=mu>Neue Kandidaten gibt es jede Saison.</p>${S.scp.length?S.scp.map((s,i)=>`<div class=fac><div class=fh2><b>${esc(s.n)}</b><span class=stars>${'★'.repeat(s.q)}${'☆'.repeat(5-s.q)}</span></div><p class=mu>${fm(s.wage)} pro Jahr</p><button class="btn s" data-act=sch data-v=${i} ${S.sco.length>=3?'disabled':''}>Einstellen</button></div>`).join(''):'<p>Keine Kandidaten.</p>'}</section>`}
function vPlan(){const sq=squad(S.uc),G=[['Tor',['TW']],['Abwehr',['IV','AV']],['Mittelfeld',['DM','ZM','OM']],['Angriff',['FL','ST']]],avg=sq.map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11).reduce((s,x)=>s+x,0)/11;
 const exp=sq.filter(p=>p.con<=1&&p.ln==null),old=sq.filter(p=>p.age>=32),out=squad(-1).length?Object.values(S.P).filter(p=>p.ln===S.uc&&p.club!==S.uc):[];
 const need=POS.filter(ps=>{const x=sq.filter(p=>p.pos===ps).sort((a,b)=>b.ovr-a.ovr);return x.length<NEED[ps]+1||(x[NEED[ps]-1]||{ovr:0}).ovr<avg-6});
 return `<section class=card><h2>Kaderplanung</h2><div class=grid>${[['Spieler',sq.length+' / '+KMAX],['Ø Stärke Top 11',Math.round(avg)],['Ø Alter',dec(sq.reduce((s,p)=>s+p.age,0)/Math.max(1,sq.length))],['Verträge enden',exp.length]].map(([a,b])=>`<div><small>${a}</small><b>${b}</b></div>`).join('')}</div>
 ${need.length?`<p class=t-w>Verstärkung empfohlen: ${need.map(x=>PN[x]).join(', ')}</p>`:'<p class=t-g>Alle Positionen gut besetzt.</p>'}
 ${exp.length?`<p class=mu>Verträge laufen nach dieser Saison aus: ${exp.map(p=>esc(p.n)).join(', ')}. Verlängere rechtzeitig, sonst gehen sie ablösefrei.</p>`:''}${old.length?`<p class=mu>32 Jahre oder älter: ${old.map(p=>esc(p.n)).join(', ')}.</p>`:''}${out.length?`<p class=mu>Verliehen: ${out.map(p=>esc(p.n)+' ('+esc(cn(p.club))+')').join(', ')}.</p>`:''}</section>
 ${G.map(([g,ps])=>{const x=sq.filter(p=>ps.includes(p.pos)).sort((a,b)=>b.ovr-a.ovr);return `<section class=card><h2>${g} (${x.length})</h2><div class=list>${x.map(p=>`<button class=prow data-act=pl data-id=${p.id}><span class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</span><span class=pm><b>${esc(p.n)}</b><small>${p.age} J. · ${p.ln!=null?'Leihe bis '+yy(p.lnt):'bis '+(S.season+p.con)}${p.con<=1&&p.ln==null?' · <span class=t-r>läuft aus</span>':''}${p.age>=32?' · <span class=t-w>alt</span>':''}${p.age<=21&&p.pot>=p.ovr+8?' · <span class=t-g>Talent</span>':''}</small></span><span class=ov>${p.ovr}</span></button>`).join('')}</div></section>`}).join('')}`}

function vMarkt(){scInit();const v=U.mv||'mk';return mvSeg()+(v==='sl'?vBeob():v==='sc'?vScouts():vMarkt0())}
const MFD={lng:false,na:'',amin:'',amax:'',smin:'',smax:'',tal:'',vmin:'',vmax:'',gmax:'',vs:'',ts:'',co:'',fit:false,real:true,stamm:false};
const potStars=p=>starsOf(p.pot);
function potR(p){const k=kn(p);if(k>=100)return[p.pot,p.pot];const w=Math.max(2,Math.round((100-k)/7)),off=((+p.id*104729)%(2*w+1))-w,c=p.pot+Math.round(off/2),lo=Math.max(ovR(p)[0],c-w);return[lo,Math.max(lo,Math.min(99,c+w))]}
const potM=p=>{const[a,b]=potR(p);return Math.round((a+b)/2)};
const stTx=v=>String(v).replace('.',',');
function potShow(p,big){if(potKnown(p))return `<span class=stars>${starHTML(p.pot)}</span>`;return big?'<small class=stxr>Talent unbekannt</small>':''}
let NAL=null;const naList=()=>NAL||(NAL=[...new Set(Object.values(S.P).map(p=>p.na).filter(Boolean))].sort());
function willGap(p){const c=S.C[S.uc],mr=S.mr??cl(c.rep-30,20,60),me=c.rep+(mr-50)/10,q=p.ovr-base(c.rep);
 if(q>9)return 99;if(p.club===-1){const lf=lngFit(p,S.uc),co=CO[lgOf(S.uc).co],fo=p.na&&p.na!==co.id;return -2+Math.max(0,q)*0.5+(lf===2?-1:lf===1?1:4)+(fo&&co.m<0.25?1.5:0)+(fo&&p.age<=25&&q>2?1:0)}
 const fc=S.C[p.club],sameCo=S.L[fc.lg].co===S.L[c.lg].co,sq=squad(p.club).map(x=>x.ovr).sort((a,b)=>b-a),rk=sq.indexOf(p.ovr),fringe=rk>=16||(fc.line&&!fc.line.includes(p.id)&&rk>=12);
 ipInit();let g=sameCo?fc.rep-me:(fc.ip+2)-(c.ip+(mr-50)/10);{const lf=lngFit(p,S.uc);if(!sameCo)g+=lf===2?-2:lf===1?1:4}g+=fringe?-4:fc.line&&fc.line.includes(p.id)?3:0;if(q>4)g+=q-4;return g}
const willChance=p=>{const g=willGap(p);return g<=0?1:g>=8?0:(8-g)/8*0.75};
const realOK=p=>willChance(p)>=0.3;
function vMarkt0(){const F=U.mf||(U.mf={...MFD}),q=U.mq.trim().toLowerCase(),lg=U.mlg,N=x=>x===''||x==null?null:pNum(x),amin=N(F.amin),amax=N(F.amax),smin=N(F.smin),smax=N(F.smax),tal=N(F.tal),vmin=N(F.vmin),vmax=N(F.vmax),gmax=N(F.gmax),co=F.co===''?null:+F.co;
 let all=Object.values(S.P).filter(p=>{if(p.club===S.uc||p.club<-1)return false;
  if(U.mpos&&dpOf(p)!==U.mpos&&!altOf(p).some(g=>dAlt(p,g)===U.mpos)&&!(DG[U.mpos]==null&&p.pos===U.mpos))return false;
  if(lg!==''&&!(lg==='fa'?p.club===-1:p.club>=0&&S.C[p.club].lg===+lg))return false;
  if(co!=null&&!(p.club>=0&&S.L[S.C[p.club].lg].co===co))return false;
  if(q&&!p.n.toLowerCase().includes(q))return false;
  if(F.na&&p.na!==F.na)return false;
  if(amin!=null&&p.age<amin||amax!=null&&p.age>amax)return false;
  const o=ovM(p);if(smin!=null&&o<smin||smax!=null&&o>smax)return false;
  if(tal!=null&&!(potKnown(p)&&starsOf(p.pot)>=tal))return false;
  const v=val(p);if(vmin!=null&&v<vmin*MU()||vmax!=null&&v>vmax*MU())return false;
  if(gmax!=null&&p.wage>gmax*MU())return false;
  if(F.vs==='aus'&&!(p.club>=0&&p.con<=1))return false;if(F.vs==='lang'&&!(p.con>=3))return false;
  if(F.ts==='lst'&&!p.lst)return false;if(F.ts==='fa'&&p.club!==-1)return false;if(F.ts==='kauf'&&p.club===-1)return false;
  if(F.fit&&(p.inj||p.sus))return false;if(F.lng&&lngFit(p,S.uc)<2)return false;if(F.real&&!realOK(p))return false;
  if(F.stamm&&!(p.club>=0&&!S.C[p.club].line.includes(p.id)))return false;
  return true});
 all.sort({ovr:(a,b)=>ovM(b)-ovM(a),val:(a,b)=>val(a)-val(b),age:(a,b)=>a.age-b.age,pot:(a,b)=>(potKnown(b)?b.pot:0)-(potKnown(a)?a.pot:0),wage:(a,b)=>a.wage-b.wage}[U.msort]);const n=all.length;all=all.slice(0,60);
 const mine=squad(S.uc).filter(p=>p.lst),sel=(k,opts)=>`<select data-ch=${k} aria-label="${k}">${opts.map(([v,l])=>`<option value="${v}"${U[k]===v?' selected':''}>${l}</option>`).join('')}</select>`;
 const fs=(k,opts)=>`<select data-ch=mf data-k=${k}>${opts.map(([v,l])=>`<option value="${v}"${String(F[k])===String(v)?' selected':''}>${l}</option>`).join('')}</select>`,
  fn=(k,ph,mn,mx,st=1)=>`<input type=text inputmode=decimal autocomplete=off data-ch=mf data-k=${k} placeholder="${ph}" value="${esc(F[k])}">`,
  fc=(k,l)=>`<label class=fck><input type=checkbox data-ch=mf data-k=${k}${F[k]?' checked':''}><span>${l}</span></label>`;
 const act=Object.keys(MFD).filter(k=>F[k]!==MFD[k]).length+(U.mpos?1:0)+(lg!==''?1:0)+(q?1:0);
 const coIdx=COO;
 const panel=`<div class=mfp>
  <h3>Allgemein</h3><div class=mfg>
   <label>Name<input data-ch=mq type=search placeholder="Spielername" value="${esc(U.mq)}"></label>
   <label>Nationalität${fs('na',[['','Alle'],...naList().map(x=>[x,x])])}</label>
   <label>Alter<span class=mm>${fn('amin','von',15,45)}${fn('amax','bis',15,45)}</span></label>
   <label>Stärke<span class=mm>${fn('smin','von',30,99)}${fn('smax','bis',30,99)}</span></label>
   <label>Talent (mind.)<span class=rst>${(()=>{const tv=F.tal===''||F.tal==null?0:+F.tal;return [1,2,3,4,5].map(k=>`<span class="rs${k<=tv?' on':k-0.5===tv?' half':''}">★<button type=button class=rh1 data-act=mtal data-v=${k-0.5} aria-label="${String(k-0.5).replace('.',',')} Sterne"></button><button type=button class=rh2 data-act=mtal data-v=${k} aria-label="${k} Sterne"></button></span>`).join('')+`<small class=rsv>${tv?String(tv).replace('.',',')+' ★ oder mehr':'egal'}</small>`})()}</span></label>
   <label>Position${sel('mpos',[['','Alle'],...DPS.map(p=>[p,p+' · '+DPN[p]])])}</label></div>
  <h3>Finanzen</h3><div class=mfg>
   <label>Marktwert (${MUL()})<span class=mm>${fn('vmin','von',0,300,0.1)}${fn('vmax','bis',0,300,0.1)}</span></label>
   <label>Gehalt bis (${MUL()}/Jahr)${fn('gmax','egal',0,50,0.1)}</label>
   <label>Vertrag${fs('vs',[['','Alle'],['aus','Läuft bald aus (≤ 1 Jahr)'],['lang','Langfristig (≥ 3 Jahre)']])}</label>
   <label>Transferstatus${fs('ts',[['','Alle'],['lst','Auf der Transferliste'],['fa','Vereinslos'],['kauf','Nur mit Verein']])}</label></div>
  <h3>Suchgebiet</h3><div class=mfg>
   <label>Land${fs('co',[['','Alle Länder'],...coIdx.map(i=>[String(i),CO[i].n])])}</label>
   <label>Liga${lgSelect('mlg',lg,`<option value=""${lg===''?' selected':''}>Alle Ligen</option><option value=fa${lg==='fa'?' selected':''}>Vereinslose</option>`)}</label></div>
  <div class=mfc>${fc('real','Nur realistische Transfers')}${fc('lng','Spricht '+LNG[clubLng(S.uc)[0]]+' oder eine Landessprache')}${fc('fit','Darf nicht verletzt sein')}${fc('stamm','Kein Stammspieler (günstiger)')}</div>
  <button class="btn s" data-act=mfr style="width:100%">Zurücksetzen</button></div>`;
 return `<section class=card><h2>Spieler suchen</h2><p class=mu>${winOpen()?'<b class=okt>Transferfenster offen.</b> Tippe auf einen Spieler, um zu bieten.':'Transferfenster geschlossen – du kannst Spieler beobachten, aber erst im nächsten Fenster kaufen.'} Kontostand: <b>${fm(S.C[S.uc].bal)}</b>${S.bud&&S.bud.lock?` · Sparkurs: noch <b>${fm(canSpend())}</b> ausgebbar`:''}</p>
 <div class=acts><button class="btn s" data-act=mfo>${U.mfo?'Filter ausblenden':'Filter'}${act?` (${act} aktiv)`:''}</button>${sel('msort',[['ovr','Nach Stärke'],['pot','Nach Talent'],['val','Nach Preis'],['wage','Nach Gehalt'],['age','Nach Alter']])}</div>
 ${U.mfo?panel:''}
 <p class=mu>${n} Spieler gefunden${n>60?', die besten 60 werden gezeigt':''}.</p><div class=list>${all.map(p=>prow(p,0,p.club>=0?S.C[p.club].n:'Vereinslos')).join('')}</div></section>
 ${mine.length?`<section class=card><h2>Deine Transferliste</h2><div class=list>${mine.map(p=>prow(p,0)).join('')}</div><p class=mu>Angebote landen im Posteingang.</p></section>`:''}`}
// ===== Paket 2: Stadion, Gelände, Fanartikel, Sponsoren =====
const FACN={tr:['Trainingszentrum','Spieler entwickeln sich schneller.'],yo:['Jugendinternat','Bessere und mehr Talente aus der eigenen Jugend.'],me:['Medizinische Abteilung','Verletzte werden schneller fit, weniger Trainingsverletzungen.'],sh:['Fanshops','Mehr Einnahmen durch Fanartikel.'],vip:['VIP-Logen','Zusätzliche Einnahmen bei jedem Heimspiel.']};
const FACMAX={tr:5,yo:5,me:5,sh:5,vip:4},MPF={Günstig:[0.85,1.04],Normal:[1,1],Teuer:[1.18,0.95]};
const SPN=['Nordwind Energie','Kraftwerk Versicherung','Bergland Brauerei','Helios Mobilfunk','Atlas Logistik','Vela Autohaus','Rheintal Bank','Polaris Reisen','Falkner Bau','Lumen Elektronik','Aurum Finanz','Stahlwerk Nord','Alpenquell','Merkur Handel','Orion Software','Kontor Hanse'];
const now=()=>(S.cal[Math.min(S.ev,S.cal.length-1)]||{t:Date.now()}).t;
const MU=()=>scl()<4e6?1e3:1e6,MUL=()=>MU()===1e3?'Tsd. €':'Mio. €',fmIn=v=>{const u=MU(),x=v/u;return String(u===1e3?Math.round(x):Math.round(x*100)/100).replace('.',',')};
const scl=()=>{const c=S.C[S.uc];return c.rep*c.rep*6000*ES(S.uc)**0.8};
function facInit(){const c=S.C[S.uc],l=cl(Math.round((c.rep-45)/10),1,5);S.fac={tr:l,yo:l,me:l,sh:Math.max(0,l-1),vip:Math.min(4,Math.max(0,l-1))};S.bq=[];S.mp='Normal';S.spo=null;sponOffers()}
function ensureFac(){if(!S.fac)facInit();if(!S.bq)S.bq=[];if(!S.soff&&!S.spo)sponOffers()}
function sponBase(){const c=S.C[S.uc];return (c.rep*2.2e5+Math.max(0,c.rep-80)**2*8e5)*ES(S.uc)*intF()}
function sponOffers(){const X=sponBase(),j=()=>0.92+R()*0.16,ns=[...SPN].sort(()=>R()-.5);
 S.soff=[{n:ns[0],b:X*1.15*j(),bo:0,y:1},{n:ns[1],b:X*j(),bo:X*0.3*j(),y:2},{n:ns[2],b:X*0.82*j(),bo:X*0.65*j(),y:3}].map(o=>({...o,b:Math.round(o.b/1e4)*1e4,bo:Math.round(o.bo/1e4)*1e4}))}
function sponPick(i){const o=S.soff&&S.soff[i];if(!o||S.spo)return;S.spo={n:o.n,b:o.b,bo:o.bo,to:S.season+o.y-1};S.soff=null;S.board.conf=Math.min(100,S.board.conf+1);msg('Sponsorvertrag unterschrieben',`${o.n} ist neuer Hauptsponsor: ${fm(o.b)} pro Saison${o.bo?` plus ${fm(o.bo)} Prämie, wenn das Saisonziel erreicht wird`:''}, Laufzeit bis ${yy(S.spo.to)}.`,'news')}
function facCost(k){const lv=S.fac[k];return Math.round(scl()*({tr:0.12,yo:0.1,me:0.08,sh:0.035,vip:0.07}[k])*(lv+1)/1e5)*1e5}
const facWeeks=k=>({tr:10,yo:10,me:6,sh:3,vip:8}[k])+S.fac[k]*2;
const seatCost=()=>(900+S.C[S.uc].rep*30)*cl(mm(S.uc),0.08,1.4);
const STX=[[2000,8],[5000,14],[10000,22]];
const building=k=>S.bq.find(q=>q.k===k);
function build(k,v){ensureFac();const c=S.C[S.uc];if(building(k))return;let cost,wk,add=0;
 if(k==='cap'){const s=STX.find(x=>x[0]===+v);if(!s||c.cap+s[0]>100000)return;add=s[0];cost=Math.round(add*seatCost()/1e5)*1e5;wk=s[1]}
 else{if(S.fac[k]>=FACMAX[k])return;cost=facCost(k);wk=facWeeks(k)}
 if(c.bal<cost)return;c.bal-=cost;S.fin.bau=(S.fin.bau||0)+cost;S.bq.push({k,add,d:now()+wk*7*864e5});
 msg('Bauprojekt gestartet',k==='cap'?`Der Ausbau von ${c.stad} um ${add.toLocaleString('de-DE')} Plätze hat begonnen (${fm(cost)}). Während der Bauzeit von etwa ${wk} Wochen fehlen 10 % der Plätze.`:`${FACN[k][0]}: Ausbau auf Stufe ${S.fac[k]+1} hat begonnen (${fm(cost)}, etwa ${wk} Wochen).`,'news')}
function buildStep(t){const c=S.C[S.uc];S.bq=S.bq.filter(q=>{if(t<q.d)return true;
 if(q.k==='cap'){c.cap+=q.add;msg('Stadionausbau fertig',`${c.stad} fasst jetzt ${c.cap.toLocaleString('de-DE')} Zuschauer.`,'news')}else{S.fac[q.k]++;msg('Bauprojekt fertig',`${FACN[q.k][0]} ist jetzt auf Stufe ${S.fac[q.k]}.`,'news')}
 S.board.conf=Math.min(100,S.board.conf+1);return false})}
const effCap=()=>Math.round(S.C[S.uc].cap*(building('cap')?0.9:1));
function merchYear(){return (scl()*0.1+Math.max(0,S.C[S.uc].rep-80)**2*1.5e5)*intF()*MPF[S.mp||'Normal'][0]*(1+0.12*S.fac.sh)*fanF()}
function upkYear(){const f=S.fac;return scl()*0.005*(f.tr+f.yo+f.me+f.sh*0.5+f.vip*0.5)}
const vipGame=()=>scl()*0.03*S.fac.vip/17;
const wl=t=>Math.max(1,Math.ceil((t-now())/7/864e5));
const lvd=(l,m)=>`<span class=lvd>${Array.from({length:m},(_,i)=>`<i class=${i<l?'on':''}></i>`).join('')}</span>`;
function facRow(k){const f=S.fac,c=S.C[S.uc],q=building(k),cost=f[k]<FACMAX[k]?facCost(k):0;
 return `<div class=fac><div class=fh2><b>${FACN[k][0]}</b>${lvd(f[k],FACMAX[k])}</div><p class=mu>${FACN[k][1]}</p>${q?`<p class=t-w>Im Bau · fertig in ca. ${wl(q.d)} ${wl(q.d)>1?'Wochen':'Woche'}</p>`:f[k]>=FACMAX[k]?'<p class=t-g>Höchste Stufe erreicht</p>':`<button class="btn s" data-act=build data-k=${k} ${c.bal<cost?'disabled':''}>Auf Stufe ${f[k]+1} ausbauen · ${fm(cost)} · ${facWeeks(k)} Wochen</button>`}</div>`}
function vStad(){const c=S.C[S.uc],q=building('cap'),sc=seatCost();
 return `<section class=card><h2>${esc(c.stad)}</h2><div class=grid>${[['Plätze',c.cap.toLocaleString('de-DE')],['Zuletzt',S.att?S.att.toLocaleString('de-DE'):'–'],['Auslastung',S.att?Math.round(S.att/effCap()*100)+' %':'–'],['VIP-Logen','Stufe '+S.fac.vip]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>
 <label class=fl>Ticketpreis (€)<input type=text inputmode=decimal autocomplete=off id=price value="${S.price}" data-ch=price></label><p class=mu>Teure Tickets bringen mehr pro Zuschauer, aber weniger Fans kommen. Gegen große Gegner und im Europapokal kommen mehr.</p>
 <h3>Ausbau</h3>${q?`<p class=t-w>Ausbau um ${q.add.toLocaleString('de-DE')} Plätze läuft · fertig in ca. ${wl(q.d)} Wochen. Bis dahin fehlen 10 % der Plätze.</p>`:c.cap>=100000?'<p class=t-g>Maximale Größe erreicht</p>':`<div class=tkg>${STX.filter(s=>c.cap+s[0]<=100000).map(([n,w])=>{const cost=Math.round(n*sc/1e5)*1e5;return `<button class="btn s" data-act=build data-k=cap data-v=${n} ${c.bal<cost?'disabled':''}>+${n.toLocaleString('de-DE')} Plätze<br><small>${fm(cost)} · ${w} Wochen</small></button>`}).join('')}</div>`}
 ${facRow('vip')}<p class=mu>VIP-Logen bringen pro Heimspiel etwa ${fm(vipGame())}.</p></section>
 <section class=card><h2>Fanartikel</h2><p>Einnahmen pro Saison: <b>ca. ${fm(merchYear())}</b></p><p class=mu>Hängt von der Größe des Vereins, der Zahl der Fanshops, den Preisen und der Fan-Stimmung ab.</p>
 <h3>Preise</h3><div class=seg>${Object.keys(MPF).map(v=>`<button class="${S.mp===v?'on':''}" data-act=mp data-v=${v}>${v}</button>`).join('')}</div><p class=mu>Günstige Fanartikel bringen weniger Geld, dafür kommen etwas mehr Zuschauer. Teure bringen mehr, verärgern aber die Fans.</p>${facRow('sh')}</section>`}
function vGel(){const seg=(k,arr)=>`<div class=seg>${arr.map(v=>`<button class="${S.train[k]===v?'on':''}" data-act=tr data-k=${k} data-v="${v}">${v}</button>`).join('')}</div>`;
 return `<section class=card><h2>Vereinsgelände</h2><p class=mu>Unterhalt aller Anlagen: ca. ${fm(upkYear())} pro Saison.</p>${['tr','yo','me'].map(facRow).join('')}</section>
 <section class=card><h2>Training</h2><h3>Schwerpunkt</h3>${seg('focus',['Ausgewogen','Kondition','Taktik','Angriff','Abwehr'])}<h3>Intensität</h3>${seg('int',['Leicht','Normal','Hart'])}
 <p class=mu>Hartes Training lässt junge Spieler schneller wachsen, aber sie erholen sich langsamer und verletzen sich öfter. Der Schwerpunkt gibt im Spiel einen kleinen Bonus.</p></section>`}
function vSpon(){const s=S.spo,tg=S.board.tgt?S.board.tgt.txt:'Saisonziel';
 return `<section class=card><h2>Hauptsponsor</h2>${s?`<p class=big style="font-size:24px">${esc(s.n)}</p><div class=grid>${[['Pro Saison',fm(s.b)],['Prämie',s.bo?fm(s.bo):'–'],['Läuft bis',yy(s.to)],['Bedingung',s.bo?'Saisonziel':'–']].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div><p class=mu>${s.bo?`Die Prämie gibt es, wenn du das Saisonziel erreichst (${esc(tg)}).`:'Feste Summe ohne Prämie.'} Wenn der Vertrag ausläuft, kommen neue Angebote.</p>`:`<p>Du hast noch keinen Hauptsponsor. Wähle eines der Angebote. Wenn du nichts wählst, unterschreibt der Vorstand vor dem ersten Ligaspiel das erste Angebot.</p>`}</section>
 ${!s&&S.soff?S.soff.map((o,i)=>`<section class=card><h2>${esc(o.n)}</h2><div class=grid>${[['Pro Saison',fm(o.b)],['Prämie',o.bo?fm(o.bo):'–'],['Laufzeit',o.y+(o.y>1?' Jahre':' Jahr')],['Gesamt (max.)',fm((o.b+o.bo)*o.y)]].map(([a,b])=>`<div><span>${a}</span><b>${b}</b></div>`).join('')}</div><p class=mu>${o.bo?`Prämie, wenn das Saisonziel erreicht wird (${esc(tg)}).`:'Sichere Summe, kein Risiko.'}</p><button class=btn style="width:100%" data-act=spo data-v=${i}>Angebot annehmen</button></section>`).join(''):''}`}
const kbSeg=()=>`<div class="seg kb">${[['fi','Finanzen'],['st','Stadion'],['ge','Gelände'],['sp','Sponsor']].map(([k,l])=>`<button class="${(U.kb||'fi')===k?'on':''}" data-act=kb data-v=${k}>${l}</button>`).join('')}</div>`;
function vKlub(){ensureFac();const k=U.kb||'fi';return kbSeg()+(k==='st'?vStad():k==='ge'?vGel():k==='sp'?vSpon():vKlub0())}

function vKlub0(){const c=S.C[S.uc],F=S.fin,inc=[['TV-Gelder',F.tv],['Zuschauer',F.tix],['Sponsoren',F.spon],['Fanartikel',F.merch||0],['Europapokal',F.euro],['Prämien',F.prize],['Verkäufe',F.sales]],exp=[['Gehälter',F.wages],['Stadion, Betrieb',F.ops],['Personal, Verwaltung, Reisen',F.adm||0],['Bauprojekte',F.bau||0],['Einkäufe',F.buys],['Kreditraten',F.kred||0]],mx=Math.max(1,...inc.map(x=>x[1]),...exp.map(x=>x[1]));
 const bars=(a,col)=>a.map(([k,v])=>`<div class=br><span>${k}</span><span class=bt><i style="width:${v/mx*100}%;background:${col}"></i></span><b>${fm(v)}</b></div>`).join('');
 const ti=inc.reduce((s,x)=>s+x[1],0),te=exp.reduce((s,x)=>s+x[1],0),cost=13e6,conf=Math.round(S.board.conf);
 const seg=(k,arr)=>`<div class=seg>${arr.map(v=>`<button class="${S.train[k]===v?'on':''}" data-act=tr data-k=${k} data-v="${v}">${v}</button>`).join('')}</div>`;
 const el=U.edl??String(c.lg),eL=S.L[+el],ec=U.edc!=null&&eL.clubs.includes(+U.edc)?+U.edc:eL.clubs[0],E=S.C[ec];
 return `<section class=card><h2>Finanzen</h2><p>Kontostand <b class=big style="font-size:32px;display:block">${fm(c.bal)}</b></p><p class=mu>Bilanz dieser Saison: ${ti-te>=0?'+':''}${fm(ti-te)} · Gehälter ${fm(squad(S.uc).reduce((s,p)=>s+p.wage,0))} pro Jahr</p>
 <h3>Einnahmen</h3>${bars(inc,'var(--ok)')}<h3>Ausgaben</h3>${bars(exp,'var(--ac)')}${c.bal<0?'<p class=t-r>Dein Konto ist im Minus. Bleibt es am Saisonende im Minus, verordnet der Vorstand einen Sparkurs.</p>':''}</section>${vBud()}
 ${vOwn()}<section class=card><h2>${S.own?'Umfeld':'Vorstand'}</h2><p>${S.own?'Rückhalt':'Vertrauen'}: <b>${conf}%</b></p><span class=bar><i style="width:${conf}%;background:${conf<30?'var(--ac)':conf<55?'var(--wa)':'var(--ok)'}"></i></span><p class=mu>Saisonziel: ${S.board.tgt.txt}${S.board.tgt.r?` – dein Kader ist laut Experten der ${S.board.tgt.r}.-stärkste der Liga`:''}. ${S.own?'Als Besitzer kannst du nicht entlassen werden.':'Fällt das Vertrauen zu tief, wirst du entlassen – dann kannst du bei einem anderen Verein weitermachen.'}</p>
 ${S.hist.length?`<h3>Deine Saisons</h3>${S.hist.map(x=>`<div class=br><span>${yy(x.s)}</span><span>${esc(x.club)}</span><b>${x.pos}. ${esc(x.lg||'')}</b></div>`).join('')}`:''}</section>
 <section class=card><h2>Editor</h2><p class=mu>Hier kannst du Vereine anpassen, zum Beispiel wenn ein Verein inzwischen in einer anderen Liga spielt. Spieler bearbeitest du über ihr Profil – so trägst du auch echte Kader ein.</p>
 <label class=fl>Liga${lgSelect('edl',el)}</label><label class=fl>Verein<select data-ch=edc aria-label="Verein">${eL.clubs.map(i=>`<option value=${i}${i===ec?' selected':''}>${esc(S.C[i].n)}</option>`).join('')}</select></label>
 <div class=frm><label>Name<input id=ce-n value="${esc(E.n)}" maxlength=40></label><label>Kürzel<input id=ce-s value="${esc(E.s)}" maxlength=4></label><label>Vereinsfarbe<input id=ce-c type=color value="${E.c.length===7?E.c:'#888888'}"></label><label>Stadionname<input id=ce-st value="${esc(E.stad)}" maxlength=40></label><label>Plätze<input id=ce-cap type=number min=1000 max=100000 value=${E.cap}></label><label>Ansehen (40–95)<input id=ce-rep type=number min=40 max=95 value=${Math.round(E.rep)}></label></div>
 <h3>Wappen</h3><div class=acts><span style="display:grid;place-items:center">${crest(ec,1)}</span><label class="btn s" style="display:grid;place-items:center">Bild hochladen<input type=file accept="image/*" data-ch=cimg data-id=${ec} hidden></label>${E.img?`<button class="btn s" data-act=cimgx data-id=${ec}>Entfernen</button>`:''}</div><p class=mu>Ein Bild aus deinen Fotos oder Dateien wird als Wappen verwendet und mit dem Spielstand gespeichert.</p><div class=acts><button class=btn data-act=cesave data-id=${ec}>Speichern</button><button class="btn s" data-act=cesq data-id=${ec}>Kader anzeigen</button></div><p id=ceres class=res></p></section>
 ${vLeagueSet()}<section class=card><h2>Spielstand</h2><p class=mu>Das Spiel speichert automatisch in diesem Browser (Datenbank des Browsers, kein 5-MB-Limit)${U.ssize?` – aktueller Spielstand ${(U.ssize/1048576).toFixed(1).replace('.',',')} MB`:''}. Zur Sicherheit kannst du den Spielstand als Datei sichern und später wieder laden.</p>
 ${window.BUILD_V?`<div class=acts><button class="btn s" data-act=updchk>Nach Updates suchen</button></div><p class=mu id=updres>Version ${window.BUILD_V}</p>`:''}<div class=acts><button class=btn data-act=dl>Spielstand sichern</button><label class="btn s" style="display:grid;place-items:center">Spielstand laden<input type=file accept=".json,application/json" data-ch=imp hidden></label></div><p id=dlres class=res></p>
 <button class="btn s" style="width:100%;margin-top:10px" data-act=ng>${U.ng?'Wirklich alles löschen? Tippen':'Neues Spiel beginnen'}</button></section>`}
// ===== Karrierestart, Besitzer-Modus, berechnete Ligen, Kader-Ziele =====
const sstr=ci=>{const o=squad(ci).map(p=>p.ovr).sort((a,b)=>b-a).slice(0,11);return o.length?o.reduce((s,x)=>s+x,0)/o.length:0};
const DIFM=()=>1;
const isOff=co=>!!(S.off&&S.off.includes(co));
function calcLeagues(){const st={},str=ci=>st[ci]??(st[ci]=sstr(ci)),pg=l=>{let n=0,t=Math.exp(-l),p=1;do{n++;p*=R()}while(p>t);return n-1},gl={};
 S.L.forEach(L=>L.fx.forEach(rd=>rd.forEach(f=>{if(f.hg!=null)return;const d=str(f.h)-str(f.a);f.hg=pg(1.6*Math.exp(d/14));f.ag=pg(1.25*Math.exp(-d/14));f.calc=1;
  [[f.h,f.hg,f.ag],[f.a,f.ag,f.hg]].forEach(([ci,gf,ga])=>{const t=S.C[ci].t,rr=Math.sign(gf-ga);t.p++;t.gf+=gf;t.ga+=ga;if(rr>0){t.w++;t.pts+=3}else if(!rr){t.d++;t.pts++}else t.l++;t.last=(t.last||[]).concat(rr>0?'S':rr<0?'N':'U').slice(-5);const g=gl[ci]||(gl[ci]={n:0,g:0,pts:0});g.n++;g.g+=gf;g.pts+=rr>0?3:rr?0:1})})));
 const GW={TW:0,IV:.55,AV:.5,DM:.8,ZM:1.4,OM:2.6,FL:3,ST:4},AW={TW:.05,IV:.4,AV:1.4,DM:1,ZM:2.2,OM:3.6,FL:3.2,ST:2};
 for(const ci in gl){if(+ci===S.uc)continue;const G=gl[ci],sq=squad(+ci).filter(p=>p.ln==null||true).sort((a,b)=>b.ovr-a.ovr).slice(0,16);if(!sq.length)continue;const avg=sq.slice(0,11).reduce((s,p)=>s+p.ovr,0)/Math.min(11,sq.length),ppg=G.pts/G.n;
  const ap=sq.map((p,k)=>Math.round(G.n*(k<11?0.75+R()*0.2:0.2+R()*0.3)));sq.forEach((p,k)=>{p.st.a+=ap[k];p.st.r+=ap[k]*cl(6.6+(p.ovr-avg)*0.05+(ppg-1.4)*0.4+(R()-.5)*0.3,4,9)});
  const pickW=W=>{const w=sq.map((p,k)=>W[p.pos]*(p.ovr/70)**2*ap[k]/(W===GW?1+p.st.g/14:1)),s=w.reduce((a,b)=>a+b,0);let r=R()*s;for(let k=0;k<w.length;k++){r-=w[k];if(r<=0)return sq[k]}return sq[0]};
  for(let k=0;k<G.g;k++){pickW(GW).st.g++;if(R()<0.72)pickW(AW).st.as++}}}
const STD={mode:'tr',pv:'0',dif:'Normal'};
function stOffDef(co){const t=TOP5.map(id=>CO.findIndex(c=>c.id===id));return CO.map((c,i)=>i).filter(i=>i!==co&&!t.includes(i))}
const ISO2={ESP:'ES',ITA:'IT',GER:'DE',FRA:'FR',NED:'NL',POR:'PT',TUR:'TR',BEL:'BE',AUT:'AT',SUI:'CH',GRE:'GR',DEN:'DK',POL:'PL',CZE:'CZ',CRO:'HR',NOR:'NO',SWE:'SE',FIN:'FI',ISL:'IS',IRL:'IE',NIR:'GB',UKR:'UA',ROU:'RO',SRB:'RS',HUN:'HU',BUL:'BG',SVK:'SK',SVN:'SI',RUS:'RU',ISR:'IL',CYP:'CY',BIH:'BA',MNE:'ME',MKD:'MK',ALB:'AL',KOS:'XK',GEO:'GE',ARM:'AM',AZE:'AZ',KAZ:'KZ',BLR:'BY',MDA:'MD',EST:'EE',LVA:'LV',LTU:'LT',LUX:'LU',MLT:'MT',FRO:'FO',AND:'AD',SMR:'SM',GIB:'GI'};
const TAGF={ENG:'gbeng',SCO:'gbsct',WAL:'gbwls'};
function flagOf(id){if(TAGF[id])return String.fromCodePoint(0x1F3F4,...[...TAGF[id]].map(c=>0xE0000+c.charCodeAt(0)),0xE007F);const c=ISO2[id];return c?String.fromCodePoint(...[...c].map(x=>0x1F1E6+x.charCodeAt(0)-65)):''}
function renderSetup(){const d=DB[U.pend],co=d.co,O=U.off,on=COO.filter(i=>!O.includes(i)).length;const seg=(k,arr)=>`<div class="seg kb3">${arr.map(([v,l])=>`<button class="${U[k]===v?'on':''}" data-act=stset data-k=${k} data-v="${v}">${l}</button>`).join('')}</div>`;
 $('#main').innerHTML=`<section class=card><div class=hd><h2>Neue Karriere</h2><button class="btn s" data-act=stback>Zurück</button></div>
 <div class=club style="pointer-events:none">${crImg(U.pend)?`<span class="crest im lg"><img src="${crImg(U.pend)}" alt=""></span>`:`<span class="crest lg" style="--c:${d.c};color:${tc(d.c)}">${esc(d.s)}</span>`}<span><b>${esc(d.n)}</b><small>${esc(LGS.find(l=>l.co===d.co&&l.tier===d.tier).n)} · Ansehen ${d.rep}</small></span></div>
 <h3>Spielmodus</h3>${seg('mode',[['tr','Trainer'],['own','Trainer & Besitzer']])}<p class=mu>${U.mode==='own'?'Dir gehört der Verein: Du kannst nicht entlassen werden und kannst eigenes Geld in den Verein stecken oder Gewinne entnehmen. Die Fans und das Umfeld bewerten dich trotzdem.':'Klassische Karriere: Der Vorstand setzt dir Ziele und kann dich entlassen. Mit gutem Ruf bekommst du Angebote von größeren Vereinen.'}</p>
 ${U.mode==='own'?`<h3>Privatvermögen</h3><label class=fl>In Mio. € (0 = kein eigenes Geld)<input id=pvin type=text inputmode=decimal autocomplete=off placeholder="z. B. 25" value="${esc(U.pv)}" data-ch=pvin></label>`:''}
 <h3>Ligen (${on} von ${CO.length} Ländern live)</h3><p class=mu>Live-Ligen werden Spieltag für Spieltag gespielt. Die anderen werden am Saisonende auf einen Schlag berechnet – mit Tabelle, Torjägern und Auf- und Abstieg. Weniger Live-Ligen machen das Spiel schneller. Dein eigenes Land ist immer live.</p>
 <div class=acts><button class="btn s" data-act=stp data-v=all>Alle live</button><button class="btn s" data-act=stp data-v=top>Top 5 + eigenes</button><button class="btn s" data-act=stp data-v=own>Nur eigenes</button></div>
 <div class=lgl>${COO.map(i=>{const me=i===co,lv=!O.includes(i);return `<button class="lgt${lv?' on':''}" data-act=stl data-v=${i} ${me?'disabled':''}><span>${flagOf(CO[i].id)} ${esc(CO[i].n)}</span><small>${LGS.filter(l=>l.co===i).length} ${LGS.filter(l=>l.co===i).length>1?'Ligen':'Liga'} · ${me?'dein Land':lv?'live':'berechnet'}</small></button>`}).join('')}</div>
 <button class=btn style="width:100%;margin-top:16px" data-act=stgo>Karriere starten</button></section>`;if(U.stTop){scrollTo(0,0);U.stTop=0}}
function ownInvest(v){const c=S.C[S.uc];v=+v;if(v>0){v=Math.min(v,S.pv);if(v<=0)return;S.pv-=v;c.bal+=v;msg('Geld investiert',`Du hast ${fm(v)} aus deinem Privatvermögen in den Verein gesteckt.`,'news')}else{v=Math.min(-v,c.bal);if(v<=0)return;c.bal-=v;S.pv+=v;msg('Gewinn entnommen',`Du hast ${fm(v)} aus der Vereinskasse entnommen.`,'news');fanAdd(-2)}}
function vOwn(){if(!S.own)return '';const c=S.C[S.uc];return `<section class=card><h2>Besitzer</h2><p>Privatvermögen <b class=big style="font-size:26px;display:block">${fm(S.pv)}</b></p><p class=mu>Investiere in den Verein oder entnimm Geld aus der Vereinskasse. Entnahmen mögen die Fans nicht.</p>
 <label class=fl>Betrag (Tsd. €)<input id=inva type=text inputmode=decimal autocomplete=off placeholder="z. B. 750"></label><div class=tkg><button class="btn s" data-act=inv data-v=1>Investieren</button><button class="btn s" data-act=inv data-v=-1>Entnehmen</button></div><p id=invres class=res></p></section>`}
function vLeagueSet(){const co=lgOf(S.uc).co,O=S.off||[];return `<section class=card><h2>Ligen live oder berechnet</h2><p class=mu>Live-Ligen werden Spieltag für Spieltag gespielt, die anderen am Saisonende berechnet. Änderungen gelten sofort: Spieltage, die noch fehlen, werden am Saisonende nachberechnet.</p>
 <div class=lgl>${COO.map(i=>{const me=i===co,lv=!O.includes(i);return `<button class="lgt${lv?' on':''}" data-act=igl data-v=${i} ${me?'disabled':''}><span>${esc(CO[i].n)}</span><small>${me?'dein Land':lv?'live':'berechnet'}</small></button>`}).join('')}</div></section>`}

function renderStart(){if(U.pend!=null)return renderSetup();const has=null,li=+U.sl,l=LGS[li];$('#top').innerHTML='';$('#nav').hidden=true;
 const isResD=d=>/ (II|III)$/.test(d.n)||d.n==='HJK Klubi 04',resBaseI=d=>{const b=d.n==='HJK Klubi 04'?'HJK':d.n.replace(/ (II|III)$/,'');return DB.findIndex(x=>x.co===d.co&&x.n===b)},crI=d=>{const i=DB.indexOf(d);return crImg(i)||(isResD(d)&&resBaseI(d)>=0?crImg(resBaseI(d)):'')};
 const clubs=DB.filter(d=>d.co===l.co&&d.tier===l.tier&&(!d.ln||d.ln===l.n)).sort((a,b)=>isResD(a)-isResD(b)||b.rep-a.rep);
 $('#main').innerHTML=`<section class=hero><i class=hl></i><i class=cc></i><i class=ball></i><div class=hx><h1>Karriere-Manager</h1><p>72 Ligen aus 54 Ländern, Champions League und Europa League. Übernimm einen Verein und führe ihn nach oben.</p></div></section>
 <section class=card><div id=contslot></div>
 <label class=fl>Dein Trainername<input id=mgr maxlength=30 placeholder="z. B. Ben" autocomplete=off value="${esc(U.mgr||'')}"></label><h2>Wähle deinen Verein</h2>
 <label class=fl>Liga<select data-ch=sl aria-label="Liga">${COO.map(ci=>[CO[ci],ci]).map(([co,ci])=>`<optgroup label="${co.n}">${LGS.map((x,i)=>x.co===ci?`<option value=${i}${i===li?' selected':''}>${esc(x.n)}</option>`:'').join('')}</optgroup>`).join('')}</select></label>
 <p class=mu>Echte Vereine und Spieler, Ligen auf dem Stand der Saison 2026/27 – im Editor kannst du alles anpassen. Größere Vereine haben mehr Geld und höhere Erwartungen.</p>
 <div class=clubs>${clubs.map(d=>`<button class="club${isResD(d)?' resd':''}" ${isResD(d)?'disabled aria-disabled=true':`data-act=pick data-i=${DB.indexOf(d)}`}>${crI(d)?`<span class="crest im lg"><img src="${crI(d)}" alt=""></span>`:`<span class="crest lg" style="--c:${d.c};color:${tc(d.c)}">${esc(d.s)}</span>`}<span><b>${esc(d.n)}</b><small>${isResD(d)?'Zweite Mannschaft – nicht spielbar':`Ansehen ${d.rep} · ${fm(Math.round(d.rep*d.rep*6000*ESm(CO[d.co].m*tierM(d.tier))**0.8/1e4)*1e4)}`}</small></span></button>`).join('')}</div>
 <label class="btn s" style="display:grid;place-items:center;margin-top:14px">Spielstand aus Datei laden<input type=file accept=".json,application/json" data-ch=imp hidden></label></section>`;
 loadLocal().then(h=>{const el=$('#contslot');if(el&&h&&!h.over&&!S){U.saved=h;el.innerHTML=`<button class=btn style="width:100%;margin-bottom:14px" data-act=cont>Weiterspielen: ${esc(h.C[h.uc].n)}, Saison ${yy(h.season)}</button>`}})}
function renderOver(){$('#top').innerHTML='';$('#nav').hidden=true;const c=S.C[S.uc];
 $('#main').innerHTML=`<section class=hero><i class=hl></i><i class=cc></i><div class=hx><h1>Entlassen</h1><p>Der Vorstand von ${esc(c.n)} hat das Vertrauen verloren. Aber andere Vereine haben angefragt.</p></div></section>
 <section class=card><h2>Jobangebote</h2>${S.jobs.length?`<div class=clubs>${S.jobs.map(i=>`<button class=club data-act=job2 data-i=${i}>${crest(i,1)}<span><b>${esc(S.C[i].n)}</b><small>${esc(lgOf(i).n)} · Platz ${S.C[i].t.p?posOf(i):'–'} · Ansehen ${Math.round(S.C[i].rep)}</small></span></button>`).join('')}</div>`:'<p class=mu>Gerade gibt es keine Angebote.</p>'}
 <h3>Deine Karriere</h3>${S.hist.map(x=>`<div class=br><span>${yy(x.s)}</span><span>${esc(x.club)}</span><b>${x.pos}. ${esc(x.lg||'')}</b></div>`).join('')||'<p class=mu>Noch keine abgeschlossene Saison.</p>'}<button class="btn s" style="width:100%;margin-top:14px" data-act=ng2>Neues Spiel</button></section>`}
function openSheet(h){$('#sh').innerHTML=`<button class=x data-act=close aria-label="Schließen">×</button>`+h;$('#back').hidden=false;$('#sh').scrollTop=0}
function closeSheet(){$('#back').hidden=true;U.rel=null;U.edp=null}

// ---------- Live-Spiel ----------
function openLive(M){M.auto=0;LIVE={M,speed:0,run:true,t:null};$('#live').hidden=false;$('#live').scrollTop=0;tick()}
function tick(){if(!LIVE)return;clearTimeout(LIVE.t);if(!LIVE.run||LIVE.M.min>=90){drawLive();return}step(LIVE.M);drawLive();LIVE.t=setTimeout(tick,[280,120,40][LIVE.speed])}
function drawLive(){const M=LIVE.M,[A,B]=M.t,us=A.ci===S.uc?0:1,end=M.min>=90,pp=M.min?Math.round(100*M.ps[0]/M.min):50,Z=k=>M[k]||[0,0],xg=Z('xg').map(v=>v.toFixed(2));
 const stl=(l,a,b,u='')=>`<div class=stl><b>${a}${u}</b><div><small>${l}</small><span class=sb><i style="width:${+a+ +b?+a/(+a+ +b)*100:50}%"></i></span></div><b>${b}${u}</b></div>`;
 let h=`<p class=mu style="text-align:center;margin:4px 0 0">${esc(label(M.f))}</p><div class=lsb><div class=lt>${crest(A.ci,1)}<span>${esc(S.C[A.ci].s)}</span></div><div class=lsc><b class=big>${M.g[0]}:${M.g[1]}</b><small>${end?'Abpfiff':M.min+'. Minute'}</small></div><div class=lt>${crest(B.ci,1)}<span>${esc(S.C[B.ci].s)}</span></div></div><div class=lpb><i style="width:${M.min/90*100}%"></i></div>
 <div class=lctl>${end?'<button class=btn data-act=lend>Spiel beenden</button>':`<button class=btn data-act=lp>${LIVE.run?'Pause & Taktik':'Weiter'}</button><button class="btn s" data-act=ls>Tempo ${['1×','2×','4×'][LIVE.speed]}</button><button class="btn s" data-act=lq>Sofort</button>`}</div>
 <div class=lst>${stl('Ballbesitz',pp,100-pp,'%')}${stl('xG',xg[0],xg[1])}${stl('Schüsse',M.sh[0],M.sh[1])}${stl('Aufs Tor',M.sot[0],M.sot[1])}${stl('Ecken',Z('ck')[0],Z('ck')[1])}${stl('🟨 Gelb',Z('yl')[0],Z('yl')[1])}${stl('🟥 Rot',Z('rd')[0],Z('rd')[1])}</div>`;
 if(!LIVE.run&&!end){const T=M.t[us],c=S.C[T.ci],F=FORM[c.form]||[],can=T.subs<5,sel=LIVE.sel;
  const bench=T.bench.slice().sort((x,y)=>DPS.indexOf(dpOf(S.P[x]))-DPS.indexOf(dpOf(S.P[y]))||S.P[y].ovr-S.P[x].ovr);
  h+=`<div class="card tp lv"><div class=lvt><h3>Aufstellung</h3><small>Wechsel ${T.subs} von 5</small></div>
  <div class=lvg><div class=lvb>${bench.map(id=>{const p=S.P[id];return `<button class="bn${sel===id?' on':''}${can?'':' off'}" data-act=lbsel data-bid=${id}><b class=pb style="--pc:${PC[p.pos]}">${dpOf(p)}</b><span>${esc(nm(id))}</span><small>${p.ovr}</small></button>`}).join('')||'<p class=mu>Keine Ersatzspieler</p>'}</div>
  <div class="pitch lvp"><i class=hl></i><i class=cc></i><i class="bx t"></i><i class="bx b"></i>${T.slots.map((sp,k)=>{const id=T.on[k],xy=F[k]||[sp,50,50];if(id==null)return `<div class=slot style="left:${xy[1]}%;top:${xy[2]}%"><span class="dot bad" style="--c:#555">–</span><span class=sn>Rot</span></div>`;const p=S.P[id];
   return `<button class=slot data-act=lslot data-si=${k} style="left:${xy[1]}%;top:${xy[2]}%"><span class="dot${M.yc[id]?' yc':''}" style="--c:${c.c};color:${tc2(c.c)}">${dec(cl(M.rt[id],1,10))}</span><span class=sn>${esc(nm(id))}</span><span class=sp2>${slotD(c.form,k)} · <b style="color:${p.fit<55?'var(--ac)':p.fit<75?'var(--wa)':'var(--ok)'}">${Math.round(p.fit)}%</b></span></button>`}).join('')}</div></div>
  <p class="mu lvh">${can?(sel!=null?`<b>${esc(nm(sel))}</b> ausgewählt – tippe auf den Spieler, der raus soll.`:'Zieh einen Spieler von der Bank auf den Spieler, der raus soll. Oder tippe erst auf den Bankspieler, dann auf den Spieler.'):'Alle Wechsel aufgebraucht.'}</p>
  <div class=lvs><label>Mentalität<select data-ch=lment>${MENT.map((m,k)=>`<option value=${k-2}${T.ment===k-2?' selected':''}>${m}</option>`).join('')}</select></label><label>Pressing<select data-ch=lpress>${PRESS.map((m,k)=>`<option value=${k-1}${T.press===k-1?' selected':''}>${m}</option>`).join('')}</select></label>
  ${TAC.filter(x=>['line','tempo','hard','ctr','trap'].includes(x[0])).map(([tk,l,o])=>`<label>${l}<select data-ch=ltac data-k=${tk}>${o.map((x,v)=>`<option value=${v}${(T.tac||TACD)[tk]===v?' selected':''}>${x}</option>`).join('')}</select></label>`).join('')}
  <label class=lva><input type=checkbox data-ch=lauto ${M.auto?'checked':''}> Co-Trainer wechselt</label></div></div>`}
 h+=`<div>${M.ev.slice().reverse().map(e=>`<div class="te ${e.t}${e.s===us?' us':''}"><span class=tm>${e.m}'</span><span>${esc(e.txt)}</span></div>`).join('')||'<p class=mu>Anpfiff! Der Ball rollt.</p>'}</div>`;
 $('#live').innerHTML=h}

// ---------- Eingaben ----------
function importFile(f){f.text().then(async t=>{if(t.startsWith('gz:'))t=await ungz(t.slice(3));const o=unpack(JSON.parse(t));if(!o)throw 0;S=o;IDX=null;save();U.tab='buero';U.lsel=String(S.C[S.uc].lg);render()}).catch(()=>{const r=$('#dlres');if(r)r.textContent='Die Datei konnte nicht geladen werden.'})}
document.addEventListener('click',e=>{if(U.noClick&&Date.now()-U.noClick<350){U.noClick=0;return}const b=e.target.closest('[data-act]');if(!b){if(e.target.id==='back')closeSheet();return}if(b.disabled)return;const a=b.dataset.act,id=+b.dataset.id,v=b.dataset.v;
 switch(a){
 case 'tab':U.tab=b.dataset.tab;U.ng=0;render();scrollTo(0,0);break;
 case 'pick':U.mgr=(($('#mgr')||{}).value||'').trim();U.pend=+b.dataset.i;Object.assign(U,STD);U.off=stOffDef(DB[U.pend].co);U.stTop=1;render();break;case 'stback':U.pend=null;render();break;case 'stset':U[b.dataset.k]=v;render();break;case 'stl':{const i=+v,O=U.off;U.off=O.includes(i)?O.filter(x=>x!==i):O.concat(i);render();break}case 'stp':{const co=DB[U.pend].co;U.off=v==='all'?[]:v==='top'?stOffDef(co):CO.map((c,i)=>i).filter(i=>i!==co);render();break}case 'stgo':{const ci=U.pend;U.pend=null;setTimeout(()=>scrollTo(0,0),60);newGame(U.mgr||'Trainer',ci,{own:U.mode==='own',pv:Math.max(0,parseFloat(String(($('#pvin')||{}).value??U.pv).replace(',','.'))||0)*1e6,dif:U.dif,off:U.off.slice()});break}case 'inv':{const a=pNum(($('#inva')||{}).value)*1e3,c=S.C[S.uc];if(!(a>0)){$('#invres').textContent='Bitte gib einen Betrag ein.';break}if(+v>0&&a>S.pv){$('#invres').textContent='So viel Privatvermögen hast du nicht.';break}if(+v<0&&a>c.bal){$('#invres').textContent='So viel ist nicht in der Vereinskasse.';break}ownInvest(+v>0?a:-a);save();render();break}case 'igl':{const i=+v,O=S.off||[];S.off=O.includes(i)?O.filter(x=>x!==i):O.concat(i);save();render();break}
 case 'cont':S=U.saved||null;IDX=null;migrate();if(S)U.lsel=String(S.C[S.uc].lg);render();break;
 case 'krt':{const a=$('#kra').value,y=$('#kry').value,amt=pNum(a)*1e3;if(U.krc&&a!==U.kra)U.krc=0;U.kra=a;if(!(amt>0)||amt>krMax()){$('#krres').textContent=!(amt>0)?'Bitte gib einen Betrag ein.':`So viel gibt dir die Bank nicht – höchstens ${fm(krMax())}.`;U.krc=0;break}if(!U.krc){U.krc=1;render();$('#kry').value=y;break}U.krc=0;U.kra='';krTake(amt,+y);save();render();break}
 case 'kday':sheetDay(+v);break;case 'ceadd':cePlan(b.dataset.k,+v);save();closeSheet();render();break;case 'cedel':ceDel(+v);save();closeSheet();render();break;case 'km':U.km=(U.km||0)+(+v);render();break;
 case 'rep':{const x=(U.fxr||[])[+v];if(x)sheetRep(x);break}
 case 'mii':moveII(id);save();render();break;
 case 'ofr':sheetOffer(id);break;
 case 'ofone':{const a=(parseFloat(String($('#ofa').value).replace(',','.'))||0)*1e6;offerTo(id,+v,a);sheetOffer(id);break}
 case 'ofall':{const a=(parseFloat(String($('#ofa').value).replace(',','.'))||0)*1e6,p=S.P[id];offerTargets(p,U.ofl??'',a).forEach(([ci])=>{if(!((U.ofr||{})[id]||{})[ci])offerTo(id,ci,a)});sheetOffer(id);break}
 case 'ofmore':offerMore(id,+v);sheetOffer(id);break;
 case 'ofacc':offerSell(id,+v);if(S.P[id].club===S.uc)sheetOffer(id);break;
 case 'mfo':U.mfo=!U.mfo;render();break;case 'mfr':U.mf={...MFD};U.mpos='';U.mlg='';U.mq='';render();break;
 case 'go':closeSheet();goNext();break;
 case 'updchk':updCheck(true);break;
 case 'updgo':hardReload();break;
 case 'skipm':sheetSkip();break;
 case 'dskip':{const n=+v;if(n)daySkip(n);else{closeSheet();goNext()}break}
 case 'csig':conSign(id);break;
 case 'csug':conSuggest(id);break;
 case 'conx':sheetCon(id);break;
 case 'optx':{const p=S.P[id];if(p){delete p.opt;save();sheetPlayer(id)}break}
 case 'ddh':ddHour();render();break;
 case 'ddend':while(ddActive())ddHour();render();break;
 case 'ddgo':while(ddActive())ddHour();closeSheet();render();goNext();break;
 case 'kick':closeSheet();openLive(newMatch(U.uf));break;
 case 'quick':{closeSheet();const M=newMatch(U.uf);while(M.min<90)step(M);playEvent(M);break}
 case 'gotak':closeSheet();U.tab='kader';U.kv='auf';render();break;
 case 'close':closeSheet();break;
 case 'msg':{const m=S.inbox.find(x=>x.id===id);U.open=U.open===id?null:id;if(m)m.read=1;save();render();break}
 case 'oacc':{const m=S.inbox.find(x=>x.id===id);if(!m)break;if(m.kind==='job'){if(winOpen()&&S.ev<=QE+8){takeJob(m.data.ci);break}m.st='Das Angebot ist abgelaufen.'}else if(m.kind==='buyoff')ddBuy(m);else if(m.kind==='cneg'){if(!winOpen()){m.st='Das Transferfenster ist geschlossen.'}else{save();render();sheetCon(m.data.pid);break}}else if(m.kind==='ccnt'){const p=S.P[m.data.pid];if(!winOpen()||!p||p.club!==m.data.from){m.st='Nicht mehr gültig.'}else{negOf(p.id).ag={fee:m.data.fee,from:m.data.from};m.st=`Angenommen – Ablöse ${fm(m.data.fee)}. Jetzt fehlt noch der Vertrag mit dem Spieler.`;save();render();sheetCon(p.id);break}}else offerAcc(m);save();render();break}
 case 'odec':{const m=S.inbox.find(x=>x.id===id);if(m){m.st='Abgelehnt.';save();render()}break}
 case 'job2':takeJob(+b.dataset.i);break;
 case 'pl':U.rel=null;U.edp=null;sheetPlayer(id);break;
 case 'ped':U.edp=id;sheetPlayer(id);break;
 case 'pedx':U.edp=null;sheetPlayer(id);break;
 case 'psave':{const p=S.P[id],g=k=>$('#pe-'+k).value;p.n=g('n').trim()||p.n;p.na=g('na').trim().toUpperCase().slice(0,4);{const d=g('pos');p.pos=gOf(d);p.dp=d;}p.age=cl(+g('age')||p.age,15,45);p.ovr=cl(+g('ovr')||p.ovr,30,99);p.pot=Math.max(p.ovr,cl(+g('pot')||p.pot,30,99));U.edp=null;save();render();sheetPlayer(id);break}
 case 'slot':sheetSlot(+b.dataset.i);break;
 case 'asg':{const L=S.C[S.uc].line,i=+b.dataset.i,j=L.indexOf(id);if(j>=0)L[j]=L[i]??null;L[i]=id;closeSheet();save();render();break}
 case 'auto':autoPick(S.uc);save();render();break;
 case 'form':S.C[S.uc].form=v;S.C[S.uc].pi=[];autoPick(S.uc,1);save();render();break;case 'tac':{const c=S.C[S.uc];c.tac=tacOf(c);c.tac[b.dataset.k]=+v;save();render();break}case 'pi':{const c=S.C[S.uc];c.pi=c.pi||[];c.pi[+b.dataset.i]=+v;save();sheetSlot(+b.dataset.i);render();break}case 'mtal':{const F=U.mf||(U.mf={...MFD});F.tal=String(F.tal)===String(v)?'':String(v);render();break}case 'sbok':closeSheet();render();break;case 'kv2':U.kt=v;if(v==='auf'){U.kv='auf'}render();break;case 'kvt':U.kv='tak';U.kt=v;render();scrollTo(0,0);break;case 'kvw':U.kvw=v;render();break;
 case 'ment':S.C[S.uc].ment=+v;save();render();break;
 case 'press':S.C[S.uc].press=+v;save();render();break;
 case 'lg':U.lg=v;render();break;
 case 'eg':U.eg=v;render();break;case 'kv':U.kv=v;render();break;case 'kb':U.kb=v;render();break;case 'mv':U.mv=v;render();break;case 'lgv':U.lgv=v;render();break;case 'ytup':ytUp(v);break;case 'ytrel':ytRel(v);break;case 'pca':pressAns(+v);save();render();break;case 'camp':camp(v);save();render();break;case 'frd':friendly(v);save();render();break;case 'slt':slToggle(id);save();render();sheetPlayer(id);break;case 'sch':scHire(+v);save();render();break;case 'scf':scFire(+v);save();render();break;case 'lin':loanIn(id);break;case 'lout':loanOut(id);break;case 'build':build(b.dataset.k,v);save();render();break;case 'mp':S.mp=v;save();render();break;case 'spo':sponPick(+v);save();render();break;case 'tko':case 'tkb':sheetTalk(id);break;case 'tkt':sheetTalk(id,v);break;case 'tks':tkSay(id,v);break;case 'qp':U.qp=v;render();break;
 case 'lgmd':U.lgmd+= +v;render();break;
 case 'bid':bid(id);break;
 case 'ext':extend(id);break;
 case 'lst':{const p=S.P[id];p.lst=p.lst?0:1;save();render();sheetPlayer(id);break}
 case 'rel':{if(U.rel!==id){U.rel=id;sheetPlayer(id);break}const p=S.P[id],c=S.C[S.uc],k=relCost(p);c.bal-=k;S.fin.wages+=k;setClub(p,-1);p.con=0;p.lst=0;const j=c.line.indexOf(id);if(j>=0)c.line[j]=null;msg('Spieler entlassen',`${p.n} wurde freigestellt. Abfindung: ${fm(k)}.`);closeSheet();save();render();break}
 case 'tr':S.train[b.dataset.k]=v;save();render();break;
 case 'expand':{const c=S.C[S.uc];if(c.bal>=13e6&&c.cap<81000){c.bal-=13e6;S.fin.ops+=13e6;c.cap+=5000;msg('Stadionausbau',`${c.stad} fasst jetzt ${c.cap.toLocaleString('de-DE')} Zuschauer.`);save();render()}break}
 case 'cesave':{const c=S.C[id],g=k=>$('#ce-'+k).value;c.n=g('n').trim()||c.n;c.s=g('s').trim()||c.s;c.c=g('c')||c.c;c.stad=g('st').trim()||c.stad;c.cap=cl(+g('cap')||c.cap,1000,100000);c.rep=cl(+g('rep')||c.rep,40,95);save();render();const r=$('#ceres');if(r)r.textContent='Gespeichert.';break}
 case 'cimgx':delete S.C[id].img;save();render();break;
 case 'cesq':openSheet(`<h2>${esc(S.C[id].n)}</h2><p class=mu>Tippe auf einen Spieler, um ihn zu bearbeiten.</p><div class=list>${squad(id).sort((x,y)=>DPS.indexOf(dpOf(x))-DPS.indexOf(dpOf(y))||y.ovr-x.ovr).map(p=>prow(p,0,S.C[id].n)).join('')}</div>`);break;
 case 'dl':{try{const blob=new Blob([JSON.stringify(packState())],{type:'application/json'}),u=URL.createObjectURL(blob),l=document.createElement('a');l.href=u;l.download='karriere-'+S.season+'-'+S.ev+'.json';document.body.appendChild(l);l.click();l.remove();setTimeout(()=>URL.revokeObjectURL(u),5000);$('#dlres').textContent='Datei erstellt – je nach Browser landet sie in „Downloads“.'}catch(err){$('#dlres').textContent='Sichern ist hier nicht möglich.'}break}
 case 'ng':if(U.ng){clearTimeout(saveT);try{localStorage.removeItem(KEY)}catch(err){}IDB.del(KEY).catch(()=>{});S=null;U.saved=null;U.ng=0;render()}else{U.ng=1;render()}break;
 case 'ng2':clearTimeout(saveT);try{localStorage.removeItem(KEY)}catch(err){}IDB.del(KEY).catch(()=>{});S=null;U.saved=null;render();break;
 case 'lp':LIVE.run=!LIVE.run;tick();break;
 case 'ls':LIVE.speed=(LIVE.speed+1)%3;drawLive();break;
 case 'lq':while(LIVE.M.min<90)step(LIVE.M);LIVE.run=true;drawLive();break;
 case 'lbsel':{const bid=+b.dataset.bid,T=LIVE.M.t[LIVE.M.t[0].ci===S.uc?0:1];if(T.subs<5){LIVE.sel=LIVE.sel===bid?null:bid;drawLive()}break}
 case 'lslot':{const M=LIVE.M,us=M.t[0].ci===S.uc?0:1,k=+b.dataset.si;if(LIVE.sel!=null&&M.t[us].subs<5&&M.t[us].on[k]!=null&&M.t[us].bench.includes(LIVE.sel)){doSub(M,us,k,LIVE.sel);LIVE.sel=null}drawLive();break}
 case 'lsub':{const M=LIVE.M,us=M.t[0].ci===S.uc?0:1,i=+$('#sout').value,inn=+$('#sin').value;if(M.t[us].subs<5&&M.t[us].on[i]!=null)doSub(M,us,i,inn);drawLive();break}
 case 'lend':{const M=LIVE.M;clearTimeout(LIVE.t);LIVE=null;$('#live').hidden=true;playEvent(M);break}
 }});
document.addEventListener('change',e=>{const t=e.target,k=t.dataset.ch;if(['cy','cso','crc','cop','crl','cfu','cri','cfa','clw'].includes(t.id)){conLive();return}if(k==='ofl'){U.ofl=t.value;sheetOffer(+$('#ofa').dataset.id);return}if(k==='ofa'){(U.ofa=U.ofa||{})[+t.dataset.id]=t.value;U.ofr&&(U.ofr[+t.dataset.id]={});sheetOffer(+t.dataset.id);return}if(t.id==='yrs'||t.id==='fee')bidCost();if(k==='pvin'){U.pv=t.value;return}if(!k)return;
 if(['sort','mpos','mmax','msort','mq','mlg'].includes(k)){U[k]=t.value;render()}
 else if(k==='mf'){(U.mf||(U.mf={...MFD}))[t.dataset.k]=t.type==='checkbox'?t.checked:t.value;render()}
 else if(k==='lsel'){U.lsel=t.value;U.lgmd=-1;render()}
 else if(k==='sl'){U.sl=t.value;U.mgr=(($('#mgr')||{}).value||'');renderStart()}
 else if(k==='edl'){U.edl=t.value;U.edc=null;render()}
 else if(k==='edc'){U.edc=t.value;render()}
 else if(k==='imp'&&t.files[0])importFile(t.files[0]);
 else if(k==='cimg'&&t.files[0]){const ci=+t.dataset.id,u=URL.createObjectURL(t.files[0]),im=new Image();im.onload=()=>{const cv=document.createElement('canvas');cv.width=cv.height=72;const x=cv.getContext('2d'),r=Math.min(72/im.width,72/im.height),w=im.width*r,h=im.height*r;x.drawImage(im,(72-w)/2,(72-h)/2,w,h);S.C[ci].img=cv.toDataURL('image/png');URL.revokeObjectURL(u);save();render()};im.onerror=()=>URL.revokeObjectURL(u);im.src=u}
 else if(k==='price'){const v=Math.round(pNum(t.value));if(v>0){S.price=v;save()}t.value=S.price}else if(k==='tform'){const c=S.C[S.uc];c.form=t.value;c.pi=[];autoPick(S.uc,1);save();render()}else if(k==='kap'||k==='pk'){S.C[S.uc][k]=t.value?+t.value:null;save();render()}else if(k==='screg'){S.sco[+t.dataset.i].reg=t.value;save()}
 else if(LIVE&&k==='lment'){const M=LIVE.M;M.t[M.t[0].ci===S.uc?0:1].ment=+t.value}else if(LIVE&&k==='ltac'){const M=LIVE.M,T=M.t[M.t[0].ci===S.uc?0:1];T.tac=Object.assign({},T.tac||TACD);T.tac[t.dataset.k]=+t.value}
 else if(LIVE&&k==='lpress'){const M=LIVE.M;M.t[M.t[0].ci===S.uc?0:1].press=+t.value}
 else if(LIVE&&k==='lauto'){LIVE.M.auto=t.checked?1:0}});
function bidCost(){const el=document.getElementById('bidc');if(!el)return;const fe=document.getElementById('fee'),fee=fe?pNum(fe.value)*(+fe.dataset.u||1e6):0,y=+((document.getElementById('yrs')||{}).value||1),w=+el.dataset.w;el.innerHTML=`Gesamtkosten: <b>${fm(fee+w*y)}</b><small>${fee?fm(fee)+' Ablöse + ':''}${fm(w)} Gehalt × ${y} ${y>1?'Jahre':'Jahr'}</small>`}
document.addEventListener('input',e=>{if(e.target.id==='fee')bidCost();if(['cw','chg','cap','cmp','cso','crc','cri'].includes(e.target.id))conLive()});

function migrate(){if(!S)return;ipInit();dpMig();conMig();
 if(S.L.length<LGS.length){const nb=DB.length-DB.filter(d=>lgOfD(d)>=S.L.length).length;if(S.C.length===nb){for(let li=S.L.length;li<LGS.length;li++){const l=LGS[li];S.L.push({n:l.n,co:l.co,tier:l.tier,clubs:[],fx:[],ev:[]});DB.forEach(d=>{if(lgOfD(d)===li){S.C.push(newClub(d,li));const ci=S.C.length-1;S.L[li].clubs.push(ci);S.C[ci].t=tbl0();genSquad(ci);quickPick(ci)}});mkLeagueFix(S.L[li])}}}
 if(!S._rl){S._rl=1;linkRes();ensureII()}if(!S.bud&&S.cal&&S.cal.length)setBudget();if(!S.coef)initCoef();if(!S.CUP)S.CUP={};if((S.EU.cl&&S.EU.cl.groups)||(S.QU&&!S.QU.P)||!S.EU.ecl){S.EU=emptyEU();S.QU=null;msg('Neues Europapokal-Format','Champions League, Europa League und Conference League laufen jetzt wie in echt: Qualifikation im Sommer, Ligaphase mit 36 Teams und K.-o.-Runde. In deinem Spielstand startet das neue Format mit der nächsten Saison.')}}
const start=async d=>{const o=d&&d.S?unpack(d.S):null;S=o||await(async()=>{const s=await loadLocal();return s&&!s.over?s:null})();IDX=null;migrate();if(S)U.lsel=String(S.C[S.uc].lg);render()};
window.claude?.hot?.snapshot?.(()=>S?{S:packState()}:{});
window.claude?.hot?.ready?window.claude.hot.ready(start):start(window.claude?.hot?.data??{});

// ===== Updates in der Home-Bildschirm-App =====
function updCheck(manual){if(!window.BUILD_V||!/^https?:/.test(location.protocol))return;fetch('version.json?t='+Date.now(),{cache:'no-store'}).then(r=>r.ok?r.json():null).then(j=>{const el=document.getElementById('updres');if(j&&j.v&&j.v!==window.BUILD_V){updBanner();if(el)el.textContent='Neue Version gefunden.'}else if(manual&&el)el.textContent='Du hast die neueste Version ('+window.BUILD_V+').'}).catch(()=>{const el=document.getElementById('updres');if(manual&&el)el.textContent='Keine Verbindung – später nochmal versuchen.'})}
function updBanner(){if(document.getElementById('upd'))return;const d=document.createElement('div');d.id='upd';d.innerHTML='<span>Neue Version verfügbar</span><button class=btn data-act=updgo>Jetzt laden</button>';document.body.appendChild(d)}
async function hardReload(){try{if(S)save()}catch(e){}try{await Promise.all(['./','index.html','version.json'].map(u=>fetch(u,{cache:'reload'})))}catch(e){}location.reload()}
setTimeout(()=>updCheck(false),2000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)updCheck(false)});

// Drag & Drop in der Aufstellung (Kader-Tab)
(function(){let dg=null;
 document.addEventListener('pointerdown',e=>{if(!S)return;const b=e.target.closest('#main .kl'),sl=!b&&e.target.closest('#main .aup .slot[data-ls]');if(b)dg={id:+b.dataset.kl,x:e.clientX,y:e.clientY,el:null,moved:false};else if(sl&&sl.dataset.id!==''){dg={id:+sl.dataset.id,from:+sl.dataset.ls,x:e.clientX,y:e.clientY,el:null,moved:false,pitch:1}}},{passive:true});
 document.addEventListener('pointermove',e=>{if(!dg)return;const dx=e.clientX-dg.x,dy=e.clientY-dg.y;if(!dg.moved){if(!dg.pitch&&Math.abs(dy)>10&&Math.abs(dy)>Math.abs(dx)){dg=null;return}if(Math.hypot(dx,dy)<10)return;dg.moved=true}
  if(!dg.el){dg.el=document.createElement('div');dg.el.className='lvghost';dg.el.textContent=nm(dg.id);document.body.appendChild(dg.el)}dg.el.style.left=e.clientX+'px';dg.el.style.top=e.clientY+'px';document.querySelectorAll('#main .slot.hov').forEach(x=>x.classList.remove('hov'));const t=document.elementFromPoint(e.clientX,e.clientY),sl=t&&t.closest('#main .slot[data-ls]');if(sl)sl.classList.add('hov');e.preventDefault()},{passive:false});
 document.addEventListener('touchmove',e=>{if(dg&&(dg.moved||dg.pitch))e.preventDefault()},{passive:false});
 const end=e=>{if(!dg)return;const d=dg;dg=null;if(d.el)d.el.remove();if(!d.moved)return;U.noClick=Date.now();const t=document.elementFromPoint(e.clientX,e.clientY),sl=t&&t.closest('#main .slot[data-ls]'),kl=t&&t.closest('#main .kl');if(sl)linePlace(d.id,+sl.dataset.ls);else if(d.pitch&&kl)linePlace(+kl.dataset.kl,d.from);else render()};
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',()=>{if(dg&&dg.el)dg.el.remove();dg=null});
})();
// Drag & Drop: Bankspieler aufs Feld ziehen
(function(){let dg=null;
 document.addEventListener('pointerdown',e=>{const b=e.target.closest('#live .bn');if(!b||b.classList.contains('off')||!LIVE||!LIVE.M)return;dg={id:+b.dataset.bid,x:e.clientX,y:e.clientY,el:null,moved:false}},{passive:true});
 document.addEventListener('pointermove',e=>{if(!dg)return;if(!dg.moved&&Math.hypot(e.clientX-dg.x,e.clientY-dg.y)<8)return;dg.moved=true;if(!dg.el){dg.el=document.createElement('div');dg.el.className='lvghost';dg.el.textContent=nm(dg.id);document.body.appendChild(dg.el)}dg.el.style.left=e.clientX+'px';dg.el.style.top=e.clientY+'px';document.querySelectorAll('#live .slot.hov').forEach(x=>x.classList.remove('hov'));const t=document.elementFromPoint(e.clientX,e.clientY),sl=t&&t.closest('#live .slot[data-si]');if(sl)sl.classList.add('hov');e.preventDefault()},{passive:false});
 const end=e=>{if(!dg)return;const d=dg;dg=null;if(d.el)d.el.remove();if(!d.moved)return;const t=document.elementFromPoint(e.clientX,e.clientY),sl=t&&t.closest('#live .slot[data-si]');if(!sl){drawLive();return}const M=LIVE.M,us=M.t[0].ci===S.uc?0:1,k=+sl.dataset.si;if(M.t[us].subs<5&&M.t[us].on[k]!=null&&M.t[us].bench.includes(d.id)){doSub(M,us,k,d.id);LIVE.sel=null}drawLive();window.__lvDragEnd=Date.now()};
 document.addEventListener('pointerup',end);document.addEventListener('pointercancel',()=>{if(dg&&dg.el)dg.el.remove();dg=null});
})();

}
