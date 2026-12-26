// The mochi and its bed of powder, traced for each pixel from the token colours.
// The hashes and the noise are by Inigo Quilez and David Hoskins; their notices are in preview/public/THIRD_PARTY_NOTICES.md.
// One unit is 100 px of the shape at its designed width, `designWidth` in mochi-painter.ts.

export const vertexShader = `#version 300 es
in vec2 corner;
void main() { gl_Position = vec4(corner, 0.0, 1.0); }`;

export const fragmentShader = `#version 300 es
precision highp float;

uniform vec2 size;
uniform float ratio;
uniform vec2 origin;
uniform float scale;
uniform vec3 powder;
uniform vec3 dough;
uniform vec3 page;
uniform vec3 night;
uniform vec3 glimmer;
uniform bool atNight;
uniform vec3 press;
uniform bool smoothEdges;
out vec4 paint;

const vec3 radii = vec3(2.95, 2.32, 2.5);
const float foot = 1.12;
const float turning = 1.1;
const float tilt = 0.27;

vec3 toLinear(vec3 c) {
  return mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
}

vec3 toScreen(vec3 c) {
  c = max(c, 0.0);
  return mix(c * 12.92, 1.055 * pow(c, vec3(1.0 / 2.4)) - 0.055, step(0.0031308, c));
}

// The light the powder throws back, and how far it tints what it falls on.
vec3 bounce() { return toLinear(glimmer); }
vec3 tinted(float share) {
  vec3 light = bounce();
  return mix(vec3(1.0), light / dot(light, vec3(0.2126, 0.7152, 0.0722)), share);
}

float hash(vec3 p) {
  p = fract(p * 0.3183099 + 0.1) * 17.0;
  return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
}

float hash(vec2 p) {
  vec3 q = fract(vec3(p.xyx) * 0.1031);
  q += dot(q, q.yzx + 33.33);
  return fract((q.x + q.y) * q.z);
}

float noise(vec3 p) {
  vec3 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  vec2 o = vec2(0.0, 1.0);
  return mix(
    mix(mix(hash(i), hash(i + o.yxx), f.x), mix(hash(i + o.xyx), hash(i + o.yyx), f.x), f.y),
    mix(mix(hash(i + o.xxy), hash(i + o.yxy), f.x), mix(hash(i + o.xyy), hash(i + o.yyy), f.x), f.y),
    f.z);
}

float clouds(vec3 p) {
  float sum = 0.0, weight = 0.5;
  for (int i = 0; i < 5; i++) {
    sum += weight * noise(p);
    p = p * 2.03 + vec3(1.7, 9.2, 3.1);
    weight *= 0.5;
  }
  return sum;
}

// The distance to a settled body: widest below its middle, round above, flat below.
// Where it is pressed it gives way downwards and grows a little wider.
float body(vec3 p) {
  vec2 away = p.xz - press.xy;
  p.y /= max(1.0 - 0.17 * press.z * exp(-0.17 * dot(away, away)), 0.4);
  p.x = p.x / (1.0 + 0.035 * press.z) - 0.06 * p.y;
  p.y -= foot;
  // The low half passes into the high one over a good part of the height, so the sides have no corner.
  float rise = clamp(0.5 + 0.5 * p.y / turning, 0.0, 1.0);
  rise *= rise * rise * (rise * (6.0 * rise - 15.0) + 10.0);
  vec3 q = abs(p) / vec3(radii.x, mix(foot, radii.y, rise), radii.z);
  q *= 1.0 + 0.018 * (noise(p * 0.62 + vec3(4.0, 1.0, 2.0)) - 0.5);
  float power = mix(2.5, 2.15, rise);
  float around = pow(pow(q.x, 2.25) + pow(q.z, 2.25), 1.0 / 2.25);
  return (pow(pow(around, power) + pow(q.y, power), 1.0 / power) - 1.0) * radii.y * 0.8;
}

vec3 normalAt(vec3 p) {
  vec2 e = vec2(0.004, 0.0);
  return normalize(vec3(
    body(p + e.xyy) - body(p - e.xyy),
    body(p + e.yxy) - body(p - e.yxy),
    body(p + e.yyx) - body(p - e.yyx)));
}

float lightOn(vec3 p, vec3 light) {
  float open = 1.0, t = 0.05;
  for (int i = 0; i < 40; i++) {
    float d = body(p + light * t);
    open = min(open, 0.5 + 0.85 * d / t);
    if (open < 0.0 || t > 14.0) break;
    t += clamp(d, 0.05, 0.6);
  }
  open = clamp(open, 0.0, 1.0);
  return open * open * (3.0 - 2.0 * open);
}

float litBed(vec3 p, vec3 light) {
  float d = max(body(p), 0.0);
  float contact = 1.0 - 0.42 * exp(-3.2 * d) - 0.16 * exp(-0.9 * d);
  return (d > 3.0 ? 1.0 : 1.0 - 0.4 * (1.0 - lightOn(p + vec3(0.0, 0.01, 0.0), light))) * contact;
}

vec3 bed(vec3 p, vec2 at, float lit) {
  vec3 colour = toLinear(powder) * mix(bounce() * 0.62, vec3(1.0), lit);

  vec2 ground = vec2(p.x, p.z * sin(tilt));
  vec2 cell = floor(at * 1.6);
  float grain = hash(cell), other = hash(cell + 19.7), clump = hash(floor(at * 0.62) + 3.0);
  colour *= 1.0 + 0.09 * (clouds(vec3(ground * 5.0, 6.0)) - 0.47) + 0.075 * (grain - 0.5)
    - 0.10 * step(0.965, other) + 0.06 * step(0.95, grain);

  // Towards the lower edge the powder thins out into single grains on the page.
  float left = (size.y - at.y) / 100.0 - 0.34
    + 0.24 * (noise(vec3(ground.x * 0.36 + 0.4, 1.0, 3.0)) - 0.5)
    + 0.20 * (clouds(vec3(at * 0.05, 1.0)) - 0.5);
  float dense = pow(smoothstep(-0.40, 0.16, left), 3.0);

  // At night the powder lies only around the mochi, lit by it, and is lost in the dark grain by grain.
  if (atNight) {
    float away = max(body(p), 0.0) + 0.3 * (clouds(vec3(ground * 1.3, 2.0)) - 0.5);
    away *= 1.0 + 0.9 * smoothstep(0.0, 2.0, p.z);
    colour *= mix(0.34, 1.0, exp(-1.1 * max(away, 0.0)));
    float strewn = pow(smoothstep(1.15, 0.1, away), 1.8);
    colour = mix(toLinear(night), colour,
      max(step(other, strewn), step(clump, strewn * strewn)) * step(0.002, strewn));
  }
  // At the upper edge it is as plain as the ground that goes on above it when the page is pulled down.
  colour = mix(toLinear(night), colour, smoothstep(0.0, 64.0, at.y));
  float covered = max(step(other, dense), step(clump, dense * dense));
  return mix(toLinear(page), colour, covered);
}

vec3 skin(vec3 p, vec2 at, float above, vec3 light, vec3 view) {
  vec3 normal = normalAt(p);
  float starch = smoothstep(0.34, 0.62,
    0.62 * clouds(p * 2.1 + 3.0) + 0.38 * clouds(p * 13.0) + 0.10 * normal.y);
  starch = min(starch + 0.55 * smoothstep(0.60, 0.72, clouds(p * 26.0)), 1.0);

  float height = above + 1.1 * (clouds(p * 1.7 + 8.0) - 0.5);
  float coat = smoothstep(1.05, 0.0, height) + 0.45 * smoothstep(0.5, 0.0, above);
  coat = smoothstep(0.0, 0.16,
    0.95 * coat + 0.55 * (clouds(p * 15.0) - 0.5) - 0.92 * hash(floor(at * 1.6) + 5.0));
  starch = max(starch, coat);

  vec3 rough = vec3(noise(p * 34.0), noise(p * 34.0 + 5.0), noise(p * 34.0 + 9.0)) - 0.5;
  normal = normalize(normal + rough * mix(0.03, 0.13, starch) * (1.0 + 2.0 * coat));

  float key = clamp((dot(normal, light) + 0.55) / 1.55, 0.0, 1.0);
  key = 0.35 * key * key * (3.0 - 2.0 * key) + 0.65 * key;
  float facing = max(dot(normal, view), 0.0);
  vec3 lit = key * vec3(0.66, 0.645, 0.61)
    + (0.5 + 0.5 * normal.y) * 0.225
    + facing * vec3(0.15, 0.147, 0.14)
    + clamp(0.4 - 0.6 * normal.y, 0.0, 1.0) * 0.30 * toLinear(powder)
    + 0.05 * bounce();
  float bright = clamp(dot(lit, vec3(0.333)), 0.0, 1.0);

  vec3 colour = toLinear(dough) * mix(0.935 * tinted(0.08), vec3(1.0), starch) * lit;
  colour *= mix(0.98 * tinted(0.25), vec3(1.0), smoothstep(0.30, 0.85, bright));
  colour += 0.10 * (1.0 - starch) * (pow(1.0 - facing, 3.0) * bounce()
    + pow(max(dot(normal, normalize(light + view)), 0.0), 26.0));
  colour *= 1.0 - 0.10 * smoothstep(0.16, 0.0, above);

  float grain = hash(floor(at * 2.0)) - 0.5;
  float shade = smoothstep(0.1, 0.7, bright);
  float low = smoothstep(0.42, 0.02, above + 0.5 * (clouds(p * 2.0) - 0.5));
  colour = mix(colour, toLinear(powder) * mix(0.80, 1.0, shade), 0.72 * low);
  colour = mix(colour, toLinear(powder) * mix(0.74, 1.0, shade) * (1.0 + 0.22 * grain), 0.92 * coat);
  return colour * (1.0 + 0.05 * grain);
}

// How far a point is below the crest of the low drift of powder that hides the front of the foot, in units of 100 px.
float driftOver(vec2 at) {
  return (at.y - size.y) / 100.0 + 0.46
    + 0.16 * (noise(vec3(at.x * 0.011, 7.0, 2.0)) - 0.5)
    + 0.10 * (clouds(vec3(at * 0.06, 4.0)) - 0.5);
}

vec3 look(vec2 pixel) {
  vec2 at = vec2(pixel.x, size.y * ratio - pixel.y) / ratio;
  vec2 s = (at - origin) / (100.0 * scale) * vec2(1.0, -1.0);
  // The grains lie around the mochi and not from the edge of the painting, so they are the same at every width.
  at.x += 1200.0 - origin.x;
  vec3 up = vec3(0.0, cos(tilt), -sin(tilt));
  vec3 view = vec3(0.0, sin(tilt), cos(tilt));
  vec3 eye = vec3(s.x, 0.0, 0.0) + up * s.y + view * 16.0;
  vec3 light = normalize(vec3(-0.62, 1.05, 0.42));
  float ground = eye.y / view.y;

  if (abs(s.x) < 3.4 && s.y > -0.8 && s.y < 3.7) {
    float t = 11.0, d = 1.0;
    for (int i = 0; i < 80 && t < ground && d > 0.002; i++) {
      d = body(eye - view * t);
      t += d;
    }
    // A ray along the rim of a dent runs out of steps just above the skin.
    if (d < 0.03 && t < ground) {
      vec3 p = eye - view * t;
      float above = min(p.y, -2.2 * driftOver(at));
      float grain = hash(floor(at * 1.6) + 11.0);
      if (above < 0.12 * (grain - 0.5)) return bed(eye - view * ground, at, 0.96);
      return skin(p, at, above, light, view);
    }
  }
  vec3 p = eye - view * ground;
  return bed(p, at, litBed(p, light));
}

void main() {
  vec2 pixel = gl_FragCoord.xy;
  vec3 colour = smoothEdges
    ? 0.25 * (look(pixel + vec2(0.125, 0.375)) + look(pixel + vec2(-0.125, -0.375))
      + look(pixel + vec2(0.375, -0.125)) + look(pixel + vec2(-0.375, 0.125)))
    : look(pixel);
  paint = vec4(toScreen(colour), 1.0);
}`;
