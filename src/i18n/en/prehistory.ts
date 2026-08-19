import { TimelineEvent } from '../../types';

export const EN_PREHISTORY: Record<string, Partial<TimelineEvent>> = {
    'first-tools': {
      deepDive: [
        { title: 'The birth of technology from stone', content: `The Oldowan tools found in the Olduvai Gorge in East Africa are the first artificial instruments created by human ancestors. The realization that a sharp edge of a split stone could be used as a weapon or a scraper became a colossal step in evolution: animals adapt to their environment, while humans began to adapt the environment to themselves.

The manufacturing technique was simple but required planning: a hammerstone — a rounded cobble — and a core — a piece of pebble — were set at a certain angle, and a deft blow struck off a flake with a sharp edge. Archaeologists call such complexes "core and flake." The craftsman had to hold the image of the finished tool in his mind and choose the right material — river pebbles of quartz or flint.` },
        { title: 'Who made the first tools', content: `For a long time it was believed that the authors of the Oldowan tools were only Homo habilis — the "handy man." However, discoveries of recent decades have shown that stone industries were also created by australopithecines and early members of the genus Homo, and possibly by other branches of hominids. The tools at Lomekwi (Kenya) are about 3.3 million years old — older than the genus Homo itself.

This means that the idea of the purposeful production of tools arose before the appearance of the genus Homo and was probably inherited by different branches of our ancestors. Perhaps tools were originally used not for hunting but for butchering carrion and extracting bone marrow — energy inaccessible to other predators because of the thick bones.` },
        { title: 'Significance for the evolution of the brain', content: `Making tools required the coordination of hand and eye movements, an understanding of cause-and-effect relationships, and the shifting of attention from one action to another. Anthropologists believe that it was precisely this "technological" feedback loop that stimulated brain growth and the development of the motor areas of the cortex, which in modern humans are responsible for fine motor skills and speech.

Thanks to tools, human ancestors were able to switch to a more calorie-rich diet: meat, bone marrow and nuts provided energy for the growing brain. This set off an evolutionary spiral: better nutrition — more neurons — more complex technology — more food. The Oldowan type of tools persisted for almost two million years and spread out of Africa together with the migrations of hominids.` },
        { title: 'Archaeology of the Oldowan workshops', content: `The Olduvai Gorge was discovered by the German entomologist Wilhelm Kattwinkel in 1911, and systematic excavations began in the 1930s with Louis and Mary Leakey. It was here in 1959 that Mary Leakey found the "Nutcracker" — the skull of Paranthropus boisei — and later the "handy man." The excavations revealed clusters of stones interpreted as the oldest "workshops" — places where hominids made tools and shared their catch.

Traces of use — microscopic scratches on working edges — make it possible to reconstruct the activities: butchering meat, scraping wood, cutting hides. Isotopic analysis of the soils showed that the workshops were located near water, where hominids found pebbles and plant roots.` }
      ],
      year: -2500000,
      yearDisplay: 'c. 2.5 million years ago',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The First Stone Tools (Oldowan Culture)',
      category: 'Science & Technology',
      description: 'The oldest worked stone hand axes, pebble scrapers and choppers, created by early hominids of the genus Homo (above all Homo habilis — the Handy Man). The making of tools by the deliberate flaking of flint and basalt became the first step in the transition from the animal state to culture and technology.',
      background: 'Climate change in the Pliocene led to the shrinking of tropical forests in East Africa and the expansion of savannas. Early human ancestors found themselves in conditions of fierce competition for food resources, which required adaptation to eating meat and butchering the carcasses of large herbivores.',
      narrative: 'Making the first stone tool required an understanding of the properties of minerals, planning the angle of the blow and maintaining the shape. A hominid would take a river pebble of quartzite or basalt and, using a hammerstone, strike precise flakes along its edge. The resulting sharp edge made it possible to cut hides, separate tendons and split long bones.',
      chronology: [
        { time: '2.6–2.5 million years ago', detail: 'The appearance of the first stone flakes at the sites of Gona and Hadar in Ethiopia.' },
        { time: '1.8 million years ago', detail: 'The heyday of the Oldowan sites in the Olduvai Gorge (Tanzania) with developed choppers and polyhedrons.' },
        { time: '1.5 million years ago', detail: 'The gradual transition from the Oldowan pebble industry to the more refined symmetrical hand axes of the Acheulean culture.' }
      ],
      consequences: 'The use of tools expanded the diet, provided access to high-calorie bone marrow, reduced the load on the chewing apparatus (which led to the evolutionary reduction of the jaws) and set off the rapid increase in brain volume.',
      culturalImpact: 'Tool-making activity shaped the biological foundation of human consciousness, fine motor skills of the hand and future labor cooperation.',
      keyFigures: [
        { name: 'Homo habilis (Handy Man)', role: 'Creator of the first stone tools' },
        { name: 'Louis and Mary Leakey', role: 'Archaeologists who discovered the site in the Olduvai Gorge' }
      ],
      fact: 'The appearance of tools marked the beginning of the Lower Paleolithic — the most ancient and longest period in the history of humanity.',
      location: 'Olduvai Gorge, Tanzania / Ethiopia',
      archaeology: 'Oldowan stone choppers and split animal bones are kept in the National Museum of Tanzania and the British Museum.',
      quote: {
        text: 'Man is a tool-making animal.',
        author: 'Benjamin Franklin',
        context: 'On the philosophical definition of Homo sapiens'
      },
      primarySources: [
        {
          title: 'Notes from the Olduvai expedition',
          excerpt: 'The discovery of tools next to fragments of a hominid skull proved that labor and tool-making preceded the formation of the modern skull.',
          source: 'Louis Leakey, "Excavations in the Olduvai Gorge" (1965)'
        }
      ],
      triviaQuiz: {
        question: 'Which species of ancient human is considered the first systematic creator of stone tools?',
        options: ['Australopithecus afarensis', 'Homo habilis (Handy Man)', 'Homo neanderthalensis', 'Cro-Magnon'],
        correctIndex: 1,
        explanation: 'It was Homo habilis (Handy Man) that received its species name for the regular and deliberate manufacture of the stone tools of the Oldowan culture.'
      },
      relatedEventIds: ['control-of-fire', 'homo-sapiens-origin']
    },

    'control-of-fire': {
      deepDive: [
        { title: 'How man tamed fire', content: `Fire is the only "living" element that man was able not only to use but also to kindle at will. At first, ancestors used natural fires: lightning and volcanoes provided ready-made hearths at which one could warm oneself and gather singed animals. A real revolution was the ability to preserve and carry fire, and then to produce it by friction or striking sparks.

The oldest traces of the controlled use of fire — charred bones and ash at sites — date to roughly 1.7–1.5 million years ago (Koobi Fora in Kenya, Swartkrans in South Africa). Steady, regular hearths appeared later, about 400–300 thousand years ago, when fire became part of the daily life of archaic humans and Neanderthals.` },
        { title: 'A revolution in diet and anatomy', content: `Cooking food over fire — thermal processing — became one of the most important turning points of evolution. Boiled and roasted meat digests faster and provides more energy; tubers and grains become edible, losing their toxins. Scientists call this the "cooking hypothesis": the reduction of teeth and jaws, the shrinking of the gut and the freeing of energy for brain growth are all linked to the shift to cooked food.

Fire also made campsites safer: predators fear flames, and the light of the campfire made it possible to lead an active life during the dark hours and extend the "working day." The first stable social groups formed around the fire: here people shared food, told stories, exchanged knowledge and strengthened bonds between generations.` },
        { title: 'Fire as the center of culture', content: `With the appearance of permanent hearths, campsites changed their layout: the hearth became the core of the living space, around which places for sleeping, working and eating were grouped. Archaeologists believe that the first forms of symbolic communication emerged around the fire — the rudiments of language and ritual, since the evenings by the flames provided time for exchanging information.

Fire opened the way to the settlement of new territories: ancient people with fire could survive in the cold regions of Eurasia, where existence without heating and protection from frost was impossible. Later, fire became the basis of entire technological eras — from firing ceramics to smelting metals — but it all began with a simple smoldering coal brought into a cave.` },
        { title: 'Evidence in the archaeological record', content: `The key difficulty of the archaeology of fire is distinguishing natural wildfires from controlled fires. Scientists use a set of indicators: accumulations of ash and charcoal in a confined space, traces of burned floors that could not have arisen from a forest fire, and characteristic changes in soil color.

One of the best-known pieces of evidence is considered to be the Gesher Benot Ya'aqov cave in Israel (about 790 thousand years ago): there, scattered seeds, pits and burned flints were found that allow us to speak of a genuine hearth. Neanderthal sites, such as Abric del Pastor and Torralba, show charred plant remains testifying to the preparation of plant food and hot drinks.` }
      ],
      year: -1000000,
      yearDisplay: 'c. 1 million years ago',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Mastery and Systematic Use of Fire',
      category: 'Science & Technology',
      description: 'Homo erectus (Upright Man) was the first to learn how to preserve, maintain and then produce fire. The campfire became the center of the social life of the primitive community, a source of warmth in cold weather, protection from large predators and a means of thermal processing of food.',
      background: 'As ancient human populations moved beyond hot equatorial Africa into the harsher climatic zones of Eurasia, survival without an external source of heat became biologically impossible.',
      narrative: 'At first people borrowed fire from natural wildfires caused by lightning strikes or volcanic activity and kept watch over the hearth continuously for years. Over time, hominids learned to strike sparks from flint or to make fire by rubbing wood against wood.',
      chronology: [
        { time: '1.5–1.0 million years ago', detail: 'The first traces of hearths in the Wonderwerk cave (South Africa) and at the Koobi Fora site (Kenya).' },
        { time: '700,000 years ago', detail: 'The systematic use of hearths at the Gesher Benot Ya\'aqov site in Israel.' },
        { time: '400,000 years ago', detail: 'The widespread establishment of permanent cave hearths by Neanderthals and the ancestors of Homo sapiens in Europe.' }
      ],
      consequences: 'Food cooked over fire was absorbed many times faster and with less energy expenditure. This freed humans from the need to chew raw meat and fibers for 5–6 hours a day, freeing up time for communication, the development of speech, joint planning and the transmission of experience.',
      keyFigures: [
        { name: 'Homo erectus (Upright Man)', role: 'The first species to tame the flame' }
      ],
      fact: 'Thermal processing neutralized toxins in plants and destroyed parasites in raw meat, sharply increasing the life expectancy of hominids.',
      location: 'Africa / Middle East / Eurasia',
      quote: {
        text: 'Fire gave man the power that made him the master of nature.',
        author: 'Charles Darwin',
        context: '"The Descent of Man, and Selection in Relation to Sex"'
      },
      triviaQuiz: {
        question: 'What was the main biological consequence of cooking food over fire for human evolution?',
        options: [
          'An increase in the length of the digestive tract',
          'The reduction of the jaws and the freeing of energy for brain growth',
          'The loss of the sense of smell',
          'A slowdown of metabolism'
        ],
        correctIndex: 1,
        explanation: 'Boiling and roasting food made it easier to digest, reduced the size of the jaw muscles and allowed up to 20–25% of the body\'s total energy to be directed to feeding the growing brain.'
      },
      relatedEventIds: ['first-tools', 'homo-sapiens-origin']
    },

    'homo-sapiens-origin': {
      deepDive: [
        { title: 'The cradle of Homo sapiens', content: `The earliest fossil remains of Homo sapiens have been found in Morocco — at Jebel Irhoud, where the age of the finds reaches 300 thousand years. Together with the material from Omo Kibish (Ethiopia) and Florisbad (South Africa), they show that anatomically modern humans took shape in Africa, but not at a single point, rather through a process of dispersal and mixing across the entire continent.

The "African model" of evolution suggests that around 60–70 thousand years ago, small groups of Homo sapiens left Africa and, spreading across Eurasia, mixed with the Neanderthals and Denisovans already living there. This is why the genomes of modern non-Africans contain from 1 to 4% Neanderthal DNA — a memory of ancient contacts.` },
        { title: 'What distinguishes Homo sapiens', content: `Anatomically, Homo sapiens is distinguished by a high rounded skull, a flat face, a pronounced chin and a light skeleton adapted for long-distance travel. But the main thing is not the bones, but the abilities: abstract thinking, planning, symbolic communication and the transmission of knowledge.

Together with Homo sapiens, shell ornaments, ochre paints, engraved plaques and complex composite tools appear in the archaeological record. These are all signs of "behavioral modernity": the ability to live not only in the present, but also in the past and the future. It was precisely these cognitive abilities that allowed humans to populate all continents and adapt to any environment.` },
        { title: 'The riddle of the "social brain"', content: `The growth of intelligence went hand in hand with the increasing complexity of society. Hunting collectives, the exchange of marriage partners between groups, coalitions and mutual aid required the ability to predict the behavior of others. The "social brain hypothesis" asserts that the main factor in the evolution of intelligence was not natural conditions, but human relationships.

A large brain is an expensive luxury: it consumes about 20% of the body's total energy. Only an environment in which intelligence gave a real advantage could justify such costs — a complex society in which survival depended on cooperation, memory and communication. Language, art and religion grew out of the same social needs.` },
        { title: 'Debates about time and place', content: `The question of exactly when Homo sapiens became "modern" remains a subject of debate. Some researchers date the emergence of behavioral modernity to 80–50 thousand years ago and link it to a symbolic revolution; others, relying on finds in Africa, place its emergence much earlier — 160–100 thousand years ago.

It is likely that "brain" and "behavior" matured not in a single leap, but in a series of waves. Dispersal beyond Africa, contacts with other species of humans and the settlement of new ecological niches each time pushed forward the evolution of thought, culture and language.` }
      ],
      year: -300000,
      yearDisplay: 'c. 300,000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Appearance of Homo sapiens (Modern Humans)',
      category: 'Culture',
      description: 'The anatomical and genetic formation of modern Homo sapiens. The famous fossil finds at Jebel Irhoud (Morocco), Omo and Herto (Ethiopia) proved the pan-African cradle of the origin of our species.',
      background: 'The complex climatic fluctuations of the glacial and interglacial epochs of the Pleistocene stimulated the selection of individuals with a developed brain, flexible behavior, developed articulate speech and the ability for complex social cooperation.',
      narrative: 'Homo sapiens combined a developed temporal cortex, which provides planning and language, with a unique ability to believe in shared myths, abstract symbols and ideas. Around 70,000 years ago the so-called "Cognitive Revolution" began, after which sapiens populated all natural zones of the planet.',
      chronology: [
        { time: 'c. 315,000 years ago', detail: 'The remains of early Homo sapiens at Jebel Irhoud (Morocco) with a modern facial skeleton.' },
        { time: 'c. 200,000 years ago', detail: 'The population of the "Mitochondrial Eve" — the common genetic ancestor of all living humans through the maternal line.' },
        { time: 'c. 70,000 years ago', detail: 'The "Cognitive Revolution": the large-scale exodus of Homo sapiens from Africa and the settlement of all continents.' }
      ],
      consequences: 'Homo sapiens displaced or assimilated other archaic human species (Neanderthals, Denisovans), developed abstract thinking, art, mythology and language, and became the dominant biological species on the planet.',
      keyFigures: [
        { name: 'Homo sapiens (Modern Humans)', role: 'The only surviving species of the genus Homo' },
        { name: 'Jean-Jacques Hublin', role: 'Paleoanthropologist who discovered the oldest remains of Homo sapiens at Jebel Irhoud' }
      ],
      fact: 'All 8 billion people living on Earth today descend genetically from a small ancestral population of about 10–20 thousand individuals.',
      location: 'Jebel Irhoud (Morocco) / East Africa',
      archaeology: 'The skulls and flint blades from Jebel Irhoud are kept at the National Institute of Archaeology in Rabat.',
      relatedEventIds: ['cave-paintings-chauvet', 'neolithic-revolution']
    },

    'cave-paintings-chauvet': {
      deepDive: [
        { title: 'A cathedral of the Ice Age', content: `The Chauvet Cave in southern France, discovered by speleologists in 1994, became a scientific sensation: radiocarbon dating showed that its rock paintings were created about 36 thousand years ago — 15 thousand years earlier than was thought possible for such perfection. Both the drawings and the charcoal from the artists' torches are dated by carbon.

The cave contains more than 400 depictions of animals: lions, rhinos, horses, mammoths, bison and bears. The artists used ochre, charcoal and mineral pigments, and the walls curve naturally, creating an illusion of movement and volume — a technique that would later be called "French mobile art."` },
        { title: 'Masters, not "naive savages"', content: `Analysis of the drawings shows that their authors possessed professional techniques: shading, incising, using the bulges of the rock to convey the relief of animals, observing perspective and composition. Chauvet contains depictions of lions with turned heads — a pose conveying movement that we are used to seeing in cinema.

It is also astonishing that the artists returned to the cave over millennia, renewing the drawings. This testifies to the existence of a stable cultural tradition and, probably, the ritual veneration of the place. The cave was not a random shelter, but a sanctuary to which generations of people returned.` },
        { title: 'What the drawings meant', content: `The meaning of the rock paintings remains a mystery. Hypotheses range from "hunting magic" — drawings as a tool for influencing the prey — to ideas about shamanic visions and the first maps of the territory. In Chauvet, where predators predominate — lions and bears — hunting magic explains far from everything.

Perhaps the caves were "archives" of knowledge: accurate depictions of animal behavior helped the young learn the habits of beasts, and the older generation pass on information. Specialists note that the figures are often superimposed on each other in a strict order, which may reflect the structure of a myth or a calendar.` },
        { title: 'Conservation and heritage', content: `To preserve the microclimate of the cave, the original is closed to visitors; a faithful replica — "Chauvet Cave 2" (Pont d'Arc) — was built for the public. This decision made it possible to preserve both the fragile drawings and unique traces — handprints, footprints and even broken stalagmites shattered for ritual purposes.

Chauvet radically changed ideas about the capabilities of Ice Age humans. It proved that the capacity for complex art, symbolism and abstraction is not a late "invention" of the first civilizations, but an innate property of Homo sapiens, existing long before the first cities and states.` }
      ],
      year: -36000,
      yearDisplay: 'c. 36,000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'Masterpieces of Rock Art (Chauvet Cave)',
      category: 'Art',
      description: 'The oldest known gallery of monumental prehistoric art. In the Chauvet Cave in southern France, hundreds of realistic wall panels with depictions of woolly rhinos, cave lions, mammoths, bison and bears have been preserved, using light and shade and conveying the dynamics of running.',
      background: 'The Upper Paleolithic era (Aurignacian culture) was marked by an explosion of symbolic thinking, the appearance of religious-magical initiation rituals and hunting magic.',
      chronology: [
        { time: 'c. 36,000 BCE', detail: 'The first stage of creating the cave frescoes with charcoal and ochre in the halls of the cave.' },
        { time: 'c. 31,000 BCE', detail: 'The second stage of visits to the cave by artists of the Gravettian culture.' },
        { time: 'c. 21,500 BCE', detail: 'A rockfall hermetically sealed the entrance to the cave for tens of thousands of years until its discovery in 1994.' }
      ],
      consequences: 'The discovery of Chauvet refuted the theory of the primitiveness of early art: primitive artists already possessed the most complex techniques of perspective, gradient shading and the rendering of anatomical muscle relief 36 thousand years ago.',
      keyFigures: [
        { name: 'Jean-Marie Chauvet, Eliette Brunel, Christian Hillaire', role: 'French speleologists who discovered the untouched cave in 1994' }
      ],
      fact: 'The artists first scraped off the upper dirty layer of limestone from the cave walls, creating a perfectly clean white background for the charcoal drawings.',
      location: 'The gorge of the Ardèche river, southern France',
      quote: {
        text: 'After the Paleolithic caves we have created nothing new.',
        author: 'Pablo Picasso',
        context: 'After visiting the Paleolithic paintings'
      },
      relatedEventIds: ['homo-sapiens-origin', 'gobekli-tepe']
    },

    'gobekli-tepe': {
      deepDive: [
        { title: 'A sanctuary that turned history upside down', content: `Göbekli Tepe in southeastern Turkey is the oldest known monumental temple complex, built around 9600–8200 years BCE. Its T-shaped stone pillars, up to 5.5 meters high and weighing up to 20 tons, are decorated with carvings: foxes, snakes, boars, birds and abstract symbols. The most striking thing is this: it was all created before agriculture, by groups of hunter-gatherers.

The discovery overturned the idea that cities and monuments appeared only after the "Neolithic Revolution." Göbekli Tepe proves the opposite: first people created the temple, and only around it — sedentary life, food production and the first settlements. Monumental construction may have been the cause of the transition to agriculture, not its consequence.` },
        { title: 'How it was built before the wheel', content: `The construction of the complex required enormous organization of labor: the boulders were quarried in limestone quarries hundreds of meters away, cut, dragged and raised vertically. Without the wheel, draft animals and writing, thousands of people had to work in coordination for generations.

Archaeologists believe that Göbekli Tepe was a common ritual center for dozens of communities that gathered here in certain seasons. Hosting guests required enormous reserves of food — probably, the first experiments in the domestication of cereals and brewing were connected precisely with the need to feed crowds at ritual festivals.` },
        { title: 'Symbols and meanings', content: `The carvings of Göbekli Tepe are not mere decoration. The recurring depictions of predators and abstract pictograms are interpreted by some researchers as the oldest system of transmitting information: possible calendars, diagrams of the universe or omens. The variety of symbols points to the existence of a stable mythology and shared rituals.

A special place is occupied by the depictions of the fox and the snake — probable patron spirits. The direction of the compositions and the orientation of the pillars may be connected with observation of the sky: the complex was also used as an observatory for tracking the seasons, which was vitally important for hunters.` },
        { title: 'Why the temple was buried', content: `One of the most intriguing mysteries is why Göbekli Tepe was deliberately buried under thousands of cubic meters of earth around 8000 BCE. The filling was carried out in a certain order, which points to a considered ritual of "closing" the sanctuary. Perhaps the transition to agriculture changed the worldview, and the old hunting cults lost their meaning.

The closing of the temple coincides in time with the spread of settled farming villages and the appearance of more complex social structures. Göbekli Tepe remains only partially excavated: geophysical surveys show that most of the complex is still hidden under the mound, and future excavation seasons will undoubtedly bring new sensations.` }
      ],
      year: -9500,
      yearDisplay: 'c. 9500 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Göbekli Tepe Temple Complex ("Potbelly Hill")',
      category: 'Culture',
      description: 'The oldest known monumental sanctuary in the world, built by hunter-gatherers 6,000 years before Stonehenge and 7,000 years before the Egyptian pyramids. The complex consists of circular stone walls and massive T-shaped megaliths weighing up to 20 tons, adorned with fine reliefs of lions, boars, foxes, vultures and scorpions.',
      background: 'Before the discovery of Göbekli Tepe, historians believed that monumental architecture and religion arose only after the transition to settled farming. The find proved the opposite: it was precisely the need for shared rituals and the erection of temples that prompted hunters to unite and domesticate wild cereals.',
      chronology: [
        { time: 'c. 9600–9000 BCE', detail: 'Construction of the oldest layer III with giant monolithic T-shaped columns.' },
        { time: 'c. 8500 BCE', detail: 'Erection of smaller rectangular sanctuaries (layer II).' },
        { time: 'c. 8000 BCE', detail: 'The mysterious and deliberate burial of the entire complex under hundreds of tons of fill earth by its own builders.' }
      ],
      consequences: 'A revolution in archaeology and anthropology: it was proven that religion and sacred centers of attraction were the root cause of the transition to sedentary life and agrarian civilization, not their consequence.',
      keyFigures: [
        { name: 'Klaus Schmidt', role: 'German archaeologist who led the large-scale excavations of Göbekli Tepe from 1995' }
      ],
      fact: 'The T-shaped pillars symbolize stylized human figures: on their lateral faces, carved arms with belts and loincloths are clearly visible.',
      location: 'Şanlıurfa, southeastern Anatolia, Turkey',
      archaeology: 'The sanctuary is inscribed on the UNESCO World Heritage list; artifacts and sculptures are exhibited at the Şanlıurfa Archaeology Museum.',
      relatedEventIds: ['neolithic-revolution']
    },

    'neolithic-revolution': {
      deepDive: [
        { title: 'The great transition to settled life', content: `The Neolithic Revolution is not a one-off "leap" but a long process stretched over millennia, during which humanity moved from hunting and gathering to farming, herding and settled life. It all began in the "Fertile Crescent" — a belt of hilly lands from the Mediterranean to the Zagros, where the wild ancestors of wheat, barley, lentils and peas grew.

Around 9000 BCE people began to systematically sow and harvest cereals. Genome studies have shown that the domestication of wheat took more than a single generation: people unconsciously selected plants with non-shattering ears and large grains, turning a wild species into a cultivated one over hundreds of years of selection.` },
        { title: 'An economy of a new type', content: `Agriculture changed the very principle of subsistence. Hunting requires mobility; farming requires permanence: crops must be guarded, watered and harvested. Villages arose with granaries, ovens for baking bread and tools — sickles with flint inserts and grinding stones.

Together with agriculture, animal husbandry developed: domesticated goats, sheep, pigs and cattle provided meat, milk, wool and draft power. The appearance of food "surpluses" led to population growth, the division of labor and the first forms of exchange — the rudiments of trade and property.` },
        { title: 'The price of change', content: `The transition to agriculture also had a dark side. Paleoanthropological data show that early farmers were shorter and more often suffered from caries, anemia and infections than hunter-gatherers. A monodiet of cereals impoverished the diet, and crowding in villages created ideal conditions for epidemics.

At the same time, settled life also brought advantages: greater demographic stability, the accumulation of knowledge, the development of crafts and architecture. The equality of hunters gave way to property stratification: chiefs, priests and the first slaves appeared. Man traded the freedom of the nomad for the security and progress of the settler.` },
        { title: 'Spread across the planet', content: `From the "Fertile Crescent," agriculture spread in waves: into Europe — through the Balkans and along the Danube; into Asia — eastward and southward. Each culture adapted the new technologies to its own conditions: in China, rice and millet were domesticated; in the Andes, potatoes and maize; in Africa, sorghum and fonio millet.

Genetic studies show that the transition to agriculture was often accompanied by the migration of farmers and mixing with local hunters. Thus in Europe, the "Neolithic Revolution" took place in waves of settlement from Anatolia. The result was a global shift that determined the demography, technology and social structure of all subsequent civilizations.` }
      ],
      year: -9000,
      yearDisplay: 'c. 9000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Neolithic Agrarian Revolution (Fertile Crescent)',
      category: 'Science & Technology',
      description: 'The greatest transition in the history of humanity from an appropriating economy (wandering hunting and gathering) to a producing economy (farming and animal husbandry). The domestication of einkorn wheat, barley, sheep, goats and pigs led to the emergence of permanent villages, a demographic boom and a surplus of food.',
      background: 'The end of the last glacial period and the warming of the climate created unique ecological conditions in the foothills of the Taurus and Zagros in the Levant and Mesopotamia, where wild cereals grew in abundance.',
      chronology: [
        { time: 'c. 9500–9000 BCE', detail: 'The first sowing of wild wheat (emmer and einkorn) and legumes in the Levant (Jericho, Tell Aswad).' },
        { time: 'c. 8500 BCE', detail: 'The domestication of goats and sheep in the Zagros mountains.' },
        { time: 'c. 7500 BCE', detail: 'The heyday of the proto-city of Çatalhöyük in Anatolia with a population of up to 8,000 people.' }
      ],
      consequences: 'The appearance of private property, class stratification, crafts (pottery, metallurgy, weaving), institutions of power, armies, cities and, ultimately, the first states.',
      civilizationInfo: {
        civilizationName: 'Natufian culture and the first farmers of the Levant',
        centersAndCapitals: 'Jericho (Tell es-Sultan), Ain Ghazal, Jarmo, Çayönü',
        socioEconomicStructure: 'Transition from egalitarian clan communities to settled clans; the birth of labor specialization (farmers, herders, flint masters); the appearance of the institution of chiefs and priests.',
        developmentStages: [
          'Early Natufian semi-nomadic gathering of wild cereals (12500–9500 BCE)',
          'Pre-Pottery Neolithic A (PPNA) — the first granaries and fortifications of Jericho (9500–8500 BCE)',
          'Pre-Pottery Neolithic B (PPNB) — the domestication of livestock and spread across the Middle East (8500–6500 BCE)'
        ],
        majorContributions: ['The selective breeding of cereal crops (wheat, barley)', 'The domestication of livestock', 'The first monumental stone fortification (the Tower of Jericho)', 'The storage of grain in silo pits']
      },
      politicsInfo: {
        stateSystem: 'Primitive clan democracy / Emerging chiefdoms',
        rulingDynastyOrLeaders: 'Councils of clan elders, tribal chiefs and keepers of cult sanctuaries',
        keyReforms: [
          'The formation of the first systems for redistributing the communal grain fund',
          'The consolidation of sacred clan rights to cultivated land plots and water sources',
          'The emergence of intertribal exchange of obsidian, salt and turquoise'
        ],
        ideologyOrPhilosophy: 'The cult of fertility (the Great Mother Goddess), the ancestor cult (keeping plastered skulls in dwellings).'
      },
      keyFigures: [
        { name: 'V. Gordon Childe', role: 'Australian archaeologist who first coined the term "Neolithic Revolution" in 1923' }
      ],
      fact: 'Jericho is considered the oldest continuously inhabited fortified settlement in the world: its stone defensive tower was built around 8300 BCE.',
      location: 'The Fertile Crescent (Levant, Anatolia, Mesopotamia)',
      triviaQuiz: {
        question: 'What was the fundamental outcome of the Neolithic Revolution?',
        options: [
          'The invention of the steam engine',
          'The transition from hunting and gathering to farming and animal husbandry',
          'The creation of alphabetic writing',
          'The discovery of America'
        ],
        correctIndex: 1,
        explanation: 'The Neolithic Revolution is the fundamental civilizational leap from wandering gathering to settled food production.'
      },
      relatedEventIds: ['gobekli-tepe', 'catal-hoyuk-proto-city', 'cuneiform-writing']
    },

    'catal-hoyuk-proto-city': {
      deepDive: [
        { title: 'A city without streets', content: `Çatalhöyük (Konya, Turkey) is the largest known Neolithic proto-city, which existed around 7400–6200 BCE and reached, by estimates, 8–10 thousand inhabitants. Its unique layout has no parallels: the houses were packed tightly against one another, with no streets, and people entered the dwellings through an opening in the roof by a wooden ladder.

The absence of a street network means the absence of a single "state" center: scholars consider Çatalhöyük an "anarchic" community of equal households. Each house had its own oven, hearth and granary, and rebuildings went on as the family grew — walls were demolished and raised anew on the same foundations.` },
        { title: 'The art and religion of the community', content: `Inside the houses, archaeologists found hundreds of wall paintings, clay figurines and reliefs. Depictions of bulls, rams, deer and female figures, often grouped into compositions, are interpreted as religious symbols of fertility and hunting cults. The "rooms with horns" — hearths adorned with real bull horns — clearly had a sacred meaning.

A special place is occupied by the "bull" symbols: the bull was the main sacred animal, associated with male strength and the cosmic order. The famous figurine of the "Goddess seated on a throne" with leopards points to a developed cult of a female deity and, possibly, the matrilineal character of the society.` },
        { title: 'Health and daily life of the first townspeople', content: `The study of hundreds of skeletons has given a rare picture of the life of Neolithic townspeople. The people of Çatalhöyük lived on average to 35–40 years, suffered from ankylosis, arthritis and injuries — probably due to roof collapses and heavy labor. Children were buried beneath the floors of houses, adults inside the dwellings, and ochre was applied to the bodies of the dead.

Significantly, no traces of mass violence or weapons for war have been found at Çatalhöyük — the city was peaceful for its time. The egalitarianism of social roles is confirmed by the uniform manner of burials and the absence of "palaces." Nevertheless, a division of labor existed: specialists in flint, obsidian and hides were clearly distinguished.` },
        { title: 'The obsidian trade', content: `The main "export commodity" of Çatalhöyük was volcanic obsidian from the Hasan Dağ volcano — black glass with perfectly sharp edges. Isotopic analysis showed that obsidian from Çatalhöyük reached the shores of the Mediterranean Sea, that is, long-distance exchange routes existed.

In exchange, the community received shells, flint, alabaster and turquoise. Such trade required trust between distant groups and became an early form of economic ties. Later Çatalhöyük was abandoned, but its discovery in 1958 by the archaeologist James Mellaart, and then the large-scale excavations of Ian Hodder, radically changed ideas about Neolithic societies.` }
      ],
      year: -7500,
      yearDisplay: 'c. 7500 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Heyday of Çatalhöyük: the First Proto-Cities and Customary Law',
      category: 'Culture',
      description: 'The largest and best-preserved Neolithic settlement in southern Anatolia. A city without streets, where tightly adjoining mudbrick houses formed a continuous fortress, and residents moved across flat roofs and descended into the houses by leaning ladders. Up to 8,000–10,000 people lived in Çatalhöyük, developing the metallurgy of lead and copper, weaving and trade in Anatolian obsidian.',
      background: 'The concentration of the farming population on the fertile Konya plain near the Çarşamba river stimulated the appearance of the first large-scale forms of collective urban living.',
      chronology: [
        { time: 'c. 7500 BCE', detail: 'The founding of the oldest layers of the settlement on the eastern mound.' },
        { time: 'c. 6500 BCE', detail: 'The peak of prosperity: the creation of wall paintings with the eruption of the Hasan Dağ volcano and figurines of fertility goddesses.' },
        { time: 'c. 5700 BCE', detail: 'The shift of the population to the western mound and the gradual decline of the settlement.' }
      ],
      consequences: 'The first experience in history of the dense urban coexistence of thousands of people not bound by blood kinship, the development of the most ancient norms of customary neighborly law and sanitary regulations.',
      civilizationInfo: {
        civilizationName: 'Anatolian Neolithic culture',
        centersAndCapitals: 'Çatalhöyük, Hacılar, Aşıklı Höyük',
        socioEconomicStructure: 'An egalitarian society without pronounced social or gender inequality: the sizes of the houses were identical, and the diet of men and women did not differ.',
        developmentStages: [
          'Early Çatalhöyük East (7500–6700 BCE) — the development of the obsidian craft',
          'Classical Çatalhöyük (6700–6000 BCE) — monumental wall painting, bull reliefs',
          'Late Çatalhöyük West (6000–5500 BCE) — painted pottery'
        ],
        majorContributions: ['Dense terraced architecture without outer walls', 'Early metallurgy of lead and copper', 'The sanctuaries of the Goddess on the leopard throne', 'Cartography (the oldest city plan in a fresco)']
      },
      politicsInfo: {
        stateSystem: 'Communal self-government / Neighborly egalitarian community',
        rulingDynastyOrLeaders: 'General assemblies of the inhabitants of the rooftop quarters, priestesses of matriarchal cults',
        keyReforms: [
          'The formation of the first customs of neighborly settlement of disputes over the boundaries of roofs and chimneys',
          'Unified ritual rules for burying deceased relatives beneath the clay floors of living rooms',
          'The regulation of international trade in obsidian with the Mediterranean and Mesopotamia'
        ],
        ideologyOrPhilosophy: 'The sacralization of the domestic hearth, the bull cult (bucrania) and veneration of the female creative principle.'
      },
      keyFigures: [
        { name: 'James Mellaart', role: 'British archaeologist who discovered Çatalhöyük in 1958' },
        { name: 'Ian Hodder', role: 'Leader of the international research project Çatalhöyük Research Project' }
      ],
      fact: 'Not a single trace of military destruction, weapons for war between people, or signs of violent death has been found at Çatalhöyük, which testifies to a millennium of peaceful coexistence.',
      location: 'The Konya plain, southern Turkey',
      archaeology: 'The famous terracotta statuette "Seated Woman of Çatalhöyük" (c. 6000 BCE) is kept in the Museum of Anatolian Civilizations in Ankara.',
      relatedEventIds: ['neolithic-revolution', 'cuneiform-writing']
    },

    'homo-erectus-migration': {
      deepDive: [
        { title: 'The first traveler in history', content: `Homo erectus was the first species of humans to leave Africa. Around 1.8 million years ago its populations moved north through the Levant and the Caucasus, reached Georgia (Dmanisi) by 1.7 million years, and Indonesia (Java) by 1.6 million. These migrations became the first "wave" of human exploration of the planet.

They migrated not so much "according to plan" as in pursuit of climate change, food resources and demographic pressure. Crossing rivers and deserts, erectus retained only a few of the skills of its African ancestors, but gained an adaptability that allowed it to live in different ecosystems — from savannas to subtropical forests.` },
        { title: 'A body built for long journeys', content: `The anatomy of Homo erectus was ideally suited for moving over long distances: long legs, a narrow pelvis, tall stature (up to 1.8 m) and a developed system of sweating that allowed cooling down while running in a hot climate. Scientists call it the first "long-haul driver" among hominids.

The brain volume of erectus grew to 900–1100 cm³ — twice as much as that of the early australopithecines. It is believed that such a "device" allowed it to master the technology of Acheulean hand axes — bifacial tools, standardized and made to a single pattern for tens of thousands of years.` },
        { title: 'Hearths and sites across Eurasia', content: `The sites of erectus are associated with the oldest evidence of the use of fire (the Zhoukoudian cave in China, Swartkrans in South Africa) and systematic hunting of large animals: horses, deer, elephants. Huge accumulations of bones with traces of butchering show that these people hunted in an organized manner and shared the catch.

Dmanisi in Georgia is one of the oldest cemeteries of the genus Homo outside Africa: five skulls 1.8 million years old were found there, among them the skull of a teenager together with a toothless old individual. Such finds testify to care for the weak members of the group — a sign of the development of social bonds.` },
        { title: 'Legacy and the mystery of extinction', content: `Homo erectus existed for almost two million years — longer than any other species of humans — and died out only about 100 thousand years ago on the island of Java. Some populations that settled isolated islands (the Hobbit — Homo floresiensis) survived until 50 thousand years ago.

Its descendants — the "cousins" Neanderthals and Denisovans — inherited and developed many of the adaptations of erectus. When Homo sapiens spread across Eurasia, it encountered the descendants of these first travelers and partially interbred with them. Thus the "first exit from Africa" became not a dead end, but the foundation of all subsequent human history.` }
      ],
      year: -1800000,
      yearDisplay: 'c. 1.8 million years ago',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Dispersal of Homo erectus: the First Exodus from Africa',
      category: 'Geography',
      description: 'Homo erectus (Upright Man) became the first hominid to leave the African cradle and populate vast expanses of Eurasia — from the Caucasus and Georgia (the Dmanisi site) to China (Zhoukoudian) and the islands of Indonesia (Java). This "first exodus" stretched over hundreds of thousands of years and became the greatest migration event in the history of the human race.',
      background: 'Increased mobility and brain growth allowed Homo erectus to adapt to the most varied climatic zones: from hot savannas to temperate forests. A large body, long legs and the ability to make long journeys made it the first truly "cosmopolitan" species of humans.',
      narrative: 'Groups of hunter-gatherers advanced generation after generation along coasts and river valleys, without realizing that they were discovering new continents. Over a million years, the descendants of settlers from East Africa reached the shores of the Pacific Ocean and turned into separate local variants of the species.',
      chronology: [
        { time: 'c. 1.85 million years ago', detail: 'The Dmanisi site in Georgia — the oldest evidence of the presence of hominids outside Africa.' },
        { time: 'c. 1.6 million years ago', detail: 'Homo erectus reaches Java (Southeast Asia).' },
        { time: 'c. 770,000 years ago', detail: 'Populations of Homo erectus settle the Zhoukoudian cave near Beijing ("Peking Man").' }
      ],
      consequences: 'The dispersal led to the formation of isolated populations that evolved into different species: Neanderthals in Europe, Denisovans in Asia, and ultimately prepared the ground for the emergence of Homo sapiens.',
      keyFigures: [
        { name: 'Homo erectus (Upright Man)', role: 'The first species of humans to disperse widely across Eurasia' },
        { name: 'Eugène Dubois', role: 'Dutch anatomist who discovered "Java Man" in 1891' }
      ],
      fact: 'At Dmanisi, hominid skulls 1.8 million years old with a brain of only about 600–700 cubic cm have been found — roughly half the brain volume of a modern human.',
      location: 'Dmanisi (Georgia), Java (Indonesia), Zhoukoudian (China)',
      archaeology: 'The Homo erectus specimens from Dmanisi are kept in the Georgian National Museum in Tbilisi.',
      triviaQuiz: {
        question: 'Which species of ancient humans made the first major exodus from Africa?',
        options: ['Homo habilis', 'Homo erectus', 'Australopithecus', 'Homo sapiens'],
        correctIndex: 1,
        explanation: 'It was Homo erectus (Upright Man) that first dispersed widely across Eurasia about 1.8 million years ago.'
      },
      relatedEventIds: ['first-tools', 'homo-sapiens-origin']
    },

    'neanderthals-europe': {
      deepDive: [
        { title: 'Lords of glacial Europe', content: `Neanderthals — the closest "cousins" of Homo sapiens — inhabited Europe, the Middle East and Central Asia roughly 400–40 thousand years ago. Adapted to the cold, they possessed a stocky body, a wide nose and short limbs that minimized heat loss.

It was the Neanderthals who created the Mousterian culture with its characteristic stone flakes and points. They hunted mammoths, bison, deer and woolly rhinos, surviving glacial maxima thanks to fire, warm clothing made of hides and the effective organization of the hunt.` },
        { title: 'Not "cave savages"', content: `For a long time Neanderthals were depicted as primitive savages, but modern research has destroyed this stereotype. Neanderthals buried their dead with grave goods and flowers, made ornaments from shells and eagle claws, used mineral paints and possibly possessed musical instruments — bone flutes.

DNA analysis showed that Neanderthals had the FOXP2 gene associated with speech, and the structure of the hyoid bone and auditory ossicles is practically indistinguishable from the human one. All this indicates that Neanderthals possessed language, culture and a complex social life.` },
        { title: 'Care and medicine', content: `One of the most humane aspects of Neanderthal life is the care for the sick and the elderly. Skeletons with healed fractures, an amputated arm, arthritis and blindness show that infirm members of the community were fed, protected and treated for years.

Known are "La Chapelle-aux-Saints" and "Shanidar": the burial of a man with an abundant set of flower pollen is interpreted as the oldest ritual of remembrance. Traces of medicinal plants on teeth, for example chamomile, indicate the use of natural remedies to relieve pain.` },
        { title: 'Disappearance: displacement or interbreeding', content: `Around 40 thousand years ago the Neanderthals disappear, and Homo sapiens takes their place. The reasons are a combination of demographic, ecological and cultural factors: climatic fluctuations, competition for resources, disease, and possibly violence. However, genetics has shown that a complete disappearance did not occur.

Between 47 and 65 thousand years ago, Neanderthals and sapiens exchanged genes: in the genomes of modern non-Africans, from 1 to 4% of DNA is of Neanderthal origin. Some of these genes provide protection against disease — differences in the immune system. The Neanderthals did not "vanish without a trace" — their legacy continues to live in each of us.` }
      ],
      year: -400000,
      yearDisplay: 'c. 400,000 – 40,000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'Neanderthals: Culture, Hunting and the Mystery of Their Disappearance',
      category: 'Culture',
      description: 'For hundreds of thousands of years, Neanderthals (Homo neanderthalensis) were the masters of glacial Europe and the Middle East. They hunted mammoths and deer, made complex stone tools (Mousterian), buried their dead with rituals, adorned themselves with ornaments and probably possessed the rudiments of language.',
      background: 'The harsh climate of the last glaciation forced Neanderthals to develop a powerful physique, short limbs and unique adaptations to the cold. Their range extended from Iberia to Siberia.',
      narrative: 'For millennia, Neanderthals and Homo sapiens arriving from Africa coexisted and even interbred, as evidenced by the 1–4% of Neanderthal genes in the genomes of modern humans. Around 40,000 years ago the Neanderthals finally disappeared, giving way to Homo sapiens.',
      chronology: [
        { time: 'c. 400,000 years ago', detail: 'The appearance of the archaic ancestors of the Neanderthals (hominids from Sima de los Huesos in Spain).' },
        { time: 'c. 100,000 years ago', detail: 'The heyday of the Mousterian stone industry and burial rituals (Shanidar cave, Iraq).' },
        { time: 'c. 40,000 years ago', detail: 'The disappearance of the last Neanderthals in Gibraltar and on the Crimean Peninsula.' }
      ],
      consequences: 'The genetic contribution of the Neanderthals influenced the immune system of modern Europeans and Asians. Their disappearance remains one of the main mysteries of paleoanthropology.',
      culturalImpact: 'The Neanderthals left the oldest known evidence of symbolism: ornaments, the use of paints and care for the sick and the elderly (the skeleton of the "old man of Shanidar" with signs of long-term care).',
      keyFigures: [
        { name: 'Homo neanderthalensis', role: 'The indigenous human species of glacial Europe' },
        { name: 'Johann Fuhlrott', role: 'A schoolteacher from Düsseldorf who discovered the first Neanderthal skeleton in 1856 in the Neander Valley' }
      ],
      fact: 'The Neanderthals possessed the ability to make glue from birch tar by heating the bark — a technology once thought to be available only to sapiens.',
      location: 'Europe, the Middle East, Central Asia',
      archaeology: 'The genetic decoding of Neanderthal DNA from the Vindija cave in Croatia (2010) brought Svante Pääbo the Nobel Prize.',
      relatedEventIds: ['homo-erectus-migration', 'homo-sapiens-origin']
    },

    'peopling-of-australia': {
      deepDive: [
        { title: 'The first sea voyage in history', content: `The settlement of Australia around 50 thousand years ago is the first confirmed case in history of long-distance seafaring. Even at the low sea level of the glacial period, Australia was separated from Asia by a water expanse at least 70–90 kilometers wide. People had to deliberately build rafts or boats and plan the crossing.

Archaeological finds at Madjedbebe (Northern Territory) and Malangangerr (Western Australia) date the settlement to 50–65 thousand years ago. The inhabitants of the first "maritime empire" spread across the continent over several millennia — from tropical forests to deserts.` },
        { title: 'A seafaring people from Sahul', content: `In the Pleistocene, Australia and New Guinea formed the single continent of Sahul, and the Indonesian archipelago a bridge of islands. People crossed the straits, moving in "island hops," and each such crossing required the ability to build vessels and navigate by the stars and currents.

Traces of very early exploitation of marine resources are found on the islands: shell middens, harpoons, nets. The discovery of the Jerimalai cave (Timor) with fishing gear 42 thousand years old showed that seafaring skills were developed in the region long before the appearance of such technologies in Europe.` },
        { title: 'The first inhabitants and the megafauna', content: `The first Australians found a continent inhabited by giant animals: two-ton marsupial lions, diprotodons (the size of a rhino), giant monitor lizards and ostrich-like birds. The fate of this megafauna is a subject of debate: part of the species died out by 40–45 thousand years ago, and the main "suspects" are hunting and slash-and-burn agriculture.

The Aborigines practiced "fire-stick farming": burning off areas to renew vegetation and attract game. Although fires changed the landscapes, the rate of extinction of large animals may have accelerated precisely because of the combination of climatic changes and human activity.` },
        { title: 'The oldest culture in the world', content: `The Aborigines of Australia have preserved a continuous cultural tradition for about 50 thousand years — the longest in human history. Oral traditions passed down from generation to generation describe landscapes and events that science has only recently confirmed: for example, myths about the "Great Flood" agree with the flooding of coastal plains at the end of the glacial period.

Genetic studies show that the Australian Aborigines are the direct descendants of the first settlers, who long remained isolated. Their art — from rock paintings (the Bradshaw/Bubujuu cave, the oldest of which are more than 17 thousand years old) to complex kinship systems and "songlines" — is the living heritage of the first settlement of the continent.` }
      ],
      year: -50000,
      yearDisplay: 'c. 50,000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Settlement of Australia: the First Sea Voyage in History',
      category: 'Geography',
      description: 'The ancestors of the Australian Aborigines crossed the water barriers separating Sahul (the united Australia and New Guinea) from Southeast Asia on rafts or boats. This first documented sea voyage in human history gave rise to a continuous culture that has survived on the continent to this day.',
      background: 'The fall of the sea level in the glacial epoch reduced the distances between islands, but no complete "dry route" to Australia existed: at least 90 km of open water had to be crossed by some kind of craft.',
      narrative: 'The brave seafarers of the Paleolithic era probably used rafts made of bundles of bamboo, watching the currents and migratory birds. Having reached the new continent, they quickly mastered it and created one of the oldest continuous cultural traditions on the planet.',
      chronology: [
        { time: 'c. 65,000 years ago', detail: 'The dating of the Madjedbebe site (Arnhem Land) — the oldest traces of humans in Australia.' },
        { time: 'c. 50,000 years ago', detail: 'The spread of the ancestors of the Aborigines across the entire continent.' },
        { time: 'c. 6,000 years ago', detail: 'The separation of Tasmania from the mainland and the isolation of the Tasmanians for 10,000 years.' }
      ],
      consequences: 'Australia became an example of how an isolated population of hunter-gatherers creates a complex mythology of the "Dreamtime" and a unique hunting technology (the boomerang).',
      culturalImpact: 'The rock art of Arnhem Land and the Kimberley spans tens of thousands of years and is considered the oldest continuous artistic tradition in the world.',
      keyFigures: [
        { name: 'The ancestors of the Australian Aborigines', role: 'The first seafarers in the history of humanity' }
      ],
      fact: 'Until the arrival of Europeans, the Aborigines of Australia knew no metals, the wheel or writing, yet their oral traditions preserve memories of real events tens of thousands of years old.',
      location: 'The Australian continent (Sahul)',
      archaeology: 'The Madjedbebe site is recognized as the oldest archaeological evidence of the settlement of Australia.',
      relatedEventIds: ['homo-sapiens-origin', 'cave-paintings-chauvet']
    },

    'domestication-of-dog': {
      deepDive: [
        { title: 'Man\'s first friend', content: `The domestication of the wolf — probably the first and most ancient domestication of an animal in history — began, according to various estimates, 15–40 thousand years ago. The dog became the only animal that people tamed in the era of hunter-gatherers, before agriculture.

Genetic studies point to two centers of domestication — East Asia and the Middle East — which indicates independent processes in different populations. Perhaps the "friendship" began with wolves hanging around human campsites picking up food scraps, while people tolerated their presence for the sake of protection and early warning of danger.` },
        { title: 'A symbiosis beneficial to both sides', content: `Dogs received from humans a stable source of food and protection; humans received helpers in the hunt, watchdogs, "scavengers" at the campsites and a source of warmth on cold nights. Dogs smelled prey earlier than humans, drove it and guarded the trophies, which increased the efficiency of the hunt.

This mutual benefit created a unique emotional bond: dogs learned to understand human gestures and gaze better than wolves and even chimpanzees. Long joint evolution led to the appearance in dogs of the ability to "read" people, and in people — of a special hormonal reaction (oxytocin) upon contact with a dog.` },
        { title: 'The evolution of breeds and roles', content: `Over millennia, humans selected dogs for specific tasks: herding (shepherds), hunting (greyhounds, hounds), guarding, sledding and decorative. Geneticists have identified the genes responsible for size, behavior and coat colors, which changed under the pressure of selection.

Archaeology confirms the early roles: at Mesolithic sites, dogs buried together with humans have been found — including on Koster Island (USA), where a puppy was buried with a person 11,000 years ago. At Bonn-Oberkassel (Germany), a paired burial of a woman and a dog 14,000 years old was found — evidence of early emotional closeness.` },
        { title: 'The dog in the culture of humanity', content: `Of all animals, it is the dog that has entered culture most deeply: from the ancient Egyptian god Anubis with the head of a jackal and the Greek Cerberus to the heroes of adventure literature and symbols of loyalty. The dog is the only animal whose history is inseparably linked with the history of humans on all continents.

Today there are more than 400 breeds and about 900 million dogs in the world. Research continues to reveal new facets of the symbiosis: from psychotherapeutic effects to helping people with disabilities. Thousands of years of joint evolution have made the dog a true companion of humanity.` }
      ],
      year: -15000,
      yearDisplay: 'c. 15,000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'The Domestication of the Wolf: the First Companion Animal',
      category: 'Science & Technology',
      description: 'Gray wolves that attached themselves to the campsites of ancient hunters became the first domesticated animal in history — long before cows, sheep and pigs. The mutually beneficial alliance of humans and dogs gave rise to millennia of friendship between the two species.',
      background: 'By the end of the glacial period, wolves feeding on refuse near human campsites began a gradual rapprochement with people. The least aggressive individuals gained access to food and left offspring, while humans gained a faithful guard and a hunting helper.',
      narrative: 'The process of domestication lasted millennia: each generation of wolves became more tolerant of the presence of humans, until a strong emotional and working bond arose between the species.',
      chronology: [
        { time: 'c. 30,000 years ago', detail: 'Contested finds of ancient dog skulls in Belgium (Goyet cave) and Siberia (Razboinichya cave).' },
        { time: 'c. 15,000 years ago', detail: 'The reliable burial of a dog with a human at the Bonn-Oberkassel site (Germany).' },
        { time: 'c. 10,000 years ago', detail: 'The spread of domesticated dogs around the world together with human migrations.' }
      ],
      consequences: 'The dog became the first domesticated animal, anticipating the Neolithic Revolution. It was followed by the domestication of goats, sheep, pigs and cattle.',
      keyFigures: [
        { name: 'The gray wolf (Canis lupus)', role: 'The ancestor of all breeds of domestic dogs' }
      ],
      fact: 'According to DNA studies, the domestication of the wolf probably occurred in two centers — East Asia and the Middle East — independently of each other.',
      location: 'Eurasia',
      archaeology: 'The skeleton of a 27-year-old woman buried with a puppy in her arms at Bonn-Oberkassel is a touching testimony to the millennia-long bond between humans and dogs.',
      triviaQuiz: {
        question: 'Which animal was domesticated by humans first?',
        options: ['The horse', 'The dog (wolf)', 'The cow', 'The cat'],
        correctIndex: 1,
        explanation: 'The wolf became the first domesticated animal about 15,000 years ago, long before livestock and horses.'
      },
      relatedEventIds: ['neolithic-revolution']
    },

    'lascaux-cave-art': {
      deepDive: [
        { title: 'A discovery that became legend', content: `The Lascaux cave in southwestern France was discovered on 12 September 1940 by four teenagers following a dog. Inside, they found one of the most grandiose complexes of Paleolithic painting: about 600 wall paintings and 1,500 engravings created roughly 17 thousand years ago.

The artists used the irregularities of the rock to give the animals volume, employed ochre, hematite, charcoal and kaolin, grinding the minerals into powder and applying it with fingers, brushes of hair and "blowpipes" of hollow bone for spraying the paint. What is striking is not only the skill, but also the well-thought-out composition spread across the vaults of the "Hall of the Bulls."` },
        { title: 'The "Sistine Chapel" of the Paleolithic', content: `The comparison of Lascaux with the Sistine Chapel belongs to Abbé Breuil — one of the first researchers of the cave. The "Hall of the Bulls" depicts majestic aurochs up to 5.5 meters high, horses, deer and a mysterious creature with the head of a man and the body of a bull — possibly one of the oldest depictions of a "sorcerer" or shaman.

The palette of Lascaux includes not only monochrome but also polychrome compositions obtained by mixing ochre with hematite and charcoal. Researchers have reconstructed the technique: the outline was drawn with a charcoal "pencil," then the paint was poured, and for shading pieces of fur were used, giving the images softness and depth.` },
        { title: 'The meaning of the "painted menagerie"', content: `The meaning of the Lascaux paintings is still debated. The dominant hypotheses: magical hunting rituals, shamanic practices, the education of the young, calendar symbols. Interestingly, Lascaux has almost no depictions of deer with fawns, but many bulls and horses — probably the "main" prey and patron spirits.

Geometric signs — dots, rows of strokes, "tectiforms" (rectangular fields) — could have been a system for recording seasons or a diagram of the sky. The researcher M. Raphaël proposed an interpretation of part of the paintings as lunar calendars. The combination of realistic animals and abstract signs points to complex symbolic thinking.` },
        { title: 'Conservation and legacy', content: `After its discovery, Lascaux attracted up to 1,200 visitors a day; already by 1963, due to the deterioration of the microclimate (the appearance of mold and greenish deposits), the cave was closed to mass access. Since 1983, a faithful replica — Lascaux II — has been in operation, and in 2016 the large-scale center Lascaux IV with a full replica opened.

In 1979, Lascaux was inscribed on the UNESCO World Heritage list as part of the group "Prehistoric Sites and Decorated Caves of the Vézère Valley." The cave remains the object of intensive research: digital scanning makes it possible to study the drawings without disturbing the fragile microclimate and reveals new details of the mastery of ancient artists.` }
      ],
      year: -17000,
      yearDisplay: 'c. 17,000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'Lascaux Cave: the "Sistine Chapel" of the Paleolithic',
      category: 'Art',
      description: 'The largest and best-preserved gallery of Paleolithic painting in the Vézère valley (France). About 600 paintings and 1,500 engravings depict horses, deer, aurochs, bison and mysterious mythical creatures — evidence of the highest artistic skill of Ice Age hunters.',
      background: 'The Magdalenian culture that created the Lascaux paintings reached the peak of Upper Paleolithic art: realistic animal depictions, the use of wall relief and mineral paints.',
      narrative: 'The artists used ochre (red, yellow), manganese and charcoal, grinding them into powder and applying them with brushes of hair, sticks or by spraying through hollow bones. In the famous "Hall of the Bulls," the images reach five meters in length.',
      chronology: [
        { time: 'c. 17,000 BCE', detail: 'The creation of the paintings by Magdalenian hunters.' },
        { time: '12 September 1940', detail: 'Four teenagers discover the cave near Montignac.' },
        { time: '1963', detail: 'The closure of the cave to the public due to damage caused by the breathing of visitors; the construction of the faithful replica Lascaux II.' }
      ],
      consequences: 'The discovery of Lascaux radically changed the notion of the "primitive" hunters of the Stone Age, proving the existence of a developed aesthetics and symbolic thinking as early as 17,000 years ago.',
      keyFigures: [
        { name: 'Marcel Ravidat, Jacques Marsal, Georges Agniel, Simon Coencas', role: 'The teenagers who discovered the Lascaux cave in 1940' }
      ],
      fact: 'The painting "The Fallen Man" in the Lascaux shaft is one of the few Paleolithic depictions of a human: a figure with a bird\'s head falls before a bison wounded by a spear.',
      location: 'Montignac, Dordogne department, France',
      archaeology: 'The Lascaux cave is inscribed on the UNESCO World Heritage list; the faithful replica Lascaux IV (2016) is open to tourists.',
      quote: {
        text: 'Our ancestors were not savages locked in caves — they were artists who mastered the entire palette of the colors of the earth.',
        author: 'André Leroi-Gourhan',
        context: 'The French archaeologist on Paleolithic art'
      },
      relatedEventIds: ['cave-paintings-chauvet', 'gobekli-tepe']
    },

    'stonehenge-monument': {
      deepDive: [
        { title: 'A construction spanning a millennium', content: `Stonehenge (Wiltshire, England) was built in several stages from roughly 3000 to 1500 BCE. Initially it was a circular ditch with wooden posts; then a ring of "bluestones" (spotted dolerite from Wales, 250 km away); later, giant sarsens capped with stone lintels.

The transport of the stones is one of the greatest engineering feats of antiquity. Sarsens weighing up to 25 tons were hauled from Marlborough Downs 30 km away; the bluestones — 250 km by land and water. To erect the vertical blocks, mounds and levers were used; for the lintels, lifting platforms. The construction required thousands of workers and a developed organization of labor.` },
        { title: 'An astronomical observatory', content: `Already in the 18th century, William Stukeley suggested that Stonehenge was connected with astronomy. The precise orientation of the complex to the sunrise on the day of the summer solstice and the sunset at the winter solstice is confirmed by many years of observations: the main axis runs exactly along the line of the sunrise on 21 June.

New research (2020s) has identified among the stones of Stonehenge elements adjusted so that the sun's rays pass along them at the solstices. Some scholars see in the complex not only an observatory but also a 365-day "calendar" linked to the agricultural cycle and the seasons.` },
        { title: 'A ritual landscape', content: `Stonehenge is only the center of a vast sacred landscape. Nearby are barrows, tombs and the famous Durrington Walls henge with a settlement, as well as the wooden complex "Woodhenge." A recently discovered giant circular ditch (called the "Durrington Walls" enclosure) surrounds Stonehenge within a radius of about 3 km.

The cremated remains found at Stonehenge indicate that the dead were brought here from all over Britain — the complex was a burial and, probably, a religious center of the highest importance. Isotopic analysis of teeth shows that among the "buried" there were people from Wales and even from the continent.` },
        { title: 'Riddles still to be solved', content: `Despite centuries of research, Stonehenge keeps many secrets. The exact purpose of the complex is unknown: a sanctuary, an observatory, a monument to a tribal union, or all at once. The "bluestones" are also a riddle: why did people expend gigantic efforts to bring them from Wales when local stones were nearby?

Connections with the circular monuments of Brittany and the whole of Atlantic Europe are traced, which indicates a network of shared ideas and beliefs. In 1986, Stonehenge and its surroundings were inscribed on the UNESCO list. It remains one of the most recognizable symbols of ancient engineering thought and the spiritual life of humanity.` }
      ],
      year: -3000,
      yearDisplay: 'c. 3000 BCE',
      era: 'prehistory',
      eraName: 'Prehistory',
      title: 'Stonehenge: the Megalithic Observatory of Britain',
      category: 'Religion & Thought',
      description: 'The erection of a grandiose megalithic ring on Salisbury Plain is the pinnacle of Neolithic engineering art in Europe. Circular earthworks, giant sarsen trilithons and bluestones brought 250 km from Wales served as a sanctuary, an observatory and a place of burial rites.',
      background: 'Around 3000 BCE, the farming communities of Britain possessed sufficient social organization to mobilize hundreds of workers for the transport and erection of multi-ton monoliths.',
      narrative: 'The blue dolerite stones weighing up to 4 tons were delivered from the Preseli Hills in Wales by land, rivers and sea, while 30 sarsen blocks of 25 tons each were dragged on wooden rollers 30 km from Marlborough Downs. The circle was oriented to the point of sunrise on the day of the summer solstice.',
      chronology: [
        { time: 'c. 3100–3000 BCE', detail: 'The creation of the circular ditches, banks and the first wooden structures.' },
        { time: 'c. 2500 BCE', detail: 'The erection of the giant sarsen stones and the bluestone monoliths.' },
        { time: 'c. 1500 BCE', detail: 'The completion of the last phases of construction and ritual use.' }
      ],
      consequences: 'Stonehenge demonstrates the level of social organization of Neolithic societies, their astronomical knowledge and their capacity for large-scale coordination of labor.',
      culturalImpact: 'The monument gave rise to dozens of legends — from Merlin\'s "hanging stones" to theories of druidic sanctuaries — and became a symbol of prehistoric Britain.',
      keyFigures: [
        { name: 'Marija Gimbutas', role: 'Lithuanian-born archaeologist who studied the religious beliefs of Neolithic cultures' }
      ],
      fact: 'Experiments have shown: to drag a single sarsen stone weighing 25 tons required a team of about 100–150 people.',
      location: 'Salisbury Plain, Wiltshire county, England',
      archaeology: 'Stonehenge and Avebury are inscribed on the UNESCO World Heritage list (1986).',
      triviaQuiz: {
        question: 'To which astronomical event is the main entrance of Stonehenge oriented?',
        options: ['The winter solstice', 'The summer solstice', 'A lunar eclipse', 'The appearance of a comet'],
        correctIndex: 1,
        explanation: 'The axis of Stonehenge is directed to the point of sunrise on the day of the summer solstice.'
      },
      relatedEventIds: ['gobekli-tepe', 'great-pyramids-giza']    }
};
