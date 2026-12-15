import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.z = 5;

const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

const loader = new THREE.TextureLoader();
const earthTexture = loader.load('earth.jpg');
const earthNormalTexture = loader.load('EarthNormal.png');

scene.add(new THREE.AmbientLight(0x202020, 5));
const directionalLight = new THREE.DirectionalLight(0xffffff, 3);
directionalLight.position.set(5, 0, 5);
scene.add(directionalLight);

const control = new OrbitControls(camera, renderer.domElement);

const earthGeometry = new THREE.SphereGeometry(1.5, 64, 64);
const earthMaterial = new THREE.MeshStandardMaterial({ 
    map: earthTexture, 
    normalMap: earthNormalTexture,
    normalScale: new THREE.Vector2(5.0, 5.0),
    roughness: 1,
    metalness: 0.1
});
const earth = new THREE.Mesh(earthGeometry, earthMaterial);
scene.add(earth);

function animate() {
    requestAnimationFrame(animate);
    earth.rotation.y += 0.005;
    control.update();
    renderer.render(scene, camera);
}
animate();