export const MAX_QUIET = 6;

/* Every particle carries all of its states. The vertex shader works in CSS
   pixels and blends between states, so scroll only ever changes uniforms. */
export const vertexShader = /* glsl */ `
#define MAX_QUIET ${MAX_QUIET}
#define PI 3.14159265

attribute vec4 aSeed;
attribute float aKind;   // 0 = portrait, 1 = tie, 2 = ambient
attribute float aShed;   // chance of continuously breaking away
attribute vec4 aFrom;    // pipeline form: xyz in a -1..1 box, accent
attribute vec4 aTo;

uniform vec2 uRes;
uniform vec4 uBox;       // portrait rect: x, y, w, h
uniform float uCell;     // halftone cell, px
uniform float uDpr, uTime, uIntro, uMorph, uCalm, uFade, uDark;
uniform vec3 uMouse;     // x, y, strength
uniform vec2 uTilt;
uniform vec2 uThread;    // y, amplitude
uniform float uStack;    // 0 = streams, 1 = skill clusters (aFrom holds the shape)
uniform vec4 uCluster[4]; // centre x, y, scale, alpha
uniform float uBeads[4]; // skills per cluster
uniform vec3 uLoop;      // active cluster: centre x, y, scale
uniform vec2 uRule;      // where the thread leaves the loop and runs flat
uniform vec2 uHot;       // hovered skill id, amount
uniform float uForm;     // 0 = streams, 1 = pipeline form
uniform float uStep;     // aFrom -> aTo
uniform vec3 uFormBox;   // centre x, y, half size
uniform vec2 uSpin;
uniform vec4 uRail;      // pipeline start xy, end xy
uniform float uTip;      // how far the data has travelled
uniform vec3 uPoint;     // cursor x, y, present
uniform vec4 uQuiet[MAX_QUIET];   // x0, y0, x1, y1
uniform float uQuietAmt[MAX_QUIET];

varying float vAccent;
varying float vAlpha;

float ease(float t) { t = clamp(t, 0., 1.); return t * t * t * (t * (t * 6. - 15.) + 10.); }

vec2 flow(vec2 p, float t) {
  return vec2(
    sin(p.y * .011 + t * .6) + sin(p.x * .017 - t * .4 + p.y * .006),
    cos(p.x * .009 - t * .5) + sin(p.y * .015 + t * .3 + p.x * .007)
  ) * .5;
}

void main() {
  float tie = step(.5, aKind) * step(aKind, 1.5);
  float amb = step(1.5, aKind);
  float lum = position.z;

  // --- 1. portrait, printed as halftone -------------------------------
  vec2 home = uBox.xy + position.xy * uBox.zw;
  float rDark = .11 + pow(lum, .75) * .5;
  float rLight = .07 + pow(1. - lum, 1.3) * .5;
  float rHome = uCell * mix(mix(rLight, rDark, uDark), .6, tie);
  float aHome = 1.;

  // edges keep crumbling back into raw data
  float shed = step(aSeed.z, aShed) * (1. - tie) * (1. - amb);
  float ph = fract(aSeed.w + uTime * (.035 + aSeed.x * .05));
  vec2 away = vec2(-1. - aSeed.y * 1.4, (aSeed.x - .5) * .9) * ph * ph * uBox.z * .55;
  home += shed * (away + flow(home, uTime) * ph * 46.);
  rHome *= mix(1., (1. - ph) * .9 + .1, shed);

  // ambient dust between the copy and the portrait
  vec2 dust = vec2(pow(aSeed.x, .7) * (uBox.x + uBox.z * .45), uRes.y * (.06 + aSeed.y * .9));
  dust += flow(dust + aSeed.zw * 300., uTime * .6) * 24.;
  home = mix(home, dust, amb);
  rHome = mix(rHome, .45 + aSeed.z * aSeed.z * 1.3, amb);
  aHome = mix(aHome, step(aSeed.w, .38) * .6, amb);

  // --- intro: assemble out of noise -----------------------------------
  vec2 chaos = (aSeed.xy * 1.3 - .15) * uRes;
  chaos += flow(chaos, uTime * 2.) * 90.;
  float ti = ease((uIntro * 1.5 - aSeed.z * .3 - position.y * .2) );
  vec2 p0 = mix(chaos, home, ti);
  float r0 = mix(.8, rHome, ti);

  // --- cursor pushes the dots aside -----------------------------------
  vec2 dm = p0 - uMouse.xy;
  float md = length(dm);
  float push = uMouse.z * (1. - smoothstep(90., 235., md));
  p0 += dm / max(md, 1.) * push * (46. + aSeed.w * 60.);
  p0 += flow(p0, uTime * 3.) * push * 10.;
  r0 *= 1. - push * .7;
  p0 += uTilt * (amb * (10. + aSeed.z * 26.));

  // --- 2. streams ------------------------------------------------------
  float lanes = 11.;
  float lane = floor(aSeed.x * lanes);
  float lk = fract(sin(lane * 12.9898) * 43758.5453);
  float depth = .55 + lk * .9;
  float sx = fract(aSeed.y + uTime * (.008 + lk * .014)) * 1.16 - .08;
  float spread = (aSeed.z + aSeed.w - 1.);
  float wob = mix(1., .16, uCalm);
  vec2 stream = vec2(sx * uRes.x, uRes.y * (lane + .5) / lanes);
  stream.y += (sin(sx * 5.2 + lane * 1.7 + uTime * .22) * 70. + sin(sx * 11. - lane + uTime * .31) * 26.) * wob;
  stream.y += spread * mix(74., 7., uCalm) * depth;
  stream += uTilt * depth * 14.;
  float rS = (.5 + aSeed.w * .75) * depth;
  float aS = mix(.75, step(aSeed.z, .5) * .55, uCalm);

  // --- the red thread ----------------------------------------------------
  float u = clamp((position.y - .36) / .58, 0., 1.) + (aSeed.x - .5) * .016;
  float tx = mix(1.1, -.1, u) * uRes.x;
  float wave = sin(tx * .0042 + uTime * .5) * .62 + sin(tx * .0093 - uTime * .36) * .38;
  float w = mix(9., 3., smoothstep(60., 4., uThread.y));
  vec2 thread = vec2(tx, uThread.x + wave * uThread.y + (aSeed.y - .5) * w);
  float pulse = pow(.5 + .5 * sin(tx * .006 - uTime * 2.2), 12.);
  float rT = 1.35 + pulse * 1.5;

  vec2 target = mix(stream, thread, tie);
  float delay = mix(.1 + .34 * clamp(position.x * .55 + aSeed.w * .6 - position.y * .25, 0., 1.), (1. - u) * .42, tie);
  float t = ease((uMorph - delay) / .54);
  float arc = sin(t * PI);

  vec2 p = mix(p0, target, t);
  p += arc * mix(flow(p * .6, uTime * .5 + 3.) * 150. + (aSeed.xy - .5) * 90.,
                 vec2(0., sin(u * 8. + uMorph * 5.) * 90.), tie);

  float r = mix(r0, mix(rS, rT, tie), t);
  float alpha = mix(aHome, mix(aS, 1., tie), t);

  // --- 3. skill clusters -----------------------------------------------------
  float formAccent = 0.;
  if (uStack > 0. && uForm <= 0.) {
    float id = aFrom.w;
    float c = floor(id / 16.);
    float n = id - c * 16.;
    float bead = step(.5, n);
    vec4 cl = uCluster[int(c + .5)];
    float hot = uHot.y * (1. - step(.5, abs(id - uHot.x)));
    vec2 orbit = vec2(1.16, .36);

    // core: a solid turning object, lit from the front
    float turn = uTime * .22 + c * 1.3 + uTilt.x * .4;
    float cs = cos(turn), sn = sin(turn);
    vec3 q = aFrom.xyz + (aSeed.xyz - .5) * .008;
    q = vec3(q.x * cs + q.z * sn, q.y, q.z * cs - q.x * sn);
    float lean = .42 + uTilt.y * .15;
    q = vec3(q.x, q.y * cos(lean) - q.z * sin(lean), q.z * cos(lean) + q.y * sin(lean));
    float persp = 1. / (1. + q.z * .28);
    vec2 cp = cl.xy + q.xy * cl.z * persp;
    float unit = clamp(cl.z / 250., .5, 1.25);
    float cr = unit * (.95 + aSeed.w * .6) * persp;
    float ca = cl.w * mix(.2, 1., smoothstep(.35, -.3, q.z));

    // beads: one per skill, strung on the orbit the red thread follows
    float turnB = n / uBeads[int(c + .5)] * 2. * PI + uTime * .1;
    float front = sin(turnB) * .5 + .5;
    float grow = mix(.62, 1.2, front) * (1. + hot * 1.1);
    vec2 bp = cl.xy + (vec2(cos(turnB), sin(turnB)) * orbit + aFrom.xy * grow) * cl.z;
    cp = mix(cp, bp, bead);
    cr = mix(cr, unit * (.75 + aSeed.w * .6) * mix(.75, 1.1, front), bead);
    ca = mix(ca, cl.w * mix(mix(.34, 1., front), 1., hot), bead);

    // thread: in from the left, once around the cluster, out along the rule
    float v1 = clamp(u, 0., 1.);
    vec2 loopR = orbit * uLoop.z;
    float side = step(uLoop.x, uRule.x); // rule beside the cluster, or below it
    float base = uLoop.y + loopR.y;
    vec2 tp;
    float ta = 1.;
    if (v1 < .2) {
      tp = vec2(mix(-20., uLoop.x, v1 / .2), base);
      ta = side;
    }
    else if (v1 < .62) {
      float th = PI * .5 - (v1 - .2) / .42 * 2. * PI;
      tp = uLoop.xy + vec2(cos(th), sin(th)) * loopR;
      ta = mix(.28, 1., smoothstep(-.5, .35, sin(th)));
    } else {
      float k = (v1 - .62) / .38;
      tp.x = mix(mix(-20., uLoop.x, side), uRes.x + 20., k);
      tp.y = mix(base, uRule.y, side < .5 ? 1. : smoothstep(uLoop.x + loopR.x * .35, max(uRule.x, uLoop.x + loopR.x * .36), tp.x));
    }
    tp.y += (aSeed.y - .5) * 4.;
    float beat = pow(.5 + .5 * sin(v1 * 24. - uTime * 2.4), 10.);
    cp = mix(cp, tp, tie);
    cr = mix(cr, 1.3 + beat * 1.4, tie);
    ca = mix(ca, ta, tie);

    float ft = ease((uStack - aSeed.z * .4) / .6);
    p = mix(p, cp, ft) + sin(ft * PI) * flow(p * .7, uTime + 4.) * 110. * (1. - tie);
    r = mix(r, cr, ft);
    alpha = mix(alpha, ca, ft);
    formAccent = hot * (1. - tie) * ft;
  }

  // --- 4. pipeline -----------------------------------------------------------
  if (uForm > 0.) {
    float s = ease((uStep - aSeed.w * .38) / .62);
    vec3 q = mix(aFrom.xyz, aTo.xyz, s);
    float swirl = sin(s * PI);
    q.xy += swirl * (flow(q.xy * 190. + aSeed.xy * 260., uTime * .8) * .3);
    q.z += swirl * (aSeed.x - .5) * .9;
    q += (aSeed.xyz - .5) * .008;
    float cy = cos(uSpin.x), sy = sin(uSpin.x), cx = cos(uSpin.y), sx2 = sin(uSpin.y);
    q = vec3(q.x * cy + q.z * sy, q.y, q.z * cy - q.x * sy);
    q = vec3(q.x, q.y * cx - q.z * sx2, q.z * cx + q.y * sx2);
    float persp = 1. / (1. + q.z * .26);
    vec2 fp = uFormBox.xy + q.xy * uFormBox.z * persp;
    float fr = clamp(uFormBox.z / 330., .62, 1.3) * (.62 + aSeed.w * .62) * persp;
    float fa = mix(.5, 1., clamp(1.2 - q.z * .7, 0., 1.));
    formAccent = mix(aFrom.w, aTo.w, s);
    fr *= 1. + formAccent * .3;

    vec2 away2 = fp - uPoint.xy;
    float near = uPoint.z * (1. - smoothstep(0., 120., length(away2)));
    fp += normalize(away2 + .001) * near * near * (20. + aSeed.x * 46.);

    // some dust is fed from the tip of the thread up into the form
    vec2 tip = mix(uRail.xy, uRail.zw, uTip);
    float fed = amb * step(.84, aSeed.w);
    float life = fract(aSeed.x + uTime * (.16 + aSeed.y * .12));
    vec2 goal = uFormBox.xy + (aSeed.yz - .5) * uFormBox.z * .9;
    vec2 bend = vec2(mix(tip.x, goal.x, .15), mix(tip.y, goal.y, .7));
    vec2 fly = mix(mix(tip, bend, life), mix(bend, goal, life), life);
    fly += flow(fly + aSeed.xy * 200., uTime) * 16. * life;
    fp = mix(fp, fly, fed);
    fr = mix(fr, .7 + aSeed.y * .9, fed);
    fa = mix(fa, sin(life * PI) * .9, fed);
    formAccent = mix(formAccent, step(.5, aSeed.y), fed);

    // the tie is the pipe: it only exists where data has already been
    float along = clamp(u, 0., 1.) * uTip;
    vec2 dir = normalize(uRail.zw - uRail.xy + .001);
    vec2 onRail = mix(uRail.xy, uRail.zw, along) + vec2(-dir.y, dir.x) * (aSeed.y - .5) * 5.;
    float beat = pow(.5 + .5 * sin(along * 26. - uTime * 3.4), 10.);
    fp = mix(fp, onRail, tie);
    fr = mix(fr, 1.35 + beat * 1.5, tie);
    fa = mix(fa, 1., tie);
    fa *= mix(1., smoothstep(0., .03, uTip), max(tie, fed));

    float ft = ease((uForm - aSeed.z * .35) / .65);
    p = mix(p, fp, ft) + sin(ft * PI) * flow(p * .7, uTime + 9.) * 90. * (1. - tie);
    r = mix(r, fr, ft);
    alpha = mix(alpha, fa, ft);
    formAccent *= ft;
  }

  // --- keep text areas calm ----------------------------------------------
  float hush = 0.;
  for (int i = 0; i < MAX_QUIET; i++) {
    vec4 q = uQuiet[i];
    vec2 d = max(q.xy - p, p - q.zw);
    hush = max(hush, uQuietAmt[i] * (1. - smoothstep(-6., 44., max(d.x, d.y))));
  }
  r *= 1. - hush * (1. - tie);
  // the thread passes behind copy, not through it
  alpha *= 1. - tie * .84 * smoothstep(.62, .84, hush);

  vAccent = max(max(tie, amb * step(.955, aSeed.y) * (1. - max(uForm, uStack))), formAccent);
  vAlpha = alpha * uFade;
  float size = r * 2. * uDpr;
  // sub-pixel dots fade instead of flickering
  vAlpha *= clamp(size / 1.4, 0., 1.);
  if (vAlpha < .01) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
  gl_PointSize = max(size, 1.4) + 1.;
  gl_Position = vec4(p.x / uRes.x * 2. - 1., 1. - p.y / uRes.y * 2., 0., 1.);
}
`;

export const fragmentShader = /* glsl */ `
precision mediump float;
uniform vec3 uInk, uAccent;
varying float vAccent;
varying float vAlpha;
void main() {
  float d = length(gl_PointCoord - .5);
  float a = 1. - smoothstep(.5 - fwidth(d) * 1.4, .5, d);
  if (a * vAlpha < .01) discard;
  gl_FragColor = vec4(mix(uInk, uAccent, vAccent), a * vAlpha);
}
`;
