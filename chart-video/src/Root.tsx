import "./index.css";
import { Composition } from "remotion";
import { ChapterOneSkills } from "./Composition";

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Chapter3"
        component={ChapterOneSkills}
        durationInFrames={180}
        fps={30}
        width={1280}
        height={720}
      />
    </>
  );
};
