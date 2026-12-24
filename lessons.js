const lessonsData = [
  {
    id: "hsk1_01",
    level: "HSK1",
    day: "CLASE 01",
    titleZh: "初次见面",
    titleEs: "Primer encuentro",
    titleEn: "First meeting",
    dialogue: [
      {
        speaker: "安娜",
        zh: "你好，我叫安娜。你叫什么名字？",
        pinyin: "Nǐ hǎo, wǒ jiào Ānnà. Nǐ jiào shénme míngzi?",
        es: "Hola, me llamo Anna. ¿Cómo te llamas?",
        en: "Hello, my name is Anna. What is your name?",
        words: [
          { zh: "你好", pinyin: "nǐ hǎo", en: "hello", es: "hola" },
          { zh: "我", pinyin: "wǒ", en: "I", es: "yo" },
          { zh: "叫", pinyin: "jiào", en: "to be called", es: "llamarse" },
          { zh: "安娜", pinyin: "Ānnà", en: "Anna", es: "Anna" },
          { zh: "什么", pinyin: "shénme", en: "what", es: "qué" },
          { zh: "名字", pinyin: "míngzi", en: "name", es: "nombre" }
        ]
      },
      {
        speaker: "李小明",
        zh: "你好，我叫李小明。很高兴认识你。",
        pinyin: "Nǐ hǎo, wǒ jiào Lǐ Xiǎomíng. Hěn gāoxìng rènshi nǐ.",
        es: "Hola, me llamo Li Xiaoming. Mucho gusto en conocerte.",
        en: "Hello, my name is Li Xiaoming. Nice to meet you.",
        words: [
          { zh: "李小明", pinyin: "Lǐ Xiǎomíng", en: "Li Xiaoming", es: "Li Xiaoming" },
          { zh: "很", pinyin: "hěn", en: "very", es: "muy" },
          { zh: "高兴", pinyin: "gāoxìng", en: "happy", es: "feliz" },
          { zh: "认识", pinyin: "rènshi", en: "to know", es: "conocer" }
        ]
      },
      {
        speaker: "安娜",
        zh: "你是老师吗？",
        pinyin: "Nǐ shì lǎoshī ma?",
        es: "¿Eres profesor?",
        en: "Are you a teacher?",
        words: [
          { zh: "你", pinyin: "nǐ", en: "you", es: "tú" },
          { zh: "是", pinyin: "shì", en: "to be", es: "ser" },
          { zh: "老师", pinyin: "lǎoshī", en: "teacher", es: "profesor" },
          { zh: "吗", pinyin: "ma", en: "question particle", es: "partícula" }
        ]
      },
      {
        speaker: "李小明",
        zh: "不是，我是学生。你也是学生吗？",
        pinyin: "Bù shì, wǒ shì xuéshēng. Nǐ yě shì xuéshēng ma?",
        es: "No, soy estudiante. ¿Tú también eres estudiante?",
        en: "No, I am a student. Are you also a student?",
        words: [
          { zh: "不是", pinyin: "bù shì", en: "is not", es: "no es" },
          { zh: "学生", pinyin: "xuéshēng", en: "student", es: "estudiante" },
          { zh: "也", pinyin: "yě", en: "also", es: "también" }
        ]
      },
      {
        "speaker": "安娜",
        "zh": "是的，我是学生。",
        "pinyin": "Shì de , wǒ shì xuéshēng.",
        "es": "Sí, soy estudiante.",
        "en": "Yes, I am a student.",
        "words": [
          {
            "zh": "是的，我是学生。",
            "pinyin": "Shì de , wǒ shì xuéshēng.",
            "en": "Yes, I am a student.",
            "es": "Sí, soy estudiante."
        words: [
          { zh: "是", pinyin: "shì", en: "yes / is", es: "sí" },
          { zh: "学生", pinyin: "xuéshēng", en: "student", es: "estudiante" }
        ]
      }
    ],
    grammar: {
      title: "基本语序与“是” / Basic word order and 是",
      explanationEs: "El orden básico es Sujeto + 动词 + Objeto. 是 (shì) significa 'ser' y se usa para identificar: 我是学生 = Soy estudiante. 吗 (ma) convierte la frase en pregunta.",
      explanationEn: "Basic order is Subject + Verb + Object. 是 (shì) means 'to be' and identifies: 我是学生 = I am a student. 吗 (ma) turns a statement into a question.",
      examples: [
        { zh: "我是老师。", pinyin: "Wǒ shì lǎoshī.", es: "Soy profesor.", en: "I am a teacher." },
        { zh: "你是学生吗？", pinyin: "Nǐ shì xuéshēng ma?", es: "¿Eres estudiante?", en: "Are you a student?" },
        { zh: "他不是医生。", pinyin: "Tā bù shì yīshēng.", es: "Él no es médico.", en: "He is not a doctor." }
      ]
    },
    vocabulary: [
      { zh: "名字", pinyin: "míngzi", es: "nombre", en: "name" },
      { zh: "叫", pinyin: "jiào", es: "llamarse", en: "to be called" },
      { zh: "高兴", pinyin: "gāoxìng", es: "feliz", en: "happy" },
      { zh: "认识", pinyin: "rènshi", es: "conocer", en: "to know" },
      { zh: "老师", pinyin: "lǎoshī", es: "profesor", en: "teacher" },
      { zh: "学生", pinyin: "xuéshēng", es: "estudiante", en: "student" },
      { zh: "医生", pinyin: "yīshēng", es: "médico", en: "doctor" }
    ],
    quiz: {
      questionEs: "¿Qué significa 认识 (rènshi)?",
      questionEn: "What does 认识 (rènshi) mean?",
      options: [
        { es: "A. Llamarse", en: "A. To be called", correct: false },
        { es: "B. Conocer", en: "B. To know", correct: true },
        { es: "C. Estudiante", en: "C. Student", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 认识 significa conocer.",
      resultCorrectEn: "Correct! 认识 means to know.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_02",
    level: "HSK1",
    day: "CLASE 02",
    titleZh: "安娜的家人",
    titleEs: "La familia de Anna",
    titleEn: "Anna's family",
    dialogue: [
      {
        speaker: "李小明",
        zh: "安娜，你家有几口人？",
        pinyin: "Ānnà, nǐ jiā yǒu jǐ kǒu rén?",
        es: "Anna, ¿cuántas personas hay en tu familia?",
        en: "Anna, how many people are in your family?",
        words: [
          { zh: "家", pinyin: "jiā", en: "family / home", es: "familia / casa" },
          { zh: "有", pinyin: "yǒu", en: "to have", es: "tener" },
          { zh: "几", pinyin: "jǐ", en: "how many", es: "cuántos" },
          { zh: "口", pinyin: "kǒu", en: "measure word for people", es: "clasificador (personas)" },
          { zh: "人", pinyin: "rén", en: "person", es: "persona" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我家有五口人。爸爸、妈妈、哥哥、妹妹和我。",
        pinyin: "Wǒ jiā yǒu wǔ kǒu rén. Bàba, māma, gēge, mèimei hé wǒ.",
        es: "En mi familia hay cinco personas. Papá, mamá, hermano mayor, hermana menor y yo.",
        en: "There are five people in my family. Dad, mom, older brother, younger sister and me.",
        words: [
          { zh: "爸爸", pinyin: "bàba", en: "father", es: "padre" },
          { zh: "妈妈", pinyin: "māma", en: "mother", es: "madre" },
          { zh: "哥哥", pinyin: "gēge", en: "older brother", es: "hermano mayor" },
          { zh: "妹妹", pinyin: "mèimei", en: "younger sister", es: "hermana menor" },
          { zh: "和", pinyin: "hé", en: "and", es: "y" }
        ]
      },
      {
        speaker: "李小明",
        zh: "你哥哥是学生吗？",
        pinyin: "Nǐ gēge shì xuéshēng ma?",
        es: "¿Tu hermano mayor es estudiante?",
        en: "Is your older brother a student?",
        words: [
          { zh: "哥哥", pinyin: "gēge", en: "older brother", es: "hermano mayor" },
          { zh: "学生", pinyin: "xuéshēng", en: "student", es: "estudiante" }
        ]
      },
      {
        speaker: "安娜",
        zh: "不是，他是医生。我妹妹是学生。",
        pinyin: "Bù shì, tā shì yīshēng. Wǒ mèimei shì xuéshēng.",
        es: "No, él es médico. Mi hermana menor es estudiante.",
        en: "No, he is a doctor. My younger sister is a student.",
        words: [
          { zh: "医生", pinyin: "yīshēng", en: "doctor", es: "médico" },
          { zh: "妹妹", pinyin: "mèimei", en: "younger sister", es: "hermana menor" }
        ]
      }
    ],
    grammar: {
      title: "有 / 没有 (tener / no tener) 与家庭人口",
      explanationEs: "有 (yǒu) significa 'tener' o 'haber'. Para preguntar cuántas personas hay en una familia se usa 你家有几口人？ La negación es 没有 (méiyǒu).",
      explanationEn: "有 (yǒu) means 'to have' or 'there is'. To ask how many people are in a family, use 你家有几口人？ The negative is 没有 (méiyǒu).",
      examples: [
        { zh: "我家有四口人。", pinyin: "Wǒ jiā yǒu sì kǒu rén.", es: "Mi familia tiene cuatro personas.", en: "My family has four people." },
        { zh: "我没有哥哥。", pinyin: "Wǒ méiyǒu gēge.", es: "No tengo hermano mayor.", en: "I don't have an older brother." },
        { zh: "你有妹妹吗？", pinyin: "Nǐ yǒu mèimei ma?", es: "¿Tienes hermana menor?", en: "Do you have a younger sister?" }
      ]
    },
    vocabulary: [
      { zh: "家", pinyin: "jiā", es: "familia / casa", en: "family / home" },
      { zh: "有", pinyin: "yǒu", es: "tener", en: "to have" },
      { zh: "几口人", pinyin: "jǐ kǒu rén", es: "cuántas personas", en: "how many people" },
      { zh: "爸爸", pinyin: "bàba", es: "padre", en: "father" },
      { zh: "妈妈", pinyin: "māma", es: "madre", en: "mother" },
      { zh: "哥哥", pinyin: "gēge", es: "hermano mayor", en: "older brother" },
      { zh: "妹妹", pinyin: "mèimei", es: "hermana menor", en: "younger sister" },
      { zh: "和", pinyin: "hé", es: "y", en: "and" }
    ],
    quiz: {
      questionEs: "¿Qué significa 几口人 (jǐ kǒu rén)?",
      questionEn: "What does 几口人 (jǐ kǒu rén) mean?",
      options: [
        { es: "A. ¿Cuántas personas?", en: "A. How many people?", correct: true },
        { es: "B. ¿Cuántos años?", en: "B. How old?", correct: false },
        { es: "C. ¿Dónde está la familia?", en: "C. Where is the family?", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 几口人 pregunta cuántas personas hay.",
      resultCorrectEn: "Correct! 几口人 asks how many people.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_03",
    level: "HSK1",
    day: "CLASE 03",
    titleZh: "现在几点",
    titleEs: "¿Qué hora es?",
    titleEn: "What time is it?",
    dialogue: [
      {
        speaker: "安娜",
        zh: "小明，现在几点？",
        pinyin: "Xiǎomíng, xiànzài jǐ diǎn?",
        es: "Xiaoming, ¿qué hora es ahora?",
        en: "Xiaoming, what time is it now?",
        words: [
          { zh: "现在", pinyin: "xiànzài", en: "now", es: "ahora" },
          { zh: "几", pinyin: "jǐ", en: "how many", es: "cuántas" },
          { zh: "点", pinyin: "diǎn", en: "o'clock", es: "hora (en punto)" }
        ]
      },
      {
        speaker: "李小明",
        zh: "现在八点半。",
        pinyin: "Xiànzài bā diǎn bàn.",
        es: "Son las ocho y media.",
        en: "It is eight thirty.",
        words: [
          { zh: "八", pinyin: "bā", en: "eight", es: "ocho" },
          { zh: "半", pinyin: "bàn", en: "half", es: "media" }
        ]
      },
      {
        speaker: "安娜",
        zh: "你今天几点上课？",
        pinyin: "Nǐ jīntiān jǐ diǎn shàngkè?",
        es: "¿A qué hora tienes clase hoy?",
        en: "What time is your class today?",
        words: [
          { zh: "今天", pinyin: "jīntiān", en: "today", es: "hoy" },
          { zh: "上课", pinyin: "shàngkè", en: "to have class", es: "tener clase" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我九点上课。你呢？",
        pinyin: "Wǒ jiǔ diǎn shàngkè. Nǐ ne?",
        es: "Tengo clase a las nueve. ¿Y tú?",
        en: "I have class at nine. And you?",
        words: [
          { zh: "九", pinyin: "jiǔ", en: "nine", es: "nueve" },
          { zh: "呢", pinyin: "ne", en: "and you?", es: "¿y tú?" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我八点四十分上课。",
        pinyin: "Wǒ bā diǎn sìshí fēn shàngkè.",
        es: "Tengo clase a las ocho cuarenta.",
        en: "I have class at eight forty.",
        words: [
          { zh: "四十分", pinyin: "sìshí fēn", en: "forty minutes", es: "cuarenta minutos" },
          { zh: "分", pinyin: "fēn", en: "minute", es: "minuto" }
        ]
      }
    ],
    grammar: {
      title: "时间表达与“几点” / Telling time and asking the time",
      explanationEs: "Para preguntar la hora se usa 现在几点？ La respuesta sigue el patrón: 数字 + 点 (+ 半 / 分). 半 significa 'y media', 分 significa 'minutos'.",
      explanationEn: "To ask the time, use 现在几点？ The answer follows: number + 点 (+ 半 / 分). 半 means 'half past', 分 means 'minutes'.",
      examples: [
        { zh: "现在三点。", pinyin: "Xiànzài sān diǎn.", es: "Son las tres.", en: "It is three o'clock." },
        { zh: "现在七点半。", pinyin: "Xiànzài qī diǎn bàn.", es: "Son las siete y media.", en: "It is seven thirty." },
        { zh: "你几点上课？", pinyin: "Nǐ jǐ diǎn shàngkè?", es: "¿A qué hora tienes clase?", en: "What time is your class?" }
      ]
    },
    vocabulary: [
      { zh: "现在", pinyin: "xiànzài", es: "ahora", en: "now" },
      { zh: "点", pinyin: "diǎn", es: "hora en punto", en: "o'clock" },
      { zh: "半", pinyin: "bàn", es: "media", en: "half" },
      { zh: "分", pinyin: "fēn", es: "minuto", en: "minute" },
      { zh: "今天", pinyin: "jīntiān", es: "hoy", en: "today" },
      { zh: "上课", pinyin: "shàngkè", es: "tener clase", en: "to have class" }
    ],
    quiz: {
      questionEs: "¿Qué significa 半 (bàn) en la hora?",
      questionEn: "What does 半 (bàn) mean in telling time?",
      options: [
        { es: "A. En punto", en: "A. O'clock", correct: false },
        { es: "B. Y media", en: "B. Half past", correct: true },
        { es: "C. Minuto", en: "C. Minute", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 半 significa y media.",
      resultCorrectEn: "Correct! 半 means half past.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_04",
    level: "HSK1",
    day: "CLASE 04",
    titleZh: "买水果",
    titleEs: "Comprar fruta",
    titleEn: "Buying fruit",
    dialogue: [
      {
        speaker: "安娜",
        zh: "你好，苹果多少钱一斤？",
        pinyin: "Nǐ hǎo, píngguǒ duōshao qián yì jīn?",
        es: "Hola, ¿cuánto cuesta medio kilo de manzanas?",
        en: "Hello, how much are the apples per jin?",
        words: [
          { zh: "苹果", pinyin: "píngguǒ", en: "apple", es: "manzana" },
          { zh: "多少", pinyin: "duōshao", en: "how much", es: "cuánto" },
          { zh: "钱", pinyin: "qián", en: "money", es: "dinero" },
          { zh: "斤", pinyin: "jīn", en: "jin (500g)", es: "jin (500g)" }
        ]
      },
      {
        speaker: "售货员",
        zh: "五块钱一斤。",
        pinyin: "Wǔ kuài qián yì jīn.",
        es: "Cinco yuanes por jin.",
        en: "Five yuan per jin.",
        words: [
          { zh: "五", pinyin: "wǔ", en: "five", es: "cinco" },
          { zh: "块", pinyin: "kuài", en: "yuan (currency)", es: "yuan (moneda)" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我要两斤。",
        pinyin: "Wǒ yào liǎng jīn.",
        es: "Quiero dos jin.",
        en: "I want two jin.",
        words: [
          { zh: "两", pinyin: "liǎng", en: "two (before measure word)", es: "dos (antes de clasificador)" },
          { zh: "斤", pinyin: "jīn", en: "jin", es: "jin" }
        ]
      },
      {
        speaker: "售货员",
        zh: "一共十块钱。",
        pinyin: "Yígòng shí kuài qián.",
        es: "En total diez yuanes.",
        en: "Ten yuan in total.",
        words: [
          { zh: "一共", pinyin: "yígòng", en: "in total", es: "en total" },
          { zh: "十", pinyin: "shí", en: "ten", es: "diez" }
        ]
      },
      {
        speaker: "安娜",
        zh: "给你十块。谢谢！",
        pinyin: "Gěi nǐ shí kuài. Xièxie!",
        es: "Aquí tienes diez yuanes. ¡Gracias!",
        en: "Here are ten yuan. Thank you!",
        words: [
          { zh: "给", pinyin: "gěi", en: "to give", es: "dar" },
          { zh: "谢谢", pinyin: "xièxie", en: "thank you", es: "gracias" }
        ]
      }
    ],
    grammar: {
      title: "多少钱？与量词 / Asking prices and measure words",
      explanationEs: "Para preguntar el precio se usa 多少钱 (duōshao qián). Los números delante de un clasificador usan 两 (liǎng) en vez de 二 (èr).",
      explanationEn: "To ask a price, use 多少钱 (duōshao qián). Before a measure word, 'two' is 两 (liǎng), not 二 (èr).",
      examples: [
        { zh: "这个多少钱？", pinyin: "Zhège duōshao qián?", es: "¿Cuánto cuesta esto?", en: "How much is this?" },
        { zh: "我要两杯茶。", pinyin: "Wǒ yào liǎng bēi chá.", es: "Quiero dos tazas de té.", en: "I want two cups of tea." },
        { zh: "一共多少钱？", pinyin: "Yígòng duōshao qián?", es: "¿Cuánto es en total?", en: "How much is it in total?" }
      ]
    },
    vocabulary: [
      { zh: "多少", pinyin: "duōshao", es: "cuánto", en: "how much" },
      { zh: "钱", pinyin: "qián", es: "dinero", en: "money" },
      { zh: "块", pinyin: "kuài", es: "yuan", en: "yuan" },
      { zh: "斤", pinyin: "jīn", es: "jin (500g)", en: "jin" },
      { zh: "两", pinyin: "liǎng", es: "dos", en: "two" },
      { zh: "一共", pinyin: "yígòng", es: "en total", en: "in total" },
      { zh: "给", pinyin: "gěi", es: "dar", en: "to give" }
    ],
    quiz: {
      questionEs: "¿Qué significa 多少钱 (duōshao qián)?",
      questionEn: "What does 多少钱 (duōshao qián) mean?",
      options: [
        { es: "A. ¿Cuántos años?", en: "A. How old?", correct: false },
        { es: "B. ¿Cuánto cuesta?", en: "B. How much does it cost?", correct: true },
        { es: "C. ¿Cuántas personas?", en: "C. How many people?", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 多少钱 pregunta el precio.",
      resultCorrectEn: "Correct! 多少钱 asks the price.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_05",
    level: "HSK1",
    day: "CLASE 05",
    titleZh: "今天天气怎么样",
    titleEs: "¿Qué tiempo hace hoy?",
    titleEn: "What is the weather like today?",
    dialogue: [
      {
        speaker: "李小明",
        zh: "安娜，今天天气怎么样？",
        pinyin: "Ānnà, jīntiān tiānqì zěnmeyàng?",
        es: "Anna, ¿qué tiempo hace hoy?",
        en: "Anna, what is the weather like today?",
        words: [
          { zh: "天气", pinyin: "tiānqì", en: "weather", es: "tiempo" },
          { zh: "怎么样", pinyin: "zěnmeyàng", en: "how", es: "cómo" }
        ]
      },
      {
        speaker: "安娜",
        zh: "今天天气很好，不冷也不热。",
        pinyin: "Jīntiān tiānqì hěn hǎo, bù lěng yě bù rè.",
        es: "Hoy hace muy buen tiempo, ni frío ni calor.",
        en: "The weather is very good today, neither cold nor hot.",
        words: [
          { zh: "冷", pinyin: "lěng", en: "cold", es: "frío" },
          { zh: "热", pinyin: "rè", en: "hot", es: "calor" }
        ]
      },
      {
        speaker: "李小明",
        zh: "明天呢？",
        pinyin: "Míngtiān ne?",
        es: "¿Y mañana?",
        en: "And tomorrow?",
        words: [
          { zh: "明天", pinyin: "míngtiān", en: "tomorrow", es: "mañana" },
          { zh: "呢", pinyin: "ne", en: "and?", es: "¿y?" }
        ]
      },
      {
        speaker: "安娜",
        zh: "明天会下雨。",
        pinyin: "Míngtiān huì xiàyǔ.",
        es: "Mañana va a llover.",
        en: "It will rain tomorrow.",
        words: [
          { zh: "会", pinyin: "huì", en: "will", es: "va a" },
          { zh: "下雨", pinyin: "xiàyǔ", en: "to rain", es: "llover" }
        ]
      }
    ],
    grammar: {
      title: "怎么样与天气表达 / Asking about weather and 怎么样",
      explanationEs: "怎么样 (zěnmeyàng) significa '¿cómo?'. Para describir el tiempo se usan adjetivos como 冷 (frío) y 热 (calor). 会 (huì) puede indicar futuro probable: 会下雨 = va a llover.",
      explanationEn: "怎么样 (zěnmeyàng) means 'how about / how is'. Weather is described with adjectives like 冷 (cold) and 热 (hot). 会 (huì) can indicate likely future: 会下雨 = it will rain.",
      examples: [
        { zh: "今天很冷。", pinyin: "Jīntiān hěn lěng.", es: "Hoy hace mucho frío.", en: "It is very cold today." },
        { zh: "明天会下雨吗？", pinyin: "Míngtiān huì xiàyǔ ma?", es: "¿Lloverá mañana?", en: "Will it rain tomorrow?" },
        { zh: "你怎么样？", pinyin: "Nǐ zěnmeyàng?", es: "¿Cómo estás?", en: "How are you?" }
      ]
    },
    vocabulary: [
      { zh: "天气", pinyin: "tiānqì", es: "tiempo", en: "weather" },
      { zh: "怎么样", pinyin: "zěnmeyàng", es: "cómo", en: "how" },
      { zh: "冷", pinyin: "lěng", es: "frío", en: "cold" },
      { zh: "热", pinyin: "rè", es: "calor", en: "hot" },
      { zh: "明天", pinyin: "míngtiān", es: "mañana", en: "tomorrow" },
      { zh: "会", pinyin: "huì", es: "va a / saber", en: "will / can" },
      { zh: "下雨", pinyin: "xiàyǔ", es: "llover", en: "to rain" }
    ],
    quiz: {
      questionEs: "¿Qué significa 下雨 (xiàyǔ)?",
      questionEn: "What does 下雨 (xiàyǔ) mean?",
      options: [
        { es: "A. Hacer frío", en: "A. To be cold", correct: false },
        { es: "B. Llover", en: "B. To rain", correct: true },
        { es: "C. Hacer calor", en: "C. To be hot", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 下雨 significa llover.",
      resultCorrectEn: "Correct! 下雨 means to rain.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_06",
    level: "HSK1",
    day: "CLASE 06",
    titleZh: "在咖啡馆",
    titleEs: "En la cafetería",
    titleEn: "At the café",
    dialogue: [
      {
        speaker: "服务员",
        zh: "你好，你想喝什么？",
        pinyin: "Nǐ hǎo, nǐ xiǎng hē shénme?",
        es: "Hola, ¿qué quieres beber?",
        en: "Hello, what would you like to drink?",
        words: [
          { zh: "想", pinyin: "xiǎng", en: "want", es: "querer" },
          { zh: "喝", pinyin: "hē", en: "drink", es: "beber" },
          { zh: "什么", pinyin: "shénme", en: "what", es: "qué" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我想喝一杯咖啡。",
        pinyin: "Wǒ xiǎng hē yì bēi kāfēi.",
        es: "Quiero beber una taza de café.",
        en: "I want to drink a cup of coffee.",
        words: [
          { zh: "一杯", pinyin: "yì bēi", en: "one cup", es: "una taza" },
          { zh: "咖啡", pinyin: "kāfēi", en: "coffee", es: "café" }
        ]
      },
      {
        speaker: "服务员",
        zh: "好的。你要茶吗？",
        pinyin: "Hǎo de. Nǐ yào chá ma?",
        es: "Bien. ¿Quieres té?",
        en: "Okay. Do you want tea?",
        words: [
          { zh: "要", pinyin: "yào", en: "want", es: "querer" },
          { zh: "茶", pinyin: "chá", en: "tea", es: "té" }
        ]
      },
      {
        speaker: "安娜",
        zh: "不要，谢谢。",
        pinyin: "Bú yào, xièxie.",
        es: "No, gracias.",
        en: "No, thank you.",
        words: [
          { zh: "不要", pinyin: "bú yào", en: "don't want", es: "no quiero" },
          { zh: "谢谢", pinyin: "xièxie", en: "thank you", es: "gracias" }
        ]
      }
    ],
    grammar: {
      title: "想 + 动词 / 想 + Verb",
      explanationEs: "想 (xiǎng) expresa deseo o intención y se coloca antes del verbo: 我想喝咖啡 = Quiero beber café.",
      explanationEn: "想 (xiǎng) expresses a wish or intention and comes before the verb: 我想喝咖啡 = I want to drink coffee.",
      examples: [
        { zh: "我想喝茶。", pinyin: "Wǒ xiǎng hē chá.", es: "Quiero beber té.", en: "I want to drink
