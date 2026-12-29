import type { SeedUniverse } from "./types";

export const harryPotter: SeedUniverse = {
  slug: "harry-potter",
  title: "Harry Potter",
  author: "J. K. Rowling",
  tagline: "Seven school years, two wars, and a hidden Britain where magic runs beside the ordinary world.",
  editionLabel: "VOL. III",
  ordinal: 3,
  themeKey: "harry-potter",
  overviewTitle: "Wizarding Britain",
  overview: "Harry Potter is a seven-volume series about a boy who learns on his eleventh birthday that he is a wizard, and about the hidden Britain he enters: a country of boarding schools, ministries, shops and prisons that runs alongside the ordinary one. J. K. Rowling published the first book, Harry Potter and the Philosopher's Stone, in 1997, and the seventh, Harry Potter and the Deathly Hallows, in 2007. Each volume follows roughly one school year at Hogwarts, so the series grows from a first-year puzzle plot into a war fought across the country.\n\nThe map in this volume covers Wizarding Britain. Hogwarts and its grounds sit in the north, with Hogsmeade just outside the walls, the Forbidden Forest to the east of the castle and the Room of Requirement inside it. London holds Diagon Alley and the Ministry of Magic, and south of the city is the Muggle street where Harry grows up. The Weasley house lies to the west, Godric's Hollow to the south-west, and Azkaban on an island off the northern coast. The positions are schematic: the atlas shows which places belong together, not a surveyed coastline.\n\nThree kinds of institution shape the stories. Hogwarts School of Witchcraft and Wizardry is divided into four houses named for its founders, Gryffindor, Slytherin, Ravenclaw and Hufflepuff, and its pupils and teachers supply most of the cast. The Ministry of Magic writes the rules, runs Azkaban and, in the second war, is infiltrated and then seized by Voldemort's followers. The two secret societies are the Order of the Phoenix, founded by Albus Dumbledore to oppose Voldemort in the first war and rebuilt in 1995, and the Death Eaters, Voldemort's inner circle, recruited from families who believe magical descent determines a person's worth. The books take blood politics seriously: house-elves, centaurs and Muggle-born witches and wizards are treated differently by wizards, and the stories test those attitudes rather than simply naming them.\n\nFive eras anchor the chronology. The Founders' era is placed around the year 990, when Hogwarts was founded; the date is approximate. The Statute of Secrecy era is dated 1689 to 1692, also outside the novels' narration. The First Wizarding War runs from roughly 1970 to 1981 and ends when Voldemort's curse rebounds on the infant Harry at Godric's Hollow on 31 October 1981. The Interwar Years cover the uneasy peace that follows, through Harry's first school years. The Second Wizarding War runs from Voldemort's restored body in June 1995 to his defeat at the Battle of Hogwarts on 2 May 1998.\n\nDeath is the series' recurring subject. The Philosopher's Stone offers endless life, the Elder Wand offers unbeatable power, and Voldemort's Horcruxes divide his soul to avoid dying. The books measure those bargains against loyalty, grief and the willingness to face loss, and they ask children to choose what they owe the dead, the living and themselves. This volume follows the novels' own dates and marks the older, supplementary chronology as approximate.",
  timelineNote: "Dates given in the seven novels are treated as established. Earlier or supplementary dates, including the founding of Hogwarts (c. 990), the International Statute of Wizarding Secrecy (1689–1692) and the start of the First Wizarding War (c. 1970), are approximate; the founder and Statute events carry APPROXIMATE certainty. Character birth dates not stated in the novels come from the author's supplementary chronology and are reference only.",
  primaryWorks: [
    "Harry Potter and the Philosopher's Stone (1997)",
    "Harry Potter and the Chamber of Secrets (1998)",
    "Harry Potter and the Prisoner of Azkaban (1999)",
    "Harry Potter and the Goblet of Fire (2000)",
    "Harry Potter and the Order of the Phoenix (2003)",
    "Harry Potter and the Half-Blood Prince (2005)",
    "Harry Potter and the Deathly Hallows (2007)"
  ],
  map: {
    slug: "wizarding-britain",
    name: "Wizarding Britain: Hogwarts and the south",
    caption: "A schematic map of wizarding Britain: London's hidden streets, the Burrow and Godric's Hollow in the south and west, and the Hogwarts cluster in the north, with Azkaban on its island beyond the coast.",
    summary: "Schematic, not surveyed: the London sites sit close together at this zoom, and the Hogwarts sites are packed inside the school grounds. Terrain labels mark the Highlands, the Thames, the Black Lake and the school grounds; the point markers link to the ten locations in this volume. Zoom in to separate the markers around the castle and Diagon Alley.",
    centerLon: 0,
    centerLat: 0,
    zoom: 2,
    features: [
      {
        name: "The Great Hall",
        kind: "SPECIAL",
        locationSlug: "great-hall",
        sortOrder: 19,
        geometry: {
          type: "Point",
          coordinates: [
            -4.2,
            22.6
          ]
        },
        properties: {
          label: "The Great Hall",
          labelLon: -4.2,
          labelLat: 22.6
        }
      },
      {
        name: "The Chamber of Secrets",
        kind: "SPECIAL",
        locationSlug: "chamber-of-secrets",
        sortOrder: 20,
        geometry: {
          type: "Point",
          coordinates: [
            -1.4,
            20.6
          ]
        },
        properties: {
          label: "The Chamber of Secrets",
          labelLon: -1.4,
          labelLat: 20.6
        }
      },
      {
        name: "The Black Lake",
        kind: "SPECIAL",
        locationSlug: "black-lake",
        sortOrder: 21,
        geometry: {
          type: "Point",
          coordinates: [
            -4.4,
            20.4
          ]
        },
        properties: {
          label: "The Black Lake",
          labelLon: -4.4,
          labelLat: 20.4
        }
      },
      {
        name: "The Quidditch Pitch",
        kind: "SPECIAL",
        locationSlug: "quidditch-pitch",
        sortOrder: 22,
        geometry: {
          type: "Point",
          coordinates: [
            -7.2,
            20.2
          ]
        },
        properties: {
          label: "The Quidditch Pitch",
          labelLon: -7.2,
          labelLat: 20.2
        }
      },
      {
        name: "Hagrid's Hut",
        kind: "SPECIAL",
        locationSlug: "hagrids-hut",
        sortOrder: 23,
        geometry: {
          type: "Point",
          coordinates: [
            -0.2,
            23.4
          ]
        },
        properties: {
          label: "Hagrid's Hut",
          labelLon: -0.2,
          labelLat: 23.4
        }
      },
      {
        name: "The Three Broomsticks",
        kind: "SPECIAL",
        locationSlug: "three-broomsticks",
        sortOrder: 24,
        geometry: {
          type: "Point",
          coordinates: [
            -6.8,
            24.3
          ]
        },
        properties: {
          label: "The Three Broomsticks",
          labelLon: -6.8,
          labelLat: 24.3
        }
      },
      {
        name: "Honeydukes",
        kind: "SPECIAL",
        locationSlug: "honeydukes",
        sortOrder: 25,
        geometry: {
          type: "Point",
          coordinates: [
            -5.2,
            24.4
          ]
        },
        properties: {
          label: "Honeydukes",
          labelLon: -5.2,
          labelLat: 24.4
        }
      },
      {
        name: "The Shrieking Shack",
        kind: "SPECIAL",
        locationSlug: "shrieking-shack",
        sortOrder: 26,
        geometry: {
          type: "Point",
          coordinates: [
            -8.6,
            21.4
          ]
        },
        properties: {
          label: "The Shrieking Shack",
          labelLon: -8.6,
          labelLat: 21.4
        }
      },
      {
        name: "The Hog's Head",
        kind: "SPECIAL",
        locationSlug: "hogs-head",
        sortOrder: 27,
        geometry: {
          type: "Point",
          coordinates: [
            -5.4,
            22.2
          ]
        },
        properties: {
          label: "The Hog's Head",
          labelLon: -5.4,
          labelLat: 22.2
        }
      },
      {
        name: "Gringotts",
        kind: "SPECIAL",
        locationSlug: "gringotts",
        sortOrder: 28,
        geometry: {
          type: "Point",
          coordinates: [
            9.2,
            2.6
          ]
        },
        properties: {
          label: "Gringotts",
          labelLon: 9.2,
          labelLat: 2.6
        }
      },
      {
        name: "Ollivanders",
        kind: "SPECIAL",
        locationSlug: "ollivanders",
        sortOrder: 29,
        geometry: {
          type: "Point",
          coordinates: [
            10.8,
            2.9
          ]
        },
        properties: {
          label: "Ollivanders",
          labelLon: 10.8,
          labelLat: 2.9
        }
      },
      {
        name: "The Leaky Cauldron",
        kind: "SPECIAL",
        locationSlug: "leaky-cauldron",
        sortOrder: 30,
        geometry: {
          type: "Point",
          coordinates: [
            9.4,
            1.2
          ]
        },
        properties: {
          label: "The Leaky Cauldron",
          labelLon: 9.4,
          labelLat: 1.2
        }
      },
      {
        name: "Knockturn Alley",
        kind: "SPECIAL",
        locationSlug: "knockturn-alley",
        sortOrder: 31,
        geometry: {
          type: "Point",
          coordinates: [
            11.2,
            1.6
          ]
        },
        properties: {
          label: "Knockturn Alley",
          labelLon: 11.2,
          labelLat: 1.6
        }
      },
      {
        name: "The Department of Mysteries",
        kind: "SPECIAL",
        locationSlug: "department-of-mysteries",
        sortOrder: 32,
        geometry: {
          type: "Point",
          coordinates: [
            10.4,
            0.4
          ]
        },
        properties: {
          label: "The Department of Mysteries",
          labelLon: 10.4,
          labelLat: 0.4
        }
      },
      {
        name: "12 Grimmauld Place",
        kind: "SPECIAL",
        locationSlug: "grimmauld-place",
        sortOrder: 33,
        geometry: {
          type: "Point",
          coordinates: [
            13.2,
            1.4
          ]
        },
        properties: {
          label: "12 Grimmauld Place",
          labelLon: 13.2,
          labelLat: 1.4
        }
      },
      {
        name: "Malfoy Manor",
        kind: "SPECIAL",
        locationSlug: "malfoy-manor",
        sortOrder: 34,
        geometry: {
          type: "Point",
          coordinates: [
            -12.5,
            8.5
          ]
        },
        properties: {
          label: "Malfoy Manor",
          labelLon: -12.5,
          labelLat: 8.5
        }
      },
      {
        name: "Shell Cottage",
        kind: "SPECIAL",
        locationSlug: "shell-cottage",
        sortOrder: 35,
        geometry: {
          type: "Point",
          coordinates: [
            -19,
            -6.5
          ]
        },
        properties: {
          label: "Shell Cottage",
          labelLon: -19,
          labelLat: -6.5
        }
      },
      {
        name: "Spinner's End",
        kind: "SPECIAL",
        locationSlug: "spinners-end",
        sortOrder: 36,
        geometry: {
          type: "Point",
          coordinates: [
            -10.5,
            13.5
          ]
        },
        properties: {
          label: "Spinner's End",
          labelLon: -10.5,
          labelLat: 13.5
        }
      },
      {
        name: "Little Hangleton",
        kind: "SPECIAL",
        locationSlug: "little-hangleton",
        sortOrder: 37,
        geometry: {
          type: "Point",
          coordinates: [
            -17.5,
            9.5
          ]
        },
        properties: {
          label: "Little Hangleton",
          labelLon: -17.5,
          labelLat: 9.5
        }
      },
      {
        name: "The Riddle House",
        kind: "SPECIAL",
        locationSlug: "riddle-house",
        sortOrder: 38,
        geometry: {
          type: "Point",
          coordinates: [
            -16.6,
            10.4
          ]
        },
        properties: {
          label: "The Riddle House",
          labelLon: -16.6,
          labelLat: 10.4
        }
      },
      {
        name: "King's Cross Station",
        kind: "SPECIAL",
        locationSlug: "kings-cross",
        sortOrder: 39,
        geometry: {
          type: "Point",
          coordinates: [
            12.4,
            3.6
          ]
        },
        properties: {
          label: "King's Cross",
          labelLon: 12.4,
          labelLat: 3.6
        }
      },
      {
        name: "Britain",
        kind: "LAND",
        sortOrder: 0,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -24,
                -18
              ],
              [
                -10,
                -18
              ],
              [
                -4,
                -15
              ],
              [
                5,
                -16
              ],
              [
                14,
                -11
              ],
              [
                16,
                -2
              ],
              [
                15,
                8
              ],
              [
                13,
                18
              ],
              [
                10,
                26
              ],
              [
                5,
                31
              ],
              [
                0,
                32
              ],
              [
                -6,
                31
              ],
              [
                -13,
                29
              ],
              [
                -19,
                24
              ],
              [
                -23,
                14
              ],
              [
                -24,
                2
              ],
              [
                -24,
                -18
              ]
            ]
          ]
        }
      },
      {
        name: "The Highlands",
        kind: "MOUNTAIN_RANGE",
        sortOrder: 1,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -18,
              26.5
            ],
            [
              -12,
              29.5
            ],
            [
              -5,
              30.5
            ],
            [
              1,
              28.5
            ]
          ]
        },
        properties: {
          label: "The Highlands",
          labelLon: -10,
          labelLat: 31.4
        }
      },
      {
        name: "The Thames",
        kind: "RIVER",
        sortOrder: 2,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              4,
              3.6
            ],
            [
              7,
              2.8
            ],
            [
              10,
              2.2
            ],
            [
              13,
              1.6
            ],
            [
              16,
              0.8
            ]
          ]
        },
        properties: {
          label: "Thames",
          labelLon: 15.2,
          labelLat: 0.2
        }
      },
      {
        name: "Hogwarts Express route",
        kind: "ROUTE",
        sortOrder: 3,
        geometry: {
          type: "LineString",
          coordinates: [
            [
              10.9,
              2.7
            ],
            [
              7,
              6
            ],
            [
              2,
              10
            ],
            [
              -2.5,
              14
            ],
            [
              -5.5,
              18
            ],
            [
              -7.5,
              21
            ],
            [
              -6,
              23.5
            ]
          ]
        },
        properties: {
          label: "Hogwarts Express",
          labelLon: -2.2,
          labelLat: 15.5
        }
      },
      {
        name: "Hogwarts grounds and Forbidden Forest",
        kind: "REGION",
        sortOrder: 4,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -5,
                19.5
              ],
              [
                3.5,
                19.5
              ],
              [
                3.5,
                26
              ],
              [
                -1,
                26
              ],
              [
                -4.5,
                25
              ],
              [
                -5,
                22
              ],
              [
                -5,
                19.5
              ]
            ]
          ]
        },
        properties: {
          label: "School grounds",
          labelLon: -0.8,
          labelLat: 26.9
        }
      },
      {
        name: "Forbidden Forest",
        kind: "FOREST",
        locationSlug: "forbidden-forest",
        sortOrder: 5,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -0.5,
                20.5
              ],
              [
                2.8,
                20.5
              ],
              [
                2.8,
                24
              ],
              [
                -0.6,
                24
              ],
              [
                -0.5,
                20.5
              ]
            ]
          ]
        }
      },
      {
        name: "The Black Lake",
        kind: "SPECIAL",
        sortOrder: 6,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -4.9,
                20.5
              ],
              [
                -3.4,
                20.5
              ],
              [
                -3.4,
                21.2
              ],
              [
                -4.9,
                21.2
              ],
              [
                -4.9,
                20.5
              ]
            ]
          ]
        },
        properties: {
          label: "Black Lake",
          labelLon: -4.15,
          labelLat: 20.1
        }
      },
      {
        name: "Azkaban islet",
        kind: "ISLAND",
        sortOrder: 7,
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                0.3,
                32.1
              ],
              [
                3.9,
                32.2
              ],
              [
                4,
                33.6
              ],
              [
                0.2,
                33.8
              ],
              [
                0.3,
                32.1
              ]
            ]
          ]
        }
      },
      {
        name: "Platform Nine and Three-Quarters",
        kind: "SPECIAL",
        locationSlug: "platform-nine-and-three-quarters",
        sortOrder: 8,
        geometry: {
          type: "Point",
          coordinates: [
            11.6,
            3.2
          ]
        },
        properties: {
          label: "Platform 9¾",
          labelLon: 12.1,
          labelLat: 3.5
        }
      },
      {
        name: "Hogwarts",
        kind: "SPECIAL",
        locationSlug: "hogwarts",
        sortOrder: 9,
        geometry: {
          type: "Point",
          coordinates: [
            -3,
            22
          ]
        },
        properties: {
          label: "Hogwarts",
          labelLon: -3,
          labelLat: 22
        }
      },
      {
        name: "Hogsmeade",
        kind: "SPECIAL",
        locationSlug: "hogsmeade",
        sortOrder: 10,
        geometry: {
          type: "Point",
          coordinates: [
            -6,
            23.5
          ]
        },
        properties: {
          label: "Hogsmeade",
          labelLon: -6,
          labelLat: 23.5
        }
      },
      {
        name: "Diagon Alley",
        kind: "SPECIAL",
        locationSlug: "diagon-alley",
        sortOrder: 11,
        geometry: {
          type: "Point",
          coordinates: [
            10,
            2
          ]
        },
        properties: {
          label: "Diagon Alley",
          labelLon: 10,
          labelLat: 2
        }
      },
      {
        name: "The Ministry of Magic",
        kind: "SPECIAL",
        locationSlug: "ministry-of-magic",
        sortOrder: 12,
        geometry: {
          type: "Point",
          coordinates: [
            10.8,
            1.2
          ]
        },
        properties: {
          label: "The Ministry of Magic",
          labelLon: 10.8,
          labelLat: 1.2
        }
      },
      {
        name: "Privet Drive",
        kind: "SPECIAL",
        locationSlug: "privet-drive",
        sortOrder: 13,
        geometry: {
          type: "Point",
          coordinates: [
            12,
            -4
          ]
        },
        properties: {
          label: "Privet Drive",
          labelLon: 12,
          labelLat: -4
        }
      },
      {
        name: "The Burrow",
        kind: "SPECIAL",
        locationSlug: "the-burrow",
        sortOrder: 14,
        geometry: {
          type: "Point",
          coordinates: [
            -8,
            4
          ]
        },
        properties: {
          label: "The Burrow",
          labelLon: -8,
          labelLat: 4
        }
      },
      {
        name: "Godric's Hollow",
        kind: "SPECIAL",
        locationSlug: "godrics-hollow",
        sortOrder: 15,
        geometry: {
          type: "Point",
          coordinates: [
            -14,
            -2
          ]
        },
        properties: {
          label: "Godric's Hollow",
          labelLon: -14,
          labelLat: -2
        }
      },
      {
        name: "Azkaban",
        kind: "SPECIAL",
        locationSlug: "azkaban",
        sortOrder: 16,
        geometry: {
          type: "Point",
          coordinates: [
            2,
            33
          ]
        },
        properties: {
          label: "Azkaban",
          labelLon: 2,
          labelLat: 33
        }
      },
      {
        name: "Forbidden Forest",
        kind: "SPECIAL",
        locationSlug: "forbidden-forest",
        sortOrder: 17,
        geometry: {
          type: "Point",
          coordinates: [
            1,
            22
          ]
        },
        properties: {
          label: "The Forbidden Forest",
          labelLon: 1,
          labelLat: 22
        }
      },
      {
        name: "The Room of Requirement",
        kind: "SPECIAL",
        locationSlug: "room-of-requirement",
        sortOrder: 18,
        geometry: {
          type: "Point",
          coordinates: [
            -2.4,
            21.4
          ]
        },
        properties: {
          label: "The Room of Requirement",
          labelLon: -2.4,
          labelLat: 21.4
        }
      }
    ]
  },
  eras: [
    {
      slug: "founders-era",
      name: "The Founders' Era",
      summary: "The age of Hogwarts' four founders, when the castle was built and the houses and their values established.",
      startLabel: "c. 990",
      order: 1,
      body: "The Founders' era belongs to the four witches and wizards credited with building Hogwarts: Godric Gryffindor, Salazar Slytherin, Rowena Ravenclaw and Helga Hufflepuff. The school was founded around the year 990, a date the novels leave approximate. The founders taught together, divided the students into four houses endowed with the qualities each founder prized, and left a Sorting Hat enchanted to choose in their place. Gryffindor's sword and the other founder relics date from their time.\n\nThe era ends in disagreement. Salazar Slytherin left the school over the admission of Muggle-born students and built the Chamber of Secrets before he went, setting a basilisk inside it to purge the school of those he considered unworthy. The other three founders searched for the Chamber and never found it. The legend of the Heir of Slytherin, and the founder relics that recur through the series, are this era's legacy.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "hp-lexicon"
        },
        {
          slug: "wikipedia-hogwarts"
        }
      ],
      endLabel: "c. 1000"
    },
    {
      slug: "statute-of-secrecy-era",
      name: "The Statute of Secrecy",
      summary: "The age of the International Statute of Wizarding Secrecy, when wizardkind withdrew from Muggle sight and the two worlds were formally separated.",
      startLabel: "1689",
      endLabel: "1692",
      order: 2,
      body: "The International Statute of Wizarding Secrecy is the law that hides the wizarding world from Muggles; it names the era in which it was enacted. The dates commonly given are 1689 to 1692; the seven novels mention the Statute but do not narrate its passage, so the chronology is approximate. The Statute placed magical Britain under a policy of concealment: wizards and witches were to keep their magic from Muggle eyes, magical dwellings were hidden, and the Ministry of Magic enforced secrecy through memory charms and cover stories.\n\nThe law shapes every institution in the books. Hogwarts hides behind enchantments, Diagon Alley behind a wall, the Ministry beneath London, and wizards wear Muggle clothes and make excuses when they travel among ordinary people. Breaches of secrecy, such as underage magic in front of Muggles or a flying car seen in daylight, draw the Ministry's attention and serious penalties.",
      sources: [
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        },
        {
          slug: "wikipedia-harry-potter"
        }
      ]
    },
    {
      slug: "the-riddle-years",
      name: "The Riddle Years",
      order: 3,
      startLabel: "c. 1938",
      endLabel: "1945",
      summary: "The decade in which Tom Riddle left Hogwarts with followers, and Dumbledore ended Grindelwald's war.",
      body: "While Europe moved toward war, wizarding Britain lived through the years in which Tom Riddle grew from an orphan at Wool's Orphanage into the most promising student Slytherin had seen in a generation. He opened the Chamber of Secrets in 1943 and left Hogwarts two years later with followers already bound to him. In the same decade Albus Dumbledore defeated Gellert Grindelwald in 1945 and became a figure the wizarding world could not ignore.\n\nThe novels know these years mainly through Dumbledore's pensieve memories, not as a continuous history. They establish the opening of the Chamber and Myrtle Warren's death, the first Horcrux and Riddle's later disappearance into the wider world. The Atlas sets the two careers side by side without making them a single story: the war against Grindelwald is Dumbledore's exercise in restraint, while Riddle's rise belongs to a darker education.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "first-wizarding-war",
      name: "The First Wizarding War",
      summary: "The war Voldemort's rise set off in the 1970s, fought by the Order of the Phoenix and ended at Godric's Hollow in 1981.",
      startLabel: "c. 1970",
      endLabel: "1981",
      order: 4,
      body: "The First Wizarding War is the period of open conflict between Voldemort's followers and the rest of wizarding Britain, usually dated from about 1970 to 1981. Voldemort built the Death Eaters into a private army, and the Ministry bent under fear, infiltration and officials under the Imperius Curse. Dumbledore formed the Order of the Phoenix to oppose him; its members included James and Lily Potter, Sirius Black, Remus Lupin and Peter Pettigrew, and many of them were killed, tortured or driven into hiding.\n\nThe war ended without a treaty. On 31 October 1981 Voldemort went to Godric's Hollow to kill the Potters; his curse rebounded on the infant Harry and destroyed his body. The Death Eaters collapsed, and several claimed they had acted under the Imperius Curse to escape Azkaban. The Order's survivors scattered. The peace lasted more than a decade, until Voldemort's return in 1995.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "wikipedia-harry-potter"
        }
      ]
    },
    {
      slug: "interwar-years",
      name: "The Interwar Years",
      summary: "The uneasy years between the fall of Voldemort in 1981 and his return in 1995, covering Harry's childhood and early school years.",
      startLabel: "1981",
      endLabel: "1995",
      order: 5,
      body: "The Interwar Years run from Voldemort's fall in 1981 to his return in June 1995. Harry grows up during them, first at the Dursleys' house and then at Hogwarts, where the school settles into an ordinary rhythm. The Ministry returns to its old habits, the Death Eaters who escaped punishment go back to their estates, and the war becomes history for most witches and wizards; the Minister, Cornelius Fudge, treats warnings of Voldemort's return as alarmism when they come.\n\nThe calm is uneasy. The Chamber of Secrets is opened again in 1992, Sirius Black escapes Azkaban in 1993, and the Triwizard Tournament in 1994 ends with Cedric Diggory's death and Voldemort's restored body in 1995. The middle volumes live in this period, and their school-year structure is why the war's two halves feel like separate ages joined by Harry's own growth.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "second-wizarding-war",
      name: "The Second Wizarding War",
      summary: "The war from Voldemort's return in June 1995 to his final defeat at the Battle of Hogwarts on 2 May 1998.",
      startLabel: "1995",
      endLabel: "1998",
      order: 6,
      body: "The Second Wizarding War begins with Voldemort's restored body in June 1995, though open fighting comes later. For a year the Ministry denies his return and the Order of the Phoenix works in secret. In June 1996 a battle at the Ministry, an Azkaban breakout and Sirius Black's death close that first year. In 1997 Voldemort's forces take the Ministry and the country, Hogwarts is run by a Death Eater headmaster, and Dumbledore is killed.\n\nThe war's last year is fought from hiding. Harry, Ron and Hermione hunt Voldemort's Horcruxes while Voldemort chases the Elder Wand. The final confrontation comes at Hogwarts on 2 May 1998: the Battle of Hogwarts is fought by students, teachers, the Order and creatures of the forest; Harry walks to his death and returns; Voldemort is killed by his own rebounding curse. The epilogue, nineteen years later, shows the survivors living ordinary lives.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    }
  ],
  characters: [
    {
      slug: "ginny-weasley",
      name: "Ginny Weasley",
      epithet: "Gryffindor Chaser",
      born: "11 August 1981",
      died: "Alive in the epilogue of Deathly Hallows",
      people: "Pure-blood",
      role: "Gryffindor pupil, Chaser and D.A. member; later Harry's wife",
      summary: "The youngest Weasley and only daughter, possessed by Tom Riddle's diary in her first year, later a Chaser and Harry Potter's wife.",
      body: "Ginevra Molly Weasley is the youngest of seven children and the only daughter of Arthur and Molly Weasley, raised at the Burrow and brought up on her brothers' stories of Harry Potter. In her first year at Hogwarts, Lucius Malfoy's diary of Tom Riddle takes possession of her; she opens the Chamber of Secrets, attacks students and nearly dies before Harry destroys the diary. She recovers, and from then on her magic and her nerve grow quickly.\n\nShe becomes a Chaser on the Gryffindor Quidditch team, a member of Dumbledore's Army and a fixture of the resistance at Hogwarts in her last year. She fights at the Battle of Hogwarts and marries Harry after the war; they have three children, James Sirius, Albus Severus and Lily Luna. She later plays for the Holyhead Harpies and works as a Quidditch correspondent.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "neville-longbottom",
      name: "Neville Longbottom",
      epithet: "Gryffindor's quiet hero",
      born: "30 July 1980",
      died: "Alive in the epilogue of Deathly Hallows",
      people: "Pure-blood",
      role: "Gryffindor pupil, D.A. member; slays Nagini at the Battle of Hogwarts",
      summary: "Neville Longbottom grows from a nervous first-year into one of the bravest defenders of Hogwarts.",
      body: "Neville Longbottom is the only child of Frank and Alice Longbottom, two Aurors tortured into madness by Bellatrix Lestrange's group when he was a baby; he is raised by his grandmother Augusta. He arrives at Hogwarts shy and forgetful, loses his toad, is sorted into Gryffindor and is bullied by Draco Malfoy. His nerve is real, though: he stands up to the trio in their first year, and in Dumbledore's Army he becomes one of the most earnest pupils.\n\nIn his last year he leads the student resistance at Hogwarts under the Death Eaters' regime, and in the Battle of Hogwarts he pulls the sword of Gryffindor from the Sorting Hat and kills Voldemort's snake Nagini. After the war he becomes an Auror and later teaches Herbology at Hogwarts, the subject he always loved best.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "cedric-diggory",
      name: "Cedric Diggory",
      epithet: "Hufflepuff champion",
      born: "1977",
      died: "24 June 1995",
      people: "Not stated in the novels",
      role: "Hufflepuff Seeker, prefect and Triwizard champion",
      summary: "The Hufflepuff Seeker and Triwizard champion who treats Harry as a fellow competitor and is killed by Wormtail in the graveyard.",
      body: "Cedric Diggory is a Hufflepuff prefect and Seeker, widely liked, modest and fair. He beats Harry to the Snitch in a rainstorm in their third year after Harry falls from his broom, and offers a rematch. In his final year the Goblet of Fire names him a Hogwarts champion, and he and Harry help each other with the tasks instead of working against each other.\n\nIn the maze he and Harry agree to take the Cup together; it is a Portkey, and it carries them to the Little Hangleton graveyard. There Peter Pettigrew kills Cedric with a Killing Curse and uses Harry's blood to restore Voldemort's body. Cedric's death is the first great grief of the series and the fact that splits the Ministry from the truth.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "cho-chang",
      name: "Cho Chang",
      epithet: "Ravenclaw Seeker",
      born: "1979",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Ravenclaw Seeker and D.A. member",
      summary: "The Ravenclaw Seeker and D.A. member who dates Harry in his fifth year and loses her friend to the D.A.'s betrayal.",
      body: "Cho Chang is the Ravenclaw Seeker, one of the older pupils at Hogwarts and on the fringes of Harry Potter's circle. She dates Cedric Diggory, and after his death she joins Dumbledore's Army and comes to know Harry through their meetings and their shared grief. In his fifth year they go on one date on Valentine's Day, awkward and strained by her tears for Cedric and by her friend Marietta's betrayal.\n\nMarietta Edgecombe's curse from the D.A. parchment sours Cho's part in the group, and she later defends Marietta to Harry. Cho's part in the story is a portrait of ordinary sorrow at the edge of the war; she survives the series and returns to fight at the Battle of Hogwarts.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "viktor-krum",
      name: "Viktor Krum",
      epithet: "Durmstrang Seeker",
      born: "1976",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Durmstrang Seeker and Triwizard champion; Bulgarian national Seeker",
      summary: "The brilliant Bulgarian Seeker and Durmstrang champion, a quiet competitor who stays a friend at the end.",
      body: "Viktor Krum is the Seeker of the Bulgarian national Quidditch team at the Quidditch World Cup and the champion of Durmstrang for the Triwizard Tournament. He is quiet, brooding and respected: he catches the Snitch in the championship though Bulgaria loses, and at the tournament he is on friendly terms with Harry. Ron's hero-worship and Hermione's dislike of his attentions make him a running joke of the year.\n\nKrum's final task goes wrong under the Imperius Curse, which he shakes off; he survives without a lasting part in the plot. In the last book he is at Bill and Fleur's wedding, where he is drawn into the talk of the Deathly Hallows and then leaves unharmed. The Atlas treats him as the tournament's fourth champion and a visitor to Britain's war.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "fleur-delacour",
      name: "Fleur Delacour",
      epithet: "Beauxbatons champion",
      born: "1977",
      died: "Alive in the epilogue of Deathly Hallows",
      people: "Part-veela",
      role: "Beauxbatons champion and Triwizard champion; later Bill Weasley's wife",
      summary: "The Beauxbatons champion, part-veela and later Bill Weasley's wife, who proves much tougher than her elegance suggests.",
      body: "Fleur Delacour is Beauxbatons' champion in the Triwizard Tournament and part-veela through her grandmother, charming a great many men and annoying a few women. She is a capable competitor and the eldest of the visiting champions; the second task defeats her when the grindylows attack, and she is, as the others learn, much tougher than her elegance suggests.\n\nAfter the tournament she works at Gringotts and marries Bill Weasley in 1997. She takes part in the Battle of Hogwarts and lives at Shell Cottage with Bill, having moved to Britain for the war. The Atlas notes her as the champion who chooses to stay.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "oliver-wood",
      name: "Oliver Wood",
      epithet: "Gryffindor captain",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Gryffindor Quidditch captain and Keeper",
      summary: "The Gryffindor Quidditch captain and Keeper who drills his team from dawn and talks of nothing but the game.",
      body: "Oliver Wood is the Gryffindor Quidditch captain and Keeper, obsessed with the game and happy to run his team through wet, freezing dawns before class. He is the one who teaches Harry to fly and makes him Seeker in his first year, and he keeps the matches in view no matter what else is happening in the school. His habit of giving long tactical speeches in the mud is a recurring joke of the first books.\n\nWood leaves Hogwarts when the series moves on from the school's early years, joining Puddlemere United's reserve team, and the Atlas keeps him as the first great teacher of Harry's flying. He is one of the few characters the war never touches, a small emblem of the ordinary sporting life the school keeps around.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "seamus-finnigan",
      name: "Seamus Finnigan",
      epithet: "Gryffindor classmate",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Half-blood",
      role: "Gryffindor pupil and D.A. member",
      summary: "Harry's Gryffindor classmate, explosive in magic and loyal in the D.A.",
      body: "Seamus Finnigan is a Gryffindor boy in Harry's year, known for blowing things up with a cheerful lack of precision and for a mother who is a witch and a father who is a Muggle. He shares the dormitory with Harry and is one of the voices of ordinary student opinion — he doubts Harry's story in 1995 before joining the D.A. — and he stands by the school in the last year.\n\nHe is a D.A. member, fights at the Department of Mysteries and returns for the Battle of Hogwarts. The Atlas uses Seamus as the face of the ordinary Gryffindor household: a mixed family, a rowdy classroom record and a reliable friend by the end.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "dean-thomas",
      name: "Dean Thomas",
      epithet: "Gryffindor classmate",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Gryffindor pupil and D.A. member",
      summary: "Harry's Gryffindor classmate, Ginny's boyfriend for a time, who survives the last year on the run.",
      body: "Dean Thomas is a Gryffindor boy in Harry's year and one of the most quietly decent people in his dormitory. He is a D.A. member, dates Ginny Weasley for a time before her feelings for Harry surface, and is one of the students the Ministry's regime hunts in the last book: he joins the wanderers on the road and is captured and held in Malfoy Manor.\n\nHe is rescued with the others by Dobby, recovers at Shell Cottage and fights in the Battle of Hogwarts. The Atlas keeps him as one of the series' many good-natured contemporaries and one of the victims whose story shows what the war does to ordinary students.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "pansy-parkinson",
      name: "Pansy Parkinson",
      epithet: "Slytherin prefect",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Slytherin prefect",
      summary: "The Slytherin prefect who mocks Gryffindor and, in the last book, urges handing Harry over to Voldemort.",
      body: "Pansy Parkinson is a Slytherin girl in Harry's year and a prefect, moving in Draco Malfoy's circle and one of the most vocal mockers of Gryffindor, the Weasleys and the Muggle-born at the school. She leads the chants against the other houses at the Quidditch matches. In the last book, when the Death Eaters surround the school, she is the student who rises to call for Harry to be handed over.\n\nHer impulse is rejected by the rest of the school and the Battle of Hogwarts begins around her. The Atlas notes Pansy as the voice of the Slytherin who mistakes safety for loyalty, one of the books' several warnings about what fear can do to a hall full of teenagers.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "blaise-zabini",
      name: "Blaise Zabini",
      epithet: "Slytherin classmate",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Slytherin pupil",
      summary: "A Slytherin boy in Harry's year, cool and self-possessed, whose mother is famous for her many wealthy marriages.",
      body: "Blaise Zabini is a Slytherin boy in Harry's year, tall, cool and determined to keep his distance from the school's quarrels. His mother is a celebrated beauty whose series of husbands has left the family very rich, and the boys of Slytherin treat him with a respect that is more wary than warm. He is one of the few Slytherins Slughorn invites onto the Hogwarts Express for his Slug Club.\n\nBlaise stays on the sidelines through the war years, careful about what he says in public. The Atlas keeps him as a quieter face of Slytherin house: not a Death Eater, not a friend, and never quite at ease with Harry's side of the school.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "vincent-crabbe",
      name: "Vincent Crabbe",
      epithet: "Slytherin bruiser",
      born: "Not stated in the novels",
      died: "2 May 1998",
      people: "Pure-blood",
      role: "Slytherin pupil; Draco Malfoy's companion",
      summary: "Malfoy's heavy-set Slytherin companion, killed by the Fiendfyre he himself raises in the Room of Requirement.",
      body: "Vincent Crabbe is a Slytherin boy in Harry's year, heavy-set and slow-spoken, one of Draco Malfoy's two constant companions in the school's corridors. He and Goyle do Malfoy's shoving and mocking for him, and they are a familiar sight behind his shoulder in every confrontation with Gryffindor. He is sorted Slytherin, like his father, and shows no sign of wanting anything else.\n\nIn the last book, in the Room of Requirement, Crabbe casts Fiendfyre without knowing how to stop it. The cursed fire consumes him and destroys Rowena Ravenclaw's diadem. The Atlas marks him as one of the series' small tragedies: a boy whose cruelty is borrowed and whose death is his own doing.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "gregory-goyle",
      name: "Gregory Goyle",
      epithet: "Slytherin bruiser",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Slytherin pupil; Draco Malfoy's companion",
      summary: "The second of Malfoy's Slytherin companions, pulled out of the Room of Requirement fire by Harry and Ron.",
      body: "Gregory Goyle is a Slytherin boy in Harry's year, broad and slow like his friend Crabbe, and the second of Draco Malfoy's two attendants. He stands behind Malfoy in the corridors and takes part in the taunts and scuffles of the early books. He is also a pure-blood Slytherin, which is all the qualification his family needs.\n\nIn the Room of Requirement in 1998 he is caught in the Fiendfyre that Crabbe starts, and Harry and Ron pull him out of it. He survives the war without any mark of his own, and the Atlas notes him as one of the many boys who followed where Malfoy led.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "colin-creevey",
      name: "Colin Creevey",
      epithet: "Gryffindor photographer",
      born: "Not stated in the novels",
      died: "2 May 1998",
      people: "Muggle-born",
      role: "Gryffindor pupil, photographer and D.A. member",
      summary: "The enthusiastic Muggle-born Gryffindor who follows Harry with a camera and dies at the Battle of Hogwarts.",
      body: "Colin Creevey is a Muggle-born Gryffindor boy a year below Harry, small and irrepressibly enthusiastic, who introduces himself on his first day by asking for Harry's autograph and then follows him about with a camera. He is petrified in 1993 as one of the basilisk's victims and returns restored by mandrakes. He joins Dumbledore's Army and makes a nuisance of himself in the corridors with his photographs.\n\nWhen the Battle of Hogwarts comes, Colin slips back into the school with his brother's older classmates and is killed in the fighting. Harry finds his body in the Great Hall. The Atlas marks him as the youngest of the battle's names, a boy who never lost the excitement he arrived with.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "lavender-brown",
      name: "Lavender Brown",
      epithet: "Gryffindor classmate",
      born: "Not stated in the novels",
      died: "2 May 1998",
      people: "Not stated in the novels",
      role: "Gryffindor pupil and D.A. member",
      summary: "The Gryffindor girl who dates Ron in sixth year and is killed in the Battle of Hogwarts.",
      body: "Lavender Brown is a Gryffindor girl in Harry's year, talkative and romantic, with a taste for gossip and a place in every class group. She joins Dumbledore's Army and, in the sixth year, becomes Ron Weasley's girlfriend for a few noisy months — nicknaming him Won-Won and quarrelling with Hermione Granger over him. The romance cools when Ron is poisoned, and ends badly on Christmas Eve.\n\nShe fights at the Battle of Hogwarts, where Fenrir Greyback mauls her. The Atlas records her death in the battle, one of the many classmates whose lives the war ends, and credits her with far more courage than her gossip ever suggests.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "parvati-patil",
      name: "Parvati Patil",
      epithet: "Gryffindor pupil",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Gryffindor pupil and D.A. member",
      summary: "One of the Patil twins in Gryffindor, a D.A. member and Harry's Yule Ball partner.",
      body: "Parvati Patil is a Gryffindor girl in Harry's year, one of the Patil twins, cheerful and sociable and close to Lavender Brown. She is Harry's partner at the Yule Ball, where she is left unhappy by his refusal to dance and his talk of dragons and flying. She joins Dumbledore's Army and takes part in the Department of Mysteries fight and the Battle of Hogwarts.\n\nParvati's twin sister Padma is a Ravenclaw, and the twins' division across houses mirrors how the war cuts across families and friendships. The Atlas keeps her as one of the D.A.'s many ordinary students who choose to keep showing up in the Room of Requirement.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "padma-patil",
      name: "Padma Patil",
      epithet: "Ravenclaw prefect",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Ravenclaw prefect and D.A. member",
      summary: "The Ravenclaw twin of Parvati, a prefect and D.A. member who is Ron's reluctant Yule Ball partner.",
      body: "Padma Patil is a Ravenclaw girl in Harry's year and the twin sister of Parvati, one of the school's more studious pupils and a prefect in her later years. At the Yule Ball she endures Ron Weasley's sulking and his complaints about her home country's food and music, and the pair part at the end of the night. She joins Dumbledore's Army with her sister and is part of the group that fights in the Department of Mysteries.\n\nShe later returns to fight at the Battle of Hogwarts. The Atlas pairs the Patil twins across the Gryffindor and Ravenclaw entries as one of the books' small signs that the houses divide school life, not families.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "angelina-johnson",
      name: "Angelina Johnson",
      epithet: "Gryffindor captain",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Gryffindor Chaser and Quidditch captain; D.A. member",
      summary: "The Gryffindor Chaser who captains the team in Harry's fifth year and is one of the first D.A. members.",
      body: "Angelina Johnson is a Gryffindor Chaser, tall and quick-tempered, who plays for Gryffindor through Harry's early years and becomes team captain after Oliver Wood leaves. In her captaincy Harry is banned from Quidditch for most of the season, and she is forced to juggle a team full of raw replacements and a season of Umbridge's interference. She is an early member of Dumbledore's Army and is at the Department of Mysteries and the Battle of Hogwarts.\n\nShe holds the Gryffindor side together in a year when the school is trying to take it apart, and the Atlas records her as one of the series' few student leaders who is never in danger of being overlooked by the reader.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "katie-bell",
      name: "Katie Bell",
      epithet: "Gryffindor Chaser",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Gryffindor Chaser and D.A. member",
      summary: "The Gryffindor Chaser nearly killed by a cursed necklace meant for Dumbledore.",
      body: "Katie Bell is a Gryffindor Chaser, a quiet steady presence on the Quidditch team and a member of Dumbledore's Army. In her sixth year, Draco Malfoy's plot to deliver a cursed necklace to Dumbledore goes wrong: Madam Rosmerta, under the Imperius Curse, gives the package to Katie in Hogsmeade, and the necklace burns her through her gloves. She falls back from the shock and spends months in St Mungo's before returning.\n\nShe recovers, comes back to the team and fights at the Battle of Hogwarts. The Atlas notes Katie's part in the sixth book as the innocent target of Malfoy's plan and a quiet reminder of how close the Death Eaters came to killing bystanders even inside Hogsmeade.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "arthur-weasley",
      name: "Arthur Weasley",
      epithet: "Ministry of Magic — Misuse of Muggle Artefacts Office",
      born: "6 February 1950",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Ministry official; Order of the Phoenix member; Weasley patriarch",
      summary: "The Weasley patriarch, a Ministry official who collects Muggle objects and fights for the Order in both wars.",
      body: "Arthur Weasley is a Ministry of Magic official who runs the Misuse of Muggle Artefacts Office, a small department in a small office in a small corner of the Ministry; he is also a passionate amateur of Muggle technology, from plugs to cars. He and Molly raise seven children at the Burrow with little money and a great deal of noise, and the family is known to the wizarding world as blood traitors for their loyalty to Muggle-born people and to Dumbledore.\n\nArthur is a member of the Order of the Phoenix in both wars, and in 1995 he is attacked by Voldemort's snake Nagini while guarding a Ministry door, nearly dying before his family reaches him. He fights at the Battle of Hogwarts and sees the war through with his family intact.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "molly-weasley",
      name: "Molly Weasley",
      epithet: "Matriarch of the Burrow",
      born: "30 October 1949",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Matriarch of the Weasley family; Order of the Phoenix member",
      summary: "The Weasley mother, whose ferocious protection of her children carries her to the front of the Battle of Hogwarts and the death of Bellatrix Lestrange.",
      body: "Molly Weasley runs the Burrow and the household of seven children with a fierce warmth that makes her the first true mother figure in Harry's life. She feeds him at King's Cross, sends him Christmas jumpers and treats him as one of her own from his first year. She is also a formidable witch: when the war reaches her family she joins the Order's work and fights for her children's lives.\n\nIn the Battle of Hogwarts she duels and kills Bellatrix Lestrange after Bellatrix strikes at Ginny, and she is one of the last defenders standing in the Great Hall. Her grief for Fred is one of the series' most honest passages, and the Atlas records her as the war's most formidable mother.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "bill-weasley",
      name: "Bill Weasley",
      epithet: "Curse-breaker",
      born: "29 November 1970",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Gringotts curse-breaker; Order of the Phoenix member; marries Fleur Delacour",
      summary: "The eldest Weasley, a Gringotts curse-breaker in Egypt, mauled by Greyback and married to Fleur Delacour.",
      body: "Bill Weasley is the eldest of the seven Weasley children, a Gringotts curse-breaker who worked in Egypt and came home to Britain with a neat ponytail, a fang earring and a good deal of experience with ancient tombs. He is the family's cool older brother, and in 1997 he is attacked by Fenrir Greyback during the Death Eaters' raid on Hogwarts, leaving his face scarred. He recovers enough to marry Fleur Delacour weeks later, and the couple settle at Shell Cottage.\n\nBill and Fleur's cottage becomes the trio's safe house after the escape from Malfoy Manor, and Bill is the Secret Keeper who helps hide them. He fights in the Battle of Hogwarts and survives the war with his new family around him.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "charlie-weasley",
      name: "Charlie Weasley",
      epithet: "Dragon-tamer",
      born: "12 December 1972",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Dragon-tamer in Romania",
      summary: "The second Weasley son, a dragon-keeper in Romania who brings the dragons for the Triwizard Tournament and flies north to fight.",
      body: "Charlie Weasley is the second of Arthur and Molly's sons, a dragon-tamer who works on a reserve in Romania and is rarely home. He is described mostly through his family's talk of him: the brother who chose dragons over an office, who sends word from abroad and brings the dragons to the Triwizard Tournament's first task in 1994. He is a Weasley in the family's best sense, brave, cheerful and used to difficult animals.\n\nWhen the last war comes he returns with reinforcements for the Battle of Hogwarts and fights beside his family. The Atlas records him as the brother who is absent from most of the books and present at the moment that matters.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "percy-weasley",
      name: "Percy Weasley",
      epithet: "Ministry official",
      born: "22 August 1976",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Ministry of Magic official; family estrangement and return",
      summary: "The third Weasley son, an ambitious Ministry official who breaks with his family and comes back at the Battle of Hogwarts.",
      body: "Percy Weasley is the third of the seven Weasley children, head boy at Hogwarts, deeply ambitious and convinced of the importance of rules. He joins the Ministry of Magic and rises under Fudge, and in 1995 he sides with the Ministry against his own family, returning the Weasley Christmas jumper and denying Dumbledore's claims about Voldemort. The break with his father is one of the hardest of the war's early years.\n\nHe comes back at the Battle of Hogwarts, arriving through the tunnel with the reinforcements and fighting beside his family, joking awkwardly with Fred in the last minutes of his brother's life. After the war he remains a Ministry official, and the Atlas keeps his story as a warning about ambition and a promise about returning home.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "fred-weasley",
      name: "Fred Weasley",
      epithet: "Weasleys' Wizard Wheezes co-founder",
      born: "1 April 1978",
      died: "2 May 1998",
      people: "Pure-blood",
      role: "Weasleys' Wizard Wheezes co-founder; D.A. member",
      summary: "One half of the Weasley twins, a prankster entrepreneur who dies in the Battle of Hogwarts.",
      body: "Fred Weasley and his twin George are the two mischief-makers of the Weasley family, inventors of the joke shop Weasleys' Wizard Wheezes and of a line of sweets that empty a classroom or two. They are Beaters on the Gryffindor Quidditch team, leave Hogwarts in their final year over Umbridge's regime, set up their shop on Diagon Alley in 1996 and are members of Dumbledore's Army. Fred is the bolder twin, the one who starts most of the jokes.\n\nIn the Battle of Hogwarts he and George fight side by side, and Fred is killed by a Death Eater's curse in a corridor above the Great Hall. The Atlas records the twins as a single pair in the family's memory, with Fred's death the loss from which George never quite recovers.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "george-weasley",
      name: "George Weasley",
      epithet: "Weasleys' Wizard Wheezes co-founder",
      born: "1 April 1978",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Weasleys' Wizard Wheezes co-founder; D.A. member",
      summary: "The other half of the Weasley twins, who loses an ear to Snape and his brother to the Battle of Hogwarts.",
      body: "George Weasley is the second of the twins, the quieter partner in the jokes and the co-founder of Weasleys' Wizard Wheezes. He and Fred are Beaters on the Gryffindor Quidditch team and leave school together in their final year to open their shop on Diagon Alley. He joins Dumbledore's Army with his brother, and the pair's inventions are among the school's most useful defences in the war.\n\nIn the last book George loses an ear to Severus Snape's curse during the flight from Privet Drive, and in the Battle of Hogwarts he loses Fred. He survives the war, the shop carries on, and the Atlas keeps him as the twin who lives.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "rubeus-hagrid",
      name: "Rubeus Hagrid",
      epithet: "Keeper of Keys and Grounds",
      born: "6 December 1928",
      died: "Alive after the Battle of Hogwarts",
      people: "Half-giant",
      role: "Keeper of Keys and Grounds at Hogwarts; Care of Magical Creatures professor; Order of the Phoenix member",
      summary: "The Hogwarts groundskeeper and first friend of Harry's wizarding life, a half-giant of enormous loyalty.",
      body: "Rubeus Hagrid is the Keeper of Keys and Grounds at Hogwarts, a half-giant with a heart as large as his body, whose family are the creatures and outcasts of the wizarding world. He is expelled from Hogwarts in 1943, when Tom Riddle frames him for opening the Chamber of Secrets, and his wand is broken; Dumbledore keeps him on as groundskeeper, and he lives in the hut at the edge of the Forbidden Forest. He is the first person to tell Harry he is a wizard and the first adult to treat him as a person.\n\nHagrid teaches Care of Magical Creatures from 1993, a subject at which he is dangerous and enthusiastic in equal measure, and he is a member of the Order of the Phoenix. He brings Harry his first owl, defends the school in every battle, and carries Harry through the worst of the last book. The Atlas records him as the series' great heart.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "remus-lupin",
      name: "Remus Lupin",
      epithet: "Moony",
      born: "10 March 1960",
      died: "2 May 1998",
      people: "Half-blood",
      role: "Defence Against the Dark Arts professor; Marauder; Order of the Phoenix member; werewolf",
      summary: "The gentle Defence teacher and Marauder, a werewolf who teaches Harry the Patronus and dies in the Battle of Hogwarts.",
      body: "Remus John Lupin is a half-blood wizard who was bitten by Fenrir Greyback as a child and has lived with lycanthropy ever since. He came to Hogwarts as a boy and found three friends — James Potter, Sirius Black and Peter Pettigrew — who learned to become Animagi so they could keep him company at the full moon. Together they made the Marauder's Map. Dumbledore hires him to teach Defence Against the Dark Arts in 1993, and for a year Harry has the best teacher he ever had, including the lessons on the Patronus.\n\nLupin is a member of the Order of the Phoenix in the second war and marries his fellow Order member Nymphadora Tonks; their son Teddy is born in 1998. He dies with Tonks in the Battle of Hogwarts, leaving Teddy an orphan, and the Atlas keeps him as the series' portrait of a good man whom the law feared.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "horace-slughorn",
      name: "Horace Slughorn",
      epithet: "Potions master",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Potions master; Head of Slytherin; founder of the Slug Club",
      summary: "The Potions teacher who once taught Tom Riddle, and whose memory of that conversation is the key to the Horcruxes.",
      body: "Horace Slughorn is a round, comfortable, gifted Potions master who taught at Hogwarts for decades before retiring to a quiet life, and who is persuaded back to the school by Dumbledore in 1996. He collects promising students into his Slug Club, a network of favours and access that he calls knowing the right people. He was Tom Riddle's teacher and the Head of Slytherin in Riddle's schooldays.\n\nWhat Slughorn wants to forget is the conversation Riddle once had with him about Horcruxes, a memory he has altered and hidden for years. Dumbledore obtains the true memory from him in the sixth book, and it is the key to the limits of Voldemort's soul. Slughorn is not a hero in the ordinary sense, but he brings his students and his wand to the Battle of Hogwarts and is credited with courage when it is needed.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "sybill-trelawney",
      name: "Sybill Trelawney",
      epithet: "Seer",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Divination professor; the prophecy of 1980",
      summary: "The Hogwarts Divination teacher, whose glimpses of the future are mostly cheerless and who once spoke the prophecy that shaped Harry's life.",
      body: "Sybill Patricia Trelawney is the Divination professor at Hogwarts, wrapped in shawls and a mystical manner, who predicts doom with such regularity that the school treats her as a joke. Her genuine gift surfaces only rarely and she does not remember it: in 1980, during an interview with Dumbledore at the Hog's Head, she spoke the prophecy that set Voldemort on the trail of Harry and Lily.\n\nDumbledore keeps her at the school against Umbridge's attempts to dismiss her, partly to protect her from the Death Eaters who would want her other prophecies. She returns after the battle of the Department of Mysteries and is still teaching through the last year. Her terror and her fraud together make her one of the series' most human figures, and the Atlas records her as the rare seer who is not believed.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "filius-flitwick",
      name: "Filius Flitwick",
      epithet: "Charms master",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Charms professor; Head of Ravenclaw",
      summary: "The tiny Charms teacher and Head of Ravenclaw, one of Hogwarts' most cheerful and steady masters.",
      body: "Filius Flitwick is the Charms professor and Head of Ravenclaw, a tiny, bright-eyed wizard with a gift for getting nervous students to levitate feathers and for keeping order in a school of arguments. He teaches Harry the Summoning Charm that saves him in his first task and the charms he uses throughout the series. He leads the Ravenclaw house and, during the last book, is one who stands up to the Death Eaters' regime.\n\nHe fights at the Battle of Hogwarts and helps turn the school's defences against Voldemort's forces. The Atlas records him as a master in a line of great teachers, a small figure whose quiet competence is part of what makes Hogwarts feel like a real school.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "pomona-sprout",
      name: "Pomona Sprout",
      epithet: "Herbology professor",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Herbology professor; Head of Hufflepuff",
      summary: "The Herbology teacher and Head of Hufflepuff, whose greenhouses provide the mandrakes that save the petrified students.",
      body: "Pomona Sprout is the Herbology professor and Head of Hufflepuff, with a hat full of straw and a talent for talking sense about difficult plants. She teaches the greenhouses beside the castle, grows the mandrakes whose mature juice restores the pupils petrified by the basilisk in 1993, and presides over the Hufflepuff common room with a cheerful, earthy insistence on fair dealing. She is one of the teachers who closes the school's gates in the face of Voldemort's forces.\n\nAt the Battle of Hogwarts she fights with a determined set to her jaw, sending the greenhouses' plants and her wand against the Death Eaters. The Atlas marks her as the house head most easily underestimated: her students are the loyal ones, and so, in the end, is she.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "poppy-pomfrey",
      name: "Poppy Pomfrey",
      epithet: "Hogwarts matron",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Hogwarts matron",
      summary: "The hospital-wing matron who tends every injury the school can produce, from broken bones to the aftermath of curses.",
      body: "Poppy Pomfrey is the matron of the Hogwarts hospital wing, a brisk, kind, no-nonsense healer who stitches up the school's injuries, from broken bones to dragon burns, and shoos visitors out when a patient needs rest. She treats Harry over the years for Quidditch falls, the burns of the Philosopher's Stone, and the aftermath of the harmless disasters the school produces. She is one of the few adults whose authority nobody in the castle argues with.\n\nIn the last book she stays at her post through the Death Eaters' occupation and the battle, treating the wounded in a school that is fighting for its life. The Atlas records her as the series' steady answer to the question of what a magical hospital looks like: a ward, a bed, a bottle of Skelegro and someone with a firm hand.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "argus-filch",
      name: "Argus Filch",
      epithet: "Caretaker of Hogwarts",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Squib",
      role: "Caretaker of Hogwarts",
      summary: "The bitter Hogwarts caretaker, a Squib who patrols the corridors with his cat and longs for the old punishments.",
      body: "Argus Filch is the caretaker of Hogwarts, a bitter, stooping man with a lantern and a cat, Mrs Norris, who patrols the corridors after curfew and reports misbehaving students to the teachers. He is a Squib, born to a wizarding family without magic, and his resentment of the students' magic is the engine of his character; he is always asking to bring back the old punishments. The trio run into him constantly, and his office is full of confiscated objects.\n\nIn the last book Filch is still at his post under the Death Eaters' regime, loyal to whoever runs the school. He is a small, sad figure in a story about people who have power and people who do not, and the Atlas records him as Hogwarts' most humanly resentful servant.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        }
      ]
    },
    {
      slug: "quirinus-quirrell",
      name: "Quirinus Quirrell",
      epithet: "Defence Against the Dark Arts professor",
      born: "Not stated in the novels",
      died: "June 1992",
      people: "Not stated in the novels",
      role: "Defence Against the Dark Arts professor, 1991–92",
      summary: "The stuttering first Defence teacher, whose turban hides the face of Voldemort.",
      body: "Quirinus Quirrell is the Defence Against the Dark Arts professor when Harry starts school, a nervous, stammering man with a large turban. He studied the Dark Arts on his travels, met the diminished Voldemort in the forests of Albania, and came home with Voldemort's face clinging to the back of his head. Under Voldemort's direction he tries to steal the Philosopher's Stone, letting the troll into the school to make a diversion along the way.\n\nHarry reaches the Stone first and is protected by his mother's love; when Quirrell's bare skin touches him it burns, and the professor dies as Voldemort abandons him. The Atlas records him as the series' first lesson: a gentle manner can be a borrowed one.",
      sources: [
        {
          slug: "philosophers-stone-book"
        }
      ]
    },
    {
      slug: "gilderoy-lockhart",
      name: "Gilderoy Lockhart",
      epithet: "Defence Against the Dark Arts professor",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Defence Against the Dark Arts professor, 1992–93; author",
      summary: "The bestselling author and fraudulent teacher who loses his memory when his own spell backfires.",
      body: "Gilderoy Lockhart is the best-selling author of a shelf of magical memoirs and the Defence Against the Dark Arts teacher in Harry's second year, a dazzling smile and a stack of signed photographs. He claims the deeds of others as his own; the truth, which he has helped to forget, is that his method is to Obliviate the people who actually did them. He sets Harry to answer his fan mail, releases pixies in his first lesson, and arranges the Defence Club's duelling display.\n\nWhen he tries to put a memory charm on Ron and Harry to hide his failure to save Ginny, the spell backfires on him and leaves him as amnesiac as his victims. He spends the rest of his life in St Mungo's, signing autographs he no longer understands. The Atlas records him as the series' funniest indictment of the celebrity author.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        }
      ]
    },
    {
      slug: "dolores-umbridge",
      name: "Dolores Umbridge",
      epithet: "High Inquisitor",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Not stated in the novels",
      role: "Senior Undersecretary to the Minister; Defence Against the Dark Arts professor and High Inquisitor, 1995–96; Head of the Muggle-born Registration Commission",
      summary: "The pink-clad Ministry official who terrorises Hogwarts as High Inquisitor and hunts Muggle-borns for Voldemort's regime.",
      body: "Dolores Jane Umbridge is a Senior Undersecretary at the Ministry of Magic, a woman in pink with a syrupy voice and a taste for control. Sent to teach Defence Against the Dark Arts in 1995, she refuses to use spells, is made High Inquisitor and then headmistress, bans student groups, uses a blood quill on Harry's hand and sets dementors on him. She drives Dumbledore out and tries to expel Hagrid and Trelawney before the battle at the Department of Mysteries ends her reign.\n\nShe returns to the Ministry and, when Voldemort takes it in 1997, becomes head of the Muggle-born Registration Commission, sending innocent people to Azkaban and wearing Slytherin's locket. Harry, Ron and Hermione confront her in the Ministry and carry her off; after the war her crimes are the series' most complete portrait of cruelty in an ordinary uniform. The Atlas records her as the villain the wizarding world let into its institutions.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "alastor-moody",
      name: "Alastor Moody",
      epithet: "Mad-Eye",
      born: "Not stated in the novels",
      died: "27 July 1997",
      people: "Not stated in the novels",
      role: "Auror; Order of the Phoenix member; Defence Against the Dark Arts professor, 1994–95",
      summary: "The great Auror of the first war, paranoid and battle-scarred, whose face is stolen by Barty Crouch Jr for a year.",
      body: "Alastor Mad-Eye Moody is the most famous Auror of his generation, a scarred, one-eyed veteran with a magical eye and a wooden leg, a hundred war stories and a paranoia that has kept him alive. He is a member of the Order of the Phoenix in both wars. In 1994 Dumbledore hires him to teach Defence Against the Dark Arts, and then the year is stolen from him: Barty Crouch Jr, disguised as Moody by Polyjuice Potion, takes his place for the whole school year and uses Harry to reach Voldemort's return.\n\nThe real Moody is kept in his own enchanted trunk until the rescue at the end of the tournament, and he returns to the Order. He is killed by Voldemort during the Battle of the Seven Potters in 1997; his eye is found later on Umbridge's door. The Atlas records him as the series' great symbol of constant vigilance.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "firenze",
      name: "Firenze",
      epithet: "Centaur of the Forbidden Forest",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Centaur",
      role: "Centaur of the Forbidden Forest; Divination professor",
      summary: "The centaur who rescues Harry in his first year and later teaches Divination at Hogwarts.",
      body: "Firenze is a centaur of the Forbidden Forest, with a palomino body and a deep knowledge of the stars. In 1991 he rescues Harry from Quirrell in the forest and is banished by his herd for carrying a human child on his back, and in 1996 Dumbledore's appointment of him to teach Divination after Trelawney's dismissal makes the herd's disapproval permanent.\n\nHis teachings are about the reading of the sky and the patience of centaurs, who know what the stars say and do not always think it wise to speak of it. He fights for the school against the Death Eaters in the last battle. The Atlas records him as the bridge between the forest's people and the castle's classroom.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "godric-gryffindor",
      name: "Godric Gryffindor",
      epithet: "Founder of Gryffindor",
      born: "c. 10th century",
      died: "Not stated in the novels",
      people: "Wizard",
      role: "Founder of Hogwarts; founder of Gryffindor",
      summary: "The founder of Gryffindor, a brave duellist whose sword and hat pass into the school's keeping.",
      body: "Godric Gryffindor is one of the four founders of Hogwarts, the one after whom Gryffindor house is named and whose qualities — courage, nerve and a certain love of a fight — are the house's ideal. The Sorting Hat was his in life, enchanted by all four founders to choose students in their place, and the sword of Gryffindor is the weapon he carried, which only a true Gryffindor can draw from the Hat. His part in the founders' story is the breaking of his friendship with Salazar Slytherin over the admission of Muggle-born students.\n\nGryffindor's beliefs are the school's conscience in the novels: the house that takes the brave is also the one whose members go into the forest and stand in front of the enemy. The Atlas records him through the two objects he left: a hat and a sword.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "salazar-slytherin",
      name: "Salazar Slytherin",
      epithet: "Founder of Slytherin",
      born: "c. 10th century",
      died: "Not stated in the novels",
      people: "Wizard",
      role: "Founder of Hogwarts; founder of Slytherin; builder of the Chamber of Secrets",
      summary: "The founder of Slytherin, a Parselmouth who left Hogwarts and hid a basilisk in the Chamber of Secrets.",
      body: "Salazar Slytherin is one of the four founders of Hogwarts and the one who gave his name to Slytherin house: ambition, cunning, resourcefulness and a taste for pure blood. He was a Parselmouth, able to speak to snakes. When the other founders insisted on teaching Muggle-born students, he left the school, having built a hidden chamber beneath it and left a basilisk there for his true heir to wake.\n\nThe Chamber and its monster are the engine of the second book; Tom Riddle, who calls himself Slytherin's heir, opens it twice. The Atlas records him as the founder whose gift to the school was a grudge.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "rowena-ravenclaw",
      name: "Rowena Ravenclaw",
      epithet: "Founder of Ravenclaw",
      born: "c. 10th century",
      died: "Not stated in the novels",
      people: "Wizard",
      role: "Founder of Hogwarts; founder of Ravenclaw",
      summary: "The founder of Ravenclaw, a scholar whose lost diadem became one of Voldemort's Horcruxes.",
      body: "Rowena Ravenclaw is one of the four founders of Hogwarts and the one after whom Ravenclaw house is named: wisdom, wit and love of learning. She is remembered through her diadem, a crown said to give its wearer wisdom, and through her daughter Helena, who stole the diadem and ran away to Albania. Rowena sent the Bloody Baron to find her daughter; he killed her in a rage and then himself, and both became the ghosts of the castle.\n\nThe diadem passed through Albania to Voldemort's hands and became a Horcrux, then lay for years in the Room of Requirement at Hogwarts. The Atlas records Ravenclaw as the founder whose story is told almost entirely through her lost daughter and her crown.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "helga-hufflepuff",
      name: "Helga Hufflepuff",
      epithet: "Founder of Hufflepuff",
      born: "c. 10th century",
      died: "Not stated in the novels",
      people: "Wizard",
      role: "Founder of Hogwarts; founder of Hufflepuff",
      summary: "The founder of Hufflepuff, who took the students the other founders would not.",
      body: "Helga Hufflepuff is one of the four founders of Hogwarts and the one after whom Hufflepuff house is named: loyalty, patience, hard work and fairness. The Sorting Hat's song remembers her as the founder who said she would take the lot and treat them all alike, the students the other founders might turn away. Her cup was a gold goblet later taken by Voldemort and made into a Horcrux.\n\nHufflepuff's common room lies near the kitchens, and the house's virtues in the books are the quiet ones that the war needs: Cedric Diggory's fairness, the loyalty of the D.A. members who stay. The Atlas records her as the founder whose house is underestimated in every book and proved right in the last.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "james-potter",
      name: "James Potter",
      epithet: "Prongs",
      born: "27 March 1960",
      died: "31 October 1981",
      people: "Pure-blood",
      role: "Marauder; Order of the Phoenix member; Harry's father",
      summary: "Harry's father, a gifted Gryffindor and Marauder who died shielding his family at Godric's Hollow.",
      body: "James Potter is the only son of a wealthy pure-blood family, a Gryffindor at Hogwarts in the 1970s and one of the four Marauders. He is clever, popular and, in his youth, rather too pleased with himself: the Pensieve scenes show him hexing Severus Snape in the corridor while Lily Evans watches with contempt. He grows up, joins the Order of the Phoenix and eventually wins Lily Evans, and they have Harry in 1980.\n\nThe Potters are marked by Trelawney's prophecy. On 31 October 1981 Voldemort attacks their house at Godric's Hollow; James dies without his wand, trying to hold him off for a few seconds so that Lily can take Harry.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "lily-potter",
      name: "Lily Potter",
      epithet: "née Evans",
      born: "30 January 1960",
      died: "31 October 1981",
      people: "Muggle-born",
      role: "Order of the Phoenix member; Harry's mother",
      summary: "Harry's Muggle-born mother, whose sacrifice gave her son a protection Voldemort could not cross.",
      body: "Lily Evans is a Muggle-born witch from Cokeworth, the younger sister of Petunia and the best student in her year at Hogwarts, where she is Head Girl and gifted at Charms and Potions. She befriends Severus Snape as a child and breaks with him when she sees where his friends' beliefs lead; she marries James Potter and joins the Order of the Phoenix. Her sister Petunia's jealousy of her magic is one of the series' oldest wounds.\n\nOn 31 October 1981 Voldemort comes to Godric's Hollow and Lily, given the chance to stand aside, refuses. Her death for Harry becomes the protection that saves him from the Killing Curse and that follows him through the series. The Atlas records her as the series' first and most powerful act of love.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "peter-pettigrew",
      name: "Peter Pettigrew",
      epithet: "Wormtail",
      born: "1960",
      died: "March 1998",
      people: "Not stated in the novels",
      role: "Marauder; Death Eater; Voldemort's servant",
      summary: "The Marauder who betrayed the Potters, one of the series' most pitiable and important traitors.",
      body: "Peter Pettigrew is a Gryffindor in the 1970s and the fourth of the Marauders, an unremarkable boy who attached himself to the popular James and Sirius. The three become Animagi for Remus Lupin's sake and Peter's rat form makes the group's watches on the school's secret passages possible. When the war comes he serves Voldemort as a spy, and he is the Secret Keeper chosen to hide the Potters at Godric's Hollow, a choice that kills them. He frames Sirius for the murders and lives as the Weasley family's rat, Scabbers, for twelve years.\n\nHis return to Voldemort in 1994 brings the first war back to life, and he cuts off his own hand to give the Dark Lord a body. Harry spares his life once and the mercy becomes a debt: in 1998, when Pettigrew hesitates to let the trio be killed, his silver hand chokes him and he dies. The Atlas records him as the series' great lesson about mercy.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "nymphadora-tonks",
      name: "Nymphadora Tonks",
      epithet: "Tonks",
      born: "1973",
      died: "2 May 1998",
      people: "Half-blood",
      role: "Auror; Order of the Phoenix member; Metamorphmagus",
      summary: "The clumsy, brilliant Metamorphmagus Auror who joins the Order, falls in love with Lupin and dies at Hogwarts.",
      body: "Nymphadora Tonks is a young Auror and a Metamorphmagus, able to change her appearance at will, who is sent to collect Harry from the Dursleys in 1995 and joins the Order of the Phoenix. She is warm, funny and accident-prone, and she falls in love with Remus Lupin despite his objections that a werewolf is no match for her. She marries him in 1997 and their son Teddy is born in the spring of 1998.\n\nShe fights at the Battle of Hogwarts and is killed there by Bellatrix Lestrange, her aunt. The Atlas records Tonks as the series' strongest link between its generations: a Black cousin who chooses the Order, an Auror, a mother and one of the war's names.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "kingsley-shacklebolt",
      name: "Kingsley Shacklebolt",
      epithet: "Auror",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Auror; Order of the Phoenix member",
      summary: "The tall, calm Auror of the Order who becomes one of wizarding Britain's most trusted figures after the war.",
      body: "Kingsley Shacklebolt is an Auror and a member of the Order of the Phoenix, a tall, deep-voiced man whose calm authority marks him out even in a war. He guards the Muggle Prime Minister in 1996, talks to the Order's allies and appears at Hogwarts for the first of the battle's approaches. His Patronus is the voice that warns the wedding guests that the Ministry has fallen.\n\nThe last book uses him as one of the Order's few public faces in a regime that has no place for one. After the war he becomes Minister for Magic, the series' postscript to the fallen Ministry, and the Atlas records him as the adult the last chapter trusts with the country.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "aberforth-dumbledore",
      name: "Aberforth Dumbledore",
      epithet: "Keeper of the Hog's Head",
      born: "c. 1884",
      died: "Alive after the Battle of Hogwarts",
      people: "Half-blood",
      role: "Keeper of the Hog's Head; Order of the Phoenix member; Albus Dumbledore's brother",
      summary: "Albus Dumbledore's brother, the Hog's Head's gruff keeper, who helps Harry in the last year and fights at Hogwarts.",
      body: "Aberforth Dumbledore is the younger brother of Albus and Ariana Dumbledore, the keeper of the Hog's Head in Hogsmeade, and a man who has spent decades being angry at his brother. It is in his pub that Trelawney spoke the prophecy, and in it that Dumbledore's Army holds its first meeting. He is gruff, dirty and unsentimental, and he refuses to be part of the Order's leadership: he prefers goats and his own company.\n\nHe keeps watch on Harry through a mirror and comes to his aid in 1998, getting the trio into the castle through a passage, feeding them and fighting in the Battle of Hogwarts. He finally speaks of Ariana's death, the wound he and Albus share. The Atlas records Aberforth as the brother who is right about the war and wrong about the world, and who shows up when it matters.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "bellatrix-lestrange",
      name: "Bellatrix Lestrange",
      epithet: "Lestrange",
      born: "1951",
      died: "2 May 1998",
      people: "Pure-blood",
      role: "Death Eater; Voldemort's most loyal follower",
      summary: "Voldemort's most devoted Death Eater, a Black by birth, who kills Sirius Black and is killed by Molly Weasley.",
      body: "Bellatrix Lestrange, born a Black, is Voldemort's most fanatical follower and the most dangerous witch in his service. She was briefly married to Rodolphus Lestrange, a match arranged by their families that she never pretended to care for; her devotion belongs to the Dark Lord alone. She tortures Frank and Alice Longbottom into madness with the Cruciatus Curse after Voldemort's first fall, and is imprisoned in Azkaban until the mass breakout in 1996.\n\nShe kills Sirius Black at the Department of Mysteries, kills Dobby with her knife, and teaches Draco's task to her nephew with a delight in cruelty. In the Battle of Hogwarts she duels Molly Weasley after aiming at Ginny, and is killed in a moment of pure maternal fury. The Atlas records her as the war's most willing servant.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "lucius-malfoy",
      name: "Lucius Malfoy",
      epithet: "Malfoy patriarch",
      born: "1954",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Malfoy patriarch; Death Eater; Ministry donor",
      summary: "The Malfoy patriarch, a smooth Ministry operator and Death Eater whose failures cost him Voldemort's favour and his family their comfort.",
      body: "Lucius Malfoy is the head of the Malfoy family, a wealthy pure-blood aristocrat who sits on the Hogwarts board of governors and presents himself as a pillar of the Ministry. He is a Death Eater: he keeps his old loyalties hidden in plush leather when they cost, and he answers Voldemort's return with his money and his influence. In 1992 he plants Tom Riddle's diary on Ginny Weasley to open the Chamber again, and in 1995 he leads the Death Eaters in the Department of Mysteries.\n\nThe last books are a long fall: Voldemort takes his wand, then his home, and finally his family's pretense of standing. He survives the war with his wife and son, shamed in the wizarding world's eyes. The Atlas records him as the series' portrait of respectable evil: a man whose real god was comfort.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "narcissa-malfoy",
      name: "Narcissa Malfoy",
      epithet: "née Black",
      born: "1955",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Draco's mother; wife of Lucius Malfoy",
      summary: "Draco's mother, a Black who tells Voldemort the lie that saves Harry and tips the last battle.",
      body: "Narcissa Malfoy, born Narcissa Black, is the youngest of the three Black sisters, the wife of Lucius and the mother of Draco. She is a proud pure-blood who has spent her life inside the Malfoy family's fortunes, and in the sixth and seventh books she watches her son being used as a pawn by Voldemort. The war's strain turns her from a loyal follower into something else: a mother who will lie to the Dark Lord.\n\nAt the Battle of Hogwarts she asks Harry whether Draco is alive; when he tells her yes, she announces that the boy is dead, giving Harry the chance to live. Her lie wins the war as much as any wand. She survives and is not tried, and the Atlas records her as one of the series' most important mothers.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "barty-crouch-jr",
      name: "Barty Crouch Jr.",
      epithet: "Death Eater in the Dark Lord's service",
      born: "1962",
      died: "1995",
      people: "Not stated in the novels",
      role: "Death Eater; impersonates Alastor Moody, 1994–95",
      summary: "The fanatical young Death Eater who escapes Azkaban, impersonates Mad-Eye Moody and turns the Triwizard Cup into the trap that raises Voldemort.",
      body: "Barty Crouch Jr is the son of Barty Crouch Sr, the Ministry's Head of Magical Law Enforcement, and a young Death Eater who took part in the torture of the Longbottoms. His father smuggled him out of Azkaban and kept him hidden under an Imperius Curse at home for years, an imprisonment disguised with an invisibility cloak and forced absolution. In 1994 he breaks free, meets Voldemort, and takes a year-long Polyjuice impersonation of Alastor Moody to teach Defence Against the Dark Arts at Hogwarts.\n\nAs Moody he guides Harry through the tournament, turns the Cup into a Portkey and is unmasked after Voldemort's return; his soul is taken by a dementor before he can testify. The Atlas records him as a fanatic in a house full of booby traps, and the series' clearest warning about a father who loves the law more than his son.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "fenrir-greyback",
      name: "Fenrir Greyback",
      epithet: "Werewolf",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Werewolf",
      role: "Werewolf; Death Eater",
      summary: "The werewolf who bit Remus Lupin as a child, mauls Bill Weasley and leads Greyback's pack for Voldemort.",
      body: "Fenrir Greyback is the werewolf who most terrorises wizarding Britain, a ragged, long-toothed man who prefers to live in the open rather than hide his condition and who has built a following of other werewolves around his appetite. He bites children deliberately and is the one who infected Remus Lupin when Lupin was a boy. He serves Voldemort as a recruiter and a weapon, and his price is permission to hunt.\n\nHe attacks Bill Weasley in the tower raid of 1997 and is at the Battle of Hogwarts, where he mauls Lavender Brown. He is one of the dark figures the war lets in, and the Atlas records him as the series' portrait of cruelty with a reasoned excuse: the werewolf laws and the fear of his kind are as much to blame as he is.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "corban-yaxley",
      name: "Corban Yaxley",
      epithet: "Death Eater",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Not stated in the novels",
      role: "Death Eater; Ministry official",
      summary: "The Death Eater who infiltrates the Ministry and plants the Imperius Curse on Pius Thicknesse.",
      body: "Corban Yaxley is a Death Eater who, after Voldemort's return, uses the Imperius Curse on Pius Thicknesse, the head of Magical Law Enforcement, and through him on others to take the Ministry of Magic from within. He attends the meetings at Malfoy Manor, is among the Death Eaters who attack Harry's escort on the night of the Seven Potters, and becomes one of the faces of the puppet regime in 1997–98.\n\nWhen the trio Apparate out of the Ministry in 1997, Yaxley follows them by seizing Hermione's arm and ends up on the doorstep of Grimmauld Place, forcing them to abandon the house. The Atlas records him as the bureaucrat of the war: a man who takes a government with paperwork and a curse, and whose fall comes with the Ministry's.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "antonin-dolohov",
      name: "Antonin Dolohov",
      epithet: "Death Eater",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Not stated in the novels",
      role: "Death Eater",
      summary: "The Death Eater who killed the Prewett brothers, injured Hermione and duelled at the Department of Mysteries.",
      body: "Antonin Dolohov is a long-serving Death Eater, a tall, dark-haired wizard with a lean, dangerous face, who fought in the first war and was among those convicted after it. He kills Fabian and Gideon Prewett, Molly Weasley's brothers, in the first war and is one of the Death Eaters who breaks out of Azkaban in 1996. At the Department of Mysteries he fights the D.A. and injures Hermione with a curse.\n\nHe takes part in the Battle of Hogwarts, where he is among the Death Eaters attacking the defenders. The Atlas records him as the veteran of the old war who never stopped fighting it.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "igor-karkaroff",
      name: "Igor Karkaroff",
      epithet: "Durmstrang headmaster",
      born: "Not stated in the novels",
      died: "1996",
      people: "Not stated in the novels",
      role: "Death Eater; Headmaster of Durmstrang",
      summary: "The Durmstrang headmaster and former Death Eater who named his fellows at trial and fled when Voldemort returned.",
      body: "Igor Karkaroff is the headmaster of the Durmstrang Institute and a former Death Eater, one of the old order who turned on his fellows after Voldemort's first fall. At his trial he bargains for his freedom by naming other Death Eaters, including Severus Snape, and his evidence is enough to keep him out of Azkaban. He arrives at Hogwarts with the Durmstrang delegation in 1994, proud and oily, and stays as a judge of the Triwizard tasks.\n\nAfter Voldemort's return the Dark Mark on his arm burns and he flees. He is found dead in a shack in the north in 1996, with the Dark Mark over the place where he died. The Atlas records him as a man who bought his life by betraying others and died with the same mark he had tried to escape.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "regulus-black",
      name: "Regulus Black",
      epithet: "R.A.B.",
      born: "1961",
      died: "1979",
      people: "Pure-blood",
      role: "former Death Eater; defected and stole Slytherin's locket",
      summary: "Sirius Black's younger brother, a Death Eater who defected, stole Slytherin's locket and died replacing it in the cave.",
      body: "Regulus Arcturus Black is the younger brother of Sirius Black, the favoured son of a proud pure-blood house, and for a time a Death Eater in Voldemort's service. When he learned that Voldemort had made a Horcrux of Salazar Slytherin's locket, Regulus turned against the Dark Lord, took Kreacher with him to the sea cave and drank the potion that guarded the locket. He left a fake in its place, ordered Kreacher to destroy the real one, and was dragged into the lake by the Inferi.\n\nThe letter he left in the fake locket, signed R.A.B., is the clue that leads Harry and Dumbledore to the cave in the sixth book. The Atlas records Regulus as the one Black who saw the truth too late to live but early enough to act.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "merope-gaunt",
      name: "Merope Gaunt",
      epithet: "Voldemort's mother",
      born: "1905",
      died: "31 December 1926",
      people: "Pure-blood",
      role: "Voldemort's mother",
      summary: "The Gaunt daughter who survived her family's poverty, bewitched Tom Riddle Sr and died giving birth to Voldemort in an orphanage.",
      body: "Merope Gaunt is the daughter of Marvolo Gaunt and the sister of Morfin, the last heir of Slytherin's line in a family fallen into poverty and violence. Her father and brother abuse her, and she falls in love with Tom Riddle Sr, a wealthy Muggle who lives nearby. She uses a love potion to win him, and when she frees him from it he leaves her. She sells her mother's locket for a few galleons and dies in the London orphanage after giving birth on 31 December 1926 to a boy she names Tom Marvolo Riddle.\n\nHer story is told through Dumbledore's memories and the snatches Harry sees in the Pensieve. The Atlas records her as the series' saddest woman, and the reason Voldemort's contempt for love has an origin.",
      sources: [
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "marvolo-gaunt",
      name: "Marvolo Gaunt",
      epithet: "Gaunt patriarch",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Pure-blood",
      role: "Gaunt patriarch; Voldemort's grandfather",
      summary: "The violent Gaunt patriarch who lived in squalor with his son and daughter, proud of the Slytherin bloodline.",
      body: "Marvolo Gaunt is the patriarch of the Gaunts, a gaunt, violent old man living in a rotting shack near Little Hangleton with his son Morfin and his daughter Merope. He clings to the family's descent from Salazar Slytherin and can speak Parseltongue, but the family's gold is long gone and its pride has turned inward into cruelty. He is jailed after attacking the Ministry official Bob Ogden, and the household falls to his son.\n\nHis name survives in the ring he wore, which later became a Horcrux, and in the middle name his grandson took for himself. The Atlas records him as the end of the Gaunt line's pretension: the purest blood in Britain in a house without a floor.",
      sources: [
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "morfin-gaunt",
      name: "Morfin Gaunt",
      epithet: "Gaunt son",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Pure-blood",
      role: "Voldemort's uncle",
      summary: "Marvolo's son, who attacked Tom Riddle Sr and was forced by Voldemort to take the blame for the Riddle murders.",
      body: "Morfin Gaunt is the son of Marvolo and the brother of Merope, a man with a face like a monkey and a hatred for Muggles that is almost his whole character. He attacks Tom Riddle Sr and is jailed for it, and when Merope vanishes his father turns on him for letting her go. Years later Voldemort visits him in the shack, learns what happened and steals his wand, then uses it to kill the Riddles and leaves Morfin to take the blame.\n\nMorfin dies in Azkaban, remembering nothing of the real murderer, and it is his memory that Dumbledore recovers for Harry in the sixth book. The Atlas records him as the family's victim as well as its brute: another Gaunt ground down by a name and a shack.",
      sources: [
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "tom-riddle-sr",
      name: "Tom Riddle Sr.",
      epithet: "Voldemort's father",
      born: "1905",
      died: "1943",
      people: "Muggle",
      role: "Voldemort's father",
      summary: "The wealthy Muggle of Little Hangleton who abandoned Merope Gaunt and was later murdered by their son.",
      body: "Tom Riddle Sr is the only child of the wealthy Riddle family of Little Hangleton, a handsome young man who finds himself, to his shame and disbelief, married to a strange peasant girl after a summer in which he could not recall what happened. When the spell breaks he leaves Merope, returns to his parents' house with the tale of what he was made to do, and is never reconciled to the child she bore.\n\nHe is killed with his parents in 1943 by his own son, who shares his name. The Atlas records him as one of the few Muggles in the story to be given a voice: a man who was wronged and whose son's contempt for him becomes the contempt for ordinary humanity.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "cornelius-fudge",
      name: "Cornelius Fudge",
      epithet: "Minister for Magic",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Minister for Magic, 1990–1996",
      summary: "The Minister for Magic through Harry's early years, a politician who denies Voldemort's return and is removed after the truth comes out.",
      body: "Cornelius Fudge is the Minister for Magic through the first four and a half books, a small, fussy man in a bowler hat who governs by favour, public opinion and the avoidance of trouble. He is dazzled by the rich and the well-connected, and he puts his faith in Malfoy's money and the Daily Prophet's headlines; he visits Harry in the hospital wing, shakes Black's hand at the Three Broomsticks and gives orders that the dementors are not to be questioned. In 1995 he refuses to believe that Voldemort has returned and spends the year discrediting Harry and Dumbledore.\n\nAfter the battle at the Department of Mysteries proves Voldemort's return, Fudge is removed from his post and replaced by Scrimgeour; he is last seen at the Muggle Prime Minister's office trying to keep his dignity. The Atlas records him as the series' portrait of a politician with no convictions beyond his own comfort.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "rufus-scrimgeour",
      name: "Rufus Scrimgeour",
      epithet: "Minister for Magic",
      born: "Not stated in the novels",
      died: "1 August 1997",
      people: "Not stated in the novels",
      role: "Minister for Magic, 1996–1997",
      summary: "The stern Auror turned Minister who resists Voldemort openly and is killed when the Ministry falls.",
      body: "Rufus Scrimgeour is the wizard appointed Minister for Magic in 1996 after Fudge's fall, a former head of the Aurors with a shaggy mane of grizzled hair, a face like an old lion and a war to run. He is determined to fight Voldemort and to be seen to be fighting, but he spends much of his time asking Harry to be the Ministry's poster boy and locking up the wrong people. Harry refuses to be used, and the pair's meetings are exercises in mutual contempt.\n\nWhen the Ministry falls in 1997, Scrimgeour refuses to give up Dumbledore's secrets under torture and is killed, his death announced at the wedding feast. The Atlas records him as the Ministry's last honest hour: not a good politician, but a man who died in his chair.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "barty-crouch-sr",
      name: "Barty Crouch Sr.",
      epithet: "Head of Magical Law Enforcement",
      born: "Not stated in the novels",
      died: "May 1995",
      people: "Not stated in the novels",
      role: "Head of Magical Law Enforcement; Wizengamot judge",
      summary: "The stern Ministry lawman who sent his own son to Azkaban and is later killed by him in the same war.",
      body: "Barty Crouch Sr is the head of the Department of Magical Law Enforcement and one of the most senior officials at the Ministry, a brilliant, proud, self-righteous wizard who runs the trials of the first war and believes in the law with a faith that has no room for mercy. He is in the middle of destroying his own family: he sentences his son Barty Crouch Jr to Azkaban for his part in torturing the Longbottoms, then secretly frees him under an Imperius Curse at home, and his house-elf Winky carries the secret.\n\nDuring the Triwizard Tournament he is murdered by his own son, who has escaped and taken the name and face of Mad-Eye Moody. The Atlas records Crouch as the father of the war's most tangled family: a man who did his duty and lost everything to it.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "ludo-bagman",
      name: "Ludo Bagman",
      epithet: "Head of Magical Games and Sports",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Head of Magical Games and Sports",
      summary: "The cheerful Ministry sports chief who owes money to goblins and owes explanations to everyone.",
      body: "Ludo Bagman is the head of the Department of Magical Games and Sports, a big, friendly, loud man who was a famous Beater for England before he took the desk. He is full of excitement and bad debts: he has lost a great deal of money to goblins and to anyone willing to bet against him, and he spends the fourth book organising the Quidditch World Cup and the Triwizard Tournament while dodging his creditors. He is suspected of passing information to the Death Eaters, and the case against him is never quite made.\n\nHe is cleared by his own cowardice when Voldemort returns and has gone quiet by the sixth book. The Atlas records Bagman as the Ministry's cheerful surface: a man who treats the wizarding world's biggest events as a chance to gamble.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "amelia-bones",
      name: "Amelia Bones",
      epithet: "Head of Magical Law Enforcement",
      born: "Not stated in the novels",
      died: "1996",
      people: "Not stated in the novels",
      role: "Head of Magical Law Enforcement",
      summary: "The fair-minded head of Magical Law Enforcement who is murdered by Voldemort in 1996.",
      body: "Amelia Bones is the head of the Department of Magical Law Enforcement after Crouch, the sister of Edgar Bones and the aunt of Susan Bones, and a serious, fair-minded official who takes the threat of Voldemort seriously even when the Minister will not. She is a member of the Wizengamot and hears Harry's trial in 1995 with a respect that gives him a fair hearing.\n\nIn the sixth book she is murdered by Voldemort himself, a killing that is announced to the Muggle Prime Minister as part of a wave of wizard deaths. The Atlas records her as the Ministry's best officer and one of the war's clearest losses.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "pius-thicknesse",
      name: "Pius Thicknesse",
      epithet: "Minister for Magic",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Not stated in the novels",
      role: "Minister for Magic, 1997–1998, under the Imperius Curse",
      summary: "The Ministry official placed under the Imperius Curse who becomes Voldemort's puppet Minister for Magic.",
      body: "Pius Thicknesse is the head of the Department of Magical Law Enforcement under Scrimgeour, a wizard who is not a Death Eater but is placed under the Imperius Curse by Corban Yaxley and made to serve as the instrument of the takeover. When the Ministry falls in 1997 he is installed as the puppet Minister for Magic, issuing the decrees that turn the Ministry into a department of the Death Eaters' war and create the Muggle-born Registration Commission.\n\nHe is not a villain in himself but a hollowed-out official: the war is conducted through his signature. The Atlas records him as the series' portrait of a government taken by an enchantment.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "vernon-dursley",
      name: "Vernon Dursley",
      epithet: "Harry's uncle",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Muggle",
      role: "Director of Grunnings; Harry's uncle",
      summary: "Harry's uncle, a Muggle drill company director who does his best to keep the wizarding world out of his house.",
      body: "Vernon Dursley is the director of Grunnings, a drill-making firm, and the head of the household at Number Four, Privet Drive, where Harry is left as a baby. He is a large, red-faced, narrow-minded man who despises anything unusual and forbids the word magic in his house. He and Petunia give Harry the cupboard under the stairs and a childhood of chores, and they lie to him about his parents for ten years.\n\nHis attempts to escape the wizarding world are the comic engine of Harry's childhood: the letters, the hut on the rock, the bursts of accidental magic. In the last book he refuses to shake Harry's hand but does take him by the arm as the family leaves under Order protection. The Atlas records him as the ordinary world's worst face.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "petunia-dursley",
      name: "Petunia Dursley",
      epithet: "née Evans",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Muggle",
      role: "Harry's aunt; Lily's sister",
      summary: "Harry's aunt and Lily's jealous sister, who takes him in for the sake of her sister's blood and a family duty.",
      body: "Petunia Dursley, born Petunia Evans, is Lily's older sister, a Muggle who grew up in Cokeworth resenting the sister whose magic took her to Hogwarts. She married Vernon and made a life of keeping the unusual out of doors, but she takes Harry in as a baby after Dumbledore's letter explains that his mother's blood must protect him here. She raises him coldly, and the cupboard under the stairs is hers as much as Vernon's.\n\nIn the last book she is the one who understands what Harry is leaving for, though she cannot say it. Her one moment of unsaid affection is one of the series' clearest portraits of a love buried under envy, and the Atlas records her as the Dursleys' most complicated heart.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "dudley-dursley",
      name: "Dudley Dursley",
      epithet: "Harry's cousin",
      born: "22 June 1980",
      died: "Alive after the Battle of Hogwarts",
      people: "Muggle",
      role: "Son of Vernon and Petunia; Harry's cousin",
      summary: "Harry's spoiled cousin, a childhood bully who grows just enough to shake Harry's hand before the war ends.",
      body: "Dudley Dursley is the Dursleys' only child, born in June 1980 and raised on the belief that the world revolves around him. He is a bully at school and at home, his favourite sport is Harry hunting, and his birthday is the year's central event. A dementor attack in 1995 and the weight of his own self-indulgence begin a slow, awkward change; in the last book he is the one Dursley who asks, in his own way, whether Harry is coming with them.\n\nHe does not become a friend, but he becomes less of a villain: he shakes Harry's hand as the family leaves under guard. The Atlas records him as the series' smallest redemption, and one of its most unexpected.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "marge-dursley",
      name: "Marge Dursley",
      epithet: "Vernon's sister",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Muggle",
      role: "Vernon Dursley's sister; breeder of bulldogs",
      summary: "Vernon's formidable sister, a bulldog breeder who insults Harry's parents and is inflated by his accidental magic in return.",
      body: "Marge Dursley is Vernon Dursley's sister, the owner of a kennel of bulldogs, a large, loud woman with a taste for gin and a fixed belief in discipline and blood. She comes to stay at Privet Drive in 1993 and spends the evening insulting Harry's parents, which causes Harry's accidental magic to inflate her like a balloon; the Ministry's Witches and Wizards come to deflate her and memory-charm her.\n\nThe episode is one of the series' most obvious statements about the danger of an adult's cruelty to a child, and about how much of the Dursleys' world Harry's magic can disturb. The Atlas records Marge as the household's most theatrical villain and a mark of how little Harry can be protected inside it.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        }
      ]
    },
    {
      slug: "dobby",
      name: "Dobby",
      epithet: "Free house-elf",
      born: "Not stated in the novels",
      died: "March 1998",
      people: "House-elf",
      role: "Malfoy house-elf; freed by Harry; Hogwarts kitchen worker",
      summary: "The house-elf who tries to save Harry's life, is freed by him, and dies at Shell Cottage rescuing the trio.",
      body: "Dobby is a house-elf of the Malfoy family until Harry Potter tricks Lucius Malfoy into giving him a sock in 1993, freeing him from servitude. He is small, big-eyed and given to self-punishment for his old master's crimes; he spends his free years as a paid elf at Hogwarts and in the kitchens, and his loyalty to Harry is absolute. He warns Harry of the Chamber in 1992 and gives him the gillyweed that saves him in the second task. In 1998 he Apparates into Malfoy Manor, rescues the trio and the prisoners, and is struck down by Bellatrix's knife as he leaves.\n\nHarry buries him at Shell Cottage, digging the grave himself. The Atlas records Dobby as the series' most beloved non-human character and its first real proof that the wizarding world's Other can be a person with a name.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "kreacher",
      name: "Kreacher",
      epithet: "Black family house-elf",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "House-elf",
      role: "Black family house-elf; later serves Harry",
      summary: "The Black family's poisonous old house-elf, redeemed by Harry's kindness and the story of Regulus's last command.",
      body: "Kreacher is the house-elf of the Black family, old, spiteful and fiercely loyal to the portrait and the memory of Walburga Black. He betrays Sirius Black during the Order's headquarters year and is inherited by Harry, who orders him to stop insulting people but otherwise leaves him to his grudges. Kreacher's rage is the house's own; his insults are the family's opinions in a cracked voice.\n\nWhen Harry gives him Regulus's locket and hears the story of Regulus's last command, Kreacher changes: he leads the house-elves in the Battle of Hogwarts and fights with a kitchen knife. The Atlas records him as the series' proof that kindness works on the wounded, and that the forgotten elves are persons.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "winky",
      name: "Winky",
      epithet: "House-elf of the Crouch family",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "House-elf",
      role: "Crouch family house-elf",
      summary: "The loyal house-elf of Barty Crouch Sr, dismissed after the Quidditch World Cup and left to drink her way through Hogwarts' kitchens.",
      body: "Winky is Barty Crouch Sr's house-elf, short and round and devoted to her master, who is found holding Harry's wand at the scene of the Dark Mark after the Quidditch World Cup and dismissed for the shame. She is innocent: Crouch Jr, hidden under an invisibility cloak, had taken the wand in the chaos. Winky's dismissal leaves her at Hogwarts, where Dobby finds her a place and she drinks butterbeer to forget.\n\nShe is the series' other face of house-elf freedom: Dobby's freedom is joy, Winky's is exile, and the novels refuse to pretend the two are the same. The Atlas records her as one of the books' saddest minor figures.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "griphook",
      name: "Griphook",
      epithet: "Gringotts goblin",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Goblin",
      role: "Gringotts goblin; helps the trio break into the bank",
      summary: "The Gringotts goblin who guides the trio into Bellatrix Lestrange's vault, then takes the sword of Gryffindor for his people.",
      body: "Griphook is a goblin of Gringotts, one of the bank's clerks and a prisoner in Malfoy Manor until the trio's escape in 1998. He agrees to guide Harry, Ron and Hermione into Bellatrix Lestrange's vault in exchange for the sword of Gryffindor, which he insists belongs to the goblins who made it. He is sharp, proud and utterly serious about the goblin right of ownership, and his bargain with Harry is the last act of the wizarding world's oldest dispute.\n\nHe takes the sword after the escape. The Atlas records Griphook as the series' voice of the goblins' grievance: a bank's treasure, a people's craft and a debt the wizards never meant to pay.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "garrick-ollivander",
      name: "Garrick Ollivander",
      epithet: "Wandmaker",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Wandmaker of Diagon Alley",
      summary: "The old wandmaker who sells Harry his holly wand and, held by Voldemort, tells him the truth about the Elder Wand.",
      body: "Garrick Ollivander is the wandmaker of Ollivanders in Diagon Alley, a thin, elderly wizard with pale silver eyes who has been matching wands to witches and wizards for generations. He remembers every wand he has ever sold, including the phoenix feather that gave Harry his scar, the twin wand that Voldemort holds. He is taken by Voldemort in 1996 and held prisoner at Malfoy Manor until Dobby frees him in 1998.\n\nOnce safe, he explains the wandlore that the last book depends on: the Elder Wand's allegiance, the twin cores, and why Harry's wand acted of itself. The Atlas records Ollivander as the series' memory of its own magic, a shopkeeper who turns out to be one of the war's witnesses.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "rita-skeeter",
      name: "Rita Skeeter",
      epithet: "Daily Prophet reporter",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Daily Prophet reporter; unregistered Animagus",
      summary: "The sensationalist reporter who turns into a beetle, is blackmailed by Hermione, and writes Dumbledore's Life and Lies.",
      body: "Rita Skeeter is a reporter for the Daily Prophet, a woman with a honeyed voice, a Quick-Quotes Quill and a talent for getting the worst out of anyone. She is an unregistered Animagus who becomes a beetle to listen at windows, and she uses the ability on Harry, Hermione and the Hogwarts teachers through the fourth and fifth books. Hermione Granger catches her in 1995, keeps her in a jar and blackmails her into silence.\n\nShe returns in the last book as the author of The Life and Lies of Albus Dumbledore, a sensational biography that tells some truths in the worst possible light. The Atlas records her as the series' portrait of the press: dangerous not because she makes things up, but because she twists what is true.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "bathilda-bagshot",
      name: "Bathilda Bagshot",
      epithet: "Wizarding historian",
      born: "Not stated in the novels",
      died: "1997",
      people: "Not stated in the novels",
      role: "Author of A History of Magic; Dumbledore's old friend",
      summary: "The ancient magical historian of Godric's Hollow, whose corpse is used by Voldemort as a trap for Harry.",
      body: "Bathilda Bagshot is the celebrated author of A History of Magic, the Hogwarts textbook, and one of the oldest witches of Godric's Hollow. She was a friend of the Dumbledore family and knew Albus as a young man, and she is the one who tells the world what she remembers — in her own book and in Rita Skeeter's interviews — about the youthful friendship of Dumbledore and Grindelwald. She lives alone in the village when the trio come looking for her.\n\nIn the last book Voldemort has her killed and uses her body, animated by Nagini inside it, as a trap: Harry goes upstairs with her and is nearly taken by the snake. The memory of the real Bathilda's kindness is the bait. The Atlas records her as the historian of the wizarding world and one of its most gruesome casualties.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "gellert-grindelwald",
      name: "Gellert Grindelwald",
      epithet: "Dark wizard",
      born: "c. 1883",
      died: "1998",
      people: "Not stated in the novels",
      role: "Dark wizard of the first half of the twentieth century; Dumbledore's former friend",
      summary: "The dark wizard who was Dumbledore's friend in youth, stole the Elder Wand and was defeated in 1945.",
      body: "Gellert Grindelwald is the dark wizard whose rise preceded Voldemort's, a handsome young man from Durmstrang who dreamed of a world ruled by wizards for the greater good. He came to Godric's Hollow as a boy and there met Albus Dumbledore: the two became inseparable and planned the greater good together, until the death of Ariana Dumbledore broke them apart. Grindelwald stole the Elder Wand from Gregorovitch, built his own prison at Nurmengard and terrorised Europe until Dumbledore defeated him in 1945.\n\nHe is imprisoned in Nurmengard for decades, and in the last book Voldemort visits him there and kills him rather than be told the truth about the wand. The Atlas records Grindelwald as the dark mirror of Dumbledore's own ambition, and the only character whose defeat by Dumbledore was also a personal victory.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "ariana-dumbledore",
      name: "Ariana Dumbledore",
      epithet: "Albus Dumbledore's sister",
      born: "1885",
      died: "1899",
      people: "Half-blood",
      role: "Youngest of the Dumbledore siblings",
      summary: "The Dumbledores' youngest child, hurt by Muggle boys as a girl and killed in the duel that broke her brothers apart.",
      body: "Ariana Dumbledore is the youngest child of Percival and Kendra Dumbledore, the little sister of Albus and Aberforth. When she was six, Muggle boys attacked her after they saw her using magic; the attack left her magic uncontrolled and her mind fragile, and her father attacked the boys in revenge and was imprisoned in Azkaban for life. The family kept Ariana hidden at Godric's Hollow, a decision that became the crack in her brother's youth.\n\nShe was killed in 1899 in a three-way duel — between Albus and Aberforth, and with Gellert Grindelwald present — and no one ever knew whose spell hit her. The memory of Ariana is the wound that defines Aberforth's anger and Dumbledore's silence. The Atlas records her as the series' most quietly tragic life.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "xenophilius-lovegood",
      name: "Xenophilius Lovegood",
      epithet: "Editor of The Quibbler",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Not stated in the novels",
      role: "Editor of The Quibbler; Luna's father",
      summary: "Luna's father, the editor of The Quibbler, who turns Harry over to the Death Eaters when Luna is taken.",
      body: "Xenophilius Lovegood is Luna's father and the editor of The Quibbler, a wizarding magazine of impossible creatures, conspiracy theories and the occasional truth. He raises Luna alone after her mother's death and fills their house at the Rookery with odd artifacts and dangerous ideas. He is the first to explain the Deathly Hallows' symbol to Harry, and then betrays him: the Death Eaters have taken Luna, and he tries to hand Harry over to get her back.\n\nThe plan fails and Harry and the others escape. The Atlas records Xenophilius as the series' portrait of a believer: a man whose fringe beliefs are sometimes right and whose love for his daughter is the one fixed point in his unsettled world.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "augusta-longbottom",
      name: "Augusta Longbottom",
      epithet: "Neville's grandmother",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Pure-blood",
      role: "Neville Longbottom's grandmother; Longbottom matriarch",
      summary: "Neville's formidable grandmother, who raises him after his parents are tortured and expects great things of him.",
      body: "Augusta Longbottom is Neville's grandmother and the formidable matriarch of the Longbottom family, a tall old witch in a stuffed vulture hat who raises Neville after his parents Frank and Alice are tortured into madness by Bellatrix Lestrange. She is strict, proud and hard to please, disappointed by a boy who is not the grandson she wanted; she also goes to St Mungo's every Christmas and cares for her son and daughter-in-law with a devotion she never speaks about.\n\nShe takes Neville to Diagon Alley, buys him his first wand, and at the Battle of Hogwarts she fights against the Death Eaters and is one of the last of the Longbottoms standing. The Atlas records Augusta as the series' unsentimental love, the fierce old guardian who turns out to be worth more than her disappointment.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "olympe-maxime",
      name: "Olympe Maxime",
      epithet: "Beauxbatons headmistress",
      born: "Not stated in the novels",
      died: "Alive after the Battle of Hogwarts",
      people: "Half-giant",
      role: "Headmistress of Beauxbatons",
      summary: "The headmistress of Beauxbatons, a half-giant like Hagrid, whose carriage and students arrive at Hogwarts in 1994.",
      body: "Madame Olympe Maxime is the headmistress of Beauxbatons Academy and arrives at Hogwarts for the Triwizard Tournament with her carriage drawn by winged horses and her students in blue silk. She is tall, handsome and half-giant, as Hagrid recognises, though she denies it with a ferocious dignity; the two of them share a bottle and a tentative friendship over the year. She is a stern but fair judge of the tasks and a protector of her pupils.\n\nAfter the tournament she remains one of the wizarding world's great school leaders, and the Atlas records her as the series' window into the magical schools beyond Britain: a carriage, a set of winged horses and a proud woman who dislikes being told she is a giantess.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "moaning-myrtle",
      name: "Moaning Myrtle",
      epithet: "Ghost of the second-floor bathroom",
      born: "Not stated in the novels",
      died: "1943",
      people: "Ghost",
      role: "Ghost of the second-floor girls' bathroom",
      summary: "The ghost of the Hogwarts bathroom, killed by the basilisk in 1943, who helps Harry and Ron find the Chamber.",
      body: "Myrtle Warren, called Moaning Myrtle, is the ghost of the second-floor girls' bathroom at Hogwarts and one of the series' most talkative spirits. She was a pupil at the school in the 1940s, small, bespectacled and mocked by her classmates, and she was killed in 1943 when she hid in the bathroom and the basilisk, released by Tom Riddle to purge the school of Muggle-born students, caught her eye. She became a ghost and has haunted the bathroom ever since.\n\nIn 1992 she tells Harry and Ron where the Chamber's entrance is and the manner of her death, and the trio brew Polyjuice Potion in her bathroom in the same year. The Atlas records Myrtle as the series' oddest helper and its most literal case of a murder victim who never got to leave the room.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "fawkes",
      name: "Fawkes",
      epithet: "Dumbledore's phoenix",
      born: "Not stated in the novels",
      died: "Reborn from his ashes",
      people: "Phoenix",
      role: "Dumbledore's phoenix",
      summary: "Dumbledore's phoenix, whose tears heal and whose song is the last sign that the war can still be won.",
      body: "Fawkes is Dumbledore's phoenix, a scarlet bird with a long golden tail, who bursts into flame and rises again from his ashes. He brings the sword of Gryffindor to Harry in the Chamber and heals him with tears, blinds the basilisk with his song, and carries Harry and Ginny out of the Chamber. In the Ministry duel of 1996 he swallows a curse meant for Dumbledore and is reborn from his ashes; at Dumbledore's funeral he sings his lament and leaves the school.\n\nThe Atlas records Fawkes as the series' most beautiful symbol of loyalty and renewal, the one creature who chooses his master and sings when a great wizard dies.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "nagini",
      name: "Nagini",
      epithet: "Living Horcrux",
      born: "Not stated in the novels",
      died: "2 May 1998",
      people: "Snake",
      role: "Voldemort's snake; living Horcrux",
      summary: "Voldemort's huge snake, the living Horcrux that kills Snape and is killed by Neville Longbottom.",
      body: "Nagini is Voldemort's enormous snake and the living Horcrux that holds the sixth piece of his soul. He uses her as a killer and a spy: she kills Snape at Voldemort's command in 1998, and Harry meets her through the visions and through the body of Bathilda Bagshot, whom she wears as a disguise. In the early books she is imagined as a pet; in the last she is the last Horcrux left before the Battle of Hogwarts.\n\nNeville Longbottom kills her with the sword of Gryffindor in the Great Hall, and the act ends Voldemort's last protection. The Atlas records her as the Horcrux that is a creature rather than an object, and the one Harry cannot destroy himself.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "helena-ravenclaw",
      name: "Helena Ravenclaw",
      epithet: "The Grey Lady",
      born: "Not stated in the novels",
      died: "Not stated in the novels",
      people: "Ghost",
      role: "Ghost of Ravenclaw Tower; Ravenclaw's daughter",
      summary: "The Grey Lady, Rowena Ravenclaw's daughter, who stole the diadem and tells Harry where Voldemort hid it.",
      body: "Helena Ravenclaw, known as the Grey Lady, is the ghost of Ravenclaw Tower and the daughter of Rowena Ravenclaw. She stole her mother's diadem and fled to a forest in Albania, where Rowena sent the Bloody Baron to find her; he killed her in a rage when she refused to return, and then took his own life, and the two ghosts haunt the school as house ghosts. She carries her shame quietly through the centuries.\n\nWhen Harry asks her about the diadem in 1998, she tells him of her theft and of Voldemort's search in the same forest, and the clue sends him to the Room of Requirement. The Atlas records the Grey Lady as the quiet thread that ties Ravenclaw's family tragedy to the last Horcrux.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "harry-potter",
      name: "Harry Potter",
      epithet: "The Boy Who Lived",
      born: "31 July 1980",
      people: "Half-blood",
      role: "Seeker, Gryffindor pupil, later leader of Dumbledore's Army",
      summary: "Survivor of Voldemort's attack in 1981, raised by the Dursleys, who ends both of Voldemort's bids for power.",
      body: "The only child of James and Lily Potter, Harry was fifteen months old when Voldemort's curse rebounded on him at Godric's Hollow, leaving a scar and a name he grew up not knowing. He spent ten years at Number Four, Privet Drive, sleeping in the cupboard under the stairs until letters from Hogwarts began arriving. At eleven he learned he was a wizard and boarded the train from Platform Nine and Three-Quarters.\n\nAt Hogwarts he was sorted into Gryffindor, played Seeker from his first year, and opposed Voldemort again and again: the half-restored figure seeking the Stone, the returned Dark Lord in 1995, the war that followed. In his last year he learns that a piece of Voldemort's soul lives in him and that his own death is part of Dumbledore's plan; he walks into the forest and survives. He marries Ginny Weasley and has three children.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "wikipedia-harry-potter"
        }
      ],
      died: "Alive in the epilogue of Deathly Hallows"
    },
    {
      slug: "hermione-granger",
      name: "Hermione Granger",
      epithet: "Top of her year",
      born: "19 September 1979",
      people: "Muggle-born",
      role: "Prefect, co-founder of Dumbledore's Army",
      summary: "Muggle-born Gryffindor, first in her year, whose research and rule-breaking carry Harry and Ron through the war against Voldemort.",
      body: "Hermione Granger is the daughter of two Muggle dentists and the best student in her year at Hogwarts. On the train to school she is bossy and bookish; by Halloween, after the troll in the girls' bathroom, she has two friends worth keeping. She reads like a lifeline. Her knowledge of potions, curses and the school's history supplies the plan when Harry and Ron have only nerve.\n\nHer willingness to break rules grows with her. She brews Polyjuice Potion in her second year, uses a Time-Turner in her third to attend extra lessons, founds S.P.E.W. in her fourth to argue for house-elf rights, and co-founds Dumbledore's Army in her fifth. In the final war she travels with Harry, identifies the Horcruxes and destroys the cup of Hufflepuff with a basilisk fang. She marries Ron Weasley in the epilogue.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ],
      died: "Alive in the epilogue of Deathly Hallows"
    },
    {
      slug: "ron-weasley",
      name: "Ron Weasley",
      epithet: "Keeper and Prefect",
      born: "1 March 1980",
      people: "Pure-blood",
      role: "Gryffindor Keeper and Prefect",
      summary: "Harry's first friend at Hogwarts, sixth son of the Weasley family, whose loyalty is tested and proved during both wars against Voldemort.",
      body: "Ron Weasley grows up at the Burrow with five older brothers, hand-me-down robes and a family that is warm, loud and never rich. He meets Harry on the Hogwarts Express and becomes his closest friend, sharing his dormitory in Gryffindor Tower. The pair's disagreements are real and quick: Ron resents his family's poverty, feels overlooked beside Harry, and walks out during the Horcrux hunt in the last book. He comes back.\n\nHis school career runs on stubbornness and nerve. He plays Keeper for Gryffindor from his fifth year and wins the Quidditch Cup in his sixth, and he is made Prefect in his fifth. In the war he destroys Slytherin's locket with the sword of Gryffindor and fights at the Battle of Hogwarts. He marries Hermione.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ],
      died: "Alive in the epilogue of Deathly Hallows"
    },
    {
      slug: "albus-dumbledore",
      name: "Albus Dumbledore",
      epithet: "Headmaster of Hogwarts",
      born: "1881",
      died: "30 June 1997",
      people: "Half-blood",
      role: "Headmaster of Hogwarts; leader of the Order of the Phoenix",
      summary: "Hogwarts headmaster, leader of the Order of the Phoenix, and the planner of Voldemort's defeat.",
      body: "Albus Dumbledore is the headmaster of Hogwarts, the wizard Voldemort avoided confronting, and the older brother of Aberforth. He was born in 1881, and as a young man was linked with Gellert Grindelwald; he defeated Grindelwald in 1945 and later took the headmaster's chair. He backs Harry from the first year onward, explaining little and arranging much.\n\nHis past is told late in the series. The death of his sister Ariana in his youth left a wound he never fully discussed; the ring he puts on in 1996 is a Horcrux and curses his hand. He asks Severus Snape to kill him when the time comes, so that Draco Malfoy need not, and dies in June 1997. His letters, memories and delays continue to steer Harry through the last year.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "severus-snape",
      name: "Severus Snape",
      epithet: "The Half-Blood Prince",
      born: "9 January 1960",
      died: "2 May 1998",
      people: "Half-blood",
      role: "Potions master, Head of Slytherin, double agent",
      summary: "Hogwarts potions master, Slytherin house head and double agent whose love for Lily Potter turns him against Voldemort.",
      body: "Severus Snape was the half-blood son of a Muggle father and a witch mother, raised in a shabby house at Spinner's End. At Hogwarts he was sorted into Slytherin and became friends with Lily Evans; the friendship broke after he joined a crowd of aspiring Death Eaters and turned on her with a blood slur. Years later he came to Dumbledore with the part of the prophecy he had overheard and asked him to protect the Potters.\n\nAfter Voldemort killed Lily and James, Snape became a double agent. He taught Potions at Hogwarts, headed Slytherin House, and protected Harry while treating him with contempt. He kills Dumbledore on the Astronomy Tower in 1997 and briefly runs the school under the Death Eaters. Voldemort kills him at the Shrieking Shack in 1998; the memories he gives Harry reveal the long deception and his Patronus, a doe.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "voldemort",
      name: "Lord Voldemort",
      epithet: "He Who Must Not Be Named",
      born: "31 December 1926",
      died: "2 May 1998",
      people: "Half-blood",
      role: "Dark Lord; founder and leader of the Death Eaters",
      summary: "Tom Riddle, the orphan who became Lord Voldemort, led two wars and split his soul to escape death.",
      body: "Tom Marvolo Riddle was born on 31 December 1926 to Merope Gaunt and a Muggle father who left her. He grew up in an orphanage, came to Hogwarts as a Slytherin and discovered the Chamber of Secrets, which he opened in 1943 and blamed on Rubeus Hagrid. He took the name Lord Voldemort, gathered followers and split his soul into Horcruxes to escape death.\n\nThe first war lasted about a decade and ended on Halloween 1981, when the curse he aimed at Harry rebounded and destroyed his body. He spent years as a spirit, shared Quirrell's body for a time, and returned in June 1995 by taking Harry's blood in a ritual at Little Hangleton. He took control of the Ministry in 1997 and met his end in the Great Hall at Hogwarts on 2 May 1998, when his own Killing Curse turned back.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "wikipedia-harry-potter"
        }
      ]
    },
    {
      slug: "minerva-mcgonagall",
      name: "Minerva McGonagall",
      epithet: "Deputy Headmistress",
      born: "4 October",
      people: "Half-blood",
      role: "Transfiguration professor and Head of Gryffindor",
      summary: "Transfiguration teacher, Gryffindor head and deputy headmistress, one of Hogwarts' most steadfast defenders against Voldemort.",
      body: "Minerva McGonagall teaches Transfiguration at Hogwarts, heads Gryffindor House and serves as deputy headmistress under Dumbledore. She is a stern, precise witch who can turn into a tabby cat and who keeps order in the school without raising her voice. She is strict in class and quietly generous outside it: she arranges for Harry to have a Nimbus 2000 in his first year and lets him join the Quidditch team.\n\nWhen Voldemort returns she joins the Order of the Phoenix. After Dumbledore's death she carries on at Hogwarts as head of Gryffindor and deputy headmistress, and she confronts Snape when he moves against the students in 1998. In the Battle of Hogwarts she organizes the evacuation, then duels Voldemort in the Great Hall alongside Kingsley Shacklebolt and Horace Slughorn. She survives the war.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "hp-lexicon"
        }
      ],
      died: "Alive in the epilogue of Deathly Hallows"
    },
    {
      slug: "sirius-black",
      name: "Sirius Black",
      epithet: "Padfoot",
      born: "1959",
      died: "June 1996",
      people: "Pure-blood",
      role: "Animagus; Harry's godfather; Order of the Phoenix member",
      summary: "James Potter's best friend and Harry's godfather, an Animagus who escaped Azkaban and died fighting Death Eaters.",
      body: "Sirius Black was born into a wealthy pure-blood family he despised; at Hogwarts he was sorted into Gryffindor and became inseparable from James Potter, Remus Lupin and Peter Pettigrew. To keep Remus company during his transformations, Sirius learned to become a large black dog and James a stag. The four mapped the castle's passages as the Marauders. Sirius joined the Order of the Phoenix and was James and Lily's chosen Secret Keeper, until he switched the role to Peter.\n\nPeter betrayed the Potters. Sirius chased him, was outmanoeuvred and took the blame for the murder of Peter and twelve Muggles. He spent twelve years in Azkaban, the first prisoner to escape, and after the truth came out he hid as a dog and kept watch over Harry. He fought at the Department of Mysteries in 1996 and fell through the veil, killed by Bellatrix Lestrange.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        }
      ]
    },
    {
      slug: "luna-lovegood",
      name: "Luna Lovegood",
      epithet: "Ravenclaw's dreamer",
      born: "13 February 1981",
      people: "Half-blood",
      role: "Ravenclaw pupil and Dumbledore's Army member",
      summary: "Ravenclaw daughter of The Quibbler's editor, a kind and fearless friend who believes in things others dismiss.",
      body: "Luna Lovegood is the daughter of Xenophilius Lovegood, publisher of The Quibbler, and grew up in a house full of odd news and unproven creatures. Her mother died in an accident when Luna was nine, and Luna speaks of her plainly, without comforting herself or her listener. She is sorted into Ravenclaw, one year below Harry, and joins Dumbledore's Army in her fourth year. She is calm, blunt and unembarrassed.\n\nShe flies with Harry and the others to the Department of Mysteries at the end of that year. In December 1996 Death Eaters seize her from the Hogwarts Express and hold her at Malfoy Manor; Dobby frees her in 1998. She fights at the Battle of Hogwarts. Her belief in unseen things is not a joke to the books; it is a kind of courage.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      died: "Alive in the epilogue of Deathly Hallows"
    },
    {
      slug: "draco-malfoy",
      name: "Draco Malfoy",
      epithet: "The Malfoy heir",
      born: "5 June 1980",
      people: "Pure-blood",
      role: "Slytherin Seeker and prefect",
      summary: "Slytherin Seeker and prefect, the Malfoy heir, whose family's service to Voldemort turns him into a reluctant servant.",
      body: "Draco Malfoy is the only child of Lucius and Narcissa Malfoy and grows up in Malfoy Manor believing blood and money put him above most others. He meets Harry on the Hogwarts Express and offers friendship; refused, he becomes a rival for six years. He is sorted into Slytherin, plays Seeker on the house Quidditch team and is made a prefect in his fifth year. He mocks the Weasleys, Hermione and Harry's friends, and works through his father's influence.\n\nIn his sixth year Voldemort orders him to kill Dumbledore. Draco struggles; he repairs a vanishing cabinet, lets Death Eaters into the school, but lowers his wand on the Astronomy Tower. He flees with his family. In the last book he refuses to identify Harry at Malfoy Manor, and his mother later lies to Voldemort. He survives the war and is seen in the epilogue with a wife and son.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      died: "Alive in the epilogue of Deathly Hallows"
    }
  ],
  locations: [
    {
      slug: "great-hall",
      name: "The Great Hall",
      kind: "LANDMARK",
      parentSlug: "hogwarts",
      summary: "Hogwarts' central hall, where meals, the Sorting and assemblies are held under an enchanted ceiling.",
      body: "The Great Hall is the largest chamber of Hogwarts: four long house tables, a fifth high table for the staff, floating candles and an enchanted ceiling that mirrors the weather. The Sorting Ceremony happens here on the first night of every year, the house hourglasses count points along the wall, and the school takes its meals beneath the same sky.\n\nBy the final book the Hall has become the school's political stage: the Sorting is challenged, the school feasts through a year of terror, and the Battle of Hogwarts begins and ends in its doorway. Voldemort addresses the defenders of the school here, and the bodies of the battle are laid out along the dais. The Atlas treats the Hall as the volume's anchor room: every year of the series passes through it.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "chamber-of-secrets",
      name: "The Chamber of Secrets",
      kind: "LANDMARK",
      parentSlug: "hogwarts",
      summary: "Salazar Slytherin's hidden chamber beneath Hogwarts, entered through a bathroom sink and guarded by a basilisk.",
      body: "The Chamber of Secrets is a long, torch-lit stone room deep below the school, built by Salazar Slytherin and hidden from the other founders. Its entrance is in the second-floor girls' bathroom: a tap marked with a snake opens a slide into the underground passage, and only a Parselmouth can open it. It holds a carved statue of Slytherin, the bones of a basilisk and a pool.\n\nTom Riddle opens it in 1943 and again, through Ginny Weasley's diary, in 1993. Harry enters in his second year, kills the basilisk with the sword of Gryffindor and destroys Riddle's diary with a fang. In the last book Harry, Ron and Hermione return to the Chamber to collect fangs for destroying Horcruxes.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "black-lake",
      name: "The Black Lake",
      kind: "REGION",
      parentSlug: "hogwarts",
      summary: "The great lake below Hogwarts castle, home to merpeople and the setting of the Triwizard's second task.",
      body: "The Black Lake lies below the cliffs of Hogwarts, a deep dark lake that first-years cross by boat on their first night. Merpeople have a village on its floor and a giant squid lives in its water. In Goblet of Fire the second task sends the champions into the lake to rescue hostages held by the merpeople.\n\nIt is also where Dumbledore's funeral is held on the shore in the sixth book, and where the school gathers to see him go. The Atlas marks the lake as a region because the wizarding community under its surface is one of the series' several peoples, not a decorative piece of landscape.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "quidditch-pitch",
      name: "The Quidditch Pitch",
      kind: "LANDMARK",
      parentSlug: "hogwarts",
      summary: "The oval stadium of the Hogwarts Quidditch teams, with raised goal hoops and towers for the spectators.",
      body: "The Quidditch pitch is an oval field at Hogwarts enclosed by tall stands, with three hoops at each end and the teams' changing rooms beneath the seats. Its grass is kept long and springy, and the school plays inter-house matches here through the season. Harry plays Seeker on it from his first year, catches the Snitch in his mouth against Hufflepuff in his third, and learns the game in Oliver Wood's early morning drills.\n\nIt is where Harry first flies in public, where the dementors come to the match in his third year, and where the Gryffindor team's fortunes mark the mood of each school year. The Atlas uses it as one of the castle's few purely joyful places.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "hagrids-hut",
      name: "Hagrid's Hut",
      kind: "LANDMARK",
      parentSlug: "hogwarts",
      summary: "Hagrid's stone hut at the edge of the Forbidden Forest, with its pumpkin patch and his garden.",
      body: "Hagrid's hut stands at the edge of the Forbidden Forest, beyond the school gates: a stone building with a single smoke-stained room, a bed in the corner and a garden of enormous pumpkins. A crossbow hangs over the hearth and a large black dog lies by the fire when the story begins. It is where Harry and Ron take tea in their first year and where Hagrid retreats after bad news.\n\nThe hut is the first wizarding home Harry visits, the nursery of Norbert the dragon and of Buckbeak the hippogriff, and the place where Hagrid's half-brother Grawp sleeps in the garden. Its fires stay lit through the darkest years, and its owner carries the school's stubborn loyalty through the final battle.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "three-broomsticks",
      name: "The Three Broomsticks",
      kind: "LANDMARK",
      parentSlug: "hogsmeade",
      summary: "The famous Hogsmeade pub kept by Madam Rosmerta, meeting place of teachers, pupils and the Order alike.",
      body: "The Three Broomsticks is Hogsmeade's best-known inn, kept by Madam Rosmerta, with a low-ceilinged room of rough wooden tables, a fire, butterbeer and a great many goblets. It is where Hogwarts pupils go on their Hogsmeade weekends, where Harry first hears the story of Sirius Black from the teachers in 1993, and where the Order and Ministry officials meet and drink.\n\nIt is also a site of the war: in the sixth book Madam Rosmerta is put under the Imperius Curse and made to pass the cursed necklace to Katie Bell and to watch the school. The Atlas keeps the pub as the village's public room, where news and danger pass between tables.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "honeydukes",
      name: "Honeydukes",
      kind: "LANDMARK",
      parentSlug: "hogsmeade",
      summary: "The Hogsmeade sweet shop, famous for fudge, chocolate and its secret passage from Hogwarts.",
      body: "Honeydukes is Hogsmeade's confectioner, selling chocolate frogs, fizzing whizzbees, sugar quills and the shop's celebrated fudge. It sits on the High Street, its windows stacked with sweets, and it is a fixture of every Hogsmeade weekend. A passage from a one-eyed witch statue at Hogwarts opens into its cellar, so the trio can reach Hogsmeade in secret through the shop.\n\nThe shop is a small emblem of the ordinary magic the series loves: the sweets are made, packaged and sold to children whose school year is otherwise threatened. In the Atlas it is the Hogsmeade landmark of the pupil's world, along with the pub and the post office.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "shrieking-shack",
      name: "The Shrieking Shack",
      kind: "LANDMARK",
      parentSlug: "hogsmeade",
      summary: "The most haunted house in Britain, in truth the tunnel hideout where Lupin endured his transformations.",
      body: "The Shrieking Shack stands on a hill outside Hogsmeade, boarded and shuttered, given out to be the most haunted house in Britain. It was built for Remus Lupin, whose werewolf transformations could not be concealed in the castle; a tunnel runs to it from beneath the Whomping Willow, and the villagers heard his screams through the walls and thought the house was full of ghosts.\n\nIn 1994 the truth comes out in its creaking upper room, where Sirius Black, Remus Lupin, Peter Pettigrew and Snape are gathered around Harry and Hermione. Later it is the place Voldemort's snake kills Severus Snape in 1998, and the scene of the memories that turn Harry's understanding of Snape around. The Atlas marks it as the volume's most misleading place.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "hogs-head",
      name: "The Hog's Head",
      kind: "LANDMARK",
      parentSlug: "hogsmeade",
      summary: "Hogsmeade's shabby back-street pub, kept by Aberforth Dumbledore and the birthplace of the prophecy and the D.A.",
      body: "The Hog's Head is a small, grubby pub in a side street of Hogsmeade, its windows thick with dirt and its clientele plainly used to privacy. It is kept by Aberforth Dumbledore, brother of the headmaster. In 1980 Sybill Trelawney spoke the prophecy to Dumbledore in its private room, and in 1995 the first meeting of Dumbledore's Army is held here, and the students sign their names.\n\nBecause of Aberforth the pub stands outside the Ministry's eye: he lets the students meet there and he helps Harry in the final year. The Atlas notes it as the most deliberately unimpressive room in Hogsmeade and one of the most important.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "gringotts",
      name: "Gringotts",
      kind: "LANDMARK",
      parentSlug: "diagon-alley",
      summary: "The wizarding bank, a marble hall above a maze of vaults carved into the rock beneath Diagon Alley.",
      body: "Gringotts' street front is a white marble building with goblin doorkeepers, a long counter where goblins weigh and store treasure, and a chandelier of gold. Behind the counter the bank drops into a maze of vaults reached by cart on rails through the dark and guarded by curses, enchantments and a dragon. Witches and wizards store their gold there, and the deepest vaults are the safest places in Britain.\n\nThe bank is the setting of two of the series' most famous set pieces: the attempt on the Philosopher's Stone in 1991 and the break-in and escape on the dragon in 1998. The Atlas links the bank to its goblin staff and to the vaults the Death Eaters use as a fortress.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "ollivanders",
      name: "Ollivanders",
      kind: "LANDMARK",
      parentSlug: "diagon-alley",
      summary: "The narrow wand shop on Diagon Alley where every Hogwarts pupil in the series buys a wand.",
      body: "Ollivanders is a narrow, dusty shop on Diagon Alley with a single wand on a faded purple cushion in the window and rows of wand boxes stacked to the ceiling. Garrick Ollivander sells wands here, matching a witch or wizard to one of them by a process of trial and trust. Harry buys his holly and phoenix feather wand there in 1991, and the shop's memory of the Potters and the Riddles runs deep.\n\nIn the sixth and seventh books Ollivander is taken and held by Voldemort, and his knowledge of wandlore turns out to be part of Voldemort's search for the Elder Wand. The shop remains the series' image of wandlore as craft, not commodity.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "leaky-cauldron",
      name: "The Leaky Cauldron",
      kind: "LANDMARK",
      parentSlug: "diagon-alley",
      summary: "The shabby inn and gateway between Muggle London and Diagon Alley, kept by Tom.",
      body: "The Leaky Cauldron is an old, dark inn on a Muggle street near Charing Cross Road, easy for ordinary people to overlook. Its back door opens onto Diagon Alley through a brick wall tapped in the right place. The pub's landlord is Tom, the clientele is a mixture of wizards and the odd stranger, and the upstairs rooms have served Harry as a bed for the night on his first visit to the wizarding world.\n\nIt is the series' threshold: Hagrid brings Harry through it in 1991, it is where the Weasleys stay and where the trio escape to after the wedding in 1997, and it is the last place the Death Eaters guard the ordinary world from. The Atlas treats it as the border between the two Britains.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "knockturn-alley",
      name: "Knockturn Alley",
      kind: "LANDMARK",
      parentSlug: "diagon-alley",
      summary: "The dark, twisting street off Diagon Alley where black-market shops sell things the Ministry would rather they did not.",
      body: "Knockturn Alley is a narrow side street leading off Diagon Alley, as dark and crooked as its name. Its shops sell poisons, dark artifacts and things that do not please the Ministry: Borgin and Burkes is the largest, selling cabinets, cursed objects and a hand of glory. Harry ends up there by mistake in 1992, and it is where Lucius Malfoy goes angrily after the family's disgrace in 1994.\n\nIt is also the site of Voldemort's early employment: Tom Riddle works at Borgin and Burkes after leaving school, and the alley's trade in dark objects helps pay for his first Horcruxes. The Atlas keeps it as one point for the whole alley, because the books give no map of it.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "department-of-mysteries",
      name: "The Department of Mysteries",
      kind: "LANDMARK",
      parentSlug: "ministry-of-magic",
      summary: "The sealed, silent floor of the Ministry where the Unspeakables study time, death, thought and space.",
      body: "The Department of Mysteries is a ring of plain black doors behind the Ministry's Atrium, worked by silent Unspeakables who never speak of what they do there. Its rooms hold the Hall of Prophecy, with shelves of glass orbs; the room of Time, full of clocks and Time-Turners; the room of Death, with the veiled archway that whispers; and rooms of Space and Thought. All but the Hall of Prophecy are kept dark.\n\nIt is where Voldemort lures Harry in 1996 and where the Battle of the Department of Mysteries is fought, destroying the prophecy and most of the Time-Turners and taking Sirius Black's life. The Atlas treats it as the Ministry's deepest secret, and its chambers as the series' most literal underworld.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "grimmauld-place",
      name: "12 Grimmauld Place",
      kind: "LANDMARK",
      summary: "The Black family's grim London house, hidden behind a Fidelius Charm and the headquarters of the Order.",
      body: "Twelve Grimmauld Place is a tall Georgian townhouse in a row of Muggle houses, added after the others and hidden from them by a Fidelius Charm. Inside it is dark and dusty, filled with the Black family's silver, dark objects and portraits, and the screaming portrait of Walburga Black. Sirius Black leaves it to Harry, and Dumbledore makes it the Order of the Phoenix's headquarters in 1995.\n\nThe house is abandoned in 1997 when a Death Eater follows the trio there, and Kreacher's fate is bound to it until Harry inherits him. The Black family tapestry on its wall gives the volume its family history, and the house stands as the Order's seat and the last of the old wizarding houses.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "malfoy-manor",
      name: "Malfoy Manor",
      kind: "SETTLEMENT",
      summary: "The Malfoys' great house in Wiltshire, Voldemort's headquarters after his return and a dungeon for his captives.",
      body: "Malfoy Manor is a large, grand house in Wiltshire with a peacock-dotted approach, a drawing room and deep dungeons beneath the floor. It belongs to Lucius and Narcissa Malfoy and is the seat of the Death Eaters after Voldemort's return: he holds meetings there, keeps captives in its cellar and uses its great table as his court. Bellatrix keeps her own rooms, and the Malfoys' once-proud household becomes the Dark Lord's lodging.\n\nThe manor is where Harry, Ron, Hermione and their friends are brought after capture in 1998, where Dobby reappears to rescue them, and where Harry's scar tells him the truth about Malfoy's wand. The Atlas treats the house as the second capital of the second war, the mirror of Hogwarts.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "shell-cottage",
      name: "Shell Cottage",
      kind: "SETTLEMENT",
      summary: "Bill and Fleur's seaside house in Cornwall, the safe house of the last book and Dobby's grave.",
      body: "Shell Cottage is a small whitewashed house on a cliff above the sea in Cornwall, with a shell pattern in the name and an unruly garden. It belongs to Bill Weasley and Fleur Delacour after their wedding and becomes the trio's safe house after the escape from Malfoy Manor. Dobby is buried in its garden, under a stone Harry carves. It is the quietest place in the last book: tea, sea air, and the planning of the Gringotts break-in.\n\nThe Atlas uses the cottage to mark the last of the war's homelands: after the Burrow, Grimmauld Place and the tent, Shell Cottage is the last house the survivors can rest in before the battle.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "spinners-end",
      name: "Spinner's End",
      kind: "SETTLEMENT",
      summary: "The bleak street of Snape's childhood and the house where he lived before Hogwarts took him.",
      body: "Spinner's End is a cobbled street of small brick houses on a canal, in a town the novels do not name, where Severus Snape lived as a child and where he hides Narcissa Malfoy and Bellatrix Lestrange in 1996. Its house has a sparsely furnished room, a single bookcase, and a window looking out on the murky water. The house belonged to Snape's mother's family and is a picture of a loveless inheritance.\n\nThe place is also where the reader sees Snape's double life at its most exposed: he offers an Unbreakable Vow with Narcissa over Draco's task, and Bellatrix suspects him. The Atlas notes it as a settlement outside the three centres, because the series' sense of Snape needs the mean street as much as it needs the castle.",
      sources: [
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "little-hangleton",
      name: "Little Hangleton",
      kind: "SETTLEMENT",
      summary: "The Muggle village near the Riddle House and Gaunt shack, where Voldemort returns to a body.",
      body: "Little Hangleton is a small Muggle village in a valley, dominated by the great house on the hill that belongs to the Riddle family. A church, a graveyard and a pub line its street; the Gaunt shack lies in a hollow beyond the village, and the Riddle House has stood empty since the family was murdered.\n\nIn 1995 Peter Pettigrew brings Voldemort back to the Riddle House and the graveyard beside the church, and the third task's Cup brings Harry there. The graveyard is where Voldemort's new body rises and Cedric Diggory is killed. The Atlas makes the village the south of the wizarding map, distant from Hogwarts and the war's first stage.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "riddle-house",
      name: "The Riddle House",
      kind: "LANDMARK",
      parentSlug: "little-hangleton",
      summary: "The old mansion above Little Hangleton where Voldemort's father lived and where the Dark Lord hides in 1994.",
      body: "The Riddle House is the great stone house on the hill above Little Hangleton, with stables, a terrace and a garden, belonging to the Riddles until the murders of 1943. After the deaths it stands empty, kept by an old gardener, Frank Bryce, and children dare each other to break into its grounds. Voldemort and Pettigrew return to it in 1994 and use it as the staging point for the resurrection in the graveyard.\n\nFrank Bryce is killed there for overhearing the plan, the first death in the book that bears his name. The house carries the origin of Voldemort in one scene: the father whose blood he despises, the servants he uses, and the village he never belonged to.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "kings-cross",
      name: "King's Cross Station",
      kind: "LANDMARK",
      summary: "The London railway terminus whose hidden platform hides the Hogwarts Express, and the place where Harry meets Dumbledore between life and death.",
      body: "King's Cross Station is a great London railway terminus of platforms and steel walkways, the Muggle front before the hidden platform. Hagrid buys Harry his ticket here in 1991, the Weasleys help him through the barrier, and wizarding families gather on the platform on the first of September each year.\n\nThe station also gives its name to the last book's most important scene: after Voldemort's curse, Harry wakes in a bright, empty King's Cross with Dumbledore beside him, to choose between returning and going on. The Atlas treats the station as both a real place and the series' threshold between death and choice.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "platform-nine-and-three-quarters",
      name: "Platform Nine and Three-Quarters",
      kind: "LANDMARK",
      parentSlug: "kings-cross",
      summary: "The hidden platform between platforms nine and ten at King's Cross, where the Hogwarts Express leaves for school.",
      body: "Platform Nine and Three-Quarters is the platform built behind the barrier between platforms nine and ten at King's Cross Station, reached by running straight at the wall with a ticket in hand. The scarlet Hogwarts Express waits there on the morning of 1 September, and the Weasleys, Potters and every other wizarding family see their children off at it. It is the gateway between the Muggle and wizarding worlds and the start of every school year.\n\nThe platform also reappears at the end of the series as the place where Harry, nineteen years later, sends his own children to Hogwarts. The Atlas marks it as the threshold the entire series passes through.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "hogwarts",
      name: "Hogwarts",
      kind: "LANDMARK",
      summary: "A castle school in the north, home to four houses and the teaching of British magic for a thousand years.",
      body: "Hogwarts School of Witchcraft and Wizardry is a castle in the northern hills, built beside a lake and run as a boarding school. Four houses, Gryffindor, Slytherin, Ravenclaw and Hufflepuff, were founded by the school's four founders; each takes its students from the Sorting Ceremony in the Great Hall, which doubles as dining hall and assembly room. The castle contains classrooms, the library, the hospital wing, staff rooms, dormitories and a network of secret passages and hidden rooms, including the Room of Requirement.\n\nThe grounds hold the black lake, greenhouses and the Forbidden Forest. The school is reached by train from Platform Nine and Three-Quarters in London, then by boats for first years and carriages for the rest. It is the main stage of the series: the Chamber of Secrets lies beneath it, classes are taught in its towers and dungeons, and the final battle is fought through its halls.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "wikipedia-hogwarts"
        }
      ]
    },
    {
      slug: "hogsmeade",
      name: "Hogsmeade",
      kind: "SETTLEMENT",
      summary: "The only all-wizarding village in Britain, a short walk from Hogwarts and home to its sweetshops, pubs and station.",
      body: "Hogsmeade is the only village in Britain inhabited entirely by wizards, and the one place older Hogwarts students may visit on set weekends. Its high street holds Honeydukes sweet shop, Zonko's joke shop, the Three Broomsticks, the Hog's Head, an owl post office and Gladrags Wizardwear. The Hogwarts Express stops at Hogsmeade station, and the Shrieking Shack stands on a hill at the village edge, reputed to be the most haunted building in Britain.\n\nA passage from Honeydukes' cellar leads to Hogwarts, and the village is linked to the school by road and track. Hogsmeade appears repeatedly: the first Dumbledore's Army meeting is held at the Hog's Head in 1995, and the prophecy that marked Harry was overheard there years before. By the last book the village is patrolled by Death Eaters, and students are evacuated through it during the Battle of Hogwarts.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "diagon-alley",
      name: "Diagon Alley",
      kind: "LANDMARK",
      summary: "A hidden London street of wizarding shops, banks and publishers, reached through the Leaky Cauldron off Charing Cross Road.",
      body: "Diagon Alley is a cobbled street hidden behind the Leaky Cauldron, a dingy pub on Charing Cross Road that only witches and wizards can see. A brick wall at the back of the pub's courtyard opens at the touch of a wand. The street is the main shopping centre of British wizardkind: Gringotts bank at the far end, Ollivanders wand shop, Flourish and Blotts booksellers, Madame Malkin's robes, the Magical Menagerie, Potage's Cauldron Shop and the Apothecary, and Weasleys' Wizard Wheezes, opened in 1996.\n\nKnockturn Alley, a dark side street, runs off it and sells objects better not discussed; Borgin and Burkes is its best-known shop. Diagon Alley is where Harry first buys his school things in 1991 and where he, Ron and Hermione meet before term. The Leaky Cauldron is its gateway from the Muggle world, and the street stays hidden from ordinary Londoners.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "the-burrow",
      name: "The Burrow",
      kind: "SETTLEMENT",
      summary: "The Weasley family's tall, crooked house in the countryside, a warm refuge that becomes an Order safe house.",
      body: "The Burrow is the Weasley family home, a house built upward in a series of rooms that lean at odd angles and are held together by magic. It is reached across fields, with chickens in the yard, an orchard and a pond. Inside are a kitchen with a clock that shows where each family member is, a dark attic with a ghoul, the twins' room, and enough beds for seven children and a guest. Harry spends several summers there and thinks of it as his second home.\n\nThe house becomes a refuge during the second war. Order members gather there in 1997 to plan Harry's escort, and the wedding of Bill Weasley and Fleur Delacour is broken up by Death Eaters as the Ministry falls. Harry, Ron and Hermione set out on their Horcrux hunt from the wreckage of the wedding, and the Order gathers its strength there afterwards.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "privet-drive",
      name: "Privet Drive",
      kind: "SETTLEMENT",
      summary: "The Dursley family's house in Little Whinging, Surrey, where Harry grew up in the cupboard under the stairs.",
      body: "Number Four, Privet Drive is a neat brick house in Little Whinging, Surrey, home to Vernon and Petunia Dursley and their son Dudley. It has a driveway, a garden, a living room and a kitchen; Harry lived in the cupboard under the stairs for ten years before a letter arrived addressed to him there. The house is ordinary on purpose. Petunia is Lily's sister, and the blood protection from Lily's sacrifice keeps Voldemort and his followers at bay while Harry is there.\n\nHarry returns to Privet Drive each summer, even after he learns to travel by magic; Dumbledore's protection holds as long as he calls it home. In 1997 the Order moves him out before his seventeenth birthday, because the protection ends when he comes of age. The Dursleys go into hiding under Order guard, and the house is left empty.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "ministry-of-magic",
      name: "The Ministry of Magic",
      kind: "LANDMARK",
      summary: "The underground headquarters of Britain's wizarding government, with courts, departments and a public atrium in London.",
      body: "The Ministry of Magic is the government of British wizards, hidden beneath the streets of London. Visitors arrive through a disused telephone box and descend to the atrium, a long hall with a golden fountain; lifts carry officials down to the departments. The Ministry runs the Wizengamot courts, the Department of Magical Law Enforcement, the Department for the Regulation and Control of Magical Creatures, the Department of International Magical Cooperation, the Department of Magical Transportation and the Department of Mysteries.\n\nIn 1996 Harry is tried in one of its courtrooms, and the Department of Mysteries is the scene of the battle that follows. In 1997 Death Eaters seize the building, install Pius Thicknesse as Minister and set up a commission that puts Muggle-borns on trial. The Ministry is recaptured after Voldemort's defeat, and its records and courts are used again in the war's aftermath.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "azkaban",
      name: "Azkaban",
      kind: "LANDMARK",
      summary: "A remote island prison in the northern sea, guarded by Dementors for most of its history.",
      body: "Azkaban is a wizarding prison on a rocky island in the northern sea, a fortress whose prisoners are held by Dementors, the hooded creatures that feed on happiness and memory. The Ministry of Magic administers it. Its inmates included followers of Voldemort after the first war, and for years the place was considered escape-proof; only Sirius Black, an Animagus, got out, in 1993, because the Dementors could not sense him in dog form.\n\nIn January 1996 a mass breakout freed ten Death Eaters, including Bellatrix Lestrange, and by then the Dementors had left Azkaban to join Voldemort. The prison remains the Ministry's symbol of punishment and fear. Many of the Death Eaters who escaped punishment after 1981 had once been held there, and after Voldemort's fall it receives its prisoners again.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "godrics-hollow",
      name: "Godric's Hollow",
      kind: "SETTLEMENT",
      summary: "The village where the Potter family was attacked in 1981, and where Harry later learns the Potters' and Dumbledores' history.",
      body: "Godric's Hollow is a small village with a church, a square, shops and old cottages, named for Godric Gryffindor. It is known to wizards for the house where James and Lily Potter lived and died, which stands ruined and marked in the village. The war memorial in the square becomes a statue of the Potter family when a witch or wizard passes. The graveyard holds the graves of Lily and James, of Kendra and Ariana Dumbledore and of Ignotus Peverell, and Bathilda Bagshot, the historian, lived there.\n\nHarry and Hermione visit in December 1997. They find the Potters' grave and the strange sign of the Deathly Hallows on Ignotus Peverell's stone. At Bathilda's house they walk into a trap set by Voldemort and barely escape an attack by his snake.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "forbidden-forest",
      name: "The Forbidden Forest",
      kind: "REGION",
      parentSlug: "hogwarts",
      summary: "A dense forest on the edge of Hogwarts, home to centaurs, unicorns, Acromantulas and other creatures.",
      body: "The Forbidden Forest covers the hills and slopes beside Hogwarts and is, as its name says, out of bounds to students. It is patrolled by gamekeepers, chiefly Rubeus Hagrid, who lives in a hut at the forest's edge. The forest holds a herd of centaurs who read the stars, a unicorn herd, an Acromantula colony led by Aragog and a herd of thestrals, visible only to those who have seen death. Detentions take students into the trees at night, and the forest is easy to get lost in.\n\nThe forest is also a refuge and a battleground. Voldemort hides there in 1991, Firenze lives there after his herd turns on him, and in 1998 the centaurs and thestrals charge out of the trees during the Battle of Hogwarts. After the war the forest remains the school's boundary and its most watched wilderness.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "room-of-requirement",
      name: "The Room of Requirement",
      kind: "LANDMARK",
      parentSlug: "hogwarts",
      summary: "A hidden chamber on Hogwarts' seventh floor that takes the shape of whatever its seeker most needs.",
      body: "The Room of Requirement is a secret room on the seventh floor of Hogwarts, opposite a wall hanging of Barnabas the Barmy. A witch or wizard who paces past the door three times while thinking of what they need will find it: a classroom, a place to hide, a firing range, a bathroom, a dormitory for an army. It can hold far more than the corridor outside suggests, including a vast store of objects that students have hidden over the years.\n\nHarry finds it in his fifth year and uses it as the headquarters of Dumbledore's Army. Draco works on the vanishing cabinet inside it in his sixth year. In 1997 Voldemort hides one of his Horcruxes there among the clutter; Harry finds the diadem of Ravenclaw, and the room is destroyed by Fiendfyre during the battle. The diadem is lost in the fire.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    }
  ],
  factions: [
    {
      slug: "dumbledores-army",
      name: "Dumbledore's Army",
      kind: "ORGANIZATION",
      seat: "The Room of Requirement, Hogwarts",
      accent: "#8a6d1f",
      summary: "The student defence league founded by Hermione Granger in 1995 to teach the Defence Against the Dark Arts that the school would not.",
      body: "Dumbledore's Army is the student group Hermione Granger founds in 1995 so that pupils can teach each other Defence Against the Dark Arts under Dolores Umbridge's useless class. It meets in the Room of Requirement, signs its founding parchment and carries the coin, each a Protean-charmed Galleon that passes messages and the date of the next meeting. Its first name was Defence Association, changed at Ginny Weasley's suggestion.\n\nThe group is betrayed by Marietta Edgecombe, breaks up after Dumbledore's removal, and lives on in its members who fight at the Department of Mysteries and later at Hogwarts. The Ministry's denial of Voldemort and its refusal to teach the subject are what the Army answers; the Atlas sees it as the series' model of students making the institution teach.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "We are the D.A."
    },
    {
      slug: "ministry-of-magic",
      name: "The Ministry of Magic",
      kind: "INSTITUTION",
      seat: "The Ministry of Magic, London",
      accent: "#1f3a5f",
      summary: "The government of wizarding Britain, housed beneath London, which runs the law, the bank of records and Azkaban.",
      body: "The Ministry of Magic is the government of wizarding Britain, housed beneath the streets of London and led by a Minister for Magic. Its departments cover magical law enforcement, magical accidents, the regulation of magical creatures, magical games and sports, and international cooperation. The Wizengamot sits within it as the high court. It keeps Azkaban, employs dementors, and writes the Statute of Secrecy into daily practice.\n\nThe series makes the Ministry both an instrument of protection and a bureaucracy that fails: it condemns Sirius Black without trial, denies Voldemort's return, puts Harry Potter on trial, and is seized by Death Eaters in 1997. Its officers range from the earnest to the monstrous, and its story is one of the novels' strongest arguments for institutional courage.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "Order, secrecy, control."
    },
    {
      slug: "hogwarts-school",
      name: "Hogwarts School of Witchcraft and Wizardry",
      kind: "INSTITUTION",
      seat: "Hogwarts Castle",
      accent: "#6b2737",
      summary: "The boarding school of wizarding Britain, founded around 990 and divided into four houses named for its founders.",
      body: "Hogwarts School of Witchcraft and Wizardry is the boarding school of wizarding Britain, founded around 990 by Gryffindor, Slytherin, Ravenclaw and Hufflepuff. It teaches seven years of magic to pupils sorted into four houses, with a headmaster, a deputy headmistress and a staff of specialists from Transfiguration to Divination, Potions to Herbology. Its motto, never tickle a sleeping dragon, is one of the few jokes the institution admits.\n\nThe school is the series' true centre: the Chamber beneath it, the Room of Requirement, the forest and lake around it, and the final battle within its walls. Its leadership changes hands three times in the last year and its students run its resistance. The Atlas treats the school as an institution in its own right because so much of the plot is a fight for who gets to run it.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "Draco dormiens nunquam titillandus."
    },
    {
      slug: "gringotts",
      name: "Gringotts Wizarding Bank",
      kind: "INSTITUTION",
      seat: "Diagon Alley, London",
      accent: "#5b4a1f",
      summary: "The only wizarding bank of Britain, cut into the rock beneath Diagon Alley and run by goblins.",
      body: "Gringotts Wizarding Bank is the only bank of wizarding Britain, cut into the chalk under Diagon Alley and staffed by goblins. Its vaults run deep underground, guarded by enchantments, curses and a dragon; its carts run on rails through the dark. Witches and wizards trust it with their gold, their heirlooms and the secrets they wish to keep, from the Malfoys' vault to the Philosopher's Stone in 1991.\n\nThe series puts Gringotts at the centre of two stories: the attempt on the Philosopher's Stone in 1991, and the break-in of 1998, when Harry, Ron, Hermione and Griphook take Helga Hufflepuff's cup. The goblins' resentment of wizarding ownership of goblin-made objects complicates every visit, and the Atlas notes that the bank's neutrality is never quite neutral.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "Fortius quo fidelius."
    },
    {
      slug: "wizengamot",
      name: "The Wizengamot",
      kind: "INSTITUTION",
      seat: "The Ministry of Magic, London",
      accent: "#3c2f5c",
      summary: "The high court and council of wizarding Britain, which hears trials, debates law and sits above the Ministry.",
      body: "The Wizengamot is the high court and council of wizarding Britain, made up of witches and wizards who hear trials and debate law. It sits in the Ministry's chambers, and its members range from judges to heads of household, among them Dumbledore as chief warlock and Dolores Umbridge as Senior Undersecretary. It is the body that clears Harry Potter's name and labels Sirius Black a fugitive.\n\nIt also passes the Ministry's harshest laws in the last book, including the Muggle-born Registration Commission, and is quietly turned back after Voldemort's fall. The Atlas marks it as the institution where the series' legal questions are decided, for good and for ill, from the trial of Igor Karkaroff to the last gathering of witches and wizards in the Great Hall.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "The law of the wizarding world."
    },
    {
      slug: "marauders",
      name: "The Marauders",
      kind: "OTHER",
      seat: "Hogwarts",
      accent: "#6d4c41",
      summary: "James Potter, Sirius Black, Remus Lupin and Peter Pettigrew: the four Gryffindor friends who made the Marauder's Map.",
      body: "The Marauders were four Gryffindor boys at Hogwarts in the 1970s: James Potter, Sirius Black, Remus Lupin and Peter Pettigrew. James, Sirius and Peter learned to become Animagi in secret to keep Lupin company during his full-moon transformations, and the four of them left the school with an enchanted map of its passages and rooms under the names Moony, Wormtail, Padfoot and Prongs.\n\nThey were friends before they were anything else, and their adult lives divided them: James and Lily joined the Order, Peter turned to Voldemort, and Sirius was blamed for the Potters' deaths. In the Atlas the Marauders are not a formal order but a bond the series takes seriously, whose map is still the most useful object in Harry's hands.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "I solemnly swear that I am up to no good."
    },
    {
      slug: "gryffindor",
      name: "Gryffindor",
      kind: "HOUSE",
      seat: "Gryffindor Tower, Hogwarts",
      accent: "#7f0909",
      summary: "Hogwarts' house of courage and nerve, founded by Godric Gryffindor and represented by a lion in scarlet and gold.",
      body: "Gryffindor is one of the four houses of Hogwarts, founded by Godric Gryffindor and marked with a lion, its colours scarlet and gold. The Sorting Hat puts there students who prize courage, daring and nerve. Its common room and dormitories are in Gryffindor Tower, entered through a portrait of the Fat Lady who demands a password, and its ghost is the Nearly Headless Nick. The house's sword, set with rubies, appears out of the Sorting Hat when a Gryffindor needs it.\n\nGryffindor is where Harry, Ron and Hermione are sorted, and where most of the series' central pupils live. Its courage is not the same as safety: Gryffindors are killed in both wars, and the house's readiness to act lands its members in trouble. The house wins the cup in Harry's first year after a last-minute award of points, ending Slytherin's long run of victories.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "wikipedia-hogwarts"
        }
      ],
      motto: "Where dwell the brave at heart."
    },
    {
      slug: "slytherin",
      name: "Slytherin",
      kind: "HOUSE",
      seat: "The dungeons, Hogwarts",
      accent: "#1a472a",
      summary: "Hogwarts' house of ambition and cunning, founded by Salazar Slytherin, marked by a serpent and housed in the dungeons.",
      body: "Slytherin is the Hogwarts house founded by Salazar Slytherin, with a serpent for its emblem and green and silver for its colours. It selects students who show ambition, cunning and a talent for getting their way. Its common room lies in the dungeons behind a stone wall, reached with a password, and its ghost is the Bloody Baron. Slytherin stands for early ideas about blood: its founder distrusted Muggle-born students and left the school rather than accept them, and the Chamber of Secrets he built beneath the castle holds a basilisk.\n\nThe house's reputation is coloured by its most famous alumnus, Tom Riddle, and by the many Death Eaters who came from it, but its pupils are not all villains. Severus Snape, its head of house, was a double agent. Slytherin won the House Cup for years running before Harry arrived and is Gryffindor's great rival.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "wikipedia-hogwarts"
        }
      ],
      motto: "Any means to achieve their ends."
    },
    {
      slug: "ravenclaw",
      name: "Ravenclaw",
      kind: "HOUSE",
      seat: "Ravenclaw Tower, Hogwarts",
      accent: "#222f5b",
      summary: "Hogwarts' house of wit and learning, founded by Rowena Ravenclaw, with an eagle emblem and blue and bronze colours.",
      body: "Ravenclaw is the house founded by Rowena Ravenclaw, the most learned of the four founders, and takes students who value intelligence, curiosity and cleverness. Its emblem is an eagle and its colours are blue and bronze. The common room sits high in Ravenclaw Tower and is entered not by a password but by answering a riddle posed by the eagle knocker, so a student from another house can get in by knowing the answer. Its ghost is the Grey Lady, Rowena's daughter Helena, and its lost treasure is the diadem of Ravenclaw, said to sharpen the mind of its wearer.\n\nLuna Lovegood is its best-known pupil in the series, and Cho Chang and the Grey Lady also matter to the plot. In the last book Harry learns from the Grey Lady where the diadem was hidden and retrieves it from the Room of Requirement, where it is destroyed.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "wikipedia-hogwarts"
        }
      ],
      motto: "Wit and learning above all."
    },
    {
      slug: "hufflepuff",
      name: "Hufflepuff",
      kind: "HOUSE",
      seat: "Near the kitchens, Hogwarts",
      accent: "#ecb939",
      summary: "Hogwarts' house of diligence and loyalty, founded by Helga Hufflepuff and marked by a badger in yellow and black.",
      body: "Hufflepuff is the house founded by Helga Hufflepuff, who is remembered for opening her school to students of every background. Its emblem is a badger and its colours yellow and black. Hufflepuff chooses students who are patient, hardworking and loyal, and it carries a reputation, unfairly held, as the house for those who are neither clever nor brave. Its common room is near the kitchens, reached by tapping the right barrel in the right rhythm, and its ghost is the Fat Friar.\n\nHufflepuff's relic is a cup that once belonged to its founder, later made a Horcrux by Voldemort and destroyed by Hermione. Its pupils include Cedric Diggory, killed in the Triwizard Tournament in 1995, and Susan Bones, Ernie Macmillan and Zacharias Smith. The house does its share at the Battle of Hogwarts, and its loyalty is treated by the books as a strength rather than a joke.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "wikipedia-hogwarts"
        }
      ],
      motto: "Just and loyal, unafraid of toil."
    },
    {
      slug: "order-of-the-phoenix",
      name: "The Order of the Phoenix",
      kind: "ORGANIZATION",
      seat: "12 Grimmauld Place, London",
      accent: "#b3541e",
      summary: "The secret society founded by Dumbledore to fight Voldemort, active in both wars and rebuilt in 1995.",
      body: "The Order of the Phoenix is a secret society of witches and wizards founded by Albus Dumbledore to oppose Voldemort. Its first membership included James and Lily Potter, Sirius Black, Remus Lupin, Peter Pettigrew, the Longbottoms and others; a photograph of the original Order is kept at Grimmauld Place. The first Order was shattered by betrayal and the Potters' deaths in 1981.\n\nAfter Voldemort's return in 1995 Dumbledore rebuilt the Order, with headquarters at 12 Grimmauld Place, Sirius's family home. Members watch, guard, spy and carry messages, and Severus Snape serves as a double agent inside Voldemort's camp. Dumbledore dies in 1997, but the Order fights on under its surviving members, at the Battle of Hogwarts and in the final confrontation with Voldemort.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "Resistance begins with loyalty."
    },
    {
      slug: "death-eaters",
      name: "The Death Eaters",
      kind: "ORGANIZATION",
      seat: "Malfoy Manor",
      accent: "#3b1a2a",
      summary: "Voldemort's inner circle of marked followers, believers in pure-blood supremacy who served him in two wars.",
      body: "The Death Eaters are Voldemort's followers, recruited from wizarding families who accept his claim that birth and blood determine a person's worth. They carry the Dark Mark on the inner left forearm, a skull with a snake protruding from its mouth, and receive his summons by touching it. In the first war they tortured and killed Muggle-born and Muggle families and their opponents; after Voldemort fell in 1981 many claimed they had been controlled by the Imperius Curse and returned to ordinary life.\n\nThey reorganised after his return in 1995. A mass breakout from Azkaban in 1996 freed the most dangerous of them, and in 1997 they took over the Ministry of Magic, installed Pius Thicknesse as Minister and ran a commission that put Muggle-borns on trial. Voldemort governs through them from Malfoy Manor. They are defeated with him at the Battle of Hogwarts in May 1998.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      motto: "One master, one mark."
    }
  ],
  events: [
    {
      slug: "chamber-of-secrets-built",
      name: "Slytherin builds the Chamber of Secrets",
      dateLabel: "c. 1000",
      sortYear: 1000,
      certainty: "APPROXIMATE",
      eraSlug: "founders-era",
      summary: "Salazar Slytherin leaves Hogwarts and seals a basilisk in a hidden chamber beneath the school.",
      body: "When the founders disagreed over whether Muggle-born pupils should be admitted, Salazar Slytherin left the school. Before he went he built a hidden chamber deep beneath the castle, leaving a basilisk inside it and arranging that only his true heir could open it.\n\nThe other three founders searched for the chamber and never found it. The legend of the Heir of Slytherin survives for a thousand years and is the engine of Chamber of Secrets, in which Tom Riddle opens it and Harry kills the serpent.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "riddle-family-murdered",
      name: "The Riddle family is murdered",
      dateLabel: "c. 1943",
      sortYear: 1943,
      certainty: "APPROXIMATE",
      eraSlug: "the-riddle-years",
      summary: "Tom Riddle kills his father and grandparents at the Riddle House in Little Hangleton.",
      body: "Tom Marvolo Riddle, sixteen years old and newly certain of being Slytherin's heir, goes to Little Hangleton to confront the father who abandoned his mother. He murders Tom Riddle Sr and his parents in their house on the hill. The Muggle authorities suspect the gardener Frank Bryce, then release him, and the village never solves the crime.\n\nVoldemort's patricide is the act that frees him to take his father's name and reject it in the same gesture: the boy who kills the Riddles becomes Lord Voldemort. The Atlas dates the murders from Dumbledore's memories and marks the year approximate.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "first-horcruxes",
      name: "Riddle makes his first Horcruxes",
      dateLabel: "c. 1943–1945",
      sortYear: 1943,
      certainty: "APPROXIMATE",
      eraSlug: "the-riddle-years",
      summary: "Riddle uses his father's murder and the death of Hepzibah Smith to begin splitting his soul into Horcruxes.",
      body: "After the death of Myrtle Warren in the Chamber, Riddle begins the work of dividing his soul. He turns the diary into a Horcrux, then the ring; later he kills Hepzibah Smith for the locket and the cup and makes more Horcruxes from the founder relics he collects and the diadem he finds in Albania.\n\nThe novels state that there were six by the time of Voldemort's first fall, and the Atlas marks the dates of those first murders approximate, pieced from Dumbledore's memories in Half-Blood Prince. The making of Horcruxes is the root of the series' seven-book plot.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "defeat-of-grindelwald",
      name: "Dumbledore defeats Grindelwald",
      dateLabel: "1945",
      sortYear: 1945,
      certainty: "ESTABLISHED",
      eraSlug: "the-riddle-years",
      summary: "Dumbledore defeats the dark wizard Gellert Grindelwald and takes the Elder Wand.",
      body: "The dark wizard Gellert Grindelwald, once Dumbledore's closest friend and the lodestar of his youth, is defeated by Dumbledore in a duel in 1945. Dumbledore takes Grindelwald's wand, the Elder Wand, without knowing the whole of its legend, and Grindelwald is imprisoned in Nurmengard, the fortress he built.\n\nThe date appears in the novels through Dumbledore's Chocolate Frog card, and the duel's private cost is told at the end of Deathly Hallows. The Atlas ties the 1945 date to the Riddle years because it is the other great victory of Dumbledore's generation, run in parallel with Voldemort's rise.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "order-of-the-phoenix-founded",
      name: "The Order of the Phoenix is founded",
      dateLabel: "c. 1970",
      sortYear: 1970,
      certainty: "APPROXIMATE",
      eraSlug: "first-wizarding-war",
      summary: "Dumbledore gathers the secret society that will fight Voldemort through the first war.",
      body: "With the Ministry unable or unwilling to act, Dumbledore founds the Order of the Phoenix, a secret society of witches and wizards pledged to oppose Voldemort and his Death Eaters. The first Order includes James and Lily Potter, Sirius Black, Remus Lupin, Peter Pettigrew, the Longbottoms, the Prewetts, the Weasleys and others.\n\nIt is an underground army rather than a public institution, and many of its members are killed in the war. After Voldemort's fall in 1981 it disbands; Dumbledore rebuilds it in 1995 and it carries the resistance in the second war. The founding date is approximate and rests on the adults' ages in the novels.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "prophecy-at-the-hogs-head",
      name: "Trelawney speaks the prophecy",
      dateLabel: "early 1980",
      sortYear: 1980,
      certainty: "APPROXIMATE",
      eraSlug: "first-wizarding-war",
      summary: "Sybill Trelawney's vision to Dumbledore sets the terms of Voldemort's search for the child of the prophecy.",
      body: "Sybill Trelawney, then a young candidate for the Divination post, is interviewed by Dumbledore at the Hog's Head. In the middle of their conversation she falls into a trance and speaks the prophecy: the one with the power to vanquish the Dark Lord will be born to parents who have thrice defied him, at the end of the seventh month, and the Dark Lord will mark him as an equal.\n\nSnape hears part of it before he is discovered and carries it to Voldemort, the act that sends Voldemort after Harry and Lily. The prophecy is preserved in the Hall of Prophecy in the Department of Mysteries, and its full text is only revealed in the Department's battle. The date is fixed by the phrase sixteen years ago in the fifth book.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "longbottoms-tortured",
      name: "The Longbottoms are tortured",
      dateLabel: "c. 1981–1982",
      sortYear: 1981,
      certainty: "APPROXIMATE",
      eraSlug: "interwar-years",
      summary: "Bellatrix Lestrange and her companions torture Frank and Alice Longbottom into madness.",
      body: "After Voldemort's fall, key Death Eaters refuse to accept it: they seek information about him. Four of them — Bellatrix and Rodolphus Lestrange, Barty Crouch Jr and Rabastan Lestrange — torture the Aurors Frank and Alice Longbottom with the Cruciatus Curse until their minds are broken. The Longbottoms are permanently damaged and live in St Mungo's Hospital after that.\n\nTheir son Neville is raised by his grandmother, and the crime is the reason Neville becomes one of the series' quiet heroes. The date is not stated precisely; the Atlas marks it approximate and places it in the Interwar Years.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        }
      ]
    },
    {
      slug: "chamber-of-secrets-reopened",
      name: "The Chamber of Secrets is opened again",
      dateLabel: "1992–1993",
      sortYear: 1992,
      certainty: "ESTABLISHED",
      eraSlug: "interwar-years",
      summary: "Ginny Weasley's diary opens the Chamber of Secrets, which petrifies four students and ends with the diary's destruction.",
      body: "Fifty years after Tom Riddle first opened the Chamber, Lucius Malfoy slips Riddle's diary into Ginny Weasley's cauldron. Over the school year the diary possesses her, she releases the basilisk, and a series of pupils are petrified. The school is in fear, Dumbledore is removed, and Hagrid is suspected and taken to Azkaban.\n\nHarry and Ron follow the spiders into the forest and find the entrance through Myrtle's bathroom; Harry enters the Chamber, kills the basilisk and stabs the diary. Ginny recovers, the petrified pupils are restored with mandrakes, and the school year ends. The Atlas dates this event by the school year.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        }
      ]
    },
    {
      slug: "quidditch-world-cup-attack",
      name: "The attack at the Quidditch World Cup",
      dateLabel: "August 1994",
      sortYear: 1994,
      certainty: "ESTABLISHED",
      eraSlug: "interwar-years",
      summary: "Death Eaters rampage through the campsite at the Quidditch World Cup, and the Dark Mark appears again.",
      body: "After the championship match between Ireland and Bulgaria, Death Eaters in masks attack the campsite, burn tents and terrorise Muggle families. They are dispersed by the Ministry, and the Dark Mark is cast over the trees by an unknown hand. The Muggle family caught in the middle are memory-charmed by the Ministry.\n\nThe night marks the return of the Death Eaters to open action and plants the first sign that Voldemort's followers are gathering again. The Atlas dates it from the August following the match and places it in the last summer of the Interwar Years.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        }
      ]
    },
    {
      slug: "triwizard-tournament",
      name: "The Triwizard Tournament",
      dateLabel: "1994–1995",
      sortYear: 1994,
      certainty: "ESTABLISHED",
      eraSlug: "interwar-years",
      summary: "Three schools contest three tasks and the Cup lets death through: Harry is entered and the Cup is made into a Portkey.",
      body: "Hogwarts hosts the revived Triwizard Tournament with Beauxbatons and Durmstrang. The champions are Cedric Diggory, Fleur Delacour, Viktor Krum and, unexpectedly, Harry Potter, whose name is submitted by an unknown hand. The tasks are a dragon, a lake rescue and a maze; the Cup is to take the winner to the heart of the maze.\n\nThe Cup is turned into a Portkey that carries Harry and Cedric to the Little Hangleton graveyard, where Pettigrew kills Cedric and uses Harry's blood to restore Voldemort. The tournament's rules and its ending are the hinge of Goblet of Fire; the Atlas places it in the Interwar Years because the second war is not yet declared.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "battle-of-the-department-of-mysteries",
      name: "The Battle of the Department of Mysteries",
      dateLabel: "June 1996",
      sortYear: 1996,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      summary: "Dumbledore's Army battles Death Eaters at the Ministry; Sirius Black is killed and Voldemort's presence is revealed.",
      body: "Voldemort lures Harry to the Department of Mysteries by planting a vision of Sirius Black. Harry, Ron and Hermione, with Neville, Ginny and Luna, enter the Hall of Prophecy; the Order follows, and the room fills with a fight against Death Eaters. The prophecy is destroyed in the struggle, Sirius Black falls through the veil in the room of Death, and Voldemort himself takes the field.\n\nDumbledore arrives and duels Voldemort, who flees after the Ministry's staff witnesses him. The battle exposes the return of Voldemort to the wizarding public, ends Harry's fifth year, and turns the war open. The Atlas dates it at the close of the school year.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "death-of-dumbledore",
      name: "The death of Albus Dumbledore",
      dateLabel: "30 June 1997",
      sortYear: 1997,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      summary: "By prior arrangement with Dumbledore, Snape kills him on the Astronomy Tower after a Death Eater raid.",
      body: "The Death Eaters enter Hogwarts through a vanishing cabinet on the night of 30 June 1997; Draco Malfoy is under orders from Voldemort to kill Dumbledore. Dumbledore is weakened by the curse on the ring, and on the Astronomy Tower he asks Snape to act. Snape casts the Killing Curse and flees with the Death Eaters.\n\nDumbledore had arranged his own death in advance to spare Draco and to protect the plan that depends on Snape's standing with Voldemort. He is buried on the shore of the Black Lake at Hogwarts, and the war enters its last year. The Atlas dates it from the events of Half-Blood Prince.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "battle-of-the-seven-potters",
      name: "The Battle of the Seven Potters",
      dateLabel: "27 July 1997",
      sortYear: 1997,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      summary: "The Order flies Harry from Privet Drive under a decoy force of Polyjuice doubles; Moody dies.",
      body: "On the evening Harry Potter's seventeenth birthday makes the Dursleys' protection expire, the Order sends a convoy of brooms, creatures and a motorbike to Number Four, Privet Drive. Six companions take Polyjuice Potion to become copies of Harry, and Voldemort's Death Eaters pursue them through the dark.\n\nThe real Harry escapes with Hagrid, but Alastor Moody is killed and Hedwig dies on the flight. The operation is the opening of Deathly Hallows and the last time the Order is shown acting openly in Harry's home area.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "escape-from-malfoy-manor",
      name: "The escape from Malfoy Manor",
      dateLabel: "March 1998",
      sortYear: 1998,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      summary: "Dobby saves Harry, Ron, Hermione and the prisoners from the Malfoys, at the cost of Dobby's life.",
      body: "Captured by Snatchers and brought to Malfoy Manor, Harry, Ron and Hermione are held while Bellatrix tortures Hermione, and other prisoners — Griphook, Ollivander, Luna and Dean — are kept in the cellar. Dobby Apparates into the drawing room, comes to the rescue and takes everyone out; Harry seizes the Malfoys' wands as they escape.\n\nDobby is struck by Bellatrix's knife as he Apparates on the way out and dies at Shell Cottage, where Harry buries him. The escape delivers the trio, the goblin and the wandmaker to safety, and gives them the information they need to break into Gringotts.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "gringotts-break-in",
      name: "The break-in at Gringotts",
      dateLabel: "1 May 1998",
      sortYear: 1998,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      summary: "Harry, Ron, Hermione and Griphook enter Bellatrix Lestrange's vault and take Helga Hufflepuff's cup.",
      body: "Disguised by Polyjuice Potion and guided by Griphook, the trio break into Gringotts to reach Bellatrix Lestrange's family vault. The vault is protected by enchantments that multiply objects and burn intruders; Hermione finds the cup and their cover is blown. Griphook takes the sword of Gryffindor, and the trio escape by climbing onto the back of a dragon which they ride out of the bank.\n\nIn the vision Harry sees, Voldemort learns of the vault and turns his rage on the goblins. The trio jump from the dragon into a lake and make their way to Hogsmeade, where the last stage of the war begins. The Atlas dates the break-in to the eve of the Battle of Hogwarts.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "founding-of-hogwarts",
      name: "The Founding of Hogwarts",
      dateLabel: "c. 990",
      sortYear: 990,
      certainty: "APPROXIMATE",
      eraSlug: "founders-era",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        }
      ],
      summary: "The four founders build Hogwarts and divide its students into the houses that still carry their names.",
      body: "Hogwarts was founded around the year 990 by Godric Gryffindor, Salazar Slytherin, Rowena Ravenclaw and Helga Hufflepuff, according to the school's own old stories. The year is approximate: the novels give no exact founding date. The four founders taught together and then divided the students among houses based on the qualities each founder valued, leaving a Sorting Hat enchanted to choose in their place after they died.\n\nThe founders' shared project did not last. Slytherin left after the others refused to exclude Muggle-born students, and he had already built the Chamber of Secrets beneath the castle. The others searched for it without success. The school he co-founded became the setting for the series, and the fault line he opened runs through the books' treatment of blood and belonging."
    },
    {
      slug: "statute-of-secrecy",
      name: "The International Statute of Wizarding Secrecy",
      dateLabel: "1689–1692",
      sortYear: 1692,
      certainty: "APPROXIMATE",
      eraSlug: "statute-of-secrecy-era",
      summary: "The law that separates wizarding from Muggle society, dated outside the novels and marked approximate.",
      body: "The International Statute of Wizarding Secrecy made concealment the official policy of the wizarding world. Its dates are usually given as 1689 to 1692, though the seven novels do not describe its passage and the chronology is approximate. The Statute put the Ministry of Magic in charge of keeping magic hidden, banned casual use of magic before Muggles, and set up the machinery of memory charms, cover stories and hidden addresses that fills the books.\n\nThe books treat the Statute as the foundation of modern wizarding life. Platform Nine and Three-Quarters, Diagon Alley's wall, Hogwarts' protective spells and the Ministry's underground offices all depend on it. A breach, such as underage magic performed in front of Muggles or a flying car seen in daylight, draws Ministry attention, and the books return again and again to the friction between the magical and Muggle worlds.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "chamber-of-secrets-opened",
      name: "The Opening of the Chamber of Secrets",
      dateLabel: "1943",
      sortYear: 1943,
      certainty: "ESTABLISHED",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "hp-lexicon"
        }
      ],
      summary: "Tom Riddle opens the hidden Chamber of Secrets in 1943, lets a basilisk loose and blames Hagrid.",
      body: "In 1943, while he was a student at Hogwarts, Tom Riddle found and opened the Chamber of Secrets beneath the school. He turned loose the basilisk inside and directed it at Muggle-born students; one of them, Myrtle Warren, was killed in a bathroom. The school came close to being closed. Riddle blamed the attacks on Rubeus Hagrid, who was hiding an Acromantula, and Hagrid was expelled; the Chamber was left sealed.\n\nFifty years later, in 1992 and 1993, Riddle's diary, a Horcrux, used Ginny Weasley to open the Chamber again. Harry Potter entered it, killed the basilisk with the sword of Gryffindor and destroyed the diary. The 1943 opening ties Riddle's schoolboy crime to the second book, and Myrtle's murder produced the diary Horcrux.",
      eraSlug: "the-riddle-years"
    },
    {
      slug: "attack-at-godrics-hollow",
      name: "The Attack at Godric's Hollow",
      dateLabel: "31 October 1981",
      sortYear: 1981,
      certainty: "ESTABLISHED",
      eraSlug: "first-wizarding-war",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ],
      summary: "Voldemort kills James and Lily Potter on Halloween 1981; his curse rebounds on Harry and ends the first war.",
      body: "On the night of 31 October 1981 Voldemort came to the village of Godric's Hollow to kill the Potters. Peter Pettigrew, the family's Secret Keeper, had given him the location. James Potter tried to hold him off and was killed in the entrance hall; Voldemort offered Lily a chance to stand aside, she refused, and he killed her. When he turned his wand on the fifteen-month-old Harry, the Killing Curse rebounded on him and destroyed his body.\n\nThe attack gave Harry the name he grows up with and the scar on his forehead. It also ended the First Wizarding War: the Death Eaters lost their leader, many claimed coercion, and the Order's survivors tried to rebuild. Dumbledore left Harry at Privet Drive under the protection of Lily's sacrifice. The night is remembered as the one on which Voldemort lost his power."
    },
    {
      slug: "return-of-voldemort",
      name: "The Return of Lord Voldemort",
      dateLabel: "24 June 1995",
      sortYear: 1995,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      sources: [
        {
          slug: "goblet-of-fire-book"
        }
      ],
      summary: "Voldemort regains a body in the graveyard at Little Hangleton, using Harry's blood and a ritual of bone, flesh and blood.",
      body: "The Triwizard Tournament's final task in June 1995 ended with the cup turned into a Portkey that carried Harry Potter and Cedric Diggory to the graveyard at Little Hangleton. Cedric was killed at once on Voldemort's orders. Peter Pettigrew bound Harry and collected three ingredients: the bone of Tom Riddle's father, a servant's flesh from his own hand, and the blood of Harry Potter. The ritual restored Voldemort to a body stronger than the one he had lost.\n\nVoldemort called his Death Eaters, tried to kill Harry and failed when their wands met and the connection produced the ghosts of his victims. Harry escaped with Cedric's body. The Ministry, led by Cornelius Fudge, refused to accept the boy's story; Dumbledore refounded the Order of the Phoenix. The return is the hinge between the first four school years and the war that closes the series."
    },
    {
      slug: "battle-of-hogwarts",
      name: "The Battle of Hogwarts",
      dateLabel: "2 May 1998",
      sortYear: 1998,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ],
      summary: "The final battle of the Second Wizarding War, fought at Hogwarts in May 1998 and ending with Voldemort's death.",
      body: "Voldemort attacked Hogwarts on the night of 1 May and the morning of 2 May 1998, after Harry, Ron and Hermione returned to find the diadem of Ravenclaw. Teachers, Order members, Dumbledore's Army and students defended the castle; the centaurs and thestrals joined from the forest. The fighting ran through corridors and courtyards. Fred Weasley, Remus Lupin, Nymphadora Tonks, Colin Creevey and others were killed; Snape had been killed earlier at the Shrieking Shack.\n\nHarry learned from Snape's memories that he carried a piece of Voldemort's soul and went into the forest to die. Voldemort's curse again failed to hold him, and Harry returned. In the Great Hall, Neville Longbottom killed Nagini with the sword of Gryffindor, and Harry faced Voldemort, whose Killing Curse rebounded once more because Harry had become master of the Elder Wand. Voldemort died. The epilogue follows nineteen years later."
    },
    {
      slug: "philosophers-stone-defended",
      name: "The Philosopher's Stone is defended",
      dateLabel: "June 1992",
      sortYear: 1992,
      certainty: "ESTABLISHED",
      eraSlug: "interwar-years",
      summary: "Harry, Ron and Hermione stop Quirrell and the weakened Voldemort from taking the Philosopher's Stone at Hogwarts.",
      body: "At the end of his first year Harry follows Quirrell into the chamber below the trapdoor and finds the Mirror of Erised holding the Philosopher's Stone. Dumbledore's protections turn on the thief's own desire: only someone who wants the Stone for itself, not to use it, can take it from the mirror. Quirrell cannot.\n\nQuirrell dies when he touches Harry, burned by the protection left by Lily Potter's sacrifice. Voldemort's spirit escapes, and the Stone is destroyed by agreement with Nicolas Flamel. The night confirms for Dumbledore that Voldemort is still trying to return, while keeping Harry's first victory almost private to the school.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "sirius-black-escapes",
      name: "Sirius Black escapes Azkaban",
      dateLabel: "1993",
      sortYear: 1993,
      certainty: "ESTABLISHED",
      eraSlug: "interwar-years",
      summary: "Sirius Black becomes the first known escapee from Azkaban and the Ministry warns that he is hunting Harry Potter.",
      body: "In 1993 Sirius Black escaped Azkaban by changing into his Animagus form, a great black dog, and swimming from the island to the mainland. The Dementors who guarded the prison could not sense the emotions of a dog as they did those of the prisoners. The Ministry warned the wizarding public that Black had come to find Harry Potter.\n\nHis real purpose was to find Peter Pettigrew and clear his name for the betrayal at Godric's Hollow twelve years earlier. The escape sets the plot of Prisoner of Azkaban in motion and exposes how the Ministry's certainty about its own justice shaped the record of the war.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "fall-of-the-ministry",
      name: "Fall of the Ministry of Magic",
      dateLabel: "1 August 1997",
      sortYear: 1997,
      certainty: "ESTABLISHED",
      eraSlug: "second-wizarding-war",
      summary: "Death Eaters seize the Ministry of Magic, install Pius Thicknesse and turn the state against Muggle-borns.",
      body: "On 1 August 1997 the Death Eaters took the Ministry of Magic in London. They installed Pius Thicknesse as Minister and used the Imperius Curse on officials, while a puppet regime arrested Muggle-borns and rewrote the wizarding world's records around blood status. The takeover turned the Ministry itself into an instrument of the war.\n\nFrom that summer Harry, Ron and Hermione were fugitives, the Order of the Phoenix lost its open footing, and the Daily Prophet printed the new order as fact. The regime held until the Battle of Hogwarts on 2 May 1998 reopened the building to the old staff. The Atlas dates the seizure from the chapter epigraphs of Deathly Hallows.",
      sources: [
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    }
  ],
  artifacts: [
    {
      slug: "tom-riddles-diary",
      name: "Tom Riddle's Diary",
      kind: "Horcrux",
      summary: "The first of Voldemort's Horcruxes, a preserved school diary that writes back and turns its reader into a puppet.",
      body: "Tom Riddle made this small black leather diary his first Horcrux, hiding a portion of his soul in it after opening the Chamber of Secrets in 1943. Its pages write back and draw the reader into Riddle's memories. Lucius Malfoy slips it into Ginny Weasley's cauldron at Flourish and Blotts in 1992, and over the school year the diary possesses her, opens the Chamber and drains her life to give Riddle's memory a body.\n\nHarry destroys it in the Chamber with a basilisk fang. It is one of the first Horcruxes to be found and the model for all the others. Riddle's younger self treats the diary as a weapon and a protection; Dumbledore sees it as the beginning of the path that disfigured Voldemort's soul.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "marvolo-gaunts-ring",
      name: "Marvolo Gaunt's Ring",
      kind: "Horcrux",
      summary: "The Gaunt family ring, turned into a Horcrux and set with the Resurrection Stone, which curses Dumbledore's hand.",
      body: "The ring had been Marvolo Gaunt's, and it carried the Resurrection Stone in its setting, one of the three Deathly Hallows, without its owners ever knowing. Voldemort turned it into a Horcrux after murdering his father and grandparents, and hid it in the Gaunt shack at Little Hangleton. Dumbledore finds it there in 1996 and puts it on.\n\nThe ring's Horcrux defends itself with a curse that withers Dumbledore's hand and will kill him within the year. He destroys the Horcrux with the sword of Gryffindor and makes the stone the second Hallow he has held. The Atlas notes that the ring binds Voldemort's family history to both Hallows and Horcruxes in one object.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "slytherins-locket",
      name: "Salazar Slytherin's Locket",
      kind: "Horcrux",
      summary: "The founder's locket, made a Horcrux, hidden in a cave by Voldemort and later worn by Dolores Umbridge.",
      body: "The locket once belonged to Salazar Slytherin and passed down through the Gaunt family. Voldemort made it a Horcrux after killing Hepzibah Smith and hid it in a sea cave he used as a child. Regulus Black had already left a fake locket in its place; the original came into the Black house at Grimmauld Place and was taken by Mundungus Fletcher, then seized by Dolores Umbridge, who wore it as part of her blood-purity posturing.\n\nHarry, Ron and Hermione track the locket through Grimmauld Place and the Ministry. Ron destroys it with the sword of Gryffindor and bears its influence for a time while the locket's whisper amplifies his fear. It is the Horcrux that tests the trio's friendship hardest, and the one that returns Kreacher to the story.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "hufflepuffs-cup",
      name: "Helga Hufflepuff's Cup",
      kind: "Horcrux",
      summary: "The founder's gold cup, made a Horcrux and stored in Bellatrix Lestrange's Gringotts vault.",
      body: "Helga Hufflepuff's gold cup came into Voldemort's hands when he murdered Hepzibah Smith, and he turned it into a Horcrux. It was given to Bellatrix Lestrange for safekeeping and locked in her Gringotts vault, one of the deepest and best guarded, alongside the sword of Gryffindor which Bellatrix feared stolen.\n\nHarry, Ron, Hermione and Griphook break into Gringotts to take the cup, escaping on the back of a dragon. Hermione then destroys it with a basilisk fang in the Room of Requirement. The Atlas records the cup as the Horcrux that shows how the founders' relics, the wizarding bank and the Black family's alliances all interlock.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "ravenclaws-diadem",
      name: "Rowena Ravenclaw's Diadem",
      kind: "Horcrux",
      summary: "The lost diadem of Rowena Ravenclaw, turned into a Horcrux and hidden for years in the Room of Requirement.",
      body: "The diadem was Rowena Ravenclaw's and was said to grant its wearer wisdom. Her daughter Helena stole it and fled to Albania, where she died; Voldemort found its trail in Albania and made it a Horcrux. He hid it in the Room of Requirement at Hogwarts in the one form that would never be missed: a rusted, blackened crown in a dark corner.\n\nHarry learns its story from Helena Ravenclaw, the Grey Lady, and the diadem is found in the Room during the Battle of Hogwarts. Crabbe's Fiendfyre destroys it, the last Horcrux destroyed before Nagini. The Atlas tracks the diadem as the Horcrux most tangled with the castle's own history.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "sorting-hat",
      name: "The Sorting Hat",
      kind: "Enchanted object",
      summary: "Godric Gryffindor's old hat, enchanted by the four founders to sort every Hogwarts pupil and to call the school to arms.",
      body: "The Sorting Hat was once Godric Gryffindor's, enchanted by the four founders so that it could choose the students in their place, reading what lies in the wearer's head and calling out a house. It sings a new song at every Sorting and, when the school is in danger, can issue warnings and summon help. Neville Longbottom pulls the sword of Gryffindor from its crown in 1998.\n\nIt carries the founders' argument inside it: the song teaches the houses' values, and the Hat insists the houses are not the whole of the children who wear it. The Atlas lists it as the oldest artifact in the series and the only one that speaks.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "mirror-of-erised",
      name: "The Mirror of Erised",
      kind: "Enchanted mirror",
      summary: "A mirror that shows the viewer's heart's desire, hidden at Hogwarts and the last hiding place of the Philosopher's Stone.",
      body: "The Mirror of Erised shows whoever looks into it the deepest desire of their heart, and it has wasted wizards who stared too long. Dumbledore keeps it in an empty classroom at Hogwarts and uses it as the last protection of the Philosopher's Stone: the stone is given only to the person who wants to find it, not to use it. Quirrell cannot get the stone from it; Harry can.\n\nHarry first finds the mirror at eleven and sees his family in it. Ron sees himself celebrated, and Dumbledore says he sees himself holding a pair of thick woollen socks. The Atlas uses the mirror as the clearest statement of the series' theme: what you want is not the same as what you should seek.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "pensieve",
      name: "The Pensieve",
      kind: "Wizarding device",
      summary: "A shallow stone basin that holds memories, letting a viewer step into another person's recollected past.",
      body: "A Pensieve is a stone basin carved with runes, into which a witch or wizard can deposit thoughts or memories and then enter them. The memory is seen as if from inside it, at a distance from the events, and the viewer can be present without being seen. Dumbledore keeps one in his study and uses it across the series to examine his own history and Voldemort's.\n\nThe Pensieve holds the memories that explain the books: Bob Ogden's account of the Gaunts, Slughorn's conversation about Horcruxes, Hokey's memory of Hepzibah Smith, and Snape's last memories, which Harry watches in the headmaster's office. The device is the series' main way of bringing the past into the present, and it is where the truth about the Half-Blood Prince is finally seen.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "time-turner",
      name: "The Time-Turner",
      kind: "Wizarding device",
      summary: "A small glass hourglass that turns back time, issued to Hermione Granger to manage an impossible timetable.",
      body: "A Time-Turner is a small hourglass necklace worn on a chain, its hours turning back to let the wearer return to the past by a fixed span. The Ministry keeps them and lends them, in Hermione's case so that she can attend two timetables at once in her third year. She uses it at the end of Prisoner of Azkaban to save Buckbeak and Sirius Black, repeating three hours in the company of a second, hidden Hermione.\n\nThe series treats the device as dangerous and strictly regulated: mishandling time is criminal, and all the Time-Turners in the Ministry's stock are destroyed in the battle at the Department of Mysteries in 1996. The Atlas notes the device as the clearest hinge of the series' time-travel logic and its limits.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "tales-of-beedle-the-bard",
      name: "The Tales of Beedle the Bard",
      kind: "Book",
      summary: "A book of wizarding fairy tales whose Tale of the Three Brothers reveals the Deathly Hallows.",
      body: "The Tales of Beedle the Bard is a small, old book of wizarding fairy tales, bequeathed by Dumbledore to Hermione Granger in his will. Its stories include The Wizard and the Hopping Pot and The Tale of the Three Brothers, the story of the three Deathly Hallows. Hermione reads it in the last book, and the symbol she finds in it leads the trio to the Hallows for the first time.\n\nThe book is also a puzzle: the copy in the headmaster's office has notes by Dumbledore, and the original is written in ancient runes. The Atlas treats it as both a story and an artifact, because the tale it contains turns out to be a map of the very objects that decide the last book.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "hermiones-beaded-bag",
      name: "Hermione's beaded bag",
      kind: "Enchanted bag",
      summary: "Hermione's small beaded handbag, charmed Undetectable Extension, holding the trio's supplies through the last year.",
      body: "The beaded bag is a small handbag Hermione Granger charms before the flight from the Burrow in 1997, using an Undetectable Extension Charm so that it holds books, clothes, potions and a portrait of Phineas Nigellus Black without changing its outside size. It is the trio's whole travelling household for the last book: Hermione keeps the tent, the Polyjuice Potion and the basilisk fangs in it.\n\nFor the Atlas it is one of the few examples of Hermione's magic that is purely practical and one of the most important objects in the Horcrux hunt: without the bag the three fugitives have no tent, no potions, no bandages and no books. The bag is small in the books' descriptions and enormous in its effect.",
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "firebolt",
      name: "Harry's Firebolt",
      kind: "Broomstick",
      summary: "A top-of-the-range racing broom sent to Harry anonymously at Christmas, later shown to be from Sirius Black.",
      body: "The Firebolt is the fastest racing broom in the world, and Harry receives one at Christmas in his third year with no note. Hermione thinks it may be cursed and turns it in to Professor McGonagall, who has it stripped and tested before Harry may fly it. It has an ash handle, a line of birch twigs and a polished tail.\n\nOnce cleared, it carries Harry through his remaining school Quidditch matches and his first real race against Draco Malfoy's Nimbus. It is revealed to be a gift from Sirius Black, given when the Potters' godfather could offer nothing else from hiding, and it is the one expensive personal object Harry owns.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        }
      ]
    },
    {
      slug: "advanced-potion-making",
      name: "Advanced Potion-Making",
      kind: "Annotated textbook",
      summary: "Snape's annotated Potions textbook, signed The Half-Blood Prince, which gives Harry a year of borrowed brilliance.",
      body: "Advanced Potion-Making is the set Potions text for sixth year, written by Libatius Borage. Harry's copy is falling apart and covered margin to margin in a previous owner's notes, corrections and invented spells, signed in the front flyleaf as the property of the Half-Blood Prince. The notes let Harry excel at Potions for the first time and make him the pride of Slughorn's class.\n\nThe Half-Blood Prince is Severus Snape, and one of the book's spells, Sectumsempra, cuts Draco Malfoy badly in a bathroom duel. Harry hides the book in the Room of Requirement before the final battle. The Atlas treats it as the book that exposes the study of the wizard who wrote it and the lean years that forged him.",
      sources: [
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "elder-wand",
      name: "The Elder Wand",
      kind: "Wand",
      summary: "The most dangerous of the Deathly Hallows, a wand that changes masters by force and has left a long trail of owners.",
      body: "The Elder Wand is one of the three Deathly Hallows. In the tale of the three brothers, the eldest asked Death for a wand that would win every duel, and the wand passed from one owner to the next by murder and theft. Its allegiance goes to the witch or wizard who overcomes its current master. The wand is older than any wandmaker's record and has been sought by Dark wizards for centuries.\n\nIts known owners include the wandmaker Gregorovitch, the Dark wizard Gellert Grindelwald and Albus Dumbledore, who defeated Grindelwald in 1945. Draco Malfoy disarmed Dumbledore in 1997, and Harry took Draco's wand at Malfoy Manor, so the Elder Wand's allegiance passed to Harry. Voldemort stole it from Dumbledore's tomb but gained no mastery over it. Harry uses it to repair his own wand and intends to return it to the grave.",
      sources: [
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "philosophers-stone",
      name: "The Philosopher's Stone",
      kind: "Alchemical stone",
      summary: "Nicolas Flamel's alchemical stone, said to turn base metal into gold and produce the Elixir of Life.",
      body: "The Philosopher's Stone is the creation of Nicolas Flamel, the alchemist who made a stone that can turn base metal into gold and produce the Elixir of Life, extending the drinker's life for as long as they keep taking it. Flamel and his wife Perenelle had lived for centuries on the Elixir. The Stone was kept at Gringotts until 1991, then moved to Hogwarts and guarded by enchantments and the Mirror of Erised, which yields the Stone only to a seeker who does not intend to use it.\n\nVoldemort, carried by the Defence Against the Dark Arts teacher Quirrell, tried to steal the Stone and failed; Harry protected it. Dumbledore and Flamel agreed to destroy it afterwards, and Flamel's remaining supply of Elixir allowed him to set his affairs in order before he and Perenelle died. The Stone is the object at the centre of the first book.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "half-blood-prince-book"
        }
      ]
    },
    {
      slug: "invisibility-cloak",
      name: "The Invisibility Cloak",
      kind: "Cloak",
      summary: "A Deathly Hallow that hides its wearer from ordinary sight, passed to Harry from the Peverell family by way of Dumbledore.",
      body: "The Invisibility Cloak is the third of the Deathly Hallows, a cloak that makes its wearer truly invisible and does not lose its power with age. It came down in the Peverell family from Ignotus Peverell, and by the last book it belongs to Harry. Dumbledore borrowed it from James Potter to study and returned it to Harry at Christmas 1991, when Harry needed a way to move around the castle unseen.\n\nHarry uses it to enter the Restricted Section, to visit the Mirror of Erised, to walk to Hogsmeade and to hide from Voldemort. In 1998 he wears it into the Forbidden Forest for his last meeting with Voldemort. The Cloak is the one Hallow Harry has held since childhood, and Voldemort never learns of it.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "marauders-map",
      name: "The Marauder's Map",
      kind: "Enchanted map",
      summary: "A bewitched parchment showing Hogwarts in detail and tracking everyone inside, made by four students in their own school days.",
      body: "The Marauder's Map is a large sheet of parchment that at first looks blank. Its makers call themselves Moony, Wormtail, Padfoot and Prongs, and the map reveals the castle's corridors, rooms and passwords when the right words are spoken. Moving footprints and names show where people are in the building, including secret passages that lead beyond it.\n\nFred and George Weasley give the map to Harry in his third year. It was made by James Potter, Sirius Black, Remus Lupin and Peter Pettigrew during their own school days, the four friends writing themselves into the parchment's key. Harry uses it to track Peter Pettigrew across the grounds and later to find his way through passages that appear on no ordinary plan.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "hp-lexicon"
        },
        {
          slug: "wikipedia-harry-potter"
        }
      ]
    },
    {
      slug: "resurrection-stone",
      name: "The Resurrection Stone",
      kind: "Hallowed stone",
      summary: "The second Deathly Hallow, a stone that brings back shadows of the dead but not their living presence.",
      body: "The Resurrection Stone is one of the three Deathly Hallows named in Beedle's tale. It was set into a ring belonging to the Peverell family, passed down to the Gaunts and turned into a Horcrux by Voldemort. Cadmus Peverell used it to call back a woman he loved, found her sad and shadow-like, and took his own life to join her.\n\nDumbledore finds the ring in the Gaunt shack, finds the Stone inside it and puts it on, and his hand is blackened by the ring's curse. He leaves the Stone in the Golden Snitch for Harry. Harry uses it in the Forbidden Forest to see his parents and the others before going to Voldemort, and drops it in the trees; the novels leave its later fate unknown.",
      sources: [
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "deluminator",
      name: "The Deluminator",
      kind: "Wizarding device",
      summary: "Albus Dumbledore's device for taking light out of a room and returning it; left to Ron, it also guides him back to Harry and Hermione.",
      body: "The Deluminator is a small silver lighter that clicks; it pulls the lights out of streetlamps or a room into itself and releases them back to their places. Dumbledore carries it in his first appearance with Harry on Privet Drive. It is found in Dumbledore's will and left to Ron Weasley, who does not know what it does.\n\nWhen Ron leaves Harry and Hermione in Deathly Hallows, the Deluminator shows him a light inside and he hears Hermione's voice; it leads him back to their camp. The device is one of three bequests in Dumbledore's will, each designed to help the trio on the road. Its name is also an invented word of the wizarding world's own.",
      sources: [
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        },
        {
          slug: "wikipedia-harry-potter"
        }
      ]
    },
    {
      slug: "sword-of-gryffindor",
      name: "The Sword of Gryffindor",
      kind: "Enchanted sword",
      summary: "Godric Gryffindor's goblin-made silver sword, which takes on the properties of what it touches, including basilisk venom.",
      body: "The sword of Godric Gryffindor hangs in a glass case in Dumbledore's office for much of the series. It is goblin-made, not forged by wizards, and this matters when the goblin Griphook objects to its use. In Chamber of Secrets a phoenix carries it to Harry in the Chamber and he kills the basilisk with it, so the blade becomes soaked in basilisk venom.\n\nBecause goblin silver takes on the qualities of the substance it touches, the sword can destroy Horcruxes: it wounds the diary and is used on the locket, the ring and Nagini. Neville Longbottom kills Voldemort's snake with it at the Battle of Hogwarts. The sword crosses hands between goblins and wizards throughout the series, a symbol of the old debt between them.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    }
  ],
  species: [
    {
      slug: "giants",
      name: "Giants",
      kind: "Magical beings",
      summary: "Enormous humanoid beings, shunned by wizarding society, who play a decisive part in both wars against Voldemort.",
      body: "Giants are enormous humanoid beings, far taller and stronger than wizards, with a reputation for violence that wizarding society has used to justify centuries of persecution. The Ministry classes them as dangerous and they keep largely to mountain communities. Hagrid's mother was a giantess, which makes him a half-giant, and he is sent as the Order's envoy to the giants in the first war and again in 1995.\n\nIn the Second Wizarding War most giants side with Voldemort after the Death Eaters promise them territory, though a small group remembered Dumbledore's friendship and fought at Hogwarts. Their part in the war belongs to the series' wider argument about which magical peoples the wizarding world is willing to treat as people.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "dragons",
      name: "Dragons",
      kind: "Magical beasts",
      summary: "Great winged reptiles, among the most dangerous of the Ministry's classified beasts, kept by Gringotts and bred abroad.",
      body: "Dragons are vast scaled reptiles with wings, horns and fire, graded among the most dangerous magical beasts by the Ministry. The series meets them in Goblet of Fire at the Triwizard Tournament's first task, where the champions face four different dragons, and again at Gringotts, where a Ukrainian Ironbelly guards the deep vaults and carries the escaping trio out of the bank. Charlie Weasley works with dragons in Romania and negotiates for them at the tournament.\n\nWizards fear and use them: Gringotts keeps one as a guard, the Ministry keeps a reserve in Wales, and keeping them hidden is a constant problem under the Statute of Secrecy. Hagrid hatches a dragon egg in his hut in 1992 and names the hatchling Norbert, later corrected to Norberta, and the defining mark of a dragon in the novels is that it cannot be tamed, only managed.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "ghosts",
      name: "Ghosts",
      kind: "Non-beings",
      summary: "The imprints of witches and wizards who chose to remain after death, haunting Hogwarts and its houses.",
      body: "Ghosts are the translucent remains of witches and wizards who feared death too much to pass on, bound to a place from their lives. Hogwarts keeps a whole society of them: the Fat Friar for Hufflepuff, the Bloody Baron for Slytherin, the Grey Lady for Ravenclaw and Nearly Headless Nick for Gryffindor, with Moaning Myrtle haunting a girls' bathroom and Peeves the poltergeist in the corridors. Nearly Headless Nick holds a Deathday Party in the dungeons in 1992.\n\nNick explains that ghosts choose to stay, and that the dead who do not become ghosts go On. In the final book ghosts prove a poor substitute for the living: Harry's parents are not ghosts among the shades that walk beside him, and the Grey Lady's account of the diadem is one of the last pieces of the Horcrux puzzle.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "dementors",
      name: "Dementors",
      kind: "Non-beings",
      summary: "Sightless guard-creatures that feed on happiness and memory, once the jailers of Azkaban.",
      body: "Dementors are hooded, faceless beings without eyes that drain warmth, hope and happy memories from those near them, leaving their victims with only the worst moments of their lives. The Ministry once employed them to guard Azkaban, and their alliance with the state is one of the series' sharpest indictments of wizarding institutions. A Patronus, a projection of a happy memory from a wand, is the only defence taught in the books.\n\nThey appear first in Prisoner of Azkaban, sent to search for Sirius Black, and drive Harry to the ground on the train and by the lake. They abandon Azkaban to Voldemort after his return in 1995. The novels insist they cannot be thanked for serving the Ministry, and that they multiply wherever despair is left unchecked.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "veela",
      name: "Veela",
      kind: "Magical beings",
      summary: "Alluring magical women whose charm bewitches men, the species of Fleur Delacour's grandmother.",
      body: "Veela are beautiful magical women whose enchantment compels the attention of men, appearing at the Quidditch World Cup as the Bulgarian team's mascots. When their anger rises, their charm turns to fire. Fleur Delacour is part-Veela through her grandmother, and the books use this mostly as a mark of her difference and a joke at the expense of the men around her.\n\nFleur proves steady under fire: she helps Harry after the lake task, takes part in the Battle of Hogwarts, and marries Bill Weasley. The Atlas treats the Veela as a magical people under the Ministry's classifications, glimpsed through the World Cup and one character's inheritance.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "phoenixes",
      name: "Phoenixes",
      kind: "Magical beasts",
      summary: "Immortal birds that burst into flame and rise from their ashes, known in the series through Dumbledore's Fawkes.",
      body: "A phoenix is a bird of flame that lives for centuries, turns to fire at the end of its life and rises again from its ashes. Its tears heal wounds, its song strengthens the noble heart, and it can carry great weight in flight. Fawkes belongs to Dumbledore and appears across the later books: he brings the sword of Gryffindor to Harry in the Chamber, heals him with tears after the diary, and swallows a curse meant for Dumbledore in the Ministry duel of 1996, rising again from his ashes.\n\nPhoenixes are rare and choose their own masters. When Dumbledore dies, Fawkes sings his lament and leaves the school for good, the last sign of a life the Atlas marks as a species and not a possession.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "thestrals",
      name: "Thestrals",
      kind: "Magical beasts",
      summary: "Skeletal winged horses, visible only to those who have seen death, which pull the Hogwarts carriages.",
      body: "Thestrals are horse-like winged creatures with leathery skin and pale eyes, and only people who have witnessed a death can see them. The school herd lives in the Forbidden Forest and pulls the carriages from Hogsmeade Station, so pupils who cannot see them climb into carriages drawn by what feels like nothing. Harry begins to see them after Cedric Diggory's death.\n\nThey are gentle among themselves, fiercely loyal and able to find their way through darkness by instinct. In the last book they carry Harry and the others to and from the Ministry. Their visibility to those who have suffered is the novels' honest image of grief, and the Atlas records them as one of the forest's peoples rather than a mere beast.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "hippogriffs",
      name: "Hippogriffs",
      kind: "Magical beasts",
      summary: "Half horse, half eagle, proud and dangerous if approached without courtesy, the breed of Buckbeak.",
      body: "A hippogriff has a horse's body and hind legs, a great eagle's head, wings and front talons, and a fierce sense of its own dignity. The rule for approaching one is simple: bow, hold eye contact, and wait for the bow to be returned. Buckbeak, Hagrid's hippogriff, is the class's first lesson in 1993; when Draco Malfoy insults him, he suffers a slashing injury.\n\nHagrid's friendship with Buckbeak leads to the hippogriff's trial and rescue by Harry and Hermione, and later to the flight to Sirius Black's window and his escape. Hippogriffs are classified by the Ministry, and the Atlas tracks them because their story carries the question of how a magical creature is judged under wizarding law.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "basilisks",
      name: "Basilisks",
      kind: "Magical beasts",
      summary: "Serpent Kings hatched from a chicken's egg by a toad, whose gaze kills and whose venom destroys Horcruxes.",
      body: "A basilisk is a giant serpent, the King of Serpents, hatched by a toad from a chicken's egg, with a deadly gaze and venom of extraordinary potency. Salazar Slytherin left one in the Chamber of Secrets a thousand years ago, and it is set loose twice: first in 1943, when Tom Riddle uses it to kill Moaning Myrtle, and again in 1993, when it petrifies several students and nearly kills Hermione. It can be controlled only by a Parselmouth.\n\nHarry kills the basilisk in the Chamber with the sword of Gryffindor, and its venom soaks the blade, making the sword one of the few weapons that can destroy a Horcrux. The creature's first appearance drives the mystery of the second book; its venom runs all the way to the last.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "owls",
      name: "Owls",
      kind: "Magical beasts",
      summary: "The postal birds of wizarding Britain, and Hedwig, Harry's white owl.",
      body: "Owls are the postal service of the wizarding world, carrying letters, parcels and copies of the Daily Prophet through rain and darkness to any address they know. They roost in the Hogwarts owlery and arrive at windows with the morning post. Harry's owl Hedwig is a gift from Hagrid, the constant companion of his school years, and her white feathers mark her for the reader across every book.\n\nOwls are not pets so much as colleagues: they are fed, named and trusted, and the loss of an owl in the final book is treated as the death of a companion. The Atlas lists them as a magical beast and notes the postal service as one of the small, humane systems that hold wizarding society together.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "house-elves",
      name: "House-elves",
      kind: "Magical beings",
      summary: "Small, long-lived magical servants bound to wizarding households, invisible to most wizards and treated as property by many.",
      body: "House-elves are small, large-eyed magical beings bound to serve a wizarding family or institution. They do the cooking, cleaning, laundry and errands of houses and schools, work a magic of their own, and can go where wards forbid, including Apparating in and out of Hogwarts. Their bond is enforced by magic and habit: a freed elf can still feel lost, and many expect punishment rather than freedom. Wizards usually speak of them as property.\n\nThe books show three in detail: Dobby, who serves the Malfoys until Lucius gives him a sock in 1993 and then works at Hogwarts for wages; Winky, who is freed from the Crouch family and takes it badly; and Kreacher, the Black family's elf, who passes to Harry with Grimmauld Place. Hermione founds S.P.E.W. in her fourth year to argue for elf rights, and the Hogwarts elves join the fighting at the Battle of Hogwarts.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        }
      ]
    },
    {
      slug: "centaurs",
      name: "Centaurs",
      kind: "Magical beings",
      summary: "A proud herd-dwelling people of the forests, skilled archers and star-readers who keep apart from wizarding affairs.",
      body: "Centaurs are a people with the upper body of a human and the lower body of a horse, living in herds in the Forbidden Forest. They are skilled archers and astronomers; they read the movements of the planets and regard human affairs with suspicion. They keep apart from wizards and dislike being asked to predict the future, though their divination is part of their own life. Their leaders in the books include Bane, Magorian and Ronan.\n\nFirenze helps Harry in his first year and later teaches Divination at Hogwarts after his herd casts him out. In the fifth book the centaurs carry Dolores Umbridge away into the forest. During the Battle of Hogwarts, after waiting out the first part of the fight, the centaurs charge into the grounds and aid the defenders. The books treat them with respect and a measure of irony; they are often right about wizardkind.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "deathly-hallows-book"
        }
      ]
    },
    {
      slug: "goblins",
      name: "Goblins",
      kind: "Magical beings",
      summary: "Clever metalworkers and bankers who run Gringotts and remember every wizard contract as a debt owed to their craft.",
      body: "Goblins are a magical people who work metal, run the wizarding bank Gringotts and remember their grievances for centuries. They are described as short, long-handed and sharp-featured, and they speak their own language among themselves. Goblin-made silver is not ordinary silver: it takes in the qualities of whatever touches it, which is why goblin metal is prized and why the sword of Gryffindor becomes a matter of dispute.\n\nIn Philosopher's Stone Harry and Hagrid visit Gringotts, and in Deathly Hallows Griphook helps the trio break into the bank and then turns on them over the sword. The novels record goblin rebellions in the past and a persistent distrust between goblins and wizards. The Atlas keeps the goblins as a people with grievances, not as a simple enemy race.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "werewolves",
      name: "Werewolves",
      kind: "Lycanthropes",
      summary: "People infected with lycanthropy, who lose their human mind under a full moon; feared and legislated against in wizarding Britain.",
      body: "Werewolves are people who have been bitten by a werewolf in wolf form and take a wolf's shape every full moon. In that state they do not recognise friends and can pass the condition by biting. Remus Lupin, a Marauder and later a professor at Hogwarts, lives with the condition and uses Wolfsbane Potion to keep his mind when it is available.\n\nThe wizarding world treats werewolves badly: the Ministry's restrictions are shown in Lupin's inability to find work and in Dolores Umbridge's anti-werewolf legislation. Fenrir Greyback is the other face of the condition, a werewolf who turns his bite into a weapon and attacks children. The series asks whether the beast or the world's treatment of it is the greater danger.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "merpeople",
      name: "Merpeople",
      kind: "Magical beings",
      summary: "The people of the Black Lake at Hogwarts, with their own speech and settlements, who take part in the Triwizard Tournament's second task.",
      body: "Merpeople live in the lake beside Hogwarts and are described in Goblet of Fire during the second Triwizard task, when the champions dive to rescue hostages held in their village. They have green teeth, grey skin and long green hair, carry spears and speak Mermish, which sounds like a harsh screech above water.\n\nThey are one of several magical peoples listed among the Ministry's classifications and hold their own village beneath the Black Lake. The Atlas describes them from the novels' one extended appearance, treating their society as a real one glimpsed only briefly. Their presence makes the Hogwarts grounds larger than the castle and its walls.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    }
  ],
  stories: [
    {
      slug: "fantastic-beasts",
      name: "Fantastic Beasts and Where to Find Them",
      year: "2001",
      medium: "Companion",
      order: 8,
      summary: "A Hogwarts textbook by Newt Scamander, published for charity, cataloguing the magical beasts of the wizarding world.",
      body: "Fantastic Beasts and Where to Find Them appeared in 2001 as a schoolbook attributed to the magizoologist Newt Scamander, with a foreword from Albus Dumbledore. It catalogues magical beasts from the Acromantula to the Winged Horse and grades each by the Ministry's danger classification, and it is named on the Hogwarts first-year book list.\n\nIn the novels it is the set text for Care of Magical Creatures. The Atlas treats it as a companion volume to the seven novels rather than as part of the narrative sequence: its entries describe the creatures Harry and his friends meet, and its author belongs to the series' wider canon.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "wizarding-world"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "quidditch-through-the-ages",
      name: "Quidditch Through the Ages",
      year: "2001",
      medium: "Companion",
      order: 9,
      summary: "A history of Quidditch by Kennilworthy Whisp, read by Harry and borrowed from the Hogwarts library.",
      body: "Quidditch Through the Ages is a short history of the wizarding sport, credited to Kennilworthy Whisp, covering its origins, its rules, its broomstick traditions and the great teams and matches of the British and Irish leagues. It appears on the Hogwarts first-year book list and Harry reads it in his first year, keeping a copy in his dormitory.\n\nThe Atlas marks it as a companion book: its subject is the game that fills the margins of Harry's school life, and its library copy is one of the small recurring details of the series. It is published for charity alongside Fantastic Beasts and describes the sport whose matches structure every school year.",
      sources: [
        {
          slug: "philosophers-stone-book"
        },
        {
          slug: "wizarding-world"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "tales-of-beedle-the-bard",
      name: "The Tales of Beedle the Bard",
      year: "2008",
      medium: "Companion",
      order: 10,
      summary: "A collection of wizarding fairy tales whose Tale of the Three Brothers tells the origin of the Deathly Hallows.",
      body: "The Tales of Beedle the Bard is an old collection of wizarding fairy tales, left to Hermione Granger in Dumbledore's will. Its five stories include The Wizard and the Hopping Pot and The Tale of the Three Brothers, the fable of the Elder Wand, the Resurrection Stone and the Cloak of Invisibility that gives the Deathly Hallows their name.\n\nThe book is central to the seventh novel: Hermione carries it through the last year, and the Hallows' symbol on its spine and in the tale sends the trio after the wand, the stone and the cloak. The edition in the headmaster's study carries Dumbledore's own notes, and the Atlas treats the volume as both story and artifact.",
      sources: [
        {
          slug: "deathly-hallows-book"
        },
        {
          slug: "wizarding-world"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "philosophers-stone",
      name: "Harry Potter and the Philosopher's Stone",
      year: "1997",
      medium: "Novel",
      order: 1,
      sources: [
        {
          slug: "philosophers-stone-book"
        }
      ],
      summary: "The first novel: an orphan learns he is a wizard and guards a stone that can bring Voldemort back to life.",
      body: "Harry Potter and the Philosopher's Stone was published in 1997 and opens the series. Harry, eleven years old and living with the Dursleys, learns that he is a wizard and that his parents were murdered by Voldemort. At Hogwarts he befriends Ron Weasley and Hermione Granger, is sorted into Gryffindor, joins the Quidditch team as Seeker and discovers that a hidden object in the school is being hunted.\n\nThat object is the Philosopher's Stone, kept at Hogwarts at Dumbledore's request after being moved from Gringotts. The thief is Quirrell, the timid Defence Against the Dark Arts teacher, who carries Voldemort's weakened form beneath his turban. Harry reaches the Stone and finds that the Mirror of Erised yields it only to a seeker who does not intend to use it. He defeats Quirrell through the protection of his mother's sacrifice, and the book closes with Gryffindor winning the House Cup."
    },
    {
      slug: "deathly-hallows",
      name: "Harry Potter and the Deathly Hallows",
      year: "2007",
      medium: "Novel",
      order: 7,
      sources: [
        {
          slug: "deathly-hallows-book"
        }
      ],
      summary: "The last novel: Harry, Ron and Hermione hunt Voldemort's Horcruxes while Voldemort hunts the Elder Wand.",
      body: "Harry Potter and the Deathly Hallows was published in 2007. The final book leaves Hogwarts behind for most of its length: Harry, Ron and Hermione travel across Britain looking for the Horcruxes that keep Voldemort alive. They find the locket, the cup and the diadem in turn, destroy them, and learn that a Horcrux lives inside Harry. Voldemort, meanwhile, chases the Elder Wand, the most powerful of the Deathly Hallows.\n\nThe book narrows to the Battle of Hogwarts on 2 May 1998. Harry lets Voldemort's curse strike him in the Forbidden Forest, meets Dumbledore between life and death, and returns in time to face Voldemort in the Great Hall, where the Elder Wand refuses to kill its new master. Voldemort dies. An epilogue jumps forward nineteen years to Platform Nine and Three-Quarters, where Harry, Ginny, Ron and Hermione send their children to school."
    },
    {
      slug: "chamber-of-secrets",
      name: "Harry Potter and the Chamber of Secrets",
      year: "1998",
      medium: "Novel",
      order: 2,
      summary: "The second novel: the Chamber of Secrets is opened at Hogwarts, students are petrified and Tom Riddle's diary leads Harry to the basilisk.",
      body: "Harry Potter and the Chamber of Secrets was published in 1998 and returns to Hogwarts after a summer at Privet Drive. A house-elf, Dobby, warns Harry not to go back; a flying car gets him there anyway, and the school begins to find students petrified and messages on the walls claiming that the heir of Slytherin has opened the Chamber of Secrets.\n\nThe diary of Tom Riddle carries Harry into a memory of 1943, when the Chamber was first opened and a girl died. Riddle's younger self is the heir, and the monster is a basilisk living beneath the school. Harry kills it with a sword and a fang, destroys the diary and learns that Lucius Malfoy planted it on Ginny Weasley.",
      sources: [
        {
          slug: "chamber-of-secrets-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "prisoner-of-azkaban",
      name: "Harry Potter and the Prisoner of Azkaban",
      year: "1999",
      medium: "Novel",
      order: 3,
      summary: "The third novel: Sirius Black escapes Azkaban, Dementors circle Hogwarts and the truth of the Potters' betrayal turns on an Animagus and a traitor.",
      body: "Harry Potter and the Prisoner of Azkaban was published in 1999. Sirius Black, imprisoned for betraying James and Lily Potter, escapes from Azkaban and the Dementors come to guard Hogwarts. Harry is told Black is coming for him, while a map given to him by Fred and George reveals passages he never knew existed.\n\nThe truth is worse and better than the official record: Sirius was framed by Peter Pettigrew, who has lived for twelve years as Ron's rat. The escape of Buckbeak, the Time-Turner and the Shrieking Shack allow Pettigrew to escape and Sirius to flee again. The book ends without a trial, and the coming war is already taking shape in the Ministry's refusal to listen.",
      sources: [
        {
          slug: "prisoner-of-azkaban-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "goblet-of-fire",
      name: "Harry Potter and the Goblet of Fire",
      year: "2000",
      medium: "Novel",
      order: 4,
      summary: "The fourth novel: the Triwizard Tournament brings three schools to Hogwarts, a fourth champion is named and Voldemort returns in the flesh.",
      body: "Harry Potter and the Goblet of Fire was published in 2000. Hogwarts hosts the Triwizard Tournament with Beauxbatons and Durmstrang; the Goblet gives Harry a fourth place he did not seek. A new Defence Against the Dark Arts teacher, Alastor Moody, takes him under his wing, and Lord Voldemort's servant waits for a way to touch his blood.\n\nThe final task takes the champions through a maze to a Portkey. It carries Harry and Cedric Diggory to a graveyard in Little Hangleton, where a ritual using Harry's blood restores Voldemort's body and summons the Death Eaters. Cedric is killed, Harry escapes with his body, and the Ministry prefers to call it an accident.",
      sources: [
        {
          slug: "goblet-of-fire-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "order-of-the-phoenix",
      name: "Harry Potter and the Order of the Phoenix",
      year: "2003",
      medium: "Novel",
      order: 5,
      summary: "The fifth novel: the Ministry denies Voldemort's return, Hogwarts falls under Umbridge's rule and Dumbledore's Army fights back.",
      body: "Harry Potter and the Order of the Phoenix was published in 2003 and opens with Harry on trial for magic outside school. The Ministry uses Dolores Umbridge as its inspector, then High Inquisitor, at Hogwarts, forbidding students to gather or learn defensive spells beyond its approved lessons. Harry, Ron and Hermione form Dumbledore's Army in secret.\n\nThe book builds toward the Department of Mysteries, where Voldemort draws Harry through a false vision of Sirius in danger. Dumbledore tries to end the war before it opens; Voldemort's appearance in the Ministry is finally witnessed and believed. The cost is Sirius's life, a prophecy concerning Harry and Voldemort, and the revelation that the war can no longer be kept quiet.",
      sources: [
        {
          slug: "order-of-the-phoenix-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    },
    {
      slug: "half-blood-prince",
      name: "Harry Potter and the Half-Blood Prince",
      year: "2005",
      medium: "Novel",
      order: 6,
      summary: "The sixth novel: Dumbledore prepares Harry for Voldemort's memories while a mysterious Half-Blood Prince's Potions book shadows his last year.",
      body: "Harry Potter and the Half-Blood Prince was published in 2005. Dumbledore takes Harry into memories that trace Voldemort's boyhood and the making of Horcruxes, while Draco Malfoy is visibly carrying a task that the school cannot see. Harry finds an old Potions book written by a student who calls himself the Half-Blood Prince.\n\nThe book ends with Dumbledore and Harry facing the Death Eaters in the Astronomy Tower and Severus Snape's Killing Curse. Snape's flight, the truth of his promise to Dumbledore and the revelation that the Half-Blood Prince was Snape himself leave Harry's trust in the Order shaken. The seventh book's task is set out plainly: the remaining Horcruxes must be found.",
      sources: [
        {
          slug: "half-blood-prince-book"
        },
        {
          slug: "hp-lexicon"
        }
      ]
    }
  ],
  sources: [
    {
      slug: "wikipedia-hp-characters",
      title: "List of Harry Potter characters",
      author: "Wikipedia contributors",
      kind: "SECONDARY",
      url: "https://en.wikipedia.org/wiki/List_of_Harry_Potter_characters",
      note: "Reference list of characters and their appearances across the seven novels.",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "wikipedia-hp-creatures",
      title: "Magical creatures in Harry Potter",
      author: "Wikipedia contributors",
      kind: "SECONDARY",
      url: "https://en.wikipedia.org/wiki/Magical_creatures_in_Harry_Potter",
      note: "Reference survey of the magical beings, beasts and non-beings of the series.",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "wizarding-world",
      title: "Wizarding World (Pottermore)",
      author: "J. K. Rowling and Wizarding World Digital",
      kind: "SECONDARY",
      url: "https://www.wizardingworld.com/",
      note: "The author's supplementary writing and chronology, used only for dates and details the novels do not state.",
      year: "2026",
      publisher: "Wizarding World Digital"
    },
    {
      slug: "philosophers-stone-book",
      title: "Harry Potter and the Philosopher's Stone",
      author: "J. K. Rowling",
      kind: "PRIMARY",
      year: "1997",
      publisher: "Bloomsbury",
      note: "First novel; published in the United States as Harry Potter and the Sorcerer's Stone."
    },
    {
      slug: "chamber-of-secrets-book",
      title: "Harry Potter and the Chamber of Secrets",
      author: "J. K. Rowling",
      kind: "PRIMARY",
      year: "1998",
      publisher: "Bloomsbury",
      note: "Second novel; the reopened Chamber of Secrets and Tom Riddle's diary."
    },
    {
      slug: "prisoner-of-azkaban-book",
      title: "Harry Potter and the Prisoner of Azkaban",
      author: "J. K. Rowling",
      kind: "PRIMARY",
      year: "1999",
      publisher: "Bloomsbury",
      note: "Third novel; Sirius Black's escape and the truth about the Potters' betrayal."
    },
    {
      slug: "goblet-of-fire-book",
      title: "Harry Potter and the Goblet of Fire",
      author: "J. K. Rowling",
      kind: "PRIMARY",
      year: "2000",
      publisher: "Bloomsbury",
      note: "Fourth novel; the Triwizard Tournament and Voldemort's return."
    },
    {
      slug: "order-of-the-phoenix-book",
      title: "Harry Potter and the Order of the Phoenix",
      author: "J. K. Rowling",
      kind: "PRIMARY",
      year: "2003",
      publisher: "Bloomsbury",
      note: "Fifth novel; the Order of the Phoenix, the Ministry's denial and the battle in the Department of Mysteries."
    },
    {
      slug: "half-blood-prince-book",
      title: "Harry Potter and the Half-Blood Prince",
      author: "J. K. Rowling",
      kind: "PRIMARY",
      year: "2005",
      publisher: "Bloomsbury",
      note: "Sixth novel; Tom Riddle's memories, the Half-Blood Prince's Potions book and the fall of Dumbledore."
    },
    {
      slug: "deathly-hallows-book",
      title: "Harry Potter and the Deathly Hallows",
      author: "J. K. Rowling",
      kind: "PRIMARY",
      year: "2007",
      publisher: "Bloomsbury",
      note: "Seventh novel; the Horcrux hunt, the Deathly Hallows and the Battle of Hogwarts."
    },
    {
      slug: "wikipedia-harry-potter",
      title: "Harry Potter",
      author: "Wikipedia contributors",
      kind: "SECONDARY",
      url: "https://en.wikipedia.org/wiki/Harry_Potter",
      note: "Series overview, publication history and reception.",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "wikipedia-hogwarts",
      title: "Hogwarts",
      author: "Wikipedia contributors",
      kind: "SECONDARY",
      url: "https://en.wikipedia.org/wiki/Hogwarts",
      note: "Background on the fictional school, its houses and its place in the series.",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "hp-lexicon",
      title: "The Harry Potter Lexicon",
      author: "The Harry Potter Lexicon",
      kind: "SECONDARY",
      url: "https://www.hp-lexicon.org/",
      note: "Reference encyclopedia for characters, places, chronology and canon notes.",
      year: "2026",
      publisher: "The Harry Potter Lexicon"
    }
  ],
  relationships: [
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "bill-weasley",
      kind: "KINSHIP",
      label: "Father and son",
      description: "Arthur and Molly's eldest son, the Gringotts curse-breaker."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "charlie-weasley",
      kind: "KINSHIP",
      label: "Father and son",
      description: "Second son and dragon-tamer in Romania."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "percy-weasley",
      kind: "KINSHIP",
      label: "Father and son",
      description: "Third son, the ambitious Ministry official."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "fred-weasley",
      kind: "KINSHIP",
      label: "Father and son",
      description: "One of the twin pranksters of the family."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "george-weasley",
      kind: "KINSHIP",
      label: "Father and son",
      description: "One of the twin pranksters of the family."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "ron-weasley",
      kind: "KINSHIP",
      label: "Father and son",
      description: "Youngest son and Harry's best friend."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "KINSHIP",
      label: "Father and daughter",
      description: "The only daughter of the Burrow."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "bill-weasley",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "Eldest son of Arthur and Molly."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "charlie-weasley",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "Second son, working with dragons abroad."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "percy-weasley",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "Third son, whose Ministry career divides the family."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "fred-weasley",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "One of the twins whose death breaks her."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "george-weasley",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "The other half of the twins."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "ron-weasley",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "Youngest son, the loyal friend."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "KINSHIP",
      label: "Mother and daughter",
      description: "Only daughter and the last child of the Burrow."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bill-weasley",
      toType: "CHARACTER",
      toSlug: "charlie-weasley",
      kind: "KINSHIP",
      label: "Brothers",
      description: "Eldest and second Weasley sons."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bill-weasley",
      toType: "CHARACTER",
      toSlug: "percy-weasley",
      kind: "KINSHIP",
      label: "Brothers",
      description: "Eldest brother and the ambitious third son."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "charlie-weasley",
      toType: "CHARACTER",
      toSlug: "percy-weasley",
      kind: "KINSHIP",
      label: "Brothers",
      description: "Second and third Weasley sons."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "percy-weasley",
      toType: "CHARACTER",
      toSlug: "ron-weasley",
      kind: "KINSHIP",
      label: "Brothers",
      description: "The rule-bound brother and the youngest."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "percy-weasley",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "KINSHIP",
      label: "Brother and sister",
      description: "Third son and only daughter."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "KINSHIP",
      label: "Brother and sister",
      description: "The two youngest Weasleys at Hogwarts together."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "fred-weasley",
      toType: "CHARACTER",
      toSlug: "george-weasley",
      kind: "KINSHIP",
      label: "Twin brothers",
      description: "The inseparable twins of the joke shop."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "CHARACTER",
      toSlug: "fred-weasley",
      kind: "KINSHIP",
      label: "Brothers",
      description: "Youngest brother and one of the twins."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "james-potter",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "KINSHIP",
      label: "Father and son",
      description: "James died at Godric's Hollow when Harry was fifteen months old."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lily-potter",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "Lily's sacrifice gives Harry the protection that turns the Killing Curse."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "petunia-dursley",
      toType: "CHARACTER",
      toSlug: "lily-potter",
      kind: "KINSHIP",
      label: "Sisters",
      description: "Petunia never forgave Lily for being a witch."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "petunia-dursley",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "KINSHIP",
      label: "Aunt and nephew",
      description: "Petunia takes Harry in for the sake of Lily's blood."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dudley-dursley",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "KINSHIP",
      label: "Cousins",
      description: "The two boys grow up in the same house and end on a handshake."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "vernon-dursley",
      toType: "CHARACTER",
      toSlug: "dudley-dursley",
      kind: "KINSHIP",
      label: "Father and son",
      description: "Vernon spoils his son from the day he is born."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "petunia-dursley",
      toType: "CHARACTER",
      toSlug: "dudley-dursley",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "Petunia dotes on Dudley with anxious care."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "vernon-dursley",
      toType: "CHARACTER",
      toSlug: "marge-dursley",
      kind: "KINSHIP",
      label: "Brother and sister",
      description: "Vernon and Marge share the same bulldog temperament."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "CHARACTER",
      toSlug: "regulus-black",
      kind: "KINSHIP",
      label: "Brothers",
      description: "The two Black sons, divided by the family's loyalties."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bellatrix-lestrange",
      toType: "CHARACTER",
      toSlug: "narcissa-malfoy",
      kind: "KINSHIP",
      label: "Sisters",
      description: "The middle and youngest of the three Black sisters."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "narcissa-malfoy",
      toType: "CHARACTER",
      toSlug: "draco-malfoy",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "Narcissa's lie about Draco's survival turns the last battle."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lucius-malfoy",
      toType: "CHARACTER",
      toSlug: "draco-malfoy",
      kind: "KINSHIP",
      label: "Father and son",
      description: "Lucius's compromises shape his son's childhood."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "marvolo-gaunt",
      toType: "CHARACTER",
      toSlug: "merope-gaunt",
      kind: "KINSHIP",
      label: "Father and daughter",
      description: "Marvolo abuses Merope for the shame of her Muggle love."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "marvolo-gaunt",
      toType: "CHARACTER",
      toSlug: "morfin-gaunt",
      kind: "KINSHIP",
      label: "Father and son",
      description: "The Gaunt son inherits his father's hatred and temper."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "merope-gaunt",
      toType: "CHARACTER",
      toSlug: "morfin-gaunt",
      kind: "KINSHIP",
      label: "Sister and brother",
      description: "Merope is terrified of her brother's violence."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "merope-gaunt",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "KINSHIP",
      label: "Mother and son",
      description: "She dies in the orphanage after naming him Tom Marvolo Riddle."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "tom-riddle-sr",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "KINSHIP",
      label: "Father and son",
      description: "Voldemort kills the father whose name he took."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "CHARACTER",
      toSlug: "aberforth-dumbledore",
      kind: "KINSHIP",
      label: "Brothers",
      description: "The two Dumbledore brothers, bound by Ariana's death."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ariana-dumbledore",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "KINSHIP",
      label: "Sister and brother",
      description: "Ariana's death leaves a wound Albus never speaks of."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ariana-dumbledore",
      toType: "CHARACTER",
      toSlug: "aberforth-dumbledore",
      kind: "KINSHIP",
      label: "Sister and brother",
      description: "Aberforth was the brother who was closest to her."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "neville-longbottom",
      toType: "CHARACTER",
      toSlug: "augusta-longbottom",
      kind: "KINSHIP",
      label: "Grandmother and grandson",
      description: "Augusta raises Neville after his parents are lost."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "xenophilius-lovegood",
      toType: "CHARACTER",
      toSlug: "luna-lovegood",
      kind: "KINSHIP",
      label: "Father and daughter",
      description: "He raises Luna alone at the Rookery."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "parvati-patil",
      toType: "CHARACTER",
      toSlug: "padma-patil",
      kind: "KINSHIP",
      label: "Twin sisters",
      description: "The twins are split across Gryffindor and Ravenclaw."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rowena-ravenclaw",
      toType: "CHARACTER",
      toSlug: "helena-ravenclaw",
      kind: "KINSHIP",
      label: "Mother and daughter",
      description: "Rowena sends the Bloody Baron after the daughter who stole her diadem."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "CHARACTER",
      toSlug: "molly-weasley",
      kind: "ROMANCE",
      label: "Husband and wife",
      description: "They raise seven children at the Burrow and the household of the Order."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "james-potter",
      toType: "CHARACTER",
      toSlug: "lily-potter",
      kind: "ROMANCE",
      label: "Husband and wife",
      description: "The Head Girl and the Marauder marry during the first war."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lucius-malfoy",
      toType: "CHARACTER",
      toSlug: "narcissa-malfoy",
      kind: "ROMANCE",
      label: "Husband and wife",
      description: "A marriage of two great pure-blood houses."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "vernon-dursley",
      toType: "CHARACTER",
      toSlug: "petunia-dursley",
      kind: "ROMANCE",
      label: "Husband and wife",
      description: "The Dursleys' ordinary marriage and extraordinary determination to be normal."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "ROMANCE",
      label: "Married in the epilogue",
      description: "Harry and Ginny marry and have three children."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bill-weasley",
      toType: "CHARACTER",
      toSlug: "fleur-delacour",
      kind: "ROMANCE",
      label: "Husband and wife",
      description: "They marry in 1997 and settle at Shell Cottage."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "nymphadora-tonks",
      toType: "CHARACTER",
      toSlug: "remus-lupin",
      kind: "ROMANCE",
      label: "Husband and wife",
      description: "They marry in 1997; their son Teddy is born in 1998."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "merope-gaunt",
      toType: "CHARACTER",
      toSlug: "tom-riddle-sr",
      kind: "ROMANCE",
      label: "Love potion and abandonment",
      description: "Merope's love potion wins a husband who leaves her when it ends."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cho-chang",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "ROMANCE",
      label: "School romance",
      description: "Their Valentine's Day date in 1996 is a small disaster."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lavender-brown",
      toType: "CHARACTER",
      toSlug: "ron-weasley",
      kind: "ROMANCE",
      label: "Brief romance",
      description: "Ron and Lavender date noisily through the sixth year."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dean-thomas",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "ROMANCE",
      label: "Teen romance",
      description: "Ginny and Dean date before her feelings for Harry surface."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ginny-weasley",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Sorted into Gryffindor in 1992, the year the diary opens the Chamber."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "neville-longbottom",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "The house that makes the most of him."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "seamus-finnigan",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Harry's dormitory mate in Gryffindor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dean-thomas",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Harry's dormitory mate in Gryffindor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "colin-creevey",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Sorted into Gryffindor a year below Harry."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lavender-brown",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Gryffindor girl in Harry's year."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "parvati-patil",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "The Gryffindor half of the Patil twins."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "angelina-johnson",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Gryffindor Chaser and captain."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "katie-bell",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Gryffindor Chaser."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "oliver-wood",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Gryffindor Quidditch captain and Keeper."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "fred-weasley",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "A Beater and the house's loudest prankster."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "george-weasley",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "A Beater and the other half of the twins."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "percy-weasley",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Head Boy of Gryffindor in his last year."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bill-weasley",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "The eldest Weasley, an old Gryffindor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "charlie-weasley",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "The second Weasley son, an old Gryffindor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cedric-diggory",
      toType: "FACTION",
      toSlug: "hufflepuff",
      kind: "ALLEGIANCE",
      label: "Hufflepuff student and Seeker",
      description: "The Hufflepuff prefect and champion."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cho-chang",
      toType: "FACTION",
      toSlug: "ravenclaw",
      kind: "ALLEGIANCE",
      label: "Ravenclaw student and Seeker",
      description: "Ravenclaw's Seeker and a D.A. member."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "padma-patil",
      toType: "FACTION",
      toSlug: "ravenclaw",
      kind: "ALLEGIANCE",
      label: "Ravenclaw student and prefect",
      description: "The Ravenclaw half of the Patil twins."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "pansy-parkinson",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student and prefect",
      description: "Slytherin's prefect and Draco's hanger-on."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "blaise-zabini",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student",
      description: "The quiet, rich boy of the Slytherin dormitory."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "vincent-crabbe",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student",
      description: "Follows Malfoy through the corridors."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gregory-goyle",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student",
      description: "Follows Malfoy through the corridors."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "regulus-black",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student",
      description: "Slytherin pupil and later Death Eater."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bellatrix-lestrange",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student",
      description: "A Black sister and Slytherin pupil."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "narcissa-malfoy",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student",
      description: "A Black sister and Slytherin pupil."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lucius-malfoy",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin student",
      description: "Slytherin pupil and later the school's most powerful governor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Head of Slytherin",
      description: "Snape's house, and the one whose loyalty he shelters."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "james-potter",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Original member",
      description: "Fought Voldemort with the first Order."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lily-potter",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Original member",
      description: "Fought Voldemort with the first Order."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "remus-lupin",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Original member",
      description: "A member in both wars."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Member in both wars",
      description: "The Order's loyal civil servant."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Member in both wars",
      description: "Keeps the order's household at the Burrow."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bill-weasley",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Member in the second war",
      description: "Shelters the Order's fugitives at Shell Cottage."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "nymphadora-tonks",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Member",
      description: "An Auror recruited into the rebuilt Order."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "kingsley-shacklebolt",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Member",
      description: "The Order's calm Auror and public face."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alastor-moody",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Original member",
      description: "The veteran of both wars."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "peter-pettigrew",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Original member, later Voldemort's spy",
      description: "A member in name, a traitor in fact."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rubeus-hagrid",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Member",
      description: "The Order's envoy to the giants and its heart."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "neville-longbottom",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "Signs the parchment in 1995 and stays through the last year."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "luna-lovegood",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "One of the first six to sign."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "hermione-granger",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "Co-founder",
      description: "Writes the parchment and the Protean coins."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "Co-founder",
      description: "One of the first six to sign."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "Leader",
      description: "The Army's teacher and figurehead."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ginny-weasley",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "Names the group Dumbledore's Army and fights at the Ministry."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cho-chang",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "Brings Marietta Edgecombe to the first meeting."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "seamus-finnigan",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "Joins after first doubting Harry's story."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dean-thomas",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "A steady member of the Room's classes."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "parvati-patil",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "Attends the first meeting at the Hog's Head."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "padma-patil",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "Comes to the meetings with her twin sister."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "colin-creevey",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "One of the youngest members."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lavender-brown",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "Signs the parchment in 1995."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "angelina-johnson",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "A member of the first group."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "katie-bell",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "A member of the first group."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "fred-weasley",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "The twins' inventions arm the D.A."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "george-weasley",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "ALLEGIANCE",
      label: "D.A. member",
      description: "The twins' inventions arm the D.A."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bellatrix-lestrange",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Death Eater",
      description: "Voldemort's most loyal follower."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lucius-malfoy",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Death Eater",
      description: "The Malfoy patriarch's old allegiance."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "barty-crouch-jr",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Death Eater",
      description: "Tortured the Longbottoms with Bellatrix."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "fenrir-greyback",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Death Eater",
      description: "Recruits werewolves for Voldemort."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "corban-yaxley",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Death Eater",
      description: "Infiltrates the Ministry."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "antonin-dolohov",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Death Eater",
      description: "A veteran of the first war."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "igor-karkaroff",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Former member",
      description: "Named his fellows at his trial."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "regulus-black",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Former member",
      description: "Defected and stole the locket."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "peter-pettigrew",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Death Eater",
      description: "The Potters' betrayer."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cornelius-fudge",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Minister for Magic",
      description: "Led the Ministry 1990–1996."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rufus-scrimgeour",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Minister for Magic",
      description: "Led the Ministry 1996–1997."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "barty-crouch-sr",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Head of Magical Law Enforcement",
      description: "The judge of the first war's trials."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ludo-bagman",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Head of Magical Games and Sports",
      description: "Organised the World Cup and the Tournament."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "amelia-bones",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Head of Magical Law Enforcement",
      description: "Murdered by Voldemort in 1996."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "pius-thicknesse",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Minister for Magic",
      description: "The puppet Minister under the Imperius Curse."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dolores-umbridge",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Senior Undersecretary",
      description: "The Ministry's pink-clad inquisitor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "arthur-weasley",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Misuse of Muggle Artefacts Office",
      description: "A small office in a small corner of the Ministry."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "percy-weasley",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Ministry official",
      description: "Rises under Fudge and returns at the battle."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rubeus-hagrid",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Keeper of Keys and Grounds",
      description: "Keeper since 1943 and Care of Magical Creatures professor from 1993."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "remus-lupin",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Defence Against the Dark Arts professor",
      description: "Taught in 1993–94."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "horace-slughorn",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Potions master",
      description: "Taught for decades and returned in 1996."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sybill-trelawney",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Divination professor",
      description: "Taught from 1980."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "filius-flitwick",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Charms professor",
      description: "Head of Ravenclaw."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "pomona-sprout",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Herbology professor",
      description: "Head of Hufflepuff."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "poppy-pomfrey",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Matron",
      description: "Keeps the hospital wing."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "argus-filch",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Caretaker",
      description: "Patrols the corridors at night."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "quirinus-quirrell",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Defence Against the Dark Arts professor",
      description: "Taught 1991–92."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gilderoy-lockhart",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Defence Against the Dark Arts professor",
      description: "Taught 1992–93."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dolores-umbridge",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Defence professor and High Inquisitor",
      description: "Takes over the school in 1995–96."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alastor-moody",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Defence Against the Dark Arts professor",
      description: "Named professor for 1994–95."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "firenze",
      toType: "FACTION",
      toSlug: "hogwarts-school",
      kind: "ALLEGIANCE",
      label: "Divination professor",
      description: "Taught after Trelawney's dismissal."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bill-weasley",
      toType: "FACTION",
      toSlug: "gringotts",
      kind: "ALLEGIANCE",
      label: "Curse-breaker",
      description: "Works for the bank in Egypt and Britain."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "griphook",
      toType: "FACTION",
      toSlug: "gringotts",
      kind: "ALLEGIANCE",
      label: "Goblin clerk",
      description: "Serves in the bank's vaults."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "james-potter",
      toType: "FACTION",
      toSlug: "marauders",
      kind: "ALLEGIANCE",
      label: "Prongs",
      description: "One of the four map-makers."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "FACTION",
      toSlug: "marauders",
      kind: "ALLEGIANCE",
      label: "Padfoot",
      description: "One of the four map-makers."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "remus-lupin",
      toType: "FACTION",
      toSlug: "marauders",
      kind: "ALLEGIANCE",
      label: "Moony",
      description: "One of the four map-makers."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "peter-pettigrew",
      toType: "FACTION",
      toSlug: "marauders",
      kind: "ALLEGIANCE",
      label: "Wormtail",
      description: "One of the four map-makers."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "FACTION",
      toSlug: "wizengamot",
      kind: "ALLEGIANCE",
      label: "Chief Warlock",
      description: "Presides over the high court of wizarding Britain."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "GUIDANCE",
      label: "Trusts him with the secret plan",
      description: "Dumbledore makes Snape the keeper of the plan that defeats Voldemort."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "CHARACTER",
      toSlug: "draco-malfoy",
      kind: "GUIDANCE",
      label: "Protects him under Voldemort's orders",
      description: "Snape's Unbreakable Vow binds him to keep Draco alive."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rubeus-hagrid",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "First guide into the wizarding world",
      description: "Hagrid tells Harry he is a wizard and takes him to Diagon Alley."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "remus-lupin",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Teaches the Patronus",
      description: "The private lessons of 1994 give Harry his great defensive spell."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "horace-slughorn",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "GUIDANCE",
      label: "Teacher of the young Riddle",
      description: "Slughorn tells Riddle about Horcruxes and later hides the memory."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "horace-slughorn",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Draws him into the Slug Club",
      description: "Slughorn's favour makes Harry a guest at his dinners."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "neville-longbottom",
      kind: "GUIDANCE",
      label: "Teaches D.A. members",
      description: "The Room of Requirement classes make Neville a real defender."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "aberforth-dumbledore",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Shelters him in the last year",
      description: "Aberforth feeds the trio and opens the passage into the castle."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "pomona-sprout",
      toType: "CHARACTER",
      toSlug: "neville-longbottom",
      kind: "GUIDANCE",
      label: "Herbology teacher",
      description: "The one subject where Neville's talent is recognised early."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "alastor-moody",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Teaches constant vigilance",
      description: "Moody's refrain becomes one of the book's watchwords."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "firenze",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Reads the stars for him",
      description: "Firenze's centaur star-lore is one of Harry's first strange lessons."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sybill-trelawney",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Foretells his fate",
      description: "Her prophecy names the child who can defeat Voldemort."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "minerva-mcgonagall",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "GUIDANCE",
      label: "Transfiguration teacher and head of house",
      description: "McGonagall recognises Hermione's talent and steers her."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "hermione-granger",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "ALLIANCE",
      label: "Best friend",
      description: "She is the mind that keeps the trio's plans alive."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "ALLIANCE",
      label: "Best friend",
      description: "The first friend Harry makes in the wizarding world."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "ALLIANCE",
      label: "Best friends",
      description: "Their friendship survives every quarrel and becomes a marriage."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "neville-longbottom",
      kind: "ALLIANCE",
      label: "D.A. comrades",
      description: "Harry teaches him and Neville becomes one of the war's heroes."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "rubeus-hagrid",
      kind: "ALLIANCE",
      label: "Friends",
      description: "Hagrid's hut is the first wizarding home Harry knows."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "dobby",
      kind: "ALLIANCE",
      label: "Freed and befriended",
      description: "Harry frees Dobby with a sock, and Dobby repays him with his life."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "remus-lupin",
      kind: "ALLIANCE",
      label: "Father figure",
      description: "Lupin is the closest thing Harry has to a father after Sirius."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "CHARACTER",
      toSlug: "james-potter",
      kind: "ALLIANCE",
      label: "Best friends",
      description: "The two Marauders are brothers in all but blood."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "james-potter",
      toType: "CHARACTER",
      toSlug: "sirius-black",
      kind: "ALLIANCE",
      label: "Best friends",
      description: "James and Sirius are inseparable from their first day at Hogwarts."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "CHARACTER",
      toSlug: "remus-lupin",
      kind: "ALLIANCE",
      label: "Marauders together",
      description: "The surviving Marauders rebuild their friendship in 1993."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "remus-lupin",
      toType: "CHARACTER",
      toSlug: "sirius-black",
      kind: "ALLIANCE",
      label: "Marauders together",
      description: "Lupin forgives and trusts Sirius again after twelve years."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "ALLIANCE",
      label: "Secret ally against Voldemort",
      description: "The deepest and most painful partnership of the order."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "CHARACTER",
      toSlug: "gellert-grindelwald",
      kind: "ALLIANCE",
      label: "Youthful friendship and shared ambition",
      description: "The summer of 1899 in Godric's Hollow binds and wounds them both."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dobby",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "ALLIANCE",
      label: "Loyal to the wizard who freed him",
      description: "Dobby serves Harry by choice, not command."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "kreacher",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "ALLIANCE",
      label: "Sworn to serve after inheriting",
      description: "Harry's kindness turns an enemy elf into a loyal one."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "griphook",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "ALLIANCE",
      label: "Bargain for the sword",
      description: "The goblin helps the trio in exchange for Gryffindor's sword."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "olympe-maxime",
      toType: "CHARACTER",
      toSlug: "fleur-delacour",
      kind: "ALLIANCE",
      label: "Headmistress and champion",
      description: "Olympe brings her champion to Hogwarts and stands behind her."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rubeus-hagrid",
      toType: "CHARACTER",
      toSlug: "olympe-maxime",
      kind: "ALLIANCE",
      label: "Tentative friendship",
      description: "Hagrid and Madame Maxime share a bottle and a mission abroad."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "charlie-weasley",
      toType: "CHARACTER",
      toSlug: "rubeus-hagrid",
      kind: "ALLIANCE",
      label: "Fellow dragon-handlers",
      description: "Charlie brings dragons to the tournament and respects Hagrid's way with them."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "hermione-granger",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "ALLIANCE",
      label: "Friends",
      description: "The two become close at the Burrow and at school."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "CHARACTER",
      toSlug: "lily-potter",
      kind: "ALLIANCE",
      label: "Protects Lily's son",
      description: "His love for Lily is the reason Harry survives to the last duel."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bellatrix-lestrange",
      toType: "CHARACTER",
      toSlug: "neville-longbottom",
      kind: "CONFLICT",
      label: "Tortured his parents",
      description: "Bellatrix broke Frank and Alice Longbottom with the Cruciatus Curse."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bellatrix-lestrange",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "CONFLICT",
      label: "Tortures her at Malfoy Manor",
      description: "Bellatrix carves her mark into Hermione during the interrogation."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bellatrix-lestrange",
      toType: "CHARACTER",
      toSlug: "nymphadora-tonks",
      kind: "CONFLICT",
      label: "Kills her niece",
      description: "Bellatrix kills Tonks at the Battle of Hogwarts."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "bellatrix-lestrange",
      toType: "CHARACTER",
      toSlug: "dobby",
      kind: "CONFLICT",
      label: "Kills Dobby with her knife",
      description: "Her thrown knife kills the house-elf as he Apparates away."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "fenrir-greyback",
      toType: "CHARACTER",
      toSlug: "remus-lupin",
      kind: "CONFLICT",
      label: "Bit him as a child",
      description: "Greyback's attack makes Lupin a werewolf for life."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "fenrir-greyback",
      toType: "CHARACTER",
      toSlug: "bill-weasley",
      kind: "CONFLICT",
      label: "Mauled him in the tower",
      description: "Greyback leaves Bill's face scarred in the 1997 attack."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "fenrir-greyback",
      toType: "CHARACTER",
      toSlug: "lavender-brown",
      kind: "CONFLICT",
      label: "Mauls her at Hogwarts",
      description: "Lavender falls to Greyback in the Battle of Hogwarts."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lucius-malfoy",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "CONFLICT",
      label: "The Malfoy feud with Harry",
      description: "Lucius works against Harry from the diary to the Department of Mysteries."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "lucius-malfoy",
      toType: "CHARACTER",
      toSlug: "arthur-weasley",
      kind: "CONFLICT",
      label: "Brawl at Flourish and Blotts",
      description: "Lucius and Arthur fight in the bookshop over the Malfoy-Weasley feud."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dolores-umbridge",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "CONFLICT",
      label: "Blood Quill and detentions",
      description: "Her detentions cut lines into the back of Harry's hand."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dolores-umbridge",
      toType: "FACTION",
      toSlug: "dumbledores-army",
      kind: "CONFLICT",
      label: "Persecutes the D.A.",
      description: "Umbridge bans student groups and hunts the Room of Requirement."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dolores-umbridge",
      toType: "CHARACTER",
      toSlug: "rubeus-hagrid",
      kind: "CONFLICT",
      label: "Attempts to dismiss him",
      description: "Umbridge sends four Aurors to expel or arrest Hagrid."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "dolores-umbridge",
      toType: "CHARACTER",
      toSlug: "sybill-trelawney",
      kind: "CONFLICT",
      label: "Dismisses her from the school",
      description: "Umbridge sacks Trelawney in front of her class."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "draco-malfoy",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "CONFLICT",
      label: "Mocks her blood",
      description: "Draco's blood slurs follow Hermione through every school year."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "draco-malfoy",
      toType: "CHARACTER",
      toSlug: "ron-weasley",
      kind: "CONFLICT",
      label: "Rivalry and mockery",
      description: "The Weasley poverty is Draco's favourite joke."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "CHARACTER",
      toSlug: "james-potter",
      kind: "CONFLICT",
      label: "Schoolboy enemies",
      description: "Their hatred defines both of their years at school."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "CHARACTER",
      toSlug: "sirius-black",
      kind: "CONFLICT",
      label: "Schoolboy enmity",
      description: "Snape never forgives Sirius for the werewolf trick."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "CHARACTER",
      toSlug: "lily-potter",
      kind: "CONFLICT",
      label: "The friendship he broke",
      description: "His choice of friends and his word end their friendship for good."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "CONFLICT",
      label: "Blames her for Sirius",
      description: "Harry hunts Bellatrix from the Department of Mysteries onward."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "percy-weasley",
      toType: "CHARACTER",
      toSlug: "arthur-weasley",
      kind: "CONFLICT",
      label: "Family estrangement",
      description: "Percy sides with the Ministry against his own father."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "percy-weasley",
      toType: "CHARACTER",
      toSlug: "molly-weasley",
      kind: "CONFLICT",
      label: "Family estrangement",
      description: "He returns the Weasley jumper and stops writing home."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "CHARACTER",
      toSlug: "peter-pettigrew",
      kind: "CONFLICT",
      label: "Betrayal",
      description: "Peter's treachery sends Sirius to Azkaban for twelve years."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "james-potter",
      toType: "CHARACTER",
      toSlug: "peter-pettigrew",
      kind: "CONFLICT",
      label: "Betrayal",
      description: "Pettigrew's betrayal delivers James and Lily to Voldemort."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "peter-pettigrew",
      kind: "CONFLICT",
      label: "Pettigrew's debt",
      description: "Harry spares him in the Shrieking Shack, and the mercy costs Peter his life."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "molly-weasley",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "CONFLICT",
      label: "Kills Bellatrix",
      description: "Molly kills Bellatrix in the Great Hall after she strikes at Ginny."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "neville-longbottom",
      toType: "CHARACTER",
      toSlug: "nagini",
      kind: "CONFLICT",
      label: "Kills Nagini",
      description: "Neville cuts down the last Horcrux with the sword of Gryffindor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "voldemort",
      toType: "CHARACTER",
      toSlug: "gellert-grindelwald",
      kind: "CONFLICT",
      label: "Kills him in Nurmengard",
      description: "Voldemort murders the old dark wizard for the Elder Wand's secret."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "voldemort",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "CONFLICT",
      label: "Kills his servant",
      description: "Voldemort has Nagini kill Snape for the mastery of the wand."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "voldemort",
      toType: "CHARACTER",
      toSlug: "igor-karkaroff",
      kind: "CONFLICT",
      label: "Desertion punished",
      description: "Karkaroff flees when the Dark Mark burns, and is found dead."
    },
    {
      fromType: "FACTION",
      fromSlug: "death-eaters",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "CONFLICT",
      label: "Infiltrate and seize the Ministry",
      description: "Voldemort's followers take the government from within in 1997."
    },
    {
      fromType: "FACTION",
      fromSlug: "death-eaters",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "CONFLICT",
      label: "War of the two societies",
      description: "The two secret societies fight each other across both wars."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "voldemort",
      toType: "CHARACTER",
      toSlug: "neville-longbottom",
      kind: "CONFLICT",
      label: "The prophecy's other possible child",
      description: "Neville might have been the child of the prophecy."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "arthur-weasley",
      kind: "RESIDENCE",
      label: "Family home",
      description: "The Weasley patriarch's house, extended haphazardly over the years."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "molly-weasley",
      kind: "RESIDENCE",
      label: "Family home",
      description: "Molly runs the Burrow and its household."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "bill-weasley",
      kind: "RESIDENCE",
      label: "Childhood home",
      description: "The eldest Weasley grew up here."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "charlie-weasley",
      kind: "RESIDENCE",
      label: "Childhood home",
      description: "Home before the dragon reserve in Romania."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "percy-weasley",
      kind: "RESIDENCE",
      label: "Childhood home",
      description: "The house he leaves for the Ministry and returns to at the end."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "fred-weasley",
      kind: "RESIDENCE",
      label: "Childhood home",
      description: "The twins' noisy childhood at the Burrow."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "george-weasley",
      kind: "RESIDENCE",
      label: "Childhood home",
      description: "The twins' noisy childhood at the Burrow."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "RESIDENCE",
      label: "Childhood home",
      description: "The only daughter grows up at the Burrow."
    },
    {
      fromType: "LOCATION",
      fromSlug: "godrics-hollow",
      toType: "CHARACTER",
      toSlug: "lily-potter",
      kind: "RESIDENCE",
      label: "Home and place of death",
      description: "The Potters' house, destroyed by Voldemort in 1981."
    },
    {
      fromType: "LOCATION",
      fromSlug: "godrics-hollow",
      toType: "CHARACTER",
      toSlug: "james-potter",
      kind: "RESIDENCE",
      label: "Home and place of death",
      description: "James dies at the house on 31 October 1981."
    },
    {
      fromType: "LOCATION",
      fromSlug: "godrics-hollow",
      toType: "CHARACTER",
      toSlug: "bathilda-bagshot",
      kind: "RESIDENCE",
      label: "Village home",
      description: "The old historian lives alone in the village."
    },
    {
      fromType: "LOCATION",
      fromSlug: "privet-drive",
      toType: "CHARACTER",
      toSlug: "vernon-dursley",
      kind: "RESIDENCE",
      label: "Family home",
      description: "Number Four, Privet Drive, where Vernon insists on normality."
    },
    {
      fromType: "LOCATION",
      fromSlug: "privet-drive",
      toType: "CHARACTER",
      toSlug: "petunia-dursley",
      kind: "RESIDENCE",
      label: "Family home",
      description: "Petunia's immaculate house and the cupboard under the stairs."
    },
    {
      fromType: "LOCATION",
      fromSlug: "privet-drive",
      toType: "CHARACTER",
      toSlug: "dudley-dursley",
      kind: "RESIDENCE",
      label: "Family home",
      description: "Dudley grows up as the centre of the household."
    },
    {
      fromType: "LOCATION",
      fromSlug: "malfoy-manor",
      toType: "CHARACTER",
      toSlug: "lucius-malfoy",
      kind: "RESIDENCE",
      label: "Malfoy seat",
      description: "The Malfoy family's great house in Wiltshire."
    },
    {
      fromType: "LOCATION",
      fromSlug: "malfoy-manor",
      toType: "CHARACTER",
      toSlug: "narcissa-malfoy",
      kind: "RESIDENCE",
      label: "Malfoy seat",
      description: "Narcissa's home, and later Voldemort's headquarters."
    },
    {
      fromType: "LOCATION",
      fromSlug: "malfoy-manor",
      toType: "CHARACTER",
      toSlug: "draco-malfoy",
      kind: "RESIDENCE",
      label: "Malfoy seat",
      description: "Draco's childhood home."
    },
    {
      fromType: "LOCATION",
      fromSlug: "malfoy-manor",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "RESIDENCE",
      label: "Stays at the manor in 1998",
      description: "Bellatrix keeps rooms at the Malfoys' house in the last year."
    },
    {
      fromType: "LOCATION",
      fromSlug: "shell-cottage",
      toType: "CHARACTER",
      toSlug: "bill-weasley",
      kind: "RESIDENCE",
      label: "Seaside home",
      description: "Bill and Fleur settle in Cornwall after their wedding."
    },
    {
      fromType: "LOCATION",
      fromSlug: "shell-cottage",
      toType: "CHARACTER",
      toSlug: "fleur-delacour",
      kind: "RESIDENCE",
      label: "Seaside home",
      description: "Fleur moves to Britain for the war and lives at the cottage."
    },
    {
      fromType: "LOCATION",
      fromSlug: "spinners-end",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "RESIDENCE",
      label: "Childhood home",
      description: "The mean street where Snape grew up."
    },
    {
      fromType: "LOCATION",
      fromSlug: "little-hangleton",
      toType: "CHARACTER",
      toSlug: "merope-gaunt",
      kind: "RESIDENCE",
      label: "The Gaunt shack lies nearby",
      description: "The Gaunt family lived in a shack near the village."
    },
    {
      fromType: "LOCATION",
      fromSlug: "riddle-house",
      toType: "CHARACTER",
      toSlug: "tom-riddle-sr",
      kind: "RESIDENCE",
      label: "Family home",
      description: "The Riddle family's mansion above Little Hangleton."
    },
    {
      fromType: "LOCATION",
      fromSlug: "grimmauld-place",
      toType: "CHARACTER",
      toSlug: "sirius-black",
      kind: "RESIDENCE",
      label: "Black family house",
      description: "Sirius grows up in the Black house and later makes it the Order's headquarters."
    },
    {
      fromType: "LOCATION",
      fromSlug: "grimmauld-place",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "RESIDENCE",
      label: "Inherited house",
      description: "Sirius leaves the house to Harry."
    },
    {
      fromType: "LOCATION",
      fromSlug: "hogwarts",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "RESIDENCE",
      label: "School",
      description: "Harry's true home for seven years."
    },
    {
      fromType: "LOCATION",
      fromSlug: "hagrids-hut",
      toType: "CHARACTER",
      toSlug: "rubeus-hagrid",
      kind: "RESIDENCE",
      label: "Home at the forest edge",
      description: "Hagrid's stone hut and pumpkin patch."
    },
    {
      fromType: "LOCATION",
      fromSlug: "azkaban",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "RESIDENCE",
      label: "Imprisoned after 1981",
      description: "Fourteen years in the island prison before the 1996 breakout."
    },
    {
      fromType: "LOCATION",
      fromSlug: "azkaban",
      toType: "CHARACTER",
      toSlug: "igor-karkaroff",
      kind: "RESIDENCE",
      label: "Imprisoned before his trial",
      description: "Karkaroff served time before naming his fellows."
    },
    {
      fromType: "LOCATION",
      fromSlug: "azkaban",
      toType: "CHARACTER",
      toSlug: "morfin-gaunt",
      kind: "RESIDENCE",
      label: "Dies in Azkaban",
      description: "Morfin dies in the prison after Voldemort's frame-up."
    },
    {
      fromType: "LOCATION",
      fromSlug: "azkaban",
      toType: "CHARACTER",
      toSlug: "barty-crouch-jr",
      kind: "RESIDENCE",
      label: "Imprisoned after the Longbottom tortures",
      description: "He is jailed, then hidden at home by his father."
    },
    {
      fromType: "LOCATION",
      fromSlug: "ollivanders",
      toType: "CHARACTER",
      toSlug: "garrick-ollivander",
      kind: "RESIDENCE",
      label: "Runs the wand shop",
      description: "The wandmaker's dusty shop on Diagon Alley."
    },
    {
      fromType: "LOCATION",
      fromSlug: "black-lake",
      toType: "SPECIES",
      toSlug: "merpeople",
      kind: "RESIDENCE",
      label: "Underwater village",
      description: "The merpeople's village lies beneath the lake."
    },
    {
      fromType: "LOCATION",
      fromSlug: "forbidden-forest",
      toType: "SPECIES",
      toSlug: "thestrals",
      kind: "RESIDENCE",
      label: "Herd lives in the forest",
      description: "The school herd of thestrals makes its home among the trees."
    },
    {
      fromType: "LOCATION",
      fromSlug: "chamber-of-secrets",
      toType: "SPECIES",
      toSlug: "basilisks",
      kind: "RESIDENCE",
      label: "The basilisk's lair",
      description: "Slytherin's basilisk sleeps in the Chamber for a thousand years."
    },
    {
      fromType: "LOCATION",
      fromSlug: "gringotts",
      toType: "SPECIES",
      toSlug: "dragons",
      kind: "RESIDENCE",
      label: "Guard the deep vaults",
      description: "A blinded dragon guards the deepest vaults of the bank."
    },
    {
      fromType: "LOCATION",
      fromSlug: "hogwarts",
      toType: "SPECIES",
      toSlug: "ghosts",
      kind: "RESIDENCE",
      label: "Haunt the castle",
      description: "Hogwarts keeps a whole society of house ghosts."
    },
    {
      fromType: "LOCATION",
      fromSlug: "hogwarts",
      toType: "SPECIES",
      toSlug: "owls",
      kind: "RESIDENCE",
      label: "Owlery at Hogwarts",
      description: "The school's postal owls roost in the owlery."
    },
    {
      fromType: "SPECIES",
      fromSlug: "giants",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "ALLEGIANCE",
      label: "Fought for him in the second war",
      description: "Most of the giants join Voldemort after the Death Eaters' promises."
    },
    {
      fromType: "SPECIES",
      fromSlug: "dementors",
      toType: "FACTION",
      toSlug: "ministry-of-magic",
      kind: "ALLEGIANCE",
      label: "Once Azkaban's guards",
      description: "The Ministry employs them as jailers, and loses them to Voldemort."
    },
    {
      fromType: "SPECIES",
      fromSlug: "veela",
      toType: "CHARACTER",
      toSlug: "fleur-delacour",
      kind: "ORIGIN",
      label: "Part-veela ancestry",
      description: "Fleur inherits her Veela charm from her grandmother."
    },
    {
      fromType: "SPECIES",
      fromSlug: "phoenixes",
      toType: "CHARACTER",
      toSlug: "fawkes",
      kind: "ORIGIN",
      label: "Fawkes is a phoenix",
      description: "Dumbledore's bird is the series' only named phoenix."
    },
    {
      fromType: "SPECIES",
      fromSlug: "goblins",
      toType: "FACTION",
      toSlug: "gringotts",
      kind: "ORIGIN",
      label: "Goblin-run bank",
      description: "The bank's counters and vaults are staffed by goblins."
    },
    {
      fromType: "SPECIES",
      fromSlug: "werewolves",
      toType: "CHARACTER",
      toSlug: "remus-lupin",
      kind: "ORIGIN",
      label: "Lupin is a werewolf",
      description: "Bitten by Greyback as a boy."
    },
    {
      fromType: "SPECIES",
      fromSlug: "centaurs",
      toType: "CHARACTER",
      toSlug: "firenze",
      kind: "ORIGIN",
      label: "Firenze is a centaur",
      description: "The Divination professor belongs to the forest herd."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "godric-gryffindor",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ORIGIN",
      label: "Founder of the house",
      description: "Gryffindor house takes its name and values from him."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "salazar-slytherin",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ORIGIN",
      label: "Founder of the house",
      description: "Slytherin house takes its name and ambition from him."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rowena-ravenclaw",
      toType: "FACTION",
      toSlug: "ravenclaw",
      kind: "ORIGIN",
      label: "Founder of the house",
      description: "Ravenclaw house takes its name and love of learning from her."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "helga-hufflepuff",
      toType: "FACTION",
      toSlug: "hufflepuff",
      kind: "ORIGIN",
      label: "Founder of the house",
      description: "Hufflepuff house takes its name and loyalty from her."
    },
    {
      fromType: "FACTION",
      fromSlug: "gryffindor",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "ORIGIN",
      label: "One of the founding houses at Hogwarts",
      description: "The house of Godric Gryffindor."
    },
    {
      fromType: "FACTION",
      fromSlug: "slytherin",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "ORIGIN",
      label: "One of the founding houses at Hogwarts",
      description: "The house of Salazar Slytherin."
    },
    {
      fromType: "FACTION",
      fromSlug: "ravenclaw",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "ORIGIN",
      label: "One of the founding houses at Hogwarts",
      description: "The house of Rowena Ravenclaw."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "sorting-hat",
      toType: "CHARACTER",
      toSlug: "godric-gryffindor",
      kind: "ORIGIN",
      label: "Once Gryffindor's own hat",
      description: "The hat belonged to Godric before the founders enchanted it."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-built",
      toType: "CHARACTER",
      toSlug: "salazar-slytherin",
      kind: "EVENT_PARTICIPATION",
      label: "Built the Chamber",
      description: "Slytherin hides the Chamber and its basilisk before leaving the school."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-built",
      toType: "LOCATION",
      toSlug: "chamber-of-secrets",
      kind: "EVENT_PARTICIPATION",
      label: "Sealed beneath the castle",
      description: "The Chamber waits under Hogwarts for the Heir of Slytherin."
    },
    {
      fromType: "EVENT",
      fromSlug: "riddle-family-murdered",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "EVENT_PARTICIPATION",
      label: "Killed his father's family",
      description: "The sixteen-year-old Riddle murders the Riddles at Little Hangleton."
    },
    {
      fromType: "EVENT",
      fromSlug: "riddle-family-murdered",
      toType: "LOCATION",
      toSlug: "riddle-house",
      kind: "EVENT_PARTICIPATION",
      label: "Scene of the murders",
      description: "The Riddle House on the hill above Little Hangleton."
    },
    {
      fromType: "EVENT",
      fromSlug: "first-horcruxes",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "EVENT_PARTICIPATION",
      label: "Made the first Horcruxes",
      description: "The diary and the ring are the first pieces of soul split off."
    },
    {
      fromType: "EVENT",
      fromSlug: "defeat-of-grindelwald",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "EVENT_PARTICIPATION",
      label: "Defeated Grindelwald",
      description: "Dumbledore wins the duel that takes the Elder Wand."
    },
    {
      fromType: "EVENT",
      fromSlug: "defeat-of-grindelwald",
      toType: "CHARACTER",
      toSlug: "gellert-grindelwald",
      kind: "EVENT_PARTICIPATION",
      label: "Defeated in 1945",
      description: "Grindelwald loses the wand and is imprisoned in Nurmengard."
    },
    {
      fromType: "EVENT",
      fromSlug: "order-of-the-phoenix-founded",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "EVENT_PARTICIPATION",
      label: "Founded the Order",
      description: "Dumbledore gathers the first secret society against Voldemort."
    },
    {
      fromType: "EVENT",
      fromSlug: "order-of-the-phoenix-founded",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "EVENT_PARTICIPATION",
      label: "Founded in the first war",
      description: "The Order begins its underground resistance."
    },
    {
      fromType: "EVENT",
      fromSlug: "prophecy-at-the-hogs-head",
      toType: "CHARACTER",
      toSlug: "sybill-trelawney",
      kind: "EVENT_PARTICIPATION",
      label: "Spoke the prophecy",
      description: "Her trance in the Hog's Head sets the terms of Harry's life."
    },
    {
      fromType: "EVENT",
      fromSlug: "prophecy-at-the-hogs-head",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "EVENT_PARTICIPATION",
      label: "Heard the prophecy",
      description: "Dumbledore is the only full witness of the words."
    },
    {
      fromType: "EVENT",
      fromSlug: "prophecy-at-the-hogs-head",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "EVENT_PARTICIPATION",
      label: "Overheard part of it",
      description: "Snape carries what he hears to Voldemort."
    },
    {
      fromType: "EVENT",
      fromSlug: "prophecy-at-the-hogs-head",
      toType: "LOCATION",
      toSlug: "hogs-head",
      kind: "EVENT_PARTICIPATION",
      label: "Spoken in the pub's private room",
      description: "The interview takes place at Aberforth's inn."
    },
    {
      fromType: "EVENT",
      fromSlug: "longbottoms-tortured",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "EVENT_PARTICIPATION",
      label: "Tortured the Longbottoms",
      description: "Bellatrix breaks Frank and Alice with the Cruciatus Curse."
    },
    {
      fromType: "EVENT",
      fromSlug: "longbottoms-tortured",
      toType: "CHARACTER",
      toSlug: "barty-crouch-jr",
      kind: "EVENT_PARTICIPATION",
      label: "Joined the torture",
      description: "Barty Crouch Jr is convicted with the Lestranges."
    },
    {
      fromType: "EVENT",
      fromSlug: "longbottoms-tortured",
      toType: "CHARACTER",
      toSlug: "neville-longbottom",
      kind: "EVENT_PARTICIPATION",
      label: "His parents were the victims",
      description: "Neville grows up with the consequences of their madness."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-reopened",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "EVENT_PARTICIPATION",
      label: "Opened the Chamber under the diary's influence",
      description: "Riddle's diary possesses her and sets the basilisk loose."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-reopened",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Killed the basilisk",
      description: "Harry enters the Chamber and destroys the diary."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-reopened",
      toType: "LOCATION",
      toSlug: "chamber-of-secrets",
      kind: "EVENT_PARTICIPATION",
      label: "The Chamber is opened again",
      description: "Fifty years after Riddle's first opening, the chamber is entered again."
    },
    {
      fromType: "EVENT",
      fromSlug: "quidditch-world-cup-attack",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "EVENT_PARTICIPATION",
      label: "Rampaged through the campsite",
      description: "Masked Death Eaters burn tents and terrorise the Muggle family."
    },
    {
      fromType: "EVENT",
      fromSlug: "quidditch-world-cup-attack",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Witnessed the attack",
      description: "Harry and the Weasleys flee the camp and see the Dark Mark."
    },
    {
      fromType: "EVENT",
      fromSlug: "triwizard-tournament",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Champion",
      description: "The Goblet of Fire names him a fourth champion."
    },
    {
      fromType: "EVENT",
      fromSlug: "triwizard-tournament",
      toType: "CHARACTER",
      toSlug: "cedric-diggory",
      kind: "EVENT_PARTICIPATION",
      label: "Champion",
      description: "Hogwarts' rightful champion, killed in the graveyard."
    },
    {
      fromType: "EVENT",
      fromSlug: "triwizard-tournament",
      toType: "CHARACTER",
      toSlug: "fleur-delacour",
      kind: "EVENT_PARTICIPATION",
      label: "Champion",
      description: "Beauxbatons' champion for the revived tournament."
    },
    {
      fromType: "EVENT",
      fromSlug: "triwizard-tournament",
      toType: "CHARACTER",
      toSlug: "viktor-krum",
      kind: "EVENT_PARTICIPATION",
      label: "Champion",
      description: "Durmstrang's champion for the revived tournament."
    },
    {
      fromType: "EVENT",
      fromSlug: "triwizard-tournament",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "EVENT_PARTICIPATION",
      label: "Hosted at Hogwarts",
      description: "The three tasks are held on the school grounds."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-department-of-mysteries",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Led the D.A. into the Hall of Prophecy",
      description: "Harry takes his friends into the Department on Voldemort's lure."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-department-of-mysteries",
      toType: "CHARACTER",
      toSlug: "sirius-black",
      kind: "EVENT_PARTICIPATION",
      label: "Killed through the veil",
      description: "Sirius falls beyond the veil in the room of Death."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-department-of-mysteries",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "EVENT_PARTICIPATION",
      label: "Duelled Voldemort",
      description: "Dumbledore arrives in time to face the Dark Lord himself."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-department-of-mysteries",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "EVENT_PARTICIPATION",
      label: "Killed Sirius",
      description: "Bellatrix's curse sends Sirius through the veil."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-department-of-mysteries",
      toType: "LOCATION",
      toSlug: "department-of-mysteries",
      kind: "EVENT_PARTICIPATION",
      label: "Fought in the Department",
      description: "The battle destroys the Hall of Prophecy and the Time-Turners."
    },
    {
      fromType: "EVENT",
      fromSlug: "death-of-dumbledore",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "EVENT_PARTICIPATION",
      label: "Killed on the Tower",
      description: "The headmaster dies at the hand he chose on the Astronomy Tower."
    },
    {
      fromType: "EVENT",
      fromSlug: "death-of-dumbledore",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "EVENT_PARTICIPATION",
      label: "Cast the Killing Curse",
      description: "Snape acts on Dumbledore's own arrangement."
    },
    {
      fromType: "EVENT",
      fromSlug: "death-of-dumbledore",
      toType: "CHARACTER",
      toSlug: "draco-malfoy",
      kind: "EVENT_PARTICIPATION",
      label: "Disarmed Dumbledore first",
      description: "Draco's disarming spell passes the Elder Wand's allegiance."
    },
    {
      fromType: "EVENT",
      fromSlug: "death-of-dumbledore",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "EVENT_PARTICIPATION",
      label: "Died above the school",
      description: "Dumbledore falls from the Astronomy Tower into the grounds."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-seven-potters",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Escaped Privet Drive",
      description: "The real Harry flies with Hagrid to the Burrow."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-seven-potters",
      toType: "CHARACTER",
      toSlug: "alastor-moody",
      kind: "EVENT_PARTICIPATION",
      label: "Killed in the flight",
      description: "Moody is struck down over the countryside."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-seven-potters",
      toType: "CHARACTER",
      toSlug: "rubeus-hagrid",
      kind: "EVENT_PARTICIPATION",
      label: "Flew with Harry",
      description: "Hagrid carries Harry on Sirius's motorbike."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-seven-potters",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "EVENT_PARTICIPATION",
      label: "Pursued the real Harry",
      description: "Voldemort flies for the first time to hunt the real Potter."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-the-seven-potters",
      toType: "LOCATION",
      toSlug: "privet-drive",
      kind: "EVENT_PARTICIPATION",
      label: "Began at Privet Drive",
      description: "The escort leaves Number Four, Privet Drive, at dusk."
    },
    {
      fromType: "EVENT",
      fromSlug: "escape-from-malfoy-manor",
      toType: "CHARACTER",
      toSlug: "dobby",
      kind: "EVENT_PARTICIPATION",
      label: "Died rescuing the prisoners",
      description: "Bellatrix's knife strikes Dobby as he Apparates away."
    },
    {
      fromType: "EVENT",
      fromSlug: "escape-from-malfoy-manor",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "EVENT_PARTICIPATION",
      label: "Tortured Hermione and killed Dobby",
      description: "Bellatrix is the interrogator of Malfoy Manor."
    },
    {
      fromType: "EVENT",
      fromSlug: "escape-from-malfoy-manor",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Rescued from the cellar",
      description: "Harry is freed from the Malfoys' cellar by Dobby."
    },
    {
      fromType: "EVENT",
      fromSlug: "escape-from-malfoy-manor",
      toType: "LOCATION",
      toSlug: "malfoy-manor",
      kind: "EVENT_PARTICIPATION",
      label: "Began at the manor",
      description: "The trio are held in the Malfoys' drawing room and cellars."
    },
    {
      fromType: "EVENT",
      fromSlug: "escape-from-malfoy-manor",
      toType: "LOCATION",
      toSlug: "shell-cottage",
      kind: "EVENT_PARTICIPATION",
      label: "Dobby dies at the cottage",
      description: "The rescued prisoners Apparate to Bill and Fleur's house."
    },
    {
      fromType: "EVENT",
      fromSlug: "gringotts-break-in",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Entered the bank in disguise",
      description: "Harry goes in as Bellatrix's Polyjuiced attendant."
    },
    {
      fromType: "EVENT",
      fromSlug: "gringotts-break-in",
      toType: "CHARACTER",
      toSlug: "griphook",
      kind: "EVENT_PARTICIPATION",
      label: "Guided them into the vault",
      description: "The goblin leads the trio to the Lestranges' vault."
    },
    {
      fromType: "EVENT",
      fromSlug: "gringotts-break-in",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "EVENT_PARTICIPATION",
      label: "Found the cup",
      description: "Hermione takes Hufflepuff's cup from the burning vault."
    },
    {
      fromType: "EVENT",
      fromSlug: "gringotts-break-in",
      toType: "LOCATION",
      toSlug: "gringotts",
      kind: "EVENT_PARTICIPATION",
      label: "The break-in itself",
      description: "The vault is raided and the escape is on the dragon's back."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "EVENT_PARTICIPATION",
      label: "Killed by Molly Weasley",
      description: "Bellatrix dies in the Great Hall after striking at Ginny."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "nagini",
      kind: "EVENT_PARTICIPATION",
      label: "Killed by Neville",
      description: "The last Horcrux is cut down in the Great Hall."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-hogwarts",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "EVENT_PARTICIPATION",
      label: "Fought through the castle",
      description: "Students, teachers and the Order defend the school."
    },
    {
      fromType: "EVENT",
      fromSlug: "attack-at-godrics-hollow",
      toType: "CHARACTER",
      toSlug: "lily-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Died for her son",
      description: "Lily's refusal to stand aside protects Harry."
    },
    {
      fromType: "EVENT",
      fromSlug: "attack-at-godrics-hollow",
      toType: "CHARACTER",
      toSlug: "james-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Died defending his family",
      description: "James falls without a wand in the doorway."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-opened",
      toType: "CHARACTER",
      toSlug: "moaning-myrtle",
      kind: "EVENT_PARTICIPATION",
      label: "Killed by the basilisk",
      description: "Myrtle Warren is the Chamber's first victim."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-opened",
      toType: "CHARACTER",
      toSlug: "rubeus-hagrid",
      kind: "EVENT_PARTICIPATION",
      label: "Falsely accused",
      description: "Riddle's frame-up gets Hagrid expelled."
    },
    {
      fromType: "EVENT",
      fromSlug: "return-of-voldemort",
      toType: "CHARACTER",
      toSlug: "peter-pettigrew",
      kind: "EVENT_PARTICIPATION",
      label: "Restores Voldemort's body",
      description: "Pettigrew performs the ritual in the Little Hangleton graveyard."
    },
    {
      fromType: "EVENT",
      fromSlug: "return-of-voldemort",
      toType: "LOCATION",
      toSlug: "little-hangleton",
      kind: "EVENT_PARTICIPATION",
      label: "Resurrection in the graveyard",
      description: "The ritual takes place among the Riddle graves."
    },
    {
      fromType: "EVENT",
      fromSlug: "philosophers-stone-defended",
      toType: "CHARACTER",
      toSlug: "quirinus-quirrell",
      kind: "EVENT_PARTICIPATION",
      label: "Attempted to steal the Stone",
      description: "Quirrell, with Voldemort on the back of his head, fails at the last."
    },
    {
      fromType: "EVENT",
      fromSlug: "founding-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "godric-gryffindor",
      kind: "EVENT_PARTICIPATION",
      label: "Among the four founders",
      description: "Gryffindor helps build and staff the new school."
    },
    {
      fromType: "EVENT",
      fromSlug: "founding-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "salazar-slytherin",
      kind: "EVENT_PARTICIPATION",
      label: "Among the four founders",
      description: "Slytherin founds a house and later leaves the school."
    },
    {
      fromType: "EVENT",
      fromSlug: "founding-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "rowena-ravenclaw",
      kind: "EVENT_PARTICIPATION",
      label: "Among the four founders",
      description: "Ravenclaw gives the school a house of learning."
    },
    {
      fromType: "EVENT",
      fromSlug: "founding-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "helga-hufflepuff",
      kind: "EVENT_PARTICIPATION",
      label: "Among the four founders",
      description: "Hufflepuff takes the students the others would not."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "ARTIFACT",
      toSlug: "elder-wand",
      kind: "SUCCESSION",
      label: "Master of the Elder Wand",
      description: "Dumbledore takes the wand from Grindelwald in 1945."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "draco-malfoy",
      toType: "ARTIFACT",
      toSlug: "elder-wand",
      kind: "SUCCESSION",
      label: "Won its allegiance by disarming Dumbledore",
      description: "The wand's loyalty passes to whoever defeated its master."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "ARTIFACT",
      toSlug: "elder-wand",
      kind: "SUCCESSION",
      label: "Master by conquest",
      description: "Harry takes Draco's wand and the Elder Wand's allegiance follows."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "cornelius-fudge",
      toType: "CHARACTER",
      toSlug: "rufus-scrimgeour",
      kind: "SUCCESSION",
      label: "Ministerial succession",
      description: "Scrimgeour replaces Fudge as Minister for Magic in 1996."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rufus-scrimgeour",
      toType: "CHARACTER",
      toSlug: "pius-thicknesse",
      kind: "SUCCESSION",
      label: "Ministerial succession",
      description: "Thicknesse is installed as Minister when the Ministry falls."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "pius-thicknesse",
      toType: "CHARACTER",
      toSlug: "kingsley-shacklebolt",
      kind: "SUCCESSION",
      label: "Ministerial succession",
      description: "Kingsley becomes Minister for Magic after the war."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "CHARACTER",
      toSlug: "minerva-mcgonagall",
      kind: "SUCCESSION",
      label: "Headmistress after his death",
      description: "McGonagall takes the school when Dumbledore falls."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "minerva-mcgonagall",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "SUCCESSION",
      label: "Named Headmaster in 1997",
      description: "Voldemort installs Snape over McGonagall's protest."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "CHARACTER",
      toSlug: "minerva-mcgonagall",
      kind: "SUCCESSION",
      label: "School retaken in 1998",
      description: "McGonagall drives Snape out and restores the school."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "marvolo-gaunts-ring",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "SUCCESSION",
      label: "Passed to the grandson who made it a Horcrux",
      description: "The Gaunt ring comes to Voldemort through his mother's family."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "slytherins-locket",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "SUCCESSION",
      label: "Passed down the Gaunt line",
      description: "The locket comes to Voldemort through his mother's family."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "sorting-hat",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "OTHER",
      label: "Oldest artifact of the school",
      description: "The hat has sorted every Hogwarts pupil since the founding."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "mirror-of-erised",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "OTHER",
      label: "Set as the Stone's last guard",
      description: "Dumbledore hides the mirror at Hogwarts as the last protection."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "pensieve",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "OTHER",
      label: "Kept in his study",
      description: "Dumbledore uses the Pensieve to examine memories."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "time-turner",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "OTHER",
      label: "Used to save Sirius and Buckbeak",
      description: "Hermione turns back three hours at the end of her third year."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "tales-of-beedle-the-bard",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "OTHER",
      label: "Bequeathed to her by Dumbledore",
      description: "The book of tales is left to Hermione in the will."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "hermiones-beaded-bag",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "OTHER",
      label: "Extension-Charmed bag",
      description: "Hermione carries the trio's whole household in it."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "firebolt",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Gift from Sirius Black",
      description: "The anonymous Christmas present is from Harry's godfather."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "advanced-potion-making",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Annotated by the Half-Blood Prince",
      description: "Snape's marginal notes give Harry a year of borrowed brilliance."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "tom-riddles-diary",
      toType: "CHARACTER",
      toSlug: "ginny-weasley",
      kind: "OTHER",
      label: "Possesses her in 1992",
      description: "The diary writes back and drains Ginny's life."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "marvolo-gaunts-ring",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "OTHER",
      label: "Curses his hand",
      description: "The ring's Horcrux defense withers Dumbledore's hand."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "slytherins-locket",
      toType: "CHARACTER",
      toSlug: "dolores-umbridge",
      kind: "OTHER",
      label: "Taken from Mundungus and worn by Umbridge",
      description: "Umbridge wears the locket as a mark of her blood-purity posturing."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "hufflepuffs-cup",
      toType: "CHARACTER",
      toSlug: "bellatrix-lestrange",
      kind: "OTHER",
      label: "Kept in her vault",
      description: "Bellatrix holds the cup in her deepest Gringotts vault."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "ravenclaws-diadem",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Found in the Room of Requirement",
      description: "Harry finds the diadem where Voldemort hid it."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "ravenclaws-diadem",
      toType: "CHARACTER",
      toSlug: "helena-ravenclaw",
      kind: "OTHER",
      label: "Stolen from her mother by Helena",
      description: "Helena's theft sets off the tragedy of Ravenclaw's line."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "sorting-hat",
      toType: "CHARACTER",
      toSlug: "neville-longbottom",
      kind: "OTHER",
      label: "Gives him the sword of Gryffindor",
      description: "Neville draws the sword from the Hat in 1998."
    },
    {
      fromType: "LOCATION",
      fromSlug: "great-hall",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "OTHER",
      label: "Hall within the castle",
      description: "The central hall where the school eats, sorts and fights."
    },
    {
      fromType: "LOCATION",
      fromSlug: "quidditch-pitch",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "OTHER",
      label: "Pitch within the school grounds",
      description: "The oval Quidditch stadium beside the castle."
    },
    {
      fromType: "LOCATION",
      fromSlug: "three-broomsticks",
      toType: "LOCATION",
      toSlug: "hogsmeade",
      kind: "OTHER",
      label: "Pub in the village",
      description: "The Three Broomsticks sits on the village High Street."
    },
    {
      fromType: "LOCATION",
      fromSlug: "honeydukes",
      toType: "LOCATION",
      toSlug: "hogsmeade",
      kind: "OTHER",
      label: "Sweet shop on the High Street",
      description: "Honeydukes' windows are stacked with sweets."
    },
    {
      fromType: "LOCATION",
      fromSlug: "shrieking-shack",
      toType: "LOCATION",
      toSlug: "hogsmeade",
      kind: "OTHER",
      label: "House on the hill outside the village",
      description: "The Shack waits at the end of the tunnel from the Whomping Willow."
    },
    {
      fromType: "LOCATION",
      fromSlug: "leaky-cauldron",
      toType: "LOCATION",
      toSlug: "diagon-alley",
      kind: "OTHER",
      label: "Gateway between Muggle London and Diagon Alley",
      description: "The pub's back door opens onto the alley through a brick wall."
    },
    {
      fromType: "LOCATION",
      fromSlug: "knockturn-alley",
      toType: "LOCATION",
      toSlug: "diagon-alley",
      kind: "OTHER",
      label: "Dark side street off Diagon Alley",
      description: "The black-market street branches off the main alley."
    },
    {
      fromType: "LOCATION",
      fromSlug: "platform-nine-and-three-quarters",
      toType: "LOCATION",
      toSlug: "kings-cross",
      kind: "OTHER",
      label: "Hidden platform at the station",
      description: "The Hogwarts Express leaves from behind the barrier between nine and ten."
    },
    {
      fromType: "LOCATION",
      fromSlug: "grimmauld-place",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "OTHER",
      label: "Order headquarters",
      description: "Dumbledore makes the Black house the Order's secret headquarters."
    },
    {
      fromType: "LOCATION",
      fromSlug: "the-burrow",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "OTHER",
      label: "Order meeting place",
      description: "The Weasley house serves the Order as a refuge and meeting place."
    },
    {
      fromType: "LOCATION",
      fromSlug: "hogs-head",
      toType: "CHARACTER",
      toSlug: "aberforth-dumbledore",
      kind: "RESIDENCE",
      label: "Keeps the pub and lives above it",
      description: "Aberforth runs the Hog's Head and watches over Hogsmeade."
    },
    {
      fromType: "SPECIES",
      fromSlug: "hippogriffs",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "RESIDENCE",
      label: "Buckbeak lives by the school grounds",
      description: "Hagrid's hippogriff is kept near his hut at the forest's edge."
    },
    {
      fromType: "STORY",
      fromSlug: "fantastic-beasts",
      toType: "CHARACTER",
      toSlug: "rubeus-hagrid",
      kind: "OTHER",
      label: "Set text for Care of Magical Creatures",
      description: "Hagrid teaches from the book in his Care of Magical Creatures classes."
    },
    {
      fromType: "STORY",
      fromSlug: "quidditch-through-the-ages",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Borrowed from the school library",
      description: "Harry reads the history of Quidditch in his first year."
    },
    {
      fromType: "STORY",
      fromSlug: "tales-of-beedle-the-bard",
      toType: "ARTIFACT",
      toSlug: "resurrection-stone",
      kind: "OTHER",
      label: "The Tale of the Three Brothers recounts the Hallows",
      description: "The story explains the origin of the three Deathly Hallows."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "winky",
      toType: "CHARACTER",
      toSlug: "barty-crouch-sr",
      kind: "ALLEGIANCE",
      label: "Served the Crouch family",
      description: "Winky is the house-elf of Barty Crouch Sr and keeps the family's secrets."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "rita-skeeter",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "CONFLICT",
      label: "Blackmailed into silence",
      description: "Hermione catches the unregistered Animagus and keeps her in a jar."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "hermione-granger",
      kind: "ALLIANCE",
      label: "Best friend",
      description: "They meet on the Hogwarts Express in 1991 and stand together through every later crisis."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "ron-weasley",
      kind: "ALLIANCE",
      label: "Best friend",
      description: "Ron shares Harry's dormitory and becomes the first friend he makes in the wizarding world."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Headmaster and mentor",
      description: "Dumbledore guides Harry from his first year, withholding the reasons until the last."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "severus-snape",
      kind: "CONFLICT",
      label: "Bitter professor-student conflict",
      description: "Snape protects Harry in secret while treating him with open contempt in class."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "CONFLICT",
      label: "Prophesied nemesis",
      description: "A prophecy binds them together; their wands share a phoenix feather and their final duel ends the war."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "KINSHIP",
      label: "Godfather",
      description: "Sirius becomes Harry's guardian in all but law and names him heir to Grimmauld Place."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "minerva-mcgonagall",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "GUIDANCE",
      label: "Head of house and professor",
      description: "McGonagall is Harry's Transfiguration teacher and the head of Gryffindor who watches over him."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "luna-lovegood",
      kind: "ALLIANCE",
      label: "Friend and Dumbledore's Army ally",
      description: "Luna joins Harry's Defence group, flies to the Ministry with him and fights beside him at Hogwarts."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "CHARACTER",
      toSlug: "draco-malfoy",
      kind: "CONFLICT",
      label: "School rival",
      description: "Their rivalry begins with a refused handshake on the Hogwarts Express and lasts six years."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "hermione-granger",
      toType: "CHARACTER",
      toSlug: "ron-weasley",
      kind: "ROMANCE",
      label: "Married in the epilogue",
      description: "Their school friendship grows into a marriage and children, shown nineteen years after the war."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Sorted into the house of Godric Gryffindor in his first year."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "hermione-granger",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "Sorted into Gryffindor and placed in Gryffindor Tower."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "FACTION",
      toSlug: "gryffindor",
      kind: "ALLEGIANCE",
      label: "Gryffindor student",
      description: "The Weasley family has sent its children to Gryffindor for generations."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "luna-lovegood",
      toType: "FACTION",
      toSlug: "ravenclaw",
      kind: "ALLEGIANCE",
      label: "Ravenclaw student",
      description: "Sorted into Ravenclaw, whose tower common room she shares with Cho Chang and others."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "draco-malfoy",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ALLEGIANCE",
      label: "Slytherin seeker and prefect",
      description: "Plays Seeker for Slytherin and is made a prefect in his fifth year."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "voldemort",
      toType: "FACTION",
      toSlug: "slytherin",
      kind: "ORIGIN",
      label: "Heir of Slytherin",
      description: "Tom Riddle is descended from Salazar Slytherin and opens his Chamber in 1943."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Founder and leader",
      description: "Dumbledore founds the Order in the first war and rebuilds it after 1995."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Original member",
      description: "Sirius joins the first Order and gives the rebuilt Order its headquarters at Grimmauld Place."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLEGIANCE",
      label: "Member of the Order",
      description: "Harry is named to the reborn Order in 1995 and fights in its war."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "draco-malfoy",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Reluctant Death Eater",
      description: "Marked in his sixth year under threat to his family, he cannot bring himself to kill Dumbledore."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "voldemort",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "ALLEGIANCE",
      label: "Founder and leader",
      description: "Voldemort commands the Death Eaters through both wars and rules them from Malfoy Manor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "CONFLICT",
      label: "Chief opponent",
      description: "Dumbledore is the wizard Voldemort avoids confronting, and the architect of his final defeat."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "CONFLICT",
      label: "Sworn enemy",
      description: "Sirius hunts Peter Pettigrew, is framed by him and later fights Death Eaters in both wars."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "severus-snape",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "ALLEGIANCE",
      label: "Death Eater and double agent",
      description: "Snape joins the Death Eaters, defects after Lily's death and reports to Dumbledore inside Voldemort's camp."
    },
    {
      fromType: "FACTION",
      fromSlug: "order-of-the-phoenix",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "CONFLICT",
      label: "Opposed him in both wars",
      description: "The Order's purpose is resistance to Voldemort, from the 1970s to the Battle of Hogwarts."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "luna-lovegood",
      toType: "FACTION",
      toSlug: "death-eaters",
      kind: "CONFLICT",
      label: "Captive at Malfoy Manor",
      description: "Death Eaters seize her from the Hogwarts Express in 1996 and hold her until Dobby frees her."
    },
    {
      fromType: "SPECIES",
      fromSlug: "centaurs",
      toType: "FACTION",
      toSlug: "order-of-the-phoenix",
      kind: "ALLIANCE",
      label: "Joined the Battle of Hogwarts",
      description: "The centaur herd charges into the fight on the side of the castle's defenders in 1998."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "OTHER",
      label: "Headmaster",
      description: "Dumbledore leads Hogwarts for decades until his death in 1997."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "minerva-mcgonagall",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "OTHER",
      label: "Transfiguration professor and deputy headmistress",
      description: "McGonagall teaches at Hogwarts, heads Gryffindor and serves as Dumbledore's deputy."
    },
    {
      fromType: "LOCATION",
      fromSlug: "privet-drive",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "RESIDENCE",
      label: "Boyhood home",
      description: "Harry lives with the Dursleys at Number Four from 1981 until he comes of age."
    },
    {
      fromType: "LOCATION",
      fromSlug: "godrics-hollow",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "ORIGIN",
      label: "Birthplace",
      description: "Harry is born in the village and survives Voldemort's attack there in 1981."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "LOCATION",
      toSlug: "azkaban",
      kind: "OTHER",
      label: "Falsely imprisoned escapee",
      description: "Sirius spends twelve years in Azkaban for crimes he did not commit and escapes in 1993."
    },
    {
      fromType: "LOCATION",
      fromSlug: "forbidden-forest",
      toType: "SPECIES",
      toSlug: "centaurs",
      kind: "RESIDENCE",
      label: "Home of the centaur herds",
      description: "The forest holds the centaur herd, its leaders and its outcast Firenze."
    },
    {
      fromType: "LOCATION",
      fromSlug: "hogwarts",
      toType: "SPECIES",
      toSlug: "house-elves",
      kind: "OTHER",
      label: "House-elf employer",
      description: "The Hogwarts kitchens and corridors are run by a large staff of house-elves."
    },
    {
      fromType: "LOCATION",
      fromSlug: "room-of-requirement",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "OTHER",
      label: "Hidden room within the castle",
      description: "The room lies on the seventh floor and opens only for someone who has need of it."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "ARTIFACT",
      toSlug: "invisibility-cloak",
      kind: "SUCCESSION",
      label: "Inherited as a Hallow",
      description: "The Cloak comes to Harry from his father and makes him the holder of one Deathly Hallow."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "voldemort",
      toType: "ARTIFACT",
      toSlug: "elder-wand",
      kind: "OTHER",
      label: "Sought and briefly held the Elder Wand",
      description: "He steals the wand from Dumbledore's tomb but never gains its true allegiance."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "elder-wand",
      toType: "CHARACTER",
      toSlug: "albus-dumbledore",
      kind: "OTHER",
      label: "Wielded after 1945",
      description: "Dumbledore takes the wand from Grindelwald and uses it for the rest of his life."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "philosophers-stone",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Guarded by a first-year",
      description: "Harry keeps the Stone from Quirrell and Voldemort in his first year."
    },
    {
      fromType: "STORY",
      fromSlug: "philosophers-stone",
      toType: "ARTIFACT",
      toSlug: "philosophers-stone",
      kind: "OTHER",
      label: "Title artifact and central plot object",
      description: "The Stone is the object Harry and Quirrell's master contest in the first book."
    },
    {
      fromType: "STORY",
      fromSlug: "deathly-hallows",
      toType: "EVENT",
      toSlug: "battle-of-hogwarts",
      kind: "OTHER",
      label: "Climax of the book",
      description: "The final confrontation takes place at Hogwarts on 2 May 1998."
    },
    {
      fromType: "EVENT",
      fromSlug: "attack-at-godrics-hollow",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "EVENT_PARTICIPATION",
      label: "Voldemort's failed attack",
      description: "His Killing Curse rebounded on the night of 31 October 1981 and destroyed his body."
    },
    {
      fromType: "EVENT",
      fromSlug: "attack-at-godrics-hollow",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Infant survivor",
      description: "The attack left Harry with a scar and the protection of his mother's sacrifice."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "EVENT_PARTICIPATION",
      label: "Voldemort's final defeat",
      description: "He is killed by his own rebounding curse in the Great Hall on 2 May 1998."
    },
    {
      fromType: "EVENT",
      fromSlug: "battle-of-hogwarts",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "EVENT_PARTICIPATION",
      label: "Harry's final duel",
      description: "Harry returns from the forest and faces Voldemort one last time."
    },
    {
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-opened",
      toType: "CHARACTER",
      toSlug: "voldemort",
      kind: "EVENT_PARTICIPATION",
      label: "Opened by Tom Riddle",
      description: "Riddle, then a Hogwarts pupil, found the Chamber in 1943 and let the basilisk loose."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "LOCATION",
      toSlug: "hogsmeade",
      kind: "RESIDENCE",
      label: "Weekend visits to Hogsmeade",
      description: "From his third year Harry visits the all-wizarding village on set weekends with his friends."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "LOCATION",
      toSlug: "diagon-alley",
      kind: "RESIDENCE",
      label: "Buys his first school supplies",
      description: "Hagrid takes Harry through the Leaky Cauldron into Diagon Alley for his wand, robes and books."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "LOCATION",
      toSlug: "the-burrow",
      kind: "RESIDENCE",
      label: "Grows up at the Burrow",
      description: "The crooked house in the countryside is the Weasley family home and a refuge for Harry."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "fall-of-the-ministry",
      toType: "LOCATION",
      toSlug: "ministry-of-magic",
      kind: "EVENT_PARTICIPATION",
      label: "Death Eaters seize the Ministry",
      description: "The underground government building falls to the Death Eaters and Pius Thicknesse's puppet administration."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "FACTION",
      fromSlug: "hufflepuff",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "ORIGIN",
      label: "One of the founding houses",
      description: "Helga Hufflepuff's house is one of the four founded at Hogwarts."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "founding-of-hogwarts",
      toType: "LOCATION",
      toSlug: "hogwarts",
      kind: "EVENT_PARTICIPATION",
      label: "Four founders establish the school",
      description: "Gryffindor, Slytherin, Ravenclaw and Hufflepuff found Hogwarts together."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "statute-of-secrecy",
      toType: "LOCATION",
      toSlug: "diagon-alley",
      kind: "EVENT_PARTICIPATION",
      label: "Wizarding Britain withdraws behind enchantments",
      description: "The International Statute of Wizarding Secrecy formalises the hidden enclaves of wizarding Britain."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "FACTION",
      fromSlug: "death-eaters",
      toType: "EVENT",
      toSlug: "return-of-voldemort",
      kind: "ALLEGIANCE",
      label: "Answer the call of their master",
      description: "Voldemort's return at the end of the Triwizard Tournament brings the old Death Eaters back into his service."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "founding-of-hogwarts",
      toType: "ERA",
      toSlug: "founders-era",
      kind: "OTHER",
      label: "Founds the school",
      description: "The founding of Hogwarts names the era."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "statute-of-secrecy",
      toType: "ERA",
      toSlug: "statute-of-secrecy-era",
      kind: "OTHER",
      label: "Closes the age of secrecy",
      description: "The statute gives its name to the era of concealment."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "chamber-of-secrets-opened",
      toType: "ERA",
      toSlug: "the-riddle-years",
      kind: "OTHER",
      label: "Belongs to the Riddle years",
      description: "Tom Riddle opens the Chamber in 1943, at the centre of this era."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "attack-at-godrics-hollow",
      toType: "ERA",
      toSlug: "first-wizarding-war",
      kind: "OTHER",
      label: "Ends the first war",
      description: "Voldemort's attack on the Potters ends the first wizarding war."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "philosophers-stone-defended",
      toType: "ERA",
      toSlug: "interwar-years",
      kind: "OTHER",
      label: "An interwar crisis",
      description: "Quirrell's attempt on the Stone belongs to the uneasy years between the wars."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "return-of-voldemort",
      toType: "ERA",
      toSlug: "second-wizarding-war",
      kind: "OTHER",
      label: "Begins the second war",
      description: "Voldemort's restored body opens the second wizarding war."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "philosophers-stone-defended",
      toType: "ARTIFACT",
      toSlug: "philosophers-stone",
      kind: "EVENT_PARTICIPATION",
      label: "The Stone is defended at Hogwarts",
      description: "Quirrell tries to take the Stone from the Mirror of Erised and fails."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "sirius-black",
      toType: "EVENT",
      toSlug: "sirius-black-escapes",
      kind: "EVENT_PARTICIPATION",
      label: "Escapes Azkaban",
      description: "Sirius slips out of the prison in his Animagus form and swims to the mainland."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "ARTIFACT",
      toSlug: "marauders-map",
      kind: "OTHER",
      label: "Uses the Marauder's Map",
      description: "Fred and George give Harry the map; he uses it to track Peter Pettigrew and to learn the castle's hidden ways."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "ARTIFACT",
      toSlug: "resurrection-stone",
      kind: "OTHER",
      label: "Finds the Resurrection Stone",
      description: "Dumbledore discovers the Stone in the Gaunt ring and later leaves it to Harry in the Snitch."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "ron-weasley",
      toType: "ARTIFACT",
      toSlug: "deluminator",
      kind: "OTHER",
      label: "Inherits the Deluminator",
      description: "Dumbledore's will leaves the device to Ron, and it leads him back to Harry and Hermione."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "harry-potter",
      toType: "ARTIFACT",
      toSlug: "sword-of-gryffindor",
      kind: "OTHER",
      label: "Kills the basilisk with the sword",
      description: "Fawkes brings Gryffindor's sword into the Chamber and Harry uses it against the basilisk."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "ARTIFACT",
      fromSlug: "sword-of-gryffindor",
      toType: "SPECIES",
      toSlug: "goblins",
      kind: "ORIGIN",
      label: "Goblin-made sword",
      description: "The sword was forged by goblins, and Griphook later claims it as goblin property."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "albus-dumbledore",
      toType: "SPECIES",
      toSlug: "werewolves",
      kind: "ALLEGIANCE",
      label: "Hires Remus Lupin",
      description: "Dumbledore brings Lupin to teach at Hogwarts and makes his condition easier to manage."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "LOCATION",
      fromSlug: "hogwarts",
      toType: "SPECIES",
      toSlug: "merpeople",
      kind: "RESIDENCE",
      label: "Keep a village in the Black Lake",
      description: "A community of merpeople lives in the lake beneath the castle cliffs."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "chamber-of-secrets",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Harry's second year at Hogwarts",
      description: "The second novel follows the reopening of the Chamber and the diary of Tom Riddle."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "prisoner-of-azkaban",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Harry's third year at Hogwarts",
      description: "The third novel follows Sirius Black's escape and the truth about Peter Pettigrew."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "goblet-of-fire",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Harry's fourth year at Hogwarts",
      description: "The fourth novel follows the Triwizard Tournament and Voldemort's return."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "order-of-the-phoenix",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Harry's fifth year at Hogwarts",
      description: "The fifth novel follows Umbridge's rule and the battle in the Department of Mysteries."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "half-blood-prince",
      toType: "CHARACTER",
      toSlug: "harry-potter",
      kind: "OTHER",
      label: "Harry's sixth year at Hogwarts",
      description: "The sixth novel follows Dumbledore's lessons on Voldemort's past and the fall of Dumbledore."
    }
  ]
};
