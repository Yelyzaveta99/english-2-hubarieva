/* Course map for «Англійська мова. 2 клас» (Губарєва, Павліченко, Залюбовська, Ранок, 2024).
   To add a unit later:
   1. Copy js/unit3.js to js/unitN.js and fill window.UNIT.
   2. Copy unit3.html to unitN.html and point the script tag at js/unitN.js.
   3. Set href below and status to "ready". The home page reads this list. */
window.COURSE = {
  book: "Англійська мова. 2 клас",
  authors: "Губарєва С. С., Павліченко О. М., Залюбовська Л. В.",
  publisher: "Ранок, 2024",
  units: [
    { id: 1, titleEn: "My Family and Friends", titleUk: "Моя сім'я і друзі", pages: "5–20", status: "soon" },
    { id: 2, titleEn: "My School", titleUk: "Моя школа", pages: "21–36", status: "soon" },
    { id: 3, titleEn: "Tasty Food", titleUk: "Смачна їжа", pages: "37–54", status: "ready", href: "unit3.html" },
    { id: 4, titleEn: "Our Holidays", titleUk: "Наші свята", pages: "55–75", status: "soon" },
    { id: 5, titleEn: "Time For Fun", titleUk: "Час для розваг", pages: "76–97", status: "soon" },
    { id: 6, titleEn: "This Is Me!", titleUk: "Це я!", pages: "98–118", status: "soon" },
    { id: 7, titleEn: "Our World", titleUk: "Наш світ", pages: "119–137", status: "soon" }
  ]
};
