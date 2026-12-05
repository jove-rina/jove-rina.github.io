export const VERT = `
attribute vec2 aPos;
void main() {
  gl_Position = vec4(aPos, 0.0, 1.0);
}`

export const FRAG = `
precision highp float;

uniform vec2 uRes;
uniform float uTime;
uniform vec2 uMouse;
uniform float uScroll;
uniform vec2 uCore;
uniform vec2 uRest;
uniform float uIntensity;
uniform float uRidgeShift;
uniform float uWarp;

float hash21(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}

float noise(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  float a = hash21(i);
  float b = hash21(i + vec2(1.0, 0.0));
  float c = hash21(i + vec2(0.0, 1.0));
  float d = hash21(i + vec2(1.0, 1.0));
  return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
}

float fbm(vec2 p) {
  float v = 0.0;
  float a = 0.5;
  for (int i = 0; i < 4; i++) {
    v += a * noise(p);
    p = p * 2.03 + vec2(17.1, 9.2);
    a *= 0.5;
  }
  return v;
}

void main() {
  vec2 ptr = uMouse - vec2(0.5);
  vec2 uv = gl_FragCoord.xy / uRes.xy;
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 delta = uCore - uRest;
  p -= vec2(delta.x * (uRes.x / max(uRes.y, 1.0)), -delta.y);
  p += ptr * 0.08;
  p.y += uScroll * 0.06;
  float t = uTime * 0.05;

  // domain-warped clouds
  vec2 q = vec2(
    fbm(p * 2.0 + vec2(0.0, t)),
    fbm(p * 2.0 + vec2(5.2, -t * 0.8))
  );
  float f = fbm(p * 4.0 + q * 1.7 + vec2(t * 0.6, -t * 0.2));

  // ridged filaments
  float ridge = pow(1.0 - abs(f * 2.0 - 1.0), 3.0);

  // diagonal ribbon
  vec2 dir = normalize(vec2(0.6, 0.8));
  float band = dot(p, vec2(-dir.y, dir.x));
  float bandMod = band + 0.08 * sin(p.x * 2.2 + uTime * 0.07);
  float ribbon = exp(-pow(bandMod / 0.16, 2.0));
  float ribbonOuter = exp(-pow((bandMod - 0.34) / 0.16, 2.0));

  float density = pow(ridge, 1.8) * ribbon;

  vec3 bg = vec3(0.035, 0.035, 0.043);
  vec3 cloudDark = vec3(0.141, 0.102, 0.071);
  vec3 amber = vec3(0.910, 0.659, 0.333);
  vec3 silver = vec3(0.894, 0.894, 0.906);

  float warm = exp(-pow((bandMod + 0.02) / 0.085, 2.0)) * smoothstep(0.1, 0.55, ridge);
  float gold = exp(-pow((bandMod - 0.01) / 0.05, 2.0)) * smoothstep(0.3, 0.8, f);
  float cluster = exp(-pow(length(p - vec2(0.36, 0.26)) / 0.22, 2.0)) * smoothstep(0.3, 0.75, f);

  vec3 col = bg;
  col = mix(col, cloudDark, clamp(ribbonOuter * ridge * 0.9, 0.0, 1.0));
  float glow = clamp(density, 0.0, 1.0);
  col += amber * glow * 0.30;
  col += amber * pow(glow, 2.2) * 0.16;
  col += amber * warm * 0.22;
  col += amber * gold * 0.12;
  col += silver * cluster * 0.035;

  vec2 uvTop = vec2(uv.x, 1.0 - uv.y);
  float coreDist = length((uvTop - uCore) * vec2(uRes.x / max(uRes.y, 1.0), 1.0));
  float nucleus = exp(-coreDist * coreDist / 0.12);
  float travel = smoothstep(0.02, 0.14, length(delta));
  col += amber * nucleus * uIntensity * travel;

  float depth = 0.3 + hash21(floor(uv * 220.0)) * 0.9;
  vec2 starShift = vec2(-1.0, 1.0) * ptr * (56.0 * depth / 1.2);
  vec2 suv = (gl_FragCoord.xy + starShift) / uRes.xy;
  vec2 sp = suv * 220.0;
  vec2 id = floor(sp);
  vec2 gv = fract(sp) - 0.5;
  float rnd = hash21(id);
  float star = step(0.9975, rnd) * smoothstep(0.5, 0.0, length(gv));
  float tw = 0.6 + 0.4 * sin(uTime * 2.0 + rnd * 40.0);
  float amberStar = step(0.9, fract(rnd * 17.0));
  float starMask = 1.0 - smoothstep(0.02, 0.2, uWarp);
  col += mix(silver, amber, amberStar) * star * tw * 0.8 * starMask;

  vec2 sp2 = suv * 90.0;
  float rnd2 = hash21(floor(sp2) + 7.0);
  float bigStar = step(0.9995, rnd2) * smoothstep(0.5, 0.0, length(fract(sp2) - 0.5));
  col += silver * bigStar * 0.85 * starMask;

  float yRidge = uv.y - ptr.y * 24.0 / uRes.y + uRidgeShift;
  float farH = 0.1 + 0.13 * pow(1.0 - abs(fbm(vec2(uv.x * 3.0, 1.7)) * 2.0 - 1.0), 1.6);
  float nearH = 0.02 + 0.13 * pow(1.0 - abs(fbm(vec2(uv.x * 6.0 + 4.0, 8.0)) * 2.0 - 1.0), 1.2);
  float farMask = smoothstep(farH, farH - 0.004, yRidge);
  float nearMask = smoothstep(nearH, nearH - 0.003, yRidge);
  col = mix(col, bg, farMask * 0.92);
  col = mix(col, bg, nearMask);
  float farRim = smoothstep(farH + 0.006, farH, yRidge) - smoothstep(farH, farH - 0.035, yRidge);
  col += amber * farRim * 0.14;

  col += (hash21(gl_FragCoord.xy + uTime) - 0.5) * 0.018;
  float vig = smoothstep(1.05, 0.25, length(uv - 0.5));
  col *= 0.9 + 0.1 * vig;
  col = 1.0 - exp(-col * 1.15);
  gl_FragColor = vec4(col, 1.0);
}`
