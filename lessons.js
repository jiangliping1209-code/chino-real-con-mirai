<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>CHINO REAL CON MIRAI - Aprende Chino de Verdad</title>
    <style>
        :root {
            --dark-green: #1e3a2f;
            --cream: #f9f6f0;
            --gold: #c8a96e;
            --text-dark: #2c2c2c;
            --white: #ffffff;
        }

        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
        }

        body {
            background-color: var(--cream);
            color: var(--text-dark);
            line-height: 1.6;
        }

        /* Header */
        header {
            background-color: var(--dark-green);
            color: var(--cream);
            padding: 1rem 5%;
            display: flex;
            justify-content: space-between;
            align-items: center;
            position: sticky;
            top: 0;
            z-index: 1000;
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }

        .logo {
            font-size: 1.5rem;
            font-weight: bold;
            letter-spacing: 1px;
            color: var(--gold);
        }

        nav ul {
            display: flex;
            list-style: none;
            gap: 1.5rem;
        }

        nav a {
            color: var(--cream);
            text-decoration: none;
            font-size: 0.95rem;
            transition: color 0.3s;
        }

        nav a:hover {
            color: var(--gold);
        }

        .lang-switch {
            background: transparent;
            border: 1px solid var(--gold);
            color: var(--gold);
            padding: 0.4rem 0.8rem;
            border-radius: 20px;
            cursor: pointer;
            font-size: 0.85rem;
            transition: all 0.3s;
        }

        .lang-switch:hover {
            background: var(--gold);
            color: var(--dark-green);
        }

        /* Hero */
        .hero {
            background: linear-gradient(135deg, var(--dark-green) 0%, #2a5243 100%);
            color: var(--cream);
            text-align: center;
            padding: 4rem 5%;
        }

        .hero h1 {
            font-size: 2.5rem;
            margin-bottom: 1rem;
            color: var(--gold);
        }

        .hero p {
            font-size: 1.1rem;
            max-width: 600px;
            margin: 0 auto 2rem;
            opacity: 0.9;
        }

        .btn-primary {
            background-color: var(--gold);
            color: var(--dark-green);
            padding: 0.8rem 2rem;
            border: none;
            border-radius: 30px;
            font-size: 1rem;
            font-weight: bold;
            cursor: pointer;
            transition: transform 0.2s, background 0.3s;
        }

        .btn-primary:hover {
            transform: translateY(-2px);
            background-color: #d4b87a;
        }

        /* Levels Section */
        .levels-section {
            padding: 3rem 5%;
            text-align: center;
        }

        .section-title {
            font-size: 1.8rem;
            color: var(--dark-green);
            margin-bottom: 2rem;
            position: relative;
            display: inline-block;
        }

        .section-title::after {
            content: '';
            display: block;
            width: 60px;
            height: 3px;
            background: var(--gold);
            margin: 0.5rem auto 0;
        }

        .levels-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
            gap: 1rem;
            max-width: 1000px;
            margin: 0 auto;
        }

        .level-card {
            background: var(--white);
            padding: 1.5rem 1rem;
            border-radius: 12px;
            box-shadow: 0 4px 6px rgba(0,0,0,0.05);
            border-bottom: 4px solid var(--dark-green);
            cursor: pointer;
            transition: transform 0.3s, box-shadow 0.3s;
        }

        .level-card:hover {
            transform: translateY(-5px);
            box-shadow: 0 8px 15px rgba(0,0,0,0.1);
            border-bottom-color: var(--gold);
        }

        .level-card h3 {
            color: var(--dark-green);
            font-size: 1.4rem;
            margin-bottom: 0.5rem;
        }

        .level-card p {
            font-size: 0.85rem;
            color: #666;
        }

        /* Daily Lesson */
        .daily-lesson {
            background: var(--white);
            margin: 2rem 5%;
            padding: 2rem;
            border-radius: 16px;
            box-shadow: 0 6px 20px rgba(0,0,0,0.06);
        }

        .lesson-header {
            display: flex;
            justify-content: space-between;
            align-items: center;
            border-bottom: 1px solid #eee;
            padding-bottom: 1rem;
            margin-bottom: 1.5rem;
        }

        .lesson-header h2 {
            color: var(--dark-green);
        }

        .lesson-content {
            display: grid;
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
        }

        @media (max-width: 768px) {
            .lesson-content {
                grid-template-columns: 1fr;
            }
            nav ul {
                display: none;
            }
            .hero h1 {
                font-size: 1.8rem;
            }
        }

        .text-block {
            font-size: 1.2rem;
            line-height: 2;
        }

        .clickable-word {
            cursor: pointer;
            padding: 0.1rem 0.3rem;
            border-radius: 4px;
            transition: background 0.2s;
        }

        .clickable-word:hover {
            background-color: var(--cream);
            color: var(--dark-green);
        }

        .pinyin {
            color: #888;
            font-size: 0.9rem;
            display: block;
        }

        .audio-btn {
            display: inline-flex;
            align-items: center;
            gap: 0.5rem;
            background: var(--cream);
            border: 1px solid var(--dark-green);
            color: var(--dark-green);
            padding: 0.5rem 1rem;
            border-radius: 20px;
            cursor: pointer;
            margin-top: 1rem;
            font-size: 0.9rem;
            transition: all 0.3s;
        }

        .audio-btn:hover {
            background: var(--dark-green);
            color: var(--white);
        }

        .explanation-box {
            background: var(--cream);
            padding: 1.5rem;
            border-radius: 12px;
        }

        .explanation-box h4 {
            color: var(--dark-green);
            margin-bottom: 1rem;
            border-left: 4px solid var(--gold);
            padding-left: 0.5rem;
        }

        .vocab-list {
            list-style: none;
        }

        .vocab-list li {
            padding: 0.5rem 0;
            border-bottom: 1px dashed #ddd;
            display: flex;
            justify-content: space-between;
        }

        .vocab-list li:last-child {
            border-bottom: none;
        }

        /* Footer */
        footer {
            background: var(--dark-green);
            color: var(--cream);
            text-align: center;
            padding: 2rem 5%;
            margin-top: 3rem;
        }

        footer p {
            opacity: 0.8;
            font-size: 0.9rem;
        }
    </style>
