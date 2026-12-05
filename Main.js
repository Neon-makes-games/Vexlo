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
// ---------- Locomotion tuning (change these to adjust the feel) ----------
const STICK_WALK = true;   // left-stick walking, handy while testing. Set false for pure arm-swing movement.
const ARM_SCALE = 2.0;     // your virtual arms are this many times longer than your real ones, so you can reach the floor
const GRAVITY = 5.5;       // m/s^2 while no hand is touching anything (lower = floatier)
const BODY_DROP = 0.4;     // how far (m) your body sits lower than your real height. Bigger = easier to reach the floor, you feel shorter
const MAX_SPEED = 8;       // m/s cap so you can't fling yourself through the map
const GROUND_FRICTION = 8; // slows you down when you slide along the floor with no hands touching
// ---------- Collision worlds (the lobby, and each map) ----------
const COLLIDERS = [];
const addCollider = (x0, y0, z0, x1, y1, z1) => COLLIDERS.push(new THREE.Box3(new THREE.Vector3(x0, y0, z0), new THREE.Vector3(x1, y1, z1)));
const WALL = ROOM.w / 2 - 0.1;                       // inside face of the walls
const groundRigY = () => world.groundY(rig.position.x, rig.position.z) - BODY_DROP; // where your body rests
