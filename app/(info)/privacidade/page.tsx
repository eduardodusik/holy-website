import type { Metadata } from "next";
import Link from "next/link";

const title = "Política de privacidade | Holy";
const description = "Entenda como o Holy usa seu e-mail na lista de espera, protege seu progresso e trata a fala no iPhone. Saiba como retirar permissões e apagar dados.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/privacidade" },
  openGraph: { title, description, url: "/privacidade", locale: "pt_BR", siteName: "Holy" },
  twitter: { card: "summary", title, description },
};

export default function PrivacyPage() {
  return (
    <article>
      <h1>Política de privacidade</h1>
      <p><strong>Rascunho para revisão</strong> · 17 de dezembro de 2026</p>
      <p>
        A Dusik Consultoria em TI LTDA oferece o Holy e é a controladora dos dados pessoais
        tratados no site e no aplicativo. Para falar sobre seus dados, escreva para{" "}
        <a href="mailto:ajuda@theholy.app">ajuda@theholy.app</a>.
      </p>

      <h2 id="lista-de-espera">Site e lista de espera</h2>
      <p>
        Você pode experimentar a lição do site sem se cadastrar. Suas respostas nessa
        demonstração ficam no navegador durante a visita.
      </p>
      <p>
        Se pedir um convite, você autoriza o Holy a guardar seu e-mail e a data e hora da
        inscrição para organizar os testes e enviar o convite. O cadastro na lista não cria
        uma conta no app. Se você pedir o convite por e-mail, o pedido chega à caixa de atendimento do Holy. Usamos esse endereço somente para o convite.
      </p>
      <p>
        A equipe apaga a lista ao concluir o envio dos convites. Para retirar a autorização
        antes disso, envie o pedido <strong>Sair da lista de espera</strong> pelo e-mail que
        você cadastrou. Veja <Link href="/suporte#sair-da-lista">como solicitar a remoção</Link>.
      </p>
      <p>
        Para limitar envios repetidos, o site conta as tentativas por endereço IP em memória,
        em intervalos de um minuto. O IP fica fora da lista de espera. Os serviços de hospedagem
        podem registrar IP, data, hora e informações técnicas de acesso para proteger o serviço.
      </p>

      <h2>O que guardamos na sua conta do Holy</h2>
      <ul>
        <li>
          <strong>Acesso.</strong> Usamos seu nome, e-mail, identificador de conta e forma de
          entrada para reconhecer você e recuperar seu acesso. O serviço de autenticação
          verifica sua senha. Se você ocultar seu e-mail com a Apple, recebemos um endereço
          de encaminhamento.
        </li>
        <li>
          <strong>Estudos.</strong> Para retomar uma história, o app salva no iPhone e
          sincroniza com a conta seu nível informado, tempo de estudo escolhido, respostas
          predefinidas, escolhas, capítulos, desafios e figurinhas, inclusive o nome do crachá.
        </li>
        <li>
          <strong>Preferências.</strong> Guardamos o fuso horário, as escolhas de lembrete e
          a decisão sobre dados de uso, com a data dessa decisão. Isso permite respeitar
          seus horários e permissões.
        </li>
      </ul>
      <p>
        As Chaves do iPhone protegem os dados de sessão. Se você permitir que a Apple
        informe seu nome ao Holy, uma cópia pode permanecer nas Chaves enquanto o
        app aguarda a sincronização com o perfil, mesmo se você sair da conta.
      </p>
      <p>
        A sequência de dias de prática fica no aparelho. As reações e os rascunhos do Feed
        ficam na sessão. As conversas são com personagens da história e suas respostas
        ficam privadas.
      </p>

      <h2 id="escolhas">O que você pode escolher</h2>
      <h3>Igreja</h3>
      <p>
        A pergunta sobre sua igreja é opcional. A resposta fica apenas na memória do
        aparelho durante a introdução. O Holy não a salva no perfil nem a envia ao servidor.
      </p>
      <h3>Microfone e reconhecimento de fala</h3>
      <p>
        Se você quiser praticar em voz alta, o Holy pede permissão para usar o microfone
        e reconhecer a fala. O exercício compara as palavras no próprio aparelho. O Holy
        não salva nem envia a gravação ou a transcrição. Você pode tocar em{" "}
        <strong>Pular esta fala</strong> ou retirar as permissões nos Ajustes do iPhone.
      </p>
      <h3>Lembretes e dados de uso</h3>
      <p>
        O iPhone agenda o lembrete se você autorizar as notificações. Você pode desligá-lo
        em <strong>Perfil</strong>, na seção <strong>Lembrete</strong>.
      </p>
      <p>
        Se permitir, o Holy registra no aparelho eventos como a abertura de um lembrete para
        ajudar a melhorar o app. Escolher <strong>Agora não</strong> mantém as atividades
        disponíveis. Para mudar de ideia, abra <strong>Perfil</strong> e ajuste{" "}
        <strong>Compartilhar dados de uso</strong>. Desligar essa opção interrompe novos
        registros opcionais do Holy.
      </p>

      <h2>Testes pelo TestFlight</h2>
      <p>
        Ao testar pelo TestFlight, a Apple coleta automaticamente dados de uso e falhas e
        os compartilha com a equipe do Holy. Eles podem incluir modelo do aparelho, versão
        do sistema, sessões e, conforme o convite, nome e e-mail. Se você enviar comentários
        ou capturas de tela, a equipe também os recebe. Usamos esses dados para investigar
        problemas e melhorar o app.
      </p>
      <p>
        A opção de dados de uso do Holy não controla a coleta do TestFlight. Veja os dados,
        os prazos de retenção e as condições da Apple em{" "}
        <a href="https://www.apple.com/br/legal/privacy/data/pt-br/test-flight/">TestFlight e Privacidade</a>.
      </p>

      <h2>Quem recebe os dados</h2>
      <ul>
        <li>A Vercel hospeda o site e processa os pedidos enviados pelo formulário quando ele está disponível.</li>
        <li>O Supabase armazena os cadastros enviados pelo formulário e, separadamente, autentica as contas e guarda os dados do app.</li>
        <li>
          A Resend entrega por e-mail os códigos para confirmar a conta ou redefinir a
          senha. Ela armazena as mensagens e os registros de entrega nos Estados Unidos
          pelo <a href="https://resend.com/security/gdpr/">prazo do plano contratado</a>.
        </li>
        <li>A Apple e o Google participam da autenticação se você escolher esses métodos de entrada. A Apple também gerencia os convites e testes feitos pelo TestFlight.</li>
      </ul>
      <p>
        Esses serviços podem tratar dados fora do Brasil. Os prestadores que recebem dados
        do Holy devem oferecer proteção equivalente à descrita nesta política. O Holy
        não vende dados pessoais, não os usa em anúncios nem rastreia você em outros apps e sites.
      </p>
      <p>
        Quando você pede ajuda, usamos seu e-mail e a mensagem para responder. O formulário
        de e-mail aberto pelo app pode incluir a versão e o identificador da conta. Você
        pode revisar o texto antes do envio.
      </p>

      <h2>Por que usamos esses dados</h2>
      <p>
        Usamos os dados necessários para cumprir o contrato com você. Isso inclui
        autenticar a conta, entregar as lições, manter o progresso e atender aos pedidos
        de suporte. A lista de espera, os
        lembretes e os registros opcionais de uso do Holy dependem do seu consentimento.
      </p>
      <p>
        Para prevenir abusos, podemos tratar registros técnicos com base no interesse legítimo
        de proteger o serviço. Também podemos guardar ou fornecer informações necessárias para
        cumprir obrigações legais ou exercer direitos em processos.
      </p>

      <h2 id="excluir-conta">Por quanto tempo guardamos os dados</h2>
      <p>
        Mantemos os dados da conta enquanto ela existir. Para apagá-la, abra{" "}
        <strong>Perfil</strong>, toque em <strong>Excluir conta</strong> e confirme.
        A exclusão concluída remove a conta, o progresso e as preferências dos sistemas
        ativos. É uma ação definitiva. Veja as{" "}
        <Link href="/suporte#excluir-conta">etapas de exclusão</Link>, inclusive para quem usa a Apple.
      </p>
      <p>
        Cópias de segurança podem manter dados até que sejam substituídas. Guardamos
        registros de suporte enquanto necessários ao atendimento e
        preservamos os dados exigidos por lei pelo prazo aplicável. Se você também se
        inscreveu pelo site, pode <Link href="/suporte#sair-da-lista">sair da lista separadamente</Link>.
      </p>

      <h2 id="direitos">Seus direitos</h2>
      <p>
        A <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">Lei Geral de Proteção de Dados</a>{" "}
        garante a você direitos sobre o uso dos seus dados. Veja o que você pode solicitar.
      </p>
      <ul>
        <li>Confirmação de uso, acesso, correção e portabilidade dos dados, conforme a regulamentação.</li>
        <li>Informações sobre compartilhamentos, a possibilidade de recusar o consentimento e as consequências da recusa.</li>
        <li>Retirada do consentimento e eliminação dos dados tratados com essa autorização, salvo as exceções legais.</li>
        <li>Anonimização, bloqueio ou eliminação de dados desnecessários, excessivos ou tratados fora da lei.</li>
        <li>Oposição ao tratamento irregular e revisão de decisões exclusivamente automatizadas que afetem seus interesses.</li>
      </ul>
      <p>
        Envie seu pedido pelo <Link href="/suporte#contato">canal de atendimento</Link>.
        Pais e responsáveis também podem usar esse canal para tratar de dados de crianças
        ou adolescentes. Podemos pedir confirmação de identidade para proteger a conta.
        Você também pode apresentar uma petição à{" "}
        <a href="https://www.gov.br/anpd/pt-br">ANPD</a>.
      </p>
    </article>
  );
}
