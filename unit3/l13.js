window.DECK = {
  n: "13", title: "Revision", uk: "Повторення",
  gradient: "linear-gradient(160deg,#ffe08a 0%,#e7b4ff 55%,#7a3fb8 100%)",
  letterbox: "#4a2080", poster: "I remember Unit 3!",
  strip: ["strawberry", "pear", "spaghetti", "cabbage", "onion"],
  chips: [["strawberry", "what is it?"], ["pear", "a pear"], ["cheese", "cheese"]],
  next: "l14.html",
  slides: [
    { k: "cover", scene: "scenes/bg_reward" },
    { k: "goals", pattern: "What is it? — a pear. How much is it? — It's nineteen hryvnias.",
      chips: ["strawberry", "pear", "cheese", "grapes"],
      goals: [
        { img: "pear", text: "I can answer: What is it? What number is it?" },
        { img: "cheese", text: "I can say: Do you like …? Yes, I do. / No, I don't." }
      ] },
    { k: "flash", book: "53, вправа 1", title: "Let's play. What is it?", prompt: "What is it?",
      cards: [
        { img: "strawberry", say: "a strawberry" },
        { img: "onion", say: "an onion" },
        { img: "cabbage", say: "cabbage" },
        { img: "spaghetti", say: "spaghetti" },
        { img: "pear", say: "a pear" },
        { img: "peas", say: "peas" }
      ] },
    { k: "pick", book: "53, вправа 1", title: "What number is it?",
      qs: [
        { q: "15", opts: [{ label: "fifteen", ok: true }, { label: "five" }, { label: "fifty" }] },
        { q: "12", opts: [{ label: "twelve", ok: true }, { label: "twenty" }, { label: "two" }] },
        { q: "11", opts: [{ label: "eleven", ok: true }, { label: "seven" }] },
        { q: "20", opts: [{ label: "twenty", ok: true }, { label: "twelve" }] },
        { q: "13", opts: [{ label: "thirteen", ok: true }, { label: "thirty" }] },
        { q: "16", opts: [{ label: "sixteen", ok: true }, { label: "sixty" }] }
      ] },
    { k: "price", book: "53, вправа 1", title: "How much is it?",
      items: [
        { img: "juice", tag: "19", say: "It's nineteen hryvnias." },
        { img: "jam", tag: "18", say: "It's eighteen hryvnias." },
        { img: "water", tag: "14", say: "It's fourteen hryvnias." }
      ] },
    { k: "yesno", book: "53, вправа 1", title: "Do you like …?",
      cards: [
        { img: "grapes", q: "Do you like grapes?", any: true },
        { img: "cheese", q: "Do you like cheese?", any: true },
        { img: "rice", q: "Do you like rice?", any: true },
        { img: "cabbage", q: "Do you like vegetables?", any: true }
      ] },
    { k: "pick", extra: true, title: "What have you got?",
      qs: [
        { q: "What have you got for breakfast?", pics: ["egg"],
          opts: [
            { label: "I've got an egg for breakfast.", ok: true },
            { label: "Yes, I do." }
          ], say: "I've got an egg for breakfast." },
        { q: "What have you got for lunch?", pics: ["soup"],
          opts: [
            { label: "I've got soup and bread for lunch.", ok: true },
            { label: "How much is it?" }
          ], say: "I've got soup and bread for lunch." },
        { q: "What have you got for dinner?", pics: ["chicken"],
          opts: [
            { label: "I've got chicken and rice for dinner.", ok: true },
            { label: "I am seven." }
          ], say: "I've got chicken and rice for dinner." }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "I've got an egg for breakfast.",
        "It's nineteen hryvnias.",
        "Do you like cheese?"
      ] },
    { k: "speed", extra: true, title: "Revision flash", seconds: 45,
      cards: [
        { img: "strawberry", say: "a strawberry" }, { img: "pear", say: "a pear" },
        { img: "spaghetti", say: "spaghetti" }, { img: "cabbage", say: "cabbage" },
        { img: "cheese", say: "cheese" }, { img: "grapes", say: "grapes" },
        { img: "onion", say: "an onion" }, { img: "peas", say: "peas" }
      ] },
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "pear", word: "pear", show: "____" },
        { img: "cheese", word: "cheese", show: "c____e" },
        { img: "grapes", word: "grapes", show: "g____s" },
        { img: "coins", word: "fifteen", show: "f_____n" },
        { img: "water", word: "fourteen", show: "f______n" },
        { img: "pear", before: "What is it? A", after: ".", answer: "pear" }
      ] },
        { k: "check", items: [
      { img: "pear", q: "What is it?", opts: ["a pear", "a peach"], ok: 0 },
      { q: "15", opts: ["fifteen", "five", "fifty"], ok: 0 },
      { img: "juice", q: "How much is the juice?", opts: ["nineteen hryvnias", "nine hryvnias"], ok: 0 },
      { q: "Do you like cheese?", opts: ["Yes, I do.", "Yes, I have."], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I remember Unit 3!", trophy: "crown" }
  ]
};
