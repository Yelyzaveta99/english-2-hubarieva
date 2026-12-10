window.DECK = {
  n: "4",
  title: "What's in Your Lunchbox?",
  uk: "Що у твоєму ланч-боксі?",
  gradient: "linear-gradient(160deg,#9fd4ff 0%,#4aa3ff 42%,#3a3ad0 100%)",
  letterbox: "#1a2a88",
  poster: "I can talk about my lunchbox!",
  strip: ["water", "yoghurt", "biscuits", "cheese_sandwich", "pear"],
  chips: [["water", "water"], ["yoghurt", "yoghurt"], ["biscuits", "biscuits"]],
  next: "l5.html",
  slides: [
    { k: "cover", scene: "scenes/bg_pattern" },
    { k: "goals", pattern: "What's in your lunchbox? — I have got water and biscuits.",
      chips: ["water", "biscuits", "yoghurt", "juice", "cheese_sandwich"],
      goals: [
        { img: "lunchbox_full", text: "I can name lunchbox food: water, biscuits, yoghurt, juice and a sandwich." },
        { img: "yoghurt", text: "I can ask: Do you like …? Have you got …?" }
      ] },

    { k: "role", book: "42, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p42_L4_ex1.mp3", label: "Unit 3 · Lesson 4 · Exercise 1" },
      lines: [
        { who: "Jill", left: "characters/bill_jill_1", text: "What's in your lunchbox, Bill?" },
        { who: "Bill", right: "characters/bill_jill_1", text: "I have got water and biscuits." },
        { who: "Bill", right: "characters/bill_jill_1", text: "Oh no! I have got yoghurt. I don't like yoghurt." },
        { who: "Bill", right: "characters/bill_jill_2", text: "Do you like yoghurt, Jill?" },
        { who: "Jill", left: "characters/bill_jill_2", text: "Yes, I do. I like yoghurt. And I have got a sandwich, juice and nuts." },
        { who: "Jill", left: "characters/bill_jill_2", text: "I don't like nuts." },
        { who: "Jill", left: "characters/bill_jill_2", text: "Do you like nuts, Bill?" },
        { who: "Bill", right: "characters/bill_jill_2", text: "Yes, I do. I like nuts." },
        { who: "Bill", right: "characters/bill_jill_2", text: "You can take my yoghurt, Jill." },
        { who: "Jill", left: "characters/bill_jill_2", text: "Thank you." },
        { who: "Jill", left: "characters/bill_jill_2", text: "And you can take my nuts." },
        { who: "Bill", right: "characters/bill_jill_2", text: "It's tasty." }
      ] },
    { k: "multi", book: "42, вправа 2", title: "Listen and point.",
      audio: { file: "u3_p42_L4_ex2.mp3", label: "Unit 3 · Lesson 4 · Exercise 2" },
      q: "What's in your lunchbox now, Olenka?",
      say: "I have got a pear, a cheese sandwich, biscuits and water.",
      opts: [
        { img: "cheese_sandwich", label: "a cheese sandwich", ok: true },
        { img: "pear", label: "a pear", ok: true },
        { img: "biscuits", label: "biscuits", ok: true },
        { img: "water", label: "water", ok: true },
        { img: "carrot", label: "a carrot" },
        { img: "juice", label: "juice" },
        { img: "nuts", label: "nuts" }
      ] },
    { k: "yesno", book: "42, вправа 3", title: "Look, ask and answer.",
      cards: [
        { img: "yoghurt", q: "Do you like yoghurt?", any: true },
        { img: "biscuits", q: "Do you like biscuits?", any: true },
        { img: "nuts", q: "Do you like nuts?", any: true },
        { img: "chocolate", q: "Do you like chocolate?", any: true },
        { img: "juice", q: "Do you like juice?", any: true },
        { img: "water", q: "Do you like water?", any: true }
      ] },
    { k: "phonics", book: "42, вправа 4", title: "Let's read.",
      blocks: [
        { sound: "w", words: "water, want, window, sandwich", pics: ["water", "window", "cheese_sandwich"],
          lines: [
            "I have got a cheese sandwich and water.",
            "Have you got a sandwich for lunch? — Yes, I have.",
            "What's in your lunchbox? — A sausage, a sandwich and water."
          ] }
      ] },
    { k: "guess", book: "42, вправа 5", title: "What's in Your Lunchbox?",
      secret: ["biscuits", "water", "cheese_sandwich"],
      choices: [
        { id: "yoghurt", img: "yoghurt", label: "yoghurt", ask: "yoghurt" },
        { id: "biscuits", img: "biscuits", label: "biscuits", ask: "biscuits" },
        { id: "chocolate", img: "chocolate", label: "chocolate", ask: "chocolate" },
        { id: "water", img: "water", label: "water", ask: "water" },
        { id: "nuts", img: "nuts", label: "nuts", ask: "nuts" },
        { id: "cheese_sandwich", img: "cheese_sandwich", label: "a sandwich", ask: "a sandwich" },
        { id: "juice", img: "juice", label: "juice", ask: "juice" }
      ] },
    { k: "build", extra: true, title: "My lunchbox",
      bank: ["cheese_sandwich", "juice", "pear", "nuts", "water", "biscuits", "yoghurt", "chocolate"],
      tail: " in my lunchbox.", min: 2, max: 4, rounds: 2 },
    { k: "yesno", extra: true, title: "Do you like …?",
      cards: [
        { img: "yoghurt", q: "Do you like yoghurt?", any: true },
        { img: "biscuits", q: "Do you like biscuits?", any: true },
        { img: "nuts", q: "Do you like nuts?", any: true },
        { img: "chocolate", q: "Do you like chocolate?", any: true },
        { img: "juice", q: "Do you like juice?", any: true },
        { img: "water", q: "Do you like water?", any: true },
        { img: "pear", q: "Do you like pears?", any: true },
        { img: "carrot", q: "Do you like carrots?", any: true },
        { img: "cheese", q: "Do you like cheese?", any: true },
        { img: "cake", q: "Do you like cake?", any: true }
      ] },
    { k: "pick", extra: true, title: "do or have?",
      qs: [
        { q: "Do you like nuts?", opts: [{ label: "Yes, I do.", ok: true }, { label: "Yes, I have." }], say: "Yes, I do." },
        { q: "Have you got a sandwich?", opts: [{ label: "Yes, I do." }, { label: "Yes, I have.", ok: true }], say: "Yes, I have." },
        { q: "Do you like chocolate?", opts: [{ label: "Yes, I do.", ok: true }, { label: "Yes, I have." }], say: "Yes, I do." },
        { q: "Have you got a pear?", opts: [{ label: "Yes, I do." }, { label: "Yes, I have.", ok: true }], say: "Yes, I have." },
        { q: "Do you like juice?", opts: [{ label: "No, I don't.", ok: true }, { label: "No, I haven't." }], say: "No, I don't." },
        { q: "Have you got water?", opts: [{ label: "No, I don't." }, { label: "No, I haven't.", ok: true }], say: "No, I haven't." }
      ] },
    { k: "spot", extra: true, title: "Look, then remember.", rounds: 3,
      pool: ["cheese_sandwich", "juice", "pear", "nuts", "water", "biscuits", "yoghurt", "chocolate", "carrot"] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "What's in your lunchbox?",
        "I have got water and biscuits.",
        "Do you like yoghurt?",
        "You can take my yoghurt.",
        "I don't like nuts."
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "water", say: "water" }, { img: "biscuits", say: "biscuits" },
        { img: "yoghurt", say: "yoghurt" }, { img: "juice", say: "juice" },
        { img: "nuts", say: "nuts" }, { img: "chocolate", say: "chocolate" },
        { img: "cheese_sandwich", say: "a sandwich" }, { img: "pear", say: "a pear" },
        { img: "carrot", say: "a carrot" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "water", word: "water", show: "w___r" },
        { img: "juice", word: "juice", show: "j___e" },
        { img: "nuts", word: "nuts", show: "____" },
        { img: "yoghurt", word: "yoghurt", show: "y_____t" },
        { img: "biscuits", word: "biscuits", show: "b______s" },
        { img: "pear", before: "I have got a", after: "in my lunchbox.", answer: "pear" }
      ] },
        { k: "check", items: [
      { img: "biscuits", q: "What is it?", opts: ["biscuits", "nuts", "juice"], ok: 0 },
      { q: "Do you like nuts?", opts: ["Yes, I do.", "Yes, I have."], ok: 0 },
      { q: "Have you got water?", opts: ["Yes, I have.", "Yes, I do."], ok: 0 },
      { img: "water", q: "I have got water and …", opts: ["biscuits", "bread"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can talk about my lunchbox!", trophy: "rosette" }
  ]
};
