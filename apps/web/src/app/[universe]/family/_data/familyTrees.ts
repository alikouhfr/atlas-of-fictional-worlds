import type { UniverseFamily } from "../_types/family";

export const familyTreesByUniverse: Record<string, UniverseFamily> = {
  lotr: {
    intro:
      "Descent in Middle-earth is recorded across ages and two kindreds. These stemmata trace the half-elven line from Doriath to the Reunited Kingdom, and the hobbit families of Bag End, where adoption mattered as much as blood.",
    trees: [
      {
        id: "line-of-luthien",
        kicker: "Stemma I",
        title: "From Lúthien to Eldarion",
        blurb:
          "The half-elven line joins Elf, Maia and Man. Elrond and Elros choose opposite fates, and through Arwen the thread passes into the royal house of Gondor and Arnor. Names and descents follow the Appendices and The Silmarillion.",
        persons: [
          { id: "thingol", name: "Elu Thingol", role: "King of Doriath", note: "Lord of the Sindar of Beleriand; Melian's husband and Lúthien's father. He set the Silmaril in the Nauglamir, and the oath around it brought ruin on Doriath." },
          { id: "melian", name: "Melian", role: "Maia of Valinor", note: "A Maia who took an Elven body and veiled Doriath in a mist of enchantment. Her daughter Lúthien inherited the power of song." },
          { id: "luthien", name: "Lúthien Tinúviel", role: "Princess of Doriath", note: "Loved Beren, walked into Angband and sang before Morgoth's throne. Her song moved Mandos himself, and she chose mortality for Beren's sake." },
          { id: "beren", name: "Beren", role: "Man of Bëor", note: "Outlaw and mortal man who bargained with Thingol for Lúthien's hand. He cut a Silmaril from Morgoth's crown." },
          { id: "dior", name: "Dior Aranel", role: "Heir of Thingol", note: "Son of Lúthien and Beren, raised in Ossiriand. He wore the Silmaril in Doriath and died in its second sack." },
          { id: "nimloth", name: "Nimloth", role: "Elf of Doriath", note: "Dior's wife; died at the sack of Menegroth. Their sons' fate passed out of the record." },
          { id: "elured", name: "Eluréd", role: "Prince of Doriath", note: "Twin son of Dior and Nimloth. Carried off and left in the snow after Doriath fell; no later deed is recorded." },
          { id: "elurin", name: "Elurín", role: "Prince of Doriath", note: "Twin son of Dior and Nimloth. Left to die with his brother; the poems keep their names." },
          { id: "elwing", name: "Elwing", role: "Lady of the Havens", note: "Daughter of Dior, given asylum at the Mouths of Sirion. She leapt into the sea with the Silmaril on her breast, and Ulmo bore her to Eärendil." },
          { id: "earendil", name: "Eärendil", role: "Mariner", note: "Son of Tuor and Idril. Sailed to Valinor with the Silmaril and pleaded before the Valar; he still crosses the sky as the Evening Star." },
          { id: "elros", name: "Elros Tar-Minyatur", role: "First King of Númenor", note: "Chose the fate of Men and lived five hundred years. His descendants include the Kings of Númenor and the line of Elendil." },
          { id: "elrond", name: "Elrond", role: "Master of Rivendell", href: "/lotr/people/elrond", emphasis: true, note: "Chose the fate of the Eldar. Founded Imladris in the Second Age, kept Vilya and raised Aragorn in secret as Estel. He remained in Middle-earth while his children chose their own paths." },
          { id: "celebrian", name: "Celebrían", role: "Lady of Rivendell", note: "Daughter of Celeborn and Galadriel. Married Elrond and bore the twins and Arwen; after torment by Orcs she sailed across the Sea." },
          { id: "elladan", name: "Elladan", role: "Son of Elrond", note: "One of the twin sons of Elrond and Celebrían, born in TA 130. He and his brother hunted the Orcs who harmed their mother and later rode with the Grey Company to Aragorn in the War of the Ring." },
          { id: "elrohir", name: "Elrohir", role: "Son of Elrond", note: "Twin of Elladan. He rode north with the Rangers and the Grey Company, fought at Pelargir and before the Black Gate, and remained in Rivendell until Elrond sailed West." },
          { id: "arwen", name: "Arwen Undómiel", role: "Evenstar of her people", note: "Lady of Rivendell who chose mortality for Aragorn. Her choice bound her to the fate of the kings of Men." },
          { id: "aragorn", name: "Aragorn", role: "King Elessar", href: "/lotr/people/aragorn", emphasis: true, note: "Heir of Isildur through the Chieftains of the Dúnedain. Crowned at Minas Tirith after the War of the Ring and ruled the Reunited Kingdom until Fo.A. 120." },
          { id: "eldarion", name: "Eldarion", role: "Heir of the Reunited Kingdom", note: "Son of Aragorn and Arwen, named in Appendix A as the heir of the crown after Elessar's death." }
        ],
        unions: [
          { id: "u-thingol", partners: ["thingol", "melian"], children: ["luthien"] },
          { id: "u-luthien", partners: ["luthien", "beren"], children: ["dior"] },
          { id: "u-dior", partners: ["dior", "nimloth"], children: ["elured", "elurin", "elwing"] },
          { id: "u-elwing", partners: ["elwing", "earendil"], children: ["elros", "elrond"] },
          { id: "u-elrond", partners: ["elrond", "celebrian"], children: ["elladan", "elrohir", "arwen"] },
          { id: "u-arwen", partners: ["arwen", "aragorn"], children: ["eldarion"], label: "m. TA 3019" }
        ],
        footnote:
          "The line is not a single-surname pedigree: Lúthien is Elf and Maia, Beren is Man, and later unions carry all three strains. Elros is shown as Elrond's brother and as the ancestor of the Dúnedain, not as one of their kings."
      },
      {
        id: "bag-end",
        kicker: "Stemma II",
        title: "The Bagginses of Bag End",
        blurb:
          "Frodo was born of Drogo Baggins and Primula Brandybuck, and survived his parents when their boat went down on the Baranduin. Bilbo was his kinsman and guardian, not his father; the estate at Bag End passed by adoption and inheritance.",
        persons: [
          { id: "old-took", name: "The Old Took", role: "Thain of the Shire", note: "Gerontius Took, the famous Thain who lived to be a hundred and thirty and outlasted most of his generation." },
          { id: "adamanta", name: "Adamanta Chubb", role: "Wife of the Old Took", note: "Mother of twelve children, among them Belladonna." },
          { id: "belladonna", name: "Belladonna Took", role: "Daughter of the Old Took", note: "Married Bungo Baggins and brought the adventurous Took strain into Bag End." },
          { id: "bungo", name: "Bungo Baggins", role: "of Bag End", note: "Belladonna's husband. He tunnelled and built the most comfortable hole in the Hill, which became Bag End." },
          { id: "bilbo", name: "Bilbo Baggins", role: "Ring-finder · of Bag End", emphasis: true, note: "Found the Ring in Gollum's cave in TA 2941 and carried it to Rivendell. He took the orphaned Frodo into Bag End and named him his heir before leaving the Shire in TA 3021." },
          { id: "drogo", name: "Drogo Baggins", role: "Frodo's father", note: "Bilbo's cousin. Drowned with Primula in a boating accident on the Baranduin in TA 2980." },
          { id: "primula", name: "Primula Brandybuck", role: "Frodo's mother", note: "Daughter of Mirabella Took and a Brandybuck. Drowned with her husband when Frodo was young." },
          { id: "frodo", name: "Frodo Baggins", role: "Ring-bearer", href: "/lotr/people/frodo-baggins", emphasis: true, note: "Son of Drogo and Primula, raised at Bag End by Bilbo. He carried the Ring to Mount Doom and sailed West with Bilbo from the Grey Havens." }
        ],
        unions: [
          { id: "u-took", partners: ["old-took", "adamanta"], children: ["belladonna"] },
          { id: "u-baggins", partners: ["bungo", "belladonna"], children: ["bilbo"] },
          { id: "u-drogo", partners: ["drogo", "primula"], children: ["frodo"] }
        ],
        guardians: [{ id: "g-bilbo-frodo", from: "bilbo", to: "frodo", label: "named heir" }],
        footnote:
          "The dotted link marks inheritance and guardianship, not parentage: Bilbo took Frodo into Bag End after Drogo and Primula died and named him heir. Only one of the Old Took's twelve children is shown."
      }
    ]
  },
  asoiaf: {
    intro:
      "Three great houses carry the events of A Game of Thrones and its sequels. Marriages here are treaties, inheritance is louder than blood, and several of the children recorded under one house were fathered by another. Dates use the reckoning of AC in the novels.",
    trees: [
      {
        id: "house-stark",
        kicker: "Stemma I",
        title: "House Stark of Winterfell",
        blurb:
          "The Kings of Winter became Lords of Winterfell after the defeat of Torrhen Stark by Aegon the Conqueror. Rickard's children scattered in the events of 298 AC, and the northern inheritance passed, and was claimed, in ways the novels follow with care.",
        persons: [
          { id: "rickard", name: "Rickard Stark", role: "Lord of Winterfell", note: "Head of the house until he answered Aerys II's summons to King's Landing and was executed with his heir in the throne room." },
          { id: "lyarra", name: "Lyarra Stark", role: "Lady of Winterfell", note: "Rickard's wife, of the mountain Starks of the northern hills. She died before the events of the novels." },
          { id: "brandon", name: "Brandon Stark", role: "Heir to Winterfell", note: "Eldest son. Strangled himself against the chain of the throne room in his efforts to reach his father." },
          { id: "eddard", name: "Eddard Stark", role: "Lord of Winterfell · Warden", href: "/asoiaf/people/eddard-stark", emphasis: true, note: "Second son, quiet and dutiful. Served as Hand of the King, uncovered a plot against Robert's succession and was executed at the Great Sept of Baelor in 298 AC." },
          { id: "lyanna", name: "Lyanna Stark", role: "Betrothed to Robert Baratheon", note: "Died at a tower in the red mountains of Dorne. Eddard carried her body home and kept the promise he made her, though the published novels leave its terms unresolved." },
          { id: "benjen", name: "Benjen Stark", role: "First Ranger, Night's Watch", note: "Youngest brother. Took the black after the rebellion and vanished on a ranging beyond the Wall." },
          { id: "catelyn", name: "Catelyn Stark", role: "Lady of Winterfell", note: "Born a Tully of Riverrun. Her alliance with Hoster Tully and Jon Arryn delivered the Riverlands and the Vale to Robert's cause during the rebellion." },
          { id: "robb", name: "Robb Stark", role: "King in the North", note: "Eldest son. Brought the northern host south and was hailed King in the North after Eddard's death; married Jeyne Westerling of the Crag." },
          { id: "sansa", name: "Sansa Stark", role: "Betrothed to Joffrey", note: "Eldest daughter. Held in King's Landing after her father's fall, then married to Tyrion Lannister against her will." },
          { id: "arya", name: "Arya Stark", role: "A girl of the north", href: "/asoiaf/people/arya-stark", emphasis: true, note: "Younger daughter. Escaped King's Landing with the help of Yoren of the Night's Watch and travelled the Riverlands under several names before reaching Braavos." },
          { id: "bran", name: "Brandon Stark", role: "Heir to Winterfell", note: "Second son. Crippled by a fall from a tower at Winterfell and carried north beyond the Wall." },
          { id: "rickon", name: "Rickon Stark", role: "Youngest child", note: "Sent into hiding with the wildling woman Osha as the north fell. His claim remains a stake in the northern succession." }
        ],
        unions: [
          { id: "u-rickard", partners: ["rickard", "lyarra"], children: ["brandon", "eddard", "lyanna", "benjen"] },
          { id: "u-eddard", partners: ["eddard", "catelyn"], children: ["robb", "sansa", "arya", "bran", "rickon"] }
        ],
        footnote:
          "Jon Snow is Eddard's acknowledged son by a mother the published novels leave unrecorded. He is therefore not shown here as a child of Catelyn. Names follow the A Song of Ice and Fire novels, not the television adaptation."
      },
      {
        id: "house-lannister",
        kicker: "Stemma II",
        title: "House Lannister of Casterly Rock",
        blurb:
          "Tywin's marriage into his own cousin's line produced the three children who carry the house's fortunes. Cersei's royal marriage was the alliance that ended Robert's Rebellion, and the children recorded under his name have another father in the narrative.",
        persons: [
          { id: "tywin", name: "Tywin Lannister", role: "Lord of Casterly Rock", emphasis: true, note: "Restored the dignity of house Lannister after his father's weak rule. Named the realm's Hand under Aerys II, then destroyed the Targaryen dynasty at the Sack of King's Landing in 283 AC." },
          { id: "joanna", name: "Joanna Lannister", role: "Lady of Casterly Rock", note: "Tywin's cousin and wife, remembered for her wit and her hold on his affection. Died giving birth to Tyrion." },
          { id: "cersei", name: "Cersei Lannister", role: "Queen Regent", href: "/asoiaf/people/cersei-lannister", emphasis: true, note: "Twin of Jaime. Married Robert Baratheon in 284 AC as part of the peace after the rebellion; her children by Jaime are the private truth behind the royal line." },
          { id: "jaime", name: "Jaime Lannister", role: "Kingslayer · Lord Commander", href: "/asoiaf/people/jaime-lannister", note: "Twin of Cersei and heir presumptive of the Westerlands. Killed Aerys II in the sack; later served in Robert's Kingsguard until his capture in the Riverlands." },
          { id: "tyrion", name: "Tyrion Lannister", role: "Acting Hand of the King", href: "/asoiaf/people/tyrion-lannister", emphasis: true, note: "Eldest surviving son and a dwarf, despised by Tywin and Cersei. Served as acting Hand in 298 AC and was accused of Joffrey's murder." },
          { id: "robert", name: "Robert Baratheon", role: "King of the Seven Kingdoms", note: "Won the throne in 283 AC after the Trident. Married Cersei to buy the Lannisters' support, mourned Lyanna Stark for the rest of his reign and died hunting in 298 AC." },
          { id: "joffrey", name: "Joffrey Baratheon", role: "King of the Seven Kingdoms", note: "Recorded as Robert's heir and Cersei's eldest. His temperament cleared the path for the war of the five kings; his parentage by Jaime is established in the novels." },
          { id: "myrcella", name: "Myrcella Baratheon", role: "Princess", note: "Daughter of Cersei and Jaime, shown as Robert's only daughter. Sent to Dorne as part of an alliance and wounded there." },
          { id: "tommen", name: "Tommen Baratheon", role: "Prince", note: "Youngest child of Cersei and Jaime, second in line before his brother's death." }
        ],
        unions: [
          { id: "u-tywin", partners: ["tywin", "joanna"], children: ["cersei", "jaime", "tyrion"] },
          { id: "u-cersei", partners: ["cersei", "robert"], children: ["joffrey", "myrcella", "tommen"], label: "m. 284 AC" }
        ],
        footnote:
          "Joffrey, Myrcella and Tommen are set under the Cersei and Robert union because that marriage is how the realm recorded them. The novels establish that Jaime is their biological father."
      },
      {
        id: "house-targaryen",
        kicker: "Stemma III",
        title: "The last Targaryen kings",
        blurb:
          "Aerys II and Rhaella were brother and sister, as House Targaryen wed brother to sister to keep the dragon's blood. Their children survived the fall of the dynasty, and Rhaegar's line by Elia of Dorne ended at the Sack of King's Landing, or so the realm was told.",
        persons: [
          { id: "aerys", name: "Aerys II Targaryen", role: "King of the Seven Kingdoms", note: "Became the Mad King. His burning of Rickard Stark and killing of Brandon lit the fuse of Robert's Rebellion; killed by Jaime Lannister in 283 AC." },
          { id: "rhaella", name: "Rhaella Targaryen", role: "Queen", note: "Aerys's sister and wife. Died on Dragonstone giving birth to Daenerys as storms wrecked the Targaryen fleet." },
          { id: "rhaegar", name: "Rhaegar Targaryen", role: "Prince of Dragonstone", note: "A melancholic musician and able commander. Crowned Lyanna Stark queen of love and beauty at Harrenhal and later disappeared with her; died at the Trident in 283 AC." },
          { id: "viserys", name: "Viserys Targaryen", role: "The Beggar King", note: "Third child of Aerys and Rhaella; fled to Essos, sold his sister in marriage to Khal Drogo and was killed by molten gold in Vaes Dothrak." },
          { id: "daenerys", name: "Daenerys Targaryen", role: "Mother of Dragons", href: "/asoiaf/people/daenerys-targaryen", emphasis: true, note: "Born on Dragonstone during the storm that destroyed the Targaryen fleet. Married Khal Drogo, hatched three dragons on his funeral pyre and ruled in Slaver's Bay by the close of the published novels." },
          { id: "elia", name: "Elia Martell", role: "Princess of Dorne", note: "Rhaegar's wife, sister to Oberyn and Doran Martell. Killed in the Sack of King's Landing with her children." },
          { id: "rhaenys", name: "Rhaenys Targaryen", role: "Daughter of Rhaegar", note: "Killed in the Sack of King's Landing in 283 AC." },
          { id: "aegon", name: "Aegon Targaryen", role: "Son of Rhaegar", note: "Infant son of Rhaegar and Elia, reported killed in the sack. The published novels leave the identity of the boy called Aegon in A Dance with Dragons open." }
        ],
        unions: [
          { id: "u-aerys", partners: ["aerys", "rhaella"], children: ["rhaegar", "viserys", "daenerys"] },
          { id: "u-rhaegar", partners: ["rhaegar", "elia"], children: ["rhaenys", "aegon"] }
        ],
        footnote:
          "Aerys and Rhaella shared both parents, Jaehaerys II and Shaera, though that generation is not shown. Rhaegar's children by Elia are the two recorded in the novels; his relationship with Lyanna Stark and its consequences are left unresolved in the published text."
      }
    ]
  },
  "harry-potter": {
    intro:
      "These trees use only the seven novels, including the names and births given in the closing chapter. The Weasley household is the largest family in the books; the second stemma follows the Potters, the Evanses and the Dursleys into the next generation. The third follows the Black family through its three sisters, the fourth traces the Gaunt line to Voldemort, and the fifth gathers the Dumbledores at Godric's Hollow.",
    trees: [
      {
        id: "weasleys",
        kicker: "Stemma I",
        title: "The Weasley household",
        blurb:
          "Arthur and Molly Weasley raised seven children at the Burrow with little money and considerable noise. Every one of them served in the war against Voldemort, and the family became the nearest thing Harry Potter had to a home.",
        persons: [
          { id: "arthur", name: "Arthur Weasley", role: "Misuse of Muggle Artefacts Office", note: "A gentle and incurious-in-reverse lover of Muggle objects. Fought at the Department of Mysteries and survived the war." },
          { id: "molly", name: "Molly Weasley", role: "Matriarch of the Burrow", emphasis: true, note: "Ran the household and the Order's headquarters at the Burrow. Killed Bellatrix Lestrange in the Great Hall of Hogwarts." },
          { id: "bill", name: "Bill Weasley", role: "Curse-breaker", note: "Eldest son, worked for Gringotts in Egypt. Mauled by Fenrir Greyback in the tower attack and married Fleur Delacour in the summer of 1997; their children are not named in the seven novels." },
          { id: "charlie", name: "Charlie Weasley", role: "Dragon-tamer in Romania", note: "Second son. Worked with dragons abroad and flew north with reinforcements for the Battle of Hogwarts." },
          { id: "percy", name: "Percy Weasley", role: "Ministry official", note: "Third son, ambitious and rule-bound. Broke with his family during the war and returned to fight beside them at Hogwarts." },
          { id: "fred", name: "Fred Weasley", role: "Twin · with George", note: "Co-founded Weasleys' Wizard Wheezes. Killed by a Death Eater's curse in the corridor above the Great Hall." },
          { id: "george", name: "George Weasley", role: "Twin · with Fred", note: "Co-founded the joke shop with Fred. Lost an ear to Severus Snape's curse and lost his twin in the battle." },
          { id: "ron", name: "Ron Weasley", role: "m. Hermione Granger", href: "/harry-potter/people/ron-weasley", emphasis: true, note: "Youngest son. Dumbledore's Deluminator, Gryffindor's keeper and one of the three who carried the search for the Horcruxes; married Hermione Granger after the war." },
          { id: "ginny", name: "Ginny Weasley", role: "m. Harry Potter", note: "Only daughter and a gifted Chaser. Possessed by Tom Riddle's diary in her first year, she recovered and later played for the Holyhead Harpies before marrying Harry Potter." }
        ],
        unions: [{ id: "u-arthur", partners: ["arthur", "molly"], children: ["bill", "charlie", "percy", "fred", "george", "ron", "ginny"] }],
        footnote:
          "Bill married Fleur Delacour, Percy married Audrey, Ron married Hermione Granger and Ginny married Harry Potter. Their children belong to the next generation; the Potter children are set out in the second stemma. Fred's twin sits beside him in life and in the family record."
      },
      {
        id: "potters-evans",
        kicker: "Stemma II",
        title: "The Potters, the Evanses and the Dursleys",
        blurb:
          "Harry's two families barely met while he was a child. Lily Evans married James Potter and was killed with him in Godric's Hollow; her sister Petunia took Harry in and raised him at Privet Drive with her husband and son. The next generation is named only in the closing chapter.",
        persons: [
          { id: "mr-evans", name: "Mr Evans", role: "Lily and Petunia's father", note: "Lily's Muggle father. The novels give his family no first names." },
          { id: "mrs-evans", name: "Mrs Evans", role: "Lily and Petunia's mother", note: "A Muggle who saw Lily's magic with wonder and Petunia's resentment with grief." },
          { id: "petunia", name: "Petunia Dursley", role: "née Evans", note: "Lily's elder sister. Refused to accept Lily's magic and loved her own son with fierce, anxious care." },
          { id: "lily", name: "Lily Potter", role: "née Evans · Muggle-born witch", emphasis: true, note: "Gifted in Charms and Potions, Head Girl at Hogwarts. Her love for Harry gave him a protection Voldemort could not cross; killed in Godric's Hollow on 31 October 1981." },
          { id: "james", name: "James Potter", role: "Prongs", note: "Arrogant in youth, steadier in war. Chaser and co-maker of the Marauder's Map; died shielding Lily and Harry in Godric's Hollow." },
          { id: "vernon", name: "Vernon Dursley", role: "Director of Grunnings", note: "Petunia's husband. A Muggle who detested the strange and forbade any mention of magic in his house." },
          { id: "harry", name: "Harry Potter", role: "The Boy Who Lived", href: "/harry-potter/people/harry-potter", emphasis: true, note: "Only child of James and Lily. Raised at Number Four, Privet Drive by the Dursleys, then Hogwarts; survived the Killing Curse and defeated Voldemort." },
          { id: "dudley", name: "Dudley Dursley", role: "Son of Petunia and Vernon", note: "Grew up spoiled and a bully; confronted Dementors with Harry and left the Dursleys with the rest of the family under Order protection." },
          { id: "ginny", name: "Ginny Potter", role: "née Weasley", note: "Youngest child of Arthur and Molly. Played Quidditch for the Holyhead Harpies and married Harry Potter after the war." },
          { id: "james-sirius", name: "James Sirius Potter", role: "Son of Harry and Ginny", note: "Named for his grandfather and godfather. Known at Hogwarts in the epilogue as a troublesome Gryffindor." },
          { id: "albus-severus", name: "Albus Severus Potter", role: "Son of Harry and Ginny", note: "Sent to Hogwarts in the epilogue and sorted into Slytherin, where he worries about carrying a name." },
          { id: "lily-luna", name: "Lily Luna Potter", role: "Daughter of Harry and Ginny", note: "Youngest child of Harry and Ginny, named for Lily and for Luna Lovegood." }
        ],
        unions: [
          { id: "u-evans", partners: ["mr-evans", "mrs-evans"], children: ["petunia", "lily"] },
          { id: "u-jameslily", partners: ["lily", "james"], children: ["harry"] },
          { id: "u-dursley", partners: ["petunia", "vernon"], children: ["dudley"] },
          { id: "u-harryginny", partners: ["harry", "ginny"], children: ["james-sirius", "albus-severus", "lily-luna"], label: "m. c. 1998" }
        ],
        footnote:
          "James's parents are not named in the seven novels. Lily's parents appear only as Mr and Mrs Evans. The names of Harry and Ginny's children are given in the epilogue of Deathly Hallows; no dates are attached to those births."
      },
      {
        id: "house-of-black",
        kicker: "Stemma III",
        title: "The House of Black",
        blurb:
          "The Blacks prided themselves on pure blood and burned their own off the family tapestry when they married outside it. Walburga and Orion raised Sirius and Regulus; Cygnus and Druella raised three sisters whose lives split the family three ways: Bellatrix to Voldemort, Narcissa to the Malfoys, Andromeda to a Muggle-born. Names and disownings follow the tapestry at 12 Grimmauld Place.",
        persons: [
          { id: "pollux", name: "Pollux Black", role: "Black patriarch", note: "Father of Walburga and Cygnus. The pure-blood line he demanded is written on the tapestry at Grimmauld Place." },
          { id: "irma", name: "Irma Crabbe", role: "Wife of Pollux", note: "A pure-blood marriage arranged for the family; the novels give her name only through the tapestry." },
          { id: "walburga", name: "Walburga Black", role: "née Black · mother of Sirius and Regulus", emphasis: true, note: "Sirius and Regulus's mother. Her portrait still screams from the wall at 12 Grimmauld Place." },
          { id: "orion", name: "Orion Black", role: "Black family patriarch", note: "Walburga's husband and the father of Sirius and Regulus." },
          { id: "sirius", name: "Sirius Black", role: "Disowned heir · Harry's godfather", href: "/harry-potter/people/sirius-black", emphasis: true, note: "He is burned off the tapestry for running away at sixteen, the first Black to choose the other side." },
          { id: "regulus", name: "Regulus Black", role: "R.A.B.", href: "/harry-potter/people/regulus-black", note: "The favoured son and a Death Eater who defected, stole Slytherin's locket and died in the cave." },
          { id: "cygnus", name: "Cygnus Black", role: "Father of the three sisters", note: "Walburga's brother and the proud father of Bellatrix, Andromeda and Narcissa." },
          { id: "druella", name: "Druella Rosier", role: "Wife of Cygnus", note: "A pure-blood Rosier who married into the Black family." },
          { id: "bellatrix", name: "Bellatrix Lestrange", role: "née Black · m. Rodolphus Lestrange", href: "/harry-potter/people/bellatrix-lestrange", note: "Voldemort's most loyal follower; her marriage to Rodolphus is a family arrangement she never pretends to value." },
          { id: "andromeda", name: "Andromeda Tonks", role: "née Black · disowned", note: "She marries the Muggle-born Ted Tonks and is burned off the family tapestry; her daughter is Nymphadora Tonks." },
          { id: "narcissa", name: "Narcissa Malfoy", role: "née Black · m. Lucius Malfoy", href: "/harry-potter/people/narcissa-malfoy", note: "The youngest sister, Draco's mother and the one whose lie to Voldemort saves Harry." },
          { id: "lucius", name: "Lucius Malfoy", role: "Malfoy patriarch", href: "/harry-potter/people/lucius-malfoy", note: "Narcissa's husband, the head of the Malfoy family and a Death Eater." },
          { id: "draco", name: "Draco Malfoy", role: "Malfoy heir", href: "/harry-potter/people/draco-malfoy", emphasis: true, note: "Son of Narcissa and Lucius, born in 1980." },
          { id: "ted", name: "Ted Tonks", role: "Muggle-born husband of Andromeda", note: "Disowned with Andromeda; he is killed on the run in 1997." },
          { id: "tonks", name: "Nymphadora Tonks", role: "Auror · Metamorphmagus", href: "/harry-potter/people/nymphadora-tonks", emphasis: true, note: "Andromeda and Ted's daughter. She marries Remus Lupin in 1997 and dies in the Battle of Hogwarts." },
          { id: "remus", name: "Remus Lupin", role: "Werewolf · Order of the Phoenix", href: "/harry-potter/people/remus-lupin", note: "Tonks's husband and Teddy's father; he dies beside her at Hogwarts in 1998." },
          { id: "teddy", name: "Teddy Lupin", role: "Son of Tonks and Remus", note: "Born in 1998 and raised by his grandmother Andromeda." }
        ],
        unions: [
          { id: "u-pollux", partners: ["pollux", "irma"], children: ["walburga", "cygnus"] },
          { id: "u-walburga", partners: ["walburga", "orion"], children: ["sirius", "regulus"] },
          { id: "u-cygnus", partners: ["cygnus", "druella"], children: ["bellatrix", "andromeda", "narcissa"] },
          { id: "u-andromeda", partners: ["andromeda", "ted"], children: ["tonks"] },
          { id: "u-narcissa", partners: ["narcissa", "lucius"], children: ["draco"] },
          { id: "u-tonks", partners: ["tonks", "remus"], children: ["teddy"], label: "m. 1997" }
        ],
        footnote:
          "The tapestry at 12 Grimmauld Place supplies the names and the disownings. Rodolphus Lestrange, Bellatrix's husband, is not shown; Andromeda is shown with the Muggle-born Ted Tonks she was disowned for marrying. Walburga, Cygnus and their siblings are the children of Pollux and Irma Black, and Tonks is the last Black on the tree before her son."
      },
      {
        id: "gaunts-riddles",
        kicker: "Stemma IV",
        title: "The Gaunt line and the Riddles",
        blurb:
          "The Gaunts claimed descent from Salazar Slytherin and kept nothing of his legacy but a name, a temper and a shack near Little Hangleton. Marvolo's daughter Merope left the family, married the Muggle Tom Riddle Sr by means of a love potion, and died giving birth to the boy who became Lord Voldemort.",
        persons: [
          { id: "marvolo", name: "Marvolo Gaunt", role: "Gaunt patriarch", href: "/harry-potter/people/marvolo-gaunt", note: "A violent old man who clung to the Slytherin bloodline and lived in a rotting shack." },
          { id: "merope", name: "Merope Gaunt", role: "Voldemort's mother", href: "/harry-potter/people/merope-gaunt", emphasis: true, note: "She bewitches Tom Riddle Sr with a love potion, frees him, and dies in the London orphanage on 31 December 1926." },
          { id: "morfin", name: "Morfin Gaunt", role: "Voldemort's uncle", href: "/harry-potter/people/morfin-gaunt", note: "He attacks Tom Riddle Sr and is later framed by his nephew for the Riddle murders." },
          { id: "thomas-riddle", name: "Thomas Riddle", role: "Tom Riddle Sr's father", note: "The wealthy Muggle patriarch of Little Hangleton, killed with his wife in 1943." },
          { id: "mary-riddle", name: "Mary Riddle", role: "Tom Riddle Sr's mother", note: "Killed with her husband and son in the Riddle House in 1943." },
          { id: "tom-riddle-sr", name: "Tom Riddle Sr", role: "Voldemort's father", href: "/harry-potter/people/tom-riddle-sr", note: "The Muggle of Little Hangleton who left Merope when the spell ended and was murdered by their son." },
          { id: "tom-riddle", name: "Tom Marvolo Riddle", role: "Lord Voldemort", href: "/harry-potter/people/voldemort", emphasis: true, note: "Born in the orphanage and raised without his father's name; he takes it and makes it his own." }
        ],
        unions: [
          { id: "u-marvolo", partners: ["marvolo"], children: ["merope", "morfin"], kind: "single", label: "father and children" },
          { id: "u-riddles", partners: ["thomas-riddle", "mary-riddle"], children: ["tom-riddle-sr"] },
          { id: "u-merope", partners: ["merope"], children: ["tom-riddle"], kind: "single", label: "mother and son" }
        ],
        footnote:
          "The Gaunts' descent from Salazar Slytherin is stated in the novels, though the generations between are not named. Merope's mother is never named, and Tom Riddle Sr is shown with his own parents, Thomas and Mary Riddle; Merope's marriage to him is described in the prose and is not drawn as a second union, so that the single line marks the mother and son the novels record."
      },
      {
        id: "dumbledore-family",
        kicker: "Stemma V",
        title: "The Dumbledores of Godric's Hollow",
        blurb:
          "Percival and Kendra Dumbledore raised their three children at Godric's Hollow: Albus, the brilliant eldest; Aberforth, the brother who stayed; and Ariana, the youngest, whose death in 1899 shaped them all. The novel of their childhood is told in Deathly Hallows.",
        persons: [
          { id: "percival", name: "Percival Dumbledore", role: "Father of Albus, Aberforth and Ariana", note: "He attacked the Muggle boys who harmed Ariana and died in Azkaban without revealing why." },
          { id: "kendra", name: "Kendra Dumbledore", role: "Mother of the Dumbledore children", note: "A Muggle-born witch who kept Ariana hidden at Godric's Hollow." },
          { id: "albus", name: "Albus Dumbledore", role: "Headmaster of Hogwarts", href: "/harry-potter/people/albus-dumbledore", emphasis: true, note: "The eldest Dumbledore, whose youth was shaped by his sister's death and his friendship with Grindelwald." },
          { id: "aberforth", name: "Aberforth Dumbledore", role: "Keeper of the Hog's Head", href: "/harry-potter/people/aberforth-dumbledore", note: "The younger brother, who fought with Albus over Ariana and never stopped blaming him." },
          { id: "ariana", name: "Ariana Dumbledore", role: "Youngest Dumbledore sibling", href: "/harry-potter/people/ariana-dumbledore", note: "Harmed by Muggle boys at six, kept hidden afterwards, and killed in the three-way duel of 1899." }
        ],
        unions: [
          { id: "u-percival", partners: ["percival", "kendra"], children: ["albus", "aberforth", "ariana"] }
        ],
        footnote:
          "Percival Dumbledore died in Azkaban after attacking the Muggle boys who harmed Ariana; Kendra was killed when Ariana's magic turned wild. The three-way duel that ended Ariana's life in 1899 is recorded in the prose and never fully explained. Gellert Grindelwald is not a Dumbledore and is not shown on this tree."
      }
    ]
  },
  "shadow-and-bone": {
    intro:
      "The Grishaverse keeps two genealogies close to its plot: the Ravkan royal house whose succession Nikolai Lantsov has to secure, and the line descending from Ilya Morozova, the Bonesmith, through Baghra to the Darkling. The novels are explicit about descent and deliberately quiet about some fathers and births.",
    trees: [
      {
        id: "lantsov",
        kicker: "Stemma I",
        title: "The Lantsov succession",
        blurb:
          "Ravka's crown passed through the Lantsov line for generations before the civil war. King Pyotr and Queen Tatiana had two sons; the elder, Vasily, was the heir, and the younger, Nikolai, is remembered by most of Ravka as Sturmhond.",
        persons: [
          { id: "pyotr", name: "King Pyotr Lantsov", role: "King of Ravka", note: "Ruled Ravka on the eve of the Shadow Fold's expansion. His court and his courtiers set the tone for the war that followed." },
          { id: "tatiana", name: "Queen Tatiana Lantsov", role: "Queen of Ravka", note: "Wife of Pyotr and mother of Vasily and Nikolai. Lived to see her younger son return from the dead, as the court believed." },
          { id: "vasily", name: "Vasily Lantsov", role: "Tsarevich of Ravka", note: "Elder son and heir. Unprepared for the throne, he held Os Alta while the Darkling's coup gathered force." },
          { id: "nikolai", name: "Nikolai Lantsov", role: "Sturmhond · King of Ravka", href: "/shadow-and-bone/people/nikolai-lantsov", emphasis: true, note: "Second son. Served abroad as the privateer Sturmhond, returned to claim the crown after the civil war and was left to rebuild a country the Darkling had torn apart." }
        ],
        unions: [{ id: "u-pyotr", partners: ["pyotr", "tatiana"], children: ["vasily", "nikolai"] }],
        footnote:
          "The later duology King of Scars and Rule of Wolves tests Nikolai's hold on the crown; his descent and that of Vasily from Pyotr and Tatiana is established in the Shadow and Bone trilogy."
      },
      {
        id: "morozova",
        kicker: "Stemma II",
        title: "From Ilya Morozova to the Darkling",
        blurb:
          "Ilya Morozova, called the Bonesmith, is the legendary Fabrikator at the root of Ravka's amplifier lore. His daughter Baghra passed the shadow-summoning gift to her son; both mother and son kept the rest of the line out of the chronicles.",
        persons: [
          { id: "ilya", name: "Ilya Morozova", role: "The Bonesmith", note: "The fabled Grisha Fabrikator whose three amplifiers, the stag, the sea whip and the firebird, frame the trilogy's search for power." },
          { id: "baghra", name: "Baghra", role: "Daughter of Morozova", emphasis: true, note: "A Shadow Summoner who taught the Etherealki at the Little Palace for generations. She told Alina who the Darkling was and what Ilya Morozova had made." },
          { id: "darkling", name: "The Darkling", role: "Son of Baghra", href: "/shadow-and-bone/people/the-darkling", emphasis: true, note: "Baghra's son, the Shadow Summoner who commanded the Second Army and made the Shadow Fold. The novels reveal his given name, Aleksander, in the trilogy's final volume and leave his father unrecorded." }
        ],
        unions: [
          { id: "u-ilya", partners: ["ilya"], children: ["baghra"], kind: "single", label: "father and daughter" },
          { id: "u-baghra", partners: ["baghra"], children: ["darkling"], kind: "single", label: "mother and son" }
        ],
        footnote:
          "Single lines mark parentage where the other parent is not named in the novels. Baghra never names the Darkling's father, and the trilogy gives the line only through her and Ilya Morozova."
      }
    ]
  }
};