</head>
<body>

    <!-- Header -->
    <header>
        <div class="logo">CHINO REAL CON MIRAI</div>
        <nav>
            <ul>
                <li><a href="#levels">Niveles</a></li>
                <li><a href="#lesson">Lección Diaria</a></li>
                <li><a href="#vocab">Vocabulario</a></li>
            </ul>
        </nav>
        <button class="lang-switch" onclick="toggleLanguage()">ES / EN</button>
    </header>

    <!-- Hero -->
    <section class="hero">
        <h1 id="hero-title">Aprende Chino de Verdad</h1>
        <p id="hero-subtitle">De A1 a C2. Un paso a paso elegante y práctico. Diseñado para hispanohablantes.</p>
        <button class="btn-primary" onclick="document.getElementById('lesson').scrollIntoView({behavior:'smooth'})" id="cta-btn">Empezar Lección Diaria</button>
    </section>

    <!-- Levels -->
    <section class="levels-section" id="levels">
        <h2 class="section-title" id="levels-title">Niveles de Chino</h2>
        <div class="levels-grid">
            <div class="level-card" onclick="selectLevel('A1')"><h3>A1</h3><p>Principiante</p></div>
            <div class="level-card" onclick="selectLevel('A2')"><h3>A2</h3><p>Básico</p></div>
            <div class="level-card" onclick="selectLevel('B1')"><h3>B1</h3><p>Intermedio</p></div>
            <div class="level-card" onclick="selectLevel('B2')"><h3>B2</h3><p>Intermedio Alto</p></div>
            <div class="level-card" onclick="selectLevel('C1')"><h3>C1</h3><p>Avanzado</p></div>
            <div class="level-card" onclick="selectLevel('C2')"><h3>C2</h3><p>Maestría</p></div>
        </div>
    </section>

    <!-- Daily Lesson -->
    <section class="daily-lesson" id="lesson">
        <div class="lesson-header">
            <h2 id="lesson-title">📖 Lección Diaria: Saludos</h2>
            <span style="color: var(--gold); font-weight: bold;">A1</span>
        </div>
        <div class="lesson-content">
            <!-- Text & Pinyin -->
            <div>
                <div class="text-block" id="lesson-text">
                    <span class="clickable-word" onclick="showWord('你好', 'nǐ hǎo', 'Hola', 'Hello')">你好</span>，
                    <span class="clickable-word" onclick="showWord('世界', 'shì jiè', 'Mundo', 'World')">世界</span>！
                    <br>
                    <span class="pinyin">nǐ hǎo, shì jiè!</span>
                    <br><br>
                    <span class="clickable-word" onclick="showWord('今天', 'jīn tiān', 'Hoy', 'Today')">今天</span>
                    <span class="clickable-word" onclick="showWord('天气', 'tiān qì', 'Tiempo/Clima', 'Weather')">天气</span>
                    <span class="clickable-word" onclick="showWord('很好', 'hěn hǎo', 'Muy bien', 'Very good')">很好</span>。
                    <br>
                    <span class="pinyin">jīn tiān tiān qì hěn hǎo.</span>
                </div>
                <button class="audio-btn" onclick="playAudio()">🔊 Escuchar (听)</button>
            </div>

            <!-- Explanation & Vocab -->
            <div class="explanation-box" id="vocab">
                <h4 id="word-info-title">Haz clic en una palabra</h4>
                <p id="word-info-detail" style="color: #666; margin-bottom: 1.5rem;">Toca cualquier palabra china para ver su significado en español, inglés y pinyin.</p>

                <h4>Vocabulario Clave</h4>
                <ul class="vocab-list">
                    <li><strong>你好 (nǐ hǎo)</strong> <span>Hola / Hello</span></li>
                    <li><strong>世界 (shì jiè)</strong> <span>Mundo / World</span></li>
                    <li><strong>今天 (jīn tiān)</strong> <span>Hoy / Today</span></li>
                    <li><strong>天气 (tiān qì)</strong> <span>Clima / Weather</span></li>
                    <li><strong>很好 (hěn hǎo)</strong> <span>Muy bien / Very good</span></li>
                </ul>
            </div>
        </div>
    </section>

    <!-- Footer -->
    <footer>
        <p>&copy; 2024 CHINO REAL CON MIRAI. Todos los derechos reservados.</p>
    </footer>

    <script>
        // Language toggle
        let currentLang = 'es';
        function toggleLanguage() {
            currentLang = currentLang === 'es' ? 'en' : 'es';
            const elements = {
                'hero-title': { es: 'Aprende Chino de Verdad', en: 'Learn Real Chinese' },
                'hero-subtitle': { es: 'De A1 a C2. Un paso a paso elegante y práctico. Diseñado para hispanohablantes.', en: 'From A1 to C2. An elegant and practical step-by-step. Designed for Spanish speakers.' },
                'cta-btn': { es: 'Empezar Lección Diaria', en: 'Start Daily Lesson' },
                'levels-title': { es: 'Niveles de Chino', en: 'Chinese Levels' },
                'lesson-title': { es: '📖 Lección Diaria: Saludos', en: '📖 Daily Lesson: Greetings' },
                'word-info-title': { es: 'Haz clic en una palabra', en: 'Click on a word' },
                'word-info-detail': { es: 'Toca cualquier palabra china para ver su significado en español, inglés y pinyin.', en: 'Tap any Chinese word to see its meaning in Spanish, English, and pinyin.' }
            };
            for (const id in elements) {
                document.getElementById(id).innerText = elements[id][currentLang];
            }
        }

        // Word click explanation
        function showWord(hanzi, pinyin, es, en) {
            document.getElementById('word-info-title').innerText = `${hanzi} (${pinyin})`;
            document.getElementById('word-info-detail').innerHTML = `<strong>Español:</strong> ${es}<br><strong>English:</strong> ${en}`;
        }

        // Audio placeholder
        function playAudio() {
            alert('🔊 Funcionalidad de audio en desarrollo. Aquí se reproducirá la pronunciación.');
        }

        // Level selection
        function selectLevel(level) {
            alert(`Has seleccionado el nivel ${level}. Próximamente más lecciones.`);
        }
    </script>
</body>
</html>
