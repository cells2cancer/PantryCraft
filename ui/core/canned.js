// The ways of keeping food, and what living higher up does to canning.
export const WAY = {
  water: ['Water bath canning', 'Jars are boiled in a big pot of water, then keep on the shelf.'],
  pressure: ['Pressure canning', 'This needs a pressure canner. A boiling pot, or an Instant Pot, doesn’t make it safe.'],
  freezer: ['Freezer', 'Not sealed in a canner. Keep it in the freezer.'],
  ferment: ['Fermented', 'It sours in salt over days or weeks. The steps say how to keep it afterwards.'],
  fridge: ['No canner', 'Not sealed in a canner, so it isn’t for the shelf. Keep it in the refrigerator unless the steps say otherwise.'],
  dry: ['Dried', 'Dried until there’s no water left in it, then kept in jars.'],
};
// Standard adjustments from USDA and the National Center for Home Food Preservation, the same ones Ball prints. [most feet, minutes more in boiling water, pounds on a weighted gauge, pounds on a dial gauge]
export const HIGH = [[1000, 0, 10, 11], [2000, 5, 15, 11], [3000, 5, 15, 12], [4000, 10, 15, 12], [6000, 10, 15, 13], [8000, 15, 15, 14], [10000, 20, 15, 15]];
export const band = feet => HIGH.find(h => feet <= h[0]) || null;
export function lift(can, feet) {
  if (feet == null || !(feet >= 0) || !['water', 'pressure'].includes(can)) return ''; const b = band(feet); if (!b) return 'Above 10,000 feet, ask your county extension office.';
  return can === 'water' ? (b[1] ? `at ${feet.toLocaleString('en-US')} feet, add ${b[1]} minutes to the time in the recipe.` : `at ${feet.toLocaleString('en-US')} feet, use the time in the recipe as it is.`) : `at ${feet.toLocaleString('en-US')} feet, use ${b[2]} pounds on a weighted gauge or ${b[3]} on a dial gauge. The minutes stay the same.`;
}
