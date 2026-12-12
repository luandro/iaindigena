import type { Copy, DeepPartial } from "../types";
import { withNarrative } from "../narrative";

/** Draft translation — requires human review. Narrative text lives in ../narrative. */
export const en: DeepPartial<Copy> = withNarrative("en", {
  "reviewNote": "Draft translation — awaiting human review.",
  "meta": {
    "title": "Gathering of Knowledges — Sovereign Indigenous AI",
    "description": "An invitation to get to know one another, listen to each other and think together about the future of technologies. Portal sem Porteiras Association."
  },
  "nav": {
    "about": "Who we are",
    "chapters": "Conversation",
    "method": "How we will walk",
    "blog": "Blog",
    "readings": "Further reading",
    "language": "Language",
    "skip": "Skip to content"
  },
  "hero": {
    "eyebrow": "Gathering of knowledges · Conversation material",
    "title": "Gathering of knowledges",
    "project": "Sovereign Indigenous AI Project",
    "subtitle": "Local artificial intelligence, Indigenous sovereignty and Buen Vivir (Good Living)",
    "scrollHint": "Scroll to begin"
  },
  "about": {
    "title": "Who we are"
  },
  "chapterLabel": "Chapter",
  "questionsLabel": "To think about together",
  "diagramCaption": "Conceptual illustration created for this gathering.",
  "chapters": {
    "ecologia": {
      "title": "Ecology of Knowledges"
    },
    "bemviver": {
      "title": "Technologies for Good Living"
    },
    "soberania": {
      "title": "Artificial intelligence and sovereignty"
    },
    "conversa": {
      "title": "Our first conversation"
    }
  },
  "diagrams": {
    "confianca": {
      "cards": [
        {
          "title": "Listen",
          "subtitle": "Get to know people"
        },
        {
          "title": "Talk",
          "subtitle": "Share ideas"
        },
        {
          "title": "Respect",
          "subtitle": "Recognize limits"
        }
      ],
      "pill": "Build trust"
    },
    "aprender": {
      "cards": [
        {
          "title": "Orality",
          "subtitle": "Listen and talk"
        },
        {
          "title": "Territory",
          "subtitle": "Learn by living"
        },
        {
          "title": "Research",
          "subtitle": "Study and investigate"
        }
      ],
      "pill": "Learn from one another"
    },
    "autonomia": {
      "cards": [
        {
          "title": "Local AI",
          "subtitle": "Can run in the territory"
        },
        {
          "title": "Protection",
          "subtitle": "Access with permission"
        },
        {
          "title": "Decision",
          "subtitle": "Authority of the peoples"
        }
      ],
      "pill": "Autonomy and collective control"
    },
    "vida": {
      "cards": [
        {
          "title": "Community",
          "subtitle": "Care for one another"
        },
        {
          "title": "Territory",
          "subtitle": "Care for life"
        },
        {
          "title": "Technology",
          "subtitle": "Support what matters"
        }
      ],
      "pill": "Technology in service of life"
    }
  },
  "method": {
    "title": "How we will walk",
    "readMore": "Read more",
    "readLess": "Close",
    "psp": {
      "title": "Portal sem Porteiras (PSP) methodology"
    },
    "project": {
      "title": "Project methodology",
      "pillars": [
        "Ecology of Knowledges",
        "Good Living",
        "Sovereignty"
      ]
    },
    "meeting": {
      "title": "Gathering methodology"
    }
  },
  "blog": {
    "title": "From the blog",
    "seeAll": "See all posts",
    "allTitle": "All posts",
    "empty": "No posts yet. Check back soon.",
    "readPost": "Read",
    "back": "All posts",
    "backHome": "Back to the gathering",
    "sample": "Sample",
    "by": "by",
    "notFound": "This post was not found."
  },
  "readings": {
    "title": "For those who want to learn more",
    "open": "Open",
    "items": [
      {
        "title": "Ecology of Knowledges",
        "description": "A text about dialogue between different knowledges.",
        "citation": "SANTOS, Boaventura de Sousa. Para além do pensamento abissal: das linhas globais a uma ecologia de saberes. Novos Estudos CEBRAP, n. 79, p. 71–94, 2007.",
        "url": "https://doi.org/10.1590/S0101-33002007000300004"
      },
      {
        "title": "Digital Good Living",
        "description": "A collective proposal for thinking about digital technologies and Indigenous perspectives.",
        "citation": "INDIGENIA. Manifesto em prol do Bem Viver Digital. Maringá, 2024.",
        "url": "https://aei.art.br/indigenia/"
      },
      {
        "title": "Good Living",
        "description": "A reflection on alternatives to conventional development.",
        "citation": "ACOSTA, Alberto. O bem viver: uma oportunidade para imaginar outros mundos. São Paulo: Autonomia Literária; Elefante, 2016."
      },
      {
        "title": "Data sovereignty",
        "description": "Principles for thinking about collective benefit, control, responsibility and ethics.",
        "citation": "CARROLL, Stephanie Russo et al. The CARE Principles for Indigenous Data Governance. Data Science Journal, v. 19, art. 43, 2020.",
        "url": "https://doi.org/10.5334/dsj-2020-043"
      }
    ],
    "footer": "First gathering · Portal sem Porteiras Association"
  }
});
