window.DECK = {
  n: "9", title: "Let's Go to the Café!", uk: "Ходімо до кафе!",
  gradient: "linear-gradient(160deg,#7ef0d4 0%,#149a8a 50%,#0e6e78 100%)",
  letterbox: "#0a4a48", poster: "I can order in a café!",
  strip: ["pizza", "cake", "ice_cream", "lemonade", "cola"],
  chips: [["pizza", "a pizza"], ["cake", "a cake"], ["lemonade", "lemonade"]],
  next: "l10.html",
  slides: [
    { k: "cover", scene: "scenes/scene_cafe_outside" },
    { k: "goals", pattern: "I want a pizza and a glass of lemonade.",
      chips: ["pizza", "cake", "ice_cream", "lemonade", "cola"],
      goals: [
        { img: "pizza", text: "I can say: I'm hungry. Let's go to the café." },
        { img: "lemonade", text: "I can say: I want a pizza and a glass of lemonade." }
      ] },

    { k: "role", book: "49, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p49_L9_10_ex1.mp3", label: "Unit 3 · Lesson 9–10 · Exercise 1" },
      lines: [
        { left: "characters/cafe_kids_hungry", text: "I'm hungry." },
        { right: "characters/cafe_kids_hungry", text: "I'm thirsty. Let's go to the café." },
        { left: "characters/cafe_order", text: "I want a pizza, a cake and a glass of cola." },
        { right: "characters/cafe_order", text: "I want an ice cream and a glass of lemonade." },
        { left: "characters/cafe_no_money", text: "How much is it?" },
        { right: "characters/cafe_no_money", text: "I haven't got my money!" },
        { left: "characters/cafe_pay", text: "It's OK. I have got money. Here you are." },
        { right: "characters/cafe_pay", text: "Thank you." }
      ] },
    { k: "pick", book: "49, вправа 2", title: "Look, count and say.",
      qs: [
        { q: "Jill wants a pizza (9), lemonade (3) and an ice cream (8). How much is it?", pics: ["characters/jill_20"],
          opts: [{ label: "20", ok: true }, { label: "18" }, { label: "15" }],
          say: "9 + 3 + 8 = 20. It's OK." },
        { q: "Jill has got 20 hryvnias. Is it OK?",
          opts: [{ label: "Yes. It's OK.", ok: true }, { label: "No." }], say: "Yes. It's OK." },
        { q: "Jack has got 18. A pizza is 9 and an ice cream is 8.", pics: ["characters/jack_18"],
          opts: [{ label: "Yes. 9 + 8 = 17.", ok: true }, { label: "No. 9 + 8 = 20." }], say: "Yes. 17. It's OK." },
        { q: "Bill has got 15. Pizza 9, cake 5 and lemonade 3.", pics: ["characters/bill_15"],
          opts: [{ label: "Yes." }, { label: "No. 9 + 5 + 3 = 17.", ok: true }], say: "No. It's 17 hryvnias." }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "I'm hungry. I'm thirsty.",
        "Let's go to the café.",
        "I want a pizza and a glass of lemonade.",
        "How much is it?"
      ] },
    { k: "flash", extra: true, title: "I want …", prompt: "Say I want …",
      cards: [
        { img: "pizza", say: "I want a pizza." },
        { img: "cake", say: "I want a cake." },
        { img: "ice_cream", say: "I want an ice cream." },
        { img: "lemonade", say: "I want a glass of lemonade." },
        { img: "cola", say: "I want a glass of cola." }
      ] },
    { k: "role", extra: true, title: "Café role-play.",
      lines: [
        { who: "You", left: "characters/cafe_kids_hungry", text: "I'm hungry. Let's go to the café." },
        { who: "You", left: "characters/cafe_order", text: "I want a pizza and a glass of lemonade." },
        { who: "Waiter", right: "characters/cafe_pay", text: "Here you are." },
        { who: "You", left: "characters/cafe_no_money", text: "How much is it?" },
        { who: "Waiter", right: "characters/cafe_pay", text: "It is 14 hryvnias." },
        { who: "You", left: "characters/cafe_pay", text: "Thank you." }
      ] },
    { k: "gap", extra: true, title: "hungry or thirsty?",
      items: [
        { img: "pizza", before: "I'm", after: ". I want a pizza.", ok: "hungry", options: ["hungry", "thirsty"], say: "I'm hungry." },
        { img: "lemonade", before: "I'm", after: ". I want lemonade.", ok: "thirsty", options: ["hungry", "thirsty"], say: "I'm thirsty." },
        { img: "cake", before: "Let's go to the", after: ".", ok: "café", options: ["café", "school", "park"], say: "Let's go to the café." }
      ] },
    { k: "mem", extra: true, title: "Café memory",
      pairs: [
        { img: "pizza", word: "a pizza" }, { img: "cake", word: "a cake" },
        { img: "ice_cream", word: "ice cream" }, { img: "lemonade", word: "lemonade" }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "pizza", say: "a pizza" }, { img: "cake", say: "a cake" },
        { img: "ice_cream", say: "an ice cream" }, { img: "lemonade", say: "lemonade" },
        { img: "cola", say: "cola" }, { img: "wallet", say: "money" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "pizza", word: "pizza", show: "p___a" },
        { img: "cake", word: "cake", show: "____" },
        { img: "cola", word: "cola", show: "____" },
        { img: "lemonade", word: "lemonade", show: "l______e" },
        { img: "ice_cream", word: "cream", show: "c___m" },
        { img: "pizza", before: "I want a", after: ".", answer: "pizza" }
      ] },
        { k: "check", items: [
      { img: "pizza", q: "I'm hungry. I want a …", opts: ["pizza", "water"], ok: 0 },
      { q: "9 + 3 + 8 =", opts: ["20", "18", "15"], ok: 0 },
      { q: "Let's go to the …", opts: ["café", "school"], ok: 0 },
      { img: "lemonade", q: "I want a glass of …", opts: ["lemonade", "tea"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can order in a café!", trophy: "party_popper" }
  ]
};
