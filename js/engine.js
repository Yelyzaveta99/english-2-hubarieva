/* Shared renderer for every unit page. A unit file sets window.UNIT. */
(function () {
  let soundOn = true;
  try { soundOn = localStorage.getItem("english2-sound") !== "off"; } catch (e) { /* ignore */ }
  let audioCtx = null;

  function el(tag, className, text) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    if (text != null) node.textContent = text;
    return node;
  }

  function shuffle(list) {
    const a = list.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = a[i];
      a[i] = a[j];
      a[j] = tmp;
    }
    return a;
  }

  function tone(ok) {
    if (!soundOn) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      audioCtx = audioCtx || new AC();
      const o = audioCtx.createOscillator();
      const g = audioCtx.createGain();
      o.type = "sine";
      o.frequency.value = ok ? 660 : 196;
      g.gain.setValueAtTime(0.0001, audioCtx.currentTime);
      g.gain.exponentialRampToValueAtTime(0.05, audioCtx.currentTime + 0.02);
      g.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + (ok ? 0.16 : 0.22));
      o.connect(g);
      g.connect(audioCtx.destination);
      o.start();
      o.stop(audioCtx.currentTime + 0.24);
    } catch (e) { /* autoplay or audio policy */ }
  }

  function picture(src, label, emoji) {
    if (src) {
      const img = document.createElement("img");
      img.className = "pic";
      img.src = src;
      img.alt = label || "";
      return img;
    }
    return el("span", "emoji", emoji || "🍽️");
  }

  function player(audio) {
    if (!audio) return null;
    const box = el("div", "player");
    const name = el("span", "track", audio.label);
    const tag = document.createElement("audio");
    tag.controls = true;
    tag.preload = "none";
    tag.src = audio.src;
    box.append(name, tag);
    return box;
  }

  function bookPill(task) {
    if (task.extra) return el("span", "pill extra", "Додаткова практика до теми");
    const ex = task.exercise ? ", вправа " + task.exercise : "";
    return el("span", "pill", "Підручник, с. " + task.page + ex);
  }

  function taskShell(task) {
    const box = el("article", "task");
    const head = el("div", "task-head");
    head.append(bookPill(task));
    box.append(head);
    if (task.title) box.append(el("h3", null, task.title));
    if (task.hint) box.append(el("p", "hint", task.hint));
    const p = player(task.audio);
    if (p) box.append(p);
    if (task.model) {
      const m = el("div", "model");
      m.append(el("strong", null, task.model));
      box.append(m);
    }
    const body = el("div", "task-body");
    const feedback = el("p", "feedback", "");
    box.append(body, feedback);
    return { box: box, body: body, feedback: feedback };
  }

  function say(feedback, kind, text) {
    feedback.className = "feedback " + kind;
    feedback.textContent = text;
  }

  function markSolved(box) {
    box.dataset.solved = "1";
    box.dispatchEvent(new CustomEvent("tasksolved", { bubbles: true }));
  }

  function renderScript(task, ui) {
    (task.blocks || []).forEach(function (block) {
      const wrap = el("div", "script-block");
      if (block.title) wrap.append(el("h4", null, block.title));
      (block.lines || []).forEach(function (line, i) {
        const b = el("div", "bubble" + (i % 2 ? " alt" : ""));
        if (line.who) b.append(el("span", "who", line.who));
        b.append(document.createTextNode(line.text));
        wrap.append(b);
      });
      ui.body.append(wrap);
    });
    if (task.phonics) {
      const p = el("div", "phonics");
      task.phonics.forEach(function (row) {
        p.append(el("div", "sound", row.sound));
        p.append(el("p", null, row.words));
        (row.lines || []).forEach(function (line) { p.append(el("p", null, line)); });
      });
      ui.body.append(p);
    }
    const btn = el("button", "primary", "We read it");
    btn.type = "button";
    btn.addEventListener("click", function () {
      btn.disabled = true;
      btn.textContent = "Well done!";
      say(ui.feedback, "good", "Well done!");
      tone(true);
      markSolved(ui.box);
    });
    ui.body.append(btn);
  }

  function renderChoice(task, ui) {
    let solved = 0;
    const questions = task.questions || [];
    questions.forEach(function (q) {
      const block = el("div", "qblock");
      block.append(el("p", "q", q.q));
      const row = el("div", "options");
      q.options.forEach(function (opt) {
        const b = el("button", "opt");
        b.type = "button";
        if (opt.src || opt.emoji) b.append(picture(opt.src, opt.label, opt.emoji));
        if (opt.label) b.append(el("span", "opt-label", opt.label));
        b.addEventListener("click", function () {
          if (block.dataset.done) return;
          if (opt.ok) {
            b.classList.add("good");
            block.dataset.done = "1";
            row.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
            tone(true);
            solved += 1;
            if (solved === questions.length) {
              say(ui.feedback, "good", "Well done!");
              markSolved(ui.box);
            } else {
              say(ui.feedback, "good", "Yes!");
            }
          } else {
            b.classList.add("bad");
            tone(false);
            say(ui.feedback, "bad", "Try again");
            setTimeout(function () { b.classList.remove("bad"); }, 700);
          }
        });
        row.append(b);
      });
      block.append(row);
      ui.body.append(block);
    });
  }

  function renderMulti(task, ui) {
    const picked = new Set();
    const row = el("div", "options");
    (task.options || []).forEach(function (opt, index) {
      const b = el("button", "opt");
      b.type = "button";
      if (opt.src || opt.emoji) b.append(picture(opt.src, opt.label, opt.emoji));
      b.append(el("span", "opt-label", opt.label));
      b.addEventListener("click", function () {
        if (ui.box.dataset.solved) return;
        if (picked.has(index)) {
          picked.delete(index);
          b.classList.remove("selected");
        } else {
          picked.add(index);
          b.classList.add("selected");
        }
      });
      row.append(b);
      opt._btn = b;
    });
    const check = el("button", "check", "Check");
    check.type = "button";
    check.addEventListener("click", function () {
      const options = task.options;
      let ok = true;
      options.forEach(function (opt, index) {
        const on = picked.has(index);
        if (Boolean(opt.ok) !== on) ok = false;
      });
      if (ok) {
        options.forEach(function (opt, index) {
          if (opt.ok) opt._btn.classList.add("good");
          opt._btn.disabled = true;
        });
        tone(true);
        say(ui.feedback, "good", "Well done!");
        markSolved(ui.box);
      } else {
        tone(false);
        say(ui.feedback, "bad", "Try again");
        row.classList.remove("shake");
        void row.offsetWidth;
        row.classList.add("shake");
      }
    });
    ui.body.append(row, check);
  }

  function renderMatch(task, ui) {
    const left = task.left || [];
    const right = shuffle(task.right || []);
    const grid = el("div", "match-grid");
    const colL = el("div", "match-col");
    const colR = el("div", "match-col");
    let selected = null;
    let found = 0;
    function itemButton(item, side) {
      const b = el("button", "match-item");
      b.type = "button";
      if (item.src || item.emoji) b.append(picture(item.src, item.label, item.emoji));
      b.append(el("span", null, item.label));
      b.addEventListener("click", function () {
        if (b.disabled || ui.box.dataset.solved) return;
        if (side === "left") {
          colL.querySelectorAll("button").forEach(function (x) { if (!x.disabled) x.classList.remove("selected"); });
          b.classList.add("selected");
          selected = item;
          return;
        }
        if (!selected) {
          say(ui.feedback, "bad", "Tap the left side first.");
          return;
        }
        if (item.match === selected.id) {
          b.classList.add("good");
          b.disabled = true;
          const leftBtn = colL.querySelector('[data-id="' + selected.id + '"]');
          if (leftBtn) {
            leftBtn.classList.add("good");
            leftBtn.disabled = true;
          }
          found += 1;
          selected = null;
          tone(true);
          if (found === left.length) {
            say(ui.feedback, "good", "Well done!");
            markSolved(ui.box);
          } else {
            say(ui.feedback, "good", "Yes!");
          }
        } else {
          b.classList.add("bad");
          tone(false);
          say(ui.feedback, "bad", "Try again");
          setTimeout(function () { b.classList.remove("bad"); }, 600);
        }
      });
      return b;
    }
    left.forEach(function (item) {
      const b = itemButton(item, "left");
      b.dataset.id = item.id;
      colL.append(b);
    });
    right.forEach(function (item) { colR.append(itemButton(item, "right")); });
    grid.append(colL, colR);
    ui.body.append(grid);
  }

  function renderBaskets(task, ui) {
    const buckets = task.buckets || [];
    const items = shuffle(task.items || []);
    let selected = null;
    let placed = 0;
    const bank = el("div", "options");
    const row = el("div", "buckets");
    const buttons = {};
    items.forEach(function (item) {
      const b = el("button", "food-btn");
      b.type = "button";
      if (item.src || item.emoji) b.append(picture(item.src, item.label, item.emoji));
      b.append(el("span", null, item.label));
      b.addEventListener("click", function () {
        if (b.disabled) return;
        bank.querySelectorAll("button").forEach(function (x) { x.classList.remove("selected"); });
        b.classList.add("selected");
        selected = { item: item, button: b };
      });
      buttons[item.id] = b;
      bank.append(b);
    });
    buckets.forEach(function (bucket) {
      const zone = el("button", "bucket");
      zone.type = "button";
      zone.append(el("h4", null, bucket.label));
      const hold = el("div", "placed");
      zone.append(hold);
      zone.addEventListener("click", function () {
        if (!selected) {
          say(ui.feedback, "bad", "Tap a picture first.");
          return;
        }
        if (selected.item.bucket === bucket.id) {
          selected.button.disabled = true;
          selected.button.classList.remove("selected");
          const token = el("span", "token");
          if (selected.item.src || selected.item.emoji) token.append(picture(selected.item.src, selected.item.label, selected.item.emoji));
          token.append(el("span", null, selected.item.label));
          hold.append(token);
          placed += 1;
          selected = null;
          tone(true);
          zone.classList.add("good");
          setTimeout(function () { zone.classList.remove("good"); }, 400);
          if (placed === items.length) {
            say(ui.feedback, "good", "Well done!");
            markSolved(ui.box);
          } else {
            say(ui.feedback, "good", "Yes!");
          }
        } else {
          tone(false);
          say(ui.feedback, "bad", "Try again");
          zone.classList.add("bad");
          setTimeout(function () { zone.classList.remove("bad"); }, 500);
        }
      });
      row.append(zone);
    });
    ui.body.append(bank, row);
  }

  function renderOrder(task, ui) {
    const answer = task.answer || [];
    let tiles = shuffle(answer.map(function (word, i) { return { word: word, id: i }; }));
    if (tiles.length > 1 && tiles.map(function (t) { return t.word; }).join(" ") === answer.join(" ")) {
      const first = tiles[0];
      tiles[0] = tiles[1];
      tiles[1] = first;
    }
    const built = [];
    const line = el("div", "sentence");
    const bank = el("div", "chip-row");
    function paint() {
      line.textContent = "";
      built.forEach(function (tile, index) {
        const c = el("button", "chip", tile.word);
        c.type = "button";
        c.addEventListener("click", function () {
          built.splice(index, 1);
          bank.appendChild(tile.btn);
          tile.btn.disabled = false;
          paint();
        });
        line.append(c);
      });
    }
    tiles.forEach(function (tile) {
      const c = el("button", "chip", tile.word);
      c.type = "button";
      tile.btn = c;
      c.addEventListener("click", function () {
        if (c.disabled || ui.box.dataset.solved) return;
        c.disabled = true;
        built.push(tile);
        paint();
      });
      bank.append(c);
    });
    const check = el("button", "check", "Check");
    check.type = "button";
    check.addEventListener("click", function () {
      const got = built.map(function (t) { return t.word; }).join(" ");
      if (got === answer.join(" ")) {
        tone(true);
        say(ui.feedback, "good", "Well done!");
        line.classList.add("good");
        markSolved(ui.box);
        check.disabled = true;
      } else {
        tone(false);
        say(ui.feedback, "bad", "Try again");
        line.classList.remove("shake");
        void line.offsetWidth;
        line.classList.add("shake");
      }
    });
    ui.body.append(el("p", "hint", task.prompt || "Put the words in order."), line, bank, check);
  }

  function renderYesno(task, ui) {
    let left = 0;
    (task.items || []).forEach(function (item) {
      if (!item.given) left += 1;
      const row = el("div", "yesno-row");
      row.append(el("p", null, item.text));
      if (item.given) {
        row.classList.add("good");
        row.append(el("strong", null, item.answer === "no" ? "No." : "Yes."));
        return ui.body.append(row);
      }
      ["yes", "no"].forEach(function (value) {
        const b = el("button", "primary", value === "yes" ? "Yes" : "No");
        b.type = "button";
        b.addEventListener("click", function () {
          if (row.dataset.done) return;
          if (item.answer === value) {
            row.dataset.done = "1";
            row.classList.add("good");
            row.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
            tone(true);
            left -= 1;
            if (left === 0) {
              say(ui.feedback, "good", "Well done!");
              markSolved(ui.box);
            } else say(ui.feedback, "good", "Yes!");
          } else {
            tone(false);
            say(ui.feedback, "bad", "Try again");
            b.classList.add("bad");
            setTimeout(function () { b.classList.remove("bad"); }, 500);
          }
        });
        row.append(b);
      });
      ui.body.append(row);
    });
  }

  function renderScramble(task, ui) {
    let solved = 0;
    (task.items || []).forEach(function (item) {
      const block = el("div", "qblock");
      if (item.prompt) block.append(el("p", "q", item.prompt));
      const top = el("div", "options");
      if (item.src || item.emoji) top.append(picture(item.src, item.answer, item.emoji));
      block.append(top);
      const letters = item.letters ? item.letters.slice() : item.answer.split("");
      let tiles = shuffle(letters.map(function (ch, i) { return { ch: ch, id: i }; }));
      const built = [];
      const line = el("div", "sentence");
      const bank = el("div", "chip-row");
      function paint() {
        line.textContent = "";
        built.forEach(function (tile, index) {
          const c = el("button", "chip", tile.ch);
          c.type = "button";
          c.addEventListener("click", function () {
            if (block.dataset.done) return;
            built.splice(index, 1);
            tile.btn.disabled = false;
            paint();
          });
          line.append(c);
        });
      }
      tiles.forEach(function (tile) {
        const c = el("button", "chip", tile.ch);
        c.type = "button";
        tile.btn = c;
        c.addEventListener("click", function () {
          if (c.disabled || block.dataset.done) return;
          c.disabled = true;
          built.push(tile);
          paint();
        });
        bank.append(c);
      });
      const check = el("button", "check", "Check");
      check.type = "button";
      check.addEventListener("click", function () {
        const got = built.map(function (t) { return t.ch; }).join("");
        if (got.toLowerCase() === item.answer.toLowerCase()) {
          block.dataset.done = "1";
          line.classList.add("good");
          check.disabled = true;
          tone(true);
          solved += 1;
          if (solved === task.items.length) {
            say(ui.feedback, "good", "Well done!");
            markSolved(ui.box);
          } else say(ui.feedback, "good", "Yes!");
        } else {
          tone(false);
          say(ui.feedback, "bad", "Try again");
        }
      });
      block.append(line, bank, check);
      ui.body.append(block);
    });
  }

  function renderMemory(task, ui) {
    const pairs = task.pairs || [];
    let cards = [];
    pairs.forEach(function (text, i) {
      cards.push({ pair: i, text: text, id: i + "a" });
      cards.push({ pair: i, text: text, id: i + "b" });
    });
    cards = shuffle(cards);
    const grid = el("div", "memory-grid");
    let open = [];
    let locked = false;
    let found = 0;
    cards.forEach(function (card) {
      const b = el("button", "mem", "?");
      b.type = "button";
      b.addEventListener("click", function () {
        if (locked || b.classList.contains("open") || b.disabled) return;
        b.classList.add("open");
        b.textContent = card.text;
        open.push({ card: card, button: b });
        if (open.length < 2) return;
        const a = open[0];
        const c = open[1];
        if (a.card.pair === c.card.pair) {
          found += 1;
          a.button.disabled = true;
          c.button.disabled = true;
          open = [];
          tone(true);
          if (found === pairs.length) {
            say(ui.feedback, "good", "Well done! You found your friend.");
            markSolved(ui.box);
          } else say(ui.feedback, "good", "Yes! I have got the same.");
        } else {
          locked = true;
          tone(false);
          say(ui.feedback, "bad", "Try again");
          setTimeout(function () {
            a.button.classList.remove("open");
            c.button.classList.remove("open");
            a.button.textContent = "?";
            c.button.textContent = "?";
            open = [];
            locked = false;
          }, 900);
        }
      });
      grid.append(b);
    });
    ui.body.append(grid);
  }

  function renderGuess(task, ui) {
    const secret = new Set(task.secret || []);
    const found = new Set();
    const boxLine = el("div", "sentence");
    boxLine.append(el("strong", null, "Lunchbox: "));
    const hold = el("span", null, "…");
    boxLine.append(hold);
    const row = el("div", "options");
    (task.choices || []).forEach(function (word) {
      const b = el("button", "opt");
      b.type = "button";
      b.append(el("span", "opt-label", "Have you got " + word + "?"));
      b.addEventListener("click", function () {
        if (b.disabled) return;
        if (secret.has(word)) {
          b.classList.add("good");
          b.disabled = true;
          found.add(word);
          hold.textContent = Array.from(found).join(", ");
          tone(true);
          say(ui.feedback, "good", "Yes, I have.");
          if (found.size === secret.size) {
            say(ui.feedback, "good", "Well done! Yes, I have.");
            markSolved(ui.box);
          }
        } else {
          b.classList.add("bad");
          tone(false);
          say(ui.feedback, "bad", "No, I haven't. Try again");
          setTimeout(function () { b.classList.remove("bad"); }, 700);
        }
      });
      row.append(b);
    });
    ui.body.append(boxLine, row);
  }

  function renderMenu(task, ui) {
    const foods = task.foods || [];
    const meals = task.meals || ["breakfast", "lunch", "dinner"];
    const picks = {};
    meals.forEach(function (meal, index) {
      const block = el("div", "qblock");
      block.append(el("p", "q", "I’ve got … for " + meal + "."));
      const row = el("div", "chip-row");
      foods.forEach(function (food) {
        const b = el("button", "chip", food);
        b.type = "button";
        b.addEventListener("click", function () {
          picks[index] = food;
          row.querySelectorAll("button").forEach(function (x) { x.classList.remove("selected"); });
          b.classList.add("selected");
          if (meals.every(function (_, i) { return picks[i]; })) {
            const lines = meals.map(function (m, i) { return "I’ve got " + picks[i] + " for " + m + "."; });
            say(ui.feedback, "good", lines.join(" "));
            tone(true);
            markSolved(ui.box);
          }
        });
        row.append(b);
      });
      block.append(row);
      ui.body.append(block);
    });
  }

  function renderBoard(task, ui) {
    const squares = task.squares || [];
    const byN = {};
    squares.forEach(function (sq) { byN[sq.n] = sq; });
    let pos = 0;
    const status = el("p", "q", "You are on Start.");
    const dice = el("div", "dice", "Roll two dice.");
    const roll = el("button", "primary", "Roll");
    roll.type = "button";
    const ask = el("div", "qblock");
    const grid = el("div", "board-grid");
    const cells = {};
    const order = ["finish", 22, 21, 20, 16, 17, 18, 19, 15, 14, 13, 12, 8, 9, 10, 11, 7, 6, 5, 4, "start", 1, 2, 3];
    order.forEach(function (n) {
      let label = String(n);
      let small = "";
      if (n === "start") { label = "Start"; }
      else if (n === "finish") { label = "Finish"; }
      else if (byN[n]) small = byN[n].q;
      const cell = el("div", "sq", label);
      if (small) cell.append(el("small", null, small));
      cells[n] = cell;
      grid.append(cell);
    });
    function paint() {
      Object.keys(cells).forEach(function (key) { cells[key].classList.remove("here"); });
      const key = pos === 0 ? "start" : (pos > 22 ? "finish" : pos);
      if (cells[key]) cells[key].classList.add("here");
      status.textContent = pos === 0 ? "You are on Start." : (pos > 22 ? "Finish!" : "You are on square " + pos + ".");
    }
    function showQuestion(n) {
      ask.textContent = "";
      const sq = byN[n];
      if (!sq) return;
      ask.append(el("p", "q", n + ". " + sq.q));
      if (sq.img || sq.emoji) ask.append(picture(sq.img, sq.q, sq.emoji));
      const row = el("div", "options");
      (sq.options || []).forEach(function (opt) {
        const b = el("button", "opt");
        b.type = "button";
        b.append(el("span", "opt-label", opt.label));
        b.addEventListener("click", function () {
          if (opt.ok) {
            b.classList.add("good");
            row.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
            tone(true);
            say(ui.feedback, "good", "Yes!");
            pos = n;
            paint();
            roll.disabled = false;
          } else {
            b.classList.add("bad");
            tone(false);
            say(ui.feedback, "bad", "Try again");
            setTimeout(function () { b.classList.remove("bad"); }, 600);
          }
        });
        row.append(b);
      });
      ask.append(row);
    }
    roll.addEventListener("click", function () {
      if (ui.box.dataset.solved) return;
      const a = 1 + Math.floor(Math.random() * 6);
      const b = 1 + Math.floor(Math.random() * 6);
      const sum = a + b;
      dice.textContent = a + " + " + b + " = " + sum;
      const land = pos + sum;
      roll.disabled = true;
      if (land > 22) {
        pos = 23;
        paint();
        say(ui.feedback, "good", "Well done! Finish!");
        markSolved(ui.box);
        return;
      }
      say(ui.feedback, "good", "Go to square " + land + ".");
      showQuestion(land);
    });
    paint();
    ui.body.append(status, dice, roll, ask, grid);
  }

  const RENDERERS = {
    script: renderScript,
    choice: renderChoice,
    multi: renderMulti,
    match: renderMatch,
    baskets: renderBaskets,
    order: renderOrder,
    yesno: renderYesno,
    scramble: renderScramble,
    memory: renderMemory,
    guess: renderGuess,
    menu: renderMenu,
    board: renderBoard
  };

  function renderTask(task) {
    const ui = taskShell(task);
    const render = RENDERERS[task.kind];
    if (!render) {
      ui.body.append(el("p", null, "This task is not ready yet."));
      return ui.box;
    }
    render(task, ui);
    return ui.box;
  }

  function pageToggle(images) {
    const tools = el("div", "lesson-tools");
    const btn = el("button", "text-btn", "Сторінка підручника");
    btn.type = "button";
    const view = el("div", "page-view hidden");
    (images || []).forEach(function (src) {
      const img = document.createElement("img");
      img.src = src;
      img.alt = "Сторінка підручника";
      view.append(img);
    });
    let open = false;
    btn.addEventListener("click", function () {
      open = !open;
      view.classList.toggle("hidden", !open);
      btn.textContent = open ? "Сховати сторінку" : "Сторінка підручника";
    });
    tools.append(btn);
    return { tools: tools, view: view };
  }

  function renderLesson(lesson) {
    const section = document.createElement("details");
    section.className = "lesson";
    section.id = lesson.id;
    section.open = true;
    const summary = document.createElement("summary");
    summary.append(el("span", "lesson-kicker", lesson.code + " · с. " + lesson.pages));
    summary.append(document.createTextNode(lesson.titleEn + " / " + lesson.titleUk));
    section.append(summary);
    const pages = pageToggle(lesson.pageImages);
    const reset = el("button", "text-btn", "Reset");
    reset.type = "button";
    pages.tools.append(reset);
    const host = el("div", "lesson-host");
    function fill() {
      host.textContent = "";
      (lesson.tasks || []).forEach(function (task) { host.append(renderTask(task)); });
    }
    reset.addEventListener("click", function () {
      fill();
      const banner = section.querySelector(".lesson-banner");
      if (banner) banner.remove();
    });
    section.addEventListener("tasksolved", function () {
      const tasks = host.querySelectorAll(".task");
      const done = host.querySelectorAll(".task[data-solved='1']");
      if (tasks.length && done.length === tasks.length && !section.querySelector(".lesson-banner")) {
        const banner = el("p", "feedback good lesson-banner", "Lesson done. Well done!");
        section.append(banner);
        tone(true);
      }
    });
    fill();
    section.append(pages.tools, pages.view, host);
    return section;
  }

  function header(home) {
    const headerEl = el("header", "site-header");
    const wrap = el("div", "wrap brand");
    const text = el("div");
    text.append(el("p", "eyebrow", "Англійська мова. 2 клас · Губарєва, Павліченко, Залюбовська"));
    if (home) {
      text.append(el("h1", null, "English 2"));
      text.append(el("p", "sub", "Уроки за підручником. 25 хвилин, один на один."));
    } else {
      const unit = window.UNIT;
      text.append(el("h1", null, "Unit " + unit.id + ". " + unit.titleEn));
      text.append(el("p", "sub", unit.titleUk + " · с. " + unit.pages));
    }
    const actions = el("div", "header-actions");
    if (!home) {
      const back = el("a", "ghost", "Усі юніти");
      back.href = "index.html";
      actions.append(back);
    }
    const sound = el("button", "ghost", soundOn ? "Звук: увімкнено" : "Звук: вимкнено");
    sound.type = "button";
    sound.addEventListener("click", function () {
      soundOn = !soundOn;
      sound.textContent = soundOn ? "Звук: увімкнено" : "Звук: вимкнено";
      try { localStorage.setItem("english2-sound", soundOn ? "on" : "off"); } catch (e) { /* ignore */ }
      if (soundOn) tone(true);
    });
    actions.append(sound);
    wrap.append(text, actions);
    headerEl.append(wrap);
    return headerEl;
  }

  function footer() {
    const f = el("footer");
    const wrap = el("div", "wrap");
    wrap.append(el("p", null, "Підручник: Губарєва С. С., Павліченко О. М., Залюбовська Л. В. Англійська мова. 2 клас. Ранок, 2024. Завдання на сайті повторюють програму підручника. Позначка «Підручник, с. …, вправа …» — вправа з книжки. «Додаткова практика до теми» — закріплення, його немає в підручнику."));
    f.append(wrap);
    return f;
  }

  window.renderHome = function () {
    const app = document.getElementById("app");
    app.textContent = "";
    const main = el("main");
    const wrap = el("div", "wrap");
    const note = el("section", "note");
    note.append(el("h2", null, "Для батьків"));
    note.append(el("p", null, "Цей сайт іде за програмою підручника «Англійська мова. 2 клас» (Губарєва С. С., Павліченко О. М., Залюбовська Л. В., видавництво «Ранок», 2024). Кожне завдання з книжки має позначку на кшталт «Підручник, с. 39, вправа 2». Додаткові вправи на закріплення позначені «Додаткова практика до теми»."));
    note.append(el("p", null, "Зараз відкритий Unit 3 «Tasty Food / Смачна їжа» (сторінки 37–54). Інші юніти з’являться пізніше — на картці написано «Скоро»."));
    wrap.append(note);
    wrap.append(el("h2", "section-title", "Юніти"));
    const grid = el("div", "unit-grid");
    window.COURSE.units.forEach(function (unit) {
      const ready = unit.status === "ready" && unit.href;
      const card = el(ready ? "a" : "div", "unit-card " + (ready ? "ready" : "soon"));
      if (ready) card.href = unit.href;
      const num = el("div", "unit-num", String(unit.id));
      card.append(num);
      card.append(el("h2", null, unit.titleEn));
      card.append(el("p", "uk", unit.titleUk));
      card.append(el("p", "pages", "Сторінки " + unit.pages));
      card.append(el("span", "badge" + (ready ? "" : " soon"), ready ? "Відкрито" : "Скоро"));
      grid.append(card);
    });
    wrap.append(grid);
    main.append(wrap);
    app.append(header(true), main, footer());
  };

  window.renderUnit = function () {
    const unit = window.UNIT;
    const app = document.getElementById("app");
    app.textContent = "";
    if (!unit) {
      app.append(el("p", "wrap", "Юніт ще не відкритий."));
      return;
    }
    document.title = "Unit " + unit.id + ". " + unit.titleEn + " / " + unit.titleUk;
    const main = el("main");
    const wrap = el("div", "wrap");
    const note = el("section", "note");
    note.append(el("p", null, unit.intro));
    wrap.append(note);
    const nav = el("nav", "lesson-nav");
    (unit.lessons || []).forEach(function (lesson) {
      const a = el("a", null, lesson.code);
      a.href = "#" + lesson.id;
      a.title = lesson.titleEn;
      nav.append(a);
    });
    const wordsLink = el("a", null, "Words");
    wordsLink.href = "#vocab";
    const quizLink = el("a", null, "Quiz");
    quizLink.href = "#quiz";
    nav.append(wordsLink, quizLink);
    wrap.append(nav);
    (unit.lessons || []).forEach(function (lesson) { wrap.append(renderLesson(lesson)); });

    const vocab = el("section", "block");
    vocab.id = "vocab";
    vocab.append(el("h2", null, "Vocabulary / Словник"));
    vocab.append(el("p", "hint", "Picture and word for Unit 3. Слово і малюнок з теми."));
    vocab.append(el("span", "pill extra", "Додаткова практика до теми"));
    const grid = el("div", "vocab-grid");
    (unit.vocab || []).forEach(function (item) {
      const card = el("div", "vocab-card");
      card.append(picture(item.src, item.word, item.emoji));
      card.append(el("div", null, item.word));
      grid.append(card);
    });
    vocab.append(grid);
    wrap.append(vocab);

    const quiz = el("section", "block");
    quiz.id = "quiz";
    quiz.append(el("h2", null, "Unit 3 Revision"));
    quiz.append(el("p", "hint", "A short quiz for the end of the unit. Короткий тест наприкінці теми."));
    const host = el("div");
    function fillQuiz() {
      host.textContent = "";
      (unit.quiz || []).forEach(function (task) { host.append(renderTask(task)); });
    }
    const reset = el("button", "text-btn", "Reset");
    reset.type = "button";
    reset.addEventListener("click", fillQuiz);
    quiz.append(reset, host);
    fillQuiz();
    wrap.append(quiz);
    main.append(wrap);
    app.append(header(false), main, footer());
  };
})();
