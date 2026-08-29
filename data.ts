type Category =
  | "Landmark"
  | "Mountain"
  | "Natural Wonder"
  | "Living Thing"
  | "Flight";

export interface HeightEntry {
  name: string;
  emoji: string;
  category: Category;
  /** Height in meters. */
  meters: number;
  /** A surprising or useful fact revealed after the guess. */
  fact: string;
}

export const ENTRIES: HeightEntry[] = [
  {
    name: "Mount Everest",
    emoji: "🏔️",
    category: "Mountain",
    meters: 8849,
    fact: "The tallest mountain above sea level; its summit is higher than a commercial airliner cruises.",
  },
  {
    name: "K2",
    emoji: "🏔️",
    category: "Mountain",
    meters: 8611,
    fact: "The second-tallest mountain and one of the deadliest to climb; only ~240 m shorter than Everest.",
  },
  {
    name: "Denali",
    emoji: "🏔️",
    category: "Mountain",
    meters: 6190,
    fact: "North America's tallest peak; measured from base to summit it rises more than Everest does.",
  },
  {
    name: "Kilimanjaro",
    emoji: "🏔️",
    category: "Mountain",
    meters: 5895,
    fact: "Africa's highest peak; a free-standing volcano near the equator, yet glacier-capped.",
  },
  {
    name: "Mont Blanc",
    emoji: "🏔️",
    category: "Mountain",
    meters: 4808,
    fact: "The highest peak in the Alps, straddling the France–Italy border.",
  },
  {
    name: "Matterhorn",
    emoji: "🏔️",
    category: "Mountain",
    meters: 4478,
    fact: "The iconic pyramid-shaped Alpine peak; first climbed in 1865.",
  },
  {
    name: "Mount Fuji",
    emoji: "🗻",
    category: "Mountain",
    meters: 3776,
    fact: "Japan's near-perfectly-conical sacred volcano; 3776 is a famous number in Japanese culture.",
  },
  {
    name: "Burj Khalifa",
    emoji: "🏙️",
    category: "Landmark",
    meters: 828,
    fact: "The world's tallest building since 2010; over two and a half Eiffel Towers tall.",
  },
  {
    name: "Shanghai Tower",
    emoji: "🏙️",
    category: "Landmark",
    meters: 632,
    fact: "China's tallest building and the world's third-tallest skyscraper.",
  },
  {
    name: "CN Tower",
    emoji: "🗼",
    category: "Landmark",
    meters: 553,
    fact: "Towers over Toronto; it held the 'world's tallest freestanding structure' title for decades.",
  },
  {
    name: "One World Trade Center",
    emoji: "🏙️",
    category: "Landmark",
    meters: 541,
    fact: "The tallest building in the Western Hemisphere; its 541 m height nods to 1776 ft.",
  },
  {
    name: "Empire State Building",
    emoji: "🏙️",
    category: "Landmark",
    meters: 443,
    fact: "A New York icon finished in 1931; with its antenna it reaches 443 m.",
  },
  {
    name: "Eiffel Tower",
    emoji: "🗼",
    category: "Landmark",
    meters: 330,
    fact: "Built for the 1889 World's Fair; it stood 300 m until a broadcast antenna pushed it to 330 m.",
  },
  {
    name: "Golden Gate Bridge",
    emoji: "🌉",
    category: "Landmark",
    meters: 227,
    fact: "Its two Art Deco towers rise 227 m above the San Francisco Bay water.",
  },
  {
    name: "Space Needle",
    emoji: "🗼",
    category: "Landmark",
    meters: 184,
    fact: "Built for the 1962 Seattle World's Fair; it was once the tallest structure west of the Mississippi.",
  },
  {
    name: "Washington Monument",
    emoji: "🏛️",
    category: "Landmark",
    meters: 169,
    fact: "The world's tallest stone obelisk, honoring the first US president.",
  },
  {
    name: "London Eye",
    emoji: "🎡",
    category: "Landmark",
    meters: 135,
    fact: "A giant Ferris wheel on the Thames; one full rotation takes about 30 minutes.",
  },
  {
    name: "Big Ben",
    emoji: "🕰️",
    category: "Landmark",
    meters: 96,
    fact: "The clock tower at Westminster (officially the Elizabeth Tower) rises 96 m.",
  },
  {
    name: "Statue of Liberty",
    emoji: "🗽",
    category: "Landmark",
    meters: 93,
    fact: "A gift from France in 1886; from pedestal base to torch it stands 93 m.",
  },
  {
    name: "Taj Mahal",
    emoji: "🕌",
    category: "Landmark",
    meters: 73,
    fact: "The marble mausoleum in Agra; its central dome rises 73 m.",
  },
  {
    name: "Sydney Opera House",
    emoji: "🎭",
    category: "Landmark",
    meters: 65,
    fact: "Its tallest 'sail' reaches 65 m above Sydney Harbour.",
  },
  {
    name: "Colosseum",
    emoji: "🏟️",
    category: "Landmark",
    meters: 48,
    fact: "Rome's ancient arena; at its peak it could hold about 50,000 spectators.",
  },
  {
    name: "Christ the Redeemer",
    emoji: "⛪",
    category: "Landmark",
    meters: 38,
    fact: "The statue itself is 30 m; with its pedestal it reaches 38 m above Rio de Janeiro.",
  },
  {
    name: "Angel Falls",
    emoji: "💧",
    category: "Natural Wonder",
    meters: 979,
    fact: "The world's tallest waterfall, in Venezuela; water plunges nearly a kilometer.",
  },
  {
    name: "Table Mountain",
    emoji: "⛰️",
    category: "Natural Wonder",
    meters: 1085,
    fact: "The flat-topped mountain overlooking Cape Town, often capped by its famous 'tablecloth' of cloud.",
  },
  {
    name: "Sugarloaf Mountain",
    emoji: "⛰️",
    category: "Natural Wonder",
    meters: 396,
    fact: "Rio de Janeiro's famous peak, reached by cable car since 1912.",
  },
  {
    name: "Uluru",
    emoji: "🪨",
    category: "Natural Wonder",
    meters: 348,
    fact: "Australia's great red sandstone monolith; most of its mass lies underground.",
  },
  {
    name: "Cliffs of Moher",
    emoji: "🏞️",
    category: "Natural Wonder",
    meters: 214,
    fact: "Dramatic sea cliffs on Ireland's west coast, home to thousands of nesting seabirds.",
  },
  {
    name: "Victoria Falls",
    emoji: "💦",
    category: "Natural Wonder",
    meters: 108,
    fact: "Twice the height of Niagara; its local name means 'the smoke that thunders'.",
  },
  {
    name: "Niagara Falls",
    emoji: "💦",
    category: "Natural Wonder",
    meters: 51,
    fact: "Shorter than Victoria Falls but far wider in total flow of water.",
  },
  {
    name: "Hyperion (redwood)",
    emoji: "🌲",
    category: "Natural Wonder",
    meters: 116,
    fact: "The tallest known living tree, a coast redwood in California; its exact location is kept secret.",
  },
  {
    name: "Brachiosaurus",
    emoji: "🦕",
    category: "Living Thing",
    meters: 12,
    fact: "A long-necked dinosaur that could browse treetops around 12 m above the ground.",
  },
  {
    name: "Giraffe",
    emoji: "🦒",
    category: "Living Thing",
    meters: 5.5,
    fact: "The tallest living land animal; even a newborn giraffe stands taller than most humans.",
  },
  {
    name: "African elephant",
    emoji: "🐘",
    category: "Living Thing",
    meters: 3.3,
    fact: "The largest living land animal; its shoulder stands about 3.3 m high.",
  },
  {
    name: "Ostrich",
    emoji: "🪶",
    category: "Living Thing",
    meters: 2.7,
    fact: "The tallest and heaviest living bird; it can't fly but can sprint at 70 km/h.",
  },
  {
    name: "Airliner cruise",
    emoji: "✈️",
    category: "Flight",
    meters: 10700,
    fact: "A jet airliner cruises around 10–11 km up; well above the summit of Everest.",
  },
];
