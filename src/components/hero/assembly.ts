import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { optics } from './optics';

const V = THREE.Vector3;
const solid = (color: number) => new THREE.MeshBasicMaterial({color});

function add(parent: THREE.Object3D, geometry: THREE.BufferGeometry, material: THREE.Material, x = 0, y = 0, z = 0) {
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}

function relief(path: THREE.Shape, depth: number, edge: number) {
  const raw = new THREE.ExtrudeGeometry(path, {
    depth, bevelEnabled: edge > 0, bevelThickness: edge, bevelSize: edge,
    bevelSegments: 5, curveSegments: 12,
  });
  // Unir los vértices de los biseles para obtener reflejos continuos.
  raw.deleteAttribute('normal');
  raw.deleteAttribute('uv');
  const geometry = mergeVertices(raw);
  geometry.computeVertexNormals();
  raw.dispose();
  return geometry;
}

function shieldOutline() {
  const s = new THREE.Shape();
  s.moveTo(0,1.32);
  s.bezierCurveTo(.19,1.32,.46,1.03,.97,.95);
  s.quadraticCurveTo(1.1,.93,1.1,.79);
  s.lineTo(1.1,.03);
  s.bezierCurveTo(1.1,-.65,.63,-1.09,.105,-1.37);
  s.quadraticCurveTo(0,-1.426,-.105,-1.37);
  s.bezierCurveTo(-.63,-1.09,-1.1,-.65,-1.1,.03);
  s.lineTo(-1.1,.79);
  s.quadraticCurveTo(-1.1,.93,-.97,.95);
  s.bezierCurveTo(-.46,1.03,-.19,1.32,0,1.32);
  return s;
}

function pipe(points: THREE.Vector3[], radius: number) {
  return new THREE.TubeGeometry(new THREE.CatmullRomCurve3(points), Math.max(points.length * 2, 16), radius, 16, false);
}

function disc(radius: number, depth: number) {
  return new THREE.CylinderGeometry(radius, radius, depth, 64).rotateX(Math.PI / 2);
}

function shadowMap() {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d')!;
  const fade = ctx.createRadialGradient(64,64,0,64,64,64);
  fade.addColorStop(0,'rgba(0,8,32,.98)');
  fade.addColorStop(.52,'rgba(0,8,32,.63)');
  fade.addColorStop(1,'rgba(0,8,32,0)');
  ctx.fillStyle = fade;
  ctx.fillRect(0,0,128,128);
  return new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(canvas),transparent:true,depthWrite:false});
}

