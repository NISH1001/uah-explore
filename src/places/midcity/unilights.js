// The traffic lights of University Drive: six crossings from the MidCity District east to the campus, and the two where the ramps of 255 meet it.
// They run on the clock of all lights in town (src/roads/townlights.js), so the car that drives itself waits at them. University Drive is the main street here.
// A crossing: its middle, how far from it the stop lines are, the name on the mast.
export const LIGHTS = [[-1985, -1957, 29, 'Mid City Dr'], [-1664, -1846, 22, 'Old Monrovia Rd'], [-1124, -1651, 18], [-811, -1546, 20], [-192, -1359, 14], [636, -1308, 17]];
// Where the ramps of 255 meet University Drive: the pole, which way its arm reaches and how far, which way its lamps look, the junction. No street name on them: what is written there is not known.
export const RAMP_MASTS = [[-2223.8, -2055.76, -.33, .94, 12, .94, .33, 'uniEast'], [-2209.61, -2028.76, .31, -.95, 7, -.95, -.31, 'uniEast'], [-2541.73, -2125.88, .32, -.95, 12, -.95, -.32, 'uniWest'], [-2561.81, -2150.59, .33, -.94, 5, .94, .33, 'uniWest']];
const round = (x, z, r) => Array.from({ length: 16 }, (_, i) => [x + r * Math.cos(i * Math.PI / 8), z + r * Math.sin(i * Math.PI / 8)]);
// turned: the main street runs east and west. The two at the ramps end at the stop lines that are painted there: only those who cross the lane for turning left wait.
export const UNI_TOWN = { ...Object.fromEntries(LIGHTS.map(([x, z, r], i) => ['uni' + i, { off: [9, 33, 52, 17, 40, 2][i], turned: true, area: round(x, z, r) }])),
  uniEast: { off: 24, turned: true, area: [[-2207, -2025.8], [-2233.3, -2034.6], [-2226.2, -2054.9], [-2200.4, -2046.3]] }, uniWest: { off: 46, turned: true, area: [[-2564.2, -2157.2], [-2533.3, -2146.7], [-2540, -2126.8], [-2571.1, -2137.4]] } };
