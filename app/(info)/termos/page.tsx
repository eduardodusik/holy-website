import type { Metadata } from "next";
import Link from "next/link";

const title = "Termos de uso | Holy";
const description = "Consulte as condições de uso do Holy para iPhone, da demonstração no site e da lista de espera para os testes.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/termos" },
  openGraph: { title, description, url: "/termos", locale: "pt_BR", siteName: "Holy" },
  twitter: { card: "summary", title, description },
};

export default function TermsPage() {
  return (
    <article>
      <h1>Termos de uso</h1>
      <p><strong>Rascunho para revisão</strong> · 17 de dezembro de 2026</p>
      <p>
        A Dusik Consultoria em TI LTDA oferece o Holy, um aplicativo para aprender inglês
        com passagens da Bíblia e histórias interativas. Estes termos explicam as condições
        para usar o site, entrar na lista de espera e participar dos testes no iPhone.
      </p>
      <p>
        Antes de usar o Holy, leia estes termos e a{" "}
        <Link href="/privacidade">Política de privacidade</Link>. Ao criar sua conta,
        você concorda com as condições de uso do app.
      </p>

      <h2>Demonstração e lista de espera</h2>
      <p>
        Você pode experimentar a lição do site sem criar conta. Para receber um convite
        de teste, cadastre um endereço de e-mail seu. A inscrição é gratuita e não garante
        uma vaga nem uma data de acesso. Você pode <Link href="/suporte#sair-da-lista">sair da lista</Link>{" "}
        quando quiser.
      </p>

      <h2>Como funcionam os testes</h2>
      <p>
        Os primeiros testes são para iPhones com iOS 26 ou mais recente. Se receber um
        convite pelo TestFlight, siga as instruções da Apple para instalar a versão de teste.
        Ela pode expirar, apresentar falhas ou exigir uma atualização. As histórias e os
        recursos podem mudar ao longo dos testes.
      </p>
      <p>
        O Holy oferece exercícios para praticar inglês. Você escolhe se quer usar a voz
        ou ativar lembretes. Seu desempenho nas atividades indica o que você praticou.
        O app não certifica fluência nem avalia sua fé.
      </p>

      <h2>Conta e segurança</h2>
      <p>
        Use uma conta pessoal e guarde sua senha e seus códigos de confirmação. Se suspeitar
        que alguém acessou sua conta, troque a senha do serviço usado para entrar e{" "}
        <Link href="/suporte#contato">avise a equipe</Link>.
      </p>
      <p>
        Se você é menor de idade, leia estes termos com um responsável e peça a autorização
        dele quando a lei exigir. Pais e responsáveis podem procurar o suporte para tratar
        da conta ou dos dados de uma criança ou adolescente.
      </p>

      <h2>Uso do conteúdo</h2>
      <p>
        Você pode usar as atividades, os vídeos, as vozes e as ilustrações do Holy para
        estudo pessoal. Respeite os direitos dos autores e as permissões de cada obra.
        As regras sobre o material original do Holy preservam os usos permitidos por lei
        e as licenças dos textos bíblicos.
      </p>
      <p>
        As passagens em inglês usam duas traduções em domínio público, a{" "}
        <a href="https://ebible.org/engbsb/copyright.htm" lang="en">Berean Standard Bible</a>{" "}
        (BSB), da BSB Publishing, LLC, e a{" "}
        <a href="https://ebible.org/engwebp/copyright.htm" lang="en">World English Bible</a>{" "}
        (WEB), marca da eBible.org. Os diálogos com os personagens, os
        recontos e as explicações em português são materiais de ensino.
      </p>
      <p>
        Para versões distribuídas pela App Store, vale a{" "}
        <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">licença padrão de uso da Apple</a>{" "}
        quando o desenvolvedor não fornecer uma licença específica.
      </p>

      <h2>Cuidados ao usar o serviço</h2>
      <ul>
        <li>Use apenas a sua conta e respeite a privacidade das outras pessoas.</li>
        <li>Não burle controles de acesso nem prejudique o funcionamento do site ou do app.</li>
        <li>Não copie em massa, revenda ou distribua materiais protegidos sem autorização.</li>
      </ul>
      <p>
        Podemos restringir o acesso em caso de uso indevido, risco à segurança ou exigência
        legal. Se tiver dúvidas sobre uma restrição, entre em contato pelo{" "}
        <Link href="/suporte">suporte</Link>.
      </p>

      <h2>Como encerrar a conta</h2>
      <p>
        No app, abra <strong>Perfil</strong>, toque em <strong>Excluir conta</strong> e
        confirme. Essa ação apaga seu progresso, suas figurinhas e suas preferências de
        forma definitiva. Consulte as <Link href="/suporte#excluir-conta">instruções de exclusão</Link>.
      </p>

      <h2>Atualizações e contato</h2>
      <p>
        Se as condições mudarem, atualizaremos esta página e destacaremos as alterações
        relevantes. Aplicam-se as leis brasileiras, com os direitos e as garantias que a
        legislação assegura ao consumidor.
      </p>
      <p>
        Para tirar dúvidas sobre estes termos, escreva para{" "}
        <a href="mailto:ajuda@theholy.app">ajuda@theholy.app</a>.
      </p>
    </article>
  );
}
