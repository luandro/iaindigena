import type { Copy, DeepPartial } from "../types";
import { withNarrative } from "../narrative";

/** Draft translation — requires human review. Narrative text lives in ../narrative. */
export const es: DeepPartial<Copy> = withNarrative("es", {
  "reviewNote": "Traducción en borrador — pendiente de revisión humana.",
  "meta": {
    "title": "Encuentro de saberes — IA Indígena Soberana",
    "description": "Una invitación a conocernos, escucharnos y pensar juntos sobre el futuro de las tecnologías. Asociación Portal sem Porteiras."
  },
  "nav": {
    "about": "Quiénes somos",
    "chapters": "Conversación",
    "method": "Cómo vamos a caminar",
    "blog": "Blog",
    "readings": "Para saber más",
    "language": "Idioma",
    "skip": "Saltar al contenido"
  },
  "hero": {
    "eyebrow": "Encuentro de saberes · Material de conversación",
    "title": "Encuentro de saberes",
    "project": "Proyecto IA Indígena Soberana",
    "subtitle": "Inteligencia artificial local, soberanía indígena y Buen Vivir",
    "scrollHint": "Desliza para comenzar"
  },
  "about": {
    "title": "Quiénes somos"
  },
  "chapterLabel": "Capítulo",
  "questionsLabel": "Para pensar juntos",
  "diagramCaption": "Ilustración conceptual elaborada para este encuentro.",
  "chapters": {
    "ecologia": {
      "title": "Ecología de Saberes"
    },
    "bemviver": {
      "title": "Tecnologías para el Buen Vivir"
    },
    "soberania": {
      "title": "Inteligencia artificial y soberanía"
    },
    "conversa": {
      "title": "Nuestra primera conversación"
    }
  },
  "diagrams": {
    "confianca": {
      "cards": [
        {
          "title": "Escuchar",
          "subtitle": "Conocer a las personas"
        },
        {
          "title": "Conversar",
          "subtitle": "Compartir ideas"
        },
        {
          "title": "Respetar",
          "subtitle": "Reconocer límites"
        }
      ],
      "pill": "Construir confianza"
    },
    "aprender": {
      "cards": [
        {
          "title": "Oralidad",
          "subtitle": "Escuchar y conversar"
        },
        {
          "title": "Territorio",
          "subtitle": "Aprender viviendo"
        },
        {
          "title": "Investigación",
          "subtitle": "Estudiar e investigar"
        }
      ],
      "pill": "Aprender unos de otros"
    },
    "autonomia": {
      "cards": [
        {
          "title": "IA local",
          "subtitle": "Puede funcionar en el territorio"
        },
        {
          "title": "Protección",
          "subtitle": "Acceso con autorización"
        },
        {
          "title": "Decisión",
          "subtitle": "Autoridad de los pueblos"
        }
      ],
      "pill": "Autonomía y control colectivo"
    },
    "vida": {
      "cards": [
        {
          "title": "Comunidad",
          "subtitle": "Cuidarnos unos a otros"
        },
        {
          "title": "Territorio",
          "subtitle": "Cuidar la vida"
        },
        {
          "title": "Tecnología",
          "subtitle": "Apoyar lo que importa"
        }
      ],
      "pill": "Tecnología al servicio de la vida"
    }
  },
  "method": {
    "title": "Cómo vamos a caminar",
    "readMore": "Leer más",
    "readLess": "Cerrar",
    "psp": {
      "title": "Metodología Portal sem Porteiras - PSP"
    },
    "project": {
      "title": "Metodología del proyecto",
      "pillars": [
        "Ecología de Saberes",
        "Buen Vivir",
        "Soberanía"
      ]
    },
    "meeting": {
      "title": "Metodología del encuentro"
    }
  },
  "blog": {
    "title": "Del blog",
    "seeAll": "Ver todas las publicaciones",
    "allTitle": "Todas las publicaciones",
    "empty": "Aún no hay publicaciones. Vuelve pronto.",
    "readPost": "Leer",
    "back": "Todas las publicaciones",
    "backHome": "Volver al encuentro",
    "sample": "Ejemplo",
    "by": "por",
    "notFound": "No se encontró esta publicación."
  },
  "readings": {
    "title": "Para quien quiera saber más",
    "open": "Abrir",
    "items": [
      {
        "title": "Ecología de Saberes",
        "description": "Un texto sobre el diálogo entre diferentes conocimientos.",
        "citation": "SANTOS, Boaventura de Sousa. Para além do pensamento abissal: das linhas globais a uma ecologia de saberes. Novos Estudos CEBRAP, n. 79, p. 71–94, 2007.",
        "url": "https://doi.org/10.1590/S0101-33002007000300004"
      },
      {
        "title": "Buen Vivir Digital",
        "description": "Una propuesta colectiva para pensar tecnologías digitales y perspectivas indígenas.",
        "citation": "INDIGENIA. Manifesto em prol do Bem Viver Digital. Maringá, 2024.",
        "url": "https://aei.art.br/indigenia/"
      },
      {
        "title": "Buen Vivir",
        "description": "Una reflexión sobre alternativas al desarrollo convencional.",
        "citation": "ACOSTA, Alberto. O bem viver: uma oportunidade para imaginar outros mundos. São Paulo: Autonomia Literária; Elefante, 2016."
      },
      {
        "title": "Soberanía de los datos",
        "description": "Principios para pensar el beneficio colectivo, el control, la responsabilidad y la ética.",
        "citation": "CARROLL, Stephanie Russo et al. The CARE Principles for Indigenous Data Governance. Data Science Journal, v. 19, art. 43, 2020.",
        "url": "https://doi.org/10.5334/dsj-2020-043"
      }
    ],
    "footer": "Primer encuentro · Asociación Portal sem Porteiras"
  }
});
