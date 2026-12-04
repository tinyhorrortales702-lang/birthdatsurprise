
import * as THREE from "three";

const $ = (id) => document.getElementById(id);
const music = $("music");

let current = 0;
let currentSong = "";
let scene, camera, renderer, objectGroup, clock;
let countdownDone = false;
let birthdayAudioDone = false;
let gameScore = 0;
let threeStarted = false;

const musicFiles = {
  dream: "dreamylove.m4a",
  piano: "Birthday piano romentic.m4a",
  romantic: "romentic.mp3",
  cute: "cute.m4a",
  letter: "letter.mp3",
  countdown: "countdownbirthday.m4a"
};

const pages = [
  ["A little universe","Welcome, Lihaww","A small universe of little surprises, memories and cheerful moments has been made for you.","A new chapter begins here. Take your time, explore every scene and enjoy the little details. This journey is from Arhuu, for Lihaww.","portal","dream"],
  ["The birthday countdown","A moment just for you","The countdown is part of the surprise. When it reaches zero, let the celebration begin.","The birthday audio will continue after the reveal. The journey unlocks when the complete audio finishes.","countdown","countdown"],
  ["A sky full of wishes","Look up, My Princess","Imagine a sky filled with tiny lights, each one carrying a kind wish for your year ahead.","May your days be filled with calm mornings, kind people, new discoveries and reasons to smile.","stars","dream"],
  ["The enchanted garden","For Jaawwn","A garden that glows softly, with flowers that open as you explore.","Every little flower is a reminder that good things can grow in their own time. May this year bring you beautiful new beginnings.","flower","dream"],
  ["A letter from the birds","A tiny delivery","The little bird has brought a note just for you. Tap to reveal it.","A note from Arhuu: Keep your curiosity, your courage and your lovely sense of humour. The world needs more of your sparkle.","bird","dream"],
  ["Butterfly secrets","A little flutter","Follow the butterflies and discover a tiny secret hidden in their garden.","Some of the best moments are the simple ones: a laugh, a kind word, a memory that makes an ordinary day feel special.","butterfly","piano"],
  ["A little rain world","After the rain","Soft rain, glowing reflections and a peaceful little pause.","May every difficult day be followed by a brighter one. You deserve patience, support and plenty of peaceful moments.","rain","piano"],
  ["Sunshine room","Hello, Shota Don","A warm little corner filled with sunlight and floating golden dust.","May your confidence keep growing and may you always find the courage to try something new.","sun","romantic"],
  ["The floating hearts","Catch a little joy","Tap the floating hearts in the 3D scene. Each one adds a little sparkle to the moment.","A tiny game for a tiny celebration. There is no rush — just enjoy the scene.","hearts","romantic"],
  ["The wishing well","Make a little wish","A glowing wishing well is waiting. Tap the button and send a wish into the stars.","May your hopes find their way to you, one step at a time.","well","romantic"],
  ["The music box","A melody in motion","A little music box turns slowly under a soft spotlight.","May music, laughter and kind memories find a place in your everyday life.","musicbox","cute"],
  ["The book of little things","A page of kindness","An open book holds small reminders worth keeping.","You are allowed to grow, change your mind, learn new things and take up space in this world. Keep being wonderfully you.","book","cute"],
  ["Our memory gallery","Little moments","A small gallery of shared chat memories. Tap a picture to reveal it clearly.","These screenshots are included as a memory keepsake. Only share private conversations with the other person's permission.","gallery","cute"],
  ["Heart catcher","A tiny challenge","Catch ten glowing hearts. If you want to skip, you can continue whenever you like.","A little challenge just for fun — no pressure to get a perfect score.","game","dream"],
  ["The star riddle","Can you solve it?","I shine at night, I twinkle from afar, and I help you make a wish. What am I?","Choose your answer below. You can try again if you need to.","riddle","dream"],
  ["A gift for you","Open the magic box","A 3D gift box is waiting. Click the box to open it and reveal the surprise.","May this year bring unexpected happiness and beautiful opportunities.","gift","dream"],
  ["The treasure chest","A little treasure","Turn the golden chest and open its lid to discover what is inside.","The best treasures are often moments, kindness and memories that stay with us.","chest","dream"],
  ["A personal note","From Arhuu","A quiet page for a few heartfelt words.","Lihaww, I hope this birthday brings you peace, confidence, good health, happy surprises and people who appreciate you. Keep smiling, keep learning and keep being yourself. — Arhuu","letter","letter"],
  ["A garden of duas","A prayer for your year","Tap a glowing flower to reveal a little dua.","May Allah bless your days with peace, guide you towards what is good, protect you from hardship and grant you happiness, success and ease. Ameen.","dua","letter"],
  ["A memory in a frame","Our little memory","A special framed memory, kept here as a little keepsake.","Some moments become special simply because they happened. This one is from Arhuu, for Lihaww.","photo","letter"],
  ["The secret treasure hunt","Find the clue","A 3D compass points towards the next little secret. Tap the clue to reveal it.","Clue: The brightest treasure is not made of gold — it is a moment you remember with a smile.","map","dream"],
  ["Pick your surprise","Choose a gift","Three glowing presents are waiting. Choose one to reveal a surprise.","Every box holds a different little celebration.","gift","cute"],
  ["Make a wish","A shooting star","A shooting star crosses the night sky. Tap the button to send your wish.","May the good things you wish for find their way into your life at the right time.","shooting","piano"],
  ["Puzzle corner","Put the pieces together","A little interactive puzzle moment. Press shuffle to mix the tiles, then arrange them.","Take your time. The point is to have fun, not to race.","puzzle","cute"],
  ["Poetry garden","A few lines for Lihaww","A little collection of original Roman Urdu poetry, written for this birthday journey.","poetry","poetry","letter"],
  ["Spin the sparkle wheel","Let fate pick a surprise","Spin the wheel and see which little celebration appears.","A flower shower, a dua, a starry wish or a tiny message — let the wheel choose.","wheel","cute"],
  ["The magical garden","Flowers come alive","Tap a flower and watch the garden react.","May your days bloom with good news, gentle friendships and beautiful opportunities.","flower","dream"],
  ["Bubble pop","Pop a little joy","Tap the floating bubbles to reveal cheerful little notes.","A playful pause before the final stretch of this journey.","bubbles","cute"],
  ["Time capsule","A note for the future","Open the capsule and discover a message to carry into the year ahead.","Dear future Lihaww: I hope you are proud of how far you have come. Keep choosing kindness, courage and joy.","capsule","letter"],
  ["The grand finale","Happy Birthday, Talihaa!","A final celebration for Lihaww, Jaawwn, My Princess and Shota Don.","May your next chapter be full of happiness, peace, laughter, good health and wonderful memories. With warm wishes, from Arhuu, for Lihaww. Happy Birthday!","final","letter"]
];

