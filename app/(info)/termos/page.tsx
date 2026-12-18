import type { Metadata } from "next";
import Link from "next/link";
import { Provider } from "../provider";

const title = "Termos de uso | Holy";
const description = "Entenda o que é gratuito, como funciona a assinatura do Holy Club, quando há cobrança e como cancelar, pedir reembolso ou encerrar a conta.";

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
      <p><time dateTime="2026-12-18">Atualizados em 18 de dezembro de 2026</time></p>
      <p>
        O Holy ajuda você a praticar inglês no iPhone com histórias, vídeos e passagens da Bíblia.
        Você pode experimentar a lição deste site sem criar conta. A assinatura do Holy Club é
        opcional e só começa se você confirmar a oferta na App Store.
      </p>
      <nav className="topics" aria-label="Nesta página">
        <a href="#assinatura">Planos e cobrança</a>
        <a href="#cancelamento">Cancelar ou pedir reembolso</a>
        <a href="#conta">Conta e acesso</a>
        <a href="#testes">TestFlight e convites</a>
        <a href="#excluir-conta">Excluir a conta</a>
      </nav>
      <Provider />
      <p>
        Estes termos regem o uso do site e do app. Leia também a{" "}
        <Link href="/privacidade">Política de privacidade</Link> antes de criar uma conta.
        Aceitar os termos não significa autorizar análises opcionais ou publicidade.
      </p>

      <h2 id="assinatura">O que está incluído no Holy Club?</h2>
      <p>
        Na versão com assinatura, você pode fazer a introdução, experimentar o primeiro
        exercício da trilha e assistir a três vídeos do Feed sem pagar. O Holy Club
        dá acesso aos demais exercícios e ao Feed completo enquanto o plano estiver ativo.
        Os capítulos continuam seguindo a ordem de aprendizado.
      </p>
      <p>Os dois planos dão acesso ao mesmo conteúdo. Os preços de referência no Brasil são os seguintes.</p>
      <ul>
        <li><strong>Mensal</strong> — R$ 24,90 por mês, cobrados a cada mês.</li>
        <li>
          <strong>Anual</strong> — R$ 179,90 por ano, cobrados de uma vez a cada ano.
          O valor equivalente por mês serve apenas para comparar os planos.
        </li>
      </ul>
      <p>
        Confira o preço total, a moeda, a duração e a oferta na tela de compra antes
        de confirmar. Esses valores podem variar por país, promoção ou data. Em caso
        de divergência, procure o <Link href="/suporte#contato">suporte</Link> antes de comprar.
        A Apple faz a cobrança pela sua Conta Apple e informa as condições de eventuais
        reajustes, pedindo confirmação quando necessário.
      </p>

      <h3>Teste grátis do plano anual</h3>
      <p>
        No Brasil, o plano anual pode oferecer <strong>sete dias grátis</strong> para
        contas elegíveis. A oferta só se aplica quando aparece na confirmação da Apple.
        Ao fim do teste, a Apple cobra o preço anual informado se você não cancelar a tempo.
        Sem a oferta de teste, a cobrança começa na confirmação da compra.
      </p>

      <h2 id="cancelamento">Renovação, cancelamento e reembolso</h2>
      <p>
        <strong>A assinatura se renova automaticamente</strong> por períodos iguais ao do plano.
        Para evitar a próxima cobrança, cancele com pelo menos 24 horas de antecedência do fim
        do teste ou do período em curso.
      </p>
      <ol>
        <li>No iPhone, abra <strong>Ajustes</strong> e toque no seu nome.</li>
        <li>Abra <strong>Assinaturas</strong> e selecione o Holy.</li>
        <li>Toque em <strong>Cancelar assinatura</strong> ou na opção de cancelar o teste e confirme.</li>
      </ol>
      <p>
        Ao cancelar a renovação, você normalmente mantém o acesso até o final do período pago.
        Durante um teste grátis, o acesso pode terminar assim que você cancelar. Confira a data
        indicada pela Apple. <strong>Apagar o app ou excluir sua conta do Holy não cancela a assinatura.</strong>
      </p>
      <p>
        Cancelar a renovação e pedir a devolução de uma cobrança são ações separadas.
        Para solicitar reembolso de uma compra da App Store, acesse{" "}
        <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a> ou{" "}
        <Link href="/suporte#reembolso">fale com a equipe do Holy</Link>.
      </p>
      <p>
        Permanecem assegurados os direitos do consumidor. Quando se aplica o direito de arrependimento
        previsto no <a href="https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm#art49">art. 49 do Código de Defesa do Consumidor</a>,
        você pode desistir em até sete dias da contratação ou do recebimento do serviço, conforme o caso,
        com devolução dos valores pagos. Esse direito independe da oferta de teste grátis.
      </p>
      <p>
        Se trocou de iPhone ou reinstalou o Holy, use a mesma Conta Apple da compra e a mesma conta
        do Holy. Veja <Link href="/suporte#restaurar">como restaurar o acesso</Link>.
      </p>

      <h2 id="conta">Sua conta e seus estudos</h2>
      <p>
        O app usa sua conta para salvar o progresso, recuperar as atividades em outro iPhone e
        reconhecer o seu plano. Você precisa de internet para entrar, sincronizar mudanças e
        consultar a loja. Antes de sair da conta ou desinstalar o app, reconecte-se para diminuir
        o risco de perder alterações que ainda estão só no aparelho.
      </p>
      <p>
        As conversas são com personagens da história. Você escolhe se quer usar a voz ou
        ativar lembretes. O app não certifica fluência nem avalia sua fé.
      </p>
      <p>
        Se você é menor de idade, leia estas condições com seu responsável. A criação da conta e a
        contratação devem contar com representação ou assistência quando a lei exigir.
        Pais e responsáveis podem <Link href="/suporte#contato">falar conosco</Link> sobre acesso,
        cobranças e proteção dos dados de crianças ou adolescentes.
      </p>
      <p>
        Mantenha sua senha e seus códigos em segredo. Se suspeitar de acesso indevido, altere a
        senha do serviço que usou para entrar e <Link href="/suporte#contato">avise a equipe</Link>.
      </p>

      <h2 id="testes">Convites, cortesias e TestFlight</h2>
      <p>
        A lista de espera é gratuita. Use seu próprio e-mail para pedir um convite de teste.
        A inscrição não cria conta no app nem garante uma vaga ou data de acesso. Você pode{" "}
        <Link href="/suporte#sair-da-lista">sair da lista</Link> a qualquer momento.
      </p>
      <p>
        As versões de teste para iPhone com iOS 26 ou posterior podem expirar, mudar ou apresentar
        falhas. As compras simuladas pelo TestFlight não geram cobranças reais. O progresso e
        os benefícios do ambiente de teste podem não passar para a versão pública.
      </p>
      <p>
        Uma cortesia dá acesso nas condições do convite e não se converte automaticamente
        em assinatura paga. Se já houver uma assinatura na App Store, uma cortesia não interrompe sua renovação.
      </p>

      <h2>Uso dos materiais</h2>
      <p>
        Use as atividades, os vídeos, as vozes e as ilustrações do Holy para estudo pessoal.
        Respeite os direitos dos autores e as permissões de cada obra. Continuam válidos os usos
        permitidos por lei e pelas licenças dos textos bíblicos.
      </p>
      <p>
        As passagens em inglês usam duas traduções em domínio público, a{" "}
        <a href="https://ebible.org/engbsb/copyright.htm" lang="en">Berean Standard Bible</a>{" "}
        (BSB), da BSB Publishing, LLC, e a{" "}
        <a href="https://ebible.org/engwebp/copyright.htm" lang="en">World English Bible</a>{" "}
        (WEB), marca da eBible.org. Os diálogos com os personagens, os recontos e as
        explicações em português são materiais de ensino.
      </p>
      <p>
        A <a href="https://www.apple.com/legal/internet-services/itunes/dev/stdeula/">licença padrão da Apple</a>{" "}
        rege o uso do software distribuído pela App Store na ausência de licença específica.
      </p>
      <p>
        Não burle controles de acesso, prejudique o serviço ou redistribua material protegido sem autorização.
        Podemos restringir o acesso na medida necessária para responder a abuso, risco de segurança ou
        exigência legal. Você pode contestar a restrição pelo <Link href="/suporte#contato">suporte</Link>.
      </p>

      <h2 id="excluir-conta">Como encerrar a conta</h2>
      <p>
        No app, abra <strong>Perfil</strong> e toque em <strong>Excluir conta</strong>.
        Ao confirmar, você perde o progresso e as figurinhas dessa conta. Se também quiser parar as
        cobranças, <a href="#cancelamento">cancele a assinatura pela Apple</a>. Confira as{" "}
        <Link href="/suporte#excluir-conta">etapas de exclusão</Link> e{" "}
        <Link href="/privacidade#excluir-conta">quais registros podem permanecer</Link>.
      </p>

      <h2>Atualizações e contato</h2>
      <p>
        Se as condições mudarem, atualizaremos a data desta página e destacaremos as
        alterações relevantes. Aplicam-se as leis brasileiras, inclusive os direitos e garantias
        do consumidor. Para solicitar uma cópia dos termos, esclarecer dúvidas ou apresentar uma
        reclamação, escreva para <a href="mailto:ajuda@theholy.app">ajuda@theholy.app</a>.
      </p>
    </article>
  );
}
