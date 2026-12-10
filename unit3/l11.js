window.DECK = {
  n: "11", title: "We Are Creative", uk: "Ми — творчі",
  gradient: "linear-gradient(160deg,#ffd0e0 0%,#ff9a9a 48%,#ffb199 100%)",
  letterbox: "#a84858", poster: "I can make a fruit skewer!",
  strip: ["step1_wash", "step2_peel", "step3_cut", "step5_thread", "step6_done"],
  chips: [["apple", "wash"], ["banana", "peel"], ["step6_done", "done"]],
  next: "l12.html",
  slides: [
    { k: "cover", scene: "scenes/bg_kitchen" },
    { k: "goals", pattern: "Wash. Peel. Cut. Make. Thread. Done!",
      chips: ["apple", "banana", "orange", "step6_done"],
      goals: [
        { img: "step1_wash", text: "I can say the steps: Wash, Peel, Cut, Make, Thread, Done." },
        { img: "banana", text: "I can say: Wash the apple. Peel the banana." }
      ] },

    { k: "flash", book: "51, вправа 1", title: "Project work. Say the step.", prompt: "Say the step.",
      cards: [
        { img: "step1_wash", say: "Wash." },
        { img: "step2_peel", say: "Peel." },
        { img: "step3_cut", say: "Cut." },
        { img: "step4_make", say: "Make." },
        { img: "step5_thread", say: "Thread." },
        { img: "step6_done", say: "Done!" }
      ] },
    { k: "order", book: "51, вправа 1", title: "Put the steps in order.",
      sentences: ["Wash Peel Cut Make Thread Done"] },
    { k: "match", book: "51, вправа 1", title: "Read the words.",
      left: [
        { id: "wash", label: "Wash." }, { id: "peel", label: "Peel." },
        { id: "cut", label: "Cut." }, { id: "make", label: "Make." },
        { id: "thread", label: "Thread." }, { id: "done", label: "Done!" }
      ],
      right: [
        { id: "wash", img: "step1_wash", label: "wash" }, { id: "peel", img: "step2_peel", label: "peel" },
        { id: "cut", img: "step3_cut", label: "cut" }, { id: "make", img: "step4_make", label: "make" },
        { id: "thread", img: "step5_thread", label: "thread" }, { id: "done", img: "step6_done", label: "done" }
      ] },
    { k: "order", extra: true, title: "Say the steps.",
      sentences: ["Wash the apple.", "Peel the banana.", "Cut the orange."] },
    { k: "build", extra: true, title: "My fruit skewer", tail: " on my skewer.",
      bank: ["apple", "banana", "orange", "grapes", "kiwi", "strawberry"], min: 3, max: 4, rounds: 2 },
    { k: "gap", extra: true, title: "Which step?",
      items: [
        { img: "step1_wash", before: "", after: "the apple.", ok: "Wash", options: ["Wash", "Peel", "Cut"], say: "Wash the apple." },
        { img: "step2_peel", before: "", after: "the banana.", ok: "Peel", options: ["Wash", "Peel", "Cut"], say: "Peel the banana." },
        { img: "step3_cut", before: "", after: "the orange.", ok: "Cut", options: ["Cut", "Thread", "Peel"], say: "Cut the orange." }
      ] },
    { k: "flash", extra: true, title: "Recall the words. Tap a card.", prompt: "What's this?",
      cards: [
        { img: "apple", say: "an apple" }, { img: "banana", say: "a banana" },
        { img: "orange", say: "an orange" }, { img: "grapes", say: "grapes" },
        { img: "carrot", say: "a carrot" }, { img: "kiwi", say: "a kiwi" }
      ] },,
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "step1_wash", word: "wash", show: "____" },
        { img: "step2_peel", word: "peel", show: "____" },
        { img: "step3_cut", word: "cut", show: "___" },
        { img: "apple", word: "apple", show: "a___e" },
        { img: "banana", word: "banana", show: "b____a" },
        { img: "apple", before: "Wash the", after: ".", answer: "apple" }
      ] },
        { k: "check", items: [
      { img: "step1_wash", q: "Step 1", opts: ["Wash", "Cut", "Done"], ok: 0 },
      { img: "banana", q: "Peel the …", opts: ["banana", "apple"], ok: 0 },
      { img: "orange", q: "Cut the …", opts: ["orange", "water"], ok: 0 },
      { img: "step6_done", q: "Last step", opts: ["Done", "Wash"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "I can make a fruit skewer!", trophy: "star" }
  ]
};
