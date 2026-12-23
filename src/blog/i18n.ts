/*
 * Blog chrome in every language the blog is written in.
 * Portuguese lives at the root (the main audience); every other language under /<lang>/.
 */

export const BLOG_LANGS = ['pt', 'en', 'es', 'fr', 'de', 'it', 'pl'] as const;
export type BlogLang = (typeof BLOG_LANGS)[number];

export const HTML_LANG: Record<BlogLang, string> = { pt: 'pt-BR', en: 'en', es: 'es', fr: 'fr', de: 'de', it: 'it', pl: 'pl' };
export const OG_LOCALE: Record<BlogLang, string> = { pt: 'pt_BR', en: 'en_US', es: 'es_LA', fr: 'fr_FR', de: 'de_DE', it: 'it_IT', pl: 'pl_PL' };
export const LANG_NAME: Record<BlogLang, string> = { pt: 'Português', en: 'English', es: 'Español', fr: 'Français', de: 'Deutsch', it: 'Italiano', pl: 'Polski' };

/** Path prefix of a language, relative to the site base: '' for Portuguese, 'es/' for Spanish. */
export const prefix = (l: BlogLang) => (l === 'pt' ? '' : `${l}/`);
/** The landing page a reader of this language is sent to: Portuguese or English. */
export const landingPrefix = (l: BlogLang) => (l === 'pt' ? '' : 'en/');

type Ui = {
  blog: string;
  indexTitle: string;
  indexDescription: string;
  indexH1: string;
  indexDek: string;
  answer: string;
  toc: string;
  faq: string;
  sources: string;
  readIn: string;
  minutes: (n: number) => string;
  by: string;
  published: string;
  updated: string;
  figNote: string;
  install: string;
  home: string;
  allPosts: string;
  read: string;
  privacy: string;
  contact: string;
  quick: { text: string; link: string };
  cta: { title: string; p: string; button: string; small: string; firefoxQ: string; firefox: string; checks: string[] };
};

