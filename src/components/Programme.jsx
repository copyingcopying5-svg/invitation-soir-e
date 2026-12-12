import { motion } from "framer-motion";
import RoseDecoration from "./RoseDecoration";
import {
  FaMapMarkerAlt,
  FaClock,
} from "react-icons/fa";

function Location() {
  const locations = [
    {
      type: "Mariage religieux",
      time : "12H30",
      title: "Centre Missionnaire Philadelphie Plateau Karavia",
      address: "23, Av. Pondamali, Q. Mukunto, C. Annexe, Ville de Lubumbashi",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=Eglise+Discipolat+Avenue+Tshimanga+Golf+Faustin+Lubumbashi",
    },
    {
      type: "Soirée",
      time : "18H00",
      title: "Chapiteau Le Lotus",
      address:
        "Av. Général Muyumba, Q. Golf Kabulameshi C. Annexe, Ville de Lubumbashi. Réf : Kasuk-Près de Kin marché",
      theme: "Gala (Chic et élégant)",
      mapsUrl:
        "https://www.google.com/maps/search/?api=1&query=2+croisement+avenues+Munua+Dikuku+Golf+Meteo+Faustin+Lubumbashi",
    },
  ];

  const program = [
    { time: "18H00", title: "Arrivée et installation des invités" },
    { time: "18H45", title: "Entrée des mariés" },
    { time: "19H15", title: "Coupure du gateau" },
    { time: "20H00", title: "Ouverture de bal" },
    { time: "20H45", title: "Remise des cadeaux" },
    { time: "21H30", title: "Buffet, Musique et danse" },
  ];

  return (
    <section className="bg-white text-[#171717]">

      {/* LIEUX DE CÉLÉBRATION */}
      <div id="lieux" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-[#B8962E] uppercase tracking-[4px] text-xs sm:text-sm mb-4">
              Nos lieux de rencontre
            </p>

            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl md:text-6xl font-semibold text-[#171717] mb-5">
              Les lieux de notre célébration
            </h2>

            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37]">✦</span>
              <div className="w-12 h-px bg-[#D4AF37]" />
            </div>

            <p className="text-gray-500 max-w-2xl mx-auto leading-7">
              Retrouvez facilement les différents lieux où nous aurons
              la joie de partager ces moments avec vous.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-8 max-w-5xl mx-auto">

            {locations.map((location, index) => (
              <motion.div
                key={location.type}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="group relative bg-white border border-[#D4AF37]/30 rounded-3xl p-8 sm:p-10 shadow-[0_8px_35px_rgba(0,0,0,0.05)] hover:shadow-[0_15px_40px_rgba(212,175,55,0.15)] transition-all duration-300"
              >
                <div className="absolute top-0 left-8 right-8 h-1 bg-gradient-to-r from-[#B8962E] via-[#E5C76B] to-[#B8962E] rounded-b-full" />

                <div className="w-16 h-16 mx-auto mb-7 rounded-full bg-[#D4AF37]/10 flex items-center justify-center group-hover:bg-[#171717] transition-colors duration-300">
                  <FaMapMarkerAlt className="text-[#B8962E] text-2xl group-hover:text-[#D4AF37] transition-colors" />
                </div>

                <p className="text-[#B8962E] uppercase tracking-[3px] text-xs text-center mb-3">
                  {location.type}
                </p>

                <p className="text-[#B8962E] uppercase tracking-[3px] text-xs text-center mb-3">
                  {location.time}
                </p>

                <h3 className="font-['Cormorant_Garamond'] text-3xl sm:text-4xl font-semibold text-[#171717] text-center mb-5">
                  {location.title}
                </h3>

                <div className="w-12 h-px bg-[#D4AF37] mx-auto mb-5" />

                <p className="text-gray-500 text-center leading-7 mb-6">
                  {location.address}
                </p>

                {location.theme && (
                  <div className="text-center mb-7 bg-[#FAF8F1] rounded-xl py-4">
                    <p className="text-xs uppercase tracking-[2px] text-gray-400 mb-2">
                      Thème de la soirée
                    </p>
                    <p className="font-['Cormorant_Garamond'] text-2xl italic font-semibold text-[#B8962E]">
                      {location.theme}
                    </p>
                  </div>
                )}
              </motion.div>
            ))}

          </div>
        </div>
      </div>

      {/* LOCALISATION GPS */}
      <section className="py-20 px-6 bg-white">
        <div id="localisation" className="max-w-5xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-10"
          >
            <p className="text-[#B8962E] uppercase tracking-[4px] text-xs sm:text-sm mb-4">
              Retrouvez-nous
            </p>

            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl md:text-6xl font-semibold text-[#171717] mb-5">
              Localisation de la soirée
            </h2>

            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37]">✦</span>
              <div className="w-12 h-px bg-[#D4AF37]" />
            </div>

            <p className="text-gray-500 max-w-2xl mx-auto leading-7">
              Voici la localisation GPS du lieu de la soirée.
            </p>
          </motion.div>

          {/* CARTE GPS */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="overflow-hidden rounded-3xl border border-[#D4AF37]/30 shadow-[0_10px_40px_rgba(0,0,0,0.07)]"
          >
            <iframe
              src="https://www.google.com/maps?q=-11.664937287428435,27.442244595770685&output=embed"
              title="Lieu de la réception"
              width="100%"
              height="450"
              style={{ border: 0 }}
              loading="lazy"
              allowFullScreen
              referrerPolicy="no-referrer-when-downgrade"
            />
          </motion.div>

          {/* BOUTON GOOGLE MAPS */}
          <div className="text-center mt-7">
            <a
              href="https://www.google.com/maps/search/?api=1&query=-11.664937287428435,27.442244595770685"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-3 bg-[#171717] hover:bg-[#D4AF37] text-white hover:text-[#171717] px-8 py-4 rounded-full transition-all duration-300 text-sm shadow-md"
            >
              Voir l'itinéraire sur Google Maps
              <span>↗</span>
            </a>
          </div>

          <div className="relative z-10 w-full mt-auto">
            <RoseDecoration />
          </div>

        </div>
      </section>

      {/* PROGRAMME */}
      <div id="programme" className="py-24 px-6 bg-[#FAF9F5]">
        <div className="max-w-5xl mx-auto">

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <p className="text-[#B8962E] uppercase tracking-[4px] text-xs sm:text-sm mb-4">
              Programme de la soirée
            </p>

            <h2 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl md:text-6xl font-semibold text-[#171717] mb-5">
              Déroulement de la soirée
            </h2>

            <div className="flex justify-center items-center gap-3 mb-6">
              <div className="w-12 h-px bg-[#D4AF37]" />
              <span className="text-[#D4AF37]">✦</span>
              <div className="w-12 h-px bg-[#D4AF37]" />
            </div>

            <p className="text-gray-500 max-w-2xl mx-auto leading-7">
              Nous avons préparé plusieurs moments
              pour rendre cette soirée inoubliable.
            </p>
          </motion.div>

          {/* CHRONOLOGIE */}
          <div className="relative">

            <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-[#D4AF37]/60 md:-translate-x-1/2" />

            <div className="space-y-10">
              {program.map((event, index) => {
                const isLeft = index % 2 === 0;

                return (
                  <motion.div
                    key={`${event.time}-${event.title}`}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{
                      duration: 0.5,
                      delay: index * 0.08,
                    }}
                    className="relative grid md:grid-cols-2 gap-8"
                  >

                    {/* POINT CENTRAL */}
                    <div className="absolute left-4 md:left-1/2 top-8 w-4 h-4 bg-[#D4AF37] border-[3px] border-[#F2E5B5] rounded-full -translate-x-1/2 z-10" />

                    {/* CONTENU */}
                    <div
                      className={`
                        ${
                          isLeft
                            ? "md:text-right md:pr-12"
                            : "md:col-start-2 md:pl-12"
                        }
                        pl-12
                      `}
                    >
                      <div className="bg-white border border-[#D4AF37]/25 rounded-2xl p-6 shadow-[0_5px_25px_rgba(0,0,0,0.04)] hover:shadow-[0_8px_30px_rgba(212,175,55,0.12)] transition-all">

                        <div className={`flex items-center gap-3 mb-3 ${isLeft ? "md:justify-end" : ""}`}>
                          <FaClock className="text-[#B8962E]" />

                          <span className="text-[#B8962E] font-semibold tracking-[2px] text-sm">
                            {event.time}
                          </span>
                        </div>

                        <h3 className="font-['Cormorant_Garamond'] text-2xl sm:text-3xl font-semibold text-[#171717]">
                          {event.title}
                        </h3>

                      </div>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* THÈME */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mt-20 rounded-3xl bg-white border border-[#D4AF37]/30 p-10 sm:p-14 text-center shadow-[0_8px_35px_rgba(0,0,0,0.05)]"
          >
            <div id="dress-code" className="w-14 h-14 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-5">
              <span className="text-[#B8962E] text-2xl">✦</span>
            </div>

            <p className="text-[#B8962E] uppercase tracking-[4px] text-xs sm:text-sm mb-4">
              Dress code
            </p>

            <h3 className="font-['Cormorant_Garamond'] text-4xl sm:text-5xl md:text-6xl italic font-semibold text-[#171717]">
              Noir et doré
            </h3>

            <div className="flex justify-center gap-3 mt-7">
              <div className="w-8 h-8 rounded-full bg-[#000000]" />
              <div className="w-8 h-8 rounded-full bg-[#D4AF37]" />
              <div className="w-8 h-8 rounded-full bg-[#C5A028]" />
              <div className="w-8 h-8 rounded-full bg-[#996515] border border-gray-200" />
            </div>

          </motion.div>

          <div className="relative z-10 w-full mt-auto">
            <RoseDecoration />
          </div>

        </div>
      </div>

    </section>
  );
}

export default Location;