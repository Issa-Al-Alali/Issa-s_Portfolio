export const MAX_QUIET = 9;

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
uniform float uFig;      // About figure: raw data, funnel, ordered bars
uniform vec4 uFigBox;    // centre x, y, half width, half height
uniform float uStack;    // 0 = streams, 1 = skill clusters (aFrom holds the shape)
uniform vec4 uCluster[4]; // centre x, y, scale, alpha
uniform float uBeads[4]; // skills per cluster
uniform vec3 uLoop;      // active cluster: centre x, y, scale
uniform vec2 uRule;      // where the thread leaves the loop and runs flat
uniform vec2 uHot;       // hovered skill id, amount
uniform float uLine;     // career line
uniform vec2 uStops[7];  // the path it follows, top to bottom
uniform float uLineTip, uLineWidth, uScroll;
uniform float uGrid;     // repository grid
uniform float uHang;     // certificate thread
uniform vec4 uRope;      // y, x of first certificate, spacing, sag
uniform float uSlide;
uniform float uPoint1;   // closing point
uniform vec3 uDot;       // x, y, radius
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

// About figure, in a -1..1 box: funnel radius and bar height
float funnel(float k) { return .045 + .84 * pow(1. - k, 1.9); }
float bar(float m) { return .16 + .5 * m * m + .05 * sin(m * 11.); }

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

  // --- about: loose data pours through a funnel and lands as ordered bars ------
  float accent = max(tie, amb * step(.955, aSeed.y));
  if (uFig > 0. && uStack < 1.) {
    float unit = clamp(uFigBox.w / 320., .6, 1.25);
    float col = floor(aSeed.x * 7.);
    float top = 1. - bar(col / 6.);
    float barX = (col - 3.) * .27;

    // falling data: noisy at the rim, in clean strands by the neck
    float k = fract(aSeed.y + uTime * (.016 + aSeed.w * .02));
    float fall = clamp(k / .8, 0., 1.);
    float fan = clamp((k - .8) / .2, 0., 1.);
    float raw = (1. - fall) * (1. - fall);
    float ang = mix(floor(aSeed.w * 30.) / 30., aSeed.w, .1 + raw * .9) * 2. * PI + uTime * .22 + fall * fall * 4.;
    float rad = funnel(fall) * (1. + (aSeed.x - .5) * raw * .7);
    vec2 q = vec2(cos(ang) * rad, mix(-.8, .1, fall) + sin(ang) * rad * .24 + (aSeed.x - .5) * raw * .3);
    q = mix(q, vec2(barX + (aSeed.w - .5) * .16, top), vec2(smoothstep(0., .8, fan), fan * fan));
    float fa = mix(.4, 1., sin(ang) * .5 + .5) * smoothstep(0., .06, k) * (1. - fan * .5);
    float fr = unit * (.65 + fract(aSeed.w * 17.) * .65);

    // landed data: every dot has a place
    float landed = step(.6, aSeed.z);
    float pitch = .2 * uFigBox.z / 8.;
    float rows = max(1., floor((1. - top) * uFigBox.w / pitch * ease(uFig)));
    vec2 cell = floor(vec2(aSeed.y * 8., aSeed.w * rows));
    vec2 b = vec2(barX * uFigBox.z + (cell.x - 3.5) * pitch, uFigBox.w - (cell.y + .5) * pitch);
    vec2 fp = uFigBox.xy + mix(q * uFigBox.zw, b, landed);
    fr = mix(fr, pitch * .21, landed);
    fa = mix(fa, .75 + .25 * sin(cell.y * .5 - uTime * 1.6 + col), landed);

    // thread: winds down the funnel, then draws the trend over the bars
    float v = clamp(u, 0., 1.);
    float end = step(aSeed.w, .1);
    v = mix(v, 1., end);
    vec2 tq;
    float ta = 1.;
    if (v < .66) {
      float h = v / .66;
      float th = h * 4.5 * PI + .6;
      tq = vec2(cos(th), sin(th) * .24) * funnel(h) * 1.04 + vec2(0., mix(-.8, .1, h));
      ta = mix(.35, 1., sin(th) * .5 + .5);
    } else {
      float m = (v - .76) / .24;
      vec2 trend = vec2(mix(-.81, .81, clamp(m, 0., 1.)), 1. - bar(clamp(m, 0., 1.)) - .09);
      float g = clamp((v - .66) / .1, 0., 1.);
      vec2 neck = vec2(.045, .1);
      vec2 bend = vec2(0., .5);
      tq = m < 0. ? mix(mix(neck, bend, g), mix(bend, trend, g), g) : trend;
    }
    float da = aSeed.x * 2. * PI;
    vec2 tp = uFigBox.xy + tq * uFigBox.zw + (aSeed.yx - .5) * 2.6;
    tp += end * vec2(cos(da), sin(da)) * sqrt(aSeed.z) * 7. * unit;
    fp = mix(fp, tp, tie);
    fr = mix(fr, 1.25 + .9 * pow(.5 + .5 * sin(v * 30. - uTime * 2.4), 10.), tie);
    fa = mix(fa, ta, tie);

    // the background streams keep running behind it
    float ft = ease((uFig - aSeed.z * .35) / .65) * (1. - amb);
    p = mix(p, fp, ft) + sin(ft * PI) * flow(p * .7, uTime + 5.) * 90. * (1. - tie);
    r = mix(r, fr, ft);
    alpha = mix(alpha, fa, ft);
  }

  // --- 3. skill clusters -----------------------------------------------------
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
    accent = mix(accent, max(tie, hot), ft);
  }

  // --- career line: scattered data is drawn into a single thread -------------
  if (uLine > 0. && uForm < 1.) {
    float span = uRes.y + 120.;
    float y = mod(aSeed.y * span - uScroll + uTime * (14. + aSeed.w * 34.), span) - 60.;
    float ball = tie * step(aSeed.w, .2);
    y = mix(y, uLineTip, ball);
    float x = y < uStops[0].y ? uStops[0].x : uStops[6].x;
    for (int i = 0; i < 6; i++) {
      if (y >= uStops[i].y && y < uStops[i + 1].y)
        x = mix(uStops[i].x, uStops[i + 1].x, smoothstep(uStops[i].y, uStops[i + 1].y, y));
    }
    float loose = max(smoothstep(0., uRes.y * .4, y - uLineTip), smoothstep(0., uRes.y * .3, uStops[0].y - y));
    float strand = floor(aSeed.x * 5.);
    float off = sin(y * .0105 + strand * 1.9 + uTime * .45) * uLineWidth + (aSeed.z - .5) * uLineWidth * .3;
    vec2 lp = vec2(x + off, y);
    vec2 wide = vec2((aSeed.x * 1.1 - .05) * uRes.x, y) + flow(vec2(aSeed.x * 900., y), uTime) * 50.;
    lp = mix(lp, wide, loose * loose);
    float lr = .5 + aSeed.w * .7;
    float la = mix(.8, .38, loose);
    float drawn = step(y, uLineTip + .5) * step(uStops[0].y, y);
    vec2 tl = vec2(x + (aSeed.z - .5) * 4., y);
    float ang = aSeed.x * 2. * PI;
    tl += ball * vec2(cos(ang), sin(ang)) * sqrt(aSeed.z) * 9.;
    lp = mix(lp, tl, tie);
    lr = mix(lr, 1.5, tie);
    la = mix(la, drawn, tie);

    float ft = ease((uLine - aSeed.z * .35) / .65);
    p = mix(p, lp, ft) + sin(ft * PI) * flow(p * .7, uTime + 2.) * 80. * (1. - tie);
    r = mix(r, lr, ft);
    alpha = mix(alpha, la, ft);
    accent = mix(accent, tie, ft);
  }

  // --- 4. pipeline -----------------------------------------------------------
  if (uForm > 0. && uGrid < 1.) {
    float formAccent = 0.;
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
    accent = mix(accent, max(tie, formAccent), ft);
  }

  // --- 5. repository grid: every particle has a cell ---------------------------
  if (uGrid > 0. && uHang < 1.) {
    float cols = uRes.x < 700. ? 14. : 44.;
    float pitch = uRes.x / cols;
    float rows = ceil(uRes.y / pitch) + 2.;
    vec2 cell = floor(aSeed.xy * vec2(cols, rows));
    float pickd = floor(aSeed.x * 64.);
    cell = mix(cell, floor(fract(sin(vec2(pickd * 12.99, pickd * 78.23)) * 43758.5) * vec2(cols, rows)), tie);
    float level = fract(sin(dot(cell, vec2(127.1, 311.7))) * 43758.5);
    vec2 sub = floor(fract(aSeed.zw * 7.31) * 5.) / 4. - .5;
    vec2 gp = (cell + .5 + sub * .5) * pitch;
    gp.y = mod(gp.y - uScroll, rows * pitch) - pitch;
    float gr = pitch * .052;
    float ga = mix(.1 + .55 * level * level * level, 1., tie);
    float touch = uPoint.z * (1. - smoothstep(20., 190., length(gp - uPoint.xy)));
    ga = mix(ga, 1., touch * .7);
    gr *= 1. + touch * .25;

    float ft = ease((uGrid - aSeed.w * .4) / .6);
    p = mix(p, gp, ft) + sin(ft * PI) * flow(p * .7, uTime + 6.) * 70.;
    r = mix(r, gr, ft);
    alpha = mix(alpha, ga, ft);
    accent = mix(accent, tie, ft);
  }

  // --- 6. certificates hang from the thread -------------------------------------
  if (uHang > 0. && uPoint1 < 1.) {
    float hx = mix(-20., uRes.x + 20., clamp(u, 0., 1.));
    float f = fract((hx - uRope.y) / uRope.z);
    vec2 hp = vec2(hx, uRope.x + uRope.w * 4. * f * (1. - f) + (aSeed.y - .5) * 4.);
    float row = floor(aSeed.x * 13.);
    float far = .25 + fract(sin(row * 12.9898) * 43758.5453) * .6;
    vec2 bp = vec2(
      fract(aSeed.y + (uTime * 9. - uSlide * far) / uRes.x) * (uRes.x + 40.) - 20.,
      uRes.y * (row + .5) / 13. + (aSeed.w - .5) * 7.
    );
    float beat = pow(.5 + .5 * sin(hx * .006 - uTime * 2.), 12.);
    hp = mix(bp, hp, tie);
    float hr = mix(.45 + far * .7, 1.5 + beat * 1.3, tie);
    float ha = mix(step(aSeed.z, .42) * .5, 1., tie);

    float ft = ease((uHang - aSeed.w * .4) / .6);
    p = mix(p, hp, ft) + sin(ft * PI) * flow(p * .7, uTime + 8.) * 60. * (1. - tie);
    r = mix(r, hr, ft);
    alpha = mix(alpha, ha, ft);
    accent = mix(accent, tie, ft);
  }

  // --- 7. everything becomes one point --------------------------------------------
  if (uPoint1 > 0.) {
    float breath = 1. + sin(uTime * 1.1) * .035;
    float halo = step(.972, aSeed.w);
    float a = aSeed.y * 2. * PI + uTime * mix(.12, .35 - aSeed.z * .2, halo);
    float rad = uDot.z * breath * mix(sqrt(aSeed.x), 1.5 + aSeed.x * 3.2, halo);
    vec2 dp = uDot.xy + vec2(cos(a), sin(a)) * rad;
    float ft = ease((uPoint1 - aSeed.z * .45) / .55);
    // spiral inwards
    vec2 rel = p - uDot.xy;
    float spin = (1. - ft) * ft * 2.6;
    rel = vec2(rel.x * cos(spin) - rel.y * sin(spin), rel.x * sin(spin) + rel.y * cos(spin));
    p = mix(uDot.xy + rel, dp, ft);
    r = mix(r, mix(1.15 + aSeed.x * .5, .8, halo), ft);
    alpha = mix(alpha, mix(1., .7, halo), ft);
    accent = mix(accent, 1., ft);
  }

  // --- keep text areas calm ----------------------------------------------
  float hush = 0.;
  for (int i = 0; i < MAX_QUIET; i++) {
    vec4 q = uQuiet[i];
    vec2 d = max(q.xy - p, p - q.zw);
    hush = max(hush, uQuietAmt[i] * (1. - smoothstep(-6., 44., max(d.x, d.y))));
  }
  hush *= 1. - uPoint1;
  r *= 1. - hush * (1. - tie);
  // the thread passes behind copy, not through it
  alpha *= 1. - tie * .84 * smoothstep(.62, .84, hush);

  vAccent = accent;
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
