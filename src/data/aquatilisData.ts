export const IMAGES = {
  heroJelly: '/src/assets/images/hero_moon_jelly_1795890587730.jpg',
  closingAbyss: '/src/assets/images/closing_abyss_jellyfish_1795890590114.jpg',
  vampireSquid: '/src/assets/images/fauna_vampire_squid_1795891309566.jpg',
  anglerfish: '/src/assets/images/fauna_anglerfish_1795891309640.jpg',
  giantIsopod: '/src/assets/images/fauna_giant_isopod_1795891309750.jpg',
  siphonophore: '/src/assets/images/fauna_siphonophore_1795891311463.jpg',
  seaAngel: '/src/assets/images/fauna_sea_angel_1795891310738.jpg',
  frilledShark: '/src/assets/images/fauna_frilled_shark_1795891311962.jpg',
} as const;

export type FaunaGroup =
  | 'Cephalopods & Fish'
  | 'Crustaceans & Siphonophores'
  | 'Sea Angels'
  | 'Deep-Water Sharks';

export interface Creature {
  id: string;
  index: string;
  scientificName: string;
  commonName: string;
  phylum: string;
  classOrder: string;
  habitat: string;
  depthRange: string;
  depthMinMeters?: number;
  depthMaxMeters: number;
  bellDiameter: string;
  bioluminescence: string;
  shortDescription: string;
  detailedNotes: string[];
  image: string;
  imageFocusClass?: string;
  gridSpanClass: string;
  aspectClass: string;
  category: FaunaGroup;
  faunaGroup: FaunaGroup;
  coordinates: string;
  specimenCode: string;
}

