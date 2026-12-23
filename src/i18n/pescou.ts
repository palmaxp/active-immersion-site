/* Every word on the landing page. Claims must match what the extension does. */
export const LANGS = ['pt', 'en', 'es', 'ru'] as const;
export type Lang = (typeof LANGS)[number];
/** Flip to true once the new version is approved in both stores. */
export const NEW_VERSION_LIVE: boolean = false;

export const HTML_LANG: Record<Lang, string> = { pt: 'pt-BR', en: 'en', es: 'es', ru: 'ru' };
export const NAMES: Record<Lang, string> = { pt: 'Português', en: 'English', es: 'Español', ru: 'Русский' };
export const pathOf = (l: Lang) => (l === 'pt' ? '' : `${l}/`);

type Copy = {
  title: string; description: string; h1a: string; h1b: string; lead: string; soon: string; soonQ: string;
  chrome: string; firefox: string; free: string; works: string; send: string; copied: string;
  demoTry: string; demoLine: string; demoTr: string; demoWords: Record<string, string>; save: string; saved: string; caught: string;
  howTitle: string; steps: [string, string][]; whyTitle: string; why: [string, string][];
  faqTitle: string; faq: [string, string][]; endTitle: string; blog: string; privacy: string; wasCalled: string;
};

const demo = (never: string, giveUp: string, dreams: string) => ({ never, give: giveUp, up: giveUp, dreams });

