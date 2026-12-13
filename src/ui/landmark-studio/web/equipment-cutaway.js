const models = {
  'ST-01': () => import('./equipment-cutaway-st.js'),
  'DP-02': () => import('./equipment-cutaway-vacuum.js'),
  'ET-04': () => import('./equipment-cutaway-vacuum.js'),
  'IM-09': () => import('./equipment-cutaway-vacuum.js'),
  'LI-03': () => import('./equipment-cutaway-optics.js'),
  'IN-05': () => import('./equipment-cutaway-optics.js'),
  'TE-06': () => import('./equipment-cutaway-optics.js'),
  'WC-07': () => import('./equipment-cutaway-wet.js'),
  'CT-08': () => import('./equipment-cutaway-wet.js'),
  'CP-10': () => import('./equipment-cutaway-wet.js'),
  'PK-11': () => import('./equipment-cutaway-package.js'),
  'FT-12': () => import('./equipment-cutaway-test-cell.js'),
};

export async function loadCutaway(id) {
  const load = models[id];
  if (!load) throw new RangeError('Unknown equipment ID: ' + id);
  return (await load()).buildCutaway(id);
}
