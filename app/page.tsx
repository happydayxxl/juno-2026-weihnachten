"use client";

import { useRef, useState } from "react";
import { Dreamcatcher } from "./dreamcatcher";
import { ArrowLeft, Gift, Lightbulb, Snowflake } from "lucide-react";
import { MusicBox } from "./music-box";
import { WinterScene } from "./winter-scene";
import { versteck } from "./versteck";

function Key() {
  return (
    <svg aria-hidden="true" viewBox="0 0 32 32" width="26" height="26" fill="none"
      stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <g transform="rotate(43 16 16)">
        <path d="M16 14c-1 0-2-1-2-2-5 2-7-6-2-6 0-5 8-5 8 0 5 0 3 8-2 6 0 1-1 2-2 2Zm0 0v16m0-2h6v-2m-6-2h4m-6-7h4" />
        <circle cx="16" cy="8" r="1" />
      </g>
    </svg>
  );
}

function Ornament() {
  return (
    <div className="ornament" aria-hidden="true">
      <span /><Snowflake strokeWidth={1.2} /><span />
    </div>
  );
}

function Snow() {
  return (
    <div className="snow" aria-hidden="true">
      {Array.from({ length: 68 }, (_, i) => (
        <i key={i} style={{
          left: ((i * 73.37) % 100) + "%",
          width: (1 + (i * 11) % 4) + "px",
          animationDuration: (12 + (i * 13) % 17) + "s",
          animationDelay: -(i * 17.73 % 30) + "s",
        }} />
      ))}
    </div>
  );
}

export default function Home() {
  const [step, setStep] = useState<"welcome" | "clue" | "found" | "dream">("welcome");
  const [hint, setHint] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const unpackDialog = useRef<HTMLDialogElement>(null);

  function show(next: typeof step) {
    if (next === "welcome") setHint(false);
    setStep(next);
    requestAnimationFrame(() => heading.current?.focus({ preventScroll: true }));
  }

  return (
    <main className={step === "dream" ? "scene finale" : "scene"} onKeyDown={event => {
      if (step !== "welcome" && event.key === "Escape" && !unpackDialog.current?.open) {
        show(({ dream: "found", found: "clue", clue: "welcome" } as const)[step]);
      }
    }}>
      <WinterScene />
      <Snow />
      <MusicBox />
      <div className="stage">
        {step === "dream" ? (
          <section className="dream" key="dream">
            <Dreamcatcher />
            <h1 className="signature" ref={heading} tabIndex={-1}>Träum schön, Juno!</h1>
            <p className="riddle">Diesen Traumfänger habe ich nur für dich gemacht. Möge dein Einhorn über dich wachen, wenn du nachts durchs Wunderland reist.</p>
            <button className="back" onClick={() => show("welcome")}>
              <ArrowLeft size={17} /> Zurück zum Anfang
            </button>
          </section>
        ) : step === "found" ? (
          <section className="found" key="found">
            <Ornament />
            <h1 ref={heading} tabIndex={-1}>Geschafft, Juno!</h1>
            <p className="riddle">Heb die Fernbedienung gut auf. Sie gehört zu deinem zweiten Geschenk. Jetzt darfst du es auspacken!</p>
            <button className="primary" aria-haspopup="dialog" onClick={() => unpackDialog.current?.showModal()}>
              <Gift size={21} strokeWidth={1.6} />Geschenk ausgepackt
            </button>
            <dialog ref={unpackDialog} className="unpack" aria-labelledby="unpack-question">
              <Gift size={36} strokeWidth={1.4} aria-hidden="true" />
              <h2 id="unpack-question">Hast du dein zweites Geschenk wirklich schon ausgepackt?</h2>
              <div className="choices">
                <button className="back" onClick={() => unpackDialog.current?.close()}>
                  Noch nicht
                </button>
                <button className="primary" onClick={() => {
                  unpackDialog.current?.close();
                  show("dream");
                }}>
                  Ja, ausgepackt!
                </button>
              </div>
            </dialog>
            <button className="back" onClick={() => show("clue")}>
              <ArrowLeft size={17} /> Zurück zum Rätsel
            </button>
          </section>
        ) : step === "clue" ? (
          <section className="clue" key="clue">
            <Ornament />
            <h1 ref={heading} tabIndex={-1}>Die Spur des Hasen</h1>
            <p className="riddle">„{versteck.raetsel}“</p>
            <div className="tip" aria-live="polite">
              {hint ? <p>{versteck.tipp}</p> : (
                <button className="more" onClick={() => setHint(true)}>
                  <Lightbulb size={17} strokeWidth={1.6} />Noch ein Tipp
                </button>
              )}
            </div>
            <button className="primary" onClick={() => show("found")}>
              <Gift size={21} strokeWidth={1.6} />Gefunden!
            </button>
            <button className="back" onClick={() => show("welcome")}>
              <ArrowLeft size={17} /> Zurück
            </button>
          </section>
        ) : (
          <section className="welcome" key="welcome">
            <Ornament />
            <h1 ref={heading} tabIndex={-1}>
              Frohe Weihnachten,
              <span className="name"><span>Juno</span></span>
            </h1>
            <p>Du hast die Wonderbox geknackt.<br />
              Ein letztes Geheimnis wartet noch auf dich.</p>
            <button className="primary" onClick={() => show("clue")}>
              <Key />Geheimnis lüften
            </button>
          </section>
        )}
      </div>
    </main>
  );
}
