/* Shared slide-deck player. A lesson file sets window.DECK, then this script runs. */
(function () {
  const D = window.DECK;
  if (!D) return;
  const BASE = "../images/";
  function src(name) {
    if (!name) return "";
    if (name.indexOf("/") >= 0) return BASE + name + ".webp";
    return BASE + name + ".webp";
  }
  function el(tag, cls, text) {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function img(name, cls) {
    const i = document.createElement("img");
    i.src = src(name);
    i.alt = "";
    i.className = cls || "food";
    return i;
  }
  function sfx(n) { try { if (window.SFX && SFX[n]) SFX[n](); } catch (e) {} }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const t = a[i]; a[i] = a[j]; a[j] = t;
    }
    return a;
  }
  const PH = {
    egg: "an egg", sausage: "a sausage", cheese: "cheese", bread: "bread",
    cheese_sandwich: "a cheese sandwich", sausage_sandwich: "a sausage sandwich",
    tea: "a cup of tea", milk: "a glass of milk", milk_carton: "a carton of milk",
    biscuits: "biscuits", yoghurt: "yoghurt", jam: "jam", nuts: "nuts",
    chocolate: "chocolate", ice_cream: "ice cream", juice: "juice", water: "water",
    cola: "a glass of cola", lemonade: "a glass of lemonade", pizza: "a pizza",
    cake: "a cake", soup: "soup", meat: "meat", fish: "fish", chicken: "chicken",
    rice: "rice", spaghetti: "spaghetti", salad: "salad", potato: "a potato",
    carrot: "a carrot", cucumber: "a cucumber", cabbage: "a cabbage",
    onion: "an onion", tomato: "a tomato", peas: "peas", apple: "an apple",
    banana: "a banana", pear: "a pear", peach: "a peach", cherries: "cherries",
    kiwi: "a kiwi", orange: "an orange", grapes: "grapes", strawberry: "a strawberry",
    lemon: "a lemon", sandwich: "a sandwich"
  };
  function joinList(ids) {
    const w = ids.map(function (id) { return PH[id] || id.replace(/_/g, " "); });
    if (w.length === 1) return w[0];
    if (w.length === 2) return w[0] + " and " + w[1];
    return w.slice(0, -1).join(", ") + " and " + w[w.length - 1];
  }
  let score = 0;
  const scoreEl = { set: function (n) { score = n; const s = document.getElementById("score"); if (s) s.textContent = score; } };

  function addScore(n) { scoreEl.set(score + n); sfx(n > 0 ? "correct" : "wrong"); }

  function shell(slide, host) {
    if (slide.scene) {
      const bg = el("div", "bg");
      bg.style.backgroundImage = "url('" + src(slide.scene) + "')";
      host.appendChild(bg);
    }
    if (slide.k === "cover" || slide.k === "reward") return host;
    if (slide.warm) host.appendChild(el("div", "ribbon warm", "Warm-up"));
    else if (slide.extra) host.appendChild(el("div", "ribbon extra", "⭐ Додаткова практика"));
    else if (slide.book) host.appendChild(el("div", "ribbon", "📖 Підручник, с. " + slide.book));
    if (slide.title) host.appendChild(el("div", "h", slide.title));
    if (slide.audio) host.appendChild(audioChip(slide.audio));
    return host;
  }
  function audioChip(a) {
    const box = el("div", "audiochip");
    box.appendChild(el("span", null, a.label));
    const tag = document.createElement("audio");
    tag.controls = true;
    tag.preload = "none";
    tag.src = "../audio/" + a.file;
    const back = el("button", "mini", "⟲ 5s");
    back.type = "button";
    back.addEventListener("click", function () { tag.currentTime = Math.max(0, tag.currentTime - 5); sfx("click"); });
    const sp = el("button", "mini", "0.75×");
    sp.type = "button";
    sp.addEventListener("click", function () {
      tag.playbackRate = tag.playbackRate === 1 ? 0.75 : 1;
      sp.textContent = tag.playbackRate === 1 ? "0.75×" : "1×";
      sfx("click");
    });
    box.append(tag, back, sp);
    return box;
  }
  function buttons(parent, mode, handlers) {
    const row = el("div", "btns");
    if (mode === "check") {
      const b = el("button", "btn blue", "🔍 Check");
      b.type = "button";
      b.addEventListener("click", handlers.check);
      row.appendChild(b);
    } else if (mode === "judge") {
      const g = el("button", "btn green", "✔ I said it!");
      const n = el("button", "btn grey", "✘ Not yet");
      g.type = n.type = "button";
      g.addEventListener("click", function () { handlers.judge(true); });
      n.addEventListener("click", function () { handlers.judge(false); });
      row.appendChild(g); row.appendChild(n);
    }
    parent.appendChild(row);
    return row;
  }

  const RENDER = {
    cover: function (host, s) {
      shell(s, host);
      host.classList.add("center");
      const h = el("h1", "title", "Unit 3 · Lesson " + D.n);
      const en = el("div", "h", D.title);
      const chips = el("div", "chips");
      (s.chips || D.chips || []).forEach(function (c) {
        const card = el("div", "card");
        card.appendChild(img(c[0]));
        card.appendChild(el("div", null, c[1]));
        chips.appendChild(card);
      });
      const name = document.createElement("input");
      name.className = "name";
      name.id = "pupilName";
      name.maxLength = 16;
      name.placeholder = "Your name (optional)";
      const go = el("button", "btn green", "▶ Start");
      go.type = "button";
      go.addEventListener("click", function () { sfx("click"); window.__deck.go(1); });
      host.append(h, en, chips, name, go);
    },
    reward: function (host, s) {
      shell(s, host);
      const curtain = el("div"); curtain.id = "curtain";
      curtain.appendChild(el("div")); curtain.appendChild(el("div"));
      const notes = el("div", "fall"); notes.id = "notes";
      const poster = el("div", "poster");
      const nm = (document.getElementById("pupilName") && document.getElementById("pupilName").value.trim()) || "You";
      poster.appendChild(el("h2", null, "Great job, " + nm + "!"));
      const line = el("div", null, s.line || D.poster || "Well done!");
      line.style.fontWeight = "800";
      line.style.fontSize = "clamp(16px,2.8*var(--u),34px)";
      poster.appendChild(line);
      const strip = el("div", "strip");
      (s.strip || D.strip || []).forEach(function (n) { strip.appendChild(img(n)); });
      poster.appendChild(strip);
      const trophy = img(s.trophy || "trophy");
      trophy.style.height = "calc(10*var(--u))";
      poster.appendChild(trophy);
      const sc = el("div", null, "");
      sc.id = "rewardScore";
      sc.style.fontWeight = "800";
      poster.appendChild(sc);
      const row = el("div", "btns");
      const again = el("button", "btn grey", "↺ Play again");
      again.type = "button";
      again.addEventListener("click", function () { location.reload(); });
      row.appendChild(again);
      if (D.next) {
        const nx = el("a", "btn green", "Next lesson ▶");
        nx.href = D.next;
        nx.style.textDecoration = "none";
        row.appendChild(nx);
      }
      host.append(curtain, notes, poster, row);
      host._open = function () {
        sc.textContent = "⭐ " + score;
        sfx("fanfare");
        setTimeout(function () { sfx("whoosh"); curtain.classList.add("open"); }, 250);
        for (let i = 0; i < 18; i++) {
          const e = document.createElement("i");
          e.textContent = ["⭐", "🎉", "🍎", "🍓", "⭐"][i % 5];
          e.style.left = Math.random() * 100 + "%";
          e.style.animationDuration = (3 + Math.random() * 3) + "s";
          e.style.animationDelay = Math.random() * 1.5 + "s";
          e.style.fontSize = "clamp(18px,3*var(--u),40px)";
          notes.appendChild(e);
        }
      };
    },
    flash: function (host, s) {
      shell(s, host);
      host.appendChild(el("div", "hint", (s.prompt || "Say the word.") + " Tap a card to see it."));
      const grid = el("div", "flipgrid");
      const n = (s.cards || []).length;
      const cols = n <= 3 ? n : n <= 4 ? 4 : n <= 6 ? 3 : 4;
      grid.style.gridTemplateColumns = "repeat(" + Math.max(cols, 1) + ",1fr)";
      (s.cards || []).forEach(function (c) {
        const b = el("button", "flipcard");
        b.type = "button";
        if (c.img) b.appendChild(img(c.img));
        const said = el("div", "said", c.say);
        b.appendChild(said);
        b.addEventListener("click", function () {
          b.classList.toggle("open");
          sfx(b.classList.contains("open") ? "flip" : "pop");
        });
        grid.appendChild(b);
      });
      host.appendChild(grid);
    },
    pick: function (host, s) {
      shell(s, host);
      const wrap = el("div", "qstack");
      (s.qs || []).forEach(function (q) {
        const block = el("div", "qrow");
        const lab = el("div", "qlab", q.q);
        (q.pics || []).forEach(function (name) {
          const im = img(name, "food");
          im.style.height = "calc(4.2*var(--u))";
          im.style.width = "calc(4.2*var(--u))";
          lab.appendChild(im);
        });
        const opts = el("div", "opts");
        let tries = 0;
        q.opts.forEach(function (o) {
          const b = el("button", "opt");
          b.type = "button";
          (o.imgs || (o.img ? [o.img] : [])).forEach(function (name) { b.appendChild(img(name)); });
          if (o.label) b.appendChild(el("span", null, o.label));
          b.addEventListener("click", function () {
            if (block.dataset.done) return;
            if (o.ok) {
              b.classList.add("good");
              block.dataset.done = "1";
              sfx("correct");
              opts.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
              if (q.say) lab.textContent = q.say;
            } else {
              tries++;
              b.classList.add("bad");
              sfx("wrong");
              setTimeout(function () { b.classList.remove("bad"); }, 350);
              if (tries >= 2) {
                q.opts.forEach(function (op, i) {
                  const btn = opts.querySelectorAll("button")[i];
                  btn.disabled = true;
                  if (op.ok) btn.classList.add("good");
                });
                block.dataset.done = "1";
                if (q.say) lab.textContent = q.say;
              }
            }
          });
          opts.appendChild(b);
        });
        block.append(lab, opts);
        wrap.appendChild(block);
      });
      host.appendChild(wrap);
    },
    match: function (host, s) {
      shell(s, host);
      const cols = el("div", "cols");
      const L = el("div", "col");
      const R = el("div", "col");
      let sel = null, found = 0;
      const colours = ["#1f9d55", "#1f6fe0", "#e0452b", "#b15cff", "#e08a00", "#0e8a8a"];
      const ans = el("div", "ans");
      function paint(item, side) {
        const b = el("button", "mitem");
        b.type = "button";
        if (item.img) {
          const im = img(item.img, item.img.indexOf("characters/") === 0 ? "actor" : "food");
          im.style.height = "calc(6*var(--u))";
          im.style.width = "calc(6*var(--u))";
          b.appendChild(im);
        }
        b.appendChild(el("span", null, item.label || ""));
        b.addEventListener("click", function () {
          if (b.disabled) return;
          if (side === "L") {
            L.querySelectorAll("button").forEach(function (x) { if (!x.disabled) x.classList.remove("sel"); });
            b.classList.add("sel");
            sel = { id: item.id, btn: b };
            sfx("pop");
            return;
          }
          if (!sel) return;
          if (item.id === sel.id) {
            const col = colours[found % colours.length];
            b.style.background = sel.btn.style.background = col;
            b.style.color = sel.btn.style.color = "#fff";
            b.disabled = sel.btn.disabled = true;
            b.classList.add("lock"); sel.btn.classList.add("lock");
            found++;
            sfx("correct"); addScore(1);
            sel = null;
            if (found === s.left.length) {
              ans.textContent = s.model || "Well done!";
              ans.classList.add("on");
            }
          } else {
            b.classList.add("bad");
            sfx("wrong");
            setTimeout(function () { b.classList.remove("bad"); }, 350);
          }
        });
        return b;
      }
      s.left.forEach(function (it) { L.appendChild(paint(it, "L")); });
      shuffle(s.right).forEach(function (it) { R.appendChild(paint(it, "R")); });
      cols.append(L, R);
      host.append(cols, ans);
    },
    goals: function (host, s) {
      shell(s, host);
      host.appendChild(el("div", "h", "Today I will…"));
      const list = el("div", "goals");
      (s.goals || []).forEach(function (g) {
        const row = el("div", "goal");
        if (g.img) row.appendChild(img(g.img));
        row.appendChild(el("div", null, g.text));
        list.appendChild(row);
      });
      host.appendChild(list);
      if (s.pattern) host.appendChild(el("div", "pattern", s.pattern));
      if (s.chips && s.chips.length) {
        const chips = el("div", "chips");
        s.chips.forEach(function (name) {
          const card = el("div", "card");
          card.style.width = "calc(9*var(--u))";
          card.style.height = "calc(9*var(--u))";
          card.appendChild(img(name));
          chips.appendChild(card);
        });
        host.appendChild(chips);
      }
    },
    type: function (host, s) {
      shell(s, host);
      const grid = el("div", "typegrid");
      const n = (s.items || []).length;
      grid.style.gridTemplateColumns = "repeat(" + (n > 4 ? 3 : 2) + ",1fr)";
      const jobs = [];
      function norm(v) { return (v || "").replace(/\s+/g, " ").trim().toLowerCase(); }
      (s.items || []).forEach(function (it) {
        const cell = el("div", "typecell");
        if (it.img) cell.appendChild(img(it.img));
        if (it.answer) {
          cell.appendChild(el("div", null, (it.before || "") + " ___ " + (it.after || "")));
          const input = document.createElement("input");
          input.className = "gapin";
          input.autocomplete = "off";
          input.spellcheck = false;
          input.setAttribute("aria-label", "Type here");
          cell.appendChild(input);
          jobs.push({ kind: "gap", input: input, answer: it.answer });
        } else {
          const chars = it.word.toLowerCase().split("");
          const show = (it.show || "_".repeat(chars.length)).split("");
          const row = el("div", "letters");
          const inputs = [];
          show.forEach(function (ch, i) {
            const input = document.createElement("input");
            input.maxLength = 1;
            input.autocomplete = "off";
            input.spellcheck = false;
            input.dataset.letter = chars[i] || "";
            input.setAttribute("aria-label", "Letter " + (i + 1));
            if (ch !== "_") { input.value = ch; input.disabled = true; input.classList.add("given"); }
            input.addEventListener("input", function () {
              input.value = (input.value || "").slice(-1);
              const nxt = inputs.slice(i + 1).find(function (x) { return !x.disabled; });
              if (input.value && nxt) nxt.focus();
            });
            input.addEventListener("keydown", function (e) {
              if (e.key === "Backspace" && !input.value) {
                const prev = inputs.slice(0, i).reverse().find(function (x) { return !x.disabled; });
                if (prev) prev.focus();
              }
            });
            inputs.push(input);
            row.appendChild(input);
          });
          cell.appendChild(row);
          jobs.push({ kind: "letters", inputs: inputs });
        }
        grid.appendChild(cell);
      });
      const hint = el("div", "hint", "Type, then press Check.");
      const bt = el("div", "btns");
      const check = el("button", "btn blue", "🔍 Check");
      const reveal = el("button", "btn grey", "Show answer");
      check.type = reveal.type = "button";
      check.addEventListener("click", function () {
        let all = true;
        jobs.forEach(function (job) {
          if (job.kind === "gap") {
            const ok = norm(job.input.value) === norm(job.answer);
            job.input.classList.toggle("ok", ok);
            job.input.classList.toggle("bad", !ok);
            if (!ok) all = false;
          } else {
            job.inputs.forEach(function (input) {
              if (input.disabled && input.classList.contains("given")) return;
              const ok = norm(input.value) === input.dataset.letter;
              input.classList.toggle("ok", ok);
              input.classList.toggle("bad", !ok);
              if (!ok) all = false;
            });
          }
        });
        if (all) { addScore(2); hint.textContent = "Well done!"; }
        else { sfx("wrong"); hint.textContent = "Try again."; }
      });
      reveal.addEventListener("click", function () {
        jobs.forEach(function (job) {
          if (job.kind === "gap") { job.input.value = job.answer; job.input.classList.add("ok"); job.input.classList.remove("bad"); }
          else job.inputs.forEach(function (input) { input.value = input.dataset.letter; input.classList.add("ok"); input.classList.remove("bad"); });
        });
        sfx("pop");
      });
      bt.append(check, reveal);
      host.append(grid, hint, bt);
    },
    role: function (host, s) {
      shell(s, host);
      if (s.audio) {
        const grid = el("div", "comic");
        const count = s.lines.length;
        grid.style.fontSize = count > 10 ? "clamp(11px,1.35*var(--u),17px)" : count > 6 ? "clamp(13px,1.65*var(--u),22px)" : "clamp(15px,2.1*var(--u),28px)";
        s.lines.forEach(function (line) {
          const cell = el("div", "comic-line");
          const face = line.left || line.right;
          if (face) cell.appendChild(img(face, "actor"));
          const b = el("div", "bubble");
          if (line.who) b.appendChild(el("small", null, line.who));
          b.appendChild(document.createTextNode(line.text));
          cell.appendChild(b);
          grid.appendChild(cell);
        });
        host.appendChild(grid);
        requestAnimationFrame(function () {
          if (grid.scrollHeight > grid.clientHeight + 4) {
            const scale = grid.clientHeight / grid.scrollHeight;
            grid.style.transform = "scale(" + scale + ")";
            grid.style.transformOrigin = "top center";
          }
        });
        return;
      }
      let i = 0, swapped = false;
      const sides = el("div", "sides");
      const left = el("div", "side");
      const right = el("div", "side");
      const bubbles = el("div", "bubbles");
      const row = el("div", "btns");
      const next = el("button", "btn blue", "Next line ▶");
      const swap = el("button", "btn", "⇄ Swap roles");
      next.type = swap.type = "button";
      function draw() {
        const line = s.lines[i];
        left.innerHTML = ""; right.innerHTML = "";
        const imL = line.left ? img(line.left, "actor") : null;
        const imR = line.right ? img(line.right, "actor") : null;
        if (imL) left.appendChild(imL);
        if (imR) right.appendChild(imR);
        const star = el("div", "star", "⭐");
        (swapped ? right : left).appendChild(star);
        bubbles.innerHTML = "";
        const b = el("div", "bubble" + (line.me ? " me" : ""));
        if (line.who) b.appendChild(el("small", null, line.who));
        b.appendChild(document.createTextNode(line.text));
        bubbles.appendChild(b);
      }
      next.addEventListener("click", function () {
        sfx("click");
        if (i < s.lines.length - 1) { i++; draw(); }
        else next.disabled = true;
      });
      swap.addEventListener("click", function () { swapped = !swapped; sfx("pop"); draw(); });
      row.append(swap, next);
      sides.append(left, right);
      host.append(sides, bubbles, row);
      draw();
    },
    order: function (host, s) {
      shell(s, host);
      const stack = el("div", "qstack");
      (s.sentences || []).forEach(function (sentence) {
        const words = sentence.replace(/[.!?]+$/, "").split(/\s+/);
        const box = el("div", "orow");
        const slots = el("div", "slots");
        const pool = el("div", "pool");
        let built = [];
        const bag = shuffle(words.map(function (w, i) { return { w: w, i: i }; }));
        function paint() {
          slots.innerHTML = "";
          built.forEach(function (item, idx) {
            const t = el("button", "tile", item.w);
            t.type = "button";
            t.addEventListener("click", function () {
              if (box.dataset.done) return;
              built.splice(idx, 1);
              paint();
              refill();
            });
            slots.appendChild(t);
          });
        }
        function refill() {
          pool.innerHTML = "";
          bag.forEach(function (item) {
            if (built.indexOf(item) >= 0) return;
            const t = el("button", "tile", item.w);
            t.type = "button";
            t.addEventListener("click", function () {
              if (box.dataset.done) return;
              built.push(item);
              sfx("pop");
              paint();
              refill();
              if (built.length === words.length) {
                const got = built.map(function (x) { return x.w; }).join(" ");
                if (got === words.join(" ")) {
                  box.dataset.done = "1";
                  box.style.outline = "3px solid #3fd38a";
                  sfx("correct");
                  addScore(1);
                } else {
                  sfx("wrong");
                  built = [];
                  paint();
                  refill();
                }
              }
            });
            pool.appendChild(t);
          });
        }
        paint();
        refill();
        box.append(slots, pool);
        stack.appendChild(box);
      });
      host.appendChild(stack);
    },
    gap: function (host, s) {
      shell(s, host);
      const stack = el("div", "qstack");
      (s.items || []).forEach(function (it) {
        const row = el("div", "grow");
        if (it.img) row.appendChild(img(it.img));
        const lab = el("div", "qlab", (it.before || "") + " ___ " + (it.after || ""));
        const bank = el("div", "opts");
        let tries = 0;
        shuffle(it.options || []).forEach(function (op) {
          const b = el("button", "tile", op);
          b.type = "button";
          b.addEventListener("click", function () {
            if (row.dataset.done) return;
            if (op === it.ok) {
              row.dataset.done = "1";
              lab.textContent = ((it.before || "") + " " + it.ok + " " + (it.after || "")).replace(/\s+/g, " ").trim();
              bank.innerHTML = "";
              sfx("correct");
              addScore(1);
            } else {
              tries++;
              b.classList.add("bad");
              sfx("wrong");
              setTimeout(function () { b.classList.remove("bad"); }, 300);
              if (tries >= 2) {
                row.dataset.done = "1";
                lab.textContent = ((it.before || "") + " " + it.ok + " " + (it.after || "")).replace(/\s+/g, " ").trim();
                bank.innerHTML = "";
              }
            }
          });
          bank.appendChild(b);
        });
        row.append(lab, bank);
        stack.appendChild(row);
      });
      host.appendChild(stack);
    },
    sort: function (host, s) {
      shell(s, host);
      const zones = el("div", "zones");
      const tray = el("div", "tray");
      const hint = el("div", "hint", s.personal ? "Tap a picture, then a basket. Say the sentence." : "Tap a picture, then the right basket.");
      const ans = el("div", "ans");
      let picked = null;
      const made = {};
      s.zones.forEach(function (z) {
        const zone = el("button", "zone");
        zone.type = "button";
        zone.appendChild(el("h3", null, z.label));
        const bin = el("div", "bin");
        zone.appendChild(bin);
        zone.addEventListener("click", function () {
          if (!picked) return;
          const ok = s.personal || picked.zone === z.id;
          if (!ok) {
            sfx("wrong");
            zone.classList.add("bad");
            setTimeout(function () { zone.classList.remove("bad"); }, 350);
            return;
          }
          sfx("correct");
          const chip = picked.el;
          bin.appendChild(chip);
          const word = picked.word || picked.label;
          let say = "I like " + word + ".";
          if (z.id === "dont" || z.id === "no") say = "I don't like " + word + ".";
          else if (z.id === "girl") say = "The girl has got a " + picked.label + ".";
          else if (z.id === "boy") say = "The boy has got a " + picked.label + ".";
          else if (z.id !== "like") say = "A " + z.label + " " + picked.label + ".";
          ans.textContent = say;
          ans.classList.add("on");
          made[picked.id] = true;
          picked = null;
          addScore(1);
          if (Object.keys(made).length === s.items.length) hint.textContent = "Well done!";
        });
        zones.appendChild(zone);
      });
      s.items.forEach(function (it) {
        const c = el("button", "chip");
        c.type = "button";
        c.appendChild(img(it.img));
        c.appendChild(el("span", null, it.label));
        c.addEventListener("click", function (e) {
          e.stopPropagation();
          tray.querySelectorAll(".chip").forEach(function (x) { x.style.outline = ""; });
          c.style.outline = "4px solid #ffd23f";
          picked = { id: it.img, zone: it.zone, label: it.label, word: it.word, el: c };
          sfx("pop");
        });
        tray.appendChild(c);
      });
      if (s.bookKey) {
        const key = el("button", "btn grey", "Book key");
        key.type = "button";
        key.addEventListener("click", function () {
          sfx("click");
          hint.textContent = s.bookKey;
        });
        host.appendChild(key);
      }
      host.append(zones, tray, ans, hint);
    },
    build: function (host, s) {
      shell(s, host);
      let round = 0;
      const line = el("div", "qbox", "Choose 2 or 3 things.");
      const plate = el("div", "plate");
      const bank = el("div", "tray");
      const ans = el("div", "ans");
      const bt = el("div", "btns");
      let chosen = [];
      function phrase() {
        return "I have got " + joinList(chosen) + (s.tail || " for breakfast. It's tasty!");
      }
      function paint() {
        plate.innerHTML = "";
        chosen.forEach(function (id) { plate.appendChild(img(id)); });
        if (chosen.length) line.textContent = phrase();
        else line.textContent = "Choose 2 or 3 things.";
      }
      s.bank.forEach(function (id) {
        const c = el("button", "chip");
        c.type = "button";
        c.appendChild(img(id));
        c.addEventListener("click", function () {
          const i = chosen.indexOf(id);
          if (i >= 0) chosen.splice(i, 1);
          else if (chosen.length < (s.max || 3)) chosen.push(id);
          sfx("pop");
          paint();
          bt.innerHTML = "";
          if (chosen.length >= (s.min || 2)) {
            const check = el("button", "btn blue", "🔍 Check");
            check.type = "button";
            check.addEventListener("click", function () {
              ans.textContent = phrase();
              ans.classList.add("on");
              sfx("flip");
              bt.innerHTML = "";
              const ok = el("button", "btn green", "✔ I said it!");
              ok.type = "button";
              ok.addEventListener("click", function () {
                addScore(2);
                round++;
                chosen = [];
                ans.classList.remove("on");
                if (round >= (s.rounds || 3)) { line.textContent = "Well done!"; bank.style.display = "none"; plate.innerHTML = ""; bt.innerHTML = ""; }
                else { paint(); bt.innerHTML = ""; }
              });
              bt.appendChild(ok);
            });
            bt.appendChild(check);
          }
        });
        bank.appendChild(c);
      });
      host.append(line, plate, bank, ans, bt);
    },
    phonics: function (host, s) {
      shell(s, host);
      const wrap = el("div", "phon");
      s.blocks.forEach(function (b) {
        const card = el("div", "card");
        card.style.justifyContent = "flex-start";
        card.style.overflow = "auto";
        card.appendChild(el("div", "sound", b.sound));
        const pics = el("div", "strip");
        (b.pics || []).forEach(function (p) { pics.appendChild(img(p)); });
        card.appendChild(pics);
        card.appendChild(el("div", null, b.words));
        (b.lines || []).forEach(function (ln) {
          const p = el("div", null, ln);
          p.style.fontWeight = "800";
          p.style.fontSize = "clamp(14px,2.2*var(--u),26px)";
          card.appendChild(p);
        });
        wrap.appendChild(card);
      });
      const hint = el("div", "hint", "Read with your teacher. Then say: I said it!");
      const bt = el("div");
      buttons(bt, "judge", { judge: function (ok) { if (ok) addScore(2); hint.textContent = ok ? "Great reading!" : "Let's read once more."; } });
      host.append(wrap, hint, bt);
    },
    mem: function (host, s) {
      shell(s, host);
      const pairs = s.pairs;
      let cards = [];
      pairs.forEach(function (p, i) {
        cards.push({ k: i, kind: "img", img: p.img });
        cards.push({ k: i, kind: "word", word: p.word });
      });
      cards = shuffle(cards);
      const cols = cards.length > 8 ? 4 : 3;
      const grid = el("div", "grid");
      grid.style.gridTemplateColumns = "repeat(" + cols + ",1fr)";
      let open = [], lock = false, found = 0;
      const hint = el("div", "hint", "Find the picture and the word. Read the word.");
      cards.forEach(function (c) {
        const b = el("button", "mcard back", "?");
        b.type = "button";
        b.addEventListener("click", function () {
          if (lock || b.classList.contains("open") || b.disabled) return;
          b.classList.remove("back");
          b.classList.add("open");
          b.textContent = "";
          if (c.kind === "img") b.appendChild(img(c.img));
          else b.textContent = c.word;
          sfx("flip");
          open.push({ c: c, b: b });
          if (open.length < 2) return;
          const A = open[0], B = open[1];
          if (A.c.k === B.c.k && A.c.kind !== B.c.kind) {
            found++;
            A.b.disabled = B.b.disabled = true;
            open = [];
            addScore(1);
            const word = A.c.word || B.c.word;
            hint.textContent = "Read: " + word;
            if (found === pairs.length) hint.textContent = "Well done! " + word;
          } else {
            lock = true;
            sfx("wrong");
            setTimeout(function () {
              [A, B].forEach(function (x) {
                x.b.classList.add("back");
                x.b.classList.remove("open");
                x.b.textContent = "?";
              });
              open = []; lock = false;
            }, 700);
          }
        });
        grid.appendChild(b);
      });
      host.append(grid, hint);
    },
    scramble: function (host, s) {
      shell(s, host);
      const stack = el("div", "qstack");
      (s.items || []).forEach(function (it) {
        const row = el("div", "grow");
        row.appendChild(img(it.img));
        const slots = el("div", "slots");
        const pool = el("div", "pool");
        const letters = it.letters.slice();
        let built = [];
        const bag = shuffle(letters.map(function (ch, i) { return { ch: ch, i: i }; }));
        function paint() {
          slots.innerHTML = "";
          built.forEach(function (item, idx) {
            const t = el("button", "tile", item.ch);
            t.type = "button";
            t.addEventListener("click", function () { if (row.dataset.done) return; built.splice(idx, 1); paint(); refill(); });
            slots.appendChild(t);
          });
        }
        function refill() {
          pool.innerHTML = "";
          bag.forEach(function (item) {
            if (built.indexOf(item) >= 0) return;
            const t = el("button", "tile", item.ch);
            t.type = "button";
            t.addEventListener("click", function () {
              if (row.dataset.done) return;
              built.push(item);
              paint();
              refill();
              if (built.length === letters.length) {
                const got = built.map(function (x) { return x.ch; }).join("");
                if (got === it.word) { row.dataset.done = "1"; sfx("correct"); addScore(1); }
                else { sfx("wrong"); built = []; paint(); refill(); }
              }
            });
            pool.appendChild(t);
          });
        }
        paint(); refill();
        const col = el("div");
        col.style.flex = "1";
        col.append(slots, pool);
        row.appendChild(col);
        stack.appendChild(row);
      });
      host.appendChild(stack);
    },
    speed: function (host, s) {
      s.prompt = s.prompt || "Say the word, then tap the card.";
      RENDER.flash(host, s);
    },
    spot: function (host, s) {
      shell(s, host);
      const pool = (s.pool || []).slice();
      const set = shuffle(pool).slice(0, Math.min(6, pool.length));
      const hidden = set[Math.floor(Math.random() * set.length)];
      const grid = el("div", "flipgrid");
      grid.style.gridTemplateColumns = "repeat(3,1fr)";
      set.forEach(function (id) {
        const cell = el("div", "flipcard");
        if (id === hidden) cell.appendChild(el("div", "said", "?"));
        else cell.appendChild(img(id));
        grid.appendChild(cell);
      });
      const bank = el("div", "pool");
      let tries = 0;
      shuffle(set).forEach(function (id) {
        const b = el("button", "tile", PH[id] || id);
        b.type = "button";
        b.addEventListener("click", function () {
          if (bank.dataset.done) return;
          if (id === hidden) {
            bank.dataset.done = "1";
            grid.querySelectorAll(".flipcard").forEach(function (cell, i) {
              if (set[i] === hidden) { cell.innerHTML = ""; cell.appendChild(img(hidden)); }
            });
            b.classList.add("good");
            sfx("correct");
            addScore(2);
          } else {
            tries++;
            b.classList.add("bad");
            sfx("wrong");
            setTimeout(function () { b.classList.remove("bad"); }, 300);
          }
        });
        bank.appendChild(b);
      });
      host.append(el("div", "hint", "What's missing? Tap the word."), grid, bank);
    },
    multi: function (host, s) {
      shell(s, host);
      const q = el("div", "qbox", s.q);
      const opts = el("div", "optgrid");
      const cols = s.opts.length > 6 ? 4 : s.opts.length > 4 ? 3 : Math.max(s.opts.length, 1);
      opts.style.gridTemplateColumns = "repeat(" + cols + ",1fr)";
      const ans = el("div", "ans");
      const hint = el("div", "hint", "Tap every picture you hear, then Check.");
      let tries = 0;
      const picked = {};
      s.opts.forEach(function (o, i) {
        const b = el("button", "opt");
        b.type = "button";
        b.appendChild(img(o.img));
        b.appendChild(el("span", null, o.label));
        b.addEventListener("click", function () {
          if (b.disabled) return;
          picked[i] = !picked[i];
          b.classList.toggle("sel", !!picked[i]);
          b.style.outline = picked[i] ? "4px solid #ffd23f" : "";
          sfx("pop");
        });
        opts.appendChild(b);
      });
      const check = el("button", "btn blue", "🔍 Check");
      check.type = "button";
      check.addEventListener("click", function () {
        let ok = true;
        s.opts.forEach(function (o, i) { if (!!o.ok !== !!picked[i]) ok = false; });
        if (ok) {
          sfx("correct"); addScore(2);
          ans.textContent = s.say || "Yes!";
          ans.classList.add("on");
          opts.querySelectorAll("button").forEach(function (b, i) { b.disabled = true; if (s.opts[i].ok) b.classList.add("good"); });
          hint.textContent = "Say the sentence.";
        } else {
          tries++;
          sfx("wrong");
          hint.textContent = "Try again.";
          if (tries >= 2) {
            opts.querySelectorAll("button").forEach(function (b, i) { b.disabled = true; if (s.opts[i].ok) b.classList.add("good"); });
            ans.textContent = s.say || "";
            ans.classList.add("on");
          }
        }
      });
      host.append(q, opts, ans, hint, check);
    },
    guess: function (host, s) {
      shell(s, host);
      let secret = s.secret.slice();
      let found = {};
      const box = el("div", "plate");
      const q = el("div", "qbox", "Have you got … ?");
      const bank = el("div", "tray");
      const ans = el("div", "ans");
      function refill() {
        bank.innerHTML = "";
        s.choices.forEach(function (c) {
          const b = el("button", "chip");
          b.type = "button";
          b.appendChild(img(c.img));
          b.appendChild(el("span", null, c.label));
          b.addEventListener("click", function () {
            if (b.disabled) return;
            const yes = secret.indexOf(c.id) >= 0;
            ans.textContent = "Have you got " + c.ask + "? — " + (yes ? "Yes, I have." : "No, I haven't.");
            ans.classList.add("on");
            if (yes) {
              b.disabled = true;
              found[c.id] = true;
              box.appendChild(img(c.img));
              sfx("correct"); addScore(1);
              if (Object.keys(found).length === secret.length) {
                q.textContent = "The lunchbox is full!";
              }
            } else sfx("wrong");
          });
          bank.appendChild(b);
        });
      }
      const again = el("button", "btn", "Round 2");
      again.type = "button";
      again.addEventListener("click", function () {
        const ids = shuffle(s.choices.map(function (c) { return c.id; })).slice(0, 3);
        secret = ids; found = {}; box.innerHTML = ""; ans.classList.remove("on");
        q.textContent = "A new lunchbox. Ask again!";
        refill();
        sfx("whoosh");
      });
      host.append(q, box, bank, ans, again);
      refill();
    },
    yesno: function (host, s) {
      shell(s, host);
      const grid = el("div", "ynogrid");
      const n = (s.cards || []).length;
      grid.style.gridTemplateColumns = "repeat(" + (n > 4 ? 3 : 2) + ",1fr)";
      (s.cards || []).forEach(function (c) {
        const card = el("div", "ynocard");
        if (c.img) card.appendChild(img(c.img));
        card.appendChild(el("p", null, c.q));
        const row = el("div", "btns");
        [["Yes, I do.", "yes", "yes"], ["No, I don't.", "no", "no"]].forEach(function (pair) {
          const b = el("button", "mini2 " + pair[2], pair[0]);
          b.type = "button";
          b.addEventListener("click", function () {
            if (card.dataset.done) return;
            const good = c.any || c.answer === pair[1];
            if (good) {
              card.dataset.done = "1";
              b.classList.add("good");
              sfx("correct");
              addScore(1);
            } else {
              sfx("wrong");
              b.classList.add("bad");
              setTimeout(function () { b.classList.remove("bad"); }, 300);
            }
          });
          row.appendChild(b);
        });
        card.appendChild(row);
        grid.appendChild(card);
      });
      host.appendChild(grid);
    },
    count: function (host, s) {
      shell(s, host);
      const stack = el("div", "qstack");
      const words = ["","one","two","three","four","five","six","seven","eight","nine","ten","eleven","twelve","thirteen","fourteen","fifteen","sixteen","seventeen","eighteen","nineteen","twenty"];
      (s.items || []).forEach(function (it) {
        const row = el("div", "grow");
        const pics = el("div", "strip");
        for (let i = 0; i < it.n; i++) pics.appendChild(img(it.img));
        const bank = el("div", "opts");
        let tries = 0;
        (it.options || []).forEach(function (op) {
          const b = el("button", "tile", op.label);
          b.type = "button";
          b.addEventListener("click", function () {
            if (row.dataset.done) return;
            if (op.ok) { row.dataset.done = "1"; sfx("correct"); addScore(1); b.classList.add("good"); }
            else { tries++; sfx("wrong"); b.classList.add("bad"); setTimeout(function () { b.classList.remove("bad"); }, 300); }
          });
          bank.appendChild(b);
        });
        row.append(pics, bank);
        stack.appendChild(row);
      });
      host.appendChild(stack);
    },
    price: function (host, s) {
      shell(s, host);
      host.appendChild(el("div", "hint", "How much is it? Tap a card."));
      const grid = el("div", "pricegrid");
      const n = (s.items || []).length;
      grid.style.gridTemplateColumns = "repeat(" + (n > 3 ? 3 : Math.max(n, 1)) + ",1fr)";
      (s.items || []).forEach(function (it) {
        const card = el("button", "pricecard");
        card.type = "button";
        card.appendChild(img(it.img));
        card.appendChild(el("div", "tag", it.tag));
        const say = el("div", null, "");
        card.appendChild(say);
        card.addEventListener("click", function () {
          say.textContent = it.say;
          card.disabled = true;
          sfx("flip");
          addScore(1);
        });
        grid.appendChild(card);
      });
      host.appendChild(grid);
    },

    check: function (host, s) {
      shell(s, host);
      host.appendChild(el("div", "h", "I can…"));
      const stack = el("div", "qstack");
      (s.items || []).forEach(function (it) {
        const row = el("div", "qrow");
        const lab = el("div", "qlab", it.q);
        if (it.img) {
          const im = img(it.img);
          im.style.height = "calc(4.5*var(--u))";
          im.style.width = "calc(4.5*var(--u))";
          lab.appendChild(im);
        }
        const opts = el("div", "opts");
        let tries = 0;
        (it.opts || []).forEach(function (label, i) {
          const b = el("button", "opt");
          b.type = "button";
          b.appendChild(el("span", null, label));
          b.addEventListener("click", function () {
            if (row.dataset.done) return;
            const good = (it.ok === i) || (it.answer && label === it.answer);
            if (good) {
              row.dataset.done = "1";
              b.classList.add("good");
              sfx("correct");
              addScore(1);
              opts.querySelectorAll("button").forEach(function (x) { x.disabled = true; });
            } else {
              tries++;
              b.classList.add("bad");
              sfx("wrong");
              setTimeout(function () { b.classList.remove("bad"); }, 300);
              if (tries >= 2) {
                row.dataset.done = "1";
                opts.querySelectorAll("button").forEach(function (x, j) {
                  x.disabled = true;
                  if (j === it.ok) x.classList.add("good");
                });
              }
            }
          });
          opts.appendChild(b);
        });
        row.append(lab, opts);
        stack.appendChild(row);
      });
      host.appendChild(stack);
    },
  };

  const stage = document.getElementById("stage");
  document.body.style.background = D.letterbox || "#2a1408";
  stage.style.background = D.gradient;

  const top = el("header", "top");
  const back = el("span");
  back.style.display = "flex";
  back.style.gap = "6px";
  back.style.alignItems = "center";
  back.style.minWidth = "0";
  const home = el("a", "pill", "Home");
  home.href = "../index.html";
  const unit = el("a", "pill", "← Unit 3");
  unit.href = "index.html";
  const tag = el("span", "pill", "L" + D.n);
  back.append(home, unit, tag);
  top.appendChild(back);
  top.appendChild(el("span", "mlwm", "MovaLand"));
  const right = el("span");
  right.style.display = "flex";
  right.style.gap = "8px";
  right.appendChild(el("span", "pill", "⭐ "));
  const sc = el("span", null, "0"); sc.id = "score";
  right.lastChild.appendChild(sc);
  const mute = el("button", "pill", "🔊");
  mute.id = "muteBtn";
  mute.type = "button";
  right.appendChild(mute);
  const fs = el("button", "pill fs", "⛶");
  fs.type = "button";
  fs.addEventListener("click", function () {
    if (!document.fullscreenElement) document.documentElement.requestFullscreen();
    else document.exitFullscreen();
    sfx("click");
  });
  right.appendChild(fs);
  top.appendChild(right);

  const dots = el("nav", "dots");
  const viewport = el("div", "viewport");
  const sections = [];
  (D.slides || []).forEach(function (slide, i) {
    const sec = el("section", "slide");
    const fn = RENDER[slide.k];
    if (fn) fn(sec, slide);
    else sec.appendChild(el("div", "h", slide.k));
    viewport.appendChild(sec);
    sections.push(sec);
    const dot = el("button");
    dot.type = "button";
    dot.title = "Slide " + (i + 1);
    if (slide.book && !slide.extra) dot.classList.add("book");
    if (slide.extra) dot.classList.add("extra");
    dot.addEventListener("click", function () { go(i); sfx("click"); });
    dots.appendChild(dot);
  });

  const prev = el("button", "nav prev", "◀");
  const next = el("button", "nav next", "▶");
  prev.type = next.type = "button";
  const counter = el("div", "counter", "1 / " + sections.length);
  let cur = 0;
  function go(i) {
    if (i < 0 || i >= sections.length) return;
    cur = i;
    sections.forEach(function (s, n) { s.classList.toggle("on", n === i); });
    dots.querySelectorAll("button").forEach(function (d, n) { d.classList.toggle("on", n === i); });
    counter.textContent = (i + 1) + " / " + sections.length;
    prev.disabled = i === 0;
    if (sections[i]._open) sections[i]._open();
    const reward = sections[i].querySelector && sections[i].querySelector("#rewardScore");
    if (D.slides[i] && D.slides[i].k === "reward" && sections[i]._open) { /* called above */ }
    try { history.replaceState(null, "", "#" + (i + 1)); } catch (e) {}
  }
  prev.addEventListener("click", function () { sfx("click"); go(cur - 1); });
  next.addEventListener("click", function () { sfx("click"); go(cur + 1); });
  window.__deck = { go: go };
  document.addEventListener("keydown", function (e) {
    const t = e.target && e.target.tagName;
    if (t === "INPUT" || t === "TEXTAREA") return;
    if (e.key === "ArrowRight") { go(cur + 1); }
    else if (e.key === "ArrowLeft") { go(cur - 1); }
    else if (e.key === " " || e.key === "Spacebar") {
      e.preventDefault();
      const btn = sections[cur].querySelector(".btn.blue");
      if (btn && !btn.disabled) btn.click();
      else go(cur + 1);
    } else if (e.key === "Enter") {
      const btn = sections[cur].querySelector(".btn.green");
      if (btn) btn.click();
    }
  });
  stage.append(top, dots, viewport, prev, next, counter);
  const start = Math.max(0, (parseInt((location.hash || "#1").slice(1), 10) || 1) - 1);
  go(start);
})();
