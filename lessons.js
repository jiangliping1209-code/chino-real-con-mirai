const lessonsData = [
  {
    id: "hsk1_01",
    level: "HSK1",
    day: "CLASE 01",
    titleZh: "问候家人",
    titleEs: "Saludos y familia",
    titleEn: "Greetings and family",
    dialogue: [
      {
        speaker: "安娜",
        zh: "李小明，你好吗？",
        pinyin: "Lǐ Xiǎomíng, nǐ hǎo ma?",
        es: "Li Xiaoming, ¿cómo estás?",
        en: "Li Xiaoming, how are you?",
        words: [
          { zh: "李小明", pinyin: "Lǐ Xiǎomíng", en: "Li Xiaoming", es: "Li Xiaoming" },
          { zh: "你", pinyin: "nǐ", en: "you", es: "tú" },
          { zh: "好", pinyin: "hǎo", en: "good", es: "bien" },
          { zh: "吗", pinyin: "ma", en: "particle", es: "partícula" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我很好。你爸爸、妈妈好吗？",
        pinyin: "Wǒ hěn hǎo. Nǐ bàba, māma hǎo ma?",
        es: "Estoy muy bien. ¿Tus padres están bien?",
        en: "I'm very well. Are your father and mother well?",
        words: [
          { zh: "我", pinyin: "wǒ", en: "I", es: "yo" },
          { zh: "很", pinyin: "hěn", en: "very", es: "muy" },
          { zh: "爸爸", pinyin: "bàba", en: "father", es: "padre" },
          { zh: "妈妈", pinyin: "māma", en: "mother", es: "madre" }
        ]
      },
      {
        speaker: "安娜",
        zh: "他们都很好。你忙吗？",
        pinyin: "Tāmen dōu hěn hǎo. Nǐ máng ma?",
        es: "Ellos están muy bien. ¿Estás ocupado?",
        en: "They are all very well. Are you busy?",
        words: [
          { zh: "他们", pinyin: "tāmen", en: "they", es: "ellos" },
          { zh: "都", pinyin: "dōu", en: "all", es: "todos" },
          { zh: "忙", pinyin: "máng", en: "busy", es: "ocupado" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我不忙。你男朋友呢？",
        pinyin: "Wǒ bù máng. Nǐ nán péngyou ne?",
        es: "No estoy ocupado. ¿Y tu novio?",
        en: "I'm not busy. And your boyfriend?",
        words: [
          { zh: "男朋友", pinyin: "nán péngyou", en: "boyfriend", es: "novio" },
          { zh: "呢", pinyin: "ne", en: "particle", es: "partícula" }
        ]
      },
      {
        speaker: "安娜",
        zh: "他很忙。",
        pinyin: "Tā hěn máng.",
        es: "Él está muy ocupado.",
        en: "He is very busy.",
        words: [
          { zh: "他", pinyin: "tā", en: "he", es: "él" },
          { zh: "很", pinyin: "hěn", en: "very", es: "muy" },
          { zh: "忙", pinyin: "máng", en: "busy", es: "ocupado" }
        ]
      }
    ],
    grammar: {
      title: "形容词谓语句 / Adjectival predicate",
      explanationEs: "En chino, el adjetivo puede funcionar como predicado: Sujeto + 很 + Adjetivo.",
      explanationEn: "In Chinese, an adjective can be the predicate: Subject + 很 + Adjective.",
      examples: [
        { zh: "我很好。", pinyin: "Wǒ hěn hǎo.", es: "Estoy muy bien.", en: "I am fine." },
        { zh: "他很忙。", pinyin: "Tā hěn máng.", es: "Él está muy ocupado.", en: "He is very busy." }
      ]
    },
    vocabulary: [
      { zh: "都", pinyin: "dōu", es: "todos", en: "all" },
      { zh: "忙", pinyin: "máng", es: "ocupado", en: "busy" },
      { zh: "男朋友", pinyin: "nán péngyou", es: "novio", en: "boyfriend" },
      { zh: "女朋友", pinyin: "nǚ péngyou", es: "novia", en: "girlfriend" },
      { zh: "爸爸", pinyin: "bàba", es: "padre", en: "father" },
      { zh: "妈妈", pinyin: "māma", es: "madre", en: "mother" }
    ],
    quiz: {
      questionEs: "¿Qué significa 忙 (máng)?",
      questionEn: "What does 忙 (máng) mean?",
      options: [
        { es: "A. Bien", en: "A. Good", correct: false },
        { es: "B. Ocupado", en: "B. Busy", correct: true },
        { es: "C. Padre", en: "C. Father", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 忙 significa ocupado.",
      resultCorrectEn: "Correct! 忙 means busy.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_02",
    level: "HSK1",
    day: "CLASE 02",
    titleZh: "喝咖啡",
    titleEs: "Tomar café",
    titleEn: "Drinking coffee",
    dialogue: [
      {
        speaker: "丁力波",
        zh: "哥哥，你要咖啡吗？",
        pinyin: "Gēge, nǐ yào kāfēi ma?",
        es: "Hermano, ¿quieres café?",
        en: "Brother, do you want coffee?",
        words: [
          { zh: "哥哥", pinyin: "gēge", en: "older brother", es: "hermano mayor" },
          { zh: "要", pinyin: "yào", en: "want", es: "querer" },
          { zh: "咖啡", pinyin: "kāfēi", en: "coffee", es: "café" }
        ]
      },
      {
        speaker: "哥哥",
        zh: "我要咖啡。",
        pinyin: "Wǒ yào kāfēi.",
        es: "Quiero café.",
        en: "I want coffee.",
        words: [
          { zh: "我", pinyin: "wǒ", en: "I", es: "yo" },
          { zh: "要", pinyin: "yào", en: "want", es: "querer" },
          { zh: "咖啡", pinyin: "kāfēi", en: "coffee", es: "café" }
        ]
      },
      {
        speaker: "弟弟",
        zh: "我也要咖啡。",
        pinyin: "Wǒ yě yào kāfēi.",
        es: "Yo también quiero café.",
        en: "I also want coffee.",
        words: [
          { zh: "也", pinyin: "yě", en: "also", es: "también" },
          { zh: "要", pinyin: "yào", en: "want", es: "querer" },
          { zh: "咖啡", pinyin: "kāfēi", en: "coffee", es: "café" }
        ]
      },
      {
        speaker: "丁力波",
        zh: "好，我们都喝咖啡。",
        pinyin: "Hǎo, wǒmen dōu hē kāfēi.",
        es: "Bien, todos bebemos café.",
        en: "Okay, we all drink coffee.",
        words: [
          { zh: "我们", pinyin: "wǒmen", en: "we", es: "nosotros" },
          { zh: "都", pinyin: "dōu", en: "all", es: "todos" },
          { zh: "喝", pinyin: "hē", en: "drink", es: "beber" },
          { zh: "咖啡", pinyin: "kāfēi", en: "coffee", es: "café" }
        ]
      }
    ],
    grammar: {
      title: "也 / 都",
      explanationEs: "也 (yě) = también; 都 (dōu) = todos. Van antes del verbo.",
      explanationEn: "也 (yě) = also; 都 (dōu) = all. They come before the verb.",
      examples: [
        { zh: "我也要咖啡。", pinyin: "Wǒ yě yào kāfēi.", es: "Yo también quiero café.", en: "I also want coffee." },
        { zh: "我们都喝咖啡。", pinyin: "Wǒmen dōu hē kāfēi.", es: "Todos bebemos café.", en: "We all drink coffee." }
      ]
    },
    vocabulary: [
      { zh: "要", pinyin: "yào", es: "querer", en: "want" },
      { zh: "咖啡", pinyin: "kāfēi", es: "café", en: "coffee" },
      { zh: "喝", pinyin: "hē", es: "beber", en: "drink" },
      { zh: "吃", pinyin: "chī", es: "comer", en: "eat" },
      { zh: "苹果", pinyin: "píngguǒ", es: "manzana", en: "apple" },
      { zh: "水", pinyin: "shuǐ", es: "agua", en: "water" },
      { zh: "茶", pinyin: "chá", es: "té", en: "tea" }
    ],
    quiz: {
      questionEs: "¿Qué significa 喝 (hē)?",
      questionEn: "What does 喝 (hē) mean?",
      options: [
        { es: "A. Comer", en: "A. Eat", correct: false },
        { es: "B. Beber", en: "B. Drink", correct: true },
        { es: "C. Querer", en: "C. Want", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 喝 significa beber.",
      resultCorrectEn: "Correct! 喝 means to drink.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_03",
    level: "HSK1",
    day: "CLASE 03",
    titleZh: "那是谁",
    titleEs: "¿Quién es?",
    titleEn: "Who is that?",
    dialogue: [
      {
        speaker: "哥哥",
        zh: "力波，那是谁？",
        pinyin: "Lìbō, nà shì shéi?",
        es: "Libo, ¿quién es ese?",
        en: "Libo, who is that?",
        words: [
          { zh: "那", pinyin: "nà", en: "that", es: "ese" },
          { zh: "是", pinyin: "shì", en: "is", es: "es" },
          { zh: "谁", pinyin: "shéi", en: "who", es: "quién" }
        ]
      },
      {
        speaker: "丁力波",
        zh: "那是我们的老师。",
        pinyin: "Nà shì wǒmen de lǎoshī.",
        es: "Esa es nuestra profesora.",
        en: "That is our teacher.",
        words: [
          { zh: "我们", pinyin: "wǒmen", en: "we", es: "nosotros" },
          { zh: "老师", pinyin: "lǎoshī", en: "teacher", es: "profesor" }
        ]
      },
      {
        speaker: "哥哥",
        zh: "她是哪国人？",
        pinyin: "Tā shì nǎ guó rén?",
        es: "¿De qué país es ella?",
        en: "What country is she from?",
        words: [
          { zh: "她", pinyin: "tā", en: "she", es: "ella" },
          { zh: "哪", pinyin: "nǎ", en: "which", es: "cuál" },
          { zh: "国", pinyin: "guó", en: "country", es: "país" },
          { zh: "人", pinyin: "rén", en: "person", es: "persona" }
        ]
      },
      {
        speaker: "丁力波",
        zh: "她是中国人。我们的老师都是中国人。",
        pinyin: "Tā shì Zhōngguó rén. Wǒmen de lǎoshī dōu shì Zhōngguó rén.",
        es: "Ella es china. Nuestros profesores son todos chinos.",
        en: "She is Chinese. Our teachers are all Chinese.",
        words: [
          { zh: "中国", pinyin: "Zhōngguó", en: "China", es: "China" },
          { zh: "人", pinyin: "rén", en: "person", es: "persona" },
          { zh: "都", pinyin: "dōu", en: "all", es: "todos" }
        ]
      }
    ],
    grammar: {
      title: "哪国人？ / Which country?",
      explanationEs: "Para preguntar la nacionalidad se usa 哪国人 (nǎ guó rén).",
      explanationEn: "To ask nationality, use 哪国人 (nǎ guó rén).",
      examples: [
        { zh: "她是哪国人？", pinyin: "Tā shì nǎ guó rén?", es: "¿De qué país es ella?", en: "What country is she from?" },
        { zh: "我是西班牙人。", pinyin: "Wǒ shì Xībānyá rén.", es: "Soy español/a.", en: "I am Spanish." }
      ]
    },
    vocabulary: [
      { zh: "那", pinyin: "nà", es: "ese", en: "that" },
      { zh: "哪", pinyin: "nǎ", es: "cuál", en: "which" },
      { zh: "国", pinyin: "guó", es: "país", en: "country" },
      { zh: "人", pinyin: "rén", es: "persona", en: "person" },
      { zh: "中国", pinyin: "Zhōngguó", es: "China", en: "China" },
      { zh: "英国", pinyin: "Yīngguó", es: "Gran Bretaña", en: "Britain" },
      { zh: "美国", pinyin: "Měiguó", es: "Estados Unidos", en: "United States" },
      { zh: "西班牙", pinyin: "Xībānyá", es: "España", en: "Spain" }
    ],
    quiz: {
      questionEs: "¿Qué significa 哪国人?",
      questionEn: "What does 哪国人 mean?",
      options: [
        { es: "A. ¿Quién es?", en: "A. Who is it?", correct: false },
        { es: "B. ¿De qué país?", en: "B. Which country?", correct: true },
        { es: "C. ¿Cuántos?", en: "C. How many?", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 哪国人 significa ¿de qué país?",
      resultCorrectEn: "Correct! 哪国人 means which country?",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_04",
    level: "HSK1",
    day: "CLASE 04",
    titleZh: "介绍家人和朋友",
    titleEs: "Presentar familia y amigos",
    titleEn: "Introducing family and friends",
    dialogue: [
      {
        speaker: "丁力波",
        zh: "陈老师，您好！这是我哥哥，他是外语老师。",
        pinyin: "Chén lǎoshī, nín hǎo! Zhè shì wǒ gēge, tā shì wàiyǔ lǎoshī.",
        es: "Profesor Chen, ¡hola! Este es mi hermano mayor, es profesor de lenguas extranjeras.",
        en: "Teacher Chen, hello! This is my older brother, he is a foreign language teacher.",
        words: [
          { zh: "您", pinyin: "nín", en: "you (polite)", es: "usted" },
          { zh: "这", pinyin: "zhè", en: "this", es: "este" },
          { zh: "哥哥", pinyin: "gēge", en: "older brother", es: "hermano mayor" },
          { zh: "外语", pinyin: "wàiyǔ", en: "foreign language", es: "lengua extranjera" },
          { zh: "老师", pinyin: "lǎoshī", en: "teacher", es: "profesor" }
        ]
      },
      {
        speaker: "陈老师",
        zh: "你好。",
        pinyin: "Nǐ hǎo.",
        es: "Hola.",
        en: "Hello.",
        words: [{ zh: "你好", pinyin: "nǐ hǎo", en: "hello", es: "hola" }]
      },
      {
        speaker: "丁力波",
        zh: "这是我朋友。",
        pinyin: "Zhè shì wǒ péngyou.",
        es: "Este es mi amigo.",
        en: "This is my friend.",
        words: [
          { zh: "这", pinyin: "zhè", en: "this", es: "este" },
          { zh: "朋友", pinyin: "péngyou", en: "friend", es: "amigo" }
        ]
      },
      {
        speaker: "陈老师",
        zh: "你好！你也是老师吗？",
        pinyin: "Nǐ hǎo! Nǐ yě shì lǎoshī ma?",
        es: "¡Hola! ¿Tú también eres profesor?",
        en: "Hello! Are you also a teacher?",
        words: [
          { zh: "也", pinyin: "yě", en: "also", es: "también" },
          { zh: "是", pinyin: "shì", en: "is", es: "es" },
          { zh: "老师", pinyin: "lǎoshī", en: "teacher", es: "profesor" }
        ]
      },
      {
        speaker: "朋友",
        zh: "您好！我不是老师，我是医生。",
        pinyin: "Nín hǎo! Wǒ bù shì lǎoshī, wǒ shì yīshēng.",
        es: "¡Hola! No soy profesor, soy médico.",
        en: "Hello! I'm not a teacher, I'm a doctor.",
        words: [
          { zh: "不", pinyin: "bù", en: "not", es: "no" },
          { zh: "是", pinyin: "shì", en: "is", es: "es" },
          { zh: "老师", pinyin: "lǎoshī", en: "teacher", es: "profesor" },
          { zh: "医生", pinyin: "yīshēng", en: "doctor", es: "médico" }
        ]
      }
    ],
    grammar: {
      title: "这/那 + 是 + 名词",
      explanationEs: "Usa 这 (este/esta) y 那 (ese/esa) con 是 (ser) para presentar.",
      explanationEn: "Use 这 (this) and 那 (that) with 是 (to be) to introduce.",
      examples: [
        { zh: "这是我哥哥。", pinyin: "Zhè shì wǒ gēge.", es: "Este es mi hermano mayor.", en: "This is my older brother." },
        { zh: "我不是老师，我是医生。", pinyin: "Wǒ bù shì lǎoshī, wǒ shì yīshēng.", es: "No soy profesor, soy médico.", en: "I am not a teacher, I am a doctor." }
      ]
    },
    vocabulary: [
      { zh: "您", pinyin: "nín", es: "usted", en: "you (polite)" },
      { zh: "外语", pinyin: "wàiyǔ", es: "lengua extranjera", en: "foreign language" },
      { zh: "医生", pinyin: "yīshēng", es: "médico", en: "doctor" },
      { zh: "奶奶", pinyin: "nǎinai", es: "abuela paterna", en: "paternal grandmother" },
      { zh: "外婆", pinyin: "wàipó", es: "abuela materna", en: "maternal grandmother" }
    ],
    quiz: {
      questionEs: "¿Qué significa 医生?",
      questionEn: "What does 医生 mean?",
      options: [
        { es: "A. Profesor", en: "A. Teacher", correct: false },
        { es: "B. Médico", en: "B. Doctor", correct: true },
        { es: "C. Amigo", en: "C. Friend", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 医生 significa médico.",
      resultCorrectEn: "Correct! 医生 means doctor.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_05",
    level: "HSK1",
    day: "CLASE 05",
    titleZh: "请问您贵姓",
    titleEs: "¿Cómo se apellida?",
    titleEn: "What is your surname?",
    dialogue: [
      {
        speaker: "老师",
        zh: "可以进来吗？",
        pinyin: "Kěyǐ jìnlái ma?",
        es: "¿Se puede entrar?",
        en: "May I come in?",
        words: [
          { zh: "可以", pinyin: "kěyǐ", en: "can", es: "poder" },
          { zh: "进来", pinyin: "jìnlái", en: "come in", es: "entrar" }
        ]
      },
      {
        speaker: "安娜",
        zh: "请进！杨老师，您好。这是我的朋友，他是记者。",
        pinyin: "Qǐng jìn! Yáng lǎoshī, nín hǎo. Zhè shì wǒ de péngyou, tā shì jìzhě.",
        es: "¡Pase! Profesor Yang, hola. Este es mi amigo, él es periodista.",
        en: "Please come in! Teacher Yang, hello. This is my friend, he is a journalist.",
        words: [
          { zh: "请进", pinyin: "qǐng jìn", en: "come in", es: "pase" },
          { zh: "朋友", pinyin: "péngyou", en: "friend", es: "amigo" },
          { zh: "记者", pinyin: "jìzhě", en: "journalist", es: "periodista" }
        ]
      },
      {
        speaker: "老师",
        zh: "请问，您贵姓？",
        pinyin: "Qǐngwèn, nín guìxìng?",
        es: "Disculpe, ¿cómo se apellida?",
        en: "Excuse me, what is your surname?",
        words: [
          { zh: "请问", pinyin: "qǐngwèn", en: "excuse me", es: "disculpe" },
          { zh: "贵姓", pinyin: "guìxìng", en: "surname", es: "apellido" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我姓李，叫李小明。",
        pinyin: "Wǒ xìng Lǐ, jiào Lǐ Xiǎomíng.",
        es: "Mi apellido es Li, me llamo Li Xiaoming.",
        en: "My surname is Li, my name is Li Xiaoming.",
        words: [
          { zh: "李小明", pinyin: "Lǐ Xiǎomíng", en: "Li Xiaoming", es: "Li Xiaoming" },
          { zh: "姓", pinyin: "xìng", en: "surname", es: "apellido" },
          { zh: "叫", pinyin: "jiào", en: "to be called", es: "llamarse" }
        ]
      },
      {
        speaker: "老师",
        zh: "你好，李先生，认识你很高兴。",
        pinyin: "Nǐ hǎo, Lǐ xiānsheng, rènshí nǐ hěn gāoxìng.",
        es: "Hola, señor Li, encantado de conocerte.",
        en: "Hello, Mr. Li, nice to meet you.",
        words: [
          { zh: "李先生", pinyin: "Lǐ xiānsheng", en: "Mr. Li", es: "señor Li" },
          { zh: "认识", pinyin: "rènshí", en: "to know", es: "conocer" },
          { zh: "高兴", pinyin: "gāoxìng", en: "happy", es: "feliz" }
        ]
      }
    ],
    grammar: {
      title: "可以 + 动词",
      explanationEs: "可以 (kěyǐ) indica permiso o posibilidad: 'se puede'.",
      explanationEn: "可以 (kěyǐ) indicates permission or possibility: 'may / can'.",
      examples: [
        { zh: "可以进来吗？", pinyin: "Kěyǐ jìnlái ma?", es: "¿Se puede entrar?", en: "May I come in?" },
        { zh: "请进！", pinyin: "Qǐng jìn!", es: "¡Pase!", en: "Please come in!" }
      ]
    },
    vocabulary: [
      { zh: "可以", pinyin: "kěyǐ", es: "poder", en: "can" },
      { zh: "进来", pinyin: "jìnlái", es: "entrar", en: "come in" },
      { zh: "请", pinyin: "qǐng", es: "por favor", en: "please" },
      { zh: "记者", pinyin: "jìzhě", es: "periodista", en: "journalist" },
      { zh: "请问", pinyin: "qǐngwèn", es: "disculpe", en: "excuse me" },
      { zh: "贵姓", pinyin: "guìxìng", es: "apellido", en: "surname" },
      { zh: "先生", pinyin: "xiānsheng", es: "señor", en: "Mr." }
    ],
    quiz: {
      questionEs: "¿Qué significa 可以 (kěyǐ)?",
      questionEn: "What does 可以 (kěyǐ) mean?",
      options: [
        { es: "A. Querer", en: "A. Want", correct: false },
        { es: "B. Poder / permiso", en: "B. Can / may", correct: true },
        { es: "C. Entrar", en: "C. Enter", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 可以 indica poder o permiso.",
      resultCorrectEn: "Correct! 可以 means can or may.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_06",
    level: "HSK1",
    day: "CLASE 06",
    titleZh: "我是语言学院的学生",
    titleEs: "Soy estudiante del instituto de idiomas",
    titleEn: "I am a language institute student",
    dialogue: [
      {
        speaker: "安娜",
        zh: "我是语言学院的学生。我姓林，叫安娜。我是英国人。你姓什么？",
        pinyin: "Wǒ shì yǔyán xuéyuàn de xuéshēng. Wǒ xìng Lín, jiào Ānnà. Wǒ shì Yīngguó rén. Nǐ xìng shénme?",
        es: "Soy estudiante del instituto de idiomas. Mi apellido es Lin, me llamo Anna. Soy británica. ¿Cuál es tu apellido?",
        en: "I am a student at the language institute. My surname is Lin, my name is Anna. I am British. What is your surname?",
        words: [
          { zh: "语言", pinyin: "yǔyán", en: "language", es: "idioma" },
          { zh: "学院", pinyin: "xuéyuàn", en: "institute", es: "instituto" },
          { zh: "学生", pinyin: "xuéshēng", en: "student", es: "estudiante" },
          { zh: "安娜", pinyin: "Ānnà", en: "Anna", es: "Anna" }
        ]
      },
      {
        speaker: "马大卫",
        zh: "我姓马，叫马大卫。",
        pinyin: "Wǒ xìng Mǎ, jiào Mǎ Dàwèi.",
        es: "Mi apellido es Ma, me llamo Ma Dawei.",
        en: "My surname is Ma, my name is Ma Dawei.",
        words: [
          { zh: "姓", pinyin: "xìng", en: "surname", es: "apellido" },
          { zh: "叫", pinyin: "jiào", en: "to be called", es: "llamarse" }
        ]
      },
      {
        speaker: "安娜",
        zh: "你是加拿大人吗？",
        pinyin: "Nǐ shì Jiānádà rén ma?",
        es: "¿Eres canadiense?",
        en: "Are you Canadian?",
        words: [
          { zh: "加拿大", pinyin: "Jiānádà", en: "Canada", es: "Canadá" },
          { zh: "人", pinyin: "rén", en: "person", es: "persona" }
        ]
      },
      {
        speaker: "马大卫",
        zh: "我不是加拿大人，我是美国人，也是语言学院的学生。我学习汉语。",
        pinyin: "Wǒ bù shì Jiānádà rén, wǒ shì Měiguó rén, yě shì yǔyán xuéyuàn de xuéshēng. Wǒ xuéxí Hànyǔ.",
        es: "No soy canadiense, soy estadounidense y también estudiante del instituto de idiomas. Estudio chino.",
        en: "I'm not Canadian, I'm American, and also a language institute student. I study Chinese.",
        words: [
          { zh: "美国", pinyin: "Měiguó", en: "United States", es: "Estados Unidos" },
          { zh: "学习", pinyin: "xuéxí", en: "to study", es: "estudiar" },
          { zh: "汉语", pinyin: "Hànyǔ", en: "Chinese", es: "chino" }
        ]
      }
    ],
    grammar: {
      title: "会 + 说 + 语言",
      explanationEs: "会 (huì) indica habilidad aprendida ('saber hacer'). 说 (shuō) = hablar.",
      explanationEn: "会 (huì) indicates a learned ability ('know how to'). 说 (shuō) = to speak.",
      examples: [
        { zh: "你会说什么语言？", pinyin: "Nǐ huì shuō shénme yǔyán?", es: "¿Qué idiomas sabes hablar?", en: "What languages can you speak?" }
      ]
    },
    vocabulary: [
      { zh: "语言", pinyin: "yǔyán", es: "idioma", en: "language" },
      { zh: "学院", pinyin: "xuéyuàn", es: "instituto", en: "institute" },
      { zh: "学习", pinyin: "xuéxí", es: "estudiar", en: "study" },
      { zh: "汉语", pinyin: "Hànyǔ", es: "chino (idioma)", en: "Chinese" },
      { zh: "会", pinyin: "huì", es: "saber", en: "can" },
      { zh: "说", pinyin: "shuō", es: "hablar", en: "speak" }
    ],
    quiz: {
      questionEs: "¿Qué significa 学习 (xuéxí)?",
      questionEn: "What does 学习 (xuéxí) mean?",
      options: [
        { es: "A. Hablar", en: "A. Speak", correct: false },
        { es: "B. Estudiar", en: "B. Study", correct: true },
        { es: "C. Idioma", en: "C. Language", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 学习 significa estudiar.",
      resultCorrectEn: "Correct! 学习 means to study.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_07",
    level: "HSK1",
    day: "CLASE 07",
    titleZh: "能、会、可以",
    titleEs: "Verbos auxiliares de poder",
    titleEn: "Auxiliary verbs of ability",
    dialogue: [
      {
        speaker: "例句",
        zh: "今天我很累，我不能跳舞。",
        pinyin: "Jīntiān wǒ hěn lèi, wǒ bùnéng tiàowǔ.",
        es: "Hoy estoy muy cansado, no puedo bailar.",
        en: "Today I am very tired, I cannot dance.",
        words: [
          { zh: "今天", pinyin: "jīntiān", en: "today", es: "hoy" },
          { zh: "累", pinyin: "lèi", en: "tired", es: "cansado" },
          { zh: "能", pinyin: "néng", en: "can", es: "poder" },
          { zh: "跳舞", pinyin: "tiàowǔ", en: "dance", es: "bailar" }
        ]
      },
      {
        speaker: "例句",
        zh: "我可以吃苹果吗？",
        pinyin: "Wǒ kěyǐ chī píngguǒ ma?",
        es: "¿Puedo comer una manzana?",
        en: "May I eat an apple?",
        words: [
          { zh: "可以", pinyin: "kěyǐ", en: "may", es: "poder" },
          { zh: "吃", pinyin: "chī", en: "eat", es: "comer" },
          { zh: "苹果", pinyin: "píngguǒ", en: "apple", es: "manzana" }
        ]
      },
      {
        speaker: "例句",
        zh: "我会唱歌，可是今天不能。",
        pinyin: "Wǒ huì chànggē, kěshì jīntiān bùnéng.",
        es: "Sé cantar, pero hoy no puedo.",
        en: "I can sing, but not today.",
        words: [
          { zh: "会", pinyin: "huì", en: "know how to", es: "saber" },
          { zh: "唱歌", pinyin: "chànggē", en: "sing", es: "cantar" },
          { zh: "可是", pinyin: "kěshì", en: "but", es: "pero" },
          { zh: "不能", pinyin: "bùnéng", en: "cannot", es: "no poder" }
        ]
      },
      {
        speaker: "例句",
        zh: "你会写汉字吗？",
        pinyin: "Nǐ huì xiě hànzi ma?",
        es: "¿Sabes escribir caracteres chinos?",
        en: "Can you write Chinese characters?",
        words: [
          { zh: "写", pinyin: "xiě", en: "write", es: "escribir" },
          { zh: "汉字", pinyin: "hànzi", en: "Chinese character", es: "carácter chino" }
        ]
      }
    ],
    grammar: {
      title: "能 / 会 / 可以",
      explanationEs: "能 (néng) = capacidad física o posibilidad; 会 (huì) = habilidad aprendida; 可以 (kěyǐ) = permiso. Estructura: Sujeto + Verbo auxiliar + Verbo + Objeto.",
      explanationEn: "能 (néng) = physical ability or possibility; 会 (huì) = learned skill; 可以 (kěyǐ) = permission. Structure: Subject + Auxiliary + Verb + Object.",
      examples: [
        { zh: "我不能跳舞。", pinyin: "Wǒ bùnéng tiàowǔ.", es: "No puedo bailar.", en: "I cannot dance." },
        { zh: "我可以吃苹果吗？", pinyin: "Wǒ kěyǐ chī píngguǒ ma?", es: "¿Puedo comer una manzana?", en: "May I eat an apple?" },
        { zh: "你会写汉字吗？", pinyin: "Nǐ huì xiě hànzi ma?", es: "¿Sabes escribir caracteres?", en: "Can you write characters?" }
      ]
    },
    vocabulary: [
      { zh: "能", pinyin: "néng", es: "poder (capacidad)", en: "can" },
      { zh: "会", pinyin: "huì", es: "saber (habilidad)", en: "know how to" },
      { zh: "可以", pinyin: "kěyǐ", es: "poder (permiso)", en: "may" },
      { zh: "看", pinyin: "kàn", es: "leer / ver", en: "read / see" },
      { zh: "写", pinyin: "xiě", es: "escribir", en: "write" },
      { zh: "唱歌", pinyin: "chànggē", es: "cantar", en: "sing" },
      { zh: "跳舞", pinyin: "tiàowǔ", es: "bailar", en: "dance" },
      { zh: "游泳", pinyin: "yóuyǒng", es: "nadar", en: "swim" },
      { zh: "吸烟", pinyin: "xīyān", es: "fumar", en: "smoke" },
      { zh: "来", pinyin: "lái", es: "venir", en: "come" },
      { zh: "去", pinyin: "qù", es: "ir", en: "go" }
    ],
    quiz: {
      questionEs: "¿Cuál verbo auxiliar expresa habilidad aprendida (saber hacer)?",
      questionEn: "Which auxiliary verb expresses a learned skill (know how to)?",
      options: [
        { es: "A. 能 (néng)", en: "A. 能 (néng)", correct: false },
        { es: "B. 会 (huì)", en: "B. 会 (huì)", correct: true },
        { es: "C. 可以 (kěyǐ)", en: "C. 可以 (kěyǐ)", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 会 indica habilidad aprendida.",
      resultCorrectEn: "Correct! 会 indicates a learned skill.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_08",
    level: "HSK1",
    day: "CLASE 08",
    titleZh: "找王小云",
    titleEs: "Buscar a Wang Xiaoyun",
    titleEn: "Looking for Wang Xiaoyun",
    dialogue: [
      {
        speaker: "马大卫",
        zh: "请问，这是王小云的宿舍吗？",
        pinyin: "Qǐngwèn, zhè shì Wáng Xiǎoyún de sùshè ma?",
        es: "Disculpe, ¿este es el dormitorio de Wang Xiaoyun?",
        en: "Excuse me, is this Wang Xiaoyun's dormitory?",
        words: [
          { zh: "宿舍", pinyin: "sùshè", en: "dormitory", es: "dormitorio" },
          { zh: "这", pinyin: "zhè", en: "this", es: "este" }
        ]
      },
      {
        speaker: "女学生",
        zh: "是。请进，请坐。",
        pinyin: "Shì. Qǐng jìn, qǐng zuò.",
        es: "Sí. Pase, siéntese.",
        en: "Yes. Please come in, please sit down.",
        words: [
          { zh: "请进", pinyin: "qǐng jìn", en: "come in", es: "pase" },
          { zh: "请坐", pinyin: "qǐng zuò", en: "sit down", es: "siéntese" },
          { zh: "坐", pinyin: "zuò", en: "sit", es: "sentarse" }
        ]
      },
      {
        speaker: "马大卫",
        zh: "谢谢。王小云在吗？",
        pinyin: "Xièxie. Wáng Xiǎoyún zài ma?",
        es: "Gracias. ¿Está Wang Xiaoyun?",
        en: "Thank you. Is Wang Xiaoyun here?",
        words: [
          { zh: "谢谢", pinyin: "xièxie", en: "thank you", es: "gracias" },
          { zh: "在", pinyin: "zài", en: "be at", es: "estar" }
        ]
      },
      {
        speaker: "女学生",
        zh: "她不在。",
        pinyin: "Tā bù zài.",
        es: "Ella no está.",
        en: "She is not here.",
        words: [
          { zh: "不在", pinyin: "bù zài", en: "not here", es: "no está" }
        ]
      },
      {
        speaker: "马大卫",
        zh: "她在哪儿？",
        pinyin: "Tā zài nǎr?",
        es: "¿Dónde está?",
        en: "Where is she?",
        words: [
          { zh: "哪儿", pinyin: "nǎr", en: "where", es: "dónde" }
        ]
      },
      {
        speaker: "女学生",
        zh: "对不起，我不知道。",
        pinyin: "Duìbuqǐ, wǒ bù zhīdao.",
        es: "Lo siento, no lo sé.",
        en: "Sorry, I don't know.",
        words: [
          { zh: "对不起", pinyin: "duìbuqǐ", en: "sorry", es: "lo siento" },
          { zh: "知道", pinyin: "zhīdao", en: "know", es: "saber" }
        ]
      },
      {
        speaker: "马大卫",
        zh: "没关系。好，再见。",
        pinyin: "Méiguānxi. Hǎo, zàijiàn.",
        es: "No importa. Bien, adiós.",
        en: "It's okay. Well, goodbye.",
        words: [
          { zh: "没关系", pinyin: "méiguānxi", en: "it's okay", es: "no importa" },
          { zh: "再见", pinyin: "zàijiàn", en: "goodbye", es: "adiós" }
        ]
      }
    ],
    grammar: {
      title: "在哪儿？ / Where is...?",
      explanationEs: "在 (zài) indica ubicación. 哪儿 (nǎr) = dónde. 在 + 哪儿 = ¿dónde está?",
      explanationEn: "在 (zài) indicates location. 哪儿 (nǎr) = where. 在 + 哪儿 = where is it?",
      examples: [
        { zh: "她在哪儿？", pinyin: "Tā zài nǎr?", es: "¿Dónde está ella?", en: "Where is she?" },
        { zh: "我不知道。", pinyin: "Wǒ bù zhīdao.", es: "No lo sé.", en: "I don't know." }
      ]
    },
    vocabulary: [
      { zh: "宿舍", pinyin: "sùshè", es: "dormitorio", en: "dormitory" },
      { zh: "坐", pinyin: "zuò", es: "sentarse", en: "sit" },
      { zh: "知道", pinyin: "zhīdao", es: "saber", en: "know" },
      { zh: "没关系", pinyin: "méiguānxi", es: "no importa", en: "it's okay" },
      { zh: "房间", pinyin: "fángjiān", es: "habitación", en: "room" },
      { zh: "餐厅", pinyin: "cāntīng", es: "comedor", en: "canteen" },
      { zh: "教室", pinyin: "jiàoshì", es: "aula", en: "classroom" },
      { zh: "厕所", pinyin: "cèsuǒ", es: "lavabo / WC", en: "toilet" }
    ],
    quiz: {
      questionEs: "¿Qué significa 知道 (zhīdao)?",
      questionEn: "What does 知道 (zhīdao) mean?",
      options: [
        { es: "A. Saber", en: "A. To know", correct: true },
        { es: "B. Sentarse", en: "B. To sit", correct: false },
        { es: "C. Dormitorio", en: "C. Dormitory", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 知道 significa saber.",
      resultCorrectEn: "Correct! 知道 means to know.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  }
];
   
