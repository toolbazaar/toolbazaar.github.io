const SITES = {
  'ChatGPT': 'chatgpt.com/',
  'Claude': 'claude.ai/',
  'Gemini': 'gemini.google.com/',
  'Perplexity': 'www.perplexity.ai/',
  'GitHub Copilot': 'github.com/features/copilot',
  'Cursor': 'www.cursor.com/',
  'Codeium': 'codeium.com/',
  'Tabnine': 'www.tabnine.com/',
  'Midjourney': 'www.midjourney.com/',
  'DALL·E 3': 'openai.com/index/dall-e-3/',
  'Stable Diffusion': 'stability.ai/',
  'Canva AI': 'www.canva.com/ai-image-generator/',
  'Runway': 'runwayml.com/',
  'Pika': 'pika.art/',
  'HeyGen': 'www.heygen.com/',
  'Synthesia': 'www.synthesia.io/',
  'Notion AI': 'www.notion.so/product/ai',
  'Otter.ai': 'otter.ai/',
  'Zapier AI': 'zapier.com/ai',
  'Jasper': 'www.jasper.ai/',
  'Copy.ai': 'www.copy.ai/',
  'Writesonic': 'writesonic.com/',
  'Frase': 'www.frase.io/',
  'HubSpot AI': 'www.hubspot.com/products/artificial-intelligence',
  'Intercom Fin': 'www.intercom.com/fin',
  'Zendesk AI': 'www.zendesk.com/ai/',
  'Elicit': 'elicit.com/',
  'Consensus': 'consensus.app/',
  'NotebookLM': 'notebooklm.google.com/',
  'Semantic Scholar': 'www.semanticscholar.org/',
  'Suno': 'suno.com/',
  'Udio': 'www.udio.com/',
  'AIVA': 'www.aiva.ai/',
  'Soundraw': 'soundraw.io/',
  'Rytr': 'rytr.me/',
  'QuillBot': 'quillbot.com/',
  'Wordtune': 'www.wordtune.com/',
  'Adobe Firefly': 'www.adobe.com/products/firefly.html',
  'Leonardo AI': 'leonardo.ai/',
  'Ideogram': 'ideogram.ai/',
  'Playground AI': 'playground.com/',
  'Descript': 'www.descript.com/',
  'Veed': 'www.veed.io/',
  'OpusClip': 'www.opus.pro/',
  'Captions': 'www.captions.ai/',
  'ElevenLabs': 'elevenlabs.io/',
  'Murf': 'murf.ai/',
  'Krisp': 'krisp.ai/',
  'Fireflies.ai': 'fireflies.ai/',
  'ClickUp AI': 'clickup.com/ai',
  'Asana AI': 'asana.com/ai',
  'Trello AI': 'www.atlassian.com/software/trello',
  'Slack AI': 'slack.com/features/ai',
  'Monday AI': 'monday.com/lang/en/ai',
  'Todoist AI': 'todoist.com/ai',
  'Evernote AI': 'evernote.com/features/ai',
  'Deep Dream Generator': 'deepdreamgenerator.com/',
  'Photoroom': 'www.photoroom.com/',
  'PhotoRoom': 'www.photoroom.com/',
  'Remove.bg': 'www.remove.bg/',
  'NightCafe': 'creator.nightcafe.studio/',
  'Tinywow': 'tinywow.com/',
  'Poe': 'poe.com/',
  'GrammarlyGO': 'www.grammarly.com/',
  'NovelAI': 'novelai.net/',
  'Sudowrite': 'www.sudowrite.com/',
  'Airtable AI': 'www.airtable.com/platform/ai',
  'Miro AI': 'miro.com/ai/',
  'Loom AI': 'www.loom.com/ai',
  'Motion': 'www.usemotion.com/',
  'Anyword': 'anyword.com/',
  'Persado': 'www.persado.com/',
  'Outranking': 'www.outranking.io/',
  'GrowthBar': 'www.growthbarseo.com/',
  'Semrush Copilot': 'www.semrush.com/copilot/',
  'Outreach AI': 'www.outreach.io/',
  'Google Bard': 'gemini.google.com/',
  'Microsoft Copilot': 'copilot.microsoft.com/',
  'Bing AI': 'www.bing.com/chat',
  'AlphaCode': 'deepmind.google/technologies/alphacode/',
  'Replit AI': 'replit.com/ai',
  'Google Colab AI': 'colab.research.google.com/',
  'OpenHands': 'github.com/All-Hands-AI/OpenHands',
  'Aider': 'aider.chat/',
  'Continue': 'www.continue.dev/',
  'Cline': 'cline.bot/',
  'CodeRabbit': 'www.coderabbit.ai/',
  'Blackbox AI': 'www.blackbox.ai/',
  'Debuild': 'debuild.app/',
  'Amazon CodeWhisperer': 'aws.amazon.com/q/developer/',
  'Sourcegraph Cody': 'sourcegraph.com/cody',
  'Cohere Coral': 'cohere.com/',
  'Hugging Face Spaces': 'huggingface.co/spaces',
  'DeepSeek': 'chat.deepseek.com/',
  'Mistral Le Chat': 'chat.mistral.ai/',
  'LlamaIndex': 'www.llamaindex.ai/',
  'Khanmigo': 'www.khanmigo.ai/',
  'Poised': 'www.poised.com/',
  'Writer.com': 'writer.com/',
  'Narrativa': 'www.narrativa.com/',
  'Shortwave': 'www.shortwave.com/',
  'Flowrite': 'www.flowrite.com/',
  'HyperWrite': 'www.hyperwriteai.com/',
  'TextCortex': 'textcortex.com/',
  'Lexica': 'lexica.art/',
  'Dream by WOMBO': 'dream.ai/',
  'Fotor': 'www.fotor.com/features/ai/',
  'Pixelcut': 'www.pixelcut.ai/',
  'Picsart AI': 'picsart.com/ai-image-generator/',
  'Looka': 'looka.com/',
  'Logo AI': 'www.logoai.com/',
  'Brandmark': 'brandmark.io/',
  'Tome AI': 'tome.app/',
  'Gamma AI': 'gamma.app/',
  'Beautiful.ai': 'www.beautiful.ai/',
  'Prezi AI': 'prezi.com/features/ai/',
  'Mango AI': 'mangoanimate.com/',
  'Canva Magic Studio': 'www.canva.com/magic/',
  'CapCut AI': 'www.capcut.com/',
  'Magisto': 'www.magisto.com/'
};

