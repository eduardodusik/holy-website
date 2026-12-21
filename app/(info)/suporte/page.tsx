import type { Metadata } from "next";
import Link from "next/link";
import { Provider } from "../provider";

const title = "Suporte | Holy";
const description = "Veja como cancelar ou restaurar a assinatura do Holy Club, pedir reembolso, recuperar seu acesso e excluir sua conta no iPhone.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/suporte" },
  openGraph: { title, description, url: "/suporte", locale: "pt_BR", siteName: "Holy" },
  twitter: { card: "summary", title, description },
};

export default function SupportPage() {
  return (
    <article>
      <h1>Suporte do Holy</h1>
      <nav className="topics" aria-label="Nesta página">
        <a href="#assinatura">Cancelar uma assinatura</a>
        <a href="#restaurar">Restaurar compras</a>
        <a href="#reembolso">Pedir reembolso</a>
        <a href="#acesso">Recuperar o acesso</a>
        <a href="#excluir-conta">Excluir a conta</a>
        <a href="#sair-da-lista">Sair da lista de espera</a>
        <a href="#privacidade">Dados e permissões</a>
      </nav>

      <h2 id="contato">Fale com a gente</h2>
      <p>
        Escreva para <a href="mailto:ajuda@theholy.app">ajuda@theholy.app</a> se tiver
        dúvidas, sugestões ou um pedido de privacidade. Se a opção <strong>Fale com a gente</strong>{" "}
        aparecer no seu <strong>Perfil</strong>, você também pode escrever pelo app.
      </p>
      <p>
        Para relatar uma falha, conte em qual tela você estava e o que aconteceu. Se souber,
        inclua o modelo do iPhone e as versões do iOS e do Holy. Nunca envie sua senha ou
        códigos de confirmação, dados de cartão ou recibos completos.
      </p>

      <h2 id="assinatura">Como cancelo a assinatura?</h2>
      <p>
        Use a Conta Apple da compra. No Holy, abra <strong>Perfil</strong> e toque
        em <strong>Gerenciar assinatura</strong>, quando disponível. Você também pode
        cancelar pelo iPhone mesmo que tenha apagado o app.
      </p>
      <ol>
        <li>Abra <strong>Ajustes</strong> e toque no seu nome.</li>
        <li>Toque em <strong>Assinaturas</strong> e selecione o Holy.</li>
        <li>Toque em <strong>Cancelar assinatura</strong> ou na opção de cancelar o teste e confirme.</li>
      </ol>
      <p>
        Para evitar a próxima cobrança, cancele pelo menos 24 horas antes do fim do período
        ou do teste grátis. Confira a data de término na Apple. Se o plano não aparecer,
        verifique qual Conta Apple recebeu o recibo e consulte as{" "}
        <a href="https://support.apple.com/pt-br/118428">orientações da Apple sobre cancelamento</a>.
      </p>
      <p>
        <strong>Excluir a conta do Holy ou apagar o app não cancela a assinatura.</strong>{" "}
        Veja os <Link href="/termos#assinatura">planos, o teste grátis e as condições de renovação</Link>.
      </p>

      <h2 id="restaurar">Já assino. Como recupero meu plano?</h2>
      <ol>
        <li>Confira a conexão e a Conta Apple usada em <strong>Mídia e Compras</strong> nos Ajustes do iPhone.</li>
        <li>Entre no Holy com a mesma conta que você usou na compra.</li>
        <li>Abra <strong>Perfil</strong> e, se o acesso estiver bloqueado, toque em <strong>Restaurar compras</strong>.</li>
      </ol>
      <p>
        Restaurar uma compra não cria uma nova assinatura. Se o problema persistir,{" "}
        <a href="#contato">fale com a equipe</a> antes de assinar novamente. Se os planos
        não aparecerem, verifique a conexão e se há restrições a compras no iPhone.
      </p>

      <h2 id="reembolso">Como peço reembolso de uma cobrança?</h2>
      <p>
        Para compras da App Store, entre em{" "}
        <a href="https://reportaproblem.apple.com/">reportaproblem.apple.com</a> com a Conta
        Apple usada na compra. Escolha a opção de pedir reembolso, indique o motivo, selecione
        a compra e envie o pedido. Veja <a href="https://support.apple.com/pt-br/118223">como
        acompanhar a solicitação</a>.
      </p>
      <p>
        Você também pode pedir ajuda ou exercer seu direito de arrependimento pelo e-mail{" "}
        <a href="mailto:ajuda@theholy.app?subject=Cobran%C3%A7a%20do%20Holy%20Club">ajuda@theholy.app</a>.
        Informe o plano, a data da compra e seu pedido. Os{" "}
        <Link href="/termos#cancelamento">termos de uso</Link> explicam o prazo legal aplicável.
        Se quiser interromper as próximas cobranças, <a href="#assinatura">cancele a renovação</a>.
      </p>

      <h2>Como recebo o convite?</h2>
      <p>
        O convite vai para o e-mail que você usou para pedir acesso. A inscrição na lista é
        separada da conta do app e o convite pode levar um tempo para chegar. Os primeiros
        testes são para iPhone com iOS 26 ou mais recente. As compras de teste no TestFlight
        não geram cobranças reais nem garantem acesso pago na versão pública.
      </p>

      <h2 id="sair-da-lista">Como saio da lista de espera?</h2>
      <p>
        Use o mesmo e-mail que você cadastrou e escreva para{" "}
        <a href="mailto:ajuda@theholy.app?subject=Sair%20da%20lista%20de%20espera">ajuda@theholy.app</a>{" "}
        com o assunto <strong>Sair da lista de espera</strong>. A equipe remove seu endereço
        da lista de convites. Se você já tem uma conta no Holy, ela continua ativa.
      </p>

      <h2 id="acesso">Como recupero o acesso?</h2>
      <p>
        Se criou a conta com a Apple ou o Google, use a mesma opção e a mesma conta para
        entrar de novo. Se escolheu ocultar seu e-mail com a Apple, use a opção de
        continuar com a Apple.
      </p>
      <ol>
        <li>Se usa uma senha do Holy, toque em <strong>Continuar com e-mail</strong>.</li>
        <li>Toque em <strong>Esqueci minha senha</strong> e informe seu e-mail.</li>
        <li>Digite o código de seis dígitos recebido por e-mail e escolha uma nova senha.</li>
      </ol>
      <p>Se o código demorar, confira o endereço e a pasta de spam antes de pedir outro.</p>

      <h2>Posso continuar sem usar o microfone?</h2>
      <p>
        Sim. Toque em <strong>Pular esta fala</strong>. Se quiser tentar mais tarde, volte à
        atividade e toque em <strong>Gravar resposta</strong>. O reconhecimento da fala em
        inglês precisa estar disponível no próprio iPhone.
      </p>

      <h2 id="excluir-conta">Como excluo minha conta?</h2>
      <p>
        A exclusão é definitiva. Você perde o progresso, as respostas salvas, as figurinhas
        e as preferências dessa conta. Sair do app ou desinstalá-lo mantém a conta ativa.
        Se também quiser parar de pagar, <a href="#assinatura">cancele a assinatura pela Apple</a>.
        Você pode excluir a conta mesmo que a assinatura ainda esteja ativa.
      </p>
      <ol>
        <li>No Holy, abra <strong>Perfil</strong> e toque em <strong>Excluir conta</strong> no fim da tela.</li>
        <li>Leia o aviso e toque em <strong>Excluir minha conta</strong>.</li>
        <li>Confirme em <strong>Excluir</strong> ou siga a confirmação da Apple, se aparecer.</li>
        <li>Aguarde a mensagem <strong>Sua conta foi excluída</strong> na tela de entrada.</li>
      </ol>
      <p>
        Se a confirmação com a Apple falhar, você pode escolher <strong>Excluir mesmo assim</strong>.
        Se o Holy continuar na sua Conta Apple, veja{" "}
        <a href="https://support.apple.com/pt-br/102571">como remover a autorização</a>.
      </p>
      <p>
        Se perdeu o acesso ou a exclusão falhou, <a href="#contato">fale com o suporte</a>.
        Para apagar também o cadastro no site, peça a <a href="#sair-da-lista">saída da lista</a>.
      </p>

      <h2 id="privacidade">Como controlo o uso dos meus dados?</h2>
      <p>
        Em <strong>Perfil</strong>, desligue <strong>Registrar uso neste iPhone</strong>{" "}
        (em versões anteriores, <strong>Compartilhar dados de uso</strong>) para interromper
        registros opcionais no aparelho. Os Ajustes do iPhone controlam as permissões de
        microfone, reconhecimento de fala e notificações. Veja{" "}
        <Link href="/privacidade#escolhas">como essas escolhas funcionam</Link>.
      </p>
      <p>
        Se a sua versão oferecer <strong>Análise de uso</strong> e{" "}
        <strong>Medição de anúncios</strong>, abra <strong>Perfil → Privacidade</strong> para
        ligar ou desligar cada opção. As duas começam desligadas. A primeira permite a análise
        de uso pelo PostHog. Se você tem 18 anos ou mais, pode autorizar a segunda para que
        a Apple informe à rede de anúncios se uma campanha levou à instalação. Você pode manter as duas
        desligadas e continuar estudando. A versão 1.0 não tem essas opções.
      </p>
      <p>
        Desligar a análise apaga o código aleatório deste iPhone e interrompe novos envios.
        Para saber o que acontece com os dados já enviados, consulte a{" "}
        <Link href="/privacidade#medicao">política de análise de uso e anúncios</Link>.
      </p>

      <p>
        No site, você pode recusar a análise e pedir um convite mesmo assim. Para mudar de ideia,
        use a opção de análise no fim da página inicial. Veja{" "}
        <Link href="/privacidade#analise-do-site">o que registramos durante a visita</Link>.
      </p>

      <h3>Como peço acesso, correção ou exclusão de dados?</h3>
      <p>
        Use o <a href="#contato">canal de atendimento</a> e indique se o pedido diz respeito ao
        site, ao teste ou à conta do app. Podemos precisar confirmar sua identidade. Veja os{" "}
        <Link href="/privacidade#direitos">direitos e escolhas de privacidade</Link>.
      </p>
      <h2>Quem oferece o Holy?</h2>
      <Provider />
    </article>
  );
}
