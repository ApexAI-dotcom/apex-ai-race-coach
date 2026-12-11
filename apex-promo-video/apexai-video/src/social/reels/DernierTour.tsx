import React from "react";
import { AbsoluteFill } from "remotion";
import { Send } from "lucide-react";
import { C, FONT, GRAD, INK, alpha } from "../kit/tokens";
import { fr } from "../kit/text";
import { SocialBackground } from "../kit/Background";
import { Footer } from "../kit/elements";
import { E, mix, prog, reveal } from "../../lib/anim";
import { KLine, ZONE } from "./common";

/**
 * Reel POV « mon dernier tour, c'était le meilleur » (12/12).
 * Temps des 9 tours : moteur de l'app avec balises (lap_times), relancé le 11/12.
 * Seules valeurs affichées : tour 9 (dernier) 50,316 s, 4e sur 9 ; tour 8 (meilleur) 49,765 s ; écart 0,551 s.
 */
export type DTView = "hook" | "last" | "best" | "rule" | "end";
const LAPS = [53.058, 52.217, 50.973, 49.802, 50.742, 49.866, 50.618, 49.765, 50.316];

const Z = ZONE.reel;
const W = Z.x1 - Z.x0;
const box = (top: number): React.CSSProperties => ({ position: "absolute", left: Z.x0, width: W, top });

const Laps: React.FC<{ T: number; t0: number; lastAt: number; bestAt?: number; gapAt?: number }> = ({ T, t0, lastAt, bestAt, gapAt }) => {
  const lo = 48.6, hi = 53.3, barMax = W - 330;
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
      {LAPS.map((v, i) => {
        const n = i + 1;
        const grow = prog(T, t0 + 0.05 * i, t0 + 0.05 * i + 0.6, E.outExpo);
        const isLast = n === 9 && T >= lastAt;
        const isBest = n === 8 && bestAt !== undefined && T >= bestAt;
        const lit = isLast || isBest;
        const dim = (bestAt !== undefined || T >= lastAt) && !lit;
        const color = isBest ? GRAD.primary : isLast ? "#FFFFFF" : alpha(C.text, 0.28);
        const val = isLast ? "50,316 s" : isBest ? "49,765 s" : "";
        return (
          <div key={n} style={{ display: "flex", alignItems: "center", height: 58, opacity: dim ? 0.45 : 1 }}>
            <div style={{ width: 150, fontFamily: FONT.body, fontWeight: 700, fontSize: 34, color: lit ? C.text : INK.soft }}>{fr(`Tour ${n}`)}</div>
            <div style={{ height: 40, borderRadius: 12, width: barMax * ((v - lo) / (hi - lo)) * grow, background: color, boxShadow: isBest ? `0 0 40px -6px ${alpha(C.primary, 0.9)}` : undefined }} />
            {val ? (
              <div style={{ marginLeft: 18, fontFamily: FONT.display, fontWeight: 700, fontSize: 40, color: isBest ? C.primary : C.text, ...reveal(T, isBest ? bestAt! + 0.5 : lastAt + 0.6, { dur: 0.35, blur: 8 }) }}>{fr(val)}</div>
            ) : null}
          </div>
        );
      })}
      {gapAt !== undefined ? (
        <div style={{ marginTop: 26, textAlign: "center", fontFamily: FONT.display, fontWeight: 700, fontSize: 62, color: C.text, ...reveal(T, gapAt, { dur: 0.4, blur: 10, y: 16 }) }}>
          {fr("Écart : ")}<span style={{ color: "#FF9933" }}>{fr("0,551 s")}</span>
        </div>
      ) : null}
    </div>
  );
};

