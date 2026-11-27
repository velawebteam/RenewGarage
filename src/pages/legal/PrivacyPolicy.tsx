import { Link } from "react-router-dom";
import LegalLayout from "../../components/LegalLayout";

export default function PrivacyPolicy() {
  return (
    <LegalLayout title="Política de Privacidade">
      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">1. Identificação do Responsável pelo Tratamento</h2>
        <p>
          O responsável pelo tratamento dos dados pessoais recolhidos através deste website e no âmbito da prestação de serviços da <strong>Renew Garage</strong>, nos termos do Regulamento Geral sobre a Proteção de Dados (Regulamento (UE) 2016/679 — RGPD) e da Lei n.º 58/2019, de 8 de agosto, é:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li><strong>Responsável:</strong> Marcel Gonçalves Guerreiro</li>
          <li><strong>NIF / Identificação Fiscal:</strong> PT 246110830</li>
          <li><strong>Morada:</strong> Parque Empresarial de Tavira, Lote 117, 8800-218 Tavira, Portugal</li>
          <li>
            <strong>E-mail:</strong>{" "}
            <a href="mailto:info.renewgarage@gmail.com" className="text-primary hover:underline">
              info.renewgarage@gmail.com
            </a>
          </li>
          <li>
            <strong>Telefone:</strong>{" "}
            <a href="tel:+351933503103" className="text-primary hover:underline">
              +351 933 503 103
            </a>{" "}
            <span className="text-gray-500 text-xs">(Chamada para a rede móvel nacional)</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">2. Dados Pessoais Recolhidos</h2>
        <p>
          A Renew Garage recolhe apenas os dados pessoais estritamente necessários e fornecidos voluntariamente pelo titular através de contacto direto (WhatsApp, telefone, e-mail ou presencialmente na oficina), tais como: nome, número de telefone, endereço de e-mail, número de identificação fiscal (quando solicitado para emissão de fatura) e dados técnicos do veículo (marca, modelo, matrícula e estado geral).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">3. Finalidades e Bases Jurídicas do Tratamento</h2>
        <p>Os dados recolhidos destinam-se exclusivamente às seguintes finalidades e assentam nas respetivas bases legais (Art.º 6.º do RGPD):</p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li><strong>Agendamento e execução dos serviços contratados:</strong> execução de contrato ou diligências pré-contratuais a pedido do titular;</li>
          <li><strong>Respostas a pedidos de orçamento e contacto para entrega ou levantamento do veículo:</strong> diligências pré-contratuais e execução de contrato;</li>
          <li><strong>Faturação, contabilidade e cumprimento de obrigações fiscais:</strong> cumprimento de obrigação jurídica aplicável ao responsável pelo tratamento.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">4. Partilha de Dados e Serviços Externos</h2>
        <p>
          A Renew Garage não vende, cede nem partilha os seus dados pessoais com terceiros para fins comerciais ou publicitários. Os dados apenas poderão ser comunicados a:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li><strong>Entidades públicas e serviços de contabilidade:</strong> Autoridade Tributária e Aduaneira e parceiros contabilísticos, exclusivamente para cumprimento de obrigações legais e fiscais;</li>
          <li><strong>Plataformas de comunicação utilizadas pelo cliente:</strong> caso opte por contactar-nos via WhatsApp (Meta Platforms), Instagram, Facebook ou Google, o tratamento nessas plataformas rege-se também pelas respetivas políticas de privacidade e termos aplicáveis.</li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">5. Prazos de Conservação</h2>
        <p>
          Os dados pessoais serão conservados apenas durante o período estritamente necessário para a prossecução das finalidades que motivaram a sua recolha. Os dados constantes de documentos fiscais e de faturação são conservados pelo prazo legal obrigatório de <strong>10 anos</strong>, nos termos da legislação fiscal portuguesa. Os dados relativos a pedidos de orçamento não concretizados são eliminados após conclusão do contacto ou no prazo máximo de 12 meses.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">6. Direitos dos Titulares dos Dados (RGPD)</h2>
        <p>Nos termos da legislação aplicável, o titular dos dados tem o direito de:</p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li>Aceder aos seus dados pessoais;</li>
          <li>Solicitar a retificação de dados inexatos ou incompletos;</li>
          <li>Solicitar o apagamento dos seus dados ("direito a ser esquecido"), quando legalmente admissível;</li>
          <li>Solicitar a limitação do tratamento ou opor-se ao mesmo;</li>
          <li>Solicitar a portabilidade dos dados;</li>
          <li>Retirar o consentimento a qualquer momento, sem comprometer a licitude do tratamento efetuado anteriormente.</li>
        </ul>
        <p className="mt-4">
          Para exercer qualquer destes direitos, contacte diretamente o responsável pelo tratamento através do e-mail{" "}
          <a href="mailto:info.renewgarage@gmail.com" className="text-primary hover:underline">
            info.renewgarage@gmail.com
          </a>{" "}
          ou pelo telefone{" "}
          <a href="tel:+351933503103" className="text-primary hover:underline">
            +351 933 503 103
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">7. Direito de Reclamação à Autoridade de Controlo</h2>
        <p>
          Sem prejuízo de qualquer outra via de recurso administrativo ou judicial, o titular dos dados tem o direito de apresentar uma reclamação junto da autoridade de controlo competente em Portugal:{" "}
          <strong>CNPD — Comissão Nacional de Proteção de Dados</strong>, através do website{" "}
          <a href="https://www.cnpd.pt" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            www.cnpd.pt
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">8. Segurança e Cookies</h2>
        <p>
          Adotamos medidas técnicas e organizativas adequadas para proteger os dados pessoais contra acesso não autorizado, perda ou destruição. Este website não se destina a menores de 18 anos. Para informação sobre o uso de cookies e armazenamento local, consulte a nossa{" "}
          <Link to="/cookies" className="text-primary hover:underline">
            Política de Cookies
          </Link>.
        </p>
      </section>

      <p className="text-xs text-gray-500 pt-6 border-t border-white/10">
        Última atualização: 27 de novembro de 2026.
      </p>
    </LegalLayout>
  );
}
