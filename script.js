const music = document.getElementById('bg-music');
music.src = "when-youre-smiling.mp3";

const SANTA_KITTY = "santa-kitty.png";
const TREE_KITTY = "tree-kitty.png";

// Put a kitty next to the name
document.getElementById('header-kitty').src = TREE_KITTY;

const pages = [
  `<p>Bueno Desi,</p>
   <p>No sé bien por dónde empezar, pero de verdad me alegra muchísimo haberte tenido aquí este año. A veces uno no se da cuenta de cuánto avanza hasta que mira atrás, y yo sí te he visto cambiar, madurar y enfrentar cosas que no cualquiera aguanta.</p>
   <p>Créeme cuando te digo que eres una persona grandiosa, y por favor nunca dejes que nadie —ni siquiera tus propios días malos— te haga creer lo contrario. Me da orgullo ver cómo vas construyendo tu camino, y sé que tienes todo para llegar lejos, incluso cuando tú dudes.</p>`,

  `<p>Así como estuve a tu lado este tiempo, quiero que sepas que este año también va a ser igual: aquí sigo para escucharte, reírme contigo o simplemente hacerte compañía cuando haga falta. Gracias por la confianza y por hacer los días menos pesados.</p>
   <p>Que se venga un año lleno de cosas buenas para ti, de metas cumplidas y, obvio, vamos por muchas más pato aventuras.</p>
   <div class="letter-signature">Con cariño,<br>Zabdiel</div>`
];

let currentPage = 0;

const decorEmojis = ['🎄','❄️','⭐','🎁','🔔','🦌'];
const bgDecor = document.getElementById('bg-decor');
for (let i = 0; i < 10; i++) {
  const s = document.createElement('span');
  s.textContent = decorEmojis[Math.floor(Math.random()*decorEmojis.length)];
  s.style.left = Math.random()*100 + '%';
  s.style.top = Math.random()*100 + '%';
  s.style.animationDelay = (Math.random()*8) + 's';
  s.style.fontSize = (14 + Math.random()*14) + 'px';
  bgDecor.appendChild(s);
}

const kittyContainer = document.getElementById('floating-kitties');
const kittySources = [SANTA_KITTY, TREE_KITTY];
function spawnFloatingKitties() {
  for (let i = 0; i < 6; i++) {
    const img = document.createElement('img');
    img.className = 'float-kitty';
    img.src = kittySources[Math.floor(Math.random()*kittySources.length)];
    img.style.left = (5 + Math.random()*90) + '%';
    img.style.bottom = (-20 - Math.random()*40) + 'px';
    img.style.animationDelay = (Math.random()*5) + 's';
    img.style.animationDuration = (5 + Math.random()*2.5) + 's';
    img.style.width = (38 + Math.random()*28) + 'px';
    kittyContainer.appendChild(img);
    setTimeout(() => img.remove(), 9000);
  }
}
spawnFloatingKitties();
setInterval(spawnFloatingKitties, 4500);

const lockScreen = document.getElementById('lock-screen');
const envelopeScreen = document.getElementById('envelope-screen');
const letterScreen = document.getElementById('letter-screen');
const gameScreen = document.getElementById('game-screen');
const finalScreen = document.getElementById('final-screen');

function showScreen(s) {
  document.querySelectorAll('.screen').forEach(x => x.classList.remove('active'));
  s.classList.add('active');
}

const musicBtn = document.getElementById('music-btn');
let musicPlaying = false;
function startMusic() {
  if (musicPlaying) return;
  music.volume = 0.6;
  music.play().then(() => { musicPlaying = true; musicBtn.textContent = '🎵'; }).catch(() => { musicBtn.textContent = '▶️'; });
}
function toggleMusic() {
  if (musicPlaying) { music.pause(); musicPlaying = false; musicBtn.textContent = '🎄'; }
  else startMusic();
}
musicBtn.addEventListener('click', toggleMusic);

const nameInput = document.getElementById('name-input');
const openBtn = document.getElementById('open-btn');
const errorMsg = document.getElementById('error-msg');
const validNames = ['desire','desi'];

function tryOpen() {
  const name = nameInput.value.trim().toLowerCase();
  if (validNames.includes(name)) {
    errorMsg.classList.remove('show');
    startMusic();
    showScreen(envelopeScreen);
  } else {
    errorMsg.classList.add('show');
    nameInput.value = '';
    nameInput.focus();
  }
}
openBtn.addEventListener('click', tryOpen);
nameInput.addEventListener('keydown', e => { if (e.key === 'Enter') tryOpen(); });

const envelope = document.getElementById('envelope');
const envelopeBtn = document.getElementById('envelope-btn');
const heartsContainer = document.getElementById('hearts-container');
const floatEmojis = ['🐱','🎄','❤️','❄️','🩷','🎁','⭐'];

