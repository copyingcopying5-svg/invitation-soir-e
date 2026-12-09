
import { motion } from "framer-motion";
import img1 from "../assets/img_1.jpg";
import RoseDecoration from "./RoseDecoration";

function Hero() {
  return (
    <section
      id="accueil"
      className="relative min-h-screen flex flex-col items-center justify-between overflow-hidden"
    >
      {/* Image de fond */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage: `url(${img1})`,
        }}
      ></div>

      {/* Voile sombre */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Contenu */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        className="relative z-10 flex-1 flex items-center justify-center text-center text-white px-6"
      >
        <h1 className="text-6xl md:text-8xl font-bold">
          JAMES
          <br /><br />
          &
          <br /><br />
          MARIE-ANGE
        </h1>
      </motion.div>

    </section>
  );
}

export default Hero;