const poems = [
  "Raat ke taaron mein ek roshni si ho tum,\nKhushiyon ke safar ki nayi subah si ho tum.\nHar din tumhare liye muskurahat laaye,\nHar dua tumhari zindagi mein rang sajaaye.",
  "Phoolon ki khushboo, hawaon ka paighaam,\nTumhare naam ho khushiyon ki har shaam.\nHar naya din umeed ka noor laaye,\nHar qadam tumhein manzil ke paas le aaye.",
  "Chandni raat ho, sitaron ka saath ho,\nDil mein sukoon aur labon par muskaan ho.\nDua hai har lamha roshan rahe,\nTumhari duniya mein khushiyon ka samaan ho."
];

const poemsMarkup = poems.map(p =>
  `<div class="poem">${p.replaceAll("\n","<br>")}</div>`
).join("");

function toast(msg) {
  const t = $("toast");
  t.textContent = msg;
  t.classList.add("show");
  setTimeout(() => t.classList.remove("show"), 2300);
}

function setMusic(key) {
  const file = musicFiles[key];
  if (!file || currentSong === file) return;

  currentSong = file;
  music.pause();
  music.src = file;
  music.volume = .48;
  music.load();

  const p = music.play();
  if (p) {
    p.catch(() => toast("Agar music na chale to browser mein sound allow karein."));
  }
}

