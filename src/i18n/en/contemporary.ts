import { TimelineEvent } from '../../types';

export const EN_CONTEMPORARY: Record<string, Partial<TimelineEvent>> = {
    'russian-revolution-1917': {
      deepDive: [
        { title: `The Revolution of 1917`, content: `In 1917 Russia experienced two revolutions: the February Revolution (February 27 / March 12 — the overthrow of the monarchy, the abdication of Nicholas II on March 2/15, the Provisional Government, and a dual power shared with the Soviets) and the October Revolution (October 25 / November 7 — Lenin's Bolsheviks seized power: "By ten in the morning the government has been overthrown"). The era of the USSR began.

Causes: the First World War (exhaustion, the "February famine"), the crisis of the army and the rear, the autocracy (the tsar's weakness, Rasputin), the peasant question (land scarcity), workers' unrest (January 9, 1905, Bloody Sunday), radicalization (Bolsheviks, Mensheviks, Socialist Revolutionaries). February — a "bloodless" revolution; October — a coup "for the power of the Soviets".` },
        { title: `The October Coup`, content: `October 24–26 (November 6–8), 1917: the Bolsheviks (Lenin, Trotsky, Sverdlov, Kamenev) captured Petrograd — the cruiser Aurora (a blank shot aimed at the Winter Palace), the Military Revolutionary Committee, the Red Guard. The Provisional Government (Kerensky) was arrested; the Second All-Russian Congress of Soviets proclaimed the power of the Soviets and adopted the Decrees on Peace and on Land.

Lenin: "Peace to the peoples, land to the peasants, factories to the workers." Assessments are disputed: the "great proletarian revolution" (Soviet historiography) versus a "coup d'état by a minority" (liberal). The key factor was the masses' distrust of the Provisional Government (the July crises, the "Kornilov affair") and the popular slogans of the Bolsheviks. A year later came the Civil War and "war communism".` },
        { title: `The Civil War and the Red Terror`, content: `The Civil War (1917–1922): the White movement (Kolchak, Denikin, Wrangel, Yudenich), the "Reds" (Trotsky — the creator of the Red Army), the "Greens" (Makhno), and foreign intervention (the Entente, the Czechoslovak Corps — the "legion"). The struggle for "bread and land", "war communism" (forced grain requisitions), terror on both sides (Red and White terror), epidemics.

The famine of 1921–1922 (up to 5 million victims), the NEP (Lenin, 1921 — a "retreat" toward capitalism, a "mixed economy"). Outcome: the victory of the Bolsheviks, the creation of the USSR (December 30, 1922), emigration (Berdyaev, Nabokov, Stravinsky), the split of Russian society, an "unfinished" revolution — the proclaimed era of freedom turned into a dictatorship. The year 1917 — "the main event of the twentieth century" for Russia and the world.` },
        { title: `The Legacy of the Revolution`, content: `The October Revolution changed the world: the first "socialist" experiment, the USSR as a superpower (the second superpower of the Cold War), influence on revolutions (China 1949, Cuba 1959), on ideology (communism, left-wing movements, Maoism), on decolonization. The "world revolution" (Trotsky) never happened, but "world socialism" embraced a third of humanity by the 1980s.

Twentieth- and twenty-first-century assessments: for Soviets — "the greatest event"; for émigrés and liberals — a catastrophe (the death of democracy, the Red Terror, millions of victims — 10–20 million by various estimates); for post-Soviet people — a "geostrategic experiment" (the end of the empire, the collapse of 1991). Memory: the "Day of the October Revolution" (November 7) — a holiday in the USSR; in modern Russia — "Unity Day" (November 4). The year 1917 is a "space of dispute" where history meets ideology.` }
      ],
      year: 1917,
      yearDisplay: '1917 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Russian Revolution: The Fall of the Monarchy, the Decrees of Soviet Power, and the Birth of the USSR',
      category: 'Politics & Wars',
      description: 'The February Revolution in Petrograd led to the abdication of Emperor Nicholas II and the collapse of the 300-year-old Romanov monarchy. In October 1917 the Bolshevik Party, led by V. I. Lenin and L. D. Trotsky, seized the Winter Palace and proclaimed the power of the Soviets of workers\' and soldiers\' deputies, adopting the Decrees on Peace and on Land.',
      background: 'The hardships of the First World War, the food crisis in the capital, the unresolved peasant land question, and the political paralysis of the tsarist government.',
      chronology: [
        { time: 'February 23 (March 8), 1917', detail: 'Strikes and demonstrations in Petrograd that grew into a general uprising.' },
        { time: 'March 2 (15), 1917', detail: 'Abdication of Nicholas II in Pskov and the creation of the Provisional Government.' },
        { time: 'October 25 (November 7), 1917', detail: 'The blank shot of the cruiser Aurora, the storming of the Winter Palace, and the Second All-Russian Congress of Soviets.' },
        { time: '1918 CE', detail: 'Adoption of the first Constitution of the RSFSR and the Treaty of Brest-Litovsk.' },
        { time: 'December 30, 1922', detail: 'The First All-Union Congress of Soviets approves the Treaty on the Creation of the USSR.' }
      ],
      consequences: 'The creation of the world\'s first socialist state, a deep polarization of world politics into capitalist and socialist systems, industrialization, and the elimination of illiteracy (the Likbez campaign).',
      warInfo: {
        warName: 'The Russian Civil War and Foreign Intervention',
        period: '1917–1922 CE',
        belligerents: ['The Red Army (the RKKA under the leadership of L. D. Trotsky)', 'The White movement (A. V. Kolchak, A. I. Denikin, P. N. Wrangel, N. N. Yudenich) and the troops of the interventionists (Great Britain, France, the USA, Japan)'],
        casusBelli: 'The refusal of the parties to recognize either the political legitimacy of Soviet power or the restoration of the old order; the dissolution of the Constituent Assembly.',
        turningPoints: [
          'The defense of Tsaritsyn in 1918',
          'The defeat of Kolchak\'s armies in Siberia in 1919',
          'The repulse of Denikin\'s advance on Moscow (the Orel–Kromy operation of 1919)',
          'The storming of Perekop and the evacuation of Wrangel\'s White Army from Crimea in November 1920'
        ],
        peaceTreatyOrOutcome: 'The complete victory of the Red Army; the 1921 Treaty of Riga with Poland.',
        geopoliticalConsequences: 'The creation of a powerful socialist union across most of the territory of the former Russian Empire.'
      },
      lawInfo: {
        lawName: 'The First Decrees of Soviet Power of 1917 and the Constitution of the RSFSR of 1918',
        yearAdopted: '1917–1918 CE',
        adoptedBy: 'The Second All-Russian Congress of Soviets / the Fifth All-Russian Congress of Soviets',
        jurisdiction: 'Soviet Russia (RSFSR / USSR)',
        keyArticles: [
          'The Decree on Peace: a proposal to all warring peoples for an immediate, just, democratic peace without annexations or indemnities',
          'The Decree on Land: the uncompensated confiscation of landowners\' estates and the conversion of all land into the common property of the people, with distribution according to labor norms',
          'The Declaration of the Rights of the Peoples of Russia: equality and sovereignty of all nations, the right to free self-determination up to and including secession',
          'Introduction of the eight-hour working day, universal free education, and free medical care',
          'The Constitution of 1918: entrenchment of the dictatorship of the proletariat and the system of Soviets'
        ],
        impact: 'The radical dismantling of the private-property legal order and the construction of a new socialist legal system.',
        significance: 'For the first time in world practice, broad socio-economic rights of working people were guaranteed at the constitutional level.'
      },
      civilizationInfo: {
        civilizationName: 'Soviet socialist civilization',
        centersAndCapitals: 'Moscow (the new capital since March 1918), Petrograd/Leningrad, Kharkov, Kiev, Minsk',
        socioEconomicStructure: 'A planned state economy, collective ownership, the abolition of estates and exploiting classes, and the plan for the electrification of the entire country (GOELRO).',
        developmentStages: [
          '"War communism" and the Civil War (1918–1921)',
          'The New Economic Policy (NEP, 1921–1928)',
          'Industrialization and collectivization (the 1930s)'
        ],
        majorContributions: ['The nationwide campaign to eliminate illiteracy (Likbez)', 'Avant-garde art and architectural constructivism (Malevich, Rodchenko, Tatlin)', 'Space and nuclear programs of world scale']
      },
      politicsInfo: {
        stateSystem: 'Soviet socialist republic (dictatorship of the proletariat)',
        rulingDynastyOrLeaders: 'Vladimir Ilyich Lenin, Leon Trotsky, Yakov Sverdlov, Felix Dzerzhinsky, Joseph Stalin',
        keyReforms: [
          'Separation of the church from the state and of the school from the church (1918)',
          'Transition to the new calendar (the Gregorian style) and the spelling reform (1918)',
          'Creation of Gosplan (the State Planning Committee) and implementation of the GOELRO plan (1920–1921)'
        ],
        ideologyOrPhilosophy: 'Marxism-Leninism, dialectical materialism, internationalism.'
      },
      keyFigures: [
        { name: 'Vladimir Ilyich Lenin', role: 'Leader of the Bolshevik Party, Chairman of the Council of People\'s Commissars' },
        { name: 'Nicholas II Romanov', role: 'The last Emperor of All Russia' },
        { name: 'Leon Davidovich Trotsky', role: 'Chairman of the Petrograd Soviet, People\'s Commissar for Military Affairs, founder of the RKKA' }
      ],
      fact: 'The storming of the Winter Palace was carried out with minimal casualties: no more than six people were killed during the night\'s events.',
      location: 'Petrograd (Saint Petersburg) / Moscow, Russia',
      quote: {
        text: 'All power to the Soviets! Peace to the peoples, land to the peasants, factories to the workers!',
        author: 'Slogans of the October Revolution',
        context: 'The April Theses and the proclamations of the Bolsheviks'
      },
      relatedEventIds: ['world-war-one-outbreak', 'world-war-two-victory']
    },

    'discovery-of-penicillin': {
      deepDive: [
        { title: `1928: Fleming's Chance Discovery`, content: `In 1928, Alexander Fleming, returning to his London laboratory from vacation, discovered that the mold Penicillium notatum, which had fallen onto a Petri dish with staphylococcus bacteria, had destroyed the bacteria around it. From the fungus he isolated penicillin — the world's first antibiotic. "Nature sometimes gifts us geniuses" — a coincidence, but one prepared by observation.

Fleming was unable to purify and stabilize the substance — the publication (1929) received little attention. Only in the 1940s in Oxford did Howard Florey and Ernst Chain (with a team) isolate penicillin in pure form and conduct clinical trials (the first patient — 1941, Albert Alexander, saved from sepsis). Fleming, Florey, and Chain — Nobel Prize in Physiology or Medicine 1945.` },
        { title: `Antibiotics: Saving Millions`, content: `Penicillin marked the beginning of the antibiotic era: mass production (USA and Britain, 1943–1944; by the Normandy landings there were already millions of doses), the saving of the wounded (World War II, the "divine drug"), the treatment of infections (pneumonia, syphilis, tuberculosis — with Waksman's streptomycin of 1943), reduced mortality (infant mortality, sepsis), and extended lifespans.

Further antibiotics: streptomycin, tetracyclines (1948), erythromycin (1952), cephalosporins (1960s), and the "last line of defense" — carbapenems. By the 1950s, the "golden age" of therapy: average life expectancy in developed countries rose by 10–15 years. Antibiotics are the chief medical discovery of the 20th century, which transformed surgery, oncology, and transplantation (all impossible without protection against infection).` },
        { title: `Resistance: The Crisis of the 21st Century`, content: `The overuse of antibiotics (excessive prescribing, animal husbandry) has led to bacterial resistance: MRSA (methicillin-resistant Staphylococcus aureus, 1960s), superbugs, and the "last lines of defense" are falling. According to WHO data, about 1.3 million deaths per year are directly linked to antimicrobial resistance (AMR) — more than from HIV/AIDS and malaria combined.

The threat: the "post-antibiotic era" — when a simple operation becomes dangerous again. Responses: rational prescribing, new classes (cefiderocol 2019), phage therapy (bacteriophages — the legacy of d'Herelle's 1917), vaccines, antibiotic enhancers. Fleming's lesson ("The man who first noticed that mold kills bacteria is a genius", but "nature" warns: evolution does not forgive carelessness) — the battle with microbes continues.` },
        { title: `The Legacy of the Discovery`, content: `Penicillin is the "miracle drug" that saved hundreds of millions of lives: before its introduction, every third pneumonia patient died; afterward — only rare cases. The discovery changed standards: Fleming, Florey, and Chain — names remembered (a monument to Fleming in London, a museum in Padule). The "golden age" of antibiotics — the 1940s–1960s — the "gold standard" of medicine.

Legacy in science: microbiology (Pasteur), chemotherapy (Ehrlich — "magic bullets"), the antibacterial revolution, the pharmaceutical industry (Pfizer — penicillin, Lilly). Modern times: the "post-antibiotic" threat — the challenge of the century; "One Health" (humans — animals — environment) — a new paradigm. Fleming's discovery is an example of how chance, observation, and persistence turn an accident into a medicine, and a medicine into the foundation of modern medicine.` }
      ],
      year: 1928,
      yearDisplay: 'September 28, 1928',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Discovery of Penicillin and the Revolution in Healthcare',
      category: 'Science & Technology',
      description: 'The Scottish bacteriologist Alexander Fleming, working in the laboratory of St Mary\'s Hospital in London, discovered that the mold Penicillium notatum, which had accidentally carried spores into a Petri dish with staphylococci, secreted a substance that destroyed the bacteria around it. Howard Florey and Ernst Chain purified penicillin and established its mass production during the Second World War.',
      background: 'Before antibiotics, even a tiny scratch, pneumonia, sepsis, or tuberculosis was often a death sentence.',
      chronology: [
        { time: 'September 28, 1928', detail: 'Fleming notices a clear zone of dead bacteria around the mold in a Petri dish.' },
        { time: '1940–1941', detail: 'Florey and Chain in Oxford successfully test pure penicillin on animals and on the first patient.' },
        { time: '1942', detail: 'In the USSR, Zinaida Yermolyeva independently creates a Soviet analogue — crustosin.' },
        { time: '1945', detail: 'The Nobel Prize in Medicine is awarded to Fleming, Florey, and Chain.' }
      ],
      consequences: 'The saving of hundreds of millions of human lives, victory over deadly infections (pneumonia, meningitis, syphilis), the possibility of performing the most complex surgical operations, and an increase in average life expectancy of 20–30 years.',
      lawInfo: {
        lawName: 'Legislation on Drug Control and FDA Standards',
        yearAdopted: '1938–1948',
        adoptedBy: 'US Congress / Parliament of the United Kingdom / World Health Organization (WHO)',
        jurisdiction: 'International healthcare system',
        keyArticles: [
          'The US Federal Food, Drug, and Cosmetic Act of 1938 — the requirement of mandatory clinical safety testing of drugs',
          'The establishment of a pharmacopoeia institute and mandatory standardization of antibiotics',
          'The creation of the World Health Organization (WHO) in 1948 and the adoption of rules regulating epidemiological surveillance'
        ],
        impact: 'The formation of a global system for quality and safety control of medicines.',
        significance: 'Laid the foundation of evidence-based medicine and the licensing of pharmaceutical drugs.'
      },
      civilizationInfo: {
        civilizationName: 'The medical scientific civilization of the 20th century',
        centersAndCapitals: 'London, Oxford, Boston, Moscow, Geneva (WHO headquarters)',
        socioEconomicStructure: 'State healthcare systems, pharmaceutical institutes, sanitary and epidemiological surveillance, mass vaccination and hygiene.',
        developmentStages: [
          'The discovery of antibiotics and sulfonamides (1930s–1940s)',
          'The era of mass polio vaccination (the vaccines of Salk and Sabin / Chumakov)',
          'The global eradication of smallpox (1980)'
        ],
        majorContributions: ['Broad-spectrum antibiotics', 'Asepsis, antisepsis, and sterile operating theaters', 'The increase of human life expectancy from 45 to 70+ years']
      },
      politicsInfo: {
        stateSystem: 'Welfare states',
        rulingDynastyOrLeaders: 'Clement Attlee (founder of the NHS in Great Britain), Nikolai Semashko (People\'s Commissar of Health of the USSR)',
        keyReforms: [
          'The creation of the National Health Service (NHS) of Great Britain in 1948 — free treatment for all citizens',
          'The creation of the state centralized healthcare model of Semashko in the USSR',
          'Programs for free supply of antibiotics to the Allied armies in 1943–1945'
        ],
        ideologyOrPhilosophy: 'The humanistic primacy of every person\'s right to health protection and medical care.'
      },
      keyFigures: [
        { name: 'Sir Alexander Fleming', role: 'Scottish microbiologist, discoverer of penicillin' },
        { name: 'Howard Florey and Ernst Chain', role: 'Scientists who developed the technology for the industrial purification of penicillin' },
        { name: 'Zinaida Vissarionovna Yermolyeva', role: 'Soviet microbiologist ("Madam Penicillin"), creator of crustosin' }
      ],
      fact: 'Fleming discovered penicillin thanks to the mess on his workbench: leaving for a two-week vacation, he left dirty lab dishes on the table, onto which the mold drifted.',
      location: 'St Mary\'s Hospital, London, United Kingdom',
      quote: {
        text: 'Nature created penicillin, and I merely found it.',
        author: 'Alexander Fleming',
        context: 'Nobel lecture, 1945'
      },
      relatedEventIds: ['dna-double-helix-discovery', 'mendeleev-periodic-table']
    },

    'world-war-two-victory': {
      deepDive: [
        { title: `World War II (1939–1945)`, content: `World War II is the largest conflict in history: more than 60 countries, 100 million mobilized, 55–75 million people killed (half of them civilians). Beginning: September 1, 1939 — Germany's attack on Poland (Great Britain and France declared war on September 3). Participants: the Axis (Germany, Italy, Japan) against the anti-Hitler coalition (USSR, USA, Great Britain, France, China).

Causes: revanchism after Versailles, Nazism and expansion (Munich 1938, the Molotov-Ribbentrop Pact 1939), Japan's militarism (Manchuria 1931, war with China 1937), the indecisiveness of the League of Nations. Scale: three theaters — Europe, Asia, the Pacific; wars of attrition and technological races.` },
        { title: `Course of the War: Key Turning Points`, content: `1939–1941 — Axis successes: the "blitzkrieg" (Poland, Denmark, Norway, France — capitulation in June 1940, the Battle of Britain — the Luftwaffe's failure), the Balkans, Africa (Rommel). June 22, 1941 — Germany's attack on the USSR (Operation Barbarossa), battles all the way to Moscow (December 1941 — the first great rebuff). December 7, 1941 — Pearl Harbor (Japan) — the US entry into the war.

Turning points: Stalingrad (February 1943 — Paulus's surrender), the Kursk Bulge (July–August 1943), the Allied landing in Normandy (June 6, 1944, "D-Day"), the Pacific campaign (Midway 1942, Okinawa 1945). The end: Germany's surrender on May 8–9, 1945 (Victory Day in the USSR — May 9, in Europe — May 8), Japan — after the atomic bombings of Hiroshima and Nagasaki (August 6 and 9) — September 2, 1945 (formally).` },
        { title: `Crimes and Victims`, content: `The Holocaust — the genocide of the Jews: 6 million killed (concentration camps — Auschwitz, Treblinka, Majdanek; Babi Yar, ghettos). The "Final Solution" (the Wannsee Conference of 1942) — the industrialization of murder. Victims of Nazism: Roma, Slavs (Soviet prisoners of war), the disabled (Operation T4), homosexuals. The Armenian genocide in the Ottoman Empire (1915) — the "forerunner", the Nanking Massacre (1937, up to 300,000).

Total war: the bombing of cities (Dresden, Tokyo, London), Lend-Lease ($50 billion from the USA to the Allies), collaboration and Resistance (France, Yugoslavia, Poland, Italy), deportations (Soviet peoples — Chechens, Crimean Tatars), famine (the Siege of Leningrad — 872 days, ~1.5 million victims). World War II is the "cruelest chapter" of history, where technology and ideology merged in catastrophe.` },
        { title: `Legacy and Lessons`, content: `The victory of the anti-Hitler coalition (May 9, 1945; September 2, 1945) changed the world: the UN (1945), the "nuclear age" and the Cold War (1947–1991), the division of Europe (Churchill's Fulton speech of 1946, the "Iron Curtain"), decolonization (India 1947, Africa in the 1960s), the Nuremberg and Tokyo trials (international law, crimes against humanity), human rights (the Universal Declaration of 1948), genocide as a criminal offense (the Convention of 1948).

Memory: Victory Day on May 9 (Russia, the successors of the USSR), VE Day on May 8 (Europe), Holocaust Remembrance Day (January 27). Lessons: "war does not solve problems", diplomacy, integration (the EU — "so that it never happens again"), responsibility for "civilizational" choices. World War II is a "reminder: freedom was won with blood" — and a warning about the cost of the ideology of hatred and weapons of mass destruction.` }
      ],
      year: 1945,
      yearDisplay: '1939–1945',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'Victory in World War II, the Nuremberg Tribunal, and the Liberation of the World',
      category: 'Politics & Wars',
      description: 'The largest and most destructive military conflict in the history of humanity, encompassing 61 states and claiming more than 70 million lives. The decisive battles on the Soviet-German front (the Battle of Moscow, Stalingrad, the Kursk Bulge, the capture of Berlin) and the Allied landing in Normandy led to the complete defeat of Nazi Germany and its satellites. On May 8–9, 1945, the Act of the Unconditional Surrender of Germany was signed.',
      background: 'The aggressive expansion and racist ideology of Nazi Germany under Adolf Hitler, the attack on Poland on September 1, 1939, and the treacherous invasion of the USSR on June 22, 1941.',
      chronology: [
        { time: 'September 1, 1939', detail: 'The invasion of the Wehrmacht into Poland — the beginning of World War II.' },
        { time: 'July 17, 1942 – February 2, 1943', detail: 'The Battle of Stalingrad: the encirclement and capture of Paulus\'s 6th Army — a turning point in the war.' },
        { time: 'June 6, 1944', detail: 'The Allied landing in Normandy ("D-Day", Operation Overlord).' },
        { time: 'May 8–9, 1945', detail: 'The signing of the unconditional surrender of Germany in Karlshorst (Berlin); Victory Day.' },
        { time: 'November 20, 1945 – October 1, 1946', detail: 'The Nuremberg trial of the principal Nazi war criminals.' }
      ],
      consequences: 'The defeat of Nazism and militarism, the Nuremberg and Tokyo tribunals, the salvation of humanity from enslavement, the creation of the UN, and the formation of a bipolar world.',
      warInfo: {
        warName: 'World War II (and the Great Patriotic War of 1941–1945)',
        period: '1939–1945',
        belligerents: ['The Anti-Hitler coalition (USSR, USA, Great Britain, China, France, Yugoslavia, Poland, Canada and others)', 'The Axis powers (Nazi Germany, the Japanese Empire, fascist Italy, Hungary, Romania, Finland)'],
        casusBelli: 'The striving of the Axis powers for world domination, racial annihilation (the "Final Solution of the Jewish Question"), and the colonization of Eastern Europe (Generalplan Ost).',
        turningPoints: [
          'The Battle of Moscow (winter 1941–1942) — the first strategic defeat of the Wehrmacht',
          'The Battle of Stalingrad (1942–1943) — a decisive turning point in the war',
          'The Battle of the Kursk Bulge and the battle of Prokhorovka (1943) — the collapse of Germany\'s offensive potential',
          'The Battle of Midway Atoll (1942) — the turning point in the Pacific theater',
          'Operation Bagration (1944) — the complete destruction of Army Group Center',
          'The Berlin offensive operation (April–May 1945)'
        ],
        peaceTreatyOrOutcome: 'The unconditional surrender of Germany (May 1945) and Japan (September 2, 1945), and the Paris Peace Treaties of 1947.',
        geopoliticalConsequences: 'The collapse of the Third Reich and militarist Japan, the division of Germany and Europe into Western and Soviet spheres of influence (the Yalta-Potsdam order).'
      },
      lawInfo: {
        lawName: 'The Charter of the International Military Tribunal at Nuremberg and the Geneva Conventions of 1949',
        yearAdopted: '1945–1949',
        adoptedBy: 'The victorious Allied powers (USSR, USA, Great Britain, France)',
        jurisdiction: 'International criminal law',
        keyArticles: [
          'Criminalization of the preparation and waging of aggressive war ("Crimes against Peace")',
          'Definition of the concept of "War Crimes" (killing of prisoners, hostages, plunder)',
          'Introduction of a new category: "Crimes against Humanity" (genocide, the Holocaust, the extermination of civilian populations)',
          'The principle of personal criminal responsibility of the highest state leaders (reference to "following orders" does not relieve responsibility)',
          'The Geneva Conventions of 1949 on the protection of war victims (the wounded, prisoners of war, and civilians)'
        ],
        impact: 'The birth of modern international criminal law and human rights jurisprudence.',
        significance: 'Created a historic precedent of the inevitability of punishment for state crimes against humanity.'
      },
      civilizationInfo: {
        civilizationName: 'The Anti-Fascist coalition and the post-war world',
        centersAndCapitals: 'Moscow, Washington, London, Paris, Berlin, Tokyo',
        socioEconomicStructure: 'Total mobilization of all resources, industrial evacuation to the East in the USSR, Lend-Lease, the European recovery program (the Marshall Plan of 1947).',
        developmentStages: [
          'The beginning of the war and the Blitzkrieg in Europe (1939–1941)',
          'The Great Patriotic War and the turning point (1941–1943)',
          'The liberation of Europe and the defeat of the aggressors (1944–1945)'
        ],
        majorContributions: ['The concept of collective security through the UN Security Council', 'The development of radar, jet aviation, and penicillin', 'The realization of the absolute inadmissibility of ideologies of racial and national superiority']
      },
      politicsInfo: {
        stateSystem: 'The "Big Three" Allied powers and the formation of a bipolar world',
        rulingDynastyOrLeaders: 'Joseph Stalin, Franklin Roosevelt, Winston Churchill, Harry Truman, Charles de Gaulle',
        keyReforms: [
          'The Tehran Conference of 1943 — the decision to open the Second Front',
          'The Yalta (Crimean) Conference of 1945 — coordination of the contours of the post-war world and the principles of voting in the UN',
          'The Potsdam Conference of 1945 — denazification, demilitarization, decartelization, and democratization of Germany (the "4D" principle)'
        ],
        ideologyOrPhilosophy: 'Anti-fascism, the defense of sovereignty and the right of peoples to free development.'
      },
      keyFigures: [
        { name: 'Georgy Konstantinovich Zhukov', role: 'Marshal of the Soviet Union, the commander of Victory who accepted the Wehrmacht\'s surrender' },
        { name: 'Joseph Vissarionovich Stalin', role: 'Supreme Commander-in-Chief of the Armed Forces of the USSR' },
        { name: 'Franklin D. Roosevelt', role: '32nd President of the United States, leader of the Anti-Hitler coalition' },
        { name: 'Winston Churchill', role: 'Prime Minister of Great Britain during the war' }
      ],
      fact: 'The Victory Banner was hoisted over the dome of the defeated Reichstag in Berlin on the night of May 1, 1945 by Soviet scouts Mikhail Yegorov and Meliton Kantaria.',
      location: 'Europe, the USSR, the Asia-Pacific region, North Africa',
      quote: {
        text: 'The enemy will be crushed, victory will be ours!',
        author: 'From the radio address of June 22, 1941',
        context: 'The beginning of the Great Patriotic War'
      },
      relatedEventIds: ['world-war-one-outbreak', 'atomic-age-un-foundation']
    },

    'atomic-age-un-foundation': {
      deepDive: [
        { title: `The Nuclear Age`, content: `The Atomic Age began on July 16, 1945: the Trinity test in New Mexico — the first nuclear explosion (the Manhattan Project, USA, 1939–1945: Fermi, Oppenheimer, Teller, 125,000 people). On August 6 and 9, 1945 — the atomic bombings of Hiroshima ("Little Boy", uranium) and Nagasaki ("Fat Man", plutonium): 130–230 thousand dead, with radiation consequences for generations.

The era of nuclear weapons: USSR (1949, Semipalatinsk), Great Britain (1952), France (1960), China (1964), India (1974), Pakistan (1998), North Korea (2006). The arms race, the hydrogen bomb (USA 1952, USSR 1953), ICBMs, the "nuclear triad" (strategic aviation, ICBMs, SSBNs). The "nuclear umbrella" and "mutually assured destruction" (MAD) prevented a direct war between the superpowers.` },
        { title: `The UN: The United Nations Organization`, content: `The UN was founded on October 24, 1945 (the Charter was signed in San Francisco on June 26, 1945 and entered into force on October 24 — "UN Day"). It replaced the League of Nations (1920–1946): the goal — peace and security, human rights, development. Organs: the General Assembly, the Security Council (5 permanent members with veto power — USA, USSR/Russia, Great Britain, France, China), ECOSOC, the International Court of Justice, the Secretariat.

Specialized agencies: UNESCO (education, science, culture), WHO (health), IAEA (atomic energy), WFP (food), UNICEF (children), UNHCR (refugees). Achievements: decolonization (75 former colonies — independent states), peacekeepers ("blue helmets", Nobel Peace Prize 1988), human rights (the 1948 Declaration, 175 ratifications), development goals (the 2030 SDGs), the fight against pandemics (WHO, "COVAX"), nuclear control (the NPT of 1968, 190 participants).` },
        { title: `The Cold War and Nuclear Deterrence`, content: `The Cold War (1947–1991): the confrontation between the USSR and the USA — ideological, economic (the Marshall Plan against Comecon), military (NATO 1949 against the Warsaw Pact 1955), technological (space). Crises: Berlin (1948–49, 1961 — the Wall), Korea (1950–53), the Cuban Missile Crisis (1962 — 13 days, the world on the brink), Vietnam, Afghanistan. The "line" — PEACE: MAD — the fear of mutual destruction held back a world war.

Treaties: the Partial Nuclear Test Ban Treaty (1963), the NPT (1968), SALT I, SALT II, the INF Treaty (1987, the elimination of intermediate-range missiles — terminated by the USA in 2019), START (1991–2021; "New START" extended in 2021). Nuclear weapons — the "absolute weapon": their use is taboo (not used since 1945), but the threat remains (Russia's 2020 nuclear doctrine). The race for "supremacy" gave way to "deterrence".` },
        { title: `The Legacy: The Atomic Paradox`, content: `Atomic energy is the paradox of the century: "the atom is the sun of peace" (Igor Kurchatov) and "angel and demon": the peaceful atom — energy (Obninsk 1954, nuclear power plants: 70% of France's electricity, the "atom economy"), medicine (radioisotopes, radiation therapy), science (C-14 dating, nuclear physics, fusion — ITER, "a sun in a pot"). Catastrophes: Chernobyl 1986, Fukushima 2011 — the price of error.

The UN — "the best hope of the world" (Hammarskjöld) and "diplomacy of doubts" (Security Council reform — disputes). The legacy of 1945: Hiroshima and Nagasaki — "hell on earth" and a lesson: "never again" (the pacifist movement, "Atoms for Peace" 1953). The Atomic Age and the UN are two sides of one moment: a technology capable of destroying the world, and an institution meant to preserve it. "To know the atom is to know responsibility" — a task that remains relevant today.` }
      ],
      year: 1945,
      yearDisplay: '1945 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Dawn of the Atomic Age, the UN Charter, and the Universal Declaration of Human Rights',
      category: 'Politics & Wars',
      description: 'In 1945 humanity entered the nuclear era: the successful test of the "Trinity" bomb at Los Alamos within the Manhattan Project and the use of nuclear weapons over Hiroshima and Nagasaki. On October 24, 1945, the UN Charter came into force, having been created by 50 states in San Francisco to prevent future world wars and preserve global peace.',
      background: 'The realization of the destructive power of the new weapon of mass destruction and the need to create a permanent international institution of diplomacy and security.',
      chronology: [
        { time: 'July 16, 1945', detail: 'The first nuclear explosion, "Trinity", at the Alamogordo test site (New Mexico).' },
        { time: 'August 6 and 9, 1945', detail: 'The atomic bombings of the Japanese cities of Hiroshima and Nagasaki.' },
        { time: 'October 24, 1945', detail: 'The UN Charter enters into force (observed as United Nations Day).' },
        { time: 'December 10, 1948', detail: 'The UN General Assembly adopts the Universal Declaration of Human Rights.' },
        { time: '1954', detail: 'Commissioning of the world\'s first nuclear power plant in Obninsk (USSR).' }
      ],
      consequences: 'The formation of a system of nuclear deterrence between the superpowers (the doctrine of mutually assured destruction — MAD), the peaceful use of the atom, and the establishment of universal human rights standards.',
      warInfo: {
        warName: 'The Cold War and the era of nuclear confrontation',
        period: '1946–1991',
        belligerents: ['The NATO bloc (USA, Great Britain, France, West Germany and others)', 'The Warsaw Treaty Organization (USSR, Poland, East Germany, Czechoslovakia and others)'],
        casusBelli: 'The geopolitical, ideological, and military-technological rivalry of the two superpowers (USSR and USA) for global leadership.',
        turningPoints: [
          'The Berlin Crisis and the blockade of West Berlin (1948–1949)',
          'The Korean War (1950–1953)',
          'The Cuban Missile Crisis in October 1962 — the world on the brink of mutual nuclear annihilation, resolved by the agreement of Khrushchev and Kennedy'
        ],
        peaceTreatyOrOutcome: 'Treaties on the limitation of strategic arms (SALT I, SALT II, the INF Treaty of 1987, START I of 1991).',
        geopoliticalConsequences: 'The creation of a nuclear shield and missile-nuclear parity that prevented a Third World War.'
      },
      lawInfo: {
        lawName: 'The UN Charter of 1945, the Universal Declaration of Human Rights of 1948, and the Treaty on the Non-Proliferation of Nuclear Weapons (NPT, 1968)',
        yearAdopted: '1945–1968',
        adoptedBy: 'The San Francisco Conference / UN General Assembly (Eleanor Roosevelt\'s commission)',
        jurisdiction: 'The global system of international law',
        keyArticles: [
          'The sovereign equality of all UN member states and the prohibition of the use of force or the threat of force in international relations (Article 2 of the UN Charter)',
          'The UN Security Council bears the primary responsibility for the maintenance of international peace (the veto power of the 5 permanent members: USSR/Russia, USA, China, Great Britain, France)',
          'The Universal Declaration of 1948 (30 articles): the inalienable right of every person to life and liberty, the prohibition of torture and slavery, the presumption of innocence, freedom of speech and thought',
          'The NPT of 1968: the prohibition of transferring nuclear weapons to non-nuclear states and the promotion of the peaceful use of nuclear energy under IAEA control'
        ],
        impact: 'The foundation of the modern world order and the basis of international humanitarian law.',
        significance: 'The most translated legal document in the history of humanity (translated into more than 500 languages).'
      },
      civilizationInfo: {
        civilizationName: 'The global atomic and institutional civilization',
        centersAndCapitals: 'New York (UN headquarters), Geneva, Moscow, Washington, Vienna (IAEA)',
        socioEconomicStructure: 'International organizations, peaceful atomic energy (nuclear power plants), a nuclear icebreaker fleet, nuclear medicine (radiotherapy, tomography).',
        developmentStages: [
          'The Manhattan Project and Kurchatov\'s Soviet nuclear project (1940s)',
          'The treaties banning nuclear tests in the atmosphere, outer space, and under water (1963)',
          'The peaceful atom and the global network of nuclear power plants (1970s–2020s)'
        ],
        majorContributions: ['Nuclear power plants and radiation medicine', 'The universal catalog of human rights and freedoms', 'The Pugwash movement of scientists for nuclear disarmament (Einstein, Russell, Sakharov)']
      },
      politicsInfo: {
        stateSystem: 'UN institutions and the bipolar balance of nuclear superpowers',
        rulingDynastyOrLeaders: 'Harry Truman, Joseph Stalin, Nikita Khrushchev, John Kennedy, Eleanor Roosevelt, Dag Hammarskjöld',
        keyReforms: [
          'The creation of specialized UN institutions: UNESCO, UNICEF, WHO, the International Court of Justice in The Hague',
          'The creation of the International Atomic Energy Agency (IAEA) in 1957',
          'The direct Moscow–Washington telephone "Hot Line" after the Cuban Missile Crisis'
        ],
        ideologyOrPhilosophy: 'The peaceful coexistence of systems, the concept of nuclear deterrence, and the universal protection of human rights.'
      },
      keyFigures: [
        { name: 'Robert Oppenheimer', role: 'American theoretical physicist, scientific director of the Manhattan Project' },
        { name: 'Igor Vasilyevich Kurchatov', role: 'Soviet physicist, creator of the Soviet atomic and hydrogen bomb and the world\'s first peaceful nuclear power plant' },
        { name: 'Eleanor Roosevelt', role: 'Chair of the UN Commission on Human Rights, principal drafter of the Universal Declaration' }
      ],
      fact: 'Upon seeing the flash of the first nuclear explosion, Oppenheimer recalled a line from the sacred Hindu "Bhagavad Gita": "I have become Death, the destroyer of worlds."',
      location: 'San Francisco / Los Alamos / New York, USA',
      quote: {
        text: 'We the peoples of the United Nations, determined to save succeeding generations from the scourge of war...',
        author: 'Preamble of the UN Charter',
        context: 'San Francisco, June 26, 1945'
      },
      relatedEventIds: ['world-war-two-victory', 'gagarin-first-human-space']
    },

    'dna-double-helix-discovery': {
      deepDive: [
        { title: `1953: The Double Helix`, content: `On April 25, 1953, the journal Nature published an article by James Watson and Francis Crick: "Molecular Structure of Nucleic Acids" — a model of DNA as a double helix. A revolution: for the first time, the molecule of heredity was understood structurally — the "secret of life" drawn as a ladder with twisted steps.

The helix: two chains of a sugar-phosphate "backbone" and bases (adenine-thymine, guanine-cytosine), joined by hydrogen bonds; the order of the bases — the genetic code; the chains are antiparallel; replication — separation and "rebuilding" by complementarity. Crick — "We have discovered the secret of life!" (the Eagle pub). The basis — the data of Rosalind Franklin (the X-ray "Photo 51") and Maurice Wilkins (without their consent — an ethical dispute).` },
        { title: `From the Helix to the Code`, content: `DNA is the "blueprint" of life: a gene — a section of DNA that encodes a protein. Base triplets ("codons") — the "genetic code" (Gamow, Nirenberg — deciphered 1961–1966, Nobel 1968): 64 codons, 20 amino acids, stop codons. The central dogma (Crick): DNA → RNA → protein (transcription, translation). Mutations — changes in DNA: a source of evolution and disease.

Biotechnology: restriction enzymes (Arber, 1968), recombinant DNA (1973, Boyer, Cohen), sequencing (Sanger, 1977; "automated" 1986), PCR (Mullis, 1983), genetic engineering (insulin 1982 — the first genetically engineered drug), CRISPR-Cas9 (2020, Nobel — Doudna, Charpentier) — "genomic scissors". Molecular biology — "the physics of the 21st century" — transformed medicine, agriculture, and forensics (DNA fingerprinting, 1985).` },
        { title: `The Medical Revolution`, content: `The discovery of DNA is the basis of modern medicine: the genetics of disease (cancer — oncogenes, BRCA mutations; diabetes; sickle cell anemia — the first "molecular" disease), diagnostics (PCR tests — from COVID-19), therapy: insulin, growth hormones, clotting factors (recombinant), monoclonal antibodies, targeted therapy (imatinib — leukemia), gene therapy (CAR-T, 2017; Zolgensma — SMA, 2019), cancer immunotherapy.

Pharmacogenomics (individual doses), DNA tests (23andMe), "personalized medicine". Ethical questions: germline editing (the CRISPR babies of 2018 — He Jiankui, convicted), discrimination based on genotype, the privacy of genomic data. The genomic era promises the treatment of hereditary diseases — and demands responsibility for "editing humans".` },
        { title: `Legacy and Future`, content: `DNA is the "alphabet of life": the human genome was deciphered (2003, 3 billion bases, ~20–25 thousand genes — "HGP"), sequencing fell from $3 billion (2001) to ~$100 (2020s) — the "democratization of the genome". Synthetic biology (creating artificial genomes — Venter, 2010 "Synthia"), "ancient DNA" (paleogenetics — Neanderthals, Svante Pääbo, Nobel 2022), editing (CRISPR), "organoids", "biofactories".

Watson and Crick, Franklin (posthumous recognition — the "apology"), Wilkins — Nobel Prize 1962 (Franklin died in 1958 — the rules exclude posthumous awards). Legacy: molecular biology — "the new natural philosophy", "life as information"; DNA identity (genealogy), bioethics, "dual use" (bioweapons). Lesson: the discovery of DNA — the "secret of life" in four letters — changed the understanding of heredity, disease, evolution, and the very definition of "human".` }
      ],
      year: 1953,
      yearDisplay: 'April 25, 1953',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Discovery of the Structure of DNA, the Human Genome Project, and Bioethics',
      category: 'Science & Technology',
      description: 'James Watson and Francis Crick, drawing on the X-ray diffraction data of Rosalind Franklin and Maurice Wilkins, deciphered the three-dimensional molecular structure of deoxyribonucleic acid (DNA) as a double, complementary, antiparallel helix. This discovery explained the mechanism of heredity and the copying of the genetic information of all living things.',
      background: 'Years of debate among biologists about the chemical nature of genes: whether the carriers of heredity were proteins or nucleic acids.',
      chronology: [
        { time: '1952', detail: 'Rosalind Franklin obtains the legendary X-ray diffraction image of a DNA fiber ("Photo 51"), confirming the helical form.' },
        { time: 'February 28, 1953', detail: 'Crick and Watson announce in the Cambridge pub The Eagle that they have found the "secret of life".' },
        { time: 'April 25, 1953', detail: 'Publication of the epochal 900-word paper in the journal Nature.' },
        { time: '1990–2003', detail: 'The international Human Genome Project: the complete deciphering of 3 billion nucleotide base pairs.' },
        { time: '2012', detail: 'The discovery of the CRISPR/Cas9 genome editing technology (Jennifer Doudna and Emmanuelle Charpentier).' }
      ],
      consequences: 'The birth of molecular biology and genetic engineering, the deciphering of the human genome, DNA sequencing, biotechnology, and the treatment of hereditary diseases by the CRISPR method.',
      lawInfo: {
        lawName: 'The UNESCO Universal Declaration on the Human Genome and Human Rights of 1997 and the Oviedo Convention',
        yearAdopted: '1997',
        adoptedBy: 'UNESCO General Conference / Council of Europe (Convention on Human Rights and Biomedicine)',
        jurisdiction: 'International law and bioethics',
        keyArticles: [
          'The human genome is the heritage of humanity and may not serve as a source of financial gain',
          'Prohibition of all forms of discrimination against a person based on genetic characteristics',
          'Categorical prohibition of reproductive cloning of human beings (the production of genetically identical human beings)',
          'The requirement of informed consent for genetic tests and manipulations'
        ],
        impact: 'The creation of the first worldwide regulatory framework for bioethics and genetic security.',
        significance: 'Protects biological identity and human dignity in the age of genetic engineering.'
      },
      civilizationInfo: {
        civilizationName: 'The biotechnological and genomic civilization',
        centersAndCapitals: 'Cambridge, Boston (MIT/Harvard), San Francisco (Silicon Valley), Shenzhen',
        socioEconomicStructure: 'Biopharmaceutical clusters, gene therapy, DNA forensics, recombinant vaccines (mRNA), personalized medicine.',
        developmentStages: [
          'The discovery of the structure of DNA and the genetic code (1953–1966)',
          'The Human Genome Project (1990–2003)',
          'The era of CRISPR genome editing and synthetic biology (2012–2026)'
        ],
        majorContributions: ['PCR diagnostics (the polymerase chain reaction of Kary Mullis)', 'Genetically engineered human insulin', 'DNA fingerprinting in forensics (Alec Jeffreys)']
      },
      politicsInfo: {
        stateSystem: 'Scientific and technological consortia and bioethics committees',
        rulingDynastyOrLeaders: 'Francis Collins, Craig Venter, Jennifer Doudna, Emmanuelle Charpentier',
        keyReforms: [
          'Regulation of the use of genetically modified organisms (GMOs, the Cartagena Protocol on Biosafety)',
          'National bioethics councils attached to the leaders of the world\'s leading states'
        ],
        ideologyOrPhilosophy: 'Transhumanism, bioconservatism, ethical humanism.'
      },
      keyFigures: [
        { name: 'James Watson and Francis Crick', role: 'Authors of the double helix model of DNA' },
        { name: 'Rosalind Franklin', role: 'Biophysicist and X-ray crystallographer, author of the decisive "Photo 51"' },
        { name: 'Jennifer Doudna', role: 'Creator of the CRISPR/Cas9 genome editing system, Nobel laureate' }
      ],
      fact: 'If the DNA molecules from just a single human cell were stretched out into one thread, it would be about 2 meters long, and the total length of the DNA of all human cells would reach to Pluto and back.',
      location: 'Cavendish Laboratory, Cambridge, United Kingdom',
      quote: {
        text: 'It has not escaped our notice that the specific pairing we have postulated immediately suggests a possible copying mechanism for the genetic material.',
        author: 'James Watson and Francis Crick',
        context: 'The ending of the historic paper in the journal Nature (1953)'
      },
      relatedEventIds: ['darwin-origin-of-species', 'discovery-of-penicillin']
    },

    'gagarin-first-human-space': {
      deepDive: [
        { title: `April 12, 1961: "Let's Go!"`, content: `On April 12, 1961, Yuri Gagarin (27 years old, senior lieutenant) made the first human spaceflight in history: the Vostok-1 spacecraft, 108 minutes, one orbit around the Earth. Launch — 9:07 (Baikonur), landing — 10:55 near the village of Smelovka (Saratov Oblast). Legendary: "Poyekhali!" ("Let's go!"), "I see the Earth! What beauty!"

Gagarin: "Orbiting the Earth in a satellite ship, I saw how beautiful our planet is... Take care of this beauty, do not destroy it!" Parachute landing (ejection) — officially "the ship landed". The flight was made possible by the chief designer Sergei Korolyov: "Vostok" — an automatic system, with manual control as a backup. 108 minutes changed history.` },
        { title: `The Space Race`, content: `Gagarin is a stage of the space race (1955–1975): the USSR — "Sputnik-1" (October 4, 1957), the dog Laika (November 1957), "Sputnik-2", Gagarin (1961), Tereshkova (the first woman, 1963), Leonov (the first spacewalk, 1965), "Luna-9" (the first soft landing, 1966), "Soyuz" (1967). The USA: "Mercury" (Shepard 1961), "Gemini", "Apollo".

Political context: the Cold War, the arms race, the "soft power" of space (the "Sputnik shock" in the USA, NASA created in 1958), the propaganda of "socialist" superiority. Gagarin — the "first citizen of the Universe", an ambassador of peace (a tour of 30 countries in 1961), Hero of the Soviet Union, a major — at 27 a lieutenant colonel, honorary citizen of dozens of cities. His death in a plane crash on March 27, 1968 (MiG-15UTI) — a mystery and a tragedy.` },
        { title: `Next — The Moon and Orbital Stations`, content: `After Gagarin: Neil Armstrong — "Apollo-11" (July 20, 1969, "one small step..."), orbital stations: "Salyut" (1971), "Skylab" (1973), "Mir" (1986–2001 — endurance records: Polyakov 437 days), the ISS (since 1998 — "a laboratory in orbit", 15 countries), the space shuttles (1981–2011), new players: China ("Shenzhou", "Tiangong" — a station since 2021), India (Chandrayaan-3 — a Moon landing in 2023), private space (SpaceX — Falcon 9, Crew Dragon 2020 — commercial crewed flights).

Automation: probes (the Voyagers 1977 — 24 billion km, New Horizons — Pluto 2015, the "Gagarin-era" telescope Gaia), rovers (Curiosity 2012, Perseverance 2021), telescopes (Hubble 1990, James Webb 2021 — the "eyes of the Universe"). Space — the "industry" of the 21st century: satellites (communications, GPS, weather, internet — Starlink), tourism (Branson, Bezos 2021), mining. "Space is ours": scientific and commercial.` },
        { title: `The Legacy of Gagarin`, content: `Gagarin is a symbol: the "first man of space" (a planetary celebrity), his smile, spacesuit, "Vostok" — museum relics (the Memorial Museum of Cosmonautics, Moscow). The name: the city of Gagarin, craters on the Moon and Mars, an asteroid, aircraft, streets in hundreds of cities. April 12 — Cosmonautics Day (USSR/Russia) and the International Day of Human Space Flight (UN, 2011).

Lessons of the flight: "space is open to man" (Ostrovsky: "man — that sounds proud"), the "human factor" — courage and professionalism against machines, "one cosmos" — a view from orbit of borders ("borders disappear"). Gagarin — "the man who said let's go" — an inspiration for generations: the first step was Soviet, but the path to the stars is common to all humanity. "We are the first. We will never retreat" — but space belongs to everyone.` }
      ],
      year: 1961,
      yearDisplay: 'April 12, 1961',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The First Human Flight into Space (Yuri Gagarin) and the Outer Space Treaty',
      category: 'Space',
      description: 'Soviet cosmonaut Yuri Alexeyevich Gagarin, aboard the Vostok-1 spacecraft launched from the Baikonur Cosmodrome, made the first orbital flight around the planet Earth in the history of humanity, lasting 108 minutes.',
      background: 'The fierce space race of the Cold War era between the USSR and the USA for primacy in conquering near-Earth space and demonstrating technological superiority.',
      chronology: [
        { time: 'October 4, 1957', detail: 'The USSR launches the first artificial satellite of the Earth ("Sputnik-1").' },
        { time: 'April 12, 1961, 09:07 Moscow time', detail: 'The launch of the Vostok carrier rocket with Gagarin on board ("Let\'s go!").' },
        { time: '09:52 Moscow time', detail: 'Flyover of Cape Horn at an altitude of 302 km, the first-ever report by a cosmonaut from weightlessness.' },
        { time: '10:55 Moscow time', detail: 'Successful landing of the descent module near the village of Smelovka in Saratov Oblast.' },
        { time: 'January 27, 1967', detail: 'Signing of the Treaty on Principles Governing the Activities of States in the Exploration and Use of Outer Space (Outer Space Treaty).' }
      ],
      consequences: 'The opening of crewed spaceflight, proof of the possibility for humans to live and work in weightlessness, and a worldwide triumph of science and technology.',
      lawInfo: {
        lawName: 'Treaty on Principles Governing the Activities of States in the Exploration and Use of Outer Space, 1967 (Outer Space Treaty)',
        yearAdopted: 'January 27, 1967',
        adoptedBy: 'UN General Assembly (depositaries: USSR, USA, Great Britain)',
        jurisdiction: 'International space law',
        keyArticles: [
          'Outer space, including the Moon and other celestial bodies, is open to exploration and use by all states on a basis of equality',
          'Outer space and celestial bodies are not subject to national appropriation either by proclaiming sovereignty, or by use or occupation',
          'Categorical prohibition of placing into Earth orbit or installing in space any nuclear weapons or weapons of mass destruction',
          'The Moon and other celestial bodies are used exclusively for peaceful purposes (prohibition of military bases, fortifications, and weapons testing)',
          'Astronauts are recognized as "envoys of humanity in space", with the obligation of all states to render them every possible assistance'
        ],
        impact: 'The cornerstone of international space law.',
        significance: 'Prevented the militarization of outer space and a nuclear race in near-Earth orbits.'
      },
      civilizationInfo: {
        civilizationName: 'The space civilization of humanity',
        centersAndCapitals: 'Baikonur, Star City (Moscow), Cape Canaveral / Houston (NASA), Kourou (French Guiana)',
        socioEconomicStructure: 'The rocket and space industry, satellite communications and navigation (GLONASS, GPS), orbital stations ("Salyut", "Mir", the ISS), space materials science.',
        developmentStages: [
          'The launch of satellites and Gagarin\'s flight (1957–1961)',
          'The "Apollo" Moon landing program (1969–1972)',
          'Long-duration orbital stations and the International Space Station (ISS, 1998–present)'
        ],
        majorContributions: ['Orbital satellite communications, meteorology, and navigation', 'The creation of heat-resistant alloys, solar batteries, and life support systems', 'A planetary view of the fragility of the Earth\'s ecosystem']
      },
      politicsInfo: {
        stateSystem: 'Superpowers at the head of space agencies (USSR / Roscosmos, NASA, ESA)',
        rulingDynastyOrLeaders: 'Nikita Sergeyevich Khrushchev, John F. Kennedy, Chief Designer Sergei Pavlovich Korolyov, Wernher von Braun',
        keyReforms: [
          'The creation of the UN Committee on the Peaceful Uses of Outer Space (COPUOS)',
          'The joint Soviet-American space program "Soyuz — Apollo" (ASTP, 1975) — a symbol of the easing of international tensions'
        ],
        ideologyOrPhilosophy: 'Russian cosmism (Konstantin Tsiolkovsky, Vladimir Vernadsky) and global scientific and technological progress.'
      },
      keyFigures: [
        { name: 'Yuri Alexeyevich Gagarin', role: 'The first cosmonaut of the Earth, Hero of the Soviet Union' },
        { name: 'Sergei Pavlovich Korolyov', role: 'Chief Designer of the USSR\'s rocket and space systems, the father of practical cosmonautics' },
        { name: 'Mstislav Vsevolodovich Keldysh', role: 'The "chief theoretician" of Soviet cosmonautics, president of the USSR Academy of Sciences' }
      ],
      fact: 'In case the cosmonaut lost his sanity, the manual control panel of the ship was locked with a coded lock, and the secret digital code (the number "25") lay in a sealed envelope.',
      location: 'Baikonur Cosmodrome / Saratov Oblast, USSR',
      quote: {
        text: 'Orbiting the Earth in a satellite ship, I saw how beautiful our planet is. People, let us preserve and enhance this beauty, not destroy it!',
        author: 'Yuri Gagarin',
        context: 'A recording made after the completion of the space flight'
      },
      relatedEventIds: ['moon-landing-apollo11', 'arpanet-internet-birth']
    },

    'moon-landing-apollo11': {
      deepDive: [
        { title: `July 20, 1969: "One Small Step"`, content: `On July 20, 1969 (UTC — 02:56) Neil Armstrong stepped onto the Moon: "That's one small step for man, one giant leap for mankind." Together with Buzz Aldrin (Michael Collins remained in orbit in the Columbia command module) — the Apollo 11 landing in the Sea of Tranquility.

Mission: July 16, 1969 (Kennedy Space Center, Florida) — Saturn V (the most powerful rocket) — 384 thousand km in 76 hours; 21:17 UTC — landing (about 25 seconds of fuel remaining); 2 hours 31 minutes on the surface: experiments, the flag, photographs, samples (21.5 kg). Return: July 24 — the Pacific Ocean. Kennedy's goal (1961): "land a man on the Moon before the decade is out" — accomplished.` },
        { title: `The Apollo Lunar Program`, content: `Apollo — a NASA program (1961–1972): 17 missions, 6 successful landings (Apollo 11, 12, 14, 15, 16, 17), 12 astronauts on the Moon (1969–1972). Engineering: the Saturn V rocket (110 meters, 3,000 tons), the Columbia command module, the Eagle lunar module, gravitational maneuvers, 400,000 people, a budget of about $25 billion (today roughly $200 billion). Dramas: Apollo 1 (fire, three died in 1967), Apollo 13 ("Houston, we have a problem" — 1970, the crew was rescued).

Scientific results: lunar soil samples (382 kg — the Moon's age of 4.5 billion years, the "giant impact" theory), seismometers, laser reflectors (distance measurements, tests of general relativity), "lunar experiments" (exposure). Political meaning: the US victory in the "space race" (after Sputnik and Gagarin), a "demonstration of technology", prestige, the Cold War. The astronauts — "the first explorers of another world."` },
        { title: `The Lunar Race and the "Conspiracy"`, content: `The USSR tried to be the first to land a man (chief designer Korolyov died in 1966; the N1 exploded in 1969–1972 — the program was wound down in 1974), but "the Moon" is American. The "space race" was part of the Cold War: "the Moon — an arena of prestige". After Apollo 17 (1972) — "the Moon closed" for 50 years (reasons: cost, lower priority, "no goals" — NASA moved on to shuttles and stations).

Conspiracy theories (is the flag waving? — no, it is a vacuum; the shadows?; "filmed in Hollywood" — Stanley Kubrick): refuted — laser reflectors (measured by observatories), samples (unique), footprints (photographed by the LRO, 2009), the testimony of thousands of specialists. Yet the theories live on — as a symptom of distrust of authority (the culture of the 1970s, the film "Capricorn One"). Scientific consensus: the landings were real.` },
        { title: `Legacy: A New Lunar Era`, content: `Apollo — the pinnacle of human engineering and a symbol: "the Moon is attainable", "human beings can do anything". Technological legacy: computing (the Apollo Guidance Computer — a prototype of modern ones), telecommunications, materials, medicine (telemetry, spacesuits), "nuclear" power (RTGs). Culture: "the Moon in art" (Spielberg, "Apollo 13"), "the flag on the Moon", "one small step" — a quote for the ages.

New lunar era (21st century): China (Chang'e — 2019, the far side), India (Chandrayaan-3, 2023), Japan (SLIM 2024), private companies (SpaceX, Blue Origin), the Artemis program (NASA — the return, 2026+), lunar bases and water (polar craters), "the Moon — a stepping stone to Mars". Armstrong: "That's one small step..." — humanity has returned to the Moon to stay. Apollo — the "golden age" and a "new dream": the Moon is not the end, but a beginning.` }
      ],
      year: 1969,
      yearDisplay: 'July 20, 1969',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The First Human Landing on the Moon (Apollo 11 Mission)',
      category: 'Space',
      description: 'American astronauts Neil Armstrong and Buzz Aldrin made the first landing in history of the lunar module "Eagle" on the surface of the Moon in the Sea of Tranquility and stepped onto the lunar regolith.',
      background: 'In May 1961, President John Kennedy set the nation an ambitious goal: to land a man on the Moon before the end of the decade and return him safely to Earth as part of the Apollo program.',
      chronology: [
        { time: 'July 16, 1969', detail: 'Launch of the giant three-stage Saturn V rocket from Launch Complex 39A at Cape Canaveral.' },
        { time: 'July 20, 20:17 UTC', detail: 'Landing of the Eagle module on the Moon ("Houston, Tranquility Base here. The Eagle has landed").' },
        { time: 'July 21, 02:56 UTC', detail: 'Neil Armstrong takes the first step onto the lunar dust and speaks his historic words.' },
        { time: 'July 24, 1969', detail: 'Successful splashdown of the Columbia command module in the Pacific Ocean.' }
      ],
      consequences: 'The culmination of the 20th-century space race, the collection of 21.5 kg of unique samples of lunar regolith and a triumph of human engineering.',
      lawInfo: {
        lawName: 'Agreement Governing the Activities of States on the Moon and Other Celestial Bodies, 1979, and the Artemis Accords, 2020',
        yearAdopted: '1979 / 2020',
        adoptedBy: 'UN General Assembly / International coalition led by NASA ("Artemis Accords")',
        jurisdiction: 'International lunar law',
        keyArticles: [
          'Declaration of the Moon and its natural resources as the common heritage of mankind (Common Heritage of Mankind)',
          'Prohibition on placing any weapons of mass destruction on the Moon',
          'Establishment of safety zones around scientific bases and equipment',
          'The right to extract and use space resources (water, helium-3, regolith) while observing the principles of openness and preventing harmful contamination'
        ],
        impact: 'Regulation of future lunar industrialization and crewed bases.',
        significance: 'The legal foundation for humanity\'s return to the Moon in the 21st century (the Artemis program).'
      },
      civilizationInfo: {
        civilizationName: 'Humanity\'s lunar expansion',
        centersAndCapitals: 'Houston (Mission Control Center), Cape Canaveral (Kennedy Space Center), Huntsville',
        socioEconomicStructure: '400,000 engineers, scientists and workers involved in the Apollo program, aerospace giants (Boeing, North American Aviation, Grumman, IBM).',
        developmentStages: [
          'Creation of the Saturn V lunar rocket by Wernher von Braun (1962–1968)',
          'Six successful astronaut landings on the Moon (Apollo 11, 12, 14, 15, 16, 17 in 1969–1972)',
          'The modern program of permanent presence "Artemis" (2020s)'
        ],
        majorContributions: ['The Apollo Guidance Computer (AGC) with integrated microcircuits (which spurred the birth of Silicon Valley)', 'Teflon coatings, water filtration, freeze-dried foods and cordless tools', 'The first color photographs of the whole Earth from deep space ("Earthrise", "The Blue Marble")']
      },
      politicsInfo: {
        stateSystem: 'Democratic industrial powers in alliance with international partners',
        rulingDynastyOrLeaders: 'John F. Kennedy, Richard Nixon, Wernher von Braun, James Webb',
        keyReforms: [
          'Creation of a nationwide system of priority funding for science and education (National Defense Education Act)',
          'The shift toward international cooperation in the exploration of deep space'
        ],
        ideologyOrPhilosophy: 'The pioneering frontier spirit (New Frontier), techno-optimism.'
      },
      keyFigures: [
        { name: 'Neil Armstrong', role: 'Mission commander, the first human on the Moon' },
        { name: 'Buzz Aldrin', role: 'Lunar module pilot' },
        { name: 'Michael Collins', role: 'Pilot of the Columbia command module in lunar orbit' },
        { name: 'Wernher von Braun', role: 'Chief designer of the Saturn V launch vehicle' }
      ],
      fact: 'The Apollo Guidance Computer had just 4 kilobytes of RAM — millions of times less than any modern smartphone.',
      location: 'Sea of Tranquility, the Moon',
      quote: {
        text: 'That\'s one small step for man, one giant leap for mankind.',
        author: 'Neil Armstrong',
        context: 'His first words upon stepping onto the surface of the Moon'
      },
      relatedEventIds: ['gagarin-first-human-space', 'arpanet-internet-birth']
    },

    'arpanet-internet-birth': {
      deepDive: [
        { title: `October 29, 1969: The First Network`, content: `On October 29, 1969 at 21:00, student Charley Kline from the University of California (UCLA) sent the word "LOGIN" to a computer at the Stanford Research Institute (SRI) over ARPANET — a network created by the US Advanced Research Projects Agency (ARPA, now DARPA) in 1969. Only "LO" got through — the system "crashed" — but history had begun: the first network message in history.

ARPANET — the first packet-switched network (the concept of Leonard Kleinrock, Paul Baran, Donald Davies): data is transmitted in packets, routed between nodes without a single center — the network "survives" the destruction of nodes (military resilience). By 1971 — 15 nodes, 23 computers; the first email (Ray Tomlinson, 1971, the "@" symbol). The birth of the "network of networks".` },
        { title: `From ARPANET to the Internet`, content: `1983 — ARPANET switches to the TCP/IP protocol (Cerf and Kahn, 1973; implemented in 1983 — "the Internet" officially) — a universal network language: computers of different networks communicate uniformly. 1980s: the network leaves the military framework (MILNET split off in 1983), national networks appear (NSFNET 1986 — academic), "domains" (DNS 1984, .com 1985), email, news (Usenet 1980), mailing lists.

1990s — "commercialization": NSF allowed commercial traffic (1991), the World Wide Web (Tim Berners-Lee, CERN, 1989–1991 — HTTP, URL, HTML; opened to all in 1993), the first browser Mosaic (1993), Netscape (1994), Yahoo (1994), Amazon (1994), eBay (1995), search engines (Google 1998). By 2000 — 400 million users; by 2025 — more than 5.5 billion (about 70% of the population). The Internet became the "single nervous system" of the planet.` },
        { title: `The Internet Revolution`, content: `The Internet changed everything: communications (email, messengers, social networks — Facebook 2004, YouTube 2005, X/Twitter 2006, Instagram 2010, TikTok 2016), commerce (e-commerce — Alibaba 1999, AliExpress, marketplaces), media (online news, blogs, podcasts), finance (online banking, cryptocurrencies — Bitcoin 2009), education (courses, MOOCs), work (remote work, digital marketplaces), entertainment (streaming — Netflix 2007, games), healthcare (telemedicine), government (e-services — "digital governments").

Digital economy: "Big Tech" (Apple, Google, Microsoft, Amazon, Meta, Nvidia — "trillion-dollar" companies), "platforms", "digital giants". Social effects: disinformation, "filter bubbles" (echo chambers), addiction, digital inequality ("the digital divide" — 2.6 billion offline in 2023). The Internet — both "light and shadow": freedom of information against control, privacy and cyber threats.` },
        { title: `The Legacy and Future of the Network`, content: `The Internet — "the greatest invention since the printing press" (Berners-Lee): a global infrastructure linking people, companies, states. 2000s — "Web 2.0" (user-generated content), 2010s — mobile Internet (smartphones — since 2007), clouds (AWS, Azure), the Internet of Things (IoT — billions of devices), artificial intelligence (ChatGPT 2022 — the "generative" turn). Problems: regulation (DSA 2022 — EU), security (cyberattacks, data breaches), human rights online (online freedom), "digital sovereignty" (network fragmentation — the "splinternet").

The future: the "Internet of Everything" (6G), decentralization (Web3, blockchain), "neural interfaces", "metaverses". The ARPANET lesson: a "network built to survive" (military logic) became a "global arena of freedom" (a civic dream). The Internet — "the mirror of humanity": its possibilities and its weaknesses. The next step — responsibility: an "open, safe, inclusive Internet" (Berners-Lee, Manifesto 2019) — the task of a generation.` }
      ],
      year: 1969,
      yearDisplay: 'October 29, 1969',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Birth of the Internet: The First ARPANET Session, TCP/IP and the World Wide Web',
      category: 'Science & Technology',
      description: 'The transmission of the first characters of a message between two computers in the laboratory of the University of California, Los Angeles (UCLA) and the Stanford Research Institute (SRI), 500 km apart.',
      background: 'The US Department of Defense (agency DARPA) initiated the creation of a decentralized packet-switched network capable of functioning even under a nuclear strike and damage to individual nodes.',
      chronology: [
        { time: 'October 29, 1969, 22:30', detail: 'Student Charley Kline attempted to send the word "LOGIN". The letters "L" and "O" were transmitted, after which the system crashed, but the beginning of the network era was set.' },
        { time: 'January 1, 1983', detail: 'ARPANET switches to the universal TCP/IP protocol — the official birthday of the Internet.' },
        { time: '1991', detail: 'Tim Berners-Lee launches the World Wide Web (WWW) project and the first website at CERN.' },
        { time: '1998', detail: 'The World Wide Web reaches tens of millions of users; the first major search engines appear.' }
      ],
      consequences: 'The creation of a global information network that united billions of people, shaped the digital economy and e-commerce, and opened access to all of humanity\'s knowledge.',
      lawInfo: {
        lawName: 'Digital information legislation: the DMCA of 1998 and the General Data Protection Regulation (GDPR 2016/2018)',
        yearAdopted: '1998 / 2016',
        adoptedBy: 'US Congress / European Parliament and Council of the European Union',
        jurisdiction: 'Global digital space and the EU/US jurisdictions',
        keyArticles: [
          'DMCA (Digital Millennium Copyright Act): copyright protection in the digital environment and "safe harbor" rules for internet service providers',
          'GDPR: the right to be forgotten and the right to protection of personal data',
          'The requirement of the user\'s explicit consent to the collection, processing and transfer of personal data',
          'Huge fines (up to 4% of a company\'s global turnover) for data breaches and the misuse of confidential information'
        ],
        impact: 'The global gold standard for the digital sovereignty of the individual and privacy protection online.',
        significance: 'Set the rules of the game for global technology giants and internet platforms.'
      },
      civilizationInfo: {
        civilizationName: 'The global digital and information civilization',
        centersAndCapitals: 'Silicon Valley (San Francisco), Seattle, New York, London, Seoul, Tokyo, Shenzhen',
        socioEconomicStructure: 'The internet economy, cloud computing, social networks, marketplaces, transoceanic fiber-optic trunk lines, smartphones in the hands of 6 billion people.',
        developmentStages: [
          'ARPANET and the TCP/IP protocols (1969–1983)',
          'The Web 1.0 era and the dot-com boom (1990s)',
          'The Web 2.0 era, social networks and the mobile internet (2000s–2010s)',
          'The era of artificial intelligence and decentralized systems (2020s)'
        ],
        majorContributions: ['The World Wide Web (WWW), browsers and search engines', 'Instant global communications and open access to shared knowledge (Wikipedia)', 'Remote work, online banking and digital commerce']
      },
      politicsInfo: {
        stateSystem: 'Digital states (E-Government) and international network regulators (ICANN, W3C, IETF)',
        rulingDynastyOrLeaders: 'Vint Cerf, Robert Kahn, Tim Berners-Lee, Linus Torvalds',
        keyReforms: [
          'Creation of the Internet Corporation for Assigned Names and Numbers (ICANN) in 1998',
          'Adoption of the concept of network neutrality — equal access to any legal traffic',
          'Digitalization of government services (e-passports, voting, tax services)'
        ],
        ideologyOrPhilosophy: 'Cyber-optimism, open source, freedom of information (John Perry Barlow — "A Declaration of the Independence of Cyberspace").'
      },
      keyFigures: [
        { name: 'Vint Cerf and Robert Kahn', role: 'Fathers of the TCP/IP protocol and the internet\'s network architecture' },
        { name: 'Tim Berners-Lee', role: 'Creator of the World Wide Web (WWW), the first web server, the HTTP protocol and the HTML language' },
        { name: 'Claude Shannon', role: 'Founder of the mathematical theory of information' }
      ],
      fact: 'The very first message ever sent over a network consisted of just two letters, "LO", before the server crashed.',
      location: 'Los Angeles / Stanford, California, USA',
      quote: {
        text: 'This is for everyone.',
        author: 'Tim Berners-Lee',
        context: 'On creating the World Wide Web without patents or licensing fees'
      },
      relatedEventIds: ['gutenberg-printing-press', 'generative-ai-era']
    },

    'fall-of-berlin-wall': {
      deepDive: [
        { title: `November 9, 1989: The Wall Fell`, content: `On the evening of November 9, 1989, GDR press secretary Günter Schabowski mistakenly announced at a press conference that the new travel rules came into effect "immediately". Thousands of Berliners rushed to the checkpoints; stunned border guards opened the crossings. By nightfall people stood on the Wall — the Berlin Wall, which had divided the city for 28 years, fell without a single shot.

The Wall was erected on August 13, 1961 (on Walter Ulbricht's order): it divided Berlin into East and West, "protecting socialism from capitalism" (officially) — in fact, to stop the exodus (3.5 million had left in 1949–1961). 155 kilometers, 302 watchtowers, 140 km of barbed wire; an estimated 130–200 people died trying to cross. The Wall was the symbol of the "Iron Curtain".` },
        { title: `Why the Wall Fell`, content: `Reasons for the fall: the crisis of the socialist economy (GDR — shortages, debt), Gorbachev's "perestroika" (1985) and "glasnost" — the refusal to intervene (the "Sinatra doctrine": "let them sing their own song"), growing protests in Eastern Europe (Poland — "Solidarity", "round tables"; Hungary — opened its border with Austria, May–September 1989 — a mass "Pan-European Picnic" exodus), the "Monday demonstrations" in Leipzig (from September 1989 — up to 70,000), escapes through embassies (Prague, Budapest).

Pressure "from below" and the exhaustion of the party leadership (Honecker ousted on October 18, Krenz), the 1989 "Prague Spring" (Czechoslovakia — the "Velvet Revolution" on November 17), the withdrawal of the Soviet "umbrella" — without USSR support, repression could not hold the regime. Schabowski: "immediately" — a historical accident that became a symbol. Lesson: irreversible processes — "people are stronger than walls".` },
        { title: `The Unification of Germany`, content: `After the fall of the Wall: the "path to unity" — the opening of the border (from November 9), the "round table" (December 1989 — democratization of the GDR), elections to the People's Chamber (March 18, 1990 — "Alliance for Germany"), the economic and monetary union (July 1, 1990 — the West German mark in the GDR), the "Two Plus Four" treaty (West Germany, East Germany + the USSR, USA, France, Great Britain — May–September 1990), reunification on October 3, 1990 (German Unity Day — October 3, a national holiday). Gorbachev: "democracy" and "new thinking" — the price of agreeing to unity.

Consequences: the end of the GDR (the state was dissolved), the economic transformation of the east (the "new federal states" — the Treuhand, the "Ossi-Wessi" problems — "walls in people's heads", the "liquidation" of the socialist economy), the "rehabilitation" (the Stasi — 90,000 informers — the Gauck Archive, 1991), financing the unification (the "solidarity surcharge" — 2000s), rising prosperity in the east — but persistent inequality (wages, demographics, "leftovers"). Unity was "political" at once, "mental" — a long process.` },
        { title: `Legacy: The End of the "Bipolar" World`, content: `The fall of the Wall is a symbol of the end of the Cold War: the revolutions of 1989 ("the autumn of nations") — Poland, Hungary, the GDR, Czechoslovakia, Romania (the execution of Ceaușescu), Bulgaria; the dissolution of the USSR (August 19–21, 1991 — the coup; December 1991 — the Belovezha Accords, the "Commonwealth of Independent States"), the end of the "Eastern Bloc" (Comecon 1991, the Warsaw Pact dissolved in 1991), the end of the "bipolar world" and the beginning of a "unipolar" era (the USA — Fukuyama's "end of history" 1989–1992, Bush Sr.'s "new world order").

Memory: the East Side Gallery (a gallery on the Wall — 1.3 km, murals of 1990, "The Kiss" (Honecker–Brezhnev), "My God, Help Me..."), the Berlin Wall Memorial (Bernauer Strasse), the Topography of Terror (Gestapo/Stasi), museums, "the day of the fall" November 9 — a date of "vicissitudes" in German history (also "Kristallnacht" 1938). The lesson of 1989: walls are "not eternal", freedom is "stronger than concrete"; but new walls appear (digital, political — "build a wall" in modern politics). The fall of the Wall — "the moment when humanity breathed out" — and the beginning of a new era full of hopes and new challenges.` }
      ],
      year: 1989,
      yearDisplay: 'November 9, 1989',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Fall of the Berlin Wall, the "Two Plus Four" Treaty and the End of the Cold War',
      category: 'Politics & Wars',
      description: 'The peaceful collapse of the 155-kilometer reinforced-concrete wall that had divided West and East Berlin for 28 years. Tens of thousands of East Germans streamed toward the checkpoints, bringing the Cold War to an end.',
      background: 'Mikhail Gorbachev\'s policies of glasnost and perestroika in the USSR and the peaceful "Velvet Revolutions" in Poland, Hungary and Czechoslovakia led to the fall of communist regimes in Eastern Europe.',
      chronology: [
        { time: '1961', detail: 'The GDR authorities erect a concrete wall to stop citizens from fleeing to the West.' },
        { time: 'November 9, 1989, 18:53', detail: 'GDR Politburo member Günter Schabowski mistakenly announces at a press conference that exit from the GDR is permitted "immediately, without delay".' },
        { time: 'September 12, 1990', detail: 'Signing in Moscow of the Treaty on the Final Settlement with Respect to Germany (the "Two Plus Four Treaty").' },
        { time: 'October 3, 1990', detail: 'The official reunification of Germany (German Unity Day).' },
        { time: 'December 25, 1991', detail: 'The lowering of the USSR flag over the Kremlin — the legal dissolution of the Soviet Union.' }
      ],
      consequences: 'The end of the Cold War, the reunification of the German people into a single state, the dissolution of the Warsaw Treaty Organization, the collapse of the USSR in 1991 and the signing of the Maastricht Treaty creating the EU.',
      warInfo: {
        warName: 'The End of the Cold War',
        period: '1946–1989/1991',
        belligerents: ['North Atlantic Treaty Organization (NATO)', 'Warsaw Treaty Organization (WTO)'],
        casusBelli: 'The confrontation between the socialist and capitalist blocs, the arms race.',
        turningPoints: [
          'The 1985 Geneva Summit between Gorbachev and Reagan ("A nuclear war cannot be won")',
          'The Intermediate-Range Nuclear Forces Treaty (INF Treaty, 1987)',
          'The fall of the Berlin Wall on November 9, 1989',
          'The Malta Summit in December 1989 — Gorbachev and Bush Sr. declare the end of the Cold War'
        ],
        peaceTreatyOrOutcome: 'The Charter of Paris for a New Europe (1990) and the "Two Plus Four" Treaty.',
        geopoliticalConsequences: 'The collapse of the socialist bloc in Eastern Europe, the reunification of Germany, the dissolution of the USSR into 15 independent states, the eastward enlargement of NATO and the EU.'
      },
      lawInfo: {
        lawName: 'Treaty on the Final Settlement with Respect to Germany ("Two Plus Four Treaty") of 1990 and the Maastricht Treaty of 1992',
        yearAdopted: 'September 12, 1990 / February 7, 1992',
        adoptedBy: 'GDR, FRG, USSR, USA, Great Britain, France / 12 states of the European Community',
        jurisdiction: 'European and global security',
        keyArticles: [
          'The complete termination of the rights and responsibilities of the four victorious powers (USSR, USA, Great Britain, France) with regard to Berlin and Germany',
          'The united Germany gains full sovereignty over its internal and external affairs',
          'Germany\'s renunciation of any future territorial claims and recognition of the Polish border along the Oder–Neisse line',
          'Germany\'s renunciation of the production, possession and disposal of nuclear, biological and chemical weapons',
          'The Maastricht Treaty of 1992: the creation of the European Union (EU), the introduction of a single European currency (the euro) and European citizenship'
        ],
        impact: 'The legal conclusion of the Second World War and the Cold War in Europe, the creation of the modern structure of the European Union.',
        significance: 'Established a new peaceful architecture of an undivided Europe without dividing lines.'
      },
      civilizationInfo: {
        civilizationName: 'The united European civilization and the globalization of the 1990s',
        centersAndCapitals: 'Berlin, Brussels (the capital of the EU), Strasbourg, Paris, Moscow, Washington',
        socioEconomicStructure: 'A single European market, free movement of people, goods and capital (the Schengen Area), the transition of former socialist countries to a market economy.',
        developmentStages: [
          'The fall of the Berlin Wall and the "Velvet Revolutions" (1989)',
          'The signing of the Maastricht Treaty and the introduction of the euro (1992–2002)',
          'The great eastward enlargement of the European Union (2004)'
        ],
        majorContributions: ['The Schengen Agreement abolishing internal borders', 'The single European currency, the euro (€)', 'Erasmus — the program of student and academic mobility']
      },
      politicsInfo: {
        stateSystem: 'The European Union, liberal democracies and post-Soviet republics',
        rulingDynastyOrLeaders: 'Mikhail Gorbachev, Helmut Kohl, Ronald Reagan, George H. W. Bush, François Mitterrand, Margaret Thatcher, Boris Yeltsin',
        keyReforms: [
          'The policy of New Political Thinking and Glasnost in the USSR',
          'The creation of the Commonwealth of Independent States (CIS) under the Belovezha Accords of December 8, 1991',
          'The Treaty establishing the European Union (1992)'
        ],
        ideologyOrPhilosophy: 'The concept of a "Common European Home", liberal democracy, Francis Fukuyama\'s "End of History" concept.'
      },
      keyFigures: [
        { name: 'Mikhail Sergeyevich Gorbachev', role: 'General Secretary of the CPSU Central Committee, President of the USSR, Nobel Peace Prize laureate' },
        { name: 'Helmut Kohl', role: 'Chancellor of West Germany ("Chancellor of Unity"), architect of German reunification' },
        { name: 'Ronald Reagan', role: '40th President of the USA, author of the speech at the Brandenburg Gate' },
        { name: 'François Mitterrand', role: 'President of France, co-author of the creation of the European Union' }
      ],
      fact: 'Fragments of the demolished Berlin Wall became iconic art objects (the East Side Gallery) and were distributed to museums and private collections around the world.',
      location: 'Berlin, Germany',
      quote: {
        text: 'Mr. Gorbachev, open this gate! Mr. Gorbachev, tear down this wall!',
        author: 'Ronald Reagan',
        context: 'Speech at the Brandenburg Gate, June 12, 1987'
      },
      relatedEventIds: ['world-war-two-victory', 'generative-ai-era']
    },

    'generative-ai-era': {
      deepDive: [
        { title: `A New Era: Generative AI (2022–present)`, content: `On November 30, 2022, OpenAI released ChatGPT — a chatbot based on a large language model (GPT-3.5): generative artificial intelligence became available to millions. In 5 days — 1 million users, in 2 months — 100 million — the fastest product growth in history. The "generative" revolution: models create texts, images (DALL-E, Midjourney), code, video, music, voice.

Background: AI — 70 years (Turing 1950, "artificial intelligence" 1956), the "AI winters" (1970s–90s), neural networks (1980s — backpropagation), deep learning (2012 — AlexNet, ImageNet), transformers (Google, 2017 — "Attention Is All You Need"), GPT-1..3 (2018–2020), "large language models" (LLMs) — trained on trillions of tokens. Scale: the growth of parameters (GPT-4 ~1.8 trillion), the "scaling effect" — "intelligence" grows with size.` },
        { title: `Technologies and Leaders`, content: `The ecosystem: OpenAI (GPT, ChatGPT, Sora), Google (Gemini, PaLM), Anthropic (Claude — "safe" AI), Meta (Llama — open weights), Mistral (Europe), DeepSeek (China), xAI (Grok), Midjourney, Stability AI, Runway. "Foundation models" — the new "operating systems" (OpenAI API, clouds), "agents" (autonomous AI assistants, 2024–2025), "multimodality" (text + image + video + audio), "reasoning" (o1, o3 — "chains of thought"), "RAG" (access to databases), "fine-tuning".

Infrastructure: GPUs (Nvidia — H100, B200; "compute races"), data centers (energy consumption — "AI eats energy": up to 4% of the world's electricity by 2030), clouds (AWS, Azure, GCP), "AI chips" (Google TPUs). The race of states: the USA, China (chip export controls), the EU (regulation), Russia ("National AI Strategy" — Sber, Yandex), the Middle East. "AI is the new oil": capital (trillion-dollar valuations — Nvidia $3–4 trillion, 2024–25), data centers, a "bubble"? — debates.` },
        { title: `Capabilities and Consequences`, content: `Generative AI is a "technological breakthrough": productivity (code — Copilot, DeepSeek coders; office — Word, Excel, Google Docs with AI; lawyers, doctors, journalists — assistants), creativity (design, marketing, music, cinema — Sora 2024), science (protein prediction — AlphaFold 2021–2024, the 2024 Nobel — to David Baker and teams; materials, drugs), education (tutors), translation (human-level quality), healthcare (diagnostics, radiology), "digital twins".

Concerns: "hallucinations" (confident falsehoods), employment (labor automation — up to 30% of professions under threat of transformation; "universal basic income" — debates), disinformation (deepfakes — fake videos of politicians, "the era of lies"), copyright (lawsuits by publishers and artists — New York Times v. OpenAI, 2023), concentration of power ("Big AI" — monopolies), "alignment" — the risk of "losing control" over a superintelligence (the "AI safety" discussion — Hinton, Bostrom; LeCun — a skeptic), values, privacy, energy, "dependence" on AI.` },
        { title: `Regulation and the Future`, content: `Regulation: the EU — the "Artificial Intelligence Act" (AI Act, 2024 — the world's first, risk-based), the USA — Biden's executive order (2023), China — rules (2023), Russia — the "AI Ethics Code" (2021), the UK — the "AI Safety Summit" (Bletchley, 2023), the UN — resolutions, UNESCO — recommendations on the ethics of AI (2021). The debate: "innovation versus safety" — the pace of regulation lags behind development.

The future: "AGI" (artificial general intelligence — "human-like", forecasts 2025–2030), "superintelligence" (ASI) — a philosophical and ethical question, "AI agents" (autonomous doers), "humanoid robots" (Figure, Tesla Optimus), "neural interfaces" (Neuralink), AI in science ("AI scientists" — predictions, "the science of the 21st century"), "AI in every company". Lesson: AI is a "double-edged sword": like fire, steam and electricity — a tool whose benefit and risk depend on human choice. "We have created intelligence; now the task is to manage it responsibly" — the challenge of the decade.` }
      ],
      year: 2026,
      yearDisplay: '2026 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Era of Artificial Intelligence: Transformers, the EU AI Act and the Future of the Mind',
      category: 'Science & Technology',
      description: 'A large-scale scientific and technological transformation: multimodal AI models, autonomous agents, quantum processors and synthetic biology are becoming the main drivers of civilization.',
      background: 'The synthesis of deep transformer neural-network architectures, arrays of tensor accelerators and the accumulated digitized knowledge of all humanity opened an era of cognitive automation.',
      chronology: [
        { time: '2017', detail: 'Publication of the Transformer architecture, which became the foundation of modern language models.' },
        { time: '2020', detail: 'AlphaFold solves the 50-year problem of predicting the three-dimensional structure of proteins.' },
        { time: '2022–2024', detail: 'Explosive growth of large language and multimodal models, generative neural networks and AI assistants.' },
        { time: 'March 13, 2024', detail: 'The European Parliament adopts the world\'s first comprehensive Artificial Intelligence Act (EU AI Act).' },
        { time: '2026', detail: 'Integration of AI agents into fundamental science, medicine, engineering and quantum modeling.' }
      ],
      consequences: 'Automation of scientific discoveries, the deciphering of protein structures (AlphaFold), the acceleration of drug creation and the transition to a new paradigm of collaboration between humans and silicon intelligence.',
      lawInfo: {
        lawName: 'The European Union\'s Artificial Intelligence Act (EU AI Act, 2024) and the Bletchley Declaration',
        yearAdopted: '2023–2024',
        adoptedBy: 'European Parliament and the Council of the EU / International AI Safety Summit at Bletchley Park (28 countries, including the USA, China and the UK)',
        jurisdiction: 'Global technology regulation',
        keyArticles: [
          'A risk-based approach: prohibition of AI systems with "unacceptable risk" (social scoring of citizens, cognitive manipulation, indiscriminate real-time facial recognition)',
          'Strict transparency, audit and robustness requirements for high-risk AI systems (medicine, transport, critical infrastructure)',
          'Mandatory labeling of synthetic AI content (deepfakes) and disclosure of copyright-protected training data',
          'The Bletchley Declaration of 2023: agreement on joint assessment of the catastrophic risks of frontier AI models'
        ],
        impact: 'The world\'s first comprehensive directly applicable legislative act regulating the development and safety of artificial intelligence.',
        significance: 'Sets a global benchmark for ethical, transparent and human-centric AI.'
      },
      civilizationInfo: {
        civilizationName: 'The cognitive-digital civilization and synthetic intelligence',
        centersAndCapitals: 'Silicon Valley (San Francisco), London, Tokyo, Beijing, Zurich',
        socioEconomicStructure: 'Supercomputer data centers, neuromorphic and tensor chips, quantum processors, autonomous AI assistants, automated scientific laboratories.',
        developmentStages: [
          'Symbolic AI and expert systems (1950s–1980s)',
          'Deep learning and convolutional neural networks (2010s)',
          'The era of generative AI, agentic systems and artificial general intelligence (AGI) (2020s)'
        ],
        majorContributions: ['AlphaFold — the determination of 200+ million protein structures', 'Multimodal models that reason with text, code, voice and vision', 'Acceleration of materials science, fusion energy and drug discovery']
      },
      politicsInfo: {
        stateSystem: 'International alliances on frontier AI safety and national technology strategies',
        rulingDynastyOrLeaders: 'Geoffrey Hinton, Yann LeCun, Yoshua Bengio, leading AI researchers',
        keyReforms: [
          'Establishment of AI Safety Institutes in the UK, USA and Japan',
          'Creation of the European Commission\'s Artificial Intelligence Office (EU AI Office)'
        ],
        ideologyOrPhilosophy: 'Human-centric AI, AI safety and alignment, digital humanism.'
      },
      keyFigures: [
        { name: 'Geoffrey Hinton', role: 'The "godfather of deep learning", Nobel Prize laureate in Physics 2024' },
        { name: 'Alan Turing', role: 'Founder of theoretical computer science and the concept of the Turing test' }
      ],
      fact: 'Modern neural networks can process and analyze in minutes volumes of data that would take a human thousands of years of continuous reading.',
      location: 'The global world',
      quote: {
        text: 'Artificial intelligence is a technology that will fundamentally change the economy, science and culture around the world.',
        author: 'Geoffrey Hinton',
        context: 'On the significance of artificial intelligence for humanity'
      },
      relatedEventIds: ['arpanet-internet-birth', 'gutenberg-printing-press']
    },

    'great-depression': {
      deepDive: [
        { title: `1929: Black Thursday`, content: `The Great Depression began with the crash of the New York Stock Exchange: October 24, 1929 ("Black Thursday") and October 29 ("Black Tuesday") — a fall of the Dow Jones index (more than 40% within weeks). After the "Roaring Twenties" (economic boom, credit, speculation, stocks bought "on margin") came the greatest economic crisis of capitalism.

Causes: the speculative "bubble" of the stock market, margin trading (leverage), overproduction, the weakness of the banking system (no deposit insurance), inequality (the richest 1%), the Fed's monetary policy (credit contraction), international imbalances (reparations, the gold standard). The "panic" spread: bank failures (5,000 in the USA by 1933), factory closures.` },
        { title: `The Crisis, American-Style`, content: `The Great Depression in the USA (1929–1933/39): GDP fell by 30%, industry by half, unemployment — 25% (July 1932 — 13.7 million; in cities up to 35%), "hobos" (vagrants), "hoppers" (freight-train riders), "shantytowns" ("Hoovervilles" — slums), "Hoover blankets" (newspapers), banks — "runs" (depositor panic), farmers — losing land (mortgages), drought — the "Dust Bowl" (1930s, an ecological catastrophe, 2.5 million refugees), the "black" stock market, suicides. The social bottom: hunger, "relief" (breadlines, "soup kitchens"), children — "paying for prosperity".` },
        { title: `The Global Crisis`, content: `The Depression was global: Europe (Germany — 30% unemployment, reparations, the Weimar crisis — the rise of Hitler and the Nazis (1933); Great Britain — the pound devalued in 1931, imperial preference; France — later, in the 1930s), the USSR — on the contrary, industrialization (five-year plans, "socialist" construction — a contrast), Latin America (commodity economies), Asia (Japan — militarism, expansion — Manchuria 1931), Australia, Canada.

International measures: Roosevelt's "New Deal" (USA), the "rescue" of the gold standard (it collapsed — the "gold bloc" of the 1930s), trade wars (the Smoot–Hawley Tariff of 1930 — "protectionism deepens the crisis"), reparations (the Hoover Moratorium 1931), the Lausanne Conference (1932). Global effect: deglobalization, autarky, economic nationalism, the collapse of the world market — the "golden" 1920s gave way to the "grim" 1930s. The crisis — the "collapse of capitalism" (a Marxist interpretation) or "the crisis of the gold standard" (Minsky, Friedman).` },
        { title: `The "New Deal" and Its Legacy`, content: `Franklin Roosevelt (president 1933–1945) — the "New Deal" (1933–1938): banking reform (FDIC — deposit insurance), the "First Hundred Days" (reforms), FERA (unemployment relief), the WPA — public works (roads, bridges, theaters, art — the "Works Progress Administration"), Social Security (pensions, 1935), the minimum wage (Fair Labor Standards Act 1938), unions (workers' rights), farm policy (AAA), stock market regulation (SEC). The debate: did "policy" save the economy, or the Second World War (1939–1945 — militarization, full employment)?

Legacy: the role of the state in the economy (Keynesianism — Keynes' "General Theory", 1936 — fiscal stimulus), the "welfare state", financial regulation (Glass–Steagall 1933 — separating banks), lessons for crises (2008 — "the authorities reacted quickly" — versus the 1930s), the "Great Recession" of 2008–2009 (the mortgage crisis — a repeat of the "speculative bubble"), "macroeconomics". Memory: the Depression — a generational trauma (grandparents, "frugal" habits), museums in the USA, novels (Steinbeck's "The Grapes of Wrath" 1939), photographs (Dorothea Lange, Walker Evans). The lesson of 1929: "markets do not self-regulate" — "bubbles" require oversight; "times of fear are times for action" (Roosevelt: "the only thing we have to fear is fear itself").` }
      ],
      year: 1929,
      yearDisplay: '1929–1939 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Great Depression: The Crisis of Capitalism',
      category: 'Politics & Wars',
      description: 'The stock market crash of "Black Thursday", October 24, 1929, collapsed the American economy and dragged the world into a decade-long economic collapse. Unemployment in the USA reached 25%, thousands of banks went bankrupt, world trade shrank by two-thirds — the Great Depression became the deepest crisis of industrial capitalism.',
      background: 'The speculative boom of the 1920s (the "Roaring Twenties"), the credit-inflated stock market and the imbalances of the postwar economy created a bubble that burst in 1929.',
      narrative: 'After the market crash, a chain reaction began: mass withdrawals of deposits, bankruptcies, falling prices and the shutdown of production. Dust storms on the prairies (the "Dust Bowl") destroyed agriculture, and millions of unemployed people lined up for bread.',
      chronology: [
        { time: 'October 24, 1929', detail: '"Black Thursday": the fall of stock market indices.' },
        { time: '1931', detail: 'The collapse of banks in Europe and the worldwide spread of the crisis.' },
        { time: '1933', detail: 'Roosevelt\'s "New Deal": reforms and the creation of the welfare state.' },
        { time: '1939', detail: 'Economic recovery on the eve of the Second World War.' }
      ],
      consequences: 'The Depression strengthened state regulation of the economy, undermined confidence in classical liberalism and contributed to the rise of radical movements — Nazism and communism.',
      lawInfo: {
        title: 'The New Deal',
        adoptedBy: 'President Franklin Roosevelt and the US Congress',
        yearAdopted: '1933–1938',
        jurisdiction: 'United States of America',
        keyArticles: [
          'Creation of the social security system (Social Security Act, 1935)',
          'Government insurance of bank deposits (FDIC)',
          'Regulation of the stock market by the Securities and Exchange Commission (SEC)',
          'Public works programs (WPA) and the guarantee of labor union rights'
        ],
        impact: 'Transformed the USA into a state with a developed system of social welfare.',
        significance: 'A model of anti-crisis state regulation later applied around the world.'
      },
      keyFigures: [
        { name: 'Franklin Delano Roosevelt', role: '32nd President of the USA, author of the New Deal' },
        { name: 'John Maynard Keynes', role: 'Economist who justified government regulation of demand' }
      ],
      fact: 'At the height of the Depression, farmers poured away milk to raise prices while in the cities people stood in lines for food.',
      location: 'The USA and the world',
      quote: {
        text: 'The only thing we have to fear is fear itself.',
        author: 'Franklin Roosevelt',
        context: 'First inaugural address, March 4, 1933'
      },
      relatedEventIds: ['world-war-one-outbreak', 'rise-of-nazi-germany']
    },

    'rise-of-nazi-germany': {
      deepDive: [
        { title: `Weimar and the Rise of Nazism`, content: `Nazism grew out of the crisis of the Weimar Republic (1919–1933): defeat in the First World War (the "stab in the back" — a myth), the Treaty of Versailles (reparations, war guilt), the inflation of 1923 (million-mark banknotes, "savings wiped out"), the Great Depression of 1929 (unemployment — 6 million, a third of the workforce). Adolf Hitler's Nazi Party (NSDAP) ("Mein Kampf", 1925) grew from 12 seats (1928) to 230 (1932) — the largest party in the Reichstag.

The Beer Hall Putsch (1923, Munich — failure, prison), the "legal path" to power through elections, propaganda (Goebbels), the "Stormtroopers" (SA — 4 million), anti-Semitism and "living space" (Lebensraum) — the program. Support: fear of communism, the middle class (ruined), conservative elites (industrialists — financing), the "Christian" churches (partially). On January 30, 1933, Hitler was appointed Chancellor (President Hindenburg; the conservatives thought they could "tame" him).` },
        { title: `The Seizure of Power (1933)`, content: `The "Seizure of Power" (Machtübernahme): the Reichstag fire (February 27, 1933 — arson, staged?), the "Decree for the Protection of People and State" (abolition of civil rights), the "Enabling Act" (March 1933 — on March 23 Hitler received the right to pass laws without parliament; the SPD voted against, the KPD was banned), the banning of trade unions and parties, concentration camps (the first — Dachau, March 1933), the "Night of the Long Knives" (June 30, 1934 — the SA was cut down, the SS took power), the passing of Hindenburg (death in 1934 — Hitler became Führer and Chancellor, a "dictatorship"), the "Third Reich" (1933–1945). Totalitarianism: propaganda, the "Gestapo", the "party-state" (one-party rule), the "Nuremberg Laws" (1935 — citizenship for "Aryans", Jews outlawed), "Kristallnacht" (November 1938 — pogroms), the "Final Solution" (the Holocaust).` },
        { title: `Nazism and the Holocaust`, content: `Ideology: racial Nazism (Aryans against "Untermenschen" — Jews, Roma, Slavs), anti-Semitism, anti-communism, anti-modernism and at the same time — technocracy (autobahns, the "Volkswagen", "Kraft durch Freude" — "Strength through Joy"), militarism (the Anschluss of Austria in 1938, the Sudetenland in 1938, Czechia in 1939, the "Munich Agreement"), expansion to the East (Lebensraum). "Total war" and "the twilight of the world" — a cult of catastrophe.

The Holocaust: 6 million Jews (concentration camps, "death factories" — Auschwitz, Treblinka; ghettos — the Warsaw Ghetto Uprising of 1943, the "Einsatzgruppen" — mass shootings (Babi Yar), medical experiments, the "Hitler Youth" — indoctrination), 220 thousand Roma, 15 million "Slavic" victims (war crimes, famine — "Generalplan Ost"), "T4" (killing of the disabled — 200 thousand), persecution of homosexuals and Jehovah's Witnesses. Resistance: the underground, the "White Rose" (Munich), "Operation Valkyrie" (July 20, 1944 — the Stauffenberg plot). Collapse: defeat in 1945, Hitler's suicide (April 30, 1945), the Nuremberg Trials (1945–1946).` },
        { title: `Legacy and Lessons`, content: `Nazism — "unique evil" (historians debate: "uniqueness" versus "comparability" with other totalitarianisms — Stalinism, Maoism), "evil" as a system: bureaucracy ("the banality of evil" — Hannah Arendt), technologies of killing, "propaganda of lies". Lessons: "never again" (Nicholas John, "Never again"), "Remember" (memorials — Yad Vashem 1953, the Berlin Memorial 2005), democracy — "fragile" (Weimar fell in 14 years), "extremism" — a warning for any society.

Legacy: Germany — "memory" (Vergangenheitsbewältigung — "coming to terms with the past"), reparations, denazification, the "double dictatorship" (the East — the Stasi), the constitution (Grundgesetz 1949 — "protection against abuses"), integration into the EU and NATO. The present: neo-Nazism (debates), "no" to Nazism — "Antifa" against the "right", "Holocaust education" (mandatory in German schools), "The lessons of 1933" for 21st-century democracies ("erosion" of democracies, authoritarianism, disinformation — "new Hitlers"?). Memory — a "moral imperative": "Forgetting is repetition" (Santayana: "Those who cannot remember the past are condemned to repeat it").` }
      ],
      year: 1933,
      yearDisplay: '1933 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Rise of Nazism to Power in Germany',
      category: 'Politics & Wars',
      description: 'On January 30, 1933, President Hindenburg appointed Adolf Hitler Reich Chancellor. Using fear, propaganda and the Reichstag fire, the Nazis established a dictatorship within months, abolished civil rights and began persecuting Jews and political opponents — a path to the Second World War and the Holocaust.',
      background: 'Defeat in the First World War, the humiliating Treaty of Versailles, the hyperinflation of 1923 and the Great Depression undermined the Weimar Republic. Hitler\'s Nazi Party exploited the "stab in the back" myth and anti-Semitism.',
      narrative: 'After being appointed Chancellor, Hitler secured the "Enabling Act" (March 1933), which transferred all power to him. The Gestapo and concentration camps were created, book burnings were held and the Nuremberg racial laws (1935) were passed.',
      chronology: [
        { time: '30 January 1933 CE', detail: 'Hitler appointed Reich Chancellor.' },
        { time: '27 February 1933 CE', detail: 'The Reichstag fire — the pretext for abolishing civil rights.' },
        { time: '23 March 1933 CE', detail: 'The Enabling Act — the establishment of the dictatorship.' },
        { time: '1935 CE', detail: 'The Nuremberg racial laws against Jews.' }
      ],
      consequences: 'Nazism led Germany to rearmament, the Anschluss of Austria, aggression in Europe and the unleashing of the Second World War, which cost the lives of more than 70 million people.',
      keyFigures: [
        { name: 'Adolf Hitler', role: 'Reich Chancellor and Führer of the Third Reich' },
        { name: 'Paul von Hindenburg', role: 'President who handed power to the Nazis' }
      ],
      fact: 'The Nazis declared the day they came to power a "holiday", and decades later Hitler\'s system, founded on racial theory, was completely condemned at the Nuremberg Trials.',
      location: 'Berlin, Germany',
      quote: {
        text: 'First they came for the communists, and I did not speak out — because I was not a communist... Then they came for me — and by that time no one was left to speak up.',
        author: 'Martin Niemöller',
        context: 'A pastor\'s words about the advance of Nazism'
      },
      relatedEventIds: ['great-depression', 'world-war-two-victory']
    },

    'vietnam-war': {
      deepDive: [
        { title: `The Vietnam War (1955–1975)`, content: `The Vietnam War — a conflict between communist North Vietnam (Ho Chi Minh, the Democratic Republic of Vietnam) and South Vietnam (a republic, ally of the USA), with the direct involvement of the USA (up to 550 thousand troops) and the USSR/China (aid to the North). A stage of the Cold War — the "domino theory" (the fall of Vietnam — the fall of Southeast Asia).

Prelude: French Indochina, the Viet Minh (the war of independence 1946–1954, Dien Bien Phu — 1954), the Geneva Conference (1954 — partition along the 17th parallel; the elections never took place). Escalation: the "Tonkin incident" (1964 — the prelude to the escalation of the US war), "Operation Rolling Thunder" (1965 — the first large-scale deployment of troops), the "Tet Offensive" (1968 — a turning point: the North's military "defeat" became a "psychological" victory — "the media showed it"), bombing campaigns, the US withdrawal (1973 — the Paris Accords, US pullout), the fall of Saigon (April 30, 1975).` },
        { title: `The Course of the War and the "Indochinese" Theater`, content: `The theater: jungles, the Mekong Delta, the "Ho Chi Minh trail" (through Laos and Cambodia), air war (B-52s — "Operation Rolling Thunder", napalm, "Agent Orange" — defoliants, consequences for generations), guerrilla warfare (the Viet Cong — the southern "front"), the Cu Chi tunnels, booby traps. US tactics: "search and destroy", "free fire zones", "strategic hamlets". The media: television showed the war "live" for the first time (the "television war" effect — photographs, "journalism"), "psychological warfare" (US losses: 58 thousand dead, 153 thousand wounded).

Victims: Vietnam (up to 3 million — including civilians, phosphorus and defoliants), Laos and Cambodia (bombing, "collateral victims"), the mines, the orphans. Consequences: the "Vietnam syndrome" (the USA — reluctance to fight wars, pacifism), "post-traumatic stress disorder" (PTSD — the "Vietnam syndrome" in psychiatry), "draft resistance" (the call-up — the "draft", protests, "college deferments" — inequality), "the guilt of a generation".` },
        { title: `Social and Political Consequences`, content: `The anti-war movement: the USA (the March on the Pentagon in 1967, Kent State — the killing of students in 1970, the "Woodstock" culture, the "peace movement"), Europe (protests), "civil disobedience". Politics: "de-escalation" (Johnson declined to run again in 1968), "Vietnamization" (Nixon — handing the war over to the South Vietnamese), "secret" operations (Laos, Cambodia — "unannounced bombings"), "Watergate" (1972–74 — "cover-up"), the "Paris" negotiations (1968–1973), "declassified" documents (the Pentagon Papers — 1971, Nixon versus the New York Times).

Legacy for the USA: the "lesson of Vietnam" — "never fight without a clear goal" (the Powell Doctrine), the "syndrome" — "never again" (Iraq-1 — 1991 — a "quick" victory, Iraq-2 — 2003 — a "Vietnam" lesson?), "military reform" (a professional army — since 1973), "media warfare" (information management), "veterans" (the Vietnam Veterans Memorial — "the Wall" 1982 — the names of 58 thousand, "Veterans Day"), "memory" — a "black" chapter, "white" pages (revision).` },
        { title: `Legacy: The "Vietnam" Era`, content: `Vietnam — a "unified" country (1976 — the SRV), but with a "recovery economy" (1986 — "Doi Moi" — market reforms), "Vietnamese" — "refugees" (the boat people of the 1970s–80s — millions, diasporas), "legacy" (Agent Orange — congenital pathologies, mines, "chromosomal" consequences), "reconciliation" (diplomatic relations with the USA — 1995, "Vietnamese-American" remembrance). The world: the "Vietnamese" model — "people's war" against a superpower (a lesson for small countries), "ideology" — "Ho Chi Minh" (cult, mausoleum), "socialism" — "market economy" (the SRV — a member of ASEAN, the WTO).

Memory and lessons: the "Vietnam War" — "the first war lost in the living room" (Kennedy/Johnson — the "television war"), "a war without victory" (goals not achieved, the outcome — "negotiations"), "limited war" (conventions), "playing by limits" (no nuclear weapons — the "red line"), "the experience" for Afghanistan (1979–1989, 2001–2021), Iraq, the "War on Terror". Lessons: "do not underestimate guerrillas", "do not intervene without an exit", "the price of intervention — for the country and for the soldiers", "the presumption" — "know what you are getting into". Vietnam — a "lesson for empires": "power does not guarantee victory" (a lesson for superpowers and for small peoples — "the right to self-determination").` }
      ],
      year: 1955,
      yearDisplay: '1955–1975 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Vietnam War and the Anti-War Movement',
      category: 'Politics & Wars',
      description: 'The largest local conflict of the Cold War: communist North Vietnam and the Viet Cong guerrillas against South Vietnam and the United States. The war, which cost more than 3 million lives, ended with the fall of Saigon in 1975 and became a symbol of the limits of American military power.',
      background: 'After the French withdrew (1954), Vietnam was divided along the 17th parallel. The United States, fearing the "domino effect" of communism in Asia, steadily increased its military involvement.',
      narrative: 'From 1965 to 1973, up to 550,000 American soldiers fought in Southeast Asia. Guerrilla warfare in the jungles, napalm and "defoliants" devastated the country, while television reports of atrocities and mass anti-war protests turned public opinion around.',
      chronology: [
        { time: '1955 CE', detail: 'The beginning of the civil war and the growth of American aid.' },
        { time: '1964 CE', detail: 'The Tonkin incident and escalation after the Congressional resolution.' },
        { time: 'January 1968 CE', detail: 'The Tet Offensive — a turning point in public opinion.' },
        { time: '1973 CE', detail: 'The Paris Accords and the withdrawal of American troops.' },
        { time: '30 April 1975 CE', detail: 'The fall of Saigon — the reunification of Vietnam under the North.' }
      ],
      consequences: 'The USA lost a war for the first time, triggering the "Vietnam syndrome", army reform and a reassessment of foreign policy. Vietnam was reunited, but the country lay in ruins.',
      keyFigures: [
        { name: 'Ho Chi Minh', role: 'Leader of North Vietnam, a symbol of the struggle for independence' },
        { name: 'Vo Nguyen Giap', role: 'General, strategist of the victory at Dien Bien Phu and in the war' }
      ],
      fact: 'The United States spent about 168 billion dollars on the Vietnam War — more than on the First World War.',
      location: 'Vietnam (Indochina)',
      quote: {
        text: 'It was the war that made the nation; any other country that has been through such an ordeal emerges stronger.',
        author: 'Historians about Vietnam',
        context: 'On the cost and consequences of the war'
      },
      relatedEventIds: ['world-war-two-victory', 'fall-of-berlin-wall']
    },

    'sputnik-launch': {
      deepDive: [
        { title: `October 4, 1957: "Beep-beep!"`, content: `On October 4, 1957 at 22:28 (Moscow time), "Sputnik-1" was launched from Baikonur — the first artificial satellite of the Earth: 83.6 kg, 58 cm in diameter, 4 antennas, transmitting a "beep-beep-beep" signal on frequencies of 20.005 and 40.002 MHz. 96 minutes in orbit (an ellipse of 215×939 km), 92 days until it burned up in the atmosphere. The head of the project — Sergei Korolev ("chief designer"), the R-7 ICBM (the first intercontinental missile).

Significance: the first step of mankind into space, the "satellite" — a symbol of the USSR's scientific-technological leap ("we are first" a hundred years after "a certain" backwardness), the "satellite" revolution (radio signal — "the world listened"), "beep-beep" — a worldwide symbol. The success changed science: radio astronomy, the ionosphere, the "space age". The date — "the beginning of the space age" (International Day — October 4 — since 2011, UN).` },
        { title: `The Space Race: The US Response`, content: `The "Sputnik shock" in the USA (September-October 1957): "how did the Russians outpace us?" — the "Sputnik crisis", the response — NASA (1958, the "National Aeronautics and Space Administration"), education reform (the National Defense Education Act 1958 — science and engineering programs), the "race" for satellites: "Explorer-1" (1958 — USA, but "Sputnik-2" (November 1957 — Laika, the first living being), "Sputnik-3" (1958 — 1.3 t — scientific). The race — political: the Cold War, "space as an arena of prestige", "propaganda" of the two systems (the USSR — "socialism", the USA — "the free world").

USSR breakthroughs: Gagarin (1961), Tereshkova (1963), Leonov (1965), "Luna-9" (1966), "Lunokhod-1" (1970), "Soyuz", stations ("Salyut", "Mir"). The USA — the "Apollo" response (1969 — the Moon), "Skylab", shuttles. The outcome of the race: a "draw" or a "victory" depending on how one counts — "the USSR — first (satellite, human in space, lunar probes), the USA — a man on the Moon (1969)". But: space — "peaceful competition" (the Outer Space Treaty of 1967 — "the ban on weapons in space"), cooperation: "Soyuz-Apollo" (1975 — a handshake in space), the ISS (1998), "Sputnik V" (a vaccine — named after the satellite).` },
        { title: `Technology: From the R-7 to 21st-Century Satellites`, content: `The satellite — the "workhorse" of space: communications (Sputnik-1 → Intelsat 1965, geostationary — "geostationary" 1963), navigation (Transit in the 1960s, GPS 1973–1995, GLONASS, Galileo, BeiDou), meteorology (Tiros 1960 — forecasts, hurricane monitoring), Earth observation (Landsat 1972, Sentinel — "Copernicus"), reconnaissance (Corona/Zenit — spy satellites), television (DirecTV), the internet (Starlink — 6,000+ satellites in 2024), science (Hubble, James Webb — "the eyes"), "space weather", "ecology" (monitoring).

The "space industry": launches (the R-7 — 2,000+ flights, Falcon 9 — reusable — "space for everyone"), "space — commerce" (SpaceX, Blue Origin, Virgin, OneWeb), "space tourism" (2021+), "satellite constellations" (Starlink, Kuiper — internet from space), "space — national programs" (China — "BeiDou", "Tiangong", Chang'e — the Moon; India — Mars, the Moon; the UAE — Mars; Japan, the EU). Technologies: rockets (Proton, Angara, "Soyuz-2", Falcon, Starship — "martian"), "CubeSat" satellites (small, "democratization"), "servicing" (repair robots), "space debris" (a problem — thousands of objects).` },
        { title: `The Legacy of Sputnik`, content: `Sputnik-1 — an "icon of the 20th century": a "little sphere" changed history — space became the "second sphere" of human activity, the "space" entered everyday life (GPS, satellite TV, weather, communications). The "satellite" stage — a "restructuring" of science (universities, education, "competition"), the "Sputnik effect" — an "engineering boom" in the USA (the USSR — a "space power" — propaganda and real achievements).

"Sputnik" in culture: "sputnik" — the word (the Russian "sputnik" — into the languages of the world), "satellite" music ("beep" motifs — in songs), "Sputnik" — stamps, coins, films ("2001: A Space Odyssey"), "space" missions (Vostok, Voyager, "Gagarin"). Memory: the Sputnik monument at VDNKh (Moscow, 2019), the "Museum of Cosmonautics" (Moscow), Cosmonautics Day (April 12), the International Day (October 4). Lessons: "daring" — "the impossible is possible" (Korolev: "Is there life on Mars?" — a joke of "science"), "big ideas require courage and engineering", "technology changes geopolitics", "space — the common heritage of mankind" (the 1967 treaty). Sputnik — "the first step", followed by the Moon, the planets, and "tomorrow" — Mars and beyond.` }
      ],
      year: 1957,
      yearDisplay: '4 October 1957 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'Sputnik: The Beginning of the Space Age',
      category: 'Space',
      description: 'The USSR placed the first artificial satellite of the Earth into orbit. A seventy-kilogram sphere with four antennas transmitted radio signals for 21 days. The launch of "Sputnik-1" on Sergei Korolev\'s R-7 rocket opened the space age, shocked the West and started the space race.',
      background: 'After the Second World War, the USA and the USSR built ballistic missiles based on the German "V-2". The International Geophysical Year (1957–1958) became the occasion for launching satellites.',
      narrative: 'Chief designer Sergei Korolev secured approval for the launch of the world\'s first satellite. On October 4 at 22:28 Moscow time, "Sputnik-1" entered orbit; the whole world heard its distinctive "beep-beep" signals.',
      chronology: [
        { time: '4 October 1957 CE', detail: 'The launch of "Sputnik-1" — the first artificial satellite of the Earth.' },
        { time: '3 November 1957 CE', detail: 'The launch of "Sputnik-2" with the dog Laika.' },
        { time: '1958 CE', detail: 'The creation of NASA in response to Soviet achievements.' }
      ],
      consequences: 'The launch of the satellite started the space race: Gagarin\'s flight (1961), the Moon landing (1969), orbital stations and satellite systems of communication and navigation, without which the modern world is unthinkable.',
      keyFigures: [
        { name: 'Sergei Pavlovich Korolev', role: 'Chief designer of the USSR\'s rocket and space technology' },
        { name: 'Sergei Lavochkin', role: 'Designer of the satellite' }
      ],
      fact: 'The signal of "Sputnik-1" was received by radio amateurs all over the world; the satellite burned up in the atmosphere on January 4, 1958.',
      location: 'Baikonur, USSR (Kazakhstan)',
      quote: {
        text: 'A small step for Soviet technology, a giant leap for all mankind.',
        author: 'Comment by the world media',
        context: 'On the significance of the launch of the first satellite'
      },
      relatedEventIds: ['gagarin-first-human-space', 'moon-landing-apollo11']
    },

    'civil-rights-movement': {
      deepDive: [
        { title: `The Civil Rights Movement (1954–1968)`, content: `The civil rights movement of black Americans — a struggle against racial segregation and discrimination (the South of the USA): "Jim Crow" (segregation laws), lynching, disenfranchisement. Key milestones: the Supreme Court's decision in "Brown v. Board of Education" (May 17, 1954 — segregation in schools is unconstitutional — "separate and unequal"), the Montgomery bus boycott (1955–1956 — Rosa Parks), the Little Rock crisis (1957 — school integration; the "Little Rock Nine" needed protection).

Leaders: Martin Luther King Jr. (nonviolence, the "strategy of love", the Nobel Prize in 1964), the "Southern Christian Leadership Conference" (SCLC), the Student Nonviolent Coordinating Committee (SNCC), "sit-ins" (1960 — "lunch counter sit-ins"), the "Freedom Rides" (1961 — buses to the South), the "March on Washington" (August 28, 1963 — "I Have a Dream" — 250 thousand people). Opposition: the White Citizens' Councils, the KKK, governors (George Wallace — "segregation now..."), the police (Bull Connor — dogs, water cannons — Birmingham 1963).` },
        { title: `"I Have a Dream" and Legislation`, content: `The "March on Washington" (1963): King's speech — "I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin but by the content of their character" — a symbol of the movement, a "great" speech of the century (the centenary of the Emancipation Proclamation). Legislation: the Civil Rights Act (1964 — the prohibition of discrimination in public places and employment — signed by Lyndon Johnson), the Voting Rights Act (1965 — protection of voting — the "Selma marches": "Bloody Sunday" on March 7, 1965 — "the bridge march"), the Fair Housing Act (1968).

The "Freedom Summer" (1964 — Mississippi, "Mississippi Burning" — three activists murdered), "Black Power" (1966 — Malcolm X, the "Nation of Islam", the "Black Panthers" — the radical wing), the "Vietnam" connection (King against the war — "poverty and war"), the Watts riots (1965), Detroit 1967. King: nonviolence versus violence. The assassination of King (April 4, 1968, Memphis) — an "explosion" (riots in 100 cities), yet the "movement" — the triumph of the legislation of 1964–1968.` },
        { title: `Results and the "Long Struggle"`, content: `Outcomes of the 1960s: legal segregation abolished (rights), voting rights (registration of black voters in the South — from 5% to 60%+), schools integrated (formally), "affirmative action" (programs since 1965), black Americans in politics (mayors, Congress — the "Black Caucus"), culture (music — "Motown", literature — Baldwin, "Black art"). But "structural racism" (Jim Crow — the "Jim Crow economy"), poverty (racial), "ghettoization", "profiling" (police), the "prison-industrial complex", "school segregation" (de facto), "inequality in justice" (police shootings — "Floyd" 2020).

The legacy of the movement — a "model" for others: nonviolent struggle (Gandhi — an influence on King, the "Salt March"), women (Rosa Parks, Ella Baker, Fannie Lou Hamer), "breadth" (alliance with "the camp" of white liberals, the "labor" movement, the Jewish community), "global influence" (anti-apartheid in South Africa — Mandela, "decolonization" — the struggle for rights in Africa, Asia, Latin America). "Civil rights" — an "unfinished revolution": new generations ("Black Lives Matter" — 2013+, "systemic racism" — debates), "the struggle for equality" — King's "dream" as a "long march" (King: "the arc of the moral universe is long, but it bends toward justice").` },
        { title: `Memory and Significance`, content: `Memory: "Martin Luther King Jr. Day" (the third Monday of January — a US national holiday since 1986), the King Memorial (Washington, 2011), the "National Museum of African American History and Culture" (Smithsonian, 2016), "places" (Selma, Montgomery, Birmingham — historic landmarks), "King streets" (1,000+ in the USA). King — an "icon": "not violence but justice", a "peaceful" hero (Nobel 1964), a "civil saint" (liturgical veneration), an "American" symbol of freedom.

Significance: the movement of 1954–1968 — the "Second Reconstruction" (the first — 1865–1877), a "moral triumph" of democracy (law against racism — an "exemplary" country), "civil rights" — a "constitutional turn" (the 14th and 15th Amendments — "revived"), "society" — "pluralism" (multiculturalism, the "American Dream" — reimagined), "the method" — "nonviolent resistance" — a "worldwide lesson" (Mandela, Lech Wałęsa, Aung San Suu Kyi, the Arab Spring — "peaceful protests"). Lessons: "law matters more than emotions", "alliance and patience", "rights are not granted but won", "the dream as a driving force" (King: "I've been to the mountaintop..." — "the long road to freedom" — "freedom is never free").` }
      ],
      year: 1963,
      yearDisplay: '1954–1968 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Civil Rights Movement in the USA',
      category: 'Politics & Wars',
      description: 'A large-scale struggle of African Americans for equality: the Montgomery bus boycott, the Selma marches, Martin Luther King\'s "I Have a Dream" speech and the Civil Rights Act of 1964. The movement of nonviolent resistance transformed American society and inspired human rights worldwide.',
      background: 'After the Civil War, the southern states introduced racial segregation ("Jim Crow laws") that stripped black Americans of their voting and civil rights.',
      narrative: 'In 1955 Rosa Parks refused to give up her seat on a bus, sparking the Montgomery boycott led by the young pastor King. In 1963 the March on Washington gathered 250,000 people; King delivered a speech that became a symbol of the era.',
      chronology: [
        { time: '1954 CE', detail: 'The Supreme Court declares school segregation unconstitutional (the Brown case).' },
        { time: '1955 CE', detail: 'The Montgomery bus boycott.' },
        { time: '28 August 1963 CE', detail: 'The March on Washington and King\'s "I Have a Dream" speech.' },
        { time: '1964 CE', detail: 'The Civil Rights Act prohibits discrimination.' },
        { time: '1968 CE', detail: 'The assassination of Martin Luther King.' }
      ],
      consequences: 'The legal equality of African Americans was secured by the laws of 1964–1965; the movement gave rise to the worldwide practice of nonviolent protest and the struggle for minority rights.',
      lawInfo: {
        title: 'The Civil Rights Act of 1964',
        adoptedBy: 'The US Congress',
        yearAdopted: '1964 CE',
        jurisdiction: 'United States of America',
        keyArticles: [
          'Prohibition of racial discrimination in hiring',
          'Prohibition of segregation in public places',
          'Powers of the federal government to protect voting rights',
          'Establishment of the Equal Employment Opportunity Commission (EEOC)'
        ],
        impact: 'Put an end to legal segregation and discrimination.',
        significance: 'A benchmark of anti-discrimination legislation for the whole world.'
      },
      keyFigures: [
        { name: 'Martin Luther King Jr.', role: 'Leader of the movement, Nobel Peace Prize laureate' },
        { name: 'Rosa Parks', role: 'Activist, the beginning of the Montgomery boycott' },
        { name: 'Malcolm X', role: 'Leader of the radical wing of the movement' }
      ],
      fact: 'King delivered the "I Have a Dream" speech on August 28, 1963, at the Lincoln Memorial before 250,000 listeners.',
      location: 'USA (Montgomery, Washington, Selma)',
      quote: {
        text: 'I have a dream that my four little children will one day live in a nation where they will not be judged by the color of their skin but by the content of their character.',
        author: 'Martin Luther King Jr.',
        context: 'Speech at the Lincoln Memorial, 1963'
      },
      relatedEventIds: ['american-civil-war', 'dissolution-of-ussr']
    },

    'chernobyl-disaster': {
      deepDive: [
        { title: `April 26, 1986: The Catastrophe`, content: `On April 26, 1986 at 01:23 at the Chernobyl Nuclear Power Plant (Pripyat, Ukraine, 18 km from Chernobyl), reactor unit 4 (RBMK-1000) exploded: two explosions — the core was destroyed, radioactive material was released (400 times more than Hiroshima, up to 400 km high — "the cloud"). The cause — an experiment (a test of the turbogenerator "runaway") against the background of design flaws (the RBMK — a positive void coefficient of reactivity, the "Chernobyl-type effect") and personnel errors (violation of procedures, the "duty" shift — Anatoly Dyatlov, Leonid Toptunov — "young").

The explosion: destruction of the core, fire (graphite burned for 10 days), meltdown, an enormous release: cesium-137, iodine-131, strontium-90, plutonium. In the first hours — the staff, the firefighters (Valery Legasov — the "prince" of the investigation), the "liquidators" (in the first 24 hours — 200 people with maximum doses), the evacuation of Pripyat — only on April 27 (36 hours after the explosion), the "30-kilometer zone" (May). Deaths: 31 (in the first months — staff and firefighters), the consequences — "thyroid cancer" (6 thousand cases among children — an estimate), the "liquidators" (600 thousand — doses), "contamination" — 150,000 km² in Europe.` },
        { title: `Liquidation and the "Sarcophagus"`, content: `Liquidation: helicopters dropped sand, lead and clay onto the core (suppression), "biological" protection, "blasting" (the chimney), "sacrificial" concrete, the "sarcophagus" ("Shelter Object" — built in 206 days, November 1986 — 7,400 t; now — "Shelter-2", 2016 — 30,000 t — the "New Safe Confinement"), the "30-kilometer exclusion zone" (closed; 116,000 people evacuated + 220,000 later), "decontamination", the "invisible" — the "ashes" (funeral processions — 1,500 graves without bodies).

The "liquidators" (600–800 thousand) — "Chernobyl" heroes: miners (a tunnel "under the plant"), helicopter pilots, "decontaminators", doctors ("red" doses), the "underground" (mercury, lead), the "hospital" (Moscow — Baranov, Dedyov). The price: premature deaths, cancer, "psychological" trauma ("liquidator syndrome"), "stigma" (residents of the zone), "resettlers" (loss of land, "ghettos"). Economy: damage — 200 billion dollars (1990s), the "zone" — 2,200 km² (Belarus — 23% of its territory contaminated), "alienated" land — the "Chernobyl forest" (the Red Forest).` },
        { title: `Lessons and Consequences`, content: `"Chernobyl" — the worst nuclear catastrophe in history: lessons for nuclear power plants (review of the RBMK — modernization, a "safety culture", the IAEA — conventions on nuclear safety, the "incident" — "systemic", "human factor"), for society (information policy — Gorbachev's "glasnost" — "Chernobyl" accelerated perestroika, "transparency" versus "secrecy"), for science (radioecology — the "Chernobyl" radiation footprint, "low doses" — debates), for medicine (the thyroid — iodine prophylaxis — the "refusal" in the first days — a lesson), for politics (the "ecological" movement — 1986+ — "anti-nuclear" (Greenpeace; the "nuclear anti-nuclear" — Fukushima 2011 — a comparison).

The fate of Pripyat: a ghost town (50,000 residents evacuated — a "dead" city, "tours" — "stalker" tourism 2010+), the "zone" — "nature returned" (wild animals — the "Chernobyl reserve" 2016 — an unexpected "ecology"), "radioactive" forests, "Chernobyl" culture ("Stalker" — Tarkovsky's film 1979, the HBO series 2019 — "nine days"), "energy" — the "anti-nuclear" turn (Italy, Germany — "Atomausstieg" — the "shutdown" of nuclear plants 2011), "safety" — the "nuclear industry" — "margins of safety".` },
        { title: `The Legacy of Chernobyl`, content: `Chernobyl — a "symbol of the price of technology": the "nuclear" question — "energy and safety" (the dilemma: nuclear plants — "low-carbon" energy versus risk; after Fukushima 2011 — "reconsideration", the "renaissance" of nuclear power in the 2020s — "clean atoms"), "responsibility" (the IAEA, "international inspections", "conventions"), "medicine" (radiology — an "open" science), "ecology" (monitoring), "people" (the victims — the "liquidators" — a monument in Chernobyl, a "museum" in Kyiv).

Memory: "April 26 — the Day of Remembrance of the Chernobyl Disaster" (Ukraine — national), the "international day of remembrance" (UN — April 26), "Chernobyl" monuments (Kyiv, Chernobyl, Slavutych — the "satellite city" 1986 — built for the evacuees), the "zone" — a "memorial" (the evacuated land). Lessons: "technology without a safety culture is a catastrophe", "information is a citizens' right", "the price of a 'small' risk", "nature recovers", "the human being is the measure" (safety before energy), "memory — a warning". "Chernobyl" — a "reminder: the atom is 'peaceful' only with responsibility" — the "twentieth" century left us a lesson for the ages: "never repeat it" (a lesson for the nuclear age — and for all high technologies: "safety first").` }
      ],
      year: 1986,
      yearDisplay: '26 April 1986 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Chernobyl Disaster',
      category: 'Science & Technology',
      description: 'The explosion of reactor unit 4 of the Chernobyl Nuclear Power Plant on April 26, 1986 became the largest man-made catastrophe in the history of nuclear energy. A radioactive cloud covered Europe, the 30-kilometer exclusion zone emptied forever, and more than 500,000 "liquidators" tamed the burning reactor at the cost of their health.',
      background: 'During a nighttime safety experiment, the personnel committed grave errors and violated the regulations; design flaws of the RBMK reactor worsened the situation. Glass and steam boiled over, the explosion destroyed the building and exposed the core.',
      narrative: 'After the explosion, the fire in the reactor burned for two weeks. Firefighters and miners fought the molten fuel, while helicopters dropped sand and lead onto the crater. The evacuation of 116,000 people from Pripyat only began on the second day after the catastrophe.',
      chronology: [
        { time: '1:23:58, 26 April 1986 CE', detail: 'The reactor explosion and the destruction of unit 4.' },
        { time: '27 April 1986 CE', detail: 'The evacuation of the residents of Pripyat.' },
        { time: '1986–1987 CE', detail: 'Liquidation of the consequences, construction of the sarcophagus.' },
        { time: '2016 CE', detail: 'The commissioning of the new confinement ("the Arch") over the destroyed unit.' }
      ],
      consequences: 'Chernobyl accelerated the review of nuclear power programs, became a trigger for glasnost in the USSR and gave rise to a worldwide anti-nuclear discourse.',
      keyFigures: [
        { name: 'Alexander Akimov', role: 'Shift supervisor, died of radiation sickness' },
        { name: 'Valery Legasov', role: 'Scientist who directed the liquidation' },
        { name: 'Anatoly Dyatlov', role: 'Deputy chief engineer, blamed for the accident' }
      ],
      fact: 'Radioactive fallout from Chernobyl was recorded in 40 countries; a unique "wildlife reserve" has appeared in the exclusion zone.',
      location: 'Pripyat, Chernobyl Nuclear Power Plant, Ukrainian SSR',
      archaeology: 'The "Arch" over the destroyed reactor and the abandoned Pripyat have become a memorial of the technogenic era.',
      quote: {
        text: 'Radiation levels are 100 times above normal — we were told everything was fine.',
        author: 'Testimony of Chernobyl NPP staff',
        context: 'About the authorities\' reaction in the first hours after the accident'
      },
      relatedEventIds: ['atomic-age-un-foundation', 'dissolution-of-ussr']
    },

    'dissolution-of-ussr': {
      deepDive: [
        { title: `1991: The End of the USSR`, content: `On December 26, 1991, the Supreme Soviet of the USSR declared the cessation of the existence of the Union of Soviet Socialist Republics. The occasion was the signing of the "Belovezha Accords" (December 8, 1991, Viskuli — Belovezha Pushcha): the leaders of Russia (Yeltsin), Ukraine (Kravchuk) and Belarus (Shushkevich) stated that the USSR "ceases to exist as a subject of international law" and created the CIS (Commonwealth of Independent States). On December 21 came the Alma-Ata Declaration (11 republics), on December 25 Gorbachev resigned ("I am ceasing my activities as President of the USSR"), and the red flag was lowered over the Kremlin.

The causes of the dissolution: the crisis of the planned economy (1980s — stagnation, shortages, "perestroika" — attempts at reform), national movements ("parade of sovereignties" — the Baltics, Ukraine — independence referendum of December 1, 1991 — 90% "in favor"), "Gorbachev's path" (perestroika, glasnost — "new thinking", refusal to intervene — the "Sinatra doctrine"), the "August putsch" (August 19–21, 1991 — the State Committee on the State of Emergency — failure, "tanks and the White House", Yeltsin — "on the barricades"), the "devaluation" of the union (the treaty on a "new Union" — "Novo-Ogaryovo" — was not signed), the "egoism" of the republics (economic independence), the "collapse" of the empire (as an empire — "the collapse of empires" — "the last empire").` },
        { title: `Perestroika and Glasnost`, content: `Gorbachev (General Secretary from 1985, President 1990–1991): "perestroika" (economic reforms — "acceleration", "cooperatives" (1988 — private initiative), "glasnost" (openness — "we cannot" — "era" — openness for criticism), "new thinking" (foreign policy — détente, "new thinking" — "security" — nuclear disarmament — the INF Treaty 1987, START I 1991, "global" — "the end of the Cold War"), "democratization" (the elections of 1989 — Congress, the "interregional group" — "democrats"), "human rights" (abolition of censorship, "release" of political prisoners, "Solzhenitsyn" — return), "national" (the Baltics — "independence" — the movement).

The paradox: "perestroika" — an attempt to reform socialism — resulted in the "dismantling" of the system: "glasnost" — "transparency" — "destroyed" the myth, the economy — "shortages" (food — ration coupons in 1990), "anti-communism" — on the rise, "nationalism" — the "parade", the "elites" — the "privatization" of Soviet power, "Belovezhye" — "dismantling" from above (the leaders of the republics), the "CIS" — a "soft" divorce (without war, except the Caucasus and Central Asia — Nagorno-Karabakh, the "factor" of nuclear weapons — the "Single Economic Space" failed). The irony: Gorbachev — the "creator" of the dissolution (the reformer who destroyed rather than saved — "he did not want to", but "allowed it" — "he did not save it").` },
        { title: `The Post-Soviet Space`, content: `After 1991: 15 independent states (Russia, Ukraine, Belarus, Kazakhstan, Uzbekistan, Kyrgyzstan, Turkmenistan, Tajikistan, Azerbaijan, Armenia, Georgia, Moldova, Lithuania, Latvia, Estonia). Russia — the "successor state" (permanent member of the UN Security Council, the nuclear arsenal, debts, assets), the "CIS" (1991) — "soft" integration, "EurAsEC", the "EAEU" (2015), the "CSTO" (1992) — a military bloc. The "inheritance": the economy (severed economic ties — "shock therapy" — privatization — oligarchs, "free prices" — 1992, hyperinflation, the 1998 default), social (crisis — unemployment, "shuttle traders", "gangsters" of the 1990s), national (conflicts: Nagorno-Karabakh — since 1988, Abkhazia, South Ossetia, Transnistria, Tajikistan — civil war, Chechnya — wars of 1994–96 and 1999–2009), "demography" (decline), "identity" (post-Soviet — "Russian world", "Soviet nostalgia").

"Post-Soviet" paths: Russia — "sovereign democracy" (2000s), "centralization" (Putin — since 2000), Ukraine — the "Orange Revolution" (2004), "Euromaidan" (2014 — Crimea — annexation, Donbas — war, full-scale invasion of 2022), Belarus — "dictatorship" (Lukashenko — 1994+), Kazakhstan — "Nazarbayev" (until 2019), the Baltics — EU/NATO (2004), Central Asia — autocracies. The "Soviet" legacy: the nuclear arsenal, space (Baikonur — Kazakhstan), infrastructure, "memory" (May 9 — Victory Day), "ideology" (decommunization — Ukraine, the Baltics — "monuments").` },
        { title: `The Legacy and Lessons of the Dissolution`, content: `The dissolution of the USSR — "the greatest geopolitical catastrophe of the century" (Putin, 2005) or "the liberation of peoples" (interpretations): the end of the "bipolar world" (Fukuyama — "the end of history" 1992), the "unipolar moment" (the USA — "the only superpower" — until the 2010s), a "new world order", post-Soviet turbulence. Consequences for the world: the Cold War — ended peacefully (without a world war), "nuclear" deterrence — the "de-integration" of the nuclear arsenal (START — "nuclear" agreements, the "Bonn" protocol — Ukraine, Belarus, Kazakhstan — non-nuclear status in the 1990s), "Eastern Europe" — NATO/EU — enlargement (1999, 2004, 2009), the "Second Cold War" (2020s — Russia — the West, the "European war" of 2022 — a return of "bipolarity").

Lessons: "empires fall apart" (speed — "faster than empires"), "economics" — "plan" versus "market" (the crisis of the plan — the "command economy"), "nations" — "the power of nationalism" (national movements — the "parade"), "reforms" — "perestroika" without "effectiveness" (the economy did not respond to "glasnost"), "elites" — "dismantling" from above (not "popular" revolutions — "nationalist elites"), "Gorbachev" — "reformer-destroyer" (the dispute: "great peacemaker" — Nobel 1990 — versus "he who lost the empire"), "memory" — "different assessments" (CIS — "nostalgia", "nostalgia for the USSR" — polls of 50%+ in Russia), "international law" — the "dissolution" was recognized (the Alma-Ata Declaration, the UN Security Council). The lesson: "the world is not eternal" — "states" are "constructions" — "living" systems — "dynamics" — "change" — "history has not stopped."` }
      ],
      year: 1991,
      yearDisplay: '25–26 December 1991 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Dissolution of the USSR and the End of the Cold War',
      category: 'Politics & Wars',
      description: 'The Belovezha Accords of December 8, 1991 and the resignation of Mikhail Gorbachev on December 25 put an end to the existence of the Soviet Union. In place of the superpower arose 15 independent states, and together with the USSR the bipolar structure of the world became a thing of the past.',
      background: 'Gorbachev\'s perestroika and glasnost (1985) exposed the systemic crisis of the Soviet economy, the growth of national movements and the fall in world oil prices undermined the union\'s budget.',
      narrative: 'After the "parade of sovereignties" of the republics and the August putsch of 1991, the leaders of Russia, Ukraine and Belarus signed the Belovezha Accords on the creation of the CIS. On December 25 Gorbachev stepped down, and the red flag was lowered over the Kremlin.',
      chronology: [
        { time: 'August 19–21, 1991', detail: 'The GKChP putsch against Gorbachev and its failure.' },
        { time: 'December 8, 1991', detail: 'The Belovezha Accords on the creation of the CIS.' },
        { time: 'December 25, 1991', detail: 'Gorbachev\'s resignation and the cessation of the existence of the USSR.' },
        { time: 'December 31, 1991', detail: 'The agreements officially took effect.' }
      ],
      consequences: 'The world became unipolar; Russia inherited the nuclear arsenal and a seat on the UN Security Council, while the former republics entered an era of independent state-building.',
      keyFigures: [
        { name: 'Mikhail Gorbachev', role: 'President of the USSR, initiator of perestroika' },
        { name: 'Boris Yeltsin', role: 'President of the RSFSR, signatory of the Belovezha Accords' },
        { name: 'Leonid Kravchuk and Stanislav Shushkevich', role: 'Leaders of Ukraine and Belarus' }
      ],
      fact: 'The USSR legally ceased to exist on December 26, 1991, when the Council of Republics of the Supreme Soviet adopted a declaration on the cessation of the existence of the Union.',
      location: 'Moscow, Russia; Belovezha Pushcha, Belarus',
      quote: {
        text: 'The old world has collapsed. For me this is the drama of a lifetime.',
        author: 'Mikhail Gorbachev',
        context: 'On the dissolution of the Soviet Union'
      },
      relatedEventIds: ['fall-of-berlin-wall', 'russian-revolution-1917']
    },

    'human-genome-project': {
      deepDive: [
        { title: `The Human Genome: Deciphering`, content: `The human genome — the complete set of human DNA: ~3.2 billion base pairs, ~20,000–25,000 genes (previously estimated at 100 thousand), organized into 23 pairs of chromosomes (22 + X/Y). The "genome" is the "blueprint of life": instructions for protein synthesis, control of development, and heredity. The Human Genome Project (HGP) — an international program (1990–2003, a consortium: the USA (NIH, DOE), the United Kingdom (Wellcome), Japan, France, Germany, China — 20 centers).

The goal — sequencing (reading the sequence) of all bases. Breakthroughs: the draft version (2000 — the "working draft" — announced jointly by President Clinton and Blair), the complete "assembly" (April 2003 — the "50th anniversary of the double helix" — "99% accuracy"), the "completion" (2022 — Telomere-to-Telomere — the complete sequence, including complex regions). A parallel project — Celera (Venter — commercial, 2000). Cost: $3 billion (public) versus $100 million (Celera) — and today ~$100–1000 — the "democratization of the genome."` },
        { title: `Achievements and Discoveries`, content: `HGP discoveries: the number of genes (20–25 thousand — fewer than rice — a "paradox" — "complexity is not in genes"), "non-coding" DNA (98.5% — the "dark genome" — regulation, "ENCODE" — 2012 — "biochemical functions"), "SNPs" (single nucleotide polymorphisms — single-nucleotide variants — "genetic markers"), "haplogroups" (migrations — "genetic geography"), "evolution" (comparison — Neanderthals 2–4% in Europeans, Denisovans), "diagnostics" (genetic tests — hereditary diseases: cystic fibrosis, Huntington's disease — 1993, BRCA — cancer), "personalized medicine" (pharmacogenomics — CYP2D6 — doses), "rare" diseases (sequencing — 7 thousand rare).

Practical: "genetic medicine" (diagnostics — NGS, "liquid biopsy"), "gene therapy" (2020s — the first successes — hemophilia, SMA — "Zolgensma" — $2 million — expensive), "CRISPR" (editing — 2020 Nobel — Doudna, Charpentier), "oncology" (targeted — immunotherapy), "reproduction" (preimplantation diagnostics), "anthropology" (ancient DNA — Svante Pääbo — Nobel 2022), "forensics" (DNA identification), "genealogy" (23andMe, Ancestry — 40+ million tests), "agriculture" (plant genomes — the "Green Revolution 2.0").` },
        { title: `Ethical and Legal Issues`, content: `"Genomics" — ethical debates: "genetic privacy" (data — "biometrics" — HIPAA, "GDPR" — "genetic data" — protection), "discrimination" (GINA — the 2008 non-discrimination law — the USA; insurance, employers), "germline editing" (CRISPR babies — He Jiankui 2018 — convicted; "moratorium" — the 2015 Summit), "enhancement" ("designer babies" — controversy), "equity" (access — "genomic medicine" — inequality — "health for all"), "patents" (genes — "Myriad" — the 2013 BRCA case — "natural" genes cannot be patented), "informed consent" (indigenous data — Havasupai — 2010 — "taking"), "biobanks" (UK Biobank — 500 thousand, "All of Us" — millions — "demographic" diversity).

"Bioethics" — the "genomic revolution" — questions of "identity" (genetic — "you are not your genes"), "freedom" (determinism — "genetic fatalism" — "genes are not destiny"), "society" ("genomization" — "man reads himself"). Lesson: "knowledge is power" and "knowledge is responsibility": "the genome is not a sentence", "personal data — rights", "science with a human face" (ethics "first and foremost" — "genomics for health, not for segregation").` },
        { title: `The Legacy and Future of Genomics`, content: `The legacy of the HGP: "genomics" has become a "routine" science — sequencing (Illumina — 90% of the market), "pan-genomes" (comparing many genomes), "proteomics", "metabolomics", "systems biology" — "personalized" medicine (drugs based on the genome), "bioinformatics" (Big Data — AI — "AlphaFold" — protein prediction 2020–24 — "genome → structure"), "digital medicine" (NGS in the clinic), "therapy" (CRISPR — "treatment" 2023 — Casgevy — sickle cell anemia — approval), "vaccines" (mRNA — COVID — a "genomic" approach).

Future: the "genomic revolution" — "reading" (sequencing — $10 "in 2025"), "writing" (synthesis — "synthetic biology" — "life on demand" — Venter — "Synthia" 2010), "editing" (CRISPR — "therapy" — "cells" — CAR-T), "longevity" (genome — "anti-aging" — "Longevity" — disputes), "space" (genomes — "interplanetary" — Mars — "the genome of life"), "ethics" (norms — UNESCO — the 1997 "Declaration on the Human Genome" — "the genome as the heritage of humanity"). The lesson of the HGP: "science is collaborative" (an international program), "the dream" ("to read one's destiny" — but the "book of life" is not a "sentence"), "openness" (a foundation — "for all" — "open science"), "significance" (from disease to health — "predictive" medicine). The genome is the "language of life": we have learned to read and write in it — now we are learning to understand and use it responsibly.` }
      ],
      year: 2003,
      yearDisplay: '2003 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Deciphering of the Human Genome',
      category: 'Science & Technology',
      description: 'The international Human Genome Project completed the full deciphering of the sequence of human DNA — about 3 billion base pairs. The deciphering of the genome opened the era of personalized medicine, gene therapy and molecular biology.',
      background: 'After the discovery of the structure of DNA (1953) and the methods of sequencing (1977), it became possible to read the hereditary code. The project, launched in 1990 with the support of the United States, united scientists from 18 countries.',
      narrative: 'Automatic sequencers and supercomputers read DNA in fragments, which were then assembled into a single sequence. Competition with the private company Celera accelerated the pace: the draft appeared in 2000, the complete map in 2003.',
      chronology: [
        { time: '1990', detail: 'Official launch of the Human Genome Project.' },
        { time: '2000', detail: 'Publication of the draft version of the genome.' },
        { time: '14 April 2003', detail: 'Completion of the full deciphering.' },
        { time: '2008–2020s', detail: 'The revolution of genome editing (CRISPR) and affordable sequencing.' }
      ],
      consequences: 'The deciphering of the genome accelerated the search for disease genes, the development of targeted drugs and opened up prospects for human genetic engineering.',
      keyFigures: [
        { name: 'James Watson and Francis Crick', role: 'Discoverers of the structure of DNA' },
        { name: 'Francis Collins', role: 'Leader of the international project' }
      ],
      fact: 'If the genome sequence were written in a single line of text, it would stretch for thousands of kilometers.',
      location: 'International project (USA, UK, Japan, France, Germany, China)',
      quote: {
        text: 'The genome is a book, but written in an unknown language. Now we are learning to read it.',
        author: 'Francis Collins',
        context: 'On the significance of deciphering the genome'
      },
      relatedEventIds: ['dna-double-helix-discovery', 'discovery-of-penicillin']
    },

    'smartphone-mobile-internet': {
      deepDive: [
        { title: `2007: The iPhone Revolution`, content: `On January 9, 2007 Steve Jobs presented the iPhone: "the first phone in the world to advance a multi-touch interface... in your pocket." Not a "phone with internet" but a "device for life": iPod + phone + internet communicator in one. Touchscreen, iOS (2008 — App Store), "one button" — the "revolution" of the interface (capacitive sensor — "multi-touch", "pinch").

Sales: 6 million in the first year, the "iPhone effect" — competition (Android — Google, 2008 — an "open" OS), "smartphonization" — 1 billion sold (2012), 5 billion users (2025). The "smartphone" — "the internet in your pocket": mobile internet (3G 2000s, 4G 2010s, 5G 2019+), the "mobile revolution" — "the whole civilization in the palm of your hand": communication, camera (photography — "Instagram"), navigation (GPS), payments (Apple Pay), applications (millions), "mobile" economy and culture. The "first mobile phone" — Motorola (1973, Martin Cooper), "Nokia" (1990s–2000s — "indestructible"), "smartphone" — "BlackBerry" (2000s — "keys", business), "iPhone" — "post-PC" — "the era after the computer".` },
        { title: `The Mobile Revolution and Ecosystems`, content: `Mobile internet changed everything: "ecosystems" — iOS (App Store — 2.5 million apps), Android (Google Play — 3.5 million), "app stores" — the "gig economy" (Uber 2009, Airbnb 2008 — the "sharing economy"), "social networks" (Facebook — 2004/mobile 2009, Instagram 2010 — "photos", WhatsApp 2009, TikTok 2016 — "video", "messengers" — "replacing SMS"), "platforms" (Amazon, Google, Alibaba — "mobile commerce"), "contactless payments" (NFC), the "internet of things" (IoT — the "smart home" — device connectivity), "digital" services (banking, government services — the "e-state"), "health" (fitness trackers, telemedicine), "education" (mobile), "work" (remote work, "gigs" — apps).

Global reach: "mobile" internet — "the most widespread": more people have a phone than electricity (2019) — "Africa is mobile" (M-Pesa — money via SMS — Kenya, 2007), "India is mobile" (Jio — 2016 — "free" data — 400 million), "China" (WeChat — a "super-app" — 1.3 billion), the "digital divide" ("offline" — 2.6 billion — "unconnected"), "digital addiction" ("nomophobia" — "the fear of being without a phone", "screen time" — "digital detox"), "privacy" (data, "tracking"), "cybersecurity" (attacks), "ecology" (electronic waste).` },
        { title: `The Impact on Society`, content: `The smartphone — "the greatest tool" and "the greatest challenge": "information" — "all the news in your pocket" (disinformation, "fakes", "filter bubbles" — echo chambers), "communication" (messengers replaced calls, "asynchrony"), "relationships" (social networks — "likes", "loneliness" — studies, "FOMO syndrome" — "the fear of missing out"), "psyche" (addiction — "dopamine" — "scrolling"), "attention" (fragmentation — "short" memory), "children" (screen time — the "mobile nanny", "mental health" — debates), "privacy" (surveillance — "the mobile footprint" — "Big Brother"), "power" (platforms — "digital giants" — "data is the new oil" — monopolies, regulation — DSA 2022, "antitrust").

Positive: "freedom" (information, expression — the "Arab Spring" 2011 — "mobile revolution" — Orwell — "1984" versus "the phone"), "inclusion" (banking for the "unbanked", education, medicine — "for all"), "democratization" (cameras — "evidence", "BLM", "citizen journalism"), "productivity" (tools), "creativity" (content creation). The paradox: "in your pocket — the whole world" — but "the world in your pocket" — and "the world in addictions": the "smartphone civilization" — "pros and cons" — "management" (digital hygiene, "screen" limits, "digital well-being").` },
        { title: `The Legacy and the Future`, content: `The smartphone — the "icon of the 21st century": "the internet in your pocket" — "the fastest" technological breakthrough in history (10 years — from the iPhone to 3 billion users), "post-PC" — the "mobile world" — the "digital era" (2020s — "everything digital"), the "platform economy" (Apple, Google, Meta, Amazon — "Big Tech" — "trillions"), the "mobile society" (communication, work, culture — "everything in apps").

Future: "the next generation" (smartphones — "foldables", "AI assistants" — "smartphone → AI device" (Apple Intelligence, Gemini — 2024+), "AR glasses" (Apple Vision Pro 2024, Meta Ray-Ban), "brain-computer interfaces" (Neuralink — "thinking"), "6G", "satellite internet" (Starlink — "a smartphone without a tower" — Direct-to-Cell), "the screen" — "is disappearing" (voice, gestures), "AI agents" (autonomous assistants), "digital sovereignty" (regulation), "ethics" (addiction — "attention design" — "choice"). Lesson: the smartphone is a "mirror" — "technology is neutral, its use is not" — a "tool" (freedom, connection, knowledge) and a "weapon" (addiction, surveillance, disinformation) — "the choice is ours": "to use, not to be ruled by it" — "digital awareness" — "balance" — "technology for people."` }
      ],
      year: 2007,
      yearDisplay: '2007 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'Smartphones and the Mobile Internet Revolution',
      category: 'Science & Technology',
      description: 'The release of a touchscreen smartphone with applications and an app store (2007–2008) launched the era of the mobile internet. A computer with internet, camera and navigation in your pocket changed communications, commerce, media and the everyday life of billions of people.',
      background: 'Mobile phones and PDAs existed before, but a cumbersome interface limited them. Fast 3G mobile networks and touchscreens made a full-fledged internet in your pocket possible.',
      narrative: 'An intuitive touch interface with multi-touch gestures and an open application platform created a new ecosystem. By the 2020s more than 6 billion people used smartphones — more than any other technology in history.',
      chronology: [
        { time: '2007', detail: 'The first touchscreen smartphone and the year of mass adoption of the mobile internet.' },
        { time: '2008', detail: 'The emergence of app stores and the spread of smartphones.' },
        { time: '2010s', detail: 'The revolution of messengers, social networks, mobile payments and navigation.' },
        { time: '2020s', detail: 'Smartphones as the main tool for accessing AI services.' }
      ],
      consequences: 'The mobile internet democratized access to information, created the digital economy and new social practices, but also gave rise to problems of addiction and privacy.',
      keyFigures: [
        { name: 'Steve Jobs', role: 'Leader of the company that released the first touchscreen smartphone' },
        { name: 'Tim Berners-Lee', role: 'Creator of the World Wide Web' }
      ],
      fact: 'Today most people go online for the first time through a smartphone rather than a computer.',
      location: 'The global world',
      archaeology: 'The first smartphone prototype with a touchscreen (1993, IBM Simon) is exhibited in technology museums.',
      quote: {
        text: 'People are our capital. Everything else is merely a tool.',
        author: 'Steve Jobs',
        context: 'On the philosophy of creating consumer technology'
      },
      relatedEventIds: ['arpanet-internet-birth', 'human-genome-project']
    },

    'covid-19-pandemic': {
      deepDive: [
        { title: `COVID-19: The Pandemic of the Century`, content: `COVID-19 (the coronavirus SARS-CoV-2) — a pandemic that began in Wuhan (China) in December 2019 (the first cases — a seafood market, but "patient zero" was not established — a "zoonotic" origin — bats, "lab leak" hypotheses — 2021 — disputes, the WHO — "not established"). On March 11, 2020 the WHO declared a pandemic (after the "public health emergency" of January 30). Scale: 777 million cases (2025), 7 million deaths (officially; estimates — 15–20 million — "excess mortality" — 2–3 times higher) — "the greatest pandemic since the Spanish flu of 1918" (50 million).

Spread: "globalization" — airplanes (China → Europe → the USA → the world in weeks), "superspreaders" (events — churches, stadiums, cruises), "variants" (Alpha, Beta, Gamma, Delta — 2021, Omicron — November 2021 — a "wave"). Response: "lockdowns" ("stay home" — closed borders), "masks", "social distancing", "quarantines" — "the first global" attempt to stop it. The price: the economy (recession — the "Great Lockdown" — GDP −3.1% in 2020 — the largest downturn since the 1930s), "poverty" (100+ million returned), "education" (1.6 billion children — closed schools), "social" (isolation, "ZOOM" — remote work, "burnout"), "health" (overburdened hospitals, postponed operations).` },
        { title: `Science and Vaccines: The Miracle of 2020`, content: `The scientific breakthrough: identification of the virus (genome published January 10–11, 2020 — Chinese scientists), diagnostics (PCR — the "gold standard", antigens), treatment (corticosteroids — dexamethasone — "saves lives" — RECOVERY — 2020, oxygen, ventilators, remdesivir — limited, antibodies), vaccines — "unprecedentedly fast": mRNA (Pfizer-BioNTech, Moderna — approved December 2020 — 10 months instead of 5–10 years — a "miracle of science", preceded by 30 years of mRNA research — Karikó, Weissman — Nobel 2023), vector (AstraZeneca, Sputnik V — Russia — 2020, Johnson & Johnson), inactivated (Sinovac, Sinopharm — China).

Vaccination: "the campaign of the century" — 13 billion doses (2023), "boosters", "variant" (updated — 2022–23), "equity" — "COVAX" (2020 — "vaccines for all" — 2 billion doses — but the "digital divide" — Africa — 4% vaccinated in 2021 versus 70% in the West — "vaccine nationalism"), "distrust" ("anti-vaxxers" — myths, "freedom of choice", disputes over "coercion" — "certificates"), "effectiveness" — 20 million lives saved (estimates), "therapy" — "Paxlovid" (2021 — an antiviral). Lesson: "science is fast" — "mobilization" — "global cooperation" (GISAID — open genomes) versus "national interests".` },
        { title: `Social and Political Consequences`, content: `Society: "long COVID" (10–30% of those infected — fatigue, brain — a "syndrome" — a chronic disease), "mental health" (depression, anxiety — +25–30%), "inequality" (the poor suffered more, the "digital divide" — online learning, "services"), "isolation" (loneliness), "gender" (domestic violence, "unpaid work"), "migration" (closed borders), "demographics" (mortality — "excess", "weddings/birth rates" — "COVID babies" — no, a decline), "culture" (online art, the "ZOOM era").

Politics: "pandemics" and "the state" (powers — "emergency", "curfews"), "science communication" (disinformation — the "infodemic" — the WHO, "fakes" — "freedom of speech" versus "responsibility"), "global governance" (the WHO — reform, the "Pandemic Treaty" — 2021+ — disputes), "geopolitics" (China — "to blame?", "vaccine diplomacy", the USA — "America first"? Trump — exit from the WHO 2020/return), "trust" (in authorities, in science — an "epistemic crisis"), "freedom" (protests "against lockdowns", "anti-maskers", "certificates" — "freedom versus safety"). Lesson: "health is a global public good", "preparedness" (shortage — "rebuild"), "cooperation or chaos" — "the pandemic is a stress test" for the world.` },
        { title: `The Legacy of COVID-19`, content: `The legacy: the "post-pandemic" world — "hybrid" (remote work — the "new standard", online — education, medicine — telemedicine — growth), the "mRNA platform" (vaccines — cancer — 2024+, flu, other diseases — a "revolution"), "public health" (strengthening, "surveillance" — "genomic surveillance"), "science" ("open science" — preprints — bioRxiv/medRxiv — "acceleration"), "economy" (inflation, "supply chain restructuring", "national" security), "psychology" (pandemic trauma, "new norms"), "memory" ("memorials", "medicine" — "doctors as heroes"), "preparedness" (the "Pandemic Treaty" — negotiations 2024+, the "Global Center" — "preventing the next one" — "Disease X" — preparation).

Lessons: "the pandemic is not the last" (zoonoses — "One Health" — the link between animals/people/environment), "speed is life" (each day — millions), "science is the countermeasure" (vaccines — a "miracle" — "evidence-based medicine"), "trust" — "the most valuable resource" (disinformation kills), "solidarity" ("vaccines for all" — global justice), "resilience" (societies, systems, people — "adaptation"), "ecology" (zoonoses — environmental change, wildlife trade), "balance" (freedom — safety — "smart" measures). COVID-19 — an "existential lesson": the "small" — a virus — "stopped the world"; "humanity is interconnected"; "health is the foundation of everything"; "we are vulnerable — and we are strong" (science, solidarity, adaptation) — "do not forget" — "prepare" — "not only for the next virus, but for any global challenge."` }
      ],
      year: 2020,
      yearDisplay: '2019–2023 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The COVID-19 Pandemic',
      category: 'Science & Technology',
      description: 'The coronavirus SARS-CoV-2, first identified in Wuhan (China) in late 2019, caused the first global pandemic in a century. More than 700 million infections and millions of deaths, an unprecedented lockdown of the world economy and the creation of effective mRNA vaccines in record time.',
      background: 'A zoonotic virus crossed to humans at a seafood market. The growth of air travel ensured its lightning-fast spread across continents.',
      narrative: 'In March 2020 the WHO declared a pandemic; countries closed borders, introduced quarantines and mask mandates. Scientists created vaccines on the new mRNA technology in record time, but the virus kept spawning new variants.',
      chronology: [
        { time: 'December 2019', detail: 'The first cases of pneumonia of unknown origin in Wuhan.' },
        { time: '11 March 2020', detail: 'The WHO declares a pandemic.' },
        { time: 'December 2020', detail: 'The start of mass vaccination with mRNA vaccines.' },
        { time: '2023', detail: 'The lifting of the public health emergency.' }
      ],
      consequences: 'The pandemic accelerated digitalization (remote work, telemedicine), restructured logistics and the economy, and left a legacy in the form of the mRNA platform for future vaccines.',
      keyFigures: [
        { name: 'Doctors and scientists of the world', role: 'Creators of vaccines and fighters against the pandemic' },
        { name: 'The WHO and national health systems', role: 'Coordinators of the global response' }
      ],
      fact: 'mRNA vaccines were developed and approved in less than a year — the fastest creation of vaccines in history.',
      location: 'Wuhan, China → the whole world',
      quote: {
        text: 'Pandemics remind us that health is not merely the absence of disease, but a common good of humanity.',
        author: 'Tedros Adhanom Ghebreyesus',
        context: 'Director-General of the WHO'
      },
      relatedEventIds: ['black-death-pandemic', 'discovery-of-penicillin']
    },

    'transistor-invention': {
      deepDive: [
        { title: `1947: The Invention That Changed the World`, content: `On December 23, 1947 in the laboratories of Bell Telephone (USA) John Bardeen, Walter Brattain and William Shockley demonstrated the first working transistor — a point-contact amplifier on germanium. The transistor — a semiconductor device, an amplifier and switch of electrical signals: a "replacement" for vacuum tubes, the "miniaturization" of electronics. Nobel Prize in Physics 1956 — "for research on semiconductors and the discovery of the transistor effect".

Background: vacuum tubes (1904 — Fleming's diode, 1906 — de Forest's triode) — "vacuum" — large, fragile, hot; the "brains" of the first computers (ENIAC 1946 — 17 thousand tubes — 27 tons). Semiconductors (germanium, silicon), "crystal detectors" (radio 1900s), Shockley — the "field effect" (the idea of 1945). "The invention of the century" — "the replacement of tubes": small size, low power consumption, reliability, cheapness — the "revolution of electronics."` },
        { title: `The Silicon Era and Microchips`, content: `Development: the silicon transistor (1954 — TI — industrial), the "alloy" and "planar" (1959 — Jean Hoerni — Fairchild — the "planar" process — the basis of integrated circuits), the integrated circuit ("microchip" — Jack Kilby, TI — 1958 — Nobel 2000 — "for the invention of the integrated circuit"; Robert Noyce — Fairchild — 1959 — patent; the "Valley" — Silicon Valley), "Moore" (Gordon Moore — 1965 — "Moore's law" — the doubling of the number of transistors every two years — an "empirical" law — until ~the 2020s).

The microprocessor (Intel 4004 — 1971 — 2,300 transistors), "chips" (billions of transistors — Apple A17 — 2023 — 19 billion), "miniaturization" — 7 nm → 3 nm (2022), "TSMC" (Taiwan — fabs), "ASML" (lithography — EUV), "Nvidia" (GPU — AI), "packaging" (chiplets), "photonics". Electronics — from the transistor: radio receivers ("transistor" 1950s — portable), televisions, calculators, watches, cars, household appliances, medical devices (pacemakers), "implants", "military" electronics (missile defense, guidance), "space" (satellites, probes — "Voyager"), "computers" (mainframes, PCs, laptops, smartphones, supercomputers, quantum (experimental)), "the internet" (servers — "data centers").` },
        { title: `The Digital Revolution`, content: `The transistor — the "heart of the digital revolution": the "digital world" — "ones and zeros" — "logic elements" (transistors — gates), "processing" (computers), "storage" (memory — RAM, flash), "communication" (telecommunications — fiber optics, cellular — "smartphones"), "sensors" (cameras — CCD/CMOS), "software" (operating systems, applications, "code"), "artificial intelligence" (neural networks — "learning" — graphics processors — GPU, TPU), "the cloud" (data centers — millions of processors), "the internet of things" (IoT — "smart" devices — billions), "bitcoin" (mining — transistors), the "digital economy" ("platforms", "Big Tech" — Google, Apple, Microsoft, Amazon, Nvidia — "trillion-dollar").

Eras: "mainframes" (1950s–60s), "minicomputers" (1960s–70s), "PCs" (mid-1970s — Apple, IBM 1981, "Windows"), "internet" (1990s), "mobile" (2000s — smartphones), "AI" (2010s–20s — deep learning — ChatGPT 2022). "Moore's law" — "exponential" progress — "silicon" — the "material of the century": "microchips" — "global supply chains" (Taiwan, South Korea — "chips are geopolitics" — the "CHIPS Act" 2022 — the USA, "semiconductor" sovereignty), the "silicon economy" — "currency" (Nvidia $3 trillion — 2024).` },
        { title: `The Legacy of the Transistor`, content: `The transistor — "the greatest invention of the 20th century" (a contest with the atom and the internet — but the "foundation" of the digital world): "miniaturization" (from the 20-ton ENIAC to the smartphone — billions of times "more powerful"), "civilization" — the "information age" (computers, the internet, AI), "the economy" (electronics — ~5% of world GDP — "semiconductors" — a "strategic resource"), "science" (the physics of semiconductors — quantum mechanics — the "zone" — "applied" physics), "medicine" (electronic implants, "wearables" — insulin pumps, cochlear implants — "miracles"), "communication" ("the whole planet is connected").

Memory: Bell Labs — a "museum", "Transistor Day" (December 23), the "Nobel laureates" (Bardeen, Brattain, Shockley, Kilby), "Shockley" — "Silicon Valley" (his "Traitorous Eight" — the foundation of Intel/AMD — "traitors" 1957), "documents" ("History" — "IEEE" — a monument). Lessons: "discovery is a team effort" (Bell — R&D), "application" (the transistor — 10 years before the "revolution" — "patience"), "chains" (science → technology → product → civilization), "scale" ("exponential" — "Moore's law" — a limit — "silicon" → "post-silicon" — graphene, photonics, quantum), "responsibility" (technology — "dual use" — electronics and weapons, privacy). The transistor — the "universal building block": the entire digital world is built from it — "without it there would be no" internet, smartphones, or AI. The "little amplifier" from Bell Labs changed humanity more than many wars.` }
      ],
      year: 1947,
      yearDisplay: '23 December 1947 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Transistor: The Birth of the Electronic Era',
      category: 'Science & Technology',
      description: 'In the Bell Laboratories William Shockley, John Bardeen and Walter Brattain created the first working transistor — a semiconductor amplifier that replaced fragile and energy-hungry vacuum tubes. The transistor became the "building block" of all modern electronics: from computers and phones to satellites.',
      background: 'The radar of World War II demanded small and reliable amplifiers. Semiconductors (germanium, silicon) made it possible to control current without vacuum tubes.',
      narrative: 'The team led by Shockley created the point-contact transistor. For the invention that revolutionized electronics, the scientists received the Nobel Prize in 1956.',
      chronology: [
        { time: '23 December 1947', detail: 'Demonstration of the first working transistor.' },
        { time: '1956', detail: 'Nobel Prize for the invention of the transistor.' },
        { time: '1959', detail: 'Creation of the integrated circuit (microchip).' },
        { time: '1971', detail: 'The first microprocessor on a single chip.' }
      ],
      consequences: 'The transistor and microchips launched the computer, telecommunications and digital revolutions: without them spaceflight, the internet and smartphones are impossible.',
      keyFigures: [
        { name: 'William Shockley', role: 'Head of the group, "father of the transistor"' },
        { name: 'John Bardeen and Walter Brattain', role: 'Creators of the first transistor' }
      ],
      fact: 'Moore\'s law (1965): the number of transistors on a microchip roughly doubles every two years — and it held for half a century.',
      location: 'Bell Laboratories, New Jersey, USA',
      archaeology: 'The first transistor is kept in the Computer History Museum in Mountain View.',
      triviaQuiz: {
        question: 'What did the transistor replace in electronics?',
        options: ['Incandescent light bulbs', 'Vacuum tubes', 'Internal combustion engines', 'Steam engines'],
        correctIndex: 1,
        explanation: 'The transistor replaced bulky and energy-hungry vacuum tubes.'
      },
      relatedEventIds: ['arpanet-internet-birth', 'atomic-age-un-foundation']
    },

    'india-independence': {
      deepDive: [
        { title: `15 August 1947: Independence`, content: `On August 15, 1947 at 00:00 (Indian time — the "midnight hour" — Jawaharlal Nehru: "At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom") India proclaimed its independence from the British Empire. In Delhi — the raising of the tricolor, "the tryst" — "freedom" — "the largest" decolonization in the world (the subcontinent — 400+ million).

Against it — the "Partition" (the "Mountbatten Plan" — June 1947): the Indian subcontinent was divided into India (a secular republic) and Pakistan (Muslim — East/West). The "radio partition": August 14–15 — "India" and "Pakistan" (Pakistan — August 14). The borders (Radcliffe — two weeks — "ignorance"), "migration" — 15–20 million displaced persons, "pogroms" (up to 1–2 million dead — "the greatest tragedy"), "Kashmir" — a conflict (since 1947 — to this day). The last viceroy — Mountbatten (a deadline — "hurry"), the "Indian Independence Act" (July 1947 — the British Parliament).` },
        { title: `The Struggle for Freedom: Gandhi and the Movement`, content: `The road to independence — a century of struggle: the "Sepoy Rebellion" (1857 — the first war of independence), the "Indian National Congress" (1885), "Tilak" ("swaraj" — self-rule — 1906), "Gandhi" (Mahatma — "great soul" — returned from South Africa in 1915) — "satyagraha" (nonviolent resistance), "khadi" (clothing from one's own spun yarn — 1920), "boycott" (of British goods), the "Salt March" (1930 — 400 km — "salt" — a symbol), "Jallianwala Bagh" (1919 — a massacre), "Quit India" (1942 — "leave India"), the "Indian National Army" (Subhas Chandra Bose — 1943), "Nehru" (socialism, secularism), "Jinnah" (the Muslim League — "two nations" — 1940), "World War II" (India — 2.5 million soldiers — the price), "economic" (Britain — "exploitation" — "drain"), "international" (the UN — "decolonization" — the "Atlantic Charter" 1941 — "self-determination").

Gandhi: "nonviolence" — "the weapon of the strong" — "influence" (on Mandela, King), "sacrifice" — "fasting" (hunger strikes), "secularism" (the unity of Hindus and Muslims), "harijans" (the untouchables — "children of God"), assassinated on January 30, 1948 (Nathuram Godse — a Hindu nationalist — "the insult" — "the partition" — "the tragedy"). The paradox: Gandhi was against the "partition" — but the partition happened; "nonviolence" — "defeated" an empire — a "symbol" of the 20th century.` },
        { title: `Nehru and Nation-Building`, content: `Jawaharlal Nehru — the first prime minister (1947–1964): "construction" — the constitution (January 26, 1950 — "republic" — "the largest democracy" — "B. R. Ambedkar" — "father of the constitution" — the abolition of untouchability), a "secular" state, "democracy" (universal suffrage — 1951–52 — "the first"), a "planned economy" ("five-year plans" — 1951), "industrialization" ("steel" — Bhilai, TATA), "science" (the IITs — institutes, "space" — ISRO — 1969), "non-alignment" (the Cold War — the "Third World" — Bandung 1955), "socialism" (a "mixed economy" — the "License Raj" — bureaucracy), "peace" (peaceful — "Panchsheel" — 1954 — with China), "secular nationalism" ("Indian" identity — "unity in diversity").

Problems: poverty (an agrarian country), the "Green Revolution" (1960s — food), "demographics" (growth), "Hindu-Muslim" conflicts, "languages" (Hindi versus English — the "three-language" formula), "caste" (politics — reservations), "Indo-Pakistani wars" (1947–48, 1965, 1971 — Bangladesh), "China" (1962 — war — defeat), "Punjab" (Sikh separatism — "Operation Blue Star" — 1984 — the assassination of Indira Gandhi). The irony: "Nehru" — a "dynasty" (Indira, Rajiv, Sonia, Rahul — the "dynasty" — "criticism"), the "national project" — "against" tradition (caste, religion) — "unfinished."` },
        { title: `Legacy and Modernity`, content: `India — "the world's largest democracy" (1.4 billion — 2023 — overtook China — "population"), an "economic giant" (the 5th largest economy in the world, growth — the "Indian miracle" — IT (Bangalore — "India's Silicon Valley" — TCS, Infosys, Wipro), "Digital India" (UPI — payments — "digital" records), "space" (Chandrayaan-3 — 2023 — a lunar landing — the 4th country), the "Global South" (a leader of the "developing"), "soft power" (Bollywood, yoga, cuisine, a diaspora of 30 million). Problems: inequality (caste, "wealth" — 1% — 40%), poverty (modernization — "great contrasts"), religion (populism — "Hindu nationalism" — Modi — the BJP — 2014+), "democracy" (debates — "erosion" — institutions), "borders" (Kashmir — 2019 — status revoked), "China" (Ladakh — 2020 — clashes), "ecology" (pollution — "Delhi smog", water).

Memory: "Independence Day" (August 15), "Republic Day" (January 26), the "Gandhi Museum" ("Gandhi Smriti"), "Nehru's house" ("Teen Murti"), the "India Gate", "Amrit Mahotsav" (75 years — 2022). Lessons: "nonviolence" — a "model" (decolonization without war — a "moral victory"), "democracy" — "is possible in diversity" (1.4 billion, 22 languages, 3 religions), "secularism" — a "challenge" (balance), "independence" — a "beginning", not an "end" (nation-building — a "long march"), "partition" — a "tragedy" (memory — "partition" — "international consequences" — Kashmir). India — "the largest experiment in democracy": "an awakening to life and freedom" (Nehru) — "history in motion" — "the future" — "a great power of the 21st century" — "democracy, development, diversity."` }
      ],
      year: 1947,
      yearDisplay: '15 August 1947 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Independence of India and the Partition of the British Empire',
      category: 'Politics & Wars',
      description: 'India gained independence from Britain after almost two centuries of colonial rule. The leader of the resistance movement, Mahatma Gandhi, achieved this through nonviolent means. On the same day British power divided Hindustan into India and Pakistan, triggering one of the largest migrations in history.',
      background: 'The Indian National Congress and Gandhi\'s "Satyagraha" movement (nonviolent resistance) had fought for self-rule for decades. World War II exhausted the British Empire.',
      narrative: 'In August 1947 Lord Mountbatten proclaimed independence. The partition along religious lines caused chaos: up to 15 million people crossed the new borders, and hundreds of thousands died in clashes between communities.',
      chronology: [
        { time: '1885', detail: 'The founding of the Indian National Congress.' },
        { time: '1920s–1940s', detail: 'Gandhi\'s campaigns of nonviolent resistance.' },
        { time: '15 August 1947', detail: 'Proclamation of the independence of India and Pakistan.' },
        { time: '1948', detail: 'The assassination of Gandhi.' },
        { time: '1950', detail: 'The constitution of the Republic of India takes effect.' }
      ],
      consequences: 'The era of decolonization began: following India, dozens of countries in Asia and Africa gained independence. India became the world\'s largest democracy.',
      keyFigures: [
        { name: 'Mahatma Gandhi', role: 'Leader of nonviolent resistance, "father of the nation"' },
        { name: 'Jawaharlal Nehru', role: 'First prime minister of India' },
        { name: 'Muhammad Ali Jinnah', role: 'Founder of Pakistan' }
      ],
      fact: 'India became independent at midnight on August 15, 1947; Nehru delivered his famous "Tryst with Destiny" speech.',
      location: 'India and Pakistan (Hindustan)',
      quote: {
        text: 'At the stroke of the midnight hour, when the world sleeps, India will awake to life and freedom.',
        author: 'Jawaharlal Nehru',
        context: 'The "Tryst with Destiny" speech, August 14, 1947'
      },
      relatedEventIds: ['world-war-two-victory', 'chinese-revolution-1949']
    },

    'chinese-revolution-1949': {
      deepDive: [
        { title: `October 1, 1949: The PRC Is Proclaimed`, content: `On October 1, 1949 on Tiananmen Square in Beijing Mao Zedong proclaimed the People's Republic of China: "The Chinese people have stood up!" ("中国人民从此站起来了" — "From now on the Chinese people have stood up!"). The civil war (1945–1949) ended: the communists (the CCP — Mao, Zhou Enlai, Zhu De) defeated the Kuomintang (the KMT — Chiang Kai-shek), who fled to Taiwan (1949).

Chronology: the "millennia-old empire" → the fall of the Qing dynasty (1911–12 — the Xinhai Revolution), the "warlord era" (1916–28), the "Kuomintang" (Sun Yat-sen — the "Three Principles of the People" — nationalism, democracy, people's livelihood), the CCP (founded 1921 — Shanghai), the "Northern Expedition" (1926–28 — Chiang Kai-shek), the "civil war" (1927–37), the "Long March" (1934–35 — 8–12 thousand km — the "survival" of the CCP), the "War of Resistance against Japan" (1937–45 — 20 million victims), the "civil war" (1945–49 — Liaoshen, Huaihai, Pingjin — the "three great campaigns"). "Liberation" (the communist interpretation) versus "conquest" (the Kuomintang interpretation).` },
        { title: `The New Chinese Power: Mao and the CCP`, content: `The CCP — a "party-state": "Marxism-Leninism" → "Maoism" ("Mao Zedong Thought" — a "peasant" revolution, "people's war", "contradictions" — the "New Democratic" stage), the "five principles" (state-building), the "united front" (cooperation with the KMT until 1949), "land reform" (1950–53 — "agrarian" — millions of peasants — redistribution, "struggle against landlords" — hundreds of thousands of victims), the "struggle against "enemies"" ("counter-revolutionaries" — repressions 1950–53 — up to 2 million), the "Korean War" (1950–53 — "Chinese volunteers" — "standing up to the USA"), "socialist construction": nationalization, the "First Five-Year Plan" (1953–57 — Soviet aid — steel, machines), the "Hundred Flowers" (1957 — "let a hundred flowers bloom" — then the "Anti-Rightist Campaign"), the "Great Leap Forward" (1958–61 — "communes", "backyard furnaces" — "overtake" — famine (up to 45 million)), the "Cultural Revolution" (1966–76 — "Mao" — "the great proletariat" — the "Red Guards" — "anti-revolutionaries" — chaos, repression (millions)), "Mao" — a "cult" (the Chairman — "forever"), "nuclear weapons" (1964), "the first satellite" (1970), "the UN" (1971 — a Security Council member).` },
        { title: `Deng Xiaoping and the Reforms (1978–1997)`, content: `After Mao's death (1976) — the "arrest of the Gang of Four" (1976), Deng Xiaoping (returned 1977) — "reform and opening up" (1978 — the "Third Plenum" — "practice is the criterion of truth"): "socialism with Chinese characteristics" — a "socialist market economy" — "development is the only hard truth" — "it doesn't matter whether a cat is black or white, as long as it catches mice." Decollectivization ("the household responsibility system" — 1978–84 — agriculture — growth), "Special Economic Zones" (Shenzhen 1980 — foreign capital), "openness" (trade, investment), "reforms of state enterprises", "growth" (double-digit — the "Chinese miracle" — GDP ×30 in 40 years), "modernization" (the "Four Modernizations" — industry, agriculture, science, defense).

The price: inequality (coastal versus inland), corruption, migration (250 million "rural" workers), ecology, "political" rigidity (Tiananmen June 4, 1989 — "the events" — the suppression of protests — "the square" — "memory" — a taboo), "democracy" — "Chinese characteristics" (the one-party system), "Hong Kong" (the return 1997 — "one country, two systems"), "Taiwan" (status — "One China"), "Deng" — the "architect of the reforms" — died 1997. The result: the "Chinese economic miracle" — "the largest growth in history" (600 million lifted out of poverty) — the "great rejuvenation" (the Chinese Dream — Xi Jinping — 2012+).` },
        { title: `China in the 21st Century`, content: `The PRC — the "world's second-largest economy" (2010 — overtook Japan; GDP ~$18 trillion — 2024), the "world's factory" (25% of world manufacturing), a "trade giant" (the "Belt and Road" initiative — 2013 — infrastructure diplomacy), "technology" (Huawei, TikTok, Alibaba, Tencent, BYD — electric vehicles, "high-speed trains", "space" (Tiangong — a station, Chang'e — the Moon, Mars — "Tianwen-1" 2021)), "semiconductors" (a challenge — "chips" — US sanctions), "AI" (DeepSeek, Baidu — "global competition"), "demographics" (declining birth rate, aging), "ecology" (climate — "carbon neutrality" — 2060), "geopolitics" (a "new era" — a "great power" — "the revolution" (Xi — the "Chinese Dream" — a "decisive" role)), the "South China Sea", "Taiwan" (tension), "competition with the USA" (the trade war 2018+, technological rivalry, a "new bipolar" world — debates), "domestic" (governance, "social credit" (experiments), "rights" — disputes, "Xinjiang" — criticized).

The legacy: the "Chinese revolution" — "transformed" China: from the "sick man of Asia" (the 19th century — humiliations — the "Century of Humiliation" — 1839–1949) to a "world power" — "rejuvenation" (Xi: "do not forget the original aspirations"), a "model" (development without democracy — the "Beijing Consensus" — debates), "influence" (decolonization, the "Third World" — "countries" — development), "memory" (the memory of the revolution — museums, "CPC Founding Day" July 1, "National Day" October 1). Lessons: "revolution is a turning point" (the change of a nation's fate), "development" — "the most important thing" (Deng: "development is the absolute principle"), "pragmatism" (ideology + economy), "the state" (power — the "Middle Kingdom" — a "great power"), "disputes" (achievements versus the price — "democracy" versus "efficiency"). China — "the largest" transformation of the 20th–21st centuries: the 1949 "revolution" — the "beginning" of the path China still follows — "socialism with Chinese characteristics" — "national rejuvenation" — a "global" role.` }
      ],
      year: 1949,
      yearDisplay: '1 October 1949 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Chinese Revolution and the Founding of the PRC',
      category: 'Politics & Wars',
      description: 'On October 1, 1949 Mao Zedong proclaimed the creation of the People\'s Republic of China on Tiananmen Square. The communist victory in the civil war over Chiang Kai-shek\'s Kuomintang ended China\'s "century of humiliation" and gave rise to the third-largest power in the world.',
      background: 'After the collapse of the Qing empire (1911), China descended into the chaos of warlords, Japanese occupation (1937–1945) and civil war between communists and the Kuomintang.',
      narrative: 'Mao\'s communist army, relying on the peasantry, took Beijing and Shanghai in 1949. Chiang Kai-shek fled to Taiwan. The proclamation of the PRC launched radical transformations: agrarian reform, nationalization and industrialization.',
      chronology: [
        { time: '1921', detail: 'The founding of the Communist Party of China.' },
        { time: '1934–1935', detail: 'The Long March of Mao\'s Red Army.' },
        { time: '1 October 1949', detail: 'Proclamation of the PRC at Tiananmen.' },
        { time: '1978', detail: 'The start of Deng Xiaoping\'s reforms and opening to the world.' }
      ],
      consequences: 'The PRC went from a poor agrarian country to the world\'s second-largest economy, changing the balance of power in global politics.',
      keyFigures: [
        { name: 'Mao Zedong', role: 'Chairman of the CCP, founder of the PRC' },
        { name: 'Chiang Kai-shek', role: 'Leader of the Kuomintang, president of the Republic of China on Taiwan' },
        { name: 'Deng Xiaoping', role: 'Reformer who opened China to the world' }
      ],
      fact: 'The Chinese civil war is formally unfinished: Taiwan still maintains a separate state today.',
      location: 'Beijing, China',
      quote: {
        text: 'The Chinese people have stood up!',
        author: 'Mao Zedong',
        context: 'The proclamation of the PRC on Tiananmen Square'
      },
      relatedEventIds: ['india-independence', 'dissolution-of-ussr']
    },

    'paris-agreement-climate': {
      deepDive: [
        { title: `December 12, 2015: The Paris Agreement`, content: `On December 12, 2015 at the UN climate conference (COP21, Paris) 196 countries adopted the Paris Agreement — the first comprehensive international treaty on climate (entered into force November 4, 2016 — 191 countries + the EU). Goal: to "hold the increase in global temperature well below 2 °C above pre-industrial levels" and "pursue efforts to limit the increase to 1.5 °C".

Context: "global warming" — "greenhouse gases" (CO₂, methane — "the burning of fossil fuels"), "science" (the IPCC — the "Intergovernmental Panel" — 1988, the "climate consensus" — 97% of scientists), the "Kyoto Protocol" (1997 — a "failure" — commitments only for developed countries), the "industrial revolution" — "anthropogenic" climate change (since 1850 — +1.2 °C — 2024). The lesson of "failures": instead of "top-down" (commitments) — "bottom-up" (voluntary national contributions — "NDC" — "Nationally Determined Contributions"), "five years" (a review every 5 years), "transparency" (reporting), "financing" ($100 billion per year for developing countries — "climate justice"), "ambition" — "ratcheting up" — "review".` },
        { title: `Climate Science: Facts and Projections`, content: `Climatology: the "greenhouse effect" (natural — +33 °C — "without it life would be impossible"), the "anthropogenic" intensification (CO₂ — 280 ppm (1850) → 425 ppm (2024) — "unprecedented in 800,000 years"), "sources" (coal, oil, gas — ~37 billion tons of CO₂/year; land use — forests, livestock), "consequences" (temperature +1.2 °C, "seas" (rising levels — 20 cm over a century — accelerating), "glaciers" (melting — the Alps, Greenland), "extremes" (heat, droughts, floods, hurricanes — "intensification"), "the ocean" (acidity — corals), "tipping points" (taiga, permafrost, the Amazon — "irreversibility"), "impacts" (famine, migration, conflict — "climate refugees" — 200+ million by 2050 — projections), "projections" (the IPCC: 1.5 °C — 2030–35 (likely), 2–4 °C — by 2100 under "business as usual" — a "catastrophic" scenario — versus "limitation" — "transition").

Skepticism: "climate skeptics" (denial — "natural cycles", "a conspiracy of scientists", "not worth it" — the lobbying of the oil industry), the "consensus" (97–99% of climatologists), "disinformation" ("climate denial" — social media), "politics" (Trump — withdrawal from the Paris Agreement 2017 — the return of Biden 2021 — the withdrawal of Trump 2025), "science versus ideology" — "responsibility". Lesson: "science is a fact" (measurements, models), "politics is a choice" (the pace of the transition), "the future is in our hands" (scenarios).` },
        { title: `Climate Action: The Energy Transition`, content: `The "energy transition" (decarbonization): renewable energy (solar, wind — "RES" — 30% of world electricity — 2024, "cheap" — solar — "below coal"), "electrification" (electric vehicles — 20% of sales — 2024), "hydrogen", "nuclear" (low-carbon — "disputes"), "energy efficiency", the "carbon market" (CO₂ prices — the EU, "emissions"), the "Paris mechanism" (Article 6 — "trading" quotas), a "just transition" (for workers — coal regions), "climate finance" (green bonds, "loss and damage" — the "Loss and Damage Fund" — COP27 — 2022 — created), "national plans" (the EU — "Fit for 55", the "European Green Deal" (2019), China — "peak" by 2030, "neutrality" by 2060, India — 2070, the USA — the "Inflation Reduction Act" 2022 — $370 billion).

Challenges: "pace" (insufficient — the "gap" between commitments and "1.5 °C" — the "emissions gap" — the UN), "geopolitics" (oil and gas — Russia, the Persian Gulf — the "transition" — "energy security"), "development" (poor countries — the "right to development" versus "climate" — "common but differentiated responsibilities"), "technology" (batteries, "CCS" — carbon capture — "CO₂ removal"), "business" (corporations — "Net Zero" — commitments — "greenwashing"), "society" (the "climate movement" — "Fridays for Future" (Greta Thunberg — 2018), "protests"), "adaptation" (resilience — cities, coasts, agriculture — "mitigation + adaptation").` },
        { title: `The Legacy and the Future`, content: `The Paris Agreement — a "turning point": "the first universal" — "all countries" (developed and developing), "normative" (the "1.5 °C goal" — "language"), "mobilization" (states, business, cities, investors — the "climate agenda"), "progress" (projections: "transition" — 2.6–2.9 °C — 2024 versus 4 °C "without action" — "progress, but insufficient"), "COP" (conferences — Glasgow 2021 (coal), Sharm el-Sheikh 2022 (losses), Dubai 2023 ("transition away from fossil fuels" — the first), Baku 2024 (financing — $300 billion), Belém 2025 (COP30 — Brazil)), "memory" ("Earth Day", "climate" agreements — Kyoto → Paris), "document" (the "agreement" — "hope" — "compromise").

Lessons and the future: "climate is the greatest challenge" ("existential" — the UN — "a planet in danger"), "science" (action — "evidence-based"), "justice" (the poor — suffer first — "climate justice"), "collective action" (multilateralism — "global governance" — "no one will be saved alone"), "speed" (a decade — "decisive" — the 2020s — "points of no return"), "hope" (technology, youth, the movement — the "climate generation"), "responsibility" (everyone — states, business, each individual). The Paris Agreement — "not an end, but a beginning": the "roadmap" of humanity to "carbon neutrality" by 2050–2060 — an "exam" — whether the world can "unite" against a common enemy — climate change — "it is not the planet that needs us, we need the planet."` }
      ],
      year: 2015,
      yearDisplay: '12 December 2015 CE',
      era: 'contemporary',
      eraName: 'Contemporary',
      title: 'The Paris Climate Agreement',
      category: 'Geography',
      description: '196 states signed in Paris the first universal international agreement on combating climate change. The document committed countries to hold the increase in global temperature "well below 2°C" relative to pre-industrial levels and to pursue the 1.5°C limit.',
      background: 'The growth of greenhouse gas emissions since the start of the industrial era has raised the planet\'s temperature by more than 1°C, causing melting glaciers, rising sea levels and more frequent extreme weather events.',
      narrative: 'The negotiations in Paris (2015) ended in a historic consensus: each country submitted its national plan for reducing emissions (NDC), and developed countries pledged climate financing.',
      chronology: [
        { time: '1992', detail: 'The UN Framework Convention on Climate Change.' },
        { time: '1997', detail: 'The Kyoto Protocol (the first quota mechanism).' },
        { time: '12 December 2015', detail: 'Adoption of the Paris Agreement.' },
        { time: '2020s', detail: 'Campaigns for carbon neutrality by 2050.' }
      ],
      consequences: 'The agreement launched the global "green transition": the development of renewable energy, electric transport and climate finance, although emission rates still outpace the goals.',
      lawInfo: {
        title: 'The Paris Climate Agreement',
        adoptedBy: '196 states under the auspices of the UN',
        yearAdopted: '2015',
        jurisdiction: 'Global',
        keyArticles: [
          'Limiting temperature rise to "well below 2°C", pursuing 1.5°C',
          'Nationally Determined Contributions (NDCs) updated every 5 years',
          'A mechanism of transparency and the global stocktake',
          'Climate financing for developing countries'
        ],
        impact: 'The first mandatory international climate regime.',
        significance: 'A benchmark for global governance of the climate change problem.'
      },
      keyFigures: [
        { name: 'The IPCC scientists', role: 'The Intergovernmental Panel on Climate Change' }
      ],
      fact: 'To keep the planet within 1.5°C, the world must reach net zero emissions by 2050.',
      location: 'Paris, France',
      archaeology: 'The text of the agreement was signed by 175 countries on April 22, 2016 at UN headquarters.',
      quote: {
        text: 'We have no Planet B. You cannot negotiate with nature.',
        author: 'A slogan of the climate movement',
        context: 'On the urgency of action against climate change'
      },
      relatedEventIds: ['covid-19-pandemic', 'generative-ai-era']    }
};
