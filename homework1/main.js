import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

const scene = new THREE.Scene();
scene.background = new THREE.Color('#efe0cb');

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

const lampLight = new THREE.PointLight('#ffb45e', 12, 6);
lampLight.position.set(-3.2, 2.8, -2.7);
scene.add(lampLight);

function addBox(width, height, depth, color, x, y, z) {
  const geometry = new THREE.BoxGeometry(width, height, depth);
  const material = new THREE.MeshStandardMaterial({ color });
  const mesh = new THREE.Mesh(geometry, material);
  mesh.position.set(x, y, z);
  mesh.receiveShadow = true;
  scene.add(mesh);
  return mesh;
}
addBox(8, 0.2, 7, '#d09e6c', 0, -0.1, 0);        // floor
addBox(8, 4.2, 0.2, '#9db5a6', 0, 1.9, -3.6);    // back wall
addBox(0.2, 4.2, 7.2, '#9db5a6', -4.1, 1.9, -0.1); // left wall

addBox(0.1, 2, 2.6, 'white', -3.97, 2.4, 0.8);
const glass = addBox(0.1, 1.8, 2.4, '#a9dcf0', -3.95, 2.4, 0.8);
glass.material.emissive.set('#8fc4d8'); // bright, like daylight outside
addBox(0.1, 1.8, 0.08, 'white', -3.93, 2.4, 0.8);
addBox(0.1, 0.08, 2.4, 'white', -3.93, 2.4, 0.8);

// Loads a model and sets its scale, position and rotation
const loader = new GLTFLoader();

function addModel(name, scale, x, y, z, rotationY = 0) {
  loader.load(`models/${name}.gltf`, (gltf) => {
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

// Table, with a cactus on top (the table is 1.2 high)
addModel('table_medium_long', 1.2, 0, 0, 0);
addModel('cactus_small_B', 1, 0, 1.2, 0);

// 6 chairs: the model faces +Z, so each one is rotated towards the table
addModel('chair_B', 1.4, -0.9, 0, -1.5, 0);            // back
addModel('chair_B', 1.4, 0.9, 0, -1.5, 0);
addModel('chair_B', 1.4, -0.9, 0, 1.5, Math.PI);       // front
addModel('chair_B', 1.4, 0.9, 0, 1.5, Math.PI);
addModel('chair_B', 1.4, -2.1, 0, 0, Math.PI / 2);     // left
addModel('chair_B', 1.4, 2.1, 0, 0, -Math.PI / 2);     // right

addModel('lamp_standing', 1.3, -3.2, 0, -2.7);

addModel('cabinet_medium', 1.2, 2.2, 0, -2.85);

function animate() {
  requestAnimationFrame(animate);
  controls.update();
  renderer.render(scene, camera);
}
animate();