function createScene() {
  const host = $("three-stage");

  scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x100a1c, .055);

  camera = new THREE.PerspectiveCamera(
    42,
    host.clientWidth / host.clientHeight,
    .1,
    100
  );

  camera.position.set(0, 1.1, 7);

  renderer = new THREE.WebGLRenderer({
    antialias: true,
    alpha: true
  });

  renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
  renderer.setSize(host.clientWidth, host.clientHeight);
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  host.appendChild(renderer.domElement);

  scene.add(new THREE.AmbientLight(0xc9a9ff, 1.45));

  const key = new THREE.DirectionalLight(0xffd4e9, 3);
  key.position.set(3, 5, 5);
  key.castShadow = true;
  scene.add(key);

  const rim = new THREE.PointLight(0xb66cff, 35, 15);
  rim.position.set(-3, 1, 2);
  scene.add(rim);

  objectGroup = new THREE.Group();
  scene.add(objectGroup);

  const stars = new THREE.Group();

  for (let i = 0; i < 180; i++) {
    const g = new THREE.SphereGeometry(.012 + Math.random() * .018, 6, 6);
    const m = new THREE.MeshBasicMaterial({
      color: i % 3 === 0 ? 0xf4a9d0 : 0xe8c18b
    });

    const s = new THREE.Mesh(g, m);
    s.position.set(
      (Math.random() - .5) * 12,
      (Math.random() - .5) * 8,
      -2 - Math.random() * 8
    );

    stars.add(s);
  }

  scene.add(stars);
  clock = new THREE.Clock();

  const resize = () => {
    const w = host.clientWidth;
    const h = host.clientHeight;

    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    renderer.setSize(w, h);
  };

  window.addEventListener("resize", resize);

  host.addEventListener("pointermove", e => {
    const r = host.getBoundingClientRect();

    camera.position.x = ((e.clientX - r.left) / r.width - .5) * .65;
    camera.position.y = 1.1 - ((e.clientY - r.top) / r.height - .5) * .35;
    camera.lookAt(0, 0, 0);
  });

  host.addEventListener("click", () => {
    if (["gift", "chest", "book", "capsule", "photo", "gallery"].includes(pages[current][4])) {
      interact3D();
    }
  });

  animate();
}

function clearObjects() {
  while (objectGroup.children.length) {
    const o = objectGroup.children.pop();

    o.traverse?.(x => {
      x.geometry?.dispose?.();

      if (x.material) {
        if (Array.isArray(x.material)) {
          x.material.forEach(m => m.dispose());
        } else {
          x.material.dispose();
        }
      }
    });
  }
}

function mat(color, metalness = .45, roughness = .28) {
  return new THREE.MeshStandardMaterial({
    color,
    metalness,
    roughness,
    emissive: color,
    emissiveIntensity: .08
  });
}

function addMesh(geo, material, x, y, z, scale = 1) {
  const m = new THREE.Mesh(geo, material);
  m.position.set(x, y, z);
  m.scale.setScalar(scale);
  m.castShadow = true;
  m.receiveShadow = true;
  objectGroup.add(m);
  return m;
}

function makeBox() {
  addMesh(
    new THREE.BoxGeometry(1.8, 1.25, 1.5),
    mat(0x9b3d87, .7, .22),
    0, -.3, 0
  );

  const lid = addMesh(
    new THREE.BoxGeometry(1.9, .28, 1.6),
    mat(0xe8c18b, .75, .2),
    0, .48, 0
  );

  addMesh(
    new THREE.BoxGeometry(.22, 1.3, 1.62),
    mat(0xf4a9d0, .65, .2),
    0, -.3, .01
  );

  const bow1 = addMesh(
    new THREE.TorusGeometry(.25, .07, 12, 24),
    mat(0xf4a9d0),
    -.17, .72, 0
  );
  bow1.rotation.z = .5;

  const bow2 = addMesh(
    new THREE.TorusGeometry(.25, .07, 12, 24),
    mat(0xf4a9d0),
    .17, .72, 0
  );
  bow2.rotation.z = -.5;

  objectGroup.userData.lid = lid;
  objectGroup.userData.open = false;
}

function makeChest() {
  addMesh(
    new THREE.BoxGeometry(2.2, 1.05, 1.3),
    mat(0x8a4c35, .8, .25),
    0, -.35, 0
  );

  const lid = addMesh(
    new THREE.BoxGeometry(2.25, .28, 1.35),
    mat(0xe8c18b, .85, .18),
    0, .3, 0
  );

  objectGroup.userData.lid = lid;
  objectGroup.userData.open = false;

  for (let i = -2; i <= 2; i++) {
    addMesh(
      new THREE.SphereGeometry(.12, 16, 12),
      mat(0xf4a9d0, .7, .15),
      i * .22, .15, .72
    );
  }
}

