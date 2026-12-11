import { motion } from "framer-motion";
import { FaQrcode } from "react-icons/fa";
import { QRCodeSVG } from "qrcode.react";

function RSVP({ guestName = "Jean-Pierre", table = "Table 12" }) {

  // Informations qui seront plus tard récupérées depuis la base de données
  const qrData = JSON.stringify({
    name: guestName,
    table: table,
  });

  return (
    <section
      id="confirmation"
      className="
        py-24
        px-6
        bg-[#faf8f5]
      "
    >
      <div className="max-w-xl mx-auto text-center">

        {/* PETIT TITRE */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="
            text-[#c8a54d]
            uppercase
            tracking-[4px]
            text-xs
            mb-5
          "
        >
          Votre invitation
        </motion.p>


        {/* TITRE */}

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="
            text-4xl
            md:text-5xl
            text-gray-800
            mb-5
          "
        >
          Cher {guestName}
        </motion.h2>


        {/* MESSAGE */}

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="
            text-gray-500
            leading-7
            max-w-md
            mx-auto
            mb-10
          "
        >
          Nous sommes heureux de vous compter
          parmi nos invités et de partager avec
          vous ces moments précieux.
        </motion.p>


        {/* CARTE QR */}

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="
            bg-white
            rounded-3xl
            shadow-xl
            p-8
            md:p-10
            mx-auto
            max-w-sm
          "
        >

          {/* ICÔNE */}

          <div
            className="
              w-12
              h-12
              mx-auto
              rounded-full
              bg-[#faf8f5]
              flex
              items-center
              justify-center
              text-[#c8a54d]
              mb-5
            "
          >
            <FaQrcode className="text-xl" />
          </div>


          {/* TITRE QR */}

          <h3 className="
            text-xl
            text-gray-800
            mb-2
          ">
            Votre accès à la soirée
          </h3>


          <p className="
            text-sm
            text-gray-400
            mb-7
          ">
            Présentez ce QR code à votre arrivée.
          </p>


          {/* QR CODE */}

          <div className="
            inline-block
            bg-white
            p-4
            rounded-2xl
            border
            border-gray-100
          ">
            <QRCodeSVG
              value={qrData}
              size={220}
              level="H"
              includeMargin={true}
            />
          </div>


          {/* INFORMATIONS INVITÉ */}

          <div className="mt-7">

            <p className="
              text-lg
              font-medium
              text-gray-800
            ">
              {guestName}
            </p>

            <p className="
              text-sm
              text-[#c8a54d]
              mt-1
              font-medium
            ">
              {table}
            </p>

          </div>

        </motion.div>


        {/* MESSAGE FINAL */}

        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="
            mt-10
            text-gray-400
            text-sm
            italic
          "
        >
          Au plaisir de vous retrouver pour célébrer
          ensemble ce jour si particulier.
        </motion.p>

      </div>
    </section>
  );
}

export default RSVP;