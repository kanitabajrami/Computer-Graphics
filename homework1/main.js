import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color('#b8c4c8');

const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.1, 1000);
camera.position.set(7, 6, 10);

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

const controls = new OrbitControls(camera, renderer.domElement);
controls.target.set(0, 1, 0);

scene.add(new THREE.HemisphereLight('white', '#c9ad92', 2.5));

const sun = new THREE.DirectionalLight('#ffe8c4', 2.5);
sun.position.set(-8, 7, 3); // from the window side
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = sun.shadow.camera.bottom = -8;
sun.shadow.camera.right = sun.shadow.camera.top = 8;
sun.shadow.normalBias = 0.03;
scene.add(sun);

function addBox(width, height, depth, color, x, y, z) {
  const geometry = new THREE.BoxGeometry(width, height, depth);
  const material = new THREE.MeshStandardMaterial({ color });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}
const floor = addBox(8, 0.2, 7, 'white', 0, -0.1, 0);
const floorTexture = new THREE.TextureLoader().load('textures/weathered_brown_planks_diff_1k.jpg');
floorTexture.colorSpace = THREE.SRGBColorSpace;
floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
floorTexture.repeat.set(4, 3);
floor.material.map = floorTexture;

addBox(8, 4.2, 0.2, '#979591', 0, 1.9, -3.6);      // back wall
addBox(0.2, 4.2, 7.2, '#979591', -4.1, 1.9, -0.1); // left wall

// Wood panels with a thin rail on top
addBox(8, 0.9, 0.05, '#3e3732', 0, 0.45, -3.48);
addBox(0.05, 0.9, 7, '#3e3732', -3.98, 0.45, 0);
addBox(8, 0.08, 0.1, '#5d4635', 0, 0.92, -3.46);
addBox(0.1, 0.08, 7, '#5d4635', -3.96, 0.92, 0);

addBox(0.1, 2, 2.6, '#5d4635', -3.97, 2.4, 0.8);
const glass = addBox(0.1, 1.8, 2.4, '#c9d6d3', -3.95, 2.4, 0.8);
glass.material.emissive.set('#8a8f85');
addBox(0.1, 1.8, 0.08, '#5d4635', -3.93, 2.4, 0.8);
addBox(0.1, 0.08, 2.4, '#5d4635', -3.93, 2.4, 0.8);

// Loads a model and sets its scale, position and rotation
const loader = new GLTFLoader();

function addModel(name, scale, x, y, z, rotationY = 0) {
  loader.load(`models/${name}/${name}_1k.gltf`, (gltf) => {
    const model = gltf.scene;
    model.scale.set(scale, scale, scale);
    model.position.set(x, y, z);
    model.rotation.y = rotationY;
    model.traverse((child) => {
      child.castShadow = true;
      child.receiveShadow = true;
    });
    scene.add(model);
  });
}

addModel('small_wooden_table_01', 2.1, 0, 0, 0);
addModel('antique_ceramic_vase_01', 1, 0, 1.1, 0);

addModel('modern_arm_chair_01', 1.25, -0.7, 0, -1.05, 0);          // back
addModel('modern_arm_chair_01', 1.25, 0.7, 0, -1.05, 0);
addModel('modern_arm_chair_01', 1.25, -0.7, 0, 1.05, Math.PI);     // front
addModel('modern_arm_chair_01', 1.25, 0.7, 0, 1.05, Math.PI);
addModel('modern_arm_chair_01', 1.25, -1.85, 0, 0, Math.PI / 2);   // left
addModel('modern_arm_chair_01', 1.25, 1.85, 0, 0, -Math.PI / 2);   // right

// Dresser
addModel('steel_frame_shelves_03', 1.25, 2, 0, -3);
addModel('potted_plant_02', 0.8, 1.4, 1.65, -2.9);

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();