function makeCake() {
  addMesh(
    new THREE.CylinderGeometry(1.25, 1.3, .55, 64),
    mat(0xdda0c5),
    0, -.55, 0
  );

  addMesh(
    new THREE.CylinderGeometry(.92, 1, .55, 64),
    mat(0xf3d7e8),
    0, 0, 0
  );

  addMesh(
    new THREE.CylinderGeometry(.6, .7, .45, 64),
    mat(0xe8c18b),
    0, .48, 0
  );

  for (let i = 0; i < 5; i++) {
    const x = (i - 2) * .25;

    addMesh(
      new THREE.CylinderGeometry(.035, .035, .42, 12),
      mat(0xf8d8a0),
      x, .94, 0
    );

    const flame = addMesh(
      new THREE.SphereGeometry(.08, 16, 12),
      new THREE.MeshBasicMaterial({ color: 0xffb34d }),
      x, 1.2, 0
    );

    flame.scale.y = 1.6;
  }
}

function makeFlowers() {
  for (let i = 0; i < 7; i++) {
    const x = (i - 3) * .48;

    addMesh(
      new THREE.CylinderGeometry(.025, .035, 1.2, 8),
      mat(0x497a55),
      x, -.45, 0
    );

    for (let p = 0; p < 5; p++) {
      const a = p * Math.PI * 2 / 5;

      addMesh(
        new THREE.SphereGeometry(.22, 16, 12),
        mat(i % 2 ? 0xf4a9d0 : 0xc49af5),
        x + Math.cos(a) * .18,
        .22 + Math.sin(a) * .18,
        0,
        .8
      );
    }

    addMesh(
      new THREE.SphereGeometry(.12, 16, 12),
      mat(0xe8c18b),
      x, .22, 0
    );
  }
}

