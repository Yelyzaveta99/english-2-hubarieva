window.DECK = {
  n: "6", title: "Family Dinner", uk: "Сімейна вечеря",
  gradient: "linear-gradient(160deg,#ffb067 0%,#e07a3a 46%,#a33b24 100%)",
  letterbox: "#6a2414", poster: "I can talk about dinner!",
  strip: ["chicken", "rice", "spaghetti", "tea", "jam"],
  chips: [["chicken", "chicken"], ["rice", "rice"], ["spaghetti", "spaghetti"]],
  next: "l7.html",
  slides: [
    { k: "cover", scene: "scenes/scene_dinner" },
    { k: "goals", pattern: "We have got chicken and rice.",
      chips: ["chicken", "rice", "spaghetti", "tea", "jam"],
      goals: [
        { img: "chicken", text: "I can name dinner food: chicken, rice, spaghetti, tea and jam." },
        { img: "spaghetti", text: "I can say: What's for dinner? We have got … ." }
      ] },

    { k: "role", book: "45, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p45_L6_ex1.mp3", label: "Unit 3 · Lesson 6 · Exercise 1" },
      lines: [
        { left: "characters/family_dinner_1", text: "What's for dinner?" },
        { right: "characters/family_dinner_1", text: "We have got chicken and rice." },
        { left: "characters/family_dinner_2", text: "I like chicken and I like rice." },
        { right: "characters/family_dinner_2", text: "I like chicken but I don't like rice." },
        { left: "characters/family_dinner_2", text: "I like spaghetti!" },
        { right: "characters/family_dinner_1", text: "We haven't got spaghetti today." },
        { left: "characters/family_dinner_2", text: "I like tea with lemon." },
        { right: "characters/family_dinner_2", text: "I like tea with jam." },
        { left: "characters/family_dinner_2", text: "And I like tea with biscuits." }
      ] },
    { k: "multi", book: "45, вправа 2", title: "Listen and point.",
      audio: { file: "u3_p45_L6_ex2.mp3", label: "Unit 3 · Lesson 6 · Exercise 2" },
      q: "What have we got for supper?",
      say: "We have got spaghetti, chicken, tomato salad, tea and jam.",
      opts: [
        { img: "spaghetti", label: "spaghetti", ok: true },
        { img: "chicken", label: "chicken", ok: true },
        { img: "tomato", label: "tomato salad", ok: true },
        { img: "tea", label: "tea", ok: true },
        { img: "jam", label: "jam", ok: true },
        { img: "rice", label: "rice" },
        { img: "sausage", label: "a sausage" },
        { img: "cucumber", label: "a cucumber" }
      ] },
    { k: "match", book: "45, вправа 3", title: "Look, match and say.",
      model: "Number 2. I like spaghetti. I have got spaghetti for dinner.",
      left: [
        { id: "1", label: "Number 1" }, { id: "2", label: "Number 2" },
        { id: "3", label: "Number 3" }, { id: "4", label: "Number 4" }
      ],
      right: [
        { id: "1", img: "fish", label: "fish" },
        { id: "2", img: "spaghetti", label: "spaghetti" },
        { id: "3", img: "chicken", label: "chicken" },
        { id: "4", img: "rice", label: "rice" }
      ] },
    { k: "pick", book: "46, вправа 4a", title: "Read and say Yes or No.",
      qs: [
        { q: "You can see their father.", pics: ["characters/family_table_ex4a"], opts: [{ label: "Yes.", ok: true }, { label: "No." }], say: "Yes." },
        { q: "You can see their mother.", opts: [{ label: "Yes." }, { label: "No.", ok: true }], say: "No." },
        { q: "Father has got fish and rice.", opts: [{ label: "Yes." }, { label: "No.", ok: true }], say: "No." },
        { q: "The boy has got spaghetti and a sausage.", opts: [{ label: "Yes.", ok: true }, { label: "No." }], say: "Yes." },
        { q: "The girl has got chicken and salad.", opts: [{ label: "Yes." }, { label: "No.", ok: true }], say: "No." },
        { q: "They've got tea with biscuits.", opts: [{ label: "Yes.", ok: true }, { label: "No." }], say: "Yes." }
      ] },
    { k: "pick", book: "46, вправа 4b", title: "Find the words.",
      qs: [
        { q: "Doyoulikechicken?", opts: [{ label: "Do you like chicken?", ok: true }, { label: "Do you likechicken?" }], say: "Do you like chicken?" },
        { q: "Doyoulikerice?", opts: [{ label: "Do you like rice?", ok: true }, { label: "Do you likerice?" }], say: "Do you like rice?" },
        { q: "Doyoulikespaghetti?", opts: [{ label: "Do you like spaghetti?", ok: true }, { label: "Do you likes paghetti?" }], say: "Do you like spaghetti?" },
        { q: "Doyouliketeawithlemon?", opts: [{ label: "Do you like tea with lemon?", ok: true }, { label: "Do you like teawith lemon?" }], say: "Do you like tea with lemon?" }
      ] },
    { k: "yesno", extra: true, title: "Do you like …?",
      cards: [
        { img: "chicken", q: "Do you like chicken?", any: true },
        { img: "rice", q: "Do you like rice?", any: true },
        { img: "spaghetti", q: "Do you like spaghetti?", any: true },
        { img: "tea", q: "Do you like tea with lemon?", any: true }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "I like chicken but I don't like rice.",
        "We have got chicken and rice.",
        "I like tea with jam."
      ] },
    { k: "mem", extra: true, title: "Memory",
      pairs: [
        { img: "chicken", word: "chicken" }, { img: "rice", word: "rice" },
        { img: "spaghetti", word: "spaghetti" }, { img: "jam", word: "jam" },
        { img: "tea", word: "tea" }, { img: "biscuits", word: "biscuits" }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "chicken", say: "chicken" }, { img: "rice", say: "rice" }, { img: "spaghetti", say: "spaghetti" },
        { img: "tea", say: "tea" }, { img: "jam", say: "jam" }, { img: "lemon", say: "lemon" },
        { img: "tomato", say: "a tomato" }, { img: "sausage", say: "a sausage" }, { img: "biscuits", say: "biscuits" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "chicken", word: "chicken", show: "c_____n" },
        { img: "rice", word: "rice", show: "____" },
        { img: "spaghetti", word: "spaghetti", show: "s_______i" },
        { img: "jam", word: "jam", show: "___" },
        { img: "tea", word: "tea", show: "___" },
        { img: "chicken", before: "We have got chicken and", after: ".", answer: "rice" }
      ] },
        { k: "check", items: [
      { img: "chicken", q: "What is it?", opts: ["chicken", "rice", "jam"], ok: 0 },
      { q: "We have got chicken and …", opts: ["rice", "cake"], ok: 0 },
      { q: "I like chicken ___ I don't like rice.", opts: ["but", "and"], ok: 0 },
      { q: "Do you like chicken?", opts: ["Yes, I do.", "Yes, I have."], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can talk about dinner!", trophy: "trophy" }
  ]
};
