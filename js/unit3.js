/* Unit 3. Tasty Food / Смачна їжа. Book pp. 37–54.
   Textbook lines are copied from the pupil's book. Listen-and-point answers follow the Unit 3 audio. */
function track(file, lesson, exercise) {
  return {
    src: "audio/" + file,
    label: "Unit 3 · Lesson " + lesson + " · Exercise " + exercise
  };
}

window.UNIT = {
  id: 3,
  titleEn: "Tasty Food",
  titleUk: "Смачна їжа",
  pages: "37–54",
  intro: "Юніт 3 іде за підручником, сторінки 37–54. Один розділ — одна зустріч на 25 хвилин: слухаємо, говоримо, граємо. Кнопка «Сторінка підручника» показує сторінку книжки. Позначка «Підручник, с. …, вправа …» означає вправу з книжки. «Додаткова практика до теми» — коротке закріплення.",
  vocab: [
    { word: "a banana", src: "images/banana.jpg" },
    { word: "bread", src: "images/bread.jpg" },
    { word: "a carrot", src: "images/carrot.jpg" },
    { word: "cheese", src: "images/cheese.jpg" },
    { word: "cherries", src: "images/cherries.jpg" },
    { word: "chicken", src: "images/chicken.jpg" },
    { word: "chocolate", src: "images/chocolate.jpg" },
    { word: "biscuits", src: "images/cookies.jpg" },
    { word: "grapes", src: "images/grapes.jpg" },
    { word: "ice cream", src: "images/ice_cream.jpg" },
    { word: "juice", src: "images/juice_carton.jpg" },
    { word: "a kiwi", src: "images/kiwi.jpg" },
    { word: "lemonade", src: "images/lemonade.jpg" },
    { word: "an orange", src: "images/orange.jpg" },
    { word: "a peach", src: "images/peach.jpg" },
    { word: "a pear", src: "images/pear.jpg" },
    { word: "a pizza", src: "images/pizza.jpg" },
    { word: "rice", src: "images/rice.jpg" },
    { word: "a sausage", src: "images/sausage.jpg" },
    { word: "soup", src: "images/soup.jpg" },
    { word: "spaghetti", src: "images/spaghetti.jpg" },
    { word: "a strawberry", src: "images/strawberry.jpg" },
    { word: "a cake", src: "images/cake.jpg" },
    { word: "fish", src: "images/fish.jpg" },
    { word: "meat", src: "images/ham.jpg" },
    { word: "salad", src: "images/salad_bowl.jpg" },
    { word: "water", src: "images/water_bottle.jpg" },
    { word: "yoghurt", src: "images/yoghurt_pot.jpg" },
    { word: "a cheese sandwich", src: "images/cheese_sandwich.jpg" },
    { word: "a sausage sandwich", src: "images/sausage_sandwich.jpg" }
  ],
  lessons: [
    {
      id: "l1",
      code: "L1",
      titleEn: "My Breakfast",
      titleUk: "Мій сніданок",
      pages: "37–38",
      pageImages: ["pages/u3_book_p37_pdf39.jpg", "pages/u3_book_p38_pdf40.jpg"],
      tasks: [
        {
          kind: "script",
          page: 37,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Слухайте і повторюйте речення. Read it in two voices.",
          audio: track("u3_p37_L1_ex1.mp3", "1", "1"),
          blocks: [
            { title: "1", lines: [{ text: "It’s my breakfast. It’s tasty!" }] },
            { title: "2", lines: [{ text: "I have got an egg, a sausage and a cup of tea for breakfast. It’s tasty!" }] },
            { title: "3–4", lines: [{ text: "I have got a cheese sandwich and a glass of milk for breakfast. It’s tasty!" }] }
          ]
        },
        {
          kind: "choice",
          page: 37,
          exercise: "2",
          title: "Listen and point. Прослухай і покажи.",
          hint: "Послухай і обери сніданок. Polly, then Rolly.",
          audio: track("u3_p37_L1_ex2.mp3", "1", "2"),
          questions: [
            {
              q: "1. What has Polly got for breakfast?",
              options: [
                { label: "a sausage sandwich and a glass of milk", src: "images/sausage_sandwich.jpg", ok: true },
                { label: "an egg, a cheese sandwich and a cup of tea", src: "images/cheese_sandwich.jpg" }
              ]
            },
            {
              q: "2. What has Rolly got for breakfast?",
              options: [
                { label: "a sausage sandwich and a glass of milk", src: "images/sausage_sandwich.jpg" },
                { label: "an egg, a cheese sandwich and a cup of tea", src: "images/egg_milk_carton.jpg", ok: true }
              ]
            }
          ]
        },
        {
          kind: "match",
          page: 37,
          exercise: "3",
          title: "Look, match and say. Подивись, з’єднай і скажи.",
          hint: "Натисни номер, потім їжу. Потім скажи речення.",
          model: "Mary has got a sausage sandwich for breakfast.",
          left: [
            { id: "1", label: "1" },
            { id: "2", label: "2" },
            { id: "3", label: "3" },
            { id: "4", label: "4" }
          ],
          right: [
            { match: "1", label: "cheese", src: "images/cheese.jpg" },
            { match: "2", label: "an egg", emoji: "🍳" },
            { match: "3", label: "a sausage", src: "images/sausage.jpg" },
            { match: "4", label: "a sausage sandwich", src: "images/sausage_sandwich.jpg" }
          ]
        },
        {
          kind: "script",
          page: 38,
          exercise: "4a",
          title: "Let’s read. Почитаймо.",
          hint: "Прочитайте слова зі звуками ch та g.",
          phonics: [
            { sound: "ch", words: "cheese, chair, teacher, sandwich, lunch", lines: ["I have got a cheese sandwich.", "My teacher has got a cheese sandwich for lunch."] },
            { sound: "g", words: "glass, go, get, egg, big, dog", lines: ["He has got an egg and a glass of milk for lunch."] }
          ]
        },
        {
          kind: "match",
          page: 38,
          exercise: "4b",
          title: "Read and point. Прочитай і покажи.",
          hint: "З’єднай речення з малюнком.",
          left: [
            { id: "1", label: "1. I have got an egg and a glass of milk for breakfast." },
            { id: "2", label: "2. She has got a cheese sandwich and a cup of tea for breakfast." },
            { id: "3", label: "3. You’ve got a sausage and a cup of tea for breakfast." },
            { id: "4", label: "4. He’s got a sausage sandwich and a glass of milk for breakfast." }
          ],
          right: [
            { match: "1", label: "an egg and milk", src: "images/egg_milk_carton.jpg" },
            { match: "2", label: "a cheese sandwich and tea", src: "images/cheese_sandwich.jpg" },
            { match: "3", label: "a sausage and tea", src: "images/sausage.jpg" },
            { match: "4", label: "a sausage sandwich and milk", src: "images/sausage_sandwich.jpg" }
          ]
        },
        {
          kind: "match",
          page: 38,
          exercise: "5",
          title: "Let’s play. Пограймо. Гра «Dominoes».",
          hint: "Склади слово з двох половинок, як на малюнку Sand + wich.",
          left: [
            { id: "sand", label: "sand" },
            { id: "break", label: "break" },
            { id: "sau", label: "sau" },
            { id: "chee", label: "chee" }
          ],
          right: [
            { match: "sand", label: "wich → sandwich" },
            { match: "break", label: "fast → breakfast" },
            { match: "sau", label: "sage → sausage" },
            { match: "chee", label: "se → cheese" }
          ]
        },
        {
          kind: "order",
          extra: true,
          title: "Say it. Скажи.",
          hint: "Постав слова по порядку. I have got … for breakfast.",
          prompt: "Put the words in order.",
          answer: ["I", "have", "got", "a", "cheese", "sandwich", "for", "breakfast."]
        }
      ]
    },
    {
      id: "l2",
      code: "L2",
      titleEn: "We Like Fruit",
      titleUk: "Ми любимо фрукти",
      pages: "39–40",
      pageImages: ["pages/u3_book_p39_pdf41.jpg", "pages/u3_book_p40_pdf42.jpg"],
      tasks: [
        {
          kind: "script",
          page: 39,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Діалог про фрукти. Читайте по ролях.",
          audio: track("u3_p39_L2_ex1.mp3", "2", "1"),
          blocks: [
            { lines: [
              { who: "A", text: "What have you got?" },
              { who: "B", text: "I have got grapes. I like grapes." }
            ]},
            { lines: [
              { who: "A", text: "What have you got?" },
              { who: "B", text: "I have got a pear. I like pears." }
            ]},
            { lines: [
              { who: "A", text: "What have you got?" },
              { who: "B", text: "I have got strawberries. I like strawberries." }
            ]},
            { lines: [
              { who: "A", text: "What have you got?" },
              { who: "B", text: "I have got a peach and cherries. I like peaches." },
              { who: "A", text: "I like grapes, pears, strawberries and peaches. But I have got an apple!" },
              { who: "B", text: "Take it and eat it, please!" },
              { who: "A", text: "Thank you!" }
            ]}
          ]
        },
        {
          kind: "choice",
          page: 39,
          exercise: "2",
          title: "Listen and point. Прослухай і покажи.",
          hint: "Обери фрукт, який чуєш.",
          audio: track("u3_p39_L2_ex2.mp3", "2", "2"),
          questions: [
            {
              q: "1. I have got a big red peach. I like peaches.",
              options: [
                { label: "a peach", src: "images/peach.jpg", ok: true },
                { label: "a pear", src: "images/pear.jpg" },
                { label: "an orange", src: "images/orange.jpg" }
              ]
            },
            {
              q: "2. I have got red cherries. I like cherries.",
              options: [
                { label: "grapes", src: "images/grapes.jpg" },
                { label: "cherries", src: "images/cherries.jpg", ok: true },
                { label: "a strawberry", src: "images/strawberry.jpg" }
              ]
            },
            {
              q: "3. I have got a big green kiwi.",
              options: [
                { label: "a kiwi", src: "images/kiwi.jpg", ok: true },
                { label: "a banana", src: "images/banana.jpg" },
                { label: "a peach", src: "images/peach.jpg" }
              ]
            }
          ]
        },
        {
          kind: "choice",
          page: 40,
          exercise: "3",
          title: "Look and say. Подивись і скажи.",
          hint: "Подивись на фрукт і обери речення.",
          model: "What have you got? — I have got a banana. I like bananas.",
          questions: [
            {
              q: "1",
              options: [
                { label: "I have got a banana. I like bananas.", src: "images/banana.jpg", ok: true },
                { label: "I have got grapes. I like grapes.", src: "images/grapes.jpg" }
              ]
            },
            {
              q: "2",
              options: [
                { label: "I have got a banana. I like bananas.", src: "images/banana.jpg" },
                { label: "I have got grapes. I like grapes.", src: "images/grapes.jpg", ok: true }
              ]
            },
            {
              q: "6",
              options: [
                { label: "I have got a strawberry. I like strawberries.", src: "images/strawberry.jpg", ok: true },
                { label: "I have got a pear. I like pears.", src: "images/pear.jpg" }
              ]
            }
          ]
        },
        {
          kind: "match",
          page: 40,
          exercise: "4",
          title: "Read and point. Прочитай і покажи.",
          hint: "З’єднай речення з фруктом.",
          left: [
            { id: "1", label: "1) I have got a green kiwi. I like kiwis." },
            { id: "2", label: "2) You have got red cherries. You like cherries." },
            { id: "3", label: "3) We have got a big peach. We like peaches." },
            { id: "4", label: "4) They have got a big yellow pear. They like pears." }
          ],
          right: [
            { match: "1", label: "a kiwi", src: "images/kiwi.jpg" },
            { match: "2", label: "cherries", src: "images/cherries.jpg" },
            { match: "3", label: "a peach", src: "images/peach.jpg" },
            { match: "4", label: "a pear", src: "images/pear.jpg" }
          ]
        },
        {
          kind: "memory",
          page: 40,
          exercise: "5",
          title: "Let’s play. Пограймо. Гра «Find Your Friend».",
          hint: "Знайди дві однакові картки. I have got …",
          pairs: ["I have got a peach.", "I have got a banana.", "I have got grapes."]
        },
        {
          kind: "choice",
          extra: true,
          title: "I like + plural. Один і багато.",
          hint: "Одна груша — a pear. Багато — pears.",
          questions: [
            {
              q: "I have got a pear. I like ___.",
              options: [
                { label: "pear" },
                { label: "pears", ok: true },
                { label: "a pears" }
              ]
            },
            {
              q: "I have got a banana. I like ___.",
              options: [
                { label: "banana" },
                { label: "bananas", ok: true }
              ]
            },
            {
              q: "I have got grapes. I like ___.",
              options: [
                { label: "grape" },
                { label: "grapes", ok: true }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "l3",
      code: "L3",
      titleEn: "I Don't Like Peas",
      titleUk: "Я не люблю зелений горошок",
      pages: "41",
      pageImages: ["pages/u3_book_p41_pdf43.jpg"],
      tasks: [
        {
          kind: "script",
          page: 41,
          exercise: "1",
          title: "Listen, repeat and act out. Прослухайте, повторіть і розіграйте.",
          hint: "Два малюнки — два діалоги. Читайте по ролях.",
          audio: track("u3_p41_L3_ex1.mp3", "3", "1"),
          blocks: [
            { title: "1", lines: [
              { text: "I like potato." },
              { text: "I like potato too." },
              { text: "I like tomato and cucumber salad." },
              { text: "I like tomato and cucumber salad too." }
            ]},
            { title: "2", lines: [
              { text: "I like peas." },
              { text: "I don't like peas." },
              { text: "I like cabbage salad." },
              { text: "I like cabbage salad." }
            ]}
          ]
        },
        {
          kind: "baskets",
          page: 41,
          exercise: "2",
          title: "Listen and match. Прослухай і з’єднай.",
          hint: "Хто що має? Натисни овоч, потім дитину.",
          audio: track("u3_p41_L3_ex2.mp3", "3", "2"),
          model: "I have got a cucumber. I like cucumbers. I have got a cabbage and an onion.",
          buckets: [
            { id: "girl", label: "The girl has got" },
            { id: "boy", label: "The boy has got" }
          ],
          items: [
            { id: "cucumber", label: "a cucumber", emoji: "🥒", bucket: "girl" },
            { id: "cabbage", label: "a cabbage", emoji: "🥬", bucket: "girl" },
            { id: "onion", label: "an onion", emoji: "🧅", bucket: "girl" },
            { id: "tomato", label: "a tomato", emoji: "🍅", bucket: "boy" },
            { id: "peas", label: "peas", emoji: "🫛", bucket: "boy" }
          ]
        },
        {
          kind: "choice",
          page: 41,
          exercise: "3",
          title: "Look and say. Подивись і скажи.",
          hint: "Зелене коло — I like. Червоне — I don't like. Номер 4 — морква.",
          model: "Four. I like carrots.",
          questions: [
            {
              q: "Number 4",
              options: [
                { label: "I like carrots.", src: "images/carrot.jpg", ok: true },
                { label: "I don't like carrots.", src: "images/carrot.jpg" }
              ]
            },
            {
              q: "I like sausages, I don't like cabbage.",
              options: [
                { label: "I like sausages.", src: "images/sausage.jpg", ok: true },
                { label: "I like cabbage.", emoji: "🥬" }
              ]
            }
          ]
        },
        {
          kind: "script",
          page: 41,
          exercise: "4",
          title: "Let’s read. Почитаймо.",
          hint: "Звук g у словах.",
          phonics: [
            { sound: "g", words: "giraffe, cabbage, sausage, orange", lines: ["Giraffes like cabbage and oranges.", "I like sausages, I don't like cabbage."] }
          ]
        },
        {
          kind: "scramble",
          page: 41,
          exercise: "5",
          title: "Let’s play. Пограймо. Гра «Crazy Letters».",
          hint: "Склади слово з літер.",
          items: [
            { answer: "cabbage", letters: ["c", "a", "b", "b", "a", "g", "e"], emoji: "🥬" },
            { answer: "carrot", src: "images/carrot.jpg", letters: ["c", "a", "r", "r", "o", "t"] },
            { answer: "sausage", src: "images/sausage.jpg", letters: ["s", "a", "u", "s", "a", "g", "e"] },
            { answer: "orange", src: "images/orange.jpg", letters: ["o", "r", "a", "n", "g", "e"] }
          ]
        },
        {
          kind: "baskets",
          extra: true,
          title: "I like / I don't like",
          hint: "Поклади їжу в правильний кошик. Речення з уроку.",
          buckets: [
            { id: "like", label: "I like" },
            { id: "dont", label: "I don't like" }
          ],
          items: [
            { id: "carrots", label: "carrots", src: "images/carrot.jpg", bucket: "like" },
            { id: "sausages", label: "sausages", src: "images/sausage.jpg", bucket: "like" },
            { id: "cabbage", label: "cabbage", emoji: "🥬", bucket: "dont" },
            { id: "peas", label: "peas", emoji: "🫛", bucket: "dont" }
          ]
        }
      ]
    },
    {
      id: "l4",
      code: "L4",
      titleEn: "What's in Your Lunchbox?",
      titleUk: "Що у твоєму ланч-боксі?",
      pages: "42",
      pageImages: ["pages/u3_book_p42_pdf44.jpg"],
      tasks: [
        {
          kind: "script",
          page: 42,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Діалог Білла і Джілл. Читайте по ролях.",
          audio: track("u3_p42_L4_ex1.mp3", "4", "1"),
          blocks: [
            { title: "1", lines: [
              { text: "What's in your lunchbox, Bill?" },
              { text: "I have got water and biscuits." },
              { text: "Oh no! I have got yoghurt. I don't like yoghurt." },
              { text: "Do you like yoghurt, Jill?" },
              { text: "Yes, I do. I like yoghurt. And I have got a sandwich, juice and nuts." },
              { text: "I don't like nuts." },
              { text: "Do you like nuts, Bill?" },
              { text: "Yes, I do. I like nuts." }
            ]},
            { title: "2", lines: [
              { text: "You can take my yoghurt, Jill." },
              { text: "Thank you." },
              { text: "And you can take my nuts." },
              { text: "It's tasty." }
            ]}
          ]
        },
        {
          kind: "multi",
          page: 42,
          exercise: "2",
          title: "Listen and point. Прослухай і покажи.",
          hint: "Познач усе, що зараз у ланч-боксі Оленки, і натисни Check.",
          audio: track("u3_p42_L4_ex2.mp3", "4", "2"),
          model: "What's in your lunchbox now, Olenka?",
          options: [
            { label: "a cheese sandwich", src: "images/cheese_sandwich.jpg", ok: true },
            { label: "a pear", src: "images/pear.jpg", ok: true },
            { label: "biscuits", src: "images/cookies.jpg", ok: true },
            { label: "water", src: "images/water_bottle.jpg", ok: true },
            { label: "a carrot", src: "images/carrot.jpg" },
            { label: "juice", src: "images/juice_carton.jpg" },
            { label: "nuts", emoji: "🥜" }
          ]
        },
        {
          kind: "choice",
          page: 42,
          exercise: "3",
          title: "Look, ask and answer. Подивись, запитай і дай відповідь.",
          hint: "Смайлик усміхається — Yes, I do. Сумний — No, I don't.",
          model: "Do you like yoghurt? — No, I don't. Do you like biscuits? — Yes, I do.",
          questions: [
            {
              q: "1. Do you like yoghurt?",
              options: [
                { label: "Yes, I do.", src: "images/yoghurt_pot.jpg", ok: true },
                { label: "No, I don't." }
              ]
            },
            {
              q: "2. Do you like biscuits?",
              options: [
                { label: "Yes, I do.", src: "images/cookies.jpg", ok: true },
                { label: "No, I don't." }
              ]
            },
            {
              q: "3. Do you like nuts?",
              options: [
                { label: "Yes, I do." },
                { label: "No, I don't.", ok: true }
              ]
            },
            {
              q: "5. Do you like chocolate?",
              options: [
                { label: "Yes, I do.", src: "images/chocolate.jpg", ok: true },
                { label: "No, I don't." }
              ]
            },
            {
              q: "6. Do you like juice?",
              options: [
                { label: "Yes, I do.", src: "images/juice_carton.jpg", ok: true },
                { label: "No, I don't." }
              ]
            }
          ]
        },
        {
          kind: "script",
          page: 42,
          exercise: "4",
          title: "Let’s read. Почитаймо.",
          hint: "Звук w і запитання Have you got…?",
          phonics: [
            { sound: "w", words: "water, want, window, sandwich", lines: [
              "I have got a cheese sandwich and water.",
              "Have you got a sandwich for lunch? — Yes, I have.",
              "What's in your lunchbox? — A sausage, a sandwich and water."
            ]}
          ]
        },
        {
          kind: "guess",
          page: 42,
          exercise: "5",
          title: "Let’s play. Пограймо. Гра «What's in Your Lunchbox?».",
          hint: "Запитуй: Have you got …? Збери ланчбокс.",
          secret: ["biscuits", "water", "a cheese sandwich"],
          choices: ["yoghurt", "biscuits", "chocolate", "water", "nuts", "a cheese sandwich", "juice"]
        },
        {
          kind: "choice",
          extra: true,
          title: "Have you got…?",
          hint: "Коротка відповідь: Yes, I have. / No, I haven't.",
          questions: [
            {
              q: "Have you got a sandwich for lunch?",
              options: [
                { label: "Yes, I have.", ok: true },
                { label: "Yes, I do." },
                { label: "No, I haven't.", ok: true }
              ]
            },
            {
              q: "What's in your lunchbox?",
              options: [
                { label: "A sausage, a sandwich and water.", ok: true },
                { label: "Yes, I do." },
                { label: "I am hungry." }
              ]
            }
          ]
        }
      ]
    },
    {
      id: "l5",
      code: "L5",
      titleEn: "Let's Have Lunch!",
      titleUk: "Пообідаймо!",
      pages: "43–44",
      pageImages: ["pages/u3_book_p43_pdf45.jpg", "pages/u3_book_p44_pdf46.jpg"],
      tasks: [
        {
          kind: "script",
          page: 43,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Обід. Читайте по ролях: мама і дитина.",
          audio: track("u3_p43_L5_ex1.mp3", "5", "1"),
          blocks: [
            { lines: [
              { text: "Let’s have lunch." },
              { text: "What have we got for lunch?" },
              { text: "We have got soup, meat, potatoes and cucumber salad." },
              { text: "I don't like soup but I like meat and potatoes." }
            ]},
            { lines: [
              { text: "Do you like cucumber salad?" },
              { text: "No, I don't, but I like tomato salad." },
              { text: "We haven't got tomato salad, but we have got strawberries." },
              { text: "Oh, I like strawberries!" }
            ]}
          ]
        },
        {
          kind: "choice",
          page: 43,
          exercise: "2",
          title: "Listen and point. Прослухай і покажи.",
          hint: "Усмішка — I like. Сумне обличчя — I don't like.",
          audio: track("u3_p43_L5_ex2.mp3", "5", "2"),
          questions: [
            { q: "1. Do you like meat?", options: [{ label: "Yes, I do.", src: "images/ham.jpg" }, { label: "No, I don't.", ok: true }] },
            { q: "1. Do you like fish?", options: [{ label: "Yes, I do.", src: "images/fish.jpg", ok: true }, { label: "No, I don't." }] },
            { q: "2. Do you like soup?", options: [{ label: "Yes, I do.", src: "images/soup.jpg", ok: true }, { label: "No, I don't." }] },
            { q: "2. Do you like salad?", options: [{ label: "Yes, I do.", src: "images/salad_bowl.jpg" }, { label: "No, I don't.", ok: true }] },
            { q: "3. Do you like bread?", options: [{ label: "Yes, I do.", src: "images/bread.jpg" }, { label: "No, I don't.", ok: true }] },
            { q: "3. Do you like cheese?", options: [{ label: "Yes, I do.", src: "images/cheese.jpg", ok: true }, { label: "No, I don't." }] }
          ]
        },
        {
          kind: "order",
          page: 44,
          exercise: "3",
          title: "Look and say. Подивись і скажи.",
          hint: "Склади речення Роллі. Полі: soup, cabbage, grapes — like; fish, carrot, pear — don't like.",
          model: "I’m Rolly. I like meat but I don't like bread.",
          prompt: "Put Rolly’s words in order.",
          answer: ["I", "like", "meat", "but", "I", "don't", "like", "bread."]
        },
        {
          kind: "choice",
          page: 44,
          exercise: "3",
          title: "I’m Polly. I like …",
          hint: "Подивись на верхній рядок таблиці в книжці.",
          questions: [
            {
              q: "Polly likes soup. Polly doesn't like fish. Say it.",
              options: [
                { label: "I like soup but I don't like fish.", ok: true },
                { label: "I like fish but I don't like soup." },
                { label: "I like soup and I like fish." }
              ]
            }
          ]
        },
        {
          kind: "match",
          page: 44,
          exercise: "4",
          title: "Read and point. Прочитай і покажи.",
          hint: "З’єднай текст з обідом.",
          left: [
            { id: "1", label: "1. I’ve got soup and bread for lunch. I’ve got a sausage but I haven’t got meat. I’ve got peas. I like peas!" },
            { id: "2", label: "2. I haven’t got soup for lunch but I’ve got meat and potatoes. I’ve got tomato salad and juice." },
            { id: "3", label: "3. I have got fish and potatoes for lunch. I have got a carrot but I haven’t got salad. I’ve got a banana, too." }
          ],
          right: [
            { match: "1", label: "soup, bread, a sausage, peas", src: "images/soup.jpg" },
            { match: "2", label: "meat, potatoes, tomato salad, juice", src: "images/ham.jpg" },
            { match: "3", label: "fish, potatoes, a carrot, a banana", src: "images/fish.jpg" }
          ]
        },
        {
          kind: "order",
          page: 44,
          exercise: "5",
          title: "Let’s play. Пограймо. Гра «ABC-words».",
          hint: "Натискай слова в алфавітному порядку: apple, bread, cheese…",
          model: "I like bread but I don't like eggs.",
          prompt: "Tap the words in ABC order.",
          answer: ["apple", "bread", "cheese", "egg", "fish", "juice"]
        },
        {
          kind: "order",
          extra: true,
          title: "I like … but I don't like …",
          hint: "Склади речення з but.",
          prompt: "Put the words in order.",
          answer: ["I", "like", "bread", "but", "I", "don't", "like", "eggs."]
        }
      ]
    },
    {
      id: "l6",
      code: "L6",
      titleEn: "Family Dinner",
      titleUk: "Сімейна вечеря",
      pages: "45–46",
      pageImages: ["pages/u3_book_p45_pdf47.jpg", "pages/u3_book_p46_pdf48.jpg"],
      tasks: [
        {
          kind: "script",
          page: 45,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Вечеря. Читайте по ролях.",
          audio: track("u3_p45_L6_ex1.mp3", "6", "1"),
          blocks: [
            { lines: [
              { text: "What's for dinner?" },
              { text: "We have got chicken and rice." },
              { text: "I like chicken and I like rice." },
              { text: "I like chicken but I don't like rice." },
              { text: "I like spaghetti!" },
              { text: "We haven't got spaghetti today." }
            ]},
            { lines: [
              { text: "I like tea with lemon." },
              { text: "I like tea with jam." },
              { text: "And I like tea with biscuits." }
            ]}
          ]
        },
        {
          kind: "multi",
          page: 45,
          exercise: "2",
          title: "Listen and point. Прослухай і покажи.",
          hint: "Познач те, що є на вечерю. Спагеті вже позначені в книжці як зразок.",
          audio: track("u3_p45_L6_ex2.mp3", "6", "2"),
          options: [
            { label: "spaghetti", src: "images/spaghetti.jpg", ok: true },
            { label: "chicken", src: "images/chicken.jpg", ok: true },
            { label: "a tomato", emoji: "🍅", ok: true },
            { label: "tea", emoji: "🍵", ok: true },
            { label: "jam", emoji: "🍯", ok: true },
            { label: "rice", src: "images/rice.jpg" },
            { label: "a sausage", src: "images/sausage.jpg" },
            { label: "a cucumber", emoji: "🥒" }
          ]
        },
        {
          kind: "match",
          page: 45,
          exercise: "3",
          title: "Look, match and say. Подивись, з’єднай і скажи.",
          hint: "Номер дитини — і її вечеря.",
          model: "Number 2. I like spaghetti. I have got spaghetti for dinner. Number 4.",
          left: [
            { id: "1", label: "1" },
            { id: "2", label: "2" },
            { id: "3", label: "3" },
            { id: "4", label: "4" }
          ],
          right: [
            { match: "1", label: "fish", src: "images/fish.jpg" },
            { match: "2", label: "spaghetti", src: "images/spaghetti.jpg" },
            { match: "3", label: "chicken", src: "images/chicken.jpg" },
            { match: "4", label: "rice", src: "images/rice.jpg" }
          ]
        },
        {
          kind: "yesno",
          page: 46,
          exercise: "4a",
          title: "Read and say 'Yes' or 'No'. Прочитай і скажи, так чи ні.",
          hint: "Подивись на малюнок сім'ї. У книжці перша відповідь уже є: Yes.",
          items: [
            { text: "1) You can see their father.", answer: "yes", given: true },
            { text: "2) You can see their mother.", answer: "no" },
            { text: "3) Father has got fish and rice.", answer: "no" },
            { text: "4) The boy has got spaghetti and a sausage.", answer: "yes" },
            { text: "5) The girl has got chicken and salad.", answer: "no" },
            { text: "6) They’ve got tea with biscuits.", answer: "yes" }
          ]
        },
        {
          kind: "choice",
          page: 46,
          exercise: "4b",
          title: "Find the words, read and answer. Знайди слова, прочитай і дай відповідь.",
          hint: "Розділи слова. Відповідь про себе: Yes, I do або No, I don't — обидві правильні.",
          model: "Do you like chicken? No, I don't.",
          questions: [
            { q: "Doyoulikechicken?", options: [{ label: "Do you like chicken?", ok: true }, { label: "Do you likechicken?" }, { label: "Doyou like chicken?" }] },
            { q: "Doyoulikerice?", options: [{ label: "Do you like rice?", ok: true }, { label: "Do you likerice?" }] },
            { q: "Doyoulikespaghetti?", options: [{ label: "Do you like spaghetti?", ok: true }, { label: "Do you likes paghetti?" }] },
            { q: "Doyouliketeawithlemon?", options: [{ label: "Do you like tea with lemon?", ok: true }, { label: "Do you like teawith lemon?" }] },
            { q: "Do you like chicken?", options: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't.", ok: true }, { label: "Yes, I have." }] }
          ]
        },
        {
          kind: "order",
          extra: true,
          title: "I like … but I don't like …",
          hint: "Вечеря: chicken, rice, spaghetti.",
          prompt: "Put the words in order.",
          answer: ["I", "like", "chicken", "but", "I", "don't", "like", "rice."]
        }
      ]
    },
    {
      id: "l7",
      code: "L7",
      titleEn: "My Menu",
      titleUk: "Моє меню",
      pages: "47",
      pageImages: ["pages/u3_book_p47_pdf49.jpg"],
      tasks: [
        {
          kind: "script",
          page: 47,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Оленка і друг говорять про меню. Читайте по ролях.",
          audio: track("u3_p47_L7_ex1.mp3", "7", "1"),
          blocks: [
            { lines: [
              { who: "Friend", text: "What have you got for breakfast today, Olenka?" },
              { who: "Olenka", text: "I have got a cheese sandwich and a cup of tea. And you?" },
              { who: "Friend", text: "I have got an egg, a sausage and a glass of milk." },
              { who: "Friend", text: "What have you got for dinner?" },
              { who: "Olenka", text: "I have got soup and fish with salad." },
              { who: "Friend", text: "But I don't like soup. I have got meat and spaghetti. I have got salad too." },
              { who: "Friend", text: "What have you got for supper, Olenka?" },
              { who: "Olenka", text: "I have got chicken and potato for supper." },
              { who: "Friend", text: "And I have got tea with jam." }
            ]}
          ]
        },
        {
          kind: "choice",
          page: 47,
          exercise: "2",
          title: "Listen and point. Прослухай і покажи.",
          hint: "Що вони мають? Обери правильну тарілку.",
          audio: track("u3_p47_L7_ex2.mp3", "7", "2"),
          questions: [
            {
              q: "1. Breakfast. Jack has got a sausage with peas.",
              options: [
                { label: "a sausage and peas", src: "images/sausage.jpg", ok: true },
                { label: "an egg", emoji: "🍳" },
                { label: "a sausage and an egg", src: "images/egg_milk_carton.jpg" }
              ]
            },
            {
              q: "2. Dinner. Mary has got soup and fish.",
              options: [
                { label: "soup and fish", src: "images/soup.jpg", ok: true },
                { label: "fish and salad", src: "images/salad_bowl.jpg" },
                { label: "salad", src: "images/salad_bowl.jpg" }
              ]
            },
            {
              q: "3. Supper. Bill has got meat and potato.",
              options: [
                { label: "meat and potato", src: "images/ham.jpg", ok: true },
                { label: "meat and spaghetti", src: "images/spaghetti.jpg" },
                { label: "spaghetti", src: "images/spaghetti.jpg" }
              ]
            }
          ]
        },
        {
          kind: "order",
          page: 47,
          exercise: "3",
          title: "Look, match and say. Подивись, з’єднай і скажи.",
          hint: "Лінії на сторінці заплутані. Склади зразок про Роллі, решту скажіть по малюнку в книжці.",
          model: "Rolly has got a cheese sandwich and a cup of tea for breakfast.",
          prompt: "Put the words in order.",
          answer: ["Rolly", "has", "got", "a", "cheese", "sandwich", "and", "a", "cup", "of", "tea", "for", "breakfast."]
        },
        {
          kind: "scramble",
          page: 47,
          exercise: "4",
          title: "Make up words, match and read. Склади слова, з’єднай і прочитай.",
          hint: "Літери як у книжці. Склади слово біля малюнка.",
          model: "What have you got for lunch, Dasha? — I’ve got chicken and rice.",
          items: [
            { prompt: "k, c, h, i, n, e, c", answer: "chicken", letters: ["k", "c", "h", "i", "n", "e", "c"], src: "images/chicken.jpg" },
            { prompt: "i, e, r, c", answer: "rice", letters: ["i", "e", "r", "c"], src: "images/rice.jpg" },
            { prompt: "s, h, f, i", answer: "fish", letters: ["s", "h", "f", "i"], src: "images/fish.jpg" },
            { prompt: "l, d, a, s, a", answer: "salad", letters: ["l", "d", "a", "s", "a"], src: "images/salad_bowl.jpg" }
          ]
        },
        {
          kind: "menu",
          extra: true,
          title: "My menu. Моє меню.",
          hint: "Обери їжу і скажи: I’ve got … for breakfast / lunch / dinner.",
          meals: ["breakfast", "lunch", "dinner"],
          foods: ["a cheese sandwich", "soup", "chicken and rice", "an egg and milk", "spaghetti"]
        }
      ]
    },
    {
      id: "l8",
      code: "L8",
      titleEn: "How Much Is It?",
      titleUk: "Скільки це коштує?",
      pages: "48",
      pageImages: ["pages/u3_book_p48_pdf50.jpg"],
      tasks: [
        {
          kind: "script",
          page: 48,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Числа 11–20. Повторюй за аудіо.",
          audio: track("u3_p48_L8_ex1.mp3", "8", "1"),
          blocks: [
            { lines: [
              { text: "11 eleven, 12 twelve, 13 thirteen, 14 fourteen, 15 fifteen" },
              { text: "16 sixteen, 17 seventeen, 18 eighteen, 19 nineteen, 20 twenty" }
            ]}
          ]
        },
        {
          kind: "choice",
          page: 48,
          exercise: "2",
          title: "Listen and point. Прослухай і покажи.",
          hint: "Скільки це коштує? У книжці йогурт уже позначений: 14 hrn.",
          audio: track("u3_p48_L8_ex2.mp3", "8", "2"),
          questions: [
            { q: "1. How much is this yoghurt?", options: [{ label: "13 hrn" }, { label: "14 hrn", ok: true }] },
            { q: "2. How much is this jam?", options: [{ label: "18 hrn", ok: true }, { label: "16 hrn" }] },
            { q: "3. How much is this milk?", options: [{ label: "19 hrn" }, { label: "17 hrn", ok: true }] }
          ]
        },
        {
          kind: "script",
          page: 48,
          exercise: "3",
          title: "Look, count and say. Подивись, порахуй і скажи.",
          hint: "Порахуйте фрукти в крамниці на сторінці. Зразок у книжці — про груші.",
          model: "I have got thirteen pears."
        },
        {
          kind: "match",
          page: 48,
          exercise: "4",
          title: "Read, count and match. Прочитай, порахуй і з’єднай.",
          hint: "Порахуй і з’єднай з числом.",
          left: [
            { id: "1", label: "1) seven + five =" },
            { id: "2", label: "2) six + nine =" },
            { id: "3", label: "3) eight + three =" },
            { id: "4", label: "4) thirteen + four =" }
          ],
          right: [
            { match: "3", label: "a) eleven" },
            { match: "1", label: "b) twelve" },
            { match: "2", label: "c) fifteen" },
            { match: "4", label: "d) seventeen" }
          ]
        },
        {
          kind: "choice",
          page: 48,
          exercise: "5",
          title: "Let’s play. Пограймо. Гра «Crazy Numbers».",
          hint: "Подивись на цифру і обери слово.",
          questions: [
            { q: "14", options: [{ label: "fourteen", ok: true }, { label: "forty" }, { label: "fifteen" }] },
            { q: "13", options: [{ label: "thirty" }, { label: "thirteen", ok: true }, { label: "three" }] },
            { q: "20", options: [{ label: "twelve" }, { label: "twenty", ok: true }] },
            { q: "18", options: [{ label: "eighteen", ok: true }, { label: "eighty" }] }
          ]
        },
        {
          kind: "order",
          extra: true,
          title: "How much is it?",
          hint: "Склади запитання і відповідь.",
          prompt: "Put the words in order.",
          answer: ["How", "much", "is", "it?"]
        }
      ]
    },
    {
      id: "l9",
      code: "L9–10",
      titleEn: "Let's Go to the Café!",
      titleUk: "Ходімо до кафе!",
      pages: "49–50",
      pageImages: ["pages/u3_book_p49_pdf51.jpg", "pages/u3_book_p50_pdf52.jpg"],
      tasks: [
        {
          kind: "script",
          page: 49,
          exercise: "1",
          title: "Listen and repeat. Прослухай і повтори.",
          hint: "Кафе. Чотири малюнки — читайте по ролях.",
          audio: track("u3_p49_L9_10_ex1.mp3", "9–10", "1"),
          blocks: [
            { title: "1", lines: [
              { text: "I’m hungry." },
              { text: "I’m thirsty. Let’s go to the café." }
            ]},
            { title: "2", lines: [
              { text: "I want a pizza, a cake and a glass of cola." },
              { text: "I want an ice cream and a glass of lemonade." }
            ]},
            { title: "3", lines: [
              { text: "How much is it?" },
              { text: "I haven't got my money!" }
            ]},
            { title: "4", lines: [
              { text: "It's OK. I have got money. Here you are." },
              { text: "Thank you." }
            ]}
          ]
        },
        {
          kind: "choice",
          page: 49,
          exercise: "2",
          title: "Look, count and say. Подивись, порахуй і скажи.",
          hint: "Ціни з малюнка: pizza 9, cake 5, ice cream 8, lemonade 3. Jill 20, Jack 18, Bill 15, Mary 17.",
          model: "I want a pizza and a glass of lemonade. Oh, ice cream! How much is it? It's 8 hryvnias. 9 + 3 + 8 = 20. It's OK.",
          questions: [
            { q: "Jill wants a pizza (9), lemonade (3) and an ice cream (8). How much is it?", options: [{ label: "20", ok: true }, { label: "18" }, { label: "15" }] },
            { q: "Jill has got 20 hryvnias. Is it OK?", options: [{ label: "Yes. It's OK.", ok: true }, { label: "No. She hasn't got the money." }] },
            { q: "Jack has got 18. A pizza is 9 and an ice cream is 8. Can he buy them?", options: [{ label: "Yes. 9 + 8 = 17.", ok: true }, { label: "No. 9 + 8 = 20." }] },
            { q: "Bill has got 15. A pizza is 9 and a cake is 5 and lemonade is 3. Can he buy them?", options: [{ label: "Yes." }, { label: "No. 9 + 5 + 3 = 17.", ok: true }] }
          ]
        },
        {
          kind: "match",
          page: 50,
          exercise: "3",
          title: "Match, ask and answer. З’єднай, запитай і дай відповідь.",
          hint: "Скільки коштує? Зразок у книжці — про колу.",
          model: "How much is this cola? It is 14 hryvnias.",
          left: [
            { id: "1", label: "1 cola" },
            { id: "2", label: "2 ice cream", src: "images/ice_cream.jpg" },
            { id: "3", label: "3 water", src: "images/water_bottle.jpg" },
            { id: "4", label: "4 bread", src: "images/bread.jpg" },
            { id: "5", label: "5 chocolate", src: "images/chocolate.jpg" }
          ],
          right: [
            { match: "2", label: "a) 11 hryvnias" },
            { match: "5", label: "b) 13 hryvnias" },
            { match: "4", label: "c) 16 hryvnias" },
            { match: "1", label: "d) 14 hryvnias" },
            { match: "3", label: "e) 19 hryvnias" }
          ]
        },
        {
          kind: "order",
          page: 50,
          exercise: "4",
          title: "Look and say. Подивись і скажи.",
          hint: "Колонка 5 у таблиці: огірок — усмішка, капуста — сумне обличчя.",
          model: "Number five. I like cucumbers but I don't like cabbage.",
          prompt: "Put the words in order.",
          answer: ["I", "like", "cucumbers", "but", "I", "don't", "like", "cabbage."]
        },
        {
          kind: "menu",
          page: 50,
          exercise: "5",
          title: "Project Work. Проєктна робота.",
          hint: "Draw the food for your birthday party and tell about it. Намалюй на папері і скажи тут.",
          meals: ["my birthday party"],
          foods: ["a pizza", "a cake", "ice cream", "lemonade", "a banana"]
        },
        {
          kind: "order",
          page: 50,
          exercise: "6",
          title: "Let’s play. Пограймо. Гра «Breakfast, Lunch, Dinner».",
          hint: "Склади відповідь зі зразка.",
          model: "What do you like to have for dinner? — I like meat but I don't like rice.",
          prompt: "Put the words in order.",
          answer: ["I", "like", "meat", "but", "I", "don't", "like", "rice."]
        },
        {
          kind: "script",
          extra: true,
          title: "Café dialogue. Діалог у кафе.",
          hint: "Розіграйте: I’m hungry / How much is it? / Here you are.",
          blocks: [
            { lines: [
              { who: "You", text: "I’m hungry. I’m thirsty. Let’s go to the café." },
              { who: "You", text: "I want a pizza and a glass of lemonade." },
              { who: "Waiter", text: "Here you are." },
              { who: "You", text: "How much is it?" },
              { who: "Waiter", text: "It is 14 hryvnias." },
              { who: "You", text: "Thank you." }
            ]}
          ]
        }
      ]
    },
    {
      id: "l11",
      code: "L11",
      titleEn: "We Are Creative",
      titleUk: "Ми — творчі",
      pages: "51",
      pageImages: ["pages/u3_book_p51_pdf53.jpg"],
      tasks: [
        {
          kind: "order",
          page: 51,
          exercise: "Project",
          title: "Project work. Проєктна робота.",
          hint: "Постав кроки як на фото в книжці: 1 Wash … 6 Done!",
          prompt: "Put the steps in order.",
          answer: ["1 Wash.", "2 Peel.", "3 Cut.", "4 Make.", "5 Thread.", "6 Done!"]
        },
        {
          kind: "match",
          page: 51,
          exercise: "Project",
          title: "Read the words. Прочитай слова.",
          hint: "З’єднай англійське слово з українським. Вони є на сторінці.",
          left: [
            { id: "wash", label: "Wash." },
            { id: "peel", label: "Peel." },
            { id: "cut", label: "Cut." },
            { id: "make", label: "Make." },
            { id: "thread", label: "Thread." },
            { id: "done", label: "Done!" }
          ],
          right: [
            { match: "wash", label: "Помий." },
            { match: "peel", label: "Очисти." },
            { match: "cut", label: "Поріж." },
            { match: "make", label: "Зроби." },
            { match: "thread", label: "Нанижи." },
            { match: "done", label: "Готово!" }
          ]
        },
        {
          kind: "order",
          extra: true,
          title: "Say the steps.",
          hint: "Скажи про банан: помий, очисти, поріж.",
          prompt: "Put the words in order.",
          answer: ["Wash", "the", "apple.", "Peel", "the", "banana."]
        }
      ]
    },
    {
      id: "l12",
      code: "L12",
      titleEn: "Story Time",
      titleUk: "Час історій",
      pages: "52",
      pageImages: ["pages/u3_book_p52_pdf54.jpg"],
      tasks: [
        {
          kind: "script",
          page: 52,
          exercise: "1",
          title: "Listen, point and repeat. Прослухай, покажи й повтори.",
          hint: "Шість малюнків на сторінці. Показуй номер і повторюй.",
          audio: track("u3_p52_L12_ex1.mp3", "12", "1"),
          blocks: [
            { title: "1", lines: [
              { who: "Friend", text: "Hi, Jack, what's up?" },
              { who: "Jack", text: "I'm hungry. I haven't got my lunchbox." }
            ]},
            { title: "2", lines: [
              { who: "Friend", text: "Not a problem, Jack. Look what I've got. I've got bananas and yoghurt. Do you like them?" },
              { who: "Jack", text: "I like bananas. Thank you." },
              { who: "Friend", text: "Take them and eat them." },
              { who: "Jack", text: "Thank you." }
            ]},
            { title: "3", lines: [
              { who: "Friend", text: "Jack, look what I've got. I've got chicken and rice. What do you like?" },
              { who: "Jack", text: "I like chicken." },
              { who: "Friend", text: "Take it and eat it." },
              { who: "Jack", text: "Thank you." }
            ]},
            { title: "4", lines: [
              { who: "Friend", text: "Jack, look what I've got. I've got chocolate and biscuits. What do you like?" },
              { who: "Jack", text: "I like biscuits." },
              { who: "Friend", text: "Take them and eat them." },
              { who: "Jack", text: "Thank you." }
            ]},
            { title: "5", lines: [
              { who: "Friend", text: "Jack, look what I've got. I've got a sandwich and juice. What do you like?" },
              { who: "Jack", text: "I like juice." },
              { who: "Friend", text: "Take it and drink it." },
              { who: "Jack", text: "Thank you." }
            ]},
            { title: "6", lines: [
              { who: "Jack", text: "I'm full. Thank you, guys." },
              { who: "Friend", text: "No worries, Jack. We are friends." }
            ]}
          ]
        },
        {
          kind: "choice",
          page: 52,
          exercise: "2",
          title: "Act out. Розіграйте в парах.",
          hint: "Обери, що каже Джек. Потім розіграйте сцену вголос.",
          questions: [
            { q: "Picture 2. Jack likes …", options: [{ label: "bananas", src: "images/banana.jpg", ok: true }, { label: "yoghurt", src: "images/yoghurt_pot.jpg" }] },
            { q: "Picture 3. Jack likes …", options: [{ label: "chicken", src: "images/chicken.jpg", ok: true }, { label: "rice", src: "images/rice.jpg" }] },
            { q: "Picture 4. Jack likes …", options: [{ label: "chocolate", src: "images/chocolate.jpg" }, { label: "biscuits", src: "images/cookies.jpg", ok: true }] },
            { q: "Picture 5. Jack likes …", options: [{ label: "juice", src: "images/juice_carton.jpg", ok: true }, { label: "a sandwich", src: "images/cheese_sandwich.jpg" }] },
            { q: "Picture 6. Jack says …", options: [{ label: "I'm full. Thank you, guys.", ok: true }, { label: "I'm hungry." }] }
          ]
        },
        {
          kind: "order",
          extra: true,
          title: "Take it and eat it.",
          hint: "Склади речення з історії.",
          prompt: "Put the words in order.",
          answer: ["I", "like", "bananas.", "Take", "them", "and", "eat", "them."]
        }
      ]
    },
    {
      id: "l13",
      code: "L13–15",
      titleEn: "Revision",
      titleUk: "Повторення",
      pages: "53–54",
      pageImages: ["pages/u3_book_p53_pdf55.jpg", "pages/u3_book_p54_pdf56.jpg"],
      tasks: [
        {
          kind: "board",
          page: 53,
          exercise: "1",
          title: "Let’s play. Пограймо! Гра «Кубики».",
          hint: "Кинь два кубики, додай числа і відповідай на клітинку. Неправильна відповідь — фішка лишається.",
          squares: [
            { n: 1, q: "What is it?", img: "images/strawberry.jpg", options: [{ label: "a strawberry", ok: true }, { label: "a cherry" }, { label: "a pear" }] },
            { n: 2, q: "What number is it? 15", options: [{ label: "fifteen", ok: true }, { label: "five" }, { label: "fifty" }] },
            { n: 3, q: "What have you got for breakfast?", options: [
              { label: "I’ve got an egg for breakfast.", ok: true },
              { label: "I’ve got a cheese sandwich for breakfast.", ok: true },
              { label: "Yes, I do." }
            ]},
            { n: 4, q: "Do you like grapes?", options: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't.", ok: true }, { label: "Yes, I have." }] },
            { n: 5, q: "What number is it? 12", options: [{ label: "twelve", ok: true }, { label: "twenty" }, { label: "two" }] },
            { n: 6, q: "How much is it? Juice — 19 hryvnias.", options: [{ label: "It's nineteen hryvnias.", ok: true }, { label: "It's nine hryvnias." }, { label: "It's sixteen hryvnias." }] },
            { n: 7, q: "What is it?", emoji: "🧅", options: [{ label: "an onion", ok: true }, { label: "a tomato" }, { label: "a carrot" }] },
            { n: 8, q: "What number is it? 11", options: [{ label: "eleven", ok: true }, { label: "seven" }, { label: "twelve" }] },
            { n: 9, q: "Do you like cheese?", options: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't.", ok: true }, { label: "Yes, I have." }] },
            { n: 10, q: "What is it?", emoji: "🥬", options: [{ label: "cabbage", ok: true }, { label: "salad" }, { label: "peas" }] },
            { n: 11, q: "How much is it? Jam — 18 hryvnias.", options: [{ label: "It's eighteen hryvnias.", ok: true }, { label: "It's eight hryvnias." }, { label: "It's eighty hryvnias." }] },
            { n: 12, q: "What have you got for dinner?", options: [
              { label: "I’ve got chicken and rice for dinner.", ok: true },
              { label: "I’ve got soup for dinner.", ok: true },
              { label: "I am seven." }
            ]},
            { n: 13, q: "What is it?", img: "images/spaghetti.jpg", options: [{ label: "spaghetti", ok: true }, { label: "soup" }, { label: "rice" }] },
            { n: 14, q: "What number is it? 20", options: [{ label: "twenty", ok: true }, { label: "twelve" }, { label: "two" }] },
            { n: 15, q: "What have you got for lunch?", options: [
              { label: "I’ve got soup and bread for lunch.", ok: true },
              { label: "I’ve got a sandwich for lunch.", ok: true },
              { label: "How much is it?" }
            ]},
            { n: 16, q: "How much is it? Water — 14 hryvnias.", options: [{ label: "It's fourteen hryvnias.", ok: true }, { label: "It's four hryvnias." }, { label: "It's forty hryvnias." }] },
            { n: 17, q: "Do you like rice?", options: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't.", ok: true }, { label: "Yes, I have." }] },
            { n: 18, q: "What is it?", emoji: "🫛", options: [{ label: "peas", ok: true }, { label: "grapes" }, { label: "cabbage" }] },
            { n: 19, q: "What number is it? 13", options: [{ label: "thirteen", ok: true }, { label: "thirty" }, { label: "three" }] },
            { n: 20, q: "What is it?", img: "images/pear.jpg", options: [{ label: "a pear", ok: true }, { label: "a peach" }, { label: "an apple" }] },
            { n: 21, q: "Do you like vegetables?", options: [{ label: "Yes, I do.", ok: true }, { label: "No, I don't.", ok: true }, { label: "Yes, I have." }] },
            { n: 22, q: "What number is it? 16", options: [{ label: "sixteen", ok: true }, { label: "sixty" }, { label: "six" }] }
          ]
        },
        {
          kind: "menu",
          page: 54,
          exercise: "2",
          title: "Project work. Проєктна робота.",
          hint: "What have you got for breakfast, lunch and dinner? Draw and say. Намалюй на папері і обери слова тут.",
          model: "I’ve got ... for breakfast. I’ve got ... for lunch. I’ve got ... for dinner.",
          meals: ["breakfast", "lunch", "dinner"],
          foods: ["an egg", "a cheese sandwich", "soup", "chicken and rice", "spaghetti", "tea with biscuits"]
        },
        {
          kind: "multi",
          page: 54,
          exercise: "3",
          title: "Listen and match. One picture is extra. Прослухай і з’єднай. Один малюнок є зайвим.",
          hint: "Познач малюнки, які чуєш. Зайвий не позначай.",
          audio: track("u3_p54_L13_15_ex3.mp3", "13–15", "3"),
          options: [
            { label: "a cheese sandwich and a cup of tea", src: "images/cheese_sandwich.jpg", ok: true },
            { label: "spaghetti, chicken and a tomato", src: "images/spaghetti.jpg", ok: true },
            { label: "a banana, yoghurt and biscuits", src: "images/banana.jpg" },
            { label: "rice, a sausage and milk", src: "images/rice.jpg" }
          ]
        },
        {
          kind: "multi",
          page: 54,
          exercise: "4",
          title: "Let’s play. Пограймо. Гра «I Like “C” Food».",
          hint: "Познач їжу на літеру C.",
          options: [
            { label: "cucumber", emoji: "🥒", ok: true },
            { label: "cabbage", emoji: "🥬", ok: true },
            { label: "carrot", src: "images/carrot.jpg", ok: true },
            { label: "cheese", src: "images/cheese.jpg", ok: true },
            { label: "chicken", src: "images/chicken.jpg", ok: true },
            { label: "cake", src: "images/cake.jpg", ok: true },
            { label: "banana", src: "images/banana.jpg" },
            { label: "rice", src: "images/rice.jpg" },
            { label: "soup", src: "images/soup.jpg" }
          ]
        }
      ]
    }
  ],
  quiz: [
    {
      kind: "choice",
      extra: true,
      title: "Unit 3 Revision",
      hint: "Обери правильну відповідь. Короткий тест після всіх уроків.",
      questions: [
        { q: "I have got a banana. I like ___.", options: [{ label: "banana" }, { label: "bananas", ok: true }, { label: "a bananas" }] },
        { q: "I like sausages, I don't like ___.", options: [{ label: "cabbage", ok: true }, { label: "sausages" }, { label: "carrots" }] },
        { q: "Have you got a sandwich for lunch?", options: [{ label: "Yes, I have.", ok: true }, { label: "Yes, I do." }, { label: "I like sandwiches." }] },
        { q: "What's in your lunchbox?", options: [{ label: "A sausage, a sandwich and water.", ok: true }, { label: "Yes, I do." }, { label: "How much is it?" }] },
        { q: "How much is this cola? It is ___ hryvnias.", options: [{ label: "fourteen", ok: true }, { label: "four" }, { label: "forty" }] },
        { q: "seven + five =", options: [{ label: "eleven" }, { label: "twelve", ok: true }, { label: "thirteen" }] },
        { q: "I’m hungry. ___ go to the café.", options: [{ label: "Let's", ok: true }, { label: "Like" }, { label: "Have" }] },
        { q: "I like chicken ___ I don't like rice.", options: [{ label: "but", ok: true }, { label: "and" }, { label: "too" }] },
        { q: "Jack likes bananas. The friend says:", options: [{ label: "Take them and eat them.", ok: true }, { label: "Take it and drink it." }, { label: "I haven't got my money." }] },
        { q: "15 is", options: [{ label: "fifteen", ok: true }, { label: "five" }, { label: "fifty" }] }
      ]
    }
  ]
};