function makeSceneObject(type) {
  clearObjects();
  objectGroup.rotation.set(0, 0, 0);
  objectGroup.userData = {};

  if (["gift", "portal"].includes(type)) {
    makeBox();
  }

  else if (["chest", "capsule"].includes(type)) {
    makeChest();
  }

  else if (["cake", "final"].includes(type)) {
    makeCake();

    for (let i = 0; i < 12; i++) {
      const b = addMesh(
        new THREE.SphereGeometry(.22, 24, 16),
        mat([0xf4a9d0, 0x9c72d6, 0xe8c18b][i % 3], .25, .18),
        (Math.random() - .5) * 4,
        Math.random() * 3 - 1,
        (Math.random() - .5) * 2
      );

      b.userData.float = Math.random() * 5;
    }
  }

  else if (["flower", "dua", "garden"].includes(type)) {
    makeFlowers();
  }

  else if (["stars", "shooting", "map", "riddle"].includes(type)) {
    for (let i = 0; i < 8; i++) {
      const s = addMesh(
        new THREE.IcosahedronGeometry(.35, 1),
        mat(0xe8c18b, .65, .2),
        (Math.random() - .5) * 3,
        (Math.random() - .5) * 2,
        0
      );

      s.userData.float = i;
    }

    addMesh(
      new THREE.TorusGeometry(1.5, .025, 8, 100),
      mat(0xf4a9d0),
      0, 0, -.3
    ).rotation.x = 1.2;
  }

  else if (["hearts", "game", "bubbles"].includes(type)) {
    for (let i = 0; i < 12; i++) {
      const s = addMesh(
        new THREE.SphereGeometry(.22, 24, 18),
        mat(i % 2 ? 0xf4a9d0 : 0x9d72d4, .25, .18),
        (Math.random() - .5) * 3,
        (Math.random() - .5) * 2,
        0
      );

      s.userData.float = i;
    }
  }

  else if (["book", "letter", "poetry"].includes(type)) {
    addMesh(
      new THREE.BoxGeometry(1.8, .18, 1.25),
      mat(0x6e3c70, .65, .3),
      0, -.2, 0
    );

    addMesh(
      new THREE.BoxGeometry(.85, .06, 1.2),
      mat(0xe8c18b),
      -.45, -.08, 0
    );

    addMesh(
      new THREE.BoxGeometry(.85, .06, 1.2),
      mat(0xf1d8e7),
      .45, -.08, 0
    );
  }

  else if (type === "musicbox") {
    addMesh(
      new THREE.CylinderGeometry(.8, .8, .35, 48),
      mat(0x8e4b87),
      0, -.35, 0
    );

    addMesh(
      new THREE.TorusGeometry(.65, .08, 12, 48),
      mat(0xe8c18b),
      0, -.1, 0
    );
  }

  else if (type === "sun" || type === "rain") {
    addMesh(
      new THREE.SphereGeometry(.8, 40, 30),
      mat(type === "sun" ? 0xe8c18b : 0x9b80cb),
      0, 0, 0
    );

    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;

      const ray = addMesh(
        new THREE.CylinderGeometry(.025, .025, .55, 8),
        mat(0xf4a9d0),
        Math.cos(a) * 1.2,
        Math.sin(a) * 1.2,
        0
      );

      ray.rotation.z = -a;
    }
  }

  else if (type === "bird" || type === "butterfly") {
    for (let i = 0; i < 2; i++) {
      const wing = addMesh(
        new THREE.SphereGeometry(.42, 24, 16),
        mat(0xf4a9d0),
        i ? -.35 : .35,
        0, 0
      );

      wing.scale.set(1, .65, .15);
      wing.rotation.z = i ? -.45 : .45;
    }

    addMesh(
      new THREE.SphereGeometry(.18, 20, 16),
      mat(0xe8c18b),
      0, 0, 0
    );
  }

  else if (type === "wheel") {
    addMesh(
      new THREE.CylinderGeometry(1.35, 1.35, .18, 12),
      mat(0x9b4d93, .65, .2),
      0, 0, 0
    ).rotation.x = Math.PI / 2;

    addMesh(
      new THREE.ConeGeometry(.2, .5, 24),
      mat(0xe8c18b),
      0, 1.55, .1
    );
  }

  else if (type === "puzzle") {
    for (let i = 0; i < 9; i++) {
      const p = addMesh(
        new THREE.BoxGeometry(.62, .62, .12),
        mat([0x9d72d4, 0xf4a9d0, 0xe8c18b][i % 3]),
        (i % 3 - .1) * .72,
        (Math.floor(i / 3) - 1) * .72,
        0
      );

      p.userData.tile = i;
    }
  }

  else if (type === "gallery" || type === "photo") {
    addMesh(
      new THREE.BoxGeometry(2.3, 2.7, .16),
      mat(0xe8c18b, .8, .2),
      0, 0, 0
    );

    addMesh(
      new THREE.BoxGeometry(1.95, 2.3, .08),
      mat(0x25132f),
      0, 0, .13
    );
  }

  else if (type === "well") {
    addMesh(
      new THREE.CylinderGeometry(.8, 1, .9, 32),
      mat(0x85517d),
      0, -.55, 0
    );

    addMesh(
      new THREE.TorusGeometry(.85, .1, 12, 48),
      mat(0xe8c18b),
      0, -.05, 0
    );
  }

  else {
    makeCake();
  }
}

function interact3D() {
  const lid = objectGroup.userData.lid;

  if (lid && !objectGroup.userData.open) {
    objectGroup.userData.open = true;
    lid.rotation.x = -1.15;
    lid.position.y += .45;
    toast("A little surprise is revealed ✨");
  }

  else if (pages[current][4] === "gallery" || pages[current][4] === "photo") {
    toast("Memory revealed — from Arhuu, for Lihaww 💗");
  }

  else if (pages[current][4] === "book") {
    toast("Turn the page to discover another poem 📖");
  }
}

function animate() {
  requestAnimationFrame(animate);

  const t = clock.getElapsedTime();

  if (objectGroup) {
    objectGroup.rotation.y += .003;
    objectGroup.position.y = Math.sin(t * .8) * .07;

    objectGroup.children.forEach(o => {
      if (o.userData.float !== undefined) {
        o.position.y += Math.sin(t * 1.5 + o.userData.float) * .0015;
      }
    });
  }

  renderer.render(scene, camera);
}

