window.DECK = {
  n: "7", title: "My Menu", uk: "Моє меню",
  gradient: "linear-gradient(160deg,#7eefe8 0%,#2eb8d6 48%,#1f6fe0 100%)",
  letterbox: "#0e4a88", poster: "I can say my menu!",
  strip: ["cheese_sandwich", "soup", "chicken", "egg", "tea"],
  chips: [["cheese_sandwich", "breakfast"], ["soup", "lunch"], ["chicken", "dinner"]],
  next: "l8.html",
  slides: [
    { k: "cover", scene: "scenes/scene_menu_board" },
    { k: "goals", pattern: "I've got a cheese sandwich for breakfast.",
      chips: ["cheese_sandwich", "soup", "chicken", "egg", "spaghetti"],
      goals: [
        { img: "cheese_sandwich", text: "I can say what I have for breakfast, lunch and dinner." },
        { img: "soup", text: "I can say: I've got … for breakfast." }
      ] },

    { k: "role", book: "47, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p47_L7_ex1.mp3", label: "Unit 3 · Lesson 7 · Exercise 1" },
      lines: [
        { who: "Friend", right: "characters/friend_boy", text: "What have you got for breakfast today, Olenka?" },
        { who: "Olenka", left: "characters/olenka", text: "I have got a cheese sandwich and a cup of tea. And you?" },
        { who: "Friend", right: "characters/friend_boy", text: "I have got an egg, a sausage and a glass of milk." },
        { who: "Olenka", left: "characters/olenka", text: "I have got soup and fish with salad." },
        { who: "Friend", right: "characters/friend_boy", text: "But I don't like soup. I have got meat and spaghetti. I have got salad too." },
        { who: "Friend", right: "characters/friend_boy", text: "What have you got for supper, Olenka?" },
        { who: "Olenka", left: "characters/olenka", text: "I have got chicken and potato for supper." },
        { who: "Friend", right: "characters/friend_boy", text: "And I have got tea with jam." }
      ] },
    { k: "pick", book: "47, вправа 2", title: "Listen and point.",
      audio: { file: "u3_p47_L7_ex2.mp3", label: "Unit 3 · Lesson 7 · Exercise 2" },
      qs: [
        { q: "Breakfast. Jack has got …", pics: ["sausage", "peas"],
          opts: [
            { label: "a sausage and peas", ok: true },
            { label: "an egg" },
            { label: "a sausage and an egg" }
          ], say: "I have got a sausage with peas." },
        { q: "Dinner. Mary has got …", pics: ["soup", "fish"],
          opts: [
            { label: "soup and fish", ok: true },
            { label: "fish and salad" },
            { label: "salad" }
          ], say: "I have got soup and fish." },
        { q: "Supper. Bill has got …", pics: ["meat", "potato"],
          opts: [
            { label: "meat and potato", ok: true },
            { label: "meat and spaghetti" },
            { label: "spaghetti" }
          ], say: "I have got meat and potato." }
      ] },
    { k: "order", book: "47, вправа 3", title: "Look, match and say.",
      sentences: ["Rolly has got a cheese sandwich and a cup of tea for breakfast."] },
    { k: "scramble", book: "47, вправа 4", title: "Make up words.",
      items: [
        { img: "chicken", word: "chicken", letters: ["k", "c", "h", "i", "n", "e", "c"] },
        { img: "rice", word: "rice", letters: ["i", "e", "r", "c"] },
        { img: "fish", word: "fish", letters: ["s", "h", "f", "i"] },
        { img: "salad", word: "salad", letters: ["l", "d", "a", "s", "a"] }
      ] },
    { k: "flash", extra: true, title: "I've got … for …", prompt: "Say the sentence.",
      cards: [
        { img: "cheese_sandwich", say: "I've got a cheese sandwich for breakfast." },
        { img: "egg", say: "I've got an egg for breakfast." },
        { img: "soup", say: "I've got soup for lunch." },
        { img: "chicken", say: "I've got chicken for dinner." },
        { img: "spaghetti", say: "I've got spaghetti for dinner." }
      ] },
    { k: "build", extra: true, title: "My menu", tail: " for dinner.",
      bank: ["chicken", "rice", "spaghetti", "fish", "salad", "meat", "soup"], min: 2, max: 3, rounds: 2 },
    { k: "gap", extra: true, title: "breakfast, lunch or dinner?",
      items: [
        { img: "cheese_sandwich", before: "I've got a cheese sandwich for", after: ".", ok: "breakfast", options: ["breakfast", "lunch", "dinner"], say: "I've got a cheese sandwich for breakfast." },
        { img: "soup", before: "I've got soup for", after: ".", ok: "lunch", options: ["breakfast", "lunch", "dinner"], say: "I've got soup for lunch." },
        { img: "chicken", before: "I've got chicken for", after: ".", ok: "dinner", options: ["breakfast", "lunch", "dinner"], say: "I've got chicken for dinner." }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: ["What have you got for lunch?", "I've got chicken and rice."] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "cheese_sandwich", say: "a cheese sandwich" }, { img: "egg", say: "an egg" },
        { img: "sausage", say: "a sausage" }, { img: "soup", say: "soup" },
        { img: "fish", say: "fish" }, { img: "meat", say: "meat" },
        { img: "spaghetti", say: "spaghetti" }, { img: "chicken", say: "chicken" }, { img: "potato", say: "potato" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "fish", word: "fish", show: "____" },
        { img: "salad", word: "salad", show: "s___d" },
        { img: "chicken", word: "chicken", show: "c_____n" },
        { img: "rice", word: "rice", show: "____" },
        { img: "soup", word: "soup", show: "____" },
        { img: "cheese_sandwich", before: "I've got a cheese sandwich for", after: ".", answer: "breakfast" }
      ] },
        { k: "check", items: [
      { img: "cheese_sandwich", q: "I've got a cheese sandwich for …", opts: ["breakfast", "dinner"], ok: 0 },
      { q: "Jack has got a sausage and …", opts: ["peas", "cake"], ok: 0 },
      { img: "chicken", q: "What is it?", opts: ["chicken", "fish", "jam"], ok: 0 },
      { q: "I've got soup for …", opts: ["lunch", "breakfast"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can say my menu!", trophy: "medal" }
  ]
};
