
import { useEffect, useRef, useState } from "react";

import { supabase } from "./lib/supabase";

import Navigation from "./components/Navigation";
import InvitationIntro from "./components/InvitationIntro";
import Hero from "./components/Hero";
import InvitationMessage from "./components/InvitationMessage";
import Programme from "./components/Programme";
import QRCodeSection from "./components/QRCodeSection";
import ScanGuest from "./components/ScanGuest";
import Countdown from "./components/Countdown";

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);

  // MUSIQUE
  const audioRef = useRef(null);
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);

  // INVITÉ
  const [guestName, setGuestName] = useState("Jed-et-Defi");

  // PARAMÈTRES URL
  const params = new URLSearchParams(window.location.search);

  const scanGuest = params.get("scan");
  const guestId = params.get("guest");

  // RÉCUPÉRATION DU NOM DE L'INVITÉ
  useEffect(() => {
    const loadGuestName = async () => {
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

      if (data?.nom) {
        setGuestName(data.nom);
      }
    };

    loadGuestName();
  }, [guestId]);

  // DÉMARRER LA MUSIQUE
  const startMusic = async () => {
    const audio = audioRef.current;

    if (!audio) return;

    try {
      audio.volume = 0.5;
      await audio.play();
      setIsMusicPlaying(true);
    } catch (error) {
      console.error("Impossible de démarrer la musique :", error);
    }
  };

  // OUVERTURE DE L'INVITATION
  const handleOpenInvitation = async () => {
    await startMusic();
    setInvitationOpened(true);
  };

  // PAGE SCAN QR CODE
  if (scanGuest) {
    return <ScanGuest />;
  }

  return (
    <>
      {/* MUSIQUE */}
      <audio
        ref={audioRef}
        src="/music/wedding-music.mp3"
        loop
        preload="auto"
      />

      {/* INTRODUCTION */}
      {!invitationOpened && (
        <InvitationIntro
          guestName={guestName}
          onOpen={handleOpenInvitation}
        />
      )}

      {/* INVITATION */}
      {invitationOpened && (
        <>
          <Navigation />

          {/* BOUTON MUSIQUE */}
          <button
            onClick={async () => {
              const audio = audioRef.current;

              if (!audio) return;

              if (isMusicPlaying) {
                audio.pause();
                setIsMusicPlaying(false);
              } else {
                try {
                  await audio.play();
                  setIsMusicPlaying(true);
                } catch (error) {
                  console.error("Impossible de relancer la musique :", error);
                }
              }
            }}
            className="
              fixed bottom-6 right-6 z-50
              w-12 h-12 rounded-full
              bg-white/90 backdrop-blur-sm
              shadow-lg flex items-center justify-center
              text-gray-700 hover:scale-105
              transition-transform
            "
            aria-label={
              isMusicPlaying
                ? "Couper la musique"
                : "Activer la musique"
            }
          >
            {isMusicPlaying ? "🔊" : "🔇"}
          </button>

          {/* SECTIONS */}
          <main>
            <Hero />
            <InvitationMessage />
            <Programme />
            <QRCodeSection />
            <Countdown />
          </main>
        </>
      )}
    </>
  );
}

export default App;