export const FLAGS = [
  // ===== EASY (12) =====
  {
    id: 'ukraine',
    level: 'easy',
    name: { ru: 'Украина', uk: 'Україна', en: 'Ukraine' },
    fact: {
      ru: 'Синий цвет на флаге Украины — это чистое небо, а жёлтый — золотые поля пшеницы!',
      uk: 'Синій колір на прапорі України — це чисте небо, а жовтий — золоті поля пшениці!',
      en: 'Blue on the Ukrainian flag is the clear sky, and yellow is golden wheat fields!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="20" fill="#0057B7"/><rect y="20" width="60" height="20" fill="#FFD700"/></svg>`,
  },
  {
    id: 'russia',
    level: 'easy',
    name: { ru: 'Россия', uk: 'Росія', en: 'Russia' },
    fact: {
      ru: 'Флаг России состоит из трёх полос: белой, синей и красной!',
      uk: 'Прапор Росії складається з трьох смуг: білої, синьої та червоної!',
      en: 'The flag of Russia has three horizontal stripes: white, blue, and red!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#FFFFFF"/><rect y="13.3" width="60" height="13.4" fill="#0039A6"/><rect y="26.6" width="60" height="13.4" fill="#D52B1E"/></svg>`,
  },
  {
    id: 'japan',
    level: 'easy',
    name: { ru: 'Япония', uk: 'Японія', en: 'Japan' },
    fact: {
      ru: 'Красный круг в центре флага Японии — это яркое восходящее солнце!',
      uk: 'Червоне коло в центрі прапора Японії — це яскраве сонце, що сходить!',
      en: 'The red circle in the center of Japan’s flag represents the rising sun!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><circle cx="30" cy="20" r="11" fill="#BC002D"/></svg>`,
  },
  {
    id: 'france',
    level: 'easy',
    name: { ru: 'Франция', uk: 'Франція', en: 'France' },
    fact: {
      ru: 'У флага Франции три вертикальные полосы: синяя, белая и красная!',
      uk: 'У прапора Франції три вертикальні смуги: синя, біла і червона!',
      en: 'France’s flag has three vertical stripes: blue, white, and red!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#0055A4"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#EF4135"/></svg>`,
  },
  {
    id: 'italy',
    level: 'easy',
    name: { ru: 'Италия', uk: 'Італія', en: 'Italy' },
    fact: {
      ru: 'Зелёный, белый и красный — цвета флага Италии, как базилик, сыр и помидор на пицце!',
      uk: 'Зелений, білий і червоний — кольори прапора Італії, як базилік, сир і томат на піці!',
      en: 'Green, white, and red on Italy’s flag match basil, mozzarella, and tomato on pizza!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#009246"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#CE2B37"/></svg>`,
  },
  {
    id: 'germany',
    level: 'easy',
    name: { ru: 'Германия', uk: 'Німеччина', en: 'Germany' },
    fact: {
      ru: 'На флаге Германии три яркие полосы: чёрная, красная и золотисто-жёлтая!',
      uk: 'На прапорі Німеччини три яскраві смуги: чорна, червона та золотисто-жовта!',
      en: 'Germany’s flag has three bold horizontal stripes: black, red, and gold!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#111111"/><rect y="13.3" width="60" height="13.4" fill="#DD0000"/><rect y="26.6" width="60" height="13.4" fill="#FFCE00"/></svg>`,
  },
  {
    id: 'usa',
    level: 'easy',
    name: { ru: 'США', uk: 'США', en: 'USA' },
    fact: {
      ru: 'На флаге США много белых звёздочек на синем поле и красно-белые полоски!',
      uk: 'На прапорі США багато білих зірочок на синьому полі та червоно-білі смужки!',
      en: 'The USA flag has bright white stars on blue and red-and-white stripes!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><g fill="#B22234"><rect y="0" width="60" height="3.1"/><rect y="6.2" width="60" height="3.1"/><rect y="12.3" width="60" height="3.1"/><rect y="18.5" width="60" height="3.1"/><rect y="24.6" width="60" height="3.1"/><rect y="30.8" width="60" height="3.1"/><rect y="36.9" width="60" height="3.1"/></g><rect width="26" height="21.5" fill="#3C3B6E"/><g fill="#FFFFFF"><circle cx="4.5" cy="4" r="1.2"/><circle cx="10" cy="4" r="1.2"/><circle cx="15.5" cy="4" r="1.2"/><circle cx="21" cy="4" r="1.2"/><circle cx="7.2" cy="8.2" r="1.2"/><circle cx="12.7" cy="8.2" r="1.2"/><circle cx="18.2" cy="8.2" r="1.2"/><circle cx="4.5" cy="12.4" r="1.2"/><circle cx="10" cy="12.4" r="1.2"/><circle cx="15.5" cy="12.4" r="1.2"/><circle cx="21" cy="12.4" r="1.2"/><circle cx="7.2" cy="16.6" r="1.2"/><circle cx="12.7" cy="16.6" r="1.2"/><circle cx="18.2" cy="16.6" r="1.2"/></g></svg>`,
  },
  {
    id: 'uk',
    level: 'easy',
    name: { ru: 'Великобритания', uk: 'Велика Британія', en: 'United Kingdom' },
    fact: {
      ru: 'Флаг Великобритании называют «Юнион Джек» — на нём переплетаются красные и белые кресты!',
      uk: 'Прапор Великої Британії називають «Юніон Джек» — на ньому переплітаються хрести!',
      en: 'The UK flag is called the Union Jack, made of crossing red and white stripes!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#012169"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#FFFFFF" stroke-width="7"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#C8102E" stroke-width="3"/><path d="M30,0 V40 M0,20 H60" stroke="#FFFFFF" stroke-width="11"/><path d="M30,0 V40 M0,20 H60" stroke="#C8102E" stroke-width="6"/></svg>`,
  },
  {
    id: 'brazil',
    level: 'easy',
    name: { ru: 'Бразилия', uk: 'Бразилія', en: 'Brazil' },
    fact: {
      ru: 'Зелёный флаг Бразилии напоминает о больших джунглях Амазонки, а в центре — синий шар со звёздами!',
      uk: 'Зелений прапор Бразилії нагадує про джунглі Амазонки, а в центрі — синя куля із зірками!',
      en: 'Brazil’s green flag represents the Amazon rainforest, with a starry blue globe in the middle!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#009C3B"/><polygon points="30,4 54,20 30,36 6,20" fill="#FFDF00"/><circle cx="30" cy="20" r="8.5" fill="#002776"/><path d="M22,19 Q30,15 38,21" stroke="#FFFFFF" stroke-width="1.8" fill="none"/></svg>`,
  },
  {
    id: 'canada',
    level: 'easy',
    name: { ru: 'Канада', uk: 'Канада', en: 'Canada' },
    fact: {
      ru: 'В центре флага Канады нарисован красный кленовый лист — символ этой страны!',
      uk: 'У центрі прапора Канади намальований червоний кленовий лист — символ цієї країни!',
      en: 'In the center of Canada’s flag is a bright red maple leaf!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="15" height="40" fill="#FF0000"/><rect x="15" width="30" height="40" fill="#FFFFFF"/><rect x="45" width="15" height="40" fill="#FF0000"/><path d="M30,8 L32.2,14 L36,12.5 L34.5,17.5 L39,17 L37,20 L39.5,22 L34,23.5 L35,26.5 L31,25.5 L31,32 L29,32 L29,25.5 L25,26.5 L26,23.5 L20.5,22 L23,20 L21,17 L25.5,17.5 L24,12.5 L27.8,14 Z" fill="#FF0000"/></svg>`,
  },
  {
    id: 'china',
    level: 'easy',
    name: { ru: 'Китай', uk: 'Китай', en: 'China' },
    fact: {
      ru: 'Флаг Китая ярко-красный, а в углу сияют одна большая и четыре маленькие жёлтые звёздочки!',
      uk: 'Прапор Китаю яскраво-червоний, а в кутку сяють одна велика і чотири маленькі зірочки!',
      en: 'China’s flag is bright red with one big yellow star and four smaller stars!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#DE2910"/><g fill="#FFDE00"><polygon points="10,6 11.4,10.2 15.8,10.2 12.2,12.8 13.6,17 10,14.4 6.4,17 7.8,12.8 4.2,10.2 8.6,10.2"/><circle cx="19" cy="6.5" r="1.5"/><circle cx="22" cy="10.5" r="1.5"/><circle cx="22" cy="15.5" r="1.5"/><circle cx="19" cy="19.5" r="1.5"/></g></svg>`,
  },
  {
    id: 'switzerland',
    level: 'easy',
    name: { ru: 'Швейцария', uk: 'Швейцарія', en: 'Switzerland' },
    fact: {
      ru: 'На красном флаге Швейцарии нарисован аккуратный белый крестик!',
      uk: 'На червоному прапорі Швейцарії намальований акуратний білий хрестик!',
      en: 'Switzerland’s red flag has a bold white cross right in the middle!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FF0000"/><rect x="26" y="9" width="8" height="22" fill="#FFFFFF"/><rect x="19" y="16" width="22" height="8" fill="#FFFFFF"/></svg>`,
  },

  // ===== MEDIUM (12) =====
  {
    id: 'spain',
    level: 'medium',
    name: { ru: 'Испания', uk: 'Іспанія', en: 'Spain' },
    fact: {
      ru: 'У Испании солнечный жёлто-красный флаг с красивым гербом!',
      uk: 'В Іспанії сонячний жовто-червоний прапор із гарним гербом!',
      en: 'Spain has a sunny yellow and red flag with a royal crest!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="10" fill="#AA151B"/><rect y="10" width="60" height="20" fill="#F1BF00"/><rect y="30" width="60" height="10" fill="#AA151B"/><rect x="13" y="14" width="7" height="12" rx="2" fill="#AA151B"/><circle cx="16.5" cy="12.8" r="2.2" fill="#D97706"/></svg>`,
  },
  {
    id: 'turkey',
    level: 'medium',
    name: { ru: 'Турция', uk: 'Туреччина', en: 'Turkey' },
    fact: {
      ru: 'На красном флаге Турции сияют белый полумесяц и звезда!',
      uk: 'На червоному прапорі Туреччини сяють білий півмісяць і зірка!',
      en: 'Turkey’s red flag features a white crescent moon and a star!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#E30A17"/><circle cx="24" cy="20" r="9.5" fill="#FFFFFF"/><circle cx="26.8" cy="20" r="7.5" fill="#E30A17"/><polygon points="36,15.5 37.3,18.8 40.8,18.8 38,20.9 39.1,24.2 36,22.2 32.9,24.2 34,20.9 31.2,18.8 34.7,18.8" fill="#FFFFFF"/></svg>`,
  },
  {
    id: 'egypt',
    level: 'medium',
    name: { ru: 'Египет', uk: 'Єгипет', en: 'Egypt' },
    fact: {
      ru: 'На флаге Египта красная, белая и чёрная полосы, а в центре — золотой орёл!',
      uk: 'На прапорі Єгипту червона, біла та чорна смуги, а в центрі — золотий орел!',
      en: 'Egypt’s flag has red, white, and black stripes with a golden eagle in the center!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#CE1126"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.6" width="60" height="13.4" fill="#111111"/><path d="M26,16 L30,14.5 L34,16 L33,24 L30,25.5 L27,24 Z" fill="#C09300"/></svg>`,
  },
  {
    id: 'greece',
    level: 'medium',
    name: { ru: 'Греция', uk: 'Греція', en: 'Greece' },
    fact: {
      ru: 'Синие и белые полоски флага Греции напоминают о синем море и белых волнах!',
      uk: 'Сині та білі смужки прапора Греції нагадують про синє море та білі хвилі!',
      en: 'The blue and white stripes of Greece’s flag remind us of the sunny sea and white waves!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#0D5EAF"/><g fill="#FFFFFF"><rect y="4.5" width="60" height="4.4"/><rect y="13.4" width="60" height="4.4"/><rect y="22.3" width="60" height="4.4"/><rect y="31.2" width="60" height="4.4"/></g><rect width="22" height="22" fill="#0D5EAF"/><rect x="9" width="4" height="22" fill="#FFFFFF"/><rect y="9" width="22" height="4" fill="#FFFFFF"/></svg>`,
  },
  {
    id: 'sweden',
    level: 'medium',
    name: { ru: 'Швеция', uk: 'Швеція', en: 'Sweden' },
    fact: {
      ru: 'У Швеции синий флаг с ярким жёлтым скандинавским крестом!',
      uk: 'У Швеції синій прапор із яскравим жовтим скандинавським хрестом!',
      en: 'Sweden has a bright blue flag with a golden yellow cross!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#006AA7"/><rect x="17" width="8" height="40" fill="#FECC00"/><rect y="16" width="60" height="8" fill="#FECC00"/></svg>`,
  },
  {
    id: 'poland',
    level: 'medium',
    name: { ru: 'Польша', uk: 'Польща', en: 'Poland' },
    fact: {
      ru: 'Флаг Польши очень простой и яркий: белая полоса сверху и красная снизу!',
      uk: 'Прапор Польщі дуже простий і яскравий: біла смуга зверху і червона знизу!',
      en: 'Poland’s flag is simple and bright: white on top and red on the bottom!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="20" fill="#FFFFFF"/><rect y="20" width="60" height="20" fill="#DC143C"/></svg>`,
  },
  {
    id: 'south_korea',
    level: 'medium',
    name: { ru: 'Южная Корея', uk: 'Південна Корея', en: 'South Korea' },
    fact: {
      ru: 'В центре флага Южной Кореи — красно-синий круг гармонии, а по углам чёрные чёрточки!',
      uk: 'У центрі прапора Південної Кореї — червоно-синє коло гармонії, а по кутах чорні рисочки!',
      en: 'South Korea’s flag has a red-and-blue harmony circle in the center and black bars in the corners!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><circle cx="30" cy="20" r="9" fill="#CD2E3A"/><path d="M21,20 A9,9 0 0,0 39,20 A4.5,4.5 0 0,0 30,20 A4.5,4.5 0 0,1 21,20 Z" fill="#0047A0"/><g stroke="#111111" stroke-width="1.7"><path d="M8,12 L15,6 M10,14 L17,8 M12,16 L19,10"/><path d="M41,10 L48,16 M43,8 L50,14 M45,6 L52,12"/><path d="M8,28 L15,34 M10,26 L17,32 M12,24 L19,30"/><path d="M41,30 L48,24 M43,32 L50,26 M45,34 L52,28"/></g></svg>`,
  },
  {
    id: 'australia',
    level: 'medium',
    name: { ru: 'Австралия', uk: 'Австралія', en: 'Australia' },
    fact: {
      ru: 'На синем флаге Австралии сияют белые звёзды созвездия Южный Крест!',
      uk: 'На синьому прапорі Австралії сяють білі зірки сузір’я Південний Хрест!',
      en: 'Australia’s blue flag shines with the bright stars of the Southern Cross!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#00008B"/><rect width="28" height="20" fill="#012169"/><path d="M0,0 L28,20 M28,0 L0,20" stroke="#FFFFFF" stroke-width="3.5"/><path d="M0,0 L28,20 M28,0 L0,20" stroke="#C8102E" stroke-width="1.5"/><path d="M14,0 V20 M0,10 H28" stroke="#FFFFFF" stroke-width="5"/><path d="M14,0 V20 M0,10 H28" stroke="#C8102E" stroke-width="2.8"/><g fill="#FFFFFF"><circle cx="14" cy="30" r="3.4"/><circle cx="44" cy="9" r="2.2"/><circle cx="38" cy="18" r="2.2"/><circle cx="51" cy="16" r="2.2"/><circle cx="44" cy="31" r="2.4"/><circle cx="48" cy="23" r="1.4"/></g></svg>`,
  },
  {
    id: 'mexico',
    level: 'medium',
    name: { ru: 'Мексика', uk: 'Мексика', en: 'Mexico' },
    fact: {
      ru: 'На флаге Мексики зелёная, белая и красная полосы, а посередине — орёл на кактусе!',
      uk: 'На прапорі Мексики зелена, біла та червона смуги, а посередині — орел на кактусі!',
      en: 'Mexico’s flag has green, white, and red stripes with an eagle perched on a cactus in the middle!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#006847"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#CE1126"/><circle cx="30" cy="20" r="5" fill="#8B5A2B"/><path d="M26,23 Q30,27 34,23" stroke="#006847" stroke-width="2" fill="none"/></svg>`,
  },
  {
    id: 'argentina',
    level: 'medium',
    name: { ru: 'Аргентина', uk: 'Аргентина', en: 'Argentina' },
    fact: {
      ru: 'В центре голубого и белого флага Аргентины улыбается золотое солнышко!',
      uk: 'У центрі блакитного і білого прапора Аргентини усміхається золоте сонечко!',
      en: 'In the middle of Argentina’s sky-blue and white flag shines a golden sun!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#74ACDF"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.6" width="60" height="13.4" fill="#74ACDF"/><circle cx="30" cy="20" r="4.5" fill="#F6B40E"/><g stroke="#F6B40E" stroke-width="1.3"><path d="M30,12.5 V14.5 M30,25.5 V27.5 M22.5,20 H24.5 M35.5,20 H37.5 M24.7,14.7 L26.2,16.2 M33.8,23.8 L35.3,25.3 M35.3,14.7 L33.8,16.2 M26.2,23.8 L24.7,25.3"/></g></svg>`,
  },
  {
    id: 'india',
    level: 'medium',
    name: { ru: 'Индия', uk: 'Індія', en: 'India' },
    fact: {
      ru: 'На флаге Индии оранжевая, белая и зелёная полосы, а в центре — синее колесо!',
      uk: 'На прапорі Індії помаранчева, біла та зелена смуги, а в центрі — синє колесо!',
      en: 'India’s flag has orange, white, and green stripes with a navy blue wheel in the center!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#FF9933"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.6" width="60" height="13.4" fill="#138808"/><circle cx="30" cy="20" r="4.8" fill="none" stroke="#000080" stroke-width="1.4"/><circle cx="30" cy="20" r="1.2" fill="#000080"/></svg>`,
  },
  {
    id: 'netherlands',
    level: 'medium',
    name: { ru: 'Нидерланды', uk: 'Нідерланди', en: 'Netherlands' },
    fact: {
      ru: 'Флаг Нидерландов состоит из красной, белой и синей полос — там растут поля тюльпанов!',
      uk: 'Прапор Нідерландів складається з червоної, білої та синьої смуг — там ростуть поля тюльпанів!',
      en: 'The Netherlands flag has red, white, and blue stripes — it is the land of colorful tulips!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#AE1C28"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.6" width="60" height="13.4" fill="#21468B"/></svg>`,
  },

  // ===== HARD (12) =====
  {
    id: 'norway',
    level: 'hard',
    name: { ru: 'Норвегия', uk: 'Норвегія', en: 'Norway' },
    fact: {
      ru: 'У Норвегии красный флаг с синим крестом в белой обводке — страна северного сияния!',
      uk: 'У Норвегії червоний прапор із синім хрестом у білій обводці — країна північного сяйва!',
      en: 'Norway’s red flag has a blue cross outlined in white — the land of the Northern Lights!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#BA0C2F"/><rect x="16" width="10" height="40" fill="#FFFFFF"/><rect y="15" width="60" height="10" fill="#FFFFFF"/><rect x="18" width="6" height="40" fill="#00205B"/><rect y="17" width="60" height="6" fill="#00205B"/></svg>`,
  },
  {
    id: 'finland',
    level: 'hard',
    name: { ru: 'Финляндия', uk: 'Фінляндія', en: 'Finland' },
    fact: {
      ru: 'Белый цвет на флаге Финляндии — это пушистый снег, а синий крест — тысячи чистых озёр!',
      uk: 'Білий колір на прапорі Фінляндії — це пухнастий сніг, а синій хрест — тисячі чистих озер!',
      en: 'White on Finland’s flag stands for snow, and the blue cross stands for thousands of lakes!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><rect x="17" width="9" height="40" fill="#003580"/><rect y="15.5" width="60" height="9" fill="#003580"/></svg>`,
  },
  {
    id: 'portugal',
    level: 'hard',
    name: { ru: 'Португалия', uk: 'Португалія', en: 'Portugal' },
    fact: {
      ru: 'Флаг Португалии зелёный и красный, а на границе цветов сияет золотой морской герб!',
      uk: 'Прапор Португалії зелений і червоний, а на межі кольорів сяє золотий морський герб!',
      en: 'Portugal’s flag is green and red with a golden coat of arms right between them!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="24" height="40" fill="#006600"/><rect x="24" width="36" height="40" fill="#FF0000"/><circle cx="24" cy="20" r="7.5" fill="#FFCC00"/><rect x="20.5" y="16" width="7" height="8" rx="1.5" fill="#FFFFFF" stroke="#FF0000" stroke-width="1.5"/></svg>`,
  },
  {
    id: 'czechia',
    level: 'hard',
    name: { ru: 'Чехия', uk: 'Чехія', en: 'Czechia' },
    fact: {
      ru: 'На флаге Чехии белая и красная полосы, а слева — яркий синий треугольник!',
      uk: 'На прапорі Чехії біла і червона смуги, а зліва — яскравий синій трикутник!',
      en: 'Czechia’s flag has white and red stripes with a bold blue triangle on the left!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="20" fill="#FFFFFF"/><rect y="20" width="60" height="20" fill="#D7141A"/><polygon points="0,0 28,20 0,40" fill="#11457E"/></svg>`,
  },
  {
    id: 'austria',
    level: 'hard',
    name: { ru: 'Австрия', uk: 'Австрія', en: 'Austria' },
    fact: {
      ru: 'Флаг Австрии — один из самых древних в мире: красный, белый и снова красный!',
      uk: 'Прапор Австрії — один із найдавніших у світі: червоний, білий і знову червоний!',
      en: 'Austria’s red-white-red flag is one of the oldest national flags in the world!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#ED2939"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.6" width="60" height="13.4" fill="#ED2939"/></svg>`,
  },
  {
    id: 'belgium',
    level: 'hard',
    name: { ru: 'Бельгия', uk: 'Бельгія', en: 'Belgium' },
    fact: {
      ru: 'На флаге Бельгии три вертикальные полосы: чёрная, жёлтая и красная — страна вкусных вафель!',
      uk: 'На прапорі Бельгії три вертикальні смуги: чорна, жовта і червона — країна смачних вафель!',
      en: 'Belgium’s flag has black, yellow, and red vertical stripes — famous for yummy waffles!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#111111"/><rect x="20" width="20" height="40" fill="#FDDA24"/><rect x="40" width="20" height="40" fill="#EF3340"/></svg>`,
  },
  {
    id: 'ireland',
    level: 'hard',
    name: { ru: 'Ирландия', uk: 'Ірландія', en: 'Ireland' },
    fact: {
      ru: 'Ирландию называют Изумрудным островом, поэтому её флаг начинается с зелёной полосы!',
      uk: 'Ірландію називають Смарагдовим островом, тому її прапор починається із зеленої смуги!',
      en: 'Ireland is called the Emerald Isle, and its flag starts with a bright green stripe!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#169B62"/><rect x="20" width="20" height="40" fill="#FFFFFF"/><rect x="40" width="20" height="40" fill="#FF883E"/></svg>`,
  },
  {
    id: 'israel',
    level: 'hard',
    name: { ru: 'Израиль', uk: 'Ізраїль', en: 'Israel' },
    fact: {
      ru: 'На белом флаге Израиля две синие полосы и синяя шестиконечная звезда в центре!',
      uk: 'На білому прапорі Ізраїлю дві сині смуги та синя шестикутна зірка в центрі!',
      en: 'Israel’s white flag has two blue stripes and a six-pointed blue star in the middle!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><rect y="4.5" width="60" height="4.5" fill="#0038B8"/><rect y="31" width="60" height="4.5" fill="#0038B8"/><polygon points="30,12 36.5,23.5 23.5,23.5" fill="none" stroke="#0038B8" stroke-width="1.6"/><polygon points="30,28 36.5,16.5 23.5,16.5" fill="none" stroke="#0038B8" stroke-width="1.6"/></svg>`,
  },
  {
    id: 'south_africa',
    level: 'hard',
    name: { ru: 'ЮАР', uk: 'ПАР', en: 'South Africa' },
    fact: {
      ru: 'Флаг ЮАР — один из самых разноцветных в мире, на нём сразу шесть ярких цветов!',
      uk: 'Прапор ПАР — один із найрізнобарвніших у світі, на ньому одразу шість яскравих кольорів!',
      en: 'South Africa’s flag is super colorful — it has six bright colors all together!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="20" fill="#E03C31"/><rect y="20" width="60" height="20" fill="#001489"/><path d="M0,0 L26,20 L0,40" fill="none" stroke="#FFFFFF" stroke-width="12"/><path d="M26,20 H60" stroke="#FFFFFF" stroke-width="12"/><path d="M0,0 L26,20 L0,40" fill="none" stroke="#007749" stroke-width="8"/><path d="M26,20 H60" stroke="#007749" stroke-width="8"/><polygon points="0,5 19,20 0,35" fill="#FFB81C"/><polygon points="0,9 14,20 0,31" fill="#111111"/></svg>`,
  },
  {
    id: 'new_zealand',
    level: 'hard',
    name: { ru: 'Новая Зеландия', uk: 'Нова Зеландія', en: 'New Zealand' },
    fact: {
      ru: 'На флаге Новой Зеландии горят четыре красные звезды в белой обводке!',
      uk: 'На прапорі Нової Зеландії горять чотири червоні зірки в білій обводці!',
      en: 'New Zealand’s blue flag shines with four bright red stars outlined in white!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#00247D"/><rect width="28" height="20" fill="#012169"/><path d="M0,0 L28,20 M28,0 L0,20" stroke="#FFFFFF" stroke-width="3.5"/><path d="M0,0 L28,20 M28,0 L0,20" stroke="#C8102E" stroke-width="1.5"/><path d="M14,0 V20 M0,10 H28" stroke="#FFFFFF" stroke-width="5"/><path d="M14,0 V20 M0,10 H28" stroke="#C8102E" stroke-width="2.8"/><g fill="#CC142B" stroke="#FFFFFF" stroke-width="0.9"><circle cx="44" cy="9" r="2.6"/><circle cx="38" cy="18" r="2.4"/><circle cx="50" cy="17" r="2.2"/><circle cx="44" cy="31" r="2.8"/></g></svg>`,
  },
  {
    id: 'thailand',
    level: 'hard',
    name: { ru: 'Таиланд', uk: 'Таїланд', en: 'Thailand' },
    fact: {
      ru: 'На флаге Таиланда пять горизонтальных полос с широкой синей полосой ровно по центру!',
      uk: 'На прапорі Таїланду п’ять горизонтальних смуг із широкою синьою смугою рівно по центру!',
      en: 'Thailand’s flag has five stripes with a wide blue band right in the middle!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="6.7" fill="#A51931"/><rect y="6.7" width="60" height="6.7" fill="#FFFFFF"/><rect y="13.4" width="60" height="13.2" fill="#2D2A4A"/><rect y="26.6" width="60" height="6.7" fill="#FFFFFF"/><rect y="33.3" width="60" height="6.7" fill="#A51931"/></svg>`,
  },
  {
    id: 'vietnam',
    level: 'hard',
    name: { ru: 'Вьетнам', uk: 'В’єтнам', en: 'Vietnam' },
    fact: {
      ru: 'На ярко-красном флаге Вьетнама сияет одна большая золотая пятиконечная звезда!',
      uk: 'На яскраво-червоному прапорі В’єтнаму сяє одна велика золота п’ятикутна зірка!',
      en: 'Vietnam’s bright red flag has one big golden five-pointed star in the center!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#DA251D"/><polygon points="30,8 33.2,16.8 42.5,16.8 35,22.2 37.8,31 30,25.6 22.2,31 25,22.2 17.5,16.8 26.8,16.8" fill="#FFFF00"/></svg>`,
  },

  // ===== EXPERT (16) =====
  {
    id: 'nepal',
    level: 'expert',
    name: { ru: 'Непал', uk: 'Непал', en: 'Nepal' },
    fact: {
      ru: 'Непал — единственная страна в мире с непрямоугольным флагом из двух треугольников!',
      uk: 'Непал — єдина країна у світі з непрямокутним прапором із двох трикутників!',
      en: 'Nepal is the only country in the world whose flag is shaped like two stacked triangles!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#F8FAFC"/><polygon points="14,3 44,19 24,19 46,37 14,37" fill="#DC143C" stroke="#003893" stroke-width="2.6" stroke-linejoin="round"/><circle cx="23" cy="14" r="3" fill="#FFFFFF"/><circle cx="24" cy="29" r="3.6" fill="#FFFFFF"/></svg>`,
  },
  {
    id: 'seychelles',
    level: 'expert',
    name: { ru: 'Сейшелы', uk: 'Сейшели', en: 'Seychelles' },
    fact: {
      ru: 'Флаг Сейшельских островов похож на яркую радугу из пяти лучей, выходящих из угла!',
      uk: 'Прапор Сейшельських островів схожий на яскраву веселку з п’яти променів, що виходять із кута!',
      en: 'The Seychelles flag bursts out from the corner like a bright five-color rainbow!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><polygon points="0,40 0,0 20,0" fill="#003F87"/><polygon points="0,40 20,0 40,0" fill="#FCD856"/><polygon points="0,40 40,0 60,0 60,13.5" fill="#D62828"/><polygon points="0,40 60,13.5 60,27" fill="#FFFFFF"/><polygon points="0,40 60,27 60,40" fill="#007A3D"/></svg>`,
  },
  {
    id: 'bhutan',
    level: 'expert',
    name: { ru: 'Бутан', uk: 'Бутан', en: 'Bhutan' },
    fact: {
      ru: 'На жёлто-оранжевом флаге Бутана летит белый Громовой Дракон!',
      uk: 'На жовто-помаранчевому прапорі Бутану летить білий Громовий Дракон!',
      en: 'A white Thunder Dragon flies across the yellow and orange flag of Bhutan!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><polygon points="0,0 60,0 0,40" fill="#FFCC33"/><polygon points="60,0 60,40 0,40" fill="#FF4E12"/><path d="M18,28 Q26,22 30,20 Q36,16 42,12" stroke="#FFFFFF" stroke-width="5.5" stroke-linecap="round" fill="none"/><circle cx="43" cy="11.5" r="3" fill="#FFFFFF"/><circle cx="24" cy="24" r="2" fill="#FFFFFF"/><circle cx="34" cy="17" r="2" fill="#FFFFFF"/></svg>`,
  },
  {
    id: 'sri_lanka',
    level: 'expert',
    name: { ru: 'Шри-Ланка', uk: 'Шрі-Ланка', en: 'Sri Lanka' },
    fact: {
      ru: 'На флаге Шри-Ланки изображён золотой лев с мечом на бордовом фоне!',
      uk: 'На прапорі Шрі-Ланки зображений золотий лев із мечем на бордовому фоні!',
      en: 'Sri Lanka’s flag features a golden lion holding a sword on a deep maroon field!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFBE29"/><rect x="3" y="3" width="8" height="34" fill="#00534E"/><rect x="11" y="3" width="8" height="34" fill="#EB7400"/><rect x="22" y="3" width="35" height="34" fill="#8D153A"/><ellipse cx="40" cy="22" rx="9" ry="6" fill="#FFBE29"/><circle cx="33" cy="17" r="4" fill="#FFBE29"/><path d="M29,12 L29,21" stroke="#FFBE29" stroke-width="2" stroke-linecap="round"/></svg>`,
  },
  {
    id: 'kenya',
    level: 'expert',
    name: { ru: 'Кения', uk: 'Кенія', en: 'Kenya' },
    fact: {
      ru: 'В центре флага Кении — настоящий щит и два скрещённых копья!',
      uk: 'У центрі прапора Кенії — справжній щит і два схрещені списи!',
      en: 'Right in the middle of Kenya’s flag is a traditional shield with two crossed spears!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="12" fill="#111111"/><rect y="12" width="60" height="2" fill="#FFFFFF"/><rect y="14" width="60" height="12" fill="#BB0000"/><rect y="26" width="60" height="2" fill="#FFFFFF"/><rect y="28" width="60" height="12" fill="#006600"/><path d="M22,8 L38,32 M38,8 L22,32" stroke="#FFFFFF" stroke-width="1.8"/><ellipse cx="30" cy="20" rx="5.5" ry="9.5" fill="#BB0000" stroke="#111111" stroke-width="1.5"/><line x1="30" y1="11" x2="30" y2="29" stroke="#FFFFFF" stroke-width="1.4"/></svg>`,
  },
  {
    id: 'jamaica',
    level: 'expert',
    name: { ru: 'Ямайка', uk: 'Ямайка', en: 'Jamaica' },
    fact: {
      ru: 'Флаг Ямайки — единственный в мире, на котором нет ни красного, ни белого, ни синего цвета!',
      uk: 'Прапор Ямайки — єдиний у світі, на якому немає ні червоного, ні білого, ні синього кольору!',
      en: 'Jamaica’s flag is the only national flag with no red, white, or blue at all!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#009B3A"/><polygon points="0,0 26,20 0,40" fill="#111111"/><polygon points="60,0 34,20 60,40" fill="#111111"/><path d="M0,0 L60,40 M60,0 L0,40" stroke="#FED100" stroke-width="6"/></svg>`,
  },
  {
    id: 'iceland',
    level: 'expert',
    name: { ru: 'Исландия', uk: 'Ісландія', en: 'Iceland' },
    fact: {
      ru: 'Синий цвет на флаге Исландии — океан, белый — ледники, а красный крест — горячие вулканы!',
      uk: 'Синій колір на прапорі Ісландії — океан, білий — льодовики, а червоний хрест — гарячі вулкани!',
      en: 'Blue on Iceland’s flag is the ocean, white is icy glaciers, and the red cross is volcanoes!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#02529C"/><rect x="16" width="10" height="40" fill="#FFFFFF"/><rect y="15" width="60" height="10" fill="#FFFFFF"/><rect x="18" width="6" height="40" fill="#DC1E35"/><rect y="17" width="60" height="6" fill="#DC1E35"/></svg>`,
  },
  {
    id: 'estonia',
    level: 'expert',
    name: { ru: 'Эстония', uk: 'Естонія', en: 'Estonia' },
    fact: {
      ru: 'Флаг Эстонии похож на зимний пейзаж: синее небо, чёрный лес и белый снег!',
      uk: 'Прапор Естонії схожий на зимовий пейзаж: синє небо, чорний ліс і білий сніг!',
      en: 'Estonia’s flag looks like a winter scene: blue sky, dark forest, and white snow!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#0072CE"/><rect y="13.3" width="60" height="13.4" fill="#111111"/><rect y="26.6" width="60" height="13.4" fill="#FFFFFF"/></svg>`,
  },
  {
    id: 'kazakhstan',
    level: 'expert',
    name: { ru: 'Казахстан', uk: 'Казахстан', en: 'Kazakhstan' },
    fact: {
      ru: 'На бирюзовом флаге Казахстана парит золотой беркут под ярким солнцем с лучами!',
      uk: 'На бірюзовому прапорі Казахстану ширяє золотий беркут під яскравим сонцем із променями!',
      en: 'A golden eagle soars beneath a bright sun on Kazakhstan’s turquoise flag!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#00AFCA"/><rect x="3.5" y="4" width="3" height="32" fill="#FEC50C" opacity="0.9"/><circle cx="32" cy="18" r="6.5" fill="#FEC50C"/><path d="M20,26 Q32,33 44,26 Q36,28 32,25 Q28,28 20,26 Z" fill="#FEC50C"/></svg>`,
  },
  {
    id: 'georgia',
    level: 'expert',
    name: { ru: 'Грузия', uk: 'Грузія', en: 'Georgia' },
    fact: {
      ru: 'Флаг Грузии называют флагом пяти крестов: один большой красный и четыре маленьких по углам!',
      uk: 'Прапор Грузії називають прапором п’яти хрестів: один великий червоний і чотири маленькі по кутах!',
      en: 'Georgia’s white flag has five red crosses — one big cross and four small ones in the corners!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><rect x="26" width="8" height="40" fill="#FF0000"/><rect y="16" width="60" height="8" fill="#FF0000"/><g fill="#FF0000"><rect x="11.5" y="4.5" width="3" height="7"/><rect x="9.5" y="6.5" width="7" height="3"/><rect x="45.5" y="4.5" width="3" height="7"/><rect x="43.5" y="6.5" width="7" height="3"/><rect x="11.5" y="28.5" width="3" height="7"/><rect x="9.5" y="30.5" width="7" height="3"/><rect x="45.5" y="28.5" width="3" height="7"/><rect x="43.5" y="30.5" width="7" height="3"/></g></svg>`,
  },
  {
    id: 'cuba',
    level: 'expert',
    name: { ru: 'Куба', uk: 'Куба', en: 'Cuba' },
    fact: {
      ru: 'У флага Кубы синие и белые полоски и красный треугольник с белой звездой!',
      uk: 'У прапора Куби сині й білі смужки та червоний трикутник із білою зіркою!',
      en: 'Cuba’s flag has blue and white stripes with a red triangle and a white star!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><rect y="0" width="60" height="8" fill="#002A8F"/><rect y="16" width="60" height="8" fill="#002A8F"/><rect y="32" width="60" height="8" fill="#002A8F"/><polygon points="0,0 28,20 0,40" fill="#CF142B"/><polygon points="10,14 11.4,18.2 15.8,18.2 12.2,20.8 13.6,25 10,22.4 6.4,25 7.8,20.8 4.2,18.2 8.6,18.2" fill="#FFFFFF"/></svg>`,
  },
  {
    id: 'morocco',
    level: 'expert',
    name: { ru: 'Марокко', uk: 'Марокко', en: 'Morocco' },
    fact: {
      ru: 'В центре глубокого красного флага Марокко нарисована зелёная пятиконечная звезда!',
      uk: 'У центрі глибокого червоного прапора Марокко намальована зелена п’ятикутна зірка!',
      en: 'Morocco’s deep red flag has a bright green five-pointed star right in the center!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#C1272D"/><polygon points="30,10 32.8,18.5 41.8,18.5 34.5,23.8 37.3,32.3 30,27 22.7,32.3 25.5,23.8 18.2,18.5 27.2,18.5" fill="none" stroke="#006233" stroke-width="2.2" stroke-linejoin="round"/></svg>`,
  },
  {
    id: 'philippines',
    level: 'expert',
    name: { ru: 'Филиппины', uk: 'Філіппіни', en: 'Philippines' },
    fact: {
      ru: 'На флаге Филиппин синяя и красная полосы и белый треугольник с золотым солнцем и тремя звёздами!',
      uk: 'На прапорі Філіппін синя і червона смуги та білий трикутник із золотим сонцем і трьома зірками!',
      en: 'The Philippines flag has blue and red stripes with a white triangle, golden sun, and three stars!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="20" fill="#0038A8"/><rect y="20" width="60" height="20" fill="#CE1126"/><polygon points="0,0 28,20 0,40" fill="#FFFFFF"/><circle cx="10.5" cy="20" r="4.5" fill="#FCD116"/><circle cx="4.5" cy="7.5" r="1.8" fill="#FCD116"/><circle cx="4.5" cy="32.5" r="1.8" fill="#FCD116"/><circle cx="21.5" cy="20" r="1.8" fill="#FCD116"/></svg>`,
  },
  {
    id: 'croatia',
    level: 'expert',
    name: { ru: 'Хорватия', uk: 'Хорватія', en: 'Croatia' },
    fact: {
      ru: 'Флаг Хорватии легко узнать по красно-белому шахматному щиту посередине!',
      uk: 'Прапор Хорватії легко впізнати за червоно-білим шаховим щитом посередині!',
      en: 'Croatia’s flag is famous for the red-and-white checkerboard shield right in the center!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="13.4" fill="#FF0000"/><rect y="13.3" width="60" height="13.4" fill="#FFFFFF"/><rect y="26.6" width="60" height="13.4" fill="#171796"/><rect x="24" y="13" width="12" height="14" rx="2" fill="#FFFFFF" stroke="#171796" stroke-width="1"/><g fill="#FF0000"><rect x="24" y="13" width="4" height="4.5"/><rect x="32" y="13" width="4" height="4.5"/><rect x="28" y="17.5" width="4" height="4.5"/><rect x="24" y="22" width="4" height="4.5"/><rect x="32" y="22" width="4" height="4.5"/></g></svg>`,
  },
  {
    id: 'mongolia',
    level: 'expert',
    name: { ru: 'Монголия', uk: 'Монголія', en: 'Mongolia' },
    fact: {
      ru: 'У Монголии красно-сине-красный флаг с древним золотым знаком Соёмбо слева!',
      uk: 'У Монголії червоно-синьо-червоний прапор із давнім золотим знаком Сойомбо зліва!',
      en: 'Mongolia’s red-blue-red flag has a golden ancient Soyombo symbol on the left!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="40" fill="#DA2032"/><rect x="20" width="20" height="40" fill="#0066B3"/><rect x="40" width="20" height="40" fill="#DA2032"/><g fill="#FFD900"><circle cx="10" cy="12" r="2.6"/><rect x="5.5" y="16" width="2.2" height="14"/><rect x="12.3" y="16" width="2.2" height="14"/><circle cx="10" cy="23" r="2.4"/><polygon points="10,7 12,10 8,10"/></g></svg>`,
  },
  {
    id: 'uruguay',
    level: 'expert',
    name: { ru: 'Уругвай', uk: 'Уругвай', en: 'Uruguay' },
    fact: {
      ru: 'На полосатом сине-белом флаге Уругвая в белом уголке сияет золотое майское солнце!',
      uk: 'На смугастому синьо-білому прапорі Уругваю в білому кутку сяє золоте травневе сонце!',
      en: 'Uruguay’s blue-and-white striped flag has a smiling golden sun in the white corner!',
    },
    svg: `<svg viewBox="0 0 60 40" xmlns="http://www.w3.org/2000/svg"><rect width="60" height="40" fill="#FFFFFF"/><g fill="#0038A8"><rect y="4.5" width="60" height="4.4"/><rect y="13.4" width="60" height="4.4"/><rect y="22.3" width="60" height="4.4"/><rect y="31.2" width="60" height="4.4"/></g><rect width="22" height="22" fill="#FFFFFF"/><circle cx="11" cy="11" r="5" fill="#FCD116"/><g stroke="#FCD116" stroke-width="1.4"><path d="M11,3.5 V5.5 M11,16.5 V18.5 M3.5,11 H5.5 M16.5,11 H18.5 M5.8,5.8 L7.3,7.3 M14.7,14.7 L16.2,16.2 M16.2,5.8 L14.7,7.3 M7.3,14.7 L5.8,16.2"/></g></svg>`,
  },
];

export function getFlagById(id) {
  return FLAGS.find((f) => f.id === id);
}

export function getFlagsByLevel(level) {
  if (!level || level === 'all') return FLAGS;
  return FLAGS.filter((f) => f.level === level);
}
