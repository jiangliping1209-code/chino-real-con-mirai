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
          { zh: "光临", pinyin: "guānglín", en: "to visit", es: "visitar" }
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
          { zh: "我", pinyin: "wǒ", en: "I", es: "yo" },
          { zh: "想", pinyin: "xiǎng", en: "want", es: "querer" },
          { zh: "吃", pinyin: "chī", en: "eat", es: "comer" },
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
          { zh: "想", pinyin: "xiǎng", en: "want", es: "querer" },
          { zh: "喝", pinyin: "hē", en: "drink", es: "beber" },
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
          { zh: "我", pinyin: "wǒ", en: "I", es: "yo" },
          { zh: "想", pinyin: "xiǎng", en: "want", es: "querer" },
          { zh: "喝", pinyin: "hē", en: "drink", es: "beber" },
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
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "day02",
    level: "HSK1",
    day: "DAY 02 / 30",
    titleZh: "在商店买东西",
    titleEs: "Comprar en una tienda",
    titleEn: "Shopping in a store",
    dialogue: [
      {
        speaker: "A",
        zh: "你好，我想买苹果。",
        pinyin: "Nǐ hǎo, wǒ xiǎng mǎi píngguǒ.",
        es: "Hola, quiero comprar manzanas.",
        en: "Hello, I want to buy apples.",
        words: [
          { zh: "你好", pinyin: "nǐ hǎo", en: "hello", es: "hola" },
          { zh: "我", pinyin: "wǒ", en: "I", es: "yo" },
          { zh: "想", pinyin: "xiǎng", en: "want", es: "querer" },
          { zh: "买", pinyin: "mǎi", en: "buy", es: "comprar" },
          { zh: "苹果", pinyin: "píngguǒ", en: "apple", es: "manzana" }
        ]
      },
      {
        speaker: "B",
        zh: "好的，你要几个？",
        pinyin: "Hǎo de, nǐ yào jǐ gè?",
        es: "De acuerdo, ¿cuántos quieres?",
        en: "Okay, how many do you want?",
        words: [
          { zh: "好的", pinyin: "hǎo de", en: "okay", es: "de acuerdo" },
          { zh: "你", pinyin: "nǐ", en: "you", es: "tú" },
          { zh: "要", pinyin: "yào", en: "want", es: "querer" },
          { zh: "几", pinyin: "jǐ", en: "how many", es: "cuántos" },
          { zh: "个", pinyin: "gè", en: "measure word", es: "clasificador" }
        ]
      },
      {
        speaker: "A",
        zh: "我要三个苹果。",
        pinyin: "Wǒ yào sān gè píngguǒ.",
        es: "Quiero tres manzanas.",
        en: "I want three apples.",
        words: [
          { zh: "我", pinyin: "wǒ", en: "I", es: "yo" },
          { zh: "要", pinyin: "yào", en: "want", es: "querer" },
          { zh: "三个", pinyin: "sān gè", en: "three", es: "tres" },
          { zh: "苹果", pinyin: "píngguǒ", en: "apple", es: "manzana" }
        ]
      }
    ],
    grammar: {
      title: "要 + 数量 + 名词 / 要 + Number + Measure Word + Noun",
      explanationEs: "要 (yào) significa querer o necesitar. Los números van seguidos de un clasificador.",
      explanationEn: "要 (yào) means to want or need. Numbers are followed by a measure word.",
      examples: [
        { zh: "我要三个苹果。", pinyin: "Wǒ yào sān gè píngguǒ.", es: "Quiero tres manzanas.", en: "I want three apples." },
        { zh: "我要一杯茶。", pinyin: "Wǒ yào yì bēi chá.", es: "Quiero una taza de té.", en: "I want a cup of tea." }
      ]
    },
    vocabulary: [
      { zh: "商店", pinyin: "shāngdiàn", es: "tienda", en: "store" },
      { zh: "苹果", pinyin: "píngguǒ", es: "manzana", en: "apple" },
      { zh: "买", pinyin: "mǎi", es: "comprar", en: "buy" },
      { zh: "要", pinyin: "yào", es: "querer", en: "want" },
      { zh: "个", pinyin: "gè", es: "clasificador", en: "measure word" }
    ],
    quiz: {
      questionEs: "¿Qué significa 买 (mǎi)?",
      questionEn: "What does 买 (mǎi) mean?",
      options: [
        { es: "A. Comer", en: "A. To eat", correct: false },
        { es: "B. Comprar", en: "B. To buy", correct: true },
        { es: "C. Beber", en: "C. To drink", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 买 significa comprar.",
      resultCorrectEn: "Correct! 买 means to buy.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "day03",
    level: "HSK1",
    day: "DAY 03 / 30",
    titleZh: "问路",
    titleEs: "Preguntar direcciones",
    titleEn: "Asking for directions",
    dialogue: [
      {
        speaker: "A",
        zh: "请问，地铁站在哪里？",
        pinyin: "Qǐngwèn, dìtiě zhàn zài nǎlǐ?",
        es: "Disculpe, ¿dónde está la estación de metro?",
        en: "Excuse me, where is the subway station?",
        words: [
          { zh: "请问", pinyin: "qǐngwèn", en: "excuse me", es: "disculpe" },
          { zh: "地铁站", pinyin: "dìtiě zhàn", en: "subway station", es: "estación de metro" },
          { zh: "在", pinyin: "zài", en: "at", es: "en" },
          { zh: "哪里", pinyin: "nǎlǐ", en: "where", es: "dónde" }
        ]
      },
      {
        speaker: "B",
        zh: "在前面，一直走。",
        pinyin: "Zài qiánmiàn, yìzhí zǒu.",
        es: "Está adelante, sigue recto.",
        en: "It's ahead, go straight.",
        words: [
          { zh: "在", pinyin: "zài", en: "at", es: "en" },
          { zh: "前面", pinyin: "qiánmiàn", en: "ahead", es: "adelante" },
          { zh: "一直", pinyin: "yìzhí", en: "straight", es: "recto" },
          { zh: "走", pinyin: "zǒu", en: "walk", es: "caminar" }
        ]
      },
      {
        speaker: "A",
        zh: "谢谢你！",
        pinyin: "Xièxie nǐ!",
        es: "¡Gracias!",
        en: "Thank you!",
        words: [
          { zh: "谢谢", pinyin: "xièxie", en: "thank you", es: "gracias" },
          { zh: "你", pinyin: "nǐ", en: "you", es: "tú" }
        ]
      }
    ],
    grammar: {
      title: "在哪里？ / Where is...?",
      explanationEs: "Para preguntar dónde está algo, usa 在哪里 (zài nǎlǐ).",
      explanationEn: "To ask where something is, use 在哪里 (zài nǎlǐ).",
      examples: [
        { zh: "地铁站在哪里？", pinyin: "Dìtiě zhàn zài nǎlǐ?", es: "¿Dónde está la estación de metro?", en: "Where is the subway station?" },
        { zh: "洗手间在哪里？", pinyin: "Xǐshǒujiān zài nǎlǐ?", es: "¿Dónde está el baño?", en: "Where is the restroom?" }
      ]
    },
    vocabulary: [
      { zh: "地铁站", pinyin: "dìtiě zhàn", es: "estación de metro", en: "subway station" },
      { zh: "哪里", pinyin: "nǎlǐ", es: "dónde", en: "where" },
      { zh: "前面", pinyin: "qiánmiàn", es: "adelante", en: "ahead" },
      { zh: "一直", pinyin: "yìzhí", es: "recto", en: "straight" },
      { zh: "走", pinyin: "zǒu", es: "caminar", en: "walk" }
    ],
    quiz: {
      questionEs: "¿Qué significa 哪里 (nǎlǐ)?",
      questionEn: "What does 哪里 (nǎlǐ) mean?",
      options: [
        { es: "A. Aquí", en: "A. Here", correct: false },
        { es: "B. Dónde", en: "B. Where", correct: true },
        { es: "C. Allí", en: "C. There", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 哪里 significa dónde.",
      resultCorrectEn: "Correct! 哪里 means where.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "day04",
    level: "HSK1",
    day: "DAY 04 / 30",
    titleZh: "介绍朋友",
    titleEs: "Presentar a un amigo",
    titleEn: "Introducing a friend",
    dialogue: [
      {
        speaker: "A",
        zh: "这是我的朋友。",
        pinyin: "Zhè shì wǒ de péngyou.",
        es: "Este es mi amigo.",
        en: "This is my friend.",
        words: [
          { zh: "这", pinyin: "zhè", en: "this", es: "este" },
          { zh: "是", pinyin: "shì", en: "is", es: "es" },
          { zh: "我的", pinyin: "wǒ de", en: "my", es: "mi" },
          { zh: "朋友", pinyin: "péngyou", en: "friend", es: "amigo" }
        ]
      },
      {
        speaker: "B",
        zh: "你好，很高兴认识你。",
        pinyin: "Nǐ hǎo, hěn gāoxìng rènshi nǐ.",
        es: "Hola, encantado de conocerte.",
        en: "Hello, nice to meet you.",
        words: [
          { zh: "你好", pinyin: "nǐ hǎo", en: "hello", es: "hola" },
          { zh: "很", pinyin: "hěn", en: "very", es: "muy" },
          { zh: "高兴", pinyin: "gāoxìng", en: "happy", es: "feliz" },
          { zh: "认识", pinyin: "rènshi", en: "to know", es: "conocer" },
          { zh: "你", pinyin: "nǐ", en: "you", es: "tú" }
        ]
      }
    ],
    grammar: {
      title: "这 / 那 + 是 + 名词 (This / That is...)",
      explanationEs: "这 (zhè) significa esto/este, 那 (nà) significa eso/ese. Se usa con 是 (shì) para presentar.",
      explanationEn: "这 (zhè) means this, 那 (nà) means that. Use them with 是 (shì) to introduce.",
      examples: [
        { zh: "这是我的朋友。", pinyin: "Zhè shì wǒ de péngyou.", es: "Este es mi amigo.", en: "This is my friend." },
        { zh: "那是我的书。", pinyin: "Nà shì wǒ de shū.", es: "Ese es mi libro.", en: "That is my book." }
      ]
    },
    vocabulary: [
      { zh: "这", pinyin: "zhè", es: "este", en: "this" },
      { zh: "是", pinyin: "shì", es: "es", en: "is" },
      { zh: "朋友", pinyin: "péngyou", es: "amigo", en: "friend" },
      { zh: "高兴", pinyin: "gāoxìng", es: "feliz", en: "happy" },
      { zh: "认识", pinyin: "rènshi", es: "conocer", en: "know" }
    ],
    quiz: {
      questionEs: "¿Qué significa 朋友 (péngyou)?",
      questionEn: "What does 朋友 (péngyou) mean?",
      options: [
        { es: "A. Familia", en: "A. Family", correct: false },
        { es: "B. Amigo", en: "B. Friend", correct: true },
        { es: "C. Profesor", en: "C. Teacher", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 朋友 significa amigo.",
      resultCorrectEn: "Correct! 朋友 means friend.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  }
];
