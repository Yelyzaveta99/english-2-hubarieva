window.DECK = {
  n: "5", title: "Let's Have Lunch!", uk: "Пообідаймо!",
  gradient: "linear-gradient(160deg,#ffb199 0%,#ff6b8a 48%,#d63b6a 100%)",
  letterbox: "#9a2450", poster: "I can talk about lunch!",
  strip: ["soup", "meat", "bread", "fish", "strawberry"],
  chips: [["soup", "soup"], ["meat", "meat"], ["bread", "bread"]],
  next: "l6.html",
  slides: [
    { k: "cover", scene: "scenes/scene_lunch" },
    { k: "goals", pattern: "I like meat but I don't like bread.",
      chips: ["soup", "meat", "bread", "fish", "cheese"],
      goals: [
        { img: "soup", text: "I can name lunch food: soup, meat, bread, fish and cheese." },
        { img: "meat", text: "I can say: I like … but I don't like … ." }
      ] },

    { k: "role", book: "43, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p43_L5_ex1.mp3", label: "Unit 3 · Lesson 5 · Exercise 1" },
      lines: [
        { left: "characters/lunch_scene_1", text: "Let's have lunch." },
        { right: "characters/lunch_scene_1", text: "What have we got for lunch?" },
        { left: "characters/lunch_scene_2", text: "We have got soup, meat, potatoes and cucumber salad." },
        { right: "characters/lunch_scene_2", text: "I don't like soup but I like meat and potatoes." },
        { left: "characters/lunch_scene_3", text: "Do you like cucumber salad?" },
        { right: "characters/lunch_scene_3", text: "No, I don't, but I like tomato salad." },
        { left: "characters/lunch_scene_4", text: "We haven't got tomato salad, but we have got strawberries." },
        { right: "characters/lunch_scene_4", text: "Oh, I like strawberries!" }
      ] },
    { k: "pick", book: "43, вправа 2", title: "Listen and point.",
      audio: { file: "u3_p43_L5_ex2.mp3", label: "Unit 3 · Lesson 5 · Exercise 2" },
      qs: [
        { q: "Do you like meat?", pics: ["meat"], opts: [{ label: "Yes, I do." }, { label: "No, I don't.", ok: true }], say: "No, I don't." },
        { q: "Do you like fish?", pics: ["fish"], opts: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't." }], say: "Yes, I do." },
        { q: "Do you like soup?", pics: ["soup"], opts: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't." }], say: "Yes, I do." },
        { q: "Do you like salad?", pics: ["salad"], opts: [{ label: "Yes, I do." }, { label: "No, I don't.", ok: true }], say: "No, I don't." },
        { q: "Do you like bread?", pics: ["bread"], opts: [{ label: "Yes, I do." }, { label: "No, I don't.", ok: true }], say: "No, I don't." },
        { q: "Do you like cheese?", pics: ["cheese"], opts: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't." }], say: "Yes, I do." }
      ] },
    { k: "order", book: "44, вправа 3", title: "Look and say. I'm Rolly.",
      sentences: ["I like meat but I don't like bread."] },
    { k: "pick", book: "44, вправа 3", title: "I'm Polly. I like …",
      qs: [{ q: "Polly likes soup. Polly doesn't like fish.", pics: ["characters/polly_stand"],
        opts: [
          { label: "I like soup but I don't like fish.", ok: true },
          { label: "I like fish but I don't like soup." },
          { label: "I like soup and I like fish." }
        ], say: "I like soup but I don't like fish." }] },
    { k: "match", book: "44, вправа 4", title: "Read and point.",
      left: [
        { id: "1", label: "I've got soup and bread. I've got a sausage but I haven't got meat. I've got peas." },
        { id: "2", label: "I haven't got soup. I've got meat and potatoes, tomato salad and juice." },
        { id: "3", label: "I have got fish and potatoes. I have got a carrot but I haven't got salad. I've got a banana, too." }
      ],
      right: [
        { id: "1", img: "soup", label: "soup, bread, sausage, peas" },
        { id: "2", img: "meat", label: "meat, potatoes, salad, juice" },
        { id: "3", img: "fish", label: "fish, carrot, banana" }
      ] },
    { k: "order", book: "44, вправа 5", title: "ABC-words. Tap in ABC order.",
      sentences: ["apple bread cheese egg fish juice"] },
    { k: "order", extra: true, title: "I like … but I don't like …",
      sentences: ["I like bread but I don't like eggs.", "I don't like soup but I like meat and potatoes."] },
    { k: "flash", extra: true, title: "Say the lunch sentence.", prompt: "Say it.",
      cards: [
        { img: "soup", say: "I like soup." },
        { img: "meat", say: "I like meat but I don't like bread." },
        { img: "fish", say: "I like fish." },
        { img: "strawberry", say: "Oh, I like strawberries!" }
      ] },
    { k: "gap", extra: true, title: "but",
      items: [
        { img: "meat", before: "I like meat", after: "I don't like bread.", ok: "but", options: ["but", "and", "too"], say: "I like meat but I don't like bread." },
        { img: "soup", before: "I don't like soup", after: "I like meat.", ok: "but", options: ["but", "and"], say: "I don't like soup but I like meat." }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "soup", say: "soup" }, { img: "meat", say: "meat" }, { img: "potato", say: "potatoes" },
        { img: "cucumber", say: "a cucumber" }, { img: "bread", say: "bread" }, { img: "fish", say: "fish" },
        { img: "salad", say: "salad" }, { img: "cheese", say: "cheese" }, { img: "strawberry", say: "strawberries" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "soup", word: "soup", show: "____" },
        { img: "meat", word: "meat", show: "m__t" },
        { img: "bread", word: "bread", show: "b___d" },
        { img: "fish", word: "fish", show: "____" },
        { img: "salad", word: "salad", show: "s___d" },
        { img: "meat", before: "I like meat but I don't like", after: ".", answer: "bread" }
      ] },
        { k: "check", items: [
      { img: "soup", q: "What is it?", opts: ["soup", "fish", "bread"], ok: 0 },
      { q: "I like meat ___ I don't like bread.", opts: ["but", "and"], ok: 0 },
      { q: "I like soup but I don't like …", opts: ["fish", "soup"], ok: 0 },
      { img: "meat", q: "I like …", opts: ["meat", "bread"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can talk about lunch!", trophy: "medal" }
  ]
};
