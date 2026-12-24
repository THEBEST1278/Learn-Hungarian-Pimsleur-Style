// New sentences for the listening drill (Listen › New sentences): things the learner has never heard,
// built only from words they already know. Not taught anywhere else, not on a review schedule.
// One set per unit, unlocked when that unit's words have been learned. The sentences in a set are close
// to each other on purpose: the wrong answers offered for one are the meanings of the others.
//   [Hungarian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
// node tools/check_course.js checks these too.
(() => {
const S = (unit, ...items) => ({ unit, items: items.map(([th, en]) => [th, null, en]) });
window.SENTENCES = [
  S("greetings", ["Szia! Hogy vagy?", "Hi! How are you?"], ["Péter vagyok.", "I'm Péter."], ["Köszönöm, jól vagyok.", "Thank you, I'm fine."], ["Jó éjszakát, anya!", "Good night, mum."]),
  S("getting-by", ["Beszélek angolul.", "I speak English."], ["Nem beszélek magyarul.", "I don't speak Hungarian."], ["Még egyszer, lassabban, kérem.", "Once more, slower, please."], ["Érti?", "Do you understand?"]),
  S("numbers", ["Húszéves vagyok.", "I'm twenty."], ["Hány? Öt?", "How many? Five?"], ["Három meg négy az hét.", "Three and four is seven."], ["Százegy.", "A hundred and one."]),
  S("money", ["Ez nagyon olcsó.", "This is very cheap."], ["Nincs kártyám.", "I don't have a card."], ["Ötven forint.", "Fifty forints."], ["Mennyibe kerül az?", "How much is that?"]),
  S("want-have-can", ["Nem kérek kávét.", "I don't want coffee."], ["Van ideje?", "Do you have time?"], ["Most mennem kell.", "I have to go now."], ["Szeretem a teát.", "I like tea."]),
  S("question-words", ["Ő hol van?", "Where is he?"], ["Mi az?", "What is that?"], ["Miért megy?", "Why are you going?"], ["Mikor jön?", "When are you coming?"]),
  S("cafe", ["Két kávét kérek.", "Two coffees, please."], ["Hideg a kávé.", "The coffee is cold."], ["Cukrot nem kérek.", "No sugar, please."], ["A tea nagyon jó.", "The tea is very good."]),
  S("food", ["Nem eszem kenyeret.", "I don't eat bread."], ["A hal nagyon jó.", "The fish is very good."], ["Még egy kis kenyeret kérek.", "A little more bread, please."], ["Szeretem az édességet.", "I like sweets."]),
  S("market", ["Mennyibe kerül a paradicsom?", "How much are the tomatoes?"], ["Van pirosban?", "Do you have it in red?"], ["Azt kérem.", "I'll take that one."], ["Holnap nyitva van a bolt?", "Is the shop open tomorrow?"]),
  S("directions", ["A templom közel van.", "The church is nearby."], ["Forduljon jobbra, aztán egyenesen.", "Turn right, then go straight."], ["Az állomás nagyon messze van.", "The station is very far."], ["Nem ott: itt.", "Not there: here."]),
  S("transport", ["Ez a busz Debrecenbe megy?", "Does this bus go to Debrecen?"], ["Mikor jön a vonat?", "When will the train come?"], ["Taxival tíz perc.", "Ten minutes by taxi."], ["Ott álljon meg, kérem.", "Stop there, please."]),
  S("airport", ["Holnap megy a járatom.", "My flight is tomorrow."], ["Egy hétig leszek itt.", "I'll be here a week."], ["Hol van a bőröndöm?", "Where is my suitcase?"], ["Nem munka miatt jöttem.", "I haven't come for work."]),
  S("hotel", ["A szoba nagyon kicsi.", "The room is very small."], ["Hol van a kulcs?", "Where is the key?"], ["Van meleg víz?", "Is there hot water?"], ["Két éjszakára kérek szobát.", "I want a room for two nights."]),
  S("about-you", ["Budapesten lakom.", "I live in Budapest."], ["Ön diák?", "Are you a student?"], ["Nagyon szeretem a magyart.", "I like Hungarian very much."], ["Ön házas?", "Are you married?"]),
  S("family", ["Az apám orvos.", "My dad is a doctor."], ["Nincs nővérem.", "I don't have an elder sister."], ["Ő az öcsém.", "This is my younger brother."], ["Hol van a nagymama?", "Where is grandma?"]),
  S("free-time", ["Minden nap sétálok.", "I go for a walk every day."], ["Tudsz úszni?", "Do you know how to swim?"], ["Nem szeretem a focit.", "I don't like football."], ["Hallgassunk zenét!", "Let's listen to music!"]),
  S("days", ["Ma péntek van.", "Today is Friday."], ["Holnap nem vagyok szabad.", "I'm not free tomorrow."], ["Reggel dolgozom.", "I work in the morning."], ["Holnapután találkozunk.", "See you the day after tomorrow."]),
  S("telling-time", ["Most két óra van.", "It's two o'clock now."], ["A vonat fél ötkor indul.", "The train leaves at half past four."], ["Tíz perc múlva jövök.", "I'm coming in ten minutes."], ["Késő van, menjünk.", "It's late, let's go."]),
  S("weather", ["Tegnap nagyon hideg volt.", "It was very cold yesterday."], ["Ma este esni fog.", "It will rain this evening."], ["Most nem süt a nap.", "The sun isn't shining now."], ["Szeretem az esőt.", "I like the rain."]),
  S("feelings", ["Fáradt vagy?", "Are you tired?"], ["Ma nincs sok dolgom.", "I'm not busy today."], ["Nagyon félek.", "I'm very scared."], ["Anya álmos.", "Mum is sleepy."]),
  S("health", ["Nem fáj a hasam.", "My stomach doesn't hurt."], ["Hol van az orvos?", "Where is the doctor?"], ["Kórházba kell mennem.", "I have to go to the hospital."], ["Ön lázas?", "Do you have a fever?"]),
  S("phone", ["Írja le a telefonszámomat.", "Write down my phone number."], ["Később küldök egy üzenetet.", "I'll send a message later."], ["Nem hallom, mit mond.", "I can't hear what you're saying."], ["Ki az? Péter?", "Who is it? Péter?"]),
  S("city", ["Hol van a templom?", "Where is the church?"], ["Budapest gyönyörű város.", "Budapest is a beautiful city."], ["A piac közel van.", "The market is nearby."], ["Itt nem lehet fényképezni.", "You can't take photos here."]),
  S("faith", ["Anya hisz Istenben.", "Mum believes in God."], ["Holnap karácsony van.", "Tomorrow is Christmas."], ["Ez a templom nagyon szép.", "This church is very beautiful."], ["Templomba megyünk.", "We're going to church."]),
  S("reactions", ["Tényleg? Szuper!", "Really? Super!"], ["Nem úgy van.", "It's not like that."], ["Jaj, mi történt?", "Oh no, what happened?"], ["Talán holnap.", "Maybe tomorrow."]),
  S("home", ["Hol van a konyha?", "Where is the kitchen?"], ["Az ebéd nagyon finom.", "The lunch is delicious."], ["Kicsi a házam.", "My house is small."], ["Kész a kávé!", "The coffee is ready!"]),
  S("problems", ["Nincs meg a táskám.", "My bag is missing."], ["Hívják a rendőrséget!", "Call the police!"], ["Nem működik a telefon.", "The phone isn't working."], ["Itt nincs áram.", "There's no power here."]),
  S("opinions", ["Az nem tetszett.", "I didn't like that."], ["A magyar nem nehéz.", "Hungarian isn't difficult."], ["Nincs igaza.", "You're not right."], ["Ez nagyon fontos.", "This is very important."]),
  S("work", ["Nyolckor kezdek.", "I start at eight."], ["Ma nem dolgozom.", "I'm not working today."], ["Két órakor megbeszélés van.", "There's a meeting at two."], ["A főnököm nagyon kedves.", "My boss is very nice."]),
  S("describing", ["Ez a szoba nagyon nagy.", "This room is very big."], ["Régi az autóm.", "My car is old."], ["Hideg a víz.", "The water is cold."], ["Tiszta a ház.", "The house is clean."]),
  S("past", ["Tegnap a piacra mentem.", "Yesterday I went to the market."], ["Halat ettünk.", "We ate fish."], ["Hol voltál?", "Where were you?"], ["Olvastam egy könyvet.", "I read a book."]),
  S("future", ["Holnap felhívom.", "I'll call tomorrow."], ["Szombaton megyünk.", "We'll go on Saturday."], ["Nem jössz?", "Won't you come?"], ["Jövőre Budapesten leszek.", "Next year I'll be in Budapest."]),
  S("doing-now", ["Mit csinál anya?", "What is mum doing?"], ["Zenét hallgatok.", "I'm listening to music."], ["A gyerekek játszanak.", "The children are playing."], ["Ő alszik.", "He's sleeping."]),
  S("comparing", ["Ez olcsóbb, mint az.", "This is cheaper than that."], ["Budapest nagyobb.", "Budapest is bigger."], ["A bátyám magasabb nálam.", "My elder brother is taller than me."], ["A kettő ugyanaz.", "The two are the same."]),
  S("connectors", ["Fáradt vagyok, de boldog.", "I'm tired, but happy."], ["Esik, ezért otthon vagyok.", "It's raining, so I'm at home."], ["Ha van idő, nézzünk meg egy filmet.", "If there's time, let's see a film."], ["Ők is jönnek.", "They're coming too."]),
  S("story", ["Egy nap egy fiú elment a boltba.", "One day a boy went to the shop."], ["Hirtelen elment az áram.", "Suddenly the power went."], ["Végül minden jó volt.", "In the end everything was fine."], ["Aztán hazajött.", "Then he came home."]),
];
for (const set of window.SENTENCES) for (const it of set.items) it[1] = window.LANG.romanize(it[0]);
})();
