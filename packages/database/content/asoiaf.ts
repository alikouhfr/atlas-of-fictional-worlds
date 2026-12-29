import type { SeedUniverse } from "./types";

export const asoiaf: SeedUniverse = {
  slug: "asoiaf",
  title: "A Song of Ice and Fire",
  author: "George R. R. Martin",
  tagline: "A realm stitched from oaths, ledgers and marriages of convenience: the North, the Riverlands, the Vale and Dorne in one chronicle, where every claim to the throne comes with a rival account.",
  editionLabel: "VOL. II",
  ordinal: 2,
  themeKey: "asoiaf",
  overviewTitle: "A realm held together by oaths and ledgers",
  overview: "A Song of Ice and Fire is a history that refuses to finish cleanly. Its events are reported as later hands would report them: a maester's chronicle, a witness at court, a rumour carried along a road. The kingdom is not founded on a single story. It is argued about.\n\nWesteros is one continent and many countries. The North is larger than the rest combined and looks to its own lords. The Riverlands are rich ground between rivals and get ridden over for it. The Vale is held by mountain passes, the Iron Islands by salt and old custom, and Dorne by a history of resistance that the dragon kings learned to respect. Across the Narrow Sea lies Essos, where Braavos and the other Free Cities keep their own scales for weighing debt and honour.\n\nPower here is feudal, dynastic and personal. The Iron Throne is the object that makes a claim visible, but it has no power of its own; houses, sworn swords, the Faith, the Citadel and the Night's Watch supply the machinery. The great families marry for seats, inherit for names, and remember injuries for generations. Every alliance is a calculation, and every honour has a price, which is why betrayal is seldom a surprise to the person betrayed.\n\nThe recorded past is larger than the present conflict. Fire & Blood sets out the Targaryen century in the voices of the chroniclers who disagreed about it; The World of Ice & Fire assembles the maesters' geography and legends. Robert's Rebellion and the War of the Five Kings are the more recent breaks in that long line, and they have not been resolved in the books published so far.\n\nThis volume stops where A Dance with Dragons leaves the story. The unpublished volumes are not treated as settled canon, adaptations are not used as evidence, and dates are given as AC or BC with the ambiguity the chronicles leave. Readers who know the later seasons of a television adaptation should expect a different, more open text here.",
  timelineNote: "Dates are given as AC (after Aegon's Conquest) and BC (before it). Ranges mark years the chronicles report differently; entries drawn from Fire & Blood are the accounts of maesters, not impartial records. Events after A Dance with Dragons are outside this edition.",
  primaryWorks: [
    "A Song of Ice and Fire (1996– )",
    "A Knight of the Seven Kingdoms (2015)",
    "Fire & Blood (2018)",
    "The World of Ice & Fire (2014)"
  ],
  map: {
    slug: "westeros-and-the-narrow-sea",
    name: "Westeros and the lands across the Narrow Sea",
    caption: "A schematic survey of the Seven Kingdoms and the western coast of Essos, drawn for this atlas.",
    summary: "The plate runs from the Wall to the Dornish coast and east to Braavos. It marks the major regions, the rivers and roads that carry armies, and the ten places described in this edition; distances are indicative only.",
    centerLon: 0,
    centerLat: 0,
    zoom: 2,
    features: [
      {
        name: "Westeros",
        kind: "LAND",
        sortOrder: 0,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -34,
                -32
              ],
              [
                -24,
                -32
              ],
              [
                -20,
                -29
              ],
              [
                -10,
                -31
              ],
              [
                -4,
                -26
              ],
              [
                -6,
                -18
              ],
              [
                -2,
                -12
              ],
              [
                -4,
                -6
              ],
              [
                -2,
                2
              ],
              [
                -6,
                10
              ],
              [
                -12,
                18
              ],
              [
                -10,
                26
              ],
              [
                -16,
                32
              ],
              [
                -24,
                31
              ],
              [
                -30,
                26
              ],
              [
                -34,
                16
              ],
              [
                -32,
                6
              ],
              [
                -36,
                -4
              ],
              [
                -33,
                -14
              ],
              [
                -36,
                -22
              ],
              [
                -34,
                -32
              ]
            ]
          ]
        }
      },
      {
        name: "Essos",
        kind: "LAND",
        sortOrder: 1,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                8,
                -26
              ],
              [
                14,
                -28
              ],
              [
                30,
                -27
              ],
              [
                48,
                -28
              ],
              [
                56,
                -22
              ],
              [
                56,
                -8
              ],
              [
                52,
                6
              ],
              [
                50,
                18
              ],
              [
                44,
                28
              ],
              [
                32,
                30
              ],
              [
                22,
                30
              ],
              [
                12,
                27
              ],
              [
                8,
                22
              ],
              [
                11,
                16
              ],
              [
                8,
                10
              ],
              [
                7,
                0
              ],
              [
                9,
                -10
              ],
              [
                8,
                -26
              ]
            ]
          ]
        }
      },
      {
        name: "The North",
        kind: "REGION",
        sortOrder: 2,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -34,
                12
              ],
              [
                -28,
                10
              ],
              [
                -20,
                8
              ],
              [
                -10,
                8
              ],
              [
                -4,
                10
              ],
              [
                -4,
                24
              ],
              [
                -8,
                30
              ],
              [
                -18,
                32
              ],
              [
                -28,
                31
              ],
              [
                -34,
                22
              ],
              [
                -34,
                12
              ]
            ]
          ]
        },
        properties: {
          label: "THE NORTH",
          labelLon: -24,
          labelLat: 24
        }
      },
      {
        name: "The Riverlands",
        kind: "REGION",
        sortOrder: 3,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -22,
                2
              ],
              [
                -10,
                3
              ],
              [
                -4,
                0
              ],
              [
                -4,
                -10
              ],
              [
                -12,
                -11
              ],
              [
                -20,
                -8
              ],
              [
                -23,
                -3
              ],
              [
                -22,
                2
              ]
            ]
          ]
        },
        properties: {
          label: "THE RIVERLANDS",
          labelLon: -14,
          labelLat: -4
        }
      },
      {
        name: "The Vale",
        kind: "REGION",
        sortOrder: 4,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -8,
                -2
              ],
              [
                -2,
                -1
              ],
              [
                -1,
                -10
              ],
              [
                -6,
                -15
              ],
              [
                -11,
                -12
              ],
              [
                -10,
                -5
              ],
              [
                -8,
                -2
              ]
            ]
          ]
        },
        properties: {
          label: "THE VALE",
          labelLon: -6.5,
          labelLat: -8
        }
      },
      {
        name: "The Iron Islands",
        kind: "REGION",
        sortOrder: 5,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -37,
                -2
              ],
              [
                -33,
                -2
              ],
              [
                -33,
                1
              ],
              [
                -37,
                1
              ],
              [
                -37,
                -2
              ]
            ]
          ]
        },
        properties: {
          label: "IRON ISLANDS",
          labelLon: -35,
          labelLat: 2
        }
      },
      {
        name: "Dorne",
        kind: "REGION",
        sortOrder: 6,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -26,
                -34
              ],
              [
                -8,
                -34
              ],
              [
                -4,
                -27
              ],
              [
                -8,
                -22
              ],
              [
                -18,
                -22
              ],
              [
                -26,
                -27
              ],
              [
                -26,
                -34
              ]
            ]
          ]
        },
        properties: {
          label: "DORNE",
          labelLon: -16,
          labelLat: -28.5
        }
      },
      {
        name: "The Wolfswood",
        kind: "FOREST",
        sortOrder: 7,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -24,
                14
              ],
              [
                -18,
                14
              ],
              [
                -17,
                20
              ],
              [
                -23,
                21
              ],
              [
                -24,
                14
              ]
            ]
          ]
        },
        properties: {
          label: "THE WOLFSWOOD",
          labelLon: -20.5,
          labelLat: 17.3
        }
      },
      {
        name: "The Kingswood",
        kind: "FOREST",
        sortOrder: 8,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -12,
                -15
              ],
              [
                -6,
                -15
              ],
              [
                -5,
                -20
              ],
              [
                -11,
                -21
              ],
              [
                -12,
                -15
              ]
            ]
          ]
        },
        properties: {
          label: "THE KINGSWOOD",
          labelLon: -8.6,
          labelLat: -17.8
        }
      },
      {
        name: "Mountains of the Moon",
        kind: "MOUNTAIN_RANGE",
        sortOrder: 9,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -12,
              -3
            ],
            [
              -11,
              -7
            ],
            [
              -8,
              -9
            ],
            [
              -5,
              -8
            ],
            [
              -3,
              -11
            ]
          ]
        },
        properties: {
          label: "MOUNTAINS OF THE MOON",
          labelLon: -9,
          labelLat: -5.6
        }
      },
      {
        name: "The Wall",
        kind: "BORDER",
        sortOrder: 10,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -25,
              31
            ],
            [
              -18,
              31
            ],
            [
              -12,
              31
            ]
          ]
        },
        properties: {
          label: "THE WALL",
          labelLon: -18,
          labelLat: 32.1
        }
      },
      {
        name: "The Trident",
        kind: "RIVER",
        sortOrder: 11,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -20,
              3
            ],
            [
              -16,
              0
            ],
            [
              -13,
              -3
            ],
            [
              -10,
              -1
            ],
            [
              -5,
              -2
            ]
          ]
        },
        properties: {
          label: "THE TRIDENT",
          labelLon: -15.4,
          labelLat: -0.3
        }
      },
      {
        name: "The Blackwater Rush",
        kind: "RIVER",
        sortOrder: 12,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -13,
              -14
            ],
            [
              -10,
              -17
            ],
            [
              -8,
              -21
            ],
            [
              -6,
              -20
            ]
          ]
        },
        properties: {
          label: "BLACKWATER RUSH",
          labelLon: -11,
          labelLat: -16.6
        }
      },
      {
        name: "The White Knife",
        kind: "RIVER",
        sortOrder: 13,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -20,
              18
            ],
            [
              -16,
              14
            ],
            [
              -14,
              10
            ],
            [
              -18,
              8
            ]
          ]
        },
        properties: {
          label: "The White Knife",
          labelLon: -12.5,
          labelLat: 24.4
        }
      },
      {
        name: "The Kingsroad",
        kind: "ROAD",
        sortOrder: 14,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -18,
              30
            ],
            [
              -19,
              22
            ],
            [
              -20,
              14
            ],
            [
              -20,
              6
            ],
            [
              -18,
              -2
            ],
            [
              -14,
              -8
            ],
            [
              -10,
              -14
            ],
            [
              -8,
              -20
            ]
          ]
        },
        properties: {
          label: "THE KINGSROAD",
          labelLon: -16.4,
          labelLat: -4.6
        }
      },
      {
        name: "Braavosi trade route",
        kind: "ROUTE",
        sortOrder: 15,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -6,
              18
            ],
            [
              2,
              20
            ],
            [
              8,
              22
            ],
            [
              12,
              23
            ]
          ]
        },
        properties: {
          label: "Braavosi trade route",
          labelLon: 0,
          labelLat: 12.5
        }
      },
      {
        name: "The North",
        kind: "REGION",
        sortOrder: 16,
        locationSlug: "the-north",
        geometry: {
          type: "Point",
          coordinates: [
            -18,
            14
          ]
        },
        properties: {
          label: "The North",
          labelLon: -18,
          labelLat: 14
        }
      },
      {
        name: "Winterfell",
        kind: "SPECIAL",
        sortOrder: 17,
        locationSlug: "winterfell",
        geometry: {
          type: "Point",
          coordinates: [
            -18,
            18
          ]
        },
        properties: {
          label: "Winterfell",
          labelLon: -18,
          labelLat: 18
        }
      },
      {
        name: "Castle Black",
        kind: "SPECIAL",
        sortOrder: 18,
        locationSlug: "castle-black",
        geometry: {
          type: "Point",
          coordinates: [
            -18,
            30
          ]
        },
        properties: {
          label: "Castle Black",
          labelLon: -18,
          labelLat: 30
        }
      },
      {
        name: "The Riverlands",
        kind: "REGION",
        sortOrder: 19,
        locationSlug: "the-riverlands",
        geometry: {
          type: "Point",
          coordinates: [
            -15,
            -5
          ]
        },
        properties: {
          label: "The Riverlands",
          labelLon: -15,
          labelLat: -5
        }
      },
      {
        name: "Riverrun",
        kind: "SPECIAL",
        sortOrder: 20,
        locationSlug: "riverrun",
        geometry: {
          type: "Point",
          coordinates: [
            -17,
            -3
          ]
        },
        properties: {
          label: "Riverrun",
          labelLon: -17,
          labelLat: -3
        }
      },
      {
        name: "King's Landing",
        kind: "SPECIAL",
        sortOrder: 21,
        locationSlug: "kings-landing",
        geometry: {
          type: "Point",
          coordinates: [
            -8,
            -20
          ]
        },
        properties: {
          label: "King's Landing",
          labelLon: -8,
          labelLat: -20
        }
      },
      {
        name: "The Vale",
        kind: "REGION",
        sortOrder: 22,
        locationSlug: "the-vale",
        geometry: {
          type: "Point",
          coordinates: [
            -5,
            -7
          ]
        },
        properties: {
          label: "The Vale",
          labelLon: -5,
          labelLat: -7
        }
      },
      {
        name: "The Iron Islands",
        kind: "REGION",
        sortOrder: 23,
        locationSlug: "the-iron-islands",
        geometry: {
          type: "Point",
          coordinates: [
            -35,
            -0.5
          ]
        },
        properties: {
          label: "The Iron Islands",
          labelLon: -35,
          labelLat: -0.5
        }
      },
      {
        name: "Dorne",
        kind: "REGION",
        sortOrder: 24,
        locationSlug: "dorne",
        geometry: {
          type: "Point",
          coordinates: [
            -14,
            -28
          ]
        },
        properties: {
          label: "Dorne",
          labelLon: -14,
          labelLat: -28
        }
      },
      {
        name: "Braavos",
        kind: "SPECIAL",
        sortOrder: 25,
        locationSlug: "braavos",
        geometry: {
          type: "Point",
          coordinates: [
            12,
            23
          ]
        },
        properties: {
          label: "Braavos",
          labelLon: 12,
          labelLat: 23
        }
      }
    ]
  },
  eras: [
    {
      slug: "dawn-age",
      name: "The Dawn Age",
      order: 1,
      startLabel: "Before recorded history",
      endLabel: "The coming of the First Men",
      summary: "The long stillness before the First Men crossed the Arm of Dorne.",
      body: "The oldest part of the Westerosi past survives as legend rather than record. The children of the forest are said to have held the woods before any men crossed the Arm of Dorne, and their greenseers and weirwoods belonged to a world the first chroniclers did not understand. The Citadel preserves these stories without claiming certainty for them.\n\nThe Dawn Age has no kings that can be reliably listed and no fixed dates. Its people are known from later memory: the children, the giants and the old gods of the wood. The Atlas keeps the names and warnings of that memory, with certainty marked where the maesters themselves disagree about what ended the age or when.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "age-of-heroes",
      name: "The Age of Heroes",
      order: 2,
      startLabel: "After the First Men",
      endLabel: "The arrival of the Andals",
      summary: "The long age of the First Men, the Pact, the Long Night and the raising of great seats.",
      body: "After the wars of the Dawn Age the First Men and the children of the forest agreed to the Pact on the Isle of Faces. The First Men gave up cutting the weirwoods and took the old gods for their own; the two peoples divided the land between forests and open country. The heroic age that followed is where Westeros places its founding legends: Lann the Clever, the Grey King, Durran Godsgrief, and the raising of Winterfell and Casterly Rock.\n\nIts defining trial is the Long Night, an unexplained winter and the first coming of the Others. The Night's Watch and the Wall are dated to that crisis, and the age closes with the Andals crossing the narrow sea. The World of Ice & Fire reports these as traditions recorded by the maesters, not events with agreed dates; the Watch's own histories end in legend as often as in record.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "andals-and-rhoynar",
      name: "The Andals and the Rhoynar",
      order: 3,
      startLabel: "c. 6,000 years before the Conquest",
      endLabel: "The dragons arrive in Westeros",
      summary: "Two migrations that gave the southern kingdoms their faith, their letters and their princes.",
      body: "The Andals came from the east across the narrow sea in a wave that lasted generations. They brought the Seven as the one faith, a warrior society and the custom of knighting; they built septs over old gods' groves and fought the children of the forest back into the woods. The Vale and the Riverlands bear the deepest marks of their settlement, and most southern houses trace a marriage or a grant to an Andal adventurer.\n\nThe Rhoynar arrived later under Nymeria, after their cities lost to Valyria and the survivors fled in ten thousand ships. They landed in Dorne, burned their fleet and merged with the Martells, giving Dorne its equal inheritance and its resistance to the other kingdoms' customs. The Atlas places both migrations in one long season because the maesters cannot date either securely; the changes they made outlast every precise year the chronicles propose.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "targaryen-dynasty",
      name: "The Targaryen Dynasty",
      order: 4,
      startLabel: "1 AC",
      endLabel: "283 AC",
      summary: "Three centuries in which dragons, marriages and civil war made and remade the Iron Throne.",
      body: "Aegon Targaryen crossed from Dragonstone with three dragons and conquered six of the seven kingdoms; Dorne joined later by marriage. He forged the throne from the swords of his defeated enemies, made King's Landing his seat and began a peace that held, with interruptions, for nearly two centuries.\n\nThe dynasty's own history is a sequence of contradictions: the Faith's war against Targaryen marriage customs, the Dance of the Dragons that killed most of the great beasts, the Blackfyre risings that tested the legitimacy of the line, and the madness that grew in Aerys II. When Rhaegar took Lyanna Stark north and Robert Baratheon raised his banners, three hundred years of Targaryen rule ended in one campaign and the Sack of King's Landing.",
      sources: [
        {
          slug: "fire-and-blood-book"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "the-war-of-the-five-kings",
      name: "The War of the Five Kings",
      order: 5,
      startLabel: "298 AC",
      endLabel: "300 AC",
      summary: "The succession crisis that follows Robert's death and pulls the realm apart.",
      body: "Robert Baratheon had reigned for seventeen years when a boar and a Lannister plot killed him; the children Cersei called his were not his, and the line of succession failed at once. In 298 AC the Starks went south, the Baratheons split between Stannis and Renly, and the Iron Islands and the Riverlands found reasons of their own to take up arms.\n\nBy 300 AC the war had changed shape twice: Renly was dead, Stannis had lost on the Blackwater, and Joffrey's wedding was followed by the Red Wedding in the Riverlands. The later events of A Feast for Crows and A Dance with Dragons belong to this hinge of the age. The Atlas stops at the boundary of the published novels and does not substitute the television version for what Martin leaves unfinished.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "wikipedia-agot"
        }
      ]
    }
  ],
  characters: [
    {
      slug: "eddard-stark",
      name: "Eddard Stark",
      epithet: "Lord of Winterfell, Hand of the King",
      born: "263 AC",
      died: "298 AC",
      people: "Northmen",
      role: "Warden of the North",
      summary: "A northern lord raised on honour by a foster father he loved, destroyed at court by men who did not share the rule.",
      body: "Fostered at the Eyrie under Jon Arryn, Eddard Stark learned duty from a man he came to treat as a second father. He earned his reputation in Robert's Rebellion, led the northern vanguard and returned from the war with a bastard son he never explained. As Lord of Winterfell he held the North quiet; as Hand of the King in King's Landing he found a court where every courtesy covered an arrangement.\n\nHis investigation into Jon Arryn's death traced payments to Valyrian steel and the last letters of a dying man. When he confronted Cersei Lannister with the truth of her children, he gave her the chance to leave, and she used it to destroy him. His execution on the steps of the Great Sept turned a private arrangement into a public failure of the old rules he believed everyone still obeyed.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-eddard"
        }
      ]
    },
    {
      slug: "cersei-lannister",
      name: "Cersei Lannister",
      epithet: "Queen of the Seven Kingdoms, Regent",
      born: "266 AC",
      people: "Westermen",
      role: "Queen regent",
      summary: "The queen who married into the Baratheon throne and spent her years trying to keep it for her children.",
      body: "Cersei Lannister left Casterly Rock for a marriage to Robert Baratheon she never wanted and did not soften. At court she gathered influence through ladies and servants, septons and singers, while keeping her twin brother as the one relationship she believed she could rely on. The paternity of her children is the central secret of the first novel and the reason Eddard Stark dies.\n\nAfter Robert's death she rules as regent for Joffrey, then for Tommen, and her judgment is shaped by prophecy, mistrust and the memory of every slight. The books follow her as the court's revenues drain, the Tyrell alliance sours and the sparrows gain strength in the city. Her walk of atonement through King's Landing is one of the series' clearest studies in how a queen's public body can be made into a political sentence.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-agot"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    },
    {
      slug: "tyrion-lannister",
      name: "Tyrion Lannister",
      epithet: "The Imp, Hand of the King",
      born: "273 AC",
      people: "Westermen",
      role: "Hand of the King",
      summary: "A dwarf of the richest house in the realm, who learns that wit buys less than a name and that the name buys less than he hoped.",
      body: "Tyrion Lannister grows up at Casterly Rock under a father who would not forgive his birth and a sister who never stopped resenting it. He reads what others only glance at, negotiates where his brother fights, and turns his position as acting Hand into a defence of King's Landing that the histories remember mostly for the wildfire and the chain. His management of the city after the Battle of the Blackwater is the closest the novels come to showing good governance at work.\n\nHis trial for the murder of Joffrey, the trick with the wine and the brutally partial verdict turn his loyalty inside out. He kills his father in the Tower of the Hand and flees with the help of Varys and Jaime, ending the books' first movement in exile in Essos.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-agot"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    },
    {
      slug: "daenerys-targaryen",
      name: "Daenerys Targaryen",
      epithet: "Mother of Dragons, Khaleesi",
      born: "284 AC",
      people: "Valyrian",
      role: "Claimant to the Iron Throne",
      summary: "The last known surviving child of the dragon kings, carried from exile in Essos to a war for the throne she has never seen.",
      body: "Daenerys Targaryen is born on Dragonstone during a storm and spends her early childhood in Braavos, then wandering the Free Cities with her brother Viserys. Sold in marriage to the Dothraki khal Drogo, she grows from a frightened girl into a leader of a khalasar and, after Drogo's death, the first person in centuries to hatch living dragons. Her campaign in Slaver's Bay is an attempt to build a different kind of rule, and the books show both its military success and its administrative failure.\n\nShe stays in Essos through A Dance with Dragons, ruling Meereen and learning how hard the city is to hold. Her claim to Westeros rests on descent from Aegon and on the fact that her dragons are the only ones alive in the known world. The gap between those claims and what the Seven Kingdoms currently recognise is the subject of her chapters rather than a settled outcome.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-agot"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    },
    {
      slug: "jon-snow",
      name: "Jon Snow",
      epithet: "Lord Commander of the Night's Watch",
      born: "283 AC",
      people: "Northmen",
      role: "Sworn brother and commander",
      summary: "Eddard Stark's acknowledged bastard, who takes the only road open to him and ends up guarding the realm's coldest border.",
      body: "Jon Snow is raised at Winterfell beside his trueborn half-siblings, with a name he cannot inherit and a stepmother who never pretended otherwise. He joins the Night's Watch as a steward rather than a ranger and finds that the Wall is less a legend than an underfunded garrison facing more than it is told about. His ranging beyond the Wall, his time with the free folk and his encounter with Stannis Baratheon put him at the centre of the North's next war.\n\nOnce elected Lord Commander, he opens the Wall to wildlings, tries to settle them in the Gift and begins to treat the Watch's purpose as wider than defence against Mance Rayder. The decision splits his own men. The last pages of A Dance with Dragons leave his story at a knife in the snow, and this edition treats what comes after as unwritten.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "wikipedia-westeros"
        }
      ],
      died: "State unresolved at the close of A Dance with Dragons"
    },
    {
      slug: "arya-stark",
      name: "Arya Stark",
      epithet: "Arya Underfoot, No One",
      born: "289 AC",
      people: "Northmen",
      role: "Fugitive and apprentice",
      summary: "A youngest daughter who refuses the sewing and manners her station expects, and loses her family one execution at a time.",
      body: "Arya Stark is nine when her father takes her to King's Landing, and her first lessons there are in the closed world of the Red Keep and the darker streets below it. She sees the execution of her father's guards, survives a purge of House Stark, and travels north disguised as a boy before being captured and sent through the Riverlands under the protection of Yoren and a list of names she means to settle.\n\nHer path crosses the Brotherhood Without Banners, the Hound, and eventually the House of Black and White in Braavos, where she is trained to serve the Many-Faced God and to wear other faces. She keeps her own identity underneath the training, and her list remains one of the few constant things about her.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-agot"
        },
        {
          slug: "wikipedia-westeros"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    },
    {
      slug: "jaime-lannister",
      name: "Jaime Lannister",
      epithet: "The Kingslayer",
      born: "266 AC",
      people: "Westermen",
      role: "Lord Commander of the Kingsguard",
      summary: "The finest sword of his generation, forever defined by the one killing that saved a city.",
      body: "Jaime Lannister joined the Kingsguard as a young man at his sister's urging, which kept him near her and away from Casterly Rock. He killed King Aerys II as the city was being sacked and has been called Kingslayer for it ever since, hiding the reason in the only place he could: a secret he never explained. Robert's Rebellion gives him the reputation; Brienne of Tarth, later, gives him the first chance to tell anyone the truth.\n\nHe loses his sword hand to Vargo Hoat's men and learns to fight and to think without it. His travel with Brienne through the Riverlands becomes the novel's long study in an honourable man trapped in a dishonourable legend. He returns to service as Lord Commander of the Kingsguard and slowly tries to restore the order he abandoned.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-agot"
        },
        {
          slug: "wikipedia-westeros"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    },
    {
      slug: "stannis-baratheon",
      name: "Stannis Baratheon",
      epithet: "Lord of Dragonstone, King by Law",
      born: "265 AC",
      people: "Stormlanders",
      role: "Claimant to the Iron Throne",
      summary: "Robert's elder surviving brother, convinced that legality is the only form of greatness worth having.",
      body: "Stannis Baratheon held Dragonstone during Robert's Rebellion while his brother fought the war, and he has never ceased to feel the slight. After Jon Arryn's death he investigated the parentage of Cersei's children and declared them illegitimate, which made him the legal heir — a conclusion that nearly nobody at court wanted to hear. He is rigid, capable and unloved, and the novels treat his sense of justice as both his claim and his limitation.\n\nAt Dragonstone and later at the Wall he relies on Melisandre of Asshai and her reading of the Lord of Light, a dependence that gives him power and makes his cause a religious war for those who follow him. He breaks the siege of Castle Black, offers Jon Snow a legitimised name, and marches on Winterfell through a snowbound north. The verdict on him is still being argued in the books.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "wikipedia-westeros"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    },
    {
      slug: "brienne-of-tarth",
      name: "Brienne of Tarth",
      epithet: "The Maid of Tarth",
      born: "280 AC",
      people: "Stormlanders",
      role: "Sworn shield",
      summary: "A knight-sized woman from Tarth who takes oaths literally in a kingdom that mostly treats them as ceremony.",
      body: "Brienne of Tarth wins her place in Renly Baratheon's Rainbow Guard by strength and earns the mockery of everyone who expects a maid to be small. When Renly is killed she is blamed for it, flees with Catelyn Stark and swears herself to her service. Catelyn sends her to escort Jaime Lannister to King's Landing in exchange for Sansa and Arya, a journey that begins as a captor's duty and turns into a shared captivity.\n\nShe is given Oathkeeper, a sword forged from Eddard's Ice, and a task she takes as a sacred command: find the Stark daughters and bring them home. Her chapters in A Feast for Crows follow her through the Riverlands as she keeps the promise with almost no support. Her meeting with Lady Stoneheart leaves that mission and Jaime's fate hanging open.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-westeros"
        },
        {
          slug: "wikipedia-agot"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    },
    {
      slug: "petyr-baelish",
      name: "Petyr Baelish",
      epithet: "Littlefinger, Lord of Harrenhal",
      born: "268 AC",
      people: "Valemen (of the Fingers)",
      role: "Master of Coin",
      summary: "A minor lord who turns other men's money, marriages and secrets into a stairway to the Vale.",
      body: "Petyr Baelish is fostered at Riverrun with the Tully children and leaves with a scar and a refusal he spends the rest of his life turning into advantage. He rises at King's Landing as Master of Coin, keeps the crown's debts in a web of lenders and brokers, and trades in information through brothels, clerks and the right kind of servant. Jon Arryn's investigation of the treasury led somewhere, and Petyr knew its destination before most people knew it was moving.\n\nHe marries Lysa Arryn to gain the Vale, then sees her killed and takes the position of Lord Protector for her son Robert. By A Feast for Crows he is the most quietly powerful man in the eastern kingdoms, with a claim on Sansa Stark hidden inside the alias of Alayne Stone. Whether he can hold all his pieces in play is the question the later books leave open.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-westeros"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ],
      died: "Alive at the close of A Dance with Dragons"
    }
  ],
  locations: [
    {
      slug: "the-north",
      name: "The North",
      kind: "REGION",
      summary: "The largest of the Seven Kingdoms, ruled from Winterfell and defending the Wall that marks its northern edge.",
      body: "The North is the biggest region of Westeros and the least like the rest of it: a land of old gods, short summers and long memories, settled thinly around the White Knife and the eastern coast. Its lords answer to the Starks, though a number of them — Bolton, Karstark, Umber, Manderly — keep their own ambitions. The Wall is its outer border rather than a foreign place, and the Night's Watch is treated as a northern responsibility long before it is treated as the realm's.\n\nThe region's economy is mostly timber, wool and the trade of White Harbor; its politics turn on old loyalties and the failure of recent leadership. The kingsroad, the Last River and the Wolfswood matter more than legend suggests, and winter shapes every decision a northern house makes.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "winterfell",
      name: "Winterfell",
      kind: "SETTLEMENT",
      parentSlug: "the-north",
      summary: "The seat of House Stark, a sprawling castle of grey stone built over hot springs in the middle of the North.",
      body: "Winterfell is an old castle grown by generations rather than planned, with a godswood and its weirwood heart, a crypt below the First Keep and a small village of servants and smiths gathered outside the walls. Its hot springs run through the walls, which is why the place can stay warm through winters that kill most of the North's livestock. The Stark household, the direwolves and the glass gardens make it the most detailed interior in the early novels.\n\nAfter Eddard's death the castle passes to the Boltons, who hold it through Theon's capture and the winter siege. Its symbolic importance is larger than its military value: the northmen remember who sat in its high seat, and Stannis's march and the plots around Ramsay Bolton revolve around control of the castle and the name attached to it.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "castle-black",
      name: "Castle Black",
      kind: "LANDMARK",
      parentSlug: "the-north",
      summary: "The Night's Watch's principal stronghold, set against the Wall beneath the Frostfangs.",
      body: "Castle Black is one of the Night's Watch's original holds and the only one still fully garrisoned by the time of the novels. It has no wall of its own because the Wall itself is the defence, a fact that makes it feel more exposed than its sister castles. The Lord Commander's tower, the Shieldhall, the wormways and the great winch lift create an institution within a fortress, and its population is a mix of volunteers, criminals and boys sent north by courts that wanted them out of the way.\n\nJon Snow's election as Lord Commander and his decision to bring the free folk through the Wall happen here, as does the mutiny that closes A Dance with Dragons. Its fate after that mutiny is one of the books' most pressing unwritten questions.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "the-riverlands",
      name: "The Riverlands",
      kind: "REGION",
      summary: "The fertile middle of Westeros, crossed by the Trident and almost permanently in the way of other people's wars.",
      body: "The Riverlands sit at the centre of the Seven Kingdoms where the Trident and its tributaries water some of the richest farmland in the realm. The region is held from Riverrun by House Tully, who must deal with powerful neighbours on every side, and its lesser houses carry grudges that stretch back generations. It has no natural border strong enough to keep armies out, which is why the War of the Five Kings turns the region into a long procession of raids, burnings and broken holdfasts.\n\nThe Brotherhood Without Banners and the remnants of the northern riverlords survive in its margins, and the Freys, the Lannisters and the Starks all hold claims that are difficult to reconcile. The Riverlands are where the series shows most directly what war does to people who are not lords.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "riverrun",
      name: "Riverrun",
      kind: "SETTLEMENT",
      parentSlug: "the-riverlands",
      summary: "A river castle between the Tumblestone and the Red Fork, held by House Tully and besieged more than once.",
      body: "Riverrun is built at the point where the Tumblestone joins the Red Fork, a triangular castle that can flood the land around it by opening its sluice gates. House Tully holds the seat under Hoster, then Edmure, and the castle's fortunes track the Riverlands' wider tragedy: it is besieged, relieved, besieged again, and eventually surrendered to the Lannisters through the machinations of the Freys.\n\nIts most personal history belongs to the young people raised there: Catelyn and Lysa Tully, Edmure, and the fostered Petyr Baelish. The castle becomes a bargaining chip in the war, and its siege in A Feast for Crows is one of the last open military campaigns in the Riverlands as the novels reach their current point.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "kings-landing",
      name: "King's Landing",
      kind: "SETTLEMENT",
      summary: "The capital of the Seven Kingdoms, built where Aegon's fleet landed and ruled from the Red Keep and the Iron Throne.",
      body: "King's Landing begins as Aegon's beachhead and becomes the largest city in Westeros, a crowded port of half a million people, a great sept, a smelly river and a fortress above the bay. The Red Keep, the Great Sept of Baelor and the Iron Throne sit inside or beside it, but the city's history is driven as much by the smallfolk of Flea Bottom, the gold cloaks and the guilds as by its kings. The Targaryen dynasty builds it, the Baratheons inherit it and the Lannisters hold it.\n\nThe city endures the siege of the Battle of the Blackwater and the riots that follow, then the rule of Cersei as regent and the rise of the sparrows. Its streets, gates and wells are strategic ground in ways that castles often are not.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-agot"
        }
      ]
    },
    {
      slug: "the-vale",
      name: "The Vale",
      kind: "REGION",
      summary: "A mountain kingdom of fertile valleys and narrow passes, ruled from the Eyrie by House Arryn.",
      body: "The Vale of Arryn is protected by the Mountains of the Moon and the Bloody Gate, a combination that lets it stay out of wars until its rulers choose otherwise. House Arryn holds the Eyrie, a small castle high in the mountains that is impractical as a winter seat, and the Vale's lords value their independence. Jon Arryn's fostering of Eddard Stark and Robert Baratheon created a bond that still shapes the region's politics.\n\nAfter Jon's death his widow Lysa keeps the Vale neutral and then marries Petyr Baelish, who becomes Lord Protector for their sickly son Robert. The region's strength is real, but its leadership is divided between the old houses and Baelish's careful management of them. A Feast for Crows ends with Sansa Stark hidden in the Vale under the name Alayne Stone.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "the-iron-islands",
      name: "The Iron Islands",
      kind: "REGION",
      summary: "A poor cluster of islands whose people live by the Old Way of reaving and the worship of the Drowned God.",
      body: "The Iron Islands are a scatter of bleak islands off the western coast, ruled by House Greyjoy from Pyke and bound by the Drowned God's faith rather than by the agricultural life of the mainland. What the islands lack in soil they take from the sea: the Old Way of reaving, the kingsmoot, and a stubborn memory of the days when ironborn held rocks along the mainland coast. The Greyjoys' rebellion under Balon fails during Robert's reign; a second, more ambitious bid follows during the War of the Five Kings.\n\nBalon's death sets off a kingsmoot in A Feast for Crows, where Euron Crow's Eye and Asha Greyjoy compete for the driftwood crown. The islands are small on a map and large in the series' politics out of proportion to their wealth.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "dorne",
      name: "Dorne",
      kind: "REGION",
      summary: "The southernmost kingdom, hot and dry, ruled from Sunspear and never conquered by Aegon's dragons.",
      body: "Dorne is the part of Westeros that the Targaryens could not take. Its deserts and mountain passes made conventional conquest expensive, and the Rhoynar who settled there with Nymeria brought a different inheritance: equal primogeniture, a lighter style of rule and a long memory of resisting outside powers. The Martells rule from Sunspear, and Dorne's position on the southern coast makes it a natural enemy or partner for whoever holds the Reach.\n\nDorne suffers the deaths of Elia Martell and her children during the sack of King's Landing, during Robert's Rebellion. Prince Doran Martell's slow, patient campaign for vengeance shapes the Dornish chapters of A Feast for Crows and A Dance with Dragons, where his daughter Arianne's plans get out ahead of his and nearly wreck them.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "braavos",
      name: "Braavos",
      kind: "SETTLEMENT",
      summary: "The wealthiest Free City, founded by escaped slaves in a lagoon and watched over by the Titan and the Iron Bank.",
      body: "Braavos was founded in secret by escaped slaves and built on a lagoon that could be defended from the sea by a colossal bronze Titan. By the time of the novels it is the richest and most powerful of the Free Cities, its streets a mix of canals, markets, water-danced duels and hundreds of temples. The Iron Bank of Braavos lends to kings and cities alike, and the Sealord's palace, the House of Black and White and the city's shipyards are all part of its character.\n\nBraavos matters to several threads at once: Daenerys lives there as a child, Arya Stark is sent there for the Faceless Men, and the Iron Bank's debt calculations eventually bring its agents into the politics of the Seven Kingdoms. The city shows how Essos works in the novels: wealthy, mercantile and sceptical of claims that do not come with collateral.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    }
  ],
  factions: [
    {
      slug: "house-stark",
      name: "House Stark",
      kind: "HOUSE",
      seat: "Winterfell",
      motto: "Winter is Coming",
      accent: "#4A4F52",
      summary: "The old royal house of the North, descended from the First Men and kings who knelt to Aegon's dragons rather than burn.",
      body: "House Stark has ruled the North since before the Andals came, first as kings and then as Lords Paramount under the Targaryens. The family keeps the old gods and a weirwood in its godswood, and its words — Winter is Coming — are a statement of fact about the climate as much as a warning. Eddard Stark, his children and his wife Catelyn Tully turn a regional lordship into the centre of a war for the throne.\n\nThe house is shattered by Eddard's execution, the ruin of Robb's campaign and the Red Wedding, but the name still carries weight in the North. Northern lords, the crannogmen and the mountain clans continue to act in its interest through the later books, and survivors of the family — Arya, Sansa, Bran, Rickon, Jon — are scattered across Westeros and Essos.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "house-lannister",
      name: "House Lannister",
      kind: "HOUSE",
      seat: "Casterly Rock",
      motto: "Hear Me Roar!",
      accent: "#8C2F28",
      summary: "The richest of the great houses, whose gold buys crowns, armies and, as often as not, trouble.",
      body: "House Lannister of Casterly Rock is the wealthiest of the Westerosi houses, richer than most of the others combined through mines, lending and marriage. Tywin Lannister rebuilds the family's reputation after his father's weak rule and enforces it with a ruthlessness that the novels never soften. His children — Cersei, Jaime and Tyrion — each inherit a different part of their father and each spend years trying not to be measured by him.\n\nWhen Robert dies, the Lannisters hold King's Landing through Cersei's regency and fight the War of the Five Kings with mercenaries, marriage alliances and the Freys' help. The Red Wedding is arranged with Roose Bolton and Walder Frey under Lannister blessing, and the family's grip on the crown remains strong at the end of A Dance with Dragons even as its own alliances erode.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-agot"
        }
      ]
    },
    {
      slug: "house-targaryen",
      name: "House Targaryen",
      kind: "HOUSE",
      seat: "Dragonstone",
      motto: "Fire and Blood",
      accent: "#5B2422",
      summary: "The Valyrian dragonlords who conquered six kingdoms and ruled from the Iron Throne until Robert's Rebellion.",
      body: "House Targaryen descends from the dragonlords of Valyria who fled to Dragonstone before the Doom. Aegon the Conqueror and his sisters turned that hiding place into a kingdom, taking six of the seven realms with dragons and failing only against Dorne. The dynasty's three hundred years include the Dance of the Dragons, the deaths of the last dragons and a long slow loss of the power that had made it untouchable.\n\nRhaegar Targaryen's actions, Robert's Rebellion and the sack of King's Landing end the dynasty in 283 AC, leaving Viserys and Daenerys in exile. Viserys dies in a Dothraki camp after selling his sister; Daenerys grows into the only Targaryen claimant with a following, a khalasar and three living dragons. The house's name is still strong enough to make a marriage with it worth having, though the rival claims that emerge later complicate the matter.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "fire-and-blood-book"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "house-baratheon",
      name: "House Baratheon",
      kind: "HOUSE",
      seat: "Storm's End",
      motto: "Ours is the Fury",
      accent: "#6B5B45",
      summary: "A young house with a Targaryen connection, which ended three centuries of dragon rule and then began to fall apart.",
      body: "House Baratheon is descended from Orys Baratheon, Aegon's companion and first Hand, who took Storm's End and the Durrandon arms. Robert Baratheon's rebellion ends the Targaryen dynasty and makes him king, but his rule is built on friendships and battlefield loyalty rather than court craft. His death sets his brothers and children against one another: Joffrey on the throne, Stannis at Dragonstone, Renly with the Tyrells.\n\nThe house's three branches are all in play during the War of the Five Kings. Renly is killed by a shadow, Stannis fights on from Dragonstone and the Wall, and the children whose Baratheon name is only nominal remain the bone of contention at King's Landing. The name is also claimed by Edric Storm, Robert's acknowledged bastard, who becomes a political asset for the people who can reach him.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "house-greyjoy",
      name: "House Greyjoy",
      kind: "HOUSE",
      seat: "Pyke",
      motto: "We Do Not Sow",
      accent: "#3D4A45",
      summary: "The rulers of the Iron Islands, who keep the Old Way of reaving alive and have twice raised their banners against the throne.",
      body: "House Greyjoy rules the Iron Islands from Pyke, a castle set on crumbling stacks and connected by rope bridges. Balon Greyjoy leads a failed rebellion during Robert's reign, then raises another after Robert's death, taking Deepwood Motte and Moat Cailin before his cause breaks apart. His children Theon and Asha are the centre of the ironborn story, with Theon's capture and transformation under Ramsay Bolton making him one of the series' most closely observed figures.\n\nAfter Balon's death the ironborn hold a kingsmoot. Euron Greyjoy wins the driftwood crown through gifts, promises and murder, while Asha and Victarion are left to pursue their own claims. The ironborn fleet's next target is a matter of some speculation, and Euron's aims are among the deliberately opaque threads of the books.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "the-nights-watch",
      name: "The Night's Watch",
      kind: "INSTITUTION",
      seat: "Castle Black",
      accent: "#2E3A40",
      summary: "A sworn brotherhood on the Wall that takes no wives, holds no lands and guards the realm from what lies beyond.",
      body: "The Night's Watch is the oldest institution in Westeros, founded in legend to guard the Wall against the Others and the wildlings beyond it. Its brothers swear to take no wife, hold no lands and win no glory, and the order is officially neutral in the quarrels of kings. In practice it is undermanned, poorly supplied and filled with men sent north by courts and families that wanted them gone, plus a smaller number who came by choice.\n\nIts three orders — rangers, builders and stewards — keep the castles, lead the rangings and manage the Watch's meager stores. Jon Snow's decision to let the free folk through the Wall splits the order and leads directly to the mutiny at the end of A Dance with Dragons. The Watch's purpose against the Others is the series' oldest promise and its longest delayed reckoning.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ],
      motto: "Night gathers."
    }
  ],
  events: [
    {
      slug: "doom-of-valyria",
      name: "The Doom of Valyria",
      dateLabel: "c. 114 BC",
      sortYear: -114,
      certainty: "APPROXIMATE",
      summary: "The cataclysm that shattered the Valyrian peninsula and ended the Freehold's rule over most of Essos.",
      body: "Valyria was the centre of the greatest empire in the known world, a Freehold of dragonlords who ruled from the Fourteen Flames and left roads, fortresses and colonies across Essos and the western coast. Whatever happened — the books present it as a volcanic cataclysm called the Doom — the peninsula broke apart in a single day, the dragons were lost, and the empire's subject cities had to govern themselves. Braavos, founded by escaped slaves, was among the places that survived by being far from the centre.\n\nThe Targaryens were spared because they had settled on Dragonstone twelve years earlier, after a prophetic dream. That accident of geography decides the whole history of Westeros: the only dragonlords left in the world spend the next century looking across the Narrow Sea at a continent of quarrelling kingdoms.",
      sources: [
        {
          slug: "fire-and-blood-book"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ],
      eraSlug: "andals-and-rhoynar"
    },
    {
      slug: "aegons-conquest",
      name: "Aegon's Conquest",
      dateLabel: "1–2 AC",
      sortYear: 1,
      certainty: "ESTABLISHED",
      eraSlug: "targaryen-dynasty",
      summary: "Aegon Targaryen and his sisters take six of the Seven Kingdoms and forge the Iron Throne from the swords of their enemies.",
      body: "Aegon Targaryen landed at the mouth of the Blackwater with a small army and three dragons, and over the next two years won or received the submission of six kingdoms. The Reach bent at the Field of Fire, the Stormlands fell through dynastic accident, and the North alone preserved its own house by kneeling rather than fighting. Dorne held out entirely, which is why the Seven Kingdoms took three centuries to become seven.\n\nThe campaign's most durable act was not a battle but an object: Aegon melted the swords of the conquered into the Iron Throne and made the dragonstone of Old Valyria into a seat of government. The capital he founded, the Faith he accepted and the marriages he made with the defeated families set the shape of Targaryen rule for the next three hundred years.",
      sources: [
        {
          slug: "fire-and-blood-book"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "dance-of-the-dragons",
      name: "The Dance of the Dragons",
      dateLabel: "129–131 AC",
      sortYear: 129,
      certainty: "ESTABLISHED",
      eraSlug: "targaryen-dynasty",
      summary: "A war of succession between rival Targaryen branches, fought with dragons and settled at the cost of most of them.",
      body: "The Dance begins with the question of who should follow Viserys I: his daughter Rhaenyra, twice named heir, or his son Aegon, crowned by a faction of lords. Both sides claim a crown and both find dragonriders, and the war that follows is fought across the Riverlands, the Crownlands and the Reach with armies and dragons burning whole towns. The deaths include most of the dragons themselves, which is the war's most consequential result.\n\nThe chronicles gathered in Fire & Blood tell the same events through conflicting witnesses — Grand Maester Munkun, Septon Eustace, the fool Mushroom — and disagree about almost everything except the outcome. Aegon II dies, Rhaenyra dies, and Aegon III, Rhaenyra's son, reigns over a kingdom that has lost the air supremacy that made its royal house unique. The Dance lives on in Westerosi memory as the clearest lesson about the cost of a hollow crown.",
      sources: [
        {
          slug: "fire-and-blood-book"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "roberts-rebellion",
      name: "Robert's Rebellion",
      dateLabel: "282–283 AC",
      sortYear: 282,
      certainty: "ESTABLISHED",
      eraSlug: "targaryen-dynasty",
      summary: "The war that ended the Targaryen dynasty after Rhaegar Targaryen took Lyanna Stark and Aerys burned her father and brother.",
      body: "The rebellion begins with a crime: Rhaegar Targaryen carries off Lyanna Stark, who was betrothed to Robert Baratheon. When her father Rickard and brother Brandon demand justice, King Aerys II burns them alive, and Jon Arryn, their liege lord, refuses to hand over his wards Robert and Eddard. The Vale, the North, the Stormlands and the Riverlands rise together, joined later by the Lannisters.\n\nThe war ends with the Battle of the Trident, where Robert kills Rhaegar and the rebel army breaks the royal host. King's Landing falls when Tywin Lannister's men turn on the city and Jaime Lannister kills Aerys on the Iron Throne. Robert is crowned, but the full account of Lyanna's death and Jon Snow's parentage is held back until the last chapters of A Dance with Dragons, and even there it is not completely spoken aloud.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "war-of-the-five-kings",
      name: "The War of the Five Kings",
      dateLabel: "298–300 AC",
      sortYear: 298,
      certainty: "ESTABLISHED",
      eraSlug: "the-war-of-the-five-kings",
      summary: "The succession crisis after Robert's death: five claimants, one throne, and a realm that starts eating itself.",
      body: "Robert Baratheon's death sets off a contest with five names attached to it: Joffrey Baratheon in King's Landing, Stannis Baratheon at Dragonstone, Renly Baratheon with the Tyrells, Robb Stark in the North and Balon Greyjoy in the Iron Islands. Each of them has a different theory of why the throne is his, and none of those theories is accepted by the others. The war is fought in the Riverlands, the Reach, the North and at the Wall, and it is fought badly, with raids, broken oaths and burnt villages as often as pitched battles.\n\nThe books' coverage runs through the Red Wedding and beyond: Stannis's attempt to take King's Landing is defeated by wildfire, Renly is killed by a shadow, and Robb Stark's northern campaign ends at the Twins. By A Dance with Dragons the Five Kings are all dead or their causes in ruins, and the war has turned into a longer contest between Lannister, Tyrell and Stannis for what remains.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "wikipedia-agot"
        }
      ]
    },
    {
      slug: "red-wedding",
      name: "The Red Wedding",
      dateLabel: "299 AC",
      sortYear: 299,
      certainty: "ESTABLISHED",
      eraSlug: "the-war-of-the-five-kings",
      summary: "The massacre of Robb Stark, his mother and his northern host at the Twins under Walder Frey's protection.",
      body: "Robb Stark needs passage north to retake Winterfell after Theon Greyjoy's raid, and Walder Frey's crossing at the Twins is the only practical way. To get it, Robb agrees to marry one of Walder's daughters, a promise he breaks earlier in the war by marrying Jeyne Westerling. The Freys welcome him and his army back with bread and salt, which places them under guest right, and then kill them at the wedding feast.\n\nThe massacre is arranged with Roose Bolton and with Lannister knowledge if not direct control. Catelyn Stark is killed after Robb, the northern army is broken, and the Freys and Boltons divide the north between them. The Red Wedding is the series' most remembered atrocity, and its political importance is as large as its emotional one: it ends the northern war as a conventional campaign and turns the North's future into a question of memory, revenge and who can hold a castle through winter.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "wikipedia-agot"
        }
      ]
    },
    {
      slug: "coming-of-the-first-men",
      name: "The First Men cross the Arm of Dorne",
      dateLabel: "c. 12,000 BC",
      sortYear: -12000,
      certainty: "APPROXIMATE",
      eraSlug: "dawn-age",
      summary: "The First Men cross from Essos into Westeros and cut back the forests and weirwoods of the children.",
      body: "The First Men came out of Essos across the Arm of Dorne with bronze weapons and horses. They cut and burned the great woods to clear land and felled weirwoods, which brought them into a long war with the children of the forest. The sources give no date that can be fixed; the maesters count the crossing at roughly twelve thousand years before Aegon's Conquest.\n\nThe children broke the Arm in legend and the waters left the Stepstones behind. The First Men stayed, and generations of conflict gave way to the Pact. The Atlas marks the crossing as approximate because it belongs to the period the Citadel records as tradition rather than documented history.",
      sources: [
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "the-long-night",
      name: "The Long Night",
      dateLabel: "c. 8,000 BC",
      sortYear: -8000,
      certainty: "APPROXIMATE",
      eraSlug: "age-of-heroes",
      summary: "An unnatural winter and the first coming of the Others; the Wall and the Night's Watch are placed in this age.",
      body: "In the legend recorded in the North, a winter without summer fell on the world and the Others came out of the far north. The accounts differ between Westeros and the further east, but the northern memory agrees on a generation of cold and the loss of the old kingdoms of the First Men. The Night's Watch and the Wall are traditionally founded in the aftermath.\n\nThe Long Night is the dividing line between the age of heroes and the later kingdoms, and it remains the founding story of the Watch. Its date is given roughly as eight thousand years before the Conquest; the Atlas keeps the uncertainty explicit because no chronicle closer than legend survives.",
      sources: [
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "the-andal-invasion",
      name: "The Andals arrive in Westeros",
      dateLabel: "c. 6,000 BC",
      sortYear: -6000,
      certainty: "APPROXIMATE",
      eraSlug: "andals-and-rhoynar",
      summary: "The Andals cross the narrow sea, bring the Faith of the Seven and break the children's remaining hold on the south.",
      body: "The Andals came in longships from the east and landed in the Vale before spreading through the riverlands and the south. Their warriors carried seven-pointed stars and iron weapons, and the kingdoms they founded or conquered became the houses of the Seven Kingdoms. The children of the forest withdrew to the deep woods, and the old gods held only the North.\n\nThe migration took generations and was never a single campaign. The maesters' six thousand years is a working figure, and the Atlas follows their caution rather than inventing a precise date. The Andal settlement explains why the southern houses keep the Seven while the North keeps the weirwoods.",
      sources: [
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "nymerias-arrival",
      name: "Nymeria's ten thousand ships reach Dorne",
      dateLabel: "c. 700 BC",
      sortYear: -700,
      certainty: "APPROXIMATE",
      eraSlug: "andals-and-rhoynar",
      summary: "The Rhoynar survivors under Nymeria land in Dorne, burn their fleet and join the Martells to make a new principality.",
      body: "After the Valyrian dragons broke the Rhoynar cities, Nymeria led the survivors west across the summer sea in a fleet remembered as ten thousand ships. They landed on the coast of Dorne, where Nymeria married Mors Martell and turned his small house into the ruling family of a unified Dorne. The fleet was burned so that no one could turn back.\n\nThe Rhoynar brought their customs with them: equal inheritance for women and men, the title of prince or princess, and a habit of resisting outside claimants. Dorne joined the Seven Kingdoms only by marriage in the Targaryen era. The date is an approximation from the maesters' long chronology and is marked as such.",
      sources: [
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    }
  ],
  artifacts: [
    {
      slug: "the-iron-throne",
      name: "The Iron Throne",
      kind: "Throne",
      summary: "A monstrous chair forged from the swords of Aegon's defeated enemies and the physical symbol of the Seven Kingdoms.",
      body: "The Iron Throne is made from a thousand swords taken from the lords who bent the knee or were broken by Aegon the Conqueror. It sits high in the Red Keep's throne room with steps leading up to it, and the blades are angled to make the seat uncomfortable as well as intimidating. It is both a chair and a claim: whoever sits it is acknowledged, however briefly, as king of the Andals, the Rhoynar and the First Men.\n\nThe throne is as much a place as an object: it belongs to whoever holds King's Landing, and the War of the Five Kings is fought over the right to sit in it. Its sharp edges are notorious, and the books let several characters cut themselves on it, a small piece of grim foreshadowing that Robert Baratheon and others notice.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "valyrian-steel",
      name: "Valyrian Steel",
      kind: "Blades and metalwork",
      summary: "Blades forged in the Freehold with spells, lighter and sharper than common steel, and no longer made since the Doom.",
      body: "Valyrian steel is a lost craft: blades and a few other objects made in Valyria and its colonies using spells, dragonfire and techniques that no smith in the known world can now reproduce. They keep an edge that ordinary steel cannot match and are lighter than their size suggests. The great houses possess a handful of them — Ice, Longclaw, Widow's Wail, Oathkeeper, Heartsbane, Blackfyre and Dark Sister among them — and each sword carries a small history of its own.\n\nThe metal's origin ties it to dragons and fire, which matters in the novels as the Others return. Jon Snow's Longclaw and Samwell Tarly's reading on the Long Night suggest that dragonsteel has a use beyond ornament. The swords are also political heirlooms: their ownership passes through inheritance, confiscation and refashioning, as when Eddard's Ice is melted into two new blades.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "dragonglass",
      name: "Dragonglass",
      kind: "Obsidian",
      summary: "Black volcanic glass from Dragonstone and other volcanic ground, sharp as a blade and the one common weapon that destroys a wight.",
      body: "Dragonglass is the common name for obsidian in Westeros, a black volcanic glass that can be chipped into blades. Dragonstone and the mines beneath it are its best-known source, and the Night's Watch finds small caches of it at the Fist of the First Men. It is brittle and no good for a sustained sword-fight, but it holds an edge sharper than steel.\n\nIn A Feast for Crows and A Dance with Dragons the reader learns that dragonglass destroys the Others, and Sam Tarly kills one with a dragonglass dagger. The weapon makes the war against the dead a matter of mining and supply as well as courage. The World of Ice & Fire notes that the children of the forest used dragonglass before the Andals brought iron, and the maesters still study its properties.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "dragon-eggs",
      name: "Dragon Eggs",
      kind: "Dragon eggs",
      summary: "Three stone-like eggs given to Daenerys by Illyrio Mopatis that hatch on her wedding pyre and bring dragons back into the world.",
      body: "The eggs are dark and fossil-like, red and gold and black, gifts from Magister Illyrio Mopatis to Daenerys on the night she marries Khal Drogo. They are cold and heavy as stone, left over from a time when dragons still bred in the world, and Daenerys keeps them through her forced marriage because they are the only legacy she can call her own.\n\nThey hatch at Drogo's funeral pyre in A Game of Thrones, in the flames that kill Mirri Maz Duur. The hatchlings, Drogon, Rhaegal and Viserion, restore dragons to a world that had forgotten them. Their return changes the balance of power in Essos and the plans of every player in the story of the Seven Kingdoms.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "wildfire",
      name: "Wildfire",
      kind: "Alchemical fire",
      summary: "A green alchemical fire made by the pyromancers, burning hotter than ordinary flame and almost impossible to quench once loose.",
      body: "Wildfire is brewed by the alchemists of King's Landing from secret ingredients. It burns with a green flame, clings to surfaces and cannot reliably be put out with water. The pyromancers made jars of it for Aerys II, who hid caches under the Red Keep, the Sept of Baelor and the streets of the capital.\n\nThe substance reappears at the Battle of the Blackwater, where Tyrion's defenders use it against Stannis's fleet, and its buried caches become part of the struggle to take King's Landing. In A Feast for Crows Cersei burns the Tower of the Hand with the last batch of the old stock. The image of a city stacked with a slow fire beneath it is one of the books' recurring warnings.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    }
  ],
  species: [
    {
      slug: "the-others",
      name: "The Others",
      kind: "Being",
      summary: "Pale, blue-eyed beings who come with the cold beyond the Wall and have not been seen in Westeros for eight thousand years.",
      body: "The Others are the creatures of the Long Night, described in the legends of the North as cold things with pale flesh and eyes like blue stars. They ride dead horses, wield blades that shatter ordinary steel and leave their victims to rise again as wights. They first reappear in the prologue of A Game of Thrones, killing a Night's Watch ranging and setting the series in motion.\n\nWhat they want is not explained. They act through the cold and through the dead, and the Wall is the only structure in the world built to keep them out. The Night's Watch's traditional purpose, the free folk's fear of what lies behind the Wall and Stannis Baratheon's arrival at Castle Black all revolve around an enemy that most of the realm still considers a story for children.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "children-of-the-forest",
      name: "Children of the Forest",
      kind: "People",
      summary: "The small woodland people who held Westeros before the First Men came and whose weirwoods still watch over the North.",
      body: "The children of the forest are the first inhabitants of Westeros in the maesters' reckoning, a small people with large eyes and a closeness to the woods, the weirwoods and the practice of greenseeing. They fought the First Men with obsidian and magic until the two agreed the Pact, after which they kept the deep woods while people took the open land. They faded before the Andals came and are believed long gone by the time of the novels, surviving in the stories of Old Nan and in the carved faces of the heart trees.\n\nTheir memory matters in the present through the weirwoods, the old gods and the greenseers who can see through the faces. Bran Stark's journey beyond the Wall finally brings him to a living greenseer, which suggests the children may not be so extinct as the Citadel believes.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    },
    {
      slug: "dragons",
      name: "Dragons",
      kind: "Dragon",
      summary: "Fire-breathing flying reptiles tamed by the Valyrians and bound to the blood of their riders, gone from Westeros after the Dance.",
      body: "Dragons are the great power that made Valyria a freehold and the Targaryen conquest possible. They grow as long as their masters' wills allow, breathe fire and can be ridden and bonded to a rider; when a dragon dies, eggs may lie in stone for generations. After Aegon's Conquest they were held at the Dragonpit and King's Landing, and their numbers never recovered from the Dance of the Dragons.\n\nAt the opening of the novels only fossil eggs and stories remain; Daenerys's three hatchlings bring the species back. A Dance with Dragons shows them in Meereen, wild and growing, fed by war. The World of Ice & Fire describes how the dragons were part of the Targaryen claim and how their loss made the later dynasty brittle.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "direwolves",
      name: "Direwolves",
      kind: "Direwolf",
      summary: "Huge north-bred wolves, the sigil of House Stark, bonded to the Stark children after a she-wolf dies on the road south.",
      body: "Direwolves are larger and stronger than ordinary wolves, with grey or black coats and jaws that can open a man's arm. In the opening chapter of A Game of Thrones a dead she-wolf is found beside a stag on the kingsroad, and her six living pups go to Robb, Sansa, Arya, Bran, Rickon and Jon Snow. The signs are read as a warning about the politics of the Baratheon court.\n\nThe wolves are companions and markers of identity for the Stark children rather than servants: they hunt, protect and sometimes take the names of their masters in ways that blur the border between animal and person. Several die before the later books; the survivors grow apart as the children are scattered. The direwolf's fate serves as a mirror of the house's fortunes.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        }
      ]
    },
    {
      slug: "giants",
      name: "Giants",
      kind: "Giant",
      summary: "Massive human-like beings beyond the Wall, allies of the free folk in Mance Rayder's march but reduced to a few survivors.",
      body: "Giants are enormous, shaggy people who live north of the Wall and speak the Old Tongue. They fight with clubs and mammoths and are remembered in southern legends as monsters. In A Storm of Swords Mance Rayder's host includes giants and mammoths, and a dying giant, Mag the Mighty, holds the gate of Castle Black in the battle.\n\nIn A Dance with Dragons Jon Snow allows some of the free folk to pass south with their giants, including Wun Wun, who serves at Castle Black. The novels treat them with the same mixture of pity and danger as the free folk themselves; they are a vanishing people pushed off their lands. Their presence beyond the Wall deepens the sense that the North is another country.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-westeros"
        }
      ]
    }
  ],
  stories: [
    {
      slug: "a-song-of-ice-and-fire",
      name: "A Song of Ice and Fire",
      year: "1996–",
      medium: "Novel series",
      order: 1,
      summary: "The main sequence of novels, five volumes published between 1996 and 2011, following the wars of Westeros and Essos.",
      body: "The series begins with A Game of Thrones in 1996 and reaches its fifth volume, A Dance with Dragons, in 2011. Each book widens the map: the first covers the North, the Riverlands and the capital; later volumes add the Iron Islands, Dorne, Braavos and the cities of Slaver's Bay. Narrators are limited to individual point-of-view characters, so the books know only what those people can see and are generous with rumour, partial memory and mistake.\n\nTwo further novels, The Winds of Winter and A Dream of Spring, are announced and not yet published. This atlas treats the five published books as the canon of the series and does not import developments from the television adaptation or from fan reconstructions.",
      sources: [
        {
          slug: "asoiaf-series"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "grrm-official"
        }
      ]
    },
    {
      slug: "fire-and-blood",
      name: "Fire & Blood",
      year: "2018–",
      medium: "In-world chronicle",
      order: 3,
      summary: "A history of House Targaryen written as a maester's chronicle, with the sources disagreeing in front of the reader.",
      body: "Fire & Blood is presented as the work of Archmaester Gyldayn, compiled from earlier chronicles, letters and the testimony of eyewitnesses. It covers the Targaryen conquest through the Dance of the Dragons and the dragonless century that followed, and its arrangement is part of the point: the same event is reported by Grand Maester Munkun, Septon Eustace and the court fool Mushroom, with different names, motives and blame. The reader is left to weigh the accounts.\n\nThe first volume appeared in 2018; a second is announced. Because it is a chronicle rather than a novel, it supplies the long history this atlas uses for the Targaryen era while demonstrating how Westeros remembers its own past. The disputed-record pages in the design plates take their method from this book.",
      sources: [
        {
          slug: "fire-and-blood-book"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "grrm-official"
        }
      ]
    },
    {
      slug: "a-knight-of-the-seven-kingdoms",
      name: "A Knight of the Seven Kingdoms",
      year: "2015",
      medium: "Novella collection",
      order: 2,
      summary: "Three novellas following Ser Duncan the Tall and the boy Aegon Targaryen through Westeros about a century before the main series.",
      body: "A Knight of the Seven Kingdoms collects The Hedge Knight, The Sworn Sword and The Mystery Knight, three novellas set roughly ninety years before A Game of Thrones. Ser Duncan the Tall, a hedge knight of no fortune, takes the boy Egg as his squire after the death of his former master; he does not know that the boy is Aegon, a Targaryen prince travelling in disguise.\n\nThe stories move through tourneys, river feuds and the Blackfyre troubles of the reign of Aerys I, showing the everyday texture of knighthood rather than the great war for the throne. Published separately between 1998 and 2010, they were collected in 2015 with illustrations by Gary Gianni. The collection gives the Atlas its clearest view of the century before the dragons died.",
      sources: [
        {
          slug: "a-knight-of-the-seven-kingdoms"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "grrm-official"
        }
      ]
    },
    {
      slug: "the-world-of-ice-and-fire",
      name: "The World of Ice & Fire",
      year: "2014",
      medium: "Companion history",
      order: 4,
      summary: "A companion history and geography of Westeros and Essos, presented through maesters' accounts and covering places and dynasties the novels only touch.",
      body: "The World of Ice & Fire is a large companion volume written by George R. R. Martin with Elio M. García Jr. and Linda Antonsson. It presents itself as a maester's digest of the histories and geographies of the known world, moving from the Dawn Age and the children of the forest through the Valyrian Freehold and the Seven Kingdoms to the Free Cities and the farther east.\n\nThe book is useful because it prints the traditions the novels only quote in fragments: the legends of the Long Night, the succession of kings, the customs of Dorne and the Iron Islands, and the geography of the lands beyond the Narrow Sea. Like Fire & Blood it is a compilation made by fallible narrators, not a neutral encyclopedia.",
      sources: [
        {
          slug: "the-world-of-ice-and-fire"
        },
        {
          slug: "wikipedia-asoiaf"
        },
        {
          slug: "grrm-official"
        }
      ]
    }
  ],
  sources: [
    {
      slug: "asoiaf-series",
      title: "A Song of Ice and Fire",
      author: "George R. R. Martin",
      kind: "PRIMARY",
      year: "1996–2011",
      publisher: "Bantam Spectra / Voyager",
      note: "Five novels published to date: A Game of Thrones, A Clash of Kings, A Storm of Swords, A Feast for Crows and A Dance with Dragons. The Winds of Winter and A Dream of Spring are announced but unpublished."
    },
    {
      slug: "a-knight-of-the-seven-kingdoms",
      title: "A Knight of the Seven Kingdoms",
      author: "George R. R. Martin",
      kind: "PRIMARY",
      year: "2015",
      publisher: "Bantam / Voyager",
      note: "Collects the three Dunk and Egg novellas, set about a century before the main series."
    },
    {
      slug: "fire-and-blood-book",
      title: "Fire & Blood: A History of House Targaryen",
      author: "George R. R. Martin",
      kind: "PRIMARY",
      year: "2018",
      publisher: "Bantam / HarperVoyager",
      note: "Volume one, covering the Conquest through the reign of Aegon III. Presented as the chronicle of Archmaester Gyldayn."
    },
    {
      slug: "the-world-of-ice-and-fire",
      title: "The World of Ice & Fire",
      author: "George R. R. Martin, Elio M. García Jr. and Linda Antonsson",
      kind: "PRIMARY",
      year: "2014",
      publisher: "Bantam / HarperVoyager",
      note: "A companion geography and history written in the voice of a maester."
    },
    {
      slug: "wikipedia-asoiaf",
      title: "A Song of Ice and Fire",
      kind: "SECONDARY",
      year: "2026",
      publisher: "Wikimedia Foundation",
      url: "https://en.wikipedia.org/wiki/A_Song_of_Ice_and_Fire",
      note: "Publication history and overview checked 27 December 2026.",
      author: "Wikipedia contributors"
    },
    {
      slug: "wikipedia-agot",
      title: "A Game of Thrones",
      kind: "SECONDARY",
      year: "2026",
      publisher: "Wikimedia Foundation",
      url: "https://en.wikipedia.org/wiki/A_Game_of_Thrones",
      note: "The first novel: plot, point-of-view structure and setting. Checked 27 December 2026.",
      author: "Wikipedia contributors"
    },
    {
      slug: "wikipedia-westeros",
      title: "Westeros",
      kind: "REFERENCE",
      year: "2026",
      publisher: "Wikimedia Foundation",
      url: "https://en.wikipedia.org/wiki/Westeros",
      note: "Geography and regional summaries. Checked 27 December 2026.",
      author: "Wikipedia contributors"
    },
    {
      slug: "wikipedia-eddard",
      title: "Eddard Stark",
      kind: "REFERENCE",
      year: "2026",
      publisher: "Wikimedia Foundation",
      url: "https://en.wikipedia.org/wiki/Eddard_Stark",
      note: "Character summary used as a cross-check for the Eddard Stark entry. Checked 27 December 2026.",
      author: "Wikipedia contributors"
    },
    {
      slug: "grrm-official",
      title: "George R. R. Martin — official website",
      author: "George R. R. Martin",
      kind: "SECONDARY",
      publisher: "georgerrmartin.com",
      url: "https://www.georgerrmartin.com/",
      note: "Author's site; used for the status of the series. Checked 27 December 2026.",
      year: "2026"
    }
  ],
  relationships: [
    {
      fromType: "CHARACTER",
      fromSlug: "eddard-stark",
      toType: "LOCATION",
      toSlug: "the-north",
      kind: "ALLEGIANCE",
      label: "Warden of the North",
      description: "Held the North for the crown and answered to the king's peace."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eddard-stark",
      toType: "FACTION",
      toSlug: "house-stark",
      kind: "KINSHIP",
      label: "Head of the house",
      description: "Lord of Winterfell and the ruling Stark of his generation."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eddard-stark",
      toType: "LOCATION",
      toSlug: "kings-landing",
      kind: "RESIDENCE",
      label: "Hand of the King",
      description: "Summoned south by Robert Baratheon to govern at court."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eddard-stark",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Serves the throne",
      description: "Accepted office under Robert without seeking the crown."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eddard-stark",
      toType: "EVENT",
      toSlug: "roberts-rebellion",
      kind: "EVENT_PARTICIPATION",
      label: "Led a rebel army",
      description: "Fought for Robert after Aerys killed his father and brother."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eddard-stark",
      toType: "LOCATION",
      toSlug: "the-vale",
      kind: "RESIDENCE",
      label: "Fostered at the Eyrie",
      description: "Raised by Jon Arryn alongside Robert Baratheon."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eddard-stark",
      toType: "LOCATION",
      toSlug: "winterfell",
      kind: "RESIDENCE",
      label: "Lord of the castle",
      description: "Sat in the high seat of Winterfell until his death."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cersei-lannister",
      toType: "FACTION",
      toSlug: "house-lannister",
      kind: "KINSHIP",
      label: "Daughter of the Rock",
      description: "Born to Tywin and Joanna Lannister at Casterly Rock."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cersei-lannister",
      toType: "LOCATION",
      toSlug: "kings-landing",
      kind: "RESIDENCE",
      label: "Queen at court",
      description: "Married Robert Baratheon and remained in the capital after his death."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cersei-lannister",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Consort and regent",
      description: "Queen consort to Robert and regent for her sons."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cersei-lannister",
      toType: "CHARACTER",
      toSlug: "jaime-lannister",
      kind: "ROMANCE",
      label: "Twin and lover",
      description: "The relationship the realm would call treason if it knew of it.",
      certainty: "DISPUTED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cersei-lannister",
      toType: "CHARACTER",
      toSlug: "tyrion-lannister",
      kind: "CONFLICT",
      label: "Rival sibling",
      description: "Never forgave him for their mother's death in childbirth."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cersei-lannister",
      toType: "EVENT",
      toSlug: "roberts-rebellion",
      kind: "EVENT_PARTICIPATION",
      label: "Married the victor",
      description: "Wed to Robert Baratheon as part of the Lannister settlement."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "tyrion-lannister",
      toType: "FACTION",
      toSlug: "house-lannister",
      kind: "KINSHIP",
      label: "Son of the house",
      description: "A Lannister by birth, though never fully accepted by his father."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "tyrion-lannister",
      toType: "LOCATION",
      toSlug: "kings-landing",
      kind: "RESIDENCE",
      label: "Acts as Hand",
      description: "Served as acting Hand of the King during the War of the Five Kings."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "tyrion-lannister",
      toType: "LOCATION",
      toSlug: "the-vale",
      kind: "CONFLICT",
      label: "Held captive in",
      description: "Taken prisoner by Catelyn Stark and tried at the Eyrie."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "daenerys-targaryen",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "KINSHIP",
      label: "Daughter of the dragon",
      description: "Child of Aerys II and Rhaella, born on Dragonstone during a storm."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "daenerys-targaryen",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Claimant across the sea",
      description: "Asserts the Targaryen claim from Essos while building her own following."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "daenerys-targaryen",
      toType: "LOCATION",
      toSlug: "braavos",
      kind: "RESIDENCE",
      label: "Childhood in exile",
      description: "Lived for years in Braavos with her brother Viserys and Ser Willem Darry."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jon-snow",
      toType: "FACTION",
      toSlug: "the-nights-watch",
      kind: "ALLEGIANCE",
      label: "Sworn brother",
      description: "Took the black and rose to become the Watch's commanding officer."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jon-snow",
      toType: "LOCATION",
      toSlug: "castle-black",
      kind: "RESIDENCE",
      label: "Lord Commander",
      description: "Steward, ranger and eventually Lord Commander at Castle Black."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jon-snow",
      toType: "CHARACTER",
      toSlug: "eddard-stark",
      kind: "KINSHIP",
      label: "Raised as a son",
      description: "Eddard's acknowledged bastard; his parentage is left unresolved in the published books.",
      certainty: "DISPUTED"
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jon-snow",
      toType: "CHARACTER",
      toSlug: "arya-stark",
      kind: "KINSHIP",
      label: "Closest sibling",
      description: "The Stark child he was closest to while growing up at Winterfell."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arya-stark",
      toType: "FACTION",
      toSlug: "house-stark",
      kind: "KINSHIP",
      label: "Daughter of the house",
      description: "Eddard's younger daughter and the most untamed of the Stark children."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arya-stark",
      toType: "LOCATION",
      toSlug: "the-north",
      kind: "ORIGIN",
      label: "Born in the North",
      description: "Raised at Winterfell before travelling south with her father."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arya-stark",
      toType: "LOCATION",
      toSlug: "braavos",
      kind: "RESIDENCE",
      label: "Apprenticed to the Faceless Men",
      description: "Sent to the House of Black and White after leaving Westeros."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jaime-lannister",
      toType: "FACTION",
      toSlug: "house-lannister",
      kind: "KINSHIP",
      label: "Knight of the house",
      description: "Tywin's eldest son and heir, though he joined the Kingsguard instead."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jaime-lannister",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Lord Commander of the Kingsguard",
      description: "Later restored to command of the royal bodyguard."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jaime-lannister",
      toType: "EVENT",
      toSlug: "roberts-rebellion",
      kind: "EVENT_PARTICIPATION",
      label: "Killed the king he guarded",
      description: "Slew Aerys II as the Lannister army sacked King's Landing."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "jaime-lannister",
      toType: "CHARACTER",
      toSlug: "brienne-of-tarth",
      kind: "ALLIANCE",
      label: "Travelling companion",
      description: "Bound for King's Landing under her escort after the loss of his hand."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "brienne-of-tarth",
      toType: "CHARACTER",
      toSlug: "jaime-lannister",
      kind: "GUIDANCE",
      label: "Sworn escort",
      description: "Swore to Catelyn Stark to deliver him to King's Landing."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "brienne-of-tarth",
      toType: "FACTION",
      toSlug: "house-baratheon",
      kind: "ALLEGIANCE",
      label: "Sworn to Renly Baratheon",
      description: "Won a place in Renly's Rainbow Guard before his death."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "stannis-baratheon",
      toType: "FACTION",
      toSlug: "house-baratheon",
      kind: "KINSHIP",
      label: "Head of the house",
      description: "Robert's elder surviving brother and the family's legal heir."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "stannis-baratheon",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Claims by law",
      description: "Argued that Cersei's children were bastards, making him the rightful king."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "stannis-baratheon",
      toType: "EVENT",
      toSlug: "roberts-rebellion",
      kind: "EVENT_PARTICIPATION",
      label: "Held Dragonstone for Robert",
      description: "Kept the Targaryen island stronghold through the siege."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "stannis-baratheon",
      toType: "LOCATION",
      toSlug: "kings-landing",
      kind: "CONFLICT",
      label: "Denied his claim there",
      description: "His attempt to take the capital was broken at the Blackwater."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "petyr-baelish",
      toType: "LOCATION",
      toSlug: "the-vale",
      kind: "ALLEGIANCE",
      label: "Lord Protector of the Vale",
      description: "Took charge of the Vale for Lysa Arryn's son after her death."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "petyr-baelish",
      toType: "LOCATION",
      toSlug: "the-riverlands",
      kind: "RESIDENCE",
      label: "Fostered in the Riverlands",
      description: "Brought up at Riverrun by Hoster Tully."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "petyr-baelish",
      toType: "LOCATION",
      toSlug: "kings-landing",
      kind: "RESIDENCE",
      label: "Master of Coin",
      description: "Kept the crown's finances and a great many secrets."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "petyr-baelish",
      toType: "CHARACTER",
      toSlug: "eddard-stark",
      kind: "CONFLICT",
      label: "Betrayed at court",
      description: "Promised the City Watch to Stark and delivered it to Cersei."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-stark",
      toType: "LOCATION",
      toSlug: "winterfell",
      kind: "RESIDENCE",
      label: "Seat of the house",
      description: "The ancient seat of the Kings of Winter and later the Lords of Winterfell."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-stark",
      toType: "LOCATION",
      toSlug: "the-north",
      kind: "ALLEGIANCE",
      label: "Ruling house",
      description: "Lords Paramount of the North under the Targaryens and the throne."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-stark",
      toType: "LOCATION",
      toSlug: "riverrun",
      kind: "ALLIANCE",
      label: "Allied by marriage",
      description: "Catelyn Tully married Eddard Stark at the outset of Robert's Rebellion."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-lannister",
      toType: "LOCATION",
      toSlug: "kings-landing",
      kind: "ALLEGIANCE",
      label: "Holds the court",
      description: "Cersei's regency and Jaime's Kingsguard give the house the capital."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-targaryen",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Former ruling dynasty",
      description: "Made the throne and held it for nearly three centuries."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-baratheon",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Holds the throne",
      description: "Robert's rebellion put a Baratheon on the Iron Throne."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-greyjoy",
      toType: "LOCATION",
      toSlug: "the-iron-islands",
      kind: "ALLEGIANCE",
      label: "Ruling house",
      description: "Lords of the Iron Islands from the seat at Pyke."
    },
    {
      fromType: "FACTION",
      fromSlug: "house-greyjoy",
      toType: "LOCATION",
      toSlug: "the-north",
      kind: "CONFLICT",
      label: "Raids the coast",
      description: "Balon Greyjoy's second rebellion attacks the northern coast."
    },
    {
      fromType: "FACTION",
      fromSlug: "the-nights-watch",
      toType: "LOCATION",
      toSlug: "castle-black",
      kind: "RESIDENCE",
      label: "Headquarters at",
      description: "The only castle on the Wall still fully garrisoned."
    },
    {
      fromType: "FACTION",
      fromSlug: "the-nights-watch",
      toType: "LOCATION",
      toSlug: "the-north",
      kind: "ALLEGIANCE",
      label: "Guards the northern border",
      description: "Sworn to hold the Wall whether or not the North remembers it."
    },
    {
      fromType: "EVENT",
      fromSlug: "roberts-rebellion",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "CONFLICT",
      label: "Overthrew the dynasty",
      description: "Robert's victory at the Trident ended three hundred years of dragon rule."
    },
    {
      fromType: "EVENT",
      fromSlug: "roberts-rebellion",
      toType: "CHARACTER",
      toSlug: "eddard-stark",
      kind: "EVENT_PARTICIPATION",
      label: "Shared the command",
      description: "Eddard and Robert led the rebel host together."
    },
    {
      fromType: "EVENT",
      fromSlug: "aegons-conquest",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "EVENT_PARTICIPATION",
      label: "Made the Conquest",
      description: "Aegon and his sisters took six of the Seven Kingdoms."
    },
    {
      fromType: "EVENT",
      fromSlug: "aegons-conquest",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "EVENT_PARTICIPATION",
      label: "Forged from swords",
      description: "Aegon melted the blades of his defeated enemies into a throne."
    },
    {
      fromType: "EVENT",
      fromSlug: "dance-of-the-dragons",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "CONFLICT",
      label: "Split the dynasty",
      description: "Rhaenyra's and Aegon II's factions tore the family and the dragons apart."
    },
    {
      fromType: "EVENT",
      fromSlug: "red-wedding",
      toType: "FACTION",
      toSlug: "house-stark",
      kind: "CONFLICT",
      label: "Broke guest right",
      description: "The Freys and Boltons killed Robb Stark and his host under their own roof."
    },
    {
      fromType: "EVENT",
      fromSlug: "red-wedding",
      toType: "FACTION",
      toSlug: "house-lannister",
      kind: "ALLIANCE",
      label: "Planned with Lannister blessing",
      description: "The massacre was arranged with Roose Bolton and had Lannister approval."
    },
    {
      fromType: "EVENT",
      fromSlug: "war-of-the-five-kings",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "CONFLICT",
      label: "Fought over the throne",
      description: "Five claimants sought the seat and the authority it represented."
    },
    {
      fromType: "EVENT",
      fromSlug: "doom-of-valyria",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "OTHER",
      label: "Spared the Targaryens",
      description: "The family had already settled on Dragonstone when the peninsula broke."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "the-iron-throne",
      toType: "LOCATION",
      toSlug: "kings-landing",
      kind: "RESIDENCE",
      label: "Stands in the Red Keep",
      description: "The throne sits in the great hall of the Red Keep above the city."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "valyrian-steel",
      toType: "EVENT",
      toSlug: "doom-of-valyria",
      kind: "OTHER",
      label: "Older than the Doom",
      description: "The craft died with Valyria; the blades outlasted it."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "valyrian-steel",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "ALLEGIANCE",
      label: "Carried west by the dragonlords",
      description: "Blades such as Blackfyre and Dark Sister came from Valyria with the Targaryens."
    },
    {
      fromType: "SPECIES",
      fromSlug: "the-others",
      toType: "LOCATION",
      toSlug: "the-north",
      kind: "OTHER",
      label: "Threat from beyond the Wall",
      description: "The old enemy of the Long Night returns at the start of the novels."
    },
    {
      fromType: "SPECIES",
      fromSlug: "the-others",
      toType: "FACTION",
      toSlug: "the-nights-watch",
      kind: "CONFLICT",
      label: "Enemy of the Watch",
      description: "The Watch's oldest and least believed purpose is to stand against them."
    },
    {
      fromType: "SPECIES",
      fromSlug: "children-of-the-forest",
      toType: "LOCATION",
      toSlug: "the-north",
      kind: "ORIGIN",
      label: "First dwellers of the wood",
      description: "They held the woods before the First Men crossed the Arm of Dorne.",
      certainty: "APPROXIMATE"
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-vale",
      toType: "CHARACTER",
      toSlug: "petyr-baelish",
      kind: "ALLEGIANCE",
      label: "Ruled by its Lord Protector",
      description: "Governs the Vale on behalf of Lysa Arryn's son."
    },
    {
      fromType: "LOCATION",
      fromSlug: "braavos",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "ALLEGIANCE",
      label: "Bank lends to the crown",
      description: "The Iron Bank's loans to the throne make Braavos a power in Westerosi succession politics."
    },
    {
      fromType: "LOCATION",
      fromSlug: "dorne",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "CONFLICT",
      label: "Resisted Targaryen rule",
      description: "Dorne was never conquered by Aegon's dragons and joined the realm by marriage."
    },
    {
      fromType: "STORY",
      fromSlug: "a-song-of-ice-and-fire",
      toType: "ARTIFACT",
      toSlug: "the-iron-throne",
      kind: "OTHER",
      label: "Chronicles the struggle for",
      description: "The main sequence turns on who holds the throne and for how long."
    },
    {
      fromType: "STORY",
      fromSlug: "fire-and-blood",
      toType: "FACTION",
      toSlug: "house-targaryen",
      kind: "OTHER",
      label: "Records the dynasty's reign",
      description: "The chronicle covers the first century of Targaryen rule."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "coming-of-the-first-men",
      toType: "ERA",
      toSlug: "dawn-age",
      kind: "OTHER",
      label: "Belongs to the Dawn Age",
      description: "The crossing from Essos ends the long stillness of the Dawn Age."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-long-night",
      toType: "ERA",
      toSlug: "age-of-heroes",
      kind: "OTHER",
      label: "The trial of the Age of Heroes",
      description: "The Long Night falls within the age of the First Men's kingdoms."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "the-andal-invasion",
      toType: "ERA",
      toSlug: "andals-and-rhoynar",
      kind: "OTHER",
      label: "Opens the Andal age",
      description: "The Andals' arrival begins the long migration era."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "aegons-conquest",
      toType: "ERA",
      toSlug: "targaryen-dynasty",
      kind: "OTHER",
      label: "Founds the Targaryen dynasty",
      description: "Aegon's landing and the Field of Fire begin the Targaryen century."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "war-of-the-five-kings",
      toType: "ERA",
      toSlug: "the-war-of-the-five-kings",
      kind: "OTHER",
      label: "Names the final era",
      description: "The war after Robert's death gives the last era its name."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "FACTION",
      fromSlug: "the-nights-watch",
      toType: "EVENT",
      toSlug: "the-long-night",
      kind: "ORIGIN",
      label: "Raises the Wall after the Long Night",
      description: "The Watch and the Wall are placed in the aftermath of the first coming of the Others."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "LOCATION",
      fromSlug: "the-vale",
      toType: "EVENT",
      toSlug: "the-andal-invasion",
      kind: "EVENT_PARTICIPATION",
      label: "Landing place of the Andals",
      description: "The Andals first came ashore in the Vale before spreading through the south."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "LOCATION",
      fromSlug: "dorne",
      toType: "EVENT",
      toSlug: "nymerias-arrival",
      kind: "EVENT_PARTICIPATION",
      label: "Nymeria's ships reach Dorne",
      description: "The Rhoynar survivors land on the Dornish coast and burn their fleet."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "FACTION",
      fromSlug: "the-nights-watch",
      toType: "ARTIFACT",
      toSlug: "dragonglass",
      kind: "ALLEGIANCE",
      label: "Arms itself with dragonglass",
      description: "The Watch gathers obsidian blades and daggers from old caches against the dead."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "daenerys-targaryen",
      toType: "ARTIFACT",
      toSlug: "dragon-eggs",
      kind: "ALLEGIANCE",
      label: "Hatches the dragon eggs",
      description: "Daenerys walks into Drogo's pyre with the three eggs and emerges with living dragons."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "war-of-the-five-kings",
      toType: "ARTIFACT",
      toSlug: "wildfire",
      kind: "EVENT_PARTICIPATION",
      label: "Wildfire burns on the Blackwater",
      description: "The defenders of King's Landing use the pyromancers' green fire against Stannis's fleet."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "daenerys-targaryen",
      toType: "SPECIES",
      toSlug: "dragons",
      kind: "ALLEGIANCE",
      label: "Mother of dragons",
      description: "Her three hatchlings are the first living dragons seen in the world for generations."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "arya-stark",
      toType: "SPECIES",
      toSlug: "direwolves",
      kind: "ALLEGIANCE",
      label: "Bonded to Nymeria",
      description: "Her direwolf Nymeria runs wild in the Riverlands after Arya drives her off to save her from the queen."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "jon-snow",
      toType: "SPECIES",
      toSlug: "giants",
      kind: "ALLEGIANCE",
      label: "Lets the free folk and giants through",
      description: "Jon allows a party of free folk, including the giant Wun Wun, to pass south of the Wall."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "a-knight-of-the-seven-kingdoms",
      toType: "ERA",
      toSlug: "targaryen-dynasty",
      kind: "OTHER",
      label: "Set in the Targaryen dynasty",
      description: "Dunk and Egg travel Westeros about ninety years before A Game of Thrones, under Aerys I."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "the-world-of-ice-and-fire",
      toType: "EVENT",
      toSlug: "the-long-night",
      kind: "OTHER",
      label: "Records the Long Night",
      description: "The companion history prints the northern tradition of the Long Night and the Watch's founding."
    }
  ]
};
