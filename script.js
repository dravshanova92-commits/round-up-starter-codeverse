const lessons = [
  {
    title: "Salomlashish va tanishish", subtitle: "Birinchi inglizcha so‘zlaringizni o‘rganamiz.",
    goal: "Salomlashing, ismingizni ayting va oddiy tanishuv savollarini bering.",
    ruleTitle: "Avval salomlashamiz",
    explanation: "Suhbatni boshlash uchun <strong>Hello</strong> yoki <strong>Hi</strong> deymiz. Ismingizni aytish uchun <strong>My name is ...</strong> iborasidan foydalaning. Ism so‘rashda <strong>What is your name?</strong> deb so‘rang.",
    examples: [["Hello!", "Salom!"], ["My name is Ali.", "Mening ismim Ali."], ["What is your name?", "Ismingiz nima?"], ["Nice to meet you.", "Tanishganimdan xursandman."]],
    exercises: [
      { type: "choice", prompt: "“Mening ismim Malika” gapini tanlang.", options: ["My name is Malika.", "What is Malika?", "Hello, Malika?"], answer: "My name is Malika.", explanation: "Ismni aytish uchun “My name is ...” deyiladi." },
      { type: "choice", prompt: "“Ismingiz nima?” ingliz tilida qanday so‘raladi?", options: ["How are you?", "What is your name?", "Where are you?"], answer: "What is your name?", explanation: "“What is your name?” — “Ismingiz nima?” degani." },
      { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “___, my name is Sam.” (Salom)", answer: "Hello", explanation: "Gap boshida “Hello” deb salom beramiz." }
    ]
  },
  {
    title: "Olmoshlar va “to be” fe’li", subtitle: "Kim yoki nima haqida gapirayotganingizni ayting.",
    goal: "I, you, he, she olmoshlarini am, are, is bilan ishlating.",
    ruleTitle: "“To be” — bo‘lmoq fe’li",
    explanation: "Ingliz tilida <strong>I am</strong> (men), <strong>you are</strong> (sen/siz), <strong>he is</strong> (u, erkak), <strong>she is</strong> (u, ayol) deyiladi. Bu fe’l odam yoki narsaning kimligini, qandayligini aytishda kerak.",
    examples: [["I am a student.", "Men o‘quvchiman."], ["You are kind.", "Siz mehribonsiz."], ["He is my brother.", "U mening akam/ukam."], ["She is happy.", "U xursand."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri variantni tanlang: “I ___ a student.”", options: ["am", "is", "are"], answer: "am", explanation: "“I” olmoshi bilan “am” ishlatiladi." },
      { type: "choice", prompt: "To‘g‘ri variantni tanlang: “She ___ my sister.”", options: ["am", "is", "are"], answer: "is", explanation: "“He” va “she” bilan “is” ishlatiladi." },
      { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “You ___ my friend.”", answer: "are", explanation: "“You” bilan “are” ishlatiladi: “You are my friend.”" }
    ]
  },
  {
    title: "A, an va birlikdagi otlar", subtitle: "Narsalarni bittadan sanash va nomlash.",
    goal: "Birlikdagi sanaladigan otlardan oldin a yoki an qo‘ying.",
    ruleTitle: "“A” yoki “an” qachon ishlatiladi?",
    explanation: "Bitta sanaladigan narsani aytganda ot oldidan <strong>a</strong> yoki <strong>an</strong> qo‘yamiz. Undosh tovush bilan boshlangan so‘zdan oldin <strong>a</strong> (a book), unli tovush bilan boshlangan so‘zdan oldin <strong>an</strong> (an apple) ishlatiladi.",
    examples: [["a pen", "bitta ruchka"], ["a teacher", "bitta o‘qituvchi"], ["an orange", "bitta apelsin"], ["an egg", "bitta tuxum"]],
    exercises: [
      { type: "choice", prompt: "“___ apple” — to‘g‘ri artiklni tanlang.", options: ["a", "an"], answer: "an", explanation: "“Apple” unli tovush bilan boshlanadi, shuning uchun “an” ishlatiladi." },
      { type: "choice", prompt: "“___ book” — to‘g‘ri artiklni tanlang.", options: ["a", "an"], answer: "a", explanation: "“Book” undosh tovush bilan boshlanadi, shuning uchun “a” ishlatiladi." },
      { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “It is ___ egg.”", answer: "an", explanation: "“Egg” unli tovush bilan boshlanadi: “an egg”." }
    ]
  },
  {
    title: "Ko‘plik shakli", subtitle: "Bir nechta narsa haqida gapirishni o‘rganing.",
    goal: "Ko‘p otlarga -s, ayrim otlarga -es qo‘shimchasini qo‘shing.",
    ruleTitle: "Bitta yoki bir nechta?",
    explanation: "Ko‘p otlarning ko‘plik shakliga <strong>-s</strong> qo‘shiladi: book → books. So‘z <strong>-s, -sh, -ch, -x</strong> bilan tugasa, odatda <strong>-es</strong> qo‘shamiz: bus → buses. Bu darsda muntazam shakllarni mashq qilamiz.",
    examples: [["one cat → two cats", "bitta mushuk → ikkita mushuk"], ["one book → three books", "bitta kitob → uchta kitob"], ["one box → two boxes", "bitta quti → ikkita quti"]],
    exercises: [
      { type: "choice", prompt: "“one apple, two ___” — to‘g‘ri shaklni tanlang.", options: ["apples", "applees", "apple"], answer: "apples", explanation: "Ko‘p otlarga odatda -s qo‘shamiz: apple → apples." },
      { type: "choice", prompt: "“one bus, two ___” — to‘g‘ri shaklni tanlang.", options: ["buss", "buses", "bus"], answer: "buses", explanation: "Bus so‘zi -s bilan tugaydi, shuning uchun -es qo‘shiladi." },
      { type: "text", prompt: "“book” so‘zini ko‘plikka o‘tkazing.", answer: "books", explanation: "Book + s = books." }
    ]
  },
  {
    title: "Bu va u: this, that, these, those", subtitle: "Narsalarning yaqin yoki uzoqligini ko‘rsating.",
    goal: "Yaqin va uzoqdagi birlik hamda ko‘plikdagi narsalarni ko‘rsating.",
    ruleTitle: "Narsa qayerda?",
    explanation: "<strong>This</strong> — yaqinidagi bitta narsa, <strong>that</strong> — uzoqdagi bitta narsa. <strong>These</strong> — yaqinidagi bir nechta narsa, <strong>those</strong> — uzoqdagi bir nechta narsa uchun ishlatiladi.",
    examples: [["This is my pen.", "Bu mening ruchkam."], ["That is a tree.", "U anavi daraxt."], ["These are my books.", "Bular mening kitoblarim."], ["Those are birds.", "Anavilar qushlar."]],
    exercises: [
      { type: "choice", prompt: "Qo‘lingizdagi bitta kitobni ko‘rsatib ayting: “___ is my book.”", options: ["This", "These", "Those"], answer: "This", explanation: "Yaqindagi bitta narsa uchun “this” ishlatiladi." },
      { type: "choice", prompt: "Uzoqdagi bir nechta qush: “___ are birds.”", options: ["This", "That", "Those"], answer: "Those", explanation: "Uzoqdagi ko‘plik uchun “those” ishlatiladi." },
      { type: "text", prompt: "Yaqindagi bir nechta olma: “___ are apples.”", answer: "These", explanation: "Yaqindagi bir nechta narsa uchun “these” deyiladi." }
    ]
  },
  {
    title: "Present Simple: kundalik ishlar", subtitle: "Har kuni qiladigan ishlaringizni ayting.",
    goal: "Odatlar va kundalik mashg‘ulotlar haqida sodda gap tuzing.",
    ruleTitle: "Har kuni nima qilasiz?",
    explanation: "<strong>Present Simple</strong> odatlar va muntazam ishlar uchun ishlatiladi. <strong>I, you, we, they</strong> bilan fe’lning oddiy shakli keladi: I play. <strong>He, she, it</strong> bilan fe’lga ko‘pincha <strong>-s</strong> qo‘shiladi: She plays.",
    examples: [["I read every day.", "Men har kuni o‘qiyman."], ["We play football.", "Biz futbol o‘ynaymiz."], ["He likes music.", "U musiqani yoqtiradi."], ["She walks to school.", "U maktabga piyoda boradi."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri fe’lni tanlang: “I ___ books.”", options: ["read", "reads"], answer: "read", explanation: "“I” bilan fe’lning oddiy shakli ishlatiladi: I read." },
      { type: "choice", prompt: "To‘g‘ri fe’lni tanlang: “He ___ football.”", options: ["play", "plays"], answer: "plays", explanation: "“He” bilan fe’lga -s qo‘shiladi: he plays." },
      { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “She ___ music.” (like)", answer: "likes", explanation: "“She” uchinchi shaxs birlik, shuning uchun like → likes." }
    ]
  },
  {
    title: "Present Simple: inkor va savol", subtitle: "Kundalik ishlar haqida so‘rang va inkor qiling.",
    goal: "Do/does yordamida sodda savol va inkor gap tuzing.",
    ruleTitle: "Do yoki does?",
    explanation: "Inkor gapda <strong>do not (don’t)</strong> yoki <strong>does not (doesn’t)</strong> ishlatiladi. Savolda <strong>Do/Does</strong> gap boshiga chiqadi. Does ishlatilganda asosiy fe’lga -s qo‘shilmaydi: Does she like...?",
    examples: [["I don’t drink coffee.", "Men qahva ichmayman."], ["He doesn’t play tennis.", "U tennis o‘ynamaydi."], ["Do you read?", "Siz o‘qiysizmi?"], ["Does she sing?", "U qo‘shiq aytadimi?"]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri variant: “___ you like apples?”", options: ["Do", "Does"], answer: "Do", explanation: "“You” bilan savolda “do” ishlatiladi." },
      { type: "choice", prompt: "To‘g‘ri variant: “She ___ eat meat.”", options: ["don’t", "doesn’t"], answer: "doesn’t", explanation: "“She” bilan inkor shakli “doesn’t” bo‘ladi." },
      { type: "text", prompt: "So‘zni to‘ldiring: “Does he ___ football?” (play)", answer: "play", explanation: "Does yordamchi fe’li ishlatilgani uchun play oddiy shaklda qoladi." }
    ]
  },
  {
    title: "Have got: borligini aytish", subtitle: "Oilangiz va buyumlaringiz haqida gapiring.",
    goal: "Have got va has got yordamida kimdadir nima borligini ayting.",
    ruleTitle: "Menda bor",
    explanation: "<strong>I, you, we, they</strong> bilan <strong>have got</strong>, <strong>he, she, it</strong> bilan <strong>has got</strong> ishlatiladi. Bu ibora egalik yoki biror narsa borligini ifodalaydi.",
    examples: [["I have got a sister.", "Mening singlim/opam bor."], ["They have got a dog.", "Ularning iti bor."], ["He has got a bike.", "Uning velosipedi bor."], ["She has got blue eyes.", "Uning ko‘zlari ko‘k."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri variant: “I ___ got a brother.”", options: ["have", "has"], answer: "have", explanation: "“I” bilan “have got” ishlatiladi." },
      { type: "choice", prompt: "To‘g‘ri variant: “She ___ got a cat.”", options: ["have", "has"], answer: "has", explanation: "“She” bilan “has got” ishlatiladi." },
      { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “We ___ got a new teacher.”", answer: "have", explanation: "“We” bilan “have got” ishlatiladi." }
    ]
  },
  {
    title: "Can: qobiliyat va iltimos", subtitle: "Nima qila olishingizni ayting.",
    goal: "Can bilan qobiliyat, sodda savol va iltimos ifodalang.",
    ruleTitle: "Men qila olaman",
    explanation: "<strong>Can</strong> qobiliyat yoki imkoniyatni bildiradi. Undan keyin fe’lning oddiy shakli keladi: can swim, can read. Savol berishda can gap boshiga o‘tadi. Inkor shakli — <strong>cannot</strong> yoki <strong>can’t</strong>.",
    examples: [["I can swim.", "Men suza olaman."], ["She can draw.", "U rasm chiza oladi."], ["Can you help me?", "Menga yordam bera olasizmi?"], ["He can’t drive.", "U mashina hayday olmaydi."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["I can to swim.", "I can swim.", "I cans swim."], answer: "I can swim.", explanation: "Can dan keyin to qo‘shilmaydi va fe’l o‘zgarmaydi." },
      { type: "choice", prompt: "“U rasm chiza oladimi?” savolini tanlang.", options: ["Can she draw?", "Does she can draw?", "Can draw she?"], answer: "Can she draw?", explanation: "Savolda can gap boshiga chiqadi: Can + she + draw?" },
      { type: "text", prompt: "Tarjima qiling: “Men yugura olmayman.” (I ___ run.)", answer: "can't", alternatives: ["cannot"], explanation: "Inkor shakli “can’t” yoki “cannot” bo‘ladi." }
    ]
  },
  {
    title: "Present Continuous: hozirgi ish", subtitle: "Ayni damda nima bo‘layotganini ayting.",
    goal: "Am/is/are + fe’l-ing shaklida hozir davom etayotgan ishni ifodalang.",
    ruleTitle: "Hozir nima qilyapsiz?",
    explanation: "Ayni paytda davom etayotgan ish uchun <strong>am/is/are + fe’l-ing</strong> ishlatiladi. I am reading. He is playing. They are studying. Fe’lga -ing qo‘shiladi.",
    examples: [["I am reading now.", "Men hozir o‘qiyapman."], ["She is cooking.", "U ovqat pishiryapti."], ["We are learning English.", "Biz ingliz tilini o‘rganyapmiz."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["He is play.", "He is playing.", "He are playing."], answer: "He is playing.", explanation: "He bilan is ishlatiladi, fe’lga esa -ing qo‘shiladi." },
      { type: "choice", prompt: "To‘g‘ri variant: “They ___ studying now.”", options: ["am", "is", "are"], answer: "are", explanation: "They bilan are ishlatiladi." },
      { type: "text", prompt: "Fe’lni to‘ldiring: “I am ___ a book.” (read)", answer: "reading", explanation: "Present Continuous da read → reading bo‘ladi." }
    ]
  },
  {
    title: "Past Simple: o‘tgan zamon", subtitle: "Kecha yoki oldin bo‘lgan voqealarni ayting.",
    goal: "Was/were va muntazam fe’llarning -ed shaklini ishlating.",
    ruleTitle: "Kecha nima bo‘ldi?",
    explanation: "O‘tgan zamonda <strong>I/he/she/it was</strong>, <strong>you/we/they were</strong> ishlatiladi. Muntazam fe’llarga ko‘pincha <strong>-ed</strong> qo‘shiladi: play → played. Ayrim fe’llar boshqacha o‘zgaradi; hozir muntazam fe’llarni mashq qilamiz.",
    examples: [["I was at home.", "Men uyda edim."], ["They were happy.", "Ular xursand edilar."], ["We played a game.", "Biz o‘yin o‘ynadik."], ["She watched a film.", "U film tomosha qildi."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri variant: “We ___ at school yesterday.”", options: ["was", "were"], answer: "were", explanation: "We bilan o‘tgan zamonda were ishlatiladi." },
      { type: "choice", prompt: "“I play football” gapining o‘tgan zamonini tanlang.", options: ["I played football.", "I playd football.", "I was play football."], answer: "I played football.", explanation: "Muntazam fe’l play ga -ed qo‘shiladi: played." },
      { type: "text", prompt: "Fe’lni o‘tgan zamonga o‘tkazing: “watch” → ___", answer: "watched", explanation: "Watch fe’liga -ed qo‘shiladi: watched." }
    ]
  },
  {
    title: "Kelajak rejasi: going to", subtitle: "Rejalaringiz haqida gapirishni boshlang.",
    goal: "Going to bilan oldindan rejalashtirilgan ishni ayting.",
    ruleTitle: "Men ... qilmoqchiman",
    explanation: "Oldindan tuzilgan reja uchun <strong>am/is/are going to + fe’l</strong> ishlatiladi. I am going to study — Men o‘qimoqchiman. He is going to visit — U borib ko‘rmoqchi.",
    examples: [["I am going to study tonight.", "Men bugun kechqurun o‘qimoqchiman."], ["She is going to cook.", "U ovqat pishirmoqchi."], ["We are going to play.", "Biz o‘ynamoqchimiz."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri gapni tanlang: “U kitob o‘qimoqchi.”", options: ["She is going to read a book.", "She going to reads a book.", "She are going to read a book."], answer: "She is going to read a book.", explanation: "She bilan is going to + fe’lning oddiy shakli ishlatiladi." },
      { type: "choice", prompt: "To‘g‘ri variant: “We ___ going to learn.”", options: ["am", "is", "are"], answer: "are", explanation: "We bilan are ishlatiladi." },
      { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “I am going to ___.” (play)", answer: "play", explanation: "Going to dan keyin fe’lning oddiy shakli keladi." }
    ]
  },
  {
    title: "Takrorlash va o‘zingizni tanishtirish", subtitle: "O‘rganganlaringizni bir butun nutqqa aylantiring.",
    goal: "O‘zingiz va kundalik hayotingiz haqida bir necha sodda gap ayting.",
    ruleTitle: "Bilimingizni ishlating",
    explanation: "Endi tanishuv, to be, kundalik ishlar, qobiliyat va reja haqidagi mavzularni birga ishlatamiz. Gap tuzayotganda olmosh va fe’lning mosligini tekshiring: I am, she is, they are; he likes, I like.",
    examples: [["Hello! My name is Lola.", "Salom! Mening ismim Lola."], ["I am a student. I like books.", "Men o‘quvchiman. Kitoblarni yoqtiraman."], ["I can draw. I am going to learn English.", "Men rasm chiza olaman. Ingliz tilini o‘rganmoqchiman."]],
    exercises: [
      { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["She are a student.", "She is a student.", "She am a student."], answer: "She is a student.", explanation: "She bilan is ishlatiladi." },
      { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["He like music.", "He likes music.", "He liking music."], answer: "He likes music.", explanation: "Present Simple da he bilan fe’lga -s qo‘shiladi." },
      { type: "text", prompt: "“Men ingliz tilini o‘rganmoqchiman.” I am going to ___ English.", answer: "learn", explanation: "Going to dan keyin learn fe’lining oddiy shakli ishlatiladi." }
    ]
  }
];

const vocabularyLists = [
  [["Hello", "salom", "👋"], ["Goodbye", "xayr", "🚪"], ["name", "ism", "🪪"], ["friend", "do‘st", "🧑‍🤝‍🧑"], ["please", "iltimos", "🙏"], ["thanks", "rahmat", "💛"]],
  [["I", "men", "🙋"], ["you", "sen / siz", "👋"], ["he", "u (erkak)", "👦"], ["she", "u (ayol)", "👧"], ["we", "biz", "🧑‍🤝‍🧑"], ["they", "ular", "👥"]],
  [["apple", "olma", "🍎"], ["orange", "apelsin", "🍊"], ["egg", "tuxum", "🥚"], ["book", "kitob", "📘"], ["pen", "ruchka", "🖊️"], ["teacher", "o‘qituvchi", "👩‍🏫"]],
  [["cat", "mushuk", "🐱"], ["box", "quti", "📦"], ["bus", "avtobus", "🚌"], ["book", "kitob", "📚"], ["apple", "olma", "🍏"], ["toy", "o‘yinchoq", "🧸"]],
  [["this", "bu (yaqin, bitta)", "👉"], ["that", "u (uzoq, bitta)", "👈"], ["these", "bular (yaqin)", "🖐️"], ["those", "anavilar (uzoq)", "🔭"], ["tree", "daraxt", "🌳"], ["bird", "qush", "🐦"]],
  [["read", "o‘qimoq", "📖"], ["play", "o‘ynamoq", "⚽"], ["like", "yoqtirmoq", "💜"], ["walk", "piyoda yurmoq", "🚶"], ["study", "o‘qib-o‘rganmoq", "✏️"], ["music", "musiqa", "🎵"]],
  [["do", "qilmoq", "✅"], ["does", "savol yordamchi fe’li", "🔎"], ["don't", "qilmayman / qilmaysan", "⛔"], ["doesn't", "qilmaydi", "🚫"], ["read", "o‘qimoq", "📚"], ["drink", "ichmoq", "🥛"]],
  [["sister", "opa / singil", "👧"], ["brother", "aka / uka", "👦"], ["dog", "it", "🐶"], ["bike", "velosiped", "🚲"], ["family", "oila", "👨‍👩‍👧‍👦"], ["eyes", "ko‘zlar", "👀"]],
  [["swim", "suzmoq", "🏊"], ["draw", "rasm chizmoq", "🎨"], ["read", "o‘qimoq", "📖"], ["help", "yordam bermoq", "🤝"], ["run", "yugurmoq", "🏃"], ["drive", "mashina haydamoq", "🚗"]],
  [["read", "o‘qimoq", "📖"], ["cook", "ovqat pishirmoq", "🍳"], ["study", "o‘qib-o‘rganmoq", "📚"], ["play", "o‘ynamoq", "⚽"], ["write", "yozmoq", "✍️"], ["eat", "yemoq", "🍽️"]],
  [["yesterday", "kecha", "🌙"], ["home", "uy", "🏠"], ["happy", "xursand", "😊"], ["played", "o‘ynadi", "⚽"], ["watched", "tomosha qildi", "📺"], ["walked", "piyoda yurdi", "🚶"]],
  [["tonight", "bugun kechqurun", "🌆"], ["tomorrow", "ertaga", "🌅"], ["study", "o‘qib-o‘rganmoq", "📚"], ["cook", "ovqat pishirmoq", "🍲"], ["visit", "borib ko‘rmoq", "🧭"], ["play", "o‘ynamoq", "🎲"]],
  [["student", "o‘quvchi", "🎒"], ["English", "ingliz tili", "🔤"], ["book", "kitob", "📗"], ["music", "musiqa", "🎶"], ["swim", "suzmoq", "🏊"], ["learn", "o‘rganmoq", "🌱"]]
].map((words) => words.map(([english, uzbek, icon]) => ({ english, uzbek, icon })));

const vocabularyScenes = [
  "Yangi do‘st bilan tanishing", "Sinfimizdagi do‘stlar", "Maktab sumkasini tayyorlang",
  "O‘yinchoqlar shaharchasi", "Bog‘dagi topilmalar", "Faol kunim",
  "Savol-javob maydoni", "Mening oilam", "Qobiliyatlar maydoni",
  "Hozir nimalar bo‘lyapti?", "Kecha nimalar bo‘ldi?", "Ertangi rejam",
  "Inglizcha tanishuv loyihasi"
];

function createVocabularyExercises(words) {
  return words.map((word, index) => {
    if (index % 2 === 0) {
      const distractors = [words[(index + 1) % words.length], words[(index + 2) % words.length]];
      const options = distractors.map((item) => item.uzbek);
      options.splice(Math.floor(index / 2) % 3, 0, word.uzbek);
      return {
        type: "choice",
        prompt: `“${word.english}” so‘zining o‘zbekcha ma’nosini tanlang.`,
        options,
        answer: word.uzbek,
        explanation: `“${word.english}” — “${word.uzbek}” degani.`
      };
    }
    return {
      type: "text",
      prompt: `“${word.uzbek}” so‘zining inglizchasini yozing.`,
      answer: word.english,
      explanation: `“${word.uzbek}” ingliz tilida “${word.english}” bo‘ladi.`
    };
  });
}

const additionalExercises = [
  [
    { type: "choice", prompt: "“Salom!” deyishning yana bir to‘g‘ri usulini tanlang.", options: ["Hi!", "Goodbye!", "Sorry!"], answer: "Hi!", explanation: "“Hi!” — norasmiy salomlashish." },
    { type: "choice", prompt: "“Tanishganimdan xursandman” iborasini toping.", options: ["Nice to meet you.", "What is your name?", "See you."], answer: "Nice to meet you.", explanation: "Yangi tanishganda “Nice to meet you” deyiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “My ___ is Tom.” (ismim)", answer: "name", explanation: "“My name is Tom” — “Mening ismim Tom” degani." },
    { type: "choice", prompt: "Suhbat boshida salomlashish uchun qaysi ibora mos?", options: ["Hello!", "Good night!", "Thank you!"], answer: "Hello!", explanation: "“Hello!” — salomlashish uchun ishlatiladi." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri variant: “We ___ friends.”", options: ["am", "is", "are"], answer: "are", explanation: "“We” bilan “are” ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri variant: “He ___ my brother.”", options: ["am", "is", "are"], answer: "is", explanation: "“He” bilan “is” ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “They ___ students.”", answer: "are", explanation: "“They” bilan “are” ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “She ___ happy.”", answer: "is", explanation: "“She” bilan “is” ishlatiladi." }
  ],
  [
    { type: "choice", prompt: "“___ orange” — to‘g‘ri artiklni tanlang.", options: ["a", "an"], answer: "an", explanation: "“Orange” unli tovush bilan boshlanadi, shuning uchun “an” kerak." },
    { type: "choice", prompt: "“___ teacher” — to‘g‘ri artiklni tanlang.", options: ["a", "an"], answer: "a", explanation: "“Teacher” undosh tovush bilan boshlanadi, shuning uchun “a” kerak." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “He is ___ teacher.”", answer: "a", explanation: "“Teacher” undosh tovush bilan boshlanadi: “a teacher”." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “It is ___ orange.”", answer: "an", explanation: "“Orange” unli tovush bilan boshlanadi: “an orange”." }
  ],
  [
    { type: "choice", prompt: "“one cat, two ___” — to‘g‘ri shaklni tanlang.", options: ["cats", "cat", "cates"], answer: "cats", explanation: "Ko‘plikda cat + s = cats." },
    { type: "choice", prompt: "“one box, two ___” — to‘g‘ri shaklni tanlang.", options: ["boxs", "boxes", "box"], answer: "boxes", explanation: "Box x bilan tugaydi, shuning uchun -es qo‘shiladi." },
    { type: "text", prompt: "“book” so‘zini ko‘plik shaklida yozing.", answer: "books", explanation: "Book so‘ziga -s qo‘shamiz: books." },
    { type: "text", prompt: "“bus” so‘zini ko‘plik shaklida yozing.", answer: "buses", explanation: "Bus s bilan tugaydi, shuning uchun -es qo‘shamiz: buses." }
  ],
  [
    { type: "choice", prompt: "Yaqindagi bitta ruchka: “___ is my pen.”", options: ["This", "These", "Those"], answer: "This", explanation: "Yaqindagi bitta narsa uchun “this” ishlatiladi." },
    { type: "choice", prompt: "Uzoqdagi bitta daraxt: “___ is a tree.”", options: ["That", "These", "This"], answer: "That", explanation: "Uzoqdagi bitta narsa uchun “that” ishlatiladi." },
    { type: "text", prompt: "Uzoqdagi bir nechta kitob: “___ are books.”", answer: "Those", explanation: "Uzoqdagi ko‘plikdagi narsalar uchun “those” ishlatiladi." },
    { type: "text", prompt: "Yaqindagi bitta olma: “___ is an apple.”", answer: "This", explanation: "Yaqindagi bitta narsa uchun “this” ishlatiladi." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri fe’lni tanlang: “They ___ football every day.”", options: ["play", "plays"], answer: "play", explanation: "They bilan fe’lning oddiy shakli ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri fe’lni tanlang: “She ___ to school.”", options: ["walk", "walks"], answer: "walks", explanation: "She bilan fe’lga -s qo‘shiladi: walks." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “I ___ every day.” (read)", answer: "read", explanation: "I bilan fe’lning oddiy shakli keladi: read." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “He ___ music.” (like)", answer: "likes", explanation: "He bilan like fe’liga -s qo‘shiladi: likes." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri savolni tanlang: “___ she play tennis?”", options: ["Do", "Does"], answer: "Does", explanation: "She bilan savolda “does” ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri inkor shaklini tanlang: “I ___ drink coffee.”", options: ["doesn’t", "don’t"], answer: "don’t", explanation: "I bilan inkorda “don’t” ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “___ they read books?”", answer: "Do", explanation: "They bilan savol boshida “do” ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “He ___ play tennis.”", answer: "doesn't", alternatives: ["does not"], explanation: "He bilan inkor shakli “doesn’t” bo‘ladi." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri variant: “They ___ got a dog.”", options: ["have", "has"], answer: "have", explanation: "They bilan “have got” ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri variant: “He ___ got a bike.”", options: ["have", "has"], answer: "has", explanation: "He bilan “has got” ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “I ___ got a sister.”", answer: "have", explanation: "I bilan “have got” ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “She ___ got blue eyes.”", answer: "has", explanation: "She bilan “has got” ishlatiladi." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["She can draw.", "She cans draw.", "She can to draw."], answer: "She can draw.", explanation: "Can dan keyin fe’l oddiy shaklda keladi." },
    { type: "choice", prompt: "“Men suza olmayman” gapini toping.", options: ["I can swim.", "I can’t swim.", "I am swim."], answer: "I can’t swim.", explanation: "Can’t — can fe’lining inkor shakli." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “Can you ___ me?” (help)", answer: "help", explanation: "Can dan keyin help fe’lining oddiy shakli keladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “He can ___.” (read)", answer: "read", explanation: "Can dan keyin fe’lga -s yoki -ing qo‘shilmaydi." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["I am reading now.", "I is reading now.", "I reading now."], answer: "I am reading now.", explanation: "I bilan am + fe’l-ing ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri variant: “She ___ cooking.”", options: ["am", "is", "are"], answer: "is", explanation: "She bilan is ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “We ___ learning English.”", answer: "are", explanation: "We bilan are ishlatiladi." },
    { type: "text", prompt: "“cook” fe’lini -ing shaklida yozing.", answer: "cooking", explanation: "Cook + ing = cooking." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri variant: “I ___ at home yesterday.”", options: ["was", "were"], answer: "was", explanation: "I bilan o‘tgan zamonda was ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri variant: “They ___ happy.”", options: ["was", "were"], answer: "were", explanation: "They bilan o‘tgan zamonda were ishlatiladi." },
    { type: "text", prompt: "“play” fe’lini muntazam o‘tgan zamonda yozing.", answer: "played", explanation: "Play fe’liga -ed qo‘shiladi: played." },
    { type: "text", prompt: "“watch” fe’lini muntazam o‘tgan zamonda yozing.", answer: "watched", explanation: "Watch fe’liga -ed qo‘shiladi: watched." }
  ],
  [
    { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["I am going to study.", "I going to study.", "I am going study."], answer: "I am going to study.", explanation: "I bilan am going to + fe’l ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri variant: “She ___ going to cook.”", options: ["am", "is", "are"], answer: "is", explanation: "She bilan is going to ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “We ___ going to play.”", answer: "are", explanation: "We bilan are going to ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “He is going to ___.” (read)", answer: "read", explanation: "Going to dan keyin fe’lning oddiy shakli keladi." }
  ],
  [
    { type: "choice", prompt: "O‘zingiz haqingizda to‘g‘ri gapni tanlang.", options: ["I am a student.", "I is a student.", "I are a student."], answer: "I am a student.", explanation: "I bilan am ishlatiladi." },
    { type: "choice", prompt: "To‘g‘ri gapni tanlang.", options: ["He can draw.", "He cans draw.", "He can draws."], answer: "He can draw.", explanation: "Can dan keyin fe’l oddiy shaklda keladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “They ___ friends.”", answer: "are", explanation: "They bilan are ishlatiladi." },
    { type: "text", prompt: "Bo‘sh joyni to‘ldiring: “She ___ music every day.” (like)", answer: "likes", explanation: "Present Simple da she bilan fe’lga -s qo‘shiladi." }
  ]
];

lessons.forEach((lesson, index) => {
  lesson.vocabulary = vocabularyLists[index];
  lesson.vocabularyScene = vocabularyScenes[index];
  lesson.exercises.push(...additionalExercises[index], ...createVocabularyExercises(lesson.vocabulary));
});

const storageKey = "round-up-1-starter-progress-v1";
const accountsKey = `${storageKey}:accounts`;
const activeAccountKey = `${storageKey}:active`;
const accountDataKey = (id) => `${storageKey}:student:${id}`;
const TARGET_SILVER_COINS = lessons.length * 10; // 130 kumush tanga
const voucherPrizeLabels = {
  cash: "50 000 so‘m pul mukofoti",
  lavash: "Lavash",
  app: "1-bosqich mustaqil ingliz tili ilovasi"
};
const defaultState = {
  completed: [],
  streak: 0,
  lastActiveDate: null,
  coins: 0,
  rewardedLessons: [],
  elapsedMs: 0,
  finalTimeMs: null,
  profile: null,
  voucherClientId: null,
  voucher: null
};
let studentAccounts = loadStudentAccounts();
let activeAccountId = localStorage.getItem(activeAccountKey) || "";
let state = loadState();
let activeLesson = 0;
let exerciseIndex = 0;
let selectedAnswer = "";
let correctCount = 0;
let lockedAnswer = false;
let lessonHadMistake = false;
let lessonCoinsEarned = 0;
let revealedVocabulary = new Set();
let activeSessionStartMs = null;
let toastTimer;
let autoLockTimer;
let profileRequestPending = false;
let voucherRequestPending = false;
const appConfig = { phone: "+998889072827", botUsername: "", telegramReady: false };

function loadStudentAccounts() {
  try {
    const stored = JSON.parse(localStorage.getItem(accountsKey) || "null");
    if (Array.isArray(stored)) return stored.filter((item) => item && typeof item.id === "string" && item.profile);
    // Avvalgi versiyadagi yagona profilni saqlab qolish.
    const legacy = JSON.parse(localStorage.getItem(storageKey) || "null");
    if (legacy && legacy.profile && legacy.profile.pinHash && legacy.profile.pinSalt) {
      const migrated = [{ id: "student-" + createSalt().slice(0, 12), profile: legacy.profile }];
      localStorage.setItem(accountsKey, JSON.stringify(migrated));
      localStorage.setItem(accountDataKey(migrated[0].id), JSON.stringify(legacy));
      localStorage.setItem(activeAccountKey, migrated[0].id);
      return migrated;
    }
    return [];
  } catch (error) {
    console.warn("O‘quvchi profillarini o‘qib bo‘lmadi.", error);
    return [];
  }
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem(activeAccountId ? accountDataKey(activeAccountId) : storageKey) || "null");
    if (!saved || typeof saved !== "object") return { ...defaultState, completed: [], rewardedLessons: [] };
    const profile = saved.profile && typeof saved.profile === "object"
      && typeof saved.profile.firstName === "string"
      && typeof saved.profile.lastName === "string"
      && typeof saved.profile.pinSalt === "string"
      && typeof saved.profile.pinHash === "string"
      ? {
          firstName: saved.profile.firstName.slice(0, 40),
          lastName: saved.profile.lastName.slice(0, 50),
          pinSalt: saved.profile.pinSalt,
          pinHash: saved.profile.pinHash
        }
      : null;
    const rewardedLessons = Array.isArray(saved.rewardedLessons)
      ? [...new Set(saved.rewardedLessons.filter((n) => Number.isInteger(n) && n >= 0 && n < lessons.length))]
      : [];
    const voucher = saved.voucher && typeof saved.voucher === "object"
      && typeof saved.voucher.code === "string"
      && /^[A-Z0-9-]{8,32}$/.test(saved.voucher.code)
      && Object.prototype.hasOwnProperty.call(voucherPrizeLabels, saved.voucher.prizeId)
      && typeof saved.voucher.createdAt === "string"
      ? {
          code: saved.voucher.code,
          prizeId: saved.voucher.prizeId,
          createdAt: saved.voucher.createdAt,
          redemptionRequested: saved.voucher.redemptionRequested === true
        }
      : null;
    return {
      completed: Array.isArray(saved.completed) ? saved.completed.filter((n) => Number.isInteger(n) && n >= 0 && n < lessons.length) : [],
      streak: Number.isInteger(saved.streak) && saved.streak > 0 ? saved.streak : 0,
      lastActiveDate: typeof saved.lastActiveDate === "string" ? saved.lastActiveDate : null,
      coins: Number.isInteger(saved.coins) && saved.coins >= 0 ? saved.coins : 0,
      rewardedLessons,
      elapsedMs: typeof saved.elapsedMs === "number" && saved.elapsedMs >= 0 ? saved.elapsedMs : 0,
      finalTimeMs: typeof saved.finalTimeMs === "number" && saved.finalTimeMs >= 0 ? saved.finalTimeMs : null,
      profile,
      voucherClientId: typeof saved.voucherClientId === "string" && /^[a-f0-9-]{36}$/i.test(saved.voucherClientId) ? saved.voucherClientId : null,
      voucher
    };
  } catch (error) {
    console.warn("O‘quv natijasini o‘qib bo‘lmadi.", error);
    return { ...defaultState, completed: [], rewardedLessons: [] };
  }
}

function saveState() {
  try {
    const destination = activeAccountId ? accountDataKey(activeAccountId) : storageKey;
    localStorage.setItem(destination, JSON.stringify(state));
    if (activeAccountId) {
      const account = studentAccounts.find((item) => item.id === activeAccountId);
      if (account) account.profile = state.profile;
      localStorage.setItem(accountsKey, JSON.stringify(studentAccounts));
      localStorage.setItem(activeAccountKey, activeAccountId);
    }
    return true;
  } catch (error) {
    showToast("Natijani saqlab bo‘lmadi. Brauzer xotirasi to‘la bo‘lishi mumkin.");
    console.error("O‘quv natijasini saqlab bo‘lmadi.", error);
    return false;
  }
}

function startActiveTimer() {
  if (state.finalTimeMs !== null) return;
  if (activeSessionStartMs === null) activeSessionStartMs = Date.now();
}

function flushActiveTimer() {
  if (activeSessionStartMs === null) return;
  const delta = Math.max(0, Date.now() - activeSessionStartMs);
  activeSessionStartMs = null;
  if (state.finalTimeMs === null) {
    state.elapsedMs += delta;
  }
}

function formatDuration(ms) {
  const totalSec = Math.max(0, Math.floor((ms || 0) / 1000));
  const hours = Math.floor(totalSec / 3600);
  const minutes = Math.floor((totalSec % 3600) / 60);
  const seconds = totalSec % 60;
  if (hours > 0) return `${hours} soat ${minutes} daqiqa ${seconds} soniya`;
  if (minutes > 0) return `${minutes} daqiqa ${seconds} soniya`;
  return `${seconds} soniya`;
}

async function hashPin(pin, salt) {
  if (!window.crypto || !window.crypto.subtle) {
    throw new Error("Brauzer ushbu qurilmada xavfsiz PIN tekshiruvini qo‘llamaydi.");
  }
  const keyMaterial = await window.crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(pin),
    "PBKDF2",
    false,
    ["deriveBits"]
  );
  const digest = await window.crypto.subtle.deriveBits({
    name: "PBKDF2",
    salt: new TextEncoder().encode(salt),
    iterations: 150000,
    hash: "SHA-256"
  }, keyMaterial, 256);
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function createSalt() {
  if (!window.crypto || !window.crypto.getRandomValues) {
    throw new Error("Brauzer tasodifiy PIN kalitini yaratishni qo‘llamaydi.");
  }
  const bytes = window.crypto.getRandomValues(new Uint8Array(16));
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
}

function renderAccountChoices() {
  const list = document.getElementById("profile-account-list");
  if (!list) return;
  list.innerHTML = "";
  studentAccounts.forEach((account) => {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "account-choice";
    button.textContent = `${account.profile.firstName} ${account.profile.lastName}`;
    button.addEventListener("click", () => {
      flushActiveTimer();
      saveState();
      activeAccountId = account.id;
      localStorage.setItem(activeAccountKey, activeAccountId);
      state = loadState();
      showProfileGate("unlock");
    });
    list.appendChild(button);
  });
}

function showProfileGate(mode) {
  flushActiveTimer();
  saveState();
  window.clearTimeout(autoLockTimer);
  const gate = document.getElementById("profile-gate");
  const setupForm = document.getElementById("profile-setup-form");
  const unlockForm = document.getElementById("profile-unlock-form");
  const accountList = document.getElementById("profile-account-list");
  const setup = mode === "setup" || mode === "new" || !state.profile;
  const choosing = mode === "choose";
  setupForm.hidden = !setup;
  unlockForm.hidden = setup || choosing;
  accountList.hidden = !choosing;
  document.querySelector("[data-new-profile]").hidden = !choosing;
  document.getElementById("gate-eyebrow").textContent = choosing ? "O‘QUVCHI KABINETLARI" : setup ? "YANGI O‘QUVCHI" : "PROFILNI OCHISH";
  document.getElementById("gate-title").textContent = choosing ? "O‘z kabinetingizni tanlang" : setup ? "Yangi kabinet yarating" : "Kabinetga kirish";
  document.getElementById("gate-description").textContent = choosing
    ? "Har bir o‘quvchi o‘z kabinetiga kiradi. Natijalar alohida saqlanadi."
    : setup ? "Ism-familiya va 4–8 xonali parol kiriting. Bu kabinet faqat sizning natijalaringizni saqlaydi."
    : `${state.profile.firstName} ${state.profile.lastName} kabinetiga kirish uchun parolni kiriting.`;
  document.getElementById("setup-error").textContent = "";
  document.getElementById("unlock-error").textContent = "";
  if (choosing) renderAccountChoices();
  gate.classList.add("is-visible");
  gate.setAttribute("aria-hidden", "false");
  window.setTimeout(() => {
    const field = choosing ? null : setup ? document.getElementById("student-first-name") : document.getElementById("unlock-pin");
    if (field) field.focus();
  }, 0);
}

function hideProfileGate() {
  const gate = document.getElementById("profile-gate");
  gate.classList.remove("is-visible");
  gate.setAttribute("aria-hidden", "true");
  renderProgress();
  startActiveTimer();
  scheduleAutoLock();
}

function scheduleAutoLock() {
  window.clearTimeout(autoLockTimer);
  if (!state.profile || document.getElementById("profile-gate").classList.contains("is-visible")) return;
  autoLockTimer = window.setTimeout(() => showProfileGate("choose"), 5 * 60 * 1000);
}

function initializeProfileGate() {
  if (studentAccounts.length) showProfileGate("choose");
  else showProfileGate("setup");
}

document.getElementById("profile-setup-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (profileRequestPending) return;
  const firstName = document.getElementById("student-first-name").value.trim();
  const lastName = document.getElementById("student-last-name").value.trim();
  const pin = document.getElementById("student-pin").value;
  const pinConfirm = document.getElementById("student-pin-confirm").value;
  const errorBox = document.getElementById("setup-error");
  if (!firstName || !lastName) {
    errorBox.textContent = "Ism va familiyani kiriting.";
    return;
  }
  if (pin !== pinConfirm) {
    errorBox.textContent = "Parollar bir xil emas. Qayta tekshiring.";
    return;
  }
  if (!/^\d{4,8}$/.test(pin)) {
    errorBox.textContent = "Parol 4 dan 8 tagacha raqamdan iborat bo‘lsin.";
    return;
  }
  profileRequestPending = true;
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  try {
    const pinSalt = createSalt();
    const pinHash = await hashPin(pin, pinSalt);
    state = { ...defaultState, completed: [], rewardedLessons: [], profile: { firstName, lastName, pinSalt, pinHash } };
    activeAccountId = "student-" + createSalt().slice(0, 12);
    studentAccounts.push({ id: activeAccountId, profile: state.profile });
    localStorage.setItem(activeAccountKey, activeAccountId);
    localStorage.setItem(accountsKey, JSON.stringify(studentAccounts));
    if (!saveState()) {
      state.profile = null;
      studentAccounts = studentAccounts.filter((item) => item.id !== activeAccountId);
      activeAccountId = "";
      errorBox.textContent = "Kabinetni brauzer xotirasiga saqlab bo‘lmadi.";
      return;
    }
    renderProgress();
    hideProfileGate();
    showToast(`Xush kelibsiz, ${firstName}!`);
  } catch (error) {
    errorBox.textContent = error.message || "Profilni yaratib bo‘lmadi.";
  } finally {
    profileRequestPending = false;
    submitButton.disabled = false;
  }
});

document.getElementById("profile-unlock-form").addEventListener("submit", async (event) => {
  event.preventDefault();
  if (profileRequestPending) return;
  profileRequestPending = true;
  const submitButton = event.currentTarget.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  const pinInput = document.getElementById("unlock-pin");
  const errorBox = document.getElementById("unlock-error");
  errorBox.textContent = "";
  try {
    const enteredHash = await hashPin(pinInput.value, state.profile.pinSalt);
    if (enteredHash !== state.profile.pinHash) {
      errorBox.textContent = "Parol noto‘g‘ri. Qayta urinib ko‘ring.";
      pinInput.value = "";
      pinInput.focus();
      return;
    }
    pinInput.value = "";
    hideProfileGate();
  } catch (error) {
    errorBox.textContent = error.message || "Parolni tekshirib bo‘lmadi.";
  } finally {
    profileRequestPending = false;
    submitButton.disabled = false;
  }
});

document.addEventListener("click", (event) => {
  if (event.target.closest("[data-lock-profile]")) showProfileGate("choose");
  if (event.target.closest("[data-new-profile]")) {
    flushActiveTimer();
    saveState();
    showProfileGate("new");
  }
});

["pointerdown", "keydown", "touchstart"].forEach((eventName) => {
  document.addEventListener(eventName, () => {
    if (!document.getElementById("profile-gate").classList.contains("is-visible")) scheduleAutoLock();
  }, { passive: true });
});

document.addEventListener("visibilitychange", () => {
  if (document.hidden) {
    flushActiveTimer();
    saveState();
  } else if (!document.getElementById("profile-gate").classList.contains("is-visible")) {
    startActiveTimer();
  }
});

function renderProgress() {
  const completed = state.completed.length;
  const percent = Math.round((completed / lessons.length) * 100);
  document.getElementById("sidebar-progress-label").textContent = `${percent}%`;
  document.getElementById("sidebar-progress-bar").style.width = `${percent}%`;
  document.getElementById("sidebar-progress-caption").textContent = completed ? `${completed} ta mavzu tugallandi` : "Birinchi darsdan boshlang!";
  document.getElementById("path-progress-count").textContent = `${completed}/${lessons.length}`;
  document.getElementById("streak-count").textContent = state.streak;
  const homePercent = document.getElementById("home-progress-percent");
  if (homePercent) {
    homePercent.textContent = `${percent}%`;
    document.getElementById("home-progress-caption").textContent = `${lessons.length} mavzudan ${completed} tasi tugallandi`;
    document.getElementById("home-progress-bar").style.width = `${percent}%`;
    document.getElementById("home-progress-track").setAttribute("aria-valuenow", String(percent));
    document.getElementById("home-completed-count").textContent = `${completed}/${lessons.length}`;
    document.getElementById("home-silver-count").textContent = state.coins;
    document.getElementById("home-streak-count").textContent = `${state.streak} kun`;
  }
  document.getElementById("sidebar-coin-count").textContent = state.coins;
  document.getElementById("wallet-coin-count").textContent = state.coins;
  const studentName = state.profile ? `${state.profile.firstName} ${state.profile.lastName}` : "O‘quvchi";
  document.getElementById("sidebar-student-name").textContent = studentName;
  document.getElementById("wallet-student-name").textContent = studentName;
  document.getElementById("greeting-name").textContent = state.profile ? state.profile.firstName : "o‘quvchi";
  const initials = state.profile ? `${state.profile.firstName.charAt(0)}${state.profile.lastName.charAt(0)}`.toUpperCase() : "O‘";
  document.getElementById("student-avatar").textContent = initials;
  renderDashboard();
  renderMiniPath();
  renderCurriculum();
  renderVoucherWidgets();
}

function isVoucherEligible() {
  return state.rewardedLessons.length === lessons.length && state.coins >= TARGET_SILVER_COINS;
}

function getMissingSilverLessons() {
  return lessons
    .map((_, idx) => idx + 1)
    .filter((num) => !state.rewardedLessons.includes(num - 1));
}

function renderVoucherWidgets() {
  const eligible = isVoucherEligible();
  const visible = eligible || Boolean(state.voucher) || state.completed.length === lessons.length;
  const entry = document.getElementById("voucher-entry");
  const completionEntry = document.getElementById("completion-voucher");
  entry.hidden = !visible;
  completionEntry.hidden = !visible;

  const missing = getMissingSilverLessons();
  const timeText = state.finalTimeMs !== null ? `Yakuniy vaqt: ${formatDuration(state.finalTimeMs)}` : "";
  const timeEl = document.getElementById("total-elapsed-time-label");
  if (timeEl) {
    timeEl.hidden = !timeText;
    timeEl.textContent = timeText;
  }

  const message = state.voucher
    ? `Vaucher kodi: ${state.voucher.code}. ${voucherPrizeLabels[state.voucher.prizeId]}. ${timeText}`
    : eligible
      ? `Tabriklaymiz! 130 kumush tanga yig‘ildi. ${timeText}`
      : state.completed.length === lessons.length
        ? `13-darsgacha yetdingiz, lekin ${missing.length} ta darsda 10 kumush tanga olinmagan (${missing.join(", ")}-darslar). Ularni qayta xatosiz topshiring.`
        : "13 darsni tugatib, 130 kumush tanga to‘plang.";

  document.getElementById("voucher-entry-message").textContent = message;
  document.getElementById("completion-voucher-message").textContent = eligible
    ? `Siz 130 kumush tanga to‘pladingiz! ${timeText}`
    : `Hozir ${state.coins}/${TARGET_SILVER_COINS} kumush tanga. Qizil darslarni qayta xatosiz topshiring.`;

  const compTimeEl = document.getElementById("completion-total-time");
  if (compTimeEl) {
    compTimeEl.hidden = !timeText;
    compTimeEl.textContent = timeText;
  }

  document.querySelectorAll("[data-open-voucher]").forEach((button) => {
    button.textContent = state.voucher ? "Vaucher ma’lumotlari" : "Vaucher olish";
    button.disabled = !state.voucher && !eligible;
  });
}

async function loadAppConfig() {
  if (!["http:", "https:"].includes(window.location.protocol)) return;
  try {
    const response = await fetch("/api/config", { cache: "no-store" });
    if (!response.ok) throw new Error(`Server sozlamalarini olib bo‘lmadi (${response.status}).`);
    const config = await response.json();
    if (typeof config.phone === "string" && /^\+?[\d\s()-]{7,24}$/.test(config.phone)) appConfig.phone = config.phone;
    if (typeof config.botUsername === "string") appConfig.botUsername = config.botUsername.replace(/^@/, "");
    appConfig.telegramReady = config.telegramReady === true;
    renderVoucherWidgets();
  } catch (error) {
    console.error("Vaucher serveri sozlamalarini yuklab bo‘lmadi.", error);
  }
}

function ensureVoucherClientId() {
  if (state.voucherClientId) return state.voucherClientId;
  if (!window.crypto || !window.crypto.getRandomValues) throw new Error("Brauzer xavfsiz vaucher so‘rovini qo‘llamaydi.");
  if (typeof window.crypto.randomUUID === "function") {
    state.voucherClientId = window.crypto.randomUUID();
  } else {
    const bytes = window.crypto.getRandomValues(new Uint8Array(16));
    state.voucherClientId = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("").replace(/^(.{8})(.{4})(.{4})(.{4})(.{12})$/, "$1-$2-$3-$4-$5");
  }
  saveState();
  return state.voucherClientId;
}

function openVoucherDialog() {
  if (!state.voucher && !isVoucherEligible()) {
    showToast("Avval barcha 13 darsdan 130 kumush tanga yig‘ing.");
    return;
  }
  const dialog = document.getElementById("voucher-dialog");
  document.getElementById("voucher-error").textContent = "";
  document.getElementById("voucher-guardian-consent").checked = false;
  document.getElementById("voucher-claim-form").hidden = Boolean(state.voucher);
  document.getElementById("voucher-result").hidden = !state.voucher;
  document.getElementById("voucher-submit").disabled = !appConfig.telegramReady || voucherRequestPending;
  if (!appConfig.telegramReady && !state.voucher) {
    document.getElementById("voucher-error").textContent = "Telegram bot serveri hali sozlanmagan.";
  }
  if (state.voucher) renderVoucherResult(state.voucher);
  if (!dialog.open) dialog.showModal();
}

function renderVoucherResult(voucher) {
  document.getElementById("voucher-code").textContent = voucher.code;
  document.getElementById("voucher-prize").textContent = `Tasodifiy sovg‘a: ${voucherPrizeLabels[voucher.prizeId]}.`;
  const timeEl = document.getElementById("voucher-elapsed-time");
  if (timeEl) {
    timeEl.textContent = state.finalTimeMs !== null ? `Yakuniy vaqt: ${formatDuration(state.finalTimeMs)}` : "";
  }
  const callLink = document.getElementById("voucher-call-link");
  callLink.href = `tel:${appConfig.phone.replace(/[^\d+]/g, "")}`;
  const botLink = document.getElementById("voucher-bot-link");
  if (appConfig.botUsername) {
    botLink.href = `https://t.me/${encodeURIComponent(appConfig.botUsername)}?start=${encodeURIComponent(voucher.code)}`;
    botLink.hidden = false;
    document.getElementById("voucher-bot-note").textContent = "Telegram botga o‘ting; kod avtomatik kiritiladi.";
  } else {
    botLink.hidden = true;
    document.getElementById("voucher-bot-note").textContent = "Bot username’i hali sozlanmagan.";
  }
}

async function submitVoucherClaim(event) {
  event.preventDefault();
  if (voucherRequestPending || !isVoucherEligible()) return;
  const error = document.getElementById("voucher-error");
  if (!document.getElementById("voucher-guardian-consent").checked) {
    error.textContent = "Davom etish uchun rozilikni belgilang.";
    return;
  }
  if (!appConfig.telegramReady) {
    error.textContent = "Telegram server sozlamalari tayyor emas.";
    return;
  }
  voucherRequestPending = true;
  const submitButton = document.getElementById("voucher-submit");
  submitButton.disabled = true;
  error.textContent = "";
  try {
    const clientId = ensureVoucherClientId();
    const response = await fetch("/api/vouchers", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        clientId,
        firstName: state.profile ? state.profile.firstName : "",
        lastName: state.profile ? state.profile.lastName : "",
        coins: state.coins,
        completedLessons: state.completed.length,
        rewardedLessonsCount: state.rewardedLessons.length,
        elapsedMs: state.finalTimeMs ?? state.elapsedMs,
        guardianConsent: true
      })
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Vaucher so‘rovini yuborib bo‘lmadi.");
    state.voucher = {
      code: result.voucher.code,
      prizeId: result.voucher.prizeId,
      createdAt: result.voucher.createdAt,
      redemptionRequested: false
    };
    saveState();
    document.getElementById("voucher-claim-form").hidden = true;
    document.getElementById("voucher-result").hidden = false;
    renderVoucherResult(state.voucher);
    renderVoucherWidgets();
    showToast("Vaucher so‘rovi yuborildi.");
  } catch (requestError) {
    error.textContent = requestError.message || "Tarmoq xatosi.";
  } finally {
    voucherRequestPending = false;
    submitButton.disabled = !appConfig.telegramReady;
  }
}

function getLessonSilverStatus(index) {
  if (state.rewardedLessons.includes(index)) return "silver-ok";
  if (state.completed.includes(index)) return "silver-miss";
  return "";
}

function renderMiniPath() {
  const host = document.getElementById("mini-path");
  host.innerHTML = lessons.map((lesson, index) => {
    const done = state.completed.includes(index);
    const silverStatus = getLessonSilverStatus(index);
    const current = !done && index === firstIncompleteLesson();
    const locked = !done && index > firstIncompleteLesson() && state.completed.length < lessons.length;
    const statusClass = silverStatus || (done ? "done" : "");
    return `<button class="mini-path-step ${statusClass} ${current ? "current" : ""}" data-open-lesson="${index}" aria-label="${index + 1}-mavzu: ${escapeHtml(lesson.title)}" ${locked ? "disabled" : ""}>${silverStatus === "silver-ok" ? "✓" : String(index + 1).padStart(2, "0")}</button>${index < lessons.length - 1 ? `<span class="mini-path-connector ${silverStatus === "silver-ok" ? "done" : ""}"></span>` : ""}`;
  }).join("");
}

function renderCurriculum() {
  const host = document.getElementById("curriculum-list");
  if (!host) return;
  host.innerHTML = lessons.map((lesson, index) => {
    const done = state.completed.includes(index);
    const silverStatus = getLessonSilverStatus(index);
    const current = !done && index === firstIncompleteLesson();
    const locked = !done && index > firstIncompleteLesson() && state.completed.length < lessons.length;
    const itemClass = silverStatus === "silver-ok" ? "is-silver-ok" : silverStatus === "silver-miss" ? "is-silver-miss" : done ? "is-done" : "";
    const badgeText = silverStatus === "silver-ok"
      ? "10 kumush tanga (yashil)"
      : silverStatus === "silver-miss"
        ? "Xato bo‘lgan — qayta topshiring (qizil)"
        : done ? "Qayta ko‘rish" : current ? "Boshlash →" : locked ? "Avval oldingilarni tugating" : "Boshlash →";
    return `<article class="curriculum-item ${itemClass} ${current ? "is-current" : ""}">
      <div class="curriculum-number">${silverStatus === "silver-ok" ? "✓" : String(index + 1).padStart(2, "0")}</div>
      <div class="curriculum-content"><div class="curriculum-meta"><span>${index < 4 ? "ASOSLAR" : index < 8 ? "KUNDALIK GAPLAR" : "ZAMONLAR VA TAKRORLASH"}</span><b>HAFTA ${index + 1}</b></div><h3>${escapeHtml(lesson.title)}</h3><p>${escapeHtml(lesson.goal)}</p></div>
      <button class="curriculum-button" data-open-lesson="${index}" ${locked ? "disabled" : ""}>${badgeText}</button>
    </article>`;
  }).join("");
}

function renderDashboard() {
  const allDone = state.completed.length === lessons.length;
  const index = firstIncompleteLesson();
  const lesson = lessons[index];
  document.getElementById("dashboard-lesson-number").innerHTML = `${allDone ? "TAKRORLASH" : `DARS ${String(index + 1).padStart(2, "0")}`} <i>·</i> ${index < 4 ? "BOSHLANG‘ICH" : "KEYINGI BOSQICH"}`;
  document.getElementById("dashboard-lesson-status").textContent = allDone ? "HAMMASI TUGALLANGAN" : index === 0 ? "BOSHLASHGA TAYYOR" : "NAVBATDAGI MAVZU";
  document.getElementById("dashboard-lesson-title").textContent = lesson.title;
  document.getElementById("dashboard-lesson-description").textContent = lesson.goal;
  document.getElementById("dashboard-exercise-count").textContent = `${lesson.exercises.length} ta mashq`;
  const button = document.getElementById("dashboard-lesson-button");
  button.dataset.openLesson = String(index);
  button.firstChild.textContent = allDone ? "Takrorlash " : "Darsga o‘tish ";
  document.getElementById("practice-title").textContent = allDone ? "Barcha mavzular tugallandi" : lesson.title;
  document.getElementById("practice-description").textContent = allDone ? "Bilimingizni mustahkamlash uchun mavzularni qayta ko‘rib chiqing." : lesson.goal;
  document.getElementById("practice-start-button").innerHTML = allDone ? "Takrorlashni boshlash <span>→</span>" : "Mashqni boshlash <span>→</span>";
  document.getElementById("continue-button").innerHTML = allDone ? "Mavzularni takrorlash <span>→</span>" : "Darsni boshlash <span>→</span>";
}

function firstIncompleteLesson() {
  const next = lessons.findIndex((_, index) => !state.completed.includes(index));
  return next === -1 ? 0 : next;
}

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[character]));
}

function openView(name) {
  document.querySelectorAll(".view").forEach((view) => view.classList.remove("active-view"));
  const target = document.getElementById(`${name}-view`);
  if (target) target.classList.add("active-view");
  document.querySelectorAll(".nav-link").forEach((link) => link.classList.toggle("active", link.dataset.view === name));
  const labels = { home: "Bosh sahifa", path: "O‘quv yo‘li", practice: "Bugungi mashq", lesson: "Dars", complete: "Dars yakuni" };
  document.getElementById("breadcrumb-current").textContent = labels[name] || "O‘quv xonasi";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openLesson(index) {
  if (!state.completed.includes(index) && index > firstIncompleteLesson() && state.completed.length < lessons.length) {
    showToast("Avval oldingi mavzuni tugating. O‘quv yo‘li bosqichma-bosqich ochiladi.");
    return;
  }
  startActiveTimer();
  activeLesson = Math.max(0, Math.min(index, lessons.length - 1));
  exerciseIndex = 0;
  correctCount = 0;
  lessonHadMistake = false;
  lessonCoinsEarned = 0;
  revealedVocabulary = new Set();
  selectedAnswer = "";
  lockedAnswer = false;
  renderLesson();
  openView("lesson");
}

function renderLesson() {
  const lesson = lessons[activeLesson];
  document.getElementById("lesson-counter").textContent = `DARS ${String(activeLesson + 1).padStart(2, "0")} / ${lessons.length}`;
  document.getElementById("lesson-week-label").textContent = `${activeLesson + 1}-HAFTA · ${activeLesson < 4 ? "A0 BOSQICH" : activeLesson < 8 ? "A0–A1 BOSQICH" : "A1 BOSQICH"}`;
  document.getElementById("lesson-title").textContent = lesson.title;
  document.getElementById("lesson-subtitle").textContent = lesson.subtitle;
  document.getElementById("lesson-teaching").innerHTML = `<h2>${escapeHtml(lesson.ruleTitle)}</h2><p class="teaching-explanation">${lesson.explanation}</p><div class="example-list">${lesson.examples.map(([english, uzbek]) => `<div class="example-row"><span class="example-english">${escapeHtml(english)}</span><span class="example-uzbek">${escapeHtml(uzbek)}</span></div>`).join("")}</div><div class="speak-reminder"><span>◖</span> Misollarni ovoz chiqarib ikki marta o‘qing.</div>`;
  document.getElementById("previous-lesson-button").disabled = activeLesson === 0;
  document.getElementById("next-lesson-button").disabled = activeLesson >= lessons.length - 1 || !state.completed.includes(activeLesson);
  document.getElementById("vocabulary-card").hidden = false;
  document.getElementById("exercise-card").hidden = true;
  renderVocabulary();
}

function renderVocabulary() {
  const lesson = lessons[activeLesson];
  const scene = document.getElementById("vocabulary-scene");
  scene.className = `vocabulary-scene scene-tone-${activeLesson % 6}`;
  scene.innerHTML = `<strong>${escapeHtml(lesson.vocabularyScene)}</strong><div class="scene-figures">${lesson.vocabulary.slice(0, 4).map((word) => `<span aria-hidden="true">${escapeHtml(word.icon)}</span>`).join("")}</div><small>Bugungi rasmli topshiriq</small>`;
  const host = document.getElementById("vocabulary-grid");
  host.innerHTML = lesson.vocabulary.map((word, index) => `<button type="button" class="vocab-card" data-vocab-index="${index}" aria-expanded="false"><span class="vocab-icon" aria-hidden="true">${escapeHtml(word.icon)}</span><strong>${escapeHtml(word.english)}</strong><span class="vocab-hint">Tarjimasini eslang</span><span class="vocab-meaning" hidden>${escapeHtml(word.uzbek)}</span></button>`).join("");
  host.querySelectorAll(".vocab-card").forEach((card) => {
    card.addEventListener("click", () => {
      const index = Number(card.dataset.vocabIndex);
      revealedVocabulary.add(index);
      card.classList.add("is-revealed");
      card.setAttribute("aria-expanded", "true");
      card.querySelector(".vocab-hint").hidden = true;
      card.querySelector(".vocab-meaning").hidden = false;
      document.getElementById("vocabulary-counter").textContent = `${revealedVocabulary.size} / ${lesson.vocabulary.length}`;
      document.getElementById("start-lesson-exercises").disabled = revealedVocabulary.size !== lesson.vocabulary.length;
    });
  });
  document.getElementById("vocabulary-counter").textContent = `0 / ${lesson.vocabulary.length}`;
  document.getElementById("start-lesson-exercises").disabled = true;
}

function startLessonExercises() {
  if (revealedVocabulary.size !== lessons[activeLesson].vocabulary.length) return;
  document.getElementById("vocabulary-card").hidden = true;
  document.getElementById("exercise-card").hidden = false;
  renderExercise();
  document.getElementById("exercise-card").scrollIntoView({ behavior: "smooth", block: "start" });
}

function renderExercise() {
  const exercise = lessons[activeLesson].exercises[exerciseIndex];
  const total = lessons[activeLesson].exercises.length;
  selectedAnswer = "";
  lockedAnswer = false;
  document.getElementById("exercise-count").textContent = `${exerciseIndex + 1} / ${total}`;
  document.getElementById("exercise-progress-bar").style.width = `${(exerciseIndex / total) * 100}%`;
  document.getElementById("lesson-side-progress").textContent = `${Math.round((exerciseIndex / total) * 100)}%`;
  document.getElementById("lesson-side-progress-bar").style.width = `${(exerciseIndex / total) * 100}%`;
  document.getElementById("exercise-feedback").textContent = "";
  document.getElementById("exercise-feedback").className = "";
  document.getElementById("exercise-reward").textContent = state.rewardedLessons.includes(activeLesson)
    ? "Bu dars uchun 10 kumush tanga mukofoti avval berilgan."
    : lessonHadMistake
      ? "Bu darsda xato bo‘ldi. 10 kumush tanga olish uchun darsni qayta boshlab, hamma mashqni xatosiz bajaring."
      : "Butun darsni birorta xatosiz tugating — 10 kumush tanga oling. Bu mukofot har bir dars uchun faqat bir marta beriladi.";
  document.getElementById("exercise-reward").className = "exercise-reward";
  const area = document.getElementById("exercise-area");
  if (exercise.type === "choice") {
    area.innerHTML = `<p class="question-prompt">${escapeHtml(exercise.prompt)}</p><div class="answer-options">${exercise.options.map((option, index) => `<button class="answer-option" data-answer="${escapeHtml(option)}"><span class="option-letter">${String.fromCharCode(65 + index)}</span>${escapeHtml(option)}</button>`).join("")}</div>`;
    area.querySelectorAll(".answer-option").forEach((button) => button.addEventListener("click", () => selectOption(button)));
  } else {
    area.innerHTML = `<label class="question-prompt" for="typed-answer">${escapeHtml(exercise.prompt)}</label><input id="typed-answer" class="answer-input" type="text" autocomplete="off" placeholder="Javobingizni shu yerga yozing" aria-label="Javobingiz"><p class="input-hint">Javobni ingliz tilida yozing.</p>`;
    document.getElementById("typed-answer").addEventListener("input", (event) => {
      selectedAnswer = event.target.value.trim();
      document.getElementById("check-answer-button").disabled = !selectedAnswer || lockedAnswer;
    });
    document.getElementById("typed-answer").addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !document.getElementById("check-answer-button").disabled) checkAnswer();
    });
  }
  document.getElementById("check-answer-button").disabled = true;
  document.getElementById("check-answer-button").textContent = "Javobni tekshirish →";
}

function selectOption(button) {
  if (lockedAnswer) return;
  document.querySelectorAll(".answer-option").forEach((option) => option.classList.remove("selected", "incorrect"));
  button.classList.add("selected");
  selectedAnswer = button.dataset.answer;
  document.getElementById("check-answer-button").disabled = false;
}

function normalizeAnswer(value) {
  return value.trim().toLowerCase().replace(/[.!?]+$/, "").replace(/\s+/g, " ").replace(/[’‘]/g, "'");
}

function checkAnswer() {
  if (!selectedAnswer || lockedAnswer) return;
  const exercise = lessons[activeLesson].exercises[exerciseIndex];
  const accepted = [exercise.answer].concat(exercise.alternatives || []);
  const isCorrect = accepted.some((answer) => normalizeAnswer(selectedAnswer) === normalizeAnswer(answer));
  const feedback = document.getElementById("exercise-feedback");
  if (isCorrect) {
    lockedAnswer = true;
    correctCount += 1;
    feedback.textContent = `To‘g‘ri! ${exercise.explanation}`;
    feedback.className = "feedback-correct";
    document.querySelectorAll(".answer-option").forEach((option) => {
      option.disabled = true;
      if (normalizeAnswer(option.dataset.answer) === normalizeAnswer(exercise.answer)) option.classList.add("correct");
    });
    const input = document.getElementById("typed-answer");
    if (input) input.classList.add("input-correct");
    const progress = ((exerciseIndex + 1) / lessons[activeLesson].exercises.length) * 100;
    document.getElementById("exercise-progress-bar").style.width = `${progress}%`;
    document.getElementById("lesson-side-progress").textContent = `${Math.round(progress)}%`;
    document.getElementById("lesson-side-progress-bar").style.width = `${progress}%`;
    const button = document.getElementById("check-answer-button");
    button.disabled = false;
    button.textContent = exerciseIndex === lessons[activeLesson].exercises.length - 1 ? "Darsni yakunlash →" : "Keyingi mashq →";
  } else {
    lessonHadMistake = true;
    feedback.textContent = `Hali to‘g‘ri emas. ${exercise.explanation} Yana bir bor urinib ko‘ring.`;
    feedback.className = "feedback-wrong";
    document.getElementById("exercise-reward").textContent = state.rewardedLessons.includes(activeLesson)
      ? "Bu darsda xato bo‘ldi. Avval olingan kumush tanga qayta berilmaydi."
      : "Bu darsda xato bo‘ldi. 10 kumush tanga olish uchun darsni qayta boshlab, hamma mashqni xatosiz bajaring.";
    document.getElementById("exercise-reward").className = "exercise-reward reward-missed";
    document.querySelectorAll(".answer-option").forEach((option) => {
      if (normalizeAnswer(option.dataset.answer) === normalizeAnswer(selectedAnswer)) option.classList.add("incorrect");
    });
    const input = document.getElementById("typed-answer");
    if (input) {
      input.classList.add("input-incorrect");
      window.setTimeout(() => input.classList.remove("input-incorrect"), 700);
    }
    document.getElementById("check-answer-button").disabled = true;
    selectedAnswer = "";
  }
}

function continueExercise() {
  if (!lockedAnswer) return;
  if (exerciseIndex < lessons[activeLesson].exercises.length - 1) {
    exerciseIndex += 1;
    renderExercise();
    return;
  }
  completeLesson();
}

function completeLesson() {
  flushActiveTimer();
  const previousState = {
    ...state,
    completed: [...state.completed],
    rewardedLessons: [...state.rewardedLessons]
  };
  let changed = false;
  if (!state.completed.includes(activeLesson)) {
    state.completed.push(activeLesson);
    state.completed.sort((a, b) => a - b);
    updateStreak();
    changed = true;
  }
  if (!lessonHadMistake && !state.rewardedLessons.includes(activeLesson)) {
    state.rewardedLessons.push(activeLesson);
    state.coins += 10;
    lessonCoinsEarned = 10;
    changed = true;
  }
  if (isVoucherEligible() && state.finalTimeMs === null) {
    state.finalTimeMs = state.elapsedMs;
    changed = true;
  }
  const saved = !changed || saveState();
  if (!saved) {
    state = previousState;
    lessonCoinsEarned = 0;
  }
  renderProgress();
  document.getElementById("completion-score").textContent = `${correctCount}/${lessons[activeLesson].exercises.length}`;
  document.getElementById("completion-coins").textContent = `+${lessonCoinsEarned}`;
  document.getElementById("completion-lesson").textContent = String(state.completed.length).padStart(2, "0");

  let completionMessage;
  if (!saved) {
    completionMessage = "Dars tugadi, lekin natijani brauzerga saqlab bo‘lmadi.";
  } else if (lessonCoinsEarned) {
    completionMessage = `Ajoyib! ${lessons[activeLesson].title} darsini xatosiz tugatdingiz va 10 kumush tanga oldingiz.`;
  } else if (state.rewardedLessons.includes(activeLesson)) {
    completionMessage = "Darsni yakunladingiz. Bu dars uchun 10 kumush tanga mukofoti oldin berilgan.";
  } else if (lessonHadMistake) {
    completionMessage = "Darsni tugatdingiz (qizil belgi). 10 kumush tanga olish uchun darsni qayta boshlab, barcha mashqlarni xatosiz bajaring.";
  } else {
    completionMessage = "Dars muvaffaqiyatli tugadi.";
  }
  document.getElementById("completion-message").textContent = completionMessage;
  document.getElementById("completion-continue-button").textContent = activeLesson < lessons.length - 1 ? "Keyingi mavzu →" : "Yo‘l xaritasini ko‘rish →";
  openView("complete");
}

function updateStreak() {
  const today = new Date();
  const todayKey = localDateKey(today);
  if (state.lastActiveDate === todayKey) return;
  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);
  state.streak = state.lastActiveDate === localDateKey(yesterday) ? state.streak + 1 : 1;
  state.lastActiveDate = todayKey;
}

function localDateKey(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove("show"), 2800);
}

function startPractice() {
  openLesson(firstIncompleteLesson());
}

document.addEventListener("click", (event) => {
  const viewButton = event.target.closest("[data-open-view]");
  const lessonButton = event.target.closest("[data-open-lesson]");
  const navButton = event.target.closest("[data-view]");
  if (viewButton) openView(viewButton.dataset.openView);
  if (lessonButton) openLesson(Number(lessonButton.dataset.openLesson));
  if (navButton) openView(navButton.dataset.view);
});

document.getElementById("continue-button").addEventListener("click", startPractice);
document.getElementById("practice-start-button").addEventListener("click", startPractice);
document.getElementById("start-lesson-exercises").addEventListener("click", startLessonExercises);
document.getElementById("check-answer-button").addEventListener("click", () => {
  if (lockedAnswer) continueExercise();
  else checkAnswer();
});
document.getElementById("previous-lesson-button").addEventListener("click", () => openLesson(activeLesson - 1));
document.getElementById("next-lesson-button").addEventListener("click", () => openLesson(activeLesson + 1));
document.getElementById("completion-continue-button").addEventListener("click", () => {
  if (activeLesson < lessons.length - 1) openLesson(activeLesson + 1);
  else openView("path");
});
document.addEventListener("click", (event) => {
  if (event.target.closest("[data-open-voucher]")) openVoucherDialog();
});
document.getElementById("close-voucher-dialog").addEventListener("click", () => {
  document.getElementById("voucher-dialog").close();
});
document.getElementById("voucher-claim-form").addEventListener("submit", submitVoucherClaim);
document.getElementById("copy-voucher-code").addEventListener("click", async () => {
  if (!state.voucher) return;
  try {
    await navigator.clipboard.writeText(state.voucher.code);
    showToast("Vaucher kodi nusxalandi.");
  } catch (error) {
    showToast("Kodni nusxalab bo‘lmadi.");
  }
});

renderProgress();
initializeProfileGate();
loadAppConfig();