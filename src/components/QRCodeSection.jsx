import { useEffect, useState } from "react";
import { QRCodeCanvas } from "qrcode.react";
import QRCode from "qrcode";
import jsPDF from "jspdf";

import { supabase } from "../lib/supabase";
import invitationModel from "../assets/invitation-model1.jpg";
import RoseDecoration from "./RoseDecoration";

function QRCodeSection() {
  const [guest, setGuest] = useState(null);
  const [loading, setLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState("");
  const [generatingPdf, setGeneratingPdf] = useState(false);

  useEffect(() => {
    const loadGuest = async () => {
      try {
        const params = new URLSearchParams(window.location.search);
        const guestId = params.get("guest");

        if (!guestId) {
          setErrorMessage(
            "Aucun invité n'a été identifié dans ce lien."
          );
          setLoading(false);
          return;
        }

        const { data, error } = await supabase
          .from("guests")
          .select("guest_id, nom, table")
          .eq("guest_id", guestId)
          .single();

        if (error) {
          console.error("Erreur Supabase :", error);

          setErrorMessage(
            "Impossible de récupérer les informations de votre invitation."
          );

          setLoading(false);
          return;
        }

        setGuest(data);
      } catch (error) {
        console.error(error);

        setErrorMessage(
          "Une erreur est survenue lors du chargement de votre invitation."
        );
      } finally {
        setLoading(false);
      }
    };

    loadGuest();
  }, []);

  // --------------------------------------------------
  // GÉNÉRATION DU PDF
  // --------------------------------------------------

  const downloadPDF = async () => {
    if (!guest) return;

    try {
      setGeneratingPdf(true);

      const scanUrl = `${window.location.origin}/?scan=${guest.guest_id}`;

      const qrDataUrl = await QRCode.toDataURL(scanUrl, {
        width: 800,
        margin: 1,
        errorCorrectionLevel: "H",
      });

      const invitationImage = new Image();
      invitationImage.src = invitationModel;

      await new Promise((resolve, reject) => {
        invitationImage.onload = resolve;
        invitationImage.onerror = reject;
      });

      const imageWidth = invitationImage.naturalWidth;
      const imageHeight = invitationImage.naturalHeight;

      const pdfWidth = 297;
      const pdfHeight = (imageHeight / imageWidth) * pdfWidth;

      const pdf = new jsPDF({
        orientation: "landscape",
        unit: "mm",
        format: [pdfWidth, pdfHeight],
      });

      pdf.addImage(
        invitationImage,
        "JPEG",
        0,
        0,
        pdfWidth,
        pdfHeight
      );

      const nameBox = {
        x: pdfWidth * 0.690,
        y: pdfHeight * 0.110,
        width: pdfWidth * 0.16,
        height: pdfHeight * 0.065,
      };

      pdf.setFillColor(250, 248, 245);

      pdf.roundedRect(
        nameBox.x,
        nameBox.y,
        nameBox.width,
        nameBox.height,
        2,
        2,
        "F"
      );

      pdf.setTextColor(50, 50, 50);
      pdf.setFont("times", "bold");
      pdf.setFontSize(14);

      pdf.text(
        guest.nom,
        nameBox.x + nameBox.width / 2,
        nameBox.y + nameBox.height / 2 + 2,
        {
          align: "center",
          maxWidth: nameBox.width - 4,
        }
      );

      const qrSize = pdfWidth * 0.095;
      const qrX = pdfWidth * 0.866;
      const qrY = pdfHeight * 0.745;

      pdf.setFillColor(250, 248, 245);

      pdf.roundedRect(
        qrX - 2,
        qrY - 2,
        qrSize + 4,
        qrSize + 4,
        2,
        2,
        "F"
      );

      pdf.addImage(
        qrDataUrl,
        "PNG",
        qrX,
        qrY,
        qrSize,
        qrSize
      );

      const safeName = guest.nom
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/[^a-zA-Z0-9]/g, "-")
        .replace(/-+/g, "-")
        .replace(/^-|-$/g, "");

      pdf.save(`Invitation-${safeName}.pdf`);

    } catch (error) {
      console.error("Erreur génération PDF :", error);

      alert(
        "Impossible de générer le PDF. Veuillez réessayer."
      );
    } finally {
      setGeneratingPdf(false);
    }
  };

  // --------------------------------------------------
  // CHARGEMENT
  // --------------------------------------------------

  if (loading) {
    return (
      <section
        id="qr-code"
        className="min-h-[60vh] flex items-center justify-center bg-white px-6"
      >
        <p className="text-gray-500">
          Chargement de votre invitation...
        </p>
      </section>
    );
  }

  // --------------------------------------------------
  // ERREUR
  // --------------------------------------------------

  if (errorMessage) {
    return (
      <section
        id="qr-code"
        className="min-h-[60vh] flex items-center justify-center bg-white px-6"
      >
        <div className="text-center max-w-md">

          <div className="w-16 h-16 rounded-full bg-[#D4AF37]/10 flex items-center justify-center mx-auto mb-6">
            <span className="text-[#B8962E] text-3xl">✦</span>
          </div>

          <h2 className="text-3xl font-serif text-[#171717] mb-4">
            Invitation introuvable
          </h2>

          <div className="w-16 h-px bg-[#D4AF37] mx-auto mb-6" />

          <p className="text-gray-500">
            {errorMessage}
          </p>
        </div>
      </section>
    );
  }

  // --------------------------------------------------
  // AFFICHAGE
  // --------------------------------------------------

  return (
    <section
      id="qr-code"
      className="bg-white px-6 py-20 md:py-28"
    >
      <div className="max-w-xl mx-auto text-center">

        {/* TITRE */}

        <p className="text-[#B8962E] uppercase tracking-[4px] text-xs sm:text-sm mb-4">
          Votre accès à la célébration
        </p>

        <h2 className="text-4xl md:text-5xl font-serif font-semibold text-[#171717] mb-5">
          Votre invitation
        </h2>

        <div className="flex justify-center items-center gap-3 mb-8">
          <div className="w-12 h-px bg-[#D4AF37]" />
          <span className="text-[#D4AF37]">✦</span>
          <div className="w-12 h-px bg-[#D4AF37]" />
        </div>

        {/* MESSAGE */}

        <p className="text-gray-600 mb-8 leading-7">
          Bienvenue{" "}
          <span className="font-semibold text-[#B8962E]">
            {guest.nom}
          </span>
          .
          <br />
          Nous sommes heureux de vous compter parmi nos invités.
        </p>

        {/* QR CODE */}

        <div className="flex justify-center mb-6">
          <div className="bg-white p-5 rounded-2xl border border-[#D4AF37]/30 shadow-[0_10px_40px_rgba(0,0,0,0.07)]">

            <QRCodeCanvas
              value={`${window.location.origin}/?scan=${guest.guest_id}`}
              size={220}
              level="H"
              includeMargin
            />

          </div>
        </div>

        {/* INFORMATIONS */}

        <div className="mb-8 max-w-sm mx-auto">
          <p className="text-xs text-gray-500 leading-6">
            Ce QR code est à présenter au service du protocole
            avant d'accéder à la salle.
          </p>
        </div>

        {/* BOUTON PDF */}

        <button
          onClick={downloadPDF}
          disabled={generatingPdf}
          className="
            inline-flex
            items-center
            justify-center
            gap-3
            px-7
            py-4
            rounded-full
            bg-[#171717]
            text-white
            font-medium
            shadow-lg
            transition-all
            duration-300
            hover:bg-[#D4AF37]
            hover:text-[#171717]
            hover:scale-[1.02]
            disabled:opacity-60
            disabled:cursor-not-allowed
          "
        >
          {generatingPdf ? (
            <>Génération du PDF...</>
          ) : (
            <>
              Télécharger mon invitation PDF
              <span className="text-[#D4AF37]">↓</span>
            </>
          )}
        </button>

      </div>

      <div className="relative z-10 w-full mt-auto">
        <RoseDecoration />
      </div>
    </section>
  );
}

export default QRCodeSection;