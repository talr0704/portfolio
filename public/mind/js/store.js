// State is attached to the embedding frame only. Replacing the frame resets the lab.
const host = window.frameElement || window;
export const state = (host.mindDemo ??= {
  projects: [],
  folders: [
    { name: "Experiments", id: "lab" },
    { name: "Sketchbook", id: "study" },
  ],
});
export function createProject(_, data) {
  const project = {
    ...structuredClone(data),
    id: crypto.randomUUID(),
    type: "html",
    createdAt: Date.now(),
  };
  state.projects.unshift(project);
  return project;
}
export function duplicateProject(_, id) {
  const p = state.projects.find((item) => item.id === id);
  return createProject(null, { ...p, title: p.title + " · Copy" });
}
if (!state.started) {
  state.started = true;
  const samples = [
    ["Orbit club", "#312259", "Orbit club", "72", "Ready to launch?"],
    ["Solar flare", "#882f40", "Solar flare", "105", "Send a signal"],
    ["Ocean radio", "#084258", "Ocean radio", "50", "Tune in"],
    ["Night shift", "#162439", "Night shift", "84", "Wake up"],
    ["Coral studio", "#8c385c", "Coral studio", "95", "Say hello"],
  ];
  for (const [i, [title, color, label, size, action]] of samples.entries()) {
    const code = {
      "index.html": `<main>
  <div class="orbit">
    <img src="pilot.svg" alt="Pilot">
  </div>
  <h1>${label}</h1>
  <button>${action}</button>
</main>`,
      "style.css": `body {
  background: ${color};
  color: white;
  font: 18px system-ui;
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  background-image: radial-gradient(
    #ffffff44 1px, transparent 1px);
  background-size: 31px 31px;
}
main { text-align: center }
.orbit {
  display: grid;
  place-items: center;
  width: min(43vw, 35vh);
  aspect-ratio: 1;
  border: 2px solid #ffffff88;
  border-radius: 50%;
  margin: auto;
  background: #ffffff14;
  box-shadow: 0 0 0 16px #ffffff0a;
}
img { width: ${size}% }
h1 { margin: 26px 0 14px }
button {
  background: #ffd63e;
  padding: 12px 24px;
  border-radius: 30px;
  border: 0;
  cursor: pointer;
  font: bold 16px system-ui;
}`,
      "script.js": `const pilot = document.querySelector('img')
const button = document.querySelector('button')

button.onclick = () => {
  button.textContent = 'Hello, Earth!'
  pilot.animate([
    { transform: 'rotate(-20deg)' },
    { transform: 'rotate(20deg)' },
    { transform: 'rotate(0)' }
  ], { duration: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0 : 800 })
}`,
    };
    state.projects.push({
      id: "p" + i,
      title,
      type: "html",
      code,
      folderId: i === 4 ? "lab" : null,
      createdAt: Date.now() - i * 86400000,
      images: [{ name: "pilot.svg", url: "robot/assets/head.svg" }],
    });
  }
}
if (!state.extras) {
  state.extras = true;
  const tiles = state.projects[1];
  tiles.title = "Pixel garden";
  tiles.images = [];
  tiles.code = {
    "index.html":
      "<h1>Pixel garden</h1>\n<main></main>\n<p>Tap a tile to plant a flower</p>",
    "style.css": `body {
 background: #163f36;
 color: #ffebba;
 text-align: center;
 font: 16px system-ui;
}
main {
 width: min(75vw, 55vh);
 margin: auto;
 display: grid;
 grid-template-columns: repeat(6, 1fr);
 gap: 4px;
}
button {
 aspect-ratio: 1;
 border: 0;
 background: #367060;
 border-radius: 40% 10%;
 cursor: pointer;
}
button.on {
 background: radial-gradient(#ffcc46 22%, #fe8888 24%);
 border-radius: 50%;
}`,
    "script.js": `const garden = document.querySelector('main')
for (let i = 0; i < 36; i++) {
 const tile = document.createElement('button')
 tile.setAttribute('aria-label', 'Tile '+i)
 if ([2,4,7,15,18,23,26,34].includes(i))
   tile.className = 'on'
 tile.onclick = () => tile.classList.toggle('on')
 garden.append(tile)
}`,
  };
  const tide = state.projects[2];
  tide.images = [];
  tide.code = {
    "index.html":
      "<h1>Ocean radio</h1>\n<main></main>\n<button>Shuffle</button>",
    "style.css": `body {
 background: #9fe8ef;
 color: #152b5f;
 text-align: center;
 font: 18px system-ui;
}
main {
 display: flex;
 align-items: center;
 height: 44vh;
 justify-content: center;
 gap: 1vw;
}
i {
 width: 2vw;
 background: #154692;
 border-radius: 8px;
 transition: height .3s;
}
button {
 padding: 12px 28px;
 background: #ffbf42;
 border: 0;
 font-weight: bold;
 cursor: pointer;
}
@media(prefers-reduced-motion:reduce){
 i {transition:none}
}`,
    "script.js": `const bars = document.querySelector('main')
for (let i=0; i<26; i++) {
 bars.append(document.createElement('i'))
}
function shuffle(){
 for(const bar of bars.children)
   bar.style.height = 10+Math.random()*90+'%'
}
document.querySelector('button').onclick = shuffle
shuffle()`,
  };
}
