import { TimelineEvent } from '../../types';

export const EN_EARLY_MODERN: Record<string, Partial<TimelineEvent>> = {
    'gutenberg-printing-press': {
      deepDive: [
        { title: `Johannes Gutenberg: inventor from Mainz`, content: `Johannes Gutenberg (c. 1400–1468), a goldsmith and craftsman from Mainz, created in the 1440s a complete system of book printing: movable metal type, type metal alloy, a press and oil-based ink. Around 1455 his masterpiece appeared — the 42-line "Gutenberg Bible".

The secrets of the technology: the type was cast from a lead-tin alloy using matrices (withstanding thousands of impressions), and the type case and "type metal" allowed the press's pressure to be withstood. Although printing was known in China and Korea, it was the European system of movable type and alphabet that made the book cheap and mass-produced.` },
        { title: `The revolution of knowledge dissemination`, content: `Before Gutenberg a book cost as much as an estate (a psalter cost as much as a manor); after — as much as a house. If a handwritten codex took months to produce, the printing press turned out hundreds of copies in weeks. By 1500 more than 250 printing workshops operated in Europe, printing 20 million books ("incunabula").

The spread of print accelerated: education (textbooks), science (printed observations and disputations), jurisprudence and religion. Latin market and national languages — print established the standards of French, German and Italian. Libraries and censorship arose together with the new medium.` },
        { title: `Printing and the Reformation`, content: `The printing press became the weapon of the Reformation: Luther published the 95 Theses (1517) and mass-produced pamphlets and his German translation of the Bible (1534). Printing allowed ideas to spread faster than they could be banned; the struggle between Catholics and Protestants was also waged on paper.

Printing radically changed society: the "literate townsman" appeared, along with the information market and news-sheets (the first newspapers of the 17th century). Censorship, the "Index of Prohibited Books" (1559) and plagiarism became the companions of the new medium. Printing is the forerunner of the internet: the first "information revolution" in history.` },
        { title: `Legacy and modernity`, content: `Gutenberg's printing press is one of the most influential inventions of mankind (second after the wheel, according to a poll). The technology did not change fundamentally for 500 years: even the first computers used printed reports. Only the digital era of "e-books" compares with his revolution.

Gutenberg died in poverty, unaware of the scale of his gift. The original "Bibles" (about 49 surviving copies) are the most valuable books in the world. In 2001 UNESCO inscribed the history of printing in the "Memory of the World". Today the word "Gutenbergian" is a synonym for the typographic era that preceded the digital era.` }
      ],
      year: 1450,
      yearDisplay: 'c. 1450 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The invention of printing with movable type (Johannes Gutenberg)`,
      category: 'Science & Technology',
      description: `The German goldsmith Johannes Gutenberg in Mainz revolutionized the dissemination of knowledge: he invented a hand-held type-casting instrument for casting metal letters from an alloy of lead, tin and antimony, durable oil-based printing ink and a wooden screw printing press. In 1455 he completed printing the famous 42-line Gutenberg Bible.`,
      background: `Hand-copying books by monks on parchment took years: a Bible cost as much as an entire estate or a herd of cows, which made knowledge an inaccessible privilege of the high nobility and high clergy.`,
      narrative: `Gutenberg combined the technologies of the wine press, metallurgical coin stamping and chemical ink composition. Metal letters could be rearranged and reassembled again and again for any page. Printing shops instantly spread throughout Europe: in the first 50 years (the incunabula era) more books were printed than had been copied in the entire thousand-year history of the Middle Ages.`,
      chronology: [
        { time: `1440 CE`, detail: `Gutenberg's first experiments in Strasbourg with "artificial writing".` },
        { time: `1450 CE`, detail: `Establishment of the printing shop in Mainz with the financial support of the moneylender Johann Fust.` },
        { time: `1455 CE`, detail: `Release of 180 copies of the masterpiece of typography — the 42-line Gutenberg Bible.` }
      ],
      consequences: `Information revolution: the cost of books fell by 80–90%, literacy spread, the press and scientific periodicals were born, the Reformation triumphed and the Scientific Revolution succeeded.`,
      civilizationInfo: {
        civilizationName: `Early Modern European civilization (Renaissance)`,
        centersAndCapitals: `Mainz, Strasbourg, Venice (the Aldus Manutius press), Basel, Paris, Antwerp`,
        socioEconomicStructure: `Birth of early mercantile capitalism, book fairs in Frankfurt and Leipzig, the emergence of an independent intelligentsia and university corporations.`,
        developmentStages: [
          `The incunabula era (books printed before 1 January 1501)`,
          `Humanist publishing of Aldus Manutius and Erasmus of Rotterdam`,
          `Mass printing of the polemical pamphlets of the Reformation`
        ],
        majorContributions: ['Standardization of European national languages', 'Mass public accessibility of scientific knowledge and literature', 'Copyright and the institution of publishing privileges']
      },
      politicsInfo: {
        stateSystem: `Estate-monarchical and urban patrician regimes`,
        rulingDynastyOrLeaders: `The Habsburg emperors of the Holy Roman Empire, the archbishop-electors of Mainz`,
        keyReforms: [
          `Appearance of the first laws on authorial patents and privileges (Venetian Patent Statute of 1474)`,
          `Establishment of preliminary ecclesiastical censorship and the papal "Index of Prohibited Books" (Index Librorum Prohibitorum)`
        ],
        ideologyOrPhilosophy: 'Renaissance humanism, enlightenment, freedom of the spread of thought.'
      },
      culturalImpact: `The printed word shaped the modern national literary language in Germany, England, France, Italy and Russia (the work of the first printer Ivan Fedorov).`,
      keyFigures: [
        { name: `Johannes Gutenberg`, role: `Inventor of European printing` },
        { name: `Johann Fust and Peter Schoeffer`, role: `Partners and successors of the Mainz printing shop` }
      ],
      fact: `Of the 180 Bibles printed by Gutenberg, only 49 copies survive to this day, each of which is now valued at tens of millions of dollars.`,
      location: `Mainz / Strasbourg, Germany`,
      archaeology: `Copies of the Gutenberg Bible are held in the Russian State Library in Moscow, the British Library and the US Library of Congress.`,
      quote: {
        text: `Printing is the gunpowder of the mind.`,
        author: `Victor Hugo`,
        context: `On the influence of the printing press on human civilization`
      },
      triviaQuiz: {
        question: `What alloy of metals did Gutenberg invent for durable movable type?`,
        options: [`Copper, silver and zinc`, `Lead, tin and antimony`, `Pure iron`, `Bronze and gold`],
        correctIndex: 1,
        explanation: `Gutenberg developed the ideal typographic alloy (type metal) of lead, tin and antimony, which melted quickly, did not shrink on cooling and clearly reproduced the outline of the letter.`
      },
      relatedEventIds: ['fall-of-constantinople', 'protestant-reformation', 'renaissance-leonardo-da-vinci']
    },

    'columbus-discovers-america': {
      deepDive: [
        { title: `October 12, 1492`, content: `At 2 o'clock in the morning on 12 October 1492, the sailor Rodrigo de Triana from the deck of the "Pinta" sighted land — the island of Guanahani (present-day Bahamas). Columbus came ashore, planted the royal standard and gave the island the name San Salvador, convinced that he had reached Asia — the "Indies".

The expedition (flagship "Santa María", "Pinta", "Niña") sailed from Palos on 3 August. Columbus, having obtained the support of the Spanish monarchs Ferdinand and Isabella (after Portugal's refusal), expected to reach Asia by the western route. An error in his calculations led him to the New World.` },
        { title: `Four voyages and the "discovery"`, content: `Columbus made four expeditions (1492–1504): he discovered the Bahamas, Cuba, Haiti, Jamaica, Trinidad and the coast of Central America, but to the end of his life he was convinced he had reached India. The name "America" was given by the Florentine Amerigo Vespucci (1507), who understood that this was a new continent.

The "discovery" of America is a term reflecting the European perspective: the continent was inhabited by tens of millions of people (Aztecs, Incas, Maya, tribes). The contact proved catastrophic for the indigenous population — disease, war and slavery reduced their numbers many times over.` },
        { title: `The Columbian Exchange`, content: `The contact of the two worlds caused the "Columbian Exchange" — a global transfer of plants, animals, people and diseases. Maize, potatoes, tomatoes, beans, cacao, tobacco and peppers came to Europe; wheat, rice, coffee, horses, cattle, as well as smallpox, measles and influenza went to America, devastating the continent.

The exchange changed demography and economics: potatoes and maize fed the Old World (up to 400 million people in Europe today are fed by their descendants), the silver and gold of America financed European empires, and the slave trade linked three continents. The "Columbian Exchange" is the beginning of globalization.` },
        { title: `Legacy and controversy`, content: `The significance of Columbus's voyages is colossal: the route from Europe to America was opened, colonization began, creating the modern world — the Spanish and Portuguese empires, Latin American nations, English colonies. Historians consider the date of 1492 the beginning of the "early modern era" and of global history.

Assessments of Columbus's person are contradictory: for some he is a great navigator, for others a symbol of colonialism and genocide (in the US, Columbus Day is contested in favor of Indigenous Peoples' Day). His historical significance is beyond doubt: the world before and after 1492 are different worlds.` }
      ],
      year: 1492,
      yearDisplay: 'October 12, 1492 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `Discovery of the New World by Christopher Columbus and the Treaty of Tordesillas`,
      category: 'Geography',
      description: `The Genoese navigator Christopher Columbus, at the head of a Spanish expedition of three caravels ("Santa María", "Pinta" and "Niña"), crossed the Atlantic Ocean and reached the island of San Salvador (Bahamas archipelago). This event marked the beginning of the Age of Discovery and the global Columbian Exchange.`,
      background: `After the fall of Constantinople in 1453, the Ottomans blocked the overland routes to India, forcing Europeans to seek a western sea route to the spices.`,
      chronology: [
        { time: `August 3, 1492 CE`, detail: `Departure of the squadron from the port of Palos de la Frontera in Spain.` },
        { time: `October 12, 1492 CE, 02:00`, detail: `The sailor Rodrigo de Triana from the deck of the "Pinta" is the first to sight land.` },
        { time: `June 7, 1494 CE`, detail: `Signing of the Treaty of Tordesillas on the division of the world between Spain and Portugal.` },
        { time: `1493–1504 CE`, detail: `Three more transatlantic expeditions by Columbus, exploring the Caribbean and the coast of Central America.` }
      ],
      consequences: `The Columbian Exchange: the migration of peoples, the transfer of flora and fauna (potatoes, tomatoes, maize, tobacco, cacao to the Old World; horses, wheat, sugar cane and infections to the New World); the beginning of the European colonization of America.`,
      warInfo: {
        warName: `The Spanish Conquest of America`,
        period: `1492–1572 CE`,
        belligerents: [`Spanish Empire (conquistadors, allied indigenous Tlaxcalan tribes)`, `Aztec Empire (Mexica), Inca Empire (Tawantinsuyu), Maya city-states`],
        casusBelli: `The Spanish crown's drive for colonial expansion, the search for gold ("El Dorado") and the forcible Christianization of pagans.`,
        turningPoints: [
          `Fall of Tenochtitlan 1521 — Hernán Cortés captures the Aztec capital after a smallpox epidemic`,
          `Battle of Cajamarca 1532 — the capture of the supreme Inca Atahualpa by Francisco Pizarro's force of 168 men`,
          `Fall of Vilcabamba 1572 — the execution of Túpac Amaru I and the final collapse of the Inca state`
        ],
        peaceTreatyOrOutcome: `Complete annexation of Mesoamerica and the Andean region, creation of the viceroyalties of New Spain (Mexico) and Peru.`,
        geopoliticalConsequences: `The flow of American silver (Potosí mines) caused the "price revolution" in Europe; the death of up to 80–90% of the indigenous population from European diseases (smallpox, measles).`
      },
      lawInfo: {
        lawName: `Treaty of Tordesillas and the papal bulls Inter Caetera`,
        yearAdopted: `1493–1494 CE`,
        adoptedBy: `Pope Alexander VI (Borgia), the Catholic Monarchs Ferdinand and Isabella (Spain) and John II (Portugal)`,
        jurisdiction: `Global division of the world ocean and undiscovered lands`,
        keyArticles: [
          `Establishment of a demarcation meridian line 370 leagues west of the Cape Verde Islands (about 49°32' W)`,
          `All lands discovered and undiscovered west of the line were granted in perpetual possession to Castile (Spain)`,
          `All lands east of the line were assigned to Portugal (thanks to which Portugal later secured Brazil, discovered by Cabral in 1500)`,
          `Prohibition on other European powers entering the zones without the permission of Rome and the kings`
        ],
        impact: `The first international treaty in history on the global colonial division of the globe.`,
        significance: `Laid the foundation of colonial international maritime law of the Age of Discovery.`
      },
      civilizationInfo: {
        civilizationName: `The Spanish global empire ("the empire on which the sun never sets")`,
        centersAndCapitals: `Madrid, Seville (the House of Trade), Mexico City, Lima, Potosí, Havana`,
        socioEconomicStructure: `The encomienda system (attaching Indians to landowners), mita (forced labor in the silver mines), the royal fifth (Quinto Real), transatlantic "Silver Fleets".`,
        developmentStages: [
          `Discovery of the Caribbean and the first wave of the conquest (1492–1530)`,
          `Creation of the viceroyalties and exploitation of the mines of Zacatecas and Potosí (16th–17th centuries)`,
          `The Bourbon reforms of the 18th century and the wars of independence of Simón Bolívar`
        ],
        majorContributions: [`The global Columbian Exchange of agricultural crops`, `The network of colonial Baroque cities of America`, `The first universities in America (San Marcos in Lima 1551, Royal University in Mexico City)`]
      },
      politicsInfo: {
        stateSystem: `Absolute Catholic monarchy with an extensive colonial apparatus`,
        rulingDynastyOrLeaders: `The Spanish Habsburgs: Charles I (Emperor Charles V), Philip II`,
        keyReforms: [
          `Establishment of the Casa de Contratación (House of Trade) in Seville for total control over ocean trade`,
          `The "New Laws" (Leyes Nuevas, 1542) under the influence of Bishop Bartolomé de las Casas to limit the enslavement of Indians`,
          `Creation of the Council of the Indies (Real y Supremo Consejo de las Indias)`
        ],
        ideologyOrPhilosophy: `Catholic imperialism, conversion of pagans to Christianity, mercantilism.`
      },
      keyFigures: [
        { name: `Christopher Columbus`, role: `Admiral of the Ocean Sea, discoverer of America` },
        { name: `Isabella I of Castile and Ferdinand II of Aragon`, role: `Catholic Monarchs of Spain, who financed the expedition` },
        { name: `Bartolomé de las Casas`, role: `Dominican friar, defender of the rights of the indigenous peoples of America` }
      ],
      fact: `Until his death in 1506, Columbus was convinced that he had discovered the eastern islands off the coast of India, which is why the indigenous inhabitants of America were called "Indians".`,
      location: `San Salvador Island (Guanahani), Bahamas / Caribbean Sea`,
      quote: {
        text: `The earth is round, and the world is much smaller than people think.`,
        author: `Christopher Columbus`,
        context: `From the ship's log of the first expedition`
      },
      relatedEventIds: ['fall-of-constantinople', 'magellan-circumnavigation']
    },

    'renaissance-leonardo-da-vinci': {
      deepDive: [
        { title: `Renaissance: rebirth of antiquity`, content: `The Renaissance (Revival, 14th–16th centuries) — a cultural revolution in Italy and Europe: a return to classical models in art, literature and science, humanism (anthropocentrism), the discovery of perspective, anatomy and the observation of nature. Florence, Rome and Venice became the laboratories of the new culture.

The godfathers of the Renaissance were Petrarch and Dante (14th century), followed by Brunelleschi (linear perspective), Masaccio (realism), Donatello (sculpture). Patrons — the Medici in Florence, the popes in Rome, the doges in Venice — financed the artists. The Renaissance: "man is the measure of all things".` },
        { title: `Leonardo: the universal genius`, content: `Leonardo da Vinci (1452–1519) — the archetype of the "Renaissance man": painter ("Mona Lisa", "The Last Supper", "Lady with an Ermine"), sculptor, engineer, anatomist, botanist, musician. He rediscovered the proportions of the human body (the "Vitruvian Man"), studied anatomy through dissections and made groundbreaking designs — from flying machines to tanks.

In his "Treatise on Painting" Leonardo asserted: painting is "a science and the daughter of nature", requiring knowledge of optics, light and anatomy. His notebooks (more than 6,000 pages) written in mirror script are an encyclopedia of Renaissance knowledge. Leonardo believed that "learning is inexhaustible".` },
        { title: `Renaissance art`, content: `The Renaissance created the foundations of Western European art: linear perspective (Brunelleschi, Masaccio), oil painting (van Eyck, Bellini), sfumato (Leonardo), chiaroscuro (Caravaggio), composition and anatomy. Titian, Raphael ("The School of Athens"), Michelangelo (Sistine Chapel, "David") — the summits of the era.

Its influence spread across Europe: the "Northern Renaissance" (Dürer, Holbein, Bruegel), the Renaissance in literature (Rabelais, Cervantes, Shakespeare — the "Shakespearean Renaissance"), in science (Copernicus, Vesalius, Paracelsus). The Renaissance created the "author" and the "genius", changing the status of the artist from craftsman to creator.` },
        { title: `The legacy of the Renaissance`, content: `The Renaissance laid the foundations of modern culture: humanism, secularization, the scientific method, the artistic canon, the idea of the individual and creative freedom. Universities and academies (Accademia della Crusca, 1583) systematized knowledge; printing spread Renaissance texts.

Leonardo remains a symbol of genius: his "Mona Lisa" is the most famous painting in the world, and his notebooks are the subject of continuous research (including finds only revealed in the 21st century). The "lesson of the Renaissance" remains relevant: curiosity, interdisciplinarity and boldness of thought — values born in the workshops of Florence that endure to this day.` }
      ],
      year: 1503,
      yearDisplay: '1503–1519 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The High Renaissance: masterpieces of Leonardo da Vinci and Michelangelo`,
      category: 'Art',
      description: `The culmination of the Renaissance era in Italy: Leonardo da Vinci creates the "Mona Lisa" (La Gioconda) and "The Last Supper", combining anatomy, the optics of sfumato and mechanics; Michelangelo Buonarroti paints the ceiling of the Sistine Chapel and carves the marble "David"; Raphael Santi paints the fresco "The School of Athens".`,
      background: `The flowering of humanist thought, the patronage of the Medici in Florence and the Roman popes, the revival of the ideals of classical beauty and anthropocentrism.`,
      chronology: [
        { time: `1498 CE`, detail: `Leonardo completes the monumental fresco "The Last Supper" in Milan.` },
        { time: `1504 CE`, detail: `Michelangelo installs the 5-meter statue of David in the Piazza della Signoria in Florence.` },
        { time: `1508–1512 CE`, detail: `Michelangelo paints the ceiling of the Sistine Chapel in the Vatican.` }
      ],
      consequences: `Formation of the concept of the "universal man" (Homo Universalis), synthesis of science and art, establishment of the laws of linear and atmospheric perspective in world painting.`,
      civilizationInfo: {
        civilizationName: `Italian Renaissance (Quattrocento and Cinquecento)`,
        centersAndCapitals: `Florence, Rome (Vatican), Venetian Republic, Milan, Mantua`,
        socioEconomicStructure: `The richest banking houses of Europe (Medici, Bardi, Peruzzi), silk-weaving and wool manufactories, guild corporations, the flourishing of patronage.`,
        developmentStages: [
          `Early Renaissance in Florence (Brunelleschi, Donatello, Masaccio, Botticelli)`,
          `High Renaissance in Rome and Florence (Leonardo, Michelangelo, Raphael)`,
          `Venetian coloristic Renaissance (Titian, Tintoretto, Veronese)`
        ],
        majorContributions: [`Linear mathematical perspective (Brunelleschi, Alberti)`, `Anatomical realism in painting and sculpture`, `The dome of Florence Cathedral (Santa Maria del Fiore) and St. Peter's Basilica in Rome`]
      },
      politicsInfo: {
        stateSystem: `City-states (merchant republics and signories)`,
        rulingDynastyOrLeaders: `The House of Medici (Lorenzo the Magnificent), the Sforza in Milan, popes Julius II and Leo X, Niccolò Machiavelli`,
        keyReforms: [
          `Birth of modern political science: Niccolò Machiavelli's treatise "The Prince" (1513) separating politics from morality`,
          `The institution of permanent diplomatic embassies (first Venetian and Milanese ambassadors)`
        ],
        ideologyOrPhilosophy: `Humanism (Marsilio Ficino, Pico della Mirandola — "Oration on the Dignity of Man"), Neoplatonism.`
      },
      keyFigures: [
        { name: `Leonardo da Vinci`, role: `Painter, engineer, scientist-anatomist and inventor` },
        { name: `Michelangelo Buonarroti`, role: `Brilliant sculptor, architect and painter` },
        { name: `Lorenzo de' Medici the Magnificent`, role: `Florentine statesman and patron` },
        { name: `Niccolò Machiavelli`, role: `Political thinker, secretary of the Florentine Republic` }
      ],
      fact: `Leonardo da Vinci wrote his secret scientific diaries in mirror writing, right to left, so that they could not be read without a mirror.`,
      location: `Florence / Rome / Milan, Italy`,
      archaeology: `The "Mona Lisa" is kept behind armored glass in the Salle des États in the Louvre, Paris.`,
      quote: {
        text: `Painting is poetry that is seen, and poetry is painting that is heard.`,
        author: `Leonardo da Vinci`,
        context: `"Treatise on Painting"`
      },
      relatedEventIds: ['gutenberg-printing-press', 'protestant-reformation']
    },

    'protestant-reformation': {
      deepDive: [
        { title: `The 95 Theses: spark of the Reformation`, content: `On 31 October 1517, the Augustinian monk Martin Luther nailed 95 theses against the sale of indulgences to the doors of the Castle Church in Wittenberg — a document that became the spark of the Reformation. The theses, printed and distributed, spread across Germany within weeks — the printing press had done its work.

The occasion was a fundraising campaign for the construction of St. Peter's Basilica: the Dominican Tetzel sold indulgences "absolving sins". Luther argued: salvation comes only through faith and God's grace (sola fide, sola gratia), not through works and money; the only authority is Scripture (sola scriptura).` },
        { title: `Luther and the schism of the Church`, content: `Pope Leo X condemned Luther (the bull "Exsurge Domine", 1520); Luther publicly burned the bull. At the Diet of Worms (1521) he refused to recant: "Here I stand, I can do no other." Emperor Charles V declared him an outlaw of the Empire, but Elector Frederick of Saxony sheltered the reformer at the Wartburg.

In hiding Luther translated the New Testament into German (1522) — a language that became the literary norm. The schism began: Lutheran churches emerged (Augsburg Confession, 1530), later Calvinism (Geneva), Anglicanism (England). The Reformation became not only a religious but also a political movement: princes saw in it a path to independence from the pope and the emperor.` },
        { title: `Wars, the Council of Trent and the Counter-Reformation`, content: `The Reformation led to a century of religious wars: the Peasants' War (1524–1525), the Schmalkaldic War, religious conflicts in France (St. Bartholomew's Day Massacre, 1572), the Dutch Revolt, the Thirty Years' War (1618–1648). The Peace of Augsburg (1555) established the principle "whose realm, his religion".

The Catholic Church responded with the Counter-Reformation: the Council of Trent (1545–1563) clarified dogma, banned indulgences in their former form, created the Jesuit order (Ignatius of Loyola, 1540) and a system of seminaries. The "Index of Prohibited Books" and the Inquisition fought "heresy", but the schism of Europe was irreversible.` },
        { title: `The legacy of the Reformation`, content: `The Reformation split Western Christianity into Catholicism and Protestantism (Lutherans, Calvinists, Anglicans, later Baptists, Methodists, Pentecostals). Today Protestants number about 900 million people — a third of the world's Christians. The Reformation accelerated the development of national languages, literacy and printing.

The Protestant ethic (work, thrift, enterprise) is linked to the rise of capitalism (Max Weber, "The Protestant Ethic"). The Reformation promoted secularization: when religion became "a personal matter", the separation of church and state began. The 500th anniversary of the Theses (2017) was marked as a milestone of world history.` }
      ],
      year: 1517,
      yearDisplay: 'October 31, 1517 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The Reformation: Martin Luther's "95 Theses" and the Peace of Augsburg`,
      category: 'Religion & Thought',
      description: `Doctor of theology Martin Luther nailed to the doors of the Castle Church in Wittenberg the text of the "95 Theses", directed against the sale of papal indulgences and the abuses of the Roman Curia. This marked the beginning of the Protestant Reformation, the religious wars and the secularization of European states.`,
      background: `The crisis of the Catholic Church, corruption, simony, the sale of absolution for money and the princes' drive for independence from Rome.`,
      chronology: [
        { time: `October 31, 1517 CE`, detail: `Publication of the 95 Theses in Wittenberg.` },
        { time: `1521 CE`, detail: `The Diet of Worms: Luther's refusal to recant his views ("Here I stand, I can do no other").` },
        { time: `1534 CE`, detail: `Luther's complete translation of the Bible into German; Henry VIII's Act of Supremacy in England.` },
        { time: `1555 CE`, detail: `The Peace of Augsburg ("Cuius regio, eius religio").` }
      ],
      consequences: `The schism of Western Christianity into Catholicism and Protestantism (Lutheranism, Calvinism, Anglicanism), the birth of the Protestant work ethic, the development of national languages and freedom of conscience.`,
      warInfo: {
        warName: `European religious wars (Schmalkaldic War, French Wars of Religion)`,
        period: `1524–1598 CE`,
        belligerents: [`Protestant princes (Schmalkaldic League), French Huguenots, Dutch rebels (Geuzen)`, `Catholic coalition: Emperor Charles V, the Catholic League of France led by the Guises, Philip II of Spain`],
        casusBelli: `The struggle for the right to profess the Protestant faith and the secularization of church lands.`,
        turningPoints: [
          `The Peasants' War in Germany 1524–1525 led by Thomas Müntzer`,
          `St. Bartholomew's Day Massacre on 24 August 1572 in Paris — the mass slaughter of Huguenots (10,000 to 30,000 killed)`,
          `The Union of Utrecht 1579 — the unification of the northern Protestant provinces of the Netherlands against Spain`
        ],
        peaceTreatyOrOutcome: `The Edict of Nantes of Henry IV (1598) on religious tolerance in France; recognition of the independence of the Republic of the Seven United Provinces (Holland).`,
        geopoliticalConsequences: `Weakening of the hegemony of the papacy and the Holy Roman Empire; the rise of Protestant trading powers (England, Holland).`
      },
      lawInfo: {
        lawName: `Peace of Augsburg and the Edict of Nantes`,
        yearAdopted: `1555 CE / 1598 CE`,
        adoptedBy: `The Imperial Diet in Augsburg / King Henry IV of France (Bourbon)`,
        jurisdiction: `Holy Roman Empire / Kingdom of France`,
        keyArticles: [
          `Peace of Augsburg (1555): establishment of the principle "Cuius regio, eius religio" ("whose realm/rule, his religion") — sovereign princes themselves determine the religion of their subjects`,
          `The right of subjects who disagree with the prince's religion to emigrate freely while retaining their property (Ius emigrandi)`,
          `Edict of Nantes (1598): recognition of freedom of worship for French Huguenots (Calvinists) and the grant of 200 fortified strongholds (including La Rochelle)`
        ],
        impact: `The first legal acts in European history of state recognition of religious pluralism.`,
        significance: `Laid the foundation of the international legal principle of state sovereignty and freedom of worship.`
      },
      civilizationInfo: {
        civilizationName: `Protestant civilization of Northern Europe`,
        centersAndCapitals: `Wittenberg, Geneva (Calvin's republic), London, Amsterdam, Stockholm, Zurich`,
        socioEconomicStructure: `The Protestant ethic (the cult of honest labor, thrift and enterprise according to Max Weber), liquidation of monastic landholding, rapid growth of manufactories and exchanges.`,
        developmentStages: [
          `Early Lutheranism in Germany and Scandinavia (1517–1540s)`,
          `Genevan Calvinism and its spread to Holland, Scotland and England (Puritans)`,
          `Catholic Counter-Reformation and the Council of Trent (1545–1563, the Jesuit order of Ignatius of Loyola)`
        ],
        majorContributions: [`Translation of the Bible into national languages (Luther's German Bible, the English King James Bible)`, `Universal compulsory primary education for reading Scripture`, `The concept of personal responsibility before God`]
      },
      politicsInfo: {
        stateSystem: `Sovereign principalities, Protestant republics and absolute national monarchies`,
        rulingDynastyOrLeaders: `Martin Luther, John Calvin, Henry VIII Tudor, Elizabeth I of England, Gustav I Vasa`,
        keyReforms: [
          `The Act of Supremacy (1534) in England — declaring the king head of the Anglican Church`,
          `Confiscation and secularization of church and monastic lands in favor of the gentry`,
          `The institution of elected presbyteries (councils of laymen) in Calvinist congregations — a school of elective democracy`
        ],
        ideologyOrPhilosophy: `The five principles of Protestantism (Sola Scriptura, Sola Fide, Sola Gratia, Solus Christus, Soli Deo Gloria).`
      },
      keyFigures: [
        { name: `Martin Luther`, role: `Leader of the Reformation, theologian and translator of the Bible` },
        { name: `John Calvin`, role: `Founder of Calvinism, reformer of Geneva` },
        { name: `Henry IV of Bourbon`, role: `King of France ("Paris is worth a Mass"), who issued the Edict of Nantes` }
      ],
      fact: `Luther translated the New Testament from the Greek original into vernacular German in just 11 weeks while hiding in Wartburg Castle under the name "Junker Jörg".`,
      location: `Wittenberg / Wartburg Castle, Germany`,
      quote: {
        text: `Here I stand, I can do no other, so help me God. Amen.`,
        author: `Martin Luther`,
        context: `Speech at the Diet of Worms before Emperor Charles V (1521)`
      },
      relatedEventIds: ['gutenberg-printing-press', 'copernicus-heliocentrism', 'treaty-of-westphalia']
    },

    'magellan-circumnavigation': {
      deepDive: [
        { title: `The expedition that proved the world round`, content: `On 20 September 1519 a fleet of five ships under the command of the Portuguese Ferdinand Magellan sailed from Seville in the service of the Spanish king Charles I. The goal was to find a western route to the Moluccas (the Spice Islands) bypassing the Portuguese monopoly.

After a year of travel, across the Atlantic and South America, the fleet discovered a strait (named the Strait of Magellan) and on 28 November 1520 entered the "South Sea" — the Pacific Ocean, which turned out to be far larger than expected. The crossing of the Pacific took 99 days, full of hunger, scurvy and despair.` },
        { title: `Magellan's death in the Philippines`, content: `In March 1521 the expedition reached the Philippines — Magellan, drawn into an intertribal conflict, died on 27 April in the Battle of Mactan while defending an allied chieftain. Command was taken by Juan Sebastián Elcano, under whose leadership the surviving ship "Victoria" continued the voyage.

Of the five ships only one returned; of the 265 men only 18 (plus a few captive natives). Despite the losses, the expedition proved: the Earth is a sphere, and there is a passage between the oceans. The "Victoria" returned to Sanlúcar on 6 September 1522 — the first circumnavigation in history was complete.` },
        { title: `Scientific and geopolitical significance`, content: `The circumnavigation provided irrefutable proof of the sphericity of the Earth, the true size of the Pacific and the unity of the World Ocean. The voyage demonstrated the practical possibility of a "round-the-world" route and changed cartography: the world became a single space.

Geopolitically, the expedition secured the Spanish presence in the Philippines (from 1565 — the Manila galleon), although the Moluccas remained with Portugal under the treaties of Tordesillas (1494) and Zaragoza (1529). The route through the Strait of Magellan remained key until the opening of the Panama Canal.` },
        { title: `The navigator's legacy`, content: `Ferdinand Magellan did not complete the voyage in person, but his name remains on the maps: the Strait of Magellan, the Magellanic Clouds (galaxies noticed by his companion Pigafetta), Magellanic penguins, a crater on the Moon and the space probe "Magellan" (1989–1994). Pigafetta's travel notes are an invaluable ethnographic and navigational source.

The first circumnavigation became a symbol of human daring: Francis Drake (1577–1580) repeated it with his privateers, and Dmitry Laptev and Bering opened the northern routes. Today the "circumnavigation" is a sport (the Volvo Ocean Race, solo races) and a symbol of global thinking: the little "Victoria" changed humanity's idea of the world.` }
      ],
      year: 1519,
      yearDisplay: '1519–1522 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The first circumnavigation by the Magellan–Elcano expedition`,
      category: 'Geography',
      description: `The Spanish fleet of 5 ships under the command of the Portuguese Ferdinand Magellan rounded South America through the strait he discovered (now the Strait of Magellan), crossed the unknown ocean (named the Pacific) and reached the Moluccas spice islands. Captain Juan Sebastián Elcano on the sole surviving carrack "Victoria" with 18 sailors completed the first circumnavigation in history.`,
      background: `The Treaty of Tordesillas divided the non-Christian world between Spain and Portugal, forcing the Spanish to seek a western sea route to the valuable spice islands.`,
      chronology: [
        { time: `September 20, 1519 CE`, detail: `Departure of 5 ships and 265 sailors from the port of Sanlúcar de Barrameda.` },
        { time: `October–November 1520 CE`, detail: `Passage through the 570-kilometer strait between Patagonia and Tierra del Fuego.` },
        { time: `April 27, 1521 CE`, detail: `Death of Magellan in a skirmish with chieftain Lapu-Lapu on the Philippine island of Mactan.` },
        { time: `September 6, 1522 CE`, detail: `Elcano's carrack "Victoria" returns to Spain, loaded with 26 tons of cloves.` }
      ],
      consequences: `Practical and indisputable proof of the sphericity of the Earth and the unity of the World Ocean, the discovery of the International Date Line.`,
      lawInfo: {
        lawName: `Treaty of Zaragoza (Tratado de Zaragoza)`,
        yearAdopted: `April 22, 1529 CE`,
        adoptedBy: `King Charles I of Spain and King John III of Portugal`,
        jurisdiction: `Pacific Ocean and the Eastern Hemisphere`,
        keyArticles: [
          `Establishment of an antimeridian in the Pacific Ocean (297.5 leagues east of the Moluccas)`,
          `Spain's renunciation of claims to the Spice Islands (Moluccas) in exchange for a Portuguese compensation of 350,000 gold ducats`,
          `Reservation of the Philippine Islands within the future Spanish sphere of influence`
        ],
        impact: `Completed the legal division of the entire surface of planet Earth between the two first colonial superpowers.`,
        significance: `The first precedent of demarcation of maritime spaces on the opposite side of the globe.`
      },
      civilizationInfo: {
        civilizationName: `Global maritime civilization and the Age of Navigation`,
        centersAndCapitals: `Lisbon, Seville, Manila, Goa, Malacca`,
        socioEconomicStructure: `Trading posts, plantation economy, ocean galleons, colonial trade in spices, pepper, cinnamon and silk.`,
        developmentStages: [
          `Rounding of the Cape of Good Hope by Vasco da Gama (1498)`,
          `The Magellan–Elcano circumnavigation (1519–1522)`,
          `Manila galleons — trans-Pacific trade between Asia and America`
        ],
        majorContributions: [`Maritime cartography (Mercator projection 1569)`, `The marine chronometer and navigation tables`, `Synthesis of knowledge about the geography of the entire planet`]
      },
      keyFigures: [
        { name: `Ferdinand Magellan`, role: `Commander of the expedition, discoverer of the Pacific Ocean` },
        { name: `Juan Sebastián Elcano`, role: `Captain who completed the circumnavigation` },
        { name: `Antonio Pigafetta`, role: `Chronicler of the expedition, keeper of the most detailed diary` }
      ],
      fact: `King Charles I granted Elcano a coat of arms depicting the globe with the motto "Primus circumdedisti me" ("You first circumnavigated me").`,
      location: `World Ocean (Atlantic, Pacific, Indian)`,
      relatedEventIds: ['columbus-discovers-america', 'copernicus-heliocentrism']
    },

    'copernicus-heliocentrism': {
      deepDive: [
        { title: `"On the Revolutions of the Celestial Spheres" (1543)`, content: `In 1543, the year of the author's death, the main work of Nicolaus Copernicus (1473–1543) "De revolutionibus orbium coelestium" ("On the Revolutions of the Celestial Spheres") was published. Copernicus, a Polish canon and astronomer, proposed a heliocentric system: the Sun is the center of the world, and the Earth revolves around it and around its own axis.

Heliocentrism was a hypothesis already set out in antiquity (Aristarchus of Samos), but Copernicus gave it a mathematical foundation. The system explained the retrograde motion of the planets without Ptolemy's complex epicycles, but cast doubt on Aristotle's geocentrism and church cosmology.` },
        { title: `A revolution in thought`, content: `The Copernican revolution is not only science but also a shift in worldview: man and the Earth were deprived of their "central" position in the universe. This was a challenge to anthropocentrism comparable to Darwin's discovery. Copernicus, fearing attacks, dedicated the work to Pope Paul III.

The irony of history: the Catholic Church banned "De revolutionibus" only in 1616 (during Galileo's trial), but Lutheran theologians condemned it immediately — Luther called Copernicus "a fool who wants to overturn astronomy". The book was removed from the Index in 1835 — after 300 years.` },
        { title: `Legacy and followers`, content: `Copernicus's system was developed by: Tycho Brahe (precise observations, but a compromise geocentric model), Johannes Kepler (elliptical orbits — "Astronomia Nova", 1609), Galileo Galilei (telescopic discoveries — the phases of Venus, the moons of Jupiter), Isaac Newton (the law of universal gravitation, which explained planetary motion). Copernicus opened the way for this chain of discoveries.

Today heliocentrism is a basic fact of astronomy, but the Copernican revolution continues to influence philosophy: the idea of the "Copernican turn" (Kant) — a change of perspective, a shift of center — has become a metaphor for every scientific and intellectual revolution. His work is one of the chief monuments of scientific thought.` }
      ],
      year: 1543,
      yearDisplay: '1543 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The Copernican revolution: "On the Revolutions of the Celestial Spheres"`,
      category: 'Science & Technology',
      description: `The Polish astronomer and canon Nicolaus Copernicus published the fundamental work "De revolutionibus orbium coelestium", which destroyed the geocentric system of Ptolemy that had dominated for fifteen hundred years. Copernicus mathematically proved that the Sun is at the center of the universe, and that the Earth and the other planets revolve around it and rotate about their own axes.`,
      background: `The accumulation of observational errors in the Ptolemaic system of epicycles and the need for an accurate reform of the Julian calendar.`,
      chronology: [
        { time: `1514 CE`, detail: `The manuscript sketch of the heliocentric hypothesis, the "Little Commentary", circulates among friends.` },
        { time: `May 1543 CE`, detail: `Publication of the book in Nuremberg by the publisher Johannes Petreius.` },
        { time: `May 24, 1543 CE`, detail: `Copernicus receives the first printed copy of the book on his deathbed in Frombork.` }
      ],
      consequences: `The beginning of the first Scientific Revolution, the liberation of astronomy and physics from scholasticism, preparation for the discoveries of Johannes Kepler, Galileo Galilei and Isaac Newton.`,
      keyFigures: [
        { name: `Nicolaus Copernicus`, role: `Creator of the heliocentric model of the world` },
        { name: `Georg Joachim Rheticus`, role: `Copernicus's only student, who persuaded him to publish the work` }
      ],
      fact: `The inscription on the Copernicus monument in Warsaw by Thorvaldsen reads: "To him who stopped the Sun, and moved the Earth."`,
      location: `Frombork / Toruń, Poland`,
      quote: {
        text: `In the middle of all sits the Sun. For who in this most beautiful temple could place this lamp in another or better place?...`,
        author: `Nicolaus Copernicus`,
        context: `"On the Revolutions of the Celestial Spheres", Book I`
      },
      relatedEventIds: ['galileo-telescope-astronomy', 'newton-principia-mathematica']
    },

    'treaty-of-westphalia': {
      deepDive: [
        { title: `The end of the Thirty Years' War`, content: `The Peace of Westphalia (24 October 1648) ended the Thirty Years' War (1618–1648) — one of the most destructive conflicts in Europe, claiming, by some estimates, 4–8 million lives. The treaties were signed in Münster and Osnabrück by the imperial estates, France, Sweden, Spain and the Netherlands.

The Thirty Years' War began as a conflict between Catholics and Protestants (the Defenestration of Prague, 1618) and grew into a pan-European struggle for hegemony: the Habsburgs against France, Sweden and the Protestant princes. The war devastated Germany, where the population fell by 30–50%.` },
        { title: `The principles of Westphalia`, content: `The Peace of Westphalia laid the foundations of modern international law: the principle of state sovereignty (each state is the supreme authority on its own territory), the equality of states, non-interference in internal affairs, religious tolerance (religion is the prince's affair, but with guarantees for minorities).

The treaty legally established: the imperial princes gained sovereignty (sovereignty under the aegis of the Empire), Switzerland and the Netherlands were officially recognized as independent, and borders were revised. The idea of the "balance of power" — states as equal players — became the basis of diplomacy to this day.` },
        { title: `The balance of power in Europe`, content: `The Westphalian system replaced the "Christian republic" under the aegis of pope and emperor with a world of sovereign states regulated by diplomacy and the balance of power. France (Richelieu, Mazarin) emerged the victor and became the first power of Europe; Sweden — a Baltic empire; Germany was fragmented into hundreds of principalities.

Congresses (Utrecht 1713, Vienna 1815, Paris 1919) developed this model. In the 20th century the UN and international law inherited the "Westphalian" principle of sovereignty, although globalization and humanitarian interventions correct it. The term "Westphalian system" is a synonym for modern international politics.` },
        { title: `The legacy of the peace of 1648`, content: `The Peace of Westphalia is often called the "birth of the modern state": it legitimized national sovereignty, religious tolerance (within states) and diplomatic practice (permanent embassies, congresses). It opened the modern era in politics.

Ironically: the treaty that proclaimed peace and tolerance entrenched Europe's confessional division, but ended religious wars between the states of the West. Since then European wars were fought over territory and influence, not faith. The "Westphalian system" is criticized (sovereignty versus human rights), but without it the modern world is unimaginable.` }
      ],
      year: 1648,
      yearDisplay: 'October 24, 1648 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The Peace of Westphalia: the end of the Thirty Years' War and the Westphalian system`,
      category: 'Politics & Wars',
      description: `In the cities of Münster and Osnabrück the Peace of Westphalia was signed, ending the devastating pan-European Thirty Years' War (1618–1648). The treaty established the principle of state sovereignty, the balance of power and non-interference in the internal affairs of other countries, creating the modern system of international relations.`,
      background: `The conflict between Catholics (the Habsburg bloc) and Protestants (the alliance of Bohemia, Sweden, Denmark, Holland and the Catholic France of Cardinal Richelieu), which claimed the lives of from 20% to 40% of Germany's population.`,
      chronology: [
        { time: `May 23, 1618 CE`, detail: `The Second Defenestration of Prague: Bohemian nobles throw the imperial governors out of the windows of the castle.` },
        { time: `1631–1632 CE`, detail: `Victories of the Swedish king Gustavus II Adolphus at Breitenfeld and Lützen.` },
        { time: `October 24, 1648 CE`, detail: `Solemn signing of the peace treaties in Münster and Osnabrück.` }
      ],
      consequences: `The end of the era of religious wars in Europe, international recognition of the independence of Switzerland and the Republic of the Seven United Provinces (the Netherlands), territorial gains for France (Alsace) and Sweden (Pomerania), and the entrenchment of Germany's political fragmentation.`,
      warInfo: {
        warName: `Thirty Years' War`,
        period: `1618–1648 CE`,
        belligerents: [`Anti-Habsburg coalition (France, Sweden, Denmark, Holland, Protestant German principalities, the Tsardom of Russia in the Smolensk War)`, `Habsburg bloc (Holy Roman Empire, Spain, the Catholic League of Germany, the Polish-Lithuanian Commonwealth)`],
        casusBelli: `Emperor Ferdinand II's attempt to eradicate Protestantism in Bohemia and restore the universal Catholic Habsburg empire.`,
        turningPoints: [
          `Battle of White Mountain 1620 — the crushing of the Bohemian uprising by Count Tilly's imperial army`,
          `Gustavus II Adolphus's military reform: the creation of a regular national army, light field artillery and linear tactics`,
          `Battle of Rocroi 1643 — the French army of the Prince of Condé crushes the supposedly invincible Spanish infantry (tercios)`
        ],
        peaceTreatyOrOutcome: `The Münster and Osnabrück peace treaties of 1648 (the Peace of Westphalia).`,
        geopoliticalConsequences: `The collapse of the hegemony of the Spanish and Austrian Habsburgs; the rise of the France of Louis XIV and of Sweden; the formation of the Westphalian system of interstate relations.`
      },
      lawInfo: {
        lawName: `The Westphalian peace treaties (Instrumentum Pacis Monasteriense and Instrumentum Pacis Osnabrugense)`,
        yearAdopted: `October 24, 1648 CE`,
        adoptedBy: `Plenipotentiary ambassadors of the Holy Roman Empire, France, Sweden and 109 European delegations`,
        jurisdiction: `All of Europe (international law)`,
        keyArticles: [
          `The principle of state sovereignty (Rex in regno suo est imperator): full state power on one's own territory without external subordination to the Pope or Emperor`,
          `Equal rights for Calvinism with Lutheranism and Catholicism in the Holy Roman Empire`,
          `The right of 350 German principalities to conclude independent alliances with foreign powers (Ius foederis)`,
          `Official recognition of the sovereignty of the Netherlands and the Swiss Confederation`
        ],
        impact: `The birth of modern international public law and the concept of the territorial integrity of nation-states.`,
        significance: `The foundation of the world diplomatic order (the Westphalian system), still operating in its fundamentals.`
      },
      civilizationInfo: {
        civilizationName: `Europe of the Westphalian era and the balance of power`,
        centersAndCapitals: `Paris, Stockholm, Vienna, Amsterdam, London, Madrid`,
        socioEconomicStructure: `Development of standing regular mercenary armies, growth of the tax apparatus, mercantilism (Colbertism in France), the rise of the Dutch East India Company.`,
        developmentStages: [
          `The Thirty Years' War (1618–1648)`,
          `The era of Louis XIV's French absolutism (the "Sun King")`,
          `The War of the Spanish Succession (1701–1714) and the Peace of Utrecht`
        ],
        majorContributions: [`Hugo Grotius's work "On the Law of War and Peace" (1625) — the basis of international law`, `European diplomatic protocol`, `A modern-style regular army with a unified uniform and regulations`]
      },
      politicsInfo: {
        stateSystem: `System of sovereign nation-states and absolute monarchies`,
        rulingDynastyOrLeaders: `Cardinal Richelieu, Cardinal Mazarin, King Gustavus II Adolphus, Emperor Ferdinand III, Duke Albrecht von Wallenstein`,
        keyReforms: [
          `Cardinal Richelieu's concept of "Raison d'État" (the state interest) — national interests above religious dogmas`,
          `Creation of the institution of permanent professional diplomatic missions`,
          `The system of congresses for the peaceful settlement of conflicts`
        ],
        ideologyOrPhilosophy: `Jean Bodin's theory of state sovereignty and Hugo Grotius's natural law.`
      },
      keyFigures: [
        { name: `Cardinal Richelieu`, role: `First minister of France, architect of the anti-Habsburg policy` },
        { name: `Gustavus II Adolphus`, role: `King of Sweden (the "Lion of the North"), brilliant commander and military reformer` },
        { name: `Albrecht von Wallenstein`, role: `Generalissimo of the imperial forces, creator of a self-financing army` }
      ],
      fact: `King Gustavus Adolphus's Swedish army was the first in the world to introduce paper musket cartridges and light leather and copper regimental guns that fired three times faster than the enemy's heavy cannons.`,
      location: `Münster and Osnabrück, Westphalia (Germany)`,
      quote: {
        text: `My first aim was the greatness of the king, my second aim was the might of the state.`,
        author: `Cardinal Richelieu`,
        context: `Political testament`
      },
      relatedEventIds: ['protestant-reformation', 'newton-principia-mathematica']
    },

    'galileo-telescope-astronomy': {
      deepDive: [
        { title: `The telescope: a new view of the sky`, content: `In 1609 Galileo Galilei (1564–1642), learning of the invention of the spyglass in the Netherlands, built his own telescope with 30x magnification and turned it toward the sky. His observations of 1609–1610 ("The Starry Messenger", 1610) overturned astronomy.

He saw: the Moon with mountains and craters (an imperfect celestial body — against Aristotle), four moons of Jupiter (a system revolving not around the Earth), the phases of Venus (proving that Venus orbits the Sun), hundreds of stars of the Milky Way and spots on the Sun. Every discovery undermined geocentrism.` },
        { title: `Galileo and Copernicanism`, content: `The observations convinced Galileo of Copernicus's correctness. His "Dialogue Concerning the Two Chief World Systems" (1632) is a brilliant treatise for heliocentrism. The Inquisition, which had already warned the astronomer in 1616, put him on trial (1633): he was forced to recant and was sentenced to lifelong house arrest.

According to legend, upon recanting Galileo muttered: "And yet it moves!" The trial became a symbol of the conflict between science and religion (though Galileo himself remained a believer). Only in 1992 did Pope John Paul II acknowledge the Church's error and rehabilitate the scientist.` },
        { title: `The scientific method`, content: `Galileo is the father of experimental physics and the scientific method: observation, experiment, mathematical model, verification. He studied free fall (the legendary experiment from the Leaning Tower of Pisa), the pendulum (isochronism — for the first clocks), and the laws of motion. His "Discourses" (1638) laid the foundations of mechanics.

Galileo argued: "The book of nature is written in the language of mathematics" — and by applying mathematics to experience he created what would later be called modern science. His works prepared Newton: Galileo's laws of inertia, relativity of motion and ballistics entered Newtonian mechanics.` },
        { title: `Galileo's legacy`, content: `Galileo changed humanity's relationship with the cosmos: the telescope became a symbol of science and progress (the telescope flag on observatories; "Hubble" is the heir of his optics). The moons of Jupiter, named "Galilean" (Io, Europa, Ganymede, Callisto), are today explored by NASA probes.

Galileo's case remains the standard of scientific freedom: the "secular Galileo Prize", his celebration by UNESCO (2009 — the International Year of Astronomy for the 400th anniversary of the telescope), his portrait on euro banknotes. Galileo's lesson — "the senses require verification by reason" — remains relevant for science, education and critical thinking today.` }
      ],
      year: 1609,
      yearDisplay: '1609–1610 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The telescopic discoveries of Galileo Galilei`,
      category: 'Science & Technology',
      description: `The Italian physicist and astronomer Galileo Galilei constructed the first optical telescope with 32x magnification and turned it to the night sky. He discovered craters and mountains on the Moon, four moons of Jupiter (Io, Europa, Ganymede, Callisto), the phases of Venus, sunspots, and proved that the Milky Way consists of millions of stars.`,
      background: `The invention of the spyglass by Dutch spectacle-makers (Lippershey) and the need for empirical verification of Copernicus's heliocentrism.`,
      chronology: [
        { time: `August 1609 CE`, detail: `Demonstration of the 8x telescope to the Venetian Senate from the tower of St. Mark's Basilica.` },
        { time: `January 1610 CE`, detail: `Discovery of the "Medicean stars" (the moons of Jupiter).` },
        { time: `March 1610 CE`, detail: `Publication of the sensational treatise "The Starry Messenger" (Sidereus Nuncius).` },
        { time: `1633 CE`, detail: `The Inquisition trial of Galileo and his forced recantation of the doctrine of the Earth's motion.` }
      ],
      consequences: `The final confirmation of heliocentrism, the birth of the experimental method of natural science and classical mechanics (the law of inertia, Galileo's principle of relativity).`,
      keyFigures: [
        { name: `Galileo Galilei`, role: `Father of observational astronomy and experimental physics` }
      ],
      fact: `According to legend, after the Inquisition trial and recantation, Galileo stamped his foot and whispered: "Eppur si muove!" ("And yet it moves!").`,
      location: `Padua / Florence / Rome, Italy`,
      quote: {
        text: `The book of nature is written in the language of mathematics.`,
        author: `Galileo Galilei`,
        context: `Treatise "The Assayer" (1623)`
      },
      relatedEventIds: ['copernicus-heliocentrism', 'newton-principia-mathematica']
    },

    'newton-principia-mathematica': {
      deepDive: [
        { title: `1687: the birth of classical physics`, content: `In 1687 Isaac Newton's (1642–1727) principal work "Philosophiae Naturalis Principia Mathematica" ("Mathematical Principles of Natural Philosophy" — the "Principia") was published. In three books Newton set out the foundations of mechanics: the three laws of motion, the law of universal gravitation, the theory of planetary and tidal motion, and the doctrine of force, mass and inertia.

The "Principia" is the summit of the "Scientific Revolution": Newton united terrestrial and celestial mechanics, showing that the fall of an apple and the orbit of the Moon obey the same law. It is the first mathematical physical theory in history to predict the motions of celestial bodies with high accuracy.` },
        { title: `The laws of motion and gravitation`, content: `Newton's three laws became the foundation of physics: 1) a body preserves its state of rest or uniform motion unless acted upon by a force (the law of inertia); 2) F = ma (force equals mass times acceleration); 3) action equals reaction. The law of gravitation: F = G·m₁m₂/r² — bodies attract each other in proportion to their masses and inversely to the square of the distance.

Newton developed the mathematical apparatus — differential and integral calculus (independently of Leibniz). His "Principia" became the model of an axiomatic theory, on the pattern of which subsequent physical theories were built — from Maxwell's electrodynamics to Einstein's theory of relativity.` },
        { title: `Optics and other discoveries`, content: `Newton also made a revolution in optics: he split white light into a spectrum with a prism, showed that color is a property of light, not of the object; built a reflecting telescope with a mirror; and set out the theory in "Opticks" (1704). He advanced the corpuscular theory of light (light as a stream of particles), which competed with Huygens's wave theory.

Beyond physics: Newton studied mathematics (the binomial theorem, series), chemistry (alchemical experiments — "chronology"), history and theology (his notes on chronology and biblical prophecies made up the majority of his manuscripts). Newton was also president of the Royal Society and Warden of the Mint.` },
        { title: `Legacy: from the "Principia" to quantum theory`, content: `Newtonian mechanics dominated for 200 years: engineering, ballistics, astronomy and astronautics (calculating rocket and satellite orbits) were built on it. Its limits were only discovered in the 20th century: quantum mechanics and Einstein's theory of relativity, yet even these include Newtonian mechanics as a limiting case.

Newton's funeral in 1727 in Westminster Abbey was a recognition of scientific glory. Alexander Pope wrote the epitaph: "Nature and nature's laws lay hid in night; God said, Let Newton be! and all was light." Newton's name is borne by units of force, a crater on the Moon and theorems; his "Principia" remains to this day a summit of scientific thought.` }
      ],
      year: 1687,
      yearDisplay: 'July 5, 1687 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `Isaac Newton's "Mathematical Principles", the English Bill of Rights and the Scientific Revolution`,
      category: 'Science & Technology',
      description: `The English physicist and mathematician Isaac Newton published the fundamental three-volume work "Philosophiae Naturalis Principia Mathematica", in which he formulated the three laws of classical mechanics and the law of universal gravitation. Newton created the mathematical apparatus of differential and integral calculus (together with Leibniz), uniting terrestrial and celestial mechanics in a single scientific picture of the world.`,
      background: `The need to explain Johannes Kepler's elliptical laws of planetary motion by a single universal physical principle of the attraction of masses, against the backdrop of the flourishing of the Royal Society of London.`,
      chronology: [
        { time: `1665–1666 CE`, detail: `The "plague year" at Woolsthorpe Manor: Newton's insights on optics, gravity and calculus.` },
        { time: `July 5, 1687 CE`, detail: `Publication of the "Principia" funded by the astronomer Edmund Halley.` },
        { time: `1688–1689 CE`, detail: `The "Glorious Revolution" in England and the adoption of the Bill of Rights.` }
      ],
      consequences: `The establishment of classical physics, on which all engineering thought and the Industrial Revolution were based until the appearance of Einstein's theory of relativity and quantum physics.`,
      lawInfo: {
        lawName: `The Bill of Rights of 1689 and the Habeas Corpus Act of 1679`,
        yearAdopted: `1679–1689 CE`,
        adoptedBy: `The Parliament of England (the era of the Glorious Revolution under William III of Orange)`,
        jurisdiction: `The Kingdom of England and Great Britain`,
        keyArticles: [
          `Habeas Corpus Act (1679): prohibition of arbitrary secret arrests without a judge's warrant and mandatory presentation of charges within a set time`,
          `Bill of Rights (1689): prohibition on the king suspending laws without Parliament's consent`,
          `Prohibition on levying taxes and maintaining a standing army in peacetime without Parliament's approval`,
          `Freedom of parliamentary debate, the right of subjects to petition the king and prohibition of excessive bail and cruel punishments`
        ],
        impact: `The final establishment of Parliament's supremacy over royal power and the formation of constitutional monarchy.`,
        significance: `A model for the US Declaration of Independence and the Bill of Rights.`
      },
      civilizationInfo: {
        civilizationName: `Modern British civilization and the Age of Enlightenment`,
        centersAndCapitals: `London, Cambridge, Oxford, Edinburgh`,
        socioEconomicStructure: `Foundation of the Bank of England (1694), the birth of the national debt, joint-stock companies and the London Stock Exchange; the agrarian revolution (enclosures).`,
        developmentStages: [
          `The English Civil War and Cromwell's Protectorate (1642–1660)`,
          `The Glorious Revolution of 1688 and the Bill of Rights`,
          `The Act of Union of 1707 and the creation of the Kingdom of Great Britain`
        ],
        majorContributions: [`Newton's classical physics and infinitesimal calculus`, `The philosophy of empiricism (John Locke — the concept of the separation of powers and inalienable rights)`, `The Royal Society of London (founded 1660; motto: "Nullius in verba" — "on no one's word" / verify by facts)`]
      },
      politicsInfo: {
        stateSystem: `Parliamentary constitutional monarchy`,
        rulingDynastyOrLeaders: `The Stuarts and the House of Orange: William III of Orange and Mary II, Sir Isaac Newton (Member of Parliament and Warden of the Royal Mint)`,
        keyReforms: [
          `The Great Recoinage of 1696, carried out by Newton to save the English pound from counterfeiters`,
          `The Act of Settlement of 1701, securing the Protestant succession to the Crown`,
          `Formation of the two-party system (Tories and Whigs)`
        ],
        ideologyOrPhilosophy: `Rationalism, John Locke's natural-law theory (rights to life, liberty and property).`
      },
      keyFigures: [
        { name: `Sir Isaac Newton`, role: `Greatest physicist and mathematician, Warden of the Mint` },
        { name: `Edmund Halley`, role: `Astronomer, calculator of Halley's Comet's orbit and sponsor of the publication of the "Principia"` },
        { name: `John Locke`, role: `Enlightenment philosopher, author of the "Two Treatises of Government"` }
      ],
      fact: `The story of the falling apple in the garden at Woolsthorpe is not fiction: Newton himself personally confirmed it to his biographer William Stukeley.`,
      location: `University of Cambridge / London, England`,
      quote: {
        text: `If I have seen further than others, it is because I stood on the shoulders of giants.`,
        author: `Isaac Newton`,
        context: `Letter to Robert Hooke (1675)`
      },
      triviaQuiz: {
        question: `What law of physics did Newton first formulate mathematically in the "Principia"?`,
        options: [
          `The law of radioactive decay`,
          `The law of universal gravitation`,
          `The law of the photoelectric effect`,
          `The law of conservation of energy in thermodynamics`
        ],
        correctIndex: 1,
        explanation: `In the "Mathematical Principles" Newton derived the law of universal gravitation: the force of attraction between two bodies is directly proportional to the product of their masses and inversely proportional to the square of the distance between them.`
      },
      relatedEventIds: ['galileo-telescope-astronomy', 'steam-engine-watt-revolution', 'einstein-relativity-theory']
    },

    'vasco-da-gama-india': {
      deepDive: [
        { title: `The sea route to India (1497–1499)`, content: `On 8 July 1497 a fleet of four ships under the command of Vasco da Gama set out from Lisbon. The Portuguese sought a sea route to the spices (pepper, cinnamon, cloves) controlled by Arabs and Venetians through the Mediterranean. The plan was to round Africa.

The expedition passed the Cape of Good Hope (November 1497), along the east coast of Africa — Mozambique, Mombasa, Malindi (where the pilot Ibn Majid joined), and on 20 May 1498 reached Calicut on the Malabar coast of India. The return voyage (September 1499) cost the lives of most of the crew: 55 of the 170 men returned, including da Gama himself.` },
        { title: `A revolution in world trade`, content: `The opening of the route to India overturned world trade: spices and Eastern goods went by sea, bypassing the Mediterranean and Arab middlemen. Portugal monopolized the trade (Cabral discovered Brazil; Almeida and Albuquerque built trading posts and fortresses — Goa, Malacca, Hormuz).

Pepper prices in Lisbon fell severalfold; Venice and the Ottoman Empire lost their role as intermediaries. The economic center of Europe shifted toward the Atlantic — the rise of Portugal, Spain, the Netherlands and England began. Maritime trade became the engine of "protoglobalization".` },
        { title: `Portugal's maritime empire`, content: `Vasco da Gama made two more voyages (1502–1503 — as "Admiral of the Sea" he crushed Calicut's resistance; 1524 — as Viceroy of India, where he died). The Portuguese "Estado da Índia" (State of India) was a network of fortified trading posts from Mozambique to Macau controlling the ocean trade.

The key to success was the superiority of the military fleet: carracks with heavy artillery against Arab dhows and Indian ships. Albuquerque created the system of "cartazes" (passes) and colonial fortresses. By the end of the 16th century the Portuguese language and trade spread from the Atlantic to the Pacific — the first global empire of Europe.` },
        { title: `The navigator's legacy`, content: `Vasco da Gama is a national hero of Portugal (Camões's epic "The Lusiads", 1572; his mausoleum in the Jerónimos Monastery in Lisbon). His route became the basis of imperial trade, and his name is borne by a city (Vasco da Gama, India), ships and the bridge over the Tagus (1998, the longest in Europe).

The opening of the route to India is comparable in importance to the discovery of America: it directly linked Europe and Asia, changing demography (European colonies in Asia), the economy (the appearance of tea, coffee and spices in Europe) and politics. Vasco da Gama proved: the ocean is not a border but a path connecting continents.` }
      ],
      year: 1498,
      yearDisplay: '1497–1499 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `Vasco da Gama: the sea route to India`,
      category: 'Geography',
      description: `The Portuguese expedition of Vasco da Gama, rounding the Cape of Good Hope, for the first time in history linked Europe with India by sea. The opening of the route to the spices and wealth of the East ended the Venetian-Arab monopoly on trade and made Portugal the first global empire.`,
      background: `Under Henry the Navigator, Portugal had spent decades exploring the coast of Africa. The goal was to reach India bypassing the Muslim intermediaries who controlled the overland spice routes.`,
      narrative: `In July 1497 a fleet of four ships set out from Lisbon. After 96 days of sailing, the sailors were the first Europeans to round the Cape of Good Hope. With the help of the Arab pilot Ahmad ibn Majid, the fleet crossed the Indian Ocean in 23 days and reached Calicut.`,
      chronology: [
        { time: `July 8, 1497 CE`, detail: `Departure of the fleet from Lisbon.` },
        { time: `November 1497 CE`, detail: `Rounding of the Cape of Good Hope.` },
        { time: `May 20, 1498 CE`, detail: `Arrival in Calicut on the Malabar coast.` },
        { time: `1499 CE`, detail: `Return to Lisbon; only 55 of 170 sailors survived.` }
      ],
      consequences: `The sea route to India changed world trade: Lisbon became a world port, and the Portuguese founded forts in Goa, Malacca and Hormuz, creating an ocean empire.`,
      culturalImpact: `The spice trade led to colonialism and global exchange: Europeans received pepper and cloves, while Asia received silver from America.`,
      keyFigures: [
        { name: `Vasco da Gama`, role: `Portuguese navigator who opened the sea route to India` },
        { name: `Ahmad ibn Majid`, role: `Arab pilot who guided the fleet across the Indian Ocean` }
      ],
      fact: `The expedition bought spices in India worth 60 times the cost of the voyage.`,
      location: `Lisbon — Calicut (India)`,
      archaeology: `The Monument to the Discoveries (Padrão dos Descobrimentos) in Lisbon immortalized the Age of Discovery.`,
      quote: {
        text: `We have come to seek Christians and spices.`,
        author: `Words of the Portuguese sailors`,
        context: `On the aims of Vasco da Gama's expedition`
      },
      relatedEventIds: ['columbus-discovers-america', 'magellan-circumnavigation']
    },

    'conquest-of-aztec-empire': {
      deepDive: [
        { title: `Cortés and the meeting of two worlds`, content: `In 1519 Hernán Cortés with a force of about 500 Spaniards, 16 horses and artillery landed on the Mexican coast. He burned his ships (so there would be no way back) and marched inland — toward the Aztec empire with a population of up to 25 million people.

Cortés's key weapon was not cannons but politics: he allied with the peoples oppressed by the Aztecs (Tlaxcalans, Totonacs) against their masters. The interpreter Malinche (Doña Marina), a captive noble Aztec, became his right hand, translating cultures and intrigues. An alliance with 200,000 indigenous warriors outweighed Spanish military superiority.` },
        { title: `Moctezuma and the fall of Tenochtitlan`, content: `Moctezuma II, the Aztec emperor, hesitated: according to prophecies and omens (a comet, fires), the Spaniards were taken now for gods, now for enemies. Cortés took the emperor under control in his own palace. But in 1520 an Aztec uprising (the "Night of Sorrows" of 30 June — the death of half the Spaniards) nearly destroyed the expedition.

In 1521 Cortés returned with fresh forces and Indian allies: the 75-day siege of Tenochtitlan — assaults, a smallpox plague, famine — ended on 13 August 1521 with the fall of the city. Emperor Cuauhtémoc was taken prisoner; the Aztec empire ceased to exist.` },
        { title: `Why the empire fell`, content: `The reasons for the Aztec defeat are complex: epidemics (the smallpox of 1520 carried off up to 50% of the population of the New World — the Aztecs had no immunity), technological superiority (steel, firearms, horses — the Aztecs had no draft animals or the wheel), and internal contradictions (tribes awaited liberation from tribute and human sacrifice).

Cortés used "psychological warfare" and Aztec traditions (cruelty comprehensible to the Indians). No less important: the Aztec state was a rigid pyramid with tributary provinces — without internal unity. The "conquest" was more an uprising against the empire, supported by the Spaniards.` },
        { title: `Colonial New Spain and its legacy`, content: `After the fall of Tenochtitlan, New Spain arose — a viceroyalty centered on Mexico City (built on the ruins of the Aztec capital). The Spaniards introduced Christianity, the Spanish language, bullfighting and latifundia (haciendas); mestizos — descendants of Spaniards and Indians — became a new estate. Missionaries (Bernardino de Sahagún) recorded Aztec culture in codices.

The legacy of the conflict is contradictory: for Mexicans it is tragic loss and the birth of a new nation (mestizo identity); for Indians it is colonialism and cultural trauma. The events of 1521 (the 500th anniversary, 2021) are being rethought: "the meeting of two worlds" versus "genocide". Mexico combines the Aztec flag and the Spanish language — the memory of the conquest lives on in every street of Mexico City.` }
      ],
      year: 1521,
      yearDisplay: '1519–1521 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The Conquest: the fall of Tenochtitlan`,
      category: 'Politics & Wars',
      description: `The Spanish conquistador Hernán Cortés with a force of 500 men and thousands of Tlaxcalan allies besieged and destroyed the Aztec capital Tenochtitlan. The death of the Aztec empire marked the establishment of Spanish rule over Mexico and the beginning of the colonial era in America.`,
      background: `The Aztec empire, built on tribute and human sacrifice, had many discontented vassals. The Spaniards brought firearms, steel, horses and — inadvertently — smallpox, which devastated the indigenous population.`,
      narrative: `Cortés, burning his ships, marched inland, forging alliances with the enemies of the Aztecs. In 1520 the "Night of Sorrows" turned into a Spanish rout, but smallpox and superior weaponry decided the outcome of the siege: after 75 days the city fell, and Moctezuma and his successor died.`,
      chronology: [
        { time: `April 1519 CE`, detail: `Cortés lands on the coast of Mexico and burns his ships.` },
        { time: `November 8, 1519 CE`, detail: `The Spaniards enter Tenochtitlan; Moctezuma is taken captive.` },
        { time: `June 30, 1520 CE`, detail: `The "Night of Sorrows": the death of most of Cortés's force.` },
        { time: `August 13, 1521 CE`, detail: `The fall of Tenochtitlan after a three-month siege.` }
      ],
      consequences: `Mexico became the viceroyalty of New Spain. The demographic catastrophe of the Indians, forcible conversion to Christianity and the exploitation of the silver mines determined the fate of the continent for centuries.`,
      warInfo: {
        warName: `The Spanish conquest of the Aztec empire`,
        period: `1519–1521 CE`,
        belligerents: [
          { faction: `Spanish conquistadors and allied Indians (Tlaxcalans)`, leaders: [`Hernán Cortés`] },
          { faction: `The Aztec empire`, leaders: [`Moctezuma II`, `Cuitláhuac`, `Cuauhtémoc`] }
        ],
        casusBelli: `Cortés's drive for conquest and wealth, and Aztec resistance to Spanish penetration.`,
        turningPoints: ['The Night of Sorrows (1520)', 'The smallpox epidemic in Tenochtitlan', 'The siege and capture of the city (1521)'],
        peaceTreatyOrOutcome: `Cuauhtémoc's capitulation and the complete destruction of Tenochtitlan.`,
        geopoliticalConsequences: `The creation of the Spanish colonial empire in the New World and the "silver" transatlantic exchange.`
      },
      keyFigures: [
        { name: `Hernán Cortés`, role: `Conquistador, conqueror of Mexico` },
        { name: `Moctezuma II`, role: `Ruler of the Aztecs, who died in 1520` },
        { name: `Cuauhtémoc`, role: `The last Aztec ruler, hero of the resistance` }
      ],
      fact: `Cortés's force (about 500 Spaniards) faced an Aztec army of one hundred thousand; the decisive factor was epidemics, not just weapons.`,
      location: `Tenochtitlan (modern Mexico City, Mexico)`,
      archaeology: `The ruins of the Templo Mayor were found on the site of Tenochtitlan; Aztec codices describe the conquest.`,
      quote: {
        text: `We tore down the city house by house until nothing was left of it but ashes.`,
        author: `Bernal Díaz del Castillo`,
        context: `"The True History of the Conquest of New Spain"`
      },
      relatedEventIds: ['aztec-tenochtitlan-foundation', 'conquest-of-inca-empire']
    },

    'conquest-of-inca-empire': {
      deepDive: [
        { title: `Pizarro and the "Cajamarca trap"`, content: `In 1532 Francisco Pizarro with 168 soldiers and 37 horses landed in Peru. The Inca empire was in crisis: a civil war between the brothers Atahualpa and Huáscar over the throne, and a smallpox epidemic brought earlier than the Spaniards. On 16 November at Cajamarca, Pizarro staged a "meeting" with the emperor.

Atahualpa arrived at the square with a retinue of thousands, confident in his strength. At a signal the Spaniards (hidden in the buildings) opened fire, and the cavalry mowed down the Indians — thousands died and the emperor was taken prisoner. The capture of the supreme "Son of the Sun" paralyzed an empire where power was absolute.` },
        { title: `The ransom and execution of Atahualpa`, content: `In exchange for his freedom, Atahualpa offered a ransom: a room filled with gold and two with silver. Treasures were brought from all over the empire, but Pizarro, fearing the release of the prisoner, brought charges (paganism, rebellion, the murder of his brother Huáscar). On 26 July 1533 Atahualpa was executed (strangled — "out of mercy" instead of the stake).

The execution shocked the Indians: "the sun does not die", but its son perished. The lesson of the "Cajamarca trap" is a textbook "carpet" of negotiations: the Spaniards promised freedom, demanded gold, then killed. The Incas never again had a single leader — the empire fragmented into pockets of resistance.` },
        { title: `The fall of the empire and uprisings`, content: `The Spaniards occupied Cuzco (November 1533), installing the puppet Inca Manco. In 1536 Manco raised a great revolt — he besieged Cuzco (10 months) and tried to drive the Spaniards out, but the siege was lifted. Manco took refuge in Vilcabamba — the "last stronghold of the Incas", where his successors resisted until 1572 (the execution of Túpac Amaru I).

The causes of the empire's ruin: epidemics (up to 90% of the population in some regions within a generation), the superiority of steel armor and cavalry (the Incas fought with cotton armor and clubs), the absence of horses and the wheel, and disunity after the civil war. But uprisings and "New Incas" (Quechua leaders) continued for centuries — right up to the rebellion of Túpac Amaru II (1780–1781).` },
        { title: `Legacy and memory`, content: `The Spaniards built their empire on Inca foundations: the viceroyalty of Peru (1542), cities, churches, forced labor (mita) in the mines (Potosí). The Quechua and Aymara, the "living descendants of the Incas", preserved their language, traditions, weaving and terrace agriculture. Machu Picchu, discovered in 1911, became a symbol of Inca greatness.

In 2007 Machu Picchu was recognized as one of the "New Seven Wonders of the World". The memory of the "golden empire" lives in myths (the search for El Dorado), literature (the novel "Tupac Amaru"), cinema and the modern identity of Peru, Bolivia and Ecuador. The conquest of the Incas is the tragedy of one of the greatest civilizations of the world, destroyed by a handful of adventurers and viruses.` }
      ],
      year: 1533,
      yearDisplay: '1532–1533 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The conquest of the Inca empire: the execution of Atahualpa`,
      category: 'Politics & Wars',
      description: `Francisco Pizarro with 168 Spaniards captured the Inca emperor Atahualpa at Cajamarca and then executed him. The capture of the ruler and the subsequent civil war allowed a handful of conquistadors to seize the largest state of South America — the empire of Tawantinsuyu.`,
      background: `After the death of Huayna Capac, the empire was weakened by a war for the throne between the brothers Atahualpa and Huáscar. Atahualpa won, but the country was split.`,
      narrative: `At Cajamarca, Atahualpa met the Spaniards and rejected the demand to be baptized. Pizarro set an ambush: artillery and cavalry routed the emperor's retinue. For his release the Incas filled a room with gold, but the Spaniards executed Atahualpa anyway in 1533.`,
      chronology: [
        { time: `1532 CE`, detail: `Pizarro's landing in Peru and the march to Cajamarca.` },
        { time: `November 16, 1532 CE`, detail: `Capture of Atahualpa at Cajamarca.` },
        { time: `July 26, 1533 CE`, detail: `Execution of Atahualpa.` },
        { time: `1537 CE`, detail: `Foundation of Lima — the new capital of the viceroyalty of Peru.` }
      ],
      consequences: `The death of the Inca empire opened the way for the Spanish colonization of the Andes; the state system, roads and terraces of the Incas were used by the colonial administration.`,
      culturalImpact: `The Incas left a legacy of quipus, the architecture of Machu Picchu and the Quechua language, still spoken by millions of people.`,
      keyFigures: [
        { name: `Francisco Pizarro`, role: `Conquistador, conqueror of Peru` },
        { name: `Atahualpa`, role: `The last independent ruler of the Inca empire` }
      ],
      fact: `Atahualpa's ransom consisted of a room of gold (8.5 × 5.2 × 2.5 meters) and two rooms of silver — the largest ransom in history.`,
      location: `Cajamarca, Peru`,
      archaeology: `The Spanish chronicles of Garcilaso de la Vega and the Inca codices describe the conquest of Peru.`,
      relatedEventIds: ['inca-empire-expansion', 'conquest-of-aztec-empire']
    },

    'english-civil-war': {
      deepDive: [
        { title: `The clash of king and parliament`, content: `The English Revolution (1642–1651), also known as the Civil War, was a conflict between King Charles I Stuart and Parliament over supreme power. Charles ruled without Parliament for 11 years (1629–1640), imposing taxes arbitrarily and clashing with the Puritan opposition over religion.

The occasion was the uprisings in Scotland and the summoning of the "Long Parliament" (1640), which demanded reforms. In August 1642 Charles raised the royal standard at Nottingham — the civil war between "Cavaliers" (Royalists) and "Roundheads" (supporters of Parliament) began.` },
        { title: `Cromwell and the "New Model Army"`, content: `Parliament created the "New Model Army" (1645) — a professional force with strict discipline, where officers were appointed by merit, not birth. It was commanded by Oliver Cromwell, a yeoman squire who became a brilliant commander: the victories at Marston Moor (1644) and Naseby (1645) broke the Royalists.

Charles I, captured and resorting to double-dealing, was seized again. Parliament, purged of moderates by "Pride's Purge", instituted a trial of the king. On 30 January 1649 Charles I was beheaded before Whitehall — the first time in history a king was executed by the judgment of a court of the people.` },
        { title: `The Republic and the Protectorate`, content: `After Charles's execution England became a republic (the Commonwealth, 1649). Cromwell suppressed uprisings (Drogheda in Ireland, Dunbar in Scotland) but could not build a stable democracy: conflict with the "Levellers" (radical egalitarians) and the army. In 1653 Cromwell proclaimed himself Lord Protector — a military dictatorship.

The Protectorate was tolerant in religion but suppressed political opponents; the economy, the merchant fleet and the "Navigation Act" (1651) strengthened England as a maritime power. After Cromwell's death (1658) his son could not hold power, and in 1660 the monarchy of Charles II was restored.` },
        { title: `The significance of the revolution`, content: `The English Revolution determined the future of Britain and the world: Parliament triumphed over absolutism, laying the foundations of constitutional monarchy (strengthened by the "Glorious Revolution" of 1688–1689). The ideas of liberty, human rights and the separation of powers (Locke, Hobbes, "Leviathan" 1651) grew out of these events.

The "Bill of Rights" (1689), the Tories and Whigs, the party system — the legacy of the revolutionary era. For Britons it is contested memory: Charles I is venerated as a martyr, Cromwell as a dictator and founder of the modern army. His head, displayed on a spike after his death, was only buried in the 1960s. The revolution showed that the king's power is not absolute — a lesson America soon repeated.` }
      ],
      year: 1642,
      yearDisplay: '1642–1651 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The English Revolution and the execution of Charles I`,
      category: 'Politics & Wars',
      description: `The conflict between Parliament and King Charles I Stuart turned into a civil war in which Oliver Cromwell's "Roundhead" forces defeated the Royalists. The king's execution in 1649 and the proclamation of the republic became the first great revolution in history to depose a monarch by the verdict of a court.`,
      background: `Charles I ruled without Parliament for 11 years, imposed unpopular taxes and strove for absolute power, relying on the doctrine of the "divine right of kings". The English Puritans demanded reform of the Church and limitation of royal power.`,
      narrative: `In 1642 Charles raised his banner at Nottingham — the war began. Cromwell created the "Ironsides" — a disciplined New Model Army that defeated the Royalists at Naseby (1645). After the king's capture, a parliamentary court condemned him to death.`,
      chronology: [
        { time: `1640 CE`, detail: `Summoning of the Long Parliament and the beginning of the revolution.` },
        { time: `1642 CE`, detail: `Start of the civil war between Parliament and the king.` },
        { time: `June 14, 1645 CE`, detail: `Defeat of the Royalists at Naseby.` },
        { time: `January 30, 1649 CE`, detail: `Execution of Charles I before Whitehall.` },
        { time: `1653–1658 CE`, detail: `The Protectorate of Oliver Cromwell.` }
      ],
      consequences: `England temporarily became a republic (the Commonwealth), and after the Stuart Restoration of 1660 Parliament retained control over taxes and the army — the foundation of the future constitutional monarchy.`,
      culturalImpact: `A monument of the era was Thomas Hobbes's pamphlet "Leviathan" (1651), which grounded the theory of the social contract.`,
      keyFigures: [
        { name: `Charles I Stuart`, role: `King of England, executed by the verdict of Parliament` },
        { name: `Oliver Cromwell`, role: `Leader of the parliamentary army, Lord Protector` }
      ],
      fact: `The execution of Charles I set a precedent: for the first time in history a monarch was tried and executed by a parliamentary court.`,
      location: `England (London, Nottingham, Naseby)`,
      archaeology: `The Civil War Museum at Naseby and Westminster Hall in London preserve the memory of the revolution.`,
      relatedEventIds: ['magna-carta-libertatum', 'glorious-revolution']
    },

    'siege-of-vienna-1683': {
      deepDive: [
        { title: `The great siege of 1683`, content: `In the summer of 1683 a 150,000-strong Ottoman army under Grand Vizier Kara Mustafa besieged Vienna — the capital of the Habsburgs and the western outpost of Christian Europe. Emperor Leopold I fled to Passau, leaving the city under the command of Count Rüdiger von Starhemberg with 11–15 thousand defenders.

The siege lasted from 14 July to 12 September. The defenders repelled the assaults, while the Ottomans dug tunnels (mines) and shattered the walls with cannons. The city held out despite hunger and plague, awaiting the relief army being gathered under the Polish king John III Sobieski and Charles of Lorraine.` },
        { title: `The battle for Vienna: Sobieski's cavalry`, content: `On 12 September 1683 the allied army (Poles, Austrians, Germans — about 70–80 thousand) attacked the Turkish camp. The decisive blow was struck by John Sobieski: 20 thousand winged hussars — the famous Polish cavalry — descended from Kahlenberg and broke through the Ottoman lines.

The victory was total: Kara Mustafa fled, abandoning a camp full of treasures; the Ottomans lost up to 20 thousand killed. Sobieski wrote to his wife: "We came, we saw, and God conquered." The Battle of Vienna was a turning point: it stopped Ottoman expansion into Europe and initiated the "Great Turkish War".` },
        { title: `The Holy League and the end of the Ottoman threat`, content: `The victory at Vienna inspired the creation of the "Holy League" (1684): the Holy Roman Empire, Poland, Venice and later Russia united against the Ottomans. The war (1683–1699) ended with the Peace of Karlowitz (1699): the Habsburgs regained Hungary, Transylvania and Slavonia.

Russia joined the League (1686) and took Azov in 1696 — the beginning of Peter I's march to the south. The Ottoman Empire moved from expansion to defense; its decline became evident. The lesson of 1683 — a coalition of divided Christian states was able to unite against a common enemy and win.` },
        { title: `Legacy: from the croissant to the Congress of Vienna`, content: `The events of 1683 left cultural traces: according to legend, Viennese bakers, hearing of the mines, baked "crescent rolls" shaped like the half-moon — the prototype of the croissant; the coffee abandoned by the Turks became the basis of Viennese coffeehouses (the "coffee house" — Vienna's contribution to European culture).

The Ottoman threat disappeared, and Europe turned to its internal affairs: the Congress of Vienna (1815) restored the balance of power after Napoleon. Vienna grew into a world capital. The battle of 1683 is a symbol of European unity and the memory of the "shield of Christianity", while for the Ottoman Empire it marked the beginning of a century of losses. Kahlenberg remains a place of memory and Vienna's viewpoint.` }
      ],
      year: 1683,
      yearDisplay: 'September 12, 1683 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The Siege of Vienna 1683: the halt of Ottoman expansion`,
      category: 'Politics & Wars',
      description: `A 120,000-strong Ottoman army under Grand Vizier Kara Mustafa besieged Vienna — the last stronghold of Christian Europe on the Danube. The decisive attack of the combined forces of the Polish king John III Sobieski and the imperial army of Charles of Lorraine routed the besiegers and forever stopped the Ottoman Empire's advance deep into Europe.`,
      background: `The Ottoman Empire, weakened after the failed siege of Vienna in 1529, had grown strong again. Hungary, convulsed by an uprising against the Habsburgs, called in the Ottomans; the army of Sultan Mehmed IV marched north.`,
      narrative: `For two months the garrison under Count Rüdiger von Starhemberg defended itself, countermining the Ottoman tunnels. In September the army of John Sobieski approached the city: on 12 September, after an eight-hour battle on Kahlenberg hill, the Polish cavalry and the imperial troops overturned the Ottomans, who abandoned a camp with countless booty.`,
      chronology: [
        { time: `July 14, 1683 CE`, detail: `Beginning of the siege of Vienna by Kara Mustafa.` },
        { time: `September 12, 1683 CE`, detail: `The Battle of Kahlenberg: the rout of the Ottoman army.` },
        { time: `1699 CE`, detail: `The Peace of Karlowitz: the Ottomans lose Hungary forever.` }
      ],
      consequences: `The victory at Vienna strengthened the Habsburg empire and the Polish-Saxon alliance. Ottoman expansion in Europe was stopped forever; the slow decline of the Porte began.`,
      warInfo: {
        warName: `The Great Turkish War`,
        period: `1683–1699 CE`,
        belligerents: [
          { faction: `Holy Roman Empire, Polish-Lithuanian Commonwealth`, leaders: [`John III Sobieski`, `Charles V of Lorraine`] },
          { faction: `Ottoman Empire`, leaders: [`Kara Mustafa Pasha`] }
        ],
        casusBelli: `The Ottoman attempt to capture Vienna — the key to Central Europe.`,
        turningPoints: ['The siege of Vienna and the Battle of Kahlenberg', 'The great Battle of Zenta (1697)'],
        peaceTreatyOrOutcome: `The Peace of Karlowitz of 1699: Hungary and Transylvania pass to the Habsburgs.`,
        geopoliticalConsequences: `The end of the Ottoman threat to Central Europe and Austria's rise as a great power.`
      },
      keyFigures: [
        { name: `John III Sobieski`, role: `Polish king, chief savior of Vienna` },
        { name: `Kara Mustafa Pasha`, role: `Ottoman grand vizier, organizer of the siege` },
        { name: `Ernst Rüdiger von Starhemberg`, role: `Commander of Vienna's defense` }
      ],
      fact: `Historians call the charge of the Polish hussars at Kahlenberg the largest cavalry attack in history.`,
      location: `Vienna, Austria`,
      quote: {
        text: `We came, we saw, and God conquered.`,
        author: `John III Sobieski`,
        context: `Words attributed to the king after the victory at Vienna`
      },
      relatedEventIds: ['fall-of-constantinople', 'treaty-of-westphalia']
    },

    'glorious-revolution': {
      deepDive: [
        { title: `1688–1689: the "glorious" change of power`, content: `The Glorious Revolution of 1688–1689 — the overthrow of King James II Stuart and the invitation to the throne of his daughter Mary and her husband William III of Orange. The coup was called "glorious" because it passed almost without bloodshed and cemented parliamentary monarchy.

The causes: James II, a Catholic, tried to restore Catholicism and absolutism, contrary to the "Bill of Rights" and Parliament. Seven Protestant peers secretly invited William, the Stadtholder of Holland. On 5 November 1688 he landed at Torbay; James, abandoned by his army, fled to France.` },
        { title: `The Bill of Rights of 1689`, content: `Parliament offered William and Mary the crown on condition they accept the "Bill of Rights" (1689): a ban on a standing army without Parliament's consent, free parliamentary elections and debates, regular sessions of Parliament, a ban on cruel punishments, and freedom of worship for Protestants.

The Bill of Rights is the foundation of the British constitution and the model for the American "Bill of Rights" (1791) and the UN "Universal Declaration of Human Rights" (1948). The principle that "the king's power is limited by law and Parliament" became the core of modern constitutionalism. In the same year 1689 John Locke wrote the "Two Treatises of Government", grounding the people's right to resist tyranny.` },
        { title: `Constitutional monarchy`, content: `The revolution of 1688 completed the struggle of king and Parliament begun in the 1640s: England became a constitutional monarchy. The supremacy of Parliament (parliamentary sovereignty), the cabinet of ministers, the independence of the courts, regular parliaments — institutions entrenched after 1688.

William III linked Britain with the Netherlands (opposition to the France of Louis XIV) and brought the country into great European politics. The Act of Settlement (1701) excluded Catholics from the succession; from 1714 the Hanoverian dynasty ruled — "the king reigns but does not govern": real power passed to the prime ministers.` },
        { title: `Legacy for the world`, content: `The "Glorious Revolution" became the archetype of a "revolution from above": a change of power with the preservation of order and law. Its ideas — limiting the monarchy, citizens' rights, the rule of law — were exported to America (the Declaration of Independence of 1776, the Constitution of 1787) and influenced all subsequent constitutional movements.

For Britain, 1688 is the foundation of "English liberty" (freedom of speech, the press, habeas corpus). For conservatives — the preservation of tradition; for liberals — the triumph of Parliament. The Act of Settlement of 1701 is still in force. The memory of the "glorious" revolution is a model of how power can be changed without the guillotine and civil war.` }
      ],
      year: 1688,
      yearDisplay: '1688–1689 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The Glorious Revolution and the Bill of Rights`,
      category: 'Politics & Wars',
      description: `The peaceful deposition of King James II and the accession of William III of Orange with his wife Mary. Parliament cemented its supreme power with the Bill of Rights of 1689 — an act that limited the prerogatives of the Crown and became the foundation of the British constitutional monarchy.`,
      background: `James II, a Catholic, sought to restore Catholicism and absolute power, ignoring Parliament and the laws. The English Protestant nobility called the Stadtholder of Holland, William of Orange, to the throne.`,
      narrative: `William landed with an army at Torbay in November 1688; James's army went over to his side, and the king fled to France. The Parliament convened by William adopted the Bill of Rights, which forbade the king from suspending laws and imposing taxes without Parliament's consent.`,
      chronology: [
        { time: `November 5, 1688 CE`, detail: `William of Orange lands at Torbay.` },
        { time: `December 1688 CE`, detail: `Flight of James II to France.` },
        { time: `February 13, 1689 CE`, detail: `Adoption of the Bill of Rights.` },
        { time: `1701 CE`, detail: `The Act of Settlement: Catholics permanently barred from the throne.` }
      ],
      consequences: `The power of Parliament became supreme in the state. The Bill of Rights inspired the US Declaration of Independence and the Declaration of the Rights of Man of the French Revolution.`,
      lawInfo: {
        title: `Bill of Rights of 1689`,
        adoptedBy: `The Convention Parliament of England`,
        yearAdopted: `1689 CE`,
        jurisdiction: `Kingdom of England (later — Great Britain)`,
        keyArticles: [
          `Prohibition on suspending laws and imposing taxes without Parliament's consent`,
          `Free elections and freedom of speech in Parliament`,
          `Prohibition on a standing army in peacetime without parliamentary approval`,
          `Guarantee of the right of petition and of a fair trial by jury`
        ],
        impact: `The foundation of modern constitutional monarchy and parliamentary democracy.`,
        significance: `Formulation of the principles of the rule of law, borrowed by the constitutions of many countries.`
      },
      keyFigures: [
        { name: `William III of Orange`, role: `King of England after the revolution` },
        { name: `Mary II`, role: `Queen co-regnant, daughter of James II` },
        { name: `John Locke`, role: `Philosopher who grounded the people's right to overthrow tyranny` }
      ],
      fact: `The revolution was called "Glorious" precisely because it was accomplished almost without bloodshed.`,
      location: `England (London, Torbay)`,
      archaeology: `The Bill of Rights Act of 1689 is kept in the Parliamentary Archives in Westminster.`,
      relatedEventIds: ['english-civil-war', 'declaration-of-independence']
    },

    'peter-great-reforms': {
      deepDive: [
        { title: `Peter I: the tsar-reformer`, content: `Peter I (1672–1725), the last tsar and first emperor of Russia, carried out a radical modernization of the country along Western European models. In 1697–1698 he traveled through Europe incognito (the "Great Embassy"), worked as a carpenter in the shipyards of Holland and England, and studied shipbuilding, crafts and science.

Upon his return, Peter began the "Petrine reforms" that broke the country's old ways: European dress and shaving of beards (a beard tax), calendar reform (1700 — from the birth of Christ), the creation of a navy, an army and a new capital. The reforms were carried out harshly, "with the knout and iron", splitting society into supporters and opponents.` },
        { title: `Army, navy and the Great Northern War`, content: `Peter created a regular army based on conscription and the first Russian navy (Voronezh, Arkhangelsk). The Great Northern War (1700–1721) with Sweden became his main war: the defeat at Narva (1700) was followed by the victory at Poltava (27 June 1709), which destroyed the Swedish army of Charles XII.

The victory in the war (the Treaty of Nystad, 1721) gave Russia access to the Baltic: Ingria, Estonia and Livonia. Peter founded St. Petersburg (1703) — "a window to Europe" — and moved the capital there (1712). In 1721 the Senate conferred on him the title of Emperor of All Russia — Russia became an empire.` },
        { title: `Reform of government and the "Table of Ranks"`, content: `Peter reformed the state: he replaced the prikazy (chancelleries) with collegia (on the European model), established the Senate (1711), the Holy Synod (church administration — replacing the patriarchate) and gubernias (provinces). The "Table of Ranks" (1722) introduced a single ladder of ranks (14 classes) in which advancement depended on service, not birth — "nobility by merit".

The economy: manufactories, mining plants (the Urals), canals, trading ports; mercantilism and protectionism (duties on imports). Science and education: the Kunstkamera (1714, the first museum), the Academy of Sciences (1724), schools, "arithmetic" schools, the newspaper "Vedomosti". The Russian alphabet received a civil script (1708).` },
        { title: `The cost and legacy of the Petrine reforms`, content: `Peter's reforms cost the country enormous sacrifices: wars, taxes (the poll tax), forced labor, the "case of Tsarevich Alexei" (executed in 1718). Opponents of the reforms were punished cruelly (the executions of the streltsy, the Old Believers). The modernization touched only the upper layers of society — the split between the "European" court and the "patriarchal" village.

Peter's legacy is contested: for some he is a great reformer who created an empire and a navy; for others, an "Antichrist" who destroyed tradition. The result is objective: Russia became a great European power, an empire with a regular army, a navy, science and bureaucracy. Petersburg — the "northern Palmyra" — remains a symbol of his design. The monument "The Bronze Horseman" (Falconet) is a manifesto of his era.` }
      ],
      year: 1703,
      yearDisplay: '1682–1725 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The reforms of Peter I and the birth of the Russian Empire`,
      category: 'Politics & Wars',
      description: `Tsar Peter I carried out a radical modernization of Russia: he created a regular army and navy, founded the new capital St. Petersburg, introduced European customs, reformed the Church and administration, and established the Academy of Sciences. After the victory in the Great Northern War (1721) Russia became an empire — a great European power.`,
      background: `At the end of the 17th century Russia lagged behind Western Europe in military, economic and cultural development. The lack of access to the seas and an unreformed army made the country vulnerable.`,
      narrative: `The young tsar twice made the "Great Embassy" to Europe (1697–1698), worked as a carpenter in the shipyards and studied shipbuilding. Upon his return he fought the boyar opposition, shaved beards, introduced a new era and the Julian calendar, and moved the capital to the banks of the Neva.`,
      chronology: [
        { time: `1697–1698 CE`, detail: `The Great Embassy: Peter's acquaintance with Europe.` },
        { time: `1700–1721 CE`, detail: `The Great Northern War against Sweden.` },
        { time: `1703 CE`, detail: `Foundation of St. Petersburg.` },
        { time: `1721 CE`, detail: `The Treaty of Nystad and the proclamation of the Russian Empire.` }
      ],
      consequences: `Russia gained access to the Baltic Sea, a modern army and navy, manufactories, science and a new capital. The price was enormous sacrifices, serfdom and the split of society.`,
      lawInfo: {
        title: `Table of Ranks of 1722`,
        adoptedBy: `Emperor Peter I`,
        yearAdopted: `1722 CE`,
        jurisdiction: `Russian Empire`,
        keyArticles: [
          `Introduction of 14 classes of ranks for military, civil and court service`,
          `Advancement in service for personal merit, not noble birth`,
          `The possibility for non-nobles to obtain nobility through years of service`,
          `State service as the chief duty of the nobility`
        ],
        impact: `A bureaucratic system of government was created that lasted until 1917.`,
        significance: `Opened the path to social mobility and laid the foundations of the modern bureaucracy.`
      },
      keyFigures: [
        { name: `Peter I the Great`, role: `First Emperor of All Russia, reformer` },
        { name: `Alexander Menshikov`, role: `Peter's associate, first governor-general of St. Petersburg` }
      ],
      fact: `From 1700 to 1721 more than 200 manufactories were founded in Russia — the country for the first time became self-sufficient in metallurgy and armaments.`,
      location: `Moscow / St. Petersburg, Russia`,
      quote: {
        text: `We have cut a window into Europe.`,
        author: `Alexander Pushkin`,
        context: `"The Bronze Horseman" on the reforms of Peter I`
      },
      relatedEventIds: ['treaty-of-westphalia', 'age-of-enlightenment']
    },

    'age-of-enlightenment': {
      deepDive: [
        { title: `The Age of Reason (18th century)`, content: `The Enlightenment (the Age of Reason, c. 1680–1790) — an intellectual movement of Europe that proclaimed the supremacy of reason, freedom, tolerance and progress. The Enlightenment philosophers — Locke, Voltaire, Montesquieu, Rousseau, Diderot, Kant — urged people to "dare to know" (Sapere aude) and criticized absolutism, superstition and prejudice.

The Enlightenment rested on the successes of science (Newton, Bacon) and rejected dogma: "I disapprove of what you say, but I will defend to the death your right to say it" (Voltaire). Key ideas: the natural rights of man, the separation of powers, freedom of speech and the press, religious tolerance, progress through education.` },
        { title: `The Encyclopedia and the salons`, content: `The center of the Enlightenment was Paris: Diderot and d'Alembert's "Encyclopedia" (1751–1772, 28 volumes) — a compendium of knowledge spread across Europe, "the symbol of the enlightened century". The salon conversations of the philosophers, the Physiocrats (Quesnay), "enlightened absolutism" (Frederick II, Catherine II, Joseph II) — Enlightenment ideas penetrated into the palaces.

Coffeehouses and clubs (London), Masonic lodges, and scientific academies (St. Petersburg, Berlin) became "republics of scholars". The press, journals and newspapers spread the ideas of freedom. The Enlightenment created the "public sphere" — the space of public opinion that preceded modern democracy.` },
        { title: `The philosophy of freedom and law`, content: `Locke ("Two Treatises of Government", 1689) grounded the people's right to resist tyranny and the "natural rights" (life, liberty, property). Montesquieu ("The Spirit of the Laws", 1748) developed the theory of the separation of powers — legislative, executive, judicial. Rousseau ("The Social Contract", 1762) — popular sovereignty: "Man is born free, and everywhere he is in chains".

Voltaire fought "fanaticism" and defended freedom of speech. Kant in the "Critique of Pure Reason" (1781) defined the limits of knowledge, and in "Answering the Question: What is Enlightenment?" (1784) urged "emergence from self-incurred immaturity". The economist Adam Smith ("The Wealth of Nations", 1776) laid the foundations of liberal economics — the "invisible hand of the market".` },
        { title: `The legacy of the Enlightenment`, content: `The ideas of the Enlightenment gave rise to the great revolutions: the American (1776, the "Declaration of Independence"), the French (1789, the "Declaration of the Rights of Man and of the Citizen"), and inspired constitutions and reforms around the world. The Enlightenment created modern values: human rights, democracy, freedom of the press, science and education.

Today the "Enlightenment project" is criticized (Eurocentrism, rationalism, colonial ambitions), but its core — reason, tolerance, critical thinking — remains the foundation of liberal democracy. Man's responsibility for his own judgment, proclaimed by Kant, is the eternal lesson of an era when "the light of reason" ignited a new epoch in the history of mankind.` }
      ],
      year: 1748,
      yearDisplay: '1715–1789 CE',
      era: 'early_modern',
      eraName: 'Renaissance & discoveries',
      title: `The Age of Enlightenment: reason against prejudice`,
      category: 'Religion & Thought',
      description: `An intellectual movement that proclaimed reason the supreme judge of all things. The Enlightenment philosophers — Voltaire, Montesquieu, Rousseau, Diderot, Kant — attacked absolutism, church dogma and estate privileges, and grounded human rights, the separation of powers and freedom of speech, preparing the great revolutions of the 18th–19th centuries.`,
      background: `The successes of the Scientific Revolution (Newton, Locke) showed that the world is knowable through the laws of reason. The spread of printing, salons and encyclopedias created a public sphere of critical thought.`,
      narrative: `The center of the movement was Diderot and d'Alembert's "Encyclopedia" (1751–1772) — 28 volumes of systematized knowledge. The philosophes corresponded with monarchs ("enlightened absolutism" of Catherine II and Frederick II), but their ideas ultimately undermined the very foundations of the monarchies.`,
      chronology: [
        { time: `1690 CE`, detail: `John Locke's "An Essay Concerning Human Understanding".` },
        { time: `1748 CE`, detail: `Montesquieu's "The Spirit of the Laws" — the theory of the separation of powers.` },
        { time: `1751–1772 CE`, detail: `Publication of the "Encyclopedia" by Diderot and d'Alembert.` },
        { time: `1781 CE`, detail: `Immanuel Kant's "Critique of Pure Reason".` },
        { time: `1789 CE`, detail: `The French Revolution — the practical embodiment of Enlightenment ideas.` }
      ],
      consequences: `The ideas of the Enlightenment underlay the US Declaration of Independence, the Declaration of the Rights of Man and of the Citizen, and modern concepts of the rule of law.`,
      culturalImpact: `The Enlightenment produced the secularization of society, classicism in art and science in the modern sense of the word.`,
      keyFigures: [
        { name: `Voltaire`, role: `French philosopher, fighter for freedom of speech` },
        { name: `Charles de Montesquieu`, role: `Theorist of the separation of powers` },
        { name: `Jean-Jacques Rousseau`, role: `Author of "The Social Contract"` },
        { name: `Immanuel Kant`, role: `Philosopher, motto of the Enlightenment: "Have the courage to use your own understanding"` }
      ],
      fact: `The motto of the Enlightenment "Sapere aude!" ("Dare to know!") was made by Immanuel Kant the symbol of the entire era.`,
      location: `France, England, Germany (a pan-European movement)`,
      quote: {
        text: `I disapprove of what you say, but I will defend to the death your right to say it.`,
        author: `Voltaire`,
        context: `A phrase expressing the principle of freedom of speech (attributed by E. Hall)`
      },
      triviaQuiz: {
        question: `Which work of Montesquieu grounded the principle of the separation of powers?`,
        options: [`"The Social Contract"`, `"The Spirit of the Laws"`, `"The Encyclopedia"`, `"Critique of Pure Reason"`],
        correctIndex: 1,
        explanation: `In "The Spirit of the Laws" (1748) Montesquieu divided power into legislative, executive and judicial.`
      },
      relatedEventIds: ['glorious-revolution', 'french-revolution-bastille', 'declaration-of-independence']    }
};
