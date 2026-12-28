import { cities, getStateName } from './cities';
import { rateFor, RATE_SOURCE } from './stateRates';

export interface StateData {
  abbr: string;
  name: string;
  slug: string;
  medianPrice: number;
  avgCommission: number;
  listingPct: number;
  buyerPct: number;
  cityCount: number;
  topCities: { city: string; slug: string; medianPrice: number; avgCommission: number }[];
  // Cities of the state that are not in topCities: linked from the state page so every city page has a link from its state.
  otherCities: { city: string; slug: string }[];
}

function buildStates(): StateData[] {
  const map: Record<string, { abbr: string; prices: number[]; commissions: number[]; topCities: StateData['topCities']; otherCities: StateData['otherCities'] }> = {};

  for (const c of cities) {
    if (!map[c.state]) {
      map[c.state] = { abbr: c.state, prices: [], commissions: [], topCities: [], otherCities: [] };
    }
    map[c.state].prices.push(c.medianPrice);
    map[c.state].commissions.push(c.avgCommission);
    if (map[c.state].topCities.length < 6) {
      map[c.state].topCities.push({ city: c.city, slug: c.slug, medianPrice: c.medianPrice, avgCommission: c.avgCommission });
    } else {
      map[c.state].otherCities.push({ city: c.city, slug: c.slug });
    }
  }

  return Object.values(map).map(s => {
    // Example home price for the state: the average of its tracked cities, rounded to the nearest $5,000.
    const medianPrice = Math.round(s.prices.reduce((a, b) => a + b, 0) / s.prices.length / 5000) * 5000;
    const name = getStateName(s.abbr);
    const rate = rateFor(name);
    const avgCommission = rate ? rate.total : Math.round(s.commissions.reduce((a, b) => a + b, 0) / s.commissions.length * 10) / 10;
    const listingPct = rate ? rate.listing : RATE_SOURCE.national.listing;
    const buyerPct = rate ? rate.buyer : RATE_SOURCE.national.buyer;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    return { abbr: s.abbr, name, slug, medianPrice, avgCommission, listingPct, buyerPct, cityCount: s.prices.length, topCities: s.topCities, otherCities: s.otherCities.sort((x, y) => x.city.localeCompare(y.city)) };
  });
}

export const states: StateData[] = buildStates();
