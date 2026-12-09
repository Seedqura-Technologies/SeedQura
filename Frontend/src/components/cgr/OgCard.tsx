/** Social card for the Lab pages. Inline styles only — rendered by `next/og`. */
export function OgCard() {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        background: "#000000",
        padding: "64px 72px",
        fontFamily: "ui-sans-serif, system-ui, sans-serif",
      }}
    >
      <div
        style={{
          display: "flex",
          color: "rgba(255,255,255,0.45)",
          fontSize: 22,
          letterSpacing: "0.28em",
          textTransform: "uppercase",
        }}
      >
        Independent research lab
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div
          style={{
            color: "#ffffff",
            fontSize: 96,
            fontWeight: 600,
            letterSpacing: "-0.05em",
            lineHeight: 1,
          }}
        >
          Seedqura
        </div>
        <div
          style={{
            color: "rgba(255,255,255,0.62)",
            fontSize: 30,
            lineHeight: 1.35,
            maxWidth: 820,
          }}
        >
          NeuroVision · Sampoorna · Field Twin
        </div>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "flex-end",
          color: "rgba(255,255,255,0.32)",
          fontSize: 20,
        }}
      >
        <span>Systems we can show</span>
        <span>Defense Colony, Roorkee</span>
      </div>
    </div>
  );
}
