// Structured / Essay "Explain" Cards modelled on SYSS Physics Paper 1B Explain cards.
// One high-yield exam question per HKDSE Geography module (7 Compulsory + 4 Electives).
export const EXPLAIN_CARDS = [
  {
    id: "EX-C1",
    issue: "C1",
    ref: "Issue 1 · P1 Sec C/D",
    pattern: "Hazard vs Vulnerability",
    question: "Explain why earthquakes of similar magnitude often cause far greater loss of life in less developed countries (LDCs) than in more developed countries (MDCs).",
    points: [
      "Building quality & aseismic design: LDCs often have unregulated, weak structures that collapse easily, whereas MDCs enforce strict seismic building codes.",
      "Preparedness & warning systems: MDCs invest in real-time monitoring, early warning alerts, and regular evacuation drills.",
      "Rescue & medical capacity: Emergency response speed, hospitals, clean water, and logistics are far stronger in MDCs, reducing secondary deaths.",
      "High urban density & informal settlements: Rapid unplanned growth places vulnerable residents on steep slopes or soft reclaimed ground."
    ],
    examinerTip: "Always compare BOTH sides (LDC vs MDC) explicitly rather than listing only LDC weaknesses. Mention physical factors briefly (depth, distance to epicentre) before evaluating human vulnerability."
  },
  {
    id: "EX-C2",
    issue: "C2",
    ref: "Issue 2 · P1 Sec C/D",
    pattern: "Soft vs Hard Management",
    question: "Evaluate whether channelisation (concrete straightening and widening) is a sustainable way to manage river flooding in Hong Kong.",
    points: [
      "Advantages (short-term): Increases hydraulic efficiency, speeds discharge out of flood-prone areas, and protects farmland/urban settlements.",
      "Environmental drawbacks: Concrete beds destroy natural habitats and wetlands, reduce biodiversity, and create visual eyesores.",
      "Downstream knock-on effect: Faster drainage raises peak discharge downstream, shifting flood risk elsewhere.",
      "Sustainable alternative: Combine soft strategies (wetland restoration, ecological gabions, porous paving, flood storage schemes) with selective engineering."
    ],
    examinerTip: "For 'Evaluate' or 'Discuss' essays, establish clear criteria (cost, effectiveness, ecology, long-term risk) and conclude with a reasoned judgement."
  },
  {
    id: "EX-C3",
    issue: "C3",
    ref: "Issue 3 · P1 Sec C/D",
    pattern: "Industrial Relocation",
    question: "Account for the shift of manufacturing industries from Hong Kong to the Zhujiang (Pearl River) Delta in the 1980s–1990s and the later industrial upgrading.",
    points: [
      "Push factors in HK: Rising land rents, surging wages, labour shortages, and tighter environmental regulations reduced profitability for labour-intensive factories.",
      "Pull factors in PRD: China's Open-Door Policy (1978), Special Economic Zones, abundant cheap labour/land, and close cultural/transport links.",
      "Front shop, back factory model: HK retained HQ, finance, marketing, and logistics while PRD handled assembly.",
      "Later restructuring: Rising PRD wages and pollution controls pushed low-end plants further inland/to SE Asia while HK upgraded toward high-value services and innovation."
    ],
    examinerTip: "Link every push/pull factor to production cost and profit margin. Use precise terms: industrial inertia, agglomeration economies, and structural unemployment."
  },
  {
    id: "EX-C4",
    issue: "C4",
    ref: "Issue 4 · P1 Sec C/D",
    pattern: "Sustainable Urban Planning",
    question: "Explain how transit-oriented development (TOD) and urban renewal help Hong Kong achieve sustainable city development.",
    points: [
      "Social pillar: Urban renewal replaces dilapidated flats, adds open space, community clinics, and improves living safety.",
      "Economic pillar: High-density nodes around MTR stations boost retail/office efficiency and cut commuting time.",
      "Environmental pillar: Mass public transport reduces private-car reliance, lowering greenhouse gas emissions and roadside air pollution.",
      "Conflicts to note: Redevelopment can cause gentrification, loss of heritage/local identity, and high housing costs if not balanced by rehabilitation and conservation."
    ],
    examinerTip: "Structure sustainability answers around the 3 pillars (economic, social, environmental) PLUS stakeholder conflicts."
  },
  {
    id: "EX-C5",
    issue: "C5",
    ref: "Issue 5 · P1 Sec C/D",
    pattern: "Technology vs Sustainability",
    question: "“Scientific farming technology is a panacea for food shortage.” Discuss this statement with reference to both positive outcomes and limitations.",
    points: [
      "Strengths: High-yield varieties (HYVs), precision/drip irrigation, chemical fertilisers, and mechanisation sharply boost output per hectare (e.g., Green Revolution, Southern California).",
      "Economic limits: High capital cost, patents, and input expenses exclude poor smallholder farmers in LDCs and widen income gaps.",
      "Environmental limits: Over-irrigation causes salinisation; excess fertilisers/pesticides trigger eutrophication, pest resistance, and soil degradation.",
      "Non-technical causes: Poverty, war, poor governance, and unequal food distribution cannot be solved by technology alone."
    ],
    examinerTip: "Never answer 'yes' without qualifying 'panacea' (cure-all). Balance yield gains against ecological damage and affordability."
  },
  {
    id: "EX-C6",
    issue: "C6",
    ref: "Issue 6 · P1 Sec B/C/D",
    pattern: "Rainforest Nutrient Cycle",
    question: "Explain how large-scale deforestation disrupts the nutrient cycle and causes rapid soil degradation in tropical rainforests.",
    points: [
      "Baseline state: Most nutrients reside in dense biomass; warm, wet climate drives rapid decomposition and immediate uptake by shallow roots.",
      "Loss of litter input: Clearing trees cuts off leaf litter, breaking replenishment to the soil store.",
      "Increased leaching & runoff: Without canopy interception or root binding, heavy convectional rain washes soluble minerals deep down or erodes topsoil.",
      "Long-term impact: Soil becomes acidic, compacted, and infertile (laterisation), turning rainforests into degraded grassland."
    ],
    examinerTip: "Fieldwork Section B in 2025 explicitly includes Disappearing Green Canopy—practise linking microclimate data (light, humidity, soil moisture) directly to canopy cover."
  },
  {
    id: "EX-C7",
    issue: "C7",
    ref: "Issue 7 · P1 Sec B/C/D",
    pattern: "Mitigation vs Adaptation",
    question: "Explain why international cooperation to combat climate change has been difficult to achieve and enforce.",
    points: [
      "Development priority conflict: Developing nations argue they need cheap energy to industrialise and lift millions out of poverty.",
      "Historical responsibility debate: MDCs emitted most cumulative CO₂ historically, leading to disputes over 'common but differentiated responsibilities'.",
      "Free-rider & economic cost: Short-term costs of switching to renewables hurt industrial competitiveness and face domestic political resistance.",
      "Weak enforcement: Agreements such as the Paris Agreement rely largely on voluntary national pledges (NDCs) rather than binding penalties."
    ],
    examinerTip: "Clearly separate natural causes vs enhanced greenhouse effect, and distinguish mitigation (cutting emissions) from adaptation (coping with impacts)."
  },
  {
    id: "EX-E1",
    issue: "E1",
    ref: "Elective 1 · P2 Sec E/F",
    pattern: "Dynamic Earth (HK)",
    question: "Explain how granite weathering differs from volcanic rock landscapes in shaping Hong Kong's relief and landslide risk.",
    points: [
      "Granite characteristics: Coarse-grained with well-spaced joints; undergoes deep chemical weathering (hydrolysis) in warm, humid HK summers to form thick weathered profiles (corestones, tors, badlands).",
      "Volcanic rock characteristics: Fine-grained, harder, and more resistant; resists deep weathering to form steep, rugged peaks (e.g., Tai Mo Shan, High Island hexagonal columns).",
      "Slope hazard link: Thick permeable granite saprolite absorbs heavy rainstorm water, raising pore-water pressure and reducing shear strength—triggering landslides unless stabilised."
    ],
    examinerTip: "Name specific HK rock examples and sites (e.g., Po Toi / Lion Rock for granite; High Island / Sai Kung for hexagonal volcanic tuff)."
  },
  {
    id: "EX-E2",
    issue: "E2",
    ref: "Elective 2 · P2 Sec E/F",
    pattern: "Weather & Climate",
    question: "Account for the sharp seasonal contrast in temperature and rainfall between summer and winter in South China.",
    points: [
      "Summer monsoon: Overhead sun heats the Asian landmass strongly → thermal low develops inland → warm, moist onshore SW/SE winds bring heavy convectional and monsoon rainfall.",
      "Winter monsoon: Intense land cooling creates high pressure (Siberian High) over northern Asia → cold, dry offshore N/NE winds bring cool temperatures and low rainfall to South China.",
      "Extra triggers: Summer typhoons/tropical cyclones and monsoon troughs add extreme rain peaks."
    ],
    examinerTip: "Link solar angle → differential heating of land vs sea → pressure gradient → wind direction (onshore vs offshore) → precipitation."
  },
  {
    id: "EX-E3",
    issue: "E3",
    ref: "Elective 3 · P2 Sec E/F",
    pattern: "Transport Planning",
    question: "Explain why building more roads alone fails to solve urban traffic congestion, and suggest sustainable transport alternatives.",
    points: [
      "Induced demand: New roads temporarily ease jams, encouraging more drivers and car ownership until roads fill up again.",
      "Spatial & land-use constraint: High-density cities like Hong Kong lack land to expand road networks in the CBD.",
      "Sustainable alternatives: Expand high-capacity rail (MTR), bus-only lanes, pedestrian walkways, park-and-ride schemes, and electronic road pricing (ERP).",
      "Demand management: Raising fuel taxes, First Registration Tax, and parking fees discourages unnecessary private trips."
    ],
    examinerTip: "Group measures into (1) expanding public supply, (2) managing demand, and (3) land-use integration (TOD)."
  },
  {
    id: "EX-E4",
    issue: "E4",
    ref: "Elective 4 · P2 Sec E/F",
    pattern: "Regional Study (PRD)",
    question: "Explain the causes of cross-border air and water pollution in the Zhujiang (Pearl River) Delta and evaluate regional cooperation strategies.",
    points: [
      "Causes: Dense concentration of manufacturing, coal-fired power plants, heavy road freight, and rapidly growing urban sewage discharge across the basin.",
      "Cross-border nature: Prevailing winter NE/summer SW winds transport air pollutants across Shenzhen, Dongguan, and Hong Kong; shared river drainage spreads water pollution.",
      "Cooperation strategies: Joint air quality monitoring networks, stricter regional emission standards, cleaner fuels, and sewage treatment upgrades across Greater Bay Area cities.",
      "Limitations: Uneven enforcement, economic trade-offs, and differing local priorities slow full remediation."
    ],
    examinerTip: "Cite regional geography accurately: PRD/GBA links, upstream vs downstream externalities, and wind-season pollutant transport."
  }
];
