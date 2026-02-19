import { motion } from "framer-motion";
import calendarImg from "@/assets/robot-calendar.jpeg";
import zenImg from "@/assets/robot-zen.jpeg";
import thumbsImg from "@/assets/robot-thumbsup.jpeg";
import sleepImg from "@/assets/robot-sleeping.jpeg";

const features = [
  {
    title: "Agendamento Inteligente",
    desc: "Integrado ao seu calendário. Seu cliente escolhe o melhor horário e recebe confirmação automática pelo WhatsApp.",
    img: calendarImg,
    alt: "Robô Atendi com calendário",
  },
  {
    title: "Respostas Humanizadas",
    desc: "Não parece um robô, parece sua melhor secretária. A IA entende contexto, gírias e responde com naturalidade.",
    img: zenImg,
    alt: "Robô Atendi respondendo mensagens",
  },
  {
    title: "Configuração Personalizada",
    desc: "Treinada especificamente para o seu negócio. Conhece seus serviços, preços e regras como ninguém.",
    img: thumbsImg,
    alt: "Robô Atendi personalizado",
  },
  {
    title: "Trabalha Enquanto Você Dorme",
    desc: "Nosso robô atende seus clientes 24 horas por dia, 7 dias por semana. Mesmo enquanto você descansa, a Atendi está fechando negócios.",
    img: sleepImg,
    alt: "Robô Atendi trabalhando enquanto você dorme",
  },
];

const FeaturesSection = () => (
  <section id="funcionalidades" className="section-padding">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-20"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Funcionalidades que <span className="gradient-text">transformam</span> seu negócio
        </h2>
      </motion.div>

      <div className="space-y-24">
        {features.map((f, i) => {
          const reversed = i % 2 !== 0;
          return (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className={`grid lg:grid-cols-2 gap-12 items-center ${reversed ? "lg:direction-rtl" : ""}`}
            >
              <div className={reversed ? "lg:order-2" : ""}>
                <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-4">{f.title}</h3>
                <p className="text-muted-foreground text-lg leading-relaxed">{f.desc}</p>
              </div>
              <div className={`flex justify-center ${reversed ? "lg:order-1" : ""}`}>
                <img
                  src={f.img}
                  alt={f.alt}
                  className="rounded-2xl max-w-sm w-full shadow-xl"
                />
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
