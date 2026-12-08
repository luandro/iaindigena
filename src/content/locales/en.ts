import type { Copy, DeepPartial } from "../types";

/** DRAFT translation from Portuguese — needs human review. Missing keys fall back to pt.ts. */
export const en: DeepPartial<Copy> = {
  reviewNote: "Draft translation — awaiting human review.",
  meta: {
    title: "Gathering of Knowledges — Sovereign Indigenous AI",
    description:
      "An invitation to get to know one another, listen to each other and think together about the future of technologies. Portal sem Porteiras Association.",
  },
  nav: { about: "Who we are", chapters: "Conversation", method: "How we will walk", blog: "Blog", readings: "Further reading", language: "Language", skip: "Skip to content" },
  hero: {
    eyebrow: "Gathering of knowledges · Conversation material",
    title: "Gathering of knowledges",
    project: "Sovereign Indigenous AI Project",
    subtitle: "Local artificial intelligence, Indigenous sovereignty and Buen Vivir (Good Living)",
    invitation: "An invitation to get to know one another, listen to each other and think together about the future of technologies.",
    scrollHint: "Scroll to begin",
  },
  about: {
    title: "Who we are",
    body: "The Portal sem Porteiras Association (PSP) has existed for 10 years. Its history includes a range of work, in Brazil and around the world, connecting technology with diverse themes such as art, education and agriculture.",
  },
  chapterLabel: "Chapter",
  questionsLabel: "To think about together",
  diagramCaption: "Conceptual illustration created for this gathering.",
  chapters: {
    ecologia: {
      title: "Ecology of Knowledges",
      before: ["Boaventura de Sousa Santos proposes the Ecology of Knowledges: there are many ways of knowing the world. Science is one of them, but not the only one (Santos, 2007)."],
      after: [
        "We learn from elders, from children, from everyday practices, from territories and also from scientific research. Each people has its own ways of learning and teaching.",
        "We can share knowledge without erasing differences. And we can respect what should not be shared.",
      ],
      questions: ["What knowledges do we bring? What do we want to learn from others?"],
    },
    bemviver: {
      title: "Technologies for Good Living",
      before: ["Good Living (Bem Viver) invites us to think about the life we desire. Having more technology does not, by itself, mean living better. Each people can have its own understanding of a good life."],
      after: [
        "The Manifesto for Digital Good Living (INDIGENIA, 2024) is an inspiration for talking about digital technologies from Indigenous perspectives.",
        "A technology can help teach a language or make communication easier. But it can also create dependency, consume resources or change important relationships. We need to talk about its benefits and its limits.",
      ],
      questions: ["What does living well mean to us? How can technology help — or get in the way?"],
    },
    soberania: {
      title: "Artificial intelligence and sovereignty",
      before: ["Artificial intelligence (AI) is a technology that can work with texts, sounds and images. It can help with some tasks, but it can also make mistakes. It does not replace the people who know and live a language."],
      after: [
        "A local AI can run on equipment close to the community, without sending everything to outside services. But being in the territory is not enough to guarantee sovereignty.",
        "Peoples must be able to decide what goes into the technology, who can use it, where the data stays and what must remain protected. They must be able to say no.",
      ],
      questions: ["Who should decide about our language and our knowledge?"],
    },
    conversa: {
      title: "Our first conversation",
      before: ["These questions are an invitation. Each person can answer by speaking, drawing, telling a story or using their own language. No one needs to answer everything."],
      after: [],
      questions: [
        "Who are we? What do we bring to this gathering?",
        "What do we want to strengthen in our communities?",
        "What can AI help do? What should it not do?",
        "What can we share? What needs to stay protected?",
        "How do we want to make decisions together?",
      ],
      closing: "We can begin without deciding on a methodology or a technological solution. The first step is getting to know each other.",
    },
  },
  diagrams: {
    confianca: { cards: [{ title: "Listen", subtitle: "Get to know people" }, { title: "Talk", subtitle: "Share ideas" }, { title: "Respect", subtitle: "Recognize limits" }], pill: "Build trust" },
    aprender: { cards: [{ title: "Orality", subtitle: "Listen and talk" }, { title: "Territory", subtitle: "Learn by living" }, { title: "Research", subtitle: "Study and investigate" }], pill: "Learn from one another" },
    autonomia: { cards: [{ title: "Local AI", subtitle: "Can run in the territory" }, { title: "Protection", subtitle: "Access with permission" }, { title: "Decision", subtitle: "Authority of the peoples" }], pill: "Autonomy and collective control" },
    vida: { cards: [{ title: "Community", subtitle: "Care for one another" }, { title: "Territory", subtitle: "Care for life" }, { title: "Technology", subtitle: "Support what matters" }], pill: "Technology in service of life" },
  },
  method: {
    title: "How we will walk",
    intro: "Three layers of method: the association's, the project's and this gathering's.",
    readMore: "Read more",
    readLess: "Close",
    psp: {
      title: "Portal sem Porteiras (PSP) methodology",
      summary: "Deep participation of communities, together with developers and scientists, to produce technology grounded in the scientific method and in the communities' worldviews.",
      full: [
        "The institutional methodology, which also guides this project, is based on the deep participation of the communities being served. Direct community involvement, together with developers and scientists specialized in the subject, produces a rich process of technology production, with the immense challenge of being grounded in the scientific method while at the same time answering to the needs and worldviews of the communities.",
        "Building technology through this complex relationship is the master process of the association's work, and from it unfold the engagement and participation techniques used, with gatherings and processes strongly grounded in listening and in shared practice, seeking tangible practical results.",
      ],
    },
    project: {
      title: "Project methodology",
      summary: "A three-part conceptual foundation: the Ecology of Knowledges, Good Living, and principles of Sovereignty in the production and use of Artificial Intelligence.",
      pillars: ["Ecology of Knowledges", "Good Living", "Sovereignty"],
      full: [
        "The Sovereign Indigenous AI project bases its methodology on a three-part conceptual foundation: the Ecology of Knowledges, the concept of Good Living, and principles of Sovereignty related to the production and use of Artificial Intelligence.",
        "As a methodological basis, Boaventura de Sousa Santos's concept of the Ecology of Knowledges presents the core idea that there are many ways of knowing the world, science being one of them but not the only one (Santos, 2007). Here lies the principle of diversity of knowledges, values and needs, which can and should guide creative processes; even when based on the scientific method, these must draw on the other needs, cosmologies, worldviews, knowledges and references of the traditional communities involved.",
        "Complementing this, the project's goals are guided by the concept of Good Living, which invites us to think about the community life we desire, based on the diversity of worldviews, especially those of non-hegemonic or non-Western societies and communities. Applied to technological development, the concept of Technologies for Good Living becomes central, and the Manifesto for Digital Good Living (INDIGENIA, 2024) is an inspiration for talking about digital technologies from Indigenous and traditional-community perspectives. It becomes clear that a technology can help teach a language or make communication easier, but can also create dependency, consume resources or change important relationships — leading to constant, participatory reflection on its benefits and limits.",
        "Finally, sovereignty in the world of Artificial Intelligence is at the center of global discussions in our time, and is a constant subject of reflection in this field, especially when working with traditional communities. AI is a technology that can be useful in many ways, but it is also prone to error, and it cannot be meant to replace traditional human knowledge in its many forms, above all native languages and their speakers, who hold a people's ancestry. The space to define who may use the technology, how it should be used, how data is managed, what should or should not be used, among other questions, must be guaranteed to the community concerned, whether it takes part in development or uses the technologies created in the process.",
      ],
    },
    meeting: {
      title: "Gathering methodology",
      summary: "Arriving without set answers and building together, from each person's experience, a timeline, governance guidelines and an initial work plan.",
      full: [
        "We want to get to know the experiences of every person, institution and community that has an affinity with the theme and an interest in developing paths to think about whether, and how, artificial intelligence (AI) can help strengthen languages, knowledges, community autonomy and community work.",
        "The idea is to arrive without set answers and to collectively build possibilities for action from the diversity of experiences. Communities and institutions bring real needs and any previous experience with digital technology, and the project team brings a range of possibilities for action, so that together we reach the desired path: producing appropriate technology based on the communities' needs and worldviews.",
        "The gathering methodology is based on the real participatory involvement of the local communities served, through people and leaders who feel an affinity with the proposals and are available to work on them together.",
        "At the end of this participatory process, we hope to create a timeline for action, with governance guidelines and an initial work plan based on community interests and on the potential for developing digital technologies that can support the processes the community desires.",
      ],
    },
  },
  blog: {
    title: "From the blog", intro: "News and notes from the path.", seeAll: "See all posts", allTitle: "All posts",
    allIntro: "Notes from the Sovereign Indigenous AI project, newest first.", empty: "No posts yet. Check back soon.",
    readPost: "Read", back: "All posts", backHome: "Back to the gathering", sample: "Sample", by: "by", notFound: "This post was not found.",
  },
  readings: {
    title: "For those who want to learn more",
    intro: "These readings are optional. You don't need to read them before the gathering.",
    open: "Open",
    items: [
      { title: "Ecology of Knowledges", description: "A text about dialogue between different knowledges.", citation: "SANTOS, Boaventura de Sousa. Para além do pensamento abissal: das linhas globais a uma ecologia de saberes. Novos Estudos CEBRAP, n. 79, p. 71–94, 2007.", url: "https://doi.org/10.1590/S0101-33002007000300004" },
      { title: "Digital Good Living", description: "A collective proposal for thinking about digital technologies and Indigenous perspectives.", citation: "INDIGENIA. Manifesto em prol do Bem Viver Digital. Maringá, 2024.", url: "https://aei.art.br/indigenia/" },
      { title: "Good Living", description: "A reflection on alternatives to conventional development.", citation: "ACOSTA, Alberto. O bem viver: uma oportunidade para imaginar outros mundos. São Paulo: Autonomia Literária; Elefante, 2016." },
      { title: "Data sovereignty", description: "Principles for thinking about collective benefit, control, responsibility and ethics.", citation: "CARROLL, Stephanie Russo et al. The CARE Principles for Indigenous Data Governance. Data Science Journal, v. 19, art. 43, 2020.", url: "https://doi.org/10.5334/dsj-2020-043" },
    ],
    disclaimer: "Initial material for dialogue. The ideas and illustrations can be revised with participants. The examples do not represent the knowledge of any specific people.",
    footer: "First gathering · Portal sem Porteiras Association",
  },
};
