import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const loader = new THREE.TextureLoader();
const texture = loader.load('dice_unwrap.png');

const control = new OrbitControls(camera, renderer.domElement);

const geometry = new THREE.BoxGeometry(1, 1, 1);
const uvs = [
    //+x
    0.5, 0.66, 0.75, 0.66, 0.5, 0.33, 0.75, 0.33,
    //-x
    0.0, 0.66, 0.25, 0.66, 0.0, 0.33, 0.25, 0.33,
    //+y
    0.25, 1, 0.5, 1, 0.25, 0.66, 0.5, 0.66,
    //-y
    0.25, 0.33, 0.5, 0.33, 0.25, 0, 0.5, 0,
    //+z
    0.25, 0.66, 0.5, 0.66, 0.25, 0.33, 0.5, 0.33,
    //-z
    0.75, 0.66, 1, 0.66, 0.75, 0.33, 1, 0.33
]

geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
const material = new THREE.MeshBasicMaterial({ map: texture });
const cube = new THREE.Mesh(geometry, material);
scene.add(cube);

function animate() {
    requestAnimationFrame(animate);
    control.update();
    renderer.render(scene, camera);
}
animate();