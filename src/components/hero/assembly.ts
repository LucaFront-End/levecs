import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { optics } from './optics';

const tau = Math.PI * 2;
const V = THREE.Vector3;

// Redondeo independiente para las cuatro esquinas y para el canto de cada placa.
function plate(width: number, height: number, bevel: number, corner = .22) {
  const points: number[] = [], normals: number[] = [], indices: number[] = [];
  const w = width / 2 - corner;
  const stride = 4 * 17;
  const h = height / 2 - bevel;
  for (let j = 0; j < 12; j++) {
    const a = (j - (j < 6 ? 5 : 6)) * Math.PI / 10;
    const radius = corner - bevel * (1 - Math.cos(a));
    for (let c = 0; c < 4; c++) {
      const start = c * Math.PI / 2;
      const x = Math.sign(Math.cos(start + .78)) * w;
      const z = Math.sign(Math.sin(start + .78)) * w;
      for (let i = 0; i <= 16; i++) {
        const angle = start + i * Math.PI / 32;
        const u = Math.cos(angle), v = Math.sin(angle);
        points.push(x + radius * u, (j < 6 ? -h : h) + Math.sin(a) * bevel, z + radius * v);
        normals.push(u * Math.cos(a), Math.sin(a), v * Math.cos(a));
        const n = c * 17 + i, next = (n + 1) % stride;
        const p = j * stride + n, q = j * stride + next;
        if (j < 11) indices.push(p, p + stride, q, q, p + stride, q + stride);
        if (n > 0 && next > 0 && j === 0) indices.push(0,p,q);
        if (n > 0 && next > 0 && j === 11) indices.push(j * stride,q,p);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(points,3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals,3));
  geometry.setIndex(indices);
  return geometry;
}

function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry,material);
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

// Los detalles fijos del mismo acabado se dibujan en una sola llamada por estrato.
function batch(parent: THREE.Group, material: THREE.Material, parts: THREE.BufferGeometry[]) {
  const joined = mergeGeometries(parts);
  parts.forEach(p => p.dispose());
  return add(parent,joined,material);
}

function gradient(stops: string[]) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 256;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createRadialGradient(128,128,0,128,128,128);
  stops.forEach((value,i) => g.addColorStop(i / (stops.length-1),value));
  ctx.fillStyle = g;
  ctx.fillRect(0,0,256,256);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

function ring(radius: number, thickness: number, y: number, length = tau) {
  return new THREE.TorusGeometry(radius,thickness,6,96,length).rotateX(-Math.PI/2).translate(0,y,0);
}

function border(width: number, y: number, line: number, r = .2) {
  const shape = (inset: number) => {
    const path = new THREE.Shape();
    const w = width / 2 - r;
    for (let c = 0; c < 4; c++) {
      const a = c * Math.PI / 2;
      path.absarc(Math.sign(Math.cos(a+.78))*w,Math.sign(Math.sin(a+.78))*w,r-inset,a,a+Math.PI/2,false);
    }
    path.closePath();
    return path;
  };
  const outline = shape(0);
  outline.holes.push(shape(line));
  return new THREE.ShapeGeometry(outline,14).rotateX(-Math.PI/2).translate(0,y,0);
}

function microprint() {
  const sheet = document.createElement('canvas');
  sheet.width = 512;
  sheet.height = 72;
  const ctx = sheet.getContext('2d')!;
  ctx.font = '500 56px Arial';
  ctx.fillStyle = '#122952';
  ctx.textAlign = 'center';
  ctx.fillText('L E V E C S', 256, 56);
  const map = new THREE.CanvasTexture(sheet);
  map.colorSpace = THREE.SRGBColorSpace;
  return new THREE.MeshBasicMaterial({ map, transparent:true, depthWrite:false });
}

export function buildAssembly() {
  const { lensMaterial, panel, metal, uTime, focus } = optics();
  const white = new THREE.MeshBasicMaterial({color:0xf8ffff});
  const cyan = new THREE.MeshBasicMaterial({color:0x76edff});
  const blue = new THREE.MeshBasicMaterial({color:0x0060f9});
  const ink = new THREE.MeshBasicMaterial({color:0x132b55});
  const silver = metal(0xc1d6f5), cobalt = metal(0x095bea);
  const root = new THREE.Group();
  const layers = [new THREE.Group(), new THREE.Group(), new THREE.Group()];
  const [shield, cloud, network] = layers;
  root.add(...layers);
  const shadow = gradient(['#021036bb','#0a1f55a0','#1538755c','#4874c21c','#297cff00']);
  const glow = gradient(['#ccffffef','#1edbffb0','#0077ff45','#207fff0e','#007bff00']);
  function pool(group: THREE.Object3D, texture: THREE.Texture, width: number, y: number, strength: number) {
    const material = new THREE.MeshBasicMaterial({map:texture,transparent:true,opacity:strength,depthWrite:false});
    const mesh = add(group,new THREE.PlaneGeometry(width,width),material,0,y);
    mesh.rotation.x = -Math.PI/2;
    return mesh;
  }
  pool(network,shadow,4.45,-.33,.72);
  pool(network,shadow,3.93,-.32,.53);

  // Cuerpo inferior de aluminio. Ranuras, testigos y cuatro buses de fibra en la cara superior.
  add(network,plate(2.64,.075,.027),ink,0,-.137);
  add(network,plate(2.695,.04,.016),silver,0,-.084);
  add(network,plate(2.72,.17,.042),panel(2,2.72,.17));
  const vents: THREE.BufferGeometry[] = [], leds: THREE.BufferGeometry[] = [];
  const circuits: THREE.BufferGeometry[] = [];
  for (let side = 0; side < 4; side++) {
    const a = side*Math.PI/2;
    for(let i=0;i<19;i++){
      vents.push(new THREE.BoxGeometry(.017,.068,.008).translate(.25+i*.042,0,1.36).rotateY(a));
    }
    for(let i=0;i<4;i++){
      const x = -1.016+i*.080;
      vents.push(new THREE.CylinderGeometry(.024,.024,.009,16).rotateX(Math.PI/2).translate(x,0,1.36).rotateY(a));
      leds.push(new THREE.CylinderGeometry(.014,.014,.012,16).rotateX(Math.PI/2).translate(x,0,1.36).rotateY(a));
    }
    for(let i=0;i<9;i++){
      const x = (i-4)*.083;
      const z = .78 - Math.abs(x) * .36;
      const path = new THREE.CurvePath<THREE.Vector3>();
      const nodes = [new V(x,.091,.5),new V(x,.091,z),new V(x*2,.091,z+Math.abs(x)),new V(x*2,.091,1.16)];
      for (let k=0;k<3;k++) if (!nodes[k].equals(nodes[k+1])) path.add(new THREE.LineCurve3(nodes[k],nodes[k+1]));
      circuits.push(new THREE.TubeGeometry(path,26,.006,4,false).rotateY(a));
      circuits.push(new THREE.SphereGeometry(.019,8,6).scale(1,.25,1).translate(2*x,.093,1.16).rotateY(a));
    }
  }
  batch(network,ink,vents);
  batch(network,blue,[...circuits,ring(.53,.009,.094),border(2.516,.088,.009)]);
  batch(network,cyan,leds);
  const wordmark = microprint();
  add(network,new THREE.PlaneGeometry(.66,.088),wordmark,-.26,0,1.366);
  add(network,new THREE.PlaneGeometry(.66,.088),wordmark,1.366,0,.26).rotation.y=Math.PI/2;
  const baseShade = pool(network,shadow,4.02,.096,1);
  pool(network,glow,2.8,.101,.75);

  // Plano de cómputo de zafiro, dos cantos metálicos y una matriz de celdas.
  add(cloud,plate(2.47,.055,.024),silver,0,-.12);
  add(cloud,plate(2.52,.215,.035),panel(1,2.52,.215));
  add(cloud,plate(2.535,.014,.006),cyan,0,-.035);
  add(cloud,plate(2.48,.022,.008),silver,0,.108);
  add(cloud,plate(2.43,.022,.009),panel(1,2.43,.022),0,.126);
  const cells: THREE.BufferGeometry[] = [];
  for(let x=-2;x<=2;x++) for(let z=-2;z<=2;z++){
    cells.push(plate(.385,.048,.019,.049).translate(x*.401,.157,z*.401));
  }
  batch(cloud,cobalt,cells);
  batch(cloud,cyan,[border(2.31,.14,.011),ring(.59,.008,.19),ring(.67,.006,.19)]);
  const cloudShade = pool(cloud,shadow,3.68,.191,.97);
  pool(cloud,glow,2.55,.193,.72);

  // Cristal superior y lente concéntrica.
  add(shield,plate(2.246,.038,.017),silver,0,-.098);
  add(shield,plate(2.32,.175,.04),panel(0,2.32,.175));
  const halo = pool(shield,glow,2.6,.09,.83);
  batch(shield,white,[border(2.22,.09,.012),ring(.785,.013,.108),ring(.942,.005,.103)]);
  batch(shield,cyan,[border(2.09,.091,.007),ring(.678,.021,.103)]);
  const dial: THREE.BufferGeometry[] = [];
  for(let i=0;i<96;i++){
    dial.push(new THREE.BoxGeometry(i%8===0?.014:.008,.004,i%8===0?.09:.045)
      .translate(0,.11,.863).rotateY(tau*i/96));
  }
  batch(shield,white,dial);
  const rotor = new THREE.Group();
  shield.add(rotor);
  batch(rotor,white,[0,Math.PI].map(a => ring(.71,.017,.12,1.9).rotateY(a)));
  pool(shield,shadow,1.39,.124,.78);
  const node = new THREE.Group();
  shield.add(node);
  const orb = new THREE.Group();
  node.add(orb);
  add(orb,new THREE.SphereGeometry(.826,96,64),lensMaterial);

  // Los cinco nodos y las curvas de la marca sobre la superficie de la esfera.
  const shell = new THREE.Group();
  orb.add(shell);
  function project(x: number, y: number) {
    return new V(x,y,Math.sqrt(Math.max(0,1-x*x-y*y))).normalize().multiplyScalar(.836);
  }
  const marks = [project(-.32,.58),project(-.29,-.57),project(.71,-.14),project(.08,.933),project(.78,.375)];
  const paths: THREE.BufferGeometry[] = [];
  function connect(a: THREE.Vector3, b: THREE.Vector3, weight: number) {
    const points = Array.from({length:25},(_,i)=>a.clone().lerp(b,i/24).normalize().multiplyScalar(.833));
    paths.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points),32,weight,6,false));
  }
  connect(marks[0],marks[1],.014);
  connect(marks[0],marks[2],.014);
  connect(marks[1],marks[2],.014);
  connect(marks[0],marks[3],.009);
  connect(marks[2],marks[4],.009);
  connect(marks[0],project(-.92,.37),.008);
  connect(marks[1],project(-.54,-.78),.009);
  batch(shell,white,paths);
  marks.forEach((point,i)=>{
    const pin = new THREE.Group();
    pin.position.copy(point);
    pin.quaternion.setFromUnitVectors(new V(0,1,0),point.clone().normalize());
    pin.scale.setScalar(i<3 ? 1 : .6);
    shell.add(pin);
    add(pin,new THREE.CylinderGeometry(.084,.09,.024,36),white);
    add(pin,new THREE.SphereGeometry(.066,32,22),cobalt,0,.009).scale.y=.64;
  });

  const tracks = [-.34,.28].map((tilt,i)=>{
    const orbit = new THREE.Group();
    node.add(orbit);
    orbit.rotation.order = 'ZXY';
    orbit.rotation.z = tilt;
    orbit.rotation.x = i===0 ? .28 : .44;
    const radius = i===0 ? 1.31 : 1.13;
    add(orbit,ring(radius,.007,0),i===0 ? cobalt : silver);
    const runner = new THREE.Group();
    orbit.add(runner);
    add(runner,new THREE.SphereGeometry(i===0?.058:.041,32,20),cobalt,radius);
    add(runner,ring(radius,.011,0,.51),i===0 ? blue : cyan);
    return runner;
  });

  return {
    root, layers, focus,
    tick(t: number, split: number, yaw: number, tilt: number) {
      uTime.value = t;
      node.rotation.order = 'YXZ';
      node.rotation.set(-tilt, -yaw, 0);
      node.position.y = 1.10 + .037*Math.sin(t*1.22);
      shell.rotation.y = .13*Math.sin(t*.65) + .22*(yaw+.7) + .06;
      shell.rotation.x = .08*Math.cos(t*.48);
      tracks[0].rotation.y = t*.47+2.64;
      tracks[1].rotation.y = .65-t*.41;
      rotor.rotation.y = t*.58;
      baseShade.material.opacity = 1 - .69*split;
      cloudShade.material.opacity = .95 - .76*split;
      halo.material.opacity = .72 + Math.sin(t*1.6)*.17;
    },
    dispose() {
      const resources = new Set<{dispose():void}>([shadow,glow,wordmark.map!]);
      root.traverse(object => {
        if(object instanceof THREE.Mesh){
          resources.add(object.geometry);
          resources.add(object.material);
        }
      });
      resources.forEach(r=>r.dispose());
    }
  };
}
