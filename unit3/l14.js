window.DECK = {
  n: "14", title: "Revision", uk: "Повторення",
  gradient: "linear-gradient(160deg,#ffe7a0 0%,#ff9a62 40%,#7a3fb8 100%)",
  letterbox: "#5a2860", poster: "Unit 3 is done!",
  strip: ["cheese_sandwich", "spaghetti", "chicken", "cake", "carrot"],
  chips: [["cheese_sandwich", "breakfast"], ["spaghetti", "dinner"], ["cake", "C food"]],
  next: "index.html",
  slides: [
    { k: "cover", scene: "scenes/scene_party" },
    { k: "goals", pattern: "I've got … for breakfast. I've got … for lunch. I've got … for dinner.",
      chips: ["cheese_sandwich", "soup", "chicken", "cake", "carrot"],
      goals: [
        { img: "cheese_sandwich", text: "I can say what I have for breakfast, lunch and dinner." },
        { img: "cake", text: "I can name C food: carrot, cheese, chicken and cake." }
      ] },
    { k: "multi", book: "54, вправа 3", title: "Listen and match. One picture is extra.",
      audio: { file: "u3_p54_L13_15_ex3.mp3", label: "Unit 3 · Lesson 13–15 · Exercise 3" },
      q: "Tick the pictures you hear. One picture is extra.",
      say: "A cheese sandwich and a cup of tea. Spaghetti, chicken and a tomato.",
      opts: [
        { img: "cheese_sandwich", label: "a cheese sandwich and tea", ok: true },
        { img: "spaghetti", label: "spaghetti, chicken and a tomato", ok: true },
        { img: "banana", label: "a banana, yoghurt and biscuits" }
      ] },
    { k: "build", book: "54, вправа 2", title: "What have you got? Draw and say.",
      tail: " for dinner.",
      bank: ["egg", "cheese_sandwich", "soup", "chicken", "rice", "spaghetti", "tea", "biscuits"],
      min: 2, max: 3, rounds: 3 },
    { k: "flash", book: "54, вправа 2", title: "Say your menu.", prompt: "Say the sentence.",
      cards: [
        { img: "egg", say: "I've got an egg for breakfast." },
        { img: "soup", say: "I've got soup for lunch." },
        { img: "chicken", say: "I've got chicken and rice for dinner." }
      ] },
    { k: "multi", book: "54, вправа 4", title: "I Like C Food.",
      q: "Tap the food that starts with C.",
      say: "cucumber, cabbage, carrot, cheese, chicken, cake",
      opts: [
        { img: "cucumber", label: "cucumber", ok: true },
        { img: "cabbage", label: "cabbage", ok: true },
        { img: "carrot", label: "carrot", ok: true },
        { img: "cheese", label: "cheese", ok: true },
        { img: "chicken", label: "chicken", ok: true },
        { img: "cake", label: "cake", ok: true },
        { img: "banana", label: "banana" },
        { img: "rice", label: "rice" },
        { img: "soup", label: "soup" }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "I've got an egg for breakfast.",
        "I've got soup for lunch.",
        "I've got chicken for dinner."
      ] },
    { k: "yesno", extra: true, title: "Do you like C food?",
      cards: [
        { img: "carrot", q: "Do you like carrots?", any: true },
        { img: "cheese", q: "Do you like cheese?", any: true },
        { img: "chicken", q: "Do you like chicken?", any: true },
        { img: "cake", q: "Do you like cake?", any: true }
      ] },
    { k: "mem", extra: true, title: "Unit memory",
      pairs: [
        { img: "cheese_sandwich", word: "breakfast" },
        { img: "soup", word: "lunch" },
        { img: "spaghetti", word: "dinner" },
        { img: "cake", word: "a cake" },
        { img: "carrot", word: "a carrot" },
        { img: "water", word: "water" }
      ] },
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "carrot", word: "carrot", show: "c____t" },
        { img: "cheese", word: "cheese", show: "c____e" },
        { img: "chicken", word: "chicken", show: "c_____n" },
        { img: "cake", word: "cake", show: "____" },
        { img: "soup", word: "soup", show: "____" },
        { img: "egg", before: "I've got an egg for", after: ".", answer: "breakfast" }
      ] },
        { k: "check", items: [
      { img: "cheese_sandwich", q: "A cheese sandwich is for …", opts: ["breakfast", "dinner"], ok: 0 },
      { img: "cake", q: "Which starts with C?", opts: ["cake", "banana"], ok: 0 },
      { img: "soup", q: "I've got soup for …", opts: ["lunch", "breakfast"], ok: 0 },
      { img: "spaghetti", q: "Spaghetti is for …", opts: ["dinner", "breakfast"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "Unit 3 is done!", trophy: "crown" }
  ]
};
