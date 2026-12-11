type Tone = "white" | "coral" | "sun" | "mint" | "sky" | "grape";

export const Panel = ({
  children,
  tone = "white",
  className = "",
}: {
  children: React.ReactNode;
  tone?: Tone;
  className?: string;
}) => (
  <div
    className={`card ${tone === "white" ? "" : `card-${tone}`} ${className}`}
  >
    {children}
  </div>
);
