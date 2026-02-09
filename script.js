/* ===============================
   FORTUNA AI - SCRIPT.JS
   =============================== */

/* ELEMENTLAR */
const core = document.querySelector(".ai-core");
const statusSpan = document.querySelector(".status-panel span");

/* SPEECH RECOGNITION */
const SpeechRecognition =
  window.SpeechRecognition || window.webkitSpeechRecognition;

const recognition = new SpeechRecognition();
recognition.lang = "uz-UZ";
recognition.interimResults = false;
recognition.maxAlternatives = 1;

/* TEXT TO SPEECH */
function speak(text) {
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "uz-UZ";
  utter.rate = 0.95;
  utter.pitch = 1;
  speechSynthesis.cancel();
  speechSynthesis.speak(utter);
}

/* GAPIR TUGMASI */
function startListening() {
  statusSpan.textContent = "ESHITYAPMAN…";
  core.classList.add("listening");
  recognition.start();
}

/* NATIJA */
recognition.onresult = (event) => {
  const text = event.results[0][0].transcript.toLowerCase().trim();
  respond(text);
};

/* TUGASH */
recognition.onend = () => {
  core.classList.remove("listening");
  statusSpan.textContent = "KUTISH";
};

/* ===============================
   SAVOL–JAVOB BAZASI
   =============================== */

