import {
  AbsoluteFill,
  Easing,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const colors = {
  night: "#10141d",
  panel: "#171f2b",
  panelTop: "#222c3b",
  cream: "#fff7ea",
  muted: "#92a0b1",
  orange: "#e97852",
  amber: "#f6c85f",
  green: "#67d391",
  blue: "#77b7ff",
};

const skills = [
  "Inbox Cleaner",
  "Read emails",
  "Find clutter",
  "Draft replies",
  "Archive done",
];

const terminalLines = [
  "$ claude code",
  "> creating inbox-cleaner skill",
  "> writing SKILL.md instructions",
  "> ready: Inbox Cleaner built",
];

const clamp = (
  frame: number,
  input: [number, number],
  output: [number, number],
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

const typedText = (text: string, frame: number, start: number) => {
  const visible = Math.floor(Math.max(0, frame - start) * 1.35);

  return text.slice(0, Math.min(text.length, visible));
};

const SkillCard = ({ index, label }: { index: number; label: string }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const enter = spring({
    frame: frame - 78 - index * 10,
    fps,
    config: { damping: 17, stiffness: 125 },
  });
  const x = 86 + index * 222;
  const y = 498 + Math.sin((frame + index * 17) / 16) * 8;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y + (1 - enter) * 36,
        width: 188,
        height: 122,
        borderRadius: 8,
        background: "rgba(255,247,234,0.94)",
        border: "1px solid rgba(255,255,255,0.6)",
        boxShadow: "0 24px 70px rgba(0,0,0,0.24)",
        opacity: enter,
        padding: 18,
        color: colors.night,
      }}
    >
      <div
        style={{
          width: 36,
          height: 36,
          borderRadius: 8,
          background: index % 2 === 0 ? colors.green : colors.blue,
          color: colors.night,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontSize: 20,
          fontWeight: 950,
        }}
      >
        {index + 1}
      </div>
      <div
        style={{
          marginTop: 13,
          fontSize: 20,
          lineHeight: 1.08,
          fontWeight: 950,
        }}
      >
        {label}
      </div>
    </div>
  );
};

const TerminalPreview = () => {
  const frame = useCurrentFrame();
  const cursorVisible = Math.floor(frame / 11) % 2 === 0;
  const terminalEnter = clamp(frame, [36, 54], [0, 1]);

  return (
    <div
      style={{
        position: "absolute",
        right: 82,
        top: 94,
        width: 432,
        height: 262,
        borderRadius: 8,
        overflow: "hidden",
        background: "rgba(23,31,43,0.94)",
        border: "1px solid rgba(255,255,255,0.12)",
        boxShadow: "0 32px 90px rgba(0,0,0,0.34)",
        opacity: terminalEnter,
        transform: `translateY(${(1 - terminalEnter) * 22}px)`,
      }}
    >
      <div
        style={{
          height: 44,
          background: colors.panelTop,
          borderBottom: "1px solid rgba(255,255,255,0.08)",
          display: "flex",
          alignItems: "center",
          padding: "0 16px",
          gap: 9,
        }}
      >
        <span style={{ width: 11, height: 11, borderRadius: 999, background: "#ff5f57" }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: "#ffbd2e" }} />
        <span style={{ width: 11, height: 11, borderRadius: 999, background: "#28c840" }} />
        <span style={{ marginLeft: 12, color: colors.muted, fontSize: 15, fontWeight: 800 }}>
          claude-code / skills
        </span>
      </div>
      <div
        style={{
          padding: "19px 22px",
          fontFamily: "Cascadia Code, Consolas, Menlo, Monaco, monospace",
          fontSize: 17,
          lineHeight: "29px",
        }}
      >
        {terminalLines.map((line, index) => {
          const start = 50 + index * 16;
          const text = typedText(line, frame, start);
          const isCurrent =
            frame >= start && frame < start + Math.ceil(line.length / 1.35) + 8;

          return (
            <div
              key={line}
              style={{
                minHeight: 29,
                color: line.startsWith("$")
                  ? colors.green
                  : line.includes("ready")
                    ? colors.amber
                    : colors.blue,
                opacity: clamp(frame, [start - 6, start + 2], [0, 1]),
                whiteSpace: "pre",
              }}
            >
              {text}
              {isCurrent && cursorVisible ? (
                <span style={{ color: colors.orange }}>_</span>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const ChapterOneSkills = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const chapter = spring({
    frame,
    fps,
    config: { damping: 18, stiffness: 115 },
  });
  const headline = spring({
    frame: frame - 24,
    fps,
    config: { damping: 20, stiffness: 110 },
  });
  const glowX = interpolate(frame % 160, [0, 160], [-260, 1300]);

  return (
    <AbsoluteFill
      style={{
        background:
          "linear-gradient(135deg, #10141d 0%, #1d2735 52%, #33241f 100%)",
        color: colors.cream,
        fontFamily:
          "Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, Segoe UI, sans-serif",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 82% 20%, rgba(119,183,255,0.2), transparent 32%)",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          width: 250,
          background:
            "linear-gradient(90deg, transparent 0%, rgba(233,120,82,0.22) 50%, transparent 100%)",
          transform: `translateX(${glowX}px) skewX(-16deg)`,
        }}
      />

      <div
        style={{
          position: "absolute",
          left: 82,
          top: 72,
          opacity: chapter,
          transform: `translateY(${(1 - chapter) * 24}px)`,
        }}
      >
        <div
          style={{
            color: colors.orange,
            fontSize: 34,
            fontWeight: 950,
            letterSpacing: 2,
            textTransform: "uppercase",
          }}
        >
          Chapter 3
        </div>
        <div
          style={{
            marginTop: 20,
            width: 760,
            fontSize: 74,
            lineHeight: 0.98,
            fontWeight: 950,
            opacity: headline,
            transform: `translateY(${(1 - headline) * 26}px)`,
          }}
        >
          Build our First Skill
        </div>
      </div>

      <TerminalPreview />

      <div
        style={{
          position: "absolute",
          left: 86,
          top: 396,
          color: colors.muted,
          fontSize: 23,
          fontWeight: 800,
          opacity: clamp(frame, [66, 84], [0, 1]),
        }}
      >
        Inbox Cleaner: turn messy email into a calm workflow.
      </div>

      {skills.map((skill, index) => (
        <SkillCard key={skill} index={index} label={skill} />
      ))}
    </AbsoluteFill>
  );
};
