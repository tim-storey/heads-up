// Works out how the phone is held, from deviceorientation angles.
const RAD = Math.PI / 180;

// face: degrees the screen leans. 0 = upright, +90 = facing ceiling, -90 = facing floor.
// side: how sideways the phone is. +1 = its right edge is on top, -1 = its left edge.
export function pose(beta, gamma) {
  const b = beta * RAD, g = gamma * RAD;
  const face = Math.asin(Math.max(-1, Math.min(1, Math.cos(b) * Math.cos(g)))) / RAD;
  return { face, side: -Math.cos(b) * Math.sin(g) };
}

// Same answer from raw accelerometer data, for browsers that don't report angles
// (Firefox on Windows). Returns null while the device is being shaken or dropped.
export function poseFromGravity({ x, y, z }) {
  const g = Math.hypot(x, y, z);
  if (!(g > 5 && g < 16)) return null;
  return { face: Math.asin(z / g) / RAD, side: x / g };
}

export const FIRE = 50;   // lean this far to score or pass
export const REARM = 28;  // come back within this before the next word

// Returns 'right' (screen to floor), 'pass' (screen to ceiling) or null.
export const gesture = face => face < -FIRE ? 'right' : face > FIRE ? 'pass' : null;
export const isUpright = face => Math.abs(face) < REARM;
