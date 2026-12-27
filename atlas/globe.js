(() => {
  'use strict';

  const data = globalThis.AtlasGlobeData;
  const atlasData = globalThis.AtlasData;
  const get = (id) => document.getElementById(id);
  const canvas = get('globe-canvas');
  const ctx = canvas.getContext('2d');
  if (!data || !ctx) {
    get('globe-count').textContent = 'Globe unavailable. Use the searchable table below.';
    return;
  }

  const layers = {
    authority: { name: 'Health authority remit', color: '#76a8ff', dash: [6, 3], cap: 12 },
    office: { name: 'Office coverage', color: '#e7e584', dash: [3, 3], cap: 20 },
    coverage: { name: 'Regional assignment', color: '#59e9f4', dash: [], cap: 38 },
    membership: { name: 'Membership', color: '#f3b869', dash: [4, 3], cap: 22 },
    research: { name: 'Shared research', color: '#fb90d7', dash: [8, 3, 2, 3], cap: 16 },
    cooperation: { name: 'Cooperation and service', color: '#9cf2a3', dash: [1.5, 3], cap: 16 },
    organization: { name: 'Organizational role', color: '#bea7ff', dash: [], cap: 18 },
  };
  const lineageMeta = {
    native_cohort: { label: 'Native cohort', color: '#34d399', shape: 'circle' },
    adapted_regional: { label: 'Adapted regional', color: '#fbbf24', shape: 'diamond' },
    borrowed_who_us_eu: { label: 'Borrowed (WHO/US/EU)', color: '#f472b6', shape: 'square' },
    unknown: { label: 'Unknown provenance', color: '#94a3b8', shape: 'hollow' },
  };
  const allowedLineageTypes = new Set(Object.keys(lineageMeta));
  const allowedPrecisions = new Set(['site', 'interpolated', 'list-only']);
  const conditionLabels = {
    diabetes: 'Diabetes',
    hypertension: 'Hypertension',
    dyslipidemia: 'Dyslipidemia / high cholesterol',
    gout: 'Gout',
    lactose: 'Lactose intolerance',
    celiac: 'Celiac disease',
    hemochromatosis: 'Hemochromatosis',
  };
  const initial = { lon: -13, lat: 26, zoom: 1 };
  const view = { ...initial };
  const focus = get('globe-focus');
  const layerGroup = get('globe-layers');
  const layersAllBtn = get('globe-layers-all');
  const indexList = get('connection-list');
  const detail = get('connection-detail');
  const endpointDetail = get('endpoint-detail');
  const previous = get('edges-prev');
  const next = get('edges-next');
  const playToggle = get('globe-play-toggle');
  const replayBootBtn = get('globe-replay-boot');
  const bootHud = get('boot-hud');
  const bootPhaseLabel = get('boot-phase-label');
  const bootSkipBtn = get('boot-skip-btn');
  const bootTelemetry = get('boot-telemetry');
  const agencyHud = get('agency-hud');
  const folkloreToggle = get('folklore-toggle');
  const lineageButtons = [...document.querySelectorAll('#lineage-bar [data-lineage]')];
  const lineageCondition = get('globe-lineage-condition');
  const lineageStatus = get('lineage-status');
  const lineageList = get('lineage-list');
  const lineageDetail = get('lineage-detail');
  const lineagePrev = get('lineage-prev');
  const lineageNext = get('lineage-next');
  const allLayerKeys = [...Object.keys(layers), 'lineage'];
  const layerChipMeta = {
    ...layers,
    lineage: { name: 'Guideline lineage', color: '#34d399', dash: [6, 3] },
  };
  const layerChipButtons = new Map();
  const activeLayers = new Set(allLayerKeys);
  const PAGE_SIZE = 8;
  const LINEAGE_PAGE_SIZE = 6;
  const RAD = Math.PI / 180;
  const AUTO_ROTATE_DEG_PER_SEC = 4.2;
  const BOOT_PHASE1_END = 1.5;
  const BOOT_PHASE2_END = 3.5;
  const BOOT_TOTAL_END = 4.35;
  const MAJOR_HUB_IDS = new Set([
    'D:WHO', 'D:EC', 'D:PAHO', 'D:ISH',
    'D:WHO_AMRO', 'D:WHO_EURO', 'D:WHO_AFRO',
    'D:WHO_EMRO', 'D:WHO_SEARO', 'D:WHO_WPRO',
  ]);
  const FOLKLORE_CLUSTER_M49 = {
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
    'circumpolar-arctic-pibloktoq-and-polar-liver-lore': 'm49:304',
  };
  const FOLKLORE_CLUSTER_ID_RE = /^[a-z0-9][a-z0-9_-]{1,63}$/;
  const FOLKLORE_REGION_M49_ALIASES = [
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
    [/\bunited\s+kingdom\b|\bgreat\s+britain\b|\bbritain\b|\bengland\b|\bscotland\b|\bwales\b|\bcornwall\b/i, 'm49:826'],
    [/\bunited\s+states\b|\bu\.?s\.?a\.?\b|\balaska\b|\bhawai['ʻ]?i\b|\bappalachia\b|\bnew\s+england\b|\blouisiana\b/i, 'm49:840'],
    [/\bsouth\s+korea\b|\brepublic\s+of\s+korea\b|\bkorea\b|\bjoseon\b/i, 'm49:410'],
    [/\bjapan\b|\bokinawa\b|\bryukyu\b|\bhokkaido\b|\bkyoto\b|\bedo\b/i, 'm49:392'],
    [/\bchina\b|\btibet(?:an)?\b|\byunnan\b|\bsichuan\b|\btaiwan\b/i, 'm49:156'],
    [/\bindia\b|\bbengal\b|\bkerala\b|\bpunjab\b|\btamil\b|\bassam\b|\bgujarat\b|\bmaharashtra\b|\bdeccan\b/i, 'm49:356'],
    [/\bturkey\b|\bt[uü]rkiye\b|\banatolia\b|\bpontus\b|\bblack\s+sea\b|\bistanbul\b/i, 'm49:792'],
    [/\bgreece\b|\bgreek\b|\bdelphi\b|\bcrete\b|\bpeloponnese\b|\bmagna\s+graecia\b/i, 'm49:300'],
    [/\bitaly\b|\bsicily\b|\bsardinia\b|\bapulia\b|\bpuglia\b|\bnaples\b|\bcampania\b|\babruzzo\b|\bvenice\b|\brome\b|\broman\b|\btuscany\b/i, 'm49:380'],
    [/\bfrance\b|\balsace\b|\bstrasbourg\b|\bbrittany\b|\bprovence\b|\bparis\b|\bnormandy\b/i, 'm49:250'],
    [/\bireland\b|\birish\b|\bleitrim\b|\bcork\b|\bgalway\b|\bkerry\b|\bdublin\b/i, 'm49:372'],
    [/\bpoland\b|\bpolish\b|\bpodlachia\b|\bkrak[oó]w\b/i, 'm49:616'],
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
    [/\bindonesia\b|\bjava\b|\bbali\b|\bsumatra\b|\bsimeulue\b|\bsulawesi\b|\bborneo\b|\bmaluku\b|\bflores\b/i, 'm49:360'],
    [/\bvietnam\b|\bviet\s+nam\b/i, 'm49:704'],
    [/\bnorway\b|\bnorse\b|\bs[aá]pmi\b|\bfinnmark\b/i, 'm49:578'],
    [/\bfinland\b|\bfinnish\b|\bkarelia\b|\blapland\b/i, 'm49:246'],
    [/\brussia\b|\brussian\b|\bsiberia\b|\bkamchatka\b|\byakut\b|\bchukchi\b/i, 'm49:643'],
    [/\begypt\b|\bnile\b/i, 'm49:818'],
    [/\biran\b|\bpersia(?:n)?\b/i, 'm49:364'],
    [/\bmorocco\b|\bmaghreb\b/i, 'm49:504'],
    [/\bkazakhstan\b|\bkazakh\b/i, 'm49:398'],
    [/\bphilippines\b|\bluzon\b|\bmindanao\b|\bvisayas\b|\btagalog\b/i, 'm49:608'],
    [/\bthailand\b|\bisan\b|\bsiam\b/i, 'm49:764'],
    [/\bgermany\b|\bbavaria\b|\bmecklenburg\b|\brhineland\b|\bharz\b|\bsaxony\b/i, 'm49:276'],
    [/\bspain\b|\basturias\b|\bandalusia\b|\bcatalonia\b|\bbasque\b/i, 'm49:724'],
    [/\bportugal\b|\bazores\b/i, 'm49:620'],
    [/\bnetherlands\b|\bdutch\b|\bholland\b/i, 'm49:528'],
    [/\bbelgium\b|\bflanders\b/i, 'm49:056'],
    [/\bswitzerland\b|\bswiss\b|\balps\b|\balpine\b/i, 'm49:756'],
    [/\baustria\b|\btyrol\b|\bstyria\b/i, 'm49:040'],
    [/\bsweden\b|\bswedish\b/i, 'm49:752'],
    [/\bdenmark\b|\bdanish\b/i, 'm49:208'],
    [/\biceland\b|\bicelandic\b/i, 'm49:352'],
    [/\bczechia\b|\bczech\b|\bbohemia\b/i, 'm49:203'],
    [/\bslovakia\b/i, 'm49:703'],
    [/\bhungary\b|\bhungarian\b/i, 'm49:348'],
    [/\bromania\b|\btransylvania\b/i, 'm49:642'],
    [/\bbulgaria\b/i, 'm49:100'],
    [/\bserbia\b|\bbalkans\b/i, 'm49:688'],
    [/\bcroatia\b/i, 'm49:191'],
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
    [/\biraq\b|\bmesopotamia\b|\bbabylon\b/i, 'm49:368'],
    [/\byemen\b/i, 'm49:887'],
    [/\boman\b/i, 'm49:512'],
    [/\bafghanistan\b/i, 'm49:004'],
    [/\bpakistan\b|\bsindh\b/i, 'm49:586'],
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
    [/\bmali\b|\bdogon\b/i, 'm49:466'],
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
    [/\bgreenland\b|\bcircumpolar\b|\barctic\b/i, 'm49:304'],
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
    [/\bchile\b|\bmapuche\b|\brapa\s+nui\b/i, 'm49:152'],
    [/\bparaguay\b/i, 'm49:600'],
    [/\buruguay\b/i, 'm49:858'],
    [/\bvanuatu\b|\bmelanesia\b/i, 'm49:548'],
    [/\bfiji\b/i, 'm49:242'],
    [/\btonga\b/i, 'm49:776'],
    [/\bsamoa\b|\bpolynesia\b|\boceania\b|\bpacific\b/i, 'm49:882'],
  ];
  const FOLKLORE_MACRO_REGION_M49 = [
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
    [/\bamerica(?:s|n)?\b/i, 'm49:840'],
  ];
  const isHttpOrigin = location.protocol === 'http:' || location.protocol === 'https:';
  const motionQuery = typeof window.matchMedia === 'function'
    ? window.matchMedia('(prefers-reduced-motion: reduce)')
    : null;
  let prefersReducedMotion = Boolean(motionQuery?.matches);
  let isPlaying = !prefersReducedMotion;
  let animTimeSec = 0;
  let lastFrameMs = 0;
  let rafTicks = 0;
  let flyAnim = null;
  let bootActive = false;
  let bootComplete = true;
  let bootPhase = 3;
  let bootElapsedSec = BOOT_TOTAL_END;
  let bootTarget = null;
  let bootPhase3Triggered = false;
  let bootCollapseTimer = 0;
  let matched = [];
  let drawn = [];
  let mappableCount = 0;
  let lastDeclutterZoomBucket = -1;
  let selected = '';
  let hovered = '';
  let hoveredNode = '';
  let hoveredFolklore = '';
  let selectedFolkloreId = '';
  let pendingFolkloreParam = '';
  let folkloreEnabled = true;
  let folkloreLoaded = false;
  let folkloreItems = [];
  let page = 0;
  let frame = 0;
  let hitLines = [];
  let hitNodes = [];
  let hitLineage = [];
  let hitFolklore = [];
  let lineageLoaded = false;
  let lineageFailed = false;
  let lineageItems = [];
  let lineageArcs = [];
  let lastDrawnLineageArcCount = 0;
  let activeLineage = 'all';
  let selectedLineageId = '';
  let lineagePage = 0;
  let lineageMatched = [];
  const pointers = new Map();
  let dragged = false;

  const areasByIso = new Map((atlasData?.areas || []).map((area) => [area.iso, area]));
  const areasByCode = new Map((atlasData?.areas || []).map((area) => [area.code, area]));
  const areasByName = new Map();
  for (const area of (atlasData?.areas || [])) {
    const m49Key = 'm49:' + area.code;
    if (!data.nodes[m49Key]?.position) continue;
    const raw = String(area.name || '').trim().toLowerCase();
    if (raw) areasByName.set(raw, m49Key);
    const stripped = raw.replace(/\s*\([^)]*\)\s*/g, '').trim();
    if (stripped && !areasByName.has(stripped)) areasByName.set(stripped, m49Key);
  }
  const institutionsById = new Map((atlasData?.institutions || []).map((inst) => [inst.id, inst]));
  const folkloreByAreaCode = new Map();

  function resolveFolkloreM49(item) {
    if (!item || typeof item !== 'object') return '';
    if (item.cluster_id && Object.hasOwn(FOLKLORE_CLUSTER_M49, item.cluster_id)) {
      const mapped = FOLKLORE_CLUSTER_M49[item.cluster_id];
      if (data.nodes[mapped]?.position) return mapped;
    }
    if (typeof item.primary_m49 === 'string' && /^m49:\d{3}$/.test(item.primary_m49) && data.nodes[item.primary_m49]?.position) {
      return item.primary_m49;
    }
    const candidates = [];
    if (Array.isArray(item.regions)) {
      for (const r of item.regions) {
        if (typeof r === 'string' && r.trim()) candidates.push(r.trim());
      }
    }
    if (Array.isArray(item.attestations)) {
      for (const att of item.attestations) {
        if (att && typeof att.region === 'string' && att.region.trim()) candidates.push(att.region.trim());
      }
    }
    // Pass 1: exact UN M49 area name match across all regions and attestations
    for (const candidate of candidates) {
      const lower = candidate.toLowerCase();
      if (areasByName.has(lower)) return areasByName.get(lower);
      const parts = lower.split(/[\/,;()&]+/).map((s) => s.trim()).filter(Boolean);
      for (const part of parts) {
        if (areasByName.has(part)) return areasByName.get(part);
      }
    }
    // Pass 2: specific country / subregion alias match
    for (const candidate of candidates) {
      for (const [pattern, m49Key] of FOLKLORE_REGION_M49_ALIASES) {
        if (pattern.test(candidate) && data.nodes[m49Key]?.position) {
          return m49Key;
        }
      }
    }
    // Pass 3: broad macro-region fallback
    for (const candidate of candidates) {
      for (const [pattern, m49Key] of FOLKLORE_MACRO_REGION_M49) {
        if (pattern.test(candidate) && data.nodes[m49Key]?.position) {
          return m49Key;
        }
      }
    }
    return '';
  }
  const adjacency = new Map();
  for (const edge of data.edges) {
    if (!adjacency.has(edge.left)) adjacency.set(edge.left, []);
    if (!adjacency.has(edge.right)) adjacency.set(edge.right, []);
    adjacency.get(edge.left).push({ neighborId: edge.right, edge });
    adjacency.get(edge.right).push({ neighborId: edge.left, edge });
  }

  // Pre-allocated ambient XM-style energy motes (zero per-frame allocations)
  const AMBIENT_MOTES = Array.from({ length: 48 }, (_, i) => {
    const angle = ((i * 137.508) % 360) * RAD;
    const dist = 1.04 + ((i * 29) % 100) / 165;
    const speed = 0.04 + ((i * 17) % 100) / 900;
    const phase = ((i * 53) % 100) / 100;
    const size = 0.9 + (i % 4) * 0.45;
    const tint = i % 5 === 0 ? '#fbbf24' : i % 3 === 0 ? '#9bf5ff' : '#59e9f4';
    return { angle, dist, speed, phase, size, tint };
  });

  function el(tag, text, className) {
    const node = document.createElement(tag);
    if (text) node.textContent = text;
    if (className) node.className = className;
    return node;
  }

  function isSafeHttps(url) {
    try {
      return new URL(url).protocol === 'https:';
    } catch {
      return false;
    }
  }

  function source(url, title) {
    if (!isSafeHttps(url)) return el('span', 'Unknown source', 'unknown-source-badge');
    const parsed = new URL(url);
    const anchor = el('a', title);
    anchor.href = parsed.href;
    anchor.target = '_blank';
    anchor.rel = 'noopener noreferrer';
    return anchor;
  }

  function normalizedPrecision(raw) {
    if (raw === 'site') return 'site';
    if (raw === 'street' || raw === 'district' || raw === 'city' || raw === 'interpolated') {
      return 'interpolated';
    }
    return 'list-only';
  }

  function precisionBadge(raw) {
    const tier = normalizedPrecision(raw);
    return el('span', tier, 'precision-badge ' + tier);
  }

  function lineageBadge(type) {
    const meta = lineageMeta[type] || lineageMeta.unknown;
    return el('span', meta.label, 'lineage-badge ' + (lineageMeta[type] ? type : 'unknown'));
  }

  function sphere([lon, lat]) {
    const a = lon * RAD;
    const b = lat * RAD;
    return [Math.cos(b) * Math.sin(a), Math.sin(b), Math.cos(b) * Math.cos(a)];
  }

  function wrapLon(lon) {
    let wrapped = ((lon + 180) % 360 + 360) % 360 - 180;
    if (wrapped === -180 && lon > 0) wrapped = 180;
    return wrapped;
  }

  function vecToLonLat(v) {
    return [Math.atan2(v[0], v[2]) / RAD, Math.atan2(v[1], Math.hypot(v[0], v[2])) / RAD];
  }

  function slerpUnit(a, b, t) {
    const cosine = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const theta = Math.acos(cosine);
    if (theta < .0001) return a;
    const sin = Math.sin(theta);
    if (Math.abs(sin) < .00001) return t < .5 ? a : b;
    const start = Math.sin((1 - t) * theta) / sin;
    const end = Math.sin(t * theta) / sin;
    return [a[0] * start + b[0] * end, a[1] * start + b[1] * end, a[2] * start + b[2] * end];
  }

  function easeInOutCubic(t) {
    return t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function edgePhaseSeed(id) {
    let h = 2166136261;
    for (let i = 0; i < id.length; i++) {
      h ^= id.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return ((h >>> 0) % 1000) / 1000;
  }

  function interpolate(a, b, t) {
    const cosine = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const theta = Math.acos(cosine);
    if (theta < .0001) return a;
    const sin = Math.sin(theta);
    if (Math.abs(sin) < .00001) return t < .5 ? a : b;
    const start = Math.sin((1 - t) * theta) / sin;
    const end = Math.sin(t * theta) / sin;
    const lift = 1 + Math.sin(Math.PI * t) * Math.min(.35, .18 * theta + .035);
    return a.map((value, i) => (value * start + b[i] * end) * lift);
  }

  function interpolateLineage(a, b, t) {
    const cosine = Math.max(-1, Math.min(1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
    const theta = Math.acos(cosine);
    if (theta < .0001) return a;
    const sin = Math.sin(theta);
    if (Math.abs(sin) < .00001) return t < .5 ? a : b;
    const start = Math.sin((1 - t) * theta) / sin;
    const end = Math.sin(t * theta) / sin;
    const lift = 1 + Math.sin(Math.PI * t) * Math.min(.44, .24 * theta + .075);
    return a.map((value, i) => (value * start + b[i] * end) * lift);
  }

  const points = Object.fromEntries(Object.entries(data.nodes)
    .filter(([, node]) => node.position).map(([key, node]) => [key, sphere(node.position)]));
  const officeIds = Object.keys(data.nodes).filter((key) => data.nodes[key].precision);
  const mappable = ({ left, right }) => points[left] && points[right];
  const coasts = data.coasts.map((ring) => ring.map(sphere));
  const dots = data.dots.map(sphere);
  const graticule = [];
  for (let lat = -60; lat <= 60; lat += 30) {
    graticule.push(Array.from({ length: 91 }, (_, i) => sphere([i * 4 - 180, lat])));
  }
  for (let lon = -180; lon < 180; lon += 30) {
    graticule.push(Array.from({ length: 46 }, (_, i) => sphere([lon, i * 4 - 90])));
  }
  const paths = new Map(data.edges.filter(mappable).map((edge) => [edge.id, Array.from({ length: 37 }, (_, i) =>
    interpolate(points[edge.left], points[edge.right], i / 36))]));
  const edgeSeeds = new Map(data.edges.map((edge) => [edge.id, edgePhaseSeed(edge.id)]));

  function resolveReferenceNodeId(item) {
    const issuer = String(item.borrowed_from_issuer || '');
    if (/\bISH\b|International Society of Hypertension/i.test(issuer) && points['D:ISH']) return 'D:ISH';
    if (/\bPAHO[\s_-]*HEARTS\b|HEARTS in the Americas/i.test(issuer) && points['D:PAHO_HEARTS']) return 'D:PAHO_HEARTS';
    if (/\bPAHO\b|Pan American Health/i.test(issuer) && points['D:PAHO']) return 'D:PAHO';
    if (/\bPASCAR\b|Pan-African Society/i.test(issuer) && points['D:PASCAR']) return 'D:PASCAR';
    if (/\bWHO[\s_-]*AFRO\b|WHO Regional Office for Africa/i.test(issuer) && points['D:WHO_AFRO']) return 'D:WHO_AFRO';
    if (/\bWHO[\s_-]*EMRO\b|Eastern Mediterranean/i.test(issuer) && points['D:WHO_EMRO']) return 'D:WHO_EMRO';
    if (/\bWHO[\s_-]*EURO\b|WHO Regional Office for Europe/i.test(issuer) && points['D:WHO_EURO']) return 'D:WHO_EURO';
    if (/\bWHO[\s_-]*SEARO\b|South-East Asia/i.test(issuer) && points['D:WHO_SEARO']) return 'D:WHO_SEARO';
    if (/\bWHO[\s_-]*WPRO\b|Western Pacific/i.test(issuer) && points['D:WHO_WPRO']) return 'D:WHO_WPRO';
    if (/\bWHO[\s_-]*HEARTS\b/i.test(issuer) && points['D:WHO_HEARTS']) return 'D:WHO_HEARTS';
    if (/\bWHO\b|World Health Organization/i.test(issuer) && points['D:WHO']) return 'D:WHO';
    if (/\bWHL\b|World Hypertension League/i.test(issuer) && points['D:WHL']) return 'D:WHL';
    if (/Africa\s*CDC/i.test(issuer) && points['D:AFRICA_CDC']) return 'D:AFRICA_CDC';
    if (/\bECDC\b/i.test(issuer) && points['D:ECDC']) return 'D:ECDC';
    if (/\bEMA\b|European Medicines Agency/i.test(issuer) && points['D:EMA']) return 'D:EMA';
    if (/\bESC\b|\bESH\b|\bEAS\b|\bEASL\b|\bESPGHAN\b|\bEASD\b|\bEULAR\b|\bEU\b|European/i.test(issuer) && points['D:EC']) return 'D:EC';
    if (/\bIDF\b|FINDRISC/i.test(issuer) && points['D:EC']) return 'D:EC';
    if (/\bADA\b|\bAHA\b|\bACC\b|\bUSPSTF\b|\bCDC\b|\bNHLBI\b|\bNCEP\b|\bJNC\b|\bKDIGO\b|\bAASLD\b|\bACR\b|\bAGA\b|\bACG\b|\bAACE\b|\bNIH\b|\bNIDDK\b|\bUS\b|United States/i.test(issuer) && points['D:WHO_AMRO']) return 'D:WHO_AMRO';
    if (/\bNICE\b|\bUKHSA\b|\bNHS\b|\bSIGN\b|United Kingdom|\bBritish\b/i.test(issuer) && points['m49:826']) return 'm49:826';
    if (/\bHAS\b|Haute Autorit|Code de la sant|\bARS\b|\bFrance\b|\bFrench\b/i.test(issuer) && points['m49:250']) return 'm49:250';
    if (/\bNHG\b|\bRIVM\b|Netherlands|\bDutch\b/i.test(issuer) && points['m49:528']) return 'm49:528';
    if (/\bRACGP\b|\bNHMRC\b|Heart Foundation Australia|\bAustralia\b|\bAustralian\b/i.test(issuer) && points['m49:036']) return 'm49:036';
    if (/\bNZSSD\b|Te Whatu Ora|\bBPAC\b|New Zealand/i.test(issuer) && points['m49:554']) return 'm49:554';
    if (/Sundhedsstyrelsen|\bDenmark\b|\bDanish\b/i.test(issuer) && points['m49:208']) return 'm49:208';
    if (/Helsedirektoratet|\bNorway\b|\bNorwegian\b/i.test(issuer) && points['m49:578']) return 'm49:578';
    if (/Duodecim|Käypä hoito|\bFinland\b|\bFinnish\b/i.test(issuer) && points['m49:246']) return 'm49:246';
    if (/Switzerland|\bSwiss\b/i.test(issuer) && points['m49:756']) return 'm49:756';
    if (/\bItaly\b|\bItalian\b/i.test(issuer) && points['m49:380']) return 'm49:380';
    return '';
  }

  function buildLineageArcs(items) {
    const arcs = [];
    for (const item of items) {
      if (!item.vec || item.isUnknownArea) continue;
      if (item.lineage_type !== 'borrowed_who_us_eu' && item.lineage_type !== 'adapted_regional') continue;
      const fromId = resolveReferenceNodeId(item);
      if (!fromId || !points[fromId]) continue;
      const toAreaId = item.area_code ? ('m49:' + item.area_code) : '';
      if (toAreaId && fromId === toAreaId) continue;
      const fromVec = points[fromId];
      const vertices = Array.from({ length: 37 }, (_, i) => interpolateLineage(fromVec, item.vec, i / 36));
      arcs.push({
        id: 'lineage-arc:' + item.export_id,
        exportId: item.export_id,
        fromId,
        toAreaId,
        fromTitle: data.nodes[fromId].title,
        lineageType: item.lineage_type,
        condition: item.condition,
        color: (lineageMeta[item.lineage_type] || lineageMeta.unknown).color,
        seed: edgePhaseSeed(item.export_id),
        fromVec,
        toVec: item.vec,
        vertices,
      });
    }
    return arcs;
  }

  function formatConditionLabel(cond) {
    if (!cond) return '';
    if (conditionLabels[cond]) return conditionLabels[cond];
    if (cond === 'multi') return 'Multi-condition NCD';
    if (cond === 'general') return 'General clinical framework';
    return cond;
  }

  function resolveEgoAreaId(nodeId) {
    if (!nodeId) return '';
    if (nodeId.startsWith('m49:')) return nodeId;
    const inst = institutionsById.get(nodeId);
    const code = inst?.places?.[0]?.code;
    return code ? ('m49:' + code) : '';
  }

  function computeDrawnLineageArcs(visibleLineageIds, egoNodeId) {
    const eligible = lineageArcs.filter((arc) => visibleLineageIds.has(arc.exportId));
    if (!eligible.length) return [];
    const egoAreaId = resolveEgoAreaId(egoNodeId);
    const isIncident = (arc) => Boolean(
      egoNodeId && (
        arc.fromId === egoNodeId
        || arc.toAreaId === egoNodeId
        || (egoAreaId && arc.toAreaId === egoAreaId)
      )
    );
    // On focused ego-network, condition filter, or high zoom, show all matching arcs
    if (lineageCondition.value || view.zoom >= 3.4) {
      return eligible;
    }
    if (egoNodeId) {
      const incident = eligible.filter(isIncident);
      if (incident.length) return incident;
    }
    const baseCap = activeLineage === 'all' ? 30 : 44;
    const cap = zoomEdgeCap(baseCap, view.zoom);
    if (eligible.length <= cap) return eligible;

    const picked = [];
    const pickedIds = new Set();
    if (selectedLineageId) {
      const selArc = eligible.find((arc) => arc.exportId === selectedLineageId);
      if (selArc) {
        picked.push(selArc);
        pickedIds.add(selArc.exportId);
      }
    }

    // Round-robin stratify across reference hubs so every active hub stays balanced
    const buckets = new Map();
    for (const arc of eligible) {
      if (pickedIds.has(arc.exportId)) continue;
      if (!buckets.has(arc.fromId)) buckets.set(arc.fromId, []);
      buckets.get(arc.fromId).push(arc);
    }
    const bucketLists = [...buckets.values()];
    for (const list of bucketLists) {
      list.sort((a, b) => a.seed - b.seed);
    }
    let round = 0;
    while (picked.length < cap) {
      let added = false;
      for (const list of bucketLists) {
        if (round < list.length && picked.length < cap) {
          picked.push(list[round]);
          added = true;
        }
      }
      if (!added) break;
      round += 1;
    }
    return picked;
  }

  function validateLineageItem(item) {
    if (!item || typeof item !== 'object') return false;
    if (item.approval_status !== 'APPROVED_SCOPED') return false;
    if (!allowedLineageTypes.has(item.lineage_type)) return false;
    if (!allowedPrecisions.has(item.coordinate_precision)) return false;
    if (!isSafeHttps(item.source_url)) return false;
    const hasLat = typeof item.latitude === 'number' && Number.isFinite(item.latitude);
    const hasLon = typeof item.longitude === 'number' && Number.isFinite(item.longitude);
    if (item.coordinate_precision === 'list-only') {
      if (hasLat || hasLon) return false;
    } else if (!hasLat || !hasLon) {
      return false;
    }
    return true;
  }

  function buildUnknownEntries(condFilter) {
    const coveredIsos = new Set(
      lineageItems
        .filter((item) => (!condFilter || item.condition === condFilter) && item.lineage_type !== 'unknown')
        .map((item) => item.country_iso)
    );
    const auditedUnknownByIso = new Map();
    for (const item of lineageItems) {
      if (item.lineage_type !== 'unknown') continue;
      if (condFilter && item.condition !== condFilter) continue;
      if (!auditedUnknownByIso.has(item.country_iso)) {
        auditedUnknownByIso.set(item.country_iso, item);
      }
    }
    const areas = atlasData?.areas || [];
    return areas
      .filter((area) => !coveredIsos.has(area.iso))
      .map((area) => {
        const gNode = data.nodes['m49:' + area.code];
        const hasPos = Array.isArray(gNode?.position);
        const audited = auditedUnknownByIso.get(area.iso);
        if (audited) {
          return {
            ...audited,
            isUnknownArea: true,
            area_code: area.code,
            condition: condFilter || audited.condition || 'general',
            coordinate_precision: hasPos ? 'interpolated' : audited.coordinate_precision,
            longitude: hasPos ? gNode.position[0] : audited.longitude,
            latitude: hasPos ? gNode.position[1] : audited.latitude,
            vec: hasPos ? sphere(gNode.position) : audited.vec,
          };
        }
        return {
          export_id: 'unknown:' + area.code,
          isUnknownArea: true,
          entity_name: area.name,
          country_iso: area.iso,
          area_code: area.code,
          condition: condFilter || '',
          lineage_type: 'unknown',
          coordinate_precision: hasPos ? 'interpolated' : 'list-only',
          longitude: hasPos ? gNode.position[0] : undefined,
          latitude: hasPos ? gNode.position[1] : undefined,
          vec: hasPos ? sphere(gNode.position) : null,
          summary: 'Guideline provenance has not yet been reviewed for this area'
            + (condFilter ? ' and condition (' + formatConditionLabel(condFilter) + ')' : '')
            + ' in this snapshot.',
          scope_note: 'Unknown provenance does not imply absence of national guidelines or clinical research.',
          source_url: atlasData?.catalog || 'https://unstats.un.org/unsd/methodology/m49/overview/',
        };
      })
      .sort((a, b) => a.entity_name.localeCompare(b.entity_name));
  }

  function drawLineageMarker(x, y, meta, active, compact = false) {
    const r = active ? 6.5 : compact ? 3.55 : 4.8;
    const drawOuterRing = active || !compact;
    ctx.save();
    ctx.strokeStyle = meta.color;
    ctx.fillStyle = meta.color;
    ctx.lineWidth = active ? 2.2 : compact ? 1.1 : 1.6;
    if (active) {
      ctx.shadowBlur = 12;
      ctx.shadowColor = meta.color;
    }
    if (meta.shape === 'hollow') {
      ctx.globalAlpha = active ? 1 : 0.72;
      ctx.beginPath();
      ctx.arc(x, y, active ? 4.8 : compact ? 2.6 : 3.2, 0, 2 * Math.PI);
      ctx.stroke();
    } else if (meta.shape === 'diamond') {
      ctx.beginPath();
      ctx.moveTo(x, y - r - 1.2);
      ctx.lineTo(x + r + 1.2, y);
      ctx.lineTo(x, y + r + 1.2);
      ctx.lineTo(x - r - 1.2, y);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#071320';
      ctx.lineWidth = compact ? 0.9 : 1.2;
      ctx.stroke();
      if (drawOuterRing) {
        ctx.beginPath();
        ctx.arc(x, y, r + 4.5, 0, 2 * Math.PI);
        ctx.strokeStyle = meta.color;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    } else if (meta.shape === 'square') {
      ctx.fillRect(x - r, y - r, r * 2, r * 2);
      ctx.strokeStyle = '#071320';
      ctx.lineWidth = compact ? 0.9 : 1.2;
      ctx.strokeRect(x - r, y - r, r * 2, r * 2);
      if (drawOuterRing) {
        ctx.setLineDash([3, 2]);
        ctx.beginPath();
        ctx.arc(x, y, r + 5, 0, 2 * Math.PI);
        ctx.strokeStyle = meta.color;
        ctx.lineWidth = 1.15;
        ctx.stroke();
        ctx.setLineDash([]);
      }
    } else {
      ctx.beginPath();
      ctx.arc(x, y, r, 0, 2 * Math.PI);
      ctx.fill();
      ctx.strokeStyle = '#071320';
      ctx.lineWidth = compact ? 0.9 : 1.2;
      ctx.stroke();
      if (drawOuterRing) {
        ctx.beginPath();
        ctx.arc(x, y, r + 4.2, 0, 2 * Math.PI);
        ctx.strokeStyle = meta.color;
        ctx.lineWidth = 1.1;
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function validateFolkloreItem(item) {
    if (!item || typeof item !== 'object') return false;
    if (item.approval_status !== 'APPROVED_SCOPED') return false;
    if (item.care_stewardship?.indigenous_restricted !== false) return false;
    if (typeof item.cluster_id !== 'string' || !FOLKLORE_CLUSTER_ID_RE.test(item.cluster_id)) return false;
    if (!isSafeHttps(item.source_url)) return false;
    return Boolean(resolveFolkloreM49(item));
  }

  function drawFolkloreDiamond(x, y, active, pulsePhase, compact = false) {
    const r = active ? 8.2 : compact ? 4.5 : 6.0;
    const outerColor = active ? '#fde68a' : '#fbbf24';
    const ringColor = active ? '#e9d5ff' : '#c084fc';
    ctx.save();

    if (active) {
      // Animated pulsing aura ring + crisp glow ONLY for active/hovered pin (60fps safe)
      const haloR = r + 3.5 + pulsePhase * 10;
      ctx.globalAlpha = (1 - pulsePhase) * 0.72;
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 1.8;
      ctx.beginPath();
      ctx.moveTo(x, y - haloR);
      ctx.lineTo(x + haloR, y);
      ctx.lineTo(x, y + haloR);
      ctx.lineTo(x - haloR, y);
      ctx.closePath();
      ctx.stroke();
    } else if (!compact) {
      // Lightweight translucent outer halo ring (zero shadowBlur Gaussian cost)
      const haloR = r + 3.2 + pulsePhase * 5.5;
      ctx.globalAlpha = (1 - pulsePhase) * 0.36;
      ctx.strokeStyle = ringColor;
      ctx.lineWidth = 1.15;
      ctx.beginPath();
      ctx.moveTo(x, y - haloR);
      ctx.lineTo(x + haloR, y);
      ctx.lineTo(x, y + haloR);
      ctx.lineTo(x - haloR, y);
      ctx.closePath();
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
      ctx.lineWidth = 2.2;
      ctx.beginPath();
      ctx.moveTo(x, y - (r + 1.8));
      ctx.lineTo(x + (r + 1.8), y);
      ctx.lineTo(x, y + (r + 1.8));
      ctx.lineTo(x - (r + 1.8), y);
      ctx.closePath();
      ctx.stroke();
    } else {
      ctx.strokeStyle = 'rgba(251, 191, 36, 0.28)';
      ctx.lineWidth = 1.6;
      ctx.beginPath();
      ctx.moveTo(x, y - (r + 1.4));
      ctx.lineTo(x + (r + 1.4), y);
      ctx.lineTo(x, y + (r + 1.4));
      ctx.lineTo(x - (r + 1.4), y);
      ctx.closePath();
      ctx.stroke();
    }

    // Filled diamond (shadowBlur strictly reserved for active === true)
    ctx.globalAlpha = active ? 1 : 0.92;
    if (active) {
      ctx.shadowBlur = 16;
      ctx.shadowColor = '#c084fc';
    }
    ctx.fillStyle = outerColor;
    ctx.beginPath();
    ctx.moveTo(x, y - r);
    ctx.lineTo(x + r, y);
    ctx.lineTo(x, y + r);
    ctx.lineTo(x - r, y);
    ctx.closePath();
    ctx.fill();

    // Inner violet facet
    if (active) ctx.shadowBlur = 0;
    ctx.strokeStyle = ringColor;
    ctx.lineWidth = active ? 1.8 : compact ? 1.0 : 1.25;
    ctx.stroke();
    const ir = r * 0.42;
    ctx.fillStyle = '#c084fc';
    ctx.beginPath();
    ctx.moveTo(x, y - ir);
    ctx.lineTo(x + ir, y);
    ctx.lineTo(x, y + ir);
    ctx.lineTo(x - ir, y);
    ctx.closePath();
    ctx.fill();
    ctx.restore();
  }

  function updateBootHud() {
    if (!bootHud) return;
    const areaCount = (atlasData?.areas || []).length || 248;
    const nodeCount = Object.keys(data.nodes).length;
    const linkCount = data.edges.length;
    const linCount = lineageLoaded ? lineageItems.length : 0;
    const folkCount = folkloreLoaded ? folkloreItems.length : 0;
    if (bootTelemetry) {
      bootTelemetry.textContent =
        areaCount + ' UN M49 Areas · ' +
        nodeCount + ' Nodes · ' +
        linkCount + ' Links' +
        (lineageLoaded ? ' · ' + linCount + ' Lineages' : '') +
        (folkloreLoaded ? ' · ' + folkCount + ' Folk Tales' : '');
    }
    if (bootActive) {
      bootHud.hidden = false;
      bootHud.classList.remove('boot-hud--collapsing', 'phase-1', 'phase-2', 'phase-3');
      bootHud.classList.add('phase-' + bootPhase);
      if (bootPhaseLabel) {
        bootPhaseLabel.textContent =
          bootPhase === 1 ? 'PHASE 1 · ORBITAL LOCK' :
          bootPhase === 2 ? 'PHASE 2 · HUB IGNITION' :
          'PHASE 3 · SCANNER LOCK-ON';
      }
    } else if (bootComplete) {
      bootHud.classList.add('boot-hud--collapsing');
      if (!bootCollapseTimer) {
        bootCollapseTimer = window.setTimeout(() => {
          bootCollapseTimer = 0;
          if (!bootActive && bootHud) bootHud.hidden = true;
        }, 380);
      }
    }
  }

  function setBootPhase(nextPhase) {
    if (bootPhase === nextPhase) return;
    bootPhase = nextPhase;
    updateBootHud();
  }

  function applyBootTarget(immediate) {
    const target = bootTarget;
    if (!target) {
      if (immediate) {
        view.lon = initial.lon;
        view.lat = initial.lat;
        view.zoom = initial.zoom;
      } else {
        flyTo(initial.lon, initial.lat, initial.zoom);
      }
      return;
    }
    if (immediate) {
      cancelFly();
      view.lon = wrapLon(target.lon);
      view.lat = Math.max(-87, Math.min(87, target.lat));
      view.zoom = Math.max(.65, Math.min(32, target.zoom));
    } else {
      flyTo(target.lon, target.lat, target.zoom);
    }
  }

  function skipBoot(options = {}) {
    if (!bootActive && bootComplete) return;
    bootActive = false;
    bootComplete = true;
    bootPhase = 3;
    bootElapsedSec = BOOT_TOTAL_END;
    if (bootCollapseTimer) {
      clearTimeout(bootCollapseTimer);
      bootCollapseTimer = 0;
    }
    if (bootHud) {
      bootHud.classList.add('boot-hud--collapsing');
      bootHud.hidden = true;
    }
    if (!options.preserveView && bootTarget) {
      applyBootTarget(Boolean(options.immediate));
    }
    schedule();
  }

  function startBoot() {
    if (prefersReducedMotion) {
      skipBoot({ immediate: true });
      return;
    }
    if (bootCollapseTimer) {
      clearTimeout(bootCollapseTimer);
      bootCollapseTimer = 0;
    }
    cancelFly();
    bootActive = true;
    bootComplete = false;
    bootPhase = 1;
    bootElapsedSec = 0;
    bootPhase3Triggered = false;
    if (!isPlaying) setPlaying(true);
    lastFrameMs = performance.now();
    updateBootHud();
    schedule();
  }

  function nodeKindLabel(id, node) {
    if (MAJOR_HUB_IDS.has(id)) return 'WHO / Regional Hub';
    const inst = institutionsById.get(id);
    if (inst?.type) {
      return String(inst.type).replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
    }
    if (id.startsWith('m49:')) return 'UN M49 Area';
    if (node.precision) return 'Public-Health Office';
    return 'Directory Node';
  }

  function renderAgencyHud() {
    if (!agencyHud) return;
    const activeFolkId = selectedFolkloreId || hoveredFolklore;
    const activeNodeId = focus.value || hoveredNode;
    const showFolklore = Boolean(
      folkloreEnabled && (
        (selectedFolkloreId && !focus.value) ||
        (hoveredFolklore && !hoveredNode && !focus.value)
      )
    );

    if (showFolklore && activeFolkId) {
      const cluster = folkloreItems.find((item) => item.cluster_id === activeFolkId);
      if (cluster) {
        const isPreview = !selectedFolkloreId && hoveredFolklore === activeFolkId;
        agencyHud.hidden = false;
        agencyHud.className = 'agency-hud agency-hud--folklore';
        const head = el('div', '', 'agency-hud-head');
        head.append(el('h3', cluster.title, 'agency-hud-title'));
        if (!isPreview) {
          const closeBtn = el('button', '×', 'agency-hud-close');
          closeBtn.type = 'button';
          closeBtn.setAttribute('aria-label', 'Close cultural folklore card');
          closeBtn.addEventListener('click', () => {
            selectedFolkloreId = '';
            renderAgencyHud();
            schedule();
          });
          head.append(closeBtn);
        }
        const badges = el('div', '', 'agency-hud-badges');
        badges.append(el('span', 'Cultural Heritage · Non-Clinical', 'hud-kind-badge folklore'));
        if (isPreview) badges.append(el('span', 'Preview', 'hud-preview-badge'));
        const meta = el('p', (cluster.regions || []).join(' · '), 'agency-hud-meta');
        const summary = el('p', cluster.narrative_explanation || cluster.reported_experience || '', 'agency-hud-meta');
        const note = el('p', cluster.non_clinical_disclaimer || 'Exploratory cultural and historical signal only; not medical advice.', 'agency-hud-note');
        const links = el('p', '', 'agency-hud-links');
        links.append(source(cluster.source_url, 'Primary attestation source'));
        const cross = el('div', '', 'agency-hud-crosslinks');
        const folkLink = el('a', 'Open in Folklore Showcase', 'agency-hud-crosslink');
        folkLink.href = '../folklore/?cluster=' + encodeURIComponent(cluster.cluster_id) + '#' + encodeURIComponent(cluster.cluster_id);
        const calcLink = el('a', 'Back to Calculator', 'agency-hud-crosslink');
        calcLink.href = '../index.html';
        cross.append(folkLink, calcLink);
        agencyHud.replaceChildren(head, badges, meta, summary, note, links, cross);
        return;
      }
    }

    if (activeNodeId && Object.hasOwn(data.nodes, activeNodeId)) {
      const node = data.nodes[activeNodeId];
      const inst = institutionsById.get(activeNodeId);
      const areaCode = node.area || (activeNodeId.startsWith('m49:') ? activeNodeId.slice(4) : (inst?.places?.[0]?.code || ''));
      const area = areaCode ? areasByCode.get(areaCode) : null;
      const isPreview = !focus.value && hoveredNode === activeNodeId;

      agencyHud.hidden = false;
      agencyHud.className = 'agency-hud';
      const head = el('div', '', 'agency-hud-head');
      head.append(el('h3', node.title, 'agency-hud-title'));
      if (!isPreview) {
        const closeBtn = el('button', 'Clear', 'agency-hud-close');
        closeBtn.type = 'button';
        closeBtn.setAttribute('aria-label', 'Clear focused agency');
        closeBtn.addEventListener('click', () => {
          focus.value = '';
          updateFilters();
        });
        head.append(closeBtn);
      }

      const badges = el('div', '', 'agency-hud-badges');
      badges.append(
        el('span', nodeKindLabel(activeNodeId, node), 'hud-kind-badge'),
        precisionBadge(node.precision || (node.position ? 'interpolated' : 'list-only'))
      );
      if (isPreview) badges.append(el('span', 'Hover preview', 'hud-preview-badge'));

      const metaParts = [];
      if (area?.name && area.name !== node.title) metaParts.push(area.name);
      if (node.location) metaParts.push(node.location);
      const meta = el('p', metaParts.join(' · '), 'agency-hud-meta');

      // Official https:// links deduplicated
      const urlEntries = [];
      const seenUrls = new Set();
      const pushUrl = (url, label) => {
        if (url && isSafeHttps(url) && !seenUrls.has(url)) {
          seenUrls.add(url);
          urlEntries.push({ url, label });
        }
      };
      pushUrl(node.locationSource, 'Office source');
      pushUrl(inst?.source, 'Agency source');
      pushUrl(area?.whoSource, 'WHO country profile');
      const links = el('p', '', 'agency-hud-links');
      if (urlEntries.length) {
        urlEntries.forEach((entry) => links.append(source(entry.url, entry.label)));
      } else {
        links.append(el('span', 'No direct HTTPS profile recorded', 'detail-locations'));
      }

      // Up to 8 "Fly to Linked Agency" hops
      const neighborEntries = adjacency.get(activeNodeId) || [];
      const seenNeighbors = new Set();
      const uniqueNeighbors = [];
      for (const item of neighborEntries) {
        if (item.neighborId === activeNodeId || seenNeighbors.has(item.neighborId)) continue;
        if (!Object.hasOwn(data.nodes, item.neighborId)) continue;
        seenNeighbors.add(item.neighborId);
        uniqueNeighbors.push(item.neighborId);
        if (uniqueNeighbors.length >= 8) break;
      }

      const children = [head, badges, meta];
      if (node.address) children.push(el('p', node.address, 'agency-hud-meta'));
      children.push(links);

      if (uniqueNeighbors.length) {
        children.push(el('p', 'Fly to Linked Agency', 'agency-hud-hops-label'));
        const hops = el('div', '', 'agency-hud-hops');
        for (const nid of uniqueNeighbors) {
          const hopBtn = el('button', data.nodes[nid].title, 'agency-hud-hop-btn');
          hopBtn.type = 'button';
          hopBtn.addEventListener('click', () => {
            selectedFolkloreId = '';
            selectEndpoint(nid);
          });
          hops.append(hopBtn);
        }
        children.push(hops);
      }

      const cross = el('div', '', 'agency-hud-crosslinks');
      const cond = lineageCondition.value;
      const bridgeLink = el('a', 'Compare in Bridge', 'agency-hud-crosslink');
      const bridgeParams = new URLSearchParams();
      if (area?.iso) bridgeParams.set('country', area.iso);
      if (cond) bridgeParams.set('condition', cond);
      const bQs = bridgeParams.toString();
      bridgeLink.href = '../bridge/' + (bQs ? '?' + bQs : '');

      const matchedFolkList = areaCode ? (folkloreByAreaCode.get(areaCode) || []) : [];
      const folkLink = el(
        'a',
        matchedFolkList.length > 1
          ? 'Explore Folk Tales (' + matchedFolkList.length + ')'
          : 'Explore Folk Tales',
        'agency-hud-crosslink'
      );
      if (matchedFolkList.length > 1) {
        const regionCounts = new Map();
        for (const cluster of matchedFolkList) {
          for (const r of (cluster.regions || [])) {
            if (typeof r === 'string' && r.trim()) {
              regionCounts.set(r.trim(), (regionCounts.get(r.trim()) || 0) + 1);
            }
          }
        }
        const areaNameLower = (area?.name || '').toLowerCase();
        let bestRegion = '';
        let bestScore = -1;
        for (const [reg, count] of regionCounts.entries()) {
          const score = count * 10 + (areaNameLower && reg.toLowerCase().includes(areaNameLower) ? 5 : 0);
          if (score > bestScore) {
            bestScore = score;
            bestRegion = reg;
          }
        }
        folkLink.href = bestRegion
          ? '../folklore/?region=' + encodeURIComponent(bestRegion)
          : '../folklore/';
      } else if (matchedFolkList.length === 1) {
        folkLink.href = '../folklore/#' + encodeURIComponent(matchedFolkList[0].cluster_id);
      } else {
        folkLink.href = '../folklore/';
      }

      const calcLink = el('a', 'Back to Calculator', 'agency-hud-crosslink');
      calcLink.href = '../index.html';
      cross.append(bridgeLink, folkLink, calcLink);
      children.push(cross);

      agencyHud.replaceChildren(...children);
      return;
    }

    agencyHud.hidden = true;
    agencyHud.replaceChildren();
  }

  function render(now) {
    frame = 0;
    const width = canvas.clientWidth;
    const height = canvas.clientHeight;
    if (!width || !height) return;
    const nowMs = typeof now === 'number' ? now : performance.now();
    let dt = 0;
    if (lastFrameMs > 0) {
      dt = Math.min(.05, Math.max(0, (nowMs - lastFrameMs) / 1000));
      if (!prefersReducedMotion && !document.hidden) {
        if (bootActive) {
          bootElapsedSec += dt;
          animTimeSec += dt;
          if (bootElapsedSec < BOOT_PHASE1_END) {
            setBootPhase(1);
            const t1 = bootElapsedSec / BOOT_PHASE1_END;
            const bootSpeed = AUTO_ROTATE_DEG_PER_SEC + 22 * Math.pow(1 - t1, 2);
            if (isPlaying && !flyAnim) {
              view.lon = wrapLon(view.lon + bootSpeed * dt);
            }
          } else if (bootElapsedSec < BOOT_PHASE2_END) {
            setBootPhase(2);
            if (isPlaying && !flyAnim) {
              view.lon = wrapLon(view.lon + AUTO_ROTATE_DEG_PER_SEC * dt);
            }
          } else {
            setBootPhase(3);
            if (!bootPhase3Triggered) {
              bootPhase3Triggered = true;
              if (bootTarget) applyBootTarget(false);
            }
            if (isPlaying && !flyAnim) {
              view.lon = wrapLon(view.lon + AUTO_ROTATE_DEG_PER_SEC * dt);
            }
            if (bootElapsedSec >= BOOT_TOTAL_END && !flyAnim) {
              bootActive = false;
              bootComplete = true;
              updateBootHud();
            }
          }
        } else {
          if (isPlaying && !flyAnim) {
            view.lon = wrapLon(view.lon + AUTO_ROTATE_DEG_PER_SEC * dt);
          }
          if (isPlaying || flyAnim) {
            animTimeSec += dt;
          }
        }
      }
    }
    if (flyAnim) {
      const elapsed = Math.min(1, Math.max(0, (nowMs - flyAnim.startMs) / flyAnim.durationMs));
      const eased = easeInOutCubic(elapsed);
      const v = slerpUnit(flyAnim.fromVec, flyAnim.toVec, eased);
      const [lon, lat] = vecToLonLat(v);
      view.lon = lon;
      view.lat = Math.max(-87, Math.min(87, lat));
      view.zoom = flyAnim.fromZoom + (flyAnim.toZoom - flyAnim.fromZoom) * eased;
      refreshDrawnEdges(false);
      if (elapsed >= 1) flyAnim = null;
    }
    lastFrameMs = nowMs;
    rafTicks += 1;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (canvas.width !== Math.round(width * dpr)) canvas.width = Math.round(width * dpr);
    if (canvas.height !== Math.round(height * dpr)) canvas.height = Math.round(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const cx = width / 2;
    const cy = height * .47;
    const radius = Math.min(width * .42, height * .405) * view.zoom;
    const yaw = view.lon * RAD;
    const pitch = view.lat * RAD;
    const sy = Math.sin(yaw), cyaw = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    function project([x, y, z]) {
      const rotatedDepth = sy * x + cyaw * z;
      return [cx + radius * (cyaw * x - sy * z),
        cy - radius * (cp * y - sp * rotatedDepth),
        sp * y + cp * rotatedDepth];
    }

    const background = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * .68);
    background.addColorStop(0, '#0f3349');
    background.addColorStop(.58, '#080f20');
    background.addColorStop(1, '#050b16');
    ctx.fillStyle = background;
    ctx.fillRect(0, 0, width, height);
    for (let i = 1; i <= 120; i++) {
      const x = ((i * 83) % 997) / 997 * width;
      const y = ((i * 151) % 991) / 991 * height;
      ctx.fillStyle = i % 5 === 0 ? '#628da4' : '#234355';
      ctx.fillRect(x, y, i % 11 === 0 ? 1.6 : 1, 1);
    }

    // Subtle / boot-amplified ambient XM-style energy motes (pre-allocated)
    const moteBaseAlpha = bootActive ? 0.56 : 0.24;
    for (let i = 0; i < AMBIENT_MOTES.length; i++) {
      const m = AMBIENT_MOTES[i];
      const orbitA = m.angle + (prefersReducedMotion ? 0 : animTimeSec * m.speed);
      const wobble = 1 + 0.04 * Math.sin((prefersReducedMotion ? 0 : animTimeSec * 0.9) + m.phase * Math.PI * 2);
      const mx = cx + Math.cos(orbitA) * radius * m.dist * wobble;
      const my = cy + Math.sin(orbitA) * radius * m.dist * 0.88 * wobble;
      if (mx < -6 || mx > width + 6 || my < -6 || my > height + 6) continue;
      ctx.globalAlpha = moteBaseAlpha * (0.45 + 0.55 * Math.sin((prefersReducedMotion ? 0.5 : animTimeSec * 1.6) + m.phase * 6.283));
      ctx.fillStyle = m.tint;
      ctx.beginPath();
      ctx.arc(mx, my, m.size, 0, 2 * Math.PI);
      ctx.fill();
    }
    ctx.globalAlpha = 1;

    // Outer Fresnel atmospheric rim halo
    const rimStrength = bootActive ? 0.95 : 0.52;
    const fresnel = ctx.createRadialGradient(cx, cy, radius * 0.88, cx, cy, radius * 1.16);
    fresnel.addColorStop(0, 'rgba(89, 233, 244, 0)');
    fresnel.addColorStop(0.55, 'rgba(89, 233, 244, ' + (0.24 * rimStrength).toFixed(3) + ')');
    fresnel.addColorStop(0.8, 'rgba(34, 211, 238, ' + (0.11 * rimStrength).toFixed(3) + ')');
    fresnel.addColorStop(1, 'rgba(89, 233, 244, 0)');
    ctx.fillStyle = fresnel;
    ctx.beginPath();
    ctx.arc(cx, cy, radius * 1.16, 0, 2 * Math.PI);
    ctx.fill();

    const globe = ctx.createRadialGradient(cx - radius * .3, cy - radius * .34, 0, cx, cy, radius);
    globe.addColorStop(0, '#123e55');
    globe.addColorStop(.73, '#09253d');
    globe.addColorStop(.92, '#0b273e');
    globe.addColorStop(1, '#0c2235');
    ctx.beginPath();
    ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
    ctx.fillStyle = globe;
    ctx.fill();
    ctx.strokeStyle = bootActive ? '#7ef4ff' : '#469bb7';
    ctx.lineWidth = bootActive ? 1.85 : 1.35;
    ctx.shadowBlur = bootActive ? 30 : 22;
    ctx.shadowColor = bootActive ? '#59e9f4dd' : '#39b2e8aa';
    ctx.stroke();
    ctx.shadowBlur = 0;

    function polyline(vertices, limitFrac = 1) {
      const visible = [];
      let previousPoint = null;
      const count = limitFrac >= 1 ? vertices.length : Math.max(2, Math.ceil(vertices.length * limitFrac));
      ctx.beginPath();
      for (let i = 0; i < count; i++) {
        const vertex = vertices[i];
        const point = project(vertex);
        if (point[2] > .01) {
          if (previousPoint) ctx.lineTo(point[0], point[1]);
          else ctx.moveTo(point[0], point[1]);
          if (previousPoint) visible.push([previousPoint, point]);
          previousPoint = point;
        } else {
          previousPoint = null;
        }
      }
      ctx.stroke();
      return visible;
    }

    const p1Fade = bootActive && bootPhase === 1 ? Math.min(1, 0.35 + (bootElapsedSec / BOOT_PHASE1_END) * 0.65) : 1;
    ctx.lineWidth = bootActive && bootPhase === 1 ? .9 : .7;
    ctx.strokeStyle = bootActive && bootPhase === 1 ? '#59e9f488' : '#2973955c';
    ctx.globalAlpha = p1Fade;
    for (const line of graticule) polyline(line);
    ctx.strokeStyle = bootActive && bootPhase === 1 ? '#9bf5ffcc' : '#75c5df8c';
    ctx.lineWidth = bootActive && bootPhase === 1 ? 1.15 : .92;
    for (const ring of coasts) polyline(ring);
    ctx.globalAlpha = 1;

    ctx.fillStyle = '#52d1db';
    for (const dot of dots) {
      const [x, y, depth] = project(dot);
      if (depth > .025) {
        ctx.globalAlpha = (.21 + depth * .51) * (bootActive && bootPhase === 1 ? 0.65 + 0.35 * p1Fade : 1);
        const size = Math.min(3, view.zoom * 1.64) * (.55 + depth * .45);
        ctx.fillRect(x - size / 2, y - size / 2, size, size);
      }
    }
    ctx.globalAlpha = 1;

    // Sweeping lat/lon scanner beam during boot Phase 1 & Phase 2
    if (bootActive && bootPhase <= 2 && !prefersReducedMotion) {
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, 2 * Math.PI);
      ctx.clip();
      const sweepY = cy - radius + ((bootElapsedSec * 0.92) % 1) * (radius * 2);
      const beamGrad = ctx.createLinearGradient(0, sweepY - 26, 0, sweepY + 4);
      beamGrad.addColorStop(0, 'rgba(89, 233, 244, 0)');
      beamGrad.addColorStop(1, 'rgba(89, 233, 244, 0.36)');
      ctx.fillStyle = beamGrad;
      ctx.fillRect(cx - radius, sweepY - 26, radius * 2, 30);
      ctx.strokeStyle = '#9bf5ff';
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(cx - radius, sweepY);
      ctx.lineTo(cx + radius, sweepY);
      ctx.stroke();

      const sweepX = cx - radius + (((bootElapsedSec * 0.63) + 0.35) % 1) * (radius * 2);
      ctx.strokeStyle = 'rgba(155, 245, 255, 0.42)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(sweepX, cy - radius);
      ctx.lineTo(sweepX, cy + radius);
      ctx.stroke();
      ctx.restore();
    }

    hitLines = [];
    hitNodes = [];
    hitLineage = [];
    hitFolklore = [];
    const showAllEdgeLayers = activeLayers.size >= allLayerKeys.length
      || Object.keys(layers).every((k) => activeLayers.has(k));
    const visibleNodes = new Set(!focus.value && showAllEdgeLayers ? officeIds : []);
    if (points[focus.value]) visibleNodes.add(focus.value);
    const selectedEdge = matched.find((edge) => edge.id === selected);
    const baseEdges = drawn.filter((edge) => edge.id !== selected);
    if (selectedEdge) {
      if (mappable(selectedEdge)) baseEdges.push(selectedEdge);
      else {
        if (points[selectedEdge.left]) visibleNodes.add(selectedEdge.left);
        if (points[selectedEdge.right]) visibleNodes.add(selectedEdge.right);
      }
    }

    // Ego-network focus/hover highlighting
    const egoNodeId = hoveredNode || focus.value;
    const egoNeighbors = new Set();
    if (egoNodeId) {
      for (const edge of baseEdges) {
        if (edge.left === egoNodeId) egoNeighbors.add(edge.right);
        else if (edge.right === egoNodeId) egoNeighbors.add(edge.left);
      }
    }

    const phase2T = bootActive
      ? (bootPhase === 1 ? 0 : bootPhase === 2 ? Math.min(1, (bootElapsedSec - BOOT_PHASE1_END) / (BOOT_PHASE2_END - BOOT_PHASE1_END)) : 1)
      : 1;

    for (let idx = 0; idx < baseEdges.length; idx++) {
      const edge = baseEdges[idx];
      const layer = layers[edge.kind];
      const seed = edgeSeeds.get(edge.id) || 0;
      let drawFrac = 1;
      if (bootActive && bootPhase <= 2) {
        if (bootPhase === 1) {
          visibleNodes.add(edge.left);
          visibleNodes.add(edge.right);
          continue;
        }
        const startAt = seed * 0.52;
        drawFrac = Math.max(0, Math.min(1, (phase2T - startAt) / 0.48));
        if (drawFrac <= 0.01) continue;
      }
      const isSelected = edge.id === selected || edge.id === hovered;
      const isEgoIncident = Boolean(egoNodeId && (edge.left === egoNodeId || edge.right === egoNodeId));
      const active = isSelected || isEgoIncident;
      if (egoNodeId) {
        ctx.globalAlpha = active ? 1 : 0.14;
      } else {
        ctx.globalAlpha = isSelected ? 1 : selected ? .22 : edge.kind === 'coverage' ? .56 : .83;
      }
      ctx.strokeStyle = layer.color;
      ctx.lineWidth = isSelected ? 2.8 : isEgoIncident ? 2.2 : edge.kind === 'coverage' ? 1.18 : 1.55;
      ctx.setLineDash(layer.dash);
      if (active) {
        ctx.shadowBlur = isSelected ? 14 : 10;
        ctx.shadowColor = layer.color;
      }
      const samePoint = data.nodes[edge.left].position.join() === data.nodes[edge.right].position.join();
      if (samePoint) {
        const p = project(points[edge.left]);
        if (p[2] > 0) {
          ctx.beginPath();
          ctx.arc(p[0], p[1], 8, 0, 2 * Math.PI);
          ctx.stroke();
          hitLines.push({ id: edge.id, segments: [[p, p]] });
        }
      } else {
        const vertices = paths.get(edge.id);
        const segments = polyline(vertices, drawFrac);
        if (segments.length) hitLines.push({ id: edge.id, segments });
        // Leading photon tip during progressive Phase 2 arc draw
        if (bootActive && bootPhase === 2 && drawFrac < 0.99 && segments.length) {
          const tip = segments[segments.length - 1][1];
          ctx.setLineDash([]);
          ctx.globalAlpha = 0.95;
          ctx.fillStyle = '#f2fdff';
          ctx.beginPath();
          ctx.arc(tip[0], tip[1], 2.4, 0, 2 * Math.PI);
          ctx.fill();
        }
      }
      visibleNodes.add(edge.left);
      visibleNodes.add(edge.right);
      ctx.shadowBlur = 0;
    }
    ctx.setLineDash([]);
    ctx.globalAlpha = 1;

    // Animated directional energy pulses along active arcs (Ingress-style packets)
    function sampleVertex(vertices, t) {
      const clamped = Math.max(0, Math.min(1, t));
      const f = clamped * (vertices.length - 1);
      const i0 = Math.floor(f);
      const i1 = Math.min(vertices.length - 1, i0 + 1);
      const frac = f - i0;
      const a = vertices[i0];
      const b = vertices[i1];
      return [a[0] + (b[0] - a[0]) * frac, a[1] + (b[1] - a[1]) * frac, a[2] + (b[2] - a[2]) * frac];
    }

    function drawPulse(vertices, color, progress, strength) {
      const tailLen = 0.14;
      const steps = 4;
      for (let s = steps; s >= 1; s--) {
        const pt = project(sampleVertex(vertices, progress - tailLen * (s / steps)));
        if (pt[2] <= .02) continue;
        ctx.globalAlpha = strength * (1 - s / (steps + 1)) * 0.45;
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.arc(pt[0], pt[1], 1.8 - s * 0.22, 0, 2 * Math.PI);
        ctx.fill();
      }
      const head = project(sampleVertex(vertices, progress));
      if (head[2] <= .02) return;
      ctx.globalAlpha = strength * 0.34;
      ctx.fillStyle = color;
      ctx.beginPath();
      ctx.arc(head[0], head[1], 4.8, 0, 2 * Math.PI);
      ctx.fill();
      ctx.globalAlpha = strength * 0.96;
      ctx.fillStyle = '#f2fdff';
      ctx.beginPath();
      ctx.arc(head[0], head[1], 1.95, 0, 2 * Math.PI);
      ctx.fill();
    }

    const activePulseTime = prefersReducedMotion ? 0.35 : animTimeSec;
    if (!bootActive || bootPhase >= 2) {
      for (const edge of baseEdges) {
        if (data.nodes[edge.left].position.join() === data.nodes[edge.right].position.join()) continue;
        const isSelected = edge.id === selected || edge.id === hovered;
        const isEgoIncident = Boolean(egoNodeId && (edge.left === egoNodeId || edge.right === egoNodeId));
        if (selected && !isSelected && !isEgoIncident) continue;
        if (egoNodeId && !isEgoIncident && !isSelected) continue;
        const layer = layers[edge.kind];
        const seed = edgeSeeds.get(edge.id) || 0;
        const speed = isSelected || isEgoIncident ? 0.38 : edge.kind === 'coverage' ? 0.16 : 0.22;
        const progress = (activePulseTime * speed + seed) % 1;
        drawPulse(paths.get(edge.id), layer.color, progress, isSelected || isEgoIncident ? 1 : 0.72);
      }
    }
    ctx.globalAlpha = 1;

    // Curved guideline-lineage arcs from reference centers to adopting countries
    const showLineageLayer = activeLayers.has('lineage');
    const visibleLineageIds = showLineageLayer
      ? new Set(lineageMatched.map((item) => item.export_id))
      : new Set();
    const drawnLineageArcs = showLineageLayer ? computeDrawnLineageArcs(visibleLineageIds, egoNodeId) : [];
    lastDrawnLineageArcCount = drawnLineageArcs.length;
    if (showLineageLayer && (!bootActive || bootPhase >= 2)) {
      const drawnOriginHubs = new Set();
      let pulseCount = 0;
      const maxLineagePulses = 24;
      for (const arc of drawnLineageArcs) {
        const drawFrac = bootActive && bootPhase === 2
          ? Math.max(0, Math.min(1, (phase2T - arc.seed * 0.45) / 0.55))
          : 1;
        if (drawFrac <= 0.01) continue;
        const isSelected = selectedLineageId === arc.exportId;
        ctx.save();
        ctx.setLineDash(arc.lineageType === 'borrowed_who_us_eu' ? [7, 4] : [4, 4]);
        ctx.strokeStyle = arc.color;
        ctx.lineWidth = isSelected ? 2.6 : (drawnLineageArcs.length > 60 ? 1.15 : 1.55);
        ctx.globalAlpha = isSelected ? 0.98 : selectedLineageId ? 0.25 : (egoNodeId ? 0.85 : (drawnLineageArcs.length > 60 ? 0.48 : 0.72));
        polyline(arc.vertices, drawFrac);
        ctx.setLineDash([]);
        if (drawFrac >= 0.98 && (isSelected || pulseCount < maxLineagePulses)) {
          const progress = (activePulseTime * (isSelected ? 0.34 : 0.24) + arc.seed) % 1;
          drawPulse(arc.vertices, arc.color, progress, isSelected ? 1 : 0.8);
          pulseCount += 1;
        }
        if (!drawnOriginHubs.has(arc.fromId) || isSelected) {
          drawnOriginHubs.add(arc.fromId);
          const originPt = project(arc.fromVec);
          if (originPt[2] > .025 && originPt[0] >= 0 && originPt[0] <= width && originPt[1] >= 0 && originPt[1] <= height) {
            ctx.globalAlpha = isSelected ? 0.92 : 0.65;
            ctx.strokeStyle = arc.color;
            ctx.lineWidth = 1.25;
            ctx.beginPath();
            ctx.arc(originPt[0], originPt[1], 7.5, 0, 2 * Math.PI);
            ctx.stroke();
          }
        }
        ctx.restore();
      }
    }

    const labels = [];
    for (const id of visibleNodes) {
      const [x, y, depth] = project(points[id]);
      if (depth <= .025 || x < 0 || x > width || y < 0 || y > height) continue;
      const hub = Boolean(data.nodes[id].precision);
      const isMajor = MAJOR_HUB_IDS.has(id);
      hitNodes.push({ id, x, y, hub, radius: hub ? 10 : 7.5 });
      const active = focus.value === id || selectedEdge?.left === id || selectedEdge?.right === id;
      const isHovered = hoveredNode === id;
      const isNeighbor = egoNeighbors.has(id);
      if (bootActive && bootPhase === 2 && (isMajor || hub)) {
        const ignT = ((bootElapsedSec - BOOT_PHASE1_END) * 1.15 + edgePhaseSeed(id)) % 1;
        const ringR = 6 + ignT * (isMajor ? 22 : 14);
        ctx.globalAlpha = (1 - ignT) * (isMajor ? 0.82 : 0.45);
        ctx.strokeStyle = isMajor ? '#7ef4ff' : '#59e9f4';
        ctx.lineWidth = isMajor ? 1.8 : 1.1;
        ctx.beginPath();
        ctx.arc(x, y, ringR, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      if (active || hub || isHovered || isNeighbor) {
        const pulsePhase = prefersReducedMotion ? 0.35 : ((animTimeSec * 0.55 + edgePhaseSeed(id)) % 1);
        const beaconR = (active ? 7.5 : isNeighbor ? 6.8 : 5.5) + pulsePhase * (active ? 11 : isNeighbor ? 9 : 7.5);
        ctx.globalAlpha = (1 - pulsePhase) * (active ? 0.62 : isHovered || isNeighbor ? 0.58 : 0.34);
        ctx.strokeStyle = active || isHovered ? '#f7d891' : isNeighbor ? '#8bf5ed' : '#59e9f4';
        ctx.lineWidth = active || isHovered || isNeighbor ? 1.5 : 1.05;
        ctx.beginPath();
        ctx.arc(x, y, beaconR, 0, 2 * Math.PI);
        ctx.stroke();
        ctx.globalAlpha = 1;
      }
      ctx.beginPath();
      ctx.arc(x, y, active ? 4.8 : isHovered ? 4 : isNeighbor ? 3.8 : hub ? 3.25 : 2.3, 0, 2 * Math.PI);
      ctx.fillStyle = active ? '#fff4d0' : isHovered ? '#ffeaa7' : isNeighbor ? '#aefbf3' : hub ? '#9bf5ff' : '#bde5ee';
      ctx.fill();
      if (active || hub || isHovered || isNeighbor) {
        ctx.beginPath();
        ctx.arc(x, y, active ? 8 : isHovered ? 7.2 : isNeighbor ? 7 : 6.5, 0, 2 * Math.PI);
        ctx.strokeStyle = active || isHovered ? '#f7d891' : isNeighbor ? '#59e9f4' : '#70c7df';
        ctx.lineWidth = isNeighbor ? 1.35 : 1;
        ctx.stroke();
      }
      if (active || isHovered) labels.push({ id, x, y });
    }

    // Draw guideline provenance overlay markers
    const markersToDraw = showLineageLayer ? lineageMatched.filter((item) => item.vec) : [];
    const compactMarkers = view.zoom < 1.35 && markersToDraw.length > 40;
    const seenCoordCounts = new Map();
    for (const item of markersToDraw) {
      const coordKey = item.longitude + ',' + item.latitude;
      const offsetIdx = seenCoordCounts.get(coordKey) || 0;
      seenCoordCounts.set(coordKey, offsetIdx + 1);
      const [bx, by, depth] = project(item.vec);
      if (depth <= .025 || bx < 0 || bx > width || by < 0 || by > height) continue;
      const x = bx + (offsetIdx ? offsetIdx * 9 : 0);
      const y = by - (offsetIdx ? offsetIdx * 7 : 0);
      const meta = lineageMeta[item.lineage_type] || lineageMeta.unknown;
      const isSelected = selectedLineageId === item.export_id;
      if (view.zoom < 2.0 && offsetIdx >= 3 && !isSelected) continue;
      drawLineageMarker(x, y, meta, isSelected, compactMarkers);
      hitLineage.push({ id: item.export_id, x, y, radius: item.isUnknownArea ? 7 : 10 });
    }

    // Draw Folk Tales cultural-heritage markers (amber/violet diamonds, zoom-decluttered at scale)
    if (folkloreEnabled && folkloreItems.length) {
      const lowZoomDeclutter = view.zoom < 1.35 && folkloreItems.length > 30;
      const denseDeclutter = view.zoom < 1.55 && folkloreItems.length > 100;
      const maxPerArea = denseDeclutter ? 1 : 2;
      const renderedPerArea = lowZoomDeclutter || denseDeclutter ? new Map() : null;
      const gridCells = denseDeclutter ? new Set() : null;
      for (const item of folkloreItems) {
        if (!item.vec) continue;
        const active = selectedFolkloreId === item.cluster_id || hoveredFolklore === item.cluster_id;
        if (renderedPerArea && !active) {
          const seen = renderedPerArea.get(item.m49Key) || 0;
          if (seen >= maxPerArea) continue;
          renderedPerArea.set(item.m49Key, seen + 1);
        }
        const [fx, fy, depth] = project(item.vec);
        if (depth <= .025 || fx < 0 || fx > width || fy < 0 || fy > height) continue;
        if (gridCells && !active) {
          const cellKey = `${Math.floor(fx / 16)},${Math.floor(fy / 16)}`;
          if (gridCells.has(cellKey)) continue;
          gridCells.add(cellKey);
        }
        const compactPin = (lowZoomDeclutter || denseDeclutter) && !active;
        const pulsePhase = prefersReducedMotion ? 0.3 : ((animTimeSec * 0.65 + item.seed) % 1);
        drawFolkloreDiamond(fx, fy, active, pulsePhase, compactPin);
        hitFolklore.push({ id: item.cluster_id, x: fx, y: fy, radius: compactPin ? 9 : 12 });
      }
    }

    // Tactical targeting reticle at globe center during boot
    if (bootActive && !prefersReducedMotion) {
      ctx.save();
      const retR = Math.min(radius * 0.36, 92);
      const fadeOut = bootPhase === 3 ? Math.max(0, 1 - (bootElapsedSec - BOOT_PHASE2_END) / (BOOT_TOTAL_END - BOOT_PHASE2_END)) : 1;
      ctx.globalAlpha = 0.68 * fadeOut;
      ctx.translate(cx, cy);
      ctx.rotate(animTimeSec * 0.45);
      ctx.strokeStyle = '#59e9f4';
      ctx.lineWidth = 1.25;
      ctx.setLineDash([12, 10]);
      ctx.beginPath();
      ctx.arc(0, 0, retR, 0, 2 * Math.PI);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.rotate(-animTimeSec * 0.9);
      const br = retR * 0.68;
      ctx.strokeStyle = '#9bf5ff';
      ctx.lineWidth = 1.5;
      for (let q = 0; q < 4; q++) {
        ctx.save();
        ctx.rotate((q * Math.PI) / 2);
        ctx.beginPath();
        ctx.moveTo(br - 10, -br);
        ctx.lineTo(br, -br);
        ctx.lineTo(br, -br + 10);
        ctx.stroke();
        ctx.restore();
      }
      ctx.restore();
    }

    labels.sort((a, b) => Number(b.id === focus.value) - Number(a.id === focus.value));
    const placed = [];
    ctx.font = '600 12px system-ui, sans-serif';
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#05111d';
    ctx.fillStyle = '#f4faff';
    for (const { id, x, y } of labels) {
      const title = data.nodes[id].title;
      const textWidth = Math.min(ctx.measureText(title).width, width - 24);
      const left = Math.max(6, Math.min(x + 10, width - textWidth - 6));
      const baseline = [y - 9, y + 21].find((bottom) => bottom >= 15 && bottom <= height - 55 &&
        placed.every((label) => Math.abs(bottom - label.bottom) >= 16 ||
          left + textWidth < label.left || left > label.right));
      if (baseline === undefined) continue;
      placed.push({ bottom: baseline, left, right: left + textWidth });
      ctx.strokeText(title, left, baseline, textWidth);
      ctx.fillText(title, left, baseline, textWidth);
    }
    if (placed.length >= 0) {
      // Continue animation loop when playing, booting, or during an active fly-to transition
      if ((isPlaying || flyAnim || bootActive) && !prefersReducedMotion && !document.hidden) {
        schedule();
      } else {
        lastFrameMs = 0;
      }
    }
  }

  function schedule() {
    if (!frame) frame = requestAnimationFrame(render);
  }

  function updatePlayToggle() {
    if (!playToggle) return;
    playToggle.setAttribute('aria-pressed', String(isPlaying));
    playToggle.textContent = isPlaying ? 'Pause' : 'Play';
    playToggle.setAttribute('aria-label', isPlaying ? 'Pause globe rotation' : 'Play globe rotation');
  }

  function setPlaying(next) {
    const allowed = Boolean(next) && !prefersReducedMotion;
    if (isPlaying === allowed && playToggle?.getAttribute('aria-pressed') === String(allowed)) return;
    isPlaying = allowed;
    updatePlayToggle();
    if (isPlaying && !document.hidden) {
      lastFrameMs = performance.now();
      schedule();
    } else if (!flyAnim) {
      lastFrameMs = 0;
    }
  }

  function cancelFly() {
    flyAnim = null;
  }

  function flyTo(targetLon, targetLat, targetZoom = view.zoom) {
    const clampedLat = Math.max(-87, Math.min(87, targetLat));
    const wrappedLon = wrapLon(targetLon);
    const clampedZoom = Math.max(.65, Math.min(32, targetZoom));
    if (prefersReducedMotion || document.hidden) {
      cancelFly();
      view.lon = wrappedLon;
      view.lat = clampedLat;
      view.zoom = clampedZoom;
      schedule();
      return;
    }
    const fromVec = sphere([view.lon, view.lat]);
    const toVec = sphere([wrappedLon, clampedLat]);
    const cos = Math.max(-1, Math.min(1, fromVec[0] * toVec[0] + fromVec[1] * toVec[1] + fromVec[2] * toVec[2]));
    const angle = Math.acos(cos);
    if (angle < .002 && Math.abs(view.zoom - clampedZoom) < .01) {
      view.lon = wrappedLon;
      view.lat = clampedLat;
      view.zoom = clampedZoom;
      schedule();
      return;
    }
    flyAnim = {
      fromVec,
      toVec,
      fromZoom: view.zoom,
      toZoom: clampedZoom,
      startMs: performance.now(),
      durationMs: Math.round(520 + Math.min(1, angle / Math.PI) * 630),
    };
    schedule();
  }

  function center(id) {
    if (data.nodes[id]?.position) {
      const [lon, lat] = data.nodes[id].position;
      flyTo(lon, lat, view.zoom);
    }
  }

  function orientToEdge(edge) {
    const a = points[edge.left], b = points[edge.right];
    if (!a || !b) {
      center(a ? edge.left : edge.right);
      return;
    }
    const nextZoom = Math.min(view.zoom, 1.6);
    const middle = a.map((x, i) => x + b[i]);
    if (Math.hypot(...middle) < .01) {
      const [lon, lat] = data.nodes[edge.left].position;
      flyTo(lon, lat, nextZoom);
    } else {
      const [lon, lat] = vecToLonLat(middle);
      flyTo(lon, lat, nextZoom);
    }
  }

  const precisionLabels = {
    site: 'Geocoded site marker', street: 'Interpolated street address marker',
    district: 'Approximate district marker', city: 'Approximate city marker',
  };

  function showEndpoint() {
    endpointDetail.replaceChildren();
    endpointDetail.hidden = !focus.value;
    if (!focus.value) return;
    const node = data.nodes[focus.value];
    if (!node) return;
    const headRow = el('div', '', 'endpoint-detail-head');
    headRow.append(el('h3', node.title));
    const clearBtn = el('button', 'Clear focus', 'endpoint-clear-btn');
    clearBtn.type = 'button';
    clearBtn.addEventListener('click', () => {
      focus.value = '';
      updateFilters();
    });
    headRow.append(clearBtn);
    endpointDetail.append(headRow);
    const badgeRow = el('p', '', 'badge-row');
    badgeRow.append(precisionBadge(node.precision || (node.position ? 'interpolated' : 'list-only')));
    endpointDetail.append(badgeRow, el('p', node.location, 'detail-locations'));
    if (node.address) endpointDetail.append(el('p', node.address));
    if (node.precision) {
      const links = el('p', precisionLabels[node.precision] + ' · ');
      links.append(source(node.locationSource, 'Office source'));
      if (node.coordinateSource) links.append(' · ', source(node.coordinateSource, 'Coordinate source'));
      endpointDetail.append(links);
    }
  }

  function selectEndpoint(id, options = {}) {
    if (!Object.hasOwn(data.nodes, id)) return;
    focus.value = id;
    selectedFolkloreId = '';
    const targetZoom = Math.min(view.zoom, 1.6);
    if (!options.deferCamera) {
      if (options.immediate && data.nodes[id]?.position) {
        cancelFly();
        const [lon, lat] = data.nodes[id].position;
        view.lon = wrapLon(lon);
        view.lat = Math.max(-87, Math.min(87, lat));
        view.zoom = targetZoom;
      } else {
        view.zoom = targetZoom;
        center(id);
      }
    }
    updateFilters({ skipSync: options.skipSync });
    if (!options.silentFocus) focus.focus({ preventScroll: true });
  }

  function showEdge(edge, moveGlobe) {
    selected = edge.id;
    const left = data.nodes[edge.left];
    const right = data.nodes[edge.right];
    const name = el('p');
    name.append(el('strong', left.title + ' → ' + right.title));
    const location = el('p', left.location + ' → ' + right.location, 'detail-locations');
    const precisionRow = el('p', '', 'badge-row');
    precisionRow.append(
      el('span', 'Endpoints: ', 'detail-locations'),
      precisionBadge(left.precision || (left.position ? 'interpolated' : 'list-only')),
      el('span', ' → ', 'detail-locations'),
      precisionBadge(right.precision || (right.position ? 'interpolated' : 'list-only')),
    );
    const label = el('p', edge.label + (edge.effective ? ' · Effective ' + edge.effective : '') +
      (edge.observed ? ' · Recorded ' + edge.observed : ''));
    const locationSources = [left.locationSource, right.locationSource].filter(Boolean);
    const links = el('p');
    links.append(source(edge.source, 'Open relationship source'));
    for (const url of new Set(locationSources)) {
      links.append(' · ', source(url, 'Placement source'));
    }
    detail.replaceChildren(name, precisionRow, label, location, links);
    if (edge.scope) detail.append(el('p', edge.scope, 'detail-locations'));
    if (!mappable(edge)) {
      detail.append(el('p', 'List only. A map position is unavailable for one or both endpoints.', 'detail-locations'));
    }
    const actions = el('div', '', 'endpoint-actions');
    for (const id of [edge.left, edge.right].filter((key) => key !== focus.value)) {
      const button = el('button', 'Explore ' + data.nodes[id].title);
      button.type = 'button';
      button.addEventListener('click', () => selectEndpoint(id));
      actions.append(button);
    }
    detail.append(actions);
    if (edge.kind === 'research') {
      detail.append(el('p', 'This line tracks attribution to a shared source. The research findings remain unappraised.', 'detail-locations'));
    }
    for (const button of indexList.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.edge === selected));
    }
    if (moveGlobe) orientToEdge(edge);
    schedule();
  }

  function showLineageDetail(item, moveGlobe) {
    selectedLineageId = item.export_id;
    const heading = el('p');
    heading.append(el('strong', item.entity_name));
    const badges = el('p', '', 'badge-row');
    badges.append(lineageBadge(item.lineage_type), precisionBadge(item.coordinate_precision));
    const metaParts = [item.country_iso];
    if (item.condition) metaParts.push(formatConditionLabel(item.condition));
    if (item.guideline_year) metaParts.push(String(item.guideline_year));
    const metaLine = el('p', metaParts.join(' · '), 'detail-locations');
    const children = [heading, badges, metaLine];
    if (item.borrowed_from_issuer) {
      children.push(el('p', 'Reference / adapted from: ' + item.borrowed_from_issuer, 'detail-locations'));
    }
    if (item.journal_name) {
      children.push(el('p', 'Journal: ' + item.journal_name, 'detail-locations'));
    }
    children.push(el('p', item.summary));
    if (item.scope_note) children.push(el('p', item.scope_note, 'detail-locations'));
    const links = el('p');
    links.append(source(item.source_url, item.isUnknownArea ? 'Open UNSD M49 source' : 'Open guideline source'));
    if (!item.isUnknownArea) {
      const bridgeLink = el('a', 'Compare vs. US in Guideline Bridge');
      bridgeLink.href = '../bridge/';
      links.append(' · ', bridgeLink);
    }
    children.push(links);
    lineageDetail.replaceChildren(...children);
    for (const button of lineageList.querySelectorAll('button')) {
      button.setAttribute('aria-pressed', String(button.dataset.lineageId === selectedLineageId));
    }
    if (moveGlobe && item.vec) {
      flyTo(item.longitude, item.latitude, Math.min(view.zoom, 1.8));
      return;
    }
    schedule();
  }

  function renderLineageList() {
    lineageList.replaceChildren();
    const slice = lineageMatched.slice(lineagePage * LINEAGE_PAGE_SIZE, (lineagePage + 1) * LINEAGE_PAGE_SIZE);
    for (const item of slice) {
      const li = el('li', '', 'lineage-item ' + item.lineage_type);
      const btn = el('button');
      btn.type = 'button';
      btn.dataset.lineageId = item.export_id;
      btn.setAttribute('aria-pressed', String(item.export_id === selectedLineageId));
      btn.append(el('span', item.entity_name));
      const subParts = [item.country_iso];
      if (item.condition) subParts.push(formatConditionLabel(item.condition));
      subParts.push((lineageMeta[item.lineage_type] || lineageMeta.unknown).label);
      subParts.push(item.coordinate_precision);
      btn.append(el('small', subParts.join(' · ')));
      btn.addEventListener('click', () => showLineageDetail(item, true));
      li.append(btn);
      lineageList.append(li);
    }
    if (!slice.length) {
      lineageList.append(el('li', lineageFailed
        ? 'Guideline provenance data could not be loaded.'
        : 'No provenance records match this filter.'));
    }
    lineagePrev.disabled = lineagePage === 0;
    lineageNext.disabled = (lineagePage + 1) * LINEAGE_PAGE_SIZE >= lineageMatched.length;
  }

  function updateLineageView(options = {}) {
    for (const btn of lineageButtons) {
      btn.setAttribute('aria-pressed', String(btn.dataset.lineage === activeLineage));
    }
    if (!options.skipSync) syncUrlState();
    if (!lineageLoaded) {
      lineageMatched = [];
      renderLineageList();
      schedule();
      return;
    }
    const cond = lineageCondition.value;
    selectedLineageId = '';
    lineagePage = 0;

    if (activeLineage === 'unknown') {
      lineageMatched = buildUnknownEntries(cond);
      lineageStatus.textContent = lineageMatched.length + ' unknown M49 areas'
        + (cond ? ' for ' + (conditionLabels[cond] || cond) : ' (no reviewed provenance record in this snapshot)');
    } else {
      lineageMatched = lineageItems.filter((item) => (
        (!cond || item.condition === cond)
        && (activeLineage === 'all' || item.lineage_type === activeLineage)
      ));
      const mappableCount = lineageMatched.filter((item) => item.vec).length;
      const listOnlyCount = lineageMatched.length - mappableCount;
      const condText = cond ? ' for ' + (conditionLabels[cond] || cond) : ' across 7 conditions';
      const typeText = activeLineage === 'all' ? '' : ' · ' + lineageMeta[activeLineage].label;
      const unknownCount = buildUnknownEntries(cond).length;
      lineageStatus.textContent = lineageMatched.length + ' reviewed provenance records'
        + condText + typeText
        + ' (' + mappableCount + ' mapped, ' + listOnlyCount + ' list-only; '
        + unknownCount + ' M49 areas unknown)';
    }

    lineageDetail.replaceChildren(
      el('p', 'Select a provenance record or marker to inspect its lineage, coordinate precision, and source.')
    );
    renderLineageList();
    schedule();
  }

  function renderList() {
    indexList.replaceChildren();
    const slice = matched.slice(page * PAGE_SIZE, (page + 1) * PAGE_SIZE);
    for (const edge of slice) {
      const item = el('li', '', edge.kind);
      const name = data.nodes[edge.left].title + ' → ' + data.nodes[edge.right].title;
      const button = el('button', name);
      button.type = 'button';
      button.dataset.edge = edge.id;
      button.setAttribute('aria-pressed', String(edge.id === selected));
      button.append(el('small', edge.label + (mappable(edge) ? '' : ' · List only')));
      button.addEventListener('click', () => showEdge(edge, true));
      item.append(button);
      indexList.append(item);
    }
    if (!slice.length) indexList.append(el('li', 'No mapped connections match these filters.'));
    indexList.scrollTop = 0;
    previous.disabled = page === 0;
    next.disabled = (page + 1) * PAGE_SIZE >= matched.length;
  }

  function zoomEdgeCap(baseCap, zoomLevel) {
    if (zoomLevel >= 4.5) return Infinity;
    if (zoomLevel <= 1.15) return baseCap;
    return Math.round(baseCap * Math.pow(zoomLevel / 1.1, 1.85));
  }

  function declutterZoomBucket(zoomLevel) {
    if (zoomLevel <= 1.15) return 0;
    if (zoomLevel >= 4.5) return 100;
    return Math.round(zoomLevel * 4);
  }

  function edgeDepthScore(edge) {
    const yaw = view.lon * RAD;
    const pitch = view.lat * RAD;
    const sy = Math.sin(yaw), cyaw = Math.cos(yaw), sp = Math.sin(pitch), cp = Math.cos(pitch);
    const depthOf = (v) => {
      const rotatedDepth = sy * v[0] + cyaw * v[2];
      return sp * v[1] + cp * rotatedDepth;
    };
    const dl = points[edge.left] ? depthOf(points[edge.left]) : -1;
    const dr = points[edge.right] ? depthOf(points[edge.right]) : -1;
    return Math.max(dl, dr);
  }

  function edgePriority(edge) {
    const kindWeight = edge.kind === 'authority' ? 3 : edge.kind === 'office' ? 2 : edge.kind === 'organization' ? 2 : 1;
    const leftSite = data.nodes[edge.left]?.precision === 'site' || data.nodes[edge.left]?.precision === 'street' ? 1 : 0;
    const rightSite = data.nodes[edge.right]?.precision === 'site' || data.nodes[edge.right]?.precision === 'street' ? 1 : 0;
    return kindWeight + leftSite + rightSite;
  }

  function computeDrawnEdges(mapped) {
    const useFrontFilter = view.zoom > 1.15 && !focus.value;
    return Object.entries(layers).flatMap(([kind, layer]) => {
      const group = mapped.filter((edge) => edge.kind === kind);
      const cap = zoomEdgeCap(layer.cap, view.zoom);
      if (focus.value || group.length <= cap) return group;
      if (!useFrontFilter) {
        return Array.from({ length: cap }, (_, i) => group[Math.floor(i * group.length / cap)]);
      }
      const inView = [];
      const behind = [];
      for (const edge of group) {
        const score = edgeDepthScore(edge);
        if (score > .02) inView.push({ edge, score, prio: edgePriority(edge) });
        else behind.push(edge);
      }
      inView.sort((a, b) => (b.prio - a.prio) || (b.score - a.score));
      const picked = inView.slice(0, cap).map((entry) => entry.edge);
      if (picked.length < cap && behind.length) {
        const remaining = cap - picked.length;
        for (let i = 0; i < Math.min(remaining, behind.length); i++) {
          picked.push(behind[Math.floor(i * behind.length / remaining)]);
        }
      }
      return picked;
    });
  }

  function updateGlobeCount() {
    get('globe-count').textContent = mappableCount + ' mappable · ' +
      (matched.length - mappableCount) + ' list only' +
      (mappableCount > drawn.length
        ? ' · ' + drawn.length + ' shown at ' + view.zoom.toFixed(1) + '× zoom'
        : '');
  }

  function refreshDrawnEdges(force = false) {
    const bucket = declutterZoomBucket(view.zoom);
    if (!force && bucket === lastDeclutterZoomBucket) return;
    lastDeclutterZoomBucket = bucket;
    const mapped = matched.filter(mappable);
    mappableCount = mapped.length;
    drawn = computeDrawnEdges(mapped);
    updateGlobeCount();
  }

  function updateLayerChips() {
    for (const [key, btn] of layerChipButtons) {
      btn.setAttribute('aria-pressed', String(activeLayers.has(key)));
    }
    if (layersAllBtn) {
      const allActive = allLayerKeys.every((key) => activeLayers.has(key));
      layersAllBtn.disabled = allActive;
      layersAllBtn.setAttribute('aria-pressed', String(allActive));
    }
  }

  function toggleLayer(key) {
    if (!allLayerKeys.includes(key)) return;
    if (activeLayers.has(key)) activeLayers.delete(key);
    else activeLayers.add(key);
    updateLayerChips();
    updateFilters();
  }

  function updateFolkloreToggle() {
    if (!folkloreToggle) return;
    folkloreToggle.setAttribute('aria-pressed', String(folkloreEnabled));
  }

  function selectFolkloreCluster(clusterId, options = {}) {
    const cluster = folkloreItems.find((item) => item.cluster_id === clusterId);
    if (!cluster) return;
    folkloreEnabled = true;
    updateFolkloreToggle();
    focus.value = '';
    selected = '';
    selectedFolkloreId = cluster.cluster_id;
    updateFilters({ skipSync: options.skipSync });
    if (!options.deferCamera && cluster.lon !== undefined && cluster.lat !== undefined) {
      const targetZoom = Math.max(view.zoom, 1.45);
      if (options.immediate) {
        cancelFly();
        view.lon = wrapLon(cluster.lon);
        view.lat = Math.max(-87, Math.min(87, cluster.lat));
        view.zoom = Math.min(targetZoom, 2.2);
      } else {
        flyTo(cluster.lon, cluster.lat, Math.min(targetZoom, 2.2));
      }
    }
    renderAgencyHud();
    if (!options.skipSync) syncUrlState();
    schedule();
  }

  function readUrlState() {
    const params = new URLSearchParams(location.search);
    const result = {};
    const rawFocus = params.get('focus');
    if (rawFocus && Object.hasOwn(data.nodes, rawFocus)) result.focus = rawFocus;
    const rawLayers = params.get('layers');
    if (rawLayers !== null) {
      const tokens = rawLayers.split(',').map((s) => s.trim());
      if (tokens.includes('folklore')) result.folklore = true;
      const parsed = tokens.filter((k) => allLayerKeys.includes(k));
      if (parsed.length) result.layers = new Set(parsed);
    }
    const rawSingleLayer = params.get('layer');
    if (rawSingleLayer === 'folklore') result.folklore = true;
    const rawFolklore = params.get('folklore');
    if (rawFolklore && FOLKLORE_CLUSTER_ID_RE.test(rawFolklore)) {
      result.folkloreCluster = rawFolklore;
      result.folklore = true;
    }
    const rawLineage = params.get('lineage');
    if (rawLineage && (rawLineage === 'all' || allowedLineageTypes.has(rawLineage))) {
      result.lineage = rawLineage;
    }
    const rawCond = params.get('condition');
    if (rawCond && Object.hasOwn(conditionLabels, rawCond)) {
      result.condition = rawCond;
    }
    const rawBoot = params.get('boot');
    if (rawBoot === '0' || rawBoot === '1') result.boot = rawBoot;
    return result;
  }

  function syncUrlState() {
    if (!isHttpOrigin) return;
    try {
      const params = new URLSearchParams(location.search);
      if (focus.value) params.set('focus', focus.value);
      else params.delete('focus');
      const allActive = allLayerKeys.every((k) => activeLayers.has(k));
      if (allActive) params.delete('layers');
      else params.set('layers', [...activeLayers].join(','));
      if (activeLineage && activeLineage !== 'all') params.set('lineage', activeLineage);
      else params.delete('lineage');
      if (lineageCondition.value) params.set('condition', lineageCondition.value);
      else params.delete('condition');
      if (selectedFolkloreId) params.set('folklore', selectedFolkloreId);
      else params.delete('folklore');
      if (params.get('layer') === 'folklore' && !folkloreEnabled) params.delete('layer');
      const qs = params.toString();
      const nextUrl = location.pathname + (qs ? '?' + qs : '') + location.hash;
      if (nextUrl !== location.pathname + location.search + location.hash) {
        history.replaceState(null, '', nextUrl);
      }
    } catch {
      // Ignore History API restrictions (e.g. file:// origins)
    }
  }

  function applyUrlState(state, options = {}) {
    if (state.layers) {
      activeLayers.clear();
      for (const k of state.layers) activeLayers.add(k);
    } else {
      activeLayers.clear();
      for (const k of allLayerKeys) activeLayers.add(k);
    }
    if (state.folklore) {
      folkloreEnabled = true;
      updateFolkloreToggle();
    }
    updateLayerChips();
    activeLineage = state.lineage || 'all';
    lineageCondition.value = state.condition || '';
    if (state.focus && Object.hasOwn(data.nodes, state.focus)) {
      const pos = data.nodes[state.focus]?.position;
      if (pos) bootTarget = { lon: pos[0], lat: pos[1], zoom: 1.6 };
      selectEndpoint(state.focus, {
        immediate: !options.deferCamera,
        deferCamera: options.deferCamera,
        skipSync: true,
        silentFocus: true,
      });
    } else {
      focus.value = '';
      updateFilters({ skipSync: true });
    }
    if (state.folkloreCluster) {
      pendingFolkloreParam = state.folkloreCluster;
      if (folkloreLoaded) {
        const match = folkloreItems.find((it) => it.cluster_id === state.folkloreCluster);
        if (match && match.lon !== undefined && match.lat !== undefined) {
          bootTarget = { lon: match.lon, lat: match.lat, zoom: 1.85 };
        }
        selectFolkloreCluster(state.folkloreCluster, {
          immediate: !options.deferCamera,
          deferCamera: options.deferCamera,
          skipSync: true,
        });
      } else {
        const mappedM49 = Object.hasOwn(FOLKLORE_CLUSTER_M49, state.folkloreCluster)
          ? FOLKLORE_CLUSTER_M49[state.folkloreCluster]
          : '';
        const areaNode = mappedM49 ? data.nodes[mappedM49] : null;
        if (areaNode?.position && !bootTarget) {
          bootTarget = { lon: areaNode.position[0], lat: areaNode.position[1], zoom: 1.85 };
        }
      }
    }
    updateLineageView({ skipSync: true });
  }

  function updateFilters(options = {}) {
    selected = '';
    hovered = '';
    page = 0;
    matched = data.edges.filter((edge) => activeLayers.has(edge.kind) &&
      (!focus.value || edge.left === focus.value || edge.right === focus.value));
    if (focus.value) {
      const rank = (edge) => edge.kind === 'organization' && edge.left === focus.value ? 0
        : ['organization', 'office', 'authority'].includes(edge.kind) ? 1 : 2;
      matched.sort((a, b) => rank(a) - rank(b));
    } else {
      matched.sort((a, b) => Number(Boolean(mappable(b))) - Number(Boolean(mappable(a))));
    }
    refreshDrawnEdges(true);
    showEndpoint();
    renderAgencyHud();
    detail.replaceChildren(el('p', 'Select a connection to see its source.'));
    renderList();
    if (!options.skipSync) syncUrlState();
    schedule();
  }

  function canvasCoords(event) {
    const rect = canvas.getBoundingClientRect();
    return [event.clientX - rect.left, event.clientY - rect.top];
  }

  function nearest(x, y) {
    let best = 64;
    let id = '';
    for (const line of hitLines) {
      for (const [a, b] of line.segments) {
        const dx = b[0] - a[0], dy = b[1] - a[1];
        const span = dx * dx + dy * dy;
        const t = span ? Math.max(0, Math.min(1, ((x - a[0]) * dx + (y - a[1]) * dy) / span)) : 0;
        const distance = (x - a[0] - t * dx) ** 2 + (y - a[1] - t * dy) ** 2;
        if (distance < best) {
          best = distance;
          id = line.id;
        }
      }
    }
    return id;
  }

  function nearbyNode(x, y) {
    let best = null;
    let bestScore = Infinity;
    for (const node of hitNodes) {
      const dist = Math.hypot(node.x - x, node.y - y);
      if (dist <= node.radius) {
        const score = node.hub ? dist - 2 : dist;
        if (score < bestScore) {
          bestScore = score;
          best = node;
        }
      }
    }
    return best;
  }

  function nearbyLineage(x, y) {
    return hitLineage.find((marker) => Math.hypot(marker.x - x, marker.y - y) < marker.radius);
  }

  function nearbyFolklore(x, y) {
    if (!folkloreEnabled) return null;
    return hitFolklore.find((marker) => Math.hypot(marker.x - x, marker.y - y) <= marker.radius) || null;
  }

  function zoom(scale) {
    cancelFly();
    view.zoom = Math.max(.65, Math.min(32, view.zoom * scale));
    refreshDrawnEdges(false);
    schedule();
  }

  function reset() {
    flyTo(initial.lon, initial.lat, initial.zoom);
  }

  for (const [key, layer] of Object.entries(layers)) {
    const chip = el('span', '', 'legend-item ' + key);
    const swatch = el('span', '', 'legend-swatch');
    swatch.setAttribute('aria-hidden', 'true');
    chip.append(swatch, layer.name);
    get('globe-legend').append(chip);
  }

  if (layerGroup) {
    for (const key of allLayerKeys) {
      const meta = layerChipMeta[key];
      const btn = el('button', '', 'layer-chip ' + key);
      btn.type = 'button';
      btn.dataset.layer = key;
      btn.setAttribute('aria-pressed', 'true');
      const swatch = el('span', '', 'legend-swatch');
      swatch.setAttribute('aria-hidden', 'true');
      btn.append(swatch, el('span', meta.name, 'layer-chip-label'));
      btn.addEventListener('click', () => toggleLayer(key));
      layerGroup.append(btn);
      layerChipButtons.set(key, btn);
    }
  }
  if (layersAllBtn) {
    layersAllBtn.addEventListener('click', () => {
      activeLayers.clear();
      for (const k of allLayerKeys) activeLayers.add(k);
      updateLayerChips();
      updateFilters();
    });
  }

  const options = Object.entries(data.nodes).sort((a, b) => a[1].title.localeCompare(b[1].title));
  for (const [key, node] of options) focus.add(new Option(node.title, key));
  focus.addEventListener('change', () => {
    if (focus.value) {
      view.zoom = Math.min(view.zoom, 1.6);
      center(focus.value);
    }
    updateFilters();
  });
  window.addEventListener('popstate', () => {
    applyUrlState(readUrlState());
  });
  previous.addEventListener('click', () => { page -= 1; renderList(); if (previous.disabled) next.focus(); });
  next.addEventListener('click', () => { page += 1; renderList(); if (next.disabled) previous.focus(); });
  lineagePrev.addEventListener('click', () => {
    lineagePage -= 1;
    renderLineageList();
    if (lineagePrev.disabled) lineageNext.focus();
  });
  lineageNext.addEventListener('click', () => {
    lineagePage += 1;
    renderLineageList();
    if (lineageNext.disabled) lineagePrev.focus();
  });
  for (const btn of lineageButtons) {
    btn.addEventListener('click', () => {
      activeLineage = btn.dataset.lineage || 'all';
      updateLineageView();
    });
  }
  lineageCondition.addEventListener('change', updateLineageView);
  get('globe-zoom-in').addEventListener('click', () => zoom(1.23));
  get('globe-zoom-out').addEventListener('click', () => zoom(1 / 1.23));
  get('globe-reset').addEventListener('click', reset);
  if (bootSkipBtn) {
    bootSkipBtn.addEventListener('click', () => skipBoot({ immediate: false }));
  }
  if (replayBootBtn) {
    replayBootBtn.addEventListener('click', () => startBoot());
  }
  if (folkloreToggle) {
    updateFolkloreToggle();
    folkloreToggle.addEventListener('click', () => {
      folkloreEnabled = !folkloreEnabled;
      if (!folkloreEnabled) {
        selectedFolkloreId = '';
        hoveredFolklore = '';
      }
      updateFolkloreToggle();
      renderAgencyHud();
      syncUrlState();
      schedule();
    });
  }
  document.addEventListener('keydown', (event) => {
    if (event.key !== 'Escape') return;
    if (bootActive) {
      skipBoot({ immediate: false });
      event.preventDefault();
      return;
    }
    if (selectedFolkloreId) {
      selectedFolkloreId = '';
      renderAgencyHud();
      schedule();
    }
  });
  if (playToggle) {
    updatePlayToggle();
    playToggle.addEventListener('click', () => {
      if (prefersReducedMotion) {
        setPlaying(false);
        return;
      }
      setPlaying(!isPlaying);
    });
  }
  if (motionQuery?.addEventListener) {
    motionQuery.addEventListener('change', (event) => {
      prefersReducedMotion = Boolean(event.matches);
      if (prefersReducedMotion) {
        cancelFly();
        setPlaying(false);
      } else {
        updatePlayToggle();
      }
    });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
      lastFrameMs = 0;
    } else if (isPlaying && !prefersReducedMotion) {
      lastFrameMs = performance.now();
      schedule();
    }
  });
  canvas.addEventListener('focus', () => {
    if (isPlaying) setPlaying(false);
  });
  canvas.addEventListener('keydown', (event) => {
    if (['+', '='].includes(event.key)) { cancelFly(); setPlaying(false); zoom(1.23); }
    else if (event.key === '-') { cancelFly(); setPlaying(false); zoom(1 / 1.23); }
    else if (event.key === 'ArrowLeft') { cancelFly(); setPlaying(false); view.lon = wrapLon(view.lon - 10); }
    else if (event.key === 'ArrowRight') { cancelFly(); setPlaying(false); view.lon = wrapLon(view.lon + 10); }
    else if (event.key === 'ArrowUp') { cancelFly(); setPlaying(false); view.lat = Math.min(87, view.lat + 10); }
    else if (event.key === 'ArrowDown') { cancelFly(); setPlaying(false); view.lat = Math.max(-87, view.lat - 10); }
    else if (event.key === 'Home') reset();
    else return;
    event.preventDefault();
    schedule();
  });
  canvas.addEventListener('wheel', (event) => {
    if (document.activeElement !== canvas) return;
    event.preventDefault();
    setPlaying(false);
    zoom(Math.exp(-event.deltaY * .0012));
  }, { passive: false });
  canvas.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    cancelFly();
    if (!pointers.size) dragged = false;
    pointers.set(event.pointerId, [event.clientX, event.clientY, event.clientX, event.clientY]);
    try {
      canvas.setPointerCapture(event.pointerId);
    } catch {
      // Ignore synthetic pointer events without an active OS pointer ID
    }
    canvas.focus({ preventScroll: true });
  });
  canvas.addEventListener('pointermove', (event) => {
    const point = pointers.get(event.pointerId);
    if (!point) {
      const [lx, ly] = canvasCoords(event);
      const folkHit = nearbyFolklore(lx, ly);
      const lineageHit = activeLayers.has('lineage') ? nearbyLineage(lx, ly) : null;
      const nodeHit = nearbyNode(lx, ly);
      const id = nearest(lx, ly);
      const hasHit = Boolean(folkHit || lineageHit || nodeHit || id);
      canvas.style.cursor = hasHit ? 'pointer' : 'grab';
      const nextHoverNode = nodeHit ? nodeHit.id : '';
      const nextHoverFolk = folkHit ? folkHit.id : '';
      if (hovered !== id || hoveredNode !== nextHoverNode || hoveredFolklore !== nextHoverFolk) {
        hovered = id;
        hoveredNode = nextHoverNode;
        hoveredFolklore = nextHoverFolk;
        renderAgencyHud();
        schedule();
      }
      return;
    }
    const x = event.clientX, y = event.clientY;
    if (pointers.size >= 2) {
      if (bootActive) skipBoot({ preserveView: true });
      setPlaying(false);
      const other = [...pointers].find(([id]) => id !== event.pointerId)[1];
      const before = Math.hypot(point[0] - other[0], point[1] - other[1]);
      const after = Math.hypot(x - other[0], y - other[1]);
      if (before > 5 && after > 5) zoom(after / before);
      dragged = true;
    } else {
      if (Math.hypot(x - point[2], y - point[3]) > 5) {
        dragged = true;
        if (bootActive) skipBoot({ preserveView: true });
        setPlaying(false);
      }
      if (dragged) {
        view.lon = wrapLon(view.lon - (x - point[0]) * .43 / view.zoom);
        view.lat = Math.max(-87, Math.min(87, view.lat + (y - point[1]) * .43 / view.zoom));
      }
    }
    point[0] = x;
    point[1] = y;
    schedule();
  });
  canvas.addEventListener('pointerup', (event) => {
    const held = pointers.delete(event.pointerId);
    if (held && !dragged && !pointers.size) {
      if (bootActive) skipBoot({ preserveView: true });
      const [lx, ly] = canvasCoords(event);
      const folkHit = nearbyFolklore(lx, ly);
      if (folkHit) {
        selectFolkloreCluster(folkHit.id);
        return;
      }
      const nodeHit = nearbyNode(lx, ly);
      if (nodeHit?.hub) {
        selectEndpoint(nodeHit.id);
        return;
      }
      const lineageHit = activeLayers.has('lineage') ? nearbyLineage(lx, ly) : null;
      if (lineageHit) {
        const item = lineageMatched.find((entry) => entry.export_id === lineageHit.id);
        if (item) {
          showLineageDetail(item, true);
          return;
        }
      }
      if (nodeHit) {
        selectEndpoint(nodeHit.id);
        return;
      }
      const id = nearest(lx, ly);
      const edge = matched.find((item) => item.id === id);
      if (edge) showEdge(edge, false);
    }
  });
  canvas.addEventListener('pointercancel', (event) => pointers.delete(event.pointerId));
  canvas.addEventListener('lostpointercapture', (event) => pointers.delete(event.pointerId));
  canvas.addEventListener('pointerleave', () => {
    hovered = '';
    hoveredNode = '';
    hoveredFolklore = '';
    canvas.style.cursor = '';
    renderAgencyHud();
    schedule();
  });
  globalThis.AtlasGlobeState = () => ({
    lon: view.lon,
    lat: view.lat,
    zoom: view.zoom,
    playing: isPlaying,
    reducedMotion: prefersReducedMotion,
    transitioning: Boolean(flyAnim),
    lineageArcCount: lineageArcs.length,
    drawnLineageArcCount: lastDrawnLineageArcCount,
    activeLayers: [...activeLayers],
    activeLineage,
    lineageCondition: lineageCondition.value,
    focus: focus.value,
    drawnEdgeCount: drawn.length,
    matchedEdgeCount: matched.length,
    mappableEdgeCount: mappableCount,
    selectedEdge: selected,
    nodeHitCount: hitNodes.length,
    rafTicks,
    bootPhase,
    bootComplete,
    folkloreEnabled,
    folkloreCount: folkloreItems.length,
  });

  new ResizeObserver(schedule).observe(canvas);
  const initialUrlState = readUrlState();
  const shouldPlayBoot = !prefersReducedMotion && initialUrlState.boot !== '0';
  applyUrlState(initialUrlState, { deferCamera: shouldPlayBoot });
  if (shouldPlayBoot) {
    startBoot();
  } else {
    skipBoot({ immediate: true, preserveView: true });
  }

  if (isHttpOrigin) {
    fetch('../data/atlas-lineage.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((payload) => {
        if (!payload || payload.approval_status !== 'APPROVED_SCOPED' || !Array.isArray(payload.items)) {
          throw new Error('Invalid or unapproved lineage bundle');
        }
        lineageItems = payload.items.filter(validateLineageItem).map((item) => {
          const area = areasByIso.get(item.country_iso);
          const hasPos = typeof item.latitude === 'number' && typeof item.longitude === 'number';
          return {
            ...item,
            area_code: area ? area.code : '',
            vec: hasPos ? sphere([item.longitude, item.latitude]) : null,
          };
        });
        lineageArcs = buildLineageArcs(lineageItems);
        lineageLoaded = true;
        updateBootHud();
        updateLineageView({ skipSync: true });
      })
      .catch(() => {
        lineageFailed = true;
        lineageStatus.textContent = 'Guideline provenance overlay unavailable; institutional globe remains active.';
        renderLineageList();
      });

    fetch('../data/folklore-clusters.json', { cache: 'no-store' })
      .then((res) => {
        if (!res.ok) throw new Error('HTTP ' + res.status);
        return res.json();
      })
      .then((payload) => {
        if (!payload || payload.pillar !== 'folklore' || payload.approval_status !== 'APPROVED_SCOPED' || !Array.isArray(payload.items)) {
          throw new Error('Invalid or unapproved folklore bundle');
        }
        const pinCounts = new Map();
        folkloreByAreaCode.clear();
        folkloreItems = payload.items.filter(validateFolkloreItem).map((item) => {
          const m49Key = resolveFolkloreM49(item);
          const areaCode = m49Key.slice(4);
          const node = data.nodes[m49Key];
          const count = pinCounts.get(m49Key) || 0;
          pinCounts.set(m49Key, count + 1);
          const offsetAngle = count * 2.39996;
          const offsetDeg = count ? 1.15 + 0.55 * Math.sqrt(count) : 0;
          const baseLon = Array.isArray(node?.position) ? node.position[0] : undefined;
          const baseLat = Array.isArray(node?.position) ? node.position[1] : undefined;
          const lon = baseLon !== undefined ? wrapLon(baseLon + Math.cos(offsetAngle) * offsetDeg) : undefined;
          const lat = baseLat !== undefined ? Math.max(-85, Math.min(85, baseLat + Math.sin(offsetAngle) * offsetDeg)) : undefined;
          const enriched = {
            ...item,
            m49Key,
            areaCode,
            areaIndex: count,
            lon,
            lat,
            vec: lon !== undefined && lat !== undefined ? sphere([lon, lat]) : null,
            seed: edgePhaseSeed(item.cluster_id),
          };
          if (!folkloreByAreaCode.has(areaCode)) folkloreByAreaCode.set(areaCode, []);
          folkloreByAreaCode.get(areaCode).push(enriched);
          return enriched;
        });
        folkloreLoaded = true;
        updateBootHud();
        if (pendingFolkloreParam) {
          const target = folkloreItems.find((it) => it.cluster_id === pendingFolkloreParam);
          if (target) {
            if (target.lon !== undefined && target.lat !== undefined) {
              bootTarget = { lon: target.lon, lat: target.lat, zoom: 1.85 };
            }
            selectFolkloreCluster(target.cluster_id, {
              immediate: !bootActive,
              deferCamera: bootActive,
              skipSync: true,
            });
          }
        } else {
          renderAgencyHud();
        }
        schedule();
      })
      .catch(() => {
        folkloreLoaded = false;
      });
  } else {
    lineageStatus.textContent = 'Open over HTTP(S) to load the optional guideline provenance overlay.';
    renderLineageList();
  }
})();