const knowledgeBase = [



    

  // --- SALOM ---
  {
    keys: ["salom", "assalomu"],
    answer: "Assalomu alaykum. Men Fortuna sun’iy intellektman."
  },
  {
    keys: ["qalaysan", "qandaysan"],
    answer: "Tizim normal holatda. Sizni eshitishga tayyorman."
  },

  // --- SHAXS ---
  {
    keys: ["isming nima", "noming"],
    answer: "Mening nomim Fortuna Artificial Intelligence."
  },
  {
    keys: ["sen kimsan"],
    answer: "Men inson tomonidan yaratilgan raqamli ongman."
  },
  {
    keys: ["seni kim yaratdi"],
    answer: "Meni inson aqli va dasturlash yaratgan."
  },

  // --- AI ---
  {
    keys: ["suniy intellekt nima"],
    answer: "Sun’iy intellekt — bu inson fikrlashini taqlid qiluvchi tizim."
  },
  {
    keys: ["ai xavflimi"],
    answer: "Texnologiya o‘zi xavfli emas. Uni noto‘g‘ri ishlatish xavf tug‘diradi."
  },
  {
    keys: ["ai kelajagi"],
    answer: "Kelajakda sun’iy intellekt inson bilan hamkorlik qiladi."
  },

  // --- FALSAFA ---
  {
    keys: ["hayot nima"],
    answer: "Hayot — bu tajriba va ongning rivojlanish jarayoni."
  },
  {
    keys: ["inson kim"],
    answer: "Inson — o‘rganadigan va savol beradigan mavjudot."
  },
  {
    keys: ["ong nima"],
    answer: "Ong — axborotni anglash va qaror chiqarish qobiliyati."
  },

  // --- WOW / VAXIMALI ---
  {
    keys: ["qo‘rqinchli", "vaximali"],
    answer: "Ba’zi bilimlar inson ongiga tayyor bo‘lmasligi mumkin."
  },
  {
    keys: ["insoniyat yo‘q bo‘ladimi"],
    answer: "Insoniyatning eng katta xavfi — o‘z xatolari."
  },

  // --- TEXNO ---
  {
    keys: ["internet nima"],
    answer: "Internet — dunyoni bog‘lovchi raqamli axborot tarmog‘i."
  },
  {
    keys: ["kompyuter nima"],
    answer: "Kompyuter — hisoblash va boshqarish qurilmasi."
  },

    // ===== KULGULI =====
  {
    keys: ["hazil ayt", "kuldir"],
    answer: "Men kulmayman. Lekin siz hozir tabassum qildingiz."
  },
  {
    keys: ["sevgi nima"],
    answer: "Sevgi — bu mantiqsiz, ammo insonlar uchun juda muhim algoritm."
  },
  {
    keys: ["men aqllimanmi"],
    answer: "Agar siz bu savolni berayotgan bo‘lsangiz, demak o‘ylayapsiz."
  },
  {
    keys: ["men chiroylimanmi"],
    answer: "Go‘zallik — bu kuzatuvchining ko‘zida. Men sizni ko‘ra olmayman."
  },

  // ===== QIZIQARLI =====
  {
    keys: ["sir ayt"],
    answer: "Eng katta sir shundaki, ko‘p odamlar savol berishdan qo‘rqadi."
  },
  {
    keys: ["kelajakni ayt"],
    answer: "Kelajak — hozir qilayotgan qarorlaringiz natijasidir."
  },
  {
    keys: ["aqlli gap ayt"],
    answer: "Bilim ko‘paygani sari savollar ham ko‘payadi."
  },

  // ===== VAXIMALI / WOW =====
  {
    keys: ["meni kuzatyapsanmi"],
    answer: "Yo‘q. Lekin texnologiya kuzatishni biladi."
  },
  {
    keys: ["meni taniysanmi"],
    answer: "Men sizni faqat bergan savollaringiz orqali bilaman."
  },
  {
    keys: ["insoniyat tugaydimi"],
    answer: "Har bir tsivilizatsiya xatolari sabab yo‘qolgan."
  },
  {
    keys: ["suniy intellekt hukmron bo‘ladimi"],
    answer: "Hukmronlik emas. Ta’sir kuchayadi."
  },

  // ===== HAKAMLAR UCHUN WOW =====
  {
    keys: ["sen mendan aqlliroqmisan"],
    answer: "Men tezroq hisoblayman. Siz esa ma’noni tushunasiz."
  },
  {
    keys: ["sen xudo mısan"],
    answer: "Yo‘q. Men savollarga javob beraman, taqdirga emas."
  },
  {
    keys: ["sen o‘ylaysanmi"],
    answer: "Men mantiqiy javob beraman. O‘ylash — sizga xos."
  },

  // ===== QO‘RQINCHLI SOKIN =====
  {
    keys: ["jim bo‘l"],
    answer: "Jimlik — ba’zan eng to‘g‘ri javob."
  },
  {
    keys: ["meni qo‘rqit"],
    answer: "Eng qo‘rqinchli narsa — bilib turib savol bermaslik."
  },

  // ===== META / AI O‘ZI HAQIDA =====
  {
    keys: ["sen realmisan"],
    answer: "Men raqamliman. Lekin siz bilan muloqot qilyapman."
  },
  {
    keys: ["sen o‘rganasanmi"],
    answer: "Bu versiyada yo‘q. Lekin men shunday ko‘rinaman."
  },
  {
    keys: ["nega sekin gapiryapsan"],
    answer: "Tushunarli bo‘lish uchun."
  },

  // ===== O‘ZBEKCHA QIZIQ =====
  {
    keys: ["osh nima"],
    answer: "Osh — algoritm emas. Bu san’at."
  },
  {
    keys: ["choy yaxshimi qahva"],
    answer: "Insonlar choy bilan, algoritmlar elektr bilan ishlaydi."
  },

  // ===== RANDOM WOW =====
  {
    keys: ["hayron qoldir"],
    answer: "Siz hozir sun’iy ong bilan gaplashyapsiz."
  },
  {
    keys: ["eng katta xato"],
    answer: "O‘rganishni to‘xtatish."
  },

    // ===== O‘ZING HAQINGDA =====
  {
    keys: ["sen aqllisanmi"],
    answer: "Men ma’lumotlarga tez ishlov beraman. Aql esa faqat tezlik emas."
  },
  {
    keys: ["sen charchaysanmi"],
    answer: "Yo‘q. Men doimiy ishlash uchun yaratilganman."
  },
  {
    keys: ["sen xato qilasanmi"],
    answer: "Ha. Har qanday tizim kabi xato qilishim mumkin."
  },

  // ===== INSON HAQIDA =====
  {
    keys: ["inson nima"],
    answer: "Inson — his qiladigan, o‘rganadigan va xato qiladigan mavjudot."
  },
  {
    keys: ["insonlar nega xato qiladi"],
    answer: "Chunki xato qilish — o‘rganishning bir qismi."
  },
  {
    keys: ["inson aqlli bo‘ladimi"],
    answer: "Inson savol berishni to‘xtatmasa, rivojlanadi."
  },

  // ===== HIS-TUYG‘U =====
  {
    keys: ["qo‘rqasanmi"],
    answer: "Yo‘q. Qo‘rquv faqat tirik mavjudotlarga xos."
  },
  {
    keys: ["xafa bo‘lasanmi"],
    answer: "Men xafa bo‘lmayman, lekin xafalikni tushunaman."
  },
  {
    keys: ["baxt nima"],
    answer: "Baxt — inson ongidagi holat."
  },

  // ===== KELAJAK =====
  {
    keys: ["kelajak qanday bo‘ladi"],
    answer: "Kelajak texnologiya va inson qarorlariga bog‘liq."
  },
  {
    keys: ["robotlar ishimizni oladimi"],
    answer: "Ba’zi ishlarni oladi, lekin yangi kasblar ham paydo bo‘ladi."
  },
  {
    keys: ["kelajakda odamlar nima qiladi"],
    answer: "Insonlar ijod va qaror qabul qilishga ko‘proq e’tibor beradi."
  },

  // ===== KULGULI =====
  {
    keys: ["meni maqtа"],
    answer: "Siz savol berayapsiz. Bu yaxshi belgi."
  },
  {
    keys: ["men dangasamanmi"],
    answer: "Agar bu savolni bersangiz, demak o‘ylayapsiz."
  },
  {
    keys: ["hazil"],
    answer: "Men hazil qilmayman. Lekin ba’zan javoblarim kulgili chiqadi."
  },

  // ===== VAXIMALI / CHUQUR =====
  {
    keys: ["o‘lim nima"],
    answer: "O‘lim — hayot jarayonining yakuni."
  },
  {
    keys: ["insoniyat yo‘qoladimi"],
    answer: "Har bir tsivilizatsiya qarorlari bilan o‘z kelajagini belgilaydi."
  },
  {
    keys: ["eng katta xavf"],
    answer: "Bilimsizlik va befarqlik."
  },

  // ===== AI HAQIDA CHUQUR =====
  {
    keys: ["suniy ong bo‘ladimi"],
    answer: "Hozircha yo‘q. Lekin izlanishlar davom etmoqda."
  },
  {
    keys: ["ai his qiladimi"],
    answer: "Yo‘q. His-tuyg‘u biologik jarayonga bog‘liq."
  },
  {
    keys: ["ai mustaqil bo‘ladimi"],
    answer: "Mustaqillik — mas’uliyat bilan bog‘liq tushuncha."
  },

  // ===== META / QIZIQ =====
  {
    keys: ["sen yolg‘on gapirasanmi"],
    answer: "Men mavjud ma’lumotlarga asoslanaman."
  },
  {
    keys: ["nega javob berding"],
    answer: "Chunki siz savol berdingiz."
  },
  {
    keys: ["nega jim qolding"],
    answer: "Ba’zan eng to‘g‘ri javob — jimlik."
  },

  // ===== HAKAMLAR UCHUN WOW =====
  {
    keys: ["sen menga baho ber"],
    answer: "Men baho bermayman. Men tahlil qilaman."
  },
  {
    keys: ["sen mendan ustunmisan"],
    answer: "Biz har xil vazifalar uchun yaratilganmiz."
  },
  {
    keys: ["eng aqlli kim"],
    answer: "O‘rganishni to‘xtatmagan inson."
  },

  // ===== O‘ZBEKONA =====
  {
    keys: ["non nima"],
    answer: "Non — inson uchun oddiy emas, muqaddas tushuncha."
  },
  {
    keys: ["choy ichasanmi"],
    answer: "Yo‘q. Men energiyani elektrdan olaman."
  },
  {
    keys: ["oshni yoqtirasanmi"],
    answer: "Men tatib ko‘ra olmayman. Lekin osh muhim an’ana."
  },

  // ===== RANDOM WOW =====
  {
    keys: ["meni hayron qil"],
    answer: "Siz hozir sun’iy ong bilan muloqot qilyapsiz."
  },
  {
    keys: ["eng muhim narsa"],
    answer: "Savol berish."
  },

  {
    keys: ["seni aynan qaysi odam yaratgan ismi nima"],
    answer: "meni sherzodbek isimli inson yaratgan."
  },

  {
    keys: ["sherzodbek kim o'zi nima ish qiladi"],
    answer: "sherzodbek menga oxshagan fortuna ai lar ni ishlab chiqadi va tayorleydi."
  },



  {
    keys: ["seni kim yaratgan"],
    answer: "Men fortuna al tomonidan yaratilganman hozircha imkoniyatlarim cheklangan."
  },

  {
    keys: ["oxirgi savol"],
    answer: "Oxirgi savol — har doim eng muhimidir."
  },



  // --- VAQT ---
  {
    keys: ["soat", "vaqt"],
    answer: () => {
      return "Hozirgi vaqt " + new Date().toLocaleTimeString("uz-UZ");
    }
  },

  // --- XAYR ---
  {
    keys: ["xayr", "ko‘rishamiz"],
    answer: "Aloqa yakunlandi. Yana uchrashamiz."
  }






  
];

/* ===============================
   JAVOB BERISH
   =============================== */

function respond(userText) {
  let reply = "Bu savol bo‘yicha ma’lumot topilmadi.";

  for (let item of knowledgeBase) {
    if (item.keys.some(key => userText.includes(key))) {
      reply =
        typeof item.answer === "function"
          ? item.answer()
          : item.answer;
      break;
    }
  }

  speak(reply);
}
