/* Ancestry Health — Cultural Folklore & Historical Health Signals Showcase
   Classic browser IIFE (zero dependencies, zero external runtime fetches, XSS-safe DOM rendering). */
(function () {
  'use strict';

  var PAGE_SIZE = 10;

  var CONDITION_LABELS = {
    diabetes: 'Type 2 diabetes',
    hypertension: 'Hypertension',
    dyslipidemia: 'Dyslipidemia',
    gout: 'Gout',
    lactose: 'Lactose intolerance',
    celiac: 'Celiac disease',
    hemochromatosis: 'Hemochromatosis'
  };

  var DOMAIN_ORDER = [
    'geological_atmospheric',
    'environmental_botanical',
    'neuropsychiatric_sociological',
    'nutritional_metabolic',
    'infectious_ecological',
    'developmental_rare',
    'negative_controls'
  ];

  var DOMAIN_LABELS = {
    geological_atmospheric: 'Geological & Atmospheric Phenomena',
    environmental_botanical: 'Environmental & Botanical Exposures',
    neuropsychiatric_sociological: 'Neuropsychiatric & Sociological Narratives',
    nutritional_metabolic: 'Nutritional & Metabolic Lore',
    infectious_ecological: 'Infectious & Ecological Lore',
    developmental_rare: 'Developmental & Rare Motifs',
    negative_controls: 'Negative Controls'
  };

  var CLUSTER_DOMAIN_MAP = {
    'bangungot-lai-tai-pokkuri-nocturnal-death': 'developmental_rare',
    'alpdrucken-batibat-pisadeira-sleep-pressure': 'neuropsychiatric_sociological',
    'pythagorean-mediterranean-fava-bean-g6pd': 'developmental_rare',
    'pastoralist-milk-traditions-lactase-persistence': 'nutritional_metabolic',
    'polished-rice-kakke-beriberi-thiamine': 'nutritional_metabolic',
    'winter-evergreen-anneda-scurvy-ascorbate': 'environmental_botanical',
    'mesoamerican-nixtamal-maize-vs-pellagra': 'nutritional_metabolic',
    'southern-african-iron-brewing-ferroportin': 'nutritional_metabolic',
    'podagra-king-disease-lore-vs-urate-genetics': 'nutritional_metabolic',
    'andean-soroche-mountain-lore-hypoxia-epas1': 'geological_atmospheric',
    'irish-falling-sickness-holy-well-lexicon': 'neuropsychiatric_sociological',
    'literary-magical-cure-and-animal-fable-controls': 'negative_controls',
    'south-asian-madhumeha-honey-urine-lore': 'nutritional_metabolic',
    'east-asian-xiao-ke-and-seaweed-ying-lore': 'nutritional_metabolic',
    'west-african-ogbanje-abiku-recurrent-crisis-lore': 'developmental_rare',
    'ethiopian-kosso-raw-beef-vermifuge-tradition': 'environmental_botanical',
    'nile-levant-aaa-hematuria-water-spirit-lore': 'infectious_ecological',
    'persian-anatolian-sard-o-garm-humoral-diet-lore': 'nutritional_metabolic',
    'caribbean-ackee-smiling-pod-vomiting-sickness-lore': 'environmental_botanical',
    'melanesian-polynesian-noble-kava-preparation-lore': 'environmental_botanical',
    'slavic-baltic-koltun-plica-and-pallor-lore': 'infectious_ecological',
    'circumpolar-arctic-pibloktoq-and-polar-liver-lore': 'neuropsychiatric_sociological'
  };

  var DOMAIN_KEYWORD_RULES = [
    {
      domain: 'negative_controls',
      patterns: [
        /\bnegative[-_\s]control\b/i,
        /\banimal\s+fable\b/i,
        /\batu\s*\d+\b/i,
        /\bmagical\s+cure\b/i,
        /\bfictional\b/i,
        /\bcalibration\s+control\b/i,
        /\bchivalric\s+romance\b/i
      ]
    },
    {
      domain: 'geological_atmospheric',
      patterns: [
        /\bgas[-_\s]?vent\b|\bmofette\b/i,
        /\bplutonion\b/i,
        /\bdelphi(?:c)?\b/i,
        /\bfumarole\b/i,
        /\blimnic\b/i,
        /\blake\s+(?:nyos|monoun|kivu)\b/i,
        /\bco2\b|carbon\s+dioxide\s+(?:vent|plume|gas|seep)/i,
        /\bmethane\b|\bwill[-_\s]o['’]?-?the[-_\s]?wisp\b|\bignis\s+fatuus\b/i,
        /\bvolcan(?:o|oes|ic)?\b|\blava\b|\bcaldera\b/i,
        /\btsunami\b|\bseismic\b|\bearthquake\b|\bsubsidence\b/i,
        /\bgeolog(?:y|ical)\b|\bgeotherm(?:al)?\b|\bkarst\b|\bsinkhole\b|\bcrater\b|\bcave\s+(?:gas|vapor|fume|vent|miasma)\b|\bavernus\b|\bmephitic\b/i,
        /\boptic(?:s|al)\b|\bmirage\b|\bfata\s+morgana\b|\bbrocken\b|\bparhelion\b|\baurora\b|\bsolar\s+halo\b|\bghost\s+light\b|\bball\s+lightning\b/i,
        /\batmospher(?:e|ic)\b|\bweather\s+lore\b|\blightning\b|\beclipse\b|\bmonsoon\b/i,
        /\bsoroche\b|\bhypobaric\b|\bhigh[-_\s]altitude\b|\bmountain\s+sickness\b|\bepas1\b/i,
        /\bglacier\b|\bpermafrost\b|\bsulfur\s+vent\b|\brad[oi]n\b/i
      ]
    },
    {
      domain: 'environmental_botanical',
      patterns: [
        /\bbotanical\b|\bethnobotan(?:y|ical)\b|\bphytotoxin\b|\balkaloid\b/i,
        /\bergot(?:ism)?\b|\bclaviceps\b|\bst\.?\s*anthony['’]?s\s+fire\b/i,
        /\bcassava\b|\bmanioc\b|\bkonzo\b|\blinamarin\b|\bcyanogen(?:ic)?\b/i,
        /\bciguatera\b|\bciguatoxin\b|\breef\s+fish\b|\bdinoflagellate\b/i,
        /\b(?:mad|toxic|poison(?:ous)?|rhododendron|pontic|cliff|wild)\s+honey\b|\bhoney\s+(?:intoxicat|poison|toxin|hallucinat)|\bgrayanotoxin\b|\brhododendron\b|\bdeli\s+bal\b/i,
        /\bmercury\b|\bcinnabar\b|\bquicksilver\b|\bminamata\b|\bheavy\s+metal\b/i,
        /\blead\s+poison(?:ing)?\b|\bsaturnism\b|\barsenic\b|\bfluorosis\b/i,
        /\backee\b|\bhypoglycin\b|\bblighia\b/i,
        /\bkava\b|\bpiper\s+methysticum\b|\bkavalactone\b/i,
        /\bkosso\b|\bhagenia\b|\banneda\b|\bconifer\b|\byew\b|\btaxus\b/i,
        /\blathyr(?:ism|us)\b|\bgrass\s+pea\b|\bcycad\b|\blytico\b|\bbodig\b|\bbmaa\b/i,
        /\bsolanaceae\b|\bbelladonna\b|\bdatura\b|\bhenbane\b|\bmandrake\b|\bhemlock\b|\baconit(?:e|um)\b|\bstrychnine\b|\bcurare\b/i,
        /\bmycotoxin\b|\baflatoxin\b|\bamanita\b|\btoadstool\b|\btetrodotoxin\b|\bpuffer\s*fish\b|\bfugu\b/i,
        /\btoxic\s+(?:plant|seed|root|berry|herb|exposure|vessel)\b/i
      ]
    },
    {
      domain: 'neuropsychiatric_sociological',
      patterns: [
        /\bpossession\b|\bspirit\s+possession\b|\bexorcism\b/i,
        /\bsusto\b|\bespanto\b|\bsoul\s+loss\b|\bmal\s+de\s+ojo\b|\bevil\s+eye\b|\bnazar\b|\bchashm/i,
        /\btarantism[oa]?\b|\btarantella\b/i,
        /\blatah\b|\bamok\b|\bkoro\b|\bdhat\b|\bhikikomori\b|\bmiryachit\b/i,
        /\bdancing[-_\s]plague\b|\bchoreomania\b|\bst\.?\s*vitus['’]?\s+dance\b/i,
        /\bzonbi\b|\bzombi(?:e|fication)?\b|\bbokor\b/i,
        /\bsociolog(?:y|ical)\b|\bmass\s+psychogenic\b|\bculture[-_\s]bound\b|\bpsychosomatic\b/i,
        /\bsleep\s+paralysis\b|\balpdr(?:u|ü)cken\b|\bbatibat\b|\bpisadeira\b|\bincubus\b|\bsuccubus\b|\bnightmare\b/i,
        /\bfalling\s+sickness\b|\bepilep(?:sy|tic)\b|\bseizure\b|\bconvulsion\b/i,
        /\bpibloktoq\b|\barctic\s+hysteria\b|\bwindigo\b|\bwendigo\b|\bstartle\s+syndrome\b/i,
        /\btrance\b|\bdissociat(?:ion|ive)\b|\bcataton(?:ia|ic)\b|\bhallucinat(?:ion|ory)\b|\bwitchcraft\b/i
      ]
    },
    {
      domain: 'nutritional_metabolic',
      patterns: [
        /\bmilk\b|\bdairy\b|\blactase\b|\blactose\b|\bpastoralist\b/i,
        /\brice\b|\bberiberi\b|\bkakke\b|\bthiamine\b|\bvitamin\s+b1\b/i,
        /\bmaize\b|\bcorn\b|\bnixtamal\b|\bpellagra\b|\bniacin\b|\bvitamin\s+b3\b/i,
        /\bdiabet(?:es|ic)\b|\bmadhumeha\b|\bxiao\s*ke\b|\bsogal\b|\bglycosuria\b/i,
        /\bgoiter\b|\bgoitre\b|\biodine\b|\bseaweed\b|\bkelp\b|\bthyroid\b/i,
        /\bgout\b|\bpodagra\b|\burate\b|\buric\s+acid\b/i,
        /\biron\s+overload\b|\bferroportin\b|\bhemochromatosis\b|\biron[-_\s]brewing\b/i,
        /\bdiet(?:ary)?\b|\bmetabolic\b|\bhumoral\b|\bsard[-_\s]o[-_\s]garm\b|\bmizaj\b/i,
        /\bnutrition(?:al)?\b|\bmalnutrition\b|\bkwashiorkor\b|\bmarasmus\b|\bfamine\b|\brickets\b|\bscurvy\b|\bceliac\b|\bgluten\b|\bfructose\b|\bsodium\b|\bferment(?:ed|ation)\b/i
      ]
    },
    {
      domain: 'infectious_ecological',
      patterns: [
        /\bmalaria\b|\bplasmodium\b|\bmosquito\b|\banopheles\b|\bfever\s+spirit\b/i,
        /\btsetse\b|\btrypanosom(?:iasis|a)\b|\bsleeping\s+sickness\b|\bglossina\b/i,
        /\bworm(?:s)?\b|\bguinea\s+worm\b|\bdracuncul(?:us|iasis)\b|\bhelminth\b|\bhookworm\b|\btapeworm\b|\btaenia\b/i,
        /\bschistosom(?:a|iasis)\b|\bbilharzia\b|\bhematuria\b|\bfluke\b|\bsnail\s+vector\b/i,
        /\bpox\b|\bsmallpox\b|\bvariola\b|\bvariolation\b|\bcowpox\b|\bmeasles\b|\bshitala\b|\bsopona\b/i,
        /\bvector\b|\bpathogen\b|\bzoono(?:sis|tic)\b|\bcontagion\b|\bquarantine\b|\bepidemic\b/i,
        /\bplague\b|\byersinia\b|\bcholera\b|\btyphus\b|\bleprosy\b|\bhansen\b|\btuberculosis\b|\bconsumption\b|\brabies\b|\banthrax\b|\byellow\s+fever\b|\bdengue\b|\bfilaria\b|\belephantiasis\b|\bonchocerc/i,
        /\bectoparasit(?:e|ic)\b|\bpediculosis\b|\blice\b|\blouse\b|\bscabies\b|\bkoltun\b|\bkołtun\b|\bplica\b|\bsyphilis\b|\byaws\b|\bparasit(?:e|ic)\b/i
      ]
    },
    {
      domain: 'developmental_rare',
      patterns: [
        /\bhypertrichosis\b|\bwerewolf\b|\bambras\b/i,
        /\bchangeling\b|\belf[-_\s]shot\b|\bfairy\s+child\b/i,
        /\bsudden[-_\s](?:unexpected[-_\s])?(?:nocturnal[-_\s])?death\b|\bsunds\b|\bbrugada\b|\bbangungot\b|\blai\s+tai\b|\bpokkuri\b|\barrhythmia\b/i,
        /\bg6pd\b|\bfavism\b|\bfava\s+bean\b|\bhemolysis\b/i,
        /\bsickle(?:[-_\s]cell)?\b|\bhbss\b|\bthalassemia\b|\bhemoglobinopath(?:y|ies)\b|\bogbanje\b|\babiku\b/i,
        /\bporphyria\b|\bvampir(?:e|ism)\b|\balbinism\b|\bachondroplasia\b|\bmarfan\b|\bprogeria\b|\bhemophilia\b/i,
        /\bcongenital\b|\bteratolog(?:y|ical)\b|\bpolydactyly\b|\bcretin(?:ism)?\b|\bmicrocephal(?:y|ic)\b|\bhydrocephal(?:us|y)\b|\bsirenomelia\b|\bichthyosis\b|\bepidermolysis\b|\bneurofibromat/i,
        /\brare\s+(?:genetic|disease|disorder|syndrome|motif|condition|trait)\b|\bdevelopmental\b|\binherited\s+(?:channelopathy|disorder|syndrome)\b/i
      ]
    }
  ];

  var CLUSTER_LANGUAGE_META = {
    'bangungot-lai-tai-pokkuri-nocturnal-death': {
      languages: ['Tagalog', 'Isan Thai', 'Japanese'],
      scripts: ['Latin', 'Thai', 'Kanji / Kana'],
      nativeTerms: [
        { text: 'ไหลตาย', lang: 'th', script: 'Thai' },
        { text: 'ぽっくり病', lang: 'ja', script: 'Kana / Kanji' }
      ],
      attestationHints: [
        { match: /bangungot|philippine/i, label: 'Tagalog / English', script: 'Latin', lang: 'tl' },
        { match: /lai\s+tai|thai/i, label: 'Isan Thai', script: 'Thai', lang: 'th', native: 'ไหลตาย' },
        { match: /pokkuri|japanese/i, label: 'Japanese', script: 'Kanji / Kana', lang: 'ja', native: 'ぽっくり病' }
      ]
    },
    'alpdrucken-batibat-pisadeira-sleep-pressure': {
      languages: ['German', 'Ilokano / Tagalog', 'Portuguese', 'Italian'],
      scripts: ['Latin', 'Fraktur (archival print)'],
      nativeTerms: [
        { text: 'Alpdrücken', lang: 'de', script: 'Latin' }
      ],
      attestationHints: [
        { match: /alpdr|schöppner|bavaria/i, label: 'German', script: 'Fraktur / Latin', lang: 'de' },
        { match: /mort-riden|bartsch|mecklenburg/i, label: 'Low German / German', script: 'Fraktur / Latin', lang: 'de' },
        { match: /pisadeira|brazil/i, label: 'Portuguese / cross-cultural', script: 'Latin', lang: 'pt' },
        { match: /pandafeche|italian|abruzzo/i, label: 'Italian', script: 'Latin', lang: 'it' }
      ]
    },
    'pythagorean-mediterranean-fava-bean-g6pd': {
      languages: ['Ancient Greek', 'Latin', 'Italian'],
      scripts: ['Greek', 'Latin'],
      nativeTerms: [
        { text: 'κύαμοι', lang: 'grc', script: 'Greek' }
      ],
      attestationHints: [
        { match: /pythagor|greece|magna\s+graecia/i, label: 'Ancient Greek / Latin', script: 'Greek', lang: 'grc', native: 'κύαμοι' },
        { match: /mediterranean|italy/i, label: 'Italian / Mediterranean', script: 'Latin', lang: 'it' }
      ]
    },
    'pastoralist-milk-traditions-lactase-persistence': {
      languages: ['East African pastoralist traditions', 'Northern European traditions'],
      scripts: ['Oral / Latin'],
      nativeTerms: []
    },
    'polished-rice-kakke-beriberi-thiamine': {
      languages: ['Japanese', 'Malay / Indonesian', 'Dutch'],
      scripts: ['Kanji / Kana', 'Latin'],
      nativeTerms: [
        { text: '脚気', lang: 'ja', script: 'Kanji' }
      ],
      attestationHints: [
        { match: /takaki|kakke|japan/i, label: 'Japanese', script: 'Kanji', lang: 'ja', native: '脚気' },
        { match: /eijkman|batavia|java/i, label: 'Dutch / Malay', script: 'Latin', lang: 'nl' }
      ]
    },
    'winter-evergreen-anneda-scurvy-ascorbate': {
      languages: ['St. Lawrence Iroquoian', 'Middle French', 'English'],
      scripts: ['Oral / Latin'],
      nativeTerms: []
    },
    'mesoamerican-nixtamal-maize-vs-pellagra': {
      languages: ['Nahuatl', 'Spanish', 'Italian'],
      scripts: ['Latin'],
      nativeTerms: [
        { text: 'nextamalli', lang: 'nah', script: 'Latin' }
      ],
      attestationHints: [
        { match: /mesoamerica|alkaline/i, label: 'Nahuatl / Spanish', script: 'Latin', lang: 'nah' },
        { match: /casal|asturian|mal\s+de\s+la\s+rosa/i, label: 'Spanish / Italian', script: 'Latin', lang: 'es' }
      ]
    },
    'southern-african-iron-brewing-ferroportin': {
      languages: ['Shona / Southern Bantu traditions', 'English'],
      scripts: ['Oral / Latin'],
      nativeTerms: []
    },
    'podagra-king-disease-lore-vs-urate-genetics': {
      languages: ['Ancient Greek', 'English', 'Te Reo Māori'],
      scripts: ['Greek', 'Latin'],
      nativeTerms: [
        { text: 'ποδάγρα', lang: 'grc', script: 'Greek' }
      ],
      attestationHints: [
        { match: /hippocrat|podagra|georgian/i, label: 'Ancient Greek / English', script: 'Greek', lang: 'grc', native: 'ποδάγρα' },
        { match: /māori|polynesian/i, label: 'Te Reo Māori / Polynesian', script: 'Latin', lang: 'mi' }
      ]
    },
    'andean-soroche-mountain-lore-hypoxia-epas1': {
      languages: ['Quechua', 'Spanish', 'Tibetan'],
      scripts: ['Latin', 'Tibetan'],
      nativeTerms: [
        { text: 'suruqchi', lang: 'qu', script: 'Latin' },
        { text: 'ལ་དུག', lang: 'bo', script: 'Tibetan' }
      ],
      attestationHints: [
        { match: /soroche|monge|cerro\s+de\s+pasco|peru/i, label: 'Quechua / Spanish', script: 'Latin', lang: 'qu' },
        { match: /tibetan/i, label: 'Tibetan', script: 'Tibetan', lang: 'bo', native: 'ལ་དུག' }
      ]
    },
    'irish-falling-sickness-holy-well-lexicon': {
      languages: ['Gaeilge (Irish)', 'Hiberno-English'],
      scripts: ['Latin / Gaelic manuscript'],
      nativeTerms: [
        { text: 'Dúchas', lang: 'ga', script: 'Latin' }
      ],
      attestationHints: [
        { match: /dúchas|cbé/i, label: 'Gaeilge (Irish) / Hiberno-English', script: 'Gaelic manuscript / Latin', lang: 'ga' }
      ]
    },
    'literary-magical-cure-and-animal-fable-controls': {
      languages: ['Tagalog', 'Norwegian', 'Flemish / Dutch', 'English'],
      scripts: ['Latin'],
      nativeTerms: [],
      attestationHints: [
        { match: /ibong\s+adarna|tagalog/i, label: 'Tagalog', script: 'Latin', lang: 'tl' },
        { match: /asbjørnsen|norse|norway/i, label: 'Norwegian (English trans.)', script: 'Latin', lang: 'no' },
        { match: /flanders|bosschère/i, label: 'Flemish / Dutch (English trans.)', script: 'Latin', lang: 'nl' }
      ]
    },
    'south-asian-madhumeha-honey-urine-lore': {
      languages: ['Classical Sanskrit'],
      scripts: ['Devanagari'],
      nativeTerms: [
        { text: 'मधुमेह', lang: 'sa', script: 'Devanagari' }
      ],
      attestationHints: [
        { match: /charaka|sushruta|madhumeha|prameha/i, label: 'Classical Sanskrit', script: 'Devanagari', lang: 'sa', native: 'मधुमेह' }
      ]
    },
    'east-asian-xiao-ke-and-seaweed-ying-lore': {
      languages: ['Classical Chinese', 'Korean'],
      scripts: ['Hanzi', 'Hanja / Hangul'],
      nativeTerms: [
        { text: '消渴', lang: 'zh', script: 'Hanzi' },
        { text: '소갈', lang: 'ko', script: 'Hangul' }
      ],
      attestationHints: [
        { match: /zhouhou|chinese|ying/i, label: 'Classical Chinese', script: 'Hanzi', lang: 'zh', native: '消渴 / 癭' },
        { match: /donguibogam|sogal|korea/i, label: 'Korean / Classical Chinese', script: 'Hanja / Hangul', lang: 'ko', native: '소갈' }
      ]
    },
    'west-african-ogbanje-abiku-recurrent-crisis-lore': {
      languages: ['Igbo', 'Yoruba', 'Akan / Ghanaian traditions'],
      scripts: ['Oral / Latin'],
      nativeTerms: [
        { text: 'Ọgbanje', lang: 'ig', script: 'Latin' },
        { text: 'Àbíkú', lang: 'yo', script: 'Latin' }
      ]
    },
    'ethiopian-kosso-raw-beef-vermifuge-tradition': {
      languages: ['Amharic'],
      scripts: ["Ge'ez"],
      nativeTerms: [
        { text: 'ኮሶ', lang: 'am', script: "Ge'ez" }
      ],
      attestationHints: [
        { match: /kosso|hagenia|ethiopia/i, label: 'Amharic', script: "Ge'ez", lang: 'am', native: 'ኮሶ' }
      ]
    },
    'nile-levant-aaa-hematuria-water-spirit-lore': {
      languages: ['Ancient Egyptian', 'Egyptian Arabic'],
      scripts: ['Hieratic / Hieroglyphic', 'Arabic'],
      nativeTerms: [
        { text: 'النداهة', lang: 'ar', script: 'Arabic' }
      ],
      attestationHints: [
        { match: /ebers|papyr|ancient\s+egypt/i, label: 'Ancient Egyptian', script: 'Hieratic / Hieroglyphic', lang: 'egy' },
        { match: /sudan|nile/i, label: 'Arabic / Nile Basin', script: 'Arabic', lang: 'ar', native: 'النداهة' }
      ]
    },
    'persian-anatolian-sard-o-garm-humoral-diet-lore': {
      languages: ['Persian (Farsi)', 'Turkish', 'Arabic'],
      scripts: ['Perso-Arabic', 'Latin'],
      nativeTerms: [
        { text: 'سرد و گرم', lang: 'fa', script: 'Perso-Arabic' },
        { text: 'چشم‌زخم', lang: 'fa', script: 'Perso-Arabic' }
      ],
      attestationHints: [
        { match: /avicenna|canon|imtila|iranian|mizaj/i, label: 'Persian / Classical Arabic', script: 'Perso-Arabic', lang: 'fa', native: 'سرد و گرم' },
        { match: /turkish|nazar/i, label: 'Turkish', script: 'Latin', lang: 'tr' }
      ]
    },
    'caribbean-ackee-smiling-pod-vomiting-sickness-lore': {
      languages: ['Jamaican Patois / English', 'Haitian Creole (Kreyòl)'],
      scripts: ['Oral / Latin'],
      nativeTerms: [],
      attestationHints: [
        { match: /jamaica/i, label: 'Jamaican Patois / English', script: 'Latin', lang: 'en' },
        { match: /haiti/i, label: 'Haitian Creole / French', script: 'Latin', lang: 'ht' }
      ]
    },
    'melanesian-polynesian-noble-kava-preparation-lore': {
      languages: ['Bislama / Vanuatu languages', 'Fijian', 'Tongan', 'Polynesian'],
      scripts: ['Oral / Latin'],
      nativeTerms: []
    },
    'slavic-baltic-koltun-plica-and-pallor-lore': {
      languages: ['Polish', 'Lithuanian', 'Belarusian', 'Ukrainian'],
      scripts: ['Latin', 'Cyrillic'],
      nativeTerms: [
        { text: 'kołtun', lang: 'pl', script: 'Latin' },
        { text: 'каўтун', lang: 'be', script: 'Cyrillic' }
      ],
      attestationHints: [
        { match: /vilnius|lithuania|poland|podlachia|szeptunki/i, label: 'Polish / Lithuanian', script: 'Latin', lang: 'pl' },
        { match: /belarusian|valodzina/i, label: 'Belarusian', script: 'Cyrillic', lang: 'be', native: 'каўтун' }
      ]
    },
    'circumpolar-arctic-pibloktoq-and-polar-liver-lore': {
      languages: ['Inuktun / Kalaallisut', 'English', 'Danish'],
      scripts: ['Oral / Latin'],
      nativeTerms: []
    }
  };

  var UNICODE_SCRIPT_DETECTORS = [
    { re: /[\u3040-\u30FF]/, script: 'Kana / Kanji', lang: 'ja', defaultLanguage: 'Japanese' },
    { re: /[\uAC00-\uD7AF\u1100-\u11FF]/, script: 'Hangul', lang: 'ko', defaultLanguage: 'Korean' },
    { re: /[\u4E00-\u9FFF\u3400-\u4DBF]/, script: 'Hanzi / Kanji', lang: 'zh', defaultLanguage: 'Chinese / East Asian' },
    { re: /[\u0370-\u03FF\u1F00-\u1FFF]/, script: 'Greek', lang: 'el', defaultLanguage: 'Greek' },
    { re: /[\u0600-\u06FF\u0750-\u077F]/, script: 'Arabic / Perso-Arabic', lang: 'ar', defaultLanguage: 'Arabic / Persian', rtl: true },
    { re: /[\u0590-\u05FF]/, script: 'Hebrew', lang: 'he', defaultLanguage: 'Hebrew', rtl: true },
    { re: /[\u0400-\u04FF]/, script: 'Cyrillic', lang: 'ru', defaultLanguage: 'Slavic / Cyrillic' },
    { re: /[\u0900-\u097F]/, script: 'Devanagari', lang: 'sa', defaultLanguage: 'Sanskrit / Hindi' },
    { re: /[\u0980-\u09FF]/, script: 'Bengali', lang: 'bn', defaultLanguage: 'Bengali' },
    { re: /[\u0A00-\u0A7F]/, script: 'Gurmukhi', lang: 'pa', defaultLanguage: 'Punjabi' },
    { re: /[\u0A80-\u0AFF]/, script: 'Gujarati', lang: 'gu', defaultLanguage: 'Gujarati' },
    { re: /[\u0B80-\u0BFF]/, script: 'Tamil', lang: 'ta', defaultLanguage: 'Tamil' },
    { re: /[\u0C00-\u0C7F]/, script: 'Telugu', lang: 'te', defaultLanguage: 'Telugu' },
    { re: /[\u0C80-\u0CFF]/, script: 'Kannada', lang: 'kn', defaultLanguage: 'Kannada' },
    { re: /[\u0D00-\u0D7F]/, script: 'Malayalam', lang: 'ml', defaultLanguage: 'Malayalam' },
    { re: /[\u0D80-\u0DFF]/, script: 'Sinhala', lang: 'si', defaultLanguage: 'Sinhala' },
    { re: /[\u0E00-\u0E7F]/, script: 'Thai', lang: 'th', defaultLanguage: 'Thai' },
    { re: /[\u0E80-\u0EFF]/, script: 'Lao', lang: 'lo', defaultLanguage: 'Lao' },
    { re: /[\u0F00-\u0FFF]/, script: 'Tibetan', lang: 'bo', defaultLanguage: 'Tibetan' },
    { re: /[\u1000-\u109F]/, script: 'Myanmar', lang: 'my', defaultLanguage: 'Burmese / Myanmar' },
    { re: /[\u10A0-\u10FF]/, script: 'Georgian', lang: 'ka', defaultLanguage: 'Georgian' },
    { re: /[\u1200-\u137F]/, script: "Ge'ez", lang: 'am', defaultLanguage: 'Amharic / Ethiopic' },
    { re: /[\u1780-\u17FF]/, script: 'Khmer', lang: 'km', defaultLanguage: 'Khmer' },
    { re: /[\u1800-\u18AF]/, script: 'Mongolian', lang: 'mn', defaultLanguage: 'Mongolian' },
    { re: /[\u0530-\u058F]/, script: 'Armenian', lang: 'hy', defaultLanguage: 'Armenian' }
  ];

  var NON_LATIN_RUN_RE = /([\u0370-\u03FF\u1F00-\u1FFF\u0400-\u04FF\u0530-\u058F\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u0900-\u0D7F\u0D80-\u0DFF\u0E00-\u109F\u10A0-\u10FF\u1200-\u137F\u1780-\u18AF\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]+(?:[\s\u200c\u200d·・\-]+[\u0370-\u03FF\u1F00-\u1FFF\u0400-\u04FF\u0530-\u058F\u0590-\u05FF\u0600-\u06FF\u0750-\u077F\u0900-\u0D7F\u0D80-\u0DFF\u0E00-\u109F\u10A0-\u10FF\u1200-\u137F\u1780-\u18AF\u3040-\u30FF\u3400-\u4DBF\u4E00-\u9FFF\uAC00-\uD7AF]+)*)/g;

  var LANGUAGE_NAME_PATTERNS = [
    { re: /\bGaeilge\b|\bIrish\s+Gaelic\b/i, name: 'Gaeilge (Irish)', lang: 'ga', script: 'Latin' },
    { re: /\bScottish\s+Gaelic\b|\bGàidhlig\b/i, name: 'Scottish Gaelic', lang: 'gd', script: 'Latin' },
    { re: /\bWelsh\b|\bCymraeg\b/i, name: 'Welsh', lang: 'cy', script: 'Latin' },
    { re: /\bAncient\s+Greek\b|\bHippocratic\b/i, name: 'Ancient Greek', lang: 'grc', script: 'Greek' },
    { re: /\bGreek\b/i, name: 'Greek', lang: 'el', script: 'Greek' },
    { re: /\bClassical\s+Sanskrit\b|\bSanskrit\b/i, name: 'Sanskrit', lang: 'sa', script: 'Devanagari' },
    { re: /\bClassical\s+Chinese\b|\bMandarin\b|\bChinese\b|\bHanzi\b/i, name: 'Chinese', lang: 'zh', script: 'Hanzi' },
    { re: /\bJapanese\b|\bKanji\b|\bKana\b/i, name: 'Japanese', lang: 'ja', script: 'Kanji / Kana' },
    { re: /\bKorean\b|\bHangul\b|\bHanja\b/i, name: 'Korean', lang: 'ko', script: 'Hangul / Hanja' },
    { re: /\bPersian\b|\bFarsi\b/i, name: 'Persian (Farsi)', lang: 'fa', script: 'Perso-Arabic' },
    { re: /\bArabic\b/i, name: 'Arabic', lang: 'ar', script: 'Arabic' },
    { re: /\bHebrew\b/i, name: 'Hebrew', lang: 'he', script: 'Hebrew' },
    { re: /\bTurkish\b|\bOttoman\b/i, name: 'Turkish', lang: 'tr', script: 'Latin' },
    { re: /\bAmharic\b|\bGe['’ʻ]?ez\b/i, name: 'Amharic', lang: 'am', script: "Ge'ez" },
    { re: /\bRussian\b/i, name: 'Russian', lang: 'ru', script: 'Cyrillic' },
    { re: /\bUkrainian\b/i, name: 'Ukrainian', lang: 'uk', script: 'Cyrillic' },
    { re: /\bBelarusian\b/i, name: 'Belarusian', lang: 'be', script: 'Cyrillic' },
    { re: /\bPolish\b/i, name: 'Polish', lang: 'pl', script: 'Latin' },
    { re: /\bLithuanian\b/i, name: 'Lithuanian', lang: 'lt', script: 'Latin' },
    { re: /\bGerman\b|\bFraktur\b/i, name: 'German', lang: 'de', script: 'Latin' },
    { re: /\bFrench\b/i, name: 'French', lang: 'fr', script: 'Latin' },
    { re: /\bItalian\b/i, name: 'Italian', lang: 'it', script: 'Latin' },
    { re: /\bSpanish\b|\bCastilian\b/i, name: 'Spanish', lang: 'es', script: 'Latin' },
    { re: /\bPortuguese\b/i, name: 'Portuguese', lang: 'pt', script: 'Latin' },
    { re: /\bLatin\b/i, name: 'Latin', lang: 'la', script: 'Latin' },
    { re: /\bDutch\b|\bFlemish\b/i, name: 'Dutch / Flemish', lang: 'nl', script: 'Latin' },
    { re: /\bNorwegian\b|\bOld\s+Norse\b/i, name: 'Norwegian / Old Norse', lang: 'no', script: 'Latin' },
    { re: /\bSwedish\b/i, name: 'Swedish', lang: 'sv', script: 'Latin' },
    { re: /\bFinnish\b/i, name: 'Finnish', lang: 'fi', script: 'Latin' },
    { re: /\bS[aá]mi\b/i, name: 'Sámi', lang: 'se', script: 'Latin' },
    { re: /\bHungarian\b/i, name: 'Hungarian', lang: 'hu', script: 'Latin' },
    { re: /\bRomanian\b/i, name: 'Romanian', lang: 'ro', script: 'Latin' },
    { re: /\bTagalog\b|\bFilipino\b|\bIlokano\b/i, name: 'Tagalog', lang: 'tl', script: 'Latin' },
    { re: /\bThai\b|\bIsan\b/i, name: 'Thai', lang: 'th', script: 'Thai' },
    { re: /\bVietnamese\b/i, name: 'Vietnamese', lang: 'vi', script: 'Latin' },
    { re: /\bMalay\b|\bIndonesian\b|\bJavanese\b/i, name: 'Malay / Indonesian', lang: 'ms', script: 'Latin' },
    { re: /\bHindi\b|\bUrdu\b/i, name: 'Hindi / Urdu', lang: 'hi', script: 'Devanagari' },
    { re: /\bTamil\b/i, name: 'Tamil', lang: 'ta', script: 'Tamil' },
    { re: /\bMalayalam\b/i, name: 'Malayalam', lang: 'ml', script: 'Malayalam' },
    { re: /\bTelugu\b/i, name: 'Telugu', lang: 'te', script: 'Telugu' },
    { re: /\bKannada\b/i, name: 'Kannada', lang: 'kn', script: 'Kannada' },
    { re: /\bGujarati\b/i, name: 'Gujarati', lang: 'gu', script: 'Gujarati' },
    { re: /\bPunjabi\b|\bGurmukhi\b/i, name: 'Punjabi', lang: 'pa', script: 'Gurmukhi' },
    { re: /\bSinhala\b|\bSinhalese\b/i, name: 'Sinhala', lang: 'si', script: 'Sinhala' },
    { re: /\bKhmer\b|\bCambodian\b/i, name: 'Khmer', lang: 'km', script: 'Khmer' },
    { re: /\bLao\b/i, name: 'Lao', lang: 'lo', script: 'Lao' },
    { re: /\bBurmese\b|\bMyanmar\b/i, name: 'Burmese', lang: 'my', script: 'Myanmar' },
    { re: /\bBengali\b/i, name: 'Bengali', lang: 'bn', script: 'Bengali' },
    { re: /\bTibetan\b/i, name: 'Tibetan', lang: 'bo', script: 'Tibetan' },
    { re: /\bMongolian\b/i, name: 'Mongolian', lang: 'mn', script: 'Cyrillic / Mongolian' },
    { re: /\bKazakh\b/i, name: 'Kazakh', lang: 'kk', script: 'Cyrillic' },
    { re: /\bNahuatl\b/i, name: 'Nahuatl', lang: 'nah', script: 'Latin' },
    { re: /\bQuechua\b/i, name: 'Quechua', lang: 'qu', script: 'Latin' },
    { re: /\bAymara\b/i, name: 'Aymara', lang: 'ay', script: 'Latin' },
    { re: /\bHaitian\s+Creole\b|\bKrey[oò]l\b/i, name: 'Haitian Creole (Kreyòl)', lang: 'ht', script: 'Latin' },
    { re: /\bYoruba\b/i, name: 'Yoruba', lang: 'yo', script: 'Latin' },
    { re: /\bIgbo\b/i, name: 'Igbo', lang: 'ig', script: 'Latin' },
    { re: /\bSwahili\b/i, name: 'Swahili', lang: 'sw', script: 'Latin' },
    { re: /\bHausa\b/i, name: 'Hausa', lang: 'ha', script: 'Latin' },
    { re: /\bMalagasy\b/i, name: 'Malagasy', lang: 'mg', script: 'Latin' },
    { re: /\bM[aā]ori\b/i, name: 'Te Reo Māori', lang: 'mi', script: 'Latin' },
    { re: /\bChamorro\b/i, name: 'Chamorro', lang: 'ch', script: 'Latin' },
    { re: /\bInuktun\b|\bInuktitut\b|\bKalaallisut\b/i, name: 'Inuktun / Kalaallisut', lang: 'iu', script: 'Latin' },
    { re: /\bHawaiian\b/i, name: 'Hawaiian', lang: 'haw', script: 'Latin' }
  ];

  var CLUSTER_PRIMARY_M49 = {
    'bangungot-lai-tai-pokkuri-nocturnal-death': 'm49:608',
    'alpdrucken-batibat-pisadeira-sleep-pressure': 'm49:276',
    'pythagorean-mediterranean-fava-bean-g6pd': 'm49:300',
    'pastoralist-milk-traditions-lactase-persistence': 'm49:404',
    'polished-rice-kakke-beriberi-thiamine': 'm49:392',
    'winter-evergreen-anneda-scurvy-ascorbate': 'm49:124',
    'mesoamerican-nixtamal-maize-vs-pellagra': 'm49:484',
    'southern-african-iron-brewing-ferroportin': 'm49:716',
    'podagra-king-disease-lore-vs-urate-genetics': 'm49:554',
    'andean-soroche-mountain-lore-hypoxia-epas1': 'm49:604',
    'irish-falling-sickness-holy-well-lexicon': 'm49:372',
    'literary-magical-cure-and-animal-fable-controls': 'm49:578',
    'south-asian-madhumeha-honey-urine-lore': 'm49:356',
    'east-asian-xiao-ke-and-seaweed-ying-lore': 'm49:156',
    'west-african-ogbanje-abiku-recurrent-crisis-lore': 'm49:566',
    'ethiopian-kosso-raw-beef-vermifuge-tradition': 'm49:231',
    'nile-levant-aaa-hematuria-water-spirit-lore': 'm49:818',
    'persian-anatolian-sard-o-garm-humoral-diet-lore': 'm49:364',
    'caribbean-ackee-smiling-pod-vomiting-sickness-lore': 'm49:388',
    'melanesian-polynesian-noble-kava-preparation-lore': 'm49:548',
    'slavic-baltic-koltun-plica-and-pallor-lore': 'm49:616',
    'circumpolar-arctic-pibloktoq-and-polar-liver-lore': 'm49:304'
  };

  // Ordered specific-to-broad so compound names (e.g. Papua New Guinea, South Africa, New Zealand) win cleanly.
  var REGION_TO_M49 = [
    // Wave 10 (32 Node-verified M49 territory/area rules; Unicode-safe Åland)
    [/\bbermuda(?:n)?\b/i, 'm49:060'],
    [/\bbritish\s+virgin\s+islands\b|\btortola\b|\bvirgin\s+gorda\b/i, 'm49:092'],
    [/\bcayman\s+islands\b|\bgrand\s+cayman\b/i, 'm49:136'],
    [/\bchristmas\s+island\b/i, 'm49:162'],
    [/\bcocos\s*\(?keeling\)?\s*islands\b|\bkeeling\s+islands\b/i, 'm49:166'],
    [/\bmayotte\b|\bmahoran\b/i, 'm49:175'],
    [/\bfalkland\s+islands\b|\bmalvinas\b/i, 'm49:238'],
    [/(?:^|[\s,;(\/-])[aå]land(?:\s+islands)?\b/i, 'm49:248'],
    [/\bfrench\s+guiana\b|\bkourou\b|\bcayenne\b/i, 'm49:254'],
    [/\bgibraltar(?:ian)?\b/i, 'm49:292'],
    [/\bguadeloupe(?:an)?\b|\b[iî]les\s+des\s+saintes\b/i, 'm49:312'],
    [/\bholy\s+see\b|\bvatican\s+city\b|\bvatican\b/i, 'm49:336'],
    [/\bmartinique\b|\bmartinican\b/i, 'm49:474'],
    [/\bmontserrat(?:ian)?\b/i, 'm49:500'],
    [/\bcura[cç]ao\b/i, 'm49:531'],
    [/\baruba(?:n)?\b/i, 'm49:533'],
    [/\bsint\s+maarten\b/i, 'm49:534'],
    [/\bbonaire\b|\bsint\s+eustatius\b|\bsaba\b/i, 'm49:535'],
    [/\bnorfolk\s+island\b/i, 'm49:574'],
    [/\bpitcairn\b/i, 'm49:612'],
    [/\bsaint[-_\s]+barth[eé]lemy\b|\bst\.?\s*barth[eé]lemy\b/i, 'm49:652'],
    [/\bsaint\s+helena\b|\bst\.?\s*helena\b/i, 'm49:654'],
    [/\banguilla(?:n)?\b/i, 'm49:660'],
    [/\bsaint[-_\s]+martin\b|\bst\.?\s*martin\b/i, 'm49:663'],
    [/\bsaint[-_\s]+pierre\s+and\s+miquelon\b|\bmiquelon\b/i, 'm49:666'],
    [/\bwestern\s+sahara\b/i, 'm49:732'],
    [/\btokelau(?:an)?\b/i, 'm49:772'],
    [/\bturks\s+and\s+caicos\b|\bgrand\s+turk\b/i, 'm49:796'],
    [/\bguernsey\b/i, 'm49:831'],
    [/\bjersey\b/i, 'm49:832'],
    [/\bunited\s+states\s+virgin\s+islands\b|\bu\.?s\.?\s*virgin\s+islands\b|\busvi\b|\bsaint\s+thomas\b|\bst\.?\s*thomas\b/i, 'm49:850'],
    [/\bwallis\s+and\s+futuna\b|\bfutuna\b/i, 'm49:876'],
    [/\bdemocratic\s+people['’]?s\s+republic\s+of\s+korea\b|\bnorth\s+korea\b|\bdprk\b|\bpyongyang\b/i, 'm49:408'],
    [/\bunited\s+arab\s+emirates\b|\buae\b|\bemirati\b|\babu\s+dhabi\b|\bdubai\b/i, 'm49:784'],
    [/\bhong\s+kong\b/i, 'm49:344'],
    [/\bmacao\b|\bmacau\b/i, 'm49:446'],
    [/\bnorthern\s+mariana\s+islands\b|\bsaipan\b|\btinian\b|\brota\b/i, 'm49:580'],
    [/\bamerican\s+samoa\b|\btutuila\b/i, 'm49:016'],
    [/\bguinea[-_\s]?bissau\b/i, 'm49:624'],
    [/\bs[aã]o\s+tom[eé]\s+and\s+pr[ií]ncipe\b|\bs[aã]o\s+tom[eé]\b/i, 'm49:678'],
    [/\bcabo\s+verde\b|\bcape\s+verde\b/i, 'm49:132'],
    [/\bstate\s+of\s+palestine\b|\bpalestin(?:e|ian)\b/i, 'm49:275'],
    [/\bantigua\s+and\s+barbuda\b|\bantigua\b/i, 'm49:028'],
    [/\bsaint\s+kitts\s+and\s+nevis\b|\bst\.?\s*kitts\b/i, 'm49:659'],
    [/\bsaint\s+lucia\b|\bst\.?\s*lucia\b/i, 'm49:662'],
    [/\bsaint\s+vincent\s+and\s+the\s+grenadines\b|\bsaint\s+vincent\b|\bst\.?\s*vincent\b/i, 'm49:670'],
    [/\bfaroe\s+islands\b|\bfaroese\b/i, 'm49:234'],
    [/\bisle\s+of\s+man\b|\bmanx\b/i, 'm49:833'],
    [/\bsan\s+marino\b/i, 'm49:674'],
    [/\bmarshall\s+islands\b|\bmarshallese\b/i, 'm49:584'],
    [/\bcook\s+islands\b/i, 'm49:184'],
    [/\brepublic\s+of\s+moldova\b|\bmoldova(?:n)?\b/i, 'm49:498'],
    [/\bpapua\s+new\s+guinea\b/i, 'm49:598'],
    [/\bnew\s+zealand\b|\baotearoa\b|\bm[aā]ori\b/i, 'm49:554'],
    [/\bsouth\s+africa\b/i, 'm49:710'],
    [/\bsouth\s+sudan\b/i, 'm49:728'],
    [/\bsaudi\s+arabia\b|\barabia(?:n)?\b/i, 'm49:682'],
    [/\bdominican\s+republic\b/i, 'm49:214'],
    [/\bandorra(?:n)?\b/i, 'm49:020'],
    [/\bliechtenstein\b/i, 'm49:438'],
    [/\bluxembourg\b/i, 'm49:442'],
    [/\bmonaco\b|\bmon[eé]gasque\b/i, 'm49:492'],
    [/\bmontenegro\b|\bmontenegrin\b/i, 'm49:499'],
    [/\bchad\b/i, 'm49:148'],
    [/\bgabon(?:ese)?\b/i, 'm49:266'],
    [/\bseychelles\b|\bseychellois\b/i, 'm49:690'],
    [/\bbahrain(?:i)?\b/i, 'm49:048'],
    [/\bkuwait(?:i)?\b/i, 'm49:414'],
    [/\bqatar(?:i)?\b/i, 'm49:634'],
    [/\bbahamas\b|\bbahamian\b/i, 'm49:044'],
    [/\bdominica\b/i, 'm49:212'],
    [/\bgrenada\b|\bgrenadian\b/i, 'm49:308'],
    [/\bniue(?:an)?\b/i, 'm49:570'],
    [/\bdemocratic\s+republic\s+of\s+the\s+congo\b|\bdrc\b|\bzaire\b/i, 'm49:180'],
    [/\bcentral\s+african\s+republic\b/i, 'm49:140'],
    [/\bequatorial\s+guinea\b/i, 'm49:226'],
    [/\bsierra\s+leone\b/i, 'm49:694'],
    [/\bburkina\s+faso\b/i, 'm49:854'],
    [/\bc[oô]te\s+d['’]ivoire\b|\bivory\s+coast\b/i, 'm49:384'],
    [/\bsri\s+lanka\b|\bceylon\b/i, 'm49:144'],
    [/\bcosta\s+rica\b/i, 'm49:188'],
    [/\bel\s+salvador\b/i, 'm49:222'],
    [/\bpuerto\s+rico\b/i, 'm49:630'],
    [/\btrinidad\b/i, 'm49:780'],
    [/\bsolomon\s+islands\b/i, 'm49:090'],
    [/\bfrench\s+polynesia\b|\btahiti\b/i, 'm49:258'],
    [/\bnew\s+caledonia\b/i, 'm49:540'],
    [/\bnorth\s+macedonia\b/i, 'm49:807'],
    [/\bbosnia\b/i, 'm49:070'],
    [/\bunited\s+kingdom\b|\bgreat\s+britain\b|\bbritain\b|\bengland\b|\bscotland\b|\bwales\b|\bcornwall\b|\byorkshire\b/i, 'm49:826'],
    [/\bunited\s+states\b|\bu\.?s\.?a\.?\b|\balaska\b|\bhawai['ʻ]?i\b|\bappalachia\b|\bnew\s+england\b|\blouisiana\b/i, 'm49:840'],
    [/\bsouth\s+korea\b|\brepublic\s+of\s+korea\b|\bkorea\b|\bjoseon\b/i, 'm49:410'],
    [/\bjapan\b|\bokinawa\b|\bryukyu\b|\bhokkaido\b|\bkyoto\b|\bedo\b/i, 'm49:392'],
    [/\bchina\b|\btibet(?:an)?\b|\byunnan\b|\bsichuan\b|\btaiwan\b/i, 'm49:156'],
    [/\bindia\b|\bbengal\b|\bkerala\b|\bpunjab\b|\btamil\b|\bassam\b|\bgujarat\b|\bmaharashtra\b|\bdeccan\b/i, 'm49:356'],
    [/\bturkey\b|\bt[uü]rkiye\b|\banatolia\b|\bpontus\b|\bblack\s+sea\b|\bistanbul\b/i, 'm49:792'],
    [/\bgreece\b|\bgreek\b|\bdelphi\b|\bcrete\b|\bpeloponnese\b|\bmagna\s+graecia\b/i, 'm49:300'],
    [/\bitaly\b|\bsicily\b|\bsardinia\b|\bapulia\b|\bpuglia\b|\bnaples\b|\bcampania\b|\babruzzo\b|\bvenice\b|\brome\b|\broman\b|\btuscany\b/i, 'm49:380'],
    [/\bfrance\b|\balsace\b|\bstrasbourg\b|\bbrittany\b|\bprovence\b|\bparis\b|\bgascogne\b|\bnormandy\b/i, 'm49:250'],
    [/\bireland\b|\birish\b|\bleitrim\b|\bcork\b|\bgalway\b|\bkerry\b|\bdublin\b/i, 'm49:372'],
    [/\bpoland\b|\bpolish\b|\bpodlachia\b|\bkrak[oó]w\b|\bgalicia\b/i, 'm49:616'],
    [/\bcameroon\b|\bnyos\b|\bmonoun\b/i, 'm49:120'],
    [/\bnigeria\b|\byoruba\b|\bigbo\b|\bhausa\b/i, 'm49:566'],
    [/\bmadagascar\b|\bmalagasy\b/i, 'm49:450'],
    [/\bperu\b|\bandes\b|\bandean\b|\bcusco\b|\bcerro\s+de\s+pasco\b/i, 'm49:604'],
    [/\bmexico\b|\bmesoamerica\b|\byucat[aá]n\b|\boaxaca\b|\bchiapas\b|\baztec\b|\bnahua\b/i, 'm49:484'],
    [/\bhaiti\b|\bhaitian\b/i, 'm49:332'],
    [/\bbrazil\b|\bbahia\b|\bamazon(?:ia|as)?\b/i, 'm49:076'],
    [/\bargentina\b|\bpatagonia\b/i, 'm49:032'],
    [/\baustralia\b|\btasmania\b|\bqueensland\b|\btorres\s+strait\b/i, 'm49:036'],
    [/\bguam\b|\bmariana\b/i, 'm49:316'],
    [/\bindonesia\b|\bjava\b|\bbali\b|\bsumatra\b|\bsimeulue\b|\bsulawesi\b|\bborneo\b|\bmoluku\b|\bmaluku\b|\bflores\b/i, 'm49:360'],
    [/\bvietnam\b|\bviet\s+nam\b/i, 'm49:704'],
    [/\bnorway\b|\bnorse\b|\bs[aá]pmi\b|\bfinnmark\b/i, 'm49:578'],
    [/\bfinland\b|\bfinnish\b|\bkarelia\b|\blapland\b/i, 'm49:246'],
    [/\brussia\b|\brussian\b|\bsiberia\b|\bkamchatka\b|\byakut\b|\bchukchi\b|\burals\b/i, 'm49:643'],
    [/\begypt\b|\bnile\b/i, 'm49:818'],
    [/\biran\b|\bpersia(?:n)?\b/i, 'm49:364'],
    [/\bmorocco\b|\bmaghreb\b|\batlas\s+mountains\b/i, 'm49:504'],
    [/\bkazakhstan\b|\bkazakh\b/i, 'm49:398'],
    [/\bphilippines\b|\bluzon\b|\bmindanao\b|\bvisayas\b|\btagalog\b/i, 'm49:608'],
    [/\bthailand\b|\bisan\b|\bsiam\b/i, 'm49:764'],
    [/\bgermany\b|\bbavaria\b|\bmecklenburg\b|\brhineland\b|\bharz\b|\bsaxony\b|\bswabi/i, 'm49:276'],
    [/\bspain\b|\basturias\b|\bandalusia\b|\bcatalonia\b|\bbasque\b/i, 'm49:724'],
    [/\bportugal\b|\bazores\b/i, 'm49:620'],
    [/\bnetherlands\b|\bdutch\b|\bholland\b/i, 'm49:528'],
    [/\bbelgium\b|\bflanders\b|\bwallonia\b/i, 'm49:056'],
    [/\bswitzerland\b|\bswiss\b|\balps\b|\balpine\b/i, 'm49:756'],
    [/\baustria\b|\btyrol\b|\bstyria\b/i, 'm49:040'],
    [/\bsweden\b|\bswedish\b|\bgotland\b/i, 'm49:752'],
    [/\bdenmark\b|\bdanish\b|\bjutland\b/i, 'm49:208'],
    [/\biceland\b|\bicelandic\b/i, 'm49:352'],
    [/\bczechia\b|\bczech\b|\bbohemia\b|\bmoravia\b/i, 'm49:203'],
    [/\bslovakia\b/i, 'm49:703'],
    [/\bhungary\b|\bhungarian\b/i, 'm49:348'],
    [/\bromania\b|\btransylvania\b|\bwallachia\b/i, 'm49:642'],
    [/\bbulgaria\b/i, 'm49:100'],
    [/\bserbia\b|\bbalkans\b/i, 'm49:688'],
    [/\bcroatia\b|\bdalmatia\b/i, 'm49:191'],
    [/\bslovenia\b/i, 'm49:705'],
    [/\balbania\b/i, 'm49:008'],
    [/\bukraine\b|\bcarpathian\b/i, 'm49:804'],
    [/\bbelarus\b|\bbelarusian\b/i, 'm49:112'],
    [/\blithuania\b|\bvilnius\b|\bbaltic\b/i, 'm49:440'],
    [/\blatvia\b/i, 'm49:428'],
    [/\bestonia\b/i, 'm49:233'],
    [/\bcyprus\b/i, 'm49:196'],
    [/\bmalta\b/i, 'm49:470'],
    [/\bgeorgia\b|\bcaucasus\b/i, 'm49:268'],
    [/\barmenia\b/i, 'm49:051'],
    [/\bazerbaijan\b/i, 'm49:031'],
    [/\bisrael\b|\blevant\b/i, 'm49:376'],
    [/\blebanon\b/i, 'm49:422'],
    [/\bsyria\b/i, 'm49:760'],
    [/\bjordan\b/i, 'm49:400'],
    [/\biraq\b|\bmesopotamia\b|\bbabylon\b|\bsumer\b/i, 'm49:368'],
    [/\byemen\b/i, 'm49:887'],
    [/\boman\b/i, 'm49:512'],
    [/\bafghanistan\b/i, 'm49:004'],
    [/\bpakistan\b|\bsindh\b|\bbalochistan\b/i, 'm49:586'],
    [/\bbangladesh\b/i, 'm49:050'],
    [/\bnepal\b|\bhimalaya\b/i, 'm49:524'],
    [/\bmaldives\b/i, 'm49:462'],
    [/\bbhutan\b/i, 'm49:064'],
    [/\bmyanmar\b|\bburma\b/i, 'm49:104'],
    [/\bcambodia\b|\bkhmer\b/i, 'm49:116'],
    [/\blaos\b|\blao\b/i, 'm49:418'],
    [/\bmalaysia\b|\bmalaya\b|\bsarawak\b|\bsabah\b/i, 'm49:458'],
    [/\bbrunei\b/i, 'm49:096'],
    [/\btimor[-_\s]?leste\b|\beast\s+timor\b/i, 'm49:626'],
    [/\bsingapore\b/i, 'm49:702'],
    [/\bmongolia\b/i, 'm49:496'],
    [/\bturkmenistan\b/i, 'm49:795'],
    [/\buzbekistan\b/i, 'm49:860'],
    [/\bkyrgyzstan\b/i, 'm49:417'],
    [/\btajikistan\b/i, 'm49:762'],
    [/\beritrea\b/i, 'm49:232'],
    [/\bdjibouti\b/i, 'm49:262'],
    [/\brwanda\b/i, 'm49:646'],
    [/\bburundi\b/i, 'm49:108'],
    [/\bcomoros\b/i, 'm49:174'],
    [/\bmauritius\b/i, 'm49:480'],
    [/\br[eé]union\b/i, 'm49:638'],
    [/\bmauritania\b/i, 'm49:478'],
    [/\bgambia\b/i, 'm49:270'],
    [/\beswatini\b|\bswaziland\b/i, 'm49:748'],
    [/\blesotho\b/i, 'm49:426'],
    [/\bbelize\b/i, 'm49:084'],
    [/\bguyana\b/i, 'm49:328'],
    [/\bsuriname\b/i, 'm49:740'],
    [/\bpalau\b/i, 'm49:585'],
    [/\bmicronesia\b|\bfsm\b/i, 'm49:583'],
    [/\bkiribati\b/i, 'm49:296'],
    [/\btuvalu\b/i, 'm49:798'],
    [/\bnauru\b/i, 'm49:520'],
    [/\bethiopia\b|\bhorn\s+of\s+africa\b|\babyssinia\b/i, 'm49:231'],
    [/\bkenya\b|\beast\s+africa\b/i, 'm49:404'],
    [/\btanzania\b|\bzanzibar\b/i, 'm49:834'],
    [/\buganda\b/i, 'm49:800'],
    [/\bsudan\b|\bnubia\b/i, 'm49:729'],
    [/\bsomalia\b/i, 'm49:706'],
    [/\bghana\b|\bashanti\b/i, 'm49:288'],
    [/\bsenegal\b/i, 'm49:686'],
    [/\bmali\b|\bdogon\b|\btimbuktu\b/i, 'm49:466'],
    [/\bniger\b/i, 'm49:562'],
    [/\bbenin\b|\bdahomey\b/i, 'm49:204'],
    [/\btogo\b/i, 'm49:768'],
    [/\bguinea\b/i, 'm49:324'],
    [/\bliberia\b/i, 'm49:430'],
    [/\bcongo\b/i, 'm49:178'],
    [/\bangola\b/i, 'm49:024'],
    [/\bzambia\b/i, 'm49:894'],
    [/\bzimbabwe\b|\bshona\b/i, 'm49:716'],
    [/\bnamibia\b|\bkalahari\b/i, 'm49:516'],
    [/\bbotswana\b/i, 'm49:072'],
    [/\bmozambique\b/i, 'm49:508'],
    [/\bmalawi\b/i, 'm49:454'],
    [/\balgeria\b/i, 'm49:012'],
    [/\btunisia\b/i, 'm49:788'],
    [/\blibya\b/i, 'm49:434'],
    [/\bcanada\b|\bquebec\b|\bst\.\s*lawrence\b|\binuit\b|\bcanadian\s+arctic\b/i, 'm49:124'],
    [/\bgreenland\b|\bkalaallit\b|\bcircumpolar\b|\barctic\b/i, 'm49:304'],
    [/\bguatemala\b|\bmaya\b/i, 'm49:320'],
    [/\bhonduras\b/i, 'm49:340'],
    [/\bnicaragua\b/i, 'm49:558'],
    [/\bpanama\b/i, 'm49:591'],
    [/\bcuba\b/i, 'm49:192'],
    [/\bjamaica\b|\bcaribbean\b/i, 'm49:388'],
    [/\bbarbados\b/i, 'm49:052'],
    [/\bcolombia\b/i, 'm49:170'],
    [/\bvenezuela\b/i, 'm49:862'],
    [/\becuador\b/i, 'm49:218'],
    [/\bbolivia\b|\baltiplano\b/i, 'm49:068'],
    [/\bchile\b|\bmapuche\b|\beaster\s+island\b|\brapa\s+nui\b/i, 'm49:152'],
    [/\bparaguay\b|\bguaran[ií]\b/i, 'm49:600'],
    [/\buruguay\b/i, 'm49:858'],
    [/\bvanuatu\b|\bmelanesia\b/i, 'm49:548'],
    [/\bfiji\b/i, 'm49:242'],
    [/\btonga\b/i, 'm49:776'],
    [/\bsamoa\b|\bpolynesia\b|\boceania\b|\bpacific\b/i, 'm49:882']
  ];

  var MACRO_REGION_TO_M49 = [
    [/\bwest\s+africa\b/i, 'm49:566'],
    [/\bsouthern\s+africa\b|\bsub-saharan\s+africa\b/i, 'm49:710'],
    [/\bnorth\s+africa\b/i, 'm49:818'],
    [/\bsouth\s+asia\b/i, 'm49:356'],
    [/\beast\s+asia\b/i, 'm49:156'],
    [/\bsoutheast\s+asia\b/i, 'm49:360'],
    [/\bcentral\s+asia\b|\beurasian\s+steppe\b/i, 'm49:398'],
    [/\bmediterranean\b/i, 'm49:300'],
    [/\bwestern\s+europe\b/i, 'm49:250'],
    [/\bnorthern\s+europe\b|\bscandinavia\b/i, 'm49:578'],
    [/\beastern\s+europe\b/i, 'm49:616'],
    [/\bmiddle\s+east\b/i, 'm49:364'],
    [/\blatin\s+america\b|\bsouth\s+america\b/i, 'm49:604'],
    [/\beurope(?:an)?\b/i, 'm49:276'],
    [/\bafrica(?:n)?\b/i, 'm49:404'],
    [/\basia(?:n)?\b/i, 'm49:356'],
    [/\bamerica(?:s|n)?\b/i, 'm49:840']
  ];

  var VALID_ROLES = ['all', 'signal', 'control', 'bridge_linked'];
  var REQUIRED_STRINGS = [
    'cluster_id',
    'title',
    'reported_experience',
    'narrative_explanation',
    'practice_or_remedy',
    'biomedical_hypothesis',
    'non_clinical_disclaimer'
  ];

  var state = {
    items: [],
    droppedCount: 0,
    role: 'all',
    domain: 'ALL',
    region: 'ALL',
    condition: 'ALL',
    query: '',
    compareA: '',
    compareB: '',
    compareExplicit: false,
    compareUseFiltered: false,
    page: 1,
    showAll: false,
    compact: false,
    country: 'ALL'
  };

  var isHttpOrigin = window.location.protocol === 'http:' || window.location.protocol === 'https:';

  function $(id) {
    return document.getElementById(id);
  }

  function clearNode(node) {
    while (node.firstChild) {
      node.removeChild(node.firstChild);
    }
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (text !== undefined && text !== null) node.textContent = String(text);
    return node;
  }

  function isNonEmptyString(val) {
    return typeof val === 'string' && val.trim().length > 0;
  }

  function isSafeHttpsUrl(raw) {
    if (!isNonEmptyString(raw)) return false;
    var parsed;
    try {
      parsed = new URL(raw);
    } catch (ignore) {
      return false;
    }
    if (parsed.protocol !== 'https:') return false;
    var host = (parsed.hostname || '').toLowerCase();
    if (!host || host === 'localhost' || host === '127.0.0.1' || host === '::1' || host === '[::1]') {
      return false;
    }
    if (/^10\./.test(host) || /^192\.168\./.test(host) || /^127\./.test(host)) {
      return false;
    }
    if (/^172\.(?:1[6-9]|2[0-9]|3[01])\./.test(host)) {
      return false;
    }
    return true;
  }

  function isSafeRelativeDataUrl(raw) {
    if (!isNonEmptyString(raw)) return false;
    if (raw.indexOf('://') !== -1 || raw.indexOf('//') === 0 || raw.charAt(0) === '/' || raw.indexOf('\\') !== -1) {
      return false;
    }
    if (!/^(?:\.\.\/|\.\/)?[A-Za-z0-9._/-]+\.json$/.test(raw)) {
      return false;
    }
    if (raw.indexOf('../') === 0) {
      if (raw.indexOf('../data/') !== 0 && raw.indexOf('../__test__/') !== 0) {
        return false;
      }
      if (raw.slice(3).indexOf('..') !== -1) {
        return false;
      }
    } else if (raw.indexOf('..') !== -1) {
      return false;
    }
    return true;
  }

  function isNegativeControl(item) {
    if (!item || typeof item !== 'object') return false;
    return /negative[-_\s]control/i.test((item.cluster_id || '') + ' ' + (item.title || ''));
  }

  function deriveClusterDomain(item) {
    if (!item || typeof item !== 'object') return 'nutritional_metabolic';
    if (isNegativeControl(item)) return 'negative_controls';
    if (isNonEmptyString(item.thematic_domain) && Object.prototype.hasOwnProperty.call(DOMAIN_LABELS, item.thematic_domain)) {
      return item.thematic_domain;
    }
    if (item.cluster_id && Object.prototype.hasOwnProperty.call(CLUSTER_DOMAIN_MAP, item.cluster_id)) {
      return CLUSTER_DOMAIN_MAP[item.cluster_id];
    }

    var primaryText = ((item.cluster_id || '') + ' ' + (item.title || '')).replace(/[-_]+/g, ' ');
    var bodyText = [
      item.reported_experience || '',
      item.narrative_explanation || '',
      item.practice_or_remedy || '',
      item.biomedical_hypothesis || '',
      Array.isArray(item.related_conditions) ? item.related_conditions.join(' ') : ''
    ].join(' ');

    var bestDomain = 'nutritional_metabolic';
    var bestScore = 0;

    for (var i = 0; i < DOMAIN_KEYWORD_RULES.length; i++) {
      var rule = DOMAIN_KEYWORD_RULES[i];
      var score = 0;
      for (var j = 0; j < rule.patterns.length; j++) {
        var pat = rule.patterns[j];
        if (pat.test(primaryText)) score += 3;
        if (pat.test(bodyText)) score += 1;
      }
      if (score > bestScore) {
        bestScore = score;
        bestDomain = rule.domain;
      }
    }
    return bestDomain;
  }

  function pushUnique(arr, val) {
    if (!isNonEmptyString(val)) return;
    var trimmed = val.trim();
    for (var i = 0; i < arr.length; i++) {
      if (arr[i].toLowerCase() === trimmed.toLowerCase()) return;
    }
    arr.push(trimmed);
  }

  function detectUnicodeScriptForRun(text) {
    for (var i = 0; i < UNICODE_SCRIPT_DETECTORS.length; i++) {
      var det = UNICODE_SCRIPT_DETECTORS[i];
      if (det.re.test(text)) {
        return det;
      }
    }
    return null;
  }

  function extractLanguageProvenance(item) {
    var languages = [];
    var scripts = [];
    var nativeTerms = [];
    var seenNative = {};

    function addNative(text, lang, script) {
      if (!isNonEmptyString(text)) return;
      var trimmed = text.trim();
      if (seenNative[trimmed]) return;
      seenNative[trimmed] = true;
      nativeTerms.push({ text: trimmed, lang: lang || 'und', script: script || '' });
    }

    var preset = item && item.cluster_id && Object.prototype.hasOwnProperty.call(CLUSTER_LANGUAGE_META, item.cluster_id)
      ? CLUSTER_LANGUAGE_META[item.cluster_id]
      : null;

    if (preset) {
      preset.languages.forEach(function (l) { pushUnique(languages, l); });
      preset.scripts.forEach(function (s) { pushUnique(scripts, s); });
      preset.nativeTerms.forEach(function (nt) { addNative(nt.text, nt.lang, nt.script); });
    }

    var atts = Array.isArray(item && item.attestations) ? item.attestations : [];
    for (var a = 0; a < atts.length; a++) {
      var att = atts[a];
      if (!att || typeof att !== 'object') continue;
      if (isNonEmptyString(att.original_language)) pushUnique(languages, att.original_language);
      if (isNonEmptyString(att.original_script)) pushUnique(scripts, att.original_script);
      var lbl = att.label || '';

      // Parse explicit "Original (Gaeilge):" or "Original (Japanese / Kanji):" notation
      var origMatch = lbl.match(/Original\s*\(([^)]+)\)\s*:/i);
      if (origMatch && isNonEmptyString(origMatch[1])) {
        var parts = origMatch[1].split(/[\/,;]+/);
        for (var p = 0; p < parts.length; p++) {
          if (isNonEmptyString(parts[p])) pushUnique(languages, parts[p]);
        }
      }

      // Detect native non-Latin Unicode runs in attestation label
      NON_LATIN_RUN_RE.lastIndex = 0;
      var runMatch;
      while ((runMatch = NON_LATIN_RUN_RE.exec(lbl)) !== null) {
        var det = detectUnicodeScriptForRun(runMatch[1]);
        if (det) {
          var resolvedLang = det.lang;
          if (det.lang === 'ar' && /persian|farsi|iran/i.test(lbl + ' ' + (att.region || ''))) {
            resolvedLang = 'fa';
          }
          pushUnique(scripts, det.script);
          if (languages.length === 0) pushUnique(languages, det.defaultLanguage);
          addNative(runMatch[1], resolvedLang, det.script);
        }
      }
    }

    // Scan title and attestation labels for Unicode scripts & language names when not already covered by preset
    var scanText = [item.title || '', item.narrative_explanation || '']
      .concat(atts.map(function (x) { return (x.label || '') + ' ' + (x.region || ''); }))
      .join(' ');

    for (var d = 0; d < UNICODE_SCRIPT_DETECTORS.length; d++) {
      var uDet = UNICODE_SCRIPT_DETECTORS[d];
      if (uDet.re.test(scanText)) {
        pushUnique(scripts, uDet.script);
        if (!preset) {
          pushUnique(languages, uDet.defaultLanguage);
        }
      }
    }

    if (!preset || languages.length === 0) {
      for (var k = 0; k < LANGUAGE_NAME_PATTERNS.length; k++) {
        var lp = LANGUAGE_NAME_PATTERNS[k];
        if (lp.re.test(scanText)) {
          pushUnique(languages, lp.name);
          if (lp.script) pushUnique(scripts, lp.script);
        }
      }
    }

    // Detect non-Latin runs in cluster title too
    NON_LATIN_RUN_RE.lastIndex = 0;
    var titleMatch;
    while ((titleMatch = NON_LATIN_RUN_RE.exec(item.title || '')) !== null) {
      var tDet = detectUnicodeScriptForRun(titleMatch[1]);
      if (tDet) {
        pushUnique(scripts, tDet.script);
        addNative(titleMatch[1], tDet.lang, tDet.script);
      }
    }

    if (languages.length === 0) {
      pushUnique(languages, 'Regional vernacular / English paraphrase');
    }
    if (scripts.length === 0) {
      pushUnique(scripts, 'Latin / Oral paraphrase');
    }

    return {
      languages: languages,
      scripts: scripts,
      nativeTerms: nativeTerms,
      preset: preset
    };
  }

  function extractAttestationLang(att, prov) {
    if (!att || typeof att !== 'object') return null;

    if (isNonEmptyString(att.original_language)) {
      return {
        label: 'Original: ' + att.original_language.trim() + (isNonEmptyString(att.original_script) ? ' · ' + att.original_script.trim() : ''),
        lang: 'und',
        native: ''
      };
    }

    var lbl = att.label || '';
    var origMatch = lbl.match(/Original\s*\(([^)]+)\)\s*:/i);
    if (origMatch && isNonEmptyString(origMatch[1])) {
      var detectedDet = detectUnicodeScriptForRun(lbl);
      return {
        label: 'Original: ' + origMatch[1].trim() + (detectedDet ? ' · ' + detectedDet.script : ''),
        lang: detectedDet ? detectedDet.lang : 'und',
        native: ''
      };
    }

    var nonLatinDet = detectUnicodeScriptForRun(lbl);
    if (nonLatinDet) {
      var langCode = nonLatinDet.lang;
      if (langCode === 'ar' && /persian|farsi|iran/i.test(lbl + ' ' + (att.region || ''))) {
        langCode = 'fa';
      }
      return {
        label: 'Script: ' + nonLatinDet.script,
        lang: langCode,
        native: ''
      };
    }

    var combined = lbl + ' ' + (att.region || '');
    if (prov && prov.preset && Array.isArray(prov.preset.attestationHints)) {
      for (var i = 0; i < prov.preset.attestationHints.length; i++) {
        var hint = prov.preset.attestationHints[i];
        if (hint.match.test(combined)) {
          return {
            label: 'Lang: ' + hint.label + (hint.script ? ' · ' + hint.script : ''),
            lang: hint.lang || 'und',
            native: hint.native || ''
          };
        }
      }
    }

    for (var k = 0; k < LANGUAGE_NAME_PATTERNS.length; k++) {
      var lp = LANGUAGE_NAME_PATTERNS[k];
      if (lp.re.test(lbl)) {
        return {
          label: 'Lang: ' + lp.name + (lp.script ? ' · ' + lp.script : ''),
          lang: lp.lang,
          native: ''
        };
      }
    }

    return null;
  }

  function appendRichScriptText(parent, text, fallbackLang) {
    if (!isNonEmptyString(text)) return;
    NON_LATIN_RUN_RE.lastIndex = 0;
    var lastIdx = 0;
    var match;
    while ((match = NON_LATIN_RUN_RE.exec(text)) !== null) {
      if (match.index > lastIdx) {
        parent.appendChild(document.createTextNode(text.slice(lastIdx, match.index)));
      }
      var det = detectUnicodeScriptForRun(match[1]);
      var span = document.createElement('span');
      var code = det ? det.lang : (fallbackLang || 'und');
      if (code === 'ar' && /persian|farsi|iran/i.test(text)) code = 'fa';
      span.setAttribute('lang', code);
      span.setAttribute('dir', 'auto');
      span.textContent = match[1];
      parent.appendChild(span);
      lastIdx = match.index + match[0].length;
    }
    if (lastIdx < text.length) {
      parent.appendChild(document.createTextNode(text.slice(lastIdx)));
    }
  }

  function getPrimaryM49(itemOrId) {
    if (!itemOrId) return '';
    if (typeof itemOrId === 'string') {
      return Object.prototype.hasOwnProperty.call(CLUSTER_PRIMARY_M49, itemOrId)
        ? CLUSTER_PRIMARY_M49[itemOrId]
        : '';
    }
    if (itemOrId.cluster_id && Object.prototype.hasOwnProperty.call(CLUSTER_PRIMARY_M49, itemOrId.cluster_id)) {
      return CLUSTER_PRIMARY_M49[itemOrId.cluster_id];
    }
    if (isNonEmptyString(itemOrId.primary_m49) && /^m49:\d{3}$/.test(itemOrId.primary_m49.trim())) {
      return itemOrId.primary_m49.trim();
    }

    var candidates = [];
    if (Array.isArray(itemOrId.regions)) {
      itemOrId.regions.forEach(function (r) {
        if (isNonEmptyString(r)) candidates.push(r);
      });
    }
    if (Array.isArray(itemOrId.attestations)) {
      itemOrId.attestations.forEach(function (a) {
        if (a && isNonEmptyString(a.region)) candidates.push(a.region);
      });
    }

    for (var i = 0; i < candidates.length; i++) {
      var text = candidates[i];
      for (var j = 0; j < REGION_TO_M49.length; j++) {
        if (REGION_TO_M49[j][0].test(text)) {
          return REGION_TO_M49[j][1];
        }
      }
    }
    for (var m = 0; m < candidates.length; m++) {
      var macroText = candidates[m];
      for (var k = 0; k < MACRO_REGION_TO_M49.length; k++) {
        if (MACRO_REGION_TO_M49[k][0].test(macroText)) {
          return MACRO_REGION_TO_M49[k][1];
        }
      }
    }
    return '';
  }

  function getItemM49List(item) {
    if (!item || typeof item !== 'object') return [];
    if (Array.isArray(item._m49List)) return item._m49List;
    var out = [];
    var seen = {};
    function pushCode(code) {
      if (isNonEmptyString(code) && /^m49:\d{3}$/.test(code) && !seen[code]) {
        seen[code] = true;
        out.push(code);
      }
    }
    pushCode(getPrimaryM49(item));
    var texts = [];
    if (Array.isArray(item.regions)) {
      item.regions.forEach(function (r) { if (isNonEmptyString(r)) texts.push(r); });
    }
    if (Array.isArray(item.attestations)) {
      item.attestations.forEach(function (a) { if (a && isNonEmptyString(a.region)) texts.push(a.region); });
    }
    texts.forEach(function (t) {
      for (var i = 0; i < REGION_TO_M49.length; i++) {
        if (REGION_TO_M49[i][0].test(t)) {
          pushCode(REGION_TO_M49[i][1]);
        }
      }
    });
    item._m49List = out;
    return out;
  }

  function getCountryLabel(m49) {
    if (!isNonEmptyString(m49)) return '';
    var gd = window.AtlasGlobeData;
    var node = gd && gd.nodes && gd.nodes[m49];
    if (node && isNonEmptyString(node.title)) return node.title.trim();
    return m49;
  }

  function validateAttestation(att) {
    if (!att || typeof att !== 'object') return false;
    if (!isNonEmptyString(att.label) || !isNonEmptyString(att.date_or_period) || !isNonEmptyString(att.region)) {
      return false;
    }
    return isSafeHttpsUrl(att.source_url);
  }

  function validateCluster(item) {
    if (!item || typeof item !== 'object') return false;
    if (item.approval_status !== 'APPROVED_SCOPED') return false;
    var care = item.care_stewardship;
    if (!care || typeof care !== 'object') return false;
    if (care.copyright_status !== 'metadata_and_brief_paraphrase_only') return false;
    if (care.indigenous_restricted !== false) return false;
    if (!isSafeHttpsUrl(item.source_url)) return false;

    for (var i = 0; i < REQUIRED_STRINGS.length; i++) {
      if (!isNonEmptyString(item[REQUIRED_STRINGS[i]])) return false;
    }

    if (!Array.isArray(item.regions) || item.regions.length < 1) return false;
    if (!Array.isArray(item.alternative_nonmedical_explanations) || item.alternative_nonmedical_explanations.length < 1) {
      return false;
    }
    if (!Array.isArray(item.attestations) || item.attestations.length < 2) return false;
    for (var j = 0; j < item.attestations.length; j++) {
      if (!validateAttestation(item.attestations[j])) return false;
    }
    return true;
  }

  function buildExternalLink(href, label) {
    var a = document.createElement('a');
    a.href = href;
    a.target = '_blank';
    a.rel = 'noopener noreferrer';
    a.textContent = label;
    return a;
  }

  function updateSummaryStats() {
    var regionSet = {};
    var attCount = 0;
    var controlCount = 0;
    state.items.forEach(function (item) {
      attCount += item.attestations.length;
      if (isNegativeControl(item)) controlCount++;
      item.regions.forEach(function (r) {
        if (isNonEmptyString(r)) regionSet[r.trim()] = true;
      });
    });

    $('statClusters').textContent = String(state.items.length);
    $('statAttestations').textContent = String(attCount);
    $('statRegions').textContent = String(Object.keys(regionSet).length);
    $('statControls').textContent = String(controlCount);
  }

  function populateComparatorSelects() {
    var selectA = $('compareSelectA');
    var selectB = $('compareSelectB');
    if (!selectA || !selectB) return;

    var pool = state.compareUseFiltered ? state.items.filter(matchesFilters) : state.items;
    if (pool.length === 0) pool = state.items;

    var groups = {};
    DOMAIN_ORDER.forEach(function (d) { groups[d] = []; });
    pool.forEach(function (item) {
      var d = item._domain || deriveClusterDomain(item);
      if (!groups[d]) groups[d] = [];
      groups[d].push(item);
    });

    function fillSelect(sel) {
      clearNode(sel);
      DOMAIN_ORDER.forEach(function (d) {
        var list = groups[d];
        if (!list || list.length === 0) return;
        list.sort(function (a, b) {
          return a.title.localeCompare(b.title);
        });
        var optgroup = document.createElement('optgroup');
        optgroup.label = DOMAIN_LABELS[d] + ' (' + list.length + ')';
        list.forEach(function (item) {
          var label = item.title + (item.export_id ? ' (' + item.export_id + ')' : '');
          optgroup.appendChild(new Option(label, item.cluster_id));
        });
        sel.appendChild(optgroup);
      });
    }

    fillSelect(selectA);
    fillSelect(selectB);

    var poolIds = {};
    pool.forEach(function (it) { poolIds[it.cluster_id] = true; });

    if (pool.length >= 2) {
      if (!poolIds[state.compareA]) state.compareA = pool[0].cluster_id;
      if (!poolIds[state.compareB]) {
        state.compareB = pool[1].cluster_id !== state.compareA ? pool[1].cluster_id : pool[0].cluster_id;
      }
    } else if (pool.length === 1) {
      state.compareA = pool[0].cluster_id;
      state.compareB = pool[0].cluster_id;
    }
    selectA.value = state.compareA;
    selectB.value = state.compareB;
  }

  function populateFilterControls() {
    var domainCounts = {};
    DOMAIN_ORDER.forEach(function (d) { domainCounts[d] = 0; });
    var regionCounts = {};
    var countryCounts = {};
    var conditionSet = {};

    state.items.forEach(function (item) {
      var d = item._domain || deriveClusterDomain(item);
      domainCounts[d] = (domainCounts[d] || 0) + 1;
      getItemM49List(item).forEach(function (code) {
        countryCounts[code] = (countryCounts[code] || 0) + 1;
      });
      var seenInItem = {};
      item.regions.forEach(function (r) {
        if (isNonEmptyString(r)) {
          var rt = r.trim();
          if (!seenInItem[rt]) {
            seenInItem[rt] = true;
            regionCounts[rt] = (regionCounts[rt] || 0) + 1;
          }
        }
      });
      if (Array.isArray(item.related_conditions)) {
        item.related_conditions.forEach(function (c) {
          if (isNonEmptyString(c)) conditionSet[c.trim()] = true;
        });
      }
    });

    var domainSelect = $('domainSelect');
    if (domainSelect) {
      clearNode(domainSelect);
      domainSelect.appendChild(new Option('All domains (' + state.items.length + ')', 'ALL'));
      DOMAIN_ORDER.forEach(function (d) {
        var count = domainCounts[d] || 0;
        var opt = new Option(DOMAIN_LABELS[d] + ' (' + count + ')', d);
        if (count === 0) opt.disabled = true;
        domainSelect.appendChild(opt);
      });
      if (state.domain !== 'ALL' && !Object.prototype.hasOwnProperty.call(DOMAIN_LABELS, state.domain)) {
        state.domain = 'ALL';
      }
      domainSelect.value = state.domain;
    }

    var regionSelect = $('regionSelect');
    clearNode(regionSelect);
    regionSelect.appendChild(new Option('All regions', 'ALL'));
    var allRegions = Object.keys(regionCounts).sort();
    var multiRegions = [];
    var singleRegions = [];
    allRegions.forEach(function (reg) {
      if (regionCounts[reg] > 1) multiRegions.push(reg);
      else singleRegions.push(reg);
    });
    if (multiRegions.length > 0 && singleRegions.length > 0) {
      var ogMulti = document.createElement('optgroup');
      ogMulti.label = 'Multi-cluster regions (' + multiRegions.length + ')';
      multiRegions.forEach(function (reg) {
        ogMulti.appendChild(new Option(reg + ' (' + regionCounts[reg] + ')', reg));
      });
      regionSelect.appendChild(ogMulti);

      var ogSingle = document.createElement('optgroup');
      ogSingle.label = 'Single-cluster locales (A–Z) (' + singleRegions.length + ')';
      singleRegions.forEach(function (reg) {
        ogSingle.appendChild(new Option(reg, reg));
      });
      regionSelect.appendChild(ogSingle);
    } else {
      allRegions.forEach(function (reg) {
        regionSelect.appendChild(new Option(reg, reg));
      });
    }
    if (state.region !== 'ALL' && !regionCounts[state.region]) {
      // Try case-insensitive fallback match before resetting to ALL
      var targetLower = state.region.toLowerCase();
      var matchedRegion = '';
      for (var i = 0; i < allRegions.length; i++) {
        if (allRegions[i].toLowerCase() === targetLower) {
          matchedRegion = allRegions[i];
          break;
        }
      }
      state.region = matchedRegion || 'ALL';
    }
    regionSelect.value = state.region;

    var countryEntries = Object.keys(countryCounts).map(function (code) {
      return { code: code, label: getCountryLabel(code), count: countryCounts[code] };
    }).sort(function (a, b) {
      return a.label.localeCompare(b.label);
    });
    if (state.country !== 'ALL' && !countryCounts[state.country]) {
      var cLower = state.country.toLowerCase();
      var matchedCountry = '';
      for (var ci = 0; ci < countryEntries.length; ci++) {
        if (countryEntries[ci].label.toLowerCase() === cLower || countryEntries[ci].code.toLowerCase() === cLower) {
          matchedCountry = countryEntries[ci].code;
          break;
        }
      }
      state.country = matchedCountry || 'ALL';
    }
    [$('countrySelect'), $('mapCountrySelect')].forEach(function (sel, sIdx) {
      if (!sel) return;
      clearNode(sel);
      sel.appendChild(new Option((sIdx === 1 ? 'All countries (' + state.items.length + ')' : 'All countries (' + state.items.length + ')'), 'ALL'));
      countryEntries.forEach(function (entry) {
        sel.appendChild(new Option(entry.label + ' (' + entry.count + ')', entry.code));
      });
      sel.value = state.country;
    });

    var condSelect = $('conditionSelect');
    clearNode(condSelect);
    condSelect.appendChild(new Option('All clusters (including unlinked)', 'ALL'));
    Object.keys(conditionSet).sort().forEach(function (cond) {
      condSelect.appendChild(new Option(CONDITION_LABELS[cond] || cond, cond));
    });
    if (state.condition !== 'ALL' && !conditionSet[state.condition]) state.condition = 'ALL';
    condSelect.value = state.condition;

    if (state.items.length >= 2) {
      if (!findCluster(state.compareA)) state.compareA = state.items[0].cluster_id;
      if (!findCluster(state.compareB)) state.compareB = state.items[1].cluster_id;
    } else if (state.items.length === 1) {
      state.compareA = state.items[0].cluster_id;
      state.compareB = state.items[0].cluster_id;
    }
    populateComparatorSelects();
  }

  function findCluster(id) {
    if (!id) return null;
    for (var i = 0; i < state.items.length; i++) {
      if (state.items[i].cluster_id === id || state.items[i].export_id === id) {
        return state.items[i];
      }
    }
    return null;
  }

  function isUnfilteredBrowse() {
    return state.role === 'all' &&
      state.domain === 'ALL' &&
      state.country === 'ALL' &&
      state.region === 'ALL' &&
      state.condition === 'ALL' &&
      !state.query.trim();
  }

  function paginateItems(filtered) {
    var total = filtered.length;
    var canPaginate = isUnfilteredBrowse() && total > PAGE_SIZE;
    if (!canPaginate || state.showAll) {
      return {
        items: filtered,
        total: total,
        start: total ? 1 : 0,
        end: total,
        page: 1,
        totalPages: 1,
        paginated: false,
        canPaginate: canPaginate
      };
    }
    var totalPages = Math.max(1, Math.ceil(total / PAGE_SIZE));
    if (state.page > totalPages) state.page = totalPages;
    if (state.page < 1) state.page = 1;
    var startIdx = (state.page - 1) * PAGE_SIZE;
    var endIdx = Math.min(total, startIdx + PAGE_SIZE);
    return {
      items: filtered.slice(startIdx, endIdx),
      total: total,
      start: startIdx + 1,
      end: endIdx,
      page: state.page,
      totalPages: totalPages,
      paginated: true,
      canPaginate: true
    };
  }

  function matchesFilters(item) {
    if (state.role === 'control' && !isNegativeControl(item)) return false;
    if (state.role === 'signal' && isNegativeControl(item)) return false;
    if (state.role === 'bridge_linked') {
      if (!Array.isArray(item.related_conditions) || item.related_conditions.length === 0) return false;
    }

    var domainKey = item._domain || deriveClusterDomain(item);
    if (state.domain !== 'ALL' && domainKey !== state.domain) return false;

    if (state.country !== 'ALL' && getItemM49List(item).indexOf(state.country) === -1) return false;

    if (state.region !== 'ALL' && item.regions.indexOf(state.region) === -1) return false;

    if (state.condition !== 'ALL') {
      if (!Array.isArray(item.related_conditions) || item.related_conditions.indexOf(state.condition) === -1) {
        return false;
      }
    }

    if (state.query.trim()) {
      var q = state.query.trim().toLowerCase();
      var prov = item._langProv || extractLanguageProvenance(item);
      var langHaystack = prov.languages.join(' ') + ' ' +
        prov.scripts.join(' ') + ' ' +
        prov.nativeTerms.map(function (nt) { return nt.text; }).join(' ');
      var haystack = [
        item.export_id || '',
        item.cluster_id,
        item.title,
        DOMAIN_LABELS[domainKey] || '',
        item.regions.join(' '),
        langHaystack,
        item.reported_experience,
        item.narrative_explanation,
        item.practice_or_remedy,
        item.biomedical_hypothesis,
        item.alternative_nonmedical_explanations.join(' '),
        (item.negative_controls || []).join(' '),
        item.uncertainty_note || '',
        item.attestations.map(function (a) {
          return a.label + ' ' + a.region + ' ' + a.date_or_period + ' ' + a.source_url + ' ' +
            (a.original_language || '') + ' ' + (a.original_script || '');
        }).join(' ')
      ].join(' ').toLowerCase();
      if (haystack.indexOf(q) === -1) return false;
    }

    return true;
  }

  function syncRoleChips() {
    var chips = document.querySelectorAll('#roleChips .role-chip');
    for (var i = 0; i < chips.length; i++) {
      var chip = chips[i];
      var pressed = chip.getAttribute('data-role') === state.role;
      chip.setAttribute('aria-pressed', pressed ? 'true' : 'false');
    }
  }

  function syncDensityToggle() {
    var btn = $('densityToggleBtn');
    var container = $('clustersContainer');
    if (btn) {
      btn.setAttribute('aria-pressed', state.compact ? 'true' : 'false');
      btn.textContent = state.compact ? 'Detailed view' : 'Compact view';
    }
    if (container) {
      if (state.compact) {
        container.classList.add('clusters-compact');
      } else {
        container.classList.remove('clusters-compact');
      }
    }
  }

  function syncUrlState() {
    if (!isHttpOrigin) return;
    try {
      var params = new URLSearchParams(window.location.search);
      if (state.role && state.role !== 'all') params.set('role', state.role);
      else params.delete('role');
      if (state.domain && state.domain !== 'ALL') params.set('domain', state.domain);
      else params.delete('domain');
      if (state.country && state.country !== 'ALL') params.set('country', state.country);
      else params.delete('country');
      if (state.region && state.region !== 'ALL') params.set('region', state.region);
      else params.delete('region');
      if (state.condition && state.condition !== 'ALL') params.set('condition', state.condition);
      else params.delete('condition');
      if (state.query.trim()) params.set('q', state.query.trim());
      else params.delete('q');
      if (state.compareExplicit && state.compareA) params.set('compareA', state.compareA);
      else if (!state.compareExplicit) params.delete('compareA');
      if (state.compareExplicit && state.compareB) params.set('compareB', state.compareB);
      else if (!state.compareExplicit) params.delete('compareB');
      var qs = params.toString();
      var nextUrl = window.location.pathname + (qs ? '?' + qs : '') + window.location.hash;
      var currentUrl = window.location.pathname + window.location.search + window.location.hash;
      if (nextUrl !== currentUrl) {
        window.history.replaceState(null, '', nextUrl);
      }
    } catch (ignore) {
      // Ignore History API restrictions
    }
  }

  function buildComparatorColumn(item, slotLabel) {
    var isCtrl = isNegativeControl(item);
    var domainKey = item._domain || deriveClusterDomain(item);
    var col = el('article', 'compare-col' + (isCtrl ? ' compare-col-control' : ''));
    var header = el('div', 'compare-col-header');
    header.appendChild(el('span', 'badge ' + (isCtrl ? 'badge-control' : 'badge-signal'), isCtrl ? 'Negative control' : 'Exploratory signal'));
    header.appendChild(el('span', 'badge badge-domain badge-domain-' + domainKey, DOMAIN_LABELS[domainKey] || domainKey));
    header.appendChild(el('span', 'badge badge-export', slotLabel + (item.export_id ? ' · ' + item.export_id : '')));
    col.appendChild(header);
    col.appendChild(el('h3', '', item.title));

    function addField(label, text) {
      var wrap = el('div', 'compare-field');
      wrap.appendChild(el('span', 'compare-field-label', label));
      wrap.appendChild(el('p', '', text));
      col.appendChild(wrap);
    }

    addField('Regions', item.regions.join(' · '));
    addField('Reported experience', item.reported_experience);
    addField('Cultural / narrative explanation', item.narrative_explanation);
    addField('Candidate biomedical hypothesis', item.biomedical_hypothesis);

    var altWrap = el('div', 'compare-field');
    altWrap.appendChild(el('span', 'compare-field-label', 'Alternative nonmedical explanations'));
    var altList = el('ul');
    item.alternative_nonmedical_explanations.forEach(function (alt) {
      altList.appendChild(el('li', '', alt));
    });
    altWrap.appendChild(altList);
    col.appendChild(altWrap);

    if (Array.isArray(item.negative_controls) && item.negative_controls.length > 0) {
      var ctrlWrap = el('div', 'compare-field');
      ctrlWrap.appendChild(el('span', 'compare-field-label', 'Negative controls'));
      var ctrlList = el('ul');
      item.negative_controls.forEach(function (nc) {
        ctrlList.appendChild(el('li', '', nc));
      });
      ctrlWrap.appendChild(ctrlList);
      col.appendChild(ctrlWrap);
    }

    return col;
  }

  function renderComparator() {
    var grid = $('comparatorGrid');
    clearNode(grid);
    var itemA = findCluster(state.compareA);
    var itemB = findCluster(state.compareB);
    if (!itemA || !itemB) {
      grid.appendChild(el('p', 'empty-state', 'Need at least one approved cluster to display the comparator.'));
      return;
    }
    grid.appendChild(buildComparatorColumn(itemA, 'A'));
    grid.appendChild(buildComparatorColumn(itemB, 'B'));
  }

  function buildLayerBox(titleText, bodyText, extraClass, showNonAdviceBadge) {
    var box = el('div', 'layer-box ' + extraClass);
    var heading = el('h4', 'layer-title', titleText);
    if (showNonAdviceBadge) {
      heading.appendChild(el('span', 'badge-non-advice', 'Historical only · Not advice'));
    }
    box.appendChild(heading);
    var p = el('p');
    appendRichScriptText(p, bodyText);
    box.appendChild(p);
    return box;
  }

  function buildLanguageProvenanceRow(prov) {
    var row = el('div', 'language-provenance-row');
    row.setAttribute('aria-label', 'Attested languages and scripts');
    row.appendChild(el('span', 'language-provenance-label', 'Languages & scripts:'));

    var pills = [];
    for (var i = 0; i < prov.nativeTerms.length && i < 2; i++) {
      var nt = prov.nativeTerms[i];
      var nativePill = el('span', 'badge-lang');
      var nativeSpan = el('span', 'badge-lang-native', nt.text);
      nativeSpan.setAttribute('lang', nt.lang);
      nativeSpan.setAttribute('dir', 'auto');
      nativePill.appendChild(nativeSpan);
      if (nt.script) {
        nativePill.appendChild(el('span', 'badge-lang-script', '· ' + nt.script));
      }
      pills.push(nativePill);
    }

    prov.languages.forEach(function (langName) {
      var langPill = el('span', 'badge-lang');
      appendRichScriptText(langPill, langName);
      pills.push(langPill);
    });

    if (prov.scripts.length > 0 && prov.nativeTerms.length === 0) {
      pills.push(el('span', 'badge-lang', 'Script: ' + prov.scripts.join(', ')));
    }

    pills.forEach(function (pill, idx) {
      if (idx >= 2) {
        pill.classList.add('badge-lang-extra');
      }
      row.appendChild(pill);
    });

    if (pills.length > 2) {
      row.appendChild(el('span', 'badge-lang-more', '+' + (pills.length - 2)));
    }

    return row;
  }

  function buildClusterCard(item) {
    var isCtrl = isNegativeControl(item);
    var domainKey = item._domain || deriveClusterDomain(item);
    var prov = item._langProv || extractLanguageProvenance(item);

    var card = el('article', 'cluster-card' + (isCtrl ? ' cluster-card-control' : ''));
    card.id = 'cluster-' + item.cluster_id;
    card.setAttribute('data-cluster-id', item.cluster_id);
    card.setAttribute('data-domain', domainKey);

    var headerTop = el('div', 'cluster-header-top');
    var badges = el('div', 'cluster-badges');
    badges.appendChild(el('span', 'badge ' + (isCtrl ? 'badge-control' : 'badge-signal'), isCtrl ? 'Negative-control calibration' : 'Exploratory hypothesis cluster'));
    badges.appendChild(el('span', 'badge badge-domain badge-domain-' + domainKey, DOMAIN_LABELS[domainKey] || domainKey));
    if (item.export_id) {
      badges.appendChild(el('span', 'badge badge-export', item.export_id));
    }
    headerTop.appendChild(badges);
    headerTop.appendChild(el('span', 'attestation-region', item.attestations.length + ' dated attestation' + (item.attestations.length === 1 ? '' : 's')));
    card.appendChild(headerTop);

    var titleEl = el('h3', 'cluster-title');
    appendRichScriptText(titleEl, item.title);
    card.appendChild(titleEl);
    card.appendChild(el('p', 'cluster-slug', item.cluster_id));

    var regionsUl = el('ul', 'region-tags');
    regionsUl.setAttribute('aria-label', 'Regions');
    item.regions.forEach(function (r) {
      regionsUl.appendChild(el('li', 'region-tag', r));
    });
    card.appendChild(regionsUl);

    card.appendChild(buildLanguageProvenanceRow(prov));

    var layers = el('div', 'cluster-layers');
    layers.appendChild(buildLayerBox('1. Reported experience', item.reported_experience, 'layer-box-experience', false));
    layers.appendChild(buildLayerBox('2. Cultural / narrative explanation', item.narrative_explanation, 'layer-box-narrative', false));
    layers.appendChild(buildLayerBox('3. Historical practice or remedy', item.practice_or_remedy, 'layer-box-practice', true));

    var grid = el('div', 'layer-grid');
    grid.appendChild(buildLayerBox('4. Candidate biomedical hypothesis', item.biomedical_hypothesis, 'layer-box-hypothesis', false));

    var altBox = el('div', 'layer-box layer-box-alternatives');
    altBox.appendChild(el('h4', 'layer-title', '5. Alternative nonmedical explanations'));
    var altUl = el('ul');
    item.alternative_nonmedical_explanations.forEach(function (alt) {
      var li = el('li');
      appendRichScriptText(li, alt);
      altUl.appendChild(li);
    });
    altBox.appendChild(altUl);
    grid.appendChild(altBox);
    layers.appendChild(grid);
    card.appendChild(layers);

    var hasControls = Array.isArray(item.negative_controls) && item.negative_controls.length > 0;
    var hasUncertainty = isNonEmptyString(item.uncertainty_note);
    if (hasControls || hasUncertainty) {
      var cu = el('div', 'controls-uncertainty');
      if (hasControls) {
        cu.appendChild(el('div', 'controls-heading', 'Negative controls & non-conflation notes'));
        var ncUl = el('ul');
        item.negative_controls.forEach(function (nc) {
          var ncLi = el('li');
          appendRichScriptText(ncLi, nc);
          ncUl.appendChild(ncLi);
        });
        cu.appendChild(ncUl);
      }
      if (hasUncertainty) {
        var uP = el('p');
        var uStrong = el('strong', '', 'Uncertainty: ');
        uP.appendChild(uStrong);
        uP.appendChild(document.createTextNode(item.uncertainty_note));
        cu.appendChild(uP);
      }
      card.appendChild(cu);
    }

    var attSection = el('div', 'attestations-section');
    attSection.appendChild(el('h4', 'attestations-heading', 'Dated attestation timeline'));
    var timeline = el('ol', 'attestation-timeline');
    item.attestations.forEach(function (att) {
      var li = el('li', 'attestation-item');
      var meta = el('div', 'attestation-meta');
      meta.appendChild(el('span', 'attestation-date', att.date_or_period));
      meta.appendChild(el('span', 'attestation-region', att.region));
      var attLang = extractAttestationLang(att, prov);
      if (attLang) {
        var langChip = el('span', 'attestation-lang');
        appendRichScriptText(langChip, attLang.label, attLang.lang);
        if (attLang.native) {
          langChip.appendChild(document.createTextNode(' · '));
          var nSpan = document.createElement('span');
          nSpan.setAttribute('lang', attLang.lang || 'und');
          nSpan.setAttribute('dir', 'auto');
          nSpan.textContent = attLang.native;
          langChip.appendChild(nSpan);
        }
        meta.appendChild(langChip);
      }
      li.appendChild(meta);
      var lblP = el('p', 'attestation-label');
      appendRichScriptText(lblP, att.label, attLang ? attLang.lang : 'und');
      li.appendChild(lblP);
      var linkLabel = att.source_url;
      try {
        linkLabel = 'Source: ' + new URL(att.source_url).hostname;
      } catch (ignore) {
        linkLabel = 'Open citation';
      }
      li.appendChild(buildExternalLink(att.source_url, linkLabel));
      timeline.appendChild(li);
    });
    attSection.appendChild(timeline);
    card.appendChild(attSection);

    var cross = el('div', 'cluster-crosslinks no-print');
    if (Array.isArray(item.related_conditions) && item.related_conditions.length > 0) {
      cross.appendChild(el('span', 'crosslink-note', 'Related clinical education (separate track):'));
      item.related_conditions.forEach(function (cond) {
        var bridgeLink = el('a', '', (CONDITION_LABELS[cond] || cond) + ' in Guideline Bridge');
        bridgeLink.href = '../bridge/?condition=' + encodeURIComponent(cond);
        cross.appendChild(bridgeLink);
      });
    }
    var globeLink = el('a', 'cluster-globe-link', 'View on Globe');
    globeLink.href = buildGlobeUrl(item);
    cross.appendChild(globeLink);
    var mapBtn = el('button', 'btn-secondary btn-compact cluster-map-btn', 'Locate on Parchment Map');
    mapBtn.type = 'button';
    mapBtn.addEventListener('click', function () {
      if (window.FolkloreMap && typeof window.FolkloreMap.focusCluster === 'function') {
        window.FolkloreMap.focusCluster(item.cluster_id);
        var mapEl = $('folkloreMapSection');
        if (mapEl && typeof mapEl.scrollIntoView === 'function') {
          var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          mapEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      }
    });
    cross.appendChild(mapBtn);
    card.appendChild(cross);

    var footer = el('div', 'cluster-footer');
    var careP = el('div');
    careP.appendChild(el('strong', '', 'CARE stewardship: '));
    careP.appendChild(document.createTextNode(
      'Metadata and brief paraphrase only (indigenous_restricted: false). ' +
      (item.care_stewardship.attribution_note || '')
    ));
    footer.appendChild(careP);

    if (isNonEmptyString(item.reviewed_by) && isNonEmptyString(item.reviewed_at)) {
      var revP = el('div');
      revP.appendChild(el('strong', '', 'Review status: '));
      revP.appendChild(document.createTextNode('APPROVED_SCOPED · ' + item.reviewed_by + ' · ' + item.reviewed_at.slice(0, 10)));
      footer.appendChild(revP);
    }

    footer.appendChild(el('div', 'cluster-disclaimer-line', item.non_clinical_disclaimer));
    card.appendChild(footer);

    return card;
  }

  function scrollToShowcaseTop() {
    var section = $('showcaseSection');
    if (!section || typeof section.scrollIntoView !== 'function') return;
    var prefersReduced = typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    section.scrollIntoView({
      behavior: prefersReduced ? 'auto' : 'smooth',
      block: 'start'
    });
  }

  function renderPaginationBar(pageInfo) {
    var bar = $('paginationBar');
    if (!bar) return;
    clearNode(bar);

    if (!pageInfo.canPaginate) {
      bar.hidden = true;
      return;
    }

    bar.hidden = false;
    var nav = el('div', 'pagination-nav');

    if (pageInfo.paginated) {
      bar.appendChild(el(
        'p',
        'pagination-info',
        'Page ' + pageInfo.page + ' of ' + pageInfo.totalPages + ' · Showing ' + pageInfo.start + '–' + pageInfo.end + ' of ' + pageInfo.total + ' clusters'
      ));

      var prevBtn = el('button', 'btn-secondary btn-compact', 'Previous');
      prevBtn.type = 'button';
      prevBtn.id = 'prevPageBtn';
      prevBtn.disabled = pageInfo.page <= 1;
      prevBtn.addEventListener('click', function () {
        if (state.page > 1) {
          state.page--;
          renderClusters();
          scrollToShowcaseTop();
        }
      });
      nav.appendChild(prevBtn);

      if (pageInfo.totalPages > 5) {
        var pagesWrap = el('div', 'pagination-pages');
        var windowPages = [];
        var seenPage = {};
        function addPageNum(p) {
          if (p >= 1 && p <= pageInfo.totalPages && !seenPage[p]) {
            seenPage[p] = true;
            windowPages.push(p);
          }
        }
        addPageNum(1);
        for (var wp = pageInfo.page - 1; wp <= pageInfo.page + 1; wp++) addPageNum(wp);
        addPageNum(pageInfo.totalPages);
        windowPages.sort(function (a, b) { return a - b; });

        var lastP = 0;
        windowPages.forEach(function (pNum) {
          if (lastP && pNum - lastP > 1) {
            pagesWrap.appendChild(el('span', 'page-ellipsis', '…'));
          }
          var pBtn = el('button', 'btn-secondary btn-compact page-num-btn', String(pNum));
          pBtn.type = 'button';
          if (pNum === pageInfo.page) {
            pBtn.setAttribute('aria-current', 'page');
          }
          pBtn.addEventListener('click', function () {
            if (state.page !== pNum) {
              state.page = pNum;
              renderClusters();
              scrollToShowcaseTop();
            }
          });
          pagesWrap.appendChild(pBtn);
          lastP = pNum;
        });
        nav.appendChild(pagesWrap);

        var jumpWrap = el('div', 'page-jump-wrap');
        var jumpLabel = el('label', 'page-jump-label', 'Jump to page');
        jumpLabel.setAttribute('for', 'pageJumpSelect');
        var jumpSel = document.createElement('select');
        jumpSel.id = 'pageJumpSelect';
        jumpSel.className = 'page-jump-select';
        jumpSel.setAttribute('aria-label', 'Jump to page');
        for (var jp = 1; jp <= pageInfo.totalPages; jp++) {
          jumpSel.appendChild(new Option('Page ' + jp, String(jp)));
        }
        jumpSel.value = String(pageInfo.page);
        jumpSel.addEventListener('change', function () {
          var target = parseInt(jumpSel.value, 10);
          if (target >= 1 && target <= pageInfo.totalPages && target !== state.page) {
            state.page = target;
            renderClusters();
            scrollToShowcaseTop();
          }
        });
        jumpWrap.appendChild(jumpLabel);
        jumpWrap.appendChild(jumpSel);
        nav.appendChild(jumpWrap);
      }

      var nextBtn = el('button', 'btn-secondary btn-compact', 'Next');
      nextBtn.type = 'button';
      nextBtn.id = 'nextPageBtn';
      nextBtn.disabled = pageInfo.page >= pageInfo.totalPages;
      nextBtn.addEventListener('click', function () {
        if (state.page < pageInfo.totalPages) {
          state.page++;
          renderClusters();
          scrollToShowcaseTop();
        }
      });
      nav.appendChild(nextBtn);

      var showAllBtn = el('button', 'btn-primary btn-compact', 'Show all ' + pageInfo.total);
      showAllBtn.type = 'button';
      showAllBtn.id = 'toggleShowAllBtn';
      showAllBtn.addEventListener('click', function () {
        state.showAll = true;
        renderClusters();
      });
      nav.appendChild(showAllBtn);
    } else {
      bar.appendChild(el('p', 'pagination-info', 'Showing all ' + pageInfo.total + ' clusters'));

      var paginateBtn = el('button', 'btn-secondary btn-compact', 'Paginate (' + PAGE_SIZE + ' per page)');
      paginateBtn.type = 'button';
      paginateBtn.id = 'toggleShowAllBtn';
      paginateBtn.addEventListener('click', function () {
        state.showAll = false;
        state.page = 1;
        renderClusters();
        scrollToShowcaseTop();
      });
      nav.appendChild(paginateBtn);
    }

    bar.appendChild(nav);
  }

  function renderClusters() {
    var container = $('clustersContainer');
    clearNode(container);

    var filtered = state.items.filter(matchesFilters);
    var pageInfo = paginateItems(filtered);

    var summary;
    if (pageInfo.paginated) {
      summary = 'Showing ' + pageInfo.start + '–' + pageInfo.end + ' of ' + state.items.length +
        ' approved folklore cluster' + (state.items.length === 1 ? '' : 's') +
        ' (unfiltered browse; select a domain, region, or search to see all matching results at once).';
    } else {
      summary = 'Showing ' + filtered.length + ' of ' + state.items.length +
        ' approved folklore cluster' + (state.items.length === 1 ? '' : 's') + '.';
    }
    if (state.droppedCount > 0) {
      summary += ' (' + state.droppedCount + ' record' + (state.droppedCount === 1 ? '' : 's') + ' excluded by client safety checks.)';
    }
    $('resultSummary').textContent = summary;

    if (filtered.length === 0) {
      container.appendChild(el('p', 'empty-state', 'No curated clusters match these filters. Try clearing your search or selecting "All clusters".'));
      renderPaginationBar(pageInfo);
      return;
    }

    pageInfo.items.forEach(function (item) {
      container.appendChild(buildClusterCard(item));
    });
    renderPaginationBar(pageInfo);
  }

  function buildGlobeUrl(itemOrId) {
    var clusterId = typeof itemOrId === 'string' ? itemOrId : (itemOrId && itemOrId.cluster_id ? itemOrId.cluster_id : '');
    var m49 = getPrimaryM49(itemOrId);
    if (m49) {
      return '../atlas/?focus=' + m49 + '&layer=folklore&folklore=' + encodeURIComponent(clusterId);
    }
    return '../atlas/?layer=folklore&folklore=' + encodeURIComponent(clusterId);
  }

  function parseHashClusterId() {
    var raw = window.location.hash || '';
    if (!raw || raw === '#') return '';
    var val = raw.charAt(0) === '#' ? raw.slice(1) : raw;
    try {
      val = decodeURIComponent(val);
    } catch (ignore) {
      // Keep raw hash fragment if percent-encoding is malformed.
    }
    val = val.trim();
    if (!val) return '';
    if (val.indexOf('cluster-') === 0) {
      val = val.slice('cluster-'.length);
    }
    return val;
  }

  function resolveDeepLinkClusterId(preferHash) {
    var params = new URLSearchParams(window.location.search);
    var queryCluster = params.get('cluster');
    if (queryCluster) queryCluster = queryCluster.trim();
    var hashCluster = parseHashClusterId();
    if (preferHash) {
      return hashCluster || queryCluster || '';
    }
    return queryCluster || hashCluster || '';
  }

  function focusClusterById(rawId) {
    if (!isNonEmptyString(rawId)) return;
    var item = findCluster(rawId.trim());
    if (!item) return;

    var needsRerender = false;
    if (!matchesFilters(item)) {
      state.role = 'all';
      state.domain = 'ALL';
      state.region = 'ALL';
      state.condition = 'ALL';
      state.query = '';
      state.page = 1;
      state.showAll = false;
      var searchInput = $('searchInput');
      var domainSelect = $('domainSelect');
      var regionSelect = $('regionSelect');
      var conditionSelect = $('conditionSelect');
      if (searchInput) searchInput.value = '';
      if (domainSelect) domainSelect.value = 'ALL';
      if (regionSelect) regionSelect.value = 'ALL';
      if (conditionSelect) conditionSelect.value = 'ALL';
      syncRoleChips();
      needsRerender = true;
    }

    var filtered = state.items.filter(matchesFilters);
    var idx = filtered.indexOf(item);
    if (idx !== -1 && isUnfilteredBrowse() && filtered.length > PAGE_SIZE && !state.showAll) {
      var targetPage = Math.floor(idx / PAGE_SIZE) + 1;
      if (targetPage !== state.page) {
        state.page = targetPage;
        needsRerender = true;
      }
    }

    if (needsRerender || !document.getElementById('cluster-' + item.cluster_id)) {
      renderClusters();
    }

    var target = document.getElementById('cluster-' + item.cluster_id);
    if (!target) return;

    var prevFocused = document.querySelectorAll('.cluster-card-focused');
    for (var i = 0; i < prevFocused.length; i++) {
      prevFocused[i].classList.remove('cluster-card-focused');
    }
    target.classList.add('cluster-card-focused');

    var prefersReduced = false;
    if (typeof window.matchMedia === 'function') {
      prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    }
    if (typeof target.scrollIntoView === 'function') {
      target.scrollIntoView({
        behavior: prefersReduced ? 'auto' : 'smooth',
        block: 'start'
      });
    }
  }

  function setCountryFilter(code) {
    state.country = code || 'ALL';
    if ($('countrySelect')) $('countrySelect').value = state.country;
    if ($('mapCountrySelect')) $('mapCountrySelect').value = state.country;
    onFilterChanged();
  }

  function syncMapFilter() {
    if (!window.FolkloreMap || typeof window.FolkloreMap.update !== 'function') return;
    var filteredList = state.items.filter(matchesFilters);
    var filteredSet = new Set();
    filteredList.forEach(function (it) { filteredSet.add(it.cluster_id); });
    window.FolkloreMap.update({
      items: state.items,
      filteredIds: filteredSet,
      activeCountry: state.country,
      activeCountryName: state.country !== 'ALL' ? getCountryLabel(state.country) : '',
      getPrimaryM49: getPrimaryM49,
      getItemM49List: getItemM49List,
      domainLabels: DOMAIN_LABELS,
      onCountryChange: setCountryFilter,
      onCompare: function (idA, idB) {
        state.compareA = idA;
        state.compareB = idB;
        state.compareExplicit = true;
        state.compareUseFiltered = false;
        if ($('compareUseFilteredToggle')) $('compareUseFilteredToggle').checked = false;
        if ($('compareSelectA')) $('compareSelectA').value = idA;
        if ($('compareSelectB')) $('compareSelectB').value = idB;
        renderComparator();
        syncUrlState();
        var cmpEl = $('comparatorSection');
        if (cmpEl && typeof cmpEl.scrollIntoView === 'function') {
          var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          cmpEl.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth', block: 'start' });
        }
      },
      onFocusCluster: function (cid) {
        focusClusterById(cid);
      }
    });
  }

  function onFilterChanged() {
    state.page = 1;
    state.showAll = false;
    if (state.compareUseFiltered) {
      populateComparatorSelects();
      renderComparator();
    }
    renderClusters();
    syncMapFilter();
    syncUrlState();
  }

  function renderAll() {
    syncRoleChips();
    syncDensityToggle();
    renderComparator();
    renderClusters();
    syncMapFilter();
  }

  function applyInitialParams() {
    var params = new URLSearchParams(window.location.search);
    var role = params.get('role');
    if (role && VALID_ROLES.indexOf(role) !== -1) state.role = role;
    var domain = params.get('domain');
    if (domain && Object.prototype.hasOwnProperty.call(DOMAIN_LABELS, domain)) state.domain = domain;
    var country = params.get('country');
    if (isNonEmptyString(country)) state.country = country.trim();
    var region = params.get('region');
    if (isNonEmptyString(region)) state.region = region;
    var cond = params.get('condition');
    if (isNonEmptyString(cond)) state.condition = cond;
    var q = params.get('q');
    if (typeof q === 'string') state.query = q;
    var cA = params.get('compareA');
    if (isNonEmptyString(cA)) {
      state.compareA = cA;
      state.compareExplicit = true;
    }
    var cB = params.get('compareB');
    if (isNonEmptyString(cB)) {
      state.compareB = cB;
      state.compareExplicit = true;
    }
  }

  function wireEvents() {
    var chips = document.querySelectorAll('#roleChips .role-chip');
    for (var i = 0; i < chips.length; i++) {
      chips[i].addEventListener('click', function (ev) {
        var nextRole = ev.currentTarget.getAttribute('data-role') || 'all';
        if (VALID_ROLES.indexOf(nextRole) !== -1) {
          state.role = nextRole;
          syncRoleChips();
          onFilterChanged();
        }
      });
    }

    $('searchInput').addEventListener('input', function (ev) {
      state.query = ev.target.value || '';
      onFilterChanged();
    });
    if ($('domainSelect')) {
      $('domainSelect').addEventListener('change', function (ev) {
        state.domain = ev.target.value || 'ALL';
        onFilterChanged();
      });
    }
    if ($('countrySelect')) {
      $('countrySelect').addEventListener('change', function (ev) {
        setCountryFilter(ev.target.value || 'ALL');
      });
    }
    if ($('mapCountrySelect')) {
      $('mapCountrySelect').addEventListener('change', function (ev) {
        setCountryFilter(ev.target.value || 'ALL');
      });
    }
    $('regionSelect').addEventListener('change', function (ev) {
      state.region = ev.target.value || 'ALL';
      onFilterChanged();
    });
    $('conditionSelect').addEventListener('change', function (ev) {
      state.condition = ev.target.value || 'ALL';
      onFilterChanged();
    });

    if ($('densityToggleBtn')) {
      $('densityToggleBtn').addEventListener('click', function () {
        state.compact = !state.compact;
        syncDensityToggle();
      });
    }

    $('resetFiltersBtn').addEventListener('click', function () {
      state.role = 'all';
      state.domain = 'ALL';
      state.country = 'ALL';
      state.region = 'ALL';
      state.condition = 'ALL';
      state.query = '';
      state.page = 1;
      state.showAll = false;
      $('searchInput').value = '';
      if ($('domainSelect')) $('domainSelect').value = 'ALL';
      if ($('countrySelect')) $('countrySelect').value = 'ALL';
      if ($('mapCountrySelect')) $('mapCountrySelect').value = 'ALL';
      $('regionSelect').value = 'ALL';
      $('conditionSelect').value = 'ALL';
      syncRoleChips();
      if (state.compareUseFiltered) {
        populateComparatorSelects();
      }
      renderAll();
      syncUrlState();
    });

    $('compareSelectA').addEventListener('change', function (ev) {
      state.compareA = ev.target.value;
      state.compareExplicit = true;
      renderComparator();
      syncUrlState();
    });
    $('compareSelectB').addEventListener('change', function (ev) {
      state.compareB = ev.target.value;
      state.compareExplicit = true;
      renderComparator();
      syncUrlState();
    });
    if ($('compareSwapBtn')) {
      $('compareSwapBtn').addEventListener('click', function () {
        var tmp = state.compareA;
        state.compareA = state.compareB;
        state.compareB = tmp;
        state.compareExplicit = true;
        $('compareSelectA').value = state.compareA;
        $('compareSelectB').value = state.compareB;
        renderComparator();
        syncUrlState();
      });
    }
    if ($('compareUseFilteredToggle')) {
      $('compareUseFilteredToggle').addEventListener('change', function (ev) {
        state.compareUseFiltered = Boolean(ev.target.checked);
        populateComparatorSelects();
        renderComparator();
      });
    }
    $('presetSundsVsSleep').addEventListener('click', function () {
      var a = findCluster('SEED-FOLKLORE-001');
      var b = findCluster('SEED-FOLKLORE-002');
      if (a && b) {
        if (state.compareUseFiltered) {
          state.compareUseFiltered = false;
          if ($('compareUseFilteredToggle')) $('compareUseFilteredToggle').checked = false;
          populateComparatorSelects();
        }
        state.compareA = a.cluster_id;
        state.compareB = b.cluster_id;
        state.compareExplicit = true;
        $('compareSelectA').value = state.compareA;
        $('compareSelectB').value = state.compareB;
        renderComparator();
        syncUrlState();
      }
    });
    $('presetFavaVsControl').addEventListener('click', function () {
      var a = findCluster('SEED-FOLKLORE-003');
      var b = findCluster('SEED-FOLKLORE-012');
      if (a && b) {
        if (state.compareUseFiltered) {
          state.compareUseFiltered = false;
          if ($('compareUseFilteredToggle')) $('compareUseFilteredToggle').checked = false;
          populateComparatorSelects();
        }
        state.compareA = a.cluster_id;
        state.compareB = b.cluster_id;
        state.compareExplicit = true;
        $('compareSelectA').value = state.compareA;
        $('compareSelectB').value = state.compareB;
        renderComparator();
        syncUrlState();
      }
    });

    window.addEventListener('hashchange', function () {
      var targetId = resolveDeepLinkClusterId(true);
      if (targetId) {
        focusClusterById(targetId);
      }
    });
  }

  function showLoadError(message) {
    var box = $('loadError');
    box.textContent = message;
    box.hidden = false;
    $('resultSummary').textContent = 'Unable to load folklore dataset.';
    clearNode($('clustersContainer'));
    clearNode($('comparatorGrid'));
    if ($('paginationBar')) {
      clearNode($('paginationBar'));
      $('paginationBar').hidden = true;
    }
    if (window.FolkloreMap && typeof window.FolkloreMap.update === 'function') {
      window.FolkloreMap.update({ items: [], filteredIds: new Set() });
    }
  }

  function resolveDataUrl() {
    var defaultUrl = '../data/folklore-clusters.json';
    var params = new URLSearchParams(window.location.search);
    var requested = params.get('data');
    if (requested && isSafeRelativeDataUrl(requested)) {
      return requested;
    }
    return defaultUrl;
  }

  function ingestBundle(bundle) {
    if (!bundle || typeof bundle !== 'object' || bundle.pillar !== 'folklore' || bundle.approval_status !== 'APPROVED_SCOPED' || !Array.isArray(bundle.items)) {
      showLoadError('Folklore dataset failed client safety verification (expected approved folklore bundle).');
      return;
    }

    state.items = [];
    state.droppedCount = 0;

    bundle.items.forEach(function (item) {
      if (validateCluster(item)) {
        item._domain = deriveClusterDomain(item);
        item._langProv = extractLanguageProvenance(item);
        state.items.push(item);
      } else {
        state.droppedCount++;
      }
    });

    updateSummaryStats();
    populateFilterControls();
    $('searchInput').value = state.query;
    renderAll();

    var focusCluster = resolveDeepLinkClusterId(false);
    if (focusCluster) {
      focusClusterById(focusCluster);
    }
  }

  function init() {
    var jsNotice = $('jsNotice');
    if (jsNotice) jsNotice.hidden = true;

    applyInitialParams();
    wireEvents();

    var dataUrl = resolveDataUrl();
    if (typeof window.fetch !== 'function') {
      showLoadError('This browser does not support loading the local folklore dataset.');
      return;
    }

    window.fetch(dataUrl, { credentials: 'same-origin' })
      .then(function (response) {
        if (!response.ok) {
          throw new Error('HTTP ' + response.status);
        }
        return response.json();
      })
      .then(ingestBundle)
      .catch(function (err) {
        showLoadError('Could not load the approved folklore dataset (' + (err && err.message ? err.message : 'network error') + '). If viewing locally as a file:// URL, serve the site over HTTP or open the live GitHub Pages URL.');
      });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