const CATS = ['all', 'writing', 'code', 'design', 'video', 'research', 'music', 'marketing', 'sales', 'productivity'];

const LANGS = {
  az: {
    title: 'ToolBazaar | 128 AI Alət Kataloqu', navCatalog: 'Kataloq', navCourses: 'İngilis dili kursları', navExtra: 'Əlavə alətlər', navFeatures: 'Xüsusiyyətlər', navContact: 'Əlaqə',
    ctaTopCatalog: '128 alətə bax', eyebrow: 'AI alətlərin düzgün seçimi', heroTitle: '128 AI alət kataloqu.',
    heroDesc: 'Alətləri kateqoriyalara görə seçin, 35 əlavə alətə baxın, İngilis dili kurslarını incələyin və yurdkredit@gmail.com ilə əlaqə saxlayın.',
    ctaCatalog: '128 alətə bax', ctaCourses: 'İngilis dili kursları', ctaEmail: 'yurdkredit@gmail.com',
    statTools: 'AI alət', statExtra: 'Əlavə', statCourses: 'Kurs', searchHint: 'Kateqoriya üzrə AI alətlər',
    miniDesc1: 'Vizual konseptlər üçün AI.', miniDesc2: 'Kod komandaları üçün köməkçi.', miniDesc3: 'Mənbə əsaslı axtarış.', miniDesc4: 'Yazı və analiz köməkçisi.',
    catalogHeading: '128 AI alət kataloqu', summarySuffix: 'alət', coursesHeading: 'İngilis dili kursları', coursesSub: 'Başlanğıc, orta və biznes səviyyələri.',
    lvl1: 'Başlanğıc', lvl2: 'Orta', lvl3: 'Biznes', courseDesc1: 'Əsas danışıq, gündəlik ifadələr və qrammatika.', courseDesc2: 'Dinləmə, oxu, yazı və ünsiyyət bacarıqları.', courseDesc3: 'İş görüşləri, e-poçt və biznes ünsiyyəti.',
    monthWord: 'ay', enrollText: 'Qeydiyyat və məlumat', extraHeading: '35 əlavə AI alət', extraSub: 'Additional tools siyahısı.',
    featuresHeading: 'Xüsusiyyətlər', featuresSub: 'Rahat seçim və sürətli keçid.', feat1Title: 'Kateqoriya filtrləri', feat1Desc: 'Bütün əsas kateqoriyalar üzrə seçim.',
    feat2Title: 'Orijinal linklər', feat2Desc: 'Hər alətin rəsmi saytına keçid.', feat3Title: '6 dil və kurslar', feat3Desc: 'AZ, RU, EN, ES, ZH, TR dilləri və kurslar.',
    contactTitle: 'Əlaqə və əməkdaşlıq', contactDesc: 'Suallar və təkliflər üçün yurdkredit@gmail.com ünvanına yazın.', footHome: 'Ana səhifə', footCourses: 'Kurslar',
    toolDesc: 'AI alətinin tədqiqi və uyğun iş rejimi.', extraToolDesc: 'Əlavə AI alətinin istifadəsi.', prices: ['Freemium', 'Abunə', 'Açıq'],
    labels: { all: 'Hamısı', writing: 'Yazı', code: 'Kod', design: 'Dizayn', video: 'Video', research: 'Araşdırma', music: 'Musiqi', marketing: 'Marketinq', sales: 'Satış', productivity: 'Produktivlik' }
  },
  ru: {
    title: 'ToolBazaar | Каталог 128 ИИ-инструментов', navCatalog: 'Каталог', navCourses: 'Курсы английского', navExtra: 'Доп. инструменты', navFeatures: 'Возможности', navContact: 'Контакты',
    ctaTopCatalog: '128 инструментов', eyebrow: 'Выбор ИИ-инструментов', heroTitle: 'Каталог 128 ИИ-инструментов.',
    heroDesc: 'Фильтруйте ИИ по категориям, смотрите 35 доп. сервисов, курсы английского и пишите на yurdkredit@gmail.com.',
    ctaCatalog: '128 инструментов', ctaCourses: 'Курсы английского', ctaEmail: 'yurdkredit@gmail.com',
    statTools: 'Инструментов', statExtra: 'Доп.', statCourses: 'Курса', searchHint: 'ИИ по категориям',
    miniDesc1: 'ИИ для визуальных концепций.', miniDesc2: 'Помощник для кода.', miniDesc3: 'Поиск с источниками.', miniDesc4: 'Тексты, идеи и анализ.',
    catalogHeading: 'Каталог 128 ИИ-инструментов', summarySuffix: 'шт.', coursesHeading: 'Курсы английского языка', coursesSub: 'Начальный, средний и бизнес-уровень.',
    lvl1: 'Начальный', lvl2: 'Средний', lvl3: 'Бизнес', courseDesc1: 'Базовая речь, фразы и грамматика.', courseDesc2: 'Аудирование, чтение, письмо и речь.', courseDesc3: 'Встречи, письма и деловой английский.',
    monthWord: 'мес.', enrollText: 'Запись и детали', extraHeading: '35 дополнительных ИИ-инструментов', extraSub: 'Список дополнительных инструментов.',
    featuresHeading: 'Возможности', featuresSub: 'Удобный подбор и ссылки.', feat1Title: 'Фильтры категорий', feat1Desc: 'Быстрый фильтр по категориям.',
    feat2Title: 'Официальные ссылки', feat2Desc: 'Переход на сайт каждого сервиса.', feat3Title: '6 языков и курсы', feat3Desc: '6 языков интерфейса и курсы.',
    contactTitle: 'Контакты и сотрудничество', contactDesc: 'Пишите на yurdkredit@gmail.com по вопросам и курсам.', footHome: 'Главная', footCourses: 'Курсы',
    toolDesc: 'Обзор и сценарии работы ИИ.', extraToolDesc: 'Дополнительный ИИ-инструмент.', prices: ['Freemium', 'Подписка', 'Открытый'],
    labels: { all: 'Все', writing: 'Тексты', code: 'Код', design: 'Дизайн', video: 'Видео', research: 'Исследования', music: 'Музыка', marketing: 'Маркетинг', sales: 'Продажи', productivity: 'Продуктивность' }
  },
  en: {
    title: 'ToolBazaar | 128 AI Tools Directory', navCatalog: 'Catalog', navCourses: 'English Courses', navExtra: 'Additional Tools', navFeatures: 'Features', navContact: 'Contact',
    ctaTopCatalog: '128 AI tools', eyebrow: 'Smart AI tool selection', heroTitle: '128 AI tools directory.',
    heroDesc: 'Filter AI tools by category, explore 35 extra tools, view English courses, and email yurdkredit@gmail.com.',
    ctaCatalog: '128 AI tools', ctaCourses: 'English courses', ctaEmail: 'yurdkredit@gmail.com',
    statTools: 'AI tools', statExtra: 'Extra', statCourses: 'Courses', searchHint: 'AI tools by category',
    miniDesc1: 'AI for visual concepts.', miniDesc2: 'Fast coding helper.', miniDesc3: 'Source-backed search.', miniDesc4: 'Writing and analysis helper.',
    catalogHeading: '128 AI tools directory', summarySuffix: 'tools', coursesHeading: 'English courses', coursesSub: 'Beginner, intermediate, and business levels.',
    lvl1: 'Beginner', lvl2: 'Intermediate', lvl3: 'Business', courseDesc1: 'Core speaking, daily phrases, and grammar.', courseDesc2: 'Listening, reading, writing, and speaking.', courseDesc3: 'Meetings, emails, and business English.',
    monthWord: 'mo', enrollText: 'Enroll & details', extraHeading: '35 additional AI tools', extraSub: 'Extra tools list.',
    featuresHeading: 'Features', featuresSub: 'Fast filtering and direct links.', feat1Title: 'Category filters', feat1Desc: 'Filter across all categories.',
    feat2Title: 'Official links', feat2Desc: 'Direct links to official sites.', feat3Title: '6 languages & courses', feat3Desc: '6 languages plus English courses.',
    contactTitle: 'Contact & partnerships', contactDesc: 'Email yurdkredit@gmail.com for inquiries and courses.', footHome: 'Home', footCourses: 'Courses',
    toolDesc: 'AI tool overview and workflow fit.', extraToolDesc: 'Additional AI tool for tasks.', prices: ['Freemium', 'Subscription', 'Open'],
    labels: { all: 'All', writing: 'Writing', code: 'Code', design: 'Design', video: 'Video', research: 'Research', music: 'Music', marketing: 'Marketing', sales: 'Sales', productivity: 'Productivity' }
  },
  es: {
    title: 'ToolBazaar | Directorio de 128 herramientas IA', navCatalog: 'Catálogo', navCourses: 'Cursos de inglés', navExtra: 'Herramientas extra', navFeatures: 'Funciones', navContact: 'Contacto',
    ctaTopCatalog: '128 herramientas', eyebrow: 'Selección de herramientas IA', heroTitle: 'Directorio de 128 herramientas IA.',
    heroDesc: 'Filtra herramientas IA por categoría, mira 35 extras, cursos de inglés y escribe a yurdkredit@gmail.com.',
    ctaCatalog: '128 herramientas', ctaCourses: 'Cursos de inglés', ctaEmail: 'yurdkredit@gmail.com',
    statTools: 'Herramientas', statExtra: 'Extra', statCourses: 'Cursos', searchHint: 'IA por categoría',
    miniDesc1: 'IA para conceptos visuales.', miniDesc2: 'Asistente rápido de código.', miniDesc3: 'Búsqueda con fuentes.', miniDesc4: 'Redacción y análisis.',
    catalogHeading: 'Directorio de 128 herramientas IA', summarySuffix: 'herr.', coursesHeading: 'Cursos de inglés', coursesSub: 'Niveles básico, intermedio y de negocios.',
    lvl1: 'Básico', lvl2: 'Intermedio', lvl3: 'Negocios', courseDesc1: 'Conversación básica, frases y gramática.', courseDesc2: 'Escucha, lectura, escritura y habla.', courseDesc3: 'Reuniones, correos e inglés profesional.',
    monthWord: 'mes', enrollText: 'Inscripción y detalles', extraHeading: '35 herramientas IA adicionales', extraSub: 'Lista de herramientas extra.',
    featuresHeading: 'Funciones', featuresSub: 'Filtros y enlaces oficiales.', feat1Title: 'Filtros por categoría', feat1Desc: 'Filtra por categoría fácilmente.',
    feat2Title: 'Enlaces oficiales', feat2Desc: 'Acceso directo a cada sitio.', feat3Title: '6 idiomas y cursos', feat3Desc: '6 idiomas y cursos de inglés.',
    contactTitle: 'Contacto y colaboración', contactDesc: 'Escribe a yurdkredit@gmail.com para consultas y cursos.', footHome: 'Inicio', footCourses: 'Cursos',
    toolDesc: 'Revisión y flujo de trabajo IA.', extraToolDesc: 'Herramienta IA adicional.', prices: ['Freemium', 'Suscripción', 'Abierto'],
    labels: { all: 'Todo', writing: 'Redacción', code: 'Código', design: 'Diseño', video: 'Video', research: 'Investigación', music: 'Música', marketing: 'Marketing', sales: 'Ventas', productivity: 'Productividad' }
  },
  zh: {
    title: 'ToolBazaar | 128 款 AI 工具目录', navCatalog: '目录', navCourses: '英语课程', navExtra: '更多工具', navFeatures: '特点', navContact: '联系我们',
    ctaTopCatalog: '128 款工具', eyebrow: '精选 AI 工具', heroTitle: '128 款 AI 工具目录。',
    heroDesc: '按类别筛选 AI 工具，浏览 35 款额外工具与英语课程，并联系 yurdkredit@gmail.com。',
    ctaCatalog: '128 款工具', ctaCourses: '英语课程', ctaEmail: 'yurdkredit@gmail.com',
    statTools: 'AI 工具', statExtra: '额外', statCourses: '课程', searchHint: '按类别查找 AI',
    miniDesc1: '视觉创意 AI。', miniDesc2: '高效编程助手。', miniDesc3: '基于来源的搜索。', miniDesc4: '写作与分析助手。',
    catalogHeading: '128 款 AI 工具目录', summarySuffix: '款', coursesHeading: '英语课程', coursesSub: '初级、中级和商务阶段。',
    lvl1: '初级', lvl2: '中级', lvl3: '商务', courseDesc1: '基础口语、日常表达和语法。', courseDesc2: '听力、阅读、写作与交流。', courseDesc3: '商务会议、邮件与职场英语。',
    monthWord: '月', enrollText: '咨询与报名', extraHeading: '35 款额外 AI 工具', extraSub: '补充工具列表。',
    featuresHeading: '特点', featuresSub: '分类筛选与官方链接。', feat1Title: '分类筛选', feat1Desc: '按类别快速筛选。',
    feat2Title: '官方网站链接', feat2Desc: '点击直达官方网站。', feat3Title: '6 种语言与课程', feat3Desc: '支持 6 种语言及英语课程。',
    contactTitle: '联系与合作', contactDesc: '欢迎发送邮件至 yurdkredit@gmail.com 咨询合作与课程。', footHome: '首页', footCourses: '课程',
    toolDesc: 'AI 工具介绍与适用场景。', extraToolDesc: '同类任务的补充 AI 工具。', prices: ['免费增值', '订阅制', '开放'],
    labels: { all: '全部', writing: '写作', code: '编程', design: '设计', video: '视频', research: '研究', music: '音乐', marketing: '营销', sales: '销售', productivity: '效率' }
  },
  tr: {
    title: 'ToolBazaar | 128 AI Araç Kataloğu', navCatalog: 'Katalog', navCourses: 'İngilizce kursları', navExtra: 'Ek araçlar', navFeatures: 'Özellikler', navContact: 'İletişim',
    ctaTopCatalog: '128 AI araç', eyebrow: 'Doğru AI araç seçimi', heroTitle: '128 AI araç kataloğu.',
    heroDesc: 'Araçları kategorilere göre filtreleyin, 35 ek araca ve İngilizce kurslarına bakın, yurdkredit@gmail.com ile iletişime geçin.',
    ctaCatalog: '128 AI araç', ctaCourses: 'İngilizce kursları', ctaEmail: 'yurdkredit@gmail.com',
    statTools: 'AI araç', statExtra: 'Ek', statCourses: 'Kurs', searchHint: 'Kategoriye göre AI',
    miniDesc1: 'Görsel konseptler için AI.', miniDesc2: 'Kod ekipleri için asistan.', miniDesc3: 'Kaynaklı arama.', miniDesc4: 'Yazı ve analiz asistanı.',
    catalogHeading: '128 AI araç kataloğu', summarySuffix: 'araç', coursesHeading: 'İngilizce kursları', coursesSub: 'Başlangıç, orta ve iş seviyeleri.',
    lvl1: 'Başlangıç', lvl2: 'Orta', lvl3: 'İş İngilizcesi', courseDesc1: 'Temel konuşma, ifadeler ve gramer.', courseDesc2: 'Dinleme, okuma, yazma ve iletişim.', courseDesc3: 'Toplantılar, e-postalar ve iş dili.',
    monthWord: 'ay', enrollText: 'Kayıt ve bilgi', extraHeading: '35 ek AI araç', extraSub: 'Ek araç listesi.',
    featuresHeading: 'Özellikler', featuresSub: 'Hızlı filtre ve resmi linkler.', feat1Title: 'Kategori filtreleri', feat1Desc: 'Kategorilere göre filtreleyin.',
    feat2Title: 'Resmi bağlantılar', feat2Desc: 'Resmi siteye doğrudan geçiş.', feat3Title: '6 dil ve kurslar', feat3Desc: '6 dil ve İngilizce kursları.',
    contactTitle: 'İletişim ve iş birliği', contactDesc: 'Sorular ve kurslar için yurdkredit@gmail.com adresine yazın.', footHome: 'Ana sayfa', footCourses: 'Kurslar',
    toolDesc: 'AI aracı inceleme ve kullanım.', extraToolDesc: 'Benzer görevler için ek araç.', prices: ['Freemium', 'Abonelik', 'Açık'],
    labels: { all: 'Tümü', writing: 'Yazı', code: 'Kod', design: 'Tasarım', video: 'Video', research: 'Araştırma', music: 'Müzik', marketing: 'Pazarlama', sales: 'Satış', productivity: 'Üretkenlik' }
  }
};

