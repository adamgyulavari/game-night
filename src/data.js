const fakeData = {
  categories: [
    {
      name: "Folytatás",
      questions: [
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "How old is the president?",
          answer: "42",
          answerRevealed: false,
          point: 100,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Name the Polygence teams!",
          point: 200,
          answers: [
            {
              revealed: false,
              answer: "alma",
              points: 75,
            },
            {
              revealed: false,
              answer: "barack",
              points: 55,
            },
            {
              revealed: false,
              answer: "citrom",
              points: 35,
            },
          ],
        },
        {
          type: "number",
          played: false,
          revealed: false,
          question: "Guess my favorite number!",
          point: 300,
          answer: "69",
          answerRevealed: false,
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Name the Polygence teams!",
          point: 400,
          answers: [
            {
              revealed: false,
              answer: "alma",
              points: 75,
            },
            {
              revealed: false,
              answer: "barack",
              points: 55,
            },
            {
              revealed: false,
              answer: "citrom",
              points: 35,
            },
          ],
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "How old is the president?",
          answer: "42",
          point: 500,
          answerRevealed: false,
        },
      ],
    },
  ],
};

const fakeCategories = [
  fakeData.categories[0],
  fakeData.categories[0],
  fakeData.categories[0],
  fakeData.categories[0],
  fakeData.categories[0],
];

