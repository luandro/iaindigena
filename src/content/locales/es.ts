import type { Copy, DeepPartial } from "../types";

/** BORRADOR traducido del portugués — necesita revisión humana. Las claves ausentes usan pt.ts. */
export const es: DeepPartial<Copy> = {
  reviewNote: "Traducción en borrador — pendiente de revisión humana.",
  meta: {
    title: "Encuentro de saberes — IA Indígena Soberana",
    description: "Una invitación a conocernos, escucharnos y pensar juntos sobre el futuro de las tecnologías. Asociación Portal sem Porteiras.",
  },
  nav: { about: "Quiénes somos", chapters: "Conversación", method: "Cómo vamos a caminar", blog: "Blog", readings: "Para saber más", language: "Idioma", skip: "Saltar al contenido" },
  hero: {
    eyebrow: "Encuentro de saberes · Material de conversación",
    title: "Encuentro de saberes",
    project: "Proyecto IA Indígena Soberana",
    subtitle: "Inteligencia artificial local, soberanía indígena y Buen Vivir",
    invitation: "Una invitación a conocernos, escucharnos unos a otros y pensar juntos sobre el futuro de las tecnologías.",
    scrollHint: "Desliza para comenzar",
  },
  about: {
    title: "Quiénes somos",
    body: "La Asociación Portal sem Porteiras (PSP) tiene 10 años de existencia y cuenta en su historia con una variedad de trabajos, en Brasil y en el mundo, que relacionan la tecnología con temas diversos, como el arte, la educación y la agricultura.",
  },
  chapterLabel: "Capítulo",
  questionsLabel: "Para pensar juntos",
  diagramCaption: "Ilustración conceptual elaborada para este encuentro.",
  chapters: {
    ecologia: {
      title: "Ecología de Saberes",
      before: ["Boaventura de Sousa Santos propone la Ecología de Saberes: existen muchas maneras de conocer el mundo. La ciencia es una de ellas, pero no la única (Santos, 2007)."],
      after: [
        "Aprendemos de las personas mayores, de los niños y niñas, de las prácticas cotidianas, de los territorios y también de la investigación científica. Cada pueblo tiene sus propias maneras de aprender y enseñar.",
        "Podemos compartir conocimientos sin borrar las diferencias. Y podemos respetar aquello que no debe compartirse.",
      ],
      questions: ["¿Qué saberes traemos? ¿Qué queremos aprender de los demás?"],
    },
    bemviver: {
      title: "Tecnologías para el Buen Vivir",
      before: ["El Buen Vivir nos invita a pensar en la vida que deseamos. Tener más tecnología no significa, por sí solo, vivir mejor. Cada pueblo puede tener su propia comprensión de una buena vida."],
      after: [
        "El Manifiesto por el Buen Vivir Digital (INDIGENIA, 2024) es una inspiración para conversar sobre tecnologías digitales desde perspectivas indígenas.",
        "Una tecnología puede ayudar a enseñar una lengua o facilitar la comunicación. Pero también puede crear dependencia, consumir recursos o cambiar relaciones importantes. Necesitamos conversar sobre sus beneficios y sus límites.",
      ],
      questions: ["¿Qué es vivir bien para nosotros? ¿Cómo puede la tecnología ayudar — o estorbar?"],
    },
    soberania: {
      title: "Inteligencia artificial y soberanía",
      before: ["La inteligencia artificial (IA) es una tecnología que puede trabajar con textos, sonidos e imágenes. Puede ayudar en algunas tareas, pero también puede equivocarse. No sustituye a las personas que conocen y viven una lengua."],
      after: [
        "Una IA local puede funcionar en equipos cercanos a la comunidad, sin enviar todo a servicios externos. Pero estar en el territorio no basta para garantizar la soberanía.",
        "Los pueblos necesitan poder decidir qué entra en la tecnología, quién puede usarla, dónde quedan los datos y qué debe permanecer protegido. Deben poder decir no.",
      ],
      questions: ["¿Quién debe decidir sobre nuestra lengua y nuestros conocimientos?"],
    },
    conversa: {
      title: "Nuestra primera conversación",
      before: ["Estas preguntas son una invitación. Cada persona puede responder hablando, dibujando, contando una historia o usando su propia lengua. Nadie necesita responder a todo."],
      after: [],
      questions: [
        "¿Quiénes somos? ¿Qué traemos a este encuentro?",
        "¿Qué queremos fortalecer en nuestras comunidades?",
        "¿Qué puede ayudar a hacer la IA? ¿Qué no debe hacer?",
        "¿Qué podemos compartir? ¿Qué necesita quedar protegido?",
        "¿Cómo queremos tomar decisiones juntos?",
      ],
      closing: "Podemos comenzar sin decidir una metodología o una solución tecnológica. El primer paso es conocernos.",
    },
  },
  diagrams: {
    confianca: { cards: [{ title: "Escuchar", subtitle: "Conocer a las personas" }, { title: "Conversar", subtitle: "Compartir ideas" }, { title: "Respetar", subtitle: "Reconocer límites" }], pill: "Construir confianza" },
    aprender: { cards: [{ title: "Oralidad", subtitle: "Escuchar y conversar" }, { title: "Territorio", subtitle: "Aprender viviendo" }, { title: "Investigación", subtitle: "Estudiar e investigar" }], pill: "Aprender unos de otros" },
    autonomia: { cards: [{ title: "IA local", subtitle: "Puede funcionar en el territorio" }, { title: "Protección", subtitle: "Acceso con autorización" }, { title: "Decisión", subtitle: "Autoridad de los pueblos" }], pill: "Autonomía y control colectivo" },
    vida: { cards: [{ title: "Comunidad", subtitle: "Cuidarnos unos a otros" }, { title: "Territorio", subtitle: "Cuidar la vida" }, { title: "Tecnología", subtitle: "Apoyar lo que importa" }], pill: "Tecnología al servicio de la vida" },
  },
  method: {
    title: "Cómo vamos a caminar",
    intro: "Tres capas de método: la de la asociación, la del proyecto y la de este encuentro.",
    readMore: "Leer más",
    readLess: "Cerrar",
    psp: {
      title: "Metodología Portal sem Porteiras - PSP",
      summary: "Participación profunda de las comunidades, junto a desarrolladores y científicos, para producir tecnología basada en el método científico y en las cosmovisiones de las comunidades.",
      full: [
        "La metodología institucional, que también guía el presente proyecto, se basa en la participación profunda de las comunidades a las que se atiende. La implicación comunitaria directa, junto con desarrolladores y científicos especializados en el tema, produce un rico proceso de producción de tecnología, con el inmenso desafío de basarse en el método científico y, al mismo tiempo, responder a las necesidades y cosmovisiones de las comunidades.",
        "Construir tecnología a través de esta compleja relación es el proceso central de las acciones institucionales, y de allí se desprenden las técnicas de implicación y participación utilizadas, con encuentros y procesos muy basados en la escucha y en la práctica conjunta, buscando resultados prácticos tangibles.",
      ],
    },
    project: {
      title: "Metodología del proyecto",
      summary: "Un trípode conceptual: Ecología de Saberes, Buen Vivir y principios de Soberanía en la producción y el uso de la Inteligencia Artificial.",
      pillars: ["Ecología de Saberes", "Buen Vivir", "Soberanía"],
      full: [
        "El proyecto IA Indígena Soberana basa su metodología en un trípode conceptual: la Ecología de Saberes, el concepto de Buen Vivir y principios de Soberanía relacionados con la producción y el uso de la Inteligencia Artificial.",
        "Como base metodológica, el concepto de Ecología de Saberes de Boaventura de Sousa Santos presenta la idea de que existen muchas maneras de conocer el mundo, y la ciencia es una de ellas, pero no la única (Santos, 2007). Aquí se plantea el principio de la diversidad de saberes, valores y necesidades, que pueden y deben guiar los procesos creativos; aun basados en el método científico, estos deben recurrir a otras necesidades, cosmologías, visiones del mundo, conocimientos y referencias de las comunidades tradicionales involucradas.",
        "De forma complementaria, los objetivos del proyecto se guían por el concepto de Buen Vivir, que nos invita a pensar en la vida comunitaria que deseamos, a partir de la diversidad de visiones del mundo, principalmente de sociedades y comunidades no hegemónicas u occidentales. Aplicado al desarrollo tecnológico, el concepto de Tecnologías para el Buen Vivir ocupa un lugar central, y el Manifiesto por el Buen Vivir Digital (INDIGENIA, 2024) es una inspiración para conversar sobre tecnologías digitales desde perspectivas indígenas y de comunidades tradicionales. Queda claro que una tecnología puede ayudar a enseñar una lengua o facilitar la comunicación, pero también puede crear dependencia, consumir recursos o cambiar relaciones importantes, lo que lleva a una reflexión constante y participativa sobre sus beneficios y sus límites.",
        "Por último, el concepto de soberanía en el universo de la Inteligencia Artificial está en el centro de los debates globales de nuestro tiempo y es objeto de reflexión constante, sobre todo cuando se trabaja con comunidades tradicionales. La IA es una tecnología que puede ser útil en muchos aspectos, pero también puede equivocarse, y no se puede pretender que sustituya el conocimiento humano tradicional en sus diversas formas, sobre todo en lo que respecta a las lenguas nativas y a sus hablantes, portadores de la ancestralidad de un pueblo. El espacio para definir quién puede usar la tecnología, de qué forma debe usarse, la gestión de los datos y la elección de qué debe o no utilizarse, entre otras reflexiones, debe garantizarse a la comunidad en cuestión, al participar en el desarrollo o al usar las tecnologías generadas en el proceso.",
      ],
    },
    meeting: {
      title: "Metodología del encuentro",
      summary: "Llegar sin respuestas definidas y construir colectivamente, desde la experiencia de cada persona, un cronograma, directrices de gobernanza y un plan de trabajo inicial.",
      full: [
        "Queremos conocer las experiencias de cada persona, institución y comunidad que tenga afinidad con el tema e interés en desarrollar caminos para pensar si, y cómo, la inteligencia artificial (IA) puede ayudar a fortalecer las lenguas, los conocimientos, la autonomía de las comunidades y los trabajos comunitarios.",
        "La idea es llegar sin respuestas definidas y construir colectivamente posibilidades de acción a partir de la diversidad de experiencias. Las comunidades e instituciones traen necesidades reales y sus experiencias previas con la tecnología digital, si las tienen, y el equipo del proyecto trae un universo de posibilidades de acción, para llegar juntos al camino deseado: la producción de tecnología apropiada y basada en las necesidades y cosmovisiones de las comunidades.",
        "La metodología del encuentro se basa en la participación real de las comunidades locales atendidas, a través de actores, actrices y liderazgos que se identifiquen con las propuestas y estén disponibles para trabajar juntos en ellas.",
        "Al final de este proceso participativo, esperamos como resultado la creación de un cronograma de acción, con directrices de gobernanza y un plan de trabajo inicial basado en los intereses comunitarios y en el potencial de desarrollo de tecnologías digitales que puedan favorecer los procesos deseados por la comunidad.",
      ],
    },
  },
  blog: {
    title: "Del blog", intro: "Noticias y registros del camino.", seeAll: "Ver todas las publicaciones", allTitle: "Todas las publicaciones",
    allIntro: "Registros del proyecto IA Indígena Soberana, del más reciente al más antiguo.", empty: "Aún no hay publicaciones. Vuelve pronto.",
    readPost: "Leer", back: "Todas las publicaciones", backHome: "Volver al encuentro", sample: "Ejemplo", by: "por", notFound: "No se encontró esta publicación.",
  },
  readings: {
    title: "Para quien quiera saber más",
    intro: "Estas lecturas son opcionales. No es necesario leer los textos antes del encuentro.",
    open: "Abrir",
    items: [
      { title: "Ecología de Saberes", description: "Un texto sobre el diálogo entre diferentes conocimientos.", citation: "SANTOS, Boaventura de Sousa. Para além do pensamento abissal: das linhas globais a uma ecologia de saberes. Novos Estudos CEBRAP, n. 79, p. 71–94, 2007.", url: "https://doi.org/10.1590/S0101-33002007000300004" },
      { title: "Buen Vivir Digital", description: "Una propuesta colectiva para pensar tecnologías digitales y perspectivas indígenas.", citation: "INDIGENIA. Manifesto em prol do Bem Viver Digital. Maringá, 2024.", url: "https://aei.art.br/indigenia/" },
      { title: "Buen Vivir", description: "Una reflexión sobre alternativas al desarrollo convencional.", citation: "ACOSTA, Alberto. O bem viver: uma oportunidade para imaginar outros mundos. São Paulo: Autonomia Literária; Elefante, 2016." },
      { title: "Soberanía de los datos", description: "Principios para pensar el beneficio colectivo, el control, la responsabilidad y la ética.", citation: "CARROLL, Stephanie Russo et al. The CARE Principles for Indigenous Data Governance. Data Science Journal, v. 19, art. 43, 2020.", url: "https://doi.org/10.5334/dsj-2020-043" },
    ],
    disclaimer: "Material inicial para el diálogo. Las ideas y las ilustraciones pueden revisarse con los participantes. Los ejemplos no representan los saberes de un pueblo específico.",
    footer: "Primer encuentro · Asociación Portal sem Porteiras",
  },
};
