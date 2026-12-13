export const SHAPES = [
  {
    id: 'circle',
    name: { ru: 'Круг', uk: 'Коло', en: 'Circle' },
    question: {
      ru: 'Найди круг — он ровный, без единого уголка, как солнышко или колесо!',
      uk: 'Знайди коло — воно рівне, без жодного куточка, як сонечко чи колесо!',
      en: 'Find the circle — it is perfectly round with no corners, like the sun or a wheel!',
    },
    fact: {
      ru: 'У круга нет ни одного угла, поэтому круглые колёса так легко катятся!',
      uk: 'У кола немає жодного кута, тому круглі колеса так легко котяться!',
      en: 'A circle has zero corners, which is why round wheels roll so smoothly!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><circle cx="60" cy="60" r="44" fill="#EF4444" stroke="#991B1B" stroke-width="5"/></svg>`,
  },
  {
    id: 'square',
    name: { ru: 'Квадрат', uk: 'Квадрат', en: 'Square' },
    question: {
      ru: 'Найди квадрат — у него четыре ровных уголка и все четыре стороны одинаковые!',
      uk: 'Знайди квадрат — у нього чотири рівні куточки і всі чотири сторони однакові!',
      en: 'Find the square — it has four neat corners and four equal sides!',
    },
    fact: {
      ru: 'У квадрата все четыре стороны одной длины, как у кубика из конструктора!',
      uk: 'У квадрата всі чотири сторони однакової довжини, як у кубика з конструктора!',
      en: 'All four sides of a square are the exact same length, just like a building block!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="20" y="20" width="80" height="80" rx="6" fill="#3B82F6" stroke="#1D4ED8" stroke-width="5"/></svg>`,
  },
  {
    id: 'triangle',
    name: { ru: 'Треугольник', uk: 'Трикутник', en: 'Triangle' },
    question: {
      ru: 'Найди треугольник — у него ровно три стороны и три острых уголка!',
      uk: 'Знайди трикутник — у нього рівно три сторони і три гострі куточки!',
      en: 'Find the triangle — it has three straight sides and three pointy corners!',
    },
    fact: {
      ru: 'Треугольник похож на кусочек пиццы, крышу домика или ёлочку!',
      uk: 'Трикутник схожий на шматочок піци, дах будиночка або ялинку!',
      en: 'A triangle looks like a slice of pizza, a sailboat sail, or a mountain peak!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,16 106,98 14,98" fill="#22C55E" stroke="#15803D" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'rectangle',
    name: { ru: 'Прямоугольник', uk: 'Прямокутник', en: 'Rectangle' },
    question: {
      ru: 'Найди прямоугольник — он вытянутый, как шоколадка, дверь или телефон!',
      uk: 'Знайди прямокутник — він витягнутий, як шоколадка, двері чи телефон!',
      en: 'Find the rectangle — it is stretched out long, like a chocolate bar or a door!',
    },
    fact: {
      ru: 'У прямоугольника две длинные стороны и две короткие — как у книги или экрана!',
      uk: 'У прямокутника дві довгі сторони і дві короткі — як у книжки чи екрана!',
      en: 'A rectangle has two long sides and two shorter sides, just like a book!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><rect x="10" y="32" width="100" height="56" rx="6" fill="#F97316" stroke="#C2410C" stroke-width="5"/></svg>`,
  },
  {
    id: 'star',
    name: { ru: 'Звезда', uk: 'Зірка', en: 'Star' },
    question: {
      ru: 'Найди звезду — у неё пять ярких острых лучиков!',
      uk: 'Знайди зірку — у неї п’ять яскравих гострих промінчиків!',
      en: 'Find the star — it has five bright pointy tips!',
    },
    fact: {
      ru: 'Звёздочки сияют на ночном небе и на самых крутых наградах!',
      uk: 'Зірочки сяють на нічному небі й на найкрутіших нагородах!',
      en: 'Stars sparkle in the night sky and on champion trophies!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,12 73,44 108,46 81,68 90,103 60,83 30,103 39,68 12,46 47,44" fill="#FACC15" stroke="#CA8A04" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'heart',
    name: { ru: 'Сердце', uk: 'Серце', en: 'Heart' },
    question: {
      ru: 'Найди сердечко — самую добрую фигуру на свете!',
      uk: 'Знайди сердечко — найдобрішу фігуру у світі!',
      en: 'Find the heart — the sweetest, friendliest shape of all!',
    },
    fact: {
      ru: 'Сердечко — символ любви, дружбы и тёплых объятий!',
      uk: 'Сердечко — символ любові, дружби та теплих обіймів!',
      en: 'A heart is the symbol of love, kindness, and warm hugs!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M60 100 C24 76 14 54 14 38 C14 23 26 14 39 14 C48 14 55 19 60 27 C65 19 72 14 81 14 C94 14 106 23 106 38 C106 54 96 76 60 100 Z" fill="#EC4899" stroke="#BE185D" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'oval',
    name: { ru: 'Овал', uk: 'Овал', en: 'Oval' },
    question: {
      ru: 'Найди овал — он похож на вытянутый круг, яйцо динозавра или воздушный шарик!',
      uk: 'Знайди овал — він схожий на витягнуте коло, яйце динозавра чи повітряну кульку!',
      en: 'Find the oval — it looks like a stretched circle, a dinosaur egg, or a balloon!',
    },
    fact: {
      ru: 'У овала, как и у круга, совсем нет углов, но он вытянутый!',
      uk: 'У овала, як і в кола, зовсім немає кутів, але він витягнутий!',
      en: 'Just like a circle, an oval has no corners — it is just stretched out like an egg!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><ellipse cx="60" cy="60" rx="50" ry="33" fill="#06B6D4" stroke="#0E7490" stroke-width="5"/></svg>`,
  },
  {
    id: 'diamond',
    name: { ru: 'Ромб', uk: 'Ромб', en: 'Diamond' },
    question: {
      ru: 'Найди ромб — он похож на воздушного змея или драгоценный кристалл!',
      uk: 'Знайди ромб — він схожий на повітряного змія або коштовний кристал!',
      en: 'Find the diamond — it looks like a flying kite or a sparkling gem!',
    },
    fact: {
      ru: 'Ромб — это квадрат, который поставили на один уголок, чтобы он стал похож на кристалл!',
      uk: 'Ромб — це квадрат, який поставили на один куточок, щоб він став схожим на кристал!',
      en: 'A diamond (rhombus) has four equal sides and looks just like a bright kite!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,12 104,60 60,108 16,60" fill="#A855F7" stroke="#7E22CE" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'pentagon',
    name: { ru: 'Пятиугольник', uk: 'П’ятикутник', en: 'Pentagon' },
    question: {
      ru: 'Найди пятиугольник — у него ровно пять сторон и пять уголков, как у домика!',
      uk: 'Знайди п’ятикутник — у нього рівно п’ять сторін і п’ять куточків, як у будиночка!',
      en: 'Find the pentagon — it has five sides and five corners, shaped like a little house!',
    },
    fact: {
      ru: 'Из чёрных пятиугольников состоит классический футбольный мяч!',
      uk: 'Із чорних п’ятикутників складається класичний футбольний м’яч!',
      en: 'The black patches on a classic soccer ball are pentagons!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="60,14 105,47 88,100 32,100 15,47" fill="#10B981" stroke="#047857" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'hexagon',
    name: { ru: 'Шестиугольник', uk: 'Шестикутник', en: 'Hexagon' },
    question: {
      ru: 'Найди шестиугольник — у него шесть сторон, как у пчелиных сот!',
      uk: 'Знайди шестикутник — у нього шість сторін, як у бджолиних стільників!',
      en: 'Find the hexagon — it has six sides, just like a bee’s honeycomb!',
    },
    fact: {
      ru: 'Пчёлы строят соты в форме шестиугольников, потому что так помещается больше всего мёда!',
      uk: 'Бджоли будують стільники у формі шестикутників, бо так поміщається найбільше меду!',
      en: 'Bees build honeycombs out of hexagons because they fit together with zero wasted space!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="34,18 86,18 110,60 86,102 34,102 10,60" fill="#F59E0B" stroke="#B45309" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'semicircle',
    name: { ru: 'Полукруг', uk: 'Півколо', en: 'Semicircle' },
    question: {
      ru: 'Найди полукруг — это ровно половинка круга, похожая на радугу или дольку арбуза!',
      uk: 'Знайди півколо — це рівно половинка кола, схожа на веселку або скибочку кавуна!',
      en: 'Find the semicircle — it is half of a circle, like a rainbow or a watermelon slice!',
    },
    fact: {
      ru: 'Если сложить два одинаковых полукруга вместе, получится целый круг!',
      uk: 'Якщо скласти два однакові півкола разом, вийде ціле коло!',
      en: 'Put two matching semicircles together and you get a whole circle!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><path d="M14 82 A46 46 0 0 1 106 82 Z" fill="#FB7185" stroke="#BE123C" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'trapezoid',
    name: { ru: 'Трапеция', uk: 'Трапеція', en: 'Trapezoid' },
    question: {
      ru: 'Найди трапецию — у неё узкая крыша сверху и широкое основание снизу, как у лодочки или юбочки!',
      uk: 'Знайди трапецію — у неї вузький верх і широка основа знизу, як у човника чи даху!',
      en: 'Find the trapezoid — narrower on top and wider on the bottom, like a roof or a little boat!',
    },
    fact: {
      ru: 'Трапеция похожа на треугольник, у которого аккуратно срезали самую верхушку!',
      uk: 'Трапеція схожа на трикутник, у якого акуратно зрізали саму верхівку!',
      en: 'A trapezoid looks like a triangle with the very top neatly trimmed flat!',
    },
    svg: `<svg viewBox="0 0 120 120" xmlns="http://www.w3.org/2000/svg"><polygon points="34,26 86,26 108,94 12,94" fill="#6366F1" stroke="#4338CA" stroke-width="5" stroke-linejoin="round"/></svg>`,
  },
];
