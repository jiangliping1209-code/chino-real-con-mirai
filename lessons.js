const lessonsData = [
  {
    id: "day01",
    level: "HSK1",
    day: "DAY 01 / 30",
    titleZh: "在中国餐厅点餐",
    titleEs: "Pedir comida en un restaurante chino",
    titleEn: "Ordering food in a Chinese restaurant",
    dialogue: [
      {
        speaker: "A",
        zh: "你好，欢迎光临！",
        pinyin: "Nǐ hǎo, huānyíng guānglín!",
        es: "¡Hola! ¡Bienvenido!",
        en: "Hello! Welcome!",
        words: [
          { zh: "你好", pinyin: "nǐ hǎo", en: "hello", es: "hola" },
          { zh: "欢迎", pinyin: "huānyíng", en: "welcome", es: "bienvenido" },
          { zh: "光临", pinyin: "guānglín", en: "to visit (polite)", es: "visitar (formal)" }
        ]
      },
      {
        speaker: "B",
        zh: "你好，我想吃面条。",
        pinyin: "Nǐ hǎo, wǒ xiǎng chī miàntiáo.",
        es: "Hola, quiero comer fideos.",
        en: "Hello, I would like to eat noodles.",
        words: [
          { zh: "你好", pinyin: "nǐ hǎo", en: "hello", es: "hola" },
          { zh: "我", pinyin: "wǒ", en: "I / me", es: "yo" },
          { zh: "想", pinyin: "xiǎng", en: "to want / would like", es: "querer" },
          { zh: "吃", pinyin: "chī", en: "to eat", es: "comer" },
          { zh: "面条", pinyin: "miàntiáo", en: "noodles", es: "fideos" }
        ]
      },
      {
        speaker: "A",
        zh: "你想喝什么？",
        pinyin: "Nǐ xiǎng hē shénme?",
        es: "¿Qué quieres beber?",
        en: "What would you like to drink?",
        words: [
          { zh: "你", pinyin: "nǐ", en: "you", es: "tú" },
          { zh: "想", pinyin: "xiǎng", en: "to want", es: "querer" },
          { zh: "喝", pinyin: "hē", en: "to drink", es: "beber" },
          { zh: "什么", pinyin: "shénme", en: "what", es: "qué" }
        ]
      },
      {
        speaker: "B",
        zh: "我想喝茶。",
        pinyin: "Wǒ xiǎng hē chá.",
        es: "Quiero beber té.",
        en: "I would like to drink tea.",
        words: [
          { zh: "我", pinyin: "wǒ", en: "I / me", es: "yo" },
          { zh: "想", pinyin: "xiǎng", en: "to want", es: "querer" },
          { zh: "喝", pinyin: "hē", en: "to drink", es: "beber" },
          { zh: "茶", pinyin: "chá", en: "tea", es: "té" }
        ]
      }
    ],
    grammar: {
      title: "想 + Verbo / 想 + Verb",
      explanationEs: "想 (xiǎng) expresa deseo o intención. Se coloca antes del verbo.",
      explanationEn: "想 (xiǎng) expresses a wish or intention. It comes before the verb.",
      examples: [
        { zh: "我想吃面条。", pinyin: "Wǒ xiǎng chī miàntiáo.", es: "Quiero comer fideos.", en: "I want to eat noodles." },
        { zh: "我想喝茶。", pinyin: "Wǒ xiǎng hē chá.", es: "Quiero beber té.", en: "I want to drink tea." },
        { zh: "我想学习中文。", pinyin: "Wǒ xiǎng xuéxí Zhōngwén.", es: "Quiero estudiar chino.", en: "I want to study Chinese." }
      ]
    },
    vocabulary: [
      { zh: "餐厅", pinyin: "cāntīng", es: "restaurante", en: "restaurant" },
      { zh: "面条", pinyin: "miàntiáo", es: "fideos", en: "noodles" },
      { zh: "米饭", pinyin: "mǐfàn", es: "arroz", en: "rice" },
      { zh: "茶", pinyin: "chá", es: "té", en: "tea" },
      { zh: "想", pinyin: "xiǎng", es: "querer", en: "want" },
      { zh: "吃", pinyin: "chī", es: "comer", en: "eat" },
      { zh: "喝", pinyin: "hē", es: "beber", en: "drink" }
    ],
    quiz: {
      questionEs: "¿Qué significa 想 (xiǎng)?",
      questionEn: "What does 想 (xiǎng) mean?",
      options: [
        { es: "A. Comer", en: "A. To eat", correct: false },
        { es: "B. Querer", en: "B. To want", correct: true },
        { es: "C. Beber", en: "C. To drink", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 想 significa querer.",
      resultCorrectEn: "Correct! 想 means to want.",
      resultWrongEs: "Inténtalo de nuevo. ¡Tú puedes!",
      resultWrongEn: "Try again. You can do it!"
    }
  }
];
