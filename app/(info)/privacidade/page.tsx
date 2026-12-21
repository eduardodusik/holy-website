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
      <p><time dateTime="2026-12-21">Atualizada em 21 de dezembro de 2026</time></p>
      <p>
        Usamos seus dados para manter sua conta, salvar seu progresso e reconhecer seu
        acesso ao Holy Club. <strong>Não vendemos seus dados pessoais.</strong> Você
        pode praticar sem usar o microfone, dizer qual igreja frequenta ou autorizar
        registros opcionais de uso.
      </p>
      <p>
        <strong>O que mudou nesta política?</strong> Explicamos como funcionam as opções de{" "}
        <a href="#medicao">análise de uso e medição de anúncios</a> nas versões do app que as
        oferecem. As duas começam desligadas. A versão 1.0 não oferece essas opções.
        A <a href="#analise-do-site">análise da visita ao site</a> tem uma escolha separada.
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

      <h3 id="analise-do-site">Análise opcional do site</h3>
      <p>
        Você pode usar o site e pedir um convite sem permitir a análise. Se escolher{" "}
        <strong>Permitir</strong>, enviamos ao PostHog a visita à página inicial, a data e
        a hora, a origem da campanha quando reconhecida (por exemplo, a bio do Instagram)
        e as ações seguintes para pedir um convite. Isso nos ajuda a saber quais links
        levam as pessoas até o pedido.
      </p>
      <p>
        Registramos a abertura da janela de convite e o clique em <strong>Abrir meu e-mail</strong>{" "}
        ou a confirmação do formulário, quando disponível. Não sabemos pelo clique se você
        enviou a mensagem. O servidor do Holy não repassa ao PostHog seu IP, e-mail,
        respostas, endereço completo do link ou identificadores de anúncios.
      </p>
      <p>
        Um código aleatório liga essas ações só durante esta visita. A análise não usa cookies,
        não grava a tela e fica separada da sua conta e das escolhas no iPhone. Para interromper
        novos envios, use <strong>Desativar análise do site</strong> no fim da página inicial.
        Recarregar a página também encerra essa escolha. Os dados já enviados seguem os{" "}
        <a href="#excluir-conta">prazos de retenção</a>.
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
          a decisão sobre registros locais de uso com a data dessa decisão. O iPhone guarda
          separadamente, para cada conta, as escolhas de análise de uso e medição de anúncios.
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

      <h2 id="medicao">Análise de uso, testes A/B e anúncios</h2>
      <p>
        Nas versões com a tela <strong>Sua privacidade</strong>, você pode ativar cada opção
        separadamente ou tocar em <strong>Continuar</strong> com as duas desligadas.
        Sua escolha não muda o acesso às aulas nem as condições da assinatura.
        Para mudar de ideia, abra <strong>Perfil → Privacidade</strong> no iPhone.
      </p>

      <h3>Análise de uso com o PostHog</h3>
      <p>
        Se você ativar <strong>Análise de uso</strong>, o Holy envia ao PostHog informações
        para entendermos onde as pessoas param na introdução, se chegam à primeira prática
        e como usam a tela de planos. Cada registro inclui a versão do app, a data e a hora
        da ação.
      </p>
      <ul>
        <li>Abertura do clube, início e fim da introdução e número das etapas vistas e concluídas.</li>
        <li>Início de uma aula, conclusão do primeiro exercício e conclusão da aula.</li>
        <li>
          Abertura e fechamento da tela de planos, início da compra e confirmação de um teste
          grátis ou de uma assinatura paga sem teste grátis, com indicação do plano mensal ou anual.
        </li>
      </ul>
      <p>
        Um teste A/B compara duas versões de uma tela. Por exemplo, podemos verificar se
        mais pessoas concluem uma introdução mais curta. Quando houver um teste ativo,
        o app consulta o PostHog para escolher a versão e registra qual delas você viu.
      </p>
      <p>
        O app gera um código aleatório para relacionar essas ações à mesma conta neste iPhone.
        Não enviamos ao PostHog seu nome, e-mail, identificador de login, número da transação,
        resposta sobre igreja, conteúdo das lições, respostas aos exercícios ou gravações.
        A análise não grava sua tela.
      </p>

      <h3>Medição de anúncios pela Apple</h3>
      <p>
        Se você tem 18 anos ou mais e ativa <strong>Medição de anúncios</strong>, o Holy
        solicita ao iPhone que registre a instalação pelo sistema de atribuição da Apple
        (SKAdNetwork). A Apple pode informar à rede de anúncios, como a Meta, que um anúncio
        levou à instalação do Holy. A Apple limita os dados do relatório e decide quando enviá-lo.
      </p>
      <p>
        Para essa medição, o Holy não acessa o identificador de publicidade do iPhone (IDFA)
        nem envia à Meta seu login ou o conteúdo das aulas. Também não informa à Meta se você
        iniciou uma compra, fez um teste grátis ou assinou o Club. Não criamos perfis de
        crianças ou adolescentes para direcionar publicidade.
      </p>
      <p>
        Se você acessar a App Store por um link de campanha, a Apple também pode nos mostrar
        totais de downloads, vendas e assinaturas por campanha. Esses relatórios agregados da
        loja são independentes das opções do Holy e não identificam quem assinou.
        O site do Holy não instala pixels de publicidade.
      </p>

      <h3>O que acontece quando você desliga uma opção?</h3>
      <p>
        O Holy interrompe os novos envios para a finalidade escolhida neste iPhone.
        Ao desligar a análise de uso, o app também apaga o código aleatório local.
        Se você voltar a ativá-la, o app cria outro código. Sair da conta ou reinstalar
        o app também pode fazer com que você precise escolher novamente.
      </p>
      <p>
        Desligar uma opção não apaga automaticamente os eventos que o PostHog já recebeu
        nem cancela relatórios que a Apple já começou a processar. Veja os{" "}
        <a href="#excluir-conta">prazos de retenção</a> ou{" "}
        <Link href="/suporte#contato">peça ajuda para acessar ou excluir dados</Link>.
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
          A Apple também gerencia as compras na App Store, as versões de teste no TestFlight
          e os relatórios de campanha. Com sua autorização no app, pode comunicar instalações
          à rede responsável pelo anúncio, como a Meta.
        </li>
        <li>
          Se você permitir a <a href="#analise-do-site">análise do site</a>, o PostHog recebe os
          registros da visita e dos pedidos de convite. No app, o PostHog processa os eventos
          de uso e, quando houver um teste A/B, a versão da tela
          que você viu. Isso depende da autorização para <a href="#medicao">análise de uso</a>.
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
        O projeto do Holy no PostHog armazena os eventos nos Estados Unidos. No app, o PostHog
        pode ver o endereço IP da conexão. Configuramos o app para que o serviço não estime sua
        localização a partir desse endereço nos eventos de análise.
      </p>
      <p>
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
        espera, os lembretes, os registros locais de uso, a análise com o PostHog e a medição
        de instalações pelo app dependem da sua autorização para cada finalidade.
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
          O prazo padrão de retenção dos eventos do Holy no PostHog é de <strong>12 meses</strong>,
          com limpeza periódica. Excluir a conta apaga o código local, mas não remove automaticamente
          os eventos que já chegaram ao PostHog. Como usamos um código aleatório, o e-mail sozinho
          não permite localizar esses eventos. Para fazer um pedido,{" "}
          <Link href="/suporte#contato">fale com a equipe</Link>.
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
