import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { RealCestasNatal } from "./RealCestas/RealCestasNatal";
import { TOTAL_FRAMES } from "./RealCestas/theme";
import { RealCestasV6, V6_FRAMES } from "./RealCestas/v6/Video";
import { RealCestasV7, V7_FRAMES } from "./RealCestas/v7/Video";
import { RealCestasV8, V8_FRAMES } from "./RealCestas/v8/Video";
import { FINAL_FRAMES, RealCestasFinal } from "./RealCestas/v8/Final";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        id="RealCestasFinal"
        component={RealCestasFinal}
        durationInFrames={FINAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RealCestasV8"
        component={RealCestasV8}
        durationInFrames={V8_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RealCestasV7"
        component={RealCestasV7}
        durationInFrames={V7_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RealCestasV6"
        component={RealCestasV6}
        durationInFrames={V6_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="RealCestasNatal"
        component={RealCestasNatal}
        durationInFrames={TOTAL_FRAMES}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

    </>
  );
};
