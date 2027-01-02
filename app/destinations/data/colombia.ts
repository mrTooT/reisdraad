import type { Destination } from "../destination.types";
import { good, mixed, poor } from "../schema";

/**
 * De Pacifische kust staat er bewust niet in: een groot deel heeft een rood reisadvies.
 * Alle plekken hieronder liggen buiten rood en oranje gebied (stand 31-12-2026).
 */
export const colombia: Destination = {
  id: "colombia",
  slug: { nl: "colombia", en: "colombia" },
  name: { nl: "Colombia", en: "Colombia" },
  summary: {
    nl: "Koffiebergen, Caribische kust en Amazone in één land.",
    en: "Coffee mountains, Caribbean coast and Amazon in one country.",
  },
  notFor: {
    nl: "Sla Colombia over als je zonder veel uitzoekwerk wilt rondreizen.",
    en: "Skip Colombia if you want to get around without much research.",
  },
  countries: ["CO"],
  dailyBudget: {
    currency: "USD",
    smart: { from: 24, to: 67 },
    comfortable: { from: 67, to: 211 },
    sources: ["budget"],
  },
  weeks: { minimum: 3, ideal: [3, 4], sources: ["route"] },
  interests: ["nature", "hiking", "cities", "culture", "beach", "wildlife"],
  regions: [
    {
      id: "andes",
      name: { nl: "Andes en koffieregio", en: "Andes and coffee region" },
      months: [
        good("mildAndDry"),
        good("mildAndDry"),
        good("mildAndDry"),
        mixed("rainySeason"),
        mixed("rainySeason"),
        mixed("changeable"),
        good("mildAndDry"),
        good("mildAndDry"),
        mixed("changeable"),
        poor("heavyRain"),
        poor("heavyRain"),
        good("mildAndDry"),
      ],
      sources: ["climate", "seasons"],
    },
    {
      id: "caribbean",
      name: { nl: "Caribische kust", en: "Caribbean coast" },
      months: [
        good("drySeason"),
        good("drySeason"),
        good("drySeason"),
        good("drySeason"),
        mixed("afternoonShowers"),
        mixed("afternoonShowers"),
        mixed("afternoonShowers"),
        mixed("afternoonShowers"),
        poor("heavyRain"),
        poor("heavyRain"),
        poor("heavyRain"),
        good("drySeason"),
      ],
      sources: ["climate", "seasons", "months"],
    },
    {
      id: "amazon",
      name: { nl: "Amazone", en: "Amazon" },
      months: [
        mixed("lessRain"),
        mixed("lessRain"),
        mixed("highWater"),
        mixed("highWater"),
        mixed("highWater"),
        mixed("highWater"),
        mixed("highWater"),
        good("lessRain"),
        good("lessRain"),
        good("lowWater"),
        good("lowWater"),
        mixed("lessRain"),
      ],
      sources: ["climate", "seasons"],
    },
  ],
  places: [
    {
      id: "jardin",
      region: "andes",
      name: { nl: "Jardín", en: "Jardín" },
      why: {
        nl: "Een kleurrijk koffiedorp in de bergen, ongeveer drie uur van Medellín. Ga doordeweeks, want in het weekend is het druk.",
        en: "A colourful coffee town in the mountains, about three hours from Medellín. Go midweek, as weekends are busy.",
      },
      sources: ["jardin"],
    },
    {
      id: "minca",
      region: "caribbean",
      name: { nl: "Minca", en: "Minca" },
      why: {
        nl: "Een dorp in de jungle met watervallen en wandelingen, drie kwartier van Santa Marta.",
        en: "A jungle village with waterfalls and hikes, 45 minutes from Santa Marta.",
      },
      sources: ["route"],
    },
    {
      id: "puerto-narino",
      region: "amazon",
      name: { nl: "Puerto Nariño", en: "Puerto Nariño" },
      why: {
        nl: "Een goede plek om de Amazone te zien. In oktober en november staat het water laag en kun je er wandelen en dieren spotten.",
        en: "A good base for the Amazon. Water is low in October and November, which suits hiking and spotting wildlife.",
      },
      sources: ["seasons", "travel-advice"],
    },
  ],
  downsides: [
    {
      text: {
        nl: "Delen van het land hebben een rood of oranje reisadvies. Je route vraagt dus meer uitzoekwerk.",
        en: "The Dutch government advises against travel to parts of the country, so your route takes more research.",
      },
      sources: ["travel-advice"],
    },
    {
      text: {
        nl: "In Bogotá en de steden aan de kust komen berovingen en zakkenrollers voor.",
        en: "Robbery and pickpocketing happen in Bogotá and the coastal cities.",
      },
      sources: ["travel-advice"],
    },
    {
      text: {
        nl: "Reizen over land duurt lang. Van Bogotá naar Salento zit je ongeveer zeven uur in de bus.",
        en: "Travelling overland is slow. Bogotá to Salento takes about seven hours by bus.",
      },
      sources: ["route"],
    },
  ],
  sources: {
    climate: {
      title: "Weather in Colombia",
      publisher: "Colombia Travel",
      url: "https://colombia.travel/en/practical-information/weather",
      checkedAt: "2026-12-31",
    },
    seasons: {
      title: "The best time to visit Colombia",
      publisher: "Lonely Planet",
      url: "https://www.lonelyplanet.com/articles/best-time-to-visit-colombia",
      checkedAt: "2026-12-31",
    },
    months: {
      title: "Best time to visit Colombia",
      publisher: "Responsible Travel",
      url: "https://www.responsibletravel.com/holidays/colombia/travel-guide/best-time-to-visit-colombia",
      checkedAt: "2026-12-31",
    },
    budget: {
      title: "Colombia Travel Budget",
      publisher: "Budget Your Trip",
      url: "https://www.budgetyourtrip.com/colombia/cities",
      checkedAt: "2026-12-31",
    },
    route: {
      title: "De ultieme reisroute voor Colombia",
      publisher: "Reisjunk",
      url: "https://www.reisjunk.nl/colombia/reisroute-tip/",
      checkedAt: "2026-12-31",
    },
    jardin: {
      title: "Jardín, Antioquia",
      publisher: "Colombia Travel",
      url: "https://colombia.travel/en/jardin-antioquia",
      checkedAt: "2026-12-31",
    },
    "travel-advice": {
      title: "Reisadvies Colombia",
      publisher: "NederlandWereldwijd",
      url: "https://www.nederlandwereldwijd.nl/reisadvies/colombia",
      checkedAt: "2026-12-31",
    },
  },
};
