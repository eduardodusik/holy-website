export function Provider({ controller = false }: { controller?: boolean }) {
  return (
    <p>
      A <strong>Dusik Consultoria em TI LTDA - ME</strong>, CNPJ 52.470.169/0001-09, oferece o Holy no Brasil
      {controller ? " e é a controladora dos dados pessoais tratados pelo Holy" : ""}.
      {" "}Para falar com a equipe, escreva para{" "}
      <a href="mailto:ajuda@theholy.app">ajuda@theholy.app</a>.
    </p>
  );
}
