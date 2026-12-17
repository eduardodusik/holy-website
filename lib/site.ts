export const origin = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "https://theholy.app"),
).origin;
// Decide this on the server. Only the choice of invitation channel reaches the browser.
export const emailInvites = Boolean(process.env.VERCEL_ENV) &&
  !(process.env.SUPABASE_URL && process.env.SUPABASE_SECRET_KEY);

export const title = "Holy | Aprenda inglês com a Bíblia";
export const description = emailInvites
  ? "Pratique inglês com histórias da Bíblia, vídeos curtos e conversas do dia a dia. Experimente uma lição e peça um convite para testar o Holy no iPhone."
  : "Pratique inglês com histórias da Bíblia, vídeos curtos e conversas do dia a dia. Experimente uma lição e entre na lista para testar o Holy no iPhone.";

export const questions = [
  {
    question: "O que é o Holy?",
    answer: "O Holy é um app de inglês para iPhone que reúne passagens da Bíblia e histórias interativas. Você assiste a vídeos curtos, ouve diálogos e monta respostas em inglês. Na trilha, cada capítulo conta uma parte da história e rende uma figurinha pro seu álbum.",
  },
  {
    question: "Dá pra começar do zero?",
    answer: "Sim. As primeiras lições usam frases curtas e têm dicas em português. Você pode ouvir a fala de novo, diminuir a velocidade e tentar outra vez.",
  },
  {
    question: "Como a Bíblia entra nas lições?",
    answer: "Você lê trechos em inglês e explora o sentido deles nas cenas. Em Mateus 25:35, Jesus fala sobre acolher quem chega. Na história Mesa pra mais um, você abre espaço na mesa e aprende a convidar alguém pra sentar com você.",
  },
  {
    question: "Preciso falar em voz alta?",
    answer: "Só se quiser. Se estiver no ônibus ou preferir praticar em silêncio, dá pra pular a parte de fala e seguir a história.",
  },
  {
    question: "Como faço pra testar o Holy?",
    answer: emailInvites
      ? "Escreva para ajuda@theholy.app e peça um convite para testar o Holy. Os primeiros testes serão em iPhones com iOS 26 ou mais recente."
      : "Entre na lista de espera com seu e-mail. Os primeiros testes serão em iPhones com iOS 26 ou mais recente. Quando chegar sua vez, a gente envia o convite por e-mail.",
  },
];

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": origin + "/#site",
      name: "Holy",
      url: origin + "/",
      inLanguage: "pt-BR",
    },
    {
      "@type": "MobileApplication",
      "@id": origin + "/#holy",
      name: "Holy",
      url: origin + "/",
      description,
      applicationCategory: "EducationalApplication",
      operatingSystem: "iOS 26+",
      inLanguage: ["pt-BR", "en"],
      image: origin + "/compartilhar.jpg",
    },
    {
      "@type": "FAQPage",
      url: origin + "/#duvidas",
      inLanguage: "pt-BR",
      about: { "@id": origin + "/#holy" },
      isPartOf: { "@id": origin + "/#site" },
      mainEntity: questions.map(({ question, answer }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ],
};
