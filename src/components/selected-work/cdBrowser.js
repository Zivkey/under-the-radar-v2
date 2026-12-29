// Under the Radar, "Selected work": nine clear CD cases that can be browsed. Plain WebGL2, no libraries.
// The clear case is ONE set of 45 rendered pictures shared by all titles (what the plastic lets through + what it adds).
// The disc and the two paper spines are real flat textures placed in perspective underneath, so they stay sharp at every angle.
//
//   const b = new CdBrowser(canvas, { items: [{ key, disc, spine }], base: 'a/', onActive(i), onOpen(i) })
//   b.layout(n) | b.room('white' | 'grey' | 'black') | b.go(i) | b.step(+1) | b.replay() | b.destroy()

import { LAYOUTS, OPEN } from './layouts.js'
const VS = `#version 300 es
in vec2 a; uniform vec4 uR; uniform vec4 uPlane; uniform vec4 uRot; uniform vec3 uPos; uniform vec2 uView; uniform float uSide; uniform vec2 uPit; uniform int uForm; uniform vec3 uMir; out float vF; out vec3 vV; flat out vec3 vN;
out vec2 vP; out vec2 vT;
const float D = 621.63; const vec3 RT = vec3(1.,0.,0.); const vec3 FW = vec3(0.,.99738,-.07239); const vec3 UP = vec3(0.,.07239,.99738); const vec3 CAM = vec3(0.,-620.,45.);
void main(){
  vT = a; vF = 1.; vV = vec3(0.,1.,0.); vN = vec3(0.,-1.,0.); vec2 m = mix(uR.xy, uR.zw, a);
  vec3 p = uSide != 0. ? vec3(uSide, m.x, m.y) : vec3(m.x, uPlane.x, m.y);          // mm in the case
  p.xz += uPlane.yz; vP = m; if(uMir.z>0.){ vF = clamp(1.-(p.z+62.5)*uMir.y,0.,1.); }
  if(uForm==1) p = vec3(m.x, m.y, uPlane.x);                                         // lying strip: top or bottom edge of the case
  if(uForm==2){ vec2 s = vec2(uRot.z*m.x - uRot.w*m.y, uRot.w*m.x + uRot.z*m.y); vec2 c0 = uPos.xy + s*uPos.z; if(uMir.y>0. && uMir.z==0.){ vF = clamp(1.-(c0.y-uMir.x)*uMir.y,0.,1.); c0.y = 2.*uMir.x-c0.y; } gl_Position = vec4(c0/uView*2., 0., 1.); return; }      // straight on the screen
  if(uMir.z>0.){ if(uForm==1) vF = clamp(1.-(p.z+62.5)*uMir.y,0.,1.); p.z = -125.6-p.z; }                    // standing on a mirror: the same case upside down below the floor
  vec3 q = vec3(uRot.x*p.x - uRot.y*p.y, uRot.y*p.x + uRot.x*p.y, p.z); q.yz = vec2(uPit.x*q.y - uPit.y*q.z, uPit.y*q.y + uPit.x*q.z); q -= CAM; vV = q + vec3(clamp(uPos.x/uPos.z,-190.,190.),0.,0.);
  vec3 n0 = uSide!=0. ? vec3(sign(uSide),0.,0.) : vec3(0.,-1.,0.); vN = vec3(uRot.x*n0.x - uRot.y*n0.y, uRot.y*n0.x + uRot.x*n0.y, 0.); vN.yz = vec2(uPit.x*vN.y, uPit.y*vN.y);
  float z = dot(q,FW); vec2 s = vec2(dot(q,RT), dot(q,UP)) * D / z;                 // mm on the screen plane
  s = vec2(uRot.z*s.x - uRot.w*s.y, uRot.w*s.x + uRot.z*s.y);
  vec2 c1 = uPos.xy + s*uPos.z; if(uMir.y>0. && uMir.z==0.){ vF = clamp(1.-(c1.y-uMir.x)*uMir.y,0.,1.); c1.y = 2.*uMir.x-c1.y; } vec2 c = c1 / uView * 2.; float w = z / D; gl_Position = vec4(c*w, 0., w);
}`
const FS = `#version 300 es
precision highp float; precision highp sampler2DArray;
in vec2 vP; in vec2 vT; in float vF; in vec3 vV; flat in vec3 vN; uniform vec2 uGl; out vec4 o; uniform vec4 uPlane; uniform float uSide; uniform vec3 uTn; uniform float uFl;
uniform int uMode; uniform sampler2D uT; uniform sampler2DArray uG; uniform vec4 uF; uniform float uDim; uniform float uA; uniform vec3 uC; uniform float uEdge; uniform vec4 uYf; uniform float uVeil; uniform vec3 uVc; uniform vec2 uSp; uniform vec3 uSh; uniform vec4 uBg; uniform vec2 uRes; uniform float uTm;
float h1(vec2 p){ p = fract(p*vec2(.1031,.1030)); p += dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x); }
const vec3 FW = vec3(0.,.99738,-.07239); const vec3 UP = vec3(0.,.07239,.99738); const vec3 CAM = vec3(0.,-620.,45.);
vec2 look(vec2 p, vec2 cs){ vec3 v = uSide!=0. ? vec3(uSide, p) : vec3(p.x, uPlane.x, p.y); vec3 q = vec3(cs.x*v.x-cs.y*v.y, cs.y*v.x+cs.x*v.y, v.z) - CAM; float z = dot(q,FW); vec2 s = vec2(q.x, dot(q,UP))/z*3.88889; return vec2(.5+s.x, .5 - s.y/.92); }
vec2 glass(vec2 uv, float f){ vec2 b = min(uv, 1.-uv); float k = smoothstep(.0,.0025,min(b.x,b.y)); return mix(vec2(1.,0.), vec2(texture(uG, vec3(uv, f*2.)).r, texture(uG, vec3(uv, f*2.+1.)).r), k); }      // nothing outside the picture
float box(vec2 p, vec2 b, float r){ vec2 d = abs(p)-b+r; return length(max(d,0.)) + min(max(d.x,d.y),0.) - r; }
float shine(){                                                                      // what the plastic mirrors: a big soft light in front, a row of tall window lights behind. Flat to the eye = faint, at a slant = bright, like real plastic
  vec3 V = normalize(vV), Q = reflect(V, vN); float el = degrees(asin(clamp(Q.z,-1.,1.))), A = degrees(atan(abs(Q.x), -Q.y)) + (Q.x<0.?-.34:.34)*el + uGl.y;
  float f = .055 + .945*pow(1.-abs(dot(V,vN)),5.); f = f / (1. + max(0., f - .10)*5.); float big = exp(-pow((A-66.)/7.,2.)), w = smoothstep(96.,112.,A)*(1.-smoothstep(150.,164.,A)), x = fract((A+3.1)/6.6)*6.6;
  float bars = smoothstep(0.,.22,x)*mix(1.,.45,clamp((x-.2)/1.3,0.,1.))*(1.-smoothstep(1.35,1.75,x)) + .5*smoothstep(2.15,2.3,x)*(1.-smoothstep(2.5,2.7,x)); return f*(big*.16 + w*bars)*uGl.x; }
void paint(){
  if(uMode==0){                                                                     // printed disc
    float r = length(vP), w = fwidth(r); float m = clamp((59.3-r)/w+.5,0.,1.)*clamp((r-11.4)/w+.5,0.,1.)*uA;
    vec3 c = texture(uT,mat2(uSp.x,uSp.y,-uSp.y,uSp.x)*(vT*vec2(1.,-1.)+vec2(-.5,.5))+.5).rgb;
    float an = atan(vP.y,vP.x), q = r/59.3; vec3 s = vec3(0.); for(int k=0;k<3;k++){ float f = uSh.x + (float(k)-1.)*.085*q; s[k] = pow(abs(cos(an-f)),46.) + .35*pow(abs(cos(an-f-1.15)),90.); }      // light raking over the disc, split into colours towards the rim
    c = c*(1.+.10*s) + s*uSh.y*(.35+.65*q); c *= 1. - .10*smoothstep(57.2,59.3,r); o = vec4(c*uDim, 1.)*m;
  } else if(uMode==1||uMode==2){                                                    // paper spine: printed side / back
    vec2 q = min(vT,1.-vT)/max(fwidth(vT),vec2(1e-5)); float m = clamp(q.x,0.,1.)*clamp(q.y,0.,1.)*uA; o = vec4((uMode==1?texture(uT,vec2(vT.x,1.-vT.y)).rgb:uC)*uDim,1.)*m;
  } else if(uMode==9){                                                              // a rendered room, a little film grain so dark tones never band
    vec3 c = texture(uT, vec2(vT.x,1.-vT.y)).rgb*uC.x; c += (h1(floor(gl_FragCoord.xy/uC.z)+fract(uTm)*97.)-.5)*.018; o = vec4(c,1.)*uA;
  } else if(uMode==10){                                                             // shadow where a case touches the floor
    vec2 q = (vT-.5)*2.; float r = length(q); float k = exp(-r*r*3.2)*.75+exp(-q.y*q.y*60.)*smoothstep(1.,.72,abs(q.x))*.5; o = vec4(0.,0.,0.,clamp(k,0.,1.)*smoothstep(1.,.8,r)*uA);
  } else if(uMode==11){                                                             // dust in the beam
    float r = length(vT-.5)*2.; o = vec4(uC*exp(-r*r*4.)*smoothstep(1.,.6,r)*uA, 0.);
  } else if(uMode==3){                                                              // soft shadow on the wall behind
    float d = box(vP, vec2(71.,62.5), 3.); float s = 1.-smoothstep(-26.*uEdge,30.*uEdge,d); o = vec4(0.,0.,0., s*s*uC.x*uA*mix(1.,.30,1.-smoothstep(-3.,3.,box(vP-uC.yz,vec2(70.5,62.),2.))));
  } else if(uMode==5){                                                              // the room: a studio wall with one soft light, film grain
    vec2 f = gl_FragCoord.xy/uRes; float asp = uRes.x/uRes.y; vec2 v = (f-vec2(.46,.62))*vec2(asp,1.); float l = exp(-dot(v,v)*1.15), up = smoothstep(0.,.30,f.y)*smoothstep(0.,.24,1.-f.y);
    vec3 c = mix(uBg.rgb, uBg.rgb*mix(uC.x,1.,l), up*uBg.a); if(uC.y>0.) c += uC.y*l*up*vec3(1.,.96,.90); c += (h1(floor(gl_FragCoord.xy/uC.z)+fract(uTm)*97.)-.5)*(uBg.a*.022*up+.004); o = vec4(c,1.);
  } else if(uMode==6){                                                              // the shelf: a thin board, its light top edge and the shadow under it
    float y = vP.y, fx = smoothstep(0.,.16,vT.x)*smoothstep(0.,.16,1.-vT.x), w = fwidth(y); float board = clamp((y+3.2)/w+.5,0.,1.)*clamp((0.-y)/w+.5,0.,1.), top = clamp(y/w+.5,0.,1.)*clamp((1.6-y)/w+.5,0.,1.), sh = y<-3.2?exp((y+3.2)*.16):0.;
    vec3 c = mix(uBg.rgb*uC.x, uC.yyy, top); float m = max(board,top); o = vec4(c*m*fx, max(m, sh*uC.z)*fx);
  } else if(uMode==7){                                                              // top or bottom edge of the case, seen when it tilts
    vec2 e = min(vT,1.-vT)*vec2(142.,10.4); float w7 = max(fwidth(e.y),1e-3), l1 = max(.9,1.6*w7), l2 = max(.5,1.1*w7); float ln = (1.-smoothstep(0.,l1,min(e.y,e.x)))*(.9/l1), md = (1.-smoothstep(0.,l2,abs(e.y-3.4)))*(.5/l2); o = vec4(vec3(.16+.5*ln*smoothstep(.5-w7*.1,.5+w7*.1,vT.y)+.12*md)*uA, mix(1.,.62-.30*ln,uA)); { vec2 a7 = clamp(min(vT,1.-vT)/max(fwidth(vT),vec2(1e-5)),0.,1.); float k7 = a7.x*a7.y; o = vec4(o.rgb*k7, mix(1.,o.a,k7)); }
  } else if(uMode==8){                                                              // the case turned almost edge-on: the rendered picture as it is
    vec2 uv = vec2(.5,.5)+vec2(vP.x,-vP.y/.92)*.0062561; vec2 g = mix(glass(uv,uF.x), glass(uv,uF.y), uF.z); o = vec4(vec3(g.y*(1.+uSh.z*1.6)/(1.+uSh.z*5.*g.y)+(1.-g.x)*uSh.z*.35)*uA, mix(1.,g.x,uA));
  } else {                                                                          // the clear case
    vec2 p0 = look(vP,uYf.xy), p1 = look(vP,uYf.zw), g = mix(glass(p0,uF.x), glass(p1,uF.y), uF.z), ca = vec2(.0016,0.); float inb = step(p0.y,.997)*step(.003,p0.y), hi = mix(texture(uG,vec3(p0+ca,uF.x*2.)).r, texture(uG,vec3(p1+ca,uF.y*2.)).r, uF.z), lo = mix(texture(uG,vec3(p0-ca,uF.x*2.)).r, texture(uG,vec3(p1-ca,uF.y*2.)).r, uF.z);
    vec3 fr = (max(0.,hi-g.x)*vec3(1.,.18,.08) + max(0.,lo-g.x)*vec3(0.,.62,.92))*.30*inb;      // a touch of colour split on the plastic edges
    float e = uSide!=0. ? box(vP, vec2(5.4,62.5), .6) : box(vP, vec2(uEdge,62.5), 1.5), ins = 1.-smoothstep(-.6,.6,e);
    float M = g.x*mix(1., uDim, ins), K = g.y*mix(1.,uDim,.5); M *= 1.-uVeil*ins; K = K*(1.+uSh.z*1.6)/(1.+uSh.z*5.*K) + (1.-g.x)*uSh.z*.55*ins; float hl = shine()*(uSide!=0. ? ins : 1.-smoothstep(-.6,.2,box(vP, vec2(71.,62.5), 1.5))); K += hl; M *= 1.-hl; vec3 ad = (vec3(K)+fr*ins)*(1.-uVeil*ins) + uVeil*ins*uVc; o = vec4(ad*uA, mix(1.,M,uA));                       // white layer over the ones not looked at
  }
}
void main(){ paint(); if(uMode==0||uMode==1||uMode==2){ o.rgb *= uTn; o *= vF*uFl; } else if(uMode==4||uMode==7||uMode==8){ o.rgb *= uTn; float f = vF*uFl; o = vec4(o.rgb*f, mix(1.,o.a,f)); } }`
const mod = (v, n) => ((v % n) + n) % n, clamp = (v, a, b) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t
const ad1 = (P, U) => Math.min(1, Math.max(0, (P.s * 142 / U - 0.62) / 0.32))
const P1 = (s, U) => s * 142 / U
const smooth = (t) => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t) }
const rnd = (i, k) => { const x = Math.sin(i * 127.1 + k * 311.7) * 43758.5453; return (x - Math.floor(x)) * 2 - 1 }
const FR = 45, Y0 = -88, YS = 4, GN = (f) => f < 4 ? 'e' + f : f > 40 ? 'e' + (f - 37) : 'g' + String(f - 4).padStart(2, '0')        // e0..e7 = the nearly edge-on ones
const ROOM = { white: { bg: [1, 1, 1], a: 0.9, low: 0.90, add: 0, veil: [1, 1, 1], sh: 0.30, board: [0.90, 1.0, 0.13], rim: 0, back: 1 }, grey: { bg: [0.80, 0.80, 0.79], a: 1, low: 0.60, add: 0.10, veil: [0.80, 0.80, 0.79], sh: 0.46, board: [0.86, 0.95, 0.26], rim: 0.05, back: 0.85 }, light: { bg: [0.94, 0.94, 0.935], a: 0.95, low: 0.82, add: 0.03, veil: [0.94, 0.94, 0.935], sh: 0.18, board: [0.89, 0.99, 0.16], rim: 0.02, back: 0.95 } /* UTR edit: a pale grey room with soft shadows */, black: { bg: [0.022, 0.022, 0.024], a: 1, low: 0.5, add: 0.085, veil: [0.03, 0.03, 0.032], sh: 0.9, board: [2.6, 0.22, 0.8], rim: 0.62, back: 0.3 }, void: { bg: [0, 0, 0], a: 1, low: 0.5, add: 0.012, veil: [0, 0, 0], sh: 0, board: [2.6, 0.22, 0.8], rim: 0.75, back: 0.45 }, clear: { bg: [0, 0, 0], a: 1, low: 0.5, add: 0.010, veil: [0, 0, 0], sh: 0, board: [2.6, 0.22, 0.8], rim: 1.5, back: 0.6 }, set: { bg: [0, 0, 0], a: 1, low: 0.5, add: 0, veil: [0.012, 0.010, 0.010], sh: 0.55, board: [2.6, 0.22, 0.8], rim: 0.42, back: 0.4 } }

