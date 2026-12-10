window.DECK = {
  n: "8", title: "How Much Is It?", uk: "Скільки це коштує?",
  gradient: "linear-gradient(160deg,#e7b4ff 0%,#b15cff 42%,#ff7ab8 100%)",
  letterbox: "#5a2080", poster: "I can say the price!",
  strip: ["pear", "yoghurt", "jam", "milk", "coins"],
  chips: [["pear", "thirteen"], ["yoghurt", "14"], ["jam", "18"]],
  next: "l9.html",
  slides: [
    { k: "cover", scene: "scenes/scene_shop" },
    { k: "goals", pattern: "How much is it? — It's fourteen hryvnias.",
      chips: ["pear", "yoghurt", "jam", "milk", "coins"],
      goals: [
        { img: "coins", text: "I can say the numbers eleven to twenty." },
        { img: "yoghurt", text: "I can ask: How much is it? It's … hryvnias." }
      ] },
    { k: "pick", warm: true, title: "What number is it?",
      qs: [
        { q: "11", opts: [{ label: "eleven", ok: true }, { label: "seven" }, { label: "twelve" }] },
        { q: "12", opts: [{ label: "twelve", ok: true }, { label: "twenty" }, { label: "two" }] },
        { q: "13", opts: [{ label: "thirteen", ok: true }, { label: "thirty" }, { label: "three" }] },
        { q: "14", opts: [{ label: "fourteen", ok: true }, { label: "forty" }, { label: "four" }] },
        { q: "15", opts: [{ label: "fifteen", ok: true }, { label: "five" }, { label: "fifty" }] },
        { q: "20", opts: [{ label: "twenty", ok: true }, { label: "twelve" }, { label: "two" }] }
      ] },
    { k: "role", book: "48, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p48_L8_ex1.mp3", label: "Unit 3 · Lesson 8 · Exercise 1" },
      lines: [
        { text: "11 eleven. 12 twelve. 13 thirteen. 14 fourteen. 15 fifteen." },
        { text: "16 sixteen. 17 seventeen. 18 eighteen. 19 nineteen. 20 twenty." }
      ] },
    { k: "pick", book: "48, вправа 2", title: "Listen and point.",
      audio: { file: "u3_p48_L8_ex2.mp3", label: "Unit 3 · Lesson 8 · Exercise 2" },
      qs: [
        { q: "How much is this yoghurt?", pics: ["yoghurt"], opts: [{ label: "13 hrn" }, { label: "14 hrn", ok: true }], say: "It's fourteen hryvnias." },
        { q: "How much is this jam?", pics: ["jam"], opts: [{ label: "18 hrn", ok: true }, { label: "16 hrn" }], say: "It's eighteen hryvnias." },
        { q: "How much is this milk?", pics: ["milk"], opts: [{ label: "19 hrn" }, { label: "17 hrn", ok: true }], say: "It's seventeen hryvnias." }
      ] },
    { k: "price", book: "48, вправа 3", title: "Look, count and say.",
      items: [
        { img: "pear", tag: "13", say: "I have got thirteen pears." }
      ] },
    { k: "match", book: "48, вправа 4", title: "Read, count and match.",
      left: [
        { id: "1", label: "1) seven + five =" },
        { id: "2", label: "2) six + nine =" },
        { id: "3", label: "3) eight + three =" },
        { id: "4", label: "4) thirteen + four =" }
      ],
      right: [
        { id: "3", label: "a) eleven" },
        { id: "1", label: "b) twelve" },
        { id: "2", label: "c) fifteen" },
        { id: "4", label: "d) seventeen" }
      ] },
    { k: "pick", book: "48, вправа 5", title: "Crazy Numbers.",
      qs: [
        { q: "16", opts: [{ label: "sixteen", ok: true }, { label: "sixty" }, { label: "six" }] },
        { q: "17", opts: [{ label: "seventeen", ok: true }, { label: "seventy" }] },
        { q: "18", opts: [{ label: "eighteen", ok: true }, { label: "eighty" }] },
        { q: "19", opts: [{ label: "nineteen", ok: true }, { label: "ninety" }] }
      ] },
    { k: "price", extra: true, title: "How much is it?",
      items: [
        { img: "yoghurt", tag: "14", say: "It's fourteen hryvnias." },
        { img: "jam", tag: "18", say: "It's eighteen hryvnias." },
        { img: "milk", tag: "17", say: "It's seventeen hryvnias." },
        { img: "pear", tag: "13", say: "It's thirteen hryvnias." }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: ["How much is it?", "It's fourteen hryvnias.", "I have got thirteen pears."] },
    { k: "gap", extra: true, title: "The number word.",
      items: [
        { img: "coins", before: "7 + 5 =", after: "", ok: "twelve", options: ["twelve", "eleven", "twenty"], say: "twelve" },
        { img: "coins", before: "6 + 9 =", after: "", ok: "fifteen", options: ["fifteen", "fourteen", "sixteen"], say: "fifteen" },
        { img: "coins", before: "13 + 4 =", after: "", ok: "seventeen", options: ["seventeen", "fourteen", "thirteen"], say: "seventeen" }
      ] },
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "pear", word: "thirteen", show: "t______n" },
        { img: "coins", word: "twenty", show: "t____y" },
        { img: "jam", word: "eighteen", show: "e______n" },
        { img: "milk", word: "fourteen", show: "f______n" },
        { img: "yoghurt", word: "fifteen", show: "f_____n" },
        { img: "coins", before: "It's", after: "hryvnias.", answer: "fourteen" }
      ] },
        { k: "check", items: [
      { q: "14", opts: ["fourteen", "forty", "four"], ok: 0 },
      { img: "yoghurt", q: "How much is this yoghurt?", opts: ["14 hrn", "13 hrn"], ok: 0 },
      { q: "eight + three =", opts: ["eleven", "twelve"], ok: 0 },
      { img: "jam", q: "How much is this jam?", opts: ["18 hrn", "16 hrn"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can say the price!", trophy: "coins" }
  ]
};