export const DEEP_SEA_FAUNA: Creature[] = [
  {
    id: 'vampyroteuthis-infernalis',
    index: '01',
    scientificName: 'Vampyroteuthis infernalis',
    commonName: 'Vampire Squid',
    phylum: 'Mollusca',
    classOrder: 'Cephalopoda · Vampyromorphida',
    habitat: 'Oxygen minimum zone · Bathypelagic',
    depthRange: '600 – 1,200 m (to 3,000 m)',
    depthMinMeters: 600,
    depthMaxMeters: 3000,
    bellDiameter: 'Mantle up to 30 cm (total arm span ~45 cm)',
    bioluminescence: '460 nm photophore flashes & luminous mucus cloud',
    shortDescription:
      'A phylogenetic relic cephalopod thriving in oxygen-starved midwater strata, harvesting drifting marine snow with two retractile sensory filaments.',
    detailedNotes: [
      'Despite its name, Vampyroteuthis infernalis is neither a predator nor a true squid; it occupies its own ancient order bridging octopuses and decapod squids. Its hemocyanin-rich blue blood binds oxygen efficiently at dissolved concentrations below 5% saturation.',
      'Instead of ejecting dark ink in lightless depths, startled individuals expel clouds of glowing bioluminescent mucus particles from arm-tip photophores while drawing their webbed cloak arms inward into a defensive pineapple posture.',
    ],
    image: IMAGES.vampireSquid,
    gridSpanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    category: 'Cephalopods & Fish',
    faunaGroup: 'Cephalopods & Fish',
    coordinates: '36°41\'N · 122°24\'W',
    specimenCode: 'AQ-FAUNA-01',
  },
  {
    id: 'melanocetus-johnsonii',
    index: '02',
    scientificName: 'Melanocetus johnsonii',
    commonName: 'Humpback Blackdevil Anglerfish',
    phylum: 'Chordata',
    classOrder: 'Actinopterygii · Lophiiformes',
    habitat: 'Mesopelagic & bathypelagic open basin',
    depthRange: '1,000 – 2,000 m',
    depthMinMeters: 1000,
    depthMaxMeters: 2000,
    bellDiameter: 'Females up to 18 cm (dwarf males < 3 cm)',
    bioluminescence: 'Symbiotic Aliivibrio bacterial esca lure (480 nm)',
    shortDescription:
      'An ambush predator of the midnight zone deploying a modified dorsal spine tipped with symbiotic luminous bacteria to attract prey across pitch darkness.',
    detailedNotes: [
      'Photographed in situ during Monterey Canyon ROV transect 014, female Melanocetus johnsonii possess an ultra-black dermal layer that absorbs over 99.5% of ambient bioluminescent photons, preventing reflection from their own esca.',
      'Their distensible stomach and inward-curving translucent teeth enable them to swallow prey nearly twice their own body length in an environment where encounters may be separated by weeks.',
    ],
    image: IMAGES.anglerfish,
    gridSpanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    category: 'Cephalopods & Fish',
    faunaGroup: 'Cephalopods & Fish',
    coordinates: '36°44\'N · 122°16\'W',
    specimenCode: 'AQ-FAUNA-02',
  },
  {
    id: 'bathynomus-giganteus',
    index: '03',
    scientificName: 'Bathynomus giganteus',
    commonName: 'Giant Deep-Sea Isopod',
    phylum: 'Arthropoda',
    classOrder: 'Malacostraca · Isopoda',
    habitat: 'Cold continental slopes & abyssal mud plains',
    depthRange: '310 – 2,140 m',
    depthMinMeters: 310,
    depthMaxMeters: 2140,
    bellDiameter: 'Length 19 – 36 cm (records to 50 cm)',
    bioluminescence: 'Non-bioluminescent; reflective tapetum compound eyes',
    shortDescription:
      'An armored benthic crustacean exemplifying deep-sea gigantism, capable of surviving years between opportunistic scavenging meals.',
    detailedNotes: [
      'Bathynomus giganteus patrols the cold benthic boundary of the western Atlantic and Gulf basins beneath seven overlapping calcified thoracic tergites. When threatened, it curls completely into an impenetrable sphere.',
      'Its extreme metabolic conservation allows a single whale-fall or fish-carcass feeding event to sustain an individual for more than four years without additional food intake.',
    ],
    image: IMAGES.giantIsopod,
    gridSpanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    category: 'Crustaceans & Siphonophores',
    faunaGroup: 'Crustaceans & Siphonophores',
    coordinates: '25°14\'N · 084°39\'W',
    specimenCode: 'AQ-FAUNA-03',
  },
  {
    id: 'marrus-orthocanna',
    index: '04',
    scientificName: 'Marrus orthocanna',
    commonName: 'Arctic Rocket Siphonophore',
    phylum: 'Cnidaria',
    classOrder: 'Hydrozoa · Siphonophorae',
    habitat: 'Arctic & sub-Arctic mesopelagic zone',
    depthRange: '300 – 2,000 m',
    depthMinMeters: 300,
    depthMaxMeters: 2000,
    bellDiameter: 'Colony length 1.5 – 3 m (stem & tentilla)',
    bioluminescence: 'Blue-cyan nectophore luminescence on disturbance',
    shortDescription:
      'A multi-zooid colonial superorganism propelled in synchronized formation by crystalline twin-row swimming bells trailing a vibrant orange central stem.',
    detailedNotes: [
      'Rather than a single individual, Marrus orthocanna is an integrated colony of genetically identical yet morphologically specialized zooids—swimming nectophores at the bow and feeding gastrozooids arrayed along the central stem.',
      'Its bright carotenoid-pigmented digestive tract stays nearly invisible under red-depleted abyssal light while masking ingested bioluminescent crustaceans.',
    ],
    image: IMAGES.siphonophore,
    gridSpanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    category: 'Crustaceans & Siphonophores',
    faunaGroup: 'Crustaceans & Siphonophores',
    coordinates: '71°08\'N · 006°42\'W',
    specimenCode: 'AQ-FAUNA-04',
  },
  {
    id: 'clione-limacina',
    index: '05',
    scientificName: 'Clione limacina',
    commonName: 'Pelagic Sea Angel',
    phylum: 'Mollusca',
    classOrder: 'Gastropoda · Pteropoda',
    habitat: 'Cold epipelagic to mesopelagic water columns',
    depthRange: '0 – 500 m',
    depthMinMeters: 0,
    depthMaxMeters: 500,
    bellDiameter: '1.2 – 7.0 cm',
    bioluminescence: 'Non-bioluminescent; high-translucency tissue',
    shortDescription:
      'A shell-less pelagic sea slug that beats wing-like parapodia in figure-eight strokes through sub-zero currents while hunting shelled pteropods.',
    detailedNotes: [
      'Despite its serene silhouette, Clione limacina is a specialized carnivore equipped with six concealed buccal cones tipped with hooked tentacles that evert in milliseconds upon encountering Limacina sea butterflies.',
      'Rich lipid droplets stored within its translucent body cavity provide buoyancy and sustain reproductive cycles through polar winters.',
    ],
    image: IMAGES.seaAngel,
    gridSpanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    category: 'Sea Angels',
    faunaGroup: 'Sea Angels',
    coordinates: '66°19\'N · 033°14\'E',
    specimenCode: 'AQ-FAUNA-05',
  },
  {
    id: 'chlamydoselachus-anguineus',
    index: '06',
    scientificName: 'Chlamydoselachus anguineus',
    commonName: 'Frilled Shark',
    phylum: 'Chordata',
    classOrder: 'Chondrichthyes · Hexanchiformes',
    habitat: 'Outer continental slopes & seamount flanks',
    depthRange: '120 – 1,570 m',
    depthMinMeters: 120,
    depthMaxMeters: 1570,
    bellDiameter: 'Length 1.3 – 2.0 m',
    bioluminescence: 'Non-bioluminescent; reflective emerald tapetum lucidum',
    shortDescription:
      'An archaic serpentine shark retaining six frilled gill slits and 300 trident-shaped teeth, cruising effortlessly near deep rocky slopes.',
    detailedNotes: [
      'Often regarded as a living evolutionary conservative lineage dating back to the Late Cretaceous, Chlamydoselachus anguineus maintains neutral buoyancy via an oil-rich liver and glides with minimal fin oscillation.',
      'Its jaws house twenty-five rows of needle-sharp three-cusped teeth adapted to snagging agile midwater cephalopods before swallowing them whole.',
    ],
    image: IMAGES.frilledShark,
    gridSpanClass: 'lg:col-span-4',
    aspectClass: 'aspect-[4/3]',
    category: 'Deep-Water Sharks',
    faunaGroup: 'Deep-Water Sharks',
    coordinates: '34°58\'N · 138°41\'E',
    specimenCode: 'AQ-FAUNA-06',
  },
];

