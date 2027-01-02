import type { Destination } from "../destination.types";
import { good, mixed, poor } from "../schema";

export const japan: Destination = {
  id: "japan",
  slug: { nl: "japan", en: "japan" },
  name: { nl: "Japan", en: "Japan" },
  summary: {
    nl: "Eten, cultuur en natuur, van sneeuw in het noorden tot strand in het zuiden.",
    en: "Food, culture and nature, from snow in the north to beaches in the south.",
  },
  notFor: {
    nl: "Sla Japan over als je vooral goedkoop wilt reizen.",
    en: "Skip Japan if travelling cheaply matters most.",
  },
  countries: ["JP"],
  dailyBudget: {
    currency: "USD",
    smart: { from: 56, to: 142 },
    comfortable: { from: 142, to: 358 },
    sources: ["budget"],
  },
  weeks: { minimum: 2, ideal: [3, 4], sources: ["route-short", "route-long"] },
  interests: ["food", "culture", "cities", "nature", "hiking", "art", "winterSports"],
  regions: [
    {
      id: "hokkaido",
      name: { nl: "Hokkaido", en: "Hokkaido" },
      months: [
        good("snow"),
        good("snow"),
        mixed("snow"),
        mixed("changeable"),
        good("blossom"),
        good("mildSummer"),
        good("mildSummer"),
        good("mildSummer"),
        good("mild"),
        good("autumnColours"),
        mixed("snow"),
        mixed("snow"),
      ],
      sources: ["climate"],
    },
    {
      id: "honshu-shikoku",
      name: { nl: "Honshu en Shikoku", en: "Honshu and Shikoku" },
      months: [
        good("coldAndSunny"),
        good("coldAndSunny"),
        good("mild"),
        good("blossom"),
        good("mild"),
        mixed("rainySeason"),
        mixed("hotAndHumid"),
        poor("hotAndHumid"),
        mixed("typhoons"),
        good("mild"),
        good("autumnColours"),
        good("coldAndSunny"),
      ],
      sources: ["climate"],
    },
    {
      id: "okinawa",
      name: { nl: "Okinawa", en: "Okinawa" },
      months: [
        mixed("coolForBeach"),
        mixed("coolForBeach"),
        mixed("coolForBeach"),
        good("mild"),
        mixed("rainySeason"),
        mixed("rainySeason"),
        good("beachWeather"),
        mixed("typhoons"),
        poor("typhoons"),
        good("beachWeather"),
        good("mild"),
        mixed("coolForBeach"),
      ],
      sources: ["climate"],
    },
  ],
  places: [
    {
      id: "iya-valley",
      region: "honshu-shikoku",
      name: { nl: "Iya-vallei", en: "Iya Valley" },
      why: {
        nl: "Een afgelegen bergvallei op Shikoku met hangbruggen van lianen. Je komt er het makkelijkst met een eigen auto.",
        en: "A remote mountain valley on Shikoku with bridges woven from vines. Easiest to explore with your own car.",
      },
      sources: ["shikoku"],
    },
    {
      id: "shodoshima",
      region: "honshu-shikoku",
      name: { nl: "Shodoshima", en: "Shodoshima" },
      why: {
        nl: "Een eiland met olijfgaarden, kunst in het landschap en een eigen pelgrimsroute langs 88 heilige plekken.",
        en: "An island of olive groves and open-air art, with its own pilgrimage past 88 sacred sites.",
      },
      sources: ["setouchi"],
    },
    {
      id: "drift-ice",
      region: "hokkaido",
      name: { nl: "Drijfijs bij Hokkaido", en: "Drift ice off Hokkaido" },
      why: {
        nl: "In februari drijft er zee-ijs voor de kust. Een goede reden om Japan juist in de winter te kiezen.",
        en: "Sea ice drifts along the coast in February. A good reason to pick Japan in winter.",
      },
      sources: ["climate"],
    },
  ],
  downsides: [
    {
      text: {
        nl: "Een dag kost gemiddeld ruim twee keer zoveel als in Vietnam of Colombia.",
        en: "An average day costs more than twice as much as in Vietnam or Colombia.",
      },
      sources: ["budget", "budget-vietnam", "budget-colombia"],
    },
    {
      text: {
        nl: "Kyoto is zo druk dat de stad sinds maart 2026 een hogere hotelbelasting vraagt, tot 10.000 yen per persoon per nacht bij de duurste hotels.",
        en: "Kyoto is so busy that it raised its hotel tax in March 2026, up to 10,000 yen per person per night at the most expensive hotels.",
      },
      sources: ["kyoto-tax"],
    },
    {
      text: {
        nl: "Rond Golden Week (eind april en begin mei), half augustus en Nieuwjaar reist heel Japan. Boek dan ver vooruit.",
        en: "All of Japan travels around Golden Week (late April and early May), mid-August and New Year. Book well ahead.",
      },
      sources: ["climate"],
    },
  ],
  sources: {
    climate: {
      title: "When to travel",
      publisher: "japan-guide.com",
      url: "https://japan-guide.com/e/e2273.html",
      checkedAt: "2026-12-31",
    },
    budget: {
      title: "Japan Travel Budget",
      publisher: "Budget Your Trip",
      url: "https://www.budgetyourtrip.com/japan",
      checkedAt: "2026-12-31",
    },
    "budget-vietnam": {
      title: "Vietnam Travel Budget",
      publisher: "Budget Your Trip",
      url: "https://www.budgetyourtrip.com/vietnam",
      checkedAt: "2026-12-31",
    },
    "budget-colombia": {
      title: "Colombia Travel Budget",
      publisher: "Budget Your Trip",
      url: "https://www.budgetyourtrip.com/colombia/cities",
      checkedAt: "2026-12-31",
    },
    "route-short": {
      title: "Rondreis door Japan voor 2 weken",
      publisher: "Reisjevrij",
      url: "https://www.reisjevrij.nl/reizen/japan-2-weken-rondreis/",
      checkedAt: "2026-12-31",
    },
    "route-long": {
      title: "Rondreis door Japan voor 3-4 weken",
      publisher: "Reisjevrij",
      url: "https://www.reisjevrij.nl/reisroute-japan-rondreis-per-trein/",
      checkedAt: "2026-12-31",
    },
    shikoku: {
      title: "15 of the best things to do in Shikoku",
      publisher: "Lonely Planet",
      url: "https://www.lonelyplanet.com/articles/top-things-to-do-in-shikoku",
      checkedAt: "2026-12-31",
    },
    setouchi: {
      title: "Why Shikoku should be your destination of choice",
      publisher: "Japan Airlines",
      url: "https://www.jal.co.jp/es/en/guide-to-japan/destinations/articles/multi/why-shikoku-should-be-your-destination-of-choice.html",
      checkedAt: "2026-12-31",
    },
    "kyoto-tax": {
      title: "Kyoto hotel tax to increase in 2026",
      publisher: "Japanspecialist",
      url: "https://japanspecialist.com/w/kyoto-hotel-tax-to-increase-up-to-900-percent-in-2026",
      checkedAt: "2026-12-31",
    },
  },
};
