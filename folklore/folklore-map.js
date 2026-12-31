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

  /* Curated cross-cultural similarity & contrastive links across the 424 folklore clusters.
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
    { a: 'early-modern-possession-encephalitis-chorea-differential', b: 'tamil-sangam-pasalai-pallor-negative-control', family: 'negative_control_parallel', label: 'Literary-symptom caution', note: 'Negative-control parallel: poetic love-pallor conventions and convent chronicles both caution against literalistic medicalization of literary tropes.' },

    // Wave 7 Curated Cross-Cultural Anchor & Contrastive Links (132 links)
    { a: 'great-lakes-virunga-mazuku-co2-and-volcanic-lore', b: 'cameroon-nyos-monoun-exploding-lakes-geomythology', family: 'geoscience_gas', label: 'Cold volcanic CO2 pooling', note: 'Virunga mazuku ground-hugging diffuse CO2 vents and Cameroonian crater-lake overturns both trap dense cold CO2 in topographic basins, causing silent hypoxic asphyxiation.' },
    { a: 'eastern-congo-lake-kivu-mazuku-gas-vent-geomythology', b: 'java-dieng-sinila-upas-co2-valley-lore', family: 'geoscience_gas', label: 'Lethal CO2 hollow lore', note: 'Lake Kivu mazuku depressions and Javanese Dieng Pakaraman hollows both encode fatal oxygen-displacement zones created by dense magmatic CO2 pooling in calm valleys.' },
    { a: 'yunnan-guizhou-karst-cave-yanqi-asphyxia-lore', b: 'hierapolis-delphi-pneuma-volcanic-vents', family: 'geoscience_gas', label: 'Asphyxiating cavern CO2', note: 'Southwest Chinese karst cavern yanqi accounts and Anatolian Plutonium cave lore both record density-stratified geogenic CO2 depleting oxygen in enclosed hollows.' },
    { a: 'sichuan-zigong-huojing-salt-well-gas-chronicles', b: 'absheron-caucasian-mud-volcano-gas-seismic-lore', family: 'geoscience_gas', label: 'Pressurized methane seepage', note: 'Sichuan salt-well huojing vents and Caspian Absheron perpetual gas fissures both document fault-channeled thermogenic methane ignitions and acute gas-seepage hazards.' },
    { a: 'myanmar-minbu-nagapwet-sagaing-seismic-geomythology', b: 'absheron-caucasian-mud-volcano-gas-seismic-lore', family: 'geoscience_gas', label: 'Overpressured mud volcanoes', note: 'Burmese Minbu Nagapwet vents and Azerbaijani mud volcanoes both arise where fold-belt fractures expel pressurized methane and formation fluids atop hydrocarbon basins.' },
    { a: 'loess-plateau-yaodong-kang-coal-fume-asphyxia-lore', b: 'korean-ondol-gudeul-flue-gas-co-lore', family: 'geoscience_gas', label: 'Sub-floor CO hypoxia', note: 'Chinese yaodong/huokang winter heating cautions and Korean ondol/yeontan lore both document lethal odorless carbon monoxide accumulation from indoor combustion in sealed sleeping spaces.' },
    { a: 'welsh-cornish-coblynau-knocker-mine-damp-lore', b: 'carpathian-burkut-kyselka-salt-mine-legends', family: 'geoscience_gas', label: 'Subterranean gas miner lore', note: 'Welsh-Cornish mine-damp spirits and Carpathian salt-miner guardian legends both frame density-stratified underground CO2/methane pockets and lithostatic creaks as cautionary mine folklore.' },
    { a: 'taiwan-qing-seismic-sulfur-fumarole-chronicles', b: 'japanese-onsen-toji-kusatsu-sulfur-balneology-lore', family: 'geoscience_gas', label: 'Fumarole H2S toxicity', note: 'Taiwanese Tatun sulfur-fumarole accounts and Japanese Nasu/Kusatsu solfatara lore both record hyperacidic waters and lethal hydrogen sulfide pooling in volcanic depressions.' },
    { a: 'andean-banos-del-inca-geothermal-springs-lore', b: 'balkan-roman-ottoman-banja-thermal-spring-epigraphy-lore', family: 'geoscience_gas', label: 'Fault-line thermal baths', note: 'Northern Andean Banos del Inca springs and Balkan banja thermal sites both anchor civic bathing traditions around fault-controlled sulfurous outflows and vasodilation physiology.' },
    { a: 'tibetan-chutsen-geothermal-mineral-bath-chronicles', b: 'iranian-alborz-sabalan-geothermal-travertine-lore', family: 'geoscience_gas', label: 'Highland geothermal travertine', note: 'Tibetan Yangbajain chu-tshan baths and Iranian Sabalan/Badab-e Surt springs both combine fault-driven sulfurous hot waters with mineral-degassing hazards and balneological lore.' },
    { a: 'korean-joseon-oncheon-thermal-spring-chronicles', b: 'iberian-pyrenean-caldas-eaux-chaudes-thermal-spring-devotion', family: 'geoscience_gas', label: 'Granite-fault thermal devotions', note: 'Korean royal oncheon chronicles and Iberian caldas traditions both institutionalize perennial fault-zone mineral bathing for thermal relaxation without validating clinical cures.' },
    { a: 'transcaucasian-sulfur-bath-royal-hunt-guild-lore', b: 'dead-sea-levantine-bitumen-sulfur-geology-lore', family: 'geoscience_gas', label: 'Sulfurous spring traditions', note: 'South Caucasian Abanotubani bathhouse guilds and Jordan Rift sulfur-spring chronicles both trace long-standing civic customs around tectonic H2S-bearing outflows.' },
    { a: 'icelandic-laki-moduhardindin-eldrit-volcanic-haze', b: 'indonesian-tambora-krakatau-tephra-darkness-lore', family: 'geoscience_gas', label: 'Volcanic aerosol dry fog', note: 'Iceland\'s 1783 Laki sulfuric dry fog and Indonesia\'s 1815/1883 Tambora-Krakatau tephra veils both document transregional atmospheric darkening, airway injury, and secondary famine.' },
    { a: 'mexican-paricutin-popocatepetl-volcanic-ash-lore', b: 'japanese-fuji-hoei-1707-sakurajima-tephra-chronicles', family: 'geoscience_gas', label: 'Respirable volcanic ashfall', note: 'Mexican stratovolcano tephra chronicles and Japanese Mount Fuji/Sakurajima ashfall records both document acute conjunctivitis, bronchitis, and crystalline-silica airway irritation downwind.' },
    { a: 'lesser-antilles-soufriere-pelee-volcanic-gas-lore', b: 'philippine-taal-mayon-volcano-omen-chronicles', family: 'geoscience_gas', label: 'Pyroclastic surge hazards', note: 'Caribbean Pelee/Soufriere nuees ardentes and Philippine Taal/Mayon phreatomagmatic surges both preserve oral and archival warnings of superheated gas clouds and silica-ash inhalation.' },
    { a: 'aotearoa-maori-tarawera-1886-volcanic-geomythology', b: 'sicilian-aeolian-aegean-volcanic-ash-geomythology', family: 'geoscience_gas', label: 'Arc-volcano tephra memory', note: 'Maori 1886 Tarawera eruption lore and Mediterranean Etna-Santorini chronicles both embed phreatomagmatic ashfall, lake seiches, and disaster memory into sacred geography.' },
    { a: 'korean-dokkaebibul-marsh-gas-tidal-mirage-lore', b: 'onibi-kitsunebi-shiranui-marsh-optics', family: 'atmospheric_optics', label: 'East Asian wetland lights', note: 'Korean dokkaebi-bul mudflat lights and Japanese onibi/shiranui both parallel methane/phosphine wetland luminescence, coastal thermal inversions, and autokinetic rod-vision drift.' },
    { a: 'korean-dokkaebibul-marsh-gas-tidal-mirage-lore', b: 'pampas-luz-mala-brazilian-boitata-swamp-light', family: 'atmospheric_optics', label: 'Phosphine and bog luminescence', note: 'Korean tidal-flat dokkaebi-bul and South American luz mala/boitata both link anaerobic wetland gas oxidation and low-light visual illusions to wandering nocturnal spirits.' },
    { a: 'rann-kutch-chir-batti-mrigatrishna-optics-lore', b: 'nordic-celtic-will-o-the-wisp-marsh-gas', family: 'atmospheric_optics', label: 'Salt-flat vs bog lights', note: 'Rann of Kutch chir batti salt-marsh lights and European will-o\'-the-wisp traditions both combine biogenic wetland gas hypotheses with boundary-layer optical mirage refraction.' },
    { a: 'arabian-samum-wind-sarab-mirage-caravan-lore', b: 'saharan-sarab-desert-mirage-caravan-optics-lore', family: 'atmospheric_optics', label: 'Desert inferior mirage optics', note: 'Arabian and Saharan sarab caravan traditions both describe skyward refraction over solar-heated sand plains compounded by hyperthermic dehydration during desert crossings.' },
    { a: 'scottish-northern-isles-haar-sea-fog-tidal-omens-lore', b: 'onibi-kitsunebi-shiranui-marsh-optics', family: 'atmospheric_optics', label: 'Coastal thermal-inversion mirages', note: 'Scottish Hildaland sea-fog superior mirages and Kyushu Yatsushiro shiranui refractive lights both arise from sharp thermal inversions over cool coastal waters.' },
    { a: 'uyghur-turpan-karez-taklamakan-qara-boran-lore', b: 'arabian-samum-wind-sarab-mirage-caravan-lore', family: 'atmospheric_optics', label: 'Desert dust vs heat mirage', note: 'Taklamakan qara boran black-out silt plumes and Arabian samum heat-wind lore both encode caravan halting rules against extreme optical-thermal desert hazards.' },
    { a: 'korean-sansin-mountain-fog-hypothermia-lore', b: 'scottish-northern-isles-haar-sea-fog-tidal-omens-lore', family: 'atmospheric_optics', label: 'Whiteout and acoustic disorientation', note: 'Korean ridge fog/Brocken-specter lore and Northern Isles haar-fog acoustics both link advection mist, impaired visual-vestibular orientation, and cold exposure to watchful-spirit omens.' },
    { a: 'baltic-folk-astronomy-pleiades-lunar-lore', b: 'sami-guovssahasat-aurora-and-kaamos-darkness-lore', family: 'atmospheric_optics', label: 'High-latitude sky phenology', note: 'Baltic Pleiades/Milky Way winter timekeeping and Sami aurora/kaamos lore both anchor circadian schedules and frost-weather omens in northern atmospheric transparency.' },
    { a: 'micronesian-marshallese-carolinian-swell-piloting-lore', b: 'baltic-folk-astronomy-pleiades-lunar-lore', family: 'atmospheric_optics', contrastive: true, label: 'Contrastive: swell vs stars', note: 'Contrasting sensory-navigation systems: Micronesian wayfinders integrate atoll-refracted ocean-swell frequencies via vestibular hull motion, whereas Baltic star lore relies on high-latitude optical sky clarity and avian flyways.' },
    { a: 'western-ghats-wild-yam-leaching-detox-lore', b: 'maritime-sea-gadung-pangium-leaching-lore', family: 'culinary_detox', label: 'Wild tuber dioscorine leaching', note: 'South Indian wild yam/cycad processing and Maritime Southeast Asian gadung/keluak traditions both employ multi-day aqueous leaching to remove neurotoxic dioscorine and cyanogenic glycosides.' },
    { a: 'western-ghats-wild-yam-leaching-detox-lore', b: 'polynesian-taro-aroid-raphide-acridity-lore', family: 'culinary_detox', label: 'Raphide and tuber detoxification', note: 'Western Ghats wild-tuber leaching and Polynesian aroid processing both neutralize irritating calcium-oxalate raphides alongside systemic botanical toxins through soaking and heat.' },
    { a: 'jiuhuang-bencao-wild-famine-botanical-leaching-lore', b: 'amazonian-mani-tipiti-bitter-manioc-detox-lore', family: 'culinary_detox', label: 'Famine-plant aqueous leaching', note: 'Ming-Qing Jiuhuang Bencao wild-tuber soaking and Amazonian tipiti cassava pressing represent independent empirical workflows removing water-soluble cyanogens, tannins, and oxalates.' },
    { a: 'indo-gangetic-khesari-lathyrism-famine-pulse-lore', b: 'central-african-bitter-cassava-soaking-taboo-konzo', family: 'culinary_detox', label: 'Drought-famine neurotoxic staples', note: 'South Asian khesari (beta-ODAP neurolathyrism) and Central African konzo (cyanogenic cassava) both illustrate upper-motor-neuron spastic paralysis triggered when subsistence crises force unmitigated staple reliance.' },
    { a: 'andean-chuno-tunta-freeze-dried-potato-preservation', b: 'mesoamerican-nixtamal-maize-vs-pellagra', family: 'culinary_detox', label: 'Highland staple food engineering', note: 'Andean freeze-thaw-leached chuno removing bitter potato glycoalkaloids and Mesoamerican alkaline nixtamalization releasing niacin both transform staple crops into shelf-stable, safer nutrition.' },
    { a: 'australian-nardoo-sporocarp-thiaminase-burke-wills-lore', b: 'polished-rice-kakke-beriberi-thiamine', family: 'culinary_detox', contrastive: true, label: 'Contrastive: enzymatic vs milling', note: 'Both cause acute thiamine (vitamin B1) deficiency, but via opposite mechanisms: unheated Australian nardoo sporocarps actively cleave B1 with thiaminase I, whereas rice polishing mechanically strips thiamine-rich bran.' },
    { a: 'ethiopian-eritrean-teff-injera-fermentation-lore', b: 'west-african-dawadawa-soumbala-locust-bean-fermentation', family: 'culinary_detox', label: 'Phytate and antinutrient fermentation', note: 'Ethiopian teff-injera lactic fermentation and West African dawadawa Bacillus fermentation both degrade antinutritional phytates and tannins while boosting mineral and amino-acid bioavailability.' },
    { a: 'korean-jang-meju-fermentation-mycotoxin-lore', b: 'fujian-hakka-hongqu-red-yeast-fermentation-lore', family: 'culinary_detox', label: 'Competitive mold and mycotoxins', note: 'Korean meju/doenjang fermentation uses Bacillus and Aspergillus to degrade aflatoxins, whereas Fujian hongqu Monascus rice fermentation suppresses bacterial spoilage while requiring citrinin strain control.' },
    { a: 'levantine-olive-harvest-cistern-drought-traditions', b: 'sri-lanka-goraka-ambul-thiyal-preservation-lore', family: 'culinary_detox', label: 'Polyphenol and acid preservation', note: 'Levantine olive oleuropein leaching/lactic brining and Sri Lankan Garcinia goraka acid-curing both use organic acids and phenolics to stabilize perishable harvests without refrigeration.' },
    { a: 'vietnam-nuoc-mam-halophilic-fermentation-heritage', b: 'malay-bruneian-belacan-tapai-fermentation-lore', family: 'culinary_detox', label: 'Halophilic paste sodium trade-off', note: 'Vietnamese nuoc mam and Malay belacan/budu both rely on high-salinity proteolysis to block botulism and spoilage while introducing chronic dietary sodium loads.' },
    { a: 'east-african-pastoral-olopololi-drought-and-mursik-lore', b: 'kazakh-kyrgyz-qymyz-shubat-fermentation-microbiology-lore', family: 'culinary_detox', label: 'Pastoral lactic milk curing', note: 'East African charred-calabash mursik and Central Asian fermented qymyz/shubat both employ lactic-acid bacteria to suppress enteric pathogens, though heavy charring in mursik introduces PAH trade-offs.' },
    { a: 'kurdish-zagros-gazo-manna-acorn-lore', b: 'balkan-slavonic-glagolitic-phytonymy-midsummer-flora-lore', family: 'culinary_detox', label: 'Montane botanical calendars', note: 'Zagros oak-manna exudate harvesting and Balkan midsummer Galium phytonymy both anchor community subsistence and taxonomic memory in narrow montane phenological windows.' },
    { a: 'tamil-kathiri-veyil-panakam-neer-mor-lore', b: 'winter-evergreen-anneda-scurvy-ascorbate', family: 'culinary_detox', label: 'Empirical seasonal deficit buffers', note: 'South Indian summer neer mor/panakam electrolyte stations and St. Lawrence winter evergreen decoctions exemplify culturally codified botanical and fermented drinks buffering acute seasonal physiological stress.' },
    { a: 'philippine-malaysian-red-tide-pufferfish-toxin-lore', b: 'jiangnan-yangtze-hetun-pufferfish-spring-toxin-lore', family: 'environmental_toxin', label: 'Sodium-channel marine neurotoxins', note: 'Philippine/Sabah Pyrodinium red-tide saxitoxin and Yangtze Takifugu pufferfish tetrodotoxin both block voltage-gated sodium channels, driving strict seasonal harvest taboos.' },
    { a: 'philippine-malaysian-red-tide-pufferfish-toxin-lore', b: 'pacific-reef-fish-ciguatera-avoidance-taboos', family: 'environmental_toxin', label: 'Tropical reef and bloom toxins', note: 'Southeast Asian saxitoxin/TTX taboos and Oceanic ciguatera fish-avoidance rules both codify local ecological tracking of bioaccumulated marine dinoflagellate and benthic toxins.' },
    { a: 'germanic-low-countries-antoniusfeuer-mutterkorn-lexicon', b: 'medieval-french-ignis-sacer-antonine-annals', family: 'environmental_toxin', label: 'Ergot ischemia and grain relief', note: 'Germanic Antoniusfeuer and French mal des ardents chronicles document parallel Claviceps purpurea rye contamination waves where Antonine hospice bread substitution inadvertently halted exposure.' },
    { a: 'carpathian-bohemian-holod-sporysz-famine-lore', b: 'indo-gangetic-khesari-lathyrism-famine-pulse-lore', family: 'environmental_toxin', label: 'Famine-amplified crop neurotoxins', note: 'Carpathian damp-rye ergotism during spring grain scarcity and Indo-Gangetic drought khesari lathyrism both show poverty-concentrated neurotoxicity when populations exhaust safe staples.' },
    { a: 'javanese-tempe-bongkrek-toxicology-prohibition-lore', b: 'caribbean-ackee-smiling-pod-vomiting-sickness-lore', family: 'environmental_toxin', label: 'Mitochondrial toxin food taboos', note: 'Javanese tempe bongkrek (bongkrekic acid ANT inhibition) and Jamaican unripe ackee (hypoglycin A beta-oxidation block) both enforce strict culinary prohibitions against fatal metabolic-energy collapse.' },
    { a: 'javanese-tempe-bongkrek-toxicology-prohibition-lore', b: 'korean-jang-meju-fermentation-mycotoxin-lore', family: 'environmental_toxin', contrastive: true, label: 'Contrastive: fatal vs safe ferment', note: 'Contrasting fermentation outcomes: coconut-residue tempe bongkrek favors lethal Burkholderia bongkrekic-acid production, whereas rice-straw meju bacteria competitively suppress Aspergillus aflatoxins.' },
    { a: 'barbados-jamaica-dry-bellyache-rum-lead-colic-lore', b: 'waidan-cinnabar-mercury-toxicology', family: 'environmental_toxin', label: 'Heavy-metal chronicle toxicology', note: 'Caribbean lead-still rum colic confirmed in skeletal burials and Chinese cinnabar alchemy toxicity illustrate distinct historical heavy-metal exposures (lead vs. mercuric speciation).' },
    { a: 'north-india-bengal-argemone-mustard-dropsy-lore', b: 'pythagorean-mediterranean-fava-bean-g6pd', family: 'environmental_toxin', contrastive: true, label: 'Contrastive: adulterant vs G6PD', note: 'Contrasting seed-toxicity mechanisms: Argemone mexicana oil adulteration causes universal sanguinarine endothelial dropsy, whereas Mediterranean Vicia faba hemolysis selectively strikes inherited G6PD deficiency.' },
    { a: 'maghrebi-addad-atractylis-gummifera-foraging-toxin-lore', b: 'pontic-xenophon-mad-honey-grayanotoxin', family: 'environmental_toxin', label: 'Foraged botanical poisoning lore', note: 'North African Atractylis gummifera root confusion (atractyloside hepatotoxicity) and Anatolian Rhododendron mad honey (grayanotoxin) both encode sharp ecological warnings against toxic wild flora.' },
    { a: 'caribbean-manchineel-manzanillo-coastal-toxin-lore', b: 'sichuan-guizhou-qichuang-lacquer-dermatitis-lore', family: 'environmental_toxin', label: 'Contact-dermatitis plant saps', note: 'Caribbean manchineel phorbol-ester sap/smoke blistering and Southwest Chinese lacquer-tree urushiol dermatitis represent distinct acute irritant versus delayed Type IV allergic plant contact syndromes.' },
    { a: 'rajasthan-punjab-deccan-fluoride-well-bankapatti-lore', b: 'korean-jeju-yeongdeung-halmang-typhoon-basalt-lore', family: 'environmental_toxin', contrastive: true, label: 'Contrastive: fluoride vs basalt', note: 'Contrasting aquifer hydrochemistry: arid Indian granitic groundwater leaches toxic geogenic fluoride causing skeletal fluorosis, whereas Jeju basalt lava-tube springs yield low-residence potable coastal water.' },
    { a: 'persian-afghan-esfand-wild-rue-apotropaic-lore', b: 'japanese-edo-meireki-fire-kaji-urban-smoke-lore', family: 'environmental_toxin', contrastive: true, label: 'Contrastive: ritual vs urban smoke', note: 'Contrasting smoke-exposure contexts: Iranian esfand burning generates pungent beta-carboline sensory aerosols with ingestion taboos, whereas Edo urban conflagrations caused lethal carbon-monoxide and particulate asphyxiation.' },
    { a: 'himalayan-goiter-salt-trade-galaganda-lore', b: 'carpathian-alpine-vole-kropf-goiter-lore', family: 'metabolic_nutrition', label: 'Glaciated-valley iodine goiter', note: 'Himalayan galaganda traditions and Carpathian-Alpine Kropf topography both trace severe endemic goiter to post-glacial leached mountain soils, inland salt deficits, and valley hydrochemistry.' },
    { a: 'lanna-shan-bo-kluea-salt-well-kho-phok-lore', b: 'east-asian-xiao-ke-and-seaweed-ying-lore', family: 'metabolic_nutrition', label: 'Rock-salt vs seaweed iodine', note: 'Northern Thai inland halite salt-well goiter zones complement East Asian chronicles linking inland mountain valleys to neck swellings (ying) relieved by marine algae.' },
    { a: 'sichuan-yunnan-keshan-kashin-beck-shuitu-chronicles', b: 'himalayan-goiter-salt-trade-galaganda-lore', family: 'metabolic_nutrition', label: 'Leached-soil trace-element belts', note: 'Southwest China\'s selenium-deficient shuitu cardiomyopathy/chondronecrosis belt parallels Himalayan iodine-leached mountain valleys as geochemically bounded nutritional syndromes.' },
    { a: 'hebridean-northern-isles-feamainn-kelp-winter-chronicles', b: 'east-asian-xiao-ke-and-seaweed-ying-lore', family: 'metabolic_nutrition', label: 'Marine macroalgae micronutrient use', note: 'Scottish/Hebridean intertidal kelp harvesting and East Asian marine-algae records both highlight coastal macroalgae as rich iodine and mineral buffers against winter or inland scarcity.' },
    { a: 'saharan-camel-milk-gariss-and-lben-fermentation-lore', b: 'pastoralist-milk-traditions-lactase-persistence', family: 'metabolic_nutrition', label: 'Pastoral camel vs cow dairy', note: 'Saharan fermented dromedary gariss/lben and East African/European lactase-persistence pastoralism illustrate microbial lactose breakdown versus genetic enhancer selection in arid and temperate herding.' },
    { a: 'sakha-evenki-polar-night-chyskhaan-cold-adaptation-lore', b: 'andean-soroche-mountain-lore-hypoxia-epas1', family: 'metabolic_nutrition', label: 'Genetic extreme-climate adaptation', note: 'Siberian Sakha thyroid-lipid cold-thermogenesis variants (THRB/UCP) parallel Andean and Tibetan EPAS1 hypoxia variants as population-genetic adaptations documented alongside extreme-climate folklore.' },
    { a: 'deccan-ragi-millet-kere-tank-drought-lore', b: 'maluku-sarawak-sago-palm-starch-lore', family: 'metabolic_nutrition', label: 'Slow-digesting drought staples', note: 'South Indian finger-millet (ragi) polyphenols and Moluccan-Bornean retrograded sago starch both lower postprandial glycemic excursions while requiring complementary protein and mineral pairings.' },
    { a: 'tamil-kerala-pazham-kanji-fermented-rice-lore', b: 'mesoamerican-pulque-octli-agave-fermentation-lore', family: 'metabolic_nutrition', label: 'Fermented carbohydrate hydration', note: 'South Indian overnight-fermented pazham kanji and Mesoamerican agave pulque both supply lactic-acid microbial metabolites, B-vitamins, and hydration in hot or semi-arid climates.' },
    { a: 'mesopotamian-arabian-date-palm-dibis-oasis-lore', b: 'south-asian-madhumeha-honey-urine-lore', family: 'metabolic_nutrition', label: 'Oasis sugars vs honey-urine', note: 'Historical high-fructose Arabian date-dibis oasis diets and classical South Asian madhumeha observations frame long-standing cultural encounters with glycemic load and metabolic transition.' },
    { a: 'khorezm-bukhara-qovun-melon-storage-heritage', b: 'mesopotamian-arabian-date-palm-dibis-oasis-lore', family: 'metabolic_nutrition', label: 'Oasis dried-fruit sugar storage', note: 'Central Asian sun-dried qovun melons and Mesopotamian-Arabian date dibis syrups both preserved concentrated seasonal fructose and potassium across arid winter or caravan scarcity.' },
    { a: 'finnic-tuohi-tervanpoltto-and-1866-nalkavuodet-archives', b: 'jiangnan-drought-salinity-famine-edema-chronicles', family: 'metabolic_nutrition', label: 'Famine edema and DOHaD shocks', note: 'Finland\'s 1866-1868 frost-famine archives and Jiangnan drought-edema chronicles both document multi-year caloric-protein collapse with long-term cardiometabolic DOHaD hypotheses.' },
    { a: 'georgian-armenian-qvevri-karas-rtveli-philology', b: 'podagra-king-disease-lore-vs-urate-genetics', family: 'metabolic_nutrition', label: 'Fermented alcohol and urate risk', note: 'South Caucasian qvevri wine-feast moderation norms and Mediterranean-Pacific podagra/urate genetics both intersect ethanol-driven urate retention and cardiometabolic lipid pathways.' },
    { a: 'korean-kimjang-kimchi-fermentation-winter-lore', b: 'japanese-edo-miso-shoyu-tsukemono-fermentation-lore', family: 'metabolic_nutrition', label: 'Winter ferment sodium paradox', note: 'Korean kimjang kimchi and Japanese miso/tsukemono both preserve winter ascorbate and beneficial microbes via high salinity that elevates regional hypertension risk.' },
    { a: 'ryukyuan-okinawa-tofuyo-longevity-diet-lore', b: 'anatolian-ottoman-tarhana-boza-fermented-grain-lore', family: 'metabolic_nutrition', label: 'Probiotic peptide lipid matrices', note: 'Ryukyuan fermented soy tofuyo and Anatolian fermented cereal tarhana/boza both exemplify microbial proteolysis of staple proteins into bioactive peptides.' },
    { a: 'gulf-of-guinea-red-palm-oil-elaeis-carotenoid-lore', b: 'sahelian-shea-karite-baobab-dry-season-nutrition-lore', family: 'metabolic_nutrition', label: 'African lipid-vitamin buffers', note: 'Forest-belt red palm oil (provitamin-A carotenoids and tocotrienols) and Sahelian shea/baobab pulp (vitamin C and barrier lipids) provide complementary micronutrient buffers across ecological zones.' },
    { a: 'senegambian-wolof-lebou-ndep-therapeutic-ritual-idiom', b: 'malagasy-tromba-ancestral-possession-guilds', family: 'psychosocial_idiom', label: 'African communal ritual healing', note: 'Senegambian Wolof/Lebou Ndep ceremonies and Malagasy tromba guilds both mobilize extended kin, rhythmic drumming, and non-stigmatizing ritual containment for acute distress.' },
    { a: 'isan-lao-phi-pop-spirit-possession-idiom', b: 'hausa-bori-spirit-possession-therapeutic-guilds', family: 'psychosocial_idiom', label: 'Possession as distress idiom', note: 'Mekong phi pop possession accusations and West African Hausa bori guilds both organize unexplained somatic wasting, social strain, and dissociative episodes into structured community mediation.' },
    { a: 'khmer-khyal-wind-attack-distress-idiom', b: 'korean-hwabyung-donguibogam-distress', family: 'psychosocial_idiom', label: 'Autonomic panic and anger idioms', note: 'Cambodian khyal \'wind-attack\' orthostatic panic loops and Korean hwa-byung suppressed-anger somatic syndromes illustrate culturally scripted autonomic distress responses.' },
    { a: 'ainu-hokkaido-imu-startle-idiom-ethnography', b: 'malay-indonesian-latah-amok-cultural-idioms', family: 'psychosocial_idiom', label: 'Cross-cultural hyperstartle idioms', note: 'Hokkaido Ainu imu and Malay-Indonesian latah are grouped in transcultural neurology as culturally elaborated brainstem startle-echo scripts rather than unitary organic disease.' },
    { a: 'levantine-qarina-tabia-kabsa-postpartum-lore', b: 'anatolian-central-asian-alkarisi-albasti-postpartum-lore', family: 'psychosocial_idiom', label: 'Postpartum 40-day protective idioms', note: 'Levantine qarina/arba\'in visitor-restriction norms and Anatolian-Central Asian Al Karisi traditions both mobilize social protection around maternal-neonatal infection and mood vulnerability.' },
    { a: 'iberian-occitan-mal-de-ojo-begizko-envy-gaze-lore', b: 'latam-mal-de-ojo-empacho-pediatric-frameworks', family: 'psychosocial_idiom', label: 'Transatlantic evil-eye continuity', note: 'Iberian mal de ojo/begizko envy-regulation norms and Latin American mal de ojo pediatric frameworks trace shared transatlantic folk etiologies buffering infant vulnerability.' },
    { a: 'kazakh-baqsy-qobyz-ritual-trance-distress-lore', b: 'red-sea-nile-zar-idiom-of-distress-ceremonies', family: 'psychosocial_idiom', label: 'Acoustic trance catharsis guilds', note: 'Steppe Kazakh baqsy-qobyz ceremonies and Nile/Red Sea zar guilds both use rhythmic musical entrainment and collective kin support to process grief and conversion-like distress.' },
    { a: 'persian-tajik-malikhuliya-nowruz-catharsis-lore', b: 'persian-anatolian-sard-o-garm-humoral-diet-lore', family: 'psychosocial_idiom', label: 'Perso-Islamic humoral distress lore', note: 'Classical Persian-Tajik malikhuliya melancholia narratives and Anatolian-Iranian sard-o-garm humoral frameworks both embed affective distress within pre-modern temperament balance.' },
    { a: 'philippine-pasma-usog-humoral-idiom-lore', b: 'mesoamerican-susto-espanto-tonalli-distress-lore', family: 'psychosocial_idiom', label: 'Thermal-fright somatic idioms', note: 'Philippine pasma/usog humoral-contact idioms and Mesoamerican susto/espanto distress narratives both map benign autonomic tremor, malaise, or infant colic onto relational reassurance scripts.' },
    { a: 'finnic-savusauna-loyly-vihta-loitsut-lore', b: 'maghrebi-hammam-steam-and-ghassoul-clay-traditions', family: 'psychosocial_idiom', label: 'Thermal-bath autonomic rebound', note: 'Finnish savusauna heat-whisking rituals and Maghrebi hammam steam bathhouses both pair passive whole-body heating with parasympathetic rebound and communal stress recovery.' },
    { a: 'mesoamerican-temazcal-sweat-bath-hydrothermal-lore', b: 'finnic-savusauna-loyly-vihta-loitsut-lore', family: 'psychosocial_idiom', contrastive: true, label: 'Contrastive: CO-risk vs smoke sauna', note: 'Shared thermal vasodilation and ritual stress relief, but poorly vented wood-fired Mesoamerican temazcal chambers carry documented indoor CO and PAH exposure risks compared with pre-aired smoke saunas.' },
    { a: 'scottish-northern-isles-selkie-roane-genealogy-lore', b: 'ambras-hypertrichosis-vs-werewolf-folklore', family: 'psychosocial_idiom', contrastive: true, label: 'Contrastive: founder trait vs myth', note: 'Northern Isles selkie lore plausibly refracted real island founder-effect skin/limb variants alongside drowning grief, whereas European werewolf folklore has zero causal link to Ambras congenital hypertrichosis.' },
    { a: 'irish-ringfort-lios-boundary-taboo-lore', b: 'argentine-cuyo-zonda-pampero-foehn-wind-lore', family: 'psychosocial_idiom', contrastive: true, label: 'Contrastive: taboo vigilance vs foehn', note: 'Contrasting landscape-distress triggers: Irish ringfort dread reflects internalized norm vigilance and anticipatory arousal, whereas Argentine Zonda distress involves physical barometric drops, low humidity, and dust.' },
    { a: 'korean-jeju-haenyeo-mulsum-diving-lore', b: 'japanese-ama-shiso-cold-water-breath-hold-diving-lore', family: 'neuro_acute', label: 'East Asian breath-hold divers', note: 'Korean Jeju haenyeo and Japanese ama cold-water divers share mammalian dive-reflex physiology, shallow-water hypoxic blackout, and repetitive taravana-like decompression risks.' },
    { a: 'sulu-sulawesi-sama-bajau-diving-tide-lore', b: 'arabian-gulf-pearl-diving-ghaws-barotrauma-lore', family: 'neuro_acute', contrastive: true, label: 'Contrastive: splenic trait vs trauma', note: 'Both face shallow-water blackout and barotrauma, yet Sama-Bajau divers carry PDE10A-linked splenic apnea adaptations whereas historic Gulf stone-weighted ghaws fleets suffered acute tympanic perforation and brine otitis.' },
    { a: 'korean-jeju-haenyeo-mulsum-diving-lore', b: 'sulu-sulawesi-sama-bajau-diving-tide-lore', family: 'neuro_acute', label: 'Genomic diving adaptations', note: 'Jeju haenyeo cold-tolerance/blood-pressure selection and Sama-Bajau splenic PDE10A selection represent distinct population-genomic adaptations in traditional breath-hold diving cultures.' },
    { a: 'vietnam-trung-gio-cao-gio-wind-illness-lore', b: 'arabic-al-rih-al-ahmar-jinn-palsy-stroke-lore', family: 'neuro_acute', label: 'Wind-strike acute palsy idioms', note: 'Vietnamese trung gio and Arabic al-rih al-ahmar both group abrupt stroke, Bell\'s palsy, and vasovagal syncope under atmospheric \'wind\' idioms—with cao gio ecchymoses often misread clinically.' },
    { a: 'vietnam-trung-gio-cao-gio-wind-illness-lore', b: 'irish-falling-sickness-holy-well-lexicon', family: 'neuro_acute', label: 'Umbrella acute-collapse lexicons', note: 'Vietnamese trung gio and Irish \'falling sickness\' both pool heterogeneous acute emergencies—vasovagal syncope, stroke, seizures, and viral malaise—requiring modern clinical differentiation.' },
    { a: 'japanese-yuki-onna-tohoku-blizzard-hypothermia-lore', b: 'alpdrucken-batibat-pisadeira-sleep-pressure', family: 'neuro_acute', contrastive: true, label: 'Contrastive: hypothermia vs REM', note: 'Contrastive sleep-and-lethargy motifs: Yuki-onna\'s \'icy breath\' mirrors progressive fatal hypothermia apathy and hallucinations, whereas Alpdrucken/batibat reflect benign, nonfatal REM-atonia sleep paralysis.' },
    { a: 'japanese-tengu-kamikakushi-mountain-exhaustion-lore', b: 'korean-sansin-mountain-fog-hypothermia-lore', family: 'neuro_acute', label: 'Mountain exhaustion and mist', note: 'Japanese kamikakushi/hidaru-gami and Korean Sansin ridge-fog lore both reflect wilderness fasting hypoglycemia, cold-induced cognitive confusion, and landmark-poor terrain disorientation.' },
    { a: 'png-kuru-fore-mortuary-prion-ethnohistory', b: 'guam-chamorro-lytico-bodig-fadang-chronicles', family: 'neuro_acute', contrastive: true, label: 'Contrastive: prion vs cycad neuro', note: 'Two landmark Pacific neuroepidemiology histories: PNG Fore kuru was proven to be a mortuary-transmitted prion disease selecting PRNP codon 129, whereas Guam lytico-bodig reflects ALS-PDC neurotoxicity/environmental hypotheses.' },
    { a: 'png-kuru-fore-mortuary-prion-ethnohistory', b: 'west-african-ogbanje-abiku-recurrent-crisis-lore', family: 'neuro_acute', label: 'Population genetics of fatal rites', note: 'Balancing selection on protective PRNP codon 129 variants in PNG kuru cohorts parallels malaria-driven HbS selection underlying West African sickle-cell crises.' },
    { a: 'laos-khong-island-schistosoma-mekongi-flood-lore', b: 'japanese-katayama-chihobyo-snail-vector-chronicles', family: 'ecological_vector', label: 'Asian snail-vectored schistosomiasis', note: 'Mekong Schistosoma mekongi (Neotricula aperta) and Japanese Katayama S. japonicum (Oncomelania) both trace riverine and paddy cercarial infection to amphibious freshwater snails.' },
    { a: 'japanese-katayama-chihobyo-snail-vector-chronicles', b: 'nile-levant-aaa-hematuria-water-spirit-lore', family: 'ecological_vector', label: 'Schistosomiasis: Asia vs Nile', note: 'Japanese Katayama hepatosplenic schistosomiasis and ancient Nile Valley urinary schistosomiasis reflect parallel freshwater-snail transmission cycles interrupted by hydraulic engineering.' },
    { a: 'persian-arabic-central-asian-rishta-irq-al-madani-chronicles', b: 'sahelian-guinea-worm-pond-calendar-filtering-lore', family: 'ecological_vector', label: 'Copepod guinea-worm hydrology', note: 'Central Asian Bukhara cistern rishta accounts and Sahelian dry-season pond cloth-filtering both document Cyclops copepod transmission of Dracunculus medinensis.' },
    { a: 'levantine-mesopotamian-habbat-halab-baghdad-boil-lore', b: 'persian-afghan-salak-sandfly-boil-chronicles', family: 'ecological_vector', label: 'Urban Old World leishmaniasis', note: 'Levantine Aleppo/Baghdad Boil and Persian-Afghan salak/Balkh sore describe anthroponotic Phlebotomus sandfly Leishmania tropica with classic 12-month healing and lifelong immunity.' },
    { a: 'persian-afghan-salak-sandfly-boil-chronicles', b: 'andean-amazonian-uta-espundia-moche-leishmaniasis', family: 'ecological_vector', label: 'Old vs New World leishmaniasis', note: 'Eurasian sandfly salak/Aleppo boil (L. tropica) and Andean-Amazonian uta/espundia (L. peruviana/braziliensis) show convergent vector ecology across Phlebotomus and Lutzomyia sandflies.' },
    { a: 'ethiopian-qolla-dega-highland-malaria-boundary-lore', b: 'vietnamese-nuoc-doc-highland-malaria-lore', family: 'ecological_vector', label: 'Altitudinal malaria thermal limits', note: 'Ethiopian qolla-dega altitude-fever boundaries and Vietnamese upland nuoc doc chronicles both map Anopheles vector and Plasmodium thermal limits across elevation gradients.' },
    { a: 'iraqi-ahwar-marshland-mudhif-seasonal-fever-lore', b: 'mediterranean-salt-pan-and-malaria-marsh-chronicles', family: 'ecological_vector', label: 'Wetland malaria and architecture', note: 'Southern Iraqi marshland mudhif/chibasha settlement adaptations and Mediterranean salt-pan/lagoon malaria chronicles both reveal human spatial buffers against Anopheles wetland habitats.' },
    { a: 'korean-hakjil-wetland-fever-chronicles', b: 'lingnan-zhangqi-miasma-malaria', family: 'ecological_vector', label: 'East Asian paddy-wetland malaria', note: 'Korean tertian hakjil (Anopheles sinensis P. vivax) and Southern Chinese lingnan zhangqi chronicles document distinct temperate relapse versus subtropical endemic malaria regimes.' },
    { a: 'sri-lanka-wewa-tank-cascade-fever-lore', b: 'bengal-assam-kalajwar-burdwan-fever-lore', family: 'ecological_vector', label: 'Hydrology and South Asian fever', note: 'Sri Lankan dry-zone river-pooling Anopheles culicifacies epidemics and Bengal-Assam kala-azar/Burdwan fever chronicles show how drainage shifts reshape South Asian vector outbreaks.' },
    { a: 'balinese-subak-water-temple-pest-synchrony-lore', b: 'laos-khong-island-schistosoma-mekongi-flood-lore', family: 'ecological_vector', contrastive: true, label: 'Contrastive: flood vs low-water', note: 'Contrasting water-disease dynamics: Balinese subak synchronized fallow flooding starves rice pests and vectors, whereas Si Phan Don low-water seasons expose rocky snail habitats that amplify Schistosoma mekongi.' },
    { a: 'japanese-tsutsugamushi-akita-niigata-river-mite-chronicles', b: 'east-southern-african-tsetse-fly-belt-nagana-avoidance', family: 'ecological_vector', label: 'Riverine thicket vector avoidance', note: 'Japanese Akita-Niigata floodplain scrub-typhus mite avoidance and East-Southern African tsetse fly-belt avoidance both encode landscape-level barriers against arthropod vectors.' },
    { a: 'kazakh-altai-tarbagan-suur-marmot-plague-taboo', b: 'central-european-pestsaule-militargrenze-cordon-lore', family: 'ecological_vector', label: 'Sylvatic reservoir vs cordon', note: 'Central Asian marmot-plague hunting taboos target upstream Yersinia pestis spillover, whereas Habsburg Militargrenze cordons filtered downstream trade-corridor transmission.' },
    { a: 'adriatic-mediterranean-lazaretto-contumacia-archives', b: 'korean-joseon-sonnim-mama-hogu-byeolseong-lore', family: 'ecological_vector', label: 'Maritime quarantine vs isolation', note: 'Adriatic lazaretto vessel detention and Joseon royal relocation/13-day mama-baesong rituals represent independent pre-microbiological contact-reduction frameworks.' },
    { a: 'south-asian-shitala-mariamman-mangalkavya-thalapuranam-lore', b: 'japanese-edo-hosogami-aka-e-woodblock-lore', family: 'ecological_vector', label: 'Exanthem care and isolation lore', note: 'South Asian Sitala/Mariamman cooling-care vows and Edo aka-e red-talisman household markers both organized caregiver support and visitor avoidance during seasonal febrile outbreaks.' },
    { a: 'kerala-sarpa-kavu-backwater-monsoon-lore', b: 'timor-leste-tara-bandu-nyale-tide-lore', family: 'ecological_vector', label: 'Taboo-protected ecological refugia', note: 'Kerala sacred snake groves and Timor-Leste tara bandu customary closures both use ritual taboos to regulate human-wildlife buffer zones and landscape resource ecology.' },
    { a: 'kyrgyz-pamir-tianshan-jailoo-altitude-tutek-lore', b: 'andean-soroche-mountain-lore-hypoxia-epas1', family: 'climate_geomyth', label: 'Cross-continental altitude hypoxia', note: 'Central Asian Tian Shan/Pamir tutek and Andean soroche lore both record acute mountain sickness and hypobaric hypoxia across independent high-altitude genetic adaptations.' },
    { a: 'caucasian-highland-pass-vertigo-stone-tower-lore', b: 'pamir-hindu-kush-tutek-altitude-snow-glare-lore', family: 'climate_geomyth', label: 'High-pass hypoxia and refuges', note: 'Greater Caucasus mountain-pass hypoxia/vertigo and Pamir-Hindu Kush dam-giri pass chronicles document parallel physiological strain and winter pass-closure norms.' },
    { a: 'simeulue-smong-tsunami-oral-warning-lore', b: 'japanese-sanriku-tsunami-hi-stone-markers-lore', family: 'climate_geomyth', label: 'Subduction tsunami memory systems', note: 'Indonesian Simeulue \'smong\' oral drawdown songs and Japanese Sanriku stone tsunami-hi markers encode high-survival uphill evacuation rules along megathrust trenches.' },
    { a: 'vanuatu-kuwae-1452-caldera-volcanic-tsunami-lore', b: 'ryukyuan-meiwa-1771-tsunami-ishi-geomythology', family: 'climate_geomyth', label: 'Tephra and coral tsunami records', note: 'Vanuatu\'s c. 1452 Kuwae caldera-tsunami memory and Ryukyu\'s 1771 Meiwa coral-boulder tsunami chronicles preserve verifiable Pacific subduction-margin catastrophe records.' },
    { a: 'solomon-islands-teonimanu-submerged-tsunami-lore', b: 'brythonic-ker-ys-cantrer-gwaelod-lyonesse-megalith-lore', family: 'climate_geomyth', label: 'Drowned-land geomythology', note: 'Solomon Islands Teonimanu coseismic-subsidence lore and Breton/Welsh submerged-coast traditions both anchor oral warnings in bathymetrically or intertidally verified inundation events.' },
    { a: 'coromandel-puhar-shore-sea-surge-geomythology', b: 'japanese-fudoki-jogan-869-sanriku-tsunami-chronicles', family: 'climate_geomyth', label: 'Ancient paleotsunami stratigraphy', note: 'South Indian Puhar sea-surge lore and Japan\'s 869 CE Jogan tsunami chronicles both anchor classical coastal texts in trench-validated marine sand-sheet stratigraphy.' },
    { a: 'sri-lanka-viharamahadevi-sea-inundation-geomythology', b: 'australian-budj-bim-inundation-geomythology', family: 'climate_geomyth', label: 'Prehistoric inundation geomythology', note: 'Sri Lankan Kelaniya sea-flood narratives and Australian post-glacial coastal submergence traditions both preserve cultural memory of dramatic shoreline transgression.' },
    { a: 'dinaric-balkan-karst-ponor-cerknica-popovo-geomythology', b: 'yucatan-cenote-karst-aquifer-chaac-hydrology-lore', family: 'climate_geomyth', label: 'Karst hydrology and stewardship', note: 'Balkan ponor/estavella intermittent lakes and Yucatan cenote sinkholes illustrate how fractured carbonate aquifers produce abrupt water-level shifts and contamination sensitivity.' },
    { a: 'persian-qanat-badgir-yakhchal-desert-cooling-lore', b: 'thar-gujarat-baori-stepwell-desert-microclimate-lore', family: 'climate_geomyth', label: 'Arid evaporative thermal architecture', note: 'Iranian qanat-badgir-yakhchal systems and Indian baori stepwells exploit subterranean thermal mass and evaporative cooling to drop indoor operative temperatures during extreme heat.' },
    { a: 'omani-aflaj-yemeni-ghail-terrace-cistern-lore', b: 'turkmen-karakum-sardoba-karez-desert-water-lore', family: 'climate_geomyth', label: 'Subsurface desert karez hydrology', note: 'Arabian aflaj channels and Turkmen-Uzbek karez/sardoba cisterns both suppress evaporative salinization and algal contamination across arid alluvial basins.' },
    { a: 'sahel-harmattan-dust-meningitis-seasonality-lore', b: 'sistan-bad-sad-o-bist-ruz-dust-wind-lore', family: 'climate_geomyth', label: 'Mineral-dust wind health corridors', note: 'West African Harmattan dust-meningitis winds and Sistan\'s 120-day Levar corridor generate intense seasonal PM10/PM2.5 abrasion and airway stress.' },
    { a: 'aral-sea-karakalpak-salt-dust-desiccation-lore', b: 'maldives-atoll-freshwater-lens-salinization-lore', family: 'climate_geomyth', label: 'Saline water and salt-dust stress', note: 'Aral Sea desiccation salt-dust/saline drinking water and Maldivian coral-atoll freshwater-lens salinization highlight acute sodium and mineral-contamination pressures on potable water.' },
    { a: 'sakha-yakutia-alas-thermokarst-bulus-permafrost-lore', b: 'siberian-mamont-underground-permafrost-lore', family: 'climate_geomyth', label: 'Subarctic permafrost thaw ecology', note: 'Sakha alas thermokarst meadows/bulus ice cellars and Siberian permafrost mammoth geomythology reflect multi-generational observation of Yedoma permafrost thaw dynamics.' },
    { a: 'finnic-pakkanen-winter-cold-charms-and-ski-lore', b: 'mongolian-zud-steppe-winter-resilience', family: 'climate_geomyth', label: 'Cryosphere winter-survival tech', note: 'Finnic asymmetric lyly/kalhu skis and frost charms parallel Mongolian zud pastoral resilience as behavioral and biomechanical adaptations to severe sub-zero winters.' },
    { a: 'andean-el-nino-huaico-lloclla-geomythology', b: 'himalayan-glof-tsen-chu-glacial-lake-geomythology', family: 'climate_geomyth', label: 'Mountain debris-flow hazards', note: 'Andean ENSO-driven huaicos and Himalayan moraine-dam glacial lake outbursts document catastrophic sediment-water surges destroying downstream infrastructure and water safety.' },
    { a: 'negative-control-akbar-birbal-gopal-bhar-court-wit-tales', b: 'negative-control-nasreddin-hodja-satirical-cure-tales', family: 'negative_control_parallel', label: 'Court-wit and Hodja satire', note: 'Negative-control parallel: South Asian Akbar-Birbal/Gopal Bhar court-wit tales and Anatolian-Persian Nasreddin Hodja stories share literary riddle-and-repartee motifs with zero clinical meaning.' },
    { a: 'negative-control-tenali-rama-wit-tales', b: 'negative-control-mediterranean-giufa-gahan-karagiozis-satire', family: 'negative_control_parallel', label: 'Court-wit vs Mediterranean satire', note: 'Negative-control parallel: Vijayanagara Tenali Ramakrishna anecdotes and Sicilian/Maltese/Greek trickster-fool satires belong strictly to comic performance and repartee genres without biomedical content.' },
    { a: 'negative-control-sinhala-andare-vetala-wonder-tales', b: 'nordic-negative-control-molboerne-askeladden-tales', family: 'negative_control_parallel', label: 'Riddle-jester vs Nordic fools', note: 'Negative-control parallel: Sinhala Andare/Vetala riddle tales and Danish/Norwegian Molboerne/Askeladden wonder-fool narratives represent pure oral humor and folklore indices.' },
    { a: 'negative-control-hitopadesha-vetala-didactic-frame-tales', b: 'persian-kalila-wa-dimna-fable-negative-control', family: 'negative_control_parallel', label: 'Sanskrit-Persian frame-tale descent', note: 'Negative-control parallel: Sanskrit Hitopadesha didactic animal fables and Persian Kalila wa-Dimna share documented literary transmission as moral statecraft allegory, not medical observation.' },
    { a: 'persian-tajik-marzban-nama-tuti-nama-negative-control', b: 'arabic-1001-nights-wonder-tales-negative-control', family: 'negative_control_parallel', label: 'Frame-tale wonder literature', note: 'Negative-control parallel: Persian-Tajik Tuti-nama frame narratives and Arabic Alf Layla wa-Layla wonder tales represent classical Near Eastern literary imagination calibrated against apophenia.' },
    { a: 'negative-control-arabic-maqamat-hamadhani-hariri-satire', b: 'negative-control-iberian-occitan-picaresque-trickster', family: 'negative_control_parallel', label: 'Picaresque rogue satire genre', note: 'Negative-control parallel: Classical Arabic Maqamat eloquence-rogue vignettes and Iberian picaresque satires both depict feigned ailments as comic literary devices rather than clinical reports.' },
    { a: 'west-african-ijapa-tortoise-trickster-negative-control', b: 'korean-tiger-persimmon-trickster-negative-control', family: 'negative_control_parallel', label: 'Cross-continental animal tricksters', note: 'Negative-control parallel: Yoruba Ijapa tortoise tales and Korean Tiger-and-Dried-Persimmon animal-trickster fables represent independent oral-humor canons with zero physiological etiology.' },
    { a: 'senegambian-leuk-lievre-hare-trickster-negative-control', b: 'swahili-abunuwasi-bantu-sungura-fables-negative-control', family: 'negative_control_parallel', label: 'Pan-African hare trickster fables', note: 'Negative-control parallel: Senegambian Leuk-le-Lievre and East African Bantu Sungura hare cycles exemplify continental trickster fable traditions unrelated to biomedical syndromes.' },
    { a: 'negative-control-southern-african-hlakanyana-and-jackal-fables', b: 'latam-conejo-coyote-zorro-condor-negative-control', family: 'negative_control_parallel', label: 'Animal-etiology fable controls', note: 'Negative-control parallel: Southern African Hlakanyana/jackal fables and Latin American coyote/fox stories both warn against literalistic medicalization of animal-behavior etiologies.' },
    { a: 'malay-indonesian-sang-kancil-negative-control', b: 'thailand-laos-sri-thanonchai-xieng-mieng-negative-control', family: 'negative_control_parallel', label: 'Southeast Asian trickster cycles', note: 'Negative-control parallel: Maritime Malay Sang Kancil mouse-deer fables and Mainland Thai/Lao Sri Thanonchai wit cycles represent regional didactic satire without clinical substrates.' },
    { a: 'vietnam-trang-quynh-satirical-trickster-negative-control', b: 'negative-control-kazakh-aldar-kose-trickster-satire', family: 'negative_control_parallel', label: 'Anti-authority folk-wit tricksters', note: 'Negative-control parallel: Vietnamese Trang Quynh scholar-satire and Kazakh Aldar Kose beardless-trickster stories use comic ruses for social critique rather than epidemiological reporting.' },
    { a: 'korean-pansori-sugungga-negative-control', b: 'japanese-tanuki-mujina-bunbuku-chagama-negative-control', family: 'negative_control_parallel', label: 'East Asian animal-fable satire', note: 'Negative-control parallel: Korean Pansori Sugungga rabbit-liver satire and Japanese tanuki/mujina shapeshifter fables employ fantastical animal tropes for allegory and humor.' },
    { a: 'philippine-juan-tamad-folktales-negative-control', b: 'juan-bobo-puerto-rico-caribbean-negative-control', family: 'negative_control_parallel', label: 'Cross-oceanic noodlehead tales', note: 'Negative-control parallel: Philippine Juan Tamad and Caribbean Juan Bobo share Hispanic ATU clever-fool folktale archetypes with no metabolic or neurocognitive basis.' },
    { a: 'pedro-urdemales-malasartes-trickster-negative-control', b: 'caribbean-bouki-ti-malice-negative-control', family: 'negative_control_parallel', label: 'Americas picaresque fool-tricksters', note: 'Negative-control parallel: South American Pedro Urdemales/Malasartes and Haitian Bouki/Ti Malice cycles satirize social gullibility and hunger without encoding clinical disorders.' },
    { a: 'negative-control-polynesian-rata-hakuturi-canoe-tales', b: 'negative-control-melanesian-qat-tagaro-trickster-fables', family: 'negative_control_parallel', label: 'Oceanic wonder and creation cycles', note: 'Negative-control parallel: Polynesian Rata magical canoe restoration and Melanesian Qat/Tagaro creation-trickster fables represent Oceanic literary mythologies with zero biomedical mechanism.' },

    // Wave 9 Curated Cross-Cultural Country Gap-Fill Anchor & Negative-Control Links (24 links)
    { a: 'andorra-les-escaldes-thermal-pyrenean-lore', b: 'luxembourg-echternach-pilgrimage-mondorf-springs', family: 'geoscience_gas', label: 'European thermal spring traditions', note: 'Pyrenean sulfurous Les Escaldes waters and Mondorf-les-Bains mineral springs both anchor historical European balneology heritage without validating clinical efficacy.' },
    { a: 'andorra-les-escaldes-thermal-pyrenean-lore', b: 'balkan-roman-ottoman-banja-thermal-spring-epigraphy-lore', family: 'geoscience_gas', label: 'Fault-line mineral bathing lore', note: 'Andorran Pyrenean hot springs and Balkan banja thermal sites share mineral-water bathing customs framed around seasonal rest and local geology.' },
    { a: 'liechtenstein-walser-alpine-herb-tea-lore', b: 'montenegro-prokletije-dinaric-herbal-tea-lore', family: 'environmental_toxin', label: 'Alpine & Dinaric mountain teas', note: 'Walser Alpine pastoral herbal infusions and Prokletije Dinaric mountain tea lore both document high-elevation European botanical foraging traditions.' },
    { a: 'san-marino-monte-titano-apennine-herbal-lore', b: 'liechtenstein-walser-alpine-herb-tea-lore', family: 'environmental_toxin', label: 'Highland monastic herbaria', note: 'Apennine monastic herbal heritage on Monte Titano and Walser alpine infusions reflect parallel microstate conservation of regional botanical lore.' },
    { a: 'cyprus-chorta-foraging-and-folk-remedy-lore', b: 'monaco-monegasque-mediterranean-diet-herb-lore', family: 'metabolic_nutrition', label: 'Mediterranean greens & olive oil', note: 'Cypriot wild chorta foraging and Ligurian-Provençal Monegasque culinary traditions both center leafy greens, olive oil, and coastal legumes studied in dietary epidemiology.' },
    { a: 'cyprus-chorta-foraging-and-folk-remedy-lore', b: 'palestine-wild-edible-greens-herbal-food-lore', family: 'metabolic_nutrition', label: 'Eastern Mediterranean wild greens', note: 'Cypriot chorta and Palestinian wild edible greens share seasonal Mediterranean foraging vocabularies bridging food heritage and polyphenol-rich diets.' },
    { a: 'moldova-fermented-bors-and-herbal-traditions', b: 'ethiopian-eritrean-teff-injera-fermentation-lore', family: 'culinary_detox', label: 'Traditional lactic grain ferments', note: 'Moldovan fermented wheat-bran borș and Ethiopian fermented teff injera represent independent cereal-fermentation traditions enhancing preservation and flavor.' },
    { a: 'chad-lake-chad-dihe-harvest', b: 'hebridean-northern-isles-feamainn-kelp-winter-chronicles', family: 'metabolic_nutrition', label: 'Algal & marine food traditions', note: 'Lake Chad Kanembu dihē sun-dried Arthrospira harvests and Scottish intertidal kelp traditions document culturally embedded algal nutrient harvesting across contrasting biomes.' },
    { a: 'guinea-bissau-wild-leafy-food-lore', b: 'palestine-wild-edible-greens-herbal-food-lore', family: 'culinary_detox', label: 'Wild leafy vegetable heritage', note: 'West African Creole leafy-green foraging and Levantine wild-greens calendars both maintain ecological literacy around seasonal nutrient-dense flora.' },
    { a: 'hong-kong-cantonese-liangcha-cooling-tea-lore', b: 'trinidad-tobago-bush-medicine-cooling-teas', family: 'metabolic_nutrition', label: 'Cooling herbal tea idioms', note: 'Cantonese liangcha heat-dampness teas and Caribbean humoral cooling bush teas illustrate convergent hot/cold dietary-beverage frameworks without implying biological equivalence.' },
    { a: 'bahrain-halophytic-herbal-and-metabolic-folk-lore', b: 'qatar-taim-herbal-and-dietary-wellness-lore', family: 'metabolic_nutrition', label: 'Gulf herbal & dietary traditions', note: 'Bahraini coastal halophyte lore and Qatari TAIM wellness practices both reflect Arabian Gulf adaptations pairing arid-zone flora with dietary balance concepts.' },
    { a: 'uae-emirati-al-tabb-al-shaabi-folk-remedies', b: 'persian-anatolian-sard-o-garm-humoral-diet-lore', family: 'metabolic_nutrition', label: 'Gulf & Persian humoral frameworks', note: 'Emirati al-tabb al-sha\'abi folk remedies and Persian-Anatolian sard-o-garm dietetics share classical regional humoral vocabularies of thermal balance.' },
    { a: 'kuwait-hijama-sabkha-herbal-headache-traditions', b: 'uae-emirati-al-tabb-al-shaabi-folk-remedies', family: 'psychosocial_idiom', label: 'Arabian Gulf traditional practices', note: 'Historical Kuwaiti hijama cupping and Emirati folk-healing records document Gulf community wellness practices strictly as non-clinical cultural archives.' },
    { a: 'marshall-islands-bwiro-breadfruit-pandanus-lore', b: 'nauru-coconut-pandanus-dietary-transition', family: 'metabolic_nutrition', label: 'Atoll pandanus & diet transition', note: 'Marshallese bwiro breadfruit fermentation and Nauruan coconut-pandanus traditions both document Micronesian atoll food security challenged by 20th-century imported diets.' },
    { a: 'niue-taro-takihi-umu-dietary-tradition', b: 'marshall-islands-bwiro-breadfruit-pandanus-lore', family: 'metabolic_nutrition', label: 'Oceanic staple preservation lore', note: 'Niuean umu earth-oven root crops and Marshallese fermented bwiro illustrate Pacific island culinary engineering built around starchy staples and seasonality.' },
    { a: 'palau-phaleria-nisidai-delal-a-kar-tea', b: 'new-caledonia-kanak-ethnobotany-niaouli', family: 'environmental_toxin', label: 'Western Pacific leaf decoctions', note: 'Palauan Phaleria nisidai decoctions and Kanak Melaleuca quinquenervia ethnobotany record distinct Oceanic botanical preparations without endorsing clinical claims.' },
    { a: 'cook-islands-noni-maori-herbal-tradition', b: 'melanesian-polynesian-noble-kava-preparation-lore', family: 'environmental_toxin', label: 'Polynesian botanical preparation lore', note: 'Cook Islands ta\'unga noni heritage and noble kava preparation rules document Oceanic cultural protocols governing bitter medicinal plants.' },
    { a: 'burundi-bujumbura-herbal-decoctions', b: 'eswatini-manzini-herbal-recipes', family: 'environmental_toxin', label: 'East & Southern African herb lore', note: 'Burundian market decoctions and Eswatini Manzini herbal preparations document parallel African ethnobotanical cataloging across urban-rural pharmacopoeias.' },
    { a: 'cabo-verde-santiago-herbal-tisanas', b: 'sao-tome-principe-creole-fever-flora', family: 'environmental_toxin', label: 'Lusophone Atlantic island flora', note: 'Cabo Verdean Creole tisana infusions and São Tomé bitter fever flora reflect shared Lusophone-African Atlantic island ethnobotanical exchanges.' },
    { a: 'gabon-forest-bark-market-botanicals', b: 'cabo-verde-santiago-herbal-tisanas', family: 'environmental_toxin', label: 'African market botanical archives', note: 'Gabonese forest-bark markets and Cabo Verdean island tisanas both document regional plant nomenclature used in descriptive ethnobotany.' },
    { a: 'honduras-empacho-herbal-humoral-lore', b: 'venezuela-curanderismo-mal-de-ojo-herbal-lore', family: 'psychosocial_idiom', label: 'Latin American folk etiologies', note: 'Honduran empacho/sobada traditions and Venezuelan curanderismo mal-de-ojo narratives share widely studied Latin American humoral and interpersonal illness idioms.' },
    { a: 'panama-afro-panamanian-mestizo-herbal-tradition', b: 'bahamas-bush-medicine-herbal-teas', family: 'environmental_toxin', label: 'Circum-Caribbean bush medicine', note: 'Afro-Panamanian botanical traditions and Bahamian Family Island bush-tea ethnography document interconnected Circum-Caribbean household plant knowledge.' },
    { a: 'antigua-barbuda-bush-tea-folk-herbal-tradition', b: 'grenada-nutmeg-spice-bush-tea-lore', family: 'environmental_toxin', label: 'Lesser Antilles bush-tea heritage', note: 'Antiguan mauby-bark simples and Grenadian nutmeg/bush-tea lore preserve parallel Eastern Caribbean island ethnobotanical vocabularies.' },
    { a: 'dominica-humoral-bush-medicine-fright-menstruation', b: 'saint-lucia-creole-bush-medicine-tradition', family: 'psychosocial_idiom', label: 'Creole humoral & fright idioms', note: 'Dominican humoral fright traditions and Saint Lucian Kwéyòl bush medicine reflect closely related Lesser Antillean Creole explanatory models.' },

    // Wave 9 Negative-Control Parallels (strictly NC <-> NC)
    { a: 'faroe-islands-kvaedi-huldufolk-negative-control', b: 'isle-of-man-moddey-dhoo-mooinjer-negative-control', family: 'negative_control_parallel', label: 'North Atlantic island legends', note: 'Negative-control parallel: Faroese kvæði/huldufólk ballads and Manx Moddey Dhoo/Mooinjer Veggey legends share North Atlantic supernatural folklore tropes with zero biomedical mechanism.' },
    { a: 'seychelles-moutya-sega-negative-control', b: 'negative-control-indian-ocean-ti-jean-creole-tales', family: 'negative_control_parallel', label: 'Indian Ocean Kreol heritage', note: 'Negative-control parallel: Seychellois Moutya/Sega performance traditions and Indian Ocean Ti-Jean Creole tales represent intangible cultural heritage unrelated to clinical etiology.' },
    { a: 'south-sudan-dinka-pastoral-folktales-negative-control', b: 'west-african-anansi-reynard-fox-negative-control', family: 'negative_control_parallel', label: 'African oral storytelling controls', note: 'Negative-control parallel: Dinka/Nuer pastoral oral narratives and West African Anansi fables illustrate narrative diversity retained strictly as non-clinical controls.' },
    { a: 'macao-a-ma-mazu-maritime-legend-negative-control', b: 'negative-control-china-ryukyu-wonder-myths', family: 'negative_control_parallel', label: 'East Asian maritime legend controls', note: 'Negative-control parallel: Macanese A-Ma/Mazu sea-guardian legends and Chinese-Ryukyuan maritime wonder myths represent devotional and literary heritage with zero biomedical claim.' },
    { a: 'dprk-northern-korean-folk-tales-negative-control', b: 'macao-a-ma-mazu-maritime-legend-negative-control', family: 'negative_control_parallel', label: 'East Asian classical legend controls', note: 'Negative-control parallel: Northern Korean Pyong-an/Songdo folk tales and Macanese Mazu legends serve strictly as cultural-heritage negative controls against over-medicalization.' },
    { a: 'saint-kitts-nevis-masquerade-anansi-negative-control', b: 'saint-vincent-grenadines-carnival-legend-negative-control', family: 'negative_control_parallel', label: 'Eastern Caribbean festival lore', note: 'Negative-control parallel: Kittitian-Nevisian masquerade/Anansi motifs and Vincentian Vincy Mas/petroglyph lore belong strictly to performance and heritage archives with zero clinical basis.' },
    { a: 'american-samoa-sina-eel-negative-control', b: 'polynesian-maui-snaring-sun-negative-control', family: 'negative_control_parallel', label: 'Polynesian origin-myth controls', note: 'Negative-control parallel: Samoan Sina and the Eel origin legend and Polynesian Māui hero cycles represent Oceanic cosmological storytelling calibrated as non-clinical controls.' },
    { a: 'northern-mariana-islands-taga-lovers-negative-control', b: 'american-samoa-sina-eel-negative-control', family: 'negative_control_parallel', label: 'Pacific megalithic & cliff legends', note: 'Negative-control parallel: Chamorro House of Taga/Dos Amantes legends and Samoan Sina origin tales represent Pacific heritage narratives retained strictly as negative controls.' },

    // Wave 10 Negative-Control Parallels (strictly NC <-> NC)
    { a: 'bermuda-sea-venture-isle-of-devils-negative-control', b: 'east-asian-momotaro-urashima-negative-control', family: 'negative_control_parallel', label: 'Island marvel / sea lore', note: 'Negative-control parallel: Bermuda\'s storm-island \'Isle of Devils\' reputation and East Asian maritime wonder tales share literary adventure motifs with zero biomedical etiology.' },
    { a: 'aruba-dande-new-year-blessing-negative-control', b: 'caribbean-bouki-ti-malice-negative-control', family: 'negative_control_parallel', label: 'Caribbean oral festivity', note: 'Negative-control parallel: Aruban Dande blessing songs and Haitian Bouki/Ti Malice tales preserve cultural performance heritage without clinical disease claims.' },
    { a: 'turks-caicos-junkanoo-massin-masquerade-negative-control', b: 'caribbean-bouki-ti-malice-negative-control', family: 'negative_control_parallel', label: 'Atlantic masquerade lore', note: 'Negative-control parallel: Turks and Caicos Junkanoo/Massin masquerades and Caribbean trickster tales exemplify celebratory performance culture rather than biomedical observation.' },
    { a: 'guernsey-fairy-witch-maritime-negative-control', b: 'celtic-nordic-negative-control-changeling-elf-shot-lore', family: 'negative_control_parallel', label: 'Atlantic island fairy lore', note: 'Negative-control parallel: Guernsey pouque/maritime legends and Celtic-Nordic changeling tropes serve as calibration controls against retrospective medicalization.' },
    { a: 'jersey-bouley-bay-coastal-folklore-negative-control', b: 'celtic-nordic-negative-control-changeling-elf-shot-lore', family: 'negative_control_parallel', label: 'Coastal phantom motif', note: 'Negative-control parallel: Jersey coastal spirit lore and Northern European folk legends illustrate literary atmosphere rather than physical pathology.' },
    { a: 'falkland-pepys-phantom-island-negative-control', b: 'polynesian-maui-snaring-sun-negative-control', family: 'negative_control_parallel', label: 'Cartographic myth control', note: 'Negative-control parallel: phantom-island cartography in the South Atlantic and mythic geography share narrative imagination with no biomedical counterpart.' },
    { a: 'negative-control-guiana-el-dorado-lake-parime-tales', b: 'brazilian-curupira-caipora-negative-control', family: 'negative_control_parallel', label: 'South American mythos', note: 'Negative-control parallel: Lake Parime/El Dorado accounts and Brazilian forest-guardian tales represent non-clinical historical legend.' },
    { a: 'negative-control-french-antilles-compere-lapin-tales', b: 'west-african-anansi-reynard-fox-negative-control', family: 'negative_control_parallel', label: 'Atlantic trickster cycle', note: 'Negative-control parallel: Compere Lapin and West African Ananse transmit transatlantic animal-trickster storytelling without biomedical etiology.' },
    { a: 'negative-control-polynesian-pulotu-burotu-tales', b: 'polynesian-maui-snaring-sun-negative-control', family: 'negative_control_parallel', label: 'Oceanic otherworld myth', note: 'Negative-control parallel: Pulotu/Burotu ancestral-island narratives and Maui hero cycles belong purely to comparative mythology.' },

    // Wave 10 Territory & Environmental-Health Anchors (strictly H <-> H)
    { a: 'bvi-tortola-salt-island-1853-cholera-quarantine-lore', b: 'central-european-pestsaule-militargrenze-cordon-lore', family: 'ecological_vector', label: 'Maritime vs land quarantine', note: 'Both historical archives trace how island and frontier authorities instituted cordons and isolation stations to halt acute waterborne or epidemic spread.' },
    { a: 'cayman-islands-green-turtle-maritime-scurvy-lore', b: 'winter-evergreen-anneda-scurvy-ascorbate', family: 'culinary_detox', label: 'Maritime scurvy provisioning', note: 'Both maritime narratives document empirical dietary provisioning (fresh turtle/citrus vs. evergreen infusions) mitigating prolonged shipboard micronutrient deficiency.' },
    { a: 'montserrat-soufriere-hills-1995-cristobalite-ash-lore', b: 'lesser-antilles-soufriere-pelee-volcanic-gas-lore', family: 'geoscience_gas', label: 'Lesser Antilles volcanic ash', note: 'Montserrat\'s 1995 Soufriere Hills cristobalite-rich ashfall parallels earlier Lesser Antilles arc eruptions in driving long-term respiratory hazard and evacuation memory.' },
    { a: 'curacao-aloe-barbadensis-bitter-latex-pharmacognosy-lore', b: 'cyprus-chorta-foraging-and-folk-remedy-lore', family: 'environmental_toxin', label: 'Island botanical pharmacognosy', note: 'Both island traditions encode cautious preparation of bitter botanicals (Curacao aloe latex anthraquinones vs. Mediterranean wild greens) separating historical use from clinical claims.' },
    { a: 'sint-maarten-great-salt-pond-brine-harvesting-lore', b: 'mediterranean-salt-pan-and-malaria-marsh-chronicles', family: 'climate_geomyth', label: 'Coastal solar salt pans', note: 'Caribbean and Mediterranean brine-harvesting basins both link extreme solar salinity, glare, dehydration, and shoreline microclimates to occupational health archives.' },
    { a: 'bes-islands-sint-eustatius-cisterns-aedes-vector-lore', b: 'omani-aflaj-yemeni-ghail-terrace-cistern-lore', family: 'ecological_vector', label: 'Arid cistern water ecology', note: 'Dry Caribbean island rainwater cisterns and arid Arabian water-storage channels both highlight trade-offs between water security and standing-water vector breeding.' },
    { a: 'anguilla-road-salt-pond-drought-famine-subsistence-lore', b: 'levantine-olive-harvest-cistern-drought-traditions', family: 'climate_geomyth', label: 'Arid-zone drought resilience', note: 'Both arid coastal societies organize food, brine, and cistern reserves around cyclical rainfall failure and subsistence stress.' },
    { a: 'usvi-st-thomas-ciguatera-reef-fish-poisoning-lore', b: 'pacific-reef-fish-ciguatera-avoidance-taboos', family: 'environmental_toxin', label: 'Convergent ciguatera lore', note: 'Caribbean St. Thomas reef-fish advisories and Pacific ciguatera taboos independently track dinoflagellate ciguatoxin bioaccumulation in coral-reef ecosystems.' },
    { a: 'aland-islands-indoor-frossa-malaria-history', b: 'korean-hakjil-wetland-fever-chronicles', family: 'ecological_vector', label: 'Temperate indoor malaria', note: 'Historical Baltic indoor-overwintering Anopheles malaria (\'frossa\') and East Asian wetland fever logs both show how microclimate and housing shape vector transmission.' },
    { a: 'gibraltar-yellow-fever-quarantine-immunity-passes', b: 'central-european-pestsaule-militargrenze-cordon-lore', family: 'ecological_vector', label: 'Fortress quarantine archives', note: 'Gibraltar maritime passes and Central European sanitary cordons represent early administrative frameworks balancing epidemic control and trade.' },
    { a: 'holy-see-roman-1656-plague-quarantine-archives', b: 'central-european-pestsaule-militargrenze-cordon-lore', family: 'ecological_vector', label: '17th-century plague bills', note: 'Rome\'s 1656 public-health edicts and Central European plague memorials both preserve archival mortality tallies, lazaretto isolation, and contagion debates.' },
    { a: 'saint-helena-exile-gastric-dysentery-endemic-flora', b: 'winter-evergreen-anneda-scurvy-ascorbate', family: 'ecological_vector', label: 'Oceanic outpost morbidity', note: 'Remote Atlantic island garrison diaries document how maritime isolation, sanitation limits, and water quality drove acute gastrointestinal illness alongside scurvy risks.' },
    { a: 'saint-pierre-miquelon-fog-cod-ecological-history', b: 'scottish-northern-isles-haar-sea-fog-tidal-omens-lore', family: 'atmospheric_optics', label: 'North Atlantic sea-fog lore', note: 'Grand Banks advection fog and Northern Isles haar share cold-current maritime meteorology affecting navigation, cold exposure, and coastal visibility.' },
    { a: 'mayotte-traditional-flora-malaria-elimination-history', b: 'ethiopian-qolla-dega-highland-malaria-boundary-lore', family: 'ecological_vector', label: 'Indian Ocean fever ecology', note: 'Western Indian Ocean island elimination records and Horn of Africa elevation gradients both track ecological determinants of malaria transmission.' },
    { a: 'christmas-island-phosphate-beriberi-thiamine-history', b: 'polished-rice-kakke-beriberi-thiamine', family: 'metabolic_nutrition', label: 'Mining-camp rice beriberi', note: 'Early 20th-century Christmas Island phosphate-worker polished-rice outbreaks parallel East Asian kakke archives as classic thiamine-deficiency epidemics.' },
    { a: 'cocos-keeling-atoll-subsidence-halophyte-history', b: 'australian-budj-bim-inundation-geomythology', family: 'climate_geomyth', label: 'Indian Ocean sea-level lore', note: 'Atoll subsidence ecology and Australian inundation memory both anchor human adaptation to dynamic Indo-Pacific coastal geomorphology.' },
    { a: 'western-sahara-dust-plumes-humid-paleoclimate-history', b: 'levantine-khamsin-dust-wind-marbaaniyya-almanac-lore', family: 'atmospheric_optics', label: 'Saharan dust-wind cycles', note: 'Northwest African Harmattan/mineral-dust plumes and Levantine khamsin wind almanacs both encode seasonal airborne particulate hazards across arid belts.' },
    { a: 'french-guiana-kourou-cayenne-fever-miasma-archives', b: 'lingnan-zhangqi-miasma-malaria', family: 'ecological_vector', label: 'Tropical frontier fever', note: '18th-century Kourou expedition fever mortality and Southern Chinese zhangqi records both attributed humid lowland vector-borne disease to oppressive miasma.' },
    { a: 'guadeloupe-iles-saintes-ciguatera-reef-fish-lore', b: 'pacific-reef-fish-ciguatera-avoidance-taboos', family: 'environmental_toxin', label: 'Reef-fish ciguatoxin caution', note: 'Lesser Antilles Iles des Saintes fishing communities and Oceanic mariners both evolved species- and size-specific harvest cautions targeting reef ciguatoxins.' },
    { a: 'martinique-bothrops-lanceolatus-fer-de-lance-lore', b: 'bengal-bangladesh-manasa-monsoon-snakebite-lore', family: 'environmental_toxin', label: 'Endemic pit-viper ecology', note: 'Martinique Bothrops lanceolatus historical chronicles and South Asian monsoon snakebite lore both illustrate ecological and occupational envenomation burdens.' },
    { a: 'saint-barthelemy-arid-cistern-drought-quarantine-lore', b: 'levantine-olive-harvest-cistern-drought-traditions', family: 'climate_geomyth', label: 'Rainwater-cistern survival', note: 'Both limestone/arid coastal communities engineered cistern collection and drought-year sharing protocols to buffer freshwater scarcity.' },
    { a: 'saint-martin-french-salt-pond-sargassum-coastal-lore', b: 'taiwan-qing-seismic-sulfur-fumarole-chronicles', family: 'geoscience_gas', label: 'Coastal H2S gas exposures', note: 'Decomposing pelagic Sargassum mats on Saint Martin shores and geothermal solfataras both generate irritant hydrogen sulfide emissions causing acute odor/airway complaints.' },
    { a: 'norfolk-island-penal-scurvy-dysentery-pine-archives', b: 'winter-evergreen-anneda-scurvy-ascorbate', family: 'culinary_detox', label: 'Conifer/ration scurvy history', note: 'Isolated colonial station records on Norfolk Island and winter St. Lawrence accounts illustrate severe scurvy risk under restricted rations and botanical remedies.' },
    { a: 'pitcairn-island-isolation-influenza-quarantine-archives', b: 'central-european-pestsaule-militargrenze-cordon-lore', family: 'ecological_vector', label: 'Island respiratory isolation', note: 'Pitcairn\'s small-population respiratory-virus vulnerability parallels historical quarantine records demonstrating how maritime isolation shapes epidemic pacing.' },
    { a: 'tokelau-atoll-freshwater-cyclone-migrant-diet-archives', b: 'kazakh-kyrgyz-qymyz-shubat-fermentation-microbiology-lore', family: 'metabolic_nutrition', label: 'Dietary transition archives', note: 'Historical Tokelau migrant cardiometabolic records and steppe pastoral dietary studies both examine rapid shifts between traditional food systems and modern staples.' },
    { a: 'wallis-futuna-taro-flood-leptospirosis-cyclone-lore', b: 'laos-khong-island-schistosoma-mekongi-flood-lore', family: 'ecological_vector', label: 'Floodplain waterborne risk', note: 'Wallis-Futuna taro-swamp cyclone leptospirosis records and Mekong flood-zone parasite lore both highlight wet-agricultural water-contact exposure pathways.' }
  ];

  /* Deterministic, explainable similarity signatures across all 10 families.
     Used only to link distant clusters (haversineKm >= 1200) that share a motif,
     mechanism, or historical pattern. Negative controls are strictly isolated
     to negative_control_parallel and never cross-linked to hypothesis clusters. */
  var SIMILARITY_SIGNATURES = [
    { family: 'geoscience_gas', label: 'Volcanic & gas-vent parallel', terms: /\b(?:volcan(?:o|ic|ism)|caldera|fumarole|mofette|co2|carbon\s+dioxide|sulfur|sulphur|hydrogen\s+sulfide|crater\s+lake|limnic|geotherm(?:al)?|hot\s+spring|lava|earthquake|seismic|tsunami|fault\s+line|sinkhole|karst|cave\s+gas|radon|geyser)\b/gi },
    { family: 'atmospheric_optics', label: 'Atmospheric & optics parallel', terms: /\b(?:mirage|fata\s+morgana|aurora|borealis|swamp\s+light|marsh\s+gas|methane|phosphine|will[-_\s]o['’]?-?the[-_\s]?wisp|ignis\s+fatuus|ghost\s+light|ball\s+lightning|brocken|parhelion|solar\s+halo|eclipse|optic(?:s|al)|refraction|bioluminescen|st\.\s*elmo|night\s+light)\b/gi },
    { family: 'culinary_detox', label: 'Food detoxification parallel', terms: /\b(?:detox(?:if|ication)?|leach(?:ing)?|soak(?:ing)?|cyanogen(?:ic)?|linamarin|cassava|manioc|konzo|nixtamal|alkali|lye|wood\s+ash|ferment(?:ation|ed)?|cycad|bmAA|oxalate|raphide|aroid|taro|yam|acorn|tannin|bitter\s+(?:root|almond|cassava)|grating|washing|famine\s+food|processing\s+taboo)\b/gi },
    { family: 'environmental_toxin', label: 'Botanical/marine toxin parallel', terms: /\b(?:toxin|toxic|poison(?:ing|ous)?|ciguatera|ciguatoxin|saxitoxin|red\s+tide|dinoflagellate|shellfish|puffer\s*fish|tetrodotoxin|fugu|grayanotoxin|mad\s+honey|rhododendron|ergot(?:ism)?|claviceps|mycotoxin|aflatoxin|mercury|cinnabar|lead\s+poison|saturnism|arsenic|fluorosis|lathyrism|grass\s+pea|datura|belladonna|henbane|hemlock|aconite|curare|strychnine|ackee|hypoglycin|kava|fava|favism|g6pd|venom|viper|scorpion|jellyfish)\b/gi },
    { family: 'metabolic_nutrition', label: 'Metabolic & nutrition parallel', terms: /\b(?:diabet(?:es|ic)|madhumeha|xiao\s*ke|sogal|thirst|sweet\s+urine|glycosuria|lactas(?:e|e\s+persistence)|lactose|milk|dairy|pastoralist|beriberi|kakke|thiamine|pellagra|niacin|scurvy|vitamin\s+[abcd]|rickets|goiter|goitre|iodine|seaweed|kelp|thyroid|gout|podagra|urate|uric\s+acid|iron|ferroportin|hemochromatosis|anemia|anaemia|humoral|mizaj|dosha|famine|malnutrition|kwashiorkor|marasmus|celiac|gluten|salt|sodium)\b/gi },
    { family: 'psychosocial_idiom', label: 'Distress & possession parallel', terms: /\b(?:possession|spirit\s+guild|exorcism|trance|dissociat|susto|espanto|soul\s+loss|evil\s+eye|mal\s+de\s+ojo|nazar|tarantism|tarantella|dancing\s+plague|choreomania|latah|amok|koro|dhat|hwa[-_\s]?byung|startle|idiom\s+of\s+distress|culture[-_\s]bound|psychogenic|grief|social\s+stress|cathars|ritual\s+music|mask\s+dance|zar|bori|tromba|pibloktoq|windigo|wendigo|witchcraft|curse)\b/gi },
    { family: 'neuro_acute', label: 'Acute crisis & neuro parallel', terms: /\b(?:sleep\s+paralysis|alpdr|batibat|pisadeira|incubus|nightmare|bangungot|lai\s+tai|pokkuri|sunds|brugada|arrhythmia|sudden\s+death|epilep|seizure|falling\s+sickness|convulsion|syncope|stroke|palsy|paralys|postpartum|puerperal|delirium|fever\s+crisis|hypertrichosis|porphyria|vampire|sickle\s+cell|thalassemia|ogbanje|abiku|albinism|inherited|congenital|channelopathy|migraine|vertigo|tinnitus|aphasia)\b/gi },
    { family: 'ecological_vector', label: 'Vector & landscape parallel', terms: /\b(?:malaria|plasmodium|mosquito|anopheles|miasma|zhangqi|nuoc\s+doc|tsetse|trypanosom|sleeping\s+sickness|river\s+blindness|onchocerc|simulium|schistosom|bilharzia|hematuria|helminth|tapeworm|taenia|guinea\s+worm|dracuncul|hookworm|filaria|elephantiasis|leishman|sandfly|plague|yersinia|cholera|typhus|leprosy|hansen|tuberculosis|rabies|anthrax|smallpox|variola|variolation|measles|yellow\s+fever|dengue|tick|lice|scabies|quarantine|sanitation|parasit)\b/gi },
    { family: 'climate_geomyth', label: 'Climate & deep-time parallel', terms: /\b(?:altitude|hypoxia|soroche|epas1|mountain\s+sickness|heat\s*stroke|hot\s+wind|loo|arid|desert|drought|monsoon|hurricane|cyclone|typhoon|flood|inundation|sea[-_\s]level|glacier|ice\s+age|permafrost|mammoth|zud|snow\s+blindness|uv\s+glare|frostbite|hypothermia|winter|darkness|polar|kaamos|deep\s+time|oral\s+memory|geomyth|subsidence|coastal|reef|erosion|starvation)\b/gi },
    { family: 'negative_control_parallel', label: 'Literary / fable parallel', terms: /\b(?:trickster|fable|spider|anansi|ananse|hare|sungura|coyote|fox|reynard|jackal|monkey|raven|satir|nasreddin|hodja|juha|abunuwasi|wonder\s+tale|fairy\s+tale|atu\s*\d+|magic(?:al)?\s+cure|enchanted|otherworld|time\s+dilation|changeling|elf[-_\s]shot|mythic|cosmogonic|creation\s+myth|guardian\s+spirit|legend|proverb|allegory|moral\s+tale|humor|wit|folk\s+tale|literary)\b/gi }
  ];

  var MAX_AUTO_DEGREE = 3;
  var MIN_PARALLEL_KM = 1200;
  var OVERVIEW_ARC_CAP = 65;
  var FILTERED_ARC_CAP = 120;
  var ARC_SAMPLE_STEPS = 18;
  var HIT_GRID_SIZE = 24;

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
    getItemM49List: null,
    onCountryChange: null,
    activeCountry: 'ALL',
    activeCountryName: '',
    visiblePinCount: 0,
    domainLabels: {},
    onCompare: null,
    onFocusCluster: null,
    pins: [],
    pinById: {},
    arcs: [],
    overviewArcs: [],
    curatedArcCount: 0,
    inferredArcCount: 0,
    connectedClusterCount: 0,
    drawnArcCount: 0,
    activeFamily: 'ALL',
    mechanismQuery: '',
    selectedId: null,
    hoveredId: null,
    hitGrid: null,
    hitGridCols: 0,
    hitGridRows: 0,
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

  function haversineKm(lat1, lon1, lat2, lon2) {
    var dLat = (lat2 - lat1) * DEG;
    var dLon = (lon2 - lon1) * DEG;
    var rLat1 = lat1 * DEG;
    var rLat2 = lat2 * DEG;
    var a = Math.sin(dLat / 2) * Math.sin(dLat / 2) +
      Math.cos(rLat1) * Math.cos(rLat2) * Math.sin(dLon / 2) * Math.sin(dLon / 2);
    return 6371 * 2 * Math.asin(Math.min(1, Math.sqrt(a)));
  }

  function precomputeGreatCircleSamples(pa, pb, steps) {
    var pts = [];
    var lat1 = pa.lat * DEG, lon1 = pa.lon * DEG;
    var lat2 = pb.lat * DEG, lon2 = pb.lon * DEG;
    var sinD2 = Math.pow(Math.sin((lat1 - lat2) / 2), 2) +
      Math.cos(lat1) * Math.cos(lat2) * Math.pow(Math.sin((lon1 - lon2) / 2), 2);
    var d = 2 * Math.asin(Math.min(1, Math.sqrt(sinD2)));
    var sinD = Math.sin(d);
    for (var s = 0; s <= steps; s++) {
      var frac = s / steps;
      var lonI, latI;
      if (d < 1e-5 || Math.abs(sinD) < 1e-7) {
        lonI = pa.lon + (pb.lon - pa.lon) * frac;
        latI = pa.lat + (pb.lat - pa.lat) * frac;
      } else {
        var A = Math.sin((1 - frac) * d) / sinD;
        var B = Math.sin(frac * d) / sinD;
        var x = A * Math.cos(lat1) * Math.cos(lon1) + B * Math.cos(lat2) * Math.cos(lon2);
        var y = A * Math.cos(lat1) * Math.sin(lon1) + B * Math.cos(lat2) * Math.sin(lon2);
        var z = A * Math.sin(lat1) + B * Math.sin(lat2);
        latI = Math.atan2(z, Math.sqrt(x * x + y * y)) * RAD;
        lonI = Math.atan2(y, x) * RAD;
      }
      pts.push([lonI, latI]);
    }
    return pts;
  }

  function buildPinHaystack(item) {
    return [
      item.cluster_id || '',
      item.title || '',
      item.reported_experience || '',
      item.narrative_explanation || '',
      item.practice_or_remedy || '',
      item.biomedical_hypothesis || '',
      Array.isArray(item.related_conditions) ? item.related_conditions.join(' ') : '',
      Array.isArray(item.regions) ? item.regions.join(' ') : '',
      Array.isArray(item.alternative_nonmedical_explanations) ? item.alternative_nonmedical_explanations.join(' ') : ''
    ].join(' ');
  }

  function extractPinSignature(pin) {
    var text = pin.haystack;
    var tokenSet = {};
    var familyScores = {};
    var matchedTerms = [];
    for (var i = 0; i < SIMILARITY_SIGNATURES.length; i++) {
      var sig = SIMILARITY_SIGNATURES[i];
      if (pin.isControl && sig.family !== 'negative_control_parallel') continue;
      if (!pin.isControl && sig.family === 'negative_control_parallel') continue;
      sig.terms.lastIndex = 0;
      var m;
      var score = 0;
      while ((m = sig.terms.exec(text)) !== null) {
        var tok = m[0].toLowerCase().replace(/[\s_-]+/g, ' ').trim();
        if (!tokenSet[tok]) {
          tokenSet[tok] = sig.family;
          matchedTerms.push(tok);
        }
        score++;
      }
      if (score > 0) familyScores[sig.family] = score;
    }
    pin.sigTokens = tokenSet;
    pin.sigScores = familyScores;
    pin.condSet = {};
    if (!pin.isControl && Array.isArray(pin.item.related_conditions)) {
      pin.item.related_conditions.forEach(function (c) {
        if (typeof c === 'string' && c.trim()) pin.condSet[c.trim().toLowerCase()] = true;
      });
    }
  }

  function computePairSimilarity(pa, pb) {
    // HARD INVARIANT: negative controls never score against hypothesis clusters
    if (pa.isControl !== pb.isControl) return null;
    var sharedTerms = [];
    var sharedByFamily = {};
    var score = 0;

    var tokensA = Object.keys(pa.sigTokens);
    for (var i = 0; i < tokensA.length; i++) {
      var tok = tokensA[i];
      if (pb.sigTokens[tok]) {
        sharedTerms.push(tok);
        var fam = pa.sigTokens[tok];
        sharedByFamily[fam] = (sharedByFamily[fam] || 0) + 1;
        score += 3;
      }
    }

    var sharedConds = [];
    if (!pa.isControl) {
      var condsA = Object.keys(pa.condSet);
      for (var c = 0; c < condsA.length; c++) {
        if (pb.condSet[condsA[c]]) {
          sharedConds.push(condsA[c]);
          score += 5;
        }
      }
    }

    var bestFamily = pa.isControl ? 'negative_control_parallel' : '';
    var bestFamScore = 0;
    if (!pa.isControl) {
      var fams = Object.keys(sharedByFamily);
      for (var f = 0; f < fams.length; f++) {
        if (sharedByFamily[fams[f]] > bestFamScore) {
          bestFamScore = sharedByFamily[fams[f]];
          bestFamily = fams[f];
        }
      }
      if (!bestFamily && pa.primaryFamily === pb.primaryFamily) {
        bestFamily = pa.primaryFamily;
        score += 2;
      }
      if (!bestFamily && sharedConds.length > 0) {
        bestFamily = 'metabolic_nutrition';
      }
    } else if (pa.isControl) {
      bestFamily = 'negative_control_parallel';
      if (score === 0 && pa.item._domain === pb.item._domain) score = 1;
    }

    if (!bestFamily || !FAMILY_MAP[bestFamily]) return null;
    if (score === 0) return null;

    var label;
    var note;
    if (pa.isControl) {
      label = sharedTerms.length ? ('Shared trope: ' + sharedTerms.slice(0, 2).join(', ')) : 'Negative-control parallel';
      note = 'Negative-control parallel (' + Math.round(haversineKm(pa.lat, pa.lon, pb.lat, pb.lon)) + ' km apart): paired strictly with another negative control to calibrate against apophenia.';
    } else {
      var parts = [];
      if (sharedConds.length) parts.push('condition: ' + sharedConds.slice(0, 2).join(', '));
      if (sharedTerms.length) parts.push('motif: ' + sharedTerms.slice(0, 2).join(', '));
      label = sharedTerms.length
        ? ('Shared: ' + sharedTerms.slice(0, 2).join(', '))
        : (sharedConds.length ? ('Condition: ' + sharedConds[0]) : 'Parallel motif');
      note = 'Auto-inferred cross-cultural parallel (' + Math.round(haversineKm(pa.lat, pa.lon, pb.lat, pb.lon)) + ' km apart' +
        (parts.length ? '; ' + parts.join(' · ') : '') + '). Exploratory comparison only — no diffusion or clinical equivalence implied.';
    }
    return {
      family: bestFamily,
      score: score,
      label: label,
      note: note,
      terms: sharedTerms.concat(sharedConds)
    };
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

      var ctrl = isNegativeControl(item);
      var dom = item._domain || '';
      var defaultFam = ctrl ? 'negative_control_parallel' : 'climate_geomyth';
      if (!ctrl) {
        if (dom === 'geological_atmospheric') defaultFam = 'geoscience_gas';
        else if (dom === 'environmental_botanical') defaultFam = 'environmental_toxin';
        else if (dom === 'neuropsychiatric_sociological') defaultFam = 'psychosocial_idiom';
        else if (dom === 'nutritional_metabolic') defaultFam = 'metabolic_nutrition';
        else if (dom === 'infectious_ecological') defaultFam = 'ecological_vector';
        else if (dom === 'developmental_rare') defaultFam = 'neuro_acute';
      }

      var pin = {
        id: item.cluster_id,
        item: item,
        lon: lon,
        lat: lat,
        m49: m49,
        m49List: (typeof state.getItemM49List === 'function' ? state.getItemM49List(item) : [m49]),
        isControl: ctrl,
        primaryFamily: defaultFam,
        haystack: buildPinHaystack(item),
        sigTokens: {},
        sigScores: {},
        condSet: {},
        sx: 0,
        sy: 0,
        visible: false
      };
      extractPinSignature(pin);
      state.pins.push(pin);
      state.pinById[pin.id] = pin;
    });

    // Fail-closed arc builder with hard negative-control isolation invariant
    state.arcs = [];
    var seenPair = {};
    var curatedDegree = {};
    var autoDegree = {};
    var totalDegree = {};
    var familyAssignCount = {};
    var curatedCount = 0;
    var inferredCount = 0;

    function pairKey(idA, idB) {
      return idA < idB ? (idA + '\u0000' + idB) : (idB + '\u0000' + idA);
    }

    function addArc(pa, pb, family, label, note, opts) {
      if (!pa || !pb || pa.id === pb.id) return false;
      // HARD FAIL-CLOSED INVARIANT: negative controls link STRICTLY to negative controls only!
      if (pa.isControl !== pb.isControl) return false;
      if (!FAMILY_MAP[family]) return false;
      var pk = pairKey(pa.id, pb.id);
      if (seenPair[pk]) return false;
      seenPair[pk] = true;

      var isCurated = !(opts && opts.inferred);
      var arcObj = {
        a: pa,
        b: pb,
        family: family,
        label: label,
        note: note,
        contrastive: !!(opts && opts.contrastive),
        curated: isCurated,
        searchText: (label + ' ' + note + ' ' + pa.haystack + ' ' + pb.haystack).toLowerCase(),
        samples: precomputeGreatCircleSamples(pa, pb, ARC_SAMPLE_STEPS)
      };
      state.arcs.push(arcObj);
      totalDegree[pa.id] = (totalDegree[pa.id] || 0) + 1;
      totalDegree[pb.id] = (totalDegree[pb.id] || 0) + 1;
      if (isCurated) {
        curatedDegree[pa.id] = (curatedDegree[pa.id] || 0) + 1;
        curatedDegree[pb.id] = (curatedDegree[pb.id] || 0) + 1;
        curatedCount++;
      } else {
        autoDegree[pa.id] = (autoDegree[pa.id] || 0) + 1;
        autoDegree[pb.id] = (autoDegree[pb.id] || 0) + 1;
        inferredCount++;
      }
      if (!pa.isControl && !familyAssignCount[pa.id]) {
        pa.primaryFamily = family;
        familyAssignCount[pa.id] = 1;
      }
      if (!pb.isControl && !familyAssignCount[pb.id]) {
        pb.primaryFamily = family;
        familyAssignCount[pb.id] = 1;
      }
      return true;
    }

    // 1. Preserve all curated CROSS_CULTURAL_LINKS anchor arcs
    CROSS_CULTURAL_LINKS.forEach(function (lnk) {
      var pa = state.pinById[lnk.a];
      var pb = state.pinById[lnk.b];
      if (!pa || !pb) return;
      addArc(pa, pb, lnk.family, lnk.label, lnk.note, {
        contrastive: !!lnk.contrastive,
        inferred: false
      });
    });

    // 2. Deterministic similarity engine: connect 0-degree nodes first (distant >= 1200km)
    //    then enrich up to MAX_AUTO_DEGREE per node.
    var sortedPins = state.pins.slice().sort(function (a, b) {
      return a.id.localeCompare(b.id);
    });

    function runAutoPass(onlyZeroDegree) {
      for (var i = 0; i < sortedPins.length; i++) {
        var pa = sortedPins[i];
        if (onlyZeroDegree && (totalDegree[pa.id] || 0) > 0) continue;
        if ((autoDegree[pa.id] || 0) >= MAX_AUTO_DEGREE) continue;

        var best = null;
        var bestFallback = null;
        for (var j = 0; j < sortedPins.length; j++) {
          if (i === j) continue;
          var pb = sortedPins[j];
          if (pa.isControl !== pb.isControl) continue;
          if ((autoDegree[pb.id] || 0) >= MAX_AUTO_DEGREE) continue;
          if (seenPair[pairKey(pa.id, pb.id)]) continue;
          var distKm = haversineKm(pa.lat, pa.lon, pb.lat, pb.lon);
          if (distKm < MIN_PARALLEL_KM) continue;

          var sim = computePairSimilarity(pa, pb);
          if (sim) {
            // Slight boost when connecting another 0-degree node
            var rankScore = sim.score + ((totalDegree[pb.id] || 0) === 0 ? 4 : 0) + (distKm > 4000 ? 1 : 0);
            if (!best || rankScore > best.rankScore) {
              best = { pb: pb, sim: sim, rankScore: rankScore, distKm: distKm };
            }
          } else if (onlyZeroDegree && (pa.isControl || pa.primaryFamily === pb.primaryFamily)) {
            // Fallback only for still-isolated 0-degree nodes matching same domain/control pool
            var fbScore = ((totalDegree[pb.id] || 0) === 0 ? 1e6 : 0) + distKm;
            if (!bestFallback || fbScore > bestFallback.fbScore) {
              bestFallback = { pb: pb, distKm: distKm, fbScore: fbScore };
            }
          }
        }

        if (best) {
          addArc(pa, best.pb, best.sim.family, best.sim.label, best.sim.note, { inferred: true });
        } else if (onlyZeroDegree && bestFallback) {
          var fbFam = pa.isControl ? 'negative_control_parallel' : pa.primaryFamily;
          addArc(
            pa,
            bestFallback.pb,
            fbFam,
            pa.isControl ? 'Negative-control parallel' : 'Domain parallel',
            (pa.isControl ? 'Negative-control parallel' : 'Cross-cultural thematic parallel') +
              ' (' + Math.round(bestFallback.distKm) + ' km apart). Exploratory comparison only — no diffusion or clinical equivalence implied.',
            { inferred: true }
          );
        }
      }
    }

    // Pass 1: prioritize 0-degree nodes so >= 95% of 250–1,000+ clusters participate
    runAutoPass(true);
    // Pass 2: secondary distant cross-cultural parallels (only for clusters below cap)
    runAutoPass(false);

    // Build balanced overview spine arcs (<= OVERVIEW_ARC_CAP)
    state.overviewArcs = [];
    var curatedByFam = {};
    var inferredByFam = {};
    state.arcs.forEach(function (arc) {
      var bucket = arc.curated ? curatedByFam : inferredByFam;
      if (!bucket[arc.family]) bucket[arc.family] = [];
      bucket[arc.family].push(arc);
    });

    var overviewSet = [];
    var round = 0;
    while (overviewSet.length < OVERVIEW_ARC_CAP) {
      var addedAny = false;
      for (var fi = 0; fi < FAMILIES.length; fi++) {
        var fid = FAMILIES[fi].id;
        var listC = curatedByFam[fid];
        if (listC && round < listC.length) {
          overviewSet.push(listC[round]);
          addedAny = true;
          if (overviewSet.length >= OVERVIEW_ARC_CAP) break;
        }
      }
      if (!addedAny) break;
      round++;
    }
    if (overviewSet.length < OVERVIEW_ARC_CAP) {
      round = 0;
      while (overviewSet.length < OVERVIEW_ARC_CAP) {
        var addedInf = false;
        for (var fi2 = 0; fi2 < FAMILIES.length; fi2++) {
          var fid2 = FAMILIES[fi2].id;
          var listI = inferredByFam[fid2];
          if (listI && round < listI.length) {
            overviewSet.push(listI[round]);
            addedInf = true;
            if (overviewSet.length >= OVERVIEW_ARC_CAP) break;
          }
        }
        if (!addedInf) break;
        round++;
      }
    }
    state.overviewArcs = overviewSet;

    state.curatedArcCount = curatedCount;
    state.inferredArcCount = inferredCount;
    state.connectedClusterCount = Object.keys(totalDegree).length;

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

  function pinMatchesCountry(pin) {
    if (state.activeCountry === 'ALL') return true;
    return Array.isArray(pin.m49List) && pin.m49List.indexOf(state.activeCountry) !== -1;
  }

  function getCountryPins() {
    if (state.activeCountry === 'ALL') return state.pins;
    return state.pins.filter(pinMatchesCountry);
  }

  function populateClusterLocator() {
    var sel = $('mapClusterSelect');
    if (!sel) return;
    var countryActive = state.activeCountry !== 'ALL';
    var pool = getCountryPins();
    var prev = state.selectedId || '';
    clearNode(sel);
    var blankText = countryActive
      ? ('Clusters in ' + (state.activeCountryName || state.activeCountry) + ' (' + pool.length + ')…')
      : ('Locate any cluster on map (' + pool.length + ')…');
    var blank = el('option', '', blankText);
    blank.value = '';
    sel.appendChild(blank);

    var groups = {};
    var groupOrder = [];
    pool.forEach(function (p) {
      var domKey = p.item._domain || (p.isControl ? 'negative_controls' : 'other');
      if (!groups[domKey]) {
        groups[domKey] = [];
        groupOrder.push(domKey);
      }
      groups[domKey].push(p);
    });
    groupOrder.sort(function (a, b) {
      var la = state.domainLabels[a] || a;
      var lb = state.domainLabels[b] || b;
      return la.localeCompare(lb);
    });
    groupOrder.forEach(function (domKey) {
      var list = groups[domKey];
      list.sort(function (a, b) {
        return (a.item.title || '').localeCompare(b.item.title || '');
      });
      var og = document.createElement('optgroup');
      og.label = (state.domainLabels[domKey] || domKey) + ' (' + list.length + ')';
      list.forEach(function (p) {
        var opt = el('option', '', (p.item.title || p.id));
        opt.value = p.id;
        og.appendChild(opt);
      });
      sel.appendChild(og);
    });
    sel.value = prev;
  }

  function getVisibleArcs() {
    var q = (state.mechanismQuery || '').trim().toLowerCase();
    var countryActive = state.activeCountry !== 'ALL';
    return state.arcs.filter(function (arc) {
      if (countryActive && !(pinMatchesCountry(arc.a) && pinMatchesCountry(arc.b))) return false;
      if (state.activeFamily !== 'ALL' && arc.family !== state.activeFamily) return false;
      if (q && arc.searchText.indexOf(q) === -1) return false;
      return true;
    });
  }

  function getArcsToDraw() {
    var focusId = state.hoveredId || state.selectedId;
    var q = (state.mechanismQuery || '').trim().toLowerCase();
    var countryActive = state.activeCountry !== 'ALL';
    if (focusId) {
      return state.arcs.filter(function (arc) {
        return arc.a.id === focusId || arc.b.id === focusId;
      });
    }
    if (countryActive) {
      var countryMatched = getVisibleArcs();
      return countryMatched.length > FILTERED_ARC_CAP ? countryMatched.slice(0, FILTERED_ARC_CAP) : countryMatched;
    }
    if (state.activeFamily !== 'ALL' || q) {
      var matched = getVisibleArcs();
      return matched.length > FILTERED_ARC_CAP ? matched.slice(0, FILTERED_ARC_CAP) : matched;
    }
    return state.overviewArcs;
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
    var q = (state.mechanismQuery || '').trim().toLowerCase();
    var arcsToDraw = getArcsToDraw();
    state.drawnArcCount = arcsToDraw.length;

    arcsToDraw.forEach(function (arc) {
      var fam = FAMILY_MAP[arc.family] || FAMILIES[0];
      var isIncident = focusId && (arc.a.id === focusId || arc.b.id === focusId);

      var alpha = 0.34;
      var lw = arc.curated ? 1.3 : 1.0;
      if (focusId) {
        if (isIncident) { alpha = 0.94; lw = 2.4; }
        else { alpha = 0.08; lw = 0.8; }
      } else if (state.activeFamily !== 'ALL' || q) {
        alpha = 0.78;
        lw = arc.curated ? 2.05 : 1.55;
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
      else if (!arc.curated) ctx.setLineDash([4, 2]);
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

    // Pre-computed great-circle similarity arcs (budgeted for 400-1,000+ clusters)
    var focusId = state.hoveredId || state.selectedId;
    var q = (state.mechanismQuery || '').trim().toLowerCase();
    var arcsToDraw = getArcsToDraw();
    state.drawnArcCount = arcsToDraw.length;

    arcsToDraw.forEach(function (arc) {
      var fam = FAMILY_MAP[arc.family] || FAMILIES[0];
      var isIncident = focusId && (arc.a.id === focusId || arc.b.id === focusId);

      var alpha = 0.36;
      var lw = arc.curated ? 1.3 : 1.0;
      if (focusId) {
        if (isIncident) { alpha = 0.94; lw = 2.4; }
        else { alpha = 0.08; lw = 0.75; }
      } else if (state.activeFamily !== 'ALL' || q) {
        alpha = 0.80;
        lw = arc.curated ? 2.05 : 1.55;
      }

      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.strokeStyle = fam.color;
      ctx.lineWidth = lw;
      if (arc.contrastive) ctx.setLineDash([6, 3, 2, 3]);
      else if (fam.dashed) ctx.setLineDash([3, 4]);
      else if (!arc.curated) ctx.setLineDash([4, 2]);

      ctx.beginPath();
      var samples = arc.samples;
      var pen = false;
      for (var s = 0; s < samples.length; s++) {
        var pt = projectGlobe(samples[s][0], samples[s][1], gm);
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
    var q = (state.mechanismQuery || '').trim().toLowerCase();
    var connectedSet = {};
    if (focusId) {
      connectedSet[focusId] = true;
      getConnectedLinks(focusId).forEach(function (lnk) {
        connectedSet[lnk.target.id] = true;
      });
    }

    // Build 24px spatial hitGrid for O(1) findNearestPin() and low-zoom decluttering
    var cols = Math.max(1, Math.ceil(width / HIT_GRID_SIZE));
    var rows = Math.max(1, Math.ceil(height / HIT_GRID_SIZE));
    var grid = new Array(cols * rows);
    state.hitGrid = grid;
    state.hitGridCols = cols;
    state.hitGridRows = rows;

    var familyMemberSet = null;
    if (state.activeFamily !== 'ALL' || q) {
      familyMemberSet = {};
      getVisibleArcs().forEach(function (a) {
        familyMemberSet[a.a.id] = true;
        familyMemberSet[a.b.id] = true;
      });
    }

    var countryActive = state.activeCountry !== 'ALL';
    var currentZoom = state.mode === 'globe' ? state.globeZoom : state.zoom;
    var declutter = !countryActive && state.pins.length > 140 && currentZoom < 1.65;
    var declutterCells = declutter ? {} : null;
    state.visiblePinCount = countryActive ? getCountryPins().length : state.pins.length;

    // Draw inactive pins first, then focused/selected/filtered pins on top
    var ordered = state.pins.slice().sort(function (a, b) {
      var aw = (a.id === state.selectedId ? 4 : a.id === state.hoveredId ? 3 : connectedSet[a.id] ? 2 : (familyMemberSet && familyMemberSet[a.id]) ? 1 : 0);
      var bw = (b.id === state.selectedId ? 4 : b.id === state.hoveredId ? 3 : connectedSet[b.id] ? 2 : (familyMemberSet && familyMemberSet[b.id]) ? 1 : 0);
      return aw - bw;
    });

    ordered.forEach(function (pin) {
      if (!pin.visible) return;
      var inCountry = pinMatchesCountry(pin);
      var isActive = pin.id === state.selectedId || pin.id === state.hoveredId;
      var isConnected = focusId && connectedSet[pin.id];
      if (countryActive && !inCountry && !isConnected) return;

      if (pin.sx >= 0 && pin.sx <= width && pin.sy >= 0 && pin.sy <= height) {
        var gx = Math.min(cols - 1, Math.max(0, Math.floor(pin.sx / HIT_GRID_SIZE)));
        var gy = Math.min(rows - 1, Math.max(0, Math.floor(pin.sy / HIT_GRID_SIZE)));
        var gIdx = gy * cols + gx;
        if (!grid[gIdx]) grid[gIdx] = [];
        grid[gIdx].push(pin);
      }

      var fam = FAMILY_MAP[pin.primaryFamily] || FAMILIES[0];
      var inFilter = !state.filteredIds || state.filteredIds.has(pin.id);
      var mechMatch = !q || pin.haystack.toLowerCase().indexOf(q) !== -1 || (familyMemberSet && familyMemberSet[pin.id]);
      var famMatch = state.activeFamily === 'ALL' || pin.primaryFamily === state.activeFamily || (familyMemberSet && familyMemberSet[pin.id]);

      if (declutter && !isActive && !isConnected && !(q && mechMatch)) {
        var dgx = Math.floor(pin.sx / 10);
        var dgy = Math.floor(pin.sy / 10);
        var dkey = dgx + ',' + dgy;
        if (declutterCells[dkey]) return;
        declutterCells[dkey] = true;
      }

      var alpha = (inFilter || isConnected) ? 0.94 : 0.22;
      if (focusId && !isConnected) alpha *= 0.28;
      else if (!countryActive && ((state.activeFamily !== 'ALL' && !famMatch) || (q && !mechMatch))) alpha *= 0.20;

      var r = isActive ? 7.2 : (isConnected ? 5.6 : (countryActive ? 5.4 : (state.pins.length > 250 ? 3.5 : 4.5)));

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
    if (state.activeCountry !== 'ALL' && state.mode === 'map' && !state.dragging) {
      centerOnCountry(state.activeCountry);
    }
    draw();
  }

  function findNearestPin(px, py) {
    var best = null;
    var bestDist = 14;
    if (state.hitGrid && state.hitGridCols > 0 && state.hitGridRows > 0) {
      var gx = Math.floor(px / HIT_GRID_SIZE);
      var gy = Math.floor(py / HIT_GRID_SIZE);
      for (var dy = -1; dy <= 1; dy++) {
        var ny = gy + dy;
        if (ny < 0 || ny >= state.hitGridRows) continue;
        for (var dx = -1; dx <= 1; dx++) {
          var nx = gx + dx;
          if (nx < 0 || nx >= state.hitGridCols) continue;
          var bucket = state.hitGrid[ny * state.hitGridCols + nx];
          if (!bucket) continue;
          for (var i = 0; i < bucket.length; i++) {
            var pin = bucket[i];
            if (!pin.visible) continue;
            var d = Math.hypot(pin.sx - px, pin.sy - py);
            if (d < bestDist) {
              bestDist = d;
              best = pin;
            }
          }
        }
      }
      return best;
    }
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
    if (!pin && state.activeCountry !== 'ALL') {
      var cPins = getCountryPins().slice().sort(function (a, b) {
        return (a.item.title || a.id).localeCompare(b.item.title || b.id);
      });
      var cName = state.activeCountryName || state.activeCountry;
      var cBox = el('div', 'map-hud-empty');
      cBox.appendChild(el('p', 'map-hud-kicker', 'Country Filter Active'));
      cBox.appendChild(el('h3', 'map-hud-title', cName + ' (' + cPins.length + ')'));
      cBox.appendChild(el('p', 'map-hud-desc',
        'Showing only folklore clusters attested in ' + cName +
        '. Select any cluster below or click a seal on the map to inspect its cross-cultural links.'));
      var clearBtn = el('button', 'map-action-btn is-primary', 'Show all countries');
      clearBtn.type = 'button';
      clearBtn.addEventListener('click', function () {
        if (typeof state.onCountryChange === 'function') state.onCountryChange('ALL');
      });
      cBox.appendChild(clearBtn);

      if (cPins.length > 0) {
        var listWrap = el('div', 'map-hud-country-list');
        cPins.forEach(function (cp) {
          var btn = el('button', 'map-hud-country-item', (cp.item.title || cp.id));
          btn.type = 'button';
          btn.addEventListener('click', function () { focusCluster(cp.id); });
          listWrap.appendChild(btn);
        });
        cBox.appendChild(listWrap);
      }
      hud.appendChild(cBox);
      return;
    }
    if (!pin) {
      var intro = el('div', 'map-hud-empty');
      intro.appendChild(el('p', 'map-hud-kicker', 'Cartographic Legend'));
      intro.appendChild(el('h3', 'map-hud-title', 'Click any seal or arc to trace cross-cultural parallels'));
      intro.appendChild(el('p', 'map-hud-desc',
        state.pins.length + ' approved folklore clusters (' + state.connectedClusterCount + ' connected) linked by ' +
        state.arcs.length + ' cross-cultural arcs (' + state.curatedArcCount + ' curated anchors, ' +
        state.inferredArcCount + ' inferred parallels) across 10 families. Dashed diamonds denote negative controls (linked strictly to other negative controls to prevent apophenia).'));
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
        var srcTag = el('span', 'map-arc-source' + (entry.arc.curated ? ' is-curated' : ''),
          entry.arc.curated ? 'Curated anchor' : 'Cross-cultural parallel');
        rTop.appendChild(srcTag);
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
    ensureAnimation();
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
    ensureAnimation();
  }

  function resetView() {
    state.panX = 0;
    state.panY = 0;
    state.zoom = 1;
    state.lon = 14;
    state.lat = 18;
    state.globeZoom = 1;
    draw();
    ensureAnimation();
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
    if (animationNeeded()) {
      state.rafId = window.requestAnimationFrame(stepAnimation);
    } else {
      state.rafId = 0;
      state.lastFrameTs = 0;
    }
  }

  function animationNeeded() {
    if (state.mode === 'globe' && !state.paused && !state.dragging) return true;
    if ((state.hoveredId || state.selectedId) && !prefersReducedMotion) return true;
    return false;
  }

  function ensureAnimation() {
    if (typeof window.requestAnimationFrame !== 'function') return;
    if (!state.rafId && animationNeeded()) {
      state.lastFrameTs = 0;
      state.rafId = window.requestAnimationFrame(stepAnimation);
    }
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
    var mechInput = $('mapMechanismSearch');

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
      ensureAnimation();
    });
    if (locSel) locSel.addEventListener('change', function () {
      if (locSel.value) focusCluster(locSel.value);
      else { state.selectedId = null; renderHud(); draw(); }
    });
    if (mechInput) mechInput.addEventListener('input', function () {
      state.mechanismQuery = mechInput.value || '';
      draw();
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
          ensureAnimation();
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
      ensureAnimation();
    });

    window.addEventListener('pointercancel', function () {
      if (!state.dragging) return;
      state.dragging = false;
      ensureAnimation();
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

    canvas.addEventListener('keydown', function (ev) {
      var key = ev.key;
      if (key === '+' || key === '=') {
        if (state.mode === 'globe') state.globeZoom = Math.min(3.5, state.globeZoom * 1.25);
        else state.zoom = Math.min(4.8, state.zoom * 1.25);
      } else if (key === '-' || key === '_') {
        if (state.mode === 'globe') state.globeZoom = Math.max(0.85, state.globeZoom / 1.25);
        else state.zoom = Math.max(1, state.zoom / 1.25);
        if (state.mode !== 'globe' && state.zoom <= 1.01) { state.panX = 0; state.panY = 0; }
      } else if (key === 'ArrowLeft') {
        if (state.mode === 'globe') state.lon -= 10;
        else state.panX += 28;
      } else if (key === 'ArrowRight') {
        if (state.mode === 'globe') state.lon += 10;
        else state.panX -= 28;
      } else if (key === 'ArrowUp') {
        if (state.mode === 'globe') state.lat = Math.max(-72, Math.min(72, state.lat + 8));
        else state.panY += 28;
      } else if (key === 'ArrowDown') {
        if (state.mode === 'globe') state.lat = Math.max(-72, Math.min(72, state.lat - 8));
        else state.panY -= 28;
      } else if (key === 'Home') {
        resetView();
      } else {
        return;
      }
      if (state.mode === 'globe') {
        state.paused = true;
        if (pauseBtn) {
          pauseBtn.setAttribute('aria-pressed', 'true');
          pauseBtn.textContent = 'Resume';
        }
      }
      ev.preventDefault();
      draw();
    });

    window.addEventListener('resize', resize);
    resize();
    ensureAnimation();
  }

  function centerOnCountry(m49) {
    var gd = window.AtlasGlobeData;
    var node = gd && gd.nodes && gd.nodes[m49];
    var lon = 14, lat = 18;
    if (node && Array.isArray(node.position)) {
      lon = node.position[0];
      lat = node.position[1];
    } else {
      var cPins = getCountryPins();
      if (cPins.length > 0) {
        var sLon = 0, sLat = 0;
        cPins.forEach(function (p) { sLon += p.lon; sLat += p.lat; });
        lon = sLon / cPins.length;
        lat = sLat / cPins.length;
      }
    }
    state.zoom = 2.4;
    var m = getFlatMetrics();
    var xy = robinsonXY(lon, lat);
    state.panX = -xy.x * m.scale;
    state.panY = xy.y * m.scale;
    state.lon = lon;
    state.lat = Math.max(-60, Math.min(60, lat));
    state.globeZoom = 1.85;
    state.paused = true;
    var pauseBtn = $('mapPauseBtn');
    if (pauseBtn) {
      pauseBtn.setAttribute('aria-pressed', 'true');
      pauseBtn.textContent = 'Resume';
    }
  }

  function update(cfg) {
    wireEvents();
    if (!cfg || typeof cfg !== 'object') return;
    var prevItems = state.items;
    var prevCountry = state.activeCountry;
    var nextItems = Array.isArray(cfg.items) ? cfg.items : [];
    var itemsChanged = nextItems !== prevItems || nextItems.length !== state.pins.length;
    state.items = nextItems;
    state.filteredIds = cfg.filteredIds instanceof Set ? cfg.filteredIds : null;
    if (typeof cfg.getPrimaryM49 === 'function') state.getPrimaryM49 = cfg.getPrimaryM49;
    if (typeof cfg.getItemM49List === 'function') state.getItemM49List = cfg.getItemM49List;
    if (typeof cfg.onCountryChange === 'function') state.onCountryChange = cfg.onCountryChange;
    if (cfg.domainLabels && typeof cfg.domainLabels === 'object') state.domainLabels = cfg.domainLabels;
    if (typeof cfg.onCompare === 'function') state.onCompare = cfg.onCompare;
    if (typeof cfg.onFocusCluster === 'function') state.onFocusCluster = cfg.onFocusCluster;
    if (typeof cfg.activeCountry === 'string') state.activeCountry = cfg.activeCountry || 'ALL';
    if (typeof cfg.activeCountryName === 'string') state.activeCountryName = cfg.activeCountryName;

    var countryChanged = state.activeCountry !== prevCountry;
    if (itemsChanged) {
      buildPinsAndArcs();
    } else if (countryChanged) {
      populateClusterLocator();
    }

    if (countryChanged) {
      if (state.activeCountry !== 'ALL') {
        if (state.selectedId && state.pinById[state.selectedId] && !pinMatchesCountry(state.pinById[state.selectedId])) {
          state.selectedId = null;
        }
        centerOnCountry(state.activeCountry);
      } else {
        state.panX = 0;
        state.panY = 0;
        state.zoom = 1;
        state.lon = 14;
        state.lat = 18;
        state.globeZoom = 1;
      }
    }

    if (state.selectedId && !state.items.some(function (x) { return x.cluster_id === state.selectedId; })) {
      state.selectedId = null;
    }
    state.visiblePinCount = state.activeCountry !== 'ALL' ? getCountryPins().length : state.pins.length;
    renderHud();
    resize();
  }

  function getState() {
    return {
      mode: state.mode,
      clusterCount: state.pins.length,
      visiblePinCount: state.visiblePinCount,
      activeCountry: state.activeCountry,
      arcCount: state.arcs.length,
      visibleArcCount: getVisibleArcs().length,
      drawnArcCount: state.drawnArcCount,
      curatedArcCount: state.curatedArcCount,
      inferredArcCount: state.inferredArcCount,
      connectedClusterCount: state.connectedClusterCount,
      activeFamily: state.activeFamily,
      mechanismQuery: state.mechanismQuery,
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