export interface ExpeditionStage {
  id: string;
  number: string;
  title: string;
  zoneName: string;
  depthRange: string;
  depthNumeric: number;
  temperature: string;
  pressure: string;
  lightLevel: string;
  description: string;
  environmentNotes: string;
  discoveredLife: { name: string; creatureId: string }[];
}

export const EXPEDITION_STAGES: ExpeditionStage[] = [
  {
    id: 'surface',
    number: '01',
    title: 'THE SURFACE',
    zoneName: 'Epipelagic Sunlight Zone',
    depthRange: '0 – 200 m',
    depthNumeric: 120,
    temperature: '18.4 °C',
    pressure: '1 – 21 atm',
    lightLevel: '100% → 1% solar flux',
    description:
      'Where wind-driven currents intersect downwelling sunbeams, planktonic pteropods and pelagic swimmers form the living upper stratum of the global ocean.',
    environmentNotes:
      'Refracted sunlight illuminates translucent tissues suspended in dense nutrient eddies.',
    discoveredLife: [
      { name: 'Clione limacina', creatureId: 'clione-limacina' },
      { name: 'Chlamydoselachus anguineus', creatureId: 'chlamydoselachus-anguineus' },
    ],
  },
  {
    id: 'twilight',
    number: '02',
    title: 'THE TWILIGHT ZONE',
    zoneName: 'Mesopelagic Transition',
    depthRange: '200 – 1,000 m',
    depthNumeric: 650,
    temperature: '6.2 °C',
    pressure: '21 – 101 atm',
    lightLevel: '< 0.01% blue spectrum',
    description:
      'Sunlight dissolves into perpetual cobalt dusk. Organisms here rely on hyper-sensitive optical organs, ultra-dark camouflage, and nightly vertical migrations.',
    environmentNotes:
      'The largest daily animal migration on Earth rises through this thermal boundary layer as dusk settles above.',
    discoveredLife: [
      { name: 'Marrus orthocanna', creatureId: 'marrus-orthocanna' },
      { name: 'Vampyroteuthis infernalis', creatureId: 'vampyroteuthis-infernalis' },
    ],
  },
  {
    id: 'midnight',
    number: '03',
    title: 'THE MIDNIGHT ZONE',
    zoneName: 'Bathypelagic Darkness',
    depthRange: '1,000 – 4,000 m',
    depthNumeric: 2450,
    temperature: '2.1 °C',
    pressure: '101 – 401 atm',
    lightLevel: '0% solar · 100% bioluminescent',
    description:
      'Zero photons from the sun ever reach this stratum. The only illumination is biological—sharp electric cyan lures and mucus signals coded for predation and defense.',
    environmentNotes:
      'Marine snow drifts continuously downward like slow ash while bathypelagic fish and cephalopods hover in hydrostatic equilibrium.',
    discoveredLife: [
      { name: 'Melanocetus johnsonii', creatureId: 'melanocetus-johnsonii' },
      { name: 'Bathynomus giganteus', creatureId: 'bathynomus-giganteus' },
    ],
  },
  {
    id: 'abyss',
    number: '04',
    title: 'THE ABYSS',
    zoneName: 'Abyssopelagic Frontier',
    depthRange: '4,000 – 6,000 m',
    depthNumeric: 4820,
    temperature: '0.8 °C',
    pressure: '401 – 600 atm',
    lightLevel: 'Absolute darkness',
    description:
      'Near-freezing stillness beneath four kilometers of water column. Highly specialized abyssal fauna adapt to crushing hydrostatic pressure and extreme scarcity.',
    environmentNotes:
      'Every expedition transect reveals resilient benthic scavengers and sparse bioluminescent life above abyssal sediment plains.',
    discoveredLife: [
      { name: 'Bathynomus giganteus', creatureId: 'bathynomus-giganteus' },
      { name: 'Vampyroteuthis infernalis', creatureId: 'vampyroteuthis-infernalis' },
    ],
  },
];

