import React from "react";
import { Composition, registerRoot } from "remotion";
import "../../fonts";
import { Quiz } from "./Quiz";

registerRoot(() => <Composition id="Quiz-OuPerds" component={Quiz} width={1080} height={1350} fps={1} durationInFrames={6} />);
