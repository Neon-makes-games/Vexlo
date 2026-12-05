// Lobbyconst renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.xr.enabled = true;
document.body.appendChild(renderer.domElement);
document.body.appendChild(VRButton.createButton(renderer));

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0a0e13);
const camera = new THREE.PerspectiveCamera(70, window.innerWidth / window.innerHeight, 0.1, 40);
camera.position.set(0, 1.6, 0);
const rig = new THREE.Group();           // move/turn this, not the camera
rig.position.set((Math.random() - 0.5) * 3, 0, 3.5); // random spot so players don't spawn inside each other
rig.add(camera);
scene.add(rig);

const ROOM = { w: 12, d: 12, h: 4 };