const MAIN_NAMES = [
  'ChatGPT','Claude','Gemini','Perplexity','GitHub Copilot','Cursor','Codeium','Tabnine','Midjourney','DALL·E 3','Stable Diffusion','Canva AI','Runway','Pika','HeyGen','Synthesia','Notion AI','Otter.ai','Zapier AI','Jasper','Copy.ai','Writesonic','Frase','HubSpot AI','Intercom Fin','Zendesk AI','Elicit','Consensus','NotebookLM','Semantic Scholar','Suno','Udio','AIVA','Soundraw','Rytr','QuillBot','Wordtune','Adobe Firefly','Leonardo AI','Ideogram','Playground AI','Descript','Veed','OpusClip','Captions','ElevenLabs','Murf','Krisp','Fireflies.ai','ClickUp AI','Asana AI','Trello AI','Slack AI','Monday AI','Todoist AI','Evernote AI','Deep Dream Generator','Photoroom','Remove.bg','NightCafe','Tinywow','Poe','GrammarlyGO','NovelAI','Sudowrite','Airtable AI','Miro AI','Loom AI','Motion','Anyword','Persado','Outranking','GrowthBar','Semrush Copilot','Outreach AI','Google Bard','Microsoft Copilot','Bing AI','AlphaCode','Replit AI','Google Colab AI','OpenHands','Aider','Continue','Cline','CodeRabbit','Blackbox AI','Debuild','Amazon CodeWhisperer','Sourcegraph Cody','Cohere Coral','Hugging Face Spaces','DeepSeek','Mistral Le Chat','LlamaIndex','Khanmigo','Poised','Writer.com','Narrativa','Shortwave','Flowrite','HyperWrite','TextCortex','Writesonic','Lexica','Dream by WOMBO','Fotor','Pixelcut','Picsart AI','PhotoRoom','Looka','Logo AI','Brandmark','Tome AI','Gamma AI','Beautiful.ai','Prezi AI','Mango AI','Canva Magic Studio','CapCut AI','Magisto'
];

