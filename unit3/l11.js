window.DECK = {
  n: "11", title: "We Are Creative", uk: "Ми — творчі",
  gradient: "linear-gradient(160deg,#ffd0e0 0%,#ff9a9a 48%,#ffb199 100%)",
  letterbox: "#a84858", poster: "I can make a fruit skewer!",
  strip: ["step1_wash", "step2_peel", "step3_cut", "step5_thread", "step6_done"],
  chips: [["apple", "wash"], ["banana", "peel"], ["step6_done", "done"]],
  next: "l12.html",
  slides: [
    { k: "cover", scene: "scenes/bg_kitchen" },
    { k: "flash", warm: true, title: "What's this?", prompt: "What's this?",
      cards: [
        { img: "apple", say: "an apple" }, { img: "banana", say: "a banana" },
        { img: "orange", say: "an orange" }, { img: "grapes", say: "grapes" },
        { img: "carrot", say: "a carrot" }, { img: "kiwi", say: "a kiwi" }
      ] },
    { k: "flash", book: "51, вправа 1", title: "Project work. Say the step.", prompt: "Say the step.",
      cards: [
        { img: "step1_wash", say: "Wash. Помий." },
        { img: "step2_peel", say: "Peel. Очисти." },
        { img: "step3_cut", say: "Cut. Поріж." },
        { img: "step4_make", say: "Make. Зроби." },
        { img: "step5_thread", say: "Thread. Нанижи." },
        { img: "step6_done", say: "Done! Готово!" }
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
        { id: "wash", label: "Помий." }, { id: "peel", label: "Очисти." },
        { id: "cut", label: "Поріж." }, { id: "make", label: "Зроби." },
        { id: "thread", label: "Нанижи." }, { id: "done", label: "Готово!" }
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
    { k: "reward", scene: "scenes/bg_reward", line: "I can make a fruit skewer!", trophy: "star" }
  ]
};
