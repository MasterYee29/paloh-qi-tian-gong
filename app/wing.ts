// Local coordinates along the grotto facade and out towards the courtyard.
// Distances are estimates from the walkthrough, in the model's metre scale.
// The grotto opens toward +Z, parallel to the main temple entrance.
// The statue row is perpendicular to it and looks across the lawn toward +X.
export const hillX = -63.6,
  hillZ = -5.1,
  gardenX = -37,
  gardenZ = 28.5;
export const pond = { u: 31.96, v: 5.25, width: 3.52, depth: 2.47 };
export const bridge = { u: 30.12, v: 5.58, half: 2.75 };
export const terrace = {
  height: 4.18,
  edge: -6.8,
  lower: 40.85,
  upper: 38.12,
  descent: 28.2,
  run: 9.24,
};
export const bridgeHeight = (t: number) => 0.075 + 0.53 * (1 - t * t);
