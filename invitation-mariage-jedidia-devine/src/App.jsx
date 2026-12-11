import { useState } from "react";

import InvitationIntro from "./components/InvitationIntro";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Event from "./components/Event";
import Location from "./components/Location";
import Gallery from "./components/Gallery";
import Countdown from "./components/Countdown";
import RSVP from "./components/RSVP";

function App() {
  const [invitationOpened, setInvitationOpened] = useState(false);

  const guestName = "Jean-Pierre";

  return (
    <>
      {!invitationOpened && (
        <InvitationIntro
          guestName={guestName}
          onOpen={() => setInvitationOpened(true)}
        />
      )}

      {invitationOpened && <Navigation />}

      <main
        className={
          invitationOpened
            ? "opacity-100 transition-opacity duration-700"
            : "opacity-0 h-screen overflow-hidden"
        }
      >
        <Hero />
        <Story />
        <Event />
        <Location />
        <Gallery />
        <Countdown />
        <RSVP guestName={guestName} />
      </main>
    </>
  );
}

export default App;