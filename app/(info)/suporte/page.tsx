import type { Metadata } from "next";
import Link from "next/link";

const title = "Suporte | Holy";
const description = "Tire dúvidas sobre o convite de teste do Holy, recupere o acesso, saia da lista de espera ou exclua sua conta no iPhone.";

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
      <p>
        Precisa <a href="#sair-da-lista">sair da lista de espera</a>,{" "}
        <a href="#acesso">recuperar o acesso</a> ou <a href="#excluir-conta">excluir a conta</a>?
      </p>

      <h2 id="contato">Fale com a gente</h2>
      <p>
        Escreva para <a href="mailto:ajuda@theholy.app">ajuda@theholy.app</a> se tiver
        dúvidas, sugestões ou um pedido de privacidade. Se a opção <strong>Fale com a gente</strong>{" "}
        aparecer no seu <strong>Perfil</strong>, você também pode escrever pelo app.
      </p>
      <p>
        Para relatar uma falha, conte em qual tela você estava e o que aconteceu. Se souber,
        inclua o modelo do iPhone e as versões do iOS e do Holy. Nunca envie sua senha ou
        códigos de confirmação.
      </p>

      <h2>Como recebo o convite?</h2>
      <p>
        O convite vai para o e-mail que você usou para pedir acesso. A inscrição na lista é
        separada da conta do app e o convite pode levar um tempo para chegar. Os primeiros
        testes são para iPhone com iOS 26 ou mais recente.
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
        entrar de novo. Durante os testes, o acesso pelo Google pode estar limitado a
        contas autorizadas.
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

      <h2>Como peço acesso aos meus dados?</h2>
      <p>
        Use o <a href="#contato">canal de atendimento</a> e indique se o pedido diz respeito ao
        site, ao teste ou à conta do app. Podemos precisar confirmar sua identidade. Veja os{" "}
        <Link href="/privacidade#direitos">direitos e escolhas de privacidade</Link>.
      </p>
    </article>
  );
}
