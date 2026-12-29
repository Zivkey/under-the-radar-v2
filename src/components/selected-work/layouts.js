// How the side cases stand in the row: close together like a deck, nearly as tall as the film shown. d = how many films away from the middle one (0 = the film shown, 1 = next, -1 = previous, never a whole number while moving).
// Everything is in widths of the big case; W is half the stage in the same unit, tall = phone or upright tablet. s size, v veil, a visibility, z what is in front.
const clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) }
const at = (T, k) => { const i = clamp(Math.floor(k), 0, T.length - 2); return mix(T[i], T[i + 1], k - i) }                    // a value between two places
// x, s, yaw, y: values at place 1, 2, 3, 4 (then it runs on in a straight line); tx, ts the same for tall screens; same: both sides turn the same way
const row = (name, note, R) => ({ name, note, room: 'white', arc: 0, bright: 1, at: (d, ad, sg, e, i, o) => {
  const X = o.tall ? R.tx : R.x, S = o.tall ? R.ts : R.s, k = Math.max(0, ad - 1), last = X[X.length - 1], fit = o.tall ? 1 : clamp((o.W - 0.15 - X[0]) / (X[2] - X[0]), 0.9, 1.18), x1 = X[0] + ((k > 3 ? last + (k - 3) * (last - X[2]) : at(X, k)) - X[0]) * fit
  const s0 = o.tall ? 0.84 : 0.95, s1 = at(S, Math.min(k, 3)), yaw = at(R.yaw, Math.min(k, 3)), y1 = R.y ? at(R.y, Math.min(k, 3)) : -0.03, m = smooth(ad * 1.15), c = clamp(o.closed ?? 0, 0, 1)      // closed: passes through the middle without opening up
  const q = { x: sg * (ad < 1 ? X[0] * mix(e, ad, c) + 0.085 * Math.sin(Math.PI * ad) : x1), y: ad < 1 ? mix(mix(0, y1, e) + Math.sin(Math.PI * ad) * 0.03, y1, c) : y1, s: ad < 1 ? mix(mix(s0, s1, e), s1, c) : s1, v: 0.05 * k + (R.v || 0) * k, a: clamp((4.44 - ad) / 0.42, 0, 1), z: -ad + (ad < 0.5 ? 2 : 0), peek: 1 }
  q.yaw = R.same ? -yaw * mix(m, 1, c) : -sg * yaw * mix(m, smooth(ad), c); if (R.same && d < 0) q.z = mix(-ad, ad, clamp(k, 0, 1)) - 0.001 * ad; return q } })
export const LAYOUTS = [
  row('Shelf', '', { x: [0.665, 0.875, 1.075, 1.265], s: [0.82, 0.82, 0.82, 0.82], yaw: [70, 70, 70, 70], y: [-0.012, -0.012, -0.012, -0.012], tx: [0.58, 0.765, 0.95, 1.135], ts: [0.71, 0.71, 0.71, 0.71] }),
]
export const OPEN = 3.7                                                            // seconds the opening takes