export interface ResearchItem {
  id: string;
  index: string;
  pillar: string;
  title: string;
  leadAuthor: string;
  publication: string;
  year: string;
  abstract: string;
  methodology: string;
  detailedPoints: string[];
  keyFinding: string;
  sampleSize: string;
  instrumentation: string;
}

export const RESEARCH_ITEMS: ResearchItem[] = [
  {
    id: 'res-biodiversity',
    index: '01',
    pillar: 'Marine Biodiversity',
    title: 'Colonial Hydrozoa & Midwater Carbon Architecture',
    leadAuthor: 'Dr. Elena Sorensen & Aquatilis Field Team',
    publication: 'Deep-Sea Pelagic Monograph IV',
    year: '2026',
    abstract:
      'Non-invasive optical transect surveys across 42 mesopelagic dives reveal that colonial siphonophores and midwater detritivores drive significant carbon export missed by destructive net trawls.',
    methodology:
      'Dual-camera structured-light ROV transects conducted between 250 m and 1,800 m at 0.4 knots drift velocity, paired with optical backscatter sensors.',
    detailedPoints: [
      'Traditional fine-mesh trawl nets shred fragile colonial hydrozoans such as Marrus orthocanna, causing systemic underestimation of midwater biomass.',
      'In-situ volumetric reconstruction documented intact colony lengths averaging 2.4 meters, intercepting sinking fecal pellets and copepod swarms.',
      'Vertical carbon flux models incorporating colonial filtration raise mesopelagic export estimates by 34% across sub-Arctic basins.',
    ],
    keyFinding: '34% upward revision in midwater trophic flux',
    sampleSize: '1,420 optical hours',
    instrumentation: 'Dual Red-Lit Stereo Cinema Array',
  },
  {
    id: 'res-ecosystems',
    index: '02',
    pillar: 'Deep-Sea Ecosystems',
    title: 'Bacterial Bioluminescent Symbiosis in Bathypelagic Anglerfish',
    leadAuthor: 'Dr. Kenji Takahashi',
    publication: 'Journal of Abyssal Photobiology',
    year: '2026',
    abstract:
      'High-sensitivity photon-counting arrays positioned at 2,000 meters quantify spectral stability and ultra-black skin absorption in Melanocetus johnsonii along canyon escarpments.',
    methodology:
      'In-situ hyperspectral irradiance calibration combined with electron-microscopy melanosome packing measurements across archived dermal samples.',
    detailedPoints: [
      'Female Melanocetus johnsonii maintain dense monocultures of Aliivibrio-related luminescent bacteria within the esca bulb at a narrow 480 nm blue-cyan peak.',
      'Continuous melanosome arrays embedded across the epidermis absorb 99.5% of incident photons, preventing the predator from illuminating its own jaws.',
      'Acoustic stillness tests confirmed stationary ambush posture durations exceeding six consecutive hours.',
    ],
    keyFinding: '99.5% dermal photon absorption around 480 nm lure',
    sampleSize: '86 canyon transects',
    instrumentation: 'EMCCD Photon-Counting Spectroradiometer',
  },
  {
    id: 'res-documentation',
    index: '03',
    pillar: 'Species Documentation',
    title: 'Oxygen-Minimum Physiology in Vampyroteuthis infernalis',
    leadAuthor: 'M. Lindqvist & Optical Imaging Unit',
    publication: 'Marine Instrumentation Quarterly',
    year: '2025',
    abstract:
      'Silent submersible observation confirms continuous marine-snow detritus feeding using retractile sensory filaments inside hypoxic layers below 600 meters.',
    methodology:
      'Co-located dissolved oxygen optode telemetry paired with low-light macro video tracking inside the Monterey Canyon oxygen minimum zone.',
    detailedPoints: [
      'Vampyroteuthis infernalis remains metabolically stable at oxygen saturations below 5%, a threshold lethal to most pelagic cephalopods.',
      'Two fine retractile filaments deploy up to eight times body length to snare sinking marine snow aggregates and organic flakes.',
      'Photophore discharges at arm tips act as decoy luminescence when physical disturbance exceeds 0.4 mm/s shear velocity.',
    ],
    keyFinding: 'Metabolic viability at < 5% dissolved oxygen saturation',
    sampleSize: '312 ROV encounters',
    instrumentation: 'Fast-Response Optical Oxygen Optode + 85mm Macro',
  },
  {
    id: 'res-exploration',
    index: '04',
    pillar: 'Ocean Exploration',
    title: 'Silent Drift Submersibles for Undisturbed Abyssal Observation',
    leadAuthor: 'Aquatilis Engineering Collective',
    publication: 'Oceanographic Systems Review',
    year: '2025',
    abstract:
      'Acoustic dampening and red-shifted ambient telemetry eliminate thruster turbulence, allowing researchers to observe deep-water sharks and pelagic pteropods without behavioral evasion.',
    methodology:
      'Comparative A/B field trials alternating conventional hydraulic thrusters with passive buoyancy-trimmed silent drift passes across 42 dives.',
    detailedPoints: [
      'Deep-water chondrichthyans such as Chlamydoselachus anguineus detect standard ROV thruster whine at distances exceeding 35 meters.',
      'Switching to passive ballast trim and 660 nm far-red pilot illumination enabled prolonged close-range passes within 1.8 meters.',
      'Behavioral evasion events dropped by 91%, yielding unprecedented natural swimming kinematics.',
    ],
    keyFinding: '91% reduction in behavioral evasion during approach',
    sampleSize: '42 autonomous drifts',
    instrumentation: 'Passive Buoyancy Drift Frame & 660 nm LED Array',
  },
  {
    id: 'res-journals',
    index: '05',
    pillar: 'Research Journals',
    title: 'Open Taxonomic Ledger: Bathypelagic & Benthic Fauna Survey',
    leadAuthor: 'Aquatilis Curatorial Board',
    publication: 'Expedition Archive Vol. 01',
    year: '2026',
    abstract:
      'An open-access specimen catalog pairing uncompressed dark-field plates with environmental DNA barcodes, salinity profiles, and verified bathymetric coordinates.',
    methodology:
      'Standardized metadata cross-referencing ROV CTD casts, water-column eDNA filtration, and curated museum voucher photography.',
    detailedPoints: [
      'Every logged observation records exact latitude, longitude, hydrostatic pressure, dissolved oxygen, and ambient spectral irradiance.',
      'Cross-validation between photographic plates and eDNA metabarcoding resolved cryptic distribution ranges for Bathynomus giganteus and Clione limacina.',
      'Full raw datasets remain publicly indexed for comparative climate-shift baseline studies.',
    ],
    keyFinding: '19 previously unphotographed deep-water morphotypes',
    sampleSize: '580 curated records',
    instrumentation: 'CTD Rosette + Niskin eDNA Sampler',
  },
];

