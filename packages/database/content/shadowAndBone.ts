import type { SeedUniverse } from "./types";

export const shadowAndBone: SeedUniverse = {
  slug: "shadow-and-bone",
  title: "Shadow and Bone",
  author: "Leigh Bardugo",
  tagline: "A country split by a strip of darkness, an army of Grisha conscripts and a crew of thieves: the Grishaverse kept as a war archive, with no master calendar and no clean sides.",
  editionLabel: "VOL. IV",
  ordinal: 4,
  themeKey: "shadow-and-bone",
  overviewTitle: "The Grishaverse",
  overview: "Ravka is a country that cannot cross its own middle. The Shadow Fold, a belt of darkness inhabited by blind, winged volcra, runs from the northern marches to the southern border and divides the country in two: the court in the east at Os Alta, and the western provinces that reach the True Sea. It was made, the novels say, by a Grisha whom history remembers as the Black Heretic, and no later attempt has closed it. For most Ravkans the Fold is simply a fact of geography, a thing to be routed around, garrisoned against or used.\n\nGrisha are the people whose bodies can work on the world: Corporalki Healers and Heartrenders, Etherealki Squallers, Inferni, Tidemakers and the legendary Sun Summoners, Materialki Alkemi and Fabrikators. In Ravka they are tested as children and conscripted into the Second Army, which trains at the Little Palace and is commanded by the Darkling, a Shadow Summoner. The First Army is the ordinary service of cartographers, riflemen and supply columns. The novels are exact about the difference between the two, and about the fact that the crown's protection of Grisha is also its claim on them.\n\nShadow and Bone, Siege and Storm and Ruin and Rising follow Alina Starkov, a cartographer's assistant from the Keramzin orphanage whose Sun Summoning surfaces when volcra attack a crossing of the Fold. She is taken east, taught by Baghra, shown to the court and turned into a national hope by a church and a monarchy that need a saint. The Darkling has been looking for a Sun Summoner for a long time, and his interest in Alina is inseparable from his interest in the Fold. Malyen Oretsev, her childhood friend and a tracker, is the person the court keeps using to reach her. The war that follows is fought against the Darkling and against the idea that a person's power can belong to a crown.\n\nSix of Crows and Crooked Kingdom change the register. In Ketterdam, a harbour city of canals and contracts on the island of Kerch, a crew led by Kaz Brekker is hired to break into Fjerda's Ice Court and retrieve the chemist behind jurda parem, a substance that multiplies Grisha power and binds its users into dependence. The job is financed by a merchant and haunted by states; the crew's loyalty to each other is the variable nobody priced. Where the trilogy is first-person and young, the duology is a study of debt, indenture and the cost of buying a life back.\n\nKing of Scars and Rule of Wolves return to Ravka, where Nikolai Lantsov holds a contested crown and Zoya Nazyalensky commands the Second Army, the post the Darkling once occupied. The novels keep their calendar loose and almost never date events on one shared count, so the atlas orders them by narrative sequence and marks certainty as relative. No screen adaptation is used in this volume. The map, the orders and the timetable come from the seven published books alone.",
  timelineNote: "The novels give no absolute calendar: Ravkan, Fjerdan, Shu and Kerch dates are rarely tied to one year. Events here are ordered by narrative sequence, with sortYear 1 to 6 standing for succession rather than a fixed reckoning, and each carries a RELATIVE certainty mark. Treat the order as firm and the intervals as unknown.",
  primaryWorks: [
    "Shadow and Bone (2012)",
    "Siege and Storm (2013)",
    "Ruin and Rising (2014)",
    "Six of Crows (2015)",
    "Crooked Kingdom (2016)",
    "King of Scars (2019)",
    "Rule of Wolves (2021)"
  ],
  map: {
    slug: "ravka-and-the-shadow-fold",
    name: "Ravka and the Shadow Fold",
    caption: "Original schematic of Ravka, the Fold that divides it and its neighbours Fjerda, Shu Han and Kerch. Positions follow the novels' descriptions; coastlines and distances are drawn for legibility.",
    summary: "The plate places Ravka between Fjerda to the north and Shu Han to the south, with the True Sea to the west and Kerch out in that sea. The Shadow Fold is a tear through the middle of Ravka, crossed only by the skiff route from Kribirsk. Os Alta, the Little Palace and Chernast sit in the east; the rivers, the Sikurzoi range, the northern woodlands and the border lines are placed for legibility, not surveyed.",
    centerLon: 0,
    centerLat: 0,
    zoom: 2,
    features: [
      {
        name: "The True Sea",
        kind: "SPECIAL",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -60,
                34
              ],
              [
                -22,
                34
              ],
              [
                -22,
                -34
              ],
              [
                -60,
                -34
              ],
              [
                -60,
                34
              ]
            ]
          ]
        },
        properties: {
          label: "The True Sea",
          labelLon: -44,
          labelLat: 4
        },
        sortOrder: 0
      },
      {
        name: "Ravka",
        kind: "LAND",
        locationSlug: "ravka",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -20,
                24
              ],
              [
                -14,
                24
              ],
              [
                -8,
                23
              ],
              [
                0,
                24
              ],
              [
                8,
                24
              ],
              [
                16,
                23
              ],
              [
                24,
                24
              ],
              [
                26,
                21
              ],
              [
                25,
                14
              ],
              [
                26,
                6
              ],
              [
                24,
                -2
              ],
              [
                26,
                -10
              ],
              [
                25,
                -17
              ],
              [
                22,
                -22
              ],
              [
                16,
                -22
              ],
              [
                8,
                -21.5
              ],
              [
                0,
                -22
              ],
              [
                -8,
                -22
              ],
              [
                -14,
                -22
              ],
              [
                -20,
                -22
              ],
              [
                -19,
                -15
              ],
              [
                -18,
                -8
              ],
              [
                -20,
                -1
              ],
              [
                -18,
                6
              ],
              [
                -20,
                13
              ],
              [
                -19,
                20
              ],
              [
                -20,
                24
              ]
            ]
          ]
        },
        properties: {
          label: "Ravka",
          labelLon: 10,
          labelLat: 8
        },
        sortOrder: 1
      },
      {
        name: "Fjerda",
        kind: "LAND",
        locationSlug: "fjerda",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -12,
                34
              ],
              [
                26,
                34
              ],
              [
                31,
                30
              ],
              [
                29,
                25
              ],
              [
                22,
                24
              ],
              [
                12,
                24
              ],
              [
                2,
                24
              ],
              [
                -8,
                25
              ],
              [
                -12,
                29
              ],
              [
                -12,
                34
              ]
            ]
          ]
        },
        properties: {
          label: "Fjerda",
          labelLon: 2,
          labelLat: 28
        },
        sortOrder: 2
      },
      {
        name: "Shu Han",
        kind: "LAND",
        locationSlug: "shu-han",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -8,
                -34
              ],
              [
                24,
                -34
              ],
              [
                31,
                -31
              ],
              [
                30,
                -25
              ],
              [
                24,
                -22
              ],
              [
                16,
                -22
              ],
              [
                8,
                -21.5
              ],
              [
                0,
                -22
              ],
              [
                -6,
                -22
              ],
              [
                -8,
                -27
              ],
              [
                -8,
                -34
              ]
            ]
          ]
        },
        properties: {
          label: "Shu Han",
          labelLon: 6,
          labelLat: -28
        },
        sortOrder: 3
      },
      {
        name: "Kerch",
        kind: "ISLAND",
        locationSlug: "kerch",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -40,
                -16
              ],
              [
                -34,
                -15
              ],
              [
                -29,
                -17
              ],
              [
                -26,
                -21
              ],
              [
                -27,
                -26
              ],
              [
                -31,
                -28
              ],
              [
                -37,
                -28
              ],
              [
                -40,
                -25
              ],
              [
                -41,
                -21
              ],
              [
                -40,
                -16
              ]
            ]
          ]
        },
        properties: {
          label: "Kerch",
          labelLon: -36,
          labelLat: -19
        },
        sortOrder: 4
      },
      {
        name: "The Shadow Fold",
        kind: "SPECIAL",
        locationSlug: "the-shadow-fold",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -1,
                18
              ],
              [
                -3,
                14
              ],
              [
                -1.5,
                10
              ],
              [
                -3,
                6
              ],
              [
                -1,
                2
              ],
              [
                -2.5,
                -2
              ],
              [
                -1,
                -6
              ],
              [
                -3,
                -10
              ],
              [
                -1,
                -14
              ],
              [
                0,
                -18
              ],
              [
                3,
                -18
              ],
              [
                1.5,
                -14
              ],
              [
                4,
                -10
              ],
              [
                2,
                -6
              ],
              [
                3.5,
                -2
              ],
              [
                2,
                2
              ],
              [
                4,
                6
              ],
              [
                2,
                10
              ],
              [
                3.5,
                14
              ],
              [
                3,
                18
              ],
              [
                -1,
                18
              ]
            ]
          ]
        },
        properties: {
          label: "The Shadow Fold",
          labelLon: -1,
          labelLat: 0
        },
        sortOrder: 5
      },
      {
        name: "Ravkan woodlands",
        kind: "FOREST",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                9,
                16
              ],
              [
                18,
                17
              ],
              [
                20,
                13
              ],
              [
                17,
                8
              ],
              [
                11,
                8
              ],
              [
                8,
                12
              ],
              [
                9,
                16
              ]
            ]
          ]
        },
        properties: {
          label: "Ravkan woodlands",
          labelLon: 14,
          labelLat: 12.5
        },
        sortOrder: 6
      },
      {
        name: "East Ravkan river",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              4,
              14
            ],
            [
              6,
              9
            ],
            [
              7,
              4
            ],
            [
              9,
              0
            ],
            [
              12,
              -4
            ],
            [
              15,
              -9
            ],
            [
              18,
              -14
            ],
            [
              20,
              -18
            ]
          ]
        },
        properties: {
          label: "East Ravkan river",
          labelLon: 9,
          labelLat: -1
        },
        sortOrder: 7
      },
      {
        name: "West Ravkan river",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -10,
              14
            ],
            [
              -12,
              9
            ],
            [
              -10,
              4
            ],
            [
              -12,
              -1
            ],
            [
              -14,
              -6
            ],
            [
              -15,
              -11
            ],
            [
              -16,
              -16
            ],
            [
              -17,
              -20
            ]
          ]
        },
        properties: {
          label: "West Ravkan river",
          labelLon: -13,
          labelLat: -4
        },
        sortOrder: 8
      },
      {
        name: "The Sikurzoi",
        kind: "MOUNTAIN_RANGE",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -8,
              -20.5
            ],
            [
              -2,
              -21.3
            ],
            [
              5,
              -20.8
            ],
            [
              12,
              -21.2
            ],
            [
              19,
              -20.6
            ],
            [
              24,
              -19.5
            ]
          ]
        },
        properties: {
          label: "The Sikurzoi",
          labelLon: 8,
          labelLat: -19.2
        },
        sortOrder: 9
      },
      {
        name: "Post road to Chernast",
        kind: "ROAD",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              6,
              4
            ],
            [
              10,
              8
            ],
            [
              14,
              12
            ],
            [
              17,
              16
            ],
            [
              20,
              19
            ]
          ]
        },
        properties: {
          label: "Post road to Chernast",
          labelLon: 12,
          labelLat: 10
        },
        sortOrder: 10
      },
      {
        name: "Kribirsk crossing",
        kind: "ROUTE",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -7.5,
              -2
            ],
            [
              -4,
              -1.5
            ],
            [
              -1,
              0
            ],
            [
              1.5,
              0.5
            ],
            [
              4,
              2
            ],
            [
              6,
              3.5
            ]
          ]
        },
        properties: {
          label: "Kribirsk crossing",
          labelLon: -4.5,
          labelLat: -2.5
        },
        sortOrder: 11
      },
      {
        name: "Ravka-Fjerda border",
        kind: "BORDER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -12,
              25
            ],
            [
              -6,
              24.5
            ],
            [
              0,
              24
            ],
            [
              8,
              24
            ],
            [
              16,
              23.5
            ],
            [
              24,
              24
            ],
            [
              29,
              25
            ]
          ]
        },
        properties: {
          label: "Ravka-Fjerda border",
          labelLon: 10,
          labelLat: 24.6
        },
        sortOrder: 12
      },
      {
        name: "Ravka-Shu Han border",
        kind: "BORDER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -8,
              -22
            ],
            [
              0,
              -22
            ],
            [
              8,
              -21.5
            ],
            [
              16,
              -22
            ],
            [
              24,
              -22
            ],
            [
              30,
              -23
            ]
          ]
        },
        properties: {
          label: "Ravka-Shu Han border",
          labelLon: 8,
          labelLat: -22.6
        },
        sortOrder: 13
      },
      {
        name: "Ravka",
        kind: "SPECIAL",
        locationSlug: "ravka",
        geometry: {
          type: "Point",
          coordinates: [
            10,
            8
          ]
        },
        properties: {
          label: "Ravka",
          labelLon: 10,
          labelLat: 8
        },
        sortOrder: 14
      },
      {
        name: "The Shadow Fold",
        kind: "SPECIAL",
        locationSlug: "the-shadow-fold",
        geometry: {
          type: "Point",
          coordinates: [
            -2,
            0
          ]
        },
        properties: {
          label: "The Shadow Fold",
          labelLon: -2,
          labelLat: 0
        },
        sortOrder: 15
      },
      {
        name: "Os Alta",
        kind: "SPECIAL",
        locationSlug: "os-alta",
        geometry: {
          type: "Point",
          coordinates: [
            6,
            4
          ]
        },
        properties: {
          label: "Os Alta",
          labelLon: 6,
          labelLat: 4
        },
        sortOrder: 16
      },
      {
        name: "Little Palace",
        kind: "SPECIAL",
        locationSlug: "little-palace",
        geometry: {
          type: "Point",
          coordinates: [
            5.5,
            6.5
          ]
        },
        properties: {
          label: "Little Palace",
          labelLon: 5.5,
          labelLat: 6.5
        },
        sortOrder: 17
      },
      {
        name: "Kribirsk",
        kind: "SPECIAL",
        locationSlug: "kribirsk",
        geometry: {
          type: "Point",
          coordinates: [
            -7.5,
            -2
          ]
        },
        properties: {
          label: "Kribirsk",
          labelLon: -7.5,
          labelLat: -2
        },
        sortOrder: 18
      },
      {
        name: "Fjerda",
        kind: "SPECIAL",
        locationSlug: "fjerda",
        geometry: {
          type: "Point",
          coordinates: [
            2,
            28
          ]
        },
        properties: {
          label: "Fjerda",
          labelLon: 2,
          labelLat: 28
        },
        sortOrder: 19
      },
      {
        name: "Shu Han",
        kind: "SPECIAL",
        locationSlug: "shu-han",
        geometry: {
          type: "Point",
          coordinates: [
            6,
            -28
          ]
        },
        properties: {
          label: "Shu Han",
          labelLon: 6,
          labelLat: -28
        },
        sortOrder: 20
      },
      {
        name: "Kerch",
        kind: "SPECIAL",
        locationSlug: "kerch",
        geometry: {
          type: "Point",
          coordinates: [
            -33,
            -24
          ]
        },
        properties: {
          label: "Kerch",
          labelLon: -33,
          labelLat: -24
        },
        sortOrder: 21
      },
      {
        name: "Ketterdam",
        kind: "SPECIAL",
        locationSlug: "ketterdam",
        geometry: {
          type: "Point",
          coordinates: [
            -33,
            -22
          ]
        },
        properties: {
          label: "Ketterdam",
          labelLon: -33,
          labelLat: -22
        },
        sortOrder: 22
      },
      {
        name: "Chernast",
        kind: "SPECIAL",
        locationSlug: "chernast",
        geometry: {
          type: "Point",
          coordinates: [
            20,
            19
          ]
        },
        properties: {
          label: "Chernast",
          labelLon: 20,
          labelLat: 19
        },
        sortOrder: 23
      }
    ]
  },
  eras: [
    {
      slug: "before-the-fold",
      name: "Before the Fold",
      order: 1,
      startLabel: "Before the creation of the Shadow Fold",
      endLabel: "The creation of the Shadow Fold",
      summary: "The long prologue before the Black Heretic made the Fold, when Ravka's orders, court and grudges took the shapes the novels inherit.",
      body: "The novels give no dates for the era before the Fold, only a distance: the Darkling is hundreds of years old, and the history that made him is a history of Grisha persecuted, collected and used by kings. Little of the period is dramatized. It is the long prologue that explains why a man might decide that a country of his own would keep his people safe.\n\nThe atlas leaves this phase deliberately thin. It exists to mark a boundary, not to be populated: the making of the Fold ends it, and the centuries of Ravkan geography and grudges that follow carry the real weight of the setting. The orders and the crown both have roots here, and the novels treat their origins as bloodier than their present arrangements suggest.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "the-fold-years",
      name: "The Fold Years",
      order: 2,
      startLabel: "The creation of the Shadow Fold",
      endLabel: "The start of the civil war",
      summary: "The decades in which the Fold divides Ravka, crossings become military operations, and Grisha service hardens into a border war.",
      body: "Between the making of the Fold and the opening of Shadow and Bone, Ravka lives around the Fold. East and west trade by convoy, the crossing at Kribirsk becomes a garrison town, and the Second Army is deployed to wars it cannot win outright against Fjerda and Shu Han. Grisha are conscripted across the country and treated, depending on the town, as soldiers, curiosities or witches.\n\nThis is the period the trilogy assumes rather than shows: an old conflict with a fixed line and a long casualty list. The novels mention wars, border campaigns and generations of the Darkling's service without giving them a calendar. In the atlas, the events of Shadow and Bone are placed at the end of this era, when Alina's light interrupts the pattern.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "siege-and-storm"
        }
      ]
    },
    {
      slug: "the-civil-war",
      name: "The Civil War",
      order: 3,
      startLabel: "The Darkling's break with the crown",
      endLabel: "The end of the fighting",
      summary: "The war inside Ravka between the Darkling's Second Army and its loyalists, fought from Os Alta to the Fold and ended by Alina's sacrifice.",
      body: "The Darkling's claim to rule, and the army that backs him, split Ravka into competing powers: Grisha regiments, First Army units on both sides, the church and the Apparat with their own saint, and the loyalist nobles gathered around Nikolai Lantsov. The war is fought around Os Alta and the Fold, and neither side can win it cleanly while Fjerda and Shu Han press the borders.\n\nThe civil war is the trilogy's real subject once the Fold's mystery has been explained. It ends in Ruin and Rising when the Darkling is killed and the Fold is unmade, but the country that comes out of it is poorer, more divided and more dependent on the Grisha it mistrusted. The atlas places the war after the winter fete in narrative order, with no year attached.",
      sources: [
        {
          slug: "siege-and-storm"
        },
        {
          slug: "ruin-and-rising"
        }
      ]
    },
    {
      slug: "after-the-civil-war",
      name: "After the Civil War",
      order: 4,
      startLabel: "The end of the fighting",
      endLabel: "The present of Rule of Wolves",
      summary: "The post-war years of Nikolai's crown, Ravka's rebuilding, the Ice Court job in Ketterdam and the crises of King of Scars.",
      body: "After the civil war Ravka has a king, a Second Army to rebuild and a countryside to resettle. Nikolai Lantsov's crown is contested by his own court and by the Cult of the Starless Saint, while Zoya Nazyalensky takes the general's rank. The peace is real but thin, and the novels are explicit about how much of the old state survives in the new one.\n\nThe Ketterdam duology belongs to these years as much as to Kerch: the Ice Court job is planned after Ravka's war, and the jurda parem it chases starts a crisis that outlives the crew. King of Scars and Rule of Wolves push the timeline further, with Fjerda and Shu Han renewing their pressure on Ravka. The atlas keeps these later books in the same collection because the novels treat them as one history, not a separate world.",
      sources: [
        {
          slug: "six-of-crows"
        },
        {
          slug: "king-of-scars"
        }
      ]
    }
  ],
  characters: [
    {
      slug: "alina-starkov",
      name: "Alina Starkov",
      epithet: "Sun Summoner",
      born: "Keramzin, Ravka; date not given",
      people: "Grisha (Etherealki)",
      role: "Cartographer; Sun Summoner",
      summary: "Cartographer's assistant whose Sun Summoning surfaces on a crossing of the Shadow Fold, making her the first Sun Summoner Ravka has seen in generations.",
      body: "Alina Starkov grows up at the orphanage in Keramzin beside Malyen Oretsev, is tested for Grisha power as a child and passed over, and joins the First Army as a cartographer. Her life is small, posted to the map corps, and then a sandskiff enters the Shadow Fold and volcra come for the crew. Light rises from her hands without training. The court, the Second Army and the Apparat's church all recognize the same opportunity at once.\n\nAt the Little Palace she is a soldier, a student and a symbol at the same time. Baghra teaches her to summon; the Darkling teaches her what he wants from it. Alina's power is real, but the books keep asking who owns it: the crown that would use her, the army that would field her, the saint's cult that would worship her, or the girl from Keramzin who wants to choose.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "siege-and-storm"
        },
        {
          slug: "ruin-and-rising"
        }
      ],
      died: "Alive at the close of Rule of Wolves"
    },
    {
      slug: "malyen-oretsev",
      name: "Malyen Oretsev",
      epithet: "Mal",
      born: "Keramzin, Ravka; date not given",
      people: "Ravkan",
      role: "Tracker, First Army",
      summary: "Alina's childhood friend and a gifted tracker from Keramzin, whose talent for finding things carries him across the Fold and into the wars around it.",
      body: "Mal Oretsev grows up with Alina at the Keramzin orphanage and joins the First Army as a tracker. He is the one who finds the herd of white stags, the old paths through the northern woods and, for most of the trilogy, Alina. His talent is practical rather than magical, and the books are careful to show how quickly practical skills are converted into military assets.\n\nHis role in the war is to be needed. The court watches him because Alina cares about him, commanders use him because he can find anything, and the Darkling understands both facts. Mal's own story is about what a person owes to the country that drafted him and to the friend who became a weapon. He is at his most useful when nobody is asking him to be a hero.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "siege-and-storm"
        },
        {
          slug: "ruin-and-rising"
        }
      ],
      died: "Alive at the close of Rule of Wolves"
    },
    {
      slug: "the-darkling",
      name: "The Darkling",
      epithet: "The Black Heretic",
      people: "Grisha (Etherealki)",
      role: "Commander of the Second Army",
      summary: "The commander of Ravka's Second Army and the most powerful Shadow Summoner alive, who has spent centuries shaping Grisha history toward his own claim.",
      body: "The Darkling is the most powerful Shadow Summoner in Ravka and commands the Second Army from the Little Palace. His past is deliberately withheld; the novels let other characters call him the Black Heretic and leave his birth name out. He has lived long enough to see Grisha hunted in Fjerda and Shu Han and bound by indenture in Kerch, and he draws a conclusion from it: that safety, for Grisha, means a country run by one of them.\n\nHis plan turns on the Shadow Fold, which he made in an earlier age and means to use as a weapon, and on Alina, the Sun Summoner he has been looking for. The books make him persuasive before they make him dangerous: he offers Grisha protection and a future, then asks them to trade their allegiance for it. His charm is bureaucratic as much as personal, and that is what makes him difficult to refuse.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "siege-and-storm"
        },
        {
          slug: "ruin-and-rising"
        }
      ],
      born: "Not dated; older than the Shadow Fold",
      died: "No final death recorded in the seven books"
    },
    {
      slug: "genya-safin",
      name: "Genya Safin",
      epithet: "Tailor of the Grand Palace",
      people: "Grisha (Corporalki)",
      role: "Tailor at the Ravkan court; spy and healer's assistant",
      summary: "A Corporalki Tailor attached to the Ravkan court, who alters faces and bodies with Grisha craft and learns how the palace keeps its secrets.",
      body: "Genya Safin is a Tailor, a rare Corporalki speciality that changes the body's surface: scars, hair, the shape of a face. She works in the Grand Palace rather than the Little Palace, mending the queen's appearance and negotiating the court from a position with almost no official standing. Everyone notices her; almost no one counts her.\n\nHer friendship with Alina is one of the few honest exchanges in the first book. Genya teaches her how to dress, how to be looked at and how to read what the court wants from a young woman with power, because she has been doing the same work for herself. Later, what she does with those skills is one of the series' harder questions about survival.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "ruin-and-rising"
        },
        {
          slug: "king-of-scars"
        }
      ],
      born: "Ravka; date not given",
      died: "Alive at the close of Rule of Wolves"
    },
    {
      slug: "nikolai-lantsov",
      name: "Nikolai Lantsov",
      epithet: "Sturmhond",
      people: "Ravkan",
      role: "King of Ravka; privateer Sturmhond",
      summary: "The younger Lantsov prince, sailor and privateer Sturmhond, who returns to Ravka to claim a throne he is not sure he wants.",
      body: "Nikolai Lantsov is the second son of the Ravkan king and is presumed dead at the start of the trilogy. He reappears as Sturmhond, a privateer with a ship, a crew and a talent for reinvention, and gradually lets people see the prince underneath. He is clever, vain about cleverness and more useful in a room than his family has been for years.\n\nWhen the civil war ends, Nikolai is crowned and inherits a state with old debts, a hostile northern neighbour and a church that prefers miracle stories to administration. King of Scars and Rule of Wolves put him on the throne and then test him, with the monster the Darkling left in him and with the question of how a king can rule Grisha without owning them. He is the series' best case for why someone might want the job.",
      sources: [
        {
          slug: "siege-and-storm"
        },
        {
          slug: "ruin-and-rising"
        },
        {
          slug: "king-of-scars"
        }
      ],
      born: "Ravka; date not given",
      died: "Alive at the close of Rule of Wolves"
    },
    {
      slug: "zoya-nazyalensky",
      name: "Zoya Nazyalensky",
      epithet: "Squaller",
      people: "Suli; Grisha (Etherealki)",
      role: "General of the Second Army",
      summary: "A Suli Squaller who begins as a rival at the Little Palace and becomes one of Ravka's most senior soldiers, general of the Second Army.",
      body: "Zoya Nazyalensky is a Squaller from the Suli, trained at the Little Palace and favoured by the Darkling. She is proud, exacting and, in the first book, openly hostile to Alina, whom she reads as an upstart handed the role Zoya was raised to fill. Her rise through the Second Army is made in the shadow of the Darkling's favour and then against it.\n\nBy King of Scars she commands the Second Army, and the books let her grow into the job rather than assume she deserves it. Zoya's loyalty is to Ravka as a place and to the soldiers in it, not to a court that has always found her foreign, and her power grows beyond the role she was trained for. She is the series' answer to what a Darkling might have become if the same talent had been put to service instead of to rule.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "king-of-scars"
        }
      ],
      born: "Suli; date not given",
      died: "Alive at the close of Rule of Wolves"
    },
    {
      slug: "baghra",
      name: "Baghra",
      people: "Grisha (Etherealki)",
      role: "Teacher; Shadow Summoner",
      summary: "The Darkling's mother and a Shadow Summoner who teaches at the Little Palace, keeping a long and furious memory of what Grisha have survived.",
      body: "Baghra is old by the standards of anyone at the Little Palace and blind, and she teaches Etherealki girls in a hut on the palace grounds. Her lessons are rough, practical and designed to break comfort: light is a muscle, not a gift. She knows more about the Darkling than anyone living and says less than she knows until she has to.\n\nShe is also his mother, a fact the first book withholds until it matters. Baghra has survived the persecution of Grisha across Ravka, Fjerda and Shu Han and has made her own compromises along the way; the books do not treat her as innocent, only as a witness who has decided, late, to act. Her warnings to Alina are the first real crack in the Darkling's careful story.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ],
      epithet: "Daughter of Ilya Morozova",
      born: "Not dated; born long before the Shadow Fold",
      died: "Dead by the close of Ruin and Rising"
    },
    {
      slug: "kaz-brekker",
      name: "Kaz Brekker",
      epithet: "Dirtyhands",
      people: "Kerch",
      role: "Lieutenant of the Dregs; planner of the Ice Court job",
      summary: "A Ketterdam thief who runs the crew hired for the Ice Court job, known for debts, gloves and a talent for finding the door nobody expected.",
      body: "Kaz Brekker came to Ketterdam from a farm as a boy and rose through the Barrel as a thief, pickpocket and planner. He is second-in-command of the Dregs and runs his own crew inside it: Inej for climbing and silence, Jesper for the guns, Nina for the heart, Wylan for the chemistry. His reputation rests on what he knows about other people, and on the way he keeps his hands covered.\n\nHe is offered the Ice Court job because he is the only thief in the city who will take it. His motive is not the money, though the money is real: the job might buy back something he lost, and the planning of it lets him keep the world at a distance. Kaz's careful cruelties and occasional loyalties are the duology's central study in what a debt does to a person who has decided never to be in anyone's power again.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ],
      born: "Kerch; date not given",
      died: "Alive at the close of Crooked Kingdom"
    },
    {
      slug: "inej-ghafa",
      name: "Inej Ghafa",
      epithet: "The Wraith",
      people: "Suli",
      role: "Spy, climber and Dregs crew member",
      summary: "A Suli acrobat bound to a Ketterdam pleasure house until Kaz frees her, and afterward the Dregs' spy and the crew's quietest conscience.",
      body: "Inej Ghafa was a girl from a Suli caravan before she was sold into an indenture at the Menagerie in Ketterdam. Kaz Brekker gets her out of the pleasure house and into the Dregs, where she works as a spy, a climber and a watcher. Her nickname in the Barrel is the Wraith, and the books give her a faith in her saints that survives the city's worst rooms.\n\nShe is the crew's moral measure without being written as a simple one. Inej wants her freedom, the return of her family's good name and a ship of her own, and she does not pretend those wants are smaller than Kaz's plans. Her conversations with Kaz are about the distance between loyalty and possession; the duology lets her name that distance out loud.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ],
      born: "Suli caravan; date not given",
      died: "Alive at the close of Crooked Kingdom"
    },
    {
      slug: "jesper-fahey",
      name: "Jesper Fahey",
      people: "Zemini; Grisha",
      role: "Marksman; Dregs crew member",
      summary: "A Zemini marksman with a gambling habit and a Grisha secret, recruited into the Dregs crew for the Ice Court job.",
      body: "Jesper Fahey grew up on a farm in Novyi Zem and was sent to Ketterdam for an education he did not attend. He is the crew's best shot and its most charming talker, and he loses money at cards with a consistency that looks like a second talent. The Dregs tolerate his debts because he is useful and because Kaz suspects that useful and reliable are different problems.\n\nHis family and the reason he left are handled lightly until the duology needs them; the books are more interested in what he does for the crew than in where he came from. Jesper is a Grisha who hides it, and his arc turns on choosing people over probability. His father's expectations and his own fear of being pinned to one place are the two forces the heist pulls against each other.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ],
      epithet: "The crew's sharpshooter",
      born: "Novyi Zem; date not given",
      died: "Alive at the close of Crooked Kingdom"
    }
  ],
  locations: [
    {
      slug: "ravka",
      name: "Ravka",
      kind: "REGION",
      summary: "A kingdom split by the Shadow Fold, with its court in the east, its ports in the west and Grisha conscripts in the middle.",
      body: "Ravka is the kingdom at the centre of the novels: a state squeezed between Fjerda to the north and Shu Han to the south, with the True Sea on its western flank. The Shadow Fold runs through its middle, so the east and the west reach each other by sandskiff convoy, by soldier or not at all. Os Alta holds the court; Kribirsk holds the crossing.\n\nThe books present Ravka as a state like any other in their world: a crown, a church, a first army of ordinary soldiers and a second army of Grisha. Its wars are expensive, its nobles are slow, and its Grisha are both protected and owned. The novels never use a single calendar for it, so its old history is measured in generations and centuries rather than years.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "king-of-scars"
        }
      ]
    },
    {
      slug: "the-shadow-fold",
      name: "The Shadow Fold",
      kind: "LANDMARK",
      summary: "A belt of unnatural darkness through the heart of Ravka, also called the Unsea, home to volcra and crossed only by guarded sandskiff convoys.",
      body: "The Shadow Fold is a strip of blackness that cuts Ravka in two, running roughly north to south from the northern border country down toward the southern mountains. Inside it there is no ordinary light, no road and no settled town; volcra hunt by sound, and crossings are made by sandskiff under arms. Characters also call it the Unsea, a name that admits what it is: sea without water, a wound in the country's middle.\n\nThe Fold was made by a Grisha whom history remembers as the Black Heretic, and it held until Alina's time. In the first two books it is a fact of geography and a military problem; by the end of Ruin and Rising it is destroyed, and the passage through it becomes one more thing Ravka has to rebuild. The atlas marks it as a physical tear in the map rather than a border, because the novels treat it as terrain.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "ruin-and-rising"
        }
      ]
    },
    {
      slug: "os-alta",
      name: "Os Alta",
      kind: "SETTLEMENT",
      parentSlug: "ravka",
      summary: "Ravka's capital in the east, seat of the Grand Palace, the royal court and the church, and the city that hosts the Little Palace.",
      body: "Os Alta is the eastern capital of Ravka and the centre of its official life. The Grand Palace holds the king's court; the Little Palace on its grounds holds the Second Army; the cathedral and the Apparat's following crowd the city whenever there is a saint to display. With the Fold blocking the overland route from the western provinces, Os Alta is where the court is most insulated from its own border.\n\nThe winter fete in Shadow and Bone gives the city its one great set piece: a ball, a demonstration of Grisha power and a warning that sends Alina away. What the novels stress about Os Alta is proximity: the palace, the army school and the church are within walking distance of one another, which makes the politics a matter of corridors.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "little-palace",
      name: "The Little Palace",
      kind: "LANDMARK",
      parentSlug: "os-alta",
      summary: "The Second Army's school, barracks and headquarters on the grounds of Os Alta, where Grisha are trained and displayed to the court.",
      body: "The Little Palace is the Second Army's home: a building in the grounds of Os Alta with dormitories, training rooms, workshops and a hall where Grisha are shown off to visitors. It is where Alina is brought after her power wakes, where Baghra keeps her hut, and where the Darkling governs the Grisha of Ravka. The building is at once a school and a garrison.\n\nThe novels use the palace to stage the difference between Grisha and the rest of Ravka: comfortable, insulated and never quite safe. Its privileges come with the duty to serve the crown, and its students are watched by a court that is suspicious of them and by a commander who is using them. The winter fete and the escape that follows both turn on who can move through its halls.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "kribirsk",
      name: "Kribirsk",
      kind: "SETTLEMENT",
      parentSlug: "ravka",
      summary: "A Ravkan town on the western edge of the Shadow Fold, the staging point for sandskiff crossings and the army's route to the east.",
      body: "Kribirsk sits on the western side of the Shadow Fold and exists, in the novels, mostly as a crossing: the town where convoys form, troops wait for a weather window and sandskiffs are loaded for the passage east. It is army country, with a garrison, a dockside and the kind of transit population that keeps its business to itself.\n\nThe opening set piece of Shadow and Bone takes place on a Kribirsk crossing, when the volcra attack and Alina's light answers. From then on the town is a place the story passes through rather than returns to, the edge of the known map and the point where the Fold stops being a line on paper and becomes a thing with a body count.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "fjerda",
      name: "Fjerda",
      kind: "REGION",
      summary: "The northern kingdom across the border from Ravka, religiously conservative, cold and home of the Drüskelle, hunters of Grisha.",
      body: "Fjerda is Ravka's northern neighbour: a cold country of forest, fjord and long winters, ruled by a warrior aristocracy and served by the Drüskelle, an order sworn to the god Djel and to the hunting of Grisha. Its warriors and its fortress, the Ice Court, are the setting for a northern heist in Six of Crows and for the border politics of King of Scars.\n\nFjerda is an enemy with a world of its own: a faith that names Grisha witches, a warrior order that hunts them and a court that reasons from its own history. The series gives Fjerdan characters the same weight as Ravkan ones, from the Drüskelle Matthias Helvar to the soldiers at the Ice Court, and its hostility to Ravka has causes the books take seriously.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "six-of-crows"
        }
      ]
    },
    {
      slug: "shu-han",
      name: "Shu Han",
      kind: "REGION",
      summary: "The southern empire bordering Ravka, a rival power and the place where jurda parem was made.",
      body: "Shu Han is the southern empire across the Sikurzoi, a rival to Ravka with its own court, army and Grisha traditions. The novels use it less as a setting than as a pressure: a border that has to be garrisoned, a market for amplifiers and a source of the chemicals and knowledge that produce jurda parem. Ravkan characters speak of it with the mix of contempt and fear that a long rivalry produces.\n\nSix of Crows makes Shu Han specific. The chemist Bo Yul-Bayur develops parem in a Shu facility, and the drug's existence puts a countdown on the whole Grishaverse: any state that can mass-produce it can turn Grisha into weapons and addicts. King of Scars and Rule of Wolves keep the Shu border live, with the empire one of the threats pressing in on Nikolai's restored throne.",
      sources: [
        {
          slug: "six-of-crows"
        },
        {
          slug: "king-of-scars"
        }
      ]
    },
    {
      slug: "kerch",
      name: "Kerch",
      kind: "REGION",
      summary: "An island nation of merchants and bankers west of Ravka, whose capital Ketterdam runs on trade, contracts and indenture.",
      body: "Kerch is a small maritime republic of islands in the True Sea, governed less by a crown than by its Merchant Council and its credit. Its capital, Ketterdam, is a port of canals, guilds, banks and pleasure houses, where anything can be bought and most of the people are in debt. Kerch is the Grishaverse's commercial heart and its least sentimental place.\n\nThe country's law permits indenture, which is how Inej Ghafa and many other arrivals end up bound to contracts in the Barrel, and its distance from the northern and southern wars makes it useful to every side. Six of Crows is a Ketterdam book first: the Ice Court job is planned in rented rooms and financed by a Kerch merchant, and the city's gangs are part of its economy rather than an exception to it.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ]
    },
    {
      slug: "ketterdam",
      name: "Ketterdam",
      kind: "SETTLEMENT",
      parentSlug: "kerch",
      summary: "Kerch's capital and chief port, a city of canals, guilds and gangs where the Dregs run their trade from the Barrel.",
      body: "Ketterdam is Kerch's capital and the busiest port in the Grishaverse, built on canals and divided between the Exchange, the government quarter and the Barrel, its entertainment district. It is a place of guild franchises, contracts and casinos, where the legal and the criminal are separated by a fee. The Dregs work out of the Barrel, and the Crow Club is one of their fronts.\n\nThe city gives Six of Crows its texture: fog, rain, card tables, hired muscle and the sound of canal water. Ketterdam is also where the duology's moral questions are sharpest, because Grisha fleeing persecution elsewhere can be bought, hired or held on contract here. Kaz's crew is a Ketterdam crew: loyalties priced in kruge and tested when the price goes up.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ]
    },
    {
      slug: "chernast",
      name: "Chernast",
      kind: "LANDMARK",
      parentSlug: "ravka",
      summary: "A Ravkan fortress on the northern frontier, one of the posts that watches the Fjerdan border.",
      body: "Chernast is a fortified post on Ravka's northern frontier, one of the installations that guard the approach from Fjerda. It appears in the border campaigns of the trilogy as a garrison and a waypoint, the kind of place where the map gives a name to a road and a commander gives it a purpose. The novels do not describe it in detail, and the atlas keeps its position schematic.\n\nIts interest for the atlas is what it represents: Ravka's northern military effort is spread across forts like Chernast, each of which needs men, supply and a reason to exist. In King of Scars and Rule of Wolves the northern border is a live front again, and the forts that were background in the first trilogy acquire the weight of the later books' politics.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    }
  ],
  factions: [
    {
      slug: "second-army",
      name: "The Second Army",
      kind: "INSTITUTION",
      seat: "The Little Palace, Os Alta",
      summary: "Ravka's Grisha army, trained at the Little Palace and commanded by the Darkling, then by Zoya Nazyalensky, and legally owned by the crown.",
      body: "The Second Army is Ravka's Grisha force: Etherealki summoners, Corporalki Healers and Heartrenders, Materialki Fabrikators, grouped in regiments under the Little Palace. Its soldiers are stronger than ordinary troops, fewer in number and bound by a draft that begins when they are children. The Darkling commands it for most of the trilogy, which makes it both the kingdom's best defence and its most dangerous internal power.\n\nAfter the civil war the army is reorganized under Nikolai Lantsov's crown, with Zoya Nazyalensky holding the general's rank in King of Scars. The Second Army's problem, throughout the books, is the same as Alina's: its members are useful to the state and therefore never quite free of it.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "king-of-scars"
        }
      ],
      motto: "Stronger than ordinary soldiers.",
      accent: "#3E5C6B"
    },
    {
      slug: "first-army",
      name: "The First Army",
      kind: "INSTITUTION",
      seat: "Ravka",
      summary: "Ravka's regular army of cartographers, riflemen and supply troops, the service Alina and Mal belong to before the Grisha take them.",
      body: "The First Army is the ordinary army: conscripts and volunteers, cartographers, riflemen, sappers, medics and supply columns. It fights Ravka's wars with powder and discipline and provides the maps the Second Army uses. Alina and Mal serve in it at the start of Shadow and Bone, she as a cartographer's assistant and he as a tracker.\n\nThe novels are interested in the hierarchy between the two armies. First Army soldiers resent Grisha privilege and fear Grisha power, and the crown relies on both. In the civil war the First Army splits: parts of it follow the Darkling, others hold to the crown or to Nikolai, and the ordinary soldier is left to decide which uniform still means anything.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "ruin-and-rising"
        }
      ],
      motto: "By powder, discipline and maps.",
      accent: "#6C5B45"
    },
    {
      slug: "the-dregs",
      name: "The Dregs",
      kind: "ORGANIZATION",
      seat: "The Barrel, Ketterdam",
      summary: "A Ketterdam gang working out of the Barrel, whose lieutenant Kaz Brekker builds the crew that robs the Ice Court.",
      body: "The Dregs are a gang in Ketterdam's Barrel, one of many crews that divide the city's vice and protection rackets. Their headquarters is the Slat, and their business includes the Crow Club; their lieutenant, Kaz Brekker, is second-in-command to the gang's owner and the man who actually makes their plans. In Six of Crows the Dregs supply the crew, the debts and the grudges that drive the Ice Court job.\n\nThe gang is a business before it is a family, and the books are precise about the difference. Kaz's crew are Dregs only by affiliation; their loyalty is to the job and to each other, and the gang's code is enforced by money and reputation. By Crooked Kingdom the crew's standing with the Dregs is part of the larger fight over who will own Ketterdam's future.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ],
      motto: "No saints in the Barrel.",
      accent: "#3C3A3F"
    },
    {
      slug: "the-druskelle",
      name: "The Drüskelle",
      kind: "ORDER",
      seat: "Fjerda",
      summary: "Fjerda's warrior-hunters, sworn to Djel and dedicated to finding and destroying Grisha, and the reason Ravka's Grisha live behind walls.",
      body: "The Drüskelle are an order of Fjerdan fighters who hunt Grisha, believing them witches and servants of the enemy of their god, Djel. They are trained and legal within Fjerda; their recruits are raised in the order from boyhood, taught that the hunt is a sacred duty. Their commander, Jarl Brum, leads the order and its campaigns.\n\nSix of Crows puts a former Drüskelle, Matthias Helvar, at the centre of the crew and uses him to show how the order's teaching can be carried by someone decent and then broken. King of Scars continues the order's campaign against Grisha as a matter of Fjerdan state policy. The novels do not make the Drüskelle a mob: they are an institution with a doctrine, and that is what makes them frightening.",
      sources: [
        {
          slug: "six-of-crows"
        },
        {
          slug: "king-of-scars"
        }
      ],
      motto: "Djel's hunters.",
      accent: "#44594A"
    },
    {
      slug: "the-ravkan-crown",
      name: "The Ravkan Crown",
      kind: "REALM",
      seat: "Os Alta",
      summary: "The Ravkan monarchy and court at Os Alta, which claims the country's Grisha as its soldiers and its saints as its own.",
      body: "The Ravkan Crown is the monarchy and the court around it: the king, the royal family, the nobles and the ministries that run the country's wars. It sits in Os Alta and draws its legitimacy from a mix of old conquest, the Ravkan church and the useful memory of a saint. Its claim on the Second Army is the central political fact of the trilogy.\n\nThe crown's weakness is that it cannot fight its own wars without Grisha and cannot fully trust the Grisha it conscripts. In Shadow and Bone the Darkling turns against it, in Ruin and Rising Nikolai Lantsov inherits what is left of it, and in King of Scars the question is whether a reformist king can hold a crown that its nobles, its church and its neighbours all want to reshape. The novels treat the monarchy as a machine that outlives the people who operate it.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "ruin-and-rising"
        }
      ],
      motto: "The crown endures.",
      accent: "#8A6B3F"
    }
  ],
  events: [
    {
      slug: "the-creation-of-the-shadow-fold",
      name: "The Creation of the Shadow Fold",
      dateLabel: "Relative 1 · centuries before the crossing at Kribirsk",
      sortYear: 1,
      certainty: "RELATIVE",
      eraSlug: "before-the-fold",
      summary: "The Black Heretic creates the Shadow Fold with forbidden Grisha power, tearing Ravka in two and ending the age before it.",
      body: "Centuries before the novels open, the Grisha later known as the Black Heretic makes the Shadow Fold. The novels present it as an act of merzost, the forbidden power of creation, performed by a man who had seen what Ravka did to Grisha and decided to build a weapon that could not be taken from him. It divides the country and becomes the defining fact of its geography.\n\nThe books are slow to tell this story, and the account in Shadow and Bone arrives through Baghra, who is not a neutral witness. The creation is dated only relative to the present, so the atlas places it first in sequence and marks its certainty as relative. Its consequence is the entire geography of the novels: a tear in the land that is neither political nor natural, and a problem no treaty can settle.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "alinas-power-wakes",
      name: "Alina's Power Wakes on the Fold",
      dateLabel: "Relative 2 · the crossing from Kribirsk",
      sortYear: 2,
      certainty: "RELATIVE",
      eraSlug: "the-fold-years",
      summary: "Volcra attack a sandskiff crossing from Kribirsk and Alina Starkov's light breaks through, revealing a Sun Summoner.",
      body: "A First Army cartographer's assistant, Alina Starkov, crosses the Shadow Fold from Kribirsk on a convoy with her friend Mal Oretsev and the rest of the crew. Volcra take the skiff apart, and when Alina reaches for Mal, light pours from her hands and cuts through the dark. The novels' first great reveal is that a Sun Summoner has been living as a mapmaker's assistant in the army.\n\nThe event turns Alina from an anonymous soldier into the most watched person in Ravka. The Darkling, the court and the Apparat all have plans for a Sun Summoner, and the kingdom's church immediately begins to canonize her. The atlas places this crossing at the hinge of the Fold years: the same army, the same mountains, but a new reason for the war.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "alina-presented-at-the-little-palace",
      name: "The Winter Fete",
      dateLabel: "Relative 3 · Alina's presentation at Os Alta",
      sortYear: 3,
      certainty: "RELATIVE",
      eraSlug: "the-fold-years",
      summary: "At Os Alta's winter fete Alina is presented to the king and court as a Sun Summoner, and not long after Baghra tells her to run.",
      body: "At the Little Palace's winter fete Alina is brought before the king and court and displays her light for a room that has already decided what she means. The evening is arranged for her to be seen, and she is seen: as a saint, as a weapon, as a reason for the church to fill its coffers. The Darkling stands beside her as her commander and the man who found her.\n\nThe fete gives Alina her first public role and her first clear view of the court's appetite. Soon after, Baghra tells her to run, and the warning lands against everything the evening has built. The event is ordered here third in narrative sequence; the novels give no year for it, and the atlas treats its date as relative.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "the-civil-war-in-ravka",
      name: "The Civil War in Ravka",
      dateLabel: "Relative 4 · the war for the throne",
      sortYear: 4,
      certainty: "RELATIVE",
      eraSlug: "the-civil-war",
      summary: "The Darkling's break with the crown becomes a war inside Ravka, with Grisha regiments, loyalist units and the church all taking sides.",
      body: "The Darkling's claim to rule, and the army that backs him, split Ravka into competing powers: Grisha regiments, First Army units on both sides, the church and the Apparat with their own saint, and the loyalist nobles gathered around Nikolai Lantsov. The war is fought around Os Alta and the Fold, and neither side can win it cleanly while Fjerda and Shu Han press the borders.\n\nThe conflict is the trilogy's real subject once the Fold's mystery has been explained. It ends in Ruin and Rising when the Darkling is killed and the Fold is unmade, but the country that comes out of it is poorer, more divided and more dependent on the Grisha it mistrusted. The atlas places the war after the winter fete in narrative order, with no year attached.",
      sources: [
        {
          slug: "siege-and-storm"
        },
        {
          slug: "ruin-and-rising"
        }
      ]
    },
    {
      slug: "the-ice-court-heist",
      name: "The Ice Court Heist",
      dateLabel: "Relative 5 · the Ketterdam job",
      sortYear: 5,
      certainty: "RELATIVE",
      eraSlug: "after-the-civil-war",
      summary: "A Ketterdam crew is hired to break into Fjerda's Ice Court and retrieve the chemist behind jurda parem, a job paid for in kruge and grudges.",
      body: "A Kerch merchant, Jan Van Eck, offers Kaz Brekker thirty million kruge to break into the Ice Court and bring out the chemist who invented jurda parem, Bo Yul-Bayur. Kaz assembles a crew from the Barrel: Inej the spy, Jesper the sharpshooter, Nina the Heartrender, Matthias the former Drüskelle and Wylan the demolitions expert. The fortress is the most secure in Fjerda, and the plan depends on a route that only a Drüskelle could know.\n\nThe heist is a Ketterdam story set after Ravka's civil war, but its consequences are continental. What the crew finds inside the Ice Court is not a simple rescue, and the drug they were sent to bury becomes the central threat of the later books. For the atlas, the job marks the moment the Grishaverse widens from a Ravkan war into a struggle over what Grisha are worth to the states that own them.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ]
    },
    {
      slug: "the-ravkan-throne-restored",
      name: "The Ravkan Throne Restored",
      dateLabel: "Relative 6 · after the civil war",
      sortYear: 6,
      certainty: "RELATIVE",
      eraSlug: "after-the-civil-war",
      summary: "Nikolai Lantsov holds the Ravkan throne after the war, and King of Scars tests whether a reformist king can keep it.",
      body: "After the civil war, the throne passes to Nikolai Lantsov, a king with more experience in uniform than at court, who inherits a country with shredded finances and unfinished wars. His claim is contested in his own capital by nobles, by the church and by the Cult of the Starless Saint, which still preaches the Darkling's return. In King of Scars he rules under the weight of the monster the Darkling left in him.\n\nThe restoration is less a single coronation than a claim that has to be proven every year. Rule of Wolves tests it against Fjerda and Shu Han and against the old question of whether Ravka can be governed by consent at all. In the atlas's relative sequence this event closes the list: the crown is the last thing standing after the Fold, the heist and the war have been survived.",
      sources: [
        {
          slug: "ruin-and-rising"
        },
        {
          slug: "king-of-scars"
        }
      ]
    },
    {
      slug: "the-bonesmiths-amplifiers",
      name: "The Bonesmith makes the amplifiers",
      dateLabel: "Before the Fold · the legend of Ilya Morozova",
      sortYear: 0,
      certainty: "RELATIVE",
      eraSlug: "before-the-fold",
      summary: "In Ravkan legend Ilya Morozova, the Bonesmith, makes three legendary amplifiers: the stag, the sea whip and the firebird.",
      body: "The oldest stories of the Grishaverse name Ilya Morozova, a Fabrikator remembered as the Bonesmith, who is said to have made three amplifiers: the white stag, the sea whip and the firebird. The amplifiers multiply a Grisha's power, and the hunt for them drives the trilogy's central conflict.\n\nThe novels give the legend through Baghra and through Ravkan folklore rather than a dated chronicle. The Atlas places the story before the creation of the Shadow Fold because the legend is already old when the Fold becomes a fact. Its certainty is relative: the order of events inside this era is clearer than any absolute year.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "ruin-and-rising"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        }
      ]
    }
  ],
  artifacts: [
    {
      slug: "morozovas-stag-amplifier",
      name: "Morozova's Stag Amplifier",
      kind: "Amplifier",
      summary: "The antlers of Morozova's white stag, worked into a collar that multiplies a Grisha's power and keeps her bound to the man who controls it.",
      body: "Morozova's stag is an animal that appears in Ravkan legend and turns out to be real: a white stag in the far north whose antlers are one of Morozova's amplifiers. An amplifier multiplies the power of the Grisha who wears it, and this one is keyed to Alina Starkov. The hunt for it fills the last part of Shadow and Bone.\n\nThe stag's story is the trilogy's clearest lesson about amplifiers: they are made from living things and carry a claim on their wearer. The Darkling kills the stag when Alina refuses to, and forces the antlers on her as a collar, which gives him a leash. In Siege and Storm the collar stays with her: an amplifier she did not choose, made from an animal she refused to kill.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "siege-and-storm"
        }
      ]
    },
    {
      slug: "jurda-parem",
      name: "Jurda Parem",
      kind: "Drug",
      summary: "A drug derived from the jurda plant that multiplies Grisha abilities and leaves the user addicted, a weapon that turns people into instruments.",
      body: "Jurda parem is a drug made from jurda, a stimulant crop grown in Novyi Zem. In its refined form it enhances a Grisha's power enormously, far beyond what the wearer could do alone, and leaves them dependent on it. The discovery is attributed to the Shu chemist Bo Yul-Bayur, and the Kerch merchant Jan Van Eck hires the Dregs to pull him out of the Ice Court before the drug escapes into the market.\n\nThe duology is built around the consequences of parem. A Grisha on it can do things no Fabrikator or Corporalki should be able to do, at the price of being unable to stop; the books show users ruined and handlers eager to profit. For Ravka, Shu Han and Fjerda alike, parem changes the strategic value of Grisha from people to armaments, and the sequels carry that threat forward.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ]
    },
    {
      slug: "morozovas-sea-whip",
      name: "Morozova's Sea Whip",
      kind: "Amplifier",
      summary: "The second of Morozova's amplifiers, a sea whip whose scales multiply a Grisha's power, hunted by Alina and the Darkling.",
      body: "The sea whip is one of the three legendary amplifiers made by Ilya Morozova. It is a sea creature of immense size, and its scales are said to carry the same multiplying power as the white stag's antlers. Alina and Mal hunt it across the True Sea with Sturmhond's crew and the Darkling's forces close behind.\n\nIn Siege and Storm Alina claims the sea whip's power for herself and her allies, accepting the cost of wearing an amplifier. The second amplifier makes her stronger and deepens her bond to the Darkling's ambition, since every amplifier brings its bearer closer to the power that created them. The Atlas records the place the sea whip occupies in the sequence of Morozova's three creatures.",
      sources: [
        {
          slug: "siege-and-storm"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        },
        {
          slug: "leigh-bardugo-wikipedia"
        }
      ]
    },
    {
      slug: "morozovas-firebird",
      name: "Morozova's Firebird",
      kind: "Amplifier",
      summary: "The third and last of Morozova's amplifiers, the firebird, whose true nature is the final secret of the trilogy.",
      body: "The firebird is the last of Morozova's three amplifiers and the one whose whereabouts are least certain. Legend calls it a bird of flame; the search for it drives Alina and Mal north in Ruin and Rising and forces Alina to choose how much power she is willing to take.\n\nThe truth of the firebird is tied to Mal Oretsev's tracking gift and to Baghra's family history; the novels use it to test the difference between an amplifier and a companion. In the final book its power is both the weapon that defeats the Darkling and the thing that nearly destroys the person who claims it. The Atlas leaves the outcome where the novel places it, in the reader's hands.",
      sources: [
        {
          slug: "ruin-and-rising"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        },
        {
          slug: "leigh-bardugo-wikipedia"
        }
      ]
    }
  ],
  species: [
    {
      slug: "grisha",
      name: "Grisha",
      kind: "People",
      summary: "People who can manipulate matter, bodies and elements, divided into three orders and conscripted by Ravka as its Second Army and hated elsewhere.",
      body: "Grisha are people born with the ability to turn the world with their hands: to call flame or wind, to pull water from the air, to heal wounds or still a heart, to shape metal and mix chemicals. Three orders divide the talent: Corporalki (Healers, Heartrenders and Tailors), Etherealki (Squallers, Inferni, Tidemakers, Sun Summoners and the Darkling's Shadow Summoning) and Materialki (Alkemi and Fabrikators).\n\nIn Ravka, Grisha are tested as children, taken to the Little Palace and enrolled in the Second Army; in Fjerda they are hunted by the Drüskelle; in Kerch many end up on indenture contracts. Their bodies are both a resource and a threat to the states they live in, and the novels use the word Grisha to ask who gets to own a person's power. The three orders carry their own status and snobbery; Grisha society is not egalitarian.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "king-of-scars"
        }
      ]
    },
    {
      slug: "volcra",
      name: "Volcra",
      kind: "Creature",
      summary: "The winged, blind predators of the Shadow Fold, which hunt by sound and reduce a crossing to a matter of silence and luck.",
      body: "Volcra are the creatures that live inside the Shadow Fold: winged, blind and fast, with a mouth full of teeth and no eyes worth the name. They hunt by sound, which is why a crossing is made in silence and why a wounded soldier is as good as dead. They are the reason ordinary road traffic cannot pass the Fold and the reason the sandskiff convoys are armed.\n\nThe novels use volcra as more than monsters. They are the Fold's immune system, and whatever they were before the Fold, they are its creatures now. Their behaviour is established in the books, their origin is left in the background, and they vanish when the Fold is unmade.",
      sources: [
        {
          slug: "shadow-and-bone"
        }
      ]
    },
    {
      slug: "nichevo-ya",
      name: "Nichevo'ya",
      kind: "Shadow creature",
      summary: "The Darkling's shadow soldiers, creatures made from his own power that grow stronger in darkness and strike where light cannot reach.",
      body: "The nichevo'ya are shadow creatures raised by the Darkling after his powers are changed in Siege and Storm. They are made of living darkness, legless and shifting, and they move through shadow to strike with claws of shadow. They drink light and warmth from the air around them and are difficult to damage with ordinary weapons.\n\nThey serve as the Darkling's army and bodyguard at Os Alta and on the final march, and they make the civil war a conflict that ordinary soldiers cannot fight. Their existence also marks how far their maker has gone from the Grisha who once wanted only a country of his own. The name is Ravkan, and the Atlas records the creatures as the survivors describe them.",
      sources: [
        {
          slug: "siege-and-storm"
        },
        {
          slug: "ruin-and-rising"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        }
      ]
    }
  ],
  stories: [
    {
      slug: "shadow-and-bone",
      name: "Shadow and Bone",
      year: "2012",
      medium: "Novel",
      order: 1,
      summary: "The first Grishaverse novel: Alina Starkov's power wakes on the Fold and takes her to the Little Palace and a war over who owns her.",
      body: "Shadow and Bone opens the Grishaverse in 2012 with a first-person narrator, Alina Starkov, and a war orphan's view of a country organized around a catastrophe. Its territory is the Ravkan east and a crossing of the Fold; its cast is the Little Palace, the court and the two armies. The novel moves quickly from a soldier's routine to a court's appetite for miracles.\n\nIt is a debut with the shape of a chosen-one story, and it spends much of its energy questioning that shape: Alina is not eager to be a saint, her power does not solve the Fold, and the man who teaches her is not on her side. The Darkling's identity as the Black Heretic and Baghra's part in revealing it set the terms of the trilogy. The book assumes no prior knowledge and ends with Alina and Mal escaping across the True Sea.",
      sources: [
        {
          slug: "shadow-and-bone"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        }
      ]
    },
    {
      slug: "six-of-crows",
      name: "Six of Crows",
      year: "2015",
      medium: "Novel",
      order: 4,
      summary: "The Ketterdam heist novel that turns the Grishaverse from a war epic into a crew story about debt, loyalty and jurda parem.",
      body: "Six of Crows is the first book of the Ketterdam duology, published in 2015 and set after Ravka's civil war. A Kerch merchant offers a crew of thieves thirty million kruge to break into the Ice Court, Fjerda's most secure fortress, and retrieve the chemist behind jurda parem. The crew is assembled out of the Barrel: a planner, a spy, a sharpshooter, a Heartrender, a former Drüskelle and a demolitions expert.\n\nThe novel's pleasures are mechanical and moral at once: the job has a timetable, the timetable has a flaw, and the flaw is each character's history. It introduces Nina Zenik, Matthias Helvar and Wylan Van Eck alongside Kaz, Inej and Jesper, and it makes Ketterdam a character in its own right. The book can be read first in the duology or after the trilogy; its chronology is later than Ruin and Rising.",
      sources: [
        {
          slug: "six-of-crows"
        }
      ]
    },
    {
      slug: "king-of-scars",
      name: "King of Scars",
      year: "2019",
      medium: "Novel",
      order: 6,
      summary: "The first book of the second Grishaverse duology, in which King Nikolai and General Zoya try to hold a damaged Ravka together.",
      body: "King of Scars, published in 2019, starts a duology that gathers the survivors of both earlier series. Nikolai Lantsov rules a Ravka still recovering from the civil war, Zoya Nazyalensky commands the Second Army, and Nina Zenik works in Ketterdam. The plot runs on a threat inside the king, a cult that wants the Darkling back and the pressure of Fjerda and Shu Han on the borders.\n\nIts voice is third person and more political than the first trilogy; the earlier first-person intimacy is replaced by a rotating view of rulers, soldiers and spies. It continues the Grishaverse rather than closing it, with Rule of Wolves published in 2021. Read after the Six of Crows duology, though the main storyline stands apart from Ketterdam's crew.",
      sources: [
        {
          slug: "king-of-scars"
        }
      ]
    },
    {
      slug: "siege-and-storm",
      name: "Siege and Storm",
      year: "2013",
      medium: "Novel",
      order: 2,
      summary: "The second novel: Alina and Mal flee to the True Sea, the Darkling pursues the amplifiers and Nikolai Sturmhond offers a dangerous alliance.",
      body: "Siege and Storm was published in 2013 and picks up Alina and Mal in hiding across the True Sea. They are hunted by the Darkling, who now commands the shadow creatures called nichevo'ya, and by Ravkan recruiters. A privateer named Sturmhond takes them in and proves to be Nikolai Lantsov, the younger prince of Ravka.\n\nAlina returns to a capital split between the crown and the Darkling and takes command of the Second Army. The search for Morozova's amplifiers becomes a race between her and her enemy, while Mal learns that his tracking gift is tied to the search. The novel broadens the conflict from the Fold to the war for Ravka.",
      sources: [
        {
          slug: "siege-and-storm"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        },
        {
          slug: "leigh-bardugo-wikipedia"
        }
      ]
    },
    {
      slug: "ruin-and-rising",
      name: "Ruin and Rising",
      year: "2014",
      medium: "Novel",
      order: 3,
      summary: "The third novel: Alina searches for the last amplifier, the Darkling's siege of Os Alta forces a bargain and the Fold is unmade.",
      body: "Ruin and Rising was published in 2014 and opens with Alina and her remaining followers hidden in tunnels beneath Os Alta. Her powers have sunk after the confrontation with the Darkling, and the search for the firebird amplifier takes her north again. The Apparat and the Soldat Sol turn her sainthood into a force of its own.\n\nThe final confrontation unfolds at the Fold, where Alina must choose between the amplifier's power and the life she wants for Mal. The Darkling's defeat destroys the Fold, but the victory costs Alina her power. The epilogue shows her in hiding under a new name while the world's stories are already reshaping her memory.",
      sources: [
        {
          slug: "ruin-and-rising"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        },
        {
          slug: "leigh-bardugo-wikipedia"
        }
      ]
    },
    {
      slug: "crooked-kingdom",
      name: "Crooked Kingdom",
      year: "2016",
      medium: "Novel",
      order: 5,
      summary: "The second Ketterdam novel: Kaz Brekker's crew fights to recover Inej and the money owed them, while the city turns every debt into a weapon.",
      body: "Crooked Kingdom was published in 2016 and begins days after the Ice Court job. The crew has been betrayed by the merchant Van Eck, Inej is in the hands of a rival, and the promised payment has been turned into a bounty on their heads. The book unfolds across Ketterdam's gangs and the crooked arrangements that run it.\n\nKaz plans several revenge operations at once, each designed around a weakness in the people who have hurt him and his friends. Wylan reclaims his father's name, Nina carries the effects of parem, Inej finds a way back to her family's faith and the crew breaks apart the market for the drug. The duology ends with the crew's debts settled and no simple return to what they were.",
      sources: [
        {
          slug: "crooked-kingdom"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        },
        {
          slug: "leigh-bardugo-wikipedia"
        }
      ]
    },
    {
      slug: "rule-of-wolves",
      name: "Rule of Wolves",
      year: "2021",
      medium: "Novel",
      order: 7,
      summary: "The second King of Scars novel: Nikolai and Zoya fight for Ravka's survival while the Darkling's resurgence threatens the Grishaverse.",
      body: "Rule of Wolves was published in 2021 and continues the war between Ravka, Fjerda and Shu Han. Nikolai Lantsov is fighting the demon that lives inside him, Zoya Nazyalensky is learning to command greater power than any Grisha should hold, and Nina Zenik works in Fjerda to sabotage the plans of the Drüskelle.\n\nThe novel brings the Darkling's shadow magic and the cult around him to the centre of the plot, and pushes Nikolai and Zoya into a new arrangement at the end of the war. It closes the second duology and the cycle that began with Shadow and Bone. Its ending leaves the Grishaverse open to further books, but the story of the Fold's heirs reaches a point of rest.",
      sources: [
        {
          slug: "rule-of-wolves"
        },
        {
          slug: "shadow-and-bone-wikipedia"
        },
        {
          slug: "leigh-bardugo-wikipedia"
        }
      ]
    }
  ],
  sources: [
    {
      slug: "shadow-and-bone",
      title: "Shadow and Bone",
      author: "Leigh Bardugo",
      kind: "PRIMARY",
      year: "2012",
      publisher: "Macmillan",
      note: "First novel of the trilogy; the Fold crossing, the Little Palace and the winter fete."
    },
    {
      slug: "siege-and-storm",
      title: "Siege and Storm",
      author: "Leigh Bardugo",
      kind: "PRIMARY",
      year: "2013",
      publisher: "Macmillan",
      note: "Second novel; Sturmhond, the hunt for another of Morozova's amplifiers and the widening civil war."
    },
    {
      slug: "ruin-and-rising",
      title: "Ruin and Rising",
      author: "Leigh Bardugo",
      kind: "PRIMARY",
      year: "2014",
      publisher: "Macmillan",
      note: "Third novel; the civil war's end, the Darkling's defeat and the unmaking of the Fold."
    },
    {
      slug: "six-of-crows",
      title: "Six of Crows",
      author: "Leigh Bardugo",
      kind: "PRIMARY",
      year: "2015",
      publisher: "Henry Holt and Co.",
      note: "First Ketterdam novel; the Ice Court job and the introduction of jurda parem."
    },
    {
      slug: "king-of-scars",
      title: "King of Scars",
      author: "Leigh Bardugo",
      kind: "PRIMARY",
      year: "2019",
      publisher: "Imprint",
      note: "First novel of the second duology; Nikolai's reign, Zoya's command and Nina's Ketterdam work."
    },
    {
      slug: "shadow-and-bone-wikipedia",
      title: "Shadow and Bone",
      author: "Wikipedia contributors",
      kind: "SECONDARY",
      url: "https://en.wikipedia.org/wiki/Shadow_and_Bone",
      note: "Plot summary, publication data and series overview; used for dates and broad facts.",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "leigh-bardugo-wikipedia",
      title: "Leigh Bardugo",
      author: "Wikipedia contributors",
      kind: "SECONDARY",
      url: "https://en.wikipedia.org/wiki/Leigh_Bardugo",
      note: "Author biography and bibliography; used to confirm the publication years of the seven primary works.",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "bardugo-official",
      title: "Leigh Bardugo, Official Site",
      author: "Leigh Bardugo",
      kind: "SECONDARY",
      url: "https://www.leighbardugo.com/",
      note: "Author's official site with the Grishaverse book list; used to confirm the seven titles and their order.",
      year: "2026",
      publisher: "leighbardugo.com"
    },
    {
      slug: "crooked-kingdom",
      title: "Crooked Kingdom",
      author: "Leigh Bardugo",
      kind: "PRIMARY",
      year: "2016",
      publisher: "Henry Holt and Co.",
      note: "Second Ketterdam novel; the aftermath of the Ice Court job and the fight for Jurda Parem."
    },
    {
      slug: "rule-of-wolves",
      title: "Rule of Wolves",
      author: "Leigh Bardugo",
      kind: "PRIMARY",
      year: "2021",
      publisher: "Imprint",
      note: "Second novel of the King of Scars duology; the war for Ravka and the end of the Grishaverse cycle."
    }
  ],
  relationships: [
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "CHARACTER",
      toSlug: "malyen-oretsev",
      kind: "ROMANCE",
      label: "Childhood friend",
      description: "Raised together at the Keramzin orphanage; their friendship becomes the one relationship neither the court nor the Darkling can fully manage.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "malyen-oretsev",
      toType: "CHARACTER",
      toSlug: "alina-starkov",
      kind: "ALLEGIANCE",
      label: "Sworn tracker",
      description: "Follows Alina from the First Army into the Grisha war; his tracking is what finds her after she flees the Little Palace.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "the-darkling",
      toType: "CHARACTER",
      toSlug: "alina-starkov",
      kind: "ALLEGIANCE",
      label: "Commander",
      description: "Commander of the Second Army; recognizes Alina's light as the weapon he has waited centuries for.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "CHARACTER",
      toSlug: "the-darkling",
      kind: "CONFLICT",
      label: "Adversary",
      description: "Breaks with him once Baghra reveals what he intends for her, and spends the rest of the trilogy opposing his claim.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "baghra",
      toType: "CHARACTER",
      toSlug: "alina-starkov",
      kind: "GUIDANCE",
      label: "Teacher",
      description: "Trains Alina at the Little Palace and is the one who tells her what the Darkling is.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "baghra",
      toType: "CHARACTER",
      toSlug: "the-darkling",
      kind: "KINSHIP",
      label: "Mother",
      description: "The Darkling's mother; she has known him longer than anyone at court and fears what he has become.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "CHARACTER",
      toSlug: "genya-safin",
      kind: "ALLIANCE",
      label: "Friend at court",
      description: "Genya helps Alina navigate the Little Palace and the court's expectations.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "CHARACTER",
      toSlug: "nikolai-lantsov",
      kind: "ALLIANCE",
      label: "Ally",
      description: "Bound by the war against the Darkling and by Nikolai's political need for a Sun Summoner.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "nikolai-lantsov",
      toType: "CHARACTER",
      toSlug: "zoya-nazyalensky",
      kind: "ALLEGIANCE",
      label: "General",
      description: "Zoya commands the Second Army under King Nikolai in King of Scars.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "zoya-nazyalensky",
      toType: "CHARACTER",
      toSlug: "the-darkling",
      kind: "ALLEGIANCE",
      label: "Former commander",
      description: "Trained by the Darkling and later favoured by him; breaks with him during the civil war.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "zoya-nazyalensky",
      toType: "CHARACTER",
      toSlug: "alina-starkov",
      kind: "CONFLICT",
      label: "Rival",
      description: "Competes with Alina at the Little Palace before the war makes them colleagues.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "LOCATION",
      toSlug: "the-shadow-fold",
      kind: "OTHER",
      label: "Crossing",
      description: "Her power wakes on a sandskiff crossing the Fold.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "the-darkling",
      toType: "LOCATION",
      toSlug: "the-shadow-fold",
      kind: "OTHER",
      label: "Maker",
      description: "Created the Fold centuries earlier and keeps it as a weapon.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "LOCATION",
      toSlug: "little-palace",
      kind: "RESIDENCE",
      label: "Residence",
      description: "Lives and trains at the Little Palace after her presentation.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "FACTION",
      toSlug: "second-army",
      kind: "ALLEGIANCE",
      label: "Sun Summoner",
      description: "Enrolled in the Second Army as the first Sun Summoner in living memory.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "malyen-oretsev",
      toType: "FACTION",
      toSlug: "first-army",
      kind: "ALLEGIANCE",
      label: "Tracker",
      description: "Serves in the First Army as a tracker before entering the Grisha war.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "genya-safin",
      toType: "FACTION",
      toSlug: "the-ravkan-crown",
      kind: "ALLEGIANCE",
      label: "Court Tailor",
      description: "A Corporalki Tailor assigned to the Grand Palace and the queen.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "the-darkling",
      toType: "FACTION",
      toSlug: "second-army",
      kind: "ALLEGIANCE",
      label: "Commander",
      description: "Commands the Second Army from the Little Palace.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "zoya-nazyalensky",
      toType: "FACTION",
      toSlug: "second-army",
      kind: "ALLEGIANCE",
      label: "General",
      description: "Serves the Second Army at the Little Palace and becomes its general after the civil war.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "nikolai-lantsov",
      toType: "FACTION",
      toSlug: "the-ravkan-crown",
      kind: "SUCCESSION",
      label: "King",
      description: "Takes the Ravkan throne after the civil war.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "baghra",
      toType: "LOCATION",
      toSlug: "little-palace",
      kind: "RESIDENCE",
      label: "Teacher",
      description: "Keeps a hut on the palace grounds where she teaches Etherealki.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "kaz-brekker",
      toType: "CHARACTER",
      toSlug: "inej-ghafa",
      kind: "ALLIANCE",
      label: "Right hand",
      description: "Kaz trusts Inej with work he gives no one else, and the two argue about what that trust costs.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "inej-ghafa",
      toType: "CHARACTER",
      toSlug: "kaz-brekker",
      kind: "ALLEGIANCE",
      label: "Crew leader",
      description: "Works directly under Kaz as the Dregs' spy and the crew's scout.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "kaz-brekker",
      toType: "CHARACTER",
      toSlug: "jesper-fahey",
      kind: "ALLEGIANCE",
      label: "Crew",
      description: "Recruits Jesper for the Ice Court job and keeps him for his aim and his nerve.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "inej-ghafa",
      toType: "CHARACTER",
      toSlug: "jesper-fahey",
      kind: "ALLIANCE",
      label: "Crew",
      description: "Fellow crew member on the Ice Court job; the two share watches and jokes.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "kaz-brekker",
      toType: "FACTION",
      toSlug: "the-dregs",
      kind: "ALLEGIANCE",
      label: "Lieutenant",
      description: "Second-in-command of the Dregs and the de facto leader of the crew he assembles.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "inej-ghafa",
      toType: "FACTION",
      toSlug: "the-dregs",
      kind: "ALLEGIANCE",
      label: "Spy",
      description: "Works for the Dregs as a spy and climber under Kaz.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jesper-fahey",
      toType: "FACTION",
      toSlug: "the-dregs",
      kind: "ALLEGIANCE",
      label: "Marksman",
      description: "A Dregs member recruited for his shooting and his nerve.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "FACTION",
      fromSlug: "the-dregs",
      toType: "LOCATION",
      toSlug: "ketterdam",
      kind: "RESIDENCE",
      label: "Territory",
      description: "A Ketterdam gang working the Barrel and the harbour.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "inej-ghafa",
      toType: "LOCATION",
      toSlug: "ketterdam",
      kind: "RESIDENCE",
      label: "Indenture",
      description: "Brought to Ketterdam as an indentured performer and held at a pleasure house before the Dregs.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "kaz-brekker",
      toType: "EVENT",
      toSlug: "the-ice-court-heist",
      kind: "EVENT_PARTICIPATION",
      label: "Planner",
      description: "Recruited by Jan Van Eck to break into the Ice Court.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "inej-ghafa",
      toType: "EVENT",
      toSlug: "the-ice-court-heist",
      kind: "EVENT_PARTICIPATION",
      label: "Spy",
      description: "Joins the Ice Court job as the crew's spy and climber.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jesper-fahey",
      toType: "EVENT",
      toSlug: "the-ice-court-heist",
      kind: "EVENT_PARTICIPATION",
      label: "Marksman",
      description: "Joins the Ice Court job as the crew's sharpshooter.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "EVENT",
      fromSlug: "the-ice-court-heist",
      toType: "ARTIFACT",
      toSlug: "jurda-parem",
      kind: "OTHER",
      label: "Target",
      description: "The crew is sent to retrieve the chemist behind the drug.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "jurda-parem",
      toType: "SPECIES",
      toSlug: "grisha",
      kind: "OTHER",
      label: "Amplifies and addicts",
      description: "Multiplies Grisha power and leaves its users dependent.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "FACTION",
      fromSlug: "the-druskelle",
      toType: "SPECIES",
      toSlug: "grisha",
      kind: "CONFLICT",
      label: "Hunters",
      description: "Fjerdan order dedicated to finding and killing Grisha.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "FACTION",
      fromSlug: "the-druskelle",
      toType: "LOCATION",
      toSlug: "fjerda",
      kind: "ALLEGIANCE",
      label: "Fjerdan order",
      description: "An order of Fjerdan warriors sworn to Djel and to the hunt.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "FACTION",
      fromSlug: "second-army",
      toType: "SPECIES",
      toSlug: "grisha",
      kind: "ALLEGIANCE",
      label: "Conscripts",
      description: "The Ravkan army that trains, fields and owns the country's Grisha.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "FACTION",
      fromSlug: "second-army",
      toType: "LOCATION",
      toSlug: "little-palace",
      kind: "RESIDENCE",
      label: "Headquarters",
      description: "The Little Palace is the Second Army's school, barracks and headquarters.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "FACTION",
      fromSlug: "the-ravkan-crown",
      toType: "LOCATION",
      toSlug: "os-alta",
      kind: "RESIDENCE",
      label: "Court",
      description: "The crown's court sits in Os Alta.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "LOCATION",
      fromSlug: "ketterdam",
      toType: "LOCATION",
      toSlug: "kerch",
      kind: "OTHER",
      label: "Capital",
      description: "Ketterdam is the capital and chief port of Kerch.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "LOCATION",
      fromSlug: "little-palace",
      toType: "LOCATION",
      toSlug: "os-alta",
      kind: "OTHER",
      label: "Palace grounds",
      description: "The Little Palace lies in the grounds of Os Alta.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "LOCATION",
      fromSlug: "kribirsk",
      toType: "LOCATION",
      toSlug: "the-shadow-fold",
      kind: "OTHER",
      label: "Crossing point",
      description: "The town on the western edge of the Fold where sandskiffs embark.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-shadow-fold",
      toType: "SPECIES",
      toSlug: "volcra",
      kind: "OTHER",
      label: "Habitat",
      description: "Volcra live in the Fold and hunt by sound.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "the-darkling",
      toType: "ARTIFACT",
      toSlug: "morozovas-stag-amplifier",
      kind: "OTHER",
      label: "Hunter",
      description: "Hunts Morozova's stag to make an amplifier for Alina.",
      certainty: "ESTABLISHED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "ARTIFACT",
      toSlug: "morozovas-stag-amplifier",
      kind: "OTHER",
      label: "Amplifier",
      description: "The stag's antlers become her amplifier.",
      certainty: "ESTABLISHED"
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "LOCATION",
      toSlug: "ravka",
      kind: "ORIGIN",
      label: "Born in Ravka",
      description: "Alina grows up in the Keramzin orphanage in eastern Ravka and serves in its First Army."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "nikolai-lantsov",
      toType: "LOCATION",
      toSlug: "ravka",
      kind: "ALLEGIANCE",
      label: "King of Ravka",
      description: "Nikolai returns from the True Sea to claim the throne and rebuild the kingdom."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "LOCATION",
      fromSlug: "ravka",
      toType: "LOCATION",
      toSlug: "shu-han",
      kind: "OTHER",
      label: "Borders Shu Han along the Sikurzoi",
      description: "The southern empire lies across the Sikurzoi mountains and is a rival for the Ravkan court."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "LOCATION",
      fromSlug: "ravka",
      toType: "LOCATION",
      toSlug: "chernast",
      kind: "OTHER",
      label: "Northern frontier post",
      description: "Chernast is a Ravkan fortress guarding the approach from Fjerda."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-bonesmiths-amplifiers",
      toType: "ERA",
      toSlug: "before-the-fold",
      kind: "OTHER",
      label: "The oldest legend of the era",
      description: "The making of the amplifiers belongs to the legends that precede the Fold."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-creation-of-the-shadow-fold",
      toType: "ERA",
      toSlug: "before-the-fold",
      kind: "OTHER",
      label: "Closes the age before the Fold",
      description: "The Darkling's act of merzost ends the world that existed before the Fold."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "EVENT",
      toSlug: "alinas-power-wakes",
      kind: "EVENT_PARTICIPATION",
      label: "Power wakes on the Fold",
      description: "Alina's Sun Summoning power shows itself for the first time when the sandskiff is attacked."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "alinas-power-wakes",
      toType: "ERA",
      toSlug: "the-fold-years",
      kind: "OTHER",
      label: "Belongs to the Fold years",
      description: "Alina enters the Little Palace while Ravka lives under the shadow of the Fold."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "alina-presented-at-the-little-palace",
      toType: "LOCATION",
      toSlug: "little-palace",
      kind: "EVENT_PARTICIPATION",
      label: "Alina's presentation at the Little Palace",
      description: "The court and the Grisha see the Sun Summoner for the first time at Os Alta."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "alina-presented-at-the-little-palace",
      toType: "ERA",
      toSlug: "the-fold-years",
      kind: "OTHER",
      label: "An early triumph of the Fold years",
      description: "Alina's presentation lifts her from the First Army into the court's struggle."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-civil-war-in-ravka",
      toType: "ERA",
      toSlug: "the-civil-war",
      kind: "OTHER",
      label: "Names the civil-war era",
      description: "The Darkling's break with the crown gives the era its name."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-civil-war-in-ravka",
      toType: "LOCATION",
      toSlug: "os-alta",
      kind: "EVENT_PARTICIPATION",
      label: "The court divides at Os Alta",
      description: "The capital becomes the seat of a crown besieged by its own Grisha commander."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "kaz-brekker",
      toType: "EVENT",
      toSlug: "the-ice-court-heist",
      kind: "EVENT_PARTICIPATION",
      label: "Leads the Ice Court job",
      description: "Kaz's crew takes the commission to break into Fjerda's most secure fortress and bring out the chemist behind jurda parem."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-ice-court-heist",
      toType: "ERA",
      toSlug: "after-the-civil-war",
      kind: "OTHER",
      label: "Belongs to the post-war years",
      description: "The Ketterdam job takes place after the Ravkan civil war."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "nikolai-lantsov",
      toType: "EVENT",
      toSlug: "the-ravkan-throne-restored",
      kind: "EVENT_PARTICIPATION",
      label: "Takes back the Ravkan throne",
      description: "Nikolai's crown is the settlement that follows the civil war."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-ravkan-throne-restored",
      toType: "ERA",
      toSlug: "after-the-civil-war",
      kind: "OTHER",
      label: "Opens the post-war settlement",
      description: "The restored crown faces the problems left by the civil war."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "shadow-and-bone",
      toType: "CHARACTER",
      toSlug: "alina-starkov",
      kind: "OTHER",
      label: "Follows Alina Starkov's first war",
      description: "Alina's discovery of her power on the Fold begins the trilogy."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "six-of-crows",
      toType: "CHARACTER",
      toSlug: "kaz-brekker",
      kind: "OTHER",
      label: "Follows Kaz Brekker's crew",
      description: "The Ketterdam heist novel assembles the crew around Kaz and the Ice Court job."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "king-of-scars",
      toType: "CHARACTER",
      toSlug: "nikolai-lantsov",
      kind: "OTHER",
      label: "Follows Nikolai Lantsov's reign",
      description: "The second duology opens with Nikolai holding a damaged Ravka."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "siege-and-storm",
      toType: "CHARACTER",
      toSlug: "alina-starkov",
      kind: "OTHER",
      label: "Continues Alina Starkov's war",
      description: "The second novel follows Alina from the True Sea back to Os Alta and the hunt for the sea whip."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "ruin-and-rising",
      toType: "CHARACTER",
      toSlug: "alina-starkov",
      kind: "OTHER",
      label: "Closes Alina Starkov's first war",
      description: "The third novel follows the search for the firebird and the unmasking of the Fold."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "crooked-kingdom",
      toType: "CHARACTER",
      toSlug: "kaz-brekker",
      kind: "OTHER",
      label: "Continues Kaz Brekker's crew",
      description: "The second Ketterdam novel follows the crew's fight to recover Inej and settle Van Eck's debt."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "rule-of-wolves",
      toType: "CHARACTER",
      toSlug: "nikolai-lantsov",
      kind: "OTHER",
      label: "Closes Nikolai Lantsov's reign",
      description: "The final novel of the second duology follows the war for Ravka and the restoration of its crown."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "ARTIFACT",
      toSlug: "morozovas-sea-whip",
      kind: "ALLEGIANCE",
      label: "Claims the sea whip's scales",
      description: "Alina takes the second amplifier for herself and her cause."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "alina-starkov",
      toType: "ARTIFACT",
      toSlug: "morozovas-firebird",
      kind: "OTHER",
      label: "Hunts the firebird",
      description: "The search for the third amplifier carries Alina north in Ruin and Rising."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "the-darkling",
      toType: "SPECIES",
      toSlug: "nichevo-ya",
      kind: "ALLEGIANCE",
      label: "Commands the nichevo'ya",
      description: "The Darkling's shadow creatures form his army and bodyguard after his transformation."
    }
  ]
};
