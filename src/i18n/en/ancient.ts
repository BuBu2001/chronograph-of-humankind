import { TimelineEvent } from '../../types';

export const EN_ANCIENT: Record<string, Partial<TimelineEvent>> = {
    'cuneiform-writing': {
      deepDive: [
        { title: `From clay "tokens" to cuneiform texts`, content: `Writing was born not out of a desire to "record history," but out of pressing economic necessity. Around 3000 BCE, Sumerian priests and scribes had to keep track of grain, livestock, and slaves in temple estates. First, clay tokens were used for counting, then clay "envelopes" with impressed signs, and finally flat tablets with symbols.

Signs were pressed with a reed stylus that left wedge-shaped impressions — hence the name "cuneiform." Gradually, pictorial pictograms were simplified into abstract marks, and the phonetic principle made it possible to write names and abstract concepts. By about 3200 BCE, cuneiform already conveyed full texts — orders, contracts, and prayers.` },
        { title: `Cuneiform — the writing system of three thousand years`, content: `Cuneiform proved astonishingly durable: it was used by the Sumerians, Akkadians, Babylonians, Assyrians, Elamites, Hittites, Urartians, and even the Persian kings of the Achaemenid Empire. Many peoples adapted the signs to their own languages, just as the ancient Greeks adapted the Phoenician alphabet to Greek.

Cuneiform recorded the Epic of Gilgamesh, the laws of Hammurabi, the correspondence among the Amarna kings, and the Hittite "Code." The library of the Assyrian king Ashurbanipal at Nineveh held tens of thousands of tablets — the first systematic collection of knowledge. Cuneiform survived until the first century CE, when it was displaced by the alphabet.` },
        { title: `Decipherment and legacy`, content: `Cuneiform was forgotten after the fall of Assyria and had to be deciphered anew. The key was the Behistun relief (520 BCE) with its trilingual inscription of Darius I — an analogue of the Rosetta Stone. In 1802, the German scholar Georg Friedrich Grotefend deciphered the Old Persian version, and Henry Rawlinson completed the work, unlocking Akkadian.

Modern cuneiform is the foundation of our written culture. The idea of phonetic writing, born in Mesopotamia, led through the Phoenicians and Greeks to the Latin and Cyrillic alphabets. Tens of thousands of clay tablets in museums around the world still "speak" to us — a direct continuation of that same counting of grain that began with simple tokens.` },
        { title: `Scribes and their craft`, content: `Scribes (dubsar) in Mesopotamia were the elite of society: education began in childhood in "tablet houses" (edubba), where pupils spent hours copying texts and mastering arithmetic and cuneiform signs. The profession brought high status and access to temple and palace bureaucracy.

"Textbook" tablets have preserved even students' mistakes and teachers' corrections. Scribes also created the first libraries and archives, and the famous Epic of Gilgamesh has reached us precisely thanks to copying by generations of scribes. Their work is the unbreakable link connecting the Sumerian temple and the modern printing press.` }
      ],
      year: -3200,
      yearDisplay: 'c. 3200 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'Invention of Writing (Sumerian Cuneiform)',
      category: 'Culture',
      description: 'The emergence of the world\'s oldest writing system in the Sumerian city of Uruk in southern Mesopotamia. Signs were pressed with a reed stylus on wet clay tablets, leaving wedge-shaped impressions. Writing developed from pictograms for counting grain and livestock into a highly complex word-syllable system.',
      background: 'The rapid growth of Sumerian temple estates and city-states demanded precise tax accounting, tracking of food reserves, allocation of work shifts, and recording of trade transactions.',
      narrative: 'Initially, cuneiform consisted of simple pictorial marks (pictograms). Over time, scribes rotated the signs 90 degrees and began recording sounds (the rebus principle). The first poems (the Epic of Gilgamesh), astronomical observations, medicinal recipes, and state treaties were recorded on cuneiform tablets.',
      chronology: [
        { time: 'c. 3300 BCE', detail: 'The first proto-Elamite and proto-Sumerian clay tokens and tablets in Uruk.' },
        { time: 'c. 2600 BCE', detail: 'Transition to phonetic cuneiform writing; recording of hymns and annals of royal dynasties.' },
        { time: 'c. 2100 BCE', detail: 'Creation of the first complete version of the great "Epic of Gilgamesh".' }
      ],
      consequences: 'Writing made it possible to accumulate and transmit knowledge across generations without distortion, laying the foundation of bureaucracy, law, science, literature, and historiography.',
      civilizationInfo: {
        civilizationName: 'Sumerian civilization of Mesopotamia',
        centersAndCapitals: 'Uruk, Ur, Lagash, Nippur, Eridu, Kish',
        socioEconomicStructure: 'Nome-based temple estates (temples of E-Ana), communal irrigated agriculture; division into priesthood (en, ensi), community farmers (gurush), craftsmen, and slaves.',
        developmentStages: [
          'Uruk period (c. 4000–3100 BCE) — the rise of cities and temple architecture',
          'Early Dynastic period (c. 2900–2350 BCE) — rivalry among independent nomes',
          'Sargon of Akkad\'s unification and the Third Dynasty of Ur (c. 2350–2000 BCE)'
        ],
        majorContributions: ['Sexagesimal numeral system (360 degrees in a circle, 60 minutes in an hour)', 'Irrigation canals and sluices', 'The wheel and wheeled transport', 'Ziggurats', 'Astronomical calendar']
      },
      politicsInfo: {
        stateSystem: 'Theocratic city-state (nome), growing into a monarchy (lugal)',
        rulingDynastyOrLeaders: 'High priests (en), rulers of nomes (ensi), military king-hegemons (lugals such as Gilgamesh and Mesilim)',
        keyReforms: [
          'The reforms of Uruinimgina in Lagash (c. 2380 BCE) — the earliest known struggle against official extortion and protection of the poor',
          'Establishment of a standard Mesopotamian system of measures and weights (shekel, mina, talent)',
          'Organization of standing royal retinues to protect irrigation trunk lines'
        ],
        ideologyOrPhilosophy: 'Polytheism with a pantheon of cosmic deities (Anu, Enlil, Enki, Inanna), and the concept of sacred service to the gods to maintain the harmony of "me".'
      },
      keyFigures: [
        { name: 'Sumerian scribes (dub-sar)', role: 'Creators and keepers of the cuneiform tradition' },
        { name: 'Henry Rawlinson', role: 'British orientalist who deciphered the Behistun cuneiform inscription in the 19th century' }
      ],
      fact: 'The Sumerian language is not related to any known language family in the world (a language isolate).',
      location: 'Uruk, Southern Mesopotamia (modern Iraq)',
      archaeology: 'Over 500,000 cuneiform tablets are held in the British Museum, the Louvre, the Pergamon Museum, and the museums of Baghdad.',
      quote: {
        text: 'The scribal art is the mother of orators and the father of scholars.',
        author: 'Sumerian proverb',
        context: 'From the school teachings of the tablet house "Edubba"'
      },
      primarySources: [
        {
          title: 'School dialogue of a scribe from Edubba',
          excerpt: '"What did you do in the tablet house?" — "I read my tablet, ate my breakfast, prepared a new tablet, wrote it and dried it."',
          source: 'Sumerian clay tablet from Nippur, c. 2000 BCE'
        }
      ],
      triviaQuiz: {
        question: 'On what material were Sumerian cuneiform texts traditionally written?',
        options: ['On papyrus', 'On wet clay tablets', 'On parchment', 'On silk scrolls'],
        correctIndex: 1,
        explanation: 'In the land between the Tigris and the Euphrates, clay was the most accessible material. Signs were pressed with a stylus into wet clay, after which the tablet was fired or dried in the sun.'
      },
      relatedEventIds: ['code-of-hammurabi', 'great-pyramids-giza', 'indus-valley-harappa']
    },

    'great-pyramids-giza': {
      deepDive: [
        { title: `Figures that still astonish today`, content: `The Great Pyramid of Khufu is the only one of the "Seven Wonders of the World" to survive to this day. It is built from approximately 2.3 million stone blocks averaging 2.5 tonnes, reaches a height of about 146 metres (now 138), and covers an area of more than five hectares. Its faces are aligned to the cardinal points with an accuracy of fractions of a degree.

Construction is estimated to have taken about 20 years under Pharaoh Khufu (c. 2589–2566 BCE). The Greek historian Herodotus wrote that 100,000 people laboured on the site; modern estimates lower the figure to 20,000–30,000 specialists working seasonally after the Nile floods.` },
        { title: `How the pyramids were built`, content: `The construction technology remains a subject of debate. Stone blocks were quarried, shipped down the Nile, and dragged along ramps to the site. Ramps could be straight, zigzag, or spiral; modern experiments (for example, by a team of French engineers) showed that blocks could be moved on wooden sleds over moistened sand.

Inside the Pyramid of Khufu there is a system of corridors, the "Grand Gallery," the king's chamber with its granite sarcophagus, and relief chambers that protected the ceiling from collapse. The precision of the block fitting is such that a knife blade cannot pass between the joints. Yet the ancient Egyptians knew neither the wheeled cart nor iron tools.` },
        { title: `Why the pyramids were built`, content: `A pyramid is not a tomb in our sense of the word, but a colossal "house of eternity" for the pharaoh. The Egyptians believed that after death the king is reunited with the sun god Ra, so the pyramid is oriented to the stars, and its apex (pyramidion) symbolized the beam by which the soul ascends to heaven.

The Pyramid of Khufu was part of a complex with temples, courtyards, satellite pyramids, and a mortuary temple; nearby grew a "pyramid town" with bakeries, workshops, and workers' housing. The pyramids also carry a social meaning: they demonstrated the might of a state capable of organizing construction on a colossal scale.` },
        { title: `Mysteries that breed myths`, content: `Many myths have accumulated around the pyramids: about the "curse of the pharaoh," extraterrestrial builders, and secret chambers. Science refutes them: the traces of the "curse" are a coincidence of deaths among Carter's expedition members; the construction technologies are explained without alien intervention. But the mysteries remain.

In 2017, the "ScanPyramids" project used muon tomography to detect a large hidden void above the Grand Gallery — its purpose is still unknown. The Pyramids of Giza, the only surviving Wonder of the World, continue to be studied, and each new discovery only adds questions to the millennia-old puzzle of ancient Egyptian engineering.` }
      ],
      year: -2560,
      yearDisplay: 'c. 2560 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'Construction of the Great Pyramid of Cheops (Khufu) at Giza',
      category: 'Culture',
      description: 'A grandiose architectural masterpiece of Egypt\'s Old Kingdom. The pyramid, 146.6 metres high, remained the tallest structure on Earth for more than 3,800 years. It is built from 2.3 million limestone and granite blocks weighing from 2.5 to 50 tonnes, with mathematical alignment to the cardinal points.',
      background: 'In ancient Egypt the pharaoh was revered as the living embodiment of the god Horus. The construction of a monumental tomb served as a guarantee of the ruler\'s eternal life and of universal cosmic order (Ma\'at).',
      chronology: [
        { time: 'c. 2580 BCE', detail: 'Beginning of the reign of Khufu (Cheops), pharaoh of the Fourth Dynasty, and foundation of the Giza plateau.' },
        { time: 'c. 2560 BCE', detail: 'Completion of the construction of the Great Pyramid by the architect Hemiunu.' },
        { time: 'c. 2520 BCE', detail: 'Erection of the pyramid of Khafre and the Great Sphinx.' }
      ],
      consequences: 'A triumph of Egyptian geometry, logistics, construction engineering, and state administration; the only one of the "Seven Wonders of the Ancient World" to survive to this day.',
      civilizationInfo: {
        civilizationName: 'Ancient Egyptian civilization (era of the Old Kingdom)',
        centersAndCapitals: 'Memphis ("White Walls"), Giza, Saqqara, Abydos, Heliopolis',
        socioEconomicStructure: 'A centralized despotism headed by a deified pharaoh; a powerful caste of priests of the god Ra, the estate of royal scribe-officials (nomarchs), and community farmers of the Nile Valley.',
        developmentStages: [
          'Early Kingdom (First–Second Dynasties, c. 3100–2686 BCE) — unification of Upper and Lower Egypt by King Narmer',
          'Old Kingdom (Third–Sixth Dynasties, c. 2686–2181 BCE) — the "age of pyramid builders"',
          'Middle and New Kingdoms (c. 2055–1069 BCE) — the Theban renaissance and the empire of the Thutmosids and Ramessids'
        ],
        majorContributions: ['Monumental stone architecture and colonnades', 'Papyrus writing and hieroglyphics', 'A solar calendar of 365 days', 'Surgical papyri (the Edwin Smith Papyrus)', 'Methods of embalming and anatomy']
      },
      politicsInfo: {
        stateSystem: 'Sacral absolute theocratic monarchy (despotism)',
        rulingDynastyOrLeaders: 'Pharaohs of the Fourth Dynasty: Sneferu, Khufu (Cheops), Djedefre, Khafre (Chephren), Menkaure (Mycerinus)',
        keyReforms: [
          'Administrative division of Egypt into 42 nomes with nomarchs appointed from the capital',
          'A centralized state land cadastre and a general census of cattle and grain every two years',
          'Creation of a regular state service for monitoring Nile floods (nilometers)'
        ],
        ideologyOrPhilosophy: 'The concept of "Ma\'at" — divine universal justice, cosmic order, and harmony, of which the pharaoh was the guardian.'
      },
      keyFigures: [
        { name: 'Khufu (Cheops)', role: 'Pharaoh of the Fourth Dynasty of ancient Egypt' },
        { name: 'Hemiunu', role: 'Chief architect and vizier who directed the pyramid\'s construction' }
      ],
      fact: 'The pyramid was built not by slaves but by free skilled Egyptian workers and peasants during the Nile flood season, who received pay, meat, beer, and medical care.',
      location: 'Giza Plateau, Cairo, Egypt',
      archaeology: 'The diary of the nobleman Merer — the oldest papyrus yet found (2013) — describes the delivery of limestone blocks down the Nile to Giza.',
      quote: {
        text: 'Everything in the world fears time, but time fears the pyramids.',
        author: 'Arabic proverb',
        context: 'On the eternity of ancient Egyptian monuments'
      },
      relatedEventIds: ['cuneiform-writing', 'code-of-hammurabi', 'battle-of-kadesh']
    },

    'indus-valley-harappa': {
      deepDive: [
        { title: `A network of cities without a single king`, content: `The Indus (Harappan) civilization — one of the three great civilizations of antiquity, alongside Egypt and Mesopotamia. In the third and second millennia BCE it covered the territory of modern Pakistan and northwestern India — an area larger than Egypt and Mesopotamia combined.

The discovery of its cities — Mohenjo-daro, Harappa, Dholavira — astonished scholars: strict rectangular planning, standardized bricks (in the ratio 1:2:4), and a unified system of measures and weights across the whole territory. Yet no palaces, no royal tombs, and no images of rulers have been found — it seems the cities were governed by councils or a priestly elite without despotic power.` },
        { title: `Engineering ahead of its time`, content: `The Harappans' most astonishing achievement is their urban infrastructure. Every house had a toilet and a bathroom with drainage that carried wastewater into covered city channels with manholes for cleaning. The water-supply system of Mohenjo-daro and the "Great Baths" of Dholavira have no ancient parallels until the Roman era.

The cities were built of fired brick over mudbrick cores, with citadels, granaries, and massive walls. Advanced hydraulic engineering — wells, pools, drains — speaks of deep knowledge of sanitation and of centralized planning, making the Harappans pioneers of urbanism.` },
        { title: `An undeciphered script`, content: `The Harappans created their own script — hieroglyphic, with more than 400 signs — but so far nobody has managed to decipher it. Texts survive on thousands of steatite seal-amulets, on ceramics, and on bronze objects, yet the inscriptions are very short — an average of five to six signs.

The absence of long bilingual texts (unlike the Egyptian ones) makes decipherment especially difficult. Without the script, we cannot read the names of kings, religious texts, or city names. The Harappan language is unknown — it may have belonged to the Dravidian family, the ancestors of the modern languages of southern India.` },
        { title: `The enigma of decline`, content: `Around 1900–1300 BCE the cities of the Indus civilization went into decline. For a long time the Aryan invasion was blamed, but genetic and archaeological data have refuted that hypothesis. Rather, a combination of factors was at work: a shift in the course of the Indus and the drying up of the Ghaggar-Hakra rivers, climatic changes, and resource exhaustion.

The cities were not destroyed and burned — they gradually emptied, and the population moved to the countryside and to the east, where its cultures continued the traditions of their ancestors. The Harappan legacy — weights and measures, crafts, symbols — is traceable in the cultures of the Vedic age, while yoga and the images of the "bull" and the "horned god" on Harappan seals echo later Indian traditions.` }
      ],
      year: -2500,
      yearDisplay: 'c. 2500 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'Flourishing of the Indus (Harappan) Civilization: Mohenjo-daro',
      category: 'Culture',
      description: 'One of the three greatest civilizations of the ancient East, alongside Egypt and Mesopotamia. It occupied a territory of over one million square kilometres in the Indus River valley. The cities of Harappa and Mohenjo-daro impressed with their rectangular regular layout, uniformly standardized fired brick, citadels, covered drains in every house, and public pools (the "Great Bath").',
      background: 'The cultivation of the fertile alluvial soils of the Indus basin and maritime trade with Sumer (the land of Meluhha) in copper, carnelian, lapis lazuli, and cotton.',
      chronology: [
        { time: 'c. 2600 BCE', detail: 'Transition from early farming settlements to the building of standardized metropolises.' },
        { time: 'c. 2500–1900 BCE', detail: 'Mature Harappa: operation of the seaport of Lothal with docks, and a developed standardization of measures.' },
        { time: 'c. 1900–1700 BCE', detail: 'Decline of the civilization due to the drying up of the sacred river Saraswati and tectonic shifts.' }
      ],
      consequences: 'The world\'s first cultivation and weaving of cotton, the highest level of ancient urban hygiene, and a standardized system of weights (multiples of 16).',
      civilizationInfo: {
        civilizationName: 'Indus (Harappan) civilization / Meluhha',
        centersAndCapitals: 'Mohenjo-daro, Harappa, Lothal (seaport), Dholavira, Kalibangan, Rakhigarhi',
        socioEconomicStructure: 'A trading and craft civilization without obvious signs of royal palaces, gigantic tombs, or military tyranny; developed guilds of merchants and artisans.',
        developmentStages: [
          'Early Harappa (3300–2600 BCE) — the Kot Diji culture and the birth of crafts',
          'Mature Harappa (2600–1900 BCE) — unified metrology and flourishing international trade',
          'Late Harappa (1900–1300 BCE) — deurbanization and resettlement eastward into the Ganges valley'
        ],
        majorContributions: ['The world\'s first underground urban sewerage and flush toilets', 'A tidal ship dock at Lothal', 'Carved steatite seals with pictographic script', 'Weaving of cotton cloth']
      },
      politicsInfo: {
        stateSystem: 'Urban republic / oligarchy of merchant councils and priestly colleges',
        rulingDynastyOrLeaders: 'Elected city magistrates, elders of merchant guilds (the "Priest-King" of Mohenjo-daro)',
        keyReforms: [
          'Introduction of the strictest construction regulations on street widths (up to 10 metres) and cart turning angles',
          'Unification of weights and lengths across the whole territory from the Arabian Sea to the Himalayan foothills',
          'A state system of brick standardization in the strict proportion 4:2:1'
        ],
        ideologyOrPhilosophy: 'Proto-Shaivism (the cult of Pashupati — lord of beasts), cults of sacred trees (pipal), of water purity, and of mother goddesses.'
      },
      keyFigures: [
        { name: 'Rakhaldas Banerjee and John Marshall', role: 'Indian and British archaeologists who discovered Harappa and Mohenjo-daro in the 1920s' }
      ],
      fact: 'In Mohenjo-daro almost every two-storey house had its own bathroom with a ceramic drain connected to a hidden street sewer — a level of comfort that Europe reached only in the 19th century.',
      location: 'Indus River valley (modern Pakistan and northwestern India)',
      archaeology: 'The steatite bust of the "Priest-King" and the bronze figurine of the "Dancing Girl" are exhibited in the National Museum in Karachi and in New Delhi.',
      relatedEventIds: ['cuneiform-writing', 'great-pyramids-giza']
    },

    'code-of-hammurabi': {
      deepDive: [
        { title: `"I am Hammurabi, king of justice"`, content: `The code of laws of the Babylonian king Hammurabi (reigned c. 1792–1750 BCE) is one of the oldest complete legislative codes and certainly the most famous. A stele of black basalt 2.25 metres high depicts the king before the sun god Shamash, the "judge of heaven and earth," who hands him the rod and ring — symbols of authority.

In the prologue, Hammurabi lists his victories and emphasizes his aim: "so that the strong might not oppress the weak." This is followed by 282 articles covering almost every sphere of life: property, trade, marriage, debts, slavery, medicine, construction, and punishments for crimes.` },
        { title: `The principle of "an eye for an eye"`, content: `Best known is the principle of talion: "an eye for an eye, a tooth for a tooth." However, the law distinguished punishments according to status: harm to a free man demanded retaliation, harm to a muskenum (commoner) a fine, while a slave was regarded as property, and damage to him was paid to his master.

Equally important is the idea of professional responsibility: if a builder built a house that collapsed and killed its owner, the builder was executed; a physician who killed a patient through a failed operation lost his hand. This is one of the first attempts in history to tie responsibility to the result of one's work.` },
        { title: `Evidence of an advanced society`, content: `The Laws of Hammurabi are not merely a list of punishments but a mirror of Babylonian society. They record the existence of three estates — free awilum, dependent muskenum, and slaves (wardum); they regulate marriage and divorce, women's rights (a wife could dispose of her dowry and conduct trade), inheritance, tenancy, and interest on loans.

The code also reveals the economy: prices for grain, field rents, pay for craftsmen and physicians, and river transport tariffs. It is one of the oldest documents giving a detailed picture of daily life in a great ancient Near Eastern state.` },
        { title: `The fate of the monument`, content: `In 1901–1902, the stele of the laws was found by a French archaeological expedition in the ancient city of Susa (Elam), where it had been carried off as booty after the sack of Babylon in the 12th century BCE. Seven columns of text on the stele had been ground away — the Elamites were preparing space for their own inscription but for unknown reasons never finished the job.

Today the stele is the centrepiece of the Louvre. Its text has survived almost completely and served as the basis for the study of Babylonian law. The influence of the Laws of Hammurabi can be traced in later Near Eastern and even biblical legal norms, making them the most important monument of world jurisprudence.` }
      ],
      year: -1750,
      yearDisplay: 'c. 1750 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Code of Laws of the Babylonian King Hammurabi',
      category: 'Politics & Wars',
      description: 'One of the oldest and most complete legislative monuments of mankind to have reached us. The 282 articles of law are carved in cuneiform in the Akkadian language on a monumental basalt stele, establishing the principle of talion ("an eye for an eye") and regulating criminal, civil, marriage, and property law.',
      background: 'Having united the scattered cities of Mesopotamia into a single powerful Babylonian empire, King Hammurabi needed a universal legal code to curb lawlessness, protect property rights, and regulate trade.',
      chronology: [
        { time: '1792 BCE', detail: 'Hammurabi ascends the throne of Babylon.' },
        { time: 'c. 1754–1750 BCE', detail: 'Codification of the laws and installation of basalt stelae in the main cities of the kingdom.' },
        { time: '1901 CE', detail: 'The French expedition of Jacques de Morgan finds the stele during excavations of ancient Susa.' }
      ],
      consequences: 'A fundamental step in the history of jurisprudence: the law became public, immutable, and equally binding on judges, curbing blood feuds and laying the foundation of the concept of the presumption of innocence of witnesses.',
      lawInfo: {
        lawName: 'Code of Hammurabi (Codex Hammurabi)',
        yearAdopted: 'c. 1754–1750 BCE',
        adoptedBy: 'Hammurabi, king of Babylon (First Amorite Dynasty)',
        jurisdiction: 'Babylonian kingdom (Mesopotamia, Sumer and Akkad)',
        keyArticles: [
          'Articles 1–5: Judicial procedure and severe penalties for false testimony and an unjust verdict by a judge',
          'Article 196: The principle of talion ("If a man has destroyed the eye of a man of status, his own eye shall be destroyed")',
          'Articles 117–119: Limitation of debt slavery to a maximum of three years for members of a debtor\'s family',
          'Articles 229–230: Builders\' liability (if a collapsed house killed the owner\'s son, the architect\'s son is put to death)',
          'Articles 128–161: Family law — the requirement of a written marriage contract and protection of a woman\'s dowry'
        ],
        impact: 'Transformed customary clan law into a formalized state judicial system, protected commercial contracts (tamkaru), and reduced the arbitrariness of moneylenders.',
        significance: 'The first code in human history to establish a clear hierarchy of evidence, witness testimony, and the public immutability of written law.'
      },
      civilizationInfo: {
        civilizationName: 'Old Babylonian Kingdom',
        centersAndCapitals: 'Babylon ("Gate of God"), Sippar, Borsippa, Larsa, Mari',
        socioEconomicStructure: 'A three-estate structure: full-right free citizens (awilum), dependent royal servants (muskenum), and slaves (wardum).',
        developmentStages: [
          'Rise of the First Amorite Dynasty (1894–1792 BCE)',
          'The empire of Hammurabi and the flowering of Babylon (1792–1750 BCE)',
          'Kassite Babylon (c. 1595–1155 BCE)'
        ],
        majorContributions: ['The first developed code of commercial law', 'Babylonian astronomy and mathematical tables of quadratic equations', 'The architectural complex of Babylon with the Ishtar Gate']
      },
      politicsInfo: {
        stateSystem: 'Centralized oriental monarchy with a powerful royal bureaucratic apparatus',
        rulingDynastyOrLeaders: 'King Hammurabi, royal judges (dayyanu), tax collectors, and provincial governors',
        keyReforms: [
          'Abolition of the independence of temple courts and transfer of jurisdiction to royal judges',
          'Creation of a system of royal land allotments for soldiers (ilku) without the right to alienate them for debts',
          'Establishment of maximum interest rates on loans in grain (33%) and silver (20%)'
        ],
        ideologyOrPhilosophy: 'Proclamation of the supremacy of the god Marduk as head of the Mesopotamian pantheon; legitimation of royal power as that of a shepherd protecting the weak.'
      },
      keyFigures: [
        { name: 'Hammurabi', role: 'Sixth king of Babylon of the First Amorite Dynasty' },
        { name: 'Shamash', role: 'Sun god and supreme judge who hands the laws to the king on the stele\'s relief' }
      ],
      fact: 'The Laws of Hammurabi introduced rigid professional liability for the first time: if a house built by an architect collapsed and killed its owner, the builder was sentenced to death.',
      location: 'Babylon (Mesopotamia) / Louvre (Paris)',
      archaeology: 'The original diorite stele, 2.25 metres high, is exhibited in Room 227 of the Louvre Museum in Paris.',
      quote: {
        text: 'So that the strong might not oppress the weak, so that the orphan and the widow might receive justice, I inscribed my precious words on my monument.',
        author: 'King Hammurabi',
        context: 'Epilogue of the Code of Laws'
      },
      primarySources: [
        {
          title: 'Article 196 of the Code of Hammurabi',
          excerpt: '"If a free man destroys the eye of another free man\'s son, his own eye shall be destroyed."',
          source: 'Stele of the Laws of Hammurabi, Louvre'
        }
      ],
      triviaQuiz: {
        question: 'Which legal principle underlies the criminal articles of the Laws of Hammurabi?',
        options: ['Presumption of absolute guilt', 'The principle of talion ("an eye for an eye")', 'Trial by jury', 'Conciliation of the parties'],
        correctIndex: 1,
        explanation: 'The principle of talion (jus talionis) prescribes punishment strictly equivalent to the harm caused ("an eye for an eye, a tooth for a tooth").'
      },
      relatedEventIds: ['cuneiform-writing', 'battle-of-kadesh', 'cyrus-cylinder-persia']
    },

    'battle-of-kadesh': {
      deepDive: [
        { title: `The greatest battle of the Bronze Age`, content: `The Battle of Kadesh (c. 1274 BCE) — the largest battle of its time, in which two superpowers clashed: the Egypt of Ramesses II and the Hittite Empire of Muwatalli II. Both armies numbered tens of thousands of warriors: the Egyptian force was divided into four divisions — Amun, Ra, Ptah, and Set — while the Hittites brought allies from all over Anatolia.

The battle is known not only for its scale but also for its unique documentation: it is described both in Egyptian reliefs with the "Poem of Pentaur" and in Hittite cuneiform archives. This is a rare case where we possess both versions of the same event.` },
        { title: `The ambush and Ramesses' rescue`, content: `Ramesses marched on Kadesh confident of his superiority. Bedouin defectors reported that the Hittite army was far away, but this was disinformation: Muwatalli had hidden his army behind the city. As the division of Ra began its crossing, the Hittites struck, destroyed it, and broke through to the camp of Amun.

The young pharaoh found himself surrounded. His personal guard and a force that arrived just in time allowed him to break out and turn the tide of the battle. Egyptian sources portray Ramesses as a lone hero fighting hundreds of enemies; Hittite sources acknowledge his desperate courage. By nightfall the field belonged to the Egyptians, but strategically Kadesh remained with the Hittites.` },
        { title: `The first peace treaty in history`, content: `Kadesh brought no decisive victory to either side, and both exhausted powers made peace. In 1259 BCE, Ramesses II and the Hittite king Hattusili III concluded a treaty of peace, alliance, and mutual extradition of fugitives — the first surviving international treaty.

Its text has reached us in two versions: the Egyptian on the walls of the Karnak and Ramesseum temples, and the Hittite on a clay tablet found at Hattusa. In 1996 a copy of the treaty was presented at the UN as an early example of diplomacy. Ramesses later married a Hittite princess — the alliance was sealed by marriage.` },
        { title: `Lessons for history`, content: `Kadesh demonstrated the power of chariot armies and the value of intelligence: the Egyptian mistake with the spies nearly cost the pharaoh his life. The battle also showed that "total war" is impossible for two equal powers — peace and trade are more advantageous.

The Treaty of Kadesh became a model for subsequent international agreements and a symbol of diplomacy. The battle itself, presented as a great victory, strengthened the image of Ramesses II as the greatest pharaoh — a ruler whose name the Greeks pronounced as "Ozymandias," and whose giant statues and inscriptions have outlived millennia.` }
      ],
      year: -1274,
      yearDisplay: '1274 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Battle of Kadesh and the First International Peace Treaty in History',
      category: 'Politics & Wars',
      description: 'The grandest chariot battle of antiquity between the armies of the Egyptian empire of Pharaoh Ramesses II and the Hittite kingdom of King Muwatalli II at the fortress of Kadesh on the Orontes River in Syria (more than 5,000 chariots took part). It ended in a draw and the signing in 1259 BCE of the Treaty of Kadesh ("the Silver Treaty") — the oldest surviving pact of non-aggression and mutual military assistance.',
      background: 'The bitter century-long struggle of the two superpowers of the Bronze Age for control of the wealthy trading cities of the Levant, Syria, and the ports of Phoenicia.',
      chronology: [
        { time: 'May 1274 BCE', detail: 'Ramesses II with the corps of Amun is ambushed by Hittite chariots at Kadesh, but thanks to the arrival of the "Ne\'arin" contingent he saves his army from destruction.' },
        { time: '1274 BCE', detail: 'A tactical draw: the Hittites hold Kadesh while the Egyptians withdraw to Damascus.' },
        { time: '1259 BCE', detail: 'Conclusion of the "Eternal Peace" between Ramesses II and the Hittite king Hattusili III.' }
      ],
      consequences: 'Establishment of half a century of peace and a balance of power in the Middle East, the dynastic marriage of Ramesses II to a Hittite princess, mutual extradition of fugitive criminals, and a joint defensive alliance.',
      warInfo: {
        warName: 'Egyptian–Hittite wars over the Levant',
        period: 'c. 1320–1259 BCE',
        belligerents: ['The New Kingdom of Egypt (Ramesses II the Great)', 'The Hittite kingdom (Muwatalli II, then Hattusili III)'],
        casusBelli: 'The transfer of the kingdom of Amurru from Hittite vassalage to Egyptian protection and Ramesses\' desire to restore the borders of Thutmose III.',
        turningPoints: [
          'The Hittite ambush with false Bedouin defectors on the Orontes River',
          'The personal courage of Ramesses II in the centre of the battle at the head of the corps of Amun',
          'The surprise strike of the Egyptian "Ne\'arin" reserve from the seacoast against the Hittite flank'
        ],
        peaceTreatyOrOutcome: 'The Treaty of Kadesh of 1259 BCE ("the Silver Treaty"), carved on the walls of Karnak and on cuneiform clay tablets at Hattusa.',
        geopoliticalConsequences: 'Division of spheres of influence: Syria and Kadesh remained with the Hittite kingdom; Palestine and the southern Levant went to Egypt.'
      },
      lawInfo: {
        lawName: 'Treaty of Kadesh (the Silver Treaty of Ramesses II and Hattusili III)',
        yearAdopted: '1259 BCE',
        adoptedBy: 'Pharaoh Ramesses II and the Hittite Great King Hattusili III',
        jurisdiction: 'Ancient Egypt, the Hittite Empire, and the dependent states of the Levant',
        keyArticles: [
          'The article on eternal brotherhood and peace: "Let there be no enmity between them forever"',
          'The article on mutual military assistance against external enemies and rebellious vassals',
          'The article on mutual extradition of political refugees with a guarantee that the death penalty or mutilation would not be applied to them'
        ],
        impact: 'Became the foundational precedent of international public law and diplomatic protocol.',
        significance: 'A copy of this treaty in the form of a bronze plaque is displayed at the United Nations headquarters in New York as a symbol of the first pact of peace in human history.'
      },
      civilizationInfo: {
        civilizationName: 'The Hittite Anatolian kingdom and the New Kingdom of Egypt',
        centersAndCapitals: 'Hattusa (Anatolia) and Pi-Ramesses / Thebes (Egypt)',
        socioEconomicStructure: 'The Hittites were the first to master large-scale smelting of battle iron and heavy three-man chariots; Egypt relied on light, manoeuvrable two-man chariots with archers.',
        developmentStages: [
          'Old Hittite kingdom (c. 1650–1430 BCE) — Mursili I\'s conquest of Babylon',
          'New Hittite Empire (c. 1430–1180 BCE) — hegemony in Anatolia under Suppiluliuma I',
          'Decline in the Bronze Age Collapse'
        ],
        majorContributions: ['Early iron metallurgy', 'The art of diplomatic correspondence (the Amarna archive)', 'The design of the three-man strike chariot']
      },
      politicsInfo: {
        stateSystem: 'Feudal-military monarchy with a council of nobles (pankus) among the Hittites vs. the sacral empire of the pharaoh in Egypt',
        rulingDynastyOrLeaders: 'Ramesses II the Great, Muwatalli II, Hattusili III, Queen Puduhepa',
        keyReforms: [
          'Creation of permanent professional corps of the Egyptian army (Amun, Ra, Ptah, Set)',
          'A diplomatic alliance sealed by the royal marriage of Ramesses to Hattusili III\'s daughter Maathorneferure',
          'Establishment of an official diplomatic service in the Akkadian language'
        ],
        ideologyOrPhilosophy: 'Invocation of the sun god Ra and the storm god Teshub as guarantors and witnesses of the inviolability of the peace oath.'
      },
      keyFigures: [
        { name: 'Ramesses II the Great', role: 'Pharaoh of the Nineteenth Dynasty, Egypt\'s greatest ruler-builder' },
        { name: 'Hattusili III', role: 'King of the Hittites, diplomat, and co-author of the peace treaty' },
        { name: 'Puduhepa', role: 'Hittite queen-priestess who played a key role in the peace negotiations' }
      ],
      fact: 'Both rulers declared themselves the unconditional victors of the Battle of Kadesh: Ramesses covered the walls of Egyptian temples with poems about his solitary triumph (the "Poem of Pentaur"), while Hittite chronicles noted that the Egyptians had fled.',
      location: 'Kadesh on the Orontes River (Syria) / Hattusa (Turkey)',
      archaeology: 'The cuneiform clay tablets of the treaty, found at Hattusa (Bogazköy), are kept in the Istanbul Archaeological Museum.',
      quote: {
        text: 'Behold, Hattusili, the Great King of the Hittites, has concluded a treaty with Ramesses, the great ruler of Egypt, to create good peace and good brotherhood between us forever.',
        author: 'Treaty of Kadesh',
        context: '1259 BCE, text of the cuneiform tablet'
      },
      relatedEventIds: ['great-pyramids-giza', 'code-of-hammurabi', 'bronze-age-collapse']
    },

    'bronze-age-collapse': {
      deepDive: [
        { title: `A world that collapsed within a generation`, content: `In the 12th century BCE, the civilized world of the Eastern Mediterranean turned into ruins within half a century. The Mycenaean palaces of Greece, the Hittite Empire, Ugarit, Cyprus, and part of Egypt fell. The writing of Linear B disappeared, trade collapsed, and cities were burned. This is the "Bronze Age Collapse" — the greatest civilizational crisis of antiquity.

The most dramatic evidence comes from Ugarit (Syria): the last letters of the king tell of enemies in ships and pleas for help that went unanswered. The city fell and was abandoned for millennia, preserving a frozen picture of its destruction.` },
        { title: `The mysterious "Sea Peoples"`, content: `Egyptian texts mention the "Sea Peoples" — coalitions that attacked Egypt and the Near East: the Sherden, Shekelesh, Teresh, Lukka, and Peleset (Philistines). Ramesses III repelled their invasion in the Nile Delta (c. 1177 BCE), but the Egyptian empire was saved only in part.

Who they were remains a mystery. They may have been migrating groups from Anatolia and the Aegean driven by famine and climate crisis; or pirates and mercenaries exploiting the catastrophe. Some of them settled — the Philistines gave their name to Palestine and long remained neighbours of Israel.` },
        { title: `A chain of causes`, content: `Modern research explains the catastrophe as a complex of interconnected causes. Climate change plays a key role: a multi-year drought, confirmed by analyses of lake sediments, pollen, and tree rings, undermined harvests and caused famine, migrations, and wars.

Added to this were internal crises: the overstrain of centralized palace economies, social inequality, the exhaustion of copper mines, and the rise of piracy. The "Sea Peoples" were more a consequence and catalyst than the root cause: systems weakened by drought collapsed under external blows.` },
        { title: `Dark Ages and a new world`, content: `After the catastrophe came the "Dark Ages" (c. 1200–800 BCE), but not total extinction. New technologies and forms of life appeared: the widespread adoption of iron made metal more accessible than bronze and democratized warfare; the Phoenician alphabet simplified writing; Greece emerged from the gloom with its poleis.

The lessons of the Bronze Age are relevant today as well: interdependent complex societies are vulnerable to compound crises — climate, trade disruptions, migrations, and decentralization. Some researchers draw direct parallels between the "collapse" of 1200 BCE and modern global challenges.` }
      ],
      year: -1200,
      yearDisplay: 'c. 1200 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Bronze Age Collapse and the Invasion of the "Sea Peoples"',
      category: 'Politics & Wars',
      description: 'The sudden and catastrophic collapse of the leading civilizations of the Eastern Mediterranean within a few decades: the fall of the Hittite Empire, Mycenaean Greece, and Ugarit, and the weakening of the New Kingdom of Egypt. It was accompanied by the destruction of cities, the loss of writing (Mycenaean Linear B), and the transition to the "Dark Ages".',
      background: 'The simultaneous superposition of a climatic megadrought, famine, volcanic eruptions, destructive earthquakes, and the rupture of the complex trade chains supplying tin and copper for bronze smelting.',
      chronology: [
        { time: 'c. 1210 BCE', detail: 'The first destructive raids of seafaring nomads (the "Sea Peoples") on the Levant and Anatolia.' },
        { time: 'c. 1190 BCE', detail: 'The complete burning and destruction of the wealthiest trading port, Ugarit.' },
        { time: '1177 BCE', detail: 'The battle in the Nile Delta: Pharaoh Ramesses III repels the Sea Peoples\' invasion at the cost of colossal effort.' }
      ],
      consequences: 'The death of palace economies, the end of the Bronze Age, and the universal forced adoption of more accessible iron, which launched the Iron Age.',
      warInfo: {
        warName: 'The invasion of the Sea Peoples and the Bronze Age Collapse',
        period: 'c. 1220–1150 BCE',
        belligerents: ['The Sea Peoples (the Peleset-Philistines, Sherden, Teucrians, Lukka, Danaans)', 'The Bronze Age states (Hittite Empire, Mycenae, Ugarit, Egypt)'],
        casusBelli: 'Climate crisis, drought, famine, and the mass migration of the tribes of the Aegean and the Mediterranean.',
        turningPoints: [
          'The fall and burning of the Mycenaean palaces (Mycenae, Tiryns, Pylos)',
          'The destruction of Hattusa and the disintegration of the Hittite kingdom',
          'The battle in the Nile Delta of 1177 BCE — the Egyptian fleet of Ramesses III shoots down the invaders\' ships with archers'
        ],
        peaceTreatyOrOutcome: 'The collapse of international trade and the destruction of more than 50 major cities of the region.',
        geopoliticalConsequences: 'The settlement of the Philistines in Canaan (giving its name to Palestine), the emergence of the Phoenician city-states (Tyre, Sidon, Byblos), and the birth of the ancient Israelite kingdom.'
      },
      civilizationInfo: {
        civilizationName: 'The Late Bronze Age civilizations of the Aegean and the Levant (Mycenae, Minoan Crete, Ugarit)',
        centersAndCapitals: 'Mycenae, Knossos, Pylos, Ugarit, Hattusa',
        socioEconomicStructure: 'Highly centralized palace economies with total temple-royal control over stocks of olive oil, bronze, and wool.',
        developmentStages: [
          'Minoan flowering on Crete (2000–1450 BCE)',
          'Mycenaean expansion and the Trojan War (1450–1200 BCE)',
          'The catastrophic collapse (1200–1150 BCE) and the Greek Dark Ages'
        ],
        majorContributions: ['Mycenaean Linear B script', 'The Phoenician consonantal alphabet (born on the ruins)', 'Mediterranean maritime trade in purple dye and cedar']
      },
      politicsInfo: {
        stateSystem: 'Palace monarchy (wanax in Mycenae)',
        rulingDynastyOrLeaders: 'Pharaoh Ramesses III, King Ammurapi of Ugarit, the Mycenaean wanax kings',
        keyReforms: [
          'The Egyptian authorities\' attempt to settle the defeated Philistines as border mercenaries in the fortresses of Canaan',
          'The shift from scarce tin-bronze to the mastery of hardening technologies for bloomery iron'
        ],
        ideologyOrPhilosophy: 'The loss of faith in the inviolability of the divine order of the palaces and the turn to epic heroic mythology (the Homeric epics "Iliad" and "Odyssey").'
      },
      keyFigures: [
        { name: 'Ramesses III', role: 'Egyptian pharaoh of the Twentieth Dynasty who saved Egypt from destruction' },
        { name: 'Eric Cline', role: 'Modern historian, author of the bestseller "1177 B.C.: The Year Civilization Collapsed"' }
      ],
      fact: 'In the ruins of the destroyed palace of Ugarit, archaeologists found a clay tablet with a desperate letter from the king: "The enemy\'s ships are already here, they have burned the cities and done evil... Our city is defenceless!"',
      location: 'Eastern Mediterranean (Greece, Anatolia, Levant, Egypt)',
      relatedEventIds: ['battle-of-kadesh', 'foundation-of-rome']
    },

    'uruk-sumerian-city-states': {
      deepDive: [
        { title: `The first city in the world`, content: `Uruk (modern Warka, Iraq) — the cradle of urban civilization. In the fourth millennium BCE it grew into a true metropolis of antiquity: by 3200 BCE its population reached 40,000–50,000 people and its area 400 hectares. Uruk was not merely a settlement but a city-state with temples, palaces, crafts, and trade.

The main sanctuaries of Uruk — the White Temple (dedicated to the sky goddess Anu) and the Red Temple (dedicated to the goddess of love Inanna) — rose on enormous ziggurat platforms. The city conducted active trade with distant regions: cedar came from Lebanon, obsidian from Anatolia, and lapis lazuli and copper from the Persian Gulf.` },
        { title: `The birth of the state and of writing`, content: `It was Uruk that gave mankind its first administrative archives and its first writing system. Managing temple estates required bookkeeping: tens of thousands of clay "payroll" tablets recorded grain, livestock, weavers, and workers. Cuneiform was born from these economic records.

The appearance of giant temples and archives marks the birth of bureaucracy and the state: offices of priests, scribes, overseers, and military leaders (en) appear. Power became increasingly concentrated in the hands of temple administrations, and the city-state became the basic political unit of Mesopotamia.` },
        { title: `"Uruk expansion"`, content: `In the period around 3500–3200 BCE there is a "Uruk expansion" — the spread of Uruk culture and trading colonies throughout the Near East: into the Khabur, the Upper Tigris, Iran, and Anatolia. Archaeologists find Uruk pottery and architectural canons hundreds of kilometres from Uruk.

This may point to trading posts or to colonization. Uruk "globalization" linked the region into a single exchange network, but by 3000 BCE the network disintegrated, giving way to independent regional states, among which Akkad would stand out.` },
        { title: `The legacy of Sumerian urbanization`, content: `Uruk laid down the matrix along which all subsequent Mesopotamian cities developed: temple, ziggurat, walls, market, scribes, calendar. The Sumerians invented and passed to the world the wheel, the plough, the Sumerian sexagesimal numeral system (from which we get 60 minutes in an hour), and the lunar calendar.

The Epic of Gilgamesh, "king of Uruk," tells of the search for immortality and became the oldest great literature of the world. When Uruk was abandoned, its ideas — writing, the state, urban culture — spread across the entire Near East and, millennia later, came to underpin European civilization.` }
      ],
      year: -4000,
      yearDisplay: 'c. 4000 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Birth of the City: Uruk and Sumerian Urbanization',
      category: 'Culture',
      description: 'In southern Mesopotamia (the Land of the Two Rivers) between the Tigris and the Euphrates, the world\'s first network of city-states arose. Uruk, with its monumental ziggurat temples, irrigation canals, and population of up to 40,000, became the prototype of future metropolises, and the Sumerian civilization the cradle of writing, mathematics, and statehood.',
      background: 'Fertile alluvial soils and abundant river floods made it possible to reap enormous barley harvests. The food surplus freed people for crafts, the priesthood, and construction, while the need to manage irrigation led to the formation of the first institutions of power.',
      narrative: 'In the face of droughts and floods, communities united around the temple estates of patron gods. Priests kept track of grain with clay "token" counters — this is how trade and future cuneiform were born. The city became not just a dwelling place but a sacred centre where heaven met earth.',
      chronology: [
        { time: 'c. 4000–3500 BCE', detail: 'Formation of the proto-cities Uruk, Eridu, and Ur in southern Mesopotamia.' },
        { time: 'c. 3200 BCE', detail: 'The beginning of the urban revolution: the walls of Uruk, temple complexes, and monumental architecture.' },
        { time: 'c. 2900–2700 BCE', detail: 'The heroic age of rulers: the legendary Gilgamesh — king of Uruk.' }
      ],
      consequences: 'Urbanization engendered social stratification, slavery, armies, tax systems, and the first bureaucracy. The Sumerian cities became a laboratory in which the wheel, arithmetic with the sexagesimal counting system, and future cuneiform were invented.',
      culturalImpact: 'Sumerian myths (of the flood, of Gilgamesh) penetrated the epics of the Near East and subsequently biblical texts.',
      keyFigures: [
        { name: 'Gilgamesh', role: 'Legendary king of Uruk, hero of the oldest epic tale' },
        { name: 'Samuel Kramer', role: 'Sumerologist, author of "History Begins at Sumer"' }
      ],
      fact: 'According to excavation data, Uruk occupied an area of about six square kilometres and was surrounded by a brick wall more than nine kilometres long.',
      location: 'Southern Mesopotamia (Iraq)',
      archaeology: 'The ruins of Uruk (Warka) have been studied since 1912; the finds are held in the museums of Berlin and Baghdad.',
      quote: {
        text: 'He who has seen the great city of Uruk has seen all the wonders of the world.',
        author: 'The Epic of Gilgamesh',
        context: 'The opening of humanity\'s oldest heroic epic'
      },
      triviaQuiz: {
        question: 'Where did the first city-states in history arise?',
        options: ['The Nile Valley', 'Southern Mesopotamia (Sumer)', 'The Indus Valley', 'The coast of Crete'],
        correctIndex: 1,
        explanation: 'The first city-states arose in southern Mesopotamia around 4000 BCE.'
      },
      relatedEventIds: ['cuneiform-writing', 'neolithic-revolution']
    },

    'narmer-unification-egypt': {
      deepDive: [
        { title: `The Narmer Palette — the first "newspaper" of history`, content: `The Narmer Palette (c. 3100 BCE) is one of the oldest historical inscriptions in the world: it records the unification of Upper and Lower Egypt under a single king. On one side, Narmer, wearing the white crown of Upper Egypt, raises a mace over an enemy; on the other, wearing the red crown of Lower Egypt, he surveys a field strewn with decapitated prisoners.

The palette is not merely a picture: its composition is planned like a state manifesto. The combination of symbols — the falcon (Horus), the papyrus (the Delta), the six papyrus stems (six thousand captives?) — conveys a programme of power, not just an event. The find was made in the temple of Horus at Hierakonpolis, where Narmer probably ruled as the last king of the predynastic era.` },
        { title: `Menes, Narmer, and the "Dynasty Zero"`, content: `Egyptian sources call King Menes the unifier of Egypt, while modern archaeologists identify him with Narmer or his successor Aha. Excavations at Abydos have revealed "Dynasty Zero" — the predecessors of the first pharaohs, whose tombs and names confirm the gradual consolidation of power before Narmer.

The unification may not have been an instant conquest but a long process: Narmer's military campaign in the Delta completed political centralization, but centuries were needed for a unified administration to be established throughout the Nile Valley. United Egypt received its symbol — the double crown (pschent) made of the white and red crowns.` },
        { title: `What unification gave`, content: `United Egypt is above all a unified irrigation system: the Nile and its floods demanded coordinated work on canals and dams, which was impossible for scattered nomes. The centralized state ensured food security and resilience to drought.

Unification launched a "scale effect": enormous resources made it possible to build pyramids and temples, maintain a professional army and bureaucracy, and conduct trade with Lebanon, Nubia, and Punt. The stability of two thousand years of Egyptian civilization owes much to this act — the first creation of a national state in history.` },
        { title: `The legacy of Narmer`, content: `The Narmer Palette became not only a historical document but also an "icon" of Egyptology — its image entered textbooks and symbolics. The unification of Egypt in the third millennium BCE is considered the moment of the birth of the first "nation" in history with a single culture, language, and identity.

Interestingly, the motif of unification (sema-tawy) was repeated in Egyptian art for millennia: every pharaoh was depicted as "uniting the Two Lands." The concept of a strong centralized power created in Egypt influenced all subsequent empires of the Near East and the Mediterranean.` }
      ],
      year: -3100,
      yearDisplay: 'c. 3100 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Unification of Egypt: Menes and the Narmer Palette',
      category: 'Politics & Wars',
      description: 'The leader of Upper (southern) Egypt, known as Narmer (Menes), conquered the Nile Delta and united the country into a single state stretching over a thousand kilometres. This unification marked the beginning of the first dynasty of pharaohs and the 3,000-year history of pharaonic Egypt.',
      background: 'The Nile floods demanded a unified system of irrigation canals and coordinated management. The unification of the Two Lands (Upper and Lower Egypt) made it possible to create a centralized monarchy with the sacral power of a god-king.',
      narrative: 'The ceremonial Narmer Palette depicts the victory of the southern king: he strikes the enemy with a mace, is robed in both crowns of Egypt, and is accompanied by falcons — symbols of the god Horus. Narmer founded the capital Memphis on the border of the Two Lands.',
      chronology: [
        { time: 'c. 3100 BCE', detail: 'Narmer\'s conquest of Lower Egypt and the founding of Memphis.' },
        { time: 'c. 3050 BCE', detail: 'Consolidation of the first dynasty under Narmer\'s successors (Hor-Aha).' },
        { time: 'c. 3000–2686 BCE', detail: 'The archaic era: the formation of Egyptian writing, the calendar, and the cult of the pharaoh.' }
      ],
      consequences: 'The creation of the first major national state in history with a unified economy, army, and religion. Monumental architecture (mastabas), hieroglyphic writing, and the institution of the deified ruler appeared.',
      keyFigures: [
        { name: 'Narmer (Menes)', role: 'Unifier of Upper and Lower Egypt, founder of the First Dynasty' }
      ],
      fact: 'The Narmer Palette, found in 1898 at Hierakonpolis, is the oldest historical document in the world recording a real political event.',
      location: 'Nile Valley, Egypt',
      archaeology: 'The Narmer Palette is kept in the Egyptian Museum in Cairo.',
      relatedEventIds: ['great-pyramids-giza', 'cuneiform-writing']
    },

    'minoan-knossos-civilization': {
      deepDive: [
        { title: `Europe's first civilization`, content: `The Minoan civilization (c. 3000–1450 BCE) — the oldest highly developed culture of Europe, which arose on Crete. It was named by the archaeologist Arthur Evans after the legendary King Minos. The Minoans created a maritime empire, a "thalassocracy," that ruled the Aegean Sea.

Already in the third millennium BCE there were settlements with palaces on Crete — Knossos, Phaistos, Malia, Zakros. The Palace of Knossos, with more than 1,300 rooms, red columns, and frescoes, became the prototype of the Greek legend of the Minotaur's labyrinth. The Minoans traded with Egypt, Syria, and Greece, exporting olive oil, wine, and pottery.` },
        { title: `A palace that IS the "labyrinth"`, content: `The Palace of Knossos impresses not so much by its size as by the complexity of its layout: hundreds of rooms, corridors, staircases, light wells, and storerooms with giant pithoi (clay vessels) for grain and oil. The name "labyrinth" goes back to the word "labrys" — the double-headed axe, a sacred Minoan symbol depicted on the walls.

The palace performed both administrative and religious functions: there were ritual halls, sanctuaries, workshops, and storerooms. The water-supply and sewerage system with terracotta pipes was fifteen hundred years ahead of the Roman era. After its destruction c. 1450 BCE, the palace was rebuilt by the Mycenaeans and survived until the end of the Bronze Age.` },
        { title: `Frescoes, bull-leaping, and a "sea civilization"`, content: `Minoan frescoes are a window into the life of the people: women with bare shoulders and tower-like hairstyles, men with ribbons, dolphins, lilies, ritual games. The famous scene of "bull-leaping" shows acrobats flying over the horns of an animal — probably a religious rite rather than entertainment.

The "marine style" (octopuses, fish, corals) emphasizes the Minoans' connection with the sea. They were the first Europeans with writing: Linear A (undeciphered) and later Linear B (deciphered by Ventris in 1952 as an early form of Greek). The Minoan fleet controlled the Aegean Sea, collecting tribute and keeping the island safe from invasion.` },
        { title: `The Minoans in history and myth`, content: `The decline of the Minoan civilization is linked to the catastrophic eruption of the volcano on Thera (Santorini, c. 1600 BCE): the tsunami, ash, and climatic consequences weakened Crete, which the Mycenaeans exploited. The hypothesis connecting the end of the Minoans with Plato's "Atlantis" remains debatable.

The Minoan legacy is enormous: from architectural techniques and drainage systems to myths — Daedalus and Icarus, Theseus and the Minotaur, Europa on the bull. The Greek poleis inherited maritime trade, religious symbols, and the idea of palace culture. Modern archaeology continues to reveal the secrets of this astonishing "civilization of pleasure."` }
      ],
      year: -2000,
      yearDisplay: 'c. 2000 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Minoan Civilization and the Palace of Knossos',
      category: 'Culture',
      description: 'Europe\'s first civilization flourished on the island of Crete. Huge labyrinth-palaces (Knossos, Phaistos, Malia), running water and sewers, frescoes of bulls and dolphins, and Linear A writing — all this was created by the maritime power of King Minos, which dominated the Aegean Sea.',
      background: 'Crete\'s advantageous position at the crossroads of the sea routes between Egypt, Anatolia, and Greece turned the island into the trading centre of the Eastern Mediterranean.',
      narrative: 'The Palace of Knossos, covering 20,000 m² with hundreds of rooms, storerooms, and corridors, gave rise to the legend of the Minotaur\'s labyrinth. The priest-king controlled the storerooms of grain, olive oil, and bronze, recording them on clay tablets.',
      chronology: [
        { time: 'c. 2000 BCE', detail: 'Construction of the first palaces on Crete (the Old Palace period).' },
        { time: 'c. 1700 BCE', detail: 'Destruction of the palaces by an earthquake and the building of new ones (the New Palace period).' },
        { time: 'c. 1450 BCE', detail: 'The eruption of the Santorini volcano and the demise of the Minoan maritime power.' }
      ],
      consequences: 'The Minoans laid the foundations of Greek culture: religion, mythology (Theseus, Daedalus, Icarus), Linear A and B scripts, and trade links. After Crete\'s decline, the Mycenaeans became the heirs.',
      culturalImpact: 'The images of Minoan bull-acrobats and the "frescoes of bull games" became symbols of Aegean art.',
      keyFigures: [
        { name: 'Arthur Evans', role: 'British archaeologist who excavated the Palace of Knossos in 1900–1931' },
        { name: 'King Minos', role: 'Legendary ruler of Crete who gave his name to the Minoan civilization' }
      ],
      fact: 'The Palace of Knossos had a system of running water and clay sewer pipes a thousand years ahead of the engineering achievements of Rome.',
      location: 'Island of Crete, Greece',
      archaeology: 'The excavations of Knossos revealed the "La Parisienne" fresco and the "Throne Room" with its alabaster throne.',
      quote: {
        text: 'Crete feeds a hundred cities, a great land, and the tribe of the Cretans...',
        author: 'Homer',
        context: 'The "Odyssey" on the wealth of the island of Crete'
      },
      relatedEventIds: ['great-pyramids-giza', 'foundation-of-rome']
    },

    'shang-dynasty-oracle-bones': {
      deepDive: [
        { title: `Oracle bones — China's first "archive"`, content: `The Shang Dynasty (c. 1600–1046 BCE) — the oldest historical dynasty of China, an era of bronze, chariots, and writing. The name "oracle bones" comes from the ritual: priests inscribed questions to spirits and gods on the shoulder blades of cattle or the shells of turtles, then heated the bone and "read" the answer from the cracks.

More than 100,000 inscribed bones have survived to this day. The questions concerned everything: would there be a good harvest, should one marry, what would be the outcome of a hunt or war, would the king fall ill. These short texts are the oldest form of Chinese writing — the direct ancestor of the modern character script.` },
        { title: `Ritual and power`, content: `Divination was not superstition but a state institution: the king-priest (wang) acted as the intermediary between people and the deities. The will of the spirits, expressed through the cracks, determined state decisions — from declaring war to appointing officials. Thus ritual legitimized the power of the Shang.

The divination records were kept by scribes and preserved in archives — this made it possible to consult past predictions and, probably, to check their accuracy. Over time the system grew more complex: divinations "in two rows," repetitions, and commentaries. The institution of oracle bones lasted throughout the entire Shang period, and its traces survive in the Confucian tradition of the "Book of Changes" (I Ching).` },
        { title: `Bronze and chariots`, content: `The Shang were famous not only for writing but also for their bronze-casting art. Ritual vessels — the ding cauldrons, tripods, and jue wine vessels with the "taotie" ornament (a monster mask) — represent the pinnacle of ancient bronze metallurgy. Casting was done using piece moulds that allowed complex patterns to be created.

War chariots with horses, imported from the steppes of Central Asia, gave the Shang military superiority. The Shang army waged wars for captives for sacrifices and for slaves. The Shang capitals moved (Anyang-Yinxu was the largest), reflecting both climatic and political fluctuations of the dynasty.` },
        { title: `Fall and legacy`, content: `In 1046 BCE the Shang fell under the blows of the Zhou — according to tradition, because of the tyranny of the last king, Shang Zhou, described in the "Book of Documents." Archaeology confirms large-scale violence: mass burials, palaces in flames. The Zhou adopted the script, bronze casting, and ritual traditions.

The legacy of the Shang is colossal: Chinese writing — the only ancient hieroglyphic system in the world that has survived to this day — is directly descended from the oracle bones. The idea of the "Mandate of Heaven" (the heaven-given right to rule), born under the Zhou, determined the entire subsequent political history of China.` }
      ],
      year: -1600,
      yearDisplay: 'c. 1600–1046 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Shang Dynasty: Oracle Bones and the Bronze of China',
      category: 'Religion & Thought',
      description: 'The second historical state of China — the Shang (Yin) dynasty — reached the highest level of bronze casting and created the oldest form of Chinese writing. Priests inscribed questions to the gods on the shoulder blades of cattle and turtle shells, then threw them into the fire and "read" the answers from the cracks — this is how oracle bones and characters were born.',
      background: 'The valley of the Yellow River (Huang He) with its fertile loess soils became the cradle of Chinese civilization. The Shang monarchy controlled agriculture, bronze metallurgy, and vast trading networks.',
      narrative: 'The Shang rulers believed that their ancestors communicated with the supreme deity Shangdi. The diviner posed a question (about the harvest, war, weather), the priest heated the bone, and by the shape of the cracks interpreted the will of the gods. About 100,000 oracle bones have survived to this day.',
      chronology: [
        { time: 'c. 1600 BCE', detail: 'The rise of the Shang on the Central Plains (Zhongyuan).' },
        { time: 'c. 1300 BCE', detail: 'The transfer of the capital to Yinxu (Anyang) and the flowering of the state.' },
        { time: '1046 BCE', detail: 'The defeat of the Shang by the Zhou forces at the Battle of Muye and the establishment of the Zhou dynasty.' }
      ],
      consequences: 'The character script recorded on oracle bones became the basis of modern Chinese writing — an unbroken written tradition 3,000 years long.',
      culturalImpact: 'The ritual bronze vessels of the Shang dynasty (ding and gu) are considered the pinnacle of ancient Chinese art.',
      keyFigures: [
        { name: 'King Pan Geng', role: 'Shang ruler who moved the capital to Yinxu' },
        { name: 'Wang Yirong', role: 'Chinese scholar who recognized the ancient inscriptions on "dragon bones" in 1899' }
      ],
      fact: 'The oracle bones contain the first records of a solar eclipse and of a new calendar: they mention 13 lunar months.',
      location: 'Yellow River plain (Henan Province), China',
      archaeology: 'Yinxu (the ruins of the Shang capital) was inscribed on the UNESCO World Heritage List (2006).',
      relatedEventIds: ['cuneiform-writing', 'great-pyramids-giza']
    },

    'iron-age-hittite-metallurgy': {
      deepDive: [
        { title: `An empire that challenged Egypt`, content: `The Hittite kingdom (c. 1650–1180 BCE) — a powerful empire in Anatolia (modern Turkey), a rival of Egypt and Assyria. Its capital Hattusa, with double walls, the Lion Gate, and palaces, became one of the largest cities of the Bronze Age. The Hittites were the first to conclude a written peace treaty with Egypt (Kadesh, 1259 BCE).

Until the twentieth century the Hittites were known only from the Bible. In 1906, German archaeologists found tens of thousands of cuneiform tablets at Hattusa in the Hittite language, which in 1915 was deciphered by the Czech scholar Bedrich Hrozny, revealing the oldest Indo-European language.` },
        { title: `Iron: the secret that changed the world`, content: `The Hittites did not "invent" iron — it had been known earlier — but they were the ones who set up its mass production. The technology of reducing iron from ore at high temperatures required complex furnaces and experience. The Hittite rulers guarded the secret, and iron objects were valued above gold and silver.

The export of iron was forbidden, but the secret could not be kept: after the collapse of the Hittite Empire the technology spread across the Near East and Europe. Iron is cheaper than bronze and more accessible — it democratized weapons and tools, accelerating the transition to the "Iron Age," which began a new era in the history of technology and warfare.` },
        { title: `Law, treaties, and "legitimacy"`, content: `The Hittites left impressive legislation: the "Code of Laws" (c. 1650 BCE) regulated marriage, land, cattle, slaves, and punishments — and Hittite law is milder than Assyrian or Babylonian law, with fewer death sentences and widespread use of fines and compensations.

The Hittites were masters of diplomacy: their archives are full of international treaties, exchanges of gifts, and dynastic marriages. Oaths and terms were recorded in writing with the gods as witnesses. Hittite diplomacy set the standards: Assyrian treaties were later drawn up on their model, and the term "state treaty" has reached our own day.` },
        { title: `The decline of the empire`, content: `The Hittite Empire collapsed during the "Bronze Age Collapse" (c. 1180 BCE): the capital was burned, the archives abandoned, and the "Sea Peoples" and internal strife completed the destruction. The state broke apart into "Neo-Hittite" kingdoms that survived until the Assyrian conquest.

The legacy of the Hittites lives on in language (the oldest written Indo-European language), in iron technology, and in the institutions of law and diplomacy. Modern Turkey considers the Hittites part of its ancient history: Atatürk emphasized Hittite roots as an alternative to the Ottoman heritage.` }
      ],
      year: -1300,
      yearDisplay: 'c. 1300 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Hittites and the Beginning of the Iron Age',
      category: 'Science & Technology',
      description: 'The empire of the Hittites in central Anatolia, which rivalled Egypt for dominance over the Near East, was the first to master the mass production of iron tools and weapons. The Hittite capital Hattusa became the centre from which the technology of smelting and hardening iron spread throughout the Mediterranean.',
      background: 'The tin needed for smelting bronze was scarce and expensive. Iron ore was found everywhere, but it required a high melting temperature (above 1500°C) and special forging skills.',
      narrative: 'Hittite smiths mastered the bloomery process: heating ore in clay furnaces with charcoal produced an iron bloom, which was then hammered, quenched in water, and tempered. The metal made it possible to produce strong, affordable weapons for mass armies.',
      chronology: [
        { time: 'c. 1600 BCE', detail: 'The rise of the Hittite kingdom in Anatolia.' },
        { time: '1274 BCE', detail: 'The Battle of Kadesh — the clash of Hittites and Egyptians that confirmed the balance of power.' },
        { time: 'c. 1200 BCE', detail: 'The disintegration of the Hittite Empire and the spread of iron metallurgy to Greece, Assyria, and Europe.' }
      ],
      consequences: 'The shift to iron democratized weaponry and agricultural tools: mass armies and the ploughing of hard soils became possible, changing the course of world history.',
      keyFigures: [
        { name: 'Suppiluliuma I', role: 'Powerful Hittite king who turned the Hittite Empire into a great power' }
      ],
      fact: 'The Hittites made diplomatic marriages and treaties; a copy of one of them — with Ramesses II — is considered the oldest surviving international peace treaty.',
      location: 'Anatolia (central Turkey)',
      archaeology: 'The cuneiform archives of Hattusa (more than 30,000 tablets) have been found since 1906 and are inscribed on the UNESCO World Heritage List.',
      triviaQuiz: {
        question: 'Why is the transition to iron considered revolutionary for the ancient world?',
        options: ['Iron is more expensive than bronze', 'Iron allowed mass armies to be armed', 'Iron does not rust', 'Iron is lighter than wood'],
        correctIndex: 1,
        explanation: 'Iron ore is available everywhere, so mass-produced weapons and tools became accessible to broad segments of the population.'
      },
      relatedEventIds: ['bronze-age-collapse', 'battle-of-kadesh']
    },

    'phoenician-alphabet': {
      deepDive: [
        { title: `An invention that made writing accessible`, content: `The Phoenicians — a seafaring people living on the coast of modern Lebanon (Tyre, Sidon, Byblos) — gave the world the first alphabet. Around 1050 BCE they simplified the complex Egyptian hieroglyphs and cuneiform into 22 signs, each denoting a single consonant sound.

The main innovation is the principle: a small number of signs that can be learned in a few weeks, instead of hundreds of hieroglyphs. Writing became accessible not only to priest-scribes but also to merchants, craftsmen, and travellers. This democratized knowledge and opened the road to mass literacy.` },
        { title: `A ship as an alphabet`, content: `The Phoenician letters had semantic names — aleph (ox), beth (house), gimel (camel), daleth (door) — and in ancient times were drawn as pictograms. This is where the names of the Greek letters come from: alpha, beta, gamma, delta. But it was the Phoenicians who were the first to move to simple forms convenient for rapid writing.

The spread of the alphabet followed the trade routes: along with purple dye, glass, and goods, the Phoenicians carried writing. Their colonies — including Carthage in North Africa — spread it throughout the Mediterranean. The Greeks added vowels, the Romans adapted the Greek alphabet, and so the Latin script was born.` },
        { title: `From Byblos to Cyrillic`, content: `The "genealogy" of the alphabet can be traced directly: Phoenician script → Greek → Etruscan → Latin, and in parallel → Aramaic → Hebrew, Arabic, and the Indian scripts (Brahmi). The Cyrillic alphabet, created by Cyril and Methodius in the ninth century, is based on the Greek alphabet and is therefore also a distant "great-grandchild" of the Phoenician.

Almost all modern writing systems of the world — from Latin to Devanagari — descend from the Phoenician alphabet. The exceptions are the Far Eastern systems (Chinese, Japanese) and American and African inventions. Even Hebrew and Arabic script retain direct continuity from the Phoenician signs.` },
        { title: `The legacy of the seafarers`, content: `The Phoenicians left other legacies too: the best ships of antiquity, glassmaking, the famous purple dye from murex shells with which kings' robes were coloured ("royal purple"), and a circumnavigation of Africa carried out on the orders of Pharaoh Necho around 600 BCE.

Although the Phoenicians themselves were absorbed by the empires (Assyria, Persia, Rome), their language and culture lived on through the colonies, especially Carthage, where the descendants of the Phoenicians (the Punics) preserved their language and script until the Roman conquest. The main thing, however — the alphabet — became the universal instrument of human thought for 3,000 years.` }
      ],
      year: -1050,
      yearDisplay: 'c. 1050 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Phoenician Alphabet: Ancestor of All Writing Systems',
      category: 'Culture',
      description: 'The merchants of the Phoenician city-states (Tyre, Sidon, Byblos) created the first simple consonantal alphabet in history — 22 signs in which each symbol denoted a separate sound. Unlike the hundreds of hieroglyphs and cuneiform signs, the alphabet could be mastered by any literate person within a few weeks.',
      background: 'Active maritime trade demanded a fast and simple way of recording transactions. By 1050 BCE the Phoenicians, building on Egyptian and Proto-Sinaitic prototypes, reduced writing to 22 signs.',
      narrative: 'The signs of the alphabet were originally acrophonic pictures: "aleph" (ox) denoted the sound "a," "beth" (house) — "b." The Greek, Latin, Cyrillic, Arabic, and Hebrew alphabets all trace their origin to the Phoenician alphabet.',
      chronology: [
        { time: 'c. 1500 BCE', detail: 'Proto-Canaanite and Proto-Sinaitic inscriptions — early experiments in alphabetic writing.' },
        { time: 'c. 1050 BCE', detail: 'The formation of the classical Phoenician alphabet of 22 signs.' },
        { time: 'c. 800 BCE', detail: 'The Greeks borrow the Phoenician script and add vowels — the birth of the Greek alphabet.' }
      ],
      consequences: 'The alphabet democratized literacy, making writing accessible not only to priests and scribes but also to merchants, craftsmen, and citizens. Without the alphabet, Greek philosophy, Roman law, and modern science would have been impossible.',
      keyFigures: [
        { name: 'Cadmus', role: 'Mythical Phoenician prince who, according to tradition, brought the alphabet to Greece' }
      ],
      fact: 'The name "alphabet" comes from the first two Phoenician letters — "aleph" and "beth".',
      location: 'Phoenicia (the coast of modern Lebanon)',
      archaeology: 'The sarcophagus of King Ahiram of Byblos (c. 1000 BCE) bears the oldest complete Phoenician inscription.',
      quote: {
        text: 'Writing is the wings that carry thoughts across the ages and the seas.',
        author: 'Phoenician proverb',
        context: 'On the importance of commercial literacy'
      },
      relatedEventIds: ['cuneiform-writing', 'foundation-of-rome']
    },

    'olmec-civilization': {
      deepDive: [
        { title: `The "mother" culture of Mesoamerica`, content: `The Olmecs — the oldest highly developed civilization of Mesoamerica, which flourished on the coast of the Gulf of Mexico (the states of Veracruz and Tabasco) around 1500–400 BCE. They are called the "mother" culture: from the Olmecs came the ideas that the Maya, Zapotecs, and Aztecs later developed.

The main centres are San Lorenzo, La Venta, and Tres Zapotes. The Olmecs built cities with earthen pyramids, drainage systems, and "palaces," and created America's first "orchestra" of sculptures — giant stone heads up to 3 metres tall and up to 40 tonnes in weight, carved from basalt brought from hundreds of kilometres away.` },
        { title: `The giant heads`, content: `Seventeen colossal heads are the Olmecs' calling card. Each is carved from a single basalt boulder and has individual facial features, a helmet, and closed eyes. Their purpose is disputed: portraits of rulers, ancestors, shamans, or heroes. Unfinished blanks are still visible in the quarries of the Tuxtla Mountains.

Moving boulders weighing up to 40 tonnes by river and dragway requires sophisticated logistics and thousands of workers — a sign of centralized power. The dating of the heads (by style and stratigraphy) has shown that the sculptural tradition developed over centuries: from the first monuments around 1400 BCE to the late ones around 400 BCE.` },
        { title: `Inventions that outlived millennia`, content: `The Olmecs created the foundations of Mesoamerican civilization: a complex calendar (the 260-day "tzolkin" and the 365-day year), hieroglyphic writing (the oldest signs possibly dating to before 900 BCE), the ball game with rubber, human sacrifice, and the jaguar cult.

They were the first in America to use rubber (the name "Olmec" means "people of the rubber country"), made objects of jade and jadeite, and built drainage channels from basalt pipes. The image of the "crying child" and the motif of the "flying shaman" spread throughout Mesoamerica — evidence of the Olmecs' cultural influence.` },
        { title: `The enigma of decline`, content: `By 400 BCE the Olmec centres went into decline. La Venta was abandoned, possibly because of changes in the river's course, climatic fluctuations, or internal conflicts. But the culture did not disappear: its traditions — the calendar, writing, pyramids, the jaguar cult, the ball game — were inherited by the peoples that followed.

The Epi-Olmec centre (Tres Zapotes) preserved the culture until the second century CE, while the "Olmec" leaders (among the Aztecs the title "olmec" meant "artist") lived on in the memory of later civilizations. Modern excavations continue to reveal new monuments and signs, expanding our understanding of the "first civilization of America."` }
      ],
      year: -1200,
      yearDisplay: 'c. 1200 BCE',
      era: 'ancient',
      eraName: 'Ancient world',
      title: 'The Olmecs: the "Mother" Civilization of Mesoamerica',
      category: 'Culture',
      description: 'On the coast of the Gulf of Mexico arose the first highly developed civilization of America. The Olmecs built ceremonial centres with pyramids (San Lorenzo, La Venta), created colossal stone heads weighing up to 40 tonnes, and developed a calendar that became the basis of the Maya calendar.',
      background: 'The fertile floodplains of the Coatzacoalcos River and the rich fishing resources of the coast allowed the Olmec communities to accumulate surplus food and take up monumental construction.',
      narrative: 'The Olmecs were the first in America to master the large-scale working of basalt, transporting blocks dozens of kilometres from mountain quarries on rafts. Their art is full of images of the jaguar — a sacred creature, the embodiment of the were-beast god.',
      chronology: [
        { time: 'c. 1200 BCE', detail: 'The flowering of San Lorenzo — the first ceremonial centre of the Olmecs.' },
        { time: 'c. 900 BCE', detail: 'The shift of the centre of power to La Venta with its giant pyramid.' },
        { time: 'c. 400 BCE', detail: 'The decline of the Olmec culture and the passing of its legacy to the Maya and Zapotecs.' }
      ],
      consequences: 'The Olmecs created the cultural foundation of Mesoamerica: hieroglyphic writing, a numeral system with zero, the 260-day calendar, the cults of the rain and jaguar gods — all of this was inherited by the Maya, the Aztecs, and the Zapotecs.',
      keyFigures: [
        { name: 'Olmec ruler-priests', role: 'Creators of the first states of America' }
      ],
      fact: 'The colossal basalt heads of the Olmecs, up to 3 metres high, probably depicted their helmeted ruler-warriors.',
      location: 'Coast of the Gulf of Mexico (states of Veracruz and Tabasco, Mexico)',
      archaeology: 'Excavations at San Lorenzo and La Venta have been conducted since the 1940s; the most famous heads are kept in the museums of Xalapa and Villahermosa.',
      triviaQuiz: {
        question: 'Which civilization is considered the oldest in America?',
        options: ['The Incas', 'The Olmecs', 'The Aztecs', 'The Iroquois'],
        correctIndex: 1,
        explanation: 'The Olmecs (c. 1200–400 BCE) are the oldest highly developed civilization of Mesoamerica, the "mother" of the Maya and Aztec cultures.'
      },
      relatedEventIds: ['great-pyramids-giza', 'minoan-knossos-civilization']    }
};
