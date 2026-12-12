import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { supabase } from "../lib/supabase";
import invitationImage from "../assets/img_3.jpg";
import RoseDecoration from "./RoseDecoration";

function InvitationMessage() {
  const [guestName, setGuestName] = useState("");

  useEffect(() => {
    const fetchGuest = async () => {
      const params = new URLSearchParams(window.location.search);
      const guestId = params.get("guest");

      if (!guestId) return;

      const { data, error } = await supabase
        .from("guests")
        .select("nom")
        .eq("guest_id", guestId)
        .single();

      if (error) {
        console.error("Erreur récupération invité :", error);
        return;
      }

      setGuestName(data.nom);
    };

    fetchGuest();
  }, []);

  return (
    <section
      id="invitation"
      className="bg-white px-6 py-20 md:py-28"
    >
      <div className="max-w-5xl mx-auto">

        {/* IMAGE */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9 }}
        >
          <img
            src={invitationImage}
            alt="Vous êtes invité(e)"
            className="
              w-full
              h-auto
              rounded-[24px]
              object-cover
              border border-[#D4AF37]/20
              shadow-[0_15px_50px_rgba(0,0,0,0.08)]
            "
          />
        </motion.div>

        {/* TEXTE */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-3xl mx-auto text-center mt-14 md:mt-20"
        >

          {/* NOM DE L'INVITÉ */}
          {guestName && (
            <div className="mb-10">

              <p className="
                font-['Poppins']
                text-[13px]
                md:text-[15px]
                tracking-[0.2em]
                uppercase
                text-[#B8962E]
                mb-3
              ">
                Vous êtes invité(e)
              </p>

              <h3 className="
                font-['Cormorant_Garamond']
                text-[28px]
                md:text-[38px]
                font-semibold
                text-[#171717]
              ">
                {guestName}
              </h3>

              <div className="flex justify-center items-center gap-3 mt-5">
                <div className="w-12 h-px bg-[#D4AF37]" />
                <span className="text-[#D4AF37]">✦</span>
                <div className="w-12 h-px bg-[#D4AF37]" />
              </div>

            </div>
          )}

          {/* MESSAGE PRINCIPAL */}
          <p
            className="
              font-['Poppins']
              text-[16px]
              md:text-[18px]
              leading-[2]
              text-[#555555]
              font-light
            "
          >
            C'est avec une immense joie que nous vous annonçons notre union et souhaitons partager avec vous l'un des plus beaux moments de notre vie. Votre présence à nos côtés rendra cette journée encore plus spéciale.
            Nous serions ravis de vous accueillir pour célébrer ensemble l'amour, le bonheur et le début de cette merveilleuse aventure à deux. Votre présence sera pour nous le plus beau des cadeaux.
          </p>

          {/* MESSAGE FINAL */}
          <p
            className="
              font-['Poppins']
              text-[16px]
              md:text-[18px]
              leading-[2]
              text-[#555555]
              font-light
              mt-6
            "
          >
            Venez vivre à nos côtés ces précieux instants de joie,
            d'amour et de célébration.
          </p>

          {/* PETITE SIGNATURE DORÉE */}
          <div className="mt-10 flex justify-center items-center gap-3">
            <div className="w-10 h-px bg-[#D4AF37]" />
            <span className="text-[#B8962E] text-xl">✦</span>
            <div className="w-10 h-px bg-[#D4AF37]" />
          </div>

        </motion.div>
      </div>

      {/* ROSE HORIZONTALE AU BAS DE LA PAGE */}
      <div className="relative z-10 w-full mt-auto">
        <RoseDecoration />
      </div>

    </section>
  );
}

export default InvitationMessage;