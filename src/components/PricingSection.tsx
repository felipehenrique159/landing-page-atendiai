import { motion } from "framer-motion";
import { Check, X } from "lucide-react";

const PricingSection = () => (
  <section className="section-padding bg-muted/30">
    <div className="container mx-auto max-w-4xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Mais eficiente que uma equipe,{" "}
          <span className="gradient-text">por uma fração do custo.</span>
        </h2>
        <p className="text-muted-foreground mt-4">
          O valor depende da complexidade do seu negócio.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="grid md:grid-cols-2 gap-8"
      >
        {/* Estagiário */}
        <div className="glass-card rounded-2xl p-8 border-destructive/20">
          <h3 className="text-lg font-bold text-foreground mb-6">Estagiário / Secretária</h3>
          <p className="text-3xl font-extrabold text-foreground">R$ 1.500+<span className="text-base font-normal text-muted-foreground">/mês</span></p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {["Horário comercial apenas", "Férias e faltas", "Treinamento constante", "Erros humanos"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <X size={16} className="text-destructive shrink-0" /> {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Atendi */}
        <div id="orcamento" className="glass-card rounded-2xl p-8 glow-cyan relative overflow-hidden">
          <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-xs font-bold px-4 py-1 rounded-bl-xl">
            RECOMENDADO
          </div>
          <h3 className="text-lg font-bold text-foreground mb-6">Atendi AI</h3>
          <p className="text-3xl font-extrabold gradient-text">Sob Consulta</p>
          <ul className="mt-6 space-y-3 text-sm text-muted-foreground">
            {["Disponível 24/7", "Sem férias, sem faltas", "Aprendizado contínuo", "Respostas consistentes"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Check size={16} className="text-primary shrink-0" /> {t}
              </li>
            ))}
          </ul>
          <a
            href="https://wa.me/5511991597929?text=Ol%C3%A1%2C%20gostaria%20de%20mais%20informa%C3%A7%C3%B5es%20sobre%20a%20solu%C3%A7%C3%A3o%20da%20Atendi"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary-glow mt-8 block text-center text-sm"
          >
            Solicitar Orçamento Personalizado
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default PricingSection;
