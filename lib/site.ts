import { appStoreLink } from "./attribution";

export const origin = new URL(
  process.env.SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "https://theholy.app"),
).origin;

export const title = "Holy | Aprenda inglês com a Bíblia";
export const description = "Pratique inglês com histórias da Bíblia, vídeos curtos e conversas do dia a dia. Experimente uma lição no site e baixe o Holy na App Store para iPhone.";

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
    question: "Como faço pra baixar o Holy?",
    answer: "Toque em “Baixar na App Store” e depois em “Obter”. Você precisa de um iPhone com iOS 26 ou mais recente. O download é gratuito. Para continuar depois da amostra, você pode assinar o Holy Club.",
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
      downloadUrl: appStoreLink,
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
