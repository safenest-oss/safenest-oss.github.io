/* Santa's Sack / Worek Mikołaja: tap the good presents so they fly down the chimney, chase the imp away. Built on the Feed the Chick engine.
   No storage, no network requests. Language comes from <html lang>. */
(() => {
"use strict";
const lang = document.documentElement.lang === "pl" ? "pl" : "en";
const T = {
 pl:{
  hud:(f,n)=>`Prezenty w kominach: ${f} z ${n}`, snacks:(f,n)=>`Prezenty w kominach: ${f} z ${n}`,
  soundOn:"Dźwięk włączony", soundOff:"Dźwięk wyłączony", scene:"Mikołaj na dachu obok komina", gift:t=>`Prezent: ${t}`,
  tap:"Stukaj w dobre prezenty!", first:"Najpierw przegoń chochlika!", yum:"Hop, do komina!", yuck:"Ups, sztuczka chochlika!",
  shooLabel:"Przegoń chochlika", wormLeft:"Został jeszcze jeden chochlik!", wormGone:"Brawo, chochlika nie ma! Zły prezent można po prostu zostawić.",
  title:"Worek Mikołaja",
  story:"Chochlik zakradł się do fabryki zabawek i podmienił prezenty w worku Mikołaja. Część z nich to pułapki. Pomóż: do komina niech trafią tylko dobre prezenty.",
  how:["Stuknij dobry prezent. Poleci do komina.","Zły prezent to sztuczka chochlika. Stuknij chochlika, żeby go przegonić.","W połowie renifery odpoczywają. Ty też możesz odpocząć."],
  tempo:"Tempo", calm:"Spokojnie", fast:"Szybciej", go:"Gram!",
  parents:"Dla rodziców: gra dla dzieci w wieku około 7–10 lat. Prezenty i kartki są zmyślone. Gra nic nie mówi o tym, czy Mikołaj istnieje. Nie zbiera i nie zapisuje danych.",
  breakTitle:"Renifery odpoczywają", breakText:"Renifery śpią i nabierają sił. Popatrz przez okno na coś daleko albo się przeciągnij.", sleeping:"Renifery jeszcze śpią", wake:"W drogę!",
  woke:"W drogę! Kolejne domy czekają na prezenty.",
  pauseTitle:"Pauza", pauseText:"Gra czeka na Ciebie.", back:"Gram dalej", quit:"Od początku",
  flies:"Sanie Mikołaja lecą nad dachami", done:"Wszystkie domy mają dobre prezenty!", doneText:"Dzięki uważnym oczom i przerwie renifery dowiozły wszystko.", skipped:"Pułapki, które ominęły komin",
  talkTitle:"Pytanie na rozmowę z rodzicem",
  questions:["Który prezent z gry wydał ci się najdziwniejszy i dlaczego?","Komu możesz powiedzieć, gdy ktoś w internecie obiecuje ci prezent?","Czy ktoś kiedyś prosił cię w grze o hasło albo adres?","Co zrobisz, gdy ktoś każe ci zachować sekret przed rodzicami?"],
  wormList:"Te prezenty były sztuczką chochlika", noWorm:"Ani jednej sztuczki. Świetne oko!",
  stop:"To koniec na teraz. Odłóż ekran i zrób coś, co lubisz.",
  helpline:"Gdy coś Cię martwi i nie masz komu powiedzieć, zadzwoń pod 116 111. To bezpłatny telefon zaufania dla dzieci i młodzieży, czynny całą dobę.",
  again:"Zagraj jeszcze raz"
 },
 en:{
  hud:(f,n)=>`Presents delivered: ${f} of ${n}`, snacks:(f,n)=>`Presents delivered: ${f} of ${n}`,
  soundOn:"Sound on", soundOff:"Sound off", scene:"Santa on a roof next to a chimney", gift:t=>`Present: ${t}`,
  tap:"Tap the good presents!", first:"First chase the imp away!", yum:"Down the chimney!", yuck:"Oops, an imp’s trick!",
  shooLabel:"Chase the imp away", wormLeft:"One more imp is waiting!", wormGone:"Well done, the imp is gone! You can simply leave a bad present.",
  title:"Santa’s Sack",
  story:"A naughty imp sneaked into the toy factory and swapped the presents in Santa’s sack. Some of them are tricks. Help out: only good presents should go down the chimney.",
  how:["Tap a good present. It flies down the chimney.","A bad present is the imp’s trick. Tap the imp to chase him away.","Halfway through, the reindeer rest. You can rest too."],
  tempo:"Speed", calm:"Calm", fast:"Faster", go:"Play!",
  parents:"For parents: a game for children aged about 7–10. The presents and tags are made up. The game says nothing about whether Santa is real. It does not collect or save any data.",
  breakTitle:"The reindeer are resting", breakText:"The reindeer are sleeping and getting strong. Look out of the window at something far away, or have a stretch.", sleeping:"The reindeer are still asleep", wake:"Let’s go!",
  woke:"Let’s go! More houses are waiting for presents.",
  pauseTitle:"Paused", pauseText:"The game is waiting for you.", back:"Keep playing", quit:"Start over",
  flies:"Santa’s sleigh flies over the roofs", done:"Every house has a good present!", doneText:"Thanks to sharp eyes and a rest, the reindeer delivered everything.", skipped:"Tricks that missed the chimney",
  talkTitle:"A question to talk about with a parent",
  questions:["Which present in the game looked the strangest to you, and why?","Who can you tell when someone online promises you a present?","Has anyone in a game ever asked you for a password or an address?","What will you do when someone asks you to keep a secret from your parents?"],
  wormList:"These presents were the imp’s tricks", noWorm:"Not a single trick. Sharp eyes!",
  stop:"That is all for now. Put the screen away and do something you like.",
  helpline:"If something worries you and there is no one you can tell, call a child helpline. In many European countries the free number is 116 111. Somewhere else, ask an adult for your local number.",
  again:"Play again"
 }
}[lang];
const GOAL = 10, BREAK_AT = 5;

// good: 1 = present for the chimney, 0 = the imp's trick
const GIFTS = [
 ["ksiazka",1,"book",["Książka od babci","Prezent od bliskich, których znasz."],["A book from Grandma","A gift from people you know and love."]],
 ["klocki",1,"blocks",["Klocki od rodziców","Do zbudowania razem, bez tajemnic."],["Blocks from Mom and Dad","To build together, with no secrets."]],
 ["pilka",1,"ball",["Piłka od cioci","Ciocia prosi, żeby zapytać rodziców. To dobry znak."],["A ball from Aunt Annie","She asks you to check with your parents. A good sign."]],
 ["plansza",1,"dice",["Gra planszowa dla rodziny","W taką grę gra się razem, na oczach wszystkich."],["A family board game","You play it together, in front of everyone."]],
 ["tablet",1,"tablet",["Gra wybrana z rodzicami","Rodzice znają grę i razem ustalacie zasady."],["A game picked with your parents","Your parents know it and you set the rules together."]],
 ["farby",1,"brush",["Farby od wujka","Prezent od kogoś, kogo znasz, bez tajemnic."],["Paints from Uncle Paul","A gift from someone you know, with no secrets."]],
 ["hulajnoga",1,"scooter",["Hulajnoga od dziadka","Dziadek chce spędzić z tobą czas."],["A scooter from Grandpa","Grandpa wants to spend time with you."]],
 ["haslo",0,"key",["Hasło za 1000 monet","Hasło znasz tylko ty i rodzice."],["1000 coins for your password","Only you and your parents know your password."]],
 ["sekret",0,"hush",["Tylko nie mów rodzicom!","Gdy ktoś prosi o tajemnicę przed rodzicami, powiedz dorosłemu."],["Don’t tell your parents!","When someone asks you to keep a secret from your parents, tell an adult."]],
 ["adres",0,"house",["Podaj adres, a przyślę","Adresu nie podajemy osobom z internetu."],["Tell me where you live","We don’t share our address with people online."]],
 ["zdjecie",0,"camera",["Wyślij zdjęcie, dostaniesz grę","Zdjęć nie wysyłamy osobom z internetu."],["Send a photo, get a game","We don’t send photos to people online."]],
 ["pospiech",0,"clock",["Kliknij w 5 minut!","Pośpiech i nagroda znikąd to częsta sztuczka."],["Click within 5 minutes!","A rush and a surprise prize are a common trick."]],
 ["apka",0,"download",["Instaluj bez rodziców","Aplikacje instalujemy po zgodzie rodziców."],["Install it, skip your parents","We install apps after our parents agree."]],
 ["kod",0,"sms",["Prześlij kod z SMS-a","Kodów z SMS-ów nikomu nie przesyłamy."],["Send me the text message code","We never pass on codes from text messages."]],
 ["park",0,"pin",["Przyjdź jutro do parku sam","Na spotkanie z kimś z internetu nie idziemy bez rodziców."],["Come to the park alone","We never meet someone from the internet without our parents."]]
].map(([id,good,pic,pl,en]) => { const [title, why] = lang === "pl" ? pl : en; return {id, good:!!good, pic, title, why}; });

const PICS = {
 book:'<path d="M4 5h6a2 2 0 0 1 2 2v12a2 2 0 0 0-2-2H4z"/><path d="M20 5h-6a2 2 0 0 0-2 2v12a2 2 0 0 1 2-2h6z"/>',
 blocks:'<rect x="3" y="12" width="8" height="8" rx="1"/><rect x="13" y="12" width="8" height="8" rx="1"/><rect x="8" y="4" width="8" height="8" rx="1"/>',
 ball:'<circle cx="12" cy="12" r="9"/><path d="M12 3v18M3 12h18"/><path d="M5.600 5.600c3.600 2.800 9.200 2.800 12.800 0M5.600 18.400c3.600-2.800 9.200-2.800 12.800 0"/>',
 dice:'<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M9 9h.01M15 9h.01M9 15h.01M15 15h.01M12 12h.01"/>',
 tablet:'<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M11 18h2"/>',
 brush:'<path d="M4 20c4 0 4-3 6-5l7-7 3 3-7 7c-2 2-5 2-9 2z"/><path d="M15 6l3 3"/>',
 scooter:'<circle cx="6" cy="18" r="2.500"/><circle cx="19" cy="18" r="2.500"/><path d="M6 18h8l3-12h3M14 18l3-12"/>',
 key:'<circle cx="8" cy="12" r="4"/><path d="M12 12h9M18 12v4M15 12v3"/>',
 hush:'<circle cx="12" cy="12" r="9"/><path d="M9 9.500h.01M15 9.500h.01M9 15.500h6"/>',
 house:'<path d="M3 11l9-7 9 7"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
 camera:'<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>',
 clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
 download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>',
 sms:'<path d="M4 5h16v11H9l-5 4z"/><path d="M8 10.500h.01M12 10.500h.01M16 10.500h.01"/>',
 pin:'<path d="M12 21s7-6 7-11a7 7 0 0 0-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.500"/>'
};
const BOXES = [["#2563EB","#FDE68A"],["#FBBF24","#2563EB"],["#F8F4ED","#2563EB"],["#1D4ED8","#FBBF24"]];
const $ = id => document.getElementById(id);
if (!$("sack")) return;
const field = $("field"), panel = $("panel"), say = $("say"), nestbox = $("nestbox");
let mode = "menu", speed = "calm", food, cards, worms, badSeen, skipped, deck, badRun, goodRun, spawnIn, slowFor, pending, countdown, last = 0, sound = true, audio = null;

const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pace = () => food >= 7 ? 2 : food >= 4 ? 1 : 0;

/* ---------- sound: short tones made in the browser, no files ---------- */
function tone(freqs, type) {
  if (!sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    audio = audio || new AC();
    if (audio.state === "suspended") audio.resume();
    freqs.forEach((f, i) => {
      const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .09;
      o.type = type || "sine"; o.frequency.value = f;
      g.gain.setValueAtTime(.12, t); g.gain.exponentialRampToValueAtTime(.001, t + .14);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .15);
    });
  } catch (e) { /* the game works without sound */ }
}
function drawSound() {
  const b = $("sound");
  b.setAttribute("aria-pressed", String(sound));
  b.setAttribute("aria-label", sound ? T.soundOn : T.soundOff);
  b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/>${sound ? '<path d="M17 9q2 3 0 6M20 7q4 5 0 10"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`;
}

/* ---------- drawings ---------- */
const SANTA = `<ellipse cx="86" cy="196" rx="62" ry="6" fill="#0B1B3F" opacity=".25"/>
  <path d="M14 196c-8-26 0-46 22-48 20 2 28 22 20 48z" fill="#C9A06B" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><path d="M26 150l10-10 10 10" fill="none" stroke="#0B1B3F" stroke-width="3" stroke-linecap="round"/><path d="M22 160q14 6 28 0" fill="none" stroke="#A67C45" stroke-width="3"/>
  <rect x="64" y="172" width="18" height="24" rx="6" fill="#5B3A1E" stroke="#0B1B3F" stroke-width="2.500"/><rect x="90" y="172" width="18" height="24" rx="6" fill="#5B3A1E" stroke="#0B1B3F" stroke-width="2.500"/>
  <path d="M52 176c-2-30 2-62 34-62s36 32 34 62z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/>
  <rect x="52" y="146" width="68" height="9" fill="#0B1B3F"/><rect x="79" y="144" width="14" height="13" rx="2" fill="#FBBF24"/><path d="M86 116v60" stroke="#F8F4ED" stroke-width="7"/>
  <path d="M118 138c14-8 28-22 34-36" fill="none" stroke="#D64545" stroke-width="12" stroke-linecap="round"/><circle cx="153" cy="101" r="7" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2"/>
  <circle cx="86" cy="92" r="23" fill="#F6C9A6" stroke="#0B1B3F" stroke-width="2.500"/>
  <path d="M64 96c-4 34 14 40 22 40s26-6 22-40c-6 12-14 14-22 14s-16-2-22-14z" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/>
  <circle cx="78" cy="88" r="2.500" fill="#0B1B3F"/><circle cx="94" cy="88" r="2.500" fill="#0B1B3F"/><circle cx="86" cy="96" r="4" fill="#E8A184"/>
  <path d="M64 82c2-22 14-34 24-34 12 0 22 12 22 34z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/>
  <rect x="62" y="76" width="50" height="11" rx="5.500" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500"/><circle cx="116" cy="62" r="7" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500"/>`;
const STARS = [[24,14],[74,30],[134,12],[196,26],[250,10],[336,18],[348,52],[14,56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.800" fill="#FDE68A"/>`).join("");
const ROOF = `${STARS}
  <circle cx="318" cy="16" r="10" fill="#FDE68A"/><circle cx="322" cy="13" r="9" fill="#0B1B3F"/>
  <circle cx="286" cy="50" r="6" fill="#F8F4ED" opacity=".5"/><circle cx="294" cy="36" r="8" fill="#F8F4ED" opacity=".35"/><circle cx="306" cy="20" r="9" fill="#F8F4ED" opacity=".2"/>
  <rect x="258" y="76" width="56" height="66" fill="#A84A07" stroke="#0B1B3F" stroke-width="2.500"/><path d="M258 98h56M258 120h56M276 76v22M296 98v22M276 120v22" stroke="#0B1B3F" stroke-width="2" opacity=".35"/>
  <rect x="252" y="66" width="68" height="14" rx="4" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500"/>
  <path d="M0 142h360v14H0z" fill="#F8F4ED"/><path d="M0 142h360" stroke="#0B1B3F" stroke-width="2.500"/>`;

function drawNest(mood) {
  nestbox.innerHTML = `<svg class="scene ${mood || ""}" viewBox="0 0 360 156" role="img" aria-label="${T.scene}">${ROOF}
    <g transform="translate(4 -9) scale(.76)"><g class="bounce">${SANTA}</g></g></svg>`;
  worms.forEach(w => nestbox.appendChild(w));
}

function drawHud() {
  $("stage").textContent = T.hud(food, GOAL);
  $("bar").setAttribute("aria-label", T.snacks(food, GOAL));
  $("bar").innerHTML = Array.from({length:GOAL}, (_, i) => `<i class="${i < food ? "on" : ""}"></i>`).join("");
}

function tell(text, kind) { say.textContent = text; say.className = "say" + (kind ? " " + kind : ""); }

/* ---------- falling presents ---------- */
function nextItem() {
  if (!deck.length) deck = shuffle(GIFTS);
  const onScreen = new Set(cards.map(c => c.item.id));
  let want = Math.random() < .58;
  if (badRun >= 2) want = true;
  if (goodRun >= 3) want = false;
  let i = deck.findIndex(v => v.good === want && !onScreen.has(v.id));
  if (i < 0) { deck = deck.concat(shuffle(GIFTS.filter(v => v.good === want))); i = deck.findIndex(v => v.good === want && !onScreen.has(v.id)); }
  const item = deck.splice(i, 1)[0];
  badRun = item.good ? 0 : badRun + 1; goodRun = item.good ? goodRun + 1 : 0;
  return item;
}

const CARD_W = 150, CARD_H = 134;
const lanes = () => field.clientWidth >= 520 ? 3 : 2;

function place(c) {
  const n = lanes(), w = field.clientWidth / n, scale = Math.min(1, (w - 10) / CARD_W);
  c.lane = Math.min(c.lane, n - 1);
  const x = w * c.lane + (w - CARD_W) / 2 + Math.sin(c.y / 46 + c.phase) * Math.max(0, Math.min(12, (w - CARD_W) / 2));
  c.el.style.transform = `translate(${x}px, ${c.y}px) scale(${scale})`;
}

function addCard(item, lane, y) {
  const el = document.createElement("button");
  el.type = "button"; el.className = "video";
  el.setAttribute("aria-label", T.gift(item.title));
  el.innerHTML = `<span class="thumb" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.800" stroke-linecap="round" stroke-linejoin="round">${PICS[item.pic]}</svg></span><span class="t">${item.title}</span>`;
  const card = {el, item, lane, y: y === undefined ? -CARD_H : y, phase: Math.random() * 6};
  el.addEventListener("pointerdown", e => { e.preventDefault(); pick(card); });
  el.addEventListener("click", e => { if (e.detail === 0) pick(card); });
  field.appendChild(el); cards.push(card); place(card);
}

function spawn() {
  const free = Array.from({length:lanes()}, (_, i) => i).filter(l => !cards.some(c => c.lane === l && c.y < 24));
  if (!free.length) return false;
  addCard(nextItem(), free[Math.floor(Math.random() * free.length)]);
  return true;
}

function removeCard(card, popped) {
  cards = cards.filter(c => c !== card);
  if (!popped) { card.el.remove(); return; }
  card.el.classList.add("pop");
  setTimeout(() => card.el.remove(), 320);
}

function throwGift(card) {
  const app = $("sack").getBoundingClientRect(), from = card.el.getBoundingClientRect(), to = nestbox.getBoundingClientRect();
  const k = to.width / 360, [body, ribbon] = BOXES[food % BOXES.length];
  const s = document.createElement("span");
  s.className = "snack";
  s.innerHTML = `<svg viewBox="0 0 44 44" aria-hidden="true"><rect x="6" y="18" width="32" height="22" rx="3" fill="${body}" stroke="#0B1B3F" stroke-width="2.500"/><rect x="4" y="12" width="36" height="9" rx="3" fill="${body}" stroke="#0B1B3F" stroke-width="2.500"/><rect x="19" y="12" width="6" height="28" fill="${ribbon}"/><path d="M22 12c-9-12-16-4-6 0M22 12c9-12 16-4 6 0" fill="none" stroke="${ribbon}" stroke-width="3.500" stroke-linecap="round"/></svg>`;
  $("sack").appendChild(s);
  const x0 = from.left - app.left + from.width / 2 - 22, y0 = from.top - app.top + 20;
  const x1 = to.left - app.left + 286 * k - 22, y1 = to.top - app.top + 66 * k;
  if (s.animate) s.animate([{transform:`translate(${x0}px,${y0}px) scale(1.3)`},{transform:`translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 40}px) scale(1.2)`},{transform:`translate(${x1}px,${y1 + 20}px) scale(.5)`}], {duration:520, easing:"ease-in", fill:"forwards"});
  setTimeout(() => s.remove(), 560);
}

function pick(card) {
  if (mode !== "play" || pending || !cards.includes(card)) return;
  const v = card.item;
  if (v.good) {
    if (worms.length) { tell(T.first, "bad"); tone([220], "square"); return; }
    throwGift(card); removeCard(card, true);
    food++; drawHud(); drawNest("chew"); tone([523, 659, 784]);
    tell(`${T.yum} ${v.why}`, "good");
    if (food === GOAL || food === BREAK_AT) pending = {t:1.4, to: food === GOAL ? "end" : "break"};
    return;
  }
  removeCard(card, true);
  badSeen.set(v.id, v); slowFor = 3.5; tone([196, 147], "sawtooth");
  if (worms.length < 3) addWorm();
  drawNest("yuck");
  tell(`${T.yuck} ${v.why}`, "bad");
}

function addWorm() {
  const used = worms.map(w => w.dataset.slot), slot = ["0","1","2"].find(s => !used.includes(s));
  const b = document.createElement("button");
  b.type = "button"; b.className = "worm w" + slot; b.dataset.slot = slot;
  b.setAttribute("aria-label", T.shooLabel);
  b.innerHTML = `<svg viewBox="0 0 76 64" aria-hidden="true"><path d="M22 20L14 4l16 8zM54 20L62 4 46 12z" fill="#7C3AED" stroke="#3B1D8F" stroke-width="2.500" stroke-linejoin="round"/><circle cx="38" cy="38" r="24" fill="#8B5CF6" stroke="#3B1D8F" stroke-width="2.500"/><circle cx="29" cy="32" r="6" fill="#fff"/><circle cx="47" cy="32" r="6" fill="#fff"/><circle cx="30" cy="33" r="2.800" fill="#0F172A"/><circle cx="46" cy="33" r="2.800" fill="#0F172A"/><path d="M26 46q12 10 24 0" fill="none" stroke="#3B1D8F" stroke-width="3.500" stroke-linecap="round"/></svg>`;
  b.addEventListener("pointerdown", e => { e.preventDefault(); shoo(b); });
  b.addEventListener("click", e => { if (e.detail === 0) shoo(b); });
  worms.push(b);
}

function shoo(b) {
  if (mode !== "play" || !worms.includes(b)) return;
  worms = worms.filter(w => w !== b);
  b.classList.add("shoo"); tone([392, 587]);
  setTimeout(() => { b.remove(); if (!worms.length && mode === "play") drawNest(); }, 520);
  tell(worms.length ? T.wormLeft : T.wormGone, worms.length ? "bad" : "good");
}

/* ---------- screens ---------- */
function openPanel(html, night) {
  $("sack").classList.remove("playing");
  panel.className = "panel" + (night ? " night" : "");
  panel.innerHTML = `<div>${html}</div>`;
  panel.hidden = false; panel.scrollTop = 0;
  [".hud","#field","#home"].forEach(q => document.querySelector(q).inert = true);
}
function closePanel() {
  panel.hidden = true; panel.innerHTML = "";
  [".hud","#field","#home"].forEach(q => document.querySelector(q).inert = false);
}
function clearField() { cards.forEach(c => c.el.remove()); cards = []; worms.forEach(w => w.remove()); worms = []; }

function reset() {
  if (cards) clearField();
  food = 0; cards = []; worms = []; badSeen = new Map(); skipped = 0; deck = shuffle(GIFTS); badRun = 0; goodRun = 0; spawnIn = 0; slowFor = 0; pending = null;
  drawHud(); drawNest(); tell(T.tap);
}

function menu() {
  mode = "menu"; reset();
  openPanel(`
    <svg class="art" viewBox="0 0 360 156" aria-hidden="true"><rect width="360" height="156" rx="18" fill="#0B1B3F"/>${ROOF}<g transform="translate(4 -9) scale(.76)">${SANTA}</g></svg>
    <h1>${T.title}</h1>
    <p>${T.story}</p>
    <div class="box">
      <div class="how"><svg viewBox="0 0 48 48" aria-hidden="true"><rect x="8" y="18" width="32" height="24" rx="3" fill="#2563EB" stroke="#0B1B3F" stroke-width="2.500"/><rect x="5" y="11" width="38" height="10" rx="3" fill="#2563EB" stroke="#0B1B3F" stroke-width="2.500"/><rect x="21" y="11" width="6" height="31" fill="#FDE68A"/><path d="M24 11C14-2 6 7 18 11M24 11C34-2 42 7 30 11" fill="none" stroke="#FDE68A" stroke-width="4" stroke-linecap="round"/></svg><span>${T.how[0]}</span></div>
      <div class="how"><svg viewBox="0 0 76 64" aria-hidden="true"><path d="M22 20L14 4l16 8zM54 20L62 4 46 12z" fill="#7C3AED" stroke="#3B1D8F" stroke-width="2.500" stroke-linejoin="round"/><circle cx="38" cy="38" r="24" fill="#8B5CF6" stroke="#3B1D8F" stroke-width="2.500"/><circle cx="29" cy="32" r="6" fill="#fff"/><circle cx="47" cy="32" r="6" fill="#fff"/><circle cx="30" cy="33" r="2.800" fill="#0F172A"/><circle cx="46" cy="33" r="2.800" fill="#0F172A"/><path d="M26 46q12 10 24 0" fill="none" stroke="#3B1D8F" stroke-width="3.500" stroke-linecap="round"/></svg><span>${T.how[1]}</span></div>
      <div class="how"><svg viewBox="0 0 48 48" aria-hidden="true"><path d="M30 6a18 18 0 1 0 12 28A15 15 0 0 1 30 6z" fill="#FBBF24"/></svg><span>${T.how[2]}</span></div>
    </div>
    <div class="seg" role="group" aria-label="${T.tempo}"><button type="button" data-speed="calm" aria-pressed="${speed === "calm"}">${T.calm}</button><button type="button" data-speed="fast" aria-pressed="${speed === "fast"}">${T.fast}</button></div>
    <button type="button" class="c-btn" id="go">${T.go}</button>
    <p class="small">${T.parents}</p>`);
  panel.querySelectorAll("[data-speed]").forEach(b => b.onclick = () => { speed = b.dataset.speed; panel.querySelectorAll("[data-speed]").forEach(x => x.setAttribute("aria-pressed", String(x === b))); });
  $("go").onclick = () => { tone([523, 784]); play(); };
}

function play() { mode = "play"; closePanel(); $("sack").classList.add("playing"); $("sack").scrollIntoView({block:"start"}); }

function takeBreak() {
  mode = "break"; countdown = 10; clearField(); slowFor = 0; drawHud();
  openPanel(`
    <svg class="art" viewBox="0 0 360 156" aria-hidden="true"><path d="M52 14a24 24 0 1 0 18 38A20 20 0 0 1 52 14z" fill="#FBBF24"/><g class="zzz" fill="none" stroke="#F8F4ED" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M250 54h16l-16 18h16M280 30h12l-12 14h12"/></g><g transform="translate(96 70)"><path d="M0 0h110q14 0 14 18l-14 28H18Q-8 46 0 18z" fill="#D64545" stroke="#F8F4ED" stroke-width="3" stroke-linejoin="round"/><path d="M-12 66q60 14 140 0q14 0 14-20" fill="none" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/><path d="M30 0c-6-30 26-34 34-10 2 10-4 10-6 10z" fill="#C9A06B" stroke="#0B1B3F" stroke-width="3"/><circle cx="84" cy="-4" r="12" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="3"/></g></svg>
    <h1>${T.breakTitle}</h1>
    <p>${T.breakText}</p>
    <p class="count" id="count" aria-hidden="true">10</p>
    <button type="button" class="c-btn" id="resume" disabled>${T.sleeping}</button>`, true);
  $("resume").onclick = () => { reset_after_break(); play(); };
}
function reset_after_break() { spawnIn = 0; drawNest(); tell(T.woke, "good"); }

function pause() {
  if (mode !== "play") return;
  mode = "pause";
  openPanel(`<h1>${T.pauseTitle}</h1><p>${T.pauseText}</p><button type="button" class="c-btn" id="back">${T.back}</button><button type="button" class="c-btn second" id="quit">${T.quit}</button>`);
  $("back").onclick = play; $("quit").onclick = menu;
}

function end() {
  mode = "end"; clearField(); drawHud(); tone([523, 659, 784, 1047]);
  const talk = [...badSeen.values()];
  const homes = Array.from({length:10}, (_, i) => `<g transform="translate(${i * 34 + 10} 150)"><path d="M0 14L15 0l15 14z" fill="#D64545" stroke="#0B1B3F" stroke-width="2" stroke-linejoin="round"/><rect x="3" y="14" width="24" height="18" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2"/><rect x="11" y="19" width="8" height="8" rx="1" fill="#FBBF24"/></g>`).join("");
  openPanel(`
    <svg class="art" viewBox="0 0 360 200" role="img" aria-label="${T.flies}"><rect width="360" height="200" rx="18" fill="#0B1B3F"/>${STARS}${homes}
      <g class="flyer"><g transform="translate(130 36)"><path d="M0 0h62q8 0 8 10l-8 16H10Q-4 26 0 10z" fill="#D64545" stroke="#F8F4ED" stroke-width="2.500" stroke-linejoin="round"/><path d="M-6 36q36 8 78 0q8 0 8-10" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round"/><path d="M40 0c-4-24 20-26 24-8 2 8-2 8-4 8z" fill="#C9A06B" stroke="#0B1B3F" stroke-width="2.500"/><circle cx="20" cy="-4" r="8" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500"/></g></g></svg>
    <h1>${T.done}</h1>
    <p>${T.doneText}${skipped ? ` ${T.skipped}: <strong>${skipped}</strong>.` : ""}</p>
    <div class="talk"><h2>${T.talkTitle}</h2><p><strong>${T.questions[Math.floor(Math.random() * T.questions.length)]}</strong></p></div>
    ${talk.length ? `<div class="box"><h2>${T.wormList}</h2><ul>${talk.map(v => `<li><strong>${v.title}</strong><br><span class="small">${v.why}</span></li>`).join("")}</ul></div>` : `<div class="box"><p><strong>${T.noWorm}</strong></p></div>`}
    <p><strong>${T.stop}</strong></p>
    <p class="small">${T.helpline}</p>
    <button type="button" class="c-btn second" id="again">${T.again}</button>`);
  $("again").onclick = menu;
}

/* ---------- game loop ---------- */
function frame(now) {
  const dt = Math.min(.05, (now - last) / 1000 || 0); last = now;
  if (mode === "play") {
    if (pending) {
      pending.t -= dt;
      if (pending.t <= 0) { const to = pending.to; pending = null; to === "end" ? end() : takeBreak(); }
    } else {
      slowFor = Math.max(0, slowFor - dt);
      const slow = slowFor ? .4 : 1, h = field.clientHeight;
      const fall = h / (speed === "calm" ? 8.5 : 5.8) * (1 + pace() * .12) * slow;
      spawnIn -= dt * slow;
      if (spawnIn <= 0 && spawn()) spawnIn = (speed === "calm" ? 2.1 : 1.4) - pace() * .15;
      for (const c of cards.slice()) {
        c.y += fall * dt;
        if (c.y > h) { if (!c.item.good) skipped++; removeCard(c); } else place(c);
      }
    }
  } else if (mode === "break" && countdown > 0) {
    countdown = Math.max(0, countdown - dt);
    $("count").textContent = Math.ceil(countdown);
    if (!countdown) { const b = $("resume"); b.disabled = false; b.textContent = T.wake; b.focus({preventScroll:true}); tone([659, 880]); }
  }
  requestAnimationFrame(frame);
}

$("pause").onclick = pause;
$("sound").onclick = () => { sound = !sound; drawSound(); tone([660]); };
document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); });
drawSound(); menu(); requestAnimationFrame(frame);
})();