export interface JournalArticle {
  id: string;
  date: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  author: string;
  location: string;
  depthLogged: string;
  creatureId: string;
  bodyParagraphs: string[];
  fieldNotes: string[];
  citation: string;
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    id: 'vampire-squid-omz',
    date: 'Oct 18, 2026',
    category: 'Deep-Sea Ecology',
    readTime: '6 min read',
    title: 'Inside the Oxygen Minimum: Observing Vampyroteuthis infernalis',
    excerpt:
      'At 950 meters below the Pacific swell, our low-light optical dome followed an ancient cephalopod harvesting drifting marine snow in near-zero oxygen.',
    author: 'Dr. Elena Sorensen',
    location: 'Monterey Submarine Canyon · 36°41\'N',
    depthLogged: '-950 m · 3.8 °C',
    creatureId: 'vampyroteuthis-infernalis',
    bodyParagraphs: [
      'When every deck lamp and thruster on the submersible is powered down at nine hundred meters, the oxygen minimum zone reveals itself as a calm sanctuary for specialists adapted to scarcity.',
      'During Dive 019, our low-light cinema sensor tracked a solitary Vampyroteuthis infernalis hovering effortlessly with two subtle ear-like fins. Rather than hunting fast prey, it extended thin sensory filaments to gather sinking organic detritus.',
      'At the slightest tactile disturbance, luminous blue mucus particles flared from its arm tips—turning empty black water into a disorienting cloud of cold sparks while the webbed cloak folded tightly over the mantle.',
    ],
    fieldNotes: [
      'Dissolved O₂ measured at 0.24 mL/L throughout the 22-minute visual track.',
      'Retractile filament fully extended to 1.8 m before slow manual retraction.',
    ],
    citation: 'Aquatilis Field Log 019 · Optical Photometry Dataset #V-460',
  },
  {
    id: 'blackdevil-ultra-black',
    date: 'Sep 29, 2026',
    category: 'Bioluminescence',
    readTime: '5 min read',
    title: 'Ultra-Black Camouflage & The Lure of Melanocetus johnsonii',
    excerpt:
      'How a midnight-zone anglerfish combines symbiotic glowing bacteria with light-absorbing skin to vanish behind its own beacon.',
    author: 'Dr. Kenji Takahashi',
    location: 'Monterey Canyon Basin · 36°44\'N',
    depthLogged: '-1,620 m · 2.4 °C',
    creatureId: 'melanocetus-johnsonii',
    bodyParagraphs: [
      'In total abyssal darkness, glowing attracts both prey and rival predators. Yet Melanocetus johnsonii suspends a bright cyan bacterial lure inches from its jaws without illuminating its own body.',
      'Close-range optical measurements confirm densely packed melanosome arrays across its skin scatter and trap 99.5% of incident light, erasing every silhouette edge against surrounding water.',
      'Only the electric-cyan esca remains visible—floating in the void like an isolated spark waiting for an unwary crustacean or lanternfish.',
    ],
    fieldNotes: [
      'Esca spectral peak logged at 480 nm with rhythmic 0.6 Hz pulse modulation.',
      'Zero back-scattered glare detected on the mandible during full lure illumination.',
    ],
    citation: 'Bathypelagic Photometry Survey · Series AQ-FAUNA-02',
  },
  {
    id: 'arctic-siphonophore-chain',
    date: 'Sep 04, 2026',
    category: 'Colonial Biology',
    readTime: '4 min read',
    title: 'Synchronized Formation: The Living Chain of Marrus orthocanna',
    excerpt:
      'Documenting multi-meter colonial siphonophores gliding through sub-Arctic twilight waters via twin rows of crystalline swimming bells.',
    author: 'Soren Lindqvist',
    location: 'Norwegian Basin · 71°08\'N',
    depthLogged: '-740 m · 1.9 °C',
    creatureId: 'marrus-orthocanna',
    bodyParagraphs: [
      'What appears at first glance to be a single translucent ribbon is in reality a coordinated superorganism composed of dozens of genetically identical zooids performing distinct physiological roles.',
      'Twin rows of glass-clear nectophores pulse in sequential rhythm at the bow, towing a vivid orange central stem and hundreds of trailing stinging tentilla.',
      'Captured under silent drift illumination, Marrus orthocanna demonstrates how colonial architecture conquers vast, food-sparse mesopelagic volumes.',
    ],
    fieldNotes: [
      '14 synchronized swimming bells counted along the anterior nectosome.',
      'Carotenoid stem coloration absorbs residual blue light below 400 meters.',
    ],
    citation: 'Sub-Arctic Transect 08 · Hydrozoa Kinematics',
  },
  {
    id: 'frilled-shark-seamount',
    date: 'Aug 17, 2026',
    category: 'Deep-Water Ichthyology',
    readTime: '5 min read',
    title: 'Silhouettes on the Slope: Encountering Chlamydoselachus anguineus',
    excerpt:
      'A rare submersible encounter with an archaic serpentine shark gliding inches above deep basalt seamount ledges.',
    author: 'Clara Vance',
    location: 'Suruga Slope · 34°58\'N',
    depthLogged: '-1,110 m · 3.1 °C',
    creatureId: 'chlamydoselachus-anguineus',
    bodyParagraphs: [
      'At 1,100 meters along steep volcanic slopes, Chlamydoselachus anguineus moves with quiet, eel-like grace, its six crimson-rimmed frilled gill slits billowing softly with each sweep.',
      'Equipped with three hundred three-cusped teeth angled inward, this deep-water shark ambushes agile midwater squid in near-freezing currents.',
      'Our silent optical pass recorded nearly two minutes of uninterrupted cruising before the shark slipped back down the dark canyon wall.',
    ],
    fieldNotes: [
      'Total body length estimated at 1.65 m via laser-scaling optics.',
      'First collar gill slit visibly continuous across the ventral throat.',
    ],
    citation: 'Expedition Dispatch 006 · Seamount Acoustic Log',
  },
];