const realData = {
  categories: [
    {
      name: "Folytatás",
      questions: [
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: `Magyarok! Férfiak és asszonyok!\n
                      Hallgassátok Koppány vezért!\n
                      Nem kérdem én, anyád hol szült világra\n
                      Nem kérdem én, apád ki volt`,
          answer: `Csak annyit kérdezek, a válaszra várva:\n
Rabok legyünk vagy szabadok?`,
          videoId: "dcs0du0_110",
          videoStart: 36,
          answerRevealed: false,
          point: 100,
          funfact: "Az István, a király az első és máig legmeghatározóbb magyar rockopera, amelyet Szörényi Levente és Bródy János alkotott 1983-ban. A történet a kereszténység felvétele idején játszódik, István (a nyugati típusú állam megteremtője) és a pogány hitet képviselő Koppány herceg történelmi-politikai és ideológiai küzdelmét állítja szembe, ezzel generációk számára tette emlékezetessé a nemzetalapítás dilemmáit."
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: `Lehet, létezik ő is,\n
aki többre képes az embernél.\n
Egyszer ismeretlen távolba vágyom,\n
máskor megriaszt egy álom,`,
          answer: `hogy a hang,\n
hogy a csend,\n
hogy a fény,\n
hogy a tűz,\n
már nem vigyáz e cseppnyi földre,\n
s el kell mennünk mindörökre.`,
          videoId: "5ffxT7Q_whE",
          videoStart: 37,
          point: 200,
          answerRevealed: false,
          funfact: "A félig mese, félig musical műfajú A padlás Presser Gábor, Sztevanovity Dusán és Horváth Péter mára klasszikussá érett darabja, amely a budapesti Vígszínházban 1988-as bemutatója óta töretlen sikerrel fut. A cselekmény egy elhagyott padláson játszódik, ahol egy tudós (Rádiós) és elfeledett, a túlvilágra vágyó mesebeli szellemek találkoznak, miközben egy gengszter (Barrabás) és a rendőrök kereszttüzébe kerülnek. A darab a hit, a szeretet és az elvágyódás egyetemes üzenetét közvetíti olyan ikonikus dalokon keresztül, mint a Fényév távolság és a Varázskönyv."
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: `Először is, elő a régi elvvel!
Először üss, és utána nyelvelj!
Így a tuti hatás nem marad el.`,
          answer: `Egy jó ütés nagy csodákra képes,
Kitüntetés, csillagokkal ékes.`,
          answerRevealed: false,
          videoId: "He6F6Be9KyY",
          videoStart: 42,
          funfact: 'A dzsungel könyve a Dés László – Geszti Péter szerzőpáros hosszú időn át legsikeresebb magyar musicalje, amely dalai a "Beindul a pofonofon" és a "Mit adhatnék?" azonnal rádiós slágerekké váltak, és a darab a mai napig több mint 1000 előadást ért meg a Pesti Színházban (Vígszínház), ami a magyar színháztörténet egyik rekordja.',
          point: 300,
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: `Szegény fiúk ott legfelül
Talpig aranyban, de tök egyedül
A hatalom nyűg, csak ostoba lánc
Amíg itt lenn folyton szabad a tánc!`,
          answer: `Mámort hoz és kéjjel kínál minden száj és bájos szempár
Csók ha csattan, láb ha röppen, nadrág csusszan, ágyú dörren`,
          answerRevealed: false,
          videoId: "cVWzQoYeg-A",
          videoStart: 73,
          funfact: 'A Rómeó és Júlia (eredetileg francia musical) 2004-ben forradalmasította a magyar zenés színházi életet azzal, hogy Shakespeare klasszikus tragédiáját modern rock-pop slágerekkel ("Szívből szeretni", "Lehetsz király") és látványos, kortárs koreográfiával adaptálta, egyedülálló, francia stílusú produkciót teremtve.',
          point: 400,
        },

        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Egysorosok: Mi történik, ha egy Disney hercegnő betölti a 40-et?",
          answer: "-",
          point: 500,
          answerRevealed: false,
          videoId: "bESGLojNYSo",
          videoStart: 0,
        },
      ],
    },
    {
      name: "Szívecske",
      questions: [
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Egysorosok: Háziállataink titkos gondolatai.",
          answer: "-",
          answerRevealed: false,
          point: 100,
          videoId: "_ZLwf1__z-Y",
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Melyik budapesti színházba vásárolnál legszivesebben jegyet?",
          point: 200,
          answers: [
            {
              revealed: false,
              answer: "Madách",
              points: 28,
            },
            {
              revealed: false,
              answer: "Centrál",
              points: 22,
            },
            {
              revealed: false,
              answer: "Vígszínház",
              points: 14,
            },
            {
              revealed: false,
              answer: "Radnóti Miklós",
              points: 13,
            },
            {
              revealed: false,
              answer: "Katona József",
              points: 8,
            },
            {
              revealed: false,
              answer: "Örkény",
              points: 6,
            },
            {
              revealed: false,
              answer: "Mindegyikbe",
              points: 5,
            }
          ],
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Mikor mondod a partnerednek, hogy legyen csendben?",
          point: 300,
          answers: [
            {
              revealed: false,
              answer: "tv nézés közben",
              points: 49,
            },
            {
              revealed: false,
              answer: "templomban",
              points: 12,
            },
            {
              revealed: false,
              answer: "alvás / szundi közben",
              points: 11,
            },
            {
              revealed: false,
              answer: "szex közben",
              points: 7,
            },
            {
              revealed: false,
              answer: "állandóan",
              points: 3,
            },
          ],
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Mivel szeret menőzni egy pasi egy másik pasi előtt?",
          point: 400,
          answers: [
            {
              revealed: false,
              answer: "kocsi / járgány",
              points: 48,
            },
            {
              revealed: false,
              answer: "nő / csaj",
              points: 16,
            },
            {
              revealed: false,
              answer: "barkács eszközök",
              points: 7,
            },
            {
              revealed: false,
              answer: "pénztárca / számla egyenleg",
              points: 5,
            },
            {
              revealed: false,
              answer: "izmok / kockahas",
              points: 4,
            },
          ],
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Mit csinálnál ha a tengerparton elveszne a fürdőruhád?",
          point: 500,
          answers: [
            {
              revealed: false,
              answer: "törölköző",
              points: 48,
            },
            {
              revealed: false,
              answer: "karok keresztbe",
              points: 17,
            },
            {
              revealed: false,
              answer: "hazafutás",
              points: 13,
            },
            {
              revealed: false,
              answer: "semmit / kiélvezi",
              points: 7,
            },
            {
              revealed: false,
              answer: "be a vízbe!",
              points: 6,
            },
            {
              revealed: false,
              answer: "sír / sikít",
              points: 3,
            },
            { 
              revealed: false,
              answer: "hínárbikini",
              points: 2,
            },
            {
              revealed: false,
              answer: "elpirul",
              points: 2,
            }
          ],
        },
        

      ],
    },
    {
      name: "És a színpadon!",
      questions: [
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki az előadó? Bónusz: Mi a szám címe?",
          answer: "Szandi - Szerelmes szívek",
          videoId: "-6Ol_NYCF1A",
          videoStart: 8,
          answerRevealed: false,
          point: 100,
          funfact: "A Szerelmes szívek Fenyő Miklós szerzeménye, amely Szandi 1991-ben kiadott harmadik albumának címadó dala és egyben a róla szóló, azonos című zenés filmvígjáték betétdala. A dal a '90-es évek elejének jellegzetes, fülbemászó tinipop slágere, mely a naiv, első szerelmek témáját dolgozza fel, és hozzájárult ahhoz, hogy Szandi – minden idők legfiatalabb platinalemezes előadójaként – valódi tini-idollá váljon."
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki az előadó? Bónusz: Mi a szám címe?",
          answer: "Belga - Nemzeti Hip Hop",
          videoId: "jS-jSTVt670",
          videoStart: 44,
          answerRevealed: false,
          point: 200,
          funfact: "A magyar rap szatírikus himnusza, amely élesen, de humorosan figurázza ki a 2000-es évek elején feltörekvő, a nyugati rap kultúrát magyaros motívumokkal és nacionalista sztereotípiákkal összekeverő, népi-nemzeti retorikát. A dal, amelyben olyan figurák szerepelnek, mint a Trianontagadó Tibi vagy a Darutollas föveget viselő rapper, kultikus jelentőségűvé vált a magyar underground popkultúrában, mint a hazai rap-trendek görbe tükre."
        },
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Egysorosok: Dolgok, amiket nem szeretnél hallani egy első randin?",
          point: 300,
          answer: "-",
          answerRevealed: false,
          videoId: "ArTbyFQpQ_8",
          videoStart: 0,
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki az előadó? Bónusz: Mi a szám címe?",
          answer: "Azahriah - introvertált dal",
          videoId: "L99hpL5rLrs",
          videoStart: 26,
          answerRevealed: false,
          point: 400,
          funfact: "Baukó Attila egyik legnépszerűbb száma, amely az elmúlt években berobbant új generációs alternatív popzene himnusza lett. A dal a bezárkózás, a krízisben lévő egzisztencia és a társadalmi elvárások elől való menekülés témáját dolgozza fel egy rendkívül személyes, őszinte szöveggel (chilis Sobát zabálok a szobában), ami a fiatalok tömegei számára tette azonnal felismerhetővé és kultikus darabbá."
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki az előadó? Bónusz: Mi a szám címe?",
          answer: "Wellhello - Rakpart",
          videoId: "HUp0WTVi55Y",
          videoStart: 15,
          answerRevealed: false,
          point: 500,
          funfact: "A dal a 2014-es nyári éjszakák, a Dunapart, a fiatalos bulizás és a felszabadult, gondtalan életérzés himnusza, amely a rap és pop fúziójával, valamint rendkívül fülbemászó refrénjével (Szív, tüdő, máj, mindenem a tiéd) évekre bebetonozta a duót a hazai rádiók élvonalába."
        },
      ],
    },
    {
      name: "Mellékes",
      questions: [
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Melyik a legjellemzőbb kellék, amit biztosan látunk minden színpadon?",
          point: 100,
          answers: [
            {
              revealed: false,
              answer: "szék",
              points: 53,
            },
            {
              revealed: false,
              answer: "függöny",
              points: 18,
            },
            {
              revealed: false,
              answer: "asztal",
              points: 12,
            },
            {
              revealed: false,
              answer: "kanapé / fotel",
              points: 7,
            },
            {
              revealed: false,
              answer: "háttér / díszlet",
              points: 5,
            },
            {
              revealed: false,
              answer: "mikrofon",
              points: 3,
            },
          ],
        },
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Egysorosok: Az igazi indok, amiért az ember inkább az önkiszolgáló kasszát választja.",
          answer: "-",
          point: 200,
          answerRevealed: false,
          videoId: "5NV6Rdv1a3I",
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Nevezz meg egy szakmát, ami közvetlenül kapcsolódik a színházhoz, de nem színész!",
          point: 300,
          answers: [
            {
              revealed: false,
              answer: "rendező",
              points: 36,
            },
            {
              revealed: false,
              answer: "dramaturg / író",
              points: 23,
            },
            {
              revealed: false,
              answer: "súgó / ügyelő",
              points: 19,
            },
            {
              revealed: false,
              answer: "hang / fény technikus",
              points: 13,
            },
            {
              revealed: false,
              answer: "jelmeztervező",
              points: 7,
            },
            {
              revealed: false,
              answer: "kellékes",
              points: 2,
            },
          ],
        },
        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Nevezz meg egy írót/költőt, akiről neveztek el utcát!",
          point: 400,
          answers: [
            {
              revealed: false,
              answer: "Petőfi Sándor",
              points: 34,
            },
            {
              revealed: false,
              answer: "József Attila",
              points: 27,
            },
            {
              revealed: false,
              answer: "Ady Endre",
              points: 19,
            },
            {
              revealed: false,
              answer: "Radnóti Miklós",
              points: 12,
            },
            {
              revealed: false,
              answer: "Arany János",
              points: 5,
            },
          ],
        },

        {
          type: "ff",
          played: false,
          revealed: false,
          question: "Mi az első dolog, amit egy színész a függöny legördülése után tesz?",
          point: 500,
          answers: [
            {
              revealed: false,
              answer: "kifújja a levegőt / sóhajt",
              points: 41,
            },
            {
              revealed: false,
              answer: "megkönnyebbül / ellazul",
              points: 22,
            },
            {
              revealed: false,
              answer: "leveszi a mikrofonját / jelmezt",
              points: 14,
            },
            {
              revealed: false,
              answer: "iszik",
              points: 7,
            },
            {
              revealed: false,
              answer: "meghajol / köszön",
              points: 6,
            },
          ],
        },
      ],
    },
    {
      name: "Püré",
      questions: [
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki a 2 előadó? Bónusz: Mik a számok címei?",
          answer: "Taylor Swift x Backstreet Boys",
          videoId: "ugOI_5Q3900",
          videoStart: 148,
          answerRevealed: false,
          point: 100,
          funfact: "Elisabeth Taylor, Everybody"
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki a 2 előadó? Bónusz: Mik a számok címei?",
          answer: "Nirvana x Dead or Alive",
          videoId: "-EmnNRw-cHE",
          videoStart: 24,
          answerRevealed: false,
          point: 200,
          funfact: "Smells Like Teen Spirit, You Spin Me Round (Like a Record)"
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki a 2 előadó? Bónusz: Mik a számok címei?",
          answer: "Carly Re Jepsen x DMX",
          videoId: "Fegs-XVKgnM",
          videoStart: 32,
          answerRevealed: false,
          point: 300,
          funfact: ""
        },
        {
          type: "minigame",
          played: false,
          revealed: false,
          question: "Egysorosok: Dolgok, amiket lehet mondani a lakásodra, de nem a párodra.",
          answer: "-",
          answerRevealed: false,
          point: 400,
          videoId: "3U_8bCVqoZs",
        },
        {
          type: "trivia",
          played: false,
          revealed: false,
          question: "Ki a 2 előadó? Bónusz: Mik a számok címei?",
          answer: "Mariah Carey x My Chemical Romance",
          videoId: "3zQ53oXITyk",
          videoStart: 49,
          answerRevealed: false,
          point: 500,
          funfact: "All I Want for Christmas Is You, Welcome to the Black Parade"
        },
      ]
    },
  ],
};

export {
  fakeData,
  realData,
  fakeCategories
};
