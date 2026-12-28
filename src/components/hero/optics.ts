import * as THREE from 'three';

// Todos los materiales comparten el entorno de estudio y la misma dirección de luz.
// Se pintan en sRGB directamente en el canvas transparente, sin postprocesado.
const vertexShader = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPoint;
  varying vec3 vLocal;
  void main() {
    vNormal = normalize(normalMatrix * normal);
    vLocal = normal;
    vPoint = position;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const studio = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vPoint;
  uniform float uTime;
  uniform float uFocus;
  float band(float x, float w, float feather) {
    return 1.0 - smoothstep(w, w + feather, abs(x));
  }
  float lightBox(vec3 r, vec3 axis, float w, float h, float tilt) {
    vec3 z = normalize(axis);
    vec3 x = normalize(cross(z,vec3(0.,1.,0.)));
    vec3 y = cross(x,z);
    vec2 uv = vec2(dot(r,x), dot(r,y));
    uv = mat2(cos(tilt),sin(tilt),-sin(tilt),cos(tilt)) * uv;
    return band(uv.x,w,.055) * band(uv.y,h,.045) * smoothstep(.0,.3,dot(r,z));
  }
  vec3 gloss(vec3 r) {
    float a = lightBox(r, vec3(-.7,.84,.05), .55,.115,.56);
    float b = lightBox(r, vec3(.96,.32,-.14), .065,.53,-.3);
    float c = lightBox(r, vec3(-.68,-.55,-.7), .29,.056,-.85);
    return a * vec3(1.,1.,1.) + b * vec3(.65,.9,1.) + c * vec3(.47,.76,1.);
  }
`;

const lens = /* glsl */ `
  void main(){
    vec3 n = normalize(vNormal);
    vec3 r = reflect(vec3(0.,0.,-1.),n);
    float z = max(n.z,0.);
    float t = uTime * .28;
    float rim = pow(1.-z,2.);
    vec3 inner = refract(vec3(0.,0.,-1.),n,.70);
    vec3 p = n + 1.8 * inner * abs(dot(n,inner));
    // Tres bandas de luz que se curvan con la superficie interior de la esfera.
    float edge = p.y + .31*sin(3.6*p.x - t + p.z*1.3) - .26*p.x + .1*cos(t);
    float arc = p.y + .51*p.x + .3*cos(p.y*4. + t*.75) - .6*p.z;
    float deep = smoothstep(-.6,.55,edge);
    vec3 col = mix(vec3(.014,.032,.245),vec3(.008,.29,.92),deep);
    col = mix(col, vec3(.015,.092,.57), .78*band(arc-.47,.1,.55));
    col += vec3(.04,.32,.47)*band(edge+.34,.012,.325);
    col += vec3(.08,.41,.48)*band(arc+.31,.01,.19);
    col += vec3(.04,.16,.27)*band(edge-.42,.004,.085);
    col += vec3(.025,.074,.15)*band(arc-.48,.001,.012);
    float wave = n.y - .24*sin(3.35*n.x+t+.7) + .31*n.x + .57*n.z;
    float fold = n.y + .37*cos(2.2*n.x - t*.63) - .21*n.x + .26*n.z;
    col += vec3(.012,.19,.4)*band(wave,.015,.22);
    col += vec3(.11,.32,.38)*band(wave-.09,.003,.017) * (1.-smoothstep(.25,.77,n.x));
    col += vec3(.08,.22,.29)*band(fold,.001,.09);
    col += vec3(.09,.33,.52)*band(z-.45,.01,.15);
    col += vec3(.38,.52,.53)*band(z-.32,.005,.035) * smoothstep(-.21,.6,-n.y);
    col += vec3(.24,.39,.76)*pow(1.-z,1.45);
    col = mix(col,vec3(.045,.25,.86),1.-smoothstep(.1,.28,z));
    col = mix(col,vec3(.73,.92,1.),1.-smoothstep(.04,.17,z));
    col += vec3(.24,.37,.57)*smoothstep(.16,1.,n.y);
    col += vec3(.09,.23,.4)*pow(max(0.,dot(n,normalize(vec3(-.41,.77,.6)))),9.);
    col += gloss(r) * (.48 + .46*rim);
    col += vec3(.13,.32,.58)*lightBox(r, vec3(.06,.76,-.66),.54,.022,.36);
    col += vec3(.21,.51,.59)*pow(max(0.,dot(n,normalize(vec3(.3,-.93,.32)))),32.);
    col += uFocus * vec3(.035,.1,.19);
    gl_FragColor = vec4(col,1.);
  }
`;

const chassis = /* glsl */ `
  uniform float uLayer;
  uniform float uSize;
  uniform float uHeight;
  varying vec3 vLocal;
  void main(){
    vec3 n = normalize(vNormal);
    vec3 r = reflect(vec3(0.,0.,-1.),n);
    float face = smoothstep(.01,.95, vLocal.y);
    vec2 q = vPoint.xz;
    float radius = length(q);
    vec2 normP = abs(q) / uSize;
    float dist = max(normP.x,normP.y);
    float y = vPoint.y/uHeight + .5;
    float wallX = (abs(vLocal.x) > abs(vLocal.z)) ? q.y : q.x;
    float s = wallX/uSize;
    float shimmer = .5 + .5*sin(9.8*r.x+3.3*r.y+2.1*r.z);
    float lit = smoothstep(-1.,.66,n.x+.38*n.y);
    float glow = .5+.5*cos(uTime*1.36+uLayer*1.8);
    float corner = smoothstep(.1,.42,abs(vLocal.x*vLocal.z));
    float bevel = smoothstep(.04,.25,abs(vLocal.y))*(1.-smoothstep(.81,.99,abs(vLocal.y)));
    vec3 wall = mix(vec3(.42,.51,.69),vec3(.84,.9,.98),lit);
    wall += .07*cos(3.*s+.2);
    wall -= vec3(.19,.16,.1)*(1.-smoothstep(.02,.65,y));
    wall += vec3(.26,.24,.17)*band(s+.48,.06,.32);
    vec3 top = mix(vec3(.67,.76,.92),vec3(.995,1.,1.),smoothstep(-1.1,1.,(q.x-q.y)/uSize));
    if(uLayer < 1.5){
      // Cristal pulido, con canto iluminado y caras de distinto espesor.
      float clear = 1.-step(.5,uLayer);
      vec3 navy = mix(vec3(.016,.067,.25),vec3(.025,.28,.82),clear);
      wall = mix(navy,vec3(.05,.52,1.),lit*(.52+.38*clear));
      wall += vec3(.065,.2,.27)*band(s+.47,.025,.4);
      wall += vec3(.2,.4,.58)*band(y-.35,.018,.19);
      wall += vec3(.34,.5,.65)*band(y-.27,.006,.026);
      wall += vec3(.06,.17,.37)*band(y-.78,.02,.04);
      wall += vec3(.25,.56,.88)*smoothstep(.77,.94,abs(s))*clear;
      wall += vec3(.02,.16,.25)*glow;
      top = mix(vec3(.012,.08,.32),vec3(.04,.34,.98),.5+.38*(q.x-q.y));
      top += vec3(.025,.21,.46)*smoothstep(.62,.98,dist);
      top += vec3(.22,.32,.36)*clear*smoothstep(-.5,.85,(q.x-q.y));
      top += vec3(.2,.34,.48)*clear*band(q.x-q.y+.46,.05,.27);
      top += vec3(.045,.095,.19)*band(q.x-q.y+.93,.02,.08);
      top += vec3(.12,.37,.46)*band(radius-.62,.01,.26);
      wall *= .62+.38*clear;
      top *= .60+.40*clear;
    }
    vec3 spec = gloss(r);
    float edge = clamp(corner+bevel,0.,1.);
    vec3 col = mix(wall,top,face);
    col = mix(col, mix(vec3(.06,.19,.46),vec3(.88,.99,1.),shimmer),edge*.8);
    col += spec * (.32+edge*.53);
    col += edge*vec3(.025,.12,.26);
    col += vec3(.12,.38,.68)*uFocus;
    gl_FragColor=vec4(col,1.);
  }
`;

const alloy = /* glsl */ `
  uniform vec3 uColor;
  void main(){
    vec3 n = normalize(vNormal);
    vec3 r = reflect(vec3(0.,0.,-1.),n);
    float f = .5+.5*sin(6.*r.y-3.*r.x+1.4*r.z);
    float lit = clamp(.48+.48*n.y+.13*n.x+.06*n.z,.08,1.);
    vec3 c = uColor * (.27+.5*f+lit*.51);
    c += vec3(.17,.2,.25) * smoothstep(.25,.42,r.y);
    c += gloss(r)*.66;
    gl_FragColor=vec4(c,1.);
  }
`;

export function optics() {
  const uTime = { value: 0 };
  const focus = [0,1,2].map(() => ({ value: 0 }));
  const lensMaterial = new THREE.ShaderMaterial({
    vertexShader, fragmentShader: studio + lens, uniforms: { uTime, uFocus: focus[0] },
  });
  const metal = (hex: number) => new THREE.ShaderMaterial({
    vertexShader, fragmentShader: studio + alloy,
    uniforms: { uColor: { value: new THREE.Color(hex).convertLinearToSRGB() } },
  });
  const panel = (layer: number, size: number, height: number) => new THREE.ShaderMaterial({
    vertexShader,
    fragmentShader: studio + chassis,
    uniforms: {
      uTime, uFocus: focus[layer], uLayer: { value: layer },
      uSize: { value: size / 2 }, uHeight: { value: height },
    },
  });
  return { lensMaterial, metal, panel, uTime, focus };
}
