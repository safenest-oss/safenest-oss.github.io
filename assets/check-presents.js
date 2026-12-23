/* Check the Presents / Sprawdź prezenty: pick the safe present at each of five houses. No storage, no network requests (the voice file is a script from this site). Language comes from <html lang>. */
(() => {
"use strict";
const lang = document.documentElement.lang === "pl" ? "pl" : "en";
const T = {
 pl:{
  title:"Sprawdź prezenty",
  story:"Chochlik-elf zakradł się do fabryki zabawek i podmienił część prezentów na niebezpieczne. Mikołaj wyjmuje z worka prezenty i pokazuje je po kolei nad pięcioma domami. Nad każdym domem są dwa: jeden dobry i jedna sztuczka chochlika.",
  how:["Nad domem pojawiają się dwa prezenty. Przyjrzyj się obrazkom.","Stuknij ten, który dziecko może bezpiecznie dostać. Poleci do komina.","Gdy wybierzesz sztuczkę chochlika, zostajemy w tym domu. Wybierz drugi prezent."],
  go:"Zaczynamy",
  parents:"Dla rodziców: gra dla dzieci w wieku około 7–10 lat. Prezenty i podpisy są zmyślone. Gra nic nie mówi o tym, czy Mikołaj istnieje. Nie zbiera i nie zapisuje danych.",
  soundOn:"Dźwięk włączony", soundOff:"Dźwięk wyłączony", hud:n=>`Dom ${n} z 5`, hint:"Który prezent dziecko z tego domu może bezpiecznie dostać? Stuknij go.", nextHouse:"Następny dom", seeResult:"Zobacz wynik", trickSay:(t,w)=>`Sztuczka chochlika: ${t}. ${w} Wybierz drugi prezent.`, goodSay:(t,w)=>`Dobry wybór: ${t}. ${w}`, unpack:"Mikołaj wyjmuje prezenty z worka", listen:"Posłuchaj Mikołaja", stopListen:"Zatrzymaj Mikołaja", ho:"Ho, ho, ho!", starAdd:"Gwiazdka!", trick:"Sztuczka chochlika!", houseN:n=>`Dom ${n}`, done:"Gotowe",
  safeMark:"Bezpieczny", tile:(t,on)=>`${t}. ${on?"Zaznaczony jako bezpieczny.":"Nie zaznaczony."}`, give:"Mikołaj rozdaje", none:"Zaznacz przynajmniej jeden prezent",
  giving:"Mikołaj rozdaje prezenty dzieciom", sleigh:"Mikołaj i domy dzieci",
  resTitle:(ok,n)=>ok===n?"Pięć domów, pięć dobrych wyborów!":"Wszystkie domy mają dobre prezenty!",
  resText:(ok,n)=>`Za pierwszym razem dobrze wybrałeś ${ok} z ${n} domów.`,
  fixed:"Nie szkodzi. Sztuczki chochlika zostały w worku, a każde dziecko dostało dobry prezent.",
  missed:"Sztuczki chochlika, które wybrałeś jako pierwsze", okList:"Wszystkie prezenty z gry",
  ok1:"Sztuczka chochlika. Zostaje w worku.", ok2:"Dobry prezent. Trafia do komina.",
  talkTitle:"Pytanie na rozmowę z rodzicem",
  questions:["Który prezent z gry wydał ci się najdziwniejszy i dlaczego?","Komu możesz powiedzieć, gdy ktoś w internecie obiecuje ci prezent?","Czy ktoś kiedyś prosił cię w grze o hasło albo adres?","Co zrobisz, gdy ktoś każe ci zachować sekret przed rodzicami?"],
  stop:"To koniec na teraz. Odłóż ekran i zrób coś, co lubisz.",
  helpline:"Gdy coś Cię martwi i nie masz komu powiedzieć, zadzwoń pod 116 111. To bezpłatny telefon zaufania dla dzieci i młodzieży, czynny całą dobę.",
  again:"Zagraj jeszcze raz", gift:t=>`Prezent: ${t}`, children:"Dla dzieci"
 },
 en:{
  title:"Check the Presents",
  story:"A naughty imp elf sneaked into the toy factory and swapped some presents for dangerous ones. Santa takes presents out of the sack and shows them one house at a time, five houses in all. Above each house there are two: one good and one imp trick.",
  how:["Two presents appear above a house. Look at the pictures.","Tap the one the child can safely get. It flies down the chimney.","If you pick an imp trick, we stay at this house. Pick the other present."],
  go:"Let’s start",
  parents:"For parents: a game for children aged about 7–10. The presents and tags are made up. The game says nothing about whether Santa is real. It does not collect or save any data.",
  soundOn:"Sound on", soundOff:"Sound off", hud:n=>`House ${n} of 5`, hint:"Which present can the child in this house safely get? Tap it.", nextHouse:"Next house", seeResult:"See the result", trickSay:(t,w)=>`Imp trick: ${t}. ${w} Pick the other present.`, goodSay:(t,w)=>`A good choice: ${t}. ${w}`, unpack:"Santa takes the presents out of the sack", listen:"Listen to Santa", stopListen:"Stop Santa", ho:"Ho, ho, ho!", starAdd:"A star!", trick:"Imp trick!", houseN:n=>`House ${n}`, done:"Done",
  safeMark:"Safe", tile:(t,on)=>`${t}. ${on?"Marked as safe.":"Not marked."}`, give:"Santa hands out", none:"Mark at least one present",
  giving:"Santa hands the presents to the children", sleigh:"Santa and the children’s houses",
  resTitle:(ok,n)=>ok===n?"Five houses, five good picks!":"Every house has a good present!",
  resText:(ok,n)=>`On the first try you picked right in ${ok} of ${n} houses.`,
  fixed:"No harm done. The imp’s tricks stayed in the sack, and every child got a good present.",
  missed:"Imp tricks you picked first", okList:"All presents in the game",
  ok1:"An imp trick. It stays in the sack.", ok2:"A good present. It goes down the chimney.",
  talkTitle:"A question to talk about with a parent",
  questions:["Which present in the game looked the strangest to you, and why?","Who can you tell when someone online promises you a present?","Has anyone in a game ever asked you for a password or an address?","What will you do when someone asks you to keep a secret from your parents?"],
  stop:"That is all for now. Put the screen away and do something you like.",
  helpline:"If something worries you and there is no one you can tell, call a child helpline. In many European countries the free number is 116 111. Somewhere else, ask an adult for your local number.",
  again:"Play again", gift:t=>`Present: ${t}`, children:"For the children"
 }
}[lang];
const HOUSES = 5;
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
const $ = id => document.getElementById(id);
const root = $("pk");
if (!root) return;
let sel, round, sound = true, audio = null, mode = "menu";
const shuffle = list => { const a = list.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
function tone(freqs, type) {
  if (!sound) return;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    audio = audio || new AC();
    if (audio.state === "suspended") audio.resume();
    freqs.forEach((f, i) => { const o = audio.createOscillator(), g = audio.createGain(), t = audio.currentTime + i * .09;
      o.type = type || "sine"; o.frequency.value = f; g.gain.setValueAtTime(.1, t); g.gain.exponentialRampToValueAtTime(.001, t + .14);
      o.connect(g).connect(audio.destination); o.start(t); o.stop(t + .15); });
  } catch (e) { /* the game works without sound */ }
}
const ART = (() => { const o = 'stroke="#0B1B3F" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
 return {
 book:`<path d="M4 34L50 44 96 34V82L50 92 4 82z" fill="#1D4ED8" ${o}/><path d="M10 26Q30 20 50 32V80Q30 72 10 76z" fill="#F8F4ED" ${o}/><path d="M90 26Q70 20 50 32V80Q70 72 90 76z" fill="#FFF3D1" ${o}/><path d="M18 40Q30 38 42 44M18 52Q30 50 42 56M58 44Q70 38 82 40M58 56Q70 50 82 52" fill="none" stroke="#2563EB" stroke-width="3" stroke-linecap="round"/>`,
 blocks:`<rect x="8" y="52" width="38" height="38" rx="4" fill="#D64545" ${o}/><circle cx="27" cy="71" r="9" fill="#F8F4ED" ${o}/><rect x="54" y="52" width="38" height="38" rx="4" fill="#2563EB" ${o}/><path d="M73 60l10 22H63z" fill="#FDE68A" ${o}/><rect x="31" y="12" width="38" height="38" rx="4" fill="#FBBF24" ${o}/><path d="M50 18l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2" stroke-linejoin="round"/>`,
 ball:`<circle cx="50" cy="50" r="40" fill="#D64545" ${o}/><path d="M16 38Q50 60 84 38" fill="none" stroke="#F8F4ED" stroke-width="9" stroke-linecap="round"/><path d="M15 64Q50 86 85 64" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/><path d="M30 18q8-4 16-4" fill="none" stroke="#F8F4ED" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
 dice:`<rect x="8" y="20" width="84" height="64" rx="8" fill="#FBBF24" ${o}/><rect x="16" y="28" width="68" height="48" rx="4" fill="#FFF3D1"/><path d="M16 44h68M16 60h68M39 28v48M62 28v48" stroke="#FBBF24" stroke-width="3"/><circle cx="27" cy="36" r="7" fill="#2563EB" ${o}/><circle cx="73" cy="68" r="7" fill="#D64545" ${o}/><rect x="40" y="44" width="26" height="26" rx="5" fill="#F8F4ED" ${o}/><circle cx="48" cy="52" r="2.5" fill="#0B1B3F"/><circle cx="58" cy="62" r="2.5" fill="#0B1B3F"/><circle cx="53" cy="57" r="2.5" fill="#0B1B3F"/>`,
 tablet:`<rect x="10" y="14" width="80" height="72" rx="10" fill="#0B1B3F" ${o}/><rect x="18" y="22" width="64" height="56" rx="4" fill="#BFD9FF"/><circle cx="36" cy="44" r="9" fill="#15803D" ${o}/><path d="M62 34l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z" fill="#FBBF24" stroke="#0B1B3F" stroke-width="2" stroke-linejoin="round" transform="scale(.7) translate(30 22)"/><path d="M50 72c-8-6-12-10-12-14a6 6 0 0 1 12-2 6 6 0 0 1 12 2c0 4-4 8-12 14z" fill="#D64545" stroke="#0B1B3F" stroke-width="2" transform="scale(.6) translate(34 28)"/>`,
 brush:`<path d="M12 56C8 30 34 12 62 18c22 5 28 26 16 40-8 10-22 0-30 8s-30 6-36-10z" fill="#F8F4ED" ${o}/><circle cx="30" cy="34" r="7" fill="#D64545" ${o}/><circle cx="48" cy="28" r="7" fill="#FBBF24" ${o}/><circle cx="66" cy="34" r="7" fill="#2563EB" ${o}/><circle cx="26" cy="54" r="7" fill="#15803D" ${o}/><path d="M60 88L90 22" stroke="#92400E" stroke-width="7" stroke-linecap="round"/><path d="M56 92L64 76" stroke="#D64545" stroke-width="9" stroke-linecap="round"/>`,
 scooter:`<circle cx="22" cy="80" r="10" fill="#0B1B3F" ${o}/><circle cx="22" cy="80" r="3" fill="#F8F4ED"/><circle cx="82" cy="80" r="10" fill="#0B1B3F" ${o}/><circle cx="82" cy="80" r="3" fill="#F8F4ED"/><rect x="22" y="68" width="60" height="8" rx="4" fill="#2563EB" ${o}/><path d="M80 70L68 18" fill="none" stroke="#0B1B3F" stroke-width="6" stroke-linecap="round"/><path d="M58 16h20" stroke="#D64545" stroke-width="8" stroke-linecap="round"/>`,
 key:`<circle cx="30" cy="42" r="22" fill="#FBBF24" ${o}/><circle cx="30" cy="42" r="8" fill="#FFF3D1" ${o}/><rect x="46" y="36" width="46" height="12" rx="3" fill="#FBBF24" ${o}/><path d="M76 48v12M86 48v8" fill="none" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><ellipse cx="62" cy="84" rx="22" ry="7" fill="#FDE68A" ${o}/><ellipse cx="62" cy="76" rx="22" ry="7" fill="#FBBF24" ${o}/><ellipse cx="62" cy="68" rx="22" ry="7" fill="#FDE68A" ${o}/>`,
 hush:`<rect x="8" y="26" width="76" height="52" rx="6" fill="#F8F4ED" ${o}/><path d="M8 30l38 26 38-26" fill="none" stroke="#0B1B3F" stroke-width="3" stroke-linejoin="round"/><circle cx="46" cy="58" r="9" fill="#D64545" ${o}/><rect x="60" y="56" width="32" height="30" rx="6" fill="#FBBF24" ${o}/><path d="M66 56v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><circle cx="76" cy="70" r="4" fill="#0B1B3F"/>`,
 house:`<path d="M10 50L50 18l40 32z" fill="#D64545" ${o}/><rect x="18" y="50" width="64" height="40" fill="#F8F4ED" ${o}/><rect x="42" y="64" width="16" height="26" fill="#2563EB" ${o}/><path d="M72 6a12 12 0 0 1 12 12c0 10-12 22-12 22S60 28 60 18A12 12 0 0 1 72 6z" fill="#D64545" ${o}/><circle cx="72" cy="18" r="4.500" fill="#F8F4ED"/>`,
 camera:`<path d="M30 28l6-10h28l6 10" fill="#475569" ${o}/><rect x="8" y="28" width="84" height="56" rx="10" fill="#64748B" ${o}/><circle cx="50" cy="56" r="20" fill="#0B1B3F" ${o}/><circle cx="50" cy="56" r="12" fill="#BFD9FF" ${o}/><circle cx="45" cy="51" r="4" fill="#F8F4ED"/><rect x="72" y="34" width="12" height="8" rx="2" fill="#FDE68A" stroke="#0B1B3F" stroke-width="2"/>`,
 clock:`<circle cx="26" cy="22" r="12" fill="#D64545" ${o}/><circle cx="74" cy="22" r="12" fill="#D64545" ${o}/><circle cx="50" cy="56" r="34" fill="#F8F4ED" ${o}/><path d="M50 56V36M50 56l14 8" fill="none" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="56" r="4" fill="#D64545"/><path d="M30 88l-6 8M70 88l6 8" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><path d="M88 40l8-6-4 12 8-2" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
 download:`<rect x="26" y="6" width="48" height="88" rx="10" fill="#0B1B3F" ${o}/><rect x="32" y="16" width="36" height="64" rx="3" fill="#BFD9FF"/><path d="M50 26v30M38 46l12 12 12-12" fill="none" stroke="#2563EB" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 68h24" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>`,
 sms:`<rect x="48" y="30" width="44" height="64" rx="8" fill="#0B1B3F" ${o}/><rect x="53" y="38" width="34" height="46" rx="3" fill="#BFD9FF"/><path d="M8 8h56a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H30l-14 12v-12H8a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" fill="#FBBF24" ${o}/><circle cx="22" cy="27" r="4" fill="#0B1B3F"/><circle cx="36" cy="27" r="4" fill="#0B1B3F"/><circle cx="50" cy="27" r="4" fill="#0B1B3F"/>`,
 pin:`<rect x="20" y="62" width="8" height="26" fill="#92400E" ${o}/><circle cx="24" cy="50" r="18" fill="#15803D" ${o}/><rect x="76" y="70" width="7" height="20" fill="#92400E" ${o}/><circle cx="80" cy="60" r="15" fill="#16A34A" ${o}/><path d="M50 8a18 18 0 0 1 18 18c0 16-18 36-18 36S32 42 32 26A18 18 0 0 1 50 8z" fill="#D64545" ${o}/><circle cx="50" cy="26" r="6" fill="#F8F4ED"/><path d="M8 92h84" stroke="#0B1B3F" stroke-width="3" stroke-linecap="round"/>`
 }; })();
const pic = (g, s = "100%") => `<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true">${ART[g.pic]}</svg>`;
const VOICE_SRC = root.dataset.voice || "";
const hasVoice = !!VOICE_SRC;
let voiceLoad = null;
function loadVoice() {
  if (window.PK_VOICE) return Promise.resolve();
  if (!voiceLoad) voiceLoad = new Promise((ok, no) => { const s = document.createElement("script"); s.src = VOICE_SRC; s.onload = ok; s.onerror = no; document.head.appendChild(s); });
  return voiceLoad;
}
let vSrc = null, vSeq = 0;
const vBuf = {};
let unlocked = false;
function unlockAudio() {
  // iPhone and iPad: without this, Web Audio follows the silent switch and the voice stays mute.
  try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) { /* ignore */ }
  if (unlocked) return; unlocked = true;
  try { const a = new Audio("/assets/silence.wav"); a.setAttribute("playsinline", ""); const r = a.play(); if (r && r.catch) r.catch(() => {}); } catch (e) { /* ignore */ }
}
function vCtx() { unlockAudio(); const AC = window.AudioContext || window.webkitAudioContext; audio = audio || new AC(); if (audio.state !== "running") { try { audio.resume(); } catch (e) { /* ignore */ } } return audio; }
function vGet(k) {
  if (!vBuf[k]) vBuf[k] = new Promise((ok, no) => {
    const raw = atob(window.PK_VOICE[k].split(",")[1]), u = new Uint8Array(raw.length);
    for (let i = 0; i < raw.length; i++) u[i] = raw.charCodeAt(i);
    vCtx().decodeAudioData(u.buffer, ok, no);
  });
  return vBuf[k];
}
function stopVoice() { vSeq++; if (vSrc) { try { vSrc.onended = null; vSrc.stop(); } catch (e) { /* ignore */ } vSrc = null; } }
function speak(keys, onEnd) {
  stopVoice();
  let ctx; try { ctx = (sound && hasVoice) ? vCtx() : null; } catch (e) { ctx = null; }
  if (!ctx) { if (onEnd) onEnd(); return; }
  const my = vSeq;
  const next = i => {
    if (my !== vSeq) return;
    if (i >= keys.length || !window.PK_VOICE[keys[i]]) { vSrc = null; if (onEnd) onEnd(); return; }
    vGet(keys[i]).then(buf => {
      if (my !== vSeq) return;
      const s = ctx.createBufferSource(); s.buffer = buf; s.connect(ctx.destination); vSrc = s;
      s.onended = () => { if (my === vSeq) setTimeout(() => next(i + 1), 350); };
      s.start();
    }).catch(() => { if (my === vSeq) next(i + 1); });
  };
  loadVoice().then(() => ctx.resume ? ctx.resume().catch(() => {}) : null).then(() => { if (my === vSeq) next(0); }).catch(() => { if (onEnd) onEnd(); });
}
const one = arr => arr[Math.floor(Math.random() * arr.length)];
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
const STARS = [[24,14],[74,30],[134,12],[196,26],[250,10],[336,18],[348,52],[14,56]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#FDE68A"/>`).join("");
const BOXES = [["#2563EB","#FDE68A"],["#FBBF24","#2563EB"],["#F8F4ED","#2563EB"],["#1D4ED8","#FBBF24"]];
const box = (i, s = 44) => { const [b, r] = BOXES[i % BOXES.length]; return `<svg viewBox="0 0 44 44" width="${s}" height="${s}" aria-hidden="true"><rect x="6" y="18" width="32" height="22" rx="3" fill="${b}" stroke="#0B1B3F" stroke-width="2.5"/><rect x="4" y="12" width="36" height="9" rx="3" fill="${b}" stroke="#0B1B3F" stroke-width="2.5"/><rect x="19" y="12" width="6" height="28" fill="${r}"/><path d="M22 12c-9-12-16-4-6 0M22 12c9-12 16-4 6 0" fill="none" stroke="${r}" stroke-width="3.5" stroke-linecap="round"/></svg>`; };
const house = x => `<g transform="translate(${x} 96)"><rect x="36" y="-18" width="12" height="26" fill="#A84A07" stroke="#0B1B3F" stroke-width="2"/><rect x="33" y="-24" width="18" height="7" rx="2" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2"/><path d="M0 20L30 -4 60 20z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.5" stroke-linejoin="round"/><rect x="4" y="20" width="52" height="46" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.5"/><rect x="14" y="30" width="14" height="14" rx="2" fill="#FBBF24" stroke="#0B1B3F" stroke-width="2"/><rect x="34" y="42" width="14" height="24" rx="2" fill="#2563EB" stroke="#0B1B3F" stroke-width="2"/></g>`;

function newRound() {
  const safe = shuffle(GIFTS.filter(g => g.good)).slice(0, HOUSES);
  const bad = shuffle(GIFTS.filter(g => !g.good));
  const must = bad.filter(g => g.id === "haslo" || g.id === "sekret");
  const traps = must.concat(bad.filter(g => !must.includes(g))).slice(0, HOUSES);
  round = safe.map((g, i) => ({pair: shuffle([g, traps[i]]), good: g, done: false, first: null}));
}
function shell(inner) { root.innerHTML = inner; root.scrollTop = 0; }

function menu() {
  mode = "menu"; newRound();
  shell(`<div class="pane"><div>
    <svg class="art" viewBox="0 0 360 156" aria-hidden="true"><rect width="360" height="156" rx="18" fill="#0B1B3F"/>${STARS}<g transform="translate(120 14) scale(.8)">${SANTA}</g><g transform="translate(250 60)">${box(0, 56)}</g></svg>
    <h1>${T.title}</h1><p>${T.story}</p>
    <div class="how-box">${T.how.map((t, i) => `<div class="how"><span class="n">${i + 1}</span><span>${t}</span></div>`).join("")}</div>
    ${hasVoice ? `<button type="button" class="c-btn second" id="listen" aria-pressed="false">${T.listen}</button>` : ""}
    <button type="button" class="c-btn" id="go">${T.go}</button>
    <p class="small">${T.parents}</p></div></div>`);
  const lb = $("listen");
  if (lb) lb.onclick = () => { const on = lb.getAttribute("aria-pressed") === "true"; if (on) { stopVoice(); lb.setAttribute("aria-pressed", "false"); lb.textContent = T.listen; return; } lb.setAttribute("aria-pressed", "true"); lb.textContent = T.stopListen; speak(["01","02","03","04","05","06","07","08"], () => { lb.setAttribute("aria-pressed", "false"); lb.textContent = T.listen; }); };
  $("go").onclick = () => { stopVoice(); tone([523, 784]); play(); };
}

const bigHouse = `<svg viewBox="0 0 160 110" aria-hidden="true"><rect x="108" y="8" width="20" height="38" fill="#A84A07" stroke="#0B1B3F" stroke-width="3"/><rect x="103" y="0" width="30" height="10" rx="3" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="3"/><path d="M6 52L80 10l74 42z" fill="#D64545" stroke="#0B1B3F" stroke-width="3.5" stroke-linejoin="round"/><rect x="16" y="52" width="128" height="54" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="3.5"/><rect x="56" y="66" width="30" height="26" rx="3" class="win" fill="#CBD3E6" stroke="#0B1B3F" stroke-width="3"/><rect x="100" y="66" width="28" height="40" rx="3" fill="#2563EB" stroke="#0B1B3F" stroke-width="3"/></svg>`;
let cur = 0, earned = 0;
const star = `<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.500 7L12 17.500 5.700 21.100l1.500-7L2 9.300l7-.8z" fill="#FBBF24" stroke="#0B1B3F" stroke-width="1.600" stroke-linejoin="round"/></svg>`;
function play() {
  mode = "play"; cur = 0; earned = 0;
  shell(`<div class="top"><p id="cnt" role="status"></p><button type="button" class="icon-btn" id="snd" aria-pressed="${sound}"></button></div>
    <div class="stage" id="stage"></div>
    <div class="bar"><p id="say" class="say" role="status"></p><button type="button" class="c-btn" id="next" hidden></button></div>`);
  const s = $("snd"); const draw = () => { s.setAttribute("aria-label", sound ? T.soundOn : T.soundOff); s.setAttribute("aria-pressed", String(sound)); s.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9h4l5-4v14l-5-4H4z"/>${sound ? '<path d="M17 9q2 3 0 6M20 7q4 5 0 10"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`; };
  draw(); s.onclick = () => { sound = !sound; draw(); if (!sound) stopVoice(); tone([660]); };
  showHouse();
}

function showHouse() {
  const h = round[cur], say = $("say"), next = $("next");
  $("cnt").textContent = T.hud(cur + 1);
  $("cnt").insertAdjacentHTML("beforeend", `<span class="dots" aria-hidden="true">${round.map((x, i) => `<i class="${i < cur ? "on" : i === cur ? "cur" : ""}"></i>`).join("")}</span>`);
  next.hidden = true; say.className = "say"; say.textContent = T.unpack;
  speak([String(9 + cur).padStart(2, "0")]);
  $("stage").innerHTML = `<div class="hs" data-h="${cur}"><div class="pr">${h.pair.map((g, k) => `<button type="button" class="tile" data-k="${k}" disabled aria-label="${T.gift(g.title)}">${pic(g)}</button>`).join("")}</div><div class="row"><div class="sn"><p class="bub" aria-live="off"><span>${T.ho}</span><span class="stars" id="stars">${star.repeat(earned)}</span></p><svg viewBox="8 40 160 166" id="santa" role="img" aria-label="${T.unpack}">${SANTA}</svg></div><div class="hh">${bigHouse}</div></div></div>`;
  const tiles = [...root.querySelectorAll(".tile")];
  const sack = $("santa").getBoundingClientRect(), reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let ready = 0;
  const reveal = t => { t.disabled = false; if (++ready === tiles.length) { say.textContent = T.hint; } };
  tiles.forEach((t, j) => {
    const r = t.getBoundingClientRect();
    if (reduce || !t.animate) { reveal(t); return; }
    const dx = sack.left + sack.width * .2 - r.left, dy = sack.top + sack.height * .8 - r.top;
    const an = t.animate([{transform:`translate(${dx}px,${dy}px) scale(.2)`, opacity:0},{transform:`translate(${dx * .4}px,${dy * .4 - 24}px) scale(.8)`, opacity:1, offset:.5},{transform:"none", opacity:1}], {duration:520, delay:j * 220, easing:"ease-out", fill:"both"});
    setTimeout(() => tone([440 + j * 80]), j * 220 + 200);
    an.onfinish = () => { an.cancel(); reveal(t); };
  });
  tiles.forEach(t => t.onclick = () => pick(t));
}

function pick(t) {
  const h = round[cur], g = h.pair[+t.dataset.k], say = $("say");
  if (h.done || t.disabled) return;
  if (!g.good) {
    if (h.first === null) h.first = false;
    t.disabled = true; t.classList.add("bad"); t.setAttribute("aria-label", `${T.gift(g.title)}. ${T.trick}`);
    t.insertAdjacentHTML("beforeend", `<span class="flag" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17.200v.1"/></svg></span>`);
    say.className = "say bad"; say.textContent = T.trickSay(g.title.replace(/[.!?]+$/, ""), g.why); tone([196, 147], "sawtooth"); speak([one(["17","18","19"])]); return;
  }
  if (h.first === null) h.first = true;
  h.done = true;
  const hs = t.closest(".hs"); hs.classList.add("fin");
  hs.querySelectorAll(".tile").forEach(x => x.disabled = true);
  const from = t.getBoundingClientRect(), to = hs.querySelector(".hh svg").getBoundingClientRect();
  const fl = document.createElement("span"); fl.className = "fly"; fl.innerHTML = box(cur, 40); root.appendChild(fl);
  const x0 = from.left + from.width / 2 - 20, y0 = from.top + from.height / 2 - 20, x1 = to.left + to.width * .78 - 20, y1 = to.top;
  const fin = () => { fl.remove(); earned++; const sb = $("stars"); if (sb) { sb.insertAdjacentHTML("beforeend", star); sb.lastElementChild.classList.add("pop"); } const w = hs.querySelector(".win"); if (w) w.setAttribute("fill", "#FBBF24"); tone([523, 659, 784, 1047]);
    speak([one(["14","15","16"])]); const last = cur === HOUSES - 1, nb = $("next"); nb.textContent = last ? T.seeResult : T.nextHouse; nb.hidden = false; nb.focus({preventScroll:true});
    nb.onclick = () => { if (last) result(); else { cur++; showHouse(); } }; };
  fl.style.position = "fixed";
  if (fl.animate && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    fl.animate([{transform:`translate(${x0}px,${y0}px) scale(1.2)`},{transform:`translate(${(x0 + x1) / 2}px,${Math.min(y0, y1) - 40}px) scale(1.1)`},{transform:`translate(${x1}px,${y1 + 14}px) scale(.4)`}], {duration:560, easing:"ease-in", fill:"both"}).onfinish = fin;
  else setTimeout(fin, 50);
  t.style.visibility = "hidden";
  say.className = "say good"; say.textContent = T.goodSay(g.title.replace(/[.!?]+$/, ""), g.why);
}

function result() {
  mode = "result";
  const ok = round.filter(h => h.first).length, tricks = round.filter(h => !h.first);
  tone(ok === HOUSES ? [523, 659, 784, 1047] : [523, 659, 784]);
  const li = (g, t) => `<li class="it"><span class="th">${pic(g)}</span><span><strong>${g.title}</strong><br><span class="small">${t}</span></span></li>`;
  const bads = round.filter(h => !h.first).map(h => h.pair.find(g => !g.good));
  shell(`<div class="pane"><div>
    <svg class="art" viewBox="0 0 360 120" aria-hidden="true"><rect width="360" height="120" rx="18" fill="#0B1B3F"/>${STARS}${[0,1,2,3,4].map(i => `<g transform="translate(${22 + i * 60} 36)">${box(i, 48)}</g>`).join("")}</svg>
    <h1>${T.resTitle(ok, HOUSES)}</h1><p>${T.resText(ok, HOUSES)}</p>
    ${bads.length ? `<p>${T.fixed}</p><div class="box"><h2>${T.missed}</h2><ul>${bads.map(g => li(g, g.why)).join("")}</ul></div>` : ""}
    <div class="box"><h2>${T.okList}</h2><ul>${round.flatMap(h => h.pair).sort((a, b) => b.good - a.good).map(g => li(g, (g.good ? T.ok2 : T.ok1) + " " + g.why)).join("")}</ul></div>
    <div class="talk"><h2>${T.talkTitle}</h2><p><strong>${T.questions[Math.floor(Math.random() * T.questions.length)]}</strong></p></div>
    <p><strong>${T.stop}</strong></p><p class="small">${T.helpline}</p>
    <button type="button" class="c-btn second" id="again">${T.again}</button></div></div>`);
  speak(["20","21","22"]);
  $("again").onclick = () => { stopVoice(); newRound(); play(); };
}
menu();
})();
