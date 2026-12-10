window.DECK = {
  n: "3",
  title: "I Don't Like Peas",
  uk: "Я не люблю зелений горошок",
  gradient: "linear-gradient(160deg,#d8ff8a 0%,#7adf4a 40%,#2eae6a 100%)",
  letterbox: "#1e7a40",
  poster: "I can say what I like!",
  strip: ["carrot", "tomato", "peas", "cabbage", "cucumber"],
  chips: [["carrot", "a carrot"], ["tomato", "a tomato"], ["peas", "peas"]],
  next: "l4.html",
  slides: [
    { k: "cover", scene: "scenes/bg_kitchen" },
    { k: "goals", pattern: "I like carrots. I don't like peas.",
      chips: ["carrot", "peas", "cabbage", "tomato", "cucumber"],
      goals: [
        { img: "carrot", text: "I can name vegetables: carrot, peas, cabbage, tomato and cucumber." },
        { img: "peas", text: "I can say: I like … . I don't like … ." }
      ] },

    { k: "role", book: "41, вправа 1", title: "Listen, repeat and act out.",
      audio: { file: "u3_p41_L3_ex1.mp3", label: "Unit 3 · Lesson 3 · Exercise 1" },
      lines: [
        { who: "A", left: "characters/kids_salad_1", text: "I like potato." },
        { who: "B", right: "characters/kids_salad_1", text: "I like potato too." },
        { who: "A", left: "characters/kids_salad_1", text: "I like tomato and cucumber salad." },
        { who: "B", right: "characters/kids_salad_1", text: "I like tomato and cucumber salad too." },
        { who: "A", left: "characters/kids_salad_2", text: "I like peas." },
        { who: "B", right: "characters/kids_salad_2", text: "I don't like peas." },
        { who: "A", left: "characters/kids_salad_2", text: "I like cabbage salad." },
        { who: "B", right: "characters/kids_salad_2", text: "I don't like cabbage salad." }
      ] },
    { k: "sort", book: "41, вправа 2", title: "Listen and match.",
      audio: { file: "u3_p41_L3_ex2.mp3", label: "Unit 3 · Lesson 3 · Exercise 2" },
      zones: [
        { id: "girl", label: "The girl has got" },
        { id: "boy", label: "The boy has got" }
      ],
      items: [
        { img: "cucumber", label: "cucumber", zone: "girl", word: "cucumbers" },
        { img: "cabbage", label: "cabbage", zone: "girl", word: "cabbage" },
        { img: "onion", label: "onion", zone: "girl", word: "onions" },
        { img: "tomato", label: "tomato", zone: "boy", word: "tomatoes" },
        { img: "peas", label: "peas", zone: "boy", word: "peas" }
      ] },
    { k: "flash", book: "41, вправа 3", title: "Look and say.", prompt: "I like or I don't like?",
      cards: [
        { img: "carrot", say: "Four. I like carrots." },
        { img: "sausage", say: "I like sausages." },
        { img: "cabbage", say: "I don't like cabbage." }
      ] },
    { k: "phonics", book: "41, вправа 4", title: "Let's read.",
      blocks: [
        { sound: "g", words: "giraffe, cabbage, sausage, orange", pics: ["giraffe", "cabbage", "sausage", "orange"],
          lines: ["Giraffes like cabbage and oranges.", "I like sausages, I don't like cabbage."] }
      ] },
    { k: "scramble", book: "41, вправа 5", title: "Crazy Letters.",
      items: [
        { img: "cabbage", word: "cabbage", letters: ["c", "a", "b", "b", "a", "g", "e"] },
        { img: "carrot", word: "carrot", letters: ["c", "a", "r", "r", "o", "t"] },
        { img: "sausage", word: "sausage", letters: ["s", "a", "u", "s", "a", "g", "e"] },
        { img: "orange", word: "orange", letters: ["o", "r", "a", "n", "g", "e"] }
      ] },
    { k: "sort", extra: true, title: "I like / I don't like", personal: true,
      bookKey: "Book: like carrots and sausages. Don't like cabbage and peas.",
      zones: [
        { id: "like", label: "I like 😊" },
        { id: "dont", label: "I don't like 😢" }
      ],
      items: [
        { img: "carrot", label: "carrots", word: "carrots" },
        { img: "sausage", label: "sausages", word: "sausages" },
        { img: "cabbage", label: "cabbage", word: "cabbage" },
        { img: "peas", label: "peas", word: "peas" },
        { img: "potato", label: "potatoes", word: "potatoes" },
        { img: "tomato", label: "tomatoes", word: "tomatoes" },
        { img: "onion", label: "onions", word: "onions" },
        { img: "cucumber", label: "cucumbers", word: "cucumbers" }
      ] },
    { k: "pick", extra: true, title: "Read the sign.",
      qs: [
        { q: "😢 peas", pics: ["peas"], opts: [{ label: "I like peas." }, { label: "I don't like peas.", ok: true }], say: "I don't like peas." },
        { q: "😊 carrots", pics: ["carrot"], opts: [{ label: "I like carrots.", ok: true }, { label: "I don't like carrots." }], say: "I like carrots." },
        { q: "😢 cabbage", pics: ["cabbage"], opts: [{ label: "I like cabbage." }, { label: "I don't like cabbage.", ok: true }], say: "I don't like cabbage." },
        { q: "😊 tomatoes", pics: ["tomato"], opts: [{ label: "I like tomatoes.", ok: true }, { label: "I don't like tomatoes." }], say: "I like tomatoes." },
        { q: "😢 onions", pics: ["onion"], opts: [{ label: "I like onions." }, { label: "I don't like onions.", ok: true }], say: "I don't like onions." },
        { q: "😊 potatoes", pics: ["potato"], opts: [{ label: "I like potatoes.", ok: true }, { label: "I don't like potatoes." }], say: "I like potatoes." },
        { q: "😊 cucumbers", pics: ["cucumber"], opts: [{ label: "I like cucumbers.", ok: true }, { label: "I don't like cucumbers." }], say: "I like cucumbers." },
        { q: "😢 sausages", pics: ["sausage"], opts: [{ label: "I like sausages." }, { label: "I don't like sausages.", ok: true }], say: "I don't like sausages." }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "I like carrots.",
        "I don't like peas.",
        "I like tomato and cucumber salad.",
        "Giraffes like cabbage and oranges."
      ] },
    { k: "speed", extra: true, title: "Veg flash", seconds: 45,
      cards: [
        { img: "carrot", say: "a carrot" }, { img: "cucumber", say: "a cucumber" },
        { img: "cabbage", say: "a cabbage" }, { img: "onion", say: "an onion" },
        { img: "tomato", say: "a tomato" }, { img: "peas", say: "peas" },
        { img: "potato", say: "a potato" }, { img: "sausage", say: "a sausage" }
      ] },
    { k: "role", extra: true, title: "Me too!",
      lines: [
        { who: "Teacher", right: "characters/polly_stand", text: "I like potato." },
        { who: "You", left: "characters/rolly_stand", text: "I like potato too." },
        { who: "Teacher", right: "characters/polly_stand", text: "I like tomatoes." },
        { who: "You", left: "characters/rolly_stand", text: "I like tomatoes too." },
        { who: "Teacher", right: "characters/polly_stand", text: "I like cucumber salad." },
        { who: "You", left: "characters/rolly_stand", text: "I like cucumber salad too." },
        { who: "Teacher", right: "characters/polly_stand", text: "I don't like peas." },
        { who: "You", left: "characters/rolly_stand", text: "I don't like peas too." }
      ] },
    { k: "mem", extra: true, title: "Memory",
      pairs: [
        { img: "carrot", word: "carrot" }, { img: "cucumber", word: "cucumber" },
        { img: "cabbage", word: "cabbage" }, { img: "onion", word: "onion" },
        { img: "tomato", word: "tomato" }, { img: "peas", word: "peas" }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "carrot", say: "a carrot" }, { img: "cucumber", say: "a cucumber" },
        { img: "cabbage", say: "a cabbage" }, { img: "onion", say: "an onion" },
        { img: "tomato", say: "a tomato" }, { img: "peas", say: "peas" },
        { img: "potato", say: "a potato" }, { img: "apple", say: "an apple" },
        { img: "pear", say: "a pear" }, { img: "banana", say: "a banana" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "carrot", word: "carrot", show: "c____t" },
        { img: "peas", word: "peas", show: "____" },
        { img: "cabbage", word: "cabbage", show: "c_____e" },
        { img: "tomato", word: "tomato", show: "t____o" },
        { img: "onion", word: "onion", show: "o___n" },
        { img: "potato", word: "potato", show: "p____o" }
      ] },
        { k: "check", items: [
      { img: "carrot", q: "I ___ carrots.", opts: ["like", "don't like"], ok: 0 },
      { img: "peas", q: "I ___ peas.", opts: ["don't like", "like"], ok: 0 },
      { img: "cabbage", q: "What is it?", opts: ["cabbage", "carrot", "onion"], ok: 0 },
      { q: "I like sausages, I ___ cabbage.", opts: ["don't like", "like"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can say what I like!", trophy: "medal" }
  ]
};
