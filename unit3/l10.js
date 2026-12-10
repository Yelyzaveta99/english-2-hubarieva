window.DECK = {
  n: "10", title: "At the Café", uk: "У кафе",
  gradient: "linear-gradient(160deg,#b6f7e2 0%,#3ecfb0 46%,#1f8a9a 100%)",
  letterbox: "#0e5a58", poster: "I can ask the price!",
  strip: ["cola", "ice_cream", "water", "bread", "chocolate"],
  chips: [["cola", "14"], ["ice_cream", "11"], ["chocolate", "13"]],
  next: "l11.html",
  slides: [
    { k: "cover", scene: "scenes/scene_cafe_table" },
    { k: "goals", pattern: "How much is this cola? It is 14 hryvnias.",
      chips: ["cola", "ice_cream", "water", "bread", "chocolate"],
      goals: [
        { img: "cola", text: "I can ask: How much is this cola? It is 14 hryvnias." },
        { img: "cucumber", text: "I can say: I like cucumbers but I don't like cabbage." }
      ] },

    { k: "match", book: "50, вправа 3", title: "Match, ask and answer.",
      model: "How much is this cola? It is 14 hryvnias.",
      left: [
        { id: "1", img: "cola", label: "1 cola" },
        { id: "2", img: "ice_cream", label: "2 ice cream" },
        { id: "3", img: "water", label: "3 water" },
        { id: "4", img: "bread", label: "4 bread" },
        { id: "5", img: "chocolate", label: "5 chocolate" }
      ],
      right: [
        { id: "2", label: "a) 11 hryvnias" },
        { id: "5", label: "b) 13 hryvnias" },
        { id: "4", label: "c) 16 hryvnias" },
        { id: "1", label: "d) 14 hryvnias" },
        { id: "3", label: "e) 19 hryvnias" }
      ] },
    { k: "price", extra: true, title: "How much is it?",
      items: [
        { img: "cola", tag: "14", say: "It is 14 hryvnias." },
        { img: "ice_cream", tag: "11", say: "It is 11 hryvnias." },
        { img: "water", tag: "19", say: "It is 19 hryvnias." },
        { img: "bread", tag: "16", say: "It is 16 hryvnias." },
        { img: "chocolate", tag: "13", say: "It is 13 hryvnias." }
      ] },
    { k: "order", book: "50, вправа 4", title: "Look and say.",
      sentences: ["I like cucumbers but I don't like cabbage."] },
    { k: "pick", extra: true, title: "Number five.",
      qs: [
        { q: "Number five. Cucumbers and cabbage.", pics: ["cucumber", "cabbage"],
          opts: [
            { label: "I like cucumbers but I don't like cabbage.", ok: true },
            { label: "I like cabbage but I don't like cucumbers." }
          ], say: "Number five. I like cucumbers but I don't like cabbage." }
      ] },
    { k: "build", book: "50, вправа 5", title: "Food for my birthday party.",
      tail: " for my birthday party.",
      bank: ["pizza", "cake", "ice_cream", "lemonade", "banana", "cola"], min: 2, max: 3, rounds: 2 },
    { k: "order", book: "50, вправа 6", title: "Breakfast, Lunch, Dinner.",
      sentences: ["I like meat but I don't like rice.", "What do you like to have for dinner?"] },
    { k: "gap", extra: true, title: "How much is this …?",
      items: [
        { img: "cola", before: "How much is this cola? It is", after: "hryvnias.", ok: "14", options: ["14", "11", "19"], say: "It is 14 hryvnias." },
        { img: "chocolate", before: "How much is this chocolate? It is", after: "hryvnias.", ok: "13", options: ["13", "16", "11"], say: "It is 13 hryvnias." }
      ] },
    { k: "mem", extra: true, title: "Price memory",
      pairs: [
        { img: "cola", word: "14 hryvnias" },
        { img: "ice_cream", word: "11 hryvnias" },
        { img: "chocolate", word: "13 hryvnias" },
        { img: "bread", word: "16 hryvnias" }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "cola", say: "cola" }, { img: "ice_cream", say: "ice cream" },
        { img: "water", say: "water" }, { img: "bread", say: "bread" },
        { img: "chocolate", say: "chocolate" }, { img: "cucumber", say: "a cucumber" },
        { img: "cabbage", say: "cabbage" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "cola", word: "cola", show: "____" },
        { img: "bread", word: "bread", show: "b___d" },
        { img: "chocolate", word: "chocolate", show: "c_______e" },
        { img: "water", word: "water", show: "w___r" },
        { img: "cucumber", word: "cucumber", show: "c______r" },
        { img: "cola", before: "It is", after: "hryvnias.", answer: "14" }
      ] },
        { k: "check", items: [
      { img: "cola", q: "How much is this cola?", opts: ["14 hryvnias", "11 hryvnias"], ok: 0 },
      { q: "I like cucumbers but I don't like …", opts: ["cabbage", "cucumbers"], ok: 0 },
      { img: "chocolate", q: "How much is this chocolate?", opts: ["13 hryvnias", "16 hryvnias"], ok: 0 },
      { img: "water", q: "How much is this water?", opts: ["19 hryvnias", "14 hryvnias"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can ask the price!", trophy: "crown" }
  ]
};
