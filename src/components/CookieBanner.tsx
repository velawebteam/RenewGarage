import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import { X } from "lucide-react";

const COOKIE_CONSENT_KEY = "renew_garage_cookie_consent";

export const openCookieSettings = () => {
  window.dispatchEvent(new CustomEvent("open-cookie-settings"));
};

export default function CookieBanner() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(COOKIE_CONSENT_KEY);
      if (!saved) {
        setVisible(true);
      }
    } catch {
      setVisible(true);
    }

    const handleOpen = () => setVisible(true);
    window.addEventListener("open-cookie-settings", handleOpen);
    return () => window.removeEventListener("open-cookie-settings", handleOpen);
  }, []);

  const savePreference = (status: "accepted" | "rejected") => {
    try {
      localStorage.setItem(
        COOKIE_CONSENT_KEY,
        JSON.stringify({
          status,
          updatedAt: new Date().toISOString(),
        })
      );
    } catch {
      // Ignore storage restrictions
    }
    setVisible(false);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          role="dialog"
          aria-live="polite"
          aria-label="Gestão de Cookies e Privacidade"
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-50 bg-zinc-950/95 backdrop-blur-md border border-white/15 p-5 shadow-2xl"
        >
          <div className="flex items-start justify-between gap-4 mb-3">
            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-white">
              Cookies & Privacidade
            </h3>
            <button
              type="button"
              onClick={() => savePreference("rejected")}
              aria-label="Fechar e recusar cookies não essenciais"
              className="text-gray-500 hover:text-white transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <p className="text-xs text-gray-400 leading-relaxed mb-4">
            Utilizamos apenas armazenamento estritamente necessário para o funcionamento do site e recursos externos para exibição de conteúdos. Pode aceitar ou recusar cookies não essenciais em qualquer momento. Saiba mais na nossa{" "}
            <Link to="/cookies" className="text-primary hover:underline font-semibold">
              Política de Cookies
            </Link>{" "}
            e{" "}
            <Link to="/privacidade" className="text-primary hover:underline font-semibold">
              Política de Privacidade
            </Link>
            .
          </p>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              type="button"
              onClick={() => savePreference("rejected")}
              className="flex-1 py-2.5 px-4 border border-white/20 hover:border-white text-white text-[10px] font-black uppercase tracking-[0.15em] transition-colors cursor-pointer"
            >
              Rejeitar Não Essenciais
            </button>
            <button
              type="button"
              onClick={() => savePreference("accepted")}
              className="flex-1 py-2.5 px-4 bg-white hover:bg-primary text-black hover:text-white text-[10px] font-black uppercase tracking-[0.15em] transition-colors cursor-pointer"
            >
              Aceitar Todos
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
