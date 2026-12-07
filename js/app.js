/**
 * Cancionero - Aplicación de Guitarra con Acordes y Markdown
 * Self-contained: funciona en local (doble clic file://) y en GitHub Pages sin dependencias.
 */

(function () {
  'use strict';

  // ==========================================
  // 1. CANCIONES PREDETERMINADAS EMBEBIDAS
  // ==========================================
  const DEFAULT_SONGS = [
  {
    "id": "16-anitos",
    "title": "16 añitos",
    "artist": "Dani Martín",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "español",
      "2010s"
    ],
    "file": "canciones/16-anitos.md",
    "content": "---\ntitle: \"16 añitos\"\nartist: \"Dani Martín\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"español\", \"2010s\"]\n---\n\n## Intro \n[C] [G] / [Am] [Em] (2)\n[F] [G] / [C] [G]\n\n## Verso 1\n[C] 16 añitos [G] fiera, me creía el [Am] rey del mundo [Em]\n[F] Con mi lema por bandera, lo que [G] digan yo no escucho\n[C] No había nadie que pu[G]diera lograr que cam[Am]biara un poco el rumbo [Em]\n[F] Con mi idea la primera y que no ago[G]biaran mucho\n\n## Coro\n[C] Y así [G] fue, me reve[F]lé contra [G] todo\nHasta el [C] sol viviendo en[G]tonces una dis[F]torsión [G]\nY me enfa[Am]dé con el mundo, malditos com[Em]plejos\nQue siempre sacan lo [F] peor, pensé: \"en la [G] fuerza estará lo mejor\"\n[C] Me disfra[G]cé de uno que [F] no era [G] yo\nBuscando [C] esa fir[G]meza llegué a un lugar [F] negro [G]\nPensé que [Am] eso era el valor\n\n## Verso 2\n[C] Y sufrí de tal ma[G]nera por de[Am]jar de ser quien era [Em]\n[F] Por pensar que ser cobarde era [G] ser lo que creyera\n[C] Los valientes son los [G] que son de verdad [Am] y los fuertes ni sus guerras [Em]\n[F] Los valientes los que saben llorar con la [G] cara descubierta\n\n## Coro\n[C] Y así [G] fue, me reve[F]lé contra [G] todo\nHasta el [C] sol viviendo en[G]tonces una dis[F]torsión [G]\nY me enfa[Am]dé con el mundo, malditos com[Em]plejos\nQue siempre sacan lo [F] peor, pensé: \"en la [G] fuerza estará lo mejor\"\n[C] Me disfra[G]cé de uno que [F] no era [G] yo\nBuscando [C] esa fir[G]meza llegué a un lugar [F] negro [G]\nPensé que [Am] eso era el valor"
  },
  {
    "id": "19-dias-y-500-noches",
    "title": "19 Días y 500 Noches",
    "artist": "Joaquín Sabina",
    "key": "E",
    "capo": 0,
    "tempo": 110,
    "tags": [
      "rumba",
      "autor",
      "español",
      "90s"
    ],
    "file": "canciones/19-dias-y-500-noches.md",
    "content": "---\ntitle: \"19 Días y 500 Noches\"\nartist: \"Joaquín Sabina\"\nkey: \"E\"\ncapo: 0\ntempo: 110\ntags: [\"rumba\", \"autor\", \"español\", \"90s\"]\n---\n\n## Intro\n[E] [F#m] [B7] [E]\n\n## Verso 1\n[E] Lo nuestro duró, lo que duran dos peces de hielo\nEn un [F#m] whisky on the rocks,\n[B7] En vez de fingir, o estrellarme una copa de celos,\nLe [E] dio por reír.\n[E] De pronto me vi, como un perro de nadie\nLadrando a las [E7] puertas del [A] cielo, [Am]\nMe de[E]jó un neceser con agravios,\nLa miel en los [B7] labios y escarcha en el [E] pelo.\n\n## Verso 2\n[E] Tenían razón, mis amantes en eso de que antes,\nEl [F#m] malo era yo,\n[B7] Con una excepción: esta vez, yo quería quererla querer\nY [E] ella no.\n[E] Así que se fue, me dejó el corazón en los huesos\nY [E7] yo de ro[A]dillas, [Am]\nDesde el [E] taxi, y haciendo un exceso,\nMe tiró dos [B7] besos, uno por me[E]jilla.\n\n## Coro\n[A] Y regresé a la maldición del cajón sin su [E] ropa,\nA la perdi[B7]ción de los bares de [E] copas,\nA las ceni[A]cientas de saldo y es[E]quina,\nY por esas [B7] ventas del fino [E] Laina,\nPagando las [A] cuentas de gente sin [E] alma\nQue pierde la [F#m] calma con la coca[B7]ína,\nVolviéndome [A] loco, derrochando la bolsa y la [E] vida,\nLa fui poco a [B7] poco, dando por per[E]dida.\n\n## Verso 3\n[E] Y eso que yo, para no agobiar con flores a María,\nPara no ase[F#m]diarla con mi antología de sábanas frías y alcobas vacías,\n[B7] Para no comprarla con bisutería, ni ser el fantoche que va en romería,\nCon la cofra[E]día del Santo Reproche,\nTanto la que[A]ría, que tardé en aprender a olvi[E]darla,\nDiecinueve [B7] días... Y quinientas [E] noches.\n\n## Verso 4\n[E] Dijo: hola y adiós, y el portazo sonó como un signo de interroga[F#m]ción,\nSospecho que a[B7]sí, se vengaba a través del olvido, Cupido de [E] mí.\nNo, no pido perdón, ¿para qué? si me va a perdonar, porque ya no le im[F#m]porta,\nSiempre tuvo la [B7] frente muy alta, la lengua muy larga, y la falda muy [E] corta.\n\n## Verso 5\n[E] Me abandonó como se abandonan los zapatos [F#m] viejos,\nDestrozó el cris[B7]tal de mis gafas de lejos,\nSacó del es[E]pejo su vivo retrato,\nY fui tan to[E7]rero por los calle[A]jones [Am]\nDel juego y el [E] vino, que ayer el portero\nMe echó del ca[B7]sino de Torrelodones. [E]\nQué pena tan [A] grande, negaría el Santo Sacra[E]mento\nEn el mismo mo[B7]mento que ella me lo [E] mande.\n\n## Coro Final\n[A] Y regresé a la maldición del cajón sin su [E] ropa,\nA la perdi[B7]ción de los bares de [E] copas,\nA las ceni[A]cientas de saldo y es[E]quina,\nY por esas [B7] ventas del fino [E] Laina...\nTanto la que[A]ría, que tardé en aprender a olvi[E]darla,\nDiecinueve [B7] días... Y quinientas [E] noches.\n"
  },
  {
    "id": "99-luftballons",
    "title": "99 Luftballons",
    "artist": "Nena",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "alemán",
      "pop",
      "80s",
      "clásico"
    ],
    "file": "canciones/99-luftballons.md",
    "content": "---\ntitle: \"99 Luftballons\"\nartist: \"Nena\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"alemán\", \"pop\", \"80s\", \"clásico\"]\n---\n\n## Verso 1\n[C]              [Am]\nHast du etwas Zeit für mich?\n[F]                    [G]\nDann singe ich, ein Lied für dich\n[C]  [Am]\nVon 99 Luftballons\n[F]                              [G]\nAuf ihrem Weg zum Horizont\n[C]                         [Am]\nDenkst du vielleicht grad an mich?\n[F]                     [G]\nDann singe ich, ein Lied für dich\n[C]     [Am]\nVon 99 Luftballons\n[F]                       [G]\nUnd, dass sowas, von sowas kommt\n[C]    [Am]                 [F]                           [G]\n99 Luftballons, auf ihrem Weg zum Horizont\nHielt man für Ufos aus dem All\nDarum schickte ein General\n-'Ne Fliegerstaffel hinterher\nAlarm zu geben, wenn's so wär\nDabei war'n dort am Horizont, nur 99 Luftballons\n\n-99 Düsenflieger, jeder war ein großer Krieger\nHielten sich für Captain Kirk\nEs gab ein großes Feuerwerk\nDie Nachbarn haben nichts gerafft\nUnd fühlten sich gleich angemacht\nDabei schoss man am Horizont\nAuf 99 Luftballons\n"
  },
  {
    "id": "a-contracorriente",
    "title": "A contracorriente",
    "artist": "David Bisbal & Álvaro Soler",
    "key": "Em",
    "capo": 1,
    "tempo": 100,
    "tags": [
      "pop latino",
      "alegre",
      "español"
    ],
    "file": "canciones/a-contracorriente.md",
    "content": "---\ntitle: \"A contracorriente\"\nartist: \"David Bisbal & Álvaro Soler\"\nkey: \"Em\"\ncapo: 1\ntempo: 100\ntags: [\"pop latino\", \"alegre\", \"español\"]\n---\n## Intro\n[#1] [Em] [D] [C] (2)\n\n## Verso 1\n[Em] Voy contracorriente, al andar, pero no me pueden [D] cansar\n[C] Levantando el polvo, para atrás, [D] sé que la batalla acaba de empezar\n[Em] Suenan los tambores del alma, [D] llorando las luces de la alarma\n[C] Llevo mi bandera, a [B7] jugar… la batalla acaba de empezar\n\n## Verso 2\n[Em] Uh, uh-uh… [D] Persiguiendo el [C] sol\n[Em] Soy caminante en camisa tejana, [D] sigo por el rumbo, voy persiguiendo al sol\n[C] Subo el río, a contracorriente, nadie me detiene, [D] voy persiguiendo al sol\n\n## Coro\n[Em] A contracorriente, y aunque caiga la tormenta, [D] yo nunca pierdo la fuerza\n[C] Este es mi lugar, persiguiendo al [B7] sol\n[Em] A contracorriente, y aunque caiga la tormenta, [D] yo nunca pierdo la fuerza\n[C] Este es mi lugar, persiguiendo, persiguiendo al sol, oh\n\n## Puente\nPor todos los que sueñan, con triunfar echando el miedo, pa fuera\nPor todos los que buscan, su lugar, sé que la batalla no acaba ya\nDicen que no puedo, que más da, yo sigo a mi aire a mí me da igual\nSoñando fuerte y además, mi batalla es la única que hay…\n\n[Em] Soy caminante en camisa tejana, [D] sigo por el rumbo, voy persiguiendo al sol\n[C] Subo el río, a contracorriente, nadie me detiene, [D] voy persiguiendo al sol\n[Em] A contracorriente, y aunque caiga la tormenta, [D] yo nunca pierdo la fuerza\n[C] Este es mi lugar, persiguiendo al sol\n[Em] A contracorriente, y aunque caiga la tormenta, [D] yo nunca pierdo la fuerza\n[C] Este es mi lugar, persiguiendo, persiguiendo al sol\n\nPero cuando me lloren las manos (Cuando me lloren las manos)\nEllas me dirán por donde ir (Me dirán, me dirán, yeah)\nDejaré mi huella en cada paso, oh, ellas me enseñarán a vivir\n\n[C] [D] [Em] (3) [C] [B7]\nA contracorriente la-la-ra-la-ra-la-la-ra…\n\nEste es mi lugar, persiguiendo al sol\nA contracorriente la-la-ra-la-ra-la-la-ra…\n\nEste es mi lugar, persiguiendo, persiguiendo al sol, la-la-ra-la-ra-la-la-ra…\nEste es mi lugar, persiguiendo, persiguiendo al sol\n"
  },
  {
    "id": "a-far-l-amore-comincia-tu",
    "title": "A far l'amore comincia tu",
    "artist": "Raffaella Carrà",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "70s"
    ],
    "file": "canciones/a-far-l-amore-comincia-tu.md",
    "content": "---\ntitle: \"A far l'amore comincia tu\"\nartist: \"Raffaella Carrà\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[Am] -[Dm] [E7]                             [Am] (2)\n(Ahahaha) A far l'amore comincia tu (2)\n\n[Am] [Dm] [Am] (2)\nSe lui ti porta su un letto vuoto\nIl vuoto daglielo indietro a lui\nFagli vedere che non è un gioco\nFagli capire quello che vuoi\n\n[Am] [Dm] [E7] [Am] (2)\n(Ahahaha) A far l'amore comincia tu (2)\n\n[Am] [Dm] (2)\nE se si attacca col sentimento\nPortalo in fondo ad un cielo blu\nLe sue paure di quel momento\nLe fai scoppiare soltanto tu\n\n[A] [E7] [A] (2)\nScoppia, scoppia mi sco-\nScoppia, scoppia mi scoppia il cuor (2)\n\n[D] [A] [E] [Am]\nLiebe, Liebe, Liebelei\nÈ un disastro se te ne vai\nScoppia, scoppia mi sco’\nScoppia, scoppia mi scoppia il cuor\n\n[Am] [B7] [E7] [Am] (2)\n(Ahahaha) A far l'amore comincia tu (2)\n\n[D] [A] [E] [Am]\nScoppia, scoppia mi sco-\nScoppia, scoppia mi scoppia il cuor (4)\n\n[D] [A] [E] [Am]\nLiebe, Liebe, Liebelei\nÈ un disastro se te ne vai\nScoppia, scoppia mi sco’\nScoppia, scoppia, mi scoppia il cuor (4)\n"
  },
  {
    "id": "a-me-mi-piace",
    "title": "A me mi piace",
    "artist": "Alfa & Manu Chao",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "2020s"
    ],
    "file": "canciones/a-me-mi-piace.md",
    "content": "---\ntitle: \"A me mi piace\"\nartist: \"Alfa & Manu Chao\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"2020s\"]\n---\n\n## Verso 1\n[Dm] [Am] [G] [Dm]\n¿Qué horas son, mi corazón? (Te lo dije bien clarito)\nManu! ¡Aquí presente! Come va, amico mio?\n¿Qué pasa con la calle en Génova?\nA me mi piace il sole che mi scalda e la pelle me la cambia\nLa tua schiena che si inarca e mi sembra il Sud Italia\nAmo i nasi alla francese ed i baci all'eschimese\nInventarmi le parole quando canto un pezzo inglese\nA me mi piace dire, \"A me mi piace\" anche se non si dice\nPerò rende l'idea in maniera molto più efficace\nAmo G-E col mare mosso, il caffè col vino rosso\nQuando il primo settembre sembra il 32 di agosto, eh\n\nSei luce la mattina (me gustas tú)\nLa mia serotonina (me gustas tú)\nMi fai alzare l'autostima\n(Me gustas tú, me gustas tutto, me gustas tú)\nPiù del Mar Mediterraneo (me gustas tú)\nUna domenica allo stadio (me gustas tú)\nCon te ho tutto il necessario (me gustas tú)\nSì, me gustas tutto, me gustas tú\n\nPerché, tu sei come Roma -qualunque strada porta da te,\nSì, mi porta da te (11 de la noche en Managua Nicaragua)\nStavo pensando, se dormi otto ore al giorno,\nSon cento giorni in un anno\nMa fossi qui con me, non dormiremmo così tanto\nSì, così tanto, sì, così tanto\nA testa bassa mentre stavo camminando\nMi sono accorto ieri che il cielo parte dai piedi\nChe le cose cambian forma in base a come le vedi\nE a me mi piace che matchiamo l'energia\nE anche se vado via, mi prendi ovunque\nUn po' come Radio Maria\n\nSei luce la mattina (me gustas tú)\nLa mia serotonina (me gustas tú)\nMi fai alzare l'autostima\n(Me gustas tú, me gustas tutto, me gustas tú)\nPiù del Mar Mediterraneo (me gustas tú)\nUna domenica allo stadio (me gustas tú)\nCon te ho tutto il necessario (me gustas tú)\n[Am]\nSì, me gustas tutto, me gustas tú,\nManu! Che vita intensa (La-la-la-la, La-la-la-la)\nÈ il nostro grande cuore (La-la-la-la, La-la-la-la)\n(¿Qué pasa por la calle?) (La-la-la-la, La-la-la-la)\nYo digo un, dos, tres, cuatro\nSei luce la mattina (me gustas tú)\nLa mia serotonina (me gustas tú)\nMi fai alzare l'autostima\n(Me gustas tú, me gustas tutto, me gustas tú)\nPiù di Genova e Bilbao (me gustas tu)\nDi un concerto che è sold out (me gustas tú)\nPiù di Alfa e Manu Chao (me gustas tú)\nSì, me gustas tutto, me gustas tú.\n"
  },
  {
    "id": "a-mi-manera-siempre-asi",
    "title": "A mi manera",
    "artist": "Siempre Así",
    "key": "G",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "rumba",
      "español",
      "cover"
    ],
    "file": "canciones/a-mi-manera-siempre-asi.md",
    "content": "---\ntitle: \"A mi manera\"\nartist: \"Siempre Así\"\nkey: \"G\"\ncapo: 2\ntempo: 100\ntags: [\"rumba\", \"español\", \"cover\"]\n---\n\n## Intro\n[G] [Bm] [Dm] [E7] [Am] [Am7] [C] [G]\n[G] [G7] [C] [Cm] [G] [D] [C] [G]\n\n## Verso 1\n[G] El fin, muy cerca está. [Bm] Lo afrontaré serenamente.\n[Em] Ya ves... yo he sido así... [E7] Te lo diré, sinceramente.\n[Am] Viví la intensidad [Am7] y no encontré jamás fronteras,\n[C] Si bien todo ello fue [G] a mi manera.\n\n## Verso 2\n[G] Jamás viví un amor [Bm] que para mí fuera importante.\n[Em] Tomé solo la flor [E7] y lo mejor de cada instante.\n[Am] Viajé y disfruté, [Am7] no sé si más que otro cualquiera,\n[C] Y así logré seguir [G] a mi manera.\n\n## Coro\n[G] Tal vez lloré, [G7] tal vez reí, [C] tal vez gané o [Am] tal vez perdí,\n[C] Y ahora sé que fui feliz, [D] que si lloré, [B7] también amé,\n[Em] Y todo fue, [C] puedo decir, [D] a mi [C] manera. [G]\n\n## Verso 3\n[G] Quizá yo desprecié [Bm] aquello que no comprendía.\n[Em] Quizá también dudé [E7] cuando mejor me divertía.\n[Am] Y hoy sé que firme fui [Am7] y que afronté ser como era,\n[C] Y así yo me sentí [G] a mi manera.\n\n## Coro Final\n[G] Porque sabrás, [G7] que un hombre al fin, [C] conocerás, [Am] por su vivir,\n[C] No hay por qué hablar [D] ni qué decir, [B7] ni hay que llorar, ni hay que fingir,\n[Em] Puedo llegar [C] hasta el final, [D] a mi [C] manera. [G]\n"
  },
  {
    "id": "a-quien-le-importa",
    "title": "A quién le importa",
    "artist": "Alaska y Dinarama",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "synthpop",
      "80s",
      "español"
    ],
    "file": "canciones/a-quien-le-importa.md",
    "content": "---\ntitle: \"A quién le importa\"\nartist: \"Alaska y Dinarama\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"synthpop\", \"80s\", \"español\"]\n---\n\n## Intro\n[Dm]\n\n[Am] Susurra a mis espaldas y a mí me importa un bledo\n[Dm] Que más me da, si soy distinta a ellos, [G] no soy de [C] nadie, no [B7] tengo [E7] dueño\n[Am] Yo sé que me critican, me consta que me odian\n[Dm] La envidia les corroe, mi vida les agobia\n¿Por qué será? Yo no tengo la culpa, [G] mi circun[C]stancia les [B7] in[E7]sulta.\n\n[Dm] Mi destino es el [G] que yo de[C]cido, el [F] que yo e[Dm]lijo para [G] mi [E7]\n\n[Am] ¿A quién le importa [Dm] lo que yo haga?\n[G] ¿A quién le importa [C] lo que yo diga?\n[F] Yo soy así, y a[B7]sí seguiré, nunca cam[E7]biaré\n\n[Am] Quizá la culpa es mía, por no seguir la norma\n[Dm] Ya es demasiado tarde, para cambiar ahora\n[Am] Me mantendré, [D] firme en mis convic[G]ciones, reforza[C]ré mis [B7] posi[E7]ciones\n\n[Dm] Mi destino es el [G] que yo de[C]cido, el [F] que yo e[Dm]lijo para [G] mí [E7]\n"
  },
  {
    "id": "aan-de-kust",
    "title": "Aan de kust",
    "artist": "Bløf",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "neerlandés",
      "pop rock",
      "90s"
    ],
    "file": "canciones/aan-de-kust.md",
    "content": "---\ntitle: \"Aan de kust\"\nartist: \"Bløf\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"neerlandés\", \"pop rock\", \"90s\"]\n---\n\n## Verso 1\n[G]           [Em]                  [Bm]\nDe zoute zee slaakt een diepe zilte zucht\n[G]                          [Em]        [Bm]\nBoven het vlakke land, trilt stil de warme lucht\n[G]                                   [Em]               [Bm]\nIemand slaat soms onverwacht, maar zeker op de vlucht\n[G]        [Em]      [Bm]\nAlarmfase twee, is hier nauwelijks nog berucht\nAm               C                                                   D    Dsus4     D\nMaar men weet het niet, en zwijgt van wat men hoort en ziet\n\n[G]            [Em]        [Bm]                      [C]                 [D]\nHier aan de kust, de Zeeuwse kust, waar de mensen onbewust\n[Em]      [D]           [C]                     [Em]     [D]                [C]\nZin in mosselfeesten krijgen, en van eten slechts nog zwijgen\n[Em]         [D]         [C]         [Am]              [Bm]               [C]\nAls ze zat zijn en voldaan, dan weer rustig slapen gaan.\n[G]          [Em]         [Bm]                        [C]           [D]\nHier aan de kust, de Zeeuwse kust, waar een ieder onbewust\n[Em]                [D]          [C]                       [Em]        [D]      [C]\nIn het Duits wordt aangesproken, waar de ketting is gebroken\n[Em]        [D]            [C]        [Am]        [Bm]                     [C]\nEn alle schepen zijn verbrand, maar er is niets aan de hand\n\n[G]                            [Em]                [Bm]\nVlissingen ademt zwaar, en moedeloos vannacht\n[G]           [Em]                [Bm]\nDe haven is verlaten, want er is nog maar een vracht\n[G]                      [Em]               [Bm]\nDie moet in het donker buitengaats worden gebracht\n[G]                                 [Em]          [Bm]\nGedenk, de goede tijden, van zuiverheid en kracht\nAm              C                                                  D     Dsus4     D\nMaar men weet het niet en zwijgt van wat men hoort en ziet\n"
  },
  {
    "id": "abre-la-puerta",
    "title": "Abre la puerta",
    "artist": "Triana",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock andaluz",
      "psicodelia",
      "clásico"
    ],
    "file": "canciones/abre-la-puerta.md",
    "content": "---\ntitle: \"Abre la puerta\"\nartist: \"Triana\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rock andaluz\", \"psicodelia\", \"clásico\"]\n---\n## Intro\n[Am] [G] [Am]\n\n[Am] Yo quise subir al [G] cielo para [Am] ver\n[Am] Y bajar hasta el in[G]fierno para com[Am]prender\n[Am] Qué motivo [G] es, que nos impide [Am] ver\n[F] Dentro de ti, [G] dentro de ti, dentro de [Am] mí\n\n[Am] Abre la puerta [G] niña,\n[F] Que el día va a co[G]men[Am]zar\n[Am] Se marchan todos los [G] sueños,\n[F] Qué pena da des[G]per[Am]tar.\n[Am] Por la mañana a[G]manece,\n[F] La vida y una ilu[G]sión. [Am]\n[Am] Deseos que se re[G]tuercen\n[F] Muy dentro del cora[G]zón. [Am]\n\n[Am] Soñaba que te que[G]ría,\n[F] Soñaba que era ver[G]dad, [Am]\n[Am] Que los luceros te[G]nían,\n[F] Misterio para so[G]ñar, [Am]\n[Am] Hay una fuente, [G] niña,\n[F] Que la llaman del a[G]mor [Am]\n[Am] Donde bailan los lu[G]ceros\n[F] Y la luna con el [G] sol [Am]\n\n[Am] Abre la puerta [G] niña,\n[F] Y dale paso a la [G] luz, [Am]\n[Am] Mira que destello [G] tiene,\n[F] Esa nube con el [G] sol, [Am]\n[Am] Por la mañana a[G]manece,\n[F] La vida y una ilu[G]sión, [Am]\n[Am] Deseos que se re[G]tuercen,\n[F] Muy dentro del cora[G]zón. [Am]\n\n[Am] Hay una fuente, [G] niña,\n[F] Que la llaman del a[G]mor [Am]\n[Am] Donde bailan los lu[G]ceros\n[F] Y la luna con el [G] sol. [Am]\n"
  },
  {
    "id": "acurrucame",
    "title": "Acurrúcame",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/acurrucame.md",
    "content": "---\ntitle: \"Acurrúcame\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[Dm]-[Am]-[E7]-[Am]-LA7(bis)\nEsta noche [Am] muñeca divina\ncon mi mandolina te vengo a [E7] cantar.\nSal prontito carita de cielo\nque tenga el consuelo de verte [Am] asomar.\nSon mis notas lamentos del alma\nsuspiros que [A7] llegan hacia tu [Dm] balcón.\nNo consientas carita [Am] morena\nque muera de [E7] pena y [Am] desilusión.\n[A] Acurrúcame, como un niño que tiembla de [E7] frio\nacurrúcame, en un sueño de eterna [A] pasión\nacurrúcame, que no [A7] puedo sufrir tu [Gm] desvío\ntu amor ha de ser [Am] solo mio, [E7] por favor dame [Am] tu corazón.\n(INTRO)\nOtra vez a rondarte he venido\nde amores tranquilos, sonando al cantar.\nYo en tus labios quisiera algun día\nhallar vida mia la felicidad.\nCon mis notas lamentos del alma\nsuspiros que vuelan hacia tu balcón.\nNo consientas, carita morena\nque muera de pena y desilusión.\n## Estribillo\nAcurrúcame, por favor\nacurrúcame, acurrúcame, acurrúcame, por favor.\nADELITA\n"
  },
  {
    "id": "adelita",
    "title": "Adelita",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/adelita.md",
    "content": "---\ntitle: \"Adelita\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[G]-[D]-[A7]-[D]-[D7] (bis)\nSI [D] ADELITA SE [A7] FUERA CON [D7] [D] OTRO\nLA SEGUIRIA [G] POR TIERRA Y POR [A7] MAR,\nSI POR MAR EN UN BUQUE DE [D] GUERRA,\nSI POR [A7] TIERRA EN UN TREN [D] MILITAR.\n[D]              [A7]\nY [D7] SI ACASO YO MUERO EN LA GUERRA\n## Verso 1\nS\n[A7] Y SI MI CUERPO EN LA TIERRA VA\nQUEDAR,\nADELITA, POR DIOS TE LO [D] RUEGO,\nQUE POR [A7] MI NO VAYAS A [D] LLORAR.\nSI [A7] ADELITA QUISIERA SER MI [D] ESPOSA,\nSI [A7] ADELITA YA FUERA MI [D] MUJER,\nLE COMPRARIA UN VESTIDO [D7] DE [G] SEDA\nRE                     L\n[D] PARA LLEVARLA A BAILAR AL CUARTEL.\n[G]-[D]-[A7]-[D]-[D7] (bis)\nY SI [D] ACASO...\n[A7] SI ADELITA...\nRE            -R\n[G] .\nNO, NO, NO, NO, SEÑOR,     YO NO ME\nCASARE,\n[A7] ASI LE DIGO AL CURA Y [D] ASI LE DIGO A\nUSTED\n-[D7]\n[G] NO, NO, NO, NO, SEÑOR, YO NO ME\nCASARE,\n[A7]\n[D] ESTOY ENAMORADO PERO ME AGUANTARE.\n[D] YO NO ME CASO COMPADRE QUERIDO\nL\nOL A7\nPORQUE LA VIDA ES UN PURO BACILON,\nA\n(BACILON BACILON, PONTELO PONSELO)\nYO NO ME CASO COMPADRE QUERIDO,\n[D] AUNQUE ME PONGA EN EL PECHO UN\nPISTOLON,\n(PISTOLON PISTOLON, PONTELO, PONSELO)\nYO NO ME CASO COMPADRE QUERIDO\nA7 [D7] SOL\nPORQUE LA VIDA ES UN PURO BACILON.\nNO, NO, NO, NO, SEÑOR, YO NO [D] ME\nCASARE,\n[A7]\n[D] ASI LE DIGO AL CURA Y ASI LE DIGO A\nUSTED;\n-[D7]\n[G] NO, NO, NO, NO, SEÑOR, YO NO ME\nCASARE,\n[A7]\n[D] ESTOY [D] [A] ENAMORADO PERO ME AGUANTARE\n"
  },
  {
    "id": "adios-a-la-llanera",
    "title": "Adiós a la llanera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/adios-a-la-llanera.md",
    "content": "---\ntitle: \"Adiós a la llanera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nADIOS\n[Dm]-[Gm]-[A7] (6 (veces)\n[Dm]-[Gm]-[A7]-[Dm]-[Gm]-[A7]\n(bis)\n[Dm] AH, [Gm] AH, [A7] AH [Dm] (TER).\nPOR SI [Dm] ACASO YA NO [Gm] VUELVO\nCAPPELLA)\nME [A7] DESPIDO A LA [Dm] LLANERA\nCAPPELLA);\nVENEZUELA, [A7] VENEZUELA,\nDESPEDIRME NO [Dm] QUISIERA\n[Gm]\n[A7] PORQUE NO ENCUENTRO MANE\n(BIS NO A CAPPELLA).\n[Dm] SI YO PUDIERA TENER\n[Gm] ALAS PARA VOLAR\n[A7] COMO TENGO UN [Dm] CORAZON\nQUE [Gm] SABE MUY BIEN AMAR [A7] (BIS).\n[Dm] CUANTAS VECES YO QUISIERA\n[Gm] QUE ESTUVIERAS JUNTO A MI,\n[A7] PERO NO ENCUENTRO [Dm] MANERA\nA LA LLANERA\nDE ACERCARME [Gm] UN POCO A TI [A7] (BIS).\n[D] MAÑANA, CUANDO [G] PARTAMOS,\n[A]                        [D]-[G]-\n[A] UN RECUERDO TE DEJARE;\n[D] LAGRIMAS EN TUS [G] MEJILLAS,\n[A] Y DE TI, QUE ME [Dm] LLEVARE.\nRA POR SI ACASO...\n(6 (veces) (bis)-[C]\n[F] MAÑANA, CUANDO [A#] PARTAMOS,\n[C]                       [F]-[A#]-\n[C] UN RECUERDO TE DEJARE;\n[F] LAGRIMAS EN TUS [A#] MEJILLAS,\nY DE [C] TI, QUE ME [F] LLEVARE.\nPOR SI ACASO...\n[Dm]-[Gm]-[A7]-[Dm]-[Gm]-[A7]-\n[Dm] AH, AH, AH (TER).\n[Gm]-[A7]-\n"
  },
  {
    "id": "adoro",
    "title": "Adoro",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/adoro.md",
    "content": "---\ntitle: \"Adoro\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n[Dm] Adoro la calle en que nos vimos,\nla noche cuando nos cono[Gm]cimos.\n[A7] Adoro las cosas que me dices,\nnuestros ratos fe[Dm]lices,\nlos adoro, vida [A7] mía.\n\n## Verso 2\n[Dm] Adoro la seda de tus manos,\nlos besos que nos damos los [Gm] dos.\n[A7] Me muero por tenerte junto a mí,\ncerca, muy cerca de [Dm] mí,\nno separarme de [A7] ti.\n\n## Coro\nY es que [D7] eres mi existen[Gm]cia, mi sentir,\neres [C7] mi luna, eres mi [F] sol,\neres mi [Bb] noche de a[Gm]mor.\n[A7] Adoro el brillo de tus ojos,\nel calor de tu [Dm] boca,\nel temblor de tu [Gm] cuerpo.\nAdoro la luz y las som[A7]bras,\nel silencio del mundo cuando no estás a[Dm]quí.\n"
  },
  {
    "id": "agua-del-pozo",
    "title": "Agua del pozo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/agua-del-pozo.md",
    "content": "---\ntitle: \"Agua del pozo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nAGU\n[F]-[Fm]-[C]-[Am]-[Dm]-[G7]-[C] (bis)\nAQUELLOS [C] TIEMPOS QUE VIVISTE JUNTO\n[E],\n[G] AQUELLOS TIEMPOS QUE TU AMOR FU\nPARA MI,\nQUE A TU INOCENCIA ME CONFIE\nY A TUS ENCANTOS ME [C] RENDI.\nMAS SI HE SABIDO QUE AL FIN TE IBA YO\nPERDER,\nTE HUBIERA [C7] DADO YO A [F] BEBER\nAGUA DEL [F] POZO DE LA [Fm] VIRGEN MEJICANA\nPA'QUE APRENDIERAS [Dm] [Am] TU [G7] A [C] QUERER.\n[G] Y AHORA TE MIRO CON DESPRECIO\nIGUAL,\nCARA [D] A [G] CARA\n[G] Y SI TE ACERCAS A MI LADO A COQUETEA\nYA [D] NO ES [G7] IGUAL.\nA DEL POZO\n[C] MAS SI HE SABIDO QUE AL FIN TE IBA YO A\nPERDER,\nE TE HUBIERA [C7] DADO YO A [F] BEBER\n[F]                  [Fm]\n[C] AGUA DEL POZO DE LA VIRGEN MEJICANA\nPA'QUE [Am] APRENDIERAS [Dm] A [C] [G7] QUERER.\n[F]-[Fm]-[C]-[Am]-[Dm]-[G7]-[C]\nA\n[C]-[G]-[C]-[C7]-[F]-[Fm]-[C]-[Am]-[Dm]-\n[C] [G7] DO(VERSION LIBRE)\nY AHORA TE MIRO...\n[F]                    [Fm]\n[C] [D] AGUA DEL POZO DE LA VIRGEN MEJICANA\n[C] [G7] [Dm] [Am] SIN\nPA'QUE APRENDIERAS TU A QUERER\n[D] R\n"
  },
  {
    "id": "aguas-do-dao",
    "title": "Águas do Dão",
    "artist": "Popular",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "portugués",
      "popular",
      "tradicional"
    ],
    "file": "canciones/aguas-do-dao.md",
    "content": "---\ntitle: \"Águas do Dão\"\nartist: \"Popular\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"portugués\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\n[D] [A]/ [D] / [G] [D] / [A] [D]\nQuando Deus criou o mundo\nPor vontade ou brincadeira\nFez o céu depois a Terra\nE a seguir a parreira\nFez o céu depois a Terra\nE a seguir a parreira\n[D] [A]/ [D] / [G] [D] / [A] [D]\nÉ a alegria da vida\nQue a gente sente melhor\nO vinho é coisa santa\nNão o bebesse o prior\nO vinho é coisa santa\nNão o bebesse o prior\n\n[F#] [Bm] [G] [D] [A] [D]\nAi amor, onde é que isto vai parar?\nForam as águas do Dão\nFiquei de pernas para o ar\nForam as águas do Dão\nFiquei de pernas para o ar\n\n[D] [A]/ [D] / [G] [D] / [A] [D]\nE quando falta a coragem\nP'ra garota conquistar\nHá sempre uns copos à espera\nQue nos podem ajudar\nHá sempre uns copos à espera\nQue nos podem ajudar\nEm tempos de marração,\nQuando tudo corre mal\nUma noitada nas águas\nLevanta logo a moral\nUma noitada nas águas\nLevanta logo a moral\n\n[F#] [Bm] [G] [D] [A] [D]\nAi amor, onde é que isto vai parar?\nForam as águas do Dão\nFiquei de pernas para o ar\nForam as águas do Dão\nFiquei de pernas para o ar\n"
  },
  {
    "id": "al-vent",
    "title": "Al vent",
    "artist": "Raimon",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "catalán",
      "canción de autor",
      "himno"
    ],
    "file": "canciones/al-vent.md",
    "content": "---\ntitle: \"Al vent\"\nartist: \"Raimon\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"catalán\", \"canción de autor\", \"himno\"]\n---\n\n## Verso 1\n[Em] [Am] [Em] [B7] [Em]\nAl vent, la cara al vent,\nEl cor al vent, les mans al vent,\nEls ulls al vent, al vent del món.\n\nI tots, tots plens de nit,\nBuscant la llum, buscant la pau,\nBuscant a Déu al vent del món.\n\n[B7] [Em] [Am] [Em] [B7] [Em]\nLa vida ens dóna penes,\nJa el nàixer és un gran plor.\nLa vida pot eixe plor,\nPerò nosaltres…\n\n[Em] [Am] [Em] [B7] [Em]\nAl vent, la cara al vent,\nEl cor al vent, les mans al vent\nEls ulls al vent, al vent del món\nEls ulls al vent… al vent del món!!\n"
  },
  {
    "id": "alfonsina-y-el-mar",
    "title": "Alfonsina y el mar",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/alfonsina-y-el-mar.md",
    "content": "---\ntitle: \"Alfonsina y el mar\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[Am]-[E7]-[F]-[E7]-[Am]-(bis)\nPor la blanda [Gm] arena que [A7] lame [Dm] el mar,\nsu pequeña [E7] huella no vuelve [Am] más,\ny un sendero [F] solo de [G7] pena [C] y silencio [Dm] llegó\nhasta el [Am] agua [A7] [E7] profunda,\ny un sendero [Dm] solo de [G7] penas [C] puras [Dm] llegó\n[Am] hasta [E7] la [Am] espuma\n.\nSabe Dios qué angustia te acompañó,\nqué dolores viejos calló tu voz,\npara recordarte arrullada en el canto de las\ncaracolas marinas,\nla canción que canta en el fondo oscuro del mar,\nla caracola.\nREdis7       SOL7       DO\nTe vas Alfonsina con tu soledad,\n¿qué poemas [Gm] nuevos [A7] fuiste a [Dm] buscar?\nUna voz antigua de [E7] viento y [Am] de sal,\nque requiebra el [E7] alma\ny la está [A7] [Gm] llamando.\nY te [Dm] vas\nhacia [E7] allá como un [Am] sueño\ndormida [B7] [Am] Alfonsina [E7] vestida de [Am] mar.\nCinco sirenitas te llevarán\npor caminos de algas y de coral\ny fosforescentes caballos marinos harán\nuna ronda a tu lado\ny los habitantes del agua van a jugar\npronto a tu lado\nBájame la lámpara un poco más,\ndéjame que duerma, lo dice el mar\ny si viene él no le digas que estoy, dile que\nAlfonsina no vuelve\ny si llama él no le digas nunca que estoy\ndi que me he ido.\nTe vas Alfonsina con tu soledad…\n"
  },
  {
    "id": "algo-contigo",
    "title": "Algo contigo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/algo-contigo.md",
    "content": "---\ntitle: \"Algo contigo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n¿[C] Hace falta que te diga\nque me [Cmaj7] muero por tener algo con[F]tigo?\n¿Es que [Dm] no te has dado cuenta\nde lo [G7] mucho que me cuesta ser tu a[C]migo?\n\n## Verso 2\nYa no [C] puedo acercarme a tu boca\nsin de[Cmaj7]searla de una manera [F] loca.\nNece[Dm]sito controlar tu mirada,\nsaber [G7] quién te está mirando y quién te [C] toca.\n\n## Coro\n¿Hará [Gm7] falta que te [C7] diga\nque me [F] muero por tener algo con[Fm]tigo?\n¿Es que [Em7] no te has dado [Am7] cuenta\nde lo [Dm7] mucho que me [G7] cuesta ser tu a[C]migo?\n"
  },
  {
    "id": "algo-se-muere-en-el-alma",
    "title": "Algo se muere en el alma",
    "artist": "Cantores de Híspalis",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "sevillana",
      "clásico",
      "popular"
    ],
    "file": "canciones/algo-se-muere-en-el-alma.md",
    "content": "---\ntitle: \"Algo se muere en el alma\"\nartist: \"Cantores de Híspalis\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"sevillana\", \"clásico\", \"popular\"]\n---\n\n## Intro\n[E] [F] [E] (2)\n\n## 1ª Sevillana\n[E] Algo se muere en el alma, cuando un a[F]migo se [E] va.\nAlgo se muere en el alma, cuando un a[F]migo se [E] va.\nY va de[Am]jando una huella que no se [F] puede bo[E]rrar.\nY va de[Am]jando una huella que no se [F] puede bo[E]rrar.\n\n## Estribillo\nNo te [Am] vayas toda[E]vía, no te [F] vayas, por fa[E]vor,\nNo te [Am] vayas toda[E]vía, que hasta la gui[F]tarra [E] mía\nLlora [F] cuando dice a[E]diós.\n\n## 2ª Sevillana\n[E] Un pañuelo de silencio a la hora [F] de par[E]tir.\nUn pañuelo de silencio a la hora [F] de par[E]tir.\nPorque hay pa[Am]labras que hieren y no se [F] deben de[E]cir.\nPorque hay pa[Am]labras que hieren y no se [F] deben de[E]cir.\n\n## Estribillo\nNo te [Am] vayas toda[E]vía, no te [F] vayas, por fa[E]vor,\nNo te [Am] vayas toda[E]vía, que hasta la gui[F]tarra [E] mía\nLlora [F] cuando dice a[E]diós.\n\n## 3ª Sevillana\n[E] El barco se hace pequeño cuando se a[F]leja en el [E] mar.\nEl barco se hace pequeño cuando se a[F]leja en el [E] mar.\nY cuando [Am] se va perdiendo, ¡qué grande [F] es la sole[E]dad!\nY cuando [Am] se va perdiendo, ¡qué grande [F] es la sole[E]dad!\n\n## Estribillo\nNo te [Am] vayas toda[E]vía, no te [F] vayas, por fa[E]vor,\nNo te [Am] vayas toda[E]vía, que hasta la gui[F]tarra [E] mía\nLlora [F] cuando dice a[E]diós.\n\n## 4ª Sevillana\n[E] Ese vacío que deja el amigo [F] que se [E] va.\nEse vacío que deja el amigo [F] que se [E] va.\nEs como un [Am] pozo sin fondo que no se [F] vuelve a lle[E]nar.\nEs como un [Am] pozo sin fondo que no se [F] vuelve a lle[E]nar.\n\n## Estribillo Final\nNo te [Am] vayas toda[E]vía, no te [F] vayas, por fa[E]vor,\nNo te [Am] vayas toda[E]vía, que hasta la gui[F]tarra [E] mía\nLlora [F] cuando dice a[E]diós.\n"
  },
  {
    "id": "aline",
    "title": "Aline",
    "artist": "Christophe",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "balada",
      "clásico",
      "60s"
    ],
    "file": "canciones/aline.md",
    "content": "---\ntitle: \"Aline\"\nartist: \"Christophe\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"balada\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[C] [E7] [F] [G7]\nJ'avais dessiné sur le sable\nSon doux visage, qui me souriait\nPuis  il a plu sur cette plage\nDans cet orage, elle a disparu\n\nEt j'ai crié, crié \"Aline!\"\nPour qu'elle revienne\nEt j'ai pleuré, pleuré\nOh j'avais, trop de peine\n\nJe me suis assis auprès de son âme\nMais la belle dame s'était enfuie\nEt je l'ai cherchée sans plus y croire\nEt sans un espoir, pour me guider\n\nEt j'ai crié, crié \"Aline!\"\nPour qu'elle revienne\nEt j'ai pleuré, pleuré\nOh j'avais trop peine\n\nJe n'ai gardé, que ce doux visage\nComme une épave sur le sable mouillé\n\nEt j'ai crié, crié \"Aline!\"\nPour qu'elle revienne\nEt j'ai pleuré, pleuré\nOh j'avais trop peine\n\nEt j'ai crié, crié \"Aline!\"\nPour qu'elle revienne\nEt j'ai pleuré, pleuré\nOh j'avais trop peine\n\nEt j'ai crié \"Aline! Aline! Aline!\nAline! Aline! Aline!\"\n"
  },
  {
    "id": "all-my-loving",
    "title": "All My Loving",
    "artist": "The Beatles",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "pop",
      "60s",
      "classic",
      "inglés",
      "tuna",
      "español"
    ],
    "file": "canciones/all-my-loving.md",
    "content": "---\ntitle: \"All My Loving\"\nartist: \"The Beatles\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"pop\", \"60s\", \"classic\", \"inglés\", \"tuna\", \"español\"]\n---\n\n## Intro\n[Dm] [G] [C] [Am]\n\n## Verso 1\nClose your [Dm] eyes and I'll [G] kiss you, to[C]morrow I'll [Am] miss you\nRe[F]member I'll [Dm] always be [Bb] true [G]\nAnd then [Dm] while I'm a[G]way, I'll write [C] home every [Am] day\nAnd I'll [F] send all my [G] loving to [C] you\n\n## Verso 2\nI'll pre[Dm]tend that I'm [G] kissing the [C] lips I am [Am] missing\nAnd [F] hope that my [Dm] dreams will come [Bb] true [G]\nAnd then [Dm] while I'm a[G]way, I'll write [C] home every [Am] day\nAnd I'll [F] send all my [G] loving to [C] you\n\n## Coro\nAll my [Am] loving [C+] I will send to [C] you\nAll my [Am] loving, [C+] darling, I'll be [C] true\n\n## Solo\n[F] [C] [Dm] [G] [C]\n\n## Verso 3\nClose your [Dm] eyes and I'll [G] kiss you, to[C]morrow I'll [Am] miss you\nRe[F]member I'll [Dm] always be [Bb] true [G]\nAnd then [Dm] while I'm a[G]way, I'll write [C] home every [Am] day\nAnd I'll [F] send all my [G] loving to [C] you\n\n## Coro\nAll my [Am] loving [C+] I will send to [C] you\nAll my [Am] loving, [C+] darling, I'll be [C] true\nAll my [Am] loving, all my [C] loving, ooh\nAll my [Am] loving I will send to [C] you\n"
  },
  {
    "id": "allez-reste",
    "title": "Allez reste",
    "artist": "Boulevard des Airs & Vianney",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "pop",
      "2010s"
    ],
    "file": "canciones/allez-reste.md",
    "content": "---\ntitle: \"Allez reste\"\nartist: \"Boulevard des Airs & Vianney\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"pop\", \"2010s\"]\n---\n\n## Verso 1\n[Em]     [C]               [G]                [Am]                [Em]\nJ'ai les souvenirs qui toussent et la mémoire qui bégaie\n[C]         [G]                        [D]\nLe temps a filé en douce sans m'en parler\n[Em]-[C]                      [G]                [Am]                [Em]\nEt j'ai beau faire au mieux, j'ai beau sans cesse essayer\n[C]                 [G]                [D]\nCe que j'ai vu de mes yeux s'est délavé\n\n[Em]                    [C]                [G]                  [D]\nToi le rire, de mon enfance, toi l'odeur, de mon école\n[Em]                  [C]             [G]                  [D]\nToi mon amour, perdu d'avance, j'ai peur que tu t'envoles\n[Em]            [C]                            [G]                         [Am]\nAllez reste, allez reste encore un peu, toi et moi devenir vieux,\n[Em]            [C]                            [G]                            [D]\nAllez reste, allez reste encore un peu, toi et moi faire au mieux (bis)\n[Em]    [C]     [G]    [D]              [Em]                [C]       [D]\nDa-ba-da-ba dam, da-ba-da-ba-da (3) da-ba-da-ba dam\n\n[Em]     [C]           [G]                [Am]            [Em]\nJe me rêvais éléphant, me voilà devenu moineau\n[C]               [G]                          [D]\nOn ne dompte pas le temps, ce drôle d'oiseau\n[Em]  [C]         [G]          [Am]                 [Em]\nOn égare les valises, qui gardent nos moments\n[C]                    [G]                      [D]\nEt se vident de nos remises, à pas de géant\n\n[Em]                    [C]                [G]                  [D]\nToi le rire, de mon enfance, toi l'odeur, de mon école\n[Em]                  [C]             [G]                  [D]\nToi mon amour, perdu d'avance, j'ai peur que tu t'envoles\n[Em]            [C]                            [G]                         [Am]\nAllez reste, allez reste encore un peu, toi et moi devenir vieux,\n[Em]            [C]                            [G]                            [D]\nAllez reste, allez reste encore un peu, toi et moi faire au mieux (bis)\n[Em]    [C]     [G]    [D]              [Em]                [C]       [D]\nDa-ba-da-ba dam, da-ba-da-ba-da (3) da-ba-da-ba dam\n"
  },
  {
    "id": "alma-corazon-y-vida",
    "title": "Alma, corazón y vida",
    "artist": "Adrián Flores",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "vals peruano",
      "bolero",
      "clásico",
      "tuna",
      "español"
    ],
    "file": "canciones/alma-corazon-y-vida.md",
    "content": "---\ntitle: \"Alma, corazón y vida\"\nartist: \"Adrián Flores\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"vals peruano\", \"bolero\", \"clásico\", \"tuna\", \"español\"]\n---\n\n## Intro\n[Am] [G] [F] [E7] (2)\n\n## Verso 1\n[Am] Recuerdo aquella [Dm] vez que yo te cono[Am]cí\nRecuerdo aquella tarde\nPero [E7] no me acuerdo ni cómo te [Am] vi\nPero sí te di[Dm]ré que yo me enamo[Am]ré\nDe esos tus lindos ojos\nY tus [E7] labios rojos que no olvida[Am]ré\n\n## Coro\n[Am] Oye esta canción que lleva, [G] alma, corazón y [F] vida [E7]\nEstas tres cositas [E7] nada más te [Am] doy\n[Am] Porque no tengo fortuna, [G] estas tres cosas te o[F]frezco [E7]\nAlma, corazón y [E7] vida y nada [Am] más\n\n## Estribillo\n[Dm] Alma para conquis[Am]tarte, [E7] corazón para que[Am]rerte\n[Dm] Y vida para vi[Am]virla [E7] junto a [Am] ti\n[Dm] Alma para conquis[Am]tarte, [E7] corazón para que[Am]rerte\n[Dm] Y vida para vi[Am]virla [E7] junto a [Am] ti\n"
  },
  {
    "id": "alma-de-dios",
    "title": "Alma de Dios",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/alma-de-dios.md",
    "content": "---\ntitle: \"Alma de Dios\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n(Capella)  CANTA MENDIGO ERRANTE, CANTOS DE TU NIÑEZ\nYA QUE NUNCA TU PATRIA VOLVERAS A VER\n## Instrumental\n[E]  [D] [E]  [D]  [E]  [Dm] [E]\n[Am] YA QUE [G] NUNCA TU [C] [F] PATRIA, [G7] VOLVERAS A [Am] [E] [Am] VER\nHUNGRIA [G] DE MIS [C] AMORES, [Dm] PATRIA [E] QUERIDA,\n[Am] LLENAN DE [G] LUZ TUS CANCIONES [C] MI [Dm] TRISTE [E7] VIDA,\n[Am] VIDA DE [G] INQUIETO [F] Y ETERNO [C] ANDAR\n[Dm] QUE ALEGRO [Am] SOLO [E7] CON MI [A] CANTAR.\nCANTA VAGABUNDO [E7] TUS [A] MISERIAS POR EL [E7] MUNDO\nQUE TU [A] CANCION QUIZA [E7] EL VIENTO [E7] [A] LLEVARA\nHASTA [A] LA ALDEA DONDE TU [E7] AMOR [E7] [A] ESTA\n[A] CANTA [E7] VAGABUNDO TUS [A] MISERIAS POR EL [E7] MUNDO\nQUE TU [A] CANCION QUIZA [E7] EL VIENTO [E7] [A] LLEVARA\nHASTA LA [A] ALDEA DONDE TU [E7] SANTO CARIÑO [A] ESTA\nES CAMINAR SIEMPRE ERRANTE MI TRISTE SINO\nSIN ENCONTRAR UN DESCANSO EN MI CAMINO\nAVE PERDIDA NUNCA HE DE HALLAR\nUN NIDO AMANTE DONDE CANTAR\nCANTA VAGABUNDO TUS MISERIAS POR EL MUNDO\nQUE TU CANCION QUIZA EL VIENTO LLEVARA\nHASTA LA ALDEA DONDE TU AMOR ESTA\nCANTA VAGABUNDO TUS MISERIAS POR EL MUNDO\nTU CANTO LLEGARA DONDE TU AMOR ESTA\n"
  },
  {
    "id": "alma-llanera",
    "title": "Alma llanera",
    "artist": "Pedro Elías Gutiérrez",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "joropo",
      "folklore",
      "venezolano",
      "tuna",
      "español"
    ],
    "file": "canciones/alma-llanera.md",
    "content": "---\ntitle: \"Alma llanera\"\nartist: \"Pedro Elías Gutiérrez\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"joropo\", \"folklore\", \"venezolano\", \"tuna\", \"español\"]\n---\n\n## Intro\n[E] [Am] [E] [A] [D] [E7] [A] [G] [D] [Em] [D] [A7] [D]\n\n[D] Yo… Yo nací en esta ribera\nDel A[A7]rauca vibra[D]dor\n\n[D] Amo, [G] lloro, [A7] canto, [D] sueño,\nCon cla[A7]veles de pa[D]sión\nCon cla[A7]veles de pa[D]sión\nPara or[A7]nar las rubias crines\nAl potro de mi ama[D]dor*\nYo nací en una ribera\nDel A[A7]rauca vibra[D]dor\nSoy her[D]mana de la es[G]puma,\nDe las [A7] garzas, de las [D] rosas\nY del [A7] sol. [D]\n\n[D] Me arrulló la viva diana*\nDe la [A7] brisa en el pal[D]mar\nY por [D] eso tengo el [G] alma,\nComo el [A7] alma primo[D]rosa\nY por [D] eso tengo el [G] alma,\nComo el [A7] alma primo[D]rosa del cris[A7]tal [D]\n\n[D] Amo, [G] lloro, [A7] canto, [D] sueño,\nCon cla[A7]veles de pa[D]sión\nCon cla[A7]veles de pa[D]sión\nPara or[A7]nar las rubias crines\nAl potro de mi ama[D]dor*\nYo nací en una ribera\nDel A[A7]rauca vibra[D]dor\nSoy her[D]mano de la es[G]puma,\nDe las [A7] garzas, de las [D] rosas\nY del [A7] sol, y del [D] sol.\n\n```text\nhttps://corociudaddelospoetas.wordpress.com/2015/05/11/alma-llanera-una-zarzuela-y-un-joropo/\n```\n*libreto original:\n"
  },
  {
    "id": "amalia-rosa",
    "title": "Amalia Rosa",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amalia-rosa.md",
    "content": "---\ntitle: \"Amalia Rosa\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nAM\n[C]-[F]-[G]-[C]-[G7]-DO(BIS)\n[C] DE MARACAIBO SALIERON\n[F] DOS PALOMITAS VOLANDO\n[G] A LA GUAIRA VOLVERAN,\nA LA GUAIRA [C] VOLVERAN,\nPERO A [G7] MARACAIBO CUANDO [C] (BIS\nMARIA [F] ME DIO UNA CINTA,\nROSA ME LA [C] QUITO,\n[C] AMALIA PELEO CON ELLAS\n[F] PORQUE [G] [F#] JUANA, PORQUE JUANA\nENOJO (BIS)\n[G] YA SE JUNTARON LAS CUATRO\nY ESA ES LA QUE QUIERO [C] Y0\nALIA ROSA\n[C] AMALIA, AMALIA, AMALIA, (a capella\na\n1                 toda la estrofa)\n[F] AMALIA, AMALIA ROSA,\nESA ES LA QUE YO ME [G] LLEVO,\nESA ES LA QUE YO ME [C] LLEVO\n[C] [G7] ).\nPOR SER LA MAS BUENA MOZA\n(BIS).\n[C]-[F]-[G]-SO-[G7]-[C] (bis)\n[C] COGE NIÑA ESTE PUÑAL,\n[F] Y ABREME POR UN \"COSTAO\"\n[G] SE\nPA'QUE VEAS MI CORAZON,\nPA'QUE VEAS MI [C] CORAZON\nJUNTO AL [G] TUYO \"RETRATAO\" [C] (BIS).\n[F] MARIA ME DIO... (BIS).\n[C] AMALIA,...\n"
  },
  {
    "id": "amalia",
    "title": "Amalia",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amalia.md",
    "content": "---\ntitle: \"Amalia\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Intro\nLa Tuna está al pie de tu balcón\nAsómate y escucha su canción\nYa estoy aquí cantando para tí\nPorque te quiero porque te adoro\nTú eres mi vida y mi tesoro\nPorque te quiero porque te adoro\nPorque es que Amalia por tí me muero.\nOye las coplas\nQue llevan mi amor.\n## Instrumental\nPorque te quiero porque te adoro\nTú eres mi vida y mi tesoro\nPorque te quiero porque te adoro\nPorque es que Amalia por tí me muero.\n"
  },
  {
    "id": "amante-enamorado",
    "title": "Amante-enamorado",
    "artist": "Popurrí",
    "key": "F",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "popurrí",
      "flamenco"
    ],
    "file": "canciones/amante-enamorado.md",
    "content": "---\ntitle: \"Amante-enamorado\"\nartist: \"Popurrí\"\nkey: \"F\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"popurrí\", \"flamenco\"]\n---\n\n## Intro\n[F] [C] [G] [C]\n\n## Parte 1 - Tu amante\n[C] Yo no quiero ser tu a[Em]mante\nY yo [F] no puedo serlo [G] más,\n[C] Yo no quiero ser tu a[Em]mante\nY yo [F] quiero ser algo [G] más.\n\n## Parte 2 - Enamorao de ella\n[G] Enamorao de [Em] ella,\n[C] Loco perdío por [D] ella,\n[G] Y veo que su es[Em]trella\nDe mis [C] manos se me [D] va. [G]\n\n[G] Vuela, pensamiento [Em] mío,\n[C] Corre, pensamiento, [D] corre,\n[G] Dile que mi luz se a[Em]paga,\nSiento [C] que la nece[D]sito,\nQue [G] venga, que me hace falta.\n"
  },
  {
    "id": "amapola",
    "title": "Amapola",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amapola.md",
    "content": "---\ntitle: \"Amapola\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[G] [Em] [Am] [D7] (2)\n\n## Verso 1\n[G] Era una mañana [Em] fría,\n[Am] cuando por vez pri[D7]mera te vi.\n[G] Desde aquel dichoso [Em] día\n[Am] vivo pensando en [D7] ti.\n\n## Coro\nAma[G]pola, lindísi[Em]ma ama[Am]pola, [D7]\nserá siempre mi [Am] alma [D7] tuya [G] sola.\nYo te quiero, amada [Em] niña mía,\n[Am] igual que ama la [D7] flor la luz del [G] día.\n\nAma[G]pola, lindísi[Em]ma ama[Am]pola, [D7]\nno seas tan ingra[Am]ta [D7] y ámame [G] tú.\nAma[G]pola, ama[Em]pola,\n¿cómo [Am] puedes tú vi[D7]vir tan [G] sola?\n"
  },
  {
    "id": "amarraditos",
    "title": "Amarraditos",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amarraditos.md",
    "content": "---\ntitle: \"Amarraditos\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A]-[D]-[B7]-[Em]-[G]-[A]-[D]  [G]-[A]-[D]\nVAMOS AMARRADITOS [A] LOS DOS EN PLUMAS Y [D] TERCIOPELO\nYO CON UN [B7] RECRUJIR DE ALMIDON Y TU SERIO [Em] ALTANERO\nLA GENTE NOS [G] MIRA CON ENVIDIA [A] POR LA [D] CALLE\n[B7] MURMURAN LOS VECINOS LOS AMIGOS Y [E7] EL [A] ALCALDE.\nDICEN QUE NO SE ESTILA YA [A] MÁS\nNI MI CINTURON NI TU [D] PASADOR\nDICEN QUE NO SE ESTILA [B7] YA MÁS\nNI MI PEINETÓN NI [Em] TU MEDALLÓN\nYO SE QUE SE ESTILA [G] MIS OJAZOS Y TU [D] [A] ORGULLO\n[B7] CUANDO VOY DE TU BRAZO [E] POR EL SOL Y [A] SIN [D] APURO.\nNOS ESPERA [A] NUESTRO COCHERO FRENTE A LA IGLESIA [D] MAYOR\nAL TROTECITO LENTO [A] RECORREMOS EL [D] PASEO\nTU SALUDAS [C] TOCANDO EL ALA DE TU SOMBRERO [F] MEJOR\nY YO [E7] AGITO CON DONAIRE NI [A] PAÑUELO\nNO SE [Em] ESTILA... YA SE QUE NO [A] SE [D] ESTILA...\n[E7]                                    [A]\n[A7] QUE TE PONGAS PARA CENAR JAZMINES EN EL OJAL\nDESDE LUEGO [Em] PARECE UN JUEGO [A] PERO NO HAY NADA [D] MEJOR\nQUE [B7] SER UN SEÑOR DE [Em] AQUELLOS\nQUE [A] VIERON MIS [D] ABUELOS.\n[Em] [B7] [D] [A] NOS [D] [A] [G] [D] [A] [G] ESPERA...\n"
  },
  {
    "id": "amelia",
    "title": "Amelia",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amelia.md",
    "content": "---\ntitle: \"Amelia\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Dm]-[A7]-[Dm]\n[Gm]-[C7]-[F]-[A#7]-[A7]-[Dm] (bis)\nTU GRAN [Dm] SINCERIDAD\nY TU BUEN [A7] CORAZON\n## Verso 1\nINSPIRAN EN MI SER\nESTA BELLA [Dm] CANCION.\nPERDONA QUE TE [Gm] CANTE [C7] MAL,\nME FALTA EL [A#7] [F] ALIENTO\nPARA DECIRTE [A7] NIÑA\nLO QUE TE QUIERO YO [Dm] (BIS).\nOH, [D] AMELIA, TU ERES [D#] FLOR DE [A] [Em] PRIMAVERA,\nNIÑA HERMOSA [Em] DE MIS SUEÑOS [A] MAS [D] SINCEROS;\nESTOS [Dm] VERSOS SON EL [Gm] CANTO DE MI [A7] VIDA\n[Gm] INSPIRADOS EN TU [A7] DULCE [D] SONREIR.\nLA [D] CANCION QUE EN ESTE DIA YO TE [A] [Em] CANTO\nSOLO [Em] QUIERO QUE LA GUARDES [A] EN TU [D] MENTE,\nY CUANDO [Dm] HAYAN TRANSCURRIDO [Gm] YA LOS [A7] AÑOS\nNO SE [Gm] ESFUME COMO EL [A7] HUMO ESTA [D] CANCION.\n[Dm]-[A7]-[Dm]\n[Gm]-[C7]-[F]-[A#7]-[A7]-[Dm] (bis)\nOH, AMELIA,... [D] LA [D] CANCION...\n"
  },
  {
    "id": "amiga",
    "title": "Amiga",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Bm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amiga.md",
    "content": "---\ntitle: \"Amiga\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Bm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A] AMIGA HAY QUE VER COMO ES EL [C#m] AMOR\nQUE VUELVE A QUIEN LO [B7] TOMA\nGAVILAN O [D] PALOMA\nPOBRE [Bm] TONTO, INGENUO [E] CHARLATAN\nQUE FUI [Bm] PALOMA POR QUERER [B7] SER [E] GAVILAN\n[A] AMIGA,IGA,IGA,IGA HAY QUE VER COMO ES EL [C#m] AMOR\nQUE VUELVE A QUIEN LO [B7] TOMA\nGAVILAN O [D] PALOMA\nPOBRE [Bm] TONTO,(SHUBARIBARI) INGENUO [E] CHARLATAN(WASHUBARIIBARI)\nQUE FUI [Bm] PALOMA POR QUERER [B7] SER [E] GAVILAN\n## Instrumental\nAMIGA...\nAMIGA (A CAPELLA)\n"
  },
  {
    "id": "amigo-roberto-carlos",
    "title": "Amigo",
    "artist": "Roberto Carlos",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "portugués",
      "balada",
      "clásico"
    ],
    "file": "canciones/amigo-roberto-carlos.md",
    "content": "---\ntitle: \"Amigo\"\nartist: \"Roberto Carlos\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"portugués\", \"balada\", \"clásico\"]\n---\n\n## Verso 1\nIntro: [Am] [Dm] [G] [Am] (2)\n[Am] [Dm] [G] [C]/ [F] [Dm] [E] [Am]\nVocê meu amigo de fé,\nMeu irmão camarada\nAmigo de tantos caminhos\nE tantas jornadas\nCabeça de homem,\nMas o coração de menino\nAquele que está do meu lado\nEm qualquer caminhada\n[Am] [Dm] [G] [C]/ [F] [Dm] [E] [Am]\nMe lembro de todas as lutas,\nMeu bom companheiro\nVocê tantas vezes provou\nQue é um grande guerreiro\nO seu coração é uma casa\nDe portas abertas\nAmigo você é o mais certo\n[Am] [Dm] [G] [Am]\nDas horas incertas\n[Am] [Dm] [G] [C]/ [F] [Dm] [E] [Am]\nÀs vezes em certos momentos\nDifíceis da vida\nEm que precisamos de alguém\nPra ajudar na saída\nA sua palavra de força,\nDe fé e de carinho\nMe dá a certeza de que eu\nNunca estive sozinho\n[Am] [Dm] [G] [C]/ [F] [Dm] [E] [Am]\nVocê meu amigo de fé,\nMeu irmão camarada\nSorriso e abraço festivo\nDa minha chegada\nVocê que me diz as verdades\nCom frases abertas\nAmigo você é o mais certo\n[Am] [Dm] [G] [Am]\nDas horas incertas\n[Am] [Dm] [G] [Am]\nNão preciso nem dizer,\nTudo isso que eu lhe digo\nMas é muito bom saber,\nQue você é meu amigo (3)            * sh\n(2º Que eu tenho um grande amigo)\n"
  },
  {
    "id": "amor-y-fiesta",
    "title": "Amor y fiesta",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amor-y-fiesta.md",
    "content": "---\ntitle: \"Amor y fiesta\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nAM\n[E] UNA VIEJA SE MOJA DE [B7] ALOJA\nY UNA NIÑA COQUETA Y [E] DONOSA\nMI7                                   L\nAL BAILAR ESTA CUECA PRECIOS\n[B7]\nSU CARA DE [E] ROSA SE VUELVE\nMIMOSA\nMI7                                L\nAL BAILAR ESTA CUECA PRECIOS\n[B7]\nSU CARA DE [E] ROSA SE VUELVE\nMIMOSA\nS\n7\nY UNA PENA ME DEJA Y SE ALEJA\nY UNA JARRA DE VINO ME [E] AGARR\n[E7]\nY CANTANDO [A] CON BOMBO Y\nGUITARRA\n[B7]\nCOMIENZA LA [E] FARRA DEBAJO DE L\nPARRA\n[E7]\nY CANTANDO [A] CON BOMBO Y\nGUITARRA\n[B7]\nCOMIENZA LA [E] FARRA DEBAJO DE L\nPARRA\nEN [G#] EL DIA TODO ES [C#m] ALEGRIA\n[B7]\n[E]\nOR Y FIESTA\nEN LA NOCHE TODOS VAN EN\nCOCHE\nY EN LA [G#] FIESTA LLENA DE [A] COLOR\nA\nA\n[B7]\nLA VOZ DEL [E] CANTOR INVITA AL\nAAMOR\nA\n[B]\n7\nUNA CALLE SE PIERDE EN EL VALLE\nIMI\nY UNA CHINA LAVANDO EN LA TINA\nY A LA [E7] SOMBRA DE LA [A] SINASINA\nA                          [B7]\nCOQUETA Y [E] DIVINA ME MIRA Y SE\nARRIMA\nA Y A LA [E7] SOMBRA DE LA [A] SINASINA\n[B7]\nCOQUETA Y [E] DIVINA ME MIRA Y SE\nARRIMA\n[B]\n7\nA Y UNA NIÑA ME ENSEÑA SU GUIÑA\nY A UN RACIMO [E] DORADO ME\nARRIMO\n[E7]\n[A]\nY DESPACIO ME ANIMO Y ME ARRIMO                           SI7\n[B7] MIJUNTITO AL [E] CAMINO LOS DOS NOS\nJUNTITO AL CAMINO LOS DOS NOS UNIMOS\nUNIMOS\n[E7] LAEN EL DIA...\nY DESPACIO ME ANIMO Y ME ARRIMO\nAMORIOS EN EL MOLINO\nMolinera que caminas como el aspa de un molino\nacusada de ladrona, de casquivana e infiel,\nno te acuerdes del infundio pueblerino y envidioso\nmuele el grano, saca el gofio\ny amasémoslos con miel.\nMolinera molinera que robaste los costales\nde casada y de soltera\nno dejes de enamorar\nal peón que te camela\ncuando el marido esté fuera\nal caminante que llega\nsediento de beso y pan.\ncomo una espiga furtiva\ncuando solitaria queda\nolvidada de la hoz.\nY tiende sobre el trigo\nque fue regazo mullido\npara besar al amigo\nque quiere hacerte el amor.\n## Instrumental\nCurva tu cuerpo en la arena....\n"
  },
  {
    "id": "amorios-en-el-molino",
    "title": "Amoríos en el molino",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amorios-en-el-molino.md",
    "content": "---\ntitle: \"Amoríos en el molino\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nMolinera que caminas como el aspa de un molino\nacusada de ladrona, de casquivana e infiel,\nno te acuerdes del infundio pueblerino y envidioso\nmuele el grano, saca el gofio\ny amasémoslos con miel.\nMolinera molinera que robaste los costales\nde casada y de soltera\nno dejes de enamorar\nal peón que te camela\ncuando el marido esté fuera\nal caminante que llega\nsediento de beso y pan.\ncomo una espiga furtiva\ncuando solitaria queda\nolvidada de la hoz.\nY tiende sobre el trigo\nque fue regazo mullido\npara besar al amigo\nque quiere hacerte el amor.\n## Instrumental\nCurva tu cuerpo en la arena....\nMolinera molinera entre la piedra y el polvo\naspa el brazo, talle corvo, calmase la fe y la sed\nde un pueblo mísero y pobre que envidia tu libertad\nfracasado y oprimido entre la espada y la pared (bis)\nAMOROSA GUAJIRA\n## Intro\n[B] 7ª [Em]          [D] [D]  [C] [C] [B7]    [C]\nS17ª\n[Am] [Em] En una [B7] alegre [Am] [Em] campiña\ndonde florece [B7] la [Em] viña\naroman las flores [Am] que alumbra [B7] el [Em] palmar\nAy [Am] ,cuando el cielo [Am] [Em] [B7] azulado\nun guajiro [Em] [B7] enamorado\nsus penas [C] de amores [B7] se puso a [B7] [F#m] [C#7] [E] cantar\nVen [C#7] [E] amorosa [B7] [F#m] [C#7] [E] [B7] [F#m] guajira\nque ya [B7] nada me [E] inspira\nni el canto [C#7] del ave [F#m] que sube [B7] del [B7] [F#m] [C#7] [E] sur\nVen [E] a [C#7] alegrar [F#m] mi [B7] [F#m] [C#7] [E] [B7] bohío\nporque el lecho [B7] del [E] río\nse ha vuelto [C#7] sombrío [F#m] porque [B7] faltas [E7] [E] tu\nVen [A] que en mi blanca [E] casita\nse ha quedado [F#m] [C#7] solita\nque pena tan triste que causa [B7] [F#7] dolor\nVen [E] porque [C#7] mi [F#m] amor [B7] se [B7] [F#m] [C#7] [E] muere\ny mi alma [B7] no [E] puede\npreciosa [C#7] guajira [F#] vivir [B7] sin tu [B7] [F#m] [C#7] [E] amor\n"
  },
  {
    "id": "amorosa-guajira",
    "title": "Amorosa guajira",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/amorosa-guajira.md",
    "content": "---\ntitle: \"Amorosa guajira\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Instrumental\nVen que en mi blanca...\nVen porque mi amor...\nvivir sin tu amor (3 veces)\nEL ANDARIEGO\n## Intro\n[A7],[Dm],[A7],[Dm],[D7],[Gm],[Dm],[A7],[Dm]\nYo que fui del [D7] amor ave de [C7] [Gm] paso\nyo que fui mariposa de mil [A#] [F] flores\nhoy siento la nostalgia [D7] de tus [Gm] brazos\nde aquellos tus [Dm] abrazos, [A#] de aquellos tus [A7] amores.\nNi cadenas, ni [D7] lagrimas me [C7] [Gm] ataron\nmas hoy siento la calma y el [A#] [F] sosiego\nperdona mi [D7] tardanza, te lo [Gm] ruego\nperdona al [Dm] andariego [C] que te [A#] ofrece [A7] el [Dm] corazón.\nHay [Dm] ausencias que [C7] triunfa\n[F] y la nuestra triunfó\namémonos [A7] ahora con la paz\nque en otro [Dm] tiempo nos falto.\nY cuando yo me [Gm] muera ni luz ni llanto\nni [C7] luto ni nada [F] más\n[D7] AY, JUNTO A [Gm] MI CRUZ [A7] ... yo solo [Dm] quiero paz\nSolo tu, [A7] corazón, si recuerdas [Dm] mi amor\nUna [Gm] lagrima [C7] derramé por [F] ultima vez\n"
  },
  {
    "id": "and-i-love-her",
    "title": "And I Love Her",
    "artist": "The Beatles",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "balada",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/and-i-love-her.md",
    "content": "---\ntitle: \"And I Love Her\"\nartist: \"The Beatles\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"balada\", \"60s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[Dm] [C] [Dm] [C]\n\n## Verso 1\nI give her [Dm] all my [C] love, that’s [Dm] all I [C] do\nAnd if you [Dm] saw my [C] love, you’d [F] love her [G] too\nI [C] love her\n\n## Verso 2\nShe gives me [Dm] every[C]thing, and [Dm] tender[C]ly\nThe kiss my [Dm] lover [C] brings, she [F] brings to [G] me\nAnd I [C] love her\n\n## Puente\nA [Am] love like [G] ours [Am] could never [Em] die\n[Am] As long as [Em] I have you [G] near me\n\n## Verso 3\nBright are the [Dm] stars that [C] shine, dark is the [Dm] sky [C]\nI know this [Dm] love of [C] mine will [F] never [G] die\nAnd I [C] love her\n\n## Solo\n[Dm] [C] [Dm] [C] [F] [G] [C]\n\n## Outro\n[Dm] [C] [Dm] [D]\n"
  },
  {
    "id": "anos-80",
    "title": "Años 80",
    "artist": "Los Piratas",
    "key": "D",
    "capo": 0,
    "tempo": 124,
    "tags": [
      "indie",
      "rock",
      "español",
      "2000s"
    ],
    "file": "canciones/anos-80.md",
    "content": "---\ntitle: \"Años 80\"\nartist: \"Los Piratas\"\nkey: \"D\"\ncapo: 0\ntempo: 124\ntags: [\"indie\", \"rock\", \"español\", \"2000s\"]\n---\n\n## Intro\n[G] [F#m] [Em] (x2)\n[D] [Dmaj7] [Em] (x2)\n\n## Verso 1\n[D] Cuando me [Dmaj7] hiciste llamar no sospe[C]chaba,\n[D] Plasti[Dmaj7]lina con color, ropa inte[C]rior, recuerdos de allá [A] fuera,\n[D] Cómics de [Dmaj7] ciencia-ficción, vida inte[C]rior.\n\n## Pre-Coro\n[Bm] Y yo no quiero [Em] volver, [F#m]\n[Bm] No me repitas ja[Em]más que no sabes qué [Bm] hora es,\n¿Las siete y veinti[F#m]siete o no?\n[G] Ya terminé.\n\n## Coro\n[D] No te echaré de [Dmaj7] menos en sep[Em]tiembre, [A]\n[D] Verano muerto ve[Dmaj7]ré a las chicas pa[Em]sar, [A]\n[G] Será como a[F#m]quella canción de los [Em] años 80,\n[G] Seré como el [F#m] tipo que algún día [Em] fui. [A]\n\n## Verso 2\n[D] Bloody [Dmaj7] Marys en el bar, [C]\nUn déjà [A] vu, Matrix está cam[D]biando\nPor la confe[Dmaj7]sión brutal de tu re[C]lato.\n\n## Pre-Coro\n[Bm] Y yo no quiero [Em] volver, [F#m]\n[Bm] No me repitas ja[Em]más que no sabes qué [Bm] hora es,\n¿Las siete y veinti[F#m]siete o no?\n[G] Ya terminé.\n\n## Coro\n[D] No te echaré de [Dmaj7] menos en sep[Em]tiembre, [A]\n[D] Verano muerto ve[Dmaj7]ré a las chicas pa[Em]sar, [A]\n[G] Será como a[F#m]quella canción de los [Em] años 80,\n[G] Seré como el [F#m] tipo que algún día [Em] fui.\n\n## Outro\n[G] Será como a[F#m]quella canción de los [Em] años 80,\n[G] Seré como el [F#m] tipo que algún día [Em] fui... [D]\n"
  },
  {
    "id": "ansiedad",
    "title": "Ansiedad",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 4,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/ansiedad.md",
    "content": "---\ntitle: \"Ansiedad\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 4\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n(CEJILLA EN 4º TRASTE)\n[D7]-[G]-[Em]-[Am]-[D7]-[G]-[B7]-[Em]-[B7]-[Em]-[D7]\n[C]-[Cm]-[G]-[Em]-[Am]-[D7]-[G]\n[G] ANSIEDAD, [D7] DE TENERTE EN MIS [D7] [G] BRAZOS\n## Verso 1\nSOL           LA#dis               LAm\nMUSITANDO PALABRAS DE AMOR\n[D7] ANSIEDAD, [Am] DE TENER TUS [Am] [D7] ENCANTOS\nY EN LA [C] BOCA [C] VOLVERTE A [D7] BESAR\nANSIEDAD...\nTAL VEZ ESTE LLORANDO [B7] AL [Em] RECORDARTE\nTUS LAGRIMAS SON [B7] PERLAS QUE CAEN AL [D] [Em] MAR\nY EL ECO ADORMECIDO [Cm] [C] DE ESTE [Em] [G] LAMENTO\nHACE QUE ESTES [Am] PRESENTE [D7] EN MI [G] SOÑAR\nQUIZAS ESTE LLORANDO [B7] TU [Em] PENSAMIENTO\nY ESTRECHES MI [B7] RETRATO CON [D] [Em] FRENESÍ\nY HASTA TU OIDO [Cm] [C] LLEGUE LA MELODIA [Em] [G] SALVAJE\nY EL ECO DE LA [Am] PENA DE ESTAR [D7] SIN [G] TI\n[Am]-[D7]-[G]-[Em]-[Am]-[D7]-[G]-[A#m]-[D#]-[G#m]-[Fm]-[Am]-[D7]-[G]\nPOR LA [Cm] [C] ANSIEDAD DE TENERTE EN MIS [Em] [G] BRAZOS\nY EL ECO [Am] DE LA PENA [D7] DE ESTAR [G] SIN TI\n"
  },
  {
    "id": "arrels",
    "title": "Arrels",
    "artist": "Els Esquirols",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "catalán",
      "folk",
      "tradicional"
    ],
    "file": "canciones/arrels.md",
    "content": "---\ntitle: \"Arrels\"\nartist: \"Els Esquirols\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"catalán\", \"folk\", \"tradicional\"]\n---\n\n## Verso 1\n[C] [Dm] [G7] [C] (2) [Am] [Em] (2) [F] [C] [G]\nCal que deixi la meva casa i prengui el bastó\nCal que amb una esperança trenqui la tristor\nFaré una cabana de pedra i de fang\nOn la terra em doni el seu guany\n\n[Am] [Em] (2) [F] [G] [C] [E7]/ [Am] [Em] (2) [F] [Dm] [G]\nClavaré les meves arrels\nCreixent de cara al cel\nDonaré fruit abundós\nI l'hivern em despullarà\nDe neu em cobrirà\nNeu que es fondrà a poc a poc.\n\n[C] [Dm] [G7] [C] (2) [Am] [Em] (2) [F] [C] [G]\nDesprés de la lluita intensa, vindrà el repòs\nDeixaré la terra adobada pel meu esforç.\nEls fills que em segueixin potser marxaran,\nPerò vagin on vagin, constants\n\n[Am] [Em] (2) [F] [G] [C] [E7]/ [Am] [Em] (2) [F] [Dm] [G](Bis)\nClavaran les seves arrels\nCreixent de cara al cel\nDonaran fruit abundós\nI l'hivern els despullarà\nDe neu els cobrirà\nNeu que es fondrà a poc a poc\n\n[C] [Dm] [G7] [C] (2)\nCal que deixi la meva casa i prengui el bastó\ncal que amb una esperança trenqui la tristor\n"
  },
  {
    "id": "asi-es-mi-granada",
    "title": "Así es mi Granada",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "copla",
      "andaluz",
      "popular",
      "tuna",
      "español"
    ],
    "file": "canciones/asi-es-mi-granada.md",
    "content": "---\ntitle: \"Así es mi Granada\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"copla\", \"andaluz\", \"popular\", \"tuna\", \"español\"]\n---\n\n## Intro\n[Am] [E] [Am] [E] [Am] [G] [F] [E]\n\n[Am] Al pie de Sierra Ne[E]vada,\n[Am] se halla asentada Gra[G7]nada,\n[C] la de belleza sin [G7] fin. [C]\n[Am] Cármenes de verde y [E] agua\n[Am] al pie del viejo Albai[G7]cín\n[C] y el Sacromonte ca[G7]ñí [C]\ncon sus cantares y [F] zambras\nson la ilusión y el vi[E]vir.\n\n[Am] La Virgen de las An[E]gustias,\n[Am] la que habita en La Ca[E]rrera,\n[A7] consuela a los granadinos\n[Dm] aliviándoles las penas.\n[Am] La Alhambra mora y sul[E]tana,\n[Am] la que admira el mundo entero.\n[A7] Ay mi Granada gitana,\n[Dm] eres tú lo que más quiero. [E] [Am]\n\n[Am] Granada, Granada mía,\n[G] [G7] la de hermosura re[C]pleta,\n[F] luna y sol de Anda[E]lucía.\n[Am] Granada, Granada mía,\n[A7] que al llegar el mes de a[Dm]bril\n[Am] florecen en tus vergeles\n[E] orgullosos los claveles\n[Am] de la vega de Mo[E]tril. [Am]\n"
  },
  {
    "id": "asi-estoy-yo-sin-ti",
    "title": "Así estoy yo sin ti",
    "artist": "Joaquín Sabina",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "rock",
      "español"
    ],
    "file": "canciones/asi-estoy-yo-sin-ti.md",
    "content": "---\ntitle: \"Así estoy yo sin ti\"\nartist: \"Joaquín Sabina\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"rock\", \"español\"]\n---\n\n## Intro\n[G] [D] [Em] [C] [D] [G] [C] [D] [Em] [C] [Am] [A7] [D]\n\n[G] Extraño, como un [D] pato en el Manza[Em]nares, [C] torpe como un sui[D]cida sin voca[G]ción\n[C] Absurdo como un [D] belga por sole[Em]ares, [C] vacío, como una [Am] isla sin [A7] Robin[D]son\n\n[G] Oscuro como un [D] túnel sin tren ex[Em]preso, [C] negro como los [D] ángeles de Ma[G]chín\n[B7] Febril como la [Em] carta de amor de un preso, [C] así estoy yo, a[Am]sí estoy [A7] yo sin [D] ti\n\n[C] Perdido como un [D] quinto en día de per[G]miso\nComo un [B7] santo sin para[Em]íso, [D] como el [C] ojo de un maniquí.\n[Am] Huraño, como un [C] dandi con lamparones, [D]\nComo un [C] barco sin polizones, a[D]sí estoy yo sin [G] ti\n\n[Am7] Más triste que un to[C]rero, al otro [G] lado del te[D]lón de a[C]cero\n[G] Así estoy yo, [C] así estoy yo, [G] así estoy [Am] yo sin [C] ti\n\n[G] Vencido como un [D] viejo que pierde al [Em] tute, [C] lascivo como el [D] beso del coro[G]nel,\n[C] Furtivo como el [D] Lute cuando era el [Em] Lute, [C] inquieto, como un [Am] párroco [A7] en un bur[D]del.\n\n[G] Errante como un [D] taxi por el de[Em]sierto, [C] quemado como el [D] cielo de Cher[G]nóbil,\n[B7] Solo, como un po[Em]eta en el aeropuerto, [C] así estoy yo, a[Am]sí estoy [A7] yo sin [D] ti.\n\n[C] Inútil como un [D] sello por tripli[G]cado\nComo el [B7] semen de los ahor[Em]cados, [D] como el [C] libro del porvenir.\n[Am] Violento como un [C] niño sin cumpleaños, [D]\nComo el [C] perfume del desengaño, a[D]sí estoy yo sin [G] ti\n\n[Am7] Más triste que un to[C]rero, al otro [G] lado del te[D]lón de a[C]cero\n[G] Así estoy yo, [C] así estoy yo, [G] así estoy [Am] yo sin [C] ti\n\n[C] Amargo, como el [D] vino del exi[G]liado,\nComo el [B7] domingo del jubi[Em]lado, [D] como una [C] boda por lo civil.\n[Am] Macabro, como el [C] vientre de los misiles, [D]\nComo un [C] pájaro en un desfile, a[D]sí estoy yo sin [G] ti.\n\n[Am7] Más triste que un to[C]rero, al otro [G] lado del te[D]lón de a[C]cero\n[G] Así estoy yo, [C] así estoy yo, [G] así estoy [Am] yo sin [C] ti [G]\n"
  },
  {
    "id": "aurora",
    "title": "Aurora",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/aurora.md",
    "content": "---\ntitle: \"Aurora\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[A]-[G]-[A]-[D]-[Bm]-[Em]-[A]-[D]\nCUANDO LA AURORA [D] TIENDE SU MANTO\nY EL FIRMAMENTO VISTE DE [A] AZUL\n[G] NO HAY UN LUCERO QUE [A] BRILLE [Bm] [D] TANTO\n[Em] COMO ESOS [A] OJOS QUE TIENES [D] TU.\nBELLA AURORA, [A] SI ES QUE [D] DUERMES\nEN [A] BRAZOS DE LA [D7] [D] ILUSION,\n[G] DESPIERTA SI [A] ESTAS [D] DORMIDA, MORENA [Bm] SI,\n[E] PARA ESCUCHAR [A] MI CANCION [D7] [D] (BIS).\nBELLA NIÑA SAL [D] AL BALCON,\nQUE TE ESTOY ESPERANDO [G] [D7] AQUI\nPARA DARTE UNA [Bm] [D] [A] SERENATA,\nSOLO, SOLO [Em] PARA [A] TI [D] (BIS).\nSOLO, SOLO [Em] PARA [A] TI [D] (BIS).\n"
  },
  {
    "id": "ayo-technology",
    "title": "Ayo Technology",
    "artist": "Milow",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "acoustic",
      "pop",
      "2000s",
      "inglés"
    ],
    "file": "canciones/ayo-technology.md",
    "content": "---\ntitle: \"Ayo Technology\"\nartist: \"Milow\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"acoustic\", \"pop\", \"2000s\", \"inglés\"]\n---\n\n## Intro\n[Am] [G] [F]\n\n## Verso 1\n[Am] Baby this a new [G] age, you like my new [F] craze\nLet's get to[Am]gether, maybe [G] we can start a new [F] phase.\nThe [Am] smokes got the [G] club all hazy,\n[F] Spotlights don't do you justice baby\n[Am] Why don't you come [G] over here,\n[F] You got me saying:\n[Am] Ayo, I'm tired of [G] using technology,\n[F] Why don't you sit down, on top of me\n[Am] Ayo, I'm tired of [G] using technology\n[F] I need you right in front of me\n\n[Am] She work it girl, [G] she work the pole\n[F] She break it down, she take it low\n[Am] She’s fine as hell, [G] she’s about the dough\n[F] She doing her thing out on the floor\n[Am] Her money money, she [G] makin' makin’\n[F] Look at the way she shakin'\n[Am] Make you wanna touch it, [G] make you wanna taste her\n[F] Have you lustin' for her…\nGo crazy, face it\n\n[Am] Baby this a new [G] age, you like my new [F] craze\nLet's get to[Am]gether, maybe [G] we can start a new [F] phase\nThe [Am] smokes got the [G] club all hazy,\n[F] Spotlights don't do you justice baby\n[Am] Why don't you come [G] over here,\n[F] You got me saying:\n[Am] Ayo, I'm tired of [G] using technology,\n[F] Why don't you sit down on top of me\n[Am] Ayo, I'm tired of [G] using technology\n[F] I need you right in front of me.\n"
  },
  {
    "id": "azzurro",
    "title": "Azzurro",
    "artist": "Adriano Celentano",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "60s"
    ],
    "file": "canciones/azzurro.md",
    "content": "---\ntitle: \"Azzurro\"\nartist: \"Adriano Celentano\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[Am]-[E7]-[Am] (3) /[Dm]-[A7]-[Dm] (3)\nCerco l’estate tutto l’anno\nE all’improvviso eccola qua\nLei è partita per le spiagge\nE sono solo quassù in città\n[A]-[E7]-[C#m/F#] [B7] [E7] [A]\nSento fischiare sopra i tetti\nUn aeroplano che se ne va\n\n[A] [E] [A/D] [C#m] [F#] [B/A] [F#m] [A]-[E]-[Am]\nAzzurro, il pomeriggio è troppo azzurro\nE lungo per me. Mi accorgo\nDi non avere più risorse senza di te\nE allora, io quasi quasi prendo il treno\nE vengo, vengo da te, ma il treno ei desideri,\nDei miei pensieri all’incontrario va\n\n[Am]-[E]-[Am]/[Dm]-[A7]-[Dm]\nSembra quando ero all’ oratorio\nCon tanto sole, tanti anni fa\nQuelle domeniche da solo,\nIn un cortile, a passeggiar,\n[A]-[E7]-[C#m/F#] [B7] [E7] [A]\nOra mi annoio più di allora\nNeanche un prete per chiacchierar\n\n[A] [E] [A]/ [D] [C#m]-[F#]-[B/A] [F#] [A] [E7] [A]\nAzzurro, il pomeriggio è troppo azzurro\nE lungo per me. Mi accorgo\nDi non avere più risorse senza di te\nE allora, io quasi quasi prendo il treno\nE vengo, vengo da te, ma il treno ei desideri,\nDei miei pensieri all’incontrario va\n\n[Am]-[E7]-[Am] (3) /[Dm]-[A7]-[Dm] (3)\nCerco un po’ d’Africa in giardino\nTra l’oleandro ed il baobab\nCome facevo da bambino,\nMa qui c’è gente, non si può più\n[A]-[E7]-[C#m/F#] [B7] [E7] [A]\nStanno innaffiando le tue rose,\nNon c’è il leone, chi sa dov’è\n"
  },
  {
    "id": "baila-baila-negra",
    "title": "Baila, baila negra",
    "artist": "Manuelito",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folklore",
      "latino",
      "bailable"
    ],
    "file": "canciones/baila-baila-negra.md",
    "content": "---\ntitle: \"Baila, baila negra\"\nartist: \"Manuelito\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"folklore\", \"latino\", \"bailable\"]\n---\n\n## Verso 1\n[Am] Baila, baila negra, ay [E7] mueve la cintura\nQue a mí me da locura de [Am] verte así bailar\n[Am] Baila, baila negra, ay [E7] mueve la cintura\nQue a mí me da locura de [Am] verte así bailar\n[Am] Con tu movimiento me [E7] voy a morir\nCon tu movimiento me [Am] vas a matar\n[Am] Con tu movimiento me [E7] voy a morir\nCon tu movimiento me [Am] vas a matar\n\n[Am] Con tu movimiento me [E7] voy a morir\nCon tu movimiento me [Am] vas a matar\n[Am] Con tu movimiento me [E7] voy a morir\nCon tu movimiento me [Am] vas a matar\n\nBaila, ya, tierra ya.\n\n[Am] En otro mundo… [D] pero a tu [G] lado\n"
  },
  {
    "id": "bajo-la-luz-de-la-luna",
    "title": "Bajo la luz de la luna",
    "artist": "Los Rebeldes",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rockabilly",
      "balada",
      "español"
    ],
    "file": "canciones/bajo-la-luz-de-la-luna.md",
    "content": "---\ntitle: \"Bajo la luz de la luna\"\nartist: \"Los Rebeldes\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"rockabilly\", \"balada\", \"español\"]\n---\n\n## Intro\n[A] [C#m] [Bm] [E7]\n\n[A] Bajo la luz de la [C#m] luna [Bm] me diste tu a[E7]mor,\n[A] Ni tan solo una pa[C#m]labra, una mi[Bm]rada bas[E7]tó.\n[A] Y yo, [C#7] sé que nunca olvi[D]da[Dm]ré,\nQue [A] bajo la luz de la [E7] luna yo te a[A]mé. [C#m] [Bm] [E7]\n\n[A] Bajo la luz de la [C#m] luna [Bm] busqué el a[E7]mor,\n[A] Tu cuerpo entre mis [C#m] brazos se a[Bm]brió como una [E7] flor.\n[A] Y yo, [C#7] sé que nunca olvi[D]da[Dm]ré…\nQue [A] bajo la luz de la [E7] luna yo te a[A]mé.\n\n[E] Yo no pensaba, [E5] no pude imaginar,\nQue [E] todo lo que empieza, [E5] tiene un final\n\n[D] Bajo la luz de la [Dm] luna me dijiste a[A]diós, [F#m]\nCon [Bm] lagrimas en la cara me rom[E]piste el corazón y [E5] yo...\n\n[Em] Ay corazón, cora[B7]zón, cora[Em]zón,\nTrata de vender toda esa locura\n[Em] Ay corazón, cora[B7]zón, cora[Em]zón,\nTú sabes muy bien que no tengo dudas\n"
  },
  {
    "id": "bamboleo",
    "title": "Bamboleo",
    "artist": "Gipsy Kings",
    "key": "Em",
    "capo": 0,
    "tempo": 120,
    "tags": [
      "flamenco",
      "rumba",
      "clásico",
      "80s"
    ],
    "file": "canciones/bamboleo.md",
    "content": "---\ntitle: \"Bamboleo\"\nartist: \"Gipsy Kings\"\nkey: \"Em\"\ncapo: 0\ntempo: 120\ntags: [\"flamenco\", \"rumba\", \"clásico\", \"80s\"]\n---\n\n## Intro\n[Em] [B7] [Em] [B7]\n[Em] [B7] [Em] [B7]\n\n## Verso 1\n[Em] Este amor llega así, de esta manera,\nNo tiene la [B7] culpa.\nCaballo de danza vana,\nPorque es muy despre[Em]ciado,\nPor eso no te perdona de llo[B7]rar.\n\n## Coro\n[Em] Bamboleo, [Am] bambolea,\nPorque mi [B7] vida, yo la prefiero vi[Em]vir así.\n[Em] Bamboleo, [Am] bambolea,\nPorque mi [B7] vida, yo la prefiero vi[Em]vir así.\n\n## Puente\nNo tienes per[Am]dón de Dios,\n[D7] Tú eres mi vida, la for[G]tuna del destino,\n[C] Pero el destino tendría pa[Am]rado\nLo mismo que a[B7]yer, lo mismo soy [Em] yo.\n\n## Coro Final\n[Em] Bamboleo, [Am] bambolea,\nPorque mi [B7] vida, yo la prefiero vi[Em]vir así.\n[Em] Bamboleo, [Am] bambolea,\nPorque mi [B7] vida, yo la prefiero vi[Em]vir así.\n[Em] Bamboleo, [Am] bambolea,\nPorque mi [B7] vida, yo la prefiero vi[Em]vir así.\n"
  },
  {
    "id": "barrio-brujo",
    "title": "Barrio brujo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/barrio-brujo.md",
    "content": "---\ntitle: \"Barrio brujo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am]-[G]-[F]-[E]  (bis)   [G]-[F]\nENTRE LOS BARRIOS [A] SEVILLANOS\n## Verso 1\nEXISTE UNO DE LEYENDA\nPUES SON SUS [G] CALLES TAN [F] SOLITARIAS\nQUE ES UN [E] ENCANTO\nY EN EL VERANO [G] EN NINGUNA DE [F] ELLAS\nPENETRA [E] ELSOL\nPLAZA PRECIOSA [A] DE DOÑA ELVIRA\nES EL MAS BELLO PLACER EN ESTA [E] VIDA\nPRECIOSA Y BELLA, PUES SON NOOTABLES,\nSANTA TERESA, LOPE DE VEGA Y LOS [A] VENERABLES\nPLAZA PRECIOSA DE DOÑA ELVIRA\nCALLE [A7] PIMIENTA Y DEL AGUA AL [D] CALLEJON\nBELLOS JARDINES DE [A] MURILLO\nLO MAS [E] HERMOSO QUE DIOS [A] [E] [A] CREO.\nPLAZA PRECIOSA DE LUCES Y CLAVELES  (SOLISTA)\nCOMO SULTANAS [G] VIVEN [F] TUS [E] MUJERES\nENCADENADA SIEMPRE TRAS DE LA REJA  (SOLISTA)\nEN GRANDES [G] FIESTAS TAN [F] SOLO SE [E] VE\nPLAZA PRECIOSA DE DOÑA ELVIRA...\n[Am]-[G]-[F]-[E]  (bis)  [G]-[F]\nPLAZA PRECIOSA [E] [A] DE [A] DOÑA ELVIRA...\n"
  },
  {
    "id": "beautiful",
    "title": "Beautiful",
    "artist": "Christina Aguilera",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "2000s",
      "inglés"
    ],
    "file": "canciones/beautiful.md",
    "content": "---\ntitle: \"Beautiful\"\nartist: \"Christina Aguilera\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"2000s\", \"inglés\"]\n---\n\n## Verso 1\n[D] [C] [G] [A#]\n\n[D] Everyday is [C] so wonderful\nThen [Bm] suddenly, it's hard to [A#] breathe\n[D] Now and then I get [C] insecure\nFrom [Bm] all the pain I'm so a[A#]shamed\n\n[G] I am beautiful no [C] matter what they say\n[D] Words can't [C] bring me [G] down\n[G] I am beautiful, in [C] every single way\nYes, [D] words can't [C] bring me [G] down. Oh no\nSo don't you bring me down today\n\n[D] To all your friends you're de[C]lirious\nSo con[Bm]sumed in all your [A#] doom, ooh\n[D] Trying hard to fill the [C] emptiness\nThe pieces [Bm] gone, left the puzzle un[A#]done\nAin't that the way it is\n\n[G] You are beautiful no [C] matter what they say\n[D] Words can't [C] bring you [G] down. Oh no\n[G] You are beautiful, in [C] every single way\nYes [D] words can't [C] bring you [G] down. Oh no\nSo don't you bring me down today\n\n[D] No matter what we do (no [C] matter what we do)\nNo matter what we [Bm] say (no matter what we [A#] say)\nWe'll [D] sing the song inside the [C] tune (yeah, oh yeah)\nFull of [Bm] beautiful mis[A#]takes\nAnd [D] everywhere we go (and [C] everywhere we go)\nThe [Bm] sun will always shine [A#]\n(the sun will always, always, shine)\nAnd to[D]morrow we might a[C]wake on the other [Bm] side [A#]\n\n'Cause, [G] we are beautiful no [C] matter what they say\nYes [D] words won't [C] bring us [G] down. Oh no\n[G] We are beautiful, in [C] every single way\nYes [D] words can't [C] bring us [G] down. Oh no\nSo don't you bring me down today. Oh, oh oh\nDon't you bring me down today, yeah\nDon't you bring me down, ooh, today\n"
  },
  {
    "id": "besame-mucho",
    "title": "Bésame mucho",
    "artist": "Consuelo Velázquez",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "clásico",
      "romántico"
    ],
    "file": "canciones/besame-mucho.md",
    "content": "---\ntitle: \"Bésame mucho\"\nartist: \"Consuelo Velázquez\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"clásico\", \"romántico\"]\n---\n\n## Intro\n[Am] [Dm] [Am] [E7] [Am]\n\n[Am] Bésame, [Dm] bésame mucho,\nComo si [Am] fuera esta noche la [E7] última [Am] vez\n[Dm] Bésame, [Am] bésame mucho,\nQue tengo [E7] miedo a perderte, perderte des[Am]pués [A7]\n\n[Dm] Bésame, [Am] bésame mucho,\nComo si [E7] fuera esta noche la última [Am] vez\n[Dm] Bésame, [Am] bésame mucho,\nQue tengo [E7] miedo a perderte, perderte des[Am]pués\n\n[Dm] Quiero tenerte muy cerca, mi[Am]rarme en tus ojos y [E7] estar junto a [Am] ti\n[Dm] Piensa que tal vez mañana, es[Am]taré muy lejos, muy [E7] lejos de a[Am]quí\n\n[Am] Bésame, [Dm] bésame mucho,\nComo si [Am] fuera esta noche la [E7] última [Am] vez\n[Dm] Bésame, [Am] bésame mucho,\nQue tengo [E7] miedo a perderte, perderte des[Am]pués\nQue tengo [E7] miedo a perderte, perderte des[Am]pués\nQue tengo [E7] miedo a perderte… a perderte des[Am]pués\n"
  },
  {
    "id": "bikina",
    "title": "Bikina",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/bikina.md",
    "content": "---\ntitle: \"Bikina\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n1: [G]-[A#]-[Am]-R\n## Intro\n2: [G]-[B7]-[Em]-[F]\n[G]-[B7]-[Em]-F\nSOLITARIA [G] CAMINA LA [B7] BIKINA\n[Em]\n[G7] Y LA GENTE COMIENZA A MURMURAR\n[C] DICEN QUE TIENE [B7] UNA [Em] PENA,\n[A] DICEN QUE TIENE UNA PENA QUE LA\n[D7] HACE LLORAR.\nALTANERA, [G] PRECIOSA Y [B7] ORGULLOSA,\nNO PERMITE [Em] LA QUIERAN [G7] [F] CONSOLAR,\n[C] PASA LUCIENDO [B7] SU REAL [Cm] [Em] MAJESTAD,\n[G] PASAN, CAMINAN LOS DIAS [D] SIN\n[G] VERLOS JAMAS.\n[Cm] LA [F] BI-KI- [Cm] [Gm] [A#] NA\nTIENE [F] PENA Y [A#] DOLOR,\n[Cm] LA [F] BI-KI- [Cm] [Gm] [A#] NA\nNO [Cm7] CONOCE EL [D7] AMOR.\nALTANERA, [G] PRECIOSA Y [B7] ORGULLOSA\nNO PERMITE [Em] LA QUIERAN [G7] [F] CONSOLAR,\nDO                         SI7                          M\nDICEN QUE ALGUIEN YA VINO Y SE\n[Cm] FUE,\nBIKINA\nE7 (BIS)\n-[G7]-[C7]-[B7]-[Em]-[A]-[A7]-[D]-[D7]\nA-[G7]-[C7]-[B7]-[Em]-[Cm]-[G]-[D]-SOL.\nFA-DICEN [G] QUE PASA LA VIDA [D] SOÑANDO\n[G] CON EL.\n[A7] (INTRODUCCION2)\n[Cm] LA [F] BI-KI- [Cm] [Gm] [A#] NA...\n[G] ALTANERA...\n[G] DICEN QUE PASA LA VIDA [D] SOÑANDO\n[G] CON EL. (BIS)\nIm\n"
  },
  {
    "id": "bikini",
    "title": "Bikini (Μπικίνι)",
    "artist": "Kings",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "griego",
      "pop",
      "2010s"
    ],
    "file": "canciones/bikini.md",
    "content": "---\ntitle: \"Bikini (Μπικίνι)\"\nartist: \"Kings\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"griego\", \"pop\", \"2010s\"]\n---\n\n## Transliteración\nTrela pu ya panda tha mini\nke o ilios simadia mu afini\nto kormi mu anavi ke svini\nmesa sto kafto mu bikini\ntrela pu ya panda tha mini\nke o ilios simadia mu afini\nto kormi mu anavi ke svini\nmesa sto kafto mu bikini\n\n## Original\n[Em]\nΤρέλα που για πάντα, θα μείνει\n[C]                   [D]\nΚαι ο ήλιος σημάδια μου αφήνει\n[Em]\nΤο κορμί μου ανάβει και σβήνει\n[C]                  [D]\nΜέσα στο καυτό μου bikini.\n[Em]\nΤρέλα που για πάντα θα μείνει\n[C]               [D]\nότι θες μωρό μου θα γίνει\n[Am]\nΤο κορμί μου ανάβει και σβήνει\n[C]                        [D] (2) -[Em]\nΜέσα στο καυτό μου bikini.\n"
  },
  {
    "id": "blowing-in-the-wind",
    "title": "Blowin' in the Wind",
    "artist": "Bob Dylan",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk",
      "classic",
      "60s",
      "protest",
      "inglés"
    ],
    "file": "canciones/blowing-in-the-wind.md",
    "content": "---\ntitle: \"Blowin' in the Wind\"\nartist: \"Bob Dylan\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"folk\", \"classic\", \"60s\", \"protest\", \"inglés\"]\n---\n\n## Intro\n[D] [G] [D] / [D] [G] [A]\n\n## Verso 1\n[D] How many [G] roads must a [D] man walk down\nBefore you [G] call him a [A] man?\n[D] How many [G] seas must a [D] white dove sail\nBefore she [G] sleeps in the [A] sand?\nYes, and [D] how many [G] times must the [D] cannonballs fly\nBefore they're for[G]ever [A] banned?\n\n## Coro\nThe [G] answer, my [A] friend, is [D] blowin' in the [Bm] wind\nThe [G] answer is [A] blowin' in the [D] wind\n\n## Verso 2\nYes, and [D] how many [G] years can a [D] mountain exist\nBefore it is [G] washed to the [A] sea?\nYes, and [D] how many [G] years can some [D] people exist\nBefore they're al[G]lowed to be [A] free?\nYes, and [D] how many [G] times can a [D] man turn his head\nAnd pretend that he [G] just doesn't [A] see?\n\n## Coro\nThe [G] answer, my [A] friend, is [D] blowin' in the [Bm] wind\nThe [G] answer is [A] blowin' in the [D] wind\n\n## Verso 3\nYes, and [D] how many [G] times must a [D] man look up\nBefore he can [G] see the [A] sky?\nYes, and [D] how many [G] ears must [D] one man have\nBefore he can [G] hear people [A] cry?\nYes, and [D] how many [G] deaths will it [D] take 'til he knows\nThat too many [G] people have [A] died?\n\n## Coro\nThe [G] answer, my [A] friend, is [D] blowin' in the [Bm] wind\nThe [G] answer is [A] blowin' in the [D] wind\n"
  },
  {
    "id": "bongo-bong",
    "title": "Bongo Bong / Je ne t'aime plus",
    "artist": "Manu Chao",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "reggae",
      "mestizaje",
      "internacional"
    ],
    "file": "canciones/bongo-bong.md",
    "content": "---\ntitle: \"Bongo Bong / Je ne t'aime plus\"\nartist: \"Manu Chao\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"reggae\", \"mestizaje\", \"internacional\"]\n---\n\n## Verso 1\n[Am] Bangin' on my bongo\n[Dm] All that swing belongs to me\nI'm [Am] so happy there's nobody\nIn my [Dm] place instead of me\n[Am] I'm a king without a crown\n[Dm] Hanging loose in a big town\n[Am] I'm the king of bongo baby\nI'm the [Dm] king of bongo, bong\n\n[Am] Mama was queen of the mambo\n[Dm] Papa was king of the Congo\n[Am] Deep down in a jungle\nI started [Dm] bangin' my first bongo\n[Am] Every monkey'd like to be\nIn my [Dm] place instead of me\nCause [Am] I'm the king of bongo, baby\nI'm the [Dm] king of bongo bong\n\n[Am] I'm the king of the bongo,\n[Dm] King of the bongo bong\n[G] Hear me when I [Am] come, baby\n[Dm] King of the bongo bong\n[G] Hear me when I [Am] come\n\n[Am] Mama was queen of the mambo\n[Dm] Papa was king of the Congo\n[Am] Deep down in a jungle\nI started [Dm] bangin' my first bongo\n[Am] Every monkey'd like to be\nIn my [Dm] place instead of me\nCause [Am] I'm the king of bongo, baby\nI'm the [Dm] king of bongo bong\n\n[Am] I went to the big town\n[Dm] Where there is a lot of sound\n[Am] From the jungle to the city\n[Dm] Looking for a bigger crown\n[Am] So I play my boogie\nFor the [Dm] people of big city\n[Am] But they don't go crazy\nWhen I'm [Dm] bangin' on my boogie\n\n[Am] I'm the, king of the bongo,\n[Dm] King of the bongo bong\n[G] Hear me when I [Am] come, baby\n[Dm] King of the bongo, king of the [G] bongo bong\n\n[Am] Nobody'd like to be in my place\nIn[Dm]stead of me\nCause [Am] nobody go crazy\nWhen I'm [Dm] bangin' on my boogie\n[Am] I'm a king without a crown\n[Dm] Hanging loose in a big town\nBut [Am] I'm the king of bongo baby\nI'm the [Dm] king of bongo bong\n\n[G] Hear me when I [Am] come, baby\n[G] Hear me when I [Am] come\n\n[Am] Je ne t'aime plus, mon amour\n[Dm] Je ne t'aime plus, tous les jours\n\n[Am] Parfois j'aimerais mourir\n[Dm] Tellement j'ai voulu croire\n[Am] Parfois j'aimerais mourir\n[Dm] Pour ne plus rien avoir\n[Am] Parfois j'aimerais mourir\n[Dm] Pour plus jamás te voir\n\n[Am] I'm the king of the bongo,\n[Dm] King of the bongo bong\n[G] Hear me when I [Am] come, baby\n[Dm] King of the bongo, king of the [G] bongo bong\n[G] Hear me when I [Am] come\n\n[Am] Je ne t'aime plus, mon amour\n[Dm] Je ne t'aime plus tous les jours\n\n[Am] Parfois j'aimerais mourir\n[Dm] Tellement y'a plus d'espoir\n\n[Am] They say that I'm a clown\n[Dm] Making too much dirty sound\n[Am] They say there is no place\n[Dm] For little monkey in this town\n\n[Am] Nobody'd like to be in my place in[Dm]stead of me\nCause [Am] nobody go crazy when I'm [Dm] bangin' on\n\n[Am] Parfois j'aimerais mourir\n[Dm] Pour plus jamais te revoir\n[Am] Parfois j'aimerais mourir\n[Dm] Pour ne plus rien savoir\n\n[Am] Je ne t'aime plus, mon amour\n[Dm] Je ne t'aime plus, tous les jours\n\n[Am] I'm the, king of the bongo,\n[Dm] King of the bongo bong\n[G] Hear me when I [Am] come, baby\n\n[Am] Je ne t'aime plus, mon amour\n[Dm] Je ne t'aime plus tous les jours\n"
  },
  {
    "id": "bridge-over-troubled-water",
    "title": "Bridge Over Troubled Water",
    "artist": "Simon & Garfunkel",
    "key": "F",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk",
      "balada",
      "70s",
      "classic",
      "inglés"
    ],
    "file": "canciones/bridge-over-troubled-water.md",
    "content": "---\ntitle: \"Bridge Over Troubled Water\"\nartist: \"Simon & Garfunkel\"\nkey: \"F\"\ncapo: 0\ntempo: 100\ntags: [\"folk\", \"balada\", \"70s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[F] [C] [G7] [C7] [F] [D7] [G]\n\n## Verso 1\nWhen you’re [C] weary, [F] feeling [C] small, when [F] tears are [C] in your eyes, [G7] I will [C] dry them [C7] all\n[F] I’m on [D7] your [G] side, [C7] ooh when times get rough and [F] friends just [D7] can’t be [G] found\n\nLike a [C7] bridge over [F] troubled [C] water, [A7] [F] I will [E7] lay me [Am] down [C]\nLike a [C7] bridge over [F] troubled [C] water, [A7] [F] I will [E7] lay me [Am] down [C]\n\nWhen you’re [C] down and [F] out, when you’re [C] on the street,\nWhen [F] evening falls so [C] hard, [G7] I will [C] comfort [C7] you,\n[F] I’ll take [D7] your [G] part, [C7] ooh when darkness comes, and [F] pain is [D7] all a[G]round\n\nLike a [C7] bridge over [F] troubled [C] water, [A7] [F] I will [E7] lay me [Am] down [C]\nLike a [C7] bridge over [F] troubled [C] water, [A7] [F] I will [E7] lay me [Am] down [C]\n\nSail on [C] silver [F] girl, sail [C] on by, your [F] time has come to [C] shine, all your [G7] dreams are [C] on the [C7] way.\n[F] See how [D7] they [G] shine, [C7] ooh if you need a friend, [F] I’m sailing [D7] right be[G]hind\n\nLike a [C7] bridge over [F] troubled [C] water, [A7] [F] I will [E7] ease your [Am] mind [C]\n"
  },
  {
    "id": "buonanotte-fiorellino",
    "title": "Buonanotte fiorellino",
    "artist": "Francesco De Gregori",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "canción de autor",
      "balada",
      "70s"
    ],
    "file": "canciones/buonanotte-fiorellino.md",
    "content": "---\ntitle: \"Buonanotte fiorellino\"\nartist: \"Francesco De Gregori\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"canción de autor\", \"balada\", \"70s\"]\n---\n\n## Verso 1\n[C] [Em] [Dm]/ [F] [G7] [C] -[G7]/ [C] [Em] [Dm]/ [F] [G7]\nBuonanotte, buonanotte amore mio\nBuonanotte tra il telefono e il cielo\nTi ringrazio per avermi stupito\nPer avermi giurato che è vero\n\n[C] [Em] [Dm] / [D7]/4 [D7] [G]/ [Em] [Am]-[F]/ [C] [G7] [C]\nIl granturco nei campi è maturo\nEd ho tanto bisogno di te\nLa coperta è gelata, l'estate è finita\nBuonanotte, questa notte è per te\n\n[C] [Em] [Dm]/ [F] [G7] [C] -[G7]/ [C] [Em] [Dm]/ [F] [G7]\nBuonanotte, buonanotte fiorellino\nBuonanotte tra le stelle e la stanza\nPer sognarti devo averti vicino\nE vicino non è ancora abbastanza\n\n[C] [Em] [Dm] / [D7]/4 [D7] [G]/ [Em] [Am]-[F]/ [C] [G7] [C]  -[A7]\nOra un raggio di sole si è fermato\nProprio sopra il mio biglietto scaduto\nTra i tuoi fiocchi di neve e le tue foglie di tè\nBuonanotte, questa notte è per te\n\n[D] [F#m] [Em]/ [G] [A7] [D7] -[A7]/ [D] [F#m] [Em]/ [G] [A7]\nBuonanotte, buonanotte monetina\nBuonanotte tra il mare e la pioggia\nLa tristezza passerà domattina\nE l'anello resterà sulla spiaggia\n\n[D] [F#m] [Em]/ [E7]/4 [E7] [A]/ [F#m] [Bm]-[G/D] [A] [D]\nGli uccellini nel vento\nNon si fanno mai male\nHanno ali più grandi di me\nE dall'alba al tramonto sono soli nel sole\nBuonanotte, questa notte è per te\n[D7]/4: X00213\n[E7]/4: 020200\n\nIntro: [A] [Bm] [C#m] [D](2)\nRimmel:\n[A]/ [D] [E] [A]/ [F#m]-[C#m]-[D]-[E]-[A]\n[Bm] [C#m] [D]/ [A] [E] (2)\nRit:     [F#m] [C#m] [D] [A]\n[F#m] [C#m] /[D] [E] [D] [E]\n"
  },
  {
    "id": "caballo-viejo",
    "title": "Caballo viejo",
    "artist": "Simón Díaz",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "joropo",
      "folklore",
      "venezolano"
    ],
    "file": "canciones/caballo-viejo.md",
    "content": "---\ntitle: \"Caballo viejo\"\nartist: \"Simón Díaz\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"joropo\", \"folklore\", \"venezolano\"]\n---\n\n## Verso 1\nJazmines en el pelo y rosas en la cara…\n\n[Am] Cuando el amor llega así de esta manera\nUno no se da ni [E] cuenta.\nEl carutal reverdece,\n[Dm] El guamachito flo[E]rece\nY las sogas se re[Am]vientan.\n[Am] Cuando el amor llega así de esta manera\nUno no se da ni [E] cuenta.\nEl carutal reverdece,\n[Dm] El guamachito flo[E]rece\nY las sogas se re[Am]vientan.\n\n[Dm] Caballo, le dan sa[Am]bana\nPorque está [E] viejo y can[Am]sao\n[Dm] Pero no se dan de [Am] cuenta\nQue a un cora[E]zón ama[Am]rrao\n[Dm] Cuando le sueltan las [Am] riendas\nEs ca[E]ballo desbo[Am]cao.\n[Dm] Y si una potra ala[Am]zana\nCaballo [E] viejo se en[Am]cuentra\n[Dm] El pecho se le des[Am]grana,\nNo le hace [E] caso a fal[Am]seta\n[Dm] Y no le obedece a [Am] freno,\nNi lo [E] paran falsas [Am] riendas.\n\n[Am] Cuando el amor llega así de esta manera\nUno no tiene la [E] culpa\nQuererse no tiene horario,\n[Dm] Ni fecha en el calen[E]dario\nCuando las ganas se [Am] juntan.\n[Am] Cuando el amor llega así de esta manera\nUno no tiene la [E] culpa\nQuererse no tiene horario,\n[Dm] Ni fecha en el calen[E]dario\nCuando las ganas se [Am] juntan.\n\n[Dm] Caballo le dan sa[Am]bana y tiene el [E] tiempo con[Am]tao.\n[Dm] Y se va por la ma[Am]ñana con su pa[E]sito apu[Am]rao.\n[Dm] A verse con su po[Am]tranca\nQue lo [E] tiene embarbas[Am]cao.\n[Dm] El potro da tiempo al [Am] tiempo\nPorque le [E] sobra la [Am] edad,\n[Dm] Caballo viejo no [Am] puede\nPerder la [E] flor que le [Am] dan\n[Dm] Porque después de esta [Am] vida\nNo hay [E] otra oportuni[Am]dad.\n"
  },
  {
    "id": "cada-dia-surt-el-sol",
    "title": "Cada dia surt el sol",
    "artist": "Els Esquirols",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "catalán",
      "folk",
      "popular"
    ],
    "file": "canciones/cada-dia-surt-el-sol.md",
    "content": "---\ntitle: \"Cada dia surt el sol\"\nartist: \"Els Esquirols\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"catalán\", \"folk\", \"popular\"]\n---\n\n## Verso 1\n[Dm]                               [C]        [Dm]\nCada dia surt el sol i tot recomença\n[Dm]            [C]            [Dm]\nI la fosca de la nit, amb força hem de vèncer\n[Dm]       [C]          [A7]       [Dm]\nTots volem un mon millor,\n[Dm]    [C]       [A7]    [Dm]\nOn hi brilli la claror,\n[Dm]                         [A7] [Dm]                         [A7]\nRes no ens pot fer por, res no ens pot fer por\n\n[A] capela\nCada dia surt el sol i tot recomença\nI la fosca de la nit, amb força hem de vèncer\nTots volem un mon millor,\nOn hi brilli la claror,\nRes no ens pot fer por,\nRes no ens pot fer por.\n\n[Dm] [C] (2) /[Dm] [D]  [C] [F]/ [Dm] [C] [A] [Dm]/[Dm]  [Am] (3)\nCada dia surt el sol i tot recomença\nI la fosca de la nit, amb força hem de vèncer\nTots volem un mon millor,\nOn hi brilli la claror,\nRes no ens pot fer por,\nRes no ens pot fer por,\nRes no ens pot fer por.\n\n[Dm] [C] (2) /[Dm] [D]  [C] [F]/ [Dm] [C] [A] [Dm]/[Dm] [Am] (3)\nCada dia surt el sol i tot recomença\nI la fosca de la nit, amb força hem de vèncer\nTots volem un mon millor,\nOn hi brilli la claror,\nRes no ens pot fer por,\nRes no ens pot fer por,\nRes no ens pot fer por,\nNo!\n"
  },
  {
    "id": "cadillac-solitario",
    "title": "Cadillac solitario",
    "artist": "Loquillo",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "español",
      "80s"
    ],
    "file": "canciones/cadillac-solitario.md",
    "content": "---\ntitle: \"Cadillac solitario\"\nartist: \"Loquillo\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"español\", \"80s\"]\n---\n\n## Intro\n[D] [A] [Bm] [G]\n\n[D] Siempre quise [A] ir a L.A.\n[Bm] Dejar un día [G] esta ciudad\n[D] Cruzar el mar [A] en tu compa[Bm]ñía [G]\n[D] Pero ya hace [A] tiempo que me has dejado\n[Bm] Y probablemente [G] me habrás olvidado\n[D] No sé que aven[A]turas correré [Bm] sin ti. [G]\n\n[Bm] Y ahora estoy aquí sen[G]tado\n[Bm] En un viejo Cadillac se[G]gunda mano\nJunto al Merbe[D]yé, [A] a mis pies mi ciu[Bm]dad [G]\n[Bm] Y hace un momento que me ha de[G]jado\n[Bm] Aquí en la ladera del Ti[G]bidabo la última rubia\nQue vino a pro[D]bar el a[A]siento de a[Bm]trás [G]\n\n[D] Quizás el Mar[A]tini me ha hecho recordar\n[Bm] Nena ¿por [G] qué no volviste a llamar?\n[D] Creí que po[A]día olvidarte sin más,\n[Bm] Y aún a [G] ratos ya ves\n\n[Bm] Y al irse la rubia me he sen[G]tido extraño\n[Bm] Me he quedado solo fu[G]mando un cigarro\nQuizás he pen[D]sado, nos[A]talgia de [Bm] ti [G]\n[Bm] Y desde esta curva donde es[G]toy parado\n[Bm] Me he sorprendido mi[G]rando a tu barrio\nMe han atra[D]pado [A] luces de ciu[Bm]dad [G]\n\n[D] El amane[A]cer me sorprenderá\n[Bm] Dormido, bo[G]rracho, en el Cadillac\n[D] Junto a las pal[A]meras, cruce soli[Bm]tario [G]\n[D] Y dice la [A] gente que ahora eres formal\n[Bm] Y yo aquí bo[G]rracho en el [D] Cadillac\nBajo las pal[A]meras, cruce y soli[Bm]tario [G]\nY no estás [D] tú, [A] nena [Bm] [G]\n\nNo estás [D] tú, [A] no estás [Bm] tú, no estás [G] tú.\n"
  },
  {
    "id": "california-dreamin",
    "title": "California Dreamin",
    "artist": "The Mamas & The Papas",
    "key": "Am",
    "capo": 4,
    "tempo": 100,
    "tags": [
      "folk rock",
      "60s",
      "classic",
      "himno",
      "inglés"
    ],
    "file": "canciones/california-dreamin.md",
    "content": "---\ntitle: \"California Dreamin'\"\nartist: \"The Mamas & The Papas\"\nkey: \"Am\"\ncapo: 4\ntempo: 100\ntags: [\"folk rock\", \"60s\", \"classic\", \"himno\", \"inglés\"]\n---\n\n## Intro\n[Am] [Esus4] [E]\n\n## Verso 1\nAll the leaves are [Am] brown [G] [F]\n(All the leaves are [G] brown)\nAnd the sky is [Esus4] gray [E]\n(And the sky is [F] gray)\nI've been for a [C] walk [E7] [Am]\n(I've been for a [F] walk)\nOn a winter's [Esus4] day [E]\n(On a winter's [E] day)\nI'd be safe and [Am] warm [G] [F]\n(I'd be safe and [G] warm)\nIf I was in L.[Esus4]A. [E]\n(If I was in L.[F]A.)\n\n## Coro\nCalifornia [Am] dreamin' [G] [F]\n(California [G] dreamin')\nOn [Esus4] such a winter's [E] day\n\n## Verso 2\nStopped into a [Am] church [G] [F]\nI passed a[G]long the [Esus4] way [E]\nWell, I got down on my [F] knees [C] [E7] [Am]\n(Got down on my [F] knees)\nAnd I pretend to [Esus4] pray [E]\n(I pretend to [E] pray)\nYou know the preacher like the [Am] cold [G] [F]\n(Preacher like the [G] cold)\nHe knows I'm gonna [Esus4] stay [E]\n(Knows I'm gonna [F] stay)\n\n## Coro\nCalifornia [Am] dreamin' [G] [F]\n(California [G] dreamin')\nOn [Esus4] such a winter's [E] day\n\n## Verso 3\nAll the leaves are [Am] brown [G] [F]\n(All the leaves are [G] brown)\nAnd the sky is [Esus4] gray [E]\n(And the sky is [F] gray)\nI've been for a [C] walk [E7] [Am]\n(I've been for a [F] walk)\nOn a winter's [Esus4] day [E]\n(On a winter's [E] day)\nIf I didn't [Am] tell her [G] [F]\n(If I didn't [G] tell her)\nI could leave to[Esus4]day [E]\n(I could leave to[F]day)\n\n## Coro\nCalifornia [Am] dreamin' [G] [F]\n(California [G] dreamin')\nOn [Esus4] such a winter's [E] day\n(California [Am] dreamin') [G] [F]\nOn [Esus4] such a winter's [E] day\n(California [Am] dreamin') [G] [F]\nOn [Fmaj7] such a winter's [Am] day\n"
  },
  {
    "id": "calle-melancolia",
    "title": "Calle melancolía",
    "artist": "Joaquín Sabina",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "clásico",
      "español"
    ],
    "file": "canciones/calle-melancolia.md",
    "content": "---\ntitle: \"Calle melancolía\"\nartist: \"Joaquín Sabina\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"clásico\", \"español\"]\n---\n\n## Intro\n[A] [Bm] [G] [A] [D] [A] [Bm] [G] [E] [A] [C] [G] [Bm] [A] [D] [A] [Bm] [G] [A] [D]\n\nComo quien viaja a [A] lomos de una [Bm] yegua sombría, [G]\nPor la ciudad [A] camino, no pregun[D]téis adónde.\nBusco a[A]caso un encuentro que me ilu[Bm]mine el día, [G]\nY no hallo más que [E] puertas que niegan lo que es[A]conden.\n\n[C] Las chimeneas [G] vierten su vómito de humo\nA un cielo cada [Bm] vez más le[A]jano y más [D] alto.\nPor las pa[A]redes ocres se despa[Bm]rrama el zumo [G]\nDe una fruta de [A] sangre crecida en el as[D]falto.\n\nYa el campo esta[A]rá verde, debe ser [Bm] primavera, [G]\nCruza por mi mi[A]rada un tren in[D]terminable,\nEl barrio [A] donde habito no es nin[Bm]guna pradera, [G]\nDesolado pai[E]saje de antenas y [A] de cables.\n\n[C] Vivo en el número [G] siete, calle Melancolía.\nQuiero mudarme hace [Bm] años al [A] barrio de la ale[D]gría\nPero siempre que lo in[A]tento ha salido ya el tran[Bm]vía [G]\nY en la esca[A]lera me siento a silbar mi melo[D]día.\n\nComo quien viaja a [A] bordo de un barco enloque[Bm]cido, [G]\nQue viene de la [A] noche y va a nin[D]guna parte,\nAsí mis pies des[A]cienden la cuesta del ol[Bm]vido, [G]\nFatigados de [E] tanto andar sin encon[A]trarte.\n\n[C] Luego, de vuelta a [G] casa, enciendo un cigarrillo,\nOrdeno mis pa[Bm]peles, re[A]suelvo un cruci[D]grama;\nMe enfado con las [A] sombras que pueblan los pa[Bm]sillos [G]\nY me abrazo a la au[A]sencia que dejas en mi [D] cama.\n\nTrepo por tu re[A]cuerdo como una enreda[Bm]dera [G]\nQue no encuentra ven[A]tanas donde aga[D]rrarse, soy\nEsa ab[A]surda epidemia que sufren las a[Bm]ceras, [G]\nSi quieres encon[A]trarme, ya sabes dónde es[D]toy.\n"
  },
  {
    "id": "calles-sin-rumbo",
    "title": "Calles sin rumbo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/calles-sin-rumbo.md",
    "content": "---\ntitle: \"Calles sin rumbo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[B7]-[Em]-[B7]-[Em]-[Am]-[Em]-[B7]-[Em]-S\n[Em] PASO TRAS PASO LA NOCHE [B7] AL PASAR\nPOR LAS ACACIAS EN [Em] FLOR,\n[E] LOS FAROLILLOS DE GAS [Am] AL TEMBLAR\n[C] ILUMINAN NUESTRO [B7] AMOR.\n[Em] PLAZA TRANQUILA [B7] DE BARR\n## Verso 1\nANTAÑON,\nREJA QUE GUARDA EL [E] JARDIN;\n[E] PASO, TRAS [E7] PASO, [Am] PASANDO\nPOR LAS [Em] CALLES DE [E] [B7] MADRID.\n[E] CASCORRO, CIBELES\nY EL ARCO DE [B] CUCHILLEROS,\n[F#m] MIRANDO TUS [B] OJOS\nPARA DECIRTE ¡TE [E] QUIERO!\n[F#] m\nY ENTRE LAS FRONDAS DEL PRAD\nESCUCHAR\n[F#] LAS CUATRO FUENTES [B] CANTAR\nC\nI7\n[E] CASCORRO, CIBELES,\n[B] PARA DECIRTE ¡TE [E] QUIERO!\n[B7] CALLES [B7] [Em] SIN [Em] RUMBO [Em] [B7] [Em] [Am] (CONTINUACION)\nIO\n[Em] CALLES SIN RUMBO QUE VAN A [B7] SOÑAR\nDONDE LA LUZ SE [Em] APAGO;\n[E] LOS SOPORTALES TE MIRAN [Am] PASAR,\n[C] SOMBRAS DE UN VIEJO [B7] LANDO.\n[Em] MACETA HUMILDE QUE [B7] ALEGRA EL\nBALCON,\nFLOR DE AZAHAR O [E] ALHELI;\n[E] PASO, TRAS [E7] PASO, [Am] PASANDO\nPOR LAS [Em] CALLES DE [E] [B7] MADRID.\nO         MI\nCASCORRO,...\nY ENTRE LAS...\nAMINEMOS\n"
  },
  {
    "id": "calma",
    "title": "Calma",
    "artist": "Pedro Capó",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "reggae pop",
      "latino",
      "verano"
    ],
    "file": "canciones/calma.md",
    "content": "---\ntitle: \"Calma\"\nartist: \"Pedro Capó\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"reggae pop\", \"latino\", \"verano\"]\n---\n\n## Intro\n[G] [D] [A] [Bm]\n\n[G] Cuatro abrazos y un ca[D]fé\nA[A]penas me desper[Bm]té\n[G] Y al mirarte recor[D]dé\nQue [A] ya todo lo encon[Bm]tré.\n[G] Tu mano, en mi [D] mano\nDe [A] todo esca[Bm]pamos\n[G] Juntos, ver el sol ca[D]er. [A] [Bm]\n\n[G] Vamos pa la playa pa cu[D]rarte el alma\n[A] Cierra la pantalla, abre [Bm] la Medalla\n[G] Todo el mar Caribe viendo [D] tu cintura\n[A] Tú le coqueteas,\nTú [Bm] eres buscabullas y me gusta,\n[G] Lento y con[D]tento cara al [A] viento [Bm]\n[G] Lento y con[D]tento cara al [A] viento [Bm]\n\n[G] Pa sentir la arena en los [D] pies\n[A] Pa que se nos pinte la [Bm] piel\n[G] Pa jugar como [D] niños\nDarnos ca[A]riño como la primera [Bm] vez\n[G] Que te miré yo supe que esta[D]ría a tus pies\nDesde [A] que se tocaron\nTu mano y mi [Bm] mano\n[G] De todo esca[D]pamos\n[A] Juntos ver el sol ca[Bm]er\n\n[G] Vamos pa la playa pa cu[D]rarte el alma\n[A] Cierra la pantalla, abre [Bm] la Medalla\n[G] Todo el mar Caribe viendo [D] tu cintura\n[A] Tú le coqueteas,\nTú [Bm] eres buscabullas y me gusta,\n[G] Lento y con[D]tento cara al [A] viento [Bm]\n[G] Lento y con[D]tento cara al [A] viento [Bm]\n\n[G] Calma, mi [D] vida con calma\nQue [A] nada hace falta\nSi es[Bm]tamos juntitos\n\n[G] Calma, [D] vida con calma\nQue [A] nada hace falta\nSi es[Bm]tamos juntitos\nAndando\n\n[G] Calma, mi [D] vida con calma\nQue [A] nada hace falta\nSi es[Bm]tamos juntitos\nBailando, cantando\n\n[G] Calma, [D] vida con calma\nQue [A] nada hace falta\nSi es[Bm]tamos juntitos\n\nYo no tengo pa' darte ni un peso…\n"
  },
  {
    "id": "caminando-por-la-vida",
    "title": "Caminando por la vida",
    "artist": "Melendi",
    "key": "Dm",
    "capo": 0,
    "tempo": 108,
    "tags": [
      "rumba",
      "pop",
      "español",
      "2000s"
    ],
    "file": "canciones/caminando-por-la-vida.md",
    "content": "---\ntitle: \"Caminando por la vida\"\nartist: \"Melendi\"\nkey: \"Dm\"\ncapo: 0\ntempo: 108\ntags: [\"rumba\", \"pop\", \"español\", \"2000s\"]\n---\n\n## Intro\n[Dm] [C] [F] [Bb]\n\n## Verso 1\n[Dm] Huele a aire de prima[C]vera,\n[F] Tengo alergia en el cora[C]zón,\n[Bb] Voy cantando por la carre[F]tera,\n[C] De copiloto llevo el [Bb] sol.\n\n[Dm] Y a mí no me hace falta es[C]trella\n[F] Que me lleve hasta tu por[C]tal,\n[Bb] Como ayer estaba bo[F]rracho\n[C] Fui tirando migas de [Bb] pan.\n\n## Coro\n[F] Voy ca[C]minando por la [Dm] vida,\nSin pausa pero sin [Bb] prisa,\nProcu[F]rando no hacer ruido,\nVes[C]tío con una sonrisa.\nSin com[Dm]plejos ni temores,\nCanto [Bb] rumbas de colores,\nY el llo[F]rar no me hace [C] daño\nSiempre y cuando tú no [Dm] llores... [Bb]\nSiempre y cuando tú no [Dm] llores... [Bb]\n\n## Verso 2\n[Dm] Y el milindri a mí me [C] llaman\n[F] En el mundillo ca[C]lé,\n[Bb] Porque al coger mi gui[F]tarra\n[C] Se me van solos los [Bb] pies.\n\n[Dm] Y este año le pido al [C] cielo\n[F] La salud del ante[C]rior,\n[Bb] No necesito di[F]nero,\n[C] Voy sobrao en el a[Bb]mor.\n\n## Coro\n[F] Voy ca[C]minando por la [Dm] vida,\nSin pausa pero sin [Bb] prisa,\nProcu[F]rando no hacer ruido,\nVes[C]tío con una sonrisa.\nSin com[Dm]plejos ni temores,\nCanto [Bb] rumbas de colores,\nY el llo[F]rar no me hace [C] daño\nSiempre y cuando tú no [Dm] llores... [Bb]\nSiempre y cuando tú no [Dm] llores... [Bb]\n\n## Puente\n[Dm] Y no quiero amores no correspondidos, no quiero [F] guerras,\nNo quiero amigos que no me [C] quieran sin mis ga[Bb]lones.\n[Dm] No me tires flores ni falsas miradas de inexpre[F]sión\nQue no dicen nada del cora[C]zón que me las pro[Bb]pone.\n\n## Coro Final\n[F] Voy ca[C]minando por la [Dm] vida,\nSin pausa pero sin [Bb] prisa... [F]\n"
  },
  {
    "id": "caminemos",
    "title": "Caminemos",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/caminemos.md",
    "content": "---\ntitle: \"Caminemos\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nINTRODUCCÍON [Gm]-[Dm]-[A7]-[Dm]-[D7]-(bis)\n[Dm] No, ya no debo pensar que te [A7] amé;\n[G] es preferible [A7] olvidar que [Dm] sufrí;\nNo, no concibo [D7] que todo acabó;\n## Verso 1\nque este sueño de amor terminó;\nque la vida nos separó; [Gm] sin querer.\nCaminemos, [Dm] tal vez nos [A#] veremos [Dm] [A7] después.\n[A7] Esta es la ruta que estaba [Dm] marcada,\n[A7] sigo insistiendo en tu amor que se perdió; en [Dm] la [D7] nada,\ny vivo [Gm] caminando sin saber [Dm] donde llegar,\ntal vez caminando [A#] la vida nos [A7] vuelva a [Dm] juntar.\n[Gm] No, [A#] no, [A7] no,\nNo ya no debo [Dm] pensar que te amé\nes preferible olvidar que sufrí\nNo, no concibo que todo acabó\nque este sueño de amor terminó\nque la vida nos separó; sin querer.\nCaminemos, tal vez nos veremos después.\n"
  },
  {
    "id": "campanas-de-vegueta",
    "title": "Campanas de Vegueta",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/campanas-de-vegueta.md",
    "content": "---\ntitle: \"Campanas de Vegueta\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nCAMPAN\n[D]-[G]-[D] (bis)-[A]-RE(BIS))\n[D7]-[G]-[A]-[D]-[Bm]-[Em]-[A] RE(BIS\nBARRIO DE [D] [G] [D] VEGUETA,\nBARRIO DONDE [D] [G] [D] NACI,\n[A] TORRE DE LA [D] AUDIENCIA\n[A] DE SAN [D7] [D] AGUSTIN\nLAS MAS [G] ALEGRES [Bm] [D] [A] CAMPANAS\nDE [Em] NUESTRA [D7] [D] [A] CATEDRAL,\nSOL               LA                       R\n[Bm] DONDE LA PLAZA SANTA ANA\nAL [Em] AIRE SE [A] ECHA A [D] VOLAR.\nAL [D] MAR, AL MAR,\n[A] REPICAN, REPICAN AL [D] MAR;\nAL MAR,\n[A] REPICAN, REPICAN AL [D] MAR.\nBARRIO DE [D] [G] [D] VEGUETA,\nBARRIO DE MI [D] [G] [D] NIÑEZ;\n[A] HOY ME TRAES [D] TRISTEZA,\n[A] RECUERDOS DE [D7] [D] AYER.\nLAS [G] MAS [A] ALEGRES [Bm] [D] CAMPANAS\nDE [Em] NUESTRA [D7] [D] [A] CATEDRAL,\nSOL               LA                      R\n[Bm] DONDE LA PLAZA SANTA ANA\nAL [Em] AIRE SE [A] ECHA A [D] VOLAR.\nAS DE VEGUETA\n))  [A]-[D] (bis)\nAL [D] MAR, AL MAR,\n[A] REPICAN, REPICAN AL [D] MAR;\nAL MAR\n[A] REPICAN, REPICAN AL [D] MAR.\nBARRIO DE [D] [G] [D] VEGUETA.\nE-\nE-\n"
  },
  {
    "id": "cancion-con-todos",
    "title": "Canción con todos",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/cancion-con-todos.md",
    "content": "---\ntitle: \"Canción con todos\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am] SALGO A CAMINAR , POR LA CINTURA CÓSMICA [E7] DEL SUR\nPISO [A7] EN LA REGIÓN , MAS VEGETAL DEL VIENTO Y [Dm] DE LA LUZ\nSIENTO AL CAMINAR , TODA LA PIEL DE AMERICA EN [Am] MI PIEL\nY ARDE EN MI SANGRE [F] UN RÍO QUE [B7] LIBERA EN MI [E7] VOZ , SU [Am] CAUDAL\n## Verso 1\nSOL DE ALTO PERÚ , ROSTRO BOLIVIA , ESTAÑO Y SOLEDAD\nUN VERDE BRASIL , BESA MI CHILE COBRE Y MINERAL\nSUBO DESDE EL SUR HACIA LA ENTRAÑA AMERICA Y TOCAR\nPURA RAIZ DE UN [F] GRITO DESTINADO [B7] A CRECER [E7] , Y A [A] ESTALLAR\nTODAS LAS MANOS [F] TODAS, [A] TODAS LAS VOCES [F] TODAS\n[C] TODA LA SANGRE [G] PUEDE SER CANCIÓN [F] EN EL [E7] VIENTO\n[A] CANTA CONMIGO CANTA, [A] [F] HERMANO [F] AMERICANO\n[C] LIBERA TU [G] ESPERANZA, [F] CON UN GRITO EN LA [E7] VOZ\nSOL DE ALTO PERÚ , ROSTRO BOLIVIA , ESTALLO Y SOLEDAD\nUN VERDE BRASIL , BESA MI CHILE COBRE Y MINERAL\nSUBO DESDE EL SUR HACIA LA ENTRAÑA AMERICA Y TOCAR\nPURA RAIZ DE UN GRITO DESTINADO A CRECER , Y A ESTALLAR\nTODAS LAS MANOS TODAS, TODAS LAS VOCES TODAS\nTODA LA SANGRE PUEDE SER CANCIÓN EN EL VIENTO\nCANTA CONMIGO CANTA, HERMANO AMERICANO\n[A] [G] [F]\nLIBERA TU ESPERANZA, CON UN [E7] GRITO EN LA VOZ, EN LA VOOOOOOOOOZ,\nEN LA [G] [A] VOOOOOOOZ... [E7] [F] EN LA [A] VOZ\n"
  },
  {
    "id": "cancion-de-orfeo",
    "title": "Canción de Orfeo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/cancion-de-orfeo.md",
    "content": "---\ntitle: \"Canción de Orfeo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am] Azul, la [E7] mañana es [Am] azul,\nel sol [Dm] si le [G7] llamo [Am] [C] vendrá;\nse [Dm] detendrá en mi [G7] voz\ny hasta la [Am] [C] eternidad\nen su camino [Dm] irá\nhacia otro [E7] [F] azul.\n[Am] Después, yo no sé [E7] si hay [Am] después,\nsi el [A7] sol volverá a [Dm] despertar\n¿Por qué la [E7] canción\nno ha de ser [Am] verdad,\npor [E7] qué\nen Carnaval [Am] ?\nCantará [Am] el [Dm] corazón\nla [Am] razón de [Dm] vivir,\ncantará [F] sin [E7] hablar ni [Am] sentir.\n## Verso 1\nAzul, la mañana es azul,\nseñal de que todo acabó;\nes que te busco yo\naunque no habrá de estar\ny mentirá tu voz\nen el azul\nDespués...\n"
  },
  {
    "id": "candombe-para-jose",
    "title": "Candombe para José",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/candombe-para-jose.md",
    "content": "---\ntitle: \"Candombe para José\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nLai-lai-la..\nEn un pueblo olvidado, no sé; por qué\nni su danza de moreno lo hace mover\nen el pueblo lo llamaban Negro José\namigo Negro José\nCon mucho amor candombea el Negro José\ntiene el color de la noche sobre su piel\ny es muy feliz candombeando dichoso de él\namigo Negro José\nSOLISTA:\nPerdóname si te digo Negro José\nque eres diablo pero amigo, Negro José\nmi futuro va contigo, Negro José\nyo te digo porque sé\namigo Negro José\nLai - lai - la ...\nCon mucho amor las miradas, cuando al bailar\ny el tamboril de sus ojos parece hablar\nLA CALESERA (PASACALLE DE LOS CHISPEROS)\n"
  },
  {
    "id": "cantares",
    "title": "Cantares",
    "artist": "Joan Manuel Serrat",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "machado",
      "clásico"
    ],
    "file": "canciones/cantares.md",
    "content": "---\ntitle: \"Cantares\"\nartist: \"Joan Manuel Serrat\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"machado\", \"clásico\"]\n---\n\n## Intro\n[G] [Em] [C] [D] [G]\n\n[G] Todo pasa y [Em] todo queda\n[C] Pero lo [D] nuestro es pa[G]sar\n[G] Pasar ha[Em]ciendo caminos\n[C] Caminos [D] sobre la [G] mar\n[G] Nunca perse[Em]guí la gloria\n[C] Ni dejar [D] en la me[G]moria\nDe los [C] hombres, [D] mi can[G]ción\n\n[G] Yo amo los [Em] mundos sutiles\nIn[C]grávidos [D] y gen[G]tiles\nComo [C] pompas [D] de ja[G]bón\n\n[G] Me gusta verlos pin[Em]tarse,\nDe [C] sol y [D] grana, vo[G]lar\n[G] Bajo el cielo [Em] azul, temblar\n[C] Súbitamente y [D] quebrarse\n[C] Nunca perse[D]guí la [G] gloria\n\n[G] Caminante, son tus [Em] huellas\nEl [C] camino y [D] nada más.\n[G] Caminante, no hay ca[Em]mino\nSe [C] hace camino al an[D]dar\nAl an[G]dar se hace ca[Em]mino, y al volver\nLa [C] vista atrás se [D] ve la senda\nQue [G] nunca se ha de vol[Em]ver a pisar\n[C] Caminante, no hay ca[D]mino\nSino [C] estelas [D] en la [G] mar\n\n[G] Hace algún tiempo, en [Em] ese lugar\nDonde [C] hoy los [D] bosques\nSe [G] visten de espinos,\n[G] Se oyó la voz de un po[Em]eta gritar:\n[C] ¡Caminante, no hay ca[D]mino,\nSe [C] hace camino al [D] an[G]dar!\n"
  },
  {
    "id": "cantinero-de-cuba",
    "title": "Cantinero de Cuba",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/cantinero-de-cuba.md",
    "content": "---\ntitle: \"Cantinero de Cuba\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nITRODUCCION : [Dm]-[Am]-[E7]-[Am]-[A7]-(bis)\n[Am] Tiene mi Cuba un [A7] son y una [Dm] cantina,\n[G] hecha de caña y ron y agua [C] marina.\nEl [A7] cantinero es un buen [Dm] cubano,\nque una historia de [E7] amor lo volvió [A7] [A#] malo.\nCantinero de [Dm] Cuba, Cuba, Cuba,\n[Am] Cantinero de Cuba, Cuba, [F] Cuba,\nsólo bebe aguardiente [E7] para [Am] olvidar. [A7] [BIS]\n## Verso 1\nCuando va para el puerto siempre se asoma\nesperando el mensaje de una paloma.\nEl mar dice a los vientos más marineros\n¡Por ti hincharon las velas de aquel velero!\nCantinero...\n[Am] Hoy me quiero [Dm] emborrachar, [G7] necesito ser [F] [C] amado,\npara olvidar un [E7] pasado que no se puede [Am] olvidar\nSi yo [A7] pudiera [Dm] cantar, [G7] pero la pena me [F] [C] ahoga,\nla recuerdo a todas [E7] horas, y no la puedo [A7] [A#] olvidar.\nCantinero....\n"
  },
  {
    "id": "carnavalito",
    "title": "Carnavalito",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/carnavalito.md",
    "content": "---\ntitle: \"Carnavalito\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\nMusical\nLlegando [Am] está el carnaval [F] quebradeño mi cholitai [C] [BIS]\nFiesta de la [G7] quebrada, [C] [G7] [C] umahuequeño [E7] para [Am] cantar.\n[C] Enque [G7] charango y [C] bongo, [G7] carnavalito [E7] [C] para [Am] bailar\n[F] Quebradeño, [C] [G7] umahuaqueñito.[BIS]\n[C] Fiesta de [G7] la quebrada, [G7] [C] umahuaqueño [E7] [C] para [Am] cantar\n[C] Enque [G7] charango y [C] bongo, [G7] carnavalito [E7] [C] para [Am] bailar.\nd.c. y fin\n"
  },
  {
    "id": "carolina",
    "title": "Carolina",
    "artist": "M-Clan",
    "key": "G",
    "capo": 0,
    "tempo": 126,
    "tags": [
      "rock",
      "español",
      "2000s"
    ],
    "file": "canciones/carolina.md",
    "content": "---\ntitle: \"Carolina\"\nartist: \"M-Clan\"\nkey: \"G\"\ncapo: 0\ntempo: 126\ntags: [\"rock\", \"español\", \"2000s\"]\n---\n\n## Intro\n[Em] [C] [G] [D] (x3)\n[Bb] [F] [G]\n\n## Verso 1\n[C] La dulce niña Caro[G]lina,\n[D] No tiene edad para hacer el a[Am]mor.\n[C] Su madre la estará bus[G]cando,\n[D] O eso es lo que creo yo.\n[C] No puedo echarla de mi [G] casa,\n[D] Me dice que no tiene dónde dor[Am]mir.\n[C] Después se mete en mi [G] cama,\n[D] Eso es mucho para mí.\n\n## Pre-Coro\n(Ah) [Am] Esa va a [D] ser mi ruina,\n(Ah) [Am] Pequeña Caro[D]lina,\n[C] Vete, [G] por fa[D]vor.\n\n## Coro\n[Em] Carolina, [C] trátame [G] bien, no te [D] rías de mí,\n[Em] No me ar[C]ranques la [G] piel. [D]\n[Em] Carolina, [C] trátame [G] bien,\nO al fi[Bb]nal te ten[F]dré que co[G]mer, ¡eh!\n\n## Verso 2\n[C] No queda en la ciudad es[G]quina\n[D] Tras la que yo me pueda escon[Am]der.\n[C] Siempre aparece Caro[G]lina\n[D] Con algún tipo de interés.\n[C] La reina de las medi[G]cinas\n[D] Que no se venden en farmacia legal, [Am]\n[C] Vinagre para las he[G]ridas,\n[D] Dulce azúcar al final.\n\n## Pre-Coro\n(Ah) [Am] El Diablo es[D]tá en mi vida,\n(Ah) [Am] Pequeña Caro[D]lina,\n[C] Vete, [G] por fa[D]vor.\n\n## Coro\n[Em] Carolina, [C] trátame [G] bien, no te [D] rías de mí,\n[Em] No me ar[C]ranques la [G] piel. [D]\n[Em] Carolina, [C] trátame [G] bien,\nO al fi[Bb]nal te ten[F]dré que co[G]mer, ajam.\n\n## Solo de Guitarra\n¡Santi Campillo a la guitarra!\n[Em] [C] [G] [D] (x2)\n[Bb] [F] [G]\n\n## Puente\n(Ah) [Am] Eh, el Diablo es[D]tá en mi vida,\n(Ah) [Am] Pequeña Caro[D]lina,\n[C] Vete, [G] por fa[D]vor.\n\n## Coro Final\n[Em] Carolina, [C] trátame [G] bien, no te [D] rías de mí,\n[Em] No me ar[C]ranques la [G] piel. [D]\n[Em] Carolina, [C] trátame [G] bien,\nO al fi[Bb]nal te ten[F]dré que co[G]mer.\n[Em] Carolina, [C] trátame [G] bien, no te [D] rías de mí,\n[Em] No me ar[C]ranques la [G] piel. [D]\n[Em] Carolina, [C] trátame [G] bien,\nO al fi[Bb]nal te ten[F]dré que co[G]mer, eh, eh, eh.\nDulce niña Caro[G]lina, eh.\n"
  },
  {
    "id": "cartagenera",
    "title": "Cartagenera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Bm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/cartagenera.md",
    "content": "---\ntitle: \"Cartagenera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Bm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Em]-[Bm]-[F#]-[Bm]-(bis)\n[Bm] PASEANDO MI SOLEDAD [F#] POR LAS PLAYAS DE [Bm] MARBELLA\nYO TE [A] VI [G] CARTAGENERA, [F#] LUCIENDO TU PIEL [Bm] MORENA\nEN TIBIA NOCHE DE [F#] LUNA, CUANDO TE BESA LA [Bm] BRISA\nSE ESCUCHA [G] [A] CARTAGENERA, [F#] EL CASCABEL DE TU [Bm] RISA\nCARTAGENERA [F#] TU BOCA, COMO GUAYABA [Bm] MADURA\nCARTAGENERA [F#] TUS OJOS, EN MI RECUERDO [Bm] PERDURAN\nCARTAGENERA [A] MORENA, DORADA [G] CON LUZ DE [F#] LUNA\n[Em] DORADA CON LUZ DE [Bm] LUNA, CARTAGENERA [Bm] [F#] MORENA\n"
  },
  {
    "id": "caruso",
    "title": "Caruso",
    "artist": "Lucio Dalla",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "balada",
      "clásico",
      "80s"
    ],
    "file": "canciones/caruso.md",
    "content": "---\ntitle: \"Caruso\"\nartist: \"Lucio Dalla\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"balada\", \"clásico\", \"80s\"]\n---\n\n## Verso 1\n[Am7] [Dm7] [G7] [E]-[Am9]\nQui dove il mare luccica,\nE tira forte il vento\nSulla vecchia terrazza\nDavanti al golfo di Surriento\nUn uomo abbraccia una ragazza\nDopo che aveva pianto\nPoi si schiarisce la voce e\nE ricomincia il canto\n\nTe vojo bene assai,\nMa tanto, tanto bene sai\nE una catena ormai\nChe scioglie il sangue dint’e vene sai...\n\nVide le luci in mezzo al mare,\nPensò alle notti là in America\nMa erano solo le lampare\nE la bianca scia di un’elica\nSentì il dolore nella musica,\nE si alzò dal pianoforte\nMa quando vide uscire la luna da una nuvola\nGli sembrò più dolce anche la morte\nGuardò negli occhi la ragazza,\nQuegli occhi verde come il mare\nPoi all’improvviso uscì una lacrima\nE lui credette di affogare\n\nTe vojo bene assai…\n\nPotenza della lirica,\nDove ogni dramma è un falso\nChe con un po’ di trucco e con la mimica\nPuoi diventare un altro\nMa due occhi che ti guardano,\nCosì vicini e veri, ti fan scordare le tue parole,\nConfondono i pensieri\nCosì diventa tutto piccolo,\nAnche le notti là in America\nTi volti e vedi la sua vita,\nDietro la scia di un’elica\nMa sì, è la vita che finisce,\nE non ci penso poi tanto\nAnzi, si sentiva già felice,\nE ricominciò il suo canto.        Lam9 007500\n"
  },
  {
    "id": "cerco-un-centro-di-gravita",
    "title": "Centro di gravità permanente",
    "artist": "Franco Battiato",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "80s"
    ],
    "file": "canciones/cerco-un-centro-di-gravita.md",
    "content": "---\ntitle: \"Centro di gravità permanente\"\nartist: \"Franco Battiato\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"80s\"]\n---\n\n## Verso 1\n[Em]             [Dm]                           (# [Dm])\nUna vecchia bretone\n[A]                                   [F]\nCon un cappello e un ombrello\n[Dm]                          [A]   [F] [A]\nDi carta di riso e canna di bambù,    uh\n\n[Em]               [Dm]\nCapitani coraggiosi\n[A]                      [F]         [A]         -[F] [A]\nFurbi contrabbandieri macedoni.\n[Em]            [Dm]     [A]                  [F]\nGesuiti euclidei, vestiti come dei bonzi\n[Dm]                      [A]\nPer entrare a corte degli imperatori\n[F]                        [A]\nDella dinastia dei Ming\n\n[D]                       [Bm]                 [G]\nCerco un centro di gravità permanente\n[A]\nChe non mi faccia mai cambiare\n[D]           [Bm]           [G]   [A]\nIdea sulle cose sulla gente, avrei bisogno di\n[D]                       [Bm]                 [G]\nCerco un centro di gravità permanente\n[A]\nChe non mi faccia mai cambiare\n[D]           [Bm]           [G]                       [E]-[F]-[A]\nIdea sulle cose sulla gente, over and over again…\n\n[Em]             [Dm]           [A]                    [F]\nPer le strade di Pechino erano giorni di maggio\n[Dm]                           [A]   -[F]-[A]\nTra noi si scherzava a raccogliere ortiche, ah\n[Em]                  [Dm]               [A]                [F]\nNon sopporto i cori russi, la musica finto rock\n[Dm]                                     [A]\nLa new wave italiana, il free jazz punk inglese\n[F]                        [A]\nNeanche la nera africana\n"
  },
  {
    "id": "chacho",
    "title": "Chacho",
    "artist": "Los Berrones",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "asturiano",
      "rock",
      "popular"
    ],
    "file": "canciones/chacho.md",
    "content": "---\ntitle: \"Chacho\"\nartist: \"Los Berrones\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"asturiano\", \"rock\", \"popular\"]\n---\n\n## Verso 1\n[C] [Em] [F] [G]\nDicen que tienes muches perres\nY nun gastes un chapu sabrá Dios\nEn onde tendrás el furacu.\nCuantos, cuantos restolaron\npor tos les otravies debaxo\nlas teyes y hasta per les matos\n\nSiempre que te vi andaves solu per camín\nCon les madreñes desferraes\nUn paraguón y un callau\nSiempre que te vi andaves solu per camín\nCon les madreñes desferraes un paraguón\nChacho, onde tas Chacho\nFuisti pa´l otro mundu sin haberlo probao\n\nMucho te gustaben les mozes\ny nun hubo ninguna que mirare pa ti\nNunca perdiste un cabudallu\ny dives a tos los entierros\ny mises que hubiera en el añu\n\nSiempre con la misma chaqueta\nlos mismos bombachos,\nles mismes chiruques que enseñen la dea.\n\n[C] [G] [Am]/ [Em] / [F] [G] (2) [F] [G] (2) [C]\nNun yes tu, nun yes,       \nNun yes tu que vas a ser\nPresumisti ser buen mozo\nE agora yes una mulher (BIS)\nE agora yes (4) una mulher\n\n[Am] [G] [Am]\nToi fechu caldo, toi que nun me armo (2)\ny hoy ye llunes pela mañana y toi currando\n\nControlando el encargáu\nPa tar un ratiquín sentáu (2)\n"
  },
  {
    "id": "che-sara",
    "title": "Che sarà",
    "artist": "Ricchi e Poveri",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "70s"
    ],
    "file": "canciones/che-sara.md",
    "content": "---\ntitle: \"Che sarà\"\nartist: \"Ricchi e Poveri\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[C] [G] [C7]/ [F] [G] [C]\nPaese mio che stai sulla collina,\nDisteso come un vecchio addormentato\n\n[F] [G] /[Em] [Am]/ [Dm] [G] [C]\nLa noia, l’abbandono e niente\nSon la sua malattia\nPaese mio, ti lascio, io vado via\n\n[C]_/ [F] [G] [C]/ [F] [G]/ [Em] [Am] / [Dm] [G] [C]\nChe sarà, che sarà, che sarà\nChe sarà della mia vita, chi lo sa\nSo far tutto forse niente,\nDa domani si vedrà\nChe sarà, sarà quel che sarà\n\n[C] [G] [C7] [F] [G] [C]\nAmore mio, ti bacio sulla bocca\nChe fu la fonte del mio primo amore\n\n[F] [G]/ [Em] [Am] / [Dm] [G] [C]\nIo ti do l’appuntamento\nCome, quando, io non lo so\nMa so soltanto che ritornero’\n\n[C]_/ [F] [G] [C]/ [F] [G]/ [Em] [Am] / [Dm] [G] [C]\nChe sarà, che sarà, che sarà\nChe sarà della mia vita, chi lo sa\nCome porto una chitarra\nE se la notte piangerò,\nUna nenia di paese suonero’\n\n[C] [G] [C7]/ [F] [G] [C]\nGli amici miei, son’ quasi tutti via,\nE gli altri partiranno dopo me,\n\n[F] [G] /[Em] [Am]/ [Dm] [G] [C]\nPeccato perché stavo bene\nIn loro compagnia\nMa tutto passa, tutto se ne va\n"
  },
  {
    "id": "chiquilla",
    "title": "Chiquilla",
    "artist": "Seguridad Social",
    "key": "F",
    "capo": 0,
    "tempo": 140,
    "tags": [
      "rock",
      "rumba",
      "español",
      "90s"
    ],
    "file": "canciones/chiquilla.md",
    "content": "---\ntitle: \"Chiquilla\"\nartist: \"Seguridad Social\"\nkey: \"F\"\ncapo: 0\ntempo: 140\ntags: [\"rock\", \"rumba\", \"español\", \"90s\"]\n---\n\n## Intro\n[F] [F#] [G#] [F#] [F]\n\n## Verso 1\n[F] Por la mañana yo me levanto,\n[F#] Y voy corriendo desde mi cama,\n[G#] Para poder ver a esa chi[F#]quilla por mi ven[F]tana.\n\n[F] Es que yo llevo todo el día sufriendo,\n[F#] Y es que la quiero con todo el alma,\n[G#] Y la persigo en mi pensa[F#]miento de madru[F]gada.\n\n[F] Tengo una cosa que me arde dentro,\n[F#] Que no me deja pensar en nada,\n[G#] Ay, que no sea de esa chi[F#]quilla y de su mi[F]rada.\n\n## Coro\n[Bb] Y yo la [F] miro,\nY [F#] ella no me dice [F] nada,\nPero sus [F#] dos ojos negros se me [F] clavan como espadas,\nPero sus [F#] dos ojos negros se me [F] clavan como espadas.\n¡Ay, chi[F]quilla!\n\n## Verso 2\n[F#] Ese silencio que me desvive,\n[G#] Me dice cosas que son tan claras,\nQue [F#] yo no puedo, no puedo, no puedo de[F]jar de mirarla.\n\n[F] Y yo le tengo que decir pronto,\n[F#] Que estoy loquito de amor por ella,\n[G#] Y que sus ojos llevan el [F#] fuego de alguna es[F]trella.\n\n## Coro\n[Bb] Y yo la [F] miro,\nY [F#] ella no me dice [F] nada,\nPero sus [F#] dos ojos negros se me [F] clavan como espadas,\nPero sus [F#] dos ojos negros se me [F] clavan como espadas.\n¡Ay, chi[F]quilla!\n\n[Bb] Y yo la [F] quiero, como el Sol a la mañana,\n[F#] Como los rayos de luz a mi ven[F]tana...\n[F#] Yo la quiero como los rayos de luz a mi ven[F]tana.\n"
  },
  {
    "id": "chora-no-meu-colo",
    "title": "Chora no meu colo",
    "artist": "Ágata",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "portugués",
      "pop",
      "balada"
    ],
    "file": "canciones/chora-no-meu-colo.md",
    "content": "---\ntitle: \"Chora no meu colo\"\nartist: \"Ágata\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"portugués\", \"pop\", \"balada\"]\n---\n\n## Verso 1\n[Am] [Dm] [E7] [Am]…\nSe quer chorar,\nChora no meu colo que ele compreende,\nDesabafar,\nChora no meu colo como eu faço sempre\nPorque, afinal,\nNão é fraqueza se isso acontecer\nFique à vontade,\nEu não vou dizer\nAos teus amigos que tu és carente\n\nSe quer gritar,\nGrita no meu colo que eu guardo segredo\nVou te afagar,\nComo tu me afagas quando eu tenho medo\nPorque afinal\nSó por ser homem e eu ser mulher\nRigorosamente nada quer dizer\nNão tenhas vergonha de chorar mais cedo\n\nQuero ser, ser o teu colo\nTeu abraço amigo\nE viver tudo contigo, contigo\nSabes bem quando eu preciso\nNem sequer imploro\nÉ no teu colo que eu choro. Ai, choro\nEntão vem, retire as mágoas pela porta afora\nQue um homem também chora. Ai, chora\n\nSe quer chorar, chora no meu colo\nMesmo que te doa\nE podes mais, chore como eu choro,\nQuando me magoas\nPois afinal, dói,\nmas eu não guardo mágoas para mim\nPorque não repartes tua dor enfim\nSou o teu amor e não qualquer pessoa\n\nSe quer gritar, grita no meu colo\nQue ele não diz nada\nVai te escutar\nComo tu me escutas quando amargurado\nPorque afinal\nA natureza nos fez tão iguais\nÀs vezes uma lágrima quer dizer mais\nDo que uma vida cheia de palavras\n"
  },
  {
    "id": "cielito-lindo",
    "title": "Cielito lindo",
    "artist": "Quirino Mendoza",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "mariachi",
      "ranchera",
      "mexicano",
      "tuna",
      "español"
    ],
    "file": "canciones/cielito-lindo.md",
    "content": "---\ntitle: \"Cielito lindo\"\nartist: \"Quirino Mendoza\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"mariachi\", \"ranchera\", \"mexicano\", \"tuna\", \"español\"]\n---\n\n## Intro\n[D] [E] [A]\n\nAy, ay, [D] ay, ay, canta y no [A] llores\nPorque cantando se alegran, cielito [E] lindo, los cora[A]zones\nAy, ay, [D] ay, ay, canta y no [A] llores\nPorque cantando se alegran, cielito [E] lindo, los cora[A]zones\n\n[A] Con ese lunar que tienes, cielito lindo, junto a la [E] boca\nNo se lo des a nadie cielito lindo que a mí me [A] toca\n[A] De la Sierra Morena, cielito lindo, vienen ba[E]jando\nUn par de ojitos negros cielito lindo de contra[A]bando\n[A] De tu casa a la mía, cielito lindo, no hay más que un [E] paso\nAhora que estamos solos, cielito lindo, dame un a[A]brazo\n"
  },
  {
    "id": "clandestino",
    "title": "Clandestino",
    "artist": "Manu Chao",
    "key": "F#m",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "reggae",
      "canción protesta",
      "clásico"
    ],
    "file": "canciones/clandestino.md",
    "content": "---\ntitle: \"Clandestino\"\nartist: \"Manu Chao\"\nkey: \"F#m\"\ncapo: 0\ntempo: 100\ntags: [\"reggae\", \"canción protesta\", \"clásico\"]\n---\n\n## Intro\n[F#m] [Bm] [C#7]\n\n[Am] Solo, voy con mi pena, sola, va mi con[Dm]dena\nCorrer es mi des[E7]tino, para burlar la [Am] ley\nPerdido en el corazón, de la grande Babi[Dm]lón\nMe dicen: El Clandes[E7]tino por no llevar pa[Am]pel\n\n[Am] Pa' una ciudad del norte, yo me fui a traba[Dm]jar\nMi vida la de[E7]jé entre Ceuta y Gibral[Am]tar\nSoy una raya en el mar, fantasma en la ciu[Dm]dad\nMi vida va prohi[E7]bida, dice la autori[Am]dad\n\n[Am] Solo, voy con mi pena, sola, va mi con[Dm]dena\nCorrer es mi des[E7]tino, por no llevar pa[Am]pel\nPerdido en el corazón de la grande Babi[Dm]lón\nMe dicen el Clandes[E7]tino, yo soy el quiebra [Am] ley\n\n[E7] Mano Negra, clandestina\n[Am] Peruano, clandestino\n[E7] Africano, clandestino\n[Am] Marihuana, ilegal\n\n[Am] Solo, voy con mi pena, sola, va mi con[Dm]dena\nCorrer es mi des[E7]tino, para burlar la [Am] ley\nPerdido en el corazón, de la grande Babi[Dm]lón\nMe dicen: El Clandes[E7]tino por no llevar pa[Am]pel\n\n[E7] Argelino, clandestino\n[Am] Nigeriano, clandestino\n[E7] Boliviano, clandestino\n[Am] Mano Negra, ilegal\n\n¿Qué voy a hacer? Je ne sais pas… (4)\n\n(4 de la mañana)\nA la bim, a la bam, a la bim bom bam (2)\nObladí, obladá, obladidada\nA la bim, a la bam, a la bim bom bam\n(Radio Reloj) (Cinco de la mañana)\n(No todo lo que es oro, brilla)\n(Remedio chino e infalible)\n"
  },
  {
    "id": "clavelitos",
    "title": "Clavelitos",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/clavelitos.md",
    "content": "---\ntitle: \"Clavelitos\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nCL\n[E]-[Am]-[Dm]-[E]-[Am] (bis)\n[Am] MOCITA [E] DAME EL [Am] CLAVEL,\nDAME EL CLAVEL DE TU [E] BOCA,\nQUE PA'ESO NO HAY QUE TENER\nMUCHA VERGUENZA NI [Am] POCA\n[G] YO TE DARE UN [C] CASCABEL,\nTE LO [G] PROMETO, [C] MOCITA,\n[E] SI TU ME DAS ESA [Am] MIEL\nQUE LLEVAS [Dm] EN [E] LA [A] BOQUITA.\nCLAVELITOS, [A] CLAVELITOS,\nCLAVELITOS DE MI [E] CORAZON;\nYO TE TRAIGO [E] CLAVELITOS\n[A] COLORADOS IGUAL QUE\nFRESON.\nSI ALGUN DIA, CLAVELITOS,\nNO [A7] LOGRARA PODERTE [D] TRAER,\nL\nNO TE CREAS QUE YA NO\nQUIERO,\nES QUE [E] NO TE LOS PUDE [A] COGER.\n[E]-[Am]-[Dm]-[E7]-[Am] (bis)\n[Am]     [E]                   [Am]\nAVELITOS\nLA TARDE QUE A MEDIA LUZ\nVI TU BOQUITA DE [E] GUINDA\nYO NO HE VISTO EN SANTA CRUZ\nUNA BOQUITA MAS [Am] LINDA.\n[G] Y LUEGO AL VER EL [C] CLAVEL\nQUE LLEVABAS [G] EN EL [C] PELO\n[E] MIRANDOLO YO CREI [Am] VER\nUN [Dm] PEDACITO [E] DE [A] CIELO.\nCLAVELITOS...\nSI ALGUN DIA...\nUN\nA\nTE\n"
  },
  {
    "id": "clodomiro-el-najo",
    "title": "Clodomiro el ñajo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/clodomiro-el-najo.md",
    "content": "---\ntitle: \"Clodomiro el ñajo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nCLOD\n[D]-[A]-[E]-[A]\n[A]\n[E] EN EL BARRIO LARREYNAGA, AL FINAL DE AQUEL AT\n[A] VIVE CLODOMIRO ARTIAGA A QUIEN LE DICEN EL ÑAJ\n[D] CLODOMIRO ES ENTERADO COMO BIEN LO SABES V\n[A]\n[A] DEL CELADOR MALPAGADO DE LA FARMACIA DE CL\nURROZ\n[A] CLODOMIRO CLODOMIRO ¿PARA DONDE VAS\nSERIO?\n[E]\n[A7] VOY A VER UN PARTIDITO ALLA POR EL CEMENTERIO\n[A] Y EN ASUNTO DE MUJERES ¿COMO TE TRATA LA VIDA?\n[A] ME DEFIENDO ME DEFIENDO COMO GATO PANZA\nARRIBA\n[E] EN LA FARMACIA SURTIDA DEL MENTADO CLETO URR\nTIENE CLODOMIRO EL ES EL [A] CACHIMBER-BOY\nEL BOTICARIO SIN [A7] DIENTES A LA CALLE LO MANDO\n[A]\n[A] OIGAN AMIGOS PRESENTES LO QUE AL ÑAJO LE PAS\n\"A ver clodomiro andate a la ferretería y me com\nuna libra de clavos y un formón\"\n\"Una libra de clavos y un formón\"\n\"No, no tenés que apuntarlo porque sino se te olvida\n\"No, no se me olvida patronato, yo tengo un truc\npongo musiquita, oiga usted:\"\n[E]                    [A]\n[A] Una libra de clavos y un formón.Una libra de clavos\nformón\n[A] CLODOMIRO CLODOMIRO ¿PARA DONDE VAS\nSERIO?\nMI                                          L\nVOY A VER UN PARTIDITO ALLA POR EL CEMEN..\nUNA LIBRA DE [E] CLAVOS Y UN [A] FORMON\nCLODOMIRO EL ÑAJO   (CONTINUACION)\nOMIRO EL ÑAJO\n[D]\n[A] Y EN ASUNTO DE MUJERES ¿COMO TE TRATA LA VIDA?\nAJO\n[E] ME DEFIENDO ME DEFIENDO COMO [A] GATO PANZA ARRI..\nO                             MI                               LA\nLA7 UNA LIBRA DE CLAVOS Y UN FORMON\nOS                                                                                      MI\nMI CLODOMIRO COMO SIEMPRE EN LA CALLE SE TOPO\nETO LA\nCON SU CUATE PICUE-LIENDRE QUE ES UN GRAN\nVACILADOR\n[D]                                           [A7]\nTAN [D] CLODOMIRO POR VERGUENZA LA ESTRATEGIA\nTRANSFORMO\n[A]                                                [A]                      [E]\n[A] Y EN VEZ DE LA CANCIONCITA SOLO LA MUSICA SILBO\n[D]\n[D]\nMI [A] CLODOMIRO CLODOMIRO ¿PARA DONDE VAS TAN\nSERIO?\nVOY A VER UN PARTIDITO [E] ALLA POR EL [A] CEMENTERIO\n(Silbido)\n[D]\nOZY [A] EN ASUNTO DE MUJERES ¿COMO TE TRATA LA VIDA?\n[E]\nREME [A] DEFIENDO ME DEFIENDO COMO GATO PANZA\nARRIBA (Silbido)\n[E]\nOCUANDO A LA FERRETERIA EL ÑAJO LLEGO POR [E] FIN\npras LA\nLE PREGUNTO EL DEPENDIENTE ¿EN QUE TE PUEDO\nSERVIR?\n\"                                          LA7\no, le RE\nCLODOMIRO MUY CONTENTO DE SU TRUCO MUSICAL\n[E] LE SILBO LA CANCIONCITA [A] CON TODA [A] [E] SEGURIDAD\ny un\nEsto es lo que vengo a comprar (Silbido)\n\"Bueno, bueno ¿Qué significa ese silbido?, rapido que\nRE estoy muy ocupado.\"\n¿Yo que culpa tengo si no entendés?\nTAN Te lo voy a decir despacito, pues. (Silbido)\n\"Un momento o me decis lo que querés o te saco a\nApuñetazo limpio de la ferretería\"\n\"Ya me llevó el diablo, fijate que yo me acuerdo bien de\nla musiquita pero se me olvidó la letra\"\nCLODOMIRO, CLODOMIRO...\n"
  },
  {
    "id": "colgando-en-tus-manos",
    "title": "Colgando en tus manos",
    "artist": "Carlos Baute & Marta Sánchez",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop latino",
      "dueto",
      "éxito"
    ],
    "file": "canciones/colgando-en-tus-manos.md",
    "content": "---\ntitle: \"Colgando en tus manos\"\nartist: \"Carlos Baute & Marta Sánchez\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop latino\", \"dueto\", \"éxito\"]\n---\n\n## Intro\n[G] [D] [Em] / [C] [D] [G]\n\n## Verso 1\nQui[G]zá no fue coinci[D]dencia encon[Em]trarme contigo\nTal [C] vez esto lo [D] hizo el des[G]tino\nQuiero dor[G]mirme de [D] nuevo en tu [Em] pecho\nY des[C]pués me des[D]pierten tus [G] besos\nTu sexto sen[G]tido [D] sueña con[Em]migo\nSé que [C] pronto esta[D]remos u[G]nidos\nEsa son[G]risa tra[D]viesa que [Em] vive conmigo\nSé que [C] pronto esta[D]ré en tu ca[Em]mino\n\n## Pre-coro\n[Em] Sabes que estoy [D] colgando en tus [C] manos\n[G] Así [D] que [Em] no me dejes ca[D]er [C] [G] [D]\nSabes que estoy colgando en tus manos\n\n## Coro\nTe en[G]vío po[D]emas de mi [Am]puño y letra\nTe en[C]vío can[D]ciones de [G]4.40\nTe en[G]vío las [D]fotos ce[Am]nando en Marbella\nY [C]cuando es[D]tuvimos por [G]Venezuela\nY a[G]sí me re[D]cuerdes y [Am]tengas presente\nQue mi cora[C]zón está col[D]gando en tus [G]manos\nCuidado, cuidado,\nQue mi cora[C]zón está col[D]gando en tus [G]manos\n\n## Verso 2\nNo perde[G]ré la espe[D]ranza de ha[Em]blar contigo\nNo me [C] importa qué [D] dice el des[G]tino\nQuiero te[G]ner tu fra[D]gancia con[Em]migo\nY be[C]berme de [D] ti lo prohi[Em]bido\n\n## Pre-coro\n[Em] Sabes que estoy [D] colgando en tus [C] manos\n[G] Así [D] que [Em] no me dejes ca[D]er [C] [G] [D]\nSabes que estoy colgando en tus manos\n\n## Coro\nTe en[G]vío po[D]emas de mi [Am]puño y letra\nTe en[C]vío can[D]ciones de [G]4.40\nTe en[G]vío las [D]fotos ce[Am]nando en Marbella\nY [C]cuando es[D]tuvimos por [G]Venezuela\nY a[G]sí me re[D]cuerdes y [Am]tengas presente\nQue mi cora[C]zón está col[D]gando en tus [G]manos\nCuidado, cuidado,\nQue mi cora[C]zón está col[D]gando en tus [G]manos\n"
  },
  {
    "id": "colombiana",
    "title": "Colombiana",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/colombiana.md",
    "content": "---\ntitle: \"Colombiana\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[F]-[Fm]-[C]-DO2-[Dm]-[G7]-[C]  (bis)\nAGACHATE EL SOMBRERITO [G7] Y POR DEBAJO [C] MIRAME\nAGACHATE EL SOMBRERITO [G7] Y POR DEBAJO [C] MIRAME\n[C] Y CON ESA MIRADITA [F] DE LO QUE QUIERAS [C] [Fm] HABLAME\nY CON ESA [Dm] MIRADITA DE TU AMOR [C] [G7] EMBORRACHAME\nQUE ME VOY A [Fm] [F] MORIR\n## Verso 1\nDO-DO2\nQUE ME MUERO DE AMOR\nQUE ME MUERO DE [Dm] AMOR,\nPOR LAS COLOMBIANAS [C] (BIS)\n[F]-[Fm]-[C]-DO2-[Dm]-[G7] (bis)\nTENGO QUE SUBIR [G] SUBIR LAS AGUAS DEL [C] MADALENA\nTENGO QUE SUBIR [G7] SUBIR LAS AGUAS DEL [C] MADALENA\n[C7] Y LLEGAR A BOGOTA [F] Y A [Fm] BESAR A MI [C] MORENA\n[C] Y LLEGAR A BOGOTA [Dm] Y A BESAR [G7] A MI [C] MORENA\nQUE ME VOY A MORIR...(BIS)\n[F]-[Fm]-[C]-DO2-[Dm]-[G7]-DO(BIS)\n"
  },
  {
    "id": "color-esperanza",
    "title": "Color esperanza",
    "artist": "Diego Torres",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop latino",
      "himno",
      "esperanza"
    ],
    "file": "canciones/color-esperanza.md",
    "content": "---\ntitle: \"Color esperanza\"\nartist: \"Diego Torres\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"pop latino\", \"himno\", \"esperanza\"]\n---\n\n## Intro\n[E] Saber que se [G#m7] puede, querer que se [C#m] pueda\n[A] Quitarse los miedos, [B7] sacarlos afuera\n[E] Pintarse la [G#m7] cara, color espe[C#m7]ranza, tentar al fu[A]turo, con el cora[B7]zón\n\n[E] Sé qué hay en tus [G#m7] ojos con solo mirar, [C#m7] que estás cansado de an[Bm]dar y de an[E7]dar\nY cami[Amaj7]nar, [E] girando [F#m] siempre en un lu[B7]gar.\n\n[E] Sé que las ven[G#m7]tanas se pueden abrir, [C#m7] cambiar el [Bm] aire de[E7]pende de [Amaj7] ti\nTe ayuda[E]rá, [F#m] vale la pena una [B7] vez más\n\n[E] Saber que se [G#m7] puede, querer que se [C#m7] pueda\n[A] Quitarse los miedos, [B7] sacarlos afuera\n[E] Pintarse la [G#m7] cara, color espe[C#m7]ranza, tentar al fu[A]turo, con el cora[B7]zón\n\n[E] Es mejor per[G#m7]derse que nunca embarcar, [C#m7] mejor tentarse a de[Bm]jar de inten[E7]tar\nAunque ya [Amaj7] ves, [E] que no es tan [F#m] fácil empe[B7]zar\n\n[E] Sé que lo impo[G#m7]sible se puede lograr, [C#m7] que la tristeza al[Bm]gún día se i[E7]rá\nY así se[Amaj7]rá, [E] la vida [F#m] cambia y cambia[B7]rá\n\n[A] Sentirás, [E] que el alma vuela, [F#m] por cantar una [B7] vez más\n\n[E] Saber que se [G#m7] puede, querer que se [C#m7] pueda\n[A] Quitarse los miedos, [B7] sacarlos afuera\n[E] Pintarse la [G#m7] cara, color espe[C#m7]ranza, tentar al fu[A]turo, con el cora[B7]zón\n\n[F#m] Vale más, po[B7]der brillar, [D7] [A] que solo buscar [E] ver el sol\n\n[G] Pintarse la [B7] cara, color espe[Em]ranza, [C] tentar al fu[D]turo, con el cora[G]zón\nPintarse la [B7] cara, color espe[Em]ranza, [C] tentar al fu[A7]turo, con el cora[D]zón [D7]\n\n[G] Saber que se [B7] puede, querer que se [Em] pueda\n[C] Quitarse los miedos, [D] sacarlos afuera\n[G] Pintarse la [B7] cara, color espe[Em]ranza, tentar al fu[C]turo, con el cora[D]zón [D7]\n\n[G] Saber [B7] que se pueee[Em]deeee, [C] querer [A7] que se pue[D]da\n[C] Saber que se pueeeee[E7]deeee, querer que se pueeee[Am]da\n\n[G] Pintarse la [B7] cara, color espe[Em]ranza, tentar al fu[C]turo, con el cora[D]zón [D7]\n"
  },
  {
    "id": "come-prima",
    "title": "Come prima",
    "artist": "Tony Dallara",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "balada",
      "clásico"
    ],
    "file": "canciones/come-prima.md",
    "content": "---\ntitle: \"Come prima\"\nartist: \"Tony Dallara\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"balada\", \"clásico\"]\n---\n\n## Verso 1\n[A]/ [F#m] [Bm] /[E7] [A] /[Em] [A7] [D]/ [Bm] [B7] -[E7]\nCome prima, più di prima t’amerò\nPer la vita, la mia vita ti darò\nSembra un sogno rivederti, accarezzarti\nLe tue mani tra le mani stringere ancor\n\n[A] [F#m] [Bm]/[E7] [A]/[Bm] [E] [F#m] [E7]\nIl mio mondo, tutto il mondo sei per me\nA nessuno voglio bene come a te\nOgni giorno, ogni istante,\nDolcemente, ti dirò\n\n[A] [F#m] [E] [A]\nCome prima…più di prima… t’ameròoo\n"
  },
  {
    "id": "comme-d-habitude-claude-francois",
    "title": "Comme d'habitude",
    "artist": "Claude François",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "balada",
      "clásico",
      "60s"
    ],
    "file": "canciones/comme-d-habitude-claude-francois.md",
    "content": "---\ntitle: \"Comme d'habitude\"\nartist: \"Claude François\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"balada\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[G] [Bm] [Em] [E7]/ [Am] [Am7] [C] [G] / [G] [G7] [C] [Cm]/ [G] [D] [C] [G]\nJe me lève et je te bouscule, tu te réveilles pas, comme d'habitude\nSur toi, je remonte le drap, j’ai peur que tu aies froid comme d'habitude\nMa main caresse tes cheveux, presque malgré moi, comme d'habitude\nMais toi, tu me tournes le dos, comme d'habitude\n\n[G] [Bm] [Em] [E7]/ [Am] [Am7] [C] [G] / [G] [G7] [C] [Cm]/ [G] [D] [C] [G]\nEt puis je m'habille très vite, je sors de la chambre, comme d'habitude\nTout seul je bois mon café, je suis en retard, comme d'habitude\nSans bruit je quitte la maison, tout est gris dehors, comme d'habitude,\nJ'ai froid, je relève mon col, comme d'habitude\n\n[G] [G7] [C] [Am]/ [C] [D] [B7] [Em]/ [C] [D] [C] [G]\nComme d'habitude, toute la journée, je vais jouer à faire semblant\nComme d'habitude, je vais sourire, comme d'habitude je vais même rire,\nComme d'habitude, enfin je vais vivre, comme d'habitude\n\n[G] [Bm] [Em] [E7]/ [Am] [Am7] [C] [G] / [G] [G7] [C] [Cm]/ [G] [D] [C] [G]\nEt puis le jour s'en ira, moi je reviendrai, comme d'habitude\nToi tu seras sortie et pas encore rentrée, comme d'habitude\nTout seul j'irai me coucher dans ce grand lit froid, comme d'habitude\nMes larmes je les cacherai,comme d'habitude\n\n[G] [G7] [C] [Am]/ [C] [D] [B7] [Em]/ [C] [D] [C] [G]\nMais comme d'habitude, même la nuit, je vais jouer à faire semblant,\nComme d'habitude, tu rentreras, oui, comme d'habitude, je t'attendrai,\nComme d'habitude, tu me souriras, oui, comme d'habitude\n"
  },
  {
    "id": "comme-d-habitude",
    "title": "Comme d’habitude / My Way",
    "artist": "Claude François / Sinatra",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "clásico",
      "balada",
      "internacional"
    ],
    "file": "canciones/comme-d-habitude.md",
    "content": "---\ntitle: \"Comme d’habitude / My Way\"\nartist: \"Claude François / Sinatra\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"clásico\", \"balada\", \"internacional\"]\n---\n\n## Verso 1\n(François/ Sinatra/ Siempre así)\n\n[G] Je me lève et je te [Bm] bouscule, tu te [Em] réveilles pas, comme [E7] d'habitude\nSur [Am] toi, je remonte le [Am7] drap, j'ai peur que [C] tu aies froid, comme d'habi[G]tude\nMa [G] main caresse tes che[G7]veux, presque mal[C]gré moi, comme d'habi[Cm]tude\nMais [G] toi, tu me tournes le [D] dos, comme d'habi[C]tu[G]de\n\n[G] And now the end is [Bm] near, and so I [Em] face the final [E7] curtain\nMy [Am] friend, I'll say it [Am7] clear, I'll state my [C] case, of which I'm [G] certain\nI've [G] lived a life that's [G7] full I've travelled [C] each and every [Cm] highway\nAnd [G] more, much more than [D] this, I did it [C] my [G] way\n\n[G] Yes, there were times, [G7] I'm sure you knew\nWhen I bit [C] off, more than I [Am] could chew\nBut [C] through it all, [D] when there was doubt\nI ate it [B7] up and spit it [Em] out\nI faced it [C] all and I stood [D] tall, and did it [C] my [G] way\n\n[G] Tal vez lloré, [G7] tal vez reí,\ntal vez ga[C]né o tal vez per[Am]dí,\nY [C] ahora sé [D] que fui feliz,\nQue si llo[B7]ré, también a[Em]mé\ny todo [C] fue, puedo de[D]cir, a mi ma[C]ne[G]ra.\n\n[G] Quizá yo despre[Bm]cié aquello que [Em] no comprendí[E7]a.\n[Am] Quizá también du[Am7]dé cuando me[C]jor me divertí[G]a.\n[G] Y hoy sé que [G7] firme fui\nY que afron[C]té ser como [Cm] era...\nY a[G]sí yo me sen[D]tí a mi ma[C]ne[G]ra.\n\n[G] Porque sabrán, [G7] que un hombre así\nconoce[C]rán, por su vi[Am]vir\nno [C] hay porque ha[D]blar ni que decir,\nni hay que llo[B7]rar, que hay que fin[Em]gir\npuedo lle[C]gar hasta el fi[D]nal, a mi ma[C]ne[G]ra.\n"
  },
  {
    "id": "como-camaron",
    "title": "Como Camarón",
    "artist": "Estopa",
    "key": "Am",
    "capo": 0,
    "tempo": 136,
    "tags": [
      "rumba",
      "rock",
      "español",
      "90s"
    ],
    "file": "canciones/como-camaron.md",
    "content": "---\ntitle: \"Como Camarón\"\nartist: \"Estopa\"\nkey: \"Am\"\ncapo: 0\ntempo: 136\ntags: [\"rumba\", \"rock\", \"español\", \"90s\"]\n---\n\n## Intro\n[Am] [G] [Em] [F] [E]\n[Am] [G] [Em] [F] [E]\n\n## Verso 1\n[Am] Superior a mí...\nEs la fuerza que me lleva en el pulso que mantengo\n[G] Con la oscuridad que tiñen de oscuro tus ojos negros.\n[Em] Y que me cuentas del tiempo que pasa en tu pestañeo\n[F] Y que me trae por esta calle de amargura y de lamento. [E]\n\n## Coro\n[F] Que yo sé que la sonrisa que se dibuja en mi [G] cara\nTiene que ver con la brisa que [Em]abanica tu mi[Am]rada.\n[F] Tan despacio y tan deprisa, tan normal y tan extraña, [G]\n[Em] Yo me parto la [F]camisa como [G]Camarón.\n[Am] Tú me rompes las entrañas, me trepas como una [Em] araña,\nBebes del [F] sudor que empaña el cristal de mi habita[G]ción.\n[Am] Y después por la mañana despierto y no tengo [Em] alas,\nLlevo diez [F] horas durmiendo y mi almohada está empa[G]pada.\n[F] Todavía ha sido un sueño muy real y muy profundo,\n[Em] Tus ojos no tienen dueño porque no son de este mundo...\n\n## Verso 2\n[Am] Que no te quiero mirar, pero es que cierro los ojos\nY hasta te veo por dentro, te veo en un lado y en [G] otro,\nEn cada foto, en cada espejo y en las paradas del [Em] metro,\nY en los ojos de la gente, hasta en las sopas más calientes, [F]\nLoco yo me estoy vol[E]viendo.\n\n## Coro\n[F] Que yo sé que la sonrisa que se dibuja en mi [G] cara\nTiene que ver con la brisa que [Em]abanica tu mi[Am]rada.\n[F] Tan despacio y tan deprisa, tan normal y tan extraña, [G]\n[Em] Yo me parto la [F]camisa como [G]Camarón.\n[Am] Tú me rompes las entrañas, me trepas como una [Em] araña,\nBebes del [F] sudor que empaña el cristal de mi habita[G]ción.\n[Am] Y después por la mañana despierto y no tengo [Em] alas,\nLlevo diez [F] horas durmiendo y mi almohada está empa[G]pada.\n[F] Todavía ha sido un sueño muy real y muy profundo,\n[Em] Tus ojos no tienen dueño porque no son de este mundo...\n\n## Puente\n[Am] Y a veces me confundo y pico a tu vecina,\n[G] Esa del segundo que vende cosas finas,\n[Em] Y a veces te espero en el bar de la esquina\nCon la mirada fija en tu portería. [F]\nY a veces me como de un bocao' el [G] mundo,\nY a veces te siento y a veces te [Em] tumbo,\nA veces te leo un beso en los [F] labios,\nY como yo no me [G]atrevo, me corto y me [E]abro.\n\n## Coro Final\n[F] Que yo sé que la sonrisa que se dibuja en mi [G] cara\nTiene que ver con la brisa que [Em]abanica tu mi[Am]rada.\n[F] Tan despacio y tan deprisa, tan normal y tan extraña, [G]\n[Em] Yo me parto la [F]camisa como [G]Camarón.\n[Am] Tú me rompes las entrañas, me trepas como una [Em] araña,\nBebes del [F] sudor que empaña el cristal de mi habita[G]ción.\n[Am] Y después por la mañana despierto y no tengo [Em] alas,\nLlevo diez [F] horas durmiendo y mi almohada está empa[G]pada.\n[F] Todavía ha sido un sueño muy real y muy profundo,\n[Em] Tus ojos no tienen dueño porque no son de este mundo... [Am]\n"
  },
  {
    "id": "contaminame",
    "title": "Contamíname",
    "artist": "Pedro Guerra",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "español",
      "90s"
    ],
    "file": "canciones/contaminame.md",
    "content": "---\ntitle: \"Contamíname\"\nartist: \"Pedro Guerra\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"español\", \"90s\"]\n---\n\n## Intro\n[Am] [G] [C] [F] [Dm]\n\n[Am] Cuéntame el cuento del árbol dátil de [G] los desiertos, de las mezquitas de tus a[Am]buelos\n[Am] Dame los ritmos de las darbukas, de [G] los secretos que hay en los libros que yo no [Am] leo\n\n[C] Contamíname, [G] pero no con el humo que as[F]fixia el [G] aire, [C]\n[C] Ven, pero sí [G] con tus ojos y [F] con tus [G] bailes. [C]\n[C] Ven, pero no [G] con la rabia y los [F] malos [G] sueños. [C]\n[C] Ven, pero sí [G] con los labios que a[F]nuncian [G] besos. [C]\n\n[C] Contamíname, [G] mézclate conmigo, [Dm] que bajo mi rama [G] tendrás abrigo\n[F] Conta[G]míname, [F] mézclate con[G]migo, que bajo mi rama tendrás a[C]brigo\n\n[Am] Cuéntame el cuento de las cadenas que [G] te trajeron, de los tratados y los via[Am]jeros\n[Am] Dame los ritmos de los tambores y [G] los voceros, del barrio antiguo y del barrio [Am] nuevo\n\n[C] Contamíname, [G] pero no con el humo que as[F]fixia el [G] aire, [C]\n[C] Ven, pero sí [G] con tus ojos y [F] con tus [G] bailes. [C]\n[C] Ven, pero no [G] con la rabia y los [F] malos [G] sueños. [C]\n[C] Ven, pero sí [G] con los labios que a[F]nuncian [G] besos. [C]\n\n[C] Contamíname, [G] mézclate conmigo, [Dm] que bajo mi rama [G] tendrás abrigo\n[F] Conta[G]míname, [F] mézclate con[G]migo, que bajo mi rama tendrás a[C]brigo\n\n[Am] Cuéntame el cuento de los que nunca se [G] descubrieron,\nDel río verde y de los bo[Am]leros.\n[Am] Dame los ritmos de los buzukis, los [G] ojos negros,\nLa danza inquieta del hechi[Am]cero\n\n[C] Contamíname, [G] pero no con el humo que as[F]fixia el [G] aire, [C]\n[C] Ven, pero sí [G] con tus ojos y [F] con tus [G] bailes. [C]\n[C] Ven, pero no [G] con la rabia y los [F] malos [G] sueños. [C]\n[C] Ven, pero sí [G] con los labios que a[F]nuncian [G] besos. [C]\n\n[C] Contamíname, [G] mézclate conmigo, [Dm] que bajo mi rama [G] tendrás abrigo\n[F] Conta[G]míname, [F] mézclate con[G]migo, que bajo mi rama tendrás a[C]brigo (4)\n"
  },
  {
    "id": "contigo-aprendi",
    "title": "Contigo aprendí",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/contigo-aprendi.md",
    "content": "---\ntitle: \"Contigo aprendí\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nContigo [A] aprendí\nque existen nuevas y mejores [C#7] emociones,\ncontigo [F#m] aprendí\n[B7] a conocer un [E7] mundo nuevo [A7] [A] de ilusiones.\n[D] Aprendí\nque la semana [E7] tiene más de siete [A] días,\na hacer [F#7] mayores mis contadas [Bm] alegrías,\ny a ser [B7] dichoso yo contigo lo [E7] aprendí\n## Verso 1\nContigo aprendí\na ver la luz del otro lado de la Luna;\ncontigo aprendí\nque tu presencia no la cambio por ninguna.\nAprendí\nque puede ser un beso más dulce y más profundo,\nque puedo irme mañana mismo de este mundo.\nLas cosas buenas ya contigo las viví;\nY contigo [D] [A7] aprendí\nque yo nací [A] el día en [E7] que te [A] conocí\nFinal: Contigo aprendí\n"
  },
  {
    "id": "copacabana",
    "title": "Copacabana",
    "artist": "Izal",
    "key": "Am",
    "capo": 0,
    "tempo": 128,
    "tags": [
      "indie",
      "rock",
      "español",
      "2010s"
    ],
    "file": "canciones/copacabana.md",
    "content": "---\ntitle: \"Copacabana\"\nartist: \"Izal\"\nkey: \"Am\"\ncapo: 0\ntempo: 128\ntags: [\"indie\", \"rock\", \"español\", \"2010s\"]\n---\n\n## Intro\n[Am] [Em] [Am]\n\n## Verso 1\n[Am] Antes de nada dejaremos claras las páginas que nos im[Em]portan, [Am]\nLas de libros abiertos de vidas cercanas, paredes que por siempre callan.\n[Am] Y al resto del mundo deseo sin[G]cero de éxitos en la batalla,\nQue [Am] pensemos despacio, que[C]ramos deprisa y cami[G]nemos con la frente [Am] alta.\n\n## Verso 2\n[Am] Incluso en este justo momento en que nada ocurre,\n[C] Calma blanca, ropa de cama de hotel, olores de vida plena.\n[Dm] Sexo ligero, [F] agua fresca, zumo de fruta y ca[Am]fé.\n[Am] Incluso ahora que ya no hay miedo, que nada tiembla,\n[C] Sal de baño, brillo dorado en la piel y un beso sincero en la boca,\n[Dm] Pies descalzos, [F] arena virgen, Copaca[Am]bana y claqué.\n\n## Verso 3\n[Am] Cine desierto, sol en la cara, latina ardiente, ron de caña,\n[C] Domingo desde las tres, terraza de vino y rosas.\n[Dm] Soñar despierto, [F] dormir contigo, viajar des[Am]pacio y volver.\n\n## Coro\nEs un [F] parpadeo, un [G] rápido destello,\nUn [Am] rayo de sol que deja ciego.\nCambia en un [F] instante la [G] forma en que los cuerpos\nToman [Am] aire. Y para el tiempo.\n\n## Puente\n[Am] Así que atentos todos al cielo, calma, quietos,\n[C] Cojan aire, quizá nos toque correr.\nQue al [Dm] menos quede el re[F]cuerdo de aquel momento que fue per[Am]fecto,\nCopacabana y claqué.\n\n## Coro\nEs un [F] parpadeo, un [G] rápido destello,\nUn [Am] rayo de sol que deja ciego.\nCambia en un [F] instante la [G] forma en que los cuerpos\nToman [Am] aire. Y para el tiempo.\n"
  },
  {
    "id": "copenhague",
    "title": "Copenhague",
    "artist": "Vetusta Morla",
    "key": "Bm",
    "capo": 0,
    "tempo": 96,
    "tags": [
      "indie",
      "pop",
      "español",
      "acústico"
    ],
    "file": "canciones/copenhague.md",
    "content": "---\ntitle: \"Copenhague\"\nartist: \"Vetusta Morla\"\nkey: \"Bm\"\ncapo: 0\ntempo: 96\ntags: [\"indie\", \"pop\", \"español\", \"acústico\"]\n---\n\n## Intro\n\n[Bm] [G] [D]\n[Bm] [G] [D]\n\n## Verso 1\n\n[Bm] Él corría, nunca le [G]enseñaron a andar,\nSe fue, tras luces [D]pálidas.\n[Bm] Ella huía de [G]espejismos y horas de más,\nAero[D]puertos, unos vienen, otros se van,\n[Bm] Igual que Alicia [G]sin ciudad,\nEl valor para [D]marcharse, el miedo a [A]llegar.\n\n## Pre-Coro\n\n[Bm] Llueve en el [G]canal,\nLa corriente enseña el [D]camino hacia el [A]mar,\n[Bm] Todos duermen [G]ya.\n\n## Coro\n\nDejarse [D]llevar, suena [A]demasiado [G]bien,\nJugar al [D]azar,\nNunca saber [A]dónde puedes [G]terminar\nO [D]empezar.\n\n## Verso 2\n\n[Bm] Un instante mientras los [G]turistas se van,\nUn tren de madru[D]gada, consiguió tra[Bm]zar [G]\nLa frontera entre [D]siempre o jamás.\n\n## Pre-Coro\n\n[Bm] Llueve en el [G]canal,\nLa corriente [D]enseña, camino hacia el [A]mar,\n[Bm] Todos duermen [G]ya.\n\n## Coro\n\nDejarse [D]llevar suena [A]demasiado [G]bien,\nJugar al [D]azar,\nNunca saber [A]dónde puedes [G]terminar\nO [D]empezar...\nO [G]empezar, [A]ah-ah-ah.\n\n## Verso 3\n\n[Bm] Ella duerme, tras el [G]vendaval,\nNo se quitó la [D]ropa,\nSueña con desper[Bm]tar [G]\nEn otro tiempo y en [D]otra ciudad.\n\n## Coro Final\n\nDejarse [D]llevar suena [A]demasiado [G]bien,\nJugar al [D]azar,\nNunca saber [A]dónde puedes tu [G]acabar...\nO [D]empezar (terminar),\nO [G]empezar (terminar),\nO [A]empezar (terminar),\nO [D]empezar.\n"
  },
  {
    "id": "corazon-partio",
    "title": "Corazón partío",
    "artist": "Alejandro Sanz",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "español",
      "balada",
      "90s"
    ],
    "file": "canciones/corazon-partio.md",
    "content": "---\ntitle: \"Corazón partío\"\nartist: \"Alejandro Sanz\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"español\", \"balada\", \"90s\"]\n---\n\n## Intro\n[C] [Em] [Am]\n\n[C] Tiritas pa este cora[Em]zón par[Am]tío (2)\n\n[C] Ya lo ves, que no hay dos sin [Em] tres\nQue la vida va y [Am] viene y que no se de[Em]tiene, y qué sé yo\nPero [C] miénteme, aunque sea dime que [Em] algo queda entre no[Am]sotros dos\nQue en tu habi[Em]tación nunca sale el sol ni existe el tiempo ni el dolor\n\n[F] Llévame si [G] quieres a perder a ningún [Em] destino, sin ningún por [A7] qué\n\n[C] Ya lo sé, que corazón que no [Em] ve\nEs corazón que no [Am] siente o corazón que te [Em] miente, amor\nPero, [C] sabes que en lo más pro[Em]fundo\nDe mi [Am] alma sigue aquel do[Em]lor\nPor creer en [C] ti ¿Qué fue de la ilu[Em]sión y de lo [Am] bello que es vi[Em]vir?\n\n[F] Para qué me cu[G]raste cuando estaba he[Em]río\nSi hoy me [A7] dejas de nuevo el corazón partío\n\n¿[F] Y quién me va a entre[G]gar sus emociones?\n¿Quién [Em] me va a pedir que [A7] nunca le abandone?\n¿Quién [F] me tapará esta [G] noche si hace frío?\n¿Quién [Em] me va a curar el cora[A7]zón partío?\n¿Quién [F] llenará de prima[G]veras este enero\nY [Em] bajará la luna para [A7] que juguemos?\nDime, [F] si tú te vas, dime ca[G]riño mío\n¿Quién [Em] me va a curar el cora[A7]zón partío?\n\n[C] Tiritas pa este cora[Em]zón par[Am]tío (2)\n\n[C] Dar solamente aquello que te [Em] sobra\nNunca fue com[Am]partir, sino dar li[Em]mosna, amor\nSi no lo [C] sabes tú, te lo digo [Em] yo\nDespués de la tor[Am]menta siempre llega la [Em] calma\nPero, [C] sé que después de [Em] ti\nDespués de [Am] ti no hay [Em] nada\n"
  },
  {
    "id": "corazon-salvaje",
    "title": "Corazón salvaje",
    "artist": "Marcela Morelo",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop latino",
      "charango",
      "90s"
    ],
    "file": "canciones/corazon-salvaje.md",
    "content": "---\ntitle: \"Corazón salvaje\"\nartist: \"Marcela Morelo\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"pop latino\", \"charango\", \"90s\"]\n---\n\n## Intro\n[Em] [B7] [Em]\n\n[Em] Ay corazón, corazón, corazón,\nQue si no me avisas, [B7] te estaré esperando,\nAy corazón, corazón, corazón,\nPues si tú no vienes [Em] yo de aquí me marcho\n\n[Em] Ay corazón (3)\nYa vivimos juntos [E7] una fanta[Am]sía,\nVen hacia mí, [Em] corazón ven,\nSacú[B7]deme la vi[Em]da (2)\n\n[A] Ay corazón bonito, [C#m] ay corazón salvaje,\n[Bm] Deja de pensar, que se [E7] hace muy tarde ya\n[A] Ay corazón bonito, [C#m] ay corazón salvaje,\n[Bm] Deja de pensar, vamos [E7] juntos a gozar.\n\n[Em] [Am] [D] [B7]\n\n[A] Y yo, [C#7] sé que nunca olvi[D]da[Dm]ré\nQue [A] bajo la luz de la [E7] luna yo te a[A]mé\nYo no [C#7] pensaba, no [D] pude imagi[Dm]nar… [A] [E7] [A]\n\n[G] Déjame, [Em] no juegues [C] más con[D]migo\n[G] Déjame, [Em] no vuelvas [C] a mi [D] lado\n[Am] Una vez, [D] estuve equivo[G]cado [Em]\n[Am] [F] [D]\n\n[Em] Pero, ahora, [B7] todo eso pasó\n[Em] No queda nada [B7] de ese amor\n[G] Porque a tu lado [Em] yo, no volve[C]ré, no volve[D]ré\n\n[G] Ay corazón, [Em] corazón, corazón [C] [D]\n[G] Yo me muero por tus [Em] besos,\n[C] Tú te mueres por bai[D]lar\n[Am] Ay corazón, [D] corazón, corazón [G] [Em]\n[Am] Ya deja de pensar [D] y ven aquí a go[G]zar\n"
  },
  {
    "id": "creep",
    "title": "Creep",
    "artist": "Radiohead",
    "key": "G",
    "capo": 0,
    "tempo": 92,
    "tags": [
      "rock",
      "90s",
      "alternative",
      "himno",
      "fácil"
    ],
    "file": "canciones/creep.md",
    "content": "---\ntitle: \"Creep\"\nartist: \"Radiohead\"\nkey: \"G\"\ncapo: 0\ntempo: 92\ntags: [\"rock\", \"90s\", \"alternative\", \"himno\", \"fácil\"]\n---\n\n// La magia de esta canción está en el paso de C mayor a Cm menor: G - B - C - Cm\n\n## Intro\n[G] [B] [C] [Cm]\n[G] [B] [C] [Cm]\n\n## Verso 1\nWhen you were here be[G]fore\nCouldn't look you in the [B] eye\nYou're just like an [C] angel\nYour skin makes me [Cm] cry\n\n[G] You float like a feather\nIn a beautiful [B] world\nI wish I was [C] special\nYou're so fucking [Cm] special\n\n## Coro\nBut I'm a [G] creep\nI'm a [B] weirdo\nWhat the hell am I doing [C] here?\nI don't be[Cm]long here\n\n## Verso 2\n[G] I don't care if it hurts\nI wanna have con[B]trol\nI want a perfect [C] body\nI want a perfect [Cm] soul\n\n[G] I want you to notice\nWhen I'm not a[B]round\nYou're so fucking [C] special\nI wish I was [Cm] special\n\n## Coro\nBut I'm a [G] creep\nI'm a [B] weirdo\nWhat the hell am I doing [C] here?\nI don't be[Cm]long here\n\n## Puente\n[G] She's running out the [B] door...\n[C] She's running, she [Cm] runs, runs, runs...\n[G] Runs... [B]\n[C] Runs... [Cm]\n\n## Outro\nWhatever makes you [G] happy\nWhatever you [B] want\nYou're so fucking [C] special\nI wish I was [Cm] special\nBut I'm a [G] creep...\n"
  },
  {
    "id": "cruz-de-navajas",
    "title": "Cruz de navajas",
    "artist": "Mecano",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "80s",
      "español"
    ],
    "file": "canciones/cruz-de-navajas.md",
    "content": "---\ntitle: \"Cruz de navajas\"\nartist: \"Mecano\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"80s\", \"español\"]\n---\n\n## Intro\n[Dm] [G7] [C] [Am] [Dm] [G]\n\n[Dm] A las cinco se cierra la [G7] barra del 33,\n[C] Pero Mario no sale [Am] hasta las seis,\n[Dm] Y si encima le toca hacer [G7] caja, despídete,\n[C] Casi siempre se le [Am] hace de día,\n\n[Am] Mientras María ya se ha [Em] puesto en pie,\nHa hecho la [Dm] casa, ha hecho [G7] hasta el ca[C]fé\n[Am] Y le espera [Em] medio des[Dm]nuda [G]\n\n[Dm] Mario llega cansado y sa[G7]luda,\n[C] Sin mucho [Am] afán,\n[Dm] Quiere cama, pero [G7] otra variedad,\n[C] Y María se moja las [Am] ganas en el café,\nMagda[Dm]lenas del sexo con[G]vexo.\n\n[Am] Luego el trabajo en un [Em] gran almacén,\nCuando re[Dm]gresa no hay [G7] más que un so[C]mier,\n[Am] Taci[Em]turno que usar [Dm] por turnos [G]\n\n[C] Cruz de na[G7]vajas por [Am] una mu[G7]jer,\n[C] Gritos mor[G7]tales des[Am]puntan al [G7] alba,\n[C] Sangres que [G7] tiñen de [Am] malva el amane[G7]cer [C]\n\n[Dm] Pero hoy como ha habido re[G7]dada en el 33,\n[C] Mario vuelve a las [Am] cinco menos diez.\n[Dm] Por su calle vacía a lo [G7] lejos sólo se ve\n[C] A unos novios co[Am]miéndose a besos [Dm] [G]\n\n[Am] El pobre Mario se [Em] quiere morir,\nCuando se a[Dm]cerca para [G7] descu[C]brir\n[Am] Que es Ma[Em]ría con com[Dm]pañía [G]\n\n[Dm] Sobre Mario, de bruces, [G7] tres cruces,\n[Am] Una en la frente, la [Em] que más dolió\n[F] Otra en el [G] pecho, la [C] que lo mató,\n[Am] Y otra miente [Em] en el noti[F]cie[G]ro: [C] [Dm] [G7]\n\n[C] Dos drogadic[G7]tos en [Am] plena ansie[G7]dad\n[C] Roban y [G7] matan a [Am] Mario Pos[G7]tigo,\n[C] Mientras su es[G7]posa es tes[Am]tigo [G7]\nDesde el por[C]tal, en vez de..\n\n[C] Y si el niño llora, men[G7]guará la luna\nPara ha[Am]cerle una [G7] cuna [C] (2)\n"
  },
  {
    "id": "cuando-sali-de-cuba",
    "title": "Cuando salí de Cuba",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/cuando-sali-de-cuba.md",
    "content": "---\ntitle: \"Cuando salí de Cuba\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nIntro musical.\nNunca [C] podré morirme,\nmi corazón no lo tengo aquí\nAlguien me [F] está esperando,\nme está aguardando que vuelva [G7] aquí\nCuando salí de [A7] [C] Cuba,\ndejé [D] mi vida [G7] dejé [C] mi [F] [C7] amor.\nCuando [G7] salí de [A7] [C] Cuba,\ndejé [Dm] enterrado [G7] mi [C] corazón\nCuba, Cubita, [F] ay [G7] ay ay ay ay [C] ay (bis)\nIntro musical.\nLate y sigue latiendo\nporque la tierra vida le da,\npero llegará un ida\nen que mi mano te alcanzará\nCuando...\nIntro musical.\nUna triste tormenta\nte está azotando sin descansar\npero el sol de tus hijos\npronto la calma te hará alcanzar\nCuando...\nCuando...\nCUCURRUCUCÚ, PALOMA\n"
  },
  {
    "id": "cucurrucucu-paloma",
    "title": "Cucurrucucú paloma",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/cucurrucucu-paloma.md",
    "content": "---\ntitle: \"Cucurrucucú paloma\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nDicen que por las [G] noches\nno más se le iba en puro to[D7]mar;\ndicen que no dor[Am]mía,\nno [D7] más se le iba en puro llo[G]rar.\nJuraba que el mismo [G7] cielo\nse estremecía al oír su llan[C]to;\ncómo sufría por [G] ella,\nque hasta en su [D7] muerte la fue lla[G]mando.\n\n## Coro\n¡Ay, ay, ay, ay, [C] ay! cantaba,\n¡ay, ay, ay, ay, [G] ay! gemía,\n¡ay, ay, ay, ay, [D7] ay! cantaba,\nde pasión mortal [G] moría.\n\n¡Cu-cu-rru-cu-[C]cú, pa[G]loma!\n¡Cu-cu-rru-cu-[D7]cú, no [G] llores!\nLas mismas mor[C]tajas, virgen,\n¿qué se han he[D7]cho de sus a[G]mores?\n"
  },
  {
    "id": "cuento-para-mi-nino",
    "title": "Cuento para mi niño",
    "artist": "Lole y Manuel",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco",
      "nuevo flamenco",
      "poético"
    ],
    "file": "canciones/cuento-para-mi-nino.md",
    "content": "---\ntitle: \"Cuento para mi niño\"\nartist: \"Lole y Manuel\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco\", \"nuevo flamenco\", \"poético\"]\n---\n\n## Intro\n[Am] [Dm]\n\n[Am] Érase una vez, una mari[Dm]posa blanca\n[Am] que era la reina de todas las mari[E7]posas del [Am] alba\n\n[Dm] Se posaba en los jardines, sobre las [Am] flores más bellas\ny le susurraba historias al cla[E7]vel y la vio[Am]leta\n\n[Am] Feliz la mari[G]posilla, presumi[F]dilla y coqueta\nparecía una flor de almendro, mecida por [E7] brisa [Am] fresca.\n\n[A7] Mas llegó un coleccio[Dm]nista, mañana de [Am] primavera\ny sobre un jazmín en [E] flor, apri[E7]sionó a nuestra [Am] reina,\n\n[Dm] la clavó con alfi[E7]leres, entre cartu[F]linas [E] negras\ny la llevó a su mu[E7]seo de breves be[Am]llezas [E7] muer[Am]tas.\n\nLas mariposas del [E7] alba lloraban por la flo[Am]resta.\n\n[Am] Sobre un cla[G]vel se po[F]só una mariposa [E] blanca\n"
  },
  {
    "id": "dama-de-espana",
    "title": "Dama de España",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/dama-de-espana.md",
    "content": "---\ntitle: \"Dama de España\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Intro\nDama de España, manola,\nLabios color de amapola.\nTiene tu gracia española\nEl señorío mejor.\nDama de España te quiero,\nSin tus caricias yo muero.\nDice mi canto que espero,\nDama de España, tu amor.\n## Instrumental\nSigue la ronda cantando,\nAires de España bordando,\nY, en tu balcón, esperando,\nDama de España, tu amor.\n"
  },
  {
    "id": "dame-una-sonrisa",
    "title": "Dame una sonrisa",
    "artist": "Sandra Cires",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "latino",
      "positivo"
    ],
    "file": "canciones/dame-una-sonrisa.md",
    "content": "---\ntitle: \"Dame una sonrisa\"\nartist: \"Sandra Cires\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"latino\", \"positivo\"]\n---\n\n## Intro\n[C] [Dm] [F] [C]\n\n[C] Tengo una alegría\nQue me llena de e[Dm]nergía cuando despierto\n[F] Me tiene volando, sin el aero[C]puerto\n[C] Tienes una vibra positiva\nY mil ra[Dm]zones pa estar contento\n[F] Nacimos pa ser felices, no pa ser per[C]fectos.\n\n[C] Dame, dame una sonrisa\nQue lo [Dm] bello de la vida es gratis\nSin te[F]ner visa (oye) [C]\n[C] Dame, dame otra sonrisa\nQue la [Dm] vida es corta\nBáilala, que [F] pasa de prisa [C]\n\n[C] Nadie me divierte como tú\n[Dm] Nadie mira como lo haces tú y por eso\n[F] Quiero perderme contigo, te [C] digo\n[C] Nadie besa como besas tú\n[Dm] Nadie ríe como lo haces tú y por eso\n[F] Quiero quedarme contigo, te [C] digo\n[C] Dame, dame una sonrisa\nQue la [Dm] vida es corta baílala que [F] pasa deprisa [C]\n\n[C] Tengo el poder pa quedarme donde lo merezco\n[Dm] Y de no quedarme donde no florezco\n[F] Me quedé contigo porque el universo\n[C] Por tus ojitos me mira\n[C] Yo no necesito una mansión\n[Dm] Yo soy feliz donde lo sea mi corazón\n[F] Aquí nadie necesita aprobación\n[C] No importa cuanto tenga, ni de dónde son\n[C] El alma no tiene color (no no no)\n[Dm] Baila que la vida es un momento\n[F] Si tienes mala vibra pues lo siento\n[C] Si ya no tengo un buen día me lo invento\nYo [F] misma me lo invento (oye) [C]\n\n[C] Nadie me divierte [Dm] como tú… [F] [C]\n[C] Dame, dame una [Dm] sonrisa… [F] [C]\n[C] Nadie me divierte [Dm] como tú… [F] [C]\n\n[C] Yo pegaré un [G] grito al cielo…\n"
  },
  {
    "id": "dame-veneno",
    "title": "Dame veneno",
    "artist": "Los Chunguitos",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "flamenco",
      "70s"
    ],
    "file": "canciones/dame-veneno.md",
    "content": "---\ntitle: \"Dame veneno\"\nartist: \"Los Chunguitos\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"flamenco\", \"70s\"]\n---\n\n## Intro\n[E] [F] [G] [F] [E]\n\n## Estribillo\n[E] Dame veneno que [F] quiero morir,\nDame ve[G]neno,\nQue antes prefiero la muerte\nQue vivir contigo, dame ve[F]neno,\nAy para mo[E]rir. (2)\n\n## Verso 1\n[E] Ay, ¿qué adelantas con te[F]ner,\nLos ojos como las [G] moras,\nSi cuando sales a la [F] calle,\nAy de cualquiera te ena[E]moras?\n\n[E] Ay, mira si eres presu[F]mía,\nAy, mira si eres presu[G]mía,\nAy, que el traje de los do[F]mingos\nTe lo pones to' los [E] días.\n\n## Estribillo\n[E] Dame veneno que [F] quiero morir,\nDame ve[G]neno,\nQue antes prefiero la muerte\nQue vivir contigo, dame ve[F]neno,\nAy para mo[E]rir. (2)\n\n## Verso 2\n[E] Ay, levántame la cha[F]queta\nY mírame este cos[G]tao',\nAy, verás la puñala[F]íta\nQue por tu querer me han [E] dao'.\n\n[E] Ay, Virgencita los Re[F]medios\nTiene la cara de [G] pena,\nPorque to' los ale[F]luyas\nYa no tienen fe en [E] ella.\n\n## Estribillo Final\n[E] Dame veneno que [F] quiero morir,\nDame ve[G]neno,\nQue antes prefiero la muerte\nQue vivir contigo, dame ve[F]neno,\nAy para mo[E]rir. (2)\n"
  },
  {
    "id": "dammi",
    "title": "Dammi",
    "artist": "Mannarino",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "folk",
      "canción de autor"
    ],
    "file": "canciones/dammi.md",
    "content": "---\ntitle: \"Dammi\"\nartist: \"Mannarino\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"folk\", \"canción de autor\"]\n---\n\n## Verso 1\n[Em] [E7] [Am] [Em] [B7] (2) [Em]\n[Em]                                           [B7]                                       [Em]\nDammi un ospedale, dammi un nome, dammi un padre naturale.\n[Em]                                         [B7]                                    [Em]\nDammi una carezza, dammi il sole, dammi quello che ti pare.\n[Am]                                  [G]            [B7]             [Em]\nDammi un animale da portare, in una gabbia di parole.\n[B7]                      [Em]\nDammi un documento con la foto di un ragazzo col mio nome.\n[B7]                    [Am]\nDammi un monumento che mi spieghi perché provo 'sto dolore.\n[G]                                      [B7]                                [Em]\nDammi un fiore rosso di cartone, dammi una rivoluzione.\n[Am]               [G]                                  [B7]                                 [Em]\nDamme un bacio, de passione, damme un po' d'amore, che me piace morì.\n[Am]              [G]                                     [B7]                               [Am]\nDamme un bacio, de passione, damme un po' d'amore, che nun vojo morì\n[G]                            [D]                          [Am]\n[Em] [E7] [Am] [Em] [B7](2) [Em]\nChe nun vojo morì, che nun vojo morì, che nun vojo morì (2)\n[Em]                                            [B7]                                 [Em]\nDammi un buon lavoro, dammi l'oro, per pagare a modo loro.\n[Em]                                             [B7]                                     [Em]\nDammi un po' di vento, un po' di sale, dammi un sabato illegale.\n[Am]                                   [G]                [B7]          [Em]\nDammi solo un grido da lasciare, sulla giostra siderale.\n[B7]                      [Em]\nDammi tutto il bene, tutto il male, una chitarra da abbracciare.\n[B7]               [Am]\nDammi un motorino per portare questa vita verso il mare.\n[G]                                      [B7]                                [Em]\nDammi la tua linea della mano che ci voglio camminare.\n[Am]               [G]                                  [B7]                                 [Em]\nDamme un bacio, de passione, damme un po' d'amore, che me piace morì.\n[Am]              [G]                                     [B7]                               [Am]\nDamme un bacio, de passione, damme un po' d'amore, che nun vojo morì\n[G]                            [D]                          [Am]\n[Em] [E7] [Am] [Em] [B7](2) [Em]\nChe nun vojo morì, che nun vojo morì, che nun vojo morì (2)\n\n[Em]                                          [B7]                                 [Em]\nDammi la corrente, dammi un fiume che ritorna alla sorgente.\nDammi un buon motivo per ridare, tutto quello che si prende.\n[Em] [E7] [Am] [Em] [B7](2) [Em]\nPrendi questa vita fra le braccia finché non diventa… niente.\n"
  },
  {
    "id": "de-colores",
    "title": "De colores",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/de-colores.md",
    "content": "---\ntitle: \"De colores\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nDE [D] COLORES\nDE COLORES SE VISTEN LOS CAMPOS EN LA [A] PRIMAVERA\n## Verso 1\nDE COLORES\nDE COLORES SON LOS PAJARILLOS QUE VIENE DE [D] FUERA\nDE COLORES\nDE [D7] COLORES ES EL ARCO IRIS QUE VEMOS [G] LUCIR\nY POR [G] ESO LOS [A7] GRANDES [D] AMORES\nDE [B7] MUCHOS [Em] COLORES ME [A7] GUSTAN A MI [D7] [D] (BIS)\nCANTA [D] EL GALLO\nCANTA EL GALLO CON EL KIRI KIRI, KIRI KIRI [A7] KIRI\nLA GALLINA\nLA GALLINA CON EL CARA CARA, CARA CARA [D] CARA\nLOS POLLUELOS\nLOS [D7] POLLUELOS CON EL PIO PIO, PIO PIO [G] PA\nY SE [G] FORMA [A7] LA DEL KIRI [D] KIRI\nCON [B7] EL CARA [Em] CARA, CON [A7] EL PIO [D] PA\n"
  },
  {
    "id": "de-ellos-aprendi",
    "title": "De ellos aprendí",
    "artist": "David Rees",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "acústico",
      "español"
    ],
    "file": "canciones/de-ellos-aprendi.md",
    "content": "---\ntitle: \"De ellos aprendí\"\nartist: \"David Rees\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"acústico\", \"español\"]\n---\n\n## Intro\n[G] [C] [Em] [D] [C] [G] [D] [Em] [C] [D] [G]\n\n[G] Hoy voy a hablarte [C] de mis héroes\n[Em] Que me vieron cre[D]cer\n[C] Desde el león [G] que se hizo rey\n[D] Hasta la prin[Em]cesa que rompió la ley\n[C] Si me preguntas a [D] mí, de ellos apren[G]dí\n[G] Que hay personas\n[C] Por las que vale la [Em] pena derre[D]tirse\n[C] Todo es posible, [G] incluso lo imposible\n[D] Las virtudes a [Em] veces están bajo la super[C]ficie\n[D] La belleza está [G] en el interior\n[G] Recuérdame, [C] aunque te diga adiós\n[Em] Debo dejar de [D] ser algo que no soy\n\n[C] Supercalifragilis[G]ticoespialidoso\n[D] Creo que sí que estás [Em] completamente loco\n[C] Pero te cuento un se[D]creto, entre nosotros\n[G] (Las mejores personas lo están)\n[G] Si al hablar no has de agra[C]dar, mmh\n[Em] Te será mejor ca[D]llar\n[C] Hasta el infi[D]nito y más a[G]llá\n\n[G] La vida no es per[C]fecta para ser maravi[Em]llosa\n[C] Soy una her[D]mosa mari[G]posa\n[G] Tu identidad es tu pose[C]sión más va[Em]liosa\nProtégela [D] a toda costaaaa, ah\n[C] Recuerda siempre [G] quién eres [D] y ya es[Em]tá [C] [D] [G]\n\n[G] Llorar me tranqui[C]liza los problemas de la [Em] vida [D]\n[C] Elimina de tu [G] vida, si eli[D]mina tu son[Em]risa\n[C] Hay una lágrima [D] por cada [G] risa\n[G] Eres más valiente [C] de lo que crees, [Em] mmh [D]\n[C] ¿Por qué te[G]nemos que cre[D]cer? [Em]\n[C] La segunda es[D]trella a la de[G]recha,\nTodo recto hasta el amanecer\n\n[C] Boo! Sigue na[G]dando, sigue na[D]dando\nQuiero ser [Em] como tú\n[C] Hakuna matata, [G] vive y deja vivi[D]bidi-babidi-[G]bu\n[C] Hay un a[G]migo en mí, [D] tan blan[Em]dito\nQue me quiero mo[C]rir, de [D] ellos apren[G]dí.\n\n[G] Aférrate a aquello que te [C] hace diferente\n[Em] Si esperas el momento opor[D]tuno, era [G] ese\n[C] \"Ohana\" significa familia,\n[Em] Familia estar juntos siempre\n[C] Que tu alma libre esté\nY que [D] nunca es tarde para ser [G] joven\n\n[C] Tira de la pa[G]lanca\n[D] Deshonra sobre tu [Em] vaca\n[C] Que hay que explorar lo inexplo[D]rado\n[C] Que nadie se [G] mueva\nTengo un dra[D]gón y no tengo [Em] miedo a utilizarlo\n[C] De verdad, [D] de la buena\n\n[C] Boo! Sigue na[G]dando, sigue na[D]dando\nQuiero ser [Em] como tú\n[C] Hakuna matata, [G] vive y deja vivi[D]bidi-babidi-[G]bu\n[C] Hay un a[G]migo en mí, [D] tan blan[Em]dito\nQue me quiero mo[C]rir, de [D] ellos apren[G]dí.\n\n[C] Escucha a tu cora[G]zón y lo entende[D]rás (uh-[Em]uhm)\n[C] Hakuna matata, [G] vive y deja vivi[D]bidi-babidi-[G]bu\n[C] Hay un a[G]migo en mí, [D] tan blan[Em]dito\nQue me quiero mo[C]rir, de [D] ellos apren[G]dí.\n\n[G] Cada día de [C] lluvia tiene su arco[Em]íris [D]\n[C] El camino co[G]rrecto no [D] es el más [Em] fácil\n[C] Espejito, espe[D]jito, eterna[G]mente agradecido\n[G] No te centres en lo que [C] dejas atrás\n[Em] Busca lo más vi[D]tal\n\n[C] Ahora que ya sabes quiénes [G] son, me creerás\n[D] Si te digo que los ani[Em]males saben hablar\n[C] Que algún día sabré volar\n[D] Que la magia es de ver[G]dad\n[G] De ellos apren[C]dí\nQue por mucho que [Em] vuele lejos de a[D]quí\n[C] Seguirán [D] siempre junto a [G] mí, uhm-uh\n\n[C] Boo! Sigue na[G]dando, sigue na[D]dando\nQuiero ser [Em] como tú\n"
  },
  {
    "id": "de-musica-ligera",
    "title": "De Música Ligera",
    "artist": "Soda Stereo",
    "key": "Bm",
    "capo": 0,
    "tempo": 124,
    "tags": [
      "rock",
      "latino",
      "argentina",
      "himno",
      "90s"
    ],
    "file": "canciones/de-musica-ligera.md",
    "content": "---\ntitle: \"De Música Ligera\"\nartist: \"Soda Stereo\"\nkey: \"Bm\"\ncapo: 0\ntempo: 124\ntags: [\"rock\", \"latino\", \"argentina\", \"himno\", \"90s\"]\n---\n\n## Intro\n[Bm] [G] [D] [A] (x4)\n\n## Verso 1\n[Bm] Ella dur[G]mió [D] al calor de las [A] masas\n[Bm] Y yo desper[G]té [D] queriendo so[A]ñarla.\n[Bm] Algún tiempo a[G]trás [D] pensé en escri[A]birle,\n[Bm] Y nunca sor[G]teé [D] las trampas del a[A]mor.\n\n## Coro\n[Bm] De aquel a[G]mor [D] [A]\nDe música li[Bm]gera, [G] [D] [A]\n[Bm] Nada nos [G] libra, [D] [A]\nNada más [Bm] queda. [G] [D] [A]\n\n## Verso 2\n[Bm] No le envia[G]ré [D] cenizas de [A] rosas,\n[Bm] Ni pienso evi[G]tar [D] un roce se[A]creto.\n\n## Coro\n[Bm] De aquel a[G]mor [D] [A]\nDe música li[Bm]gera, [G] [D] [A]\n[Bm] Nada nos [G] libra, [D] [A]\nNada más [Bm] queda. [G] [D] [A]\n\n## Solo\n[Bm] [G] [D] [A] (x4)\n\n## Coro Final\n[Bm] De aquel a[G]mor [D] [A]\nDe música li[Bm]gera, [G] [D] [A]\n[Bm] Nada nos [G] libra, [D] [A]\nNada más [Bm] queda, [G] [D] [A]\nNada más [Bm] queda... [G] [D] [A] [Bm]\n"
  },
  {
    "id": "dejame",
    "title": "Déjame",
    "artist": "Los Secretos",
    "key": "G",
    "capo": 0,
    "tempo": 128,
    "tags": [
      "pop",
      "rock",
      "español",
      "80s"
    ],
    "file": "canciones/dejame.md",
    "content": "---\ntitle: \"Déjame\"\nartist: \"Los Secretos\"\nkey: \"G\"\ncapo: 0\ntempo: 128\ntags: [\"pop\", \"rock\", \"español\", \"80s\"]\n---\n\n## Intro\n[G] [Em] [C] [D] (x2)\n\n## Verso 1\n[G] Déjame, no [Em] juegues más con[C]migo, [D]\n[G] Esta vez en [Em] serio te lo [C] digo. [D]\n[Am] Tuviste una oportuni[D]dad\n[G] Y la dejaste esca[Em]par.\n[Am] [F] [D]\n\n## Verso 2\n[G] Déjame, no [Em] vuelvas a mi [C] lado, [D]\n[G] Una vez es[Em]tuve equivo[C]cado, [D]\n[Am] Pero ahora todo eso pa[D]só,\n[G] No queda nada de ese a[Em]mor.\n[Am] [D] [G] [G7]\n\n## Coro\n[C] No hay nada que ahora ya [D] puedas hacer\n[C] Porque a tu lado yo no volve[D]ré.\nNo volve[G]ré. [Em] [C] [F] [D]\n\n## Verso 3\n[G] Déjame, ya [Em] no tiene sen[C]tido, [D]\n[G] Es mejor que [Em] sigas tu ca[C]mino, [D]\n[Am] Que yo el mío segui[D]ré,\n[G] Por eso ahora déja[Em]me.\n[Am] [D] [G]\n\n## Solo\n[C] [D] [C] [D]\n[G] [Em] [C] [F] [D]\n\n## Coro Final\n[C] No hay nada que ahora ya [D] puedas hacer\n[C] Porque a tu lado yo no volve[D]ré.\nNo volve[G]ré. [Em] [C] [D]\nDéja[G]me.\n"
  },
  {
    "id": "dejate-querer",
    "title": "Déjate querer",
    "artist": "José Manuel Soto",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "flamenco",
      "español"
    ],
    "file": "canciones/dejate-querer.md",
    "content": "---\ntitle: \"Déjate querer\"\nartist: \"José Manuel Soto\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"flamenco\", \"español\"]\n---\n\n## Intro\n[Am] [Dm] [E] [Am]\n\n## Verso 1\n[Am] Si llego tarde a casa de andar luchando\nPor esos mundos de [E] Dios;\nLlego necesitado\nDe tus caricias y tus palabras de [Am] amor.\n\n## Coro\n[Am7] No me niegues un [Dm] beso\nSolo por eso [Am] mala mujer,\nDéjate [E] querer, mujer, déjate que[Am]rer,\nDéjate [E] querer, mujer [Am] cruel.\n\n## Verso 2\n[Am] Todo te lo he entregado\nTe he regalado, todita mi juven[E]tud;\nY tú me das a cambio\nCon tu desprecio penas amargas de [Am] cruz.\n\n## Coro Final\n[Am7] No me niegues un [Dm] beso\nSolo por eso [Am] mala mujer,\nDéjate [E] querer, mujer, déjate que[Am]rer,\nDéjate [E] querer, mujer [Am] cruel.\n"
  },
  {
    "id": "depende",
    "title": "Depende",
    "artist": "Jarabe de Palo",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "rock latino",
      "90s"
    ],
    "file": "canciones/depende.md",
    "content": "---\ntitle: \"Depende\"\nartist: \"Jarabe de Palo\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"rock latino\", \"90s\"]\n---\n\n## Verso 1\n[C] Que el blanco sea blanco y que el [Am] negro sea negro,\n[C] Que uno y uno sean dos porque exactos son los [Am] números, de[C]pende.\nQue aquí estamos de pres[Am]tao, que hoy el [C] cielo está nublao,\nQue uno nace y luego [Am] muere, y este cuento se ha aca[C]bao..... depende.\n\n[F] Depende, de qué de[C]pende,\nDe se[Am]gún como se mire todo de[E]pende.\n[F] Depende, de que de[C]pende,\nQue se[G]gún como se mire todo de[C]pende. [Am] [G] [F] [C]\n\n[C] Que bonito es el amor, más que [Am] nunca en primavera,\n[C] Que mañana sale el sol porque es[Am]tamos en agosto, [C] depende.\nQue con el paso del [Am] tiempo el [C] vino se hace bueno,\nQue todo lo que sube [Am] baja de abajo a arriba y de arriba a[C]bajo, depende.\n\n[F] Depende, de qué de[C]pende,\nDe se[Am]gún como se mire todo de[E]pende.\n[F] Depende, de que de[C]pende,\nQue se[G]gún como se mire todo de[C]pende. [Am] [G] [F] [C]\n\n[C] Que no has conocido a nadie que te [Am] bese como yo,\n[C] Que no hay otro hombre en tu vida que de [Am] ti se beneficie..... [C] depende.\nQue sí quiere decir [Am] sí cada [C] vez que abres la boca,\nQue te hace muy fe[Am]liz que hoy sea el día de tu [C] boda, depende.\n\n[F] Depende, de qué de[C]pende,\nDe se[Am]gún como se mire todo de[E]pende.\n[F] Depende, de que de[C]pende,\nQue se[G]gún como se mire todo de[C]pende. [Am] [G] [F] [C]\n"
  },
  {
    "id": "derroche",
    "title": "Derroche",
    "artist": "Ana Belén",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "merengue lento",
      "balada",
      "latino"
    ],
    "file": "canciones/derroche.md",
    "content": "---\ntitle: \"Derroche\"\nartist: \"Ana Belén\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"merengue lento\", \"balada\", \"latino\"]\n---\n\n## Intro\n[Am] [F] [Am]\n\n[Am] El reloj de cuerda suspendido\n[F] El teléfono desconectado\nEn una mesa dos copas de vino\nY a la [Am] noche se le fue la mano.\nUna luz rosada imaginamos\n[F] Comenzamos por probar el vino\nCon mirarnos todo lo dijimos\nY a la [Am] noche se le fue la mano.\n\n[C] Si supiera con[G]tar todo lo que sen[F]tí [E7]\n[Am] No quedó un lu[E7]gar que no anduviera en ti\n[Am] Besos ter[E7]nura, que derroche de amor,\nCuanta lo[Am]cura (2)\n\n[C] Que no acabe esta [G] noche ni esta luna de a[F]bril [E7]\n[Am] Para entrar en el [E7] cielo no es preciso mo[Am]rir\n[Am] Besos ter[E7]nura, que derroche de amor,\nCuanta lo[Am]cura (2)\n\n[Am] Parecíamos dos irracionales\n[F] Que se iban a morir mañana.\nDerrochamos, no importaba nada,\nLas re[Am]servas de los manantiales\nParecíamos dos irracionales\n[F] Que se iban a morir ma[Am]ñana.\n\n[C] Si supiera con[G]tar todo lo que sen[F]tí [E7]\n[Am] No quedó un lu[E7]gar que no anduviera en ti\n[Am] Besos ter[E7]nura, que derroche de amor,\nCuanta lo[Am]cura (2)\n\n[C] Que no acabe esta [G] noche ni esta luna de a[F]bril [E7]\n[Am] Para entrar en el [E7] cielo no es preciso mo[Am]rir\n\n[Am] Besos, ter[E7]nura,\nY la noche es testigo de esta inmensa lo[Am]cura\nBesos, ter[E7]nura,\nNuestra ruta de amor se convierte en ter[Am]nura\n\n[Am] Besos ter[E7]nura, que derroche de amor,\nCuanta lo[Am]cura (2) Besos\n"
  },
  {
    "id": "desaparecido",
    "title": "Desaparecido",
    "artist": "Manu Chao",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "reggae",
      "latino"
    ],
    "file": "canciones/desaparecido.md",
    "content": "---\ntitle: \"Desaparecido\"\nartist: \"Manu Chao\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"reggae\", \"latino\"]\n---\n## Intro\n[Am] [E]\n\n[Am] Me llaman el desaparecido\nQue cuando llega ya se ha [E] ido\nVolando vengo, volando voy\nDeprisa deprisa a rumbo per[Am]dido\n\nCuando me buscan nunca estoy\nCuando me encuentran yo no [E] soy\nEl que está enfrente porque ya\nMe fui corriendo más a[Am]llá\nMe dicen el desaparecido\nFantasma que nunca es[E]tá\nMe dicen el desagradecido\nPero esa no es la ver[Am]dad\n\n[Am] Yo llevo en el cuerpo un dolor\nQue [Dm] no me deja respirar\nLlevo en el [Am] cuerpo una condena\nQue [E] siempre me echa a cami[Am]nar\nMe dicen el desaparecido\nQue cuando llega ya se ha [E] ido\nVolando vengo, volando voy\nDeprisa deprisa a rumbo per[Am]dido\n\nMe dicen el desaparecido\nFantasma que nunca es[E]tá\nMe dicen el desagradecido\nPero esa no es la ver[Am]dad\nYo llevo en el [Dm] cuerpo un motor\nQue nunca deja de rolar\nLlevo en el [Am] alma un camino\nDes[E]tinado a nunca lle[Am]gar\n\nCuando me buscan nunca estoy\nCuando me encuentran yo no [E] soy\nEl que está enfrente porque ya\nMe fui corriendo más a[Am]llá\nMe dicen el desaparecido\nQue cuando llega ya se ha [E] ido\nVolando vengo, volando voy\nDeprisa deprisa a rumbo per[Am]dido\nPerdido en el siglo (2) siglo XX\n[E] Cuando llegaré (4) (3º rumbo al XXI)\n[Am] Me llaman el desaparecido,\n[E] Cuando llegaré (perdido en el siglo)\n¿Cuándo llegaré? (2)\n[Am] Me llaman el desaparecido,\n[E] ¿Cuándo llegaré? (3)\n[Am] Me dicen el desaparecido\nFantasma que nunca está [E] (¿Cuándo llegaré?)\nMe dicen el desagradecido (¿Cuándo llegaré?)\n[Am] Esa no es la verdad [E] (¿Cuándo llegaré?)\n[Am] Yo llevo en el cuerpo un motor [E] (¿Cd llegaré?)\nQue nunca deja de rolar (¿Cuándo llegaré?)\n[Am] Llevo en el alma un camino [E] (¿Cdo llegaré?)\nDestinado a nunca llegar [Am] (¿Cuándo llegaré?)-\nMe llaman el desaparecido [E] (¿Cuándo llegaré?)\nCuando llega ya se ha ido (¿Cuándo llegaré?)\n[Am] Volando vengo, volando voy [E] (¿Cd llegaré?)\nDeprisa, deprisa a rumbo perdido (¿Cd llegaré?)\n[Am] ¿Cuándo llegaré?...\n"
  },
  {
    "id": "despacito",
    "title": "Despacito",
    "artist": "Luis Fonsi",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "reggaeton",
      "pop latino",
      "éxito"
    ],
    "file": "canciones/despacito.md",
    "content": "---\ntitle: \"Despacito\"\nartist: \"Luis Fonsi\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"reggaeton\", \"pop latino\", \"éxito\"]\n---\n\n## Intro\n[Am] [F] [C] [G]\n\n[Am] Sí, sabes que ya llevo un [F] rato mirándote\nTengo que bai[C]lar contigo [G] hoy.\n[Am] Vi, que tu mirada ya [F] estaba llamándome\nMuéstrame el ca[C]mino que yo [G] voy\n[Am] Tú, tú eres el imán y [F] yo soy el metal\nMe voy acer[C]cando y voy armando el [G] plan\nSolo con pen[Am]sarlo se acelera el [F] pulso, ya\n[C] Ya me estás gustando más de lo nor[G]mal\nTodos mis sen[Am]tidos van pidiendo [F] más\nEsto hay que to[C]marlo sin ningún a[G]puro\n\n[Am] Pasito a pasito, suave [F] suavecito\nNos vamos pe[C]gando poquito a po[G]quito\nCuando tú me [Am] besas con esa des[F]treza\nVeo que eres ma[C]licia con delica[G]deza\n[Am] Pasito a pasito, suave [F] suavecito\nNos vamos pe[C]gando, poquito a po[G]quito\nY es que esa be[Am]lleza es un rompeca[F]bezas,\nPero pa' mon[C]tarlo aquí tengo la [G] pieza\n\n[Am] Despacito…\nQuiero respirar tu [F] cuello despacito\nDeja que te diga [C] cosas al oído\nPara que te a[G]cuerdes si no estás conmigo\n[Am] Despacito…\nQuiero desnudarte a [F] besos despacito\nFirmar las pa[C]redes de tu laberinto\nY hacer de tu [G] cuerpo todo un manuscrito\nQuiero ver bai[Am]lar tu pelo, quiero ser tu [F] ritmo\nQue le enseñes a mi [C] boca tus lugares fa[G]voritos\n\n[Am] Despacito…\nQuiero respirar tu [F] cuello despacito\nDeja que te diga [C] cosas al oído\nPara que te a[G]cuerdes si no estás conmigo\n[Am] Despacito…\nQuiero desnudarte a [F] besos despacito\nFirmar las pa[C]redes de tu laberinto\nY hacer de tu [G] cuerpo todo un manuscrito\nQuiero ver bai[Am]lar tu pelo, quiero ser tu [F] ritmo\nQue le enseñes a mi [C] boca tus lugares fa[G]voritos\n\n[Am] Déjame sobrepa[F]sar tus zonas de peligro\n[C] Hasta provocar tus gritos\n[G] Y que olvides tu apellido\n\n[Am] Déjame sobrepa[F]sar tus zonas de peligro\n[C] Hasta provocar tus gritos\n[G] Y que olvides tu apellido\n\n[Am] Si te pido un beso ven dámelo\n[F] Yo sé que estás pensándolo,\n[C] Llevo tiempo intentándolo,\n[G] Mami esto es dando y dándolo\n[Am] Sabes que tu corazón conmigo te hace bam [F] bam\nSabes que esa beba ta buscando de mi [C] bam bam [G]\n[Am] Ven prueba de mi boca para ver cómo te [F] sabe\nQuiero quiero quiero ver, cuánto [C] amor a ti te [G] cabe\n[Am] Yo no tengo prisa, yo me quiero dar el [F] viaje\nEmpezamos [C] lento, después sal[G]vaje\n\n[Am] Despacito,\nVamos a hacerlo en una [F] playa en Puerto Rico\nHasta que las [C] olas griten \"Ay, bendito\"\n[G] Para que mi sello se quede contigo\n[Am] Pasito a pasito, suave [F] suavecito\nNos vamos pe[C]gando, poquito a po[G]quito\nQue le enseñes a mi [Am] boca tus lugares fa[F]voritos\n\n[Am] Pasito a pasito, suave [F] suavecito\nNos vamos pe[C]gando, poquito a po[G]quito\nHasta provocar tus [Am] gritos\nY que olvides tu ape[F]llido… Despa[C]cito [G]\n"
  },
  {
    "id": "despierta-mejicano",
    "title": "Despierta mejicano",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/despierta-mejicano.md",
    "content": "---\ntitle: \"Despierta mejicano\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D7]-[G]-[D]-[A]-[D]\nDESPIERTA, DULCE AMOR DE MI [A] VIDA,\n[Em] DESPIERTA, [A] SI TE ENCUENTRAS [D] DORMIDA.\n## Verso 1\nESCUCHA MI VOZ\nVIBRAR BAJO TU [A] VENTANA,\nCON ESTA [Em] CANCION\nTE [A] VENGO A ENTREGAR EL [D] ALMA.\nPERDONA SI INTERRUMPO [D7] TU [G] SUEÑO,\nPERO NO PUDE [D] MAS\nY ESTA NOCHE TE VENGO A [A] DECIR\nTE [D] QUIERO.\n[D]-[A]-[Em]-[A]-[D]\nESCUCHA MI VOZ...\nPERDONA SI...\nTE QUIERO,TE [A#] [C] ADORO, [D] [A] MI AMOR.\n"
  },
  {
    "id": "despierta",
    "title": "Despierta",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/despierta.md",
    "content": "---\ntitle: \"Despierta\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nDESPIERTA NIÑA [D] DESPIERTA\nDESPIERTA SI ESTAS [Em] DORMIDA\nY ESCUCHA LAS [A] DULCES NOTAS\nQUE CANTA LA ESTUDIANTINA [D] (BIS)\nSAL NIÑA AL [A] BALCON\nY OIRAS NUESTRAS [D] CANCIONES\nQUE SALEN DEL FONDO DEL [A] ALMA\nY ALEGRAN LOS CORAZONES [D] (BIS)\nDEBAJO DE [D] TU VENTANA\nHAY UN LINDO [A] MIRADOR\n## Verso 1\nDONDE SE PARA LA TUNA\nDETENIDA POR TU [D] AMOR\nYA SE QUE ESTAS EN EL LECHO\nPERO QUE NO DUERMES [A] NO\nYA SE QUE ESTAS ESCUCHANDO\nLAS NOTAS DE MI [D] CANCION\nNO VAYAS, NO VAYAS\nDONDE LA MAR SE [G] AGITA\nQUE SI DULCE ES LA [D] BRISA\nMAS DULCE [A] SERA EL AMOR [D] (BIS)\n"
  },
  {
    "id": "deux-guitares",
    "title": "Deux guitares",
    "artist": "Charles Aznavour",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico"
    ],
    "file": "canciones/deux-guitares.md",
    "content": "---\ntitle: \"Deux guitares\"\nartist: \"Charles Aznavour\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\"]\n---\n\n## Verso 1\n[Dm] [Am] [E] [F]/ [Dm] [Am] [E] [Am] (2)\nDeux tziganes sans répit, grattent leur guitare\nRanimant du fond des nuits, toute ma mémoire.\nSans savoir que roule en moi, un flot de détresse.\nFont renaître sous leurs doigts ma folle jeunesse.\n\nEkh ras, yicho ras yicho mnoga, mnoga ras (2)\n\nJouez tziganes, jouez pour moi, avec plus de flamme\nAfin de couvrir la voix qui dit à mon âme.\nOù as-tu mal, pourquoi as-tu mal ? Ah, t'as mal à la tête\nMais bois un peu moins aujourd'hui,\nTu boiras plus demain et encore plus après-demain\n\nEkh ras yicho ras yicho mnoga, mnoga ras (2)\n\nJe veux rire et veux chanter,   et soûler ma peine\nPour oublier le passé, qu'avec moi je traîne, allez\nApportez-moi du vin fort, car le vin délivre\nOh versez, versez-m'en encore\nPour que je m'enivre\n\nEkh ras yicho ras yicho mnoga, mnoga ras (2)\n\nDeux guitares en ma pensé jettent un trouble immense\nM'expliquant la vanité, de notre existence\nQue vivons-nous, pourquoi vivons-nous ? Quelle est la raison d’être ?\nTu es vivant aujourd'hui, tu seras mort demain et encore plus après-demain, lalala\n\nEkh ras yicho ras yicho mnoga, mnoga ras (2)\n\nQuand je serai ivre-mort, faible et lamentable eh\nEt que vous verrez mon corps rouler sous la table, alors,\nAlors vous pourrez cesser vos chants qui résonnent, mais\nEn attendant jouez, jouez, j'ordonne\n\nEkh ras yicho ras yicho mnoga, mnoga ras (2)\n"
  },
  {
    "id": "dime-lole-y-manuel",
    "title": "Dime",
    "artist": "Lole y Manuel",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "flamenco",
      "nuevo flamenco",
      "poético"
    ],
    "file": "canciones/dime-lole-y-manuel.md",
    "content": "---\ntitle: \"Dime\"\nartist: \"Lole y Manuel\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"flamenco\", \"nuevo flamenco\", \"poético\"]\n---\n\n## Verso 1\nDi… [Am] dime… si has men[Dm]tido alguna [E] vez [Am]\nY [A7] dime si cuando lo hiciste\nSen[Dm]tiste vergüenza de [E] ser embustero.\n\n[Dm] Dime, [E] dime, dime…\nSi has odiado alguna vez\nA [Am] quien hiciste creer un cariño de verdad,\n[Dm] Dime [E] .... [Am]\n\nSi [A7] sientes tu corazón, como en sí mismo\nEl [Dm] dolor de tus her[E]manos.\n\n[Dm] Dime, [E] dime, dime, si has cor[Am]tado alguna flor\nSin [Dm] que tem[E]blaran tus [Am] manos.\n\n[Dm] Dime…. [E] si de ver[Am]dad crees en [A7] Dios\nComo [Dm] crees en el fuego [E] cuando te quema.\n\n[Dm] Dime, [E] dime, dime... Si es el cielo tu ilusión\nO [Am] es la ver[Dm]dad en la [E] Tierra, [Am] dime ...\n\nA cada cosa, sí o no, y entonces sabré yo\nSi [A7] eres mi sueño. [Dm] [E] Dime, dime, dime, dime\nA cada cosa, sí o no, y entonces sabré yo [Am]\n"
  },
  {
    "id": "dins-la-fosca-tot-d-una",
    "title": "Dins la fosca tot d'una",
    "artist": "Popular",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "catalán",
      "popular",
      "tradicional"
    ],
    "file": "canciones/dins-la-fosca-tot-d-una.md",
    "content": "---\ntitle: \"Dins la fosca tot d'una\"\nartist: \"Popular\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"catalán\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\n[D] [A7]\nDins la fosca tot d’uma,\nSobre el tronc d’um vell pi,\nS’enfilava la lluna com el punt d’una i,\nBal.larà, diria, bal.larà dirà (2)\n"
  },
  {
    "id": "donde-habita-el-olvido",
    "title": "Donde habita el olvido",
    "artist": "Joaquín Sabina",
    "key": "Am7",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "acústico",
      "español"
    ],
    "file": "canciones/donde-habita-el-olvido.md",
    "content": "---\ntitle: \"Donde habita el olvido\"\nartist: \"Joaquín Sabina\"\nkey: \"Am7\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"acústico\", \"español\"]\n---\n\n## Intro\n[Am7] [G] [Am] [G] [Am] [G] [Am]\n\n[Am] Cuando se desper[G]tó, no recor[Am]daba nada de la [G] noche ante[Am]rior,\n\"Dema[G]siadas cervezas\", [Am] dijo, al ver mi ca[G]beza, al lado de la [Am] suya, en la almo[G]hada...\nY la be[Dm7]sé otra vez, pero [F] ya no era ayer, sino ma[E]ñana,\nY un inso[Am]lente sol, [Dm7] como un ladrón en[F]tró, por la ven[E]tana\n\n[Am] El día que lle[G]gó, tenía o[Am]jeras malvas y [G] barro en el ta[Am]cón,\nDes[G]nudos, pero ex[Am]traños, nos vio, roto el en[G]gaño de la noche, la [Am] cruda luz del [G] alba.\nEra la [Dm7] hora de huir y se [F] fue, sin decir, “llámame un [E] día\",\nDesde el bal[Am]cón la vi, per[Dm7]derse en el tra[F]jín de la Gran [E] Vía\n\n[Am] Y la vida si[Dm]guió, como [F] siguen las cosas que no [G] tienen mucho sentido,\n[Am] Una vez me con[Dm]tó, un a[G]migo común, que la [Am] vio, donde habita el olvido. [Am7] [G]\n\n[Am] La pupila archi[G]vó un se[Am]máforo rojo, una [G] mochila, un Peu[Am]geot,\nY a[G]quellos ojos [Am] miopes, y la sangre al ga[G]lope por mis venas y una [Am] nube de a[G]rena,\nDentro del [Dm7] corazón, y esta [F] racha de amor sin ape[E]tito.\nLos [Am] besos que per[Dm7]dí, por no [F] saber decir: \"te nece[E]sito\".\n\n[Am] Y la vida si[Dm]guió, como [F] siguen las cosas que no [G] tienen mucho sentido,\n[Am] Una vez me con[Dm]tó, un a[G]migo común, que la [Am] vio, donde habita el olvido.\n[G] Donde habita el ol[Am7]vido, [G] donde habita el ol[Am]vido\n"
  },
  {
    "id": "dont-look-back-in-anger",
    "title": "Don't Look Back In Anger",
    "artist": "Oasis",
    "key": "C",
    "capo": 0,
    "tempo": 84,
    "tags": [
      "rock",
      "90s",
      "britpop",
      "himno"
    ],
    "file": "canciones/dont-look-back-in-anger.md",
    "content": "---\ntitle: \"Don't Look Back In Anger\"\nartist: \"Oasis\"\nkey: \"C\"\ncapo: 0\ntempo: 84\ntags: [\"rock\", \"90s\", \"britpop\", \"himno\"]\n---\n\n## Intro\n[C] [F] [C] [F]\n\n## Verso 1\n[C] Slip inside the [G] eye of your [Am] mind\nDon't you [E7] know you might [F] find\n[G] A better place to [C] play [Am] [G]\n[C] You said that [G] you'd never [Am] been\nAll the [E7] things that you've [F] seen\n[G] Will slowly fade a[C]way [Am] [G]\n\n## Pre-Coro\n[F] So I start a revo[Fm]lution from my [C] bed\n'Cause you [F] said the brains I [Fm] had went to my [C] head\n[F] Step outside, the [Fm] summertime's in [C] bloom\n[G] Stand up beside the fireplace\n[E7/G#] Take that look from off your face\n'Cause [Am] you ain't ever [G] gonna burn my [F] heart out [G]\n\n## Coro\n[C] And [G] so Sally can [Am] wait\nShe [E7] knows it's too [F] late\nAs we're [G] walking on [C] by [Am] [G]\nHer [C] soul [G] slides a[Am]way\n[E7] But don't look [F] back in anger\n[G] I heard you [C] say [G] [Am] [E7] [F] [G] [C]\n\n## Verso 2\n[C] Take me to the [G] place where you [Am] go\nWhere [E7] nobody [F] knows\nIf it's [G] night or [C] day [Am] [G]\n[C] Please don't put your [G] life in the [Am] hands\nOf a [E7] rock and roll [F] band\nWho'll [G] throw it all a[C]way [Am] [G]\n\n## Pre-Coro\n[F] Gonna start a revo[Fm]lution from my [C] bed\n'Cause you [F] said the brains I [Fm] had went to my [C] head\n[F] Step outside, 'cause the [Fm] summertime's in [C] bloom\n[G] Stand up beside the fireplace\n[E7/G#] Take that look from off your face\n'Cause [Am] you ain't ever [G] gonna burn my [F] heart out [G]\n\n## Coro Final\n[C] And [G] so Sally can [Am] wait\nShe [E7] knows it's too [F] late\nAs we're [G] walking on [C] by [Am] [G]\nHer [C] soul [G] slides a[Am]way\n[E7] But don't look [F] back in anger\nDon't look [Fm] back in anger\nI heard you [C] say... [G] [Am] [E7] [F] [G] [C]\n"
  },
  {
    "id": "dormido-entre-rosas",
    "title": "Dormido entre rosas",
    "artist": "Carlos Cano",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "copla",
      "pasodoble",
      "andaluz"
    ],
    "file": "canciones/dormido-entre-rosas.md",
    "content": "---\ntitle: \"Dormido entre rosas\"\nartist: \"Carlos Cano\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"copla\", \"pasodoble\", \"andaluz\"]\n---\n\n## Intro\n[Am] [E] [Am] [G] [C]\n\n## Verso 1\n[Am] Dormido entre rosas y encajes de hilo, so[G]ñando en los lirios que vienen del [C] sur,\n[E] Buscando en la noche los claveles [Am] fríos, del a[E]mor prohibido, vive el anda[Am]luz.\nSom[Am]brero en los ojos, pañuelo esmeralda, [G] fuego en las pestañas, menudo va[C]lor,\n[E] Quedó en el olvido tal vez las ra[Am]zones, aquel [E] pasodoble que en Madrid can[Am]tó.\n\n[G] Cuentan que en las noches de luna de [C] mayo, entre los mal[E]vados de la oscuri[Am]dad,\nSe pinta los [G] ojos, se muerde los [C] labios y aba[E]nico en mano, se [E7] pone a can[Am]tar:\n\n## Coro\n¡Ay [E] rosas! Málaga [Am] bella, biz[F]nagas de mi pa[E]sión,\nDonde yo apren[E7]dí a querer, donde cono[Am]cí el amor.\n¡Ay [Am] rosas! Málaga [E7] bella, biz[Am]nagas del cora[Dm]zón,\n¿De qué me [E7] sirve volver? Si el a[Am]mor se marchi[E]tó. [Am]\n\n## Verso 2\n[Am] Preguntan las rosas por qué fue al exilio, pre[G]guntan los lirios por qué no vol[C]vió,\n[E] Tan solo la luna y el amargo [Am] vino saben [E] los motivos de su cora[Am]zón.\n[G] Cuentan que por rojo, por republi[C]cano, que an[E]daba enredado con un mili[Am]tar,\nCuatro seño[G]ritos de pistola en [C] mano, sin [E] voz lo dejaron en la madru[Am]gá.\n\n## Coro Final\n¡Ay [E] rosas! Málaga [Am] bella, biz[F]nagas de mi pa[E]sión,\nDonde yo apren[E7]dí a querer, donde cono[Am]cí el amor.\n¡Ay [Am] rosas! Málaga [E7] bella, biz[Am]nagas del cora[Dm]zón,\n¿De qué me [E7] sirve volver? Si el a[Am]mor se marchi[E]tó. [Am]\n"
  },
  {
    "id": "dorogoi-dlinnoyu",
    "title": "Dorogoi Dlinnoyu (Дорогой длинною)",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ruso",
      "tradicional",
      "romance",
      "folk"
    ],
    "file": "canciones/dorogoi-dlinnoyu.md",
    "content": "---\ntitle: \"Dorogoi Dlinnoyu (Дорогой длинною)\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"ruso\", \"tradicional\", \"romance\", \"folk\"]\n---\n\n## Transliteración\n[Am]  [E7]-[Am]    -7 [Dm] [G] [C] [Dm] [Am] [Dm] [E] [Am]\nDarrúgai dlínnayu da nochiu lúnnayu\nDa s pieniei toi, chto vdal litit zveñá.\nDa so starinnaiu, da simistrúnnaiu\nChto pa nacham, tak múchila miñá\n\n[Am] [A7] [Dm]/ [Am] [B7] [E]\nYéjali na troiki s bubientsami\nA vdalí mielkali, agañki\nEj, kagda by mie, tiepier za vami\nDushu by razvieyat at taskí\n\n[Am]  [E7]-[Am]    -7 [Dm] [G] [C] [Dm] [Am] [Dm] [E] [Am]\nDarrúgai dlínnayu da nochiu lúnnayu\nDa s pieniei toi, chto vdal litit zveñá.\nDa so starinnaiu, da simistrúnnaiu\nChto pa nacham, tak múchila miñá\n\n## Original\n[Am] -[E7]-[Am] [Dm] [G7] [C] [Dm] [Am] [Dm] [E] [Am]\nДорогой длинною, да ночью лунною,\nДа с песней той, Что в даль летит, звеня.\nДа со старинною, да семиструнною,\nЧто по ночам так мучила меня.\n\n[Am] [Dm] [Am] [E7]\nЕхали на тройке с бубенцами,\nА вдали мелькали огоньки.\nЭх, когда бы мне теперь за вами,\nДушу бы развеять от тоски!\n"
  },
  {
    "id": "dos-palomitas",
    "title": "Dos palomitas",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/dos-palomitas.md",
    "content": "---\ntitle: \"Dos palomitas\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nDOS\nDOS PALOMITAS SE LAMENTABAN (A CAPPELL\n(AD LIBITUM)\nLLORANDO, (A CAPPELLA) (AD LIBITUM)\nY UNA A LA OTRA SE CONSOLABAN (A CAPPEL\n(AD LIBITUM)\nDICIENDO. (A CAPPELLA) (AD LIBITUM)\nDOS PALOMITAS...... (A CAPPELLA)\nQUIEN TE HA CORTADO TUS BELLAS ALAS,\nCAPPELLA)\nPALOMA, (A CAPPELLA)\nO ALGUN FALSARIO HA SORPRENDIDO\nCAPPELLA)\nTU VUELO. (A CAPPELLA)\n[Em]-[G]-[C]-[D7]-[G] [G]-[Em]-[Em]-[B7]-[Em] (BI\n[Em] LA, LA, [Em] [B7] [Em] [Em] [G] [G] [D7] [C] [G] LA,...\n[Em] QUIEN TE HA CORTADO TUS [G] BELLAS ALAS,\n[G] [D7] [C] PALOMA,\n[G] ALGUN FALSARIO HA [Em] SORPRENDIDO\nPALOMITAS\n[Em] TU [Em] [B7] VUELO.\n[C] AY, [D7] AY, [G] AY,\n[G] [D7] [C] PALOMA,\n[G] O ALGUN FALSARIO HA [Em] SORPRENDIDO\n[Em] TU [Em] [B7] VUELO.\n(A\n[B7]-[Em] (ter)-[G]-[C]-[D7]-[G] [G]-[Em]-[Em]-[B7]-\n[Em]\n(A [Em] DOS PALOMITAS SE [G] LAMENTABAN\n[G] [D7] [C] LLORANDO,\n[G] Y UNA A LA OTRA [Em] SE CONSOLABAN\nS) [Em] [B7] [Em] DICIENDO.\n[Em] QUIEN TE HA...\n[C] AY, [D7] AY, [G] AY,\n[G] [D7] [C] PALOMA,\n[G] O ALGUN FALSARIO HA [Em] SORPRENDIDO\nTU VUELO. (A CAPPELA) (AD LIBITUM)\n"
  },
  {
    "id": "dos-puntas",
    "title": "Dos puntas",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/dos-puntas.md",
    "content": "---\ntitle: \"Dos puntas\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nD\n[G7]-[C]-[G7]-[F]-[G]-DO(BIS)\nCUANDO PA' CHILE ME [G7] VOY\nCRUZANDO [F] LA [G] CORDILLERA [C] (BIS).\nLATE EL CORAZON [G7] CONTENTO\n[F] UNA CHILENA [G] ME [C] ESPERA (BIS).\nY CUANDO VUELVO DE [G7] CHILE\nENTRE [G] [F] CERROS Y QUEBRADAS [C] (BIS\nLATE EL CORAZON [G7] CONTENTO\n[F] PUES ME ESPERA [G] UNA CUYANA [C] (BI\n[D] VIVA LA CHICHA Y EL [G] VINO,\n[D]                       [G]\n[G] VIVA [F#] LA CUECA Y LA SAMBA.\n[F] DOS PUNTAS [G] TIENE EL [C] CAMINO\n[G]\n[C] Y EN LAS DOS ALGUIEN\nAGUARDA (BIS).\nOS PUNTAS\n[G7]-[C]-[G7]-[F]-[G]-[C] (bis)\nYO BAILO LA CUECA EN [G7] CHILE,\nEN [F] CUYO BAILO [G] LA [C] SAMBA (BIS).\nEN CHILE CON LA [G7] CHILENA\n[F] EN CUYO [G] CON LA [C] CUYANA (BIS )\n[G7] VIDA TRISTE, VIDA ALEGRE\nES [F] LA VIDA [G] DEL [C] ARRIERO (BIS).\n).                               SOL7\nPENITAS EN EL CAMINO,\n[F] RISAS AL [G] FIN DEL [C] SENDERO (BIS).\nS).\n[D] VIVA LA CHICHA...\n[F] DOS PUNTAS [G] TIENE EL [C] CAMINO\n[G7]\n[C] Y EN LAS DOS ALGUIEN ME\n7 AGUARDA.\nME\n"
  },
  {
    "id": "dvye-guitary",
    "title": "Dvye Guitari / Tsigánochka (Две гитары)",
    "artist": "Popular",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ruso",
      "tradicional",
      "romance",
      "folk"
    ],
    "file": "canciones/dvye-guitary.md",
    "content": "---\ntitle: \"Dvye Guitari / Tsigánochka (Две гитары)\"\nartist: \"Popular\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"ruso\", \"tradicional\", \"romance\", \"folk\"]\n---\n\n## Transliteración\n[Dm] [Am] [E7] [Am]\nEj ras, yisho ras, yisho mnoga mnoga ras (2)\n\n[Dm] [Am] [E] [F]/ [Dm] [Am] [E] [Am] [A7]\nDvié guitary zasvienief, zhalobna zanyli\nSdietsva pamiatnyi napief “Drug moi, eta ty-li?”\n\n[Dm] [Am] [E7] [Am]\nEj ras, yisho ras, yisho mnoga mnoga ras (2)\n\n[Dm] [Am] [E] [F]/ [Dm] [Am] [E] [Am] [A7]\nPagavari jot ty sa mnoi, guitara simistrúnnaya\nFsia dushá palna taskoi, a noch takaya lunnaya\n\n[Dm] [Am] [E7] [Am]\nEj ras, yisho ras, yisho mnoga mnoga ras (2)\n\n[Dm] [Am] [E] [F]/ [Dm] [Am] [E] [Am] [A7]\nChibiriak moi chibiriak chibiriashichka\nS galubymi ty glazami, maya dushechka\n\n[Dm] [Am] [E7] [Am]\nEj ras, yisho ras, yisho mnoga mnoga ras (2)\n[Dm] [Am] [E] [F]/ [Dm] [Am] [E] [Am] [A7]\nChibiriak moi, chibiriak chibiriashichka\nPotirial tibiá naviek, maya dushechka\n\n## Original\n[Dm]     [Am]         [E7]               [Am]\nЭх раз ещё раз, ещё много много раз (2)\n\n[Dm]            [Am]\nДве гитары зазвенев\n[E]                [F]\nЖалобно заныли.\n[Dm]                     [Am]\nС детства памятный напев,\n[E]                  [Am] [A7]\nдруг мой, это ты-ли?\n\n[Dm]     [Am]         [E7]               [Am]\nЭх раз ещё раз, ещё много много раз (2)\n\n[Dm]                   [Am]\nПоговори хоть, ты со мной,\n[E]                  [F]\nГитара семиструнная!\n[Dm]                [Am]\nВся душа полна тоской,\n[E]                  [Am] [A7]\nА ночь такая лунная!\n\n[Dm]     [Am]         [E7]               [Am]\nЭх раз ещё раз, ещё много много раз (2)\n\n*Чибиряк, чибиряк, чибиряшечка,\nС голубыми ты глазами, моя душечка!\n\nСибиряк мой сиберяк сибиряшечка.\nПотерял тебя навек, моя душечка.\n"
  },
  {
    "id": "ekdromi",
    "title": "Ekdromi (Εκδρομή)",
    "artist": "Michalis Hatzigiannis",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "griego",
      "pop",
      "balada"
    ],
    "file": "canciones/ekdromi.md",
    "content": "---\ntitle: \"Ekdromi (Εκδρομή)\"\nartist: \"Michalis Hatzigiannis\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"griego\", \"pop\", \"balada\"]\n---\n\n## Intro\n[Dm]  [Am]  [Gm]  [Dm](2)\n\n## Verso 1\n[Dm]                         [A]          [Dm]\nΜου έχεις τάξει, μια εκδρομή\n[F]                   [Gm]             [A]           [Dm]\nΜα είναι για μας η κάθε μέρα βροχή\n[Dm]                              [A]              [Dm]\nΜ' έχει κουράσει, αυτή η διαδρομή\n[Gm]                    [A]        [Dm]\nΈνα τοπίο όλο όχι και μη\n\n[Gm]                [C]\nΚι είναι η πόρτα, κλειστή\n[Gm]\nΌμως για μένα ήσουν πάντα\n[A]         [Dm]\nΜια πληγή ανοιχτή\n[Gm]               [C]\nΜα που ξέρεις, μπορεί\n[Gm]\nΝα ταξιδέψουμε μια μέρα\n[A]        [Dm]\nΉ μια νύχτα μαζί\n\n[Dm]                              [Am]\nΘα 'θελα ξανά να με θες\n[Gm]         [Am]          [Dm]\nθα 'θελα αέρας να γίνεις\n[Bb]                      [C]                  [F]\nΝα περνάω τις νύχτες που καις\n[Gm]             [Am]             [Dm]\nΤο πουκάμισό μου ν' ανοίγεις\n[Gm]             [Am]             [Dm]\nΤο πουκάμισό μου ν' ανοίγεις\n\n[Dm]   [Am]\n[Gm]   [Am]   [Dm]\n[Bb]   [C]    [F]\n[Gm]   [Am]   [Dm]\n[Gm]   [Am]   [Dm]\n\n[Dm]                            [A]           [Dm]\nΔεν είναι η αγάπη, σαν εκδρομή\n[F]             [Gm]                      [A]     [Dm]\nΕίναι μια μάχη που 'χει και νικητή\n[Dm]                              [A]             [Dm]\nΜα τι απ' τα δύο, πονάει πιο πολύ;\n[Gm]                         [A]         [Dm]\nΗ μοναξιά πονάει ή η επαφή;\n\n[Gm]               [C]\nΜα που ξέρεις, μπορεί\n[Gm]                                     [A]         [Dm]\nνα ταξιδέψουμε μια μέρα ή μια νύχτα μαζί\n[Gm]                [C]\nΚι είναι η πόρτα, κλειστή\n[Gm]\nΌμως για μένα ήσουν πάντα\n[A]         [Dm]\nΜια πληγή ανοιχτή\n\n[Dm]                              [Am]\nΘα 'θελα ξανά να με θες\n[Gm]         [Am]          [Dm]\nθα 'θελα αέρας να γίνεις\n[Bb]                      [C]                  [F]\nΝα περνάω τις νύχτες που καις\n[Gm]             [Am]             [Dm]\nΤο πουκάμισό μου ν' ανοίγεις\n\n[Dm]                                        [Am]\nΝα 'μαι φάντασμα στη σιωπή,\n[Gm]                  [Am]           [Dm]\nνα 'σαι όλα αυτά που φοβάμαι\n[Bb]                  [C]         [F]\nΚι ύστερα μ' ένα φιλί\n[Gm]                   [Am]             [Dm]\nΜες στα χέρια σου να κοιμάμαι (4)\n"
  },
  {
    "id": "el-andariego",
    "title": "El andariego",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-andariego.md",
    "content": "---\ntitle: \"El andariego\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[A7],[Dm],[A7],[Dm],[D7],[Gm],[Dm],[A7],[Dm]\nYo que fui del [D7] amor ave de [C7] [Gm] paso\nyo que fui mariposa de mil [A#] [F] flores\nhoy siento la nostalgia [D7] de tus [Gm] brazos\nde aquellos tus [Dm] abrazos, [A#] de aquellos tus [A7] amores.\nNi cadenas, ni [D7] lagrimas me [C7] [Gm] ataron\nmas hoy siento la calma y el [A#] [F] sosiego\nperdona mi [D7] tardanza, te lo [Gm] ruego\nperdona al [Dm] andariego [C] que te [A#] ofrece [A7] el [Dm] corazón.\nHay [Dm] ausencias que [C7] triunfa\n[F] y la nuestra triunfó\namémonos [A7] ahora con la paz\nque en otro [Dm] tiempo nos falto.\nY cuando yo me [Gm] muera ni luz ni llanto\nni [C7] luto ni nada [F] más\n[D7] AY, JUNTO A [Gm] MI CRUZ [A7] ... yo solo [Dm] quiero paz\nSolo tu, [A7] corazón, si recuerdas [Dm] mi amor\nUna [Gm] lagrima [C7] derramé por [F] ultima vez\ny en [G] silencio [C7] dirás una [D7] [F] plegaria\ny por [Gm] Dios... [A7] olvídame [Dm] después\nMUSICAL\nSolo tu, [A7] corazón, si recuerdas [Dm] mi amor...\n"
  },
  {
    "id": "el-beso",
    "title": "El beso",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-beso.md",
    "content": "---\ntitle: \"El beso\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n(ENTRADA EN [E]\nEN [B7] ESPAÑA BENDITA [E] TIERRA LAm-SI7\n## Verso 1\nSI7                                MIPERO UN BESO DE AMOR\nDONDE PUSO SU TRONO EL AMOR                                              MI-SI7-\nDO#mNO [E] [G#] [F#m] SE LO DAN A CUALQUIERA.\nSOLO EN ELLA        EL BESO\nENCIERRA\nALEGRIA, [A] SENTIDO [B7] Y [E] [B7] [A] [Em] [Am] [E] [Em] [B7] [Em] [E] VALOR.(BIS)\nLAm LAmES TAN NOBLE YO LE [E] [B7] ASEGURO\nLA ESPAÑOLA CUANDO BESA                             SI7\nDO     DO         SI7MI\nES QUE BESA DE VERDADQUE HA DE CAUSARLE MAYOR\nLAm               LAmEMOCION\nY A NINGUNA LE INTERESAEL BESO (CONTINUACION)\n[C] BESAR CON [B7] [C] FRIVOLIDAD. FA#m-SOL#\nMIm ESE BESO TAN NOBLE [C#] Y PURO\n[B7] EL BESO, EL BESO, EL BESO EN QUE [A] LLEVAMOS EN [B7] EL [E] CORAZON.\nESPAÑA\nRE7 SOLLA [Em] ESPAÑOLA...\nLO LLEVAAA LA HEMBRAAA MUY\nDENTROOO DEL ALMA.                          MIm\n[Am] MImEL [B7] [B7] BESO, EL BESO, EL BESO EN\nLE PUEDES DAR UN BESO EN LA ESPAÑA\nMANO                                   MIm          RE7\n[Am] DOSE [G] [B7] DA SIII SE QUIEREEE CON EL\nO PUEDES DARLE UN BESO DE NOOO SE ENGAÑA.\nHERMANO\nY ASI [Am] LA BESARAS [Am] CUANDO [Em] QUIERASLE PUEDES DAR UN BESO...\n"
  },
  {
    "id": "el-burro-parrandero",
    "title": "El burro parrandero",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-burro-parrandero.md",
    "content": "---\ntitle: \"El burro parrandero\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[E] Yo tengo en mi casa un burro que le [F#7] gusta [B7] parrandear\ny cuando [A] ve a su burrita [E] le invita el [B7] mismo a [E] pasear\ny cuando [A] ve a su burrita [E] le invita el [B7] mismo a [E] pasear\nM :a [A] pasear, a [E] pasear ; la invita el [B7] mismo a [E] pasear\n## Verso 1\nB : la invita, la invita el mismo a pasear\nA :a pasear, a pasear ; la invita a pasear\nMUSICA 4\nSe escapa de madrugada con el cuatro y el tambor\ny a su burrita le canta con alegría y sabor\ny a su burrita le canta con alegría y sabor\nM :y sabor, y sabor ; con alegría y sabor\nB :y sabor, y sabor  alegría y sabor\nA:y sabor, y sabor  alegría y sabor\nMUSICA 2\nMi burro se da una fama de burro muy ricachón\nle gusta dormir en cama y comer en comedor\nle gusta dormir en cama y comer\nM :comedor, comedor ; y comer en comedor\nB :y comer, y comer en comedor\nA :comedor, comedor ; comer en comedor\nMUSICA 4\nMi burro entre la parranda no tiene comparación\nle encanta la serenata y una botella de ron\nle encanta la serenata y una botella de ron\nM :y de ron, y de ron ; una botella de ron\nB :y de ron, y de ron ; la botella de ron\nA:y de ron, y de ron ; la botella de ron\nMUSICA 2\nSi mi burro se me muere por dios me pongo a llorar\notro burro parrandero donde lo voy a encontrar\notro burro parrandero donde lo voy a encontrar\nM :a encontrar, a encontrar ; donde lo voy a encontrar\nB :donde lo, donde lo voy a encontrar\nA :a encontrar, a encontrar ; donde lo voy a encontrar\n3 veces y final\nCANDOMBE PARA JOSÉ\n"
  },
  {
    "id": "el-chotis-del-feo",
    "title": "El chotis del feo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-chotis-del-feo.md",
    "content": "---\ntitle: \"El chotis del feo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Intro\nTodos los feos conquistan las chicas más guapas,\nAgustín Lara y un tal Sinatra.\nEn cambio yo que nací; un pollo pera,\nAquí; me tengo la lengua de fuera.\nHe visto gordos y flacos usar mi talento,\nMuy del bracete de un monumento.\nAy yo quisiera ser feo,\nPara lucir en la calle una buena gachí;.\nYo voy a buscar un cirujano especialista en lo facial,\nQue me cambie a mí; este perfil que tengo tan angelical.\nCon mi nueva faz entonces sí; podré; lucir supergachís,\nY las mujeres dirán que soy un Adonis,\nCuando les baile en un ladrillo este chotis.\n## Instrumental\nYo voy a buscar un cirujano especialista en lo facial,\nQue me cambie a mí; este perfil que tengo tan angelical.\nCon mi nueva faz entonces sí; podré; lucir supergachís,\nY las mujeres dirán que soy un Adonis\nCuando les baile en un ladrillo este chotis.\n"
  },
  {
    "id": "el-cine",
    "title": "El cine",
    "artist": "Mecano",
    "key": "Bm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "80s",
      "español"
    ],
    "file": "canciones/el-cine.md",
    "content": "---\ntitle: \"El cine\"\nartist: \"Mecano\"\nkey: \"Bm\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"80s\", \"español\"]\n---\n\n## Intro\n[Bm] [E] [A]\n\nUh, uh, uh (2)\n\n[Em] La cola de esta [D] noche no tiene final,\n[C] Dos horas con[D]fiando que no colgarán\n[Em] Dichoso cartelito de com[C]pleto está el lo[D]cal\n[Em] Logré cruzar la [D] puerta diez duritos van,\n[C] No me ponga de[D]lante, ni tampoco detrás,\n[Em] Eterno en la pantalla está el “vi[C]site nuestro [D] bar”\n\n[Em] Las luces se apa[D]garon, esto va a empezar,\n[C] La chica de la an[D]torcha ya ocupó su lugar,\n[Em] Preludio de que algo emo[C]cionante va a pa[D]sar.\n[Em] Sobre la foto [D] fija de una gran ciudad\n[C] Los nombres y ape[D]llidos de los que serán,\n[Em] Actores, directores, pro[C]ductores y de[D]más.\n\n[Em] El ruido de las [D] fábricas al despertar,\n[C] Los olores y co[G]lores de la gran ciudad,\n[Am] Me hicieron sentir que yo [C] estaba allí, que estaba allí.\n[Em] El cuerpo de esa [D] chica que empezó a temblar\n[C] Cuando el prota[G]gonista la intentó besar\n[Am] Me hicieron sentir que yo [C] estaba allí, [C] que era feliz.\n\n[Em] Las primeras es[D]cenas de aproximación\n[C] Consiguen que te [D] metas en la situación\n[Em] Y poco a poco se va des[C]arrollando la ac[D]ción\n[Em] Parece que se ha pro[D]ducido un apagón,\n[C] Silbidos a ca[D]bina, tensa situación,\n[Em] La chica ya estaba des[C]nuda cuando se cor[D]tó.\n[Em] Recuperado el [D] ritmo ya llegó el final,\n[C] Barullo de mur[D]mullos que preguntan que ¿qué tal?\n[Em] Y un desfile de zombis [C] que abandonan el lo[D]cal\n[Em] Durante una hora y [D] media pude ser feliz\n[C] Comiendo choco[D]late y palomitas de maíz,\n[Em] Sintiendo que era yo el que be[C]saba a aquella ac[D]triz\n\n[Em] El ruido de las [D] fábricas al despertar… [C] [G] [Am] [C]\n\n[Am] [F] [G] [Em] [Am]\nOh, oh, oh... Quiero estar junto a ti\n"
  },
  {
    "id": "el-cuarto-de-tula",
    "title": "El cuarto de Tula",
    "artist": "Buena Vista Social Club",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "son cubano",
      "salsa",
      "latino"
    ],
    "file": "canciones/el-cuarto-de-tula.md",
    "content": "---\ntitle: \"El cuarto de Tula\"\nartist: \"Buena Vista Social Club\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"son cubano\", \"salsa\", \"latino\"]\n---\n\n## Intro\n[Am] [G] [F] [E7] (2)\n\n[Am] En el barrio la Ca[G]chimba se ha for[F]mado la corre[E7]dera (2)\n[Am] Allá fueron los bom[G]beros con sus cam[F]panas y sus si[E7]renas (2)\n\n[G7] ¡Ay mamá, [C] ¿qué pasó?! [G7] ¡Ay, mamá! [C] ¿Qué pasó?\n[E7] ¡Ay mamá, [Am] ¿qué pasó?! [E7] ¡Ay, mamá! [Am] ¿Qué pasó?\n\n[Am] En el barrio la Ca[G]chimba se ha for[F]mado la corre[E7]dera (2)\n[Am] Allá fueron los bom[G]beros con sus cam[F]panas y sus si[E7]renas (2)\n\n[G7] ¡Ay mamá, [C] ¿qué pasó?! [G7] ¡Ay, mamá! [C] ¿Qué pasó?\n[E7] ¡Ay mamá, [Am] ¿qué pasó?! [E7] ¡Ay, mamá! [Am] ¿Qué pasó?\n\n[Am] El cuarto de Tula, se co[E7]gió candela.\nSe quedó dor[Am]mida y no apa[E7]gó la vela [Am] (bis)\n\n[Am] Pobrecita Tula, que ha co[E7]gido candela,\nPorque se quedó dormida, y [Am] nunca, apagó la [E7] vela, vela. [Am]\nAy mira, mira, llamen a los bom[E7]beros,\nQue yo creo que Tula lo que [Am] quiere es que le apa[E7]guen el fuego [Am]\nTú, tú, tú eres can[E7]dela, ay que me quemo,\nA[Am]págame la [E7] vela. [Am]\nEl cuarto de Tula se co[E7]gió candela,\nPero yo te lo digo, que la de[Am]jaron con la [E7] lengua fuera. [Am]\nTula está encendida, llama a los bom[E7]beros,\nTú eres can[Am]dela, agita [E7] los cueros. [Am]\nQue venga con mucha can[E7]dela,\nQue el cuarto de [Am] Tula se co[E7]gió candela. [Am]\nFuego, fuego, fuego, [E7] me quemo,\n[Am] Está loco, hay que in[E7]gresarlo. [Am]\n"
  },
  {
    "id": "el-dia-que-yo-me-muera",
    "title": "El día que yo me muera",
    "artist": "Rozalén",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "folklore",
      "español"
    ],
    "file": "canciones/el-dia-que-yo-me-muera.md",
    "content": "---\ntitle: \"El día que yo me muera\"\nartist: \"Rozalén\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"canción de autor\", \"folklore\", \"español\"]\n---\n\n## Intro\n[Am] [Dm] [E] [Am] (x3) [Am] [E]\n\n## Verso 1\n[Am] El día que yo me muera no me corten ni una flor,\nTraigan la plantita entera, pongan un jardín en mi honor.\n[E7] No se le teme a la muerte, que el morir es natural,\n[Am] Se teme más a las cuentas que en el cielo ties que dar.\n[E7] El día que yo me muera no lloren porque me fui,\nAlcen la copa y brinden por todo lo que vi[Am]ví.\n\n## Coro\n[Am] Cuando ya no esté, recuérdame,\n[E7] Y vistan de alegres colores, que me amaron y yo [Am] amé.\n[G7] Que la puerta de casa se quede a[C]bierta,\nY por no tener [G7] pena no pidan per[C]dón.\n[Dm] Que el luto, cuando es sen[Am]tío,\nSe [Dm] lleva en el cora[E7]zón.\n[Dm] Y cada vez que me nombres yo revi[Am]viré,\nDesde [E7] donde esté, te protege[Am]ré.\n\n## Verso 2\n[Am] El día que yo me muera no quiero tu adoración,\nSi no me quisiste en vida, ahórrate la actuación.\nEl día que yo me muera que me entierren en un prao,\nQue mi cuerpo sea alimento pa la hierba del ganao.\n[E7] Qué hermoso será morirse, morirse siendo querido,\nPorque quien amarga es la muerte, cuando la muerte es ol[Am]vido.\n\n## Coro\n[Am] Cuando ya no esté, recuérdame,\n[E7] Y vistan de alegres colores, que me amaron y yo [Am] amé.\n[G7] Que la puerta de casa se quede a[C]bierta,\nY por no tener [G7] pena no pidan per[C]dón.\n[Dm] Que el luto, cuando es sen[Am]tío,\nSe [Dm] lleva en el cora[E7]zón.\n[Dm] Y cada vez que me nombres yo revi[Am]viré,\nDesde [E7] donde esté, te protege[Am]ré.\n\n## Outro\n[Am] (Cuando ya no esté) Me dejan la puerta abierta\n[E7] (Cuando ya no esté) Y se visten de alegres colores\n[Am] (Cuando ya no esté) Y no sientan pena, penita, pena\n[E7] (Cuando ya no esté) Yo os llevo en el [Am] corazón\n"
  },
  {
    "id": "el-gato",
    "title": "El gato",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-gato.md",
    "content": "---\ntitle: \"El gato\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D] ESTANDO EL SEÑOR DON [D] [A] GATO\n[G] SENTADITO EN SU [D] TEJADO,\n## Verso 1\nMARRAMAMIAU, MIAU, MIAU\n[A] SENTADITO EN SU [D] TEJADO\n[D] HA TENIDO LA [D] [A] NOTICIA\n[G] QUE SI QUIERE SER [D] CASADO,\nMARRAMAMIAU, MIAU, MIAU\n[A] QUE SI QUIERE SER [D] CASADO\nCON UNA GATA [D] [A] MORENA\n[G] SOBRINA DEL GATO [D] PARDO,\nMARRAMAMIAU, MIAU, MIAU\n[A] SOBRINA DEL GATO [D] PARDO\nL\n[D] QUE CONTENTO QUE SE HA PUEST\n[G] SE HA CAIDO SE HA [D] MATADO,\nMARRAMAMIAU, MIAU, MIAU\n[A] SE HA CAIDO SE HA [D] MATADO\n[D]-[A]-[D]-[G]-[D]-[A]-[D]\nSE HA ROTO SIETE [D] [A] COSTILLAS\n[G] EL RABO Y EL [D] ESPINAZO,\nMARRAMAMIAU, MIAU, MIAU\n[A] EL RABO Y EL [D] ESPINAZO\n(SABANDEÑOS)\n[A] YA [D] LO LLEVAN A ENTERRAR\n[G] POR LA CALLE DEL [D] PESCADO,\nMARRAMAMIAU, MIAU, MIAU\n[A] POR LA CALLE DEL [D] PESCADO\nAL OLOR DE LAS [D] [A] SARDINAS\n[G] EL GATO HA [D] RESUCITADO,\nMARRAMAMIAU, MIAU, MIAU\n[A] EL GATO HA [D] RESUCITADO\nPOR ESO DICE LA [D] [A] GENTE\nASOL                                    RE\nSIETE VIDAS TIENE UN GATO,\nO\nMARRAMAMIAU, MIAU, MIAU\n[A] SIETE VIDAS TIENE UN [D] GATO\n[D]-[A]-[D]-[G]-[D]-[A]-[D]\nPOR ESO DICE LA [D] [A] GENTE...\n"
  },
  {
    "id": "el-hombre-del-piano",
    "title": "El hombre del piano",
    "artist": "Ana Belén",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "balada",
      "clásico",
      "español"
    ],
    "file": "canciones/el-hombre-del-piano.md",
    "content": "---\ntitle: \"El hombre del piano\"\nartist: \"Ana Belén\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"balada\", \"clásico\", \"español\"]\n---\n\n## Intro\n[E] [C#m] [A] [B7] [E]\n\n## Verso 1\n[E] Esta es la his[C#m]toria de un sábado\nDe no [A] importa qué [B7] mes,\nY de un [E] hombre sen[C#m]tado al piano\nDe no [A] importa qué [B7] viejo ca[E]fé.\nToma el [E] vaso, le [C#m] tiemblan las manos,\nApes[A]tando entre [B7] humo y sudor\nY se a[E]garra a su [C#m] tabla de náufrago\nVol[A]viendo a su e[B7]terna can[E]ción.\n\n## Coro\n[C#m] La, ra la... [B7] [E]\n[C#m] Toca otra vez viejo [B7] perdedor,\nHaces [A] que me sienta [E] bien,\nEs tan [C#m] triste la noche, que [B7] tu canción\nSabe a de[A]rrota y a [B7] miel. [E]\n\n## Verso 2\n[E] Cada vez que el es[C#m]pejo de la pared\nLe de[A]vuelve más [B7] joven la piel\nSe le en[E]cienden los [C#m] ojos y su niñez\nViene a [A] tocar [B7] junto a [E] él.\nPero [E] siempre hay bo[C#m]rrachos con babas\nQue le re[A]cuerdan quién [B7] fue:\nEl más [E] joven ma[C#m]estro al piano\nVen[A]cido por [B7] una mu[E]jer.\n\n## Coro\n[C#m] Larala... [B7] [E]\n[C#m] Toca otra vez viejo [B7] perdedor,\nHaces [A] que me sienta [E] bien,\nEs tan [C#m] triste la noche, que [B7] tu canción\nSabe a de[A]rrota y a [B7] miel. [E]\n\n## Verso 3\n[E] Ella siempre te[C#m]mió echar raíces\nQue pu[A]dieran sus [B7] alas cortar\nY en la [E] jaula me[C#m]tida, la vida se le iba\nY [A] quiso sus [B7] fuerzas pro[E]bar.\nNo la[E]menta que [C#m] dé malos pasos\nAunque [A] nunca de[B7]sea su mal\nPero a [E] ratos con [C#m] furia golpea el piano\nY hay al[A]gunos que le han [B7] visto llo[E]rar.\n\n## Coro\n[C#m] Larala... [B7] [E]\n[C#m] Toca otra vez viejo [B7] perdedor,\nHaces [A] que me sienta [E] bien,\nEs tan [C#m] triste la noche, que [B7] tu canción\nSabe a de[A]rrota y a [B7] miel. [E]\n\n## Interludio\n[E] [C#m] [A] [B7] [E]\n\n## Verso 4\nEl mi[E]crófono [C#m] huele a cerveza\nY el ca[A]lor se po[B7]dría cortar\nSoli[E]tarios os[C#m]curos buscando pareja\nApu[A]rándose un [B7] sábado [E] más.\nHay un [E] hombre afe[C#m]rrado a un piano\nLa emo[A]ción empa[B7]pada en alcohol\nY una [E] voz que le [C#m] dice: pareces cansado\nY [A] aún, no ha sa[B7]lido el [E] sol.\n\n## Coro\n[C#m] Larala... [B7] [E]\n[C#m] Toca otra vez viejo [B7] perdedor,\nHaces [A] que me sienta [E] bien,\nEs tan [C#m] triste la noche, que [B7] tu canción\nSabe a de[A]rrota y a [B7] miel. [E]\n"
  },
  {
    "id": "el-lado-oscuro",
    "title": "El lado oscuro",
    "artist": "Jarabe de Palo",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock latino",
      "pop rock",
      "90s"
    ],
    "file": "canciones/el-lado-oscuro.md",
    "content": "---\ntitle: \"El lado oscuro\"\nartist: \"Jarabe de Palo\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rock latino\", \"pop rock\", \"90s\"]\n---\n\n## Intro\n[Am] [A7] [Dm] [E] [Am]\n\n## Verso 1\n[Am] Puede que hayas nacido\nEn la [A7] cara buena del mundo,\n[Am] Yo nací en la cara mala,\nLlevo la [A7] marca del lado oscuro.\n\n## Coro\n[Dm] Y no me sonrojo si te digo que te quiero\nY que me [Am] dejes o te deje,\nEso [A7] ya no me da miedo.\nHabías [Dm] sido, sin dudarlo, la más bella\nDe entre todas las estrellas\nQue yo [E] vi en el firma[Am]mento.\n\n## Verso 2\n[Am] ¿Cómo ganarse el cielo\nCuando uno [A7] ama con toda el alma?\n[Dm] Y es que el cariño que te tengo\nNo se [Am] paga con dinero,\n[E] Cómo decirte que por ti [Am] muero...\n\n## Coro\n[Dm] Y no me sonrojo si te digo que te quiero\nY que me [Am] dejes o te deje,\nEso [A7] ya no me da miedo.\nHabías [Dm] sido, sin dudarlo, la más bella\nDe entre todas las estrellas\nQue yo [E] vi en el firma[Am]mento.\n\n## Outro\n[Dm] No me sonrojo si te digo que te quiero,\nSi te [Am] digo que te quiero...\n[E] Cómo decirte que por ti [Am] muero.\n"
  },
  {
    "id": "el-limite",
    "title": "El límite",
    "artist": "La Frontera",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "español",
      "80s"
    ],
    "file": "canciones/el-limite.md",
    "content": "---\ntitle: \"El límite\"\nartist: \"La Frontera\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"español\", \"80s\"]\n---\n\n## Intro\n[Em] [Bm] [Am] [C]\n\n## Verso 1\n[Em] Escucha bien, mi [Bm] viejo amigo,\n[Am] No sé si recor[C]darás\n[Em] Aquellos tiempos, a[Bm]hora perdidos,\n[Am] Por las calles de [C] esta ciudad.\n[Em] Leímos juntos [Bm] libros prohibidos,\n[Am] Creímos que nada nos ha[C]ría cambiar,\n[Am] Vivimos siempre espe[C]rando una señal.\n\n## Coro\n[Em] En el límite del bien ([G] el límite del bien)\n[Em] En el límite del mal ([G] el límite del mal)\n[Am] Te esperaré en el [D] límite del [C] bien y del [Em] mal.\n\n## Verso 2\n[Em] Es duro estar [Bm] tan abatido\n[Am] Cuando sientes el do[C]lor,\n[Em] Es como clavar un cu[Bm]chillo\n[Am] En lo más hondo del [C] corazón.\n\n## Verso 3\n[Em] Escucha bien mi [Bm] viejo amigo,\n[Am] Nunca olvidé nuestra amis[C]tad.\n[Em] La vida es [Bm] sólo un juego\n[Am] Al que hay que apostar, si [C] quieres ganar.\n\n## Coro\n[Em] En el límite del bien ([G] el límite del bien)\n[Em] En el límite del mal ([G] el límite del mal)\n[Am] Te esperaré en el [D] límite del [C] bien y del [Em] mal.\n\n## Verso 4\n[Em] No es difícil encon[Bm]trar\n[Am] El paraíso en la oscuri[C]dad.\n[Em] La fortuna viene en un [Bm] barco,\n[Am] Sin rumbo y sin capi[C]tán.\n[Em] Escucha bien mi [Bm] viejo amigo,\n[Am] Si algún día nos volvemos a [C] ver,\n[Am] Sólo espero que todo [C] sea como a[Em]yer.\n"
  },
  {
    "id": "el-mariachi",
    "title": "El mariachi",
    "artist": "Antonio Banderas",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ranchera",
      "mexicano",
      "soundtrack"
    ],
    "file": "canciones/el-mariachi.md",
    "content": "---\ntitle: \"El mariachi\"\nartist: \"Antonio Banderas\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"ranchera\", \"mexicano\", \"soundtrack\"]\n---\n\n## Intro\n[Dm] [A7] [Dm]\n\n## Verso 1\n[Dm] Soy un hombre muy honrado, que le [A7] gusta lo mejor\nLas mujeres no me faltan, ni el di[Dm]nero, ni el amor.\n[Dm] Jineteando en mi caballo por la [A7] sierra yo me voy\nLas estrellas y la luna, ellas me [Dm] dicen donde voy.\n\n## Coro\n[Gm] Ay, ay, ay, ay, [Dm] ay, ay amor\n[A7] Ay, mi morena de mi cora[Dm]zón.\n[Gm] Ay, ay, ay, ay, [Dm] ay, ay amor\n[A7] Ay, mi morena de mi cora[Dm]zón.\n\n## Verso 2\n[Dm] Me gusta tocar guitarra, me [A7] gusta cantar el son\nMariachi me acompaña cuando [Dm] canto mi canción.\n[Dm] Me gusta tomar mis copas, aguar[A7]diente es lo mejor\nTambién el tequila blanco, con su [Dm] sal le da sabor.\n\n## Coro\n[Gm] Ay, ay, ay, ay, [Dm] ay, ay amor\n[A7] Ay, mi morena de mi cora[Dm]zón.\n[Gm] Ay, ay, ay, ay, [Dm] ay, ay amor\n[A7] Ay, mi morena de mi cora[Dm]zón.\n"
  },
  {
    "id": "el-meu-avi",
    "title": "El meu avi",
    "artist": "J. L. Ortega Monasterio",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "catalán",
      "habanera",
      "popular",
      "tradicional"
    ],
    "file": "canciones/el-meu-avi.md",
    "content": "---\ntitle: \"El meu avi\"\nartist: \"J. L. Ortega Monasterio\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"catalán\", \"habanera\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\n[Em] [B7] [Em] [E7] [Am]/ [Em] [B7] [Em]\nEl meu avi se’n va anar a Cuba a bordo del Català\nEl millor barco de guerra de la flota d'ultramar.\nEl timoner i el nostramo i catorze mariners\nEren nascuts a Calella, eren nascuts a Palafurgell.\n\n[E] [B7] [E] [A] [B7] [E]\nQuan el català, sortia a la mar,\nEls nois de Calella, feien un cremat,\nMans a la guitarra solien cantar, solien cantar:\nVisca Catalunya! Visca el Català!!\n\n[Am] [E] [Am] [Dm] [Am] [E7] [Am]\nArribaren temps de guerres, de perfídies i traïcions\nI en el mar de les Antilles, retronaren els canons.\nEls mariners de Calella, i el meu avi enmig de tots\nVaren morir a coberta, varen morir, al peu del canó.\n\n[E] [B7] [E] [A] [B7] [E]\nQuan el 'Català', sortia a la mar,\nCridava el meu avi: Apa, nois, que és tard!\nPerò els valents de bordo,\nNo varen tornar, no varen tornar...\nTingueren la culpa, els Americans!!\n"
  },
  {
    "id": "el-muerto-vivo",
    "title": "El muerto vivo",
    "artist": "Peret",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba catalana",
      "español",
      "clásico",
      "tuna"
    ],
    "file": "canciones/el-muerto-vivo.md",
    "content": "---\ntitle: \"El muerto vivo\"\nartist: \"Peret\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rumba catalana\", \"español\", \"clásico\", \"tuna\"]\n---\n\n## Intro\n[Am] [E] [Am]\n\nNanonaino naino nonai (3) Chévere (3)\n\n## Verso 1\n[Am] A mi papa el chocolate le pa[E]garon su salario\nY sin pensarlo dos veces salió [Am] para malgastarlo.\nUna semana de juerga y per[E]dió el conocimiento,\nComo no volvía a su casa todos [Am] le daban por muerto.\n\n## Coro\nY [E] no estaba muerto no, no (3)\nEstaba tomando [Am] caña, lerelerele.\nY [E] no estaba muerto no, no (3)\nChévere, chévere, [Am] cheveré.\n\n## Verso 2\nPero al [Am] cabo de unos días de ha[E]ber desaparecido\nEncontraron uno muerto, un [Am] muerto muy parecido.\nLe montaron un velorio, y le [E] rezaron la novena,\nLe perdonaron sus deudas y lo en[Am]terraron con pena.\n\n## Coro\nY [E] no estaba muerto no, no (3)\nEstaba tomando [Am] caña, lerelerele.\nY [E] no estaba muerto no, no (3)\nChévere, chévere, [Am] cheveré.\n\n## Verso 3\nPero un [Am] día se apareció, lleno de [E] vida y contento\nDiciéndole a todo el mundo: ¡Eh! Se equi[Am]vocaron de muerto.\nEl lío que se formó, eso [E] sí que es puro cuento,\nSu mujer ya no lo quiere, no quiere [Am] dormir con muertos.\n\n## Coro\nY [E] no estaba muerto no, no (3)\nEstaba tomando [Am] caña, lerelerele.\nY [E] no estaba muerto no, no (3)\nChévere, chévere, [Am] cheveré.\n"
  },
  {
    "id": "el-parque",
    "title": "El parque",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-parque.md",
    "content": "---\ntitle: \"El parque\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nEL\n[A]-[E]-[A]-[F#]-[Bm]-[A]-[E]-[A]\nPASEANDO POR EL [A] PARQUE YO\nFUI\nCON UNA MUCHACHITA [E] MUY GENT\nDEL BRACITO LOS DOS AL CAMINA\nDE PRONTO YO MI [A] AMOR\nDECLARE;\nENTONCES ELLA DIJO [F#] QUE NO,\nQUE NO, QUE NO, SABIA [Bm] QUERER;\n[Dm] QUIEREME UN [A] POQUITO,\n[A] NIÑA DE MI VIDA, REINA DE\nAMOR (BIS).\nPERO QUE BONITO QUE ES\nBAILAR EL [E] VALS ASI,\nJUNTITOS LOS DOS,\n[A] MOVIENDO LOS PIES,\nJUNTANDO LOS TACOS,\nPARQUE\nME QUE [E] YA VIENE EL CHACO\nCON ESE CHAMACO\nIL,      LA\nGRITANDO ¡SALUD!\nR,LA7                           RE\nBRINDEMOS CON CHICHA\nLE                          MI\n[A] POR ESA CHOLITA QUE VALE UN\nPERU.\n[A]-[E]-[A]-[F#]-[Bm]-[A]-[E]-[A]\n[E] BAILANDO UNA [A] CANCION LE\nMI SUSURRE,\nEN MI CORAZON [E] TENGO UN\nFRENESI,\nEN MI CAPA LA QUIERO COBIJAR,\nBAILANDO UN VALS QUE [A] NUNCA\nTENGA FIN;\nY ELLA ME REPETIA QUE NO...(BIS)\nPERO QUE BONITO...\n"
  },
  {
    "id": "el-pescador-de-morenas",
    "title": "El pescador de morenas",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-pescador-de-morenas.md",
    "content": "---\ntitle: \"El pescador de morenas\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Intro\nIba cantando (Iba cantando y te ví morena) Te ví morena\nPor un momento clavé (Por un momento clavé) Mis ojos en tí\nPero tu cuerpo se hundió en la arena\nDibujó una ese y pensé que me estaba diciendo sí\nYo iba tranquilo por la vereda\nLlevaba un gancho y comencé a silbar\nPero mis voces y mis llamadas\nNo consiguieron hacerte salir\n(Estribillo):\nEntonces pensé que tu cuerpo se enroscaba en un coral\nLlamándote descubrí que sólo el eco de mi voz sentí\nOh morena oh (Oh morena oh seguí llamando) seguí llamando\nOh morena oh (Oh morena oh) Y mi canción\nNo logró que emergieras del agua\nComo en otras noches en que te invoqué\n## Instrumental\n## Estribillo\nPienso ahora mi encantada serpiente de mar\nQue no acudiste a la cita con mi canción\nPorque estaba de ronda por los arrecifes\nTu novio el murión\nUh uh uh uh uh (4 veces)\n"
  },
  {
    "id": "el-porompompero",
    "title": "El Porompompero",
    "artist": "Manolo Escobar",
    "key": "Am",
    "capo": 0,
    "tempo": 110,
    "tags": [
      "copla",
      "rumba",
      "flamenco",
      "español",
      "clásico"
    ],
    "file": "canciones/el-porompompero.md",
    "content": "---\ntitle: \"El Porompompero\"\nartist: \"Manolo Escobar\"\nkey: \"Am\"\ncapo: 0\ntempo: 110\ntags: [\"copla\", \"rumba\", \"flamenco\", \"español\", \"clásico\"]\n---\n\n## Intro\n[Am] [G] [F] [E] (x2)\n\n## Estribillo\n[Am] Ay porompompó,\nporopo porompom[G]pero peró,\nporopo porompom[F]pero peró,\nporopo porom[E]pompó.\n[Am] Ay porompompó,\nporopo porompom[G]pero peró,\nporopo porompom[F]pero peró,\nporopo porom[E]pompó. [Am]\n\n## Verso 1\n[Am] El trigo entre todas las flores\nha escogido a la ama[E]pola,\ny yo escojo a mi Dolores,\nDo[Am]lores, Lolita, Lola.\nY yo, y yo es[G]cojo a mi Dolores,\nque es la flor [F]más perfumada,\nDoló, Do[E]lores, Lolita, Lola.\n\n## Estribillo\n[Am] Ay porompompó,\nporopo porompom[G]pero peró,\nporopo porompom[F]pero peró,\nporopo porom[E]pompó. (x2)\n\n## Verso 2\n[Am] El cateto de tu hermano\nque no me venga con [E]leyes,\nque si es payo, yo soy gitano\ny tengo sangre de [Am]reyes.\nQue si es payo, yo soy gi[G]tano,\nque tengo sangre de [F]reyes\nen la palma de la [E]mano.\n\n## Estribillo\n[Am] Ay porompompó,\nporopo porompom[G]pero peró,\nporopo porompom[F]pero peró,\nporopo porom[E]pompó. (x2)\n\n## Verso 3\n[Am] A los clisos de mi cara\nles voy a poner un can[E]dao\npor no ver las cosas raras\nde este niñato cha[Am]lao.\nPor no ver las cosas [G]raras\nde este niñato cha[F]lao\nque te apunta y no dis[E]para.\n\n## Estribillo\n[Am] Ay porompompó,\nporopo porompom[G]pero peró,\nporopo porompom[F]pero peró,\nporopo porom[E]pompó. (x2)\n\n## Verso 4\n[Am] Verde era la yerbabuena,\nverdecita era la [E]parra,\ndebajo del puente\nretumbaba el [Am]agua.\nRetumbaba el [G]agua,\ndebajo del [F]puente\nretumbaba el [E]agua.\n\n## Estribillo Final\n[Am] Ay porompompó,\nporopo porompom[G]pero peró,\nporopo porompom[F]pero peró,\nporopo porom[E]pompó. (x2)\n"
  },
  {
    "id": "el-ruisenor",
    "title": "El ruiseñor",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/el-ruisenor.md",
    "content": "---\ntitle: \"El ruiseñor\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nEL\nIn\nUn día un ruiseñor\nErrante y trovador\nSupo que una princesa\nSe hallaba en la prisión\nDe un viejo torreón\nQue pena, que dolor\nComo un campeador\nValiente y soñador\nCantóle a la princesa\nLa niña le escuchó\nY así le respondió\nQue pena que dolor\nRuiseñor\nLoco pájaro cantor\nPor qué cantas al amor\nSi me obliga mu señor\nA que me case mañana\nRuiseñor\nTú que eres la libertad\nRUISEÑOR\ntroduccion :\nAnda y dile a la ciudad\nCuan grande es la soledad\nQue hay detrás de mi ventana\nEl príncipe es mi dueño\nDónde estará, ruiseñor\n## Instrumental\nAl alba el ruiseñor\nDió su trino mejor\nA la princesa presa\nY aquella adoración\nFue abriendo la prisión\nPor magia del amor\nLa niña le besó\nY el ruiseñor cambió\nPor mágica sorpresa\nDime quién eres tú\nSoy tu príncipe azul\nQue se hizo ruiseñor\nRuiseñor\nLoco pájaro cantor\nHoy serás tú mi señor\nPues no he hallado más amor\nQue el nacido esta mañana\nRuiseñor\nTú que eres la libertad\nAnda y dile a la ciudad\nCuanta es la felicidad\nQue hay detrás de mi ventana\nEl príncipe es mi dueño\nLo trajo aquí un ruiseñor\nRuiseñor, ruiseñor.\n"
  },
  {
    "id": "el-sitio-de-mi-recreo",
    "title": "El Sitio de Mi Recreo",
    "artist": "Antonio Vega",
    "key": "G",
    "capo": 0,
    "tempo": 78,
    "tags": [
      "acústico",
      "balada",
      "poesía",
      "español",
      "90s"
    ],
    "file": "canciones/el-sitio-de-mi-recreo.md",
    "content": "---\ntitle: \"El Sitio de Mi Recreo\"\nartist: \"Antonio Vega\"\nkey: \"G\"\ncapo: 0\ntempo: 78\ntags: [\"acústico\", \"balada\", \"poesía\", \"español\", \"90s\"]\n---\n\n## Intro\n[G] [Em] [C] [Am] [D]\n\n## Verso 1\n[G] Donde nos llevó la imaginación,\n[Em] Donde con los ojos cerrados,\n[C] Se di[Am]visan infi[D]nitos campos.\n[G] Donde se creó la primera luz,\n[Em] Germinó la semilla del cielo azul,\n[C] Volve[Am]ré a ese lugar donde na[D]cí.\n\n## Coro\n[C] De sol, es[G]piga y deseo,\n[Am] Son sus manos [D] en mi pelo,\n[C] De nieve, hura[G]cán y abismos,\n[Am] El sitio de [D] mi recreo.\n\n## Verso 2\n[G] Viento que en su murmullo parece hablar,\n[Em] Mueve el mundo con gracia los ves bailar,\n[C] Y con [Am] él el esce[D]nario de mi hogar.\n[G] Mar bandeja de plata, mar infernal,\n[Em] Es un temperamento muy natural,\n[C] Poco o [Am] nada cuesta ser uno [D] más.\n\n## Coro\n[C] De sol, es[G]piga y deseo,\n[Am] Son sus manos [D] en mi pelo,\n[C] De nieve, hura[G]cán y abismos,\n[Am] El sitio de [D] mi recreo.\n\n## Outro\n[C] Silencio, [G] brisa y cordura,\n[Am] Dan aliento a [D] mi locura,\n[C] Hay nieve, hay [G] fuego, hay deseo,\n[Am] Allí donde [D] me re[G]creo...\n"
  },
  {
    "id": "el-talisman",
    "title": "El talismán",
    "artist": "Rosana",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "español",
      "90s"
    ],
    "file": "canciones/el-talisman.md",
    "content": "---\ntitle: \"El talismán\"\nartist: \"Rosana\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"español\", \"90s\"]\n---\n\n## Intro\n[Am] [Dm] [G7] [C] (x2) [Am] [Dm] [G7] [E7]\n\n## Verso 1\nEl [Am] talismán de tu [Dm] piel me ha dicho\nQue [G7] soy la reina de [C] tus caprichos,\n[Am] Yo soy el as de los [Dm] corazones\nQue se pa[G7]sean en tus ten[C]taciones,\nEl [Am] talismán de tu [Dm] piel me cuenta\nQue en tu mon[G7]tura caerán las [E7] riendas.\n\n## Pre-Coro\n[Am] Cuando una noche de a[Dm]mor desesperados,\nCaigamos [Am] juntos y enre[E7]dados,\nLa al[Am]fombra y el alrede[Dm]dor\nAcaba[Am]rán desorde[E7]nados. [Am]\nCuando una noche de a[Dm]mor que yo no dudo,\nLa eter[Am]nidad venga, se[E7]guro,\n[Am] Tú y yo, el des[Dm]nudo y el corazón\nSere[Am]mos [E7] uno. [Am]\n\n## Coro\n[Am] Yo soy la [G] tierra de tus ra[F]íces,\nEl talis[E7]mán de tu piel lo [Am] dice,\nYo soy la [G] tierra de tus ra[F]íces,\nLo dice el cora[E7]zón y el fuego de tu [Am] piel.\nY yo soy la [G] tierra de tus ra[F]íces,\nEl talis[E7]mán de tu piel lo [Am] dice,\nYo soy la [G] tierra de tus ra[F]íces,\nA ver qué [E7] dices [Am] tú.\n\n## Verso 2\nEl [Am] talismán de tu [Dm] piel me chiva\nQue ando des[G]calza de esquina a [C] esquina\nPor [Am] cada calle que [Dm] hay en tus sueños,\nQue soy el [G] mar de todos tus [C] puertos.\nEl [Am] talismán de tu [Dm] piel me cuenta\nQue tu des[G7]tino caerá a mi [E7] puerta.\n\n## Pre-Coro\n[Am] Cuando una noche de a[Dm]mor desesperados,\nCaigamos [Am] juntos y enre[E7]dados,\nLa al[Am]fombra y el alrede[Dm]dor\nAcaba[Am]rán desorde[E7]nados. [Am]\nCuando una noche de a[Dm]mor que yo no dudo,\nLa eter[Am]nidad venga, se[E7]guro,\n[Am] Tú y yo, el des[Dm]nudo y el corazón\nSere[Am]mos [E7] uno. [Am]\n\n## Coro\n[Am] Yo soy la [G] tierra de tus ra[F]íces,\nEl talis[E7]mán de tu piel lo [Am] dice,\nYo soy la [G] tierra de tus ra[F]íces,\nLo dice el cora[E7]zón y el fuego de tu [Am] piel.\nY yo soy la [G] tierra de tus ra[F]íces,\nEl talis[E7]mán de tu piel lo [Am] dice,\nYo soy la [G] tierra de tus ra[F]íces,\nA ver qué [E7] dices [Am] tú.\n\n## Outro\n[Am] Cuando una noche de a[Dm]mor desesperados,\nCaigamos [Am] juntos y enre[E7]dados,\n[Am] Tú y yo, el des[Dm]nudo y el corazón sere[Am]mos [E7] uno… [Am]\n"
  },
  {
    "id": "el-vagabundo",
    "title": "El vagabundo",
    "artist": "Los Panchos",
    "key": "Gm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "clásico",
      "mexicano"
    ],
    "file": "canciones/el-vagabundo.md",
    "content": "---\ntitle: \"El vagabundo\"\nartist: \"Los Panchos\"\nkey: \"Gm\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"clásico\", \"mexicano\"]\n---\n\n## Intro\n[Gm] [Dm] [A7] [Dm] (x2)\n\n## Verso 1\n[Gm] Qué importa saber quién [Dm] soy,\nNi de [A7] dónde vengo ni por dónde [Dm] voy,\n[D7] Lo que yo quiero son tus [Gm] lindos ojos,\nMo[C7]rena, tan llenos de a[F]mor.\n[A#] El sol brilla en lo infi[A7]nito,\nY el [A#] mundo tan peque[A7]ñito,\n[Gm] Qué importa saber quién [Dm] soy,\nNi de [A#] dónde [A] vengo ni por dónde [Dm] voy.\n\n## Puente\n[Gm] Tú me desprecias por [A7] ser vaga[Dm]bundo,\nY mi des[A7]tino es vivir a[Dm]sí.\nSi [C] vagabundo es el [A#] propio [A7] mundo,\nQue va girando en un cielo azul.\n\n## Verso 2\n[Gm] Qué importa saber quién [Dm] soy,\nNi de [A7] dónde vengo ni por dónde [Dm] voy,\n[D7] Lo que yo quiero son tus [Gm] lindos ojos,\nMo[C7]rena, tan llenos de a[F]mor.\n[A#] El sol brilla en lo infi[A7]nito,\nY el [A#] mundo tan peque[A7]ñito,\n[Gm] Qué importa saber quién [Dm] soy,\nNi de [A#] dónde [A] vengo ni por dónde [Dm] voy.\n\n[Gm] Solo quiero que me [Dm] des tu amor,\nQue me [A7] da la vida, que me da ca[Dm]lor.\n\n## Solo\n[Gm] [Dm] [A7] [Dm] (x2)\n\n## Puente\n[Gm] Tú me desprecias por [A7] ser vaga[Dm]bundo,\nY mi des[A7]tino es vivir a[Dm]sí.\nSi [C] vagabundo es el [A#] propio [A7] mundo,\nQue va girando en un cielo azul.\n\n## Outro\n[Gm] Qué importa saber quién [Dm] soy,\nNi de [A7] dónde vengo ni por dónde [Dm] voy,\n[Gm] Solo quiero que me [Dm] des tu amor,\nQue me [A7] da la vida, que me da ca[Dm]lor.\n[Gm] Qué importa saber quién [Dm] soy,\nNi de [A7] dónde vengo ni por dónde [Dm] voy.\n"
  },
  {
    "id": "em-viagem",
    "title": "Em viagem",
    "artist": "Popular",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "portugués",
      "popular",
      "tradicional"
    ],
    "file": "canciones/em-viagem.md",
    "content": "---\ntitle: \"Em viagem\"\nartist: \"Popular\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"portugués\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\n[Em] [D] (4) [G] [D] [C] [D] (2)\n[C] [G] [Em]/ [C] [G] [B7]\n\n[Em] [D] (2) [Em] [Am] [B7] [Em] (2) [Am] [Em] [B7] /[Em] [E7]/ [Am] [Em] [B7]\nDo Tejo, pela madrugada,\nSaem naus de lusitanos.\nE longa será a jornada\nPor todos os Oceanos.\nCaravelas já partiram\nDe Belém para além-mar,\nE nas velas, a cruz de Cristo\nNovas gentes irão salvar.\n\n[Am] [Em] [B7] [Em] [E7]/ [Am] [Em] [B7] / [Em] [D]\nAi adeus, marinheiro\nTão triste é o teu fado\nAi adeus, companheiro\nEm viagem, estarei a teu lado.\n\nAi adeus, marinheiro Tão triste é o teu fado Ai adeus, companheiro uh, uh. Uh, uh, uh\n\n[Em] [D] (2) [Em] [Am] [B7] [Em] (2)\n[Am] [Em] [B7] [Em] [E7]/ [Am] [Em] [B7]\nE levam no peito a coragem,\nUnidos nesse mistério.\nPortugueses vão em viagem\nPela fé e pelo império.\nPovo e terra, feito ao mar,\nNessa voz que ainda soa.\nE, um dia, poder cantar\nUm Camões e um Pessoa.\n\n[Am] [Em] [B7] [Em] [E7]/ [Am] [Em] [B7] / [Em] [D]\nAi adeus, marinheiro\nTão triste é o teu fado\nAi adeus, companheiro\nEm viagem, estarei a teu lado.\n"
  },
  {
    "id": "emborracharme",
    "title": "Emborracharme",
    "artist": "Lori Meyers",
    "key": "G",
    "capo": 0,
    "tempo": 130,
    "tags": [
      "indie",
      "pop",
      "español",
      "2010s"
    ],
    "file": "canciones/emborracharme.md",
    "content": "---\ntitle: \"Emborracharme\"\nartist: \"Lori Meyers\"\nkey: \"G\"\ncapo: 0\ntempo: 130\ntags: [\"indie\", \"pop\", \"español\", \"2010s\"]\n---\n\n## Intro\n[D] [G] [Am] (x2)\n\n## Verso 1\n[D] Empiezo a que[G]rerte, [Am]\nEmpiezo a pen[G]sar que no hay un [Am] día\nQue no quiera [D] verte,\nY demos[G]trar todo el a[Am]mor que te me[D]reces.\nY vesti[G]ré como tú [Am] digas, iré más de[D]cente\nPara poder [G] ir a esos [Am] sitios depri[D]mentes,\nHaré de es[G]coba y de fel[Am]pudo, haré de sir[D]viente\nY tritu[G]rar mi cora[Am]zón con ingre[C]dien[D]tes.\n\n## Coro\n[G] Y beber todo ese batido,\n[Em] Acompañarlo después con vino,\n[Am] Beber hasta emborracharme,\n[D] Hasta caer rendido y levantarme.\n\n## Verso 2\n[D] Me levanté [G] tarde [Am]\nY la re[G]saca que ahora [Am] tengo\nMe impide lla[D]marte,\nY con las [G] ganas que ahora [Am] tengo de fo[D]llarte.\nY me has man[G]dado algún men[Am]saje que vi [D] tarde,\nNo va el Whats[G]App, no carga el [Am] vídeo que man[C]das[D]te.\n\n## Coro\n[G] Y beber todo ese batido,\n[Em] Acompañarlo después con vino,\n[Am] Beber hasta emborracharme,\n[D] Hasta caer rendido y levantarme.\n\n## Puente\n[G] Sigo aún borracho per[Em]dido\nPero me atrevo a con[Am]tarte\nQue yo no puedo ser tu a[D]migo.\n[G] Sigo aún borracho per[Em]dido\nPero me atrevo a con[Am]tarte\nQue yo no quiero ser tu a[D]mante.\n\n## Coro Final\n[G] Y beber todo ese batido,\n[Em] Acompañarlo después con vino,\n[Am] Beber hasta emborracharme,\n[D] Hasta caer rendido y levantarme... [G]\n"
  },
  {
    "id": "emmenez-moi",
    "title": "Emmenez-moi",
    "artist": "Charles Aznavour",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico",
      "60s"
    ],
    "file": "canciones/emmenez-moi.md",
    "content": "---\ntitle: \"Emmenez-moi\"\nartist: \"Charles Aznavour\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[Am]                         [G]                                            [Am] [E7]\nVers les docks où le poids et l'ennui me courbent le dos.\n[Am]                         [G]                         [Am]\nIls arrivent le ventre alourdi de fruits, les bateaux.\n[F]                                [G]                  [F]                         [G]\nIls viennent du bout du monde, apportant avec eux des idées vagabondes\n[F]              [C]\nAux reflets de ciels bleus; de mirages.\n[F]                       [C]                      [F]\nTraînant un parfum poivré de pays inconnus et d'éternels étés,\n[C]        [E7]\nOù l'on vit presque nus, sur les plages.\n[Am]                         [G]          [Am] [E7]\nMoi qui n'ai connu toute ma vie que le ciel du nord.\n[Am]                           [G]                      [Am]\nJ'aimerais débarbouiller ce gris, en virant de bord\n\n[Am]-[E]-[Am]-[G]                [C]                      [G]                             [C]\nEmmenez-moi au bout de la terre, emmenez-moi au pays des merveilles\n[E7]             [Am]        [F]              [G]             [Am]\nIl me semble, que la misère serait moins pénible au soleil.\n\n[Am]                         [G]                    [Am] [E7]\nDans les bars à la tombée du jour, avec les marins.\n[Am]                                 [G]        [Am]-[E7]-[Am]\nQuand on parle de filles et d'amour un verre à la main.\n[F]                             [G]                   [F]                            [G]\nJe perds la notion des choses et soudain ma pensée m'enlève et me dépose\n[F]             [C]\nUn merveilleux été; sur la grève.\n[F]                                       [C]                   [G]\nOù je vois tendant les bras l'amour qui comme un fou court au-devant de moi\n[C]              [E7]\nEt je me pends au cou, de mon rêve.\n[Am]                             [G]                            [Am] [E7]\nQuand les bars ferment que les marins rejoignent leur bord.\n[Am]                             [G]                     [Am]\nMoi je rêve encore jusqu'au matin, debout sur le port.\n\nEmmenez-moi au bout de la terre, emmenez-moi au pays des merveilles…(2)\n"
  },
  {
    "id": "en-algun-lugar",
    "title": "En Algún Lugar",
    "artist": "Duncan Dhu",
    "key": "Em",
    "capo": 0,
    "tempo": 138,
    "tags": [
      "pop",
      "rock",
      "español",
      "80s"
    ],
    "file": "canciones/en-algun-lugar.md",
    "content": "---\ntitle: \"En Algún Lugar\"\nartist: \"Duncan Dhu\"\nkey: \"Em\"\ncapo: 0\ntempo: 138\ntags: [\"pop\", \"rock\", \"español\", \"80s\"]\n---\n\n## Intro\n[Em] [G] [D] [Em] (x2)\n\n## Verso 1\n[Em] En al[G]gún lugar de un [D] gran país, [Em]\nOlvi[G]daron cons[D]truir [Em]\nUn ho[G]gar donde no [D] queme el sol [Em]\nY, al na[G]cer, no haya que mo[D]rir. [Em]\n\n## Puente 1\n[Bm] Y en las sombras\n[C] Mueren [G] genios [D] sin sa[Em]ber\n[Bm] De su magia,\n[C] Concedida sin pedirlo\n[G] Mucho tiempo antes de na[D]cer.\n\n## Coro\n[G] No hay ca[D]mino que [Am] llegue hasta aquí [C]\n[G] Y luego pre[D]tenda sa[Am]lir, [C]\n[G] Con el [D] fuego del a[Em]tardecer,\n[C] Arde la hierba.\n\n## Verso 2\n[Em] En al[G]gún lugar de un [D] gran país, [Em]\nOlvi[G]daron cons[D]truir [Em]\nUn ho[G]gar donde no [D] queme el sol [Em]\nY, al na[G]cer, no haya que mo[D]rir. [Em]\n\n## Puente 2\n[Bm] Un silbido cruza el pueblo\n[C] Y se [G] ve un ji[D]nete [Em]\n[Bm] Que se marcha con el viento\n[C] Mientras grita que no va a vol[D]ver.\n\n## Verso 3\n[G] Y la tierra a[D]quí es de [Am] otro color, [C]\n[G] El polvo no [D] te deja [Am] ver. [C]\n[G] Los hombres ya no [D] saben si [Em] lo son,\n[C] Pero lo quieren creer.\n[G] Las madres que [D] ya no saben [Am] llorar [C]\n[G] Ven a sus [D] hijos par[Am]tir. [C]\n[G] La tristeza a[D]quí no tiene lu[Em]gar\n[C] Cuando lo triste es vivir. [G]\n"
  },
  {
    "id": "en-el-campo",
    "title": "En el campo",
    "artist": "Grupo Celeste",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "cumbia",
      "peruano",
      "popular"
    ],
    "file": "canciones/en-el-campo.md",
    "content": "---\ntitle: \"En el campo\"\nartist: \"Grupo Celeste\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"cumbia\", \"peruano\", \"popular\"]\n---\n\n## Intro\n[Dm] [C] [Dm]\n\n## Verso 1\n[Dm] En el campo, junto a mi dulce amada,\nCon mis [C] sueños y su tierna mi[Dm]rada.\n[Dm] En el campo, junto a mi dulce amada,\nCon mis [C] sueños y su tierna mi[Dm]rada.\n\n## Coro\n[C] En la inmensa soledad, vivimos un puro a[Dm]mor,\n[C] Bajo los rayos del sol, cantamos esta can[Dm]ción.\n[C] En la inmensa soledad, vivimos un puro a[Dm]mor,\n[C] Bajo los rayos del sol, cantamos esta can[Dm]ción.\n"
  },
  {
    "id": "en-inglaterra",
    "title": "En Inglaterra",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/en-inglaterra.md",
    "content": "---\ntitle: \"En Inglaterra\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nEN INGLATERRA SE HA [E] PERMITIDO\nQUE SE CASE EL VARON CON EL [B7] VARON\n## Verso 1\nLO QUE DEMUESTRA QUE EN ESAS TIERRAS\nAL MENOS UNO DE LOS DOS ES [E] MARICON\nRECOMENDAMOS A ESOS SEÑORES\nYA QUE LES [E7] CABE UN TRANVIA POR [A] DETRAS\nLES MANDAMOS UNA ESCUADRA [E] GASTADORES\nY NOS [B7] DEVUELVEN EL PEÑON DE [E] GIBRALTAR\nEN ALEMANIA SE HA [E] PERMITIDO\nQUE SE CASEN LAS MUJERES ENTRE [B7] SI\nLO QUE DEMUESTRA QUE EN ESAS TIERRAS\nANDAN ESCASOS DEL BENDITO [E] PIRULI\nRECOMENDAMOS A ESAS SEÑORAS\nYA QUE LES [E7] FALTA EL CARIÑO [A] NATURAL\nQUE SE DEN UNA VUELTA POR LA [E] TUNA\nA VER SI [B7] ESO LO PODEMOS [E] REMEDIAR\n"
  },
  {
    "id": "ena-to-chelidoni",
    "title": "Ena to chelidoni (Ένα το χελιδόνι)",
    "artist": "Mikis Theodorakis / Odysseas Elytis",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "griego",
      "clásico",
      "himno",
      "60s"
    ],
    "file": "canciones/ena-to-chelidoni.md",
    "content": "---\ntitle: \"Ena to chelidoni (Ένα το χελιδόνι)\"\nartist: \"Mikis Theodorakis / Odysseas Elytis\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"griego\", \"clásico\", \"himno\", \"60s\"]\n---\n\n## Verso 1\nΜπιθικώτσης\n[Em]_       [Am]-[G]      [Am] - ([Em]) [G]-[D]\nΈνα το χελιδόνι,       κι η άνοιξη ακριβή,\n[Em]             [Am]-[G] [Am]          [G]-[D]-[Em]\nΓια να γυρίσει ο ήλιος,      θέλει δουλειά πολλή (2)\n\n[G]                            [Am]        [G]-[Em]-[D]\nΘέλει νεκροί χιλιάδες, να 'ναι στους τροχούς\n[G]                         [Am] [Em]         [Bm]   [Am]\nΘέλει κι οι ζωντανοί να, δίνουν το αίμα τους\n[C]              [D]    [G]-[Em]-[Am]        [G]-[D]-[Em]\nΘέλει κι οι ζωντανοί   να,    δίνουν το αίμα     τους\n\n[D]          [Em]    [Am]   [Em]\nΘεέ μου Πρωτομάστορα\n[Bm]        [Am]    [G]     [Am]\nΜ'έχτισες μέσα στα βουνά\n[D]        [Em]  [Am]    [Em]\nΘεέ μου Πρωτομάστορα\n[Am]         [G]         [D]    [Em]\nΜ'έκλεισες μες, στη θάλασσα! (2)\n\n[Em]                 [Am] [G]      [Am]                [G]  -[D]\nΠάρθηκεν από μάγους, το σώμα του Μαγιού\n[Em]                  [Am] [G] [Am]          [G]-[D]-[Em]\nΤο, 'χουνε θάψει σ'ένα,     μνήμα του πέλαγου (2)\n\n[G]                      [Am]    [G] [Em] [G]   -[D]\nΣ'ένα βαθύ πηγάδι, το 'χουνε κλειστό\n[G]                 [Am]   [Em]      [Bm] [Am]\nΜύρισε το σκοτάδι κι όλη η άβυσσος\n[C]       [D]    [G] [Em]   [Am]   [G]-[D]-[Em]\nΜύρισε το σκοτάδι      κι όλη η άβυσσος\n\n[D]          [Em]    [Am]   [Em]\nΘεέ μου Πρωτομάστορα\n[Bm]        [Am]    [G]     [Am]\nΜ'έχτισες μέσα στα βουνά\n[D]        [Em]  [Am]    [Em]\nΘεέ μου Πρωτομάστορα\n[Am]         [G]         [D]    [Em]\nΜ'έκλεισες μες, στη θάλασσα! (2)\n"
  },
  {
    "id": "enas-turkos-sto-parisi",
    "title": "Enas Turkos sto Parisi (Ένας Τούρκος στο Παρίσι)",
    "artist": "Lavrentis Machairitsas",
    "key": "Em",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "griego",
      "rock",
      "90s"
    ],
    "file": "canciones/enas-turkos-sto-parisi.md",
    "content": "---\ntitle: \"Enas Turkos sto Parisi (Ένας Τούρκος στο Παρίσι)\"\nartist: \"Lavrentis Machairitsas\"\nkey: \"Em\"\ncapo: 2\ntempo: 100\ntags: [\"griego\", \"rock\", \"90s\"]\n---\n\n## Transliteración\n[Em]                     [Am]                [Em]\nMu grafis δe tha rthis ya δiakopés\n[Am]                   [Em]\nJrostás, mathímata mu les\n[B7]                          [Em]\nFotografíes stélnis apto Luvro\n[B7]                          [Em]\nKe ales me, to gato su to Turko\n\n[Em]                [Am]           [Em]\nO Turkos na pidai sta skaliá\n[Em]                [Am]           [Em]\nKe ístera pejnidi na su kani\n[B7]                         [Em]\nSti gaba su, na tremi miá ura\n[B7]                                [Em]   [E7]\nAftós o Turkos, Turko tha me kani\n[Am]                       [Em]\nSti gaba su, na tremi miá urá\n[B7]                             [Em]\nAftós o Turkos, Turko tha me kani\n\n[C]                           [Em]\nZilevo to, mikró su to gatí\n[C]                                [Em]\nSta pódia su, kimate otan diavázis\n[C]          [D]                  [G]\nDe xero an, kimaste ke mazí\n[B7]                         [Em]\nI m’alon sto, krevati to alázis\n[Am]                          [Em]\nDe xero an, kimaste ke mazí\n[B7]                     [Em]\nI m’alon sto, krevati to alázis\n\nMu grafis pos su élipsa polí\nMu stelnis, jártino filí\nTo jrono su, metrás ya to ptijío\nTo grama mu, su fánike astío\n\nKi o Turkos, sti moketa arajtós\nFilíes me tus Galus su na piani\n//:Na pini ke, na troi, o, ti tros\nAftós o Turkos, Turko tha me kani://\n[C]                        [Em]\nZilevo to, mikró su to gatí…\n\nSinjora me, pu yínome mikrós\nMa i anánki na, se nióso íne megali\n//: Makriá su niauritso monakós\nMa c’est la vie. pu lene ke i Gali://\n\n## Original\n> #2 =estr.\n[Em]-[Am]-[Em](2)[B7] [Em](2)(Bis) [E7]-[Am] [Em] [B7] [Em]\nΜου γράφεις δε θα 'ρθεις για διακοπές\nΧρωστάς μαθήματα μου λες\nΦωτογραφίες στέλνεις απ' το Λούβρο\nΚαι άλλες με το γάτο σου το Τούρκο\n\nΟ Τούρκος να πηδάει στα σκαλιά\nΚαι ύστερα παιχνίδια να σου κάνει\n//:Στη γάμπα σου, να τρέμει μια ουρά\nΑυτός ο Τούρκος Τούρκο θα με κάνει://\n\n[C] [Em](2) [C] [D] [G]/ [B7] [Em] [Am] [Em] [B7] [Em]\nΖηλεύω το, μικρό σου το γατί\nΣτα πόδια σου, κοιμάται όταν διαβάζεις\n//: Δε ξέρω αν, κοιμάστε και μαζί\nΉ μ' άλλον στο, κρεβάτι το αλλάζεις ://\n\n[Em]-[Am]-[Em](2)[B7] [Em](2)(Bis) [E7]-[Am] [Em] [B7] [Em]\nΜου γράφεις πως σου έλειψα πολύ\nΜου στέλνεις χάρτινο φιλί\nΤο χρόνο σου, μετράς για το πτυχίο\nΤο γράμμα μου σου φάνηκε αστείο\n\nΚι ο Τούρκος, στη μοκέτα αραχτός\nΦιλίες με τους Γάλλους σου να πιάνει\n//:Να πίνει και, να τρώει ό, τι τρως\nΑυτός ο Τούρκος Τούρκο θα με κάνει://\n\n[C] [Em](2) [C] [D] [G]/ [B7] [Em] [Am] [Em] [B7] [Em]\nΖηλεύω το, μικρό σου το γατί\nΣτα πόδια σου, κοιμάται όταν διαβάζεις\n//: Δε ξέρω αν, κοιμάστε και μαζί\nΉ μ' άλλον στο, κρεβάτι το αλλάζεις ://\n\n[C] [Em](2) [C] [D] [G]/ [B7] [Em] [Am] [Em] [B7] [Em]\nΣυγχώρα με, που γίνομαι μικρός\nΜα η ανάγκη να, σε νιώσω είναι μεγάλη\n//: Μακριά σου νιαουρίζω μοναχό\nΜα c' est la vie που λένε και οι Γάλλοι ://\n"
  },
  {
    "id": "encuentro-junto-al-jaguey",
    "title": "Encuentro junto al jagüey",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/encuentro-junto-al-jaguey.md",
    "content": "---\ntitle: \"Encuentro junto al jagüey\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nENCUENTRO JUNTO AL JAGUERY\n[Bm] [F#] [Bm] [Em] (lara junto al jaguey)\nSIm                             FA#  (lara lara)\nCANTANDO CON TU RECUERDO\n[Em] FLORECE [F#] MI [F#] [Em] [Bm] [Bm] CORAZONJUNTO AL PALMAR [Em] TU MI [Bm] CANCION\nLA [Bm] BRISA MAÑANERA COMO YO TE [F#] BESAPOR ESO [F#] MAS TE QUIERO [Bm] YO\nTE [Em] BESAN LAS ESPIGAS [F#] COMO YO MI AMOR [Em] [Bm] (BIS)SIm\nJUNTO AL PAL -ERES LA TERNURA PARA MI CANCION\nm [E] -(mar tu mi canción)\nCUANDO NO VIENEN TUS BESOS HACIA LOS MIOS                 FA#                        SIm-LA\n(uu..) POR ESO MAS TE QUIERO YO\n(uu..)\nLA PALMA ENTERA [F#] SE QUEDA EN SU [Bm] SOLEDAD RE LA\n(uu)                                   (uu)CANTANDO CON TU RECUERDO\nPOR ESO QUISIERA [A] MI DULCE [F#] [G] AMADAFLORECE [A] [Em] MI [A] [G] [D] [D] CORAZON\n(l        RE                                                    LA\nara junto al jaguey)LA BRISA MAÑANERA COMO YO TE BESA\n[Em] BESARME CONTIGO [F#] JUNTO AL [Bm] PALMARTE [Em] BESAN LAS ESPIGAS [A] COMO YO MI [D] AMOR\n(lara junto al jaguey)\n(lara junto al jaguey)\n[D]-[A]-[Em]-[A]-[D]  [D]-[G]-[A]  -[D]-[A]-[Em]-[A]-[F#]\nmCUANDO [E] NO VIENEN...\nCUANDO NO VIENEN TUS BESOS HACIA LOS MIOS\n(uu..) CUANDO NO VIENEN...\n(uu..)\nFA#                                            SIm JUNTO AL PALMAR...\nLA PALMA ENTERA SE QUEDA EN SU SOLEDAD\n(uu)                                            (uu)                             MIm\n-LA          SOL         FA#SIm\nPOR ESO QUISIERA    MI DULCE    AMADA JUNTO AL PAL -ERES LA TERNURA PARA MI CANCION\n(lara junto al jaguey)                              -(mar tu mi canción)\n[Em] BESARME CONTIGO [F#] JUNTO AL [Bm] PALMARPOR ESO [F#] MAS TE QUIERO [Bm] YO\nJUNTO AL [Bm7] [Bm7] [Bm7] JAGUEY\nENVIDIA\n"
  },
  {
    "id": "entre-sonrisas-y-flores",
    "title": "Entre sonrisas y flores",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/entre-sonrisas-y-flores.md",
    "content": "---\ntitle: \"Entre sonrisas y flores\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Intro\nY entre sonrisas y flores\ny alegría de canción\nsuenan notas de colores\nen un aire de bordón\nY un mar de negro y de golas\nse agitan sonoras librando en el cielo\ny cuando pasan las horas\nen dulces momentos parecen decir\nEs la Tuna de malageña\nde la flor de Andalucia para ti\nTe canta Filosofía\na la niña más bonita y más gentil\nquiero sentir la emoción (la emoción)\nque produce tu mirar\ny darle mi corazón,\ny darle mi corazón\ncon bordones de cantar\nSUEÑO AMERICANO (CANCION CON TODOS)\n"
  },
  {
    "id": "envidia",
    "title": "Envidia",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/envidia.md",
    "content": "---\ntitle: \"Envidia\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\ntengo envidia de los valles,\nde los montes y los ríos,\nde los pueblos y las calles\nque has cruzado tú sin mí\nEnvidia,\ntengo envidia de tu cosas,\ntengo envidia de tu sombra,\nde tu casa y de tus rosas\nporque están cerca de tí\nY mira si es grande mi amor\nque cuando digo tu nombre\nsiento envidia de mi voz.\nEnvidia,\ntengo envidia del pañuelo\nque una vez secó tu llanto\ny es que yo te quiero tanto\nque mi envidia es tan sólo amor.\n## Instrumental\nY mira si es grande mi amor\nque cuando digo tu nombre\nsiento envidia de mi voz.\nEnvidia, tengo envidia del pañuelo\nque una vez secó tu llanto\ny es que yo te quiero tanto\nque mi envidia es tan sólo amor.\nEnvidia,\nenvidia,\ntengo envidia,\ny es de tanto amor.\n"
  },
  {
    "id": "es-por-ti",
    "title": "Es por ti",
    "artist": "Cómplices",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "90s",
      "español"
    ],
    "file": "canciones/es-por-ti.md",
    "content": "---\ntitle: \"Es por ti\"\nartist: \"Cómplices\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"90s\", \"español\"]\n---\n\n## Intro\n[Dm] [Am] [G] [F]\n[Dm] Oh, oh, [Am] oh, oh, [G] oh [F]\n\n## Verso 1\n[Dm] Es por ti que veo [Am] ríos donde solo hay as[G]falto, [F]\n[Dm] Es por ti que hay o[Am]céanos donde solo había [G] charcos. [F]\n\n## Pre-Coro\n[C] Es por ti que [Dm] soy un duende, [Am] cómplice del [F] viento\nQue se es[Am]capa de madru[G]gada para co[F]larse por tu ven[E]tana.\n\n## Verso 2\n[Dm] Es por ti que no hay ca[Am]denas si sigo el ritmo de [G] tus caderas, [F]\n[Dm] Es por ti que rozo la lo[Am]cura cuando navego [G] por tu cintura. [F]\n\n## Pre-Coro\n[C] Es por ti que [Dm] soy un duende, [Am] cómplice del [F] viento\nQue se es[Am]capa de madru[G]gada, que se es[F]capa de madru[G]gada,\nQue se es[Am]capa de madru[G]gada para co[F]larse por tu ven[E]tana.\n\n## Coro\nY de[A7]cirte:\n[Dm] Tus labios son de [C] seda,\nTus [F] dientes del color de la [G] luna llena.\n[Dm] Tu risa, la [C] sangre que corre por mis [F] venas, [G]\n[Dm] Tus besos, la [C] tinta de mis versos\nQue [F] siempre te [G] cuentan. [C]\n\n## Interludio\n[Dm] [Am] [G] [F]\n[Dm] Oh, oh, [Am] oh, oh, [G] oh [F]\n\n## Verso 3\n[Dm] Es por ti que veo [Am] ríos donde solo hay as[G]falto, [F]\n[Dm] Es por ti que hay o[Am]céanos donde solo había [G] charcos. [F]\n\n## Pre-Coro\n[C] Es por ti que [Dm] soy un duende, [Am] cómplice del [F] viento\nQue se es[Am]capa de madru[G]gada, que se es[F]capa de madru[G]gada,\nQue se es[Am]capa de madru[G]gada para co[F]larse por tu ven[E]tana.\n\n## Coro\nY de[A7]cirte:\n[Dm] Tus labios son de [C] seda,\nTus [F] dientes del color de la [G] luna llena.\n[Dm] Tu risa, la [C] sangre que corre por mis [F] venas, [G]\n[Dm] Tus besos, la [C] tinta de mis versos\nQue [F] siempre te [G] cuentan. [C]\n\n## Outro\n[Dm] [Am] [G] [F] [Dm]\n"
  },
  {
    "id": "escuela-de-calor",
    "title": "Escuela de calor",
    "artist": "Radio Futura",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "movida madrileña",
      "80s"
    ],
    "file": "canciones/escuela-de-calor.md",
    "content": "---\ntitle: \"Escuela de calor\"\nartist: \"Radio Futura\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"movida madrileña\", \"80s\"]\n---\n\n## Intro\n[G7] [A9]\n\n## Verso 1\n[G7] Arde la calle al [A9] sol de poniente,\n[G7] Hay tribus ocultas [A9] cerca del río\n[G7] Esperando que [A9] caiga la noche.\n\n## Coro\n[G7] Hace falta valor, [A9] hace falta valor,\n[G7] Ven a la es[A9]cuela de calor.\n\n## Verso 2\n[G7] Sé lo que tengo que [A9] hacer para conseguir\n[G7] Que tú estés [A9] loco por mí.\n[G7] Ven a mi lado y com[A9]prueba el tejido,\n[G7] Mas cuida esas [A9] manos, chico.\n[G7] Esa paloma sobre[A9]vuela el peligro,\n[G7] Aprendió en una es[A9]cuela de calor.\n\n## Verso 3\n[G7] Vas por ahí sin pres[A9]tar atención\n[G7] Y cae sobre [A9] ti una maldición.\n[G7] En las piscinas pri[A9]vadas las chicas\n[G7] Desnudan sus [A9] cuerpos al sol.\n\n## Coro\n[G7] No des un mal paso, [A9] no des un mal paso,\n[G7] Esto es una es[A9]cuela de calor.\n\n## Puente\n[G7] Deja que me acerque, [A9] deja que me acerque a ti,\n[G7] Quiero vivir del aire, [A9] quiero salir de aquí.\n\n## Verso 4\n[G7] Arde la calle al [A9] sol de poniente,\n[G7] Hay tribus ocultas [A9] cerca del río\n[G7] Esperando que [A9] caiga la noche.\n\n## Coro\n[G7] Hace falta valor, [A9] hace falta valor,\n[G7] Ven a la es[A9]cuela de calor.\n"
  },
  {
    "id": "eso-que-tu-me-das",
    "title": "Eso que tú me das",
    "artist": "Jarabe de Palo",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "español",
      "acústico"
    ],
    "file": "canciones/eso-que-tu-me-das.md",
    "content": "---\ntitle: \"Eso que tú me das\"\nartist: \"Jarabe de Palo\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"español\", \"acústico\"]\n---\n\n## Intro\n[C] [F7] [C] [G]\n\n## Verso 1\n[C] Eso que tú me das es mucho [G] más de lo que pido\n[F] Todo lo que me das es lo que a[C]hora necesito\n[C] Eso que tú me das no creo lo [G] tenga merecido\n[F] Todo lo que me das te estaré [C] siempre agradecido\n\n## Coro\nA[A7]sí que gracias por es[Dm]tar,\nPor tu amis[B7]tad y tu compa[Em]ñía,\nEres [Dm] lo, lo [G7] mejor que me ha [C] dado la vida\n\n## Verso 2\n[C] Por todo lo que recibí estar a[G]quí vale la pena\n[F] Gracias a ti seguí remando [C] contra la marea\n[C] Con todo lo que recibí ahora [G] sé que no estoy solo\n[F] Ahora te tengo a ti, amigo [C] mío, mi tesoro\n\n## Coro\nA[A7]sí que gracias por es[Dm]tar,\nPor tu amis[B7]tad y tu compa[Em]ñía,\nEres [Dm] lo, lo [G7] mejor que me ha [C] dado la vida\n\n## Verso 3\n[D] Todo te lo voy a dar por tu cali[A]dad, por tu alegría\n[G] Me ayudaste a remontar, a supe[D]rarme día a día\n[D] Todo te lo voy a dar, fuiste mi [A] mejor medicina\n[G] Todo te lo daré, sea lo que [D] sea, lo que pidas\n\n## Outro\nY [D] eso que tú me das es mucho más, es mucho [A] más\nDe lo que nunca te he pe[G]dido [D]\n[D] Todo lo que me das es mucho más, es mucho [A] más\nDe lo que nunca he mere[G]cido\nEso que tú me [D] das\n"
  },
  {
    "id": "esos-ojos-negros",
    "title": "Esos ojos negros",
    "artist": "Duncan Dhu",
    "key": "C#m",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "acústico",
      "80s"
    ],
    "file": "canciones/esos-ojos-negros.md",
    "content": "---\ntitle: \"Esos ojos negros\"\nartist: \"Duncan Dhu\"\nkey: \"C#m\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"acústico\", \"80s\"]\n---\n\n## Intro\n[G] [C] [D] [G]\n\n## Verso 1\n[G] Esos ojos negros, [C] esos ojos [D] negros, no los quiero ver llo[G]rar\nTan sólo quiero escuchar, [C] dime lo que [D] quiero oír,\n[G] Dime que vas a reír, [C] dime, [D] dime ahora que duerme la ciu[G]dad.\n\n## Verso 2\n[G] Hace ya algún tiempo, [C] hace ya algún [D] tiempo\nQue tu voz parece [G] ser una pluma y un papel\nQue [C] cuentan que vas a vo[D]lar en sueños,\n[G] Que serán tus ojos negros [C] los que me ilu[D]minen en al an[G]dar.\n\n## Coro\n[G] La lluvia cae sobre el [Bm] suelo gris,\nEl tiempo pasa y no [D] puedo reír,\nLa noche es larga, mi [G] voz amarga.\n[G] Hoy he visto despertar el sol,\nY tus pu[D]pilas brilla[G]rán.\n[C] Pero espera, des[D]cuida, que ya ve[G]rás, [C]\nLos buenos [D] tiempos volve[G]rán.\n[C] Pero espera, des[D]cuida, que ya ven[G]drán, [C]\nLa [D] lluvia los devolve[G]rá.\n\n## Coro\n[G] La lluvia cae sobre el [Bm] suelo gris,\nEl tiempo pasa y no [D] puedo reír,\nLa noche es larga, mi [G] voz amarga.\n[G] Hoy he visto despertar el sol,\nY tus pu[D]pilas brilla[G]rán.\n[C] Pero espera, des[D]cuida, que ya ve[G]rás, [C]\nLos buenos [D] tiempos volve[G]rán.\n[C] Pero espera, des[D]cuida, que ya ven[G]drán, [C]\nLa [D] lluvia los devolve[G]rá.\n\n## Outro\n[G] Esos ojos negros, [C] esos ojos [D] negros, no los quiero ver llo[G]rar\nTan sólo quiero escuchar, [C] dime lo que [D] quiero oír,\n[G] Dime que vas a reír, [C] dime, [D] dime ahora que duerme la ciu[G]dad,\n[C] Dime [D] ahora que duerme la ciu[G]dad.\n"
  },
  {
    "id": "espana-camisa-blanca",
    "title": "España camisa blanca",
    "artist": "Ana Belén",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "himno",
      "español"
    ],
    "file": "canciones/espana-camisa-blanca.md",
    "content": "---\ntitle: \"España camisa blanca\"\nartist: \"Ana Belén\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"himno\", \"español\"]\n---\n\n## Intro\n[G] [D] [C] [G] [E7] [Am] [C] [D]\n\n## Verso 1\n[G] España camisa [D] blanca de mi esperanza,\nLa [C] negra pena nos ate[G]naza,\nLa [E7] pena deja plomo [Am] en las [C] a[D]las.\n[G] Quisiera poner el [D] hombro y pongo palabras\nQue [C] casi siempre acaban [G] en nada\nCuando se en[E7]frentan al [Am] ancho [C] mar. [D]\n\n## Verso 2\n[A] España camisa [E] blanca de mi esperanza,\nA [D] veces madre y siempre ma[A]drastra,\nNa[F#]vaja, barro, cla[Bm]vel, es[D]pa[E]da.\nLa [A] muerte siempre [E] nos acompaña\nEn [D] nuestras cosas más coti[A]dianas,\nY al [F#] fin nos hace a [Bm] todos i[D]gual. [E]\n\n## Verso 3\n[G] España camisa [D] blanca de mi esperanza,\nDe [C] fuera o dentro, dulce o a[G]marga,\nDe o[E7]lor a incienso, de [Am] cal y [C] ca[D]ña.\n¿Quién [G] puso el desaso[D]siego en nuestras entrañas?\nNos [C] hizo libres, pero sin [G] alas,\n¿Nos de[E7]jó el hambre y se lle[Am]vó el [C] pan? [D]\n\n## Puente\n[C] En el comedor se sientan sepa[G]rados a comer,\nSi se [Am] miran bien, les corren mil hor[D]migas por los pies.\n\n## Verso 4\n[G] España camisa [D] blanca de mi esperanza,\nA[C]quí me tienes, nadie me [G] manda,\nQue[E7]rerte tanto me [Am] cuesta [C] na[D]da.\nNos [G] haces siempre a tu [D] imagen y semejanza,\nLo [C] bueno y malo que hay en tu es[G]tampa\nDe pere[E7]grina a nin[Am]gún lu[C]gar. [D] [G]\n"
  },
  {
    "id": "espanola",
    "title": "Española",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/espanola.md",
    "content": "---\ntitle: \"Española\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am]-[G]-[F]-[E] (AD LIBITUM)\n[Am] ESPAÑOLA,\nDAME UN ABRAZO DE [G] HERMANO\nCON SABOR [F] VENEZOLANO\nPARA YO DECIR TU [E] NOMBRE\n[Am] ESPAÑOLA,\nMARACAS Y [G] CASTAÑUELAS\nREPICAN EN [F] VENEZUELA\nCUANDO YO TE DIGO [E] ¡OLE!\n[G] [Am] ESPAÑOLA,... [E] [F] (1º).\n## Verso 1\nESPAÑOLA,... (2º).\nOYE MI CANTO, (OYE [E] MI CANTO)\nTAN TROPICAL, (TAN [Am] TROPICAL)\nQUE YO TE TRAIGO, (QUE [E] YO TE TRAIGO)\nDE MI LUGAR, (DE [Am] MI LUGAR)\nOYE MI CANTO, (OYE [E] MI CANTO)\nQUE ES PARA TI, (QUE [Am] ES PARA TI)\nQUE ALLA EN MI [E] TIERRA\nSE CANTA [Am] ASI.\nCON EL [E] [F] [G] [Am] TRAILALALA...(BIS)\n"
  },
  {
    "id": "espinita",
    "title": "Espinita",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/espinita.md",
    "content": "---\ntitle: \"Espinita\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A] SUAVE QUE ME ESTAS [Bm] MATANDO\nQUE ESTAS [E] ACABANDO CON MI [A] JUVENTUD\nYO [F#m] QUISIERA HABERTE SIDO [Bm] INFIEL\nY [E] PAGARTE CON UNA [A] TRAICION\n[A7] ERES COMO UNA [D] ESPINITA\nQUE SE ME HA CLAVADO [E] EN EL [A] CORAZON\n[D] SUAVE QUE ME ESTAS [A] SANGRANDO\nQUE ME ESTAS MATANDO [E] DE [A] PASION\nYO QUE SUFRO POR MI [Am] GUSTO ESTE CRUEL MARTIRIO\nQUE ME DA TU [Dm] AMOR\nNO ME IMPORTA [G7] LO QUE ME HAGAS\nSI EN TUS BESOS [E] VIVO TODA MI [Am] ILUSIÓN\n## Verso 1\nY QUE PASE LO QUE PASE\nESTE PECHO [A7] AMANTE ES LO MAS DE [Dm] MI\nAUNQUE YO [Am] QUISIERA NO PODRE [E] OLVIDARTE\nPORQUE SIEMPRE VAS DENTRO DE [A] MI\nSUAVE QUE...\n[A]-[Bm]-[E]-[A]-[F#m]-[Bm]-[E]-[A]-[A7]-[D]-[E]-[A]-[D]-[A]-[E]-[A]\n[Dm] AUNQUE YO QUISIERA, [Am] NO PODRE [E] OLVIDARTE\nPORQUE SIEMPRE VAS DENTRO DE [A] MI\nSUAVE QUE...\n[D] SUAVE QUE ME ESTAS [A] SANGRANDO\nQUE ME ESTAS MATANDO DE [A] [E] PASION\n"
  },
  {
    "id": "estampa-cumanesa",
    "title": "Estampa cumanesa",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/estampa-cumanesa.md",
    "content": "---\ntitle: \"Estampa cumanesa\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nInstrumental: [F]-[C]  (bis)-[F]-[Gm]-[C7]-[F]-[C7]-[F]  (bis)-[A7]-[Dm]\nEN CUMANA [Dm] HACEN CANTAR LA [Gm] [D7] MALAGUEÑA\nEN MANZANARES [A] LA COPLA Y EL GALERÓ ( [Dm] BIS )\nY EL [D7] ESTRIBILLO COMO EL QUE YO ESTOY [Gm] CANTANDO\nZUMBA QUE ZUMBA [Dm] ESPUMA EN ESTE [A] CORAZON ( [Dm] BIS )\nEN ESTA [F] TIERRA DONDE REINA LA [C] ALEGRIA\nCON SUS MUJERES TAN BONITAS CUAN LA [F] FLOR\nME TRAEN RECUERDOS [D7] LAS COPLAS Y LA [Gm] FOLIA\nEL MARE-MARE [Dm] EL GOLPE Y [A7] EL GALERÓ ( [Dm] BIS)\nInstrumental:Rem-[D7]-[Gm]-[A]-[Dm]   (bis)\n[D7]-[Gm]-[Dm]-[A]-[Dm]   (bis)\nCOMEN LAS [F] OSTRAS QUE SE DAN EN LOS [C] MANGLARES\nY EL CHIPI-CHIPI EN LA PLAYA DE SAN [F] LUIS\n## Verso 1\nRe7ªSolm\nLOS CAMARONES QUE SE DAN EN MANZANARES\nES UN ORGULLO [Dm] CON QUE CUENTA [A] MI PAIS ( BIS [Dm] )\n"
  },
  {
    "id": "estudiantina-madrilena",
    "title": "Estudiantina madrileña",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/estudiantina-madrilena.md",
    "content": "---\ntitle: \"Estudiantina madrileña\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nESTUDIA\n[G]-[D]-[G]-[E7]-[Am]-[G]-[D]-[G]\nPOR LAS CALLES DE [Em] MADRID,\nBAJO LA LUZ DE LA [B7] LUNA,\nDE CASCORRO A CHAMBERI\nPASA RONDANDO LA [Em] TUNA.\nSU ALEGRIA Y BUEN [E] HUMOR\nSON EN LA [E7] NOCHE [Am] ABRILEÑA\n[Em]\n[B7] COMO UN REQUIEBRO DE AMOR\nA LA MUJER [E] MADRILEÑA.\nASOMATE, [E] ASOMATE AL BALCON\nCARITA DE [B] AZUCENA,\nY ASI [F#m] VERAS\nQUE PONGO EN MI [B] CANCION\nSUSPIROS DE [E] VERBENA.\n[E7] ADORNATE CIÑENDOTE UN MANTO\nDE LA CHINA, LA [A] CHINA,\n[F#]\n[B] ADORNATE Y ASOMATE AL BALCON\nA VER LA [E] ESTUDIANTINA.\nCLAVELITO [G#] [G#] REBONITO\n[A]         [A]      [G#]\nNTINA MADRILEÑA\nDEL JARDIN DE MI MADRID,\nMADRILEÑA [B] NO NOS [B] PLANTES\nPORQUE [C] SOMOS [B] ESTUDIANTES\nY [C] CANTAMOS PARA [B] [C] TI.\nASOMATE, [G] ASOMATE AL BALCON\nCARITA DE [D] AZUCENA,\nY ASI [Am] VERAS\nQUE PONGO EN MI [D] CANCION\nSUSPIROS DE [G] VERBENA\n[G]\n[G7] ADORNATE CIÑENDOTE UN MANTON\nDE LA CHINA A LA [C] CHINA\n[Am]\n[D] ADORNATE Y ASOMATE AL BALCON\nA VER LA [G] ESTUDIANTINA.\nNSOL-[D]-[G]-[E7]-[Am]-[G]-[D]-[G]\nm\n"
  },
  {
    "id": "estudiantina-portuguesa",
    "title": "Estudiantina portuguesa",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/estudiantina-portuguesa.md",
    "content": "---\ntitle: \"Estudiantina portuguesa\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am]-[E7]-[Am]-[A7]-[Dm]-[Am]-[E7]-[Am]\nSOMOS [Am] CANTORES DE LA TIERRA [E7] LUSITANA,\nTRAEMOS CANCIONES DE LOS AIRES Y DEL [Am] MAR;\nVAMOS [A7] LLENANDO LOS BALCONES Y [Dm] VENTANAS\nDE MELODIAS [G7] DEL ANTIGUO [C] PORTUGAL.\nOPORTO [Am] RIEGA EN VINO ROJO SUS [E7] LADERAS,\nDE FLORES ROJAS VA TIÑENDO EL [Am] LITORAL,\nVERDE ES EL [Dm] TAJO, VERDES SON SUS DOS [Am] RIBERAS\nLOS DOS [E7] COLORES DE LA ENSEÑA [A] NACIONAL.\n¿PORQUE TU TIERRA TODA ES [A] UN ENCANTO?\n¿POR QUE, POR QUE SE MARAVILLA QUIEN TE [E] VE?\n¿AY PORTUGAL, [Bm] POR QUE TE QUIERO [E] TANTO?\n¿POR QUE, POR QUE TE ENVIDIAN TODOS, AY POR [A] QUE?\nSERA QUE TUS MUJERES [A] SON HERMOSAS,\nSERA, SERA QUE EL VINO ALEGRA EL [E] CORAZON;\nSERA QUE [Bm] HUELEN BIEN TUS LINDAS [E] ROSAS,\nSERA, SERA QUE ESTAS BAÑADA POR EL [A] SOL.\n[Am]-[E7]-[Am]-[A7]-[Dm]-[G7]-[C]\n## Verso 1\nOPORTO RIEGA...\n"
  },
  {
    "id": "et-bam",
    "title": "Et bam",
    "artist": "Mentissa",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "francés",
      "pop",
      "balada",
      "2020s"
    ],
    "file": "canciones/et-bam.md",
    "content": "---\ntitle: \"Et bam\"\nartist: \"Mentissa\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"francés\", \"pop\", \"balada\", \"2020s\"]\n---\n\n## Verso 1\n[Am] [Dm] [G]_[C]-[E] (2)\n> Arpège\nGare du Nord en novembre les cheveux en pagaille\nComme une boule au ventre qui me tend, qui me tord, et Paris qui s'étale\nTout à coup, me voilà, les jambes fébriles\nQu'elle est grande pour moi cette scène imposante où tout devient fragile\n\n[Am] [F]_[C] [G] (2)\nEt bam, et bam, dans la poitrine, maman, je l'ai fait pour ça\nJe veux pas, je veux pas l'Amérique, je veux ce cœur qui bat\nEt bam, et bam, sur la musique, maman, je l'ai fait pour toi\nJe veux pas, je veux pas l'Amérique\n\n[Am] [Dm] [G] [C] [E] (2)\nEnvolée, mon enfance, mais jamais rien n'efface\nLes rêves ou la violence, ah oui, ça vous glace, mais c'est pour ça qu'on chante\nDonnez-moi d'échouer et que vienne la pluie\nOn ne m'ôtera jamais que j'ai déjà gagné, de nouveaux amis\n\n[Am] [F]_[C] [G] (2)\nEt bam, et bam, dans la poitrine, maman, je l'ai fait pour ça\nJe veux pas, je veux pas l'Amérique, je veux ce cœur qui bat\nEt bam, et bam, sur la musique, maman, je l'ai fait pour toi\nJe veux pas, je veux pas l'Amérique\n\n[F]-[G] [C]/_[Am] [F]-[G] [C]\nEt plus fort que ma voix, je l'entends frapper\nCe cœur qui bat et balaie mes larmes et mes pourquoi\n\n[Am] [F]_[C] [G] (3)\nEt bam, et bam, dans la poitrine, maman, je l'ai fait pour ça\nJe veux pas, je veux pas l'Amérique, je veux ce cœur qui bat\nEt bam, et bam, sur la musique, messieurs, mesdames me voilà\nJe veux pas, je veux pas l'Amérique\nJe veux ce cœur qui bat (et bam, et bam) Oh-oh, oh-oh (et bam, et bam)\nOh-oh, oh-oh (et bam, et bam)Oh-oh, oh-oh (Je veux ce cœur qui bat)\n"
  },
  {
    "id": "every-breath-you-take",
    "title": "Every Breath You Take",
    "artist": "The Police",
    "key": "G",
    "capo": 0,
    "tempo": 115,
    "tags": [
      "rock",
      "new wave",
      "80s",
      "classic",
      "inglés"
    ],
    "file": "canciones/every-breath-you-take.md",
    "content": "---\ntitle: \"Every Breath You Take\"\nartist: \"The Police\"\nkey: \"G\"\ncapo: 0\ntempo: 115\ntags: [\"rock\", \"new wave\", \"80s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[G] [Em] [C] [D] [G]\n\n## Verso 1\n[G] Every breath you take and every [Em] move you make\nEvery [C] bond you break, every [D] step you take, I'll be [Em] watching you\n[G] Every single day and every [Em] word you say\nEvery [C] game you play, every [D] night you stay, I'll be [G] watching you\n\n## Coro\nOh, can't you [C] see you belong to [G] me\nHow my poor heart [A] aches with every step you [D] take\n\n## Verso 2\n[G] Every move you make and every [Em] vow you break\nEvery [C] smile you fake, every [D] claim you stake, I'll be [Em] watching you\n\n## Puente\n[Eb] Since you've gone, I've been lost without a trace\n[F] I dream at night, I can only see your face\n[Eb] I look around, but it's you I can't replace\n[F] I feel so cold and I long for your embrace\nI keep crying, [G] \"Baby, baby, please\"\n\n## Solo\n[G] [Em] [C] [D] [Em]\n[G] [Em] [C] [D] [G]\n\n## Coro\nOh, can't you [C] see you belong to [G] me\nHow my poor heart [A] aches with every step you [D] take\n\n## Verso 3\n[G] Every move you make and every [Em] vow you break\nEvery [C] smile you fake, every [D] claim you stake, I'll be [Em] watching you\nEvery [C] move you make, every [D] step you take, I'll be [Em] watching you\n\n## Outro\nI'll be [G] watching you [Em]\n(Every breath you take, every [C] move you make, every [D] step you [D] take)\nI'll be [G] watching you [Em]\n(Every single day, every [C] word you say, every [D] game you play)\nI'll be [G] watching you...\n"
  },
  {
    "id": "fandangos-de-huelva",
    "title": "Fandangos de Huelva",
    "artist": "Popular",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco",
      "fandangos",
      "andaluz"
    ],
    "file": "canciones/fandangos-de-huelva.md",
    "content": "---\ntitle: \"Fandangos de Huelva\"\nartist: \"Popular\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco\", \"fandangos\", \"andaluz\"]\n---\n\n## Intro\n[E] [Am] [G] [F] [E]\n\n## Verso 1\n[C] Morena, morena [F] tiene la [C] cara\nLa mu[G7]jer que yo más [C] quiero,\nEl [F] pelo negro y ri[C]zao.\nLa [G7] única pena que [C] tengo\nEs que [F] no la tengo a mi [E] lao.\n\n## Verso 2\n[C] Querer, querer a [F] quién no te [C] quiere,\nA [G7] eso lo llamo que[C]rer.\nPues querer a [F] quién te [C] quiera,\nEs [G7] solo corres[C]ponder\nY [F] eso lo hace cual[E]quiera.\n\n## Verso 3\n[C] Tomate, ¿qué culpa [F] tiene el to[C]mate?\nQue está [G7] tranquilo en su [C] mata,\nQue [F] venga un tío ma[C]laje\nY lo [G7] meta en una [C] lata,\n¿Qué [F] culpa tiene el to[E]mate?\n\n## Verso 4\n[C] Negando, ¿de qué pre[F]sumes ne[C]gando\nSi al [G7] verlo te vuelves [C] loca?\nLo [F] que tú estás dese[C]ando\nEs [G7] darle un beso en la [C] boca,\nTú [F] misma te estás ma[E]tando.\n\n## Verso 5\n[C] Si me quieres, si me [F] quieres díme[C]lo\nY [G7] no me estés enga[C]ñando.\nMás [F] vale dar una [C] pena\nQue [G7] mucha y estar ma[C]tando,\n[F] Eres pa mí una con[E]dena.\n\n## Verso 6\n[C] Juré, por mi madre [F] yo ju[C]ré\nQue a [G7] verte más no vol[C]vía.\nEl [F] juramento olvi[C]dé\nPorque [G7] en el alma sen[C]tía\nLo [F] que explicarme no [E] sé.\n\n## Verso 7\n[C] Estaba, estaba la [F] noche [C] clara\nY me a[G7]cordé yo de [C] ti.\nLas [F] lágrimas me ca[C]ían\nSa[G7]biendo que te per[C]dí,\nAunque [F] eso ya lo sa[E]bía.\n\n## Estribillo\n[E] Y desde entonces se [Am] bailan los fan[E]dangos,\nY desde [E7] entonces se [Am] bailan\nLos fan[E7]dangos de Santi[Am]ponce.\n\n## Verso 8\n[C] Las olas, las olas [F] del mar bra[C]vío\nSe es[G7]trellan contra las [C] rocas,\nI[F]gual que los besos [C] tuyos\nSe es[G7]trellan contra mi [C] boca,\nAy, [F] me estás quitando el sen[E]tío.\n\n## Verso 9\n[C] Amores, amores [F] que se han que[C]rido\nY que [G7] se ven por la [C] calle,\nO [F] se cambian de co[C]lor\nO [G7] se hacen un des[C]aire,\nPor [F] dentro sufren los [E] dos.\n\n## Verso 10\n[C] Canario, y en mi casa [F] hay un ca[C]nario\nQue [G7] canta cuando te [C] nombro,\nMira [F] si te nombra[C]ré\nQue hasta el [G7] canario está [C] ronco,\n[F] Mira si yo te que[E]rré.\n\n## Verso 11\n[C] Morenas, qué dulce [F] son las mo[C]renas,\nDulces [G7] como el cara[C]melo,\nY [F] yo que soy tan go[C]loso\nPor [G7] una morena me [C] muero,\nQué [F] dulces son las mo[E]renas.\n\n## Verso 12\n[C] Fandango, un fandango [F] sin gui[C]tarra,\nSin [G7] una copa de [C] vino,\nEs [F] como un jardín sin [C] flores,\nUn ma[G7]trimonio sin [C] hijos\nY una [F] niña sin amo[E]res.\n\n## Verso 13\n[C] Amores, amores [F] tienes con [C] otro,\nCon[G7]migo solo bro[C]mitas.\nSi [F] te quieres diver[C]tir\nCómprate [G7] un trompo con [C] guita\nY [F] no te acuerdes de [E] mí.\n"
  },
  {
    "id": "farola-de-santa-cruz",
    "title": "Farola de Santa Cruz",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/farola-de-santa-cruz.md",
    "content": "---\ntitle: \"Farola de Santa Cruz\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[G]-[A] (bis)-[Dm]\n## Verso 1\nFAROLA DE SANTA CRUZ  (DE SANTA CRUZ)\nMARQUESA EN TU MARQUESINA [A7] (MARQUESA A TI)\nTANTAS NIEVES HECHIZADAS [Gm] (SIN GAS NI [A7] LUZ)\nHOY DESPIERTAS A LA VIDA (PARA [Dm] ALUMBRAR)\nPORQUE EL PUEBLO TE HA [A7] [Gm] BESADO\nY HA ROTO LA [D] HECHICERIA.\nFAROLA DE SANTA CRUZ,\nLINTERNITA [A] [G] CHICHARRERA,\n[Gm] SOLTERONA [A7] EMPEDERNIDA,\n[Gm] COQUETA DE LA [D] [A7] RIBERA.\nLA SEÑA DE LA PERICA\nLA LANZAS AL [A] [G] INFINITO,\n[Gm] COMO JUGANDO AL [A7] ENVITE\nCON [Gm] LOS PEJES Y [Dm] [A7] BARQUITOS.\n[Dm] TUS [A7] VIEJOS [Gm] ENAMORADOS [Dm] [A7] (EL [Dm] [A7] [Gm] LIMONAR)\nEN PORIS, TENO Y ANAGA (CON [A7] SU FULGOR)\nTE SALUDAN CADA [Gm] NOCHE (DE BLANCA [A7] LUZ)\n[Dm]\nCON SUS TRES LUCES CRUZADAS  (BESOS DE AMOR).\nTE SALUDAN CADA [A7] [Gm] NOCHE\nCON SUS TRES LUCES [D] CRUZADAS.\nPERO TU TE HACES LA CIEGA,\nMUY ESQUIVA Y [A] [G] REMOLONA;\nNO [Gm] SERA QUE TE [A7] CAMELA\nLA [Gm] VIEJA [D] [A7] LOCOMOTORA.\n[D]-[G]-[A]-[Gm]-[A7]-[Gm]-[A7]-[D]\nPERO TU TE HACES LA CIEGA,\nMUY ESQUIVA Y [A] [G] REMOLONA;\nNO [Gm] SERA QUE TE [A7] CAMELA\nLA VIEJA [D] LOCOMOTORA.\n"
  },
  {
    "id": "fiore-di-maggio",
    "title": "Fiore di maggio",
    "artist": "Fabio Concato",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "balada",
      "80s"
    ],
    "file": "canciones/fiore-di-maggio.md",
    "content": "---\ntitle: \"Fiore di maggio\"\nartist: \"Fabio Concato\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"balada\", \"80s\"]\n---\n\n> Arpegio\n\n## Verso 1\n[C] [F7] [G]/[Dm] [G] [C]/[Am] [Em7]/[F7]+ [G]\nTu che sei nata dove c’è sempre il sole,\nSopra uno scoglio che ci si può tuffare,\nE quel sole ce l’hai dentro il cuor,\nSole di primavera\n\n[C] [F7]+ [G]-[C]\nSu quello scoglio in maggio è nato un fiore\n\n[C] [F7]+ [G]/[Dm7] [G] [C]/[Am] [Em7]/[F7]+ [G]\nE ti ricordi? C’era un paese in festa,\nTutti ubriachi di canzoni, di allegria\nE pensavo che su quella sabbia,\nYeah, forse sei nata tu\n\n[C] [F7]+ [G]-[C]\nO a casa di mio fratello, non ricordo più\n\n[Dm7] [C] [G] / [Am] [G7] (2)\nE ci hai visto su dal cielo yeah\nCi hai trovato e piano sei venuta giù\nUn passaggio da un gabbiano,\nTi ha posata su uno scoglio ed eri tu\n\n[C] [F7]+ [G]/ [Dm] [G] [C]/ [Am] [Em7]/ [F7]+ [G]\nMa che bel sogno era maggio e c’era caldo,\nNoi sulla spiaggia, vuota ad aspettare\nE tu che mi dicevi, guarda su quel gabbiano!\n\n[C] [F7]+ [G]-[C]\nStami vicino e tienimi la mano.\n\n[Dm7] [C] [G] / [Am] [G7] (2)\nE ci hai visti su dal cielo yeah\nCi hai trovato e piano sei venuta giù\nUn passaggio da un gabbiano,\nTi ha posata su uno scoglio ed eri tu\n[C] [F7]+ [G]/ [Dm] [G] [C]/ [Am] [Em7]/ [F7]+ [G]\nTu che sei nata dove c’è sempre il sole,\nSopra uno scoglio che ci si può tuffare,\nE quel sole ce l’hai dentro il cuor,\nSole di primavera\n\n[C] [F7]+ [G]-[C]                     -[F] [G] [C]\nSu quello scoglio in maggio nasce un fiore\n"
  },
  {
    "id": "flaca-calamaro",
    "title": "Flaca",
    "artist": "Andrés Calamaro",
    "key": "G",
    "capo": 0,
    "tempo": 120,
    "tags": [
      "rock",
      "pop",
      "argentina",
      "90s"
    ],
    "file": "canciones/flaca-calamaro.md",
    "content": "---\ntitle: \"Flaca\"\nartist: \"Andrés Calamaro\"\nkey: \"G\"\ncapo: 0\ntempo: 120\ntags: [\"rock\", \"pop\", \"argentina\", \"90s\"]\n---\n\n## Intro\n[G] [B7] [Em] [C] [G] [D] [G] [D]\n\n## Verso 1\n[G] Flaca, no me [B7] claves\nTus puñales [Em] por la espalda, [C]\nTan profundo [G] no me duelen, [D]\nNo me hacen [G] mal. [D]\n[G] Lejos, en el [B7] centro\nDe la tierra, [Em] las raíces [C]\nDel amor, [G] donde estaban [D]\nQueda[G]rán. [D]\n\n## Verso 2\n[G] Entre no-me-olvides me de[B7]jé nuestros abriles\nOlvi[Em]dados en el fondo del pla[C]card,\nEn el cuarto de invi[G]tados, [D]\nEran tiempos do[G]rados, un pasado me[D]jor.\n\n[G] Aunque casi me equivoco y te [B7] digo poco a poco:\nNo me [Em] mientas, no me digas la ver[C]dad,\nNo te quedes ca[G]llada, no levantes la [D] voz\nNi me pidas per[G]dón. [D]\n\n[G] Aunque casi te confieso que tam[B7]bién\nHe sido un perro compa[Em]ñero, un perro ide[C]al\nQue aprendió a la[G]drar y a volver al ho[D]gar\nPara poder co[G]mer. [D]\n\n## Coro\n[G] Flaca, no me [B7] claves\nTus puñales [Em] por la espalda, [C]\nTan profundo [G] no me duelen, [D]\nNo me hacen [G] mal. [D]\n[G] Lejos, en el [B7] centro\nDe la tierra, [Em] las raíces [C]\nDel amor, [G] donde estaban [D]\nQueda[G]rán. [D] [G]\n"
  },
  {
    "id": "flor-marchita",
    "title": "Flor marchita",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/flor-marchita.md",
    "content": "---\ntitle: \"Flor marchita\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nEn cada hoja de un libro voy dibujando una flor\nque se parezca a tu cara en su encendido rubor\npero no lo he conseguido, el subir al altar\nrobarle una a la Virgen y así poderte cantar\nToma niña esta rosa plántala en tu balcón\nno la dejes se deshoja cuídala con amor\nsi la flor se marchita mi vida se acaba\nno juegues niña y dame la flor,\nsi la flor se marchita mi vida se acaba\nmátame antes que muera mi amor\nDe noche cuando me duermo sueño bendita ilusión\ntu a mi lado chiquita juntos paseando los dos\ntodas las noches los mismos no quiero yo mas soñar\nquiero que vengas conmigo y así poderte cantar\n## Estribillo\nToma niña esta rosa\n"
  },
  {
    "id": "fonseca",
    "title": "Fonseca",
    "artist": "Tuna Universitaria",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "popular",
      "español"
    ],
    "file": "canciones/fonseca.md",
    "content": "---\ntitle: \"Fonseca\"\nartist: \"Tuna Universitaria\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"popular\", \"español\"]\n---\n\n## Intro\n[Am] [E7] [Am]\n\n## Verso 1\n[Am] Adiós, aulas de mi que[E7]rer,\nDonde con ilusión mi carrera estu[Am]dié.\nAdiós, mi universi[E7]dad,\nCuyo reloj no volveré a escu[Am]char.\nAdiós, mi universi[E7]dad,\nCuyo reloj no volveré a escu[Am]char.\n\n## Verso 2\n[Am] Las calles están mo[E7]jadas\nY parece que llo[Am]vió,\nSon lágrimas de una [E7] niña\nPor el amor que per[Am]dió.\nSon lágrimas de una [E7] niña\nPor el amor que per[Am]dió.\n\n## Coro\n[Am] Triste y sola, sola se queda Fon[E7]seca,\nTriste y llorosa queda la universi[Am]dad,\nY los libros, y los libros empe[Dm]ñados\nEn el [Am] monte, en el [E7] monte de pie[Am]dad.\n\n## Verso 3\n[Am] ¿No te acuerdas cuando te de[E7]cía\nA la pálida luz de la [Am] luna?\nYo no puedo querer más que a [E7] una\nY esa una, mi vida, eres [Am] tú.\nYo no puedo querer más que a [E7] una\nY esa una, mi vida, eres [Am] tú.\n\n## Coro\n[Am] Triste y sola, sola se queda Fon[E7]seca,\nTriste y llorosa queda la universi[Am]dad,\nY los libros, y los libros empe[Dm]ñados\nEn el [Am] monte, en el [E7] monte de pie[Am]dad.\n"
  },
  {
    "id": "frenesi",
    "title": "Frenesí",
    "artist": "Alberto Domínguez",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "chachachá",
      "clásico"
    ],
    "file": "canciones/frenesi.md",
    "content": "---\ntitle: \"Frenesí\"\nartist: \"Alberto Domínguez\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"chachachá\", \"clásico\"]\n---\n\n## Intro\n[G] [Em] [Am] [Dmaj7] (x2)\n\n## Verso 1\n[G] Bésame [Em] tú a [Am] mí,\n[Dmaj7] Bésame i[G]gual que mi [Em] boca te be[Am]só, [Dmaj7]\n[G] Dame el frene[Em]sí [Am]\n[D] Que mi lo[G]cura te [C#m] dio. [F#]\n\n## Verso 2\n[B] ¿Quién si no [G#m] fui [C#m] yo\n[F#] Pudo ense[B]ñarte el ca[G#m]mino [C#m] del a[F#]mor?\n[B] Muerta mi alti[G#m]vez, [C#m]\nCuando mi or[F#]gullo ro[B]dó a tus pies. [Dmaj7]\n\n## Coro\n[Am] Quiero que [Dmaj7] vivas solo para [Am] mí, [Dmaj7]\nY que tú [Am] vayas por [Dmaj7] donde yo voy,\n[Am] Para que mi [Dmaj7] alma sea nomás de [G] ti,\n[Bm] [A#m] [Am] Bésame con frene[Dmaj7]sí. [G]\n\n## Verso 3\n[Am] Dame la [Dmaj7] luz que tiene tu mi[Am]rar [Dmaj7]\nY la ansie[Am]dad que entre tus [Dmaj7] labios vi,\n[Am] Esa lo[Dmaj7]cura de vivir y a[G]mar,\n[Bm] [A#m] [Am] Que es más que a[Dmaj7]mor, frene[G]sí.\n\n## Puente\n[Bmaj7] Hay en el beso que te [C] di: alma, pie[Bmaj7]dad, corazón.\n[C] Dime qué sabes tú sen[Bmaj7]tir, [C] lo mismo que [Amaj7] siento [Dmaj7] yo.\n\n## Coro\n[Am] Quiero que [Dmaj7] vivas solo para [Am] mí, [Dmaj7]\nY que tú [Am] vayas por [Dmaj7] donde yo voy,\n[Am] Para que mi [Dmaj7] alma sea nomás de [G] ti,\n[Bm] [A#m] [Am] Bésame con frene[Dmaj7]sí. [G]\n\n## Puente\n[Bmaj7] Hay en el beso que te [C] di: alma, pie[Bmaj7]dad, corazón.\n[C] Dime qué sabes tú sen[Bmaj7]tir, [C] lo mismo que [Amaj7] siento [Dmaj7] yo.\n\n## Outro\n[Am] Quiero que [Dmaj7] vivas solo para [Am] mí,\nY que tú [Dmaj7] vayas por donde yo voy,\n[Am] Para que mi [Dmaj7] alma sea nomás de [G] ti,\nBésame con frene[Dmaj7]sí,\nBésame con frene[G]sí.\n[C#m] [F#] Bésame con frene[B]sí. [G#m]\n"
  },
  {
    "id": "galopera",
    "title": "Galopera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/galopera.md",
    "content": "---\ntitle: \"Galopera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nEn un barrio de Asunción, gente viene, gente va;\nestá llamando el tambor: la galopa va a empezar.\nCon el sombrero llegó el patrón, señor San Blas.\nAmeniza la función la banda de Trinidad.\nDebajo de la enramada ya está formada la rueda\ny sale la galopera: la galopa va a empezar.\nLuciendo el fino alegraz, zarcillo de tres pendientes\nanillos siete ramales y rosario de coral.\nGalopera, baila tu danza hechicera.\nGalopera, va con su sombra de cuerda\nmeneando la cintura de su promesa de amor.\nLa morena galopera de la estirpe indio-latina\nva mostrando caminera sus dedos trenzas floridas.\nSobre su cabeza ergida lleva un cantaro nativo\nque le ofrece al peregrino la hermosa niña cuñá.\nGalopera, baila tu danza hechicera.\nGalopera, soy valiente soñado:\ndame un poco de agua fresca de tu cántaro de amor.\n"
  },
  {
    "id": "gaudeamus-igitur",
    "title": "Gaudeamus igitur",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/gaudeamus-igitur.md",
    "content": "---\ntitle: \"Gaudeamus igitur\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n(A capella)\n\n## Verso 1\n[C] Gaude[G]amus [C] igi[F]tur,\n[C] juvenes dum [G7] sumus; [C]\n[C] Gaude[G]amus [C] igi[F]tur,\n[C] juvenes dum [G7] sumus; [C]\n[C] Post jucundam [G] juventutem,\n[C] post molestam [G] senectutem,\n[C] nos ha[F]bebit [C] humus, [G7]\n[C] nos ha[F]bebit [C] hu[G7]mus. [C]\n\n## Verso 2\n[C] Vita [G] nostra [C] brevis [F] est,\n[C] brevi fini[G7]etur; [C]\n[C] venit [G] mors ve[C]loci[F]ter,\n[C] rapit nos a[G7]trociter,\n[C] nemi[F]ni par[C]cetur, [G7]\n[C] nemi[F]ni par[C]ce[G7]tur. [C]\n\n## Verso 3\n[C] Vivat Aca[G]demia, [C]\n[F] vivant pro[C]fessores, [G7]\n[C] vivat [G] membrum [C] quodli[F]bet,\n[C] vivant membra [G7] quaelibet,\n[C] semper [F] sint in [C] flore, [G7]\n[C] semper [F] sint in [C] flo[G7]re! [C]\n"
  },
  {
    "id": "gia-ta-lefta-ta-kaneis-ola",
    "title": "Gia ta lefta ta kaneis ola (Για τα λεφτά τα κάνεις όλα)",
    "artist": "Antypas",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "griego",
      "laiko",
      "2000s"
    ],
    "file": "canciones/gia-ta-lefta-ta-kaneis-ola.md",
    "content": "---\ntitle: \"Gia ta lefta ta kaneis ola (Για τα λεφτά τα κάνεις όλα)\"\nartist: \"Antypas\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"griego\", \"laiko\", \"2000s\"]\n---\n\n## Verso 1\n[E]                    [D]\nΓια τα λεφτά τα κάνεις όλα\n[E]                    [D]\nΓια τα λεφτά δεν μ' αγαπάς\n[E]                    [D]\nMα θα 'ρθει κάποτε η ώρα\n[E]                    [D]\nKαι δε θα ξέρεις που χρωστάς\n\nΠες μου πόσο με χρεώνεις\nΔυο φιλιά που με κερνάς\nΞέρω γιατί με πληγώνεις\nKαι γιατί με τυραννάς\n\nΓια τα λεφτά τα κάνεις όλα…\n\nΠες μου πόσα να πληρώσω\nTι χρωστάω τελικά\nΣ' αγαπώ και δεν αντέχω\nNα μην σ' εχω αγκαλιά\n\nΓια τα λεφτά τα κάνεις όλα…\n"
  },
  {
    "id": "girl",
    "title": "Girl",
    "artist": "The Beatles",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "folk",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/girl.md",
    "content": "---\ntitle: \"Girl\"\nartist: \"The Beatles\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"folk\", \"60s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[Am] [E7] [Am] [Dm] [C] [E7] [Am]\n\n## Verso 1\n[Am] Is there anybody [E7] going to listen [Am] to my story\n[Dm] All about the girl who came to [C] stay? [E7]\n[Am] She’s the kind of girl you want so [E7] much it makes you [Am] sorry,\n[Dm] Still you don’t regret a single [Am] day.\n\n## Coro\n[C] Ah, [Em] girl! [Dm] [G7]\n[C] Girl! [Em] [Dm7] [G7]\n\n## Verso 2\n[Am] When I think of all the times I’ve [E7] tried so hard to [Am] leave her,\n[Dm] She will turn to me and start to [C] cry. [E7]\n[Am] And she promises the earth to [E7] me and I be[Am]lieve her,\n[Dm] After all this time I don’t know [Am] why.\n\n## Coro\n[C] Ah, [Em] girl! [Dm] [G7]\n[C] Girl! [Em] [Dm7] [G7]\n\n## Puente\n[Dm] She’s the kind of girl who puts you [A] down\nWhen friends are there you feel a [Dm] fool. [A]\n[Dm] When you say she’s looking good,\nShe [A] acts as if it’s understood, she’s [Dm7] cool,\n[F] Oh, oh, [C] oh...\n\n## Coro\n[Em] Girl! [Dm7] [G7]\n[C] Girl! [Em] [Dm]\n\n## Verso 3\n[Am] Was she told when she was young that [E7] pain would lead to [Am] pleasure,\n[Dm] Did she understand it when they [C] said [E7]\n[Am] That a man must break his back to [E7] earn his day of [Am] leisure?\n[Dm] Will she still believe it when he’s [Am] dead?\n\n## Coro\n[C] Ah, [Em] girl! [Dm] [G7]\n[C] Girl! [Em] [Dm7] [G7]\n\n## Outro\n[Am] [E7] [Am] [Dm] [C] [E7] [Am]\n"
  },
  {
    "id": "gloria",
    "title": "Gloria",
    "artist": "Umberto Tozzi",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "70s"
    ],
    "file": "canciones/gloria.md",
    "content": "---\ntitle: \"Gloria\"\nartist: \"Umberto Tozzi\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[C] [F] (4)\nGloria, manchi tu nell′aria\nManchi ad una mano che lavora piano\nManchi a questa bocca, che cibo più non tocca\nÈ sempre questa storia che lei la chiamo Gloria\n[Dm] [G7] [C] [F7]+ [A] # [C] [F]\nGloria sui tuoi fianchi, la mattina nasce il sole\nEntra odio ed esce amore, dal nome Gloria\n[C] [F] (2) [C] [A#] [C] [F]\nGloria. manchi tu nell'aria\nManchi come il sale, manchi più del Sole\nSciogli questa neve, che soffoca il mio petto\nT′aspetto Gloria\n[C] [F] (2) [Dm] [G7] [C] [F7]+ [A] # [C] [F]\nGloria (Gloria) chiesa di campagna (Gloria)\nAcqua nel deserto (Gloria)\nLascio aperto il cuore (Gloria)\nScappa senza far rumore\nDal lavoro, dal tuo letto,\nDai gradini di un altare, t'aspetto Gloria\n[C] [F] (4)\nAh-ah-ah, ah-ah-ah, Gloria\nPer chi accende il giorno\nE invece di dormiré, con la memoria torna\nA un tuffo nei papaveri, in una terra libera\nPer chi respira nebbia, per chi respira rabbia\n[Dm] [G7] [C] [F7]+ [A] # [C] [F]\nPer me che senza Gloria\nCon te nuda sul divano\nFaccio stelle di cartone\nPensando a Gloria\n[C] [F] (2) [C] [A#] [C] [F]\nGloria. manchi tu nell'aria\nManchi come il sale, manchi più del Sole\nSciogli questa neve, che soffoca il mio petto\nT′aspetto Gloria\n[C] [F] (2) [Dm] [G7] [C] [F7]+ [A] # [C] [F]\nGloria (Gloria) chiesa di campagna (Gloria)\nAcqua nel deserto (Gloria)\nLascio aperto il cuore (Gloria)\nScappa senza far rumore\nDal lavoro, dal tuo letto,\nDai gradini di un altare, t'aspetto Gloria\n"
  },
  {
    "id": "granada",
    "title": "Granada",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/granada.md",
    "content": "---\ntitle: \"Granada\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[E]-[F]-[E] -[F]-[Dm]- [E]-[E]-[E]\nGRANADA, [C] TIERRA SOÑADA POR [Am] MI;\nMI CANTAR [Am] SE [G] VUELVE [C] GITANO\nCUANDO [F] ES PARA [E] TI.\nMI CANTAR [E] HECHO DE [E] [F] FANTASIA,\nMI CANTAR, [E] FLOR DE [F] MELANCOLIA,\nQUE YO TE [Dm] VENGO A [G] [E] [E] [E] DAR.\n[C] GRANADA, TIERRA ENSANGRENTADA\nEN TARDES DE [G] TOROS,\n[Dm] MUJER QUE CONSERVA [F] EL [G] EMBRUJO\nDE LOS OJOS [C] MOROS.\n## Verso 1\nTE SUEÑO REBELDE Y GITANA\nCUBIERTA DE [Em] FLORES,\nY [B7] BESO TU BOCA DE [Em] GRANA,\nJUGOSA [B7] MANZANA,\nQUE ME HABLA DE [Em] AMORES. [G] (AD LIBITUM)\nGRANADA\n[C] GRANADA, MANOLA CANTADA\nEN COPLAS [G] PRECIOSAS,\n[Dm] NO TENGO OTRA [F] COSA [G] QUE DARTE\nQUE UN RAMO DE [C] ROSAS.\nDE ROSAS DE [C7] SUAVE [F] FRAGANCIA\nQUE [Fm] LE DIERAN [C] MARCO\nA LA [G] VIRGEN [C] MORENA.\n[G#] GRANADA, TU [Fm6] TIERRA ESTA [C] LLENA\nDE LINDAS [G] MUJERES\nDE SANGRE Y DE [C] SOL.\n[C] DE [C] [G] [F] [Dm] [G] ROSAS...\n[G#] GRANADA, TU [Fm6] TIERRA ESTA [C] LLENA\nDE LINDAS [G] MUJERES\nDE SANGRE Y DE [C] [Fm] [C] SOL.\n"
  },
  {
    "id": "guantanamera",
    "title": "Guantanamera",
    "artist": "Tradicional",
    "key": "G",
    "capo": 0,
    "tempo": 110,
    "tags": [
      "latino",
      "folk",
      "fácil",
      "clásico",
      "tuna",
      "español"
    ],
    "file": "canciones/guantanamera.md",
    "content": "---\ntitle: \"Guantanamera\"\nartist: \"Tradicional\"\nkey: \"G\"\ncapo: 0\ntempo: 110\ntags: [\"latino\", \"folk\", \"fácil\", \"clásico\", \"tuna\", \"español\"]\n---\n\n// Una de las canciones más fáciles para empezar: sólo usa G - C - D\n\n## Coro\n[G] Guantanamera, [C] guajira [D] guantanamera\n[G] Guantanamera, [C] guajira [D] guantanamera\n[G] Guantanamera, [C] guajira [D] guantanamera\n[G] Guantanamera, [C] guajira [D] guantanamera\n\n## Verso 1\n[G] Yo soy un [C] hombre sin[D]cero\n[G] De donde [C] crece la [D] palma\n[G] Yo soy un [C] hombre sin[D]cero\n[G] De donde [C] crece la [D] palma\n[G] Y antes de [C] morirme [D] quiero\n[G] Cantar mis [C] versos del [D] alma\n\n## Coro\n[G] Guantanamera, [C] guajira [D] guantanamera\n[G] Guantanamera, [C] guajira [D] guantanamera\n\n## Verso 2\n[G] Mi verso es [C] de un verde [D] claro\n[G] Y de un car[C]mín encen[D]dido\n[G] Mi verso es [C] de un verde [D] claro\n[G] Y de un car[C]mín encen[D]dido\n[G] Mi verso es [C] un ciervo [D] herido\n[G] Que busca en [C] el monte a[D]mparo\n\n## Coro\n[G] Guantanamera, [C] guajira [D] guantanamera\n[G] Guantanamera, [C] guajira [D] guantanamera\n"
  },
  {
    "id": "ha-ahava-hayeshana",
    "title": "Ha'ahavá Hayeshaná (האהבה הישנה)",
    "artist": "Shlomo Artzi",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "hebreo",
      "pop",
      "balada"
    ],
    "file": "canciones/ha-ahava-hayeshana.md",
    "content": "---\ntitle: \"Ha'ahavá Hayeshaná (האהבה הישנה)\"\nartist: \"Shlomo Artzi\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"hebreo\", \"pop\", \"balada\"]\n---\n\n## Transliteración\n[Am] [Em] [F]/ [C] [Em] ([F]/[Dm]) [G] (2)\nHa'ahavá hayeshaná, zot shebarja li\nMunajat sham ve'af ejad kvar lo, nogue'a\nMizman lifney kol hasratim hapornografim\nHayá od mashehu, pashut mitga'ague'a\n\n[Am] [Em] [F]/ [C] [Em] ([F]/[Dm]) [G] (2)\nHaqinorot hametuqim lo menaguim li\nLo ashaqer laj, sheetzli hakol beseder\nEin shum patentim haolam, nia kvar guimiq\nAz boi venajzor lintimiut bajeder\n\n[Am] [Em] [F] [A#] ([Am])-[E] (2)\nBishlat rajok, mabit rajok,\nve'at shuv loveshet laj simlat kalá\nV'ani taku'a bajalifat jayenu\nBishlat rajok mabit rajok,\nLo, ani lo ani'aj laj\nAd sheha'ahava tajzor eleinu\n\n[Am] [Em] [F]/ [C] [Em] ([F]/[Dm]) [G] (2)\nAt yoda'at lo hayiti sham rak stam kaj\nHanevi'im kvar metu ve'en mi sheyenabe li\nJalaliyot tasot lema'ala velamata\nMitoj shir ga'agu'im kmo shenidmeh li\n\n[Am] [Em] [F] [A#] ([Am])-[E] (2)\nBishlat rajok, mabit rajok,\nve'at shuv loveshet laj simlat kalá\nV'ani taku'a bajalifat jayenu\nBishlat rajok mabit rajok,\nLo, ani lo ani'aj laj\nAd sheha'ahava tajzor eleinu\n\n## Original\n[Am] [Em] [F]/ [C] [Em] ([F]/[Dm]) [G] (2)\n\n[Am] [Em] [F]/ [C] [Em] ([F]/[Dm]) [G] (2)\n,האהבה הישנה, זאת שברחה לי\nמונחת שם ואף אחד כבר לא נוגע\nמזמן לפני כל הסרטים הפורנוגרפיים\nהיה עוד משהו פשוט להתגעגע\n\n[Am] [Em] [F]/ [C] [Em] ([F]/[Dm]) [G] (2)\nהכינורות המתוקים לא מנגנים לי\nלא אשקר לך שאצלי הכל בסדר\nאין שום פטנטים, העולם נהיה כבר גימיק\nאז בואי ונחזור לאינטימיות בחדר\n\n[Am] [Em] [F] [A#] ([Am])-[E] (2)\nבשלט רחוק, מביט רחוק\nאת שוב לובשת לך שמלת כלה\nואני תקוע בחליפת חיינו\nבשלט רחוק מביט רחוק\nלא אני לא אניח לך\nעד שהאהבה\nתחזור אלינו\n\n[Am] [Em] [F]/ [C] [Em] ([F]/[Dm]) [G] (2)\nאת יודעת לא הייתי שר לך סתם כך\nהנביאים כבר מתו, ואין מי שינבא לי\nחלליות עפות למעלה ולמטה\nפתאום זה שיר געגועים או שנדמה לי...\n\n[Am] [Em] [F] [A#] ([Am])-[E] (2)\nבשלט רחוק, מביט רחוק\nאת שוב לובשת לך שמלת כלה\nואני תקוע בחליפת חיינו\nבשלט רחוק מביט רחוק\nלא אני לא אניח לך\nעד שהאהבה\nתחזור אלינו\n"
  },
  {
    "id": "habanera",
    "title": "Habanera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/habanera.md",
    "content": "---\ntitle: \"Habanera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nHA\n[A]-[E]-[A]-[A7]-[D]\n[A] [E] [Bm] [F#] [A] [Dm] L\nm\nDICEN LOS QUE NO HAN QUERIDO\nQUE NO SE MUERE DE [E] AMOR\nPERO SE VIVE MURIENDO\nY ASI ES COMO VIVO YO [A] [Am] (BIS)\n[A] CUANDO UNA CANARIA QUIERE\nA QUIEN LA SABE [E] QUERER\nDE TANTO QUERER SE MUERE\nY MUERTA QUIERE [A] TAMBIEN.\nTRISTE ES LA NOCHE EN EL MAR\n[A7] TRISTE ES LA NOCHE SIN [D] LUNA\n[Dm] PERO MAS TRISTE ES [A] AMAR\n[F#] SIN [Bm] ESPERANZA [A] [E] NINGUNA.\nTUVE UNA NOVIA [Am] CANARIA\nQUE AL MORIR SE [E] CONDENO\nPORQUE ME ENTREGO SU ALMA\nEN UN BESO QUE ME DIO [A] [Am] (BIS)\n[A] NO PUEDES NEGAR QUE TE AMO\nPORQUE TU PECHO [E] MANTIENE\nLA CARTA QU TE ESCRIBI\nY EL PAÑUELO QUE ME [A] TIENES\nBANERA\nA\nPERMITA DIOS AL IMPIO\n[A7] QUE BESE CON ANSIA [D] LOCA\n[Dm] HALLAR HUMEDA TU [A] BOCA\n[F#] DEL [Bm] ULTIMO BESO [A] [E] MIO.\nDE MI CORAZON AL [Am] TUYO\nVA PENDIENDO UNA [E] CADENA\nTODA LLENA DE SUSPIROS\n[Am]\n[A] DE SUSPIROS TODA LLENA (BIS)\n[A] UN BESO PROMETI DARTE\nQUE TU BOCA NO [E] MANCHARA\nY TE LO DI EN UNA COPLA\nMI PROMESA FUE [A] LOGRADA\nOJOS RASGADOS Y BELLOS\n[A7] NO ME MIREIS CON [D] ENOJO\n[Dm]\n[A] QUE NO HAY QUIEN MIRE A ESOS\n)OJOS\n[F#] QUE NO SE [Bm] ENAMORE [E] DE [A] ELLOS(BIS)\n"
  },
  {
    "id": "habaneras-de-cadiz",
    "title": "Habaneras de Cádiz",
    "artist": "Carlos Cano",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "habanera",
      "copla",
      "andaluz",
      "tuna",
      "español"
    ],
    "file": "canciones/habaneras-de-cadiz.md",
    "content": "---\ntitle: \"Habaneras de Cádiz\"\nartist: \"Carlos Cano\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"habanera\", \"copla\", \"andaluz\", \"tuna\", \"español\"]\n---\n\n## Intro\n[Am] [E] [Am] [E]\n\n## Verso 1\n[Am] Desde que estuve, niña, en La Habana\nNo se me puede olvi[E]dar,\nTanto Cádiz junto a mi ventana, tacita lejana,\nAquella mañana pude contem[Am]plar.\nLas olas de La Ca[Dm]leta, que es plata quieta,\nRompían contra las [Am] rocas de aquel paseo,\nQue al bambo[E7]leo de aquellas bocas\nAllí le llaman El Male[Am]cón.\nHabía coches de ca[Dm]ballos, que era por mayo,\nSonaban por la Ala[Am]meda, por Puerta Tierra,\nY me tra[E7]ían, ay, tierra mía,\nDesde mi Cádiz el mismo [Am] son.\nEl son de los [E7] Puertos, dulzor de gua[Am]yaba,\nCalabazas, [E7] huertos...\nAún pregunto quién me lo can[Am]taba.\n\n## Coro\n[Am] Que tengo un amor en La [E] Habana y el [Am] otro en Andalu[E]cía,\n[Am] No te he visto yo a ti, [E] tierra mía,\n[Am] Más cerca que la ma[G7]ñana que apa[C]reció en mi ven[F]tana\nDe La Ha[E]bana colonial.\n[F] Tó Cádiz, [E] la Catedral, [F] La Viña y [E] El Menti[F]dero, [E]\nY ve[A]rán que no exagero\nSi al can[E]tar la habanera re[A]pito:\nLa Ha[E7]bana es Cádiz con más negritos,\nCádiz, La Ha[E]bana con más sa[A]lero.\n\n## Verso 2\n[Am] Verán que tengo mi alma en La Habana\nNo se me puede olvi[E]dar,\nCanto un tango y es una habanera, la misma manera\nTan dulce y galana y el mismo com[Am]pás.\nPor la parte del Ca[Dm]ribe así se escribe\nCuando una canción de a[Am]mores, canción tan rica,\nSe la de[E7]dican los trovadores\nA una muchacha o a una ciu[Am]dad.\nY yo, Cádiz, te de[Dm]dico y te lo explico\nPor qué te canto este [Am] tango que sabe a mango,\nDe esta ma[E7]nera esta habanera\nDe piriñaca y de Carna[Am]val.\nSon de chiri[E7]gota, sabor de me[Am]laza,\nGuantánamo y [E7] Rota.\n¡Que lo canta ya un coro en la [Am] plaza!\n\n## Coro Final\n[Am] Que tengo un amor en La [E] Habana y el [Am] otro en Andalu[E]cía,\n[Am] No te he visto yo a ti, [E] tierra mía,\n[Am] Más cerca que la ma[G7]ñana que apa[C]reció en mi ven[F]tana\nDe La Ha[E]bana colonial.\n[F] Tó Cádiz, [E] la Catedral, [F] La Viña y [E] El Menti[F]dero, [E]\nY ve[A]rán que no exagero\nSi al can[E]tar la habanera re[A]pito:\nLa Ha[E7]bana es Cádiz con más negritos,\nCádiz, La Ha[E]bana con más sa[A]lero.\n"
  },
  {
    "id": "hallelujah",
    "title": "Hallelujah",
    "artist": "Leonard Cohen",
    "key": "C",
    "capo": 0,
    "tempo": 60,
    "tags": [
      "folk",
      "balada",
      "classic",
      "arpegios",
      "himno"
    ],
    "file": "canciones/hallelujah.md",
    "content": "---\ntitle: \"Hallelujah\"\nartist: \"Leonard Cohen\"\nkey: \"C\"\ncapo: 0\ntempo: 60\ntags: [\"folk\", \"balada\", \"classic\", \"arpegios\", \"himno\"]\n---\n\n// Tocar con compás de 6/8 o arpegio suave\n\n## Intro\n[C] [Am] [C] [Am]\n\n## Verso 1\nI've [C] heard there was a [Am] secret chord\nThat [C] David played, and it [Am] pleased the Lord\nBut [F] you don't really [G] care for music, [C] do you? [G]\nIt [C] goes like this: the [F] fourth, the [G] fifth\nThe [Am] minor fall, the [F] major lift\nThe [G] baffled king com[E7]posing Halle[Am]lujah\n\n## Coro\nHalle[F]lujah, Halle[Am]lujah\nHalle[F]lujah, Halle[C]lu---[G]jah [C] [Am] [C] [Am]\n\n## Verso 2\nYour [C] faith was strong but you [Am] needed proof\nYou [C] saw her bathing [Am] on the roof\nHer [F] beauty and the [G] moonlight over[C]threw you [G]\nShe [C] tied you to a [F] kitchen [G] chair\nShe [Am] broke your throne, and she [F] cut your hair\nAnd [G] from your lips she [E7] drew the Halle[Am]lujah\n\n## Coro\nHalle[F]lujah, Halle[Am]lujah\nHalle[F]lujah, Halle[C]lu---[G]jah [C] [Am] [C] [Am]\n\n## Verso 3\nMaybe [C] there's a God a[Am]bove\nAnd [C] all I ever [Am] learned of love\nWas [F] how to shoot at [G] someone who out[C]drew you [G]\nAnd it's [C] not a cry you can [F] hear at [G] night\nIt's [Am] not somebody who's [F] seen the light\nIt's a [G] cold and it's a [E7] broken Halle[Am]lujah\n\n## Coro Final\nHalle[F]lujah, Halle[Am]lujah\nHalle[F]lujah, Halle[C]lu---[G]jah [C]\n"
  },
  {
    "id": "hejo-spann-den-wagen-an",
    "title": "Hejo, spann den Wagen an",
    "artist": "Popular",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "alemán",
      "popular",
      "tradicional",
      "canon"
    ],
    "file": "canciones/hejo-spann-den-wagen-an.md",
    "content": "---\ntitle: \"Hejo, spann den Wagen an\"\nartist: \"Popular\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"alemán\", \"popular\", \"tradicional\", \"canon\"]\n---\n\n## Verso 1\n[Dm] [C] [B7] [A7]// [Em] [D] [C] [B7]\nHejo, spann den Wagen an,\nDenn der Wind treibt Regen übers Land\nHol die goldnen Garben,\nHol die goldnen Garben.\n\nHi ho! Nobody home.\nMeat nor drink nor money have I none   /noun/\nYet I will be merry, still I will be merry.\n\nVent frais, vent du matin,\nVent qui souffle au sommet de grands pins,\nJoie du vent qui passe, allons dans le grand\n\nBrisa de amanecer,\nQué placer produces al correr,\nQué feliz será, quien goce de la …\n"
  },
  {
    "id": "het-is-een-nacht",
    "title": "Het is een nacht",
    "artist": "Guus Meeuwis & Vagant",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "neerlandés",
      "pop",
      "90s",
      "clásico"
    ],
    "file": "canciones/het-is-een-nacht.md",
    "content": "---\ntitle: \"Het is een nacht\"\nartist: \"Guus Meeuwis & Vagant\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"neerlandés\", \"pop\", \"90s\", \"clásico\"]\n---\n\n> Arpegio\n\n## Intro\n[Em] [C] [G] [D] (2)\n\n## Verso 1\nJe [Em] vraagt of ik zin heb, in een siga[C]ret, 't is twee uur 's [G] nachts, we liggen op [D] bed\nIn een ho[Em]tel in een stad, waar niemand ons [C] hoort, waar niemand ons [G] kent, en niemand ons [D] stoort\nOp de [C] vloer, ligt een lege fles [G] wijn, en kleding[D]stukken, die van jou of mij kunnen [D] zijn;\nEen [C] schemering, de radio [G] zacht, en deze [C] nacht heeft alles, wat ik van een [D] nacht verwacht. (N.C.)\n\n## Coro\nHet is een [G] nacht, die je nor[D]maal alleen in [Em] films [C] ziet,\nHet is een [G] nacht, die wordt be[D]zongen in het [Em] mooiste [C] lied.\nHet is een [G] nacht waarvan ik [D] dacht dat ik hem, [Em] nooit beleven [C] zou,\nMaar van[G]nacht beleef ik [D] hem, met [Em] jou, [C] oh, [G] oh, [D] oh (N.C.)\n\n## Verso 2\nIk ben nog [Em] wakker, en ik [C] staar naar het plafond, en ik [G] denk aan hoe de dag, lang geleden be[D]gon:\nhet zo[Em]maar ervan[C]door gaan met jou, niet [G] wetend waar de reis, [D] eindigen zou.\nNu lig ik [C] hier, in een wild[G]vreemde stad, en heb [D] net de nacht van mijn leven ge[D]had;\nMaar he[C]laas, er komt weer [G] licht door de ramen,\nHoewel [C] voor ons de wereld, van[D]nacht heeft stil gestaan.\n\n## Coro\nHet is een nacht, die je normaal alleen in films ziet\nHet is een nacht, die wordt bezongen in het mooiste lied\nHet is een nacht waarvan ik dacht dat ik hem, nooit beleven zou,\nMaar vannacht beleef ik hem, met jou, ou... (2)\n\n## Puente\nMaar een [C] lied blijft slechts bij woorden, een [G] film is in scène ge[D]zet, maar [C] deze nacht met jou, is [G] levens[D]echt.\n\n## Coro Final\nHet is een nacht, die je normaal alleen in films ziet (a capella)\nHet is een nacht, die wordt bezongen in het mooiste lied (a capella)\nHet is een nacht waarvan ik dacht dat ik hem, nooit beleven zou,\nMaar vannacht beleef ik hem, met jou, ou... (2)\nJa, ik hou alleen nog maar van jou (2)\n"
  },
  {
    "id": "het-kleine-cafe-aan-de-haven",
    "title": "Het kleine café aan de haven",
    "artist": "Vader Abraham",
    "key": "Gm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "neerlandés",
      "popular",
      "clásico",
      "70s"
    ],
    "file": "canciones/het-kleine-cafe-aan-de-haven.md",
    "content": "---\ntitle: \"Het kleine café aan de haven\"\nartist: \"Vader Abraham\"\nkey: \"Gm\"\ncapo: 0\ntempo: 100\ntags: [\"neerlandés\", \"popular\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[Gm]                 *\nDe avondzon valt over straten en pleinen,\n*                                     [D]\nde gouden zon zakt in de stad.\n*                     *\nEn mensen die moe in hun huizen verdwijnen,\n[D7]                   [Gm]\nze hebben de dag weer gehad.\n*               *\nDe neonreclame die knibbelt langs ramen,\n[Gm7]                   [Cm]\nhet motregent zachtjes op straat.\n*                         [Gm]\nDe stad lijkt gestorven toch klinkt er muziek,\n[D7]                     [G]      *\nuit een deur die nog wijd open staat.\n[G]\nDaar in dat kleine cafe aan de haven,\n[D]\nDaar zijn de mensen gelijk en tevree.\n[C]        *                 [G]      *\nDaar in dat kleine cafe aan de haven,\n[D]               [D7]             [Gm]      *\nDaar telt je geld of wie je bent niet meer mee.\n\n[Gm]\nNancy en hiver, une neige mouillée\n[D]\nUne fille entre dans un café\nMoi, je bois mon verre, elle s'installe à côté\n[D7]            [Gm]\nJe ne sais pas comment l'aborder\nLa pluie, le beau temps, ça n'a rien de génial\n[Gm7]                            [Cm]\nMais c'est bien pour forcer son étoile.\n*                         [Gm]\nPuis vient le moment où l'on parle de soi\n[D7]                                [G]\nEt la neige a fondu sous nos pas.\n[G]\nOn s'est connus au café des trois colombes\n[D]\nAu rendez-vous des amours sans abri\n[C]        *                                [G]      *\nOn était bien, on se sentait seuls au monde\n[D]                       [D7]             [Gm]\nOn n'avait rien, mais on avait toute la vie\n"
  },
  {
    "id": "hey-jude",
    "title": "Hey Jude",
    "artist": "The Beatles",
    "key": "G",
    "capo": 0,
    "tempo": 74,
    "tags": [
      "rock",
      "60s",
      "classic",
      "balada",
      "fácil"
    ],
    "file": "canciones/hey-jude.md",
    "content": "---\ntitle: \"Hey Jude\"\nartist: \"The Beatles\"\nkey: \"G\"\ncapo: 0\ntempo: 74\ntags: [\"rock\", \"60s\", \"classic\", \"balada\", \"fácil\"]\n---\n\n// Tocado en clave de G (versión fácil para guitarra, o en F en tono original)\n## Verso 1\n[G] Hey Jude, don't make it [D] bad\nTake a [D7] sad song and make it [G] better\nRe[C]member to let her into your [G] heart\nThen you can [D] start to make it [G] better\n\n## Verso 2\n[G] Hey Jude, don't be a[D]fraid\nYou were [D7] made to go out and [G] get her\nThe [C] minute you let her under your [G] skin\nThen you be[D]gin to make it [G] better\n\n## Puente 1\n[G7] And anytime you feel the [C] pain, hey Jude, re[Am]frain\nDon't carry the [D/F#] world upon your [G] shoulders\n[G7] For well you know that it's a [C] fool who plays it [Am] cool\nBy making his [D/F#] world a little [G] colder\nDa da da [G7] da... da da [D7] da da...\n\n## Verso 3\n[G] Hey Jude, don't let me [D] down\nYou have [D7] found her, now go and [G] get her\nRe[C]member to let her into your [G] heart\nThen you can [D] start to make it [G] better\n\n## Puente 2\n[G7] So let it out and let it [C] in, hey Jude, be[Am]gin\nYou're waiting for [D/F#] someone to per[G]form with\n[G7] And don't you know that it's just [C] you, hey Jude, you'll [Am] do\nThe movement you [D/F#] need is on your [G] shoulder\nDa da da [G7] da... da da [D7] da da...\n\n## Verso 4\n[G] Hey Jude, don't make it [D] bad\nTake a [D7] sad song and make it [G] better\nRe[C]member to let her under your [G] skin\nThen you'll be[D]gin to make it [G] better, better, better, better, better, yeah!\n\n## Outro (El gran coro final)\n[G] Na na na [F] na na na na\n[C] Na na na na, hey [G] Jude\n[G] Na na na [F] na na na na\n[C] Na na na na, hey [G] Jude (repetir y desvanecer)\n"
  },
  {
    "id": "hijo-de-la-luna",
    "title": "Hijo de la luna",
    "artist": "Mecano",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "clásico"
    ],
    "file": "canciones/hijo-de-la-luna.md",
    "content": "---\ntitle: \"Hijo de la luna\"\nartist: \"Mecano\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"clásico\"]\n---\n\n## Intro\n[Em] [Bm] [C] [D7]\n\n## Verso 1\n[Em] Tonto el que no [Bm] entienda,\n[C] Cuenta una le[D7]yenda\n[G] Que una hembra gi[D]tana\n[Em] Conjuró a la [Bm] luna [C] hasta el amane[D7]cer.\n[Em] Llorando pe[D]día, al lle[Em]gar el [D] día,\n[C] Desposar un ca[D7]lé.\n\n## Verso 2\n[Em] Tendrás a tu [Bm] hombre, [C] piel mo[D7]rena,\n[Em] Desde el cielo ha[Bm]bló la [C] luna [D7] llena.\n[G] Pero a cambio [D] quiero el [Em] hijo pri[Bm]mero\n[C] Que le engendres a [D7] él,\n[Em] Que quien sufre in[D]mola para [Em] no estar [D] sola,\n[C] Poco le iba a que[D7]rer.\n\n## Coro\n[F#] Luna, quieres ser [Bm] madre\n[F#m] Y no encuentras que[G]rer que te [F#7] haga mu[Bm]jer.\nDime, [D] luna de [F#7] plata, ¿qué pre[Bm]tendes hacer\nCon un [F#7] niño de [Bm] piel?\n[Em] ¡Ah-ah-ah, ah-ah-ah! Hijo de la luna.\n\n## Verso 3\n[Em] De padre ca[Bm]nela na[C]ció un [D7] niño,\n[Em] Blanco como el [Bm] lomo de un ar[C]mi[D7]ño,\n[G] Con los ojos [D] grises en [Em] vez de acei[Bm]tuna,\n[C] Niño albino de [D7] luna.\n¡Mal[Em]dita su es[D]tampa! Este [Em] hijo es de un [D] payo\n[C] Y yo no me lo [D7] callo.\n\n## Verso 4\n[Em] Gitano al cre[Bm]erse des[C]hon[D7]rado,\n[Em] Se fue a su mu[Bm]jer, cu[C]chillo en [D7] mano:\n\"¿De [G] quién es el [D] hijo? Me has en[Em]gañao [Bm] fijo\",\n[C] Y de muerte la hi[D7]rió.\n[Em] Luego se hizo al [D] monte con el [Em] niño en [D] brazos,\n[C] Y allí lo abando[D7]nó.\n\n## Coro\n[F#] Luna, quieres ser [Bm] madre\n[F#m] Y no encuentras que[G]rer que te [F#7] haga mu[Bm]jer.\nDime, [D] luna de [F#7] plata, ¿qué pre[Bm]tendes hacer\nCon un [F#7] niño de [Bm] piel?\n[Em] ¡Ah-ah-ah, ah-ah-ah! Hijo de la luna.\n\n## Verso 5\n[Em] Y en las noches que [Bm] haya [C] luna [D7] llena,\n[Em] Será porque el [Bm] niño esté de [C] bue[D7]nas.\n[G] Y si el niño [D] llora, mengua[Em]rá la [Bm] luna\n[C] Para hacerle una [D7] cuna,\n[Em] Y si el niño [D] llora, mengua[Em]rá la [D] luna\n[C] Para hacerle una [D7] cuna.\n\n## Coro\n[F#] Luna, quieres ser [Bm] madre\n[F#m] Y no encuentras que[G]rer que te [F#7] haga mu[Bm]jer.\nDime, [D] luna de [F#7] plata, ¿qué pre[Bm]tendes hacer\nCon un [F#7] niño de [Bm] piel?\n[Em] ¡Ah-ah-ah, ah-ah-ah! Hijo de la luna.\n"
  },
  {
    "id": "hit-the-road-jack",
    "title": "Hit the Road Jack",
    "artist": "Ray Charles",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "r&b",
      "soul",
      "classic",
      "60s",
      "inglés"
    ],
    "file": "canciones/hit-the-road-jack.md",
    "content": "---\ntitle: \"Hit the Road Jack\"\nartist: \"Ray Charles\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"r&b\", \"soul\", \"classic\", \"60s\", \"inglés\"]\n---\n\n## Intro\n[Am] [G] [F] [E7]\n\n## Coro\nHit the [Am] road [G] Jack and [F] don't you come [E7] back\nNo [Am] more, no [G] more, no [F] more, no [E7] more\nHit the [Am] road [G] Jack and [F] don't you come [E7] back no [Am] more [G] [F] [E7]\n(What'd you say?)\nHit the [Am] road [G] Jack and [F] don't you come [E7] back\nNo [Am] more, no [G] more, no [F] more, no [E7] more\nHit the [Am] road [G] Jack and [F] don't you come [E7] back no [Am] more [G] [F] [E7]\n\n## Verso 1\nOh [Am] woman, oh [G] woman, don't [F] treat me so [E7] mean\nYou're the [Am] meanest old [G] woman that I've [F] ever [E7] seen\nI [Am] guess if you [G] say so\nI'll [F] have to pack my [E7] things and go (that's right)\n\n## Coro\nHit the [Am] road [G] Jack and [F] don't you come [E7] back\nNo [Am] more, no [G] more, no [F] more, no [E7] more\nHit the [Am] road [G] Jack and [F] don't you come [E7] back no [Am] more [G] [F] [E7]\n\n## Verso 2\nNow [Am] baby, listen [G] baby, don't you [F] treat me this [E7] way\n'Cause [Am] I'll be back on my [G] feet some[F]day [E7]\nDon't [Am] care if you [G] do 'cause it's [F] under[E7]stood\nYou ain't [Am] got no money, you [G] just ain't no [F] good [E7]\nWell, I [Am] guess if you [G] say so\nI'll [F] have to pack my [E7] things and go (that's right)\n\n## Coro\nHit the [Am] road [G] Jack and [F] don't you come [E7] back\nNo [Am] more, no [G] more, no [F] more, no [E7] more\nHit the [Am] road [G] Jack and [F] don't you come [E7] back no [Am] more [G] [F] [E7]\n"
  },
  {
    "id": "hojas-muertas",
    "title": "Hojas muertas",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/hojas-muertas.md",
    "content": "---\ntitle: \"Hojas muertas\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n[Am] Oh, yo qui[D7]siera que te acor[G]daras\n[C] de aquellos [Am] días en que éramos [B7] felices;\n[Em] el sol brillaba con más ardor\ny las [Am] hojas del [B7] otoño ca[Em]ían.\n\n## Coro\nLas [Am] hojas [D7] muertas van cayen[G]do [C]\ncomo el re[Am]cuerdo [B7] de nuestro a[Em]mor;\ny el [Am] viento [D7] del norte las lle[G]va [C]\nhacia la [Am] noche [B7] del frío y del do[Em]lor.\n"
  },
  {
    "id": "horas-de-ronda",
    "title": "Horas de ronda",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/horas-de-ronda.md",
    "content": "---\ntitle: \"Horas de ronda\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n(Estribillo):\nHoras de ronda de la alegre juventud\nQue abren al viento sus anhelos de inquietud\nSal niña hermosa sal pronto a tu balcón\nQue un estudiante te canta con pasión\nHoras de ronda que la noche guardará\nComo recuerdos que jamás se borrarán\nLa estudiantina te dice adiós mujer\nY no suspires que pronto ha de volver\n## Instrumental\nRasga el silencio de la noche una canción\nQue busca abrigo en un amante corazón\nHoras de ronda, rumor de capas\nY una letrilla que se enreda en un balcón\nTras los cristales una sombra femenina\nEscucha atenta temblorosa de emoción\n## Estribillo\nHOY ESTOY AQUÍ\n[F]-[C]-[F]-[C]-[F]-  [C]-[G7]-[C]-[G7]-  [E]-[Am]-[E]-[Am]\n[F]-[C]-      [G7]-[C]-[G7]   -[E]-[Am]\nHOY ESTOY AQUÍ [F] MAÑANA ME [C] VOY\n[F] PÁSADO [C] MAÑANA [E] DONDE ME [Am] ENCONTRARE\nHOY ESTOY [F] AQUÍ MAÑANA ME [C] VOY\n[F] PÁSADO [C] MAÑANA [E] DONDE ME [Am] ENCONTRARE\n[G]                                                              [C]\n"
  },
  {
    "id": "hotel-california",
    "title": "Hotel California",
    "artist": "The Eagles",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "classic",
      "70s",
      "himno",
      "inglés"
    ],
    "file": "canciones/hotel-california.md",
    "content": "---\ntitle: \"Hotel California\"\nartist: \"The Eagles\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"classic\", \"70s\", \"himno\", \"inglés\"]\n---\n\n## Intro\n[Am] [E7] [G] [D] / [F] [C] [Dm] [E7] (2)\n\n## Verso 1\n[Am] On a dark desert highway, [E7] cool wind in my hair\n[G] Warm smell of colitas, [D] rising up through the air\n[F] Up ahead in the distance, [C] I saw a shimmering light\n[Dm] My head grew heavy and my sight grew dim, [E7] I had to stop for the night\n[Am] There she stood in the doorway, [E7] I heard the mission bell\n[G] And I was thinking to myself: \"This could be [D] Heaven or this could be Hell\"\n[F] Then she lit up a candle, [C] and she showed me the way\n[Dm] There were voices down the corridor, [E7] I thought I heard them say\n\n## Coro\n[F] Welcome to the Hotel Cali[C]fornia\nSuch a [E7] lovely place, such a [Am] lovely face\n[F] Plenty of room at the Hotel Cali[C]fornia\nAny [Dm] time of year, you can [E7] find it here\n\n## Verso 2\n[Am] Her mind is Tiffany-twisted, [E7] she got the Mercedes bends\n[G] She got a lot of pretty, pretty boys [D] she calls friends\n[F] How they dance in the courtyard, [C] sweet summer sweat\n[Dm] Some dance to remember, [E7] some dance to forget\n[Am] So I called up the Captain, [E7] \"Please bring me my wine.\"\nHe said, [G] \"We haven't had that spirit here since [D] 1969.\"\n[F] And still those voices are calling from [C] far away\n[Dm] Wake you up in the middle of the night, [E7] just to hear them say\n\n## Coro\n[F] Welcome to the Hotel Cali[C]fornia\nSuch a [E7] lovely place, such a [Am] lovely face\nThey [F] livin' it up at the Hotel Cali[C]fornia\nWhat a [Dm] nice surprise, bring your [E7] alibis\n\n## Verso 3\n[Am] Mirrors on the ceiling, [E7] the pink champagne on ice\nAnd she said: [G] \"We are all just prisoners here, [D] of our own device\"\n[F] And in the master's chambers, [C] they gathered for the feast\n[Dm] They stab it with their steely knives, but they [E7] just can't kill the beast\n[Am] Last thing I remember, I was [E7] running for the door\n[G] I had to find the passage back to the [D] place I was before\n[F] \"Relax,\" said the night man, \"we are [C] programmed to receive\n[Dm] You can check-out any time you like, [E7] but you can never leave!\"\n\n## Solo\n[Am] [E7] [G] [D] / [F] [C] [Dm] [E7] (4)\n"
  },
  {
    "id": "hoy-estoy-aqui",
    "title": "Hoy estoy aquí",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/hoy-estoy-aqui.md",
    "content": "---\ntitle: \"Hoy estoy aquí\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nCARTITAS RECIBIRASRETRATOS TE MANDARÉ\n[F] PERO A MI [C] PERSONA [E] NUNCA LA [Am] TENDRÁS\n[F] PERO A MI [C] PERSONA [E] NUNCA LA [Am] TENDRÁS\n## Instrumental\n[F]-[C]-      [G7]-[C]-[G7]   -[E]-[Am]\nMAÑANA ME [F] VOY A LA [C] GUARNICION\n[F] SOLDADO [C] SERÉ, [E] DAME TU [Am] BENDICION\nMAÑANA ME [F] VOY A LA [C] GUARNICION\n[F] SOLDADO [C] SERÉ, [E] DAME TU [Am] BENDICION\nCARTITAS [G] RECIBIRASRETRATOS TE [C] MANDARÉ\n[F] PERO A MI [C] PERSONA [E] NUNCA LA [Am] TENDRÁS\n[F] PERO A MI [C] PERSONA [E] NUNCA LA [Am] TENDRÁS\n[E]-[Am]\n"
  },
  {
    "id": "hoy-gloria-estefan",
    "title": "Hoy",
    "artist": "Gloria Estefan",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop latino",
      "andino",
      "balada"
    ],
    "file": "canciones/hoy-gloria-estefan.md",
    "content": "---\ntitle: \"Hoy\"\nartist: \"Gloria Estefan\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"pop latino\", \"andino\", \"balada\"]\n---\n\n## Intro\n[Am] [C] [G] [Am]\n[Am] [E] [Am]\n\n[Am] Tengo marcado en el [G] pecho todos los [F] días que el [G] tiempo no me de[C]jó estar a[E7]quí (estar aquí)\n[Am] Tengo una fe que ma[G]dura, que va con[F]migo y me cura desde que [E] te cono[Am]cí\n[Am] Tengo una huella per[G]dida entre tu [F] sombra y la [G] mía que no me [C] deja men[E7]tir: (no me deja mentir)\n[Am] Soy una moneda en la [G] fuente, tú, mi de[F]seo pendiente, mis ganas [E] de revi[Am]vir:\n\n[F] Tengo una mañana cons[G]tante y una acua[C]rela esperando verte pin[E]tado de a[Am]zul.\n[F] Tengo tu amor y tu [G] suerte, y un cami[C]nito empinado.\nTengo el [E7] mar del otro lado, tú eres mi [Am] norte y mi sur.\n\n[F] Hoy voy a [G] verte de [C] nuevo, voy a envol[E7]verme en tu [Am] ropa.\n[F] Susúrrame en tu si[G]lencio, [C] cuando me [E7] veas lle[Am]gar\n[F] Hoy voy a [G] verte de [C] nuevo, voy a ale[E7]grar tu tris[Am]teza.\n[F] Vamos a ha[G]cer una [C] fiesta, pa que este a[E7]mor crezca [Am] más\n\n[Am] Tengo una frase col[G]gada, entre mi [F] boca y mi al[G]mohada que me des[C]nuda ante [E7] ti.\n[Am] Tengo una playa y un [G] pueblo que me acom[F]pañan de noche cuando no es[E7]tás junto a [Am] mí.\n\n[F] Tengo una mañana cons[G]tante y una acua[C]rela esperando verte pin[E]tado de a[Am]zul.\n[F] Tengo tu amor y tu [G] suerte, y un cami[C]nito empinado.\nTengo el [E7] mar del otro lado, tú eres mi [Am] norte y mi sur.\n\n[F] Hoy voy a [G] verte de [C] nuevo, voy a envol[E7]verme en tu [Am] ropa.\n[F] Susúrrame en tu si[G]lencio, [C] cuando me [E7] veas lle[Am]gar\n> (1ª vez A capela)\n[F] Hoy voy a [G] verte de [C] nuevo, voy a ale[E7]grar tu tris[Am]teza.\n[F] Vamos a ha[G]cer una [C] fiesta, pa que este a[E7]mor crezca [Am] más. (BIS)\n[E7] [Am]\n"
  },
  {
    "id": "i-am-a-rock",
    "title": "I Am a Rock",
    "artist": "Simon & Garfunkel",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk rock",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/i-am-a-rock.md",
    "content": "---\ntitle: \"I Am a Rock\"\nartist: \"Simon & Garfunkel\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"folk rock\", \"60s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[C] [F] [C] [Dm] [G7] [F] [C] [Dm] [Em7]\n\n## Verso 1\nA [C] winter's day, in a [F] deep and dark De[C]cember:\n[Dm] I am [G7] alone, [F] gazing [C] from my window\nTo the [Dm] streets bellow on a freshly fallen [Em7] silent shroud of snow\n\n[F] I am a [C] rock, [F] I am [G7] an is[C]land\n\nI’ve [C] built walls, a [F] fortress deep and [C] mighty\nThat [Dm] none may [G7] penetrate. [F] I have no [C] need of friendship, friendship causes pain.\nIt’s [Dm] laughter and it’s loving [Em7] I disdain\n\nDon’t [C] talk of love, I’ve [F] heard the word be[C]fore;\nIt’s [Dm] sleeping [G7] in my memory, [F] I won’t dis[C]turb the slumber of feelings that have died.\nIf [Dm] I never loved I [Em7] never would have cried.\n\nI [C] have my books and my [F] poetry to pro[C]tect me; I am shielded in my armour,\n[Dm] Hiding [G7] in my room, [F] safe with[C]in my womb. I touch [Dm] no one and no [Em7] one touches me.\n\n[F] I am a [C] rock, [F] I am [G7] an is[C]land\n[Dm7] And a rock feels [G7] no pain, and an [C] island never cries\n"
  },
  {
    "id": "i-still-havent-found-what-im-looking-for",
    "title": "I Still Haven't Found What I'm Looking For",
    "artist": "U2",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "80s",
      "classic",
      "himno",
      "inglés"
    ],
    "file": "canciones/i-still-havent-found-what-im-looking-for.md",
    "content": "---\ntitle: \"I Still Haven't Found What I'm Looking For\"\nartist: \"U2\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"80s\", \"classic\", \"himno\", \"inglés\"]\n---\n\n## Verso 1\n[D] I have climbed the highest mountains\nI have run through the fields.\nOnly to [G] be with you\nOnly to [D] be with you\n[D] I have run, I have crawled\nI have scaled these city walls\nThese city [G] walls\nOnly to [D] be with you\n\nBut I [A] still haven't [G] found what I'm [D] looking for\nBut I [A] still haven't [G] found what I'm [D] looking for\n\n[D] I have kissed honey lips\nFelt the healing in her fingertips\nIt burned like [G] fire, this burning [D] desire\n[D] I have spoken with the tongue of angels\nI have held the hand of the devil\nIt was warm in the [G] night,\nI was cold as a [D] stone.\n\nBut I [A] still haven't [G] found what I'm [D] looking for\nBut I [A] still haven't [G] found what I'm [D] looking for\n\n[D] I believe in the kingdom come\nThen all the colours will,\nBleed into [G] one (2) [D]\nBut yes, I’m still running\n[D] You broke the bonds,\nYou loosened the chains\nYou carried the [G] cross\nAnd my [D] shame (2) You know I believe it\n\nBut I [A] still haven't [G] found what I'm [D] looking for\nBut I [A] still haven't [G] found what I'm [D] looking for\n"
  },
  {
    "id": "i-will-survive",
    "title": "I Will Survive",
    "artist": "Gloria Gaynor",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "disco",
      "70s",
      "classic",
      "himno",
      "inglés"
    ],
    "file": "canciones/i-will-survive.md",
    "content": "---\ntitle: \"I Will Survive\"\nartist: \"Gloria Gaynor\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"disco\", \"70s\", \"classic\", \"himno\", \"inglés\"]\n---\n\n## Intro\n[Am] [Dm] [G] [Cmaj7]*[Fmaj7]*RemMIsus4*[E]\n\n## Verso 1\n[Am] At first I was afraid, I was petrified\n[Dm] Kept thinking I could never live\n[G] Without you by my side\n[Cmaj7] But then I spent so many nights\n[Fmaj7] Thinking how you did me wrong\n[Dm] And I grew strong and I [E] learned how to get along\n\n[Am] And so you're back, from outer space\n[Dm] I just walked in to find you here\n[G] With that sad look upon your face\n[Cmaj7] I should've changed that stupid lock\n[Fmaj7] I should've made you leave your key\n[Dm] If I'd have known for just one second\n[E] You'd be back to bother me\n\n[Am] Go on, now, go, walk out the door,\n[Dm] Just turn around now,\n[G] Cause you're not welcome anymore\n[Cmaj7] Weren't you the one\n[Fmaj7] Who tried to hurt me with goodbye\n[Dm] Did you think I'd crumble?\n[E] You think I'd lay down and die?\n[Am] Oh, no, not I, I will survive\n[Dm] Oh, as long as I know how to love,\n[G] I know I'll stay alive. I've got all my life to live\n[Cmaj7] And I've got all my love to give\n[Fmaj7] And I'll survive, [E] I will survive, hey hey\n\n[Am] It took all my strength I had not to fall apart\n[Dm] Just trying hard to mend the pieces\n[G] Of my broken heart\n[Cmaj7] And I spent, oh so many nights\n[Fmaj7] Feeling sorry for myself\n[Dm] I used to cry but now I hold my head up high\n[Am] And you see me, somebody new\n[Dm] I'm not that chained up little person\n[G] Still in love with you\n[Cmaj7] And so you felt like droppin' in\n[Fmaj7] And just expect me to be free\n[Dm] But now I'm saving all my lovin'\n[E] For someone who's loving me\nGo on now, go, walk out the door…(bis)\n"
  },
  {
    "id": "ich-wollte-wie-orpheus-singen",
    "title": "Ich wollte wie Orpheus singen",
    "artist": "Reinhard Mey",
    "key": "C",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "alemán",
      "canción de autor",
      "folk",
      "60s"
    ],
    "file": "canciones/ich-wollte-wie-orpheus-singen.md",
    "content": "---\ntitle: \"Ich wollte wie Orpheus singen\"\nartist: \"Reinhard Mey\"\nkey: \"C\"\ncapo: 2\ntempo: 100\ntags: [\"alemán\", \"canción de autor\", \"folk\", \"60s\"]\n---\n\n## Verso 1\n[C]-[C5]-[C]\n[C]                    [Dm]\nIch wollte wie Orpheus singen,\n[G7]                       [C] [C5]\nDem es einst gelang,\n[Am]                         [Dm]\nFelsen selbst zum Weinen zu bringen\n[G7]                      [C]  [C5]\nDurch seinen gesang.\n\n[C]        [Dm]\nWilde Tiere scharten sich\n[G7]                       [C] [C5]\nFriedlich um ihn her.\n[Am]                         [Dm]\nWenn er über die Saiten strich,\n[G7]                                        [C]\nSchwieg der Wind und das Meer.\n\n[C]                            [Em]\nMeine lieder, die klingen nach Wein\n[Dm]                [A7]                    [Dm]\nUnd meine Stimme nach Rauch,\n[G7]                                       [C]         [Am]\nMag mein Name nicht Orpheus sein,\n[Dm]           [G7]           [C]         [C5]\nMein Name gefällt mir auch!\n\n[C]            [Dm]\nMeine Lyra die trag' ich hin,\n[G7]                                  [C] [C5]\nBring' sie ins Pfandleihhaus\n[Am]                             [Dm]\nWenn ich wieder bei Kasse bin,\n[G7]                          [C]    [C5]\nLös' ich sie wieder aus.\n\n[C]                           [Dm]\nMeine Lieder die sing' ich Dir\n[G7]                                    [C] [C5]\nVon Liebe und von Ewigkeit\n[Am]                         [Dm]\nUnd zum, Dank teilst du mit mir\n[G7]                           [C]  [C5]\nMeine Mittelmäßigkeit\n\n[C]                       [Em]\nKein fels ist zu mir gekommen,\n[Dm]         [A7]                  [Dm]\nmich zu hören, kein meer!\n[G7]                      [C]         [Am]\nAber ich habe dich gewonnen,\n[Dm]            [G7]                   [C]      [C5]   [C]\nUnd was will ich, noch mehr?     (bis)\n\n> *C5 030013\n> Arpegio bordón (B)  32123\n> Intr:  C B32123 (C5) 123 123\n"
  },
  {
    "id": "il-mio-canto-libero",
    "title": "Il mio canto libero",
    "artist": "Lucio Battisti",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "70s"
    ],
    "file": "canciones/il-mio-canto-libero.md",
    "content": "---\ntitle: \"Il mio canto libero\"\nartist: \"Lucio Battisti\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[C] [Em] [Fmaj7] [C]           ([D] [F#m] [G] [D])\nIn un mondo che non ci vuole più\nIl mio canto libero sei tu\nE l'immensità si apre intorno a noi\nAl di là del limite degli occhi tuoi\nNasce il sentimento\nNasce in mezzo al pianto\nE s'innalza altissimo e va\nE vola sulle accuse della gente\nA tutti i suoi retaggi indifferente\nSorretto da un anelito d'amor, di vero amore\n\nIn un mondo che\nPrigioniero è\nRespiriamo liberi, io e te\nE la verità\nSi offre nuda a noi\nE limpida è l'immagine, ormai\n\nNuove sensazioni giovani emozioni\nSi esprimono purissime in noi\nLa veste dei fantasmi del passato\nCadendo lascia il quadro immacolato\nE s'alza un vento tiepido d'amore,\nDi vero amore\n\n[F]           [C]  [F]           [C]\nE riscopro te\n\n[Em] [F7]+ [C] [A#] [C] [Dm] [G]\nDolce compagna che\nNon sai domandare ma sai\nChe ovunque andrai\nAl fianco tuo mi avrai.. se tu lo vuoi\n\n*Pietre un giorno, case\nRicoperte dalle rose selvatiche\nRivivono, ci chiamano\nBoschi abbandonati\nE perciò sopravvissuti vergini\nSi aprono, ci abbracciano…\n\nIn un mondo che\nPrigioniero è\nRespiriamo liberi, io e te\nE la verità\nSi offre nuda a noi\nE limpida è l'immagine, ormai\nNuove sensazioni…. E riscopro te\n"
  },
  {
    "id": "il-mondo",
    "title": "Il mondo",
    "artist": "Jimmy Fontana",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "balada",
      "clásico",
      "60s"
    ],
    "file": "canciones/il-mondo.md",
    "content": "---\ntitle: \"Il mondo\"\nartist: \"Jimmy Fontana\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"balada\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[A] [F#m] [D] [E]\nNo, stanotte, amore,\nNon ho più pensato a te.\nHo aperto gli occhi\nPer guardare in torno a me.\nIn torno a me girava il mondo,\nCome sempre\n\nGira, il mondo gira,\nNello spazio senza fine,\nCon gli amori appena nati,\nCon gli amori già finiti,\nCon la gioia e col dolore\nDella gente come me\n\nIl mondo,\nSoltanto adesso io ti guardo\nNel tuo silenzio io mi perdo,\nE sono niente accanto a te.\nIl mondo\nNon si è fermato mai un momento\nLa notte insegue sempre il giorno,\n[G7]-[C] [Am] [F] [G]\nEd il giorno verrà (BIS)\n[A7]- [D] [Bm] [G] [A]\n"
  },
  {
    "id": "il-pagliaccio",
    "title": "Il pagliaccio",
    "artist": "Cesare Cremonini",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "2000s"
    ],
    "file": "canciones/il-pagliaccio.md",
    "content": "---\ntitle: \"Il pagliaccio\"\nartist: \"Cesare Cremonini\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"2000s\"]\n---\n\n## Verso 1\n[Am]               [E7]  [Am]            [E]\nSono il guardiano,   del Paradiso\n[Am]        [F]            [C]               [E]\nPer me si va soltanto se sei stato buono\n[Am]            [E]     [Am]       [E]\nSono il pagliaccio e tu il bambino\n[Am]              [F]             [C]                    [E]\nNel circo ho tutto e vivo solo di quel che sono\n[Am]            [E]   [Am]                  [E]\nLa sera quando,    mi sciolgo il trucco\n[Am]            [F]                [C]                  [E]\nRiscopro che, sono un pagliaccio anche sotto\n\n[F]                                    [C]\nMa in fondo io sto bene qua.       2ª (Tra le reti\n[Am]                                         [E]\ndel mio circo\nTra le mie facce e la mia falsità     che non va)\n[F]                                  [C]\nMa infondo io sto bene qua\n[E]                                                                 [Am]\nTrovando in quel che sono, un po', di libertà\n[F]       [C]         [E]            [Am]\nOh no! Non ridere perché\n[F]    [C]  [E]     [Am]\nLo sai, meglio di me\n[F]          [C]       [E]                 [Am]\nChe non ho, più voglia per risponderti\n[F]  [C] [E]          [Am]\nPerché, sei, sei, come me\n\n[Am]         [E] [Am]               [E]\nSono la sfera,  di un indovino\n[Am]           [F]                     [C]               [E]\nNei miei disegni è scritto e vedo il tuo futuro\n[Am]            [E]      [Am]              [E]\nSono il pagliaccio,   e tu il bambino\n[Am]    [F]                            [C]                 [E]\nFarò pagare caro ad ogni uomo il suo sorriso\n[Am]      [E]       [Am]                         [E]\nLa sera quando,  mi sciolgo il trucco\n[Am]            [F]                [C]                  [E]\nRiscopro che, sono un pagliaccio anche sotto\n[Am]      [E]      [Am]            [E]\nE sullo specchio,   del camerino\n[Am]        [F]               [C]                [E]\nMi faccio della stessa droga per cui vivo:la vanità\n"
  },
  {
    "id": "im-yours",
    "title": "I'm Yours",
    "artist": "Jason Mraz",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "acoustic",
      "2000s",
      "inglés"
    ],
    "file": "canciones/im-yours.md",
    "content": "---\ntitle: \"I'm Yours\"\nartist: \"Jason Mraz\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"acoustic\", \"2000s\", \"inglés\"]\n---\n\n## Intro\n[G] [D] [Em] [C]            [C] [G] [Am] [F]\n\n## Verso 1\n[G] Well, you done done me and you bet I felt it\n[D] I tried to be chill but you're so hot that I melted\n[Em] I fell right through the cracks,\n[C] And I'm trying to get back\n[G] Before the cool done run out, I'll be giving it my bestest\n[D] And nothing's gonna stop me but divine intervention\n[Em] I reckon it's again my turn [C] to win some or learn some\n\n[G] But, I won't hesitate no more, no more, [D] it cannot wait I'm yours\n\n[G] Well, open up your mind and see like me\n[D] Open up your plans and damn you're free\n[Em] Look into your heart and you'll find [C] love, love, love, love\n[G] Listen to the music of the moment\n[D] People dance and sing we're just one big family,\n[Em] It's your God-forsaken right [C] to be loved, loved, loved, loved\n\n[G] So, I won't hesitate no more, no more, [D] it cannot wait I'm sure\n[Em] There's no need to complicate [C] our time is short, [G] this is our fate, [D] I'm yours\n\n[G] I've been, spending way too long, checking my tongue in the mirror\n[D] And bending over backwards, just to try to see it clearer\n[Em] But my breath fogged up the glass, [C] and so I drew a new face and I laughed\n[G] I guess what I be saying, is there ain't no better reason\n[D] To rid yourself of vanities and just go with the seasons\n[Em] It's what we aim to do, [C] our name is our virtue\n\n[G] But I won't hesitate no more, no more, [D] it cannot wait, I'm yours\n\n[G] I *won't hesitate no more,\n[D] No more, it cannot wait, I'm sure\n[Em] There's no need to complicate,\n[C] Our time is short, this is our fate,\n[G] I'm yours (bis)\n\n*[G] Well, open up your mind and see like me\n[D] Open up your plans and damn you're free\n[Em] And look into your heart and you'll find [C] that the sky is yours\n[G] So please don't, please don't, please don't\n[D] There's no need to complicate, 'cause our time is short\n[Em] this oh, this oh, [C] this is our fate, [G] I'm yours (2)\n"
  },
  {
    "id": "imagenes-de-ayer",
    "title": "Imágenes de ayer",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/imagenes-de-ayer.md",
    "content": "---\ntitle: \"Imágenes de ayer\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[B7]-[E] (bis)-[E7]-[A]-[B7]-[E]-[C#m]-[F#m]-[B7]-[E]\nRECUERDO UNA CANCION [E] QUE [B7] CANTABAMOS [E7] [E] ENTONCES,\nHABLABA DE UN BALCON [A] ADORNADO [C#] CON [F#m] FAROLES;\nRECUERDO AQUEL [B7] PARDILLO QUE NO PARABA DE [C#m] [E] LLORAR,\nRECUERDO UNAS [F#m] MUJERES QUE NO ESTABAN [F#] NADA [B7] MAL.\nRECUERDO COMO [E] AYER LOS MIL [B7] PARCHES SIEMPRE [E7] [E] JUNTOS,\nCANSADOS DE VIVIR [C#] [A] AVENTURAS POR EL [F#m] MUNDO;\nRECUERDO AQUEL [B7] PRELUDIO DE AMOR QUE EMPEZO EN UN [C#m] [E] CANTAR,\nRECUERDO AQUELLA [F#m] FLOR QUE NO TARDASTE [F#] EN [B7] DESHOJAR.\n## Verso 1\nPERO QUIERO VOLVER  (PERO QUIERO VOLVER)\nA VIVIR AQUELLOS TIEMPOS, (A [E] CONOCER)\nIMAGENES DE AYER (LA ILUSION [B7] QUE SENTI)\nQUE ESTAN EN MI PENSAMIENTO. [E7] [E] (AL CANTA)\n[A] Y QUIERO REVIVIR (QUIERO REVIVIR)\nPORQUE AUN SOY UN [B7] GALANTE (UN [E] NUEVO ABRIL)\nY MIENTRAS EL CUERPO [C#] AGUANTE (CON [F#m] MI GUITARRA)\nSERE TUNO HASTA MORIR. (A [B7] ENAMORAR)\n[B7]-[E] (bis) -[E7]-[A]-[B7]-[E]-[C#m]-[F#m]-[B7]-[E]\n[E7]-[A]-[B7]-[E]-[C#m]-[F#m]-[B7]-[E]\nHOY VUELVO A [E] RECORDAR AQUELLAS [B7] JUERGAS DE [E7] [E] ANTAÑO\nQUE EL TIEMPO NO HA [A] LOGRADO BORRAR [C#] EN TANTOS [F#m] AÑOS;\nRECUERDO AQUELLA [B7] RONDA DE AMOR DEBAJO DE UN [C#m] [E] BALCON,\nAL SON DE NUESTRAS [F#m] VOCES SE RINDIO [F#] TU [B7] CORAZON.\nTODO ELLO VUELVE A [E] MI EN [B7] ESTA NOCHE DE [E7] [E] LUNA\nCANTANDO MI [A] GUITARRA [C#] CANCIONES DE LA [F#m] TUNA;\nLAS LAGRIMAS ME [B7] INVADEN AQUI, SENTADO EN MI [C#m] [E] SILLON,\nY ME PONGO A [F#m] LLORAR RECORDANDO [F#] MI [B7] ILUSION.\n"
  },
  {
    "id": "imagine",
    "title": "Imagine",
    "artist": "John Lennon",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "balada",
      "70s",
      "classic",
      "himno",
      "inglés"
    ],
    "file": "canciones/imagine.md",
    "content": "---\ntitle: \"Imagine\"\nartist: \"John Lennon\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"balada\", \"70s\", \"classic\", \"himno\", \"inglés\"]\n---\n\n## Intro\n[C] [Cmaj7] [F] (2)\n\n## Verso 1\n[C] Imagine there's no [Cmaj7] heaven [F]\n[C] It's easy if you [Cmaj7] try [F]\n[C] No hell be[Cmaj7]low us [F]\n[C] Above us only [Cmaj7] sky [F]\n[F] Imagine [Am] all the [Dm] people [F]\n[G] Living for to[G7]day, a-hah\n\n## Verso 2\n[C] Imagine there's no [Cmaj7] countries [F]\n[C] It isn't hard to [Cmaj7] do [F]\n[C] Nothing to kill or [Cmaj7] die for [F]\n[C] And no religion [Cmaj7] too [F]\n[F] Imagine [Am] all the [Dm] people [F]\n[G] Living life in [G7] peace, yoo-hoo\n\n## Coro\n[F] You may [G] say I'm a [C] dreamer [E7]\n[F] But I'm [G] not the only [C] one [E7]\n[F] I hope some[G]day you'll [C] join us [E7]\n[F] And the [G] world will [C] be as one\n\n## Verso 3\n[C] Imagine no pos[Cmaj7]sessions [F]\n[C] I wonder if you [Cmaj7] can [F]\n[C] No need for greed or [Cmaj7] hunger [F]\n[C] A brotherhood of [Cmaj7] man [F]\n[F] Imagine [Am] all the [Dm] people [F]\n[G] Sharing all the [G7] world, yoo-hoo\n\n## Coro\n[F] You may [G] say I'm a [C] dreamer [E7]\n[F] But I'm [G] not the only [C] one [E7]\n[F] I hope some[G]day you'll [C] join us [E7]\n[F] And the [G] world will [C] live as one\n"
  },
  {
    "id": "ingenieros",
    "title": "Ingenieros",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/ingenieros.md",
    "content": "---\ntitle: \"Ingenieros\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[E]-[A] (ter)-[D]-[A]-[E]-[A] (bis)\nVA CAYENDO YA LA NOCHE [A] EN LA CIUDAD\nY SE ACERCA LA ALEGRE [E] ESTUDIANTINA,\n## Verso 1\nEL PANDERO VA MARCANDO YA EL COMPAS\nA LOS TUNOS DEL PINGUINO Y LA [A] GALLINA.\nLAS MUJERES TODAS LOQUITAS YA\nAL SENTIR QUE BAJO SU [A7] BALCON [D] PASAMOS\nY CELOSAS, TEMEROSAS, [A] TEMBLOROSAS,\nSE LES [F#m] HACE EL CULO [Bm] GASEOSA\nANTE [E] ESTAS TRAVESURAS QUE [A] CANTAMOS.\nLA DE [A] INGENIEROS LLEGO,\nCANTANDO VA, Y SU ALEGRIA EN LA CIUDAD [E] DEJO,\nY UN [Bm] TUNO CON AIRE [E] VACILON\nTE ROBARA EL CORAZON, [A] ¡MUJER!\nDEJATE [A] AMAR POR EL\nY LLEGARAS A ENLOQUECER [A7] DE [D] AMOR,\nY SENTIR LA VIDA [E] LLENA DE [F#m] [A] COLORES,\nDE ALEGRIA [Bm] Y BUEN [A] [E] HUMOR.\n[Bm] [E] [A] DEJATE [A] [E] AMAR...\n...DE [Dm] ALEGRIA [E] Y BUEN [A] [E] [A] HUMOR.\n"
  },
  {
    "id": "io-vagabondo",
    "title": "Io, vagabondo",
    "artist": "Nomadi",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "rock",
      "clásico",
      "70s"
    ],
    "file": "canciones/io-vagabondo.md",
    "content": "---\ntitle: \"Io, vagabondo\"\nartist: \"Nomadi\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"rock\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[C] [G]/[Am] [G] [C]/ [C] [G/F] [G] [Am]\nIo, un giorno crescerò\nE nel cielo della vita volerò\nMa un bimbo che ne sa\nSempre azzurra non può essere l'età\n\n[F] [Dm]-[G]-[C]/ _[F]/ [G] [C]/ [Am] [Dm]/ [G] [E7]\nPoi, una notte di settembre mi svegliai\nIl vento sulla pelle\nSul mio corpo il chiarore delle stelle\nChissà dov'era casa mia\nE quel bambino che giocava in un cortile\n\n[C] [G] [Am]/ [G] [C]/ [G] [Am]/ [G] [C]\nIo, vagabondo che son io\nVagabondo che non sono altro\nSoldi in tasca non ne ho\nMa lassù mi è rimasto Dio\n\n[C] [G]/[Am] [G] [C]/ [C] [G/F] [G] [Am]\nSì, la strada è ancora là\nUn deserto mi sembrava la città\nMa un bimbo che ne sa\nSempre azzurra non può essere l'età\n\n[F] [Dm] [G] [C]/ [F]/ [G] [C]/ [Am] [Dm]/ [G] [E7]\nUna notte di settembre, me ne andai\nIl fuoco di un camino\nNon è caldo come il sole del mattino\nChissà dov'era casa mia\nE quel bambino che giocava in un cortile\n\n[C] [G] [Am]/ [G] [C]/ [G] [Am]/ [G] [C] (2)\nIo, vagabondo che son io\nVagabondo che non sono altro\nSoldi in tasca non ne ho\nMa lassù mi è rimasto Dio\nVagabondo che son io\nVagabondo che non sono altro\nSoldi in tasca non ne ho\nMa lassù mi è rimasto Dio\n"
  },
  {
    "id": "isa-de-candidito",
    "title": "Isa de Candidito",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/isa-de-candidito.md",
    "content": "---\ntitle: \"Isa de Candidito\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[G] ASÓMATE A LA VENTANA, CARA DE LUNA [D7] [C] REDONDA\nQUE EL LUCERO QUE TE NOMBRA, LUCERO DE LA [G] MAÑANA\nASÓMATE A LA VENTANA, CARA DE REDONDA [D7] [C] LUNA\nQUE EL LUCERO QUE TE ALUMBRA, LUCERO DE LA [G] MAÑANA\n[C]                                                     [D7]  [Cm]  [D7]  [Cm]\nPARA QUÉ ME [D7] ACARICIASTE, DICIENDO QUE\nDICIENDO QUE ME [G] QUERIAS\nSI EN TU PECHO SE [C] ENCONTRABA OTRO [D7] HOMBRE [D7] [Cm] [D7] [Cm] QUE\nOTRO HOMBRE QUE ME [G] OFENDIA\nOTRO [C] HOMBRE QUE ME OFENDÍA [Cm] [D7] DICIENDO [D7] [Cm] [D7] QUE\nDICIENDO QUE TE [C] [G7] [G] QUERIA\nPARA QUE ME QUIERES PARA QUE, PARA QUE ME [G] [F] ENGAÑAS\nPARA QUE [G7] ME DICES QUE VUELVA [C] MAÑANA.............(BIS)\nY SI QUIERES QUE TE QUIERA SIN QUE NADIE ME LLEGASE [G7] A COMPRENDER\nCUANDO QUIERAS TE PREPARAS [G7] QUE YO SIEMPRE ESTOY DISPUESTO PA [C] CORRER\nVIVAN LAS CANCIONES DEL TEROL, VIVA LA [G7] [F] ALEGRÍA\nEN LA CALLE DEL CORREO ME COMPRE UNA [C] ZAPATILLA\nZAPATILLA DE [C7] CHAROL Y UN [F] DELANTAL\nY UN VESTIDO [G] BLANCO Y UNA PAÑOLETA [G7] PARA EL [C] CARNAVAL\n"
  },
  {
    "id": "isa-parrandera",
    "title": "Isa parrandera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/isa-parrandera.md",
    "content": "---\ntitle: \"Isa parrandera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nISA PA\nINTROD\n[D]                               [A7]            [G]             [A7]\nESTA ES LA ISA [D] CANARIA, [D7] DIVERTIDA Y PARRANDERA\n[B7]                       [Em]                            [D]          [A7]\nY YO TENDRÉ QUE CANTARLA [D] HASTA EL DÍA EN QUE ME\nMUERA\n[A7]              [G]        [A7]\nQUE BIEN SE SIENTE [D] UN [D7] CANARIO, CON EL RUMOR DE\nLA BRISA\n[B7]                                   [Em]                           [D]\nEL ARRULLO DE LAS [A7] OLAS Y [D] CUANDO CANTA UNA ISA\n(SOLO)\nSEÑORES YO SOY DEL [A7] [G] CAMPO\nTENGO LA PATA RAJADA [D] (BIS)\nY PARA CANTAR [G] LA [A7] ISA\nTENGO LA BOCA [D] SALADA\nTENGO LA BOCA [A7] [G] SALADA\nSEÑORES YO SOY DEL [D] CAMPO\n(TODOS)\nEL QUE PIERDE UN BURRO Y [G] GANA UNA [A7] CABRA\nCUATRO PATAS PIERDE CUATRO PATAS [D] GANA\nCUANDO LOS DE ARANA PERDIERON [G] LA [A7] BURRA\nPARA UNOS DESGRACIA PARA OTROS [D] FORTUNA\n[Gm]            [D]                             [A]\nCON EL TANGANILLO [D] MADRE, CON EL TANGANILLO,\nMADRE\nRRANDERA\nUCCIÓN:   Re  La7ª\nCON [Gm] EL [D] TANGANILLO MADRE, CON [A] EL [D] TANGANILLO,\nMADRE\nAL TANGANILLO [D] MADRE, QUE [A] AL [G] [D7] TANGANILLO\nQUE AL TANGANILLO, QUE AL TANGANILLO\nQUE UNA PULGA SALTANDO ROMPIÓ [D7] UN [G] LEBRILLO\nQUE ROMPIÓ UN [D7] LEBRILLO [G] QUE ROMPIÓ UN [G] [D7] LEBRILLO\nY ESO ES MENTIRA [C] MADRE ESO [G7] ES [C] MENTIRA\nQUE ESO [G7] ES [C] MENTIRA, QUE ESO ES [C] [G7] MENTIRA\nQUE UNA PULGA SALTANDO NO [G7] LO [C] ROMPÍA\nQUE NO [G7] LO ROMPIA [C] QUE NO LO [C] [G7] ROMPÍA\nY A LA [G] FUENTE MI NIÑA SOLA [D7] NO [G] VAYAS\nQUE SOLA [D7] NO [G] VAYAS QUE SOLA [D7] NO [G] VAYAS\nPOR QUE EL MAGO ES MUY BRUJO Y TODO LO [G] [D7] ESTRALLA\nTODO [D7] LO ESTRALLA, [G] TODO LO [G] [D7] ESTRALLA\n## Instrumental\nQUIERO VIVIR EN [G] CANARIAS [D7] TIERRA DONDE YO NACÍ\nDONDE MURIERON MIS PADRESDONDE YO QUIERO MORIR\nYO QUIERO MORIR, YO QUIERO MORIR YO QUIERO MORIR\nEN CANARIAS YO QUIERO MORIR\nEN CANARIAS MORIR.....\n...CANARIAS...\n"
  },
  {
    "id": "islas-canarias",
    "title": "Islas Canarias",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/islas-canarias.md",
    "content": "---\ntitle: \"Islas Canarias\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D] Ay! Canarias. La tierra de mis [Gm] amores.\n[A] Ramo [A] de flores que [Dm] brotan de [A7] la [A7] [Dm] mar.\n[Dm] Vergel [Gm] de [A7] belleza sin [Dm] par\n[Gm] son nuestras [A#] Islas [A7] Canarias\n[A#] que hacen despierto [A7] soñar\n[Gm] [D] Jardín [A7] ideal siempre [Dm] en flor\n## Verso 1\n.SOLm     DO7      FA\nSon tu mujeres las rosas\n[A7] luz del cielo y [D] del [A7] amor.\nEL [D] CORAZÓN DE LOS [G] GUANCHES [A7] (coros) Y MURMULLO DE LA [D] BRISA.(BIS)\n[Dm] SUSPIRAN TODOS [Gm] AMANTES [A7] (coros) POR EL AMOR DE UNA [D] ISA.(BIS)\n[D] Desde la cumbre [A7] [G] bravía\nhasta el mar que nos abraza. [D] (BIS)\n[Dm] No hay tierra como [Gm] la [A7] mia\nni raza como mi [D] raza.(BIS)\nSiete estrellas [G] brillan en la [A7] mar\nEl agua del hielo y [D] samaran\nqueoda, [G] algares y [A7] alquinque\nAlboranza y Gomera [D] también\n[Dm] AY! MIS SIETE ISLAS [A7] CANARIAS CON EL PICO TEIDE DE [Dm] GUARDIÁN.\n[A7]\nSON SIETE HERMOSOS CORAZONES [Dm] QUE PALPITAN AL MISMO COMPÁS.\nSOLm      LA7         REdis\nMis siete Islas Canarias.\n"
  },
  {
    "id": "j-t-emmene-au-vent",
    "title": "J't'emmène au vent",
    "artist": "Louise Attaque",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "rock",
      "folk",
      "90s"
    ],
    "file": "canciones/j-t-emmene-au-vent.md",
    "content": "---\ntitle: \"J't'emmène au vent\"\nartist: \"Louise Attaque\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"rock\", \"folk\", \"90s\"]\n---\n\n## Verso 1\n[Em]         [G]          [Em]                          [G]\nAllez viens, j't'emmène au vent, je t'emmène au dessus des gens\n[Am]                   [Em]                                 [D]                    [F]\nEt je voudrais que tu te rappelles, notre amour est éternel et pas artificiel\n\n[Em]         [G]\nJe voudrais que tu te ramènes devant\n[Em]                      [G]\nQue tu sois là de temps en temps\n[Am]                   [Em]\nEt je voudrais que tu te rappelles\n[D]                    [F]\nNotre amour est éternel et pas artificiel\n\n[Em]             [G]                   [Em]                          [G]\nJe voudrais que tu m'appelles plus souvent, que tu prennes parfois les devants\n[Am]                   [Em]                                 [D]                    [F]\nEt je voudrais que tu te rappelles, notre amour est éternel et pas artificiel\n[Em]         [G]                 [Em]                                           [G]\nJe voudrais que tu sois celle que j'entends, allez viens j't'emmène au dessus des gens\n[Am]                   [Em]                                 [D]                    [F]\nEt je voudrais que tu te rappelles, notre amour est éternel et pas artificiel\n\n[Em]         [G]\nJe voudrais que tu te ramènes devant\n[Em]                      [G]\nQue tu sois là de temps en temps\n[Am]                   [Em]\nEt je voudrais que tu te rappelles\n[D]                    [F]\nNotre amour est éternel et pas artificiel            (6)\n"
  },
  {
    "id": "jamas",
    "title": "Jamás",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "B",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/jamas.md",
    "content": "---\ntitle: \"Jamás\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"B\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nSi quieres separar (separar)\nnuestro destino\nya nunca me verás (jamás, jamás, jamás)\nen tu camino\ntú vivirás sin mí\nyo moriré sin ti\ny es mi destino\nmas nunca me verás (jamás, jamás, jamás)\nen tu camino\nYo no regresaré (jamás, jamás)\na ver qué cosa fue (de ti, de ti)\ntú nunca me verás (jamás, jamás, jamás)\nnunca jamás\nSi quieres separar (separar)\nnuestro destino\nya nunca me verás (jamás, jamás, jamás)\nen tu camino\ntú vivirás sin mí\nyo moriré sin ti\ny es mi destino\nmas nunca me verás (jamás, jamás, jamás)\nen tu camino\nJamás,\njamás, jamás, jamás\n"
  },
  {
    "id": "jardin-de-rosas",
    "title": "Jardín de rosas",
    "artist": "Duncan Dhu",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "español",
      "80s"
    ],
    "file": "canciones/jardin-de-rosas.md",
    "content": "---\ntitle: \"Jardín de rosas\"\nartist: \"Duncan Dhu\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"español\", \"80s\"]\n---\n\n## Intro\n[G] [Am] [D] [G]\n\n[G] Dime tu nombre,\nY te haré [Am] reina en un jardín de [D] rosas\nTus ojos [G] miran hacia el lugar\nDonde se oculta el [D] día\n\n[G] Has podido ver donde morirán\nLos oscuros [Am] sueños\nQue cada día vienen y [D] van,\nSoy el dueño del [G] viento y el mar.\nAl pasar el tiempo desperta[Am]rás\nY descubrirás,\nCientos de rosas a tu alrede[D]dor,\nHoy la luna y ma[G]ñana el sol\n\nY [Am] tú, sin saber aún quién [Dm] eres\n[Am] Desde el país donde mueren las [D7] flores\n[G] Dime que aún creerás en mí.\n\n[G] Dime tu nombre,\nY te haré [Am] reina en un jardín de [D] rosas\nTus ojos [G] miran hacia el lugar\nDonde se oculta el [D] día\n[G] I beg your pardon,\nI never [Am] promised you a rose [D] garden\nAlong [G] with the sunshine\nThere's gotta be a little [D] rain sometime\n[G] Dime tu nombre,\nY te haré [Am] reina en un jardín de [D] rosas\nTus ojos [G] miran hacia el lugar\nDonde se oculta el [G] día\n"
  },
  {
    "id": "je-l-aime-a-mourir",
    "title": "Je l'aime à mourir",
    "artist": "Francis Cabrel",
    "key": "C",
    "capo": 5,
    "tempo": 100,
    "tags": [
      "francés",
      "balada",
      "canción de autor",
      "70s"
    ],
    "file": "canciones/je-l-aime-a-mourir.md",
    "content": "---\ntitle: \"Je l'aime à mourir\"\nartist: \"Francis Cabrel\"\nkey: \"C\"\ncapo: 5\ntempo: 100\ntags: [\"francés\", \"balada\", \"canción de autor\", \"70s\"]\n---\n\n## Verso 1\n[C]/ [C/B]-[Am]/  [Dm]/ [F] [G]/ [C] [Em7/B] [Am]    -[Am7] (2)\nMoi je n'étais rien et voilà qu'aujourd'hui,\nJe suis le gardien du sommeil de ses nuits, je l'aime à mourir\nVous pouvez détruire tout ce qui vous plaira\nElle n'a qu'à ouvrir l'espace de ses bras\nPour tout reconstruire, pour tout reconstruire, je l'aime à mourir\nElle a gommé les chiffres des horloges du quartier\nElle a fait de ma vie des cocottes en papier, des éclats de rire\nElle a bâti des ponts entre nous et le ciel\nEt nous les traversons à chaque fois qu'elle\nNe veut pas dormir, ne veut pas dormir, je l'aime à mourir\n\n[E] [Am]-[Am7] [G] [C]/ [E] [Am7] [A#] [C]\nElle a dû faire toutes les guerres pour être si forte aujourd'hui,\nElle a dû faire toutes les guerres de la vie et l'amour aussi.\n\n[C] [C/B] [Am] [Dm] [F] [G] [C] [Em7/B] [Am] [Am7]\nElle vit de son mieux ses rêves d'opaline\nElle danse au milieu des forêts qu'elle dessine. Je l'aime à mourir\nElle porte des rubans qu'elle laisse s'envoler\nElle me chante souvent que j'ai tort d'essayer\nDe les retenir. De les retenir. Je l'aime à mourir\nPour monter dans sa grotte cachée sous les toits\nJe dois clouer des notes à mes sabots de bois. Je l'aime à mourir\nJe dois juste m'asseoir, je ne dois pas parler,\nJe ne dois rien vouloir, je dois juste essayer\nDe lui appartenir. De lui appartenir. Je l'aime à mourir.\n\n[E] [Am]-[Am7] [G] [C] [E] [Am7] [A#] [C]\nElle a dû faire toutes les guerres pour être si forte aujourd'hui,\nElle a dû faire toutes les guerres de la vie et l'amour aussi.\n\n[C] [C/B] [Am] [Dm] [F] [G] [C] [Em7/B] [Am] [Am7] [C]\nMoi je n'étais rien et voilà qu'aujourd'hui,\nJe suis le gardien du sommeil de ses nuits. Je l'aime à mourir\nVous pouvez détruire tout ce qui vous plaira\nElle n'a qu'à ouvrir l'espace de ses bras\nPour tout reconstruire. Pour tout reconstruire. Je l'aime à mourir\n"
  },
  {
    "id": "je-m-voyais-deja",
    "title": "Je m'voyais déjà",
    "artist": "Charles Aznavour",
    "key": "Am",
    "capo": 7,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico",
      "60s"
    ],
    "file": "canciones/je-m-voyais-deja.md",
    "content": "---\ntitle: \"Je m'voyais déjà\"\nartist: \"Charles Aznavour\"\nkey: \"Am\"\ncapo: 7\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[Am] [E7] (2) [Am] [A7] [Dm] [Am] [B] [E]\nÀ18 ans j'ai quitté ma province, bien décidé à empoigner la vie\nLe cœur léger et le bagage mince, j'étais certain de conquérir Paris\nChez le tailleur le plus chic j'ai fait faire, ce complet bleu qu'était du dernier cri\nLes photos, les chansons et les orchestrations ont eu raison de mes économies\n\n[E7] [A6]* (2) [F] [Bm]_[E7] (2) -[A]\nJe m'voyais déjà en haut de l'affiche en dix fois plus gros que n'importe qui mon nom s'étalait\nJe m'voyais déjà adulé et riche signant mes photos aux admirateurs qui se bousculaient\nJ'étais le plus grand des grands fantaisistes\nFaisant un succès si fort que les gens m'acclamaient debout\nJe m'voyais déjà cherchant dans ma liste celle qui le soir pourrait par faveur se pendre à mon cou\n\n[C] [F#m](2) [B7] [E] (2)\nMes traits ont vieilli, bien sûr, sous mon maquillage\nMais la voix est là, le geste est précis et j'ai du ressort\nMon cœur s'est aigri un peu, en prenant de l'âge\nMais j'ai des idées, j'connais mon métier et j'y crois encore\n> A6 002222/ 2424\n[E7] [A6] (2) [F] [Bm]_[E7] -[A]\nRien que sous mes pieds de sentir la scène, de voir devant moi un public assis, j'ai le cœur battant\nOn m'a pas aidé, je n'ai pas eu de veine mais au fond de moi\nJe suis sûr au moins que j'ai du talent\n\n[Am] [E7] (2) [Am] [A7] [Dm] [Am] [B7] [E]\nMon complet bleu, y a trente ans que j'le porte et mes chansons ne font rire que moi\nJ'cours le cachet, je fais du porte à porte, pour subsister je fais n'importe quoi\nJe n'ai connu que des succès faciles, des trains de nuit et des filles à soldats\nLes minables cachets, les valises à porter, les petits meublés et les maigres repas\n\n[E7] [A6] (2) [F] [Bm]_[E7] (2) -[A]\nJe m'voyais déjà en photographie au bras d'une star l'hiver dans la neige, l'été au soleil\nJe m'voyais déjà racontant ma vie, l'air désabusé à des débutants friands de conseils\nJ'ouvrais calmement les soirs de première\nMille télégrammes de ce Tout-Paris qui nous fait si peur\nEt mourant de trac devant ce parterre entré sur la scène sous les ovations et les projecteurs\n\n[C] [F#m](2) [B7] [E] (2)// [E7] [A6] (2) [F] [Bm]_[E7]-[A]\nJ'ai tout essayé pourtant pour sortir du nombre\nJ'ai chanté l'amour, j'ai fait du comique et de la fantaisie\nSi tout a raté pour moi, si je suis dans l’ombre,\nCe n'est pas ma faute, mais celle du public qui n'a rien compris\nOn ne m'a jamais accordé ma chance, d'autres ont réussi avec peu de voix et beaucoup d'argent\nMoi j'étais trop pur ou trop en avance, mais un jour viendra je leur montrerai que j'ai du talent\n"
  },
  {
    "id": "je-veux",
    "title": "Je veux",
    "artist": "Zaz",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "pop",
      "jazz",
      "2010s"
    ],
    "file": "canciones/je-veux.md",
    "content": "---\ntitle: \"Je veux\"\nartist: \"Zaz\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"pop\", \"jazz\", \"2010s\"]\n---\n\n## Verso 1\nIntro: [Am] [F]-[G]-[Am]/ [F]-[G]-\n\n[Am] [G] [F] [C] [E7](2)\nDonnez-moi une suite au Ritz, je n'en veux pas!\nDes bijoux de chez Chanel, je n'en veux pas!\nDonnez-moi une limousine, j'en ferais quoi, Papalapapapala\nOffrez-moi du personnel, j'en ferais quoi?\nUn manoir à Neufchâtel, ce n'est pas pour moi\nOffrez-moi la Tour Eiffel, j'en ferais quoi, Papalapapapala\n\n[F]-[G]\n\n[Am] [G] [F] [G] [E7](2)\nJe veux d'l'amour, d'la joie, de la bonne humeur\nCe n'est pas votre argent qui fera mon bonheur\nMoi, je veux crever la main sur le cœur, Papalapapapala\nAllons ensemble, découvrir ma liberté\nOubliez donc, tous vos clichés, bienvenue dans ma réalité.\n\n[Am] [G] [F] [C] [E7](2)\nJ'en ai marre de vos bonnes manières, c'est trop pour moi!\nMoi je mange avec les mains et j'suis comme ça!\nJe parle fort et je suis franche, excusez-moi!\nFinie l'hypocrisie moi, je me casse de là!\nJ'en ai marre des langues de bois, regardez-moi,\nToute manière j'vous en veux pas et j'suis comme ça\nJ'suis comme ça papalapapapala\n\n[Am] [G] [F] [G] [E7](2)\nJe veux d'l'amour, d'la joie, de la bonne humeur\nCe n'est pas votre argent qui fera mon bonheur\nMoi, je veux crever la main sur le cœur, Papalapapapala\nAllons ensemble, découvrir ma liberté\nOubliez donc, tous vos clichés, bienvenue dans ma réalité.\n"
  },
  {
    "id": "je-vole",
    "title": "Je vole",
    "artist": "Michel Sardou / Louane",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "balada"
    ],
    "file": "canciones/je-vole.md",
    "content": "---\ntitle: \"Je vole\"\nartist: \"Michel Sardou / Louane\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"balada\"]\n---\n\n## Verso 1\n[G7] [C] (2) [G7] [F] [C] [G] (BIS)\nMes chers parents, je pars, je vous aime mais je pars\nVous n'aurez plus d'enfant, ce soir\nJe m'enfuis pas, je vole, comprenez bien, je vole\nSans fumée, sans alcohol, je vole, je vole\n\n[C] [G] (2) [F] [C] [G]/ [C] [G] (2) [F] [C]\nElle m'observait hier, soucieuse, troublée, ma mère\nComme si elle le sentait, en fait elle se doutait, entendait.\nJ'ai dit que j'étais bien, tout à fait l'air serein\nElle a fait comme de rien, et mon père démuni, a souri\n[G] [C] (2) [F] [C] [G7]\nNe pas se retourner, s'éloigner un peu plus\nIl y a gare une autre gare et enfin l'Atlantique\n\n[G7] [C] (2) [G7] [F] [C] [G] (BIS) [C]\nMes chers parents, je pars, je vous aime mais je pars\nVous n'aurez plus d'enfant, ce soir\nJe m'enfuis pas je vole, comprenez bien, je vole\nSans fumée, sans alcohol, je vole, je vole\n\n[C] [G] (2) [F] [C] [G]/ [C] [G] (2) [F] [C]\nJ'me demande sur ma route, si mes parents se doutent\nQue mes larmes ont coulé\nMes promesses et l'envie d'avancer\nSeulement croire en ma vie, voir ce qui m'est promis\nPourquoi, où et comment, dans ce train qui s'éloigne, chaque instant\n[G] [C] (2) [F] [C] [G7]\nC'est bizarre cette cage qui me bloque la poitrine\nJe peux plus respire, ça m'empêche de chanter\n\n[G7] [C] (2) [G7] [F] [C] [G] (BIS) [C]\nMes chers parents, je pars, je vous aime mais je pars\nVous n'aurez plus d'enfant, ce soir\nJe ne m'enfuis pas je vole, comprenez bien, je vole\nSans fumée, sans alcohol, je vole, je vole\nLa la la la la la (3) Je vole, je vole\n"
  },
  {
    "id": "junto-al-jaguey",
    "title": "Junto al jagüey",
    "artist": "Juan Vicente Torrealba",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pasaje",
      "venezolano",
      "folklore"
    ],
    "file": "canciones/junto-al-jaguey.md",
    "content": "---\ntitle: \"Junto al jagüey\"\nartist: \"Juan Vicente Torrealba\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"pasaje\", \"venezolano\", \"folklore\"]\n---\n\n## Verso 1\n> * En Venezuela: pozo o zanja llena de agua.\n\n[Dm] [Am] [E7] [A#] [A7] [Dm] [Am] [E7] [Am]\n[Am] [E7] [Am]\n\n[Am] Cantando con tu re[E7]cuerdo, florece, mi cora[Am]zón\nLa brisa mañanera como [E7] yo te besa,\nTe besan las espigas como [Am] yo, mi amor\n\n[A7] Cuando no vienen tus [Dm] besos hacia los [G7] míos [C]\nLa [Am] palma entera se [E7] llena de sole[Am]dad\n[A7] Por eso quisiera mi [Dm] dulce amada, [G7] besarme contigo junto al pal[C]mar\n[Am] Besarme con[E7]tigo junto al pal[Am]mar\n\n[A7] Cuando no vienen tus [Dm] besos hacia los [G7] míos [C]\nEl [Am] agua toda se [E7] queda sin tu que[Am]rer\n[A7] Por eso quisiera mi [Dm] dulce amada, [G7] besarme contigo junto al jagü[C]ey\n[Am] Besarme con[E7]tigo junto al jagü[Am]ey\n\n[Dm] Tiene la ternura [Am] para mi canción, [E7] por eso más, te quiero [Am] yo\n\n[G7] Cantando con tu re[C]cuerdo, [G7] florece, mi cora[C]zón\n[G7] La brisa mañanera como [C] yo, te besa\n[G7] Te besan las espigas como [C] yo, mi amor\n\n[C] [G7] [C] [Am] [A7] [Dm] [G7] [C]\n\n[Am] Cuando no vienen tus [E7] besos hacia los [Am] míos [A7]\nLa [Dm] palma entera se [G7] llena de sole[C]dad\nPor [Am] eso quisiera mi [E7] dulce amada, besarme con[Am]tigo junto al palmar\n\n[Am] Cuando no vienen tus [A7] besos hacia los [Dm] míos [G7] [C]\nEl [Am] agua toda se [E7] queda sin tu que[Am]rer [A7]\nPor [Dm] eso quisiera mi [G7] dulce amada, [C] besarme contigo junto al jagüey\n\n[Dm] Tiene la ternura [Am] para mi canción, [E7] por eso más, te quiero [Am] yo\n"
  },
  {
    "id": "jurame",
    "title": "Júrame",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/jurame.md",
    "content": "---\ntitle: \"Júrame\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n[Dm] Todos dicen que es mentira que te quiero,\nporque nunca me han oído enamo[Gm]rado;\ny no saben que yo guardo en mi se[A7]creto\neste amor que de rodillas te he ju[Dm]rado.\n\n## Coro\nJúra[D7]me que aunque pase mucho [Gm] tiempo,\nno olvi[C7]darás el momento en que te co[F]nocí.\nMíra[Bb]me, que no hay nada más pro[Gm]fundo\nni más [A7] grande en este mundo que mi amor por [Dm] ti.\n\nBésa[D7]me, con un beso enamo[Gm]rado,\ncomo si [C7] fuera el primero que me diste [F] ayer.\nBésa[Bb]me, y no tengas nunca [Gm] miedo,\nque te [A7] juro que por siempre te he de que[Dm]rer.\n"
  },
  {
    "id": "kalinka",
    "title": "Kalinka (Калинка)",
    "artist": "Popular",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ruso",
      "popular",
      "tradicional",
      "folk"
    ],
    "file": "canciones/kalinka.md",
    "content": "---\ntitle: \"Kalinka (Калинка)\"\nartist: \"Popular\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"ruso\", \"popular\", \"tradicional\", \"folk\"]\n---\n\n## Verso 1\n[E] [Am] (2)\nКалинка, калинка, калинка мо я,\nВ саду́ я́года-малинка, малинка мо я (2)\n\n[Am]-[G]- [C]  [G7] [C](2)/ [F] [G] [E]\nпод сосно́ю, под зелёною\nСпать положи́те вы меня́.\n"
  },
  {
    "id": "katyusha",
    "title": "Katyusha (Катюша)",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ruso",
      "popular",
      "tradicional",
      "folk"
    ],
    "file": "canciones/katyusha.md",
    "content": "---\ntitle: \"Katyusha (Катюша)\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"ruso\", \"popular\", \"tradicional\", \"folk\"]\n---\n\n## Verso 1\n[Am]                                   [E7]\nРасцветали яблони и груши,\n[Am]\nПоплыли туманы над рекой.\n[A7]     [Dm]                [Am]\nВыходила на берег Катюша,\n[Dm]    [Am]     [E7]                   [Am]\nНа высокий берег на крутой\n\nВыходила, песню заводила\nПро степного, сизого орла,\nПро того, которого любила,\nПро того, чьи письма берегла (2)\n\nОй ты, песня, песенка девичья,\nТы лети за ясным солнцем вслед.\nИ бойцу на дальнем пограничье\nОт Катюши передай привет (2)\n\nПусть он вспомнит\nдевушку простую,\nПусть услышит, как она поет,\nПусть он землю бережет родную,\nА любовь Катюша сбережет (2)\n"
  },
  {
    "id": "keren-shemesh",
    "title": "Keren Shemesh (קרן שמש)",
    "artist": "Benaia Barabi",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "hebreo",
      "pop",
      "balada"
    ],
    "file": "canciones/keren-shemesh.md",
    "content": "---\ntitle: \"Keren Shemesh (קרן שמש)\"\nartist: \"Benaia Barabi\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"hebreo\", \"pop\", \"balada\"]\n---\n\n## Transliteración\n[G]             [Bm]\nAl telchi, Keren shemesh\n[Em]            [Bm]\nLo nigmar lanu hayom\n[C]        [G]\nLama at, mistateret\n[Am]          [D]\nAnanim bekol makom\n[G]            [Bm]\nAl Tivki, Kmo HaGeshem\n[Em]            [Bm]\nLo Chaval al HaDmaot\n[C]           [G]\nYad Chama, Mevakeshet\n[Am]              [D]\nLehabek otach shaot\n\n[G]\nAsim shirim sheat ohevet\n[Em]                    [Bm]\nEten lach yom leheraga\n[C]                        [G]\nAni nignav ksheat tzocheket\n[Am]\nKacha Elai\n\n[D]                    [G]\nTagidi ma at mevakeshet\n[Em]                        [Bm]\nShelo yiehe li shum terutz\n[C]                       [G]\nKshein milim at mitrageshet\n[Am]  [D]\nKacha Elai\n\n[G]        [Bm]\nTechaichi, Ze yafe lach\n[Em]          [Bm]\nZe ose li et hayom\n[C]        [G]\nIm Pitom, At nirdmet\n[Am]          [D]\nTechaichi gam bachalom\n\n[G]         [Bm]\nMatosim bashamaim\n[Em]           [Bm]\nAnashim al Rakavot\n[C]          [G]\nAl Tivki, Keren shemesh\n[Am]                 [D]\nZe hazman shelach lichiot\n\n[G]\nAsim shirim sheat ohevet\n[Em]                    [Bm]\nEten lach yom leheraga\n[C]                        [G]\nAni nignav ksheat tzocheket\n[Am]\nKacha Elai\n\n[C] [Bm] [Em] [G]/ [D] [Am] [G]\n\n[G]           [Bm]\nAl tivki, Keren shemesh\n[Em]       [Bm]\nKchi lach bait acharon\n[C]      [G]\neich at tamid omeret\n[Am]             [D]\nNipagesh im or rishon\n\n[G]\nAsim shirim sheat ohevet\n[Em]                    [Bm]\nEten lach yom leheraga\n[C]                        [G]\nAni nignav ksheat tzocheket\n[Am]\nKacha Elai\n\n## Original\nמטוסים בשמיים\nאנשים על רכבות\nאל תבכי, קרן שמש\nזה הזמן שלך לחיות\n\nאשים שירים שאת אוהבת\nאתן לך יום להירגע\nאני נגנב כשאת צוחקת\nככה אליי\n?תגידי, מה את מבקשת\n?שלא יהיה לי שום תירוץ\nכשאין מילים את מתרגשת\nככה אליי\n\nאל תבכי, קרן שמש\nקחי לך בית אחרון\n?איך תמיד את אומרת\n\"ניפגש עם אור ראשון\"\n\nאשים שירים שאת אוהבת\nאתן לך יום להירגע\nאני נגנב כשאת צוחקת\nככה אליי\n?תגידי, מה את מבקשת\n?שלא יהיה לי שום תירוץ\nכשאין מילים את מתרגשת\nככה אליי\n\nאל תלכי, קרן שמש\nלא נגמר לנו היום\n?למה את, מסתתרת\nעננים בכל מקום\n\nאל תבכי, כמו הגשם\n?לא חבל על הדמעות\nיד חמה, מבקשת\nלחבק אותך שעות\n\nאשים שירים שאת אוהבת\nאתן לך יום להירגע\nאני נגנב כשאת צוחקת\nככה אליי\n?תגידי, מה את מבקשת\n?שלא יהיה לי שום תירוץ\nכשאין מילים את מתרגשת\nככה אליי\n\nתחייכי, זה יפה לך\nזה עושה לי את היום\nאם פתאום את נרדמת\nתחייכי גם בחלו\nם\n"
  },
  {
    "id": "knockin-on-heavens-door",
    "title": "Knockin' on Heaven's Door",
    "artist": "Bob Dylan",
    "key": "G",
    "capo": 0,
    "tempo": 70,
    "tags": [
      "rock",
      "folk",
      "70s",
      "classic",
      "fácil",
      "himno"
    ],
    "file": "canciones/knockin-on-heavens-door.md",
    "content": "---\ntitle: \"Knockin' on Heaven's Door\"\nartist: \"Bob Dylan\"\nkey: \"G\"\ncapo: 0\ntempo: 70\ntags: [\"rock\", \"folk\", \"70s\", \"classic\", \"fácil\", \"himno\"]\n---\n\n// La progresión de 4 acordes más famosa del mundo: G - D - Am / G - D - C\n\n## Intro\n[G] [D] [Am]\n[G] [D] [C]\n\n## Verso 1\n[G] Mama, take this [D] badge off of [Am] me\n[G] I can't [D] use it any[C]more\n[G] It's gettin' [D] dark, too dark to [Am] see\n[G] I feel I'm [D] knockin' on heaven's [C] door\n\n## Coro\n[G] Knock, knock, [D] knockin' on heaven's [Am] door\n[G] Knock, knock, [D] knockin' on heaven's [C] door\n[G] Knock, knock, [D] knockin' on heaven's [Am] door\n[G] Knock, knock, [D] knockin' on heaven's [C] door\n\n## Verso 2\n[G] Mama, put my [D] guns in the [Am] ground\n[G] I can't [D] shoot them any[C]more\n[G] That long black [D] cloud is comin' [Am] down\n[G] I feel I'm [D] knockin' on heaven's [C] door\n\n## Coro\n[G] Knock, knock, [D] knockin' on heaven's [Am] door\n[G] Knock, knock, [D] knockin' on heaven's [C] door\n[G] Knock, knock, [D] knockin' on heaven's [Am] door\n[G] Knock, knock, [D] knockin' on heaven's [C] door... [G]\n"
  },
  {
    "id": "l-altra-dimensione",
    "title": "L'altra dimensione",
    "artist": "Måneskin",
    "key": "Em",
    "capo": 1,
    "tempo": 100,
    "tags": [
      "italiano",
      "rock",
      "2010s"
    ],
    "file": "canciones/l-altra-dimensione.md",
    "content": "---\ntitle: \"L'altra dimensione\"\nartist: \"Måneskin\"\nkey: \"Em\"\ncapo: 1\ntempo: 100\ntags: [\"italiano\", \"rock\", \"2010s\"]\n---\n\n## Verso 1\n[Em] [Am7] [B7] [Em](3) [Em] [Am7] [B7]\nE adesso giuro faccio le valigie.         Arpegio\nE scappo via in un'altra dimensione\nSon stanco delle vostre facce grigie\nVoglio un mondo rosa pieno di colore.\nVoi comprate amore con le carte Visa\nCon l  facce intrise, sì ma di sudore\nE adesso giuro faccio le valigie\nE scappo via dalla dolce\n\n[Em]                  [C]               [B7]\nMarlena (2) sì portami a ballare stasera (3)\n[Em]                             [C]               [B7]\nMarlena, Marlena, sì portami a bailar\n\n[Em] [Am7] [B7] [Em](3) [Em] [Am7] [B7]\nAmico mio devi essere felice\nPerché il nuovo mondo sta per arrivare\nE non c'è taglio, non c'è cicatrice\nChe questa passione non possa curare\nTi elevi dalla polvere come fenice\nSon risorto ed ho imparato anche a volare\nSoltanto perché ho fatto le valigie\nEd ho baciato la dolce\n\n[Em]                  [C]               [B7]\nMarlena (2) sì portami a ballare stasera (3)\nMarlena, Marlena, sì portami a bailar\n\n[Em]_[C] [B7]\nIl ballo della vita (4)                Il ballo di\n\n[Em]                  [C]               [B7]\nMarlena (2) sì vienimi a parlare ti prego\nMarlena (2) io ti starò a ascoltare, ti prego\nMarlena (2) insegnami a lottare, ti prego\nMarlena, Marlena, sì portami a bailar\n\n[Em]_[C] [B7]\nIl ballo della vita (4)\n"
  },
  {
    "id": "l-estaca",
    "title": "L'estaca",
    "artist": "Lluís Llach",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "catalán",
      "canción de autor",
      "himno"
    ],
    "file": "canciones/l-estaca.md",
    "content": "---\ntitle: \"L'estaca\"\nartist: \"Lluís Llach\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"catalán\", \"canción de autor\", \"himno\"]\n---\n\n## Verso 1\n[Am] [E] (2) [Dm] [E] [Am] [F] [E] [Am] (2)\nL'avi Siset em parlava\nDe bon matí al portal\nMentre el sol esperàvem\nI els carros vèiem passar\nSiset, que no veus l'estaca\nOn estem tots lligats?\nSi no podem desfer-nos-en\nMai no podrem caminar!\n\n[Am] [E] [E7] [Am] [E] [E7] [Am] [Dm] [Am] [E] [E7] [Am] (2)\nSi estirem tots, ella caurà\nI molt de temps no pot durar\nSegur que tomba, tomba, tomba\nBen corcada deu ser ja\nSi tu l'estires fort per aquí\nI jo l'estiro fort per ‘llà\nSegur que tomba, tomba, tomba\nI ens podrem alliberar\n\n[Am] [E] (2) [Dm] [E] [Am] [F] [E] [Am]\nPerò Siset, fa molt temps ja\nLes mans se'm van escorxant\nI quan la força se me'n va\nElla és més ampla i més gran\nBen cert sé que està podrida\nPerò és que, Siset, pesa tant\nQue a cops la força m'oblida\nTorna'm a dir el teu cant\n\nSi estirem tots, ella caurà …\n\nL'avi Siset ja no diu res\nMal vent que se l'emporta\nEll qui sap, cap a quin indret\nI jo a sota el portal\nI mentre passen els nous vailets\nEstiro el coll per cantar\nEl darrer cant d'en Siset\nEl cant que em va ensenyar\nSi estirem tots ella caurà\n"
  },
  {
    "id": "l-italiano",
    "title": "L'italiano",
    "artist": "Toto Cutugno",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "80s"
    ],
    "file": "canciones/l-italiano.md",
    "content": "---\ntitle: \"L'italiano\"\nartist: \"Toto Cutugno\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"80s\"]\n---\n\n## Verso 1\n[Am] [Dm] [Am] [E7] [Am]\nLasciatemi cantare, con la chitarra in mano.\nLasciatemi cantare, sono un italiano.\n\n[Am] [E] [Am] (2)\nBuongiorno Italia, gli spaghetti al dente\nE un partigiano come presidente\nCon l’autoradio sempre nella mano destra\nUn canarino sopra la finestra\nBuongiorno Italia con i tuoi artisti\nCon troppa America sui manifesti\nCon le canzoni, con amore, con il cuore\nCon più donne e sempre meno suore\n\n[C] [Em] [Am] [E] [Am]/ -[Dm] [Am] [E7] [Am](2)\nBuongiorno Italia, buongiorno Maria\nCon gli occhi pieni di malinconia\nBuon giorno dio, lo sai che ci sono anch’io\nLasciatemi cantare con la chitarra in mano\nLasciatemi cantare una canzone piano, piano\nLasciatemi cantare, perché ne sono fiero,\nSono un italiano, un italiano vero\n\nBuongiorno Italia che non si spaventa\nCon la crema da barba alla menta\nCon un vestito gessato sul blu\nE la moviola la domenica in t.v.\nbuon giorno italia col caffè ristretto\nLe calze nuove nel primo cassetto\nCon la bandiera in tintoria\nE una seicento giù in carrozzeria\n\n[C] [Em] [Am] [E] [Am]/ -[Dm] [Am] [E7] [Am](2)\nBuongiorno Italia, buongiorno Maria\nCon gli occhi pieni di malinconia\nBuon giorno dio, lo sai che ci sono anch’io\nLasciatemi cantare con la chitarra in mano\nLasciatemi cantare una canzone piano, piano\nLasciatemi cantare, perché ne sono fiero,\nSono un italiano, un italiano vero\nTananananananà….\n"
  },
  {
    "id": "l-oroscopo",
    "title": "L'oroscopo",
    "artist": "Calcutta & Takagi & Ketra",
    "key": "Bm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "indie",
      "pop",
      "2010s"
    ],
    "file": "canciones/l-oroscopo.md",
    "content": "---\ntitle: \"L'oroscopo\"\nartist: \"Calcutta & Takagi & Ketra\"\nkey: \"Bm\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"indie\", \"pop\", \"2010s\"]\n---\n\n## Verso 1\n[Bm] [Em] (2)\n[Bm]                    [A]               [G]\nSono uscito stasera, ma non ho letto l'oroscopo\n[Bm]               [A]                   [G]\nNon è Rio de Janeiro, ma c'è un clima fantastico.\n[Bm]            [A]                    [G]\nIo ti giuro stasera che ti cerco nel traffico\n[Bm]                   [A]             [G]\nSotto le unghie, nei bar, fino al mare del Baltico\n\n[Bm]                 [F#m]                      [Em]\nPerché, non mi ricordi nessuna guagliona\n[Bm]                   [F#m]                 [Em]\nUna cassa che suona, una casa che brucia, tutta la notte, tutta la notte\n[Bm]             [F#m]                           [Em]\nMa io mi ricordo una scritta sul muro,\n[Bm]                    [F#m]                 [G]\nUn rullo, un tamburo, una Danza Kuduro, tutta la notte, tutta la notte\n\n[F#m]                    [Em]                                [F#m]                       [Em]\nTu, sei venuta a cercarmi, come un lago mi guardi e ti specchi, non mi capirai mai   piano\n[D]                [F#m]                               [Em]\nSi muovono i gatti fra secchioni e vetri rotti\n[D]                  [F#m]              [Em]\nE la gente prende i mezzi fra i batteri e fra i ritardi\n[D]             [F#m]               [Em]\nProvi a prendermi la mano, ma non sono lì vicino\n[D]                [F#m]                [Em]\nPuoi specchiarti nel mio lago mentre osservi il mio respiro\n\n[Bm] [F#m] [Em]__/ [Bm] [F#m] [G] (2)\nMa tu, non mi ricordi nessuna guagliona\nUna cassa che suona, una casa che brucia, tutta la notte, tutta la notte\nMa io mi ricordo una scritta sul muro,\nUn rullo, un tamburo, una Danza Kuduro, tutta la notte, tutta la notte\n\n[Bm]                         [A]                            [G]           [Bm] [A]      [G]\nHai qualcosa di brutto alle spalle lasciato in un film, certamente, fai così\nHai qualcosa di brutto alle spalle lasciato in un film (2)\n\nMa non mi ricordi nessuna guagliona…\n"
  },
  {
    "id": "la-bachata",
    "title": "La bachata",
    "artist": "Manuel Turizo",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bachata",
      "pop latino",
      "2020s"
    ],
    "file": "canciones/la-bachata.md",
    "content": "---\ntitle: \"La bachata\"\nartist: \"Manuel Turizo\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"bachata\", \"pop latino\", \"2020s\"]\n---\n\n## Intro\n[C] [D] [G] [Em]\n[C] [D] [G]\n\n[C] Te bloqueé de Insta\nPero por [D] otra cuenta veo tus historias (oh…)\n[G] Tu número lo borré\nNo sé pa [Em] qué si me lo sé de memoria\n[C] Me hiciste daño, y así te [D] extraño\nY aunque [G] sé que un día te voy a olvidar, [Em] aún no lo hago\n[C] Es complicado, [D] todo lo que hicimos, [G] me gusta recordar\n\n[C] Ando manejando\nPor las [D] calles que me besaste\n[Em] Oyendo las canciones\nQue un [Bm] día me dedicaste\n[C] Te diría que volvieras\nPero [D] eso no se pide\n[Em] Mejor le pido a Dios\nQue me [Bm] cuide (porque…)\n\n[C] Que me cuide de otra que se pa[D]rezca a ti\nNo quiero ca[G]er como hice por [Em] ti\nOjalá te ena[C]mores\nTe hagan lo [D] mismo que me hiciste a [G] mí\nTú me ense[C]ñaste a no amar a cual[D]quiera\nY también como [G] no quiero que me [Em] quieran\nNo, éramos [C] tres en una rela[D]ción de dos\nNo te per[G]dono, pídele perdón a [Em] Dios\nDije que te olvi[C]dé y la verdad es que [D] yo, yo [G]\n\n[C] Ando manejando\nPor las [D] calles que me besaste\n[Em] Oyendo las canciones\nQue un [Bm] día me dedicaste\n[C] Te diría que volvieras\nPero [D] eso no se pide\n[Em] Mejor le pido a Dios\nQue me [Bm] cuide (porque…)\n\n[C] Hoy ya no vuelan [D] mariposas [G]\n"
  },
  {
    "id": "la-bamba-twist-and-shout",
    "title": "La Bamba / Twist and Shout",
    "artist": "The Beatles",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock and roll",
      "classic",
      "60s",
      "inglés"
    ],
    "file": "canciones/la-bamba-twist-and-shout.md",
    "content": "---\ntitle: \"La Bamba / Twist and Shout\"\nartist: \"The Beatles\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"rock and roll\", \"classic\", \"60s\", \"inglés\"]\n---\n\n## Intro\n[C] [F] [G]\n\n## Verso 1\nPara [C] bailar la [F] bamba, [G]\nPara [C] bailar la [F] bamba se nece[G]sita una poca de [C] gracia [F] [G]\nUna [C] poca de [F] gracia pa mí y pa [G] ti, ay arriba y a[C]rriba [F] [G]\nAy a[C]rriba y a[F]rriba, por ti se[G]ré, por ti se[C]ré, por ti se[F]ré [G]\nYo no [C] soy mari[F]nero, [G] yo no [C] soy mari[F]nero\nSoy capi[G]tán, soy capi[C]tán, [F] soy capi[G]tán\n[C] Bamba, [F] bamba [G]\n[C] Bamba, [F] bamba [G]\n\nPara [C] subir al [F] cielo, [G]\nPara [C] subir al [F] cielo se nece[G]sita una escalera [C] grande [F] [G]\nUna es[C]calera [F] grande y otra chi[G]quita, ay arriba y a[C]rriba [F] [G]\nAy a[C]rriba y a[F]rriba, por ti se[G]ré, por ti se[C]ré, por ti se[F]ré [G]\n[C] Bamba, [F] bamba [G]\n[C] Bamba, [F] bamba [G]\n\nWell, [C] shake it up, [F] baby, [G] now (Shake it up, baby)\n[C] Twist and [F] shout (Twist and [G] shout)\nCome on, [C] come on, [F] baby, [G] now (Come on, baby)\nCome on and [C] work it on [F] out (Work it on [G] out)\nWell, [C] work it on [F] out, honey (Work it on [G] out)\nYou know you [C] look so [F] good (Look so [G] good)\nYou know you [C] got me [F] goin' now (Got me [G] goin')\nJust like I [C] knew you [F] would (Like I knew you [G] would)\n\nWell, [C] shake it up, [F] baby, [G] now (Shake it up, baby)\n[C] Twist and [F] shout (Twist and [G] shout)\nCome on, [C] come on, [F] baby, [G] now (Come on, baby)\nCome on and [C] work it on [F] out (Work it on [G] out)\nYou know you [C] twist, little [F] girl (Twist, little [G] girl)\nYou know you [C] twist so [F] fine (Twist so [G] fine)\nCome on and [C] twist a little [F] closer now (Twist a little [G] closer)\nAnd let me [C] know that you're [F] mine (Let me know you're [G] mine)\n\n[C] Bam-ba-[F]bamba [G] oh!\n\n[A] [D] [E]\n"
  },
  {
    "id": "la-bamba",
    "title": "La Bamba",
    "artist": "Ritchie Valens",
    "key": "C",
    "capo": 0,
    "tempo": 150,
    "tags": [
      "rock",
      "latino",
      "clásico",
      "fácil"
    ],
    "file": "canciones/la-bamba.md",
    "content": "---\ntitle: \"La Bamba\"\nartist: \"Ritchie Valens\"\nkey: \"C\"\ncapo: 0\ntempo: 150\ntags: [\"rock\", \"latino\", \"clásico\", \"fácil\"]\n---\n\n// La progresión clásica de 3 acordes por excelencia: C - F - G\n\n## Intro\n[C] [F] [G]\n[C] [F] [G]\n[C] [F] [G]\n\n## Verso 1\n[C] Para bailar la [F] bamba [G]\nPara bailar la [C] bamba se nece[F]sita una poca de [G] gracia\nUna poca de [C] gracia pa' mí, pa' [F] ti, y arriba y ar[G]riba\nY arriba y ar[C]riba, por ti se[F]ré, por ti se[G]ré, por ti se[C]ré [F] [G]\n\n## Coro\n[C] Yo no soy mari[F]nero [G]\nYo no soy mari[C]nero, soy capi[F]tán\nSoy capi[G]tán, soy capi[C]tán [F]\nBamba, [G] bamba\n[C] Bamba, [F] bamba\n[G] Bamba, [C] bamba [F] [G]\n\n## Verso 2\n[C] Para bailar la [F] bamba [G]\nPara bailar la [C] bamba se nece[F]sita una poca de [G] gracia\nUna poca de [C] gracia pa' mí, pa' [F] ti, y arriba y ar[G]riba\n\n## Coro\n[C] Yo no soy mari[F]nero [G]\nYo no soy mari[C]nero, soy capi[F]tán\nSoy capi[G]tán, soy capi[C]tán [F]\nBamba, [G] bamba\n[C] Bamba, [F] bamba\n[G] Bamba, [C] bamba [F] [G] [C]\n"
  },
  {
    "id": "la-bien-paga",
    "title": "La bien pagá",
    "artist": "Miguel de Molina",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "copla",
      "clásico",
      "español"
    ],
    "file": "canciones/la-bien-paga.md",
    "content": "---\ntitle: \"La bien pagá\"\nartist: \"Miguel de Molina\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"copla\", \"clásico\", \"español\"]\n---\n## Intro\n[Am] [E7] [Am] / [Am] [Dm] [E7] [Am] / [E7] [Am]\n\n[Am] Na' te debo, na' te pido,\n[E7] Me voy de tu vera, [Am] olvídame ya\nQue he pagao con [Dm] oro tus carnes morenas,\n[E7] No maldigas paya, que estamos [Am] en paz\n[Am] No te quiero, no me quieras,\n[E7] Si to' me lo diste, yo [Am] na' te pedí\nNo me eches en [Dm] cara que to' lo perdiste,\n[E7] También a tu vera yo [Am] to' lo perdí\n\n[Am] [E7] [Am] / [Dm] [Am] [E7] [Am]\n[Am] Bien paga, si tú eres la bien pagá\n[E7] Porque tus besos compré,\n[Am] Y a mí te supiste dar\n[Dm] Por un puñado de parné,\n[Am] Bien pagá, bien pagá,\n[E7] Bien pagá fuiste [Am] mujer\n\n[Am] No te engaño, quiero a otra,\n[E7] No creas por eso que te [Am] traicioné.\nNo cayó en mis [Dm] brazos,\nMe dio solo un [Am] beso,\n[E7] El único beso que yo no [Am] pagué.\n[Am] Na te pío, na me llevo,\n[E7] Entre estas paredes dejo [Am] sepultá\n[Dm] Penas y alegrías que te he dao y me diste\n[E7] Y esas joyas que ahora pa' otro [Am] lucirás.\n\n[Am] Bien paga, si tú eres la bien pagá\n[E7] Porque tus besos compré,\n[Am] Y a mí te supiste dar\n[Dm] Por un puñado de parné,\n[Am] Bien pagá, bien pagá,\n[E7] Bien pagá fuiste [Am] mujer.\n\n,\nPorque te quiero mi\n\nvía\n\n,\nComo nadie te ha\n\nquerío\n\n¡Ay Rocío, ay mi Rocío!\n"
  },
  {
    "id": "la-boheme",
    "title": "La Bohème",
    "artist": "Charles Aznavour",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico",
      "60s"
    ],
    "file": "canciones/la-boheme.md",
    "content": "---\ntitle: \"La Bohème\"\nartist: \"Charles Aznavour\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[Am] [Em] (3) [Am] [B7] [Em]\nJe vous parle d'un temps que les moins de vingt ans ne peuvent pas connaître\nMontmartre en ce temps-là accrochait ses lilas jusque sous nos fenêtres\nEt si l'humble garni qui nous servait de nid, ne payait pas de mine\nC'est là qu'on s'est connu, moi qui criais famine et toi qui posais nue\n\n[Am] [Em] [Am] [B7] [Em] (2)\nLa bohème, la bohème, ça voulait dire, on est heureux\nLa bohème, la bohème, nous ne mangions qu'un jour sur deux\n\nDans les cafés voisins nous étions quelques-uns qui attendions la gloire\nEt bien que miséreux, avec le ventre creux, nous ne cessions d'y croire\nEt quand quelque bistro contre un bon repas chaud nous prenait une toile.\nNous récitions des vers, groupés autour du poêle en oubliant l'hiver\n\nLa bohème, la bohème, ça voulait dire tu es jolie\nLa bohème, la bohème et nous avions tous du génie\n\nSouvent il m'arrivait, devant mon chevalet de passer des nuits blanches\nRetouchant le dessin de la ligne d'un sein du galbe d'une hanche\nEt ce n'est qu'au matin, qu'on s'asseyait enfin devant un café-crème\nÉpuisés mais ravis, fallait-il que l'on s'aime et qu'on aime la vie\n\nLa bohème, la bohème, ça voulait dire, on a vingt ans\nLa bohème, la bohème et nous vivions de l'air du temps\n\nQuand au hasard des jours, je m'en vais faire un tour à mon ancienne adresse\nJe ne reconnais plus, ni les murs, ni les rues qui ont vu ma jeunesse\nEn haut d'un escalier, je cherche l'atelier, dont plus rien ne subsiste\nDans son nouveau décor Montmartre semble triste et les lilas sont morts\n\nLa bohème, la bohème, on était jeunes, on était fous\nLa bohème, la bohème, ça ne veut plus rien dire du tout\n\n[Dm] [Am] (3) [Dm] [E7] [Am]\n"
  },
  {
    "id": "la-bombona-de-butano",
    "title": "La bombona de butano",
    "artist": "Popular",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "popular",
      "humor"
    ],
    "file": "canciones/la-bombona-de-butano.md",
    "content": "---\ntitle: \"La bombona de butano\"\nartist: \"Popular\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"popular\", \"humor\"]\n---\n\n## Intro\n[E] [F] [E] (2) [Am] [G] [F] [E]\n\n## Estribillo\n[E] Ay métela, métela, métela muy rápidamente\n[Am] La bombona de butano,\n[G] Que necesito agüita [E] caliente. (2)\n\n## Verso 1\n[E7] Ay dígame usted señora,\n[A] Dónde quiere que se la meta,\n[E] Debajo de la escalera\n[B7] O bien detrás de la [E] puerta.\n\n## Estribillo\n[E] Ay métela, métela, métela muy rápidamente\n[Am] La bombona de butano,\n[G] Que necesito agüita [E] caliente.\n"
  },
  {
    "id": "la-calesera",
    "title": "La calesera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-calesera.md",
    "content": "---\ntitle: \"La calesera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nDi mujer, si te debo esperar pero yo, ya me muero por ti\n¡ay paloma gentil que me vas a matar  y te vas a quedar tu desprecio sin mi!\nDi mujer, si te debo esperar pero yo, ya me muero por ti\n¡ay paloma gentil que me vas a matar  y te vas a quedar tu desprecio sin mi!\nDetrás de las guitarras, se esconden los anhelos\nque brillan como rayos cuando están en los ojos de un hombre sincero\nTú; no quieres querer al chispero que dice embustero palabras de amor,\nni te gustan los hombres de plante  que s'echan p'alante fingiendo valor.\nTu desprecio tampoco me gusta y a veces me asusta como un espadín\ntu sonrisa tampoco la quiero, porque entre tus labios se tiene mal fin.\nInterludio musical.\nTú; no quieres querer al chispero que dice embustero palabras de amor,\nni te gustan los hombres de plante  que s'echan p'alante fingiendo valor\n.\nYo te pido mujer mi cariño que mires de frente mi desilusión\ny si puedes derrames un beso que vuele a lo alto donde mi canción\ny si puedes derrames un beso que vuele a lo alto donde mi canción.\nCALLES SIN RUMBO\n"
  },
  {
    "id": "la-canzone-del-sole",
    "title": "La canzone del sole",
    "artist": "Lucio Battisti",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "70s"
    ],
    "file": "canciones/la-canzone-del-sole.md",
    "content": "---\ntitle: \"La canzone del sole\"\nartist: \"Lucio Battisti\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"70s\"]\n---\n\n> arpegio\n\n## Verso 1\n[C] [G] [F] [G7]              ( [G] [D] [C] [D])\n> Piano\nLe bionde trecce, gli occhi azzurri e poi,\nLe tue calzette rosse. E l’innocenza sulle gote tue,\nDue arance ancor più rosse.\nE la cantina buia dove noi, respiravamo piano\nE le tue corse, l’eco dei tuoi no, oh no.\nMi stai facendo paura.\n\nDove sei stata, cos’hai fatto mai?\nUna donna, donna, dimmi\nCosa vuol dir sono una donna ormai?\n\nMa quante braccia ti hanno stretto,\nTu lo sai, per diventar quel che sei\nChe importa tanto tu non me lo dirai, purtroppo\nMa ti ricordi l’acqua verde e noi?\nLe rocce, bianco il fondo\nDi che colore sono gli occhi tuoi\nSe me lo chiedi non rispondo.\n\nOh mare nero, oh mare nero oh mare ne,\nTu eri chiaro e trasparente come me (bis) Eh…\n\nLe biciclette abbandonate sopra il prato e poi,\nNoi due distesi all’ombra. Un fiore in bocca\nPuò servire sai? Più allegro tutto sembra\nE d’improvviso quel silenzio fra noi,\nE quel tuo sguardo strano, ti cade il fiore dalla bocca\nE poi, oh no ferma, ti prego, la mano.\n\nDove sei stata, cos’hai fatto mai?\nUna donna, donna-donna, dimmi\nCosa vuol dir sono una donna ormai?\n\nIo non conosco quel sorriso sicuro che hai,\nNon so chi sei, non so più chi sei,\nMi fai paura ora mai, purtroppo,\nM ti ricordi le onde grandi e noi?\nGli spruzzi, e le tue risa?\nCos’è rimasto in fondo agli occhi tuoi\nLa fiamma è spenta o è accesa?\n\nOh mare nero, oh mare nero oh mare ne,    1ª no, no\n[D]\nTu eri chiaro e trasparente come mee.. (4)\n> 2ª noo\nIl sole quando sorge, sorge piano, e poi\nLa luce si diffonde e tutto intorno a noi\nLe ombre ed di fantasmi della notte\n[A]//[E] [D]\nSono alberi e cespugli ancora in fiore,\nSono gli occhi di una donna ancora pieni d’amore. Noo\n"
  },
  {
    "id": "la-casa-por-el-tejado",
    "title": "La casa por el tejado",
    "artist": "Fito & Fitipaldis",
    "key": "Em7",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "español",
      "2000s"
    ],
    "file": "canciones/la-casa-por-el-tejado.md",
    "content": "---\ntitle: \"La casa por el tejado\"\nartist: \"Fito & Fitipaldis\"\nkey: \"Em7\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"español\", \"2000s\"]\n---\n\n## Intro\n[Em7] [D] [Em7] [D] [Em7]\n\n[Em7] Ahora sí, parece que ya empiezo a entender\nLas cosas importantes a[D]quí\n[Em7] Son las que están detrás de la [D] piel,\nY [Em7] todo lo demás em[D]pieza donde a[Am7]caban mis [Em7] pies.\nDes[D]pués de mucho [Am7] tiempo apren[Em7]dí,\nQue hay [D] cosas que me[Am7]jor no apren[Em7]der.\n\nEl co[Am]legio poco me ense[G]ñó, [D]\nSi es por [C] esos libros, [G] nunca apren[D]do:\n\nA co[Em]ger el cielo [D] con las [C] manos,\nA re[Em]ír y a llo[D]rar lo que te [C] canto,\nA co[Em]ser mi [D] alma [C] rota,\nA per[Em]der el [D] miedo a que[C]dar como un idiota\nY a empe[Em]zar la [C] casa por el te[G]jado, [D]\nA po[Em]der dor[C]mir cuando tú no es[G]tás a mi [D] lado,\nMenos [Em] mal que [C] fui un poco gra[G]nuja, [D]\nTodo lo que [Em] sé me lo ense[C]ñó una [G] bruja [D]\n\n[Em7] Ruinas, ¿no [D] ves que por [Am7] dentro estoy en [Em7] ruinas?\nMi ci[D]garro va que[Am7]mando el [Em7] tiempo,\nTiempo que se con[D]virtió en ce[Am7]nizas [Em7]\nRaro, ¡no digo diferente digo raro!\n[D] Ya no sé si el [Am7] mundo está al re[Em7]vés\nO [D] soy yo el que es[Am7]tá cabeza a[Em7]bajo [D]\n\nEl co[Am]legio poco me ense[G]ñó, [D]\nSi es por [C] el maestro, [G] nunca apren[D]do:\n\nA co[Em]ger el cielo [D] con las [C] manos,\nA re[Em]ír y a llo[D]rar lo que te [C] canto,\nA co[Em]ser mi [D] alma [C] rota,\nA per[Em]der el [D] miedo a que[C]dar como un idiota\nY a empe[Em]zar la [C] casa por el te[G]jado, [D]\nA po[Em]der dor[C]mir cuando tú no es[G]tás a mi [D] lado,\nMenos [Em] mal que [C] fui un poco gra[G]nuja, [D]\nTodo lo que [Em] sé me lo ense[C]ñó una [G] bruja [D]\n"
  },
  {
    "id": "la-chica-de-ayer",
    "title": "La Chica de Ayer",
    "artist": "Nacha Pop",
    "key": "G",
    "capo": 0,
    "tempo": 125,
    "tags": [
      "movida",
      "pop",
      "español",
      "80s"
    ],
    "file": "canciones/la-chica-de-ayer.md",
    "content": "---\ntitle: \"La Chica de Ayer\"\nartist: \"Nacha Pop\"\nkey: \"G\"\ncapo: 0\ntempo: 125\ntags: [\"movida\", \"pop\", \"español\", \"80s\"]\n---\n\n## Intro\n[G] [D] [C] (x2)\n\n## Verso 1\n[Bm] Un día cualquiera no [Am] sabes qué hora [G] es,\n[Am] Te acuestas a mi [D] lado sin saber por [C] qué.\n[Bm] Las calles mojadas te [Am] han visto cre[G]cer,\n[Am] Y tú en tu corazón es[D]tás llorando otra [C] vez.\n\n## Coro\n[G] Me asomo a la ven[D]tana y eres la [C] chica de ayer,\n[G] Jugando con las [D] flores de mi jar[C]dín.\n[D] Demasiado [C] tarde para com[G]prender,\n[D] Chica, vete a tu [C] casa, hoy no podemos ju[G]gar.\n\n## Verso 2\n[Bm] La luz de la mañana [Am] entra en mi habita[G]ción,\n[Am] Tus cabellos do[D]rados parecen el [C] sol.\n[Bm] Y luego por la noche [Am] \"al Penta\" a escu[G]char\n[Am] Canciones que consiguen [D] que te pueda a[C]mar.\n\n## Coro\n[G] Me asomo a la ven[D]tana y eres la [C] chica de ayer,\n[D] Demasiado [C] tarde para com[G]prender.\n\n## Outro\n[D] Mi cabeza da [C] vueltas persiguién[G]dote,\n[D] Mi cabeza da [C] vueltas persiguién[G]dote,\n[D] Mi cabeza da [C] vueltas persiguién[G]dote... [G]\n"
  },
  {
    "id": "la-colegiala",
    "title": "La colegiala",
    "artist": "Rodolfo Aicardi",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "cumbia",
      "latino",
      "bailable"
    ],
    "file": "canciones/la-colegiala.md",
    "content": "---\ntitle: \"La colegiala\"\nartist: \"Rodolfo Aicardi\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"cumbia\", \"latino\", \"bailable\"]\n---\n\n## Intro\n[Am] [G] [Am] [G]\n\n## Verso 1\n[Am] Hoy te he visto con tus libros cami[G]nando,\nY tu carita de coqueta, cole[Am]giala de mi amor.\nTú sonríes sin pensar que al mi[G]rarte,\nSolo por ti estoy sufriendo, cole[Am]giala de mi amor.\n\n## Coro\nCole[G]giala, colegiala, colegiala, linda cole[Am]giala,\nCole[G]giala no seas tan coqueta,\nCole[Am]giala ven dime que sí.\nCole[G]giala, colegiala, colegiala, linda cole[Am]giala,\nCole[G]giala no seas tan coqueta,\nCole[Am]giala ven dime que sí.\n\n## Verso 2\n[Am] Hoy te he visto con tus libros cami[G]nando,\nY tu carita de coqueta, cole[Am]giala de mi amor.\nTú sonríes sin pensar que al mi[G]rarte,\nSolo por ti estoy sufriendo, cole[Am]giala de mi amor.\n\n## Coro Final\nCole[G]giala, colegiala, colegiala, linda cole[Am]giala,\nCole[G]giala no seas tan coqueta,\nCole[Am]giala ven dime que sí.\nCole[G]giala, colegiala, colegiala, linda cole[Am]giala,\nCole[G]giala no seas tan coqueta,\nCole[Am]giala ven dime que sí.\n"
  },
  {
    "id": "la-concha",
    "title": "La concha",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-concha.md",
    "content": "---\ntitle: \"La concha\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nINTRDUCCION : IDEM ESTRIBILLO\nMAÑANA CUANDO TE [E] ALEJES\nVIAJERA DE LA [Dm] [Am] ILUSION\nQUE VOY A HACER SI [E] [Am] CONTIGO\nTE LLEVAS MI [Am] CORAZON\nUNA CONCHA [E] ESTALLORANDO\nPORQUE LA PERLA [Dm] [Am] PERDIO\nQUE HARAN MIS OJOS [Am] MAÑANA\nCUANDO [F] TE DIGAN [A] [E] ADIOS\nPOR TODO LO QUE MAS [E] QUIERAS, DIME QUE [A] SI,\nPOR TU MADRECITA [E] BUENA, DIME QUE [A] SI.\nQUE ME VAS A QUERER [E] TANTO, DIME QUE [Dm] [Am] SI,\nQUE ME VAS A QUERER [Am] TANTO\nCOMO [F] YO TE [E] QUIERO [Am] A TI.\n[E]-[Am]-[Dm]-[Am]-[E]-[Am]\nPORQUE HAN [E] PASADO LAS HORAS\nY LA BARCA NO [Dm] [Am] VOLVIO\nESTA LLORANDO EN EL [Am] PUERTO\nLA NOVIA [F] DEL [A] [E] PESCADOR.\n"
  },
  {
    "id": "la-dolores",
    "title": "La Dolores",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-dolores.md",
    "content": "---\ntitle: \"La Dolores\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nLA FLOR DE [Am] CALATAYUD.\nY UNA JOTICA [G7] RECORRIO [C] ESPAÑA\n[G7]\n[C] PREGON DE INFAMIA DE UNA MUJER\n## Verso 1\nM\n[Am] MAS EL BUEN NOMBRE DE AQUELLA\nMAÑA\n[Dm] YO TENGO QUE [E] DEFENDER.\nRecitado:\n[Am]\n[E] LA DOLORES DE LA COPLA, ME DIJO\nUN DIA MI PADRE,\n[F]\n[G] FUE [F] ALEGRE [E] PERO FUE BUENA, FUE\nMI MUJER, FUE MI MADRE\nSI VAS A CALATAYUD  (SOLISTA)\nSI VAS A [E7] CALATAYUD\nPREGUNTA POR LA [A] DOLORES\nQUE UNA COPLA LA [E7] MATO\nDE VERGUENZA Y [A] SINSABORES\nLORES\nDI QUE TE LO DIGO YO [E] (SOLISTA)\nEL HIJO DE LA [A] [E] [A] DOLORES.\n[A]-[E]-[A]  (bis)\n[A]\n[E7] CUENTA LA GENTE DE MALA LENGUA\nI [A] QUE POR LA CALLE ME VEN PASAR\n[Am]\n[E7] NO SABES TU MADRE QUIEN ERA\nDOLORES LA DEL [Am] CANTAR\n[G7] YO LA QUERIA, CON AMOR [C] BUENO\n[G7]\nMAS [C] LA CALUMNIA LA DIFAMO.\n[E]                           [Am]\n[Dm] Y NO SUPO, [F] AQUELLA MAÑA, [E] QUE LA\nMALDAD LA MATO\nRECITADO:\n[Am]\n[E] SI VAS A CALATAYUD, PREGUNTA POR\nLA JOAQUINA,\n[F]\n[E] QUE HACE DOS DE LA DOLORES, Y\nADEMAS TE DA PROPINA.\nSI VAS A CALATAYUD...\n"
  },
  {
    "id": "la-fameja-dei-gobon",
    "title": "La fameja dei gobòn",
    "artist": "Popular",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "popular",
      "tradicional"
    ],
    "file": "canciones/la-fameja-dei-gobon.md",
    "content": "---\ntitle: \"La fameja dei gobòn\"\nartist: \"Popular\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\n[D] [A7] [D]/ [D] [G] [A7] [D]\nUn gobo ed una goba a l'età di novant'anni\nPer por fine ai loro affanni (2)\nUn gobo ed una goba a l'età di novant'anni\nper por fine ai loro affanni\nSi decisero a sposar.\n\nGobo so pare, goba sa mare,\nGoba la fja de so sorea,\nEra goba anche quea (2)\nGobo so pare, goba so mare,\nGoba la fja de so sorea,\nEra goba anche quea, la fameja dei gobòn\n\nE celebrò le nozze, il canonico Don Piero\nCoa goba fatta a pero (2)\nE celebrò le nozze il canonico Don Piero\nCoa goba fatta a pero, la fameja dei gobòn\n\nEl dì del matrimonio c'eran pure i suonatori\nCo la goba anche lori (2)\nEl dì del matrimonio c'eran pure i suonatori\nCo la goba anche lori, la fameja dei gobòn\n\nPer rallegrar la festa c'eran pure i musicanti,\nCo la goba da giganti (2)\nPer rallegrar la festa c'eran pure i musicanti,\nCo la goba da giganti, la fameja dei gobòn\n\nE dopo nove mesi è nato un bel bambino,\nAnche lui col suo gobino (2)\nE dopo nove mesi è nato un bel bambino,\nAnche lui col suo gobino, la fameja dei gobòn\n"
  },
  {
    "id": "la-feria",
    "title": "La feria",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-feria.md",
    "content": "---\ntitle: \"La feria\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A]\n[G]-[C]-[E7]-[Am] (bis)-[A7]-[Dm]-\nTERMINA [E7] LA FERIA\nESTA NOCHE SIN [Am] LUNA;\nTERMINAN LOS [G] BAILES\nCON SUSPIROS DE [C] AMOR.\nTRANQUILO ESTA EL [E7] VALLE\nESTA NOCHE SIN [Am] LUNA,\nY LAS ALMAS [G] OCULTAN\nALEGRIAS Y [C] LLANTOS\nDENTRO [E7] DEL [Am] CORAZON.\n[G] AY, AY, AY, [C] AY,\n[E7] YA NO SUENAN LAS [Am] GUITARRAS\n[E7]                   [Am]\nNI LOS BAJOS [A7] GUITARRONES;\n[Dm] YA SE HAN SECADO LAS [Am] FLORES\nQUE [E7] ADORNABAN TU [Am] BALCON.\n[G] AY, AY, AY, [C] AY,\n[E7] YA NO HAY FUEGOS DE [Am] COLORES,\n[E7]                     [Am]\nNI MARIACHIS, [A7] NI CANCIONES,\n[Dm] Y A LO LEJOS, POR EL [Am] BOSQUE\nSE VA [E7] YENDO MI [A] CANCION.\n## Verso 1\nFERIA\n[Am]-[E7]-[Am] (bis)\nTERMINA LA [A] FERIA Y TRISTE\nYO ME VOY POR LA [E] CAÑADA\n[Bm] DICIENDOLE A LAS [E] ESTRELLAS\nPOR QUE LLORA TANTO MI [A] ALMA.\nSENDERO DEL CASERON\nQUE AL PASAR [A7] BESE TUS [D] FLORES\nME MARCHO SIN [A] ILUSIONES\nY YO NO HE [E] ENCONTRADO\nAMORES\nY LA FERIA [Am] TERMINO.\nAY, AY, AY,    (PRIMERA)\nAY, AY, AY,    (SEGUNDA)\n"
  },
  {
    "id": "la-flaca",
    "title": "La Flaca",
    "artist": "Jarabe de Palo",
    "key": "Am",
    "capo": 0,
    "tempo": 104,
    "tags": [
      "rock",
      "latino",
      "español",
      "90s"
    ],
    "file": "canciones/la-flaca.md",
    "content": "---\ntitle: \"La Flaca\"\nartist: \"Jarabe de Palo\"\nkey: \"Am\"\ncapo: 0\ntempo: 104\ntags: [\"rock\", \"latino\", \"español\", \"90s\"]\n---\n\n## Intro\n[Am] [E] [D] [C] [E] [Am]\n\n## Verso 1\n[Am] En la vida cono[E]cí mujer igual a la [D] flaca,\nCoral [C] negro de La Ha[E]bana, tremendísima mu[Am]lata.\nCien libras de piel y [E] hueso, cuarenta kilos de [D] salsa,\nY en la [C] cara dos [F] soles [F#] que [G] sin palabras [Am] hablan... [E]\nQue sin palabras [Am] hablan. [E]\n\n## Verso 2\nLa flaca [Am] duerme de [E] día, dice que así el hambre en[D]gaña,\nCuando [C] cae la noche [E] baja a bailar a la [Am] tasca.\nY bailar y bailar y to[E]mar y tomar\nUna cer[C]veza tras [F] otra, [F#] pero [G] ella nunca en[Am]gorda... [D7]\nPero ella nunca en[F]gorda. [G] [Am]\n\n## Coro\nPor un [F] beso de la [G] flaca daría lo que [Am] fuera,\nPor un [D] beso de ella [F] aunque sólo uno fuera.\nPor un [G] beso de la flaca daría lo que [Am] fuera,\nPor un [D] beso de ella [F] aunque [F#] sólo [G] uno [Am] fuera... [E]\nAunque sólo uno [Am] fuera. [E]\n\n## Verso 3\nMo[Am]jé mis sábanas [E] blancas, como dice la can[D]ción,\nRecor[C]dando las ca[E]ricias que me brindó el primer [Am] día.\nY enloquezco de [E] ganas de dormir a su la[D]dito,\nPorque, [C] Dios, que esta [F] flaca [F#] a [G] mí me tiene lo[Am]quito... [D7]\nA mí me tiene lo[F]quito. [G] [Am]\n\n## Coro Final\nPor un [F] beso de la [G] flaca yo daría lo que [Am] fuera,\nPor un [D7] beso de ella [F] aunque sólo uno fuera.\nPor un [G] beso de la flaca yo daría lo que [Am] fuera,\nPor un [D7] beso de ella [F] aunque [F#] sólo [G] uno [Am] fuera... [Am]\n"
  },
  {
    "id": "la-flor-de-la-canela",
    "title": "La flor de la canela",
    "artist": "Chabuca Granda",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "vals peruano",
      "clásico",
      "latino",
      "tuna",
      "español"
    ],
    "file": "canciones/la-flor-de-la-canela.md",
    "content": "---\ntitle: \"La flor de la canela\"\nartist: \"Chabuca Granda\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"vals peruano\", \"clásico\", \"latino\", \"tuna\", \"español\"]\n---\n\n## Intro\n[D7] [G] [G7] [C] [E7] [Am]\n\n[E7] Déjame que te cuente, li[Am]meña,\n[A7] ¡Ay!, déjame que te diga la [Dm] gloria\nDel en[G7]sueño que evoca la me[C]moria\nDel [E7] viejo puente, del río y la ala[Am]meda.\n\n[E7] Déjame que te cuente, li[Am]meña,\n[A7] Ahora que aún perdura el re[Dm]cuerdo,\nAhora [G7] que aún se mece en un [C] sueño\nEl [E7] viejo puente, el río y la ala[Am]meda.\n\n[G7] Jazmines en el pelo y [C] rosas en la cara,\nAi[G7]rosa caminaba la [C] Flor de la canela,\nDe[A7]rramaba lisura y a su [Dm] paso dejaba\nA[G7]romas de mixtura que en el [C] pecho llevaba.\n\nDel [G7] puente a la ala[C]meda,\nMenudo pie la [G7] lleva\nPor la vereda que se estre[C]mece\nAl ritmo de su ca[G7]dera,\nRecogía la risa de la [C] brisa del río,\nY al [G7] viento la lanzaba\nDel puente a la ala[C]meda.\n\n[E7] Déjame que te cuente, li[Am]meña,\n[A7] ¡Ay! Deja que te diga, mo[Dm]rena, mi pensamiento,\nA [G7] ver si así despiertas del [C] sueño,\nDel [E7] sueño que entretiene, morena, tu senti[Am]miento.\n\nAspira de la lisura que da la flor de canela,\nAdórnala con jazmines, matizando su hermosura,\nAlfombra de nuevo el puente y engalana la alameda\nQue el río acompasará su paso por la vereda.\nY recuerda que...\n\n[G7] [C]\n"
  },
  {
    "id": "la-foule",
    "title": "La foule",
    "artist": "Édith Piaf",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico"
    ],
    "file": "canciones/la-foule.md",
    "content": "---\ntitle: \"La foule\"\nartist: \"Édith Piaf\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\"]\n---\n\n## Verso 1\nINTR: [Dm]-[Am]-[E7]-[Am] (bis)\n\n[Am] [A]/ [Dm]/ [G7] [C]/ [E7] [Am]/[Dm] [E7](2) [Am]\nJe revois la ville en fête et en délire\nSuffoquant sous le soleil et sous la joie\nEt j'entends dans la musique les cris, les rires\nQui éclatent et rebondissent autour de moi\nEt perdue parmi ces gens qui me bousculent\nÉtourdie, désemparée, je reste là\nQuand soudain, je me retourne, il se recule\nEt la foule vient me jeter entre ses bras\n\n[G7] [C](2) [E7] [Am] [Dm] [E] (2) [Am]\nEmportés par la foule qui nous traîne, nous entraîne,\nÉcrasés l'un contre l'autre, nous ne formons qu'un seul corps\nEt le flot sans effort nous pousse, enchaînés l'un et l'autre\nEt nous laisse tous deux épanouis enivrés et heureux\nEntraînés par la foule qui s'élance et qui danse\nUne folle farandole, nos deux mains restent soudées\nEt parfois soulevés, nos deux corps enlacés s'envolent\nEt retombent, tous deux épanouis enivrés et heureux\n\n[Dm]-[Am]-[E7]-[Am] (bis)\n[Am] [Dm]/ [G7] [C]/ [E7] [Am]/[Dm] [E7](2) [Am]\nEt la joie éclaboussée par son sourire\nMe transperce et rejaillit au fond de moi\nMais soudain je pousse un cri parmi les rires\nQuand la foule vient l'arracher d'entre mes bras\n\n[G7] [C](2) [E7] [Am] [Dm] [E] (2) [Am]\nEmportés par la foule qui nous traîne, nous entraîne,\nNous éloigne l'un de l'autre, je lutte et je me débats\nMais le son de ma voix s'étouffe dans les rires des autres\nEt je crie de douleur, de fureur et de rage et je pleure\nEt traînée par la foule qui s'élance et qui danse,\nUne folle farandole, je suis emportée au loin\nEt je crispe mes poings, maudissant la foule qui me vole\nL'homme qu'elle m'avait donné et que je n'ai jamais retrouvé\n"
  },
  {
    "id": "la-fruta-fresca",
    "title": "La fruta fresca",
    "artist": "Carlos Vives",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "vallenato",
      "pop",
      "colombiano"
    ],
    "file": "canciones/la-fruta-fresca.md",
    "content": "---\ntitle: \"La fruta fresca\"\nartist: \"Carlos Vives\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"vallenato\", \"pop\", \"colombiano\"]\n---\n\n## Intro\n[Am] [Dm] [E] [Am]\n\n[Am] Ese beso de tu [Dm] boca que me [E] sabe a fruta [Am] fresca\nQue se escapó de tus [Dm] labios y se me[E]tió en mi ca[Am]beza\nEse beso con que [Dm] sueño, cuando, las [E] penas me a[Am]cechan\nQue me lleva al mismo [Dm] cielo y a la [E] tierra me re[Am]gresa\nY que [Dm] reza, reza, que reza, y aun[E]que ya no tenga cura\nEl re[Dm]cuerdo de sus besos, me [E] lleve hasta la lo[Am]cura\n\n[Am] Sí, sí, sí, que este a[Dm]mor es tan pro[E]fundo\nQue tú eres mi consen[Am]tida, y que lo [Dm] sepa todo el [E] mundo [Am] (BIS)\n\n[Am] Que tú eres mi consen[Dm]tida, la ni[E]ñita de mis [Am] ojos\nLa que me endulza la [Dm] vida, la que [E] calma mis e[Am]nojos\nLa que se pone más [Dm] linda, cuando la [E] llevo a una [Am] fiesta\nEsa que siempre en mi [Dm] cama, con los [E] ángeles se a[Am]cuesta\n\n[Am] Sí, sí, sí, que este a[Dm]mor es tan pro[E]fundo\nQue tú eres mi consen[Am]tida, y que lo [Dm] sepa todo el [E] mundo\n\n[Am] Y que digan en la [Dm] radio, que yo te [E] quiero de [Am] veras\nQue lo digan en los [Dm] diarios y des[E]pués de la no[Am]vela\nY en un letrero que [Dm] diga que como [E] tú no hay nin[Am]guna\nQue lo digan en la [Dm] China, que [E] digan en la [Am] luna\n\n[Am] Sí, sí, sí, que este a[Dm]mor es tan pro[E]fundo\nQue tú eres mi consen[Am]tida, y que lo [Dm] sepa todo el [E] mundo\n\n[Am] Guararé (7) no me ol[Dm]vides que yo no [E] te olvida[Am]ré\n\n[Am] Sí, sí, sí, que este a[Dm]mor es tan pro[E]fundo\nQue tú eres mi consen[Am]tida, y que lo [Dm] sepa todo el [E] mundo\n"
  },
  {
    "id": "la-fuerza-del-destino",
    "title": "La fuerza del destino",
    "artist": "Mecano",
    "key": "F",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "80s"
    ],
    "file": "canciones/la-fuerza-del-destino.md",
    "content": "---\ntitle: \"La fuerza del destino\"\nartist: \"Mecano\"\nkey: \"F\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"80s\"]\n---\n\n## Verso 1\nUh, uh, uh...\n\n[F] Nos vimos [G] tres o cuatro [Em] veces,\nPor [Am] toda la ciudad,\n[F] Una [G] noche en el Bar del [Em] oro,\nMe deci[Am]dí a atacar,\n[F] Tú me di[G]jiste 19, [Em] no quise descon[Am]fiar,\n[F] Pero es que ni [G] mucho ni poco,\n[Em] No vi de donde aga[Am]rrar.\n\nY nos me[Bb]timos en el coche\n[Gm] Mi amigo, tu amiga, [Dm] tú y yo\nTe dije [Am] nena dame un beso\n[Bb] Y tú contestas[C]te que no\n[Bb] Empezamos mal [Gm] y yo que creía que\n[Dm] Este era un [Am] buen plan [Bb] [C]\n\n[F] Aquella [G] noche fue un de[Em]sastre,\nNo me co[Am]mí un colín,\n[F] Estas son [G] sólo un par de es[Em]trechas,\nNos [Am] fuimos a dormir\n[F] Pero la [G] fuerza del des[Em]tino nos [Am] hizo repetir,\n[F] Dos [G] cines y un par de con[Em]ciertos,\nEmpe[Am]zamos a salir.\n\nNo sé si [Bb] esa cara tan rara\n[Gm] Un ojo aquí y un [Dm] diente allá,\nO el cuerpe[Am]cillo de gitana,\n[Bb] Mujer a medio termi[C]nar\nTu cora[Bb]zón fue lo que [Gm] me acabó [Dm] de enamor[Am]ar [Bb] [C]\n\n[F] Y desde en[G]tonces hasta a[Em]hora,\nEl [Am] juego del amor,\n[F] Nos tuvo [G] tres años ju[Em]gando, luego [Am] nos separó.\n[F] Pero la [G] fuerza del des[Em]tino, nos [Am] hizo repetir,\n[F] Que si el in[G]vierno viene [Em] frío,\nQuiero es[Am]tar junto a ti\n\nY nos me[Bb]timos en el coche … [Gm] [Dm] [Am] [Bb] [C]\n"
  },
  {
    "id": "la-gota-fria",
    "title": "La gota fría",
    "artist": "Carlos Vives",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "vallenato",
      "colombiano",
      "pop"
    ],
    "file": "canciones/la-gota-fria.md",
    "content": "---\ntitle: \"La gota fría\"\nartist: \"Carlos Vives\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"vallenato\", \"colombiano\", \"pop\"]\n---\n\n## Intro\n[Am] [E] [Am]\n[C] [G] [C]\n[Am] [E] [Am]\n\nAcor[C]date Moralito de aquel día\nQue estuviste en Urumita y no qui[G]siste hacer parran[C]da,\nTe fuiste de mañanita, se[G]ría de la misma [C] rabia (2)\nEn mis [C] notas soy extenso, a [G] mí nadie me co[C]rrige (2)\nPara to[C]car con Lorenzo, mañana [G] sábado día la [C] Virgen (2)\n\n[Am] Me lleva él o me lo llevo [E] yo, pa que se acabe la [Am] vaina (2)\nAy Mo[Am]rales a mí no me lleva [E] porque no me da la [Am] gana\nMora[Am]lito a mí no me lleva, [E] porque no me da la [Am] gana\n\nQué cul[C]tura, qué cultura va a tener\nUn indio chumeca como Lo[G]renzo Mora[C]les\nQué cultura va a tener (si na[G]ció en los Cardo[C]nales) (2)\nMo[C]rales miente a mi mama sola[G]mente pa ofen[C]der (2)\nPara [C] que también se ofenda, ahora [G] le miento la de [C] él (2)\n\n[Am] Me lleva él o me lo llevo [E] yo, pa que se acabe la [Am] vaina\n\nMora[C]lito, Moralito se creía, que él a [G] mí, que él a mí me iba a ga[C]nar\nY cuando me oyó tocar, le ca[G]yó la gota [C] fría (2)\nY al [C] cabo en la compartida, el [G] tiro le salió [C] mal (2)\n"
  },
  {
    "id": "la-hiedra",
    "title": "La hiedra",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-hiedra.md",
    "content": "---\ntitle: \"La hiedra\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nPASARON DESDE AQUEL [A7] AYER\nYA TANTOS [Dm] AÑOS\nDEJARON EN SU GRIS [A7] CORRER\nMIL [C7] [D] DESENGAÑOS\nMAS [F] CUANDO QUIERO [C7] RECORDAR\nNUESTRO [F] PASADO\nTE SIENTO CUAL LA [E7] HIEDRA LIGADO A [A7] TI\n[Dm] Y ASI HASTA LA ETERNIDAD [A7] TE [D] SENTIRE\nYA SE QUE ESTOY LIGADO A [F#m] TI\nMAS FUERTE QUE LA [A7] [Em] HIEDRA\nPORQUE [D] TUS OJOS DE MIS [F#m] OJOS\nNO PUEDEN [Em] SEPARARSE [A7] JAMAS\nDONDE QUIERA QUE ESTES [D] MI VOZ [D7] ESCUCHARAS\nLLAMANDOTE CON [G] ANSIEDAD\nPOR LA PENA [B7] YA SIN [A7] [Em] FINAL DE SENTIRTE EN [D] MI SOLEDAD\nJAMAS LA HIEDRA Y [F#m] LA PARED PODRIAN [Em] APRETARSE [A7] MAS\n[D] IGUAL TUS OJOS DE MIS [F#m] SUEÑOS NO PUEDEN SEPARARSE [B7] [Em] JAMAS\nDONDE QUIERA QUE [D] ESTES MI VOZ [D7] ESCUCHARAS\nLLAMANDOTE CON [G] MI [Gm] CANCION\n[D]         [B7]                            [Em]   [A7]\nMAS FUERTE QUE EL DOLOR SE [D] AFERRA NUESTRO AMOR COMO LA\n## Verso 1\nHIEDRA.\n"
  },
  {
    "id": "la-maladie-d-amour",
    "title": "La maladie d'amour",
    "artist": "Michel Sardou",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "70s"
    ],
    "file": "canciones/la-maladie-d-amour.md",
    "content": "---\ntitle: \"La maladie d'amour\"\nartist: \"Michel Sardou\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"70s\"]\n---\n\n## Verso 1\n[C] [G] [Am] [Em] [F] [C] ([D]-[G]/ [G] [F])\nElle court, elle court, la maladie d’amour, dans le coeur des enfants de 7 à 77 ans,\nElle chante, elle chante, la rivière insolante\nQui unit dans son lit les cheveux blonds, les cheveux gris\n\n[C] [G] [Am] [Em] [F] [C] [D]-[G]  (2)\nElle fait chanter les hommes et s’agrandir le monde\nElle fait parfois souffrir tout le long d’une vie.\nElle fait pleurer les femmes, elle fait crier dans l’ombre\nEt le plus douloureux c’est quand on en guérit\n\nElle surprend l’écolière sur le banc d’une classe\nPar le charme innocent d’un professeur d’anglais.\nElle foudroie dans la rue, cet inconnu qui passe\nEt qui n’oubliera plus ce parfum qui volait.\n"
  },
  {
    "id": "la-manta-al-cor",
    "title": "La manta al cor",
    "artist": "Popular",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "catalán",
      "popular",
      "tradicional"
    ],
    "file": "canciones/la-manta-al-cor.md",
    "content": "---\ntitle: \"La manta al cor\"\nartist: \"Popular\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"catalán\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\n[D] [A7] [D]/ [D7] [G] [D] [A7] [D]\nLa manta al cor i el cabaçet\nMos anirem al Postiguet (2) arreando…\n"
  },
  {
    "id": "la-maricarmen",
    "title": "La Maricarmen",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-maricarmen.md",
    "content": "---\ntitle: \"La Maricarmen\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A]-[E]-[A] (bis)\nLA MARICARMEN [A] NO SABE [E] COSER,\nLA MARICARMEN NO SABE [A] BORDAR,\nLA MARICARMEN SI SABE [E] QUERER,\nLA MARICARMEN SI SABE [A] BESAR.\nMARICARMEN, [D] [A7] MARICARMEN,\nYA TE LO DECIA [A] YO,\nLOS MUCHACHOS DE LA [E] TUNA\nVAN A SER TU [A] PERDICION.\nMARICARMEN, [D] [A7] MARICARMEN,\nQUIEN TE HA VISTO Y QUIEN TE [A] VE,\nANTES TE QUERIA [E] MUCHO\nY AHORA NO TE PUEDO [A] VER.\n[A]-[E]-[A] (bis)\n## Verso 1\nMARICARMEN,... (PRIMERA).\nMARICARMEN,... (SEGUNDA).\n"
  },
  {
    "id": "la-media-vuelta",
    "title": "La media vuelta",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-media-vuelta.md",
    "content": "---\ntitle: \"La media vuelta\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D] TE VAS PORQUE YO QUIERO QUE TE [D7] [D6] VAYAS\nA LA [G] HORA QUE YO QUIERO [B7] TE [Em] DETENGO\n[A] YO SE QUE MI CARIÑO TE HACE [B7] [D] FALTA\nPORQUE QUIERAS O [Em] NO, [A] YO SOY TU [D] DUEÑO\n## Verso 1\nRE5                     RE6    -RE7\nYO QUIERO QUE TE VAYAS POR EL MUNDO\nY [G] QUIERO QUE [B7] CONOZCAS OTRA [Em] GENTE\nYO [A7] QUIERO QUE TE BESEN OTROS [B7] [D] LABIOS\nPARA QUE ME COMPARES [Em] , [A7] HOY COMO [D] SIEMPRE\nSI [G] ENCUENTRAS UN [B7] AMOR QUE TE [Em] COMPRENDA\nY [A7] SIENTES QUE TE QUIERE MAS QUE A [D] NADIE\n[B7] ENTONCES YO DARE LA MEDIA [Em] VUELTA\nY ME IRE CON EL [A7] SOL CUANDO CAIGA LA [D] TARDE\n[D]-RE5-[D6]-[D7]-[G]-[B7]-[Em]-[A]-[D]-[B7]-[Em]-[A]-[D]\nSI ENCUENTRAS...\nTE VAS PORQUE YO QUIERO QUE TE VAYAS (A CAPELLA)\n"
  },
  {
    "id": "la-mitad",
    "title": "La mitad",
    "artist": "Christian Nodal",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "regional mexicano",
      "balada",
      "latino"
    ],
    "file": "canciones/la-mitad.md",
    "content": "---\ntitle: \"La mitad\"\nartist: \"Christian Nodal\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"regional mexicano\", \"balada\", \"latino\"]\n---\n\n## Verso 1\n[G] [D7] [G]\n\n[G] Si por cosas del destino\nUn [B7] día, tú y yo nos despe[Em]dimos [E7]\nAy, [Am] yo no sé qué comería,\nO de qué me reiría,\nPorque el [C] mundo sin ti\nNo me lo imagi[D7]no.\n\n[G] Si por cosas de la vida,\nLlega el [B7] hombre que por fin te mere[Em]cías, [E7]\nY si él es tu alma gemela\nYo me [Am] quito, aunque me duela\nY hasta dos o [C] tres consejos le da[D7]ría.\n\nNo te preocu[B7]pes por mí,\nYo me las arregla[Em]ría [Em/D#]\nPa cam[Em/D]biarme de ca[Em/C#]beza\nPa [Am] otra que no sea la mía\nY no [C] pensar en ti, ya no pensar en [D7] ti.\n\nY aunque te [C] den el doble de ca[D7]ricias\nY el triple de los [G] besos que te [Em] di,\nY aunque te [C] den 21 [D7] rosas al día\nY mil veces [B7] digan que mueren por [Em] ti, [E7]\nAy, si te [Am] dan todo eso me quito el sombrero, [D7]\nPero [Am] nadie va a quererte la mi[D7]tad\nDe lo que yo a ti te [G] quiero. [D7]\n\nNo te preocu[B7]pes por mí,\nYo me las arregla[Em]ría [Em/D#]\nPa cam[Em/D]biarme de ca[Em/C#]beza\nPa [Am] otra que no sea la mía\nY no [C] pensar en ti, ya no pensar en [D7] ti.\n\nY aunque te [C] den el doble de ca[D7]ricias\nY el triple de los [G] besos que te [Em] di,\nY aunque te [C] den 21 [D7] rosas al día\nY mil veces [B7] digan que mueren por [Em] ti, [E7]\nAy, si te [Am] dan todo eso me quito el sombrero, [D7]\nPero [Am] nadie va a quererte la mi[D7]tad\nDe lo que yo a ti te [G] quiero, [Bm] [F#m] [Am]\nDe lo que yo a ti te [G] quiero, [Bm] [F#m] [Am]\n[D] De lo que [Cm] yo a ti te [G] quiero.\n"
  },
  {
    "id": "la-morena-de-mi-copla",
    "title": "La morena de mi copla",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-morena-de-mi-copla.md",
    "content": "---\ntitle: \"La morena de mi copla\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nLA MORE\n[E]-[F]-[E] (bis)-[Am]-[G]-[F]-[E] (bis)\nJULIO ROMERO [E] DE TORRES\nPINTO [F] A LA MUJER [E] MORENA,\nCON LOS OJOS DE MISTERIO\nY EL [F] ALMA [G] LLENA DE [C] PENA.\n[G] PUSO EN SUS MANOS DE [C] BRONC\nLA GUITARRA [E] CANTAORA,\n[F] EN SU BORDON UN [E] SUSPIRO\n[F] Y EN SU CAPA UNA [E] DOLORA.\n[Dm]-[B7]-[F]-[E]-[F]-[E]\n[A] MORENA,\nLA DE LOS ROJOS [E] CLAVELES\nLA DE LA REJA [A] FLORIDA;\nLA REINA DE LAS [E] MUJERES.\n[E] [Bm] MORENA,\nLA DEL BORDADO [A] MANTON,\n[A7] LA DE LA ALEGRE [D] GUITARRA,\n[A] LA DEL [E] CLAVEL [A] [E] [A] ESPAÑOL.\n[E]-[F]-[E] (bis)-[Am]-[G]-[F]-[E] (bis)\nNA DE MI COPLA\n))\nCOMO ESCAPADA [E] DE UN CUADRO\nY EN [F] EL SENTIR DE UNA [E] COPLA\nTODA ESPAÑA LA VENERA\nY [F] TODA ESPAÑA [G] LA [C] ADORA.\nETRENZA [G] CON SU [C] TACONEO\nLA SEGUIDILLA [E] GITANA\n[F] BAILA TU DANZA [E] MORENA\n[F] EN LA VENTA DE [E] RITAÑA.\n[E] [F] [E] [F] [B7] [Dm] MORENA...(PRIMERA)\nMORENA...(SEGUNDA)\n))\n"
  },
  {
    "id": "la-mujer-de-verde",
    "title": "La Mujer de Verde",
    "artist": "Izal",
    "key": "G",
    "capo": 0,
    "tempo": 120,
    "tags": [
      "indie",
      "rock",
      "español",
      "2010s"
    ],
    "file": "canciones/la-mujer-de-verde.md",
    "content": "---\ntitle: \"La Mujer de Verde\"\nartist: \"Izal\"\nkey: \"G\"\ncapo: 0\ntempo: 120\ntags: [\"indie\", \"rock\", \"español\", \"2010s\"]\n---\n\n## Intro\n[G] [C] [G] [C]\n\n## Verso 1\n[G] La respuesta siempre será así, no hay alternativa,\n[C] Si la hubiera no me gustaría.\n[G] Mira la ciudad por la ventana de la cafetería\n[C] Y me dice que sonría.\n[Em] Sé que ella quisiera regalar sus superpo[D]deres,\nIgualarse a los de[C]más.\n\n## Coro\nLa mujer de [G] verde se ha vuelto a poner el traje para resca[C]tarme.\n¿Qué sucederá cuando las [Em] balas no reboten\nY los [D] malos sean más fuertes\nY vo[C]lar no sea tan fácil\nY conozcan nuestros planes?\n\n## Puente\n[G] Dame una señal, yo buscaré un disfraz de carna[C]val,\nEncontraremos algo en el des[Em]ván, [D]\nPrometo no estor[C]bar.\n\n## Coro\nLa mujer de [G] verde se ha vuelto a poner el traje para resca[C]tarme.\n¿Qué sucederá cuando las [Em] balas no reboten\nY los [D] malos sean más fuertes\nY vo[C]lar no sea tan fácil\nY conozcan nuestros planes?\n\n## Outro\n[G] Dame una señal, yo buscaré un disfraz de carna[C]val,\nEncontraremos algo en el des[Em]ván, [D]\nPrometo no estor[C]bar.\n[G] Dame una señal, yo buscaré un disfraz de carna[C]val,\nEncontraremos algo en el des[Em]ván, [D]\nPrometo no estor[C]bar... [G]\n"
  },
  {
    "id": "la-muralla",
    "title": "La muralla",
    "artist": "Quilapayún",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción protesta",
      "nueva canción",
      "chileno"
    ],
    "file": "canciones/la-muralla.md",
    "content": "---\ntitle: \"La muralla\"\nartist: \"Quilapayún\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"canción protesta\", \"nueva canción\", \"chileno\"]\n---\n\n## Intro\n[Em] [Am] [B7] [Em]\n[D7] [G] [D7] [Em] [C] [B7] [Em] [D7]\n\nPara hacer esta mu[Em]ralla:\nTráiganme todas las [Am] manos (2)\nLos [B7] negros sus manos [Em] negras,\nLos [B7] blancos sus blancas [Em] manos.\n\nUna muralla que [Em] vaya:\nDesde la playa hasta el [Am] monte (2)\nDesde [B7] el monte hasta la [Em] playa,\n[B7] Allá sobre el hori[Em]zonte.\n\n[G] —¡Tun, tun! —¿Quién [C] es?\n—Una rosa y un cla[D7]vel...\n—¡Abre la mu[G]ralla!\n\n—¡Tun, tun! —¿Quién [C] es?\n—El sable del coro[D7]nel...\n—¡Cierra la mu[G]ralla!\n\n—¡Tun, tun! —¿Quién [C] es?\n—La paloma y el lau[D7]rel...\n—¡Abre la mu[G]ralla!\n\n—¡Tun, tun! —¿Quién [C] es?\n—El gusano y el ciem[D7]piés...\n—¡Cierra la mu[G]ralla!\n\nAl corazón del a[C]migo: ¡abre la mu[D7]ralla! [G]\nAl veneno y al pu[C]ñal: ¡cierra la mu[D7]ralla! [G]\nAl mirto y la yerba[C]buena: ¡abre la mu[D7]ralla! [G]\nAl diente de la ser[C]piente: ¡cierra la mu[D7]ralla! [G]\nAl ruiseñor en la [C] flor: ¡abre la mu[D7]ralla! [G]\n"
  },
  {
    "id": "la-nave-del-olvido",
    "title": "La nave del olvido",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-nave-del-olvido.md",
    "content": "---\ntitle: \"La nave del olvido\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n[Em] Espera, aún la nave del olvido no ha par[Am]tido,\nno condenes al naufragio nuestra [B7] dicha,\npor [Em] nuestro amor espera.\n\n## Verso 2\n[Em] Espera, que aún me quedan alegrías para [Am] darte,\nte prometo que seré un buen ca[B7]minante,\npor [Em] nuestro amor espera.\n\n## Coro\nEs[E7]pera un poco, un poquito [Am] más,\npara [D7] llenar mi copa con tu [G] boca;\nes[C]pera un poco, un poquito [Am] más,\nque me [B7] mata el dolor de tu par[Em]tida.\n"
  },
  {
    "id": "la-paloma",
    "title": "La paloma",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-paloma.md",
    "content": "---\ntitle: \"La paloma\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nCuando salí de la Ha[D]bana, ¡válgame Dios!\nNadie me ha visto sa[A7]lir si no fui yo.\nY una linda guachi[D]nanga, ¡sí, allá voy yo!\nQue se vino tras de [A7] mí, que sí, señor.\n\n## Coro\nSi a tu ven[D]tana llega una pa[A7]loma,\ntrátala con cariño que es mi per[D]sona.\nCuéntale tus amores, bien de mi [A7] vida,\ncorónala de flores, que es cosa [D] mía.\n\n¡Ay, chinita que [A7] sí!\n¡Ay, que dame tu a[D]mor!\n¡Ay, que vente con[A7]migo, chinita,\na donde vivo [D] yo!\n"
  },
  {
    "id": "la-playa",
    "title": "La playa",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-playa.md",
    "content": "---\ntitle: \"La playa\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nIntrodución:\nCuando la playa se inundó de luz y sol;\nY cuando el mar, con su rumor, habló de amor;\nCuando soñaba en él, azul,\nFue realidad este soñar: llegaste tú.\nSol de un verano nuestro amor será,\nQue una fatal brisa otoñal marchitará;\nFin de mi sueño de ilusión,\nY, en esta playa, naufragará mi corazón.\nY seguirán igual arena y mar,\nLa playa en soledad se quedará;\nEl eco de tu voz se extinguirá;\nLas huellas de los dos se borrarán.\nCuando en la playa nuevamente brille el sol,\nAllí estaré, y, junto al mar, recordaré;\nEvocaré la inmensidad de nuestro amor,\nque me brindó felicidad.\n## Instrumental\nEl eco de tu voz se extinguirá;\nLas huellas de los dos se borrarán.\nCuando en la playa nuevamente brille el sol,\nAllí estaré, y, junto al mar recordaré;\nEvocaré la inmensidad de nuestro amor,\nque me brindó felicidad.\n"
  },
  {
    "id": "la-puerta-de-toledo",
    "title": "La puerta de Toledo",
    "artist": "Chiquetete",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco",
      "canción",
      "español"
    ],
    "file": "canciones/la-puerta-de-toledo.md",
    "content": "---\ntitle: \"La puerta de Toledo\"\nartist: \"Chiquetete\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco\", \"canción\", \"español\"]\n---\n\n## Intro\n[E] [Am] [Em] [Am] [Am7] [Dm] [Em7] [Dm] [Em7] [Am]\n\n## Verso 1\nA la [Am] puerta de Toledo, mare, le tengo [Dm] celos.\nLe tengo [Am] celos.\nA la [Am] puerta de Toledo, mare, le tengo [Dm] celos (2)\nLe tengo [Am] celos.\nPorque se [Dm] cita con otro la mujer que [Em7] yo más [Am] quiero (2)\n\n## Estribillo\nEn el [Am] mismo sitio, a la [Dm] misma hora,\nA la [G7] misma hora estaba dur[C]miendo\nCon [E7] otra per[Am]sona\n\nMe de[Am]cía que iba misa, mare, y me en[Dm]gañaba.\nY me en[Am]gañaba.\nMe de[Am]cía que iba misa, mare, y me en[Dm]gañaba (2)\nY me en[Am]gañaba.\nSi no lle[Dm]vaba rosario ni libro ¿cómo [Em7] re[Am]zaba? (2)\n\nEn el [Am] mismo sitio, a la [Dm] misma hora,\nA la [G7] misma hora estaba re[C]zando con [E7] otra per[Am]sona\n\nLa [Am] noche de la tormenta, mare, ¡cómo llo[Dm]vía!,\n¡Cómo llo[Am]vía!,\nLa [Am] noche de la tormenta, mare, ¡cómo llo[Dm]vía!, (2)\n¡Cómo llo[Am]vía!\n¿Con que pa[Dm]raguas, mare, se tapa[Em7]rí[Am]a? (2)\n\nEn el [Am] mismo sitio, a la [Dm] misma hora,\nA la [G7] misma hora se estaba se[C]cando\nCon [E7] otra per[Am]sona\n\nEn este [Am] mundo se pagan, mare, todas las [Dm] cosas.\nTodas las [Am] cosas.\nEn este [Am] mundo se pagan, mare, todas las [Dm] cosas (2)\nTodas las [Am] cosas.\nTambién se [Dm] secan las flores, mare, que son her[Em7]mo[Am]sas (2)\n\nEn el [Am] mismo sitio, a la [Dm] misma hora, a la [G7] misma hora, [C]\ndicen que [E7] había muerto, pobre, enferma y [Am] sola.\n"
  },
  {
    "id": "la-raja-de-tu-falda",
    "title": "La Raja de Tu Falda",
    "artist": "Estopa",
    "key": "Am",
    "capo": 0,
    "tempo": 130,
    "tags": [
      "rumba",
      "rock",
      "español",
      "90s"
    ],
    "file": "canciones/la-raja-de-tu-falda.md",
    "content": "---\ntitle: \"La Raja de Tu Falda\"\nartist: \"Estopa\"\nkey: \"Am\"\ncapo: 0\ntempo: 130\ntags: [\"rumba\", \"rock\", \"español\", \"90s\"]\n---\n\n## Intro\n[Am] [E7] [Am] [E7]\n\n## Verso 1\n[Am] Era una tarde tonta y caliente de esas que te queman el [E7] sol la frente,\nY era el verano del 97 y yo me moría por [Am] verte.\n[G] Mi única i[Am]dea era came[G]larte, era lle[Am]varte a cualquier parte,\n[G] Yo ese día to[Am]caba en el bar sin nombre y al[E7]lí esperaba encon[Am]trarte.\n\n[Am] Me puse un pantaloncito estrecho, la camiseta de los con[E7]ciertos,\nVamos Josele, tira pal coche porque esta noche nos la co[Am]memos.\n[G] Y al pasar por tu [Am] calle allí estabas tú esperando en la pa[G]rada del auto[Am]bús,\nComiéndote con gracia aquel chupa-chup, ¡qué [E7] vicio, qué vicio!\n[Am] No sé qué me dio por la espalda cuando vi la raja de [G] tu falda,\nQue un Seat [Am] Panda se me cruzó y se comió el parachoques de mi [E7] Ford Es[Am]cort.\n\n## Coro\n[Am] Por la raja de tu [G] falda yo tuve un pi[F]ñazo con un Seat [E7] Panda,\n[Dm] Por la raja de tu [Am] falda yo tuve un pi[E7]ñazo con un Seat [Am] Panda.\n\n## Verso 2\n[Am] 10:40 post meridiem, llegamos tarde para no va[E7]riar,\nY el del garito está mosqueao porque aún no hay nada mon[Am]tao.\n[G] Y la gente [Am] entra que te entra y [G] yo enchufa [Am] que te enchufa,\n[G] Mi hermano [Am] prueba que te prueba y esto se [E7] escucha o no se es[Am]cucha.\n[Am] El calor de la gente, alma del ambiente, los focos deslumbrantes son [G] muy po[Am]tentes,\nEl público delante muy expectante, caliente, ca[E7]liente...\n[Am] De repente se abrió la puerta cuando yo cogía la gui[G]tarra,\nY me tem[Am]blaron las piernas al ver de nuevo la raja de [E7] tu [Am] falda.\n\n## Coro\n[Am] Por la raja de tu [G] falda yo rompí tres [F] cuerdas de esta gui[E7]tarra,\n[Dm] Por la raja de tu [Am] falda yo rompí tres [E7] cuerdas de esta gui[Am]tarra.\n\n## Outro\n[Am] Y ahora ya ha pasado el tiempo, parece que fuera ayer desde que desapa[E7]reciste del concierto,\nYo no te he vuelto a ver, ya no recuerdo tu [Am] cara ni siquiera tu mirada,\nTan [F] sólo puedo a[Dm]cordarme de la [Am] raja de [E7] tu [Am] falda.\n[Am] Por la raja de tu [G] falda yo me he obse[F]sionao y voy de barra en [E7] barra... [Am]\n"
  },
  {
    "id": "la-riva-bianca-la-riva-nera",
    "title": "La riva bianca, la riva nera",
    "artist": "Iva Zanicchi",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "clásico",
      "70s"
    ],
    "file": "canciones/la-riva-bianca-la-riva-nera.md",
    "content": "---\ntitle: \"La riva bianca, la riva nera\"\nartist: \"Iva Zanicchi\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[Am] [G] [Am] (2)/ [C] [Dm] [G7] [E]\nSignor capitano, si fermi qui,\nSono tanto stanco, mi fermo sì\nAttento sparano, si butti giù,\nSto attento ma riparati anche tu\n\n[Am] [G] [Am] [A7] [Dm] [G7] [C] [E] [Am] (2)\nDimmi un po’ soldato di dove sei\nSono di un paese vicino a lei\nPerò sul fiume passa la frontiera\nLa riva bianca, la riva nera\nE sopra il ponte vedo una bandiera\nMa non è quella che c’è dentro il mio cuor\n\n[Am] [G] [Am] (2)/ [C] [Dm] [G7] [E]\nTu soldato, allora non sei dei miei\nHo un’altra divisa lo sa anche lei,\nNo,non lo so perchè non vedo più\nMi han colpito e forse sei stato tu\n\n[Am] [G] [Am] [A7] [Dm] [G7] [C] [E] [Am] (2)\nSignor capitano che ci vuoi far?\nQuesta qui è la guerra, non può cambiar\nSulla collina canta la mitraglia\nE l’erba verde diventa paglia\nE lungo il fiume continua la battaglia\nMa per noi due è già finita ormai\n\nSignor capitano io devo andar\nVengo anch’io con te, non mi puoi lasciar\nNo, non ti lascerò, io lo so già\nStarò vicino a te per l’eternità\n\n[Dm] [G7] [C] [E] [Am] (2)\nTutto e finito, là c’è la frontiera,\nLa riva bianca, la riva nera\nMentre una donna piange nella sera\nE chiama un nome e mai risponderà\n\n[Am] [G] [Am] (2)/\nSignor capitano, si fermi qui,\nSono tanto stanco, mi fermo si\n"
  },
  {
    "id": "la-ronda-del-firuli",
    "title": "La ronda del firulí",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-ronda-del-firuli.md",
    "content": "---\ntitle: \"La ronda del firulí\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nYa la ronda viene aquí, firulirulí\ny a cantarte amores va, firulirulá.\nSal a tu ventana, que mi canto es para ti.\nSal napolitana, firulí, firulí, firulirulá...\nHermosa napolitana, valle florido\nrayo de luna clara\nno sé yo cómo en el fuego de tu pupila\nno se ha fundido\nla nieve de tu cara\nNiña de mis amores\nque esperas gozar un día\nla dicha que da el amor...\nAmor que siembra de flores tu fantasía\nespinas da el dolor\nNiña de mis amores,\nya sabes lo que...\nes amar.\nYa la ronda viene aquí, firulirulí\ny a cantarte amores va, firulirulá.\nSal a tu ventana, que mi canto es para ti.\nSal napolitana, firulí, firulí, firulirulá...\n"
  },
  {
    "id": "la-saeta",
    "title": "La saeta",
    "artist": "Joan Manuel Serrat",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "saeta",
      "canción de autor",
      "clásico"
    ],
    "file": "canciones/la-saeta.md",
    "content": "---\ntitle: \"La saeta\"\nartist: \"Joan Manuel Serrat\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"saeta\", \"canción de autor\", \"clásico\"]\n---\n\n## Intro\n[G] [Em] [C] [D]\n\nGolpe a golpe, verso a verso\n\n[G] Murió el po[Em]eta lejos del ho[C]gar [D] [G]\nLe cubre el [Em] polvo de un país ve[C]cino [D] [G]\nAl ale[C]jarse le [D] vieron llo[G]rar\n(Caminante, no hay camino)\n(Se hace camino al andar)\n\n[G] [Em] [C] [D]\nGolpe a golpe (verso a verso)\n\n[G] Cuando el jil[Em]guero no puede can[C]tar [D] [G]\nCuando el po[Em]eta es un pere[C]grino [D] [G]\nCuando de [C] nada nos [D] sirve re[G]zar\n(Caminante no hay camino)\n(Se hace camino al andar)\n\n[G] [Em] [C] [D] [G]\nGolpe a golpe, verso a verso (3)\n\nDijo una voz popular: ¿Quién me presta una\nescalera para subir al madero,\nPara quitarle los clavos a Jesús el Nazareno?\n\n¡[A7] Oh, la sa[Dm]eta, el cantar al [Am] Cristo [Bb] de los gi[C]tanos [F]\nSiempre con [A7] sangre en las manos,\nSiempre por desencla[Dm]var!\nCantar del [A7] pueblo anda[Dm]luz\nQue to[Am]das [Bb] las prima[C]veras [F]\nAnda pi[A7]diendo escaleras para subir a la [Dm] cruz.\n\n¡Can[A7]tar de la tierra [Dm] mía que echa [Am] flores [Bb]\nAl Je[Gm]sús de la agonía\nY es la fe de mis ma[A7]yores!\n\n¡[A7] Oh, no eres [Dm] tú mi cantar!\n¡No [Am] puedo can[Bb]tar, ni [C] quiero [F]\nA este Je[A7]sús del madero,\nSino al que anduvo en la [Dm] mar!\n"
  },
  {
    "id": "la-sirenita",
    "title": "La sirenita",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-sirenita.md",
    "content": "---\ntitle: \"La sirenita\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am]-[E7]-[Am]\nCUANDO MI [Am] BARCO NAVEGA\nPOR LAS LLANURAS DEL [E7] MAR,\n## Verso 1\nPONGO ATENCION POR SI ESCUCHO\nA UNA SIRENA [Am] CANTAR.\nDICEN QUE [Am] MURIO DE AMORES\nQUIEN SU CANCION [E7] ESCUCHO;\nYO DOY GUSTOSO LA VIDA\nSIEMPRE QUE SEA DE [Am] AMOR.\nMIRA COMO CORRE, [Am] VUELA,\nCORTA LAS OLAS DEL [E7] MAR,\nQUIEN PUDIERA\nA UNA SIRENA ENCONTRAR [Am] (BIS).\n[Am]-[E7]-[Am]\nMIRA COMO CORRE,... [Am] (BIS).\n"
  },
  {
    "id": "la-sitiera",
    "title": "La sitiera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-sitiera.md",
    "content": "---\ntitle: \"La sitiera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[Dm],[G7],[C],[F],[A#],[Gm],[A7]   [Gm],[A7],[Dm],[C],[A#],[A7]\nRem,Solm,La7ª\n[Dm]     [G7]  [C]                       [F]  [A#]                   [Gm]\n[A7] Sitiera mía, dime qué has hecho de nuestro dulce hogar,\n[Gm]                       La7ªRem                       [C]    [A#]                 [A7]\n[Dm] CUNA QUE UN DÍA FUE LA ALEGRÍA de todo aquel sitial.\n[A#] [F] [Dm] SolmLa7ª\nLágrimas vierte     la sitiería         que tiende a desolar,\n(Lá-gri-mas vier-te de-so-lar,)\nY [Gm] ES POR NO VERTE [A7] REINA, [Dm] QUE UN [C] DÍA\nfuiste [A#] de aquel [Dm] [A7] lugar.\nYa el [Dm] jilguero se alejó, de aquel frondoso [Gm] [D7] algaaarrobo,\ny hasta la mata de jobo nos da muestra de [A7] [A#] dolor,\nPUES [Gm] LA SITIERA [A7] HA [Dm] MARCHADO\nY YO ENAMORADO lloro [A7] por su [D7] [Dm] amoooor,\nSolmLa7ª            Rem\ny es para la sitiería\n[A7] [A#] [C] Rem,Solm,La7ª\ncual si fuera un día al que le falta el sol\n(Instrumental como introducción)\nYa el jilguero se alejó, de aquel frondoso algarrobo…\nVen sitiera [D] por [A7] [G] favor,\nven de nuevo a [D] mi [A7] [G] reeetiro,\ny gozaremos [D] de [A7] [G] amor\nal son del [D] timple y [G] eeel [A7] güiro.\nVEN [D] SITIERA POR [A7] [G] FAVOR,\nVEN DE [D] NUEVO A [G] MI [A7] RETIRO,\n[D]               [G]                       [A7]   [F#7] [Bm]\nY GOZAREMOS DE AMOR\nAL SON DEL TIMPLE Y [E7] DEL [A7] GÜIRO.\n"
  },
  {
    "id": "la-tuna-pasa",
    "title": "La tuna pasa",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/la-tuna-pasa.md",
    "content": "---\ntitle: \"La tuna pasa\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[F#]-[F#]-[G]-[G]-[F#] [A]-[A]-[A#]-[A#]-[A]\n[A7]-[A6]-[A]-[A7]-[A]-[A]-[A]\n[D]-[A] (bis)-[Em]-[B7]-[Em]-[D]-[A]-[D]-[E]-[A]\n[D]-[A]-[D]-[D7]-[G]-[Em]-[B7]-[Em]-[D]-[A] (bis)-[D]\n[D] SALID [A] NIÑAS AL [D] BALCON,\nLOS ESTUDIANTES YA ESTAMOS [A] AQUI.\n[Em] SALID NIÑAS AL [A] BALCON,\nHEMOS LLEGADO DEL VIEJO [D] MADRID.\n[A] [D] DEJAMOS LA [D] FACULTAD\nCON LA ALEGRIA JUVENIL [D7] QUE [G] AÑORA\n[A] ESTUDIAR UN CUARTO [D] DE [Bm] HORA\n[Em] Y [A] GOZARLA CUANTO [D] [A] [D] MAS.\n## Verso 1\n(DA CAPO).\n"
  },
  {
    "id": "la-vereda-de-la-puerta-de-atras",
    "title": "La Vereda de la Puerta de Atrás",
    "artist": "Extremoduro",
    "key": "Am",
    "capo": 1,
    "tempo": 110,
    "tags": [
      "rock",
      "español",
      "poesía",
      "2000s"
    ],
    "file": "canciones/la-vereda-de-la-puerta-de-atras.md",
    "content": "---\ntitle: \"La Vereda de la Puerta de Atrás\"\nartist: \"Extremoduro\"\nkey: \"Am\"\ncapo: 1\ntempo: 110\ntags: [\"rock\", \"español\", \"poesía\", \"2000s\"]\n---\n\n// Cejilla en traste 1 para tono original de disco\n## Intro\n[Am] [G] [F] [G] (x4)\n\n## Verso 1\n[Am] Si no fuera porque hice colo[G]cado [F]\nEl ca[G]mino de tu es[Am]pera\nMe ha[G]bría desco[F]nectado, [G]\n[Am] Condenado a mirarte desde [G] fuera [F]\nY de[G]jar que te to[Am]cara el [G] sol. [F] [G]\n\n[Am] Y si fuera mi vida una esca[G]lera [F]\nMe la he pa[G]sado en[Am]tera\nBus[G]cando el si[F]guiente esca[G]lón,\n[Am] Convencido que estás en el te[G]jado [F]\nEspe[G]rando a ver si [Am] llego [G] yo. [F] [G]\n\n## Coro\n[C] Y dejar de lado la ve[Am]reda de la puerta de a[Em]trás\nPor donde te vi pa[F]sar.\n[C] Como una regadera que la [Am] hierba hace que vuelva a bro[Em]tar\nY ahora todo es [F] campo ya.\n\n## Verso 2\n[Am] Sus soldados son flores de ma[G]dera [F]\nY mi ejér[G]cito no tiene ban[Am]dera,\nEs [G] sólo un cora[F]zón, [G]\n[Am] Condenado a vivir entre ma[G]lezas [F]\nSem[G]brando flores [Am] de algo[G]dón. [F] [G]\n\n[Am] Si me espera la muerte traicio[G]nera [F]\nY antes [G] de repartirme del [Am] todo\nMe [G] veo en un ca[F]jón, [G]\n[Am] Que me entierren con la picha por [G] fuera [F]\nPa' [G] que se la coma un ra[Am]tón. [G] [F] [G]\n\n## Coro\n[C] Y muere a todas horas gente [Am] dentro de mi televi[Em]sor,\nQuiero oír alguna can[F]ción\n[C] Que no hable de sandeces y que [Am] diga que no sobra el a[Em]mor\nY que empiece en sí, [F] no en no.\n\n[C] Y dejar de lado la ve[Am]reda de la puerta de a[Em]trás\nPor donde te vi mar[F]char.\n[C] Como una regadera que la [Am] hierba hace que vuelva a bro[Em]tar\nY ahora todo es [F] campo ya.\n"
  },
  {
    "id": "la-vie-en-rose",
    "title": "La vie en rose",
    "artist": "Édith Piaf",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico"
    ],
    "file": "canciones/la-vie-en-rose.md",
    "content": "---\ntitle: \"La vie en rose\"\nartist: \"Édith Piaf\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\"]\n---\n\n## Verso 1\n[G]                         [E]         [Am]                                       [D7]\nDes yeux qui font baisser les miens, un rire qui se perd sur sa bouche\n[Bm]                               [E]               [Am]                              [D7]\nVoilà le portrait sans retouches, de l'homme auquel j'appartiens\n\n[G]                      [Bm]                                  [Em]                               [Am]-[D7]\nQuand il me prend dans ses bras, il me parle tout bas, je vois la vie en rose,\n[Am]                [D]                                        [Am]        [D]                [G]-[D]\nIl me dit des mots d'amour, des mots de tous les jours et ça m’fait quelque chose\n[G]                            [Bm]                                 [Em]        [G]                        [C]\nIl est entré dans mon cœur, une part de bonheur dont je connais la cause\n[Am]/[Cm]                                                   [G] [Am]                     [C]            [Am]-[D]\nC'est lui pour moi, moi pour lui dans la vie, il me l'a dit, l'a juré pour la vie\n[G]                               [Bm]    [Am]                          [D]                [Am]   [D] [G]\nEt dès que je l'aperçois, alors, je sens en moi, mon cœur qui bat\n\n[G]                         [E]         [Am]                                       [D7]\nDes nuits d'amour à plus finir, un grand bonheur qui prend sa place\n[Bm]                                        [E]             [Am]                             [D7]\nDes ennuis, des chagrins s'effacent, heureux, heureux à en mourir\n\n[G]                          [Bm]                                 [Em]                               [Am]-[D7]\nQuand il me prend dans ses bras, il me parle tout bas, je vois la vie en rose,\n[Am]                     [D]                                              [Am]        [D]                              [Am] [G]\nIl me dit des mots d'amour, des mots de tous les jours et ça m’fait quelque chose\n[G]                            [Bm]                                 [Em]        [G]                               [C]\nIl est entré dans mon cœur, une part de bonheur dont je connais la cause\n[Am]                                                           [G] [Am]      [C]        [Am]           [D]\nC'est lui pour moi, moi pour lui dans la vie, il me l'a dit, l'a juré pour la vie\n[G]                              [Bm]                                       [Am]             [D]           [G]\nEt dès que je l'aperçois, alors, je sens en moi, mon cœur qui bat\n"
  },
  {
    "id": "lady-madrid",
    "title": "Lady Madrid",
    "artist": "Pereza",
    "key": "C",
    "capo": 0,
    "tempo": 116,
    "tags": [
      "rock",
      "pop",
      "español",
      "2000s"
    ],
    "file": "canciones/lady-madrid.md",
    "content": "---\ntitle: \"Lady Madrid\"\nartist: \"Pereza\"\nkey: \"C\"\ncapo: 0\ntempo: 116\ntags: [\"rock\", \"pop\", \"español\", \"2000s\"]\n---\n\n## Intro\n[C] [F] [C] [G]\n[C] [G] [F] [C]\n\n## Verso 1\n[C] Más bonita que nin[G]guna, ponía a la [F] peña de [C] pie,\nCon más [G] noches que la [Am] luna, estaba [F] todo [G] bien.\n[C] Probaste fortuna en [G] 1996, [F] [C]\nDe Málaga [G] hasta La Co[Am]ruña, durmiendo en la es[F]tación de [G] tren.\n\n## Coro\n[C] La estrella de los te[G]jados, lo más [Am] rock&roll de por a[F]quí,\n[C] Los gatos andábamos col[G]gados, [F] Lady Ma[C]drid... [G7]\n\n## Verso 2\n[C] Más viciosa que nin[G]guna, pero tan di[F]fícil de co[C]ger,\nTuvo un [G] piso en las al[Am]turas, \"handle with [F] care\", [G]\n[C] Probaste fortuna con [G] héroes de barrio y con[F]migo tam[C]bién,\nAlgunos to[G]davía [Am] dudan si vas a vol[F]ver... [G]\n\n## Coro\n[C] La estrella de los te[G]jados, lo más [Am] rock&roll de por a[F]quí,\n[C] Los gatos andábamos col[G]gados, [F] Lady Ma[C]drid... [G7]\n\n## Puente\n[C] Pitillos ajus[G]tados, era The [Am] Burning, Ronaldos y Lou [F] Reed,\n[C] Y nunca hablaron los dia[G]rios de [F] Lady Ma[G]drid.\n\n## Coro Final\n[C] La estrella de los te[G]jados, lo más [Am] rock&roll de por a[F]quí,\n[C] Los gatos andábamos col[G]gados, [F] Lady Ma[C]drid...\n[C] Pitillos ajus[G]tados, era The [Am] Burning, Ronaldos y Lou [F] Reed,\n[C] Y nunca hablaron los dia[G]rios de [F] Lady Ma[C]drid. [F] [C]\n"
  },
  {
    "id": "lagrimas-negras",
    "title": "Lágrimas negras",
    "artist": "Trío Matamoros",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "son cubano",
      "clásico"
    ],
    "file": "canciones/lagrimas-negras.md",
    "content": "---\ntitle: \"Lágrimas negras\"\nartist: \"Trío Matamoros\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"son cubano\", \"clásico\"]\n---\n\n## Verso 1\n[Am] [Dm] [Am] [E7] [Am]\n\n[Am] Aunque tú, me has de[A7]jado en el aban[Dm]dono,\n[G7] Aunque ya has muerto todas mis ilu[C]siones, [E7]\nEn [Am] vez de malde[A7]cirte con justo en[Dm]cono\nEn mis [Am] sueños te colmo, en mis [Dm] sueños te [E7] colmo de bendi[Am]ciones.\n\n[Am] Sufro la inmensa [A7] pena de tu extra[Dm]vío,\n[G7] Siento el dolor profundo de tu par[C]tida,\nY [B7] lloro sin que tu [E] sepas que el llanto [Am] mío,\nTiene lágrimas [F] negras, [E] tiene lágrimas negras como mi [Am] vida. (BIS)\n\n[Am] Tú me quieres de[E7]jar, yo no quiero su[Am]frir\nCon[Dm]tigo me voy mi [Am] santa, aunque me [E7] cueste mo[Am]rir (3)\n"
  },
  {
    "id": "lamento-boliviano",
    "title": "Lamento Boliviano",
    "artist": "Los Enanitos Verdes",
    "key": "Em",
    "capo": 0,
    "tempo": 120,
    "tags": [
      "rock",
      "latino",
      "acústico",
      "90s"
    ],
    "file": "canciones/lamento-boliviano.md",
    "content": "---\ntitle: \"Lamento Boliviano\"\nartist: \"Los Enanitos Verdes\"\nkey: \"Em\"\ncapo: 0\ntempo: 120\ntags: [\"rock\", \"latino\", \"acústico\", \"90s\"]\n---\n\n## Intro\n[Em] [Bm] [Am] [Em] [B7] (x2)\n\n## Verso 1\n[Em] Me quieren agitar, me incitan a gri[Bm]tar,\nSoy como una roca, palabras no me [Am] tocan,\nAdentro hay un volcán que pronto va a esta[Em]llar, [B7]\nYo quiero estar tran[Em]quilo.\n\n## Verso 2\n[Em] Es mi situación una desola[Bm]ción,\nSoy como un lamento, lamento boli[Am]viano\nQue un día empezó y no va a termi[Em]nar,\nYa nadie me hace [B7] daño.\n\n## Coro\n[Em] Y yo estoy aquí, borracho y [Bm] loco,\nY mi corazón idi[Am]ota siempre brillará,\n[Em] Siempre brilla[B7]rá.\n[Em] Y yo te amaré, te amaré por [Bm] siempre,\nNena, no te peines en la [Am] cama\nQue los viajantes se van a atra[Em]sar. [B7]\n\n## Solo\n[Em] [Bm] [Am] [Em] [B7]\n\n## Coro Final\n[Em] Y yo estoy aquí, borracho y [Bm] loco,\nY mi corazón idi[Am]ota siempre brillará,\n[Em] Siempre brilla[B7]rá.\n[Em] Y yo te amaré, te amaré por [Bm] siempre,\nNena, no te peines en la [Am] cama\nQue los viajantes se van a atra[Em]sar... [Em]\n"
  },
  {
    "id": "las-cintas-de-mi-capa",
    "title": "Las cintas de mi capa",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/las-cintas-de-mi-capa.md",
    "content": "---\ntitle: \"Las cintas de mi capa\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nLAS CINT\n[Dm]-[Am]-[E7]-[Am]-[A7] (bis)\n[Am]\nCUAL AMANTES [E7] VAN LAS OLAS A BES\nLAS ARENAS DE [Am] LA PLAYA CON FERVOR\nASI [A7] VAN LOS BESOS MIOS A [D] BUSCAR\n[G7]\nDE LA PLAYA DE [C] TUS LABIOS EL CALOR\n[Am]\nSI DEL FONDO DE [E7] LA MINA ES EL MET\nAm\nY DEL FONDO DE LOS MARES EL CORA\nDE LO MAS [Dm] HONDO DEL ALMA [Am] ME BROTO\n[E7]                                                 [A]\nEL CARIÑO [E7] MIO [Am] QUE TE TENGO YO.\n[Dm]-[F]-[E]-[F]-[E]\nENREDANDOSE [A] EN EL VIENTO\nVAN LAS CINTAS DE MI [E] CAPA,\nY CANTANDO A CORO DICEN\n\"QUIEREME NIÑA DEL [A] ALMA\".\nSON LAS CINTAS DE MI CAPA\nDE MI [A7] CAPA [D] ESTUDIANTIL;\nY UN [D] REPIQUE DE [A] CAMPANAS\nAS DE MI CAPA\nARY UN REPIQUE DE [E] CAMPANAS\nCUANDO YO TE RONDO A [A] [E] [A] TI.\n,\nm\n[A7] [Am] [E7] [Am] [Dm] .\n[Am]\nALNO PREGUNTES [E7] CUANDO YO TE CONOCI\nL\nL,NI AVERIGUES [Am] LAS RAZONES DEL\nQUERER;\n[A7] m-REm\nSOLO SE QUE MIS AMORES PUSE EN TI,\n[G7]\nEL PORQUE NO LO [C] SABRIA RESPONDER.\n[Am]\nPARA MI NO CUENTA [E7] EL TIEMPO NI RAZON\nDEL PORQUE [Am] TE QUIERO TANTO,\nCORAZON;\nCON TU AMOR [Dm] A TODAS HORAS [Am] VIVIRE,\n[Am] SIN TU [E7] AMOR, CARIÑO MIO, [Am] MORIRE.\n[Dm]-[F]-[E]-[F]-[E]\n[A] ENREDANDOSE...\nSON LAS CINTAS...\n"
  },
  {
    "id": "las-dos-puntas",
    "title": "Las dos puntas",
    "artist": "Osvaldo Rocha",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "cueca",
      "folklore",
      "cuyo"
    ],
    "file": "canciones/las-dos-puntas.md",
    "content": "---\ntitle: \"Las dos puntas\"\nartist: \"Osvaldo Rocha\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"cueca\", \"folklore\", \"cuyo\"]\n---\n\n## Verso 1\n[G7] [C]\n\nCuando pa [C] Chile me voy, [G7] [C]\nSoy hermana de la es[G7]puma,\nDe las garzas, de las [C] rosas,\nSoy her[A7]mana de la es[Dm]puma,\nDe las [G7] garzas, de las rosas\nY del [C] sol, y del sol.\n\nMe arru[C]lló la viva diana [G7] [C]\nDe la brisa en el pal[G7]mar\nY por eso tengo el [C] alma,\nComo el [A7] alma primo[Dm]rosa\nY por [G7] eso tengo el alma,\nComo el alma primorosa\nDel cris[C]tal, del cristal.\n\nCruzando la cordi[C]llera (bis)\nLate el corazón con[G7]tento,\nPues me espera una chi[C]lena (bis)\nY cuando vuelvo de Chile,\nEntre cerros y que[G7]bradas (bis)\nLate el corazón con[C]tento,\nPues me espera una cu[G7]yana [C]\n\n[D7] Viva la chicha y el [G] vino,\n[D7] Viva la cueca y la [G] zamba\n[F] Dos puntas tiene el ca[C]mino,\nY en las [G7] dos alguien me a[C]guarda\n[F] Dos puntas tiene el ca[C]mino,\nY en las [G7] dos alguien me a[C]guarda\n\nYo bailo la cueca en [C] Chile,\nY en Cuyo bailo la [G7] zamba (bis)\nEn [C] Chile con la chilena,\nCon la [G7] otra en Calin[C]gasta (bis)\n\nVida [C] triste, vida alegre,\nEsa es la vida de a[G7]rriero (bis)\nPeni[C]tas en el camino,\nRisas al [G7] fin del sen[C]dero (bis)\n\n[D7] Viva la chicha y el [G] vino,\n[D7] Viva la cueca y la [G] zamba\n[F] Dos puntas tiene el ca[C]mino,\nY en las [G7] dos alguien me a[C]guarda\n[F] Dos puntas tiene el ca[C]mino,\nY en las [G7] dos alguien me a[C]guarda.\n"
  },
  {
    "id": "las-palmeras",
    "title": "Las palmeras",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/las-palmeras.md",
    "content": "---\ntitle: \"Las palmeras\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nInstrum:  [Em]-[C]-[B7] (bis)\n## Verso 1\nMimDo  Si7ª\nHOOOOOOOOOY,  MI CORAZON ESTÁ EMPEZANDO A PADECER\nDESDE QUE YO TE CONOCÍ [Em] MI DULCE BIEN\n[Em] SÉÉÉÉÉÉEEEEEEEEE , QUE PARA MÍ ES [C] MUY DIFICIL [B7] OLVIDAR\nTODO EL ENCANTO DE TU VOZ Y TU [Em] MIRAR\nVEEEEEEEEN [D7] , MI AMOR QUE QUIERO SER [G] TU ADORACIÓN\nYYY [B7] FORMAR NUESTRO NIDITO DE [Em] PASIÓN\n[D7] VEEEEEEEEN , QUE LAS PALMERAS SABEN DE MI [G] AMOR\n[B7] VEEEEEEEEN , FORMAR NUESTRO NIDITO DE [Em] PASIÓN\nDAME TUS [B7] BESOS , CON [Em] FRENESÍ\nCARIÑO [B7] MÍO , DIME QUE [Em] SÍ\nCON LAS [B7] PALMERAS , QUIERO [Em] VIVIR\nCON LAS [B7] PALMERAS , HE DE [Em] MORIR\n## Instrumental\nVEEEEEEEEN [D7] , MI AMOR QUE QUIERO SER [G] TU ADORACIÓN...\n## Instrumental\n(capella)\nDAME TUS BESOS .........\nCON LAS PALMERAS , QUIERO MORIIIIR.\n"
  },
  {
    "id": "las-plazas-de-mi-sevilla",
    "title": "Las plazas de mi Sevilla",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/las-plazas-de-mi-sevilla.md",
    "content": "---\ntitle: \"Las plazas de mi Sevilla\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nLa Sevilla del pasado de Rincon y de Cortado es la que te va a rondar la del viejo\nMonipodio la Sevilla del Tenorio la del pícaro Guzmán la de Figaro, Rivera, Carabonzo,\nregaera, taburete y Barrabas, la del Chuti y Malaespina, la de Candido y Justina, la del\ncapitán Centella, la que mira a las estrellas cuando se pone a cantar.\n[Am] SEVILLA MIA QUE ME GUSTAN TUS PLAZAS DE [E] TOROS\n[Dm] LAS [E] JUDERIAS LAS [Dm] ESQUINAS CON [E] RECUERDOS [Am] MOROS\nLA PLAZA NUEVA Y LA [A7] PLAZA DEL DUQUE TAN [Dm] FRIA\n[G7] PLAZAS QUE TIENEN LA HUELLA [C] DE UN [E] PASADO\nQUE NUNCA SE [Am] OLVIDA\n[Am] SE DUERME EL SOL EN LA PLACITA DEL [E] ALTOZANO\nY [Dm] EL CORAZON [E] SE [Dm] CONVIERTE EN DUENDE [Am] [E] SEVILLANO\nLA ENCARNACION, SAN [A7] FRANCISCO Y LA DE DOÑA [Dm] ELVIRA\n[G7] PLAZAS QUE TIENEN LA [C] HUELLA DE UN PASADO [E] QUE NUNCA SE [Am] OLVIDA.\nME GUSTA SEVILLA [E] DE [Am] MADRUGADA\nPLAZA DE LAS PALOMAS [E] PLAZA DE [Am] ESPAÑA\nTRIUNFO Y SANTA [A7] CRUZ DE SANTA [Dm] MARTA\nLA PLAZA DE [G7] PILATOS LA [C] INMACULADA\nSON PLAZAS [E] DE MI [Am] SEVILLA SON PLAZAS DE [E] MI [Am] [E] [Am] SEVILLA.\n[Am]-[E]-[Dm]-[E]-[Dm]-[E]-[Am]-[A7]-[Dm]-[G7]-[C]-[E]-[Am]\nSE DUERME EL SOL ...\nME GUSTA SEVILLA...\nLA PLAZA DEL [E] MUSEO LA DE SANTA [Am] ANA\nLA PUERTA DE [E] JEREZ LA DEL [Am] ALCAZAR\nPLAZA DE SAN LORENZO [A7] Y LA [Dm] CAMPANA\nEL PATIO DE [G7] BANDERAS PLAZA DE [C] ARMAS\nSON PLAZAS [E] DE MI [Am] SEVILLA, SON PLAZAS DE MI [E] SEVILLA [Am] [E] [Am] OLE!\n"
  },
  {
    "id": "laura-non-c-e",
    "title": "Laura non c'è",
    "artist": "Nek",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop rock",
      "90s"
    ],
    "file": "canciones/laura-non-c-e.md",
    "content": "---\ntitle: \"Laura non c'è\"\nartist: \"Nek\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop rock\", \"90s\"]\n---\n\n## Verso 1\n[Am]              [F7]+               [G]          [Em7]\nLaura non c'è, è andata via, Laura non è più cosa mia.\n[Am]                        [F7]+            [G]              [Em7]\nE te che sei qua, e mi chiedi perché, l'amo se niente più mi dà\n[F7]+             [G]                 [Am]              [Em7]     [F7]+               [G]\nMi manca, da spezzare il fiato, fa male e non lo sa,  che non mi è mai passata.\n[Am]              [F7]+        [G]              [Em7]\nLaura non c'è, capisco che, è stupido cercarla in te\n[Am]                              [F7]+              [G]              [Em7]\nIo sto da schifo, credi, e non lo vorrei, stare con te e pensare a lei\n[F7]+          [G]                [Am]              [Em7] [F7]+                [G]\nStasera voglio stare acceso andiamocene di là, a forza di pensare ho fuso\n\n[Am]          [C]                          [D9]              [F7]+\nSe vuoi, ci amiamo adesso, se vuoi, però non è lo stesso, tra di noi\n[Am]                  [C]                                        [D9]           [F7]+ [Am]-[C] [D] [F]\nDa solo non mi basto, stai con me, solo è strano che al suo posto, ci sei te, ci sei te oh\n[Am]                 [F7]+                  [G]                 [Em7]\nLaura dov'è? Mi manca sai, magari c'è un altro accanto a lei\n[Am]               [F7]+               [G]                 [Em7]\nE giuro non ci ho, pensato mai, che succedesse proprio a noi\n[F7]+                  [G]                                  [Am]                           [Em7]\nLei si muove dentro a un altro abbraccio, su di un corpo che non è più il mio\n[F7]+         [G]\nE io così non ce la faccio\n[Am]          [C]                          [D9]              [F7]+\nSe vuoi, ci amiamo adesso, se vuoi, però non è lo stesso, tra di noi\n[Am]                  [C]                                         [D9]            [F7]+    [Am]\nDa solo non mi basto, stai con me, solo è strano che al suo posto, ci sei te, ci sei te\n[Dm] [G] [C]       [F] [Dm]    [G]           [Am]    [Dm]   [E]     [Am]\nForse è difficile così, ma non so che cosa fare,  credo che sia logico,\n[F]                                          [E]               [C#m] [A] [B] [G#m] (2)\nper quanto, io provi a scappare, lei c'è,\n[A9]                        [B]\nnon vorrei che tu fossi un'emergenza\n[C#m7]             [G#m]        [A]                       [B]\nMa tra bene ed amore c'è, solo Laura e la mia coscienza         FA7+ 003210  RE9 000320\n[C#m]        [E]                         [F#]          [Amaj7]\nSe vuoi, ci amiamo adesso, oh no, però non è lo stesso, ora so\nC'è ancora il suo riflesso tra me e te, mi dispiace ma non posso, Laura c'è,\nSe vuoi, ci amiamo adesso, oh no, mi casca il mondo addosso, ora so\nC'è ancora il suo riflesso tra me e te, mi dispiace ma non posso, Laura c'è, Laura c'è     )\n"
  },
  {
    "id": "le-cafe-des-trois-colombes",
    "title": "Le café des trois colombes",
    "artist": "Joe Dassin",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico",
      "70s"
    ],
    "file": "canciones/le-cafe-des-trois-colombes.md",
    "content": "---\ntitle: \"Le café des trois colombes\"\nartist: \"Joe Dassin\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[Am] Nancy en hiver, une neige mouillée\nUne fille entre dans un ca[E]fé\nMoi, je bois mon verre, elle s'installe à côté\nJe ne sais pas com[E7]ment l'abor[Am]der\nLa pluie, le beau temps, ça n'a rien de génial\nMais c'est [Am7] bien pour forcer son é[Dm]toile.\nPuis vient le mo[Am]ment où l'on parle de soi\nEt la [E7] neige a fondu sous nos [A] pas.\n\n## Coro\nOn s'est con[A]nus au café des trois colombes\nAu rendez-vous des amours sans a[E]bri\nOn était [D] bien, on se sentait seuls au [A] monde\nOn n'avait [E] rien, mais on a[E7]vait toute la [Am] vie\n"
  },
  {
    "id": "le-diner",
    "title": "Le dîner",
    "artist": "Bénabar",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "pop",
      "2000s"
    ],
    "file": "canciones/le-diner.md",
    "content": "---\ntitle: \"Le dîner\"\nartist: \"Bénabar\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"pop\", \"2000s\"]\n---\n\n## Verso 1\n[Am]                                         [F]\nJ'veux pas y aller, à ce dîner, j'ai pas l'moral, j'suis fatigué\n[E]                [Am]\nIls nous en voudront pas, allez on n'y va pas.\n[F]\nEn plus, faut qu'j'fasse un régime, ma chemise me boudine,\n[E]                             [Am]\nJ'ai l'air d'une chipolata, je peux pas sortir comme ça.\n[A]          [Dm]        [B7]         [Em]\nÇa n'a rien à voir, j'les aime bien, tes amis,\n[Dm]           [C]               [G]\nMais je veux pas les voir, parce que j'ai pas envie.\n\n[C]                          [Em]\nOn s'en fout, on n'y va pas, on a qu'à s'cacher sous les draps\n[Am]                 [G]\nOn commandera des pizzas toi, la télé et moi.\n[C]                               [Em]\nOn appelle, on s'excuse, on improvise, on trouve quelqu'chose\n[F]        [E]             [Am]\nOn n'a qu'à dire à tes amis qu’on les aime pas et puis tant pis.\n\n[Am]                                                      [F]\nJ'suis pas d'humeur, tout me déprime et il se trouve que par hasard\n[E]           [Am]\nY a un super bon film, à la télé ce soir.\n[F]\nUn chef-d'oeuvre du septième art que je voudrais revoir,\n[E]                      [Am]\nUn drame très engagé, sur la police de Saint-Tropez\n[A]             [Dm]                [B7]            [Em]\nC'est une satire sociale, dont le personnage central,\n[Dm]        [C]                   [G]\nEst joué par De Funès, en plus y a des extraterrestres\n\n[C]                                                       [Em]\nOn s'en fout, on n'y va pas, on a qu'à s'cacher sous les draps…\n[C]               [Em]                [Am]                 [G]\nOn s'en fout, on n'y va pas, on n'a qu'à se cacher sous les draps\n[C]        [Em]                [F]        [E]    [Am]\nOn commandera des pizzas toi, la télé et moi\n"
  },
  {
    "id": "le-vent-nous-portera",
    "title": "Le vent nous portera",
    "artist": "Noir Désir",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "rock",
      "2000s"
    ],
    "file": "canciones/le-vent-nous-portera.md",
    "content": "---\ntitle: \"Le vent nous portera\"\nartist: \"Noir Désir\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"rock\", \"2000s\"]\n---\n\n## Verso 1\n[Em]\nJe n'ai pas peur de la route, faudrait voir, faut qu'on y goûte\n[D]                              [Em]\nDes méandres au creux des reins, et tout ira bien là, le vent nous portera\n\n[Em]\nTon message à la Grande Ourse, et la trajectoire de la course, un instantané de velours\n[D]                             [Em]\nMême s'il ne sert à rien va, le vent l'emportera\n[D]                             [Em]\nTout disparaîtra mais, le vent nous portera\n\n[Em]\nLa caresse et la mitraille et cette plaie qui nous tiraille, le palais des autres jours\n[D]                             [Em]\nD'hier et demain, le vent les portera\n\n[Em]\nGénétique en bandoulière, des chromosomes dans l'atmosphère\n[D]                                 [Em]\nDes taxis pour les galaxies, et mon tapis volant, dis? Le vent l'emportera\n[D]                                  [Em]\nTout disparaîtra mais, le vent nous portera\n\n[Em]\nCe parfum de nos années mortes, ce qui peut frapper à ta porte\n[D]                            [Em]\nInfinité de destins, on en pose un et qu'est-ce qu'on en retient? Le vent l'emportera\n\n[Em]\nPendant que la marée monte, et que chacun refait ses comptes\n[D]                           [Em]\nJ'emmène au creux de mon ombre, des poussières de toi, le vent les portera\n[D]                                  [Em]\nTout disparaîtra mais, le vent nous portera\n"
  },
  {
    "id": "legata-a-un-granello-di-sabbia",
    "title": "Legata a un granello di sabbia",
    "artist": "Nico Fidenco",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "clásico",
      "60s"
    ],
    "file": "canciones/legata-a-un-granello-di-sabbia.md",
    "content": "---\ntitle: \"Legata a un granello di sabbia\"\nartist: \"Nico Fidenco\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[C] [Am] /[Dm7] [G7] [C] -[Em]  [Dm7] [G7]\nMi vuoi lasciare, e-e tu vuoi fuggire\nMa sola al buio, tu puoi mi chiamerai-ai-ai-ai.\n\n[C] [Am] [Dm7] [G7] (4) [C] [Em] [Dm7] [G7]\nTi voglio cullare, cullare\nPosandoti su un’onda del mare, del mare\nLegandoti a un granello di sabbia, così tu\nNella nebbia più fuggir non potrai\nE accanto a me tu resterai-ai-ai-ai-ai\n\n[C] [Am] [Dm7] [G7] (4) [C] [Em] [Dm7] [G7]\nTi voglio tenere, tenere\nLegata con un raggio di sole, di sole\nCosì col suo calore, la nebbia svanirà,\nE il tuo cuore riscaldarsi potrà\nE mai più freddo sentirai\n\n[C] [F](2) [C] [G] [C] --[Em] [Dm7] [G7]\nMa tu, tu fuggirai, e nella notte ti perderai\nE sola, sola,\nSola nel buio mi chiamerai-ai-ai-ai.\n\n[C] [Am] [Dm7] [G7] (4) [C] [Em] [Dm7] [G7]\nTi voglio cullare, cullare\nPosandoti su un’onda del mare, del mare\nLegandoti a un granello di sabbia, così tu\nNella nebbia più fuggir non potrai\nE accanto a me tu resterai-ai-ai-ai-ai\n\n[C] [Am] [Dm7] [G7] (4) [C] [Em] [Dm7] [G7]\nTi voglio tenere, tenere\nLegata con un raggio di sole, di sole\nCosì col suo calore, la nebbia svanirà,\nE il tuo cuore riscaldarsi potrà\nE mai più freddo sentirai\n\n[C] [F](2) [C] [G] [C] --[Em] [Dm7] [G7]\nMa tu, tu fuggirai, e nella notte ti perderai\nE sola, sola,\nSola nel buio mi chiamerai-ai-ai-ai.\n"
  },
  {
    "id": "leja-eli",
    "title": "Lejá Elí (לך אלי)",
    "artist": "Abraham ibn Ezra",
    "key": "A",
    "capo": 1,
    "tempo": 100,
    "tags": [
      "hebreo",
      "tradicional",
      "sefardí"
    ],
    "file": "canciones/leja-eli.md",
    "content": "---\ntitle: \"Lejá Elí (לך אלי)\"\nartist: \"Abraham ibn Ezra\"\nkey: \"A\"\ncapo: 1\ntempo: 100\ntags: [\"hebreo\", \"tradicional\", \"sefardí\"]\n---\n\n## Transliteración\n[A] [C] [G] [F/C]\nAC [G] [F/C] [E] [F/C] [E] [F/C]\nLejá elí, teshukatí, bejá jeshkí, ve ahavatí\nlejá libí, ve jiliotay, lejá rují, ve nishmati\nLejá yaday, lejá raglay, umímaj hi, tejunati\nLejá atsmí, lejá dami, veorí im gueviati\n\n[A] [C] [G] [F/C]\nah..\n\n[A] [E] [Dm7] [E]/ [A] [E] [Dm7]\nLejá einay verayonay, vetsurati vetavniti\nlejá rují, lejá kojí umivtají vetikvatí\n[A] [C] [G] [F/C]\n\n[A] [C] [G] [F/C] [E] [F/C] [E] [F/C]\nLejá ehemé, velo edmé, adey ta’ir, et afelati\nbejá ez’ak, bejá edbak, adey shuví, le’admati\n\n[A] [C] [G] [F/C]\nah..\n\n[A] [E] [Dm7] [E]/ [A] [E] [Dm7]\nLejá maljut, lejá gue’ut, lejá te’ot, tehilatí\nlejá ezrá be’et tsará, heyé ezri betsaratí\n\n[A] [C] [G] [F/C]\n\n[A] [C] [G] [F/C] [E] [F/C] [E] [F/C]\nU’ma ani, u’ma jaiyay, u’ma kojí, ve’otsmati\nkekash nidaf,\nMeod nehedaf ve’ej tizkor meshugati\n\n[A] [C] [G] [F/C]\nah..\n\n[A] [E] [Dm7] [E]/ [A] [E] [Dm7]_ [A]\nVeor ganuz lefanejá, yehi sitrí vesukatí\nvetajat tsel, kenafejá tená na et mejitza.\n\n## Original\n[A] [C] [G] [F/C]\n\n[A] [C] [G] [F/C] [E] [F/C] [E] [F/C]\nלך אלי תשוקתי, בך חשקי ואהבתי\nלך לבי וכליותי, לך רוחי ונשמתי\nלך ידיי לך רגליי וממך היא תכונתי\nלך עצמי לך דמי ועורי עם גוויתי\n[A] [C] [G] [F/C]\nא\n[A] [E] [Dm7] [E]/ [A] [E] [Dm7]\nלך עיניי ורעיוניי וצורתי ותבניתי\nלך רוחי לך כוחי ומבטחי ותקוותי\n[A] [C] [G] [F/C]\n[A] [C] [G] [F/C] [E] [F/C] [E] [F/C]\nלך אהמה ולא אדמה עדי תאיר את אפלתי\nלך אזעק בך אדבק עדי שובי לאדמתי\n[A] [C] [G] [F/C]\nא\n\n[A] [E] [Dm7] [E]/ [A] [E] [Dm7]\nלך מלכות לך גאות, לך תאות תהילתי\nלך עזרה בעת צרה, היה עזרי בצרתי\n[A] [C] [G] [F/C]\n\n[A] [C] [G] [F/C] [E] [F/C] [E] [F/C]\nומה אני ומה חיי ומה כוחי ועוצמתי\nכקש נדף מאוד נהדף ואיך תזכור משוגתי\n[A] [C] [G] [F/C]\nא\nואור גנוז לפניך יהי סתרי וסוכתי\nותחת צל כנפיך תנה נא את מחיצתי\n"
  },
  {
    "id": "lejos-de-ti",
    "title": "Lejos de ti",
    "artist": "Cantoral",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folklore",
      "latino",
      "acústico"
    ],
    "file": "canciones/lejos-de-ti.md",
    "content": "---\ntitle: \"Lejos de ti\"\nartist: \"Cantoral\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"folklore\", \"latino\", \"acústico\"]\n---\n\n## Verso 1\n[G] Blanca mariposa y rojo el clavel\n[F] Rojo como los [E] labios de [E7] quien yo [Am] sé\n\n[Am] Si la distancia es el [C] olvido, [G] nunca te olvida[Am]ré (2)\n[Am] Hoy estoy lejos, te re[C]cuerdo, y [G] siempre te ama[Am]ré (2)\n[G] Y con el tiempo bo[C]rrar las huellas de [G] tu amor no po[Am]dré\n[G] Ayer te quise, hoy [C] te recuerdo, [G] nunca te olvida[Am]ré (2)\n"
  },
  {
    "id": "les-champs-elysees",
    "title": "Les Champs-Élysées",
    "artist": "Joe Dassin",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico",
      "60s"
    ],
    "file": "canciones/les-champs-elysees.md",
    "content": "---\ntitle: \"Les Champs-Élysées\"\nartist: \"Joe Dassin\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[C]                        [E7]                 [Am]            [C7]\nJe m’baladais sur l'Avenue, le cœur ouvert à l'inconnu\n[F]                [C]                                 [D7] [G7]\nJ'avais envie de dire \"bonjour\" à n'importe qui.\n[C]              [E7]        [Am]               [C7]\nN'importe qui et ce fut toi, je t'ai dit n'importe quoi,\n[F]             [C]                [Dm] [G7] [C]\nIl suffisait de te parler pour t'apprivoiser.\n\n[C]     [E7]           [Am] [C7] [F]     [C]            [D7]    -[G7]\nAux Champs-Élysées…    Aux Champs-Élysées\n[C]            [E7]             [Am]           [C7]\nAu soleil, sous la pluie, à midi ou à minuit,\n[F]                         [C]                          [Dm] [G7] [C]\nIl y a tout ce que vous voulez, aux Champs-Élysées.\n[C]                         [E7]                    [Am]             [C7]\nTu m'as dit : « J'ai rendez-vous dans un sous-sol avec des fous\n[F]                      [C]                          [D7]       [G7]\nQui vivent la guitare a  la main, du soir au matin. »\n[C]                     [E7]              [Am]             [C7]\nAlors je t'ai accompagnée on a chanté, on a dansé,\n[F]                       [C]           [Dm] [G7] [C]\nEt l'on n'a même pas pensé à s'embrasser.\n[C]     [E7]           [Am]\nAux Champs-Élysées…    Aux Champs-Élysées…\n[F]                [C]                 [Dm]        [G7]      [C]\nHier soir, deux inconnus, et ce matin, sur l'Avenue,\n[F]                            [C]                [D7]         [G7]\nDeux amoureux tout étourdis par la longue nuit.\n[C]              [E7]               [Am]            [C7]\nEt de l'Étoile à la Concorde, un orchestre à mille cordes,\n[F]                             [C]               [Dm] [G7]  [C]\nTous-les-oiseaux du point du jour chantent l'amour.\n\nAux Champs-Élysées, Aux Champs-Élysées…(BIS)\n"
  },
  {
    "id": "let-it-be",
    "title": "Let It Be",
    "artist": "The Beatles",
    "key": "C",
    "capo": 0,
    "tempo": 72,
    "tags": [
      "rock",
      "classic",
      "60s",
      "balada",
      "fácil",
      "himno"
    ],
    "file": "canciones/let-it-be.md",
    "content": "---\ntitle: \"Let It Be\"\nartist: \"The Beatles\"\nkey: \"C\"\ncapo: 0\ntempo: 72\ntags: [\"rock\", \"classic\", \"60s\", \"balada\", \"fácil\", \"himno\"]\n---\n\n## Intro\n[C] [G] [Am] [F]\n[C] [G] [F] [C]\n\n## Verso 1\nWhen I [C] find myself in [G] times of trouble, [Am] Mother Mary [F] comes to me\n[C] Speaking words of [G] wisdom, let it [F] be [C]\nAnd [C] in my hour of [G] darkness she is [Am] standing right in [F] front of me\n[C] Speaking words of [G] wisdom, let it [F] be [C]\n\n## Coro\nLet it [Am] be, let it [G] be, let it [F] be, let it [C] be\n[C] Whisper words of [G] wisdom, let it [F] be [C]\n\n## Verso 2\nAnd [C] when the broken [G] hearted people [Am] living in the [F] world agree\n[C] There will be an [G] answer, let it [F] be [C]\nFor [C] though they may be [G] parted, there is [Am] still a chance that [F] they will see\n[C] There will be an [G] answer, let it [F] be [C]\n\n## Coro\nLet it [Am] be, let it [G] be, let it [F] be, let it [C] be\n[C] There will be an [G] answer, let it [F] be [C]\nLet it [Am] be, let it [G] be, let it [F] be, let it [C] be\n[C] Whisper words of [G] wisdom, let it [F] be [C]\n\n## Solo\n[F] [C] [G] [C]\n[F] [C] [G] [C]\n\n## Verso 3\nAnd [C] when the night is [G] cloudy, there is [Am] still a light that [F] shines on me\n[C] Shine on until to[G]morrow, let it [F] be [C]\nI [C] wake up to the [G] sound of music, [Am] Mother Mary [F] comes to me\n[C] Speaking words of [G] wisdom, let it [F] be [C]\n\n## Coro Final\nLet it [Am] be, let it [G] be, let it [F] be, yeah, let it [C] be\n[C] There will be an [G] answer, let it [F] be [C]\nLet it [Am] be, let it [G] be, let it [F] be, yeah, let it [C] be\n[C] Whisper words of [G] wisdom, let it [F] be... [C]\n"
  },
  {
    "id": "levantaremos-al-sol",
    "title": "Levantaremos al sol",
    "artist": "Álvaro de Luna",
    "key": "Am",
    "capo": 4,
    "tempo": 100,
    "tags": [
      "pop rock",
      "español",
      "2020s"
    ],
    "file": "canciones/levantaremos-al-sol.md",
    "content": "---\ntitle: \"Levantaremos al sol\"\nartist: \"Álvaro de Luna\"\nkey: \"Am\"\ncapo: 4\ntempo: 100\ntags: [\"pop rock\", \"español\", \"2020s\"]\n---\n\n## Intro\n[Am] [F] [C] [G] [Dm] [A#] [F] [C]\n\n[Am] A veces voy, [F] a veces vengo,\n[C] En el camino [G] me entretengo\n[Am] Contando las veces [F] que te recuerdo\n[C] Las noches a oscuras [G] rompiendo el silencio\n[Am] No sé si vas a [F] tomarme en serio\n[C] Pero es que quiero per[G]derme en tu pelo\n[Am] Y sentir tu aliento [F] si me desvelo [C] [G]\n\n[Dm] Sigue tu camino, [A#] vuela y no te detengas\n[F] Sal del precipicio, [C] corre y no te des la vuelta\n[Dm] Que la vida es corta, [A#] todo lo que viene [C] va\n[Am] Levantaremos al [F] sol, nos perderemos los [C] dos\nNo habrá quien nos [G] pare,\nni nos se[Am]pare el corazón [F]\nComo luces de [C] neón, iluminando el col[G]chón\nSolo voy a extra[Am]ñarte cuando se [F] muera mi [C] voz\n\n[Am] Hoy voy a sen[F]tirme bien,\n[C] Tengo tus fotos [G] en la pared\n[Am] Y no me importa si per[F]dí algún tren\n[C] Yo solo quiero vol[G]ver\n\n[Dm] Sigue tu camino, [A#] vuela y no te detengas\n[F] Sal del precipicio, [C] corre y no te des la vuelta\n[Dm] Que la vida es corta, [A#] todo lo que viene [C] va\n[Am] Levantaremos al [F] sol, nos perderemos los [C] dos\nNo habrá quien nos [G] pare,\nni nos se[Am]pare el corazón [F]\nComo luces de [C] neón, iluminando el col[G]chón\nSolo voy a extra[Am]ñarte cuando se [F] muera mi [C] voz\noh…oh…\n\n[Dm] Sigue tu camino, [A#] vuela y no te detengas\n[F] Sal del precipicio, [C] corre y no te des la vuelta\n[Dm] Que la vida es corta, [A#] todo lo que viene [C] va\n\n[Am] Levantaremos al [F] sol, nos perderemos los [C] dos\nNo habrá quien nos [G] pare,\nni nos se[Am]pare el corazón [F]\nComo luces de [C] neón, iluminando el col[G]chón\nSolo voy a extra[Am]ñarte cuando se [F] muera mi [C] voz\n"
  },
  {
    "id": "limena",
    "title": "Limeña",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/limena.md",
    "content": "---\ntitle: \"Limeña\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[A7]-[D]-[D7]-[G]-[A7]-[D]-[A7]-[D]-[A7]-[D]-[A7]-[D]\n[D] LIMEÑA QUE TIENES [A7] ALMA DE [D7] [D] TRADICION,\n[G] REPICAN LAS CASTAÑUELAS [A7] DE TU [D7] TACON,\nPASITO A PASO VAS [A7] CAMINANDO\nPOR LA VEREDA QUE VA [D] ENTONANDO\nCOMO SI FUERA UN [A7] BORDON\n[D] COMPASES DE [A7] MARINERA CON TU [D7] [D] TACON.\nBOQUITA DE CARAMELO [G] CUTIS DE SEDA,\nMAGNOLIA QUE SE HA [D] ESCAPADO DE LA ALAMEDA,\nEN TU SONRISA HAY [A7] UN PAÑUELO\nQUE ENAMORADO LLEGA [D] HASTA EL CIELO\nPERFUMADO DE [A7] JAZMIN\n[D] PARA BAILAR MARINERAS [A7] POR SAN [D] MARTIN.\n[D]-[A7]-[D]-[D7]-[G]-[A7]-[D]-[A7]-[D]-[A7]-[D]-[A7]-[D]-[D7]\nBOQUITA DE [G] CARAMELO ...\n"
  },
  {
    "id": "lo-duro",
    "title": "Lo duro",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/lo-duro.md",
    "content": "---\ntitle: \"Lo duro\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Dm]-[A]  (ter)  [Gm]-[Dm]-[A]-[Dm]\n[Dm] AQUELLOS DUROS [C] ANTIGUOS\n[A#]\nQUE TANTO EN [A7] CADI DIERON QUE\n## Verso 1\nHABLAR\nSE LO ENCONTRABA LA GENTE\nEN LA ORILLITA DEL [Dm] MAR\nE LA COSA MAS [A7] GRACIOSA\nQUE EN MI VIDA E VISTO [D] YO\nALLI FUE MEDIO CADI CON ESPIOCHA\nALLI ESTABA MI SUEGRA\nY ESO QUE ESTABA YA MEDIO CHOC\nCON LA UÑA Y EL [D7] PELO\nLA VI [G] ESCARBAR\nA7\nSIETE DIAS SEGUIDOS SIN DESCANS\nESTABA LA PLAYA [Dm] IGUAL QUE UNA FER\nLO DURO\nVALGAME [A7] SAN PEDRO LO [C] QUE ES LA\nMISERIA\nALGUNOS COJIERON [Dm] MAS DE OCHENTA\nDURO\n[C]                 [A#]\nSIN EMBARGO [A7] OTROS NO VIERON\nNINGUNO\nMI SUEGRA [D] COMO YA DIJE\n[A7] ESTUVO ALLI UNA [A7] SEMANA\nESCARBANDO POR LA NOCHE\n[D] HADE DIA Y POR LA [D] MAÑANA\nPERDIO LAS UÑAS Y EL PELO\n[D7] AUNQUE BIEN POCO [G] TENIA\nL                                              RE\nY EN VEZ DE COGER LOS DUROS\n[D] [A7] AR\nLO QUE COGIO FUE UNA PULMONIA\nY [G] EN EL PATIO DE LAS [D] MALBAS\n[A7] IARE\nESTA ESCARBANDO DESDE AQUEL DIA\n"
  },
  {
    "id": "lo-iodea-ma-over-laj-barosh",
    "title": "Lo Iodea Ma Over Laj Barosh (לא יודע מה עובר לה בראש)",
    "artist": "Shlomo Artzi",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "hebreo",
      "pop",
      "rock"
    ],
    "file": "canciones/lo-iodea-ma-over-laj-barosh.md",
    "content": "---\ntitle: \"Lo Iodea Ma Over Laj Barosh (לא יודע מה עובר לה בראש)\"\nartist: \"Shlomo Artzi\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"hebreo\", \"pop\", \"rock\"]\n---\n\n## Transliteración\n(Sh. Atzi y Yael Dekelbaum)\n\n[C] [Am] [F] [Am] [F] [Em] [F] [Em] [F] [G] [C]\nLo iodea, ma over laj barosh\nLo iodea ma over beemet\nNasiti hakol, afilu lish’ol\nLo iodea ma over laj barosh\n--Lo iodea, ma koré beemet\nLo iodea ej natjil ledaber\nNisiti hakol, afilu lij’os\nLo iodea ma koré beemet\n\n[F] [G] [Am], [F] [Em] (2) [F] [G] [C]\nLo bojá ein kvar dmaot lehartiv\nMedaberet im mi,\nShemaskim lehakshiv\nHolej li bagueshem,\nBejatsot leshalosh\nVe lo iodea ma over laj barosh\n\nLo iodim, ma ihiié beemet\nAhuví, tistakel bi ka’et\nTaguidi li ken, taguidi li o lo\nLo iodim ma ihiié beemet\n\nLo bojim ein kvar dmaot lehartiv\nMedabrim rak im mi,\nShemaskin lehakshiv\nHoljim betoj gueshem,\nBehatsot leshalosh\nLo iodat ma over lejá barosh\n\nHoljim betoj gueshem,\nBehatsot leshalosh\nLo iodea ma over laj barosh\n\n## Original\n[C] [Em]/ [F] [Am]// [F] [G] (3) [C]\nלא יודע מה עובר לך בראש\nלא יודע מה עובר באמת\nניסיתי הכל אפילו לשאול\nלא יודע מה עובר לך בראש\n\n[C] [Em]/ [F] [Am]// [F] [G] (3) [C]\nלא יודע מה קורה באמת\nלא יודע איך נתחיל לדבר\nניסיתי הכל אפילו לכעוס\nלא יודע מה קורה באמת\n\n[Am] [Dm] [E7] [Am]/ [F] [G] (3) [C]\nלא בוכה, אין כבר דמעות להרטיב\nמדברת רק עם מי שמסכים להקשיב\nהולך לי בגשם, בין חצות לשלוש\nלא יודע מה עובר לך בראש\n\n[C] [Em]/ [F] [Am]// [F] [G] (3) [C]\nלא יודעים מה יהיה באמת\nאהובי תסתכל בי כעת\nתגידי לי כן, תגידי לי לא\nלא יודעים מה יהיה באמת\n\n[Am] [Dm] [E7] [Am]/ [F] [G] (3) [C]\nלא בוכים, אין כבר דמעות להרטי\nמדברים רק עם מי שמסכים להקשיב\nהולכים בתוך גשם, בין חצות לשלוש\nלא יודע(ת) מה עובר לך בראש\n"
  },
  {
    "id": "lobo-hombre-en-paris",
    "title": "Lobo-hombre en París",
    "artist": "La Unión",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "synthpop",
      "new wave",
      "80s",
      "español"
    ],
    "file": "canciones/lobo-hombre-en-paris.md",
    "content": "---\ntitle: \"Lobo-hombre en París\"\nartist: \"La Unión\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"synthpop\", \"new wave\", \"80s\", \"español\"]\n---\n\n## Verso 1\nEn el límite del bien...\n\n[C] [Em]\n(La Unión '84)\n\n[C] Cae la noche y ama[Em]nece en París,\n[C] En el día en que [Em] todo ocurrió\n[C] Como un sueño de [Em] locos sin fin,\n[C] La fortuna se ha re[Em]ído de ti (BIS)\n\n[Dm] Sorprendido espiando, [Em] cual lobo está aullando\nY es mor[Dm]dido, por el [G#] mago [G] del [C] Siam.\n\n[C] [Em]\n\n[C] La luna llena so[Em]bre París,\n[C] Ha transformado en [Em] hombre a Denis\n[C] Rueda por los bares [Em] del bulevar,\n[C] Se ha alojado en un [Em] sucio hostal\n\n[Dm] Mientras está cenando, [Em] junto a él se ha sentado\nUna [Dm] joven, con la [G#] que irá [G] a con[C]templar\n\n[C] La luna llena so[Em]bre París\n¡Auu! [C] Algunos francos [Em] cobra Denis\n¡Auu! [C] Lobo-hombre en [Em] París,\n¡Auu! [C] Su nombre De[Em]nis\n[C] La luna llena so[Em]bre París\n¡Auu! [C] ha transformado en [Em] hombre a Denis\n¡Auu! [C] Lobo-hombre en [Em] París,\n¡Auu! [C] Su nombre De[Em]nis\n\n[C] [Em]\n"
  },
  {
    "id": "los-amantes",
    "title": "Los amantes",
    "artist": "Mecano",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "80s",
      "español"
    ],
    "file": "canciones/los-amantes.md",
    "content": "---\ntitle: \"Los amantes\"\nartist: \"Mecano\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"80s\", \"español\"]\n---\n## Intro\n[C]-[C4] /5-[C] (2) [G] [Am] -[F]- [G] (3)\n\n[C] Yo soy uno de esos amantes, tan elegantes\nComo los de antes,\nQue siempre llevan guantes.\n[G] Entre semana voy deportivo,\nPero el [Am] domingo me pongo muy fino,\nCon mi [F] chaqué de lino.\n[G] Y voy buscando por los balcones\nBellas [Am] Julietas para mis canciones\nY [F] hacerles los honores.\n\n[F] [G] / [F] [Am] / [F] [G] / [F]_[C]-[F]-[G]\n[F] Y siempre estoy rompiéndome la voz\n[G] Cantando coplas bajo tu ventana,\n[F] Amor, sal ya, que este trovador\n[C] Se está asando de calor.\n\n[C]-[C4] /5-[C] (2) [G] [Am] -[F]- [G] (3)\n[C] Soy educado caballero, bello, cortés\nY [G] amable compañero, un codiciado soltero.\n[Am] Y como no tengo complejos,\nMe [F] miro siempre en todos los espejos\nAntes de [G] echar los tejos.\n[C] Si alguna vez cometo errores,\npa que no [Am] llores pido mil perdones,\nCon un [F] millón de flores.\n\n[F] [G] / [F] [Am] / [F] [G] / [F] [C]-[F]-[G]\n[F] Y siempre estoy rompiéndome la voz\n[G] Cantando coplas bajo tu ventana,\n[F] Amor, sal ya, que este trovador\n[C] Se está asando de calor.\n\n[C] [C4] /5 [C]\n"
  },
  {
    "id": "los-perjumenes",
    "title": "Los perjúmenes",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/los-perjumenes.md",
    "content": "---\ntitle: \"Los perjúmenes\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nPERJUMENES\nLe pregunté a Baltasar Mecoño. Y él tiró una piedra pómez al fondo del rio, y cuando esta volvió a salir dijo: \"Mirela,\nmirela, mirela como se sulibeya\"\nSON TUS PERJUMENES [C] MUJER\nLOS QUE ME [G] SULIBEYAN\nLOS QUE ME SULIBEYAN\nSON TUS PERJUMENES [C] MUJER(BIS)\nLa primera en la frente dijo Espiridion Pichinchi y aqui está.\nTUS OJOS TUS OJOS SON DE [C] COLEBRI\nAY COMO ME [G] ALETELLAN\nAY COMO ME ALETELLAN\nTUS OJOS TUS OJOS SON DE [C] COLIBRI\nSON TUS PERJUMENES...\nNo hay primera sin segunda dijo Mincho Calandraca y aqui está.\nTUS LABIOS TUS LABIOS PETALOS [C] EN FLOR\nCOMO ME [G] SORIPELLAN\nCOMO ME SORIPELLAN\nTUS LABIOS TUS LABIOS PETALOS [C] EN FLOR\nSON TUS PERJUMENES...\nSulibeyo: Acción mediante la cual un objeto que es capaz de flotar , entra con fuerza en el agua y luego\nregresa a la superficie.\nSoripeyo: Movimiento sugerente que hace la campesina con la boca, para coquetear al barón.\nLa tercera es la vencida dijo Casto Lagüandica y aqui está.\nTUS PECHOS CANTAROS [C] DE MIEL\nCOMO [G] REVERBERELLAN\nCOMO REVERBERELLAN\nTUS PECHOS CANTAROS [C] DE MIEL\nSON TUS PERJUMENES...\nA la cuarta: ¡Ni lo sueñes!\nTU CUERPO CHUCARO [C] VIVIENAY COMO ME ALMARELLA\nAY COMO ME [G] ALMARELLA DETU CUERPO CHUCARO VIVIEN\n\"Un solito mandolina\"\nSON TUS [G] [C] PERJUMENES...(AD [C] LIBITUM)\n"
  },
  {
    "id": "losing-my-religion",
    "title": "Losing My Religion",
    "artist": "R.E.M.",
    "key": "Am",
    "capo": 0,
    "tempo": 125,
    "tags": [
      "alt rock",
      "90s",
      "classic",
      "inglés"
    ],
    "file": "canciones/losing-my-religion.md",
    "content": "---\ntitle: \"Losing My Religion\"\nartist: \"R.E.M.\"\nkey: \"Am\"\ncapo: 0\ntempo: 125\ntags: [\"alt rock\", \"90s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[F] [Dm] [G] [Am] (2)\n\n## Verso 1\nOh, [Am] life is bigger, [Em] it's bigger than you\nAnd you are [Am] not me, the lengths that I will [Em] go to\nThe distance in your [Am] eyes\n[Em] Oh no, I've said too [Dm] much, I set it [G] up\n\n## Coro\nThat's me in the [Am] corner, that's me in the [Em] spotlight\nLosing my re[Am]ligion, trying to [Em] keep up with you\nAnd [Am] I don't know if I can do it\n[Em] Oh no, I've said too [Dm] much, I haven't said e[G]nough\n\n## Hook\nI thought that I heard you [F] laughing\nI [G] thought that I heard you [Am] sing\nI [F] think I thought I saw you [G] try [Am] [G]\n\n## Verso 2\nEvery [Am] whisper of every waking [Em] hour\nI'm choosing my con[Am]fessions, trying to keep an [Em] eye on you\nLike a [Am] hurt, lost and blinded fool, fool\n[Em] Oh no, I've said too [Dm] much, I set it [G] up\n\n## Verso 3\nConsider [Am] this, consider this, the [Em] hint of the century\nConsider [Am] this, the slip that brought me [Em] to my knees, failed\n[Am] What if all these fantasies come [Em] flailing around?\nNow I've [Dm] said too [G] much\n\n## Hook\nI thought that I heard you [F] laughing\nI [G] thought that I heard you [Am] sing\nI [F] think I thought I saw you [G] try [Am] [G]\n\n## Puente\n[C] But that was just a [D] dream\n[C] That was just a [D] dream\n\n## Coro\nThat's me in the [Am] corner, that's me in the [Em] spotlight\nLosing my re[Am]ligion, trying to [Em] keep up with you\nAnd [Am] I don't know if I can do it\n[Em] Oh no, I've said too [Dm] much, I haven't said e[G]nough\n\n## Hook\nI thought that I heard you [F] laughing\nI [G] thought that I heard you [Am] sing\nI [F] think I thought I saw you [G] try [Am] [G]\n"
  },
  {
    "id": "louanges",
    "title": "Louanges",
    "artist": "Stephan Eicher",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "90s"
    ],
    "file": "canciones/louanges.md",
    "content": "---\ntitle: \"Louanges\"\nartist: \"Stephan Eicher\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"90s\"]\n---\n\n## Verso 1\nIntro: [Em] [Am] [Dsus2] [C] [Am]\n[Em] [Am] [Dsus2] [C] [Em]     (2)\n> Dsus2 2200/ xx0230\nCes quelques mots avant le soir:\nJe ne voudrais pas partir trop tard\nCette fois c'est moi qui cherche une rime\nAvec so long ou ciao bambina\nNous avons tenté l'impossible\nAvons fouillé ce qui était vide\nDommage qu'on n'ait pas le coeur tendre\nCar nous allions si bien ensemble\n\n[Am] [Em] [Dsus2] [Em]\nMais je tiens, à louer, tous nos vains efforts, pour durer\nEt je tiens à louer tous nos vains efforts, pour durer\n\n[Em] [Am] [Dsus2] [C] [Em]\nLa maison te paraîtra grande\nQuand tu ne m'auras plus, dans les jambes\nEt tu verras ce n'est pas si drôle\nOn se cogne toujours à des fantômes\nN'avions pas besoin l'un de l'autre\nAu point de nous passer nos fautes\nNotre aventure arrive au bout\nLe souffle court, le ventre mou\n\n[Am] [Em] [Dsus2] [Em]\nMais je tiens, à louer, tous nos vains efforts, pour durer\nEt je tiens, à louer, tous nos vains efforts, pour durer, oui (bis)\n\n[Em] [Am] [Dsus2] [C] [Em]\nLe vent qui nous soulevait de terre n'est plus qu'un simple courant d'air\nNi rage au coeur ni vague à l'âme rien à demander à soeur Anne\nSuis arrivé en bas de page, inutile d'en dire davantage\nChacun reprend sa couverture, et son caillou dans sa chaussure.\n\n[Am] [Em] [Dsus2] [Em]\nMais je tiens, à louer, tous nos vains efforts, pour durer\nEt je tiens, à louer, tous nos vains efforts, pour durer, oui (bis)\n"
  },
  {
    "id": "love-me-do",
    "title": "Love Me Do",
    "artist": "The Beatles",
    "key": "G",
    "capo": 0,
    "tempo": 148,
    "tags": [
      "rock",
      "60s",
      "classic",
      "fácil"
    ],
    "file": "canciones/love-me-do.md",
    "content": "---\ntitle: \"Love Me Do\"\nartist: \"The Beatles\"\nkey: \"G\"\ncapo: 0\ntempo: 148\ntags: [\"rock\", \"60s\", \"classic\", \"fácil\"]\n---\n\n## Intro\n[G] [C] [G] [C]\n[G] [C] [G] [C]\n\n## Verso 1\n[G] Love, love me [C] do\nYou [G] know I love [C] you\nI'll [G] always be [C] true\nSo please... [C] [C]\nLove me [G] do [C] [G]\nWhoa, love me [G] do [C] [G]\n\n## Verso 2\n[G] Love, love me [C] do\nYou [G] know I love [C] you\nI'll [G] always be [C] true\nSo please... [C] [C]\nLove me [G] do [C] [G]\nWhoa, love me [G] do [C] [G]\n\n## Puente\n[D] Someone to love\n[C] Somebody [G] new\n[D] Someone to love\n[C] Someone like [G] you [D]\n\n## Verso 3\n[G] Love, love me [C] do\nYou [G] know I love [C] you\nI'll [G] always be [C] true\nSo please... [C] [C]\nLove me [G] do [C] [G]\nWhoa, love me [G] do [C] [G]\nYeah, love me [G] do [C] [G]\n"
  },
  {
    "id": "love-me-tender",
    "title": "Love Me Tender",
    "artist": "Elvis Presley",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock and roll",
      "classic",
      "balada",
      "inglés"
    ],
    "file": "canciones/love-me-tender.md",
    "content": "---\ntitle: \"Love Me Tender\"\nartist: \"Elvis Presley\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"rock and roll\", \"classic\", \"balada\", \"inglés\"]\n---\n\n## Intro\n[D] [E7] [A7] [D]\n\n## Verso 1\n[D] Love me tender, [E7] love me sweet, [A7] never let me [D] go\n[D] You have made my [E7] life complete, [A7] and I love you [D] so\n\n## Coro\n[D] Love me [F#7] tender, [Bm] love me [D7] true, [G] all my [Gm] dreams ful[D]fill\nFor my [B7] darlin', [E7] I love you, [A7] and I always [D] will\n\n## Verso 2\n[D] Love me tender, [E7] love me long, [A7] take me to your [D] heart\n[D] For it's there that [E7] I belong, [A7] and we'll never [D] part\n\n## Coro\n[D] Love me [F#7] tender, [Bm] love me [D7] true, [G] all my [Gm] dreams ful[D]fill\nFor my [B7] darlin', [E7] I love you, [A7] and I always [D] will\n\n## Verso 3\n[D] Love me tender, [E7] love me dear, [A7] tell me you are [D] mine\n[D] I'll be yours through [E7] all the years, [A7] 'til the end of [D] time\n\n## Coro\n[D] Love me [F#7] tender, [Bm] love me [D7] true, [G] all my [Gm] dreams ful[D]fill\nFor my [B7] darlin', [E7] I love you, [A7] and I always [D] will\n"
  },
  {
    "id": "loviu",
    "title": "Loviu",
    "artist": "Sandra Valero",
    "key": "F",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "eurovisión junior",
      "alegre"
    ],
    "file": "canciones/loviu.md",
    "content": "---\ntitle: \"Loviu\"\nartist: \"Sandra Valero\"\nkey: \"F\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"eurovisión junior\", \"alegre\"]\n---\n## Intro\n[F] [Am][__] [A#]_ [C]_ // [C] [Em] [F] [G]\n\n[F] I love you, mon amour, je t'aime\n[Am] Ti amo, eu amo-te\n[A#] Tantas formas de decir te quiero\n[C] Y gritarlas por el mundo entero (bis)\n\n[F] Me gustaría cada día vivir así\n[Am] Traer de cada rinconcito algún souvenir\n[A#] Me gustaría descubrir cada país\n[C] Saber sus secretos\n[F] Me gustaría bucear en cada mar\n[Am] Me gustaría hablar la lengua de tu hogar\n[A#] Y que me cuentes las leyendas que al final\n[C] Acaban en cuentos\n[F] Aprenderé a soñar en todos los idiomas\n[C] Aprenderé a decir\n\n[F] I love you, mon amour, je t'aime\n[Am] Ti amo, eu amo-te\n[A#] Tantas formas de decir te quiero\n[C] Y gritarlas por el mundo entero (bis)\n\n[F] Me gustaría que mi viaje de película\n[Am] Desafiara las leyes de la física\n[A#] Hoy en la torre Eiffel\n[C] Mañana en el Big Ben\n[F] Y cada noche en un castillo cenaré pastel\n[Am] Y subir por los tejados\n[A#] Tirar confeti por todos lados\n[C] Y si queréis venir, yo os espero aquí\nEstáis todos invitados\n\n[F] I love you, mon amour, je t'aime\n[Am] Ti amo, eu amo-te\n[A#] Tantas formas de decir te quiero\n[C] Y gritarlas por el mundo entero (bis)\n\nOh oh…\n\n[A#] Tantas formas de decir te quiero\n[C] Y gritarlas por el mundo entero\n[F] Aprenderé a soñar en todos los idiomas\n[C] Aprenderé a decir\n\n[F] I love you, mon amour, je t'aime\n[Am] Ti amo, eu amo-te\n[A#] Tantas formas de decir te quiero\n[C] Y gritarlas por el mundo entero (bis)\n\noh oh\n[A#] Tantas formas de decir te quiero\n[C] Y gritarlas por el mundo entero…I love you\n"
  },
  {
    "id": "luna-de-espana",
    "title": "Luna de España",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/luna-de-espana.md",
    "content": "---\ntitle: \"Luna de España\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Intro\nLa luna es una mujer\nY por eso el sol de España\nAnda que bebe los vientos\nPor si la luna le engaña\nAhí le engaña porque...\nPorque en cada anochecer\nDespués de que el sol se apaga\nSale la luna a la calle\nCon andares de gitana\nCuando la luna sale, sale de noche\nUn amante la aguarda en cada reja\nLuna, luna de España, cascabelera\nLuna de ojos azules, cara morena\nY se oye a cada paso la voz de un hombre\nQue a la luna que pasa le da su queja\nLuna, luna de España, cascabelera;\nLuna de ojos azules, cara morena\n"
  },
  {
    "id": "luna-tucumana",
    "title": "Luna tucumana",
    "artist": "Atahualpa Yupanqui",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "zamba",
      "folklore",
      "argentino"
    ],
    "file": "canciones/luna-tucumana.md",
    "content": "---\ntitle: \"Luna tucumana\"\nartist: \"Atahualpa Yupanqui\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"zamba\", \"folklore\", \"argentino\"]\n---\n## Intro\n[Dm]-[A7] [Dm] (2) [D7] / [Gm] [Dm] [A7] [Dm]\n\n[Dm] Yo no le canto a la luna\n[A7] Porque alumbra y nada más\n/:[Dm] Le canto porque ella sabe,\n[A7] De mi largo caminar:/\n\n[Dm] Ay, lunita tucumana,\n[A7] Tamborcito calchaquí\n\n\n/:[Gm] Compañera de los gauchos,\n[Dm] En las sendas de [A7] Tafí\n\n[C7] [F] (2) [Gm] [Dm] [A7] [Dm]\n:/\n\n[Dm] Perdido en las cerrazones,\nQuién sabe, [A7] vidita,\nPor dónde andaré\n[Dm] Mas cuando salga la luna,\nCantaré, [A7] cantaré\n[Dm] A mi Tucumán querido,\nCantaré, [A7] cantaré\n\n(2) [Dm]- [A7] [Dm] (2) [D7] / [Gm] [Dm] [A7] [Dm]\n[Dm] Con esperanza o con pena\nEn los campos de [A7] Acheral\n\n/:[Dm] Yo he visto a la luna buena,\n[A7] Besando el cañaveral:/\n[Gm] En algo nos parecemos,\n[Dm] Luna de la soledad\n/:[A7] Yo voy andando y cantando,\n[Dm] Que es mi modo de alumbrar :/\n\n[C7] [F] (2) [Gm] [Dm] [A7] [Dm] (2)\n[Dm] Perdido en las cerrazones,\nQuién sabe, [A7] vidita, por dónde andaré\n[Dm] Mas cuando salga la luna,\nCantaré, [A7] cantaré\n[Dm] A mi Tucumán querido,\nCantaré, [A7] cantaré\n\n\n> https://es.wikipedia.org/wiki/Provincia de Tucumán\n> https://es.wikipedia.org/wiki/Calchaqu%C3%ADes\n> https://es.wikipedia.org/wiki/Taf%C3%AD del Valle\n> https://es.wikipedia.org/wiki/Acheral\nhttps://youtu.be/0k6kG1WFIA4 (entrevista imperdible)\nhttps://youtu.be/fMGwTBHx6h0\n"
  },
  {
    "id": "maavir-daf",
    "title": "Maavir Daf (מעביר דף)",
    "artist": "Shlomo Artzi & Nurit Galron",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "hebreo",
      "folk",
      "pop"
    ],
    "file": "canciones/maavir-daf.md",
    "content": "---\ntitle: \"Maavir Daf (מעביר דף)\"\nartist: \"Shlomo Artzi & Nurit Galron\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"hebreo\", \"folk\", \"pop\"]\n---\n\n## Transliteración\n[Dm] [A#] [C] [A#] (2)\n\n[Dm]\nVeajshav ze hazmán, ladaat kvar ma\n[Gm]                         [Dm]\nTsafui lanu mehashamaim\nHaim at iodaat, lema hitkavná\n[Gm]                     [Dm]\nZot shamrá shajojma hi kmo maim\n[A#]\nVenidmé shenienu, belet breirá\n[C]               [A#]\nIoter veioter jrovim\n[Dm]            [A#]\nAnajnu kmo zug, leorej shderá\n[C]                        [Dm]\nPashut oljim veholjim\n\n[Dm]\nUleor hadvarim hapshutim beemet\n[Gm]                    [Dm]\nAnajnu jaim et jaienu\nLemashal bli hesberim rak lekabel velatet,\n[Gm]                                [Dm]\nZe lo kal, aval ma iesh od beneinu?\n[A#]\nAní nizkar liufamim, baialdut shaitá\n[C]                                    [A#]\nLifnei zmán, hamajshev vehahai-tek\n[Dm]                      [A#]\nAl pasei harakevet mejaké lakatar\n[C]                       [Dm]\nUksheu ba, aní tsoek.\n\n[Dm]           [A#]\nKen hayú ele jaim tovim\n[C]                         [Dm]\nKmo sheomrim haoptímim\n[A#]\nVelifamim jaim muzarim kaj omrim\n[C]                     [Gm]\nHamistikanim hasinim\n[Dm]       [A#]\nVeulai ele jaim gdolim\n[C]         LA#MAJ7\nHarei jainu otam beteruf\n[C]\nTistaklí alai, veterí,\n[A#]          [C]             [Dm]\nKtsat sameaj, ktsat atsuv\n\n[Dm]\nUksheaní shuv loveshet simlá levaná\n[Gm]                         [Dm]\nAtá shoel, ma kará laj velanu\nHarei paam, lavasht et ota hasimla\n[Gm]                    [Dm]\nBenovember ksheitjatanu\n[A#]\nKen barur li shat, rotsá lifamim\n[C]                          [A#]\nLajzor el hadvarim shehaiú\n[Dm]                     [A#]\nGam aní rotsé et otam hadvarim\n[C]                              [Dm]\nBiglal otó, hadavar, bediyuk\n\nKen hayú ele jaim tovim...\n\nKtsat sameaj, ktsat atsuv (2)\n\n## Original\n[Dm] [A#] [C] [A#] (2)\nועכשיו זה הזמן לדעת כבר מה צפוי לנו מהשמיים\nגם יודעת יותר טוב למה התכוונה\nזאת שאמרה שהחכמה היא כמו מים\nונדמה שנהיינו, בלית ברירה\nיותר ויותר קרובים\nאנחנו כמו זוג לאורך שדרה\nפשוט הולכים והולכים\n\nולאור הדברים הפשוטים באמת אנחנו חיים את חיינו\nלמשל בלי הסברים רק לקבל ולתת\nזה לא קל אבל מה יש עוד בינינו?\nאני נזכרת לפעמים הילדות שהייתה\nלפני זמן המחשב וההיי טק\nעל פסי הרכבת מחכה לקטר\nוכשהוא בא הכל צועק\n\nכן, היו אלה חיים טובים\nכמו שאומרים האופטימים\nולפעמים חיים מוזרים כך אומרים\nהמיסטיקנים הסינים\nואולי אלה חיים גדולים\nהרי חיינו אותם בטירוף\nתסתכל עלינו ותראה\nקצת שמח, קצת עצוב\n\nוכשאני שוב לובשת שמלה לבנה\nאתה שואל מה קרה לך ולנו\nהרי פעם לבשת את אותה השמלה\nבנובמבר כשהתחתנו\nכן ברור לי שאתה רוצה לפעמים\nלחזור אל הדברים שהיו\nגם אני רוצה אל אותם הימים\nבגלל אותו הדבר בדיוק\n\nכן, היו אלה חיים...\n\nועכשיו אל תדבר רק תבוא אלי בשקט בשקט בחדר\nכמו שני חברים שאבדו בחלל\nשים לב כבר שוב אמצע נובמבר\nשוב נופלים העלים - זה הזמן השקט\nמה צפוי לנו מחר לא נדע\nאתה עוטף אותי בחום ורוקד\nומעביר לנו עוד דף\n\nכן, היו אלה חיים... קצת שמח, קצת עצוב\n"
  },
  {
    "id": "madalena",
    "title": "Madalena",
    "artist": "Ivan Lins / Milton Nascimento",
    "key": "Gm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "portugués",
      "mpb",
      "clásico"
    ],
    "file": "canciones/madalena.md",
    "content": "---\ntitle: \"Madalena\"\nartist: \"Ivan Lins / Milton Nascimento\"\nkey: \"Gm\"\ncapo: 0\ntempo: 100\ntags: [\"portugués\", \"mpb\", \"clásico\"]\n---\n\n## Verso 1\nIntro: [D7] [Gm]/ [A] [D7] (2)\n[Dm] [Gm] [A] [Dm] (2)\nChorar, como eu chorava\nNinguém pode chorar\nAmar, como eu amava\nNinguém deve amar.\n\n[D7] [Gm]/ [C] [F]/ [Dm] [Gm]/ [Dm] /[A#]-[A]-[Dm]    -[D7]\nChorava que dava pena, la la la\nPor amor a Madalena, la la la\nMas ela, me abandonou-\nE assim murchou em meu jardim,\nEssa linda flor.\n\n[Gm] [Dm] [A] [Dm] (2)\nLa la la la-la-la…\n\n[Gm]-[C] [F]/ [A] [Dm] [D7] (2)\nE Madalena foi como um anjo salvador\nQue eu adorava com fé.\nUm barco sem timão perdido em alto mar,\nSó Madalena, por ti amor.\n\n[Gm] [Dm]/ [A] [D7] (2)\nLa la la la-la-la…\n\n[Dm] [Gm] [A] [Dm] [D7] [Gm] [A] [Dm]\nChorar, como eu chorava\nNinguém pode chorar\nAmar, como eu amava\nNinguém deve amar.\n\n[D7] [Gm]/ [C] [F]/ [Dm]/ [Gm] [Dm] [A#] [A] [Dm] [D7]\nChorava que dava pena,\nPor amor a Madalena\nMas ela, me abandonou\nE assim murchou em meu jardim\nEssa linda flor.\n\n[Gm] [Dm]/ [A] [D7] (2)\nLa la la la-la-la…\n"
  },
  {
    "id": "madrigal",
    "title": "Madrigal",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/madrigal.md",
    "content": "---\ntitle: \"Madrigal\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Dm] ESTANDO CONTIGO ME [A7] OLVIDO DE TODO Y DE [Dm] MI\n[Gm] PARECE QUE TODO LO [C] TENGO TENIENDOTE A [F] TI\nY NO [D7] SIENTO ESTE MAL QUE ME AGOBIA Y QUE LLEVO [Gm] CONMIGO\n[C] ARRUINANDO ESTA VIDA QUE LLEVO Y NO PUEDO [A7] VIVIR\n[Dm] ERES LUZ QUE ILUMINA EN LA NOCHE EN MI LARGO [Gm] [D7] CAMINO\n[E7]                                        [A7]                             [D]     [B7]  [Em]\nY ES POR ESO QUE FRENTE [A7] AL DESTINO YO QUIERO VIVIR\nUNA [D] ROSA EN TU PELO PARECE [G] UNA ESTRELLA [A7] EN EL [D] CIELO\nY EN EL VIENTO PARECE UN [B7] ACENTO TU VOZ [A] [Em] MUSICAL\nY PARECE [Em] UN DESTELLO DE LUZ [A] LA MEDALLA EN TU [Em] CUELLO\nAL MENOR [A] MOVIMIENTO DE [A7] TU CUERPO AL [A7] [Em] [B7] [D] ANDAR\nYO A TU [D] LADO NO SIENTO LAS [G] HORAS QUE VAN [A7] CON EL [D] TIEMPO\n[D7]\nNI ME ACUERDO QUE LLEVO [G] EN MI PECHO UNA HERIDA MORTAL\nYO [Gm] CONTIGO NO SIENTO EL SONAR DE LA LLUVIA Y EL [B7] [D] VIENTO\nPORQUE [Em] LLEVO TU AMOR EN MI [A7] PECHO COMO UN [D] MADRIGAL\n## Instrumental\nYO A TU LADO...\n"
  },
  {
    "id": "mag-ik-dan-bij-jou",
    "title": "Mag ik dan bij jou",
    "artist": "Claudia de Breij",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "neerlandés",
      "balada",
      "2000s"
    ],
    "file": "canciones/mag-ik-dan-bij-jou.md",
    "content": "---\ntitle: \"Mag ik dan bij jou\"\nartist: \"Claudia de Breij\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"neerlandés\", \"balada\", \"2000s\"]\n---\n\n## Intro\n[C]                                    [Em]\n\n## Verso 1\nAls de oorlog komt, en als ik dan moet schuilen. Mag ik dan bij jou\n[Dm]                                                [C]                    [G]\nAls er een clubje komt, waar ik niet bij wil horen. Mag ik dan bij jou\n[C]                                   [Em]\nAls er een regel komt, waar ik niet aan voldoen kan. Mag ik dan bij jou\n[Dm]                                    [C]                   [G]\nEn als ik iets moet zijn, wat ik nooit geweest ben. Mag ik dan bij jou\n\n[C]           [Em]                     [F]                       [Dm]\nMag ik dan bij jou schuilen, als het nergens anders kan\n[G]                     [Am]                   [F]                         [G]\nEn als ik moet huilen, droog jij mijn tranen dan\n[C]         [Em]                    [F]             [Dm]\nWant als ik bij jou mag, mag jij altijd bij mij\nG                        Am                       F                       Gsus4 G\nKom wanneer je wilt, ik hou een kamer voor je vrij\n\n[C]                               [Em]\nAls er onweer komt, en als ik dan bang ben. Mag ik dan bij jou\n[Dm]                                [C]                     [G]\nAls de avond valt, en het is mij te donker. Mag ik dan bij jou\n[C]                                [Em]\nAls de lente komt, en als ik dan verliefd ben. Mag ik dan bij jou\n[Dm]                              [C]                      [G]\nAls de liefde komt, en ik weet het zeker. Mag ik dan bij jou\n\n[C]          [Em]                     [F]                       [Dm]\nMag ik dan bij jou schuilen, als het nergens anders kan\n[G]                     [Am]                   [F]                          [G]\nEn als ik moet huilen, droog jij mijn tranen dan\n[C]       [Em]                   [F]                [Dm]\nWant als ik bij jou mag, mag jij altijd bij mij\nG                        Am                       F                       Gsus4 G\nKom wanneer je wilt, ik hou een kamer voor je vrij           (BIS)\n\n[C]                                   [Em]\nAls het einde komt, en als ik dan bang ben. Mag ik dan bij jou\n[Dm]                                    [C]                      [G]      [C]\nAls het einde komt, en als ik dan alleen ben. Mag ik dan bij jou\n"
  },
  {
    "id": "magdalena",
    "title": "Magdalena",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/magdalena.md",
    "content": "---\ntitle: \"Magdalena\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[A] lai [A] [A] [A] [A] [A] lai [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A]\n[A] lai [A] [A] [A] [A] [A] lai [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A] [A]\nLlorar (Llorar)\nComo he llorado (Como he llorado)\nNadie (Nadie)\nPuede llorar (Puede llorar)\nAmar (Amar)\nComo he amado (Como he amado)\nNadie (Nadie)\nPodrá jamás (La lai la lai la la lai la la)\nLloraba que daba pena (La lai la lai la la lai la la)\nPor amor a Magdalena (La lai la lai la la lai la la)\nMas ella me abandonó disminuyendo en mi jardín esa linda flor\nLa lai la lai la la la lai la lai la la\nLa lai la la lai la lai la la lai la la\nLa lai la lai la la la lai la lai la la\nLa lai la la lai la lai la la lai la la\nMi Magdalena fue como un ángel salvador\nY yo (Y yo) la adoraba con fe (La adoraba con fe)\nBarco sin timón perdido en alta mar\nSoy Magdalena sin tu amor\nLa lai la lai la la la lai la lai la la\nLa lai la la lai la lai la la lai la la\nLa lai la lai la la la lai la lai la la\nLa lai la la lai la lai la la lai la la\n"
  },
  {
    "id": "maite-zaitut",
    "title": "Maite Zaitut",
    "artist": "Pirritx eta Porrotx",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "euskera",
      "infantil",
      "popular"
    ],
    "file": "canciones/maite-zaitut.md",
    "content": "---\ntitle: \"Maite Zaitut\"\nartist: \"Pirritx eta Porrotx\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"euskera\", \"infantil\", \"popular\"]\n---\n\n## Verso 1\n[C]            [Am]\nMaite zaitut, maite- maite zaitut,\n[F]                               [G]\nPila, pila, pila patata tortilla!\n[C]                         [Am]\nMaite zaitut. Maite-maite zaitut,\n[F]            [G]                 [C]\nilargiraino eta buelta maite zaitut\n\n[C]                [G]\nKoloretako ametsak esna nagoenean\n[Am]                           [Em]\neta ezin loak hartu, gaua iristen denean.\n[F]                 [C]\nSaltoka hasita hegan, egiteko gogoa,\n[Am]       [F]                 [G]\nnire bihotza taupaka, aire ertzera doa.\n\n[C] [G]/[Am] [Em]/ [F] [C] [Am] [F] [G]\nElkarrekin hankaz gora,\nBuruz behera jartzean,\ntunelean sartu eta, irrintzika hastean,\nbitxiloreekin pultsera, egin dizudanean,\nbegietara begira, hauxe nahi dizut esan:\n"
  },
  {
    "id": "maitechu-mia",
    "title": "Maitechu mía",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/maitechu-mia.md",
    "content": "---\ntitle: \"Maitechu mía\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A7] [Dm] LAILA [Dm] LALAILA [A7] LAILA LALAILA LAILA [Dm] [A7] [A#] LALAILALÁ\n## Verso 1\nLAILA  LALAILA  LAILA  LALAILA  LAILA  LALAILALÁ\n[Dm]                [A7]               [Dm]                           LA#(SOLm) [A7]\nBUSCANDO HACER FORTUNA,COMO [Dm] EMIGRANTE PARTÍ A OTRAS TIERRAS\n[Dm] Y ENTRE [A7] LAS MOZAS [Dm] ,UNA QUEDÓ LLORANDO [G] [A#] POR MI [Dm] [A7] QUERER\nVUELVETE AL [D7] CASERÍO [Gm] , [E7] NO LLORES MAS MUJÉR [A7] ,\n[Dm] QUE DENTRO [D7] DE UNOS [Gm] AÑOS [C] , MUY RICO HE DE [F] VOLVER\n[Gm] Y SI ME ESPERAS , LO QUE TU [Dm] QUIERAS , DE [A7] MI [Dm] CONSEGUIRÁS\n[G] MAITECHU MÍA , [Dm] MAITECHU MÍA , [A7] ANDA Y NO LLORES [D] MAS\nYO VOLVERÉ A DECIRTE LAS MISMAS COSAS [B7] QUE TE [Em] DECÍA\nY VOLVERÉ A CANTAR [D] ... ZORCICOS AAAL [A7] [G] PASAR\n[D] Y VOVERÉ A [B7] QUERERTE CON TODA EL ALMA , MAITECHU [Em] MÍA\n[Gm] POR ORO CRUZO EL [Dm] MAR... Y [A#] DEBES [Dm] [A7] ESPERAR...\nLAILA  LALAILA  LAILA  LALAILA  LAILA  LALAILALÁ\nLAILA  LALAILA  LAILA  LALAILA  LAILA  LALAILALÁ\nLUCHÉ  POR  EL  DINERO  Y  AL  VERME  RICO  VOLVÍ  POR  ELLA\nSALTÉ A TIERRA EL PRIMERO ,PORQUE  SOÑABA  CON  SU  QUERER\nYÁ  LLEGO  AL  CASERÍO , VOY  A  VOLVERLA  A  VER...\nNÓ  SALE  A  RECIBIRME , QUÉ  ES  LO  QUE  PUDO  SER\nMURIÓ  LLORÁNDO  Y  SUSPIRÁNDO ,MI  AMOR  EN  DÓNDE  ESTAS\nMAITECHU  MÍA , MAITECHU  MÍA , YA  NO  HE  DE  VERTE  MÁS.\nYÁ  NO  PODRÉ  DECIRTE  LAS  MISMAS  COSAS  QUE  TE  DECÍA\nNI  VOLVERÉ  A  CANTAR ...    ZORCICOS  AAAL  PASAR\nYÁ NO PODRÉ QUERERTE  CON TODA EL ALMA ,MAITECHU MÍA\n[Gm] EL ORO [Dm] CONSEGUÍ...,PERO [A#] EL AMOR [A7] PERDÍ [Dm] ...\nMAITECHU [Gm] MÍA , MAITECHU [Dm] MÍA , .NÓ [A#] HE DE VIVIIIR [A7] SIN [Dm] TIII.\n"
  },
  {
    "id": "malaga-bonita-malaga",
    "title": "Málaga, bonita Málaga",
    "artist": "Popular",
    "key": "F",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "copla",
      "rumba",
      "andaluz"
    ],
    "file": "canciones/malaga-bonita-malaga.md",
    "content": "---\ntitle: \"Málaga, bonita Málaga\"\nartist: \"Popular\"\nkey: \"F\"\ncapo: 0\ntempo: 100\ntags: [\"copla\", \"rumba\", \"andaluz\"]\n---\n\n## Intro\n[F] [G] [F] [E] [Am] [G] [F] [E]\n\n[Am] Málaga, bonita [G] Málaga,\n[F] Málaga, que guapa [E] es.\n[Am] Eres tú, la más her[G]mosa,\n[F] Eres tú, reina ca[E]lé.\n\n[Am] Málaga, bonita [G] Málaga, (Málaga, bonita)\n[F] Málaga, que guapa [E] es. (Málaga, bonita)\n[Am] Eres tú la más her[G]mosa, (Málaga, bonita)\n[F] Eres tú reina ca[E]lé. (Málaga)\n\n[Am] Con el embrujo de tus ojos [G] y el orgullo de tu ser\n[F] Te paseas por las calles, [E] por las calles del Perchel.\n[Am] Viva Málaga que [G] tiene\n[F] Caleta y el Limo[E]nar\n[Am] Y un parque lleno de [G] flores\n[F] A la orillita del [E] mar.\n[Am] Antiguamente eran [G] dulces\n[F] Todas las aguas del [E] mar\n[Am] Se bañó una mala[G]gueña\n[F] Y se volvieron sa[E]lás.\n[Am] Ay, rosas Málaga [G] bella,\n[F] Biznagas, de mi pa[E]sión\nCuando [Am] no estoy a tu [G] vera\n[F] Se me rompe el cora[E]zón\n\n[Am] Málaga, bonita [G] Málaga, (Málaga, bonita)\n[F] Málaga, que guapa [E] es. (Málaga, bonita)\n[Am] Eres tú la más her[G]mosa, (Málaga, bonita)\n[F] Eres tú reina ca[E]lé …\n[Am] Eres tú reina ca[G]lé…\n[F] Eres tú, reina ca[E]lée ¡Y olé!\n"
  },
  {
    "id": "malaga",
    "title": "Málaga",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/malaga.md",
    "content": "---\ntitle: \"Málaga\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Intro\nMÁLAGA, BONITA MÁLAGA;\nMÁLAGA, QUE GUAPA ERES.\nERES TU LA MÁS HERMOSA,\nERES TU REINA CALÉ.\nMálaga, bonita Málaga;\nMálaga, que guapa eres.\nEres tu la más hermosa,\neres tu reina calé.\nDicen que Málaga tiene\nCaleta y El Limonar\ny un jardín lleno de flores\na la orillita de la mar.\n## Estribillo\nEl embrujo de tus ojos\ny el orgullo de tu ser\nse pasea por la plaza,\nla plaza de la Merced.\nESTRIBILLO ... y eres tu reina calé,\ny eres tu ....\nreina calééé.....\n"
  },
  {
    "id": "malaguena-del-chato",
    "title": "Malagueña del chato",
    "artist": "El Chato de la Isla",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco",
      "malagueña",
      "copla"
    ],
    "file": "canciones/malaguena-del-chato.md",
    "content": "---\ntitle: \"Malagueña del chato\"\nartist: \"El Chato de la Isla\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco\", \"malagueña\", \"copla\"]\n---\n\n## Intro\n[E] [Am] [G] [F] [E]\n\n[Am] A la sombra de una [G] copla yo te ena[F]moré\nY mi amor te entre[E]gué\nMala[Am]gueña te quiero [G] y siempre te que[F]rré [E]\n\n[G7] Tus ojos verdes me [C] hablan\nY me [A7] dicen que me [Dm] quieren\nY a [G] mí se me rompe el [C] alma\nPorque [E] cuando yo te [Am] veo, enciendo en de[G]seo\nY quiero mo[F]rir, en tu boca de jaz[E]mín\n\n[G7] Nuestro amor es impo[C]sible,\nSon las [A7] cosas del des[Dm]tino\nPero [G] me basta y me [C] sirve\nPoder [E] mirarte a la [Am] cara, beber tu mi[G]rada\nY verte fe[F]liz, con tu sonrisa de a[E]bril\n[G7] Que nuestros cuerpos se [C] unan, en el mar de los a[Dm]mores\nY un [G] solo beso nos [C] funda,\nY hasta [E] se pare la [Am] hora, mi bella se[G]ñora,\nLo sabes muy [F] bien [E]\n"
  },
  {
    "id": "malaguena-salerosa",
    "title": "Malagueña salerosa",
    "artist": "Elpidio Ramírez",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "huapango",
      "mexicano",
      "clásico"
    ],
    "file": "canciones/malaguena-salerosa.md",
    "content": "---\ntitle: \"Malagueña salerosa\"\nartist: \"Elpidio Ramírez\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"huapango\", \"mexicano\", \"clásico\"]\n---\n## Verso 1\nCádiz, La Habana con más salero.\n\nQué bo[Am]nitos [A7] ojos [Dm] tienes, de[G7]bajo de esas dos [C] cejas,\nDe[F]bajo de esas dos cejas, qué bo[E]nitos ojos tienes.\nEllos me quieren mi[Am]rar, pero si [A7] tú no los [Dm] dejas, pero si [G7] tú no los [C] dejas, ni si[F]quiera parpa[E]dear.\n\nMala[Am]gueña sale[Dm]rosa, besar tus [G] labios qui[C]siera (2)\nY de[F]cirte niña her[E]mosa que eres linda y hechi[Am]cera.\n\nSi por [Am] pobre me des[A7]precias, [Dm] yo te con[G7]cedo ra[C]zón,\nYo te con[F]cedo razón si por [E] pobre me desprecias\nYo no te ofrezco ri[Am]quezas, [A7] te ofrezco [G7] mi cora[C]zón,\nTe ofrezco [F] mi corazón a [E] cambio de mi pobreza.\n\nMala[Am]gueña sale[Dm]rosa, besar tus [G] labios qui[C]siera (2)\nY de[F]cirte niña her[E]mosa que eres linda y hechi[Am]cera.\n\n[Am7] Que eres linda y hechi[Dm]cera (2) [G7] como el candor de una [C] rosa, [F] y decirte niña her[E]mosa [Am]\n"
  },
  {
    "id": "malaguenas-populares",
    "title": "Malagueñas populares",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco",
      "popular",
      "andaluz"
    ],
    "file": "canciones/malaguenas-populares.md",
    "content": "---\ntitle: \"Malagueñas populares\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco\", \"popular\", \"andaluz\"]\n---\n\n## Verso 1\n[Am] Que algún día, mala[G]gueña, serás mi mu[F]jer [E]\n\n[Am] A la sombra de una [G] copla yo te ena[F]moré\nY mi amor te entre[E]gué\nMala[Am]gueña te quiero [G] y siempre te que[F]rré [E]\n\n[Am] Viva Málaga que tiene, [G] Caleta y El Limonar,\n[F] Caleta y El Limonar, [E] y un parque lleno de flores,\n[Am] A la orillita del mar, [G] donde nacen los a[F]mores. [E]\n\n[Am] Antiguamente eran [G] dulces (2)\n[F] Todas las aguas del [E] mar.\n[Am] Se bañó una mala[G]gueña y se vol[F]vieron sa[E]lás,\nY se vol[F]vieron sa[E]lás.\n\n[Am] Cuando salí de Mar[G]bella (2)\n[F] Hasta el caballo llo[E]raba.\n[Am] Los ojos de mi mo[G]rena, al sol sus [F] rayos qui[E]taban,\n[Am] Al sol sus rayos qui[G]taban. [F] [E]\n\n[Am] Yo en mi vida nega[G]ré, (2)\n[F] Que te quise con lo[E]cura,\n[Am] Mira qué cariño [G] fue, que aún siento [F] la calen[E]tura,\n[Am] Que tuve por tu que[G]rer. [F] [E]\n"
  },
  {
    "id": "manolo",
    "title": "Manolo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/manolo.md",
    "content": "---\ntitle: \"Manolo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Em]-[B7]-[Am]-[Em]-[B7] (bis)-[Em]\n[B7]-[Em] (bis)-[D]-[G]-[Am]-[B7]\nCUANDO LA TUNA, [B7] TUNA,\nPASEA POR [Em] LAS CALLES\nSALEN LAS [Am] CHICAS AL [Em] BALCON,\nNINGUNA [B7] PENSARIA\nQUE BAJO DE ESA [Em] CAPA\nVAYA ESCONDIDO [B7] UN [Em] EMPOLLON.\nCUANDO LA TUNA, [B7] TUNA,\nPASEA SU [Em] ALEGRIA\nPOR LAS [Am] CALLES DE LA [Em] CIUDAD,\nSU JUVENIL [B7] ENCANTO\nAMORES [Em] FEMENINOS\nCONSIGUE [B7] CON [E] FACILIDAD.\nESTUDIANTE, [E] ESTUDIANTE,\nQUE TE VAN A [B] SUSPENDER,\nPERO AL [F#m] CABO NO TE [B] IMPORTE\nSI CONSIGUES UN [E] QUERER.\nESTUDIANTE, [E] ESTUDIANTE,\nQUE TE [E7] CARGUEN NO ES LO [A] PEOR,\nPUES SERIA MAS [E] DENIGRANTE\nLAS CALABAZAS [B] EN EL [E] AMOR.\n## Verso 1\n(DA CAPO)\nPUES SERIA MAS [E] DENIGRANTE\nLAS CALABAZAS [B] EN [E] EL AMOR.\n"
  },
  {
    "id": "margherita",
    "title": "Margherita",
    "artist": "Riccardo Cocciante",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "italiano",
      "balada",
      "clásico",
      "70s"
    ],
    "file": "canciones/margherita.md",
    "content": "---\ntitle: \"Margherita\"\nartist: \"Riccardo Cocciante\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"italiano\", \"balada\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[Am] [C] / [E7] [F] [G7]-(2) [E7](bis)  [Am]\nIo non posso stare fermo,\nCon le mani nelle mani\nTante cose devo fare,\nPrima che venga domani,\nE se lei già sta dormendo\nIo non posso riposare\nFarò in modo che al risveglio\nNon mi possa più scordare\nPerché questa lunga notte,\nNon sia nera più del nero\nFatti grande, dolce luna,\nE riempi il cielo intero\nE perché quel suo sorriso\nPossa ritornare ancora,\nSplendi sole domattina, come non hai fatto ancora\n\n[Am] [C] / [E7] [F] [G7] (2) ( [E7]/ [D] ) (bis)  [Am]\nE per poi farle cantare\nLe canzoni che ha imparato\nIo le costruirò un silenzio\nChe nessuno ha mai sentito\nSveglierò tutti gli amanti,\nParlerò per ore ed ore\n“Abbracciamoci più forte,\nPerché lei vuole l’amore”\nPoi corriamo perle strade e mettiamoci a ballare\nPerché lei vuole la gioa, perché lei odia il rancore\nPoi, con secchi di vernice coloriamo tutti i muri,\nCase, vicoli e palazzi perche lei ama i colori.\n\n[Am] [C] / [E7] [F] [G7] / ( [E7]/ [Am] )  (2)\nRaccogliamo tutti i fiori che può darci primavera\nCostruiamole una culla\nPer amarci quando è sera\nPoi, saliamo su nel cielo e prendiamole una stella\nPerché Margherita è buona,\nPerché Margherita è bella.\n\n[Am] [C] / [E7] [F] [G7] (2)   [E7] [Am]\nPerché Margherita è dolce,\nPerché Margherita è vera\nPerché Margherita ama, e lo fa una notte intera,\nPerché Margherita è un sogno\nPerché Margherita è il sale,\nPerché Margherita è il vento\nE non sa che può far male\n\nPerché Margherita è tutto, ed è lei la mia pazzia\nMargherita è Margherita,\nMargherita adesso è mia\nNana, nana, nanana Margherita è mia\n"
  },
  {
    "id": "maria-chuchena",
    "title": "María Chuchena",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/maria-chuchena.md",
    "content": "---\ntitle: \"María Chuchena\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[D]-[A7]-[G]-[D]-[A7]- [D]-[A7]- [D]\nEstaba María Chuchena, [A7] sentadita en la [D] barranca,\nSentadita en la barranca, [A7] estaba María [D] Chuchena,\nCon su vestido en las piernas, [A7] recogiendo flores [D] blancas\nRecogiendo flores [A7] blancas, estaba María [D] Chuchena\nMaría Chuchena se fue a [A7] bañar, a orillas del lago muy juntito al [D] mar,\nMaría Chuchena se estaba [A7] bañando y el pescador la estaba [D] mirando,\nY le decía: ¡María, María!\nNi techo tu casa [A7] ni techo la [D] mía, ni techo tu [A7] casa ni techo la [D] mía,\nNi techo la [A7] casa de María [D] García.\nDime qué flor te acomoda, para írtela a buscar,\nPara írtela a cortar,\nSi azucena o amapola o maravilla de mar,\nPara cuando tú estés sola tengamos que platicar.\nMaría Chuchena se fue …\nPor aquí pasó volando una calandria amarilla,\nUna calandria amarilla por aquí pasó volando,\nY en su piquito llevaba una rosa de castilla,\nQue el viento la deshojaba como blanca maravilla.\nMaría Chuchena  se fue …\n"
  },
  {
    "id": "maria-dolores",
    "title": "María Dolores",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "B",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/maria-dolores.md",
    "content": "---\ntitle: \"María Dolores\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"B\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nMA\n[Em]-[D]-[C]-[B] (bis)\nDIOS TE HA DADO [B] LA GRACIA DEL CIELO, [C] (AD\nLIBITUM)\nMARIA DOLORES, (AD [B] LIBITUM)\nY EN TUS OJOS [B] EN VEZ DE MIRADAS [C] (AD\nLIBITUM)\nHAY RAYOS DE SOL (AD [B] LIBITUM).\nDEJAME [Em] QUE TE CANTE, MORENA [D] (AD\nLIBITUM)\nDE MIS AMORES, [C] (AD LIBITUM)\nUN BOLERO QUE ENSALCE TU GARBO [B] (AD\nLIBITUM)\nQUE ES TAN ESPAÑOL (A [B] [E] CAPPELLA Y AD\nLIBITUM).\nOLE, [E] OLE,\nTE MUEVES MEJOR QUE LAS OLAS\nY TIENES LA GRACIA DEL CIELO,\nLA NOCHE EN TU PELO,\nMUJER [B] ESPAÑOLA.\n[F#m] OLE, [B] OLE,\nTUS [F#m] OJOS SON TAN [B] PINTUREROS\nQUE [F#m] CUANDO LOS MIRO DE [B] CERCA,\nPRENDIDO EN SU [F#m] EMBRUJO,\nSOY [B] TU [E] PRISIONERO.\nRIA DOLORES\nOLE, OLE\nENVIDIA TE TIENEN LAS FLORES\nPUES LLEVAS LA ESENCIA EN TU ENTRAÑA\nDEL AIRE DE [E7] ESPAÑA,\nMARIA [A] DOLORES.\n[Am] OLE, OLE Y [E] OLE\nPOR [F#m] LINDA Y GRACIOSA TE [B] QUIERO,\nY EN [F#m] VEZ DE DECIRTE [B] PIROPOS,\nMARIA [F#m] DOLORES,\nTE [B] CANTO UN [E] BOLERO.\n[E]-[B]-[F#m]-[B] (4 (veces)-[E]\nOLE, OLE,... (3º).\n[Am] OLE, OLE Y [E] OLE,...\nOLE, OLE [Am] Y OLE. (AD [E] LIBITUM)\n"
  },
  {
    "id": "maria-la-portuguesa",
    "title": "María la portuguesa",
    "artist": "Carlos Cano",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "copla",
      "fado",
      "español",
      "tuna"
    ],
    "file": "canciones/maria-la-portuguesa.md",
    "content": "---\ntitle: \"María la portuguesa\"\nartist: \"Carlos Cano\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"copla\", \"fado\", \"español\", \"tuna\"]\n---\n\n## Verso 1\n[Em] [B7] [Em] [E7] [Am] [Em] [B7] [Em]\n\nEn las [Em] noches de luna y clavel, de Aya[B7]monte hasta Villarreal,\nSin rumbo por el río, entre suspiros, una can[Em]ción viene y va. [E7]\n\nQue la [Am] canta Ma[D7]ría, al que[G]rer de un andaluz,\nMa[B7]ría es la alegría y es la agonía que tiene el [Em] Sur. [E7]\n\nQue cono[Em]ció a ese hombre, en una [B7] noche de vino verde y calor,\nY entre palma y fandango la fue enredando, le trastornó el cora[Em]zón. [E7]\n\nY en las [Am] playas de [D7] Isla, se per[G]dieron los dos,\nDonde [B7] rompen las olas besó su boca, y se entre[Em]gó. [E]\n\n[C#7] [C7] [B7]\n¡Ay, Ma[E]ría la Portuguesa!\nDesde Ayamonte hasta Faro, se oye este fado por las ta[B7]bernas\nDonde bebe vinho amargo,\n¿por qué canta con tristeza? ¿Por qué esos ojos cerra[E]dos?\nPor un [B7] amor desgra[E]ciado, por eso [B7] canta, por eso [Em] pena.\n\n[Em] Fado porque me [D] faltan sus ojos, [C] fado porque me [B7] falta su boca,\n[Am] Fado porque se [Em] fue por el río, [B7] fado porque se fue con la [Em] sombra.\n\n[Em] [D] [C] [B7] [Am] [Em] [B7] [Em] [E7]\n\n[Em] Dicen que fue el \"te quiero\" de un mari[B7]nero razón de su padecer,\nY una noche en los barcos del contrabando al langos[Em]tino se fue. [E7]\n\nY en las [Am] sombras del [D7] río un dis[G]paro sonó,\nY de a[B7]quel sufrimiento nació el lamento de esta can[Em]ción. [E]\n"
  },
  {
    "id": "maria",
    "title": "María",
    "artist": "Ricky Martin",
    "key": "Gm",
    "capo": 0,
    "tempo": 128,
    "tags": [
      "pop",
      "latino",
      "bailable",
      "90s"
    ],
    "file": "canciones/maria.md",
    "content": "---\ntitle: \"María\"\nartist: \"Ricky Martin\"\nkey: \"Gm\"\ncapo: 0\ntempo: 128\ntags: [\"pop\", \"latino\", \"bailable\", \"90s\"]\n---\n\n## Intro\n[D7] [D#] [D7] [D#] [D7]\n[Gm] [D7] [Gm] [D7]\n\n## Verso 1\n[Gm] Ella es una mujer especial, como caída de otro pla[D7]neta.\n[Gm] Ella es un laberinto carnal que te atrapa y no te en[D7]teras.\n[Gm] Así es María, blanca como el día, pero es veneno si te quieres enamo[D7]rar.\n[Gm] Así es María, tan caliente y fría, que si la bebes de seguro te va a ma[D7]tar.\n\n## Coro\n[Gm] Un, dos, tres, un pasito pa'lante, Ma[D7]ría.\n[Gm] Un, dos, tres, un pasito pa'[D7]trás.\n[Gm] Aunque me muera ahora, María (¡Un, dos, tres!) un pasito pa'lante, Ma[D7]ría.\n[Gm] Un, dos, tres, un pasito pa'[D7]trás.\n\n## Verso 2\n[Gm] Ella es como un pecado mortal que te condena poco a [D7] poco.\n[Gm] Ella es un espejismo sensual que te va volviendo [D7] loco.\n[Gm] Así es María, blanca como el día, pero es veneno si te quieres enamo[D7]rar.\n[Gm] Así es María, tan caliente y fría, que si la bebes de seguro te va a ma[D7]tar.\n\n## Coro\n[Gm] Un, dos, tres, un pasito pa'lante, Ma[D7]ría.\n[Gm] Un, dos, tres, un pasito pa'[D7]trás.\n[Gm] Aunque me muera ahora, María (¡Un, dos, tres!) un pasito pa'lante, Ma[D7]ría.\n[Gm] Un, dos, tres, un pasito pa'[D7]trás. [Gm]\n"
  },
  {
    "id": "maribel",
    "title": "Maribel",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/maribel.md",
    "content": "---\ntitle: \"Maribel\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nArribé buscando un querer\nSin ver que mi corazón\nMás que amor, buscaba un placer.\nAquel remanso de paz\nCuya existencia dudé\nMe hizo por fin conocer\nLa mujer ideal.\n(Estribillo):\nMaribel,\nMuñequita de carne rosada.\nMaribel,\nLinda flor de candor perfumada.\nMaribel,\nEn tus ojos divinos soñé,\nMaribel,\nUna dicha que nunca logré.\nPor la sed del buen amor\nEs fatal no se debe hacer\nSe paga con el dolor\nDe llorar por una mujer\nPor eso voy yo de este mar\nBuscando el bien que soñé\nSin que lo pueda encontrar\nMi gentil Maribel\n## Estribillo\nMEDITERRANEO\n[Am], [Em]\n[Am] Quizá porque mi [Em] niñez [Am] sigue jugando en [Dm] tu [Am] [Em] playa\ny escondido tras [G] las cañas [C] duerme mi primer [Am] [Em] amor\n[G]          [F]                     [G7]         [C]         [Em]\n"
  },
  {
    "id": "mariposas",
    "title": "Mariposas",
    "artist": "Aitana & Sangiovanni",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "dance",
      "español"
    ],
    "file": "canciones/mariposas.md",
    "content": "---\ntitle: \"Mariposas\"\nartist: \"Aitana & Sangiovanni\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"dance\", \"español\"]\n---\n\n## Intro\n[Dm] [A#] [F] [A]\n\n[Dm] DJ, no ponga la canción\nQue cada [A#] vez que suena,\nSe me [F] rompe el corazón [A]\nQue cada [Dm] vez que pienso en él,\nSiento que [A#] voy a enloquecer\nPorque no [F] tengo a mi baby\nY toda[A]vía lo quiero aquí\nEse [Dm] beso era para mí, pero ya [A#] no va a ser\nNo te [F] quiero perder [A]\n¿Por qué tan [Dm] fácil te vas, y yo\nA[A#]quí pensando solo en ti?\nY no se lo he [F] dicho a nadie\nPerdí la ca[A]beza y estoy loco por ti\n\nHoy ya no [Dm] vuelan mariposas,\nYa no [A#] quedan rosas\nDe esas que en ve[F]rano me regalabas [A] tú\nY esta [Dm] noche na-na-na-nada será i[A#]gual\nBailar sin [F] ti, no sé bailar\nLa música no [A] suena igua-ia-ial\n\n[Dm] Oh-oh-oh, oh-oh-oh, [A#] oh-oh-oh\n[F] Otra noche vacía pensando en por [A] qué se fue\n[Dm] Otra noche en la que no olvi[A#]dé\nSí, yo soy a[F]sí, ay, no sé si llo[A]ré\nPero no llo[Dm]ré más, fue\nNo, por lo [A#] menos traté, eh\nNo, yo por [F] ti no llamé\nPorque sin [A] ti, nada me sabe bien\nNo voy a llo[Dm]rar más, juro que yo no llora[A#]ré\nAunque sé que no olvi[F]daré\nPorque sin [A] ti nada me sabe bien\n\n[Dm] Vuelan mariposas, ya no [A#] quedan rosas\nDe esas que en ve[F]rano me regalabas [A] tú\nY esta [Dm] noche na-na-na-nada será i[A#]gual\nBailar sin [F] ti, no sé bailar\nLa música no [A] suena igua-ia-ial\n\n[A#] Volano farfalle sulle lampa[C]dine,\nAt[A]tratte come fosse la luce del [Dm] sole\nCome [C] me che tra miliardi di per[A#]sone\nVengo verso di te\n"
  },
  {
    "id": "marta-sebas-guille-y-los-demas",
    "title": "Marta, Sebas, Guille y los demás",
    "artist": "Amaral",
    "key": "D",
    "capo": 0,
    "tempo": 120,
    "tags": [
      "pop",
      "rock",
      "español",
      "2000s"
    ],
    "file": "canciones/marta-sebas-guille-y-los-demas.md",
    "content": "---\ntitle: \"Marta, Sebas, Guille y los demás\"\nartist: \"Amaral\"\nkey: \"D\"\ncapo: 0\ntempo: 120\ntags: [\"pop\", \"rock\", \"español\", \"2000s\"]\n---\n\n## Intro\n[G] [D] [A]\n\n## Verso 1\n[D] Marta me llamó a las [A] seis, hora española,\n[Bm] Sólo para hablar, sólo [G] se sentía sola.\n[D] Porque Sebas se mar[A]chó de vuelta a Buenos Aires,\n[Bm] El dinero se acabó, [G] ya no hay sitio para nadie.\n\n## Puente 1\n[Em] ¿Dónde empieza y dónde aca[Bm]bará\nEl des[D]tino que nos une y nos separa[A]rá?\n\n## Verso 2\n[D] Yo estoy sola en el ho[A]tel, estoy viendo amanecer,\n[Bm] Santiago de Chile se des[G]pierta entre montañas.\n[D] Aguirre toca la gui[A]tarra en la 304,\n[Bm] Un gato rebelde que anda [G] medio enamorao\nDe la seño[Em]rita rock and roll,\nAunque [D] no lo ha confe[Bm]sado,\n[A] Eso lo sé yo.\n\n## Coro\n[D] Son mis a[A]migos, [Bm] en la calle\n[G] Pasábamos las [D] horas. [A]\n[D] Son mis a[A]migos, [Bm] por encima de\n[G] Todas las [D] cosas. [A]\n\n## Verso 3\n[D] Carlos me contó que a su [A] hermana Isabel\nLa e[Bm]charon del trabajo sin sa[G]ber por qué.\n[D] No le dieron ni las [A] gracias porque estaba sin contrato,\nA[Bm]quella misma tarde fuimos [G] a celebrarlo:\n[Em] Ya no tendrás que soportar al im[D]bécil de tu [Bm] jefe\nNi un mi[A]nuto más.\n\n## Coro\n[D] Son mis a[A]migos, [Bm] en la calle\n[G] Pasábamos las [D] horas. [A]\n[D] Son mis a[A]migos, [Bm] por encima de\n[G] Todas las [D] cosas. [A]\n\n## Puente 2\n[G] Alicia fue a vivir a Barce[D]lona,\nY [Bm] hoy ha venido a mi me[A]moria.\n[G] Claudia tuvo un hijo y de Guille y [D] los demás\nYa [Bm] no sé [A] nada...\n\n## Coro Final\n[D] Son mis a[A]migos, [Bm] en la calle\n[G] Pasábamos las [D] horas. [A]\n[D] Son mis a[A]migos, [Bm] por encima de\n[G] Todas las [D] cosas. [A]\n[G] Son mis a[A]migos... [D] [Bm] [G] [D] [A] [D]\n"
  },
  {
    "id": "me-cuesta-tanto-olvidarte",
    "title": "Me cuesta tanto olvidarte",
    "artist": "Mecano",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "español",
      "80s"
    ],
    "file": "canciones/me-cuesta-tanto-olvidarte.md",
    "content": "---\ntitle: \"Me cuesta tanto olvidarte\"\nartist: \"Mecano\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"español\", \"80s\"]\n---\n\n## Intro\n[C] [G] [F] [Em] [F] [G] [C] [C7]\n\nEntre el [C] cielo y el [G] suelo hay algo con ten[F]dencia a que[Em]darse calvo\nDe [F] tanto re[G]cor[C]dar. [C7]\nY ese [C] algo, que [G] soy yo mismo, es un [F] cuadro de bi[Em]frontismo\nQue [F] solo [G] da una [C] faz.\n\nLa cara [F] vista es un a[E7]nuncio de Sig[Am]nal, [G]\nLa cara o[F]culta es la re[E7]sulta de mi i[Am]dea genial de e[G]charte,\nMe cuesta [F] tanto olvi[Em]darte, [Am]\nMe cuesta [F] tanto olvi[G]darte, me cuesta [C] tanto.\n\nOlvi[C]dar quince [G] mil encantos [F] es mucha sen[Em]satez.\nY no [F] sé si se[G]ré sensato, [C] lo que sé es que me [C7] cuesta un rato\nHacer [F] cosas [G] sin que[C]rer.\n\nY aunque fui [F] yo quien deci[E7]dió que ya no [Am] más [G]\nY no me [F] canse de ju[E7]rarte que no ha[Am]brá segunda [G] parte,\nMe cuesta [F] tanto olvi[Em]darte, [Am]\nMe cuesta [F] tanto olvi[G]darte, me cuesta [C] tanto.\n\nOlvi[C]dar quince [G] mil encantos [F] es mucha sen[Em]satez.\nY no [F] sé si se[G]ré sensato, [C] lo que sé es que me [C7] cuesta un rato\nHacer [F] cosas [G] sin que[C]rer.\n\nY aunque fui [F] yo quien deci[E7]dió que ya no [Am] más… [G]\nMe cuesta [F] tanto olvi[Em]darte, [Am]\nMe cuesta [F] tanto. [C]\n"
  },
  {
    "id": "me-equivocaria-otra-vez",
    "title": "Me equivocaría otra vez",
    "artist": "Fito & Fitipaldis",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "español",
      "2000s"
    ],
    "file": "canciones/me-equivocaria-otra-vez.md",
    "content": "---\ntitle: \"Me equivocaría otra vez\"\nartist: \"Fito & Fitipaldis\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"español\", \"2000s\"]\n---\n\n## Intro\n[Am] [C] [Em] [G] [Am]\n\n[Am] Se torció el camino, [C] tú ya sabes que no [Em] puedo volver. [G] [Am]\n[Am] Son cosas del destino, [C] siempre me [Em] quiere morder, [G] [Am]\nEl hori[Am]zonte se con[C]funde con un [Em] negro telón [G] [Am]\nY puede [Am] ser, [C] ¿cómo decir que se a[Em]cabó la función? [G] [Am]\n\n[Dm] Ha sido diver[G]tido, me equi[Am]vocaría otra vez,\nQui[C]siera haber que[G]rido lo que no he sa[F]bido que[C]rer\n¿Quieres bai[Dm]lar con[G]migo? [Am] Puede que te pise los pies [C] [G] [F] [C]\n\nY soña[G]ré solo [F] porque me he que[C]dao dormido, [G]\nNo voy a desper[F]tarme porque [G] salga el [Am] sol,\nYa sé llo[G]rar una [F] vez por cada [C] vez que río, [G]\nNo sé res[F]tar tu mi[G]tad a mi cora[Am]zón. [D] [F] [G] [Am]\n\n[Am] Puede ser que la res[C]puesta sea no pregun[Em]tarse por qué, [G] [Am]\nPer[Am]derse por los [C] bares donde se [Em] bebe sin sed. [G] [Am]\n[Am] Virgen de la lo[C]cura, nunca más te [Em] voy a rezar [G] [Am]\nQue me he ente[Am]rao de los pe[C]cados que me [Em] quieres quitar. [G] [Am]\n\n[Dm] Será más diver[G]tido cuando [Am] no me toque perder,\nSigo apos[C]tando al 5 [G] y cada 2 por 3 [F] sale 6. [C]\nYo baila[Dm]ría con[G]tigo, pero es [Am] que estoy sordo de un pie [C] [G] [F] [C]\n\nY soña[G]ré solo [F] porque me he que[C]dao dormido... [G]\nHa sido diver[Dm]tido... [G] [Am]\nSoñaré [G] solo [F] porque me he que[C]dado... [G] [F] [G] [Am] [D] [F] [G] [Am]\n"
  },
  {
    "id": "me-gustas-tu",
    "title": "Me gustas tú",
    "artist": "Manu Chao",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "reggae pop",
      "mestizaje",
      "latino"
    ],
    "file": "canciones/me-gustas-tu.md",
    "content": "---\ntitle: \"Me gustas tú\"\nartist: \"Manu Chao\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"reggae pop\", \"mestizaje\", \"latino\"]\n---\n\n## Intro\n[Am] [G] [Dm]\n\n(¿Qué horas son, mi corazón?)\n(Te lo dije muy clarito)\n(Permanece a la escucha)\n(12 de la noche en La Habana, Cuba)\n(11 de la noche en San Salvador, El Salv.)\n(11 de la noche en Managua, Nicaragua)\n\n[Am] Me gustan los aviones, [G] me gustas tú\n[Dm] Me gusta viajar, [Am] me gustas tú\n[Am] Me gusta la mañana, [G] me gustas tú\n[Dm] Me gusta el viento, [Am] me gustas tú\n[Am] Me gusta soñar, [G] me gustas tú\n[Dm] Me gusta la mar, [Am] me gustas tú\n\n[Am] ¿Qué voy a hacer? Je ne sais pas\n[G] ¿Qué voy a hacer? Je ne sais plus\n[Dm] ¿Qué voy a hacer? Je suis perdu\n[Am] ¿Qué horas son, mi corazón?\n\n[Am] Me gusta la moto, [G] me gustas tú\n[Dm] Me gusta correr, [Am] me gustas tú\n[Am] Me gusta la lluvia, [G] me gustas tú\n[Dm] Me gusta volver, [Am] me gustas tú\n[Am] Me gusta marihuana, [G] me gustas tú\n[Dm] Me gusta colombiana, [Am] me gustas tú\n[Am] Me gusta la montaña, [G] me gustas tú\n[Dm] Me gusta la noche [Am] (me gustas tú)\n\n[Am] ¿Qué voy a hacer? Je ne sais pas… [G] [Dm] [Am]\n\n(Doce, un minuto)\n[Am] Me gusta la cena, [G] me gustas tú\n[Dm] Me gusta la vecina, [Am] me gustas tú\n[Am] Me gusta su cocina, [G] me gustas tú\n[Dm] Me gusta camelar, [Am] me gustas tú\n[Am] Me gusta la guitarra, [G] me gustas tú\n[Dm] Me gusta el reggae, [Am] me gustas tú\n\n[Am] ¿Qué voy a hacer? Je ne sais pas… [G] [Dm] [Am]\n\n[Am] Me gusta la canela, [G] me gustas tú\n[Dm] Me gusta el fuego, [Am] me gustas tú\n[Am] Me gusta menear, [G] me gustas tú\n[Dm] Me gusta la Coruña, [Am] me gustas tú\n[Am] Me gusta Malasaña, [G] me gustas tú\n[Dm] Me gusta la castaña, [Am] me gustas tú\n[Am] Me gusta Guatemala [G] (me gustas [Dm] tú) [Am]\n"
  },
  {
    "id": "me-importas-tu",
    "title": "Me importas tú",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/me-importas-tu.md",
    "content": "---\ntitle: \"Me importas tú\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am]-[D7]-[Am]-[D7]-[G]-[Em]-[G]-[Em]\n[Am]-[D7]-[Am]-[D7]-[G] [G]-[G]-[G]\nQUE [Am] SE QUEDE EL [D7] INFINITO SIN [Em] [G] ESTRELLAS\nO QUE [Am] PIERDA EL ANCHO MAR [D7] SU [G] INMENSIDAD\nPERO EL [B7] NEGRO DE TUS OJOS QUE NO [Em] MUERA\nY EL CANELA [A] DE TU PIEL SE QUEDE IGUAL [D] (chk,chk,ch)\nSI [Am] PERDIESE EL ARCO [D7] IRIS SU [Em] [G] BELLEZA\nY LAS [Am] FLORES SU [D7] PERFUME Y SU [G] COLOR\nNO [B7] SERIA TAN INMENSA MI [Em] TRISTEZA\nCOMO [A] AQUELLA DE QUEDARME SIN TU [D] AMOR\nME IMPORTAS [Am] TU, [D7] Y TU, [Am] Y TU, Y [D7] SOLAMENTE TU, [G] Y [Em] TU, Y [G] TU\nME IMPORTAS TU, [Am] Y TU, [D7] Y TU, [Am] Y [D7] SOLAMENTE [G] TUUUUU\n[E] OJOS NEGROS, PIEL [Am] CANELA, QUE ME [A] LLEVAN A [C#] DESESPERAR\nME IMPORTAS TU, [Am] Y TU, [D7] Y TU, [Am] Y [D7] SOLAMENTE [G] TUUUUU\n[Am]-[D7]-[G]-[Em]-[Am]-[D7]-[G]\n[B7]-[Em]-[A]-[D]\n## Verso 1\nSI PERDIESE...\nME IMPORTAS...\n"
  },
  {
    "id": "me-so-mbriacato",
    "title": "Me so' 'mbriacato",
    "artist": "Mannarino",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "folk",
      "canción de autor",
      "2000s"
    ],
    "file": "canciones/me-so-mbriacato.md",
    "content": "---\ntitle: \"Me so' 'mbriacato\"\nartist: \"Mannarino\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"folk\", \"canción de autor\", \"2000s\"]\n---\n\n## Verso 1\n[E7] [Am] (4) [E7]\nQuando io sono solo con te\nSogno immerso in una tazza di the\nMa che caldo qua dentro\nMa che bello il momento\nQuando sono con te\nNon so più chi sono perché\nCrolla il pavimento\nE mi sciolgo di dentro\nQuando penso a te\nMi sento denso perché\nIo ti tengo qua dentro di me\nIo ti tengo qua dentro con me\n\n[Dm] [Am] [E7] [Am](4)\nMe so' 'mbriacato de 'na donna\nQuanto è bono l'odore della gonna\nQuanto è bono l'odore der mare\nCe vado de notte a cerca' le parole\nQuanto è bono l'odore der vento\nDentro lo sento, dentro lo sento\nQuanto è bono l'odore dell'ombra\nQuanno c'è 'r sole che sotto rimbomba\n\n[E7] [Am]\nCome rimbomba l'odore dell'ombra\nCome rimbomba, come rimbomba\nE come parte e come ritorna\nCome ritorna l'odore dell'onda\n\nQuando io sono solo con te\nIo cammino meglio perché\nLa mia schiena è più dritta\nLa mia schiena è più dritta\nQuando sono con te\nIo mangio meglio perché\nNon mi devo sfamare\nNon mi devo saziare con te\n\nMe so' 'mbriacato de 'na donna…\n"
  },
  {
    "id": "me-voy-pal-pueblo",
    "title": "Me voy pa'l pueblo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/me-voy-pal-pueblo.md",
    "content": "---\ntitle: \"Me voy pa'l pueblo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nME VOY PAL PUEBLO\nME VOY PAL [B7] [F#m] PUEBLO\nHOY ES [E] MI [C#m] DIA\nVOY [F#m] ALEGRAR TODA [B7] EL ALMA [E7] [E] MIA\nME VOY PAL [B7] [F#m] PUEBLO\nHOY ES [E] MI [C#m] DIA\nVOY [F#m] A ALEGRAR TODA [B7] EL ALMA [E7] [E] MIA\n[C#m] [G#m] [E] [B7] [A] [F#m] LARALA....\n[F#m] TANTO COMO YO [B7] TRABAJO Y NUNCA [E] PUEDO [G#m] IRME AL [C#m] VACILON\nNO SE QUE [F#m] PASA CON ESTA [B7] GUAJIRA\nQUE NO LE [E] GUSTA EL [G#m] GUATEQUE Y EL [C#] RON\nAHORA [F#] MISMO [A] LA VOY A [B7] DEJAR EN SU [E] BOHÍO [G#m] ASANDO [C#m] MAIZ\nME VOY PAL PUEBLO [F#m] A TOMARME UN [A] GARRON\nY CUANDO [E] VUELVA SE [G#m] ACABO EL [C#m] CARBON\nME VOY...\nLARA...\n[F#m] DESDE EL DIA EN QUE NOS [B7] CASAMOS HASTA LA [E] FECHA [G#m] TRABAJANDO [C#m] ESTOY\nQUIERO QUE [F#m] SEPAS QUE NO ESTOY [B7] DISPUESTO\nA [E] ENTERRARME EN [G#m] VIDA EN UN [C#] RINCON\n[F#m]             [A]               [B7]                      [E]                 [G#m]\nES LINDO EL CAMPO MUY BIEN YA LO [C#m] SE PERO PAL PUEBLO VOY ECHANDO UN PIE\nSI TU [F#m] NO VIENES [A] MEJOR ES [B7] ASI PERO NO [E] SE LO QUE [G#m] SERA DE [C#m] MI\nME VOY...\n"
  },
  {
    "id": "mediterraneo",
    "title": "Mediterráneo",
    "artist": "Joan Manuel Serrat",
    "key": "Am7",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "clásico",
      "español",
      "tuna"
    ],
    "file": "canciones/mediterraneo.md",
    "content": "---\ntitle: \"Mediterráneo\"\nartist: \"Joan Manuel Serrat\"\nkey: \"Am7\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"clásico\", \"español\", \"tuna\"]\n---\n\n## Verso 1\n6x4\n\nQui[Am7]zá porque mi [E7sus4] niñez [Am7] sigue ju[F]gando en tu [E7] playa\nY escon[Am7]dido tras las [G] cañas [C] duerme mi primer a[Am7]mor,\n[G] Llevo tu [F] luz y tu o[G]lor por donde [C] quiera que vaya,\n[E7] Y amonto[Am7]nado en tu arena [F] guardo amor, juegos y [E7] penas.\n\nYo, [Am7] que en la piel tengo el [E7sus4] sabor [Am7] amargo del [F] llanto e[E7]terno\nQue han ver[Am7]tido en ti cien [G] pueblos, [C] de Algeciras a Estam[Am7]bul,\n[G] Para que [F] pintes de a[G]zul sus largas [C] noches de invierno.\n[E7] A fuerza [Am7] de desventuras, [F] tu alma es profunda y os[Am7]cura.\n\nA tus [Dm] atardeceres [C] rojos, se acostum[E7]braron mis [Am] ojos como el recodo al camino.\n[Dm] Soy cantor, soy embus[C]tero, me gusta el [E7] juego y el [Am] vino, tengo alma de marinero.\n¡Qué le voy a ha[Dm]cer si [C] yo! [E7]\n¡Nací en el medite[Am]rráneo!\n[Dm] ¡Nací [C] en el [E7] medite[Am]rráneo!\n\nY te a[Am7]cercas y te [E7sus4] vas, [Am7] después de be[F]sar mi al[E7]dea,\nJu[Am7]gando con la ma[G]rea, [C] te vas pensando en vol[Am7]ver.\n[G] Eres co[F]mo una mu[G]jer, perfuma[C]dita de brea,\n[E7] Que se añora [Am7] y que se tiene, [F] que se conoce y se [E7] teme ¡ay!\n\nSi un [Am7] día para mi [E7sus4] mal [Am7] viene a bus[F]carme la [E7] Parca,\nEmpu[Am7]jad al mar mi [G] barca, [C] con un levante oto[Am7]ñal\n[G] Y dejad [F] que el tempo[G]ral desguace sus [C] alas blancas,\n[E7] Y a mí enter[Am7]radme sin duelo, [F] entre la playa y el [Am7] cielo.\n\nEn la [Dm] ladera de un [C] monte, más alto [E7] que el hori[Am]zonte, quiero tener buena vista.\n[Dm] Mi cuerpo será ca[C]mino, le daré [E7] verde a los [Am] pinos y amarillo a la genista,\n¡Cerca del [Dm] mar porque [C] yo! [E7]\nNací en el medite[Am]rráneo,\n[Dm] Nací [C] en el [E7] medite[Am]rráneo,\n[Dm] Nací [C] en el [E7] medite[Am]rráneo.\n"
  },
  {
    "id": "medley-di-canzoni-italiane",
    "title": "Medley di canzoni italiane",
    "artist": "Varios",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "medley",
      "clásico"
    ],
    "file": "canciones/medley-di-canzoni-italiane.md",
    "content": "---\ntitle: \"Medley di canzoni italiane\"\nartist: \"Varios\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"medley\", \"clásico\"]\n---\n\n## Verso 1\n[G] [Am] (2)/[A7] [D7]\nPenso che un sogno così non ritorni mai più\nMi dipingevo le mani e la faccia di blu,\nPoi d’improvviso venivo dal vento rapito\nE incominciavo a volare, nel cielo infinito…\n[Am7] [D7] [G] [Em] / [Am7] [D7] [G] (2)\nVolare, cantare,\nNel blu dipinto di blu, felice di stare lassù\n\n[Em] [Bm] /[B7] [Em]/ [Am] [C] [D7]\nE volavo, volavo felice, più in alto del sole,\nEd ancora più su\nMentre il mondo pian, piano spariva lontano laggiù\nUna musica dolce suonava soltanto per me\n\n[C] [G7]/ [Dm7] [G7] [C]/_[D/F#] *        *200230\nChe colpa ne ho se il cuore è uno zingaro e va\nCatene non ha, il cuore è uno zingaro e va\nFin che troverà il prato più verde che c’è\n[F7] [Em]/ [G7] [C] [G7]\nRaccoglierà le stelle su di se,\nE si fermerà, chissa, e si fermerà\n[C] [G7] [C] -[B]\nLa pioggia non bagna il nostro amore\nQuando il cielo è blu\nLa pioggia, la pioggia non esiste\nSe mi guardi tu\n[A7] [Dm] [B7] [G7]/ [C] [B7]\nButta via l’ombrello amor che non serve più,\nNon serve più, se ci sei tu.\n\n[C]_[Am]_[Dm]_[G7]\nSenti nell’aria c’è già\nLa nostra canzone d’amore che va\nCome un pensiero che sa di felicità\nSenti nel aria c’è già\nUn raggio di sole più caldo che va\nCome un sorriso che sa di felicità\n\n[C] [F] [G] [C]/ [G] [F] [G] [C] [G7]\nNon te ne andare, non mi lasciare,\nStammi vicino, non ho che te\nÈ grande il cielo che era in me, vissuto dentro,\nInsieme a te io scoprirò\nNon te ne andare, non mi lasciare,\nIl mio confine sei solo tu\nE l’ansia grande che era in me, vissuta dentro,\nIn un momento io vincerò\n\n[C] [G] [C]/ [C7] [F]/ [Dm] [A7] [Dm]/ [Am] [D7] [G]\nPiano, piano m’innamorai di te\nFu l’amore a parlarti per me\nQuella sera che il viso ti sfiorai\nSopra un libro che noi non leggemmo mai\n\n[C] [G] [C]/ [C7] [F]/ [Dm] [G] [C]/ [D7] [G]\nPiano, piano m’innamorai di te\nFu l’amore che scelse per me\nNel silenzio già pieno di magia\nParlò soltanto la tua fantasia\n\n[C] [G] [F] (3)\nIn quel giardino proibito cadeva il vestito,\nSi alzava la nostra incoscienza\nNon dirmi che adesso per fatto d’amore\nDeclina la mia trasparenza,\nIo con lei non vado più (2)\n\n[C] [G]/ [Am] [G] /[F] [A7] [Dm]\nNella mente negli occhi nel cuore\nCi sei tu, infinito amore,\nCi sei tu, ci sei tu, adesso solo tu\n[G] [Em]/ [F]                         -[G]\nScusa tanto se la vita è così,\nNon l’ho inventata io\n\n[C] [G]/ [Am] /[G] [F]/ [A7] [Dm]\nSe la voglia ti guarda negli occhi,\nTi prende per mano,\nSuccede che poi non ti accorgi nemmeno\nDi essere andato un po’ troppo lontano\n[C] [G] [Em]/ [F] [G]\nScusa tanto se la vita è così,\nCi son cascato anch’io\n\n[G] [Em]/ [C]_[G]_[D7] [G]\n(amore, amore mio)\nSei, sei la vita mia,\n(un anno non è un secolo)\nQuanta nostalgia\n(tornero)\nSenza te\n(pensami sempre, sai?)\nTornerò\n(tornerò)\nTornerò  (bis)\n\n[A] [D] [F#m7] [Em7] [A] (2)\nUn nuovo amore da scoprire\nIn fondo a questa solitudine,\nPerché diventi senza mai lo dire\nUn’instancabile abitudine\nImmaginare un nuovo amore\nChe nasca con le mani libere\nPer insegnargli a camminare e poi\nPer dargli un prato dove correre\n\n[Dm] [A7] [Dm] [A7]\nAmore, amore, amore, amore mio\nIn braccio a te me scordo ogni dolore\n[Gm]              [Dm]        [A7]       [Dm]\nVojo restà co’ te,   sinnò me moro (3)\n"
  },
  {
    "id": "menina-estas-a-janela",
    "title": "Menina estás à janela",
    "artist": "Popular",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "portugués",
      "popular",
      "tradicional"
    ],
    "file": "canciones/menina-estas-a-janela.md",
    "content": "---\ntitle: \"Menina estás à janela\"\nartist: \"Popular\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"portugués\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\nIntro: [C] [F] [G] [C] [A]- [F] [G] [C] x2\n[C] [F] [G] [C] [Am] [F]\nMenina estás à janela\nCom o teu cabelo à lua\nNão me vou daqui embora\n\n[G] [C7] [G] [C] [F]\nSem levar, sem levar, sem levar\nUma prenda tua\nUma prenda tua\n[C] [F] [G] [C] [Am] [F] [G] [C](2)\n[C] Do#d [D7]\n\n[G] [A] [D] [Bm] /[G] [A] (-[D7]) (2)\nMenina estás à janela\nCom o teu cabelo à lua\nNão me vou daqui embora\nSem levar uma prenda tua\nSem levar uma prenda tua é\nSem levar uma prenda dela\nCom o teu cabelo à lua\n\n[D] [F] [Am] [G] [C]\nMenina (pausa) estás à janela\nUma prenda dela\nCom o teu cabelo à lua\nMenina estás à janela\n\n[C] [F] [G] [C] [Am] [F] [G] [C]\n\n[C] [F] [G] [C] [Am] [F] [G] [C] (2)\nOs olhos requerem olhos\nE os corações, corações\nE os meus requerem os teus\nEm todas as ocasiões\nMenina estás à janela\nCom o teu cabelo à lua\nNão me vou daqui embora\nSem levar uma prenda tua\n"
  },
  {
    "id": "mentira",
    "title": "Mentira",
    "artist": "Manu Chao",
    "key": "Em",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "mestizaje",
      "bolero",
      "latino"
    ],
    "file": "canciones/mentira.md",
    "content": "---\ntitle: \"Mentira\"\nartist: \"Manu Chao\"\nkey: \"Em\"\ncapo: 2\ntempo: 100\ntags: [\"mestizaje\", \"bolero\", \"latino\"]\n---\n\n## Verso 1\n[Em] Mentira lo que dice, [Bm] mentira lo que da\n[Em] Mentira lo que hace, [Bm] mentira lo que va, [Em] la mentira\n[Em] Mentira, la mentira, [Bm] mentira la verdad\n[Em] Mentira lo que cuece [Bm] bajo la oscuridad, [Em] mentira, mentira, la mentira\n[Em] Mentira el amor, [Bm] mentira el sabor\n[Em] Mentira la que manda, [Bm] mentira comanda, [Em] mentira, mentira, la mentira\n[Em] Mentira la tristeza, [Bm] cuando empieza\n[Em] Mentira, no se va, [Bm] mentira, [Em] mentira, la mentira\n[Em] Mentira no se borra, [Bm] mentira no se olvida, [Em] mentira, la mentira\n[Em] Mentira cuando llega, [Bm] mentira nunca se va\n[Em] Mentira la mentira, [Bm] mentira la ver[Em]dad\n\n[Em] Todo es mentira en este [Bm] mundo\n[Em] Todo es mentira, la ver[Bm]dad\n[Em] \"Todo es mentira\", yo me [Bm] digo\n[Em] Todo es mentira, ¿por qué se[Bm]rá? [Em]\n\n[Em] La mentira, [Bm] mentira, la men[Em]tira\n\n[Em] No sé si el corazón [D] peca, llorona\n[C] En aras de un tierno a[B7]mor\n[Em] Te quiero más que a mi [D] vida, llorona\n¿Qué [C] más quieres? ¿Quieres [B7] más?\n[Em] Te quiero más que a mi [D] vida, llorona\n¿Qué [C] más quieres? ¿Quieres [B7] más? [Em]\n"
  },
  {
    "id": "merceditas",
    "title": "Merceditas",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/merceditas.md",
    "content": "---\ntitle: \"Merceditas\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[A] m dism. - [D] 7ª - [G] – [C] dism. – [A] m dism.- [B] 7ª - [E] m / [E] 7ª-\nla m dism.re 7ªSol\nQue dulce encato tienen tus recuerdos, Merceditas,\nDo dism.      la m dism.         Si 7ª           Mi m / Mi 7ª\naromada florecita, amor mío de una vez.\nla m dism.re 7ªSol\nLa conocí en el campo, allá muy lejos, una tarde,\nDo dism.      la m dism.         Si 7ª           Mi m\ndonde crecen los trigales, provincia de Santa Fe.\nAsí nació [B] nuestro querer, con ilusión, [E] con mucha fe,\npero no sé [B] por qué la flor se marchito [E] y muriendo fue.\nY amándola [B] con loco amor, así llegué [E] a comprender\nlo que es sufrir, [B] lo que es querer, porque [E] le di mi corazón.\nComo una queja errante, en la campiña va flotando\nel  eco vago de mi canto recordando aquel amor.\nPero a pesar del tiempo transcurrido, es Merceditas\nla leyenda que palpita en mi nostálgica canción.\nAsí nació nuestro querer, con ilusión, con mucha fe,\npero no sé por qué la flor se marchito y muriendo fue.\nY amándola con loco amor, así llegué a comprender\nlo que es sufrir, [B] lo que es querer, [B] [C] porque [E] le di mi corazón.\nLa m dism.Do dism.\n"
  },
  {
    "id": "mes-s-afti-ti-varka",
    "title": "Mes s'afti ti varka (Μες σ'αυτή τη βάρκα)",
    "artist": "Popular",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "griego",
      "clásico",
      "60s"
    ],
    "file": "canciones/mes-s-afti-ti-varka.md",
    "content": "---\ntitle: \"Mes s'afti ti varka (Μες σ'αυτή τη βάρκα)\"\nartist: \"Popular\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"griego\", \"clásico\", \"60s\"]\n---\n\n> “24\n\n## Verso 1\n[Em]                           [B7]           [Em]\nΜες σ' αυτή τη βάρκα είμαι μοναχή\n[Em]                              [B7]                [Em]\nΚι έχω συντροφιά μου, κάτασπρο πουλί\n\n[Bm]\nΣημάδι ρίχνω στο γιαλό,\n[F#]                  [Bm]\nΜα πώς να σου το πω\n[Bm]\nΕίσαι ένα αστέρι μακρινό,\n[F#]       [Bm]\nΤη νύχτα σε φιλώ\n\nλα λα λα λα\n\nΜπλέκω τα μαλλιά μου μ' άστρα και βροχή\n\nΚαι στα όνειρά μου κάνω προσευχή\n\n[Bm]\nΣημάδι ρίχνω στο γιαλό,\n[F#]                  [Bm]\nΜα πώς να σου το πω\n[Bm]\nΕίσαι ένα αστέρι μακρινό,\n[F#]       [B7]\nΤη νύχτα σε φιλώ\n\nΘέλω να φυτέψω πεύκο λυγερό\n\nΓια να μεγαλώσει και να το χαρώ\n\n[Bm]\nΣημάδι ρίχνω στο γιαλό,\n[F#]                  [Bm]\nΜα πώς να σου το πω\n[Bm]\nΕίσαι ένα αστέρι μακρινό,\n[F#]       [B7]\nΤη νύχτα σε φιλώ\n"
  },
  {
    "id": "mesa-sou",
    "title": "Mesa sou (Μέσα σου)",
    "artist": "Stavento",
    "key": "Em",
    "capo": 3,
    "tempo": 100,
    "tags": [
      "griego",
      "pop",
      "2000s"
    ],
    "file": "canciones/mesa-sou.md",
    "content": "---\ntitle: \"Mesa sou (Μέσα σου)\"\nartist: \"Stavento\"\nkey: \"Em\"\ncapo: 3\ntempo: 100\ntags: [\"griego\", \"pop\", \"2000s\"]\n---\n\n## Verso 1\n[Em]\n> #3\nΜέσα σου μία στιγμή αν ζούσα\n[Am]          [C]\nΤίποτα άλλο δε, θα σου ζητούσα\n[Em]\nΤίποτα άλλο δε θα λαχταρούσα\n[Am]                 [C]\nΜέσα σου μία στιγμή να ζούσα. (2)\n"
  },
  {
    "id": "meu-querido-meu-velho-meu-amigo",
    "title": "Meu querido, meu velho, meu amigo",
    "artist": "Roberto Carlos",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "portugués",
      "balada",
      "clásico"
    ],
    "file": "canciones/meu-querido-meu-velho-meu-amigo.md",
    "content": "---\ntitle: \"Meu querido, meu velho, meu amigo\"\nartist: \"Roberto Carlos\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"portugués\", \"balada\", \"clásico\"]\n---\n\n## Verso 1\n[Am] [E7] [Am](2) [Am]\n(R. Carlos)\n> *\n[Am] [E7] [Am] [A7] [Dm] [Am] [E7] [Am]\nEsses seus cabelos brancos, bonitos\nEsse olhar cansado, profundo\nMe dizendo coisas num grito\nMe ensinando tanto do mundo\nE esses passos lentos de agora\nCaminhando sempre comigo\nJá correram tanto na vida\nMeu querido, meu velho, meu amigo\n\nSua vida cheia de histórias\nE essas rugas marcadas pelo tempo\nLembranças de antigas vitórias\nOu lágrimas choradas ao vento\nSua voz macia me acalma\nE me diz muito mais do que eu digo\nMe calando fundo na alma\nMeu querido, meu velho, meu amigo\n> *\nSeu passado vive presente\nNas experiências contidas\nNesse coração consciente\nDa beleza das coisas da vida\nSeu sorriso franco me anima\nSeu conselho certo me ensina\nBeijo suas mãos e lhe digo\nMeu querido, meu velho, meu amigo\n\n[E7] [Am] (2)\nEu já lhe falei de tudo,\nMas tudo isso é pouco\nDiante do que sinto\n\n[Dm] [Am] [E7] [Am]\nOlhando seus cabelos tão bonitos\nBeijo suas mãos e digo\nMeu querido, meu velho, meu amigo (4)\n\n> *am 424053 Mi7 535352 lam\n"
  },
  {
    "id": "mi-buen-amor",
    "title": "Mi buen amor",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/mi-buen-amor.md",
    "content": "---\ntitle: \"Mi buen amor\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D], [F#7], [Bm], [A], [G], [E], [A], [A7] (bis).\nHay [D] amores que se [F#7] esfuman con [Bm] los añooos\nHay [B7] amores cuya llaaama [Em] sigue viva\nLos [F#] incieeer-tos que [F#7] son rooosa [Bm] y son espina\nY hay [G] amoreees de [E7] los buenooos [A7] como túuuu.\n## Verso 1\nHay amores que se siembran y floreceeen\nHay amoreees que termiiinan en sequía\nLos que traeeen desengaaaños en la vida\nY hay amoreees de los buenooos como tú.\nMi [F#] amor, mi buen [F#7] amor, mi [Bm] deliiiirio,\nNo [E] pretendas que te [E7] olviiide así [A7] no más,\n[D] Queee tu-a-mor-fue [F#7] maaar [Bm] cuando [Am] [A#m] sediento\nMe [Am] arrimé a tu [D7] puerto a [G] descansar.\nQueee tu amor, [Gm] amor, sólo el que un [B7] [D] día,\nEn tu pecho, vida [Em] mía, me [A7] dio la [D] felicidad.\nHay amoreees que nos llevaaan al abismo,\nHay amores que jamáaas se nos olvidan,\nLos que daaan toda ternuuura y fantasía,\nSon amoreees de los buenooos como tú.\nMi amor, mi dulce amor, mi delirio,\nNo pretendas que sea poco mi penar\nQue tu amor fue luz de pleno día\nCuando todo era oscuridad,\nQueee tu amor, amor, sólo el que un día,\nEn tu pecho, vida mía, me dio la felicidad.\nMIS NOCHES SIN TI.\n"
  },
  {
    "id": "mi-tierra",
    "title": "Mi tierra",
    "artist": "Gloria Estefan",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "son cubano",
      "pop latino",
      "90s"
    ],
    "file": "canciones/mi-tierra.md",
    "content": "---\ntitle: \"Mi tierra\"\nartist: \"Gloria Estefan\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"son cubano\", \"pop latino\", \"90s\"]\n---\n\n## Intro\n[Dm] [A] [Gm] [Dm] [A] [Dm]\n\n[Dm] De mi tierra bella, de mi tierra [A] santa,\nOigo ese grito de los tam[Gm]bores\nY los timbales al cumban[Dm]char,\nEse pregón que canta un her[A]mano\nQue de su tierra vive le[Gm]jano,\nY que el recuerdo le hace llo[Dm]rar.\n\n[Gm] Una canción que vive ento[Dm]nando,\nDe su do[A]lor, de su propio [Dm] llanto\nY se le es[Gm]cucha pe[A]nar:\n\n[Dm] La tierra te duele, [A] la tierra te da\nEn [Gm] medio del alma cuando [A] tú no es[Dm]tás.\n[Dm] La tierra te empuja de [A] raíz y cal,\nLa [Gm] tierra suspira si [A] no te ve [Dm] más\n\nLa [Dm] tierra donde na[A]ciste no la [Gm] puedes olvidar\nPorque [Dm] tiene tus raíces y lo [A] que dejas a[Dm]trás\n\n[Dm] La tierra te duele, [A] la tierra te da\nEn [Gm] medio del alma cuando [A] tú no es[Dm]tás.\n\n[Dm] Siguen los pregones, la melanco[A]lía\nY cada noche junto a la [Gm] luna\nSigue el guajiro entonando el [Dm] son\nY cada calle que va a mi [A] pueblo\nTiene un quejido, tiene un la[Gm]mento,\nTiene nostalgia, como su [Dm] voz.\nEsa can[Gm]ción que sigue entonando\nPorque la [Dm] sangre sigue llegando\nCon más [A] fuerza al cora[Dm]zón.\n\n[Dm] La tierra te duele, [A] la tierra te da\nEn [Gm] medio del alma cuando [A] tú no es[Dm]tás.\n[Dm] La tierra te empuja de [A] raíz y cal,\nLa [Gm] tierra suspira si [A] no te ve [Dm] más\n"
  },
  {
    "id": "mi-viejo-san-juan",
    "title": "Mi viejo San Juan",
    "artist": "Noel Estrada",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "puerto rico",
      "clásico",
      "tuna",
      "español"
    ],
    "file": "canciones/mi-viejo-san-juan.md",
    "content": "---\ntitle: \"Mi viejo San Juan\"\nartist: \"Noel Estrada\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"puerto rico\", \"clásico\", \"tuna\", \"español\"]\n---\n\n## Intro\n[E] [A] [B7] [E] [C#m] [F#m] [B7] [E] [B7]\n\nEn mi [E] viejo San Juan cuántos sueños for[B7]jé en mis años de infancia,\nMi primera ilusión y mis cuitas de a[E]mor son recuerdos del alma.\nUna [E7] tarde partí hacia extraña na[A]ción pues lo quiso el des[Am]tino,\nPero mi cora[E]zón se que[C#m]dó junto al [F#m] mar, en mi [B7] viejo San [E] Juan.\n\nA[B7]diós, (adiós, a[E]diós)\nBoriquen que[B7]rido, (la tierra del a[E]mor)\nA[B7]diós, (adiós, a[E]diós)\nMi diosa del [B7] mar. (la reina del pal[E]mar)\n\nMe [E7] voy, (yo ya me [A] voy)\nPero un [Am] día volveré, a bus[E]car mi que[C#m]rer,\nA so[F#m]ñar otra [B7] vez en mi viejo San [E] Juan.\n\n[E] [A] [B7] [E] [C#m] [F#m] [B7] [E] [B7]\n\nPero el [E] tiempo pasó y el destino bur[B7]ló mi terrible nostalgia,\nY no pude vol[B7]ver al San Juan que yo a[E]mé, pedacito de [E] patria.\nMi ca[E7]bello blanqueó, ya mi vida se [A] va, ya la muerte me [Am] llama,\nY no quiero mo[E]rir ale[C#m]jado de [F#m] ti, Puerto [B7] Rico del [E] alma.\n"
  },
  {
    "id": "mia",
    "title": "Mía",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/mia.md",
    "content": "---\ntitle: \"Mía\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Estribillo\nMía, aunque tú vayas por otro camino\ny que jamás nos ayude el destino,\nnunca te olvides, sigues siendo mía.\nMía aunque con otro contemples la noche\ny de alegría hagas un derroche,\nnunca te olvides, sigues siendo mía, mía.\nMí porque jamás dejarás de nombrarme\ny cuando duermas habrás de soñarme\nhasta tú misma dirás que eres mía\nMía aunque mañana te liguen otros lazos\nno habrá quién sepa llorar en tus brazos\nnunca te olvides, sigues siendo mía, mía.\n(Solista)\nMía porque jamás dejarás de nombrarme\ny cuando duermas habrás de soñarme\nhasta tú misma dirás que eres mía\n## Estribillo\nMía aunque mañana te liguen otros lazos\nno habrá quién sepa llorar en tus brazos\nnunca te olvides, sigues siendo mía, mía, mía.\nMI BUEN AMOR\n"
  },
  {
    "id": "michelle",
    "title": "Michelle",
    "artist": "The Beatles",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "balada",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/michelle.md",
    "content": "---\ntitle: \"Michelle\"\nartist: \"The Beatles\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"balada\", \"60s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[E] [Am7] [D] [Dbdim] [B7]\n\n## Verso 1\n[E] Michelle, [Am7] ma belle,\n[D] These are words that [Dbdim] go together [B7] well, my Mi[E]chelle.\n[E] Michelle, [Am7] ma belle,\n[D] Sont des mots qui [Dbdim] vont très bien en[B7]semble, très bien en[E]semble.\n\n[Em] I love you, I love you, [G] I love [C] you, [B7] that's all I want to [Em] say [Am]\nUntil I [Em] find a [G] way [Em7] [Em6]\nI will [Am] say the only words I know that [B7] you'll understand.\n\n[E] Michelle, [Am7] ma belle,\n[D] Sont des mots qui [Dbdim] vont très bien en[B7]semble, très bien en[E]semble.\n\n[Em] I need to, I need to, [G] I need [C] to, [B7] I need to make you [Em] see [Am]\nOh, what you [Em] mean to [G] me [Em7] [Em6]\nUntil I [Am] do, I'm hoping you will know what I [B7] mean, I love you.\n\n[E] Michelle, [Am7] ma belle,\n[D] Sont des mots qui [Dbdim] vont très bien en[B7]semble, très bien en[E]semble.\n\n[Em] I want you, I want you, [G] I want [C] you, [B7] I think you know by [Em] now [Am]\nI'll get to [Em] you some[G]how [Em7] [Em6]\nUntil I [Am] do, I'm telling you, so you'll under[B7]stand.\n\n[E] Michelle, [Am7] ma belle,\n[D] Sont des mots qui [Dbdim] vont très bien en[B7]semble, très bien en[E]semble.\nAnd I will [Am] say the only words I know that [B7] you'll understand, my Mi[E]chelle.\n"
  },
  {
    "id": "mil-calles-llevan-hacia-ti",
    "title": "Mil calles llevan hacia ti",
    "artist": "La Guardia",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "español",
      "80s"
    ],
    "file": "canciones/mil-calles-llevan-hacia-ti.md",
    "content": "---\ntitle: \"Mil calles llevan hacia ti\"\nartist: \"La Guardia\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"español\", \"80s\"]\n---\n\n## Intro\n[C] [F] [G] [C] [Am] [Dm] [G] [C]\n\n[C] Mil calles llevan hacia [F] ti y no [G] sé cuál he de se[C]guir\n[Am] No tengo tiempo que per[Dm]der y ya se [G] va el último [C] tren\n[C] Quizás mostrándote una [F] flor o ha[G]cer que pierdas el ti[C]món\n[Am] Poner tu nombre en la pa[Dm]red o a[G]marte cada atarde[C]cer\n\n[G] Puedo perderme en el alco[C]hol [G] y dibujar un cora[C]zón\n[E7] Fingir que existe alguien [F] más que a[G]hora ocupa tu lu[C]gar\n\n[C] Si quieres hoy, puedes ve[F]nir, hay una [G] fiesta para [C] ti\n[Am] A tu ventana trepa[Dm]ré, si no la [G] cierras esta [C] vez\n[C] Ese perfume de mu[F]jer, me lleva[G]rá hasta dónde es[C]tés\n[Am] En una obscura habita[Dm]ción o en la gua[G]rida del le[C]ón\n\n[G] Puedo perderme en el alco[C]hol [G] y dibujar un cora[C]zón\n[E7] Fingir que existe alguien [F] más que a[G]hora ocupa tu lu[C]gar\n\n[C] Mil calles llevan hacia [F] ti, y [G] sé, que tengo que ele[C]gir\n[Am] Mil calles lleva hacia [Dm] ti y qué ca[G]mino he de se[C]guir. (BIS)\n\n[G] [C] [D] [G] [Em] [Am] [D] [G] [C] [D] [G]\n"
  },
  {
    "id": "mil-horas",
    "title": "Mil Horas",
    "artist": "Los Abuelos de la Nada",
    "key": "Gm",
    "capo": 0,
    "tempo": 118,
    "tags": [
      "rock",
      "pop",
      "argentina",
      "80s"
    ],
    "file": "canciones/mil-horas.md",
    "content": "---\ntitle: \"Mil Horas\"\nartist: \"Los Abuelos de la Nada\"\nkey: \"Gm\"\ncapo: 0\ntempo: 118\ntags: [\"rock\", \"pop\", \"argentina\", \"80s\"]\n---\n\n## Intro\n[Gm] [Dm] [Gm] [Dm]\n\n## Verso 1\n[Gm] Hace frío y estoy lejos de [Dm] casa, [Gm]\nHace tiempo que estoy sentado sobre esta [Dm] piedra, [Gm]\n[Eb] Yo me pregunto: ¿para qué sirven las [Dm] guerras? [C7]\n\n## Verso 2\n[Gm] Tengo un cohete en el panta[C7]lón,\n[Gm] Y vos estás tan [C7] fría\n[Gm] Como la nieve a mi alrededor,\n[Gm] Vos estás tan blanca que yo no sé qué ha[Eb]cer.\n\n## Coro\n[Gm] La otra noche te esperé bajo la lluvia\n[Cm] Dos horas, [Dm] mil horas, como un [Eb] perro.\n[Gm] Y cuando llegaste me miraste y me dijiste:\n[Cm] \"Loco, estás mo[Dm]jado, ya no te [Eb] quiero\".\n\n## Puente\n[Cm] En el circo [Dm] vos ya sos una es[Gm]trella,\n[Cm] Una estrella [Dm] roja que todos se la ima[Gm]ginan.\n[Cm] Si te pre[Dm]guntan, vos no me cono[C7]cías, no, no...\n\n## Verso 3\n[Gm] Tengo un cohete en el panta[C7]lón,\n[Gm] Y vos estás tan [C7] fría\n[Gm] Como la nieve a mi alrededor,\n[Gm] Vos estás tan blanca que yo no sé qué ha[Eb]cer.\n\n## Coro Final\n[Gm] La otra noche te esperé bajo la lluvia\n[Cm] Dos horas, [Dm] mil horas, como un [Eb] perro.\n[Gm] Y cuando llegaste me miraste y me dijiste:\n[Cm] \"Loco, estás mo[Dm]jado, ya no te [Eb] quiero\"... [Gm]\n"
  },
  {
    "id": "mis-noches-sin-ti",
    "title": "Mis noches sin ti",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/mis-noches-sin-ti.md",
    "content": "---\ntitle: \"Mis noches sin ti\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[G] Sufro al pensar que el [Bm] destino logro [D7] [Am] separarnos\nguardo tan bellos [Am] recuerdos [D7] que [D7] no [G] olvidare.\nSueños que juntas [Dm] forjaron [Dm] tu alma y la [Cm] [C] mi-i-i-a\ny las [G] horas de [E7] dicha [Am] infinita\nque añoro en mi [D7] canto y que no han de [G] volver.\n## Verso 1\nHoy que en mi vida tan solo quedo tu recuerdo\nsiento en mis labios tus besos que saben a miel.\nTu cabellera sedosa acaricio en mis sue-e-e-ños\ny me estrechan tus brazos amantes\nal arrullo [D7] suave del amor [G] de [B7] [B7] ayer.\n[Em] Mi corazón en [B7] tinieblas te busca con [D7] [Em] ansia.\n[G] Rezo [D7] tu nombre pidiendo [G] que [Dm] vuelvas [Dm] a [G7] [G7] mi\n[C] porque sin ti ya ni el [Cm] sol ilumina mis [G] días\ny al llegar [E7] la [Am] aurora\nme encuentro [D7] llorando mis noches [G] sin ti.\nMi corazón en tinieblas te busca con ansia.\nRezo tu nombre pidiendo que vuelvas a mi\nporque sin ti ya ni el sol ilumina mis días\ny al llegar la aurora\nme encuentro llorando mis noches sin ti\n"
  },
  {
    "id": "moliendo-cafe",
    "title": "Moliendo café",
    "artist": "Hugo Blanco",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ritmo orquídea",
      "venezolano",
      "clásico",
      "tuna",
      "español"
    ],
    "file": "canciones/moliendo-cafe.md",
    "content": "---\ntitle: \"Moliendo café\"\nartist: \"Hugo Blanco\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"ritmo orquídea\", \"venezolano\", \"clásico\", \"tuna\", \"español\"]\n---\n\n## Intro\n[Am] [Dm] [Am] [E7] [Am]\n\n## Verso 1\n[Am] Cuando la tarde languidece renacen las sombras,\nY en su quietud los cafetales vuelven a sen[E7]tir\nEsa triste canción de amor de la vieja molienda,\nQue en el letargo de la noche parece ge[Am]mir.\n\n[Am] Esa triste canción de amor de la vieja molienda,\nQue en el letargo de la noche parece ge[E7]mir.\n\n## Coro\nUna [Dm] pena de amor y una tris[Am]teza,\nLleva el [E7] zambo Manuel, en su amar[Am]gura\nPasa incan[Dm]sable la noche mo[Am]liendo café,\nPasa incan[E7]sable la noche mo[Am]liendo café.\n"
  },
  {
    "id": "mon-amour",
    "title": "Mon amour",
    "artist": "Zzoilo & Aitana",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "indie pop",
      "español"
    ],
    "file": "canciones/mon-amour.md",
    "content": "---\ntitle: \"Mon amour\"\nartist: \"Zzoilo & Aitana\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"indie pop\", \"español\"]\n---\n\n## Verso 1\nMon amour, je t’aime…\n[C] [E] [Am] [F]\nTe juro que volé\n\nEs que me [C] encantas tanto\nSi me [E] miras mientras canto\nSe me [Am] pone cara tont@\nNiña, [F] tú me tienes loc@\nY es que me [C] gustas, no sé cuánto\nMás que el [E] olor a café cuando me levanto\nCon[Am]tigo no hace falta dinero en el banco\nCon[F]tigo veo Paris desde todo lo alto\nDe la [C] Torre Eiffel, que se está muy bien\nMon a[E]mour, je t'aime\nParece un cli[Am]ché pero no lo es\nContigo a[F]prendí lo que es vivir\nPero ya lo [C] ves, ah, ah, ah\nSomos in[E]creíbles, somos in[Am]creíbles… [F]\n\n[C] Son las seis de la mañana y me da igual\n[E] Voy a salir a la calle, voy a ponerme a gritar\n[Am] Voy a gritar que te quiero,\n[F] Que te quiero de verdad\nCon esa [C] sonrisa puesta\nDe verdad [E] que no me cuesta\nPensar en [Am] ti cuando me acuesto\nPero Ai[F]tana, no imagines el resto\nQue si no, no queda bonito esto.\n\n[C] Voy a ir directo a ti\n[E] Voy a mirarte a los ojos, no te voy a mentir\n[Am] Y como dos niños chicos, te pediré salir\n[F] Esperando un \"sí\", esperando un kiss\n\nY es que me [C] encantas tanto\nSi me [E] miras mientras canto\nSe me [Am] pone cara tonto\nNiña, [F] tú me tienes loco\nY es que me [C] gustas, no sé cuánto\n\"Gogoko [E] zaitut\" como dirían los vascos\nSi [Am] quieres te lo digo hasta en portugués,\n[F] “Eu gosto de você”\nSe me para[C]liza el cuerpo cuando vas a besarme\nMe a[E]cuerdo de ti cuando voy a maquillarme\nCan[Am]tando en los conciertos,\nTe ima[F]gino delante,\nSiendo el más ele[C]gante,\nSiendo el más impor[E]tante\n\n[C] Voy a ir directo a ti\n[E] Voy a mirarte a los ojos, no te voy a mentir\n[Am] Y como dos niños chicos, te pediré salir\n[F] Esperando un \"sí\", esperando un kiss\n\nY es que me [C] encantas tanto\nSi me [E] miras mientras canto\nSe me [Am] pone cara tont@\nNiña, [F] tú me tienes loc@\nY es que me [C] gustas, no sé cuánto\nMás que el [E] olor a café cuando me levanto\nCon[Am]tigo no hace falta dinero en el banco\nCon[F]tigo veo París desde todo lo alto.\nCuando [C] salgo de grabar,\nSolo [E] quiero ir a buscarte\nMe da i[Am]gual Madrid o París,\nSolo con[F]tigo escaparme\nMon amour, s'il vous plaît, vámonos de aquí\n\n[C] Grabando con Aitana, ya pensando en buscarte\n[E] Y yo en cruzar el charco, pa poder ir a verte\n[Am] No importa el idioma, solo quiero cantarte\n[F] Mon amour, amore mio, solo quiero comerte\n\n[F] Cuando te veo, mamá, [G] como un formula one\nPaso de [C] cero a cien, contigo implosio[E7]né\nDe ti me envene[F]né, yo ya no [G] sé qué hacer\nMe abra[C]zaste y volé, [E7]\n\nPues nos vamos…\nAdiós\n"
  },
  {
    "id": "moonlight-shadow",
    "title": "Moonlight Shadow",
    "artist": "Mike Oldfield",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk rock",
      "pop",
      "80s",
      "classic",
      "inglés"
    ],
    "file": "canciones/moonlight-shadow.md",
    "content": "---\ntitle: \"Moonlight Shadow\"\nartist: \"Mike Oldfield\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"folk rock\", \"pop\", \"80s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[Dm] [A#] [C] [F] [C]\n\n## Verso 1\nThe [Dm] last time ever she [A#] saw him\n[C] Carried away by a [F] moonlight [C] shadow\nHe [Dm] passed on worried and [A#] warning\n[C] Carried away by a [F] moonlight [C] shadow.\n\n[F] Lost in a riddle that [C] Saturday night,\n[Dm] Far a[A#]way on the [C] other side\nHe was [F] caught in the middle of a [C] desperate fight\nAnd [Dm] she couldn’t [A#] find how to [C] push through.\n\nThe [Dm] trees that whisper in the [A#] evening,\n[C] Carried away by a [F] moonlight [C] shadow\n[Dm] Sing a song of sorrow and [A#] grieving\n[C] Carried away by a [F] moonlight [C] shadow.\n\n[F] All she saw was the [C] silhouette of a gun\n[Dm] Far a[A#]way on the [C] other side\nHe was [F] shot six times by a [C] man on the run,\nAnd [Dm] she couldn’t [A#] find how to [C] push through.\n\n[C] I stay, [F] I pray [A#] see you in [C] heaven far away\n[C] I stay, [F] I pray [A#] see you in [C] heaven one day\n\n[Dm] Four a.m. in the [A#] morning\n[C] Carried away by a [F] moonlight [C] shadow\nI [Dm] watch your vision [A#] forming\n[C] Carried away by a [F] moonlight [C] shadow.\n\n[F] The stars move slowly in a [C] silvery light\n[Dm] Far a[A#]way on the [C] other side\n[F] Will you come to talk to [C] me this night\nBut [Dm] she couldn’t [A#] find how to [C] push through.\n\n[C] I stay, [F] I pray [A#] see you in [C] heaven far away\n[C] I stay, [F] I pray [A#] see you in [C] heaven one day\n\n[F] Caught in the middle of a [C] hundred and five\nThe [Dm] night was [A#] heavy and the [C] air was alive\nBut [Dm] she couldn’t [A#] find how to [C] push through\n[F] Far away on the [C] other side\nBut [Dm] she couldn’t [A#] find how to [C] push through [F]\n"
  },
  {
    "id": "motivo",
    "title": "Motivo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Bm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/motivo.md",
    "content": "---\ntitle: \"Motivo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Bm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[Dm]-[A]-[F#m]-[Bm]-[E] (bis)\nUNA [A] ROSA [Bm] PINTADA DE [C#] AZUL\nES [C] UN [E] [Bm] MOTIVO,\nY UNA [Bm] SIMPLE ESTRELLITA DE [E] MAR\nES [A] UN [E] [Bm] [F#m] MOTIVO.\nESCRIBIR [A] UN [Bm] POEMA ES [C#m] FACIL\nSI [C] EXISTE UN [E] [Bm] MOTIVO,\nY HASTA PUEDES CREAR [Bm] MUNDOS NUEVOS\n## Verso 1\nREm6,9-MI\nEN LA FANTASIA.\nUNOS [A] OJOS [Bm] BAÑADOS DE [C#] LUZ\nSON [Cm] UN [E] [Bm] MOTIVO,\nY UNOS [C#] LABIOS QUERIENDO [C#] BESAR\nSON UN [A] MOTIVO.\nY ME [D] QUEDO MIRANDOTE A [Dm] TI,\n[A] ENCONTRANDOTE TANTOS [F#m] MOTIVOS;\nYO [Bm] CONCLUYO\nQUE [E] MI MOTIVO MEJOR [A] ERES [E] [Bm] [F#m] TU.\n[F#m] [A] [Dm] [D] Y [Bm] UNOS [Dm] [D] [E] OJOS...\nMI                               LA7M-DO,9+-LA7M\n....QUE MI MOTIVO MEJOR ERES TU.\n"
  },
  {
    "id": "muchachita-sabanera",
    "title": "Muchachita sabanera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/muchachita-sabanera.md",
    "content": "---\ntitle: \"Muchachita sabanera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am]-[Em]-[B7]-[Em]-[E]-[Am]-[Em]-[B7]-[Em]\nDEL HORIZONTE A LA [Em] PALMA SE OYE UN CANTO DE [B7] CIGARRAS\nEL CANTAR DE UNA GUITARRA LLEVA FLORES EN EL [Em] ALMA\nDEL HORIZONTE A LA [Em] PALMA SE OYE UN CANTO DE [B7] CIGARRAS\nEL CANTAR DE UNA GUITARRA LLEVA FLORES EN EL [E] [Em] ALMA\nVAMOS [Am] QUERIDA Y [D] ASÓMATE A LA [G] VENTANA\n[C] PARA QUE CUENTES [B7] MAÑANA COMO FUE MI [E] [Em] DESPEDIDA\nVAMOS [Am] QUERIDA Y [D] ASÓMATE A LA [G] VENTANA\n[C] PARA QUE CUENTES [B7] MAÑANA COMO FUE MI [E] [Em] DESPEDIDA\n## Instrumental\n[Am]-[D]-[G]-[B7]-[Em]-[Am]-[D]-[G]-[B7]-[Em]\nLAS ESPIGAS VAN [Em] JUGANDO CON EL PERFIL DE TU [B7] SOMBRA\nLLEVAN POR EL MISMO RUMBO CABALLO Y LUNA [Em] REDONDA\nLAS ESPIGAS VAN [Em] JUGANDO CON EL PERFIL DE TU [B7] SOMBRA\nLLEVAN POR EL MISMO RUMBO CABALLO Y LUNA [E] [Em] REDONDA\nYO NO TE [Am] CAMBIO [D] MUCHACHITA [G] SABANERA\n[C] NI POR LA LUZ DE [B7] LA LUNA NI POR LA DE LAS [E] [Em] ESTRELLAS\nYO NO TE [Am] CAMBIO [D] MUCHACHITA [G] SABANERA\n[C] NI POR LA LUZ [B7] DE LA LUNA NI POR LA DE LAS [E] [Em] ESTRELLAS\n## Instrumental\n[Am]-[D]-[G]-[B7]-[Em]-[Am]-[D]-[G]-[B7]-[Em]\n"
  },
  {
    "id": "mucho-mejor",
    "title": "Mucho mejor",
    "artist": "Los Rodríguez",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "español",
      "90s"
    ],
    "file": "canciones/mucho-mejor.md",
    "content": "---\ntitle: \"Mucho mejor\"\nartist: \"Los Rodríguez\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"español\", \"90s\"]\n---\n## Intro\n[G] [C] [D] [G]\n\n[G] Uy uy uh (4) [C] Ah ah ah (2) [D] Uy, uy, uy, uy, uy, [G] uh ah\n\n[G] Hace calor, [F] hace calor, [C] yo estaba esperando que [D] cantes mi can[G]ción\n[G] Y que abras esa bo[F]tella y brin[C]demos por ella, y ha[D]gamos el amor en el bal[G]cón\n[G] Mi corazón, [F] mi corazón, es un [C] músculo sano pero [D] necesita ac[G]ción\n[G] Dame paz y dame [F] guerra y un [C] dulce colocón, y [D] yo te entregaré lo me[G]jor.\n[C] Ah ah ah, [D] ah ah ah, [G] dulce como el vino, salada como el mar\n[C] Princesa y vaga[D]bunda, garganta pro[G]funda, sálvame de esta soledad (BIS)\n\n[G] Hace calor, [F] hace calor, [C] ella tiene la receta para [D] estar mucho me[G]jor\n[G] Sin truco, sin [F] prisa, me en[C]trega su sonrisa como una [D] sacerdotisa del a[G]mor\n[G] Luna de miel, [F] luna de papel, [C] luna llena, piel canela, dame [D] noches de pla[G]cer\nA [G] veces estoy mal, a [F] veces estoy bien, te da[C]ré mi corazón para que [D] juegues con [G] él\n[C] Ah ah ah, [D] ah ah ah, [G] podrían acusarme, ella es menor de edad\n[C] Iremos a un ho[D]tel, iremos a ce[G]nar, pero nunca iremos juntos al altar\n\n[G] Uy uy uh (4) [C] Ah ah ah (2) [D] Uy (5) [G] Uh ah (2)\n"
  },
  {
    "id": "mujer-contra-mujer",
    "title": "Mujer contra mujer",
    "artist": "Mecano",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "80s"
    ],
    "file": "canciones/mujer-contra-mujer.md",
    "content": "---\ntitle: \"Mujer contra mujer\"\nartist: \"Mecano\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"80s\"]\n---\n## Verso 1\nYo soy uno de esos amantes\n\n[G] Nada tienen de espe[Bm]cial\nDos mu[C]jeres que se dan la [D] mano,\nEl ma[G]tiz viene des[Bm]pués,\nCuando lo [C] hacen por de[D]bajo del man[G]tel. [F#m7-5] [B7]\n\n[Em] Luego a solas, sin [G] nada que per[C]der,\n[Em] Tras las manos, [G] va el resto de la [C] piel.\n\n[G] Un amor por ocul[Bm]tar,\nAunque en [C] cueros no hay donde escon[D]derlo,\nLo dis[G]frazan de amis[Bm]tad,\nCuando [C] salen a pa[D]sear por la ciu[G]dad. [F#m7-5] [B7]\n\n[Em] Una opina que a[G]quello no está [C] bien,\n[Em] La otra opina que [G] qué se le va a ha[C]cer,\n[G] Y lo que opinen los de[F#m7-5]más está de [B7] más.\n\n[Em] Quién detiene pa[D]lomas al vuelo,\n[C#m7-5] Volando a ras del [C] suelo [Cm] mujer contra mu[G]jer\n\n[G] No estoy yo por la la[Bm]bor\nDe ti[C]rarles la primera [D] piedra,\nSi equi[G]voco la oca[Bm]sión,\nY las [C] hallo labio a [D] labio en el sa[G]lón. [F#m7-5] [B7]\n\n[Em] Ni siquiera me atreve[G]ría a to[C]ser,\n[Em] Si no gusto yo [G] sé lo que hay que ha[C]cer,\n[Em] Que con mis piedras [G] hacen ellas su pa[C]red. [F#m7-5] [B7]\n\n[Em] Quién detiene pa[D]lomas al vuelo…\n\n[Em] Una opina que a[G]quello no está [C] bien,\n[Em] La otra opina que [G] qué se le va a ha[C]cer,\n[G] Y lo que opinen los de[F#m7-5]más está de [B7] más.\n\n[Em] Quién detiene pa[D]lomas al vuelo…\n[C#m7-5] Oh [C] oh [Cm] oh\n[Em] Quién detiene pa[D]lomas al [C] vuelo [Cm] [G]\n"
  },
  {
    "id": "mujer-espanola",
    "title": "Mujer española",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/mujer-espanola.md",
    "content": "---\ntitle: \"Mujer española\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Instrumental\nHOY VENIMOS A CANTAR [Am] A LA MUJER [E] ESPAÑOLA\nQUE ENTRE REJAS SABE ESTAR ESCUCHANDO SU [Am] GRAMOLA\nLa7ªRem\nES LA TUNA DE ESPAÑA LA QUE TE VIENE A RONDAR\nSi7ªMi\nEN LA NOCHE ESTRELLADA UN HOMENAJE SIN PAR\nHOY VENIMOS A [Am] CANTAR A TÍ [E] MUJER [Am] ESPAÑOLA\nERES MUJER [A] ESPAÑOLA\nLA QUE CONQUISTA LOS [E] CORAZONES\nERES MUJER [Bm] ESPAÑOLA\nMiLA\nLA QUE INSPIRA NUESTRAS CANCIONES\nMiLa\nA TÍ MUJER ESPAÑOLA\nHOY TE [A7] PEDIMOS CON [D] ILUSION\nMiLa\nQUE LLEVES NUESTRA BANDERA\nY EN LA [F#m] BOCA UNA [E] [Bm] ALABANZA\nQUE LLEGUE HASTA EL [A] [E] [A] CORAZÓN\n## Instrumental\nES LA MUJER ESPAÑOLA ....\n"
  },
  {
    "id": "mujer",
    "title": "Mujer",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/mujer.md",
    "content": "---\ntitle: \"Mujer\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[E]-[A]-[F#m]-[Bm]-[E]-[A]-[A7] (bis)\n[A] MUJER,\n## Verso 1\nSI BAJO TU VENTANA\nLA NOCHE ES CALLADA\nY TE VENGO A [E] DECIR.\nMUJER,\nSI BAJO TUS CARICIAS\nY AL SON DE LA BRISA\nDE AMOR VENGO A [A] HABLAR.\nMUJER,\nSI BAJO TU VENTANA\nLA NOCHE ES [A7] CALLADA\nY TE VENGO A [D] DECIR.\n[A] MUJER, [E] SOÑE QUE TE [A7] [A] BESE.\nQUIERES [E] [D] MUJER, LINDA Y SIN [F#m] [A] PAR,\nCALMAS [Bm] MI [E] SED CUAL [A7] [A] MANANTIAL.\nSI POR [D] BONITA, [E] ROSA [F#m] [A] TEMPRANA,\nA TU VENTANA [E] [Bm] VENGO A [A] CANTAR.\n[A]-[E]-[A]\nMUJER,... (3º).\nMUJER,... (4º).\n"
  },
  {
    "id": "munequita-linda",
    "title": "Muñequita linda",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/munequita-linda.md",
    "content": "---\ntitle: \"Muñequita linda\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nMUÑEQ\nTE [E] QUIERO,\n[E] DIJISTE,\n[E] TOMANDO MIS [G#m] MANOS\n[C#] ENTRE TUS [C#] MANITAS\n[F#m]-[Gm]-\nDE [G#] BLANCO MARFIL,\nY SENTI EN MI [F#] [C#m] PECHO\nUN FUERTE [G#] [B] LATIDO,\nDESPUES UN [C#] SUSPIRO\nY LUEGO EL [F#] CHASQUIDO\nDE UN BESO [B7] [B] FEBRIL.\n[E]  -[G#m]-[Gm]-\nMUÑEQUITA [F#m] LINDA\n[B7]                          [E]-[G#m]-[Gm]-\nDE [F#m] CABELLOS DE ORO,\n[B7] DE DIENTES [F#m] DE [F#m] [B7] PERLA\n[B7] LABIOS DE [E] RUBI,\n[E]  [G#m]-[Gm]-\nDIME [F#m] SI ME QUIERES\n[B7]                       [E]   -[G#m]-[Gm]-\nCOMO [F#m] YO TE ADORO,\n[B7]                          [F#m]    -[B7]-\nSI DE MI [F#m] TE ACUERDAS\n[B7] COMO YO DE [E7] [E] TI,\nY A VECES [B7] [A] ESCUCHO\n[E]\nUITA LINDA\nUN ECO DIVINO\nQUE ENVUELTO EN LA [F#m] BRISA\nPARECE [B7] DECIR.\n[E]  -[G#m]-\nYO [G] TE QUIERO [F#m] MUCHO\n[B7]                          [E]-[G#m]-[Gm]-\nMUCHO, [F#m] MUCHO, MUCHO\n[B7] TANTO COMO [F#m] [B7] [F#m] ENTONCES\n[B7] SIEMPRE HASTA [E] MORIR\nDIME  SI ME ...\nMUÑEQUITA LINDA...\n"
  },
  {
    "id": "nada-valgo-sin-tu-amor",
    "title": "Nada valgo sin tu amor",
    "artist": "Juanes",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "latino",
      "2000s"
    ],
    "file": "canciones/nada-valgo-sin-tu-amor.md",
    "content": "---\ntitle: \"Nada valgo sin tu amor\"\nartist: \"Juanes\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"latino\", \"2000s\"]\n---\n## Intro\n[C] [G] [Am] [G] [F] [D7] [G] (2)\n\n[C] Cuando el [G] tiempo pasa\nY [Am] nos hacemos [G] viejos,\nNos [F] empieza a parecer,\nQue [D7] pesan más lo daños,\nQue los [G] mismos años, al final.\n[C] Por eso yo [G] quiero que mis [Am] años pasen, [G]\nJunto a [F] ti mi amor eterno,\nJunto a [D7] mi familia,\nJunto a mis [G] amigos, y mi voz.\n\nMe siento mucho mejor.\n\n[Am] Porque nada valgo, [E]\n[Am7] Porque nada tengo, [D]\nSi no tengo lo me[F]jor:\nTu amor y compa[C]ñía, en mi cora[G]zón\n\n.\n\n[C] Y es que vale [G] más, un [Am] año tardío,\nQue un [F] siglo va[D7]cío a[G]mor,\nY es que vale más\n\n[G] [D] [Em] [Bm7] [G] [D] [C] [D]\n\n[C] Por eso yo [G] quiero\nQue en mi [Am] mente siempre, [G]\nTu ca[F]riño esté bien fuerte,\nAunque [D7] estemos lejos,\nO aunque estemos [G] cerca, del final\n\n[Am] Recorrería el [E] mundo entero con[Am7]tigo [D]\nTu amor y compa[F]ñía, [C] en mi cora[G]zón\n\nContigo,\n\n[C] Ven amor, me [G] siento débil\n[Am] Cuando estoy sin [G] ti,\nY me [F] hago fuerte [Dm] cuando estás a[G]quí,\n[C] Sin ti yo ya no [G] sé qué es vivir,\n[Am] Mi vida es un [G] túnel [F] sin [Dm] tu [G] luz.\n[C] Quiero pasar más [G] tiempo junto a ti,\n[Am] Recuperar las [G] noches que perdí,\n[F] Vencer el miedo in[Dm]menso de morir,\nY [G] ser eterno junto a ti.\n\nMe siento mucho mejor. (BIS)\n\n[C] Solo si es con[G]tigo (3)\n"
  },
  {
    "id": "napa-es",
    "title": "Ñapa es",
    "artist": "Ska-P",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ska punk",
      "español",
      "90s"
    ],
    "file": "canciones/napa-es.md",
    "content": "---\ntitle: \"Ñapa es\"\nartist: \"Ska-P\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"ska punk\", \"español\", \"90s\"]\n---\n## Intro\n[Am] [F] [E]\n\n[Am] Hablo de España y me [F] lleno de emo[E]ción\n[Am] Y es que te llevo muy [F] dentro del cora[E]zón\n[Am] Castañuelas, [F] toros y ver[E]benas\n[Am] Mi España, la [F] tierra del ho[E]nor.\n[Am] Esta es la España del Fe[F]lipe y del Az[E]nar,\n[Am] La España demo[F]crática del [E] gal,\n[Am] La España de la es[F]tafa inmobi[E]liaria,\n[Am] La delincuencia en la [F] alta socie[E]dad.\n[Am] Politicuchos que se [F] inflan a ro[E]bar,\n[Am] Los asesinos hoy [F] vuelven a to[E]rear\n[Am] España, el [F] país de la pa[E]traña\n[Am] De trapicheos, pelo[F]tazos y de[E]más.\n\n[Am] Y aquí no pasa nada,\n[E] Nos tomamos la tostada\n[Am] Ni siquiera te le[E]vantes del sofá\n[Am] Vaya decepción en la mani[E]festación,\nSolamente [F] han ido los antidis[E]turbios\n[Am] Sí, Jesu[E]lín, España es a[Am]sí,\nLa tierra [E] donde yo na[Am]cí,\n[Am] Sí, Jesu[E]lín, España es a[Am]sí,\nQue sepas [F] que vamos a por [E] ti\n\n[Am] Y son curritos que no [F] pueden ni cu[E]rrar\n[Am] Negociaciones [F] dignas de un nean[E]dertal\n[Am] Trabajadores pa[F]gando los e[E]rrores\nComo [Am] siempre, al que no [F] tiene\nHay que explo[E]tar.\n[Am] Somos Europa, no [F] nos podemos que[E]jar\n[Am] Hemos entrado en el [F] gran capi[E]tal\n[Am] Imperialismo que de[F]vora tu ne[E]vera\n[Am] Y la vaselina en el [F] culo bien un[E]tá\n"
  },
  {
    "id": "naranjitai",
    "title": "Naranjitai",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/naranjitai.md",
    "content": "---\ntitle: \"Naranjitai\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D7]-[G]-[B7]-[Em] (bis) (AD LIBITUM)\n[D7]-[G]-[B7]-[Em] (bis)-[B7]-[Em] (bis)\n[Em] NARANJITAI, [B7] LINDA [Em] [B7] [Em] INDITA.\n[Em] NARANJITAI, [B7] LINDA [Em] INDITA.\nTE HE DE ROBAR DE TU [D7] QUINTA (A CAPELLA TODO)\nSI NO ES [G] ESTA NOCHECITA\nMAÑANA [B7] POR LA MAÑANITA (BIS NO [Em] A CAPELLA)\n[D7]-[G]-[B7]-[Em] (bis)-[B7]-[Em] (bis)\n[Em] A LO [B7] LEJOS SE TE [Em] [B7] [Em] DIVISA.\n[Em] A LO LEJOS [B7] SE TE [Em] DIVISA.\nLA PUNTA DE TU [D7] ENAGUITA (A CAPELLA TODO)\nLA BOCA SE [G] ME HACE AGUITA\nY EL [B7] CORAZON ME PALPITA (BIS NO [Em] A CAPELLA).\n[D7]-[G]-[B7]-[Em] (bis)-[B7]-[Em] (bis)\n[Em] TUS HERMANOS [B7] MIS [Em] [B7] [Em] CUÑADITOS.\nTUS [Em] HERMANAS [B7] MIS [Em] CUÑADITAS.\nTU PAPA SERA MI [D7] SUEGRO (A CAPELLA TODO)\nTU MAMA [G] SERA MI SUEGRA\nY TU LA [B7] PRENDA MAS QUERIDA (BIS NO [Em] A CAPELLA).\n## Verso 1\nY TU LA PRENDA MAS QUERIDA, (A CAPPELLA)\n[B7] Y TU LA PRENDA MAS [Em] [B7] [Em] QUERIDA.\n"
  },
  {
    "id": "naturaleza-muerta",
    "title": "Naturaleza muerta",
    "artist": "Mecano",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "90s"
    ],
    "file": "canciones/naturaleza-muerta.md",
    "content": "---\ntitle: \"Naturaleza muerta\"\nartist: \"Mecano\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"90s\"]\n---\n## Intro\n[C] [G] [Am] [G] [F] [Em] [Dm] [G]\n\n[C] No ha salido el [G] sol y Ana y Mi[Am]guel\nYa [G] prenden [F] llama\nElla [Em] sobre él, [Dm] hombre y mu[G]jer\nDeshacen la cama\n\n[G] Y el mar que está [F] loco por Ana\n[G] Prefiere no mi[F]rar. Los [G] celos no per[F]donan\nAl [G] agua, ni a las [F] algas, ni a la [E] sal\n\n[C] Al amane[G]cer, ya está Mi[Am]guel\nSobre [G] su [F] barca\nDame un [Em] beso amor, y [Dm] espera [G] quieta\nJunto a la [C] playa\n\n[G] Y el mar mur[F]mura en su lenguaje:\n[G] ¡Maldito pesca[F]dor! Des[G]pídete de [F] ella,\nNo [G] quiero compar[F]tir su cora[E]zón\n\n[Am] Y llorar, y [G] llorar, y [F] llorar por [E] él\n[Am] Y esperar, y es[G]perar, y es[F]perar de [E] pie\nEn la [Am] orilla a que [G] vuelva Mi[F]guel [E]\n\n[C] Dicen en la al[G]dea\nQue esa [Am] roca [G] blanca es Ana\n[F] Cubierta de [Em] sal y de co[Dm]ral\nEspera en la [G] playa\n\n[G] No esperes más [F] niña de piedra\n[G] Miguel no va a vol[F]ver\nEl [G] mar le tiene [F] preso\nPor [G] no querer ce[F]derle a una mu[E]jer\n\n[Am] Y llorar, y [G] llorar, y [F] llorar por [E] él…\n\n[G] Incluso hay [F] gente que asegura\n[G] Que cuando hay tempes[F]tad,\nLas [G] olas las pro[F]voca\n[G] Miguel luchando a [F] muerte con el [E] mar\n\n[Am] Y llorar, y [G] llorar, y [F] llorar por [E] él…(2)\n[Am] Y llorar, y [G] llorar y [F] llorar por [E] él (2)\n[Am] Y llorar, y [G] llorar, y [F] llorar sobre el [E] mar.\n"
  },
  {
    "id": "ne-en-17-a-leidenstadt",
    "title": "Né en 17 à Leidenstadt",
    "artist": "Goldman, Fredericks & Jones",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "90s"
    ],
    "file": "canciones/ne-en-17-a-leidenstadt.md",
    "content": "---\ntitle: \"Né en 17 à Leidenstadt\"\nartist: \"Goldman, Fredericks & Jones\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"90s\"]\n---\n\n## Verso 1\n[G]-    [D]               [A]               [Bm]  -[G] [D]                   [A]                    [Bm]    -[G]\nEt si j'étais né en 17 à Leidenstadt,         sur les ruines d'un champ de bataille\n[D]            [A]                   [Bm]                 [G]    [D]            [A]        [D]\nAurais-je été meilleur ou pire que ces gens,    si j'avais été allemand?\n[D]               [A]               [Bm]   -[G]  [D]          [A]               [Bm]     -[G]\nBercé d'humiliation, de haine et d'ignorance,    nourri de rêves de revanche\n[D]            [A]                [Bm]                 [G]        [D]            [A]               [Dsus4]\nAurais-je été de ces improbables consciences, larmes au milieu d'un torrent\n\n[G]                   [D]                [Em]    -[C]  [G]    [D]          [Em]            -[C]\nSi j'avais grandi dans les docklands de Belfast,        soldat d'une foi, d'une caste\n[G]         [D]                [Em]                       [C]  [G]               [D]          SOL4\nAurais-je eu la force envers et contre les miens, de trahir: tendre une main\n\n[C]                             [G]                 [Am] -[F]   [C]       [G]            [Am]     -[F]\nSi j'étais née blanche et riche à Johannesburg,        entre le pouvoir et la peur\n[C]           [G]                      [Am]            [F]   [C]                   [G]     [F]\nAurais-je entendu ces cris portés par le vent, rien ne sera comme avant\n\n[F]                       [Am7]                      [Dm] [A#] [F]     [C]         [Dm]             [A#]\nOn-saura-jamais c’qu’on a vraiment dans nos ventres,  caché derrière nos apparences\n[F]             [C]                       [Dm]                      [A#]     [F]                  [C]        [Dm]\nL'âme d'un brave ou d'un complice ou d'un bourreau?     Ou le pire ou le plus beau?\n\n[A#maj7]      [C]               [Dm]            [A#]\nSerions-nous de ceux qui résistent ou bien les moutons d'un troupeau\n[F]            [C]             [Fsus4]        -[F]- [A7]\n> LA#maj7  X13231/FAsus4  133311\nS'il fallait plus que des mots?\n\n[D]                 [A]               [Bm]  -[G] [D]                  [A]                    [Bm]    -[G]\nEt si j'étais né en 17 à Leidenstadt,         sur les ruines d'un champ de bataille\n[D]            [A]                   [Bm]                 [G]        [D]         [A]          [Bm]\nAurais-je été meilleur ou pire que ces gens,        si j'avais été allemand?\n\n[G]                [A]             [Bm]                 [G]    [D]               [A]       [G] -[D]\nEt qu'on nous-épargne-à toi-et-moi, si possible très longtemps,  d'avoir à choisir un camp.\n"
  },
  {
    "id": "ni-mas-ni-menos",
    "title": "Ni más ni menos",
    "artist": "Los Chichos",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "flamenco",
      "70s",
      "clásico"
    ],
    "file": "canciones/ni-mas-ni-menos.md",
    "content": "---\ntitle: \"Ni más ni menos\"\nartist: \"Los Chichos\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"flamenco\", \"70s\", \"clásico\"]\n---\n\n## Intro\n[Am] [G] [F] [E] (2)\n\n## Verso 1\n[Am] Porque tú te ves bonita, [G] tú te pones orgullosa,\n[F] Ni más, ni [E] menos.\n[Am] Más bonitas son las [G] rosas, viene el tiempo y las marchita,\nViene el [F] tiempo y las marchita, la her[E]mosura es poca cosa,\n[F] Ni más, ni [E] menos.\n[Am] Porque tú te ves bonita, [G] tú te pones orgu[F]llosa. [E]\n\n## Estribillo\n[Am] Vente, Misiana Juana, [G] vente, Misiana,\n[F] Misiana Juana, que yo te [E] quiero.\n[Am] Vente, Misiana Juana, [G] vente, Misiana,\n[F] Misiana Juana, que yo te [E] quiero.\n\n## Verso 2\n[Am] El cristal cuando se empaña, [G] se limpia y vuelve a brillar,\n[F] Ni más, ni [E] menos.\n[Am] La honra de una mocita [G] se mancha y no brilla más,\nSe mancha y [F] no brilla más cuando un [E] hombre se la quita,\n[F] Ni más, ni [E] menos.\n[Am] El cristal cuando se empaña, [G] se limpia y vuelve a bri[F]llar. [E]\n\n## Estribillo\n[Am] Vente, Misiana Juana, [G] vente, Misiana,\n[F] Misiana Juana, que yo te [E] quiero.\n[Am] Vente, Misiana Juana, [G] vente, Misiana,\n[F] Misiana Juana, que yo te [E] quiero.\n\n## Verso 3\n[Am] No abuses de la bondad, [G] no abuses porque soy bueno,\n[F] Ni más, ni [E] menos.\n[Am] No abuses de la nobleza [G] porque soy un buen gitano,\nNo abuses, no [F] abuses, niña, porque te [E] dejo y me marcho,\n[F] Ni más, ni [E] menos.\n\n## Estribillo Final\n[Am] Vente, Misiana Juana, [G] vente, Misiana,\n[F] Misiana Juana, que yo te [E] quiero.\n[Am] Vente, Misiana Juana, [G] vente, Misiana,\n[F] Misiana Juana, que yo te [E] quiero.\n"
  },
  {
    "id": "no-dudaria",
    "title": "No Dudaría",
    "artist": "Antonio Flores",
    "key": "C",
    "capo": 0,
    "tempo": 104,
    "tags": [
      "pop",
      "rock",
      "acústico",
      "español",
      "80s"
    ],
    "file": "canciones/no-dudaria.md",
    "content": "---\ntitle: \"No Dudaría\"\nartist: \"Antonio Flores\"\nkey: \"C\"\ncapo: 0\ntempo: 104\ntags: [\"pop\", \"rock\", \"acústico\", \"español\", \"80s\"]\n---\n\n## Intro\n[C] [G] [F] [G] [C] [F] (x2)\n\n## Verso 1\n[C] Si pudiera olvidar todo aquello que fui,\n[G] Si pudiera borrar todo aquello que vi,\n[F] No duda[G]ría, no dudaría en volver a re[C]ír.\n\n[C] Si pudiera explicar las vidas que quité,\n[G] Si pudiera quemar las almas que usé,\n[F] No duda[G]ría, no dudaría en volver a re[C]ír.\n\n## Coro\n[F] Prometo ver la ale[G]gría,\n[C] Escarmentar de la expe[Am]riencia,\n[Dm] Pero nunca, [G] nunca más usar la vio[C]lencia.\n[F] Prometo ver la ale[G]gría,\n[C] Escarmentar de la expe[Am]riencia,\n[Dm] Pero nunca, [G] nunca más usar la vio[C]lencia.\n\n## Puente\n[C] [F] [G] [C]\n\n## Verso 2\n[C] Si pudiera sembrar los campos que arrasé,\n[G] Si pudiera devolver la paz que quité,\n[F] No duda[G]ría, no dudaría en volver a re[C]ír.\n\n[C] Si pudiera olvidar aquel llanto que oí,\n[G] Si pudiera lograr apartarlo de mí,\n[F] No duda[G]ría, no dudaría en volver a re[C]ír.\n\n## Coro Final\n[F] Prometo ver la ale[G]gría,\n[C] Escarmentar de la expe[Am]riencia,\n[Dm] Pero nunca, [G] nunca más usar la vio[C]lencia.\n[F] Prometo ver la ale[G]gría,\n[C] Escarmentar de la expe[Am]riencia,\n[Dm] Pero nunca, [G] nunca más usar la vio[C]lencia. [C]\n"
  },
  {
    "id": "no-estamos-locos",
    "title": "No Estamos Locos (Kalikeño)",
    "artist": "Ketama",
    "key": "Em",
    "capo": 0,
    "tempo": 112,
    "tags": [
      "flamenco",
      "rumba",
      "español",
      "90s"
    ],
    "file": "canciones/no-estamos-locos.md",
    "content": "---\ntitle: \"No Estamos Locos (Kalikeño)\"\nartist: \"Ketama\"\nkey: \"Em\"\ncapo: 0\ntempo: 112\ntags: [\"flamenco\", \"rumba\", \"español\", \"90s\"]\n---\n\n## Intro\n[Em] [B7] [Em] [B7]\n\n## Verso 1\n[Em] Quiero tenerte siempre, siempre que [B7] quieras,\nPara poder be[Em]sarte bajo la luna [B7] llena.\nY hacer el amor con[Em]tigo tumbaíto sobre la a[B7]rena,\nY hacer el amor con[Em]tigo tumbaíto sobre la a[B7]rena.\nMe gusta tu cuerpo mo[Am]reno,\nTus ojos [B7] negros, tu piel ca[Em]nela.\n\n## Coro\n[Em] No estamos locos, que sabemos lo que que[B7]remos,\nVive la vida igual que si fuera un [Em] sueño,\nPero que nunca termina, que se pierde con el [B7] tiempo...\n[Em] No estamos locos, que sabemos lo que que[B7]remos,\nVive la vida igual que si fuera un [Em] sueño,\nPero que nunca termina, que se pierde con el [B7] tiempo...\n\n## Verso 2\n[Em] Quiero tenerte siempre, siempre que [B7] quieras,\nPara poder be[Em]sarte bajo la luna [B7] llena.\nY hacer el amor con[Em]tigo tumbaíto sobre la a[B7]rena,\nY hacer el amor con[Em]tigo tumbaíto sobre la a[B7]rena.\nMe gusta tu cuerpo mo[Am]reno,\nTus ojos [B7] negros, tu piel ca[Em]nela.\n\n## Coro Final\n[Em] No estamos locos, que sabemos lo que que[B7]remos,\nVive la vida igual que si fuera un [Em] sueño,\nPero que nunca termina, que se pierde con el [B7] tiempo... [Em]\n"
  },
  {
    "id": "no-me-lo-creo",
    "title": "No me lo creo",
    "artist": "Manzanita",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "flamenco",
      "español"
    ],
    "file": "canciones/no-me-lo-creo.md",
    "content": "---\ntitle: \"No me lo creo\"\nartist: \"Manzanita\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"flamenco\", \"español\"]\n---\n\n## Intro\n[Am] [Dm] [G] [C] [E7] [Am] [F] [E7]\n\n[Am] Jamás imaginé que suce[Dm]diera algo así\n[G] Quien me lo iba a de[C]cir [E7]\nCon lo [Am] lejos que estabas tú de [F] mí [E7]\nTan solo en mis sueños fuiste mía, no.\n\n[Am] Estando junto a ti\nNo me [Dm] parece realidad\n[G] Fuiste como una es[C]trella [E7]\nQue yo [Am] nunca llegué a alcan[F]zar. [E7]\nTe ale[Am]jabas más y mas en la inmensidad\n\n[Am] Estoy tan [A7] enamora[Dm]do\nQue aún no [G7] puedo creer[C]lo\nQue estés a mi [F] lado diciéndome te [E] quiero\nBesando mi boca acari[Am]ciando mi pelo.\nNo me lo creo\n\n[Am] Me siento tan feliz\nQue no [Dm] sé cómo expresar\n[G] Lo que siento por [C] ti, [E7]\nEres [Am] algo tan espe[F]cial\nCreo [Am] estar en un [Dm] sueño\nDel que [F] no quiero desper[E7]tar\n\n[Am] Estando junto a ti\nNo me [Dm] parece realidad\n[G] Fuiste como una es[C]trella [E7]\nQue yo [Am] nunca llegué a alcan[F]zar. [E7]\nTe ale[Am]jabas más y mas en la inmensidad\n\n[Am] Estoy tan [A7] enamora[Dm]do\nQue aún no [G7] puedo creer[C]lo\nQue estés a mi [F] lado diciéndome te [E] quiero\nBesando mi boca acari[Am]ciando mi pelo.\nNo me lo creo\n"
  },
  {
    "id": "no-puedo-vivir-sin-ti",
    "title": "No Puedo Vivir Sin Ti",
    "artist": "Los Ronaldos",
    "key": "C",
    "capo": 0,
    "tempo": 120,
    "tags": [
      "pop",
      "rock",
      "español",
      "2000s"
    ],
    "file": "canciones/no-puedo-vivir-sin-ti.md",
    "content": "---\ntitle: \"No Puedo Vivir Sin Ti\"\nartist: \"Los Ronaldos\"\nkey: \"C\"\ncapo: 0\ntempo: 120\ntags: [\"pop\", \"rock\", \"español\", \"2000s\"]\n---\n\n## Intro\n[C] [E7] [F] [E7]\n[C] [E7] [F] [E7] [G]\n\n## Verso 1\n[C] Llevas años enredada en mis manos, en mi pelo, [E7] en mi cabeza,\n[F] Y no puedo más, [E7] no puedo [G] más.\n[C] Debería estar cansado de tus manos, de tu pelo, [E7] de tus rarezas,\n[F] Pero quiero más, [E7] yo quiero [G] más.\n\n## Coro\n[C] No puedo vivir sin ti, [E7] no hay manera,\n[F] No puedo estar sin ti, [E7] no hay ma[G]nera.\n\n## Verso 2\n[C] Me dijiste que te irías, pero llevas en mi casa [E7] toda la vida.\n[F] Sé que no te irás, [E7] tú no te i[G]rás.\n[C] Has colgado tu bandera, traspasado la frontera, [E7] eres la reina.\n[F] Siempre reinarás, [E7] siempre reina[G]rás.\n\n## Coro\n[C] No puedo vivir sin ti, [E7] no hay manera,\n[F] No puedo estar sin ti, [E7] no hay ma[G]nera.\n\n## Verso 3\n[C] Y ahora estoy aquí esperando a que vengan a bus[E7]carme.\n[F] Tú no te muevas, [E7] no me encontra[G]rán.\n[C] Yo me quedo para siempre con mi reino, su bandera, [E7] ya no hay fronteras.\n[F] Me dejaré llevar [E7] a ningún lu[G]gar.\n\n## Coro Final\n[C] No puedo vivir sin ti, [E7] no hay manera,\n[F] No puedo estar sin ti, [E7] no hay ma[G]nera... [C]\n"
  },
  {
    "id": "no-quiero-estar-sin-ti",
    "title": "No quiero estar sin ti",
    "artist": "Rosana",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "español"
    ],
    "file": "canciones/no-quiero-estar-sin-ti.md",
    "content": "---\ntitle: \"No quiero estar sin ti\"\nartist: \"Rosana\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"español\"]\n---\n\n## Intro\n[D] [F#m] [G] [A] [D] (2)\n\n[D] No quiero estar sin [F#m] ti,\nSi [G] tú no estás a[A]quí me sobra el [D] aire\n[D] No quiero estar a[F#m]sí,\nSi [G] tú no estás la [A] gente se hace [D] nadie\n\nSi [G] tú no estás a[A]quí, no sé,\nQué [F#m] diablos hago a[Bm]mándote.\nSi [G] tú no estás a[A]quí, sabrás\nQue [F#m] Dios no va a enten[Bm]der por qué te [A] vas.\n\n[D] No quiero estar sin [F#m] ti,\nSi [G] tú no estás a[A]quí me falta el [D] sueño\n[D] No quiero andar a[F#m]sí\nLa[G]tiendo un cora[A]zón de amor sin [D] dueño\n\nSi [G] tú no estás a[A]quí, no sé,\nQué [F#m] diablos hago a[Bm]mándote.\nSi [G] tú no estás a[A]quí, sabrás\nQue [F#m] Dios no va a enten[Bm]der por qué te [A] vas.\n\n[G] Derramaré mis sueños si algún [A] día no te tengo\nLo más [F#m] grande se hará lo más pe[Bm]queño\n[G] Pasearé en un cielo sin es[A]trellas esta vez\nTra[F#m]tando de entender quien [Bm] hizo\nUn in[G]fierno el para[A]íso.\nNo te [G] vayas nunca [A] porque\n\n[D] No quiero estar sin [F#m] ti.\nSi [G] tú no estás a[A]quí me quema el [D] aire\n\nSi [G] tú no estás a[A]quí, no sé,\nQué [F#m] diablos hago a[Bm]mándote.\nSi [G] tú no estás a[A]quí, sabrás\nQue [F#m] Dios no va a enten[Bm]der por qué te [A] vas.\nSi [G] tú no estás a[A]quí…\n\n[D] [F#m] [G] [A] [D] (3)\n"
  },
  {
    "id": "noche-de-invierno",
    "title": "Noche de invierno",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folklore",
      "latino",
      "popular"
    ],
    "file": "canciones/noche-de-invierno.md",
    "content": "---\ntitle: \"Noche de invierno\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"folklore\", \"latino\", \"popular\"]\n---\n## Intro\n[Am] [G] [Am] [G] [C] [G] [Am]\n\n[Am] Que frío que hace, que [G] lluvia que hay,\nVen a calen[Am]tarme tú (bis)\n[G] Serás mi cariño, se[C]rás mi amorcito,\nSe[G]rás el refugio de mi [Am] corazón.\n\n[G] Quema y [C] moja por igual,\nTu re[G]cuerdo me hace bien o me hace [Am] mal\n"
  },
  {
    "id": "noche-de-ronda",
    "title": "Noche de ronda",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/noche-de-ronda.md",
    "content": "---\ntitle: \"Noche de ronda\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nNOCHE\n[Am]-[Am]-[Dm]\nNOCHE DE [Dm] [Am] RONDA,\nQUE [Dm] TRISTE [Dm] [Am] PASAS,\nQUE [Dm] TRISTE [Dm] [Am] CRUZAS\nPOR [Dm] MI [E7] BALCON.\nNOCHE DE [Dm] RONDA,\nCOMO ME HIERES,\nCOMO LASTIMAS\nMI [E7] CORAZON.\nLUNA QUE SE [A7] QUIEBRA\nSOBRE LAS TINIEBLAS\nDE MI SOLEDAD,\nLAdis-MI\n¿A DONDE VAS?\nDIME SI ESTA [E] NOCHE\nTU TE VAS DE [Bm] RONDA\nCOMO ELLA SE [E] FUE,\n¿CON [Bm] QUIEN [A7] [E] ESTAS?\nDILE QUE LA [A7] QUIERO,\nDILE QUE ME MUERO\nDE TANTO ESPERAR;\nDE RONDA\n-[Dm] (ter)-[E7] [Dm]-[E7]\nQUE [A7] VUELVA [D] YA.\nQUE LAS [Dm] RONDAS NO SON [A7] BUENAS\nQUE HACEN [E] DAÑO\nQUE DAN [Am] PENA\nY SE [E7] ACABAN POR [A7] LLORAR\nLA7-LAdis-MI\n[E]-[Bm]-[E]-[Bm]-[E]-[A7]\nDILE QUE LA...\nQUE LAS RONDAS...\n"
  },
  {
    "id": "noche-hermosa",
    "title": "Noche hermosa",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/noche-hermosa.md",
    "content": "---\ntitle: \"Noche hermosa\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nEscucha mi voz, el canto de un pobre corazón\nque sufre por tí, vagando en una triste soledad.\nMísero infeliz, le basta con que intentes esbozar\nsolo una sonrisa, es toda su ilusión.\nRecoge esta flor, no dejes que se muera de dolor\nal igual que yo no pude soportar la oscuridad.\nSueña con que un día dulcemente al despertar\nle iluminaran los rayos de tu sol.\nNoche hermosa si tu apareces radiante en tu balcón\nuna escala de notas me han de llevar cerca de ti\ny alcanzar las estrellas y besarte y adorarte\ny espresarte, con cariño todo mi amor.\nNoche hermosa, si tu me dices que sientes igual que yo.\nPronto volvera la tuna malageña y su canción\npermanecerá prendida entre los poros de tu piel,\ntan sólo la noche es testigo al saber\nque otro es el que ocupa hoy tu corazón.\n## Estribillo\nNoche hermosa.....\n"
  },
  {
    "id": "noche-lobrega",
    "title": "Noche lóbrega",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/noche-lobrega.md",
    "content": "---\ntitle: \"Noche lóbrega\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nNOC\nESTE E\nDE AQ\nQUE SINTIEN\nFUE A ROND\nA PES\nFUE TAN\nQUE EL ROND\nLO LLEV\nEN NOCHE [D] LOBREGA GALAN INCOGNITO\nLAS CALLES SORDIDAS [A] ATRAVESO\nY BAJO [G] CLASICA VENTANA [D] GOTICA\nTEMPLO SU [A] CITARA Y ASI [D] CANTO;\nY BAJO [G] CLASICA VENTANA [D] GOTICA\nTEMPLO SU [A] CITARA Y ASI [D] CANTO.\nNIÑA PURISIMA DE ROSTRO [A] ANGELICAL\nE\nQUE EN NIVEAS SABANAS RONCANDO ESTAS;\nESCUCHA Y OYEME MI CANTO [A] ESDRUJULO,\nSUSPIROS PROFUGOS [D] ENCONTRARAS.\nPERO LA [D] SILFIDE QUE OYO ESTE CANTICO\nENTRE LAS SABANAS SE [A] ARREBUJO,\n[G] Y DIJO ¡CASPITA CON EL [D] MURCIELAGO!\nES UN [A] ROMANTICO, NO LE ABRO [D] YO.\nMAS EL GAZNAPIRO COGIO UNA PERTIGA\nY DE SALTO [D7] ELIPTICO SE [G] ENCARAMO,\nPERO POR [G] CASCARAS DE ALGUN [D] MALEVOLO\nCONTRA UN [A] SEMAFORO SE LA [D] PEGO;\n[G]                                      [D]\nHE LOBREGA\n[D] S [A] EL [D] TRISTE CANTICO\nUEL TUNO TAN LIGON\nDOSE ROMANTICO\nAR BAJO UN BALCON.\nAR DE SU FRENESI\nTA SU DESVENTURA\nAR A UNA GACHI\nO A LA SEPULTURA.\nPERO POR CASCARAS DE ALGUN MALEVOLO\nCONTRA UN SEMAFORO [A] SE LA [D] PEGO.\nNIÑA ESCLEROTICA Y ALGO [A] DIABETICA\nQUE ENTRE LOS SADICOS INCLUIDA [D] ESTAS;\nABRE YA EL PORTICO PORQUE ESTOY [A] GELIDO\nY CON LA PERTIGA NO SALTO [D] MAS.\nRMALDITA CASCARA, [D] QUE VENGA UN MEDICO,\nME DUELE EL PILORO Y EL [A] ESTERNON,\nY CON LAS [G] VERTEBRAS EN EL [D] ESTOMAGO\nVENTANA GOTICA [A] NO ESCALO [D] YO;\nY CON LAS [G] VERTEBRAS EN EL [D] ESTOMAGO\nVENTANA GOTICA [A] NO ESCALO [D] YO.\nY CUANDO EN MUSICA [D] LA NOCHE LABRASE\nBAJAN LOS [D7] CEFIROS A [G] CONSTIPAR,\n[G] OH, POBRE MUSICO, [D] COGE TU CITARA\nY A OTRA [A] PROJIMA VETE A [D] RONDAR;\nOH, POBRE [G] MUSICO, COGE TU [D] CITARA\nY A OTRA [A] PROJIMA VETE A [D] RONDAR.\n"
  },
  {
    "id": "noche-plateada",
    "title": "Noche plateada",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/noche-plateada.md",
    "content": "---\ntitle: \"Noche plateada\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A]-[E]-[D]-[A]-[E]-[A] (bis)\nEN ESTA [E] [A] NOCHE DE [A] LUNA\nTE CANTA MI [E] CORAZON,\n[D] VIENE BUSCANDO [A] FORTUNA,\n[E] VIENE BUSCANDO TU [A] AMOR.\nEN ESTA [E] [A] NOCHE [A] CALLADA\nTE VENGO A CANTAR MI [E] BIEN,\n[D] TU QUE ERES MI [A] BIENAMADA,\n[E] LA DUEÑA DE MI [A] QUERER.\n[D]-[A] (bis)\n[D] DESPIERTA YA, [G] ALMA DE MI [A] ALMA,\nA TI TE LLAMA MI [D] CORAZON;\nDEJAME VER [D7] TUS LINDOS OJOS, [Gm] [G] (DEJAME)\nTUS LABIOS [D] ROJOS QUE ADORO [D] [A] YO.\n[A]-[E]-[D]-[A]-( (bis)\nTE [A] QUIERO MAS [E] QUE A MI [A] VIDA\nY MI VIDA ES PARA [E] TI,\n[D] POR ESO MI [A] BIENAMADA\n[E] NUNCA TE OLVIDES DE [A] MI.\nSI [A] VENGO A TURBAR [E] TU [A] SUEÑO\nPERDONA A MI [E] CORAZON,\n[D] ES QUE SE SIENTE TU [A] DUEÑO\n[E] Y VIENE A DARTE SU [A] AMOR.\n## Verso 1\nDESPIERTA YA...\n[D]-[G]-[A]-[D]\nDEJAME VER [D7] TUS LINDOS OJOS, [Gm] [G] (DEJAME)\nTUS LABIOS [D] ROJOS QUE ADORO [D] [A] YO.\n"
  },
  {
    "id": "noches-de-bohemia",
    "title": "Noches de Bohemia",
    "artist": "Navajita Plateá",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco",
      "rumba",
      "español",
      "90s"
    ],
    "file": "canciones/noches-de-bohemia.md",
    "content": "---\ntitle: \"Noches de Bohemia\"\nartist: \"Navajita Plateá\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco\", \"rumba\", \"español\", \"90s\"]\n---\n\n## Intro\n[D] [F#m] [G] [A7] (x2)\n\n## Coro\n[D] Noches de bohemia [F#m] y de ilusión,\n[G] Yo no me doy a la ra[A7]zón,\n¿Tú cómo te olvidaste de [D] eso?\n[D] Busco y no encuentro una expli[F#m]cación,\n[G] Sólo la desilu[A7]sión\nDe que falsos fueron tus [D] besos. [F#m] [Bm]\n\n## Verso 1\n[Bm] Ya no sé cómo olvi[A]darte, eh, eh, eh...\n[Bm] Cómo arrancarte de mis a[A]dentros,\nDesde que te marchaste, mi vida es un tor[D]mento. [G]\n[Bm] Ya no quiero recor[A]darte, eh, eh, eh...\n[Bm] Tan siquiera ni un mo[A]mento,\nPero llevo tu imagen grabada en mi pensa[D]miento. [G] [F#7]\n\n## Coro\n[D] Noches de bohemia [F#m] y de ilusión,\n[G] Yo no me doy a la ra[A7]zón,\n¿Tú cómo te olvidaste de [D] eso?\n[D] Busco y no encuentro una expli[F#m]cación,\n[G] Sólo la desilu[A7]sión\nDe que falsos fueron tus [D] besos.\n\n## Verso 2\n[Bm] Yo quiero vivir dis[A]tante, eh, eh, eh...\n[Bm] De todo aquello que era [A] nuestro,\nPero el aire me trae aromas del re[D]cuerdo. [G]\n[Bm] No pidas que me [A] calle, eh, eh, eh...\n[Bm] Que tú no sabes lo que [A] siento,\nMe has hecho una herida en mis senti[D]mientos. [G] [F#7]\n\n## Coro Final\n[D] Noches de bohemia [F#m] y de ilusión,\n[G] Yo no me doy a la ra[A7]zón,\n¿Tú cómo te olvidaste de [D] eso?\nBusco y no encuentro una expli[F#m]cación,\n[G] Sólo la desilu[A7]sión\nDe que falsos fueron tus [D] besos... [D]\n"
  },
  {
    "id": "nomadi",
    "title": "Nomadi",
    "artist": "Franco Battiato",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "canción de autor",
      "80s"
    ],
    "file": "canciones/nomadi.md",
    "content": "---\ntitle: \"Nomadi\"\nartist: \"Franco Battiato\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"canción de autor\", \"80s\"]\n---\n\n## Verso 1\n[A] [E] [F#m] [D] (4)\nNomadi che cercano\nGli angoli della tranquillità\nNelle nebbie del nord\nE nei tumulti delle civiltà\nTra i chiari scuri e la monotonia\nDei giorni che passano\nCamminatore che vai\nCercando la pace al crepuscolo\n\n[D]         [A]     [F#m] [C#m]- [E]-\nLa troverai,           ah\n[D]       [A].   [F#m] [C#m]-[E]                   [D]\nLa troverai,       ah          alla fine della strada\n\n[A] [E] [F#m] [D] (4)\nLungo il transito dell'apparente dualità\nLa pioggia di settembre\nRisveglia i vuoti della mia stanza\nEd i lamenti della solitudine si prolungano\nCome uno straniero non sento\nLegami di sentimento\n\n[D]             [A]     [F#m] [C#m] -[E]-\nE me ne andrò,        oh,\n[D]     [A]  [F#m] [C#m]       [E]        [D]\nAlle città,      ah,        nell'attesa del risveglio\n\n[A] [E] [F#m] [D] (4)\nI viandanti vanno in cerca di ospitalità\nNei villaggi assolati\nE nei bassifondi dell'immensità\nE si addormentano sopra\nI guanciali della terra\nForestiero che cerchi\nLa dimensione insondabile\n\n[D]         [A]   [F#m] [C#m] -[E]-\nLa troverai,       ah\n[D]       [A]     [F#m] [C#m]       [E]       [D]\nFuori città,         ah,         alla fine della strada\n"
  },
  {
    "id": "non-c-e",
    "title": "Non c'è",
    "artist": "Laura Pausini",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "balada",
      "90s"
    ],
    "file": "canciones/non-c-e.md",
    "content": "---\ntitle: \"Non c'è\"\nartist: \"Laura Pausini\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"balada\", \"90s\"]\n---\n\n## Verso 1\n[D]                                             [Bm]\nTu non rispondi più al telefono, e appendi al filo ogni speranza mia            Arpegio\n[G]                            [A]                              [Bm]         [A]\nIo non avrei creduto mai di poter, perder la testa, per te\n[D]                                                  [Bm]\nE all'improvviso sei fuggito via, lasciando il vuoto in questa vita mia\n[G]                                  [A]                            [Bm]        [A]\nSenza risposte ai miei perché adesso cosa mi resta, di te\n\n[D]                                    [A]\nNon c'è, non c'è il profumo della tua pelle, non c'è, il respiro di te sul viso\n[G]                  [Em7]                  [A]                         [Em7]        [A7]\nNon c'è, la tua bocca di fragola, non c'è, il dolce miele dei tuoi capelli\n[D]                                      [A]\nNon c'è, che il veleno di te sul cuore, non c'è, via d'uscita per questo amore\n[G]                  [Em7]                              [A]                         [Em7]                [A7]\nNon c'è, non c'è vita per me, più, non c'è, non c'è altra ragione (che mi liberi)(2ª per me)\n[D]                                          [Bm]\nL'anima incatenata a notte di follia,                        Arpegio\n[G]         [A]                          [Bm]           [A]\nAnche in prigione me ne andrei per te, solo una vita non basta, per me\n[D]                                               [Bm]\nE anche l'estate ha le sue nuvole, e tu sei l'uragano contro me\n[G]                                        [A]                                   [Bm]            [A]\nStrappando i sogni nei giorni miei, te ne sei andato di fretta perché\n\n[D]                              [A]\nNon c'è, non c'è che il veleno di te sul cuore, non c'è, via d'uscita per questo amore\n[G]                    [Em7]                            [A]                           [Em7]         [A7]\nNon c'è, non c'è vita per me, più, non c'è, non c'è altra ragione per me\n\n[D]                                                                     [A]\nSe esiste un Dio no può scordarsi di me, anche se fra lui e me\n[G]                           [Em7]                              [A]\nC'è un cielo nero, nero senza fine, lo pregherò, lo cercherò e, lo giuro, ti troverò\n[Em7]          [A7]\nDovessi entrare in altre dieci cento mille vite\n[D]                                                            [A]\nIn questa vita buia senza di te, sento che ormai per me sei diventato l'unica ragione\n[G]                               [Em7]                             [A]                                 [Em7]           [A7]\nSe c'è un confine nell'amore, giuro, lo passerò, e nell'immenso vuoto di quei giorni senza fine\n[D]                                              [Bm]                                         [G]\nT’amerò come la prima volta a casa tua, ogni tuo gesto mi portava via\n[A]                        [Bm]          [A]\nSentivo perdermi dentro, di te\n[D]                                 [A]                         [G]\nNon c'è, non c'è, il profumo della tua pelle, non c'è, il respiro di te sul viso\nNon c'è, non c'è il veleno di te sul cuore … (fading\n"
  },
  {
    "id": "nos-sobran-los-motivos",
    "title": "Nos sobran los motivos",
    "artist": "Joaquín Sabina",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "acústico",
      "español"
    ],
    "file": "canciones/nos-sobran-los-motivos.md",
    "content": "---\ntitle: \"Nos sobran los motivos\"\nartist: \"Joaquín Sabina\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"acústico\", \"español\"]\n---\n## Intro\n[Am] [F] [E] (2) [C] [G] [F] [E]\n\n[Am] Esta sala de espera sin espe[F]ranza, [E]\n[Am] Estas pilas de un timbre q se se[F]có, [E]\n[Am] Este helado de fresa de la ven[F]ganza, [E]\nEsta empresa de mu[F]danzas\nCon los muebles del a[E]mor\n[Am] Esta campana mora en el campa[F]nario, [E]\n[Am] Esta mitad partida por la mi[F]tad, [E]\n[Am] Estos besos de judas, este cal[F]vario, [E]\nEste look de presi[F]diario,\nEsta cura de humil[E]dad.\n[Am] Este cambio de acera de tus ca[F]deras\n[Am] Estas ganas de nada menos de [F] ti [E]\n[Am] Este arrabal sin grillos en prima[F]vera, [E]\nNi espaldas con crema[F]lleras,\nNi anillos de presu[E]mir\n[Am] Esta casita de muñecas de al[F]terne [E]\n[Am] Este racimo de pétalos de [F] sal [E]\n[Am] Este huracán sin ojos que lo go[F]biernen [E]\nEste jueves, este [F] viernes\nY el miércoles que ven[E]drá\n\n[C] No abuses de mi inspi[G]ración,\nNo acuses a mi cora[F]zón tan maltrecho\nY a[E]jado que está cerrado por derribo.\n[C] Por las arrugas de mi [G] voz se filtra la desola[F]ción\nDe saber que estos [E] son\nLos [Dm] últimos versos que te es[E]cribo,\nPara de[F]cir \"con Dios\" a los [E] dos\nNos sobran los mo[Am]tivos.\n\n[Am] Este nido de pájaro dise[F]cado [E]\n[Am] Este perro andaluz sin domesti[F]car [E]\n[Am] Este trono de príncipe destro[F]nado [E]\nEsta espina de pes[F]cado, esta ruina de Don [E] Juan.\n[Am] Esta lágrima de hombre de las ca[F]vernas [E]\n[Am] Esta horma de zapato de barba a[F]zul, [E]\n[Am] Que poco rato dura la vida e[F]terna [E]\nPor el túnel de tus [F] piernas entre Córdoba y Mai[E]pú.\n[Am] Esta guitarra cínica y dolori[F]da, [E]\nCon su terco\nKnock, knockin' on heaven's door,\n[Am] Estos labios que saben a despi[F]dida [E]\nA vinagre en las he[F]ridas, a pañuelo de esta[E]ción\n[Am] Este ladrón aparcado en tu [F] toga [E]\n[Am] La rueca de Penélope en Luna [F] Park [E]\n[Am] Estos celos que sueñan que te des[F]nudan [E]\nEsta caracola [F] viuda sin la pianola del [E] mar\n"
  },
  {
    "id": "nostalgia",
    "title": "Nostalgia",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/nostalgia.md",
    "content": "---\ntitle: \"Nostalgia\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nN\nQuiero emborrachar mi\ncorazón,\npara guardarlo de un amor\nque más que amor es un sufri\ny aquí vengo para eso,\na borrar últimos besos\nen los besos de otras bocas\nSi su amor fue sólo un día\n¿porqué causa siempre es mía\nde la cruel preocupación?\nQuiero con los dos mi copa\nalzar\npara después poder brindar\npor los fracasos del amor.\nNostalgia,\nde escuchar su risa loca,\nOSTALGIA\nde sentir junto a mi boca\ncomo un fuego su respiración\nr,Angustia,\nde sentirme abandonado\ny pensar que otro a su lado\n.pronto, pronto le hablará de\namor.\nHermano,\nyo no quiero rebajarme,\nni pedirle ni llorarle\nni decirle que no puedo más\nvivir.\nDesde mi triste soledad\nveré caer las rosas rojas\nde mi juventud.\n"
  },
  {
    "id": "nube-gris",
    "title": "Nube gris",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/nube-gris.md",
    "content": "---\ntitle: \"Nube gris\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[G]-[A]-[D]-[A]-[D]-[B7]-[Em]-[Gm]-[D]-[A]-[D]\nSI ME ALEJO DE [D] TI ES PORQUE HE [A] COMPRENDIDO\nQUE SOY LA NUBE GRIS QUE NUBLA TU [D] CAMINO;\nME VOY PARA [D7] DEJAR QUE CUMPLAS TU [G] DESTINO,\nQUE SEAS MUY FELIZ [D] MIENTRAS YO BUSCO [A] EL [D] MIO.\nSI ME ALEJO DE TI [D] ES PORQUE YO [A] QUISIERA\nQUE FUERAS MUY FELIZ AUNQUE MI AMOR SE [D] MUERA;\nME VOY SIN REALIZAR [D7] MI SUEÑO MAS [G] QUERIDO,\nME VOY CON EL PESAR [D] DE NO SER [D] [A] COMPRENDIDO.\nY OTRA VEZ [A] VOLVERE A SER EL ERRANTE [D] TROVADOR\nQUE VA EN [A] BUSCA DEL AMOR, DEL AMOR DE UNA [D] MUJER;\nSE [B7] PERDIO EL CELAJE AZUL DONDE GUARDABA [Em] LA [Gm] ILUSION,\n[D] VUELVE LA DESOLACION, [A] VIVO SIN [D] TI.\n[G]-[A]-[D]-[A]-[D]-[B7]-[Em]-[Gm]-[D]-[A]-[D]\nY OTRA VEZ [A] VOLVERE A SER EL ERRANTE [D] TROVADOR\nQUE VA EN BUSCA [A] DEL AMOR, DEL AMOR DE UNA [D] MUJER;\nSE [B7] PERDIO EL CELAJE AZUL DONDE GUARDABA [Em] LA [Gm] ILUSION,\nVUELVE [D] LA DESOLACION, [A] VIVO SIN [D] LUZ.\n"
  },
  {
    "id": "nur-aleyn",
    "title": "Nur Aleyn (نور العين)",
    "artist": "Amr Diab",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "árabe",
      "pop",
      "90s"
    ],
    "file": "canciones/nur-aleyn.md",
    "content": "---\ntitle: \"Nur Aleyn (نور العين)\"\nartist: \"Amr Diab\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"árabe\", \"pop\", \"90s\"]\n---\n\n## Transliteración\n[Am] [Dm] [E7](2)\nHabibi ya nur aleayn ya sakin jayali\nEashiq biqali sinín wala ghyrk fi baly (bis)\n[Am] [E7] [Dm] [E7](4)\nHabiby habiby habiby ya nur aleayn (ah)\nHabiby habiby habiby ya nur aleayn (2)   ya sakin jayali\n\n[Am] [G] [D#] [E7] (2)/ [Dm] [E] (4) [Am] [E]\n'Ajmal euyun fi alkun 'ana shaftaha\nAllah ealayk allah ealaa shajrha (bis)\nEuyunik maeaya, euyunk kifaya (bis) tanwur layali\n\n## Original\n[Am] [Dm] [E7](4)\nحبيبي يا نور العين يا ساكن خيالي\nعاشق بقالي سنين ولا غيرك في بالي\n\n[Am] [E7] [Dm] [E7](4)\n(حبيبي حبيبي حبيبي يا نور العين (آه\nحبيبي حبيبي حبيبي يا نور العين\n(حبيبي حبيبي حبيبي يا نور العين (آه\nحبيبي حبيبي حبيبي يا نور العين يا ساكن خيالي\n\n[Am] [G] [D#] [E7] (2)/ [Dm] [E] (4) [Am] [E]\nأجمل عيون في الكون أنا شفتها\nالله عليك الله) على سحرها)\n\nعيونك معايا، عيونك كفاية\nعيونك معايا، عيونك كفاية\nتنور ليالي\n"
  },
  {
    "id": "o-aetos",
    "title": "O Aetos (Ο αετός)",
    "artist": "Notis Sfakianakis",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "griego",
      "laiko",
      "90s"
    ],
    "file": "canciones/o-aetos.md",
    "content": "---\ntitle: \"O Aetos (Ο αετός)\"\nartist: \"Notis Sfakianakis\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"griego\", \"laiko\", \"90s\"]\n---\n\n## Verso 1\n[Am] [Em] [F]-[G]-[C]/ [Dm] [Am] [Em]([E]) [F]-[G]-[Am](2)\n> * 34”\n\n[Am]                      [G]\nΚαι αν μoυ κάψεισ, τα φτερά\n[Am]        [F]\nVα μηv ξαvαπετάξω\n[Dm]                    [E]\nΑπ' τησ φωτιάσ μoυ τov καπvό\n[Am]\nΠάλι ψηλά θα, φτάσω\n\n[G]\nΟ αετόσ, πεθαίvει στov αέρα\n[F]       [G]  [Am]\nΕλεύθερoσ και δυvατόσ\n[G]\nΤησ απovιάσ, όταv τov βρίσκει σφαίρα\n[F]       [G]  [Am]    [F] [G] [Am]\nΤov αγκαλιάζει o ουρανόσ\n\n[Am] [Em] [F]-[G]-[C]/[Dm] [Am] [E] [F]-[G]-[Am]\n> 1’58\n\n[Am]             [G]\nΤo αετήσιο δάκρυ μoυ\n[Am]   [F]\nΣτo χώμα δεv θα φτάvει\n[Dm]              [E]\nΘα με ζητάσ τα δειλιvά\n[Am]\nΚι ύπvoσ δεv θα σε πιάvει\n> 2’31\n[G]\nΟ αετόσ πεθαίvει στov αέρα\n[F]       [G]  [Am]\nΕλεύθερoσ και δυvατόσ\n[G]\nΤησ απovιάσ, όταv τov βρίσκει σφαίρα\n[F]       [G]  [Am]      [F] [G] [Am]\nΤov αγκαλιάζει o ουρανόσ (2)\n\nLyrics+ English\n> https://lyricstranslate.com/en/O-aetos-eagle.html\n\nYoutube + lyrics\n> https://youtu.be/RQPZ6GyI1mc?si=LY4kEFMmCxkwe8oK\n\n> #2  50525340424342404220 (mim) /322021203230 (DO)  /434240(2)4240535250/52534042/434240/505253(FA-SOL-LAm) (bordón 5)\n"
  },
  {
    "id": "o-bella-ciao",
    "title": "O Bella ciao",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "popular",
      "tradicional",
      "himno"
    ],
    "file": "canciones/o-bella-ciao.md",
    "content": "---\ntitle: \"O Bella ciao\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"popular\", \"tradicional\", \"himno\"]\n---\n\n## Verso 1\n[Am] [Dm] [Am] [E7] [Am]\nUna mattina mi son svegliato\nO bella ciao, bella ciao,\nBella ciao ciao ciao\nUna mattina mi son svegliato,\ne ho trovato l'invasor.\n\nO partigiano, portami via,\nO bella ciao, bella ciao,\nBella ciao ciao ciao\nO partigiano, portami via,\nChe mi sento di morir.\n\nE se io muoio lassù in montagna,\nO bella ciao, bella ciao,\nBella ciao ciao ciao\nE se muoio lassù in montagna,\nTu mi devi seppellir.\n\nE tu mi devi poi sepellire\nO bella ciao, bella ciao,\nBella ciao ciao ciao\nE tu mi devi poi sepellire,\nSotto l’ombra di un bel fior.\n\nE le genti che passeranno,\nO bella ciao, bella ciao,\nBella ciao ciao ciao\nE le genti che passeranno\nE diranno: “Che bel fior!”\n\nQuesto il fiore del partigiano\nO bella ciao, bella ciao,\nBella ciao ciao ciao\nQuesto il fiore del partigiano\nMorto per la libertà\nMorto per la libertà\nMorto per la libertà\n\n*[Dm] [Gm] [Dm] [A7] [Dm]\n"
  },
  {
    "id": "o-sole-mio",
    "title": "O sole mio",
    "artist": "Popular",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "clásico",
      "tradicional",
      "napolitano"
    ],
    "file": "canciones/o-sole-mio.md",
    "content": "---\ntitle: \"'O sole mio\"\nartist: \"Popular\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"clásico\", \"tradicional\", \"napolitano\"]\n---\n\n## Verso 1\n[G]                                   [C]\nChe bella cosa na jurnata 'e sole\n[D]   [D7]              [G]   -[G]\nN'aria serena doppo na tempesta\n[G]                      [C]     [Cm]\nPe' ll'aria fresca pare gia' na festa\n[G]       [A7]  [D]   [G]\nChe bella cosa na jurnata 'e sole\n\n[G]              [Am7]   [D7]\nMa n'atu sole, cchiu' bello, oi ne'\n[Am]  [F]  [D7]            [G7]\n'O sole mio                     sta 'nfronte a te\n[Cm]             [G]\nO sole, 'o sole mio\n[D7]                        [G]\nSta 'nfronte a te,     sta 'nfronte a te\n[G]                          [C]\nQuanno fa notte e 'o sole se ne scenne\n[D]        [D7]        [G]   -[D7]\nMe vene quase 'na, malincunia\n[G]                   [C]     -[Cm]\nSotto 'a fenesta toia restarria\n[G]               [A7]-[D7]-[G]\nQuanno fa notte e 'o sole   se ne scenne\n\n[G]               [Am7]   [D7]\nMa n'atu sole, cchiu' bello, oi ne'…\n"
  },
  {
    "id": "ochi-chorne",
    "title": "Ochi Chorne (Очи чёрные)",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ruso",
      "tradicional",
      "romance",
      "folk"
    ],
    "file": "canciones/ochi-chorne.md",
    "content": "---\ntitle: \"Ochi Chorne (Очи чёрные)\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"ruso\", \"tradicional\", \"romance\", \"folk\"]\n---\n\n## Transliteración\n[Am]- [E] [Am] [E] [F] / [Dm] [Am] [E]  [Am]\nOchi chorneye, ochi strasnyye\nOchi zhguchiye y prikrasniye\nKak liubliú ya vas, kak bayús sia vas\nSnat uvidiel vas, ya v niedobry chas\n(Elena Frolova)\nSkatiert biélaya, zalitá vinom\nFsie tsyganie spiat, nieprabudnym snom\nLish adin nie spit, piot shampánskaia,\nZa liubof za svaiu, za tsigánskuyu.\n\n## Original\n[Am]  [E]                    [Am]\nОчи чёрные, очи страстные,\n[E]                  [F]\nОчи жгучие и прекрасные!\n[Dm]                      [Am]\nКак люблю я вас, как боюсь я вас!\n[E]                                     [Am]\nЗнать, увидел вас я в недобрый час!\n\n[Am]         [E]             [Am]\nСкатерть белая залита вином\n[E]                      [F]\nВсе цыгане спят, непробудным сном\n[Dm]                           [Am]\nЛишь один не спит пьёт шампанская\n[E]                                   [Am]\nЗа любовь за свою за цыганскую!\n\nОх, недаром вы глубины темней!\nВижу траур в вас по душе моей,\nВижу пламя в вас я победное:\nСожжено на нём сердце бедное.\n"
  },
  {
    "id": "ojos-de-espana",
    "title": "Ojos de España",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/ojos-de-espana.md",
    "content": "---\ntitle: \"Ojos de España\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nOJO\n[Dm]-[A]-[F#m]-[Bm]-[E]-[A]\nSON COMO [A] EL MAR,\nCOMO EL AZUL DEL CIELO\nY COMO EL [E] SOL.\nSON DEL COLOR\nDEL CLAVEL QUE [E7] EMPIEZA\nA [A] DESPERTAR.\nSON ALGO MAS\nQUE LAS ESTRELLAS\n[A7] AL [D] ANOCHECER.\n[Dm] OLE [A] Y [F#m] OLE,\nLOS [Bm] OJOS DE LA [E] ESPAÑOLA\nQUE YO [A] AME.\nS DE ESPAÑA\nYO FUI FELIZ\nMIRANDO AQUELLOS OJOS\nDE MI [E] AMOR.\nYO NUNCA VI\nNI EN EL ARCO [E7] IRIS\nSU [A] COLOR.\nSON ALGO...\nOLE Y OLE...\n[Dm]-[A]-[F#m]\nOJOS [Bm] DE AMOR\n[E] QUE NUNCA [A] [A#] [A] OLVIDARE\n"
  },
  {
    "id": "ojos-negros",
    "title": "Ojos negros",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/ojos-negros.md",
    "content": "---\ntitle: \"Ojos negros\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nYo [Am] vendo unos ojos [E7] negros,\n¿quién me los quiere com[Am]prar?\nLos [Am] vendo por hechi[E7]ceros,\nporque me han hecho llo[Am]rar.\n\n## Coro\n[A7] Cada vez que tengo [Dm] pena,\nme voy a la orilla del [Am] mar\na pregun[E7]tarle a las olas\nsi han visto a mi amor pa[Am]sar.\n"
  },
  {
    "id": "okal",
    "title": "Okal",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/okal.md",
    "content": "---\ntitle: \"Okal\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A] EN UNAS EXCAVACIONES [E] QUE HEMOS HECHO EN NUEVA [A] YORK\nEN UNAS EXCAVACIONES [E] QUE HEMOS HECHO EN NUEVA [A] YORK\nHEMOS DESCUBIERTO [E] COSAS DE MUCHISIMO [A] VALOR\nUNA LATA DE TOMATE, [D] LA CAMA DE [E] DOS [A] AMANTES,\nY UN CONDON CUADRICULADO, [E] DE DON MIGUEL DE [A] CERVANTES\n[D] OKAL, [A] OKAL, [E] OKAL, ES UN PRODUCTO [A] SUPERIOR\n[D] OKAL (CALIENTE, CALIENTE) [A] OKAL, [E] OKAL ES UN PRODUCTO [A] SUPERIOR\nEN OTRAS EXCAVACIONES [E] QUE HEMOS HECHO EN NUEVA [A] YORK\nEN OTRAS EXCAVACIONES [E] QUE HEMOS HECHO EN NUEVA [A] YORK\nHEMOS ENCONTRADO [E] COSAS DE MUCHISIMO [A] VALOR\nUN CONDON [D] FOSILIZADO, DE DON [E] CRISTOBAL [A] COLON\nY UNA TETA [E] DISECADA DE AGUSTINA DE [A] ARAGON\n## Verso 1\nOKAL...\nNO HAY COSA QUE MAS ME [E] JODA QUE PASEAR CUANDO [A] LLUEVE\nNO HAY COSA QUE MAS ME [E] JODA QUE PASEAR CUANDO [A] LLUEVE\nUNA BOTELLA SIN [D] VINO, UNA CAMA [E] SIN [A] MUJERES\nY AL LLEGAR AL CHAMINADE, [E] QUE MI NOVIA TENGA EL [A] MES\nOKAL...\nSE LIBRE ME CAGO EN LA, ES [A] LA COMPRESA, ME CAGO EN LA\nQUE MAS [E] ABSORBE Y MENOS [A] PESA\nSE LIBRE ME CAGO EN LA, ES [A] LA COMPRESA, ME CAGO EN LA\nQUE USAMOS [E] TODOS CUANDO NOS [A] LLEGA\nOKAL...    (TIRA DE LA CUERDA, CHINPUN)\n"
  },
  {
    "id": "ondas-do-douro",
    "title": "Ondas do Douro",
    "artist": "Popular",
    "key": "D",
    "capo": 7,
    "tempo": 100,
    "tags": [
      "portugués",
      "popular",
      "tradicional"
    ],
    "file": "canciones/ondas-do-douro.md",
    "content": "---\ntitle: \"Ondas do Douro\"\nartist: \"Popular\"\nkey: \"D\"\ncapo: 7\ntempo: 100\ntags: [\"portugués\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\nIntro = 1ª [D] [Bm] [Em] [A7] [D7] [G] [Gm] [D] [A] [D]\n\n[D] [Bm] [Em] /[A7] [D/D] [D7] [G] -[Gm]/ [D] [A] [D] [F]\nLinda donzela vem à janela\nQue a tuna passa\nOuve este canto que o teu encanto\nEnche de graça\nOlha p'ra lua que a noite é tua\nE o trovador\nEnamorado canta enlevado\nTrovas de amor.\n\n[Bm] [F#]/ [Bm] [B7] [Em] [Bm] [F#] [B] [A]\nSão teus cabelos\nOndas que o Douro leva pró mar\nLento embalo de melodia que faz sonhar\nBarcos Rabelos\nFeitos da esp’rança de um teu olhar\nE a tuna ronda\nJunto à Ribeira p'ra te cantar.\n\n[D] [Bm] [Em] /[A7] [D/D] [D7] [G] -[Gm]/ [D] [A] [D] [F]\nLinda donzela, vem à janela\nQue a tuna passa\nOuve este canto, que o teu encanto\nEnche de graça\nOlha p’ra lua que a noite é tua\nE o trovador\nEnamorado canta enlevado\nTrovas de amor.\n\n[Bm] [F#]/ [Bm] [B7] [Em] [Bm] [F#] [B] [A]\nLevo nos olhos a tua imagem brando fulgor\nLevo a saudade deixo esta trova ao teu amor\nPõe um sorriso, não te entristeças se a tuna parte\nQue o estudante eterno amante virá cantar-te.\n\n[D] [Bm] [Em] /[A7] [D/D] [D7] [G] -[Gm]/ [D] [A] [D] [Gm]/ [D] [A] [D]\nLinda donzela vem à janela\nQue a tuna passa\nOuve este canto que o teu encanto\nEnche de graça\nOlha p'ra lua que a noite é tua\nE o trovador\nEnamorado canta enlevado\nTrovas de amor.\nEnamorado, canta enlevado\nTrovas de amor.\n"
  },
  {
    "id": "oracion-del-remanso",
    "title": "Oración del remanso",
    "artist": "Jorge Fandermole",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folklore",
      "argentino",
      "acústico"
    ],
    "file": "canciones/oracion-del-remanso.md",
    "content": "---\ntitle: \"Oración del remanso\"\nartist: \"Jorge Fandermole\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"folklore\", \"argentino\", \"acústico\"]\n---\n## Intro\n[D7] [G] [Em] [C] [D7] [G] [C] [G] [Em]\n\n[G] Soy de la orilla [Em] brava, del agua turbia y la correntada\n[C] Que baja hermosa por su bar[D7]rosa profundidad\n[Am7] Soy un paisano [F] serio, soy gente [G] del remanso Va[Em]lerio\n[C] Que es donde el cielo [D7] remonta vuelo en [G] el Paraná. [C]\n\n[G] Tengo el color del [Em] río, y su misma voz en mi canto sigo\n[C] Del agua [Am] mansa y su suave [D7] danza en el corazón\n[Am] Pero a veces os[F]cura, va turbu[G]lenta en la ciega hon[Em]dura\n[C] Y se hace brillo en [D7] este cuchillo de [G] pescador.\n\n[Em] Cristo de las [C] redes, [D7] no nos aban[G]dones,\n[Em] Y en los espi[C]neles, [D] déjanos tus [G] dones\n\n[D7] No pienses que nos per[Am]diste, es que la pobreza nos pone tristes\n[C] La sangre [D7] tensa y uno no piensa más [G] que en morir. [G7]\n\n[C] /:Agua del río [F] viejo, llévate [G] pronto este canto [Em] lejos\n(2ª vez, pausa)\n[C] Que está acla[D7]rando y vamos pescando para [G] vivir.\n(2ª vez del estribillo :/)\n\n[G] Llevo mi sombra a[Em]lerta, sobre la escama del agua abierta\n[C] Y en el re[D7]poso vertiginoso del espinel.\n[Am7] Sueño que alzo la [F] proa, y subo a la [G] luna en la ca[Em]noa\n[C] Y allí des[D7]canso, hecha un re[G]manso, mi propia [C] piel.\n\n[G] Calma de mis do[Em]lores, ay, Cristo de los pescadores\n[C] Dile a mi a[D7]mada, que está apenada esperándome,\n[Am7] Que ando pensando en [F] ella, mientras voy va[G]deando las es[Em]trellas\n[C] Que el río está [D7] bravo y estoy cansado para [G] volver.\n"
  },
  {
    "id": "over-the-rainbow",
    "title": "Over the Rainbow / What a Wonderful World",
    "artist": "Israel Kamakawiwoʻole",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "hawaiian",
      "balada",
      "classic",
      "inglés"
    ],
    "file": "canciones/over-the-rainbow.md",
    "content": "---\ntitle: \"Over the Rainbow / What a Wonderful World\"\nartist: \"Israel Kamakawiwoʻole\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"hawaiian\", \"balada\", \"classic\", \"inglés\"]\n---\n\n## Verso 1\n[C] [G] [Am] [F] [C] [Em] [F] [C] [C] [E7] [Am] [F]\nOoh\n\n[C] Somewhere [Em] over the rainbow, [F] way up [C] high,\n[F] And the [C] dreams that you dream of, [G] once in a lulla[Am]by… [F]\n[C] Oh, somewhere [Em] over the rainbow, [F] bluebirds [C] fly\n[F] And the [C] dreams that you dreamed of, [G] dreams really do come [Am] true… [F]\n\n[C] Someday I’ll wish upon a star, [G] wake up where the clouds are far behind, [Am] me… [F]\n[C] Where trouble melts like lemon drops, [G] high above the chimney tops, that’s where, [Am] you’ll find [F] me…\n\n[C] Oh, somewhere [Em] over the rainbow, [F] bluebirds [C] fly\n[F] And the [C] dream that you dare to, oh [G] why, oh why can’t [Am] I… [F]\n\n[C] Well I see, [Em] trees of green and, [F] red roses [C] too,\n[F] I'll watch them [C] bloom for, [E7] me and [Am] you\n[F] And I, [G] think to myself: [Am] What a wonderful [F] world!\n\n[C] Well, I see [Em] skies of blue and I [F] see, clouds of [C] white,\n[F] And the brightness of [C] day [E7] highlight the [Am] dark\n[F] And I think to my[G]self: What a wonderful [C] world! [F] [C]\n\n[G] The colors of the rainbow, so [C] pretty in the sky\n[G] Are also on the faces, of [C] people passing by\n[F] I see friends shaking [C] hands saying, [F] \"How do you [C] do?\"\n[F] They're really [C] saying, [Dm] \"I, [G] I love you\"\n\n[C] I hear babies [Em] cry and [F] I watch them [C] grow.\n[F] They'll learn much [C] more [E7] than we'll [Am] know\n[F] And I think to my[G]self: What a wonderful [Am] wooorld, [F] wooorld\n\n[C] Someday I’ll wish upon a star, [G] wake up where the clouds are far behind, [Am] me… [F]\n[C] Where trouble melts like lemon drops, [G] high above the chimney tops, that’s where, [Am] you’ll find [F] me\n\n[C] Somewhere [Em] over the rainbow, [F] way up [C] high,\n[F] And the [C] dream that you dare to, oh [G] why, oh why can’t [Am] I… [F]\n\n[C] [Em] [F] [C] [C] [E7] [Am] [F]\nOoh\n"
  },
  {
    "id": "pa-todo-el-ano",
    "title": "Pa' todo el año",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/pa-todo-el-ano.md",
    "content": "---\ntitle: \"Pa' todo el año\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nPor tu a[G]mor que tanto quiero y tanto ex[D7]traño,\nque me sirvan otra copa y muchas [G] más;\nque me sirvan de una vez pa' todo el [D7] año,\nque me pienso emborrachar hasta el fi[G]nal.\n\n## Coro\nSi me [G7] ven que estoy llorando por su [C] culpa,\nno se [D7] burlen ni me tengan compa[G]sión;\nque una [E7] pena como esta no se a[Am]paga\nsin la [D7] lumbre del tequila y del a[G]mor.\n"
  },
  {
    "id": "pajaro-chogui",
    "title": "Pájaro chogüí",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/pajaro-chogui.md",
    "content": "---\ntitle: \"Pájaro chogüí\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nCuenta la le[G]yenda que en un árbol se encon[D7]traba\nencarama[Am]do un indiecito guara[G]ní;\nque sobre un tronco una paloma se apor[D7]taba\ny con su [Am] flecha la quiso perse[G]guir.\n\n## Coro\nChogüí, cho[C]güí, chogüí, cho[G]güí,\ncantando [D7] va, volando [G] va;\nchogüí, cho[C]güí, chogüí, cho[G]güí,\nlindo pa[D7]jarito de mi corre[G]dor.\n"
  },
  {
    "id": "para-volver-a-volver",
    "title": "Para volver a volver",
    "artist": "Siempre Así",
    "key": "C",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "rumba",
      "español",
      "popular"
    ],
    "file": "canciones/para-volver-a-volver.md",
    "content": "---\ntitle: \"Para volver a volver\"\nartist: \"Siempre Así\"\nkey: \"C\"\ncapo: 2\ntempo: 100\ntags: [\"rumba\", \"español\", \"popular\"]\n---\n## Intro\n[C] [A7] [Dm] [G7] [C] (2)\n\n[C] Para volver a vol[A7]ver, no te marches a[Dm]hora, de una [G7] vez quéda[C]te,\nA ti te falta el co[A7]raje, ese que a mí me [Dm] sobra, para [G7] nunca vol[C]ver.\n[C] Para decir que te [A7] vas, y al doblar esa es[Dm]quina, que solo [G7] sabes llo[C]rar,\nPara eso no digas [A7] nunca que no cabe la [Dm] duda, de que un [G7] día te i[C]rás.\n\n[C] Para volver a vol[C7]ver, como has [F] vuelto mil [Fm] veces\n[C] Para decir que te [A7] vas, y al fi[Dm]nal te arre[G7]pientes\n[C] Deja tu orgullo co[C7]rrer, deja de [F] hablar y te [Fm] callas\n[C] No digas más que te [A7] marchas, no digas [Dm] más que te marchas, [G7] para volver a vol[C]ver (2)\n"
  },
  {
    "id": "parate",
    "title": "Párate",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/parate.md",
    "content": "---\ntitle: \"Párate\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nInstrumental: [Gm] - [D] - [B7] - [Em] - [A] - [D]\nTU SABES BIEN QUE ME [D] ENAMORO DE TU BOCA\n## Verso 1\nCUANDO ME MIRAS EN SILENCIO ENTRE LA GENTE\nTU SABES BIEN QUE ALGUNA [G] PIEZA SE DISLOCA\nDENTRO DE [E] MI CUANDO ME MIRAS [A] FIJAMENTE\nPERO TU SABES BIEN QUE [D] CUANDO YO TE CANTE\nBAJO LA [F#] LUNA DE SEVILLA EN TU [Bm] BALCON\nCOMO NINGUN DESCONOCIDO [E] HABRA DELANTE\nENTONCES TU ME [A] ENTREGARAS TU CORAZON\n## Estribillo\nY DIRAS PARATE , PARATE [D] , PARATE\nY DIRAS CANTAME [A#] , CANTAME , [D] [A] CANTAME\nY DIRAS MIRAME , MIRAME [G] , MIRAME\nY DIRAS BESAME , [E] BESAME , BESAME [A] B I S\n[Gm] CUANDO PASE CON MI [D] TUNA\nCANTANDO [B7] BAJO LA [Em] LUNA\nDE MI [A] SEVILLA [D] MUJER\nInstrumental completo del estribillo y se toca entera otra vez.\n"
  },
  {
    "id": "parranda-santacrucera",
    "title": "Parranda santacrucera",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/parranda-santacrucera.md",
    "content": "---\ntitle: \"Parranda santacrucera\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nPARRAND\nA SIXTO LE [D] CONSTRUYERON\nENTRE [G] FEBLES Y [A7] TEXEIRA\nUN TIMPLE PA QUE TOCARA\nCON ROJAS LAS [D] MALAGUEÑAS\nY DESPUES QUE LE PUSIERON\nLAS CUERDAS [G] AL TIMPLE [A7] NUEVO\nACORDARON ESTRENARLO\nLLENDO A CASA DEL [D] PUNTERO\nTOMAS [D7] DENIZ QUE [G] ALLI [A7] ESTABA\nE\nCON SU PALO DE MEMBRILLO\nA AQUEL QUE [A7] [G] [D7] DESAFINABA\nR\nLE DABA UN VARISCACILLO\nLE DABA UN [A7] [G] [D7] VARISCACILLO\nR\nCON SU PALO DE MEMBRILLO\nTRAJERON A MARCELINO\nLITA FRANQUIS, JUAN [A7] [G] CORDERO\nTROVADORES DE LOS CAMPOS\nDE LA TIERRA LOS [D] PRIMEROS\nEL VENTOSO CON LA CAÑA\nCANTANDOLE A [G] LA [A7] FAROLA\nLLEGO ALEGRE IMPROVISANDO\nASI DECIA LA [D] COPLA\nA SANTACRUCERA\nESTA NOCHE [D] NO ALUMBRA\nLA FAROLA [G] DEL [A7] MAR\nESTA NOCHE NO ALUMBRA\nPORQUE NO TIENE [D] GAS\nPORQUE YA TIENE GAS\nPORQUE [G] YA TIENE [A7] GAS\nESTA NOCHE SI ALUMBRA\nLA FAROLA DEL [D] MAR\n[D]-[G]-[A7]-[D]-[F]-\nR [A7] [F] [C] [A#] RE\nERAN LAS FIESTAS DE MAYO\nPLAZA ISLA DE [G] LA [A7] MADERA\nESE ENCONTRARON PARRANDEANDO\nCON DOMINGO [D] BERENGÜELA\nEAURORA ALEMAN CANTANDO\nAQUEL CANTAR [G] QUE [A7] EMPEZABA\nALLA EN LAS FALDAS DEL TEIDE\nSI ES QUE EL TEIDE\nTIENE [D] FALDAS\nAL FIN LLEGO PACO ZUPPO\nCON EL PITO Y [A7] [G] CARAMELOS\nY CANTARON RIKI-RAKA\nVIVAN LOS [D] SANTACRUCEROS\n"
  },
  {
    "id": "parrandero-canario",
    "title": "Parrandero canario",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/parrandero-canario.md",
    "content": "---\ntitle: \"Parrandero canario\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nPARRA\n[A] SOY UN MAGO [E7] [D] PARRANDERO\nQUE VENGO A CANTAR [A] AQUI\nLAS [Dm] CANCIONES DE LA [E7] TIERRA\nSI ME LAS QUIEREN [A] OIR\nRISCO DE [D] SAN [E7] NICOLAS\nL\nCUANTAS PARRANDAS ME DEBES\nCUANTAS [Dm] CHISPAS HE [E7] COGIDO\nAL ZOCO DE TUS [A] PAREDES\nAhí [A7] viene maestro [E7] [D] Lorenzo\nDE LA FIESTA DEL [A] TABLERO\nAhí [A7] viene maestro [E7] [D] Lorenzo\nDE LA FIESTA DEL [A] TABLERO\n[A7] ESCORADO A [E7] [D] BARLOVENTO\nCOMO SI FUERA UN [A] VELERO\nDE LA FIESTA DEL TABLERO\nCOMO SI FUERA UN VELERO\nDE LA FIESTA DEL TABLERO\nLOS SIMBOLOS DEL CANARIO\nSON EL TIMPLE Y EL SUDOR\n[A] LOS SIMBOLOS [A7] DEL [E7] [B7] [D] CANARIO\n[A]\nNDERO CANARIO\nSON EL TIMPLE Y EL ZURRON\nEL MOJO Y EL [E7] [B7] [D] [A7] ESCALDON\nY EL VINO QUE BEBE A [A] DIARIO\nY EL VINO [A7] QUE BEBE [D] A [E7] [B7] DIARIO\nSON EL TIMPLE Y EL [A] ZURRON\nUNA SABANA [D] UNAS [E7] CAÑAS\nCARNE, COCHINO, BUEN [A] VINO\nPAN, [Dm] ACEITE Y UN [E7] BRASERO\nYA ESTA EN PLANTA\nEL [A] VENTORRILLO\nCON VINO [D] TINTO DEL [E7] MONTE\nRON DE ARUCAS [A] CARAJACA\nTRES [Dm] CANARIOS Y UN [E7] TIMBEQUE\nY YA ESTA LA JUERGA [A] ARMADA\nSANTA CRUZ ESTA [D] EN UN [E7] LLANO\nY MAS ARRIBA LA [A] CUESTA\n[A7] ECHA VINO [D] VENDEDORA\nQUE A MI DINERO [E7] ME [A] CUESTA\n[A7] ECHA VINO [D] VENDEDORA\nQUE A MI DINERO [E7] ME [A] CUESTA\n"
  },
  {
    "id": "parrandero",
    "title": "Parrandero",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/parrandero.md",
    "content": "---\ntitle: \"Parrandero\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A]-[E]-[A] (bis)\nTANTO ME [A] GUSTA EL VINO,\n## Verso 1\nME VA LA PARRANDA,\nTODO SE ME VA EN EL [E] QUEHACER\nPARA ENAMORAR A ESA PERFIDA MUJER [A] (BIS).\nBELLO ES AMAR [A] A UNA [E] MUJER,\nPERO ES MEJOR A [A] 103,\nPORQUE EL [F#] AMOR ES BELLO Y [Bm] TRAICIONERO,\nYO SOY UN [A] PARRANDERO, POR [E] QUE LO VOY A [A] NEGAR.\nSI ESTO ES [A] ASI, QUE LE VOY A [E] HACER\nSI EN EL AMOR TODO ES [A] PERDER.\nPORQUE EL [F#] AMOR ES CIEGO Y [Bm] TRAICIONERO,\nYO SOY UN PARRANDERO, [A] POR QUE [E] LO VOY A [A] NEGAR.\n[A]-[E]-[A] (bis)\nBELLO ES AMAR...\nSI ESTO ES ASI...\n"
  },
  {
    "id": "pasacalles-de-garita",
    "title": "Pasacalles de garita",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/pasacalles-de-garita.md",
    "content": "---\ntitle: \"Pasacalles de garita\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A]-[D]-[A]-[D]-[A]-[E7]-[A]\n[Am] MALAGA DE MADRUGADA [Dm] DUERME BAÑADA DE [Am] LUNA\n[E7] CUANDO ALEGRE POR SUS [Am] CALLES, [Dm] CANTANDO PASA [F] LA [E7] TUNA\n[Am] BAJO UN BALCON SE DETIENE [Dm] Y [G7] SE DETIENE HASTA EL [C] VIENTO\n[A7] PARA ESCUCHAR LAS CANCIONES [Dm] QUE [F] DICEN CON DULCE [E7] ACENTO\n[A] MUJER LLENA DE ILUSION, QUE SURGES ENTRE LAS [E7] FLORES\nQUE CUELGAN DE TU BALCON A ESCUCHAR NUESTRAS [A] CANCIONES\nAY, MUJER DE OJOS OSCUROS, [D] BRILLANDO ENTRE LOS [A] ROSALES\n[D] HOY POR TI CANTA LA [A] TUNA, HOY POR TI CANTA LA [E7] TUNA\nTUNA DE [A] FILOSOFIA\n[Am] EL BALCON SE QUEDO SOLO [Dm] PERO LA CANCION [Am] QUEDO\n[E7] SURGIO HACIENDOSE [Am] BRILLANTE Y [Dm] EN EL [F] CIELO SE [E7] PRENDIO\n[Am] CONVERTIDA EN UN [Am] LUCERO [G7] TODAS LAS NOCHES [C] SALDRA\n[A7] Y AL DESPUNTAR CADA [Dm] AURORA A TU [F] BOHIO [E7] CANTARA\n## Verso 1\nMUJER LLENA DE ILUSION...\n"
  },
  {
    "id": "paseando-por-la-mezquita",
    "title": "Paseando por la mezquita",
    "artist": "Medina Azahara",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock andaluz",
      "español",
      "70s"
    ],
    "file": "canciones/paseando-por-la-mezquita.md",
    "content": "---\ntitle: \"Paseando por la mezquita\"\nartist: \"Medina Azahara\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"rock andaluz\", \"español\", \"70s\"]\n---\n\n## Verso 1\n(Medina Azahara ‘79)\n\n[Em] Pensaba una noche a [D] solas\nEn quien llegaría al [Em] cielo\nPaseaba por la mez[D]quita,\nEstuve un tiempo en si[Em]lencio\n\n[Em] Con el cuerpo destro[D]zado\nLleno de ira y des[Em]precio\nPor tantas humilla[D]ciones\nQue hace pasar por el [Em] tiempo\n\n[Em] Nos unimos en si[D]lencio\nCon una esperanza [Em] nueva\nDe ver surgir en el [D] cielo\nUnida nuestra ban[Em]dera\n"
  },
  {
    "id": "payador",
    "title": "Payador",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/payador.md",
    "content": "---\ntitle: \"Payador\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[A7]-[Dm]-[A7]-[Dm]-[D7]-[Gm]-[C]-[F]\n[A7]-[Dm]\n[Dm] LUCIENDO UN CHAMBERGO [D] [A7] CASTO\n## Verso 1\nCRUZA LA LLANURA LA GENTIL FIGUR\nDE LA TRADICION, EL [A7] PAYADOR.\nPRENDIDO EN [Em] SU [A7] CHIRIPA\nLLEVA ROSETONES DE LOS CORAZON\nDE LAS QUE RINDIO CON [Dm] SU CANTA\nSI ALGUNA LE [A7] MIRA AL [Dm] PASAR,\nE7\nLA GUITARRA LLORA Y ES LA QUE ENAM\nCUANDO VE RENDIDO A [Gm] SU SEÑOR;\nHASTA HACERLA SUSPIRAR\nCON SU ACENTO [Dm] ARRULLADOR,\n[A7] DULCE, LA GUITARRA ENTONA EL PAYA\n[D] CLAVEL [A] DE [D] AMOR,\nFLORECITA DE MAYO SOY TU PAYADOR;\n[Em] JAMAS [A] PODRE\nVIVIR SIN TUS HALAGOS, [D] DE AMOR MORIR\nTE HARE [D] [A] [D] FELIZ,\nPAYADOR\n-[A#]-\nm\n[E] [D7] R\nMI ALMA YA NO LLORA AL DECIRTE QUE\n[G]\nA\nSI.\n[G] SUMIDO [A7] EN EL [Bm] [D] DOLOR,\n[Em]              [A]          [D]-\n[D7] ES\nQUISIERA SER TU DUEÑO, SOY TU\nPAYADOR.(BIS)\nR.\n[Dm] [A7] [Dm] [Gm] [D7] [Dm] [A7] [Dm] [A7] R\n[Dm] DESPUES QUE HA [A7] LOGRADO EL [Dm] AMOR\nORA\nDE SU PRENDA AMADA, LA FLOR DESHOJADA,\nCON SU DULCE SON SE VA [A7] EL CANTOR.\nMONTADO EN [Em] SU PINGO [A7] TROTON\n[D] CRUZA LA LLANURA LA GENTIL FIGURA\nDOR.\nDE LA TRADICION, EL [Dm] PAYADOR.\n[A7]            [Dm]\n[A] SI ALGUNA LE NIEGA EL AMOR,\nOTRA CHICA LINDA, DE BOQUITA [D7] LINDA,\nCON SU CUBRESOL HA [Gm] DE MIRAR;\nE.\nHASTA HACERLA SUSPIRAR\nCON SU ACENTO [Dm] ARRULLADOR,\n[A7] DULCE, LA CANCION ENTONA EL [D] PAYADOR.\nCLAVEL [D] DE [D] [A] AMOR...\nTE HARE [D] [A] [D] FELIZ,...\n"
  },
  {
    "id": "pedro-navaja",
    "title": "Pedro Navaja",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/pedro-navaja.md",
    "content": "---\ntitle: \"Pedro Navaja\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[F#m]                               [B7]\nMIRA Y SONRIE Y EL DIENTE [E] DE ORO VUELVE A BRIL\n[Db7]\nMIENTRAS CAMINA [F#m] PASA LA [B7] VISTA DE ESQUINA\n## Verso 1\nESQUINA\nNO SE VE UN [F#m] ALMA ESTA DESIERTA [B7] TOA LA AVENI\n[Db7]\nCUANDO DE PRONTO [F#m] ESA [B7] MUJER SALE DEL ZAGUÁN\n[F#m]                         [B7]\nY PEDRO NAVAJA APRIETA [E] EL PUÑO DENTRO´L GABAN\nFA                                                  RE7                        S\n-[C7]\nRO NAVAJA\nIm-MIRA PA UN LADO MIRA PAL OTRO Y NO VE A NADIE\n[C7] Y A LA [Gm] CARRERA PERO SIN [C7] RUIDO CRUZA LA [F] CALLE\nY MIENTRAS [D7] TANTO, EN LA OTRA [Gm] ACERA, [C7] VA ESA MUJER\nINAR                 SOLm                                 DO7\nREFUNFUÑANDO PUES NO [F] HIZO PLATA CON QUE COMER\n[D7]\nMIENTRAS CAMINA [Gm] DEL VIEJO [C7] ABRIGO SACA UN\nÑALREVÓLVER\nIm-                     SOLm                        DO7\nY VA GUARDANDO EN SU [F] CARTERA PA QUE NO ESTORBE\nUN 38 SMITH AND [D7] WESSON DEL [C7] [Gm] ESPECIAL\nQUE CARGA [Gm] ENCIMA PA QUE LA [C7] LIBRE DE TODO [F] MAL\n[G]                                              [E7]\nY PEDRO NAVAJA PUÑAL [Am] EN [D7] MANO LE FUE PA ENCIMA\n[Am]                            [D7]\nEL DIENTE DE ORO LE [G] IBA ALUMBRANDO TOA LA\nAVENIDA\nA                                                          [E7]\nMIENTRAS REÍA EL [Am] PUÑAL [D7] HUNDÍA SIN COMPASIÓN\n[D7] [Am] VEZSOL\nCUANDO DE PRONTO SONÓ UN DISPARO COMO UN\nCAÑÓN\nA\n[A]                                                        [F#7]\nY PEDRO NAVAJA [Bm] CALLO EN LA [E7] ACERA MIENTRAS VEÍA A\nESA MUJER\n[B7]                                     [E7]\nQUE REVÓLVER EN MANO [A] Y DE MUERTE HERIDA A ÉL LE\nDECIA\n[F#7] MISIm-MI7\nCIALO QUE PENSABA:\"HOY NO ES MI DIA Y ESTOY SALÁ.\nPEDRO [Bm] NAVAJA TU ESTAS [E7] PEOR TU ESTAS EN [A] NÁ\"\nAN                                                                        FA#7\nY CREAME GENTE QUE [Bm] AUNQUE [E7] HUBO RUIDO NADIE\nLARSALIÓ\n[B7]                                   [E7]\nA NO HUBO CURIOSOS, NO [A] HUBO PREGUNTAS, NADIE\nLLORÓ\n[F#7] [E] DASIm-MI7\nSOLO UN BORRACHO CON LOS DOS CUERPOS SE\nTROPEZÓ\n[Bm]                                       [E7]\nCOGIÓ EL REVÓLVER, [A] EL [A7] PUÑAL, LOS PESOS Y SE\nOLm MARCHÓ\n[D]                             [Dm]                        [A]\nY TROPEZANDO SE FUE CANTANDO DESAFINAO\n[D]                                    [E7]\nEL CORO QUE AQUÍ LES [A] TRAJE MIRA EL MENSAJE D\nCANCION\n[F#7] LA VIDA TE DA [Bm] SORPRESAS, [E7] SORPRESAS TE DA LA VI\nPEDRO [F#7] NAVAJA, MATON DE [Bm] ESQUINA\nQUIEN A HIERRO MATA [E7] A HIERRO [A] TERMINA\n[F#7]                     [Bm]                  [E7]\nLA VIDA TE DA SORPRESAS, [A] SORPRESAS TE DA LA VI\n[F#7]                    [Bm]                 [E7]\nMIRA PEDRITO PISABA [A] FUERTE PERO HOY SE ACABÓ\nSUERTE\n[F#7]                       [Bm]                 [E7]\n[A]\nLA VIDA TE DA SORPRESAS, SORPRESAS TE DA LA VIDA\nVAYA CARNADA [F#7] QUE [Bm] PUSISTE\n[E] QUERÍAS UNA [E7] SARDINA Y PESCASTE UN [A] TIBURÓN\n[E7] [Bm] [F#7] [A] DALA\nLA VIDA TE DA SORPRESAS, SORPRESAS TE DA LA VIDA\nANDA [F#7] PEDRITO CAMINA CON [Bm] PESCAO\nANDA [E7] PEDRITO CAMINA [A] BACALAO\n[E7] [Bm] [F#7] DALA\nLA VIDA TE DA SORPRESAS, SORPRESAS TE DA LA VIDA\nTU SE ACABÓ\n"
  },
  {
    "id": "peraj",
    "title": "Peraj (פרח)",
    "artist": "Popular",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "hebreo",
      "balada",
      "popular"
    ],
    "file": "canciones/peraj.md",
    "content": "---\ntitle: \"Peraj (פרח)\"\nartist: \"Popular\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"hebreo\", \"balada\", \"popular\"]\n---\n\n## Transliteración\n[C] [Dm] [G7] [C] (2)\nSham beafar utjelet,\nJelkat shalom yEshná\nNumi, peraj, numi,\nNumi yaldá ktaná\n\n[Am] [Dm] [G7] [C] (2)\nEt hajaim, lakju laj,\nHo miljamot kdoshot\nMalaajim baju laj,\nBeeinaim, yaveshot\n\n[G] [Am] [D] [G] (2)\nEt jiujej tinoket, kavrú baadamaá\nEj someaj sheket, mitoj amehumá.\nMi shelajats al hedek,\nDam et libó majtim\nBemiljamot letsedek\nGam yeladim metim\n\n[Am] [Dm] [G7] [C]\nEt hajaim, lakju laj,\nHo miljamot kdoshot\nMalaajim baju laj,\nBeeinaim, yaveshot\n\n[G] [Am] [D] [G] (2)\nSham beafar utjelet,\nJelkat shalom yashná\nNumi, peraj, numi,\nNumi yaldá ktaná.\n\n## Original\n[C] [Dm] [G7] [C] (2)\nשם, בעפר ותכלת\nחלקת שלום ישנה\nנומי פרח, נומי\nנומי ילדה קטנה\n\n[Am] [Dm] [G7] [C]\n\nאת החיים לקחו לך\nהו, מלחמות קדושות\nמלאכים בכו לך\nבעיניים יבשות\n\n[C] [Dm] [G7] [C] (2)\n\nאת חיוכך, תינוקת\nקברו באדמה\nאיך צומח שקט\nמתוך המהומה\n\nמי שלחץ על הדק\nדם את ליבו מכתים\nבמלחמות לצדק\nגם ילדים מתים\n\n[Am] [Dm] [G7] [C]\nאת החיים לקחו לך\nהו, מלחמות קדושות\nמלאכים בכו לך\nבעיניים יבשות\n\n[C] [Dm] [G7] [C] (2)\nשם, בעפר ותכלת\nחלקת שלום ישנה\nנומי פרח, נומי\nנומי ילדה קטנה\n"
  },
  {
    "id": "perfect",
    "title": "Perfect",
    "artist": "Ed Sheeran",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "2010s",
      "inglés"
    ],
    "file": "canciones/perfect.md",
    "content": "---\ntitle: \"Perfect\"\nartist: \"Ed Sheeran\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"2010s\", \"inglés\"]\n---\n\n## Intro\n[G]\n\n## Verso 1\n[G] I found a love [Em] for me\nDarling, just [C] dive right in and follow my [D] lead\nWell, I found a [G] girl, beautiful and [Em] sweet\nOh, I never [C] knew you were the someone waiting for [D] me\n'Cause we were just kids when we [G] fell in love\nNot knowing [Em] what it was, I will not [C] give you up this [D] time\nDarling, just [G] kiss me slow, your heart is [Em] all I own\nAnd in your [C] eyes you're holding [D] mine\n\n## Coro\nBaby, [Em] I'm [C] dancing in the [G] dark with you be[D]tween my arms\n[Em] Barefoot on the [C] grass, [G] listening to our [D] favorite song\nWhen you [Em] said you looked a [C] mess, I whispered [G] underneath my [D] breath\nBut you [Em] heard it, darling, [C] you look [D] perfect to[G]night\n\n## Verso 2\nWell, I found a [G] woman, stronger than [Em] anyone I know\nShe shares my [C] dreams, I hope that someday I'll share her [D] home\nI found a [G] love to carry [Em] more than just my secrets\nTo carry [C] love, to carry children of our [D] own\nWe are still kids, but we're [G] so in love, fighting a[Em]gainst all odds\nI know we'll [C] be alright this [D] time\nDarling, just [G] hold my hand, be my girl, I'll [Em] be your man\nI see my [C] future in your [D] eyes\n\n## Coro\nBaby, [Em] I'm [C] dancing in the [G] dark with you be[D]tween my arms\n[Em] Barefoot on the [C] grass, [G] listening to our [D] favorite song\nWhen I [Em] saw you in that [C] dress, looking so [G] beautiful\nI [D] don't deserve this, [Em] darling, you look [C] perfect to[G]night\n\n## Solo\n[Em] [C] [G] [D]\n\n## Coro\nBaby, [Em] I'm [C] dancing in the [G] dark with you be[D]tween my arms\n[Em] Barefoot on the [C] grass, [G] listening to our [D] favorite song\nI have [Em] faith in what I [C] see, now I know [G] I have met an [D] angel in person\nAnd [Em] she looks [C] perfect, no I [D] don't deserve this\nYou look [G] perfect tonight\n"
  },
  {
    "id": "perfidia",
    "title": "Perfidia",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/perfidia.md",
    "content": "---\ntitle: \"Perfidia\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D] [Cm] [D] [D#] [Cm] [Gm] [Cm] [Gm] RECITADO:\n[Gm]\nNADIE, COMPRENDE [Cm] LO QUE SUFRO YO\n[D7] CANTO, PUES YA NO PUEDO [Gm] SOLLOZAR\nSOLO, TEMBLANDO DE ANSIEDAD [Cm] ESTO\n[A7] TODOS, ME MIRAN Y SE [D7] VAN\n[G]-[Em]-[Am]-RE7(BIS)\n[Am] [Em] [G] MUJER\n[D7] SI PUEDES TU CON [G] DIOS [Am] [Em] HABLAR\n[D7] PREGUNTALE SI [G] YO ALGUNA [Em] VEZ\nTE [Am] HE DEJADO [C] DE [B7] ADORAR\n[G] EL [Am] [Em] MAR\n[D7] ESPEJO DE [G] MI [Am] [Em] CORAZON\nLAS [D7] VECES QUE ME HA [G] VISTO [Em] LLORAR\nLA [Am] PERFIDIA [C] DE TU [B7] AMOR\nHE BUSCADO DONDE [Am] QUIERA QUE YO V\n## Verso 1\nPERFIDIA\n7\nY NO TE PUEDO [B7] HALLAR\nPARA QUE QUIERO [Am] OTROS BESOS\n[D7]\nYSI TUS LABIOS NO [B7] ME QUIEREN YA BESAR\n[G] Y [Am] [Em] TU,\n[D7] QUIEN SABE POR [G] DONDE [Am] [Em] ANDARAS\n[D7] QUIEN SABE QUE [G] AVENTURAS [Em] TENDRAS\nQUE [Am] LEJOS [D7] ESTAS DE [G] MI\n[Em] [G] EL [D7] [Am] MAR...\n[G] Y [Am] [Em] TU,\nQUIEN [D7] SABE POR [G] DONDE [Am] [Em] ANDARAS\nOYQUIEN [D7] SABE QUE [G] AVENTURAS [Em] TENDRAS\n[Am] QUE [D7] LEJOS ESTAS [Em] [G] DE [D7] [Am] MI,\n[G]-[Em]-[Am]-[D7]\nDE [E], (AD LIBITUM)\n"
  },
  {
    "id": "perfume-de-carnaval",
    "title": "Perfume de carnaval",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/perfume-de-carnaval.md",
    "content": "---\ntitle: \"Perfume de carnaval\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nPERFU\nMe voy sólo con mi suerte\nla llevaré en mi recuerdo\nbajo un añoso algarrobo\ncortaba el ángel pañuelo\nbailando una vieja zamba\nyo le entregaba mi sueño.\nEl Sol quemaba en la tarde\nsiluetas que parecían\nfantasmas amarillentos\nllenos de tierra y de vida,\ny yo rendido a tus ojos\nsintiendo que me querías.\nAy, perfume de Carnaval\nyo ya nunca me he de olvidar,\nME DE CARNAVAL\nsu piel llevaba el aroma\nde flor y tierra mojada,\nbellos recuerdos que siempre\nlos llevo dentro del alma.\n## Instrumental\nAy tiempos, donde han quedado\ndonde he perdido mi sueño,\nquién sabe si ella se acuerda\nde un viejo mes de febrero,\ny de aquel baile del campo\ny de mi amor verdadero.\nNo quise decirle nada\nla amé en silencio esa tarde\ny sobre sus trenzas negras\ndejé mi copla sentida,\nme fui llevando sus ojos\nun Miércoles de Ceniza.\nAy, perfume de Carnaval…\n"
  },
  {
    "id": "pero-a-tu-lado",
    "title": "Pero a tu lado",
    "artist": "Los Secretos",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "español",
      "balada"
    ],
    "file": "canciones/pero-a-tu-lado.md",
    "content": "---\ntitle: \"Pero a tu lado\"\nartist: \"Los Secretos\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"español\", \"balada\"]\n---\n\n## Verso 1\n> (AC)\n(Instr)\n[G] [D] [Em]\n\n[G] He muerto y [D] he resuci[Em]tado.\n[C] Con mis ce[D]nizas, un árbol he plan[G]tado,\nSu fruto ha [Em] dado\n[C] Y desde [D] hoy, algo ha empe[G]zado. [D]\n\n[G] He roto [D] todos mis po[Em]emas,\n[C] Los de tris[D]tezas y de [G] penas,\nLo he pen[Em]sado\n[C] Y hoy sin du[D]dar, vuelvo a tu [G] lado. [G7]\n\n[C] Ayúdame [D] y te habré ayu[G]dado,\n[Em] Que hoy he so[C]ñado en otra vida,\n[Am] En otro [D] mundo… pero a tu [G] lado\n\n[G] Ya no per[D]sigo sueños [Em] rotos,\n[C] Los he co[D]sido con el hilo de tus [G] ojos,\nY te he can[Em]tado\n[C] Al son de a[D]cordes, aún no inven[G]tados. [G7]\n\n[C] Ayúdame [D] y te habré ayu[G]dado,\n[Em] Que hoy he so[C]ñado en otra vida,\n[Am] En otro [D] mundo… pero a tu [G] lado\n"
  },
  {
    "id": "piel-canela",
    "title": "Piel canela",
    "artist": "Bobby Capó",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "clásico",
      "latino"
    ],
    "file": "canciones/piel-canela.md",
    "content": "---\ntitle: \"Piel canela\"\nartist: \"Bobby Capó\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"clásico\", \"latino\"]\n---\n\n## Intro\n[Am] [D7] [G] [E7] [Am] [D7] [G] [Am] [D7]\n\n[G] [Bm] [Em] [Am] [D7] [G]\n\n[Am] Que se quede el in[D7]finito sin es[G]trellas o que [Am] pierda el ancho [D7] mar su inmen[G]sidad\n[B7] Pero el negro de tus [Em] ojos que no muera y el ca[C]nela de tu [A7] piel se quede i[D]gual\n[Am] Si perdiera el arco[D7]íris su be[G]lleza y las [Am] flores su per[D7]fume y su co[G]lor\n[B7] No sería tan in[Em]mensa mi tristeza, como a[C]quella de que[A7]darme sin tu a[D]mor\n\n[Am] Me importas [D7] tú, y [Am] tú y [D7] tú, y [G] solamente [Bm] tú, y [G] tú y tú\n[Am] Me importas [D7] tú, y [Am] tú y [D7] tú, y [G] nadie más que tú\n\n[E] Ojos [E7] negros, piel ca[Am]nela, [Cm] que me llevan a desesperar\n[Am] Me importas [D7] tú, y [Am] tú y [D7] tú, y [G] solamente tú\n\n[G] [Bm] [Em] [Am] [D7] [G]\n\n[Am] Que se quede el in[D7]finito sin es[G]trellas o que [Am] pierda el ancho [D7] mar su inmen[G]sidad\n[B7] Pero el negro de tus [Em] ojos que no muera y el ca[Am]nela de tu [A7] piel se quede i[D]gual\n[Am] Si perdiera el arco[D7]íris su be[G]lleza y las [Am] flores su per[D7]fume y su co[G]lor\n[B7] No sería tan in[Em]mensa mi tristeza, como a[Am]quella de que[A7]darme sin tu a[D]mor\n\n[Am] Me importas [D7] tú, y [Am] tú y [D7] tú, y [G] solamente [Bm] tú, y [G] tú y tú\n[Am] Me importas [D7] tú, y [Am] tú y [D7] tú, y [G] nadie más que tú\n\n[E] Ojos [E7] negros, piel ca[Am]nela, [Cm] que me llevan a desesperar\n[Am] Me importas [D7] tú, y [Am] tú y [D7] tú, y [G] solamente [Bm] tú [A#m] [Am]\n\n[D7] Absolutamente [G] tú, [Bm] [A#m] [Am] [D7] infinitamente [G] tú…\n"
  },
  {
    "id": "piensa-en-mi",
    "title": "Piensa en mí",
    "artist": "Luz Casal",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "almodóvar",
      "español"
    ],
    "file": "canciones/piensa-en-mi.md",
    "content": "---\ntitle: \"Piensa en mí\"\nartist: \"Luz Casal\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"almodóvar\", \"español\"]\n---\n\n## Intro\n[Em] [B7] [Em] [E] [E7] [Am] [B7] [Em] [B7] [Em]\n\n## Verso 1\n[Em] Si tienes un [B7] hondo penar, [Em] piensa en mí.\n[E] Si tienes [E7] ganas de llorar, [Am] piensa en mí.\nYa [B7] ves que venero tu imagen divina,\nTu párvula [Em] boca que siendo tan niña\nMe ense[B7]ñó a pecar.\n\n## Coro\n[E] Piensa en mí cuando [B7] sufras,\nCuando llores también piensa en [E] mí.\nCuando [F#m] quieras quitarme la [B7] vida,\nNo la quiero para [E] nada,\nPara [F#m] nada me [B7] sirve sin [E] ti.\n\n## Verso 2\n[Em] Si tienes un [B7] hondo penar, [Em] piensa en mí.\n[E] Si tienes [E7] ganas de llorar, [Am] piensa en mí.\nYa [B7] ves que venero tu imagen divina,\nTu párvula [Em] boca que siendo tan niña\nMe ense[B7]ñó a pecar.\n\n## Coro Final\n[E] Piensa en mí cuando [B7] sufras,\nCuando llores también piensa en [E] mí.\nCuando [F#m] quieras quitarme la [B7] vida,\nNo la quiero para [E] nada,\nPara [F#m] nada me [B7] sirve sin [E] ti.\n"
  },
  {
    "id": "pin-pirivi-pin-pin",
    "title": "Pin piriví pin pin",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/pin-pirivi-pin-pin.md",
    "content": "---\ntitle: \"Pin piriví pin pin\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nA MI ME GUSTA EL PIN PIRIVI [G] PIN PIN,\nDE LA BOTA [A] EMPINAR, PARAVA [D] PAN PAN.\nCON EL PIN PIRIVI [D] PIN PIN,\nCON EL PAN PARAVA [G] PAN PAN,\nA QUIEN [A] NO LE GUSTE EL [D] VINO\nES UN [D] [A] ANIMAL,\nES UN [D] [A] ANIMAL.\nCUANDO [D] YO ME MUERA TENGO YA [G] DISPUESTO\n[A] EN EL TESTAMENTO [D] QUE ME HAN DE [D] [A] ENTERRAR,\nQUE ME HAN DE [D] [A] ENTERRAR,\nEN UNA [D] BODEGA, AL PIE DE [G] UNA CUBA,\n[A] CON UN GRANO DE UVA [D] EN EL [A] PALADAR,EN [D] EL [D] [A] PALADAR.\n## Verso 1\nA MI ME GUSTA...\n[D] POBRECITOS LOS [G] BORRACHOS\nQUE ESTAIS EN [A] EL CAMPOSANTO [D] (BIS).\n[G] QUE DIOS OS TENGA EN LA [A] GLORIA\nPOR HABER BEBIDO TANTO [D] (BIS).\nAPAGA [A] LUZ, MARILUZ, APAGA [D] LUZ,\nQUE YO NO [A] PUEDO VIVIR CON TANTA [D] LUZ;\nLOS [D] BORRACHOS [D] EN EL [D] CEMENTERIO [A] [D] [D] JUEGAN [A] AL [D] [A] [D] [A] MUS.\n"
  },
  {
    "id": "po-poleka",
    "title": "Po-poleka (По-полека)",
    "artist": "Stefan Valdobrev",
    "key": "Bm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "búlgaro",
      "rock",
      "pop",
      "2010s"
    ],
    "file": "canciones/po-poleka.md",
    "content": "---\ntitle: \"Po-poleka (По-полека)\"\nartist: \"Stefan Valdobrev\"\nkey: \"Bm\"\ncapo: 0\ntempo: 100\ntags: [\"búlgaro\", \"rock\", \"pop\", \"2010s\"]\n---\n\n## Transliteración\n[Bm]                                    [Em]                       [F#]\nTrǎgvam na tam kǎdeto, niama pǎt ilí, pǎteka, biaga sveta no nie, shte ia karamé, poleka.\n[Bm]                                  [Em]               [F#]\nSiadame pred vǎlnite, i na piasǎka s kitara, bara e do moreto, i moreto e do bara.\n\n[Bm]\nVremeto letí, vse po-daleko, níe go sledim, no po-poleka.\n[Em]                                      [F#]\nChorlavi glaví, kato pirati, peem i chakamé, zorata.\n[Bm]\nVremeto letí, vse po-daleko, níe go sledim, no po-poleka.\n[Em]                                 [F#]\nOgǎnia gorí, lunata miga, i zasega tová, mi stiga.\n[Bm]                               [Em]                       [F#]\nUtroto bez alarma, e kato nebé bez oblak, niakoy e sprial zemiata, a bedrata ti, sa topli.\n[Bm]                                  [Em]               [F#]\nGledame kǎm vǎlnite, i na piasǎka s kitara, bara e do moreto, i moreto e do bara.\nZabavi, zabavi... Po-poleka (4)\n\n## Original\n[Bm]                                    [Em]                 [F#]\nТръгвам на там където, няма път или пътека, бяга света но ние, ще я караме полека\nСядаме пред вълните, и на пясъка с китара, бара е до морето, и морето е до бара\n\nВремето лети, все по-далеко, ние го следим, но по-полека\nЧорлави глави, като пирати, пеем и чакаме зората\nВремето лети, все по-далеко ние го следим, но по-полека\nОгъня гори, луната мига, и засега това, ми стига\n\nУтрото без аларма, е като небе без, облак, някой е спрял земята, а бедрата ти са топли\nГледаме към вълните, и на пясъка с китара, бара е до морето, и морето е до бара\n\nВремето лети, все по-далеко, ние го следим, но по-полека\nЧорлави глави, като пирати, пеем и чакаме зората\nВремето лети, все по-далеко ние го следим, но по-полека\nОгъня гори, луната мига, и засега това, ми стига\n\nЗабави, забави... По-полека (4)\n"
  },
  {
    "id": "popurri-canario",
    "title": "Popurrí canario",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/popurri-canario.md",
    "content": "---\ntitle: \"Popurrí canario\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nPOTPO\n[D]-[G]-[A]-[D] (bis)\n[D] PALMERO SUBE A LA [A] [G] PALMA\nY DILE A LA [D] PALMERITA\nQUE SE ASOME A LA [A] [G] VENTANA\nQUE SU AMOR LA [D] SOLICITA,\nQUE SU AMOR LA [A] [G] SOLICITA,\nPALMERO SUBE A LA [D] PALMA.\nVIRGEN DE [D] CANDELARIA,\nLA MAS BONITA, LA MAS [A] [G] MORENA,\nLA QUE TIENDE SU MANTO\nDESDE LA CUMBRE HASTA LA [D] ARENA.\nHASTA LA ARENA, NIÑA,\nHASTA LA ARENA, HASTA LA [A] [G] ARENA,\nVIRGEN DE CANDELARIA,\nLA MAS BONITA, LA MAS [D] MORENA.\nDICEN QUE TE VAS, DICEN [D] QUE TE VAS,\nPARA LA [A] [G] GOMERA,\nDICEN QUE TE VAS, DICEN QUE TE VAS,\nPERO NO ME [D] LLEVAS,\nPERO NO ME LLEVAS, PERO NO ME LLEVAS,\nPERO NO ME [A] [G] LLEVAS,\nDICEN QUE TE VAS, DICEN QUE TE VAS,\nPARA LA [D] GOMERA.\nURRI CANARIO\n[D] ESTA NOCHE NO ALUMBRA LA FAROLA [G] DEL [A] MAR\nESTA NOCHE NO ALUMBRA PORQUE NO TIENE [D] GAS.\nPORQUE NO TIENE GAS, PORQUE NO [G] TIENE [A] GAS,\nESTA NOCHE NO ALUMBRA LA FAROLA DEL [D] MAR.\nQUIERO QUE TE PONGAS LA [D] MANTILLA BLANCA,\nQUIERO QUE TE [G] PONGAS LA MANTILLA [A] AZUL,\nQUIERO QUE TE PONGAS LA RECOLORADA\nQUIERO QUE TE PONGAS LA QUE SABES [D] TU.\nLA QUE SABES TU, LA QUE [G] SABES [A] TU,\nQUIERO QUE TE PONGAS LA MANTILLA BLANCA,\nQUIERO QUE TE PONGAS LA MANTILLA [D] AZUL.\n[D] BORRA-BORRA-BORRA-BORRA [A] [G] [D] BORRACHERA,\nBORRACHO, BORRACHO POR DENTRO Y POR [D] FUERA;\n[G]-\nPOR DENTRO Y POR FUERA, [A] POR DENTRO Y POR FUERA,\nBORRA-BORRA-BORRA-BORRA [D] BORRACHERA.\nME [D] GUSTA LA [A] [G] BORRACHERA\nPORQUE DE TODO ME OLVIDO [D] (BIS).\nY HASTA [D7] PIENSO EN EL [A] [G] PATRON\nCOMO SI FUERA UN AMIGO [D] (BIS).\n[D] ANDRES, ANDRES, REPASATE EL [A] MOTOR,\nQUE SE TE SALE EL AGUA POR EL CARBURADOR [D] (BIS).\n"
  },
  {
    "id": "popurri-de-rumbas",
    "title": "Popurrí de rumbas",
    "artist": "Popular",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "popurrí",
      "fiesta"
    ],
    "file": "canciones/popurri-de-rumbas.md",
    "content": "---\ntitle: \"Popurrí de rumbas\"\nartist: \"Popular\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"popurrí\", \"fiesta\"]\n---\n## Intro\n[E]\n\n[F] Dame veneno que [G] quiero morir, dame ve[F]neno, [E]\nQue antes prefiero la [F] muerte que vi[G]vir con[F]tigo [E]\nDame ve[F]neno, ¡ay [G] para mo[F]rir! [E]\n[F] Libre, [G] libre; quiero [F] ser (3) [E] libre (bis)\n[F] Me sabe a [G] humo los ciga[F]rritos que yo me [E] fumo (2)\n[F] Hiciste la ma[G]leta, sin decirme a[F]diós, ay qué do[E]lor,\nElla me abando[F]nó, ay que do[G]lor, y solo me de[E]jó\nAy qué do[F]lor [G] [F] [E] (4)\n\n[Am] Yo soy la tierra de tus raíces,\nEl [G] talismán de tu [F] piel lo [E] dice\n[Am] Yo soy la tierra de tus raíces,\nLo dice el talis[G]mán y el fuego [F] de tu [E] piel\n[Am] Yo soy la tierra de tus raíces,\nEl [G] talismán de tu [F] piel lo [E] dice\n[Am] Yo soy la tierra de tus raíces, a ver que [G] dices [F] tú [E]\n\n[E] Si me acon[F]venzo, si me acon[E]venzo\nDame tu ausen[Am]ci que [G] sabe a [F] beso, [E] naina...\n\n[Am] Prisionero, [G] prisionero estoy por tu cul[Am]pita,\nPrisionero, [G] prisionero, ay qué tiene tu ca[Am]rita\nPrisionero, prisionero por que[G]rerte tanto\nComo [F] yo te [E] quiero.\n\n[Am] Bamboleo, bambolea, [E7] pq mi vida yo la quiero… [Am]\n¿Qué es lo que tienen tus o[E7]jitos,\nQue me vuelven [Am] loco (2)?\nCuando los miro muy po[E7]quito,\nMuy poquito a [Am] poco (2)\nY no estaba [E7] muerto no, no (3)\nEstaba tomando [Am] caña, lerelerele\nY no estaba [E7] muerto no, no (3) Chévere (3)\nNo estaba [Am] muerto, estaba de parranda (bis)\n[Am] Una lágrima cayó en la a[E7]rena,\nEn la arena cayó una [Am] lágrima\nUna lágrima cayó en la a[E7]rena,\nYo la quisiera, quisiera encon[Am]trar\n\n[Am] Carmen, Carmen voy a [G] tener que emborra[F]charme [E]\nCarmen (3) [Am] Porque si [G] no nunca voy a ha[F]blarte. [E]\n[Am] Carmen, Carmen voy a [G] tener que emborra[F]charme,\nCarmen (3) [Am] para de[G]cirte que eres [F] tú mi a[E]mor.\n[Am] Pero mira como ro[G]nea delante el [F] novio pa… [E] (2)\n[Am] Sol, soltera, [G] te vas a que[F]dar soltera… [E] (2)\n[Am] Obí obá cada [G] día te quiero [F] más obí, [E] obá (2)\n\n[Am] Vente Misiana [G] Juana… que [F] yo te quiero [E] (2)\n[Am] Porque tú te ves bo[G]nita, tú te [F] pones orgullosa… [E]\n[Am] Porompompó, po[G]ropo porom[F]pompero [E] (2)\n[Am] Esta noche no me a[G]cuesto\nQue vengo de borra[F]chera, que con el [E] tran (2)\n[Am] Abuela, [G] dile a mamá\n[F] Que yo me voy con los mu[E]chachos\n[Am] Yo quisiera de[G]cirle que la quiero\nY me [F] da miedo lo que [E] ella pensará\nPorque su a[Am]mor para mí es [G] como un sueño\nQuisiera [F] verlo hecho reali[E]dad (2)\n[Am] Quise cortar la flor más [G] tierna del rosal\nPen[F]sando que de amor no me po[E]dría pinchar\nY [Am] mientras me pinchaba me ense[G]ñó una cosa,\nQue una [F] rosa es una rosa es una [E] rosa (2)\n[Am] Y cuando abrí la mano y la de[G]jé caer\nRom[F]pieron a sangrar las llagas [E] en mi piel,\nY [Am] con sus pétalos me la cu[G]ró mimosa,\nQue una [F] rosa es una rosa es una [E] rosa\n\n[Am] Caramba, carambita, carambiru[G]lí\nCaramba, carambita, carambiru[Am]lá\nCariño de verano no me gusta a [G] mí\nCariño de verano no es ni fu ni [Am] fa (bis)\n[Am] Kechikitán, kikititantanta ke tumban [G] ba\nKe tumba ke tepe(3) tantan[Am]tán,\nKe tumba(2) ke[G]té (2) [Am] (bis)\n[Am] Esta sí, esta no, esta me [G] gusta, me la como [Am] yo (2)\n\n> Pamparipan\n[Am] Colegiala, colegiala, colegiala linda cole[G]giala\nColegiala no seas tan co[Am]queta,\nColegiala, ven, dime que [G] sí [Am] (2)\n\nVenga ___\n[Am] Sal a bailar que tú lo haces fenome[G]nal\nTú cuerpo se mueve como una pal[Am]mera,\nSuave, suave, su su [G] suave. [Am]\n\nA chi li [Am] pu, (2) a chi li (8) A chi li [G] pu [Am] (2)\n"
  },
  {
    "id": "popurri-raya-real",
    "title": "Popurrí Raya Real",
    "artist": "Raya Real",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "popurrí",
      "fiesta"
    ],
    "file": "canciones/popurri-raya-real.md",
    "content": "---\ntitle: \"Popurrí Raya Real\"\nartist: \"Raya Real\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"popurrí\", \"fiesta\"]\n---\n## Intro\n[Am] [E] [Am] (2)\n\n[Am] Bamboleo, [E] porque mi vida yo la [Am] quiero vivir así\n\n[Am] Tiene mi Cuba un son y una can[Dm]tina, hecha de [G7] caña y ron y agua ma[C]rina,\nEl canti[Dm]nero es un buen cu[E]bano, [E7] y una his[F]toria de amor lo volvió [E] malo\n\n[Dm] Cantinero de [G7] Cuba, Cuba, [C] Cuba (2) solo bebe aguar[Am]diente [F] para olvi[E7]dar [Am]\n\n[Am] Obí, obá, [G] cada día te quiero [F] más, obí (3) [E7] obá\n\n[Am] Se pasaba los días haciendo [E] surcos junto a la [Am] mula\nElla estaba en el pueblo tras la ven[E]tana con su cos[Am]tura\nÉl re[D]gaba la tierra con su su[G]dor, esperando la [F] noche con ilu[E7]sión\n\n[Am] Un día muy cansado, se va pal [E] pueblo pa’ verla a [Am] ella\nMiró tras la ventana, pero no es[E]taba tras de la [Am] reja\n¿Dónde es[D]tará mi novia? Se pregun[G]tó y el [F] eco de la noche le respon[E7]dió:\n\n[A] A tu novia la vieron la otra ma[E]ñana,\nHablando de quereres tras la ven[A]tana.\nUn [Am] mozo con dinero la ha enamo[E7]rado,\nLa separó de ti, se la ha lle[Am]vado.\n\n[A] Me va (5) me va la vida, me va la gente de aquí y de a[E]llá,\nMe van las cosas que son sencillas de comprender me va el amor de ver[A]dad\n[A] Me va (5) me va la noche y el frío sol del amane[E]cer,\nMe va el paisaje, las golondrinas y el frío aquel me va el amor, de ver[A]dad.\n\n[A] Porque mi guitarra está completamente enamo[Bm]rada de [E] ti\nSobre mi pecho la estoy sin[A]tiendo latir\n\n[A] Color moreno, el color de las caras de los ro[E]meros\nColor moreno, el que tienen las flamencas por los sen[A]deros\nColor moreno, el color de la gitana que yo más [E] quiero\nColor moreno, el color de la arena del camino ro[A]ciero\n\n[Am] Hago el camino, los pinares y prados [Dm] verdes\nLa luz de una can[E]dela, la noche y el re[Am]lente\n[Am] Hago el camino, los pinares y prados [Dm] verdes\nVoy contando los [E] días, que faltan para [Am] verte\n\n[A] Ay peregrina, ay pere[D]grina, corazón [A] mío, por decir tu [E] nombre (2), yo digo Ro[A]cío\n\n[Am] Bamboleo, [E] porque mi vida yo la [Am] quiero vivir así\n"
  },
  {
    "id": "por-ella",
    "title": "Por ella",
    "artist": "José Manuel Soto",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "balada",
      "español",
      "80s"
    ],
    "file": "canciones/por-ella.md",
    "content": "---\ntitle: \"Por ella\"\nartist: \"José Manuel Soto\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"balada\", \"español\", \"80s\"]\n---\n## Intro\n[A] [Bm] [E7] [C#m] [F#m] [Bm] [E7] [A]\n\n[A] Por ella las puestas de [Bm] sol y las madru[E7]gadas\nPor ella los sueños de [C#m] amor y las noches a[F#m]margas\nPor ella las palabras [Bm] bellas, las dulces can[E7]ciones\nEl llanto, la risa, el a[A]brazo, las cavilaciones\n[A] Por ella cada desper[Bm]tar, cada senti[E7]miento\nLas flores, la música, el [C#m] mar, la lluvia y el [F#m] viento\nLa luz, el color, el [Bm] fuego, la tierra y el [E7] agua\nAzules y grises re[A]cuerdos, el cuerpo y el alma\n\n[A] Por ella fue el [D] amor el odio la [E7] paz y el tor[C#m]mento\nPor [F#m] ella la ilu[Bm]sión y el gozo de vi[E7]vir que[A]riendo\nPor ella sigue [D] viva la estrella que [E7] guía mis [C#m] pasos\nPor [F#m] ella no me desmo[Bm]rono ante los fra[E7]ca[A]sos\n\nPor [A] ella miro [D] siempre el sol desde [E7] mi ven[C#m]tana\nPor [F#m] ella tengo aún ilu[Bm]sión en el fondo del [E7] al[A]ma\nPor ella me imagi[D]no el cielo como [E7] un beso e[C#m]terno\nPor [F#m] ella me pongo a can[Bm]tar, aunque esté su[E7]frien[A]do\n\n[A] Por ella la contradic[Bm]ción y los desva[E7]ríos\nPor ella cada sin sa[C#m]bor, cada sin sen[F#m]tido\nLas lágrimas, las puña[Bm]ladas, también las ca[E7]ricias\nLos celos, la furia ca[A]llada, mi mejor sonrisa\n\n[A] Por ella mis aspira[Bm]ciones y mis fanta[E7]sías\nPor ella mis desola[C#m]ciones y mis aleg[F#m]rías\nSuspiros, corazón, pa[Bm]sión, poema y ple[E7]garia\nY todo lo que no se [A] puede decir con palabras\n\n[A] Por ella fue el [D] amor el odio la [E7] paz y el tor[C#m]mento\nPor [F#m] ella la ilu[Bm]sión y el gozo de vi[E7]vir que[A]riendo\nPor ella sigue [D] viva la estrella que [E7] guía mis [C#m] pasos\nPor [F#m] ella no me desmo[Bm]rono ante los fra[E7]ca[A]sos\n\nPor [A] ella miro [D] siempre el sol desde [E7] mi ven[C#m]tana\nPor [F#m] ella tengo aún ilu[Bm]sión en el fondo del [E7] al[A]ma\nPor ella me imagi[D]no el cielo como [E7] un beso e[C#m]terno\nPor [F#m] ella me pongo a can[Bm]tar, aunque esté su[E7]frien[A]do\n\n[C] [Dm] [F] [G7] [Em] [Am] [G7] [C]\n"
  },
  {
    "id": "por-la-boca-vive-el-pez",
    "title": "Por la Boca Vive el Pez",
    "artist": "Fito & Fitipaldis",
    "key": "Am",
    "capo": 0,
    "tempo": 130,
    "tags": [
      "rock",
      "español",
      "2000s"
    ],
    "file": "canciones/por-la-boca-vive-el-pez.md",
    "content": "---\ntitle: \"Por la Boca Vive el Pez\"\nartist: \"Fito & Fitipaldis\"\nkey: \"Am\"\ncapo: 0\ntempo: 130\ntags: [\"rock\", \"español\", \"2000s\"]\n---\n\n## Intro\n[F] [G] [Am] (x2)\n\n## Verso 1\n[F] Algo, lo que me in[G]vade, todo viene de [Am] dentro,\n[F] Nunca lo que me [G] sacie, siempre quiero, lobo ham[Am]briento.\n[F] Todo me queda [G] grande para no estar con[Am]tigo,\n[F] ¿Sabes?, quisiera [G] darte siempre un poco más de lo que te [Am] pido.\n\n## Pre-Coro\n[G] Sabes que soñaré si no es[F]tás, que me despierto con[Am]tigo,\n[G] Sabes que quiero más, no sé vi[F]vir sólo con cinco sen[Am]tidos.\n[F] Este mar cada [G] vez guarda más barcos hun[Am]didos. [F] [G] [Am]\n\n## Coro\n[F] Tú eres aire, yo papel, donde [Am] vayas yo me iré,\n[F] Si me quedo a oscuras, luz de la lo[E]cura, ven y alúmbra[Am]me.\n[F] Alguien dijo alguna vez \"por la [Am] boca vive el pez\"\n[F] Y yo lo estoy diciendo, te lo estoy di[E]ciendo, otra [Am] vez...\n\n## Solo\n[F] [G] [Am] (x2)\n\n## Verso 2\n[F] Dime por qué pre[G]guntas cuánto te he echao de [Am] menos,\n[F] Si en cada canción que es[G]cribo, corazón, eres tú el a[Am]cento.\n[F] No quiero estrella er[G]rante, no quiero ver la au[Am]rora,\n[F] Quiero mirar tus [G] ojos del color de la coca-[Am]cola.\n\n## Pre-Coro\n[G] Sabes que soñaré si no es[F]tás, que me despierto con[Am]tigo,\n[G] Sabes que quiero más, no sé vi[F]vir sólo con cinco sen[Am]tidos.\n[F] Este mar cada [G] vez guarda más barcos hun[Am]didos.\n\n## Parte Final\n[Dm] No estás conmigo siempre que te canto, yo hago canciones para estar con[Am]tigo,\n[E] Porque escribo igual que sangro, porque sangro todo lo que es[Am]cribo.\n[Dm] Me he dado cuenta, cada vez que canto, que si no canto no sé lo que [Am] digo,\n[E] La pena está bailando con el llanto y cuando quiera bailará con[Am]migo.\n[Dm] La vida eterna sólo dura un rato, que es lo que tengo para estar con[Am]tigo,\n[E] Para decirte lo que nunca canto, para cantarte lo que nunca [Am] digo.\n"
  },
  {
    "id": "preguntitas-sobre-dios",
    "title": "Preguntitas sobre Dios",
    "artist": "Atahualpa Yupanqui",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "milonga",
      "folklore",
      "canción protesta"
    ],
    "file": "canciones/preguntitas-sobre-dios.md",
    "content": "---\ntitle: \"Preguntitas sobre Dios\"\nartist: \"Atahualpa Yupanqui\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"milonga\", \"folklore\", \"canción protesta\"]\n---\n## Verso 1\n```text\nhttps://youtu.be/70WmQk96Btc\n```\n[D] Un día yo pregun[A7]té:\n\"¿A[D]buelo, dónde está Dios?\" (2)\nMi a[A7]buelo se puso triste y nada me respon[Dm]dió.\nMi a[A7]buelo murió en los campos\nSin rezo ni confe[Dm]sión\n/: Y lo enterra[Gm]ron los indios\nFlauta de caña y tam[Dm]bor :/\n\n[A#] [A] [Dm]\n[D] [A7] [D] [A7] [Dm] [Gm] [Dm] [A#] [A] [Dm]\n\n[D] Al tiempo yo pregun[A7]té:\n\"¿[D]Padre, qué sabes de Dios?\" (2)\nMi [A7]padre se puso serio y nada me respon[Dm]dió.\nMi [A7]padre murió en la mina\nSin doctor ni protec[Dm]ción.\nColor de [Gm]sangre minera tiene el oro del pa[Dm]trón (2)\n\n[D] [A7] [D] [A7] [Dm] [Gm] [Dm] [A#] [A] [Dm]\n\n[D] Mi hermano vive en los [A7]montes\nY no co[D]noce una flor (2)\nSu[A7]dor, malaria y serpiente es la vida del leña[Dm]dor.\nY que [A7]naide le pregunte si sabe dónde está Dios,\nPor su [Gm]casa no ha pasado tan importante se[Dm]ñor (2)\n\n[D] [A7] [D] [A7] [Dm] [Gm] [Dm] [A#] [A] [Dm]\n\n[D] Yo canto por los ca[A7]minos\nY cuando es[D]toy en prisión (2)\n[A7]Oigo las voces del pueblo que canta mejor que [Dm]yo.\nHay un a[A7]sunto en la tierra más importante que [Dm]Dios,\nY es que [Gm]naide escupa sangre pa que otro viva me[Dm]jor (2)\n\n[Dm] Que Dios vela por los [A7]pobres, tal vez sí, tal vez [Dm]no,\nPero es se[Gm]guro que al[Dm]muerza en la [A7]mesa del pa[Dm]trón (2)\n"
  },
  {
    "id": "princesas",
    "title": "Princesas",
    "artist": "Pereza",
    "key": "G",
    "capo": 0,
    "tempo": 120,
    "tags": [
      "rock",
      "pop",
      "español",
      "2000s"
    ],
    "file": "canciones/princesas.md",
    "content": "---\ntitle: \"Princesas\"\nartist: \"Pereza\"\nkey: \"G\"\ncapo: 0\ntempo: 120\ntags: [\"rock\", \"pop\", \"español\", \"2000s\"]\n---\n\n## Intro\n[G] [D] [Em] [C] (x2)\n\n## Verso 1\n[G] Sigo buscando una sonrisa de repente en un bar,\nUna calada de [D] algo que me pueda colocar,\nUna película que con[Em]siga hacerme llorar, ahá... [C]\n[G] Cambiar un \"no me creo nada\" por \"te quiero, chaval\",\nCualquier excusa, una cho[D]rrada, es buena para brindar,\nSoltar en una carca[Em]jada todo el aire y después respi[C]rar.\n\n## Pre-Coro\n[Em] Sentirme como una co[D]lilla entre unos labios al fu[C]mar,\n[Em] Colgado de tu pelo [D] rojo que me va a matar... [C] [D]\n\n## Coro\nDe prin[G]cesas que buscan tipos que coleccio[D]nar\nA los pies de su [Em] cama, eres algo que he olvi[C]dado ya.\nDe prin[G]cesas que buscan tipos que coleccio[D]nar\nEn el fondo del [Em] vaso, me parece que te [C] vi pasar.\n\n## Verso 2\n[G] Ando silbando, me paro con la gente a charlar,\nMe tomo algo, son[D]río y me lo vuelvo a tomar,\nEscucho música [Em] y me pongo a bailar. [C]\n[G] Sigo flipando cuando veo mi cara en el As,\nÚltimamente las [D] cosas cambian cada vez más,\nA veces pienso que algo [Em] malo viene detrás. [C]\n\n## Pre-Coro\n[Em] Sentirme como una co[D]lilla entre unos labios al fu[C]mar,\n[Em] Colgado de tu pelo [D] rojo que me va a matar... [C] [D]\n\n## Coro Final\nDe prin[G]cesas que buscan tipos que coleccio[D]nar\nA los pies de su [Em] cama, eres algo que he olvi[C]dado ya.\nDe prin[G]cesas que buscan tipos que coleccio[D]nar\nEn el fondo del [Em] vaso, me parece que te [C] vi pasar... [G]\n"
  },
  {
    "id": "promeny",
    "title": "Proměny",
    "artist": "Čechomor",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "checo",
      "folk",
      "tradicional"
    ],
    "file": "canciones/promeny.md",
    "content": "---\ntitle: \"Proměny\"\nartist: \"Čechomor\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"checo\", \"folk\", \"tradicional\"]\n---\n\n## Verso 1\n[Am] [G] [C]/_ [E7] [Am]/ [G] [C] [G] [C]/[Dm] [E] [Am]\nDarmo sa ty trápíš, můj milý synečku,\nnenosím já tebe, nenosím v srdéčku.\nPřece tvoja ne-bu-du, ani jednu hodinu.\n"
  },
  {
    "id": "quant-e-bello-lu-primmo-ammore",
    "title": "Quant'è bello lu primmo ammore",
    "artist": "Popular",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "popular",
      "tradicional"
    ],
    "file": "canciones/quant-e-bello-lu-primmo-ammore.md",
    "content": "---\ntitle: \"Quant'è bello lu primmo ammore\"\nartist: \"Popular\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\n(Toni Santagata)\n\n[D] [A7] [D]\nA lu balcone mio ce so' li rose\nA la fenestra tua li corn' appese\nQuant'è bello lu primmo ammore\nLu secondo è cchiù bello ancor\n\nE si' le corna tue fossero bandiere\nSarebbe tutti i giorni festa nazionale\nQuant'è bello lu primmo ammore…\n\nE si le corna tua fossero lampioni\n'Nta la casa tua che illuminazione.\nQuant'è bello lu primmo ammore…\n\nE si le corna tue fossero, frasche\n'Nta na casa tua ce sarria nu bosche.\nQuant'è bello lu primmo ammore…\n\nLu vi, lu vi, lu vi ca mo se ne vene\nco' 'a sigaretta 'mmocca va facendo 'o scemo.\nQuant'è bello lu primmo ammore…\n\nMari', Mari', Mari', nuje ci amma fa' 'na risa\nNuie ci amma fa' 'na balla senza la cammisa.\nQuant'è bello lu primmo ammore…\n\nChi è uomo è sempre uomo disse Bracalone\nIl giorno che la moglie ci fece 'nu mazziatone\nQuant'è bello lu primmo ammore…\n\nTiene le gambe dritte comme 'na brocca\nCe po' passa 'nu cane co' la scopa in bocca\nQuant'è bello lu primmo ammore…\n\nTe voglio fa' l'augurio da qua a Foggia\nPozza campa' cent'anne, l'ultim'iuorno è oggi\nQuant'è bello lu primmo ammore…\n\nTi sei messo la vesta bianca\nQuanno cammini, fai 'ndringhe e 'ndranghe\nQuant'è bello lu primmo ammore…\n\nTe si' misa na vesta rossa\nQuanno camine se vecono 'e cosce\nQuant'è bello lu primmo ammore…\n\nTe faccio fa' la fine de lu castreto\nPrima nasce cornuto e po' more ammazzeto\nQuant'è bello lu primmo ammore…\n\nTi faccio fa' la fine de lu figliulo\nPrima la piglia 'n capa e poi la piglia 'n\nE poi la piglia 'n, e poi la piglia 'n\nPiglia 'n, piglia 'n e\nQuant'è bello lu primmo ammore\nLu secondo è cchiù bello ancor (2)\n"
  },
  {
    "id": "que-nadie-sepa-mi-sufrir",
    "title": "Que nadie sepa mi sufrir",
    "artist": "Ángel Cabral",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "vals",
      "vals criollo",
      "clásico",
      "tuna",
      "español"
    ],
    "file": "canciones/que-nadie-sepa-mi-sufrir.md",
    "content": "---\ntitle: \"Que nadie sepa mi sufrir\"\nartist: \"Ángel Cabral\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"vals\", \"vals criollo\", \"clásico\", \"tuna\", \"español\"]\n---\n\n## Verso 1\n(Cabral/Ozedi ‘36)\n\n[Dm] [Am] [E7] [Am]\n\n[Am] No te asombres si te digo lo que [Dm] fuiste\nUna in[G7]grata con mi pobre cora[C]zón\nPorque el [E7] fuego de tus lindos ojos [Am] negros\nAlum[Dm]braron el camino de otro a[E7]mor\n\n[Am] Y pensar que te adoraba tierna[Dm]mente\nQue a tu [G7] lado como nunca me sen[C]tí\nY por [E7] esas cosas raras de la [Am] vida\nSin el [Dm] beso de tu [E7] boca yo me [Am] vi\n\n[G7] Amor de mis a[C]mores,\nReina [E7] mía que me hiciste\nQue no [Dm] puedo confor[F]marme,\nSin po[E]derte contemplar\nYa que [G7] pagaste mal\nA mi ca[C]riño tan sin[E7]cero\nSolo con[Am]seguirás\nQue no te [Dm] nombre [E] nunca [Am] más\n\n//:[G7] Amor de mis a[C]mores,\nSi de[E7]jaste de que[Am]rerme\nNo hay cui[Dm]dado que la [F] gente,\nDe esto [E] no se enterará\nQue gano [G7] con decir,\nQue una mu[C]jer cambió mi [E7] suerte\nSe burla[Am]rán de mí,\nQue nadie [Dm] sepa [E] mi su[Am]frir. ://\n"
  },
  {
    "id": "queda-la-ilusion",
    "title": "Queda la ilusión",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/queda-la-ilusion.md",
    "content": "---\ntitle: \"Queda la ilusión\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nQue\n## Intro\n[Em], [G#m]\n[Em], [G#m], [A],\nDo#m;                  Si7\nTriste silencio en su alma quedó\nMiM,      Si7,       MiM.\ncuando aquel sobre se abrió,\ny en [A] su letra [B7] inconfundible [Em] leyó\n[G#7] palabras que no [C#] engañaban\n[F#7] que [F#7] decían serenas [B7] sin [G#7] voz:\nNo me esperes más bajo tu balcón\npara rondarte mi amor,\nque mañana estaré lejos de tí\ny aunque me llevo tus besos\nmi corazón no se queda aquí\n[Em] Es la [G#m] ilusión\nla [F#m] esperanza que nunca [B7] se acaba\n[G#7] sus recuerdos, sus [C#] miradas\ny [F#7] una cinta que nunca [B7] le dio.\n[Em] En su [G#m] interior\nSe [A] quedó y nunca pudo [B7] olvidar\n[C] viajando por mil [Em] lugares\n[C#7] siempre pensando que [F#m] un día\nSi7,         MiM;            Sol#7\nquizás la vuelva a encontrar.\nda la ilusión\n, [F#m], [B7], [G#7], [C#m], [F#7], Si7.\n[B7], [C], [Em], [C#7], [F#m], [B7], MiM; [G] [C#m],\n[G#7],\n## Instrumental\n[Em], [G#m], [F#m], [B7], [G#7], [C#m], [F#7], Si7.\n[F#] Re#7, [A#m] Sol#m, [B] Do#7, [D] [C#] Fa#M; [F#] Sol#7.\nCon su guitarra lo han visto pasar\nviejas ciudades y el mar,\nsin pensar más que en beber y en\ncantar\nbuscando la última fiesta\ndespertando en la barra de un bar.\nPero a su sueño buscándolo van\nhaciéndolo despertar\nesos ojos que hace tiempo no ve,\nque lejos ya de olvidarlos\nsin remedio le hacen volver.\nEs la ilusión\nla esperanza que nunca se acaba\nsus recuerdos, sus miradas\ny una cinta que nunca le dio.\nEn su interior\nSe quedó y nunca pudo olvidar\nviajando por mil lugares\nsiempre pensando que un día\nquizás la vuelva a encontrar.\nDoM (rítmico),         MiM\nviajando por mil lugares\n[C#7] siempre pensando que [F#m] un díaaaa\nquizás la vuelva a [Em] [C] encontraaaaar\n"
  },
  {
    "id": "querria",
    "title": "Querría",
    "artist": "El Kanka",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "rumba",
      "poético"
    ],
    "file": "canciones/querria.md",
    "content": "---\ntitle: \"Querría\"\nartist: \"El Kanka\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"rumba\", \"poético\"]\n---\n## Intro\n[Am] [Dm] [E] [Am] (2)\n\n[Am] Querría, sujetarte las mañanas hacer malabarismos, con tu voz y con mi voz\n[Dm] Querría abrirte, todas las ventanas pa que nos diese, [E] la brisa del mar en el [Am] colchón\n\n[Dm] [Am] [E] [Am] (2)\n[Dm] Querría, festejar tus alegrías, sufrir tus melancolías y besarte en el, [Am] corazón\n[E] Querría guardar esta melodía y escribirte una canción con todo lo que, [Am] querría\n\n[E] [Am] (4[)/] [Dm] [Am] [E] [Am] (2)\n[E] Si yo pudiera, si me dejaras\nSi me atreviera, si el cielo hablara\nTe diría que pierdo las ganas de odiar\nSi acomodo mis pasos a tu caminar\nY que el mundo contigo se ve, menos enfermo\nQue ya es primavera en el Corte Inglés\nQue he pedido una caña y me han puesto tres\nQué va a ser que se ha puesto de moda\nEl [Am] amor, otra vez\n\n[Am] Querría, traducirte la mirada, pararme en tu parada, y plantarme en tu jardín\nY protagonizar tus carcajadas y que mis madrugadas fuesen todas para [E] ti\n\n[Am] [Dm] [E] [Am] (2)\n[Dm] [Am] [E] [Am] (2)\n[Dm] Querría salpimentarte los días, rebuscarte las manías, y darle armonía, a tu [Am] son\n[E] Querría, que toda la poesía se rindiera ante la rima de tu vida con la [Am] mía\n\n[E] [Am] (4[)/] [Dm] [Am] [E] [Am] (2)\n[E] Si yo pudiera, si me dejaras, si me atreviera, si el cielo hablara\nTe diría que pierdo las ganas de odiar, si acomodo mis pasos a tu caminar\nY que el mundo contigo se ve, menos enfermo\nQue ya es primavera, en el Corte Inglés,\nQue he pedido una caña y me han puesto tres\n\n[E] [Am] (3)\nQué va a ser que se ha puesto de moda el amor, otra vez (3)\n"
  },
  {
    "id": "questo-piccolo-grande-amore",
    "title": "Questo piccolo grande amore",
    "artist": "Claudio Baglioni",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "balada",
      "clásico",
      "70s"
    ],
    "file": "canciones/questo-piccolo-grande-amore.md",
    "content": "---\ntitle: \"Questo piccolo grande amore\"\nartist: \"Claudio Baglioni\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"balada\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[Em], [D] [C]-[G](2)  (BIS)\nQuella sua maglietta fina,\nTanto stretta al punto che, m’immaginavo tutto\nE quella aria da bambina,\nChe non gliel’ho detto ma, io ci andavo matto.\n\n[G]-  [Am]  (2) [C] (2)\nE chiare sere d’estate, il mare, i giochi, le fate\nLa paura e la voglia di essere soli\nUn bacio a labbra salate, un fuoco, quattro risate\nFar l’amore giù al faro...\nTi amo davvero, ti amo ti giuro,\nTi amo, ti amo davvero\n\n[B7] [Em] [D7] [G](2)\nE lei, lei mi guardava con sospetto,\nPoi mi sorrideva e mi teneva stretto, stretto\nEd io, io non ho mai capito niente,\nVisto che ora mai non me lo levo dalla mente\n\n[G7] [C] [G] [Am] [Em] [F] [C](2) [F] [C] [F] [Em]-[F] [C] [G]\nChe lei, lei era un piccolo grande amore,\nSolo un piccolo grande amore,\nNiente più di questo... Niente più...\nMi manca da morire,\nQuel suo piccolo grande amore,\nAdesso che saprei cosa dire,\nAdesso che saprei cosa fare\nAdesso che voglio un piccolo grande amore...\n\n[Em], [D] [C]-[G](2)  (BIS)\nQuella camminata strana,\nPure in mezzo a chissà che, avrei riconosciuta\nMi diceva “sei una frana”\nMa io questa cosa qui, mica l’ho mai creduta\n\n[G]- [Am]  (2) [C] (2)\nE lunghe corse affannate in contro a stelle cadute\nE mani sempre più ansiose, e scarpe bagnate\nE le canzoni stonate, urlate al cielo lassù,\n“Chi arriva prima quel muro...!\nNon sono sicuro, se ti amo davvero,\nNon sono, non sono sicuro\n\n[B7] [Em] [D7] [G](2)\nE lei tutto ad un tratto non parlava,\nMa le si leggeva chiaro in faccia che soffriva\nEd io, io non lo so quant’ è che pianto,\nSolamente adesso me ne sto rendendo conto\n\nChe lei, lei era un piccolo grande amore…\n"
  },
  {
    "id": "quiereme",
    "title": "Quiéreme",
    "artist": "El Barrio",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco pop",
      "español",
      "2000s"
    ],
    "file": "canciones/quiereme.md",
    "content": "---\ntitle: \"Quiéreme\"\nartist: \"El Barrio\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco pop\", \"español\", \"2000s\"]\n---\n\n## Intro\n[Am] [G]\n\n[Am] Quiéreme, pero, que mira,\nQue te digo que tú quiéreme (4)\n[Am] Resulta muy tópico decirle al mundo\nQue el amor es un sentimiento\nQue tiene lado claro y lado oscuro\nY las alegrías o penas van por [G] dentro\n\nPero, mi amor es como un hilo\nQue arregla y cose los descosíos (2)\n\n[Am] Pero, que mira, que tú quiéreme\n[G] Pero, que mira, que te digo que tú quiéreme (3)\n[Am] Resulta muy tópico decir al valiente\nAl que juega con los amores\nQue la soledad suena muy diferente\nA cuando uno la quiera, a cuando te la [G] imponen\n\nPero, mi amor es como un hilo\nQue arregla y cose los descosíos (2)\n\n[Am] Pero, que mira, que tú quiéreme\n[G] Pero, que mira, que te digo que tú quiéreme (2)\npero, que mi\n\n[F] [Em7] (2)\n[F] Y caminando, camina, camina,\nMe encontré [Em7] contigo\nPara que veas tú lo tópico que,\nMuchos a veces, es el destino\n\n[Am] [F] [G] [Em7]\n[Am] Mi amor, se muere por mis andares\nMe tengo contado los [F] pasos\nQue me llevan a su [G] calle (2)\n\n[G] [Am]\n[G] Tópico es el besar con los ojos abiertos\nTópico es acordarte solo cuando truena\nTópico es no sentir lo que llevas dentro mi niña\nTópico es creer que el amor es una cadena\nQue ya te he dicho que mi amor es como un [Am] hilo\nQue arregla y cose los descosíos\nQue ya te he dicho que, mi amor (2) es como un hilo\nQue arregla y cose los descosíos\nQue no te olvides, que tú quiéreme\nPero, que mira, que te digo, que tú quiéreme (3)\n"
  },
  {
    "id": "raindrops-keep-fallin-on-my-head",
    "title": "Raindrops Keep Fallin' on My Head",
    "artist": "B.J. Thomas",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "soundtrack",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/raindrops-keep-fallin-on-my-head.md",
    "content": "---\ntitle: \"Raindrops Keep Fallin' on My Head\"\nartist: \"B.J. Thomas\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"soundtrack\", \"60s\", \"classic\", \"inglés\"]\n---\n## Intro\n[C] [Cmaj7] / [C7] / [F]_ [Em7] [A7] [Em7] / [A7] [Dm7]  -[G7]\n\n## Verso 1\n[C] Rain drops keep fallin' on my head,\nAnd just like the guy whose feet are too big for his [Cmaj7] bed,\n[C7] Nothing seems to fit.\n[F] Those raindrops are fallin' on my head,\n[Em7] They keep [A7] fallin'\n\n[C] So I just did, some talking to the sun.\nAnd I said I didn't like the way he got things [Cmaj7] done,\n[C7] Sleeping on the job.\n[F] Those raindrops are falling on my head.\n[Em7] They keep [A7] falling!\n\n[C] [Cmaj7] / [F] [G] [G7]-[Em7]_/ [A7] [Dm7]  -[G7]\n[C] But there's one thing, i know,\nThe blues they send to meet me [Em7] won't defeat me.\n[A7] It won't be long\n[Dm7] Till happiness steps up to [G7] greet me\n\n[C] Rain drops keep fallin' on my head,\nBut that doesn't mean my eyes\nWill soon be [Cmaj7] turnin' red\n[C7] Crying' is not for me 'cause\n[F] I'm never gonna stop the rain by [G7] complainin'.\n\n[C] [Cmaj7] / [Dm7] [G7] [C]\n[C] Because I'm free, [Dm7] nothin's [G7] worryin' [C] me\n"
  },
  {
    "id": "rayando-el-sol",
    "title": "Rayando el Sol",
    "artist": "Maná",
    "key": "G",
    "capo": 0,
    "tempo": 84,
    "tags": [
      "rock",
      "pop",
      "latino",
      "90s"
    ],
    "file": "canciones/rayando-el-sol.md",
    "content": "---\ntitle: \"Rayando el Sol\"\nartist: \"Maná\"\nkey: \"G\"\ncapo: 0\ntempo: 84\ntags: [\"rock\", \"pop\", \"latino\", \"90s\"]\n---\n\n## Intro\n[G] [D] [Em] [C]\n[G] [Bm] [C] [D] [Em]\n\n## Verso 1\n[G] Rayando el [C] sol,\n[D] Rayando por [C] ti,\n[G] Esta pena me duele,\n[C] Me quema [D] sin tu a[C]mor.\n[Bm] No me has llamado, estoy desespe[C]rado, [D]\n[Bm] Son muchas lunas las que te he llo[C]rado. [D]\n\n## Coro\n[G] Rayando el [D] sol, oe oh,\n[Em] Desespera[C]ción,\n[G] Es más fácil lle[Bm]gar al sol\n[C] Que a tu cora[D]zón.\n[G] Me muero por [D] ti, oe oh,\n[Em] Viviendo sin [C] ti,\n[G] Y no aguanto, me [Bm] duele tanto\n[C] Estar a[D]sí, rayando el [Em] sol.\n\n## Verso 2\n[G] A tu casa yo [C] fui\n[D] Y no te encon[C]tré,\n[G] En el parque, en la [C] plaza, en el cine\n[D] Yo te bus[C]qué.\n[Bm] Te tengo atrapada entre mi piel y mi [C] alma, [D]\n[Bm] Mas ya no puedo tanto y quiero estar junto a [C] ti. [D]\n\n## Coro Final\n[G] Rayando el [D] sol, oe oh,\n[Em] Desespera[C]ción,\n[G] Es más fácil lle[Bm]gar al sol\n[C] Que a tu cora[D]zón.\n[G] Me muero por [D] ti, oe oh,\n[Em] Viviendo sin [C] ti,\n[G] Y no aguanto, me [Bm] duele tanto\n[C] Estar a[D]sí, rayando el [Em] sol. [G]\n"
  },
  {
    "id": "recuerdos",
    "title": "Recuerdos",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/recuerdos.md",
    "content": "---\ntitle: \"Recuerdos\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Dm]-[C]-[F]-[Gm]-[Dm]-[A]-[Dm]-[C]-[F]-[Gm]-[A7]-[Dm]\n[A7]-[Dm] (ter)\nMUCHO [D7] TIEMPO TE [Gm] DEDIQUE,\nLA VIDA [C] ENTERA YO TE LA [F] DI,\nHOY SOLO [A#7] QUEDA DE AQUEL [A7] AYER\nLOS MIL [Gm] RECUERDOS QUE [A7] DEJAS [Dm] IR(BIS).\nSE QUE [D7] TIENES OTRO [Gm] QUERER,\nQUE NO LO [C7] QUIERES TAMBIEN LO [F] SE;\nCUANDO LE [A#7] ABRAZAS PIENSAS EN [A7] MI\nEN LOS MIL [Gm] BESOS [A7] QUE YO TE [Dm] DI.\nQUIERES [D7] ALEJARTE DE [Gm] MI,\nCUANTO MAS [C] LEJOS [F] RECORDARAS\nY A CADA [A#7] INSTANTE [A7] REPETIRAS\nLAS [Gm] SIETE [A7] LETRAS DE MI [Dm] [A7] [Dm] NOMBRE.\n[Dm]-[C]-[F]-[Gm]-[Dm]-[A]-[Dm]-[C]-[F]-[Gm]-[A7]-[Dm]\n[A7]-[Dm] (ter)\n[D7]-[Gm]-[C7]-[F]-[A#7]-[A7]-[Gm]-[A7]-[Dm] (bis)\n## Verso 1\nSE QUE TIENES... (A CAPPELLA)\nQUIERES ALEJARTE DE MI...\n[Dm]-[C]-[F]-[Gm]-[Dm]-[A]-[Dm]-[C]-[F]-[Gm]-[A7]-REmLA7-[Dm] (ter)\n"
  },
  {
    "id": "regalame-esta-noche",
    "title": "Regálame esta noche",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/regalame-esta-noche.md",
    "content": "---\ntitle: \"Regálame esta noche\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[C] [A7] [Dm] [G7] (bis)   [F] [G7] [C]\nNo [Am] quiero que te [Dm] [Em] vayas\nla [G7] noche esta muy [E7] [C] fría\nabrígame en tus [D7] [Am] brazos\nhasta que vuelva el [C] [G7] [F] [G] día\nMi [Am] almohada está [Dm] [Em] impaciente\nde [G7] acariciar tu [E7] [C] cara\ntal vez te de un [D7] [Am] consejo\ntal [G7] vez no diga [C] nada\nMañana muy [Dm] [Am] temprano\npracticarás [F] [E] conmigo\ny si estás [C] [Fm] decidida\na [A7] abandonar el [C] [G7] [Dm] [A7] [F] nido\nEntonces será [Am] en [Dm] vano\ntratar de [F] [E] retenerte\n[Fm] regálame esta [Dm] noche\n[G7] retrásame la [C] [G7] [F] [Dm] [A7] [C] muerte\nMúsica (Como 2ª  parte del estribillo)\nMañana muy temprano\npracticarás conmigo\ny si estás decidida\na abandonar el nido\nEntonces será en vano\ntratar de retenerte\nregálame esta noche\n[Dm] retrásame la [C] [Fm] [G#] muerte\n"
  },
  {
    "id": "reloj",
    "title": "Reloj",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/reloj.md",
    "content": "---\ntitle: \"Reloj\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[Bm]-[Em]-[A]\n[D] RELOJ [Bm] NO MARQUES LAS [A7] [Em] HORAS\n[D] PORQUE [Bm] VOY A [A7] [Em] ENLOQUECER\n[D] ELLA [Bm] SE IRA PARA [A7] [Em] SIEMPRE\n[D] CUANDO [Bm] AMANEZCA OTRA [A7] [Em] VEZ\nNO [D] MAS NOS [Bm] QUEDA ESTA [A7] [Em] NOCHE\n[D] PARA VIVIR [Bm] NUESTRO [A7] [Em] AMOR\n[D] Y TU [Bm] TIC-TAC ME [A7] [Em] RECUERDA\n[D] MI [Bm] IRREMEDIABLE [A7] [Em] DOLOR\n[D] RELOJ [Bm] DETEN [F#m] TU [Em] [Fm] CAMINO\nPORQUE [A7] MI VIDA SE [D7] [D] APAGA\n[Em] ELLA ES LA [A7] ESTRELLA QUE [D] ALUMBRA MI [Bm] SER\n[Em] YO SIN SU [A7] AMOR NO SOY [D7] [D] NADA\n[D] DETEN [Bm] EL TIEMPO EN [F#m] TUS [Em] [Fm] MANOS\n[Em] HAZ ESTA [A7] NOCHE [D7] [D] PERPETUA\n[Em] PARA QUE [A7] NUNCA SE [D] ALEJE DE [Bm] MI\n[Em] PARA QUE [A7] NUNCA [D7] [D] AMANEZCA\n[Em] PARA QUE [A7] NUNCA [D7] [D] AMANEZCA\n[Em] PARA QUE [A7] NUNCA [D7] [D] AMANEZCA\n"
  },
  {
    "id": "repondez-moi",
    "title": "Répondez-moi",
    "artist": "Francis Cabrel",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "canción de autor",
      "80s"
    ],
    "file": "canciones/repondez-moi.md",
    "content": "---\ntitle: \"Répondez-moi\"\nartist: \"Francis Cabrel\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"canción de autor\", \"80s\"]\n---\n\n## Verso 1\n[D]                       [D9]               [D]               [D9]\n> RE9 XX0230\nJe vis dans une maison sans balcon, sans toiture                    SI9  X24422\n[Bm]                  [B9]                  [Bm]               [B9]\n> LA9 X02200\nOù y a même pas d'abeilles sur les pots de confiture\n[A]                 [A9]     [A]                   [A9]             [A]                         [G]\nY a même pas d'oiseaux, même pas la nature, c'est même pas une maison\n[D]               [D9]        [D]                     [D9]           [Bm]              [B9]           [Bm]                [B9]\nJ'ai laissé en passant quelques mots sur le mur du couloir qui descend au parking des voitures\n[A]                        [A9]     [A]                   [A9]            [A]                 [G]        [D]-[C]-[G]\nQuelques mots pour les grands, même pas des injures si quelqu'un les entend: répondez-moi(2)\n[Gm]                      [D]\nMon cœur a peur d'être emmuré entre vos tours de glace\n[A#]                 [A]                             [G]\nCondamné au bruit des camions qui passent\n[Gm]                      [D]\nLui qui rêvait de champs d'étoiles, de colliers de jonquilles\n[A#]             [A]                         [G]             -[D] [C]\nPour accrocher aux épaules des filles\n\n[D] [D9] (2) [Bm] [B9] (2) [A] [A9] (2) [A] [G]\nMais-le-matin vous entraîne en courant, vers vos habitudes\nEt le soir votre forêt d'antennes est branchée sur la solitude\nEt que brille la lune pleine, que souffle le vent du sud, vous, vous n'entendez pas\n[D] [D9] (2) [Bm] [B9] (2) [A] [A9] (2) [A] [G] [D] [C] [G]\nEt moi je vois passer vos-chiens-superbes aux yeux de glace\nPortés sur des coussins, que les maîtres embrassent\nPour s'effleurer la main, il faut des mots de passe\nPour s'effleurer la main: répondez-moi (2)\n\n[Gm] [D]/ [A#] [A] [G] (2) -[D] [C]\nMon cœur a peur de s'enliser dans aussi peu d'espace\nCondamné au bruit des camions qui passent\nLui qui rêvait de champs d'étoiles et de pluies de jonquilles\nPour s'abriter aux épaules des filles\n[D] [D9] (2) [Bm] [B9] (2) [A] [A9] (2) [A] [G]\nMais la dernière des fées cherche sa baguette magique\nMon ami, le ruisseau dort dans-une bouteille en plastique\nLes saisons se sont arrêtées aux pieds des arbres synthétiques : il n'y a plus que moi\n\n[D]                              [D9]              [D]        [D9]\nEt moi je vis dans une maison sans balcon, sans toiture….\n"
  },
  {
    "id": "resistire",
    "title": "Resistiré",
    "artist": "Dúo Dinámico",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "clásico",
      "español",
      "80s"
    ],
    "file": "canciones/resistire.md",
    "content": "---\ntitle: \"Resistiré\"\nartist: \"Dúo Dinámico\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"clásico\", \"español\", \"80s\"]\n---\n## Intro\n[Am] [Dm] [G] [C] / [Am] [Dm] [E7] [Am]\n\n[Am] Cuando pierda todas las partidas\n[Dm] Cuando duerma con la soledad\n[G] Cuando se me cierren las salidas\n[C] Y la noche no me deje en [Am] paz\n[Am] Cuando sienta miedo del silencio\n[Dm] Cuando cueste mantenerse en pie\n[G] Cuando se rebelen los recuerdos\n[C] Y me pongan contra la [E7] pared\n\n[Am] [Dm] / [G] [C] [E7] / [Am] [E7] [Am](2) [E7]\n[Am] Resistiré, erguido frente a todos\n[Dm] Me volveré de hierro para endurecer la [G] piel\nY aunque los [C] vientos\nDe la vida [E7] soplen fuerte\n[Am] Soy como el junco que se dobla,\nPero siempre sigue en [E7] pie\n[Am] Resistiré, para seguir viviendo\n[Dm] Soportaré, los golpes y jamás me [G] rendiré\nY aunque los [C] sueños se me rompan en pedazos\n[Am] Resistiré, [E7] resistiré\n\n[Am] [Dm] [G] [C] / [Am] [Dm] [E7] [Am]\n[Am] Cuando el mundo pierda toda magia\n[Dm] Cuando mi enemigo sea yo\n[G] Cuando me apuñale la nostalgia\n[C] Y no reconozca ni mi [Am] voz\n[Am] Cuando me amenace la locura\n[Dm] Cuando en mi moneda salga cruz\n[G] Cuando el diablo pase la factura\n[E7] O si alguna vez me falta tú\n"
  },
  {
    "id": "rimmel",
    "title": "Rimmel",
    "artist": "Francesco De Gregori",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "canción de autor",
      "70s"
    ],
    "file": "canciones/rimmel.md",
    "content": "---\ntitle: \"Rimmel\"\nartist: \"Francesco De Gregori\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"canción de autor\", \"70s\"]\n---\n\n## Verso 1\nIntro: [G] [Am] [Bm] [C] (2)\n\n[G]/ [C]-[D]-[G]/[Em] [Bm]-[C]-[D]-[G]/[Am] [Bm] [C]\n[G] [D] (2)\nE qualcosa rimane,\nFra le pagine chiare e le pagine scure,\nE cancello il tuo nome dalla mia facciata\nE confondo i miei alibi e le tue ragioni\nI miei alibi e le tue ragioni.\nChi mi ha fatto le carte, mi ha chiamato vincente\nMa uno zingaro è un trucco, è un futuro invadente,\nFossi stato un po’ più giovane,\nL'avrei distrutto con la fantasia,\nL'avrei stracciato con la fantasia.\n\n[Em]/ [Bm]/ [C]_ /[G]/ [Em]/ [Bm]/ [C] [D]/ [C] [D]\nOra le tue labbra puoi spedirle\nA un indirizzo nuovo\nE la mia faccia, sovrapporla\nA quella di chissà chi altroo…\nAncora i tuoi quattro assi,\nBada bene, di un colore solo.\nLi puoi nascondere o giocare come vuoi,\nO farli rimanere buoni amici come noi.\n\n[G] [Am] [Bm] [C] (2)\n\n[G]/ [C]-[D]-[G]/[Em] [Bm]-[C]-[D]-[G]/[Am] [Bm] [C]\n[G] [D] (2)\nSanta voglia di vivere\nE dolce Venere di Rimmel.\nCome quando fuori pioveva e tu mi domandavi\nSe per caso avevo ancora quella foto\nIn cui tu sorridevi e non guardavi.\nEd il vento passava\nSul tuo collo di pelliccia e sulla tua persona\nE quando io, senza capire, ho detto sì.\nHai detto \"È tutto quel che hai di me\".\nÈ tutto quel che ho di te.\n\n[Em]/ [Bm]/ [C]_ /[G]/ [Em]/ [Bm]/ [C] [D]/ [C] [D]\nOra le tue labbra puoi spedirle\nA un indirizzo nuovo.\nE la mia faccia, sovrapporla\nA quella di chissà chi altroo…\nAncora i tuoi quattro assi,\nBada bene, di un colore solo.\nLi puoi nascondere o giocare con chi vuoi,\nO farli rimanere buoni amici come noi.\n"
  },
  {
    "id": "rio-manso",
    "title": "Río manso",
    "artist": "Cholo Aguirre",
    "key": "Gm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folklore",
      "chamamé",
      "argentino"
    ],
    "file": "canciones/rio-manso.md",
    "content": "---\ntitle: \"Río manso\"\nartist: \"Cholo Aguirre\"\nkey: \"Gm\"\ncapo: 0\ntempo: 100\ntags: [\"folklore\", \"chamamé\", \"argentino\"]\n---\n\n## Intro\n[Gm] [Dm] [A7] [Dm] (x2)\n\n[D] Mirando correr el río, le dije casi en silencio,\n[A7] Vas a tener que andar mucho, para ganarle a mi [D] sueño.\n[F#] Y sobre la arena [Bm] fresca, la [A7] cabeza dibu[D7]jé,\nDe una pa[Gm]sión impo[Dm]sible, que me es[A7]cribía de Santa [Dm] Fe.\n\n[A7] Mira qué cabeza loca, poner tus ojos en mí,\n[Dm] Yo que siempre ando de paso, no podré hacerte feliz.\n[D7] Olvídame te lo [Gm] ruego, yo soy como el Paraná,\nQue sin dete[Dm]ner su marcha, [A7] besa la playa y se [Dm] va [D7]\n[Gm] Que sin dete[Dm]ner su marcha, [A7] besa la playa y se [Dm] va.\n\n[Gm] [Dm] [A7] [Dm] (x2)\n\n[D] Fue una noche correntina, de aquellas que no se igualan,\n[A7] Estaba la costanera, conversando con el [D] agua.\n[F#] Enero estaba fun[Bm]diendo sobre el [A7] río su ca[D7]lor,\nY junto al per[Gm]fil que[Dm]rido, puso mi [A7] vena de versea[Dm]dor.\n\n[A7] Mira qué cabeza loca, poner tus ojos en mí,\n[Dm] Yo que siempre ando de paso, no podré hacerte feliz.\n[D7] Olvídame te lo [Gm] ruego, yo soy como el Paraná,\nQue sin dete[Dm]ner su marcha, [A7] besa la playa y se [Dm] va [D7]\n[Gm] Que sin dete[Dm]ner su marcha, [A7] besa la playa y se [Dm] va. (BIS)\n\n[Gm] [Dm] [A7] [Dm]\n"
  },
  {
    "id": "rocio",
    "title": "Rocío",
    "artist": "Rocío Jurado",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "copla",
      "andaluz",
      "clásico"
    ],
    "file": "canciones/rocio.md",
    "content": "---\ntitle: \"Rocío\"\nartist: \"Rocío Jurado\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"copla\", \"andaluz\", \"clásico\"]\n---\n## Intro\n[Am] [E] [Am] [A7] [Dm] [E] [Am] [G] [C] [E] [Am]\n\n[Am] De Sevilla un patio, salpi[E]cao de flores,\nUna fuente en medio con un surti[Am]dor,\n[A7] Rosas y claveles de to[Dm]dos colores,\nQue no los so[E]ñara mejor ni un pin[Am]tor.\nJunto a la cancela de [G] hierro forjao,\nHay una mo[C]cita de tez bronceá,\nY jun[E]tito a ella, moreno y plantao,\nUn mozo encen[Am]dío, que hablándole está.\n\n[Am] La luna, rosa de plata, el [E] patio bañao de luz,\n[F] Muy cerquita de su novia dijo el mo[E7]cito andaluz:\n\n[Am] Rocío, ¡ay mi Ro[E7]cío!, manojito de cla[Am]veles,\nCapullitos flore[E7]cíos,\n[Am] De pensar en tus que[A7]reres voy a perder el sen[Dm]tío,\nPorque te quiero mi [G7] vía, como nadie te ha que[C]río,\n¡Ay Ro[E7]cío, ay mi Ro[Am]cío!\n\n[Am] [E] [Am] [A7] [Dm] [E] [Am] [G] [C] [E] [Am]\n\n[Am] Ahora es otro el patio salpi[E]cao de rosas,\nPatio de las monjas de la cari[Am]dad,\n[A7] Donde hasta la fuente llora [Dm] silenciosa\nLa canción a[E]marga de su sole[Am]dad.\nRegando las flores hay [G] una monjita,\nQue como ellas [C] tiene carita de flor,\nY que [E] se parece a aquella mocita\nQue tras la can[Am]cela le hablaban de amor.\n\n[Am] La luna, rosa de plata, el [E] patio bañao de luz,\n[F] Mas ya no suena la copla de aquel mo[E7]cito andaluz.\n\n[Am] Rocío, ¡ay mi Ro[E7]cío!, manojito de cla[Am]veles,\nCapullitos flore[E7]cíos,\n[Am] De pensar en tus que[A7]reres voy a perder el sen[Dm]tío,\nPorque te quiero mi [G7] vía, como nadie te ha que[C]río,\n¡Ay Ro[E7]cío, ay mi Ro[Am]cío!\n"
  },
  {
    "id": "romanza-de-la-papilla",
    "title": "Romanza de la papilla",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/romanza-de-la-papilla.md",
    "content": "---\ntitle: \"Romanza de la papilla\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nROMANZA\n[D]-[A]-[F#m]-[Bm]-[E]-[A] (bis)\nESTANDO PRESUMIENDO [A] DE MI FACHA,\nMIRANDO UNA MANSION DE GENTE [E] BIEN,\nNOTE QUE EN LA VENTANA UNA MUCHACH\nA\nQUEDO TAN SOLO EN BRAGAS Y EN SOSTEN.\n¿QUE ES ESO QUE MIS [A] TIERNOS OJOS VEN?\nME [A7] DIJE CON LOS OJOS COMO [D] GACHAS,\nEL RECATO, EL SENTIR DE [A] DESDEN,\nPERO [Bm] TIENE LA [E] TIA BUENAS [A] CACHAS.\nTREPE [A] CON DILIGENCIA LAS [D] PAREDES\nL\nPOR VERLA DE ESA GUISA EN CERCANIA\nMAS [F#m] NO COMPRENDERAN VUESAS MERCED\nLA [E] GRANDE FERMOSURA DE LA [A] TIA.\nMAS VIOME Y PREGUNTOME [A7] QUE QUERIA;\nL\nTURBEME AL VERLE LA SU PIEL DESNUDA,\nMAS [F#m] LUEGO AL RECORDAR MI [Bm] TUNERIA\nMI                                                    L\nCANTELE CON MI VOZ MAS CAMPANUDA.\nTIENES LA COLOR DE LA [D] HIERBA LUISA,\nL\nTIENES LA BLANCURA DE LAS AZUCENAS,\nERES DELICADA [F#m] COMO UN [Bm] PARABRISAS,\n[E]\nEN MI VIDA HE VISTO [A7] UNA COSA TAN BUENA\nERES DEL MERCADO [D] LO MAS COMESTIBLE,\nCOMO UNA EMPANADA JUGOSA Y RELLENA,\nERES TAN SALADA [F#m] Y TAN [Bm] APETECIBLE\nQUE POR NOMBRE NIÑA [E] TE PONDRE\nDE LA PAPILLA\nMAICENA, [A] MAICENA,\nBUENA, BUENA, [E] BUENA,\nAMAICENA, MAICENA,\nTRES VECES [A] [E] [A] BUENA.\n[D]-[A]-[F#m]-[Bm]-(bis)\nQUEDO CONTENTA [A] Y DIJO CON DESMADRE:\n\"PRECIOSA, MI SEÑOR, FERMOSA [E] TROVA;\nPASAD AL APOSENTO PUES MI PADRE\nSI OS VE SEGURO QUE OS DARA UNA [A] SOBA\".\nPASE CON [A] DILIGENCIA A LA ALCOBA\n[Bm] ESY [A7] VIDE EL LECHO AMPLIO Y [D] PLACENTERO;\n[A]\nME DIJE \"ESTA [F#m] MUCHACHA ES UNA LOBA,\n[D] Y YO ESTA [Bm] NOCHE MOJO [E] EL [A] LAPICERO\".\nA\nMAS ELLA DESCUBRIOME [A7] MI [D] PREMURA,\nACORTOME CUAL SI FUERA [A] CIMITARRA;\n\"DONCELLA [F#m] SOY, SEÑOR, VIRGEN [Bm] Y PURA,\nASI [E] QUE NO PIENSE COSAS [A] GUARRAS\".\nA\nCOGI CHAMBERGO Y [A7] CAPA Y QUEDO [D] SOLA,\nLA YO FUIME Y OLVIDEME DE LA [A] DAMA,\n.MAS [F#m] SIEMPRE QUE ME TIRO A LA [Bm] BARTOLA\n[E] RECUERDO ESTA CANCION DESDE LA [A] CAMA.\n[A]\nTIENES LA [D] COLOR....\nERES DEL [D] MERCADO...\n"
  },
  {
    "id": "ronda-del-silbidito",
    "title": "Ronda del silbidito",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/ronda-del-silbidito.md",
    "content": "---\ntitle: \"Ronda del silbidito\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[A]-[D]\n[D] EL DIA QUE YO ME CASE [A] HA DE SER A GUSTO [D] MIO, [D7] (BIS)\n[G] HAS DE SALIR AL [A] [D] BALCON AL TIEMPO DE HACER YO [D] [A] [D] [A] [D] PIO...\n[D] MUERTO DE HAMBRE Y SIN CENAR [A] Y TIRITANDO DE FRIO, [D7] [D] (BIS)\n[G] ESTOY PASANDO [D] Y PASANDO [A] SOLO POR HACER YO [D] [A] [D] [A] [D] PIO...\n[D] SI ME CASO Y TENGO SUEGRA [A] HA DE SER A CONDICION, [D7] [D] (BIS)\n[G] QUE SI AL AÑO NO [D] SE [A] MUERE LA TIRO POR EL [D] [A] [D] [A] [D] BAL...PIO...\n[D] EL OTRO DIA EN METRO [A] ME OCURRIO UNA GRAN DESDICHA, [D7] [D] (BIS)\n[G] QUE SE CERRARON [D] LAS [A] PUERTAS Y ME PILLARON LA [D] [A] [D] [A] [D] PIO...\n[D] Y AQUI SE ACABA LA HISTORIA [A] DE AQUELLOS AMORES [D] MIOS, [D7] (BIS)\n[G]                                  [D]       [A]                                            [D]-[A]-[D]-[A]-\nELLA SE MARCHO CON OTRO, [D] YO ME QUEDE HACIENDO PIO...\n"
  },
  {
    "id": "rondalla",
    "title": "Rondalla",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/rondalla.md",
    "content": "---\ntitle: \"Rondalla\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Dm]-[Am]-[E7]-[Am] (bis)\nEN ESTA NOCHE [Am] CLARA DE INQUIETOS [Am] [E7] LUCEROS\nLO [Dm] QUE YO MAS [Am] QUIERO TE [E] VENGO A [Am] DECIR,\nEN TANTO QUE LA [Am] LUNA EXTIENDE [E7] EN EL [Am] CIELO\n[Dm] SU PALIDO [Am] VELO DE [E] PLATA Y [Am] MARFIL.\nEN MI CORAZON [G] SIEMPRE [C] ESTAS\nY NO [G] PUEDO OLVIDARTE [C] JAMAS,\nPORQUE YO NACI [G] PARA [C] TI,\nDE MI [G] ALMA LA [F] REINA [E] SERAS.\nEN ESTA NOCHE [Am] CLARA DE INQUIETOS [Am] [E7] LUCEROS\nLO [Dm] QUE YO MAS [Am] QUIERO TE [E7] VENGO A [A] DECIR.\nABRE EL BALCON [A] Y EL CORAZON\nSIEMPRE QUE PASE LA [E] RONDA;\nMIRA [Bm] MI BIEN, QUE YO [E] TAMBIEN\nTENGO UNA PENA MUY [A] HONDA\n## Verso 1\nPARA QUE ESTES CERCA DE MI\nTE BAJARE [A7] LAS [D] ESTRELLAS;\n[Dm] EN ESTA NOCHE [A] CALLADA,\nDE TODA MI [E] VIDA SERA LA [A] MEJOR.\n[G]-[C] (ter)-[G]-[F]-[E]\nEN ESTA NOCHE [Am] CLARA... (2º).\nABRE EL [A] BALCON...\n"
  },
  {
    "id": "rosa-ardiente",
    "title": "Rosa ardiente",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/rosa-ardiente.md",
    "content": "---\ntitle: \"Rosa ardiente\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nRO\n[Dm]-[Am]-\n[Am] LA ROSA QUE TU ME [E7] DISTE\n[Dm] UN DIA EN LA [Am] FACULTAD\nSE PRENDIO [Dm] TANTO EN MI [Am] PECHO\nQUE NO [B7] LA PUEDO [E7] OLVIDAR.\n[Am] ES TAN PRECIOSA ESA [E7] ROSA,\n[Dm] ME TIENE QUE [Am] ACOMPAÑAR;\nREPRESENTA [Dm] MUCHAS [Am] COSAS\nQUE NO [E7] CONSIGO [A] OLVIDAR.\nESA ROSA ES [A] LA CAUSANTE\nDE QUE YO TE QUIERA [E] MAS,\nTANTAS [Bm] VECES COMO [E] ESTUDIO\nLA VUELVO YO A [A] RECORDAR.\nY HASTA ME PONGO [A] NERVIOSO\n[A7] PENSANDO EN LA [D] FACULTAD,\nEN SU [E] BOCA [F#m] [A] DELICIOSA\nQUE ES UN [Bm] DULCE [A] [E] MANANTIAL.\nSA ARDIENTE\n[E7]-[Am]-[A7] (bis)\n[Dm]-[Am]-[E7]-[Am]-[A7] (bis)\n[Am] LA ROSA CAMBIO DE [E7] ASPECTO,\n[Dm] PARA MI SIEMPRE ES [Am] IGUAL;\nLA LLEVO [Dm] DENTRO DE UN [Am] LIBRO,\nME SIRVE [B7] COMO [E7] SEÑAL.\n[Am] ES TAN PRECIOSA ESA [E7] ROSA,\n[Dm] ME TIENE QUE [Am] ACOMPAÑAR;\nREPRESENTA [Dm] MUCHAS [Am] COSAS\nQUE NO [E7] CONSIGO [A] OLVIDAR.\nESA ROSA [A] ES...\nY HASTA [A] ME...\n"
  },
  {
    "id": "row-your-boat",
    "title": "Row, Row, Row Your Boat",
    "artist": "Popular",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "popular",
      "infantil",
      "tradicional",
      "inglés"
    ],
    "file": "canciones/row-your-boat.md",
    "content": "---\ntitle: \"Row, Row, Row Your Boat\"\nartist: \"Popular\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"popular\", \"infantil\", \"tradicional\", \"inglés\"]\n---\n\n## Verso 1\n[D] Row, row, row your boat\nGently down the stream\n[A7] Merrily, Merrily, Merrily, Merrily\n[D] Life is but a dream\n"
  },
  {
    "id": "ruido",
    "title": "Ruido",
    "artist": "Joaquín Sabina",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "balada",
      "español"
    ],
    "file": "canciones/ruido.md",
    "content": "---\ntitle: \"Ruido\"\nartist: \"Joaquín Sabina\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"balada\", \"español\"]\n---\n## Verso 1\n(J. Sabina)\n\n[Dm] Ella le pidió que la lle[Am]vara al fin del mundo,\n[E7] Él puso a su nombre todas las [Am] olas del mar,\n[Dm] Se miraron un segundo, como [Am] dos desconocidos.\n[E7] Todas las ciudades eran [Am] pocas a sus ojos,\n[Dm] Ella quiso barcos y él no [Am] supo qué pescar,\n[E7] Y al final números rojos, en la [Am] cuenta del olvido,\nY hubo [F] tanto ruido, que al fi[G]nal llegó el fi[Am]nal.\n\n[Dm] Mucho, mucho ruido, [A7] ruido de ventanas,\nNidos de manzanas [G7] que se acaban por pudrir,\n[F] Mucho, mucho ruido, [E7] tanto, tanto ruido,\n[Am] Tanto ruido y al final, por fin el fin.\nTanto [E7] ruido y al final...\n\n[Dm] Hubo un accidente, se per[Am]dieron las postales,\n[E7] Quiso carnavales y encon[Am]tró fatalidad,\n[Dm] Porque todos los finales son el [Am] mismo repetido,\n[E7] Y con tanto ruido no escu[Am]charon el final.\n[Dm] Descubrieron que los besos, [Am] ¡no sabían a nada!\n[E7] Hubo una epidemia de tris[Am]teza en la ciudad,\n[Dm] Se borraron las pisadas, se apa[Am]garon los latidos,\nY con [F] tanto ruido, no se o[G]yó el ruido del [Am] mar.\n\n[Dm] Mucho, mucho ruido, [A7] ruido de tijeras,\nRuido de escaleras, que se acaban por ba[F]jar,\nMucho, mucho [E7] ruido, tanto, tanto [Am] ruido…\nTanto [E7] ruido y al final...\n\nRuido de tenazas,\nTanto ruido y al final,\nRuido de estaciones, ruido de amenazas,\nTanto ruido y al final, la soledad.\nRuido de escorpiones, tanto, tanto ruido.\nRuido de abogados, ruido compartido, ruido envenenado, demasiado ruido.\nRuido platos rotos, ruido años perdidos, ruido viejas fotos, ruido empedernido.\nRuido de cristales, ruido de gemidos, ruidos animales, contagioso ruido.\nRuido mentiroso, ruido entrometido, ruido escandaloso, silencioso ruido.\nRuido acomplejado, ruido introvertido, ruido del pasado, descastado ruido.\nRuido de conjuros, ruido malnacido, ruido tan oscuro, puro y duro ruido.\nRuido qué me has hecho, ruido yo no he sido, ruido insatisfecho, ruido a qué has venido.\nRuido como sables, ruido enloquecido, ruido intolerable, ruido incomprendido.\nRuido de frenazos, ruido sin sentido, ruido de arañazos… Ruido, ruido… ruido.\n(Tanto, tanto, tanto, demasiado ruido)\nRuiiiiiiido\n(Tanto, tanto, tanto, tanto, tanto ruido)\n"
  },
  {
    "id": "rumor-en-los-balcones",
    "title": "Rumor en los balcones",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/rumor-en-los-balcones.md",
    "content": "---\ntitle: \"Rumor en los balcones\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nRUMOR\n[Em]-[B7] (bis)-[Em]-[Am]-[Em]-[B7]-[Em]\nRUMOR EN LOS [B7] BALCONES\nDE ETERNA [Em] MADRUGADA,\nUN ECO [B7] INCONFUNDIBLE\nANUNCIA [Em] SERENATA.\nDORMIDOS LOS AMORES [D7] DEL AYER,\nPARECE CON LA TUNA [G] DESPERTAR,\nUNOS OJOS BONITOS [B7] DE MUJER\nY UNA ILUSION QUE NO PODRE [Em] OLVIDAR.\nUN REVUELO DE CINTAS Y [D7] UNA VOZ,\nBANDURRIAS Y GUITARRAS [G] AL COMPAS,\nSUENA LA [B7] PANDERETA\nCON EL SON ALEGRE DE NUESTRO [E] CANTAR\nLA TUNA YA ESTA [E] AQUI,\nREPITE LA [B7] CANCION,\nY CANTA PARA TI,\nEN LOS BALCONES\nLA MAS PEQUEÑA [E] FLOR.\nSAL CORRIENDO A LA VENTANA, [B7] QUE YA\nDESPIERTA LA MAÑANA, [E] QUIZA,\nTUS OJOS SON ESTRELLAS DE [B7] AYER,\nTU CARA LA MAS BELLA, [E] MUJER.\nEN TU SONRISA [B7] HAY ALGO, SI,\nMOMENTOS DE [E] FELICIDAD,\nMALAGUEÑA BONITA [B7] COMO NOVIA [E] NINGUNA,\n[E7]                     [A]            [B7]\nY AL LLEGAR LA [B7] [E] MAÑANA [Em] YA SE MARCHA LA\nTUNA.\n[E] [B7] [Em] [Am] [Em] [B7] [Em] .\nLA TUNA YA...\nSAL CORRIENDO A...\nEN TU [E] [B7] SONRISA...\n"
  },
  {
    "id": "sabor-de-amor",
    "title": "Sabor de amor",
    "artist": "Danza Invisible",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "80s",
      "español"
    ],
    "file": "canciones/sabor-de-amor.md",
    "content": "---\ntitle: \"Sabor de amor\"\nartist: \"Danza Invisible\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"80s\", \"español\"]\n---\n\n## Verso 1\n> OR: LA\n\n[G] Sabor de amor, [D] todo me sabe a ti,\n[C] Comerte sería un placer, porque nada me gusta más que [D] tú.\n[G] Boca de piñón, [D] bésame con frenesí,\nBe[C]sarte es como comer palo[D]mitas de ma[G]íz.\n\n[G] Corazón de melón, [D] Venus salida del mar,\nDel [C] negro de un mejillón son tus ojos en su punto de [D] sal.\n[G] Sabor de amor, [Em] tu olor me da hambre,\n[C] Si no estás mi amor, [Am] muero de [D] sed.\n\n[G] Labios de [C] fresa, [Em] sabor de [C] amor,\n[G] Pulpa de la [C] fruta de la pa[G]sión. [D] (3)\n\n[C] Todo me sabe a ti, [G] comerte sería un placer,\n[D] Es el sabor de tu amor, [C] porque nada me gusta más que [D] tú. [G]\n\n[G] Boca de piñón, [Bm] bésame con frenesí,\nBe[Em]sarte es como comer [C] naranjas en a[D]gosto y uvas en a[G]bril.\n\n[Em] Sabor de amor, es[C]puma de mar,\n[G] Piel de melocotón, orgía de palabras,\n[Am] Sabor de amor. (BIS)\n\n[G] Labios de [C] fresa, [Em] sabor de [C] amor,\n[G] Pulpa de la [C] fruta de la pa[G]sión. [D] (4)\nEs el sabor de tu amor.\n\n[D]\n[Dm] [Am] [G] [F] [E] [Am]\nOh, oh, oh, oh, oh\n\n(4) que siempre te cuentan\n"
  },
  {
    "id": "sailing",
    "title": "Sailing",
    "artist": "Rod Stewart",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "balada",
      "70s",
      "classic",
      "inglés"
    ],
    "file": "canciones/sailing.md",
    "content": "---\ntitle: \"Sailing\"\nartist: \"Rod Stewart\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"balada\", \"70s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[C] [Am] [F] [C] [Dm] [Am] [Dm] [G]\n\n## Verso 1\nI am [C] sailing, I am [Am] sailing home a[F]gain 'cross the [C] sea\nI am [D] sailing stormy [Am] waters, to be [Dm] near you, to be [C] free [G]\n\n## Verso 2\nI am [C] flying, I am [Am] flying like a [F] bird 'cross the [C] sky\nI am [D] flying passing [Am] high clouds, to be [Dm] with you, to be [C] free [G]\n\n## Verso 3\nCan you [C] hear me, can you [Am] hear me, through the [F] dark night far a[C]way?\nI am [D] dying, forever [Am] crying, to be [Dm] with you; who can [C] say? [G]\n\n## Verso 4\nWe are [C] sailing, we are [Am] sailing home a[F]gain 'cross the [C] sea\nWe are [D] sailing stormy [Am] waters, to be [Dm] near you, to be [C] free [G]\nOh Lord, to be [Dm] near you, to be [C] free\n"
  },
  {
    "id": "samaya-lyubimaya-pesnya",
    "title": "Samaya Lyubimaya Pesnya (Самая любимая песня)",
    "artist": "Oleg Mityaev",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ruso",
      "canción de autor",
      "folk"
    ],
    "file": "canciones/samaya-lyubimaya-pesnya.md",
    "content": "---\ntitle: \"Samaya Lyubimaya Pesnya (Самая любимая песня)\"\nartist: \"Oleg Mityaev\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"ruso\", \"canción de autor\", \"folk\"]\n---\n\n## Transliteración\n[Dm] [Gm] [A7] [Dm]/ [Gm] [A] [Dm]/ [Gm] [C] [F]/ [Gm] [Dm] [Gm] [A]\nSamayú liubimayú, ty buylá mayeyu\nYa sheptal tibiá va sñé, ya s taboy vstaval\nYa za kraskami jadil zholtuyu al.leyu\nI v marrozy na stiklié, ziuki risaval\n\n[Dm] [Gm] [A7] [Dm] / [Gm] [C] [F] [A7] (2)\nProsiñ atrazhalas vsierkale akonam\nBuytsvietal at azhidaña lies\nOsiñ svoya adriab vershila pa zakonam\nNie suliá sabuiti i chudies\n\n[Dm] [Gm] [A] [Dm]/ [Gm] [A] [Dm]/ [Gm] [C] [F]/ [Gm] [Dm] [Gm] [A]\nA toy nochu ya bradil, pa pustomu goradu\nSabirraya pauzi, da askolki dña\nA vitrá da pietujof, fsió igrali s voranam,\nDa sluchaina s listiamí, priniesli tibiá\n\n## Original\n[Dm]  [Gm] 11 11 10\n\n[Dm]              [Gm]         [A7]                  [Dm]\nСамою любимою ты была моею.\n[Gm]               [A7]                         [Dm]\nЯ шептал тебя во сне, я с тобой вставал,\n[Gm]               [C]                       [F]\nЯ за красками ходил в желтую аллею\n[Gm]                 [Dm]               [Gm]                [A7]\nИ в морозы на стекле звуки рисовал.\n\n[Dm]             [Gm]                         [A]                 [Dm]\nПросинь отражалась в зеркале оконном,\n[Gm]                      [C]                      [F]         [A7]\nВыцветал от ожиданья лес.\n[Dm]         [Gm]                           [A]                 [Dm]\nОсень свой обряд вершила по законам,\n[Gm]                 [C]                    [F]     [A7]\nНе суля событий и чудес.\n\n[Dm]                  [Gm]                [A7]                  [Dm]\nА той ночью я бродил по пустому городу,\n[Gm]          [A7]                   [Dm]\nСобирая паузы, да осколки дня,\n[Gm]               [C]                       [F]\nА ветра до петухов все играли с вороном,\n[Gm]                       [Dm]                [Gm]                [A7]\nДа случайно с листьями принесли тебя\n"
  },
  {
    "id": "san-benito",
    "title": "San Benito",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "F",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/san-benito.md",
    "content": "---\ntitle: \"San Benito\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"F\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n¿DONDE SE HA METIDO MI NEGRA (A CAPPELLA)\nCON LA SAYA DE TUNDIQUI Y BAILANDO, (A CAPPELLA)\nCON LA SAYA DE TUNDIQUI Y CANTANDO? (A CAPPELLA)\n¿DONDE ESTA MI NEGRA BAILANDO, (A CAPPELLA)\nCARGADA DE SU AGUITA, BAILANDO, (A CAPPELLA)\nCARGADA DE SU AGUITA, CANTANDO? (A CAPPELLA)\nNEGRA, ZAMBA, AUNQUE TU ANDES  (A CAPPELLA)\nSIEMPRE ADELANTE (TER). (A CAPPELLA)\nHAY UN [A#] LORITO CON [C] SU [F] MONITO,\nHAY UN [A#] LORITO CON [C] SU [F] MONITO,\nQUE ES UN REGALO [A7] DE SAN [F] BENITO\nPARA LA FIESTA DE LOS [A7] NEGRITOS [Dm] (BIS).\n[A#]-[F]-[A#]-[F]-[A7]-[F]-[A7]-[Dm] (bis)\nUN VIEJO [A#] CAÑA CON SU [F] CABALLO,\nUN VIEJO [A#] CAÑA CON SU [F] CABALLO\nESTA DURMIENDO [A7] EN SU [F] CABAÑA,\nESTA DURMIENDO EN [A7] SU [Dm] CABAÑA.\nHAY [A#] UN LORITO...\n¿DONDE ESTA MI NEGRA BAILANDO, (A CAPPELLA)\nCARGADA DE SU AGUITA, BAILANDO, (A CAPPELLA)\nCARGADA DE SU AGUITA, CANTANDO? (A CAPPELLA)\nYA NOS VAMOS, YA NOS VAMOS BAILANDO, (A CAPPELLA)\nYA NOS VAMOS, YA NOS VAMOS CANTANDO, (A CAPPELLA)\nCON LA SAYA DE TUNDIQUI Y BAILANDO, (A CAPPELLA)\nCON LA SAYA DE TUNDIQUI Y CANTANDO, (A CAPPELLA)\n"
  },
  {
    "id": "san-cayetano",
    "title": "San Cayetano",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/san-cayetano.md",
    "content": "---\ntitle: \"San Cayetano\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[C]-[G]-[C] (bis)\nHAY UN LUGAR [C] EN EL MUNDO\nDONDE DIOS PUSO LA [G] MANO,\nMADRID SE LLAMA [F] ESE SITIO\nY ES EN MADRID LA [G] VERBENA\nMAS CHULA DE SAN [C] CAYETANO.\nLAS CALLES [C] ENGALANADAS,\nLA [C] CORRALA, QUE [F] EMOCION,\nRECUERDAN [G] TIEMPOS [C] PASADOS\nCON EL [G] CHOTIS VERBENERO Y [C] CHULAPON.\nVERBENAS Y [C] VERBENAS,\nLAS MAS [G] CHIPEN,\n## Verso 1\nCHAVALAS DE ESTE BARRIO\nSON LAS QUE ESTAN [C] FETEN.\nVERBENAS Y [C] VERBENAS,\nLAS MAS [F] [C7] CHIPEN,\nCOHETES, COHETES [C] VERBENEROS\nY A BAILAR [G] A LA [C] QUERMES.\n[C]-[G]-[C] (bis)\nVERBENAS..\n"
  },
  {
    "id": "sapore-di-sale",
    "title": "Sapore di sale",
    "artist": "Gino Paoli",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "balada",
      "clásico",
      "60s"
    ],
    "file": "canciones/sapore-di-sale.md",
    "content": "---\ntitle: \"Sapore di sale\"\nartist: \"Gino Paoli\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"balada\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[C] [Am] /[Dm7] [G7] /[Em] [Am]/ [Dm7] [G7]\nSapore di sale, sapore di mare\nChe hai sulla pelle, che hai sulle labbra\nQuando esci dall’acqua e ti vieni a sdraiare\nVicino a me, vicino a me.\nSapore di sale, sapore di mare\nUn gusto un po’ amaro, di cose perdute\nDi cose lasciate lontano da noi\nDove il mondo è diverso, diverso da qui.\n\n_[F] [Bm7]/5* [Em]-[Am]/_[Dm7] [G7] [C]\nQui il tempo e dei giorni che passano pigri\nE lasciano in bocca il gusto del sale.\n_[F] [Bm7]/5* [Em]-[Am]/_[Dm7] [G7]\nTi butti nell’acqua e mi lasci a guardarti\nE rimango da solo, nella sabbia e nel sole.\n\n[C] [Am] [Dm7] [G7] / [Em] [Am] [Dm7] [C]\nPoi torni vicino e ti lasci cade re\nCosì sulla sabbia e nelle mie braccia;\nE mentre ti bacio, sapore di sale,\nE mentre ti bacio, sapore di sale\nSapore di mare, sapore di te\n\n[C] [Am] /[Dm7] [G7] /[Em] [Am]/ [Dm7] [G7]\n\n_[F] [Bm7]/5* [Em]-[Am]/_[Dm7] [G7] [C]\nQui il tempo e dei giorni che passano pigri\nE lasciano in bocca il gusto del sale.\n_[F] [Bm7]/5* [Em]-[Am]/_[Dm7] [G7]\nTi butti nell’acqua e mi lasci a guardarti\nE rimango da solo, nella sabbia e nel soole.\n\n[C] [Am]/ [Dm7] [G7] / [Em] [Am] [Dm7] [C]\nPoi torni vicino e ti lasci cade re\nCosì sulla sabbia, e nelle mie braccia;\nE mentre ti bacio, sapore di sale\n[Am] [Dm7] [G7]\nSapore di mare  sapore di te\n> (,)\n\n*[Bm7]/5- x2323x\n"
  },
  {
    "id": "sara-perche-ti-amo",
    "title": "Sarà perché ti amo",
    "artist": "Ricchi e Poveri",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "80s"
    ],
    "file": "canciones/sara-perche-ti-amo.md",
    "content": "---\ntitle: \"Sarà perché ti amo\"\nartist: \"Ricchi e Poveri\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"80s\"]\n---\n\n## Verso 1\n[D]_ [Bm]_ SO_ [A]\nChe confusione, sarà perché ti amo\nÈ un'emozione che cresce piano piano\nStringimi forte e stammi più vicino\nSe ci sto bene, sarà perché ti amo\n\n[D] [Bm] [G] [A]\nIo canto al ritmo del dolce tuo respiro\nÈ primavera, sarà perché ti amo\nCade una stella, ma dimmi dove siamo\nChe te ne frega, sarà perché ti amo\n\n[D] [Bm] [G] [A] [D]\nE vola, vola, si sa\nSempre più in alto si va \nE vola, vola con me\nIl mondo è matto perché\nE se l'amore non c'è\nBasta una sola canzone,\nPer far confusione, fuori e dentro di te (bis)\n\n[D] [Bm] [G] [A]\nMa, dopotutto, che cosa c'è di strano?\nÈ una canzone, sarà perché ti amo\nSe cade il mondo, allora ci spostiamo\nSe cade il mondo, sarà perché ti amo\n\n[D] [Bm] [G] [A]\nStringimi forte e stammi più vicino\nÈ così bello che non mi sembra vero\nSe il mondo è matto, che cosa c'è di strano?\nMatto per matto, almeno noi ci amiamo\n\n[D] [Bm] [G] [A] [D]\nE vola, vola, si sa\nSempre più in alto si va \nE vola, vola con me\nIl mondo è matto perché\nE se l'amore non c'è\nBasta una sola canzone,\nPer far confusione, fuori e dentro di te (bis)\n"
  },
  {
    "id": "scarborough-fair",
    "title": "Scarborough Fair / Canticle",
    "artist": "Simon & Garfunkel",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk",
      "classic",
      "60s",
      "balada",
      "inglés"
    ],
    "file": "canciones/scarborough-fair.md",
    "content": "---\ntitle: \"Scarborough Fair / Canticle\"\nartist: \"Simon & Garfunkel\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"folk\", \"classic\", \"60s\", \"balada\", \"inglés\"]\n---\n\n## Intro\n[Am] [G] [Am] [C] [Am] [C] [D] [Am] [C] [Bm] [Am] [G] [Am] [G] [Am]\n\n## Verso 1\n[Am] Are you going to [G] Scarborough [Am] Fair?\n[C] Parsley, [Am] sage, rose[C]mary, and [D] thyme, [Am]\nRemember [C] me to one who [Bm] lives [Am] there, [G]\n[Am] She once was a [G] true love of [Am] mine.\n\n[Am] Tell her to make me a [G] cambric [Am] shirt\n(On the side of a hill in the deep forest green)\n[C] Parsley, [Am] sage, rose[C]mary, and [D] thyme, [Am]\n(Tracing a sparrow on snow-crested ground)\nWithout no [C] seams, nor [Bm] needle[Am]work, [G]\n(Blankets and bedclothes the child of the mountain)\n[Am] Then she'll be a [G] true love of [Am] mine.\n(Sleeps unaware of the clarion call)\n\n[Am] Tell her to find me an [G] acre of [Am] land\n(On the side of a hill, a sprinkling of leaves)\n[C] Parsley, [Am] sage, rose[C]mary, and [D] thyme, [Am]\n(Washes the ground with so many tears)\nBetween the [C] salt water and the [Bm] sea [Am] strand, [G]\n(A soldier cleans and polishes a gun)\n[Am] Then she'll be a [G] true love of [Am] mine.\n\n[Am] Tell her to reap it in a [G] sickle of [Am] leather\n(War bellows, blazing in scarlet battalions)\n[C] Parsley, [Am] sage, rose[C]mary, and [D] thyme, [Am]\n(Generals order their soldiers to kill)\nAnd to [C] gather it all in a [Bm] bunch of [Am] heather, [G]\n(And to fight for a cause they've long ago forgotten)\n[Am] Then she'll be a [G] true love of [Am] mine.\n\n[Am] Are you going to [G] Scarborough [Am] Fair?\n[C] Parsley, [Am] sage, rose[C]mary, and [D] thyme, [Am]\nRemember [C] me to one who [Bm] lives [Am] there, [G]\n[Am] She once was a [G] true love of [Am] mine.\n"
  },
  {
    "id": "se-me-va",
    "title": "Se me va",
    "artist": "Manuel Alejandro",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "balada",
      "rumba",
      "español"
    ],
    "file": "canciones/se-me-va.md",
    "content": "---\ntitle: \"Se me va\"\nartist: \"Manuel Alejandro\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"balada\", \"rumba\", \"español\"]\n---\n\n## Intro\n[D] [B7] [Em] [A7] [D] (2)\n\n## Verso 1\nSe me [D] va, este amor que he ido ama[B7]sando con mis manos, se me [Em] va;\nSe me [A7] va, lo que tanto tiempo yo he querido tanto, se me [D] va.\nNo hay razón que yo pierda en un mo[B7]mento lo que tanto me cos[Em]tó,\nNo hay ra[A7]zón que se vaya de mis manos, y en un soplo tanto [D] amor.\n\n## Coro\nY se me [D] va, como el agua que se escurre entre mis [B7] manos,\nY se me [Em] va, y como el aire que no puedes suje[A7]tarlo,\nComo el tiempo que implacable va pa[D]sando, como el humo, tu cariño se me [B7] va.\nAy, se me [Em] va, y no puedo ya luchar por rete[A7]nerlo,\nEste amor que en realidad se ha ido mu[D]riendo, y que por eso de mis manos se me va. (2)\n"
  },
  {
    "id": "sebastopol",
    "title": "Sebastopol",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/sebastopol.md",
    "content": "---\ntitle: \"Sebastopol\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Am]-[E]  (bis)\nESCUCHA [Am] NIÑA ESTE [Am] [E] PASACALLES\nQUE DEDICADO A TU BELLEZA [E] VA\n## Verso 1\nPOR SER LA CHICA MAS GUAPA DEL BARRIO\nLA MAS BONITA DE LA [Am] [E] [Am] UNIVERSIDAD.\nPERO QUE GUAPAS [Am] QUE [E] GUAPAS QUE [Am] GUAPAS\nPERO QUE GUAPAS LAS NIÑAS DE [E] MADRID\nPERO MAS GUAPAS MAS GUAPAS MAS GUAPAS\nPERO MAS GUAPAS SON LAS QUE HAY [A] AQUI\nSE VA, SE VA, SE VA.SE [E] VA LA TUNA, YA SE VA\nSE VA, SE VA, SE VA,SE VA LA TUNA, YA SE [A] VA\nSE VA, SE VA, SE VA,SE VA LA TUNA, YA SE [D] VA\nSE VA, SE VA, SE [A] VA, PERO [E] MAÑANA [A] [E] [A] VOLVERA.\n"
  },
  {
    "id": "serenata-a-la-mezquita",
    "title": "Serenata a la Mezquita",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/serenata-a-la-mezquita.md",
    "content": "---\ntitle: \"Serenata a la Mezquita\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nComo grabado por buril moro, vision sublime de un poeta emir\nCordoba tiene su lecho de oro cerca del viejo Guadalquivir\ny en el encanto de las plazuelas brindan las fuentes con su rumor\ncoplas de amores que a las vihuelas llevan al canto del rondador.\nSultana (Sultana), mi novia de Andalucia (mi novia)\nte has querido hacer cristiana para ser por siempre mia\nyo no te he de dar enojos te lo juro ante la cruz\nmientras pueda ver tus ojos que son veneros de luz.\nSultana la flor mas lozana del pueblo andaluz\nBajo los arcos de la mezquita, mansion que el arte diera a la fe\nse muestra el sueño del islamita como recuerdo de lo que fue\ny en el embrujo de las callejas, cuando se extiende la oscuridad\ncantan los novios junto a las rejas\ncoplas que dicen de su ansiedad\nSultana (sultana), mi novia de Andalucia (mi novia)\nte has querido hacer cristiana para ser por siempre mia\nyo no te he de dar enojos,te lo juro ante la cruz\nmientras pueda ver tus ojos que son veneros de luz\nSultana la flor mas lozana del pueblo andaluz.\nSILENCIO\n"
  },
  {
    "id": "serenata-de-aldea",
    "title": "Serenata de aldea",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/serenata-de-aldea.md",
    "content": "---\ntitle: \"Serenata de aldea\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nAbre la ventana, rosita temprana\nque la tuna quiere verte sonreir\ny escucha la copla que la estudiantina\npreciosa madrina te viene a decir.\nA tu madre le he de hablar, le he de preguntar, le he de repetir\nPorque no te ha de dejar reir y cantar, entrar y salir...\nLa naranja y la mujer no se han de guardar con tanto rigor...\nPorque siendo buen manjar suelen acabar dando mal sabor...\n## Instrumental\nSi eres prisionera por sentir amores\naunque nadie quiera crecera esa flor\ncomo en la guitarra, de sus vibraciones\nbrotan por doquiera preludios de amor.\n## Instrumental\nLa estudiantina se va\nsin poderte hablar\nsin poderte ver.\nDeja ya de suspirar\nque a repetir su cantar\notra noche ha de volver.\n"
  },
  {
    "id": "silencio-bolero",
    "title": "Silencio",
    "artist": "Rafael Hernández",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "clásico",
      "latino"
    ],
    "file": "canciones/silencio-bolero.md",
    "content": "---\ntitle: \"Silencio\"\nartist: \"Rafael Hernández\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"clásico\", \"latino\"]\n---\n\n## Intro\n[A7] [Dm] [D7] [Gm] [Dm] [A7] [Dm]\n\n## Verso 1\n[Dm] Duermen en mi jar[A7]dín las blancas azu[Dm]cenas, los nardos y las [A7] rosas.\n[D7] Mi alma, tan triste y pesa[Gm]rosa, a las [Dm] flores quiere ocul[A7]tar su amargo do[Dm]lor.\n\n[C] Yo no quiero que las flores [Bb] sepan [F] los tormentos [A7] que me da la [Gm] vida. [Dm]\n[C] Si supieran lo que estoy su[Bb]friendo, [F] de [Dm] pena mori[Gm]rían tam[A7]bién.\n\n## Coro\n[D] Silencio, que están dur[Em]miendo los [A7] nardos y las azu[D]cenas,\n[F#7] No quiero que [G] sepan mis [D] penas, [B7] porque [Em] si me ven llo[A7]rando mori[D]rán. (2)\n\n## Coro Final\n[F] Silencio, que están dur[Gm]miendo los [C7] nardos y las azu[F]cenas,\n[A7] No quiero que [Bb] sepan mis [F] penas, [D7] porque [Gm] si me ven llo[C7]rando mori[F]rán.\n"
  },
  {
    "id": "silencio",
    "title": "Silencio",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/silencio.md",
    "content": "---\ntitle: \"Silencio\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Instrumental\n[B7]-[Em]-[B7]-[Em]-[E]-[E7]-[Am]-[Em]-[B7]-[Em]\n[Em] DUERMEN [B7] EN MI [Em] JARDIN\nLAS BLANCAS AZUCENAS , LOS [B7] NARDOS Y LAS [Em] ROSAS\nMI [E] ALMA TAN [E7] TRISTE Y [Am] PESAROSA\nYA LAS [Em] FLORES QUIEREN OCULTAR [B7] SU AMARGO [Em] DOLOR\nYO NO [D7] QUIERO QUE LAS FLORES [G] SEPAN\nLOS [B7] TORMENTOS QUE ME DA LA [Em] VIDA\nSI [D7] SUPIERAN LO QUE ESTOY [G] SUFRIENDO\nDE [Em] PENA [Am] MORIRÍAN [B7] TAMBIEN\nSILENCIO QUE ESTAN [A] DURMIENDO\nLOS NARDOS Y LAS AZUCENAS\nNO [G#] QUIERO QUE SEPAN MIS [A] PENAS\n[E] PORQUE [C#7] SI ME VEN [F#m] LLORANDO [E] [B7] MORIRAN\n## Instrumental\n[E]-[F#m]-[B7]-[F#m]-[B7]-[E]\nNO [G#] QUIERO QUE SEPAN MIS [A] PENAS\n[E] PORQUE [C#7] SI ME VEN [F#m] LLORANDO [E] [B7] MORIRAN\n[Am] .. [Em] MORIRAN...\n"
  },
  {
    "id": "sin-documentos",
    "title": "Sin Documentos",
    "artist": "Los Rodríguez",
    "key": "Am",
    "capo": 0,
    "tempo": 130,
    "tags": [
      "rock",
      "rumba",
      "español",
      "90s"
    ],
    "file": "canciones/sin-documentos.md",
    "content": "---\ntitle: \"Sin Documentos\"\nartist: \"Los Rodríguez\"\nkey: \"Am\"\ncapo: 0\ntempo: 130\ntags: [\"rock\", \"rumba\", \"español\", \"90s\"]\n---\n\n// Tono original en Gm (cejilla en traste 3 para Gm, o tocar en Am para principiantes)\n## Intro\n[Am] [E7] [F] [E7]\n[Am] [E7] [F] [E7]\n\n## Verso 1\n[Am] Déjame atravesar el viento [E7] sin documentos,\n[F] Que lo haré por el tiempo que tu[E7]vimos...\n[Am] Porque no queda salida, porque pa[E7]reces dormida,\n[F] Porque buscando tu sonrisa estaría [E7] toda mi vida.\n\n## Pre-Coro\n[F] Quiero ser el único que te muerda en la [E7] boca,\n[F] Quiero saber que la vida contigo no va a termi[E7]nar.\n\n## Verso 2\n[Am] Déjame que te cierre esta noche los [E7] ojos,\n[F] Y mañana vendré con un cigarro a la [E7] cama,\n[Am] Porque no tengo más inten[E7]ciones\n[F] Que seguir bebiendo de esta copa que no está tan [E7] rota.\n\n## Pre-Coro\n[F] Quiero ser el único que te muerda en la [E7] boca,\n[F] Quiero saber que la vida contigo no va a termi[E7]nar.\n\n## Coro\n[Am] ¡Porque sí, porque sí, porque sí!\nPorque en esta [E7] vida\nNo quiero pasar más de un [F] día entero sin [E7] ti, oh no.\n[Am] ¡Porque sí, porque sí, porque sí!\nPorque mientras te espero [E7] por ti me muero\nY no [F] quiero seguir a[E7]sí.\n\n## Verso 3\n[Am] Déjame atravesar el viento [E7] sin documentos,\n[F] Que lo haré por el tiempo que tu[E7]vimos...\n[Am] Porque no queda salida, porque pa[E7]reces dormida,\n[F] Porque buscando tu sonrisa estaría [E7] toda mi vida.\n\n## Coro Final\n[Am] ¡Porque sí, porque sí, porque sí!\nPorque en esta [E7] vida\nNo quiero pasar más de un [F] día entero sin [E7] ti.\n[Am] ¡Porque sí, porque sí, porque sí!\nPorque mientras te espero [E7] por ti me muero\nY no [F] quiero seguir a[E7]sí. [Am]\n"
  },
  {
    "id": "sofia",
    "title": "Sofía",
    "artist": "Álvaro Soler",
    "key": "Am",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "pop latino",
      "alegre",
      "verano"
    ],
    "file": "canciones/sofia.md",
    "content": "---\ntitle: \"Sofía\"\nartist: \"Álvaro Soler\"\nkey: \"Am\"\ncapo: 2\ntempo: 100\ntags: [\"pop latino\", \"alegre\", \"verano\"]\n---\n## Intro\n[Am] [C] [G] [F]\n\n> silbido\n[Am] Sueño cuando [C] era pequeño,\n[G] Sin preocupación [F] en el corazón.\n[Am] Sigo viendo a[C]quel momento,\n[G] Se desvaneció, [F] desapareció.\n[F] Ya no te creo, [Am] ya no te deseo, [G] eh oh\n[F] Solo te dejo, [Am] solo te deseo, [G] eh oh [E]\n\n[F] Mira, So[C]fia,\n[G] Sin tu mirada, [Dm] sigo, sin tu mirada, [F] sigo.\n[F] Dime So[C]fia, ¿cómo te mira?\n[G] Dime cómo te [Dm] mira, dime.\n[F] Sé que no, [C] sé que no, sé que solo,\n[G] Sé que ya no [Dm] soy, oy oy oy.\n[F] Mira, So[C]fia,\n[G] Sin tu mirada, [Dm] sigo, sin tu mirada, So[Am]fia.\n\n[Am] Dices que éra[C]mos felices,\n[G] Todo ya pasó, [F] todo ya pasó.\n[Am] Sé que te cor[C]té las alas,\n[G] Él te hizo volar, [F] él te hizo soñar.\n[F] Ya no te creo, [Am] ya no te deseo, [G] eh oh\n[F] Solo te dejo, [Am] solo te deseo, [G] eh oh [E]\n\n[F] Mira, So[C]fia,\n[G] Sin tu mirada, [Dm] sigo, sin tu mirada, [F] sigo.\n[F] Dime So[C]fia, ¿cómo te mira?\n[G] Dime cómo te [Dm] mira, dime.\n[F] Sé que no, [C] sé que no, sé que solo,\n[G] Sé que ya no [Dm] soy, oy oy oy.\n[F] Mira, So[C]fia,\n[G] Sin tu mirada, [Dm] sigo, sin tu mirada, So[Am]fia.\n\n[Am] Y, ¿por qué no me [C] dices la ver[G]dad? [F]\n[Am] Sigo sin tu mi[C]rada, So[G]fia. [F]\n[Am] Y, ¿por qué no me [C] dices la ver[G]dad? [F] [Am]\n\n[F] Mira, So[C]fia\n\n> (1º a capela)\nSin tu mirada, sigo, sin tu mirada, sigo\n[G] Dime Sofia, [Dm] cómo te mira\nDime cómo te mira, dime\n[F] Sé que no, [C] sé que no, sé que solo,\n[G] Sé que ya no [Dm] soy oy oy oy.\n[F] Mira, So[C]fia,\n[G] Sin tu mirada, [Dm] sigo, sin tu mirada, So[Am]fia.\n"
  },
  {
    "id": "solamente-una-vez",
    "title": "Solamente una vez",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/solamente-una-vez.md",
    "content": "---\ntitle: \"Solamente una vez\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n[C] Solamente una vez, [Cmaj7] amé en la [C7] vida;\n[F] solamente una [Fm] vez y nada [C] más.\n[Dm] Una vez nada [G7] más en mi [C] pecho\nbrilló la espe[Am]ranza,\nla esperanza que a[D7]lumbra el camino\nde mi sole[G7]dad.\n\n## Verso 2\n[C] Una vez nada más se entrega el [Cmaj7] alma [C7]\ncon la [F] dulce y total [Fm] renuncia[C]ción.\nY [Dm] cuando ese mi[G7]lagro re[C]aliza\nel prodigio de a[Am]marse,\nhay cam[Dm]panas de [G7] fiesta\nque cantan en el cora[C]zón.\n"
  },
  {
    "id": "soldadito-marinero",
    "title": "Soldadito Marinero",
    "artist": "Fito & Fitipaldis",
    "key": "D",
    "capo": 0,
    "tempo": 104,
    "tags": [
      "rock",
      "pop",
      "español",
      "2000s"
    ],
    "file": "canciones/soldadito-marinero.md",
    "content": "---\ntitle: \"Soldadito Marinero\"\nartist: \"Fito & Fitipaldis\"\nkey: \"D\"\ncapo: 0\ntempo: 104\ntags: [\"rock\", \"pop\", \"español\", \"2000s\"]\n---\n\n## Intro\n[G] [D] [D] [A]\n[G] [D] [D] [A] [D]\n\n## Verso 1\n[A] Él camina despacito [G] que las prisas no son [D] buenas,\nEn su brazo dobladita [D] con cuidado la cha[A]queta.\nLuego pasa por las [G] calles donde los chavales [D] juegan,\nÉl también quiso ser [D] niño pero [A] le pilló la [D] guerra.\n\n## Coro\n[G] Soldadito marinero cono[D]ciste a una sirena\nDe [Bm] esas que dicen \"te quiero\" si ven la car[A]tera llena.\n[G] Escogiste a la más guapa y a la [D] menos buena,\nSin sa[D]ber cómo ha venido te ha co[A]gido la tor[D]menta.\n\n## Verso 2\n[A] Él quería cruzar los [G] mares y olvidar a su si[D]rena,\nLa verdad no fue difícil [D] cuando conoció a Ma[A]riela.\nQue tenía los ojos [G] verdes y un negocio entre las [D] piernas,\n¡Hay que ver qué punte[D]ría, no te [A] arrimas a una [D] buena!\n\n## Coro\n[G] Soldadito marinero cono[D]ciste a una sirena\nDe [Bm] esas que dicen \"te quiero\" si ven la car[A]tera llena.\n[G] Escogiste a la más guapa y a la [D] menos buena,\nSin sa[D]ber cómo ha venido te ha co[A]gido la tor[D]menta.\n\n## Puente\n[G] [D] [A] [Bm]\n[G] [D] [D] [A] [D]\n\n## Outro\n[G] Después de un invierno [D] malo,\n[A] Una mala prima[Bm]vera,\nDime por qué estás bus[G]cando\nUna lágrima en la [D] arena.\n[G] Después de un invierno [D] malo,\n[A] Una mala prima[Bm]vera,\nDime por qué estás bus[G]cando\nUna lágrima en la [D] arena...\n"
  },
  {
    "id": "solo-le-pido-a-dios",
    "title": "Solo le pido a Dios",
    "artist": "León Gieco",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk",
      "canción protesta",
      "clásico"
    ],
    "file": "canciones/solo-le-pido-a-dios.md",
    "content": "---\ntitle: \"Solo le pido a Dios\"\nartist: \"León Gieco\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"folk\", \"canción protesta\", \"clásico\"]\n---\n## Intro\n[C] [G] [Am] [F] [Em] [Dm] [Am] [Em] [G] [F] [Em] [Am]\n\n[C] Solo le pido a [G] Dios que el do[Am]lor no me sea indiferente,\nQue la re[F]seca muerte no me en[Em]cuentre, va[Dm]cío y solo sin haber hecho lo suficiente.\n[Am] Solo le pido a [Em] Dios que lo in[G]justo no me sea indiferente,\nQue no me abo[F]feteen la otra me[Em]jilla después de que una [Am] garra me arañó esta suerte.\n\n[C] Solo le pido a [G] Dios que la [Am] guerra no me sea indiferente,\n/: Es un [F] monstruo grande y [Em] pisa fuerte [Dm] toda la pobre ino[Am]cencia de la gente :/\n\n[C] [G] [Am] [F] [Em] [Dm] [Am] [Em] [G] [F] [Em] [Am]\n\n[C] Solo le pido a [G] Dios que el en[Am]gaño no me sea indiferente,\nSi un trai[F]dor puede más que unos [Em] cuantos que esos [Dm] cuantos no lo olviden fácilmente.\n[Am] Solo le pido a [Em] Dios, que el fu[G]turo no me sea indiferente,\nDesahu[F]ciado está el que tiene que mar[Em]char a vivir una cul[Am]tura diferente.\n\n[C] Solo le pido a [G] Dios que la [Am] guerra no me sea indiferente,\n/: Es un [F] monstruo grande y [Em] pisa fuerte [Dm] toda la pobre ino[Am]cencia de la gente :/\n"
  },
  {
    "id": "solo-pienso-en-ti",
    "title": "Solo pienso en ti",
    "artist": "Víctor Manuel",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "balada",
      "clásico"
    ],
    "file": "canciones/solo-pienso-en-ti.md",
    "content": "---\ntitle: \"Solo pienso en ti\"\nartist: \"Víctor Manuel\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"balada\", \"clásico\"]\n---\n## Intro\n[D] [A] [Gmaj7] [A] [Bm] [G] [A] [D] [A] [G] [E7] [A]\n\n[D] Ella fue a nacer [A] en una fría [Gmaj7] sala de hospi[A]tal,\n[Bm] Cuando vio la luz [G] su frente se que[A]bró como cris[D]tal,\n[A] Porque entre los [G] dedos a su [E7] padre como un [A] pez se le escurrió...\n[Em7] Hace un mes [A] cumplió los [D] veintiséis, [Gmaj7] [Bm]\nSolo pienso en [A] ti.\n\n[D] Hey, [A] solo pienso en [D] ti.\n\n[Em] Juntos de la [A] mano se les [D] ve por el jardín, [Gmaj7] [A] [G]\n[Bm] No puede haber [Em] nadie en este [A] mundo tan fe[D]liz.\n[Gmaj7] Hey, [A] solo pienso en [D] ti.\n\n[D] Él nació de pie, [A] le fueron a pa[Gmaj7]rir entre algo[A]dón,\n[Bm] Su padre pensó [G] que aquello era un cas[A]tigo del se[D]ñor,\n[D] Le buscó un lu[A]gar para olvi[G]darlo y siendo [E7] niño lo inter[A]nó.\n[Em7] Pronto cumpli[A]rá los treinta y [D] seis, [Gmaj7] [Bm]\nSolo pienso en [A] ti.\n\n[D] Ella le re[A]gala una [Gmaj7] flor [A]\n[Bm] Y él le di[G]buja en un pa[A]pel [D]\n[Em7] Algo pare[A]cido a un cora[D]zón, [Gmaj7] [Bm]\nSolo pienso en [A] ti.\n\n[F] [C] [A#] [Dm] [F] [D] [Gm] [A#] [C] [G]\n[F] España camisa [C] blanca de mi espe[A#]ranza,\n[Dm] Reseca historia [F] que nos abrasa,\n[D] Con acercarse [Gm] sólo a mi[A#]rarla. [C] [G]\nPaloma buscando cielos más estrellados,\nDonde entendernos sin destrozarnos,\nDonde sentarnos y conversar.\n"
  },
  {
    "id": "solo-si-es-contigo",
    "title": "Solo si es contigo",
    "artist": "Bombai & Bebe",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "ukelele",
      "español"
    ],
    "file": "canciones/solo-si-es-contigo.md",
    "content": "---\ntitle: \"Solo si es contigo\"\nartist: \"Bombai & Bebe\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"ukelele\", \"español\"]\n---\n## Intro\n[G] [D] [Em] [Bm7] [G] [D] [C] [D] (2)\n\n[G] Tú me haces di[D]ferente simplemente\n[Em] Con el solo [Bm7] hecho de existir.\n[G] Cambiaría lo que [D] fuera, si hace falta\n[C] Solamente por [D] verte feliz.\n\n[G] Tanto tiempo espe[D]rando una promesa,\n[Em] Una caricia, [Bm7] una señal.\n[G] Formas parte de este [D] sueño y yo con[Em]tigo\n[C] Llegaría [D] hasta el final.\n\n[C] Te juro que, nada puede ir me[D]jor, solo si es con[C]tigo\nPorque esta vida me lo ense[D]ñó, ya ves te nece[D7]sito.\n\nCon[G]tigo, reco[D]rrería el mundo en[Em]tero con[C]tigo, [D]\nMe pasa[G]ría todo el [D] tiempo mirando el firma[Em]mento\nY con tus [C] dedos ta[D]pando el sol.\nSolo si es con[G]tigo, me perde[D]ría en una [Em] isla con[C]tigo, [D]\nCami[G]naría de tu [D] mano y ahora que te tengo al [Em] lado\n[C] Tener bien lle[D]nito el corazón.\n\n[G] Debería estar prohi[D]bida tu mirada\n[Em] Y tu forma [Bm7] de caminar\n[G] Has logrado que mi [D] cuerpo y mi mente\n[C] Ahora vayan [D] al mismo compás.\n[G] Ya no existe en este [D] mundo la manera\n[Em] Para sepa[Bm7]rarme de ti,\n[G] Todo es bueno y es per[D]fecto,\n[C] Claro, si te [D] quedas junto a mí.\n\n[C] Te juro que, nada puede ir me[D]jor, solo si es con[C]tigo\nPorque esta vida me lo ense[D]ñó, ya ves te nece[D7]sito.\nPorque nada valgo, porque nada tengo, si no tengo lo mejor:\n\nCon[G]tigo, reco[D]rrería el mundo en[Em]tero con[C]tigo, [D]\nMe pasa[G]ría todo el [D] tiempo mirando el firma[Em]mento\nY con tus [C] dedos ta[D]pando el sol.\nSolo si es con[G]tigo, me perde[D]ría en una [Em] isla con[C]tigo, [D]\nCami[G]naría de tu [D] mano y ahora que te tengo al [Em] lado,\nSolo si es con[C]tigo, [D] me siento mucho me[G]jor.\n\n[Em] Y ahora estoy de[D]biéndote la [G] vida,\nPasando desa[Am7]percibida\nMi ma[C]nera de sufrir, porque con[Am7]tigo soy fe[D]liz.\n\nCon[G]tigo, reco[D]rrería el mundo en[Em]tero con[C]tigo, [D]\nMe pasa[G]ría todo el [D] tiempo mirando el firma[Em]mento\nY con tus [C] dedos ta[D]pando el sol.\nSolo si es con[G]tigo, me perde[D]ría en una [Em] isla con[C]tigo, [D]\nCami[G]naría de tu [D] mano y ahora que te tengo al [Em] lado...\n[C] Porque nada valgo… [D]\nPor eso yo quiero...\nPorque nada valgo…\nVen amor, me siento débil… [G]\n"
  },
  {
    "id": "solo",
    "title": "Solo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/solo.md",
    "content": "---\ntitle: \"Solo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nSé muy bien que te vas\ny sufro tanto.\nSolo me dejarás\npor otro amor\nPero qué voy a hacer\nsi así lo quieres.\nSacrifico mi amor, te dejaré partir\ncon tu nueva ilusión.\nSolo me dejarás\nsolo, muy solo\nSé que no volverás\nnunca jamás\nSolo, siempre solo\nsin tu dulce calor\nsólo queda mi amor\n"
  },
  {
    "id": "sombras",
    "title": "Sombras",
    "artist": "Rosario Sansores",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pasillo",
      "bolero",
      "clásico"
    ],
    "file": "canciones/sombras.md",
    "content": "---\ntitle: \"Sombras\"\nartist: \"Rosario Sansores\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"pasillo\", \"bolero\", \"clásico\"]\n---\n\n## Intro\n[Dm] [A7] [Dm]\n\n[Dm] Cuando tú te hayas ido, me envolverán las [A7] sombras.\nCuando tú te hayas ido, con mi dolor a [Dm] solas,\n[D7] Evocaré este [Gm] idilio, con sus azules [Dm] horas.\nCuando tú te hayas [A7] ido, me envolverán las [Dm] sombras.\n\n[A7] Y en la penumbra vaga, de la pequeña al[Dm]coba\nDonde una tibia tarde, te acariciaba [C7] toda,\nTe buscarán mis [F] brazos, te besará mi [A7] boca\n[Dm] Y aspiraré en el aire, aquel olor a [A7] rosa.\n[D7] Cuando tú te hayas [Gm] ido, [C7] me envolverán las [F] sombras,\n[A7] Cuando tú te hayas ido, me envolverán las [Dm] sombras.\n\n[Dm] Cuando llegue el olvido, marchitarán las [A7] rosas.\nCuando llegue el olvido, mi verso se hará [Dm] prosa,\n[D7] No cantaré a tus [Gm] ojos, ni cantaré a tu [Dm] boca.\nCuando tú te hayas [A7] ido, te habrás ido en las [Dm] sombras.\n\n[A7] Y en la penumbra vaga, de la pequeña al[Dm]coba\n[C7] Donde una tibia [F] tarde, te acariciaba toda,\nTe buscarán mis brazos, te besará mi [A7] boca\n[Dm] Y aspiraré en el aire, aquel olor a rosa.\n[Gm] Cuando tú te hayas [C7] ido, [F] te perderé [A7] en las [Dm] sombras.\n"
  },
  {
    "id": "someone-like-you",
    "title": "Someone Like You",
    "artist": "Adele",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "2010s",
      "inglés"
    ],
    "file": "canciones/someone-like-you.md",
    "content": "---\ntitle: \"Someone Like You\"\nartist: \"Adele\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"2010s\", \"inglés\"]\n---\n\n## Intro\n[G] [D] [Em] [C]\n\n## Verso 1\nI heard that you're [G] settled down\nThat you [D] found a girl and you're [Em] married now [C]\nI heard that your [G] dreams came true\nGuess she [D] gave you things I didn't [Em] give to you [C]\nOld [G] friend, why are you [D] so shy?\nAin't like [Em] you to hold back or hide [C] from the light\n\n## Pre-coro\nI [D] hate to turn up out of the [Em] blue, uninvited\nBut I [C] couldn't stay away, I couldn't fight it\nI had [D] hoped you'd see my face and [Em] that you'd be reminded\nThat for [C] me, it isn't over\n\n## Coro\nNever [G] mind, I'll [D] find someone like [Em] you [C]\nI wish [G] nothing but the [D] best for [Em] you, [C] too\n\"Don't for[G]get me, I [D] beg, I re[Em]member you [C] said:\nSometimes it [G] lasts in love, but [D] sometimes it hurts in[Em]stead\" [C]\nSometimes it [G] lasts in love, but [D] sometimes it hurts in[Em]stead [C]\n\n## Verso 2\nYou know how the [G] time flies\nOnly [D] yesterday was the time [Em] of our lives [C]\nWe were born and raised [G] in a summer haze\nBound [D] by the surprise of our [Em] glory days [C]\n\n## Pre-coro\nI [D] hate to turn up out of the [Em] blue, uninvited\nBut I [C] couldn't stay away, I couldn't fight it\nI had [D] hoped you'd see my face and [Em] that you'd be reminded\nThat for [C] me, it isn't over\n\n## Coro\nNever [G] mind, I'll [D] find someone like [Em] you [C]\nI wish [G] nothing but the [D] best for [Em] you, [C] too\n\"Don't for[G]get me, I [D] beg, I re[Em]member you [C] said:\nSometimes it [G] lasts in love, but [D] sometimes it hurts in[Em]stead\" [C]\n\n## Puente\n[D] Nothing compares, no worries or cares\n[Em] Regrets and mistakes, they're memories made\n[C] Who would have known how [Am] bittersweet [Bm] this would [C] taste? [D]\n\n## Coro\nNever [G] mind, I'll [D] find someone like [Em] you [C]\nI wish [G] nothing but the [D] best for [Em] you, [C] too\n\"Don't for[G]get me, I [D] beg, I re[Em]member you [C] said:\nSometimes it [G] lasts in love, but [D] sometimes it hurts in[Em]stead\" [C]\n"
  },
  {
    "id": "son-borinqueno",
    "title": "Son borinqueño",
    "artist": "Tuna de Cayey",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "puerto rico",
      "tuna",
      "popular"
    ],
    "file": "canciones/son-borinqueno.md",
    "content": "---\ntitle: \"Son borinqueño\"\nartist: \"Tuna de Cayey\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"puerto rico\", \"tuna\", \"popular\"]\n---\n\n## Intro\n[G] [D] [Em] [Bm] [C] [G] [D7] [G] (2)\n\n[G] Canta mi pueblo, [D] canta mi gente, [Em] canta en enero, [Bm] canta en diciembre.\n[C] Canta mi pueblo, [G] canta mi gente, [D7] canta en enero, [G] canta en diciembre.\n\n[G] [F#] [F] [E]\n[Am] Suenan, tamboriles y bongós, [D7] suenan las maracas y el tam[G]bor.\n[E7] Yaaa, va a empe[Am]zar la fiesta, [D7] suena un loco la trom[G]peta\n[E7] Y María la pande[Am]reta. Nos ponemo’ a bai[D7]lar cuando Nano toca [G] conga.\n\n[G] [D] [Em] [Bm] [C] [G] [D7] [G] (2)\n\n[G] [F#] [F] [E7]\n[Am] Oye, que la fiesta ya empezó, [D7] unos invitados y otros [G] no.\n[E7] Oye ya la algara[Am]bía, [D7] y la gente no se [G] cansa.\n[E7] Un tipo pidió una danza, [Am] una señora, un danzón,\n[D7] Y una nena pidió bomba y un mamito un guaguan[G]có.\n\n[G] Canta mi pueblo, [D] canta mi gente, [Em] canta en enero, [Bm] canta en diciembre… [C] [G] [D7] [G]\n\n[C] Si no hubiera nacido en la [F] tierra en que na[G]cí,\n[C] Estaría arrepentido de no [F] haber nacido a[G]quí. (bis) ¡Por eso!\n[E7] [Am] [D7] [G]\nSon… borinqueño.\n\n[G] [D] [Em] [Bm] [C] [G] [D7] [G] (2)\n"
  },
  {
    "id": "son-de-la-loma",
    "title": "Son de la loma",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "F#m",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/son-de-la-loma.md",
    "content": "---\ntitle: \"Son de la loma\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"F#m\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nMAMA YO QUIERO [E] SABER (AY MAMA)\nDE DONDE [C#7] SON LOS CANTANTES [F#m] (SON SON [B7] SON)\nQUE LOS [F#m] ENCUENTRO GALANTES [B7] (GALANTES)\nY LOS [F#m] QUIERO CONOCER [B7] (CONOCER)\nCON SUS [F#m] TROVAS FASCINANTES [B7] QUE ME LAS QUIERO [E] APRENDER\n## Verso 1\nMAMA YO...\nDE DONDE SERAN (AY [C#7] MAMA)\nSERAN [F#m] DE LA HABANA [C#] (SI SEÑOR)\nSERAN DE [F#m] SANTIAGO (COMO [C#] NO)\nTIERRA [F#m] SOBERANA\nSON DE LA LOMA, CANTAN [B7] EN LLANO\nSI SEÑOR, COMO NO; A QUE SON DE LA LOMA\nSI SEÑOR, A QUE CANTAN EN LLANO, COMO NO\nA QUE SON DE LA LOMA PERO ELLOS CANTAN EN LLANO\nDE DONDE SERAN, DE DONDE SERAN\nDE DONDE SERAN, DE DONDE SERAN\nPERO MAMA QUE SON DE LA LOMA\nPERO MAMA QUE CANTAN EN LLANO\n"
  },
  {
    "id": "soy-borinqueno",
    "title": "Soy borinqueño",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/soy-borinqueno.md",
    "content": "---\ntitle: \"Soy borinqueño\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nCanta mi pueblo, canta mi gente,\ncanta en Enero, canta en Diciembre,\ncanta mi pueblo, canta mi gente\nsoy borinqueño.\n(bis)\nOye, que la fiesta ya empezó.\nUnos invitados y otros no.\ny la gente no se cansa,\nun tipo pidió; una danza,\nuna señora un danzón,\ny mi amigo un guaguancó;\n¡ Por éso !\nCanta mi pueblo....\nSi yo no hubiera nacido\nen la tierra en que nací,\nestaría arrepentido de no haber nacido aquí.\nSi yo no hubiera nacido\nen la tierra en que nací,\nestaría arrepentido de no haber nacido aquí.\n¡ Por éso !\nCanta mi pueblo...\n(bis)\nsoy borinqueño, soy borinqueño,\nsoooooooy bo-rin-que-ñoooooo.\n"
  },
  {
    "id": "soy-rebelde",
    "title": "Soy rebelde",
    "artist": "Jeanette",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "balada",
      "pop",
      "70s",
      "clásico"
    ],
    "file": "canciones/soy-rebelde.md",
    "content": "---\ntitle: \"Soy rebelde\"\nartist: \"Jeanette\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"balada\", \"pop\", \"70s\", \"clásico\"]\n---\n\n## Intro\n[Am] [G] [F] [E] (2)\n\n## Verso 1\n[Am] Yo soy re[Dm]belde porque el [G7] mundo me ha hecho a[C]sí,\nPorque [Am] nadie me ha tra[Dm]tado con a[E]mor,\nPorque nadie me ha querido nunca oír.\n[Am] Yo soy re[Dm]belde porque [G7] siempre y sin ra[C]zón\nMe ne[Am]garon todo a[Dm]quello que pe[E]dí,\nY me dieron solamente incomprensión.\n\n## Coro\n[Am] Y quisiera [F] ser como el [G7] niño a[C]quel,\n[Am] Como el hombre [F] aquel que es fe[G7]liz. [C]\n[Am] Y quisiera [F] dar lo que [G7] hay en [C] mí,\n[Dm] Todo a cambio [Am] de una amis[E]tad. [Am]\nY soñar, [G] y vivir, [F] y olvidar el ren[E]cor,\nY cantar, [G] y reír, [F] y sentir solo a[E]mor.\n\n## Verso 2\n[Am] Yo soy re[Dm]belde porque el [G7] mundo me ha hecho a[C]sí,\nPorque [Am] nadie me ha tra[Dm]tado con a[E]mor,\nPorque nadie me ha querido nunca oír.\n[Am] Yo soy re[Dm]belde porque [G7] siempre y sin ra[C]zón\nMe ne[Am]garon todo a[Dm]quello que pe[E]dí,\nY me dieron solamente incomprensión.\n\n## Coro Final\n[Am] Y quisiera [F] ser como el [G7] niño a[C]quel,\n[Am] Como el hombre [F] aquel que es fe[G7]liz. [C]\n[Am] Y quisiera [F] dar lo que [G7] hay en [C] mí,\n[Dm] Todo a cambio [Am] de una amis[E]tad. [Am]\nY soñar, [G] y vivir, [F] y olvidar el ren[E]cor,\nY cantar, [G] y reír, [F] y sentir solo a[E]mor.\n[Am] Larala[G]rala, [F] larala[E]rala,\n[Am] Larala[G]rala, [F] larala[E]rala.\n"
  },
  {
    "id": "stand-by-me",
    "title": "Stand By Me",
    "artist": "Ben E. King",
    "key": "A",
    "capo": 2,
    "tempo": 118,
    "tags": [
      "classic",
      "soul",
      "english"
    ],
    "file": "canciones/stand-by-me.md",
    "content": "---\ntitle: \"Stand By Me\"\nartist: \"Ben E. King\"\nkey: \"A\"\ncapo: 2\ntempo: 118\ntags: [\"classic\", \"soul\", \"english\"]\n---\n\n## Intro\n[G] [Em] [C] [D] [G]\n\n## Verse 1\nWhen the [G] night has come\n[Em] And the land is dark\nAnd the [C] moon is the [D] only light we'll [G] see\nNo, I [G] won't be afraid\nOh, I [Em] won't be afraid\nJust as [C] long as you [D] stand, stand by [G] me\n\n## Chorus\nSo darling, darling, [G] stand by me\nOh, [Em] stand by me\nOh, [C] stand, [D] stand by me\n[G] Stand by me\n\n## Verse 2\nIf the [G] sky that we look upon\n[Em] Should tumble and fall\nOr the [C] mountain should [D] crumble to the [G] sea\nI won't [G] cry, I won't cry\nNo, I [Em] won't shed a tear\nJust as [C] long as you [D] stand, stand by [G] me\n\n## Chorus\nAnd darling, darling, [G] stand by me\nOh, [Em] stand by me\nOh, [C] stand now, [D] stand by me\n[G] Stand by me\n"
  },
  {
    "id": "strawberry-fields-forever",
    "title": "Strawberry Fields Forever",
    "artist": "The Beatles",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "psychedelic",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/strawberry-fields-forever.md",
    "content": "---\ntitle: \"Strawberry Fields Forever\"\nartist: \"The Beatles\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"psychedelic\", \"60s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[G] [Dm7] [E7] [C] [E] [Cmaj7] [G]\n\n## Verso 1\n[G] Let me take you down 'cause I'm going [Dm7] to\nStrawberry [E7] fields, [C] nothing is [E] real\nAnd nothing to get hang a[Cmaj7]bout:\nStrawberry fields for[G]ever.\n\n[D] Living is easy with [Dmaj7] eyes closed, [D7]\n[Em] Misunder[C]standing all you [D] see.\n[G] It’s getting hard to be [Em] someone but it all works out,\n[C] It doesn’t [D] matter much to [C] me. [G]\n\n[G] Let me take you down 'cause I'm going [Dm7] to\nStrawberry [E7] fields, [C] nothing is [E] real\nAnd nothing to get hang a[Cmaj7]bout:\nStrawberry fields for[G]ever.\n\n[D] No one I think is [Dmaj7] in my tree, [D7]\n[Em] I mean it [C] must be high or [D] low,\n[G] That is you know you can’t [Em] tune in but it’s all right,\n[C] That is, I [D] think it’s not too [C] bad. [G]\n\n[G] Let me take you down 'cause I'm going [Dm7] to\nStrawberry [E7] fields, [C] nothing is [E] real\nAnd nothing to get hang a[Cmaj7]bout:\nStrawberry fields for[G]ever.\n\n[D] Always know, [Dmaj7] sometimes think it’s me, [D7]\n[Em] But you know [C] and I know it’s a [D] dream,\n[G] I think I know of [Em] thee, ah yes but it’s all wrong,\n[C] That is I [D] think I disa[C]gree. [G]\n"
  },
  {
    "id": "sufre-mamon",
    "title": "Devuélveme a mi chica (Sufre Mamón)",
    "artist": "Hombres G",
    "key": "Dm",
    "capo": 0,
    "tempo": 138,
    "tags": [
      "pop",
      "rock",
      "español",
      "80s"
    ],
    "file": "canciones/sufre-mamon.md",
    "content": "---\ntitle: \"Devuélveme a mi chica (Sufre Mamón)\"\nartist: \"Hombres G\"\nkey: \"Dm\"\ncapo: 0\ntempo: 138\ntags: [\"pop\", \"rock\", \"español\", \"80s\"]\n---\n\n## Intro\n[Dm] [Am] [Dm] [Am]\n\n## Verso 1\n[Dm] Estoy llorando en mi habita[Am]ción,\n[Dm] Todo se nubla a mi alrede[Am]dor.\n[Gm] Ella se fue con un niño [Dm] pijo,\nEn un Ford [Gm] Fiesta blanco y un jersey ama[Am]rillo.\n\n[Dm] Por el parque les veo pa[Am]sar,\n[Dm] Cuando se besan lo paso fa[Am]tal.\n[Gm] Voy a vengarme de ese ma[Dm]rica,\nVoy a lle[Gm]narle el cuello de polvos pica-[Am]pica.\n\n## Coro\n[Bb] Sufre, ma[F]món,\n[Bb] Devuélveme a mi [F] chica,\n[Bb] O te retorce[F]rás\n[G] Entre polvos pica-[C]pica.\n[Bb] Sufre, ma[F]món,\n[Bb] Devuélveme a mi [F] chica,\n[Bb] O te retorce[F]rás\n[G] Entre polvos pica-[C]pica.\n\n## Solo\n[Dm] [Am] [Dm] [Am]\n[Gm] [Dm] [Gm] [Am]\n\n## Verso 2\n[Dm] Le he quemado su jer[Am]sey,\n[Dm] Se ha comprado cinco o [Am] seis.\n[Gm] Voy a destrozarle el [Dm] coche,\nLo tengo prepa[Gm]rado, voy esta [Am] noche.\n\n[Dm] No te reirás nunca más de [Am] mí,\n[Dm] Lo siento, nene, vas a mo[Am]rir.\n[Gm] Tú me quitaste lo que más que[Dm]ría,\nY volverá con[Gm]migo, volverá algún [Am] día.\n\n## Coro Final\n[Bb] Sufre, ma[F]món,\n[Bb] Devuélveme a mi [F] chica,\n[Bb] O te retorce[F]rás\n[G] Entre polvos pica-[C]pica.\n[Bb] Sufre, ma[F]món,\n[Bb] Devuélveme a mi [F] chica,\n[Bb] O te retorce[F]rás\n[G] Entre polvos pica-[C]pica... [Dm]\n"
  },
  {
    "id": "sweet-dreams",
    "title": "Sweet Dreams (Are Made of This)",
    "artist": "Eurythmics",
    "key": "Am",
    "capo": 0,
    "tempo": 125,
    "tags": [
      "synth-pop",
      "80s",
      "classic",
      "inglés"
    ],
    "file": "canciones/sweet-dreams.md",
    "content": "---\ntitle: \"Sweet Dreams (Are Made of This)\"\nartist: \"Eurythmics\"\nkey: \"Am\"\ncapo: 0\ntempo: 125\ntags: [\"synth-pop\", \"80s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[Am] [F] [E] (4)\n\n## Coro\n[Am] Sweet dreams are [F] made of [E] this\n[Am] Who am I to [F] disa[E]gree?\n[Am] I travel the world and the [F] seven [E] seas\n[Am] Everybody's [F] looking for [E] something\n\n## Verso 1\n[Am] Some of them want to [F] use [E] you\n[Am] Some of them want to get [F] used by [E] you\n[Am] Some of them want to a[F]buse [E] you\n[Am] Some of them want to be a[F]bused [E]\n\n## Puente\n[F] Hold your head up, [E] keep your head up, movin' on\n[F] Hold your head up, [E] movin' on\n[F] Keep your head up, [E] movin' on\n[F] Hold your head up, [E] movin' on\n[F] Keep your head up, [E] movin' on\n\n## Coro\n[Am] Sweet dreams are [F] made of [E] this\n[Am] Who am I to [F] disa[E]gree?\n[Am] I travel the world and the [F] seven [E] seas\n[Am] Everybody's [F] looking for [E] something\n\n## Verso 2\n[Am] Some of them want to [F] use [E] you\n[Am] Some of them want to get [F] used by [E] you\n[Am] Some of them want to a[F]buse [E] you\n[Am] Some of them want to be a[F]bused [E]\n\n## Outro\n[Am] Sweet dreams are [F] made of [E] this... (4)\n"
  },
  {
    "id": "sweet-home-alabama",
    "title": "Sweet Home Alabama",
    "artist": "Lynyrd Skynyrd",
    "key": "D",
    "capo": 0,
    "tempo": 98,
    "tags": [
      "rock",
      "southern",
      "70s",
      "classic",
      "fácil"
    ],
    "file": "canciones/sweet-home-alabama.md",
    "content": "---\ntitle: \"Sweet Home Alabama\"\nartist: \"Lynyrd Skynyrd\"\nkey: \"D\"\ncapo: 0\ntempo: 98\ntags: [\"rock\", \"southern\", \"70s\", \"classic\", \"fácil\"]\n---\n\n// El legendario riff de 3 acordes: Re - Do - Sol (D - C - G)\n## Intro\n[D] [C] [G] (x4)\n\n## Verso 1\n[D] Big wheels [C] keep on [G] turning\n[D] Carry me [C] home to see my [G] kin\n[D] Singing [C] songs about the [G] Southland\n[D] I miss [C] Alabamy once [G] again and I think it's a sin, yes\n\n## Verso 2\n[D] Well, I heard Mister [C] Young sing a[G]bout her\n[D] Well, I heard ol' [C] Neil put her [G] down\n[D] Well, I hope Neil [C] Young will re[G]member\n[D] A southern man don't [C] need him around, [G] anyhow\n\n## Coro\n[D] Sweet [C] home [G] Alabama\n[D] Where the [C] skies are so [G] blue\n[D] Sweet [C] home [G] Alabama\n[D] Lord, I'm [C] coming home to [G] you\n\n## Verso 3\n[D] In Birmin[C]gham they love the [G] Governor (boo-boo-boo)\n[D] Now we all [C] did what we could [G] do\n[D] Now Water[C]gate does not [G] bother me\n[D] Does your [C] conscience bother [G] you? Tell the truth!\n\n## Coro\n[D] Sweet [C] home [G] Alabama\n[D] Where the [C] skies are so [G] blue\n[D] Sweet [C] home [G] Alabama\n[D] Lord, I'm [C] coming home to [G] you\n\n## Verso 4\n[D] Now Muscle [C] Shoals has got the [G] Swampers\n[D] And they've been known to [C] pick a song or [G] two (yes, they do)\n[D] Lord, they [C] get me off so [G] much\n[D] They pick me up when I'm [C] feeling blue, [G] now how 'bout you?\n\n## Coro Final\n[D] Sweet [C] home [G] Alabama\n[D] Where the [C] skies are so [G] blue\n[D] Sweet [C] home [G] Alabama\n[D] Lord, I'm [C] coming home to [G] you... [D] [C] [G]\n"
  },
  {
    "id": "t-is-moeilijk-bescheiden-te-blijven",
    "title": "T is moeilijk bescheiden te blijven",
    "artist": "Peter Blanker",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "neerlandés",
      "popular",
      "clásico"
    ],
    "file": "canciones/t-is-moeilijk-bescheiden-te-blijven.md",
    "content": "---\ntitle: \"'T is moeilijk bescheiden te blijven\"\nartist: \"Peter Blanker\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"neerlandés\", \"popular\", \"clásico\"]\n---\n\n## Verso 1\n[D]\n't is moeilijk bescheiden te blijven\n[A7]\nWanneer je zo goed bent als ik\nZo stoer, zo charmant en zo aardig\n[D]\nDat zie je in een ogenblik.\nIk denk als ik kijk in de spiegel\n[D7]                            [G]\nDaar staat een geweldige vent\n[D]\n't is moeilijk bescheiden te blijven\n[A7]                          [D]\nVoor een kerel met zoveel talent, jaja\n\n[D]\nDe allermooiste meiden\n[A7]\nDie mij eenmaal hebben gezien\nDie vallen meteen aan m'n voeten\n[D]\nAan iedere teen minstens tien\n\nIk lig zelfs ook goed bij de mannen\n[D7]                                   [G]\nMaar dat geeft me ook al geen kick\n[D]\nWant er is er niet een op de wereld\n[A7]                                 [D]\nDie zo goed en volmaakt is als ik\n\n[D]\n't is moeilijk bescheiden te blijven\n[A7]\nWanneer je zo goed bent als ik\nZo stoer, zo charmant en zo aardig\n[D]\nDat zie je in een ogenblik.\n\nIk denk als ik kijk in de spiegel\n[D7]                            [G]\nDaar staat een geweldige vent\n[D]\n't is moeilijk bescheiden te blijven\n[A7]                          [D]\nVoor een kerel met zoveel talent, jaja\n"
  },
  {
    "id": "ta-paidia-tou-peiraia",
    "title": "Ta Paidia tou Peiraia (Τα Παιδιά του Πειραιά)",
    "artist": "Manos Hadjidakis",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "griego",
      "clásico",
      "60s"
    ],
    "file": "canciones/ta-paidia-tou-peiraia.md",
    "content": "---\ntitle: \"Ta Paidia tou Peiraia (Τα Παιδιά του Πειραιά)\"\nartist: \"Manos Hadjidakis\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"griego\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[E]                                           [B7]\nAπ' το παράθυρό μου στέλνω ένα,\n[E]\nΔύο και τρία και τέσσερα φιλιά\nΠου φτάνουν στο λιμάνι\n[B7]                          [E]\nΈνα και δύο και τρία και τέσσερα πουλιά\n[E]                                         [B7]\nΠώς ήθελα να έχω ένα και δύο\n[E]\nΚαι τρία και τέσσερα παιδιά\n[B7]\n[E]\nΠου σαν θα μεγαλώσουν όλα\nΝα γίνουν λεβέντες για χάρη του Πειραιά\n\n[B7]              [E]                                         [B7]\nΌσο κι αν ψάξω, δεν βρίσκω άλλο λιμάνι\n[A]      [B7]                  [E]\nΤρελή να με 'χει κάνει, όσο τον Πειραιά\n[B7]                  [E]                                      [B7]\nΠου όταν βραδιάζει, τραγούδια μ' αραδιάζει\n[A]      [B7]                      [E]\nΚαι τις πενιές του αλλάζει, γεμίζει από παιδιά\n\n[E]                                   [B7]\n[E]\nAπό την πόρτα μου σαν βγω\nΔεν υπάρχει κανείς που να μην τον αγαπώ\n[B7]\nΚαι σαν το βράδυ κοιμηθώ, ξέρω πως\n[E]\nΞέρω πως θα τον ονειρευτώ\n\n[E]                                 [B7]\nΠετράδια βάζω στο λαιμό\n[E]\nΚαι μια χά-, και μια χάντρα φυλακτό\n[B7]\nΓιατί τα βράδια καρτερώ, στο λιμάνι σαν βγω\n[E]\nΚάποιον άγνωστο να βρω\n"
  },
  {
    "id": "tanti-auguri",
    "title": "Tanti auguri",
    "artist": "Raffaella Carrà",
    "key": "Am",
    "capo": 7,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "70s"
    ],
    "file": "canciones/tanti-auguri.md",
    "content": "---\ntitle: \"Tanti auguri\"\nartist: \"Raffaella Carrà\"\nkey: \"Am\"\ncapo: 7\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[Am] [E7] [Am] (2)\nSe per caso cadesse il mondo\nIo mi sposto un po' più in là\nSono un cuore vagabondo\nChe di regole non ne ha\nLa mia vita è una roulette\nI miei numeri tu li sai\nIl mio corpo è una moquette\nDove tu ti addormenterai\n\n[C] [Dm] [G7] [C]       -[E7]\nMa girando la mia terra\nIo mi sono convinta che\nNon c'è odio, non c'è guerra\nQuando a letto l'amore c'è\n\n[A] [E] [A] [Bm] [A]/ [E] [C]-[F#m] [D] [A] [E] [A]\nCom'è bello far l'amore da Trieste in giù\nCom'è bello far l'amore, io son pronta e tu\nTanti auguri, a chi tanti amanti ha\nTanti auguri, in campagna ed in città\nCom'è bello far l'amore da Trieste in giù\nL'importante è farlo sempre\nCon chi hai voglia tu\nE se ti lascia lo sai che si fa\nTrovi un altro più bello che problemi non ha\n\n[Am] [E7] [Am] (2)\nTutti dicono che l'amore\nVa a braccetto con la follia\nMa per una che è già matta\nTutto questo che vuoi che sia\nTante volte l'incoscienza\nÈ la strada della virtù\nLitigare, litigare\nPer amarsi sempre di più\n\n[C] [Dm] [G7] [C]. -[E7]\nMa girando la mia terra…\n\n[A] [E] [A] [Bm] [A]/ [E] [C]-[F#m] [D] [A] //[E] [A](3)\nCom'è bello far l'amore da Trieste in giù\nCom'è bello far l'amore, io son pronta e tu\nTanti auguri, a chi tanti amanti ha\nTanti auguri, in campagna ed in città\nCom'è bello far l'amore da Trieste in giù\nL'importante è farlo sempre con chi hai voglia tu\nE se ti lascia lo sai che si fa\nTrovi un altro più bello che problemi non ha (3)\n"
  },
  {
    "id": "te-estoy-amando-locamente",
    "title": "Te estoy amando locamente",
    "artist": "Las Grecas",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "flamenco rock",
      "rumba",
      "70s"
    ],
    "file": "canciones/te-estoy-amando-locamente.md",
    "content": "---\ntitle: \"Te estoy amando locamente\"\nartist: \"Las Grecas\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"flamenco rock\", \"rumba\", \"70s\"]\n---\n\n## Intro\n[E] [F] [Dm] [E] (2)\n\n## Verso 1\n[E] Te estoy amando loca[F]mente,\nPero [Dm] no sé cómo te lo voy a de[E]cir.\nQuisiera que me compren[F]dieras\nY sin [Dm] darte cuenta te alejas de [E] mí.\n\n## Coro\n[Am] Prefiero no pensar, [G] prefiero no sufrir,\n[F] Lo que quiero es que me [E] beses.\n[Am] Recuerda que deseo [G] tenerte muy cerca,\n[F] Pero sin darte cuenta te alejas de [E] mí.\n[Am] Recuerda que deseo [G] tenerte muy cerca,\n[F] Pero sin darte cuenta te alejas de [E] mí.\n\n## Puente\n[E] Si me acobenzo, si me acobenzo,\n[Am] Dame tu ausencia que sabe a beso.\n[E] Nay, nanay, [F] nanay, nay, nanay, nanay,\n[Dm] Nay, nananay, nananay, na[E]nana.\n\n## Verso 2\n[E] Te estoy amando loca[F]mente,\nPero [Dm] no sé cómo te lo voy a de[E]cir.\nQuisiera que me compren[F]dieras\nY sin [Dm] darte cuenta te alejas de [E] mí.\n\n## Coro Final\n[Am] Prefiero no pensar, [G] prefiero no sufrir,\n[F] Lo que quiero es que me [E] beses.\n[Am] Recuerda que deseo [G] tenerte muy cerca,\n[F] Pero sin darte cuenta te alejas de [E] mí.\n[Am] Recuerda que deseo [G] tenerte muy cerca,\n[F] Pero sin darte cuenta te alejas de [E] mí.\n"
  },
  {
    "id": "te-estoy-queriendo-tanto",
    "title": "Te estoy queriendo tanto",
    "artist": "Siempre Así",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "español",
      "sevillana"
    ],
    "file": "canciones/te-estoy-queriendo-tanto.md",
    "content": "---\ntitle: \"Te estoy queriendo tanto\"\nartist: \"Siempre Así\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"español\", \"sevillana\"]\n---\n\n## Verso 1\n[Am] [Dm] [G7] [C] [F] [E7] [Am]\n\n[Am] Te estoy queriendo tanto que, no [Dm] sé querer a nadie más\n[G7] Te estoy queriendo tanto que, no [C] sé vivir si tú no estás\n[F] Las noches y los días son, para [E7] quererte más y más\nTe estoy queriendo tanto que, te estoy acostum[Am]brando mal.\n\n[Am] Te estoy queriendo tanto que, no [Dm] puedo ya vivir sin ti\n[G7] Te estoy queriendo tanto que, yo [C] soy feliz si eres feliz\n[F] ¿Qué pasará ese día en que no [E7] sientas lo que sientes hoy\n¿Qué pasará ese día en que no pueda darte lo que [Am] hoy te doy?\n\n[Am] Y es que el a[A7]mor no puede es[Dm]tar por siempre a nuestro lado\n[G7] Y es que el amor cambia su [C] curso de año en año\n[F] Y es que el amor viene y se [E7] va como las golondrinas\nY hay que darle de beber, amor en cada es[Am]quina,\nAmor en cada esquina, [E7] amor en cada es[Am]quina. (bis)\n\n[Am] [A7] [Dm] [G7] [C] [F] [E7] [Am]\n"
  },
  {
    "id": "te-quiero-hombres-g",
    "title": "Te quiero",
    "artist": "Hombres G",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "80s",
      "balada"
    ],
    "file": "canciones/te-quiero-hombres-g.md",
    "content": "---\ntitle: \"Te quiero\"\nartist: \"Hombres G\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"80s\", \"balada\"]\n---\n## Intro\n[C] [Am] [Em] / [F] [G] [C] [G](2)\n\n[C] No, no, no me llores,\nNo me vayas a [Am] hacer llorar a mi\n[Em] Dame, dame tu mano,\nInténtalo mi [F] niña, quiero [G] verte reír\n\n[C] [Am] (2) [C] [F] [Fm] [G] [C]\n[C] Abrázame fuerte, ven [Am] corriendo a mí\n[C] Te quiero, te quiero, te [F] quiero\nY no hago [Fm] otra cosa que [G] pensar en [C] ti\n\n[C] [Am] [Em] / [F] [G] [C] [G](2)\n[C] Tú, que estás dormida,\nY yo te [Am] abrazo y siento que respiras\n[Em] Sueño, con tu sonrisa,\nTe [F] beso muy despacio [G] en las mejillas\n\n[C] [Am] (2) [Cm] [Fm] [Fm] [Cm]-[Fm] [Gm] [Cm] [Am]\n[C] Necesito verte, donde [Am] quiera que estés\nTe [Cm] quiero, te quiero, te [Fm] quiero\nY no hago [Gm] otra cosa que [Cm] pensar en [Am] ti\nSólo [Fm] vivo y respiro para [Gm] ti\n\n[F] [G] [C] [Am] / [F] [G] [C] [Cm] [G]\n[F] Te quiero, te [G] quiero,\n[C] Te quiero, te [Am] quiero\n\n[C] Abrázame fuerte, ven [Am] corriendo a mí\nDéjame que te [F] diga otra vez\nQue te [G] quiero, te [C] quiero\n"
  },
  {
    "id": "tears-in-heaven",
    "title": "Tears in Heaven",
    "artist": "Eric Clapton",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "acoustic",
      "balada",
      "90s",
      "classic",
      "inglés"
    ],
    "file": "canciones/tears-in-heaven.md",
    "content": "---\ntitle: \"Tears in Heaven\"\nartist: \"Eric Clapton\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"acoustic\", \"balada\", \"90s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[A] [E] [F#m] [D] [Bm] [E] [A] (2)\n\n## Verso 1\n[A] Would you [E] know my [F#m] name [D]\nIf I [A] saw you in [E] heaven?\n[A] Would it [E] be the [F#m] same [D]\nIf I [A] saw you in [E] heaven?\n[F#m] I must be [C#m] strong [Em] and carry [F#7] on\n'Cause I [Bm] know I don't be[E7]long here in [A] heaven\n\n## Verso 2\n[A] Would you [E] hold my [F#m] hand [D]\nIf I [A] saw you in [E] heaven?\n[A] Would you [E] help me [F#m] stand [D]\nIf I [A] saw you in [E] heaven?\n[F#m] I'll find my [C#m] way [Em] through night and [F#7] day\n'Cause I [Bm] know I just can't [E7] stay here in [A] heaven\n\n## Puente\n[C] Time can [G] bring you [Am] down, time can [D] bend your [G] knees [Em] [C]\nTime can [G] break your [Am] heart, have you [D] begging [G] please, begging [E] please\n\n## Solo\n[F#m] [C#m] [Em] [F#7] [Bm] [E7] [A]\n\n## Verso 3\n[F#m] Beyond the [C#m] door, there's [Em] peace, I'm [F#7] sure\nAnd I [Bm] know there'll be no [E7] more tears in [A] heaven\n\n## Verso 4\n[A] Would you [E] know my [F#m] name [D]\nIf I [A] saw you in [E] heaven?\n[A] Would it [E] be the [F#m] same [D]\nIf I [A] saw you in [E] heaven?\n[F#m] I must be [C#m] strong [Em] and carry [F#7] on\n'Cause I [Bm] know I don't be[E7]long here in [A] heaven\n"
  },
  {
    "id": "teorema",
    "title": "Teorema",
    "artist": "Marco Ferradini",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "80s"
    ],
    "file": "canciones/teorema.md",
    "content": "---\ntitle: \"Teorema\"\nartist: \"Marco Ferradini\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"80s\"]\n---\n\n## Verso 1\n[Em] [C] [D] 5 / [Em] [B7] [Em]\nPrendi una donna, dille che l’ami\nScrivile canzoni d’amore\nMandale rose, poesie\nDalle anche spremute di cuore\nFarla sempre sentire importante\nDalle meglio per meglio che hai\nCerca di essere un tenero amante\nSei sempre presente, risolvile i guai\n\n[Em]-[C]-[D] 3 / [Em] [B7]  [Em]\nSta sicuro che ti lascerà\nChi è troppo amato amore non da\nSta sicuro che ti lascerà\nChi meno ama è il più forte si sa\n\n[Em] [C] [D] 5 / [Em] [B7] [Em]\nPrendi una donna, trattala male\nLascia che ti aspetti per ore\nNon farti vivo quando la chiami\nFa come se fosse un favore\nFa sentire che è poco importante\nDosa bene amore e crudeltà\nCerca di essere un tenero amante,\nMa fuori da letto, nessuna pietà\n\n[Em]-[C]-[D] 3 / [Em] [B7]  [Em]\nE allora si vedrai che t’amerà\nChi è meno amato più amore ti da\nE allora si vedrai che t’amerà\nChi meno ama è il più forte, si sa\n\n[Em] [C] [D] 5/ [Em] [C] [B7]\nNo, caro amico, non sono d’accordo,\nParli da uomo ferito,\nPezzo di pane e lei se n’è andata,\nE tu non hai resistito,\nNon esistono leggi in amore,\nBasta essere quello che sei,\nLascia aperta la porta del cuore\nVedrai che una donna ce n’cerca di te\n\n[Em]-[C]-[D] 3 / [Em] [B7]  [Em]\nSenza l’amore un uomo che cos’è?\nSu questo sarai d’accordo con me\nSenza l’amore un uomo che cos’è?\nE questa è l’unica legge che c’è\n"
  },
  {
    "id": "the-boxer",
    "title": "The Boxer",
    "artist": "Simon & Garfunkel",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk",
      "classic",
      "60s",
      "himno",
      "inglés"
    ],
    "file": "canciones/the-boxer.md",
    "content": "---\ntitle: \"The Boxer\"\nartist: \"Simon & Garfunkel\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"folk\", \"classic\", \"60s\", \"himno\", \"inglés\"]\n---\n\n## Intro\n[C]\n\n## Verso 1\nI am [C] just a poor boy though my story's seldom [Am] told\nI have [G] squandered my resistance for a [G7] pocketful of mumbles\nSuch are [C] promises, all lies and [Am] jest\nStill a [G] man hears what he [F] wants to hear and disregards the [C] rest [G] [C]\n\n## Verso 2\nWhen I [C] left my home and my family, I was no more than a [Am] boy\nIn the [G] company of strangers, in the [G7] quiet of the railway station\nRunning [C] scared, laying [Am] low\nSeeking [G] out the poorer [F] quarters where the ragged people [C] go\nLooking [G] for the places [F] only they would [C] know\n\n## Coro\nLie-la-[Am]lie, lie-la-[Em]lie-la-lie-la-[Am]lie\nLie-la-[G]lie, lie-la-[F]lie-la-lie-la-lie, la-la-[C]lie\n\n## Verso 3\nAsking [C] only workman's wages, I come looking for a [Am] job\nBut I get no [G] offers, just a [G7] come-on from the whores on Seventh [C] Avenue\nI do de[Am]clare there were [G] times when I was [F] so lonesome\nI took some comfort [C] there, la la [G] la la la la [C]\n\n## Coro\nLie-la-[Am]lie, lie-la-[Em]lie-la-lie-la-[Am]lie\nLie-la-[G]lie, lie-la-[F]lie-la-lie-la-lie, la-la-[C]lie\n\n## Verso 4\nThen I'm [C] laying out my winter clothes and wishing I was [Am] gone\nGoing [G] home, where the [G7] New York City winters aren't [C] bleeding me\nLeading [Am] me, [G] going [C] home\n\n## Verso 5\nIn the [C] clearing stands a boxer and a fighter by his [Am] trade\nAnd he [G] carries the reminders of every [G7] glove that laid him down\nOr cut him [C] till he cried out in his anger and his [Am] shame\n\"I am [G] leaving, I am [F] leaving\", but the fighter still re[C]mains [G] [C]\n\n## Outro\nLie-la-[Am]lie, lie-la-[Em]lie-la-lie-la-[Am]lie\nLie-la-[G]lie, lie-la-[F]lie-la-lie-la-lie, la-la-[C]lie\n"
  },
  {
    "id": "the-fool-on-the-hill",
    "title": "The Fool on the Hill",
    "artist": "The Beatles",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "psychedelic",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/the-fool-on-the-hill.md",
    "content": "---\ntitle: \"The Fool on the Hill\"\nartist: \"The Beatles\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"psychedelic\", \"60s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[C] [F] [Dm] [G] [C] [Am] [Dm] [G]\n\n## Verso 1\n[C] Day after day, alone on a hill,\nThe man with the [F] foolish grin is keeping [Dm] perfectly [G] still,\nBut [C] nobody wants to know him, they can see [Am] that he's just a fool,\nAnd he [Dm] never gives an [G] answer.\n\n## Coro\n[Cm] But the fool on the hill sees the [Fm] sun going [Bb] down,\nAnd the [Cm] eyes in his head see the world spinning 'round.\n\n## Verso 2\n[C] Well on the way, head in a cloud,\nThe man of a [F] thousand voices talking [Dm] perfectly [G] loud,\nBut [C] nobody ever hears him, or the sound [Am] he appears to make,\nAnd he [Dm] never seems to [G] notice.\n\n## Coro\n[Cm] But the fool on the hill sees the [Fm] sun going [Bb] down,\nAnd the [Cm] eyes in his head see the world spinning 'round.\n\n## Verso 3\n[C] And nobody seems to like him, they can tell [Am] what he wants to do,\nAnd he [Dm] never shows his [G] feelings.\n\n## Coro Final\n[Cm] But the fool on the hill sees the [Fm] sun going [Bb] down,\nAnd the [Cm] eyes in his head see the world spinning 'round.\nHe [C] never listens to them, he [Am] knows that they're the fool,\nThey [Dm] don't like [G] him.\n"
  },
  {
    "id": "the-house-of-the-rising-sun",
    "title": "The House of the Rising Sun",
    "artist": "The Animals",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk rock",
      "classic",
      "60s",
      "himno",
      "inglés"
    ],
    "file": "canciones/the-house-of-the-rising-sun.md",
    "content": "---\ntitle: \"The House of the Rising Sun\"\nartist: \"The Animals\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"folk rock\", \"classic\", \"60s\", \"himno\", \"inglés\"]\n---\n\n## Intro\n[Am] [C] [D] [F] / [Am] [E] [Am] [E]\n\n## Verso 1\nThere [Am] is a [C] house in [D] New Or[F]leans\nThey [Am] call the [C] Rising [E] Sun\nAnd it's [Am] been the [C] ruin of [D] many a poor [F] boy\nAnd [Am] God, I [E] know I'm [Am] one [C] [D] [F] [Am] [E] [Am] [E]\n\n## Verso 2\nMy [Am] mother [C] was a [D] tailor [F]\nShe [Am] sewed my [C] new blue [E] jeans\nMy [Am] father [C] was a [D] gamblin' [F] man\n[Am] Down in [E] New Or[Am]leans [C] [D] [F] [Am] [E] [Am] [E]\n\n## Verso 3\nNow the [Am] only [C] thing a [D] gambler [F] needs\nIs a [Am] suitcase [C] and a [E] trunk\nAnd the [Am] only [C] time he's [D] satis[F]fied\nIs [Am] when he's [E] on a [Am] drunk [C] [D] [F] [Am] [E] [Am] [E]\n\n## Verso 4\nOh [Am] mother, [C] tell your [D] children [F]\nNot to [Am] do what [C] I have [E] done\n[Am] Spend your [C] lives in [D] sin and mise[F]ry\nIn the [Am] House of the [E] Rising [Am] Sun [C] [D] [F] [Am] [E] [Am] [E]\n\n## Verso 5\nWell, I got [Am] one foot [C] on the [D] platform [F]\nThe [Am] other foot [C] on the [E] train\nI'm [Am] goin' [C] back to [D] New Or[F]leans\nTo [Am] wear that [E] ball and [Am] chain [C] [D] [F] [Am] [E] [Am] [E]\n\n## Verso 6\nWell, there [Am] is a [C] house in [D] New Or[F]leans\nThey [Am] call the [C] Rising [E] Sun\nAnd it's [Am] been the [C] ruin of [D] many a poor [F] boy\nAnd [Am] God, I [E] know I'm [Am] one [C] [D] [F] [Am] [E] [Am]\n"
  },
  {
    "id": "thelo-na-me-nioseis",
    "title": "Thelo na me nioseis (Θέλω να με νιώσεις)",
    "artist": "Nikos Vertis",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "griego",
      "laiko",
      "2010s"
    ],
    "file": "canciones/thelo-na-me-nioseis.md",
    "content": "---\ntitle: \"Thelo na me nioseis (Θέλω να με νιώσεις)\"\nartist: \"Nikos Vertis\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"griego\", \"laiko\", \"2010s\"]\n---\n\n## Verso 1\n[Am]              [Em]                   [Am]\nΝα 'ξερες τα βράδια πως μισώ\n[Am]              [Dm]                   [Am]\nΠου με τιμωρούν που σε 'χω χάσει\n[Am]             [Em]              [Am]\nΘέλω να σε δω το ομολογώ\n[Am]              [Em]             [Am]\nΆλλη τέτοια νύχτα ας μη περάσει\n\n[Am]                                [C]\n[Dm] [Am]       [Dm].     [F]    [Em]\nΘέλω να με νιώσεις να μη με προδώσειςR\nΘέλω να σ΄ακούω να μου λες πως μ'αγαπάς\n[Am]                                [C]\nΘέλω να με νιώσεις να μη με σκοτώσεις\n[Dm]\nΠες πως δε τελειώσαν \n[Am] [Em]         [Am]\nΌσα άρχισαν για μας\n\n[Am]              [Em]                   [Am]\nΝα 'ξερες τις ώρες πως μετρώ\n[Am]              [Dm]                   [Am]\nΣαν πληγές στο σώμα μου επάνω\n[Am]              [Em]                   [Am]\nΕίναι τόσες που έχω να σε δω\n[Am]              [Em]                   [Am]\nΚ' αν δεν έρθεις νιώθω θα πεθάνω\n\nΘέλω να με νιώσεις να μη με προδώσεις…\n"
  },
  {
    "id": "thinking-out-loud",
    "title": "Thinking Out Loud",
    "artist": "Ed Sheeran",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "balada",
      "2010s",
      "inglés"
    ],
    "file": "canciones/thinking-out-loud.md",
    "content": "---\ntitle: \"Thinking Out Loud\"\nartist: \"Ed Sheeran\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"balada\", \"2010s\", \"inglés\"]\n---\n\n## Intro\n[C] [F] [G]\n\n## Verso 1\n[C] When your legs don't work like they [F] used to before,\nAnd I can't [G] sweep you off of your feet,\nWill your [C] mouth still remember the taste [F] of my love?\nWill your [G] eyes still smile from your cheeks?\n\n[C] And darling I will be loving you [F] 'til we're 70,\nAnd baby [G] my heart could still fall as hard at 23,\nAnd I'm [C] thinking 'bout how...\n\n## Pre-Coro\n[Dm] People fall in love in [G] mysterious ways,\nMaybe just the [C] touch of a hand,\nWell, [Dm] me, I fall in love with [G] you every single [Am] day,\nAnd I just [Dm] wanna tell you I [G] am. So honey now:\n\n## Coro\n[F] Take me into your [G] loving arms,\n[C] Kiss me under the light of a thousand stars,\n[F] Place your head on my [G] beating heart,\nI'm [C] thinking out loud,\n[Am] That maybe [G] we found [F] love right [C] where we [Dm] are. [G] [C]\n\n## Verso 2\n[C] When my hair's all but gone and [F] my memory fades,\nAnd the [G] crowds don't remember my name,\nWhen my [C] hands don't play the strings the [F] same way,\nI know [G] you will still love me the same.\n\n[C] 'Cause honey your soul could never [F] grow old, it's evergreen,\nAnd baby [G] your smile's forever in my mind and memory,\nI'm [C] thinking 'bout how...\n\n## Pre-Coro\n[Dm] People fall in love in [G] mysterious ways,\nMaybe it's [C] all part of a plan,\nWell, [Dm] I'll just keep on making the [G] same mistakes,\nHoping that [Am] you'll understand. But [Dm] baby [G] now:\n\n## Coro Final\n[F] Take me into your [G] loving arms,\n[C] Kiss me under the light of a thousand stars,\n[F] Place your head on my [G] beating heart,\nI'm [C] thinking out loud,\n[Am] That maybe [G] we found [F] love right [C] where we [Dm] are. [G] [C]\n[Am] That maybe [G] we found [F] love right [C] where we [Dm] are. [G] [C]\nBaby, we found love right where we are.\n"
  },
  {
    "id": "those-were-the-days",
    "title": "Those Were the Days",
    "artist": "Mary Hopkin",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folk",
      "pop",
      "60s",
      "classic",
      "inglés"
    ],
    "file": "canciones/those-were-the-days.md",
    "content": "---\ntitle: \"Those Were the Days\"\nartist: \"Mary Hopkin\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"folk\", \"pop\", \"60s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[Em] [Am] [Em] [B7]\n\n## Verso 1\n[Em] Once upon a time there was a tavern\nWhere we [Am] used to raise a glass or two\n[Em] Remember how we laughed away the hours\nAnd [B7] dreamed of all the great things we would do.\n\n## Coro\n[Em] Those were the [B7] days my [Em] friend\nWe [Am] thought they'd never [D] end,\nWe'd [G] sing and dance for[Am]ever and a day\nWe'd [Em] live the life we choose\nWe'd [B7] fight and never lose\nFor we were [Em] young and sure to have our way.\n[Am] La la la la [Em] la la, [B7] la la la la [Em] la la,\nThose were the [B7] days, oh yes, those were the [Em] days.\n\n## Verso 2\n[Em] Then the busy years went rushing by us\nWe [Am] lost our starry notions on the way\n[Em] If by chance I'd see you in the tavern\nWe'd [B7] smile at one another and we'd say:\n\n## Coro\n[Em] Those were the [B7] days my [Em] friend\nWe [Am] thought they'd never [D] end,\nWe'd [G] sing and dance for[Am]ever and a day\nWe'd [Em] live the life we choose\nWe'd [B7] fight and never lose\nThose were the [B7] days, oh yes, those were the [Em] days.\n\n## Verso 3\n[Em] Just tonight I stood before the tavern\n[Am] Nothing seemed the way it used to be\n[Em] In the glass I saw a strange reflection\n[B7] Was that lonely woman really me?\n\n## Coro\n[Em] Those were the [B7] days my [Em] friend\nWe [Am] thought they'd never [D] end,\nWe'd [G] sing and dance for[Am]ever and a day\nWe'd [Em] live the life we choose\nWe'd [B7] fight and never lose\nThose were the [B7] days, oh yes, those were the [Em] days.\n\n## Verso 4\n[Em] Through the door there came familiar laughter\nI [Am] heard your voice and heard you call my name\n[Em] Oh, my friend, we're older but no wiser\nFor [B7] in our hearts the dreams are still the same.\n\n## Coro Final\n[Em] Those were the [B7] days my [Em] friend\nWe [Am] thought they'd never [D] end,\nWe'd [G] sing and dance for[Am]ever and a day\nWe'd [Em] live the life we choose\nWe'd [B7] fight and never lose\nThose were the [B7] days, oh yes, those were the [Em] days.\n"
  },
  {
    "id": "ti-amo",
    "title": "Ti amo",
    "artist": "Umberto Tozzi",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "70s"
    ],
    "file": "canciones/ti-amo.md",
    "content": "---\ntitle: \"Ti amo\"\nartist: \"Umberto Tozzi\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"70s\"]\n---\n\n## Verso 1\n[A] [F#m] [Bm] [E7] [G] [Em] [Am] [C]\n> (arpegio)\nTi amo, un soldo, ti amo, in aria, ti amo\nSe viene testa vuol dire che basta, lasciamoci\nTi amo, io sono, ti amo, un fondo un uomo\nChe non ha freddo nel cuore\nNel letto, comando io\nMa tremo davanti al tuo seno\nTi odio e ti amo\nÈ una farfalla che muore sbattendo le ali\n\nL'amore (ti amo) che a letto si fa  ti amo (2)\nPrendimi l'altra metà (ti amo, ti amo)\nOggi ritorno da lei (ti amo (4)\nPrimo Maggio, su coraggio\n\nIo ti amo e chiedo perdono, ricordi chi sono\nApri la porta a un guerriero di carta igienica\nE dammi il tuo vino leggero\nChe hai fatto quando non c'ero\nE le lenzuola di lino\nDammi il sonno di un bambino\n\nChe ‘ta, sogna cavalli e si gira è un po' di lavoro\nFammi abbracciare una donna che stira cantando\nE poi fatti un po' prendere in giro ti amo (2)\nPrima di fare l'amore (ti amo, ti amo)\nVesti la rabbia di pace e sottane sulla luce\n\nIo ti amo e chiedo perdono, ricordi chi sono\nTi amo, ti amo, ti amo, ti amo, ti amo\nDammi il tuo vino leggero\nChe hai fatto quando non c'ero\nE le lenzuola di lino\nDammi il sonno di un bambino\n\nChe ‘ta sognar (sognar) cavalli e si gira (gira)\nE un po' di lavoro, fammi abbracciare\nUna donna che stira cantando\n\nE poi fatti un po' prendere in giro (ti amo (2)\nPrima di fare l'amore (ti amo, ti amo)\nVesti la rabbia di pace e sottane sulla luce\nIo ti amo, ti amo, ti amo, ti amo, ti amo\nTi amo, ti amo, ti amo, ti amo, ti amo\nTi amo, ti amo, ti amo…\n"
  },
  {
    "id": "ti-ein-afto-pou-to-lene-agapi",
    "title": "Ti ein' afto pou to lene agapi (Τι είν' αυτό που το λένε αγάπη)",
    "artist": "Takis Morakis / Giannis Fermanoglou",
    "key": "Em",
    "capo": 1,
    "tempo": 100,
    "tags": [
      "griego",
      "clásico",
      "balada"
    ],
    "file": "canciones/ti-ein-afto-pou-to-lene-agapi.md",
    "content": "---\ntitle: \"Ti ein' afto pou to lene agapi (Τι είν' αυτό που το λένε αγάπη)\"\nartist: \"Takis Morakis / Giannis Fermanoglou\"\nkey: \"Em\"\ncapo: 1\ntempo: 100\ntags: [\"griego\", \"clásico\", \"balada\"]\n---\n\n## Verso 1\n(Τάκης/ Γιάννης 1957)\n[Em] [Am]\n> #1\nΤι είν' αυτό που το λένε αγάπη\n[Em] [Am]              [Em]\nΤι είν' αυτό,        τι είν' αυτό\n[Am]\nΠου κρυφά τισ καρδιέσ οδηγεί,\n[Em]\nΚι όποιοσ το 'νιωσε το νοσταλγεί\n\n[Em]     [Am]\nΤι είν' αυτό που το λένε αγάπη\n[Em] [Am]              [Em]\nΤι είν' αυτό,        τι είν' αυτό\n[Am]\nΓέλιο δάκρυ λιακάδα βροχή\n[Em]                [B7]             [Em]\nΤησ ζωήσ μασ και τέλοσ κι αρχή\n\n[D]                [G]\nΠοτέ ποτέ κανένα στόμα\n[F#]                                [C]-[B7]\nΔεν το 'βρε και δεν το 'πε ακόμα\n\n[Em] [Am]\n> /:\nΤι είν' αυτό που το λένε αγάπη\n[Em] [Am]              [Em]\nΤι είν' αυτό,        τι είν' αυτό\n\n[Am]\nΣτο λεπτό που σου δίνει φτερά\n[Em]        [B7]          [Em]\nΚι είναι λύπη μαζί και χαρά\n\n[Em]     [Am]\nΤι είν' αυτό που το λένε αγάπη\n[Em] [Am]              [Em]\nΤι είν' αυτό,        τι είν' αυτό\n[Am]\nΚαι σε κάνει να λεσ το σκοπό\n[Em]            [B7]           [Em]\nΣ' αγαπώ, σ' αγαπώ, σ' αγαπώ. :/\n\n> *#1“24 Mim lam Mim... SI7 Mim\n> Ποτέ RE SOL FA# DO-SI7 2’26\n"
  },
  {
    "id": "tierra-canaria",
    "title": "Tierra canaria",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/tierra-canaria.md",
    "content": "---\ntitle: \"Tierra canaria\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nTIE\nBENDITA LA [C] GRAN CANARIA\nCON EL NUBLO POR [G7] BANDERA\nDORADA FUERTEVENTURA\nES LANZAROTE [C] COSTERA\nLA PALMA , GOMERA VERDE\n[C7] Y EL HIERRO LA [F] LEGENDARIA\nEL [Fm] TEIDE POR [C] TENERIFE\n[G7] BENDITA TIERRA [C] CANARIA\n[B7]-[C]-[B7]-[C]\nISLAS CANARIAS [Em] JARDIN ESPAÑOL\nORO Y VERDE TU SUELO [B7] ENGALANA\nERES ALFOMBRA DE MAGICA LUZ\nQUE ACARICIA LA BRISA [Em] AFRICANA\nSOBRE TUS CAMPOS CUBIERTOS DE LU\nSON DE [E] NIEVE Y ROSAL TUS [Am] MUJERES\nm\nLLEVAN EL FUEGO QUE LES DA EL TEID\nPARA [B7] FUNDIRLO CON SUS [Em] QUERERES\n[Em]-[D]-[C]-[B7]\nLA LUNA CUANDO TE [G] BESA\nLA LUNA CUANDO TE [C] BESA\nPONE PLATA EN LA [G] ENRAMADA\nY AL CONTEMPLAR TU [D] BELLEZA\nRRA CANARIA\nCOMO NOVIA [G] ENAMORADA\nY [Em] ABAJO EN LA [D] PLAYA LAS OLAS [B7] [C] PARECEN\n[Em]                [D]                 [C]\nQUE ARRULLAN LA [B7] NOCHE QUE EN EL MAR\nSE MECEN\n[B7]-[Em]-[C]-[B7] (bis)\nISLAS CANARIAS [Em] QUE SURGEN DEL MAR\nCOMO SIETE NOTAS [B7] MUSICALES\nPARA FORMAR LA FRAGANTE CANCION\nQUE SE TIENDE SOBRE SUS [Em] PALMARES\nISLAS DE SUEÑO QUE DICEN AMOR\nEN [E] EL ALMA LAS LLEVO [Am] PRENDIDAS\nISLAS CANARIAS TIERRA DE [E] GUANCHES\nISLAS [B7] BENDITAS TIERRA [E] QUERIDA\n[E] MIRA QUE BONITA BAJA MI [B7] MARIA\nZ\nCUANDO VA A LA [E] FIESTA O A LA ROMERÍA\nMIO A LA ROMERÍA ,O A LA [B7] ROMERIA\n[F#] ESOL-SOL#\nMIRA QUE BONITA BAJA MI   MA RI-    I-      A\n[C#] MIRA QUE BONITA BAJA MI [G#] MARIA\nCUANDO VA A LA [C#] FIESTA O A LA ROMERÍA\nO A LA ROMERÍA ,O A LA [G#] ROMERIA\nMIRA QUE BONITA BAJA MI MA RI [C#] A\n"
  },
  {
    "id": "tira-de-la-cuerda",
    "title": "Tira de la cuerda",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/tira-de-la-cuerda.md",
    "content": "---\ntitle: \"Tira de la cuerda\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nTIRA DE LA [A] CUERDA\n## Verso 1\nDE LA CUERDA ESTOY TIRANDO\nAL SON DE LA MANDOLINA\nADIOS QUE ME VOY [E] FERMINA\nNOCHE DE [A] [E] [A] CABARET\nMAÑANA PARTO PARA VENECIA\nADIOS [E] LUCRECIA [A] TE ESCRIBIRE\nMAÑANA PARTO PARA LA HABANA\nADIOS [E] SUSANA, LO MISMO [A] [E] [A] HARE\nQUE BONITO QUE BONITO\nQUE BONITO ES UN [E] ENTIERRO\nCON SUS CABALLITOS BLANCOS\nY SUS CABALLITOS [A] NEGROS\nQUE BONITO QUE BONITO\nQUE BONITO ES UN [E] ENTIERRO\nCON SU CAJITA DE PINO\nY SU MUERTECITO [A] DENTRO.\nLARALALA [D] LALALALA\nLARALALA [A] LALALALA\nLARALALA LALA [E] LALA\nLARALALA LALA [A] LALA\nBUENA CERVEZA [E] LA QUE TOMAMOS AQUI\nBUENA CERVEZA SAQUEME UN NUEVO [A] BARRIL\nBUENA CERVEZA, ¿QUE MAS SE PUEDE [D] PEDIR?\nQUE NOS SIRVAN OTRA [A] RONDA\nPARA [E] BEBER Y [A] [E] [A] CONSUMIR.\n"
  },
  {
    "id": "toda-una-vida",
    "title": "Toda una vida",
    "artist": "Antonio Machín",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "bolero",
      "clásico",
      "romántico"
    ],
    "file": "canciones/toda-una-vida.md",
    "content": "---\ntitle: \"Toda una vida\"\nartist: \"Antonio Machín\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"bolero\", \"clásico\", \"romántico\"]\n---\n\n## Intro\n[Em] [E7] [Am] [Em] [B7] [Em]\n\n## Verso 1\n[Em] Toda una vida me [E7] estaría con[Am]tigo,\nNo me [Em] importa en qué forma,\nNi [B7] dónde, ni [C7] cómo, pero [B7] junto a ti.\n\n[Em] Toda una vida te [E7] estaría mi[Am]mando,\nTe estaría [Em] cuidando, como cuido mi vida,\nQue la [B7] vivo por [Em] ti.\n\n## Puente\n[D7] No me cansaría de de[G]cirte siempre,\nPero [B7] siempre, siempre,\nQue [C7] eres en mi [B7] vida,\nAnsiedad, angustia, desesperación.\n\n## Verso 2\n[Em] Toda una vida me [E7] estaría con[Am]tigo,\nNo me [Em] importa en qué forma,\nNi [B7] dónde, ni [C7] cómo, pero [B7] junto a ti.\n[Em] Toda una vida te [E7] estaría mi[Am]mando,\nTe estaría [Em] cuidando, como cuido mi vida,\nQue la [B7] vivo por [Em] ti.\n"
  },
  {
    "id": "todos-los-besos",
    "title": "Todos los besos",
    "artist": "Los Rebujitos",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop flamenco",
      "balada",
      "español"
    ],
    "file": "canciones/todos-los-besos.md",
    "content": "---\ntitle: \"Todos los besos\"\nartist: \"Los Rebujitos\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop flamenco\", \"balada\", \"español\"]\n---\n## Verso 1\n[C] Tú, mi otra parte que [Am] esperaba\nLo que siento aquí en mi [F] alma,\nLo siento en mi sen[G]tir\n[C] Tú, que endulzas las pa[Am]labras\nY cuando te [F] callas\nEl silencio sabe a [G] ti\n\n[F] Hoy creo, que he sido un poco [Am] tonto\nQue hoy no te he lla[G]mado\nPero es que se me ha pa[F]sado\nPor buscar en el ca[G]jón\n\n[C] Todos los besos po[Am]sibles\nLas llaves para abrir tu cora[F]zón.\nIrresis[G]tible\n[C] Mil flores pa entre[Am]garte\nA mi ma[F]nera\nY un sol pa que te a[G]yude\nA despertar sin mí\n\n[C] Y un barquito de [Am] vela\nY un viento de le[F]vante\nPa llevarte a todas [G] partes\n[C] El cielo, un penta[Am]grama\nY compo[F]nerte\nCon notas de co[G]lores\nUna canción pa ti\n\n[C] Eres el motor de mi cora[Am]zón\nUna mujer hecha can[F]ción, eso [G] eres\n[C] Miro, siempre a mi alrede[Am]dor\nPara ver si veo [F] yo,\nAlgo más [G] bello, bello\n\n[C] [Am] [F] [G]\n"
  },
  {
    "id": "tomando-te",
    "title": "Tomando té",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/tomando-te.md",
    "content": "---\ntitle: \"Tomando té\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nNO PUEDO TOMAR [D] CAFE\nEL CAFE ME QUITA EL [A] SUEÑO\n## Verso 1\nSOLO PUEDO TOMAR TE\nY TOMANDO TE ME [D] MUERO\nLA OTRA NOCHE TE TOME\nAY QUE BIEN QUE ME [G] SENTO\nY ESTARIA TODO EL DIA\nY ESTARIA TODO [D] EL DIA\nTOMANDO [A] TE TOMANDO [D] TE\nEL DOCTOR QUE A MI ME VE\nME HA DICHO QUE ESTO SE [A] PASA\nQUE SOLO ME CURARE\nSI TE TOMO EN LA [D] CAMA\nLA OTRA NOCHE TE TOME....\nLARALAI LALAI LALA...\nLA OTRA NOCHE TE TOME...\n"
  },
  {
    "id": "torn",
    "title": "Torn",
    "artist": "Natalie Imbruglia",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "90s",
      "classic",
      "inglés"
    ],
    "file": "canciones/torn.md",
    "content": "---\ntitle: \"Torn\"\nartist: \"Natalie Imbruglia\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"90s\", \"classic\", \"inglés\"]\n---\n\n## Intro\n[G] [Bm] [C] / [Em] [D] [Bm]\n\n## Verso 1\n[G] I thought I saw a man brought to life\n[Bm] He was warm, he came around like he was [C] dignified\nHe showed me what it was to cry\n[G] Well, you couldn't be that man I adored\n[Bm] You don't seem to know, or seem to care what your [C] heart is for\nBut I don't know him anymore\n[Em] There's nothing where he used to lie, [D] the conversation has run dry\n[Bm] That's what's going on,\n\n[D] Nothing's fine, I'm [G] torn,\nI'm all out of [D] faith, this is how I [Em] feel\nI'm cold and I'm [C] shamed, lying naked on the [G] floor\nIllusion never [D] changed, into something [Em] real\nI'm wide a[C]wake, and I can see the perfect sky is [G] torn\nYou're a little [D] late, I'm already [Em] torn [D] [C]\n\n[G] So, I guess the fortune teller's right\n[Bm] Should've seen, just what was there, and not some [C] holy light\nBut you crawled beneath my veins and now\n[Em] I don't care, I had no luck, [D] I don't miss it all that much\n[Bm] There's just so many things,\n\n[D] That I can't touch, I'm [G] torn,\nI'm all out of [D] faith, this is how I [Em] feel\nI'm cold and I'm [C] shamed, lying naked on the [G] floor\nIllusion never [D] changed, into something [Em] real\n[Em] I'm wide a[D]wake, and [C] I can see the perfect sky is [Em] torn. [G] [D]\nYou're a little late, I'm already torn, Torn (Ooh, ooh-ooh, ooh)\n\n[Em] There's nothing where he used to [D] lie\nMy inspiration has [Bm] run dry, and that's what's going on. [D] Nothing's right,\n\nI'm [G] torn,\nI'm all out of [D] faith, this is how I [Em] feel\nI'm cold and I'm [C] shamed, lying broken on the [G] floor\nIllusion never [D] changed, into something [Em] real\nI'm wide a[C]wake, and I can see the perfect sky is [G] torn\nYou're a little [D] late, I'm already [Em] torn, [D] torn, [C] woah. Oh, yeah, oh, yeah (3)\n"
  },
  {
    "id": "toute-la-pluie-tombe-sur-moi",
    "title": "Toute la pluie tombe sur moi",
    "artist": "Sacha Distel",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "pop",
      "clásico",
      "60s"
    ],
    "file": "canciones/toute-la-pluie-tombe-sur-moi.md",
    "content": "---\ntitle: \"Toute la pluie tombe sur moi\"\nartist: \"Sacha Distel\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"pop\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[C] [Cmaj7]/ [C7] [F] [Em7] [A7] [Em7]/ [A7] [Dm] [Dm7] ([F]-[G]) (2)\nToute la pluie tombe sur moi,\nEt comme pour quelqu’un dont les souliers sont trop étroits,\nTout va des guingois, car, toute la pluie tombe sur moi de tous les toits\nÀ chaque instant je me demande vraiment, ce qui m’arrive, ce que j’ai fait au Bon Dieu,\nOu à mes aieux pour qu’autant de pluie tombe soudain comme ça sur moi\n\n- [C] [Cmaj7]/ [F]-[Dm] [G]/ [Em7] [A7] [Dm] [Dm7] ([F]-[G] [F]-[G])\nMais je me dis, qu’au fond, j’en ai reçu bien d’autres dans ma vie,\nQue je m’en suis toujours sorti avec le sourire\n[C] [Cmaj7]/ [C7] [F] [Em7] [A7] [Em7]/ [A7] [Dm] [Dm7] ([F]-[G]) (2)\nToute la pluie tombe sur moi, ouais, mais moi je fais comme si je ne la sentais pas,\nJe ne bronche pas, car, j’ai le moral et je me dis qu’après la pluie\nVient le beau temps, et moi j’ai tout mon temps\n\n-[C] [Cmaj7]/ [F]-[Dm] [G]/ [Em7] [A7] [Dm] [Dm7] ([F]-[G] [F]-[G])\nMais je me dis, qu’au fond, j’en ai reçu bien d’autres dans ma vie,\nQue je m’en suis toujours sorti avec le sourire\n[C] [Cmaj7]/ [C7] [F] [Em7] [A7] [Em7]/ [A7] [Dm] [Dm7] ([F]-[G]) (2)\nToute la pluie tombe sur moi, ouais, mais moi je fais comme si je ne la sentais pas,\nJe ne bronche pas, car, j’ai le moral et je me dis qu’après la pluie (2)\nOui, je sais bien qu’après la pluie… vient le bon temps et moi j’ai tout mon temps (3)\n"
  },
  {
    "id": "tracadinho",
    "title": "Traçadinho",
    "artist": "Popular",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "portugués",
      "popular",
      "tradicional"
    ],
    "file": "canciones/tracadinho.md",
    "content": "---\ntitle: \"Traçadinho\"\nartist: \"Popular\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"portugués\", \"popular\", \"tradicional\"]\n---\n\n## Verso 1\nIntro: [C] [Dm] [A] [F] [G] [C]\n\n[C] [G] [Dm] [G] [C]\nVejo a lua duas vezes\nE o céu está a abanar\nQue diabo aconteceu\nComo é que aqui vim parar\n\n[C] [Dm] [A] [Dm] [F] [G] [C]// [E] [Am] (2) [F] [G] [C] (?)\nAs pernas estão a tremer\nIsto agora vai ser bom\nQueria cantar um fadinho\nMas não acerto com o tom\n\n[F] [G] [Em] [Am] [F] [C] [G] [C7]\nDesta vez estou mesmo à rasca\nVou-me pirar de mansinho\nNão volto aquela tasca\nNão bebo mais traçadinho (Bis)\n\n[C] [G] [Dm] [G] [C]\nTenho a guitarra partida\nEsta noite é prá desgraça\nNão conheço esta avenida\nAfinal o que se passa?\n\n[C] [Dm] [A] [Dm] [F] [G] [C]\nEsta vida é de loucos\nEsta vida é ir e vir\nPorque um homem bebe uns copos\nComeça logo a cair\n\n[F] [G] [Em] [Am] [F] [C] [G] [C7]\nDesta vez estou mesmo à rasca\nVou-me pirar de mansinho\nNão volto aquela tasca\nNão bebo mais traçadinho (Bis)\n\nNão volto àquela tasca\nNão bebo mais traçadinho\nDesta vez estou mesmo à rasca\nVou-me pirar de mansinho\n"
  },
  {
    "id": "tu-calorro",
    "title": "Tu Calorro",
    "artist": "Estopa",
    "key": "Am",
    "capo": 0,
    "tempo": 132,
    "tags": [
      "rumba",
      "rock",
      "español",
      "90s"
    ],
    "file": "canciones/tu-calorro.md",
    "content": "---\ntitle: \"Tu Calorro\"\nartist: \"Estopa\"\nkey: \"Am\"\ncapo: 0\ntempo: 132\ntags: [\"rumba\", \"rock\", \"español\", \"90s\"]\n---\n\n## Intro\n[E] [F] [G] [C] [F] [G] [F] [E]\n\n## Verso 1\n[E] Fui a la orilla del [F] río y vi que estabas muy sola,\nVi que te habías dor[G]mido, vi que crecían ama[C]polas\nEn lo alto de tu [F] pecho, tu pecho hecho en la [G] gloria,\nYo me fui pa' ti de[F]recho [G] y así en[F]traste en mi me[E]moria.\n\n[E] Tú me vestiste los [F] ojos, yo te besaba la boca,\nToas' las palomas que [G] cojo vuelan a la pata [C] coja,\nTú ibas tendiendo las [F] alas, yo iba cerrando la [G] boca,\nTú eras flor desarro[F]pada y [E] yo el calorro que te arropa.\n\n## Coro\n[E] Tu perfume es el veneno\n[F] Que contamina el aire que tu pelo corta,\n[G] Que me corta hasta el habla y el entendimiento\nPorque es la droga que [C] vuelve mi cabeza loca.\nDespués me quedo dor[F]mido\nEn una cama más [G] dura que una roca,\nSoñando que aún no te has [F] ido,\nSoñando [G] que aún [F] me [E] tocas.\n\n## Verso 2\n[E] El sol se va sonro[F]jando porque la noche le va cayendo,\nLos pájaros van lle[G]gando, los árboles tienen [C] sueño,\nSus hojas ya se han can[F]sado de aguardar tanto el in[G]vierno,\nY yo sigo aquí a tu [F] lado y [G] hasta que [F] me lleve el [E] viento.\n\n[E] De luto se pone el [F] cielo que viene con nubes negras,\nSerá porque tiene [G] celos de que esta noche te [C] tenga,\nQué oscuro que se está ha[F]ciendo, échale leña a la ho[G]guera,\nLa hoguera de senti[F]mientos que arde si es[E]toy a tu vera.\n\n## Coro Final\n[E] Tu perfume es el veneno\n[F] Que contamina el aire que tu pelo corta,\n[G] Que me corta hasta el habla y el entendimiento\nPorque es la droga que [C] vuelve mi cabeza loca... [E]\n"
  },
  {
    "id": "tu-frialdad",
    "title": "Tu frialdad",
    "artist": "Triana",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock andaluz",
      "flamenco rock",
      "clásico"
    ],
    "file": "canciones/tu-frialdad.md",
    "content": "---\ntitle: \"Tu frialdad\"\nartist: \"Triana\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"rock andaluz\", \"flamenco rock\", \"clásico\"]\n---\n\n## Intro\n[Em] [Am] [Em] [B7] [Em]\n\n[Em] -Cada noche mi vida es [Am] para ti\n[Em] Como un juego cualquiera y nada más\nPorque a mí me atormenta en el [B7] alma tu frial[Em]dad\n[Em] -Yo quisiera saber si tu [Am] alma es igual\n[Em] A la de cualquier mujer\nPorque a mí me atormenta en el [B7] alma, tu frial[Em]dad\n[Em] -Y sueño con gran pa[Am]sión que vives para [Em] mí\nComo yo [B7] vivo niña por [Em] ti\n[Am] Nananá [Em] naná [B7] eh (ad li[Em]bitum)\n"
  },
  {
    "id": "tu-me-camelas",
    "title": "Tú me camelas",
    "artist": "Niña Pastori",
    "key": "E",
    "capo": 2,
    "tempo": 100,
    "tags": [
      "flamenco",
      "rumba",
      "español"
    ],
    "file": "canciones/tu-me-camelas.md",
    "content": "---\ntitle: \"Tú me camelas\"\nartist: \"Niña Pastori\"\nkey: \"E\"\ncapo: 2\ntempo: 100\ntags: [\"flamenco\", \"rumba\", \"español\"]\n---\n\n## Intro\n[E] [F] [G] [F] [E] (2)\n\n## Estribillo\n[E] Tú me camelas, [F] tú me camelas,\n[G] Me lo han dicho tus aca[F]ís,\nQue me lo han dicho, prima, tus aca[E]ís,\nTú me camelarás.\n[E] Tú me camelas, [F] tú me camelas,\n[G] Me lo han dicho tus aca[F]ís,\nQue me lo han dicho, prima, tus aca[E]ís,\nTú me camelarás.\n\n## Verso 1\n[E] Si te vas y me dejas [F] triste, si te [E] vas,\n[E] Si te vas, ¡ay qué sole[F]á! [E]\n[Am] Si no estás, el cielo no se pobla[G7]rá de estrellas,\nSi no es[F]tás, ¿por quién desper[E]tar?\n\n## Verso 2\n[E] Lleva mi niña un traje con sus volantes, [F] con sus vo[E]lantes,\nEl pelo negro al aire, negro aza[F]bache, negro aza[E]bache.\n[Am] Bésame, como las olas [G7] besan a la orilla,\n[F] Bésame, como besa la luna a la [E] mar.\n\n## Puente\n[B7] Con la mirada distante, [E] con la sonrisa pintá,\n[B7] Mi niña se echa pa'lante, [E]\n[Am] Sopa de estrellas, [G7] luz de coral,\n[F] Mi niña se hace gigante y juega la luna con la ciu[E]dad.\n\n## Estribillo Final\n[E] Tú me camelas, [F] tú me camelas,\n[G] Me lo han dicho tus aca[F]ís,\nQue me lo han dicho, prima, tus aca[E]ís,\nTú me camelarás.\n"
  },
  {
    "id": "tu-recuerdo-cantoral",
    "title": "Tu recuerdo",
    "artist": "Cantoral",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "folklore",
      "latino",
      "acústico"
    ],
    "file": "canciones/tu-recuerdo-cantoral.md",
    "content": "---\ntitle: \"Tu recuerdo\"\nartist: \"Cantoral\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"folklore\", \"latino\", \"acústico\"]\n---\n## Intro\n[Am] [G] [C] [E7] [Am]\n\n[Am] Así no quiero verte niña, a tus ojos aso[G]mar\nPor más que hoy no [C] puedo,\nHoy no puedo conso[E7]lar, conso[Am]lar\n[Am] Si tu vida fue mi vida, y tu vida no sé [G] qué,\nEl amor que tú me [C] diste,\nDe las manos se me [E7] fue, se me [Am] fue.\n"
  },
  {
    "id": "tu-recuerdo-ricky-martin",
    "title": "Tu recuerdo (Ricky Martin)",
    "artist": "Ricky Martin",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop latino",
      "balada",
      "acústico"
    ],
    "file": "canciones/tu-recuerdo-ricky-martin.md",
    "content": "---\ntitle: \"Tu recuerdo (Ricky Martin)\"\nartist: \"Ricky Martin\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"pop latino\", \"balada\", \"acústico\"]\n---\n\n## Intro\n[Dm] [C] [Gm] [Am] (4) [Dm]\n\n[Dm] Tu recuerdo [C] sigue aquí, (como un agua[Gm]cero, [Am] ay, pero a fuego lento)\n[Dm] Rompe [C] fuerte sobre [Gm] mí, [Am]\n[Dm] Quema y [C] moja por igual, (y ya no [Gm] sé lo que pen[Am]sar\n[Gm] Si tu recuerdo me hace bien o me hace [Am] mal) [Dm]\n\n[Dm] Un beso gris, [C] un beso blanco\n[Gm] Todo depende del lu[Am]gar\n[Dm] Que yo me fui, [C] eso está claro\n[Gm] Pero tu recuerdo no se [Am] va\n[Dm] Siento tus labios en las [C] noches de verano\n[Gm] Ahí están, cuidándome en mi sole[Am]dad\nPero a [Gm] veces me quieren ma[Am]tar [Dm]\n\n[Dm] Tu recuerdo [C] sigue aquí, (como un agua[Gm]cero, [Am] ay, pero a fuego lento)\n[Dm] Rompe [C] fuerte sobre [Gm] mí, [Am]\n[Dm] Quema y [C] moja por igual, (y ya no [Gm] sé lo que pen[Am]sar)\n[Gm] Si tu recuerdo me hace bien o me hace [Am] mal [Dm]\n\n[Dm] A veces gris, [C] a veces blanco\n[Gm] Todo depende del lu[Am]gar\n[Dm] Que tú te fuiste, [C] eso es pasado\n[Gm] Sé que te tengo que olvi[Am]dar\nPero [Dm] yo le puse una ve[C]lita a to' mis santos\n[Gm] Ahí está, pa' que pienses mucho en [Am] mí\nNo dejes de pensar en [Dm] mí\n\n[Dm] Tu recuerdo [C] sigue aquí, (como un agua[Gm]cero) [Am]\n[Dm] Rompe [C] fuerte sobre [Gm] mí, [Am]\n[Dm] Quema y [C] moja por igual, (ay, pero a fuego [Gm] lento y ya no sé lo que pen[Am]sar)\n[Gm] Si tu recuerdo me hace bien o me hace [Am] mal [Dm]\n\n[Gm] Piensa en mí\nPiensa, [Am] piensa\n¿Tú dónde es[Dm]tás?\n\n[Dm] Tu recuerdo [C] sigue aquí, [Gm] [Am]\n[Dm] Rompe [C] fuerte sobre [Gm] mí, [Am]\n[Dm] Quema y [C] moja por igual, (y ya no [Gm] sé lo que pen[Am]sar)\n[Gm] Si tu recuerdo me hace bien o me hace [Am] mal [Dm]\n\n[Dm] Tu recuerdo [C] sigue aquí, [Gm] [Am]\n[Dm] Rompe [C] fuerte sobre [Gm] mí [Am] [Dm]\n"
  },
  {
    "id": "tuna-compostelana",
    "title": "Tuna compostelana",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/tuna-compostelana.md",
    "content": "---\ntitle: \"Tuna compostelana\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[D]-[A]-[A]-[D] (bis) [D]-[A]-[D] (bis)\n[G]-[A]-[D]-[Bm]-[Em]-[A]-[D]-[D7] (bis)-[A7]\n[Dm] PASA LA TUNA EN [Gm] SANTIAGO\nCANTANDO MUY [Dm] QUEDO [A7] ROMANCES DE [Dm] AMOR.\nLUEGO LA NOCHE, EN SUS [Gm] ECOS,\nLOS LLEVA DE [C] RONDA POR TODO [F] BALCON.\nPERO ALLA EN EL [A7] TEMPLO DEL APOSTOL [Dm] SANTO\nUNA NIÑA [Gm] LLORA ANTE SU [Dm] PATRON.\nPORQUE LA [Gm] CAPA DEL TUNO QUE [Dm] ADORA\n## Verso 1\nLA7                                   REm(-RE7)(RE)\nNO LLEVA LA CINTA QUE ELLA LE BORDO (BIS).\nCUANDO LA TUNA TE DE [D] SERENATA,\nNO TE ENAMORES [D] [A] COMPOSTELANA;\nQUE CADA CINTA QUE ADORNA SU CAPA\nGUARDA UN [A] TROCITO DE [D7] [D] CORAZON.\nAY, [Bm] [D] [A] [G] TRALALA...\nNO TE [Em] ENAMORES, [D7] [D] [A] COMPOSTELANA;\n[G] Y DEJA LA [A] TUNA [Bm] [D] PASAR\nCON SU [D] [A] [Em] TRALALA...\n[Dm] HOY VA LA TUNA DE [Gm] GALA\nCANTANDO Y [Dm] TOCANDO LA [A7] MARCHA [Dm] NUPCIAL.\nSUENAN CAMPANAS DE [Gm] GLORIA\nQUE DEJAN [C] DESIERTA LA [F] UNIVERSIDAD.\nY ALLA EN EL [A7] TEMPLO DEL APOSTOL [Dm] SANTO\nCON [Gm] EL ESTUDIANTE HOY SE VA [Dm] A CASAR.\nLA GALLEGUIÑA, [Gm] MELOSA Y [Dm] CELOSA,\nLA7                               RE(-RE7)(RE)\nQUE OYENDO ESTA COPLA YA NO LLORARA (BIS).\nCUANDO LA [D] TUNA...\nAY, [Bm] [D] [A] [G] TRALALA.\n"
  },
  {
    "id": "turnedo",
    "title": "Turnedo",
    "artist": "Iván Ferreiro",
    "key": "A",
    "capo": 0,
    "tempo": 105,
    "tags": [
      "indie",
      "pop",
      "español",
      "2000s"
    ],
    "file": "canciones/turnedo.md",
    "content": "---\ntitle: \"Turnedo\"\nartist: \"Iván Ferreiro\"\nkey: \"A\"\ncapo: 0\ntempo: 105\ntags: [\"indie\", \"pop\", \"español\", \"2000s\"]\n---\n\n## Intro\n[A]\n\n## Verso 1\n[A] Desde aquí, desde mi casa, veo la playa vacía,\n[D] Ya lo estaba hace unos días, ahora está llena de lluvia.\n[A] Y tú ahí sigues sin paraguas, sin tu ropa, paseando,\n[D] Como una tarde de julio pero con frío y tronando.\n\n## Puente 1\n[E] ¿Se puede saber qué esperas? ¿Qué te mire y que te seque?\n[D] Que te vea y que me quede tomando la luna juntos,\n[Bm] La luna, tú y yo expectantes [C#m] a que pase algún cometa\n[D] O baje un platillo volante.\n\n## Verso 2\n[A] Y la playa llora y llora y desde mi casa grito\n[D] Que aunque pienso en abrazarte, que aunque pienso en ir contigo,\n[E] El doctor me recomienda que no me quite mi abrigo,\n[D] Que no esté ya más contigo [Bm] y yo no puedo ne[C#m]garme\nPues el [E] tipo soy yo mismo, estudié mientras dor[D]mías\nY aún repaso las lecciones una a una cada [A] día.\n\n## Verso 3\n[A] Yo no puedo aconsejarte, ya es muy duro lo que llevo,\n[D] Dejemos que corra el aire [A] y digámonos adiós.\n[A] Aunque siga suspirando por algo que no era cierto,\n[D] Me lo dicen en los bares, es algo que llevas dentro,\n[E] Que no dejas que te quieran, [D] sólo quieres que te abracen\n[Bm] Y publicas que no [C#m] tuve ni valor para que[D]darme.\nYo rompí todas tus fotos, [E] tú no dejas de llamarme...\n\n## Coro\n¿Quién no tiene el [D] valor para marcharse?\n¿Quién no tiene el [E] valor para marcharse?\n¿Quién no tiene el [D] valor para marcharse?\n¿Quién prefiere que[Bm]darse [C#m] y aguan[A]tar?\n"
  },
  {
    "id": "tus-ojos",
    "title": "Tus ojos",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/tus-ojos.md",
    "content": "---\ntitle: \"Tus ojos\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nTus ojos, que son mi alegría\ntus ojos, que son mi esperanza\npor ellos mi alma suspira\nen tierno arrullo, arrullo de amor\nSon noches de luna y jazmines\ny auroras de risa y de miel\nson cielos de estrellas y sol\nTus ojos, tus ojos de tierno mirar\n## Instrumental\nSon cielos de estrellas y sol\nTus ojos, tus ojos de tierno mirar\nTus ojos de tierno mirar\n"
  },
  {
    "id": "twist-and-shout",
    "title": "Twist and Shout",
    "artist": "The Beatles",
    "key": "D",
    "capo": 0,
    "tempo": 124,
    "tags": [
      "rock",
      "60s",
      "classic",
      "fácil",
      "fiesta"
    ],
    "file": "canciones/twist-and-shout.md",
    "content": "---\ntitle: \"Twist and Shout\"\nartist: \"The Beatles\"\nkey: \"D\"\ncapo: 0\ntempo: 124\ntags: [\"rock\", \"60s\", \"classic\", \"fácil\", \"fiesta\"]\n---\n\n// Tres acordes eternos de rock and roll: D - G - A\n\n## Intro\n[D] [G] [A]\n[D] [G] [A]\n\n## Verso 1\nWell, [D] shake it up, [G] baby, now ([A] shake it up, baby)\n[D] Twist and [G] shout ([A] twist and shout)\nC'mon, [D] c'mon, c'mon, c'mon, [G] baby, now ([A] c'mon, baby)\nCome on and [D] work it on [G] out ([A] work it on out)\n\n## Verso 2\nWell, [D] work it on [G] out, honey ([A] work it on out)\nYou know you [D] look so [G] good ([A] look so good)\nYou know you [D] got me [G] goin' now ([A] got me goin')\nJust like I [D] knew you [G] would ([A] like I knew you would)\n\n## Coro\nWell, [D] shake it up, [G] baby, now ([A] shake it up, baby)\n[D] Twist and [G] shout ([A] twist and shout)\nC'mon, [D] c'mon, c'mon, c'mon, [G] baby, now ([A] c'mon, baby)\nCome on and [D] work it on [G] out ([A] work it on out)\n\n## Puente (Ahhh... Ahhh...)\n[A] Ah... ah... [A7] ah... ah... [A] WAAAAAH!\n\n## Coro Final\nWell, [D] shake it up, [G] baby, now ([A] shake it up, baby)\n[D] Twist and [G] shout ([A] twist and shout)\nC'mon, [D] c'mon, c'mon, c'mon, [G] baby, now ([A] c'mon, baby)\nCome on and [D] work it on [G] out ([A] work it on out)\n[D] Shake it, shake it, [G] shake it, baby, [A] now\n[D] Shake it, shake it, [G] shake it, baby, [A] now\n[D] Shake it, shake it, [G] shake it, baby, [A] now... [D]\n"
  },
  {
    "id": "uber-den-wolken",
    "title": "Über den Wolken",
    "artist": "Reinhard Mey",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "alemán",
      "canción de autor",
      "folk",
      "70s"
    ],
    "file": "canciones/uber-den-wolken.md",
    "content": "---\ntitle: \"Über den Wolken\"\nartist: \"Reinhard Mey\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"alemán\", \"canción de autor\", \"folk\", \"70s\"]\n---\n\n## Verso 1\n[G] [Am] [D] [G] (4)\nWind Nord/Ost Startbahn null drei\nBis hier hör' ich die Motoren\nWie ein Pfeil zieht sie vorbei\nUnd es dröhnt in meinen Ohren\nUnd der nasse Asphalt bebt\nWie ein Schleierstaub der Regen\nBis sie abhebt und sie schwebt\nDer Sonne entgegen\n\n[G]              [C]\nÜber den Wolken\n[D]                                          [G]\nMuss die Freiheit wohl grenzenlos sein\n[Em]                           [Am]\nAlle Ängste, alle Sorgen, sagt man\n[D]                                    [G]\nBlieben darunter verborgen und dann\n[C]                                               [G]\nWürde, was uns groß und wichtig erscheint\n[D]                                      [G]\nPlötzlich nichtig und klein\n\n[G] [Am] [D] [G] (4)\nIch seh' ihr noch lange nach\nSeh' sie die Wolken erklimmen\nBis die Lichter nach und nach\nGanz im Regengrau verschwimmen\nMeine Augen haben schon\nJenen winzigen Punkt verloren\nNur von fern klingt monoton\nDas Summen der Motoren\n"
  },
  {
    "id": "un-ano-de-amor",
    "title": "Un año de amor",
    "artist": "Luz Casal",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "balada",
      "almodóvar",
      "español"
    ],
    "file": "canciones/un-ano-de-amor.md",
    "content": "---\ntitle: \"Un año de amor\"\nartist: \"Luz Casal\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"balada\", \"almodóvar\", \"español\"]\n---\n\n## Intro\n[Am] [Dm] [G7] [C] [E]\n[Am] [Dm] [Am] [B7] [F7] [E]\n\n## Verso 1\n[Am] Lo nuestro se acabó [Dm] y te arrepentirás\n[G7] De haberle puesto fin [C] a un año de [E] amor.\n[Am] Si ahora tú te vas, [Dm] pronto descubrirás\n[Am] Que los días son e[B7]ternos y va[F7]cíos sin [E] mí.\n\n## Coro\n[Am] Y de noche, [Dm] y de noche por no [F7] sentirte [E] solo,\n[Am] Recordarás nuestros [Dm] días felices,\n[E] Recordarás el sa[Am]bor de mis besos\nY entenderás en un [Dm] solo momento\n[E] Qué significa un [Am] año de amor. (2)\n\n## Verso 2\n[Am] Te has parado a pensar [Dm] lo que sucederá,\n[G7] Todo lo que perdemos [C] y lo que sufri[E]rás.\n[Am] Si ahora tú te vas, [Dm] no recuperarás\n[Am] Los momentos fe[B7]lices que te [F7] hice vi[E]vir.\n\n## Coro Final\n[Am] Y de noche, [Dm] y de noche por no [F7] sentirte [E] solo,\n[Am] Recordarás nuestros [Dm] días felices,\n[E] Recordarás el sa[Am]bor de mis besos\nY entenderás en un [Dm] solo momento\n[E] Qué significa un [Am] año de amor.\nY entenderás en un [Dm] solo momento\n[E] Qué significa un [Am] año de amor.\n"
  },
  {
    "id": "un-ano-mas",
    "title": "Un año más",
    "artist": "Mecano",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "nochevieja",
      "clásico"
    ],
    "file": "canciones/un-ano-mas.md",
    "content": "---\ntitle: \"Un año más\"\nartist: \"Mecano\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"nochevieja\", \"clásico\"]\n---\n## Intro\n[C] [G] / [Am] [G] [F] / [C] [Dm] [G] (2)\n\n[C] En la puerta del [G] sol, como el año que fue\n[Am] Otra vez el cham[G]pán y las [F] uvas y el alquitrán,\nDe al[C]fombra es[Dm]tán [G]\n[C] Los petardos que [G] borran sonidos de ayer\n[Am] Y acaloran el [G] ánimo [F] para aceptar\nQue ya pa[C]só uno [Dm] más. [G]\n\nY en el re[E]loj de an[F]taño como de [G] año en año,\nCinco mi[C]nutos [F] más de la [G] cuenta a[C]trás\nHacemos el ba[E]lance de lo [F] bueno y [G] malo,\nCinco mi[C]nutos [F] antes de la [G] cuenta a[C]trás\n\n[C] Marineros, sol[G]dados, solteros, casados,\nA[Am]mantes, an[G]dantes [F]\nY alguno que otro cura despis[C]tao [Dm] [G]\n[C] Entre gritos y [G] pitos los españo[G]litos,\nE[Am]normes, ba[G]jitos, ha[F]cemos por una vez,\nAlgo a la [C] vez. [Dm] [G]\n\nY en el re[E]loj de an[F]taño como de [G] año en año,\nCinco mi[C]nutos [F] más de la [G] cuenta a[C]trás\nHacemos el ba[E]lance de lo [F] bueno y [G] malo,\nCinco mi[C]nutos [F] antes de la [G] cuenta a[C]trás\n\nY [E] aunque para las [F] uvas hay al[G]gunos nuevos\nA los [C] que ya no es[F]tán echare[G]mos de me[C]nos\nY a [E] ver si espabi[F]lamos los que es[G]tamos vivos\nY en el [C] año que [F] viene nos [G] reí[C]mos.\n\n[C] Uno, dos, tres y [G] cuatro y empieza otra vez,\nQue en la [Am] 5ª es la [G] una y la [F] 6ª es la dos y así\nEl [C] siete es [Dm] tres. [G]\n[C] Y decimos a[G]diós y pedimos a Dios\nQue en el [Am] año que [G] viene a [F] ver si en vez\nDe un mi[C]llón pueden [Dm] ser [G] dos\n\n[C] En la puerta del [G] sol, como el año que fue\n[Am] Otra vez el cham[G]pán y las [F] uvas y el alquitrán,\nDe al[C]fombra es[Dm]tán… [G]\n\n[C] [G] / [Am] [G] [F] / [C] [Dm] [G]\n"
  },
  {
    "id": "un-beso-y-una-flor",
    "title": "Un beso y una flor",
    "artist": "Nino Bravo",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "clásico",
      "balada",
      "español",
      "70s"
    ],
    "file": "canciones/un-beso-y-una-flor.md",
    "content": "---\ntitle: \"Un beso y una flor\"\nartist: \"Nino Bravo\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"clásico\", \"balada\", \"español\", \"70s\"]\n---\n\n## Intro\n[F] [C] / [F] [Em] [Am] / [F] [Dm] [D7] [G7]\n\n[C] Dejaré mi [F] tierra por [C] ti, dejaré mis [Em] campos y me i[Am]ré, lejos de a[C]quí.\n[C] Cruzaré llo[F]rando el jar[C]dín y con tus re[Em]cuerdos parti[Am]ré, lejos de a[C]quí [C7]\n\n[F] De día viviré pensando en tu son[C]risa, [F] de noche las estrellas me acompa[C]ñarán,\n[F] Serás como una [Em] luz que alumbra mi ca[Am]mino, me [F] voy, pero te [Dm] juro que ma[D7]ñana volve[G7]ré\n\n[C] Al par[G]tir un [Am] beso y una [C] flor, un te [F] quiero, una caricia y un a[C]diós,\n[Am] - Es ligero equi[Em]paje para tan [F] largo viaje, las [G7] penas pesan en el cora[C]zón. [F] [G7]\n\n[C] Más a[G]llá del [Am] mar habrá un lu[C]gar donde el [F] sol cada mañana brille [C] más,\n[Am] Forjarán mi des[Em]tino las piedras [F] del camino, lo [G7] que nos es querido siempre queda a[C]trás. [F] [G] [C]\n\n[C] Buscaré un ho[F]gar para [C] ti donde el cielo se [Em] une con el [Am] mar, lejos de a[C]quí.\n[C] Con mis manos [F] y con tu a[C]mor lograré encon[Em]trar otra ilu[Am]sión, lejos de a[C]quí [C7]\n\n[F] De día viviré pensando en tu son[C]risa, [F] de noche las estrellas me acompa[C]ñarán,\n[F] Serás como una [Em] luz que alumbra mi ca[Am]mino, me [F] voy, pero te [Dm] juro que ma[D7]ñana volve[G7]ré\n\n[C] Al par[G]tir un [Am] beso y una [C] flor, un te [F] quiero, una caricia y un a[C]diós,\n[Am] - Es ligero equi[Em]paje para tan [F] largo viaje, las [G7] penas pesan en el cora[C]zón. [F] [G7]\n\n[C] Más a[G]llá del [Am] mar habrá un lu[C]gar donde el [F] sol cada mañana brille [C] más,\n[Am] Forjarán mi des[Em]tino las piedras [F] del camino, lo [G7] que nos es querido siempre queda a[C]trás. [F] [G] [C]\n"
  },
  {
    "id": "un-par-de-palabras",
    "title": "Un par de palabras",
    "artist": "Hombres G",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop rock",
      "80s",
      "español"
    ],
    "file": "canciones/un-par-de-palabras.md",
    "content": "---\ntitle: \"Un par de palabras\"\nartist: \"Hombres G\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"pop rock\", \"80s\", \"español\"]\n---\n## Intro\n[Em] [C] [G] [D] / [Em] [C] [G]\n\n[Em] Sé que no [C] quieres ni escu[G]charme, [D]\n[Em] Sé que ya [C] todo termi[G]nó, [D]\n[Am] Yo no quiero hablarte,\n[C] Quiero escribirte una can[D]ción\n\n[Em] Y entonces ten[C]drás que escu[G]charme, [D]\n[Em] Y por la [C] radio oirás mi [G] voz, [D]\n[Am] Intentaré tocarte [C] tu pequeño cora[D]zón.\n\n[C] Y una lágrima [D] tuya [G] mojará este pa[Em]pel\n[C] Solo un par de pa[D]labras te di[G]ré\n\n[Em] Y me odiarás [C] cuando me [G] veas, [D]\n[Em] Y ni si[C]quiera me mira[G]rás, [D]\n[Am] Probablemente te reirás,\n[C] Siempre te ha gustado interpre[D]tar\n[Em] pero la pe[C]lícula termi[G]nó, [D]\n[Em] Y ya sólo se [C] oye mi can[G]ción, [D]\n[Am] Frase tras frase,\n[C] Va perforando tu cora[D]zón\n\n[C] Y sabrás que te [D] quiero,\n[G] y que siempre te que[Em]rré\n[C] Solo un par de pa[D]labras te di[G]ré\n\n[C] Solo un par de pa[D]labras, [G] solo un par de pa[Em]labras,\n[C] solo un par de palabras [D] te di[G]ré\n\n[C] [D] [G]\n[C] Te [D] quie[G]ro...\n"
  },
  {
    "id": "un-sorbito-de-champan",
    "title": "Un sorbito de champán",
    "artist": "Los Brincos",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "60s",
      "español"
    ],
    "file": "canciones/un-sorbito-de-champan.md",
    "content": "---\ntitle: \"Un sorbito de champán\"\nartist: \"Los Brincos\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"60s\", \"español\"]\n---\n\n## Intro\n[C] [F] [Dm] [G7]\n\n## Verso 1\n[C] Nunca te po[F]dré olvidar,\n[Dm] Porque me ense[G7]ñaste a amar,\n[C] Con un sor[F]bito de champán,\n[Dm] Brindando [G7] por el nuevo a[C]mor.\nLa suave [F] luz de aquel rincón\n[Dm] Hizo la[G7]tir mi cora[C]zón.\n\n## Verso 2\n[C] Es tan fá[F]cil recordar,\n[Dm] Siempre que [G7] vuelvo a brindar,\n[C] Con un sor[F]bito de champán,\n[Dm] Brindando [G7] por el nuevo a[C]mor.\n\n## Puente\n[Am] Y entonces [Em] fue,\n[F] Cuando te be[G]sé.\n[Am] De tu mi[Em]rar,\n[F] Yo me enamo[G]ré.\n\n## Coro\n[C] Con un sor[F]bito de champán,\n[Dm] Brindando [G7] por el nuevo a[C]mor.\nLa suave [F] luz de aquel rincón\n[Dm] Hizo la[G7]tir mi cora[C]zón.\n\n## Puente\n[Am] Y entonces [Em] fue,\n[F] Cuando te be[G]sé.\n[Am] De tu mi[Em]rar,\n[F] Yo me enamo[G]ré.\n\n## Coro Final\n[C] Con un sor[F]bito de champán,\n[Dm] Brindando [G7] por el nuevo a[C]mor.\nLa suave [F] luz de aquel rincón\n[Dm] Hizo la[G7]tir mi cora[C]zón.\n"
  },
  {
    "id": "un-velero-llamado-libertad",
    "title": "Un velero llamado libertad",
    "artist": "José Luis Perales",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "clásico",
      "balada",
      "español",
      "70s"
    ],
    "file": "canciones/un-velero-llamado-libertad.md",
    "content": "---\ntitle: \"Un velero llamado libertad\"\nartist: \"José Luis Perales\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"clásico\", \"balada\", \"español\", \"70s\"]\n---\n\n## Intro\n[C] [Em] [F] [Am] [G] [F] [C] [F] [G] [C] (2)\n\n## Verso 1\n[C] Ayer se fue, tomó sus [Em] cosas y se [F] puso a nave[Am]gar,\nUna ca[G]misa, un pantalón vaquero y [F] una can[C]ción: ¿Dónde i[F]rá?, ¿dón[G]de i[C]rá?\nSe despidió, y deci[Em]dió batirse en [F] duelo con el [Am] mar,\nY reco[G]rrer el mundo en su velero, [F] y nave[C]gar, y nave[F]gar... [G] Y nave[C]gar.\n\n## Coro\nY se mar[Em]chó, y a su [Am] barco le lla[C]mó \"Libertad\",\nY en el [G] cielo descubrió [C] gavi[G]otas, [F] y pintó estelas [C] en el [G] mar. [C] (2)\n\n## Verso 2\nSu [C] corazón buscó una [Em] forma dife[F]rente de vi[Am]vir,\nPero las [G] olas le gritaron: \"Vete [F] con los de[C]más\", con los de[F]más... [G] Con los de[C]más.\nY se dur[Em]mió, y la [Am] noche le gri[C]tó: \"¿Dónde vas?\"\nY en sus [G] sueños dibujó [C] gavi[G]otas, [F] y pensó: \"Hoy debo [C] regre[G]sar\". [C]\n\n## Verso 3\nY regre[Em]só, y una [Am] voz le pregun[C]tó: \"¿Cómo estás?\"\nY al mi[G]rarla descubrió [C] unos [G] ojos [F] azules [C] como el [G] mar. [C] (2)\n\n## Coro Final\nY se mar[Em]chó, y a su [Am] barco le lla[C]mó \"Libertad\",\nY en el [G] cielo descubrió [C] gavi[G]otas, [F] y pintó estelas [C] en el [G] mar. [C]\n"
  },
  {
    "id": "una-rosa-es-una-rosa",
    "title": "Una rosa es una rosa",
    "artist": "Mecano",
    "key": "G",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "rumba",
      "español",
      "90s"
    ],
    "file": "canciones/una-rosa-es-una-rosa.md",
    "content": "---\ntitle: \"Una rosa es una rosa\"\nartist: \"Mecano\"\nkey: \"G\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"rumba\", \"español\", \"90s\"]\n---\n\n## Intro\n[G] [D] [Em] [Bm] [C] [B7] [C] [D7] (2)\n\n## Verso 1\n[G] Es por culpa [D] de una hembra, [Em] que me estoy vol[Bm]viendo loco,\n[C] No puedo vi[B7]vir sin ella, [C] pero con ella tam[D7]poco. [B7]\n[G] Y si de este [D] mal de amores [Em] yo me fuera [Bm] pa' la tumba,\n[C] A mí no me man[B7]déis flores, [C] y como dice esta [D7] rumba: [B7]\n\n## Coro\n[Em] Quise cortar la flor más tierna del rosal, [D] pensando que de amor no me podría pinchar,\n[C] Y mientras me pinchaba me enseñó una cosa: [B7] que una rosa es una rosa es una rosa. (2)\n[Em] Y cuando abrí la mano y la dejé caer, [D] rompieron a sangrar las llagas en mi piel,\n[C] Y con sus pétalos me la curó mimosa: [B7] que una rosa es una rosa es una rosa.\n\n## Verso 2\n[G] Pero cuanto [D] más me cura, [Em] al ratito [Bm] más me escuece,\n[C] Porque amar es [B7] el empiece [C] de la palabra amar[D7]gura. [B7]\n[G] Una mentira [D] y un credo [Em] en cada espina [Bm] del tallo,\n[C] Injertándose [B7] en los dedos, [C] una rosa es un ro[D7]sario. [B7]\n\n## Coro Final\n[Em] Quise cortar la flor más tierna del rosal, [D] pensando que de amor no me podría pinchar,\n[C] Y mientras me pinchaba me enseñó una cosa: [B7] que una rosa es una rosa es una rosa.\n[Em] Y cuando abrí la mano y la dejé caer, [D] rompieron a sangrar las llagas en mi piel,\n[C] Y con sus pétalos me la curó mimosa: [B7] que una rosa es una rosa es una rosa.\n"
  },
  {
    "id": "vagabundo",
    "title": "Vagabundo",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "Gm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/vagabundo.md",
    "content": "---\ntitle: \"Vagabundo\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"Gm\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[Gm]-[C7]-[F]-[A#7]-[A7]-[Dm]-RE7(BIS)\nQUE [Dm] IMPORTA SABER QUIEN [Gm] SOY\nNI DE DONDE [A] VENGO NI POR DONDE [Dm] VOY\nLO QUE YO [D7] QUIERO SON TUS LINDOS [Gm] OJOS [C] MORENA\nTAN LLENOS DE [F] AMOR\nEL [A#] SOL BRILLA EN LO [A] INFINITO\nY EL [A#] MUNDO TAN [A] PEQUEÑITO\nQUE [Gm] IMPORTA SABER [C7] QUIEN [F] SOY\n[A#] NI DE DONDE [A] VENGO NI POR DONDE [D7] [Dm] VOY\nYO SOLO [Gm] QUIERO QUE ME DES [C7] TU [F] AMOR\nQUE ME [A#] DA LA [A] VIDA QUE ME DA EL [Dm] CALOR\n[Gm]-[C7]-[F]-[A#7]-[A7]-[Dm]-RE7(BIS)\nTU ME [Gm] DESPRECIAS POR SER [A7] VAGABUNDO\nY MI [D7] DESTINO ES [A7] VIVIR [Dm] ASI\nSI VAGABUNDO ES EL PROPIO [C] MUNDO\nQUE VA [A#] GIRANDO EN UN CIELO [A] AZUL\n## Verso 1\nQUE IMPORTA...\n[Gm]-[C7]-[F]-[A#7]-[A7]-[Dm]-RE7(BIS)\nTU ME DESPRECIAS...\nQUE [Gm] IMPORTA [C7] SABER QUIEN [F] SOY [A#] NI DE DONDE [A] VENGO NI POR [G] [Dm] DONDE [D] VOY\n"
  },
  {
    "id": "valencia",
    "title": "Valencia",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/valencia.md",
    "content": "---\ntitle: \"Valencia\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Intro\n[C] [G7] [C]\n\n## Verso 1\nVa[C]lencia, es la tierra de las [G7] flores,\nde la luz y del a[C]mor;\nVa[C]lencia, tus mujeres todas [G7] tienen\nde las rosas el co[C]lor.\n\n## Coro\nVa[C]lencia, al sentir cómo te [F] cantan\nmis can[G7]ciones con a[C]mor,\nel [G7] alma se me enciende y se me en[C]canta\ncon la [G7] gloria de tu [C] sol.\n"
  },
  {
    "id": "valerie",
    "title": "Valerie",
    "artist": "Amy Winehouse",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "soul",
      "pop",
      "2000s",
      "inglés"
    ],
    "file": "canciones/valerie.md",
    "content": "---\ntitle: \"Valerie\"\nartist: \"Amy Winehouse\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"soul\", \"pop\", \"2000s\", \"inglés\"]\n---\n\n## Intro\n[D] [Em] (2)\n\n## Verso 1\n[D] Well sometimes I go out by myself\nAnd I [Em] look across the water\nAnd I [D] think of all the things, what you're doing\nAnd in my [Em] head I paint a picture\n\n'Cause [G] since I've come on home,\nWell my [F#m] body's been a mess\nAnd I've [G] missed your ginger hair\nAnd the [F#m] way you like to dress\n[G] Won't you come on over\n[F#m] Stop making a fool out of me\nWhy don't you [A] come on over, [D] Valerie?\n[D] Valerie? [Em] Valerie? [D] Valerie? [Em]\n\n[D] Did you have to go to jail,\nPut your [Em] house up on for sale, did you get a good lawyer?\n[D] I hope you didn't catch a tan,\nI hope you'll [Em] find the right man who'll fix it for ya\n[D] And are you shoppin' anywhere,\nChanged the [Em] color of your hair, are you busy?\n[D] And did you have to pay the fine\nYou were [Em] dodging all the time, are you still dizzy?\n\n'Cause [G] since I've come on home,\nWell my [F#m] body's been a mess\nAnd I've [G] missed your ginger hair\nAnd the [F#m] way you like to dress\n[G] Won't you come on over\n[F#m] Stop making a fool out of me\nWhy don't you [A] come on over, [D] Valerie? [Em] (4)\n\n[D] Well sometimes I go out by myself\nAnd I [Em] look across the water\nAnd I [D] think of all the things, what you're doing\nAnd in my [Em] head I paint a picture\n\n'Cause [G] since I've come on home,\nWell my [F#m] body's been a mess\nAnd I've [G] missed your ginger hair\nAnd the [F#m] way you like to dress\n[G] Won't you come on over\n[F#m] Stop making a fool out of me\nWhy don't you [A] come on over, [D] Valerie? [Em] (4)\n\n[D] Oh Valerie? [Em] Valerie? [D] Valerie? [Em]\nWhy don't you [A] come on over [Em] Valerie? [D]\n"
  },
  {
    "id": "vampiro",
    "title": "Vampiro",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/vampiro.md",
    "content": "---\ntitle: \"Vampiro\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n[D]-[D7]-[G]-[Gm]-[D]-[A]-[D] [D7] (BI\n[A]-[D] (bis)-[Dm]-[Dm]-[Dm]-[Dm]\nSI ESTA NOCHE, FACIENDO [Dm] UN FRIO QUE PE\nME CONTEMPLAS VESTIDO DE [A] VAMPIRO,\n## Verso 1\nNO TE CREAS QUE COBRO ALGUNA PELA\nLO QUE PASA ES QUE POR TU AMOR [Dm] SUSPIRO\nSI ESTA NOCHE ESTUDIANDO ME ENCONTRABA,\nL\nCUAL GALLINA EMPOLLABA LA LECCION;\nSI PENSABA QUE YA NO TE ACORDABAS\nDE AQUEL TUNO QUE UN DIA TE [D] RONDO\nPUESTO DE CUERVO Y COGIENDO EL INSTRUME\nDEJANDO LIBROS, [D7] APUNTES Y [G] DEMAS,\nHEMOS VENIDO A DARTE [D] TORMENTO\n[A7]\nY A VER UN MOMENTO [D7] LO BUENA QUE EST\nPUES NO TE [Gm] CREAS QUE SOMOS [D] CARADUR\nQUE SOMOS DE LA [A7] TUNA, ¡NO FALTARIA MA\n[A]-[D] (bis)-[D]-[D]-[D]-[D]\nABRE TU CORAZON, MIRA [D] CON QUE PASIO\nTE ESTOY CANTANDO, CANTANDO, CANTAN\nVAMPIRO\nS))\n[A],\n7\nMIRA CON QUE CALOR, MIRA CON QUE VALOR\n;                                                                  RE\nTE ESTOY TOCANDO, TOCANDO, TOCANDO.\n.\nCON TODA LA ILUSION ABRENOS EL PORTON,\nQUIERO BESARTE [D7] COMO NADIE HIZO [G] JAMAS;\n[D] [Gm] A7\nMIRA QUE TUNA SOLAMENTE HAY UNA\nY COMO ESTA [A] TUNA NO HAY NINGUNA [D7] [D] IGUAL.\n.                     SOLm                                  RE\nMIRA QUE TUNA SOLAMENTE HAY UNA\nNTO,Y DESPUES DE LA UNA NOS VAMOS A [D] ACOSTAR.\nm\n[D] [A] CON TODA [D] LA [D] [A] [D] [D] [D] [D] ILUSION...\n[Dm]-\nMIRA QUE [Gm] TUNA...\nAS.\nAS,[A]-[D] (bis)-[D]-[D]-[D]-[D]\n[D] MIRA QUE TUNA SOLAMENTE HAY UNA (A CAPPELLA)\nS!\n-[D]\n(10 (veces)\nY COMO ESTA TUNA NO HAY NINGUNA IGUAL. (A\nCAPPELLA)\nMIRA QUE [Gm] TUNA SOLAMENTE HAY [D] UNA\nN\n[A] Y DESPUES DE LA [A] UNA\nDO;\nNOS VAMOS A ACOSTAR. (AD [D] [A] LIBITUM) ( A [D] [D] [D] [D] CAPPELLA)\n"
  },
  {
    "id": "varna",
    "title": "Varna (Варна)",
    "artist": "Tuturutka",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "búlgaro",
      "pop",
      "2020s"
    ],
    "file": "canciones/varna.md",
    "content": "---\ntitle: \"Varna (Варна)\"\nartist: \"Tuturutka\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"búlgaro\", \"pop\", \"2020s\"]\n---\n\n## Verso 1\n[Em]                                               [Am]\n> A.C.\nЗалезът гори, във сърцето, нощ се спуска над морето,\n[C]               [D]                       [B7]\nВ жилите кръвта лудува, а в очите гларус плува.\n[Em]                                          [Am]\nКотва пусна ми в душата, сякъш беше във водата,\n[Em]                                [B7]                                        [E]\nВ този град, изпълнен с мъка, по настъпваща разлъка, с летните, горещи дни.\n\n[E]                        [B7]                       [E]\nВарна, морето, сините вълни, вятърът в косите, голите жени!\n[B7]                                                               [E]\nВъв Варна живота кипи чак до зори, а къпе се луната във, морските води!\n\n[Em]                     [Am]\nУтрото в мъгла се ражда, гларус с писък се обажда,\n[C]          [D]                           [B7]\nСтар рибарс лула в устата, хвърля мрежа във водата.\n[Em]                                           [Am]\nОт небето блика лава, слънцето пак се прозява,\n[Em]                                  [B7]                                          [E]\nУморени са вълните, уморени са и дните, дългите, горещи дни.\n\n[E]                        [B7]                       [E]\nВарна, морето, сините вълни, вятърът в косите, голите жени!\n[B7]                                                               [E]\nВъв Варна живота, кипи чак до зори, а къпе се луната във, морските води!\n[E]                  [B7]                                 [E]\nVarna, moreto, sinite bǎlni, biatǎrǎt f kosite, gólite zhení\n[B7]                                                         [E]\nVǎv Varna zhivota, kipí chak do zorí, a kǎpe se lunata vǎv morskite vodí!\n"
  },
  {
    "id": "vem-kan-segla-forutan-vind",
    "title": "Vem kan segla förutan vind",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "sueco",
      "folk",
      "tradicional"
    ],
    "file": "canciones/vem-kan-segla-forutan-vind.md",
    "content": "---\ntitle: \"Vem kan segla förutan vind\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"sueco\", \"folk\", \"tradicional\"]\n---\n\n## Verso 1\n[Am] [Am7] [Dm] [Am] / [Dm] [Am] [E7] [Am]\nVem kan segla förutan vind\nVem kan ro utan åror\n/:Vem kan skiljas från vännen sin\nUtan att fälla tårar:/\n[Am] [Am7] [Dm] [Am] / [Dm] [Am] [E7] [Am]\nJag kan segla förutan vind\nJag kan ro utan åror\n//: Men ej skiljas från vännen min\nUtan att fälla tårar:// u/y/ ; å/o/; ski /sh/; ro /ru/\n"
  },
  {
    "id": "verde-campina",
    "title": "Verde campiña",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/verde-campina.md",
    "content": "---\ntitle: \"Verde campiña\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Estribillo\nVerde campiña, dormida al sol.\nVerde esperanza, ¿ que fue de nuestro amor ?.\nEl valle umbrío, ya el cielo no es azul.\nLa flor se muere porqué me fuiste tú.\nTodo lo llenan tu ausencia y mi amor.\nCuando cruelmente dijiste adiós\ny el verde valle sin alma apareció\nde los zarzales el trigo se quebró\ny de los ríos, la cantarina voz.\nSolo se oía llorar mi dolor.\n## Estribillo\nNo quiero amor saber a donde vas\nni si me quiere ni si me olvidaras\nquiero no mas seguir pensando en ti\ny pensar que un dia volverás a mi\ntodo lo llena tu ausencia y mi amor\nVIOLETAS IMPERIALES\n"
  },
  {
    "id": "verde-que-te-quiero-verde",
    "title": "Verde que te quiero verde",
    "artist": "Manzanita",
    "key": "Em",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rumba",
      "flamenco",
      "español"
    ],
    "file": "canciones/verde-que-te-quiero-verde.md",
    "content": "---\ntitle: \"Verde que te quiero verde\"\nartist: \"Manzanita\"\nkey: \"Em\"\ncapo: 0\ntempo: 100\ntags: [\"rumba\", \"flamenco\", \"español\"]\n---\n\n## Intro\n[Em] [E7] [Am] [D7] [G] / [C] [B7] [Em] (3)\n\n[Em] Verde que te quiero [E7] verde,\n[Am] Verde viento, verdes ramas\nEl [D7] barco sobre la mar,\nEl ca[G]ballo en la mon[C]taña [B7] [Em]\n\nVerde, [B7] que yo te quiero verde, [Em] sí, sí\nYo te quiero [B7] verde ay, [Em] ay\nYo a ti te quiero, [B7] verde [Em]\n\n[Em] Con la sombra en la cin[E7]tura,\n[Am] Ella sueña en su baranda\n[D7] Verdes ojos, negro pelo,\n[G] Su cuerpo de fría [C] plata [B7] [Em]\n\nVerde, [B7] que yo te quiero verde, [Em] sí, sí\n\n[Em] Compadre quiero cam[E7]biar\n[Am] Mi caballo por tu casa,\n[D7] Mi montura por tu espejo,\n[G] Mi cuchillo por tu [C] manta [B7] [Em]\n\nVerde, [B7] que yo te quiero verde, [Em] sí, sí\n\n[Em] Compadre vengo san[E7]grando\n[Am] Desde los puertos de cabra\n[D7] Y si yo fuera mocito,\n[G] Este trato lo ce[C]rraba [B7] [Em]\n\nVerde, [B7] que yo te quiero verde, [Em] sí, sí\n\n[Em] Compadre dónde está [E7] dime,\n[Am] Dónde está esta niña amarga\n[D7] Cuántas veces la esperé,\n[G] Cuántas veces la espe[C]raba. [B7] [Em]\n\nVerde, [B7] que yo te quiero verde, [Em] sí, sí\n\n[Em] Compadre quiero mo[E7]rir\n[Am] Decentemente en mi cama\n[D7] De acero, si puede ser,\n[G] Con las sábanas de Ho[C]landa. [B7] [Em]\n\nVerde, [B7] que yo te quiero verde, [Em] sí, sí\n\n[Em] Verde que te quiero [E7] verde,\n[Am] Verde viento, verdes ramas\nEl [D7] barco sobre la mar,\nEl ca[G]ballo en la mon[C]taña [B7] [Em]\n"
  },
  {
    "id": "vesoul",
    "title": "Vesoul",
    "artist": "Jacques Brel",
    "key": "Dm",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "francés",
      "chanson",
      "clásico",
      "60s"
    ],
    "file": "canciones/vesoul.md",
    "content": "---\ntitle: \"Vesoul\"\nartist: \"Jacques Brel\"\nkey: \"Dm\"\ncapo: 0\ntempo: 100\ntags: [\"francés\", \"chanson\", \"clásico\", \"60s\"]\n---\n\n## Verso 1\n[Am7]                      [Em7]                   [Am7]\nT'as voulu voir Vierzon et on a vu Vierzon\nT'as voulu voir Vesoul et on a vu Vesoul\nT'as voulu voir Honfleur et on a vu Honfleur\nT'as voulu voir Hambourg et on a vu Hambourg\nJ'ai voulu voir Anvers, on a revu Hambourg\nJ'ai voulu voir ta soeur et on a vu ta mère, comme toujours.\n\nT'as plus aimé Vierzon, on a quitté Vierzon\nT'as plus aimé Vesoul, on a quitté Vesoul\nT'as plus aimé Honfleur, on a quitté Honfleur\nT'as plus aimé Hambourg, on a quitté Hambourg\nT'as voulu voir Anvers, on a vu qu'ses faubourgs\nT'as plus aimé ta mère, on a quitté ta soeur, comme toujours.\n\n[A7]          [Dm] [G7]                    [C]    [A7]                [Dm] [G7]                [C]\nMais, je te le dis, je n'irai pas plus loin, mais je te préviens, j'irai pas а Paris\n[D]                          [E7]      [D]                 [E7]         [D]          [E7]         [D]            [E7]\nD'ailleurs, j'ai horreur de tous les flonflons de la valse musette et de l'accordéon\n\nT'as voulu voir Paris et on a vu Paris\nT'as voulu voir Dutronc et on a vu Dutronc\nJ'ai voulu voir ta soeur, j'ai vu l'Mont Valérien\nT'as voulu voir Hortense, elle était dans l'Cantal\nJe voulais voir Byzance et on a vu Pigalle\nА la gare St-Lazare, j'ai vu \"Les Fleurs du Mal\", par hasard\n\nT'as plus aimé Paris, on a quitté Paris\nT'as plus aimé Dutronc, on a quitté Dutronc\nMaintenant, j'confonds ta soeur et le Mont Valérien\nDe c'que je sais d'Hortense, j'irai plus dans l'Cantal\nEt tant pis pour Byzance puisque que j'ai vu Pigalle\nEt la gare St-Lazare, c'est cher et ça fait mal, au hasard\n\n[A7]          [Dm] [G7]                    [C]    [A7]                [Dm] [G7]                [C]\nMais, je te le dis, je n'irai pas plus loin, mais je te préviens, j'irai pas а Paris\n[D]                          [E7]      [D]                 [E7]         [D]          [E7]         [D]            [E7]\nD'ailleurs, j'ai horreur de tous les flonflons de la valse musette et de l'accordéon\n"
  },
  {
    "id": "vida-de-rico",
    "title": "Vida de rico",
    "artist": "Camilo",
    "key": "E",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "cumbia pop",
      "latino",
      "alegre"
    ],
    "file": "canciones/vida-de-rico.md",
    "content": "---\ntitle: \"Vida de rico\"\nartist: \"Camilo\"\nkey: \"E\"\ncapo: 0\ntempo: 100\ntags: [\"cumbia pop\", \"latino\", \"alegre\"]\n---\n## Verso 1\n[C] [Am] [Dm] [G]\n\n[C] Yo puedo ofrecerte una [Am] vida muy interesante.\nPero de[Dm]pende para ti, qué es inte[G]resante.\n[C] Si estás pensando en disco[Am]tecas, carros y diamantes,\nEn[Dm]tonces puede que pa ti sea insignifi[G]cante.\n\n[C] No es vida de rico, pero se pasa bien [Am] rico\nY si en la casa no al[Dm]canza pal aire, te pongo aba[G]nico.\n\n[C] Yo no tengo pa darte ni un peso\nPero [Am] sí puedo darte mis besos\nPa sa[Dm]carte yo tengo poquito\nPero es [G] gratis bailar pegaíto\n[C] Yo no tengo pa abrirte champaña\nPero [Am] sí cervecita en la playa\nAunque es [Dm] poco lo que yo te ofrezco, con orgullo\n[G] Todo lo que tengo es tuyo. [C]\n\n[C] Sería mentira decir que ahora mismo\nPuedo [Am] darte el viaje que tú te mereces\nNo se[Dm]rá Europa, pero el sol cayendo\nDesde mi bal[G]cón medio se le parece\nY yo [C] que tú no me acostumbraría\nA estar a[Am]quí en estas cuatro paredes\nHaría [Dm] todo por comprarte un día\nCasa con pis[G]cina si Diosito quiere.\n\n[C] Yo no tengo pa darte ni un peso… [Am] [Dm] [G]\n\nAunque no es [C] mucho, [Am] es tuyo, [Dm] tuyo, [G] tuyo.\n\n[C] No es vida de rico, pero se pasa bien [Am] rico\nY si en la casa no al[Dm]canza pa'l aire, te pongo aba[G]nico. [C]\n"
  },
  {
    "id": "violetas-imperiales",
    "title": "Violetas imperiales",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/violetas-imperiales.md",
    "content": "---\ntitle: \"Violetas imperiales\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n> [!NOTE]\n> En el cancionero original de la Tuna de Filosofía y Letras de Málaga este tema venía recogido únicamente con la letra (sin cifrado de acordes).\n\n## Verso 1\nVioletas para tí tengo yo una\ncanción\nla misma que aprendí en tu ant\npregón\nte acuerdas en Granada al pie\nAlbaicín\njuntos en el jardín que nos dio\nocasión\nSabes que ya no habrá primavera\nsi tú no estás aquí violetera\nLa primavera ha venido\ny yo sé por qué ha sido\nentre las flores que ofreces\neres una flor.\nPiensa que en esta corte france\neres más que gitana princesa\nY violetas de España\ntú en tierra estraña\niguo vives para el recuerdo de aquel\namor.\ndel\nYo tuve un ruiseñor que llegó a\nsuspirar\nsu para que quiero amor si nadie me\nva a dar\nun ramito de violetas que luzca en\nel ojal\nme siento emperador de violeta\nimperial.\nEra un cielo de primavera\ncuando me dijo la violetera\ncompreme usted mis violetas\nque son las primeras\npara traele la suerte,\nsu suerte es mi flor\nvuelve a tu rincón de la Alhambra\ndonde copia la luna tus zambras\nsay violetas de España\ntú en tierra estraña\nvive dando sentido a mi amor\nmi amor.\n"
  },
  {
    "id": "viva-el-pasodoble",
    "title": "Viva el pasodoble",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "D",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/viva-el-pasodoble.md",
    "content": "---\ntitle: \"Viva el pasodoble\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"D\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\nItroducción :  DO,LA#,FA, SOLm,Rem,LA7ª,Rem,LA# ,BORDONEO,\nRem,LA#m,Rem,LA#m\nOro, [D] plata, sombra y sol\nel gentío [Dm] y el clamor.\nTres [G] monteras, tres [C] capotes en el [F] redondel.\n[Em] Y un clarín que rompe el [A7] viento\nSOLm                       LA7ª                      Rem,DO,LA#,LA7ª\nanunciando un toro negro que da miedo ver.\nChicuelinas de verdad\ntres verónicas sin par\ny a caballo con nobleza lucha el picador,\ny la música que suena\nRE,SI7ª,Mim,LA7ª\ncuando el toro y la muleta van al mismo son\n[D] Viva el pasodoble\nque [F#m] hace alegre la [B7] tragedia, viva lo [Em] español\nLA7º                     Mim                     LA7ª\nRE,SI7ª,Mim,LA7ª\nLa bravura sin medida, el valor y el temple de esta vieja fiesta.\nViva el [D] pasodoble\n[F#m] melodía de colores, [B7] garbo de esta [Em] tierra.\nQueda [G] ya el recuerdo, [A] cuando ya en el ruedo, [A7] la corrida [D] terminó\n## Instrumental\nSOLISTA : Chicuelinas ...\nViva el pasodoble que...\n"
  },
  {
    "id": "viva-espana",
    "title": "Viva España",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "A",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/viva-espana.md",
    "content": "---\ntitle: \"Viva España\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"A\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\nENTRE FLORES [Dm] FANDANGUILLOS Y ALEGRIAS,\nNACIO MI [C] ESPAÑA, LA [A#] TIERRA DEL [A] AMOR\nSOLO DIOS PUDIERA [Dm] HACER TANTA BELLEZA\nY ES [C] IMPOSIBLE QUE [A#] PUEDA HABER [A] DOS\n[Gm] ESPAÑA SIEMPRE HA SIDO Y [A] SERA\n[Gm] ETERNO PARAISO SIN [A] IGUAL\nPOR ESO SE OYE [D] ESTE CANTAR\nQUE VIVA ESPAÑA, Y SIEMPRE [A] LA RECORDARA\nQUE VIVA ESPAÑA, LA TUNA [D] CANTA CON AMOR\nQUE VIVA ESPAÑA, LA VIDA TIENE [A] OTRO COLOR\nESPAÑA ES LA [A] [A#] [C] [Dm] MEJOR\nQUE BONITO ES EL [Dm] MAR MEDITERRÁNEO\nLA COSTA [C] BRAVA Y [A#] LA COSTA DEL [A] SOL\nLA SARDANA Y EL FANDANGO [Dm] ME EMOCIONAN\nPORQUE EN SUS [C] NOTAS HAY [A#] VIDA Y HAY [A] AMOR\nY [Gm] TODOS SABEN QUE ES [A] VERDAD,\n[Gm] Y LLORAN CUANDO TIENEN QUE [A] MARCHAR\n## Verso 1\nPOR ESO...\n"
  },
  {
    "id": "voglio-vederti-danzare",
    "title": "Voglio vederti danzare",
    "artist": "Franco Battiato",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "italiano",
      "pop",
      "clásico",
      "80s"
    ],
    "file": "canciones/voglio-vederti-danzare.md",
    "content": "---\ntitle: \"Voglio vederti danzare\"\nartist: \"Franco Battiato\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"italiano\", \"pop\", \"clásico\", \"80s\"]\n---\n\n> 532 52(2) 502/ 60 502 (3) 52 532 /53 402(2) 40 422 40/ 532 52(2) 53\n\n## Verso 1\nIntro:  [C] [Am] [F] / [C] [G] [Am] [F]\n\n[C] [G] [Dm] [Am]/ [C] [G]/ [C] [F] [G]\nVoglio vederti danzare\nCome le zingare del deserto\nCon candelabri in testa\nO come le balinesi nei giorni di festa\n\n[C] [G] [Dm] [Am]/ [C] [G]/ [C] [F] [G]\nVoglio vederti danzare\nCome i Derviches Tourneurs che girano \nSulle spine dorsali,\nO al suono di cavigliere del Kathakali.\n\n[F]_[C]/ [G] [Am] /[F]_[C]/ [G] -[A]\nE gira tutt’intorno alla stanza\nMentre si danza, danza\nE gira tutt’intorno alla stanza\nMentre si danza\n\n[D] [A]/ [Em] [Bm]/ [D] [A]/ [D] [G]-[A]\nE Radio Tirana trasmette,\nMusiche balcaniche mentre,\nDanzatori bulgari\nA piedi nudi sui bracieri ardenti\n\n[D] [A] [Em] [Bm]/ [D] [A]/ [B]\nNell'Irlanda del Nord, nelle balere estive\nCoppie di anziani che ballano\nAl ritmo di sette ottavi\n\n> 532 52(2) 502/ 60 502 (3) 52 532 /53 402(2) 40 422 40/ 532 52(2) 53\n\n[F] [C]/ [G] [Am] /[F] [C]/ [G] [A]\nE gira tutt’intorno alla stanza\nMentre si danza, danza\nE gira tutt’intorno alla stanza\nMentre si danza\n\n[D] [A]/ [Em] [Bm]/ [D] [A]/ [D] [G] [A]\nNei ritmi ossessivi la chiave dei riti tribali\nRegni di sciamani e suonatori zingari ribelli\n\n[D] [A]/ [Em] [Bm]/ [D] [A]/  [B]\nNella Bassa padana, nelle balere estive,\nCoppie di anziani che ballano,\nVecchi valzer viennesi\n[E] [C#m] [A] [E]/ [B] [C#m] [A] [E]\n"
  },
  {
    "id": "volando-voy",
    "title": "Volando Voy",
    "artist": "Camarón de la Isla",
    "key": "E",
    "capo": 0,
    "tempo": 110,
    "tags": [
      "flamenco",
      "rumba",
      "español",
      "70s"
    ],
    "file": "canciones/volando-voy.md",
    "content": "---\ntitle: \"Volando Voy\"\nartist: \"Camarón de la Isla\"\nkey: \"E\"\ncapo: 0\ntempo: 110\ntags: [\"flamenco\", \"rumba\", \"español\", \"70s\"]\n---\n\n// Compuesta por Kiko Veneno, inmortalizada por Camarón en \"La leyenda del tiempo\"\n## Intro\n[F#m] [B7] [E] (x2)\n\n## Coro\n[F#m] Volando voy, [B7] volando vengo, [E]\n[F#m] Volando voy, [B7] volando vengo, [E]\n[F#m] Por el camino [B7] yo me entretengo, [E]\n[F#m] Por el camino [B7] yo me entretengo. [E]\n\n## Verso 1\n[F#m] Enamorao de la [B7] vida, aunque a veces duele, [E]\n[F#m] Enamorao de la [B7] vida, aunque a veces duele, [E]\n[F#m] Si tengo frío [B7] busco candela, [E]\n[F#m] Si tengo frío [B7] busco candela. [E]\n\n## Coro\n[F#m] Y vola, volando voy, [B7] volando vengo, vengo, [E]\n[F#m] Vola, volando voy, [B7] volando vengo, vengo, [E]\n[F#m] Por el camino [B7] yo me entretengo, [E]\n[F#m] Por el camino [B7] yo me entretengo. [E]\n\n## Verso 2\n[F#m] Señoras y señores, [B7] sepan ustedes, [E]\n[F#m] Señoras y señores, [B7] sepan ustedes, [E]\n[F#m] Que la flor de la noche [B7] pa' quien la merece, [E]\n[F#m] Que la flor de la noche [B7] pa' quien la merece. [E]\n\n## Coro\n[F#m] Y vola, volando voy, [B7] volando vengo, vengo, [E]\n[F#m] Vola, volando voy, [B7] volando vengo, vengo, [E]\n[F#m] Por el camino [B7] yo me entretengo, [E]\n[F#m] Por el camino [B7] yo me entretengo. [E]\n\n## Verso 3\n[F#m] Enamorao de la [B7] vida que a veces duele, [E]\n[F#m] Enamorao de la [B7] vida que a veces duele, [E]\n[F#m] Yo no soy quien soy [B7] ni los que me quieren, [E]\n[F#m] Yo no soy quien soy [B7] ni los que me quieren. [E]\n\n## Coro Final\n[F#m] Volando voy, [B7] volando vengo, [E]\n[F#m] Por el camino [B7] yo me entretengo... [E]\n"
  },
  {
    "id": "volar",
    "title": "Volar",
    "artist": "El Kanka",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "canción de autor",
      "rumba",
      "vals"
    ],
    "file": "canciones/volar.md",
    "content": "---\ntitle: \"Volar\"\nartist: \"El Kanka\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"canción de autor\", \"rumba\", \"vals\"]\n---\n\n## Verso 1\n[Am] [B7] [E7] [Am] [F] [E7]\n\n[Am] Volar lo que se dice volar, [B7] volar volar volar, [E7] no vuelo [Am] [F] [E7] (bis) [A7]\n\nPero... [Dm] desde que cambié el palacio por el callejón\n[Am] Desde que rompí todas las hojas del guion\n[E7] Si quieres buscarme, mira para el [Am] cielo\n[Dm] Pero desde que me dejé el bolso en la estación\n[Am] Y le pegué fuego a la tele del salón\n[B7] Te prometo [E7] hermano que mis [Amaj7] suelas no [D] tocan el [E7] suelo\n\n[Amaj7] Solté todo lo que tenía y [Bm] fui feliz\n[E7] Solté las riendas y [Amaj7] dejé pasar [A7]\n[D] No me ata [Dm] nada aquí, [Amaj7] no hay nada que [B7] guardar\n[E7] Así que cojo impulso y a vo[Am]lar\n\n[Am] Volar lo que se dice volar, [B7] volar volar volar, [E7] no vuelo [Am] [F] [E7] (bis) [A7]\n\nPero... [Dm] desde que tiré las llaves ya no quiero entrar,\nDesde que quemé las naves y aprendí a nadar\n[Am] Si quieres [E7] buscarme, mira para el [Am] cielo\n[Dm] Pero desde que olvidé el teléfono en un bar\n[Am] Desde que no tengo nada parecido a un plan\n[B7] Te prometo [E7] hermano que mis [Amaj7] suelas no [D] tocan el [E7] suelo\n\n[Amaj7] Solté todo lo que tenía y [Bm] fui feliz\n[E7] Solté las riendas y [Amaj7] dejé pasar [A7]\n[D] No me ata [Dm] nada aquí, [Amaj7] no hay nada que [B7] guardar\n[E7] Así que cojo impulso y a vo[Am]lar [G] [F] [E7]\n\n[Am] [G] [F] [E7] [Dm] [F] [E] [Am]\nY a volaaaaaaar, y a volaaaaaaar\n"
  },
  {
    "id": "wish-you-were-here",
    "title": "Wish You Were Here",
    "artist": "Pink Floyd",
    "key": "G",
    "capo": 0,
    "tempo": 62,
    "tags": [
      "rock",
      "70s",
      "classic",
      "balada",
      "acústico"
    ],
    "file": "canciones/wish-you-were-here.md",
    "content": "---\ntitle: \"Wish You Were Here\"\nartist: \"Pink Floyd\"\nkey: \"G\"\ncapo: 0\ntempo: 62\ntags: [\"rock\", \"70s\", \"classic\", \"balada\", \"acústico\"]\n---\n\n## Intro\n[Em7] [G] [Em7] [G]\n[Em7] [A7sus4] [Em7] [A7sus4] [G]\n\n## Verso 1\n[C] So, so you think you can [D] tell\nHeaven from [Am] hell, blue skies from [G] pain?\nCan you tell a green [D] field from a cold steel [C] rail?\nA smile from a [Am] veil? Do you think you can [G] tell?\n\n## Verso 2\nDid they get you to [C] trade your heroes for [D] ghosts?\nHot ashes for [Am] trees? Hot air for a [G] cool breeze?\nCold comfort for [D] change? Did you ex[C]change\nA walk-on part in the [Am] war for a lead role in a [G] cage?\n\n## Solo\n[Em7] [G] [Em7] [G]\n[Em7] [A7sus4] [Em7] [A7sus4] [G]\n\n## Coro\n[C] How I wish, how I wish you were [D] here\nWe're just [Am] two lost souls swimming in a fish bowl [G]\nYear after year [D]\nRunning over the same old [C] ground, what have we found?\nThe same old [Am] fears, wish you were [G] here\n\n## Outro\n[Em7] [G] [Em7] [G]\n[Em7] [A7sus4] [Em7] [A7sus4] [G]\n"
  },
  {
    "id": "wonderful-world",
    "title": "Wonderful World",
    "artist": "Sam Cooke",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "soul",
      "classic",
      "60s",
      "inglés"
    ],
    "file": "canciones/wonderful-world.md",
    "content": "---\ntitle: \"Wonderful World\"\nartist: \"Sam Cooke\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"soul\", \"classic\", \"60s\", \"inglés\"]\n---\n\n## Intro\n[C] [Am] [F] [G] (2)\n\n## Verso 1\n[C] Don't know much about [Am] history\n[F] Don't know much bi[G]ology\n[C] Don't know much about a [Am] science book\n[F] Don't know much about the [G] French I took\n[C] But I do know that [F] I love you\n[C] And I know that if you [F] love me, too\nWhat a [G] wonderful world this would [C] be\n\n## Verso 2\n[C] Don't know much about ge[Am]ometry\n[F] Don't know much trigo[G]nometry\n[C] Don't know much about [Am] algebra\n[F] Don't know what a slide [G] rule is for\n[C] But I do know that [F] one and one is two\n[C] And if this one could [F] be with you\nWhat a [G] wonderful world this would [C] be\n\n## Puente\nNow, [G] I don't claim to [C] be an 'A' student\n[G] But I'm tryin' to [C] be\nFor [Am] maybe by being an [D7] 'A' student, baby\n[G] I can win your love for [G7] me\n\n## Verso 3\n[C] Don't know much about [Am] history\n[F] Don't know much bi[G]ology\n[C] Don't know much about a [Am] science book\n[F] Don't know much about the [G] French I took\n[C] But I do know that [F] I love you\n[C] And I know that if you [F] love me, too\nWhat a [G] wonderful world this would [C] be\n"
  },
  {
    "id": "wonderwall",
    "title": "Wonderwall",
    "artist": "Oasis",
    "key": "Em",
    "capo": 2,
    "tempo": 87,
    "tags": [
      "rock",
      "90s",
      "britpop",
      "fácil"
    ],
    "file": "canciones/wonderwall.md",
    "content": "---\ntitle: \"Wonderwall\"\nartist: \"Oasis\"\nkey: \"Em\"\ncapo: 2\ntempo: 87\ntags: [\"rock\", \"90s\", \"britpop\", \"fácil\"]\n---\n\n// Cejilla en el 2º traste. Mantén los dedos 3 y 4 fijos en cuerdas 1 y 2 traste 3\n## Intro\n[Em7] [G] [Dsus4] [A7sus4] (x2)\n\n## Verso 1\n[Em7] Today is gonna be the day that they're [G] gonna throw it back to you\n[Dsus4] By now you should've somehow realized [A7sus4] what you gotta do\n[Em7] I don't believe that anybody [G] feels the way I do\nAbout you [Dsus4] now [A7sus4]\n\n## Verso 2\n[Em7] Backbeat, the word is on the street that the [G] fire in your heart is out\n[Dsus4] I'm sure you've heard it all before, but you [A7sus4] never really had a doubt\n[Em7] I don't believe that anybody [G] feels the way I do\nAbout you [Dsus4] now [A7sus4]\n\n## Pre-Coro\nAnd [C] all the roads we [D] have to walk are [Em7] winding\nAnd [C] all the lights that [D] lead us there are [Em7] blinding\n[C] There are many things that [D] I would like to [G] say to [D/F#] you\nBut I [Em7] don't know [A7sus4] how\n\n## Coro\nBecause [C] maybe, [Em7] [G]\nYou're gonna be the one that [Em7] saves me, [C] [Em7]\nAnd [G] after all, [Em7]\nYou're my [C] wonder[Em7]wall. [G] [Em7]\n\n## Verso 3\n[Em7] Today was gonna be the day, but they'll [G] never throw it back to you\n[Dsus4] By now you should've somehow realized [A7sus4] what you're not to do\n[Em7] I don't believe that anybody [G] feels the way I do\nAbout you [Dsus4] now [A7sus4]\n\n## Pre-Coro\nAnd [C] all the roads that [D] lead you there were [Em7] winding\nAnd [C] all the lights that [D] light the way are [Em7] blinding\n[C] There are many things that [D] I would like to [G] say to [D/F#] you\nBut I [Em7] don't know [A7sus4] how\n\n## Coro Final\nI said [C] maybe, [Em7] [G]\nYou're gonna be the one that [Em7] saves me, [C] [Em7]\nAnd [G] after all, [Em7]\nYou're my [C] wonder[Em7]wall. [G] [Em7]\nI said [C] maybe, [Em7] [G]\nYou're gonna be the one that [Em7] saves me, [C] [Em7]\nAnd [G] after all, [Em7]\nYou're my [C] wonder[Em7]wall. [G] [Em7]\n"
  },
  {
    "id": "y-nos-dieron-las-diez",
    "title": "Y nos dieron las diez",
    "artist": "Joaquín Sabina",
    "key": "F",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "ranchera",
      "canción de autor",
      "clásico"
    ],
    "file": "canciones/y-nos-dieron-las-diez.md",
    "content": "---\ntitle: \"Y nos dieron las diez\"\nartist: \"Joaquín Sabina\"\nkey: \"F\"\ncapo: 0\ntempo: 100\ntags: [\"ranchera\", \"canción de autor\", \"clásico\"]\n---\n\n## Verso 1\n[F] [C] [Dm] [G] [C] [G7] [C]\n\n[C] Fue en un pueblo con [Dm] mar, una [G7] noche, después de un con[C]cierto.\nTú reinabas de[Dm7]trás, de la [G7] barra del único [C] bar que vimos abierto.\n[C7] Cántame una can[F]ción al oído, y te pongo un cu[C]bata.\nCon una condi[D7]ción, que me dejes abierto el balcón de tus ojos de [G] gata. [G7]\n[C] Loco por cono[Dm]cer los se[G7]cretos, de mi dormi[C]torio\nEsa noche can[Dm7]té, al pi[G7]ano del amanecer, [C] todo mi repertorio.\n\n[C] Los clientes del [Dm] bar, uno a [G7] uno, se fueron mar[C]chando\nTú saliste a ce[Dm7]rrar, yo me [G7] dije cuidado, chaval, te estás enamo[C]rando\n[C7] Luego todo pa[F]só de repente, mi dedo en tu [C] espalda dibujó un corazón,\n[D7] Mi mano le correspondió debajo de tu [G] falda. [G7]\n[C] Caminito al hos[Dm]tal nos be[G7]samos en cada fa[C]rola\nEra un pueblo con [Dm7] mar yo que[G7]ría dormir contigo y tú no que[C]rías dormir sola.\n\n[F] Y nos dieron las [C] diez, y las once, [Dm] las doce y la [G7] una y las dos y las [C] tres\nY des[F]nudos al ano[C]checer, [Dm] nos encon[G7]tró la [C] luna.\n\n[C] Nos dijimos a[Dm]diós, oja[G7]lá que volvamos a [C] vernos.\nEl verano aca[Dm7]bó, el o[G7]toño duró lo que tarda en lle[C]gar el invierno\n[C7] Y a tu pueblo el a[F]zar, otra vez, el verano si[C]guiente\nMe llevó y al fi[D7]nal del concierto me puse a buscar tu cara entre la [G] gente. [G7]\n[C] Y no hallé quien, de [Dm] ti, me di[G7]jera ni media pa[C]labra.\nParecía como [Dm7] si nos qui[G7]siera gastar el destino una [C] broma macabra.\n\n[C] No había nadie de[Dm]trás de la [G7] barra del otro ve[C]rano.\nY en lugar de tu [Dm7] bar, me encon[G7]tré una sucursal del Banco Hispanoame[C]ricano\n[C7] Tu memoria ven[F]gué a pedradas, contra los cris[C]tales.\nSé que no lo so[D7]ñé, protestaba mientras me esposaban los munici[G]pales. [G7]\n[C] En mi declara[Dm]ción ale[G7]gué que llevaba tres [C] copas\nY empecé esta can[Dm7]ción en el [G7] cuarto donde aquella vez te qui[C]taba la ropa.\n\n[F] Y nos dieron las [C] diez, y las once, [Dm] las doce y la [G7] una y las dos y las [C] tres\nY des[F]nudos al ano[C]checer, [Dm] nos encon[G7]tró la [C] luna (2)\n"
  },
  {
    "id": "yalla-bina-yalla",
    "title": "Yalla Bina Yalla (يالا بينا يالا)",
    "artist": "Popular",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "árabe",
      "pop",
      "tradicional"
    ],
    "file": "canciones/yalla-bina-yalla.md",
    "content": "---\ntitle: \"Yalla Bina Yalla (يالا بينا يالا)\"\nartist: \"Popular\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"árabe\", \"pop\", \"tradicional\"]\n---\n\n## Verso 1\n[Am] [G] [F] [E]\nيلا بينا يلا يا حبيبي يلا\nنفرح ونقول ماشاء الله\nيلا بينا على طول\nاللي بينا يطول\nيلا بينا على طول، اللي بينا يطول\nيا عيني، ويلي ويلي\nويلي ويلي، قولو ان شالله\n"
  },
  {
    "id": "yellow-submarine",
    "title": "Yellow Submarine",
    "artist": "The Beatles",
    "key": "G",
    "capo": 0,
    "tempo": 110,
    "tags": [
      "rock",
      "60s",
      "classic",
      "fácil"
    ],
    "file": "canciones/yellow-submarine.md",
    "content": "---\ntitle: \"Yellow Submarine\"\nartist: \"The Beatles\"\nkey: \"G\"\ncapo: 0\ntempo: 110\ntags: [\"rock\", \"60s\", \"classic\", \"fácil\"]\n---\n\n## Intro\n[G] [D] [C] [G]\n\n## Verso 1\n[D] In the [C]town where [G]I was [Em]born\n[Am] Lived a [C]man who [D]sailed to sea\n[G] And he [D]told us [C]of his [G]life\n[Am] In the [C]land of [D]submarines\n\n## Verso 2\n[G] So we [D]sailed on [C]to the [G]sun\n[Am] 'Til we [C]found a sea of [D]green\n[G] And we [D]lived beneath the [G]waves\n[Am] In our [C]yellow [D]submarine\n\n## Coro\n[G] We all live in a [D]yellow submarine\nYellow submarine, [G]yellow submarine\n[G] We all live in a [D]yellow submarine\nYellow submarine, [G]yellow submarine\n\n## Verso 3\n[G] And our [D]friends are [C]all aboard\n[Am] Many [C]more of them live [D]next door\n[G] And the [D]band begins to [G]play:\n[Am] [C] [D]\n\n## Coro\n[G] We all live in a [D]yellow submarine\nYellow submarine, [G]yellow submarine\n[G] We all live in a [D]yellow submarine\nYellow submarine, [G]yellow submarine\n\n## Interludio\nFull steam ahead, Mister Boatswain, full steam ahead\nFull steam ahead it is, Sergeant\n(Cut the cable, drop the cable)\nAye-aye, sir, aye-aye\nCaptain, captain\n\n## Verso 4\n[G] As we [D]live a [C]life of ease (a life of [G]ease)\n[Am] Every [C]one of us (every one of us)\nHas all we [D]need (has all we need)\n[G] Sky of [D]blue (sky of [C]blue)\nAnd sea of [G]green (sea of green)\n[Am] In our [C]yellow (in our yellow)\n[D] Submarine (submarine, aha)\n\n## Coro Final\n[G] We all live in a [D]yellow submarine\nA yellow submarine, [G]yellow submarine\n[G] We all live in a [D]yellow submarine\nA yellow submarine, [G]yellow submarine\n[G] We all live in a [D]yellow submarine\nYellow submarine, [G]yellow submarine\n[G] We all live in a [D]yellow submarine\nYellow submarine, [G]yellow submarine [G]\n"
  },
  {
    "id": "yellow",
    "title": "Yellow",
    "artist": "Coldplay",
    "key": "G",
    "capo": 2,
    "tempo": 88,
    "tags": [
      "pop",
      "rock",
      "2000s",
      "balada"
    ],
    "file": "canciones/yellow.md",
    "content": "---\ntitle: \"Yellow\"\nartist: \"Coldplay\"\nkey: \"G\"\ncapo: 2\ntempo: 88\ntags: [\"pop\", \"rock\", \"2000s\", \"balada\"]\n---\n\n## Intro\n[G] [D] [C] [G]\n\n## Verso 1\n[G] Look at the stars\nLook how they shine for [D]you\nAnd everything you [C]do\nYeah, they were all yellow. [G]\n\n[G] I came along\nI wrote a song for [D]you\nAnd all the things you [C]do\nAnd it was called, \"Yellow\". [G]\n\n[G] So then I took my [D]turn\nOh, what a thing to have [C]done\nAnd it was all yellow. [G]\n\n## Coro\n[C] Your skin, oh yeah, your [Em]skin and [D]bones\n(Ooh) [C]turn into [Em]something [D]beautiful\n(Ah) [C]and you know, [Em]you know I [D]love you so, [C]\nYou know I love you so.\n\n## Verso 2\n[G] I swam across\nI jumped across for [D]you\nOh, what a thing to [C]do\n'Cause you were all yellow. [G]\n\n[G] I drew a line\nI drew a line for [D]you\nOh, what a thing to [C]do\nAnd it was all yellow. [G]\n\n## Coro\n[C] And your skin, oh, yeah, your [Em]skin and [D]bones\n(Ooh) [C]turn into [Em]somethin' [D]beautiful\n(Ah) [C]and you know, [Em]for you, I'd [D]bleed myself dry, [C]\nFor you, I'd bleed myself dry.\n\n## Puente\n[G] It's true\nLook how they shine for [D]you\nLook how they shine for [C]you\nLook how they shine for-\n[G] Look how they shine for [D]you\nLook how they shine for [C]you\nLook how they shine.\n\n## Outro\n[G] Look at the stars\nLook how they shine for [Em]you\nAnd all the things that you [C]do... [G]\n"
  },
  {
    "id": "yerushalaim-shel-zahav",
    "title": "Yerushalaim Shel Zahav (ירושלים של זהב)",
    "artist": "Naomi Shemer",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "hebreo",
      "tradicional",
      "himno"
    ],
    "file": "canciones/yerushalaim-shel-zahav.md",
    "content": "---\ntitle: \"Yerushalaim Shel Zahav (ירושלים של זהב)\"\nartist: \"Naomi Shemer\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"hebreo\", \"tradicional\", \"himno\"]\n---\n\n## Transliteración\n(NAOMI SHEMER)\nרושלים של זהב‎\n\n[Am] [Dm]/ [A7]/ [Dm]/ [Am] [E7] [Am]\nAvir harim tsalul kayayin, vereaj oranim,\nnisa beru'aj ha'arbayim, im kol pa'amonim.\nUvetardemat ilan va'even, shvuyá bajalomá,\nha'ir asher badad yoshevet, uvelibá jomá.\n\n[Am] [Dm] [C]/ [F] [Am]/  [F] [C]/ [Am] [E7] [Am]\nYerushalayim shel zahav\nveshel nejoshet veshel or\n(bis)\nhaló lejol shiraij ani kinor\n\nEijá yavshú borot hamayim, kikar hashuk reiká\nve'ein poked et har habayit, ba'ir ha'atiká.\nUvame'arot asher basela meyalelot rujot,\nve'ein yored el yam hamelaj bederej yerijo.\n\n[Am] [Dm] [C]/ [F] [Am]/  [F] [C]/ [Am] [E7] [Am]\nYerushalayim shel zahav\nveshel nejoshet veshel or\n(bis)\nhaló lejol shiraij ani kinor\n\n[Am] [Dm]/ [A7]/ [Dm]/ [Am] [E7] [Am]\nAj bevo'i hayom lashir laj, velaj lik'shor k'tarim\nkatonti mitze'ir bana'ij\nUme'ajaron ham'shorerim.\nKi shmej tzorev et hasfatayim\nkeneshikat saraf ,\nim eshkajej yerushalayim asher kulá zahav...\n\n[Am] [Dm] [C]/ [F] [Am]/  [F] [C]/ [Am] [E7] [Am]\nYerushalayim shel zahav\nveshel nejoshet veshel or\n(bis)\nhaló lejol shiraij ani kinor\n\n[Am] [Dm]/ [A7]/ [Dm]/ [Am] [E7] [Am]\nJazarnu el borot hamayim lashuk velakikar,\nshofar koré behar habayit ba'ir ha'atiká.\nUvame'arot asher basela\nalfei shmashot zorjot,\nnashuv nered el yam hamelaj bederej yerijo!\n\n## Original\n[Am] [Dm]/ [A7]/ [Dm]/ [Am] [E7] [Am]\nהאוויר צלול כיין\nוריח אורנים\nנישא ברוח הערביים\nעם קול פעמונים\nובתרדמת אילן ואבן\nשבויה בחלומה\nיר אשר בדד יושבת\nובליבה חומה\n[Am] [Dm] [C]/ [F] [Am]/  [F] [C]/ [Am] [E7] [Am]\nירושלים של זהב\nושל נחושת ושל אור\nהלוא לכל שירייך\nאני כינור\nאיך יבשו בורות המים\nכיכר השוק ריקה\nואין פוקד את הר הבית\nבעיר העתיקה\nובמערות אשר בסלע\nמייללות רוחות\nואין יורד אל ים המלח\nבדרך יריחו\nפזמון)\nאך בבואי היום לשיר לך\nולעטר כתרים\nקטונתי מצעיר בנייך\nומאחרון המשוררים\nכי שמך צורב שפתיים\nכנשיקת שרף\nאם אשכחך ירושלים\nאשר כולה זהב\n"
  },
  {
    "id": "yesterday",
    "title": "Yesterday",
    "artist": "The Beatles",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "rock",
      "balada",
      "60s",
      "classic",
      "himno",
      "inglés"
    ],
    "file": "canciones/yesterday.md",
    "content": "---\ntitle: \"Yesterday\"\nartist: \"The Beatles\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"rock\", \"balada\", \"60s\", \"classic\", \"himno\", \"inglés\"]\n---\n\n## Intro\n[C]\n\n## Verso 1\n[C] Yesterday, all my [Bm7] troubles seemed so [E7] far away\n[Am] Now it [G] looks as though they're [F] here to stay\nOh, [G] I believe in [C] yesterday\n\n## Verso 2\n[C] Suddenly, I'm not [Bm7] half the man I [E7] used to be\n[Am] There's a [G] shadow hanging [F] over me\nOh, [G] yesterday came [C] suddenly\n\n## Coro\n[E7] Why she [Am] had [G] to [F] go, I don't [G] know, she wouldn't [C] say\n[E7] I said [Am] some[G]thing [F] wrong, now I [G] long for yester[C]day\n\n## Verso 3\n[C] Yesterday, love was [Bm7] such an easy [E7] game to play\n[Am] Now I [G] need a place to [F] hide away\nOh, [G] I believe in [C] yesterday\n\n## Coro\n[E7] Why she [Am] had [G] to [F] go, I don't [G] know, she wouldn't [C] say\n[E7] I said [Am] some[G]thing [F] wrong, now I [G] long for yester[C]day\n\n## Outro\n[C] Yesterday, love was [Bm7] such an easy [E7] game to play\n[Am] Now I [G] need a place to [F] hide away\nOh, [G] I believe in [C] yesterday\n[Am] Mm mm [F] mm mm [C] mm\n"
  },
  {
    "id": "yo-contigo-tu-conmigo",
    "title": "Yo contigo, tú conmigo",
    "artist": "Morat & Álvaro Soler",
    "key": "Am",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "pop",
      "latino",
      "soundtrack"
    ],
    "file": "canciones/yo-contigo-tu-conmigo.md",
    "content": "---\ntitle: \"Yo contigo, tú conmigo\"\nartist: \"Morat & Álvaro Soler\"\nkey: \"Am\"\ncapo: 0\ntempo: 100\ntags: [\"pop\", \"latino\", \"soundtrack\"]\n---\n## Intro\n[Am] [Em] (2) / [F] [G] [Am] (2) [F]\n\n[Am] ¿Por qué, por qué, por qué? [Em]\n[Am] Te veo en el espejo aunque no es[Em]tés\n[F] Reconozco [G] tu voz, [Am] sé que hay algo aquí entre los dos\n[Am] Siento, siento, siento [Em]\n[Am] Que te conozco de antes de hace [Em] tiempo\n[F] Que el destino cum[G]plió su mi[Am]sión\n[F] Y aunque quieran quitarme la voz\n\n[F] Yo pegaré un [C] grito al cielo [G]\n[Am] Soy más fuerte [Em] si estamos los [F] dos\n[F] Va a rendirse el [C] mundo entero [G]\nYo contigo, tú conmigo\n[F] Le daré la [C] vuelta al cuento [G]\n[Am] Y aunque muera [Em] en el in[F]tento\n[C] Vamos a escribir lo me[G]jor\nYo contigo, tú conmigo\n\n[Am] Gon gon [Em] goro gon gon [F] [C]\n[Am] Que va a ser mi [Em] gon gon goro gon gon [F] [C]\n\n[Am] ¿Por qué, por qué, por qué? [Em]\n[Am] Te escucho cuando hablo y aunque no es[Em]tés\n[F] Eres parte [G] de mí y no [Am] quiero verme sin ti\n[Am] Siento, siento, siento [Em]\n[Am] Que te conozco de antes, de hace [Em] tiempo\n[F] Que el destino cum[G]plió su mi[Am]sión\n[F] Y aunque quieran quitarme la voz\n\n[F] Yo pegaré un [C] grito al cielo… [G]\n\n[Am] Contra el viento, [Em]\n[F] Nuestro mo[C]mento, sé que ya [G] llegó y lo presi[Am]ento\n[F] Contra el mundo, [C] los mares,\n[G] No habrá quien nos se[Am]pare.\n[F] Contra el viento, el [C] viento oh [G]\n"
  },
  {
    "id": "yo-te-dire",
    "title": "Yo te diré",
    "artist": "Tuna de Filosofía y Letras de Málaga",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "tuna",
      "español"
    ],
    "file": "canciones/yo-te-dire.md",
    "content": "---\ntitle: \"Yo te diré\"\nartist: \"Tuna de Filosofía y Letras de Málaga\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"tuna\", \"español\"]\n---\n\n## Verso 1\n[C] Yo te diré por qué mi can[G7]ción\nte llama sin ce[C]sar;\nte lo di[Am]rá el arroyo al pa[Dm]sar,\nte lo di[G7]rá el rumor del pal[C]mar.\n\n## Coro\n[C] Yo te diré por qué en el jar[G7]dín\nlas flores tienen su a[C]mor;\nte lo di[Am]rá la brisa de a[Dm]bril,\nte lo di[G7]rá mi tierno can[C]tor.\n"
  },
  {
    "id": "yolanda",
    "title": "Yolanda",
    "artist": "Pablo Milanés",
    "key": "C",
    "capo": 0,
    "tempo": 100,
    "tags": [
      "nueva trova",
      "balada",
      "cubano"
    ],
    "file": "canciones/yolanda.md",
    "content": "---\ntitle: \"Yolanda\"\nartist: \"Pablo Milanés\"\nkey: \"C\"\ncapo: 0\ntempo: 100\ntags: [\"nueva trova\", \"balada\", \"cubano\"]\n---\n\n## Intro\n[C] [F] [G] [C]\n\n[C] Esto no puede ser no más que una can[F]ción\n[G] Quisiera fuera una declaración de [C] amor\nRomántica, sin reparar en formas [F] tales\nQue [G] pongan freno a lo que siento ahora a rau[C]dales\n\n[C] Te amo, [F] te amo, [G] eternamente, [C] te amo\n\n[C] Si me faltaras no voy a mo[F]rirme\n[G] Si he de morir quiero que sea con[C]tigo\nMi soledad se siente acompa[F]ñada,\nPor [G] eso a veces sé qué nece[C]sito\n\n[C] Tu mano, [F] tu mano, [G] eternamente, [C] tu mano\n\n[C] Cuando te vi, sabía que era [F] cierto\n[G] Este temor de haberte descu[C]bierto\nTú me desnudas con siete ra[F]zones\nY [G] abres el pecho siempre que me [C] colmas\n\n[C] De amores, [F] de amores,\n[G] Eternamente [C] de amores\n\n[C] Si alguna vez me siento derrum[F]bado\n[G] Renuncio a ver el sol cada ma[C]ñana\nRezando el credo que me has ense[F]ñado\n[G] Miro a tu cara y digo en la ven[C]tana\n\n[C] Yolanda, [F] Yolanda, [G] eternamente Yo[C]landa\n"
  },
  {
    "id": "za-tebe-horata-govoryat",
    "title": "Za tebe horata govoryat (За тебе хората говорят)",
    "artist": "Toni Dimitrova",
    "key": "Am",
    "capo": 6,
    "tempo": 100,
    "tags": [
      "búlgaro",
      "pop",
      "90s"
    ],
    "file": "canciones/za-tebe-horata-govoryat.md",
    "content": "---\ntitle: \"Za tebe horata govoryat (За тебе хората говорят)\"\nartist: \"Toni Dimitrova\"\nkey: \"Am\"\ncapo: 6\ntempo: 100\ntags: [\"búlgaro\", \"pop\", \"90s\"]\n---\n\n## Transliteración\n- [Am]          [E]    [Am]                    [E]   [Am]\nOtdavna jórata govoriat, che ti si tǎmen leten oblak\n[Dm]          [Am]                     [E]                    [Am]\nPriízhdash bǎrzo, i otminavash, i posle sto bedí, sled teb ostaviash (2)\n\n[Am]                       [E]     [Am]                                 [E]   [Am]\nNo da poviarvam ne, ne moga, az vizhdam slǎntse f tvoia pogled,\n[Dm]                     [Am]                [E]                      [Am]\nS lǎchi ot nézhnost, ti fse me galish, i strasti ógneni, vǎv mene palish (2)  (ti/vie= tú/vos.)\n\n[A#m]            [F]    [A#m]                               [F]          [A#m]\nI oshte horata govoryat, che ti napomnyash dǎzhd poroen.\n[D#m]          [A#m]                           [F]                           [A#m]\n> **#6\nZalivash krehki trevi zeleni, pogubvash vsékigo, nay-mnogo, mene (2)\n\n[Bm]                             [F#]      [Bm]                   [F#].    [Bm]\nDa vyarvam v dumi, ne, ne iskam, za mene ti si ruchey bistǎr!\n[Em]           [Bm]                          [F#]                 [Bm]\nPred tebe samo az kolenicha, otpivam svétlina i te obicham! (2)\n\n## Original\n> #1\n[Am]           [E]            [Am]                 [E]                  [Am]\nОтдавна хората говорят, че ти си тъмен летен облак\n[Dm]                    [Am]                           [E]                [Am]\nПрииждаш бързо, и отминаваш, и после сто беди, след теб оставяш (2)\n\n[Am]           [E]                       [Am]                                    [E]     [Am]\nНо да повярвам не, не мога, аз виждам слънце в твоя поглед.\n[Dm]                         [Am]                              [E]                 [Am]          -[A#m]\nС лъчи от нежност, ти все ме галиш, и страсти огнени, във мене палиш (2)\n\n[A#m]               [F]    [A#m]                               [F]          [A#m]\nИ още хората говорят, че ти напомняш дъжд пороен\n[D#m]                                        [A#m]                           [F]                        [A#m]\n> **#6\nЗаливаш крехки, треви зелени, погубваш всекиго, най-много мене (2)\n\n[Bm]                             [F#]      [Bm]                   [F#].    [Bm]\nДа вярвам в думи не, не искам, за мене ти си ручей бистър!\n[Em]               [Bm]                          [F#]            [Bm]\nПред тебе само аз коленича, отпивам светлина и те обичам!\n"
  },
  {
    "id": "zombie",
    "title": "Zombie",
    "artist": "The Cranberries",
    "key": "Em",
    "capo": 0,
    "tempo": 84,
    "tags": [
      "rock",
      "90s",
      "grunge",
      "fácil",
      "himno"
    ],
    "file": "canciones/zombie.md",
    "content": "---\ntitle: \"Zombie\"\nartist: \"The Cranberries\"\nkey: \"Em\"\ncapo: 0\ntempo: 84\ntags: [\"rock\", \"90s\", \"grunge\", \"fácil\", \"himno\"]\n---\n\n// Progresión de 4 acordes durante toda la canción: Em - C - G - D\n\n## Intro\n[Em] [C] [G] [D]\n[Em] [C] [G] [D]\n\n## Verso 1\n[Em] Another head hangs [C] lowly\n[G] Child is slowly [D] taken\n[Em] And the violence caused such [C] silence\n[G] Who are we mis[D]taken?\n\n## Pre-Coro\nBut you [Em] see, it's not me, it's not [C] my family\nIn your [G] head, in your head, they are [D] fighting\nWith their [Em] tanks and their bombs, and their [C] bombs and their guns\nIn your [G] head, in your head, they are [D] crying\n\n## Coro\nIn your [Em] head, in your [C] head\nZombie, [G] zombie, zombie-ie-[D]ie\nWhat's in your [Em] head, in your [C] head\nZombie, [G] zombie, zombie-ie-[D]ie, oh\n\n## Verso 2\n[Em] Another mother's [C] breakin'\n[G] Heart is taking [D] over\n[Em] When the violence causes [C] silence\n[G] We must be mis[D]taken\n\n## Pre-Coro\nIt's the [Em] same old theme since [C] nineteen-sixteen\nIn your [G] head, in your head, they're still [D] fighting\nWith their [Em] tanks and their bombs, and their [C] bombs and their guns\nIn your [G] head, in your head, they're still [D] dying\n\n## Coro\nIn your [Em] head, in your [C] head\nZombie, [G] zombie, zombie-ie-[D]ie\nWhat's in your [Em] head, in your [C] head\nZombie, [G] zombie, zombie-ie-[D]ie, oh... [Em]\n"
  }
];

  // ==========================================
  // 2. MOTOR DE TRANSPOSICIÓN MUSICAL
  // ==========================================
  const ANGLO_SHARPS = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B'];
  const ANGLO_FLATS  = ['C', 'Db', 'D', 'Eb', 'E', 'F', 'Gb', 'G', 'Ab', 'A', 'Bb', 'B'];
  const LATIN_SHARPS = ['Do', 'Do#', 'Re', 'Re#', 'Mi', 'Fa', 'Fa#', 'Sol', 'Sol#', 'La', 'La#', 'Si'];
  const LATIN_FLATS  = ['Do', 'Reb', 'Re', 'Mib', 'Mi', 'Fa', 'Solb', 'Sol', 'Lab', 'La', 'Sib', 'Si'];

  const NOTE_MAP = {
    'C': 0, 'B#': 0, 'C#': 1, 'DB': 1, 'D': 2, 'D#': 3, 'EB': 3,
    'E': 4, 'FB': 4, 'F': 5, 'E#': 5, 'F#': 6, 'GB': 6,
    'G': 7, 'G#': 8, 'AB': 8, 'A': 9, 'A#': 10, 'BB': 10, 'B': 11, 'CB': 11,
    'DO': 0, 'SI#': 0, 'DO#': 1, 'REB': 1, 'RE': 2, 'RE#': 3, 'MIB': 3,
    'MI': 4, 'FAB': 4, 'FA': 5, 'MI#': 5, 'FA#': 6, 'SOLB': 6,
    'SOL': 7, 'SOL#': 8, 'LAB': 8, 'LA': 9, 'LA#': 10, 'SIB': 10, 'SI': 11, 'DOB': 11
  };

  const ROOT_NOTE_REGEX = /^(Sol#|Solb|Do#|Dob|Re#|Reb|Fa#|Fab|La#|Lab|Si#|Sib|Sol|Do|Re|Mi|Fa|La|Si|[CDEFGAB][#b]?)(.*)$/i;

  function parseNote(noteStr) {
    if (!noteStr) return null;
    const match = noteStr.trim().match(ROOT_NOTE_REGEX);
    if (!match) return null;

    const rawRoot = match[1];
    const suffix = match[2] || '';
    const upper = rawRoot.toUpperCase();
    const semitone = NOTE_MAP[upper];
    if (semitone === undefined) return null;

    const isLatin = /^(Sol|Do|Re|Mi|Fa|La|Si)/i.test(rawRoot);
    return { semitone, suffix, isLatin };
  }

  function transposeChord(chordStr, delta = 0, targetNotation = 'anglo', preferFlats = false) {
    if (!chordStr || typeof chordStr !== 'string') return chordStr || '';
    chordStr = chordStr.trim();

    if (chordStr.includes('/')) {
      const parts = chordStr.split('/');
      if (parts.length === 2) {
        return `${transposeChord(parts[0], delta, targetNotation, preferFlats)}/${transposeChord(parts[1], delta, targetNotation, preferFlats)}`;
      }
    }

    const parsed = parseNote(chordStr);
    if (!parsed) return chordStr;

    let newSemitone = (parsed.semitone + delta) % 12;
    if (newSemitone < 0) newSemitone += 12;

    let notation = targetNotation;
    if (notation === 'keep') {
      notation = parsed.isLatin ? 'latin' : 'anglo';
    }

    let noteName = '';
    if (notation === 'latin') {
      noteName = preferFlats ? LATIN_FLATS[newSemitone] : LATIN_SHARPS[newSemitone];
    } else {
      noteName = preferFlats ? ANGLO_FLATS[newSemitone] : ANGLO_SHARPS[newSemitone];
    }

    return `${noteName}${parsed.suffix}`;
  }

  // ==========================================
  // 3. PARSER DE MARKDOWN Y ACORDES
  // ==========================================
  /**
   * Markdown Song and Chord Parser
   * Parses Frontmatter YAML and chord-over-lyric structures
   */

  /**
   * Escapes HTML characters to prevent XSS and formatting breaks
   */
  function escapeHtml(str) {
    if (!str) return '';
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  /**
   * Parses frontmatter YAML and returns { meta, body }
   */
  function parseSongMarkdown(markdown) {
    if (!markdown) {
      return { meta: {}, body: '' };
    }

    const trimmed = markdown.trim();
    const frontmatterRegex = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;
    const match = trimmed.match(frontmatterRegex);

    const meta = {
      title: 'Sin título',
      artist: 'Desconocido',
      key: 'C',
      capo: 0,
      tempo: null,
      tags: []
    };

    if (!match) {
      return { meta, body: trimmed };
    }

    const rawYaml = match[1];
    const body = match[2].trim();

    // Parse simple YAML lines
    const lines = rawYaml.split(/\r?\n/);
    for (const line of lines) {
      const colonIdx = line.indexOf(':');
      if (colonIdx === -1) continue;

      const key = line.slice(0, colonIdx).trim().toLowerCase();
      let val = line.slice(colonIdx + 1).trim();

      // Strip surrounding quotes
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }

      if (key === 'title') meta.title = val;
      else if (key === 'artist') meta.artist = val;
      else if (key === 'key') meta.key = val;
      else if (key === 'capo') meta.capo = parseInt(val, 10) || 0;
      else if (key === 'tempo' || key === 'bpm') meta.tempo = parseInt(val, 10) || null;
      else if (key === 'tags') {
        try {
          if (val.startsWith('[') && val.endsWith(']')) {
            meta.tags = JSON.parse(val.replace(/'/g, '"'));
          } else {
            meta.tags = val.split(',').map(t => t.trim()).filter(Boolean);
          }
        } catch (e) {
          meta.tags = val.split(',').map(t => t.trim()).filter(Boolean);
        }
      }
    }

    return { meta, body };
  }

  /**
   * Serializes meta and body into a valid Markdown song file
   */
  function serializeSongMarkdown(meta, body) {
    const tagsStr = Array.isArray(meta.tags) && meta.tags.length > 0
      ? `[${meta.tags.map(t => `"${t.trim()}"`).join(', ')}]`
      : '[]';

    const frontmatter = [
      '---',
      `title: "${(meta.title || '').replace(/"/g, '\\"')}"`,
      `artist: "${(meta.artist || '').replace(/"/g, '\\"')}"`,
      `key: "${meta.key || 'C'}"`,
      `capo: ${parseInt(meta.capo, 10) || 0}`,
      meta.tempo ? `tempo: ${meta.tempo}` : null,
      `tags: ${tagsStr}`,
      '---',
      '',
      (body || '').trim()
    ].filter(line => line !== null).join('\n');

    return frontmatter;
  }

  /**
   * Parses lines with [Chord] markers into HTML with chords positioned above syllables
   */
  function renderSongHtml(bodyText, options = {}) {
    const {
      transposeDelta = 0,
      notation = 'anglo',
      preferFlats = false
    } = options;

    if (!bodyText) return '';

    const lines = bodyText.split(/\r?\n/);
    const outputLines = [];

    for (let rawLine of lines) {
      const trimmed = rawLine.trim();

      // Empty line -> vertical space
      if (trimmed === '') {
        outputLines.push('<div class="song-empty-line"></div>');
        continue;
      }

      // Section headings (e.g. ## Intro, ## Coro, [Estribillo])
      if (trimmed.startsWith('#')) {
        const headingText = trimmed.replace(/^#+\s*/, '');
        outputLines.push(`<h3 class="song-section-heading">${escapeHtml(headingText)}</h3>`);
        continue;
      }

      // Section in brackets like [Intro] or [Coro] with no other text
      const sectionMatch = trimmed.match(/^\[(Intro|Verso|Coro|Estribillo|Puente|Solo|Outro|Final|Pre-coro|Bridge|Chorus|Verse)[^\]]*\]$/i);
      if (sectionMatch) {
        outputLines.push(`<h3 class="song-section-heading">${escapeHtml(trimmed.slice(1, -1))}</h3>`);
        continue;
      }

      // Comments like // Capo 2 or > Nota
      if (trimmed.startsWith('//') || trimmed.startsWith('>')) {
        const commentText = trimmed.replace(/^(\/\/|>)\s*/, '');
        outputLines.push(`<div class="song-comment">${escapeHtml(commentText)}</div>`);
        continue;
      }

      // Line with chords and/or lyrics
      const { html: lineHtml, isChordsOnly } = parseLineWithChords(rawLine, transposeDelta, notation, preferFlats);
      const lineClass = isChordsOnly ? 'song-line chords-only' : 'song-line';
      outputLines.push(`<div class="${lineClass}">${lineHtml}</div>`);
    }

    return outputLines.join('\n');
  }

  /**
   * Parses a single line: extracts chords between [ ... ] and lyrics
   */
  function parseLineWithChords(line, transposeDelta, notation, preferFlats) {
    // Normalize &nbsp; entities to unicode non-breaking space \u00A0
    const normalizedLine = line.replace(/&nbsp;/g, '\u00A0');

    // Regex to match [Chord]
    const chordRegex = /\[([^\]]+)\]/g;
    let match;
    let lastIndex = 0;
    const segments = [];

    while ((match = chordRegex.exec(normalizedLine)) !== null) {
      const matchStart = match.index;
      const rawChord = match[1];

      if (matchStart > lastIndex) {
        const lyricBefore = normalizedLine.substring(lastIndex, matchStart);
        if (segments.length === 0 || segments[segments.length - 1].lyric !== null) {
          segments.push({ chord: null, lyric: lyricBefore });
        } else {
          segments[segments.length - 1].lyric = lyricBefore;
        }
      }

      const transposed = transposeChord(rawChord, transposeDelta, notation, preferFlats);
      segments.push({ chord: transposed, lyric: null });
      lastIndex = chordRegex.lastIndex;
    }

    if (lastIndex < normalizedLine.length) {
      const trailingLyric = normalizedLine.substring(lastIndex);
      if (segments.length > 0 && segments[segments.length - 1].lyric === null) {
        segments[segments.length - 1].lyric = trailingLyric;
      } else {
        segments.push({ chord: null, lyric: trailingLyric });
      }
    }

    // If no chords were found at all in the line:
    if (segments.length === 0) {
      const safeLine = escapeHtml(normalizedLine).replace(/ /g, '&nbsp;').replace(/\u00A0/g, '&nbsp;');
      return {
        html: `<span class="chord-unit"><span class="chord empty">&nbsp;</span><span class="lyric">${safeLine}</span></span>`,
        isChordsOnly: false
      };
    }

    // Check if line contains only chords and separators/annotations (intros, solos, progressions)
    const isChordsOnly = segments.length > 0 && segments.every(seg => 
      !seg.lyric || seg.lyric.trim() === '' || /^[\s/|\\()0-9xX.:_\-]*(?:bis|x\d+|\d+x)?[\s/|\\()0-9xX.:_\-]*$/i.test(seg.lyric)
    );

    if (isChordsOnly) {
      // Render purely as horizontal flow of chords and musical separators
      const tokenRegex = /\[([^\]]+)\]|([^\[\]]+)/g;
      let tokMatch;
      const itemsHtml = [];
      while ((tokMatch = tokenRegex.exec(normalizedLine)) !== null) {
        if (tokMatch[1]) {
          const transposed = transposeChord(tokMatch[1].trim(), transposeDelta, notation, preferFlats);
          itemsHtml.push(`<span class="chord">${escapeHtml(transposed)}</span>`);
        } else if (tokMatch[2]) {
          const sep = tokMatch[2].trim();
          if (sep) {
            itemsHtml.push(`<span class="chord-separator">${escapeHtml(sep)}</span>`);
          }
        }
      }
      return { html: itemsHtml.join(''), isChordsOnly: true };
    }

    // Regular line with chords over lyrics
    const lineHtml = segments.map(seg => {
      const isChordOnly = seg.chord && (!seg.lyric || seg.lyric.trim() === '');
      const chordHtml = seg.chord
        ? `<span class="chord">${escapeHtml(seg.chord)}</span>`
        : `<span class="chord empty">&nbsp;</span>`;

      let lyricText = seg.lyric !== null ? seg.lyric : '';
      if (isChordOnly) {
        const explicitSpaces = lyricText.length;
        const count = Math.max(explicitSpaces, (seg.chord ? seg.chord.length + 3 : 5), 5);
        lyricText = '\u00A0'.repeat(count);
      }

      const safeLyric = escapeHtml(lyricText).replace(/ /g, '&nbsp;').replace(/\u00A0/g, '&nbsp;');
      const unitClass = isChordOnly ? 'chord-unit chord-only' : 'chord-unit';
      return `<span class="${unitClass}">${chordHtml}<span class="lyric">${safeLyric}</span></span>`;
    }).join('');

    return { html: lineHtml, isChordsOnly: false };
  }

  // ==========================================
  // 4. CLIENTE API GITHUB
  // ==========================================
  const STORAGE_KEY = 'cancionero_github_config';

  function getGithubConfig() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.token || parsed.repo) return parsed;
      }
    } catch (e) {}

    return {
      repo: localStorage.getItem('cancionero_gh_repo') || '',
      branch: localStorage.getItem('cancionero_gh_branch') || 'main',
      token: localStorage.getItem('cancionero_gh_token') || ''
    };
  }

  function saveGithubConfig(config) {
    const token = (config.token || '').trim();
    const repo = (config.repo || '').trim();
    const branch = (config.branch || 'main').trim();

    localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, repo, branch }));
    localStorage.setItem('cancionero_gh_token', token);
    localStorage.setItem('cancionero_gh_repo', repo);
    localStorage.setItem('cancionero_gh_branch', branch);
  }

  function utf8ToBase64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    for (let i = 0; i < bytes.byteLength; i++) {
      binary += String.fromCharCode(bytes[i]);
    }
    return btoa(binary);
  }

  function base64ToUtf8(base64) {
    const binary = atob(base64.replace(/\s/g, ''));
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder().decode(bytes);
  }

  function slugify(text) {
    return (text || 'cancion')
      .toString()
      .toLowerCase()
      .trim()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9 -]/g, '')
      .replace(/\s+/g, '-')
      .replace(/-+/g, '-');
  }

  function markSongDeletedLocally(slug) {
    try {
      const raw = localStorage.getItem('cancionero_deleted_songs');
      const list = raw ? JSON.parse(raw) : [];
      if (!list.includes(slug)) {
        list.push(slug);
        localStorage.setItem('cancionero_deleted_songs', JSON.stringify(list));
      }
    } catch (e) {}
  }

  function unmarkSongDeletedLocally(slug) {
    try {
      const raw = localStorage.getItem('cancionero_deleted_songs');
      if (raw) {
        const list = JSON.parse(raw).filter(id => id !== slug);
        localStorage.setItem('cancionero_deleted_songs', JSON.stringify(list));
      }
    } catch (e) {}
  }

  function getLocallyDeletedSongs() {
    try {
      const raw = localStorage.getItem('cancionero_deleted_songs');
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  }

  /**
   * Realiza un commit atómico en GitHub que crea, modifica o elimina múltiples archivos
   * en una única transacción de Git (un solo commit, un solo push, un solo workflow de Actions).
   */
  async function commitAtomicToGithub({ message, files }) {
    const config = getGithubConfig();

    if (!config.token || !config.repo) {
      throw new Error('Debes configurar tu Repositorio y Token de GitHub en Ajustes (icono ⚙️).');
    }

    const [owner, repo] = config.repo.split('/');
    if (!owner || !repo) {
      throw new Error('El repositorio debe tener el formato: usuario/nombre-del-repo');
    }

    const branch = config.branch || 'main';
    const headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${config.token}`,
      'X-GitHub-Api-Version': '2022-11-28'
    };

    // 1. Obtener la referencia HEAD actual de la rama
    const refRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/ref/heads/${branch}`, { headers });
    if (!refRes.ok) {
      if (refRes.status === 401) throw new Error('Token de GitHub no autorizado o expirado.');
      throw new Error(`Error ${refRes.status} al consultar la rama ${branch}`);
    }
    const refData = await refRes.json();
    const latestCommitSha = refData.object.sha;

    // 2. Obtener el tree del último commit
    const commitRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/commits/${latestCommitSha}`, { headers });
    if (!commitRes.ok) throw new Error(`Error ${commitRes.status} al consultar commit base`);
    const commitData = await commitRes.json();
    const baseTreeSha = commitData.tree.sha;

    // 3. Crear el nuevo árbol con los archivos a crear/modificar o eliminar
    const treeItems = files.map(file => {
      if (file.delete) {
        return {
          path: file.path,
          mode: '100644',
          type: 'blob',
          sha: null
        };
      }
      return {
        path: file.path,
        mode: '100644',
        type: 'blob',
        content: file.content
      };
    });

    const treeRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/trees`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        base_tree: baseTreeSha,
        tree: treeItems
      })
    });
    if (!treeRes.ok) {
      const err = await treeRes.json().catch(() => ({}));
      throw new Error(err.message || `Error ${treeRes.status} al preparar árbol de Git`);
    }
    const newTreeData = await treeRes.json();

    // 4. Crear el commit atómico
    const newCommitRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/commits`, {
      method: 'POST',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        message,
        tree: newTreeData.sha,
        parents: [latestCommitSha]
      })
    });
    if (!newCommitRes.ok) {
      const err = await newCommitRes.json().catch(() => ({}));
      throw new Error(err.message || `Error ${newCommitRes.status} al crear commit en Git`);
    }
    const newCommitData = await newCommitRes.json();

    // 5. Actualizar la rama hacia el nuevo commit (fast-forward)
    const updateRefRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/git/refs/heads/${branch}`, {
      method: 'PATCH',
      headers: { ...headers, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        sha: newCommitData.sha
      })
    });
    if (!updateRefRes.ok) {
      const err = await updateRefRes.json().catch(() => ({}));
      throw new Error(err.message || `Error ${updateRefRes.status} al actualizar la rama ${branch}`);
    }

    return { commitSha: newCommitData.sha };
  }

  async function publishToGithub(songMeta, markdownContent) {
    const config = getGithubConfig();

    if (!config.token || !config.repo) {
      throw new Error('Debes configurar tu Repositorio y Token de GitHub en Ajustes (icono ⚙️).');
    }

    const [owner, repo] = config.repo.split('/');
    if (!owner || !repo) {
      throw new Error('El repositorio debe tener el formato: usuario/nombre-del-repo (ej. miusuario/canciones)');
    }

    const branch = config.branch || 'main';
    const slug = slugify(songMeta.title);
    const songFilePath = `canciones/${slug}.md`;
    const manifestPath = `canciones/manifest.json`;

    const headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${config.token}`,
      'X-GitHub-Api-Version': '2022-11-28'
    };

    // Obtener manifest actual directamente de GitHub
    let manifestList = [];
    try {
      const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${manifestPath}?ref=${branch}`, { headers });
      if (res.ok) {
        const fileData = await res.json();
        if (fileData.content) {
          const decodedJson = base64ToUtf8(fileData.content);
          manifestList = JSON.parse(decodedJson);
        }
      }
    } catch (e) {
      manifestList = [];
    }

    const songEntry = {
      id: slug,
      title: songMeta.title,
      artist: songMeta.artist || 'Desconocido',
      key: songMeta.key || 'C',
      capo: parseInt(songMeta.capo, 10) || 0,
      tempo: songMeta.tempo ? parseInt(songMeta.tempo, 10) : null,
      tags: Array.isArray(songMeta.tags) ? songMeta.tags : [],
      file: songFilePath,
      content: markdownContent
    };

    const existingIndex = manifestList.findIndex(item => item.id === slug);
    const isNew = existingIndex < 0;
    if (!isNew) {
      manifestList[existingIndex] = songEntry;
    } else {
      manifestList.push(songEntry);
    }

    manifestList.sort((a, b) => a.title.localeCompare(b.title, 'es', { sensitivity: 'base' }));
    const manifestContent = JSON.stringify(manifestList, null, 2) + '\n';

    // Commit atómico con ambos archivos juntos
    await commitAtomicToGithub({
      message: `${isNew ? 'Añadir' : 'Actualizar'} canción: ${songMeta.title}`,
      files: [
        { path: songFilePath, content: markdownContent },
        { path: manifestPath, content: manifestContent }
      ]
    });

    unmarkSongDeletedLocally(slug);

    return {
      success: true,
      slug,
      message: `¡Canción "${songMeta.title}" guardada con éxito en GitHub en un único commit atómico!`
    };
  }

  async function deleteSongFromGithub(slug, songTitle) {
    const config = getGithubConfig();

    if (!config.token || !config.repo) {
      throw new Error('Debes configurar tu Repositorio y Token de GitHub en Ajustes (icono ⚙️).');
    }

    const [owner, repo] = config.repo.split('/');
    if (!owner || !repo) {
      throw new Error('El repositorio debe tener el formato: usuario/nombre-del-repo (ej. miusuario/canciones)');
    }

    const branch = config.branch || 'main';
    const songFilePath = `canciones/${slug}.md`;
    const manifestPath = `canciones/manifest.json`;

    const headers = {
      'Accept': 'application/vnd.github+json',
      'Authorization': `Bearer ${config.token}`,
      'X-GitHub-Api-Version': '2022-11-28'
    };

    // 1. Comprobar si el archivo .md existe realmente en GitHub antes de pedirle a Git que lo borre
    // (enviar sha: null a Git para un archivo inexistente provoca GitRPC::BadObjectState)
    let fileExistsInGit = false;
    try {
      const checkRes = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${songFilePath}?ref=${branch}`, { headers });
      if (checkRes.ok) {
        fileExistsInGit = true;
      }
    } catch (e) {
      fileExistsInGit = false;
    }

    // 2. Obtener manifest actual directamente de GitHub
    let manifestList = [];
    try {
      const res = await fetch(`https://api.github.com/repos/${owner}/${repo}/contents/${manifestPath}?ref=${branch}`, { headers });
      if (res.ok) {
        const fileData = await res.json();
        if (fileData.content) {
          const decodedJson = base64ToUtf8(fileData.content);
          manifestList = JSON.parse(decodedJson);
        }
      }
    } catch (e) {
      manifestList = [];
    }

    const hadSongInManifest = manifestList.some(s => s.id === slug);
    const updatedManifestList = manifestList.filter(s => s.id !== slug);

    const filesToCommit = [];
    if (fileExistsInGit) {
      filesToCommit.push({ path: songFilePath, delete: true });
    }
    if (hadSongInManifest || updatedManifestList.length !== manifestList.length) {
      const manifestContent = JSON.stringify(updatedManifestList, null, 2) + '\n';
      filesToCommit.push({ path: manifestPath, content: manifestContent });
    }

    // Solo hacemos commit si realmente había algo que borrar o actualizar en GitHub
    if (filesToCommit.length > 0) {
      await commitAtomicToGithub({
        message: `Eliminar canción: ${songTitle || slug}`,
        files: filesToCommit
      });
    }

    markSongDeletedLocally(slug);

    return {
      success: true,
      message: `Canción "${songTitle}" eliminada de GitHub.`
    };
  }

  // ==========================================
  // 5. ESTADO DE LA APLICACIÓN Y CONTROLADOR
  // ==========================================
  const state = {
    songs: [],
    currentSongId: null,
    currentMeta: null,
    currentBody: '',
    transposeDelta: 0,
    notation: localStorage.getItem('cancionero_notation') || 'anglo',
    fontSizePercent: 100,
    theme: localStorage.getItem('cancionero_theme') || 'dark',

    autoScrollActive: false,
    autoScrollPaused: false,
    autoScrollSpeed: 3,
    scrollAnimationId: null,

    editingSongId: null
  };

  const elements = {
    html: document.documentElement,
    brandLink: document.getElementById('brand-link'),
    sidebar: document.getElementById('sidebar'),
    btnToggleSidebar: document.getElementById('btn-toggle-sidebar'),
    sidebarOverlay: document.getElementById('sidebar-overlay'),
    btnCloseSidebar: document.getElementById('btn-close-sidebar'),
    songList: document.getElementById('song-list'),
    songCount: document.getElementById('song-count'),
    searchInput: document.getElementById('search-input'),

    emptyView: document.getElementById('empty-view'),
    songView: document.getElementById('song-view'),

    viewTitle: document.getElementById('view-title'),
    viewArtist: document.getElementById('view-artist'),
    viewBadges: document.getElementById('view-badges'),
    songBodyContainer: document.getElementById('song-body-container'),
    btnEditCurrent: document.getElementById('btn-edit-current'),

    btnTransposeDown: document.getElementById('btn-transpose-down'),
    btnTransposeUp: document.getElementById('btn-transpose-up'),
    btnTransposeReset: document.getElementById('btn-transpose-reset'),
    displayTranspose: document.getElementById('display-transpose'),
    btnToggleNotation: document.getElementById('btn-toggle-notation'),
    btnFontSmaller: document.getElementById('btn-font-smaller'),
    btnFontLarger: document.getElementById('btn-font-larger'),
    displayFontSize: document.getElementById('display-font-size'),
    btnStartScroll: document.getElementById('btn-start-scroll'),

    autoScrollControls: document.getElementById('autoscroll-controls'),
    btnScrollPause: document.getElementById('btn-scroll-pause'),
    scrollSpeedSlider: document.getElementById('scroll-speed'),
    btnScrollStop: document.getElementById('btn-scroll-stop'),

    btnThemeToggle: document.getElementById('btn-theme-toggle'),
    btnSettings: document.getElementById('btn-settings'),
    modalSettings: document.getElementById('modal-settings'),
    btnCloseSettings: document.getElementById('btn-close-settings'),
    btnSaveSettings: document.getElementById('btn-save-settings'),
    settingRepo: document.getElementById('setting-repo'),
    settingBranch: document.getElementById('setting-branch'),
    settingToken: document.getElementById('setting-token'),
    settingDefaultNotation: document.getElementById('setting-default-notation'),
    btnClearCache: document.getElementById('btn-clear-cache'),

    btnNewSong: document.getElementById('btn-new-song'),
    modalEditor: document.getElementById('modal-editor'),
    btnCloseEditor: document.getElementById('btn-close-editor'),
    editorModalTitle: document.getElementById('editor-modal-title'),
    formTitle: document.getElementById('form-title'),
    formArtist: document.getElementById('form-artist'),
    formKey: document.getElementById('form-key'),
    formCapo: document.getElementById('form-capo'),
    formTempo: document.getElementById('form-tempo'),
    formTags: document.getElementById('form-tags'),
    formBody: document.getElementById('form-body'),
    editorPreview: document.getElementById('editor-preview'),
    chordHelperChips: document.getElementById('chord-helper-chips'),
    btnDeleteSong: document.getElementById('btn-delete-song'),
    btnCopyMd: document.getElementById('btn-copy-md'),
    btnDownloadMd: document.getElementById('btn-download-md'),
    btnSaveLocal: document.getElementById('btn-save-local'),
    btnPublishGithub: document.getElementById('btn-publish-github'),

    toast: document.getElementById('toast'),
    toastMessage: document.getElementById('toast-message')
  };

  function showToast(message, duration = 3000) {
    if (!elements.toast || !elements.toastMessage) return;
    elements.toastMessage.textContent = message;
    elements.toast.classList.remove('hidden');
    clearTimeout(elements.toast._timer);
    elements.toast._timer = setTimeout(() => {
      elements.toast.classList.add('hidden');
    }, duration);
  }

  function initTheme() {
    elements.html.setAttribute('data-theme', state.theme);
    if (elements.btnThemeToggle) {
      elements.btnThemeToggle.textContent = state.theme === 'dark' ? '☀️' : '🌙';
    }
  }

  function toggleTheme() {
    state.theme = state.theme === 'dark' ? 'light' : 'dark';
    localStorage.setItem('cancionero_theme', state.theme);
    initTheme();
  }

  /**
   * Carga las canciones:
   * 1. Comienza con las canciones predeterminadas (DEFAULT_SONGS) para que SIEMPRE haya canciones
   * 2. Incorpora canciones de localStorage (creadas por el usuario en el navegador)
   * 3. Intenta sincronizar con manifest.json si la red lo permite
   */
  async function loadSongs() {
    const map = new Map();
    const deletedIds = new Set(getLocallyDeletedSongs());

    // 1. Cargar las canciones base (garantiza que siempre hay canciones aún sin red o en file://)
    DEFAULT_SONGS.forEach(song => {
      if (!deletedIds.has(song.id)) {
        map.set(song.id, { ...song });
      }
    });

    // 2. Incorporar canciones guardadas en localStorage
    try {
      const localSongsRaw = localStorage.getItem('cancionero_local_songs');
      if (localSongsRaw) {
        const localSongs = JSON.parse(localSongsRaw);
        localSongs.forEach(song => {
          if (!deletedIds.has(song.id)) {
            map.set(song.id, { ...song, isLocal: song.isLocal === true });
          }
        });
      }
    } catch (e) {
      console.warn('Error leyendo canciones locales:', e);
    }

    // 3. Si hay servidor/red, intentar enriquecer con manifest.json (evitando caché)
    try {
      const res = await fetch(`canciones/manifest.json?_t=${Date.now()}`, { cache: 'no-cache' });
      if (res.ok) {
        const manifest = await res.json();
        const manifestIds = new Set(manifest.map(s => s.id));

        // Si el manifest desplegado ya no tiene la canción eliminada, podemos limpiarla de la lista local de borradas
        const stillDeleted = Array.from(deletedIds).filter(id => manifestIds.has(id));
        if (stillDeleted.length !== deletedIds.size) {
          localStorage.setItem('cancionero_deleted_songs', JSON.stringify(stillDeleted));
        }

        // Si canciones publicadas ya están en el manifest oficial, limpiarlas del caché de local_songs
        try {
          const localSongsRaw = localStorage.getItem('cancionero_local_songs');
          if (localSongsRaw) {
            const localSongs = JSON.parse(localSongsRaw);
            const remaining = localSongs.filter(s => s.isLocal === true && !manifestIds.has(s.id));
            if (remaining.length !== localSongs.length) {
              localStorage.setItem('cancionero_local_songs', JSON.stringify(remaining));
            }
          }
        } catch (e) {}

        manifest.forEach(song => {
          if (!deletedIds.has(song.id)) {
            const existing = map.get(song.id);
            if (existing) {
              map.set(song.id, { ...existing, ...song, isLocal: false });
            } else {
              map.set(song.id, { ...song, isLocal: false });
            }
          }
        });
      }
    } catch (err) {
      // Normal en protocolo file:// o sin conexión
      console.log('Modo local/offline activo (sin manifest remoto).');
    }

    state.songs = Array.from(map.values());
    state.songs.sort((a, b) => a.title.localeCompare(b.title, 'es', { sensitivity: 'base' }));

    renderSongList();

    // Seleccionar por hash URL o primera canción
    const hash = window.location.hash.replace(/^#/, '');
    if (hash && map.has(hash)) {
      selectSong(hash);
    } else if (state.songs.length > 0 && !state.currentSongId) {
      selectSong(state.songs[0].id);
    }
  }

  function isMobile() {
    return window.innerWidth <= 800;
  }

  function openSidebar() {
    elements.sidebar.classList.add('open');
    if (elements.sidebarOverlay) {
      elements.sidebarOverlay.classList.add('active');
    }
    document.body.style.overflow = 'hidden';
    if (elements.searchInput) {
      setTimeout(() => elements.searchInput.focus(), 150);
    }
  }

  function closeSidebar() {
    elements.sidebar.classList.remove('open');
    if (elements.sidebarOverlay) {
      elements.sidebarOverlay.classList.remove('active');
    }
    document.body.style.overflow = '';
  }

  function toggleSidebar() {
    if (elements.sidebar.classList.contains('open')) {
      closeSidebar();
    } else {
      openSidebar();
    }
  }

  function renderSongList(filteredSongs = null) {
    const list = filteredSongs || state.songs;
    elements.songCount.textContent = list.length;
    elements.songList.innerHTML = '';

    if (list.length === 0) {
      elements.songList.innerHTML = `
        <li style="padding: 1.5rem; text-align: center; color: var(--text-muted); font-size: 0.9rem;">
          No se encontraron canciones.
        </li>
      `;
      return;
    }

    list.forEach(song => {
      const li = document.createElement('li');
      li.className = `song-item ${song.id === state.currentSongId ? 'active' : ''}`;
      li.dataset.id = song.id;

      const keyDisplay = transposeChord(song.key || 'C', 0, state.notation);

      li.innerHTML = `
        <div class="song-item-title">${escapeHtml(song.title)}</div>
        <div class="song-item-artist">${escapeHtml(song.artist || 'Desconocido')}</div>
        <div class="song-item-meta">
          <span class="badge badge-key">${escapeHtml(keyDisplay)}</span>
          ${song.capo ? `<span class="badge">Capo ${song.capo}</span>` : ''}
          ${song.isLocal ? '<span class="badge" style="background:#e0e7ff;color:#3730a3;">Local</span>' : ''}
        </div>
      `;

      li.addEventListener('click', () => {
        selectSong(song.id);
        closeSidebar();
      });

      elements.songList.appendChild(li);
    });
  }

  /**
   * Muestra la canción seleccionada
   */
  async function selectSong(id) {
    const song = state.songs.find(s => s.id === id);
    if (!song) return;

    state.currentSongId = id;
    state.transposeDelta = 0;

    // Actualizar hash de URL sin saltar el scroll
    try {
      history.replaceState(null, '', `#${id}`);
    } catch (e) {
      window.location.hash = id;
    }

    // Marcar activo en el sidebar
    document.querySelectorAll('.song-item').forEach(el => {
      el.classList.toggle('active', el.dataset.id === id);
    });

    stopAutoScroll();

    let markdownContent = song.content || '';

    // Si no tenemos el contenido en memoria, intentamos descargarlo por fetch
    if (!markdownContent && song.file) {
      try {
        const res = await fetch(song.file);
        if (res.ok) {
          markdownContent = await res.text();
          song.content = markdownContent;
        }
      } catch (e) {
        console.warn('No se pudo cargar el archivo externo:', song.file);
      }
    }

    // Si aún no tenemos contenido, creamos una plantilla con la metadata
    if (!markdownContent) {
      markdownContent = `---
title: "${song.title}"
artist: "${song.artist || 'Desconocido'}"
key: "${song.key || 'C'}"
capo: ${song.capo || 0}
---

## Letra no disponible
[${song.key || 'C'}] Puedes pulsar en ✏️ Editar para añadir la letra y los acordes de esta canción.`;
    }

    const { meta, body } = parseSongMarkdown(markdownContent);
    state.currentMeta = { ...song, ...meta };
    state.currentBody = body;

    renderActiveSong();

    // Mostrar el visor y ocultar el estado vacío
    elements.emptyView.classList.add('hidden');
    elements.songView.classList.remove('hidden');

    // Scroll arriba
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function renderActiveSong() {
    if (!state.currentMeta) return;

    const meta = state.currentMeta;
    elements.viewTitle.textContent = meta.title;
    elements.viewArtist.textContent = meta.artist;

    const currentKey = transposeChord(meta.key || 'C', state.transposeDelta, state.notation);

    let badgesHtml = `
      <span class="badge badge-key" title="Tono actual">Tono: <strong>${escapeHtml(currentKey)}</strong></span>
    `;

    if (meta.capo > 0) {
      badgesHtml += `<span class="badge" title="Cejilla">🎸 Capo ${meta.capo}º traste</span>`;
    }
    if (meta.tempo) {
      badgesHtml += `<span class="badge" title="Tempo">⏱ ${meta.tempo} BPM</span>`;
    }
    if (Array.isArray(meta.tags)) {
      meta.tags.forEach(t => {
        badgesHtml += `<span class="badge">#${escapeHtml(t)}</span>`;
      });
    }

    elements.viewBadges.innerHTML = badgesHtml;

    if (state.transposeDelta === 0) {
      elements.displayTranspose.textContent = 'Orig';
    } else {
      const sign = state.transposeDelta > 0 ? '+' : '';
      elements.displayTranspose.textContent = `${sign}${state.transposeDelta}`;
    }

    elements.btnToggleNotation.textContent = state.notation === 'anglo' ? 'C D E' : 'Do Re Mi';

    const renderedHtml = renderSongHtml(state.currentBody, {
      transposeDelta: state.transposeDelta,
      notation: state.notation
    });

    elements.songBodyContainer.innerHTML = renderedHtml;
  }

  // ==========================================
  // 6. AUTO-SCROLL
  // ==========================================
  let lastScrollTimestamp = null;
  function autoScrollStep(timestamp) {
    if (!state.autoScrollActive || state.autoScrollPaused) {
      lastScrollTimestamp = null;
      return;
    }

    if (!lastScrollTimestamp) {
      lastScrollTimestamp = timestamp;
    }

    const elapsed = timestamp - lastScrollTimestamp;
    if (elapsed > 20) {
      const pixels = (state.autoScrollSpeed * 0.45);
      window.scrollBy({ top: pixels, behavior: 'instant' });
      lastScrollTimestamp = timestamp;

      if ((window.innerHeight + window.scrollY) >= (document.documentElement.scrollHeight - 10)) {
        stopAutoScroll();
        showToast('Fin de la canción alcanzado');
        return;
      }
    }

    state.scrollAnimationId = requestAnimationFrame(autoScrollStep);
  }

  function startAutoScroll() {
    state.autoScrollActive = true;
    state.autoScrollPaused = false;
    elements.btnScrollPause.textContent = '⏸';
    elements.autoScrollControls.classList.remove('hidden');
    state.scrollAnimationId = requestAnimationFrame(autoScrollStep);
  }

  function pauseAutoScroll() {
    if (!state.autoScrollActive) return;
    state.autoScrollPaused = !state.autoScrollPaused;
    elements.btnScrollPause.textContent = state.autoScrollPaused ? '▶' : '⏸';
    if (!state.autoScrollPaused) {
      lastScrollTimestamp = null;
      state.scrollAnimationId = requestAnimationFrame(autoScrollStep);
    }
  }

  function stopAutoScroll() {
    state.autoScrollActive = false;
    state.autoScrollPaused = false;
    if (state.scrollAnimationId) {
      cancelAnimationFrame(state.scrollAnimationId);
      state.scrollAnimationId = null;
    }
    elements.autoScrollControls.classList.add('hidden');
  }

  // ==========================================
  // 7. FORMULARIO Y EDITOR
  // ==========================================
  function openEditor(songToEdit = null) {
    if (songToEdit) {
      state.editingSongId = songToEdit.id;
      if (elements.btnDeleteSong) elements.btnDeleteSong.classList.remove('hidden');
      elements.editorModalTitle.textContent = `Editar: ${songToEdit.title}`;
      elements.formTitle.value = songToEdit.title || '';
      elements.formArtist.value = songToEdit.artist || '';
      elements.formKey.value = songToEdit.key || 'C';
      elements.formCapo.value = songToEdit.capo || 0;
      elements.formTempo.value = songToEdit.tempo || '';
      elements.formTags.value = Array.isArray(songToEdit.tags) ? songToEdit.tags.join(', ') : '';
      elements.formBody.value = state.currentBody || '';
    } else {
      state.editingSongId = null;
      if (elements.btnDeleteSong) elements.btnDeleteSong.classList.add('hidden');
      elements.editorModalTitle.textContent = 'Añadir Nueva Canción';
      elements.formTitle.value = '';
      elements.formArtist.value = '';
      elements.formKey.value = 'G';
      elements.formCapo.value = '0';
      elements.formTempo.value = '';
      elements.formTags.value = '';
      elements.formBody.value = '## Intro\n[G] [D] [Em] [C]\n\n## Verso 1\n[G] Escribe aquí la letra con [D] acordes sobre la palabra\n[Em] y se alineará [C] automáticamente.';
    }

    updateEditorPreview();
    elements.modalEditor.classList.remove('hidden');
  }

  function closeEditor() {
    elements.modalEditor.classList.add('hidden');
  }

  function getEditorFormData() {
    const title = elements.formTitle.value.trim();
    const artist = elements.formArtist.value.trim() || 'Desconocido';
    const key = elements.formKey.value;
    const capo = parseInt(elements.formCapo.value, 10) || 0;
    const tempo = parseInt(elements.formTempo.value, 10) || null;
    const tags = elements.formTags.value.split(',').map(t => t.trim()).filter(Boolean);
    const body = elements.formBody.value;

    const meta = { title, artist, key, capo, tempo, tags };
    const markdown = serializeSongMarkdown(meta, body);
    return { meta, body, markdown };
  }

  function updateEditorPreview() {
    const { body } = getEditorFormData();
    const previewHtml = renderSongHtml(body, {
      transposeDelta: 0,
      notation: state.notation
    });
    elements.editorPreview.innerHTML = previewHtml || '<span style="color:var(--text-dim);font-style:italic;">Escribe la letra para ver la vista previa...</span>';
  }

  function saveSongLocally(meta, body, markdown, isLocal = true) {
    const slug = state.editingSongId || slugify(meta.title);
    const songEntry = {
      id: slug,
      title: meta.title,
      artist: meta.artist,
      key: meta.key,
      capo: meta.capo,
      tempo: meta.tempo,
      tags: meta.tags,
      content: markdown,
      isLocal: Boolean(isLocal)
    };

    let localSongs = [];
    try {
      const raw = localStorage.getItem('cancionero_local_songs');
      if (raw) localSongs = JSON.parse(raw);
    } catch (e) {
      localSongs = [];
    }

    const existingIdx = localSongs.findIndex(s => s.id === slug);
    if (existingIdx >= 0) {
      localSongs[existingIdx] = songEntry;
    } else {
      localSongs.push(songEntry);
    }

    localStorage.setItem('cancionero_local_songs', JSON.stringify(localSongs));
    unmarkSongDeletedLocally(slug);

    showToast(`Canción "${meta.title}" guardada con éxito.`);
    closeEditor();
    loadSongs();
    selectSong(slug);
  }

  function downloadSongMarkdown(meta, markdown) {
    const filename = `${slugify(meta.title)}.md`;
    const blob = new Blob([markdown], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    showToast(`Archivo ${filename} descargado.`);
  }

  // ==========================================
  // 8. EVENTOS DE INTERFAZ
  // ==========================================
  function initEvents() {
    elements.btnThemeToggle.addEventListener('click', toggleTheme);

    elements.btnToggleSidebar.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleSidebar();
    });

    if (elements.btnCloseSidebar) {
      elements.btnCloseSidebar.addEventListener('click', (e) => {
        e.stopPropagation();
        closeSidebar();
      });
    }

    if (elements.sidebarOverlay) {
      elements.sidebarOverlay.addEventListener('click', () => {
        closeSidebar();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') {
        closeSidebar();
        closeEditor();
        elements.modalSettings.classList.add('hidden');
      }
    });

    elements.searchInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      if (!q) {
        renderSongList();
        return;
      }
      const filtered = state.songs.filter(s => {
        const titleMatch = (s.title || '').toLowerCase().includes(q);
        const artistMatch = (s.artist || '').toLowerCase().includes(q);
        const keyMatch = (s.key || '').toLowerCase().includes(q);
        const tagMatch = Array.isArray(s.tags) && s.tags.some(t => t.toLowerCase().includes(q));
        return titleMatch || artistMatch || keyMatch || tagMatch;
      });
      renderSongList(filtered);
    });

    elements.btnTransposeUp.addEventListener('click', () => {
      state.transposeDelta = (state.transposeDelta + 1) % 12;
      renderActiveSong();
    });
    elements.btnTransposeDown.addEventListener('click', () => {
      state.transposeDelta = (state.transposeDelta - 1) % 12;
      renderActiveSong();
    });
    elements.btnTransposeReset.addEventListener('click', () => {
      state.transposeDelta = 0;
      renderActiveSong();
    });

    elements.btnToggleNotation.addEventListener('click', () => {
      state.notation = state.notation === 'anglo' ? 'latin' : 'anglo';
      localStorage.setItem('cancionero_notation', state.notation);
      renderActiveSong();
      renderSongList();
    });

    elements.btnFontLarger.addEventListener('click', () => {
      if (state.fontSizePercent < 180) {
        state.fontSizePercent += 10;
        elements.displayFontSize.textContent = `${state.fontSizePercent}%`;
        elements.songBodyContainer.style.fontSize = `${state.fontSizePercent}%`;
      }
    });
    elements.btnFontSmaller.addEventListener('click', () => {
      if (state.fontSizePercent > 70) {
        state.fontSizePercent -= 10;
        elements.displayFontSize.textContent = `${state.fontSizePercent}%`;
        elements.songBodyContainer.style.fontSize = `${state.fontSizePercent}%`;
      }
    });

    elements.btnStartScroll.addEventListener('click', startAutoScroll);
    elements.btnScrollPause.addEventListener('click', pauseAutoScroll);
    elements.btnScrollStop.addEventListener('click', stopAutoScroll);
    elements.scrollSpeedSlider.addEventListener('input', (e) => {
      state.autoScrollSpeed = parseInt(e.target.value, 10);
    });

    elements.btnNewSong.addEventListener('click', () => openEditor(null));
    elements.btnEditCurrent.addEventListener('click', () => {
      if (state.currentMeta) openEditor(state.currentMeta);
    });
    elements.btnCloseEditor.addEventListener('click', closeEditor);

    ['input', 'change'].forEach(evt => {
      elements.formTitle.addEventListener(evt, updateEditorPreview);
      elements.formArtist.addEventListener(evt, updateEditorPreview);
      elements.formKey.addEventListener(evt, updateEditorPreview);
      elements.formCapo.addEventListener(evt, updateEditorPreview);
      elements.formBody.addEventListener(evt, updateEditorPreview);
    });

    elements.chordHelperChips.addEventListener('click', (e) => {
      const chip = e.target.closest('.chord-chip');
      if (!chip) return;
      const toInsert = chip.dataset.insert;
      const textarea = elements.formBody;
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const text = textarea.value;

      textarea.value = text.substring(0, start) + toInsert + text.substring(end);
      textarea.selectionStart = textarea.selectionEnd = start + toInsert.length;
      textarea.focus();
      updateEditorPreview();
    });

    if (elements.btnDeleteSong) {
      elements.btnDeleteSong.addEventListener('click', async () => {
        if (!state.editingSongId) return;

        const songTitle = elements.formTitle.value.trim() || state.editingSongId;
        const slug = state.editingSongId;

        if (!confirm(`¿Estás seguro de que deseas eliminar la canción "${songTitle}"?\n\nEsta acción no se puede deshacer.`)) {
          return;
        }

        const originalText = elements.btnDeleteSong.textContent;
        elements.btnDeleteSong.disabled = true;
        elements.btnDeleteSong.textContent = '⏳ Eliminando...';

        try {
          const config = getGithubConfig();
          const hasGithub = Boolean(config.token && config.repo);

          if (hasGithub) {
            try {
              await deleteSongFromGithub(slug, songTitle);
            } catch (ghErr) {
              console.error('Error al eliminar de GitHub:', ghErr);
              if (!confirm(`No se pudo eliminar de GitHub (${ghErr.message}).\n\n¿Deseas eliminarla igualmente de la vista y almacenamiento local?`)) {
                return;
              }
            }
          }

          // Eliminar de localStorage
          try {
            const raw = localStorage.getItem('cancionero_local_songs');
            if (raw) {
              let localSongs = JSON.parse(raw);
              localSongs = localSongs.filter(s => s.id !== slug);
              localStorage.setItem('cancionero_local_songs', JSON.stringify(localSongs));
            }
          } catch (e) {
            console.error('Error al actualizar localStorage:', e);
          }

          // Eliminar del estado en memoria y registrar localmente para evitar desfases de caché
          markSongDeletedLocally(slug);
          state.songs = state.songs.filter(s => s.id !== slug);

          showToast(`Canción "${songTitle}" eliminada.`);
          closeEditor();

          // Si la canción eliminada era la que estaba abierta, seleccionar otra o vaciar
          if (state.currentSongId === slug) {
            if (state.songs.length > 0) {
              selectSong(state.songs[0].id);
            } else {
              elements.songView.classList.add('hidden');
              elements.emptyView.classList.remove('hidden');
              state.currentSongId = null;
              state.currentMeta = null;
              state.currentBody = null;
            }
          } else {
            renderSongList();
          }
        } finally {
          elements.btnDeleteSong.disabled = false;
          elements.btnDeleteSong.textContent = originalText;
        }
      });
    }

    elements.btnCopyMd.addEventListener('click', async () => {
      const { meta, markdown } = getEditorFormData();
      if (!meta.title) {
        showToast('Por favor añade al menos el título de la canción.');
        return;
      }
      try {
        await navigator.clipboard.writeText(markdown);
        showToast('¡Markdown copiado al portapapeles!');
      } catch (e) {
        showToast('Copia manual: selecciona el texto del editor.');
      }
    });

    elements.btnDownloadMd.addEventListener('click', () => {
      const { meta, markdown } = getEditorFormData();
      if (!meta.title) {
        showToast('Por favor añade al menos el título de la canción.');
        return;
      }
      downloadSongMarkdown(meta, markdown);
    });

    elements.btnSaveLocal.addEventListener('click', () => {
      const { meta, body, markdown } = getEditorFormData();
      if (!meta.title) {
        showToast('Por favor introduce un título.');
        return;
      }
      saveSongLocally(meta, body, markdown);
    });

    elements.btnPublishGithub.addEventListener('click', async () => {
      const { meta, markdown } = getEditorFormData();
      if (!meta.title) {
        showToast('Por favor introduce un título para la canción.');
        return;
      }

      const originalText = elements.btnPublishGithub.innerHTML;
      elements.btnPublishGithub.disabled = true;
      elements.btnPublishGithub.innerHTML = '⏳ Publicando...';

      try {
        const { meta, body, markdown } = getEditorFormData();
        const result = await publishToGithub(meta, markdown);

        // Guardar inmediatamente en local (sin etiqueta "Local") para que la UI muestre el cambio AL INSTANTE
        // sin tener que esperar los 1-2 minutos que tarda GitHub Pages en desplegar
        saveSongLocally(meta, body, markdown, false);

        showToast(result.message, 5000);
        closeEditor();
        selectSong(result.slug);
      } catch (err) {
        showToast(`Error: ${err.message}`, 6000);
      } finally {
        elements.btnPublishGithub.disabled = false;
        elements.btnPublishGithub.innerHTML = originalText;
      }
    });

    elements.btnSettings.addEventListener('click', () => {
      const cfg = getGithubConfig();
      elements.settingRepo.value = cfg.repo || '';
      elements.settingBranch.value = cfg.branch || 'main';
      elements.settingToken.value = cfg.token || '';
      elements.settingDefaultNotation.value = state.notation;
      elements.modalSettings.classList.remove('hidden');
    });

    elements.btnCloseSettings.addEventListener('click', () => {
      elements.modalSettings.classList.add('hidden');
    });

    elements.btnSaveSettings.addEventListener('click', () => {
      saveGithubConfig({
        repo: elements.settingRepo.value,
        branch: elements.settingBranch.value,
        token: elements.settingToken.value
      });
      state.notation = elements.settingDefaultNotation.value;
      localStorage.setItem('cancionero_notation', state.notation);
      elements.modalSettings.classList.add('hidden');
      showToast('Ajustes guardados correctamente.');
      renderActiveSong();
      renderSongList();
    });

    elements.btnClearCache.addEventListener('click', () => {
      if (confirm('¿Restablecer y borrar canciones locales guardadas en este navegador?')) {
        localStorage.removeItem('cancionero_local_songs');
        elements.modalSettings.classList.add('hidden');
        loadSongs();
        showToast('Canciones locales eliminadas.');
      }
    });
  }

  // Arranque inicial garantizado exactamente una vez
  let appStarted = false;
  function startApp() {
    if (appStarted) return;
    appStarted = true;
    initTheme();
    initEvents();
    loadSongs();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startApp);
  } else {
    startApp();
  }
})();
