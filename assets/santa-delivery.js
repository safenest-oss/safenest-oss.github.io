/* Santa's Delivery / Dostawa Mikołaja: the elf takes toys out of the sack, the child picks one and a house, Santa carries it in.
   No storage, no network requests. Language comes from <html lang>. */
(() => {
"use strict";
const lang = document.documentElement.lang === "pl" ? "pl" : "en";
const T = {
 pl:{
  title:"Dostawa Mikołaja",
  story:"Elf wyjmuje z worka prezenty, ale chochlik podmienił niektóre na swoje sztuczki. Pomóż Mikołajowi wybrać dobry prezent i zanieść go do domku. Każdy z trzech domków dostanie jeden.",
  how:["Stuknij prezent, który dziecko może bezpiecznie dostać.","Gdy stukniesz sztuczkę chochlika, spróbuj jeszcze raz.","Dobry prezent elf poda Mikołajowi. Stuknij domek, do którego mają go zanieść."],
  parents:"Gra nie zbiera żadnych danych i niczego nie zapisuje. Prezenty i sztuczki są zmyślone.",
  go:"Zaczynamy", unpack:"Elf wyjmuje prezenty z worka.", pickGift:"Który prezent dziecko może bezpiecznie dostać? Stuknij go.", trick:"Sztuczka chochlika!", trickSay:(t,w)=>`Sztuczka chochlika: ${t}. ${w} Wybierz inny prezent.`, goodSay:(t,w)=>`Dobry wybór: ${t}.`, handOver:"Elf podaje prezent Mikołajowi.",
  pickHouse:"Wybierz domek.", jump:"Mikołaj i elf wskakują do domku!", delivered:n=>`Domek ma prezent: ${n}.`,
  hud:(n,t)=>`Domek ${n} z ${t}`, sOn:"Dźwięk włączony", sOff:"Dźwięk wyłączony",
  resTitle:"Każdy domek ma dobry prezent!", resText:(ok,n)=>`Za pierwszym razem dobrze wybrałeś ${ok} z ${n} prezentów.`, again:"Zagraj jeszcze raz",
  fixed:"Nie szkodzi. Sztuczki chochlika zostały w worku, a każdy domek dostał dobry prezent.", missed:"Sztuczki chochlika, które wybrałeś jako pierwsze", inHouses:"Prezenty w domkach",
  talkTitle:"Pytanie na rozmowę z rodzicem", questions:["Który prezent z gry wydał ci się najdziwniejszy i dlaczego?","Komu możesz powiedzieć, gdy ktoś w internecie obiecuje ci prezent?","Czy ktoś kiedyś prosił cię w grze o hasło albo adres?","Co zrobisz, gdy ktoś każe ci zachować sekret przed rodzicami?"],
  stop:"To koniec na teraz. Odłóż ekran i zrób coś, co lubisz.", helpline:"Gdy coś Cię martwi i nie masz komu powiedzieć, zadzwoń pod 116 111. To bezpłatny telefon zaufania dla dzieci i młodzieży, czynny całą dobę.",
  sceneLabel:"Sanie z workiem, renifer, Mikołaj, elf i trzy domki",
  gift:t=>`Prezent: ${t}`, houseFree:n=>`Domek ${n}, czeka na prezent`, houseFull:(n,t)=>`Domek ${n}, ma prezent: ${t}`, houseBusy:n=>`Domek ${n}`,
  toys:{car:"samochód",blocks:"klocki",ball:"piłka",toyhouse:"domek zabawkowy",train:"pociąg",drum:"bębenek",teddy:"miś",rocket:"rakieta"}
 },
 en:{
  title:"Santa’s Delivery",
  story:"The elf takes presents out of the sack, but an imp swapped some of them for its tricks. Help Santa pick a good present and carry it to a house. Each of the three houses gets one.",
  how:["Tap a present a child can safely get.","If you tap an imp trick, try again.","The elf hands a good present to Santa. Tap the house they should carry it to."],
  parents:"The game collects no data and stores nothing. The presents and tricks are made up.",
  go:"Let’s go", unpack:"The elf takes presents out of the sack.", pickGift:"Which present can a child safely get? Tap it.", trick:"Imp trick!", trickSay:(t,w)=>`Imp trick: ${t}. ${w} Pick another present.`, goodSay:(t,w)=>`A good choice: ${t}.`, handOver:"The elf hands the present to Santa.",
  pickHouse:"Pick a house.", jump:"Santa and the elf jump into the house!", delivered:n=>`The house has a present: ${n}.`,
  hud:(n,t)=>`House ${n} of ${t}`, sOn:"Sound on", sOff:"Sound off",
  resTitle:"Every house has a good present!", resText:(ok,n)=>`On the first try you picked right ${ok} of ${n} times.`, again:"Play again",
  fixed:"No harm done. The imp’s tricks stayed in the sack, and every house got a good present.", missed:"Imp tricks you picked first", inHouses:"Presents in the houses",
  talkTitle:"A question to talk about with a parent", questions:["Which present in the game looked the strangest to you, and why?","Who can you tell when someone online promises you a present?","Has anyone in a game ever asked you for a password or an address?","What will you do when someone asks you to keep a secret from your parents?"],
  stop:"That is all for now. Put the screen away and do something you like.", helpline:"If something worries you and there is no one you can tell, call a child helpline. In many European countries the free number is 116 111. Somewhere else, ask an adult for your local number.",
  sceneLabel:"A sleigh with a sack, a reindeer, Santa, an elf and three little houses",
  gift:t=>`Present: ${t}`, houseFree:n=>`House ${n}, waiting for a present`, houseFull:(n,t)=>`House ${n}, has a present: ${t}`, houseBusy:n=>`House ${n}`,
  toys:{car:"toy car",blocks:"blocks",ball:"ball",toyhouse:"toy house",train:"toy train",drum:"drum",teddy:"teddy bear",rocket:"rocket"}
 }
}[lang];
const HOUSES = 3, TRAY = 4;
const $ = id => document.getElementById(id);
const O = 'stroke="#0B1B3F" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
const TOY = {
 blocks:`<rect x="8" y="52" width="38" height="38" rx="4" fill="#D64545" ${O}/><circle cx="27" cy="71" r="9" fill="#F8F4ED" ${O}/><rect x="54" y="52" width="38" height="38" rx="4" fill="#2563EB" ${O}/><path d="M73 60l10 22H63z" fill="#FDE68A" ${O}/><rect x="31" y="12" width="38" height="38" rx="4" fill="#FBBF24" ${O}/><path d="M50 18l4 9 9 1-7 6 2 9-8-5-8 5 2-9-7-6 9-1z" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2" stroke-linejoin="round"/>`,
 ball:`<circle cx="50" cy="50" r="40" fill="#D64545" ${O}/><path d="M16 38Q50 60 84 38" fill="none" stroke="#F8F4ED" stroke-width="9" stroke-linecap="round"/><path d="M15 64Q50 86 85 64" fill="none" stroke="#FBBF24" stroke-width="7" stroke-linecap="round"/><path d="M30 18q8-4 16-4" fill="none" stroke="#F8F4ED" stroke-width="4" stroke-linecap="round" opacity=".7"/>`,
 car:`<path d="M8 64c0-9 4-13 12-15l11-15c3-4 8-6 14-6h16c6 0 11 3 14 7l9 14c8 1 14 5 14 14v5c0 3-2 5-5 5H13c-3 0-5-2-5-5z" fill="#D64545" ${O}/><path d="M33 48l9-12h17c3 0 6 2 8 5l6 7z" fill="#BFD9FF" ${O}/><circle cx="30" cy="74" r="11" fill="#0B1B3F" ${O}/><circle cx="30" cy="74" r="4" fill="#F8F4ED"/><circle cx="74" cy="74" r="11" fill="#0B1B3F" ${O}/><circle cx="74" cy="74" r="4" fill="#F8F4ED"/><rect x="82" y="58" width="8" height="6" rx="2" fill="#FDE68A"/>`,
 toyhouse:`<rect x="62" y="12" width="12" height="24" fill="#A84A07" ${O}/><path d="M8 48L50 14l42 34z" fill="#D64545" ${O}/><rect x="16" y="48" width="68" height="42" fill="#FFF3D1" ${O}/><rect x="42" y="62" width="16" height="28" fill="#2563EB" ${O}/><rect x="22" y="58" width="14" height="14" rx="2" fill="#BFD9FF" ${O}/><rect x="64" y="58" width="14" height="14" rx="2" fill="#BFD9FF" ${O}/>`,
 train:`<rect x="16" y="14" width="14" height="24" rx="3" fill="#0B1B3F" ${O}/><rect x="8" y="38" width="54" height="32" rx="8" fill="#2563EB" ${O}/><rect x="58" y="26" width="32" height="44" rx="4" fill="#D64545" ${O}/><rect x="65" y="34" width="18" height="14" rx="2" fill="#BFD9FF" ${O}/><circle cx="26" cy="38" r="3" fill="#FDE68A"/><circle cx="24" cy="76" r="10" fill="#FBBF24" ${O}/><circle cx="50" cy="76" r="10" fill="#FBBF24" ${O}/><circle cx="76" cy="76" r="10" fill="#FBBF24" ${O}/>`,
 drum:`<path d="M16 36v36c0 8 15 14 34 14s34-6 34-14V36z" fill="#D64545" ${O}/><path d="M26 44l12 36M50 46v40M74 44L62 80" fill="none" stroke="#FDE68A" stroke-width="4" stroke-linecap="round"/><ellipse cx="50" cy="36" rx="34" ry="12" fill="#F8F4ED" ${O}/><path d="M28 8l24 24M72 6L48 30" stroke="#92400E" stroke-width="6" stroke-linecap="round"/><circle cx="28" cy="8" r="5" fill="#FBBF24" ${O}/><circle cx="72" cy="6" r="5" fill="#FBBF24" ${O}/>`,
 teddy:`<circle cx="26" cy="24" r="10" fill="#C9A06B" ${O}/><circle cx="74" cy="24" r="10" fill="#C9A06B" ${O}/><ellipse cx="50" cy="80" rx="26" ry="18" fill="#C9A06B" ${O}/><ellipse cx="50" cy="82" rx="14" ry="11" fill="#F6DDB8"/><circle cx="50" cy="40" r="24" fill="#C9A06B" ${O}/><ellipse cx="50" cy="48" rx="11" ry="8" fill="#F6DDB8" ${O}/><ellipse cx="50" cy="44" rx="4.500" ry="3" fill="#0B1B3F"/><circle cx="40" cy="34" r="3" fill="#0B1B3F"/><circle cx="60" cy="34" r="3" fill="#0B1B3F"/><path d="M42 64l8 4 8-4v8l-8-4-8 4z" fill="#D64545" ${O}/>`,
 rocket:`<path d="M32 58L14 76l4 8 14-4z" fill="#D64545" ${O}/><path d="M68 58l18 18-4 8-14-4z" fill="#D64545" ${O}/><path d="M42 64h16l-8 26z" fill="#FBBF24" ${O}/><path d="M50 6c14 10 20 28 18 52H32C30 34 36 16 50 6z" fill="#F8F4ED" ${O}/><path d="M50 6c7 4 12 10 15 18H35c3-8 8-14 15-18z" fill="#D64545" ${O}/><circle cx="50" cy="40" r="8" fill="#2563EB" ${O}/>`
};
const TRAP_ART = {
 key:`<circle cx="30" cy="42" r="22" fill="#FBBF24" ${O}/><circle cx="30" cy="42" r="8" fill="#FFF3D1" ${O}/><rect x="46" y="36" width="46" height="12" rx="3" fill="#FBBF24" ${O}/><path d="M76 48v12M86 48v8" fill="none" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><ellipse cx="62" cy="84" rx="22" ry="7" fill="#FDE68A" ${O}/><ellipse cx="62" cy="76" rx="22" ry="7" fill="#FBBF24" ${O}/><ellipse cx="62" cy="68" rx="22" ry="7" fill="#FDE68A" ${O}/>`,
 hush:`<rect x="8" y="26" width="76" height="52" rx="6" fill="#F8F4ED" ${O}/><path d="M8 30l38 26 38-26" fill="none" stroke="#0B1B3F" stroke-width="3" stroke-linejoin="round"/><circle cx="46" cy="58" r="9" fill="#D64545" ${O}/><rect x="60" y="56" width="32" height="30" rx="6" fill="#FBBF24" ${O}/><path d="M66 56v-8a10 10 0 0 1 20 0v8" fill="none" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><circle cx="76" cy="70" r="4" fill="#0B1B3F"/>`,
 house:`<path d="M10 50L50 18l40 32z" fill="#D64545" ${O}/><rect x="18" y="50" width="64" height="40" fill="#F8F4ED" ${O}/><rect x="42" y="64" width="16" height="26" fill="#2563EB" ${O}/><path d="M72 6a12 12 0 0 1 12 12c0 10-12 22-12 22S60 28 60 18A12 12 0 0 1 72 6z" fill="#D64545" ${O}/><circle cx="72" cy="18" r="4.500" fill="#F8F4ED"/>`,
 camera:`<path d="M30 28l6-10h28l6 10" fill="#475569" ${O}/><rect x="8" y="28" width="84" height="56" rx="10" fill="#64748B" ${O}/><circle cx="50" cy="56" r="20" fill="#0B1B3F" ${O}/><circle cx="50" cy="56" r="12" fill="#BFD9FF" ${O}/><circle cx="45" cy="51" r="4" fill="#F8F4ED"/><rect x="72" y="34" width="12" height="8" rx="2" fill="#FDE68A" stroke="#0B1B3F" stroke-width="2"/>`,
 clock:`<circle cx="26" cy="22" r="12" fill="#D64545" ${O}/><circle cx="74" cy="22" r="12" fill="#D64545" ${O}/><circle cx="50" cy="56" r="34" fill="#F8F4ED" ${O}/><path d="M50 56V36M50 56l14 8" fill="none" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><circle cx="50" cy="56" r="4" fill="#D64545"/><path d="M30 88l-6 8M70 88l6 8" stroke="#0B1B3F" stroke-width="5" stroke-linecap="round"/><path d="M88 40l8-6-4 12 8-2" fill="none" stroke="#FBBF24" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>`,
 download:`<rect x="26" y="6" width="48" height="88" rx="10" fill="#0B1B3F" ${O}/><rect x="32" y="16" width="36" height="64" rx="3" fill="#BFD9FF"/><path d="M50 26v30M38 46l12 12 12-12" fill="none" stroke="#2563EB" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><path d="M38 68h24" stroke="#2563EB" stroke-width="6" stroke-linecap="round"/>`,
 sms:`<rect x="48" y="30" width="44" height="64" rx="8" fill="#0B1B3F" ${O}/><rect x="53" y="38" width="34" height="46" rx="3" fill="#BFD9FF"/><path d="M8 8h56a6 6 0 0 1 6 6v26a6 6 0 0 1-6 6H30l-14 12v-12H8a6 6 0 0 1-6-6V14a6 6 0 0 1 6-6z" fill="#FBBF24" ${O}/><circle cx="22" cy="27" r="4" fill="#0B1B3F"/><circle cx="36" cy="27" r="4" fill="#0B1B3F"/><circle cx="50" cy="27" r="4" fill="#0B1B3F"/>`,
 pin:`<rect x="20" y="62" width="8" height="26" fill="#92400E" ${O}/><circle cx="24" cy="50" r="18" fill="#15803D" ${O}/><rect x="76" y="70" width="7" height="20" fill="#92400E" ${O}/><circle cx="80" cy="60" r="15" fill="#16A34A" ${O}/><path d="M50 8a18 18 0 0 1 18 18c0 16-18 36-18 36S32 42 32 26A18 18 0 0 1 50 8z" fill="#D64545" ${O}/><circle cx="50" cy="26" r="6" fill="#F8F4ED"/><path d="M8 92h84" stroke="#0B1B3F" stroke-width="3" stroke-linecap="round"/>`
};
const TR = [
 ["haslo",0,"key",["Hasło za 1000 monet","Hasło znasz tylko ty i rodzice."],["1000 coins for your password","Only you and your parents know your password."]],
 ["sekret",0,"hush",["Tylko nie mów rodzicom!","Gdy ktoś prosi o tajemnicę przed rodzicami, powiedz dorosłemu."],["Don’t tell your parents!","When someone asks you to keep a secret from your parents, tell an adult."]],
 ["adres",0,"house",["Podaj adres, a przyślę","Adresu nie podajemy osobom z internetu."],["Tell me where you live","We don’t share our address with people online."]],
 ["zdjecie",0,"camera",["Wyślij zdjęcie, dostaniesz grę","Zdjęć nie wysyłamy osobom z internetu."],["Send a photo, get a game","We don’t send photos to people online."]],
 ["pospiech",0,"clock",["Kliknij w 5 minut!","Pośpiech i nagroda znikąd to częsta sztuczka."],["Click within 5 minutes!","A rush and a surprise prize are a common trick."]],
 ["apka",0,"download",["Instaluj bez rodziców","Aplikacje instalujemy po zgodzie rodziców."],["Install it, skip your parents","We install apps after our parents agree."]],
 ["kod",0,"sms",["Prześlij kod z SMS-a","Kodów z SMS-ów nikomu nie przesyłamy."],["Send me the text message code","We never pass on codes from text messages."]],
 ["park",0,"pin",["Przyjdź jutro do parku sam","Na spotkanie z kimś z internetu nie idziemy bez rodziców."],["Come to the park alone","We never meet someone from the internet without our parents."]]
].map(([id, , pic, pl, en]) => ({id, pic, title: lang === "pl" ? pl[0] : en[0], why: lang === "pl" ? pl[1] : en[1]}));
const TOYS = Object.keys(TOY);
const art = k => TOY[k] || TRAP_ART[k];
const pic = (k, s = "100%") => `<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true">${art(k)}</svg>`;
const WRAPS = [["#2563EB","#FDE68A"],["#D64545","#F8F4ED"],["#15803D","#FBBF24"],["#FBBF24","#2563EB"]];
const gbox = (k, i, s = "100%") => { const [b, r] = WRAPS[i % WRAPS.length];
  return `<svg viewBox="0 0 100 100" width="${s}" height="${s}" aria-hidden="true"><rect x="8" y="34" width="84" height="58" rx="6" fill="${b}" ${O}/><rect x="4" y="22" width="92" height="16" rx="5" fill="${b}" ${O}/><rect x="43" y="22" width="14" height="70" fill="${r}" stroke="#0B1B3F" stroke-width="2.500"/><path d="M50 22c-6-14-22-14-22-6s14 8 22 6zM50 22c6-14 22-14 22-6s-14 8-22 6z" fill="${r}" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><circle cx="50" cy="66" r="21" fill="#fff" ${O}/><g transform="translate(33 49) scale(.34)">${art(k)}</g></svg>`; };
const SANTA = `<ellipse cx="86" cy="196" rx="62" ry="6" fill="#0B1B3F" opacity=".25"/>
  <rect x="64" y="172" width="18" height="24" rx="6" fill="#5B3A1E" stroke="#0B1B3F" stroke-width="2.500"/><rect x="90" y="172" width="18" height="24" rx="6" fill="#5B3A1E" stroke="#0B1B3F" stroke-width="2.500"/>
  <path d="M52 176c-2-30 2-62 34-62s36 32 34 62z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/>
  <rect x="52" y="146" width="68" height="9" fill="#0B1B3F"/><rect x="79" y="144" width="14" height="13" rx="2" fill="#FBBF24"/><path d="M86 116v60" stroke="#F8F4ED" stroke-width="7"/>
  <path d="M118 138c14-8 28-22 34-36" fill="none" stroke="#D64545" stroke-width="12" stroke-linecap="round"/><circle cx="153" cy="101" r="7" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2"/>
  <circle cx="86" cy="92" r="23" fill="#F6C9A6" stroke="#0B1B3F" stroke-width="2.500"/>
  <path d="M64 96c-4 34 14 40 22 40s26-6 22-40c-6 12-14 14-22 14s-16-2-22-14z" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/>
  <circle cx="78" cy="88" r="2.500" fill="#0B1B3F"/><circle cx="94" cy="88" r="2.500" fill="#0B1B3F"/><circle cx="86" cy="96" r="4" fill="#E8A184"/>
  <path d="M64 82c2-22 14-34 24-34 12 0 22 12 22 34z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/>
  <rect x="62" y="76" width="50" height="11" rx="5.500" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500"/><circle cx="116" cy="62" r="7" fill="#F8F4ED" stroke="#0B1B3F" stroke-width="2.500"/>`;
const ELF = `<ellipse cx="30" cy="97" rx="22" ry="3.500" fill="#0B1B3F" opacity=".25"/><path d="M18 90h12v8H14c-4 0-5-5-2-6z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><path d="M30 90h12l6 2c3 1 2 6-2 6H30z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><path d="M14 90c0-14 2-28 6-34 4-4 16-4 20 0 4 6 6 20 6 34z" fill="#15803D" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><rect x="14" y="74" width="32" height="6" fill="#0B1B3F"/><rect x="26" y="72.500" width="8" height="9" rx="1.500" fill="#FBBF24"/><path d="M14 62c-6 6-8 12-6 16M46 62c6 6 8 12 6 16" fill="none" stroke="#15803D" stroke-width="7" stroke-linecap="round"/><path d="M19 46l-11-7 3 12 9 3zM41 46l11-7-3 12-9 3z" fill="#F6C9A6" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><circle cx="30" cy="48" r="13" fill="#F6C9A6" stroke="#0B1B3F" stroke-width="2.500"/><circle cx="25" cy="47" r="2" fill="#0B1B3F"/><circle cx="35" cy="47" r="2" fill="#0B1B3F"/><path d="M25 54q5 4 10 0" fill="none" stroke="#0B1B3F" stroke-width="2.500" stroke-linecap="round"/><path d="M16 40C18 20 32 8 54 6c-8 6-10 18-6 34z" fill="#15803D" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><rect x="14" y="36" width="34" height="8" rx="4" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500"/><circle cx="54" cy="7" r="4.500" fill="#FBBF24" stroke="#0B1B3F" stroke-width="2"/>`;
const DEER = `<rect x="38" y="86" width="9" height="38" rx="4" fill="#8A5424" stroke="#0B1B3F" stroke-width="2.500"/><rect x="52" y="90" width="9" height="34" rx="4" fill="#A0642D" stroke="#0B1B3F" stroke-width="2.500"/><rect x="82" y="86" width="9" height="38" rx="4" fill="#8A5424" stroke="#0B1B3F" stroke-width="2.500"/><rect x="96" y="90" width="9" height="34" rx="4" fill="#A0642D" stroke="#0B1B3F" stroke-width="2.500"/><path d="M104 70q10-4 12 6" fill="none" stroke="#A0642D" stroke-width="7" stroke-linecap="round"/><ellipse cx="72" cy="76" rx="36" ry="22" fill="#A0642D" stroke="#0B1B3F" stroke-width="2.500"/><path d="M44 56h6l8 40h-6z" fill="#D64545" stroke="#0B1B3F" stroke-width="2.500" stroke-linejoin="round"/><circle cx="54" cy="100" r="4" fill="#FBBF24" stroke="#0B1B3F" stroke-width="2"/><path d="M44 64L26 38" fill="none" stroke="#A0642D" stroke-width="16" stroke-linecap="round"/><g class="hd"><ellipse cx="20" cy="36" rx="14" ry="10" fill="#A0642D" stroke="#0B1B3F" stroke-width="2.500"/><ellipse cx="8" cy="38" rx="5" ry="4" fill="#F6DDB8" stroke="#0B1B3F" stroke-width="2"/><circle cx="6" cy="37" r="2" fill="#0B1B3F"/><circle cx="19" cy="32" r="2.500" fill="#0B1B3F"/><path d="M24 28l4-14M28 14l-8-6M28 14l9-2M34 22l8-6M24 28l12-4" fill="none" stroke="#5B3A1E" stroke-width="3.500" stroke-linecap="round" stroke-linejoin="round"/></g>`;
const SLEIGH = `<path d="M8 128h162c14 0 16-16 8-22" fill="none" stroke="#5B3A1E" stroke-width="6" stroke-linecap="round"/><path d="M48 110v18M128 110v18" stroke="#5B3A1E" stroke-width="6" stroke-linecap="round"/><path d="M18 72h152c8 0 10 6 8 12l-8 24c-2 5-6 6-10 6H48c-8 0-14-4-18-10z" fill="#D64545" stroke="#0B1B3F" stroke-width="3" stroke-linejoin="round"/><path d="M26 86h146" stroke="#FBBF24" stroke-width="5" stroke-linecap="round"/><path d="M52 76C34 50 42 18 90 16c46 2 54 34 36 60z" fill="#C9A06B" stroke="#0B1B3F" stroke-width="3" stroke-linejoin="round"/><path d="M70 24c10-4 30-4 40 0M62 36c18 6 46 6 64 0" fill="none" stroke="#A67C45" stroke-width="3.500" stroke-linecap="round"/><path d="M76 20l8-14 8 8 8-8 8 14z" fill="#C9A06B" stroke="#0B1B3F" stroke-width="3" stroke-linejoin="round"/>`;
const HOUSE = [["#D64545","#2563EB"],["#2563EB","#D64545"],["#FBBF24","#15803D"]];
const house = i => { const [r, d] = HOUSE[i]; return `<svg viewBox="0 0 120 100" aria-hidden="true"><rect x="86" y="6" width="14" height="30" fill="#A84A07" ${O}/><rect x="82" y="0" width="22" height="8" rx="3" fill="#F8F4ED" ${O}/><path d="M6 50L60 8l54 42z" fill="${r}" ${O}/><rect x="14" y="50" width="92" height="48" fill="#FFF3D1" ${O}/><rect x="68" y="58" width="26" height="40" rx="3" fill="${d}" ${O}/><circle cx="88" cy="80" r="2.500" fill="#FBBF24"/><rect x="20" y="58" width="36" height="32" rx="3" fill="#BFD9FF" opacity="0"/><path d="M4 98h112" stroke="#0B1B3F" stroke-width="3" stroke-linecap="round"/></svg>`; };
const STARS = [[24,14],[74,30],[134,12],[196,26],[250,10],[336,18],[348,52],[14,56],[300,46],[110,60]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="#FDE68A"/>`).join("");
const star = `<svg class="st" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2l3 6.500 7 .8-5.200 4.800 1.500 7L12 17.500 5.700 21.100l1.500-7L2 9.300l7-.8z" fill="#FBBF24" stroke="#0B1B3F" stroke-width="1.600" stroke-linejoin="round"/></svg>`;

const root = $("dl"); if (!root) return;
let sound = true, audio = null, left = [], traps = [], got = [null, null, null], first = [], missed = [], items = [], busy = 0;
const reduce = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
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
const later = (fn, ms) => { const id = ++busy; setTimeout(() => { if (id <= busy) fn(); }, ms); };
const anim = (el, frames, opts) => new Promise(ok => {
  if (reduce() || !el.animate) { ok(); return; }
  const a = el.animate(frames, Object.assign({fill: "forwards", easing: "ease-in-out"}, opts)); a.onfinish = () => ok(); a.oncancel = () => ok();
});
function shell(inner) { root.innerHTML = inner; root.scrollTop = 0; }

function menu() {
  shell(`<div class="pane"><div>
    <svg class="art" viewBox="0 0 360 150" aria-hidden="true"><rect width="360" height="150" rx="18" fill="#0B1B3F"/>${STARS}<svg x="70" y="14" width="86" height="116" viewBox="40 40 120 162">${SANTA}</svg><svg x="166" y="52" width="46" height="77" viewBox="0 0 60 100">${ELF}</svg><svg x="232" y="50" width="74" height="74">${gbox("car", 0)}</svg></svg>
    <h1>${T.title}</h1><p>${T.story}</p>
    <div class="how-box">${T.how.map((t, i) => `<div class="how"><span class="n">${i + 1}</span><span>${t}</span></div>`).join("")}</div>
    <button type="button" class="c-btn" id="go">${T.go}</button>
    <p class="small">${T.parents}</p></div></div>`);
  $("go").onclick = () => { tone([523, 784]); play(); };
}

function play() {
  busy++; left = shuffle(TOYS); traps = shuffle(TR); got = [null, null, null]; first = []; missed = []; items = [];
  shell(`<div class="top"><p id="cnt" role="status"></p><button type="button" class="icon-btn" id="snd"></button></div>
    <div class="stage"><div class="sc" id="sc" role="group" aria-label="${T.sceneLabel}">
      <svg class="bg" viewBox="0 0 360 440" preserveAspectRatio="none" aria-hidden="true"><rect width="360" height="440" fill="#0B1B3F"/>${STARS}<circle cx="318" cy="34" r="14" fill="#FDE68A"/><circle cx="324" cy="30" r="12" fill="#0B1B3F"/><path d="M0 205q60-10 120-4t120 0 120 4v235H0z" fill="#F8F4ED"/><rect y="408" width="360" height="32" fill="#E6EEF8"/></svg>
      <div class="el rd"><svg viewBox="0 0 120 130" aria-hidden="true">${DEER}</svg></div>
      <div class="el sl" id="sleigh"><svg viewBox="0 0 200 140" aria-hidden="true">${SLEIGH}</svg></div>
      <div class="grp" id="grp"><div class="el sa" id="santa"><svg viewBox="40 40 120 162" aria-hidden="true">${SANTA}</svg></div><div class="el ef" id="elf"><svg viewBox="0 0 60 100" aria-hidden="true">${ELF}</svg></div></div>
      <div class="tray" id="tray"></div>
      ${[0, 1, 2].map(i => `<button type="button" class="hz h${i}" data-h="${i}" disabled aria-label="${T.houseBusy(i + 1)}">${house(i)}<span class="win"></span></button>`).join("")}
    </div></div>
    <div class="bar"><p id="say" class="say" role="status"></p></div>`);
  const s = $("snd"); const draw = () => { s.setAttribute("aria-label", sound ? T.sOn : T.sOff); s.setAttribute("aria-pressed", String(sound)); s.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9v6h4l5 4V5L8 9z"/>${sound ? '<path d="M16 9a4 4 0 0 1 0 6M18.500 6.500a8 8 0 0 1 0 11"/>' : '<path d="M17 9l5 6M22 9l-5 6"/>'}</svg>`; };
  draw(); s.onclick = () => { sound = !sound; draw(); tone([660]); };
  root.querySelectorAll(".hz").forEach(b => b.onclick = () => deliver(+b.dataset.h));
  count(); round();
}
const say = (t, cls) => { const e = $("say"); if (e) { e.className = "say" + (cls ? " " + cls : ""); e.textContent = t; } };
function count() {
  const n = got.filter(Boolean).length, c = $("cnt"); if (!c) return;
  c.textContent = T.hud(Math.min(n + 1, HOUSES), HOUSES);
  c.insertAdjacentHTML("beforeend", `<span class="dots" aria-hidden="true">${got.map((g, i) => `<i class="${g ? "on" : i === n ? "cur" : ""}"></i>`).join("")}</span>`);
}
const rel = (el, base) => { const a = el.getBoundingClientRect(), b = base.getBoundingClientRect(); return {x: a.left - b.left, y: a.top - b.top, w: a.width, h: a.height}; };

function round() {
  const tray = $("tray"), sc = $("sc"); if (!tray) return;
  const n = got.filter(Boolean).length;
  items = shuffle(left.slice(0, TRAY / 2).map(k => ({k, good: true, title: T.toys[k], why: ""})).concat(traps.slice(n * 2, n * 2 + TRAY / 2).map(t => ({k: t.pic, good: false, title: t.title, why: t.why}))));
  tray.innerHTML = items.map((it, i) => `<button type="button" class="gb" data-i="${i}" disabled aria-label="${T.gift(it.title)}">${gbox(it.k, i)}</button>`).join("");
  say(T.unpack);
  const sl = rel($("sleigh"), sc), tiles = [...tray.querySelectorAll(".gb")];
  let ready = 0;
  const reveal = t => { t.disabled = false; if (++ready === tiles.length) say(T.pickGift); };
  tiles.forEach((t, j) => {
    t.onclick = () => choose(t);
    const r = rel(t, sc), dx = sl.x + sl.w * .45 - r.x - r.w / 2, dy = sl.y + sl.h * .2 - r.y - r.h / 2;
    setTimeout(() => tone([440 + j * 80]), j * 220 + 200);
    anim(t, [{transform: `translate(${dx}px,${dy}px) scale(.2)`, opacity: 0}, {transform: `translate(${dx * .4}px,${dy * .4 - 20}px) scale(.8)`, opacity: 1, offset: .5}, {transform: "none", opacity: 1}], {duration: 520, delay: j * 220, fill: "backwards"}).then(() => reveal(t));
  });
}

function choose(t) {
  const it = items[+t.dataset.i], n = got.filter(Boolean).length;
  if (!it.good) {
    if (first[n] === undefined) { first[n] = false; missed.push(it); }
    t.disabled = true; t.classList.add("bad"); t.setAttribute("aria-label", `${T.gift(it.title)}. ${T.trick}`);
    t.insertAdjacentHTML("beforeend", `<span class="flag" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.200" stroke-linecap="round" stroke-linejoin="round"><path d="M12 4l9 16H3z"/><path d="M12 10v4M12 17h.01"/></svg></span>`);
    say(T.trickSay(it.title.replace(/[.!?]+$/, ""), it.why), "bad"); tone([196, 147], "sawtooth"); return;
  }
  if (first[n] === undefined) first[n] = true;
  const sc = $("sc"), santa = $("santa"), elf = $("elf"), grp = $("grp"), k = it.k, my = ++busy;
  const idx = [...$("tray").children].indexOf(t);
  $("tray").querySelectorAll(".gb").forEach(x => { x.disabled = true; if (x !== t) x.classList.add("dim"); });
  t.classList.add("sel"); tone([523, 659]); say(T.goodSay(it.title), "good"); setTimeout(() => { if (my === busy) say(T.handOver); }, 1100);
  const gift = document.createElement("span"); gift.className = "fly"; gift.innerHTML = gbox(k, idx); grp.appendChild(gift);
  const from = rel(t, sc), sa = rel(santa, sc), ef = rel(elf, sc);
  const hand = {x: sa.x + sa.w * .9, y: sa.y + sa.h * .3};
  gift.style.left = (from.x + from.w / 2 - 20) + "px"; gift.style.top = (from.y + from.h / 2 - 20) + "px";
  t.style.visibility = "hidden";
  const up = {x: hand.x - (from.x + from.w / 2), y: hand.y - (from.y + from.h / 2)};
  const toSanta = anim(gift, [{transform: "scale(1.2)"}, {transform: `translate(${up.x * .5}px,${up.y * .5 - 40}px) scale(1.1)`}, {transform: `translate(${up.x}px,${up.y}px) scale(.8)`}], {duration: 700});
  // the elf walks to Santa and is tucked under his arm
  const tuck = {x: sa.x + sa.w * .12 - (ef.x + ef.w / 2) + ef.w * .1, y: sa.y + sa.h * .62 - (ef.y + ef.h / 2)};
  const toElf = anim(elf, [{transform: "none"}, {transform: `translate(${tuck.x * .5}px,${tuck.y * .5 - 18}px) rotate(-20deg)`}, {transform: `translate(${tuck.x}px,${tuck.y}px) rotate(-78deg)`}], {duration: 800, delay: 250});
  if (reduce()) { gift.style.transform = `translate(${up.x}px,${up.y}px) scale(.8)`; elf.style.transform = `translate(${tuck.x}px,${tuck.y}px) rotate(-78deg)`; }
  Promise.all([toSanta, toElf]).then(() => {
    if (my !== busy) return;
    gift._k = k; grp._gift = gift; grp._k = k; tone([659, 784]);
    say(T.pickHouse);
    root.querySelectorAll(".hz").forEach((b, i) => { if (!got[i]) { b.disabled = false; b.classList.add("open"); b.setAttribute("aria-label", T.houseFree(i + 1)); } });
  });
}

function deliver(i) {
  const grp = $("grp"), sc = $("sc"), k = grp._k, gift = grp._gift; if (!k || got[i]) return;
  const my = ++busy, santa = $("santa"), elf = $("elf");
  root.querySelectorAll(".hz").forEach(b => { b.disabled = true; b.classList.remove("open"); });
  grp._k = null; say(T.jump); tone([392, 523, 659]);
  const b = root.querySelector(`.hz[data-h="${i}"]`), sa = rel(santa, sc), d = rel(b, sc);
  const cx = sa.x + sa.w / 2, cy = sa.y + sa.h / 2, tx = d.x + d.w * .66, ty = d.y + d.h * .78;
  grp.style.transformOrigin = `${cx}px ${cy}px`;
  const dx = tx - cx, dy = ty - cy;
  anim(grp, [{transform: "none", opacity: 1}, {transform: `translate(${dx * .25}px,${dy * .25 - 50}px) scale(.95)`, opacity: 1, offset: .3}, {transform: `translate(${dx * .6}px,${dy * .6 - 70}px) scale(.7)`, opacity: 1, offset: .65}, {transform: `translate(${dx}px,${dy}px) scale(.22)`, opacity: .9}], {duration: 1100}).then(() => {
    if (my !== busy) return;
    got[i] = k; left = left.filter(x => x !== k);
    b.classList.add("lit"); b.querySelector(".win").innerHTML = pic(k); b.setAttribute("aria-label", T.houseFull(i + 1, T.toys[k]));
    tone([523, 659, 784]); say(T.delivered(T.toys[k]), "good"); count();
    grp.getAnimations().forEach(a => a.cancel()); grp.style.opacity = "0"; grp.style.transform = "none";
    [elf, gift].forEach(e => { e.getAnimations().forEach(a => a.cancel()); e.style.transform = ""; });
    gift.remove();
    if (got.every(Boolean)) { later(result, 1100); return; }
    later(() => { grp.style.opacity = ""; anim(grp, [{opacity: 0}, {opacity: 1}], {duration: 350, fill: "none"}); round(); }, 900);
  });
}

function result() {
  tone([523, 659, 784, 1047]);
  const li = k => `<li class="it"><span class="th">${pic(k)}</span><span><strong>${T.toys[k].charAt(0).toUpperCase() + T.toys[k].slice(1)}</strong></span></li>`;
  const bad = it => `<li class="it"><span class="th">${pic(it.k)}</span><span><strong>${it.title}</strong><br><span class="small">${it.why}</span></span></li>`;
  const ok = first.filter(Boolean).length;
  shell(`<div class="pane"><div>
    <svg class="art" viewBox="0 0 360 120" aria-hidden="true"><rect width="360" height="120" rx="18" fill="#0B1B3F"/>${STARS}${got.map((k, i) => `<svg x="${40 + i * 100}" y="30" width="80" height="80" viewBox="0 0 120 100">${house(i).replace(/^<svg[^>]*>|<\/svg>$/g, "")}</svg><svg x="${40 + i * 100 + 25}" y="52" width="30" height="30">${gbox(k, i)}</svg>`).join("")}</svg>
    <h1>${T.resTitle}</h1><p>${T.resText(ok, HOUSES)}</p>
    ${missed.length ? `<p>${T.fixed}</p><div class="box"><h2>${T.missed}</h2><ul>${missed.map(bad).join("")}</ul></div>` : ""}
    <div class="box"><h2>${T.inHouses}</h2><ul>${got.map(li).join("")}</ul></div>
    <div class="talk"><h2>${T.talkTitle}</h2><p><strong>${T.questions[Math.floor(Math.random() * T.questions.length)]}</strong></p></div>
    <p><strong>${T.stop}</strong></p><p class="small">${T.helpline}</p>
    <button type="button" class="c-btn second" id="again">${T.again}</button></div></div>`);
  $("again").onclick = () => play();
}
menu();
})();
