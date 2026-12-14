shader_type canvas_item;
// A photo print fading like a water-damaged old photograph (2D plan §7:
// "the portrait fades like a water-damaged photo"). Used for lost and
// banished portraits on the vote screen and the prints in the story images.
//   fade 0 = a fresh print, 1 = washed out to bare paper
//   ripple > 0 = seen through shallow water (MATCH_CAUGHT's puddle)

uniform float fade : hint_range(0.0, 1.0) = 0.0;
uniform float ripple = 0.0;
uniform vec2 seed = vec2(3.1, 7.7);

float hash(vec2 p) {
	return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
}

float noise(vec2 p) {
	vec2 i = floor(p);
	vec2 f = fract(p);
	f = f * f * (3.0 - 2.0 * f);
	return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
		mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
}

void fragment() {
	vec2 uv = UV;
	if (ripple > 0.0) {
		uv.x += sin(uv.y * 38.0 + TIME * 3.0) * 0.006 * ripple;
		uv.y += sin(uv.x * 27.0 + TIME * 2.2) * 0.004 * ripple;
	}
	vec4 c = texture(TEXTURE, uv);
	float g = dot(c.rgb, vec3(0.299, 0.587, 0.114));
	vec3 sepia = vec3(g * 1.07, g * 0.93, g * 0.74);
	vec3 col = mix(c.rgb, sepia, clamp(fade * 1.6, 0.0, 1.0));

	// Water stains eat the picture as fade rises, leaving bare paper.
	float n = noise(uv * 5.0 + seed) * 0.6 + noise(uv * 15.0 + seed * 2.0) * 0.4;
	float t = fade * 1.3 - 0.15;
	float keep = smoothstep(t - 0.08, t + 0.08, n);
	vec3 paper = vec3(0.86, 0.8, 0.67);
	col = mix(paper, col, keep);
	// A brown tide mark along the edge of each stain.
	float line = 1.0 - smoothstep(0.0, 0.035, abs(n - t));
	col = mix(col, vec3(0.5, 0.38, 0.25), line * 0.55 * step(0.01, fade));
	COLOR = vec4(col, c.a * COLOR.a);
}
