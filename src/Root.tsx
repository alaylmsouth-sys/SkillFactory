import { Composition } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { FourSoils } from "./fourSoils/FourSoils";
import { DURATION_SEC, FPS } from "./fourSoils/data";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="FourSoils"
        component={FourSoils}
        durationInFrames={DURATION_SEC * FPS}
        fps={FPS}
        width={1920}
        height={1080}
      />
      <Composition
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={90}
        fps={30}
        width={1280}
        height={720}
        defaultProps={{ title: "Hello, Remotion!" }}
      />
    </>
  );
};
