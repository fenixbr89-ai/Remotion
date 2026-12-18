import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import { EditorMotion } from "./EditorMotion";
import { Comparacao } from "./EditorMotion/Comparacao";
import { DURACAO, FPS } from "./EditorMotion/base";
import { EditorMotionRoxo } from "./Roxo";
import { DURACAO5, EditorMotionV5, FPS5 } from "./V5";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Kayke">
        <Composition id="EditorMotion" component={EditorMotion} durationInFrames={DURACAO * FPS} fps={FPS} width={1080} height={1920} />
        <Composition id="EditorMotionRoxo" component={EditorMotionRoxo} durationInFrames={DURACAO * FPS} fps={FPS} width={1080} height={1920} />
        <Composition id="EditorMotionV5" component={EditorMotionV5} durationInFrames={Math.round(DURACAO5 * FPS5)} fps={FPS5} width={1080} height={1920} />
        <Composition id="Comparacao" component={Comparacao} durationInFrames={DURACAO * FPS} fps={FPS} width={1080} height={960} />
      </Folder>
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