export const DernierTour: React.FC<{ T: number; t0: number; t1: number; view: DTView }> = ({ T, t0, view }) => {
  if (view === "hook") {
    return (
      <>
        <div style={box(Z.y0 + 60)}>
          <KLine T={T} text="*POV :* ton pote sort du kart." start={t0} size={104} noIn />
        </div>
        <div style={{ ...box(820), ...reveal(T, 2.5, { dur: 0.4, blur: 12, y: 30 }) }}>
          <div style={{ padding: "54px 48px", borderRadius: 44, background: alpha(C.text, 0.07), border: `3px solid ${alpha(C.text, 0.18)}`, fontFamily: FONT.display, fontWeight: 700, fontSize: 84, lineHeight: 1.12, color: C.text }}>
            {fr("« Le dernier, c'était mon ")}<span style={{ background: GRAD.primary, WebkitBackgroundClip: "text", color: "transparent" }}>{fr("meilleur.")}</span>{fr(" »")}
          </div>
        </div>
      </>
    );
  }
  if (view === "last" || view === "best") {
    const best = view === "best";
    return (
      <>
        <div style={{ ...box(Z.y0 + 10), height: 200 }}>
          {best || T >= 9.2 ? (
            <KLine T={T} key={view} text={best ? "Son *meilleur :* le tour 8" : "Son dernier tour : *4e sur 9*"} start={best ? t0 : 9.2} size={84} />
          ) : (
            <KLine T={T} key="ses9" text="Ses *9 tours*" start={t0} size={92} out={9.0} />
          )}
        </div>
        <div style={box(500)}>
          <Laps T={T} t0={best ? -10 : t0} lastAt={best ? -10 : 6.3} bestAt={best ? t0 + 0.1 : undefined} gapAt={best ? 14.6 : undefined} />
        </div>
      </>
    );
  }
  if (view === "rule") {
    return (
      <div style={box(Z.y0 + 190)}>
        <div style={{ boxSizing: "border-box", padding: "80px 44px", borderRadius: 40, background: alpha(C.text, 0.05), border: `4px solid ${alpha(C.primary, 0.85)}`, boxShadow: `0 0 70px -20px ${alpha(C.primary, 0.85)}`, ...reveal(T, t0, { dur: 0.4, blur: 14, y: 30 }) }}>
          <KLine T={T} text="La fin de séance *trompe.*" start={t0 + 0.05} size={86} />
          <div style={{ height: 56 }} />
          <KLine T={T} text="*Regarde tes temps tour par tour.*" start={18.4} size={96} />
        </div>
      </div>
    );
  }
  const k = prog(T, t0 + 0.1, t0 + 0.6, E.outExpo);
  const fly = Math.sin((T - t0) * 3.2);
  return (
    <>
      <div style={{ ...box(Z.y0 + 120), display: "flex", justifyContent: "center" }}>
        <div style={{ width: 300, height: 300, borderRadius: "50%", background: GRAD.primary, boxShadow: `0 0 90px -10px ${alpha(C.primary, 0.85)}`, display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${mix(0.5, 1, k)}) translate(${fly * 8}px, ${-fly * 8}px)`, opacity: k }}>
          <Send size={150} color="#FFFFFF" strokeWidth={2.2} style={{ marginLeft: -14, marginTop: 14 }} />
        </div>
      </div>
      <div style={box(800)}>
        <KLine T={T} text="Envoie ça au pote qui dit ça à *chaque séance.*" start={t0 + 0.15} size={100} />
      </div>
    </>
  );
};

/** Miniature : la phrase du pote + ses 9 tours, le meilleur (tour 8) allumé. */
export const DernierTourCover: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: C.bg }}>
    <SocialBackground width={1080} height={1920} preset="top" />
    <div style={{ position: "absolute", left: 80, width: 860, top: 380 }}>
      <KLine T={5} text="« Le dernier, c'était mon *meilleur* »" start={0} size={112} noIn />
    </div>
    <div style={{ position: "absolute", left: 80, width: 860, top: 900 }}>
      <Laps T={20} t0={-10} lastAt={-10} bestAt={-5} />
    </div>
    <Footer y={1800} />
  </AbsoluteFill>
);
