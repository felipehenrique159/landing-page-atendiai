import { motion } from "framer-motion";


const VideoSection = () => (
  <section id="demo" className="section-padding bg-muted/30">
    <div className="container mx-auto">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="text-center mb-12"
      >
        <h2 className="text-3xl md:text-4xl font-bold text-foreground">
          Veja a Atendi <span className="gradient-text">em ação</span>
        </h2>
        <p className="text-muted-foreground mt-4">
          Veja a Atendi em ação conversando com um cliente real.
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-4xl mx-auto"
      >
        <div className="gradient-border rounded-2xl max-w-md mx-auto">
          <div className="bg-card rounded-[14px] aspect-[9/16] overflow-hidden">
            <iframe
              src="https://www.youtube.com/embed/kfMTC629SPc"
              title="Atendi AI Demo"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        </div>
        <div className="text-center mt-8">
          <a href="#orcamento" className="btn-primary-glow text-sm md:text-base whitespace-nowrap">
            Quero Automatizar Meu Negócio
          </a>
        </div>
      </motion.div>
    </div>
  </section>
);

export default VideoSection;
