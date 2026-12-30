// Official HKDSE Geography Curriculum (EDB/HKEAA C&A Guide 2022)
export const SYLLABUS = [
  {
    id: "skills",
    group: "Skills",
    en: "Map Reading & Geographical Skills",
    zh: "地圖閱讀與地理技能",
    issues: [
      { id: "MAP", no: "M", short: "Map Reading", en: "Topographic Map Reading, Scale, Gradient & Bearings", zh: "地圖閱讀", skills: ["Grid references & scale", "Cross-sections & gradients", "Bearings & intervisibility"] },
    ],
  },
  {
    id: "theme1",
    group: "Compulsory",
    en: "Living with Our Physical Environment",
    zh: "與自然環境共存",
    issues: [
      { id: "C1", no: 1, short: "Opportunities & Risks", en: "Opportunities and Risks – Is it rational to live in hazard-prone areas?", zh: "機會與風險", skills: ["Plate tectonics", "Earthquakes & volcanoes", "Tsunamis & hazard management"] },
      { id: "C2", no: 2, short: "Rivers & Coasts", en: "Managing Rivers and Coastal Environments: A continuing challenge", zh: "管理河流和海岸環境", skills: ["Fluvial processes", "Coastal landforms", "River & coastal management"] },
    ],
  },
  {
    id: "theme2",
    group: "Compulsory",
    en: "Facing Changes in the Human Environment",
    zh: "面對人文環境的轉變",
    issues: [
      { id: "C3", no: 3, short: "Industrial Location", en: "Changing Industrial Location – How and why does it change over space and time?", zh: "轉變中的工業區位", skills: ["Manufacturing relocation", "IT & high-tech industry", "Industrial restructuring"] },
      { id: "C4", no: 4, short: "Sustainable City", en: "Building a Sustainable City – Are environmental conservation and urban development mutually exclusive?", zh: "建設可持續發展城市", skills: ["Urbanisation & renewal", "CBD & transport", "Sustainable urban planning"] },
    ],
  },
  {
    id: "theme3",
    group: "Compulsory",
    en: "Confronting Global Challenges",
    zh: "應對全球性挑戰",
    issues: [
      { id: "C5", no: 5, short: "Combating Famine", en: "Combating Famine – Is technology a panacea for food shortage?", zh: "對抗饑荒", skills: ["Farming systems", "Sahel famine", "Agricultural technology & sustainability"] },
      { id: "C6", no: 6, short: "Disappearing Green Canopy", en: "Disappearing Green Canopy – Who should pay for the massive deforestation in rainforest regions?", zh: "消失中的綠色樹冠", skills: ["Tropical rainforest ecosystem", "Nutrient cycle", "Deforestation & conservation"] },
      { id: "C7", no: 7, short: "Climate Change", en: "Climate Change – Long-term fluctuation or irreversible trend?", zh: "氣候變化", skills: ["Greenhouse effect", "Global warming impacts", "International agreements"] },
    ],
  },
  {
    id: "electives",
    group: "Elective",
    en: "Elective Part (Paper 2 — Choose 2 of 4)",
    zh: "選修部分（卷二）",
    issues: [
      { id: "E1", no: "E1", short: "Dynamic Earth", en: "Dynamic Earth: The Building of Hong Kong", zh: "動態的地球：香港的塑造", skills: ["Rock cycle", "Weathering & mass wasting", "Geological history of HK"] },
      { id: "E2", no: "E2", short: "Weather & Climate", en: "Weather and Climate", zh: "天氣與氣候", skills: ["Synoptic charts", "Pressure & wind systems", "Tropical cyclones & monsoons"] },
      { id: "E3", no: "E3", short: "Transport", en: "Transport Development, Planning and Management", zh: "運輸發展、規劃與管理", skills: ["Transport networks", "Accessibility & connectivity", "Congestion management"] },
      { id: "E4", no: "E4", short: "Zhujiang Delta", en: "Regional Study of Zhujiang (Pearl River) Delta", zh: "珠江三角洲區域研究", skills: ["Economic transformation", "Environmental challenges", "Regional integration"] },
    ],
  },
];

export const ALL_ISSUES = SYLLABUS.flatMap((t) =>
  t.issues.map((iss) => ({ ...iss, themeId: t.id, themeEn: t.en, group: t.group }))
);

export const ISSUE_MAP = Object.fromEntries(ALL_ISSUES.map((i) => [i.id, i]));
