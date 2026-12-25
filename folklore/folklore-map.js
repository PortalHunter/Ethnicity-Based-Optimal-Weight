/* Ancestry Health — Antique Parchment Folklore World Map & Cross-Cultural Similarity Network
   Classic browser IIFE (zero dependencies, zero external fetches, XSS-safe DOM rendering). */
(function () {
  'use strict';

  var FAMILIES = [
    { id: 'geoscience_gas', label: 'Volcanic & Gas-Vent Lore', color: '#9b3b1e', dashed: false },
    { id: 'atmospheric_optics', label: 'Marsh Lights & Optics', color: '#a86d1d', dashed: false },
    { id: 'culinary_detox', label: 'Food Detoxification Lore', color: '#53692c', dashed: false },
    { id: 'environmental_toxin', label: 'Marine & Botanical Toxins', color: '#2c5d5d', dashed: false },
    { id: 'metabolic_nutrition', label: 'Metabolic & Dairy Lore', color: '#9e4c2a', dashed: false },
    { id: 'psychosocial_idiom', label: 'Possession & Idioms of Distress', color: '#6e3b57', dashed: false },
    { id: 'neuro_acute', label: 'Nocturnal & Acute Crisis Lore', color: '#394a6d', dashed: false },
    { id: 'ecological_vector', label: 'Vector & Landscape Avoidance', color: '#365c40', dashed: false },
    { id: 'climate_geomyth', label: 'Altitude, Climate & Deep Time', color: '#5c5243', dashed: false },
    { id: 'negative_control_parallel', label: 'Negative-Control Parallels', color: '#7a6f5f', dashed: true }
  ];

  var FAMILY_MAP = {};
  FAMILIES.forEach(function (f) { FAMILY_MAP[f.id] = f; });

  /* Curated cross-cultural similarity & contrastive links across the 83 folklore clusters.
     Every link requires both endpoints to exist in the validated APPROVED_SCOPED dataset.
     Negative controls link strictly to other negative controls (never to biomedical hypotheses). */
  var CROSS_CULTURAL_LINKS = [
    // 1. Volcanic & Gas-Vent Lore
    { a: 'hierapolis-delphi-pneuma-volcanic-vents', b: 'java-dieng-sinila-upas-co2-valley-lore', family: 'geoscience_gas', label: 'CO2 vent valleys', note: 'Mediterranean oracle-cave gas vents and Javanese Dieng Plateau hollows both record sudden collapse near ground-hugging volcanic CO2 emissions.' },
    { a: 'hierapolis-delphi-pneuma-volcanic-vents', b: 'dead-sea-levantine-bitumen-sulfur-geology-lore', family: 'geoscience_gas', label: 'Sulfur & fault-line lore', note: 'Active tectonic fault zones in Anatolia and the Dead Sea Transform both anchor sacred/cautionary tales around sulfurous springs and subterranean fumes.' },
    { a: 'java-dieng-sinila-upas-co2-valley-lore', b: 'cameroon-nyos-monoun-exploding-lakes-geomythology', family: 'geoscience_gas', label: 'Volcanic CO2 release', note: 'Both traditions describe silent, localized lethal gas releases from volcanic craters and meromictic lakes without visible flame or ash.' },
    { a: 'cameroon-nyos-monoun-exploding-lakes-geomythology', b: 'east-african-rift-soda-lake-geothermal-legends', family: 'geoscience_gas', label: 'Rift & crater lakes', note: 'Grassfields crater-lake tales and East African Rift alkaline-lake legends encode acute chemical and gas hazards of volcanically active basins.' },
    { a: 'dead-sea-levantine-bitumen-sulfur-geology-lore', b: 'east-african-rift-soda-lake-geothermal-legends', family: 'geoscience_gas', label: 'Hypersaline Rift basins', note: 'Distinct tectonic rifts in the Levant and East Africa independently generated cautionary landscapes around extreme salinity, bitumen, and geothermal chemistry.' },
    { a: 'central-american-volcanic-lake-and-hurricane-omens', b: 'cameroon-nyos-monoun-exploding-lakes-geomythology', family: 'geoscience_gas', label: 'Crater-lake omens', note: 'Mesoamerican volcanic-lake lore and Cameroonian maar-lake oral histories both track seasonal overturning, outgassing, and sudden shoreline hazards.' },
    { a: 'central-american-volcanic-lake-and-hurricane-omens', b: 'java-dieng-sinila-upas-co2-valley-lore', family: 'geoscience_gas', label: 'Arc-volcano hazard lore', note: 'Both Pacific-rim volcanic arcs embed behavioral avoidance zones near degassing vents and crater rims within ritual geography.' },

    // 2. Marsh Lights & Atmospheric Optics
    { a: 'nordic-celtic-will-o-the-wisp-marsh-gas', b: 'onibi-kitsunebi-shiranui-marsh-optics', family: 'atmospheric_optics', label: 'Nocturnal wetland lights', note: 'European will-o\'-the-wisp and Japanese onibi/kitsunebi/shiranui accounts parallel marsh-gas luminescence and coastal optical mirage hypotheses.' },
    { a: 'nordic-celtic-will-o-the-wisp-marsh-gas', b: 'pampas-luz-mala-brazilian-boitata-swamp-light', family: 'atmospheric_optics', label: 'Glowing bog phenomena', note: 'Both Atlantic hemispheres describe flickering nocturnal lights drifting over wetlands and pastures, later framed through methane/phosphine and refraction physics.' },
    { a: 'onibi-kitsunebi-shiranui-marsh-optics', b: 'pampas-luz-mala-brazilian-boitata-swamp-light', family: 'atmospheric_optics', label: 'Mirage & swamp fire', note: 'East Asian and South American luminous-spirit tales share optical inversion and wetland biogeochemistry hypotheses across unrelated literary traditions.' },
    { a: 'sami-guovssahasat-aurora-and-kaamos-darkness-lore', b: 'nordic-celtic-will-o-the-wisp-marsh-gas', family: 'atmospheric_optics', label: 'High-latitude night lights', note: 'Arctic geomagnetic auroras and sub-arctic bog lights both anchor nocturnal sky-and-landscape taboos examined via atmospheric physics.' },

    // 3. Plant & Food Detoxification Lore
    { a: 'amazonian-mani-tipiti-bitter-manioc-detox-lore', b: 'central-african-bitter-cassava-soaking-taboo-konzo', family: 'culinary_detox', label: 'Bitter cassava detox', note: 'Convergent Amazonian tipiti-press and Central African soaking traditions both solve the exact same cyanogenic glycoside hazard in Manihot esculenta.' },
    { a: 'amazonian-mani-tipiti-bitter-manioc-detox-lore', b: 'polynesian-taro-aroid-raphide-acridity-lore', family: 'culinary_detox', label: 'Root-crop processing lore', note: 'Both cultures encode multi-step washing and cooking taboos that mitigate acute plant-tissue toxins (cyanogens vs. calcium-oxalate raphides).' },
    { a: 'mesoamerican-nixtamal-maize-vs-pellagra', b: 'amazonian-mani-tipiti-bitter-manioc-detox-lore', family: 'culinary_detox', label: 'Alkali/wash food engineering', note: 'Origin myths in Mesoamerica and Amazonia protect indispensable staple-processing techniques that prevent severe deficiency or toxicity syndromes.' },
    { a: 'central-african-bitter-cassava-soaking-taboo-konzo', b: 'guam-chamorro-lytico-bodig-fadang-chronicles', family: 'culinary_detox', label: 'Famine-shortened washing', note: 'Both historical records explore neuroepidemiological risks when drought, war, or famine interrupts multi-day leaching of cyanogenic or cycad staples.' },
    { a: 'caribbean-ackee-smiling-pod-vomiting-sickness-lore', b: 'central-african-bitter-cassava-soaking-taboo-konzo', family: 'culinary_detox', label: 'Ripeness & toxin taboos', note: 'Both traditions preserve strict harvest/processing rules against acute metabolic encephalopathy (hypoglycin A vs. cyanogenic glycosides).' },
    { a: 'polynesian-taro-aroid-raphide-acridity-lore', b: 'guam-chamorro-lytico-bodig-fadang-chronicles', family: 'culinary_detox', label: 'Pacific botanical leaching', note: 'Oceanic island staples (aroids and fadang cycad flour) carry vivid oral warnings against consuming unprocessed plant tissues.' },

    // 4. Marine & Botanical Toxin Avoidance
    { a: 'pacific-reef-fish-ciguatera-avoidance-taboos', b: 'maritime-se-asia-pyrodinium-red-tide-shellfish-lore', family: 'environmental_toxin', label: 'Marine bloom neurotoxins', note: 'Pacific reef-fish taboos and Southeast Asian red-tide warnings both reflect oral ecological tracking of dinoflagellate toxins (ciguatoxin vs. saxitoxin).' },
    { a: 'pacific-reef-fish-ciguatera-avoidance-taboos', b: 'circumpolar-arctic-pibloktoq-and-polar-liver-lore', family: 'environmental_toxin', label: 'Apex-predator organ taboo', note: 'Both maritime cultures enforce species- and organ-specific avoidance rules targeting bioaccumulated toxins or hypervitaminosis A.' },
    { a: 'pontic-xenophon-mad-honey-grayanotoxin', b: 'caribbean-ackee-smiling-pod-vomiting-sickness-lore', family: 'environmental_toxin', label: 'Acute dietary botanical toxin', note: 'Classical Anatolian grayanotoxin honey accounts and Caribbean unripe-ackee lore both illustrate dramatic, dose-dependent acute poisoning from seasonal flora.' },
    { a: 'waidan-cinnabar-mercury-toxicology', b: 'pontic-xenophon-mad-honey-grayanotoxin', family: 'environmental_toxin', label: 'Chronicle-documented toxins', note: 'East Asian cinnabar alchemy chronicles and Xenophon\'s Black Sea honey account both preserve dated historical descriptions of acute/chronic chemical toxicity.' },
    { a: 'pythagorean-mediterranean-fava-bean-g6pd', b: 'maritime-se-asia-pyrodinium-red-tide-shellfish-lore', family: 'environmental_toxin', label: 'Conditional dietary trigger', note: 'Contrasting population-specific susceptibility (inherited G6PD favism) with universal seasonal marine toxin blooms.' },
    { a: 'pythagorean-mediterranean-fava-bean-g6pd', b: 'caribbean-ackee-smiling-pod-vomiting-sickness-lore', family: 'environmental_toxin', label: 'Pod/legume avoidance lore', note: 'Mediterranean fava-bean taboos and Caribbean ackee pod warnings both attach strong cultural caution to specific edible pods under physiological stress.' },

    // 5. Metabolic, Dairy & Micronutrient Lore
    { a: 'south-asian-madhumeha-honey-urine-lore', b: 'east-asian-xiao-ke-and-seaweed-ying-lore', family: 'metabolic_nutrition', label: 'Sweet-urine / thirst texts', note: 'Classical Sanskrit madhumeha and Chinese xiao ke texts independently document polyuria, polydipsia, and sweet-urine metabolic observations.' },
    { a: 'south-asian-madhumeha-honey-urine-lore', b: 'persian-anatolian-sard-o-garm-humoral-diet-lore', family: 'metabolic_nutrition', label: 'Humoral metabolic framing', note: 'South Asian doshic and Persian-Anatolian sard-o-garm humoral systems both classify metabolic wasting and plethora through thermal-dietary balance.' },
    { a: 'east-asian-xiao-ke-and-seaweed-ying-lore', b: 'persian-anatolian-sard-o-garm-humoral-diet-lore', family: 'metabolic_nutrition', label: 'Silk Road humoral dialogue', note: 'Historical trade routes exchanged dietary balance concepts alongside observations of thirst-wasting and iodine-responsive goiter.' },
    { a: 'south-asian-madhumeha-honey-urine-lore', b: 'mesoamerican-susto-espanto-tonalli-distress-lore', family: 'metabolic_nutrition', label: 'Diabetes cross-link motif', note: 'Distinct cultural idioms linked in modern medical anthropology to Type 2 diabetes awareness and stress-glucose comorbidity (no historical diffusion implied).' },
    { a: 'pastoralist-milk-traditions-lactase-persistence', b: 'kazakh-kyrgyz-qymyz-shubat-fermentation-microbiology-lore', family: 'metabolic_nutrition', label: 'Dairy & fermentation adaptation', note: 'Steppe mare/camel milk fermentation and East African/European fresh-milk pastoralism represent complementary biological and microbial solutions to lactose.' },
    { a: 'polished-rice-kakke-beriberi-thiamine', b: 'mesoamerican-nixtamal-maize-vs-pellagra', family: 'metabolic_nutrition', label: 'Grain-milling deficiencies', note: 'Polished-rice beriberi (thiamine) and untreated-maize pellagra (niacin) show how processing shifts trigger classic micronutrient syndromes.' },
    { a: 'polished-rice-kakke-beriberi-thiamine', b: 'winter-evergreen-anneda-scurvy-ascorbate', family: 'metabolic_nutrition', label: 'Vitamin-deficiency history', note: 'Both historical narratives precede modern vitamin biochemistry, linking restricted staple diets to reversible systemic syndromes.' },
    { a: 'southern-african-iron-brewing-ferroportin', b: 'podagra-king-disease-lore-vs-urate-genetics', family: 'metabolic_nutrition', label: 'Diet × genetics interaction', note: 'Both clusters pair beverage/banquet cultural practices with inherited metabolic transport traits (ferroportin iron handling vs. urate transporters).' },

    // 6. Possession, Startle & Idioms of Distress
    { a: 'red-sea-nile-zar-idiom-of-distress-ceremonies', b: 'hausa-bori-spirit-possession-therapeutic-guilds', family: 'psychosocial_idiom', label: 'Healing possession guilds', note: 'Nile/Red Sea zār and West African Hausa bori share structured musical guilds serving as socially sanctioned idioms of distress and mutual support.' },
    { a: 'red-sea-nile-zar-idiom-of-distress-ceremonies', b: 'malagasy-tromba-ancestral-possession-guilds', family: 'psychosocial_idiom', label: 'Indian Ocean spirit guilds', note: 'Comparative ethnography links Red Sea zār and Malagasy tromba ceremonies as communal performance frameworks managing social transition and grief.' },
    { a: 'hausa-bori-spirit-possession-therapeutic-guilds', b: 'malagasy-tromba-ancestral-possession-guilds', family: 'psychosocial_idiom', label: 'Ancestral guild mediation', note: 'Both African traditions establish enduring ritual kinship networks rather than treating possession strictly as an isolated crisis.' },
    { a: 'apulian-tarantismo-spider-dance-ritual', b: 'red-sea-nile-zar-idiom-of-distress-ceremonies', family: 'psychosocial_idiom', label: 'Music-driven catharsis', note: 'Southern Italian tarantismo and Red Sea zār both pair cyclical music/dance rituals with gendered social stress relief across Mediterranean-Nile spheres.' },
    { a: 'apulian-tarantismo-spider-dance-ritual', b: 'sinhala-daha-ata-sanniya-illness-mask-lore', family: 'psychosocial_idiom', label: 'Dramatic illness ritual', note: 'Both traditions use theatrical performance, rhythm, and named spirits to categorize and socially process somatic and emotional distress.' },
    { a: 'kitsunetsuki-inugami-possession-distress', b: 'korean-hwabyung-donguibogam-distress', family: 'psychosocial_idiom', label: 'East Asian distress idioms', note: 'Japanese possession narratives and Korean hwa-byung offer contrasting historical vs. somatic-emotional frameworks for chronic social strain.' },
    { a: 'kitsunetsuki-inugami-possession-distress', b: 'malay-indonesian-latah-amok-cultural-idioms', family: 'psychosocial_idiom', label: 'Transcultural psychiatry cases', note: 'Both regions were heavily framed by early colonial/psychiatric observers as exotic syndromes before modern anthropology centered social scripts.' },
    { a: 'korean-hwabyung-donguibogam-distress', b: 'mesoamerican-susto-espanto-tonalli-distress-lore', family: 'psychosocial_idiom', label: 'Fright & suppressed anger', note: 'Both cultural idioms describe chronic somatic symptoms linked to intense social stress, shock, or unexpressed interpersonal conflict.' },
    { a: 'mesoamerican-susto-espanto-tonalli-distress-lore', b: 'latam-mal-de-ojo-empacho-pediatric-frameworks', family: 'psychosocial_idiom', label: 'Mesoamerican explanatory triad', note: 'Companion folk-etiological categories across Latin America organizing acute fright, social envy, and pediatric digestive distress.' },
    { a: 'malay-indonesian-latah-amok-cultural-idioms', b: 'circumpolar-arctic-pibloktoq-and-polar-liver-lore', family: 'psychosocial_idiom', label: 'Startle & acute episode debates', note: 'Classic comparative anthropology pair contrasting Southeast Asian startle-echo scripts with Arctic acute-episode chronicles.' },

    // 7. Nocturnal, Seizure & Acute Crisis Lore
    { a: 'bangungot-lai-tai-pokkuri-nocturnal-death', b: 'alpdrucken-batibat-pisadeira-sleep-pressure', family: 'neuro_acute', contrastive: true, label: 'Contrastive: do not conflate', note: 'Similar nocturnal-spirit vocabulary, fundamentally distinct hypotheses: fatal sudden cardiac arrhythmia (SUNDS/Brugada) vs. nonfatal REM sleep paralysis.' },
    { a: 'irish-falling-sickness-holy-well-lexicon', b: 'arabic-al-rih-al-ahmar-jinn-palsy-stroke-lore', family: 'neuro_acute', label: 'Acute collapse & palsy lore', note: 'Both pre-modern lexicons group sudden syncope, seizures, or focal palsy under spiritual/environmental terms (falling sickness vs. red wind).' },
    { a: 'arabic-al-rih-al-ahmar-jinn-palsy-stroke-lore', b: 'anatolian-central-asian-alkarisi-albasti-postpartum-lore', family: 'neuro_acute', label: 'Acute crisis spirit naming', note: 'Near Eastern and Central Asian traditions personify sudden stroke-like palsy and acute postpartum fever/delirium as named visiting spirits.' },
    { a: 'anatolian-central-asian-alkarisi-albasti-postpartum-lore', b: 'west-african-ogbanje-abiku-recurrent-crisis-lore', family: 'neuro_acute', label: 'Maternal-infant vulnerability', note: 'Both traditions mobilize protective social rituals around acute, high-mortality perinatal and early-childhood clinical crises.' },
    { a: 'west-african-ogbanje-abiku-recurrent-crisis-lore', b: 'ambras-hypertrichosis-vs-werewolf-folklore', family: 'neuro_acute', label: 'Inherited rare-trait lore', note: 'Contrasting cultural interpretations of recurrent inherited crises (hemoglobinopathy hypotheses) and visible congenital hypertrichosis.' },

    // 8. Water, Vector & Landscape Avoidance
    { a: 'lingnan-zhangqi-miasma-malaria', b: 'vietnamese-nuoc-doc-highland-malaria-lore', family: 'ecological_vector', label: 'Highland miasma / water lore', note: 'Southern Chinese zhangqi and Vietnamese nuoc doc both map seasonal foothill malaria ecology onto damp mist and highland water idioms.' },
    { a: 'lingnan-zhangqi-miasma-malaria', b: 'bengal-assam-kalajwar-burdwan-fever-lore', family: 'ecological_vector', label: 'Monsoon fever landscapes', note: 'Both South and East Asian chronicles trace severe seasonal epidemic fevers tied to river valleys, drainage changes, and vector habitats.' },
    { a: 'vietnamese-nuoc-doc-highland-malaria-lore', b: 'bengal-assam-kalajwar-burdwan-fever-lore', family: 'ecological_vector', label: 'Frontier fever geography', note: 'Both document how lowland populations attributed unfamiliar upland/delta vector-borne fevers to hostile water or air.' },
    { a: 'east-southern-african-tsetse-fly-belt-nagana-avoidance', b: 'west-african-river-blindness-settlement-abandonment-lore', family: 'ecological_vector', label: 'Spatial vector avoidance', note: 'Pastoral avoidance of tsetse fly-belts and abandonment of Simulium-infested river valleys both encode accurate landscape-level disease geography.' },
    { a: 'west-african-river-blindness-settlement-abandonment-lore', b: 'andean-amazonian-uta-espundia-moche-leishmaniasis', family: 'ecological_vector', label: 'Biting-fly endemic zones', note: 'Trans-Atlantic parallels in folk geography around valley-bound biting flies transmitting chronic parasitic lesions (onchocerciasis vs. leishmaniasis).' },
    { a: 'nile-levant-aaa-hematuria-water-spirit-lore', b: 'ethiopian-kosso-raw-beef-vermifuge-tradition', family: 'ecological_vector', label: 'Horn & Nile parasite history', note: 'Ancient Egyptian hematuria records (Schistosoma) and Ethiopian taeniasis vermifuge cycles represent two classic East African parasitology archives.' },
    { a: 'slavic-baltic-koltun-plica-and-pallor-lore', b: 'balkan-slavic-upyr-vampire-taphonomy-lore', family: 'ecological_vector', label: 'Slavic mortality & hygiene', note: 'Regional Eastern European traditions linking neglected dermatologic/hematologic signs and post-burial taphonomy to anxious community folklore.' },

    // 9. Altitude, Climate & Deep-Time Hazards
    { a: 'andean-soroche-mountain-lore-hypoxia-epas1', b: 'indus-gangetic-loo-hot-wind-heatstroke-lore', family: 'climate_geomyth', label: 'Extreme-environment winds', note: 'Andean ore-vapor mountain sickness (hypoxia) and South Asian loo hot-wind lore (heat stress) both explain physiological strain via local air/winds.' },
    { a: 'indus-gangetic-loo-hot-wind-heatstroke-lore', b: 'maghrebi-amazigh-thermal-springs-and-scorpion-lore', family: 'climate_geomyth', label: 'Arid-zone heat & oasis lore', note: 'Both arid-belt traditions organize seasonal hydration, shade, and thermal-spring practices around extreme ambient heat.' },
    { a: 'mongolian-zud-steppe-winter-resilience', b: 'circumpolar-ilgaak-snow-blindness-slit-optics-lore', family: 'climate_geomyth', label: 'Cryosphere adaptation lore', note: 'Inner Asian extreme-winter zud resilience and Arctic UV-snow-blindness slit-goggle engineering both codify survival physics in cold climates.' },
    { a: 'australian-budj-bim-inundation-geomythology', b: 'siberian-mamont-underground-permafrost-lore', family: 'climate_geomyth', label: 'Deep-time geological memory', note: 'Australian volcanic/sea-level narratives and Siberian permafrost mammoth-tusk legends preserve accurate observational ties to deep-time earth history.' },
    { a: 'australian-budj-bim-inundation-geomythology', b: 'andean-soroche-mountain-lore-hypoxia-epas1', family: 'climate_geomyth', label: 'Landscape-anchored memory', note: 'Both traditions demonstrate multi-generational oral encoding of dramatic geological and high-elevation environmental hazards.' },

    // 10. Negative-Control Parallels (STRICTLY negative-control <-> negative-control ONLY)
    { a: 'west-african-anansi-reynard-fox-negative-control', b: 'caribbean-bouki-ti-malice-negative-control', family: 'negative_control_parallel', label: 'Atlantic trickster transmission', note: 'Negative-control parallel: West African Ananse and Haitian Bouki/Ti Malice represent documented oral-narrative diffusion with zero biomedical etiology.' },
    { a: 'west-african-anansi-reynard-fox-negative-control', b: 'swahili-abunuwasi-bantu-sungura-fables-negative-control', family: 'negative_control_parallel', label: 'Trickster fable archetype', note: 'Negative-control parallel: Swahili/Bantu hare tricksters and West African spider tales share witty-underdog literary structure across regions.' },
    { a: 'west-african-anansi-reynard-fox-negative-control', b: 'latam-conejo-coyote-zorro-condor-negative-control', family: 'negative_control_parallel', label: 'Animal trickster cycle', note: 'Negative-control parallel: comparative fable genres illustrating why vivid animal behavior motifs must not be over-medicalized.' },
    { a: 'swahili-abunuwasi-bantu-sungura-fables-negative-control', b: 'negative-control-nasreddin-hodja-satirical-cure-tales', family: 'negative_control_parallel', label: 'Abunuwasi / Nasreddin humor', note: 'Negative-control parallel: Indian Ocean Swahili Abunuwasi stories directly adapt satirical wit traditions cognate with Anatolian Nasreddin Hodja tales.' },
    { a: 'negative-control-nasreddin-hodja-satirical-cure-tales', b: 'negative-control-sami-stallo-and-chukchi-kutkh-fables', family: 'negative_control_parallel', label: 'Satirical moral fable', note: 'Negative-control parallel: humorous absurdity and outsmarting tales serving pedagogy and entertainment rather than clinical reporting.' },
    { a: 'east-asian-momotaro-urashima-negative-control', b: 'slavic-baba-yaga-celtic-tir-na-nog-negative-control', family: 'negative_control_parallel', label: 'Otherworld time-dilation motif', note: 'Negative-control parallel: Urashima Tarō and Celtic Tír na nÓg share the international otherworld time-lapse wonder motif (ATU 470A / F377).' },
    { a: 'east-asian-momotaro-urashima-negative-control', b: 'negative-control-china-ryukyu-wonder-myths', family: 'negative_control_parallel', label: 'East Asian wonder tales', note: 'Negative-control parallel: literary wonder tales sharing maritime/immortal-realm aesthetics without supported medical correlation.' },
    { a: 'slavic-baba-yaga-celtic-tir-na-nog-negative-control', b: 'arabic-1001-nights-wonder-tales-negative-control', family: 'negative_control_parallel', label: 'Marvel & wonder genre', note: 'Negative-control parallel: magical flights, enchanted objects, and otherworld journeys representing pure literary imagination.' },
    { a: 'polynesian-maui-snaring-sun-negative-control', b: 'brazilian-curupira-caipora-negative-control', family: 'negative_control_parallel', label: 'Cosmological / guardian myth', note: 'Negative-control parallel: mythic landscape guardians and sky-taming hero cycles lacking biomedical disease counterparts.' },
    { a: 'polynesian-maui-snaring-sun-negative-control', b: 'nordic-finnic-troll-sampo-etiology-negative-control', family: 'negative_control_parallel', label: 'Etiological landscape myth', note: 'Negative-control parallel: poetic explanations of day length, stones, and magic mills calibrated against apophenia.' },
    { a: 'literary-magical-cure-and-animal-fable-controls', b: 'celtic-nordic-negative-control-changeling-elf-shot-lore', family: 'negative_control_parallel', label: 'Calibration control pair', note: 'Negative-control parallel: pairs explicitly retained to guard against retrospective diagnosis of wonder cures and literary swap motifs.' },
    { a: 'celtic-nordic-negative-control-changeling-elf-shot-lore', b: 'early-modern-possession-encephalitis-chorea-differential', family: 'negative_control_parallel', label: 'Anti-overreach differential', note: 'Negative-control parallel: both warn against flattening complex historical labels into a single modern neurological diagnosis.' },
    { a: 'early-modern-possession-encephalitis-chorea-differential', b: 'tamil-sangam-pasalai-pallor-negative-control', family: 'negative_control_parallel', label: 'Literary-symptom caution', note: 'Negative-control parallel: poetic love-pallor conventions and convent chronicles both caution against literalistic medicalization of literary tropes.' }
  ];

  // Simplified Robinson pseudocylindrical lookup (latitude 0..90 in 5-degree steps)
  var ROBINSON_TABLE = [
    [1.0000, 0.0000], [0.9986, 0.0620], [0.9954, 0.1240], [0.9900, 0.1860],
    [0.9822, 0.2480], [0.9730, 0.3100], [0.9600, 0.3720], [0.9427, 0.4340],
    [0.9216, 0.4958], [0.8962, 0.5571], [0.8679, 0.6176], [0.8350, 0.6769],
    [0.7986, 0.7346], [0.7597, 0.7903], [0.7186, 0.8435], [0.6732, 0.8936],
    [0.6213, 0.9394], [0.5722, 0.9761], [0.5322, 1.0000]
  ];

  var DEG = Math.PI / 180;
  var RAD = 180 / Math.PI;
  var prefersReducedMotion = typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  var state = {
    mode: 'map', // 'map' | 'globe'
    items: [],
    itemById: {},
    filteredIds: null,
    getPrimaryM49: null,
    domainLabels: {},
    onCompare: null,
    onFocusCluster: null,
    pins: [],
    pinById: {},
    arcs: [],
    activeFamily: 'ALL',
    selectedId: null,
    hoveredId: null,
    // Flat map view
    panX: 0,
    panY: 0,
    zoom: 1,
    // Globe view
    lon: 14,
    lat: 18,
    globeZoom: 1,
    paused: prefersReducedMotion,
    // Drag
    dragging: false,
    dragMoved: false,
    dragX: 0,
    dragY: 0,
    // Animation
    rafId: 0,
    phase: 0,
    lastFrameTs: 0,
    fpsHint: 60
  };

  var canvas = null;
  var ctx = null;
  var grainCanvas = null;
  var width = 960;
  var height = 480;
  var dpr = 1;
  var wired = false;

  function $(id) { return document.getElementById(id); }

  function clearNode(node) {
    while (node && node.firstChild) node.removeChild(node.firstChild);
  }

  function el(tag, className, text) {
    var node = document.createElement(tag);
    if (className) node.className = className;
    if (typeof text === 'string') node.textContent = text;
    return node;
  }

  function isNegativeControl(item) {
    if (!item) return false;
    return item._domain === 'negative_controls' ||
      /negative[-_\s]control/i.test((item.cluster_id || '') + ' ' + (item.title || ''));
  }

  function robinsonXY(lonDeg, latDeg) {
    var absLat = Math.max(0, Math.min(90, Math.abs(latDeg)));
    var idx = absLat / 5;
    var i0 = Math.min(17, Math.floor(idx));
    var f = idx - i0;
    var plen = ROBINSON_TABLE[i0][0] + (ROBINSON_TABLE[i0 + 1][0] - ROBINSON_TABLE[i0][0]) * f;
    var pdfe = ROBINSON_TABLE[i0][1] + (ROBINSON_TABLE[i0 + 1][1] - ROBINSON_TABLE[i0][1]) * f;
    var x = 0.8487 * plen * (lonDeg * DEG);
    var y = 1.3523 * pdfe * (latDeg < 0 ? -1 : 1);
    return { x: x, y: y };
  }

  function getFlatMetrics() {
    var padX = 28;
    var padY = 26;
    var availW = Math.max(200, width - padX * 2);
    var availH = Math.max(150, height - padY * 2);
    // Robinson bounds: x in [-2.666, 2.666], y in [-1.3523, 1.3523]
    var baseScale = Math.min(availW / 5.333, availH / 2.705);
    var scale = baseScale * state.zoom;
    return {
      cx: width / 2 + state.panX,
      cy: height / 2 + state.panY,
      scale: scale,
      baseScale: baseScale
    };
  }

  function projectFlat(lonDeg, latDeg, m) {
    var xy = robinsonXY(lonDeg, latDeg);
    return {
      x: m.cx + xy.x * m.scale,
      y: m.cy - xy.y * m.scale,
      visible: true
    };
  }

  function getGlobeMetrics() {
    var r = Math.min(width * 0.42, height * 0.43) * state.globeZoom;
    return { cx: width / 2, cy: height / 2, r: r };
  }

  function projectGlobe(lonDeg, latDeg, gm) {
    var lam = lonDeg * DEG;
    var phi = latDeg * DEG;
    var lam0 = state.lon * DEG;
    var phi0 = state.lat * DEG;
    var dLam = lam - lam0;
    var sinPhi = Math.sin(phi), cosPhi = Math.cos(phi);
    var sinPhi0 = Math.sin(phi0), cosPhi0 = Math.cos(phi0);
    var cosD = Math.cos(dLam);
    var cosC = sinPhi0 * sinPhi + cosPhi0 * cosPhi * cosD;
    return {
      x: gm.cx + gm.r * cosPhi * Math.sin(dLam),
      y: gm.cy - gm.r * (cosPhi0 * sinPhi - sinPhi0 * cosPhi * cosD),
      visible: cosC >= 0,
      cosC: cosC
    };
  }

  function ensureGrainCanvas(w, h) {
    if (grainCanvas && grainCanvas.width === w && grainCanvas.height === h) return grainCanvas;
    grainCanvas = document.createElement('canvas');
    grainCanvas.width = w;
    grainCanvas.height = h;
    var g = grainCanvas.getContext('2d');
    if (!g) return grainCanvas;

    // Deterministic seeded PRNG for subtle aged parchment grain & foxing speckles
    var seed = 1847;
    function rand() {
      seed = (seed * 1664525 + 1013904223) % 4294967296;
      return seed / 4294967296;
    }

    var grad = g.createRadialGradient(w * 0.5, h * 0.48, Math.min(w, h) * 0.12, w * 0.5, h * 0.5, Math.max(w, h) * 0.72);
    grad.addColorStop(0, '#f7eed9');
    grad.addColorStop(0.58, '#ebd8b3');
    grad.addColorStop(1, '#d5b988');
    g.fillStyle = grad;
    g.fillRect(0, 0, w, h);

    // Subtle paper fiber lines
    g.strokeStyle = 'rgba(116, 80, 44, 0.035)';
    g.lineWidth = 1;
    for (var i = 0; i < 42; i++) {
      var yy = rand() * h;
      g.beginPath();
      g.moveTo(0, yy);
      g.quadraticCurveTo(w * 0.5, yy + (rand() - 0.5) * 14, w, yy + (rand() - 0.5) * 8);
      g.stroke();
    }

    // Subtle antique foxing spots
    var spots = Math.min(260, Math.round((w * h) / 2200));
    for (var s = 0; s < spots; s++) {
      var sx = rand() * w;
      var sy = rand() * h;
      var sr = 0.6 + rand() * 2.1;
      g.fillStyle = 'rgba(122, 82, 42, ' + (0.018 + rand() * 0.042).toFixed(3) + ')';
      g.beginPath();
      g.arc(sx, sy, sr, 0, Math.PI * 2);
      g.fill();
    }
    return grainCanvas;
  }

  function buildPinsAndArcs() {
    var gd = window.AtlasGlobeData;
    var nodes = (gd && gd.nodes) || {};
    var countsByM49 = {};
    state.pins = [];
    state.pinById = {};
    state.itemById = {};

    state.items.forEach(function (item) {
      state.itemById[item.cluster_id] = item;
      var m49 = (typeof state.getPrimaryM49 === 'function' ? state.getPrimaryM49(item) : null) || 'm49:300';
      var node = nodes[m49] || nodes['m49:300'];
      var basePos = (node && Array.isArray(node.position)) ? node.position : [21.73, 39.49];
      var idx = countsByM49[m49] || 0;
      countsByM49[m49] = idx + 1;
      // Golden-angle Archimedean spiral for multi-cluster areas
      var angle = idx * 2.39996;
      var offset = idx ? (1.35 + 0.65 * Math.sqrt(idx)) : 0;
      var lon = basePos[0] + Math.cos(angle) * offset * 1.15;
      var lat = Math.max(-72, Math.min(78, basePos[1] + Math.sin(angle) * offset * 0.85));
      if (lon > 180) lon -= 360;
      if (lon < -180) lon += 360;

      var pin = {
        id: item.cluster_id,
        item: item,
        lon: lon,
        lat: lat,
        m49: m49,
        isControl: isNegativeControl(item),
        primaryFamily: isNegativeControl(item) ? 'negative_control_parallel' : 'climate_geomyth',
        sx: 0,
        sy: 0,
        visible: false
      };
      state.pins.push(pin);
      state.pinById[pin.id] = pin;
    });

    // Fail-closed arcs: only keep links whose both endpoints exist in validated items
    var familyAssignCount = {};
    state.arcs = [];
    CROSS_CULTURAL_LINKS.forEach(function (lnk) {
      var pa = state.pinById[lnk.a];
      var pb = state.pinById[lnk.b];
      if (!pa || !pb) return;
      if (!FAMILY_MAP[lnk.family]) return;
      state.arcs.push({
        a: pa,
        b: pb,
        family: lnk.family,
        label: lnk.label,
        note: lnk.note,
        contrastive: !!lnk.contrastive
      });
      if (!pa.isControl && !familyAssignCount[pa.id]) {
        pa.primaryFamily = lnk.family;
        familyAssignCount[pa.id] = 1;
      }
      if (!pb.isControl && !familyAssignCount[pb.id]) {
        pb.primaryFamily = lnk.family;
        familyAssignCount[pb.id] = 1;
      }
    });

    // Ensure non-linked hypothesis clusters still inherit a clean domain-matched palette color
    state.pins.forEach(function (p) {
      if (p.isControl) {
        p.primaryFamily = 'negative_control_parallel';
      } else if (!familyAssignCount[p.id]) {
        var dom = p.item._domain || '';
        if (dom === 'geological_atmospheric') p.primaryFamily = 'geoscience_gas';
        else if (dom === 'environmental_botanical') p.primaryFamily = 'environmental_toxin';
        else if (dom === 'neuropsychiatric_sociological') p.primaryFamily = 'psychosocial_idiom';
        else if (dom === 'nutritional_metabolic') p.primaryFamily = 'metabolic_nutrition';
        else if (dom === 'infectious_ecological') p.primaryFamily = 'ecological_vector';
        else if (dom === 'developmental_rare') p.primaryFamily = 'neuro_acute';
      }
    });

    renderFamilyChips();
    populateClusterLocator();
  }

  function countArcsByFamily() {
    var counts = { ALL: state.arcs.length };
    FAMILIES.forEach(function (f) { counts[f.id] = 0; });
    state.arcs.forEach(function (arc) {
      counts[arc.family] = (counts[arc.family] || 0) + 1;
    });
    return counts;
  }

  function renderFamilyChips() {
    var container = $('mapFamilyChips');
    if (!container) return;
    clearNode(container);
    var counts = countArcsByFamily();

    function makeChip(id, label, color) {
      var btn = el('button', 'map-family-chip');
      btn.type = 'button';
      btn.setAttribute('data-family', id);
      btn.setAttribute('aria-pressed', state.activeFamily === id ? 'true' : 'false');
      if (color) {
        var dot = el('span', 'map-swatch');
        dot.style.backgroundColor = color;
        btn.appendChild(dot);
      }
      btn.appendChild(document.createTextNode(label + ' (' + (counts[id] || 0) + ')'));
      btn.addEventListener('click', function () {
        state.activeFamily = id;
        renderFamilyChips();
        renderHud();
        draw();
      });
      return btn;
    }

    container.appendChild(makeChip('ALL', 'All connections', null));
    FAMILIES.forEach(function (f) {
      if ((counts[f.id] || 0) > 0) {
        container.appendChild(makeChip(f.id, f.label, f.color));
      }
    });
  }

  function populateClusterLocator() {
    var sel = $('mapClusterSelect');
    if (!sel) return;
    var prev = state.selectedId || '';
    clearNode(sel);
    var blank = el('option', '', 'Locate any cluster on map (' + state.pins.length + ')…');
    blank.value = '';
    sel.appendChild(blank);

    var sorted = state.pins.slice().sort(function (a, b) {
      return (a.item.title || '').localeCompare(b.item.title || '');
    });
    sorted.forEach(function (p) {
      var opt = el('option', '', (p.item.title || p.id));
      opt.value = p.id;
      sel.appendChild(opt);
    });
    sel.value = prev;
  }

  function getVisibleArcs() {
    return state.arcs.filter(function (arc) {
      if (state.activeFamily !== 'ALL' && arc.family !== state.activeFamily) return false;
      return true;
    });
  }

  function getConnectedLinks(clusterId) {
    var out = [];
    state.arcs.forEach(function (arc) {
      if (arc.a.id === clusterId) out.push({ target: arc.b, arc: arc });
      else if (arc.b.id === clusterId) out.push({ target: arc.a, arc: arc });
    });
    return out;
  }

  function drawCompassRose(cx, cy, radius) {
    ctx.save();
    ctx.translate(cx, cy);

    // Outer engraved ring
    ctx.strokeStyle = 'rgba(75, 49, 29, 0.55)';
    ctx.lineWidth = 1.2;
    ctx.beginPath();
    ctx.arc(0, 0, radius, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = 'rgba(75, 49, 29, 0.30)';
    ctx.beginPath();
    ctx.arc(0, 0, radius * 0.84, 0, Math.PI * 2);
    ctx.stroke();

    // 8-point star (alternating sepia/parchment facets)
    for (var i = 0; i < 8; i++) {
      var ang = i * (Math.PI / 4) - Math.PI / 2;
      var len = (i % 2 === 0) ? radius * 0.96 : radius * 0.62;
      var w = (i % 2 === 0) ? radius * 0.22 : radius * 0.14;
      ctx.save();
      ctx.rotate(ang);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(len, 0);
      ctx.lineTo(w, -w * 0.72);
      ctx.closePath();
      ctx.fillStyle = '#4a311c';
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(len, 0);
      ctx.lineTo(w, w * 0.72);
      ctx.closePath();
      ctx.fillStyle = '#c8a978';
      ctx.fill();
      ctx.strokeStyle = 'rgba(74, 49, 28, 0.55)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
      ctx.restore();
    }

    ctx.font = 'bold ' + Math.max(9, Math.round(radius * 0.32)) + 'px Georgia, "Palatino Linotype", serif';
    ctx.fillStyle = '#3b2615';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('N', 0, -radius - 9);
    ctx.fillText('S', 0, radius + 9);
    ctx.fillText('E', radius + 9, 0);
    ctx.fillText('W', -radius - 9, 0);
    ctx.restore();
  }

  function drawAntiqueBorder() {
    ctx.save();
    ctx.strokeStyle = '#4b311d';
    ctx.lineWidth = 2.2;
    ctx.strokeRect(6, 6, width - 12, height - 12);
    ctx.strokeStyle = 'rgba(116, 80, 44, 0.65)';
    ctx.lineWidth = 1;
    ctx.strokeRect(12, 12, width - 24, height - 24);

    // Subtle engraved corner ticks
    var tick = 7;
    ctx.strokeStyle = 'rgba(75, 49, 29, 0.45)';
    for (var x = 60; x < width - 40; x += 60) {
      ctx.beginPath();
      ctx.moveTo(x, 6);
      ctx.lineTo(x, 6 + tick);
      ctx.moveTo(x, height - 6);
      ctx.lineTo(x, height - 6 - tick);
      ctx.stroke();
    }
    for (var y = 60; y < height - 40; y += 60) {
      ctx.beginPath();
      ctx.moveTo(6, y);
      ctx.lineTo(6 + tick, y);
      ctx.moveTo(width - 6, y);
      ctx.lineTo(width - 6 - tick, y);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawFlatMap(gd) {
    var m = getFlatMetrics();

    // Soft ocean outer frame inside neatline
    ctx.save();
    ctx.beginPath();
    ctx.rect(12, 12, width - 24, height - 24);
    ctx.clip();

    // Graticule lines
    ctx.strokeStyle = 'rgba(104, 72, 41, 0.16)';
    ctx.lineWidth = 0.8;
    for (var lon = -180; lon <= 180; lon += 30) {
      ctx.beginPath();
      for (var lat = -85; lat <= 85; lat += 5) {
        var gp = projectFlat(lon, lat, m);
        if (lat === -85) ctx.moveTo(gp.x, gp.y);
        else ctx.lineTo(gp.x, gp.y);
      }
      ctx.stroke();
    }
    for (var glat = -60; glat <= 60; glat += 30) {
      ctx.beginPath();
      for (var glon = -180; glon <= 180; glon += 10) {
        var lp = projectFlat(glon, glat, m);
        if (glon === -180) ctx.moveTo(lp.x, lp.y);
        else ctx.lineTo(lp.x, lp.y);
      }
      ctx.stroke();
    }

    // Dashed Equator & Tropics
    ctx.setLineDash([4, 4]);
    ctx.strokeStyle = 'rgba(128, 84, 42, 0.28)';
    [0, 23.5, -23.5].forEach(function (tlat) {
      ctx.beginPath();
      for (var tl = -180; tl <= 180; tl += 12) {
        var tp = projectFlat(tl, tlat, m);
        if (tl === -180) ctx.moveTo(tp.x, tp.y);
        else ctx.lineTo(tp.x, tp.y);
      }
      ctx.stroke();
    });
    ctx.setLineDash([]);

    // Natural Earth Coastlines (split cleanly across antimeridian seam jumps > 180 deg)
    var coasts = (gd && gd.coasts) || [];
    ctx.fillStyle = '#dfc89b';
    ctx.strokeStyle = '#6c4b2c';
    ctx.lineWidth = Math.max(0.8, 1.05 * Math.min(1.4, state.zoom));
    coasts.forEach(function (poly) {
      if (!Array.isArray(poly) || poly.length < 3) return;
      ctx.beginPath();
      for (var i = 0; i < poly.length; i++) {
        var p = projectFlat(poly[i][0], poly[i][1], m);
        if (i === 0 || Math.abs(poly[i][0] - poly[i - 1][0]) > 180) {
          ctx.moveTo(p.x, p.y);
        } else {
          ctx.lineTo(p.x, p.y);
        }
      }
      ctx.fill();
      ctx.stroke();
    });

    // Subtle stippled land dots
    var dots = (gd && gd.dots) || [];
    ctx.fillStyle = 'rgba(104, 72, 41, 0.14)';
    for (var d = 0; d < dots.length; d += 2) {
      var dp = projectFlat(dots[d][0], dots[d][1], m);
      ctx.fillRect(dp.x - 0.7, dp.y - 0.7, 1.4, 1.4);
    }

    // Update pin screen coordinates
    state.pins.forEach(function (pin) {
      var pp = projectFlat(pin.lon, pin.lat, m);
      pin.sx = pp.x;
      pin.sy = pp.y;
      pin.visible = true;
    });

    // Draw cross-cultural similarity arcs
    drawArcsFlat(m);
    // Draw antique pins
    drawPins();

    ctx.restore();

    // Compass rose & engraved map cartouche
    var roseR = Math.max(20, Math.min(30, width * 0.032));
    drawCompassRose(54, height - 52, roseR);
  }

  function drawArcsFlat() {
    var focusId = state.hoveredId || state.selectedId;
    state.arcs.forEach(function (arc) {
      var fam = FAMILY_MAP[arc.family] || FAMILIES[0];
      var isFamilyMatch = state.activeFamily === 'ALL' || arc.family === state.activeFamily;
      var isIncident = focusId && (arc.a.id === focusId || arc.b.id === focusId);

      var alpha = 0.28;
      var lw = 1.15;
      if (focusId) {
        if (isIncident) { alpha = 0.94; lw = 2.4; }
        else { alpha = 0.07; lw = 0.8; }
      } else if (state.activeFamily !== 'ALL') {
        if (isFamilyMatch) { alpha = 0.82; lw = 2.05; }
        else { alpha = 0.07; lw = 0.75; }
      }

      var ax = arc.a.sx, ay = arc.a.sy;
      var bx = arc.b.sx, by = arc.b.sy;
      var dx = bx - ax, dy = by - ay;
      var dist = Math.hypot(dx, dy);
      if (dist < 2) return;

      // Smooth elevated arc perpendicular to segment, curving gently northward
      var mx = (ax + bx) / 2;
      var my = (ay + by) / 2;
      var lift = Math.min(115, dist * 0.22);
      var nx = -dy / dist;
      var ny = dx / dist;
      if (ny > 0) { nx = -nx; ny = -ny; }
      var cpx = mx + nx * lift;
      var cpy = my + ny * lift;

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = fam.color;
      ctx.lineWidth = lw;
      if (arc.contrastive) ctx.setLineDash([6, 3, 2, 3]);
      else if (fam.dashed) ctx.setLineDash([3, 4]);
      ctx.beginPath();
      ctx.moveTo(ax, ay);
      ctx.quadraticCurveTo(cpx, cpy, bx, by);
      ctx.stroke();

      // Animated traveling ink bead on highlighted arcs
      if (isIncident && !prefersReducedMotion) {
        var t = (state.phase * 0.55) % 1;
        var omt = 1 - t;
        var px = omt * omt * ax + 2 * omt * t * cpx + t * t * bx;
        var py = omt * omt * ay + 2 * omt * t * cpy + t * t * by;
        ctx.setLineDash([]);
        ctx.globalAlpha = 0.96;
        ctx.fillStyle = '#fff5dc';
        ctx.beginPath();
        ctx.arc(px, py, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = fam.color;
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }
      ctx.restore();
    });
  }

  function drawGlobeMode(gd) {
    var gm = getGlobeMetrics();
    ctx.save();

    // Soft brass halo drop shadow
    ctx.fillStyle = 'rgba(74, 49, 28, 0.14)';
    ctx.beginPath();
    ctx.arc(gm.cx + 4, gm.cy + 6, gm.r + 3, 0, Math.PI * 2);
    ctx.fill();

    // Globe sphere parchment ocean
    var og = ctx.createRadialGradient(
      gm.cx - gm.r * 0.32, gm.cy - gm.r * 0.32, gm.r * 0.08,
      gm.cx, gm.cy, gm.r
    );
    og.addColorStop(0, '#f8f0dc');
    og.addColorStop(0.7, '#ead7b2');
    og.addColorStop(1, '#caa974');
    ctx.fillStyle = og;
    ctx.beginPath();
    ctx.arc(gm.cx, gm.cy, gm.r, 0, Math.PI * 2);
    ctx.fill();

    ctx.beginPath();
    ctx.arc(gm.cx, gm.cy, gm.r, 0, Math.PI * 2);
    ctx.clip();

    // Graticule
    ctx.strokeStyle = 'rgba(104, 72, 41, 0.18)';
    ctx.lineWidth = 0.8;
    for (var lon = -180; lon < 180; lon += 30) {
      ctx.beginPath();
      var pen = false;
      for (var lat = -85; lat <= 85; lat += 6) {
        var gp = projectGlobe(lon, lat, gm);
        if (gp.visible) {
          if (!pen) { ctx.moveTo(gp.x, gp.y); pen = true; }
          else ctx.lineTo(gp.x, gp.y);
        } else { pen = false; }
      }
      ctx.stroke();
    }
    for (var glat = -60; glat <= 60; glat += 30) {
      ctx.beginPath();
      var gpen = false;
      for (var glon = -180; glon <= 180; glon += 6) {
        var lp = projectGlobe(glon, glat, gm);
        if (lp.visible) {
          if (!gpen) { ctx.moveTo(lp.x, lp.y); gpen = true; }
          else ctx.lineTo(lp.x, lp.y);
        } else { gpen = false; }
      }
      ctx.stroke();
    }

    // Coastlines
    var coasts = (gd && gd.coasts) || [];
    ctx.fillStyle = '#d9bf8e';
    ctx.strokeStyle = '#624225';
    ctx.lineWidth = 1.05;
    coasts.forEach(function (poly) {
      if (!Array.isArray(poly) || poly.length < 3) return;
      ctx.beginPath();
      var started = false;
      for (var i = 0; i < poly.length; i++) {
        var p = projectGlobe(poly[i][0], poly[i][1], gm);
        if (p.visible) {
          if (!started) { ctx.moveTo(p.x, p.y); started = true; }
          else ctx.lineTo(p.x, p.y);
        } else { started = false; }
      }
      ctx.fill();
      ctx.stroke();
    });

    // Pin projections
    state.pins.forEach(function (pin) {
      var pp = projectGlobe(pin.lon, pin.lat, gm);
      pin.sx = pp.x;
      pin.sy = pp.y;
      pin.visible = pp.visible;
    });

    // Great-circle similarity arcs
    var focusId = state.hoveredId || state.selectedId;
    state.arcs.forEach(function (arc) {
      var fam = FAMILY_MAP[arc.family] || FAMILIES[0];
      var isFamilyMatch = state.activeFamily === 'ALL' || arc.family === state.activeFamily;
      var isIncident = focusId && (arc.a.id === focusId || arc.b.id === focusId);

      var alpha = 0.30;
      var lw = 1.15;
      if (focusId) {
        if (isIncident) { alpha = 0.94; lw = 2.4; }
        else { alpha = 0.06; lw = 0.75; }
      } else if (state.activeFamily !== 'ALL') {
        if (isFamilyMatch) { alpha = 0.84; lw = 2.05; }
        else { alpha = 0.06; lw = 0.7; }
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = fam.color;
      ctx.lineWidth = lw;
      if (arc.contrastive) ctx.setLineDash([6, 3, 2, 3]);
      else if (fam.dashed) ctx.setLineDash([3, 4]);

      ctx.beginPath();
      var steps = 28;
      var pen = false;
      for (var s = 0; s <= steps; s++) {
        var frac = s / steps;
        var lat1 = arc.a.lat * DEG, lon1 = arc.a.lon * DEG;
        var lat2 = arc.b.lat * DEG, lon2 = arc.b.lon * DEG;
        var d = 2 * Math.asin(Math.min(1, Math.sqrt(
          Math.pow(Math.sin((lat1 - lat2) / 2), 2) +
          Math.cos(lat1) * Math.cos(lat2) * Math.pow(Math.sin((lon1 - lon2) / 2), 2)
        )));
        var lonI, latI;
        if (d < 1e-5) {
          lonI = arc.a.lon; latI = arc.a.lat;
        } else {
          var A = Math.sin((1 - frac) * d) / Math.sin(d);
          var B = Math.sin(frac * d) / Math.sin(d);
          var x = A * Math.cos(lat1) * Math.cos(lon1) + B * Math.cos(lat2) * Math.cos(lon2);
          var y = A * Math.cos(lat1) * Math.sin(lon1) + B * Math.cos(lat2) * Math.sin(lon2);
          var z = A * Math.sin(lat1) + B * Math.sin(lat2);
          latI = Math.atan2(z, Math.sqrt(x * x + y * y)) * RAD;
          lonI = Math.atan2(y, x) * RAD;
        }
        var pt = projectGlobe(lonI, latI, gm);
        if (pt.visible) {
          if (!pen) { ctx.moveTo(pt.x, pt.y); pen = true; }
          else ctx.lineTo(pt.x, pt.y);
        } else { pen = false; }
      }
      ctx.stroke();
      ctx.restore();
    });

    drawPins();
    ctx.restore();

    // Antique brass rim outline
    ctx.save();
    ctx.strokeStyle = '#5a3b20';
    ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.arc(gm.cx, gm.cy, gm.r, 0, Math.PI * 2);
    ctx.stroke();
    ctx.strokeStyle = '#b48f5a';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.arc(gm.cx, gm.cy, gm.r + 3, 0, Math.PI * 2);
    ctx.stroke();
    ctx.restore();

    var roseR = Math.max(20, Math.min(28, width * 0.03));
    drawCompassRose(54, height - 52, roseR);
  }

  function drawPins() {
    var focusId = state.hoveredId || state.selectedId;
    var connectedSet = {};
    if (focusId) {
      connectedSet[focusId] = true;
      getConnectedLinks(focusId).forEach(function (lnk) {
        connectedSet[lnk.target.id] = true;
      });
    }

    // Draw inactive pins first, then focused/selected pins on top
    var ordered = state.pins.slice().sort(function (a, b) {
      var aw = (a.id === state.selectedId ? 3 : a.id === state.hoveredId ? 2 : connectedSet[a.id] ? 1 : 0);
      var bw = (b.id === state.selectedId ? 3 : b.id === state.hoveredId ? 2 : connectedSet[b.id] ? 1 : 0);
      return aw - bw;
    });

    ordered.forEach(function (pin) {
      if (!pin.visible) return;
      var fam = FAMILY_MAP[pin.primaryFamily] || FAMILIES[0];
      var inFilter = !state.filteredIds || state.filteredIds.has(pin.id);
      var isActive = pin.id === state.selectedId || pin.id === state.hoveredId;
      var isConnected = focusId && connectedSet[pin.id];
      var famMatch = state.activeFamily === 'ALL' || pin.primaryFamily === state.activeFamily ||
        (state.activeFamily !== 'ALL' && state.arcs.some(function (a) {
          return a.family === state.activeFamily && (a.a.id === pin.id || a.b.id === pin.id);
        }));

      var alpha = inFilter ? 0.94 : 0.22;
      if (focusId && !isConnected) alpha *= 0.28;
      else if (state.activeFamily !== 'ALL' && !famMatch) alpha *= 0.25;

      var r = isActive ? 7.2 : (isConnected ? 5.6 : 4.5);

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.translate(pin.sx, pin.sy);

      if (isActive) {
        ctx.fillStyle = 'rgba(155, 59, 30, 0.22)';
        ctx.beginPath();
        ctx.arc(0, 0, r + 5.5, 0, Math.PI * 2);
        ctx.fill();
      }

      if (pin.isControl) {
        // Negative-control parchment diamond marker
        ctx.rotate(Math.PI / 4);
        ctx.fillStyle = isActive ? '#efe3c6' : '#f7f1e3';
        ctx.strokeStyle = '#5c4c39';
        ctx.lineWidth = isActive ? 2 : 1.25;
        ctx.fillRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7);
        ctx.strokeRect(-r * 0.85, -r * 0.85, r * 1.7, r * 1.7);
      } else {
        // Wax-seal antique medallion
        ctx.fillStyle = fam.color;
        ctx.beginPath();
        ctx.arc(0, 0, r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = isActive ? '#fdf3db' : '#3b2514';
        ctx.lineWidth = isActive ? 2.1 : 1.15;
        ctx.stroke();
        ctx.fillStyle = 'rgba(255, 245, 220, 0.72)';
        ctx.beginPath();
        ctx.arc(-r * 0.26, -r * 0.26, Math.max(1.1, r * 0.28), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    // Floating crisp sepia tooltip on hover
    if (state.hoveredId && state.pinById[state.hoveredId] && state.pinById[state.hoveredId].visible) {
      var hp = state.pinById[state.hoveredId];
      var label = (hp.item.title || hp.id);
      if (label.length > 52) label = label.slice(0, 50) + '…';
      var links = getConnectedLinks(hp.id);
      var sub = (hp.isControl ? 'Negative control' : 'Exploratory signal') + ' · ' + links.length + ' cross-cultural link(s)';
      ctx.save();
      ctx.font = 'bold 12px Georgia, "Palatino Linotype", serif';
      var w1 = ctx.measureText(label).width;
      ctx.font = '11px -apple-system, BlinkMacSystemFont, sans-serif';
      var w2 = ctx.measureText(sub).width;
      var bw = Math.max(w1, w2) + 20;
      var bh = 42;
      var tx = hp.sx + 12;
      var ty = hp.sy - bh - 10;
      if (tx + bw > width - 16) tx = hp.sx - bw - 12;
      if (ty < 16) ty = hp.sy + 14;
      ctx.fillStyle = 'rgba(253, 248, 236, 0.96)';
      ctx.strokeStyle = '#5a3b20';
      ctx.lineWidth = 1.2;
      ctx.fillRect(tx, ty, bw, bh);
      ctx.strokeRect(tx, ty, bw, bh);
      ctx.fillStyle = '#2d1c0e';
      ctx.font = 'bold 12px Georgia, "Palatino Linotype", serif';
      ctx.fillText(label, tx + 10, ty + 17);
      ctx.fillStyle = '#684a2d';
      ctx.font = '11px -apple-system, BlinkMacSystemFont, sans-serif';
      ctx.fillText(sub, tx + 10, ty + 33);
      ctx.restore();
    }
  }

  function draw() {
    if (!canvas || !ctx) return;
    var gd = window.AtlasGlobeData || {};
    var bg = ensureGrainCanvas(width, height);
    ctx.drawImage(bg, 0, 0, width, height);

    if (state.mode === 'globe') {
      drawGlobeMode(gd);
    } else {
      drawFlatMap(gd);
    }
    drawAntiqueBorder();
  }

  function resize() {
    if (!canvas) return;
    var wrap = canvas.parentElement;
    var rect = wrap ? wrap.getBoundingClientRect() : { width: 960, height: 480 };
    width = Math.max(280, Math.floor(rect.width));
    height = Math.max(260, Math.min(540, Math.floor(width < 600 ? width * 0.78 : width * 0.50)));
    dpr = Math.min(2, window.devicePixelRatio || 1);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = width + 'px';
    canvas.style.height = height + 'px';
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  }

  function findNearestPin(px, py) {
    var best = null;
    var bestDist = 14;
    state.pins.forEach(function (pin) {
      if (!pin.visible) return;
      var d = Math.hypot(pin.sx - px, pin.sy - py);
      if (d < bestDist) {
        bestDist = d;
        best = pin;
      }
    });
    return best;
  }

  function renderHud() {
    var hud = $('folkloreMapHud');
    if (!hud) return;
    clearNode(hud);

    var sel = $('mapClusterSelect');
    if (sel) sel.value = state.selectedId || '';

    var pin = state.selectedId ? state.pinById[state.selectedId] : null;
    if (!pin) {
      var intro = el('div', 'map-hud-empty');
      intro.appendChild(el('p', 'map-hud-kicker', 'Cartographic Legend'));
      intro.appendChild(el('h3', 'map-hud-title', 'Click any seal or arc to trace cross-cultural parallels'));
      intro.appendChild(el('p', 'map-hud-desc',
        state.pins.length + ' approved folklore clusters linked by ' + state.arcs.length +
        ' curated cross-cultural connections across 10 thematic families. Dashed diamonds denote negative controls (linked strictly to other negative controls to prevent apophenia).'));
      hud.appendChild(intro);
      return;
    }

    var item = pin.item;
    var top = el('div', 'map-hud-top');
    var roleText = pin.isControl ? 'Negative control' : 'Exploratory signal';
    top.appendChild(el('span', 'map-hud-badge ' + (pin.isControl ? 'is-control' : 'is-signal'), roleText));
    var closeBtn = el('button', 'map-hud-close', '×');
    closeBtn.type = 'button';
    closeBtn.setAttribute('aria-label', 'Close map inspection card');
    closeBtn.addEventListener('click', function () {
      state.selectedId = null;
      renderHud();
      draw();
    });
    top.appendChild(closeBtn);
    hud.appendChild(top);

    hud.appendChild(el('h3', 'map-hud-title', item.title || item.cluster_id));
    var domLabel = state.domainLabels[item._domain] || item._domain || '';
    var metaParts = [];
    if (domLabel) metaParts.push(domLabel);
    if (Array.isArray(item.regions) && item.regions.length) metaParts.push(item.regions.slice(0, 2).join(' · '));
    if (metaParts.length) hud.appendChild(el('p', 'map-hud-meta', metaParts.join(' — ')));

    var hypText = item.biomedical_hypothesis || '';
    if (hypText.length > 220) hypText = hypText.slice(0, 217).trim() + '…';
    if (hypText) hud.appendChild(el('p', 'map-hud-desc', hypText));

    var jumpBtn = el('button', 'map-action-btn is-primary', 'Jump to full 5-layer entry ↓');
    jumpBtn.type = 'button';
    jumpBtn.addEventListener('click', function () {
      if (typeof state.onFocusCluster === 'function') state.onFocusCluster(item.cluster_id);
    });
    hud.appendChild(jumpBtn);

    var links = getConnectedLinks(item.cluster_id);
    var linksSec = el('div', 'map-hud-links');
    linksSec.appendChild(el('h4', 'map-hud-links-heading', 'Cross-Cultural Links (' + links.length + ')'));

    if (!links.length) {
      linksSec.appendChild(el('p', 'map-hud-desc', 'No curated similarity arcs attached yet. Use the side-by-side comparator below to explore parallels manually.'));
    } else {
      links.forEach(function (entry) {
        var fam = FAMILY_MAP[entry.arc.family] || FAMILIES[0];
        var row = el('div', 'map-link-row');
        var rTop = el('div', 'map-link-top');
        var fTag = el('span', 'map-link-tag', entry.arc.contrastive ? 'Contrastive · Do not conflate' : entry.arc.label);
        fTag.style.borderColor = fam.color;
        fTag.style.color = fam.color;
        rTop.appendChild(fTag);
        row.appendChild(rTop);
        row.appendChild(el('strong', 'map-link-title', entry.target.item.title || entry.target.id));
        row.appendChild(el('p', 'map-link-note', entry.arc.note));

        var actions = el('div', 'map-link-actions');
        var cmpBtn = el('button', 'map-compare-btn', 'Compare side-by-side');
        cmpBtn.type = 'button';
        cmpBtn.addEventListener('click', function () {
          if (typeof state.onCompare === 'function') state.onCompare(item.cluster_id, entry.target.id);
        });
        var focBtn = el('button', 'map-focus-btn', 'Focus on map');
        focBtn.type = 'button';
        focBtn.addEventListener('click', function () {
          focusCluster(entry.target.id);
        });
        actions.appendChild(cmpBtn);
        actions.appendChild(focBtn);
        row.appendChild(actions);
        linksSec.appendChild(row);
      });
    }
    hud.appendChild(linksSec);
  }

  function centerOnPin(pin) {
    if (!pin) return;
    if (state.mode === 'globe') {
      state.lon = pin.lon;
      state.lat = Math.max(-60, Math.min(60, pin.lat));
    } else if (state.zoom > 1.05) {
      var m = getFlatMetrics();
      var xy = robinsonXY(pin.lon, pin.lat);
      state.panX = -xy.x * m.scale;
      state.panY = xy.y * m.scale;
    }
  }

  function focusCluster(clusterId) {
    var pin = state.pinById[clusterId];
    if (!pin) return;
    state.selectedId = clusterId;
    centerOnPin(pin);
    renderHud();
    draw();
  }

  function setMode(mode) {
    state.mode = mode === 'globe' ? 'globe' : 'map';
    var flatBtn = $('mapModeFlat');
    var globeBtn = $('mapModeGlobe');
    var pauseBtn = $('mapPauseBtn');
    if (flatBtn) flatBtn.setAttribute('aria-pressed', state.mode === 'map' ? 'true' : 'false');
    if (globeBtn) globeBtn.setAttribute('aria-pressed', state.mode === 'globe' ? 'true' : 'false');
    if (pauseBtn) pauseBtn.hidden = state.mode !== 'globe';
    draw();
  }

  function resetView() {
    state.panX = 0;
    state.panY = 0;
    state.zoom = 1;
    state.lon = 14;
    state.lat = 18;
    state.globeZoom = 1;
    draw();
  }

  function stepAnimation(ts) {
    if (!state.lastFrameTs) state.lastFrameTs = ts;
    var dt = Math.min(0.1, (ts - state.lastFrameTs) / 1000);
    state.lastFrameTs = ts;
    if (dt > 0) state.fpsHint = Math.round(0.85 * state.fpsHint + 0.15 * (1 / dt));

    var shouldDraw = false;
    if (state.mode === 'globe' && !state.paused && !state.dragging) {
      state.lon += dt * 7.5;
      if (state.lon > 180) state.lon -= 360;
      shouldDraw = true;
    }
    if ((state.hoveredId || state.selectedId) && !prefersReducedMotion) {
      state.phase += dt;
      shouldDraw = true;
    }
    if (shouldDraw) draw();
    state.rafId = window.requestAnimationFrame(stepAnimation);
  }

  function wireEvents() {
    if (wired) return;
    wired = true;
    canvas = $('folkloreMapCanvas');
    if (!canvas) return;
    ctx = canvas.getContext('2d');

    var flatBtn = $('mapModeFlat');
    var globeBtn = $('mapModeGlobe');
    var zoomInBtn = $('mapZoomIn');
    var zoomOutBtn = $('mapZoomOut');
    var resetBtn = $('mapResetBtn');
    var pauseBtn = $('mapPauseBtn');
    var locSel = $('mapClusterSelect');

    if (flatBtn) flatBtn.addEventListener('click', function () { setMode('map'); });
    if (globeBtn) globeBtn.addEventListener('click', function () { setMode('globe'); });
    if (zoomInBtn) zoomInBtn.addEventListener('click', function () {
      if (state.mode === 'globe') state.globeZoom = Math.min(3.5, state.globeZoom * 1.25);
      else state.zoom = Math.min(4.8, state.zoom * 1.25);
      draw();
    });
    if (zoomOutBtn) zoomOutBtn.addEventListener('click', function () {
      if (state.mode === 'globe') state.globeZoom = Math.max(0.85, state.globeZoom / 1.25);
      else state.zoom = Math.max(1, state.zoom / 1.25);
      if (state.zoom <= 1.01) { state.panX = 0; state.panY = 0; }
      draw();
    });
    if (resetBtn) resetBtn.addEventListener('click', resetView);
    if (pauseBtn) pauseBtn.addEventListener('click', function () {
      state.paused = !state.paused;
      pauseBtn.setAttribute('aria-pressed', state.paused ? 'true' : 'false');
      pauseBtn.textContent = state.paused ? 'Resume' : 'Pause';
    });
    if (locSel) locSel.addEventListener('change', function () {
      if (locSel.value) focusCluster(locSel.value);
      else { state.selectedId = null; renderHud(); draw(); }
    });

    canvas.addEventListener('pointerdown', function (ev) {
      state.dragging = true;
      state.dragMoved = false;
      state.dragX = ev.clientX;
      state.dragY = ev.clientY;
    });

    window.addEventListener('pointermove', function (ev) {
      var rect = canvas.getBoundingClientRect();
      var px = ev.clientX - rect.left;
      var py = ev.clientY - rect.top;
      if (state.dragging) {
        var dx = ev.clientX - state.dragX;
        var dy = ev.clientY - state.dragY;
        if (Math.hypot(dx, dy) > 3) state.dragMoved = true;
        state.dragX = ev.clientX;
        state.dragY = ev.clientY;
        if (state.mode === 'globe') {
          state.lon -= dx * 0.35 / state.globeZoom;
          state.lat = Math.max(-72, Math.min(72, state.lat + dy * 0.35 / state.globeZoom));
        } else {
          state.panX += dx;
          state.panY += dy;
        }
        draw();
        return;
      }
      if (px >= 0 && px <= rect.width && py >= 0 && py <= rect.height) {
        var hit = findNearestPin(px, py);
        var nextHover = hit ? hit.id : null;
        if (nextHover !== state.hoveredId) {
          state.hoveredId = nextHover;
          canvas.style.cursor = nextHover ? 'pointer' : 'grab';
          draw();
        }
      } else if (state.hoveredId) {
        state.hoveredId = null;
        draw();
      }
    });

    window.addEventListener('pointerup', function (ev) {
      if (!state.dragging) return;
      state.dragging = false;
      if (!state.dragMoved) {
        var rect = canvas.getBoundingClientRect();
        var hit = findNearestPin(ev.clientX - rect.left, ev.clientY - rect.top);
        if (hit) {
          state.selectedId = hit.id;
          renderHud();
          draw();
        }
      }
    });

    canvas.addEventListener('wheel', function (ev) {
      ev.preventDefault();
      var factor = ev.deltaY < 0 ? 1.15 : 0.87;
      if (state.mode === 'globe') {
        state.globeZoom = Math.max(0.85, Math.min(3.5, state.globeZoom * factor));
      } else {
        state.zoom = Math.max(1, Math.min(4.8, state.zoom * factor));
        if (state.zoom <= 1.01) { state.panX = 0; state.panY = 0; }
      }
      draw();
    }, { passive: false });

    canvas.addEventListener('dblclick', function () {
      if (state.mode === 'globe') state.globeZoom = Math.min(3.5, state.globeZoom * 1.35);
      else state.zoom = Math.min(4.8, state.zoom * 1.35);
      draw();
    });

    window.addEventListener('resize', resize);
    resize();
    if (typeof window.requestAnimationFrame === 'function' && !state.rafId) {
      state.rafId = window.requestAnimationFrame(stepAnimation);
    }
  }

  function update(cfg) {
    wireEvents();
    if (!cfg || typeof cfg !== 'object') return;
    state.items = Array.isArray(cfg.items) ? cfg.items : [];
    state.filteredIds = cfg.filteredIds instanceof Set ? cfg.filteredIds : null;
    if (typeof cfg.getPrimaryM49 === 'function') state.getPrimaryM49 = cfg.getPrimaryM49;
    if (cfg.domainLabels && typeof cfg.domainLabels === 'object') state.domainLabels = cfg.domainLabels;
    if (typeof cfg.onCompare === 'function') state.onCompare = cfg.onCompare;
    if (typeof cfg.onFocusCluster === 'function') state.onFocusCluster = cfg.onFocusCluster;
    if (state.selectedId && !state.items.some(function (x) { return x.cluster_id === state.selectedId; })) {
      state.selectedId = null;
    }
    buildPinsAndArcs();
    renderHud();
    resize();
  }

  function getState() {
    return {
      mode: state.mode,
      clusterCount: state.pins.length,
      arcCount: state.arcs.length,
      visibleArcCount: getVisibleArcs().length,
      activeFamily: state.activeFamily,
      selectedId: state.selectedId,
      fpsHint: state.fpsHint
    };
  }

  window.FolkloreMap = {
    update: update,
    focusCluster: focusCluster,
    getState: getState
  };
})();
