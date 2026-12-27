// Short texts to read (Letters › Read › Short texts): signs, messages and a story, from words of the course.
// after: the unit that has most of its words. voice: who reads it ('male', 'female'; null: the learner's own voice).
//   lines: [Hungarian, pronunciation guide, meaning]   (guide: null, from app/lang.js at the end of this file)
//   questions: [question, right answer, wrong, wrong]; a number stands for that line of the text (0: the first)
window.TEXTS = [
  { key: "signs", level: "A1", after: "directions", voice: null, title: "Signs in town", kind: "Signs", lines: [
    ["nyitva", null, "Open"],
    ["ma zárva", null, "Closed today"],
    ["kijárat", null, "Exit"],
    ["mosdó", null, "Toilet"],
    ["gyógyszertár", null, "Pharmacy"],
  ], questions: [
    ["Which sign shows the way out?", 2, 0, 4],
    ["You have a headache. Which sign do you look for?", 4, 3, 2],
    ["Which one tells you to come back tomorrow?", 1, 0, 3],
  ] },
  { key: "hello-note", level: "A1", after: "about-you", voice: "female", title: "Eszter introduces herself", kind: "An introduction", lines: [
    ["jó napot kívánok! Eszter vagyok.", null, "Hello! My name is Eszter."],
    ["Budapesten lakom.", null, "I live in Budapest."],
    ["harmincéves vagyok, és tanár vagyok.", null, "I'm thirty, and I'm a teacher."],
    ["házas vagyok, és két gyerekem van.", null, "I'm married and I have two children."],
    ["szeretem a zenét.", null, "I like music."],
  ], questions: [
    ["How old is Eszter?", "Thirty", "Twenty", "Fifty"],
    ["What is her job?", "She's a teacher", "She's a doctor", "She's a student"],
    ["How many children does she have?", "Two", "One", "Three"],
  ] },
  { key: "late-friend", level: "A1", after: "telling-time", voice: "male", title: "A friend who's late", kind: "A message", lines: [
    ["szia! bocsánat, elkéstem.", null, "Hi! Sorry, I'm late."],
    ["nagyon esik az eső.", null, "It's raining a lot."],
    ["a buszon vagyok.", null, "I'm on the bus."],
    ["tíz perc múlva a kávézóban vagyok.", null, "I'll be at the café in ten minutes."],
    ["nagyon éhes vagyok! viszlát!", null, "I'm very hungry! See you soon!"],
  ], questions: [
    ["What's the weather like?", "It's raining", "It's sunny", "It's snowing"],
    ["How is your friend coming?", "By bus", "By train", "On foot"],
    ["Where are you meeting?", "At the café", "At the station", "At the hotel"],
  ] },
  { key: "shopping-list", level: "A1", after: "market", voice: "female", title: "A shopping list", kind: "A note", lines: [
    ["menj a piacra, légy szíves.", null, "Please go to the market."],
    ["kenyérre, tejre és tojásra van szükségünk.", null, "We need bread, milk and eggs."],
    ["és egy kiló paradicsomra.", null, "And a kilo of tomatoes."],
    ["ne vegyél halat: túl drága.", null, "Don't buy fish: it's too expensive."],
    ["köszönöm! este találkozunk.", null, "Thank you! See you this evening."],
  ], questions: [
    ["How many tomatoes should you buy?", "One kilo", "Half a kilo", "Two kilos"],
    ["What should you not buy?", "Fish", "Eggs", "Bread"],
    ["When will you see each other?", "This evening", "Tomorrow", "On Sunday"],
  ] },
  { key: "trip-message", level: "A2", after: "past", voice: "female", title: "A message from Szeged", kind: "A message", lines: [
    ["szia! most Szegeden vagyok.", null, "Hi! I'm in Szeged now."],
    ["először vagyok itt, és nagyon szép.", null, "This is my first time here, and it's very beautiful."],
    ["tegnap a múzeumba mentem.", null, "Yesterday I went to the museum."],
    ["az étel nagyon finom, és olcsó.", null, "The food is very good, and it's cheap."],
    ["holnap esni fog, ezért a szállodában maradok.", null, "Tomorrow it will rain, so I'm staying at the hotel."],
    ["hiányzol!", null, "I miss you!"],
  ], questions: [
    ["What did your friend do yesterday?", "Went to the museum", "Went to the market", "Went to the beach"],
    ["How is the food?", "Good and cheap", "Good but expensive", "Not very good"],
    ["Why stay at the hotel tomorrow?", "It will rain", "It will be too hot", "The museum is closed"],
  ] },
  { key: "get-well", level: "A2", after: "health", voice: "female", title: "A message from Grandma", kind: "A message", lines: [
    ["szia, drágám! hogy vagy ma?", null, "Hello, my dear! How are you today?"],
    ["anya azt mondja, hogy lázas vagy.", null, "Your mum says you have a fever."],
    ["igyál teát, és aludj sokat.", null, "Drink tea and sleep a lot."],
    ["ne menj holnap dolgozni.", null, "Don't go to work tomorrow."],
    ["imádkozom érted.", null, "I'm praying for you."],
    ["jobbulást! Isten áldjon!", null, "Get well soon. God bless you!"],
  ], questions: [
    ["What does Mum say?", "You have a fever", "You have a headache", "You're late"],
    ["What should you drink?", "Tea", "Coffee", "Milk"],
    ["What shouldn't you do tomorrow?", "Go to work", "Sleep a lot", "Drink tea"],
  ] },
  { key: "lost-wallet", level: "A2", after: "story", voice: null, title: "The lost wallet", kind: "A story", lines: [
    ["egy nap Anna elment a piacra.", null, "One day Anna went to the market."],
    ["hirtelen azt mondta: \"hol van a pénztárcám?\"", null, "Suddenly she said: “Where is my wallet?”"],
    ["nagyon aggódott.", null, "She was very worried."],
    ["egy férfi azt mondta: \"ez az Ön pénztárcája?\"", null, "A man said: “Is this your wallet?”"],
    ["\"igen! köszönöm!\" mondta Anna.", null, "“Yes! Thank you!” said Anna."],
    ["végül boldog volt. \"hála Istennek!\"", null, "In the end she was happy. “Thank God!”"],
  ], questions: [
    ["Where did Anna go?", "To the market", "To the bank", "To the hotel"],
    ["What was missing?", "Her wallet", "Her phone", "Her key"],
    ["Who had it?", "A man", "A friend", "Her husband"],
  ] },
];
for (const t of window.TEXTS) for (const l of t.lines) if (!l[1]) l[1] = window.LANG.romanize(l[0]);
