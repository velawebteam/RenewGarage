import { Link } from "react-router-dom";
import LegalLayout from "../../components/LegalLayout";

export default function TermsAndConditions() {
  return (
    <LegalLayout title="Termos e Condições">
      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">1. Identificação e Objeto</h2>
        <p>
          Os presentes Termos e Condições regulam a utilização do website <strong>renewgarage.pt</strong> e a contratação dos serviços presenciais de detalhe automóvel (car detailing), lavagem, correção e polimento de pintura, proteção cerâmica e mecânica rápida/preventiva prestados pela <strong>Renew Garage</strong>, explorada por:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li><strong>Entidade / Titular:</strong> Marcel Gonçalves Guerreiro</li>
          <li><strong>NIF:</strong> PT 246110830</li>
          <li><strong>Morada:</strong> Parque Empresarial de Tavira, Lote 117, 8800-218 Tavira, Portugal</li>
          <li>
            <strong>Contactos:</strong>{" "}
            <a href="mailto:info.renewgarage@gmail.com" className="text-primary hover:underline">
              info.renewgarage@gmail.com
            </a>{" "}
            |{" "}
            <a href="tel:+351933503103" className="text-primary hover:underline">
              +351 933 503 103
            </a>{" "}
            <span className="text-gray-500 text-xs">(Chamada para a rede móvel nacional)</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">2. Orçamentos, Agendamentos e Cancelamentos</h2>
        <p>
          Todos os agendamentos são confirmados após contacto direto da nossa equipa (via WhatsApp, telefone ou presencialmente). Os cancelamentos ou pedidos de reagendamento devem ser comunicados com pelo menos <strong>24 horas de antecedência</strong>. A Renew Garage reserva-se o direito de reagendar serviços mediante aviso prévio ao cliente caso ocorram motivos técnicos ou de força maior.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">3. Preços, Impostos e Pagamentos</h2>
        <p>
          Os valores indicados no website estão expressos em Euros (€) e constituem preços base informativos, podendo variar consoante as dimensões, estado de conservação e nível de sujidade do veículo, sendo o valor final confirmado após inspeção física presencial. Todos os valores estão sujeitos ao regime fiscal e à taxa de IVA legalmente aplicável em vigor à data da faturação, caso aplicável.
        </p>
        <p className="mt-3">
          O pagamento deverá ser efetuado no momento de levantamento/entrega da viatura concluída através dos meios aceites no estabelecimento (Numerário, Multibanco ou MBWay), com emissão da respetiva fatura.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">4. Responsabilidade, Execução e Garantias</h2>
        <p>
          A Renew Garage utiliza produtos certificados e técnicas profissionais adequadas à preservação de cada superfície e componente. Antes do início do serviço, poderá ser efetuado registo do estado prévio da viatura. A Renew Garage não se responsabiliza por:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li>Danos ou fragilidades pré-existentes (ex.: repinturas deficientes, verniz descascado, riscos profundos ou avarias ocultas);</li>
          <li>Objetos pessoais de valor deixados no interior do veículo que não tenham sido previamente retirados pelo cliente.</li>
        </ul>
        <p className="mt-3">
          Aos serviços prestados e eventuais peças substituídas aplicam-se os prazos e regimes de garantia legal previstos na legislação portuguesa em vigor, nomeadamente no <strong>Decreto-Lei n.º 84/2021</strong>, de 18 de outubro (Direitos do Consumidor).
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">5. Propriedade Intelectual e Dados Pessoais</h2>
        <p>
          Todo o conteúdo do website é propriedade da Renew Garage / Marcel Gonçalves Guerreiro. O tratamento dos seus dados pessoais rege-se pela nossa{" "}
          <Link to="/privacidade" className="text-primary hover:underline">
            Política de Privacidade
          </Link>{" "}
          e{" "}
          <Link to="/cookies" className="text-primary hover:underline">
            Política de Cookies
          </Link>.
        </p>
      </section>

      <section id="ral">
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">6. Resolução Alternativa de Litígios de Consumo (RAL)</h2>
        <p>
          Nos termos do artigo 18.º da <strong>Lei n.º 144/2015</strong>, de 8 de setembro, informa-se que, em caso de litígio de consumo, o consumidor pode recorrer a uma das seguintes Entidades de Resolução Alternativa de Litígios (RAL):
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li>
            <strong>CIMAAL — Centro de Informação, Mediação e Arbitragem de Conflitos de Consumo do Algarve</strong> (entidade competente para a área territorial de Tavira): Edifício Ninho de Empresas, Estrada da Penha, 8005-131 Faro | Website:{" "}
            <a href="https://www.consumoalgarve.pt" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              www.consumoalgarve.pt
            </a>
          </li>
          <li>
            <strong>CNIACC — Centro Nacional de Informação e Arbitragem de Conflitos de Consumo</strong> (competência supletiva de âmbito nacional):{" "}
            <a href="https://www.cniacc.pt" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              www.cniacc.pt
            </a>
          </li>
        </ul>
        <p className="mt-3">
          Para mais informações sobre as entidades RAL disponíveis em Portugal, consulte o{" "}
          <a href="https://www.consumidor.gov.pt" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            Portal do Consumidor (www.consumidor.gov.pt)
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">7. Livro de Reclamações Eletrónico</h2>
        <p>
          Em cumprimento do Decreto-Lei n.º 156/2005 e do Decreto-Lei n.º 74/2017, a Renew Garage dispõe de Livro de Reclamações físico nas instalações em Tavira e disponibiliza acesso direto ao{" "}
          <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            Livro de Reclamações Eletrónico (www.livroreclamacoes.pt)
          </a>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">8. Lei Aplicável</h2>
        <p>
          Os presentes Termos e Condições regem-se pela legislação portuguesa. Em caso de litígio judicial, serão competentes os tribunais portugueses territorialmente aplicáveis nos termos da lei.
        </p>
      </section>

      <p className="text-xs text-gray-500 pt-6 border-t border-white/10">
        Última atualização: 27 de novembro de 2026.
      </p>
    </LegalLayout>
  );
}
