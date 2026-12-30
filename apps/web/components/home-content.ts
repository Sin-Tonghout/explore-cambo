// Demo content only. Verify destination text before publishing.
export const homeText = {
  en: {
    button: "Search",
    skip: "Skip to destinations",
    shown: "Places shown:",
    places: "Destinations",
    planning: "Trip planning",
    switchTo: "ខ្មែរ",
    title: "See Cambodia at your own pace",
    intro:
      "Find places that interest you, from old temples to quiet rivers and islands.",
    search: "Search a place or province",
    demo: "Demo content for design preview",
    none: "No demo destination matches. Try Kampot or Siem Reap.",
    soon: "Plan your trip",
    steps: ["Choose places", "Arrange your days", "Set a budget"],
    footer: "Explore Cambo is in development.",
  },
  km: {
    button: "\u179F\u17D2\u179C\u17C2\u1784\u179A\u1780",
    skip: "\u179A\u17C6\u179B\u1784\u1791\u17C5\u1782\u17C4\u179B\u178A\u17C5",
    shown:
      "\u1785\u17C6\u1793\u17BD\u1793\u1780\u1793\u17D2\u179B\u17C2\u1784\u17D6",
    places: "គោលដៅ",
    planning: "រៀបចំដំណើរ",
    switchTo: "English",
    title: "ស្វែងយល់ពីកម្ពុជាតាមចង្វាក់របស់អ្នក",
    intro:
      "ស្វែងរកកន្លែងដែលអ្នកចាប់អារម្មណ៍ ពីប្រាសាទបុរាណ ដល់ទន្លេស្ងប់ស្ងាត់ និងកោះ។",
    search: "ស្វែងរកកន្លែង ឬខេត្ត",
    demo: "ទិន្នន័យសាកល្បងសម្រាប់មើលការរចនា",
    none: "រកមិនឃើញទេ។ សាកល្បង កំពត ឬ សៀមរាប។",
    soon: "\u179A\u17C0\u1794\u1785\u17C6\u178A\u17C6\u178E\u17BE\u179A\u179A\u1794\u179F\u17CB\u17A2\u17D2\u1793\u1780",
    steps: ["ជ្រើសរើសកន្លែង", "រៀបចំថ្ងៃ", "កំណត់ថវិកា"],
    footer: "Explore Cambo កំពុងអភិវឌ្ឍ។",
  },
};

export const demoPlaces = [
  {
    color: "#8a5a3b",
    photo: {
      src: "/photos/angkor.jpg",
      author: "Diego Delso",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Angkor_Wat,_Camboya,_2013-08-16,_DD_096.JPG",
    },
    en: {
      name: "Angkor temples",
      area: "Siem Reap",
      text: "Stone towers, carvings and early morning light.",
    },
    km: {
      name: "ប្រាសាទអង្គរ",
      area: "សៀមរាប",
      text: "ប៉មថ្ម ចម្លាក់ និងពន្លឺពេលព្រឹក។",
    },
  },
  {
    color: "#2f6b60",
    photo: {
      src: "/photos/kampot.jpg",
      author: "Adam Jones",
      license: "CC BY-SA 2.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Sunset_Boat_along_Kampot_River_-_Kampot_-_Cambodia_(48528860111).jpg",
    },
    en: {
      name: "Riverside town",
      area: "Kampot",
      text: "Slow evenings beside the water.",
    },
    km: {
      name: "ទីក្រុងមាត់ទន្លេ",
      area: "កំពត",
      text: "ល្ងាចដ៏ស្ងប់ស្ងាត់នៅមាត់ទឹក។",
    },
  },
  {
    color: "#245a78",
    photo: {
      src: "/photos/koh-rong-beach.jpg",
      author: "Wikirictor",
      license: "CC BY-SA 3.0",
      licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/",
      source:
        "https://commons.wikimedia.org/wiki/File:Sok_San_Beach_bay_Koh_Rong.jpg",
    },
    en: {
      name: "Koh Rong",
      area: "Preah Sihanouk",
      text: "Island beaches and clear horizons.",
    },
    km: {
      name: "កោះរ៉ុង",
      area: "ព្រះសីហនុ",
      text: "ឆ្នេរកោះ និងជើងមេឃស្រឡះ។",
    },
  },
  { color: "#7a3f5c", photo: { src: "/photos/phnom-penh.jpg", author: "Pierre Andr\u00E9 Leclercq", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:The_Royal_Palace,.jpg" }, en: { name: "Royal Palace", area: "Phnom Penh", text: "Royal architecture in the capital city." }, km: { name: "\u1796\u17D2\u179A\u17C7\u1794\u179A\u1798\u179A\u17B6\u1787\u179C\u17B6\u17C6\u1784", area: "\u1797\u17D2\u1793\u17C6\u1796\u17C1\u1789", text: "\u179F\u17D2\u1790\u17B6\u1794\u178F\u17D2\u1799\u1780\u1798\u17D2\u1798\u179A\u17B6\u1787\u179C\u17B6\u17C6\u1784\u1793\u17C5\u179A\u17B6\u1787\u1792\u17B6\u1793\u17B8\u17D4" } },
  { color: "#6b6a2a", photo: { src: "/photos/battambang.jpg", author: "Christophe95", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/", source: "https://commons.wikimedia.org/wiki/File:Phnom_Sampeau_temple.jpg" }, en: { name: "Phnom Sampeau", area: "Battambang", text: "A hill with temples near Battambang." }, km: { name: "\u1797\u17D2\u1793\u17C6\u179F\u17C6\u1796\u17C5", area: "\u1794\u17B6\u178F\u17CB\u178A\u17C6\u1794\u1784", text: "\u1797\u17D2\u1793\u17C6\u178A\u17C2\u179B\u1798\u17B6\u1793\u179C\u178F\u17D2\u178F\u17A2\u17B6\u179A\u17B6\u1798\u1793\u17C5\u1787\u17B7\u178F\u1794\u17B6\u178F\u17CB\u178A\u17C6\u1794\u1784\u17D4" } },
  { color: "#3d5a2e", photo: { src: "/photos/mondulkiri.jpg", author: "Dtfman", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0/", source: "https://commons.wikimedia.org/wiki/File:Bou_Sra_Waterfall,_Mondulkiri,_Cambodia.jpg" }, en: { name: "Bou Sra Waterfall", area: "Mondulkiri", text: "A waterfall in the eastern highlands." }, km: { name: "\u1791\u17B9\u1780\u1787\u17D2\u179A\u17C4\u17C7\u1794\u17CA\u17BC\u179F\u17D2\u179A\u17B6", area: "\u1798\u178E\u17D2\u178C\u179B\u1782\u17B7\u179A\u17B8", text: "\u1791\u17B9\u1780\u1787\u17D2\u179A\u17C4\u17C7\u1793\u17C5\u178F\u17C6\u1794\u1793\u17CB\u1781\u17D2\u1796\u1784\u17CB\u179A\u17B6\u1794\u1797\u17B6\u1782\u1781\u17B6\u1784\u1780\u17BE\u178F\u17D4" } },
];