export const COPY: Record<Lang, Copy> = {
  pt: {
    title: 'Pescou: aprenda inglês com legendas duplas no YouTube',
    description: 'Extensão para Chrome e Firefox: legendas em inglês e português no YouTube. Clique numa palavra para ouvir no vídeo, salvar e revisar.',
    h1a: 'Seus vídeos favoritos.', h1b: 'Agora ensinando inglês.',
    lead: 'O Pescou coloca inglês e português na legenda do YouTube. Não entendeu uma palavra? Clique, ouça e guarde.',
    soonQ: 'Já posso usar o Pescou?', soon: 'A versão nova está a caminho das lojas. A que você instala hoje ainda se chama Active Immersion, pede conta e passa a ser paga depois de 7 dias grátis.',
    chrome: 'Adicionar ao Chrome', firefox: 'Adicionar ao Firefox', free: 'Grátis no lançamento. Sem cartão. Sem criar conta.', works: 'Funciona no YouTube',
    send: 'Mandar o link para o meu computador', copied: 'Link copiado. Abra no computador.',
    demoTry: 'Teste aqui: clique numa palavra da legenda', demoLine: 'Never give up on your dreams.', demoTr: 'Nunca desista dos seus sonhos.',
    demoWords: demo('nunca', 'desistir (give up)', 'sonhos'), save: 'Salvar palavra', saved: 'Pescou! ✓', caught: 'Palavras pescadas:',
    howTitle: 'Do play à palavra aprendida',
    steps: [['Dê o play', 'Abra um vídeo em inglês que tenha legenda, mesmo automática.'], ['Entenda', 'Passe o mouse na segunda linha para ver em português. Ela fica borrada até você pedir.'], ['Pesque', 'Clique na palavra: ouça no próprio vídeo e salve com a frase.'], ['Lembre', 'Revise em poucos minutos, antes de esquecer.']],
    whyTitle: 'Feito para você voltar amanhã',
    why: [['Sem lição chata', 'Você aprende com o que já ia assistir.'], ['A palavra com contexto', 'Cada cartão guarda a frase de onde a palavra veio.'], ['Revisão que respeita seu tempo', 'O algoritmo FSRS, também disponível no Anki, decide quando mostrar cada palavra.'], ['Comece na hora', 'Suas palavras ficam no navegador. Conta só para sincronizar e usar os extras.']],
    faqTitle: 'Perguntas frequentes',
    faq: [['O que é o Pescou?', 'Uma extensão para Chrome e Firefox para aprender inglês com vídeos do YouTube: legendas em dois idiomas, palavras clicáveis e repetição espaçada. Antes se chamava Active Immersion.'], ['O Pescou é grátis?', 'A versão nova é grátis nesta fase de lançamento.'], ['Preciso criar conta?', 'Na versão nova, não para as legendas no YouTube, salvar palavras e revisar.'], ['Funciona no celular?', 'Não. É uma extensão de navegador para computador.'], ['Quais navegadores?', 'Chrome, Edge e Brave pela Chrome Web Store, e Firefox 140 ou mais novo.'], ['Em quais vídeos funciona?', 'Em vídeos do YouTube com legenda em inglês, inclusive as automáticas.']],
    endTitle: 'O próximo vídeo pode ser sua aula', blog: 'Blog', privacy: 'Privacidade e contato', wasCalled: 'Antes Active Immersion',
  },
  en: {
    title: 'Pescou: learn English with dual subtitles on YouTube',
    description: 'Chrome and Firefox extension: dual subtitles on YouTube. Click a word to hear it in the video, save it and review it.',
    h1a: 'Your favorite videos.', h1b: 'Now teaching you English.',
    lead: 'Pescou adds your language under the English subtitles on YouTube. Missed a word? Click it, hear it, keep it.',
    soonQ: 'Can I use Pescou today?', soon: 'The new version is on its way to the stores. What you install today is still called Active Immersion, needs an account and is paid after a 7-day free trial.',
    chrome: 'Add to Chrome', firefox: 'Add to Firefox', free: 'Free at launch. No card. No account.', works: 'Works on YouTube',
    send: 'Send the link to my computer', copied: 'Link copied. Open it on your computer.',
    demoTry: 'Try it: click a word in the subtitle', demoLine: 'Never give up on your dreams.', demoTr: 'This second line is in your language.',
    demoWords: demo('at no time', 'give up: stop trying', 'things you hope for'), save: 'Save word', saved: 'Caught! ✓', caught: 'Words caught:',
    howTitle: 'From play to a word you know',
    steps: [['Press play', 'Open a video in English with captions, even automatic ones.'], ['Understand', 'Hover the second line to read it in your language. It stays blurred until you ask.'], ['Catch', 'Click a word: hear it in the video itself and save it with its sentence.'], ['Remember', 'Review in a few minutes, before you forget.']],
    whyTitle: 'Made so you come back tomorrow',
    why: [['No boring lessons', 'You learn from what you were going to watch anyway.'], ['Words with context', 'Each card keeps the sentence the word came from.'], ['Reviews that respect your time', 'The FSRS algorithm, also available in Anki, decides when to show each word.'], ['Start right away', 'Your words stay in your browser. An account only for sync and extras.']],
    faqTitle: 'Frequently asked questions',
    faq: [['What is Pescou?', 'A Chrome and Firefox extension for learning English with YouTube videos: subtitles in two languages, clickable words and spaced repetition. It used to be called Active Immersion.'], ['Is Pescou free?', 'The new version is free during the launch phase.'], ['Do I need an account?', 'In the new version, not for YouTube subtitles, saving words or reviewing.'], ['Does it work on phones?', 'No. It is a desktop browser extension.'], ['Which browsers?', 'Chrome, Edge and Brave through the Chrome Web Store, and Firefox 140 or newer.'], ['Which videos work?', 'YouTube videos with English captions, including automatic ones.']],
    endTitle: 'Your next video can be your lesson', blog: 'Blog', privacy: 'Privacy and contact', wasCalled: 'Formerly Active Immersion',
  },
  es: {
    title: 'Pescou: aprende inglés con subtítulos dobles en YouTube',
    description: 'Extensión para Chrome y Firefox: subtítulos en inglés y español en YouTube. Haz clic en una palabra para oírla, guardarla y repasarla.',
    h1a: 'Tus videos favoritos.', h1b: 'Ahora enseñándote inglés.',
    lead: 'Pescou pone inglés y español en los subtítulos de YouTube. ¿No entendiste una palabra? Haz clic, óyela y guárdala.',
    soonQ: '¿Ya puedo usar Pescou?', soon: 'La versión nueva va camino a las tiendas. La que instalas hoy todavía se llama Active Immersion, pide cuenta y es de pago después de 7 días gratis.',
    chrome: 'Añadir a Chrome', firefox: 'Añadir a Firefox', free: 'Gratis en el lanzamiento. Sin tarjeta. Sin cuenta.', works: 'Funciona en YouTube',
    send: 'Enviar el enlace a mi computadora', copied: 'Enlace copiado. Ábrelo en la computadora.',
    demoTry: 'Pruébalo: haz clic en una palabra del subtítulo', demoLine: 'Never give up on your dreams.', demoTr: 'Nunca renuncies a tus sueños.',
    demoWords: demo('nunca', 'rendirse (give up)', 'sueños'), save: 'Guardar palabra', saved: '¡Pescada! ✓', caught: 'Palabras pescadas:',
    howTitle: 'Del play a la palabra aprendida',
    steps: [['Dale play', 'Abre un video en inglés con subtítulos, aunque sean automáticos.'], ['Entiende', 'Pasa el mouse por la segunda línea para verla en español.'], ['Pesca', 'Haz clic en la palabra: óyela en el video y guárdala con su frase.'], ['Recuerda', 'Repasa en pocos minutos, antes de olvidarla.']],
    whyTitle: 'Hecho para que vuelvas mañana',
    why: [['Sin lecciones aburridas', 'Aprendes con lo que ya ibas a ver.'], ['La palabra con contexto', 'Cada tarjeta guarda la frase de donde salió.'], ['Repasos que respetan tu tiempo', 'El algoritmo FSRS, disponible también en Anki, decide cuándo mostrarla.'], ['Empieza ya', 'Tus palabras se quedan en el navegador. Cuenta solo para sincronizar y los extras.']],
    faqTitle: 'Preguntas frecuentes',
    faq: [['¿Qué es Pescou?', 'Una extensión para Chrome y Firefox para aprender inglés con videos de YouTube. Antes se llamaba Active Immersion.'], ['¿Es gratis?', 'La versión nueva es gratis durante el lanzamiento.'], ['¿Necesito una cuenta?', 'En la versión nueva, no para los subtítulos, guardar palabras y repasar.'], ['¿Funciona en el celular?', 'No. Es una extensión para computadora.'], ['¿En qué videos funciona?', 'En videos de YouTube con subtítulos en inglés, también automáticos.']],
    endTitle: 'Tu próximo video puede ser tu clase', blog: 'Blog', privacy: 'Privacidad y contacto', wasCalled: 'Antes Active Immersion',
  },
  ru: {
    title: 'Pescou: английский по двойным субтитрам на YouTube',
    description: 'Расширение для Chrome и Firefox: двойные субтитры на YouTube. Нажмите на слово, чтобы услышать, сохранить и повторить.',
    h1a: 'Любимые видео.', h1b: 'Теперь учат вас английскому.',
    lead: 'Pescou добавляет русский под английские субтитры YouTube. Не поняли слово? Нажмите, послушайте и сохраните.',
    soonQ: 'Можно ли пользоваться уже сейчас?', soon: 'Новая версия скоро появится в магазинах. Сегодня устанавливается прежняя Active Immersion: нужен аккаунт, после 7 бесплатных дней она платная.',
    chrome: 'Добавить в Chrome', firefox: 'Добавить в Firefox', free: 'Бесплатно на старте. Без карты. Без регистрации.', works: 'Работает на YouTube',
    send: 'Отправить ссылку на компьютер', copied: 'Ссылка скопирована. Откройте на компьютере.',
    demoTry: 'Попробуйте: нажмите на слово в субтитрах', demoLine: 'Never give up on your dreams.', demoTr: 'Никогда не отказывайся от мечты.',
    demoWords: demo('никогда', 'сдаваться (give up)', 'мечты'), save: 'Сохранить слово', saved: 'Поймано ✓', caught: 'Поймано слов:',
    howTitle: 'От просмотра до выученного слова',
    steps: [['Включите видео', 'Любое видео на английском с субтитрами, даже автоматическими.'], ['Поймите', 'Наведите курсор на вторую строку, чтобы увидеть перевод.'], ['Поймайте', 'Нажмите на слово: послушайте его в видео и сохраните с фразой.'], ['Запомните', 'Повторяйте по несколько минут, пока не забыли.']],
    whyTitle: 'Чтобы хотелось вернуться завтра',
    why: [['Без скучных уроков', 'Вы учитесь на том, что и так смотрите.'], ['Слово в контексте', 'Карточка хранит фразу, из которой взято слово.'], ['Бережёт время', 'Алгоритм FSRS, доступный и в Anki, выбирает время повторения.'], ['Начните сразу', 'Слова остаются в браузере. Аккаунт нужен только для синхронизации и дополнений.']],
    faqTitle: 'Частые вопросы',
    faq: [['Что такое Pescou?', 'Расширение для Chrome и Firefox для изучения английского по видео на YouTube. Раньше называлось Active Immersion.'], ['Это бесплатно?', 'Новая версия бесплатна на этапе запуска.'], ['Нужен аккаунт?', 'В новой версии — нет для субтитров, сохранения слов и повторения.'], ['Работает на телефоне?', 'Нет, это расширение для компьютера.'], ['С какими видео работает?', 'С видео на YouTube с английскими субтитрами, в том числе автоматическими.']],
    endTitle: 'Следующее видео может стать уроком', blog: 'Блог', privacy: 'Конфиденциальность и контакт', wasCalled: 'Бывший Active Immersion',
  },
};
