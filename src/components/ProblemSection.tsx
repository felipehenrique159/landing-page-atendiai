import { motion } from "framer-motion";
import { Clock, Zap, Brain } from "lucide-react";

const cards = [
  {
    icon: Clock,
    title: "Pare de perder clientes por demora na resposta.",
    desc: "Cada minuto sem resposta é uma venda perdida. Atendi responde instantaneamente.",
  },
  {
    icon: Zap,
    title: "Agendamentos e dúvidas respondidas instantaneamente.",
    desc: "Seu cliente agenda, tira dúvidas e recebe confirmações sem esperar.",
  },
  {
    icon: Brain,
    title: "Foco no que importa: deixe a IA cuidar da repetição.",
    desc: "Libere sua equipe para o que realmente exige atenção humana.",
  },
];

const ProblemSection = () => (
  <section className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-16"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Por que sua empresa precisa da <span className="gradient-text">Atendi?</span>
        </h2>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-8">
        {cards.map((card, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: i * 0.15 }}
            className="glass-card rounded-2xl p-8 hover:glow-cyan transition-shadow duration-500"
          >
            <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5">
              <card.icon className="text-primary" size={24} />
            </div>
            <h3 className="text-lg font-bold text-foreground mb-3">{card.title}</h3>
            <p className="text-muted-foreground text-sm leading-relaxed">{card.desc}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default ProblemSection;