const EXTRA_NAMES = [
  'Poe','GrammarlyGO','NovelAI','Sudowrite','Airtable AI','Miro AI','Loom AI','Motion','Deep Dream Generator','Adobe Firefly','Leonardo AI','Ideogram','NightCafe','Photoroom','Remove.bg','Playground AI','Descript','Veed','OpusClip','Captions','ElevenLabs','Murf','Krisp','Fireflies.ai','ClickUp AI','Asana AI','Trello AI','Slack AI','Monday AI','Todoist AI','Evernote AI','Anyword','Persado','Outranking','GrowthBar','Semrush Copilot','Outreach AI'
];

let lang = 'az';
let activeCat = 'all';

function getUrl(displayName, baseName) {
  const path = SITES[displayName] || SITES[baseName];
  return path ? 'https://' + path : 'https://www.google.com/search?q=' + encodeURIComponent(baseName + ' AI');
}

const mainTools = Array.from({ length: 128 }, (_, i) => {
  const baseName = MAIN_NAMES[i % MAIN_NAMES.length];
  const displayName = baseName + (i >= MAIN_NAMES.length ? ' ' + (Math.floor(i / MAIN_NAMES.length) + 1) : '');
  return { name: displayName, cat: CATS.slice(1)[i % 9], priceIdx: i % 3, url: getUrl(displayName, baseName) };
});

const extraTools = EXTRA_NAMES.map((name, i) => ({
  name,
  cat: ['writing', 'productivity', 'design', 'video', 'marketing', 'sales'][i % 6],
  priceIdx: i % 2,
  url: getUrl(name, name)
}));

function renderCards(el, list, isExtra) {
  const d = LANGS[lang];
  el.innerHTML = list.map(item => {
    const c = d.labels[item.cat] || item.cat;
    const p = d.prices[item.priceIdx] || d.prices[0];
    const desc = isExtra ? d.extraToolDesc : d.toolDesc;
    return '<a class="tool-item" href="' + item.url + '" target="_blank" rel="noopener noreferrer"><div><div class="meta"><h3>' + item.name + '</h3><span class="badge">' + c + '</span></div><p>' + desc + '</p>
