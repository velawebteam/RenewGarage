import { motion } from "motion/react";
import { ChevronLeft } from "lucide-react";
import { Link, useLocation } from "react-router-dom";
import React from "react";

const legalLinks = [
  { label: "Aviso Legal", path: "/aviso-legal" },
  { label: "Política de Privacidade", path: "/privacidade" },
  { label: "Termos e Condições", path: "/termos" },
  { label: "Política de Cookies", path: "/cookies" },
];

const LegalLayout: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => {
  const location = useLocation();

  return (
    <div className="bg-background text-white selection:bg-primary selection:text-white pt-20 pb-24">
      <main className="container mx-auto px-6 pt-16 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 hover:text-primary transition-colors mb-10"
          >
            <ChevronLeft className="w-4 h-4" />
            Voltar ao Início
          </Link>

          <div className="border-l-8 border-primary pl-8 mb-10">
            <h1 className="text-4xl md:text-6xl font-black uppercase tracking-tighter leading-none">{title}</h1>
          </div>

          <div className="flex flex-wrap gap-3 mb-12 pb-6 border-b border-white/10">
            {legalLinks.map((item) => {
              const isActive = location.pathname.replace(/\/$/, "") === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 text-[10px] font-black uppercase tracking-[0.15em] border transition-colors ${
                    isActive
                      ? "bg-primary border-primary text-white"
                      : "border-white/10 text-gray-400 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </div>

          <div className="prose prose-invert prose-sm max-w-none space-y-8 text-gray-400 font-medium leading-relaxed">
            {children}
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default LegalLayout;
