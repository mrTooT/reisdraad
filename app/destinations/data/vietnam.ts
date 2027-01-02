import type { Destination } from "../destination.types";
import { good, mixed, poor } from "../schema";

export const vietnam: Destination = {
  id: "vietnam",
  slug: { nl: "vietnam", en: "vietnam" },
  name: { nl: "Vietnam", en: "Vietnam" },
  summary: {
    nl: "Eten, rijstvelden en stille stranden, van noord naar zuid.",
    en: "Food, rice fields and quiet beaches, from north to south.",
  },
  notFor: {
    nl: "Sla Vietnam over als je overal tegelijk zeker wilt zijn van zon.",
    en: "Skip Vietnam if you want guaranteed sun everywhere at once.",
  },
  countries: ["VN"],
  dailyBudget: {
    currency: "USD",
    smart: { from: 24, to: 65 },
    comfortable: { from: 65, to: 183 },
    sources: ["budget"],
  },
  weeks: { minimum: 3, ideal: [3, 4], sources: ["route"] },
  interests: ["food", "nature", "culture", "hiking", "beach", "cities"],
  regions: [
    {
      id: "north",
      name: { nl: "Noord-Vietnam", en: "Northern Vietnam" },
      months: [
        mixed("coldAndMisty"),
        good("mild"),
        good("mild"),
        good("mild"),
        mixed("hotAndHumid"),
        mixed("hotAndHumid"),
        poor("heavyRain"),
        poor("heavyRain"),
        mixed("lessRain"),
        good("coolAndDry"),
        good("coolAndDry"),
        good("coolAndDry"),
      ],
      sources: ["seasons", "rain-days"],
    },
    {
      id: "central",
      name: { nl: "Midden-Vietnam", en: "Central Vietnam" },
      months: [
        mixed("lessRain"),
        good("beachWeather"),
        good("beachWeather"),
        good("beachWeather"),
        good("beachWeather"),
        good("beachWeather"),
        good("beachWeather"),
        mixed("changeable"),
        poor("typhoons"),
        poor("floodRisk"),
        poor("floodRisk"),
        poor("heavyRain"),
      ],
      sources: ["seasons", "rain-days"],
    },
    {
      id: "south",
      name: { nl: "Zuid-Vietnam", en: "Southern Vietnam" },
      months: [
        good("drySeason"),
        good("drySeason"),
        good("drySeason"),
        good("drySeason"),
        mixed("afternoonShowers"),
        poor("heavyRain"),
        poor("heavyRain"),
        poor("heavyRain"),
        mixed("afternoonShowers"),
        mixed("afternoonShowers"),
        mixed("lessRain"),
        good("drySeason"),
      ],
      sources: ["seasons", "rain-days"],
    },
  ],
  places: [
    {
      id: "pu-luong",
      region: "north",
      name: { nl: "Pu Luong", en: "Pu Luong" },
      why: {
        nl: "Rijstvelden, kliffen en watervallen op vier uur van Hanoi, met veel minder bezoekers dan de gebieden eromheen.",
        en: "Rice fields, cliffs and waterfalls four hours from Hanoi, with far fewer visitors than its neighbours.",
      },
      sources: ["unseen"],
    },
    {
      id: "phong-nha",
      region: "central",
      name: { nl: "Phong Nha", en: "Phong Nha" },
      why: {
        nl: "Een rustig stadje bij enorme grotten, die je per boot of te voet bezoekt. Je kunt er ook fietsen en kajakken.",
        en: "A quiet town beside vast caves that you visit by boat or on foot. Good for cycling and kayaking too.",
      },
      sources: ["unseen"],
    },
    {
      id: "con-dao",
      region: "south",
      name: { nl: "Con Dao", en: "Con Dao" },
      why: {
        nl: "Eilanden met stille stranden en een bewogen geschiedenis. Een rustig alternatief voor Phu Quoc.",
        en: "Islands with quiet beaches and a heavy history. A calmer alternative to Phu Quoc.",
      },
      sources: ["off-track"],
    },
  ],
  downsides: [
    {
      text: {
        nl: "Alleen van februari tot en met april is het weer in alle drie de gebieden tegelijk goed.",
        en: "Only from February to April is the weather good in all three regions at once.",
      },
      sources: ["seasons", "rain-days"],
    },
    {
      text: {
        nl: "In oktober en november valt er veel regen in het midden en kan Hoi An overstromen.",
        en: "October and November bring heavy rain to the centre, and Hoi An can flood.",
      },
      sources: ["seasons", "rain-days"],
    },
    {
      text: {
        nl: "Naar minder bekende plekken gaat minder vervoer. Reken op extra reistijd.",
        en: "Lesser-known places have fewer transport options. Allow extra travel time.",
      },
      sources: ["off-track"],
    },
  ],
  sources: {
    seasons: {
      title: "When's the best time to visit Vietnam?",
      publisher: "Rough Guides",
      url: "https://www.roughguides.com/destinations/asia/vietnam/when-to-go/",
      checkedAt: "2026-12-31",
    },
    "rain-days": {
      title: "When is the best time of year to visit Vietnam?",
      publisher: "Culture Trip",
      url: "https://www.theculturetrip.com/asia/vietnam/articles/when-is-the-best-time-of-year-to-visit-vietnam",
      checkedAt: "2026-12-31",
    },
    budget: {
      title: "How much does a trip to Vietnam cost?",
      publisher: "Budget Your Trip",
      url: "https://www.budgetyourtrip.com/vietnam/trip-cost-VN",
      checkedAt: "2026-12-31",
    },
    route: {
      title: "Vietnam reisroute van 3 weken",
      publisher: "Salt in our Hair",
      url: "https://www.saltinourhair.com/nl/vietnam/reisroute-vietnam/",
      checkedAt: "2026-12-31",
    },
    unseen: {
      title: "Where to go to see unseen Vietnam",
      publisher: "Vietnam Tourism",
      url: "https://www.vietnam.travel/things-to-do/where-go-see-unseen-vietnam",
      checkedAt: "2026-12-31",
    },
    "off-track": {
      title: "16 best Vietnam off the beaten track places",
      publisher: "Local Vietnam",
      url: "https://localvietnam.com/blog/top-10-off-the-beaten-track-destinations-in-vietnam/",
      checkedAt: "2026-12-31",
    },
  },
};