function renderPage(index) {
  current = index;

  const p = pages[index];
  const type = p[4];

  $("pageEyebrow").textContent =
    `CHAPTER ${String(index + 1).padStart(2, "0")} · ${pages.length}`;

  $("pageTitle").textContent = p[1];
  $("pageLead").textContent = p[2];
  $("visualLabel").textContent = p[0].toUpperCase();

  $("visualHint").textContent =
    type === "gift" || type === "chest"
      ? "Click the 3D object to open it ✦"
      : "Move your pointer to explore ✦";

  let body = p[3] === "poetry"
    ? poemsMarkup
    : `<p>${p[3]}</p>`;

  if (type === "gallery" || type === "photo") {
    const imgs = [
      "chat1.png.jpeg",
      "chat2.png.jpeg",
      "chat3.png.jpeg",
      "chat4.png.jpeg",
      "chat5.png.jpeg",
      "chat6.png"
    ];

    body += `<p>Tap a memory to see it clearly. Images stay softly blurred until selected.</p>`;

    $("memoryStrip").style.display = "flex";

    $("memoryStrip").innerHTML = imgs.map((src, i) =>
      `<img src="${src}" alt="Memory ${i + 1}" loading="lazy" onerror="this.style.display='none'">`
    ).join("");

    $("memoryStrip").querySelectorAll("img").forEach(img => {
      img.addEventListener("click", () => {
        img.classList.toggle("clear");
      });
    });

  } else {
    $("memoryStrip").style.display = "none";
    $("memoryStrip").innerHTML = "";
  }

  if (type === "countdown") {
    body += `
      <div id="countdownBox" class="poem">
        <div id="countNumber">10</div>
        <div id="birthdayText" class="hidden">
          HAPPY BIRTHDAY<br>TALIHAAA! 🎉
        </div>
        <p id="audioStatus">Your birthday surprise is getting ready...</p>
      </div>
    `;
  }

  $("pageBody").innerHTML = body;

  let actions = "";

  if (type === "countdown") {
    actions = `
      <button class="primary-btn" id="countContinue" disabled>
        Continue after birthday song
      </button>`;
  }

  else if (type === "game") {
    actions = `
      <button class="primary-btn" id="catchBtn">Catch a heart · 0/10</button>
      <button class="ghost-btn" id="skipGame">Skip game</button>`;
  }

  else if (type === "riddle") {
    actions = `
      <button class="choice" data-answer="wrong">The moon</button>
      <button class="choice" data-answer="right">A star</button>
      <button class="choice" data-answer="wrong">A cloud</button>`;
  }

  else if (type === "wheel") {
    actions = `<button class="primary-btn" id="spinBtn">Spin the wheel</button>`;
  }

  else if (type === "well" || type === "shooting") {
    actions = `<button class="primary-btn" id="wishBtn">Send a wish ✦</button>`;
  }

  else if (["gift", "chest", "capsule", "book"].includes(type)) {
    actions = `<button class="primary-btn" id="openBtn">Open the surprise</button>`;
  }

  else if (type === "hearts" || type === "bubbles") {
    actions = `<button class="primary-btn" id="tapGame">Tap for sparkles</button>`;
  }

  else if (type === "puzzle") {
    actions = `<button class="primary-btn" id="shuffleBtn">Shuffle puzzle</button>`;
  }

  else if (type === "final") {
    actions = `<p class="poem">Happy Birthday, Lihaww!<br>With warm wishes — Arhuu 💗</p>`;
  }

  $("pageAction").innerHTML = actions;

  $("prevBtn").disabled = index === 0;
  $("prevBtn").style.opacity = index === 0 ? ".35" : "1";

  $("nextBtn").textContent =
    index === pages.length - 1 ? "The End ✦" : "Continue →";

  $("nextBtn").style.display =
    index === pages.length - 1 ? "none" : "inline-block";

  $("pageCount").textContent =
    `${String(index + 1).padStart(2, "0")} / ${pages.length}`;

  $("progressFill").style.width =
    `${(index + 1) / pages.length * 100}%`;

  $("navDots").innerHTML = pages.map((_, i) =>
    `<span class="${i === index ? "active" : ""}"></span>`
  ).join("");

  makeSceneObject(type);

  const song = p[5];

  if (song !== "countdown") {
    setMusic(song);
  }

  bindActions(type);
}

