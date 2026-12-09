
import { motion } from "framer-motion";
import rose from "../assets/roses.png";

function RoseDecoration() {
  return (
    <div className="w-full flex justify-center items-center mt-8 pb-2 overflow-visible pointer-events-none">
      <motion.img
        src={rose}
        alt=""
        aria-hidden="true"
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2 }}
        className="
          block
          w-[125px]
          sm:w-[155px]
          md:w-[180px]
          h-auto
          rotate-90
          object-contain
        "
      />
    </div>
  );
}

export default RoseDecoration;