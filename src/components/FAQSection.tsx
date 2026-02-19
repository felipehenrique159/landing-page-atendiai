import { motion } from "framer-motion";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const faqs = [
  {
    q: "Serve para o meu negócio?",
    a: "Se você atende clientes pelo WhatsApp — clínicas, petshops, salões, academias, restaurantes — a Atendi foi feita para você. Configuramos a IA sob medida para o seu segmento.",
  },
  {
    q: "É difícil de configurar?",
    a: "Depende da complexidade. Se o negócio tem uma lista de serviços e/ou itens bem objetivos, preços e horários bem definidos e não possui muita personalização, a configuração pode levar de 1 a 2 semanas.",
  },
  {
    q: "Funciona 24 horas?",
    a: "Sim! A Atendi funciona 24 horas por dia, 7 dias por semana, incluindo feriados. Seu cliente nunca ficará sem resposta.",
  },
];

const FAQSection = () => (
  <section id="faq" className="section-padding">
    <div className="container mx-auto max-w-2xl">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Perguntas <span className="gradient-text">frequentes</span>
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, i) => (
            <AccordionItem
              key={i}
              value={`item-${i}`}
              className="glass-card rounded-xl px-6 border-none"
            >
              <AccordionTrigger className="text-left font-semibold text-foreground hover:no-underline">
                {faq.q}
              </AccordionTrigger>
              <AccordionContent className="text-muted-foreground leading-relaxed">
                {faq.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </motion.div>
    </div>
  </section>
);

export default FAQSection;
