import * as THREE from 'https://cdn.jsdelivr.jsdelivr.net/npm/three@0.180.0/build/three.module.js';

const canvas = document.querySelector('#game');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFSoftShadowMap;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87b9ca);
scene.fog = new THREE.Fog(0x87b9ca, 35, 95);

const camera = new THREE.PerspectiveCamera(75, innerWidth / innerHeight, .1, 200);
camera.position.set(0, 1.7, 10);

scene.add(new THREE.HemisphereLight(0xd9efff, 0x385b32, 2));
const sun = new THREE.DirectionalLight(0xfff1c2, 3);
sun.position.set(-20, 35, 15);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
sun.shadow.camera.left = sun.shadow.camera.bottom = -50;
sun.shadow.camera.right = sun.shadow.camera.top = 50;
scene.add(sun);

const ground = new THREE.Mesh(
  new THREE.CircleGeometry(70, 64),
  new THREE.MeshStandardMaterial({ color: 0x3d7d42, roughness: .9 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const road = new THREE.Mesh(
  new THREE.RingGeometry(18, 25, 64),
  new THREE.MeshStandardMaterial({ color: 0x52605a, roughness: 1 })
);
road.rotation.x = -Math.PI / 2;
road.position.y = .012;
road.receiveShadow = true;
scene.add(road);

function box(w,h,d,color,x,y,z) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w,h,d), new THREE.MeshStandardMaterial({ color, roughness:.8 }));
  mesh.position.set(x,y,z); mesh.castShadow = mesh.receiveShadow = true; scene.add(mesh); return mesh;
}

// Stylized city skyline.
for (let i = 0; i < 46; i++) {
  const angle = (i / 46) * Math.PI * 2;
  const radius = 27 + Math.random() * 5;
  const h = 5 + Math.random() * 15;
  const b = box(4 + Math.random()*3, h, 4 + Math.random()*3, new THREE.Color().setHSL(.55 + Math.random()*.08,.16,.25+Math.random()*.22), Math.cos(angle)*radius, h/2, Math.sin(angle)*radius);
  b.rotation.y = -angle;
}

// Trees.
for (let i = 0; i < 55; i++) {
  const a = Math.random()*Math.PI*2, r = 7+Math.random()*44;
  if (r > 17 && r < 26) continue;
  const trunk = box(.35,2,.35,0x6c4428,Math.cos(a)*r,1,Math.sin(a)*r);
  const crown = new THREE.Mesh(new THREE.ConeGeometry(1.6,4,8),new THREE.MeshStandardMaterial({color:0x285d32}));
  crown.position.set(trunk.position.x,3.7,trunk.position.z); crown.castShadow=true; scene.add(crown);
}

const player = { x:0, z:10, yaw:0, pitch:0 };
const keys = {};
let balance = 0;
let playing = false;
const goal = 1_000_000_000_000;

const balanceEl = document.querySelector('#balance');
const progressEl = document.querySelector('#progressFill');
const menu = document.querySelector('#menu');
const win = document.querySelector('#win');

function formatMoney(n) {
  if (n >= 1e12) return '£' + (n/1e12).toFixed(n===1e12?0:2) + ' trillion';
  if (n >= 1e9) return '£' + (n/1e9).toFixed(2) + ' billion';
  if (n >= 1e6) return '£' + (n/1e6).toFixed(2) + ' million';
  return '£' + n.toLocaleString();
}

const pickups = [];
const coinGeometry = new THREE.CylinderGeometry(.55,.55,.12,24);
const coinMaterial = new THREE.MeshStandardMaterial({color:0xffcc33,metalness:.75,roughness:.25,emissive:0x332000});

function addPickups(count) {
  for (let i=0;i<count;i++) {
    const a=Math.random()*Math.PI*2, r=4+Math.random()*58;
    const coin = new THREE.Mesh(coinGeometry, coinMaterial);
    coin.rotation.x = Math.PI/2;
    coin.position.set(Math.cos(a)*r,1,Math.sin(a)*r);
    coin.castShadow=true;
    coin.userData.value = [100,1000,1e4,1e6,1e9][Math.floor(Math.random()*5)];
    scene.add(coin); pickups.push(coin);
  }
}
addPickups(180);

function start() {
  balance=0; player.x=0; player.z=10; player.yaw=0; player.pitch=0;
  pickups.forEach(p=>p.visible=true);
  menu.classList.add('hidden'); win.classList.add('hidden');
  canvas.requestPointerLock?.(); playing=true;
}
document.querySelector('#play').onclick=start;
document.querySelector('#again').onclick=start;

canvas.addEventListener('click',()=>{ if(playing) canvas.requestPointerLock?.(); });
document.addEventListener('mousemove',(e)=>{
  if(document.pointerLockElement!==canvas || !playing) return;
  player.yaw -= e.movementX*.002;
  player.pitch -= e.movementY*.002;
  player.pitch=Math.max(-1.25,Math.min(1.25,player.pitch));
});
window.addEventListener('keydown',e=>keys[e.code]=true);
window.addEventListener('keyup',e=>keys[e.code]=false);

function update(dt) {
  if(!playing) return;
  let forward=(keys.KeyW||keys.ArrowUp?1:0)-(keys.KeyS||keys.ArrowDown?1:0);
  let side=(keys.KeyD||keys.ArrowRight?1:0)-(keys.KeyA||keys.ArrowLeft?1:0);
  const length=Math.hypot(forward,side)||1;
  forward/=length; side/=length;
  const speed=dt*11;
  player.x += (Math.sin(player.yaw)*forward + Math.cos(player.yaw)*side)*speed;
  player.z += (-Math.cos(player.yaw)*forward + Math.sin(player.yaw)*side)*speed;
  const dist=Math.hypot(player.x,player.z); if(dist>65){player.x*=65/dist;player.z*=65/dist;}

  for(const coin of pickups) {
    if(!coin.visible) continue;
    coin.rotation.z += dt*2;
    coin.position.y=1+Math.sin(performance.now*.003+coin.position.x)*.18;
    if(Math.hypot(coin.position.x-player.x,coin.position.z-player.z)<1.25) {
      coin.visible=false;
      balance=Math.min(goal,balance+coin.userData.value);
      balanceEl.textContent=formatMoney(balance);
      progressEl.style.width=(balance/goal*100)+'%';
      if(balance>=goal) { playing=false; win.classList.remove('hidden'); document.exitPointerLock?.(); }
    }
  }
}

const clock=new THREE.Clock();
function animate(){
  const dt=Math.min(clock.getDelta(),.05);
  update(dt);
  camera.position.set(player.x,1.7,player.z);
  camera.rotation.order='YXZ';
  camera.rotation.y=player.yaw; camera.rotation.x=player.pitch;
  renderer.render(scene,camera);
  requestAnimationFrame(animate);
}
animate();

addEventListener('resize',()=>{camera.aspect=innerWidth/innerHeight;camera.updateProjectionMatrix();renderer.setSize(innerWidth,innerHeight);});
