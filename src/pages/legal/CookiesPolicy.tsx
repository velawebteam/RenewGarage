import { Link } from "react-router-dom";
import LegalLayout from "../../components/LegalLayout";
import { openCookieSettings } from "../../components/CookieBanner";

export default function CookiesPolicy() {
  return (
    <LegalLayout title="Política de Cookies">
      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">1. O que são Cookies e Armazenamento Local?</h2>
        <p>
          Cookies são pequenos ficheiros de texto armazenados no seu navegador quando visita um website. De forma semelhante, o armazenamento local (<em>localStorage</em>) permite guardar preferências técnicas diretamente no dispositivo do utilizador. A utilização destas tecnologias em Portugal rege-se pela <strong>Lei n.º 41/2004</strong> (alterada pela Lei n.º 46/2012) e pelo <strong>RGPD</strong>.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">2. Que Cookies e Tecnologias Utilizamos?</h2>
        <p>Este website adota uma política minimalista de recolha de dados e utiliza apenas:</p>
        <ul className="list-disc pl-6 mt-4 space-y-3">
          <li>
            <strong>Cookies / Armazenamento Estritamente Necessários (Técnicos):</strong> Utilizados exclusivamente para assegurar o correto funcionamento técnico da página e memorizar a sua escolha de consentimento no banner de cookies (chave <code className="text-white">renew_garage_cookie_consent</code>). Estes dados não identificam o utilizador pessoalmente e não requerem consentimento prévio nos termos da lei.
          </li>
          <li>
            <strong>Recursos e Ligações de Terceiros:</strong> O website carrega tipografias (Google Fonts) e imagens alojadas externamente (Google Drive) e disponibiliza ligações externas para serviços de terceiros (WhatsApp, Google Maps, Instagram, Facebook e Livro de Reclamações). Ao clicar nessas ligações externas ou interagir com essas plataformas, poderão ser definidos cookies próprios dessas entidades, os quais são regidos pelas respetivas políticas de privacidade e cookies.
          </li>
        </ul>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">3. Gestão e Alteração de Preferências</h2>
        <p>
          Pode alterar ou retirar o seu consentimento de cookies a qualquer momento clicando no botão abaixo para reabrir o painel de preferências:
        </p>
        <div className="mt-4">
          <button
            type="button"
            onClick={openCookieSettings}
            className="bg-white hover:bg-primary text-black hover:text-white px-6 py-3 text-[10px] font-black uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            Gerir Preferências de Cookies
          </button>
        </div>
        <p className="mt-4">
          Pode igualmente bloquear ou eliminar cookies através das definições do seu navegador (Google Chrome, Safari, Mozilla Firefox, Microsoft Edge). A desativação total de armazenamento local pode impedir a memorização da sua escolha no banner informativo.
        </p>
      </section>

      <section>
        <h2 className="text-xl font-bold text-white uppercase tracking-wider mb-4 mt-8">4. Mais Informações</h2>
        <p>
          Para mais detalhes sobre como tratamos os seus dados pessoais e quem é o responsável pelo tratamento, consulte a nossa{" "}
          <Link to="/privacidade" className="text-primary hover:underline">
            Política de Privacidade
          </Link>{" "}
          ou o nosso{" "}
          <Link to="/aviso-legal" className="text-primary hover:underline">
            Aviso Legal
          </Link>.
        </p>
      </section>

      <p className="text-xs text-gray-500 pt-6 border-t border-white/10">
        Última atualização: 27 de novembro de 2026.
      </p>
    </LegalLayout>
  );
}
