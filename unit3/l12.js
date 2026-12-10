window.DECK = {
  n: "12", title: "Story Time", uk: "Час історій",
  gradient: "linear-gradient(160deg,#6a8cff 0%,#3a1470 55%,#1d0a40 100%)",
  letterbox: "#1d0a40", poster: "We are friends!",
  strip: ["banana", "chicken", "biscuits", "juice", "cheese_sandwich"],
  chips: [["banana", "bananas"], ["chicken", "chicken"], ["juice", "juice"]],
  next: "l13.html",
  slides: [
    { k: "cover", scene: "scenes/bg_pattern" },
    { k: "goals", pattern: "I like bananas. Take them and eat them.",
      chips: ["banana", "chicken", "biscuits", "juice"],
      goals: [
        { img: "banana", text: "I can tell the story about hungry Jack." },
        { img: "juice", text: "I can say: I like bananas. Take them and eat them." }
      ] },
    { k: "role", book: "52, вправа 1", title: "Listen, point and repeat.",
      audio: { file: "u3_p52_L12_ex1.mp3", label: "Unit 3 · Lesson 12 · Exercise 1" },
      lines: [
        { who: "Friend", left: "characters/story_1", text: "Hi, Jack, what's up?" },
        { who: "Jack", right: "characters/story_1", text: "I'm hungry. I haven't got my lunchbox." },
        { who: "Friend", left: "characters/story_2", text: "Not a problem, Jack. Look what I've got. I've got bananas and yoghurt. Do you like them?" },
        { who: "Jack", right: "characters/story_2", text: "I like bananas. Thank you." },
        { who: "Friend", left: "characters/story_2", text: "Take them and eat them." },
        { who: "Jack", right: "characters/story_3", text: "Jack, look what I've got. I've got chicken and rice. What do you like?" },
        { who: "Jack", left: "characters/story_3", text: "I like chicken. Take it and eat it. Thank you." },
        { who: "Friend", right: "characters/story_4", text: "I've got chocolate and biscuits. What do you like?" },
        { who: "Jack", left: "characters/story_4", text: "I like biscuits. Take them and eat them. Thank you." },
        { who: "Friend", right: "characters/story_5", text: "I've got a sandwich and juice. What do you like?" },
        { who: "Jack", left: "characters/story_5", text: "I like juice. Take it and drink it. Thank you." },
        { who: "Jack", left: "characters/story_6", text: "I'm full. Thank you, guys." },
        { who: "Friend", right: "characters/story_6", text: "No worries, Jack. We are friends." }
      ] },
    { k: "pick", book: "52, вправа 2", title: "Act out. What does Jack like?",
      qs: [
        { q: "Picture 2. Jack likes …", pics: ["characters/story_2"], opts: [{ img: "banana", label: "bananas", ok: true }, { img: "yoghurt", label: "yoghurt" }], say: "I like bananas." },
        { q: "Picture 3. Jack likes …", pics: ["characters/story_3"], opts: [{ img: "chicken", label: "chicken", ok: true }, { img: "rice", label: "rice" }], say: "I like chicken." },
        { q: "Picture 4. Jack likes …", pics: ["characters/story_4"], opts: [{ img: "chocolate", label: "chocolate" }, { img: "biscuits", label: "biscuits", ok: true }], say: "I like biscuits." },
        { q: "Picture 5. Jack likes …", pics: ["characters/story_5"], opts: [{ img: "juice", label: "juice", ok: true }, { img: "cheese_sandwich", label: "a sandwich" }], say: "I like juice." },
        { q: "Picture 6. Jack says …", pics: ["characters/story_6"], opts: [{ label: "I'm full. Thank you, guys.", ok: true }, { label: "I'm hungry." }], say: "I'm full. Thank you, guys." }
      ] },
    { k: "order", extra: true, title: "Put the words in order.",
      sentences: [
        "I like bananas. Take them and eat them.",
        "I like juice. Take it and drink it.",
        "I'm full. Thank you, guys."
      ] },
    { k: "flash", extra: true, title: "Take it and eat it.", prompt: "What do you like?",
      cards: [
        { img: "banana", say: "I like bananas. Take them and eat them." },
        { img: "chicken", say: "I like chicken. Take it and eat it." },
        { img: "biscuits", say: "I like biscuits. Take them and eat them." },
        { img: "juice", say: "I like juice. Take it and drink it." }
      ] },
    { k: "gap", extra: true, title: "them or it?",
      items: [
        { img: "banana", before: "Take", after: "and eat them.", ok: "them", options: ["them", "it"], say: "Take them and eat them." },
        { img: "chicken", before: "Take", after: "and eat it.", ok: "it", options: ["them", "it"], say: "Take it and eat it." },
        { img: "juice", before: "Take it and", after: "it.", ok: "drink", options: ["drink", "eat"], say: "Take it and drink it." }
      ] },
    { k: "mem", extra: true, title: "Story memory",
      pairs: [
        { img: "banana", word: "I like bananas." },
        { img: "chicken", word: "I like chicken." },
        { img: "biscuits", word: "I like biscuits." },
        { img: "juice", word: "I like juice." }
      ] },
    { k: "role", extra: true, title: "We are friends.",
      lines: [
        { who: "Jack", left: "characters/story_1", text: "I'm hungry. I haven't got my lunchbox." },
        { who: "Friend", right: "characters/story_2", text: "I've got bananas and yoghurt. Do you like them?" },
        { who: "Jack", left: "characters/story_2", text: "I like bananas. Thank you." },
        { who: "Friend", right: "characters/story_6", text: "No worries, Jack. We are friends." }
      ] },
    { k: "type", extra: true, title: "Type the word.",
      items: [
        { img: "banana", word: "banana", show: "b____a" },
        { img: "chicken", word: "chicken", show: "c_____n" },
        { img: "juice", word: "juice", show: "j___e" },
        { img: "biscuits", word: "biscuits", show: "b______s" },
        { img: "rice", word: "rice", show: "____" },
        { img: "banana", before: "I like", after: ".", answer: "bananas" }
      ] },
        { k: "check", items: [
      { img: "banana", q: "Jack likes …", opts: ["bananas", "yoghurt"], ok: 0 },
      { q: "Take ___ and eat them.", opts: ["them", "it"], ok: 0 },
      { img: "juice", q: "Jack likes …", opts: ["juice", "a sandwich"], ok: 0 },
      { q: "I'm ___ . Thank you, guys.", opts: ["full", "hungry"], ok: 0 }
    ] },
    { k: "reward", scene: "scenes/bg_reward", line: "We are friends!", trophy: "rainbow" }
  ]
};
