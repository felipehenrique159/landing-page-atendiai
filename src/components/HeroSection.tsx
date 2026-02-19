import { motion } from "framer-motion";
import robotImg from "@/assets/robo_whatsapp.jpeg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center section-padding pt-32 overflow-hidden">
      {/* Background gradient blobs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
      <div className="absolute bottom-20 right-1/4 w-80 h-80 bg-secondary/10 rounded-full blur-3xl" />

      <div className="container mx-auto">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold leading-tight text-foreground">
              Atendimento Automático e Humanizado no WhatsApp{" "}
              <span className="gradient-text">24/7.</span>
            </h1>
            <p className="mt-6 text-lg text-muted-foreground max-w-xl leading-relaxed">
              Aumente suas vendas e agendamentos enquanto você dorme. A inteligência artificial que entende seu cliente e fecha negócios para Clínicas, Petshops e Salões.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#orcamento" className="btn-primary-glow text-sm md:text-base whitespace-nowrap">
                Quero Automatizar Meu Negócio
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="flex justify-center"
          >
            <div className="relative">
              <div className="absolute inset-0 rounded-3xl glow-gradient" />
              <img
                src={robotImg}
                alt="Robô Atendi segurando ícone do WhatsApp"
                className="relative rounded-3xl w-full max-w-md animate-float"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
