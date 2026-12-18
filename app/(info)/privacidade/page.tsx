import type { Metadata } from "next";
import Link from "next/link";
import { Provider } from "../provider";

const title = "Política de privacidade | Holy";
const description = "Saiba quais dados o Holy usa na conta e na assinatura, o que fica no iPhone e como controlar permissões, pedir acesso ou excluir dados.";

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
      <p><time dateTime="2026-12-18">Atualizada em 18 de dezembro de 2026</time></p>
      <p>
        Usamos seus dados para manter sua conta, salvar seu progresso e reconhecer seu
        acesso ao Holy Club. <strong>Não vendemos seus dados pessoais.</strong> Você
        pode praticar sem usar o microfone, dizer qual igreja frequenta ou autorizar
        registros opcionais de uso.
      </p>
      <nav className="topics" aria-label="Nesta página">
        <a href="#lista-de-espera">Site e convites</a>
        <a href="#conta">Conta e assinatura</a>
        <a href="#escolhas">Permissões no iPhone</a>
        <a href="#medicao">Análise, testes A/B e anúncios</a>
        <a href="#fornecedores">Serviços que recebem dados</a>
        <a href="#excluir-conta">Prazos e exclusão</a>
        <a href="#direitos">Seus direitos</a>
      </nav>
      <Provider controller />

      <h2 id="lista-de-espera">Site e lista de espera</h2>
      <p>
        Você pode experimentar a lição do site sem se cadastrar. As respostas da demonstração
        ficam no navegador durante a visita.
      </p>
      <p>
        Ao pedir um convite, você autoriza o Holy a usar seu e-mail só para organizar os
        testes e enviar o convite. O formulário, quando disponível, registra seu e-mail e o
        momento da inscrição. Se fizer o pedido por e-mail, a mensagem chega à nossa caixa
        de atendimento. Nenhuma dessas opções cria uma conta no app.
      </p>
      <p>
        A equipe apaga a lista ao concluir o envio dos convites. Para retirar a autorização
        antes disso, veja <Link href="/suporte#sair-da-lista">como sair da lista de espera</Link>.
      </p>
      <p>
        Para limitar envios repetidos, o site conta as tentativas por endereço IP em memória,
        em intervalos de um minuto. O IP fica fora da lista de espera. Os serviços de hospedagem
        podem registrar IP, horário e informações técnicas de acesso para proteger o serviço.
      </p>

      <h2 id="conta">Dados da conta e da assinatura</h2>
      <ul>
        <li>
          <strong>Entrada e recuperação.</strong> Usamos seu nome, e-mail, identificador de conta
          e método de entrada. O serviço de autenticação verifica a senha ou a identificação enviada
          pela Apple ou pelo Google. Se ocultar seu e-mail com a Apple, recebemos um endereço de encaminhamento.
        </li>
        <li>
          <strong>Estudos.</strong> Para você continuar de onde parou, salvamos no iPhone e
          sincronizamos com sua conta o nível informado, o ponto de partida, a meta de estudo,
          as respostas predefinidas, as escolhas, o progresso nos capítulos, os desafios, as
          figurinhas e o nome do crachá.
        </li>
        <li>
          <strong>Preferências.</strong> Guardamos o fuso horário, as escolhas de lembrete e
          a decisão sobre registros opcionais de uso com a data dessa decisão. Isso permite
          respeitar seus horários e suas escolhas.
        </li>
        <li>
          <strong>Holy Club.</strong> Nas versões com assinatura, vinculamos o registro da compra
          à conta para liberar ou restaurar o acesso e reconhecer renovações, vencimentos e reembolsos.
          Usamos o identificador da conta, o plano, identificadores de transação e de evento,
          datas e situação do acesso. A Apple cuida do pagamento. O Holy não recebe o número
          completo do cartão.
        </li>
        <li>
          <strong>Cortesias de teste.</strong> Para reconhecer um convite, podemos comparar
          um código derivado do e-mail convidado com o do e-mail confirmado na conta. Ao usar
          o convite, a reserva dá lugar a um registro de acesso vinculado à conta.
        </li>
        <li>
          <strong>Atendimento.</strong> Recebemos o endereço de e-mail, a mensagem e os anexos
          que você enviar. Se abrir o e-mail pelo app, revise os dados sugeridos antes de enviar.
          Dependendo da versão, eles podem incluir a versão do app e o identificador da conta.
        </li>
      </ul>
      <p>
        As Chaves do iPhone protegem os dados de sessão. Se você permitir que a Apple
        informe seu nome, uma cópia pode ficar nas Chaves enquanto o app aguarda a
        sincronização com o perfil, mesmo se você sair da conta.
      </p>
      <p>
        A sequência de dias de prática fica no aparelho. As reações e os rascunhos do Feed
        ficam na sessão. Você conversa com personagens da história. Suas respostas não são
        publicadas para outros alunos.
      </p>

      <h2 id="escolhas">O que você pode escolher</h2>
      <h3>Igreja e convicção religiosa</h3>
      <p>
        Nas versões que perguntam sobre sua igreja, você pode tocar em <strong>Prefiro não responder</strong>. A resposta pode
        revelar uma convicção religiosa, um dado sensível. Se você escolher responder, a seleção
        fica apenas na memória do aparelho durante a introdução. O Holy não a envia ao servidor,
        não a adiciona ao perfil e não usa as suas lições para deduzir sua religião.
      </p>
      <h3>Microfone e reconhecimento de fala</h3>
      <p>
        Ao praticar em voz alta, o Holy pede permissão para usar o microfone e reconhecer a
        fala no próprio iPhone. O Holy não salva nem envia a gravação ou a transcrição.
        Você pode tocar em <strong>Pular esta fala</strong> ou retirar as permissões nos
        Ajustes do iPhone.
      </p>
      <h3>Lembretes e registros locais de uso</h3>
      <p>
        Se você permitir as notificações, o iPhone agenda os lembretes. Para desligá-los,
        abra <strong>Perfil</strong> e ajuste a opção <strong>Lembrete</strong>.
      </p>
      <p>
        Se você permitir, o Holy registra eventos como a abertura de um lembrete no próprio
        aparelho para ajudar a melhorar o app. Em <strong>Perfil</strong>, você pode
        desligar <strong>Registrar uso neste iPhone</strong>, chamado{" "}
        <strong>Compartilhar dados de uso</strong> em versões anteriores. Isso interrompe
        novos registros opcionais. Recusar não bloqueia as atividades. A preferência pode
        ser sincronizada com a conta, mas essa escolha não autoriza análise externa ou publicidade.
      </p>

      <h2 id="medicao">Análise, testes A/B e publicidade</h2>
      <p>
        <strong>Hoje o Holy não usa PostHog, não realiza testes A/B e não instala pixels
        publicitários de redes sociais.</strong> Não rastreamos você em apps e sites de
        outras empresas para personalizar anúncios ou medir campanhas.
      </p>
      <p>Estamos avaliando dois usos futuros, com escolhas separadas.</p>
      <ul>
        <li>
          <strong>Melhorias no produto.</strong> O PostHog poderia ajudar a medir ações,
          como concluir uma etapa, e a comparar duas versões de uma tela em testes A/B.
          Esses testes permitiriam avaliar qual versão é mais fácil de usar.
        </li>
        <li>
          <strong>Medição de campanhas.</strong> Um pixel no site é um recurso que pode
          informar a uma rede social que um anúncio levou a uma visita ou inscrição.
          Isso pode envolver o envio de identificadores, endereço IP e informações da visita
          à rede, que pode associá-los a outros dados.
        </li>
      </ul>
      <p>
        Antes de ativar qualquer um desses usos, informaremos os dados, as empresas envolvidas,
        a finalidade e os prazos de retenção. Pediremos sua autorização separadamente para
        análise e para publicidade. Você poderá recusar ou retirar a autorização sem perder
        acesso às lições. Se houver rastreamento sujeito à permissão da Apple, ele
        também dependerá da autorização de rastreamento no iPhone.
      </p>
      <p>
        Não usaremos respostas sobre igreja, convicções religiosas, trechos estudados, gravações
        ou respostas aos exercícios nessas ferramentas. Não criamos perfis de crianças ou
        adolescentes para direcionar publicidade.
      </p>

      <h2 id="fornecedores">Quem recebe os dados</h2>
      <ul>
        <li>A Vercel hospeda o site e processa os pedidos enviados pelo formulário.</li>
        <li>
          O Supabase armazena os cadastros enviados pelo formulário quando disponível.
          Separadamente, autentica as contas do app e guarda o progresso, as preferências
          e os registros de acesso ao Club.
        </li>
        <li>
          A Resend entrega os e-mails de confirmação de conta e de recuperação de senha.
          Os provedores da nossa caixa de atendimento processam as mensagens que você envia ao suporte.
        </li>
        <li>
          Apple e Google participam da autenticação se você escolher esses métodos de entrada.
          A Apple também gerencia as compras na App Store e as versões de teste no TestFlight.
        </li>
        <li>
          Nas versões com assinatura, o Superwall usa o identificador da conta, informações
          técnicas do aparelho e da loja, o contexto em que você abriu a oferta e dados
          da assinatura para exibir os planos e verificar o acesso. Esse contexto pode incluir
          a tela de origem, a conclusão da introdução e a meta de minutos de estudo.
        </li>
      </ul>
      <h3>Tratamento fora do Brasil</h3>
      <p>
        Esses serviços podem processar dados em outros países, inclusive nos Estados Unidos,
        para hospedar o site, autenticar usuários, entregar mensagens ou verificar compras.
        A Resend armazena o conteúdo dos e-mails e os registros de entrega nos Estados Unidos
        pelo <a href="https://resend.com/security/gdpr/">prazo do plano contratado</a>.
        As transferências internacionais devem seguir a LGPD e as regras da ANPD.
        Você pode <Link href="/suporte#contato">pedir informações sobre países de destino,
        prazos e garantias aplicáveis</Link>.
      </p>

      <h3>Versões de teste no TestFlight</h3>
      <p>
        A Apple coleta automaticamente informações de uso e falhas de versões beta e as compartilha
        com a equipe do Holy. Elas podem incluir modelo do aparelho, sistema, sessões e, conforme
        o convite, nome e e-mail. Recebemos também os comentários e as capturas que você enviar.
        Usamos esses dados para investigar problemas. A opção de registro local do Holy
        não controla a coleta do TestFlight. Veja{" "}
        <a href="https://www.apple.com/br/legal/privacy/data/pt-br/test-flight/">TestFlight e Privacidade</a>.
      </p>

      <h2>Por que tratamos os dados</h2>
      <p>
        Para cumprir o contrato com você, autenticamos sua conta, entregamos as lições, mantemos
        seu progresso, atendemos pedidos de suporte e verificamos o acesso ao Club. A lista de
        espera, os lembretes e os registros opcionais de uso dependem da sua autorização.
      </p>
      <p>
        Podemos usar dados técnicos comuns para prevenir abusos e diagnosticar falhas com base no
        interesse legítimo de proteger e melhorar o serviço, respeitando seus direitos.
        Podemos preservar ou fornecer os dados exigidos para cumprir obrigações legais,
        atender a ordens válidas ou exercer direitos em processos.
      </p>
      <h3>Crianças e adolescentes</h3>
      <p>
        O melhor interesse de crianças e adolescentes deve orientar o uso de seus dados.
        Se você é menor de idade, leia esta página com seu responsável. Quando a lei exigir
        autorização de um responsável, ela deve ser específica para a finalidade informada.
        Pais e responsáveis podem <Link href="/suporte#contato">pedir ajuda, correção ou
        exclusão de dados</Link> e relatar riscos à equipe.
      </p>

      <h2 id="excluir-conta">Por quanto tempo guardamos os dados?</h2>
      <p>
        Mantemos os dados da conta enquanto ela existir. Para apagá-la, abra{" "}
        <strong>Perfil</strong>, toque em <strong>Excluir conta</strong> e confirme.
        A exclusão remove a conta, o progresso e as preferências dos sistemas ativos do Holy.
        É definitiva e <strong>não cancela a assinatura na Apple</strong>. Consulte as{" "}
        <Link href="/suporte#excluir-conta">etapas de exclusão</Link> e{" "}
        <Link href="/suporte#assinatura">como interromper a renovação</Link>.
      </p>
      <ul>
        <li>
          Ao excluir a conta, retiramos seu identificador do registro de assinatura no banco do Holy.
          Para evitar que um evento repetido libere acesso indevido, podem permanecer um código
          derivado da transação, o plano, a validade e os dados de controle do evento.
        </li>
        <li>
          Na versão pública do app, uma fila de acesso restrito guarda temporariamente
          o identificador da conta e as datas do pedido. A equipe usa essa fila para encaminhar
          e acompanhar a exclusão dos dados no Superwall. O{" "}
          <a href="https://superwall.com/docs/dashboard/guides/delete-user-data">Superwall aguarda 25 dias</a>{" "}
          antes de apagar os registros abrangidos. Esse prazo começa quando o Superwall recebe o pedido.
        </li>
        <li>
          Cópias de segurança podem manter dados até a substituição das cópias. A Apple e os demais
          fornecedores têm rotinas próprias de exclusão. A remoção nesses serviços
          pode ocorrer em outro momento. Você pode pedir informações sobre o andamento pelo suporte.
        </li>
        <li>
          Mantemos as mensagens de suporte pelo tempo necessário ao atendimento. Quando a lei exigir,
          preservamos os registros de acesso sob sigilo pelo prazo legal e os dados necessários
          ao cumprimento de obrigações ou ao exercício de direitos pelo tempo aplicável.
        </li>
      </ul>
      <p>
        A inscrição no site é independente. Você pode{" "}
        <Link href="/suporte#sair-da-lista">sair da lista de espera</Link> a qualquer momento.
      </p>

      <h2 id="direitos">Seus direitos</h2>
      <p>
        Para exercer seus direitos previstos na{" "}
        <a href="https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm">Lei Geral de Proteção de Dados</a>,
        escreva para <a href="mailto:ajuda@theholy.app">ajuda@theholy.app</a>. O pedido é gratuito.
        Podemos confirmar sua identidade ou representação para proteger a conta.
      </p>
      <ul>
        <li>Confirmar o tratamento, acessar e corrigir dados e solicitar portabilidade quando aplicável.</li>
        <li>Saber com quem compartilhamos dados e o que acontece se você recusar o consentimento.</li>
        <li>Retirar o consentimento e solicitar a eliminação dos dados tratados com essa autorização, salvo as exceções legais.</li>
        <li>Solicitar anonimização, bloqueio ou exclusão de dados desnecessários, excessivos ou tratados irregularmente.</li>
        <li>Opor-se a tratamento irregular e pedir revisão e esclarecimentos sobre decisões exclusivamente automatizadas que afetem seus interesses.</li>
      </ul>
      <p>
        Você também pode procurar os órgãos de defesa do consumidor e apresentar uma petição à{" "}
        <a href="https://www.gov.br/anpd/pt-br">ANPD</a>. Se esta política mudar, indicaremos
        a nova data e destacaremos as alterações relevantes.
      </p>
    </article>
  );
}
