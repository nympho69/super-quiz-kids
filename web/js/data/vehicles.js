export const VEHICLES = [
  {
    id: 'firetruck',
    symbol: '🚒',
    bg: '#FEE2E2',
    name: { ru: 'Пожарная машина', uk: 'Пожежна машина', en: 'Fire Truck' },
    question: {
      ru: 'Какая яркая красная машина мчится с сиреной, длинной лестницей и водой тушить огонь?',
      uk: 'Яка яскрава червона машина мчить із сиреною, довгою драбиною та водою гасити вогонь?',
      en: 'Which bright red truck races with sirens, a tall ladder, and water to put out fires?',
    },
    fact: {
      ru: 'Лестница на большой пожарной машине может достать до верхних этажей высокого дома!',
      uk: 'Драбина на великій пожежній машині може дістати до верхніх поверхів високого будинку!',
      en: 'A fire truck’s ladder can stretch high enough to reach the top floors of tall buildings!',
    },
  },
  {
    id: 'ambulance',
    symbol: '🚑',
    bg: '#E0F2FE',
    name: { ru: 'Скорая помощь', uk: 'Швидка допомога', en: 'Ambulance' },
    question: {
      ru: 'Какая белая машина с мигалками и крестиком спешит с врачами на помощь?',
      uk: 'Яка біла машина з мигалками та хрестиком поспішає з лікарями на допомогу?',
      en: 'Which white vehicle with flashing lights rushes doctors to help people?',
    },
    fact: {
      ru: 'Все машины на дороге уступают путь скорой помощи, когда она включает сирену!',
      uk: 'Усі машини на дорозі поступаються дорогою швидкій допомозі, коли вона вмикає сирену!',
      en: 'Cars pull over right away when they hear an ambulance siren so doctors arrive fast!',
    },
  },
  {
    id: 'police',
    symbol: '🚓',
    bg: '#DBEAFE',
    name: { ru: 'Полицейская машина', uk: 'Поліцейська машина', en: 'Police Car' },
    question: {
      ru: 'У какой быстрой машины на крыше мигают сине-красные маячки, чтобы следить за порядком?',
      uk: 'У якої швидкої машини на даху мигають синьо-червоні маячки, щоб стежити за порядком?',
      en: 'Which speedy car has flashing blue-and-red lights to keep everyone safe?',
    },
    fact: {
      ru: 'Полицейские машины оснащены рацией, чтобы быстро связываться друг с другом!',
      uk: 'Поліцейські машини оснащені рацією, щоб швидко зв’язуватися одна з одною!',
      en: 'Police cars have special radios so officers can help each other in seconds!',
    },
  },
  {
    id: 'tractor',
    symbol: '🚜',
    bg: '#DCFCE7',
    name: { ru: 'Трактор', uk: 'Трактор', en: 'Tractor' },
    question: {
      ru: 'Какая сильная машина с огромными задними колёсами помогает фермерам работать в поле?',
      uk: 'Яка сильна машина з величезними задніми колесами допомагає фермерам працювати в полі?',
      en: 'Which strong machine with giant back wheels helps farmers work in the fields?',
    },
    fact: {
      ru: 'Огромные колёса помогают трактору легко проезжать по грязи и мягкой земле!',
      uk: 'Величезні колеса допомагають трактору легко проїжджати по багнюці та м’якій землі!',
      en: 'Giant bumpy tires help tractors drive smoothly over mud and soft fields!',
    },
  },
  {
    id: 'train',
    symbol: '🚄',
    bg: '#F3E8FF',
    name: { ru: 'Скоростной поезд', uk: 'Швидкісний потяг', en: 'Bullet Train' },
    question: {
      ru: 'Кто мчится по железным рельсам быстрее ветра и везёт много пассажиров в вагонах?',
      uk: 'Хто мчить залізними рейками швидше за вітер і везе багато пасажирів у вагонах?',
      en: 'What zooms along steel tracks super fast carrying passengers in long cars?',
    },
    fact: {
      ru: 'Современные скоростные поезда разгоняются быстрее 300 километров в час!',
      uk: 'Сучасні швидкісні потяги розганяються швидше за 300 кілометрів на годину!',
      en: 'Modern bullet trains can race faster than 300 kilometers per hour!',
    },
  },
  {
    id: 'helicopter',
    symbol: '🚁',
    bg: '#FEF3C7',
    name: { ru: 'Вертолёт', uk: 'Гелікоптер', en: 'Helicopter' },
    question: {
      ru: 'Кто умеет взлетать прямо вверх с места и крутит большим пропеллером на крыше?',
      uk: 'Хто вміє злітати прямо вгору з місця і крутить великим пропелером на даху?',
      en: 'What can take off straight up into the sky with a big spinning rotor on top?',
    },
    fact: {
      ru: 'Вертолёт умеет зависать на одном месте в воздухе и даже летать задом наперёд!',
      uk: 'Гелікоптер уміє зависати на одному місці в повітрі й навіть літати задом наперед!',
      en: 'Helicopters can hover in one spot in mid-air and even fly backwards!',
    },
  },
  {
    id: 'airplane',
    symbol: '✈️',
    bg: '#E0F2FE',
    name: { ru: 'Самолёт', uk: 'Літак', en: 'Airplane' },
    question: {
      ru: 'У кого два больших крыла, чтобы летать высоко над облаками в далёкие страны?',
      uk: 'У кого два великих крила, щоб літати високо над хмарами в далекі країни?',
      en: 'What has two big wings to fly high above the clouds to faraway countries?',
    },
    fact: {
      ru: 'Пассажирский самолёт летит на высоте около 10 километров — выше самых высоких гор!',
      uk: 'Пасажирський літак летить на висоті близько 10 кілометрів — вище за найвищі гори!',
      en: 'Passenger airplanes cruise 10 kilometers high — even higher than Mount Everest!',
    },
  },
  {
    id: 'ship',
    symbol: '🚢',
    bg: '#DBEAFE',
    name: { ru: 'Корабль', uk: 'Корабель', en: 'Ship' },
    question: {
      ru: 'Кто плывёт по синему океану, гудит в гудок и бросает тяжёлый якорь?',
      uk: 'Хто пливе синім океаном, гудить у гудок і кидає важкий якір?',
      en: 'What sails across the wide ocean, honks a deep horn, and drops a heavy anchor?',
    },
    fact: {
      ru: 'Самые большие круизные корабли похожи на плавучие города с бассейнами и горками!',
      uk: 'Найбільші круїзні кораблі схожі на плавучі міста з басейнами та гірками!',
      en: 'Giant cruise ships are like floating cities with pools, slides, and playgrounds!',
    },
  },
  {
    id: 'bus',
    symbol: '🚌',
    bg: '#FEF9C3',
    name: { ru: 'Автобус', uk: 'Автобус', en: 'Bus' },
    question: {
      ru: 'Какая длинная машина с большими окнами останавливается на остановках и возит много людей?',
      uk: 'Яка довга машина з великими вікнами зупиняється на зупинках і возить багато людей?',
      en: 'Which long vehicle with big windows picks up lots of people at stops?',
    },
    fact: {
      ru: 'В Лондоне знаменитые автобусы ярко-красные и имеют сразу два этажа!',
      uk: 'У Лондоні знамениті автобуси яскраво-червоні й мають одразу два поверхи!',
      en: 'In London, famous buses are bright red and have two whole decks!',
    },
  },
  {
    id: 'truck',
    symbol: '🚚',
    bg: '#FFEDD5',
    name: { ru: 'Грузовик', uk: 'Вантажівка', en: 'Truck' },
    question: {
      ru: 'Какая большая машина с огромным кузовом перевозит игрушки, еду и стройматериалы?',
      uk: 'Яка велика машина з величезним кузовом перевозить іграшки, їжу та будматеріали?',
      en: 'Which big vehicle with a huge trailer carries toys, food, and heavy cargo?',
    },
    fact: {
      ru: 'У самых больших карьерных грузовиков колёса выше двух взрослых людей!',
      uk: 'У найбільших кар’єрних вантажівок колеса вищі за двох дорослих людей!',
      en: 'The biggest mining trucks have tires taller than two grown-ups standing on each other!',
    },
  },
  {
    id: 'racecar',
    symbol: '🏎️',
    bg: '#FEE2E2',
    name: { ru: 'Гоночная машина', uk: 'Гоночна машина', en: 'Race Car' },
    question: {
      ru: 'Какая супербыстрая и низкая машина с громким мотором соревнуется на треке?',
      uk: 'Яка супершвидка і низька машина з гучним мотором змагається на треку?',
      en: 'Which super-fast low car with a roaring engine races around a track?',
    },
    fact: {
      ru: 'На пит-стопе механики успевают поменять все 4 колеса гоночной машины меньше чем за 2 секунды!',
      uk: 'На піт-стопі механіки встигають поміняти всі 4 колеса гоночної машини менш ніж за 2 секунди!',
      en: 'Pit crews can change all four tires on a Formula 1 race car in under 2 seconds!',
    },
  },
  {
    id: 'crane',
    symbol: '🏗️',
    bg: '#FEF3C7',
    name: { ru: 'Строительный кран', uk: 'Будівельний кран', en: 'Construction Crane' },
    question: {
      ru: 'Какой высокий железный великан на стройке поднимает тяжёлые плиты высоко в небо?',
      uk: 'Який високий залізний велетень на будівництві піднімає важкі плити високо в небо?',
      en: 'Which tall metal giant at a construction site lifts heavy beams high into the sky?',
    },
    fact: {
      ru: 'Башенный кран умеет сам себя «надстраивать», чтобы расти всё выше вместе с новым домом!',
      uk: 'Баштовий кран уміє сам себе «надбудовувати», щоб рости все вище разом із новим будинком!',
      en: 'Tower cranes can actually build themselves taller as the skyscraper grows!',
    },
  },
];
