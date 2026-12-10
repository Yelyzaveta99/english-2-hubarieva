window.DECK = {
  n: "2",
  title: "We Like Fruit",
  uk: "Ми любимо фрукти",
  gradient: "linear-gradient(160deg,#b6f27a 0%,#3ecf8e 45%,#149a8a 100%)",
  letterbox: "#0e7a62",
  poster: "I can talk about fruit!",
  strip: ["apple", "banana", "grapes", "pear", "strawberry"],
  chips: [["apple", "an apple"], ["banana", "a banana"], ["grapes", "grapes"]],
  next: "l3.html",
  slides: [
    { k: "cover", scene: "scenes/bg_picnic" },
    { k: "goals", pattern: "I have got a banana. I like bananas.",
      chips: ["apple", "banana", "pear", "grapes", "strawberry"],
      goals: [
        { img: "apple", text: "I can name fruit: apple, banana, pear, grapes and strawberry." },
        { img: "banana", text: "I can say: I have got … . I like … ." }
      ] },

    { k: "role", book: "39, вправа 1", title: "Listen and repeat.",
      audio: { file: "u3_p39_L2_ex1.mp3", label: "Unit 3 · Lesson 2 · Exercise 1" },
      lines: [
        { who: "A", left: "characters/fruit_dialog_1", text: "What have you got?" },
        { who: "B", right: "characters/fruit_dialog_1", text: "I have got grapes. I like grapes." },
        { who: "A", left: "characters/fruit_dialog_2", text: "What have you got?" },
        { who: "B", right: "characters/fruit_dialog_2", text: "I have got a pear. I like pears." },
        { who: "A", left: "characters/fruit_dialog_3", text: "What have you got?" },
        { who: "B", right: "characters/fruit_dialog_3", text: "I have got strawberries. I like strawberries." },
        { who: "A", left: "characters/fruit_dialog_4", text: "What have you got?" },
        { who: "B", right: "characters/fruit_dialog_4", text: "I have got a peach and cherries. I like peaches." },
        { who: "A", left: "characters/fruit_boy_apple", text: "I like grapes, pears, strawberries and peaches. But I have got an apple!" },
        { who: "B", right: "characters/fruit_kids_group", text: "Take it and eat it, please!" },
        { who: "A", left: "characters/fruit_boy_apple", text: "Thank you!" }
      ] },
    { k: "pick", book: "39, вправа 2", title: "Listen and point.",
      audio: { file: "u3_p39_L2_ex2.mp3", label: "Unit 3 · Lesson 2 · Exercise 2" },
      qs: [
        { q: "I have got a big red peach. I like peaches.",
          opts: [
            { img: "peach", label: "a peach", ok: true },
            { img: "pear", label: "a pear" },
            { img: "orange", label: "an orange" }
          ], say: "I have got a big red peach. I like peaches." },
        { q: "I have got red cherries. I like cherries.",
          opts: [
            { img: "grapes", label: "grapes" },
            { img: "cherries", label: "cherries", ok: true },
            { img: "strawberry", label: "a strawberry" }
          ], say: "I have got red cherries. I like cherries." },
        { q: "I have got a big green kiwi.",
          opts: [
            { img: "kiwi", label: "a kiwi", ok: true },
            { img: "banana", label: "a banana" },
            { img: "peach", label: "a peach" }
          ], say: "I have got a big green kiwi." }
      ] },
    { k: "flash", book: "40, вправа 3", title: "Look and say.", prompt: "What have you got?",
      cards: [
        { img: "banana", say: "I have got a banana. I like bananas." },
        { img: "grapes", say: "I have got grapes. I like grapes." },
        { img: "kiwi", say: "I have got a kiwi. I like kiwis." },
        { img: "cherries", say: "I have got cherries. I like cherries." },
        { img: "pear", say: "I have got a pear. I like pears." },
        { img: "strawberry", say: "I have got a strawberry. I like strawberries." }
      ] },
    { k: "match", book: "40, вправа 4", title: "Read and point.",
      left: [
        { id: "1", label: "1) I have got a green kiwi. I like kiwis." },
        { id: "2", label: "2) You have got red cherries. You like cherries." },
        { id: "3", label: "3) We have got a big peach. We like peaches." },
        { id: "4", label: "4) They have got a big yellow pear. They like pears." }
      ],
      right: [
        { id: "1", img: "kiwi", label: "a kiwi" },
        { id: "2", img: "cherries", label: "cherries" },
        { id: "3", img: "peach", label: "a peach" },
        { id: "4", img: "pear", label: "a pear" }
      ] },
    { k: "pick", extra: true, title: "One or many?",
      qs: [
        { q: "Three bananas. Which sentence?", pics: ["banana"],
          opts: [{ label: "I have got a banana." }, { label: "I have got bananas.", ok: true }],
          say: "I have got bananas. I like bananas." },
        { q: "One kiwi.", pics: ["kiwi"],
          opts: [{ label: "I have got a kiwi.", ok: true }, { label: "I have got kiwis." }],
          say: "I have got a kiwi. I like kiwis." },
        { q: "Peaches.", pics: ["peach"],
          opts: [{ label: "I have got a peach." }, { label: "I have got peaches.", ok: true }],
          say: "I have got peaches. I like peaches." },
        { q: "Strawberries.", pics: ["strawberry"],
          opts: [{ label: "I have got strawberries.", ok: true }, { label: "I have got a strawberry." }],
          say: "I have got strawberries. I like strawberries." },
        { q: "One orange.", pics: ["orange"],
          opts: [{ label: "I have got an orange.", ok: true }, { label: "I have got oranges." }],
          say: "I have got an orange. I like oranges." },
        { q: "Cherries.", pics: ["cherries"],
          opts: [{ label: "I have got cherries.", ok: true }, { label: "I have got a cherry." }],
          say: "I have got cherries. I like cherries." }
      ] },
    { k: "gap", extra: true, title: "I like ___.",
      items: [
        { img: "pear", before: "I have got a pear. I like", after: ".", ok: "pears", options: ["pear", "pears", "a pears"], say: "I like pears." },
        { img: "banana", before: "I have got a banana. I like", after: ".", ok: "bananas", options: ["banana", "bananas"], say: "I like bananas." },
        { img: "grapes", before: "I have got grapes. I like", after: ".", ok: "grapes", options: ["grape", "grapes"], say: "I like grapes." },
        { img: "peach", before: "I have got a peach. I like", after: ".", ok: "peaches", options: ["peaches", "peachs"], say: "I like peaches." },
        { img: "strawberry", before: "I have got a strawberry. I like", after: ".", ok: "strawberries", options: ["strawberries", "strawberrys"], say: "I like strawberries." }
      ] },
    { k: "flash", extra: true, title: "What have you got?", prompt: "What have you got?",
      cards: [
        { img: "apple", say: "I have got an apple. I like apples." },
        { img: "banana", say: "I have got a banana. I like bananas." },
        { img: "pear", say: "I have got a pear. I like pears." },
        { img: "peach", say: "I have got a peach. I like peaches." },
        { img: "cherries", say: "I have got cherries. I like cherries." },
        { img: "kiwi", say: "I have got a kiwi. I like kiwis." },
        { img: "orange", say: "I have got an orange. I like oranges." },
        { img: "grapes", say: "I have got grapes. I like grapes." },
        { img: "strawberry", say: "I have got a strawberry. I like strawberries." }
      ] },
    { k: "mem", book: "40, вправа 5", title: "Find Your Friend.",
      pairs: [
        { img: "peach", word: "I have got a peach." },
        { img: "banana", word: "I have got a banana." },
        { img: "grapes", word: "I have got grapes." },
        { img: "pear", word: "I have got a pear." },
        { img: "kiwi", word: "I have got a kiwi." },
        { img: "strawberry", word: "I have got a strawberry." }
      ] },
    { k: "spot", extra: true, title: "What's missing?", rounds: 5,
      pool: ["apple", "banana", "pear", "peach", "cherries", "kiwi", "orange", "grapes", "strawberry"] },
    { k: "role", extra: true, title: "Fruit shop.",
      lines: [
        { who: "You", left: "characters/girl_stand", text: "I have got grapes. I like grapes." },
        { who: "Friend", right: "characters/boy_stand", text: "Take it and eat it, please!" },
        { who: "You", left: "characters/girl_stand", text: "Thank you!" },
        { who: "You", left: "characters/girl_stand", text: "I have got a peach. I like peaches." },
        { who: "Friend", right: "characters/boy_stand", text: "Take it and eat it, please!" },
        { who: "You", left: "characters/girl_stand", text: "Thank you!" }
      ] },
    { k: "sort", extra: true, title: "Sort by colour. Say a red apple.",
      personal: true,
      zones: [
        { id: "red", label: "red" },
        { id: "yellow", label: "yellow" },
        { id: "green", label: "green" }
      ],
      items: [
        { img: "apple", label: "apple", zone: "red", word: "apples" },
        { img: "cherries", label: "cherries", zone: "red", word: "cherries" },
        { img: "strawberry", label: "strawberry", zone: "red", word: "strawberries" },
        { img: "banana", label: "banana", zone: "yellow", word: "bananas" },
        { img: "pear", label: "pear", zone: "yellow", word: "pears" },
        { img: "lemon", label: "lemon", zone: "yellow", word: "lemons" },
        { img: "kiwi", label: "kiwi", zone: "green", word: "kiwis" }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "apple", say: "an apple" }, { img: "banana", say: "a banana" },
        { img: "pear", say: "a pear" }, { img: "peach", say: "a peach" },
        { img: "cherries", say: "cherries" }, { img: "kiwi", say: "a kiwi" },
        { img: "orange", say: "an orange" }, { img: "grapes", say: "grapes" },
        { img: "strawberry", say: "a strawberry" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "apple", word: "apple", show: "a___e" },
        { img: "banana", word: "banana", show: "b____a" },
        { img: "pear", word: "pear", show: "____" },
        { img: "grapes", word: "grapes", show: "g____s" },
        { img: "kiwi", word: "kiwi", show: "____" },
        { img: "peach", word: "peach", show: "p___h" }
      ] },
        { k: "check", items: [
      { img: "banana", q: "I have got a banana. I like …", opts: ["bananas", "banana"], ok: 0 },
      { img: "pear", q: "One pear.", opts: ["a pear", "pears"], ok: 0 },
      { img: "grapes", q: "What have you got?", opts: ["grapes", "a grape"], ok: 0 },
      { img: "strawberry", q: "I like …", opts: ["strawberries", "strawberry"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can talk about fruit!", trophy: "sun" }
  ]
};
