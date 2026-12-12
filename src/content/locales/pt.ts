import type { Copy, DeepPartial } from "../types";
import { withNarrative } from "../narrative";

/** Portuguese source labels; narrative text lives in ../narrative/pt-br. */
export const pt: Copy = withNarrative("pt", {
  "meta": {
    "title": "Encontro de saberes — IA Indígena Soberana",
    "description": "Um convite para nos conhecermos, escutarmos uns aos outros e pensarmos juntos sobre o futuro das tecnologias. Associação Portal sem Porteiras."
  },
  "nav": {
    "about": "Quem somos",
    "chapters": "Conversa",
    "method": "Como vamos caminhar",
    "blog": "Blog",
    "readings": "Para saber mais",
    "language": "Idioma",
    "skip": "Pular para o conteúdo"
  },
  "hero": {
    "eyebrow": "Encontro de saberes · Material de conversa",
    "title": "Encontro de saberes",
    "project": "Projeto IA Indígena Soberana",
    "subtitle": "Inteligência artificial local, soberania indígena e Bem Viver",
    "scrollHint": "Role para começar"
  },
  "about": {
    "title": "Quem somos"
  },
  "chapterLabel": "Capítulo",
  "questionsLabel": "Para pensar juntos",
  "diagramCaption": "Ilustração conceitual elaborada para este encontro.",
  "chapters": {
    "ecologia": {
      "title": "Ecologia de Saberes"
    },
    "bemviver": {
      "title": "Tecnologias para o Bem Viver"
    },
    "soberania": {
      "title": "Inteligência artificial e soberania"
    },
    "conversa": {
      "title": "Nossa primeira conversa"
    }
  },
  "diagrams": {
    "confianca": {
      "cards": [
        {
          "title": "Escutar",
          "subtitle": "Conhecer as pessoas"
        },
        {
          "title": "Conversar",
          "subtitle": "Compartilhar ideias"
        },
        {
          "title": "Respeitar",
          "subtitle": "Reconhecer limites"
        }
      ],
      "pill": "Construir confiança"
    },
    "aprender": {
      "cards": [
        {
          "title": "Oralidade",
          "subtitle": "Escutar e conversar"
        },
        {
          "title": "Território",
          "subtitle": "Aprender vivendo"
        },
        {
          "title": "Pesquisa",
          "subtitle": "Estudar e investigar"
        }
      ],
      "pill": "Aprender uns com os outros"
    },
    "autonomia": {
      "cards": [
        {
          "title": "IA local",
          "subtitle": "Pode rodar no território"
        },
        {
          "title": "Proteção",
          "subtitle": "Acesso com autorização"
        },
        {
          "title": "Decisão",
          "subtitle": "Autoridade dos povos"
        }
      ],
      "pill": "Autonomia e controle coletivo"
    },
    "vida": {
      "cards": [
        {
          "title": "Comunidade",
          "subtitle": "Cuidar uns dos outros"
        },
        {
          "title": "Território",
          "subtitle": "Cuidar da vida"
        },
        {
          "title": "Tecnologia",
          "subtitle": "Apoiar o que importa"
        }
      ],
      "pill": "Tecnologia a serviço da vida"
    }
  },
  "method": {
    "title": "Como vamos caminhar",
    "readMore": "Leia mais",
    "readLess": "Fechar",
    "psp": {
      "title": "Metodologia Portal sem Porteiras - PSP"
    },
    "project": {
      "title": "Metodologia do projeto",
      "pillars": [
        "Ecologia de Saberes",
        "Bem Viver",
        "Soberania"
      ]
    },
    "meeting": {
      "title": "Metodologia do encontro"
    }
  },
  "blog": {
    "title": "Do blog",
    "seeAll": "Ver todas as publicações",
    "allTitle": "Todas as publicações",
    "empty": "Ainda não há publicações. Volte em breve.",
    "readPost": "Ler",
    "back": "Todas as publicações",
    "backHome": "Voltar ao encontro",
    "sample": "Exemplo",
    "by": "por",
    "notFound": "Esta publicação não foi encontrada."
  },
  "readings": {
    "title": "Para quem quiser saber mais",
    "open": "Abrir",
    "items": [
      {
        "title": "Ecologia de Saberes",
        "description": "Um texto sobre o diálogo entre diferentes conhecimentos.",
        "citation": "SANTOS, Boaventura de Sousa. Para além do pensamento abissal: das linhas globais a uma ecologia de saberes. Novos Estudos CEBRAP, n. 79, p. 71–94, 2007.",
        "url": "https://doi.org/10.1590/S0101-33002007000300004"
      },
      {
        "title": "Bem Viver Digital",
        "description": "Uma proposta coletiva para pensar tecnologias digitais e perspectivas indígenas.",
        "citation": "INDIGENIA. Manifesto em prol do Bem Viver Digital. Maringá, 2024.",
        "url": "https://aei.art.br/indigenia/"
      },
      {
        "title": "Bem Viver",
        "description": "Uma reflexão sobre alternativas ao desenvolvimento convencional.",
        "citation": "ACOSTA, Alberto. O bem viver: uma oportunidade para imaginar outros mundos. São Paulo: Autonomia Literária; Elefante, 2016."
      },
      {
        "title": "Soberania dos dados",
        "description": "Princípios para pensar o benefício coletivo, o controle, a responsabilidade e a ética.",
        "citation": "CARROLL, Stephanie Russo et al. The CARE Principles for Indigenous Data Governance. Data Science Journal, v. 19, art. 43, 2020.",
        "url": "https://doi.org/10.5334/dsj-2020-043"
      }
    ],
    "footer": "Primeiro encontro · Associação Portal sem Porteiras"
  }
}) as Copy;