envelopeBtn.addEventListener('click', () => {
  startMusic();
  envelope.classList.add('open');
  for (let i = 0; i < 12; i++) {
    setTimeout(() => {
      const h = document.createElement('div');
      h.className = 'floating-heart';
      h.textContent = floatEmojis[Math.floor(Math.random()*floatEmojis.length)];
      h.style.left = (20 + Math.random()*60) + '%';
      h.style.bottom = '40px';
      h.style.fontSize = (16 + Math.random()*16) + 'px';
      heartsContainer.appendChild(h);
      setTimeout(() => h.remove(), 2800);
    }, i * 60);
  }
  setTimeout(() => { showScreen(letterScreen); renderPage(); }, 900);
});

const letterContent = document.getElementById('letter-content');
const pageIndicator = document.getElementById('page-indicator');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');

function renderPage() {
  letterContent.innerHTML = '';
  pageIndicator.textContent = `${currentPage + 1} / 2`;
  prevBtn.disabled = currentPage === 0;
  nextBtn.textContent = currentPage === 1 ? 'Cerrar' : 'Siguiente';
  nextBtn.disabled = true;

  // Get plain text blocks from the page HTML
  const temp = document.createElement('div');
  temp.innerHTML = pages[currentPage];
  const blocks = [];
  temp.childNodes.forEach(node => {
    if (node.nodeType === 1) {
      blocks.push({
        tag: node.classList && node.classList.contains('letter-signature') ? 'signature' : 'p',
        text: node.innerText || node.textContent || ''
      });
    }
  });

  let blockIndex = 0;
  let charIndex = 0;
  let currentEl = null;

  function typeNext() {
    if (blockIndex >= blocks.length) {
      nextBtn.disabled = false;
      // remove cursor
      const cursors = letterContent.querySelectorAll('.cursor');
      cursors.forEach(c => c.remove());
      return;
    }

    const block = blocks[blockIndex];

    if (charIndex === 0) {
      // create new element
      if (block.tag === 'signature') {
        currentEl = document.createElement('div');
        currentEl.className = 'letter-signature';
      } else {
        currentEl = document.createElement('p');
      }
      letterContent.appendChild(currentEl);
      // add cursor
      const cursor = document.createElement('span');
      cursor.className = 'cursor';
      currentEl.appendChild(cursor);
    }

    if (charIndex < block.text.length) {
      const cursor = currentEl.querySelector('.cursor');
      const ch = block.text[charIndex];
      if (ch === "\n") {
        currentEl.insertBefore(document.createElement('br'), cursor);
      } else {
        currentEl.insertBefore(document.createTextNode(ch), cursor);
      }
      charIndex++;
      letterContent.scrollTop = letterContent.scrollHeight;
      setTimeout(typeNext, ch === ' ' ? 30 : 28);
    } else {
      // finished this block
      const cursor = currentEl.querySelector('.cursor');
      if (cursor) cursor.remove();
      blockIndex++;
      charIndex = 0;
      setTimeout(typeNext, 280); // pause between paragraphs
    }
  }

  typeNext();
}
prevBtn.addEventListener('click', () => { if (currentPage > 0) { currentPage--; renderPage(); } });
nextBtn.addEventListener('click', () => {
  if (currentPage < 1) { currentPage++; renderPage(); }
  else { showScreen(gameScreen); startGame(); }
});

const gameArea = document.getElementById('game-area');
const scoreEl = document.getElementById('score');
let caught = 0;
const totalKittens = 6;

function startGame() {
  caught = 0;
  scoreEl.textContent = `Atrapados: 0 / ${totalKittens}`;
  gameArea.innerHTML = '';
  for (let i = 0; i < totalKittens; i++) spawnKitten();
}
function spawnKitten() {
  const kit = document.createElement('img');
  kit.className = 'kitten';
  const imgs = [SANTA_KITTY, TREE_KITTY];
  kit.src = imgs[Math.floor(Math.random() * imgs.length)];
  kit.style.width = (48 + Math.random() * 20) + 'px';
  kit.style.height = 'auto';
  kit.style.left = Math.random()*75 + 5 + '%';
  kit.style.top = Math.random()*65 + 8 + '%';
  kit.style.animationDelay = Math.random()*0.6 + 's';
  kit.style.cursor = 'pointer';
  kit.style.position = 'absolute';
  kit.style.filter = 'drop-shadow(0 2px 4px rgba(0,0,0,0.2))';
  kit.addEventListener('click', () => {
    if (kit.dataset.caught) return;
    kit.dataset.caught = '1';
    kit.style.opacity = '0';
    kit.style.transform = 'scale(1.5) rotate(12deg)';
    kit.style.transition = 'all 0.3s';
    caught++;
    scoreEl.textContent = `Atrapados: ${caught} / ${totalKittens}`;
    setTimeout(() => kit.remove(), 300);
    if (caught >= totalKittens) setTimeout(() => showScreen(finalScreen), 600);
  });
  gameArea.appendChild(kit);
  setInterval(() => {
    if (!kit.dataset.caught && kit.parentNode) {
      kit.style.left = Math.random()*75 + 5 + '%';
      kit.style.top = Math.random()*65 + 8 + '%';
    }
  }, 1500 + Math.random()*1200);
}
document.getElementById('restart-game').addEventListener('click', startGame);
nameInput.focus();