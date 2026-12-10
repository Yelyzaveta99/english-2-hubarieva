window.DECK = {
  n: "1",
  title: "My Breakfast",
  uk: "Мій сніданок",
  gradient: "linear-gradient(160deg,#ffd86b 0%,#ffb347 42%,#ff9a62 100%)",
  letterbox: "#e07a32",
  poster: "I can talk about my breakfast!",
  strip: ["egg", "sausage", "cheese_sandwich", "tea", "milk"],
  chips: [["egg", "an egg"], ["cheese_sandwich", "a sandwich"], ["milk", "milk"]],
  next: "l2.html",
  slides: [
    { k: "cover", scene: "scenes/scene_breakfast" },
    { k: "goals", pattern: "I have got … for breakfast.",
      chips: ["egg", "sausage", "cheese", "bread", "tea", "milk"],
      goals: [
        { img: "egg", text: "I can name breakfast food: egg, sausage, cheese, bread, tea and milk." },
        { img: "cheese_sandwich", text: "I can say: I have got … for breakfast." }
      ] },

    { k: "role", book: "37, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p37_L1_ex1.mp3", label: "Unit 3 · Lesson 1 · Exercise 1" },
      lines: [
        { left: "characters/breakfast_kid1", text: "It's my breakfast. It's tasty!" },
        { left: "characters/breakfast_kid2", text: "I have got an egg, a sausage and a cup of tea for breakfast. It's tasty!" },
        { left: "characters/breakfast_kid3", right: "characters/breakfast_kid4", text: "I have got a cheese sandwich and a glass of milk for breakfast. It's tasty!" }
      ] },
    { k: "pick", book: "37, вправа 2", title: "Listen and point.",
      audio: { file: "u3_p37_L1_ex2.mp3", label: "Unit 3 · Lesson 1 · Exercise 2" },
      qs: [
        { q: "What has Polly got for breakfast?", pics: ["characters/polly_table"],
          opts: [
            { imgs: ["sausage_sandwich", "milk"], label: "a sausage sandwich and a glass of milk", ok: true },
            { imgs: ["egg", "cheese_sandwich", "tea"], label: "an egg, a cheese sandwich and a cup of tea" }
          ],
          say: "Polly has got a sausage sandwich and a glass of milk for breakfast." },
        { q: "What has Rolly got for breakfast?", pics: ["characters/rolly_table"],
          opts: [
            { imgs: ["sausage_sandwich", "milk"], label: "a sausage sandwich and a glass of milk" },
            { imgs: ["egg", "cheese_sandwich", "tea"], label: "an egg, a cheese sandwich and a cup of tea", ok: true }
          ],
          say: "Rolly has got an egg, a cheese sandwich and a cup of tea for breakfast." }
      ] },
    { k: "match", book: "37, вправа 3", title: "Look, match and say.",
      model: "Mary has got a sausage sandwich for breakfast.",
      left: [
        { id: "1", img: "characters/breakfast_kid1", label: "1" },
        { id: "2", img: "characters/breakfast_kid2", label: "2" },
        { id: "3", img: "characters/breakfast_kid3", label: "3" },
        { id: "4", img: "characters/breakfast_kid4", label: "4" }
      ],
      right: [
        { id: "1", img: "cheese", label: "cheese" },
        { id: "2", img: "egg", label: "an egg" },
        { id: "3", img: "sausage", label: "a sausage" },
        { id: "4", img: "sausage_sandwich", label: "a sausage sandwich" }
      ] },
    { k: "flash", extra: true, title: "I have got … for breakfast.", prompt: "Say the sentence.",
      cards: [
        { img: "cheese", say: "I have got cheese for breakfast." },
        { img: "sausage", say: "I have got a sausage for breakfast." },
        { img: "bread", say: "I have got bread for breakfast." },
        { img: "cheese_sandwich", say: "I have got a cheese sandwich for breakfast." },
        { img: "sausage_sandwich", say: "I have got a sausage sandwich for breakfast." },
        { img: "tea", say: "I have got a cup of tea for breakfast." },
        { img: "milk", say: "I have got a glass of milk for breakfast." },
        { img: "biscuits", say: "I have got biscuits for breakfast." }
      ] },
    { k: "build", extra: true, title: "My breakfast", scene: "scenes/scene_breakfast",
      bank: ["egg", "sausage", "cheese", "cheese_sandwich", "sausage_sandwich", "bread", "tea", "milk", "biscuits"],
      tail: " for breakfast. It's tasty!", min: 2, max: 3, rounds: 3 },
    { k: "phonics", book: "38, вправа 4a", title: "Let's read.",
      blocks: [
        { sound: "ch", words: "cheese, chair, teacher, sandwich, lunch", pics: ["cheese", "chair", "cheese_sandwich"],
          lines: ["I have got a cheese sandwich.", "My teacher has got a cheese sandwich for lunch."] },
        { sound: "g", words: "glass, go, get, egg, big, dog", pics: ["glass", "egg", "dog"],
          lines: ["He has got an egg and a glass of milk for lunch."] }
      ] },
    { k: "match", book: "38, вправа 4b", title: "Read and point.",
      left: [
        { id: "1", label: "1. I have got an egg and a glass of milk for breakfast." },
        { id: "2", label: "2. She has got a cheese sandwich and a cup of tea for breakfast." },
        { id: "3", label: "3. You've got a sausage and a cup of tea for breakfast." },
        { id: "4", label: "4. He's got a sausage sandwich and a glass of milk for breakfast." }
      ],
      right: [
        { id: "1", img: "egg", label: "an egg and milk" },
        { id: "2", img: "cheese_sandwich", label: "a cheese sandwich and tea" },
        { id: "3", img: "sausage", label: "a sausage and tea" },
        { id: "4", img: "sausage_sandwich", label: "a sausage sandwich and milk" }
      ] },
    { k: "gap", extra: true, title: "a / an / cup / glass",
      items: [
        { img: "egg", before: "", after: "egg", ok: "an", options: ["a", "an", "cup"], say: "an egg" },
        { img: "sausage", before: "", after: "sausage", ok: "a", options: ["a", "an"], say: "a sausage" },
        { img: "cheese_sandwich", before: "", after: "cheese sandwich", ok: "a", options: ["a", "an"], say: "a cheese sandwich" },
        { img: "tea", before: "a", after: "of tea", ok: "cup", options: ["cup", "glass"], say: "a cup of tea" },
        { img: "milk", before: "a", after: "of milk", ok: "glass", options: ["cup", "glass"], say: "a glass of milk" },
        { img: "orange", before: "", after: "orange", ok: "an", options: ["a", "an"], say: "an orange" }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "I have got a cheese sandwich for breakfast.",
        "She has got an egg and a glass of milk for breakfast.",
        "He has got a sausage sandwich and a cup of tea.",
        "It's my breakfast. It's tasty!"
      ] },
    { k: "match", book: "38, вправа 5", title: "Let's play. Dominoes.",
      model: "Read the word!",
      left: [
        { id: "sand", label: "sand" }, { id: "break", label: "break" },
        { id: "sau", label: "sau" }, { id: "chee", label: "chee" }
      ],
      right: [
        { id: "sand", img: "cheese_sandwich", label: "wich" },
        { id: "break", img: "bread", label: "fast" },
        { id: "sau", img: "sausage", label: "sage" },
        { id: "chee", img: "cheese", label: "se" }
      ] },
    { k: "mem", extra: true, title: "Memory",
      pairs: [
        { img: "egg", word: "an egg" }, { img: "cheese", word: "cheese" },
        { img: "sausage", word: "a sausage" }, { img: "bread", word: "bread" },
        { img: "tea", word: "tea" }, { img: "milk", word: "milk" }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "egg", say: "an egg" }, { img: "cheese", say: "cheese" },
        { img: "sausage", say: "a sausage" }, { img: "bread", say: "bread" },
        { img: "cheese_sandwich", say: "a cheese sandwich" },
        { img: "sausage_sandwich", say: "a sausage sandwich" },
        { img: "tea", say: "a cup of tea" }, { img: "milk", say: "a glass of milk" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "bread", word: "bread", show: "b___d" },
        { img: "cheese", word: "cheese", show: "c____e" },
        { img: "egg", word: "egg", show: "___" },
        { img: "milk", word: "milk", show: "m__k" },
        { img: "tea", word: "tea", show: "___" },
        { img: "sausage", word: "sausage", show: "s_____e" }
      ] },
        { k: "check", items: [
      { img: "cheese", q: "What is it?", opts: ["cheese", "bread", "milk"], ok: 0 },
      { img: "tea", q: "I have got a cup of …", opts: ["tea", "milk", "egg"], ok: 0 },
      { q: "She ___ got a sandwich.", opts: ["has", "have"], ok: 0 },
      { q: "I have got bread ___ breakfast.", opts: ["for", "to", "at"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can talk about my breakfast!", trophy: "trophy" }
  ]
};
