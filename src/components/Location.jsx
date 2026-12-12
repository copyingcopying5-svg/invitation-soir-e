import { motion } from "framer-motion";

function Location() {
  // Coordonnées GPS du lieu de réception
  const latitude = -11.664937287428435;
  const longitude = 27.442244595770685;

  // Coordonnées au format latitude,longitude
  const coordinates = `${latitude},${longitude}`;

  // Carte intégrée
  const mapsUrl = `https://www.google.com/maps?q=${coordinates}&z=17&output=embed`;

  // Itinéraire vers les coordonnées GPS exactes
  const googleMapsLink = `https://www.google.com/maps/dir/?api=1&destination=${coordinates}`;

  return (
    <section
      id="lieux"
      className="py-24 px-6 bg-white"
    >
      <div className="max-w-4xl mx-auto">

        {/* TITRE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-10"
        >
          <p className="font-['Poppins'] text-[#B8962E] uppercase tracking-[4px] text-xs mb-3">
            Nous vous attendons
          </p>

          <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl text-[#171717] font-semibold">
            Retrouvez notre lieu de célébration
          </h2>

          <div className="flex items-center justify-center gap-3 mt-5">
            <div className="w-12 h-px bg-[#D4AF37]" />
            <span className="text-[#D4AF37]">✦</span>
            <div className="w-12 h-px bg-[#D4AF37]" />
          </div>
        </motion.div>

        {/* CARTE GOOGLE MAPS */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-[28px] bg-white border border-[#D4AF37]/40 shadow-[0_10px_40px_rgba(0,0,0,0.08)]"
        >
          <iframe
            key={coordinates}
            src={mapsUrl}
            title="Localisation GPS du lieu de réception"
            width="100%"
            height="451"
            style={{ border: 0 }}
            loading="lazy"
            allowFullScreen
            referrerPolicy="no-referrer-when-downgrade"
          />
        </motion.div>

        {/* BOUTON GOOGLE MAPS */}
        <div className="text-center mt-8">
          <a
            href={googleMapsLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-3 bg-[#171717] hover:bg-[#333333] text-[#D4AF37] px-8 py-4 rounded-full shadow-lg transition-all duration-300 font-['Poppins'] text-xs sm:text-sm tracking-wider"
          >
            <span>Obtenir l'itinéraire</span>
            <span className="text-lg">↗</span>
          </a>
        </div>

      </div>
    </section>
  );
}

export default Location;