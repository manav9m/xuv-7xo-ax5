/* Everything you are likely to change per car lives here. Colours are matched by eye to the brochure. */
export const PAINTS = [
  { name: 'Everest White', finish: 'Gloss', base: '#bfc3c8', flop: '#a9afb7', chip: '#ffffff', metal: .06, rough: .44, coat: 1, coatRough: .025 },
  { name: 'Desert Myst', finish: 'Metallic', base: '#a99e8f', flop: '#7c7265', chip: '#cbc1b2', metal: .74, rough: .36, coat: 1, coatRough: .03 },
  { name: 'Galaxy Grey', finish: 'Metallic', base: '#4d545b', flop: '#30363d', chip: '#7b838b', metal: .74, rough: .36, coat: 1, coatRough: .028 },
  { name: 'Nebula Blue', finish: 'Metallic', base: '#0a2447', flop: '#061529', chip: '#143c70', metal: .68, rough: .35, coat: 1, coatRough: .025 },
  { name: 'Ruby Velvet', finish: 'Metallic', base: '#430c17', flop: '#20050b', chip: '#651a28', metal: .68, rough: .36, coat: 1, coatRough: .025 },
  { name: 'Midnight Black', finish: 'Metallic', base: '#0b0f1f', flop: '#06080f', chip: '#1f2743', metal: .60, rough: .34, coat: 1, coatRough: .022 },
  { name: 'Stealth Black', finish: 'Gloss', base: '#0c0b0b', flop: '#060606', chip: '#2a2725', metal: .50, rough: .34, coat: 1, coatRough: .02 }
];
export const SCENES = {
  hall: { mode: 0, exposure: 1.16, env: 1.08, refl: 1, bloom: .30, shadowTint: [.94, 1.0, 1.10], lightTint: [1.04, 1.0, .95], contrast: 1.10, vignette: .60, saturation: .98 },
  // photo: file prefix. sunAt: bearing in the photograph and height above the horizon, in degrees
  day: { photo: 'day', mode: 1, exposure: 1.22, pale: .58, env: 1.2, refl: 0, bloom: .10, bg: 1.0, bgMax: 9, sunAt: [216, 20.4], clampSun: 40, sun: 3.2, sunColor: '#ffe9cf', shade: [.40, .46, .58], shadowTint: [.96, 1.0, 1.05], lightTint: [1.02, 1.0, .97], contrast: 1.08, vignette: .20, saturation: 1.12, lamps: 1 },
  dusk: { photo: 'dusk', high: 'dawn_high.webp', mode: 2, exposure: 1.18, pale: .8, env: 1.7, refl: .8, bloom: .22, bg: 1.0, bgMax: 14, sunAt: [57.1, 3.6], clampSun: 26, sun: 3.4, sunColor: '#ffa860', shade: [.50, .54, .68], shadowTint: [.94, 1.0, 1.08], lightTint: [1.05, 1.0, .93], contrast: 1.10, vignette: .40, saturation: 1.06, lamps: 1 },
  night: { photo: 'night', mode: 3, exposure: 1.9, env: 6.0, refl: 1, bloom: .17, bg: 1.0, bgMax: 12, sunAt: [0, 40], clampSun: 40, sun: 1.3, sunColor: '#a9c4ff', sunDir: [-.5, .75, .55], shade: [.45, .5, .6], shadowTint: [.94, 1.0, 1.10], lightTint: [1.04, 1.0, .95], contrast: 1.08, vignette: .42, saturation: 1.04, lamps: 2 }
};
/* How far the photographed place is turned round the car, as a fraction of a full circle. This puts the towers behind the car in the opening view. */
export const TURN = .2442;
/* Notes come from the brochure. */
export const SHOTS = {
  front: { label: 'Front', pos: [-5.3, 1.05, .9], at: [.2, .80, 0], note: 'Piano black grille with talon accents, bi-LED projector headlamps and ice-cube fog lamps.' },
  wheel: { label: 'Wheel', pos: [-1.9, .62, 3.1], at: [.15, .54, .8], note: 'The AX5 wears R17 Versa wheels on 235/65 tyres.' },
  side: { label: 'Side', pos: [1.45, 1.0, 7.9], at: [1.45, .86, 0], note: '4,695 mm long, 1,890 mm wide and 1,755 mm tall with roof rails, on a 2,750 mm wheelbase.' },
  rear: { label: 'Rear', pos: [7.35, 1.3, 3.9], at: [2.15, .88, 0], note: 'Clear-lens LED tail lamps with diamond-inspired inserts, and a rear wiper.' },
  roof: { label: 'Roof', pos: [-2.9, 4.8, 3.95], at: [1.5, .85, 0], note: 'Skyroof panoramic glass, first fitted from the AX5.' }
};