export function buildAssembly() {
  const root = new THREE.Group();
  const {finish, uTime, focus} = optics();
  const steel = finish(0xb3d4ee,1);
  const edge = finish(0x3e729e,.85);
  const black = finish(0x031025,.12);
  const enamel = [finish(0x020916,0),finish(0x003dca,.08,1),finish(0xb6d7f8,.03,2)];
  const cyan = solid(0x5edfff), white = solid(0xf2ffff), ink = solid(0x010714);
  const blue = finish(0x004beb,.12,2);
  const shadow = shadowMap();
  const softShadow = shadow.clone();
  softShadow.opacity = .23;
  const outline = shieldOutline();
  const backing = relief(outline,.07,.048);
  const rim = relief(outline,.014,.015);
  const face = relief(outline,.014,.031);
  const layers = enamel.map((paint,i) => {
    const plate = new THREE.Group();
    root.add(plate);
    add(plate,backing,i === 0 ? edge : steel,0,0,-.115);
    add(plate,rim,i === 2 ? blue : cyan,0,0,.005).scale.set(.987,.987,1);
    add(plate,face,paint,0,0,.04).scale.set(.946,.946,1);
    add(plate,new THREE.PlaneGeometry(1.89,1.78),i === 0 ? shadow : softShadow,.055,-.14,.09);
    return plate;
  });
  const [security,cloud,network] = layers;

  // La cerradura está montada sobre la cara frontal del escudo.
  const shackle = [new V(-.365,.02,0)];
  for (let i=0;i<=28;i++) {
    const a = Math.PI * (1-i/28);
    shackle.push(new V(.365*Math.cos(a),.365+.385*Math.sin(a),0));
  }
  shackle.push(new V(.365,.02,0));
  add(security,pipe(shackle,.093),steel,0,.01,.24);
  for (const x of [-.365,.365]) {
    add(security,new THREE.CylinderGeometry(.118,.118,.098,40),edge,x,.148,.24);
    add(security,new THREE.CylinderGeometry(.12,.12,.031,40),cyan,x,.164,.24);
  }
  add(security,new RoundedBoxGeometry(1.19,.86,.30,6,.15),edge,0,-.286,.243);
  add(security,new RoundedBoxGeometry(1.16,.825,.246,6,.115),black,0,-.267,.304);
  add(security,new RoundedBoxGeometry(1.021,.026,.02,2,.01),cyan,0,-.602,.407);
  for (const x of [-.415,.415]) {
    add(security,disc(.055,.018),edge,x,-.163,.43);
    add(security,disc(.031,.019),cyan,x,-.163,.44);
  }
  add(security,disc(.295,.046),steel,0,-.251,.439);
  add(security,new THREE.TorusGeometry(.267,.02,12,64),white,0,-.251,.463);
  add(security,disc(.248,.016),cyan,0,-.251,.465);
  const slot = new THREE.Shape();
  slot.moveTo(-.044,.002);
  slot.bezierCurveTo(-.156,.062,-.091,.168,0,.168);
  slot.bezierCurveTo(.091,.168,.156,.062,.044,.002);
  slot.lineTo(.078,-.145);
  slot.lineTo(-.078,-.145);
  slot.closePath();
  add(security,relief(slot,.006,.004),ink,0,-.251,.476);

  const seal = new THREE.Group();
  security.add(seal);
  seal.position.set(.83,.86,.20);
  add(seal,disc(.328,.114),steel);
  add(seal,disc(.301,.045),black,0,0,.07);
  add(seal,new THREE.TorusGeometry(.29,.014,10,64),cyan,0,0,.10);
  const check = new THREE.Shape();
  check.moveTo(-.184,-.003);
  check.lineTo(-.132,.052);
  check.lineTo(-.055,-.025);
  check.lineTo(.122,.148);
  check.lineTo(.18,.094);
  check.lineTo(-.055,-.143);
  check.closePath();
  add(seal,relief(check,.026,.013),white,0,0,.104);

  // Los otros dos símbolos quedan ocultos dentro del escudo hasta que se abre.
  const puff = new THREE.Shape();
  puff.moveTo(-.43,-.34);
  puff.bezierCurveTo(-.88,-.34,-.89,.26,-.51,.31);
  puff.bezierCurveTo(-.37,.77,.32,.78,.426,.274);
  puff.bezierCurveTo(.95,.27,.91,-.34,.49,-.34);
  puff.closePath();
  add(cloud,relief(puff,.045,.036),steel,0,.025,.145);
  add(cloud,relief(puff,.027,.019),white,0,.038,.219).scale.setScalar(.95);
  for (const x of [-.34,0,.34]) {
    const length = x === 0 ? .48 : .26;
    add(cloud,new RoundedBoxGeometry(.05,length,.035,2,.016),cyan,x,-.297-length/2,.149);
    add(cloud,disc(.091,.04),white,x,-.297-length,.152);
  }

  const nodes = [new V(0,.56),new V(-.57,-.35),new V(.57,-.35)];
  const hub = new V(0,-.04);
  for (const point of nodes) {
    add(network,pipe([hub,point],.05),blue,0,0,.165);
    add(network,disc(.204,.072),blue,point.x,point.y,.18);
    add(network,disc(.108,.032),white,point.x,point.y,.224);
  }
  add(network,disc(.255,.095),blue,0,hub.y,.195);
  add(network,disc(.148,.03),cyan,0,hub.y,.254);

  return {
    root, layers, focus,
    tick(time: number, split: number) {
      uTime.value = time;
      // Pasar de tres placas encastradas a una vista en diagonal sin cruzarlas.
      for (let i=0; i<layers.length; i++) {
        const plate = layers[i];
        const delta = i-1;
        plate.position.set(delta*1.30*split, -delta*.77*split, -delta*.36);
        plate.scale.setScalar((1-.44*split)*(1+.08*focus[i].value));
        plate.rotation.z = -.10 + .10*split;
      }
    },
    dispose() {
      const resources = new Set<{dispose():void}>([shadow.map!]);
      root.traverse(object => {
        if (object instanceof THREE.Mesh) {
          resources.add(object.geometry);
          resources.add(object.material);
        }
      });
      resources.forEach(resource=>resource.dispose());
    }
  };
}