export const UI: Record<BlogLang, Ui> = {
  pt: {
    blog: 'Blog',
    indexTitle: 'Blog do English Subtitles · Guias para aprender inglês na internet',
    indexDescription: 'Guias práticos, com fontes, sobre aprender inglês com a internet que você já usa: YouTube, redes, escrita e vocabulário.',
    indexH1: 'Blog',
    indexDek: 'Guias práticos, com fontes, para aprender inglês com a internet que você já usa.',
    answer: 'Resposta curta',
    toc: 'Neste artigo',
    faq: 'Perguntas frequentes',
    sources: 'Fontes',
    readIn: 'Leia em',
    minutes: (n) => `${n} min de leitura`,
    by: 'Por João Palma, criador do English Subtitles',
    published: 'Publicado em',
    updated: 'Atualizado em',
    figNote: 'Ilustração. Os nomes exatos podem mudar um pouco conforme o aparelho e a versão do YouTube.',
    install: 'Instalar',
    home: 'Início',
    allPosts: 'Todos os artigos',
    read: 'Ler artigo',
    privacy: 'Privacidade',
    contact: 'Contato',
    quick: { text: 'Veja as duas legendas no YouTube e salve palavras com um clique.', link: 'Conhecer a extensão' },
    cta: {
      title: 'Experimente o English Subtitles',
      p: 'Legendas em inglês e no seu idioma no YouTube. Clique numa palavra para salvar.',
      button: 'Adicionar ao Chrome',
      small: 'A caminho das lojas',
      firefoxQ: 'Usa Firefox?',
      firefox: 'Adicionar ao Firefox',
      checks: ['Sem cartão no lançamento', 'Sem conta para começar'],
    },
  },
  en: {
    blog: 'Blog',
    indexTitle: 'English Subtitles Blog · Guides to learning English online',
    indexDescription: 'Practical, sourced guides to learning English from the internet you already use: YouTube, social media, writing and vocabulary.',
    indexH1: 'Blog',
    indexDek: 'Practical, sourced guides to learning English from the internet you already use.',
    answer: 'Short answer',
    toc: 'In this article',
    faq: 'Frequently asked questions',
    sources: 'Sources',
    readIn: 'Read in',
    minutes: (n) => `${n} min read`,
    by: 'By João Palma, creator of English Subtitles',
    published: 'Published',
    updated: 'Updated',
    figNote: 'Illustration. Exact labels can differ slightly by device and YouTube version.',
    install: 'Install',
    home: 'Home',
    allPosts: 'All articles',
    read: 'Read article',
    privacy: 'Privacy',
    contact: 'Contact',
    quick: { text: 'See both subtitles on YouTube and save words with one click.', link: 'See the extension' },
    cta: {
      title: 'Try English Subtitles',
      p: 'Subtitles in English and in your language on YouTube. Click a word to save it.',
      button: 'Add to Chrome',
      small: 'On its way to the stores',
      firefoxQ: 'On Firefox?',
      firefox: 'Add to Firefox',
      checks: ['No card at launch', 'No account to start'],
    },
  },
  es: {
    blog: 'Blog',
    indexTitle: 'Blog de English Subtitles · Guías para aprender inglés en internet',
    indexDescription: 'Guías prácticas y con fuentes para aprender inglés con el internet que ya usas: YouTube, redes, escritura y vocabulario.',
    indexH1: 'Blog',
    indexDek: 'Guías prácticas y con fuentes para aprender inglés con el internet que ya usas.',
    answer: 'Respuesta corta',
    toc: 'En este artículo',
    faq: 'Preguntas frecuentes',
    sources: 'Fuentes',
    readIn: 'Leer en',
    minutes: (n) => `${n} min de lectura`,
    by: 'Por João Palma, creador de English Subtitles',
    published: 'Publicado el',
    updated: 'Actualizado el',
    figNote: 'Ilustración. Los nombres exactos pueden cambiar un poco según el dispositivo y la versión de YouTube.',
    install: 'Instalar',
    home: 'Inicio',
    allPosts: 'Todos los artículos',
    read: 'Leer artículo',
    privacy: 'Privacidad',
    contact: 'Contacto',
    quick: { text: 'Mira los dos subtítulos en YouTube y guarda palabras con un clic.', link: 'Ver la extensión' },
    cta: {
      title: 'Prueba English Subtitles',
      p: 'Subtítulos en inglés y en tu idioma en YouTube. Haz clic en una palabra para guardarla.',
      button: 'Añadir a Chrome',
      small: 'Camino a las tiendas',
      firefoxQ: '¿Usas Firefox?',
      firefox: 'Añadir a Firefox',
      checks: ['Sin tarjeta en el lanzamiento', 'Sin cuenta para empezar'],
    },
  },
  fr: {
    blog: 'Blog',
    indexTitle: 'Blog English Subtitles · Guides pour apprendre l’anglais sur internet',
    indexDescription: 'Des guides pratiques et sourcés pour apprendre l’anglais avec l’internet que vous utilisez déjà : YouTube, réseaux, écriture et vocabulaire.',
    indexH1: 'Blog',
    indexDek: 'Des guides pratiques et sourcés pour apprendre l’anglais avec l’internet que vous utilisez déjà.',
    answer: 'Réponse courte',
    toc: 'Dans cet article',
    faq: 'Questions fréquentes',
    sources: 'Sources',
    readIn: 'Lire en',
    minutes: (n) => `${n} min de lecture`,
    by: 'Par João Palma, créateur d’English Subtitles',
    published: 'Publié le',
    updated: 'Mis à jour le',
    figNote: 'Illustration. Les libellés exacts peuvent varier selon l’appareil et la version de YouTube.',
    install: 'Installer',
    home: 'Accueil',
    allPosts: 'Tous les articles',
    read: 'Lire l’article',
    privacy: 'Confidentialité',
    contact: 'Contact',
    quick: { text: 'Voyez les deux sous-titres sur YouTube et gardez des mots en un clic.', link: 'Voir l’extension' },
    cta: {
      title: 'Essayez English Subtitles',
      p: 'Sous-titres en anglais et dans votre langue sur YouTube. Cliquez sur un mot pour le garder.',
      button: 'Ajouter à Chrome',
      small: 'Bientôt disponible',
      firefoxQ: 'Sur Firefox ?',
      firefox: 'Ajouter à Firefox',
      checks: ['Sans carte au lancement', 'Sans compte pour commencer'],
    },
  },
  de: {
    blog: 'Blog',
    indexTitle: 'English Subtitles Blog · Ratgeber zum Englischlernen im Internet',
    indexDescription: 'Praktische Ratgeber mit Quellen zum Englischlernen mit dem Internet, das du ohnehin nutzt: YouTube, soziale Medien, Schreiben und Wortschatz.',
    indexH1: 'Blog',
    indexDek: 'Praktische Ratgeber mit Quellen zum Englischlernen mit dem Internet, das du ohnehin nutzt.',
    answer: 'Kurze Antwort',
    toc: 'In diesem Artikel',
    faq: 'Häufige Fragen',
    sources: 'Quellen',
    readIn: 'Lesen auf',
    minutes: (n) => `${n} Min. Lesezeit`,
    by: 'Von João Palma, Entwickler von English Subtitles',
    published: 'Veröffentlicht am',
    updated: 'Aktualisiert am',
    figNote: 'Illustration. Die genauen Bezeichnungen können je nach Gerät und YouTube-Version leicht abweichen.',
    install: 'Installieren',
    home: 'Start',
    allPosts: 'Alle Artikel',
    read: 'Artikel lesen',
    privacy: 'Datenschutz',
    contact: 'Kontakt',
    quick: { text: 'Sieh beide Untertitel auf YouTube und speichere Wörter mit einem Klick.', link: 'Zur Erweiterung' },
    cta: {
      title: 'English Subtitles ausprobieren',
      p: 'Untertitel auf Englisch und in deiner Sprache auf YouTube. Klick auf ein Wort, um es zu speichern.',
      button: 'Zu Chrome hinzufügen',
      small: 'Bald verfügbar',
      firefoxQ: 'Du nutzt Firefox?',
      firefox: 'Zu Firefox hinzufügen',
      checks: ['Zum Start ohne Karte', 'Ohne Konto loslegen'],
    },
  },
  it: {
    blog: 'Blog',
    indexTitle: 'Blog di English Subtitles · Guide per imparare l’inglese su internet',
    indexDescription: 'Guide pratiche e con fonti per imparare l’inglese con l’internet che usi già: YouTube, social, scrittura e vocabolario.',
    indexH1: 'Blog',
    indexDek: 'Guide pratiche e con fonti per imparare l’inglese con l’internet che usi già.',
    answer: 'Risposta breve',
    toc: 'In questo articolo',
    faq: 'Domande frequenti',
    sources: 'Fonti',
    readIn: 'Leggi in',
    minutes: (n) => `${n} min di lettura`,
    by: 'Di João Palma, creatore di English Subtitles',
    published: 'Pubblicato il',
    updated: 'Aggiornato il',
    figNote: 'Illustrazione. I nomi esatti possono cambiare leggermente a seconda del dispositivo e della versione di YouTube.',
    install: 'Installa',
    home: 'Home',
    allPosts: 'Tutti gli articoli',
    read: 'Leggi l’articolo',
    privacy: 'Privacy',
    contact: 'Contatti',
    quick: { text: 'Vedi i due sottotitoli su YouTube e salva le parole con un clic.', link: 'Scopri l’estensione' },
    cta: {
      title: 'Prova English Subtitles',
      p: 'Sottotitoli in inglese e nella tua lingua su YouTube. Clicca su una parola per salvarla.',
      button: 'Aggiungi a Chrome',
      small: 'In arrivo negli store',
      firefoxQ: 'Usi Firefox?',
      firefox: 'Aggiungi a Firefox',
      checks: ['Nessuna carta al lancio', 'Nessun account per iniziare'],
    },
  },
  pl: {
    blog: 'Blog',
    indexTitle: 'Blog English Subtitles · Poradniki do nauki angielskiego w internecie',
    indexDescription: 'Praktyczne poradniki ze źródłami o nauce angielskiego z internetem, z którego już korzystasz: YouTube, media społecznościowe, pisanie i słownictwo.',
    indexH1: 'Blog',
    indexDek: 'Praktyczne poradniki ze źródłami o nauce angielskiego z internetem, z którego już korzystasz.',
    answer: 'Krótka odpowiedź',
    toc: 'W tym artykule',
    faq: 'Najczęstsze pytania',
    sources: 'Źródła',
    readIn: 'Czytaj po',
    minutes: (n) => `${n} min czytania`,
    by: 'João Palma, twórca English Subtitles',
    published: 'Opublikowano',
    updated: 'Zaktualizowano',
    figNote: 'Ilustracja. Dokładne nazwy mogą się nieco różnić w zależności od urządzenia i wersji YouTube.',
    install: 'Zainstaluj',
    home: 'Start',
    allPosts: 'Wszystkie artykuły',
    read: 'Czytaj artykuł',
    privacy: 'Prywatność',
    contact: 'Kontakt',
    quick: { text: 'Zobacz oba napisy na YouTube i zapisuj słowa jednym kliknięciem.', link: 'Zobacz rozszerzenie' },
    cta: {
      title: 'Wypróbuj English Subtitles',
      p: 'Napisy po angielsku i w twoim języku na YouTube. Kliknij słowo, aby je zapisać.',
      button: 'Dodaj do Chrome',
      small: 'Wkrótce w sklepach',
      firefoxQ: 'Używasz Firefoksa?',
      firefox: 'Dodaj do Firefoksa',
      checks: ['Bez karty na start', 'Bez konta na początek'],
    },
  },
};