export interface FactBadge {
  id: string;
  code: string;
  speciesName: string;
  classification: string;
  habitat: string;
  verifiedFact: string;
  elaborationNotes: string[];
  metricValue: string;
  metricUnit: string;
  secondaryMetricLabel: string;
  secondaryMetricValue: string;
  creatureId: string;
  diagramType: 'bell-cross-section' | 'biolum-wave' | 'ctene-array' | 'depth-profile';
  colSpan: string;
}

export const FACT_BADGES: FactBadge[] = [
  {
    id: 'fb-01',
    code: 'AQ-01',
    speciesName: 'Vampyroteuthis infernalis',
    classification: 'Cephalopoda · Vampyromorphida',
    habitat: 'Oxygen Minimum Zone (600–1,200 m)',
    verifiedFact:
      'High-affinity hemocyanin blood binds oxygen effectively in midwater layers holding less than 5% dissolved oxygen saturation.',
    elaborationNotes: [
      'Unlike coastal cephalopods that chase active prey, Vampyroteuthis infernalis sustains the lowest mass-specific metabolic rate measured in any cephalopod order.',
      'Two retractile velar filaments deploy outward to harvest sinking marine snow particles, minimizing propulsion energy expenditure in hypoxic basins.',
    ],
    metricValue: '460',
    metricUnit: 'nm photophore flash',
    secondaryMetricLabel: 'Hypoxic Threshold',
    secondaryMetricValue: '< 5% O₂ saturation',
    creatureId: 'vampyroteuthis-infernalis',
    diagramType: 'biolum-wave',
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'fb-02',
    code: 'AQ-02',
    speciesName: 'Melanocetus johnsonii',
    classification: 'Actinopterygii · Lophiiformes',
    habitat: 'Bathypelagic Midnight Zone',
    verifiedFact:
      'Ultra-black skin absorbs over 99.5% of ambient bioluminescence, rendering the predator optically invisible beside its own luminous lure.',
    elaborationNotes: [
      'Packed dermal melanosomes scatter light sideways into adjacent pigment granules rather than reflecting it back toward prey eyes.',
      'Combined with an expandable stomach and hinged pharyngeal teeth, females consume prey up to twice their body length.',
    ],
    metricValue: '99.5',
    metricUnit: '% light absorption',
    secondaryMetricLabel: 'Lure Peak',
    secondaryMetricValue: '480 nm Symbiotic',
    creatureId: 'melanocetus-johnsonii',
    diagramType: 'bell-cross-section',
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'fb-03',
    code: 'AQ-03',
    speciesName: 'Marrus orthocanna',
    classification: 'Hydrozoa · Siphonophorae',
    habitat: 'Arctic Mesopelagic Water',
    verifiedFact:
      'Coordinated swimming nectophores propel an entire colony of specialized feeding and reproductive zooids across multi-kilometer drifts.',
    elaborationNotes: [
      'Each colonial superorganism links transparent jet-propulsion bells in twin opposing columns, allowing tight turning and hovering.',
      'A bright orange central gastrovascular stem distributes digested lipids along the full length of the colony.',
    ],
    metricValue: '3.0',
    metricUnit: 'm colony length',
    secondaryMetricLabel: 'Thermal Niche',
    secondaryMetricValue: '0.5 °C – 4.0 °C',
    creatureId: 'marrus-orthocanna',
    diagramType: 'ctene-array',
    colSpan: 'lg:col-span-2',
  },
  {
    id: 'fb-04',
    code: 'AQ-04',
    speciesName: 'Bathynomus giganteus',
    classification: 'Malacostraca · Isopoda',
    habitat: 'Benthic Continental Slopes',
    verifiedFact:
      'Extreme metabolic dormancy enables survival for over four years between opportunistic deep-sea carcass meals.',
    elaborationNotes: [
      'Deep-sea gigantism allows Bathynomus giganteus to store dense lipid reserves and maintain slow cardiac pacing under 200+ atmospheres of pressure.',
      'Seven overlapping calcified dorsal plates roll into a rigid defensive sphere when disturbed along muddy slopes.',
    ],
    metricValue: '2,140',
    metricUnit: 'm maximum depth',
    secondaryMetricLabel: 'Fasting Endurance',
    secondaryMetricValue: '4+ Years Recorded',
    creatureId: 'bathynomus-giganteus',
    diagramType: 'depth-profile',
    colSpan: 'lg:col-span-1',
  },
  {
    id: 'fb-05',
    code: 'AQ-05',
    speciesName: 'Chlamydoselachus anguineus',
    classification: 'Chondrichthyes · Hexanchiformes',
    habitat: 'Outer Seamount Flanks',
    verifiedFact:
      'Armed with 25 rows of three-cusped needle teeth and an oil-rich liver providing effortless neutral buoyancy along rocky deep slopes.',
    elaborationNotes: [
      'Six distinctive frilled gill slits—the first pair joining across the throat—preserve an archaic anatomical trait rare among modern sharks.',
      'Gestation lasts up to 3.5 years, one of the longest known reproductive cycles among any vertebrate.',
    ],
    metricValue: '300',
    metricUnit: 'trident teeth',
    secondaryMetricLabel: 'Gill Architecture',
    secondaryMetricValue: '6 Frilled Pairs',
    creatureId: 'chlamydoselachus-anguineus',
    diagramType: 'bell-cross-section',
    colSpan: 'lg:col-span-2',
  },
  {
    id: 'fb-06',
    code: 'AQ-06',
    speciesName: 'Clione limacina',
    classification: 'Gastropoda · Pteropoda',
    habitat: 'Sub-Zero Polar Currents',
    verifiedFact:
      'Beats translucent parapodial wings in rhythmic figure-eight strokes while storing high-energy lipid droplets for winter survival.',
    elaborationNotes: [
      'Although fragile in appearance, Clione limacina deploys six hooked buccal cones in milliseconds to extract shelled sea butterflies.',
      'Neutral buoyancy is tuned dynamically via internal lipid droplets glowing warm amber-coral through crystal-clear tissues.',
    ],
    metricValue: '7.0',
    metricUnit: 'cm polar scale',
    secondaryMetricLabel: 'Propulsion Stroke',
    secondaryMetricValue: 'Figure-8 Parapodia',
    creatureId: 'clione-limacina',
    diagramType: 'biolum-wave',
    colSpan: 'lg:col-span-1',
  },
];