const TURN = -24, CAMD = 3                          // the film shown is turned in depth; CAMD = how far the eye is from the row, in widths of the big case
const outE = (t, p) => 1 - (1 - clamp(t, 0, 1)) ** p, bez = (a, b, c, t) => (1 - t) * (1 - t) * a + 2 * t * (1 - t) * b + t * t * c
const VALS = ['x', 'y', 's', 'yaw', 'pitch', 'roll', 'v', 'a', 'h', 'sp']

const glide = (t) => { t = Math.max(0, Math.min(1, t)) ** 0.86; return t * t * t * (t * (t * 6 - 15) + 10) }, turn = (a) => a - 2 * Math.PI * Math.round(a / (2 * Math.PI))      // slow, fast, slow
const CLEAR_D = 1.98, CLEAR_P = 1.91 // seconds: when the way in front of the main case is free in the opening
export class CdBrowser {
  constructor(canvas, opt) {
    this.c = canvas; this.o = Object.assign({ base: 'a/', veil: 0.3, breakAt: 820, start: 0, layout: 0, room: 'white' }, opt); this.n = this.o.items.length
    this.p = this.o.start; this.goal = this.p; this.hov = -1; this.vel = 0; this.active = -1; this.introT = -1; this.intro = 1; this.lift = new Float32Array(this.n); this.sl = [...Array(this.o.items.length).keys()]; this.trade = this.sl.map(() => null); this.pp = new Float64Array(this.n).fill(this.p); this.lay = this.was = this.o.layout; this.lt = 1; this.over = 0; this.open = 0; this.inX = 0; this.face = new Float32Array(this.n).fill(1); this.vis = new Float32Array(this.n).fill(1); this.gv = 0; this.mv = 0; this.dir = this.mx = this.my = this.tx = this.ty = 0; this.seen = false; this.on = false; this.glass = new Uint8Array(FR); this.glassN = 0; this.q = 1; this.slow = 0; this.stats = { long: 0, frames: 0, ms: [] }
    this.still = matchMedia('(prefers-reduced-motion: reduce)').matches; this.touch = matchMedia('(pointer: coarse)').matches; this.off = []
    this.gl = canvas.getContext('webgl2', { alpha: false, antialias: false, depth: false, stencil: false, powerPreference: 'high-performance' })
    if (!this.gl) { this.failed = true; return }
    this.setup(); this.listen(); this.size()
  }
  setup() {
    const g = this.gl, sh = (t, s) => { const x = g.createShader(t); g.shaderSource(x, s); g.compileShader(x); if (!g.getShaderParameter(x, g.COMPILE_STATUS)) throw new Error(g.getShaderInfoLog(x)); return x }
    const p = this.pr = g.createProgram(); g.attachShader(p, sh(g.VERTEX_SHADER, VS)); g.attachShader(p, sh(g.FRAGMENT_SHADER, FS)); g.bindAttribLocation(p, 0, 'a'); g.linkProgram(p); g.useProgram(p)
    const b = g.createBuffer(); g.bindBuffer(g.ARRAY_BUFFER, b); g.bufferData(g.ARRAY_BUFFER, new Float32Array([0, 0, 1, 0, 0, 1, 1, 1]), g.STATIC_DRAW); const l = g.getAttribLocation(p, 'a'); g.enableVertexAttribArray(l); g.vertexAttribPointer(l, 2, g.FLOAT, false, 0, 0)
    this.u = {}; for (const k of ['uR', 'uPlane', 'uRot', 'uPos', 'uView', 'uSide', 'uMode', 'uT', 'uG', 'uF', 'uDim', 'uA', 'uC', 'uEdge', 'uYf', 'uVeil', 'uVc', 'uSp', 'uSh', 'uBg', 'uRes', 'uTm', 'uPit', 'uForm', 'uMir', 'uTn', 'uFl', 'uGl']) this.u[k] = g.getUniformLocation(p, k)
    g.uniform1i(this.u.uT, 0); g.uniform1i(this.u.uG, 1); g.enable(g.BLEND); g.uniform2f(this.u.uPit, 1, 0); g.uniform3f(this.u.uMir, 0, 0, 0); g.uniform3f(this.u.uTn, 1, 1, 1); g.uniform1f(this.u.uFl, 1)
    this.aniso = g.getExtension('EXT_texture_filter_anisotropic'); this.tex = this.o.items.map(() => ({ a: 0 }))
  }
  // ---- pictures: small ones on phones and tablets; decoded off the main thread, handed to the GPU one per frame, nothing kept in memory after that
  plate(k) { const n = LAYOUTS[k].plate; if (!n || !this.pic1) return null; const key = n + (this.club ? '_t' : ''), P = this.plates ||= {}; if (P[key]) return P[key]; const x = P[key] = { a: 0 }; (async () => { try { const im = await this.pic1(this.o.base + 'r_' + n + (this.club ? '_tall' : this.small ? '_desk_m' : '_desk') + '.webp'); if (this.dead) return; const g = this.gl; x.w = im.width; x.h = im.height; x.t = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, x.t); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, im); for (const [a, b] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D, a, b); im.close(); this.kick() } catch (e) { delete P[key] } })(); return x }
  get small() { return this.touch || Math.min(screen.width, screen.height) < 700 }
  async load() {
    if (this.loading) return; this.loading = true; const t = this.small ? '_m' : '', B = this.o.base, g = this.gl
    const pic = async (u) => { let b; for (let k = 0; ; k++) try { const r = await fetch(u); if (!r.ok) throw new Error(u); b = await r.blob(); break } catch (e) { if (k > 3) throw e; await new Promise((f) => setTimeout(f, 250 * 2 ** k)) }      // a dropped request gets four more tries
      try { return await createImageBitmap(b, { premultiplyAlpha: 'none', colorSpaceConversion: 'none' }) } catch { return await createImageBitmap(b) } }
    this.pic1 = pic; const W = this.small ? 700 : 1000, H = Math.round(W * 0.92); this.gt = g.createTexture(); g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D_ARRAY, this.gt); g.texStorage3D(g.TEXTURE_2D_ARRAY, 5, g.R8, W, H, FR * 2)
    for (const [k, v] of [[g.TEXTURE_MIN_FILTER, g.LINEAR], [g.TEXTURE_MAG_FILTER, g.LINEAR], [g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE], [g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE]]) g.texParameteri(g.TEXTURE_2D_ARRAY, k, v)
    const next = () => new Promise((r) => { let d = 0; const f = () => { if (!d) { d = 1; r() } }; requestAnimationFrame(f); setTimeout(f, 60) })
    const one = async (i) => {
      const it = this.o.items[i], [d, s] = await Promise.all([pic(B + it.disc + '_d' + t + '.webp'), pic(B + it.spine + '_s.webp')]); await next(); if (this.dead) return
      const mk = (im) => { const x = g.createTexture(); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, x); g.texImage2D(g.TEXTURE_2D, 0, g.RGBA8, g.RGBA, g.UNSIGNED_BYTE, im); g.generateMipmap(g.TEXTURE_2D); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_S, g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D, g.TEXTURE_WRAP_T, g.CLAMP_TO_EDGE); if (this.aniso) g.texParameterf(g.TEXTURE_2D, this.aniso.TEXTURE_MAX_ANISOTROPY_EXT, 4); return x }
      const c = document.createElement('canvas'); c.width = 24; c.height = 96; const k = c.getContext('2d', { willReadFrequently: true }); k.drawImage(s, s.width * 0.1, 0, s.width * 0.8, s.height * 0.75, 0, 0, 24, 96); const px = k.getImageData(0, 0, 24, 96).data, q = [0, 1, 2].map((ch) => { const v = []; for (let z = ch; z < px.length; z += 4) v.push(px[z]); return v.sort((a, b) => a - b)[v.length >> 1] })      // the paper's own colour
      const old = this.tex[i]; this.tex[i] = { d: mk(d), s: mk(s), c: [q[0] / 255 * 0.8, q[1] / 255 * 0.8, q[2] / 255 * 0.8], a: old.d ? 1 : 0 }; if (old.d) { g.deleteTexture(old.d); g.deleteTexture(old.s) } d.close(); s.close(); this.kick()
    }
    this.swap = (i, disc) => { this.o.items[i].disc = this.o.items[i].spine = disc; return one(i) }
    const case1 = async (f) => { const im = await pic(B + GN(f) + t + '.webp'); await next(); if (this.dead) return; g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D_ARRAY, this.gt); g.pixelStorei(g.UNPACK_ROW_LENGTH, 0)
      const [m, k] = await Promise.all([createImageBitmap(im, 0, 0, W, H), createImageBitmap(im, W, 0, W, H)]); im.close(); g.activeTexture(g.TEXTURE1); g.texSubImage3D(g.TEXTURE_2D_ARRAY, 0, 0, 0, f * 2, W, H, 1, g.RED, g.UNSIGNED_BYTE, m); g.texSubImage3D(g.TEXTURE_2D_ARRAY, 0, 0, 0, f * 2 + 1, W, H, 1, g.RED, g.UNSIGNED_BYTE, k); m.close(); k.close(); this.glass[f] = 1; this.glassN++; if (this.glassN === FR) { g.generateMipmap(g.TEXTURE_2D_ARRAY); g.texParameteri(g.TEXTURE_2D_ARRAY, g.TEXTURE_MIN_FILTER, g.LINEAR_MIPMAP_LINEAR) } this.kick()      // smaller copies keep thin edges clean on small cases
      }
    const run = async (jobs, k) => { const L = jobs.slice(); await Promise.all(Array.from({ length: k }, async () => { while (L.length && !this.dead) await L.shift()() })) }
    const order = [...Array(FR).keys()].sort((a, b) => Math.min(Math.abs(a - 22), Math.abs(Math.abs(a - 22) - 14)) - Math.min(Math.abs(b - 22), Math.abs(Math.abs(b - 22) - 14)))
    try { await run([...this.o.items.keys()].map((i) => () => one(mod(this.o.start + (i % 2 ? (i + 1) / 2 : -i / 2), this.n))).concat(order.map((f) => () => case1(f))), 4); this.ready = true; this.o.onReady?.(); this.kick(); for (let k = 0; k < LAYOUTS.length; k++) { if (this.dead) return; this.plate(k); await new Promise((f) => setTimeout(f, 350)) } } catch (e) { this.o.onError?.(e) }
  }
  // ---- size and places
  size() {
    const r = this.c.getBoundingClientRect(); this.W = r.width || 1; this.H = r.height || 1; this.club = this.W < this.o.breakAt || innerHeight > innerWidth
    const dpr = Math.min(devicePixelRatio || 1, 2) * this.q, w = Math.round(this.W * dpr), h = Math.round(this.H * dpr); if (this.c.width !== w || this.c.height !== h) { this.c.width = w; this.c.height = h; this.gl.clearColor(1, 1, 1, 1); this.gl.clear(this.gl.COLOR_BUFFER_BIT) } this.kick()
  }
  pose(L, i, d, t, closed = 0) {
    const ad = Math.abs(d), sg = d < 0 ? -1 : 1, e = smooth(ad), U = this.U(), o = { W: this.W / 2 / U, H: this.H / 2 / U, tall: this.club, closed, open: this.open, t: this.still ? 0 : t, mx: this.mx, my: this.my }, q = { pitch: 0, roll: 0, v: 0, a: 1, h: 0, z: -ad, ...LAYOUTS[L].at(d, ad, sg, e, i, o) }
    // the film shown: turned in depth, follows the hand in every direction
    const f = (1 - e) * (1 - closed), k = this.over, sway = this.still ? 0 : 1; if (ad > 0.98 && !closed) this.face[i] = d > 0 ? -1 : 1; q.yaw += f * (TURN * this.face[i] + this.mx * mix(6, 22, k) + Math.sin(t * 0.42) * 2.2 * sway); q.pitch += f * (-this.my * mix(3, 13, k) + Math.sin(t * 0.33 + 1) * 1.4 * sway)
    if (q.y2) q.y += q.y2; if (this.club && LAYOUTS[L].fit) { const k = Math.min(1, o.H / LAYOUTS[L].fit); q.x *= k; q.y *= k; q.s *= k }      // a short stage (upright tablet) gets the whole arrangement smaller
    q.x *= U; q.y = q.y * U + this.H * (this.club ? 0.06 : 0.055); q.s *= U / 142; return q
  }
  film(k) { return this.sl.indexOf(mod(Math.round(k), this.n)) }                        // which film stands at that place
  snap() { return this.pl.map((P) => ({ ...P })) }
  speed() { return this.pl.map((P, i) => { const O = this.pl0?.[i], v = {}; for (const c of ['x', 'y', 's', 'yaw']) v[c] = O && Math.abs(P.x - O.x) < this.W * 0.3 ? (P[c] - O[c]) / (this.fdt || 0.016) : 0; return v }) }
  // a far case was clicked: it is pulled out towards you and put down in the middle, the others close the gap
  jump(i, g, d) {
    const w = this.snap()
    { const sg = Math.sign(d), D = Math.abs(d), at = (m) => mod(g + m * sg, this.n), F = [...Array(D + 1).keys()].map((m) => this.film(g + m * sg)); const lead = {}; F.forEach((f, m) => { const up = m === D; this.sl[f] = up ? at(0) : at(m + 1); if (up) this.face[f] = -sg; this.trade[f] = { t: 0, lead, up, main: m === 0, sg, wait: up ? 0 : m === 0 ? 0.06 : 0.10 + 0.07 * (D - 1 - m), w: w[f] } }) }      // the ones in between move up by one and close the gap
    this.kick()
  }
  lens(q, X, Y, Z) { const m = CAMD / (CAMD - Z); q.x = X * m; q.y = this.cy() + (Y - this.cy()) * m; q.s *= m; q.h = Math.max(q.h, Z); return q }              // a point in the real space in front of the row, seen by the eye
  place(i, t) {
    const n = this.n, d = mod(this.sl[i] - this.pp[i] + n / 2, n) - n / 2, U = this.U(), spin = (x) => (x < 0 ? -1 : 1) * smooth(Math.abs(x)) * 2 * Math.PI; let q = this.pose(this.lay, i, d, t); const k = smooth(this.lt)
    if (this.lt < 1) { const w = this.pose(this.was, i, d, t); for (const c of ['x', 'y', 's', 'yaw', 'pitch', 'roll', 'v', 'a']) q[c] = mix(w[c], q[c], k); if (k < 0.5) q.z = w.z }
    q.sp = spin(d)
    const M = this.trade[i]; if (M) {
      const w = M.w, T = clamp((M.t - M.wait) / (1 - (M.up ? 0 : 0.28)), 0, 1), k = glide(T), z = q.z, B = {}; for (const c of VALS) B[c] = mix(w[c], q[c], k); B.sp = mix(w.sp, w.sp + turn(q.sp - w.sp) + (M.up ? -M.sg * 2 * Math.PI : 0), k)
      if (M.up) {
        const x = smooth((T - 0.17) / 0.80), out = 0.60 * smooth(T / 0.46) * (1 - smooth((T - 0.42) / 0.58)), aside = M.sg * 0.12 * U * smooth(T / 0.26) * (1 - smooth((T - 0.18) / 0.5))
        B.yaw = mix(w.yaw, q.yaw, smooth((T - 0.19) / 0.78)); B.s = mix(w.s, q.s, smooth((T - 0.25) / 0.75)); this.lens(B, mix(w.x, q.x, x) * (1 - out / CAMD * smooth((T - 0.17) / 0.4)) + aside, mix(w.y, q.y, x) + out * 0.05 * U, out); B.pitch += 6 * Math.sin(Math.PI * smooth(T))
        if (!M.lead.free) { const wd = (P) => (71 * Math.cos(P.yaw * Math.PI / 180) + 6) * P.s; const hid = this.pl.some((P, j) => j !== i && P.a > 0.05 && P.z > w.z && Math.abs(P.x) < this.W / 2 + wd(P) && Math.abs(P.x - B.x) < wd(P) + wd(B)); if (!hid || T > 0.34) { M.lead.free = true } } B.z = M.lead.on ? 60 : w.z
      } else { if (M.main) { B.yaw = mix(w.yaw, q.yaw, smooth(T / 0.86)); B.s = mix(w.s, q.s, smooth(T / 0.9)) } B.z = M.main ? (M.lead.on ? 20 : Math.max(20, w.z)) : M.lead.on ? z : w.z }
      B.peek = q.peek; q = B }
    q.veil = q.v
    if (!this.introDone && this.introT >= 0 && !this.still) q = this.enter(q, d, U)
    const E = this.mend; if (E) {                                                    // carry on from where it was; a case that has to change sides fades out at one edge and in at the other, never across the screen
      const w = { ...E.w[i] }, k = glide(E.t), roll = (1 - Math.exp(-7 * E.t * 0.8)) / 7; for (const c in E.v[i]) w[c] += E.v[i][c] * roll      // it keeps the speed it had and eases out of it
      const m = (E.m ||= {})[i] ||= { q: E.intro ? q : w, sp: w.sp }, side = (a, b) => a * b < 0 && Math.abs(a) > this.W * 0.3 && Math.abs(b) > this.W * 0.3; if (m.cut === undefined && side(m.q.x, q.x)) { m.cut = E.t; m.old = m.q } if (m.cut === undefined || E.t - m.cut > 0.2) m.q = { ...q }
      m.sp += turn(q.sp - m.sp); const f = m.cut === undefined ? -1 : (E.t - m.cut) / 0.2, to = f >= 0 && f < 1 ? m.old : q, kk = f >= 1 ? 1 : k, z = q.z, a = q.a; q = { ...q }; for (const c of VALS) q[c] = mix(w[c], to[c], kk); q.sp = mix(w.sp, m.sp, kk); if (f >= 0) q.a = f < 1 ? q.a * (1 - f) : a * smooth((E.t - m.cut - 0.2) / 0.25); q.z = z; q.veil = q.v }
    return q
  }
  // ---- the opening: every case has its own start, its own road through the space and its own landing
  enter(q, d, U) {
    const T = this.iT || 0, e = Math.round(d), E = Math.abs(e), N = this.club ? 2 : 3, W = this.W / 2, fy = q.y, fs = q.s, fy0 = q.yaw, main = e === 0, z0 = q.z, own = rnd(e + 11, 3)
    const wide = main ? q.x : Math.sign(e) * (this.club ? 0.60 + 0.33 * (E - 1) : 0.70 + 0.34 * (E - 1)) * U, fx = mix(wide, q.x, smooth((T - 2.35) / 1.35))
    const c = outE(T / 1.7, 3.2), g = glide((T - 0.62 - (N + 1 - Math.min(E, N + 1)) * 0.13 - (e < 0 ? 0.05 : 0)) / (main ? 1.75 : 1.55)), Zp = -0.75, S = 0.70 * U / 142, clear = this.club ? CLEAR_P : CLEAR_D, h = main ? glide((T - clear + 0.29) / 1.4) : g, sway = main ? 0.13 * U * Math.sin(Math.PI * smooth((T - clear + 1.00) / 1.65)) : 0, px = mix(-(W + 1.1 * U) * (CAMD - Zp) / CAMD, -0.02 * U, c) + d * 0.092 * U, bump = Math.sin(Math.PI * h) * (main ? 0.34 : 0.30 + 0.16 * own)
    q.s = main ? mix(mix(S, 0.80 * U / 142, g), fs, h) : mix(S, fs, g); q.yaw = mix(-70, fy0, main ? smooth(g * 1.05) : g); q.a = mix(1, q.a, smooth((g - 0.5) * 2)); q.sp -= (1 - c) * 9 + (1 - g) * (main ? 5 : 2.5); q.pitch -= bump * 9; this.lens(q, mix(px, fx, g) + sway, mix(this.cy(), fy, g), Zp * (1 - (main ? mix(g * 0.85, 1, h) : g)) + bump); q.z = main ? (T < clear ? -0.01 : 9) : T < 2.42 ? -d * 0.5 : z0; q.veil = q.v; return q
  }
  U() { return this.club ? Math.min(this.W * 0.66, this.H * 0.50, 580) : Math.min(this.W * 0.355, this.H * 0.70) }
  layout(k) { if (k === this.lay) return; this.was = this.lay; this.lay = k; this.lt = 0; this.tapped = -1; this.kick() }
  look() { const L = this.lt < 0.5 ? LAYOUTS[this.was] : LAYOUTS[this.lay]; return L.plate ? 'set' : (L.bright && (L.pick || L.room) === 'black') ? 'clear' : L.pick || L.room }
  room(k) { LAYOUTS[this.lay].pick = k; this.kick() }
  // ---- drawing
  ground(P, i, k, w) { const L = LAYOUTS[k]; if (!L.ground || w < 0.01) return; const g = this.gl, u = this.u, U = this.U(), o = { tall: this.club }, s = P.s * 142 / U, r = P.roll * Math.PI / 180, y = P.yaw * Math.PI / 180, hw = Math.abs(Math.cos(r)) * (71 * Math.abs(Math.cos(y)) + 6) + Math.abs(Math.sin(r)) * 63, hh = Math.abs(Math.cos(r)) * 62.5 + Math.abs(Math.sin(r)) * (71 * Math.abs(Math.cos(y)) + 5.4), gy = this.cy() + L.ground(o, s * (L.lie && Math.abs(P.roll) > 45 ? 1.11 : 1)) * U, d = Math.max(0, (P.y - hh * P.s - gy) / U); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform1f(u.uA, w * P.a * (L.line ? 0 : 0.95) * Math.exp(-d * 9)); let px = P.x, py = gy, an = 0; if (Math.abs(P.roll) < 8) { const A = this.foot(P, -71), B = this.foot(P, 71); px = (A[0] + B[0]) / 2; py = Math.min(gy + 12 * P.s, (A[1] + B[1]) / 2); an = Math.atan2(B[1] - A[1], B[0] - A[0]) } g.uniform1i(u.uForm, 2); g.uniform4f(u.uRot, 1, 0, Math.cos(an), Math.sin(an)); g.uniform3f(u.uPos, px, py, P.s); g.uniform4f(u.uR, -hw * 1.32, -13 - d * 60, hw * 1.32, 11 + d * 40); g.uniform1i(u.uMode, 10); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.uniform1i(u.uForm, 0); return gy }
  foot(P, x) { const y = P.yaw * Math.PI / 180, qx = Math.cos(y) * x, qy = Math.sin(y) * x + 620, qz = -62.5 - 45, z = qy * 0.99738 - qz * 0.07239, k = 621.63 / z * P.s; return [P.x + qx * k, P.y + (qy * 0.07239 + qz * 0.99738) * k] }
  cy() { return this.H * (this.club ? 0.06 : 0.055) }
  case1(P, i, t) {
    const g = this.gl, u = this.u, T = this.tex[i]; if (!T.d) return; const a = P.a * T.a; if (a < 0.004) return
    const L = this.lift[i], yaw = clamp(P.yaw, -72, 72), thin = false, pt = clamp(P.pitch, -60, 60) * Math.PI / 180, y = yaw * Math.PI / 180, r = P.roll * Math.PI / 180, s = P.s, Y = P.y + (P.peek ? 7 * L * P.s : 0), half = 80 * s; if (Math.abs(P.x) - half * 1.2 > this.W / 2) return
    g.uniform4f(u.uRot, Math.cos(y), Math.sin(y), Math.cos(r), Math.sin(r)); g.uniform1f(u.uA, a); const rm = ROOM[this.look()]; g.uniform2f(u.uPit, Math.cos(pt), Math.sin(pt)); g.uniform1i(u.uForm, 0); g.uniform3f(u.uSh, 1.05 + (yaw * 0.030 + pt * 2.4), 0.20 * (this.still ? 0.6 : 1) * clamp(1 - Math.abs(yaw) / 90, 0, 1), rm.rim); const pos = (dx, dy, k = 1) => g.uniform3f(u.uPos, P.x + dx * s, Y + dy * s, s * k), dim = 1, draw = (m) => { g.uniform1i(u.uMode, m); g.drawArrays(g.TRIANGLE_STRIP, 0, 4) }
    g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform1f(u.uSide, 0); g.uniform1f(u.uDim, dim); g.uniform1f(u.uVeil, P.veil); g.uniform2f(u.uSp, Math.cos(P.sp), Math.sin(P.sp))
    const hh = clamp(P.h || 0, 0, 1.4), sx = 5 + 26 * hh, sy = -15 - 58 * hh; const bl = 1 + 1.3 * clamp(hh, 0, 1); pos(sx, sy, 1 + 0.12 * hh); g.uniform1f(u.uEdge, bl); g.uniform4f(u.uR, -76 - 32 * bl, -68 - 32 * bl, 76 + 32 * bl, 68 + 32 * bl); g.uniform4f(u.uPlane, 0, 0, 0, 0); g.uniform3f(u.uC, rm.sh * Math.max(0, 1 - 1.4 * P.veil) * (1 - 0.72 * clamp(hh, 0, 1)), -sx / Math.max(0.3, Math.cos(y)), -sy);      // the further a case is from the wall, the further away and softer its shadow
    if (!thin && !this.mir) { const F = LAYOUTS[this.lay]; if (F.flat) { const h = ad1(P, this.U()); pos(6 + 16 * h, -8 - 22 * h, 1.0 + 0.10 * h); g.uniform3f(u.uC, 0.95 - 0.30 * h, -6 - 16 * h, 8 + 22 * h) } if (!F.ground || F.flat) draw(3) } pos(0, 0)
    const spine = (sd, back) => { const f = sd < 0 ? 4 : -3.95; g.uniform1f(u.uSide, sd * 69.45); g.uniform4f(u.uR, f, -59, -f + (sd < 0 ? 0.05 : 0.05), 59); if (back) { g.uniform3f(u.uC, ...T.c.map((v) => v * rm.back)); draw(2) } else { g.bindTexture(g.TEXTURE_2D, T.s); draw(1) } g.uniform1f(u.uSide, 0) }
    g.activeTexture(g.TEXTURE0); const near = yaw > 0 ? -1 : 1; const bk = smooth((Math.abs(yaw) - 1) / 7), fa = (k) => g.uniform1f(u.uA, a * k); if (bk > 0) { fa(bk); spine(-near, true); fa(1) }
    g.uniform4f(u.uR, -60, -60, 60, 60); g.uniform4f(u.uPlane, -0.75, 5.5, 0, 0); g.bindTexture(g.TEXTURE_2D, T.d); if (Math.abs(yaw) < 84) draw(0); g.uniform4f(u.uPlane, 0, 0, 0, 0); if (Math.abs(yaw) > 6.4) { fa(smooth((Math.abs(yaw) - 6.4) / 3)); spine(near, false); fa(1) }
    const q = (yaw - Y0) / YS; let f0 = clamp(Math.floor(q), 0, FR - 1), f1 = Math.min(f0 + 1, FR - 1), k = q - f0; const have = (f) => { for (let z = 0; z < FR; z++) { if (this.glass[f - z]) return f - z; if (this.glass[f + z]) return f + z } return -1 }
    const eye = 620 * Math.sin(pt) + 45 * Math.cos(pt), over = (Math.abs(eye) - 62.5) / 620; if (over > 0) { const top = eye > 0 ? 1 : -1; fa(smooth(over / 0.04)); g.uniform1i(u.uForm, 1); g.uniform4f(u.uPlane, top * 62.5, 0, 0, 0); g.uniform4f(u.uR, -71, -5.2, 71, 5.2); g.blendFunc(g.ONE, g.SRC_ALPHA); draw(7); fa(1); g.uniform1i(u.uForm, 0); g.uniform4f(u.uPlane, 0, 0, 0, 0) }
    if (!this.ready) { f0 = have(f0); f1 = have(f1) } if (f0 < 0) return; const c = (f) => (Y0 + f * YS) * Math.PI / 180, ex = 5.4 * Math.abs(Math.tan(y))
    g.uniform4f(u.uYf, Math.cos(c(f0)), Math.sin(c(f0)), Math.cos(c(f1)), Math.sin(c(f1))); g.uniform4f(u.uF, f0, f1, k, 0); g.uniform1f(u.uEdge, 71 + ex); g.uniform4f(u.uR, -(73 + ex), -65, 73 + ex, 65); g.blendFunc(g.ONE, g.SRC_ALPHA); g.uniform2f(u.uGl, this.sheen ?? 3.2, 5 * L); const n = near, rx = 73 + ex, sd = Math.abs(yaw) > 6.575; g.uniform4f(u.uPlane, -5.2, 0, 0, 0); g.uniform4f(u.uR, sd && n < 0 ? -71 : -rx, -65, sd && n > 0 ? 71 : rx, 65); draw(4); g.uniform4f(u.uPlane, 0, 0, 0, 0)
    if (sd) { g.uniform1f(u.uSide, n * 71); g.uniform4f(u.uR, n < 0 ? 6.4 : -5.2, -65, n < 0 ? -5.2 : 6.4, 65); draw(4); g.uniform1f(u.uSide, 0) }
  }
  frame = (now) => {
    this.raf = 0; if (this.dead || !this.on) return; const raw = now - (this.last || now), dt = this.fdt = clamp(raw / 1000, 0.001, 0.05); this.last = now
    if (raw > 0 && raw < 400) { const S = this.stats; S.frames++; S.ms.push(raw); if (S.ms.length > 240) S.ms.shift(); if (raw > 34) S.long++; if (this.ready && this.introDone) this.adapt(raw) }      // a slow device draws fewer pixels, never fewer frames
    const first = this.tex[this.film(this.goal)]
    if (this.introT < 0 && this.seen && first.d && this.glassN > 30 && this.tex.every((x) => x.d)) { this.introT = now; this.inX = 1; this.base = this.goal; this.o.onIntro?.(false); if (this.still) this.introDone = true }
    if (this.introT >= 0 && !this.introDone) {
      const T = this.iT = (now - this.introT) / 1000, L = OPEN; this.p = this.base; if (this.drag || this.goal !== this.base) { if (this.pl) this.mend = { t: 0, intro: 1, v: this.speed(), w: this.snap() }; this.introDone = true; this.lt = 1 } else { if (T > L * 0.62) this.say(); if (T >= L) this.introDone = true }
      this.pp.fill(this.p)
    } else if (this.introT >= 0) { this.say(); this.follow(dt); }
    this.dir += (clamp((this.p - (this.lp ?? this.p)) / dt * 1.2, -1, 1) - this.dir) * (1 - Math.exp(-dt * 14)); this.lp = this.p; const sm = 1 - Math.exp(-dt * 5); this.mx += (this.tx - this.mx) * sm; this.my += (this.ty - this.my) * sm
    for (let i = 0; i < this.n; i++) { const a = Math.abs(mod(this.sl[i] - this.p + this.n / 2, this.n) - this.n / 2); this.pp[i] += (this.p - this.pp[i]) * (1 - Math.exp(-dt * 30 / (1 + 0.55 * a))) }       // the move runs down the rack like a ripple
    if (this.lt < 1) this.lt = Math.min(1, this.lt + dt / 1.1)
    const cp = this.pl?.[this.active < 0 ? 0 : this.active], on = this.hov >= 0 && this.hov === this.active && !this.drag ? 1 : 0; this.over += (on - this.over) * (1 - Math.exp(-dt * 4)); { const w = this.introDone && Math.abs(this.goal - this.p) < 0.3 && (on || this.tapped === this.active) ? 1 : 0; this.open += (w - this.open) * (1 - Math.exp(-dt * (w ? 4.5 : 7))) } if (cp && this.ptr) { const h = 75 * cp.s; this.tx = clamp((this.ptr[0] - cp.x) / h, -1, 1); this.ty = clamp((this.ptr[1] - cp.y) / h, -1, 1) } else this.tx = this.ty = 0
    let busy = !this.still || this.introT < 0 || !this.introDone || Math.abs(this.goal - this.p) > 0.0005 || !!this.drag
    for (let i = 0; i < this.n; i++) { const w = i === this.hov && i !== this.active && !this.drag && this.introDone ? 1 : 0; this.lift[i] += (w - this.lift[i]) * (1 - Math.exp(-dt * 11)); if (Math.abs(w - this.lift[i]) > 0.002) busy = true; const T = this.tex[i]; if (T.d && T.a < 1) { T.a = Math.min(1, T.a + dt * 4); busy = true } }
    for (let i = 0; i < this.n; i++) { const M = this.trade[i]; if (M) { busy = true; M.lead.on = M.lead.free; M.t += dt / (this.still ? 0.01 : 1.75); if (M.t >= 1 + M.wait) this.trade[i] = null } }
    if (this.mend) { busy = true; if ((this.mend.t += dt / 0.8) >= 1) this.mend = null }
    this.draw(now / 1000); const act = this.film(this.p); if (act !== this.active && this.said) { this.active = act; this.o.onActive?.(act) }
    if (busy) this.kick()
  }
  adapt(ms) {                                                                        // looks at 90 frames at a time; if fewer pixels do not help, the full picture comes back for good
    if (this.fixed) return; const A = this.ad ||= []; A.push(ms); if (A.length < 90) return; const m = A.sort((a, b) => a - b)[45]; this.ad = null
    if (this.tried) { if (m > this.tried * 0.85) { this.q = 1; this.fixed = true; this.size() } else if (m > 21 && this.q > 0.7) { this.tried = m; this.q -= 0.15; this.size() } else this.fixed = true } else if (m > 21) { this.tried = m; this.q = 0.8; this.size() }
  }
  say() { if (!this.said) { this.said = true; this.o.onIntro?.(true) } }
  follow(dt) {                                                                       // a soft spring: gathers speed, lands, settles
    if (this.drag) { this.vel = 0; return } for (let k = 0; k < 4; k++) { this.vel += ((this.goal - this.p) * 44 - this.vel * 12.6) * dt / 4; this.p += this.vel * dt / 4 }
    if (Math.abs(this.goal - this.p) < 0.0004 && Math.abs(this.vel) < 0.004) { this.p = this.goal; this.vel = 0 }
  }
  draw(t) {
    const g = this.gl, u = this.u, rm = ROOM[this.look()]; g.viewport(0, 0, this.c.width, this.c.height); g.uniform2f(u.uView, this.W, this.H); g.uniform2f(u.uRes, this.c.width, this.c.height); g.uniform1f(u.uTm, this.still ? 0 : Math.floor(t * 24) * 0.0371)
    const quad = (m, x0, y0, x1, y1, X, Y, S) => { g.uniform1i(u.uForm, 2); g.uniform4f(u.uRot, 1, 0, 1, 0); g.uniform3f(u.uPos, X, Y, S); g.uniform4f(u.uR, x0, y0, x1, y1); g.uniform1i(u.uMode, m); g.drawArrays(g.TRIANGLE_STRIP, 0, 4); g.uniform1i(u.uForm, 0) }
    g.disable(g.BLEND); g.uniform1f(u.uSide, 0); g.uniform1f(u.uFl, 1); g.uniform3f(u.uMir, 0, 0, 0); g.uniform4f(u.uBg, ...rm.bg, rm.a); g.uniform3f(u.uC, rm.low, rm.add, this.c.width / this.W); quad(5, -0.5, -0.5, 0.5, 0.5, 0, 0, Math.max(this.W, this.H)); g.enable(g.BLEND)
    const room = (k, a) => { const L = LAYOUTS[k], X = this.plate(k); if (!X || !X.t || a < 0.004) return; X.a = Math.min(1, X.a + (this.fdt || 0.016) * 2.2); if (X.a < 1) this.kick(); const U = this.U(), w0 = (this.club ? 1.8 : 3.6) * U, h0 = w0 * X.h / X.w, my = this.cy() + (L.k?.({ tall: this.club }) ?? 0) * U, sc = Math.max(1, this.W / w0, (this.H / 2 + Math.abs(my)) * 2 / h0); g.activeTexture(g.TEXTURE0); g.bindTexture(g.TEXTURE_2D, X.t); g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform1f(u.uA, a * X.a); g.uniform3f(u.uC, L.dust && !this.still ? 1 + 0.05 * Math.sin(t * 23) * Math.sin(t * 7.3) : 1, 0, this.c.width / this.W); quad(9, -w0 / 2, -h0 / 2, w0 / 2, h0 / 2, 0, my, sc) }
    const kl = smooth(this.lt); if (this.lt < 1) room(this.was, 1); if (this.lt < 1 && !LAYOUTS[this.lay].plate) { g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); } room(this.lay, this.lt < 1 ? kl : 1)
    if (this.introT < 0) return; g.uniform3f(u.uVc, ...rm.veil); if (this.gt) { g.activeTexture(g.TEXTURE1); g.bindTexture(g.TEXTURE_2D_ARRAY, this.gt) }
    const U = this.U(), y0 = this.H * (this.club ? 0.06 : 0.055), board = (k, a) => { const f = LAYOUTS[k].floor?.({ tall: this.club }); if (!f || a < 0.01) return; for (const y of [f[0], f[2]]) if (y !== undefined) { const w = Math.min(this.W * 0.5, U * 1.75) / U * 142; g.blendFunc(g.ONE, g.ONE_MINUS_SRC_ALPHA); g.uniform3f(u.uC, rm.board[0], rm.board[1], rm.board[2]); quad(6, -w, -40, w, 3, 0, y0 + y * U - (1 - a) * 60, U / 142) } }
    if (this.lt < 1) board(this.was, 1 - smooth(this.lt * 2)); board(this.lay, (this.lt < 1 ? smooth(this.lt * 2 - 1) : 1) * (this.introDone ? 1 : smooth(this.iT)))
    this.pl0 = this.pl; this.pl = this.o.items.map((_, i) => this.place(i, t)); { const was = this.ord, now = this.ord = [...this.pl.keys()].sort((a, b) => this.pl[a].z - this.pl[b].z); if (was && !this.melt) this.swapped(was, now) }
    const L = LAYOUTS[this.lay], tn = this.lt > 0.5 ? L : LAYOUTS[this.was], w = this.lt < 1 ? smooth(this.lt * 2 - 1) : 1; g.uniform3f(u.uTn, ...(tn.tint || [1, 1, 1]).map((v) => mix(1, v, Math.abs(this.lt - 0.5) * 2)))
    if (L.ground) for (const i of this.ord) this.ground(this.pl[i], i, this.lay, w)
    if (L.flip && w > 0.01) { this.mir = 1; for (const i of this.ord) { const P = this.pl[i], s = P.s * 142 / U; if (L.lie && s < 0.95 && Math.abs(P.roll) > 45 && P.z > 1.6 && P.z < 19) continue; const gy = y0 + L.ground({ tall: this.club }, s * (L.lie && Math.abs(P.roll) > 45 ? 1.11 : 1)) * U; { const up = Math.abs(P.roll) < 8; g.uniform3f(u.uMir, gy, up ? 1 / (L.lie ? 20 : 62) : 1 / (U * 0.20), up ? 1 : 0) } g.uniform1f(u.uFl, L.flip * w); this.case1(P, i, t) } this.mir = 0; g.uniform3f(u.uMir, 0, 0, 0); g.uniform1f(u.uFl, 1) }
    const dust = (from, to) => { if (!L.dust || this.still) return; g.blendFunc(g.ONE, g.ONE); for (let k = from; k < to; k++) { const f = (x) => x - Math.floor(x), z = f(k * 0.618 + 0.13), x = (f(k * 0.754 + t * (0.006 + 0.010 * z) + 0.02 * Math.sin(t * 0.3 + k)) - 0.5) * this.W * 1.1, y = (f(k * 0.57 - t * (0.004 + 0.006 * z)) - 0.5) * this.H * 1.1, b = Math.max(0, 1 - Math.abs(y - (x * (this.club ? 1.6 : 0.46)) - this.H * 0.02) / (this.H * 0.42)), q = (1.2 + 5 * z ** 5) * this.W / 1100 * (this.club ? 2 : 1); g.uniform1f(u.uA, b * (0.16 + 0.42 * f(k * 0.37)) * (0.7 + 0.3 * Math.sin(t * 1.3 + k)) / (1 + z ** 5 * 5) * w); g.uniform3f(u.uC, 1, 0.93, 0.80); quad(11, -q, -q, q, q, x, y, 1) } }
    dust(0, 60); const X = this.melt; if (X && (X.t += (this.fdt || 0.016) / 0.26) >= 1) this.melt = null
    let low = this.melt; for (const i of this.ord) { const P = this.pl[i]; if (low && i === low.m) { const Q = this.pl[low.i]; this.case1({ ...Q, a: Q.a * (1 - smooth((low.t - 0.3) / 0.7)) }, low.i, t); low = null } this.case1(this.melt && i === X.i ? { ...P, a: P.a * smooth(X.t / 0.7) } : P, i, t) } dust(60, 78)
  }
  swapped(was, now) {                                                                // clicked again in the middle of a move: a case that has to come in front of one it covers melts through instead of jumping there
    const wd = (P) => (71 * Math.cos(P.yaw * Math.PI / 180) + 4) * P.s; for (let k = 0; k < now.length; k++) for (let j = k + 1; j < now.length; j++) { const m = now[k], i = now[j], P = this.pl[m], Q = this.pl[i]; if (was.indexOf(i) < was.indexOf(m) && P.a > 0.1 && Q.a > 0.1 && wd(P) + wd(Q) - Math.abs(P.x - Q.x) > 8) { this.melt = { i, m, t: 0 }; return } }
  }
  kick() { if (!this.raf && this.on && !this.dead) this.raf = requestAnimationFrame(this.frame) }
  // ---- hands
  near(x, y) { let i = this.hit(x, y); for (const r of [8, 16]) for (let a = 0; a < 8 && i < 0; a++) i = this.hit(x + r * Math.cos(a * 0.7854), y + r * Math.sin(a * 0.7854)); return i }      // a click just beside a small drifting case still counts
  hit(x, y) { if (!this.ord) return -1; const r = this.c.getBoundingClientRect(), px = x - r.left - this.W / 2, py = this.H / 2 - (y - r.top); for (let k = this.ord.length - 1; k >= 0; k--) { const i = this.ord[k], P = this.pl[i], c = Math.cos(-P.roll * Math.PI / 180), s = Math.sin(-P.roll * Math.PI / 180), dx = px - P.x, dy = py - P.y, w = (71 * Math.cos(P.yaw * Math.PI / 180) + 7) * P.s; if (P.a > 0.2 && Math.abs(dx * c - dy * s) < (i === this.active && i === this.hov ? Math.max(w, 76 * P.s) : w) && Math.abs(dx * s + dy * c) < (i === this.active && i === this.hov ? 71 : 66) * P.s) return i } return -1 }
  go(i) { const n = this.n, g = Math.round(this.goal), d = mod(this.sl[i] - g + n / 2, n) - n / 2; this.goal = g; this.rest(); if (Math.abs(d) < 1.5) this.goal = g + d; else this.jump(i, g, d); this.kick() }
  rest() { if (this.pl && this.trade.some(Boolean)) { this.mend = { t: 0, v: this.speed(), w: this.snap() }; this.trade.fill(null) } }                       // a new move while one is running: carry on from where things are
  step(k) { this.rest(); this.goal = Math.round(this.goal) + k; this.kick() }
  replay() { if (!this.ready) return; this.mend = this.melt = null; this.trade.fill(null); this.p = this.goal = Math.round(this.goal); this.vel = this.dir = 0; this.pp.fill(this.p); this.introDone = this.said = false; this.introT = performance.now(); this.inX = 1; this.base = this.goal; this.iT = 0; this.gv = 1; this.o.onIntro?.(false); this.kick() }
  listen() {
    const on = (t, e, f, o) => { t.addEventListener(e, f, o); this.off.push(() => t.removeEventListener(e, f, o)) }, c = this.c
    on(c, 'pointerdown', (e) => { if (e.button) return; this.drag = { g: Math.round(this.goal), x: e.clientX, p: this.p, m: 0, t: performance.now(), lx: e.clientX, v: 0, id: e.pointerId, y: e.clientY, t0: performance.now(), i: this.near(e.clientX, e.clientY) }; this.goal = this.p; this.kick() })
    on(c, 'pointermove', (e) => { const d = this.drag; if (!d) { if (e.pointerType === 'mouse') { const q = c.getBoundingClientRect(); this.ptr = [e.clientX - q.left - this.W / 2, this.H / 2 - (e.clientY - q.top)]; this.hov = this.near(e.clientX, e.clientY); c.style.cursor = this.hov < 0 ? 'grab' : 'pointer'; this.kick() } return } const dx = e.clientX - d.x, now = performance.now(); if (Math.abs(dx) > 9 && !d.m) { d.m = 1; try { c.setPointerCapture(d.id) } catch { /* gone */ } } if (d.m) { if (this.trade.some(Boolean)) this.rest(); const u = this.club ? this.W * 0.42 : this.W * 0.28; d.v = mix(d.v, -(e.clientX - d.lx) / u / Math.max(1, now - d.t), 0.5); d.lx = e.clientX; d.t = now; this.p = this.goal = d.p - dx / u; this.kick() } })
    const up = (e) => { const d = this.drag; if (!d) return; this.drag = null; if (!d.m || (performance.now() - d.t0 < 260 && Math.hypot(e.clientX - d.x, e.clientY - d.y) < 16)) { if (e.type === 'pointerup') { const i = d.i; this.goal = d.g; if (i >= 0) { if (i !== this.film(d.g)) { this.tapped = -1; this.go(i) } else if (LAYOUTS[this.lay].spineFirst && this.open < 0.5) this.tapped = i; else this.o.onOpen?.(i) } } } else { const v = performance.now() - d.t > 90 ? 0 : d.v; this.goal = Math.round(this.p + clamp(v * 240, -3.4, 3.4)) } this.kick() }
    on(c, 'pointerup', up); on(c, 'pointercancel', up); on(c, 'pointerleave', () => { this.hov = -1; this.ptr = null; this.kick() })
    let acc = 0, wt = 0; on(c, 'wheel', (e) => { if (Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return; e.preventDefault(); const now = performance.now(); if (now - wt > 180) acc = 0; wt = now; acc += e.deltaX; if (Math.abs(acc) > 60) { this.step(Math.sign(acc)); acc = 0 } }, { passive: false })      // sideways only: the page keeps scrolling normally
    on(c, 'keydown', (e) => { if (e.key === 'ArrowRight') this.step(1); else if (e.key === 'ArrowLeft') this.step(-1); else if (e.key === 'Enter') this.o.onOpen?.(this.film(this.goal)); else return; e.preventDefault() })
    on(c, 'webglcontextlost', (e) => { e.preventDefault(); this.lost = true; cancelAnimationFrame(this.raf); this.raf = 0 }); on(c, 'webglcontextrestored', () => { this.loading = this.ready = false; this.gt = null; this.plates = null; this.glass.fill(0); this.glassN = 0; this.setup(); this.load() })
    const ro = new ResizeObserver(() => this.size()); ro.observe(c); this.off.push(() => ro.disconnect())
    const near = new IntersectionObserver(([e]) => { if (e.isIntersecting) this.load() }, { rootMargin: '1200px' }), vis = new IntersectionObserver(([e]) => { this.on = e.isIntersecting; if (e.intersectionRatio > 0.45) this.seen = true; if (this.on) { this.last = 0; this.kick() } }, { threshold: [0, 0.46, 0.7] }); near.observe(c); vis.observe(c); this.off.push(() => { near.disconnect(); vis.disconnect() })
  }
  destroy() { this.dead = true; cancelAnimationFrame(this.raf); this.off.forEach((f) => f()); this.gl?.getExtension('WEBGL_lose_context')?.loseContext() }
}
