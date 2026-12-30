import * as THREE from 'three';

// Softboxes de estudio compartidos por el acero, el esmalte y el cristal.
// Las bandas se reflejan al cambiar la orientación de cada pieza.
const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPoint;
  void main() {
    vNormal = normalMatrix * normal;
    vPoint = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
  }
`;

const fragmentShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPoint;
  uniform vec3 uTint;
  uniform float uPolish;
  uniform float uFocus;
  uniform float uTime;
  float stripe(float x, float center, float width, float softness) {
    return 1. - smoothstep(width,width + softness,abs(x-center));
  }
  void main() {
    vec3 n = normalize(vNormal);
    vec3 r = reflect(vec3(0.,0.,-1.), n);
    float rim = pow(1.-clamp(n.z,0.,1.), 2.);
    float h = r.y - .32*r.x + .14*r.z + .055*vPoint.y;
    float v = r.x + .21*r.z - .16*r.y;
    float sweep = vPoint.y - .56*vPoint.x + .15*sin(uTime*.65) - .7*r.x;
    float key = stripe(h,.72,.15,.18) + .44*stripe(h,.43,.013,.025);
    float side = stripe(v,.93,.07,.15) + .64*stripe(v,-.73,.055,.20);
    float fill = stripe(h,-.53,.05,.32);
    float diffuse = .57 + .23*n.y + .14*n.z - .09*n.x;
    float falloff = smoothstep(-1.2,1.4,vPoint.y-.34*vPoint.x);
    vec3 blue = vec3(.055,.53,1.);
    vec3 ice = vec3(.74,.92,1.);
    vec3 enamel = uTint*(diffuse+.37*falloff);
    enamel += vec3(.08,.16,.25)*falloff + vec3(.025,.09,.13)*stripe(sweep,.82,.24,.38);
    enamel += .055*ice*stripe(sweep,.55,.008,.06);
    enamel += rim*blue*.38 + .32*side*blue + (.06+.27*rim)*key*ice;
    enamel += .17*fill*blue;
    vec3 metal = uTint*(.36+.32*sin(5.*h-1.7*v)+.4*diffuse);
    metal += .48*ice*key + .62*ice*side + .38*blue*fill;
    metal += .38*stripe(h,-.21,.015,.08) + .33*rim*ice;
    vec3 col = mix(enamel,metal,uPolish);
    col += uFocus*(.10*ice+.35*blue*rim+.16*blue*falloff);
    gl_FragColor = vec4(col,1.);
  }
`;

export function optics() {
  const uTime = { value: 0 };
  const focus = [0,1,2].map(() => ({ value: 0 }));
  const finish = (hex: number, polish: number, layer = 0) => new THREE.ShaderMaterial({
    vertexShader, fragmentShader,
    uniforms: {
      uTint: { value: new THREE.Color(hex).convertLinearToSRGB() },
      uPolish: { value: polish }, uTime, uFocus: focus[layer],
    },
  });
  return { finish, uTime, focus };
}
