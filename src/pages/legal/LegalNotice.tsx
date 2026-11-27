import LegalLayout from "../../components/LegalLayout";

export default function LegalNotice() {
  return (
    <LegalLayout title="Aviso Legal">
      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">1. Identificação do Prestador de Serviços</h2>
        <p>
          Em cumprimento do disposto no artigo 10.º do Decreto-Lei n.º 7/2004, de 7 de janeiro (Lei do Comércio Eletrónico), e demais legislação aplicável em Portugal, informa-se que o presente website (<strong>renewgarage.pt</strong>) é detido e operado por:
        </p>
        <ul className="list-disc pl-6 mt-4 space-y-2">
          <li><strong>Titular / Entidade Responsável:</strong> Marcel Gonçalves Guerreiro</li>
          <li><strong>Designação Comercial:</strong> Renew Garage</li>
          <li><strong>NIF / Identificação Fiscal:</strong> PT 246110830</li>
          <li><strong>Morada do Estabelecimento:</strong> Parque Empresarial de Tavira, Lote 117, 8800-218 Tavira, Algarve, Portugal</li>
          <li><strong>E-mail:</strong>{" "}
            <a href="mailto:info.renewgarage@gmail.com" className="text-primary hover:underline">
              info.renewgarage@gmail.com
            </a>
          </li>
          <li><strong>Telefone:</strong>{" "}
            <a href="tel:+351933503103" className="text-primary hover:underline">
              +351 933 503 103
            </a>{" "}
            <span className="text-gray-500 text-xs">(Chamada para a rede móvel nacional — DL n.º 59/2021)</span>
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">2. Atividade e Serviços</h2>
        <p>
          A Renew Garage dedica-se à prestação de serviços presenciais de detalhe automóvel (car detailing), lavagem técnica, correção e polimento de pintura, proteção cerâmica, higienização de interiores e serviços de mecânica rápida e preventiva nas suas instalações em Tavira.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">3. Propriedade Intelectual</h2>
        <p>
          Todos os conteúdos presentes neste website, incluindo textos, fotografias, vídeos, logótipos, marcas, gráficos e código-fonte, são propriedade da Renew Garage / Marcel Gonçalves Guerreiro ou utilizados com a devida autorização, estando protegidos pelo Código do Direito de Autor e dos Direitos Conexos e pelo Código da Propriedade Industrial. É proibida a sua reprodução, distribuição ou utilização comercial sem consentimento prévio por escrito.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">4. Responsabilidade pelos Conteúdos e Ligações Externas</h2>
        <p>
          A Renew Garage procura manter toda a informação do website atualizada e rigorosa. Os preços e descrições de serviços apresentados têm caráter informativo, dependendo o valor final da avaliação física do veículo. O website contém ligações para plataformas externas (tais como WhatsApp, Google Maps, Instagram, Facebook e Livro de Reclamações Eletrónico), sobre as quais a Renew Garage não exerce controlo nem assume responsabilidade pelos respetivos conteúdos ou políticas.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">5. Livro de Reclamações e Resolução de Litígios</h2>
        <p>
          Em conformidade com o Decreto-Lei n.º 156/2005 e a Lei n.º 144/2015, o consumidor dispõe de Livro de Reclamações físico no estabelecimento e de acesso direto ao{" "}
          <a href="https://www.livroreclamacoes.pt/Inicio/" target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
            Livro de Reclamações Eletrónico
          </a>
          , bem como do direito de recorrer a Entidades de Resolução Alternativa de Litígios de Consumo (CIMAAL — Algarve ou CNIACC). Consulte os nossos{" "}
          <a href="/termos" className="text-primary hover:underline">Termos e Condições</a> para mais informações.
        </p>
      </section>

      <p className="text-xs text-gray-500 pt-6 border-t border-white/10">
        Última atualização: 27 de novembro de 2026.
      </p>
    </LegalLayout>
  );
}
