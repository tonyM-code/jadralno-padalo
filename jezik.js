/* Slovensko / angleško. Igra je napisana v slovenščini; ob izbiri EN se besedila sproti prevedejo, preden se izrišejo. {} v ključu ujame karkoli in se prenese v prevod. */
const JEZIK = (() => {
  const T = `Pomlad|Spring
Izpitna vprašanja|Exam questions
Kaj je novega|What's new
Toni Mlakar na Instagramu|Toni Mlakar on Instagram
Pozdrav s Triglava|Greetings from Triglav
Z Orlovih glav nad Aljažev stolp, 14 km.|From Orlove Glave to Aljaž Tower, 14 km.
prelet stolpa, pristanek ob koči|pass the tower, land by the hut
Vzleti z Orlovih glav, preleti Bohinj in se dvigni nad Triglav. Nad Aljaževim stolpom pomahaj planincem, potem pristani na Kredarici zraven koče. Pomagaj si s Hitro 3×.|Launch from Orlove Glave, cross Bohinj and climb above Triglav. Wave to the hikers at Aljaž Tower, then land at Kredarica next to the hut. Fast 3× helps.
Orlove glave|Orlove Glave
Kredarica|Kredarica
Pomahaj|Wave
Pomahaj planincem|Wave to the hikers
Leti nizko mimo Aljaževega stolpa in jim pomahaj.|Fly low past Aljaž Tower and wave to them.
Kepanje na Voglu|Snowball fight on Vogel
Trije smučarji na Voglu čakajo na kepo.|Three skiers on Vogel are waiting for a snowball.
trije zadeti smučarji|three skiers hit
Zima je in na Voglu je gneča. Vzleti z Orlovih glav in z dvajsetimi kepami zadeni vsaj tri smučarje. Ne pozabi, da se peljejo. Šteje čas do tretjega zadetka, pristati ni treba.|It is winter and Vogel is busy. Launch from Orlove Glave and hit at least three skiers with twenty snowballs. Remember, they are moving. The time to the third hit counts, no need to land.
Vrzi kepo|Throw a snowball
Beli krog kaže, kam bo padla. Meri malo pred smučarja, ker se pelje.|The white ring shows where it will land. Aim slightly ahead of the skier, who is moving.
Planinci ti mahajo nazaj|The hikers wave back
Zdaj pristani na Kredarici|Now land at Kredarica
Aljažev stolp|Aljaž Tower
Pomahaj nad Aljaževim stolpom|Wave above Aljaž Tower
bližje kot 300 m|closer than 300 m
Pristani na Kredarici|Land at Kredarica
na tarči ob koči|on the target by the hut
Najprej moraš preleteti Aljažev stolp.|You have to fly past Aljaž Tower first.
Planinci na Triglavu ti mahajo|The hikers on Triglav are waving to you
Trije zadeti!|Three hit!
Uživaj v razgledu|Enjoy the view
Zadetek!|Hit!
Zadeti smučarji: {} od 3|Skiers hit: {} of 3
Meri malo pred smučarja|Aim slightly ahead of the skier
Zadeti: {} od 3|Hit: {} of 3
Kep je zmanjkalo|Out of snowballs
kep še {}|{} snowballs left
Konec čez {} s|Ends in {} s
Zadel si {} od 3 smučarjev.|You hit {} of 3 skiers.
Smučar|Skier
Balončkov je zmanjkalo|Out of balloons
vsaj 15 mokrih|at least 15 soaked
Pripravljam zemljevid …|Preparing the map …
Gorenjska|Upper Carniola
Dolenjska|Lower Carniola
Notranjska|Inner Carniola
Štajerska|Styria
Koroška|Carinthia
Bela krajina|White Carniola
Vsa vprašanja|All questions
{} vprašanj|{} questions
najboljše {} %|best {} %
Za izpit: vsaj {} %|To pass: at least {} %
Poglej animacijo|Watch the animation
Pokaži še enkrat|Show again
Pokaži pravilno|Show the right one
Naslednje|Next
Končaj|Finish
Pravilno|Correct
Ni pravilno|Not correct
Rezultat|Result
Ponovi napačne|Repeat the wrong ones
Predmeti|Subjects
Opravljeno!|Passed!
Še malo vaje|A bit more practice
Zapri vprašanja|Close questions
Vprašanja so v slovenščini, kot na izpitu.|The questions are in Slovenian, as in the exam.
Oblaki|Clouds
Naravni|Natural
Hitrejši|Faster
Poligonski|Low-poly
Podrobnosti|Detail
Malo|Low
Srednje|Medium
Veliko|High
Ostrina slike|Sharpness
Vidljivost|Visibility
kristalno|crystal clear
običajno|normal
soparno|hazy
Kristalno kot po fronti.|Crystal clear, as after a front.
Običajen dan.|A normal day.
Poletna soparica.|Summer haze.
Padala|Wings
Odklepanje|Unlocking
Vsa odklenjena|All unlocked
Novo padalo!|New wing!
Odklenjeno|Unlocked
nizki in srednji B|low and mid B
starine|vintage wings
akro padala|acro wings
razred {}|{} class
Vzemi {}|Take {}
Zaklenjeno. Odklene se, ko opraviš varnostne vaje nad jezerom.|Locked. It unlocks once you finish the safety training over the lake.
Zaklenjeno. Odklene se pri {} opravljenih nalogah in vajah, imaš jih {}.|Locked. It unlocks at {} completed tasks and lessons, you have {}.
Škofja Loka, polje ob Sori|Škofja Loka, field by the Sora
Z Gabrške gore čez Lubnik, 9 km.|From Gabrška gora over Lubnik, 9 km.
pristanek na polju|landing on the field
Čez Lubnik v Škofjo Loko|Over Lubnik to Škofja Loka
Vzleti z Gabrške gore, leti ob grebenu čez Lubnik in pristani na polju ob Sori pred Škofjo Loko, 9 km daleč.|Take off from Gabrška gora, follow the ridge over Lubnik and land on the field by the Sora outside Škofja Loka, 9 km away.
Polje ob Sori|Sora field
Poletje|Summer
Jesen|Autumn
Zima|Winter
Jutro|Morning
Dan|Day
Večerna ura|Evening
Jadralno|Para
padalstvo|gliding
Slovenija|Slovenia
Avtor:|Author:
Verzija: 1.41|Version: 1.41
Nova igra|New game
Nastavitve|Settings
Knjiga letov|Logbook
13 pilotov|13 pilots
Leti|Flights
Rekordi|Records
Izbriši let|Delete flight
Res izbrišem?|Really delete?
Knjiga je še prazna. Vsak let, daljši od 20 sekund, se vpiše sam.|The logbook is still empty. Every flight over 20 seconds is saved automatically.
Prelet|Distance
Najvišje|Highest
Pot|Track
mehak|soft
trd|hard
padec|crash
drevo|tree
voda|water
nevihta|storm
Nevihta|Storm
Sunki|Gusts
šibki|light
zmerni|moderate
močni|strong
Veter je enakomeren.|The wind is steady.
Veter naraste do {} km/h.|Wind rises to {} km/h.
brez|none
včasih|maybe
danes|today
Danes je ne bo.|None today.
Pazi, padalec!|Watch out, another pilot!
Pred tabo, zavij desno|Ahead of you, turn right
Na levi, zavij desno|On your left, turn right
Na desni, zavij levo|On your right, turn left
Trčenje!|Collision!
Trčenje: {}!|Collision: {}!
Trčenje|Collision
Zapletla sta se, vrzi rezervo|You are tangled, throw the reserve
Zapletla sta se, vrzi rezervo: R|You are tangled, throw the reserve: R
Dotik v zraku|Wings touched
Krilo se je zaprlo desno, drži smer|Right side collapsed, hold your heading
Krilo se je zaprlo levo, drži smer|Left side collapsed, hold your heading
Zapletel si se z drugim padalcem. Po trčenju takoj vrzi rezervo.|You got tangled with another pilot. After a collision, throw the reserve at once.
Iz zraka|In the air
Z gore|From launch
125 m nad tarčo.|125 m above target.
Vzletiš sam.|You take off.
Tarča je pred tabo, {} m niže|The target is ahead, {} m below
Pride kmalu po vzletu.|Arrives soon after launch.
V takem vremenu je ni.|Not in this weather.
Možnost {} %.|{} % chance.
Štart|Launch
Višina|Altitude
Čas|Time
Bohinj|Bohinj
Rekordi se pišejo pri prostem letenju in na XC tekmi.|Records count in free flying and in the XC race.
Prelet je največja oddaljenost od štarta. V knjigi: {}, skupaj v zraku {}.|Distance is the farthest point from launch. Flights: {}, total airtime {}.
{} Tvoj rekord tega štarta: najdaljši prelet, {}.|{} Your record from this launch: longest distance, {}.
{} Tvoj rekord tega štarta: najvišja višina, {}.|{} Your record from this launch: highest altitude, {}.
{} Dol si prišel pravočasno, nevihta je še {} km stran.|{} You got down in time, the storm is still {} km away.
{} Nevihta te je ujela, naslednjič pristani prej.|{} The storm caught you, land earlier next time.
{} V sunkih pred nevihto je pristanek skoraj vedno trd.|{} Landing in storm gusts is almost always hard.
Na zahodu raste nevihta|A storm is building in the west
Na jugozahodu raste nevihta|A storm is building in the south-west
Na severozahodu raste nevihta|A storm is building in the north-west
Poglej temen oblak in načrtuj, kje boš pristal|Look for the dark cloud and plan where to land
Grmi!|Thunder!
Nevihta gre proti tebi. Pojdi pristat|The storm is heading your way. Go and land
Pristani zdaj!|Land now!
Čez pol minute pridejo prvi sunki|The first gusts arrive in half a minute
Sunki pred nevihto|Gust front
Leti stran od oblaka in zbijaj višino|Fly away from the cloud and lose height
Drži noge spodaj in krilo proti vetru|Keep your legs down and the wing into wind
V nevihti si|You are in the storm
Ušesa in pospeševalnik, ven izpod oblaka|Big ears and speed bar, out from under the cloud
Nevihta je odšla|The storm has passed
Zrak je hladen, stebri so šibki|The air is cool, thermals are weak
Oblak te vleče vase!|The cloud is sucking you in!
Globoka ušesa ali spirala, takoj|Deep ears or a spiral, now
Globoka ušesa 5 ali spirala, takoj|Deep ears 5 or a spiral, now
Dolinski veter se krepi|The valley wind is picking up
V dolini piha močneje, računaj nanj pri pristanku|It blows harder in the valley, allow for it on landing
nad tabo|overhead
oblaki|clouds
pod visokim oblakom z ostrim robom je steber, razcefran oblak razpada in ne nosi več|a tall cloud with crisp edges marks a thermal, a ragged one is dissolving and no longer lifts
ko zagrmi, pojdi pristat: sunki pridejo prej kot dež|when you hear thunder, go and land: gusts arrive before the rain
Kako se leti|How to fly
Cel zaslon|Full screen
Zapri cel zaslon|Exit full screen
Izberi igro|Choose a game
Nazaj|Back
Teren|Terrain
Oprema|Gear
Gora|Mountain
Vreme|Weather
Krilo|Wing
Sedež|Harness
miren zrak|calm air
termika|thermals
močna termika|strong thermals
Oblaki na|Cloud base
Izberi opremo|Choose gear
Poleti|Fly
Glasnost|Volume
Glasba v meniju|Menu music
Glasba|Music
Šum vetra|Wind noise
Skladba|Track
Naslednja skladba|Next track
Krila|Wings
Jutranja megla|Morning mist
Neonski mrak|Neon dusk
Čez Karavanke|Over the Karavanke
Deževen dan v koči|Rainy day in the hut
Opozorila|Warnings
Vsa|All
Nevarnosti|Dangers
Brez|None
Črta do tal|Line to ground
Vklopljena|On
Izklopljena|Off
Vklopljen|On
Izklopljen|Off
Živa kamera|Live camera
Nagib telefona|Phone tilt
Grafika|Graphics
Filmska|Cinematic
Še enkrat, počasi|Once more, slowly
Podoba|Look
Naravna|Natural
Risana|Illustrated
Lepa|Nice
Hitra|Fast
Zabris gibanja|Motion blur
Telo|Body
nežen zavoj s 30 % zavore, za kroženje v stebru (na Macu ⌘ ali ⌥)|gentle turn with 30 % brake, for circling in a thermal (⌘ or ⌥ on a Mac)
na tleh: teci, ustavi in stopi nazaj|on the ground: run, stop and step back
na tleh stopi pod krilo, v zraku prenos teže|on the ground step under the wing, in the air shift your weight
Komande|Brakes
leva in desna zavora, kratki potegi odpirajo zaprto konico|left and right brake, short pumps reopen a collapsed tip
obe zavori: ujame padalo, ko skoči naprej. Če držiš predolgo, sledi zlom|both brakes: catch a surge, hold too long and the wing stalls
pospeševalnik v zraku|speed bar in the air
spirala v levo,|spiral to the left,
v desno|to the right
zraven zavore: hitro do konca, z eno zavoro gre v negativno|with a brake: fast and full, one brake alone enters a spin
Igralni plošček|Gamepad
leva in desna zavora, čim globlje pritisneš, tem bolj zavira|left and right brake, the deeper you press, the more it brakes
leva palica|left stick
prenos teže, desna palica obrača pogled|weight shift, the right stick turns the view
teci in pospeševalnik, ušesa, B-stall|run and speed bar, big ears, B-stall
pogled, premor|view, pause
rezerva: pritisni obe palici hkrati|reserve: press both sticks at once
Ostalo|Other
pogled, zemljevid|view, map
pokaži veter, pokaži stebre|show wind, show thermals
ušesa, globoka ušesa (samo s pospeševalnikom), B-stall|big ears, deep ears (only with speed bar), B-stall
zapiranja, samo v vajah nad jezerom in akru|collapses, only in the lake exercises and acro
počasi, trikrat hitreje|slow motion, three times faster
premor|pause
Hiše in ceste na Gabrški gori, v Preddvoru, Poljanah, na Bledu, v Gozdu, Seničnem, Rudnem, Bohinju, Tolminu, na Starem vrhu, Kobali, Slajki, v Škofji Loki, Vipavski dolini, Cerkljah, Železnikih, Cerknici, Loški dolini in Preboldu: ©|Houses and roads at Gabrška gora, Preddvor, Poljane, Bled, Gozd, Senično, Rudno, Bohinj, Tolmin, Stari vrh, Kobala, Slajka, Škofja Loka, Vipava valley, Cerklje, Železniki, Cerknica, Lož valley and Prebold: ©
Levi palec drži levo, desni desno zavoro. Povleci navzdol za več zavore. Na štartu tapni Teci.|Left thumb holds the left brake, right thumb the right one. Pull down for more brake. Tap Run at launch.
Relief: Terrain Tiles (SRTM in drugi viri). Za igro, ne za načrtovanje letov.|Relief: Terrain Tiles (SRTM and other sources). For play, not for flight planning.
Premor|Paused
Nadaljuj|Resume
Začni znova|Start again
Nazaj na meni|Back to menu
Meni|Menu
Pogled|View
Pogled (C)|View (C)
Pokaži veter (T)|Show wind (T)
Pokaži stebre (E)|Show thermals (E)
Zemljevid (Z)|Map (Z)
Počasi (M)|Slow (M)
Trikrat hitreje (H)|Three times faster (H)
Meni (P)|Menu (P)
Veter|Wind
Stebri|Thermals
Zemljevid|Map
Počasi|Slow
Hitro 3×|Fast 3×
Označi si svojo pot|Mark your route
Avstrija|Austria
Italija|Italy
Madžarska|Hungary
Hrvaška|Croatia
Jadransko morje|Adriatic Sea
Bosna in Hercegovina|Bosnia and Herzegovina
Zemljevid Slovenije|Map of Slovenia
Izberi regijo|Choose a region
Izberi prizorišče|Choose a venue
Klikni prizorišče.|Click a venue.
Klikni vzletišče. Zelena so tista, kjer si že letel.|Click a launch site. Green ones are where you have already flown.
Tu si že letel|You have flown here
Povleci in obrni pokrajino.|Drag to turn the landscape.
Klikni vzletišče.|Click a launch site.
Vsa Slovenija|All of Slovenia
Tu še ni vzletišč.|No launch sites here yet.
Odpri zemljevid Slovenije|Open the map of Slovenia
Izberi, kam hočeš leteti|Choose where you want to fly
Klikni na zemljevid in dodaj točko. Zadnja je cilj.|Click the map to add a point. The last one is the goal.
Zemljevid za načrtovanje poti|Route planning map
Še brez točk|No points yet
Razveljavi|Undo
Pobriši vse|Clear all
Končano|Done
Tja karta ne seže|The map does not reach there
Največ 9 točk|9 points at most
Točka {}|Point {}
{} točka, {} km|{} point, {} km
{} točki, {} km|{} points, {} km
{} točke, {} km|{} points, {} km
{} točk, {} km|{} points, {} km
Cilj je dosežen!|Goal reached!
Tvoja pot preletena v {}|Your route flown in {}
Tvoja pot: {} od {}|Your route: {} of {}
Zaslon na variu|Vario screen
V jedru|In the core
Številke|Numbers
Steber|Thermal
Zamenjaj zaslon (V)|Change screen (V)
Vario: številke|Vario: numbers
Vario: zemljevid|Vario: map
Vario: steber|Vario: thermal
Finesa do cilja|Glide to goal
Išči dviganje|Search for lift
Jedro|Core
levo|left
desno|right
naravnost|ahead
za tabo|behind
Prenizko za Hitro 3×|Too low for Fast 3×
Deluje, ko si vsaj 70 m nad tlemi|Works from 70 m above the ground
Hitro 3× deluje šele v zraku|Fast 3× only works in the air
Vsaj 70 m nad tlemi|At least 70 m above the ground
Hitro 3× se je izklopil|Fast 3× switched off
Do tal je manj kot 70 m|Less than 70 m to the ground
Zvok|Sound
Zaslon|Screen
Zapri|Close
Približaj|Zoom in
Oddalji|Zoom out
Zapri zemljevid|Close map
Zapri levo|Collapse left
Frontalno|Frontal
Zapri desno|Collapse right
Ušesa|Big ears
Globoka ušesa|Deep ears
Rezerva|Reserve
Vpisna knjiga|Summit log
Naprej na štart|On to launch
Še enkrat|Again
Pogled na let|Flight view
Zemljevid leta|Flight map
Višina med letom|Altitude during flight
Zemljevid s tvojo lego|Map with your position
Letni čas|Season
Del dneva|Time of day
Od kod piha veter|Where the wind blows from
Moč vetra|Wind strength
Meja oblakov nad štartom|Cloud base above launch
Prejšnje vzletišče|Previous launch
Naslednje vzletišče|Next launch
Prejšnji model|Previous model
Naslednji model|Next model
Jezik|Language
Blegoš, štart|Blegoš, launch
Bevkov vrh, pristani|Bevkov vrh, land
Ratitovec, preleti|Ratitovec, fly over
Hotavlje, cilj|Hotavlje, goal
CILJ PRELETA|XC GOAL
PIKA TEKMA|SPOT LANDING
CILJ|GOAL
Levo te dviguje|Lift on your left
Desno te dviguje|Lift on your right
Tam je steber. Nagni se tja in zavij vanj.|There is a thermal. Lean that way and turn into it.
Pogled od zadaj|View from behind
Pogled iz sedeža|View from the harness
Pogled od strani|Side view
Pogled od blizu|Close view
GoPro na vrvici|GoPro on a string
GoPro na čeladi|Helmet GoPro
Veter je viden|Wind is visible
Daljša črta je hitrejši veter. Oranžna gre gor, modra dol, vijugasta je turbulenca.|A longer line is faster wind. Orange rises, blue sinks, wavy means turbulence.
Ušesa ostanejo notri|The ears stay in
Cukaj obe zavori: kratko povleci in spusti|Pump both brakes: short pull and release
Cukaj ↓: kratko potegni in spusti|Pump ↓: short pull and release
Drži Pospeševalnik, brez njega gre krilo v prevlečen let|Hold the speed bar, without it the wing enters a deep stall
Drži pospeševalnik ↑, brez njega gre krilo v prevlečen let|Hold the speed bar ↑, without it the wing enters a deep stall
Stebri so vidni|Thermals are visible
Trenutno ni stebrov|No thermals right now
Široki so nad sončnimi polji. Ob robu gozda se trgajo kratki mehurji.|Wide ones form over sunny fields. Short bubbles break off at the forest edge.
V mirnem zraku so prešibki. Izberi termiko.|They are too weak in calm air. Choose thermals.
Met rezerve|Reserve thrown
Rezerva je odprta|Reserve is open
Pilot po C-vrvicah vleče krilo k sebi, ti pripravi noge|The pilot pulls the wing in by the C-lines, get your legs ready
Zapiranja vadiš nad jezerom|Practise collapses over the lake
B-stall tu ni na voljo|B-stall is not available here
Globoka ušesa tu niso na voljo|Deep ears are not available here
V meniju izberi Šola in Vaje nad jezerom ali Akro|In the menu choose School, then Lake exercises or Acro
Vadiš jih nad jezerom, v akru in pri prostem letenju|Practise them over the lake, in acro and in free flight
Plošček je priklopljen|Gamepad connected
LT in RT sta zavori, leva palica telo, A teče in pohodi pospeševalnik|LT and RT are brakes, left stick is the body, A runs and pushes the speed bar
Nagni telefon|Tilt the phone
Levo ali desno preneseš težo in zaviješ|Left or right shifts your weight and turns
Akro|Acro
Zavore so globoko|Brakes are deep
Krilo je tik pred zlomom|The wing is about to stall
Prebold, šolski hrib|Prebold, training hill
Nizek travnat hrib za prve polete.|A low grassy hill for first flights.
Slajka, zgornji štart|Slajka, upper launch
Pristanek je v Hotavljah, ob slovenski zastavi.|Landing is in Hotavlje, by the Slovenian flag.
Slajka, spodnji štart|Slajka, lower launch
Slajka spodaj|Slajka lower
nad Hotavljami|above Hotavlje
Tarča je v dolini nad Hotavljami.|The target is in the valley above Hotavlje.
Pod štartom je domačija, na levi cerkev sv. Volbenka.|A farm lies below launch, St Wolfgang's church on the left.
Ozka polica med drevjem, spredaj skoraj prepad.|A narrow ledge between trees, almost a cliff in front.
Ustavil si se na robu|You stopped at the edge
Krilo mora leteti že na polici|The wing must be flying while you are on the ledge
Krilo mora biti nad glavo, preden stečeš do roba|Get the wing overhead before you run to the edge
Dražgoše, spodnji štart|Dražgoše, lower launch
Travnik nad vasjo, spodaj sta cerkev in spomenik.|A meadow above the village, church and monument below.
Preddvor, ob jezeru Črnava|Preddvor, by Lake Črnava
Pristanek je na travniku med vasjo in jezerom. Za tabo je Storžič.|Landing is on the meadow between the village and the lake. Storžič is behind you.
Kramar ob Bohinjskem jezeru|Kramar by Lake Bohinj
Zelo kratek štart na robu nad Bohinjskim jezerom. Pristanek je na travniku ob parkirišču nad plažo.|A very short launch on the edge above Lake Bohinj. Landing is on the meadow by the car park above the beach.
Ambrož pod Krvavcem|Ambrož below Krvavec
Grad pri Cerkljah|Grad near Cerklje
Zelo ozka poseka med smrekami, spodaj je ovinek ceste. Vzleti naravnost.|A very narrow strip among spruces with a road bend below. Take off straight ahead.
Štart je po smučarski poseki proti SV, čez kočo. Za Poljane zavij desno čez Četeno Ravan in vmes ujemi steber.|Launch down the ski-slope clearing to the NE, over the hut. For Poljane turn right over Četena Ravan and catch a thermal on the way.
Kratek in strm štart tik pod cerkvijo sv. Lovrenca. Pristanek je ob kozolcu v Polhovem Gradcu.|A short, steep launch right below the church of St Lawrence. You land by the hayrack in Polhov Gradec.
Vzletiš na Orlovih glavah, tik ob sedežnici, in pristaneš pri Kramarju ob jezeru. Pozimi smučišče dela. Naprej lahko letiš do Triglava ali vse do Bleda.|You launch at Orlove Glave, right by the chairlift, and land at Kramar by the lake. In winter the ski resort is running. From here you can fly on to Triglav or all the way to Bled.
polje pri Martinjaku|field near Martinjak
Pod tabo je Cerkniško jezero.|Lake Cerknica lies below you.
Vrhnika pri Ložu|Vrhnika near Lož
Štart nad Loško dolino.|Launch above the Lož valley.
Rob Trnovskega gozda nad Vipavsko dolino.|The edge of the Trnovo forest above the Vipava valley.
Log pri Vipavi|Log near Vipava
Rob planote Gora nad Vipavsko dolino.|The edge of the Gora plateau above the Vipava valley.
Velik travnat vrh nad Tolminom. Preleti mesto in pristani ob Soči pri kampu Gabrje.|A large grassy summit above Tolmin. Fly over the town and land by the Soča at Camp Gabrje.
kamp Gabrje|Camp Gabrje
Najožja in najkrajša poseka, zato je do zadnjega pod nogami strmo. Za krošnjami je Sorško polje, v steber pa se da do Škofje Loke in gradu.|The narrowest and shortest clearing, but steep right to the end. Beyond the treetops lies the Sora plain; with a thermal you can reach Škofja Loka and its castle.
travnik pri Sori|meadow near Sora
Pod štartom je pastirska ograja, do nje moraš že leteti. Pristanek je v Hotavljah, ob slovenski zastavi.|There is a pasture fence below launch, be airborne before you reach it. Landing is in Hotavlje, by the Slovenian flag.
Spotaknil si se čez ograjo|You tripped over the fence
Odlepi se, preden pritečeš do nje|Lift off before you reach it
Škofjeloško hribovje|Škofja Loka Hills
Julijske Alpe|Julian Alps
Karavanke in Kamniške Alpe|Karavanke, Kamnik Alps
Primorska|Slovene Littoral
Notranjska in Ljubljana|Inner Carniola and Ljubljana
Štajerska in Koroška|Styria and Carinthia
Pokrajina|Region
Preleti Ratitovec, pristani in se vpiši na Bevkovem vrhu, cilj je v Hotavljah.|Fly over Ratitovec, land and sign the log on Bevkov vrh, goal is in Hotavlje.
Bohinjsko jezero|Lake Bohinj
Blejsko jezero|Lake Bled
Začneš v zraku. Pristanek je na travniku Kramar ob jezeru.|You start in the air. Landing is on the Kramar meadow by the lake.
Vzlet|Launch
Dvig krila, vzlet in prvi zavoji v Preboldu. Padalo A, odprti sedež.|Inflating the wing, launch and first turns at Prebold. A wing, open harness.
Prosto letenje|Free flight
Izberi vzletišče in leti, kamor želiš.|Pick a launch and fly wherever you like.
Vaje nad jezerom|Lake exercises
Šest nalog nad Bohinjem, od kroga do zloma. Padalo C, zaprti sedež.|Six tasks above Bohinj, from a full turn to a stall. C wing, pod harness.
Vsi liki z akro tekme, korak za korakom, in pristanek na splavu.|All the contest tricks, step by step, and the raft landing.
Pristanek|Landing
Z osmicami zbij višino in pristani v kvadrat proti vetru. Padalo A, odprti sedež.|Lose height with figure eights and land in the square, into wind. A wing, open harness.
Pika tekma|Spot landing
Akro tekma|Acro contest
Pristanek na splavu|Raft landing
Pristanek na splavu: {}|Raft landing: {}
sredina prinese 20 točk|the centre is worth 20 points
Pristanek nanj prinese do 20 točk. Do splava je {} m. Liki pod {} m ne štejejo|Landing on it is worth up to 20 points. It is {} m away. Tricks below {} m do not count
Prenizko za nov lik|Too low for another trick
Pristani na splavu, po novem začetku nadaljuješ tukaj|Land on the raft, you continue from here after a restart
nihaj levo in desno, vsakič višje|swing left and right, higher each time
dva kroga in čist izhod|two turns and a clean exit
A ves čas, ← v ritmu|A all the time, ← in rhythm
krilo odneha, spustiš in ga ujameš|the wing stalls, you release and catch it
iz spirale čez vrh|from a spiral over the top
proti vetru, zavri tik nad splavom|into the wind, brake just above the raft
Rumeno okence na levi pove, kateri gib je zdaj na vrsti|The yellow box on the left tells you the next move
Zavij šele, ko si na vrhu nihaja, potem bo nagib večji|Turn only at the top of the swing, then the bank grows
Spusti počasi in počakaj, da se krilo umiri|Release slowly and wait for the wing to settle
Drži A, z ← pa delaj izrazitejši ritem|Hold A and make a stronger rhythm with ←
Spusti, ko je krilo nad glavo, in ga ujemi, ko skoči naprej|Release when the wing is overhead and catch the surge
Po obratu spusti in ujemi krilo z ↓|After going over, release and catch the wing with ↓
drži A in ←|hold A and ←
drži D in →|hold D and →
spusti vse|release all
drži A, spusti ←|hold A, release ←
na kratko ↓|short ↓
nagib levo in leva zavora|lean left and left brake
nagib desno in desna zavora|lean right and right brake
obe zavori do konca|both brakes all the way
spusti zavori|release the brakes
nagib levo, levo zavoro spusti|lean left, release the left brake
spusti, nagib v levo|release, lean left
spusti, nagib v desno|release, lean right
na kratko obe zavori|short pull on both brakes
ujemi ga, ko skoči naprej|catch the surge
krilo naj se umiri|let the wing settle
dovolj, umiri krilo|enough, settle the wing
nagib {}°, zamenjaj stran pri {}° ({} od 3)|bank {}°, switch sides at {}° ({} of 3)
nagib naj popusti|let the bank ease
povleci, spet strmo ({} od 2)|pull, steep again ({} of 2)
{} g, krog {}|{} g, turn {}
spravi krilo v spiralo|bring the wing into a spiral
do konca, dokler krilo ne odneha|all the way until the wing stalls
krilo je še zadaj, čakaj|the wing is still behind, wait
zlom, drži trdno|stalled, hold firmly
SPUSTI!|RELEASE!
krilo je nad glavo|the wing is overhead
Akro krilo|Acro wing
spirala do 4,5 g, zdaj {} g|spiral to 4.5 g, now {} g
krilo se vzpenja|the wing is climbing
umiri krilo in začni znova|settle the wing and start again
spirala je prepočasna, začni znova|the spiral is too slow, start again
zdaj čez vrh, drži|over the top now, hold
zavri tik nad splavom|brake just above the raft
Zbij višino|Lose height
osmice pred splavom, {} m do splava, {} m visoko|figure eights before the raft, {} m to go, {} m up
Obleti splav|Fly around the raft
pristani proti vetru, {} m do splava, {} m visoko|land into the wind, {} m to go, {} m up
Naravnost na splav|Straight to the raft
{} m do splava, {} m visoko|{} m to the raft, {} m up
Vse opravljeno|All done
Zdaj pa na tekmo|Now try the contest
opravljeno|done
za opravljeno je treba {}|you need {} to pass
nagib mora bolj zanihati|the bank must swing more
Še enkrat: {}|Again: {}
Vsi liki opravljeni!|All tricks done!
Zdaj te čaka akro tekma.|The acro contest is waiting.
Na splavu!|On the raft!
{} m od sredine.|{} m from the centre.
Mimo splava|Missed the raft
Čoln je že na poti.|The boat is on its way.
splav na jezeru|the raft on the lake
Začneš 1500 m nad jezerom. Za konec pristani na splavu s tarčo.|You start 1500 m above the lake. Finish by landing on the target raft.
Bohinj ali Bled. Sestavi svoj program, za konec pristani na splavu.|Bohinj or Bled. Build your own routine and finish by landing on the raft.
Pristanek v piko, dolg prelet ali akro nad jezerom.|Spot landing, a long cross-country flight or acro above the lake.
Wingover|Wingover
Nihaj|Pitch swings
Asimetrična spirala|Asymmetric spiral
drži ↓, spusti, ponavljaj v ritmu|hold ↓, release, repeat in rhythm
D in →, nato A in ←, v ritmu|D and →, then A and ←, in rhythm
A in ←, vsaj 2 kroga, čist izhod|A and ←, at least 2 turns, clean exit
v spirali ← spuščaj in vleci, da nagib niha|in the spiral release and pull ← so the bank swings
drži ↓, spusti, ko je krilo nad glavo|hold ↓, release when the wing is overhead
A in ← do 4,5 g, nato D in →|A and ← to 4.5 g, then D and →
+{} točk|+{} points
+{} točk, ponovitev šteje pol|+{} points, a repeat counts half
+{} točk, povezava +10 %|+{} points, link +10%
Zdaj na splav|Now to the raft
Prvi let|First flight
Naloga dneva|Task of the day
Z vodenjem v zraku: vzlet, zavoj, steber in pristanek.|Guided in the air: launch, turns, a thermal and landing.
Vsak dan nov izziv, za vse enak.|A new challenge every day, the same for everyone.
Vzlet, pristanek, voden prvi let, vaje in akro.|Take-off, landing, a guided first flight, exercises and acro.
Vzleti, ujemi steber in pristani|Launch, catch a thermal and land
Vsak gib ti sproti pove rumeno okence. Leti počasi, nikamor se ne mudi.|The yellow box tells you every move as you go. Take it slowly, there is no rush.
Odleti čim dlje|Fly as far as you can
Šteje razdalja od štarta do pristanka.|The distance from launch to landing counts.
Dvigni se čim višje|Climb as high as you can
Šteje največja višina nad štartom, na koncu pa moraš še pristati.|The greatest height above launch counts, but you must land in the end.
Pristani čim bližje sredini|Land as close to the centre as you can
Šteje razdalja do sredine pristajališča.|The distance to the centre of the landing field counts.
Ostani v zraku čim dlje|Stay in the air as long as you can
Šteje čas do pristanka, največ 15 minut.|The time until landing counts, 15 minutes at most.
Danes najboljši|Best today
še ni rezultata|no result yet
Kopiraj rezultat|Copy result
Kopirano|Copied
Kopiranje ni uspelo|Copying failed
Zadnjih sedem dni|Last seven days
Zrak|Air
Posnetek|Replay
Končaj posnetek|End replay
Še en poskus|Another try
Ta let ne šteje|This flight does not count
Šteje samo pristanek na nogah. Poskusi še enkrat.|Only a landing on your feet counts. Try again.
Rezultat je vpisan|Result saved
Nov najboljši rezultat dneva|New best result of the day
15 minut je polnih|The 15 minutes are up
Zdaj samo še varno pristani|Now just land safely
Poskus|Attempt
Dni zapored|Days in a row
Koraki|Steps
Ujemi steber|Catch the thermal
Pristani|Land
Prvi let je uspel!|Your first flight worked!
Pohodniki ti mahajo|Hikers are waving at you
Steber pustiva za drugič|We will leave the thermal for next time
Višine je ravno še za varen pristanek|There is just enough height for a safe landing
Tvoj let|Your flight
tapni Teci|tap Run
malo leve zavore|a little left brake
malo desne zavore|a little right brake
drži ←|hold ←
drži →|hold →
na kratko ←|short tap ←
na kratko →|short tap →
počakaj|wait
krilo pada, takoj boš poskusil znova|the wing is falling, you will try again in a moment
teci in potegni krilo s tal|run and pull the wing off the ground
ujemi krilo, da te ne prehiti|catch the wing so it does not overtake you
krilo gre na levo, stopi podenj|the wing is going left, step under it
krilo gre na desno, stopi podenj|the wing is going right, step under it
krilo je nad glavo, teci do vzleta|the wing is overhead, run until you take off
A in →|A and →
D in ←|D and ←
nagib levo|tilt left
nagib desno|tilt right
noge skupaj|feet together
rezerva te nosi do tal|the reserve carries you down
pusti krilo leteti|let the wing fly
zavij v levo, dokler ne obrneš za 30°|turn left until you have turned 30°
zdaj še v desno|now to the right
zdaj še v levo|now to the left
bravo|well done
v stebru si pridobil 40 m|you gained 40 m in the thermal
zavij levo proti oranžnemu stebru|turn left towards the orange column
zavij desno proti oranžnemu stebru|turn right towards the orange column
zavij levo proti pristajališču|turn left towards the landing field
zavij desno proti pristajališču|turn right towards the landing field
zavri do konca, zdaj!|brake all the way, now!
leti naravnost, pripravi obe zavori|fly straight, get both brakes ready
obrni se proti vetru|turn into the wind
dovolj nagiba, naj se krilo umiri|enough bank, let the wing settle
proti vetru, pusti krilo leteti|into the wind, let the wing fly
naravnost v sredino stebra, še {} m|straight into the core, {} m to go
kroži v dvigu, pridobil si {} od 40 m|circle in the lift, gained {} of 40 m
naravnost do pristajališča, še {} m|straight to the landing field, {} m to go
previsoko si, kroži ob kvadratu, še {} m|too high, circle beside the square, {} m left
previsoko si, kroži, tipka H pospeši čas|too high, keep circling, the H key speeds up time
previsoko si, kroži, gumb Hitro 3× pospeši čas|too high, keep circling, the 3× button speeds up time
Poskusi: {}, dni zapored: {}|Attempts: {}, days in a row: {}
Poskusi: {}|Attempts: {}
Dni zapored: {}|Days in a row: {}
Nagib {}°|Bank {}°
Dvig {} m/s|Lift {} m/s
Najvišja točka, {} m|Highest point, {} m
{}. To je tvoj prvi rezultat danes.|{}. This is your first result today.
{}. Prej si imel {}.|{}. Your previous best was {}.
{}. Danes najboljši: {}.|{}. Best today: {}.
Vzletel si, se dvignil in pristal točno v kvadratu. Zdaj izberi svoj hrib v prostem letenju.|You launched, climbed and landed right in the square. Now pick your own hill in free flight.
Vzletel si, krožil in varno pristal. Zdaj izberi svoj hrib v prostem letenju.|You launched, circled and landed safely. Now pick your own hill in free flight.
{} Poskusi še enkrat, okence te bo spet vodilo.|{} Try again, the box will guide you once more.
Pokaži trike nad jezerom. Točke vseh likov se seštevajo, najvišji seštevek zmaga.|Show your tricks above the lake. The points of all tricks add up and the highest total wins.
Več točk|More points
Težji lik: looping do 50, zlom in asimetrična spirala do 30, spirala in wingover do 20|Harder tricks: looping up to 50, stall and asymmetric spiral up to 30, spiral and wingover up to 20
Velik nagib in miren izhod|Steep bank and a calm exit
Nov lik v 6 sekundah po prejšnjem: +10 %|A new trick within 6 seconds of the last: +10 %
Manj točk|Fewer points
Ponovljen lik šteje pol|A repeated trick counts half
Vsako zapiranje krila: −3|Every wing collapse: −3
Pod 100 m nad vodo liki ne štejejo več|Below 100 m above the water tricks no longer count
Za konec|To finish
Pristani na splavu, sredina prinese 20 točk|Land on the raft, the centre is worth 20 points
Trd pristanek na splavu: 4 točke|Hard landing on the raft: 4 points
V vodo ali mimo: nič|In the water or off target: nothing
Nasprotniki letijo hkrati s tabo. Barva dima je ista kot ob imenu na lestvici.|Your rivals fly at the same time. Their smoke matches the colour next to the name on the board.
Tvoje mnenje|Your feedback
Pomagaj, da skupaj izboljšamo igro. Napiši, kaj bi rad še dodal, kaj manjka in ali si opazil kakšno napako.|Help us make the game better together. Tell us what you would add, what is missing and whether you found a bug.
Komentar|Comment
Ime (ni obvezno)|Name (optional)
Pošlji|Send
Najprej kaj napiši.|Write something first.
Pošiljam …|Sending …
Hvala! Komentar je poslan.|Thank you! Your comment was sent.
Pošiljanje zdaj ne gre. Komentar je shranjen in se pošlje ob naslednjem obisku.|Sending does not work right now. The comment is saved and will be sent on your next visit.
Osveži proslavo pri spomeniku.|Cool off the celebration at the monument.
vsaj 15 mokrih in pristanek|at least 15 people wet and a landing
Mokra proslava|Wet celebration
Pri spomeniku v Dražgošah je proslava in sonce žge. S spodnjega štarta nad vasjo odnesi dvajset vodnih balončkov in osveži čim več ljudi. Višino si nabereš v stebru ob spomeniku. Ko zmanjka balončkov, je naloge konec, pristati ni treba.|There is a celebration at the Dražgoše monument and the sun is burning. Take twenty water balloons from the lower launch above the village and cool off as many people as you can. Gain height in the thermal next to the monument. When you run out of balloons the task ends, no need to land.
Vrzi balonček|Drop balloon
Beli krog na tleh kaže, kam bi padel. Spusti ga, ko je krog med ljudmi.|The white ring on the ground shows where it would land. Let go when the ring is over the people.
Vsi so mokri!|Everyone is wet!
Mokri: {} od 60|Wet: {} of 60
Čof!|Splash!
Mimo|Missed
Počakaj, da je beli krog med ljudmi|Wait until the white ring is over the people
balončkov še {}|{} balloons left
Proslava je pri spomeniku|The celebration is at the monument
Spomenik|Monument
Začni nastop|Start your run
27 zabavnih izzivov po Sloveniji.|27 fun tasks around Slovenia.
Postani Krokar|Become a Raven
Z Dražgoške gore na vrh Ratitovca.|From Dražgoška gora to the top of Ratitovec.
Vzleti z Dražgoške gore, preleti 7 km in pristani na vrhu Ratitovca, 500 m višje od štarta. Tam zgoraj so krokarji doma.|Take off from Dražgoška gora, fly 7 km and land on top of Ratitovec, 500 m above launch. Ravens are at home up there.
20 zabavnih izzivov po Sloveniji.|20 fun tasks around Slovenia.
Leti s kraguljem|Fly with the goshawk
Zadaj za klubskim ptičem nad Slajko.|Behind the club bird above Slajka.
Nad Slajko te čaka kragulj. Leti tik za njim, dokler ne odleti, potem pristani v Hotavljah. Šteje čas, ko si mu bližje kot 20 m.|A goshawk is waiting for you above Slajka. Stay right behind it until it flies away, then land in Hotavlje. The time you spend within 20 m of it counts.
vsaj 1 minuta ob kragulju in pristanek|at least 1 minute beside the goshawk and a landing
Sledi mu|Follow it
Zavij, ko zavije on. Občasno zavije zelo ostro.|Turn when it turns. Now and then it turns very sharply.
Ob kragulju {}|With the goshawk {}
leti za njim, bližje kot 20 m|follow it, closer than 20 m
Ena minuta s kraguljem|One minute with the goshawk
Pristani ali leti z njim naprej|Land or keep flying with it
Kragulj je odletel|The goshawk has flown away
Kragulj|Goshawk
Kragulju nisi prišel dovolj blizu.|You did not get close enough to the goshawk.
Ujel si kragulja|You caught up with the goshawk
Zdaj zavijaj z njim|Now turn with it
19 zabavnih izzivov po Sloveniji.|19 fun tasks around Slovenia.
Naloga|Task
Še ni opravljeno|Not completed yet
Najboljši rezultat:|Best result:
Za opravljeno|To complete
Vse naloge opravljene!|All tasks completed!
Naloga opravljena!|Task completed!
Nov najboljši rezultat|New best result
Skoraj! Za opravljeno: {}.|Almost! To complete: {}.
Tvoj rezultat: {}.|Your result: {}.
Nov najboljši rezultat, prej si imel {}.|New best result, before it was {}.
Najboljši rezultat ostaja {}.|Your best result is still {}.
Opravljene naloge|Tasks completed
Poskusiš lahko večkrat, šteje najboljši rezultat.|Try as often as you like, the best result counts.
Okoli je sama voda, tarča je ob cerkvi.|Water all around, the target is by the church.
pristanek do 60 m od tarče|land within 60 m of the target
Trije zvoniki v Škofji Loki te čakajo.|Three bell towers in Škofja Loka await you.
vsi trije zvonovi in pristanek|all three bells and a landing
Z Vogarja čez dolino na sosednji vrh.|From Vogar across the valley to the next peak.
pristanek na vrhu|land on the summit
Deset balonov nad Bohinjskim jezerom.|Ten balloons above Lake Bohinj.
vsaj 5 balonov in pristanek|at least 5 balloons and a landing
Juha na Kriški gori se hladi.|The soup at Kriška gora is getting cold.
Osem obročev po vrsti, ura teče.|Eight rings in order, the clock is ticking.
vseh 8 obročev in pristanek|all 8 rings and a landing
Pristani na dvorišču Blejskega gradu.|Land in the courtyard of Bled Castle.
pristanek na dvorišču|land in the courtyard
Nad Dražgošami je ušlo pet krav.|Five cows have escaped above Dražgoše.
vseh 5 krav in pristanek|all 5 cows and a landing
S Potoške gore na 190 m višji vrh.|From Potoška gora to a peak 190 m higher.
Trije paketi s Kovka v tri vasi.|Three parcels from Kovk to three villages.
vsi trije paketi do 100 m od tarče in pristanek|all three parcels within 100 m of the target and a landing
Pristani na čolnu, ki pluje.|Land on a moving boat.
pristanek na pletni|land on the pletna
S Homa do cerkve na sosednjem hribu.|From Hom to the church on the next hill.
Čim dlje tik nad Bohinjskim jezerom.|As far as you can just above Lake Bohinj.
vsaj 100 m nad gladino in pristanek|at least 100 m above the water and a landing
Z Ratitovca gor in nazaj na isto mesto.|Up from Ratitovec and back to the same spot.
100 m nad štart in pristanek na tarči|100 m above launch and land on the target
Ostani v zraku, a ne predolgo.|Stay in the air, but not too long.
pristanek, preden te ujame|land before it catches you
Preleti na sosednji vrh, 2,5 km daleč.|Fly to the next peak, 2.5 km away.
Pristani med šotori, 540 m nižje.|Land among the tents, 540 m lower.
S Kobale v Tolmin, preden se ohladi.|From Kobala to Tolmin before it gets cold.
v 9 minutah do pristanka|landed within 9 minutes
Čez Selško dolino na vrh, 8 km.|Across the Selca valley to the top, 8 km.
pristanek pri koči|land by the hut
Pristani na Blejskem otoku|Land on Bled Island
Začneš v zraku. Okoli je sama voda. Šteje razdalja do tarče ob cerkvi.|You start in the air. There is water all around. The distance to the target by the church counts.
Blejski grad|Bled Castle
Otok|Island
Pozvoni trikrat|Ring three bells
Leti nizko mimo treh cerkva v Škofji Loki. Ko si dovolj blizu, zvon zazvoni. Šteje čas do tretjega zvona, potem še pristani.|Fly low past three churches in Škofja Loka. When you are close enough, the bell rings. The time to the third bell counts, then land.
Pozvoni|Ring the bell
Preleti manj kot 60 m nad zvonikom in največ 45 m vstran.|Pass less than 60 m above the bell tower and within 45 m to the side.
Preleti pod 60 m|Fly over below 60 m
{} m nad zvonikom|{} m above the tower
Z Lijaka po robu do vrha Kovka, 21 km.|From Lijak along the ridge to the top of Kovk, 21 km.
S Kriške gore mimo Storžiča, 9 km.|From Kriška gora past Storžič, 9 km.
pristanek pri jezeru|landing by the lake
Na kopanje v Preddvor|A swim in Preddvor
Vzleti s Kriške gore, preleti pobočje Storžiča in Sv. Lovrenc ter pristani na travniku ob jezeru v Preddvoru, 9 km daleč.|Take off from Kriška gora, fly past the slopes of Storžič and St Lawrence church and land on the meadow by the lake in Preddvor, 9 km away.
Štart je na travniku pod kočo, za njo je Hudičev boršt. Pristanek je pri jezeru v Preddvoru.|Launch is on the meadow below the hut, with Hudičev boršt behind it. Landing is by the lake in Preddvor.
Štart je na jasi tik pod cerkvico. Preleti gozd, jaso pri Laškem in še en gozd. Pristanek je na travniku takoj za njim, malo nad Bašljem.|Launch is on the clearing just below the little church. Fly over the forest, the Laško meadow and one more forest. Landing is on the meadow right behind it, just above Bašelj.
Po robu na Kovk|Ridge run to Kovk
Vrh Kovka|Top of Kovk
Najdaljša naloga. Vzleti z Lijaka, leti ob grebenu čez Čaven in pristani na vrhu Kovka, 21 km daleč in 380 m višje od štarta. Pomagaj si s Hitro 3×.|The longest task. Take off from Lijak, fly along the ridge past Čaven and land on top of Kovk, 21 km away and 380 m above launch. Fast 3× will help.
Skok na Studor|Hop to Studor
Vzleti z Vogarja, preleti dolino in pristani na vrhu Studora, 2,5 km daleč. Šteje razdalja do sredine.|Take off from Vogar, cross the valley and land on top of Studor, 2.5 km away. The distance to the centre counts.
Slalom med baloni|Balloon slalom
Nad Bohinjskim jezerom je deset balonov. Poči jih čim več in varno pristani.|There are ten balloons above Lake Bohinj. Pop as many as you can and land safely.
Poči balon|Pop a balloon
Zadeni ga s krilom ali s telesom. Naslednji je vedno malo nižje.|Hit it with the wing or your body. The next one is always a little lower.
Kosilo pri koči|Lunch at the hut
Začneš v zraku nad Kriško goro. Pristani čim bližje koči, juha se hladi.|You start in the air above Kriška gora. Land as close to the hut as you can, the soup is getting cold.
Koča|Hut
Obroči nad Lijakom|Rings above Lijak
Osem obročev po vrsti, čas teče od vzleta. Vsak zgrešen obroč doda 20 sekund.|Eight rings in order, the clock runs from take-off. Every missed ring adds 20 seconds.
Skozi obroč|Through the ring
Naslednji obroč je oranžen. Puščica na instrumentu kaže proti njemu.|The next ring is orange. The arrow on the instrument points to it.
Grajska malica|Castle snack
Začneš nad jezerom in letiš z vetrom v hrbet. Preleti grad, obrni proti vetru in čez nizko obzidje pristani na dvorišču.|You start above the lake with the wind behind you. Fly past the castle, turn into the wind and land in the courtyard over the low wall.
Dvorišče|Courtyard
Krave na begu|Runaway cows
Pet krav nad Dražgošami je ušlo iz ograde. Leti nizko nad njimi, da stečejo nazaj, in pristani.|Five cows above Dražgoše have escaped. Fly low over them so they run back, then land.
Splaši kravo|Spook a cow
Leti nizko nad njo, manj kot 60 m visoko, pa bo stekla domov.|Fly low over it, less than 60 m high, and it will run home.
Sosednji vrh|The next summit
Vzleti s Potoške gore in pristani na Javorovem vrhu. Ta je 190 m višji od štarta, zato brez stebra ne bo šlo.|Take off from Potoška gora and land on Javorov vrh. It is 190 m higher than the take-off, so you will need a thermal.
Poštar|The postman
S Kovka odnesi tri pakete v tri vasi: v Budanje, Vrhpolje in Vipavo. V vsaki vrzi paket na tarčo, na koncu pristani. Šteje povprečna razdalja do tarč.|Carry three parcels from Kovk to three villages: Budanje, Vrhpolje and Vipava. Drop one on the target in each, then land. The average distance from the targets is what counts.
Vrzi paket|Drop parcel
V vsaki vasi vrzi enega. Spusti ga malo pred tarčo, saj pada naprej.|Drop one in each village. Let go a little before the target, it keeps flying forward.
Presledek|Space
Pletna taksi|Pletna taxi
Pristani na pletni, ki pluje proti otoku. Vožnja je zastonj, kopanje tudi.|Land on a pletna boat sailing to the island. The ride is free, and so is the swim.
Pletna|Pletna
Pletna se premika|The boat is moving
Meri malo pred njo in jo počakaj z osmicami.|Aim a little ahead of it and wait with figure eights.
Čez dolino na Osolnik|Across the valley to Osolnik
Vzleti s Homa, ujemi steber in pristani na Osolniku, 1,7 km za tabo.|Take off from Hom, catch a thermal and land on Osolnik, 1.7 km behind you.
Noge v vodi|Feet in the water
Leti čim dlje manj kot 3 m nad gladino jezera, potem pa pristani na obali. Štejejo metri nad vodo.|Fly as far as you can less than 3 m above the lake, then land on the shore. The metres above water count.
Nizko nad vodo|Low over the water
Spusti se s hitrostjo in nežno zavri tik nad gladino.|Come down with speed and brake gently just above the surface.
Do obale|To the shore
Če padeš v vodo, let ne šteje.|If you end up in the water, the flight does not count.
Nazaj na štart|Back to take-off
Vzleti z Ratitovca, dvigni se 100 m nad štart in pristani na tarčo tik za štartom.|Take off from Ratitovec, climb 100 m above take-off and land on the target just behind it.
Pobegni nevihti|Outrun the storm
Čez Slivnico se vali nevihta. Ostani v zraku čim dlje, a pristani, preden te ujamejo sunki.|A storm is rolling over Slivnica. Stay in the air as long as you can, but land before the gusts catch you.
Pazi na oblak|Watch the cloud
Na vrhu zaslona vidiš, kako daleč je nevihta.|The top of the screen shows how far away the storm is.
Hitro dol|Down fast
Z ušesi padaš hitreje. Še enkrat in se odprejo.|With big ears you sink faster. Once more and they open.
Z Blegoša na Koprivnik|From Blegoš to Koprivnik
Preleti na sosednji vrh, 2,5 km daleč, in pristani na travi.|Fly to the next summit, 2.5 km away, and land on the grass.
Glamping|Glamping
S Kriške gore pristani med šotori v Gozdu, 540 m nižje. Šteje razdalja do tarče.|From Kriška gora land among the tents in Gozd, 540 m lower. The distance to the target counts.
Šotori|Tents
Zadnja kava|Last coffee
Kava v Tolminu se hladi. S Kobale do pristanka v devetih minutah ali manj. Šteje čas.|The coffee in Tolmin is getting cold. From Kobala to the landing in nine minutes or less. Time counts.
Kava|Coffee
Pristani manj kot 150 m od sredine pristajališča.|Land within 150 m of the centre of the landing field.
Velika: Blegoš–Ratitovec|The big one: Blegoš–Ratitovec
Vzleti z Blegoša, preleti Selško dolino in pristani visoko na Ratitovcu, pri koči. Na 8 km dolgi poti ti pomagajo trije stebri.|Take off from Blegoš, cross the Selca valley and land high on Ratitovec, by the hut. Three thermals help you along the 8 km route.
Pristani na vrhu|Land on the summit
Prileti malo nad travnikom in zavri tik nad tlemi.|Come in just above the meadow and brake close to the ground.
Leti naprej|Fly on
Ko imaš dovolj višine, poleti naravnost proti cilju.|Once you have enough height, fly straight to the goal.
Višino izgubi z osmicami pred ciljem, ne nad njim.|Lose height with figure eights before the goal, not above it.
Šteje razdalja do sredine tarče.|The distance to the centre of the target counts.
Hitreje|Faster
To je vaja, rezultat se ne vpiše.|This is practice, the result is not saved.
Danes imajo vsi isto nalogo. Poskusiš lahko večkrat.|Everyone has the same task today. You can try more than once.
Vaja|Practice
Začetek v zraku|Start in the air
Poskusi še druge|Try the others
Poglej okence na levi|See the box on the left
Vseh deset!|All ten!
Zdaj še pristani|Now land
Mimo obroča|Missed the ring
Kazen je 20 sekund, leti na naslednjega|20 second penalty, fly to the next one
Vsi trije zvonijo|All three are ringing
{}. zvon|Bell {}
Leti na naslednjega|Fly to the next one
Vse krave tečejo domov|All the cows are running home
Muuu!|Moo!
Krava teče domov, še {}|A cow is running home, {} to go
Metri tečejo|Metres are counting
100 m nad štartom|100 m above take-off
Zdaj pristani na tarčo za štartom|Now land on the target behind take-off
Sunki so te ujeli|The gusts caught you
Let ne šteje več, a varno pristani|The flight no longer counts, but land safely
Kava se hladi|The coffee is getting cold
Še minuta in pol|A minute and a half left
{} od 8 obročev|{} of 8 rings
Vseh osem!|All eight!
mehko in na nogah|softly and on your feet
Baloni: {} od 10|Balloons: {} of 10
zadeni jih s krilom|hit them with the wing
Krave: {} od 5|Cows: {} of 5
prileti jim blizu|fly close to them
Obroči: {} od 8|Rings: {} of 8
leti skozi oranžnega|fly through the orange one
Čas {}|Time {}
Zvonovi: {} od 3|Bells: {} of 3
manj kot 60 m nad zvonikom|less than 60 m above the tower
Nad vodo: {} m|Over water: {} m
manj kot 3 m nad gladino|less than 3 m above the surface
na tarčo z oranžnim stebrom|on the target with the orange column
{}: {} m od tarče|{}: {} m from the target
{} m od tarče|{} m from the target
100 m nad štart|100 m above take-off
ujemi steber pred seboj|catch the thermal ahead
Pristani na štartu|Land at take-off
V zraku {}|In the air {}
pristani pred nevihto|land before the storm
sunki so te ujeli|the gusts caught you
do kave imaš 9 minut|you have 9 minutes to coffee
kava je mrzla|the coffee is cold
Pristani: {}|Land: {}
čim bližje sredini|as close to the centre as you can
Balon|Balloon
Obroč|Ring
Zvonik|Bell tower
Krava|Cow
Nevihta te je ujela. Pristani prej.|The storm caught you. Land earlier.
Končal si v vodi. Poskusi še enkrat.|You ended up in the water. Try again.
Tokrat nisi zadel nobenega cilja.|You did not hit anything this time.
Spusti se niže, manj kot 3 m nad gladino.|Go lower, less than 3 m above the surface.
Preletel si {} od 8 obročev. Pristani šele po zadnjem.|You passed {} of 8 rings. Land only after the last one.
Zazvonili so {} od 3 zvonov.|{} of 3 bells rang.
Dostavil si {} od 3 paketov. Vsak mora pasti do 100 m od tarče.|You delivered {} of 3 parcels. Each has to land within 100 m of its target.
Paket za Budanje|Parcel for Budanje
Paket za Vrhpolje|Parcel for Vrhpolje
Paket za Vipavo|Parcel for Vipava
Še 2 paketa|2 parcels to go
Še 1 paket|1 parcel to go
predaleč|too far
Še predaleč|Still too far
Do tarče je še {} m|{} m to the target
Do kave je bilo še {} m.|The coffee was still {} m away.
Kava je bila že mrzla. Imaš devet minut.|The coffee was already cold. You have nine minutes.
Najprej se moraš dvigniti 100 m nad štart.|First you have to climb 100 m above take-off.
Dvorišče si zgrešil.|You missed the courtyard.
Pletno si zgrešil.|You missed the boat.
Do cilja je bilo še {} m. Šteje do {} m.|The goal was still {} m away. It counts up to {} m.
Vaja je uspela|Practice done
Ni uspelo|Not this time
{}. To je bila vaja, rezultat se ne vpiše.|{}. This was practice, the result is not saved.
Pozdravljeni na tečaju jadralnega padalstva|Welcome to the paragliding course
Z W, A, S in D premikaš pilota, s puščicama ← in → pa krmiliš padalo. Najprej ga postavi nad glavo in ga tam obdrži.|W, A, S and D move the pilot, the ← and → arrows steer the wing. First bring it overhead and keep it there.
Z gumbom Teci tečeš, s palcema na levi in desni strani pa vlečeš zavori. Najprej postavi padalo nad glavo in ga tam obdrži.|The Run button makes you run, your thumbs on the left and right side pull the brakes. First bring the wing overhead and keep it there.
Ko padalo mirno stoji nad glavo, teci naprej, dokler te ne odnese.|Once the wing sits calmly overhead, run forward until it lifts you off.
Dvigni padalo|Raise the wing
Teci naprej, da se padalo dvigne s tal nad glavo.|Run forward so the wing rises from the ground to overhead.
Obe zavori|Both brakes
Ena zavora|One brake
Desna zavora|Right brake
Prehiteva te|It overtakes you
Če se nagne pred tebe, zabremzaj, da ga ustaviš.|If it tips in front of you, brake to stop it.
Uhaja ti nazaj|It falls back
Dodaj hitrost in padalo se spet postavi pokonci.|Add speed and the wing comes upright again.
Pada na levo|It falls to the left
Stopi levo pod padalo in povleci desno zavoro. Na desno je ravno obratno.|Step left under the wing and pull the right brake. To the right it is the other way round.
Tvoj prvi let|Your first flight
Rumeno okence ti ves čas pove, kaj narediti. Samo sledi mu in leti počasi.|The yellow box always tells you what to do. Just follow it and fly slowly.
Pri dvigu padala ti igra malo pomaga.|The game helps you a little while you raise the wing.
Teci, dokler te padalo ne odnese.|Run until the wing lifts you off.
Zavij|Turn
Povleci zavoro na strani, kamor hočeš zaviti. Vleci nežno.|Pull the brake on the side you want to turn to. Pull gently.
Zapelji v oranžni steber in kroži v njem, dokler ne pridobiš višine.|Fly into the orange thermal and circle in it until you gain height.
Tik nad tlemi povleci obe zavori do konca.|Just above the ground pull both brakes all the way.
Vaja: pristanek|Exercise: landing
Začneš v zraku blizu pristajališča. Izgubi višino in pristani v kvadrat proti vetru.|You start in the air near the landing field. Lose height and land in the square, into the wind.
Štejejo osmice, mehak dotik, kvadrat in smer proti vetru.|Figure eights, a soft touchdown, the square and landing into the wind all count.
Začni vajo|Start the exercise
Začni tekmo|Start the contest
Poglej veter|Check the wind
Vetrna vreča kaže, kam piha. Pristaneš v nasprotno smer.|The windsock shows where the wind blows to. You land in the opposite direction.
Delaj osmice|Fly figure eights
Na zavetrni strani kvadrata. Vedno zavijaj proti vetru.|On the downwind side of the square. Always turn into the wind.
Leti naravnost|Fly straight
Ko si okoli 40 m nad tlemi, leti proti kvadratu.|At about 40 m above the ground, head for the square.
Zavri|Brake
Šest nalog nad Bohinjskim jezerom. Pod tabo je voda in dovolj višine, zato tu vadiš tudi zapiranja.|Six tasks above Lake Bohinj. There is water below and plenty of height, so you can practise collapses here too.
Če krila ne moreš več rešiti, vrzi rezervo: R|If you can no longer save the wing, throw the reserve: R
Če krila ne moreš več rešiti, vrzi rezervo.|If you can no longer save the wing, throw the reserve.
Zapri konca krila in padaš hitreje. Še enkrat in se odpreta.|Fold the wing tips and you sink faster. Once more and they open.
Zapiranje|Collapse
Najprej drži smer s telesom, nato s kratkimi potegi odpri zaprto stran.|First hold your heading with your body, then open the closed side with short pulls.
Nagni telo in vleci zavoro na isti strani. Zavoro popuščaj počasi.|Lean and pull the brake on the same side. Release the brake slowly.
Drži obe zavori, da krilo odneha. Spusti, ko je nad glavo, in ga ujemi, ko skoči naprej.|Hold both brakes until the wing stalls. Release when it is overhead and catch the surge.
Šola akra|Acro school
Vsi liki z akro tekme, eden za drugim. Rumeno okence ti pove, kateri gib je na vrsti.|All the acro contest tricks, one after another. The yellow box tells you which move comes next.
Leva in desna|Left and right
Nihaj levo in desno, vsakič malo višje.|Swing left and right, a little higher each time.
Iz hitre spirale greš čez vrh krila.|From a fast spiral you go over the top of the wing.
Prileti proti vetru in zavri tik nad splavom.|Come in against the wind and brake just above the raft.
Dva pristanka, šteje razdalja do sredine tarče. Najmanjši seštevek zmaga.|Two landings, the distance to the centre of the target counts. The lowest total wins.
Če padeš ali zgrešiš za več kot 10 m, dobiš 1000 cm.|If you crash or miss by more than 10 m, you get 1000 cm.
Zadeni sredino|Hit the centre
Vsak centimeter šteje, zato zadnje metre leti mirno.|Every centimetre counts, so fly the last metres calmly.
Prileti proti vetru, da si pri tleh počasnejši.|Come in against the wind so you are slower near the ground.
Previsoko?|Too high?
Višino izgubi z osmicami pred tarčo, ne nad njo.|Lose height with figure eights before the target, not above it.
Zadnji metri|The last metres
Z zavorama uravnavaš, kje se dotakneš tal.|Use the brakes to adjust where you touch down.
XC tekma|XC contest
Dolg prelet, okoli 37 km. Štirinajst tekmovalcev leti isto progo kot ti.|A long flight of about 37 km. Fourteen pilots fly the same course as you.
Med dolgim letom si pomagaj s tipko H, ki čas pospeši trikrat.|On the long flight the H key speeds up time three times.
Med dolgim letom si pomagaj z gumbom Hitro 3×.|On the long flight use the Fast 3× button.
Proga|Course
Preleti Ratitovec, pristani in se vpiši na Bevkovem vrhu, končaj v Hotavljah.|Fly over Ratitovec, land and sign in at Bevkov vrh, finish in Hotavlje.
Naberi višino|Gain height
Kroži v stebru pod oblakom, da pridobiš višino.|Circle in the thermal under the cloud to gain height.
Med stebri|Between thermals
S pospeševalnikom letiš hitreje, a hitreje tudi padaš.|With speed bar you fly faster, but you also sink faster.
Na njem vidiš progo in naslednjo točko.|It shows the course and the next turnpoint.
Looping|Looping
Pospeševalnik|Speed bar
Splav je pred tabo|The raft is ahead of you
Do njega je {} m. Liki pod {} m ne štejejo|It is {} m away. Tricks below {} m do not count
Finale|Final approach
Zlom|Stall
Zlom, umiri krilo|Stall, steady the wing
Looping!|Loop!
Looping, čist izhod|Loop, clean exit
{}, {} g|{}, {} g
Izhod iz spirale|Spiral exit
Wingover {}, nagib {}°|Wingover {}, bank {}°
Nihaj {}, krilo {}°|Swing {}, wing {}°
Izberi lik|Pick a trick
{} m, {}. mesto|{} m, place {}
Splav si zadel premočno, zato zanj ni točk.|You hit the raft too hard, so no points for it.
Ko je krilo nad glavo|When the wing is overhead
Skupaj {} točk.|Total {} points.
Rezerva je končala nastop, liki pa štejejo.|The reserve ended your run, but the tricks count.
Na splavu, {} m od sredine: +{}.|On the raft, {} m from the centre: +{}.
Na splavu, a trdo: +4,0.|On the raft, but hard: +4.0.
Splav si zgrešil, čoln je že na poti.|You missed the raft, the boat is on its way.
Splav si zgrešil, zato zanj ni točk.|You missed the raft, so no points for it.
To je tvoj najboljši rezultat!|This is your best score!
Prvi na akro tekmi!|First in the acro contest!
Splav|Raft
Na splavu|On the raft
Liki|Tricks
Največ točk|Top trick
Zapiranja|Collapses
Zapiranja: −{}|Collapses: −{}
Tvoj nastop!|Your run!
Program sestavi sam, vsak lik šteje. Splav je pred tabo|Build your own routine, every trick counts. The raft is ahead
Slajka ali Racna gora. Trije pristanki, šteje razdalja do sredine.|Slajka or Racna gora. Two landings, distance to the centre counts.
Dolg prelet od točke do točke. Tekma XC Poljanska dolina, okoli 37 km.|A long flight from point to point. XC Poljane valley race, about 37 km.
Slajka, Racna ali Potoška gora. Dva pristanka, šteje razdalja do sredine.|Slajka, Racna or Potoška gora. Two landings, distance to the centre counts.
XC Poljanska dolina|XC Poljane valley
Blegoš, Ratitovec, Bevkov vrh, Hotavlje. Okoli 37 km.|Blegoš, Ratitovec, Bevkov vrh, Hotavlje. About 37 km.
Šola|School
Vzlet, pristanek, vaje nad jezerom in akro.|Launch, landing, lake exercises and acro.
Tekmovanje|Competition
Pristanek v piko ali dolg prelet po dolini.|A spot landing or a long cross-country flight.
brez vetra|no wind
Pristanek {}.|Landing {}.
Brez vetra|No wind
Šibek|Light
Zmeren|Moderate
Močan|Strong
Premočan|Too strong
{} m nad štartom|{} m above launch
{} celic, vitkost {}|{} cells, aspect ratio {}
{} m višine, {} km|{} m of height, {} km
Hitrost|Speed
Drsenje|Glide
Odpušča|Forgiving
skoraj nič|hardly
malo|little
srednje|medium
veliko|very
Okretnost|Agility
Zaščita|Protection
Teža|Weight
Piha na štart ({}). Pobočje pred tabo nosi.|Blowing onto launch ({}). The slope in front of you gives lift.
Bočni veter. Krilo te bo na štartu vleklo vstran.|Crosswind. The wing will pull you sideways at launch.
Hrbtni veter. Vzlet bo težak, za grebenom je rotor.|Tailwind. Launch will be hard, there is rotor behind the ridge.
Brezvetrje. Teci odločno, pobočje ne nosi.|No wind. Run hard, the slope gives no lift.
Za jadralno padalo je to premočno, višje te lahko nese nazaj.|Too strong for paragliding, higher up you may be blown back.
Veter {}.|Wind {}.
Za jadralno padalo je to premočno.|Too strong for paragliding.
Zadnji del priletiš proti njemu.|You fly the final leg into it.
Zjutraj je zrak miren, stebri so šibki.|Mornings are calm, thermals are weak.
Zvečer mehko nosi nad vso dolino.|In the evening the whole valley lifts gently.
V dolini piha dolinik ({}).|A valley wind blows below ({}).
Dolinski|Valley
Na štart|To launch
Nalagam …|Loading …
Nalagam teren …|Loading terrain …
Nalagam teren {} %|Loading terrain {} %
Terena ni bilo mogoče naložiti. Izberi ga še enkrat.|The terrain could not be loaded. Choose it again.
Poskusi znova|Try again
Štart|Launch
Tapni Teci|Tap Run
Hrbtni veter: teci hitreje ali izberi drugo smer|Tailwind: run faster or choose another direction
Bočni veter bo vlekel krilo vstran|The crosswind will pull the wing sideways
Drži W in teci, puščice so zavore|Hold W to run, the arrows are the brakes
Teci|Run
Krilo te je prehitelo|The wing overtook you
Prej povleci obe zavori|Pull both brakes earlier
Prej ujemi z ↓|Catch it earlier with ↓
Zmanjkalo je travnika|You ran out of meadow
S tem vetrom tukaj ne boš vzletel|You will not launch here in this wind
Ujemi krilo prej in teci odločno|Catch the wing earlier and run hard
Krilo je padlo|The wing fell
Krilo je padlo {}|The wing fell {}
na levo|to the left
na desno|to the right
Prej zavri desno|Brake right earlier
Prej zavri levo|Brake left earlier
Stopi levo z A in vleci →|Step left with A and pull →
Stopi desno z D in vleci ←|Step right with D and pull ←
Krilo se dviga|The wing is rising
Ujemi ga z obema zavorama|Catch it with both brakes
Ujemi ga z ↓, preden te prehiti|Catch it with ↓ before it overtakes you
Krilo je nad glavo|The wing is overhead
Teci naprej in ga drži na sredini|Keep running and hold it centred
A in D pod krilo, puščice ga vlečejo nazaj|A and D step under it, the arrows pull it back
Letiš!|You are flying!
Tisoč petsto metrov nad jezerom|Fifteen hundred metres above the lake
Tisoč metrov nad Bohinjskim jezerom|A thousand metres above Lake Bohinj
Naloge so na levi|Your tasks are on the left
Veter {}. Višino zbij z osmicami pred kvadratom, vedno zavijaj proti vetru|Wind {}. Lose height with figure eights before the square, always turn into the wind
še pride|to come
{}. serija|Round {}
Skupaj|Total
Nalagam progo …|Loading route …
štart|launch
pristani, vpis|land, sign in
preleti|fly over
cilj|goal
Začetek|Start
Konec|End
Tarča|Target
Pristanek z rezervo v jezeru|Reserve landing in the lake
Pristanek z rezervo|Reserve landing
Prenizko, rezerva se ni do konca odprla.|Too low, the reserve did not open fully.
Rezerva je opravila svoje.|The reserve did its job.
V jezeru|In the lake
Za vaje je to v redu, čoln je že na poti.|That is fine for training, the boat is on its way.
Na drevesu|In a tree
Krilo je ostalo v krošnji. Naslednjič poišči travnik.|The wing is stuck in the treetop. Look for a meadow next time.
Razbil si se|You crashed
Zaletel si se|You hit a building
Na strehi|On the roof
Zadel si {} s {} km/h. Ob stavbah pusti dovolj prostora in zavij prej.|You hit {} at {} km/h. Leave plenty of room around buildings and turn earlier.
Streha ni pristajališče. Zadel si {} s {} km/h in zdrsnil.|A roof is not a landing field. You hit {} at {} km/h and slid off.
cerkev|the church
zvonik|the bell tower
hišo|a house
kapelico|the chapel
Krilo je zadelo stavbo|Your wing hit a building
Podira se, drži smer stran od zidu|It is collapsing, steer away from the wall
Vrvice so se razbremenile, ko je bilo krilo pod tabo, in padel si vanj. Takrat pomaga samo še takojšnja rezerva.|The lines went slack while the wing was below you, and you fell into it. Only an immediate reserve helps then.
V tla si udaril s {} m/s. Mehak pristanek je pod 2,2 m/s.|You hit the ground at {} m/s. A soft landing is below 2.2 m/s.
Po tleh si imel {} km/h. Pristajaj proti vetru in zavri tik nad tlemi.|Your ground speed was {} km/h. Land into the wind and flare just above the ground.
Ob dotiku si visel postrani. Zadnje metre leti naravnost.|You touched down banked. Fly the last metres straight.
Trd pristanek|Hard landing
Noge so bile še v vreči. Pri tleh leti počasneje, da jih pravočasno spraviš ven.|Your legs were still in the pod. Fly slower near the ground to get them out in time.
Pristajaj proti vetru in tik nad tlemi potegni obe zavori.|Land into the wind and pull both brakes just above the ground.
Lepo na pristajališču!|Right on the landing field!
Lep pristanek|Nice landing
Mehko in na pravem mestu.|Soft and in the right place.
Mehko in na nogah.|Soft and on your feet.
{}. serija: {}|Round {}: {}
Padec ali pristanek drugje šteje 1000 cm.|A crash or landing elsewhere counts as 1000 cm.
Skoraj v ničlo!|Almost dead centre!
Odličen zadetek.|Excellent hit.
V krogu, še malo bližje.|In the circle, a little closer.
Predaleč od sredine za točke.|Too far from the centre for points.
Seštevek|Total
Naslednja serija|Next round
To je tvoj najboljši seštevek!|That is your best total!
Nova tekma|New contest
Zmaga!|Victory!
{}. mesto|Place {}
Skupaj {}.|Total {}.
Skupaj {}. Drugi je bil {} za tabo.|Total {}. Second place was {} behind you.
Drugi je bil {} za tabo.|Second place was {} behind you.
Do {} je zmanjkalo {}.|You missed {} by {}.
Skupaj {}. Do {} je zmanjkalo {}.|Total {}. You missed {} by {}.
stopničk|the podium
zmage|victory
Prvi na tarči!|First on target!
Stopničke!|On the podium!
Skupno si {}. od {}.|You are {} of {} overall.
{}. dober pristanek zapored|{} good landings in a row
Odličen pristanek!|Excellent landing!
Osmice, finale proti vetru in mehko v kvadrat.|Figure eights, final into the wind and softly into the square.
{}. dober pristanek|Good landing no. {}
Odličen pristanek|Excellent landing
mehko, v kvadrat, proti vetru|soft, in the square, into wind
Mehko, a zunaj kvadrata|Soft, but outside the square
V kvadratu, a ne proti vetru|In the square, but not into wind
Dober pristanek, a brez osmic|Good landing, but no figure eights
Višino zbij z osmicami pred kvadratom, ne nad njim.|Lose height with figure eights before the square, not above it.
Poglej vrečo: finale vedno leti proti vetru.|Check the windsock: always fly the final into the wind.
Najprej na zavetrni strani naredi vsaj eno osmico.|First fly at least one figure eight on the downwind side.
Osmice|Figure eights
V kvadratu|In the square
Proti vetru|Into wind
Najdaljši niz|Longest streak
Nov pristanek|New landing
Zmaga na XC tekmi!|You won the XC race!
{}. mesto na XC tekmi|Place {} in the XC race
Priletel si v Hotavlje|You made it to Hotavlje
Progo si preletel v {} minutah.|You flew the route in {} minutes.
To je tvoj najboljši čas!|That is your best time!
Do Hotavelj je zmanjkalo malo višine.|You were a little short of height for Hotavlje.
Naslednja točka je bila {}.|The next turnpoint was {}.
Točke|Turnpoints
{} od {}|{} of {}
Vzlet opravljen!|Launch complete!
Zdaj vadi še pristanek.|Now practise the landing.
Znova od začetka|From the beginning
Naslednje: {}.|Next: {}.
Naloge|Tasks
Vse vaje opravljene!|All exercises complete!
Zdaj pa na pravi hrib.|Now off to a real mountain.
Vaje|Exercises
Čas leta|Flight time
Najvišje|Highest
Najboljši dvig|Best climb
Dolžina poti|Track length
Dotik tal|Touchdown
Do tarče|To target
Do pristanka|To landing
Čas|Time
Višina|Altitude
brez zapiranj|no collapses
{} zapiranje|{} collapse
{} zapiranji|{} collapses
{} zapiranja|{} collapses
{} zapiranj|{} collapses
Kravata|Cravat
Kravata levo|Cravat on the left
Kravata desno|Cravat on the right
Konica je ujeta v vrvice. Drži smer in globoko cukaj|A tip is caught in the lines. Hold your heading and pump deep
Konica je ujeta v vrvice. Drži smer in globoko cukaj, sicer R|A tip is caught in the lines. Hold your heading and pump deep, otherwise R
Padel si v krilo!|You fell into the wing!
Vrzi rezervo|Throw the reserve
Vrzi rezervo: R|Throw the reserve: R
Kravata na obeh straneh|Cravat on both sides
Cukaj obe zavori|Pump both brakes
Cukaj ↓|Pump ↓
Drži smer in cukaj|Hold your heading and pump
Drži smer z {} in cukaj {}|Hold heading with {} and pump {}
Odprto|Open
Padalo ti je skočilo naprej!|Surge!
Ujemi z obema zavorama|Catch it with both brakes
Ujemi z ↓|Catch it with ↓
Frontalno zapiranje|Frontal collapse
Zavore gor, nato ujemi padalo, ko skoči naprej|Brakes up, catch the surge
Zapiranje levo|Collapse left
Telo in malo zavore na desno|Body and a little brake to the right
Zapiranje desno|Collapse right
Telo in malo zavore na levo|Body and a little brake to the left
Polni zlom|Full stall
Drži zavori, krilo pade nazaj. Popusti, ko je spet nad glavo|Hold the brakes, the wing falls back. Release when it is overhead again
Drži ↓, krilo pade nazaj. Popusti, ko je spet nad glavo|Hold ↓, the wing falls back. Release when it is overhead again
Negativna|Spin
Popusti zavoro|Release the brake
Toneš navpično. Za izhod še enkrat B-stall|You sink vertically. B-stall again to exit
Toneš navpično. Za izhod še enkrat 6|You sink vertically. Press 6 again to exit
Prevlečen let|Deep stall
Pohodi Pospeševalnik, da krilo spet poleti|Push the speed bar to get the wing flying again
Pohodi pospeševalnik ↑, da krilo spet poleti|Push the speed bar ↑ to get the wing flying again
Spirala|Spiral dive
Za izhod počasi popusti zavoro|Release the brake slowly to exit
Za izhod spusti obe tipki, nato na kratko ↓|To exit release both keys, then tap ↓
v rotorju|in rotor
na robu stebra|at the thermal edge
na pospeševalniku|on speed bar
Krog v obe smeri|Full turn both ways
← poln krog, nato → poln krog|← full circle, then → full circle
4, počakaj 3 s, spet 4 in cukaj ↓|4, wait 3 s, 4 again and pump ↓
Zapiranje, drži smer|Collapse, hold heading
1 ali 3, zasuk pod 90°, nato cukaj|1 or 3, turn less than 90°, then pump
A in ←, do 2 g, nato čist izhod|A and ←, up to 2 g, then a clean exit
Zlom in skok naprej|Stall and surge
drži ↓, spusti, ko je krilo nad glavo, ujemi z ↓|hold ↓, release when the wing is overhead, catch with ↓
mehko, kjerkoli na travi|softly, anywhere on grass
Nihaj naprej in nazaj|Swing forward and back
dvakrat zanihaj vsaj 25°, nato umiri|swing at least 25° twice, then settle
Nihaj levo in desno|Swing left and right
40° v vsako stran, dvakrat|40° each way, twice
Visoki zavoji|Wingovers
55° v vsako stran, brez zapiranja|55° each way, no collapses
čez vrh krila in čist izhod|over the top of the wing and a clean exit
Dvigni krilo|Raise the wing
drži W, ujemi ga z ↓ nad glavo|hold W, catch it overhead with ↓
Vzleti|Take off
teci naprej, dokler te krilo ne odnese|keep running until the wing lifts you
Zavoj v obe smeri|Turn both ways
nežno ←, nato →, vsaj 30°|gentle ←, then →, at least 30°
Mehak pristanek|Soft landing
proti vetru, tik nad tlemi ↓|into wind, ↓ just above the ground
Pristani v kvadrat|Land in the square
označeno polje ob vetrni vreči|marked field by the windsock
Poglej vetrno vrečo|Check the windsock
od kod piha?|where is the wind from?
na zavetrni strani, vedno zavijaj proti vetru|on the downwind side, always turn into the wind
proti vetru, pri tleh zavri z obema ↓|into wind, near the ground brake with both ↓
zdaj v kvadrat|now into the square
z obema ↓ do konca zavri|brake fully with ↓
{} (zavoj {} od {})|{} (turn {} of {})
Dobro! Nadaljuj do 40 m ({} zavojev)|Good! Continue down to 40 m ({} turns)
Dobro! Nadaljuj do 40 m ({} zavoja)|Good! Continue down to 40 m ({} turns)
Dobro! Nadaljuj do 40 m ({} zavoji)|Good! Continue down to 40 m ({} turns)
Serija {} od {}|Round {} of {}
Ti: {}, {}. mesto|You: {}, place {}
Najbližje: {}, {}|Closest: {}, {}
XC naloga|XC task
preleti vrh|fly over the summit
pristani in se vpiši|land and sign the log
pristani ob zastavi|land by the flag
Vse naloge so opravljene!|All tasks complete!
Mehko, v kvadrat in proti vetru|Soft, in the square and into wind
Opravljeno|Done
Ti|You
Padec, brez točk|Crash, no points
Mimo tarče, brez točk|Missed the target, no points
Skoraj ničla!|Almost zero!
Odličen doskok|Excellent touchdown
do cilja|to goal
Prvič čez Ratitovec: {}|First over Ratitovec: {}
Na cilju: {}|At goal: {}
Vpisan si!|You are signed in!
vzlet in let do Hotavelj|launch and fly to Hotavlje
Prvi si na Bevkovem vrhu!|You are first on Bevkov vrh!
Vpisal si se kot {}.|You signed in as number {}.
Še en vzlet|One more launch
Cilj je v Hotavljah, na vzhodu|Goal is in Hotavlje, to the east
Na štartu|At launch
{} pilotov|{} pilots
Vodi {}|{} leads
Vodiš ti!|You lead!
V vodstvu si!|You are in the lead!
Za tabo je {}|{} is behind you
Prehitevanje: {}|Overtaken: {}
Zdaj si {}. od {}|You are now {} of {}
{}. od {}|{} of {}
Pred tabo je {}|{} is ahead of you
Prvi še letijo|Leaders still flying
letiš|flying
leti|flying
obe zavori|both brakes
leva zavora|left brake
desna zavora|right brake
spusti, nato leva|release, then left
spusti, nato desna|release, then right
drži ↓|hold ↓
A in ←|A and ←
D in →|D and →
samo A|A only
samo D|D only
krilo {}° {}, zadnji nihaj {}° ({}/2)|wing {}° {}, last swing {}° ({}/2)
spredaj|ahead
zadaj|behind
nagib {}°, uspelo levo {}/2, desno {}/2|bank {}°, done left {}/2, right {}/2
{}: spirala do 4,5 g|{}: spiral up to 4.5 g
spusti ←, {}|release ←, {}
spusti, ko padalo skoči naprej, ga ujemi z ↓|release, catch the surge with ↓
{} g, nagib {}°|{} g, bank {}°
{}, drži|{}, hold
Za looping vzemi akro krilo|Take an acro wing for the loop
Obrni se proti vetru in leti naravnost v kvadrat|Turn into the wind and fly straight into the square
Prenizko za osmice, obrni se proti vetru|Too low for figure eights, turn into the wind
Obrnil si se z vetrom|You turned downwind
Pri osmici zavij vedno proti vetru, sicer te odnese stran|In a figure eight always turn into the wind, or you drift away
Osmica|Figure eight
še ena, do 40 m|one more, down to 40 m
Ratitovec je preletet|Ratitovec passed
pristanek na Bevkovem vrhu|landing on Bevkov vrh
Pristani na jasi pri vpisni knjigi|Land in the clearing by the summit log
Zasukalo te je|You got spun around
Poskusi še enkrat, takoj se nagni na odprto stran|Try again, lean to the open side at once
Izhod ni bil čist|The exit was not clean
Popusti počasneje in ujemi padalo, ko skoči naprej|Release more slowly and catch the surge
Pod oblakom!|At cloud base!
Višje steber ne nese. Leti naprej do naslednjega kumulusa.|The thermal goes no higher. Fly on to the next cumulus.
tok odtrgan|flow separated
zrak {} %|air {} %
Veter {}|Wind {}
Grafika je prilagojena|Graphics adjusted
Da igra teče gladko|To keep the game smooth
Miren|Calm
Termičen|Thermic
Nizki B|Low B
Visoki B|High B
visoki A|high A
nizki B|low B
visoki B|high B
srednji B|mid B
Natančno in uravnoteženo, med nizkim in visokim B.|Precise and balanced, between low and high B.
Lahko mini krilo, hitro in igrivo, za izkušene.|A light mini wing, fast and playful, for experienced pilots.
Prvo padalo, odpusti skoraj vse.|A first wing, forgives almost everything.
Zelo stabilno, mehke komande.|Very stable, soft brakes.
Starine|Retro
Eno prvih pravih jadralnih padal. Težko ga dvigneš, potem pa bolj pada, kot leti.|One of the first true paragliders. Hard to inflate, then it falls more than it flies.
Teci na vso moč in ne zaviraj, krilo se dviga počasi|Run flat out and keep off the brakes, the wing rises slowly
letnik {}, {} celic, vitkost {}|from {}, {} cells, aspect ratio {}
Pospeševalnika še ni|No speed bar yet
To padalo je starejše od njega|This wing is older than that
Varno in zabavno, prijetno v termiki.|Safe and fun, a pleasure in thermals.
Lahko, hiter vzlet.|Light, quick to launch.
Lahko in preprosto, za hike & fly.|Light and easy, for hike & fly.
Še manjše in hitrejše, za izkušene akrobate.|Even smaller and faster, for experienced acro pilots.
Ultralahko, za hike & fly.|Ultralight, for hike & fly.
Hiter trilinijec, za izkušene.|Fast three-liner, for experts.
Umirjeno, natančne komande.|Calm, precise brakes.
Počasno, močno dušeno.|Slow, heavily damped.
Varnost razreda A, zmogljivost skoraj B.|A-class safety, almost B performance.
Umirjeno, za prve prelete.|Calm, for your first XC flights.
Uravnoteženo, brez presenečenj.|Balanced, no surprises.
Udobno, gladko v termiki.|Comfortable, smooth in thermals.
Vsestransko, okretno.|Versatile and agile.
Živahno, dobra finesa.|Lively, good glide.
Učinkovito, stabilno na pospeševalniku.|Efficient, stable on speed bar.
Udobno za dolge prelete.|Comfortable on long XC flights.
Igrivo, hitro v zavoj.|Playful, quick into turns.
Hitro, odlična finesa.|Fast, excellent glide.
Zmogljivo, neposreden odziv.|Powerful, direct response.
Lahko, najzahtevnejši B.|Light, the most demanding B.
Najlažji vstop v C.|The easiest way into class C.
Dostopen dvolinijec.|An accessible two-liner.
Ultralahko, za hike & fly in dolge prelete.|Ultralight, for hike & fly and long flights.
Igrivo, neposredno.|Playful and direct.
Hitro, gladko, blizu D.|Fast, smooth, close to D.
Lahko in ostro, za izkušene.|Light and sharp, for experts.
Zelo hitro, silovita zapiranja.|Very fast, violent collapses.
Tekmovalno, stalno aktivno pilotiranje.|Competition wing, needs constant active piloting.
Največja hitrost, najmanj odpuščanja.|Top speed, least forgiving.
Večje in mirnejše, za prve akro korake.|Bigger and calmer, for your first acro steps.
Mehke komande, veliko odpusti.|Light brakes, very forgiving.
Hitro in polno energije, lepo povezuje like.|Fast and full of energy, links tricks smoothly.
Majhno in divje, narejeno za looping.|Small and wild, made for looping.
Najlažji, brez zaščite, zelo živ.|The lightest, no protection, very lively.
Za hike & fly: lahek in okreten.|For hike & fly: light and agile.
Šolski in vsestranski, z zračno blazino.|School and all-round, with an airbag.
Vsestranski, težo dobro prenaša v zavoj.|All-round, weight shift turns it well.
Udoben, stabilen, najboljša zaščita.|Comfortable, stable, best protection.
Dober prvi zaprti sedež, tudi za hike & fly.|A good first pod harness, also for hike & fly.
Lahek, za prelete.|Light, for XC.
Uravnotežen in natančen.|Balanced and precise.
Zelo lahek, za hike & fly in prelete.|Very light, for hike & fly and cross country.
Udoben in stabilen, za dolge prelete.|Comfortable and stable, for long XC flights.
Težak in umirjen, za hitro letenje.|Heavy and calm, for fast flying.
Hiter, za tekme in CCC padala.|Fast, for races and CCC wings.
Skoraj kot Submarine, a precej lažji.|Almost a Submarine, but much lighter.
Najmanjši upor, za izkušene.|Least drag, for experts.
Nad tlemi|Above ground
V zraku|Airspeed
Po tleh|Ground
Stanje kupole in zavor|Canopy and brake state
Lega krila nad pilotom|Wing position above pilot
Naslednja točka|Next turnpoint
tangice|string
odprti|open
zaprti|pod
tekmovalni|race
podmornica|submarine
živ|lively
len|sluggish
spusti|release
umiri|settle
levo|left
desno|right
steber|thermal
nagib|bank
Gače nad Bledom|Gače above Bled
Leti naravnost proti jezeru, pristanek je na travniku levo ob bregu.|Fly straight towards the lake, landing is on the meadow by the left shore.
Brezvetrje.|No wind.
Za tabo je koča, na levi tovorna žičnica. Pristanek je na zelenem travniku ob rumenem polju.|The hut is behind you, the cargo lift on your left. Landing is on the green meadow by the yellow field.
Štart je pred brunarico. Pristanek je na zelenem travniku ob rumenem polju.|The launch is in front of the log cabin. Landing is on the green meadow by the yellow field.
S|N
J|S
V|E
Z|W
SV|NE
JV|SE
JZ|SW
SZ|NW
pospeševalnik {} %|speed bar {} %
Tu so že leteli|Who has flown here
Leti z duhom|Fly with the ghost
Vsi piloti|All pilots
Ime pilota|Pilot name
Objavi moje lete|Share my flights
Kako ti je ime?|What's your name?
Napiši ime, ki ga bodo videli drugi igralci. Lahko uporabiš vzdevek. Če pustiš prazno, boš Pilot.|Enter the name other players will see. You can use a nickname. Leave it empty and you'll be Pilot.
Ime ali vzdevek|Name or nickname
Naprej|Continue
Shrani|Save
Izberi drugo ime.|Choose another name.
Duh leti s tabo.|The ghost flies with you.
Te poti ni bilo mogoče naložiti.|This track could not be loaded.
Nalagam pot …|Loading track …
Nalagam lete …|Loading flights …
Izberi, s čigavim duhom letiš.|Choose whose ghost to fly with.
Skupni leti niso dosegljivi.|Shared flights are unavailable.
Skupni leti niso dosegljivi. Poskusi še enkrat čez nekaj časa.|Shared flights are unavailable. Try again a little later.
Še nihče. Bodi prvi!|No one yet. Be the first!
Tu bodo leti vseh pilotov. Poleti prvi!|Flights of all pilots will appear here. Be the first to fly!
Duh: {}|Ghost: {}
Tvoj duh|Your ghost
Leti po isti poti kot takrat|Flying the same path as back then
Da|Yes
Ne|No
Najboljši ta teden|Best this week
Zmagovalci prejšnjega tedna|Last week's winners
Prejšnji teden:|Last week:
Ta teden še ni rezultatov.|No results yet this week.
Zadnji dan|Last day
Še 2 dneva|2 days left
Še {} dni|{} days left
Tekme|Contests
Skupni rezultati niso dosegljivi.|Shared results are unavailable.
Tu bodo rezultati tekem. Poleti prvi!|Contest results will appear here. Be the first to fly!
Ta teden si med igralci {}. od {}.|This week you are no. {} of {} players.
Tvoj najboljši rezultat ta teden ostaja {}, {}. mesto.|Your best result this week is still {}, place {}.
Pika tekma, {}, iz zraka|Accuracy contest, {}, from the air
Pika tekma, {}, z gore|Accuracy contest, {}, from the hill
Akro tekma, {}|Acro contest, {}
{} točk|{} points
Čez Jelovico do koče na Ratitovcu.|Over Jelovica to the hut on Ratitovec.
Vzleti z Dražgoške gore, preleti 7 km ob robu Jelovice in pristani na travi pred kočo na Ratitovcu, 500 m višje od štarta. Tam zgoraj so krokarji doma.|Take off from Dražgoška gora, fly 7 km along the edge of Jelovica and land on the grass in front of the hut on Ratitovec, 500 m above launch. Ravens are at home up there.
Pristani: Koča|Land: Hut
Zaslon med letom|Flight screen
Pokaži vse|Show all
Skrij vse|Hide all
Zgornji gumbi|Top buttons
Krilo in zavore|Wing and brakes
Ušesa, pospeševalnik, rezerva|Big ears, speed bar, reserve
Klikni del zaslona, da ga skriješ ali pokažeš. Meni ostane vedno. V šoli je vidno vse.|Click a part of the screen to hide or show it. The menu always stays. In the school everything is visible.
Velikost prikaza|Display size
Manjši|Smaller
Običajen|Normal
Večji|Larger
skrij ali pokaži vse na zaslonu|hide or show everything on screen
Zaslon je skrit|Screen hidden
U ga spet pokaže|Press U to show it again
Zadnji leti|Latest flights
Top 10 ta mesec|Top 10 this month
Ta mesec še ni letov. Poleti prvi!|No flights this month yet. Be the first!
Krvavec|Krvavec
Štart je na travniku desno od kapele, proti jugu. Za tabo so koča, oddajnik in smučišče. Preleti Ambrož in pristani na Gradu.|Launch is on the meadow to the right of the chapel, facing south. Behind you are the hut, the transmitter tower and the ski resort. Fly over Ambrož and land at Grad.
Tvoji leti|Your flights
Lahko in zmogljivo, mirno v nagibu. Za prelete in hike & fly.|Light and high performing, calm in pitch. For cross-country and hike & fly.
Lahek dvolinijec, okreten in igriv. Delta za hike & fly.|Light two-liner, agile and playful. A Delta for hike & fly.
Pridruži se|Join
Bodi prvi|Be the first
Klikni pilota in leti z njegovim duhom.|Click a pilot to fly with their ghost.
Še brez rezultatov ta teden|No results yet this week
halo|a hall
grad|the castle
kočo|a hut
skedenj|a barn
kozolec|a hayrack
bunker|the bunker
spomenik|the monument
postajo žičnice|the lift station
hotel|the hotel
restavracijo|the restaurant
oddajnik|the transmitter tower
XC Vipavska dolina|XC Vipava Valley
Vipavska dolina|Vipava Valley
XC Julijske Alpe|XC Julian Alps
Z Lijaka po robu do Kovka, kjer pristaneš, se vpišeš in spet vzletiš. Nazaj čez Čaven, cilj je v Livešču.|From Lijak along the ridge to Kovk, where you land, sign the log and launch again. Back over Čaven, goal is in Livešče.
Z Vogla v krog okoli Triglava, čez Pokljuko do Galetovca, cilj je na Bledu.|From Vogel into the circle around Triglav, across Pokljuka to Galetovec, goal is in Bled.
Dolg prelet od točke do točke. Izbiraš med tremi progami, dolge so od 35 do 42 km.|A long flight from point to point. Choose from three courses, 35 to 42 km long.
krog 1,5 km|1.5 km circle
prileti v krog okoli vrha|fly into the circle around the summit
{}, štart|{}, launch
{}, preleti|{}, fly over
{}, krog 1,5 km|{}, 1.5 km circle
{}, cilj|{}, goal
{} je dosežen|{} reached
zdaj v cilj: {}|now to goal: {}
{}, prvi: {}|{}, first: {}
Priletel si v cilj|You made it to goal
Do cilja je zmanjkalo malo višine.|You were a little short of height for goal.
Dolg prelet, od 35 do 42 km. Štirinajst tekmovalcev leti isto progo kot ti.|A long flight, 35 to 42 km. Fourteen rivals fly the same course as you.
Točke preleti po vrsti. Kam moraš, kaže zgornja puščica, kaj moraš tam, pa seznam nalog.|Take the points in order. The arrow on top shows where to go, the task list shows what to do there.
Vreme tedna|Weather of the week
Za vse pilote je enako. V ponedeljek se zamenja.|It is the same for every pilot. It changes on Monday.
brez sunkov|no gusts
šibki sunki|light gusts
zmerni sunki|moderate gusts
močni sunki|strong gusts
običajna vidljivost|normal visibility
Klikni pilota in poglej njegov let.|Click a pilot to see their flight.
Vse tekme|All contests
Mesto|Place
Padalo|Wing
Poti tega leta ni mogoče naložiti.|This flight's track could not be loaded.
Prvi si na Kovku!|You are the first on Kovk!
vzlet in let čez Čaven v cilj|launch and fly over Čaven to goal
Zdaj nazaj po robu do Čavna|Now back along the ridge to Čaven
Pristani na travniku pri vpisni knjigi|Land on the meadow by the log book
Kovk, 861 m|Kovk, 861 m
Najdaljši leti ta mesec|Longest flights this month`;
  const E = new Map(), R = [], esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  for (const l of T.split('\n')) { const i = l.indexOf('|'), a = l.slice(0, i), b = l.slice(i + 1); if (!a.includes('{}')) E.set(a, b); else R.push([new RegExp('^' + a.split('{}').map(esc).join('(.+?)') + '$'), b, a.length]); }
  R.sort((a, b) => b[2] - a[2]);
  const C = new Map(), manj = new Set(); let L = 'sl', mo = null;
  const st = s => s.replace(/(\d),(\d)/g, '$1.$2');
  function pre(s, g = 0) {
    if (E.has(s)) return E.get(s); if (!/[A-Za-zČŠŽčšž]/.test(s)) return st(s);
    if (g < 5) for (const [r, b] of R) { const m = r.exec(s); if (m && !(s.endsWith('.') && m.slice(1).some(q => /[A-Za-zČŠŽčšž)]\. [A-ZČŠŽ]/.test(q)))) { let i = 1; return b.replace(/\{\}/g, () => pre(m[i++], g + 1)); } }
    if (g < 5) for (const d of ['. ', ', ', ': ', ' ']) { if (d === ' ' && !/\d/.test(s)) break; for (let i = d === '. ' ? s.lastIndexOf(d) : s.indexOf(d); i > 0; i = d === '. ' ? s.lastIndexOf(d, i - 1) : -1) { const a = s.slice(0, i) + (d === '. ' ? '.' : ''), b = s.slice(i + d.length), A = pre(a, g + 1), B = pre(b, g + 1); if (A !== a || B !== b) return A + (d === '. ' ? ' ' : d) + B; } }
    if (!g) manj.add(s); return st(s);
  }
  function v(s) { if (L === 'sl' || !s) return s; let q = C.get(s); if (q === undefined) { const m = /^(\s*)([\s\S]*?)(\s*)$/.exec(s); q = m[2] ? m[1] + pre(m[2].replace(/\s+/g, ' ')) + m[3] : s; if (C.size > 4000) C.clear(); C.set(s, q); } return q; }
  const W = new WeakMap(), AT = ['title', 'aria-label'];
  function n1(n) { const p = n.parentNode, w = W.get(n); if (!p || p.nodeName === 'KBD' || p.nodeName === 'SCRIPT' || p.nodeName === 'STYLE' || p.closest?.('[data-jezik]')) return; if (w && w[1] === n.data) return; const s = n.data, e = v(s); if (e !== s) { W.set(n, [s, e]); n.data = e; } else if (w) W.delete(n); }
  function a1(e) { for (const k of AT) { const s = e.getAttribute(k); if (!s) continue; const w = W.get(e) || {}; if (w[k] && w[k][1] === s) continue; const t = v(s); if (t !== s) { w[k] = [s, t]; W.set(e, w); e.setAttribute(k, t); } } }
  function vse(r) { if (r.nodeType === 3) return n1(r); if (r.nodeType !== 1) return; a1(r); const w = document.createTreeWalker(r, 5); while (w.nextNode()) w.currentNode.nodeType === 3 ? n1(w.currentNode) : a1(w.currentNode); }
  function nazaj() { const w = document.createTreeWalker(document.body, 5); while (w.nextNode()) { const n = w.currentNode, q = W.get(n); if (!q) continue; if (n.nodeType === 3) { if (n.data === q[1]) n.data = q[0]; } else for (const k of AT) if (q[k] && n.getAttribute(k) === q[k][1]) n.setAttribute(k, q[k][0]); W.delete(n); } }
  // napisi na zemljevidih in tablah gredo mimo strani, zato jih prevede že risanje
  for (const f of ['fillText', 'strokeText', 'measureText']) { const o = CanvasRenderingContext2D.prototype[f]; CanvasRenderingContext2D.prototype[f] = function (s, ...a) { return o.call(this, L === 'sl' ? s : v(String(s)), ...a); }; }
  function set(j) {
    if (j !== 'en') j = 'sl'; try { localStorage.setItem('jezik', j); } catch { } document.documentElement.lang = j; for (const b of document.querySelectorAll('[data-jezik] button')) b.setAttribute('aria-pressed', b.dataset.j === j); if (j === L) return;
    mo?.disconnect(); if (j === 'sl') { L = j; nazaj(); return; } L = j; C.clear(); vse(document.body);
    mo = new MutationObserver(q => { for (const m of q) { if (m.type === 'characterData') n1(m.target); else if (m.type === 'attributes') a1(m.target); else for (const n of m.addedNodes) vse(n); } mo.takeRecords(); }); mo.observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: AT });
  }
  for (const b of document.querySelectorAll('[data-jezik] button')) b.onclick = () => set(b.dataset.j);
  let z = 'sl'; try { z = localStorage.getItem('jezik') || 'sl'; } catch { } set(z);
  return { set, v, manj, get j() { return L; } };
})();
