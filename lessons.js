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
        speaker: "安娜",
        zh: "是，我是学生。",
        pinyin: "Shì, wǒ shì xuéshēng.",
        es: "Sí, soy estudiante.",
        en: "Yes, I am a student.",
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
        { zh: "我想喝茶。", pinyin: "Wǒ xiǎng hē chá.", es: "Quiero beber té.", en: "I want to drink tea." },
        { zh: "你想吃什么？", pinyin: "Nǐ xiǎng chī shénme?", es: "¿Qué quieres comer?", en: "What do you want to eat?" },
        { zh: "我不想喝咖啡。", pinyin: "Wǒ bù xiǎng hē kāfēi.", es: "No quiero beber café.", en: "I don't want to drink coffee." }
      ]
    },
    vocabulary: [
      { zh: "想", pinyin: "xiǎng", es: "querer", en: "want" },
      { zh: "喝", pinyin: "hē", es: "beber", en: "drink" },
      { zh: "咖啡", pinyin: "kāfēi", es: "café", en: "coffee" },
      { zh: "茶", pinyin: "chá", es: "té", en: "tea" },
      { zh: "杯", pinyin: "bēi", es: "taza", en: "cup" },
      { zh: "要", pinyin: "yào", es: "querer", en: "want" }
    ],
    quiz: {
      questionEs: "¿Qué significa 想 (xiǎng)?",
      questionEn: "What does 想 (xiǎng) mean?",
      options: [
        { es: "A. Comer", en: "A. Eat", correct: false },
        { es: "B. Querer", en: "B. Want", correct: true },
        { es: "C. Beber", en: "C. Drink", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 想 significa querer.",
      resultCorrectEn: "Correct! 想 means to want.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_07",
    level: "HSK1",
    day: "CLASE 07",
    titleZh: "打电话",
    titleEs: "Hacer una llamada",
    titleEn: "Making a phone call",
    dialogue: [
      {
        speaker: "李小明",
        zh: "喂，请问安娜在吗？",
        pinyin: "Wéi, qǐngwèn Ānnà zài ma?",
        es: "¿Diga? Disculpe, ¿está Anna?",
        en: "Hello? Excuse me, is Anna there?",
        words: [
          { zh: "喂", pinyin: "wéi", en: "hello (phone)", es: "¿diga?" },
          { zh: "请问", pinyin: "qǐngwèn", en: "excuse me", es: "disculpe" },
          { zh: "在", pinyin: "zài", en: "be at / be in", es: "estar" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我就是。你是小明吗？",
        pinyin: "Wǒ jiù shì. Nǐ shì Xiǎomíng ma?",
        es: "Soy yo. ¿Eres Xiaoming?",
        en: "This is she. Is that Xiaoming?",
        words: [
          { zh: "就是", pinyin: "jiù shì", en: "this is exactly", es: "soy yo" },
          { zh: "你", pinyin: "nǐ", en: "you", es: "tú" }
        ]
      },
      {
        speaker: "李小明",
        zh: "是。你明天有空吗？",
        pinyin: "Shì. Nǐ míngtiān yǒu kòng ma?",
        es: "Sí. ¿Tienes tiempo libre mañana?",
        en: "Yes. Are you free tomorrow?",
        words: [
          { zh: "明天", pinyin: "míngtiān", en: "tomorrow", es: "mañana" },
          { zh: "有空", pinyin: "yǒu kòng", en: "to be free", es: "tener tiempo libre" }
        ]
      },
      {
        speaker: "安娜",
        zh: "有。我们去喝茶吧。",
        pinyin: "Yǒu. Wǒmen qù hē chá ba.",
        es: "Sí. Vamos a beber té.",
        en: "Yes. Let's go drink tea.",
        words: [
          { zh: "去", pinyin: "qù", en: "go", es: "ir" },
          { zh: "喝茶", pinyin: "hē chá", en: "drink tea", es: "beber té" },
          { zh: "吧", pinyin: "ba", en: "suggestion particle", es: "partícula de sugerencia" }
        ]
      }
    ],
    grammar: {
      title: "在吗？与吧 / Asking if someone is available and making suggestions",
      explanationEs: "在吗？pregunta si alguien está disponible o presente. 吧 (ba) al final de una frase suaviza una sugerencia: 我们去吧 = Vamos.",
      explanationEn: "在吗？asks if someone is available or present. 吧 (ba) at the end softens a suggestion: 我们去吧 = Let's go.",
      examples: [
        { zh: "安娜在吗？", pinyin: "Ānnà zài ma?", es: "¿Está Anna?", en: "Is Anna there?" },
        { zh: "我们喝茶吧。", pinyin: "Wǒmen hē chá ba.", es: "Vamos a beber té.", en: "Let's drink tea." },
        { zh: "你明天有空吗？", pinyin: "Nǐ míngtiān yǒu kòng ma?", es: "¿Tienes tiempo mañana?", en: "Are you free tomorrow?" }
      ]
    },
    vocabulary: [
      { zh: "喂", pinyin: "wéi", es: "¿diga?", en: "hello (phone)" },
      { zh: "在", pinyin: "zài", es: "estar", en: "be at" },
      { zh: "有空", pinyin: "yǒu kòng", es: "tener tiempo libre", en: "to be free" },
      { zh: "去", pinyin: "qù", es: "ir", en: "go" },
      { zh: "吧", pinyin: "ba", es: "partícula de sugerencia", en: "suggestion particle" },
      { zh: "就是", pinyin: "jiù shì", es: "soy yo / precisamente", en: "this is exactly" }
    ],
    quiz: {
      questionEs: "¿Qué añade 吧 (ba) al final de una frase?",
      questionEn: "What does 吧 (ba) add at the end of a sentence?",
      options: [
        { es: "A. Una pregunta", en: "A. A question", correct: false },
        { es: "B. Una sugerencia", en: "B. A suggestion", correct: true },
        { es: "C. Una negación", en: "C. A negation", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 吧 suaviza una sugerencia.",
      resultCorrectEn: "Correct! 吧 softens a suggestion.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_08",
    level: "HSK1",
    day: "CLASE 08",
    titleZh: "坐出租车",
    titleEs: "Tomar un taxi",
    titleEn: "Taking a taxi",
    dialogue: [
      {
        speaker: "司机",
        zh: "您好，您去哪儿？",
        pinyin: "Nín hǎo, nín qù nǎr?",
        es: "Hola, ¿adónde va?",
        en: "Hello, where are you going?",
        words: [
          { zh: "您", pinyin: "nín", en: "you (polite)", es: "usted" },
          { zh: "去", pinyin: "qù", en: "go", es: "ir" },
          { zh: "哪儿", pinyin: "nǎr", en: "where", es: "dónde" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我去火车站。",
        pinyin: "Wǒ qù huǒchēzhàn.",
        es: "Voy a la estación de tren.",
        en: "I am going to the train station.",
        words: [
          { zh: "火车站", pinyin: "huǒchēzhàn", en: "train station", es: "estación de tren" }
        ]
      },
      {
        speaker: "司机",
        zh: "好的，二十分钟到。",
        pinyin: "Hǎo de, èrshí fēnzhōng dào.",
        es: "De acuerdo, llegamos en veinte minutos.",
        en: "Okay, we'll arrive in twenty minutes.",
        words: [
          { zh: "二十分钟", pinyin: "èrshí fēnzhōng", en: "twenty minutes", es: "veinte minutos" },
          { zh: "到", pinyin: "dào", en: "to arrive", es: "llegar" }
        ]
      },
      {
        speaker: "安娜",
        zh: "多少钱？",
        pinyin: "Duōshao qián?",
        es: "¿Cuánto cuesta?",
        en: "How much is it?",
        words: [
          { zh: "多少", pinyin: "duōshao", en: "how much", es: "cuánto" },
          { zh: "钱", pinyin: "qián", en: "money", es: "dinero" }
        ]
      },
      {
        speaker: "司机",
        zh: "三十块。",
        pinyin: "Sānshí kuài.",
        es: "Treinta yuanes.",
        en: "Thirty yuan.",
        words: [
          { zh: "三十", pinyin: "sānshí", en: "thirty", es: "treinta" },
          { zh: "块", pinyin: "kuài", en: "yuan", es: "yuan" }
        ]
      }
    ],
    grammar: {
      title: "去哪儿？与到达表达 / Asking destination and expressing arrival",
      explanationEs: "去哪儿 (qù nǎr) significa '¿adónde vas?'. 到 (dào) indica llegada: 二十分钟到 = llega en veinte minutos.",
      explanationEn: "去哪儿 (qù nǎr) means 'where are you going?'. 到 (dào) indicates arrival: 二十分钟到 = arrive in twenty minutes.",
      examples: [
        { zh: "你去哪儿？", pinyin: "Nǐ qù nǎr?", es: "¿Adónde vas?", en: "Where are you going?" },
        { zh: "十分钟到。", pinyin: "Shí fēnzhōng dào.", es: "Llega en diez minutos.", en: "Arrive in ten minutes." },
        { zh: "我去学校。", pinyin: "Wǒ qù xuéxiào.", es: "Voy a la escuela.", en: "I go to school." }
      ]
    },
    vocabulary: [
      { zh: "您", pinyin: "nín", es: "usted", en: "you (polite)" },
      { zh: "哪儿", pinyin: "nǎr", es: "dónde", en: "where" },
      { zh: "火车站", pinyin: "huǒchēzhàn", es: "estación de tren", en: "train station" },
      { zh: "分钟", pinyin: "fēnzhōng", es: "minuto", en: "minute" },
      { zh: "到", pinyin: "dào", es: "llegar", en: "arrive" },
      { zh: "三十", pinyin: "sānshí", es: "treinta", en: "thirty" }
    ],
    quiz: {
      questionEs: "¿Qué significa 火车站 (huǒchēzhàn)?",
      questionEn: "What does 火车站 (huǒchēzhàn) mean?",
      options: [
        { es: "A. Estación de tren", en: "A. Train station", correct: true },
        { es: "B. Aeropuerto", en: "B. Airport", correct: false },
        { es: "C. Hotel", en: "C. Hotel", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 火车站 significa estación de tren.",
      resultCorrectEn: "Correct! 火车站 means train station.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_09",
    level: "HSK1",
    day: "CLASE 09",
    titleZh: "我想学中文",
    titleEs: "Quiero aprender chino",
    titleEn: "I want to learn Chinese",
    dialogue: [
      {
        speaker: "安娜",
        zh: "小明，你会说英语吗？",
        pinyin: "Xiǎomíng, nǐ huì shuō Yīngyǔ ma?",
        es: "Xiaoming, ¿sabes hablar inglés?",
        en: "Xiaoming, can you speak English?",
        words: [
          { zh: "会", pinyin: "huì", en: "can (learned skill)", es: "saber" },
          { zh: "说", pinyin: "shuō", en: "speak", es: "hablar" },
          { zh: "英语", pinyin: "Yīngyǔ", en: "English", es: "inglés" }
        ]
      },
      {
        speaker: "李小明",
        zh: "会一点。我想学西班牙语。",
        pinyin: "Huì yìdiǎn. Wǒ xiǎng xué Xībānyáyǔ.",
        es: "Un poco. Quiero aprender español.",
        en: "A little. I want to learn Spanish.",
        words: [
          { zh: "一点", pinyin: "yìdiǎn", en: "a little", es: "un poco" },
          { zh: "学", pinyin: "xué", en: "to learn", es: "aprender" },
          { zh: "西班牙语", pinyin: "Xībānyáyǔ", en: "Spanish", es: "español" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我们可以一起学习。",
        pinyin: "Wǒmen kěyǐ yìqǐ xuéxí.",
        es: "Podemos estudiar juntos.",
        en: "We can study together.",
        words: [
          { zh: "可以", pinyin: "kěyǐ", en: "can / may", es: "poder" },
          { zh: "一起", pinyin: "yìqǐ", en: "together", es: "juntos" },
          { zh: "学习", pinyin: "xuéxí", en: "to study", es: "estudiar" }
        ]
      },
      {
        speaker: "李小明",
        zh: "好！你教我西班牙语，我教你汉语。",
        pinyin: "Hǎo! Nǐ jiāo wǒ Xībānyáyǔ, wǒ jiāo nǐ Hànyǔ.",
        es: "¡Bien! Tú me enseñas español y yo te enseño chino.",
        en: "Great! You teach me Spanish and I teach you Chinese.",
        words: [
          { zh: "教", pinyin: "jiāo", en: "to teach", es: "enseñar" },
          { zh: "汉语", pinyin: "Hànyǔ", en: "Chinese", es: "chino" }
        ]
      }
    ],
    grammar: {
      title: "会 + 动词与教 / 学 / 会 + Verb, 教 and 学",
      explanationEs: "会 (huì) indica habilidad aprendida: 我会说英语 = Sé hablar inglés. 教 (jiāo) = enseñar; 学 (xué) = aprender. 可以 indica posibilidad o permiso.",
      explanationEn: "会 (huì) indicates a learned skill: 我会说英语 = I can speak English. 教 (jiāo) = to teach; 学 (xué) = to learn. 可以 indicates possibility or permission.",
      examples: [
        { zh: "我会说汉语。", pinyin: "Wǒ huì shuō Hànyǔ.", es: "Sé hablar chino.", en: "I can speak Chinese." },
        { zh: "老师教我们英语。", pinyin: "Lǎoshī jiāo wǒmen Yīngyǔ.", es: "El profesor nos enseña inglés.", en: "The teacher teaches us English." },
        { zh: "我们可以一起学习。", pinyin: "Wǒmen kěyǐ yìqǐ xuéxí.", es: "Podemos estudiar juntos.", en: "We can study together." }
      ]
    },
    vocabulary: [
      { zh: "会", pinyin: "huì", es: "saber", en: "can (skill)" },
      { zh: "说", pinyin: "shuō", es: "hablar", en: "speak" },
      { zh: "英语", pinyin: "Yīngyǔ", es: "inglés", en: "English" },
      { zh: "西班牙语", pinyin: "Xībānyáyǔ", es: "español", en: "Spanish" },
      { zh: "汉语", pinyin: "Hànyǔ", es: "chino", en: "Chinese" },
      { zh: "教", pinyin: "jiāo", es: "enseñar", en: "teach" },
      { zh: "学", pinyin: "xué", es: "aprender", en: "learn" },
      { zh: "一起", pinyin: "yìqǐ", es: "juntos", en: "together" }
    ],
    quiz: {
      questionEs: "¿Qué significa 教 (jiāo)?",
      questionEn: "What does 教 (jiāo) mean?",
      options: [
        { es: "A. Aprender", en: "A. To learn", correct: false },
        { es: "B. Enseñar", en: "B. To teach", correct: true },
        { es: "C. Hablar", en: "C. To speak", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 教 significa enseñar.",
      resultCorrectEn: "Correct! 教 means to teach.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_10",
    level: "HSK1",
    day: "CLASE 10",
    titleZh: "我的一天",
    titleEs: "Mi día",
    titleEn: "My day",
    dialogue: [
      {
        speaker: "安娜",
        zh: "小明，你每天几点起床？",
        pinyin: "Xiǎomíng, nǐ měitiān jǐ diǎn qǐchuáng?",
        es: "Xiaoming, ¿a qué hora te levantas cada día?",
        en: "Xiaoming, what time do you get up every day?",
        words: [
          { zh: "每天", pinyin: "měitiān", en: "every day", es: "cada día" },
          { zh: "起床", pinyin: "qǐchuáng", en: "get up", es: "levantarse" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我每天七点起床。",
        pinyin: "Wǒ měitiān qī diǎn qǐchuáng.",
        es: "Me levanto a las siete todos los días.",
        en: "I get up at seven every day.",
        words: [
          { zh: "七", pinyin: "qī", en: "seven", es: "siete" },
          { zh: "起床", pinyin: "qǐchuáng", en: "get up", es: "levantarse" }
        ]
      },
      {
        speaker: "安娜",
        zh: "你几点吃早饭？",
        pinyin: "Nǐ jǐ diǎn chī zǎofàn?",
        es: "¿A qué hora desayunas?",
        en: "What time do you have breakfast?",
        words: [
          { zh: "吃", pinyin: "chī", en: "eat", es: "comer" },
          { zh: "早饭", pinyin: "zǎofàn", en: "breakfast", es: "desayuno" }
        ]
      },
      {
        speaker: "李小明",
        zh: "七点半。然后我去学校。",
        pinyin: "Qī diǎn bàn. Ránhòu wǒ qù xuéxiào.",
        es: "A las siete y media. Luego voy a la escuela.",
        en: "At seven thirty. Then I go to school.",
        words: [
          { zh: "然后", pinyin: "ránhòu", en: "then", es: "luego" },
          { zh: "学校", pinyin: "xuéxiào", en: "school", es: "escuela" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我晚上十点睡觉。",
        pinyin: "Wǒ wǎnshang shí diǎn shuìjiào.",
        es: "Yo me acuesto a las diez de la noche.",
        en: "I go to bed at ten at night.",
        words: [
          { zh: "晚上", pinyin: "wǎnshang", en: "evening", es: "noche" },
          { zh: "睡觉", pinyin: "shuìjiào", en: "sleep", es: "dormir" }
        ]
      }
    ],
    grammar: {
      title: "每天与时间顺序 / Daily routines and sequence",
      explanationEs: "每天 (měitiān) significa 'cada día'. Para ordenar acciones se usa 然后 (ránhòu) = luego. La hora va antes del verbo: 我七点起床 = Me levanto a las siete.",
      explanationEn: "每天 (měitiān) means 'every day'. To sequence actions, use 然后 (ránhòu) = then. Time comes before the verb: 我七点起床 = I get up at seven.",
      examples: [
        { zh: "我每天八点吃早饭。", pinyin: "Wǒ měitiān bā diǎn chī zǎofàn.", es: "Desayuno a las ocho cada día.", en: "I have breakfast at eight every day." },
        { zh: "然后我去学校。", pinyin: "Ránhòu wǒ qù xuéxiào.", es: "Luego voy a la escuela.", en: "Then I go to school." },
        { zh: "我晚上十点睡觉。", pinyin: "Wǒ wǎnshang shí diǎn shuìjiào.", es: "Me acuesto a las diez de la noche.", en: "I go to bed at ten at night." }
      ]
    },
    vocabulary: [
      { zh: "每天", pinyin: "měitiān", es: "cada día", en: "every day" },
      { zh: "起床", pinyin: "qǐchuáng", es: "levantarse", en: "get up" },
      { zh: "早饭", pinyin: "zǎofàn", es: "desayuno", en: "breakfast" },
      { zh: "然后", pinyin: "ránhòu", es: "luego", en: "then" },
      { zh: "学校", pinyin: "xuéxiào", es: "escuela", en: "school" },
      { zh: "晚上", pinyin: "wǎnshang", es: "noche", en: "evening" },
      { zh: "睡觉", pinyin: "shuìjiào", es: "dormir", en: "sleep" }
    ],
    quiz: {
      questionEs: "¿Qué significa 然后 (ránhòu)?",
      questionEn: "What does 然后 (ránhòu) mean?",
      options: [
        { es: "A. Cada día", en: "A. Every day", correct: false },
        { es: "B. Luego", en: "B. Then", correct: true },
        { es: "C. Levantarse", en: "C. Get up", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 然后 significa luego.",
      resultCorrectEn: "Correct! 然后 means then.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
      }
    },
    {
    id: "hsk1_11",
    level: "HSK1",
    day: "CLASE 11",
    titleZh: "在医院",
    titleEs: "En el hospital",
    titleEn: "At the hospital",
    dialogue: [
      {
        speaker: "安娜",
        zh: "医生，我头疼。",
        pinyin: "Yīshēng, wǒ tóuténg.",
        es: "Doctor, me duele la cabeza.",
        en: "Doctor, I have a headache.",
        words: [
          { zh: "医生", pinyin: "yīshēng", en: "doctor", es: "médico" },
          { zh: "头疼", pinyin: "tóuténg", en: "headache", es: "dolor de cabeza" }
        ]
      },
      {
        speaker: "医生",
        zh: "你发烧吗？",
        pinyin: "Nǐ fāshāo ma?",
        es: "¿Tienes fiebre?",
        en: "Do you have a fever?",
        words: [
          { zh: "发烧", pinyin: "fāshāo", en: "to have a fever", es: "tener fiebre" }
        ]
      },
      {
        speaker: "安娜",
        zh: "不发烧。我有点儿冷。",
        pinyin: "Bù fāshāo. Wǒ yǒudiǎnr lěng.",
        es: "No tengo fiebre. Tengo un poco de frío.",
        en: "No fever. I feel a little cold.",
        words: [
          { zh: "有点儿", pinyin: "yǒudiǎnr", en: "a little", es: "un poco" },
          { zh: "冷", pinyin: "lěng", en: "cold", es: "frío" }
        ]
      },
      {
        speaker: "医生",
        zh: "你要多喝水，多休息。",
        pinyin: "Nǐ yào duō hē shuǐ, duō xiūxi.",
        es: "Debes beber más agua y descansar más.",
        en: "You should drink more water and rest more.",
        words: [
          { zh: "多", pinyin: "duō", en: "more", es: "más" },
          { zh: "水", pinyin: "shuǐ", en: "water", es: "agua" },
          { zh: "休息", pinyin: "xiūxi", en: "to rest", es: "descansar" }
        ]
      },
      {
        speaker: "安娜",
        zh: "谢谢医生。",
        pinyin: "Xièxie yīshēng.",
        es: "Gracias, doctor.",
        en: "Thank you, doctor.",
        words: [
          { zh: "谢谢", pinyin: "xièxie", en: "thank you", es: "gracias" }
        ]
      }
    ],
    grammar: {
      title: "有点儿 / 有一点儿与“多 + 动词”",
      explanationEs: "有点儿 (yǒudiǎnr) significa 'un poco' y suele expresar algo negativo o no deseado. 多 + 动词 indica 'hacer más'. 要 (yào) puede significar 'deber' en consejos médicos.",
      explanationEn: "有点儿 (yǒudiǎnr) means 'a little' and often expresses something negative. 多 + verb means 'do more'. 要 (yào) can mean 'should' in medical advice.",
      examples: [
        { zh: "我有点儿累。", pinyin: "Wǒ yǒudiǎnr lèi.", es: "Estoy un poco cansado.", en: "I am a little tired." },
        { zh: "你要多喝水。", pinyin: "Nǐ yào duō hē shuǐ.", es: "Debes beber más agua.", en: "You should drink more water." },
        { zh: "多休息。", pinyin: "Duō xiūxi.", es: "Descansa más.", en: "Rest more." }
      ]
    },
    vocabulary: [
      { zh: "医院", pinyin: "yīyuàn", es: "hospital", en: "hospital" },
      { zh: "医生", pinyin: "yīshēng", es: "médico", en: "doctor" },
      { zh: "头疼", pinyin: "tóuténg", es: "dolor de cabeza", en: "headache" },
      { zh: "发烧", pinyin: "fāshāo", es: "tener fiebre", en: "to have a fever" },
      { zh: "有点儿", pinyin: "yǒudiǎnr", es: "un poco", en: "a little" },
      { zh: "多", pinyin: "duō", es: "más", en: "more" },
      { zh: "水", pinyin: "shuǐ", es: "agua", en: "water" },
      { zh: "休息", pinyin: "xiūxi", es: "descansar", en: "to rest" }
    ],
    quiz: {
      questionEs: "¿Qué significa 有点儿 (yǒudiǎnr)?",
      questionEn: "What does 有点儿 (yǒudiǎnr) mean?",
      options: [
        { es: "A. Mucho", en: "A. A lot", correct: false },
        { es: "B. Un poco", en: "B. A little", correct: true },
        { es: "C. Nada", en: "C. Nothing", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 有点儿 significa un poco.",
      resultCorrectEn: "Correct! 有点儿 means a little.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_12",
    level: "HSK1",
    day: "CLASE 12",
    titleZh: "问路",
    titleEs: "Preguntar el camino",
    titleEn: "Asking for directions",
    dialogue: [
      {
        speaker: "安娜",
        zh: "请问，商店在哪儿？",
        pinyin: "Qǐngwèn, shāngdiàn zài nǎr?",
        es: "Disculpe, ¿dónde está la tienda?",
        en: "Excuse me, where is the store?",
        words: [
          { zh: "请问", pinyin: "qǐngwèn", en: "excuse me", es: "disculpe" },
          { zh: "商店", pinyin: "shāngdiàn", en: "store", es: "tienda" },
          { zh: "在", pinyin: "zài", en: "be at", es: "estar" },
          { zh: "哪儿", pinyin: "nǎr", en: "where", es: "dónde" }
        ]
      },
      {
        speaker: "李小明",
        zh: "商店在前面。",
        pinyin: "Shāngdiàn zài qiánmiàn.",
        es: "La tienda está delante.",
        en: "The store is ahead.",
        words: [
          { zh: "前面", pinyin: "qiánmiàn", en: "ahead / in front", es: "delante" }
        ]
      },
      {
        speaker: "安娜",
        zh: "离这儿远吗？",
        pinyin: "Lí zhèr yuǎn ma?",
        es: "¿Está lejos de aquí?",
        en: "Is it far from here?",
        words: [
          { zh: "离", pinyin: "lí", en: "from", es: "de / desde" },
          { zh: "这儿", pinyin: "zhèr", en: "here", es: "aquí" },
          { zh: "远", pinyin: "yuǎn", en: "far", es: "lejos" }
        ]
      },
      {
        speaker: "李小明",
        zh: "不远，走五分钟。",
        pinyin: "Bù yuǎn, zǒu wǔ fēnzhōng.",
        es: "No está lejos, se camina cinco minutos.",
        en: "Not far, it's a five-minute walk.",
        words: [
          { zh: "走", pinyin: "zǒu", en: "walk", es: "caminar" },
          { zh: "分钟", pinyin: "fēnzhōng", en: "minute", es: "minuto" }
        ]
      }
    ],
    grammar: {
      title: "方位词：前面 / 后面 / 离",
      explanationEs: "前面 (qiánmiàn) = delante; 后面 (hòumiàn) = detrás. 离 (lí) se usa para distancia: 离这儿远吗？= ¿está lejos de aquí?",
      explanationEn: "前面 (qiánmiàn) = in front; 后面 (hòumiàn) = behind. 离 (lí) expresses distance: 离这儿远吗？= is it far from here?",
      examples: [
        { zh: "商店在前面。", pinyin: "Shāngdiàn zài qiánmiàn.", es: "La tienda está delante.", en: "The store is ahead." },
        { zh: "银行在后面。", pinyin: "Yínháng zài hòumiàn.", es: "El banco está detrás.", en: "The bank is behind." },
        { zh: "离这儿远吗？", pinyin: "Lí zhèr yuǎn ma?", es: "¿Está lejos de aquí?", en: "Is it far from here?" }
      ]
    },
    vocabulary: [
      { zh: "商店", pinyin: "shāngdiàn", es: "tienda", en: "store" },
      { zh: "前面", pinyin: "qiánmiàn", es: "delante", en: "in front" },
      { zh: "后面", pinyin: "hòumiàn", es: "detrás", en: "behind" },
      { zh: "离", pinyin: "lí", es: "desde / de", en: "from" },
      { zh: "这儿", pinyin: "zhèr", es: "aquí", en: "here" },
      { zh: "远", pinyin: "yuǎn", es: "lejos", en: "far" },
      { zh: "走", pinyin: "zǒu", es: "caminar", en: "walk" },
      { zh: "分钟", pinyin: "fēnzhōng", es: "minuto", en: "minute" }
    ],
    quiz: {
      questionEs: "¿Qué significa 前面 (qiánmiàn)?",
      questionEn: "What does 前面 (qiánmiàn) mean?",
      options: [
        { es: "A. Detrás", en: "A. Behind", correct: false },
        { es: "B. Delante", en: "B. In front", correct: true },
        { es: "C. Lejos", en: "C. Far", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 前面 significa delante.",
      resultCorrectEn: "Correct! 前面 means in front.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_13",
    level: "HSK1",
    day: "CLASE 13",
    titleZh: "打电话",
    titleEs: "Hacer una llamada",
    titleEn: "Making a phone call",
    dialogue: [
      {
        speaker: "安娜",
        zh: "喂，小明，你在哪儿？",
        pinyin: "Wèi, Xiǎomíng, nǐ zài nǎr?",
        es: "¿Diga? Xiaoming, ¿dónde estás?",
        en: "Hello? Xiaoming, where are you?",
        words: [
          { zh: "喂", pinyin: "wèi", en: "hello (phone)", es: "¿diga?" },
          { zh: "在", pinyin: "zài", en: "be at", es: "estar" },
          { zh: "哪儿", pinyin: "nǎr", en: "where", es: "dónde" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我在学校。你呢？",
        pinyin: "Wǒ zài xuéxiào. Nǐ ne?",
        es: "Estoy en la escuela. ¿Y tú?",
        en: "I am at school. And you?",
        words: [
          { zh: "学校", pinyin: "xuéxiào", en: "school", es: "escuela" },
          { zh: "呢", pinyin: "ne", en: "and you?", es: "¿y tú?" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我在家。你下午有时间吗？",
        pinyin: "Wǒ zài jiā. Nǐ xiàwǔ yǒu shíjiān ma?",
        es: "Estoy en casa. ¿Tienes tiempo por la tarde?",
        en: "I am at home. Do you have time in the afternoon?",
        words: [
          { zh: "家", pinyin: "jiā", en: "home", es: "casa" },
          { zh: "下午", pinyin: "xiàwǔ", en: "afternoon", es: "tarde" },
          { zh: "时间", pinyin: "shíjiān", en: "time", es: "tiempo" }
        ]
      },
      {
        speaker: "李小明",
        zh: "有。我们几点见？",
        pinyin: "Yǒu. Wǒmen jǐ diǎn jiàn?",
        es: "Sí. ¿A qué hora nos vemos?",
        en: "Yes. What time shall we meet?",
        words: [
          { zh: "见", pinyin: "jiàn", en: "meet", es: "verse" }
        ]
      },
      {
        speaker: "安娜",
        zh: "下午三点，在学校门口。",
        pinyin: "Xiàwǔ sān diǎn, zài xuéxiào ménkǒu.",
        es: "A las tres de la tarde, en la entrada de la escuela.",
        en: "At three in the afternoon, at the school entrance.",
        words: [
          { zh: "门口", pinyin: "ménkǒu", en: "entrance", es: "entrada" }
        ]
      }
    ],
    grammar: {
      title: "在 + 地点与时间表达",
      explanationEs: "在 (zài) indica lugar: 我在家 = Estoy en casa. 时间 (shíjiān) = tiempo. Para citas se puede decir 几点见？= ¿a qué hora nos vemos?",
      explanationEn: "在 (zài) indicates place: 我在家 = I am at home. 时间 (shíjiān) = time. For appointments, use 几点见？= what time shall we meet?",
      examples: [
        { zh: "我在学校。", pinyin: "Wǒ zài xuéxiào.", es: "Estoy en la escuela.", en: "I am at school." },
        { zh: "你下午有时间吗？", pinyin: "Nǐ xiàwǔ yǒu shíjiān ma?", es: "¿Tienes tiempo por la tarde?", en: "Do you have time in the afternoon?" },
        { zh: "我们三点见。", pinyin: "Wǒmen sān diǎn jiàn.", es: "Nos vemos a las tres.", en: "We meet at three." }
      ]
    },
    vocabulary: [
      { zh: "喂", pinyin: "wèi", es: "¿diga?", en: "hello (phone)" },
      { zh: "家", pinyin: "jiā", es: "casa", en: "home" },
      { zh: "下午", pinyin: "xiàwǔ", es: "tarde", en: "afternoon" },
      { zh: "时间", pinyin: "shíjiān", es: "tiempo", en: "time" },
      { zh: "见", pinyin: "jiàn", es: "verse", en: "meet" },
      { zh: "门口", pinyin: "ménkǒu", es: "entrada", en: "entrance" },
      { zh: "打电话", pinyin: "dǎ diànhuà", es: "llamar por teléfono", en: "make a phone call" }
    ],
    quiz: {
      questionEs: "¿Qué significa 时间 (shíjiān)?",
      questionEn: "What does 时间 (shíjiān) mean?",
      options: [
        { es: "A. Tiempo", en: "A. Time", correct: true },
        { es: "B. Lugar", en: "B. Place", correct: false },
        { es: "C. Teléfono", en: "C. Telephone", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 时间 significa tiempo.",
      resultCorrectEn: "Correct! 时间 means time.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_14",
    level: "HSK1",
    day: "CLASE 14",
    titleZh: "今天星期几",
    titleEs: "¿Qué día es hoy?",
    titleEn: "What day is it today?",
    dialogue: [
      {
        speaker: "安娜",
        zh: "小明，今天星期几？",
        pinyin: "Xiǎomíng, jīntiān xīngqī jǐ?",
        es: "Xiaoming, ¿qué día es hoy?",
        en: "Xiaoming, what day is it today?",
        words: [
          { zh: "今天", pinyin: "jīntiān", en: "today", es: "hoy" },
          { zh: "星期", pinyin: "xīngqī", en: "week", es: "semana" },
          { zh: "几", pinyin: "jǐ", en: "which / how many", es: "qué / cuántos" }
        ]
      },
      {
        speaker: "李小明",
        zh: "今天星期四。",
        pinyin: "Jīntiān xīngqīsì.",
        es: "Hoy es jueves.",
        en: "Today is Thursday.",
        words: [
          { zh: "星期四", pinyin: "xīngqīsì", en: "Thursday", es: "jueves" }
        ]
      },
      {
        speaker: "安娜",
        zh: "明天星期六，你去哪儿？",
        pinyin: "Míngtiān xīngqīliù, nǐ qù nǎr?",
        es: "Mañana es sábado, ¿adónde vas?",
        en: "Tomorrow is Saturday, where are you going?",
        words: [
          { zh: "明天", pinyin: "míngtiān", en: "tomorrow", es: "mañana" },
          { zh: "星期六", pinyin: "xīngqīliù", en: "Saturday", es: "sábado" },
          { zh: "去", pinyin: "qù", en: "go", es: "ir" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我去看电影。你呢？",
        pinyin: "Wǒ qù kàn diànyǐng. Nǐ ne?",
        es: "Voy a ver una película. ¿Y tú?",
        en: "I am going to watch a movie. And you?",
        words: [
          { zh: "看电影", pinyin: "kàn diànyǐng", en: "watch a movie", es: "ver una película" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我去买东西。",
        pinyin: "Wǒ qù mǎi dōngxi.",
        es: "Voy a comprar cosas.",
        en: "I am going shopping.",
        words: [
          { zh: "买东西", pinyin: "mǎi dōngxi", en: "go shopping", es: "comprar cosas" }
        ]
      }
    ],
    grammar: {
      title: "星期表达与“去 + 动词”",
      explanationEs: "星期 (xīngqī) + número forma los días de la semana: 星期一 = lunes. 去 (qù) + verbo indica intención de ir a hacer algo: 我去看电影 = Voy a ver una película.",
      explanationEn: "星期 (xīngqī) + number forms days of the week: 星期一 = Monday. 去 (qù) + verb indicates going to do something: 我去看电影 = I am going to watch a movie.",
      examples: [
        { zh: "今天星期几？", pinyin: "Jīntiān xīngqī jǐ?", es: "¿Qué día es hoy?", en: "What day is it today?" },
        { zh: "明天星期五。", pinyin: "Míngtiān xīngqīwǔ.", es: "Mañana es viernes.", en: "Tomorrow is Friday." },
        { zh: "我去买东西。", pinyin: "Wǒ qù mǎi dōngxi.", es: "Voy a comprar cosas.", en: "I am going shopping." }
      ]
    },
    vocabulary: [
      { zh: "星期", pinyin: "xīngqī", es: "semana", en: "week" },
      { zh: "星期四", pinyin: "xīngqīsì", es: "jueves", en: "Thursday" },
      { zh: "星期六", pinyin: "xīngqīliù", es: "sábado", en: "Saturday" },
      { zh: "看电影", pinyin: "kàn diànyǐng", es: "ver una película", en: "watch a movie" },
      { zh: "买东西", pinyin: "mǎi dōngxi", es: "comprar cosas", en: "go shopping" },
      { zh: "明天", pinyin: "míngtiān", es: "mañana", en: "tomorrow" }
    ],
    quiz: {
      questionEs: "¿Qué significa 星期六 (xīngqīliù)?",
      questionEn: "What does 星期六 (xīngqīliù) mean?",
      options: [
        { es: "A. Viernes", en: "A. Friday", correct: false },
        { es: "B. Sábado", en: "B. Saturday", correct: true },
        { es: "C. Domingo", en: "C. Sunday", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 星期六 significa sábado.",
      resultCorrectEn: "Correct! 星期六 means Saturday.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  },
  {
    id: "hsk1_15",
    level: "HSK1",
    day: "CLASE 15",
    titleZh: "我的爱好",
    titleEs: "Mis aficiones",
    titleEn: "My hobbies",
    dialogue: [
      {
        speaker: "李小明",
        zh: "安娜，你喜欢做什么？",
        pinyin: "Ānnà, nǐ xǐhuan zuò shénme?",
        es: "Anna, ¿qué te gusta hacer?",
        en: "Anna, what do you like to do?",
        words: [
          { zh: "喜欢", pinyin: "xǐhuan", en: "like", es: "gustar" },
          { zh: "做", pinyin: "zuò", en: "do", es: "hacer" },
          { zh: "什么", pinyin: "shénme", en: "what", es: "qué" }
        ]
      },
      {
        speaker: "安娜",
        zh: "我喜欢看书、听音乐。你呢？",
        pinyin: "Wǒ xǐhuan kàn shū, tīng yīnyuè. Nǐ ne?",
        es: "Me gusta leer y escuchar música. ¿Y tú?",
        en: "I like reading and listening to music. And you?",
        words: [
          { zh: "看书", pinyin: "kàn shū", en: "read books", es: "leer" },
          { zh: "听", pinyin: "tīng", en: "listen", es: "escuchar" },
          { zh: "音乐", pinyin: "yīnyuè", en: "music", es: "música" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我喜欢看电影和做运动。",
        pinyin: "Wǒ xǐhuan kàn diànyǐng hé zuò yùndòng.",
        es: "Me gusta ver películas y hacer deporte.",
        en: "I like watching movies and doing sports.",
        words: [
          { zh: "做运动", pinyin: "zuò yùndòng", en: "do sports", es: "hacer deporte" }
        ]
      },
      {
        speaker: "安娜",
        zh: "你喜欢什么运动？",
        pinyin: "Nǐ xǐhuan shénme yùndòng?",
        es: "¿Qué deporte te gusta?",
        en: "What sport do you like?",
        words: [
          { zh: "运动", pinyin: "yùndòng", en: "sport", es: "deporte" }
        ]
      },
      {
        speaker: "李小明",
        zh: "我喜欢打篮球。",
        pinyin: "Wǒ xǐhuan dǎ lánqiú.",
        es: "Me gusta jugar al baloncesto.",
        en: "I like playing basketball.",
        words: [
          { zh: "打篮球", pinyin: "dǎ lánqiú", en: "play basketball", es: "jugar al baloncesto" }
        ]
      }
    ],
    grammar: {
      title: "喜欢 + 动词与爱好表达",
      explanationEs: "喜欢 (xǐhuan) significa 'gustar' y va antes del verbo: 我喜欢看书 = Me gusta leer. Para deportes se usa 打 (dǎ) + deporte: 打篮球 = jugar al baloncesto.",
      explanationEn: "喜欢 (xǐhuan) means 'to like' and comes before the verb: 我喜欢看书 = I like reading. For sports, use 打 (dǎ) + sport: 打篮球 = play basketball.",
      examples: [
        { zh: "我喜欢听音乐。", pinyin: "Wǒ xǐhuan tīng yīnyuè.", es: "Me gusta escuchar música.", en: "I like listening to music." },
        { zh: "你喜欢什么运动？", pinyin: "Nǐ xǐhuan shénme yùndòng?", es: "¿Qué deporte te gusta?", en: "What sport do you like?" },
        { zh: "我喜欢打篮球。", pinyin: "Wǒ xǐhuan dǎ lánqiú.", es: "Me gusta jugar al baloncesto.", en: "I like playing basketball." }
      ]
    },
    vocabulary: [
      { zh: "喜欢", pinyin: "xǐhuan", es: "gustar", en: "like" },
      { zh: "看书", pinyin: "kàn shū", es: "leer", en: "read books" },
      { zh: "听音乐", pinyin: "tīng yīnyuè", es: "escuchar música", en: "listen to music" },
      { zh: "电影", pinyin: "diànyǐng", es: "película", en: "movie" },
      { zh: "做运动", pinyin: "zuò yùndòng", es: "hacer deporte", en: "do sports" },
      { zh: "运动", pinyin: "yùndòng", es: "deporte", en: "sport" },
      { zh: "打篮球", pinyin: "dǎ lánqiú", es: "jugar al baloncesto", en: "play basketball" }
    ],
    quiz: {
      questionEs: "¿Qué significa 喜欢 (xǐhuan)?",
      questionEn: "What does 喜欢 (xǐhuan) mean?",
      options: [
        { es: "A. Gustar", en: "A. To like", correct: true },
        { es: "B. Hacer", en: "B. To do", correct: false },
        { es: "C. Escuchar", en: "C. To listen", correct: false }
      ],
      resultCorrectEs: "¡Correcto! 喜欢 significa gustar.",
      resultCorrectEn: "Correct! 喜欢 means to like.",
      resultWrongEs: "Inténtalo de nuevo.",
      resultWrongEn: "Try again."
    }
  }
];
