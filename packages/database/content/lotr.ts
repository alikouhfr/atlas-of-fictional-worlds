import type { SeedUniverse } from "./types";

export const lotr: SeedUniverse = {
  slug: "lotr",
  title: "The Lord of the Rings",
  author: "J. R. R. Tolkien",
  tagline: "Middle-earth in maps and annals: the quiet lanes of the Shire, the long memory of its wars, and the road that runs east to Barad-dûr.",
  editionLabel: "VOL. I",
  ordinal: 1,
  themeKey: "lotr",
  overviewTitle: "The Long Afternoon of the Third Age",
  overview: "The Third Age is old by the time Bilbo Baggins leaves the Shire. Gondor still holds the mouths of the Anduin, though its watch is thin and its Stewards rule in place of kings. Arnor, the northern realm of the Dúnedain, has been broken into successor kingdoms and then into memory. Rivendell and Lothlórien keep learning that the rest of Middle-earth has forgotten how to read, and the Elves who remain are already preparing to leave. Tolkien sets his story at the end of a long decline rather than at the founding of a power.\n\nThe map runs from the western sea to the ash plain of Mordor. The Shire lies in Eriador, west of the Misty Mountains; beyond them are Rhovanion and Mirkwood, and the Great River Anduin flows south past Lothlórien to the fields of Rohan and Gondor. The White Mountains divide the horse-lords from the cities of the south, and beyond the Ephel Dúath lies Sauron's land. Tolkien makes distance matter. A journey is measured in weeks and rations, in the pony left at the gate of Moria and the bread eaten on the road; geography is the engine of the plot as much as any character.\n\nBehind the story lies a deeper history, supplied by The Silmarillion and the chronologies in the Appendices. The First Age ended with the overthrow of Morgoth and the drowning of Beleriand. The Second produced Númenor, the Rings of Power and the Last Alliance that cast Sauron down. In the Third Age his shadow returns slowly: a fortress reoccupied in Mordor, a ring found in a river-bed, an old wizard's suspicion confirmed at Dol Guldur. Tolkien's ruins are never empty scenery. Weathertop, Moria and Osgiliath are places where earlier ages are still visible, and Elrond, Galadriel and Gandalf carry the memory of them in person.\n\nThe Ring is the story's moral instrument. It offers its bearer power and then turns that desire into a claim on him. Boromir, who wants only to defend his city, fails first; Frodo succeeds by restraint, and even he gives way at the last. Gollum, who killed for the Ring before any of them were born, remains necessary to its destruction. The pity that runs through the book is a judgement about persons, not a softening of danger. Tolkien asks his readers to take mercy seriously as a way of seeing the world, and then to watch what it costs.\n\nThe work itself began as a sequel to a children's book. The Hobbit (1937) is a single journey, lighter in voice, with a dragon and a burglar; The Lord of the Rings (1954–1955) took more than a decade to finish and grew larger as it went. The Silmarillion, assembled by Christopher Tolkien from his father's drafts, appeared in 1977 and supplies the mythological ground beneath both. Read together, they give the Atlas its three registers: the long history, the mapped world, and the small story of a hobbit walking east with a burden he cannot put down.",
  timelineNote: "Years follow the reckoning used in the books: FA (First Age), SA (Second Age), TA (Third Age), with the Fourth Age counted from TA 3021. The five annals are numbered 1 to 5 in chronological order, which is the order in which they are shown, not the numerical span of their dates. Dates marked 'c.' are approximate, and each event carries a certainty note. The First and Second Ages rest on The Silmarillion and the Appendices; the Third Age narrative rests on The Hobbit and The Lord of the Rings.",
  primaryWorks: ["The Hobbit (1937)", "The Lord of the Rings (1954–55)", "The Silmarillion (1977)"],
  map: {
    slug: "eriador-to-mordor",
    name: "Middle-earth: Eriador to Mordor",
    caption: "Middle-earth from the western sea to Mordor, drawn for the Atlas. Coastlines, ranges, rivers and roads follow the chronicle's geography; no published or film map is reproduced.",
    summary: "The plate covers the continent from the Great Sea to Rhûn, with the Shire and Rivendell in Eriador, Mirkwood and the Anduin in Rhovanion, Rohan under the White Mountains, Gondor along its southern coast, and Mordor behind the Ephel Dúath. Eleven place markers name the principal realms, cities and strongholds of the Third Age.",
    centerLon: 0,
    centerLat: 0,
    zoom: 2,
    features: [
      {
        name: "Middle-earth",
        kind: "LAND",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -36,
                33
              ],
              [
                -30,
                31
              ],
              [
                -22,
                32
              ],
              [
                -14,
                31
              ],
              [
                -6,
                33
              ],
              [
                4,
                32
              ],
              [
                14,
                33
              ],
              [
                24,
                32
              ],
              [
                32,
                33
              ],
              [
                40,
                31
              ],
              [
                47,
                29
              ],
              [
                52,
                24
              ],
              [
                51,
                16
              ],
              [
                52,
                8
              ],
              [
                50,
                0
              ],
              [
                52,
                -8
              ],
              [
                50,
                -14
              ],
              [
                52,
                -20
              ],
              [
                48,
                -26
              ],
              [
                42,
                -29
              ],
              [
                34,
                -30
              ],
              [
                26,
                -29
              ],
              [
                18,
                -31
              ],
              [
                10,
                -31
              ],
              [
                2,
                -30
              ],
              [
                -6,
                -29
              ],
              [
                -14,
                -28
              ],
              [
                -22,
                -26
              ],
              [
                -29,
                -22
              ],
              [
                -34,
                -17
              ],
              [
                -36,
                -10
              ],
              [
                -38,
                -4
              ],
              [
                -36,
                2
              ],
              [
                -39,
                7
              ],
              [
                -37,
                13
              ],
              [
                -39,
                18
              ],
              [
                -37,
                23
              ],
              [
                -38,
                28
              ],
              [
                -36,
                33
              ]
            ]
          ]
        },
        sortOrder: 0
      },
      {
        name: "Eriador",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -37,
                27
              ],
              [
                -27,
                29
              ],
              [
                -15,
                28
              ],
              [
                -8,
                26
              ],
              [
                -5,
                20
              ],
              [
                -4,
                12
              ],
              [
                -5,
                6
              ],
              [
                -5,
                1
              ],
              [
                -7,
                -4
              ],
              [
                -10,
                -7
              ],
              [
                -20,
                -9
              ],
              [
                -30,
                -8
              ],
              [
                -37,
                -6
              ],
              [
                -38,
                0
              ],
              [
                -37,
                8
              ],
              [
                -39,
                14
              ],
              [
                -37,
                20
              ],
              [
                -37,
                27
              ]
            ]
          ]
        },
        properties: {
          label: "ERIADOR",
          labelLon: -27,
          labelLat: 16
        },
        sortOrder: 1
      },
      {
        name: "Rhovanion",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -4,
                20
              ],
              [
                -4,
                27
              ],
              [
                -2,
                30
              ],
              [
                10,
                31
              ],
              [
                22,
                31
              ],
              [
                32,
                30
              ],
              [
                36,
                27
              ],
              [
                33,
                22
              ],
              [
                30,
                17
              ],
              [
                28,
                11
              ],
              [
                27,
                3
              ],
              [
                24,
                0
              ],
              [
                16,
                -1
              ],
              [
                8,
                1
              ],
              [
                0,
                2
              ],
              [
                -3,
                8
              ],
              [
                -5,
                14
              ],
              [
                -4,
                20
              ]
            ]
          ]
        },
        properties: {
          label: "RHOVANION",
          labelLon: 20,
          labelLat: 26
        },
        sortOrder: 2
      },
      {
        name: "Rohan",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                0,
                -10
              ],
              [
                6,
                -12
              ],
              [
                14,
                -13
              ],
              [
                22,
                -12
              ],
              [
                25,
                -8
              ],
              [
                24,
                -1
              ],
              [
                18,
                2
              ],
              [
                10,
                2
              ],
              [
                3,
                0
              ],
              [
                -1,
                -4
              ],
              [
                -1,
                -8
              ],
              [
                0,
                -10
              ]
            ]
          ]
        },
        sortOrder: 3
      },
      {
        name: "Gondor",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -3,
                -19
              ],
              [
                5,
                -17
              ],
              [
                12,
                -16
              ],
              [
                18,
                -16
              ],
              [
                21,
                -17
              ],
              [
                21,
                -22
              ],
              [
                20,
                -27
              ],
              [
                15,
                -29.5
              ],
              [
                8,
                -29
              ],
              [
                0,
                -28
              ],
              [
                -5,
                -26
              ],
              [
                -5,
                -22
              ],
              [
                -3,
                -19
              ]
            ]
          ]
        },
        sortOrder: 4
      },
      {
        name: "Mordor",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                22,
                -11
              ],
              [
                32,
                -9
              ],
              [
                40,
                -10
              ],
              [
                44,
                -14
              ],
              [
                45,
                -21
              ],
              [
                42,
                -27
              ],
              [
                34,
                -29
              ],
              [
                26,
                -28
              ],
              [
                22,
                -24
              ],
              [
                21.5,
                -19
              ],
              [
                21.5,
                -15
              ],
              [
                22,
                -11
              ]
            ]
          ]
        },
        sortOrder: 5
      },
      {
        name: "Rhûn",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                34,
                26
              ],
              [
                42,
                25
              ],
              [
                48,
                21
              ],
              [
                51,
                14
              ],
              [
                50,
                6
              ],
              [
                47,
                0
              ],
              [
                42,
                -4
              ],
              [
                36,
                -3
              ],
              [
                31,
                2
              ],
              [
                29,
                10
              ],
              [
                31,
                18
              ],
              [
                34,
                26
              ]
            ]
          ]
        },
        properties: {
          label: "RHÛN",
          labelLon: 41,
          labelLat: 8
        },
        sortOrder: 6
      },
      {
        name: "Dunland",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -22,
                -10
              ],
              [
                -12,
                -9
              ],
              [
                -5,
                -9
              ],
              [
                -3,
                -10
              ],
              [
                -3,
                -15
              ],
              [
                -3,
                -19
              ],
              [
                -6,
                -23
              ],
              [
                -15,
                -25
              ],
              [
                -22,
                -20
              ],
              [
                -24,
                -15
              ],
              [
                -22,
                -10
              ]
            ]
          ]
        },
        properties: {
          label: "DUNLAND",
          labelLon: -11,
          labelLat: -14
        },
        sortOrder: 7
      },
      {
        name: "Enedwaith",
        kind: "REGION",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -38,
                -8
              ],
              [
                -30,
                -7
              ],
              [
                -24,
                -7
              ],
              [
                -23,
                -14
              ],
              [
                -23,
                -19
              ],
              [
                -28,
                -22
              ],
              [
                -35,
                -20
              ],
              [
                -38,
                -13
              ],
              [
                -38,
                -8
              ]
            ]
          ]
        },
        properties: {
          label: "ENEDWAITH",
          labelLon: -31,
          labelLat: -14
        },
        sortOrder: 8
      },
      {
        name: "Mirkwood",
        kind: "FOREST",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                11,
                0
              ],
              [
                17,
                -1
              ],
              [
                23,
                1
              ],
              [
                26,
                5
              ],
              [
                27,
                11
              ],
              [
                25,
                16
              ],
              [
                20,
                17
              ],
              [
                15,
                15
              ],
              [
                12,
                10
              ],
              [
                10,
                5
              ],
              [
                11,
                0
              ]
            ]
          ]
        },
        properties: {
          label: "MIRKWOOD",
          labelLon: 19,
          labelLat: 8.5
        },
        sortOrder: 9
      },
      {
        name: "Fangorn",
        kind: "FOREST",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                2,
                -9
              ],
              [
                7,
                -9
              ],
              [
                10,
                -6
              ],
              [
                9,
                -3
              ],
              [
                5,
                -2
              ],
              [
                2,
                -5
              ],
              [
                2,
                -9
              ]
            ]
          ]
        },
        properties: {
          label: "FANGORN",
          labelLon: 6,
          labelLat: -5.5
        },
        sortOrder: 10
      },
      {
        name: "Lothlórien",
        kind: "FOREST",
        geometry: {
          type: "Polygon",
          coordinates: [
            [
              [
                -3.6,
                -3.8
              ],
              [
                -1.6,
                -5
              ],
              [
                0.8,
                -4.4
              ],
              [
                2,
                -2.4
              ],
              [
                1.2,
                -0.2
              ],
              [
                -0.8,
                0.4
              ],
              [
                -2.8,
                -1.2
              ],
              [
                -3.6,
                -3.8
              ]
            ]
          ]
        },
        sortOrder: 11
      },
      {
        name: "Misty Mountains",
        kind: "MOUNTAIN_RANGE",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -7,
              27
            ],
            [
              -6,
              22
            ],
            [
              -5.5,
              16
            ],
            [
              -4,
              10
            ],
            [
              -4.5,
              4
            ],
            [
              -3.5,
              -1
            ],
            [
              -2.5,
              -4
            ],
            [
              -2,
              -8
            ]
          ]
        },
        properties: {
          label: "MISTY MOUNTAINS",
          labelLon: -7.2,
          labelLat: 15
        },
        sortOrder: 12
      },
      {
        name: "Ered Luin",
        kind: "MOUNTAIN_RANGE",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -36,
              25
            ],
            [
              -35.2,
              19
            ],
            [
              -34.4,
              13
            ],
            [
              -35,
              7
            ]
          ]
        },
        properties: {
          label: "ERED LUIN",
          labelLon: -36.8,
          labelLat: 21
        },
        sortOrder: 13
      },
      {
        name: "White Mountains",
        kind: "MOUNTAIN_RANGE",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -4,
              -16.5
            ],
            [
              0,
              -15.8
            ],
            [
              6,
              -15.2
            ],
            [
              12,
              -14.8
            ],
            [
              16,
              -14.4
            ],
            [
              20,
              -15.2
            ],
            [
              23,
              -17
            ]
          ]
        },
        properties: {
          label: "WHITE MOUNTAINS",
          labelLon: 4,
          labelLat: -17.2
        },
        sortOrder: 14
      },
      {
        name: "Ephel Dúath",
        kind: "MOUNTAIN_RANGE",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              21.6,
              -12
            ],
            [
              22.1,
              -16
            ],
            [
              21.9,
              -21
            ],
            [
              23,
              -25
            ],
            [
              26,
              -28
            ]
          ]
        },
        properties: {
          label: "EPHEL DÚATH",
          labelLon: 22.5,
          labelLat: -23.5
        },
        sortOrder: 15
      },
      {
        name: "Ered Lithui",
        kind: "MOUNTAIN_RANGE",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              24,
              -11.2
            ],
            [
              30,
              -10.2
            ],
            [
              36,
              -10.6
            ],
            [
              41,
              -12.2
            ],
            [
              44,
              -14
            ]
          ]
        },
        properties: {
          label: "ERED LITHUI",
          labelLon: 35,
          labelLat: -8.8
        },
        sortOrder: 16
      },
      {
        name: "Anduin",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              22,
              30
            ],
            [
              17,
              25
            ],
            [
              12,
              19
            ],
            [
              8,
              13
            ],
            [
              5,
              7
            ],
            [
              3,
              2
            ],
            [
              3,
              -2
            ],
            [
              6,
              -5
            ],
            [
              12,
              -6
            ],
            [
              18,
              -7
            ],
            [
              22,
              -8
            ],
            [
              23,
              -11
            ],
            [
              21,
              -15
            ],
            [
              20.5,
              -19
            ],
            [
              19.8,
              -22
            ],
            [
              18,
              -25
            ],
            [
              16,
              -28
            ],
            [
              15,
              -31
            ]
          ]
        },
        properties: {
          label: "RIVER ANDUIN",
          labelLon: 14,
          labelLat: 21
        },
        sortOrder: 17
      },
      {
        name: "Baranduin",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -22,
              24
            ],
            [
              -20,
              18
            ],
            [
              -19,
              12
            ],
            [
              -21,
              7
            ],
            [
              -22,
              2
            ],
            [
              -22,
              -2
            ],
            [
              -24,
              -6
            ],
            [
              -28,
              -9
            ],
            [
              -32,
              -11
            ],
            [
              -35,
              -13
            ]
          ]
        },
        properties: {
          label: "RIVER BARANDUIN",
          labelLon: -18,
          labelLat: 14
        },
        sortOrder: 18
      },
      {
        name: "Bruinen",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -3,
              9
            ],
            [
              -7,
              7
            ],
            [
              -11,
              4.5
            ],
            [
              -15,
              2
            ],
            [
              -19,
              -1
            ],
            [
              -22,
              -3
            ]
          ]
        },
        properties: {
          label: "BRUINEN",
          labelLon: -15.5,
          labelLat: 5.8
        },
        sortOrder: 19
      },
      {
        name: "Isen",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -2,
              -8
            ],
            [
              -5,
              -10
            ],
            [
              -9,
              -13
            ],
            [
              -14,
              -16
            ],
            [
              -20,
              -19
            ],
            [
              -26,
              -21
            ],
            [
              -31,
              -23
            ]
          ]
        },
        properties: {
          label: "RIVER ISEN",
          labelLon: -14,
          labelLat: -17.5
        },
        sortOrder: 20
      },
      {
        name: "Entwash",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              4,
              -5
            ],
            [
              8,
              -7
            ],
            [
              13,
              -8.5
            ],
            [
              18,
              -9
            ],
            [
              22.5,
              -9.7
            ]
          ]
        },
        properties: {
          label: "ENTWASH",
          labelLon: 12.5,
          labelLat: -6.4
        },
        sortOrder: 21
      },
      {
        name: "Silverlode",
        kind: "RIVER",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -4,
              -5.4
            ],
            [
              -1.5,
              -5.2
            ],
            [
              2,
              -5
            ],
            [
              5.5,
              -4.8
            ]
          ]
        },
        properties: {
          label: "SILVERLODE",
          labelLon: -2,
          labelLat: -6.4
        },
        sortOrder: 22
      },
      {
        name: "The Great East Road",
        kind: "ROAD",
        geometry: {
          type: "LineString",
          coordinates: [
            [
              -35,
              8
            ],
            [
              -31,
              5
            ],
            [
              -28,
              1
            ],
            [
              -26,
              -2
            ],
            [
              -24,
              -4
            ],
            [
              -21,
              -4
            ],
            [
              -18,
              -2
            ],
            [
              -15,
              1
            ],
            [
              -12,
              4
            ]
          ]
        },
        properties: {
          label: "THE GREAT EAST ROAD",
          labelLon: -20,
          labelLat: -5.5
        },
        sortOrder: 23
      },
      {
        name: "The Shire",
        kind: "REGION",
        locationSlug: "the-shire",
        geometry: {
          type: "Point",
          coordinates: [
            -26,
            -2
          ]
        },
        properties: {
          label: "THE SHIRE",
          labelLon: -27.5,
          labelLat: -1.2
        },
        sortOrder: 24
      },
      {
        name: "Hobbiton",
        kind: "SPECIAL",
        locationSlug: "hobbiton",
        geometry: {
          type: "Point",
          coordinates: [
            -26,
            -3
          ]
        },
        properties: {
          label: "HOBBITON",
          labelLon: -24.8,
          labelLat: -3.8
        },
        sortOrder: 25
      },
      {
        name: "Rivendell",
        kind: "SPECIAL",
        locationSlug: "rivendell",
        geometry: {
          type: "Point",
          coordinates: [
            -12,
            4
          ]
        },
        properties: {
          label: "RIVENDELL",
          labelLon: -11,
          labelLat: 4.6
        },
        sortOrder: 26
      },
      {
        name: "Lothlórien",
        kind: "REGION",
        locationSlug: "lothlorien",
        geometry: {
          type: "Point",
          coordinates: [
            -1,
            -2
          ]
        },
        properties: {
          label: "LOTHLÓRIEN",
          labelLon: -1.5,
          labelLat: -2.4
        },
        sortOrder: 27
      },
      {
        name: "Isengard",
        kind: "SPECIAL",
        locationSlug: "isengard",
        geometry: {
          type: "Point",
          coordinates: [
            -2,
            -8
          ]
        },
        properties: {
          label: "ISENGARD",
          labelLon: -4.3,
          labelLat: -8.6
        },
        sortOrder: 28
      },
      {
        name: "Rohan",
        kind: "REGION",
        locationSlug: "rohan",
        geometry: {
          type: "Point",
          coordinates: [
            16,
            -8
          ]
        },
        properties: {
          label: "ROHAN",
          labelLon: 15,
          labelLat: -8.2
        },
        sortOrder: 29
      },
      {
        name: "Edoras",
        kind: "SPECIAL",
        locationSlug: "edoras",
        geometry: {
          type: "Point",
          coordinates: [
            18,
            -8
          ]
        },
        properties: {
          label: "EDORAS",
          labelLon: 18.8,
          labelLat: -8.7
        },
        sortOrder: 30
      },
      {
        name: "Gondor",
        kind: "REGION",
        locationSlug: "gondor",
        geometry: {
          type: "Point",
          coordinates: [
            14,
            -22
          ]
        },
        properties: {
          label: "GONDOR",
          labelLon: 12.6,
          labelLat: -22.5
        },
        sortOrder: 31
      },
      {
        name: "Minas Tirith",
        kind: "SPECIAL",
        locationSlug: "minas-tirith",
        geometry: {
          type: "Point",
          coordinates: [
            14,
            -21
          ]
        },
        properties: {
          label: "MINAS TIRITH",
          labelLon: 14.8,
          labelLat: -20.2
        },
        sortOrder: 32
      },
      {
        name: "Mordor",
        kind: "REGION",
        locationSlug: "mordor",
        geometry: {
          type: "Point",
          coordinates: [
            30,
            -18
          ]
        },
        properties: {
          label: "MORDOR",
          labelLon: 30,
          labelLat: -18.5
        },
        sortOrder: 33
      },
      {
        name: "Barad-dûr",
        kind: "SPECIAL",
        locationSlug: "barad-dur",
        geometry: {
          type: "Point",
          coordinates: [
            32,
            -16
          ]
        },
        properties: {
          label: "BARAD-DÛR",
          labelLon: 33,
          labelLat: -15.4
        },
        sortOrder: 34
      }
    ]
  },
  eras: [
    {
      slug: "first-age",
      name: "First Age",
      order: 1,
      startLabel: "FA 1",
      endLabel: "c. FA 587",
      summary: "The long beginning, from the awakening of the Elves and the wars of Beleriand to the overthrow of Morgoth and the ruin of that western land.",
      body: "The First Age is the setting of The Silmarillion: a world newly made, the Elves waking at Cuiviénen and the Powers at war with Morgoth, the first Dark Lord. Its great events are the making of the Silmarils, the rebellion of the Noldor and their exile from Valinor, and the long wars in Beleriand in which Elves, Men and Dwarves stood together against Morgoth and his servants.\n\nThe age ends with the War of Wrath, the host of Valinor's descent upon the north, and the drowning of Beleriand. Dates in this age are counted in older reckonings, and even major events are given as approximate. The Silmarillion is a posthumous compilation: Tolkien never published it as one work, and Christopher Tolkien assembled its chapters from drafts of several decades. For the Atlas the First Age supplies the deep background: Sauron's origin and the wars whose memory later ages carried.",
      sources: [
        {
          slug: "the-silmarillion",
          note: "The First Age legends and the War of Wrath."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of the ages of Middle-earth."
        }
      ]
    },
    {
      slug: "second-age",
      name: "Second Age",
      order: 2,
      startLabel: "SA 1",
      endLabel: "SA 3441",
      summary: "From the founding of Númenor to the overthrow of Sauron by the Last Alliance, an age of ring-making, empire and the first great catastrophe.",
      body: "The Second Age opens after Morgoth's fall, with the island kingdom of Númenor planted in the western sea and the Númenóreans growing proud. In Middle-earth, the smiths of Eregion, guided by Sauron in the guise of Annatar, forged the Rings of Power. Sauron kept the One Ring, made in Orodruin about SA 1600, and gave the Nine to Men; the Three, made by Celebrimbor alone, remained hidden from him.\n\nNúmenor's power reached East and South, and its last king brought Sauron home as a prisoner; Sauron corrupted him, and the island was drowned in SA 3319. Its survivors, led by Elendil and his sons, founded Gondor and Arnor. With Gil-galad and the Elves they formed the Last Alliance, which besieged Barad-dûr for seven years and overthrew Sauron in SA 3441. The age closes with Isildur keeping the Ring and the Dúnedain newly planted in two realms.",
      sources: [
        {
          slug: "the-silmarillion",
          note: "The Rings of Power, Númenor and the Last Alliance."
        },
        {
          slug: "the-lord-of-the-rings",
          note: "Appendix B gives the chronology of the Second Age."
        }
      ]
    },
    {
      slug: "third-age",
      name: "Third Age",
      order: 3,
      startLabel: "TA 1",
      endLabel: "TA 3021",
      summary: "The long Third Age: northern kingdoms fall, Rohan and Gondor hold the south, and Sauron returns to Mordor for a final war that ends at Orodruin.",
      body: "The Third Age opens after the Last Alliance and ends with the departure of the Three Rings' keepers in TA 3021. Its early centuries belong to Arnor and Gondor. Arnor is broken by civil war and the Witch-king of Angmar; Gondor's line of kings fails and the Stewards take the rule. The Shire is granted to the hobbits in TA 1601, and in TA 2510 Cirion gives Calenardhon to the Éothéod, founding Rohan.\n\nSauron returns gradually. He takes shape at Dol Guldur, is driven out in TA 2941, and goes back to Mordor in TA 2942. In TA 2941 Bilbo Baggins finds the Ring under the Misty Mountains; in TA 3018 the Council of Elrond meets and the Fellowship leaves; in TA 3019 the Ring is destroyed. The age does not end there: the Elves depart, the Ring-bearers sail west, and the Fourth Age begins in TA 3021.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The narrative and the Tale of Years in Appendix B."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the three volumes and their chronology."
        }
      ]
    },
    {
      slug: "fourth-age",
      name: "Fourth Age",
      order: 4,
      startLabel: "TA 3021",
      endLabel: "Fo.A. 120 and after",
      summary: "The age after the Ring, when Aragorn rules the Reunited Kingdom, the Elves fade, and the chronicle closes at the Grey Havens.",
      body: "The Fourth Age begins in TA 3021, when Elrond, Galadriel and Gandalf sail from the Grey Havens and the Three Rings pass out of Middle-earth. Aragorn rules Gondor and Arnor as King Elessar, Minas Tirith is repaired, and the Shire recovers under its own officers. Sam Gamgee becomes Mayor and plants a mallorn in the Party Field at Hobbiton. The Elves who remain withdraw from the world, and the age belongs increasingly to Men.\n\nTolkien wrote little narrative set here. The Appendices record Sam's seven mayoral terms and his voyage west after Rosie's death, and the death of Aragorn in Fo.A. 120. The Fourth Age serves the Atlas as a horizon rather than a story: the map stays, the wars are over, and the age is remembered mainly through the chronicles of those who remained.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Appendices record the later lives of the Fellowship."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of the Fourth Age and its dating."
        }
      ]
    }
  ],
  characters: [
    {
      slug: "frodo-baggins",
      name: "Frodo Baggins",
      epithet: "Ring-bearer",
      born: "TA 2968",
      died: "Sailed West, TA 3021",
      people: "Hobbits",
      role: "Ring-bearer",
      summary: "Hobbit of Bag End who carried the One Ring from the Shire to Orodruin, failed at the last, and sailed West in TA 3021.",
      body: "Frodo was born in TA 2968, the son of Drogo Baggins and Primula Brandybuck. After his parents drowned he was raised at Bag End by his kinsman Bilbo, and in TA 3001 he inherited the hole, the garden and the Ring Bilbo had found under the Misty Mountains. He left the Shire at fifty, in TA 3018.\n\nHe carried the Ring east with eight companions and kept to the quest after the Fellowship broke at Rauros. He went through Moria and Lothlórien, across the marshes below the Emyn Muil, into Mordor, and up Orodruin with the Ring on a chain about his neck. At the Cracks of Doom he claimed it; Gollum bit it from his hand and fell into the fire. Frodo sailed west from the Grey Havens in TA 3021, still troubled by his wound and unable to settle in the Shire he had saved.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Books I to VI, and the Appendices for his later life."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the character and his place in the narrative."
        }
      ]
    },
    {
      slug: "samwise-gamgee",
      name: "Samwise Gamgee",
      epithet: "Gardener of Bag End",
      born: "TA 2980",
      died: "Sailed West after Rosie's death",
      people: "Hobbits",
      role: "Gardener; Mayor of the Shire",
      summary: "Frodo's gardener, who followed him to Orodruin, carried the Ring into Cirith Ungol, and later served seven terms as Mayor of the Shire.",
      body: "Sam was born in TA 2980 in Hobbiton, the son of Hamfast Gamgee, the Gaffer, who kept the garden at Bag End. He worked the same garden as a young hobbit and was devoted to Frodo. In TA 3018 Gandalf caught him listening under Bag End's window while Frodo's departure was being planned, and Sam left with Frodo as his companion on the road east.\n\nSam walked with Frodo from Rivendell to Mordor, took the Ring after Shelob's attack and carried it into the Tower of Cirith Ungol, and helped bear Frodo up the last slopes of Orodruin. After the war he married Rosie Cotton and returned to Bag End, where he planted a mallorn in the Party Field and served seven terms as Mayor. He followed Frodo into the West after Rosie's death.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Books I to VI; Appendix B for his mayoralty and departure."
        },
        {
          slug: "the-hobbit",
          note: "The Shire and the Gamgee household first appear here."
        }
      ]
    },
    {
      slug: "gandalf",
      name: "Gandalf",
      epithet: "Gandalf the Grey",
      born: "Before the First Age, a Maia",
      died: "Fell in TA 3019; sent back; sailed West TA 3021",
      people: "Maiar (Istari)",
      role: "Wizard of the Istari; leader of the Fellowship",
      summary: "Maia of the Istari, sent east in the shape of an old man; guide to Frodo, leader of the Fellowship, and the White Wizard who broke Saruman's staff.",
      body: "Gandalf is one of the Istari, Maiar sent by the Valar to Middle-earth about TA 1000 in the shape of old men. The ring Narya, one of the Three, was secretly in his keeping. He spent centuries on the road, and in TA 2850 he entered Dol Guldur and found that its master was Sauron. He served on the White Council, though its head was Saruman, and his suspicion of his fellow wizard never left him.\n\nIn TA 3018 he set Frodo on the road from the Shire; later in that year Saruman imprisoned him atop Orthanc, and he escaped by way of Gwaihir. He led the Fellowship to Moria and fell with the Balrog on Zirakzigil, then was sent back as Gandalf the White. He broke Saruman's staff at Isengard, stood with Rohan and at the Black Gate, and sailed west with Elrond and Galadriel in TA 3021.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The wizard's part in the War of the Ring."
        },
        {
          slug: "the-silmarillion",
          note: "The Maiar and the making of the Rings of Power."
        }
      ]
    },
    {
      slug: "aragorn",
      name: "Aragorn",
      epithet: "Strider",
      born: "TA 2931",
      died: "Fo.A. 120",
      people: "Men (Dúnedain)",
      role: "Chieftain of the Dúnedain; King Elessar",
      summary: "Chieftain of the Dúnedain and heir of Isildur, who walked the wilds as Strider, guided the Fellowship, and was crowned King Elessar in Gondor.",
      body: "Aragorn was born in TA 2931, the heir of Isildur through the Chieftains of the Dúnedain. After his father Arathorn II was killed he was brought up in Rivendell by Elrond under the name Estel, and in manhood he rode out into the wild to serve Gondor and Rohan under an assumed name. He kept the remnant of the Dúnedain and guarded the Shire and the north road without the Shire's knowledge.\n\nHe met Frodo at Bree in TA 3018 as Strider and brought him to Rivendell. In the Fellowship he took command after Gandalf's fall, fought with Rohan at Helm's Deep, took the Paths of the Dead with the Grey Company, and was crowned King Elessar in Minas Tirith in TA 3019. He restored the united kingdom of Gondor and Arnor, married Arwen, and died in Fo.A. 120 after a reign of 122 years.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The narrative, with the royal line in Appendix A."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the character and his reign."
        }
      ]
    },
    {
      slug: "galadriel",
      name: "Galadriel",
      epithet: "Lady of Lothlórien",
      born: "Valinor, Years of the Trees",
      died: "Sailed West, TA 3021",
      people: "Elves (Noldor)",
      role: "Lady of Lothlórien; bearer of Nenya",
      summary: "Noldorin Elf and bearer of Nenya, who ruled Lothlórien with Celeborn, refused the One Ring when Frodo offered it, and sailed west in TA 3021.",
      body: "Galadriel was a Noldorin princess, born in Valinor during the Years of the Trees and one of the oldest Elves still in Middle-earth by the Third Age. She crossed to Middle-earth with the Noldor in the First Age, and in the Second Age she and Celeborn came east and made their home among the trees of Lothlórien.\n\nShe and Celeborn ruled the Golden Wood, and her ring Nenya protected it while the Galadhrim dwelt in Caras Galadhon beneath the mallorn trees. In the first weeks of TA 3019 the Fellowship was sheltered there, and Galadriel showed Frodo and Sam her Mirror. When Frodo offered her the One Ring she refused it, and after the Ring's destruction she took ship at the Grey Havens in TA 3021 with Elrond and Gandalf.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Lothlórien and the Fellowship's stay there."
        },
        {
          slug: "the-silmarillion",
          note: "Her place among the Noldor and the Three Rings."
        }
      ]
    },
    {
      slug: "elrond",
      name: "Elrond",
      epithet: "Half-elven",
      born: "FA 532",
      died: "Sailed West, TA 3021",
      people: "Half-elven (Peredhil)",
      role: "Master of Rivendell; bearer of Vilya",
      summary: "Half-elven master of Rivendell, keeper of the shards of Narsil, foster-father of Aragorn, and convener of the Council that sent the Ring east.",
      body: "Elrond was born in FA 532, the son of Eärendil and Elwing, and was counted among the half-elven. When the Valar offered him a choice of kindreds he chose that of the Elves, while his brother Elros chose Men and became the first king of Númenor. In the Second Age he established Rivendell in SA 1697 as a refuge at the foot of the Misty Mountains, and he was Gil-galad's herald in the Last Alliance.\n\nHe kept the shards of Narsil at Rivendell and fostered Aragorn there under the name Estel. In TA 3018 he convened the Council of Elrond, where it was agreed that the Ring must be destroyed, and he sent the Fellowship east. He bore Vilya, one of the Three Rings. After the Ring was destroyed he sailed from the Grey Havens in TA 3021 with Galadriel and Gandalf.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Rivendell, the Council, and the road of the Fellowship."
        },
        {
          slug: "the-silmarillion",
          note: "His parentage and the choice of the half-elven."
        }
      ]
    },
    {
      slug: "boromir",
      name: "Boromir",
      epithet: "Captain of the White Tower",
      born: "TA 2978",
      died: "TA 3019, at Amon Hen",
      people: "Men of Gondor",
      role: "Captain of the White Tower",
      summary: "Son of Denethor II and Captain of the White Tower, who joined the Fellowship at Rivendell and died at Amon Hen defending the hobbits.",
      body: "Boromir was born in TA 2978, the elder son of Denethor II, Steward of Gondor, and brother of Faramir. He was Captain of the White Tower and a commander in the wars of the south. A dream pointed him toward Rivendell, and he went there in TA 3018 to seek counsel for Gondor, arriving in time for the Council of Elrond.\n\nAt the Council he argued that the Ring might be used as a weapon, and he remained the member most divided between duty and desire. He walked with the Fellowship to Lothlórien and down the Anduin. At Amon Hen he tried to take the Ring from Frodo, then recovered himself, fought the Uruk-hai who took Merry and Pippin, and was pierced by many arrows. He confessed his failure to Aragorn before he died, and his body was laid in a boat and sent over the Falls of Rauros.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Council of Elrond and the breaking of the Fellowship."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the character and the narrative."
        }
      ]
    },
    {
      slug: "gollum",
      name: "Gollum",
      epithet: "Sméagol",
      born: "c. TA 2430",
      died: "TA 3019, at the Cracks of Doom",
      people: "Hobbits (Stoors)",
      role: "Former Ring-bearer; guide into Mordor",
      summary: "A Stoor of the River-folk, once Sméagol, who kept the Ring under the Misty Mountains for five centuries and guided Frodo to Mordor.",
      body: "Sméagol was born about TA 2430 among the Stoors of the River-folk near the Gladden Fields. He killed his cousin Déagol for a gold ring drawn from the river-bed, and was driven out by his people. He lived under the Misty Mountains for nearly five hundred years; the Ring kept him alive while it changed his body and mind, and he spoke to it in the dark.\n\nBilbo Baggins took the Ring from him in TA 2941, and Gollum followed the trail south to Mordor, where he was captured and questioned. He followed the Fellowship from Moria through Lothlórien and down the Anduin; in the Emyn Muil he swore on the Ring to serve Frodo and guided him through the Dead Marshes to the Black Gate. At the Cracks of Doom he bit the Ring from Frodo's hand and fell into the fire with it.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The creature's part in the quest, from Moria to Orodruin."
        },
        {
          slug: "the-hobbit",
          note: "Bilbo's encounter with Gollum in the Misty Mountains."
        }
      ]
    },
    {
      slug: "sauron",
      name: "Sauron",
      epithet: "the Dark Lord",
      born: "Before the First Age, a Maia",
      died: "Unmade with the Ring, TA 3019",
      people: "Maiar",
      role: "Dark Lord of Mordor; maker of the One Ring",
      summary: "A Maia who served Morgoth, forged the One Ring, ruled Mordor, and was twice overthrown: by the Last Alliance in SA 3441 and by the Ring's unmaking in TA 3019.",
      body: "Sauron was a Maia of Aulë, afterward Morgoth's chief servant. He survived the War of Wrath, refused the summons of the Valar, and about SA 1000 chose Mordor as his seat. About SA 1600 he forged the One Ring in Orodruin and bound the other Rings to it; for centuries his power spread through East and South. He was taken to Númenor as a prisoner and worked the ruin of that island.\n\nThe Last Alliance overthrew him in SA 3441, and Isildur cut the Ring from his hand. His body died, but his spirit endured: about TA 1050 he took shape at Dol Guldur as the Necromancer, and in TA 2942 he returned to Mordor and rebuilt Barad-dûr. In TA 3019 the Ring was destroyed and his power went out of him. He became a spirit without shape, and his armies broke.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Sauron's return, the Ring, and the final war."
        },
        {
          slug: "the-silmarillion",
          note: "His service under Morgoth and the making of the Rings."
        }
      ]
    },
    {
      slug: "eowyn",
      name: "Éowyn",
      epithet: "Shield-maiden of Rohan",
      born: "TA 2995",
      people: "Rohirrim",
      role: "Shield-maiden; slayer of the Witch-king",
      summary: "Niece of Théoden of Rohan, who rode disguised to the Pelennor Fields, killed the Witch-king with Merry's help, and later married Faramir.",
      body: "Éowyn was born in TA 2995, the daughter of Éomund, Third Marshal of the Mark, and Théodwyn, sister of King Théoden. Her father was killed fighting Orcs in TA 3002 and her mother died soon after, so Théoden brought Éowyn and her brother Éomer to Meduseld. She grew up in Edoras, learned horses and weapons, and tended the king while Gríma Wormtongue spoke into his ear.\n\nWhen Théoden rode to Helm's Deep she was told to stay behind. She went south in disguise as Dernhelm, fought at the Pelennor Fields, and with Merry's help killed the Witch-king of Angmar. She was healed in the Houses of Healing, and after the war she married Faramir and went with him to Ithilien, where he was made Prince.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Edoras, Helm's Deep, and the Battle of the Pelennor Fields."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the character's role in the narrative."
        }
      ],
      died: "Not recorded after the War of the Ring"
    }
  ],
  locations: [
    {
      slug: "the-shire",
      name: "The Shire",
      kind: "REGION",
      summary: "A green land of small hills and hobbit-holes in western Eriador, settled by Hobbits in TA 1601 and governed by their own officers rather than a king.",
      body: "The Shire lies in western Eriador, between the Far Downs and the Brandywine, with the Old Forest beyond its eastern border. It was granted to the Hobbits in TA 1601 by Argeleb II, king of Arthedain, and ran from the Tower Hills to the Brandywine Bridge. The land was gentle and well farmed, and most Hobbits lived in holes cut into hillsides.\n\nThe Shire had four Farthings, few taxes and no standing army; its chief officers were the Thain, the Master of Buckland and the Mayor of Michel Delving. In TA 3018 the Ring left Bag End, and late in TA 3019 Saruman came north and made himself master of the Shire, cutting down trees and calling himself Sharkey. The Hobbits rose at the Battle of Bywater and drove out his ruffians; Saruman was killed at Bag End by Wormtongue, and the Shire was replanted under Sam Gamgee's care.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Prologue and Book VI describe the Shire and its recovery."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of the Shire within Middle-earth."
        }
      ]
    },
    {
      slug: "hobbiton",
      name: "Hobbiton",
      kind: "SETTLEMENT",
      parentSlug: "the-shire",
      summary: "A village in the Westfarthing of the Shire, where the Hill and the Water meet, and home to Bag End and Frodo Baggins.",
      body: "Hobbiton lies in the Westfarthing of the Shire, at the eastern foot of the Hill, with the Water running below it and the mill standing by the stream. Most of its hobbits lived in holes along the southern slope, and the best of them was Bag End, dug into the Hill above Bagshot Row. Bag End had a garden, a deep pantry and a storeroom filled with the things Bilbo had brought home from his journey.\n\nBilbo settled at Bag End after TA 2941 and left it in TA 3001 for Rivendell, giving the hole and the Ring to Frodo. Frodo lived there until TA 3018. In the Scouring of the Shire Saruman's men cut down the Party Tree and spoiled the fields; Sam Gamgee replanted a mallorn in the Party Field after the war, and the village was repaired.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Bag End, the Party Field and the Scouring of the Shire."
        },
        {
          slug: "the-hobbit",
          note: "Bag End first appears here as Bilbo's home."
        }
      ]
    },
    {
      slug: "rivendell",
      name: "Rivendell",
      kind: "SETTLEMENT",
      summary: "The refuge of Elrond in a valley of the Bruinen, keeper of the north's memory, where the Council of Elrond was held in TA 3018.",
      body: "Rivendell, or Imladris in the Elven tongue, lies in a steep valley of the river Bruinen at the western foot of the Misty Mountains. Elrond established it in SA 1697, during the wars against Sauron, as a refuge for the Elves and the Dúnedain of the north. It survived the fall of Arthedain and the long decline of the northern kingdoms, and remained the chief house of lore and memory in Eriador.\n\nAragorn was fostered in Rivendell, and the shards of Narsil were kept there until they were reforged in TA 3018. In that year Elrond convened the Council of Elrond in his hall, and the Fellowship left from Rivendell on 25 December. Rivendell was not attacked in the war that followed; Elrond left for the Grey Havens in TA 3021.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Council of Elrond and the departure of the Fellowship."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of Rivendell and its place in the setting."
        }
      ]
    },
    {
      slug: "lothlorien",
      name: "Lothlórien",
      kind: "REGION",
      summary: "The golden wood east of the Misty Mountains, ruled by Galadriel and Celeborn from Caras Galadhon, and kept out of time by Nenya.",
      body: "Lothlórien lies east of the Misty Mountains, between the Silverlode and the Anduin. The realm was ruled by Galadriel and Celeborn from Caras Galadhon, a city raised among the mallorn trees. The Galadhrim, its people, lived in the trees and along the wood's borders, and kept watch on the Anduin and against the Orcs of Dol Guldur.\n\nThe Fellowship came to Lothlórien after the fall in Moria and was housed in Caras Galadhon, where Galadriel showed Frodo and Sam her Mirror and gave the company waybread, cloaks and gifts, including three golden hairs for Gimli. In March TA 3019 Orcs from Dol Guldur attacked the wood three times and were beaten back; afterward Celeborn crossed the Anduin and took Dol Guldur. With the Ring destroyed, Nenya's power faded, and Galadriel sailed west in TA 3021.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Fellowship's stay in the Golden Wood in Book II."
        },
        {
          slug: "the-silmarillion",
          note: "The Three Rings and Galadriel's history."
        }
      ]
    },
    {
      slug: "isengard",
      name: "Isengard",
      kind: "LANDMARK",
      summary: "A ringed fortress at the southern end of the Misty Mountains, built by Númenor and held by Saruman in the late Third Age.",
      body: "Isengard was built by the Númenóreans in the Second Age at the southern head of the Misty Mountains, where the Isen rises and the gap of Rohan opens to the west. Its wall formed a ring around the tower of Orthanc, whose stone could not be broken. A palantír, the Orthanc-stone, was kept in the tower.\n\nBy the end of the Third Age Saruman had made Isengard his seat and filled it with forges and pits. Gandalf was held prisoner atop Orthanc there in TA 3018 and escaped with Gwaihir's help. In TA 3019 the Ents of Fangorn, led by Treebeard, broke the ring-wall and flooded the works, leaving Orthanc standing. At the parley that followed Gandalf broke Saruman's staff and Wormtongue cast the palantír from the tower.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Orthanc, the Ents, and the Voice of Saruman."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of Isengard and its fortifications."
        }
      ]
    },
    {
      slug: "rohan",
      name: "Rohan",
      kind: "REGION",
      summary: "A kingdom of horse-lords on the northern plains of the White Mountains, granted to Éorl's people by Gondor in TA 2510.",
      body: "Rohan, the Riddermark, lies between the Misty Mountains, the White Mountains, Fangorn and the Anduin. In TA 2510 the Steward Cirion granted the land of Calenardhon to Éorl and the Éothéod after their help at the Field of Celebrant, and Éorl became the first King of the Mark. His people, the Rohirrim, were horse-breeders and riders, and their realm was held by the king and the marshals of the Mark.\n\nRohan's frontier was the Isen and the Fords of Isen, where the western war began in TA 3019. Gríma Wormtongue had become Théoden's chief counsellor and kept him weak; Gandalf came to Edoras, restored the king, and the Rohirrim rode to Helm's Deep and then to the Pelennor Fields, where Théoden was killed. Éomer succeeded him. Rohan remained a separate kingdom, bound to Gondor by alliance and marriage.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Books III and V cover Rohan and its part in the war."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of Rohan and the Rohirrim."
        }
      ]
    },
    {
      slug: "edoras",
      name: "Edoras",
      kind: "SETTLEMENT",
      parentSlug: "rohan",
      summary: "The capital of Rohan, a town on a green hill below the White Mountains, with Meduseld as the king's hall.",
      body: "Edoras stands on a green hill at the foot of the White Mountains, above the Snowbourn. It was the seat of the kings of the Mark, and its chief house was Meduseld, the Golden Hall, raised by Brego son of Éorl. The town lay below the hall on the slope of the hill, and the tombs of the kings were made nearby.\n\nIn TA 3019 Gandalf came to Edoras and freed Théoden from Gríma Wormtongue's counsel; the king rode from the town to Helm's Deep and later to war. Éowyn grew up in Meduseld and rode south disguised as Dernhelm with the Riders. Théoden was buried in a tomb at Edoras after the battle, and Éomer ruled there after him.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Meduseld, Théoden's hall, in Books III and V."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of Edoras and Rohan's kings."
        }
      ]
    },
    {
      slug: "gondor",
      name: "Gondor",
      kind: "REGION",
      summary: "The Númenórean realm in the south, guarded by the White Mountains and the Anduin, ruled in the late Third Age by Stewards from Minas Tirith.",
      body: "Gondor was founded in SA 3320 by Isildur and Anárion, sons of Elendil, after the Downfall of Númenor. Its first seat was Osgiliath on the Anduin; Minas Anor and Minas Ithil were built to guard it. The line of Anárion ended with Eärnur in TA 2050, and the Stewards ruled from Minas Tirith in his place. Minas Ithil fell to the Witch-king in TA 2002 and became Minas Morgul, and Osgiliath was left in ruin.\n\nUnder Denethor II, Gondor held the Anduin and Ithilien with difficulty. In TA 3019 Mordor's armies took Ithilien and besieged Minas Tirith, and the Pelennor Fields were won with the help of Rohan and of Aragorn's company from the south. Denethor died in the Citadel, and Aragorn was crowned King Elessar in the city. Gondor was joined to Arnor in the Reunited Kingdom, and the Stewardship passed to Faramir under the king.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Gondor's rule and its part in the War of the Ring."
        },
        {
          slug: "the-silmarillion",
          note: "The founding of Gondor after the Downfall of Númenor."
        }
      ]
    },
    {
      slug: "minas-tirith",
      name: "Minas Tirith",
      kind: "SETTLEMENT",
      parentSlug: "gondor",
      summary: "The seven-tiered city of Gondor at the eastern end of the White Mountains, seat of its kings and later of its Stewards.",
      body: "Minas Tirith was built by Anárion in SA 3320 as Minas Anor, at the eastern spur of the White Mountains above the Pelennor Fields. The city climbed in seven tiers to the Citadel, where the White Tower stood. In TA 2002, after Minas Ithil fell and was renamed Minas Morgul, Minas Anor was renamed Minas Tirith, the Tower of Guard.\n\nIn TA 3019 the city was besieged by the armies of Mordor; the ram Grond broke the Great Gate, and the defenders were hard pressed until the Rohirrim arrived and Aragorn's host came up the Anduin. Denethor burned himself in the Citadel; Théoden died on the field. Aragorn was crowned in Minas Tirith and made it the capital of the Reunited Kingdom, and the city was rebuilt in the years after.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The siege of Minas Tirith in Book V."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of the city and its architecture."
        }
      ]
    },
    {
      slug: "mordor",
      name: "Mordor",
      kind: "REGION",
      summary: "Sauron's land east of the Anduin, ringed by the Ephel Dúath and Ered Lithui, with Gorgoroth's ash plain and Orodruin at its heart.",
      body: "Mordor lies east of Ithilien and the Anduin, enclosed on the west and south by the Ephel Dúath and on the north by the Ered Lithui. Its interior is divided between the ash plain of Gorgoroth, where Orodruin stands, and the district of Nurn around the inland Sea of Núrnen. Sauron made his dwelling there about SA 1000 and forged the One Ring in Orodruin about SA 1600.\n\nThe Last Alliance entered Mordor and threw down Barad-dûr, and for long years Gondor watched the Black Gate and the pass of Cirith Ungol. The watch failed; Sauron returned in TA 2942, and Mordor became a military power again. In TA 3019 Frodo and Sam entered by Cirith Ungol and crossed Gorgoroth to Orodruin, where the Ring was destroyed. Barad-dûr fell, Sauron's armies broke, and the land was left without a master.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The geography of Mordor and the journey to Orodruin."
        },
        {
          slug: "wikipedia-middle-earth",
          note: "Overview of Mordor and its regions."
        }
      ]
    },
    {
      slug: "barad-dur",
      name: "Barad-dûr",
      kind: "LANDMARK",
      parentSlug: "mordor",
      summary: "Sauron's great tower in northern Gorgoroth, raised above the plain of Mordor and twice destroyed, at the end of both the Second and Third Ages.",
      body: "Barad-dûr, the Dark Tower, stood on a spur of the Ered Lithui at the northern edge of Gorgoroth, not far from Orodruin. Sauron raised it in the Second Age, and its foundations were made with the power of the One Ring, so that the tower could not be thrown down while the Ring endured. It was the seat of his power in Middle-earth.\n\nIn SA 3441 the Last Alliance took it after a siege of seven years and cast it down. Sauron raised it again after his return to Mordor in TA 2942, and it stood through the war until the Ring was unmade in TA 3019. Then the tower fell, and Sauron's spirit fled. Nothing was built in its place.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Dark Tower and its fall in Book VI."
        },
        {
          slug: "the-silmarillion",
          note: "The building of Barad-dûr and the Last Alliance."
        }
      ]
    }
  ],
  factions: [
    {
      slug: "fellowship-of-the-ring",
      name: "The Fellowship of the Ring",
      kind: "OTHER",
      seat: "None; formed at Rivendell",
      accent: "#56663F",
      summary: "The nine companions who left Rivendell in TA 3018 to carry the Ring east: four hobbits, two Men, a wizard, an Elf and a Dwarf.",
      body: "The Fellowship of the Ring was formed at the Council of Elrond in TA 3018. Nine walked out of Rivendell on 25 December: Frodo Baggins, the Ring-bearer; Samwise Gamgee, Merry Brandybuck and Pippin Took, his companions; Gandalf the Grey; Aragorn son of Arathorn; Boromir of Gondor; Legolas son of Thranduil; and Gimli son of Glóin.\n\nThe company went south through Hollin, passed through Moria where Gandalf fell, and was sheltered in Lothlórien before going down the Anduin. At Parth Galen above the Falls of Rauros it broke apart: Boromir was killed, Merry and Pippin were taken by Uruk-hai, and Frodo and Sam went on to Mordor alone. The remaining members carried the war into Rohan and Gondor, and the survivors were reunited at the Field of Cormallen after the Ring's destruction.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Council of Elrond and the breaking of the company."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the Fellowship and its members."
        }
      ],
      motto: "Nine walkers, one errand."
    },
    {
      slug: "the-istari",
      name: "The Istari",
      kind: "ORDER",
      seat: "No seat in Middle-earth; sent from Valinor",
      accent: "#4C7078",
      summary: "Five Maiar sent from Valinor in the shape of old men to aid Middle-earth: Saruman, Gandalf, Radagast, and the two Blue Wizards who went east.",
      body: "The Istari were Maiar sent by the Valar about TA 1000, clothed in the bodies of old men and charged to help the free peoples resist Sauron. They were five: Saruman the White, Gandalf the Grey, Radagast the Brown, and two who went into the East and pass out of this chronicle. They came as counsellors and not as lords, and were forbidden to match Sauron in power or to rule others by fear.\n\nSaruman was head of the order and made his seat at Isengard; his study of the Enemy's craft and his use of a palantír turned him toward the Ring, and he fell. Gandalf walked the north, served on the White Council, and was sent back after his death as Gandalf the White; Radagast gave himself to the beasts and birds of Rhovanion. Gandalf sailed West in TA 3021, and the order came to an end.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Gandalf and Saruman, and the White Council."
        },
        {
          slug: "the-silmarillion",
          note: "The Maiar and the sending of the Istari."
        }
      ],
      motto: "To guide, not to rule."
    },
    {
      slug: "elves-of-lothlorien",
      name: "The Elves of Lothlórien",
      kind: "REALM",
      seat: "Caras Galadhon",
      accent: "#987943",
      summary: "The Galadhrim, Elves of the Golden Wood, ruled by Galadriel and Celeborn, whose realm was preserved by the ring Nenya until the end of the Third Age.",
      body: "The Elves of Lothlórien called themselves the Galadhrim, the people of the trees. They lived in the Golden Wood between the Silverlode and the Anduin, ruled by Galadriel and Celeborn from Caras Galadhon. Many were Silvan Elves, with Noldorin and Sindarin lords among them, and their wood was guarded against the Orcs of Dol Guldur.\n\nGaladriel's ring Nenya kept the wood apart from the wear of years. In TA 3019 the Fellowship stayed in Caras Galadhon and left with gifts of waybread, cloaks and the phial of Galadriel. Orcs from Dol Guldur attacked the wood three times in March TA 3019 and were repelled; afterward Celeborn led the Galadhrim across the Anduin and took Dol Guldur. When the One Ring was destroyed Nenya's power faded, and Galadriel sailed west in TA 3021.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Galadhrim, Caras Galadhon and Galadriel's gifts."
        },
        {
          slug: "the-silmarillion",
          note: "The Three Rings and the history of the Elves."
        }
      ],
      motto: "The Elder Days are remembered here."
    },
    {
      slug: "armies-of-mordor",
      name: "The Armies of Mordor",
      kind: "ORGANIZATION",
      seat: "Barad-dûr",
      accent: "#77382A",
      summary: "Sauron's military power in Mordor: Orcs, trolls, the Nazgûl and allies from Harad, Rhûn and Umbar, commanded from Barad-dûr.",
      body: "The armies of Mordor were raised from Orcs and Uruks, trolls, and the Men of tributary lands: Easterlings from Rhûn, Haradrim from the south, and the Corsairs of Umbar. The Nine Ringwraiths rode at their head, and the Witch-king of Angmar was their captain. Sauron never led them in person. He directed the war from Barad-dûr through the Witch-king and lieutenants such as the Mouth of Sauron.\n\nMordor's forces occupied Ithilien, attacked Osgiliath, and besieged Minas Tirith in TA 3019; the Witch-king was killed on the Pelennor Fields by Éowyn and Merry. Sauron sent his remaining strength to hold the Black Gate against Aragorn's challenge. When the Ring was destroyed, the Orcs and Men of Mordor lost the will to fight, and the armies broke.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Mordor's captains and campaigns in Books V and VI."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of Mordor's forces in the War of the Ring."
        }
      ],
      motto: "One will, one Ring."
    }
  ],
  events: [
    {
      slug: "forging-of-the-one-ring",
      name: "The One Ring is forged",
      dateLabel: "c. SA 1600",
      sortYear: 1,
      certainty: "APPROXIMATE",
      eraSlug: "second-age",
      summary: "Sauron forges the One Ring in Orodruin, putting much of his own power into it and binding the other Rings of Power to its will.",
      body: "About SA 1600, in the fires of Orodruin, Sauron forged a ring of gold and put much of his own power into it. The Ring was made to rule the other Rings of Power. The smiths of Eregion, led by Celebrimbor, had made the Three Rings without his help, and those he could not control; the Seven and the Nine he had a hand in making, and they went to Dwarves and Men.\n\nCelebrimbor learned of the forging, hid the Three, and Sauron's demand for them began the war that ended Eregion. The year is given only as about SA 1600; Tolkien supplies no precise date, and the Atlas marks it approximate. The making of the Ring is the hinge of the Second Age: from it follow the fall of Eregion, the corruption of Númenor, the Last Alliance and the whole Third Age.",
      sources: [
        {
          slug: "the-silmarillion",
          note: "Of the Rings of Power and the Third Age."
        },
        {
          slug: "the-lord-of-the-rings",
          note: "The Council of Elrond recounts the making and fate of the Rings."
        }
      ]
    },
    {
      slug: "defeat-of-sauron",
      name: "The Last Alliance overthrows Sauron",
      dateLabel: "SA 3441",
      sortYear: 3,
      certainty: "ESTABLISHED",
      eraSlug: "second-age",
      summary: "The Last Alliance of Elves and Men besieges Barad-dûr, overthrows Sauron, and cuts the One Ring from his hand.",
      body: "The Last Alliance was formed by Gil-galad, last High King of the Noldor in Middle-earth, and Elendil, King of Arnor and Gondor. They marched east and won the Battle of Dagorlad; then they entered Mordor and besieged Barad-dûr for seven years. In the last year of the siege Sauron came out in person.\n\nElendil and Gil-galad died in the fight with him, and Elendil's sword Narsil broke beneath him. Isildur cut the One Ring from Sauron's hand with the hilt-shard and kept it for himself. Sauron's body perished and his spirit fled; Barad-dûr was thrown down and the Second Age ended. The victory left the Dúnedain to rule Gondor and Arnor in the new age, and left the Ring in the keeping of Isildur, who would not destroy it.",
      sources: [
        {
          slug: "the-silmarillion",
          note: "The Last Alliance and the taking of the Ring."
        },
        {
          slug: "the-lord-of-the-rings",
          note: "Appendix B and the Council of Elrond."
        }
      ]
    },
    {
      slug: "bilbo-finds-the-ring",
      name: "Bilbo Baggins finds the Ring",
      dateLabel: "TA 2941",
      sortYear: 4,
      certainty: "ESTABLISHED",
      eraSlug: "third-age",
      summary: "In a tunnel under the Misty Mountains, Bilbo Baggins finds a gold ring and spares the creature Gollum, taking the Ring back to the Shire.",
      body: "On the journey east with thirteen Dwarves and Gandalf in TA 2941, Bilbo Baggins lost his way in the tunnels of the Misty Mountains and found a ring on the floor. It was the One Ring, lost by Isildur in the river nearly three thousand years earlier; Gollum had kept it in the roots of the mountains for close to five centuries. Bilbo put it in his pocket, used it to escape Gollum's riddles, and thought it a piece of luck.\n\nHe carried it home to Bag End and kept it there for some sixty years before passing it to Frodo in TA 3001. The finding was later revised in The Hobbit's second edition of 1951, so that the Ring's history and Gollum's loss fit the darker story that followed. Gollum's long possession ended in that tunnel, and the Ring began its last road west.",
      sources: [
        {
          slug: "the-hobbit",
          note: "Riddles in the Dark; revised in the 1951 second edition."
        },
        {
          slug: "the-lord-of-the-rings",
          note: "Appendix B and Gandalf's account of the Ring's history."
        }
      ]
    },
    {
      slug: "council-of-elrond",
      name: "The Council of Elrond",
      dateLabel: "TA 3018",
      sortYear: 5,
      certainty: "ESTABLISHED",
      eraSlug: "third-age",
      summary: "At Rivendell the fate of the Ring is debated before Elrond and the free peoples, and the Fellowship is formed to carry it east.",
      body: "The Council of Elrond met at Rivendell in late TA 3018 to hear the full tale of the Ring. Gandalf recounted its making, Bilbo his finding of it, and Frodo what had happened on the road from the Shire; Glóin spoke for the Dwarves and Legolas for the Wood-elves, while Boromir argued for using the Ring as a weapon.\n\nThe Council agreed that the Ring must be taken to Orodruin and destroyed. Frodo offered to carry it, and Elrond chose eight companions to go with him; the Fellowship left Rivendell on 25 December. The Council brought together the scattered knowledge of the Ring for the first time and settled the one policy the free peoples could agree on.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Book II, chapter 2, The Council of Elrond."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the narrative and the Council's place in it."
        }
      ]
    },
    {
      slug: "destruction-of-the-ring",
      name: "The Ring is destroyed",
      dateLabel: "TA 3019",
      sortYear: 7,
      certainty: "ESTABLISHED",
      eraSlug: "third-age",
      summary: "At the Cracks of Doom Gollum seizes the One Ring from Frodo and falls into the fire with it, unmaking Sauron's power.",
      body: "In March TA 3019 Frodo and Sam reached the Cracks of Doom inside Orodruin, having come from Cirith Ungol and crossed the ash of Gorgoroth. Sam had borne the Ring for part of the way; Frodo had carried it since the Shire. At the edge of the fire Frodo claimed the Ring for his own, and the long resistance it had demanded of him ended in that claim.\n\nGollum attacked him there, bit the Ring from his hand, and fell into the fire with it. The Ring was destroyed on 25 March. Sauron's power broke with it: Barad-dûr fell, the armies of Mordor lost their will, and Sauron's shadow lifted. Frodo and Sam were carried from the slopes of Orodruin by Gandalf and the Eagles. The war was not finished in that hour, but the power behind it was.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "Book VI, chapters 3 and 4, Mount Doom and the Field of Cormallen."
        },
        {
          slug: "wikipedia-lotr",
          note: "Overview of the War of the Ring."
        }
      ]
    },
    {
      slug: "war-of-wrath",
      name: "The War of Wrath",
      dateLabel: "c. FA 545–587",
      sortYear: 0,
      certainty: "APPROXIMATE",
      eraSlug: "first-age",
      summary: "The Valar overthrow Morgoth and break Thangorodrim; Beleriand is drowned and the First Age ends.",
      body: "The last war of the First Age gathered the hosts of Valinor against Morgoth, whose power had held out in Angband through centuries of Elven and mortal resistance. Eärendil's voyage with the Silmaril brought the plea that set the war in motion. The fighting destroyed Thangorodrim and freed the two Silmarils that Morgoth had kept, but the violence of it broke the land itself.\n\nBeleriand sank beneath the sea, and survivors carried its grief into later ages. The war closes the First Age and leads directly into the founding of Númenor and the kingdoms of the Second Age. The Atlas takes its dates from the annals in The Silmarillion, where they are given as approximate reckonings rather than exact years.",
      sources: [
        {
          slug: "the-silmarillion"
        },
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "wikipedia-middle-earth"
        }
      ]
    },
    {
      slug: "downfall-of-numenor",
      name: "The Downfall of Númenor",
      dateLabel: "SA 3319",
      sortYear: 2,
      certainty: "ESTABLISHED",
      eraSlug: "second-age",
      summary: "Númenor is drowned after Ar-Pharazôn sails against Valinor; Elendil and his followers escape to Middle-earth.",
      body: "At Sauron's prompting Ar-Pharazôn the Golden broke the ban of the Valar and sent his fleet against the Undying Lands. The island of Númenor was drowned in the answering judgement, and the world's shape was changed. Sauron's body was destroyed in the wreck, though his spirit returned to Mordor with the One Ring.\n\nElendil of Andúnië and his sons Isildur and Anárion escaped with seven ships and founded the kingdoms of Gondor and Arnor in Middle-earth. The Downfall is the Second Age's central catastrophe and the event behind the broken lands and old sea-kings of the later stories. The Atlas dates it by the annal tradition of The Silmarillion and the Appendices to The Lord of the Rings.",
      sources: [
        {
          slug: "the-silmarillion"
        },
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "wikipedia-lotr"
        }
      ]
    },
    {
      slug: "battle-of-the-pelennor",
      name: "The Battle of the Pelennor Fields",
      dateLabel: "15 March TA 3019",
      sortYear: 6,
      certainty: "ESTABLISHED",
      eraSlug: "third-age",
      summary: "The armies of Mordor break the siege of Minas Tirith; Théoden falls, Éowyn and Merry destroy the Witch-king.",
      body: "Minas Tirith had been burning for days when the horn of Rohan sounded outside the walls on 15 March. Théoden's riders broke the first ring of the siege and the Witch-king turned to face them. Éowyn, disguised as a rider of the Mark, fought the Witch-king with the hobbit Meriadoc Brandybuck beside her; Merry's blade and Éowyn's stroke together undid him.\n\nThe victory cost Rohan its king and Gondor its stone city's last strength. Aragorn arrived from the south in the ships of Pelargir and the allied host carried the field, but the greater contest still lay at the Black Gate. The battle is the middle movement of the War of the Ring and the heart of the third book's turn.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "wikipedia-lotr"
        }
      ]
    },
    {
      slug: "departure-from-the-grey-havens",
      name: "The Ring-bearers sail from the Grey Havens",
      dateLabel: "TA 3021",
      sortYear: 8,
      certainty: "ESTABLISHED",
      eraSlug: "third-age",
      summary: "Bilbo, Frodo, Gandalf, Elrond and Galadriel take the last White Ship west, ending the Third Age's keeping of the Three Rings.",
      body: "After Aragorn's coronation and the long repair of the Shire, Bilbo and Frodo waited at Rivendell and then travelled to the Grey Havens. The last sailing of the White Ship carried them west with Gandalf, Elrond and Galadriel, none of whom would remain in Middle-earth. The ship's departure marks the close of the Third Age and the passing of the Three Rings' care.\n\nSam Gamgee returns to Bag End and Roshar, and the Red Book keeps the record of the journey. The Atlas dates the sailing to TA 3021 because the Appendix fixes the year in the Shire calendar; the exact day is not needed to place the event.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "wikipedia-lotr"
        }
      ]
    },
    {
      slug: "death-of-aragorn",
      name: "The passing of King Elessar",
      dateLabel: "Fo.A. 120",
      sortYear: 9,
      certainty: "ESTABLISHED",
      eraSlug: "fourth-age",
      summary: "Aragorn dies at Minas Tirith after a long reign, Eldarion succeeds him and Arwen yields her life at Lothlórien.",
      body: "Aragorn ruled the Reunited Kingdom for 120 years until he chose to lay down the life that had been given him. He died at Minas Tirith and was laid in the Hallows of the Dead; his son Eldarion took the crown. Arwen, who had bound her fate to his, said farewell and returned to the house at Cerin Amroth, where she gave up her life the following winter.\n\nHis reign rebuilt Gondor and Arnor and kept a peace that outlived the Company. The event marks the first age of the Fourth Age in the Atlas reckoning and closes the long thread that ran from Elwing and Eärendil to the kings of the West.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "wikipedia-middle-earth"
        }
      ]
    }
  ],
  artifacts: [
    {
      slug: "the-one-ring",
      name: "The One Ring",
      kind: "Ring",
      summary: "A plain gold band forged by Sauron in Orodruin about SA 1600, holding much of his power and bending its wearers toward himself.",
      body: "The One Ring was made by Sauron in Orodruin about SA 1600. He put much of his own power into it: while it existed he could not be wholly destroyed, and through it he could rule the other Rings of Power. It looked a simple band of gold. A mortal wearer turned invisible, and the Ring opened the wraith-world to him; it worked on the bearer with a promise of power and a growing demand for possession.\n\nIsildur cut it from Sauron's hand in SA 3441 and kept it; it slipped from him into the Anduin at the Gladden Fields in TA 2. Sméagol found it about TA 2463, Bilbo in TA 2941, and Frodo inherited it in TA 3001. Frodo carried it to Orodruin and claimed it; Gollum took it from him, and the Ring went into the fire. Sauron's power ended when it was unmade.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Ring's history, powers and destruction."
        },
        {
          slug: "the-silmarillion",
          note: "The forging of the Rings of Power."
        }
      ]
    },
    {
      slug: "narsil",
      name: "Narsil / Andúril",
      kind: "Sword",
      summary: "The sword of Elendil, broken beneath him at the Last Alliance, later reforged as Andúril and borne by Aragorn.",
      body: "Narsil was the sword of Elendil, forged in the First Age by the Dwarf-smith Telchar. Elendil bore it from Númenor to Middle-earth after the Downfall, and with it he fought Sauron at the end of the Second Age. The blade broke under him when he fell; its pieces were kept by his heirs, and Isildur used the hilt-shard to cut the One Ring from Sauron's hand.\n\nThe shards were preserved at Rivendell for nearly three thousand years. In TA 3018 Elrond's smiths reforged the sword as Andúril, the Flame of the West, and Aragorn carried it out of Rivendell. It was the sign of his claim to Isildur's kingship, and he bore it through the War of the Ring to the Black Gate.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The shards of Narsil and the reforging of Andúril."
        },
        {
          slug: "the-silmarillion",
          note: "Elendil, the Last Alliance and the making of Narsil."
        }
      ]
    },
    {
      slug: "three-rings",
      name: "The Three Rings",
      kind: "Rings of Power",
      summary: "The Elven rings Narya, Nenya and Vilya, forged by Celebrimbor in Eregion and never touched by Sauron's hand.",
      body: "The Three were made by Celebrimbor's smiths after Annatar had taught Eregion the craft of rings. They were set with a ruby, an adamant and a sapphire and were named Narya, Nenya and Vilya. Because Sauron never handled them, they did not bind their wearers to the One Ring, but their power was still tied to it while it existed.\n\nGil-galad kept Vilya and later gave it to Elrond; Círdan held Narya until he surrendered it to Gandalf; Galadriel bore Nenya in Lothlórien. When the One Ring was destroyed their power faded and their keepers sailed West. The names and settings belong to the tradition of The Lord of the Rings and The Silmarillion.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "the-silmarillion"
        },
        {
          slug: "wikipedia-lotr"
        }
      ]
    },
    {
      slug: "mithril-coat",
      name: "The Mithril-coat",
      kind: "Armour",
      summary: "A mail shirt of mithril given to Bilbo Baggins in Erebor and carried by Frodo, light as silk and stronger than steel.",
      body: "The coat was made for a dwarf prince from mithril, the silver-like metal of Moria, and was recovered from Smaug's hoard. Bilbo was given it in Erebor and brought it back to Bag End. It looks like a shirt of silver chains, folds small enough to fit in a bundle and turns a spear-point aside.\n\nFrodo wears it on the journey to Mordor; in the mines of Moria an Orc spear fails to pierce it, and the coat later saves him from a blade in the tower of Cirith Ungol. The dwarves' mithril veins were lost with Khazad-dûm, so no equal could be made. It is one of the few treasures in the tale whose worth Thorin could measure and Bilbo valued for its make.",
      sources: [
        {
          slug: "the-hobbit"
        },
        {
          slug: "the-lord-of-the-rings"
        }
      ]
    },
    {
      slug: "sting",
      name: "Sting",
      kind: "Sword",
      summary: "A short Elvish blade from Gondolin, found by Bilbo among a troll-hoard, that glows blue when Orcs are near.",
      body: "Bilbo took a small sword from the trolls' hoard on the East Road and later named it Sting after using it against the spiders of Mirkwood. It is an elven blade of Gondolin, light and short, and it glows blue in the presence of Orcs or their kind. In The Hobbit it is little more than a dagger for a hobbit's hand; in the War of the Ring it hangs at Frodo's side.\n\nFrodo uses it against the Orcs in Moria and on the marches of Mordor; Sam takes it after the attack at Cirith Ungol to fight Shelob and cut her webs. It is given back to Frodo at the Black Gate and remains in the Shire after his departure. The sword is a small instrument of suspense in both books.",
      sources: [
        {
          slug: "the-hobbit"
        },
        {
          slug: "the-lord-of-the-rings"
        }
      ]
    },
    {
      slug: "palantiri",
      name: "The Palantíri",
      kind: "Seeing-stones",
      summary: "Seven seeing-stones brought to Middle-earth by Elendil's followers, which show far places and obey the stronger will.",
      body: "The palantíri were crystal stones made in the Undying Lands before the First Age; the Elves of Valinor gave them to the Númenóreans, and Elendil carried seven to Middle-earth. They showed far places across the world, and those who could use them saw what they chose, though a stronger will could seize a stone and bend what it showed. The Stones of the North were lost, but one remained at Orthanc, one at Minas Anor and one at Minas Ithil.\n\nSaruman used the Orthanc stone and was bent to Sauron's purpose without admitting it; Denethor's Anor-stone drove him to despair; Pippin's touch at Orthanc brought Sauron's gaze into the West. The palantíri matter because they turn information into a weapon, each wielder seeing a truth the other has arranged. The Atlas follows the account in the Appendices and The Silmarillion.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "the-silmarillion"
        },
        {
          slug: "wikipedia-lotr"
        }
      ]
    },
    {
      slug: "phial-of-galadriel",
      name: "The Phial of Galadriel",
      kind: "Phial",
      summary: "A crystal phial holding the light of Eärendil's star, given by Galadriel to Frodo for the dark places of Mordor.",
      body: "Galadriel fills the phial from her fountain, which holds the reflected light of Eärendil's star, and gives it to Frodo when the company leaves Lothlórien. She tells him it will shine brightest when all other light is gone. It is a small white crystal no larger than a hand, but it carries the memory of the unsullied light before the Two Trees.\n\nFrodo uses it in Shelob's tunnel, where its light drives the spider back and shows him the way; Sam speaks words of Eärendil over it in the tower of Cirith Ungol, and its light restores his courage. The phial is not a weapon and does not solve the quest, but it keeps the hope of the Elves present in the darkest part of the story.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "wikipedia-lotr"
        }
      ]
    }
  ],
  species: [
    {
      slug: "hobbits",
      name: "Hobbits",
      kind: "Halflings",
      summary: "A small, long-lived people of the Shire, easy with hills and holes, whose origins lie far back among Men and are poorly recorded.",
      body: "Hobbits are a small people, shorter than Dwarves and of sturdy build, with curly hair and comfortable habits. Their beginnings lie far back in the Elder Days and are not recorded in detail, though Tolkien treats them as a branch of the human race. The Rohirrim called them holbytlan, hole-builders, a name that lies behind Hobbit. They lived in holes in hillsides, farmed, brewed beer, smoked pipeweed and thought little of the wider world.\n\nBy the Third Age most Hobbits lived in the Shire, where society had three kinds: Fallohides, Harfoots and Stoors. They kept a Thain for ancient dignity, a Master of Buckland and an elected Mayor, and they seldom adventured. Two Hobbits, Bilbo and Frodo, each carried the Ring on a long road, and Sam Gamgee walked to Mordor with Frodo. Their small size made them less noticed by the great powers, which served them well.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The Prologue describes Hobbits and the Shire."
        },
        {
          slug: "the-hobbit",
          note: "Bilbo Baggins and his household first appear here."
        }
      ]
    },
    {
      slug: "elves",
      name: "Elves",
      kind: "Firstborn",
      summary: "The Firstborn, ageless and keen-sensed, makers of the Three Rings and keepers of old lore; by the Third Age many had taken ship for the West.",
      body: "Elves are the Firstborn, the first of the speaking peoples to wake at Cuiviénen in the Years of the Trees. They do not age once grown and are bound to the world while it lasts; they can be slain, and their spirits go to the Halls of Mandos in Valinor. The Eldar were divided into three kindreds, the Vanyar, Noldor and Teleri, and many of the Teleri remained in Middle-earth as Sindar and Silvan Elves.\n\nIn the Third Age the Elves lived chiefly in Rivendell, Lothlórien, the Woodland Realm of Mirkwood and the Grey Havens. Celebrimbor forged the Three Rings in Eregion, and their keepers were Elrond, Galadriel and Gandalf by the end of the age. The Elves diminished as the age wore on; the keepers of the Three passed west in TA 3021, and those who stayed behind faded from mortal sight.",
      sources: [
        {
          slug: "the-silmarillion",
          note: "The awakening of the Elves and the Three Rings."
        },
        {
          slug: "the-lord-of-the-rings",
          note: "The Elves of Rivendell, Lothlórien and Mirkwood."
        }
      ]
    },
    {
      slug: "dwarves",
      name: "Dwarves",
      kind: "Khazad",
      summary: "The stone-hewing people of Aulë's making, builders of Khazad-dûm and the treasure-hoards of Erebor.",
      body: "The Dwarves call themselves Khazad and were made by the Vala Aulë before the awakening of the Elves. In Tolkien's histories they are a separate creation, short and strong, miners, smiths and stone-masons with long memories for grudges and for craftsmanship. The Longbeards of Durin's Folk built Khazad-dûm under the Misty Mountains and later the kingdom under the Lonely Mountain and the halls in the Iron Hills.\n\nIn The Hobbit and The Lord of the Rings they are few and proud: Thorin and his company reclaim Erebor from Smaug, and Gimli brings a dwarf's loyalty to the Fellowship and a friendship with Legolas that ends the old estrangement. Their language, Khuzdul, was kept secret and their names were written in runes. The Atlas treats the Silmarillion account of their making as tradition, not natural history.",
      sources: [
        {
          slug: "the-hobbit"
        },
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "the-silmarillion"
        }
      ]
    },
    {
      slug: "ents",
      name: "Ents",
      kind: "Onodrim",
      summary: "The tree-herds of Fangorn, older than Elves and Men, who guard the forests they were made to shepherd.",
      body: "The Ents are shepherds of trees: very old, slow to anger and formed like living wood. Treebeard says they were made by the Valar in the Elder Days and that the Entwives were lost in the wars, leaving the males to tend the forests alone. They speak a language of their own and call each other by long names that describe their history.\n\nIn The Lord of the Rings the Ents march on Isengard after Pippin and Merry wake them to what Saruman has done to the woods. Treebeard breaks the dam and his people drown the pits of Orthanc; they later guard the land around the citadel and become more tree-like over time. Their patience and their anger at wanton cutting make them the most direct expression of Tolkien's care for the living world.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "the-silmarillion"
        },
        {
          slug: "wikipedia-middle-earth"
        }
      ]
    },
    {
      slug: "orcs",
      name: "Orcs",
      kind: "Goblins and Orcs",
      summary: "The warrior peoples bred or corrupted into Morgoth's service and later Sauron's, the standing strength of Mordor.",
      body: "Orcs are the soldiery of the Dark Lord in The Lord of the Rings, with goblin clans in the mountains and the disciplined Uruks and Uruk-hai of Saruman and Mordor. The Silmarillion says they were tortured and corrupted from Elves in the Elder Days, though Tolkien's own notes leave their origin unsettled. They are mortal, hungry for cruelty and power, and yet always drawn as people, the reader's most uncomfortable enemy.\n\nIn the Third Age Orc hosts hold Mordor, the Misty Mountains and the ruined towers, and Saruman's Uruk-hai serve his plan at Isengard. The books give Orcs their own tongues and quarrels, as when Shagrat and Gorbag argue over plunder in Cirith Ungol. The Atlas records their origin as the in-world tradition it is, without flattening Tolkien's doubts into a single explanation.",
      sources: [
        {
          slug: "the-lord-of-the-rings"
        },
        {
          slug: "the-silmarillion"
        }
      ]
    }
  ],
  stories: [
    {
      slug: "the-hobbit",
      name: "The Hobbit",
      year: "1937",
      medium: "Novel",
      order: 1,
      summary: "Tolkien's first novel, following Bilbo Baggins from the Shire to the Lonely Mountain and back, and finding the Ring on the way.",
      body: "The Hobbit was published in 1937 as a children's book. It follows Bilbo Baggins of Bag End, who is drawn into a journey by Gandalf and thirteen Dwarves under Thorin Oakenshield. They go east to the Lonely Mountain to recover treasure from the dragon Smaug; on the way Bilbo finds a ring in a tunnel under the Misty Mountains, meets Gollum, and becomes a resourceful burglar. The story ends with the Battle of Five Armies and Bilbo's return home.\n\nThe book is lighter in tone than the work that followed, and its Ring is a convenience before it became a burden. For the second edition in 1951 Tolkien rewrote the chapter in which Bilbo finds the Ring, bringing Gollum's loss and the Ring's history into line with The Lord of the Rings. The Hobbit remains the recorded beginning of the larger tale.",
      sources: [
        {
          slug: "the-hobbit",
          note: "The work itself; the 1951 revision affects the Ring's account."
        },
        {
          slug: "marquette-tolkien-collection",
          note: "Marquette holds the manuscripts of The Hobbit."
        }
      ]
    },
    {
      slug: "the-lord-of-the-rings",
      name: "The Lord of the Rings",
      year: "1954–1955",
      medium: "Novel",
      order: 2,
      summary: "Tolkien's three-volume epic of the War of the Ring, published in 1954 and 1955, and the story of Frodo's journey to Orodruin.",
      body: "The Lord of the Rings appeared in three volumes: The Fellowship of the Ring and The Two Towers in 1954, and The Return of the King in 1955. It is divided into six books, with Appendices on the earlier ages, the royal lines and the chronology. The story begins in the Shire with Bilbo's farewell party and moves through Rivendell, Moria, Lothlórien, Rohan and Gondor to Mordor.\n\nTolkien wrote it over more than a decade, with years of revision before publication. The main action covers TA 3018 to 3019, while the Appendices reach back to the First Age and forward into the Fourth. Its ending is not a simple triumph: the Ring is destroyed by a creature no one trusted, Frodo is broken by his burden, and the Elves and Ring-bearers leave Middle-earth. The last chapters turn from war to the cost of winning it.",
      sources: [
        {
          slug: "the-lord-of-the-rings",
          note: "The work itself, in three volumes with Appendices."
        },
        {
          slug: "wikipedia-lotr",
          note: "Publication history and structure."
        }
      ]
    },
    {
      slug: "the-silmarillion",
      name: "The Silmarillion",
      year: "1977",
      medium: "Mythic history",
      order: 3,
      summary: "Tolkien's posthumous cycle of First Age myths, assembled by Christopher Tolkien, supplies the deep history behind The Lord of the Rings.",
      body: "The Silmarillion gathers the legends of the First Age that Tolkien worked on throughout his life. It begins with the making of Arda and the rebellion of Fëanor, then follows the wars of the Noldor against Morgoth, the oath that drove them and the sorrows of Fëanor's house until the Silmarils were recovered and the world broken.\n\nChristopher Tolkien edited the work from his father's manuscripts and published it in 1977, after The Lord of the Rings had already placed its ruins and songs in Middle-earth. It also supplies the accounts of the Rings of Power and the Second Age that lie behind the novel's Appendices. Its narration is a compiled tradition with different voices and degrees of certainty, not a single smooth chronicle.",
      sources: [
        {
          slug: "the-silmarillion"
        },
        {
          slug: "wikipedia-lotr"
        },
        {
          slug: "wikipedia-middle-earth"
        }
      ]
    }
  ],
  sources: [
    {
      slug: "the-hobbit",
      title: "The Hobbit, or There and Back Again",
      author: "J. R. R. Tolkien",
      kind: "PRIMARY",
      year: "1937",
      publisher: "George Allen & Unwin",
      note: "First published in 1937; the second edition of 1951 revised the account of Bilbo's finding of the Ring."
    },
    {
      slug: "the-lord-of-the-rings",
      title: "The Lord of the Rings",
      author: "J. R. R. Tolkien",
      kind: "PRIMARY",
      year: "1954–1955",
      publisher: "George Allen & Unwin",
      note: "Three volumes (1954, 1954, 1955). The Appendices supply the chronologies, royal lines and later events used in this volume."
    },
    {
      slug: "the-silmarillion",
      title: "The Silmarillion",
      author: "J. R. R. Tolkien, edited by Christopher Tolkien",
      kind: "PRIMARY",
      year: "1977",
      publisher: "George Allen & Unwin",
      note: "Posthumous collection of the First Age legends and the accounts of the Rings of Power and the Second Age."
    },
    {
      slug: "wikipedia-lotr",
      title: "The Lord of the Rings",
      kind: "REFERENCE",
      url: "https://en.wikipedia.org/wiki/The_Lord_of_the_Rings",
      note: "Publication history, structure and critical reception of the three volumes.",
      author: "Wikipedia contributors",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "wikipedia-middle-earth",
      title: "Middle-earth",
      kind: "REFERENCE",
      url: "https://en.wikipedia.org/wiki/Middle-earth",
      note: "Overview of the setting, its ages and its peoples.",
      author: "Wikipedia contributors",
      year: "2026",
      publisher: "Wikimedia Foundation"
    },
    {
      slug: "marquette-tolkien-collection",
      title: "J.R.R. Tolkien Collection, Raynor Memorial Libraries",
      author: "Marquette University",
      kind: "REFERENCE",
      url: "https://www.marquette.edu/library/archives/tolkien.php",
      note: "Archival collection of Tolkien's manuscripts, including drafts of The Hobbit and The Lord of the Rings.",
      year: "2026",
      publisher: "Raynor Memorial Libraries"
    }
  ],
  relationships: [
    {
      fromType: "CHARACTER",
      fromSlug: "samwise-gamgee",
      toType: "CHARACTER",
      toSlug: "frodo-baggins",
      kind: "ALLEGIANCE",
      label: "Companion and gardener",
      description: "Served Frodo at Bag End, followed him to Orodruin, and carried him up the last slopes of the mountain."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gandalf",
      toType: "CHARACTER",
      toSlug: "frodo-baggins",
      kind: "GUIDANCE",
      label: "Guide",
      description: "Set Frodo on the road from the Shire in TA 3018 and stayed with the quest until the Balrog took him in Moria."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gandalf",
      toType: "CHARACTER",
      toSlug: "sauron",
      kind: "CONFLICT",
      label: "Opponent",
      description: "Gandalf was sent to Middle-earth to oppose Sauron; he entered Dol Guldur in TA 2850 and found the Necromancer to be the Dark Lord."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "CHARACTER",
      toSlug: "gollum",
      kind: "OTHER",
      label: "Pity",
      description: "Frodo checked Sam's anger in the Emyn Muil and spared Gollum, a mercy that kept his guide alive."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gollum",
      toType: "CHARACTER",
      toSlug: "frodo-baggins",
      kind: "GUIDANCE",
      label: "Sworn guide",
      description: "Swore on the Ring to serve Frodo and led him through the Dead Marshes to the Black Gate, and later to Shelob."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "boromir",
      toType: "CHARACTER",
      toSlug: "frodo-baggins",
      kind: "CONFLICT",
      label: "Attempted Ring-taker",
      description: "At Amon Hen he tried to seize the Ring from Frodo, then died defending Merry and Pippin from the Uruk-hai."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "aragorn",
      toType: "CHARACTER",
      toSlug: "boromir",
      kind: "CONFLICT",
      label: "Rivalry over Gondor",
      description: "Boromir doubted the northern heir's claim to Gondor, and the two argued over the Ring and the kingdom at Rivendell."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "elrond",
      toType: "CHARACTER",
      toSlug: "aragorn",
      kind: "KINSHIP",
      label: "Foster-father",
      description: "Elrond fostered Aragorn in Rivendell under the name Estel and gave him his daughter Arwen in marriage."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eowyn",
      toType: "CHARACTER",
      toSlug: "aragorn",
      kind: "ROMANCE",
      label: "Unreturned love",
      description: "Éowyn loved Aragorn and asked to ride with him; he refused her, having given his love to Arwen."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "ARTIFACT",
      toSlug: "the-one-ring",
      kind: "OTHER",
      label: "Ring-bearer",
      description: "Carried the Ring from Bag End to Orodruin, mostly without wearing it, and claimed it only at the Cracks of Doom."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "samwise-gamgee",
      toType: "ARTIFACT",
      toSlug: "the-one-ring",
      kind: "OTHER",
      label: "Brief bearer",
      description: "Bore the Ring after Shelob's attack and carried it into the Tower of Cirith Ungol until he found Frodo."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gollum",
      toType: "ARTIFACT",
      toSlug: "the-one-ring",
      kind: "OTHER",
      label: "Long possession",
      description: "Kept the Ring in caves under the Misty Mountains for close to five hundred years, and came to treat it as his own."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sauron",
      toType: "ARTIFACT",
      toSlug: "the-one-ring",
      kind: "OTHER",
      label: "Maker",
      description: "Forged the Ring in Orodruin about SA 1600 and put a great part of his own power into it."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "aragorn",
      toType: "ARTIFACT",
      toSlug: "narsil",
      kind: "OTHER",
      label: "Heir and restorer",
      description: "As Isildur's heir, he had the shards reforged at Rivendell in TA 3018 and bore the sword as Andúril."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "elrond",
      toType: "ARTIFACT",
      toSlug: "narsil",
      kind: "OTHER",
      label: "Keeper of the shards",
      description: "Kept the broken sword of Elendil at Rivendell until it was reforged for Aragorn in TA 3018."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "LOCATION",
      toSlug: "the-shire",
      kind: "ORIGIN",
      label: "Hobbit of the Shire",
      description: "Belonged to the Shire by birth and inheritance, and left Bag End in TA 3018 to save it."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "LOCATION",
      toSlug: "hobbiton",
      kind: "RESIDENCE",
      label: "Keeper of Bag End",
      description: "Lived at Bag End in Hobbiton from TA 3001, inheriting the hole and its garden from Bilbo."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gandalf",
      toType: "LOCATION",
      toSlug: "isengard",
      kind: "OTHER",
      label: "Prisoner in Orthanc",
      description: "Held prisoner atop Orthanc by Saruman in TA 3018 and carried out by Gwaihir before the Fellowship left Rivendell."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sauron",
      toType: "LOCATION",
      toSlug: "barad-dur",
      kind: "RESIDENCE",
      label: "Dark Lord's seat",
      description: "Raised the Dark Tower in the Second Age and rebuilt it after his return to Mordor in TA 2942."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sauron",
      toType: "LOCATION",
      toSlug: "mordor",
      kind: "RESIDENCE",
      label: "Realm of the Dark Lord",
      description: "Made Mordor his seat about SA 1000 and ruled it from behind the Ephel Dúath until TA 3019."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "galadriel",
      toType: "LOCATION",
      toSlug: "lothlorien",
      kind: "RESIDENCE",
      label: "Lady of the Golden Wood",
      description: "Ruled the Golden Wood with Celeborn, and her ring Nenya kept the realm apart from the wear of years."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "elrond",
      toType: "LOCATION",
      toSlug: "rivendell",
      kind: "RESIDENCE",
      label: "Master of Rivendell",
      description: "Established Rivendell in SA 1697 and kept it as a house of refuge and memory through the Third Age."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eowyn",
      toType: "LOCATION",
      toSlug: "edoras",
      kind: "RESIDENCE",
      label: "Lady of Meduseld",
      description: "Grew up in Meduseld after her parents' deaths and tended Théoden there while Gríma spoke in his ear."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "eowyn",
      toType: "LOCATION",
      toSlug: "rohan",
      kind: "ORIGIN",
      label: "Shield-maiden of Rohan",
      description: "Daughter of Éomund and Théodwyn and sister of Éomer; she rode with the Rohirrim to the Pelennor as Dernhelm."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "aragorn",
      toType: "LOCATION",
      toSlug: "gondor",
      kind: "SUCCESSION",
      label: "King Elessar",
      description: "Isildur's heir was crowned King Elessar in TA 3019 and ruled Gondor and Arnor until Fo.A. 120."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "boromir",
      toType: "LOCATION",
      toSlug: "gondor",
      kind: "ORIGIN",
      label: "Captain of the White Tower",
      description: "Elder son of Denethor II and Captain of the White Tower, a commander in Gondor's wars against Mordor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "aragorn",
      toType: "LOCATION",
      toSlug: "minas-tirith",
      kind: "RESIDENCE",
      label: "King's city",
      description: "Crowned in Minas Tirith in TA 3019, he made the city the capital of the Reunited Kingdom."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gandalf",
      toType: "FACTION",
      toSlug: "the-istari",
      kind: "ALLEGIANCE",
      label: "Member",
      description: "One of the five Maiar sent from Valinor about TA 1000, and the one who remained true to the mission."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "FACTION",
      toSlug: "fellowship-of-the-ring",
      kind: "ALLEGIANCE",
      label: "Ring-bearer of the company",
      description: "Named Ring-bearer when the Fellowship was chosen at the Council of Elrond."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "samwise-gamgee",
      toType: "FACTION",
      toSlug: "fellowship-of-the-ring",
      kind: "ALLEGIANCE",
      label: "Companion of the Nine",
      description: "Left Rivendell as one of the nine, having followed Frodo from the Shire."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "aragorn",
      toType: "FACTION",
      toSlug: "fellowship-of-the-ring",
      kind: "ALLEGIANCE",
      label: "Guide and heir",
      description: "Bore Isildur's line in the company and took command of it after Gandalf's fall in Moria."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "boromir",
      toType: "FACTION",
      toSlug: "fellowship-of-the-ring",
      kind: "ALLEGIANCE",
      label: "Member",
      description: "Came from Gondor to Rivendell and joined the company as one of its two Men."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gollum",
      toType: "FACTION",
      toSlug: "fellowship-of-the-ring",
      kind: "CONFLICT",
      label: "Tailing the company",
      description: "Followed the company from Moria through Lothlórien and down the Anduin, watching for a chance to take the Ring."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "galadriel",
      toType: "FACTION",
      toSlug: "elves-of-lothlorien",
      kind: "ALLEGIANCE",
      label: "Lady and ruler",
      description: "Ruled the Galadhrim with Celeborn and kept Nenya in secret among them."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sauron",
      toType: "FACTION",
      toSlug: "armies-of-mordor",
      kind: "ALLEGIANCE",
      label: "Dark Lord of the armies",
      description: "Directed Mordor's armies through the Witch-king and his other lieutenants, and never led them in the field himself."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sauron",
      toType: "EVENT",
      toSlug: "forging-of-the-one-ring",
      kind: "EVENT_PARTICIPATION",
      label: "Maker at Orodruin",
      description: "Made the Ring in the fire of Orodruin and bound its power to the other Rings."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "sauron",
      toType: "EVENT",
      toSlug: "defeat-of-sauron",
      kind: "EVENT_PARTICIPATION",
      label: "Overthrown",
      description: "Was overthrown by the Last Alliance; Isildur cut the Ring from his hand and his spirit fled."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "elrond",
      toType: "EVENT",
      toSlug: "council-of-elrond",
      kind: "EVENT_PARTICIPATION",
      label: "Convener",
      description: "Convened the Council in Rivendell in TA 3018 and presided over the debate on the Ring."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "EVENT",
      toSlug: "council-of-elrond",
      kind: "EVENT_PARTICIPATION",
      label: "Summoned Ring-bearer",
      description: "Came to Rivendell with Gandalf, told what had happened to the Ring, and offered to take it to Mordor."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "EVENT",
      toSlug: "destruction-of-the-ring",
      kind: "EVENT_PARTICIPATION",
      label: "Bearer at the Cracks of Doom",
      description: "Brought the Ring to the Cracks of Doom and claimed it there; its destruction came through Gollum's fall."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gollum",
      toType: "EVENT",
      toSlug: "destruction-of-the-ring",
      kind: "EVENT_PARTICIPATION",
      label: "Final bearer",
      description: "Bit the Ring from Frodo's hand at the Cracks of Doom and fell into the fire with it."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "the-one-ring",
      toType: "EVENT",
      toSlug: "destruction-of-the-ring",
      kind: "EVENT_PARTICIPATION",
      label: "Unmade in Orodruin",
      description: "Was unmade in the fire where it had been forged, and Sauron's power broke with it."
    },
    {
      fromType: "ARTIFACT",
      fromSlug: "the-one-ring",
      toType: "CHARACTER",
      toSlug: "sauron",
      kind: "OTHER",
      label: "Bound to its maker",
      description: "Its fate was bound to its maker: while it endured, Sauron could not be wholly destroyed; when it was unmade, his power ended."
    },
    {
      fromType: "STORY",
      fromSlug: "the-hobbit",
      toType: "EVENT",
      toSlug: "bilbo-finds-the-ring",
      kind: "OTHER",
      label: "Recounted in",
      description: "The Hobbit tells how Bilbo found the Ring in a tunnel under the Misty Mountains in TA 2941."
    },
    {
      fromType: "STORY",
      fromSlug: "the-lord-of-the-rings",
      toType: "EVENT",
      toSlug: "destruction-of-the-ring",
      kind: "OTHER",
      label: "Culminates in",
      description: "The three volumes move from the Shire to Orodruin and end with the Ring's destruction and the departure of the Ring-bearers."
    },
    {
      fromType: "CHARACTER",
      fromSlug: "gollum",
      toType: "SPECIES",
      toSlug: "hobbits",
      kind: "ORIGIN",
      label: "Stoor of the River-folk",
      description: "Sméagol was a Stoor, one of the three Hobbit kinds, before the Ring stretched his life for five centuries."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "war-of-wrath",
      toType: "ERA",
      toSlug: "first-age",
      kind: "OTHER",
      label: "Belongs to the First Age",
      description: "The war ends the First Age in the annals of the Eldar."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "forging-of-the-one-ring",
      toType: "ERA",
      toSlug: "second-age",
      kind: "OTHER",
      label: "Made in the Second Age",
      description: "Sauron forges the One Ring in Orodruin during the Second Age."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "destruction-of-the-ring",
      toType: "ERA",
      toSlug: "third-age",
      kind: "OTHER",
      label: "Closes the Third Age",
      description: "The Ring's unmaking ends the age that began with its forging."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "EVENT",
      fromSlug: "death-of-aragorn",
      toType: "ERA",
      toSlug: "fourth-age",
      kind: "OTHER",
      label: "An event of the Fourth Age",
      description: "Aragorn's death is placed in the first century of the Fourth Age."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "elrond",
      toType: "SPECIES",
      toSlug: "elves",
      kind: "ORIGIN",
      label: "Chose the fate of the Eldar",
      description: "Half-elven by birth, Elrond chose the Elves and remained in Middle-earth through the Third Age."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "galadriel",
      toType: "ARTIFACT",
      toSlug: "three-rings",
      kind: "ALLEGIANCE",
      label: "Bears Nenya",
      description: "Galadriel keeps Nenya, the Ring of Adamant and the ring of water, in Lothlórien."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "elrond",
      toType: "ARTIFACT",
      toSlug: "three-rings",
      kind: "ALLEGIANCE",
      label: "Bears Vilya",
      description: "Elrond carries Vilya, the mightiest of the Three, in Rivendell."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "gandalf",
      toType: "ARTIFACT",
      toSlug: "three-rings",
      kind: "ALLEGIANCE",
      label: "Bears Narya",
      description: "Círdan gives Narya, the ring of fire, to Gandalf when the Istari arrive in Middle-earth."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "ARTIFACT",
      toSlug: "mithril-coat",
      kind: "OTHER",
      label: "Carries the mithril-coat",
      description: "Frodo wears Bilbo's mail shirt through Moria and into Mordor, where it saves him from a spear-thrust."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "ARTIFACT",
      toSlug: "sting",
      kind: "OTHER",
      label: "Carries Sting",
      description: "Frodo bears the short sword Bilbo found in the troll-hoard and named in Mirkwood."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "sauron",
      toType: "ARTIFACT",
      toSlug: "palantiri",
      kind: "ALLEGIANCE",
      label: "Uses the Ithil-stone",
      description: "Sauron holds the Stone of Minas Ithil and bends the other stones to his will."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "galadriel",
      toType: "ARTIFACT",
      toSlug: "phial-of-galadriel",
      kind: "OTHER",
      label: "Gives the phial to Frodo",
      description: "Galadriel fills the phial with the light of Eärendil's star and gives it to Frodo at the Company's departure."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "ARTIFACT",
      toSlug: "phial-of-galadriel",
      kind: "OTHER",
      label: "Carries the Phial of Galadriel",
      description: "The phial lights Frodo's way through Shelob's tunnel and into the tower of Cirith Ungol."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "ARTIFACT",
      fromSlug: "mithril-coat",
      toType: "SPECIES",
      toSlug: "dwarves",
      kind: "ORIGIN",
      label: "Forged by the Dwarves",
      description: "Made in Moria from mithril for a dwarf prince and recovered from Smaug's hoard."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "SPECIES",
      fromSlug: "ents",
      toType: "LOCATION",
      toSlug: "isengard",
      kind: "CONFLICT",
      label: "Stormed Isengard",
      description: "Treebeard's Ents pull down the walls of Orthanc and drown the pits where Saruman's war was made."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "FACTION",
      fromSlug: "armies-of-mordor",
      toType: "SPECIES",
      toSlug: "orcs",
      kind: "ALLEGIANCE",
      label: "Fills the ranks",
      description: "Orc and Uruk soldiers make up the greater part of Sauron's armies."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "eowyn",
      toType: "EVENT",
      toSlug: "battle-of-the-pelennor",
      kind: "EVENT_PARTICIPATION",
      label: "Felled the Witch-king",
      description: "Disguised as Dernhelm, Éowyn fights the Witch-king on the Pelennor with Merry beside her."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "frodo-baggins",
      toType: "EVENT",
      toSlug: "departure-from-the-grey-havens",
      kind: "EVENT_PARTICIPATION",
      label: "Sails West",
      description: "Frodo leaves Middle-earth from the Grey Havens with Bilbo, Gandalf, Elrond and Galadriel."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "CHARACTER",
      fromSlug: "aragorn",
      toType: "EVENT",
      toSlug: "death-of-aragorn",
      kind: "EVENT_PARTICIPATION",
      label: "Passes at Minas Tirith",
      description: "After 120 years as King Elessar, Aragorn yields his life and is laid in the Hallows of the Dead."
    },
    {
      certainty: "ESTABLISHED",
      fromType: "STORY",
      fromSlug: "the-silmarillion",
      toType: "EVENT",
      toSlug: "war-of-wrath",
      kind: "OTHER",
      label: "Narrates the War of Wrath",
      description: "The Silmarillion's closing chapters tell how the Valar overthrew Morgoth and broke Beleriand."
    },
    {
      fromType: "EVENT",
      fromSlug: "downfall-of-numenor",
      toType: "ERA",
      toSlug: "second-age",
      kind: "OTHER",
      label: "Catastrophe of the Second Age",
      description: "The drowning of Númenor and the escape of Elendil reshape Middle-earth at the end of the Second Age.",
      certainty: "ESTABLISHED"
    }
  ]
};
