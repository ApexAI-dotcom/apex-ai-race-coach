import React from "react";
import { Composition, registerRoot } from "remotion";
import "../../fonts";
import { Duel } from "./Duel";

registerRoot(() => <Composition id="Duel-1" component={Duel} width={1080} height={1350} fps={1} durationInFrames={9} />);
