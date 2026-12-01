import { Composition } from "remotion";
import { MotionVertical, TOTAL } from "./Motion/MotionVertical";
import { FPS, H, W } from "./Motion/theme";

export const RemotionRoot: React.FC = () => {
  return (
    <Composition id="MotionVertical" component={MotionVertical} durationInFrames={TOTAL} fps={FPS} width={W} height={H} />
  );
};