function bindActions(type) {
  if (type === "countdown") {
    startBirthdayCountdown();
  }

  if (["gift", "chest", "capsule", "book"].includes(type)) {
    $("openBtn")?.addEventListener("click", interact3D);
  }

  if (type === "game") {
    gameScore = 0;

    $("catchBtn").onclick = () => {
      gameScore++;

      $("catchBtn").textContent =
        `Catch a heart · ${gameScore}/10`;

      if (gameScore >= 10) {
        toast("You caught them all! ✨");
      }
    };

    $("skipGame").onclick = nextPage;
  }

  if (type === "riddle") {
    document.querySelectorAll(".choice").forEach(b => {
      b.onclick = () => toast(
        b.dataset.answer === "right"
          ? "That's right! A star! ⭐"
          : "Try another answer ✨"
      );
    });
  }

  if (type === "well" || type === "shooting") {
    $("wishBtn")?.addEventListener("click", () => {
      toast("Your wish is on its way to the stars ✨");
    });
  }

  if (type === "wheel") {
    $("spinBtn")?.addEventListener("click", () => {
      objectGroup.rotation.z += Math.PI * 5;

      toast([
        "A flower shower 🌸",
        "A little dua 🤲",
        "A starry wish ⭐",
        "A happy memory 💗"
      ][Math.floor(Math.random() * 4)]);
    });
  }

  if (type === "hearts" || type === "bubbles") {
    $("tapGame")?.addEventListener("click", () => {
      for (let i = 0; i < 8; i++) {
        spawnFalling(["💗", "✨", "🌸"][i % 3]);
      }

      toast("A little sparkle for you!");
    });
  }

  if (type === "puzzle") {
    $("shuffleBtn")?.addEventListener("click", () => {
      objectGroup.children.forEach(o => {
        o.position.x += (Math.random() - .5) * .6;
        o.position.y += (Math.random() - .5) * .6;
      });

      toast("Puzzle mixed — have fun!");
    });
  }
}

function startBirthdayCountdown() {
  countdownDone = false;
  birthdayAudioDone = false;

  let n = 10;

  const number = $("countNumber");
  const reveal = $("birthdayText");
  const status = $("audioStatus");
  const btn = $("countContinue");

  setMusic("countdown");

  const timer = setInterval(() => {
    n--;
    number.textContent = n;

    if (n <= 0) {
      clearInterval(timer);
      number.classList.add("hidden");
      reveal.classList.remove("hidden");
      countdownDone = true;
      checkBirthdayReady();
    }
  }, 1000);

  music.onended = () => {
    if (currentSong === musicFiles.countdown) {
      birthdayAudioDone = true;
      checkBirthdayReady();
    }
  };

  music.onerror = () => {
    status.textContent =
      "Audio file load nahi hui. File name aur format check karein.";

    btn.disabled = false;
    btn.textContent = "Continue (audio unavailable)";
    btn.onclick = nextPage;
  };

  function checkBirthdayReady() {
    if (countdownDone && birthdayAudioDone) {
      status.textContent =
        "The birthday song has finished. Your journey is ready!";

      btn.disabled = false;
      btn.textContent = "Continue the journey →";
      btn.onclick = nextPage;
    }
  }
}

function spawnFalling(symbol) {
  const el = document.createElement("span");

  el.className = "fall";
  el.textContent = symbol;
  el.style.left = Math.random() * 100 + "%";
  el.style.fontSize = (15 + Math.random() * 22) + "px";
  el.style.animationDuration = (5 + Math.random() * 6) + "s";

  el.style.setProperty(
    "--drift",
    (Math.random() - .5) * 240 + "px"
  );

  $("petal-layer").appendChild(el);

  setTimeout(() => el.remove(), 12000);
}

setInterval(() => {
  spawnFalling(
    ["🌸", "💗", "✨", "🌹", "🦋"][
      Math.floor(Math.random() * 5)
    ]
  );
}, 950);

function nextPage() {
  if (current < pages.length - 1) {
    renderPage(current + 1);
  }
}

$("nextBtn").addEventListener("click", nextPage);

$("prevBtn").addEventListener("click", () => {
  if (current > 0) {
    renderPage(current - 1);
  }
});

$("startBtn").addEventListener("click", () => {
  $("intro").classList.add("hidden");
  $("topbar").classList.remove("hidden");
  $("journey").classList.remove("hidden");
  $("nav").classList.remove("hidden");

  if (!threeStarted) {
    createScene();
    threeStarted = true;
  }

  setMusic("dream");
  renderPage(0);
});
